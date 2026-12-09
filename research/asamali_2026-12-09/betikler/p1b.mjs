const N=6, names=['Antre','Koridor','Salon','Mutfak','Yatak','Banyo','Dış'];
const plans={yildiz:{0:[6,1],1:[0,2,3,4,5],2:[1,3],3:[1,2],4:[1],5:[1],6:[0]},
 zincir:{0:[6,1],1:[0,2,4],2:[1,3],3:[2,5],4:[1,5],5:[4,3],6:[0]}};
function solve(adj,w,start,init,all=false){
  const key=(p,m)=>p*64+m; const D=new Map(); const P=new Map();
  D.set(key(start,init),0); let q=[[start,init]]; let goal=null;
  while(q.length&&goal===null){const nq=[];
    for(const [p,m] of q){const k=key(p,m),d=D.get(k);
      if(p===6&&m===0){goal=k;break;}
      {const nm=m^w[p]; if(p===6||(nm>>p&1)){const nk=key(p,nm); if(!D.has(nk)){D.set(nk,d+1);P.set(nk,[k,'bas '+names[p]]);nq.push([p,nm]);}}}
      for(const t of adj[p]){ if(t!==6&&!(m>>t&1))continue; const nk=key(t,m); if(!D.has(nk)){D.set(nk,d+1);P.set(nk,[k,'git '+names[t]]);nq.push([t,m]);}}
    } q=nq;}
  if(goal===null)return null; const path=[];let k=goal;while(P.has(k)){const [pk,a]=P.get(k);path.push(a);k=pk;}return path.reverse();
}
let s=777;const rnd=()=>((s=Math.imul(s^s>>>15,2246822507)^Math.imul(s^s>>>13,3266489909))>>>0)/2**32;
for(const [pn,adj] of Object.entries(plans)){const best=[];
for(let it=0;it<600000;it++){
  const w=[];for(let i=0;i<6;i++){let a;do{a=Math.floor(rnd()*N)}while(a===i);w.push(1<<a);} {w.push(1<<Math.floor(rnd()*N));}
  const start=1+Math.floor(rnd()*5); let init=Math.floor(rnd()*64)|(1<<start);
  const sol=solve(adj,w,start,init); if(!sol)continue;
  let m=init,p=start,on=0,off=0;for(const a of sol){if(a.startsWith('bas')){const nm=m^w[p];if(nm&~m)on++;else off++;m=nm;}else p=names.indexOf(a.slice(4));}
  if(on<2)continue;
  best.push({on,off,len:sol.length,w:w.map((x,i)=>names[i]+'→'+names[Math.log2(x)]).join(' | '),start:names[start],init:[...Array(6).keys()].filter(i=>init>>i&1).map(i=>names[i]).join('+'),sol:sol.join(', ')});
}
best.sort((a,b)=>(b.on+b.off)-(a.on+a.off));const seen=new Set();let c=0;console.log('==',pn,best.length);
for(const b of best){if(seen.has(b.w+b.init))continue;seen.add(b.w+b.init);console.log(JSON.stringify(b));if(++c>5)break;}}
