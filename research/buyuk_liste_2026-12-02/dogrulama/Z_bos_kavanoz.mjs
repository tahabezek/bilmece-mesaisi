// Z — Boş kavanoz (Smullyan, Müfettiş Craig kalıbı). İşi yapanlar kümesi S ⊆ {Ali, Berk, Can}, S boş değil.
// Kısıtlar: Ali dolaba tek başına yetişemez (Ali ∈ S ⇒ yanında biri var).
//           Can hiçbir yaramazlığı yalnız yapmaz (Can ∈ S ⇒ yanında biri var).
//           Ali ile Can küs, aynı işe girmezler (ikisi birden S'de olamaz).
//           İsteğe bağlı: Berk reçel sevmez, tek başına kavanozu boşaltmaz ({Berk} yalnız olamaz).
const K = ['Ali', 'Berk', 'Can'];
for (const berkYalnizOlmaz of [false, true]) {
  const gecerli = [];
  for (let m = 1; m < 8; m++) {
    const S = K.filter((_, i) => m & (1 << i));
    const v = n => S.includes(n);
    if (v('Ali') && S.length < 2) continue;
    if (v('Can') && S.length < 2) continue;
    if (v('Ali') && v('Can')) continue;
    if (berkYalnizOlmaz && S.length === 1 && v('Berk')) continue;
    gecerli.push(S);
  }
  const kesin = K.filter(n => gecerli.every(S => S.includes(n)));
  const kesinMasum = K.filter(n => gecerli.every(S => !S.includes(n)));
  console.log(`"Berk yalnız yapmaz" kısıtı ${berkYalnizOlmaz ? 'açık' : 'kapalı'}:`);
  console.log('  taranan küme: 7, geçerli küme:', gecerli.length, gecerli.map(s => '{' + s.join(', ') + '}').join(' '));
  console.log('  her durumda işin içinde olan:', kesin.join(', ') || 'yok');
  console.log('  her durumda masum olan:', kesinMasum.join(', ') || 'yok');
}
