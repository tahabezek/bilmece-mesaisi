// S — Aynı şüphe: iskambil + zarf + poşet düzeneği.
// Defne (d) ve Necmi (n) üç addan birinden şüpheleniyor. Her adın altına
// ikisi de ters birer kart koyar (şüphelisine kırmızı). Her adın iki kartı
// bir zarfa girer, zarflar poşette karıştırılır (6 sıralamadan biri), açılır.
// Kontrol: (1) sonuç her zaman doğru; (2) farklıysa, Defne'nin gözünden
// Necmi'nin şüphelisi için kalan adaylar tam olarak "d dışındaki herkes"
// (yani "farklı" sözünden fazla bilgi yok); Necmi için de aynısı.
// (3) Poşet adımı atlanırsa ne sızar?
const ADLAR = ['Kerem', 'Rıza', 'Hikmet'];
const perms = [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const zarflar = (d, n) => ADLAR.map((_, i) => (i === d ? 1 : 0) + (i === n ? 1 : 0)); // her zarftaki kırmızı sayısı
const gorunen = (d, n, p) => p.map(i => zarflar(d, n)[i]).join(''); // poşetten çıkış sırasıyla
let hata = 0;
for (let d = 0; d < 3; d++) for (let n = 0; n < 3; n++) {
  for (const p of perms) {
    const g = gorunen(d, n, p);
    const ayni = g.includes('2');
    if (ayni !== (d === n)) { hata++; console.log('YANLIŞ SONUÇ', d, n, g); }
  }
}
console.log('1) Sonuç doğruluğu: 9 seçim x 6 karıştırma =', 54 - hata, '/ 54 doğru');
// 2) Defne'nin bilgisi: kendi d'sini ve gördüğü dizilimi biliyor. Hangi n'ler bununla uyumlu?
let sizinti = 0;
for (let d = 0; d < 3; d++) for (let n = 0; n < 3; n++) for (const p of perms) {
  const g = gorunen(d, n, p);
  const uyumlu = new Set();
  for (let m = 0; m < 3; m++) for (const q of perms) if (gorunen(d, m, q) === g) uyumlu.add(m);
  const beklenen = d === n ? [d] : [0,1,2].filter(x => x !== d);
  const ok = beklenen.length === uyumlu.size && beklenen.every(x => uyumlu.has(x));
  if (!ok) { sizinti++; console.log('SIZINTI', ADLAR[d], ADLAR[n], g, [...uyumlu]); }
}
console.log('2) Defne (ve simetriyle Necmi) "farklı" dışında bir şey öğreniyor mu? sızan durum sayısı =', sizinti);
// 3) Poşet olmadan (zarflar adların sırasıyla açılırsa):
let poşetsizSizinti = 0;
for (let d = 0; d < 3; d++) for (let n = 0; n < 3; n++) if (d !== n) {
  const g = zarflar(d, n).join('');
  const uyumlu = [0,1,2].filter(m => zarflar(d, m).join('') === g);
  if (uyumlu.length === 1) poşetsizSizinti++;
}
console.log('3) Poşet adımı olmasa, farklı şüphelerde öbürünün adı açığa çıkan durum:', poşetsizSizinti, '/ 6');
