// Bayram gecesi yatakları: 3 oda x 2 yatak + salonda tek çekyat = 7 yer, 6 kişi. Her hamlede bir kişi boş yere geçer.
const P=['Dede','Nine','Kerem','Defne','Zehra','Elif'];const [D,N,K,F,Z,E]=[0,1,2,3,4,5];
const cap=[2,2,2,1];const R=4;
const ruleSets={
 A:[ g=>g.includes(D)&&g.length===2&&!g.includes(N),      // dede horlar: yanında ancak nine
     g=>g.includes(E)&&g.length===1,                       // Elif yalnız yatamaz
     g=>g.includes(N)&&(g.includes(F)||g.includes(Z)),     // kaynana-gelin aynı odada olmaz
   ],
 B:[ g=>g.includes(D)&&g.length===2&&!g.includes(N),
     g=>g.includes(E)&&g.length===1,
     g=>g.includes(N)&&(g.includes(F)||g.includes(Z)),
     g=>g.includes(F)&&g.includes(Z),                      // eltiler aynı odada olmaz
   ],
 C:[ g=>g.includes(D)&&g.length===2&&!g.includes(N),
     g=>g.includes(E)&&g.length===1,
     g=>g.includes(N)&&(g.includes(F)||g.includes(Z)),
     g=>g.includes(F)&&g.includes(Z),
     g=>g.includes(E)&&g.includes(K),                      // Kerem amca da horlar: Elif onunla uyuyamaz
   ],
};
function groups(a){const g=[[],[],[],[]];a.forEach((r,i)=>g[r].push(i));return g;}
function valid(a,rules){const g=groups(a);for(let r=0;r<R;r++){if(g[r].length>cap[r])return false;if(g[r].length&&rules.some(f=>f(g[r])))return false;}return true;}
function all(rules){const res=[];const a=Array(6).fill(0);(function rec(i){if(i===6){if(valid(a,rules))res.push(a.slice());return;}for(let r=0;r<R;r++){a[i]=r;rec(i+1);}})(0);return res;}
function bfsFrom(goal,rules){const key=a=>a.join('');const Dm=new Map([[key(goal),0]]),C=new Map([[key(goal),1]]);let q=[goal];
  while(q.length){const nq=[];for(const a of q){const d=Dm.get(key(a)),c=C.get(key(a));const g=groups(a);
    for(let p=0;p<6;p++)for(let r=0;r<R;r++){if(r===a[p]||g[r].length>=cap[r])continue;const b=a.slice();b[p]=r;if(!valid(b,rules))continue;const k=key(b);
      if(!Dm.has(k)){Dm.set(k,d+1);C.set(k,c);nq.push(b);}else if(Dm.get(k)===d+1)C.set(k,C.get(k)+c);}}q=nq;}
  return {Dm,C};}
const show=a=>{const g=groups(a);return g.map((x,i)=>(i<3?'Oda'+(i+1):'Salon')+':'+(x.map(i=>P[i]).join('+')||'boş')).join('  ');};
for(const [nm,rules] of Object.entries(ruleSets)){const st=all(rules);console.log('==',nm,'geçerli düzen',st.length);
  // hedef: Dede+Nine, Kerem+Defne, Zehra+Elif (odalar sabit: 1,2,3), salon boş
  const goal=[0,0,1,1,2,2];if(!valid(goal,rules)){console.log('hedef geçersiz');continue;}
  const {Dm,C}=bfsFrom(goal,rules);console.log('hedefe ulaşan düzen',Dm.size);
  const arr=[...Dm.entries()].sort((x,y)=>y[1]-x[1]).slice(0,8);arr.forEach(([k,d])=>console.log(d,'hamle, en kısa yol sayısı',C.get(k),' ',show(k.split('').map(Number))));
  const unreachable=st.filter(a=>!Dm.has(a.join('')));console.log('ulaşamayan',unreachable.length,unreachable.slice(0,3).map(show));
}
