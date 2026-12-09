// P — Tahtadaki karikatür: dördünden yalnız biri doğru söylüyor; çizen tek kişi ve bu dördünden biri.
// Arda: "Ben çizmedim."    Buse: "Çizen ya Cem ya Deniz."
// Cem: "Deniz çizmedi."    Deniz: "Buse doğru söylüyor."
const P = ['Arda', 'Buse', 'Cem', 'Deniz'];
const cozum = [];
for (const c of P) {
  const buse = c === 'Cem' || c === 'Deniz';
  const d = { Arda: c !== 'Arda', Buse: buse, Cem: c !== 'Deniz', Deniz: buse };
  const dogru = P.filter(n => d[n]);
  if (dogru.length === 1) cozum.push({ ciz: c, dogruSoyleyen: dogru[0] });
}
console.log('Taranan durum:', P.length);
console.log('Çözüm sayısı:', cozum.length);
cozum.forEach(s => console.log('   çizen:', s.ciz, '| doğru söyleyen:', s.dogruSoyleyen));
