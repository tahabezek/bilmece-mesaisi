// Z — Çırağın maçı (Carroll, berber dükkânı paradoksu). Her kişi için true = dışarıda.
// Kısıtlar: dükkân hiç boş kalmaz (en az biri içeride); Rıza Amca dışarıdaysa Kerem de dışarıda (onsuz çıkmaz).
const durumlar = [];
for (let m = 0; m < 8; m++) {
  const R = !!(m & 1), K = !!(m & 2), C = !!(m & 4);
  if (R && K && C) continue;      // dükkân boş kalamaz
  if (R && !K) continue;          // Rıza Amca Kerem'siz çıkmaz
  durumlar.push({ R, K, C });
}
const ad = d => `Rıza ${d.R ? 'dışarıda' : 'içeride'}, Kerem ${d.K ? 'dışarıda' : 'içeride'}, Cemal ${d.C ? 'dışarıda' : 'içeride'}`;
console.log('Taranan durum: 8, kurallara uyan:', durumlar.length);
durumlar.forEach(d => console.log('  ', ad(d)));
const cemalDisarida = durumlar.filter(d => d.C);
console.log('Cemal dışarıda olabilir mi?', cemalDisarida.length > 0 ? 'evet (' + cemalDisarida.length + ' durum)' : 'hayır');
console.log('Cemal dışarıdayken Rıza Amca hep içeride mi?', cemalDisarida.every(d => !d.R) ? 'evet' : 'hayır');
console.log('Cemal dışarıdayken Kerem hep içeride mi?', cemalDisarida.every(d => !d.K) ? 'evet' : 'hayır');
