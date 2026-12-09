// Yuvarlak sofra: yalnız yan yana oturan iki kişi yer değiştirir. Kurallar her an geçerli.
export function sofra({P,start,goal,rules,sabit=[]}){const n=P.length;const ok=a=>{for(let i=0;i<n;i++){const x=a[i],y=a[(i+1)%n];if(rules.pair&&rules.pair(P[x],P[y]))return false;}if(rules.all&&!rules.all(a.map(i=>P[i])))return false;return true;};
  const k0=start.join('');const D=new Map([[k0,{d:0,c:1,pr:[]}]]);let q=[start],best=null;const gk=goal.join('');
  if(!ok(start)||!ok(goal))return {ok:false,neden:'başlangıç/hedef kurala aykırı'};
  while(q.length&&best===null){const nq=[];for(const a of q){const ka=a.join(''),{d,c}=D.get(ka);for(let i=0;i<n;i++){const j=(i+1)%n;if(sabit.includes(P[a[i]])||sabit.includes(P[a[j]]))continue;const b=a.slice();[b[i],b[j]]=[b[j],b[i]];if(!ok(b))continue;const kb=b.join('');const mv=P[a[i]]+'↔'+P[a[j]];if(!D.has(kb)){D.set(kb,{d:d+1,c,pr:[[ka,mv]]});nq.push(b);}else if(D.get(kb).d===d+1){D.get(kb).c+=c;D.get(kb).pr.push([ka,mv]);}}}
    if(D.has(gk))best=D.get(gk).d;q=nq;}
  if(best===null)return {ok:false,states:D.size};const all=[];const walk=(k,acc)=>{if(all.length>8)return;const pr=D.get(k).pr;if(!pr.length){all.push(acc);return;}for(const [pk,m] of pr)walk(pk,[m,...acc]);};walk(gk,[]);return {ok:true,len:best,cnt:D.get(gk).c,all,states:D.size};}
if(process.argv[1].endsWith("p8_sofra_ara.mjs")){
const P=['Dede','Nine','Zehra','Elif','Kerem','Defne'];const I=Object.fromEntries(P.map((p,i)=>[p,i]));
const kus=(a,b,x,y)=>(a===x&&b===y)||(a===y&&b===x);
const yan=(arr,x,y)=>{const n=arr.length,i=arr.indexOf(x);return arr[(i+1)%n]===y||arr[(i+n-1)%n]===y;};
const R={
 k1:{pair:(a,b)=>kus(a,b,'Zehra','Defne')},
 e1:{all:a=>yan(a,'Elif','Zehra')||yan(a,'Elif','Nine')},
 e2:{all:a=>yan(a,'Elif','Zehra')},
 d1:{all:a=>yan(a,'Dede','Nine')},
 k2:{pair:(a,b)=>kus(a,b,'Dede','Defne')},
 k3:{pair:(a,b)=>kus(a,b,'Kerem','Nine')},
 kd:{all:a=>yan(a,'Kerem','Defne')||yan(a,'Kerem','Dede')},
};
const birles=ks=>({pair:(a,b)=>ks.some(k=>R[k].pair&&R[k].pair(a,b)),all:a=>ks.every(k=>!R[k].all||R[k].all(a))});
function* perms(a,n=a.length){if(n<=1){yield a.slice();return;}for(let i=0;i<n;i++){yield* perms(a,n-1);const j=n%2?0:i;[a[n-1],a[j]]=[a[j],a[n-1]];}}
const names=Object.keys(R).filter(k=>k!=='k1');const out=[];
for(let m=0;m<1<<names.length;m++){const sel=['k1',...names.filter((_,i)=>m>>i&1)];if(sel.includes('e1')&&sel.includes('e2'))continue;const rules=birles(sel);
  for(const st of perms([1,2,3,4,5])){const start=[0,...st];const zi=start.indexOf(I.Zehra),di=start.indexOf(I.Defne);const goal=start.slice();goal[zi]=I.Defne;goal[di]=I.Zehra;
    const r=sofra({P,start,goal,rules});if(!r.ok||!r.len)continue;const fix=['Dede','Nine','Kerem','Elif'].filter(x=>!sofra({P,start,goal,rules,sabit:[x]}).ok);
    out.push({sel:sel.join(','),start:start.map(i=>P[i]).join(' '),len:r.len,cnt:r.cnt,kalkmali:fix.join('+'),yol:r.all[0].join(' | ')});}}
out.sort((a,b)=>b.len-a.len||b.kalkmali.length-a.kalkmali.length||a.cnt-b.cnt);const seen=new Set();let k=0;for(const o of out){if(seen.has(o.sel))continue;seen.add(o.sel);console.log(JSON.stringify(o));if(++k>=14)break;}console.log(out.length);
}
