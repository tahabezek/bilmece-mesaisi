// A2 "İnatçı keçi" — tam tarama (BFS).
// Avlu W x H kare (x: 0 batı .. W-1 doğu, y: 0 güney .. H-1 kuzey). Engeller: kuyu vb. hücreler.
// Necmi bir adım atar (K/G/D/B). Keçi aynı anda TAM TERSİ yönde bir adım atar;
// önü duvar/engel/Necmi ise yerinde kalır. Necmi duvara/engele/keçiye doğru adım atamaz.
// Hedef: keçi ahır kapısının önündeki hücreye (kapı kuzey duvarında) varır.
// Kullanım: node a2_inatci_keci.mjs  (örnek kurulumlar aşağıda)
const DIRS = { K: [0, 1], G: [0, -1], D: [1, 0], B: [-1, 0] };
const OPP = { K: 'G', G: 'K', D: 'B', B: 'D' };
function solve(cfg, verbose = true) {
  const { W, H, door, goat, necmi, rocks = [] } = cfg;
  const rock = new Set(rocks.map(r => r.join(',')));
  const free = (x, y) => x >= 0 && y >= 0 && x < W && y < H && !rock.has(x + ',' + y);
  const key = (g, n) => g.join(',') + '|' + n.join(',');
  const start = key(goat, necmi);
  const prev = new Map([[start, null]]);
  let layer = [[goat, necmi]], depth = 0, goalKeys = [];
  const distOf = new Map([[start, 0]]);
  while (layer.length && !goalKeys.length) {
    const next = [];
    for (const [g, n] of layer) {
      for (const d of Object.keys(DIRS)) {
        const [dx, dy] = DIRS[d];
        const nn = [n[0] + dx, n[1] + dy];
        if (!free(...nn) || (nn[0] === g[0] && nn[1] === g[1])) continue; // Necmi adım atamıyor
        const [ox, oy] = DIRS[OPP[d]];
        let ng = [g[0] + ox, g[1] + oy];
        if (!free(...ng) || (ng[0] === nn[0] && ng[1] === nn[1])) ng = g; // keçi yerinde sayar
        const k = key(ng, nn);
        if (prev.has(k)) continue;
        prev.set(k, [key(g, n), d]); distOf.set(k, depth + 1);
        if (ng[0] === door[0] && ng[1] === door[1]) goalKeys.push(k);
        next.push([ng, nn]);
      }
    }
    layer = next; depth++;
  }
  // tüm erişilebilir durumlar (çözüm yoksa)
  if (!goalKeys.length) { if (verbose) console.log('ÇÖZÜM YOK; erişilen durum', prev.size); return null; }
  const k0 = goalKeys[0]; const path = []; let k = k0;
  while (prev.get(k)) { const [pk, d] = prev.get(k); path.push(d); k = pk; }
  path.reverse();
  // en kısa çözüm sayısı (yol sayımı, katman DP)
  const cnt = new Map([[start, 1]]); let L = [start]; let total = 0;
  for (let dd = 0; dd < depth; dd++) {
    const nx = new Map();
    for (const s of L) {
      const [gs, ns] = s.split('|'); const g = gs.split(',').map(Number), n = ns.split(',').map(Number);
      for (const d of Object.keys(DIRS)) {
        const [dx, dy] = DIRS[d]; const nn = [n[0] + dx, n[1] + dy];
        if (!free(...nn) || (nn[0] === g[0] && nn[1] === g[1])) continue;
        const [ox, oy] = DIRS[OPP[d]]; let ng = [g[0] + ox, g[1] + oy];
        if (!free(...ng) || (ng[0] === nn[0] && ng[1] === nn[1])) ng = g;
        const kk = key(ng, nn);
        if (distOf.get(kk) !== dd + 1) continue;
        if (dd > 0 && false) continue;
        nx.set(kk, (nx.get(kk) || 0) + cnt.get(s));
      }
    }
    for (const [kk, v] of nx) cnt.set(kk, v);
    L = [...nx.keys()];
  }
  for (const g of goalKeys) total += cnt.get(g) || 0;
  if (verbose) console.log(`en kısa: ${path.length} adım  ${path.join(' ')}   | en kısa çözüm sayısı: ${total}`);
  return path;
}
// Sezgisel yol: "Necmi ahırdan uzaklaşır" — keçiyi kuzeye itmek için güneye, doğru sütuna getirmek için ters yöne yürür.
function naive(cfg) {
  let { goat: g, necmi: n } = cfg; g = g.slice(); n = n.slice();
  const { W, H, door, rocks = [] } = cfg; const rock = new Set(rocks.map(r => r.join(',')));
  const free = (x, y) => x >= 0 && y >= 0 && x < W && y < H && !rock.has(x + ',' + y);
  const log = [];
  for (let i = 0; i < 40; i++) {
    if (g[0] === door[0] && g[1] === door[1]) return 'BAŞARDI ' + log.join('');
    let d = null;
    if (g[0] !== door[0]) d = g[0] < door[0] ? 'B' : 'D'; // keçiyi doğuya itmek için Necmi batıya
    else d = 'G';                                         // keçiyi kuzeye itmek için Necmi güneye
    const [dx, dy] = DIRS[d]; const nn = [n[0] + dx, n[1] + dy];
    if (!free(...nn) || (nn[0] === g[0] && nn[1] === g[1])) return `TAKILDI (Necmi ${d} yönüne gidemiyor) ${log.join('')}  keçi=${g} Necmi=${n}`;
    const [ox, oy] = DIRS[OPP[d]]; let ng = [g[0] + ox, g[1] + oy];
    if (!free(...ng) || (ng[0] === nn[0] && ng[1] === nn[1])) ng = g;
    g = ng; n = nn; log.push(d);
  }
  return 'döngü';
}
const kurulumlar = {
  // 5x5 avlu, kapı kuzey duvarının ortasında; keçi ortada, Necmi güneybatıda
  basit: { W: 5, H: 5, door: [2, 4], goat: [2, 2], necmi: [1, 1] },
  // keçi ahırın hem güneyinde hem doğusunda kalmış, Necmi güney duvarına yakın
  capraz: { W: 5, H: 5, door: [2, 4], goat: [3, 2], necmi: [1, 1] },
  // 6x6 avlu
  genis: { W: 6, H: 6, door: [3, 5], goat: [1, 2], necmi: [4, 1] },
};
if (!process.env.SESSIZ) for (const [ad, c] of Object.entries(kurulumlar)) {
  console.log(`\n== ${ad}: avlu ${c.W}x${c.H}, kapı önü ${c.door}, keçi ${c.goat}, Necmi ${c.necmi}`);
  solve(c);
  console.log('sezgisel yol:', naive(c));
}
export { solve, naive };
