// 212–216 doğrulama (12 Ara 2026). node dogrulama.mjs
// ---------- 212 Kasa ----------
{
  // Kişiler: 0=müdür, 1..4 çalışan. Bir kilit = anahtarı OLMAYANLAR kümesi (5 bit maske, boş değil).
  const P = 5, tum = [];
  for (let m = 1; m < 31; m++) tum.push(m); // herkesin açamadığı kilit (31) anlamsız
  const gruplar = { acamaz: [], acar: [] };
  gruplar.acamaz.push(1); // müdür tek
  for (let i = 1; i <= 4; i++) gruplar.acar.push(1 | (1 << i));
  for (let i = 1; i <= 4; i++) for (let j = i + 1; j <= 4; j++) gruplar.acamaz.push((1 << i) | (1 << j));
  for (let i = 1; i <= 4; i++) gruplar.acar.push(30 & ~(1 << i));
  // grup G kilidi (eksikler kümesi S) açar <=> G, S'nin alt kümesi değil
  const acar = (G, S) => (G & ~S) !== 0;
  // izinli kilitler: "açar" gruplarının hepsi açabilmeli
  const izinli = tum.filter(S => gruplar.acar.every(G => acar(G, S)));
  // her "açamaz" grup için onu durduran en az bir kilit gerek: en küçük örtü
  const durdurur = izinli.map(S => gruplar.acamaz.map(G => !acar(G, S)));
  let enAz = null;
  for (let k = 1; k <= izinli.length && !enAz; k++) {
    const sec = (bas, secili) => {
      if (secili.length === k) {
        if (gruplar.acamaz.every((_, gi) => secili.some(si => durdurur[si][gi]))) enAz = secili.map(i => izinli[i]);
        return;
      }
      for (let i = bas; i < izinli.length && !enAz; i++) sec(i + 1, [...secili, i]);
    };
    sec(0, []);
  }
  const ad = ['Müdür', 'Ç1', 'Ç2', 'Ç3', 'Ç4'];
  console.log('212 kasa: izinli kilit türü', izinli.length, '| en az kilit:', enAz.length);
  console.log('   kilitler (anahtarı olmayanlar):', enAz.map(S => ad.filter((_, i) => S >> i & 1).join('+')).join(' | '));
  console.log('   anahtar sayıları:', ad.map((a, i) => a + ' ' + enAz.filter(S => !(S >> i & 1)).length).join(', '));
}
// ---------- 213 Laboratuvar ----------
{
  // Hamming(7,4): 16 kod sözcüğü, en küçük uzaklık 3
  const kod = [];
  for (let d = 0; d < 16; d++) {
    const b = [d >> 3 & 1, d >> 2 & 1, d >> 1 & 1, d & 1];
    const p1 = b[0] ^ b[1] ^ b[3], p2 = b[0] ^ b[2] ^ b[3], p3 = b[1] ^ b[2] ^ b[3];
    kod.push([...b, p1, p2, p3].reduce((a, x) => a * 2 + x, 0));
  }
  const pc = x => { let c = 0; while (x) { c += x & 1; x >>= 1; } return c; };
  let enKucuk = 9;
  for (let i = 0; i < 16; i++) for (let j = i + 1; j < 16; j++) enKucuk = Math.min(enKucuk, pc(kod[i] ^ kod[j]));
  // her numune × her hata durumu (yok + 7 tek hata) → tek numuneye çözülüyor mu
  let dogru = 0, toplam = 0;
  for (let s = 0; s < 16; s++) for (let e = -1; e < 7; e++) {
    const sonuc = e < 0 ? kod[s] : kod[s] ^ (1 << e);
    const aday = kod.map((k, i) => [i, pc(k ^ sonuc)]).filter(x => x[1] <= 1);
    toplam++; if (aday.length === 1 && aday[0][0] === s) dogru++;
  }
  console.log('213 lab: en küçük uzaklık', enKucuk, '|', dogru + '/' + toplam, 'durum doğru çözüldü');
  console.log('   testler (hangi numuneler, 1–16):');
  for (let t = 0; t < 7; t++) console.log('   T' + (t + 1) + ':', kod.map((k, i) => (k >> (6 - t) & 1) ? i + 1 : null).filter(Boolean).join(' '));
  console.log('   17 numune: 17 × 8 =', 17 * 8, '> 2^7 =', 128, '→ imkânsız; 16 × 8 =', 16 * 8);
}
// ---------- 214 Üç alın ----------
{
  // dünya = [a,b,c]; konuşma sırası A,B,C,A,B,C,A ... k. söz (0'dan)
  const memo = new Map();
  const adaylar = (w, p) => { // p'nin gördüğüne göre olası dünyalar
    const [x, y] = [0, 1, 2].filter(i => i !== p).map(i => w[i]);
    const s = [x + y]; if (x !== y) s.push(Math.abs(x - y));
    return s.map(v => { const n = [...w]; n[p] = v; return n; });
  };
  // tutarli(w,k): w dünyasında ilk k sözün hepsi "bilmiyorum" olur mu
  const tutarli = (w, k) => {
    if (k === 0) return true;
    const key = w.join(',') + '|' + k;
    if (memo.has(key)) return memo.get(key);
    const r = tutarli(w, k - 1) && !bilir(w, k - 1);
    memo.set(key, r); return r;
  };
  // bilir(w,k): k. sözü söyleyen, önceki k söz "bilmiyorum" iken sayısını bilir mi
  const bilir = (w, k) => adaylar(w, k % 3).filter(v => tutarli(v, k)).length === 1;
  for (const a of [1, 7]) {
    const w = [a, 3, 4]; const dizi = [];
    for (let k = 0; k < 7; k++) dizi.push(bilir(w, k) ? 'BİLİR' : 'bilmez');
    console.log('214 alın: Ali=' + a, '→', dizi.join(', '));
  }
  // Ali'nin 7. sözde elediği dünya neden eleniyor
  const w1 = [1, 3, 4];
  for (let k = 0; k < 7; k++) if (bilir(w1, k)) { console.log('   (1,3,4) dünyasında ilk bilen: söz', k + 1, ['Ali', 'Burak', 'Can'][k % 3]); break; }
  const zincir = [[1, 3, 4], [1, 3, 2], [1, 1, 2], [1, 3, 4]];
  for (const w of [[1, 1, 2], [1, 3, 2], [1, 3, 4], [7, 3, 4]]) {
    let ilk = null; for (let k = 0; k < 12 && ilk === null; k++) if (bilir(w, k)) ilk = k;
    console.log('   dünya', w.join(','), '→ ilk bilen söz', ilk === null ? '-' : (ilk + 1) + ' ' + ['Ali', 'Burak', 'Can'][ilk % 3]);
  }
}
// ---------- 215 Altı ortak ----------
{
  const N = 6, T = 100;
  // sonuc[n] = n kişi kaldığında (en kıdemsiz n kişi) herkesin alacağı; dizin 0 = teklif sahibi
  let onceki = [T];
  const hepsi = [onceki];
  for (let n = 2; n <= N; n++) {
    const gerek = Math.floor(n / 2) + 1 - 1; // kendisi dışında gereken evet
    // reddedilirse: teklif sahibi 0; kalanlar onceki
    const fiyat = onceki.map((v, i) => [v + 1, i]).sort((a, b) => a[0] - b[0]);
    const sec = fiyat.slice(0, gerek); const tut = sec.reduce((a, x) => a + x[0], 0);
    let yeni;
    if (tut > T) { yeni = null; } else { yeni = [T - tut, ...onceki.map(() => 0)]; for (const [f, i] of sec) yeni[i + 1] = f; }
    // tekillik: seçilen son fiyatla seçilmeyen ilk fiyat eşit mi
    const esit = sec.length && fiyat[gerek] && fiyat[gerek][0] === sec[sec.length - 1][0];
    if (!yeni) { yeni = [0, ...onceki]; }
    hepsi.push(yeni); onceki = yeni;
    console.log('215 ortak n=' + n, '→', yeni.map((v, i) => 'ABCDEF'[N - n + i] + ':' + v).join(' '), esit ? '(seçim tek değil)' : '');
  }
}
// ---------- 216 Zarflar ----------
{
  let s = 12345; const rnd = () => { s = Math.imul(s ^ (s >>> 15), 1 | s); s ^= s + Math.imul(s ^ (s >>> 7), 61 | s); return ((s ^ (s >>> 14)) >>> 0) / 4294967296; };
  // parite stratejisi: ilk oyuncu, toplamı büyük olan rengi (tek/çift konum) toplar; rakip HER yolu dener (en kötü)
  const enKotu = (v) => {
    const n = v.length; let tek = 0, cift = 0; v.forEach((x, i) => (i % 2 ? cift += x : tek += x));
    const hedef = tek >= cift ? 0 : 1; // alınacak konum paritesi (0 tabanlı)
    const m = new Map();
    const git = (l, r) => { // sıra ilk oyuncuda; dönen: (ilk − rakip) farkının en kötüsü
      if (l > r) return 0; const key = l * 32 + r; if (m.has(key)) return m.get(key);
      let al, nl = l, nr = r;
      if (l % 2 === hedef) { al = v[l]; nl++; } else { al = v[r]; nr--; }
      let res;
      if (nl > nr) res = al; else res = al + Math.min(-v[nl] + git(nl + 1, nr), -v[nr] + git(nl, nr - 1));
      m.set(key, res); return res;
    };
    return git(0, n - 1);
  };
  let kotu = Infinity;
  for (let d = 0; d < 20000; d++) { const v = Array.from({ length: 20 }, () => Math.floor(rnd() * 2001) - 1000); kotu = Math.min(kotu, enKotu(v)); }
  console.log('216 zarf: 20 zarf, 20000 rastgele dizi, strateji için en kötü fark =', kotu, '(≥ 0 olmalı)');
  // 21 zarf: karşı örnek, tam oyun (minimaks)
  const v21 = Array.from({ length: 21 }, (_, i) => (i % 2 ? 100 : 0));
  const mm = new Map();
  const en = (l, r) => { if (l > r) return 0; const k = l * 32 + r; if (mm.has(k)) return mm.get(k); const x = Math.max(v21[l] - en(l + 1, r), v21[r] - en(l, r - 1)); mm.set(k, x); return x; };
  console.log('   21 zarf (0,100,0,100,…,0): en iyi oyunla ilk oyuncunun farkı =', en(0, 20));
}
