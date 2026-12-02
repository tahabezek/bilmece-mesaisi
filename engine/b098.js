// Bölüm 98 · TIPATIP (v4 "hikâye" dili, hikâye bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_098_v5.md).
// Mekanizma: elle atılan iki imza hiçbir zaman çizgisi çizgisine aynı olmaz; tam örtüşme biri öbürünün cama tutularak
// çizildiğini gösterir (cevap arşivde kalır, kesilir).
// Logline: Depo sorumlusu Sinan, Hikmet Bey'in masasına iki izin kâğıdı koyar; ikisinde de Hikmet Bey'in imzası var. Hikmet
// birini hatırlar, öbürünü hatırlamaz. Defne inceler: tarih başka kalemle (sekreter yazar), kâğıt aynı, kaşe yerinde; iki
// kâğıdı üst üste koyup cama tutar: imzalar tek çizgi gibi oturur. Sinan: "İkisi de sizin." Defne: "Biri sahte."
// Akılda kalacak tek şey: aynı imza iki kez aynı atılmaz.
// İki imza tek yol fonksiyonuyla (imzaYolu) birebir aynı çizilir; hangisinin sahte olduğu hiçbir karede belli edilmez.
// Sinan tek seferlik yan karakterdir: cast.js'e dokunulmadan Kerem'in (genc) kartından bu dosyada türetilir.
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Sinan (kadroya eklenmez) ═══════════════════════════
const SN = 'b098_sinan';
if (!H.CARDS[SN]) {
  const g = H.CARDS.genc;
  // Depo sorumlusu Sinan: Kerem'in oranları ve iskeleti; otuzlarında, kısa siyah saç, kalın bıyık, gri-mavi düğmeli iş önlüğü
  H.CARDS[SN] = {
    ...g, key: SN, name: 'Sinan', role: 'depo sorumlusu (tek seferlik)', seed: 981,
    head: { w: 0.9, h: 1.0, ear: 0.12 },
    torso: { ...g.torso, shoulder: 0.7, hip: 0.6, color: '#6E8290', shade: '#586A76', belly: 0.05 },
    arm: { ...g.arm, color: '#6E8290', shade: '#586A76' },
    leg: { ...g.leg, color: '#3B3F45', shade: '#2D3035' },
    shoe: { ...g.shoe, color: '#2A1E17' },
    skin: '#D4A07A', skinShade: '#BB8760', hair: '#231C18',
    features: ['cardigan', 'hairMessy', 'mustacheThick'],
  };
}
const S_BOY = 238;

// ═══════════════════════════ Ölçüler (dünya) ═══════════════════════════
const ODA = 'b098_oda';
const X = { defne: 560, hikmet: 835, sinan: 1050 };
const Y = { defne: 1500, hikmet: 1470, sinan: 1480 };
const MASA = { arka: 1135, on: 1185, x0: 640, x1: 1200 };
const P1D = [752, 1161], P2D = [920, 1161];               // masadaki kâğıtlar (yatık)
const CAY = [700, 1158], KALEM = [1010, 1166];
const PEN = { x: 230, y: 650, w: 260, h: 450 };          // pencere (çerçeve dahil)
const KM = 0.28;                                          // elde tutulan kâğıdın ölçeği
// Kâğıt (yerel birim 400 × 560). İmza ve kaşe iki kâğıtta elle konduğu için biraz farklı yerde durur.
const KG = { w: 400, h: 560 };
const SIG = { 1: [40, 176], 2: [62, 162] };
const KASE = { 1: [-108, 178], 2: [-94, 190] };
const TARIH = { 1: ['12.11', '#2B4A9E'], 2: ['26.11', INK] };
const MUREKKEP = '#2B4A9E';                              // tükenmez kalem mavisi (iki imzada aynı)
// Kameralar [zoom, cx, cy]. Kart 300–509 px: saç tepeleri ≥ 540 px.
const KAM = {
  grup: [1.2, 738, 1000],
  hikmet: [1.4, 858, 1030],
  defne: [1.45, 500, 1090],
  sinan: [1.45, 985, 990],
  ikili: [1.36, 640, 995],
  masaIns: [1.0, 4000, 960],
  camIns: [1.0, 6000, 960],
  buldum: [1.5, 560, 1010],
};
const KAY = {
  hikmet: { defne: -340 },
  hikmet2: { defne: -340 },
  defne: { hikmet: 360, sinan: 360 },
  sinan: { defne: -360, hikmet: -70 },
  ikili: { sinan: 360 },
  buldum: { hikmet: 360, sinan: 360 },
};
// Insert sahneleri (ayrı dünya bölgeleri)
const MI = { k: 0.96, c1: [3800, 975], c2: [4205, 975] };
const CI = { k: 1.55, c1: [5958, 756] };

