// C2 "Tek kelime": n kişi, n kelime. Hikmet tek kelime söyler (kişide görünen bir şey);
// kimi tutarsa tutsun Kerem kesin bulmalı -> kişiler ile kelimeler birebir eşlenmeli.
// Not: "sessizlik" işareti denendi ve atıldı: sessizlik herkese uyduğu için sahibi özelliği olan biriyse
// her zaman yer değiştirilebilir; tek eşleme ancak özelliksiz kişide mümkün (bkz. MD).
const W=['gözlük','şapka','atkı','bıyık','kolye'];
export function eslemeler(K,n){ const out=[]; (function r(i,kul,cur){ if(i===K.length){out.push([...cur]);return;} for(let s=0;s<n;s++){ if(kul&(1<<s))continue; if(!(K[i]&(1<<s)))continue; cur.push(s); r(i+1,kul|(1<<s),cur); cur.pop(); } })(0,0,[]); return out; }
// İnsan yolu: zorunlu adımlar (bir kelime tek kalan kişide / bir kişinin tek kalan kelimesi). Kaçıncı adımda w sabitlenir?
export function yol(K,n){ const ata=Array(K.length).fill(-1); let kul=0; const adim=[]; let d=true;
  while(d){ d=false;
    for(let s=0;s<n;s++){ if(kul&(1<<s))continue; const sah=K.map((m,i)=>i).filter(i=>ata[i]<0&&(K[i]&(1<<s))); if(sah.length===1){ata[sah[0]]=s;kul|=1<<s;adim.push([s,sah[0],'kelime tek kişide']);d=true;} }
    for(let i=0;i<K.length;i++){ if(ata[i]>=0)continue; const sec=[...Array(n).keys()].filter(s=>!(kul&(1<<s))&&(K[i]&(1<<s))); if(sec.length===1){ata[i]=sec[0];kul|=1<<sec[0];adim.push([sec[0],i,'kişinin tek seçeneği']);d=true;} }
  } return {tam:ata.every(x=>x>=0),ata,adim}; }
// IBR (yinelemeli en iyi tepki): konuşan, dinleyicinin bir önceki yorumunda tek kişiyi gösteren kelimeyi seçer.
export function ibr(K,n){ let L=[...Array(n).keys()].map(s=>K.map((m,i)=>i).filter(i=>K[i]&(1<<s)));
  for(let it=0;it<20;it++){ const S=K.map((m,i)=>{ const iyi=[...Array(n).keys()].filter(s=>(m&(1<<s))&&L[s].length===1&&L[s][0]===i); return iyi.length?iyi:[...Array(n).keys()].filter(s=>m&(1<<s)); });
    const L2=[...Array(n).keys()].map(s=>K.map((m,i)=>i).filter(i=>S[i].includes(s))); if(JSON.stringify(L2)===JSON.stringify(L)) break; L=L2; } return L; }
if (process.argv[2]==='ara'){
  const n=+process.argv[3]||4; const sonuc=[];
  const des=[]; for(let m=1;m<(1<<n);m++){ const c=m.toString(2).split('1').length-1; if(c<=2) des.push(m); }
  function* coklu(k,st){ if(!k){yield[];return;} for(let i=st;i<des.length;i++) for(const r of coklu(k-1,i)) yield [des[i],...r]; }
  for(const K of coklu(n,0)){
    const e=eslemeler(K,n); if(e.length!==1) continue;
    const y=yol(K,n); if(!y.tam) continue;
    const tekSahip=[...Array(n).keys()].filter(s=>K.filter(m=>m&(1<<s)).length===1).length;
    if(tekSahip>1) continue; // yalnız bir kelime tek kişide olsun (zincirin başı)
    const L=ibr(K,n); const ibrTutar=e[0].every((s,i)=>L[s].length===1&&L[s][0]===i);
    for(let w=0;w<n;w++){ const lit=K.filter(m=>m&(1<<w)).length; if(lit<2) continue;
      const kac=y.adim.findIndex(a=>a[0]===w)+1; const sahip=e[0].indexOf(w); const sahipOz=K[sahip].toString(2).split('1').length-1;
      sonuc.push({K:K.map(m=>W.filter((_,s)=>m&(1<<s)).join('+')),duyulan:W[w],literal:lit,cevap:sahip,cevapOz:sahipOz,adim:kac,ibrTutar}); }
  }
  sonuc.sort((a,b)=>b.adim-a.adim||b.literal-a.literal);
  console.log('aday:',sonuc.length); for(const s of sonuc.slice(0,12)) console.log(JSON.stringify(s));
}
