// P — Esnaf lokantası: altı menü. Necmi yalnız çorbayı, Defne yalnız yemeği duydu.
// Defne: "Bilmiyorum."   Necmi: "Ben de bilmiyordum; şimdi biliyorum."
const W0 = [
  ['mercimek', 'köfte'], ['mercimek', 'kuru fasulye'],
  ['ezogelin', 'tavuk'], ['ezogelin', 'kuru fasulye'],
  ['yayla', 'köfte'], ['yayla', 'kuru fasulye'],
];
// a = 0: çorba (Necmi bilir), a = 1: yemek (Defne bilir)
const bilir = (W, w, a) => W.filter(x => x[a] === w[a]).length === 1;
const W1 = W0.filter(w => !bilir(W0, w, 1));                    // Defne bilmiyor
const W2 = W1.filter(w => !bilir(W0, w, 0) && bilir(W1, w, 0)); // Necmi başta bilmiyordu, şimdi biliyor
console.log('Başlangıç menü:', W0.length, '| Defne konuştuktan sonra kalan:', W1.length);
console.log('Çözüm sayısı:', W2.length);
W2.forEach(w => console.log('  ', w.join(' + ')));
