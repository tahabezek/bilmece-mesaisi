// Tepsi 60 dilimlik şerit; her gelinin her dilime verdiği değer farklı (rastgele zevk). Pay = ardışık dilimler değil, dilim kümesi.
// Keser: kendi gözünde 3 eşit parçaya böler (ardışık dilimlerle, en yakın eşitlik).
let seed = 7; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const N = 1200, V = s => s.reduce((a, b) => a + b, 0);
const deg = (v, p) => p.reduce((a, i) => a + v[i], 0) / V(v);
function bol(v, idx, k) { // idx dilimlerini v'ye göre k eşit ardışık parçaya böl
  const top = idx.reduce((a, i) => a + v[i], 0), out = []; let cur = [], acc = 0, h = top / k;
  for (const i of idx) { cur.push(i); acc += v[i]; if (acc >= h * (out.length + 1) - v[i] / 2 && out.length < k - 1) { out.push(cur); cur = []; } }
  out.push(cur); return out;
}
let saf = 0, tek = 0, kes = 0; const T = 3000, tol = 0.01; // 60 dilimde kesim payı
for (let t = 0; t < T; t++) {
  const v = [0, 1, 2].map(() => { const tip = rnd(); return Array.from({ length: N }, (_, i) => 1 + 6 * Math.pow(rnd(), 3) + (tip < .5 ? (i < 200 || i > 999 ? 8 : 0) : (i > 400 && i < 800 ? 8 : 0))); });
  const all = [...Array(N).keys()];
  // 1) SAF YOL: A böler, B seçer, C seçer, A son kalanı alır
  { const p = bol(v[0], all, 3); const b = p.reduce((m, x, i) => deg(v[1], x) > deg(v[1], p[m]) ? i : m, 0);
    const kalan = [0, 1, 2].filter(i => i !== b); const c = deg(v[2], p[kalan[0]]) >= deg(v[2], p[kalan[1]]) ? kalan[0] : kalan[1];
    const a = kalan.find(i => i !== c); if (deg(v[1], p[b]) < 1/3 - tol || deg(v[2], p[c]) < 1/3 - tol || deg(v[0], p[a]) < 1/3 - tol) saf++; }
  // 2) TEK BÖLEN (Steinhaus): A böler; B ve C beğendiklerini söyler
  { const p = bol(v[0], all, 3); const ok = j => [0, 1, 2].filter(i => deg(v[j], p[i]) >= 1/3 - tol);
    let pay = null;
    const dene = (ilk, ikinci) => { const x = ok(ilk).sort((m, n) => deg(v[ilk], p[n]) - deg(v[ilk], p[m]))[0]; const y = ok(ikinci).find(i => i !== x); if (x == null || y == null) return null; const z = [0,1,2].find(i => i !== x && i !== y); return { [ilk]: p[x], [ikinci]: p[y], 0: p[z] }; };
    if (ok(1).length >= 2) pay = dene(2, 1); else if (ok(2).length >= 2) pay = dene(1, 2);
    else { const ret = [0, 1, 2].find(i => !ok(1).includes(i) && !ok(2).includes(i)); const birlesik = [0,1,2].filter(i => i !== ret).flatMap(i => p[i]).sort((a,b)=>a-b);
      const q = bol(v[1], birlesik, 2); const cs = deg(v[2], q[0]) >= deg(v[2], q[1]) ? 0 : 1; pay = { 0: p[ret], 2: q[cs], 1: q[1 - cs] }; }
    if ([0, 1, 2].some(j => deg(v[j], pay[j]) < 1/3 - tol)) tek++; }
  // 3) SON KESEN (Banach–Knaster): A bir parça keser, B/C fazla bulursa kırpar, son dokunan alır; kalan ikisi "biri böler öbürü seçer"
  { let sira = [0, 1, 2], kalan = all;
    const pay = {};
    const kes1 = (j, idx) => { let p = [], acc = 0; for (const i of idx) { if (acc + v[j][i] / 2 > V(v[j]) / 3) break; p.push(i); acc += v[j][i]; } return p; };
    let p = kes1(0, kalan), sahip = 0;
    for (const j of [1, 2]) if (deg(v[j], p) > 1/3 + tol / 2) { p = kes1(j, p); sahip = j; }
    pay[sahip] = p; kalan = all.filter(i => !p.includes(i)); const [x, y] = [0,1,2].filter(j => j !== sahip);
    const q = bol(v[x], kalan, 2); const cs = deg(v[y], q[0]) >= deg(v[y], q[1]) ? 0 : 1; pay[y] = q[cs]; pay[x] = q[1 - cs];
    if ([0, 1, 2].some(j => deg(v[j], pay[j]) < 1/3 - tol)) kes++; }
}
console.log(`${T} rastgele zevk üçlüsü. "Payım üçte birden az" diyen biri çıkan deneme:`);
console.log(`  saf yol (biri böler, öbürleri önce seçer): ${saf}`);
console.log(`  tek bölen yolu: ${tek}`);
console.log(`  son kesen yolu: ${kes}`);