// Ağzı kapalı ifadeler (konuşmayanın ağzı oynamaz)
const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  ciddi: { brow: 0.02, browTilt: 0.12, eye: 1.0, pupil: 1, curve: 0.04, open: 0, w: 0.9 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  sasir: { brow: 0.11, browTilt: -0.07, eye: 1.24, pupil: 0.8, curve: 0.0, open: 0, w: 0.7 },
  emin: { brow: -0.02, browTilt: 0.18, eye: 0.95, pupil: 1, curve: 0.24, open: 0, w: 0.9 },
  sakin: { brow: 0.03, browTilt: -0.04, eye: 1.0, pupil: 1, curve: 0.16, open: 0, w: 0.9 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  kaygi: { brow: 0.06, browTilt: -0.22, eye: 1.05, pupil: 0.9, curve: -0.06, open: 0, w: 0.85 },
  sinan: { brow: 0.05, browTilt: -0.1, eye: 1.0, pupil: 1, curve: 0.3, open: 0, w: 0.95 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
};

// ═══════════════════════════ Nesne: imza ve izin kâğıdı ═══════════════════════════
// Hikmet Bey'in uzun, kıvrımlı imzası. İki kâğıtta da yalnız bu fonksiyon çizer (yerel birim, imzanın orta noktası 0,0).
function imzaYolu(ctx) {
  ctx.beginPath();
  ctx.moveTo(-152, 22);
  ctx.bezierCurveTo(-146, -36, -126, -74, -110, -26);
  ctx.bezierCurveTo(-98, 14, -122, 58, -132, 22);
  ctx.bezierCurveTo(-140, -8, -92, -34, -70, -2);
  ctx.bezierCurveTo(-56, 22, -46, -22, -34, 0);
  ctx.bezierCurveTo(-24, 20, -14, -26, 2, -6);
  ctx.bezierCurveTo(16, 14, 20, -44, 40, -32);
  ctx.bezierCurveTo(56, -22, 40, 30, 60, 20);
  ctx.bezierCurveTo(80, 10, 84, -36, 104, -16);
  ctx.bezierCurveTo(120, 0, 110, 34, 132, 24);
  ctx.bezierCurveTo(174, 4, 172, 52, 100, 56);
  ctx.bezierCurveTo(22, 62, -118, 44, -164, 72);
}
function imza(ctx, renk = MUREKKEP, lw = 5) {
  ctx.save(); imzaYolu(ctx); ctx.lineWidth = lw; ctx.strokeStyle = renk; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
}
function kase(K, [x, y], renk = '#B4473B') {
  const { ctx } = K;
  ctx.save(); ctx.globalAlpha = 0.85;
  ctx.beginPath(); ctx.arc(x, y, 56, 0, TAU); ctx.lineWidth = 5; ctx.strokeStyle = renk; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, 40, 0, TAU); ctx.lineWidth = 2.5; ctx.stroke();
  ctx.lineWidth = 3.5; ctx.lineCap = 'round';
  for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * 44, y + Math.sin(a) * 44); ctx.lineTo(x + Math.cos(a + 0.18) * 44, y + Math.sin(a + 0.18) * 44); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(x - 20, y - 8); ctx.lineTo(x + 20, y - 8); ctx.moveTo(x - 24, y + 8); ctx.lineTo(x + 24, y + 8); ctx.stroke();
  ctx.restore();
}
// Kâğıt (yerel birim; merkez 0,0). n: 1 ya da 2. o = { yazi: büyük yazılar çizilsin mi, dolgu, alfa (arkadan ışık) }
function kagitIci(K, n, o = {}) {
  const { ctx } = K, w = KG.w, h = KG.h;
  ctx.save();
  ctx.globalAlpha = o.alfa ?? 1;
  K.rect(-w / 2, -h / 2, w, h, o.dolgu || '#FBF7EC', 0, 6);
  ctx.globalAlpha = 1;
  K.rect(-w / 2, -h / 2, w, h, null, o.cizgi ?? 4, 6);
  if (o.yazi) K.text('İZİN KÂĞIDI', 0, -212, 48, INK, 900);
  else K.rect(-120, -244, 240, 34, '#3A403C', 0, 6);
  for (let i = 0; i < 4; i++) K.rect(-160, -168 + i * 34, i === 3 ? 200 : 320, 12, '#B9B3A6', 0, 6);
  if (o.yazi) K.text('TARİH:', -170, 38, 48, INK, 900, 'left');
  else K.rect(-170, 6, 110, 28, '#3A403C', 0, 5);
  // el yazısı tarih
  ctx.save(); ctx.translate(o.yazi ? 18 : -30, 38); ctx.rotate(-0.05);
  if (o.yazi) { ctx.font = 'italic 600 56px Rubik'; ctx.fillStyle = TARIH[n][1]; ctx.textAlign = 'left'; ctx.fillText(TARIH[n][0], 0, 0); ctx.textAlign = 'left'; }
  else { ctx.beginPath(); ctx.moveTo(0, -8); ctx.bezierCurveTo(20, -26, 30, 4, 50, -10); ctx.bezierCurveTo(70, -24, 80, 6, 110, -8); ctx.lineWidth = 7; ctx.strokeStyle = TARIH[n][1]; ctx.lineCap = 'round'; ctx.stroke(); }
  ctx.restore();
  K.line(-170, 100, 170, 100, 2, '#B9B3A6');
  kase(K, KASE[n]);
  ctx.save(); ctx.translate(...SIG[n]); imza(ctx); ctx.restore();
  ctx.restore();
}
// Dik kâğıt: c merkez (dünya), k ölçek, rot açı
function kagit(K, n, c, k, rot = 0, o = {}) {
  const { ctx } = K;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(rot); ctx.scale(k, k);
  if (o.golge !== false) K.rect(-KG.w / 2 + 8, -KG.h / 2 + 10, KG.w, KG.h, 'rgba(20,30,28,0.18)', 0, 6);
  kagitIci(K, n, { cizgi: 4 / Math.max(k, 0.25) * (k < 0.5 ? 0.55 : 1), ...o });
  ctx.restore();
}
const kNok = (c, k, rot, [lx, ly]) => { const cs = Math.cos(rot), sn = Math.sin(rot); lx *= k; ly *= k; return [c[0] + lx * cs - ly * sn, c[1] + lx * sn + ly * cs]; };
// Masada yatık duran kâğıt (önden bakışta basık dörtgen); imza önde sağda küçük
function yatikKagit(K, n, [x, y]) {
  const { ctx } = K;
  ctx.save(); ctx.translate(x, y); ctx.scale(1.4, 1.25); ctx.translate(-x, -y);
  K.poly([[x - 50, y - 15], [x + 50, y - 15], [x + 57, y + 15], [x - 57, y + 15]], '#FBF7EC', 3);
  for (let i = 0; i < 3; i++) K.line(x - 36 + i * 2, y - 8 + i * 6, x + 30 + i * 2, y - 8 + i * 6, 2, '#B9B3A6');
  ctx.save(); ctx.translate(x + 22, y + 10); ctx.scale(0.17, 0.06); imza(ctx, MUREKKEP, 14); ctx.restore();
  ctx.restore();
}
function cayBardak(K, [x, y]) {
  const { ctx } = K;
  K.ell(x, y, 30, 6, '#E9E2D0', LW * 0.5);
  ctx.beginPath(); ctx.moveTo(x - 15, y - 58); ctx.quadraticCurveTo(x - 5, y - 35, x - 13, y - 5); ctx.lineTo(x + 13, y - 5); ctx.quadraticCurveTo(x + 5, y - 35, x + 15, y - 58); ctx.closePath();
  K.fs('rgba(240,246,244,0.9)', LW * 0.5);
  ctx.beginPath(); ctx.moveTo(x - 12, y - 46); ctx.quadraticCurveTo(x - 5, y - 33, x - 12, y - 7); ctx.lineTo(x + 12, y - 7); ctx.quadraticCurveTo(x + 5, y - 33, x + 12, y - 46); ctx.closePath();
  ctx.fillStyle = '#B5482A'; ctx.fill();
}
function kalem(K, [x, y]) {
  K.line(x - 48, y + 4, x + 40, y - 4, 9, INK); K.line(x - 48, y + 4, x + 40, y - 4, 5, '#3D63B8');
  K.line(x + 40, y - 4, x + 52, y - 5, 4, INK);
}

