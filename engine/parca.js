// Ortak sahne parçaları (25 Ara 2026; 269, 278, 283, 296, 297 kullanır). hikaye.js ve mekan.js'in üstüne kurulur:
// ağzı kapalı ifadeler, sayaç, soru panosu, tezgâh, plan listesi → film kurulumu, plan içi itme, Çarpan.
// Her şey t'nin saf fonksiyonudur; Math.random ve kareler arası durum yoktur.
import * as H from './hikaye.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW } = H;
export const TAU = Math.PI * 2;
export const HK = 'hikmet', DF = 'defne', NC = 'necmi';
export const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
export const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
export const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const F = (brow, browTilt, eye, pupil, curve, w) => ({ brow, browTilt, eye, pupil, curve, open: 0, w });
// Hiçbirinde ağız açık değil: yalnız konuşanın ağzı oynar
export const IF = {
  notr: F(0, 0, 1, 1, 0.1, 0.95), rahat: F(0.03, -0.05, 0.95, 1, 0.3, 1), tebessum: F(0.04, -0.06, 0.9, 1, 0.46, 1),
  merak: F(0.07, -0.05, 1.12, 0.85, 0.06, 0.8), dikkat: F(0.06, 0.12, 1.05, 1, 0.05, 0.8), dusun: F(0.06, -0.04, 1, 0.95, 0.02, 0.8),
  dusun2: F(0.03, 0.28, 0.86, 1, -0.08, 0.8), aydi: F(0.09, -0.1, 1.22, 0.85, 0.2, 0.9), gulus: F(0.05, -0.1, 0.95, 1, 0.7, 1.14),
  emin: F(0.06, 0.06, 0.84, 1, 0.55, 1.05), sinsi: F(0.07, 0.05, 0.84, 1, 0.5, 1.05), kas: F(0.17, -0.14, 1.12, 0.82, -0.02, 0.8),
  uzgun: F(0.08, -0.55, 1.05, 0.95, -0.3, 0.85), kizgin: F(-0.02, 0.6, 0.9, 0.9, -0.4, 0.95), kapali: F(0.02, -0.05, 0, 1, 0.25, 0.9),
};
export const mixE = (A, B, u) => { const o = {}; for (const k of Object.keys(IF.notr)) o[k] = lerp(A[k], B[k], u); return o; };
// Önden duran karakter; baş merkezi BAS(key, x, y)
export const kisi = (key, x, o = {}) => H.kisi(key, { x, ...H.POZ.dur, expr: IF.rahat, ...o, head: { tilt: 0, look: [0, 0.02], ...(o.head || {}) } });
export const bas = (key, x, y = 1500) => H.eklem(key, kisi(key, x, { y }), 'head');
export const bak = (h, q, kx = 380, ky = 420) => [Math.max(-0.85, Math.min(0.85, (q[0] - h[0]) / kx)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / ky))];
// El hedefi: w ağırlığıyla kalça yanından hedefe
export const el = (key, p, side, hedef, w, dirsek = 'oto') => [kar(H.elYeri(key, p, side, 'asagi'), hedef, w), Math.max(0.01, w), dirsek];
// Kadraj: dünya noktası w, ekran noktası s'ye düşer
export const kam = ([wx, wy], [sx, sy], z) => [z, wx - (sx - 540) / z, wy - (sy - 960) / z];

