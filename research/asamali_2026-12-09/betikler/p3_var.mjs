const P=['Dede','Nine','Kerem','Defne','Zehra','Elif'];const [D,N,K,F,Z,E]=[0,1,2,3,4,5];const cap=[2,2,2,1];const R=4;const rn=['Sobalı','Orta','Arka','Salon'];
const base=[g=>g.includes(D)&&g.length===2&&!g.includes(N),g=>g.includes(E)&&g.length===1,g=>g.includes(N)&&(g.includes(F)||g.includes(Z))];
const extra={elti:g=>g.includes(F)&&g.includes(Z),yenge:g=>g.includes(K)&&g.includes(Z),keremElif:g=>g.includes(K)&&g.includes(E)&&g.length===2,nineKerem:g=>g.includes(N)&&g.includes(K)};
const groups=a=>{const g=[[],[],[],[]];a.forEach((r,i)=>g[r].push(i));return g;};
function solve(rules,start,goal,frozen=[]){const valid=a=>{const g=groups(a);for(let r=0;r<R;r++){if(g[r].length>cap[r])return false;if(g[r].length&&rules.some(f=>f(g[r])))return false;}return true;};
  if(!valid(start)||!valid(goal))return 'geçersiz';
  const key=a=>a.join('');const Dm=new Map([[key(start),0]]),C=new Map([[key(start),1]]),PR=new Map();let q=[start];
  while(q.length&&!Dm.has(key(goal))){const nq=[];for(const a of q){const d=Dm.get(key(a)),c=C.get(key(a));const g=groups(a);
    for(let p=0;p<6;p++){if(frozen.includes(p))continue;for(let r=0;r<R;r++){if(r===a[p]||g[r].length>=cap[r])continue;const b=a.slice();b[p]=r;if(!valid(b))continue;const k=key(b);
      if(!Dm.has(k)){Dm.set(k,d+1);C.set(k,c);PR.set(k,[key(a),`${P[p]}→${rn[r]}`]);nq.push(b);}else if(Dm.get(k)===d+1)C.set(k,C.get(k)+c);}}}q=nq;}
  if(!Dm.has(key(goal)))return 'İMKÂNSIZ';const path=[];let k=key(goal);while(PR.has(k)){const [pk,m]=PR.get(k);path.push(m);k=pk;}
  return Dm.get(key(goal))+' hamle, '+C.get(key(goal))+' yol: '+path.reverse().join(', ');}
const start=[0,0,2,2,1,1],goal=[0,0,1,1,2,2];
const names=Object.keys(extra);
for(let m=0;m<1<<names.length;m++){const sel=names.filter((_,i)=>m>>i&1);const rules=[...base,...sel.map(n=>extra[n])];
  console.log('['+sel.join(',')+']');console.log('   serbest:',solve(rules,start,goal));console.log('   Dede+Nine yerinde:',solve(rules,start,goal,[D,N]));console.log('   yalnız Dede yerinde:',solve(rules,start,goal,[D]));}
