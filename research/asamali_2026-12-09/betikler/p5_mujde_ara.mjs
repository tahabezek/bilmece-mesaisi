// Müjde zinciri: Zehra sırayla arar; duyan, huyu gereği bir kişiye hemen haber verir (zincir).
export function mujde({n,fwd,blocked,direct,before,notfrom}){
  const sols=[];let tried=0;
  const rec=(t,src,seq,clock)=>{
    if(t.every(x=>x>=0)){tried++;for(const x of direct)if(src[x]!==-1)return;for(const [x,y] of before)if(!(t[x]<t[y]))return;for(const [x,y] of notfrom)if(src[x]===y)return;sols.push(seq.slice());return;}
    for(let x=0;x<n;x++){if(t[x]>=0||blocked.includes(x))continue;const T=t.slice(),S=src.slice();let c=clock;T[x]=c++;S[x]=-1;let cur=x;while(fwd[cur]!==undefined&&T[fwd[cur]]<0){const y=fwd[cur];T[y]=c++;S[y]=cur;cur=y;}
      // erken budama
      let bad=false;for(const d of direct)if(T[d]>=0&&S[d]!==-1)bad=true;for(const [a,b] of before)if(T[b]>=0&&(T[a]<0||T[a]>T[b]))bad=true;for(const [a,b] of notfrom)if(S[a]===b)bad=true;if(bad)continue;
      seq.push(x);rec(T,S,seq,c);seq.pop();}};
  rec(Array(n).fill(-1),Array(n).fill(-2),[],0);return sols;}
if(process.argv[1].endsWith('p5_mujde_ara.mjs')){
let seed=+process.argv[2]||7;const rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const ri=n=>Math.floor(rnd()*n);const n=6;const out=[];
for(let it=0;it<400000;it++){const fwd={};const nf=3+ri(2);while(Object.keys(fwd).length<nf){const a=ri(n),b=ri(n);if(a!==b)fwd[a]=b;}
  const blocked=[ri(n)];if(!Object.values(fwd).includes(blocked[0]))continue;
  const direct=[];const nd=1+ri(2);while(direct.length<nd){const x=ri(n);if(!direct.includes(x)&&!blocked.includes(x))direct.push(x);}
  const before=[];const nb=2+ri(2);while(before.length<nb){const a=ri(n),b=ri(n);if(a!==b&&!before.some(p=>(p[0]===a&&p[1]===b)||(p[0]===b&&p[1]===a)))before.push([a,b]);}
  const notfrom=[];
  const cfg={n,fwd,blocked,direct,before,notfrom};const s=mujde(cfg);if(s.length<1||s.length>2)continue;
  // kısıtların hepsi gerekli mi? (birini çıkarınca çözüm sayısı artmalı)
  let gerek=true;for(let i=0;i<before.length&&gerek;i++){const b2=before.filter((_,j)=>j!==i);if(mujde({...cfg,before:b2}).length===s.length)gerek=false;}
  for(let i=0;i<direct.length&&gerek;i++){const d2=direct.filter((_,j)=>j!==i);if(mujde({...cfg,direct:d2}).length===s.length)gerek=false;}
  if(!gerek)continue;const serbest=mujde({...cfg,before:[],direct:[]}).length;
  // zincirle duyan kişi sayısı
  const L=s[0].length;out.push({fwd,blocked,direct,before,sol:s,L,serbest,zincir:n-L});}
out.sort((a,b)=>b.serbest-a.serbest||b.zincir-a.zincir);const seen=new Set();let k=0;for(const o of out){const key=JSON.stringify([o.fwd,o.blocked]);if(seen.has(key))continue;seen.add(key);console.log(JSON.stringify(o));if(++k>=12)break;}console.log(out.length);}
