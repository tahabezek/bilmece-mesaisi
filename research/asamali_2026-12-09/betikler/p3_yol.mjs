const P=['Dede','Nine','Kerem','Defne','Zehra','Elif'];const [D,N,K,F,Z,E]=[0,1,2,3,4,5];const cap=[2,2,2,1];const R=4;const rn=['Sobalı oda','Orta oda','Arka oda','Salon'];
const rules=[g=>g.includes(D)&&g.length===2&&!g.includes(N),g=>g.includes(E)&&g.length===1,g=>g.includes(N)&&(g.includes(F)||g.includes(Z))];
const groups=a=>{const g=[[],[],[],[]];a.forEach((r,i)=>g[r].push(i));return g;};
const valid=a=>{const g=groups(a);for(let r=0;r<R;r++){if(g[r].length>cap[r])return false;if(g[r].length&&rules.some(f=>f(g[r])))return false;}return true;};
function paths(start,goal){const key=a=>a.join('');const Dm=new Map([[key(start),0]]),PR=new Map([[key(start),[]]]);let q=[start];
  while(q.length&&!Dm.has(key(goal))){const nq=[];for(const a of q){const d=Dm.get(key(a));const g=groups(a);
    for(let p=0;p<6;p++)for(let r=0;r<R;r++){if(r===a[p]||g[r].length>=cap[r])continue;const b=a.slice();b[p]=r;if(!valid(b))continue;const k=key(b);
      if(!Dm.has(k)){Dm.set(k,d+1);PR.set(k,[[key(a),`${P[p]}: ${rn[a[p]]} → ${rn[r]}`]]);nq.push(b);}else if(Dm.get(k)===d+1)PR.get(k).push([key(a),`${P[p]}: ${rn[a[p]]} → ${rn[r]}`]);}}q=nq;}
  const out=[];(function walk(k,acc){const pr=PR.get(k);if(!pr.length){out.push(acc);return;}for(const [pk,m] of pr)walk(pk,[m,...acc]);})(key(goal),[]);return out;}
const cases=[[[0,2,2,3,1,1],[0,0,1,1,2,2]],[[0,0,2,2,1,1],[0,0,1,1,2,2]]];
for(const [s,g] of cases){const ps=paths(s,g);console.log('\nBaşlangıç',s.join(''),'çözüm',ps.length,'x',ps[0].length,'hamle');ps.forEach((p,i)=>console.log('#'+(i+1)+' '+p.join(' | ')));}
