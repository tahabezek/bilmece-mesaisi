// Bölüm 232 · DOKUZ SANATÇI, DÖRT GECE · v6 (29 Ara 2026, yeni tarz; storyboard: hikayeler/bolum_232_v6.md). Eski sürüm: arsiv/232_eski_2026-12-29/.
// Festival yemek salonu, hazırlık. Tek yuvarlak masa, çevresinde DOKUZ sandalye, masada dokuz tabak. Sanatçılar henüz gelmedi ("geliyor"):
// kurallar boş sandalyelerle oynanır. Film Necmi Bey'in sorusuyla kapanır; sayaç aynı salonda sürer.
// GÖSTERME: numara, isim, herhangi bir gecenin oturma düzeni, plan çizimi, bağlantı çizgisi (dokuzgen, yıldız), yer değiştiren ya da dönen düzen,
//   çevrede sırayla dolaşan el/bakış. Defne Hanım'ın panosu boştur. Sayaç rakamsızdır. Örnek komşuluk yalnız iki kez gösterilir (h2, c1); sandalyeler yerinden oynamaz
//   (istisna: Necmi Bey'in dokuzuncu sandalyeyi yerine itmesi ve sayaçta aynı sandalyeyi düzeltmesi).
// GÖRSEL MANTIK: her karede 9 sandalye, 9 tabak; sandalyeler eşit aralıklı (40°), yuvarlak masada herkesin iki komşusu var. c1'de oturanın sağı ve solu
//   masaya dönük oturan kişiye göredir (uzak sıradaki sandalye izleyiciye bakar: sağı ekranın solu).
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import { kisi, IF, mixE, pIn, W, bak, kar, TAU } from './parca.js';
import { captionAt, wrap } from './sahne.js';
const { lerp, seg, ease, clamp01, INK, spring, iz } = H;
const HK = 'hikmet', DF = 'defne', NC = 'necmi';
for (const k of [HK, DF, NC]) H.CARDS[k].yeni = true;   // yeni karakter çizimi (kadro2.js)

// Üç ana renk: çam yeşili duvar · turkuaz sandalye ve tabak · kum zemin. Krem yalnız örtü, porselen ve yazı.
const C = { duvar: '#1D4A3C', duvarK: '#18402F', bant: '#12332A', kum: '#E2BE88', hali: '#CFA76C', golge: '#B48E57', mavi: '#4FA8B8', maviK: '#3A8797', ortu: '#F8EBCB', ortuK: '#E0CDA2', krem: '#FFF4DA', corba: '#D9843A', alev: '#F2A63C', koyu: '#0E241C', ahsap: '#8A5A3A' };
const RENK = { defne: '#FFC4AA', necmi: '#E6EDB4', hikmet: '#FFD67A' };
const kam = (c, z, x, y) => { c.translate(540, 960); c.scale(z, z); c.translate(-x, -y); };

