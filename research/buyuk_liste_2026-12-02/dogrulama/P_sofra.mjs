// P — Bayram sofrası: dört akraba söz verdi, hepsi sözünü tuttu; sofra boş kalmadı.
// Nurten: "Hayri gelirse ben gelmem."        Hayri: "Nurten gelmezse ben de gelmem."
// Cemile: "Hayri gelmezse ben de gelmem."    Rasim: "Cemile gelmezse ben de gelmem."
const P = ['Nurten', 'Hayri', 'Cemile', 'Rasim'];
const soz = [
  g => !(g.Hayri && g.Nurten),
  g => g.Nurten || !g.Hayri,
  g => g.Hayri || !g.Cemile,
  g => g.Cemile || !g.Rasim,
];
const cozum = [];
for (let m = 0; m < 16; m++) {
  const g = {}; P.forEach((p, i) => (g[p] = !!((m >> i) & 1)));
  if (P.some(p => g[p]) && soz.every(f => f(g))) cozum.push(P.filter(p => g[p]));
}
console.log('Taranan durum: 16 (kim geldi / gelmedi)');
console.log('Çözüm sayısı:', cozum.length);
cozum.forEach(s => console.log('   gelen(ler):', s.join(', ')));
