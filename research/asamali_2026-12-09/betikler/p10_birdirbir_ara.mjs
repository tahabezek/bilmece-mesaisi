// Dere taşları: soldakiler sağa, sağdakiler sola. Adım (öndeki boş taş) ya da birdirbir (bir çocuğun üstünden arkasındaki boş taşa).
// Kısıt: uzun çocuğun üstünden atlanmaz (U), küçük çocuk atlayamaz (K).
export function dere({cells,noOver=[],noJump=[],geri=false}){ // cells: dizi, 'a..'=sağa gidenler (küçük harf), 'A..'=sola gidenler, '_' boş
  const start=cells.join('');const L=cells.filter(c=>c!=='_'&&c===c.toLowerCase()).length,Rn=cells.filter(c=>c!=='_'&&c===c.toUpperCase()).length,n=cells.length;
  const goal=s=>{const a=s.split('');return a.slice(0,Rn).every(c=>c!=='_'&&c===c.toUpperCase())&&a.slice(n-L).every(c=>c!=='_'&&c===c.toLowerCase());};
  const D=new Map([[start,{d:0,c:1,pr:[]}]]);let q=[start],best=null;
  while(q.length&&best===null){const nq=[];for(const s of q){const {d,c}=D.get(s);for(let i=0;i<n;i++){const x=s[i];if(x==='_')continue;const dirs=geri?[1,-1]:[x===x.toLowerCase()?1:-1];for(const dir of dirs){
      for(const st of [1,2]){const j=i+dir*st;if(j<0||j>=n||s[j]!=='_')continue;if(st===2){const m=s[i+dir];if(m==='_')continue;if(noOver.includes(m)||noJump.includes(x))continue;}
        const a=s.split('');a[j]=x;a[i]='_';const t=a.join('');const mv=x+(st===2?'⤴':'→')+(j+1);if(!D.has(t)){D.set(t,{d:d+1,c,pr:[[s,mv]]});nq.push(t);}else if(D.get(t).d===d+1){D.get(t).c+=c;D.get(t).pr.push([s,mv]);}}}}}
    for(const t of nq)if(goal(t))best=D.get(t).d;q=nq;}
  if(best===null)return {ok:false,states:D.size};const goals=[...D.keys()].filter(k=>D.get(k).d===best&&goal(k));let cnt=0;goals.forEach(k=>cnt+=D.get(k).c);
  const all=[];const walk=(k,acc)=>{if(all.length>10)return;const pr=D.get(k).pr;if(!pr.length){all.push(acc);return;}for(const [pk,m] of pr)walk(pk,[m,...acc]);};goals.forEach(g=>walk(g,[]));return {ok:true,len:best,cnt,all,goals};}
if(process.argv[1].endsWith('p10_birdirbir_ara.mjs')){
const kur=[['abc_ABC'],['abc__ABC'],['abc_AB'],['abc__AB'],['ab__AB'],['abcd__ABC'],['abc___ABC']];
for(const [st] of kur){const cells=st.split('');const kids=cells.filter(c=>c!=='_');
  console.log(st,'kısıtsız:',JSON.stringify((r=>r.ok?[r.len,r.cnt]:'X')(dere({cells}))));
  for(const u of kids)for(const k of [null,...kids]){if(k===u)continue;const r=dere({cells,noOver:[u],noJump:k?[k]:[]});if(r.ok)console.log('   üstünden atlanmaz:',u,'| atlayamaz:',k||'-','→',r.len,'hamle,',r.cnt,'çözüm |',r.all[0].join(' '));}}
}
