import {sofra} from './p8_sofra_ara.mjs';
const P=['Dede','Nine','Zehra','Elif','Kerem','Defne'];const I=Object.fromEntries(P.map((p,i)=>[p,i]));
const kus=(x,y)=>({pair:(a,b)=>(a===x&&b===y)||(a===y&&b===x)});
const yan=(arr,x,y)=>{const n=arr.length,i=arr.indexOf(x);return arr[(i+1)%n]===y||arr[(i+n-1)%n]===y;};
const R={
 ZD:kus('Zehra','Defne'),            // küs görümce-gelin
 E:{all:a=>yan(a,'Elif','Zehra')||yan(a,'Elif','Nine')}, // Elif annesinin ya da ninesinin yanında
 KE:kus('Kerem','Elif'),             // dayı-yeğen şakalaşır
 DK:kus('Dede','Kerem'),             // baba-oğul tartışır
 DN:{all:a=>yan(a,'Dede','Nine')},   // Dede Nine'siz oturmaz
 DE:kus('Dede','Elif'),
 NK:kus('Nine','Kerem'),
 ND:kus('Nine','Defne'),
};
const birles=ks=>({pair:(a,b)=>ks.some(k=>R[k].pair&&R[k].pair(a,b)),all:a=>ks.every(k=>!R[k].all||R[k].all(a))});
function* perms(a,n=a.length){if(n<=1){yield a.slice();return;}for(let i=0;i<n;i++){yield* perms(a,n-1);const j=n%2?0:i;[a[n-1],a[j]]=[a[j],a[n-1]];}}
const names=Object.keys(R).filter(k=>k!=='ZD'&&k!=='E');const out=[];
for(let m=0;m<1<<names.length;m++){const ek=names.filter((_,i)=>m>>i&1);if(ek.length>2)continue;const sel=['ZD','E',...ek];const rules=birles(sel);
  for(const st of perms([1,2,3,4,5])){const start=[0,...st];const zi=start.indexOf(I.Zehra),di=start.indexOf(I.Defne);const goal=start.slice();goal[zi]=I.Defne;goal[di]=I.Zehra;
    const r=sofra({P,start,goal,rules});if(!r.ok||!r.len)continue;
    out.push({sel:sel.join(','),start:start.map(i=>P[i]).join(' '),len:r.len,cnt:r.cnt,yol:r.all[0].join(' | ')});}}
out.sort((a,b)=>(Math.abs(a.len-12)-Math.abs(b.len-12))||a.cnt-b.cnt);const seen=new Set();let k=0;for(const o of out){const key=o.sel+o.len;if(seen.has(key))continue;seen.add(key);console.log(JSON.stringify(o));if(++k>=16)break;}
