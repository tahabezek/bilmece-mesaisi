// C1 "Koridordaki sorular" tasarım taraması.
// Model: Kerem fotoğraftaki kişileri biliyor. Kural: (1) cevabını zaten bildiği soruyu sormaz
// (kalan adayların hepsi aynı cevabı verecekse o soru "boş"tur), (2) tek aday kaldığı an "Buldum" der, daha önce demez.
// Defne yalnız soruları duyar. Hedef t için gözlenen dizi (Q1..Qk, Buldum) tutarlı mı?
const F = ['gozluk','sapka','atki'];
export function tutarli(kisiler, t, sorular){
  let kalan = kisiler.map((_,i)=>i);
  for(const q of sorular){
    if(kalan.length===1) return false;            // zaten bulmuştu, soru sormazdı
    const vals = new Set(kalan.map(i=>kisiler[i][q]));
    if(vals.size<2) return false;                 // boş soru
    kalan = kalan.filter(i=>kisiler[i][q]===kisiler[t][q]);
  }
  return kalan.length===1;                         // tam burada "Buldum"
}
export function cozumler(kisiler, sorular){
  return kisiler.map((_,i)=>i).filter(t=>tutarli(kisiler,t,sorular));
}
// Arama: 6 kişi, 3 özellik, desenler 0..7 (çoklu küme), sorular G,H,A sırasıyla.
const sorular=[0,1,2];
const iyi=[];
function* coklu(n, min){ if(n===0){yield [];return;} for(let v=min; v<8; v++) for(const r of coklu(n-1,v)) yield [v,...r]; }
for(const des of coklu(6,0)){
  const kisiler = des.map(v=>[v&1?1:0, v&2?1:0, v&4?1:0]);
  const c = cozumler(kisiler, sorular);
  if(c.length!==1) continue;
  const t=c[0], tp=kisiler[t];
  const hepsiEvet = des.filter(v=>v===7).length;   // yem: üçü de evet olan
  const evetSay = tp.reduce((a,b)=>a+b,0);
  const ozelliksiz = des.filter(v=>v===0).length;
  if(hepsiEvet>=1 && evetSay===1 && ozelliksiz===0) iyi.push({des:des.map(v=>[v&1,v&2?1:0,v&4?1:0].join('')), hedef:tp.join('')});
}
console.log('Uygun tasarım sayısı:', iyi.length);
console.log(iyi.slice(0,15).map(x=>JSON.stringify(x)).join('\n'));
