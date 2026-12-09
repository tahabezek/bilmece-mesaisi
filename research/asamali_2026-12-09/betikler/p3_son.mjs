// Bayram gecesi yatakları: kesin doğrulama ve bütün en kısa çözümler
const P=['Dede','Nine','Kerem','Defne','Zehra','Elif'];const [D,N,K,F,Z,E]=[0,1,2,3,4,5];const cap=[2,2,2,1];const R=4;const rn=['sobalı oda','orta oda','arka oda','salon'];
const R_={a:g=>g.includes(D)&&g.length===2&&!g.includes(N),b1:g=>g.includes(E)&&g.length===1,b2:g=>g.includes(E)&&g.includes(K),c1:g=>g.includes(N)&&g.includes(F),c2:g=>g.includes(N)&&g.includes(Z),d:g=>g.includes(N)&&g.includes(K),e:g=>g.includes(F)&&g.includes(Z)};
const groups=a=>{const g=[[],[],[],[]];a.forEach((r,i)=>g[r].push(i));return g;};
export function solve(sel,start,goal,frozen=[],list=false){const rules=sel.map(n=>R_[n]);const valid=a=>{const g=groups(a);for(let r=0;r<R;r++){if(g[r].length>cap[r])return false;if(g[r].length&&rules.some(f=>f(g[r])))return false;}return true;};
  const key=a=>a.join('');const Dm=new Map([[key(start),0]]),PR=new Map([[key(start),[]]]);let q=[start];
  while(q.length&&!Dm.has(key(goal))){const nq=[];for(const a of q){const d=Dm.get(key(a));const g=groups(a);
    for(let p=0;p<6;p++){if(frozen.includes(p))continue;for(let r=0;r<R;r++){if(r===a[p]||g[r].length>=cap[r])continue;const b=a.slice();b[p]=r;if(!valid(b))continue;const k=key(b);const mv=`${P[p]} ${rn[r]}${r===3?'a':'ya'}`;
      if(!Dm.has(k)){Dm.set(k,d+1);PR.set(k,[[key(a),mv]]);nq.push(b);}else if(Dm.get(k)===d+1)PR.get(k).push([key(a),mv]);}}}q=nq;}
  if(!Dm.has(key(goal)))return {ok:false,reach:Dm.size};const out=[];(function w(k,acc){const pr=PR.get(k);if(!pr.length){out.push(acc);return;}for(const [pk,m] of pr)w(pk,[m,...acc]);})(key(goal),[]);
  return {ok:true,len:Dm.get(key(goal)),paths:out};}
const start=[0,0,2,2,1,1],goal=[0,0,1,1,2,2];
for(const sel of [['a','b1','b2','e'],['a','b1','b2','e','c1'],['a','b1','b2','e','c2'],['a','b1','b2','e','d'],['a','b1','b2','e','c1','d'],['a','b1','b2','e','c1','c2','d']]){
  const r=solve(sel,start,goal);console.log('\n['+sel.join(',')+']',r.ok?`${r.len} hamle, ${r.paths.length} en kısa çözüm`:'İMKÂNSIZ');
  if(r.ok){r.paths.forEach((p,i)=>console.log(' #'+(i+1)+' '+p.map((s,j)=>(j+1)+') '+s).join('  ')));
    console.log('  Dede kalkmazsa:',solve(sel,start,goal,[D]).ok?'olur':'İMKÂNSIZ','| Nine kalkmazsa:',solve(sel,start,goal,[N]).ok?'olur':'İMKÂNSIZ','| ikisi de kalkmazsa:',solve(sel,start,goal,[D,N]).ok?'olur':'İMKÂNSIZ');}}
