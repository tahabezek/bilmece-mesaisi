// Tavla pulları (Tait): yan yana iki pulu sırasını bozmadan iki boş yere taşı.
function coz(start,goalFn,maxd=8){const D=new Map([[start,{d:0,c:1,pr:[]}]]);let q=[start],best=null;
  while(q.length&&best===null){const nq=[];for(const s of q){const {d,c}=D.get(s);const e=s.indexOf('__');
    for(let i=0;i<s.length-1;i++){if(s[i]==='_'||s[i+1]==='_')continue;const a=s.split('');a[e]=s[i];a[e+1]=s[i+1];a[i]='_';a[i+1]='_';const t=a.join('');const mv=`${i+1}-${i+2}→${e+1}-${e+2}`;
      if(!D.has(t)){D.set(t,{d:d+1,c,pr:[[s,mv]]});nq.push(t);}else if(D.get(t).d===d+1){D.get(t).c+=c;D.get(t).pr.push([s,mv]);}}}
    for(const t of nq)if(goalFn(t))best=D.get(t).d;q=nq;if(D.get(q[0]||start).d>=maxd)break;}
  if(best===null)return null;const goals=[...D.keys()].filter(k=>D.get(k).d===best&&goalFn(k));let cn=0;goals.forEach(k=>cn+=D.get(k).c);
  const all=[];const walk=(k,acc)=>{if(all.length>12)return;const pr=D.get(k).pr;if(!pr.length){all.push(acc);return;}for(const [pk,m] of pr)walk(pk,[[m,k],...acc]);};goals.forEach(g=>walk(g,[]));return {len:best,cnt:cn,goals,all};}
const ayrik=t=>{const x=t.replace(/_/g,'');const core=t.replace(/^_+|_+$/g,'');return !core.includes('_')&&/^(B+S+|S+B+)$/.test(x);};
for(const [n,st] of [[3,'__BSBSBS'],[4,'__BSBSBSBS'],[4,'BSBSBSBS__'],[5,'__BSBSBSBSBS']]){const r=coz(st,ayrik,10);console.log(st,'→',r?`${r.len} hamle, ${r.cnt} en kısa çözüm; bitişler: ${r.goals.join(' ')}`:'yok');if(r)r.all.slice(0,4).forEach(a=>console.log('   ',a.map(x=>x[0]+' ['+x[1]+']').join('  ')));}