// ═══════════════════════════ Mekân: Hikmet Bey'in odası ═══════════════════════════
function masa(K) {
  const { ctx } = K, { arka, on, x0, x1 } = MASA;
  K.poly([[x0 + 14, arka], [x1 - 14, arka], [x1, on], [x0, on]], '#C79A68', LW * 0.8);   // masa üstü
  K.line(x0 + 20, arka + 8, x1 - 20, arka + 8, 3, '#D9B285');
  K.rect(x0, on, x1 - x0, 1500 - on + 40, '#A8743F', LW * 0.8, 0);                      // ön panel
  K.rect(x0 + 30, on + 40, 230, 110, '#B98450', LW * 0.6, 6); K.line(x0 + 120, on + 95, x0 + 170, on + 95, 8);
  K.rect(x1 - 260, on + 40, 230, 110, '#B98450', LW * 0.6, 6); K.line(x1 - 170, on + 95, x1 - 120, on + 95, 8);
  K.rect(x0 + 30, on + 180, x1 - x0 - 60, 120, '#9A6A3A', LW * 0.5, 6);
  ctx.save(); ctx.globalAlpha = 0.25; K.rect(x0, on, x1 - x0, 14, '#5E3B22', 0, 0); ctx.restore();
}
M.mekanEkle(ODA, {
  gen: [-600, 2200], dongu: ['pencerede martı', 'duvar saati', 'çaydan buhar'],
  kadraj: { grup: KAM.grup },
  arka(K, t, { isik }) {
    M.oda(K, { x0: -700, x1: 2300, isik, duvar: 'duz', zemin: 'ahsap' });
    M.pencere(K, PEN.x, PEN.y, PEN.w, PEN.h, { isik, t, manzara: 'istanbul', marti: true });
    M.duvarSaati(K, 712, 700, 50, 15.3 + t / 3600, t);
    // dosya dolabı (sağda, Sinan'ın arkasında)
    K.rect(1250, 860, 260, 640, '#8FA093', LW, 8);
    for (let i = 0; i < 4; i++) { K.rect(1268, 880 + i * 152, 224, 136, '#9EAEA2', LW * 0.6, 6); K.rect(1350, 930 + i * 152, 60, 16, '#5D6A61', LW * 0.5, 8); }
    K.rect(1280, 800, 70, 60, '#E7C46A', LW * 0.6, 4); K.rect(1360, 812, 100, 48, '#D9603F', LW * 0.6, 4);
  },
});

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05, cevap: T('d3>') + 0.15,
    s1: T('s1'), iki: T('s1:1'), hikBey: T('s1:5'), imzaniz: T('s1:10'), s1s: T('s1>'),
    h1: T('h1'), bunu1: T('h1:0'), bunu2: T('h1:2'), hic: T('h1:4'), h1s: T('h1>'),
    d1: T('d1'), tarih: T('d1:2'), renk: T('d1:4'), d1s: T('d1>'),
    h2: T('h2'), dogru: T('h2:0'), sekreter: T('h2:3'), h2s: T('h2>'),
    d2: T('d2'), kase: T('d2:2'), d2s: T('d2>'),
    h3: T('h3'), cizgisine: T('h3:1'), kivrim: T('h3:2'), h3s: T('h3>'),
    s2: T('s2'), tek: T('s2:3'), kalem: T('s2:4'), acik: T('s2:9'), imzalar: T('s2:10'), birebir: T('s2:11'), ikisi: T('s2:13'), s2s: T('s2>'),
    d5: T('d5'), sinan: T('d5:1'), biri: T('d5:2'), d5s: T('d5>'),
    h4: T('h4'), h4s: T('h4>'),
  };
  tm.hikKes = tm.h1 - 0.12; tm.insKes = tm.d1 - 0.12; tm.hik2Kes = tm.h2 - 0.12; tm.defKes = tm.d2 - 0.12;
  tm.yig = tm.d2s - 0.12; tm.kald = tm.yig + 0.42; tm.camKes = tm.kald + 0.52;   // iki kâğıt üst üste → cama
  tm.hiza = tm.h3 - 0.32;                                                          // üstteki kâğıt kayar, imzalar oturur
  tm.sinKes = tm.s2 - 0.12; tm.ikiKes = tm.d5 - 0.12; tm.sayac = cd0;
  tm.hAl = tm.sekreter - 0.1;                                                      // Hikmet kâğıtları alıp Defne'ye uzatır
  const film = H.sahneler([
    { id: 'grup', t0: 0, cam: [[0, ...KAM.grup], [tm.hikKes - 0.1, 1.23, 740, 999]] },
    { id: 'hikmet', t0: tm.hikKes, cam: [[0, ...KAM.hikmet], [tm.insKes - 0.1, 1.42, 856, 1029]] },
    { id: 'masaIns', t0: tm.insKes, cam: [[0, ...KAM.masaIns], [tm.hik2Kes - 0.1, 1.03, 4004, 968]] },
    { id: 'hikmet2', t0: tm.hik2Kes, cam: [[0, 1.4, 850, 1030], [tm.defKes - 0.1, 1.42, 846, 1029]] },
    { id: 'defne', t0: tm.defKes, cam: [[0, ...KAM.defne], [tm.camKes - 0.1, 1.47, 494, 1086]] },
    { id: 'camIns', t0: tm.camKes, cam: [[0, ...KAM.camIns]] },
    { id: 'sinan', t0: tm.sinKes, cam: [[0, ...KAM.sinan], [tm.imzalar, 1.49, 995, 990], [tm.ikiKes - 0.1, 1.5, 985, 992]] },
    { id: 'ikili', t0: tm.ikiKes, cam: [[0, ...KAM.ikili], [tm.sayac - 0.1, 1.38, 642, 995]] },
    { id: 'sayac', t0: tm.sayac, cam: [[0, ...KAM.grup]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...KAM.buldum]] },
    { id: 'cevap', t0: tm.cevap, cam: [[0, ...KAM.grup], [tm.end - 0.2, 1.23, 740, 999]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef/.test(w)) console.error('sahne uyarısı: ' + w);
  // Sinan'ın satırları Ahmet sesiyle (perde ve hızla ayrışır) üretildi: dudak ve balon kuyruğu Sinan'a bağlanır
  const kim = l => /^s\d/.test(l.id) ? { ...l, who: SN } : l;
  const kis = { s1: tm.hikKes, h1: tm.insKes, d1: tm.hik2Kes, h2: tm.defKes, s2: tm.ikiKes, h4: tm.cd0 };
  const tlS = { ...tl, lines: tl.lines.map(kim).map(l => kis[l.id] ? { ...l, t1: Math.min(l.t1, kis[l.id] - 0.3) } : l) };
  const tlA = { ...tl, lines: [] };
  const tlD = { ...tl, lines: tl.lines.map(kim) };   // dudak
  return { tm, film, tlS, tlA, tlD };
}

// ═══════════════════════════ Zaman durumları ═══════════════════════════
// Kâğıtların odadaki durumu: { mod: 'masa' | 'hikmet' | 'defne', ... }
function kagitAt(tm, t) {
  if (t < tm.hAl + 0.28) {
    const u = ease.enter(seg(t, 0.3, 0.6));             // ilk hareket: Sinan kâğıtları Hikmet'in önüne iter
    return { mod: 'masa', p1: [P1D[0] + 120 * (1 - u), P1D[1]], p2: [P2D[0] + 120 * (1 - u), P2D[1]] };
  }
  if (t < tm.defKes) {
    const u = ease.enter(seg(t, tm.hAl + 0.28, 0.6));   // alır, kaldırır, Defne'ye doğru uzatır
    const c = kar([(P1D[0] + P2D[0]) / 2, P1D[1] - 60], [672, 1050], u);
    return { mod: 'hikmet', c, rot: -0.12 * u };
  }
  return { mod: 'defne' };
}

// ═══════════════════════════ draw ═══════════════════════════
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,   // kart, sayaç ve altyazı ekran katmanında (bölüme özel)
  drift: 0.008,
  kamera(cam, t, B) {
    const { tm } = S;
    if (B.sc.id === 'sayac') {   // sayaç: doğrusal itme
      const u = clamp01((t - tm.sayac) / (tm.buldum - tm.sayac));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(1.2), Math.log(1.27), u)), cx: lerp(738, 736, u), cy: lerp(1000, 998, u) });
    }
    if (B.sc.id === 'camIns') {  // kahraman an: kâğıtlar oturana kadar sabit, sonra imzaya doğrusal itme
      const u = clamp01((t - tm.hiza - 0.7) / (tm.sinKes - tm.hiza - 0.7));
      Object.assign(cam, { zoom: Math.exp(lerp(0, Math.log(1.12), u)), cx: lerp(6000, 6010, u), cy: lerp(960, 990, u) });
    }
  },
  dunya(K, t, B) {
    if (B.sc.id === 'masaIns') masaInsert(K, t, S, B);
    else if (B.sc.id === 'camIns') camInsert(K, t, S, B);
    else sahne(K, t, S, B);
  },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id, ins = id === 'masaIns' || id === 'camIns';
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (YA0 - 185 - 960) / B.cam.zoom]; }
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, { dur: ep.cdSure || 10 });
    if (t < tm.end) H.altyazi(K, S.tlS, t, B.cam, kb, { y: YA0, split: { s1: 7, s2: 10, d4: 6 }, kuyruksuz: ins });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});
