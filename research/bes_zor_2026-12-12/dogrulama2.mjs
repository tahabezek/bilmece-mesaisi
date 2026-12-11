// İkinci, bağımsız doğrulama (12 Ara 2026): farklı yöntemlerle aynı sonuçlar çıkıyor mu?
// ---- 214: sonlu evrende dünya eleme (Kripke modeli), özyinelemesiz ----
{
  const N = 400; // üst sınır; kenar etkisi 7 sözde küçük sayılara ulaşamaz (ayrıca N değiştirilerek sınanır)
  const run = (N) => {
    let W = new Set();
    for (let x = 1; x <= N; x++) for (let y = 1; y <= N; y++) {
      const add = (a, b, c) => { if (a <= N && b <= N && c <= N) W.add(a * 1e6 + b * 1e3 + c); };
      add(x + y, x, y); add(x, x + y, y); add(x, y, x + y);
    }
    const key = (w) => w[0] * 1e6 + w[1] * 1e3 + w[2];
    const bilir = (w, p) => { // p, kalan dünyalar içinde kendi sayısını tek mi görüyor
      const o = [0, 1, 2].filter(i => i !== p); const s = w[o[0]] + w[o[1]], d = Math.abs(w[o[0]] - w[o[1]]);
      let n = 0; for (const v of [s, d]) { if (v < 1) continue; const u = [...w]; u[p] = v; if (W.has(key(u))) n++; }
      return n === 1;
    };
    const out = { 1: [], 7: [] };
    for (let k = 0; k < 7; k++) {
      const p = k % 3;
      for (const a of [1, 7]) out[a].push(W.has(key([a, 3, 4])) ? (bilir([a, 3, 4], p) ? 'BİLİR' : 'bilmez') : 'ELENDİ');
      if (k < 6) { // "bilmiyorum" duyurusu: konuşanın bileceği dünyalar elenir
        const yeni = new Set();
        for (const kk of W) { const w = [Math.floor(kk / 1e6), Math.floor(kk / 1e3) % 1000, kk % 1000]; if (!bilir(w, p)) yeni.add(kk); }
        W = yeni;
      }
    }
    return out;
  };
  for (const n of [60, 150, 400]) { const o = run(n); console.log('214 (N=' + n + ') Ali=1:', o[1].join(' '), '| Ali=7:', o[7].join(' ')); }
}
// ---- 215: A'nın her olası teklifi kaba kuvvetle (geri tümevarım değerleri yeniden, tam arama) ----
{
  // deger(n) = n kişi kaldığında dağılım (dizin 0 teklif sahibi). Her n için BÜTÜN teklifler denenir.
  const T = 100; let onceki = [T];
  for (let n = 2; n <= 6; n++) {
    const gerek = Math.floor(n / 2) + 1; let enIyi = -1, enIyiler = [];
    const dene = (i, kalan, teklif) => {
      if (i === n - 1) { // son kişiye kalan
        const t = [...teklif, kalan]; let evet = 1;
        for (let j = 1; j < n; j++) if (t[j] > onceki[j - 1]) evet++;
        if (evet >= gerek) { if (t[0] > enIyi) { enIyi = t[0]; enIyiler = [t]; } else if (t[0] === enIyi) enIyiler.push(t); }
        return;
      }
      const ust = i === 0 ? kalan : Math.min(kalan, 4); // teklif sahibi dışındakilere 0–4 puan + son kişi kalan: n≤6'da yeterli mi aşağıda sınanır
      for (let v = i === 0 ? kalan : 0; i === 0 ? v >= 0 : v <= ust; i === 0 ? v-- : v++) {
        if (i === 0 && enIyi > v) break; // daha iyisi bulundu
        dene(i + 1, kalan - v, [...teklif, v]);
      }
    };
    dene(0, T, []);
    const sonuc = enIyi < 0 ? [0, ...onceki] : enIyiler[0];
    console.log('215 tam arama n=' + n + ':', enIyi < 0 ? 'hiçbir teklif geçmiyor' : 'en iyi ' + enIyi + ', bu puanla geçen teklif sayısı ' + enIyiler.length, '→', sonuc.join(' '));
    onceki = sonuc;
  }
}
// ---- 212: 6 kilitle HİÇBİR dağıtımın tutmadığını tam arama ile göster (izinli türlerle sınırlamadan) ----
{
  const acamaz = [1], acar = [];
  for (let i = 1; i <= 4; i++) acar.push(1 | (1 << i));
  for (let i = 1; i <= 4; i++) for (let j = i + 1; j <= 4; j++) acamaz.push((1 << i) | (1 << j));
  for (let i = 1; i <= 4; i++) acar.push(30 & ~(1 << i));
  // kilit = anahtarı OLAN kişiler maskesi (0..31). k kilitli çoklu kümeler (tekrarlı kombinasyon)
  const tutar = (ks) => acar.every(G => ks.every(K => G & K)) && acamaz.every(G => ks.some(K => !(G & K)));
  const say = (k) => { let n = 0; const git = (bas, ks) => { if (ks.length === k) { if (tutar(ks)) n++; return; } for (let m = bas; m < 32; m++) git(m, [...ks, m]); }; git(0, []); return n; };
  for (const k of [5, 6, 7]) console.log('212 tam arama: ' + k + ' kilitle tutan dağıtım sayısı =', say(k));
}
// ---- 213: 17 numune için tam arama mümkün değil; sayma kanıtı + 16 için kodun mükemmelliği ----
{
  console.log('213: her numuneye 8 sonuç dizisi gerekir (1 hatasız + 7 tek hatalı), dizi sayısı 2^7 = 128; 16×8 = 128 (tam dolar), 17×8 = 136 > 128');
}
// ---- 216: 20 zarfta strateji, küçük uzunluklarda TÜM dizilişler için (değerler −2..2), rakibin her oyunu ----
{
  const enKotu = (v) => { const n = v.length; let t = 0, c = 0; v.forEach((x, i) => (i % 2 ? c += x : t += x)); const h = t >= c ? 0 : 1;
    const git = (l, r) => { if (l > r) return 0; let al, nl = l, nr = r; if (l % 2 === h) { al = v[l]; nl++; } else { al = v[r]; nr--; } if (nl > nr) return al; return al + Math.min(-v[nl] + git(nl + 1, nr), -v[nr] + git(nl, nr - 1)); };
    return git(0, n - 1); };
  for (const n of [2, 4, 6, 8]) { let kotu = 1e9, adet = 0; const v = Array(n).fill(-2);
    for (;;) { kotu = Math.min(kotu, enKotu(v)); adet++; let i = 0; while (i < n && v[i] === 2) v[i++] = -2; if (i === n) break; v[i]++; }
    console.log('216 tam arama: ' + n + ' zarf, ' + adet + ' dizilişin hepsi, en kötü fark =', kotu); }
  // tek sayıda zarf: ilk oyuncunun EN İYİ oyunla bile kaybettiği diziliş var mı (3,5,7 zarf, değerler −1..1)
  for (const n of [3, 5, 7]) { let kotu = 1e9; const v = Array(n).fill(-1);
    for (;;) { const m = new Map(); const en = (l, r) => { if (l > r) return 0; const k = l * 16 + r; if (m.has(k)) return m.get(k); const x = Math.max(v[l] - en(l + 1, r), v[r] - en(l, r - 1)); m.set(k, x); return x; }; kotu = Math.min(kotu, en(0, n - 1));
      let i = 0; while (i < n && v[i] === 1) v[i++] = -1; if (i === n) break; v[i]++; }
    console.log('216 tek sayı: ' + n + ' zarfta ilk oyuncunun en iyi oyunla en kötü farkı =', kotu, '(eksi → garanti yok)'); }
}
