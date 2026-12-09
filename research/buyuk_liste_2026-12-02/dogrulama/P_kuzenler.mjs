// P — Kuzenlerin yaşı: dört cümleden yalnız biri yanlış. Üç kuzen, yaşları farklı.
// Nurten: "Selin, Burak'tan büyük."   Hayriye: "Burak, Onur'dan büyük."
// Gönül: "Onur, Selin'den büyük."     Saadet: "Selin ortanca."
const P = ['Selin', 'Burak', 'Onur'];
const perms = a => a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));
const cumle = [ // sıra 1 = en büyük
  ['Nurten', o => o.Selin < o.Burak],
  ['Hayriye', o => o.Burak < o.Onur],
  ['Gönül', o => o.Onur < o.Selin],
  ['Saadet', o => o.Selin === 2],
];
const cozum = [];
for (const p of perms([1, 2, 3])) {
  const o = {}; P.forEach((n, i) => (o[n] = p[i]));
  const yanlis = cumle.filter(([, f]) => !f(o)).map(([k]) => k);
  if (yanlis.length === 1) cozum.push({ o, yanlis: yanlis[0] });
}
console.log('Taranan sıralama: 6');
console.log('Çözüm sayısı:', cozum.length);
cozum.forEach(({ o, yanlis }) => console.log('  ', P.slice().sort((a, b) => o[a] - o[b]).join(' > '), '| yanlış hatırlayan:', yanlis));