const YA0 = 1240;

// "SEN DE DÜŞÜN!" sayacı (perde yok; paylaşım hapı yok): daire solda altta, başlık sağda
function sayac(K, t, t1, { dur = 10 } = {}) {
  const t0 = t1 - dur;
  if (t < t0 - 0.05 || t >= t1) return;
  const { ctx } = K, inU = H.spring(t - (t0 - 0.05), H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, t1 - 0.3, 0.3));
  const left = Math.max(0, t1 - t), n = Math.min(dur, Math.ceil(left - 1e-6)), since = 1 - (left % 1 || 1);
  const pulse = 1 + 0.16 * (1 - ease.enter(clamp01(since / 0.35)));
  const hot = n <= 3, x = 190, y = 1330, r = 68;
  ctx.save(); ctx.translate(x, y); ctx.scale(inU * out, inU * out);
  K.circ(8, 10, r, INK, 0); K.circ(0, 0, r, PAL.paper, LW);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r - 11, -Math.PI / 2, -Math.PI / 2 + TAU * (left / dur)); ctx.closePath();
  ctx.fillStyle = hot ? PAL.coral : PAL.mustard; ctx.fill();
  K.circ(0, 0, r * 0.66, PAL.paper, LW * 0.8);
  ctx.save(); ctx.scale(pulse, pulse); K.text(String(Math.max(n, 0)), 0, 21, 58, hot ? PAL.red : INK, 900); ctx.restore();
  ctx.restore();
  ctx.save(); ctx.translate(600, 1330); ctx.scale(inU * out, inU * out);
  ctx.font = '900 50px Rubik'; const bw = ctx.measureText('SEN DE DÜŞÜN!').width + 60;
  K.rect(-bw / 2 + 8, -38 + 10, bw, 76, INK, 0, 38); K.rect(-bw / 2, -38, bw, 76, PAL.mustard, LW, 38);
  K.text('SEN DE DÜŞÜN!', 0, 18, 50, INK, 900);
  ctx.restore();
}

