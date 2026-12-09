// A6 "Kazanan kalır" — kahvehane tavla sırası, Necmi'nin bilerek kaybetmesi. Kurulum avı + tam tarama.
// Tek masa. Kazanan masada kalır, kaybeden sıranın sonuna geçer, sıradaki ilk kişi oturur.
// Ustalık sırası kesin: güçlü olan hep kazanır. Yalnız Necmi isterse bilerek kaybedebilir (Necmi herkesi yenebilir).
// Hedef: kahve kapanmadan (en fazla M maç) iki küs komşu (R ve I) birbiriyle oynasın.
// Tarama: Necmi'nin her maçtaki kazan/kaybet seçimlerinin tüm dizileri.
const isimler = { N: 'Necmi', R: 'Rıza', I: 'İsmet', C: 'Cemal', H: 'Hüsnü' };
function sim(table, queue, strength, choices, target) {
  let t = table.slice(), q = queue.slice(); const log = [];
  for (let g = 0; g < choices.length; g++) {
    const [a, b] = t;
    if ((a === target[0] && b === target[1]) || (a === target[1] && b === target[0])) return { ok: true, at: g, log };
    let win;
    if (a === 'N' || b === 'N') { const o = a === 'N' ? b : a; win = choices[g] ? 'N' : o; }
    else win = strength.indexOf(a) < strength.indexOf(b) ? a : b;
    const lose = win === a ? b : a;
    log.push(`${a}-${b}: ${win} kazandı`);
    q.push(lose); t = [win, q.shift()];
  }
  const [a, b] = t;
  return { ok: (a === target[0] && b === target[1]) || (a === target[1] && b === target[0]), at: choices.length, log };
}
function solveInst(inst, M) {
  const sols = [];
  for (let L = 0; L <= M; L++) {
    for (let mask = 0; mask < (1 << L); mask++) {
      const ch = [...Array(L)].map((_, i) => (mask >> i) & 1);
      const r = sim(inst.table, inst.queue, inst.strength, ch, inst.target);
      if (r.ok && r.at === L) sols.push(ch.map(c => (c ? 'K' : 'k')).join('')); // K = Necmi kazanır, k = bilerek kaybeder
    }
    if (sols.length) return { L, sols };
  }
  return null;
}
// seçilen kurulum
const secilen = { table: ['N', 'C'], queue: ['R', 'H', 'I'], strength: ['N', 'H', 'R', 'C', 'I'], target: ['R', 'I'] };
const r = solveInst(secilen, 8);
console.log('Kurulum:', JSON.stringify(secilen));
console.log('En kısa:', r && r.L, 'maç; çözümler (K=Necmi kazanır, k=bilerek kaybeder):', r && r.sols);
// Sezgisel: "Necmi hemen kaybeder" ve "Necmi hiç kaybetmez"
for (const [ad, ch] of [['hemen kaybet, sonra hep kazan', [0, 1, 1, 1, 1, 1, 1, 1]], ['hiç kaybetme', [1, 1, 1, 1, 1, 1, 1, 1]], ['hep kaybet', [0, 0, 0, 0, 0, 0, 0, 0]]]) {
  const s = sim(secilen.table, secilen.queue, secilen.strength, ch, secilen.target);
  console.log(`${ad}: ${s.ok ? 'olur (' + s.at + '. maçtan sonra)' : 'olmaz'} | ${s.log.join(' ; ')}`);
}
