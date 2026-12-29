// Bölüm 222 · TEK GİDİŞTE DOKUZ KABLO · v6 (29 Ara 2026, yeni tarz, B grubu; storyboard: hikayeler/bolum_222_v6.md). Eski sürüm: arsiv/222_eski_2026-12-29/.
// Mekân: A binasının bodrumu (çelik mavi), B binasının deposu (kiremit), iki binanın yer altı kesiti. Üç ana renk: çelik mavi · kiremit · sarı.
// GÖSTERME (bağlayıcı):
//  · İki uç birbirine bağlanmaz, uçlar gruplara ayrılmaz, hiçbir uç "boşta" diye ayrılmaz; zincir/çift çizgisi yok. Açılıştaki demet dokuzunun birdir.
//  · Aletin lambası her karede sönük, ibre sıfırda: "var" anı yok. B binasında kimse yok, hiçbir bağlantı yok.
//  · Etiketler boş. Necmi Bey kabloya yalnız bulunduğu binada (A) dokunur. Sayaçta kimse kabloya dokunmaz.
// GÖRSEL MANTIK: iki binada tam dokuz uç; dokuz kablo aynı renk, aynı kalınlık, aynı boy, eşit aralık (iki binada aynı çizim fonksiyonu).
// Kesitte kablolar tek borunun içinde: hangi ucun nereye gittiği görünmez. Herkes A'dadır (başlangıç A).
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import { kisi, IF, mixE, pIn, W, bak, kar, TAU } from './parca.js';
import { wrap } from './sahne.js';
const { lerp, seg, ease, clamp01, INK, spring, iz } = H;
const HK = 'hikmet', NC = 'necmi', DF = 'defne';
for (const k of [HK, DF, NC]) H.CARDS[k].yeni = true;   // yeni karakter çizimi (kadro2.js)

const C = { mavi: '#7FA3B5', maviK: '#5E8497', zemin: '#4B6474', zeminK: '#3C5362', kiremit: '#C8644A', kiremitK: '#A64F39', depoZ: '#5E4038', depoZK: '#4C332D',
  sari: '#F2C230', sariK: '#C99A1E', krem: '#FFF1D2', koyu: '#16222B', metal: '#AEB9BD', metalK: '#7E8C92', kablo: '#2B3238', bakir: '#E08A3C', toprak: '#8A5A44', toprakK: '#74493A', gok: '#F1E2BC' };
const RENK = { hikmet: '#FFD67A', necmi: '#DDE3A8', defne: '#FFB59A' };
const FL = 1500, HX = 270, NX = 780, DX = 1070;
const kam = (c, z, x, y) => { c.translate(540, 960); c.scale(z, z); c.translate(-x, -y); };

// ═══════════════ Dokuz kablo: iki binada aynı fonksiyon ═══════════════
const N = 9, KX = i => 452 + i * 22, UST = 844, ORTA = 1070, UC = 1190, BAKIR = 24;   // kutunun altından çıkar, 300 px sarkar, ucunda 24 px bakır
const asili = () => Array.from({ length: N }, (_, i) => ({ ust: [KX(i), UST], c: [KX(i), 950], m: [KX(i), ORTA], u: [KX(i), UC] }));
// Demet: dokuzu tek elde (G), uçlar elin altında eşit yelpaze. w: 0 asılı → 1 demet; rot: demetin küçük sallanışı
function demet(G, w, rot = 0) {
  return asili().map((k, i) => { const a = (i - 4) * 0.215 + rot, m = [G[0] + (i - 4) * 3, G[1]], u = [G[0] + Math.sin(a) * 104, G[1] + Math.cos(a) * 104], c = [lerp(KX(i), G[0], 0.45), G[1] - 60];
    return { ust: k.ust, c: kar(k.c, c, w), m: kar(k.m, m, w), u: kar(k.u, u, w) }; });
}
function kabloCiz(K, L) {
  const c = K.ctx; c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  for (const k of L) {
    const yol = () => { c.beginPath(); c.moveTo(...k.ust); c.quadraticCurveTo(...k.c, ...k.m); c.lineTo(...k.u); };
    yol(); c.lineWidth = 15; c.strokeStyle = INK; c.stroke(); yol(); c.lineWidth = 8; c.strokeStyle = C.kablo; c.stroke();
    const d = Math.hypot(k.u[0] - k.m[0], k.u[1] - k.m[1]) || 1, b = [k.u[0] + (k.u[0] - k.m[0]) / d * BAKIR, k.u[1] + (k.u[1] - k.m[1]) / d * BAKIR];
    K.line(...k.u, ...b, 12, INK); K.line(k.u[0] + (b[0] - k.u[0]) * 0.1, k.u[1] + (b[1] - k.u[1]) * 0.1, ...b, 6, C.bakir);
  }
  c.restore();
}
function kutu(K, renk = C.metal, k = C.metalK) {   // duvar kutusu: dokuz kablo alt kenarından çıkar
  K.rect(420, 760, 240, 84, renk, 7, 10); K.rect(438, 776, 204, 16, k, 0, 6); for (const x of [440, 640]) K.circ(x, 822, 6, k, 3);
}