// ——— ölçüler: zemin düzlemi (X, Y) ekrana KP ile basılır; yükseklik ekranda yukarı ———
const KP = 0.6, GC = [540, 1424], RX = 440, TH = 110, TR = 300, SH = 95, BH = 165, SW = 64, SD = 54, TC = [GC[0], GC[1] - TH];
const yer = (X, Y, h = 0) => [GC[0] + X, GC[1] + Y * KP - h];
const koltuk = (i, kay = 0) => { const a = (270 + 40 * i) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return { i, c, s, X: (RX + kay) * c, Y: (RX + kay) * s }; };
const nk = (q, ur, ut, h) => yer(q.X + ur * q.c - ut * q.s, q.Y + ur * q.s + ut * q.c, h);
// sırtlığın üst kenarı: ekranda soldaki ve sağdaki köşe, orta
function sirt(i, kay = 0) { const q = koltuk(i, kay), a = nk(q, SD, -SW, SH + BH), b = nk(q, SD, SW, SH + BH), [sol, sag] = a[0] < b[0] ? [a, b] : [b, a]; return { sol, sag, ust: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] }; }
function sandalye(K, i, kay = 0) {
  const q = koltuk(i, kay), P = (ur, ut, h) => nk(q, ur, ut, h), g = P(4, 0, 0);
  K.ell(g[0], g[1] + 4, 88, 50, C.golge, 0);
  for (const [ur, ut] of [[-SD + 9, -SW + 9], [-SD + 9, SW - 9], [SD - 5, -SW + 9], [SD - 5, SW - 9]]) { const a = P(ur, ut, SH - 6), b = P(ur, ut, 0); K.line(a[0], a[1], b[0], b[1], 13, INK); }
  const oturak = () => K.poly([P(-SD, -SW, SH), P(-SD, SW, SH), P(SD, SW, SH), P(SD, -SW, SH)], C.mavi, 6);
  const arka = () => K.poly([P(SD, -SW, SH - 4), P(SD, SW, SH - 4), P(SD, SW, SH + BH), P(SD, -SW, SH + BH)], C.maviK, 6);
  if (q.s < 0) { arka(); oturak(); } else { oturak(); arka(); }
}
function mum(K, x, y, t, i) {
  const c = K.ctx, f = 30 + 4 * Math.sin(t * 13 + i * 1.7) + 2 * Math.sin(t * 7.3 + i), sw = 3 * Math.sin(t * 9.1 + i * 2.3);
  K.ell(x, y, 22, 8, C.maviK, 5); K.rect(x - 8, y - 62, 16, 62, C.krem, 5, 4);
  c.beginPath(); c.moveTo(x - 9, y - 68); c.quadraticCurveTo(x - 10 + sw, y - 68 - f * 0.6, x + sw, y - 68 - f); c.quadraticCurveTo(x + 10 + sw, y - 68 - f * 0.6, x + 9, y - 68); c.quadraticCurveTo(x, y - 60, x - 9, y - 68); c.closePath(); K.fs(C.alev, 4);
}
function masa(K, t) {
  const c = K.ctx, ry = TR * KP;
  K.ell(GC[0], GC[1] + 6, TR * 0.86, ry * 0.86, C.golge, 0); K.rect(TC[0] - 34, TC[1], 68, TH, C.ahsap, 6, 6);
  c.beginPath(); c.moveTo(TC[0] - TR, TC[1]); c.lineTo(TC[0] - TR, TC[1] + 56); c.ellipse(TC[0], TC[1] + 56, TR, ry, 0, Math.PI, 0, true); c.lineTo(TC[0] + TR, TC[1]); c.closePath(); K.fs(C.ortuK, 6);
  K.ell(TC[0], TC[1], TR, ry, C.ortu, 6);
  const tab = i => { const q = koltuk(i), p = [TC[0] + TR * 0.6 * q.c, TC[1] + ry * 0.6 * q.s]; K.ell(p[0], p[1], 46, 19, C.mavi, 5); K.ell(p[0], p[1], 29, 11, C.krem, 0); };
  for (const i of [0, 1, 8, 2, 7]) tab(i);
  // çorba kâsesi (c2'nin "yemekleri"); buhar döngüsü
  K.poly([[TC[0] - 74, TC[1] - 44], [TC[0] + 74, TC[1] - 44], [TC[0] + 44, TC[1] + 8], [TC[0] - 44, TC[1] + 8]], C.krem, 6); K.ell(TC[0], TC[1] - 44, 74, 24, C.krem, 6); K.ell(TC[0], TC[1] - 43, 58, 16, C.corba, 0);
  H.buhar(K, TC[0], TC[1] - 58, t, { k: 0.8, n: 3, ara: 30, boy: 120, renk: C.krem });
  for (const i of [3, 6, 4, 5]) tab(i);
}
function flamalar(K, t) {   // döngü: duvarda yazısız flama ipi, hafif esinti
  const c = K.ctx, x0 = -260, x1 = 1340, n = 17, yAt = u => 560 + 150 * u * (1 - u) + 4 * Math.sin(t * 1.3 + u * 9);
  c.beginPath(); for (let k = 0; k <= 48; k++) { const u = k / 48; k ? c.lineTo(lerp(x0, x1, u), yAt(u)) : c.moveTo(lerp(x0, x1, u), yAt(u)); } c.lineWidth = 5; c.strokeStyle = INK; c.lineJoin = 'round'; c.stroke();
  for (let k = 0; k < n; k++) { const u = (k + 0.5) / n, x = lerp(x0, x1, u), y = yAt(u), sw = 7 * Math.sin(t * 2.1 + k * 0.9); K.poly([[x - 30, y], [x + 30, y], [x + sw, y + 64]], [C.mavi, C.kum, C.krem][k % 3], 5); }
}
function salon(K, t = 0) {
  const c = K.ctx; c.fillStyle = C.duvar; c.fillRect(-900, -900, 2900, 2000); c.fillStyle = C.duvarK; for (let x = -885; x < 2000; x += 150) c.fillRect(x, -900, 60, 1900);
  K.rect(-900, 985, 2900, 124, C.bant, 6); c.fillStyle = C.kum; c.fillRect(-900, 1106, 2900, 1700); K.line(-900, 1106, 2000, 1106, 6); flamalar(K, t);
  K.ell(GC[0], GC[1] + 24, 660, 400, C.hali, 6);
}
const panoEl = d => { const p = H.elYeri(DF, d, 'L', 'gogus'); return [p[0], p[1] - 42]; };
function pano(K, [x, y]) { K.rect(x - 22, y - 124, 152, 204, C.ahsap, 6, 10); K.rect(x - 8, y - 108, 124, 174, C.krem, 4, 4); K.rect(x + 24, y - 136, 60, 26, C.maviK, 5, 6); }
function kalem(K, [x, y], a) { const c = K.ctx; c.save(); c.translate(x, y); c.rotate(a); K.rect(-6, -7, 92, 14, C.alev, 4, 4); K.poly([[86, -7], [104, 0], [86, 7]], C.krem, 4); c.restore(); }

