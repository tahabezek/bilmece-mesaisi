// Ustanın düğmeleri: kat planı sabit, bağlantı aranır.
// Odalar: 0 Antre,1 Koridor,2 Salon,3 Mutfak,4 Yatak,5 Banyo ; 6 = dışarı (düğme var, lamba yok)
const N=6, names=['Antre','Koridor','Salon','Mutfak','Yatak','Banyo','Dış'];
const adj={0:[6,1],1:[0,2,3,4,5],2:[1,3],3:[1,2],4:[1],5:[1],6:[0]};
// wiring: switch i (0..6) -> lamba maskesi
function solve(w,start,init){
  const key=(p,m)=>p*64+m; const D=new Map(); const P=new Map();
  const s0=key(start,init); D.set(s0,0); let q=[[start,init]]; let goal=null;
  while(q.length&&goal===null){const nq=[];
    for(const [p,m] of q){const k=key(p,m),d=D.get(k);
      if(p===6&&m===0){goal=k;break;}
      // bas
      {const nm=m^w[p]; // bulunduğu oda kararamaz (dışarı hariç)
        if(p===6||(nm>>p&1)){const nk=key(p,nm); if(!D.has(nk)){D.set(nk,d+1);P.set(nk,[k,'bas '+names[p]]);nq.push([p,nm]);}}}
      for(const t of adj[p]){ if(t!==6&&!(m>>t&1))continue; const nk=key(t,m); if(!D.has(nk)){D.set(nk,d+1);P.set(nk,[k,'git '+names[t]]);nq.push([t,m]);}}
    } q=nq;}
  if(goal===null)return null; const path=[];let k=goal;while(P.has(k)){const [pk,a]=P.get(k);path.push(a);k=pk;}return path.reverse();
}
// arama: her iç düğme 1 ya da 2 lamba (kendi odası hariç); dış düğme 1 lamba
function* masks(self){for(let a=0;a<N;a++){if(a===self)continue;yield 1<<a;}}
let best=[];const rnd=(()=>{let s=12345;return()=>((s=Math.imul(s^s>>>15,2246822507)^Math.imul(s^s>>>13,3266489909))>>>0)/2**32})();
const pick=(self,two)=>{let a;do{a=Math.floor(rnd()*N)}while(a===self);let m=1<<a;if(two){let b;do{b=Math.floor(rnd()*N)}while(b===self||b===a);m|=1<<b;}return m;};
for(let it=0;it<400000;it++){
  const nd=it%3; // çift düğme sayısı 0..2
  const dbl=new Set();while(dbl.size<nd)dbl.add(Math.floor(rnd()*6));
  const w=[];for(let i=0;i<6;i++)w.push(pick(i,dbl.has(i)));w.push(pick(-1,false));
  const start=[2,3,4,5][Math.floor(rnd()*4)];
  const sol=solve(w,start,63); if(!sol)continue;
  const presses=sol.filter(x=>x.startsWith('bas')).length;
  // yeniden yakma var mı? simüle
  let m=63,p=start,relit=0;for(const a of sol){if(a.startsWith('bas')){const nm=m^w[p];if(nm&~m)relit++;m=nm;}else p=names.indexOf(a.slice(4));}
  best.push({presses,len:sol.length,relit,nd,w:w.map(x=>[...Array(6).keys()].filter(i=>x>>i&1).map(i=>names[i]).join('+')).join(' | '),start:names[start],sol:sol.join(', ')});
}
best.sort((a,b)=>b.relit-a.relit||b.presses-a.presses);
const seen=new Set();let c=0;for(const b of best){if(seen.has(b.w))continue;seen.add(b.w);if(b.nd<=1||c<6){console.log(JSON.stringify(b));c++;}if(c>14)break;}
console.log('çözülebilir',best.length);
const z=best.filter(b=>b.nd===0);console.log('tek bağlantılı çözülebilir',z.length,z.slice(0,3));
