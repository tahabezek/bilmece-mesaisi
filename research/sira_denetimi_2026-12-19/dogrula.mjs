// 19 Ara 2026 sıra denetimi: hesaplı bölümlerin cevapları baştan doğrulanır.
const ok = (ad, kosul, not = '') => console.log((kosul ? '✅' : '❌') + ' ' + ad + (not ? ' · ' + not : ''));
const komb = (arr, k) => k === 0 ? [[]] : arr.flatMap((x, i) => komb(arr.slice(i + 1), k - 1).map(r => [x, ...r]));

// ---- 229 toplam/çarpım
{ let P = []; for (let a = 2; a <= 16; a++) for (let b = a + 1; a + b <= 18; b++) P.push([a, b]);
  const say = (L, f, v) => L.filter(p => f(p) === v).length, S = p => p[0] + p[1], M = p => p[0] * p[1];
  const P0 = P;
  const P1 = P0.filter(p => say(P0, S, S(p)) > 1);                                   // Defne bilmiyor
  // Necmi: "bilmediğini önceden biliyordum": çarpımın bütün ayrılışlarında toplam belirsiz
  const P2a = P1.filter(p => P0.filter(q => M(q) === M(p)).every(q => say(P0, S, S(q)) > 1));
  const P2 = P2a.filter(p => say(P2a, M, M(p)) > 1);                                 // Necmi de bilmiyor
  const P3 = P2.filter(p => say(P2, S, S(p)) === 1);                                 // Defne biliyor
  const P4 = P3.filter(p => say(P3, M, M(p)) === 1);                                 // Necmi biliyor
  ok('229 toplam/çarpım', P4.length === 1 && P4[0] + '' === '4,6', `başta ${P0.length}, sonra ${P1.length}, ${P2a.length}, ${P2.length}; Defne'nin bildikleri ${JSON.stringify(P3)}; sonuç ${JSON.stringify(P4)}`); }

// ---- 228 yedi oda: verilen dizi + en kısa garanti
{ const n = 7, adim = (set, bak) => { const y = new Set(); for (const r of set) if (r !== bak) { if (r > 1) y.add(r - 1); if (r < n) y.add(r + 1); } return y; };
  let s = new Set([1, 2, 3, 4, 5, 6, 7]); const dizi = [2, 3, 4, 5, 6, 6, 5, 4, 3, 2];
  dizi.forEach((b, i) => { if (i === dizi.length - 1) { s.delete(b); } else s = adim(s, b); });
  const key = st => [...st].sort().join('');
  let katman = new Map([[key(new Set([1, 2, 3, 4, 5, 6, 7])), new Set([1, 2, 3, 4, 5, 6, 7])]]), gorulen = new Set(katman.keys()), enKisa = null;
  for (let g = 1; g <= 14 && enKisa === null; g++) { const yeni = new Map();
    for (const st of katman.values()) for (let b = 1; b <= n; b++) { const kalan = new Set(st); kalan.delete(b); if (kalan.size === 0) { enKisa = g; break; }
      const y = adim(st, b), k = key(y); if (!gorulen.has(k)) { gorulen.add(k); yeni.set(k, y); } }
    katman = yeni; }
  ok('228 yedi oda', s.size === 0 && enKisa === 10, `verilen dizi sonunda kaçacak yer ${s.size}; en kısa garanti ${enKisa} sabah`); }

// ---- 224 beş çizgili cetvel
{ const tam = (m, L) => { const d = new Set(); for (const a of m) for (const b of m) if (b > a) d.add(b - a); for (let i = 1; i <= L; i++) if (!d.has(i)) return false; return true; };
  const coz = L => komb([...Array(L - 1)].map((_, i) => i + 1), 3).map(c => [0, ...c, L]).filter(m => tam(m, L));
  const c9 = coz(9).map(m => m.join(',')), c10 = coz(10), c11 = coz(11);
  ok('224 cetvel', c9.length === 4 && c9.includes('0,1,4,7,9') && c9.includes('0,1,2,6,9') && c10.length === 0 && c11.length === 0, `9 cm: ${c9.join(' | ')}; 10 cm: ${c10.length}; 11 cm: ${c11.length}`); }

