// A2b: engelsiz avluda tek çözümlü, sezgisel yolun takıldığı kurulumları arar.
process.env.SESSIZ = '1';
const { solve, naive } = await import('./a2_inatci_keci.mjs');
const res = [];
for (const [W, H] of [[5, 5], [6, 5], [5, 6], [6, 6]]) {
  const door = [Math.floor(W / 2), H - 1];
  for (let gx = 0; gx < W; gx++) for (let gy = 0; gy < H; gy++) for (let nx = 0; nx < W; nx++) for (let ny = 0; ny < H; ny++) {
    if (gx === nx && gy === ny) continue; if (gx === door[0] && gy === door[1]) continue;
    const c = { W, H, door, goat: [gx, gy], necmi: [nx, ny] };
    const p = solve(c, false); if (!p) continue;
    const nv = naive(c); if (nv.startsWith('BAŞARDI')) continue;
    res.push({ W, H, goat: c.goat, necmi: c.necmi, len: p.length, path: p.join('') });
  }
}
// tekil en kısa çözüm sayısını ayrı hesapla: solve() yazdırıyor; burada basitçe uzunluğa göre sırala
res.sort((a, b) => b.len - a.len);
console.log('toplam', res.length); console.log(res.slice(0, 15).map(r => JSON.stringify(r)).join('\n'));