// ═══════════════ Nesneler ═══════════════
const ALET = { x: 540, y: 760, w: 160, h: 88 }, LAMBA = [ALET.x - 44, ALET.y - 54], PROB_YER = [652, 1120], SOKET = [[ALET.x + 66, ALET.y - 16], [ALET.x + 46, ALET.y - 16]];   // alet duvar kutusunun üstünde; prob telinin ucunda sarkar
function alet(K) {   // süreklilik ölçeri: lamba sönük, ibre sıfırda
  const { x, y, w, h } = ALET, c = K.ctx;
  K.rect(x - w / 2, y - h, w, h, C.sari, 7, 12); K.rect(x - w / 2 + 12, y - h + 12, 68, 46, C.koyu, 4, 6);
  K.circ(LAMBA[0], LAMBA[1], 15, '#5D6A70', 4);
  c.beginPath(); c.arc(x + 38, y - 38, 26, Math.PI * 1.12, Math.PI * 1.88); c.lineWidth = 4; c.strokeStyle = C.koyu; c.stroke(); K.line(x + 38, y - 38, x + 38 + Math.cos(Math.PI * 1.14) * 24, y - 38 + Math.sin(Math.PI * 1.14) * 24, 5, C.koyu);
  K.circ(SOKET[0][0], SOKET[0][1], 7, C.kiremit, 3); K.circ(SOKET[1][0], SOKET[1][1], 7, C.koyu, 3);
}
function tel(K, a, b, renk, cx) { const c = K.ctx; c.save(); c.lineCap = 'round'; c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(cx, (a[1] + b[1]) / 2, ...b); c.lineWidth = 9; c.strokeStyle = INK; c.stroke(); c.lineWidth = 4; c.strokeStyle = renk; c.stroke(); c.restore(); }
function probCiz(K, [x, y], aci) { const c = K.ctx; c.save(); c.translate(x, y); c.rotate(aci); K.rect(-8, -36, 16, 48, C.kiremit, 4, 5); K.line(0, 12, 0, 34, 7, INK); K.line(0, 13, 0, 32, 3, C.metal); c.restore(); }
function klipsCiz(K, [x, y]) { K.poly([[x - 12, y - 10], [x + 12, y - 10], [x + 8, y + 16], [x - 8, y + 16]], C.koyu, 4); K.line(x - 6, y + 4, x + 6, y + 4, 3, C.metal); }
function penseCiz(K, [x, y], ac) { const c = K.ctx; c.save(); c.translate(x, y); c.rotate(-0.5); c.scale(1.45, 1.45); for (const s of [-1, 1]) { c.save(); c.rotate(s * (0.08 + 0.12 * ac)); K.rect(-6 + s * 4, 0, 12, 62, C.kiremit, 3, 5); K.poly([[-5, 0], [5, 0], [s * 3, -40]], C.metal, 3); c.restore(); } K.circ(0, 0, 6, C.metalK, 3); c.restore(); }
function etiketCiz(K, [x, y], sal) {   // halkada boş etiketler: üstlerinde yazı yok
  const c = K.ctx; c.beginPath(); c.arc(x, y, 14, 0, TAU); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); c.lineWidth = 3; c.strokeStyle = C.metal; c.stroke();
  for (const a of [-0.55, -0.2, 0.2, 0.55]) { c.save(); c.translate(x, y + 10); c.rotate(a + sal); K.rect(-17, 8, 34, 52, C.krem, 4, 5); K.circ(0, 16, 4, INK, 0); c.restore(); }
}
function canta(K, [x, y]) {
  const c = K.ctx; K.ell(x, y + 5, 90, 11, C.zeminK, 0); K.line(x - 24, y - 112, x - 30, y - 72, 9, C.metalK); K.rect(x - 32, y - 142, 16, 34, C.sari, 4, 5);
  c.beginPath(); c.moveTo(x - 64, y - 80); c.lineTo(x + 64, y - 80); c.lineTo(x + 74, y); c.lineTo(x - 74, y); c.closePath(); K.fs(C.kiremit, 6); K.rect(x - 70, y - 88, 140, 18, C.kiremitK, 5, 6);
  c.beginPath(); c.moveTo(x - 40, y - 86); c.quadraticCurveTo(x, y - 142, x + 40, y - 86); c.lineWidth = 14; c.strokeStyle = INK; c.stroke(); c.lineWidth = 6; c.strokeStyle = C.kiremitK; c.stroke();
}
const SAAT = [800, 800];
function saat(K, x, y, r, t) { const kol = (a, u, lw, col = INK) => K.line(x, y, x + Math.sin(a) * r * u, y - Math.cos(a) * r * u, lw, col); K.circ(x, y, r + 9, C.koyu, 0); K.circ(x, y, r, C.krem, 5); for (let i = 0; i < 12; i++) { const a = TAU * i / 12; K.line(x + Math.sin(a) * r * 0.78, y - Math.cos(a) * r * 0.78, x + Math.sin(a) * r * 0.9, y - Math.cos(a) * r * 0.9, 4); } kol(TAU * (5 + 50 / 60) / 12, 0.5, 8); kol(TAU * 50 / 60, 0.74, 6);   // 17.50: mesai bitmek üzere
  kol(TAU * (t + 20) / 60, 0.82, 3, C.kiremit); K.circ(x, y, 6, INK, 0); }
function tabela(K, x, y, s, w = 300) { K.rect(x - w / 2, y - 44, w, 88, C.krem, 7, 12); K.text(s, x, y + 19, 52, C.koyu, 900); }

