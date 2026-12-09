// 6 oda, yıldız plan (+ salon-mutfak kapısı). Bağlantı: iç düğmeler tek döngü (her düğme başka odayı), dış düğme antreyi (antre vaviyen).
const names=['Antre','Koridor','Salon','Mutfak','Yatak','Banyo','Dış'];const N=6;
const adj={0:[6,1],1:[0,2,3,4,5],2:[1,3],3:[1,2],4:[1],5:[1],6:[0]};
function bfs(w,start,init){const key=(p,m)=>p*64+m;const D=new Map(),C=new Map();D.set(key(start,init),0);C.set(key(start,init),1);let q=[[start,init]];let res=null;
  while(q.length&&!res){const nq=[];for(const [p,m] of q){const k=key(p,m),d=D.get(k),c=C.get(k);
    const push=(np,nm)=>{const nk=key(np,nm);if(!D.has(nk)){D.set(nk,d+1);C.set(nk,c);nq.push([np,nm]);}else if(D.get(nk)===d+1)C.set(nk,C.get(nk)+c);};
    {const nm=m^w[p];if(p===6||(nm>>p&1))push(p,nm);}
    for(const t of adj[p]){if(t!==6&&!(m>>t&1))continue;push(t,m);}}
    const g=key(6,0);if(D.has(g))res={len:D.get(g),cnt:C.get(g)};q=nq;}
  return res;}
// minimal basış sayısı: 0-1 BFS (yürüme 0, basış 1)
function minPress(w,start,init){const key=(p,m)=>p*64+m;const D=new Map();const dq=[[start,init,0]];D.set(key(start,init),0);
  while(dq.length){const [p,m,d]=dq.shift();if(D.get(key(p,m))<d)continue;if(p===6&&m===0)return d;
    for(const t of adj[p]){if(t!==6&&!(m>>t&1))continue;const nk=key(t,m);if(!D.has(nk)||D.get(nk)>d){D.set(nk,d);dq.unshift([t,m,d]);}}
    const nm=m^w[p];if(p===6||(nm>>p&1)){const nk=key(p,nm);if(!D.has(nk)||D.get(nk)>d+1){D.set(nk,d+1);dq.push([p,nm,d+1]);}}}
  return null;}
function perms(a){if(a.length<=1)return [a];const r=[];a.forEach((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).forEach(p=>r.push([x,...p])));return r;}
const out=[];
for(const cyc of perms([1,2,3,4,5])){ // döngü: 0 -> cyc[0] -> cyc[1] ... -> 0
  const order=[0,...cyc];const w=Array(7).fill(0);for(let i=0;i<6;i++)w[order[i]]=1<<order[(i+1)%6];w[6]=1;
  for(let start=1;start<6;start++)for(let init=0;init<64;init++){if(!(init>>start&1))continue;
    const mp=minPress(w,start,init);if(mp===null||mp<9)continue;const b=bfs(w,start,init);
    out.push({mp,len:b.len,cnt:b.cnt,w:order.map(i=>names[i]).join('→'),start:names[start],init:[...Array(6).keys()].filter(i=>init>>i&1).map(i=>names[i]).join('+')});}}
out.sort((a,b)=>b.mp-a.mp||a.cnt-b.cnt);console.log(out.length);out.slice(0,25).forEach(o=>console.log(JSON.stringify(o)));
const hist={};out.forEach(o=>hist[o.mp]=(hist[o.mp]||0)+1);console.log(hist);
