// P — Bisiklet yarışı: birinci ve sonuncu yalan, ortadaki ikisi doğru söylüyor.
// Kaan: "Birinci ben geldim."   Ece: "Mert benden önce geldi."
// Mert: "Ben ikinci olmadım."    Zeynep: "Ece sonuncu değil."
const P = ['Kaan', 'Ece', 'Mert', 'Zeynep'];
const perms = a => a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));
const soz = {
  Kaan: o => o.Kaan === 1,
  Ece: o => o.Mert < o.Ece,
  Mert: o => o.Mert !== 2,
  Zeynep: o => o.Ece !== 4,
};
const cozum = [];
let taranan = 0;
for (const p of perms([1, 2, 3, 4])) {
  taranan++;
  const o = {}; P.forEach((n, i) => (o[n] = p[i]));
  const tutarli = P.every(n => soz[n](o) === !(o[n] === 1 || o[n] === 4)); // 1. ve 4. yalancı
  if (tutarli) cozum.push(o);
}
console.log('Taranan sıralama:', taranan);
console.log('Çözüm sayısı:', cozum.length);
for (const o of cozum) console.log('  ', P.slice().sort((a, b) => o[a] - o[b]).map((n, i) => `${i + 1}. ${n}`).join(', '));
