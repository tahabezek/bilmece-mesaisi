// C2 "Hikmet Bey sustu": 5 kişi, 4 işaret kelimesi (gözlük, şapka, atkı, bıyık) + sessizlik.
// Kural: Hikmet kimi tutarsa tutsun Kerem kesin bulabilmeli -> her kişiye ayrı bir işaret düşmeli
// (5 kişi, 5 işaret: birebir eşleme). Kelime yalnız o kişide görünen şey olabilir; sessizlik herkese uyar.
// Tarama: eşleme TEK olmalı; sessizliğin sahibi cevap.
const W=['gözlük','şapka','atkı','bıyık'];
function eslemeler(kisiler){ // kisiler: her biri özellik bit maskesi; işaret 0..3 kelime, 4 sessizlik
  const out=[]; const n=kisiler.length;
  (function rec(i,kul,cur){ if(i===n){out.push([...cur]);return;}
    for(let s=0;s<5;s++){ if(kul&(1<<s)) continue; if(s<4 && !(kisiler[i]&(1<<s))) continue; cur.push(s); rec(i+1,kul|(1<<s),cur); cur.pop(); } })(0,0,[]);
  return out;
}
// Zorunlu adımlarla (tahminsiz) çözülebiliyor mu? Adım sayısı?
function yayilim(kisiler){
  const n=kisiler.length; const ata=Array(n).fill(-1); let kul=0, adim=[];
  let degisti=true;
  while(degisti){ degisti=false;
    // (a) bir kelime kalan kişilerden yalnız birinde varsa o kişinindir
    for(let s=0;s<4;s++){ if(kul&(1<<s)) continue; const sah=[...Array(n).keys()].filter(i=>ata[i]<0 && (kisiler[i]&(1<<s))); if(sah.length===1){ata[sah[0]]=s;kul|=1<<s;adim.push(`${W[s]} -> ${sah[0]}`);degisti=true;} }
    // (b) bir kişinin kalan tek kelimesi varsa ve sessizlik başkasına zorunluysa... basit kural: kalan kişi sayısı = kalan işaret sayısı
    const kalanK=[...Array(n).keys()].filter(i=>ata[i]<0);
    for(const i of kalanK){ const sec=[0,1,2,3].filter(s=>!(kul&(1<<s)) && (kisiler[i]&(1<<s))); if(sec.length===0 && !(kul&16)){ata[i]=4;kul|=16;adim.push(`sessizlik -> ${i}`);degisti=true;} }
    if(kalanK.length===1 && ata[kalanK[0]]<0){ const s=[0,1,2,3,4].find(s=>!(kul&(1<<s))); ata[kalanK[0]]=s; kul|=1<<s; adim.push(`son kalan ${s===4?'sessizlik':W[s]} -> ${kalanK[0]}`); degisti=true; }
  }
  return {tam: ata.every(x=>x>=0), adim, ata};
}
export {eslemeler, yayilim};
if (process.argv[2]!=='sessiz'){
const sonuc=[];
const desenler=[]; for(let m=1;m<16;m++){ const c=m.toString(2).split('1').length-1; if(c<=2) desenler.push(m); }
function* coklu(k,st){ if(k===0){yield[];return;} for(let i=st;i<desenler.length;i++) for(const r of coklu(k-1,i)) yield [desenler[i],...r]; }
for(const d of coklu(5,0)){
  const e=eslemeler(d); if(e.length!==1) continue;
  const y=yayilim(d); if(!y.tam) continue;
  const cevap=e[0].indexOf(4);
  const iki=(d[cevap].toString(2).split('1').length-1)===2;
  // her kelime en az iki kişide görünsün (tek kişide olan kelime "bedava" olmasın) -- en az 3 kelime için
  const coklar=[0,1,2,3].filter(s=>d.filter(m=>m&(1<<s)).length>=2).length;
  if(iki && coklar>=3) sonuc.push({d:d.map(m=>W.filter((_,s)=>m&(1<<s)).join('+')), cevap, adim:y.adim.length, yol:y.adim});
}
console.log('Uygun tasarım:', sonuc.length);
sonuc.sort((a,b)=>b.adim-a.adim);
for(const s of sonuc.slice(0,8)) console.log(JSON.stringify(s));
}