// ——— A bodrumu ———
const CANTA = [540, FL];
function bodrum(K, t) {
  const c = K.ctx; c.fillStyle = C.mavi; c.fillRect(-900, -900, 3200, 3400); K.rect(-900, 1330, 3200, 176, C.maviK, 6); K.rect(-900, FL, 3200, 1500, C.zemin, 6);
  for (let i = -3; i < 8; i++) K.line(i * 260 - 80, FL + 4, i * 260 - 220, FL + 700, 4, C.zeminK);
  K.rect(390, 788, 44, 30, C.metalK, 6, 4); K.rect(380, 796, 30, FL - 796, C.metalK, 6, 6); K.rect(372, FL - 28, 46, 28, C.metal, 5, 4);   // kablo borusu: kutudan zemine iner (kablolar yerin altından gelir)
  saat(K, SAAT[0], SAAT[1], 40, t); kutu(K);
  for (const x of [HX, NX]) K.ell(x, FL + 6, 118, 14, C.zeminK, 0);
}
// ——— B deposu ———
function depo(K, t) {
  const c = K.ctx; c.fillStyle = C.kiremit; c.fillRect(-900, -900, 3200, 3400); K.rect(-900, 1330, 3200, 176, C.kiremitK, 6); K.rect(-900, FL, 3200, 1500, C.depoZ, 6);
  for (let i = -3; i < 8; i++) K.line(i * 260 - 80, FL + 4, i * 260 - 220, FL + 700, 4, C.depoZK);
  K.rect(646, 788, 44, 30, C.metalK, 6, 4); K.rect(670, 796, 30, FL - 796, C.metalK, 6, 6); K.rect(662, FL - 28, 46, 28, C.metal, 5, 4);
  tabela(K, 276, 800, K.up('B binası'), 262);
  const fx = 810, fy = 930, fr = 62; K.circ(fx, fy, fr + 14, C.krem, 6); K.circ(fx, fy, fr, C.koyu, 0); for (let i = 0; i < 4; i++) { c.save(); c.translate(fx, fy); c.rotate(t * 4.6 + i * TAU / 4); K.ell(0, -fr * 0.5, 15, fr * 0.42, C.metal, 4); c.restore(); } K.circ(fx, fy, 11, C.sari, 4);   // döngü: pervane
  K.rect(150, 1010, 250, 18, C.depoZ, 6, 3); K.rect(160, 1028, 14, 472, C.depoZ, 5); K.rect(376, 1028, 14, 472, C.depoZ, 5); K.rect(150, 1250, 250, 18, C.depoZ, 6, 3);
  K.rect(176, 930, 104, 80, C.sari, 6, 4); K.rect(290, 946, 96, 64, C.krem, 6, 4); K.rect(186, 1146, 190, 104, C.krem, 6, 4); K.rect(190, 1390, 170, 110, C.kiremitK, 6, 4);
  K.rect(720, 1268, 190, 232, C.kiremitK, 6, 4); K.line(720, 1340, 910, 1340, 5); K.rect(752, 1150, 130, 118, C.sari, 6, 4);
  K.ell(540, FL + 6, 150, 14, C.depoZK, 0); K.rect(432, 1318, 216, 182, C.kiremitK, 6, 4); K.line(432, 1380, 648, 1380, 5);
  kutu(K); kabloCiz(K, asili());
}
// ——— Yer altı kesiti (ekran ölçüsünde çizilir) ———
const KS = { zemin: 840, a: [100, 420], b: [620, 940], dip: 1130, cati: 500, boru: 1180 };
const kucuk = (ox, oy, s, fn) => K => { const c = K.ctx; c.save(); c.translate(ox, oy); c.scale(s, s); fn(K); c.restore(); };
function kesit(K, t) {
  const c = K.ctx, { zemin, a, b, dip, cati, boru } = KS; c.fillStyle = C.gok; c.fillRect(-400, -400, 1900, 2800);
  for (const [bx, by, k] of [[((t * 14 + 260) % 1500) - 200, 170, 1], [((t * 9 + 900) % 1500) - 200, 610, 0.7]]) { K.ell(bx, by, 92 * k, 30 * k, C.krem, 0); K.ell(bx + 54 * k, by - 20 * k, 60 * k, 28 * k, C.krem, 0); }   // döngü: bulut
  K.rect(-400, zemin, 1900, 1600, C.toprak, 6); for (const y of [1000, 1330, 1520, 1720]) K.line(-400, y, 1500, y + 14, 5, C.toprakK);
  for (const [x, y, r] of [[40, 960, 16], [520, 1010, 12], [1010, 1060, 18], [70, 1260, 12], [990, 1300, 14], [300, 1420, 18], [760, 1470, 13], [520, 1620, 17], [150, 1640, 12], [900, 1680, 16]]) K.ell(x, y, r, r * 0.66, C.toprakK, 0);
  K.rect(a[1], zemin - 10, b[0] - a[1], 24, C.koyu, 5); for (let x = a[1] + 26; x < b[0] - 30; x += 58) K.line(x, zemin + 2, x + 28, zemin + 2, 5, C.krem);
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(a[1] - 8, 884); c.lineTo(a[1] + 30, 884); c.quadraticCurveTo(a[1] + 70, 884, a[1] + 70, 930); c.lineTo(a[1] + 70, boru - 46); c.quadraticCurveTo(a[1] + 70, boru, a[1] + 116, boru); c.lineTo(b[0] - 116, boru); c.quadraticCurveTo(b[0] - 70, boru, b[0] - 70, boru - 46); c.lineTo(b[0] - 70, 930); c.quadraticCurveTo(b[0] - 70, 884, b[0] - 30, 884); c.lineTo(b[0] + 8, 884);
  c.lineWidth = 40; c.strokeStyle = INK; c.stroke(); c.lineWidth = 27; c.strokeStyle = C.metal; c.stroke(); c.restore();   // tek boru: içindeki kablolar görünmez
  const bina = ([x0, x1], renk, k, ad) => { K.rect(x0, cati, x1 - x0, zemin - cati, renk, 7, 4); K.rect(x0 - 14, cati - 22, x1 - x0 + 28, 26, k, 6, 4); for (const i of [0, 1]) K.rect(x0 + 44 + i * 132, cati + 140, 100, 84, C.krem, 5, 4); K.rect((x0 + x1) / 2 - 42, zemin - 104, 84, 104, k, 5, 4); tabela(K, (x0 + x1) / 2, cati + 74, ad, 286); };
  bina(a, C.mavi, C.maviK, K.up('A binası')); bina(b, C.kiremit, C.kiremitK, K.up('B binası'));
  for (const [[x0, x1], r, k] of [[a, C.mavi, C.maviK], [b, C.kiremit, C.kiremitK]]) { K.rect(x0, zemin, x1 - x0, dip - zemin, r, 7); K.rect(x0, dip - 26, x1 - x0, 26, k, 5); }
  // iki bodrumda aynı dokuz uç (aynı fonksiyon, aynı ölçek)
  for (const ox of [a[1] - 140, b[0] + 8]) kucuk(ox - 420 * 0.55, 846 - 760 * 0.55, 0.55, K2 => { kutu(K2); kabloCiz(K2, asili()); })(K);
}
const YOL_GIT = [[250, 960], [300, 540], [760, 540], [790, 960]], YOL_DON = [[800, 1010], [770, 650], [300, 650], [260, 1010]];
const bez = (P, u) => { const v = 1 - u; return [0, 1].map(k => v * v * v * P[0][k] + 3 * v * v * u * P[1][k] + 3 * v * u * u * P[2][k] + u * u * u * P[3][k]); };
function yolCiz(K, P, u, renk) {   // kesik yol yalnız şarttır: bir gidiş, bir dönüş
  if (u <= 0.001) return; const c = K.ctx, n = 60, pts = []; for (let i = 0; i <= n * u; i++) pts.push(bez(P, i / n)); pts.push(bez(P, u));
  for (const [lw, col] of [[18, INK], [9, renk]]) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.setLineDash([26, 20]); c.lineWidth = lw; c.strokeStyle = col; c.lineCap = 'butt'; c.stroke(); } c.setLineDash([]);
  if (u > 0.98) { const p = bez(P, 1), q = bez(P, 0.96); c.save(); c.translate(...p); c.rotate(Math.atan2(p[1] - q[1], p[0] - q[0])); K.poly([[10, 0], [-24, -19], [-24, 19]], renk, 6); c.restore(); }
}

