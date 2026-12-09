// Tek şeritli yol + tek araçlık cep. Traktörler dönemez; römork yalnız traktörün ARKASINA takılır.
// T1 yukarı bakar (arkası aşağı), T2 aşağı bakar (arkası yukarı). Cep yalnız aşağı taraftan girilir.
// alt: aşağıdan J'ye doğru sıra; ust: J'den yukarı doğru sıra.
const isT = u => u[0] === 'T';
const back = { T1: 'down', T2: 'up' }; // arkası nereye bakıyor
const key = s => s.alt.join(',') + '|' + s.ust.join(',') + '|' + (s.cep || '');
function trains(list, side, tractors) {
  // listede J'ye bitişik tren(ler): J'ye en yakın uçtan başlayan, tek traktör ve arkasındaki römorklardan oluşan dilim
  const res = [];
  // side 'alt': J'ye yakın uç = listenin sonu; 'ust': listenin başı
  const near = side === 'alt' ? [...list].reverse() : [...list];
  // near[0] J'ye en yakın. Dilim near[0..m-1], içinde tam bir traktör.
  for (let m = 1; m <= near.length; m++) {
    const sl = near.slice(0, m);
    const ts = sl.filter(isT);
    if (ts.length !== 1) continue;
    const t = ts[0], ti = sl.indexOf(t);
    // traktörün arkası hangi tarafta? alt listede "yukarı" = J'ye doğru = near indeksi küçülen
    const backToJ = (side === 'alt' && back[t] === 'up') || (side === 'ust' && back[t] === 'down');
    // dilimdeki römorklar traktörün arka tarafında olmalı
    const before = sl.slice(0, ti), after = sl.slice(ti + 1);
    if (backToJ ? after.length : before.length) continue;
    // ön tarafta (J tarafı değilse arka) arta kalan, dilim dışında takılı olmayan römorklar serbest
    res.push({ m, t, sl, backToJ });
  }
  return res;
}
function moves(s) {
  const out = [];
  // 1) alt -> ust geçiş (tüm tren J'den geçer)
  for (const tr of trains(s.alt, 'alt')) {
    const alt = s.alt.slice(0, s.alt.length - tr.m);
    out.push([`${tr.t} [${tr.sl.join('+')}] yukarı geçer`, { alt, ust: [...[...tr.sl].reverse(), ...s.ust], cep: s.cep }]);
    // 2) cebe giriş: J'ye en yakın birim girer
    if (!s.cep) {
      const head = tr.sl[0];
      if (tr.m === 1 || !isT(head)) {
        const kalan = tr.sl.slice(1).reverse();
        out.push([`${tr.t} ${head} birimini cebe sokar`, { alt: [...alt, ...kalan], ust: s.ust, cep: head }]);
      }
    }
  }
  for (const tr of trains(s.ust, 'ust')) {
    const ust = s.ust.slice(tr.m);
    out.push([`${tr.t} [${tr.sl.join('+')}] aşağı geçer`, { alt: [...s.alt, ...tr.sl], ust, cep: s.cep }]);
  }
  // 3) cepten çıkış
  if (s.cep) {
    if (isT(s.cep)) out.push([`${s.cep} cepten çıkar`, { alt: [...s.alt, s.cep], ust: s.ust, cep: null }]);
    else {
      // alt listede J'ye bakan arkası olan traktör, arada yalnız kendi römorkları
      for (const tr of trains(s.alt, 'alt')) if (tr.backToJ || tr.m === 1 && back[tr.t] === 'up')
        out.push([`${tr.t} cepteki ${s.cep} römorkunu çeker`, { alt: [...s.alt, s.cep], ust: s.ust, cep: null }]);
    }
  }
  return out;
}
const start = { alt: ['R1', 'T1'], ust: ['T2', 'R2'], cep: null };
const goal = s => key(s) === 'T2,R2|R1,T1|';
const prev = new Map([[key(start), null]]); const q = [start]; let found = null;
while (q.length) { const s = q.shift(); if (goal(s)) { found = s; break; }
  for (const [m, n] of moves(s)) { const k = key(n); if (!prev.has(k)) { prev.set(k, [key(s), m, s]); q.push(n); } } }
console.log('durum sayısı', prev.size, 'çözüm', !!found);
if (found) { const path = []; let k = key(found); while (prev.get(k)) { const [pk, m] = prev.get(k); path.push(m + '   => ' + k); k = pk; } path.reverse().forEach((p, i) => console.log(i + 1, p)); }
