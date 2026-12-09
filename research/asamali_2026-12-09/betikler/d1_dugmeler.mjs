// 176 Ustanın düğmeleri: kesin doğrulama
const ad=['Antre','Koridor','Salon','Mutfak','Yatak odası','Banyo','Dış'];
const adj={0:[6,1],1:[0,2,3,4,5],2:[1,3],3:[1,2],4:[1],5:[1],6:[0]};
const w={0:1,1:2,2:3,3:4,4:5,5:0,6:0};
function coz(start,mask0,{yakmaYasak=false}={}){
  // durum: konum+maske; yürümek bedava, basış sayılır (0-1 BFS yerine: basış katmanları)
  const key=(p,m)=>p*64+m;const dist=new Map(),cnt=new Map(),prev=new Map();
  const kapan=(p,m)=>{const s=new Set([p]);const q=[p];while(q.length){const x=q.pop();for(const y of adj[x]){if(s.has(y))continue;if(y!==6&&!(m>>y&1))continue;s.add(y);q.push(y);}}return [...s];};
  // katman katman: durum = (erişilebilir bileşen temsilcisi yerine) konum kümesi; basit olsun: konumu basışın yapıldığı oda say
  let layer=new Map();for(const p of kapan(start,mask0)){layer.set(key(p,mask0),{c:1,pr:[]});}
  // aynı maskede farklı konumlar aynı bileşendeyse çözüm sayısını şişirmemek için: durum=(maske, bileşen) → temsilci en küçük oda
  const rep=(p,m)=>Math.min(...kapan(p,m));
  const D=new Map();const s0=key(rep(start,mask0),mask0);D.set(s0,{d:0,c:1,pr:[]});let q=[s0];let best=null;
  const done=k=>{const p=Math.floor(k/64),m=k%64;return m===0&&kapan(p,m).includes(6);};
  while(q.length&&best===null){const nq=[];for(const k of q){const p0=Math.floor(k/64),m=k%64;const {d,c}=D.get(k);
    for(const p of kapan(p0,m)){const t=w[p];const on=m>>t&1;if(on&&t===p)continue;/*bulunduğu odayı karartamaz*/ if(!on&&yakmaYasak)continue;
      const nm=m^(1<<t);const nk=key(rep(p,nm),nm);const mv=ad[p]+' düğmesi → '+ad[t]+(on?' söner':' yanar');
      if(!D.has(nk)){D.set(nk,{d:d+1,c,pr:[[k,mv]]});nq.push(nk);}else if(D.get(nk).d===d+1){D.get(nk).c+=c;D.get(nk).pr.push([k,mv]);}}}
    for(const k of nq)if(done(k))best=D.get(k).d;q=nq;}
  if(best===null)return {ok:false,states:D.size};
  const goals=[...D.keys()].filter(k=>D.get(k).d===best&&done(k));let cn=0;goals.forEach(k=>cn+=D.get(k).c);
  const all=[];const walk=(k,acc)=>{if(all.length>30)return;const pr=D.get(k).pr;if(!pr.length){all.push(acc);return;}for(const [pk,m] of pr)walk(pk,[m,...acc]);};goals.forEach(g=>walk(g,[]));
  return {ok:true,len:best,cnt:cn,all};}
const m0=(1<<1)|(1<<4)|(1<<5);
const r=coz(5,m0);console.log('En az basış:',r.len,'| en kısa çözüm sayısı:',r.cnt);r.all.forEach((a,i)=>console.log('#'+(i+1),a.join(' | ')));
console.log('Hiç lamba yakmadan (yalnız söndürerek):',coz(5,m0,{yakmaYasak:true}).ok?'OLUR':'İMKÂNSIZ');