// ═══════════════ Zaman ═══════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  return { T, tl, ep, cd, cd0, son: T('d6>') + 0.095, buldum: T('d3'), p1: T('h1') - 0.04, p2: T('h1:5') - 0.12, p3: T('h1:10') - 0.1, p4: T('h2') - 0.04, p5: T('c1') - 0.04, p6: T('c1:13') - 0.1, p7: T('c2') - 0.04, p8: T('h3') - 0.04, p9: Math.min(T('h3>') + 0.14, T('c3') - 0.04), p10: T('q1') - 0.04 };
}
const SIRA = [['kanca', 'p1'], ['iki', 'p2'], ['kesit', 'p3'], ['depo', 'p4'], ['iki2', 'p5'], ['nec', 'p6'], ['alet', 'p7'], ['nec2', 'p8'], ['kesit2', 'p9'], ['nec3', 'p10']];
function planOf(t, S) { if (t >= S.buldum - 0.05) return ['buldum', S.buldum - 0.05]; let t0 = 0; for (const [id, son] of SIRA) { if (t < S[son]) return [id, t0]; t0 = S[son]; } return ['soru', S.p10]; }
const KAM = {
  kanca: q => [1.5 + 0.02 * q, 742, 1052], iki: q => [1.3 + 0.01 * q, 540, 1095], kesit: q => [1.22 + 0.012 * q, 520, 935], depo: q => [1.3 + 0.014 * q, 540, 1095],
  iki2: q => [1.34 + 0.01 * q, 520, 1090], nec: q => [1.5 + 0.012 * q, 742, 1052], alet: q => [1.62 + 0.02 * q, 640, 1030], nec2: q => [1.45 + 0.008 * q, 748, 1062],
  kesit2: q => [1.23 + 0.008 * q, 520, 935], nec3: q => [1.5 + 0.015 * q, 748, 1055], buldum: q => [1.42 + 0.02 * q, 930, 1050],
};
const hayir = (p, t, t0, n = 2, d = 0.3) => { const u = (t - t0) / d; if (u > 0 && u < n) p.head.look[0] += 0.4 * Math.sin(TAU * u) * Math.sin(Math.PI * u / n); };