export function bardak(K, [x, yb], k = 1.2, t = 0) {
  const { ctx } = K;
  ctx.save(); ctx.translate(x, yb); ctx.scale(k, k);
  K.ell(0, 0, 23, 6, PAL.cream, 2.5);
  const yol = [[-12, -40], [12, -40], [7, -22], [12, -8], [9, -2], [-9, -2], [-12, -8], [-7, -22]];
  K.poly(yol, '#F3EEE4', 2.5);
  ctx.save(); K.path(yol); ctx.clip(); ctx.fillStyle = '#A8401F'; ctx.fillRect(-14, -31, 28, 28); ctx.restore();
  K.poly(yol, null, 2.5); ctx.restore();
  H.buhar(K, x, yb - 48 * k, t, { k: 0.45, n: 2, ara: 14, boy: 70 });
}
// Tezgâh / masa: arkasındaki her şeyden sonra çizilir. fy arka kenar, ny ön kenar
export function tezgah(K, { x0 = -300, x1 = 1400, fy = 1180, ny = 1290, ust = PAL.woodTop, on = PAL.wood, panel = true } = {}) {
  K.rect(x0, ny, x1 - x0, 700, on, LW, 4);
  if (panel) for (let x = x0 + 40; x < x1 - 200; x += 300) { K.rect(x, ny + 50, 250, 210, ust, LW * 0.7, 8); K.rect(x, ny + 290, 250, 130, ust, LW * 0.7, 8); K.rect(x + 95, ny + 344, 60, 16, PAL.woodDark, LW * 0.6, 8); }
  K.poly([[x0 + 30, fy], [x1 - 30, fy], [x1, ny], [x0, ny]], ust, LW);
  K.rect(x0 - 6, ny, x1 - x0 + 12, 24, PAL.woodDark, LW, 4);
}
export function sayac(K, t, t1, y, dur = 10) {
  const t0 = t1 - dur; if (t < t0 - 0.05 || t >= t1) return;
  const { ctx } = K, inU = H.spring(t - (t0 - 0.05), H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, t1 - 0.3, 0.3));
  const left = Math.max(0, t1 - t), n = Math.ceil(left - 1e-6), since = 1 - (left % 1 || 1), pulse = 1 + 0.16 * (1 - ease.enter(clamp01(since / 0.35))), hot = n <= 3, r = 46;
  ctx.font = '900 50px Rubik'; const bw = ctx.measureText('SEN DE DÜŞÜN!').width + 44, x0 = 505 - (bw + 2 * r + 24) / 2, cx = x0 + bw + 24 + r;
  ctx.save(); ctx.translate(505, y); ctx.scale(inU * out, inU * out); ctx.translate(-505, -y);
  K.rect(x0 + 6, y - 23, bw, 60, INK, 0, 30); K.rect(x0, y - 30, bw, 60, PAL.mustard, LW, 30); K.text('SEN DE DÜŞÜN!', x0 + bw / 2, y + 18, 50, INK, 900);
  K.circ(cx + 5, y + 7, r, INK, 0); K.circ(cx, y, r, PAL.paper, LW);
  ctx.beginPath(); ctx.moveTo(cx, y); ctx.arc(cx, y, r - 9, -Math.PI / 2, -Math.PI / 2 + TAU * (left / dur)); ctx.closePath(); ctx.fillStyle = hot ? PAL.coral : PAL.mustard; ctx.fill();
  K.circ(cx, y, r * 0.3 * pulse, hot ? PAL.red : INK, 0);
  ctx.restore();
}
// Soru panosu; not: altta küçük, noktasız koşul satırı. Dönen: panonun alt kenarı
export function sorular(K, t, tm, L, y0, not) {
  if (t < tm.cd0 - 0.05 || t >= tm.cd) return y0;
  const { ctx } = K, x0 = 70, w = 940, pad = 26, lh = 58, num = 58, sat = [];
  const bol = (m, fs, wg, i, isNot) => { ctx.font = `${wg} ${fs}px Rubik`; let cur = ''; const out = []; for (const k of m.split(' ')) { const dn = cur ? cur + ' ' + k : k; if (ctx.measureText(dn).width > w - 2 * pad - (isNot ? 90 : num + 20)) { out.push(cur); cur = k; } else cur = dn; } out.push(cur); out.forEach((o, j) => sat.push({ i, o, fs, wg, ilk: j === 0, isNot })); };
  L.forEach((m, i) => bol(m, 50, 700, i, false)); if (not) bol(not, 42, 700, L.length, true);
  const h = pad * 2 + sat.length * lh + (L.length - 1 + (not ? 1 : 0)) * 16, inU = H.spring(t - tm.cd0, H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, tm.cd - 0.3, 0.3));
  ctx.save(); ctx.globalAlpha = clamp01(inU * 1.5) * out;
  K.rect(x0 + 8, y0 + 9, w, h, INK, 0, 26); K.rect(x0, y0, w, h, PAL.paper, LW, 26);
  let y = y0 + pad + lh * 0.78;
  sat.forEach((q, n) => {
    if (q.ilk && n > 0) y += 16;
    const g = ease.enter(seg(t, tm.cd0 + 0.15 + q.i * 0.3, 0.3));
    ctx.save(); ctx.globalAlpha *= g; ctx.translate(0, 12 * (1 - g));
    if (q.ilk && !q.isNot) K.circ(x0 + pad + 22, y - 16, 15, PAL.mustard, LW * 0.6);
    K.text(q.o, x0 + pad + (q.isNot ? 6 : num), y, q.fs, INK, 700, 'left'); ctx.restore(); y += lh;
  });
  ctx.restore(); return y0 + h;
}
// Plan listesi → S. planlar: [id, t0, [zoom, cx, cy], itme = 1.035, [ekran çapası] = [540, 800]]; sayaç, buldum ve son otomatik eklenir.
export function kur(ep, tl, planlar, { sayacKam, sayacItme = 1.05, defKam }) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), tm = { cd, cd0: cd - (ep.cdSure || 10), buldum: T('d3'), proof: T('d3>') + 0.05, end: T('d6>') + 0.095 };
  const L = planlar.map(([id, t0, k, z = 1.035, a = [540, 800]], i) => ({ id, t0: i ? t0 : 0, cam: [[0, ...k]], itme: [z, ...a] }));
  L.push({ id: 'sayac', t0: tm.cd0, cam: [[0, ...sayacKam]], itme: [sayacItme, 540, 1150] }, { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...defKam]], itme: [1.04, 540, 800] }, { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] });
  const film = H.sahneler(L);
  for (const w of film.kontrol()) if (!/zoom|aynı hedef|sert kesme sayısı/.test(w)) console.error('sahne uyarısı: ' + w);
  // altyazı kesmeden sonraki plana sarkmasın
  const tlS = { ...tl, lines: tl.lines.map(l => ({ ...l })) };
  for (const l of tlS.lines) { const k = film.kesmeler.find(c => c > l.t1 - 0.6 && c < l.t1 + 0.35); if (k) l.t1 = Math.min(l.t1, k - 0.32); }
  return { tm, film, tl, tlS, T, tlA: { ...tl, lines: [] } };
}
// h = { sahne(K, t, S, B), ekran?(K, t, S, B), altY = 1255, split, kuyruksuz?(id, t) }
export const cizici = h => (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1, drift: 0.006,
  kamera(cam, t, B) {
    const sc = B.sc, q = sc.itme; if (!q) return;
    const u = clamp01((t - sc.t0) / Math.max(1, Math.min(10, (sc.t1 ?? S.tm.end) - sc.t0))), z0 = cam.zoom, z1 = z0 * (1 + (q[0] - 1) * u), wx = cam.cx + (q[1] - 540) / z0, wy = cam.cy + (q[2] - 960) / z0;
    cam.zoom = z1; cam.cx = wx - (q[1] - 540) / z1; cam.cy = wy - (q[2] - 960) / z1;
  },
  dunya(K, t, B) { h.sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    h.ekran?.(K, t, S, B);
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    if (id === 'sayac') sorular(K, t, tm, ep.sorular || [], B.top + 122, ep.not);
    if (id !== 'sayac') H.altyazi(K, S.tlS, t, B.cam, B.heads, { y: h.altY ?? 1255, split: h.split, kuyruksuz: !!h.kuyruksuz?.(id, t) });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});
// Yan karakter kartı: dondurulmuş, konuşmaz. Var olan bir kartın oranlarından türetilir
export function yanKart(key, taban, o) { if (!H.CARDS[key]) { H.CARDS[key] = { ...H.CARDS[taban], ...o, key }; H.BOY[key] = o.boy; } return key; }
