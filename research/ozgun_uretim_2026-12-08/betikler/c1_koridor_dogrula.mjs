// C1 ve C3 doğrulaması: seçilen fotoğraf.
import { cozumler, tutarli } from './c1_koridor_arama.mjs';
const ad = ['Necmi','Rıza Amca','Sevgi','Gülten Teyze','Elif','Efe'];
//            gözlük şapka atkı kız
const K = [ [1,1,1,0], [1,0,0,0], [0,1,0,1], [0,0,1,1], [0,1,1,1], [0,1,1,0] ];
const Q = {gozluk:0, sapka:1, atki:2, kiz:3};
console.log('\n== C1: duyulan dizi: Gözlüklü mü? Şapkalı mı? Atkılı mı? Buldum ==');
const c = cozumler(K,[0,1,2]);
console.log('Tutarlı hedef(ler):', c.map(i=>ad[i]));
for(let t=0;t<K.length;t++){ console.log(' ', ad[t].padEnd(13), tutarli(K,t,[0,1,2])?'TUTARLI':'elenir'); }
// Kerem'in gerçekten bu soruları sorup soramayacağını adım adım göster
console.log('\nİlk akla gelen "üçüne de evet" =', ad[K.findIndex(k=>k[0]&&k[1]&&k[2])], '-> elenir mi?', !tutarli(K,0,[0,1,2]));
// Alternatif soru sıraları için de (bilgi amaçlı) kaç hedef tutarlı
console.log('\n== 2 soruluk sade sürüm (5 kişi): Gözlüklü mü? Şapkalı mı? Buldum ==');
const ad2=['Necmi','Rıza Amca','Sevgi','Gülten Teyze','Efe'];
const K2=[[1,1],[1,1],[0,1],[0,1],[0,0]];
console.log('Tutarlı:', cozumler(K2,[0,1]).map(i=>ad2[i]));

console.log('\n== C3 Kalkan: sabit soru listesi [gözlük, şapka, atkı, kız] ==');
const liste=[0,1,2,3];
const imzalar = K.map(k=>liste.map(q=>k[q]).join(''));
console.log('Cevap imzaları:', Object.fromEntries(ad.map((a,i)=>[a,imzalar[i]])));
console.log('Kerem her hedefi ayırabiliyor mu?', new Set(imzalar).size===K.length);
console.log('Defne\'nin duyduğu metin her hedef için aynı mı? EVET (soru listesi cevaba bağlı değil, Buldum hep 4. sorudan sonra).');
// Uyarlamalı (akıllı) Kerem'in sızdırdığını göster: her hedef için duyulan transkript
function uyarlamali(t){ // açgözlü: kalanları en dengeli bölen ilk soruyu sor
  let kalan=K.map((_,i)=>i), tr=[];
  while(kalan.length>1){
    let en=null,best=1e9; for(const q of [0,1,2,3]){ const e=kalan.filter(i=>K[i][q]).length; const s=Math.abs(2*e-kalan.length); if(e>0&&e<kalan.length&&s<best){best=s;en=q;} }
    tr.push(en); kalan=kalan.filter(i=>K[i][en]===K[t][en]);
  }
  return tr.join('-');
}
const trs = K.map((_,t)=>uyarlamali(t));
console.log('Akıllı (uyarlamalı) Kerem transkriptleri:', Object.fromEntries(ad.map((a,i)=>[a,trs[i]])));
console.log('Farklı transkript sayısı:', new Set(trs).size, '-> Defne kaç kişiyi ayırabilir');
