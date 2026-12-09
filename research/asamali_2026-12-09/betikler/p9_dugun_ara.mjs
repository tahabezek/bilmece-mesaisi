// Düğün günü: araba çiçekçide süslenince kural değişir. Yerler: 0 Ev, 1 Kuaför, 2 Çiçekçi, 3 Salon
export function dugun({P,start,drivers,cap,suslu,R,carStart=0,elifBiner=true}){
  const n=P.length,I=Object.fromEntries(P.map((p,i)=>[p,i]));const L=['Ev','Kuaför','Çiçekçi','Salon'];
  const okPlace=(ids,pl,st)=>{const h=x=>ids.includes(I[x]);
    if(R.gorme&&h('Kerem')&&h('Defne')&&!(st.dec&&st.car===pl))return false;         // damat gelini ancak süslü arabayla almaya geldiğinde görür
    if(R.gelinYalniz&&pl===1&&h('Defne')&&!(h('Gülten')||h('Hatice')||h('Elif')||h('Kerem')))return false;
    if(R.dunur&&h('Hatice')&&h('Gülten')&&ids.length===2)return false;
    if(R.dunur2&&h('Hatice')&&h('Gülten')&&!(h('Kerem')||h('Defne')||h('Dede')))return false;
    if(R.cocuk&&h('Elif')&&ids.length===1)return false;
    if(R.dedeYalniz&&h('Dede')&&ids.length===1&&pl!==0)return false;
    return true;};
  const enc=s=>s.loc.join('')+s.car+(s.dec?1:0);const s0={loc:start.slice(),car:carStart,dec:false};
  const D=new Map([[enc(s0),{d:0,c:1,pr:[]}]]);let q=[s0],best=null;const isGoal=s=>s.loc.every(x=>x===3)&&s.dec;
  while(q.length&&best===null){const nq=[];for(const s of q){const k0=enc(s),{d,c}=D.get(k0);
    const push=(t,mv,w)=>{const k=enc(t);if(!D.has(k)){D.set(k,{d:d+w,c,pr:[[k0,mv]]});nq.push(t);}else if(D.get(k).d===d+w){D.get(k).c+=c;D.get(k).pr.push([k0,mv]);}};
    const here=[...Array(n).keys()].filter(i=>s.loc[i]===s.car);
    for(let m=1;m<1<<here.length;m++){const g=here.filter((_,j)=>m>>j&1);if(g.length>cap)continue;if(!g.some(i=>drivers.includes(P[i])))continue;
      if(s.dec&&!g.every(i=>suslu.includes(P[i])))continue;
      for(let to=0;to<4;to++){if(to===s.car)continue;const loc=s.loc.slice();g.forEach(i=>loc[i]=to);let dec=s.dec;let mv=g.map(i=>P[i]).join('+')+' '+L[s.car]+'→'+L[to];
        if(to===2&&!dec&&R.otoSus!==false){dec=true;mv+=' (araba süslenir)';
          // süslenen arabada izinli olmayan biri varsa çiçekçide iner, sorun değil
        }
        const t={loc,car:to,dec};
        // gelin salona ancak damatla, süslü arabayla ve herkes oradayken girer
        const gi=I['Defne'],ki=I['Kerem'];
        if(to===3&&g.includes(gi)){if(!dec||!g.includes(ki))continue;if(!loc.every(x=>x===3))continue;}
        if(loc[gi]===3&&!loc.every(x=>x===3))continue;
        if(R.damatSon&&loc[ki]===3&&!loc.every(x=>x===3))continue;
        let bad=false;for(let pl=0;pl<4&&!bad;pl++){const ids=[...Array(n).keys()].filter(i=>loc[i]===pl);if(ids.length&&!okPlace(ids,pl,t))bad=true;}
        if(bad)continue;push(t,mv,1);}}}
    for(const t of nq)if(isGoal(t))best=D.get(enc(t)).d;q=nq;}
  if(best===null)return {ok:false,states:D.size};
  const goals=[...D.keys()].filter(k=>D.get(k).d===best&&k.slice(0,n)==='3'.repeat(n)&&k[n+1]==='1');let cnt=0;goals.forEach(k=>cnt+=D.get(k).c);
  const all=[];const walk=(k,acc)=>{if(all.length>30)return;const pr=D.get(k).pr;if(!pr.length){all.push(acc);return;}for(const [pk,m] of pr)walk(pk,[m,...acc]);};goals.forEach(g=>walk(g,[]));
  return {ok:true,len:best,cnt,all};}
if(process.argv[1].endsWith('p9_dugun_ara.mjs')){
const names=['dunur','dunur2','cocuk','dedeYalniz','damatSon'];
for(const withDede of [false,true])for(const cap of [2,3])for(const elif of [true,false])for(let m=0;m<1<<names.length;m++){const sel=names.filter((_,i)=>m>>i&1);if(sel.includes('dunur')&&sel.includes('dunur2'))continue;if(!withDede&&sel.includes('dedeYalniz'))continue;
  const P=['Kerem','Defne','Gülten','Hatice','Necmi','Elif',...(withDede?['Dede']:[])];const start=[0,1,1,0,0,0,...(withDede?[0]:[])];
  const R={gorme:true,gelinYalniz:true};sel.forEach(s=>R[s]=true);
  const r=dugun({P,start,drivers:['Kerem','Necmi'],cap,suslu:['Kerem','Defne','Necmi',...(elif?['Elif']:[])],R});
  if(r.ok)console.log(JSON.stringify({withDede,cap,elif,sel:sel.join(','),len:r.len,cnt:r.cnt,yol:r.all[0].join(' | ')}));}
}