// ═══════════════════════════ Insert elleri (Defne) ═══════════════════════════
const DS = H.CARDS.defne.skin, DK = H.CARDS.defne.arm.color, DK2 = H.CARDS.defne.arm.shade;
// İşaret eden el: kol 'den' noktasından gelir, işaret parmağının ucu 'uc'a değer
function isaretEl(K, uc, den, a = 1, olcek = 1) {
  if (a <= 0.01) return;
  const { ctx } = K, s = olcek;
  const yon = H.unit(den, uc), tip = kar(den, uc, a);
  const avuc = [tip[0] - yon[0] * 92 * s, tip[1] - yon[1] * 92 * s], bilek = [avuc[0] - yon[0] * 46 * s, avuc[1] - yon[1] * 46 * s];
  const geri = [bilek[0] - yon[0] * 1600, bilek[1] - yon[1] * 1600];
  ctx.save(); ctx.lineCap = 'round';
  K.line(geri[0], geri[1], bilek[0], bilek[1], 112 * s, INK); K.line(geri[0], geri[1], bilek[0], bilek[1], 100 * s, DK);
  const m0 = [bilek[0] - yon[0] * 26 * s, bilek[1] - yon[1] * 26 * s];
  K.line(m0[0], m0[1], bilek[0], bilek[1], 116 * s, INK); K.line(m0[0], m0[1], bilek[0], bilek[1], 104 * s, DK2);
  const dik = [-yon[1], yon[0]];
  K.circ(avuc[0], avuc[1], 46 * s, DS, LW * 0.8);
  for (let i = 0; i < 3; i++) { const q = [avuc[0] + dik[0] * (18 - i * 16) * s + yon[0] * 26 * s, avuc[1] + dik[1] * (18 - i * 16) * s + yon[1] * 26 * s]; K.circ(q[0], q[1], 14 * s, DS, LW * 0.6); }
  const kok = [avuc[0] + yon[0] * 30 * s - dik[0] * 24 * s, avuc[1] + yon[1] * 30 * s - dik[1] * 24 * s];
  K.line(kok[0], kok[1], tip[0], tip[1], 34 * s, INK); K.line(kok[0], kok[1], tip[0], tip[1], 24 * s, DS);
  ctx.restore();
}
// Bastıran avuç: dört parmak kâğıdın üstünde yatık, kol 'den' yönünden gelir
function bastiranEl(K, p, den) {
  const { ctx } = K, yon = H.unit(den, p), dik = [-yon[1], yon[0]];
  const bilek = [p[0] - yon[0] * 70, p[1] - yon[1] * 70], geri = [bilek[0] - yon[0] * 1600, bilek[1] - yon[1] * 1600];
  ctx.save(); ctx.lineCap = 'round';
  K.line(geri[0], geri[1], bilek[0], bilek[1], 122, INK); K.line(geri[0], geri[1], bilek[0], bilek[1], 110, DK);
  const m0 = [bilek[0] - yon[0] * 26, bilek[1] - yon[1] * 26];
  K.line(m0[0], m0[1], bilek[0], bilek[1], 126, INK); K.line(m0[0], m0[1], bilek[0], bilek[1], 114, DK2);
  K.ell(p[0], p[1], 62, 54, DS, LW * 0.8, Math.atan2(yon[1], yon[0]));
  for (let i = 0; i < 4; i++) {
    const b = [p[0] + dik[0] * (-36 + i * 24) + yon[0] * 20, p[1] + dik[1] * (-36 + i * 24) + yon[1] * 20];
    const u = [b[0] + yon[0] * (62 - Math.abs(i - 1.5) * 8), b[1] + yon[1] * (62 - Math.abs(i - 1.5) * 8)];
    K.line(b[0], b[1], u[0], u[1], 30, INK); K.line(b[0], b[1], u[0], u[1], 21, DS);
  }
  ctx.restore();
}

// ═══════════════════════════ Insert: masada iki kâğıt (üstten) ═══════════════════════════
function masaInsert(K, t, S, B) {
  const { tm } = S, { ctx } = K;
  K.rect(3200, 100, 1600, 2200, '#C79A68', 0, 0);                       // masa (üstten)
  for (let y = 130; y < 2300; y += 46) K.line(3200, y + 10 * Math.sin(y), 4800, y + 6 * Math.cos(y), 3, '#BB8D5C');
  // kalem ve çay (köşelerde)
  ctx.save(); ctx.translate(4400, 1260); ctx.rotate(-0.5); K.line(-120, 0, 120, 0, 22, INK); K.line(-120, 0, 120, 0, 14, '#3D63B8'); K.line(120, 0, 150, 0, 8, INK); ctx.restore();
  K.circ(3640, 1450, 70, '#E9E2D0', LW * 0.6); K.circ(3640, 1450, 44, '#B5482A', LW * 0.5);
  H.buhar(K, 3640, 1410, t, { k: 0.9, n: 2, periyot: 2.1, renk: '#FFFFFF' });
  kagit(K, 1, MI.c1, MI.k, -0.015, { yazi: true });
  kagit(K, 2, MI.c2, MI.k, 0.012, { yazi: true });
  // "tarih": Defne'nin işaret parmağı ikinci kâğıttaki tarihe gelir, "renk"te bir kez dokunur
  const hedef = kNok(MI.c2, MI.k, 0.012, [186, 16]);
  const u = ease.state(seg(t, tm.tarih - 0.32, 0.34)) * (1 - ease.exit(seg(t, tm.d1s + 0.1, 0.25)));
  const dokun = 12 * H.nabiz(t, tm.renk - 0.05, 0.3);
  isaretEl(K, [hedef[0] + 6, hedef[1] - dokun], [4760, 260], u, 0.92);
}

