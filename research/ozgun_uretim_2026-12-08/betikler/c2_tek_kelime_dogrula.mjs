import { eslemeler, yol, ibr } from './c2_tek_kelime.mjs';
const W=['gözlük','şapka','atkı','bıyık','baston'];
const ad=['Sevgi','Necmi','Efe','İsmet','Rıza Dede'];
const b=(...ws)=>ws.reduce((m,w)=>m|(1<<W.indexOf(w)),0);
const K=[b('gözlük'), b('gözlük','şapka'), b('şapka','atkı'), b('atkı','bıyık'), b('bıyık','baston')];
const e=eslemeler(K,5);
console.log('Birebir eşleme sayısı:', e.length);
e.forEach(m=>console.log('  ', m.map((s,i)=>ad[i]+'='+W[s]).join(', ')));
const y=yol(K,5); console.log('Zorunlu adımlar:', y.adim.map(a=>`${W[a[0]]}->${ad[a[1]]} (${a[2]})`).join(' | '));
const L=ibr(K,5); console.log('IBR sabit nokta:', W.map((w,s)=>w+'->'+L[s].map(i=>ad[i]).join('/')).join(', '));
console.log('Duyulan "atkı": kelimenin göründüğü kişiler =', K.map((m,i)=>i).filter(i=>K[i]&b('atkı')).map(i=>ad[i]), '; cevap =', ad[e[0].indexOf(2)]);
// Sessizlik denemesi: 5 kişi + sessizlik (herkese uyar) -> tek eşleme mümkün mü? (sessizliğin sahibi özellikliyse takas)
let tek=0, toplam=0;
for(let a=1;a<32;a++)for(let c=a;c<32;c++)for(let d=c;d<32;d++)for(let f=d;f<32;f++)for(let g=f;g<32;g++){ // 5 kişi, 5 kelime + sessizlik = 6 işaret > 5 kişi; asıl test: 4 kelime + sessizlik
}
const W4=4; let teksay=0, oz=0;
for(let a=1;a<16;a++)for(let c=a;c<16;c++)for(let d=c;d<16;d++)for(let f=d;f<16;f++)for(let g=f;g<16;g++){
  const KK=[a,c,d,f,g].map(m=>m|16); // bit4 = sessizlik herkese uyar
  const ee=eslemeler(KK,5); if(ee.length===1) teksay++;
}
console.log('Sessizlik sürümü (herkesin en az bir özelliği var, 4 kelime + sessizlik): tek eşlemeli tasarım sayısı =', teksay);
