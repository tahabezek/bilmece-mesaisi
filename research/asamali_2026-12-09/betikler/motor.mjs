// Genel "taşıma" motoru: yerler, araç, sürücüler, kurallar. BFS ile en kısa çözüm, en kısa çözüm sayısı.
export function tasima({P,locs,cap,drivers,rules,start,goal,edges,locCap={},finalFree=()=>false,vehStart=0}){
  const n=P.length;const I=Object.fromEntries(P.map((p,i)=>[p,i]));
  const ok=(ids,ctx)=>!rules.some(r=>r(nm=>ids.includes(I[nm]),ids.length,ctx));
  const enc=(L,v)=>L.join('')+v;const s0=enc(start,vehStart);
  const D=new Map([[s0,0]]),C=new Map([[s0,1]]),PR=new Map([[s0,[]]]);let q=[[start.slice(),vehStart]];const gk=k=>goal(k.slice(0,n).split('').map(Number));let best=null;
  while(q.length&&best===null){const nq=[];for(const [L,v] of q){const k0=enc(L,v),d=D.get(k0),c=C.get(k0);
    const here=[...Array(n).keys()].filter(i=>L[i]===v);
    for(let m=1;m<1<<here.length;m++){const g=here.filter((_,j)=>m>>j&1);if(g.length>cap)continue;if(!g.some(i=>drivers.includes(P[i])))continue;if(!ok(g,{where:'araç'}))continue;
      for(const to of edges[v]){const NL=L.slice();g.forEach(i=>NL[i]=to);
        let bad=false;const fin=finalFree(NL);
        for(let lc=0;lc<locs.length&&!bad;lc++){const ids=[...Array(n).keys()].filter(i=>NL[i]===lc);if(locCap[lc]!==undefined&&ids.length>locCap[lc])bad=true;else if(ids.length&&!ok(ids,{where:lc,fin}))bad=true;}
        if(bad)continue;const k=enc(NL,to);const mv=g.map(i=>P[i]).join('+')+' '+locs[v]+'→'+locs[to];
        if(!D.has(k)){D.set(k,d+1);C.set(k,c);PR.set(k,[[k0,mv]]);nq.push([NL,to]);}else if(D.get(k)===d+1){C.set(k,C.get(k)+c);PR.get(k).push([k0,mv]);}}}}
    for(const [L,v] of nq)if(goal(L)){best=D.get(enc(L,v));}
    q=nq;}
  if(best===null)return {ok:false,states:D.size};
  const goals=[...D.keys()].filter(k=>D.get(k)===best&&gk(k));let cnt=0;goals.forEach(k=>cnt+=C.get(k));
  const path=[];let k=goals[0];while(PR.get(k).length){const [pk,m]=PR.get(k)[0];path.push(m);k=pk;}
  const all=[];const walk=(k,acc)=>{if(all.length>40)return;const pr=PR.get(k);if(!pr.length){all.push(acc);return;}for(const [pk,m] of pr)walk(pk,[m,...acc]);};goals.forEach(g=>walk(g,[]));
  return {ok:true,len:best,cnt,path:path.reverse(),all,states:D.size};}
