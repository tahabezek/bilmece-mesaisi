// Boyacının iki eldiveni. Yüzeyler: g0a,g0b,g1a,g1b (renk kümesi bit maskesi). İki el: her elde yığın.
// Hamle: eldiveni (iki yönden biriyle) bir ele, en dışa giy; en dıştakini çıkar (bilekten: yön korunur ya da ters döner, ikisi de serbest);
// eli k kazanına daldır: en dış yüzey temiz olmalı, sonra k rengini alır. Çıplak el daldırılamaz.
// Değen yüzeyler boyayı birbirine geçirir. Çıplak ele boyalı yüzey değerse başarısız.
function run(K){
  const start={col:[0,0,0,0],st:[[],[]],done:0};
  const key=s=>s.col.join(',')+'|'+s.st.map(h=>h.map(x=>x.join('')).join('.')).join('/')+'|'+s.done;
  const D=new Map([[key(start),0]]),P=new Map();let q=[start],goal=null;
  while(q.length&&!goal){const nq=[];for(const s of q){const d=D.get(key(s));
    if(s.done===(1<<K)-1){goal=s;break;}
    const worn=new Set(s.st.flat().map(x=>x[0]));
    const push=(n,a)=>{const k=key(n);if(!D.has(k)){D.set(k,d+1);P.set(k,[key(s),a]);nq.push(n);}};
    for(let h=0;h<2;h++){
      // giy
      for(let g=0;g<2;g++){if(worn.has(g))continue;for(let out=0;out<2;out++){const inn=1-out;const col=s.col.slice();
        const st=s.st.map(x=>x.map(y=>y.slice()));
        if(st[h].length===0){if(col[g*2+inn])continue;} // boyalı yüz ele değer
        else{const [ug,uo]=st[h][st[h].length-1];const u=ug*2+uo,v=g*2+inn;const m=col[u]|col[v];col[u]=m;col[v]=m;}
        st[h].push([g,out]);push({col,st,done:s.done},`el${h}: eldiven ${g} giy (dış yüz ${'ab'[out]})`);}}
      // çıkar
      if(s.st[h].length){const st=s.st.map(x=>x.map(y=>y.slice()));const [g]=st[h].pop();push({col:s.col.slice(),st,done:s.done},`el${h}: eldiven ${g} çıkar`);}
      // daldır
      if(s.st[h].length){const [g,o]=s.st[h][s.st[h].length-1];const u=g*2+o;for(let k=0;k<K;k++){if(s.done>>k&1)continue;if(s.col[u]!==0)continue;
        const col=s.col.slice();col[u]=1<<k;push({col,st:s.st.map(x=>x.map(y=>y.slice())),done:s.done|1<<k},`el${h}: kazan ${k}`);}}
    }}q=nq;}
  if(!goal)return {K,ok:false,states:D.size};const path=[];let k=key(goal);while(P.has(k)){const [pk,a]=P.get(k);path.push(a);k=pk;}
  return {K,ok:true,len:path.length,path:path.reverse(),states:D.size};}
for(const K of [2,3,4]){const r=run(K);console.log(K,'kazan:',r.ok?`olur, ${r.len} hamle`:'İMKÂNSIZ','(durum',r.states+')');if(r.ok)console.log('  '+r.path.join('\n  '));}
