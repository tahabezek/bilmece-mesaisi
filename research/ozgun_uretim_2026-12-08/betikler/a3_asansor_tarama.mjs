// A3 tarama: "Bayram asansörü" — kural setlerini dener, en kısa çözümü ve ters hamle gereğini raporlar.
// Varlıklar: N (Necmi), S (Sevgi) büyük; E (Elif, 9), F (Efe, 5) çocuk; K (Karabaş, köpek).
// Asansör kat 0 ile kat 5 arasında. Asansör boş da gidebilir: hedef kattaki biri (köpek hariç) çağırırsa.
// Binen grup asansörü kendi kullanır (iç düğme çalışır).
const ALL = ['N', 'S', 'E', 'F', 'K'];
const adult = x => x === 'N' || x === 'S';
function search(rules, verbose) {
  const ents = rules.ents || ALL;
  const start = { pos: Object.fromEntries(ents.map(e => [e, 0])), lift: rules.liftStart ?? 0 };
  const key = s => ents.map(e => s.pos[e]).join('') + s.lift;
  const goalOk = s => ents.every(e => s.pos[e] === 1);
  const floorsOk = s => [0, 1].every(f => rules.floorOk(ents.filter(e => s.pos[e] === f)));
  const prev = new Map([[key(start), null]]); let layer = [start]; let depth = 0;
  while (layer.length) {
    const next = [];
    for (const s of layer) {
      if (goalOk(s)) {
        const path = []; let k = key(s);
        while (prev.get(k)) { const [pk, lab] = prev.get(k); path.push(lab); k = pk; }
        return path.reverse();
      }
      const here = ents.filter(e => s.pos[e] === s.lift);
      const subs = [];
      for (let i = 0; i < here.length; i++) { subs.push([here[i]]); for (let j = i + 1; j < here.length; j++) subs.push([here[i], here[j]]); }
      for (const g of subs) {
        if (g.length > rules.cap) continue;
        if (!rules.rideOk(g)) continue;
        const n = { pos: { ...s.pos }, lift: 1 - s.lift }; g.forEach(e => n.pos[e] = n.lift);
        if (!floorsOk(n)) continue;
        const k = key(n); if (prev.has(k)) continue;
        prev.set(k, [key(s), `${g.join('+')} ${n.lift ? 'çıkar' : 'iner'}`]); next.push(n);
      }
      // boş çağırma
      const other = 1 - s.lift;
      if (ents.some(e => s.pos[e] === other && e !== 'K')) {
        const n = { pos: { ...s.pos }, lift: other };
        const k = key(n); if (!prev.has(k)) { prev.set(k, [key(s), `boş asansör ${other ? 'yukarı' : 'aşağı'} çağrılır`]); next.push(n); }
      }
    }
    layer = next; depth++;
  }
  return null;
}
const setler = {
  temel: {
    cap: 2,
    rideOk: g => !g.some(x => !adult(x)) || g.some(adult),             // çocuk/köpek büyüksüz binemez
    floorOk: f => {
      const hasAdult = f.some(adult);
      if (f.includes('K') && f.length === 1) return false;              // köpek yalnız kalırsa havlar
      if (f.includes('E') && f.includes('F') && !hasAdult) return false;// kardeşler büyüksüz kavga
      return true;
    },
  },
  efeKopek: {
    cap: 2,
    rideOk: g => !g.some(x => !adult(x)) || g.some(adult),
    floorOk: f => {
      const hasAdult = f.some(adult);
      if (f.includes('K') && f.length === 1) return false;
      if (f.includes('E') && f.includes('F') && !hasAdult) return false;
      if (f.includes('F') && f.includes('K') && !hasAdult) return false; // Efe köpeğin kuyruğunu çeker
      return true;
    },
  },
};
for (const [ad, r] of Object.entries(setler)) {
  const p = search(r);
  console.log(`\n== ${ad}: ${p ? p.length + ' hamle' : 'ÇÖZÜM YOK'}`);
  if (p) p.forEach((x, i) => console.log(String(i + 1).padStart(2), x));
}
export { search };
