import {tasima} from './motor.mjs';
// Düğün günü: Ev(0) - Kuaför(1) - Salon(2). Araba: sürücü dahil cap kişi.
const P=['Necmi','Kerem','Defne','Hatice','Gülten','Elif'];
const base={P,locs:['Ev','Kuaför','Salon'],drivers:['Necmi','Kerem'],start:[0,0,0,0,0,0],goal:L=>L.every(x=>x===2),edges:{0:[1,2],1:[0,2],2:[0,1]},finalFree:L=>L.every(x=>x===2)};
const R={
 gorme:(h,n,c)=>h('Kerem')&&h('Defne')&&!(c.fin),                              // damat gelini düğünden önce göremez
 dunur:(h)=>h('Hatice')&&h('Gülten')&&!h('Kerem')&&!h('Defne'),                // dünürler: yanlarında gelin ya da damat yoksa tartışır
 dunur2:(h)=>h('Hatice')&&h('Gülten')&&!h('Necmi'),                            // dünürler: Necmi yoksa
 kaynana:(h)=>h('Hatice')&&h('Defne')&&!h('Kerem')&&!h('Necmi'),               // kaynana gelini yalnız bulursa
 kaynana2:(h)=>h('Hatice')&&h('Defne')&&!h('Gülten'),                          // kaynana gelinle, annesi yokken
 cocuk:(h)=>h('Elif')&&!(h('Necmi')||h('Kerem')||h('Defne')||h('Hatice')||h('Gülten')),
 cocukAnne:(h,n)=>h('Elif')&&!(h('Defne')||h('Gülten'))&&n>1?false:false,
 gelinYalniz:(h,n)=>h('Defne')&&n===1,                                          // gelin tek başına kalmaz
 damatKaynana:(h)=>h('Kerem')&&h('Gülten')&&!h('Necmi')&&!h('Hatice'),          // damat kayınvalidesiyle baş başa kalamaz
};
const names=['gorme','dunur','dunur2','kaynana','kaynana2','cocuk','gelinYalniz','damatKaynana'];
const out=[];
for(const cap of [2,3])for(const kuCap of [1,2,3])for(let m=1;m<1<<names.length;m++){if(!(m&1))continue;const sel=names.filter((_,i)=>m>>i&1);if(sel.includes('dunur')&&sel.includes('dunur2'))continue;if(sel.includes('kaynana')&&sel.includes('kaynana2'))continue;
  const cfg={...base,cap,rules:sel.map(s=>R[s]),locCap:{1:kuCap}};
  const r=tasima(cfg);if(!r.ok)continue;
  const noK=tasima({...cfg,edges:{0:[2],2:[0]}});
  out.push({cap,kuCap,sel:sel.join(','),len:r.len,cnt:r.cnt,kuaforsuz:noK.ok?noK.len:'X',path:r.path.join(' | ')});}
out.sort((a,b)=>(b.kuaforsuz==='X')-(a.kuaforsuz==='X')||b.len-a.len||a.cnt-b.cnt);
out.slice(0,14).forEach(o=>console.log(JSON.stringify(o)));console.log(out.length,'çözülebilir bileşim;', out.filter(o=>o.kuaforsuz==='X').length,'tanesi kuaförsüz imkânsız');
