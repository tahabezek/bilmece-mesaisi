// P — Çatlak ekran: dört kardeşten tam ikisi yalan söylüyor, ikisi doğru; telefonu tek kişi düşürdü.
// Zeynep: "Ben düşürdüm."      Mert: "Ben düşürmedim."
// Ece: "Ben düşürmedim."       Kaan: "Ece düşürmedi."
const P = ['Zeynep', 'Mert', 'Ece', 'Kaan'];
const soz = {
  Zeynep: c => c === 'Zeynep',
  Mert: c => c !== 'Mert',
  Ece: c => c !== 'Ece',
  Kaan: c => c !== 'Ece',
};
const cozum = [];
for (const c of P) {
  const yalancilar = P.filter(n => !soz[n](c));
  console.log(`   düşüren ${c} olsaydı yalancı sayısı: ${yalancilar.length}`);
  if (yalancilar.length === 2) cozum.push({ c, yalancilar });
}
console.log('Taranan durum: 4');
console.log('Çözüm sayısı:', cozum.length);
cozum.forEach(s => console.log('   düşüren:', s.c, '| yalancılar:', s.yalancilar.join(', ')));