// ——— zaman ———
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  return { T, tl, ep, cd, cd0, son: T('d6>') + 0.095, buldum: T('d3'), p1: T('h1') - 0.04, p2: T('h2') - 0.04, p3: T('h3') - 0.04, p4: T('h3>') + 0.3, p5: T('c1>') + 0.3, p6: T('c2') - 0.04 };
}
const planOf = (t, S) => t < S.p1 ? ['genis', 0] : t < S.p2 ? ['hik', S.p1] : t < S.p3 ? ['hik2', S.p2] : t < S.p4 ? ['hik3', S.p3] : t < S.p5 ? ['nec', S.p4] : t < S.cd0 ? ['iki', S.p5] : t < S.buldum - 0.05 ? ['sayac', S.cd0] : ['buldum', S.buldum - 0.05];
const KAM = {
  genis: q => [0.95 + 0.006 * q, 540, 1047], hik: q => [1.25 + 0.005 * q, 292, 807], hik2: q => [1.4 + 0.006 * q, 338, 840], hik3: q => [1.6 + 0.012 * q, 38, 796],
  nec: q => [1.3 + 0.005 * q, 762, 820], def: q => [1.6 + 0.03 * q, 548, 811], iki: q => [1.35 + 0.004 * q, 762, 831], sayac: q => [1 + 0.003 * q, 540, 857], buldum: q => [1.38 + 0.004 * q, 762, 831],
};
const XK = { hikmet: 222, defne: 540, necmi: 858 }, YK = { hikmet: 1210, defne: 1140, necmi: 1210 };
const konusan = (tl, t) => { for (const l of tl.lines) if (t >= l.t0 - 0.1 && t < l.t1 + 0.25) return l.who; return null; };
const hayir = (p, t, t0, n = 2, d = 0.3) => { const u = (t - t0) / d; if (u > 0 && u < n) p.head.look = [p.head.look[0] + 0.4 * Math.sin(TAU * u) * Math.sin(Math.PI * u / n), p.head.look[1]]; };
const el = ([x, y], dx = 0, dy = 4) => [x + dx, y + dy];

