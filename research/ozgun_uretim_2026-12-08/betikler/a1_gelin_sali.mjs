// A1 "Gelin arabası ve sal" — tam tarama (BFS).
// Model: berideki dar yol, sal, karşıdaki dar yol: üçü de yığın (son giren ilk çıkar).
//  beri: dizinin sonu = sala en yakın araba (ilk binecek olan)
//  sal : dizinin sonu = rampaya en yakın araba (ilk inecek olan)
//  karşı: dizinin başı = ilk inen = konvoyun başı; sonu = rampaya en yakın
// Hamleler: (1) sal hangi kıyıdaysa o kıyının rampaya en yakın arabası sala biner,
//           (2) saldaki rampaya en yakın araba o kıyıya iner, (3) sal karşıya geçer (boş da geçebilir).
// Kullanım: node a1_gelin_sali.mjs [kapasite] [hedefKipi]
//   hedefKipi: "gelinOnde" (yalnız gelin arabası başta) | "tamSira" (G,A,B,C sırası)
const CAP = +(process.argv[2] || 2);
const MODE = process.argv[3] || 'tamSira';
const N = +(process.argv[4] || 4); const cars = ['G', 'C', 'B', 'A'].slice(4 - N).filter((x,i,a)=>true); if (N===3) cars.splice(0, cars.length, 'G','B','A'); // beri: G en arkada, A sala en yakın (konvoyun başı)
const start = { beri: cars.slice(), sal: [], karsi: [], yer: 0 };
const key = s => s.beri.join('') + '|' + s.sal.join('') + '|' + s.karsi.join('') + '|' + s.yer;
function goal(s) {
  if (s.beri.length || s.sal.length) return false;
  if (MODE === 'gelinOnde') return s.karsi[0] === 'G';
  return s.karsi.join('') === (N===3 ? 'GAB' : 'GABC');
}
function moves(s) {
  const out = [];
  const bank = s.yer === 0 ? 'beri' : 'karsi';
  const B = s[bank];
  if (B.length && s.sal.length < CAP) {
    const n = { beri: s.beri.slice(), sal: s.sal.slice(), karsi: s.karsi.slice(), yer: s.yer };
    n.sal.push(n[bank].pop());
    out.push([n, `${s.sal.length + 1 > 0 ? '' : ''}${B[B.length - 1]} sala biner (${bank})`]);
  }
  if (s.sal.length) {
    const n = { beri: s.beri.slice(), sal: s.sal.slice(), karsi: s.karsi.slice(), yer: s.yer };
    n[bank].push(n.sal.pop());
    out.push([n, `${s.sal[s.sal.length - 1]} saldan iner (${bank})`]);
  }
  const n = { beri: s.beri.slice(), sal: s.sal.slice(), karsi: s.karsi.slice(), yer: 1 - s.yer };
  out.push([n, `sal geçer → ${n.yer ? 'karşı' : 'beri'} [${s.sal.join('') || 'boş'}]`]);
  return out;
}
// BFS: en kısa (sal geçişi sayısı en az, eşitlikte toplam hamle) için 0-1 BFS yerine Dijkstra-benzeri:
// maliyet = geçiş*100 + hamle
const dist = new Map(), prev = new Map();
const pq = [[0, start]]; dist.set(key(start), 0);
let found = null; const goals = [];
while (pq.length) {
  pq.sort((a, b) => a[0] - b[0]);
  const [d, s] = pq.shift();
  if (d > dist.get(key(s))) continue;
  if (goal(s)) { goals.push([d, s]); if (!found) found = s; continue; }
  for (const [n, label] of moves(s)) {
    const c = d + (label.startsWith('sal geçer') ? 100 : 1);
    const k = key(n);
    if (!dist.has(k) || c < dist.get(k)) { dist.set(k, c); prev.set(k, [key(s), label, s]); pq.push([c, n]); }
  }
}
console.log(`kapasite=${CAP} hedef=${MODE} erişilen durum=${dist.size}`);
if (!found) { console.log('ÇÖZÜM YOK'); process.exit(0); }
const path = []; let k = key(found);
while (prev.has(k)) { const [pk, label] = prev.get(k); path.push(label); k = pk; }
path.reverse();
const d0 = dist.get(key(found));
console.log(`en iyi: ${Math.floor(d0 / 100)} sal geçişi, ${d0 % 100} biniş/iniş`);
path.forEach((p, i) => console.log(String(i + 1).padStart(2), p));
// Kaç farklı en kısa geçişli çözüm? (geçiş sayısı = min) — basit sayım: DFS sınırlı
const minCross = Math.floor(d0 / 100);
let count = 0; const seen = new Set();
function dfs(s, cross, depth, vis) {
  if (cross > minCross || depth > 40) return;
  if (goal(s)) { count++; return; }
  for (const [n, label] of moves(s)) {
    const k2 = key(n); if (vis.has(k2)) continue;
    vis.add(k2); dfs(n, cross + (label.startsWith('sal geçer') ? 1 : 0), depth + 1, vis); vis.delete(k2);
  }
}
dfs(start, 0, 0, new Set([key(start)]));
console.log(`en az geçişli (döngüsüz) çözüm yolu sayısı: ${count}`);