// ═══════════════ A bodrumu sahnesi ═══════════════
function sahne(K, t, S, id) {
  const { T, tl } = S, s = t - S.cd0, say = s >= 0, bul = id === 'buldum';
  bodrum(K, t); canta(K, CANTA); alet(K);
  const h = kisi(HK, HX, { expr: IF.sinsi }), n = kisi(NC, NX, { expr: IF.rahat, armL: { sh: 20, el: -16 }, armR: { sh: 22, el: -20 } });
  const hh = H.eklem(HK, h, 'head'), nh = H.eklem(NC, n, 'head'), dh = H.eklem(DF, kisi(DF, DX), 'head'), KAB = [540, 1120], hO = {}, nO = {};
  h.head.look = bak(hh, nh); n.head.look = bak(nh, hh);
  let L = asili(), nTut = null, hTut = null, klips = null, prob = null, pense = 0, etiket = 0, yer = 0, hPar = 0, nSay = null, nGos = 0, nPar = 0;

  if (id === 'kanca' || id === 'iki') {   // Necmi Bey dokuz ucu tek elde kaldırır (kare 0'da el yolda), sonra bırakır
    const u = ease.state(seg(t, -0.45, 0.8)) * (1 - ease.state(seg(t, S.p1 + 0.12, 0.55))), G = [578, lerp(1180, 1104, u)], rot = 0.13 * H.sars(t, T('c0:2') - 0.02, 0.75, 2.6);
    L = demet(G, u, rot * u); if (u > 0.04) { nO.L = [[G[0] + 4, G[1]], clamp01(u * 3), 'A']; nTut = 'L'; }
    if (id === 'kanca') {
      const ac = pIn(t, T('c0:2') - 0.2, S.p1 + 0.5, 0.3); n.expr = mixE(IF.dikkat, IF.kas, W(t, 0.25, 0.3)); n.lean = -3 * u; n.head.look = t < T('c0:2') - 0.15 ? bak(nh, G) : [-0.62, 0.02]; n.head.tilt = -5 * ac;
      nO.R = [[NX + 186, 1236 - 14 * ac], ac, 'B'];
    } else {
      n.expr = IF.merak; n.head.look = bak(nh, hh);
      const g = pIn(t, S.p1 + 0.5, S.p2 + 1, 0.4); h.expr = IF.emin; h.head.look = t < T('h1:2') ? bak(hh, nh) : bak(hh, KAB); hO.R = [[HX + 150, 1196 - 10 * Math.sin((t - S.p1) * 4)], g, 'A'];
    }
  }
  if (id === 'iki2') {   // Hikmet Bey bir ucu çıplak elle kaldırıp gösterir, bırakır: tıpatıp aynı, elektrik yok
    const a = T('h2'), b = T('h2:6') + 0.12, p = iz([[0, [KX(0), UC]], [a + 0.34, [KX(0) - 34, 1170], 0.45], [T('h2:3') - 0.1, [KX(0) - 28, 1180], 0.4], [b, [KX(0), UC], 0.4]], t), tut = pIn(t, a + 0.02, b + 0.2, 0.3, 0.25);
    const k = L[0], kk = clamp01((KX(0) - p[0]) / 24); k.u = p; k.m = [p[0] - 20 * kk, p[1] - 120 + 18 * kk]; k.c = [KX(0) - 10 * kk, lerp(950, p[1] - 190, kk)];
    hO.R = [[k.m[0] - 4, k.m[1]], tut, 'A']; if (tut > 0.6) hTut = 'R';
    h.expr = IF.emin; h.head.look = t < T('h2:3') ? bak(hh, p) : bak(hh, nh); H.onayla(h, t, T('h2:6'), 1, 0.4);
    n.expr = IF.merak; n.head.look = bak(nh, p); n.head.tilt = 4 * W(t, T('h2:3'), 0.4);
  }
  if (id === 'nec' || id === 'alet') {   // klips bir uçta; prob iki ayrı uca değer; lamba sönük kalır
    const k8 = [KX(8), UC + BAKIR - 6], d6 = [KX(6) + 25, UC - 37], d4 = [KX(4) + 25, UC - 37], yer0 = [PROB_YER[0] + 12, PROB_YER[1] - 18];
    const el = iz([[0, [k8[0] + 16, k8[1] - 8]], [T('c1:1') - 0.1, yer0, 0.4], [T('c1:4') - 0.42, d6, 0.4], [T('c1:8') - 0.4, d4, 0.4], [T('c1:13') + 0.25, yer0, 0.45], [T('c1:13') + 0.95, [NX - 96, 1290], 0.4]], t);
    klips = k8; const tutuyor = t >= T('c1:1') + 0.28 && t < T('c1:13') + 0.68; prob = tutuyor ? [el[0] - 12, el[1] + 18] : null;
    nO.L = [el, 1, 'A']; if (tutuyor) nTut = 'L';
    n.head.look = t < T('c1:11') - 0.1 ? bak(nh, [el[0], el[1] + 40]) : t < T('c1:13') + 0.5 ? bak(nh, LAMBA) : [-0.1, 0.02];
    n.expr = t < T('c1:13') ? IF.dikkat : mixE(IF.dikkat, IF.uzgun, 0.5); hayir(n, t, T('c1:16') - 0.1, 2, 0.32); H.omuzSilk(n, t, T('c1:17') + 0.1, 0.5);
  }
  if (id === 'nec2') {   // pense (bağlar, ayırır), boş etiketler; "yalnız bulunduğum binada": yeri gösterir
    klips = [KX(8), UC + BAKIR - 6];
    pense = pIn(t, T('c2') + 0.1, T('c2:5') - 0.1, 0.35, 0.3); etiket = pIn(t, T('c2:5') - 0.2, T('c2:6') + 0.1, 0.35, 0.3); yer = pIn(t, T('c2:8') - 0.25, S.p8 + 1, 0.35);
    nO.R = [[NX + 132, 1236], pense, 'B']; nO.L = yer > 0.01 ? [[NX - 132, 1290 + 16 * H.nabiz(t, T('c2:9'), 0.4) + 16 * H.nabiz(t, T('c2:10'), 0.4)], yer, 'A'] : [[NX - 122, 1216], Math.max(etiket, 0.001), 'B'];
    n.head.look = t < T('c2:5') - 0.2 ? bak(nh, [NX + 132, 1230]) : t < T('c2:6') ? bak(nh, [NX - 122, 1210]) : t < T('c2:8') - 0.2 ? [-0.1, 0.02] : [-0.2, 0.45]; n.expr = IF.emin; if (t >= T('c2:6') && t < T('c2:8')) hayir(n, t, T('c2:6'), 1, 0.4);
  }
  if (id === 'nec3') {   // "Mesai bitmek üzere": duvardaki saate bakar, parmağıyla gösterir; "Bir kere": tek parmak; "o kadarı yeter": eliyle geçiştirir; "Dokuzunu da": başparmağı göğsünde
    klips = [KX(8), UC + BAKIR - 6];
    const yk = pIn(t, T('c3') + 0.02, T('c3:3') - 0.26, 0.3, 0.28), tp = pIn(t, T('c3:3') - 0.14, T('c3:7') - 0.3, 0.28, 0.26);
    const a = pIn(t, T('c3:7') - 0.02, T('c3:10') - 0.15, 0.3, 0.3), b = W(t, T('c3:10') - 0.12, 0.35); const tw = 1 - W(t, T('c3') - 0.22, 0.26), tu = clamp01((t - S.p9) / Math.max(0.2, T('c3') - 0.22 - S.p9));   // tartar: gözü uçlarda gezer, sonra karar
    n.expr = mixE(mixE(IF.emin, IF.gulus, 0.35 * b), IF.dusun, tw); n.head.look = tw > 0.5 ? [-0.75 + 0.3 * ease.state(tu), 0.32] : yk > 0.5 ? [0.12, -0.5] : [-0.5, 0.02]; n.head.tilt = -4 * a + 3 * b + 5 * tw - 5 * yk - 3 * tp; n.lean = -2 * b;
    nGos = yk; nPar = tp;
    nO.R = yk > 0.01 ? [[NX + 172, 1022], yk, 'A'] : tp > 0.01 ? [[NX + 142, 1108 - 10 * H.nabiz(t, T('c3:4'), 0.4)], tp, 'A'] : [[NX + 178, 1222 + 22 * Math.sin((t - T('c3:7')) * 9) * a], a, 'B'];
    nO.L = [[NX - 40, 1232], b, 'B']; H.onayla(n, t, T('c3:12') + 0.1, 1, 0.42);
  }
  if (id === 'soru' && !say) {   // Hikmet Bey: "tek" (bir parmak), sonra kabloları gösterir
    klips = [KX(8), UC + BAKIR - 6];
    hPar = pIn(t, S.p10 + 0.02, T('q1:2') - 0.12, 0.3, 0.3); const g = pIn(t, T('q1:2') - 0.2, S.cd0 + 0.3, 0.35, 0.4);
    h.expr = mixE(IF.kas, IF.sinsi, W(t, T('q1:3'), 0.4)); h.head.look = t < T('q1:2') - 0.1 ? bak(hh, nh) : t < T('q1:5') - 0.2 ? bak(hh, KAB) : bak(hh, nh); h.head.tilt = 4 * W(t, T('q1:5') - 0.2, 0.3);
    hO.R = [kar([HX + 150, 1040], [HX + 150, 1196], clamp01(g * 1.2)), Math.max(hPar, g), 'A'];
    n.expr = mixE(IF.emin, IF.dusun, W(t, T('q1:3'), 0.5)); n.head.look = t < T('q1:3') ? bak(nh, hh) : bak(nh, KAB); n.head.tilt = 5 * W(t, T('q1:4') + 0.3, 0.4);
  }
  if (say && !bul) {   // sayaç: Necmi Bey sözünün arkasında, planını kurar (c3 ile çelişmesin): uçları havadan sayar, merdivene (karşıya) bakar, başıyla onaylar. Kabloya dokunmaz; parmak hiçbir uçta durmaz.
    klips = [KX(8), UC + BAKIR - 6];
    const sy = pIn(s, 1.1, 4.3, 0.4, 0.4), git = pIn(s, 4.9, 6.5, 0.4, 0.4), hx = lerp(KX(8) + 10, KX(0), ease.state(seg(s, 1.5, 2.5)));
    nSay = sy > 0.6 ? [hx, UC + 30] : null;
    n.head.look = iz([[0, bak(nh, KAB)], [S.cd0 + 4.8, [0.8, -0.05], 0.4], [S.cd0 + 6.6, bak(nh, LAMBA), 0.4], [S.cd0 + 8.0, bak(nh, KAB), 0.4], [S.cd0 + 9.2, [0.3, 0.02], 0.4]], t);
    if (sy > 0.5) n.head.look = bak(nh, [hx, UC]);
    n.head.tilt = iz([[0, 5], [S.cd0 + 1.2, -3, 0.4], [S.cd0 + 4.8, 4, 0.4], [S.cd0 + 6.6, -4, 0.4], [S.cd0 + 8.0, 3, 0.4], [S.cd0 + 9.2, -3, 0.4]], t);
    n.expr = mixE(mixE(IF.dikkat, IF.emin, W(s, 4.4, 0.5)), IF.sinsi, W(s, 8.2, 0.5)); n.lean = -3 * sy + 5 * git;
    nO.L = [[NX - 96 - 14 * ease.state(seg(s, 1.5, 2.5)), 1302 - 14 * Math.abs(Math.sin(s * 5.6))], sy, 'A']; n.head.look[1] += 0.12 * Math.abs(Math.sin(s * 5.6)) * sy;
    H.onayla(n, t, S.cd0 + 4.3, 1, 0.4); H.onayla(n, t, S.cd0 + 8.3, 2, 0.4);
    if (git > 0.01) n.legR = { ...n.legR, hip: (n.legR?.hip || 0) + 9 * git };
  }
  if (bul) { n.expr = IF.merak; n.head.look = bak(nh, dh); klips = [KX(8), UC + BAKIR - 6]; }

  // ——— çizim: karakterler → kablolar → alet telleri → eller ———
  const hVar = id === 'iki' || id === 'iki2' || id === 'soru';
  let hc, nc;
  if (hVar) { if (hPar > 0.5) h.elYok = 'R'; hc = H.oyna(K, t, tl, HK, h, hO); }
  if (nSay) n.elYok = 'L'; if (nGos > 0.5 || nPar > 0.5) n.elYok = 'R';
  nc = H.oyna(K, t, tl, NC, n, nO);
  // Defne Hanım: sayaçta merdivenden gelir, kablolara bakıp düşünür
  if (say || bul) {
    const y0 = S.cd0 + 0.15, y1 = y0 + (1420 - DX) / 330;
    if (t < y1 && !bul) H.oyna(K, t, null, DF, H.yuru(DF, t, { t0: y0, x0: 1420, x1: DX, hiz: 330, poz: { expr: IF.merak } }));
    else {
      const d = kisi(DF, DX, { expr: IF.merak });
      d.head.look = iz([[0, bak(dh, KAB)], [S.cd0 + 1.55, bak(dh, LAMBA), 0.4], [S.cd0 + 2.6, bak(dh, nh), 0.4], [S.cd0 + 3.9, bak(dh, [540, 1200]), 0.4], [S.cd0 + 5.4, [0.2, -0.4], 0.45], [S.cd0 + 6.9, bak(dh, LAMBA), 0.4], [S.cd0 + 8.3, [-0.2, -0.42], 0.4], [S.cd0 + 9.3, bak(dh, KAB), 0.35]], t);
      d.head.tilt = iz([[0, 0], [S.cd0 + 1.55, 6, 0.4], [S.cd0 + 2.6, -4, 0.4], [S.cd0 + 3.9, 4, 0.5], [S.cd0 + 5.4, -5, 0.4], [S.cd0 + 6.9, 3, 0.4], [S.cd0 + 8.3, -5, 0.4]], t);
      const c2 = pIn(s, 4.6, 8.9, 0.45, 0.4); d.expr = mixE(IF.merak, mixE(IF.dusun, IF.dusun2, pIn(s, 6.8, 8.2, 0.4)), W(s, 2.8, 0.5)); if (c2 > 0.01) d.armR = { sh: lerp(d.armR.sh, 18, c2), el: lerp(d.armR.el, -168, c2) };
      if (bul) { d.expr = IF.gulus; d.head.look = [-0.1, -0.05]; d.head.tilt = 0; d.y -= H.buldumHop(t, S.buldum, 40); }
      H.oyna(K, t, tl, DF, d);
    }
  }
  kabloCiz(K, L);
  if (klips) { tel(K, SOKET[1], [klips[0] + 4, klips[1] - 10], C.koyu, 646); klipsCiz(K, klips); }
  const pr = prob || PROB_YER, pa = prob ? 0.4 : 0; tel(K, SOKET[0], [pr[0] + Math.sin(pa) * 34, pr[1] - Math.cos(pa) * 34], C.kiremit, prob ? pr[0] + 40 : 664); probCiz(K, pr, pa);
  if (nc && nTut) nc.tut(nTut);
  if (hc && hTut) hc.tut(hTut);
  if (hc && hPar > 0.5) hc.isaret('R', [hc.handR[0] + 4, hc.handR[1] - 200]);
  if (nc && pense > 0.5) { penseCiz(K, [nc.handR[0], nc.handR[1] - 8], 0.5 + 0.5 * Math.sin(TAU * (t - T('c2')) / 0.7)); nc.tut('R'); }
  if (nc && etiket > 0.5 && yer < 0.01) { etiketCiz(K, [nc.handL[0], nc.handL[1] - 4], 0.12 * Math.sin(TAU * (t - T('c2:5')) / 1.4)); nc.tut('L'); }
  if (nc && yer > 0.6) nc.isaret('L', [NX - 200, FL]);
  if (nc && nSay) nc.isaret('L', nSay);
  if (nc && nGos > 0.5) nc.isaret('R', [SAAT[0] + 6, SAAT[1] + 30]);
  if (nc && nPar > 0.5) nc.isaret('R', [nc.handR[0] + 4, nc.handR[1] - 200]);
}
function sahneKesit(K, t, S, id) {   // küçük Hikmet Bey ve Necmi Bey A bodrumunda; B bodrumu boş
  const { T, tl } = S; kesit(K, t);
  const y = KS.dip - 26, h = H.kisi(HK, { x: 146, y, s: 76, ...H.POZ.dur, expr: IF.emin, head: { tilt: 0, look: [0.6, 0.05] } }), n = H.kisi(NC, { x: 226, y, s: 68, ...H.POZ.dur, expr: IF.merak, head: { tilt: 0, look: [0.6, 0.08] } });
  if (id === 'kesit2') { n.head.look = t < T('h3:5') - 0.1 ? [-0.6, 0.05] : t < T('h3:9') + 0.7 ? [0.7, -0.3] : [-0.5, 0.05]; n.expr = t > T('h3:9') ? IF.emin : IF.merak; H.onayla(n, t, T('h3:10') + 0.2, 1, 0.4); }
  H.oyna(K, t, tl, HK, h); H.oyna(K, t, tl, NC, n);
  if (id === 'kesit2') { yolCiz(K, YOL_GIT, ease.state(seg(t, T('h3:5') - 0.1, 0.8)), C.sari); yolCiz(K, YOL_DON, ease.state(seg(t, T('h3:9') - 0.25, 0.8)), C.krem); }
}