// ——— sahne ———
function sahne(K, t, S, id) {
  const { T, tl } = S, s = t - S.cd0, say = id === 'sayac', bul = id === 'buldum';
  salon(K, t);
  // dokuzuncu sandalye: açılışta yerine itilir (kare 0'da yolda); sayaçta Necmi Bey bir kez düzeltir
  let kay1 = 0;
  if (id === 'genis') kay1 = 190 * (1 - ease.state(seg(t, -0.35, 0.75)));
  if (say) kay1 = 18 * pIn(s, 1.1, 2.3, 0.35);
  const k1 = koltuk(1, kay1), kx = kay1 * k1.c, ky = kay1 * k1.s * KP;
  const h = kisi(HK, XK.hikmet, { y: YK.hikmet, expr: IF.rahat }), d = kisi(DF, XK.defne, { y: YK.defne, expr: IF.tebessum }), n = kisi(NC, XK.necmi + kx, { y: YK.necmi + ky, expr: IF.rahat });
  const hh = H.eklem(HK, h, 'head'), dh = H.eklem(DF, d, 'head'), nh = H.eklem(NC, n, 'head'), BAS = { hikmet: hh, defne: dh, necmi: nh };
  const a8 = sirt(8), a0 = sirt(0), a1 = sirt(1, kay1), a2 = sirt(2);
  const kon = konusan(tl, t);
  for (const [k, p, b] of [[HK, h, hh], [DF, d, dh], [NC, n, nh]]) p.head.look = kon && kon !== k ? bak(b, BAS[kon]) : [0, 0.02];
  // varsayılan eller: Hikmet Bey ve Necmi Bey önlerindeki sandalyenin sırtlığında, Defne Hanım'da boş pano ve kalem
  const hEl = { L: el(a8.sol, 14), R: el(a8.sag, -12) }, nEl = { L: el(a1.sol, 12), R: el(a1.sag, -14) };
  const hO = { L: [hEl.L, 1, 'A'], R: [hEl.R, 1, 'A'] }, nO = { L: [nEl.L, 1, 'A'], R: [nEl.R, 1, 'A'] };
  const pn = panoEl(d), r0 = [d.x + 34, dh[1] + 212], dO = { L: [pn, 1, 'A'], R: [r0, 1, 'A'] };
  let hPar = 0, hIsr = null, nIsL = null, nIsR = null, kalemA = -0.9, hTutR = 1, hTutL = 1, hParS = 'R', nTutL = 1, nTutR = 1;
  const hYuk = H.elYeri(HK, h, 'R', 'yukari');

  if (id === 'genis') {   // Necmi Bey sandalyeyi yerine iter; "tek masa!"da sol eli masayı gösterir
    const u = ease.state(seg(t, -0.35, 0.75)), g = pIn(t, T('c0:2') - 0.18, S.p1 + 1, 0.3);
    n.lean = -5 * (1 - u); n.expr = mixE(IF.dikkat, IF.gulus, W(t, 0.5, 0.35)); n.head.look = iz([[0, [-0.3, 0.5]], [0.5, [-0.2, 0.05], 0.3], [T('c0:2') - 0.2, bak(nh, TC), 0.3], [T('c0:3') + 0.25, [-0.15, 0.02], 0.3]], t);
    nO.L = [kar(nEl.L, [n.x - 205, 925 - 10 * Math.sin((t - T('c0:2')) * 7) * g], g), 1, 'B']; nTutL = 1 - g;
    h.head.look = bak(hh, a1.ust); h.expr = mixE(IF.merak, IF.rahat, W(t, 0.7, 0.4)); d.head.look = bak(dh, [a1.ust[0], a1.ust[1] - 200 * W(t, 0.6, 0.4)]); d.expr = IF.tebessum;
  }
  if (id === 'hik') {   // "dokuz sanatçı": avuç masaya; "Dört gece": el başın yanında, dört parmak; "hep aynı yuvarlak masada": avuç masanın üstünde döner
    const a = pIn(t, T('h1:1') - 0.2, T('h1:4') - 0.15, 0.3, 0.25), dg = pIn(t, T('h1:4') - 0.15, T('h1:7'), 0.25, 0.3), m = pIn(t, T('h1:9') - 0.1, S.p2 + 1, 0.3), w = (t - T('h1:11')) * 5;
    let p = hEl.R; if (a > 0.01) p = kar(hEl.R, [h.x + 165, 975], a);  if (m > 0.01) p = kar(hEl.R, [h.x + 158 + 24 * Math.cos(w), 968 + 10 * Math.sin(w)], m);
    hO.R = [p, 1, 'B']; hTutR = 1 - Math.max(a, m); hO.L = [kar(hEl.L, H.elYeri(HK, h, 'L', 'yukari'), dg), 1, 'B']; hTutL = 1 - dg; if (dg > 0.6) { hPar = 4; hParS = 'L'; }
    h.head.look = a > 0.3 || m > 0.3 ? bak(hh, TC) : [0.12, 0.02]; h.expr = IF.rahat; h.lean = 2 * (a + m);
    d.expr = mixE(IF.dikkat, IF.kas, pIn(t, T('h1:4') + 0.2, T('h1:8'), 0.3)); if (m > 0.3) d.head.look = [0, 0.5];
  }
  if (id === 'hik2') {   // "her biri": sandalyeye vurur; "öbür sekizinin her biriyle": el masanın üstünden geçer; "tam bir kez": tek parmak; "yan yana": yandaki sandalyeyi gösterir
    const vur = H.nabiz(t, T('h2:2') + 0.02, 0.4), sw = pIn(t, T('h2:4') - 0.15, T('h2:8') - 0.22, 0.3, 0.22), su = ease.state(seg(t, T('h2:4'), T('h2:8') - T('h2:4') - 0.2));
    const bir = pIn(t, T('h2:8') - 0.22, T('h2:11') - 0.22, 0.25, 0.25), yy = pIn(t, T('h2:11') - 0.22, S.p3 + 1, 0.3);
    hO.L = [[hEl.L[0], hEl.L[1] - 26 * vur], 1, 'A'];
    let p = hEl.R; if (sw > 0.01) p = kar(hEl.R, [h.x + 105 + 80 * su, 975 - 12 * Math.sin(Math.PI * su)], sw); if (bir > 0.01) p = kar(hEl.R, hYuk, bir); if (yy > 0.01) p = kar(hEl.R, [a0.sol[0] - 34, a0.sol[1] + 78], yy);
    hO.R = [p, 1, 'B']; hTutR = 1 - Math.max(sw, bir, yy); if (bir > 0.6) hPar = 1; if (yy > 0.6) hIsr = [a0.sol[0] + 30, a0.sol[1] + 96];
    h.head.look = sw > 0.3 ? bak(hh, [TC[0] - 120 + 240 * su, TC[1]]) : yy > 0.3 ? bak(hh, [a0.sol[0], a0.sol[1] + 90]) : bir > 0.3 ? [0.1, 0.02] : bak(hh, a8.ust); H.onayla(h, t, T('h2:14'), 1, 0.4);
    d.expr = mixE(IF.dikkat, IF.kas, W(t, T('h2:5'), 0.35)); if (sw > 0.3 && yy < 0.4) d.head.look = [-0.35, 0.45]; if (yy > 0.4) d.head.look = iz([[0, bak(dh, hh)], [T('h2:11') - 0.1, [0, 0.55], 0.3], [T('h2:13') + 0.1, bak(dh, hh), 0.3]], t);
  }
  if (id === 'hik3') {   // "ikili": iki parmak; "yan yana gelmesin": tek parmak sallanır, baş iki yana
    const g = pIn(t, T('h3:1') - 0.2, T('h3:5') - 0.05, 0.28), w = W(t, T('h3:5') - 0.05, 0.3), sal = Math.sin((t - T('h3:5')) * TAU * 1.7) * 22 * w;
    const yl = H.elYeri(HK, h, 'L', 'yukari'); hO.L = [kar(hEl.L, [yl[0] + sal, yl[1] + 10 * w], Math.max(g, w)), 1, 'B']; hTutL = 1 - Math.max(g, w); hPar = w > 0.6 ? 1 : g > 0.6 ? 2 : 0; hParS = 'L';
    h.head.look = [0.05, 0.02]; h.expr = mixE(IF.rahat, IF.dikkat, Math.max(g, w)); if (w > 0.01) hayir(h, t, T('h3:5'), 3, 0.34);
  }
  if (id === 'nec') {   // "Bu masa yuvarlak": el masanın üstünde bir tur; "herkesin": iki el sandalyede; "sağında": oturanın sağındaki, "solunda": solundaki sandalye
    const yv = pIn(t, T('c1:1') - 0.15, T('c1:3') - 0.2, 0.3, 0.25), w = (t - T('c1:1')) * 6.2, bas = H.nabiz(t, T('c1:3') + 0.04, 0.4);
    const sg = pIn(t, T('c1:5') - 0.22, T('c1:7') - 0.25, 0.28, 0.25), sl = pIn(t, T('c1:7') - 0.22, T('c1:9') - 0.05, 0.28, 0.3);
    let pL = nEl.L; if (yv > 0.01) pL = kar(nEl.L, [n.x - 205 + 42 * Math.cos(w), 955 + 17 * Math.sin(w)], yv); if (sg > 0.01) pL = kar(nEl.L, [n.x - 168, 905], sg);
    nO.L = [pL, 1, 'B']; nTutL = 1 - Math.max(yv, sg); if (sg > 0.6) nIsL = [a0.sag[0] - 8, a0.sag[1] + 8];
    nO.R = [kar(nEl.R, [n.x + 128, 1012], sl), 1, 'B']; nTutR = 1 - sl; if (sl > 0.6) nIsR = [a2.ust[0], a2.ust[1] + 6];
    const bk = 1 - W(t, T('c1') - 0.18, 0.3); n.lean = 3 * bas; n.expr = mixE(mixE(IF.merak, IF.emin, W(t, T('c1:8'), 0.3)), IF.kas, bk); n.head.tilt = -6 * bk;
    n.head.look = iz([[0, bak(nh, dh)], [T('c1') - 0.15, [-0.1, 0.02], 0.25], [T('c1:1') - 0.1, bak(nh, TC), 0.3], [T('c1:3') - 0.1, [0, 0.4], 0.25], [T('c1:5') - 0.18, bak(nh, a0.sag), 0.25], [T('c1:7') - 0.18, bak(nh, a2.ust), 0.28], [T('c1:8') + 0.05, [-0.12, 0.02], 0.3]], t); H.onayla(n, t, T('c1:9'), 1, 0.4);
    d.expr = mixE(IF.dikkat, IF.kas, bk); d.head.tilt = 5 * bk; d.head.look = iz([[0, bak(dh, nh)], [T('c1:5') - 0.05, [0.1, 0.55], 0.3], [T('c1:7'), bak(dh, a2.ust), 0.3], [T('c1:8') + 0.1, bak(dh, nh), 0.3]], t);
  }
  if (id === 'iki' && t < S.p6) {   // "Oturma planı benden.": panoya bakar, kameraya döner, baş sallar
    d.expr = mixE(IF.dusun, IF.emin, W(t, T('d1') - 0.1, 0.3)); d.head.look = iz([[0, [-0.35, 0.45]], [S.p5 + 0.22, [0.5, 0.55], 0.25], [S.p5 + 0.5, [-0.45, 0.55], 0.3], [T('d1') - 0.12, [-0.35, 0.45], 0.2], [T('d1:2') - 0.1, [0, 0.02], 0.3]], t); d.head.tilt = 4 * pIn(t, S.p5 + 0.1, T('d1') - 0.1, 0.25); n.head.look = bak(nh, dh); h.head.look = bak(hh, dh); H.onayla(d, t, T('d1:2') + 0.05, 1, 0.4);
  }
  if (id === 'iki' && t >= S.p6) {   // "tadarım": kâseye bakar, eli karnında · arada sandalyeleri sayar gibi yapar · "nasıl"da avucu Defne Hanım'a açılır
    const pe = H.eklem(NC, n, 'pelvis'), c2s = T('c2>'), kr = pIn(t, T('c2:2') - 0.12, c2s + 0.08, 0.3, 0.25), cnt = pIn(t, c2s + 0.08, T('q1') + 0.12, 0.25, 0.3), cu = seg(t, c2s + 0.15, T('q1') - c2s - 0.1), g = pIn(t, T('q1:4') - 0.25, S.cd0 + 1, 0.3);
    let p = kar(nEl.L, [n.x - 6 + 9 * Math.sin((t - T('c2:3')) * TAU * 1.6) * W(t, T('c2:3'), 0.2), pe[1] - 86], kr);
    p = kar(p, [n.x - 150, 922 - 16 * Math.abs(Math.sin(cu * Math.PI * 3))], cnt); p = kar(p, [n.x - 176, 905 - 8 * Math.sin((t - T('q1:4')) * 5) * g], g);
    nO.L = [p, 1, 'B']; nTutL = 1 - Math.max(kr, cnt, g); if (cnt > 0.6) nIsL = [lerp(800, 430, cu), 1320];
    n.head.look = iz([[0, [-0.1, 0.02]], [T('c2:2') - 0.12, bak(nh, [TC[0], TC[1] - 60]), 0.3], [T('c2:3'), [-0.1, 0.02], 0.3], [c2s + 0.05, [0.25, 0.5], 0.22], [c2s + 0.3, [-0.55, 0.5], 0.38], [T('q1:1'), bak(nh, dh), 0.35]], t);
    n.expr = mixE(mixE(mixE(IF.rahat, IF.sinsi, W(t, T('c2:2'), 0.3)), IF.dikkat, W(t, c2s + 0.05, 0.25)), IF.merak, W(t, T('q1:4'), 0.3)); n.head.tilt = -5 * g; n.lean = -2 * g;
    d.head.look = iz([[0, bak(dh, nh)], [c2s + 0.15, [0.3, 0.5], 0.3], [T('q1:1'), [-0.35, 0.45], 0.4], [T('q1:6') - 0.1, bak(dh, nh), 0.3]], t);
    d.expr = mixE(mixE(IF.tebessum, IF.kas, W(t, T('c2:2') + 0.1, 0.3)), IF.dusun, W(t, T('q1:1'), 0.4));
  }
  if (say) {   // 10 sn: Defne Hanım düşünür (pano boş kalır), Necmi Bey sandalyeyi düzeltir ve kâseye bakar, Hikmet Bey sorar gibi el açar
    const c0 = S.cd0, cen = W(s, 0.6, 0.4) * (1 - W(s, 3.0, 0.35)) + W(s, 5.2, 0.4) * (1 - W(s, 8.7, 0.35)), yaz = pIn(s, 3.3, 4.7, 0.35);
    d.expr = mixE(mixE(IF.dusun, IF.dusun2, pIn(s, 2.2, 5.2, 0.4)), IF.dikkat, W(s, 8.8, 0.4));
    d.head.look = iz([[0, [-0.35, 0.45]], [c0 + 0.7, [0.15, -0.45], 0.4], [c0 + 2.3, [0, 0.5], 0.45], [c0 + 3.3, [-0.35, 0.45], 0.35], [c0 + 5.0, [0.3, -0.4], 0.4], [c0 + 6.6, [-0.1, 0.5], 0.45], [c0 + 8.0, [-0.3, -0.35], 0.4], [c0 + 9.0, [0, 0.02], 0.35]], t);
    d.head.tilt = iz([[0, 0], [c0 + 0.7, 5, 0.5], [c0 + 2.3, -4, 0.5], [c0 + 5.0, 6, 0.5], [c0 + 6.6, -5, 0.5], [c0 + 9.0, 0, 0.4]], t); if (yaz > 0.5) hayir(d, t, c0 + 4.0, 2, 0.32);
    
    dO.R = [kar(kar(r0, [dh[0] + 58, dh[1] + 120], cen), [pn[0] + 96, pn[1] - 30 + 5 * Math.sin(s * 9)], yaz), 1, 'A']; kalemA = lerp(lerp(-0.9, -2.2, cen), -2.6, yaz);
    n.expr = mixE(IF.dusun, IF.merak, pIn(s, 3.6, 6.2, 0.4)); n.lean = -3 * pIn(s, 1.1, 2.3, 0.35);
    n.head.look = iz([[0, bak(nh, dh)], [c0 + 0.9, [-0.25, 0.5], 0.35], [c0 + 2.6, bak(nh, dh), 0.4], [c0 + 3.8, bak(nh, [TC[0], TC[1] - 60]), 0.4], [c0 + 6.3, bak(nh, dh), 0.4], [c0 + 7.9, [0.3, -0.3], 0.4], [c0 + 9.1, bak(nh, dh), 0.35]], t);
    const omz = pIn(s, 7.8, 9.0, 0.3); if (omz > 0.01) { nO.L = [kar(nEl.L, [n.x - 150, 950], omz), 1, 'B']; nO.R = [kar(nEl.R, [n.x + 150, 955], omz), 1, 'B']; nTutL = nTutR = 1 - omz; n.head.tilt = 6 * omz; }
    const ac = pIn(s, 4.4, 6.4, 0.35); hO.R = [kar(hEl.R, [h.x + 178, 930 - 8 * Math.sin(s * 5) * ac], ac), 1, 'B']; hTutR = 1 - ac;
    h.expr = mixE(IF.dusun2, IF.merak, ac); h.head.tilt = 4 * ac;
    h.head.look = iz([[0, bak(hh, nh)], [c0 + 0.5, bak(hh, dh), 0.4], [c0 + 2.4, bak(hh, TC), 0.45], [c0 + 4.3, bak(hh, dh), 0.4], [c0 + 6.9, [-0.2, -0.35], 0.45], [c0 + 8.4, bak(hh, dh), 0.4]], t); H.onayla(h, t, c0 + 9.0, 1, 0.45);
  }
  if (bul) { d.expr = IF.gulus; d.head.look = [0, -0.02]; d.y -= H.buldumHop(t, S.buldum, 40); kalemA = -1.3; for (const [p, b] of [[h, hh], [n, nh]]) { p.head.look = bak(b, dh); p.expr = IF.merak; } }

  // ——— çizim: kadro → uzak sandalyeler → sırtlıktaki eller, pano → masa → yan ve yakın sandalyeler ———
  if (hPar || hIsr) h.elYok = hIsr ? 'R' : hParS; if (nIsL || nIsR) n.elYok = (nIsL ? 'L' : '') + (nIsR ? 'R' : '');
  const hc = H.oyna(K, t, tl, HK, h, hO), dc = H.oyna(K, t, tl, DF, d, dO), nc = H.oyna(K, t, tl, NC, n, nO);
  pano(K, dc.handL); dc.tut('L'); kalem(K, dc.handR, kalemA); dc.tut('R');
  sandalye(K, 0); sandalye(K, 8); sandalye(K, 1, kay1);
  if (hTutL > 0.5) hc.tut('L'); if (hTutR > 0.5) hc.tut('R'); if (nTutL > 0.5) nc.tut('L'); if (nTutR > 0.5) nc.tut('R');
  if (hPar) hc.parmak(hParS, hPar, { yon: -Math.PI / 2, toplam: hPar }); if (hIsr) hc.isaret('R', hIsr);
  if (nIsL) nc.isaret('L', nIsL); if (nIsR) nc.isaret('R', nIsR);
  masa(K, t);
  for (const i of [7, 2, 6, 3, 5, 4]) sandalye(K, i);
}

