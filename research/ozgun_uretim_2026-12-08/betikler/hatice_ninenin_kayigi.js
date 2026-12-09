// Hatice Nine'nin kayığı: tam doğrulama + bütün en kısa çözümleri listele
const P=['Hatice','Kerem','Defne','Zehra','Elif','Cakir'];const I=p=>P.indexOf(p);
const adults=['Hatice','Kerem','Defne','Zehra'];
const rules=[
 h=>h('Hatice')&&(h('Defne')||h('Zehra'))&&!h('Kerem'),            // kaynana-gelin
 h=>h('Defne')&&h('Zehra')&&!h('Kerem')&&!h('Elif'),                 // eltiler
 h=>h('Cakir')&&(h('Defne')||h('Zehra'))&&!h('Hatice')&&!h('Kerem'), // köpek
 h=>h('Elif')&&!adults.some(h),                                      // çocuk
];
const ok=ids=>!rules.some(r=>r(p=>ids.includes(I(p))));
const rowers=['Hatice','Kerem'],CAP=2;
function run(mid,midCap){const n=6,locs=mid?[0,1,2]:[0,2];
  const enc=(L,b)=>L.join('')+b;const st=enc(Array(n).fill(0),0);
  const D=new Map([[st,0]]),PR=new Map([[st,[]]]);let q=[[Array(n).fill(0),0]],best=null;
  while(q.length){const nq=[];for(const [L,b] of q){const k0=enc(L,b);if(best!==null&&D.get(k0)>=best)continue;
    const here=[...Array(n).keys()].filter(i=>L[i]===b);
    for(let m=1;m<1<<here.length;m++){const g=here.filter((_,j)=>m>>j&1);if(g.length>CAP)continue;
      if(!g.some(i=>rowers.includes(P[i])))continue;if(!ok(g))continue;
      for(const to of locs){if(to===b)continue;const NL=L.slice();g.forEach(i=>NL[i]=to);
        if(mid&&NL.filter(x=>x===1).length>midCap)continue;
        if(!locs.every(lc=>ok([...Array(n).keys()].filter(i=>NL[i]===lc))))continue;
        const k=enc(NL,to),d=D.get(k0)+1;
        if(!D.has(k)){D.set(k,d);PR.set(k,[[k0,g,b,to]]);nq.push([NL,to]);if(NL.every(x=>x===2)&&best===null)best=d;}
        else if(D.get(k)===d)PR.get(k).push([k0,g,b,to]);}}}q=nq;}
  return {best,D,PR};}
const nm=['İskele','Kayalık','Karşı'];
const direct=run(false);console.log('Kayalıksız:',direct.best===null?'İMKÂNSIZ':direct.best+' sefer');
const one=run(true,1);console.log('Kayalık 1 kişilik:',one.best===null?'İMKÂNSIZ':one.best+' sefer');
const r=run(true,2);console.log('Kayalık 2 kişilik:',r.best,'sefer');
// bütün en kısa yolları çıkar
const goals=[...r.D.keys()].filter(k=>/^2{6}\d$/.test(k)&&r.D.get(k)===r.best);
const paths=[];const walk=(k,acc)=>{const pr=r.PR.get(k);if(!pr.length){paths.push(acc);return;}for(const [p,g,a,t] of pr)walk(p,[g.map(i=>P[i]).join('+')+' '+nm[a]+'→'+nm[t],...acc]);};
goals.forEach(g=>walk(g,[]));console.log('En kısa çözüm sayısı:',paths.length);paths.forEach((p,i)=>console.log('\n#'+(i+1)+'\n '+p.map((s,j)=>(j+1)+'. '+s).join('\n ')));
