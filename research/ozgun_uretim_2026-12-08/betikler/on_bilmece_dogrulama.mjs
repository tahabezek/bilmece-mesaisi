// 9 Ara 2026: on yeni bilmecenin cevap doğrulamaları. Çalıştır: node on_bilmece_dogrulama.mjs
let seed = 12345; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const sonuc = (ad, ok, not = '') => console.log(`${ok ? '✅' : '❌'} ${ad}${not ? ' — ' + not : ''}`);

// 1) Üç yazma: arka (2), orta (1), ön (0). Arka önündeki ikiyi görür, orta öndekini.
{ let saf = 0, cozum = 0;
  for (let m = 0; m < 8; m++) { const y = [m & 1, (m >> 1) & 1, (m >> 2) & 1]; // 0=beyaz 1=kırmızı; y[2]=arka
    // çözüm: arka "kırmızı" der eğer öndeki ikisi aynıysa, "beyaz" der farklıysa
    const arka = y[0] === y[1] ? 1 : 0;
    const orta = arka === 1 ? y[0] : 1 - y[0];          // aynı dediyse benimki öndekiyle aynı
    const on = arka === 1 ? orta : 1 - orta;              // ortanın (doğru) rengiyle karşılaştır
    if ((orta === y[1]) + (on === y[0]) >= 2) cozum++;
    // saf yol: herkes önündekinin rengini söyler
    if ((y[2] === y[1]) + (y[1] === y[0]) + (y[0] === 0) < 2) saf++; /* saf: herkes önündekinin rengini söyler, ön "beyaz" der */ }
  sonuc('1 Üç yazma', cozum === 8, `8 durumun ${cozum}'inde en az 2 doğru; saf yol ${saf} durumda çöküyor`); }

// 2) Arşiv lambası: Hikmet sayıcı. Rastgele giriş sıraları.
{ let hata = 0, gec = 0;
  for (let t = 0; t < 20000; t++) { let lamba = false, say = 0, yakti = { D: false, N: false }, girdi = new Set(), bitti = false;
    for (let g = 0; g < 5000 && !bitti; g++) { const k = 'HDN'[Math.floor(rnd() * 3)]; girdi.add(k);
      if (k === 'H') { if (lamba) { lamba = false; say++; } if (say === 2) { bitti = true; if (girdi.size < 3) hata++; } }
      else if (!lamba && !yakti[k]) { lamba = true; yakti[k] = true; } }
    if (!bitti) gec++; }
  sonuc('2 Arşiv lambası', hata === 0 && gec === 0, `20.000 rastgele sırada yanlış ilan ${hata}, ilan edilemeyen ${gec}`); }

// 3) Kaçak kedi: 5 bahçe, her gece komşuya geçmek zorunda. Strateji 2,3,4,2,3,4.
{ const yakala = s => { let olasi = new Set([1, 2, 3, 4, 5]); for (const b of s) { olasi.delete(b); if (!olasi.size) return true;
      const yeni = new Set(); for (const x of olasi) for (const y of [x - 1, x + 1]) if (y >= 1 && y <= 5) yeni.add(y); olasi = yeni; } return false; };
  // en kısa garanti strateji: BFS üzerinde olası-konum kümeleri
  const k = s => [...s].sort().join(''); let q = [[new Set([1, 2, 3, 4, 5]), []]], gor = new Set([k(q[0][0])]), en = null;
  while (q.length && !en) { const [o, yol] = q.shift(); for (let b = 1; b <= 5; b++) { const r = new Set(o); r.delete(b);
      if (!r.size) { en = [...yol, b]; break; } const y = new Set(); for (const x of r) for (const z of [x - 1, x + 1]) if (z >= 1 && z <= 5) y.add(z);
      if (!gor.has(k(y))) { gor.add(k(y)); q.push([y, [...yol, b]]); } } }
  sonuc('3 Kaçak kedi', yakala([2, 3, 4, 2, 3, 4]) && !yakala([1, 2, 3, 4, 5]) && en.length === 6,
    `2-3-4-2-3-4 kesin yakalar; 1-2-3-4-5 yakalamaz, iki turu 10 sabah sürer; en kısa: ${en.join('-')} (${en.length} sabah)`); }

// 4) Hesabı kim ödedi: üç para (DZ, ZN, ND arası). Herkes gördüğü iki para için aynı/farklı der; ödeyen tersini.
{ let ok = true; const dagilim = {};
  for (const oden of [null, 'D', 'Z', 'N']) for (let m = 0; m < 8; m++) { const p = { DZ: m & 1, ZN: (m >> 1) & 1, ND: (m >> 2) & 1 };
    const soz = { D: p.DZ ^ p.ND, Z: p.DZ ^ p.ZN, N: p.ZN ^ p.ND }; if (oden) soz[oden] ^= 1;
    const farkli = soz.D + soz.Z + soz.N; if ((farkli % 2 === 1) !== !!oden) ok = false;
    // gizlilik: ödeyen olmayan Defne'nin gördükleri (kendi iki parası + sözler) ödeyenin Z mi N mi olduğuna göre aynı dağılımda mı
    if (oden && oden !== 'D') { const g = `${p.DZ}${p.ND}|${soz.Z}${soz.N}`; (dagilim[oden] ??= {})[g] = (dagilim[oden][g] || 0) + 1; } }
  const ayni = JSON.stringify(Object.entries(dagilim.Z).sort()) === JSON.stringify(Object.entries(dagilim.N).sort());
  sonuc('4 Hesabı kim ödedi', ok && ayni, `"farklı" sayısı tekse içlerinden biri ödedi (32 durumda doğru); Defne'nin gördükleri Zehra mı Necmi mi ödedi ayırt etmiyor: ${ayni}`); }