// ---- 232 dokuz sanatçı
{ const g = ['018273645', '021384756', '032415867', '043526178'].map(s => [...s].map(Number)); const cift = new Map();
  for (const m of g) m.forEach((a, i) => { const b = m[(i + 1) % 9], k = Math.min(a, b) + '-' + Math.max(a, b); cift.set(k, (cift.get(k) || 0) + 1); });
  ok('232 dokuz sanatçı', cift.size === 36 && [...cift.values()].every(v => v === 1) && g.every(m => new Set(m).size === 9), `${cift.size} ikili, tekrar ${[...cift.values()].filter(v => v > 1).length}`); }

// ---- 206 sihirbaz: 15 kartta yöntem bire bir mi, sihirbaz çözebiliyor mu
{ let hata = 0, gor = new Set(); const hepsi = [...Array(15)].map((_, i) => i + 1);
  for (const d of komb(hepsi, 4)) { const top = d.reduce((a, b) => a + b, 0), kutu = d[top % 4], acik = d.filter(x => x !== kutu), T = acik.reduce((a, b) => a + b, 0);
    const kalan = hepsi.filter(x => !acik.includes(x)), aday = kalan.filter((x, i) => (T + i + 1) % 4 === 0);
    if (aday.length !== 3 || !aday.includes(kutu)) { hata++; continue; }
    const orta = acik[aday.indexOf(kutu)], g = acik.join(',') + '|' + orta; if (gor.has(g)) hata++; gor.add(g);
    // sihirbaz: aynı hesabı açık kartlardan yapar
    if (aday[acik.indexOf(orta)] !== kutu) hata++; }
  const C = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return r; };
  ok('206 sihirbaz', hata === 0 && gor.size === 1365 && C(16, 4) > 3 * C(16, 3), `1365 dörtlü, hata ${hata}; 16 kart: ${C(16, 4)} dörtlü > ${3 * C(16, 3)} görüntü`); }

// ---- 227 en zayıf atıcı (kesirle)
{ const pas = (2 / 3) * (3 / 7) + (1 / 3) * (1 / 3), def = (1 / 3) * (1 / 7) + (2 / 3) * pas, hik = (2 / 3) * pas;
  ok('227 atıcı', Math.abs(pas - 25 / 63) < 1e-12 && pas > def && def > hik, `pas ${(pas * 100).toFixed(2)}%, Defne ${(def * 100).toFixed(2)}%, Hikmet ${(hik * 100).toFixed(2)}%`); }

// ---- 226 çekmece: 12'nin bütün döngü dağılımları
{ const bol = (n, m = n) => n === 0 ? [[]] : [...Array(Math.min(n, m))].flatMap((_, i) => bol(n - (i + 1), i + 1).map(r => [i + 1, ...r]));
  const B = bol(12), kotu6 = B.filter(p => p.reduce((a, L) => a + Math.ceil(L / 6) - 1, 0) > 1), kotu4 = B.filter(p => p.reduce((a, L) => a + Math.ceil(L / 4) - 1, 0) > 2);
  ok('226 çekmece', B.length === 77 && kotu6.length === 0 && kotu4.length === 0, `${B.length} dağılım; 6 hak + 1 takas yetmeyen ${kotu6.length}; 4 hak + 2 takas yetmeyen ${kotu4.length}`); }

// ---- 231 tuhaf zarlar
{ const dag = (a, b) => { const d = {}; for (const x of a) for (const y of b) d[x + y] = (d[x + y] || 0) + 1; return JSON.stringify(d); };
  const n = [1, 2, 3, 4, 5, 6], hedef = dag(n, n); let coz = [];
  const zar = komb([...Array(6 + 8 - 1)].map((_, i) => i), 6).map(c => c.map((v, i) => v - i + 1));   // 1..8, tekrarlı
  for (const a of zar) if (a[0] === 1) for (const b of zar) if (b[0] === 1 && a.join() <= b.join() && dag(a, b) === hedef) coz.push(a.join('') + ' + ' + b.join(''));
  ok('231 tuhaf zarlar', coz.length === 2 && coz.includes('122334 + 134568'), coz.join(' ; ')); }

