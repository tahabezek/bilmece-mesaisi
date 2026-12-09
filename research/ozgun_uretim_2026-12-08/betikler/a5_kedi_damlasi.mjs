// A5 "Kedinin damlası" — protokol taraması.
// Evde 3 kişi; her biri günde en fazla bir kez, bilinmeyen saatte mutfağa uğrar; her gün en az biri uğrar.
// Mutfaktaki tek iz: damla şişesi ya ağzı yukarı (0) ya ağzı aşağı (1) duruyor. Konuşma/yazı yok.
// Uğrayan kişi şişenin durumunu görür, bugünün tarihini bilir; kediye damla verir ya da vermez, şişeyi istediği gibi bırakır.
// Şart: kedi HER GÜN TAM BİR KEZ damla alacak.
// Protokol = (şişe durumu, [gün paritesi]) -> (ver?, yeni durum). Başlangıç durumu planlayanlarca seçilir.
// Tüm protokoller × başlangıç durumları, tüm ziyaret düzenlerine karşı (gün başına 1..3 ziyaret, 8 gün) denenir.
// Not: herkes aynı kuralı uygular; kişiye özel kural da denenir (aşağıda).
const DAYS = 8, PEOPLE = 3;
// Ziyaret düzeni: her gün kaç kişinin uğradığı (1..3) — kural kişiden bağımsızsa yalnız sayı önemli.
function* schedules(d) { if (d === 0) { yield []; return; } for (const s of schedules(d - 1)) for (let k = 1; k <= PEOPLE; k++) yield [...s, k]; }
function check(rule, init) {
  for (const sch of schedules(DAYS)) {
    let b = init;
    for (let day = 0; day < DAYS; day++) {
      let doses = 0;
      for (let v = 0; v < sch[day]; v++) { const [give, nb] = rule(b, day % 2); if (give) doses++; b = nb; }
      if (doses !== 1) return false;
    }
  }
  return true;
}
// 1) Tarihe bakmayan kurallar: girdi b (2) -> çıktı (ver 0/1, yeni b 0/1): 4^2 = 16 kural
let ok1 = [];
for (let code = 0; code < 16; code++) {
  const out = [code & 3, (code >> 2) & 3];
  const rule = b => [out[b] & 1, out[b] >> 1];
  for (const init of [0, 1]) if (check(rule, init)) ok1.push({ code, init });
}
console.log('Tarihe bakmayan 16 kuraldan çalışan:', ok1.length);
// 2) Gün paritesine bakan kurallar: girdi (b, p) 4 -> 4^4 = 256 kural
const ok2 = [];
for (let code = 0; code < 256; code++) {
  const out = [0, 1, 2, 3].map(i => (code >> (2 * i)) & 3);
  const rule = (b, p) => { const o = out[b * 2 + p]; return [o & 1, o >> 1]; };
  for (const init of [0, 1]) if (check(rule, init)) ok2.push({ out, init });
}
console.log('Gün paritesine bakan 256 kuraldan çalışan:', ok2.length);
const ad = b => (b ? 'ağzı aşağı' : 'ağzı yukarı');
for (const { out, init } of ok2) {
  console.log(` başlangıç: ${ad(init)}`);
  for (const p of [0, 1]) for (const b of [0, 1]) { const o = out[b * 2 + p]; console.log(`   ${p ? 'çift' : 'tek'} gün, şişe ${ad(b)} -> ${o & 1 ? 'DAMLA VER' : 'verme'}, şişeyi ${ad(o >> 1)} bırak`); }
}
// 3) Sezgisel yanlışların karşı örneği
const naive = b => (b === 0 ? [1, 1] : [0, 1]); // "veren ters çevirir"
let b = 0; const log = [];
for (let day = 0; day < 3; day++) { let d = 0; const [g, nb] = naive(b); if (g) d++; b = nb; log.push(`gün ${day + 1}: ${d} damla`); }
console.log('Sezgisel ("veren şişeyi ters çevirir, kimse düzeltmez"):', log.join(', '));
// 4) Kişiye özel kural (ör. "en son yatan düzeltsin" benzeri) — kimse son olduğunu bilmediği için tarihsiz
//    her kişiye ayrı kural + kişisel bellek (dün ben verdim mi) ile de dene: 3 kişi, girdi (b, dünVerdimMi)
let ok4 = 0, total4 = 0;
const perms = [];
for (let c = 0; c < 256; c++) perms.push(c);
// kişisel bellek tek başına yetmiyor: kişi sayısı ve sıralama bilinmediği için örnek: aşağıda yalnız ortak kuralı + belleği deniyoruz
function check4(out, init) {
  // girdi: b, m (bu kişi dün damla verdi mi)
  function* sch2(d) { if (d === 0) { yield []; return; } for (const s of sch2(d - 1)) for (let mask = 1; mask < 8; mask++) for (const ord of [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]) yield [...s, ord.filter(i => mask >> i & 1)]; }
  for (const sch of sch2(4)) {
    let bb = init; const gaveY = [0, 0, 0];
    for (let day = 0; day < 4; day++) {
      let doses = 0; const gaveT = [0, 0, 0];
      for (const who of sch[day]) { const o = out[bb * 2 + gaveY[who]]; if (o & 1) { doses++; gaveT[who] = 1; } bb = o >> 1; }
      if (doses !== 1) return false;
      for (let i = 0; i < 3; i++) gaveY[i] = gaveT[i];
    }
  }
  return true;
}
for (let code = 0; code < 256; code++) { const out = [0, 1, 2, 3].map(i => (code >> (2 * i)) & 3); for (const init of [0, 1]) { total4++; if (check4(out, init)) ok4++; } }
console.log(`Tarihsiz ama "dün ben verdim mi" belleği olan ${total4} kural/başlangıçtan çalışan: ${ok4}`);