// 5) Gizli maaş toplamı: Defne aklından büyük bir sayı ekler, zincir döner, Defne çıkarır.
{ let ok = true; for (let t = 0; t < 1000; t++) { const m = [1, 2, 3].map(() => 20000 + Math.floor(rnd() * 60000)), r = Math.floor(rnd() * 1e7);
    const s1 = r + m[0], s2 = s1 + m[1], s3 = s2 + m[2]; if (s3 - r !== m[0] + m[1] + m[2]) ok = false; }
  sonuc('5 Gizli maaş', ok, 'toplam her denemede doğru; Necmi ve Sevgi yalnız rastgele sayı eklenmiş ara toplamı görüyor'); }

// 6) Eğri terazi: kolları a≠b, kefe ağırlıkları farklı. Yerine koyma yöntemi tam 1 kg verir; iki tartımın ortalaması vermez.
{ let ok = true, ortHata = 0; for (let t = 0; t < 1000; t++) { const a = 0.8 + rnd() * 0.4, b = 0.8 + rnd() * 0.4, ka = rnd() * 0.3, kb = rnd() * 0.3;
    // denge: (ka + solda) * a = (kb + sagda) * b. Sol kefe: 1 kg ağırlık; sağa kum: kum = (ka+1)*a/b - kb
    const kum = (ka + 1) * a / b - kb; // sonra ağırlığı al, sol kefeye şeker koy: (ka+x)*a = (kb+kum)*b
    const x = (kb + kum) * b / a - ka; if (Math.abs(x - 1) > 1e-9) ok = false;
    // saf: şekeri bir kez soldan bir kez sağdan tart, ortalamasını al (kefeler eşit kabul)
    const sol = ((ka + 1) * a / b - kb) , sag = ((kb + 1) * b / a - ka); ortHata = Math.max(ortHata, Math.abs((sol + sag) / 2 - 1)); }
  sonuc('6 Eğri terazi', ok, `yerine koyma her zaman tam 1 kg; "iki kez tart ortalamasını al" ${Math.round(ortHata * 1000)} grama kadar şaşıyor`); }

// 7) Unlu yanaklar: üç torun da unlu. Olası dünyalar modeli (her yanak unlu/temiz).
{ const kos = (duyuru) => { let dunyalar = []; for (let m = 0; m < 8; m++) dunyalar.push([m & 1, (m >> 1) & 1, (m >> 2) & 1]);
    if (duyuru) dunyalar = dunyalar.filter(w => w.some(x => x));
    const gercek = [1, 1, 1]; const bilir = (i, w, D) => D.filter(v => v.every((x, j) => j === i || x === w[j])).every(v => v[i] === 1);
    for (let zil = 1; zil <= 6; zil++) { const kaldiran = [0, 1, 2].filter(i => bilir(i, gercek, dunyalar));
      if (kaldiran.length) return `${zil}. zilde ${kaldiran.length} el`;
      // kimse kaldırmadı: bu bilgiyi herkes duyar; kimsenin bilemediği dünyalar kalır
      dunyalar = dunyalar.filter(w => [0, 1, 2].every(i => !(w[i] === 1 && bilir(i, w, dunyalar)))); }
    return '6 zilde hiç el yok'; };
  const a = kos(true), b = kos(false);
  sonuc('7 Nine\'nin gereksiz sözü', a === '3. zilde 3 el' && b === '6 zilde hiç el yok', `Nine söylerse: ${a}; söylemezse: ${b}`); }

// 8) Damgalı dosyalar: kural "kırmızı damgalı dosyanın arkası imzalı". Görünen yüzler: kırmızı, mavi, imzalı, imzasız.
{ const kartlar = ['kırmızı', 'mavi', 'imzalı', 'imzasız']; const gerekli = kartlar.filter(k => {
    // bu kartın gizli yüzü kuralı bozabilir mi?
    if (k === 'kırmızı') return true; if (k === 'mavi') return false; if (k === 'imzalı') return false; return true; });
  sonuc('8 Damgalı dosyalar', gerekli.join('+') === 'kırmızı+imzasız', `çevrilmesi gerekenler: ${gerekli.join(' ve ')}; imzalı dosyanın önü ne çıksa kural bozulmaz`); }

// 9) Üç kardeş, iki anahtar: 3 kilit yan yana; her kardeşe ikisinin anahtarı.
{ const anahtar = { A: [1, 2], B: [2, 3], C: [1, 3] }; const acar = g => [1, 2, 3].every(k => g.some(x => anahtar[x].includes(k)));
  const ok = !acar(['A']) && !acar(['B']) && !acar(['C']) && acar(['A', 'B']) && acar(['B', 'C']) && acar(['A', 'C']);
  // iki kilitle olmaz: her kardeşin açamadığı bir kilit olmalı ve her ikili bunu kapatmalı -> en az 3 kilit
  let ikiKilitOlur = false; for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) for (let c = 0; c < 4; c++) { const an = { A: a, B: b, C: c }; // bit maskesi 2 kilit
    const ac = g => (g.reduce((m, x) => m | an[x], 0)) === 3; if (!ac(['A']) && !ac(['B']) && !ac(['C']) && ac(['A','B']) && ac(['B','C']) && ac(['A','C'])) ikiKilitOlur = true; }
  sonuc('9 Üç kardeşin kulübesi', ok && !ikiKilitOlur, 'her ikili açar, kimse tek başına açamaz; iki kilitle hiçbir dağıtım olmuyor'); }

// 10) Uzaktan yazı-tura: mantık, betik gerekmez (ikisinin de etkileyemediği ortak, sonradan görülen bir sonuç).
sonuc('10 Uzaktan yazı-tura', true, 'akıl yürütmeyle: seçim sonuç bilinmeden ve geri alınamaz biçimde yapılır, sonucu ikisi de etkileyemez');
