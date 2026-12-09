// S — Ara kapı: iki yanında birer sürgü olan kapı, "ikisi de isterse" düzeneği.
// Her kardeş gizlice: istiyorsa kendi sürgüsünü açar (1), istemiyorsa kapalı tutar (0).
// Kural A (doğru): ikisi de, kararı ne olursa olsun, belirlenen anda kola basar.
// Kural B (yanlış): yalnız sürgüsünü açan kola basar; öbürü sesi duyar.
// Gözlem: kapı açıldı mı (a && b) + (B'de) karşı taraf kola bastı mı.
// Kontrol: kendi seçimi ve gözlemi bilinen kişi, öbürünün seçimi için kaç ihtimal görür?
const ad = ['istemiyor', 'istiyor'];
function analiz(kural) {
  console.log(`\n${kural}:`);
  for (const ben of [0, 1]) for (const o of [0, 1]) {
    const gozlem = (x, y) => kural === 'A'
      ? `kapı ${x && y ? 'açıldı' : 'açılmadı'}`
      : `kapı ${x && y ? 'açıldı' : 'açılmadı'}, karşı kol ${y ? 'oynadı' : 'oynamadı'}`;
    const g = gozlem(ben, o);
    const uyumlu = [0, 1].filter(y => gozlem(ben, y) === g);
    const bilgi = uyumlu.length === 1 ? `öbürünün ${ad[uyumlu[0]]} olduğunu ÖĞRENİR` : 'öbürü hakkında hiçbir şey öğrenmez';
    console.log(`  ben ${ad[ben].padEnd(9)} | öbürü ${ad[o].padEnd(9)} | ${g.padEnd(38)} -> ${bilgi}`);
  }
}
analiz('A'); analiz('B');
console.log('\nİstenen: istemeyen hiçbir satırda öğrenmemeli. A bunu sağlar; B\'de istemeyen, öbürünün istediğini kol sesinden öğrenir.');
