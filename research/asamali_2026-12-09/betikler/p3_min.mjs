const P=['Dede','Nine','Kerem','Defne','Zehra','Elif'];const [D,N,K,F,Z,E]=[0,1,2,3,4,5];const cap=[2,2,2,1];const R=4;const rn=['Sobalı','Orta','Arka','Salon'];
const R_={a:g=>g.includes(D)&&g.length===2&&!g.includes(N),b1:g=>g.includes(E)&&g.length===1,b2:g=>g.includes(E)&&g.includes(K),c1:g=>g.includes(N)&&g.includes(F),c2:g=>g.includes(N)&&g.includes(Z),
 d:g=>g.includes(N)&&g.includes(K), e:g=>g.includes(F)&&g.includes(Z)};
const groups=a=>{const g=[[],[],[],[]];a.forEach((r,i)=>g[r].push(i));return g;};
function solve(rules,start,goal,frozen=[]){const valid=a=>{const g=groups(a);for(let r=0;r<R;r++){if(g[r].length>cap[r])return false;if(g[r].length&&rules.some(f=>f(g[r])))return false;}return true;};
  const key=a=>a.join('');const Dm=new Map([[key(start),0]]),C=new Map([[key(start),1]]);let q=[start];
  while(q.length&&!Dm.has(key(goal))){const nq=[];for(const a of q){const d=Dm.get(key(a)),c=C.get(key(a));const g=groups(a);
    for(let p=0;p<6;p++){if(frozen.includes(p))continue;for(let r=0;r<R;r++){if(r===a[p]||g[r].length>=cap[r])continue;const b=a.slice();b[p]=r;if(!valid(b))continue;const k=key(b);
      if(!Dm.has(k)){Dm.set(k,d+1);C.set(k,c);nq.push(b);}else if(Dm.get(k)===d+1)C.set(k,C.get(k)+c);}}}q=nq;}
  return Dm.has(key(goal))?Dm.get(key(goal))+'/'+C.get(key(goal)):'X';}
const start=[0,0,2,2,1,1],goal=[0,0,1,1,2,2];const names=Object.keys(R_);
for(let m=0;m<1<<names.length;m++){const sel=names.filter((_,i)=>m>>i&1);const rules=sel.map(n=>R_[n]);
  const s=solve(rules,start,goal),f=solve(rules,start,goal,[D]),f2=solve(rules,start,goal,[N]);
  if(s!=='X'&&f==='X')console.log(sel.join(','),' serbest',s,' Dede sabit',f,' Nine sabit',f2);}
