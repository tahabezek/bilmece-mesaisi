// P — Mahalle camı: her çocuk iki cümle kuruyor, birini doğru birini yanlış.
// Emre:  "Ben atmadım. Bakkalın camı kırıldı."
// Burak: "Emre atmadı. Ayten Teyze'nin camı kırıldı."
// Cem:   "Ben atmadım. Muhtarın camı kırıldı."
const K = ['Emre', 'Burak', 'Cem'];
const C = ['bakkal', 'Ayten Teyze', 'muhtar'];
const soz = {
  Emre: [w => w.k !== 'Emre', w => w.c === 'bakkal'],
  Burak: [w => w.k !== 'Emre', w => w.c === 'Ayten Teyze'],
  Cem: [w => w.k !== 'Cem', w => w.c === 'muhtar'],
};
const cozum = [];
for (const k of K) for (const c of C) {
  const w = { k, c };
  if (K.every(n => soz[n][0](w) !== soz[n][1](w))) cozum.push(w);
}
console.log('Taranan durum:', K.length * C.length, '(atan × cam)');
console.log('Çözüm sayısı:', cozum.length);
cozum.forEach(w => console.log('   atan:', w.k, '| cam:', w.c));
