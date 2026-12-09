// P — 1 Nisan: Necmi bugün ağzını her açtığında yalan söylüyor. Çiçeği bir ya da birkaç kişi getirdi.
// Necmi: "Defne getirmediyse Sinan getirdi."
// Necmi: "İsmet'le ikimiz birden getirmedik."
const P = ['Defne', 'Necmi', 'Sinan', 'İsmet'];
const soz = [
  g => g.Defne || g.Sinan,     // "Defne getirmediyse Sinan getirdi"
  g => !(g.İsmet && g.Necmi),  // "İsmet'le ikimiz birden getirmedik"
];
const cozum = [];
for (let m = 1; m < 16; m++) { // en az bir kişi getirdi
  const g = {}; P.forEach((p, i) => (g[p] = !!((m >> i) & 1)));
  if (soz.every(f => !f(g))) cozum.push(P.filter(p => g[p]));
}
console.log('Taranan durum: 15 (boş olmayan alt kümeler)');
console.log('Çözüm sayısı:', cozum.length);
cozum.forEach(s => console.log('   getiren(ler):', s.join(', ')));