// ═══════════════════════════ Insert: cama tutulan iki kâğıt (kahraman an) ═══════════════════════════
function camInsert(K, t, S, B) {
  const { tm } = S;
  M.pencere(K, 5380, 180, 1240, 1640, { isik: M.ISIK.gunduz, t, manzara: 'istanbul', marti: true });
  const k = CI.k, c1 = CI.c1;
  // ikinci kâğıt, imzası birincinin imzasına oturacak yere kayar (yerel imza farkı kadar kaymış durur)
  const otur = [c1[0] + (SIG[1][0] - SIG[2][0]) * k, c1[1] + (SIG[1][1] - SIG[2][1]) * k];
  const u = ease.state(seg(t, tm.hiza, 0.7));
  const c2 = [otur[0] + 62 * (1 - u), otur[1] - 46 * (1 - u)];
  const rot2 = 0.035 * (1 - u);
  kagit(K, 1, c1, k, 0, { golge: false, dolgu: '#FFF8E6' });
  kagit(K, 2, c2, k, rot2, { golge: false, dolgu: '#FFF8E6', alfa: 0.62 });
  // sol el yığını cama bastırır (sağ alttan), sağ işaret parmağı üstteki kâğıdı iter
  bastiranEl(K, kNok(c1, k, 0, [214, 40]), [6900, 1350]);
  const it = kNok(c2, k, rot2, [196, -60]);
  const a = ease.state(seg(t, tm.camKes + 0.02, 0.2)) * (1 - ease.exit(seg(t, tm.hiza + 0.95, 0.3)));
  isaretEl(K, [it[0] + 30, it[1]], [6900, 760], a, 1);
}

// ═══════════════════════════ Dünya (oda) ═══════════════════════════
const bak = (k, p, q) => { const h = H.eklem(k, p, 'head'); return [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / 420))]; };
const cene = (key, p, m) => { const h = H.eklem(key, p, 'head'); return [h[0] + m * 0.43 * p.s, h[1] + 0.4 * p.s]; };
const sallaBas = (p, t, t0, d = 0.7) => { if (t >= t0 && t < t0 + d) p.head.look = [0.32 * Math.sin(TAU * (t - t0) / 0.35) * (1 - seg(t, t0, d)), p.head.look[1]]; };