// ---- 230 sekiz lamba: her düzen ve her gizli sayı için tek lamba yetiyor mu, ters çevirme bozuyor mu
{ const deger = m => { let v = 0; for (let i = 0; i < 8; i++) if (m >> i & 1) v ^= i; return v; }; let hata = 0;
  for (let m = 0; m < 256; m++) for (let g = 0; g < 8; g++) { const y = m ^ (1 << (deger(m) ^ g)); if (deger(y) !== g || deger(y ^ 255) !== g) hata++; }
  ok('230 sekiz lamba', hata === 0 && 512 % 9 !== 0, `hata ${hata}; 512 mod 9 = ${512 % 9}`); }

// ---- 215 altı ortak (geriye doğru; her aşamada en ucuz oylar)
{ let sonuc = [100];   // F tek
  for (let n = 2; n <= 6; n++) { const gerek = Math.floor(n / 2) + 1 - 1, onceki = sonuc;   // teklif sahibi dışında gereken evet
    const sirali = onceki.map((v, i) => [v + 1, i]).sort((a, b) => a[0] - b[0]), al = sirali.slice(0, gerek), mal = al.reduce((a, x) => a + x[0], 0);
    if (mal > 100) { sonuc = [0, ...onceki]; continue; }
    const y = onceki.map(() => 0); al.forEach(([v, i]) => y[i] = v); sonuc = [100 - mal, ...y]; }
  ok('215 altı ortak', sonuc.join(',') === '96,0,1,2,1,0', 'A…F: ' + sonuc.join(', ')); }

// ---- 175 kayık: verilen 16 sefer geçerli mi, daha kısası var mı
{ const K = ['N', 'K', 'D', 'Z', 'E', 'C'];   // nine, Kerem, Defne, Zehra, Elif, Çakır
  const iyi = g => { const h = x => g.includes(x); if (!g.length) return true;
    if (!h('K') && h('N') && (h('D') || h('Z'))) return false;
    if (!h('K') && h('D') && h('Z') && !h('E')) return false;
    if (!h('N') && !h('K') && h('C') && (h('D') || h('Z'))) return false;
    if (h('E') && !(h('N') || h('K') || h('D') || h('Z'))) return false; return true; };
  // durum: her kişinin yeri (0 iskele, 1 kayalık, 2 karşı) + kayığın yeri
  const bas = '000000|0', hedef = '222222|2', q = [bas], uz = new Map([[bas, 0]]), once = new Map();
  while (q.length) { const s = q.shift(); if (s === hedef) break; const [yer, kb] = s.split('|'), k = +kb;
    const burada = K.filter((_, i) => +yer[i] === k);
    const binis = [...burada.map(x => [x]), ...komb(burada, 2)].filter(b => (b.includes('N') || b.includes('K')) && iyi(b));
    for (const b of binis) for (const v of [0, 1, 2]) if (v !== k) { const y = [...yer]; b.forEach(x => y[K.indexOf(x)] = String(v)); const ys = y.join('');
      const grup = j => K.filter((_, i) => +ys[i] === j);
      if (![0, 1, 2].every(j => iyi(grup(j))) || grup(1).length > 2) continue;
      const t = ys + '|' + v; if (!uz.has(t)) { uz.set(t, uz.get(s) + 1); once.set(t, [s, b.join('+') + '→' + v]); q.push(t); } } }
  const yol = []; for (let s = hedef; once.has(s); s = once.get(s)[0]) yol.unshift(once.get(s)[1]);
  ok('175 kayık', uz.get(hedef) === 16, `en kısa ${uz.get(hedef)} sefer: ${yol.join(' ')}`); }
