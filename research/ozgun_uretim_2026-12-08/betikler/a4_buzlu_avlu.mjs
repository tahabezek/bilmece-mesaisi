// A4 "Buzlu avlu" — tüp itme (kayan nesne) tam taraması + kurulum avı.
// Avlu W x H; engeller (kuyu, ağaç...). Necmi buzda dikkatle yürür (kaymaz), engele/tüpe giremez.
// Necmi tüpün bitişiğindeyse onu kendinden uzağa iter; tüp önü duvar/engel olana kadar kayar.
// Hedef: tüp mutfak kapısının önündeki hücrede durur.
// Kullanım: node a4_buzlu_avlu.mjs           -> seçilen kurulumu çözer
//           node a4_buzlu_avlu.mjs ara       -> rastgele kurulum avı (tek çözüm, ilk itiş geri)
const D = { K: [0, 1], G: [0, -1], D: [1, 0], B: [-1, 0] };
function solve(c) {
  const { W, H, rocks, tup, necmi, hedef } = c;
  const R = new Set(rocks.map(r => r + ''));
  const free = (x, y) => x >= 0 && y >= 0 && x < W && y < H && !R.has(x + ',' + y);
  const reach = (n, t) => { // Necmi'nin yürüyebildiği hücreler
    const seen = new Set([n + '']); const q = [n];
    while (q.length) { const [x, y] = q.shift(); for (const [dx, dy] of Object.values(D)) { const a = [x + dx, y + dy]; if (free(...a) && a + '' !== t + '' && !seen.has(a + '')) { seen.add(a + ''); q.push(a); } } }
    return seen;
  };
  // durum: tüp konumu + Necmi'nin bulunduğu bölge (tüpün çevresindeki erişilebilir taraf temsilcisi)
  const norm = (t, n) => { const s = reach(n, t); return t + '|' + [...s].sort()[0]; };
  const start = { t: tup, n: necmi };
  const prev = new Map([[norm(tup, necmi), null]]); let layer = [start], depth = 0; const sols = [];
  while (layer.length && !sols.length) {
    const next = [];
    for (const s of layer) {
      const area = reach(s.n, s.t);
      for (const [d, [dx, dy]] of Object.entries(D)) {
        const behind = [s.t[0] - dx, s.t[1] - dy];
        if (!area.has(behind + '')) continue;
        let t = s.t.slice(); while (free(t[0] + dx, t[1] + dy)) { t = [t[0] + dx, t[1] + dy]; }
        if (t + '' === s.t + '') continue;
        const n = [t[0] - dx, t[1] - dy]; // Necmi itişten sonra tüpün arkasında kalır (yaklaşık)
        const nn = free(...n) ? n : behind;
        const k = norm(t, nn); if (prev.has(k)) continue;
        prev.set(k, [norm(s.t, s.n), `${d}: tüp ${s.t}→${t}`]);
        if (t + '' === hedef + '') { const p = []; let kk = k; while (prev.get(kk)) { const [pk, l] = prev.get(kk); p.push(l); kk = pk; } sols.push(p.reverse()); }
        next.push({ t, n: nn });
      }
    }
    layer = next; depth++;
  }
  return sols[0] || null;
}
// Çözüm sayısı (en kısa uzunlukta farklı itiş dizileri) — kaba DFS
function countShortest(c, L) {
  const { W, H, rocks, hedef } = c; const R = new Set(rocks.map(r => r + ''));
  const free = (x, y) => x >= 0 && y >= 0 && x < W && y < H && !R.has(x + ',' + y);
  const reach = (n, t) => { const seen = new Set([n + '']); const q = [n]; while (q.length) { const [x, y] = q.shift(); for (const [dx, dy] of Object.values(D)) { const a = [x + dx, y + dy]; if (free(...a) && a + '' !== t + '' && !seen.has(a + '')) { seen.add(a + ''); q.push(a); } } } return seen; };
  let cnt = 0; const seqs = [];
  (function rec(t, n, depth, seq) {
    if (t + '' === hedef + '') { cnt++; seqs.push(seq.join(' ')); return; }
    if (depth === L) return;
    const area = reach(n, t);
    for (const [d, [dx, dy]] of Object.entries(D)) {
      if (!area.has([t[0] - dx, t[1] - dy] + '')) continue;
      let u = t.slice(); while (free(u[0] + dx, u[1] + dy)) u = [u[0] + dx, u[1] + dy];
      if (u + '' === t + '') continue;
      rec(u, [u[0] - dx, u[1] - dy], depth + 1, [...seq, d]);
    }
  })(c.tup, c.necmi, 0, []);
  return { cnt, seqs };
}
const secilen = {
  W: 5, H: 5, hedef: [2, 4], tup: [3, 1], necmi: [4, 1],
  rocks: [[1, 4], [0, 1], [3, 3]],
};
if (process.argv[2] === 'ara') {
  let best = null;
  for (let it = 0; it < 20000; it++) {
    const W = 5, H = 5; const rocks = [];
    const nr = 2 + (it % 2);
    while (rocks.length < nr) { const r = [Math.floor(Math.random() * W), Math.floor(Math.random() * H)]; if (!rocks.some(q => q + '' === r + '') && !(r[1] === 4 && r[0] === 2)) rocks.push(r); }
    const tup = [Math.floor(Math.random() * W), Math.floor(Math.random() * 2)];
    if (rocks.some(q => q + '' === tup + '')) continue;
    const necmi = [tup[0] + (tup[0] < W - 1 ? 1 : -1), tup[1]]; if (rocks.some(q => q + '' === necmi + '')) continue;
    const c = { W, H, hedef: [2, 4], tup, necmi, rocks };
    const s = solve(c); if (!s || s.length < 4) continue;
    const { cnt } = countShortest(c, s.length); if (cnt !== 1) continue;
    if (!best || s.length > best.s.length) { best = { c, s }; console.log(JSON.stringify(c), s.length, s.join(' ; ')); }
  }
} else {
  const s = solve(secilen);
  console.log('kurulum', JSON.stringify(secilen));
  console.log('en kısa:', s ? s.length + ' itiş: ' + s.join(' ; ') : 'yok');
  if (s) console.log('en kısa çözüm sayısı:', countShortest(secilen, s.length));
}