// ═══════════════ Ekran katmanı ═══════════════
function kart(K, s, t, a) {
  const c = K.ctx, u = 0.8 + 0.2 * spring(t - a, 320, 30); let b = 54; c.font = `800 ${b}px Rubik`; const w0 = c.measureText(s).width; if (w0 > 770) b = Math.max(44, Math.floor(b * 770 / w0));
  c.save(); c.translate(505, 335); c.scale(u, u); c.font = `800 ${b}px Rubik`; const w = c.measureText(s).width + 56;
  c.beginPath(); c.roundRect(-w / 2, -48, w, 96, 48); c.fillStyle = C.koyu; c.fill(); K.text(s, 0, b * 0.35, b, C.krem, 800); c.restore();
}
// altyazı parçaları: [metindeki kelime, ses çizelgesindeki kelime]; parça, kelimesinin ölçülmüş anında değişir
const BOLUK = { h1: [[0, 0], [5, 5], [10, 10], [14, 14]], h2: [[0, 0], [3, 3]], c1: [[0, 0], [4, 4], [8, 8], [13, 13]], c2: [[0, 0], [3, 3], [6, 6], [10, 10]], h3: [[0, 0], [2, 2], [7, 7]], c3: [[0, 0], [3, 3], [10, 10]], q1: [[0, 0], [4, 3]], d6: [[0, 0], [3, 3]] };
function altyazi(K, S, t) {
  if (t >= S.cd0 && t < S.buldum - 0.05) return; const Ls = S.tl.lines; let l = null;
  for (let i = Ls.length - 1; i >= 0; i--) { const e = Math.min(Math.max(Ls[i].t1 + 0.3, Ls[i].t0 + 1.25), (Ls[i + 1]?.t0 ?? 1e9) - 0.04, i + 1 < Ls.length && Ls[i + 1].id === 'd3' ? S.cd0 : 1e9); if (t >= Ls[i].t0 - 0.04 && t < e) { l = { ...Ls[i], e }; break; } }
  if (!l) return; const B = BOLUK[l.id] || [[0, 0]], kel = l.text.split(' '); let k = 0; while (k + 1 < B.length && t >= l.words[B[k + 1][1]].t0 - 0.04) k++;
  const a = k ? l.words[B[k][1]].t0 - 0.04 : l.t0 - 0.04, b = B[k + 1] ? l.words[B[k + 1][1]].t0 - 0.04 : l.e, text = kel.slice(B[k][0], B[k + 1]?.[0]).join(' ');
  const c = K.ctx, R = wrap(c, text, 62, 800, 800), u = 0.9 + 0.1 * spring(t - a, 320, 30);
  c.save(); c.translate(505, 1408 - (R.length - 1) * 74); c.scale(u, u); c.globalAlpha = clamp01((b - t) / 0.1); c.font = '800 62px Rubik'; c.textAlign = 'center'; c.lineJoin = 'round';
  R.forEach((r, i) => { c.lineWidth = 20; c.strokeStyle = C.koyu; c.strokeText(r, 0, i * 74); c.fillStyle = RENK[l.who]; c.fillText(r, 0, i * 74); }); c.restore();
}
function sayac(K, t, S) {
  if (t < S.cd0 || t > S.cd) return; const c = K.ctx, dur = S.cd - S.cd0, left = S.cd - t, u = spring(t - S.cd0, 320, 30) * (1 - ease.exit(seg(t, S.cd - 0.25, 0.25))), son = left < 3, r = 44;
  c.save(); c.translate(505, 438); c.scale(u, u); const b = 1 + 0.1 * (1 - ease.enter(clamp01((1 - (left % 1)) / 0.35)));
  c.lineCap = 'butt'; K.circ(-222, 0, r + 6, C.koyu, 0); c.beginPath(); c.arc(-222, 0, r - 5, -Math.PI / 2, -Math.PI / 2 + TAU * left / dur); c.lineWidth = 11; c.strokeStyle = son ? '#FF7A52' : C.sari; c.stroke(); K.text(String(Math.ceil(left)), -222, 18 * b, 50 * b, C.krem, 900);
  c.font = '900 58px Rubik'; c.lineJoin = 'round'; c.lineWidth = 18; c.strokeStyle = C.koyu; c.strokeText('SEN DE DÜŞÜN', -148, 21); K.text('SEN DE DÜŞÜN', -148, 21, 58, C.sari, 900, 'left'); c.restore();
}
function kapanis(K, t, u) {   // takip kartı: aynı bodrum; Necmi Bey el sallar
  const c = K.ctx; c.save(); kam(c, 1.3 + 0.012 * u, 660, 1010); bodrum(K, t); canta(K, CANTA); alet(K);
  const e = ease.enter(seg(u, 0.2, 0.5)), n = kisi(NC, NX, { expr: IF.gulus, head: { tilt: 4 * e, look: [0, 0] }, armR: { sh: lerp(16, 150, e), el: lerp(-30, 14 + 16 * Math.sin(u * 9), e) } });
  H.oyna(K, t, null, NC, n); kabloCiz(K, asili()); klipsCiz(K, [KX(8), UC + BAKIR - 6]); tel(K, SOKET[1], [KX(8) + 4, UC + BAKIR - 16], C.koyu, 646); tel(K, SOKET[0], [PROB_YER[0], PROB_YER[1] - 34], C.kiremit, 664); probCiz(K, PROB_YER, 0); c.restore();
  const a = 0.85 + 0.15 * spring(u + 0.12, 120, 24); c.save(); c.translate(505, 500); c.scale(a, a); c.beginPath(); c.roundRect(-385, -205, 770, 400, 40); c.fillStyle = C.koyu; c.fill(); K.text(K.up('Bilmece Mesaisi'), 0, -128, 44, C.sari, 900); K.text('Her gün', 0, -34, 88, C.krem, 900); K.text('yeni bilmece', 0, 56, 88, C.krem, 900); c.beginPath(); c.roundRect(-150, 92, 300, 78, 39); c.fillStyle = C.kiremit; c.fill(); K.text('Takip et', 0, 148, 50, C.krem, 800); c.restore();
}
export function draw(K, t, ep, tl, S) {
  const c = K.ctx; if (t >= S.son) return kapanis(K, t, t - S.son);
  const [id, t0] = planOf(t, S), q = t - t0; c.save();
  if (id === 'kesit' || id === 'kesit2') { kam(c, ...KAM[id](q)); sahneKesit(K, t, S, id); }
  else if (id === 'depo') { kam(c, ...KAM.depo(q)); depo(K, t); }
  else if (id === 'soru') { const w = ease.state(seg(t, S.cd0 - 0.3, 0.85)), sq = Math.max(0, t - S.cd0); kam(c, 1.28 + 0.006 * Math.min(q, S.cd0 - S.p10) + 0.002 * sq, lerp(540, 818, w), lerp(1095, 1020, w)); sahne(K, t, S, id); }
  else { kam(c, ...KAM[id](q)); sahne(K, t, S, id); }
  c.restore();
  if (t < S.buldum - 0.05) { if (t >= S.cd0) kart(K, 'Dokuz kabloyu nasıl eşleştirecek?', t, S.cd0); else if (t >= S.p8) kart(K, 'Tek gidiş, tek dönüş', t, S.p8); else kart(K, 'Hangi uç hangisinin karşısı?', t, -1); }
  altyazi(K, S, t); sayac(K, t, S);
}