// ——— ekran katmanı ———
function kart(K, L, t, a) {   // üst satır: bir ya da iki satır, ≥ 44 px
  const c = K.ctx, u = 0.8 + 0.2 * spring(t - a, 320, 30), iki = L.length > 1; let b = iki ? 50 : 54, w0 = 0;
  c.font = `800 ${b}px Rubik`; for (const s of L) w0 = Math.max(w0, c.measureText(s).width); if (w0 > 760) { b = Math.max(44, Math.floor(b * 760 / w0)); c.font = `800 ${b}px Rubik`; w0 = 0; for (const s of L) w0 = Math.max(w0, c.measureText(s).width); }
  const w = w0 + 64, hh = iki ? 160 : 96, y = iki ? 366 : 335;
  c.save(); c.translate(505, y); c.scale(u, u); c.beginPath(); c.roundRect(-w / 2, -hh / 2, w, hh, 48); c.fillStyle = C.koyu; c.fill();
  if (iki) { K.text(L[0], 0, -14, b, C.krem, 800); K.text(L[1], 0, 48, b, C.krem, 800); } else K.text(L[0], 0, b * 0.35, b, C.krem, 800); c.restore();
}
const ON = { c0: -0.03 }, BOLUK = { c0: [0, 2], h1: [0, 4, 9, 12], h2: [0, 4, 8], c1: [0, 3], q1: [0, 4], d6: [0, 4] };   // altyazı parçaları: kelimenin anında değişir
function parca(q, t) {
  const BOL = BOLUK[q.line.id]; if (!BOL) return q; const w = q.line.words, kel = q.line.text.split(' '), on = ON[q.line.id] ?? 0.04; let k = 0; while (k + 1 < BOL.length && t >= w[BOL[k + 1]].t0 - on) k++;
  const a = k ? w[BOL[k]].t0 - on : q.line.t0 - 0.04, b = BOL[k + 1] ? w[BOL[k + 1]].t0 - on : q.line.t1 + 0.3; return { ...q, text: kel.slice(BOL[k], BOL[k + 1]).join(' '), age: t - a, left: b - t };
}
function altyazi(K, S, t) {
  let q = captionAt(S.tl, t); if (!q || (t >= S.cd0 && t < S.buldum - 0.05)) return; q = parca(q, t); const c = K.ctx, L = wrap(c, q.text, 62, 800, 800), u = 0.9 + 0.1 * spring(q.age, 320, 30);
  c.save(); c.translate(505, 1408 - (L.length - 1) * 74); c.scale(u, u); c.globalAlpha = clamp01(q.left / 0.1); c.font = '800 62px Rubik'; c.textAlign = 'center'; c.lineJoin = 'round';
  L.forEach((r, i) => { c.lineWidth = 20; c.strokeStyle = C.koyu; c.strokeText(r, 0, i * 74); c.fillStyle = RENK[q.line.who]; c.fillText(r, 0, i * 74); }); c.restore();
}
function sayac(K, t, S) {   // rakamsız: halka boşalır, ortadaki nokta saniyede bir atar
  if (t < S.cd0 || t > S.cd) return; const c = K.ctx, dur = S.cd - S.cd0, left = S.cd - t, u = spring(t - S.cd0, 320, 30) * (1 - ease.exit(seg(t, S.cd - 0.25, 0.25))), son = left < 3, r = 44;
  c.save(); c.translate(505, 512); c.scale(u, u); const b = 1 + 0.35 * (1 - ease.enter(clamp01((1 - (left % 1)) / 0.35)));
  c.lineCap = 'butt'; K.circ(-222, 0, r + 6, C.koyu, 0); c.beginPath(); c.arc(-222, 0, r - 5, -Math.PI / 2, -Math.PI / 2 + TAU * left / dur); c.lineWidth = 11; c.strokeStyle = son ? '#FF7A52' : C.alev; c.stroke(); K.circ(-222, 0, 11 * b, son ? '#FF7A52' : C.krem, 0);
  c.font = '900 58px Rubik'; c.lineJoin = 'round'; c.lineWidth = 18; c.strokeStyle = C.koyu; c.strokeText('SEN DE DÜŞÜN', -148, 21); K.text('SEN DE DÜŞÜN', -148, 21, 58, C.alev, 900, 'left'); c.restore();
}
function kapanis(K, t, u) {   // takip kartı: aynı salon; Necmi Bey el sallar
  const c = K.ctx; c.save(); kam(c, 1 + 0.008 * u, 540, 717); salon(K, t);
  const e = ease.enter(seg(u, 0.2, 0.5)), a8 = sirt(8), a1 = sirt(1);
  const h = kisi(HK, XK.hikmet, { y: YK.hikmet, expr: IF.tebessum, head: { look: [0.1, 0.02] } }), d = kisi(DF, XK.defne, { y: YK.defne, expr: IF.gulus, head: { tilt: -3 * e } }), n = kisi(NC, XK.necmi, { y: YK.necmi, expr: IF.gulus, head: { tilt: 4 * e } });
  const dh = H.eklem(DF, d, 'head'), ny = H.elYeri(NC, n, 'R', 'yukari');
  const hc = H.oyna(K, t, null, HK, h, { L: [el(a8.sol, 14), 1, 'A'], R: [el(a8.sag, -12), 1, 'A'] }), dc = H.oyna(K, t, null, DF, d, { L: [panoEl(d), 1, 'A'], R: [[d.x + 34, dh[1] + 212], 1, 'A'] }); pano(K, dc.handL); dc.tut('L'); kalem(K, dc.handR, -0.9); dc.tut('R');
  const nc = H.oyna(K, t, null, NC, n, { L: [el(a1.sol, 12), 1, 'A'], R: [kar(el(a1.sag, -14), [ny[0] + 16 * Math.sin(u * 9) * e, ny[1]], e), 1, 'B'] });
  sandalye(K, 0); sandalye(K, 8); sandalye(K, 1); hc.tut('L'); hc.tut('R'); nc.tut('L'); if (e < 0.5) nc.tut('R');
  masa(K, t); for (const i of [7, 2, 6, 3, 5, 4]) sandalye(K, i); c.restore();
  const a = 0.85 + 0.15 * spring(u + 0.12, 120, 24); c.save(); c.translate(505, 500); c.scale(a, a); c.beginPath(); c.roundRect(-385, -205, 770, 400, 40); c.fillStyle = C.koyu; c.fill(); K.text(K.up('Bilmece Mesaisi'), 0, -128, 44, C.alev, 900); K.text('Her gün', 0, -34, 88, C.krem, 900); K.text('yeni bilmece', 0, 56, 88, C.krem, 900); c.beginPath(); c.roundRect(-150, 92, 300, 78, 39); c.fillStyle = C.maviK; c.fill(); K.text('Takip et', 0, 148, 50, C.krem, 800); c.restore();
}
export function draw(K, t, ep, tl, S) {
  const c = K.ctx; if (t >= S.son) return kapanis(K, t, t - S.son);
  const [id, t0] = planOf(t, S); c.save(); kam(c, ...KAM[id](t - t0)); sahne(K, t, S, id); c.restore();
  if (t >= S.cd0) { if (t < S.cd) kart(K, ['Dokuz sanatçı dört gece', 'nasıl oturtulmalı?'], t, S.cd0); } else if (t >= S.p2) kart(K, ['Herkes herkesle bir kez yan yana'], t, S.p2); else kart(K, ['Dokuz kişi, dört gece, tek masa'], t, -1);
  altyazi(K, S, t); sayac(K, t, S);
}