function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id;
  M.mekanCiz(K, ODA, 'arka', t, { isik: M.ISIK.gunduz });
  const kay = KAY[id] || {};
  const yer = k => X[k] + (kay[k] || 0);
  const sayacta = t >= tm.sayac && t < tm.buldum - 0.05;
  const kg = kagitAt(tm, t);
  const HEAD = k => [yer(k), Y[k] - 620];
  const MASA_K = [(P1D[0] + P2D[0]) / 2, P1D[1]];

  // ——— Defne (solda, pencerenin önünde) ———
  const dp = H.kisi('defne', { x: yer('defne'), y: Y.defne, expr: IF.merak, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const dO = { heads };
  const dh = H.eklem('defne', dp, 'head');
  const dCene = dh[1] + 0.5 * dp.s;
  // elde iki kâğıt: göğüs önünde yan yana; sonra üst üste; sonra cama
  const IKI1 = [dh[0] - 88, dCene + 98], IKI2 = [dh[0] + 88, dCene + 98];
  const CAM = [dh[0] - 182, dh[1] + 20];
  let dKg = null;   // { c1, c2, rot1, rot2, k, yigin }
  if (kg.mod === 'defne') {
    const uY = ease.state(seg(t, tm.yig, 0.4)), uK = ease.state(seg(t, tm.kald, 0.5));
    const y2 = kar(IKI2, [IKI1[0] + 8, IKI1[1] - 6], uY);
    const uKx = ease.enter(seg(t, tm.kald, 0.42)), kald = q => [q[0] + (CAM[0] - IKI1[0]) * uKx, q[1] + (CAM[1] - IKI1[1]) * uK];
    dKg = { c1: kald(IKI1), c2: kald(y2), rot1: lerp(-0.05, 0, uK), rot2: lerp(0.06, 0.02, uY), k: KM, uY, uK };
    // eller: önce iki kâğıdın dış kenarında; üst üste gelince sol el yığının sağ kenarına geçer (cama bastırır)
    const camda = uK > 0.5;
    const solHedef = camda ? kNok(dKg.c1, KM, 0, [-110, 240]) : kNok(dKg.c1, KM, dKg.rot1, [-170, 150]);
    const sagHedef = kNok(dKg.c2, KM, dKg.rot2, [170, 150]);
    dO.L = [solHedef, 1, 'B'];
    const sagW = 1 - W(t, tm.kald + 0.3, 0.3);
    if (sagW > 0.01) dO.R = [sagHedef, sagW, 'A'];
    dp.head.look = bak('defne', dp, camda ? dKg.c1 : [dh[0], IKI1[1]]);
    dp.expr = IF.dusun;
  }
  // grup: Sinan'ı, sonra Hikmet'i dinler; masadaki kâğıtlara bakar
  if (t < tm.defKes) {
    dp.head.look = bak('defne', dp, t < tm.s1s ? MASA_K : t < tm.d1 ? HEAD('hikmet') : MASA_K);
    if (t < tm.hikKes) { dp.head.tilt = 6 * W(t, 0.5, 0.35); dp.expr = IF.merak; }
  }
  if (id === 'defne') {
    if (t < tm.yig) { dp.head.look = bak('defne', dp, t < tm.kase ? IKI1 : IKI2); if (t >= tm.kase) sallaBas(dp, t, tm.kase + 0.05, 0.6); }
  }
  if (t >= tm.camKes && t < tm.sayac) {
    dp.expr = IF.ciddi;
    dp.head.look = bak('defne', dp, t < tm.s2 ? dKg.c1 : t < tm.d5 ? HEAD('sinan') : t < tm.h4 ? HEAD('sinan') : HEAD('hikmet'));
    if (t >= tm.d5 && t < tm.d5s) sallaBas(dp, t, tm.d5 + 0.02, 0.55);
  }
  // sayaç: kâğıtlara bakar, parmağı yanağında düşünür, sonra yine kâğıtlara
  let dParmak = false;
  if (sayacta) {
    const c0 = tm.cd0; dp.expr = IF.dusun;
    dp.head.look = bak('defne', dp, dKg.c1); dp.head.tilt = -5 * pIn(t, c0 + 0.6, c0 + 3.6, 0.35);
    const dThink = pIn(t, c0 + 3.8, c0 + 7.4, 0.35);
    if (dThink > 0.01) { dO.R = [[dh[0] + 0.43 * dp.s, dh[1] + 0.4 * dp.s], dThink, 'B']; dParmak = dThink > 0.6; dp.head.look = [0.15 + 0.1 * Math.sin(TAU * (t - c0) / 2.3), -0.2]; }
    if (t >= c0 + 7.6) dp.head.look = bak('defne', dp, dKg.c1);
  }
  if (id === 'buldum') { dp.expr = IF.gulus; dp.head.look = [0, -0.1]; dO.R = [H.elYeri('defne', dp, 'R', 'yukari'), W(t, tm.buldum - 0.05, 0.25), 'B']; }
  dp.y -= H.buldumHop(t, tm.buldum, 50);

  // ——— Hikmet (ortada, masanın arkasında) ———
  const hp = H.kisi('hikmet', { x: yer('hikmet'), y: Y.hikmet, expr: IF.merak, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const hO = { heads };
  hp.head.look = bak('hikmet', hp, t < tm.hikBey ? MASA_K : t < tm.s1s ? HEAD('sinan') : MASA_K);
  if (t < tm.hikKes) hp.head.tilt = -7 * W(t, 0.75, 0.35) + 3 * W(t, tm.imzaniz, 0.3);
  // h1: "Bunu" sol el birinci kâğıda dokunur; "bunu ise" sağ el ikinciye; "hiç" başını sallar
  let hIs1 = 0, hIs2 = 0;
  if (t >= tm.hikKes && t < tm.d1) {
    hp.expr = t < tm.bunu2 ? IF.emin : IF.kaygi;
    hIs1 = pIn(t, tm.bunu1 - 0.3, tm.bunu2 - 0.1, 0.28, 0.25);
    hIs2 = pIn(t, tm.bunu2 - 0.28, tm.h1s + 0.1, 0.28, 0.3);
    if (hIs1 > 0.01) { hO.L = [[P1D[0] - 8, P1D[1] - 34 + 8 * H.nabiz(t, tm.bunu1 + 0.05, 0.3)], hIs1, 'A']; }
    if (hIs2 > 0.01) { hO.R = [[P2D[0] + 10, P2D[1] - 34 + 8 * H.nabiz(t, tm.bunu2 + 0.05, 0.3)], hIs2, 'A']; }
    hp.head.look = bak('hikmet', hp, t < tm.bunu2 - 0.1 ? P1D : P2D);
    if (t >= tm.hic) sallaBas(hp, t, tm.hic, 0.6);
  }
  // h2: "Doğru" başını sallar; "sekreterim"de kâğıtları alıp Defne'ye uzatır
  let hTut = 0;
  if (t >= tm.hik2Kes && t < tm.defKes + 0.1) {
    hp.expr = IF.sakin; hp.head.look = bak('hikmet', hp, t < tm.hAl ? HEAD('defne') : kg.c || MASA_K);
    if (t < tm.sekreter) H.onayla(hp, t, tm.dogru + 0.05, 1, 0.4);
    hTut = W(t, tm.hAl, 0.28);
    if (hTut > 0.01) hO.L = [kg.mod === 'hikmet' ? [kg.c[0] + 20, kg.c[1] + 30] : [MASA_K[0], MASA_K[1] - 20], hTut, 'A'];
  }
  if (t >= tm.defKes && t < tm.sinKes) { hp.expr = IF.merak; hp.head.look = bak('hikmet', hp, HEAD('defne')); }
  if (t >= tm.sinKes && t < tm.ikiKes) { hp.expr = t < tm.ikisi ? IF.merak : IF.kaygi; hp.head.look = bak('hikmet', hp, t < tm.ikisi + 0.4 ? HEAD('sinan') : HEAD('defne')); }
  // h4: "Neden bu kadar eminsin?" sol el açık avuç Defne'ye
  let hAvuc = 0;
  if (t >= tm.ikiKes && t < tm.sayac + 0.4) {
    hp.expr = t < tm.h4 ? IF.sasir : IF.ciddi; hp.head.look = bak('hikmet', hp, HEAD('defne'));
    hAvuc = pIn(t, tm.h4 - 0.1, tm.h4s + 0.25, 0.28, 0.3);
    if (hAvuc > 0.01) hO.L = [H.elYeri('hikmet', hp, 'L', 'gogus'), hAvuc, 'A'];
  }
  // sayaç: eli çenede, sonra omuz silker; bakışı kâğıtla Sinan arasında
  if (sayacta) {
    const c0 = tm.cd0; hp.expr = IF.dusun;
    const hC = pIn(t, c0 + 0.5, c0 + 4.6, 0.35);
    if (hC > 0.01) { hO.R = [cene('hikmet', hp, 1), hC, 'B']; }
    hp.head.look = bak('hikmet', hp, t < c0 + 4.8 ? (dKg ? dKg.c1 : HEAD('defne')) : t < c0 + 7 ? HEAD('sinan') : HEAD('defne'));
    if (t >= c0 + 5.4 && t < c0 + 6.6) H.omuzSilk(hp, t, c0 + 5.4, 0.45);
  }

  // ——— Sinan (sağda, masanın yanında) ———
  const sp = H.kisi(SN, { x: yer('sinan'), y: Y.sinan, s: S_BOY, expr: IF.sinan, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const sO = { heads };
  sp.head.look = bak(SN, sp, t < tm.hikBey ? MASA_K : HEAD('hikmet'));
  // kare 0: eli kâğıtların üstünde; 0,3 sn'de iter, 1,3 sn'de çeker
  const sEl = 1 - W(t, 1.15, 0.3);
  if (sEl > 0.01 && kg.mod === 'masa') sO.L = [[kg.p2[0] - 30, kg.p2[1] - 22], sEl, 'A'];
  if (t >= tm.hikKes && t < tm.sinKes) { sp.head.look = bak(SN, sp, t < tm.d1 ? MASA_K : t < tm.d2 ? HEAD('hikmet') : HEAD('defne')); }
  // s2: "Gördünüz mü?" iki avuç açık; "kalem" masadaki kaleme işaret; "İmzalar birebir" iki işaret parmağı yan yana; "ikisi de sizin" avuç Hikmet'e
  let sIki = 0, sKal = 0, sAc = 0, sVer = 0;
  if (t >= tm.sinKes && t < tm.ikiKes + 0.4) {
    sp.expr = IF.sinan; sp.head.look = bak(SN, sp, t < tm.imzalar ? HEAD('hikmet') : t < tm.ikisi ? [sp.x - 60, 1060] : HEAD('hikmet'));
    sAc = pIn(t, tm.s2 - 0.05, tm.tek - 0.1, 0.28, 0.25);
    sKal = pIn(t, tm.kalem - 0.3, tm.acik + 0.2, 0.28, 0.3);
    sIki = pIn(t, tm.imzalar - 0.2, tm.ikisi - 0.05, 0.28, 0.25);
    sVer = pIn(t, tm.ikisi - 0.1, tm.s2s + 0.6, 0.28, 0.3);
    const sh = H.eklem(SN, sp, 'neck');
    if (sAc > 0.01) { sO.L = [[sh[0] - 80, 1075], sAc, 'A']; sO.R = [[sh[0] + 95, 1065], sAc, 'A']; }
    if (sKal > 0.01) sO.L = [[KALEM[0] + 20, KALEM[1] - 60], sKal, 'A'];
    if (sIki > 0.01) { sO.L = [[sh[0] - 34, 1050], sIki, 'A']; sO.R = [[sh[0] + 34, 1050], sIki, 'A']; }
    if (sVer > 0.01) sO.L = [[sp.x - 160, 1060], sVer, 'A'];
  }
  if (t >= tm.ikiKes && t < tm.sayac) { sp.expr = IF.sakin; sp.head.look = bak(SN, sp, HEAD('defne')); }
  if (sayacta) {
    const c0 = tm.cd0; sp.expr = IF.dusun;
    sp.head.look = bak(SN, sp, t < c0 + 2.2 ? HEAD('defne') : t < c0 + 4.5 ? HEAD('hikmet') : t < c0 + 7.5 ? (dKg ? dKg.c1 : HEAD('defne')) : HEAD('hikmet'));
    if (t >= c0 + 2.6 && t < c0 + 3.8) H.omuzSilk(sp, t, c0 + 2.6, 0.4);
    if (t >= c0 + 8.0 && t < c0 + 9.2) H.onayla(sp, t, c0 + 8.0, 2, 0.45);
  }
  if (id === 'cevap' || id === 'buldum') { hp.head.look = bak('hikmet', hp, HEAD('defne')); sp.head.look = bak(SN, sp, HEAD('defne')); }

  // ——— Çizim: karakterler → masa → masa nesneleri → kâğıtlar → tutan eller ———
  const tlD = S.tlD;
  const hc = oyna(K, t, tlD, 'hikmet', hp, hO);
  const sc2 = oyna(K, t, tlD, SN, sp, sO);
  masa(K);
  cayBardak(K, CAY);
  H.buhar(K, CAY[0], CAY[1] - 62, t, { k: 0.7, n: 2, periyot: 2.1, renk: '#FFFFFF' });
  kalem(K, KALEM);
  if (kg.mod === 'masa') { yatikKagit(K, 1, kg.p1); yatikKagit(K, 2, kg.p2); }
  if (sEl > 0.5 && kg.mod === 'masa') sc2.tut('L');
  if (hIs1 > 0.6) hc.isaret('L', P1D);
  if (hIs2 > 0.6) hc.isaret('R', P2D);
  if (kg.mod === 'hikmet') { kagit(K, 1, [kg.c[0] - 6, kg.c[1] + 4], KM, kg.rot - 0.06); kagit(K, 2, kg.c, KM, kg.rot + 0.04); }
  if (hTut > 0.5) hc.tut('L');
  if (sKal > 0.6) sc2.isaret('L', KALEM);
  if (sIki > 0.6) { sc2.parmak('L', 1, { toplam: 1, yon: -Math.PI / 2, boy: 1 }); sc2.parmak('R', 1, { toplam: 1, yon: -Math.PI / 2, boy: 1 }); }
  // Defne masanın önünde değil yanında: masadan sonra çizilir
  const dc = oyna(K, t, tlD, 'defne', dp, dO);
  if (dKg) {
    kagit(K, 1, dKg.c1, KM, dKg.rot1, { dolgu: dKg.uK > 0.95 ? '#FFF8E6' : '#FBF7EC' });
    kagit(K, 2, dKg.c2, KM, dKg.rot2, { alfa: dKg.uK > 0.95 ? 0.62 : 1, dolgu: dKg.uK > 0.95 ? '#FFF8E6' : '#FBF7EC' });
    dc.tut('L'); if (dO.R && dO.R[1] > 0.5 && !dParmak) dc.tut('R');
  }
  if (dParmak) dc.parmak('R', 1, { toplam: 1, yon: -Math.PI / 2 - 0.25, boy: 0.95 });
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem('defne', dp, 'head'), { son: tm.proof, k: dp.s / 245 });
}
