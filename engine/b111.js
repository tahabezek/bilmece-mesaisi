// Bölüm 111 · HAFTADA BİR GÜN · v6, yeni tarz (29 Ara 2026; storyboard: hikayeler/bolum_111_v6.md). Eski sürüm: arsiv/111_eski_2026-12-29/.
// Necmi Bey'in torunu Elif haftanın altı günü yalan, bir günü doğru söyler; üç gün üst üste gelir, her gün bir söz söyler.
// GÖSTERİLMEZ: takvim, saat, gün adı yazan hiçbir nesne. Gün adları yalnız Elif'in sözlerinde (altyazıda) geçer.
// GÖRSEL MANTIK: üç söz üç ayrı ve art arda günde söylenir. Her gün Elif aynı kapıdan girer, kıyafeti aynı, oyuncağı başka
// (balon, fırıldak, atlama ipi); arada boş girişte pencereden gece geçer. Elif üç günde de AYNI duruş, ifade ve baş hareketiyle
// konuşur: hangi gün doğru söylediği oyunundan anlaşılmaz. Necmi Bey'in ilk repliği şakacı bir parmak sallamadır, şüphe değil.
// Sadelik: düz renk, tek kontur; geçiş, parlama, gölge bandı yok. Her kare t'nin saf fonksiyonudur; Math.random yok.
import * as H from './hikaye.js';
import { kisi, IF, mixE, pIn, W, bak, bas, TAU } from './parca.js';
import { talkAt, captionAt, wrap } from './sahne.js';
const { lerp, seg, ease, clamp01, INK, LW, spring, mixHex } = H;

for (const k of ['hikmet', 'defne', 'necmi']) H.CARDS[k].yeni = true;   // yeni karakter çizimi (kadro2.js)

// ——— Elif (yan karakter; eski karttan aynen) ———
// Karakter kartı (dondurulmuş): 7 yaşında; baş = 1 U, boy ≈ 2,3 U (yetişkinler ≈ 2,9 U), ölçek 168; iri gözler; koyu kestane saç,
// iki yanda kırmızı kurdeleli örgü; mercan elbise, beyaz çorap, kiremit ayakkabı. Siluet: büyük baş + iki örgü + kısa boy.
const EL = 'b111_elif', E_BOY = 168;
if (!H.CARDS[EL]) {
  const d = H.CARDS.defne;
  H.CARDS[EL] = {
    ...d, key: EL, name: 'Elif', role: "Necmi Bey'in torunu (yan karakter)", seed: 1111,
    head: { w: 0.94, h: 1.0, ear: 0.11 }, neck: 0.03,
    torso: { ...d.torso, len: 0.6, shoulder: 0.5, hip: 0.54, depth: 0.36, belly: 0.04, color: '#E3707A', shade: '#C85A64' },
    arm: { ...d.arm, upper: 0.29, lower: 0.27, w: 0.13, color: '#E3707A', shade: '#C85A64', hand: 0.11 },
    leg: { ...d.leg, upper: 0.29, lower: 0.27, w: 0.15, color: '#F4F1EA', shade: '#DCD6CA' },
    shoe: { ...d.shoe, color: '#B5482A', len: 0.24, h: 0.1 },
    skin: '#F2CBA6', skinShade: '#DAB08A', hair: '#5E3422',
    eyes: { gap: 0.36, w: 0.25, h: 0.31, y: 0.08 },
    features: ['skirt', 'hairMessy'],
  };
  H.BOY[EL] = E_BOY;
}
function orgu(K, p) {   // iki örgü; yandan görünüşte yalnız arkadaki
  const c = H.eklem(EL, p, 'head'), { ctx } = K, s = p.s, yan = p.view === 'side', f = yan ? p.facing : 1;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate((p.head.tilt || 0) * Math.PI / 180 * (yan ? f : 1));
  for (const sx of yan ? [-f] : [-1, 1]) {
    const bx = sx * (yan ? 0.5 : 0.6) * s, by = 0.05 * s;
    ctx.save(); ctx.translate(bx, by); ctx.rotate(sx * 0.35);
    K.ell(sx * 0.12 * s, 0.28 * s, 0.13 * s, 0.26 * s, '#5E3422', LW * 0.8);
    K.line(sx * 0.06 * s, 0.14 * s, sx * 0.16 * s, 0.2 * s, 3, '#3E2216'); K.line(sx * 0.07 * s, 0.3 * s, sx * 0.17 * s, 0.36 * s, 3, '#3E2216');
    ctx.restore();
    const r = [bx + sx * 0.02 * s, by + 0.02 * s];
    K.poly([[r[0], r[1]], [r[0] - 0.12 * s, r[1] - 0.08 * s], [r[0] - 0.12 * s, r[1] + 0.08 * s]], '#D23B3B', LW * 0.6);
    K.poly([[r[0], r[1]], [r[0] + 0.12 * s, r[1] - 0.08 * s], [r[0] + 0.12 * s, r[1] + 0.08 * s]], '#D23B3B', LW * 0.6);
    K.circ(r[0], r[1], 0.035 * s, '#B12E2E', LW * 0.5);
  }
  ctx.restore();
}
const F = (brow, browTilt, eye, pupil, curve, w) => ({ brow, browTilt, eye, pupil, curve, open: 0, w });
const SEVIMLI = F(0.06, -0.12, 1.1, 0.9, 0.34, 0.9), YARAMAZ = F(0.02, 0.14, 0.9, 1, 0.46, 0.95), GULUS = F(0.05, -0.1, 0.95, 1, 0.66, 1.12);

// ——— Mekân: ofis girişi. Üç ana renk: krem duvar, adaçayı lambri, kiremit zemin (kapı koyu petrol) ———
const C = { duvar: '#EFE0BE', lambri: '#8FB3A0', lambriK: '#6E9482', zemin: '#C9764E', zeminK: '#A85C3A', kapi: '#2F5D62', kapiK: '#234A4E', pervaz: '#FBF4E2', dis: '#B9C9B4', koyu: '#1F2421', sari: '#F2C230', krem: '#FFF6E4' };
const X = { elif: 565, necmi: 750, hikmet: 1105, defne: 1262 }, XD = { elif: 565, necmi: 755, hikmet: 975, defne: 1140 };   // XD: dörtlü planın sıkı dizilişi
const KAPI = { x: 10, y: 650, w: 280, h: 850 }, PEN = { x: 590, y: 690, w: 310, h: 380 };
// Kadraj: z yakınlık, x dünya merkezi, fy zemin çizgisinin (dünya y 1500) ekrandaki yeri. Altyazılı planlarda fy = FY: altyazı ayakların altındaki zemine düşer
const FY = 1272, kam = (c, z, x, fy = FY) => { c.translate(540, 960); c.scale(z, z); c.translate(-x, -(1500 - (fy - 960) / z)); };
// Gök: u = null gündüz; 0..1 gündüz → akşam → gece → sabah → gündüz (zaman atlaması)
const GOK = [[0, '#9ED4E8'], [0.24, '#F2A65A'], [0.42, '#1F3F4F'], [0.68, '#1F3F4F'], [0.86, '#F4C9A0'], [1, '#9ED4E8']];
function gokRenk(u) { if (u == null) return GOK[0][1]; let i = 0; while (i < GOK.length - 2 && u > GOK[i + 1][0]) i++; return mixHex(GOK[i][1], GOK[i + 1][1], clamp01((u - GOK[i][0]) / (GOK[i + 1][0] - GOK[i][0]))); }
const geceMik = u => u == null ? 0 : clamp01((u - 0.2) / 0.22) * (1 - clamp01((u - 0.68) / 0.2));
function pencere(K, t, u) {
  const c = K.ctx, { x, y, w, h } = PEN, g = geceMik(u), gun = [x + w * 0.68, y + h * 0.3];
  K.rect(x - 18, y - 18, w + 36, h + 36, C.pervaz, LW, 4);
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = gokRenk(u); c.fillRect(x, y, w, h);
  const gp = u == null ? gun : u < 0.3 ? [lerp(gun[0], x + w * 1.1, u / 0.3), lerp(gun[1], y + h * 1.05, u / 0.3)] : u > 0.7 ? [lerp(x - w * 0.1, gun[0], (u - 0.7) / 0.3), lerp(y + h * 1.05, gun[1], (u - 0.7) / 0.3)] : null;
  if (gp) K.circ(gp[0], gp[1], 34, '#F6C445', 0);
  if (u != null && u > 0.3 && u < 0.72) { const m = (u - 0.3) / 0.42; K.circ(lerp(x + w * 0.1, x + w * 0.9, m), y + h * 0.75 - h * 0.55 * 4 * m * (1 - m), 26, '#F3F1DC', 0); }
  const bx = x - 90 + (t * 16) % (w + 180), by = y + 92, br = mixHex('#FFFFFF', '#3A5C6B', g);   // döngü: bulut
  for (const [dx, dy, r] of [[0, 0, 30], [36, -14, 34], [74, 0, 28]]) K.circ(bx + dx, by + dy, r, br, 0);
  c.fillStyle = mixHex('#7FA391', '#16303A', g); c.beginPath(); c.moveTo(x, y + h);
  for (const [px, py] of [[0, 0.72], [0.16, 0.72], [0.16, 0.6], [0.3, 0.5], [0.44, 0.6], [0.44, 0.78], [0.62, 0.78], [0.62, 0.66], [0.8, 0.66], [0.8, 0.56], [1, 0.56], [1, 1]]) c.lineTo(x + w * px, y + h * py);
  c.closePath(); c.fill(); c.restore();
  K.rect(x, y, w, h, null, LW); K.rect(x + w / 2 - 8, y, 16, h, C.pervaz, LW * 0.7); K.rect(x - 34, y + h + 14, w + 68, 26, C.pervaz, LW, 5);
}
function kapi(K, ac) {   // ac 0..1: kanat menteşeden (solda) içeri açılır
  const { x, y, w, h } = KAPI, kw = w * (1 - 0.78 * ac);
  K.rect(x - 20, y - 20, w + 40, h + 20, C.pervaz, LW, 4); K.rect(x, y, w, h, C.dis, LW);
  if (ac > 0.02) K.rect(x, y + h - 16, w, 16, C.lambriK, 0);
  K.rect(x, y, kw, h, C.kapi, LW); for (const [py, ph] of [[60, 330], [450, 330]]) K.rect(x + kw * 0.14, y + py, kw * 0.72, ph, C.kapiK, LW * 0.6, 4);
  K.circ(x + kw - Math.max(10, 30 * (1 - ac)), y + 430, 13, C.sari, LW * 0.7);
}
function mekan(K, t, { u = null, ac = 0 } = {}) {
  const c = K.ctx; c.fillStyle = C.duvar; c.fillRect(-1200, -900, 4200, 2500);
  K.rect(-1200, 1180, 4200, 320, C.lambri, LW); K.rect(-1200, 1160, 4200, 26, C.lambriK, LW);
  c.fillStyle = C.zemin; c.fillRect(-1200, 1500, 4200, 1400); K.rect(-1200, 1484, 4200, 22, C.lambriK, LW);
  K.poly([[400, 1516], [1500, 1516], [1560, 1790], [340, 1790]], C.zeminK, LW);   // halı (düz renk)
  kapi(K, ac); K.poly([[20, 1520], [300, 1520], [330, 1580], [-10, 1580]], C.lambriK, LW);   // paspas
  pencere(K, t, u);
  K.poly([[1570, 1420], [1670, 1420], [1655, 1510], [1585, 1510]], C.zeminK, LW); for (const [dx, a] of [[-44, -0.5], [0, 0], [44, 0.5]]) K.ell(1620 + dx, 1330, 26, 92, C.lambriK, LW * 0.8, a);
}

// ——— Oyuncaklar (hiçbiri günü ele vermez) ———
function balon(K, el, t, dx = 78, L = 205) {   // döngü: hafif salınır
  const c = K.ctx, b = [el[0] + dx + 9 * Math.sin(TAU * t / 2.6), el[1] - L];
  c.beginPath(); c.moveTo(el[0], el[1]); c.quadraticCurveTo(el[0] + dx * 0.25, el[1] - L * 0.55, b[0], b[1] + 66); c.lineWidth = 4; c.strokeStyle = INK; c.stroke();
  K.poly([[b[0] - 9, b[1] + 70], [b[0] + 9, b[1] + 70], [b[0], b[1] + 58]], '#D9A21C', LW * 0.6); K.ell(b[0], b[1], 52, 64, C.sari, LW * 0.8);
}
function firildak(K, el, t, hiz = 1, dx = 6) {   // döngü: döner; dx: sapın yatıklığı (yüzü örtmesin)
  const u = [el[0] + dx, el[1] - 112]; K.line(el[0], el[1] + 12, u[0], u[1], 11, INK); K.line(el[0], el[1] + 12, u[0], u[1], 5, '#9C6A3C');
  const a0 = TAU * t * hiz / 0.9, R = [C.kapi, C.sari, '#D9603F', C.lambri];
  for (let i = 0; i < 4; i++) { const a = a0 + i * TAU / 4; K.poly([u, [u[0] + Math.cos(a) * 58, u[1] + Math.sin(a) * 58], [u[0] + Math.cos(a + 0.75) * 42, u[1] + Math.sin(a + 0.75) * 42]], R[i], LW * 0.6); }
  K.circ(u[0], u[1], 8, C.krem, LW * 0.5);
}
function ip(K, el, t) {   // atlama ipi: bir sap elde, ip sarkar, öbür sap ucunda sallanır (döngü)
  const c = K.ctx, s = 14 * Math.sin(TAU * t / 1.4), a = [el[0], el[1] + 26], b = [el[0] - 30 + s, el[1] + 150];
  c.beginPath(); c.moveTo(...a); c.bezierCurveTo(a[0] - 70, a[1] + 60, b[0] + 60, b[1] - 90, ...b); c.lineWidth = 10; c.strokeStyle = INK; c.stroke(); c.lineWidth = 5; c.strokeStyle = '#D9A441'; c.stroke();
  K.rect(a[0] - 10, a[1] - 52, 20, 58, C.kapi, LW * 0.6, 7); c.save(); c.translate(...b); c.rotate(-s * 0.012); K.rect(-10, -4, 20, 58, C.kapi, LW * 0.6, 7); c.restore();
}
function ipBoyun(K, p) {   // ip boyunda: uçları göğüste
  const c = K.ctx, n = H.eklem(EL, p, 'neck'), s = p.s, yan = p.view === 'side', f = yan ? p.facing : 1;
  for (const m of yan ? [f] : [-1, 1]) { const a = [n[0] + m * (yan ? 0.08 : 0.17) * s, n[1] + 0.03 * s], b = [a[0] + m * 0.05 * s, a[1] + 0.42 * s];
    c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(a[0] + m * 0.08 * s, a[1] + 0.2 * s, ...b); c.lineWidth = 9; c.strokeStyle = INK; c.stroke(); c.lineWidth = 4; c.strokeStyle = '#D9A441'; c.stroke();
    K.rect(b[0] - 8, b[1] - 4, 16, 44, C.kapi, LW * 0.6, 6); }
}
// Elif'i tek oyuncağıyla çizer. Yandan: yakın elde; önden: ekranın solundaki elde (sağında büyükler durur)
function elifCiz(K, t, p, oy, bdx = -30, bL = 205) {
  const yan = p.view === 'side', f = yan ? p.facing : 1, sd = yan ? 'R' : 'L', m = yan ? f : -1;
  if (oy) { const g = H.elYeri(EL, p, sd, 'gogus'); H.reach(EL, p, sd, [g[0] + m * (oy === 'firildak' ? 46 : 14), g[1] + (oy === 'balon' ? 16 : oy === 'ip' ? -80 : 26)], 1, 'A'); }
  const r = H.oyna(K, t, null, EL, p), el = sd === 'R' ? r.handR : r.handL; orgu(K, p);
  if (oy === 'balon') balon(K, el, t, yan ? -f * 150 : bdx, yan ? 170 : bL); if (oy === 'firildak') firildak(K, el, t, 1, m * 52); if (oy === 'ip') ip(K, el, t);
  if (oy) r.tut(sd); return r;
}
// Elif üç oyuncağıyla: fırıldak sağ elde, balon sol elde, ip boyunda
function elifUc(K, t, p) {
  const yan = p.view === 'side', f = yan ? p.facing : 1, gR = H.elYeri(EL, p, 'R', 'gogus'), gL = H.elYeri(EL, p, 'L', 'gogus');
  H.reach(EL, p, 'R', [gR[0] + f * (yan ? 20 : 46), gR[1] + 26], 1, 'A'); H.reach(EL, p, 'L', yan ? [gL[0] - f * 70, gL[1] + 10] : [gL[0] - 16, gL[1] + 12], 1, 'A');
  const r = H.oyna(K, t, null, EL, p); orgu(K, p); ipBoyun(K, p);
  balon(K, r.handL, t, yan ? -f * 24 : -10, yan ? 215 : 335); firildak(K, r.handR, t, 1.5, f * (yan ? 20 : 62)); r.tut('R'); if (!yan) r.tut('L'); return r;
}

// ——— Zaman ———
// Çocuk seslendirilmez (YAYIN_KURALLARI § 4): Elif her gün yanındaki büyüğe sessizce söyler (ağzı kısa süre oynar, ses yok),
// o büyük "Elif diyor ki: …" diye aktarır. Aktarım üç günde de aynı oyunla yapılır.
const GUN = [{ id: 'e1', kim: 'necmi', oy: 'balon', kart: '1. gün' }, { id: 'e2', kim: 'hikmet', oy: 'firildak', kart: '2. gün' }, { id: 'e3', kim: 'defne', oy: 'ip', kart: '3. gün' }];
const AX = 750;   // aktaran büyüğün yeri (Elif'in yanı)
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown);
  const kes = [T('c2') - 0.04, T('e1') - 0.85, T('e1>') + 0.4, T('e2') - 0.8, T('e2>') + 0.4, T('e3') - 0.8, T('h1') - 0.1, T('h1>') + 0.08];
  return { T, tl, ep, kes, p2: T('c2') - 0.04, p3: T('e1') - 0.85, g1: T('e1>') + 0.4, p4: T('e2') - 0.8, g2: T('e2>') + 0.4, p5: T('e3') - 0.8, p6: T('h1') - 0.1, p7: T('h1>') + 0.08,
    k2: T('e2') - 1.45, k3: T('e3') - 1.45, cd, cd0: cd - (ep.cdSure || 10), son: T('d6>') + 0.095 };
}

// ——— Planlar ———
function giris(K, t, S) {   // 1 · Elif koşarak girmiş, Necmi Bey parmak sallar
  const c = K.ctx, VAR = 0.9; c.save(); kam(c, 1.5 + 0.012 * t, 520); mekan(K, t, { ac: 1 });
  const ep = t < VAR ? H.yuru(EL, t, { t0: -0.7, x0: 120, x1: X.elif, t1: VAR, s: E_BOY, poz: { expr: SEVIMLI } }) : kisi(EL, X.elif, { expr: SEVIMLI, head: { look: [0.55, -0.3], tilt: 4 } });
  const hb = bas('necmi', X.necmi), l = bak(hb, [ep.x, 1200]), sal = Math.sin(t * 10) * 24;
  const n = kisi('necmi', X.necmi, { lean: -5, expr: mixE(IF.dikkat, IF.tebessum, 0.5), talk: talkAt(S.tl, 'necmi', t), head: { look: l, tilt: -5 } });
  H.reach('necmi', n, 'L', [X.necmi - 170 + sal, 1035], 1, 'B'); n.elYok = 'L'; const r = H.oyna(K, t, null, 'necmi', n); r.isaret('L', [r.handL[0] + sal * 0.4, r.handL[1] - 300]);
  elifCiz(K, t, ep, 'balon'); c.restore();
}
function dortlu(K, t, S) {   // 2 · Necmi Bey ötekilere döner
  const c = K.ctx, q = t - S.p2, T = S.T, X = XD; c.save(); kam(c, 1.2 + 0.004 * q, 877); mekan(K, t, { ac: 1 });
  const yal = W(t, T('c2:3') - 0.1, 0.3), bir = ease.enter(seg(t, T('c2:6') - 0.18, 0.3)), eH = [X.elif, 1190];
  for (const [k, ex] of [['defne', IF.dikkat], ['hikmet', IF.merak]]) {
    const hb = bas(k, X[k]), l0 = bak(hb, bas('necmi', X.necmi)), l1 = bak(hb, eH);
    H.oyna(K, t, null, k, kisi(k, X[k], { expr: mixE(ex, IF.kas, 0.6 * yal), head: { look: [lerp(l0[0], l1[0], yal), lerp(l0[1], l1[1], yal)], tilt: -3 * yal } }));
  }
  const gos = pIn(t, S.p2 + 0.05, T('c2:5') - 0.25, 0.3), n = kisi('necmi', X.necmi, { lean: 3, expr: mixE(IF.dikkat, IF.tebessum, 0.4), talk: talkAt(S.tl, 'necmi', t), head: { look: [0.7, -0.02], tilt: 4 } });
  H.reach('necmi', n, 'L', [X.necmi - 150, 1300], gos, 'B'); H.reach('necmi', n, 'R', [X.necmi + 120, 1010], bir, 'B'); if (bir > 0.5) n.elYok = 'R';
  const r = H.oyna(K, t, null, 'necmi', n); if (bir > 0.5) r.isaret('R', [r.handR[0], r.handR[1] - 300]);
  const kik = pIn(t, T('c2:3'), T('c2:5'), 0.2);
  elifCiz(K, t, kisi(EL, X.elif, { y: 1500 - 9 * kik * Math.abs(Math.sin((t - T('c2:3')) * 9)), expr: mixE(SEVIMLI, YARAMAZ, yal), head: { look: [0.45, -0.25], tilt: 3 } }), 'balon', 20, 300);
  c.restore();
}
// Elif g. günde: (2. ve 3. gün) kapıdan girer, yerine varır; yanındaki büyüğe sessizce söyler (ağız oynar, ses yok), sonra dinler.
// Üç günde de aynı duruş, ifade ve baş hareketi.
function elifPoz(t, S, g) {
  const G = GUN[g], a = S.T(G.id), v0 = a - 1.25, v1 = a - 0.6;
  if (g > 0 && t < v1) return t < v0 ? null : H.yuru(EL, t, { t0: v0, x0: 150, x1: X.elif, t1: v1, s: E_BOY, poz: { expr: SEVIMLI } });
  const fis = pIn(t, a - 0.55, a - 0.1, 0.1), don = W(t, a - 0.1, 0.25);
  const p = kisi(EL, X.elif, { expr: SEVIMLI, talk: fis * (0.25 + 0.75 * Math.abs(Math.sin((t - a) * 16))), head: { look: [lerp(0.6, 0.3, don), lerp(-0.35, -0.18, don)], tilt: 3 } });
  return H.onayla(p, t, S.T(G.id + '>') - 0.1, 1, 0.4);
}
// Aktaran büyük: (2. ve 3. gün) sabah içeriden gelir, Elif'i dinler, sonra öne dönüp aktarır. Üçü de aynı oyunla
function buyuk(K, t, S, g, ex) {
  const G = GUN[g], k = G.kim, a = S.T(G.id), y0 = a - 1.5, y1 = a - 0.95;
  if (g > 0 && t < y1) { if (t >= y0) H.oyna(K, t, null, k, H.yuru(k, t, { t0: y0, x0: 1060, x1: AX, t1: y1 })); return; }
  const don = W(t, a - 0.12, 0.25), l = [-0.5, 0.2];   // dinleme bakışı üç büyükte aynı sayı (boydan bağımsız)
  const sas = 0.75 * pIn(t, S.T(G.id + ':3') + 0.25, S.T(G.id + '>') + 0.6, 0.3), bk = W(t, S.T(G.id + '>') - 0.15, 0.3), w1 = (1 - don) + 0.8 * bk;   // söz sürerken kaş kalkar; bitince Elif'e bir bakar
  const p = kisi(k, AX, { lean: -4 * (1 - don), expr: mixE(DINLE, SASKIN, sas), talk: talkAt(S.tl, k, t), head: { look: [l[0] * w1, l[1] * w1 + 0.02], tilt: -6 * (1 - don) + 5 * sas } });
  H.reach(k, p, 'L', [AX - 150, 1290], pIn(t, a - 0.05, S.T(G.id + ':3') - 0.1, 0.25), 'B'); H.oyna(K, t, null, k, p);
}
const DINLE = { brow: 0.08, browTilt: -0.08, eye: 1, pupil: 1, curve: 0.15, open: 0, w: 0.9 };   // dinleme ve aktarma ifadesi: üç büyükte aynı, nötr
const SASKIN = { brow: 0.17, browTilt: -0.16, eye: 1.14, pupil: 0.85, curve: -0.06, open: 0, w: 0.82 };   // aktarırken: hafif şaşkın/kuşkulu, üç günde aynı ölçü
const FYG = 1200, ZG = [1.85, 1.45, 1.6];   // ikili: zemin çizgisi daha yukarıda (üç satırlık söz de ayakların altına sığar)   // ikili planın yakınlığı: büyüğün boyuna göre (baş kadrajda, ayaklar altyazının üstünde)
function gunCiz(K, t, S, g) { const e = elifPoz(t, S, g); buyuk(K, t, S, g, e ? e.x : 150); if (e) elifCiz(K, t, e, GUN[g].oy); }
function gunIkili(K, t, S, g) {   // 3–5 · Elif ve aktaran büyük, ikili plan
  const c = K.ctx, q = t - [S.p3, S.p4, S.p5][g]; c.save(); kam(c, ZG[g] + 0.01 * q, [618, 603, 640][g], FYG); mekan(K, t, { ac: 1 }); gunCiz(K, t, S, g); c.restore();
}
function gecis(K, t, S, g) {   // boş giriş: gün batar, gece, sabah; büyük gelir, kapı açılır, Elif yeni oyuncağıyla girer
  const c = K.ctx, t0 = g === 1 ? S.g1 : S.g2, a = S.T(GUN[g].id), u = seg(t, t0 + 0.03, 0.65);
  c.save(); kam(c, 1.45 + 0.02 * (t - t0), 552, 1700); mekan(K, t, { u, ac: ease.enter(seg(t, a - 1.4, 0.2)) }); gunCiz(K, t, S, g); H.karart(K, 0.42 * geceMik(u)); c.restore();
}
function hikmetYakin(K, t, S) {   // 6 · Hikmet Bey üç parmağını gösterir
  const c = K.ctx, q = t - S.p6, a = S.T('h1:0'), b = S.T('h1:5'); c.save(); kam(c, 1.55 + 0.01 * q, 1140); mekan(K, t); const X = { hikmet: 1080, defne: 1320 };
  H.oyna(K, t, null, 'defne', H.onayla(kisi('defne', X.defne, { expr: IF.dusun, head: { look: [-0.7, -0.15], tilt: -4 } }), t, S.T('h1:6') - 0.05, 2, 0.34));   // "söz söyledi"de başıyla onaylar
  const e = ease.enter(seg(q, 0, 0.3)) * (1 - ease.state(seg(t, a + 0.75, 0.25))) + ease.enter(seg(t, b - 0.12, 0.3)), h = kisi('hikmet', X.hikmet, { expr: mixE(IF.dikkat, IF.sinsi, 0.4), talk: talkAt(S.tl, 'hikmet', t), head: { look: [-0.4 * W(t, b - 0.2, 0.35), 0.02], tilt: 3 } });
  const y = H.elYeri('hikmet', h, 'L', 'yukari'); H.reach('hikmet', h, 'L', [y[0] + 45, y[1] - 16 * H.nabiz(t, b, 0.4)], e, 'B'); if (e > 0.5) h.elYok = 'L';
  const r = H.oyna(K, t, null, 'hikmet', h); if (e > 0.5) r.parmak('L', 3 * (t < b - 0.3 ? ease.enter(seg(t, a - 0.05, 0.35)) : ease.enter(seg(t, b + 0.02, 0.35))), { toplam: 3 });
  c.restore();
}
const PER = 4, YAR = 90, KX0 = 215, VK = TAU * YAR / PER;   // sayaç koşusu: yarıçap, kadraj dışındaki çıkış noktası, çember hızı (px/sn)
function soru(K, t, S) {   // 7–8 · soru: Necmi Bey tek başına, iki elini açar. Sayaç: kamera genişler, Elif üç oyuncağıyla koşarak girer, çevresinde döner
  const c = K.ctx, q = t - S.p7, w = ease.state(seg(t, S.cd0 - 0.05, 0.8)), s = Math.max(0, t - S.cd0 - 0.1), T = S.T;
  c.save(); kam(c, Math.exp(lerp(Math.log(1.95 + 0.012 * Math.min(q, S.cd0 - S.p7)), Math.log(1.18), w)) + 0.002 * s, lerp(690, 985, w), lerp(FY, 1600, w)); mekan(K, t, { ac: 1 });
  // Elif'in yolu (kapalı formül): önce ön çizgide düz koşu, Necmi Bey'in önünde çembere girer (konum ve hız sürekli)
  const yol = VK * s + 300 * (1 - Math.exp(-s / 0.7)), L0 = X.necmi - KX0, th = Math.PI / 2 + Math.max(0, yol - L0) / YAR, dep = Math.sin(th), kos = s > 0.02;
  const ex = yol < L0 ? KX0 + yol : X.necmi - YAR * Math.cos(th), ey = 1522 + 30 * dep;
  const eB = [ex, ey - 300], bul = ease.enter(seg(t, T('d3') - 0.05, 0.25));
  // Defne Hanım ve Hikmet Bey düşünür, gözleri Elif'te
  const dW = pIn(t, S.cd0 + 1.4, S.cd0 + 6.2, 0.4), d = kisi('defne', X.defne, { expr: mixE(mixE(IF.dikkat, IF.dusun, w), IF.aydi, bul), talk: talkAt(S.tl, 'defne', t), head: { look: bak(bas('defne', X.defne), eB, 520, 700), tilt: -4 * dW } });
  d.armR = { sh: lerp(lerp(d.armR.sh, 18, dW), 165, bul), el: lerp(lerp(d.armR.el, -168, dW), -10, bul) }; H.oyna(K, t, null, 'defne', d);
  const hW = W(t, S.cd0 + 0.6, 0.4) * (1 - W(t, S.cd0 + 7.4, 0.4)), h = kisi('hikmet', X.hikmet, { expr: mixE(IF.merak, IF.dusun2, hW), head: { look: bak(bas('hikmet', X.hikmet), kos ? eB : bas('necmi', X.necmi), 460, 700), tilt: 4 * hW } });
  h.armR = { sh: lerp(h.armR.sh, 18, hW), el: lerp(h.armR.el, -168, hW) }; H.oyna(K, t, null, 'hikmet', h);
  const q0 = T('q1'), bun = pIn(t, S.p7 + 0.05, q0 - 0.12, 0.2);   // soru öncesi bunalır: gözler kapanır, baş düşer, el alında
  // Necmi Bey: iki el omuz genişliğinin dışında, avuçlar yukarı
  const hb = bas('necmi', X.necmi), l = kos ? bak(hb, eB, 260, 600) : [-0.3 * bun, 0.3 * bun + 0.02];
  const sor = ease.enter(seg(t, q0 - 0.02, 0.35)) * (1 - W(t, S.cd0 + 0.4, 0.4)) + pIn(t, S.cd0 + 8.3, S.cd + 0.5, 0.35), kasi = pIn(t, S.cd0 + 2.2, S.cd0 + 4.9, 0.35);
  const n = kisi('necmi', X.necmi, { lean: 5 * bun, expr: mixE(mixE(mixE(IF.uzgun, IF.kas, 0.45), IF.dusun2, kasi), { ...IF.uzgun, eye: 0.08 }, bun), talk: talkAt(S.tl, 'necmi', t), head: { look: l, tilt: kos ? 5 * l[0] : -4 - 6 * bun, nod: 0.5 * bun } });
  const necmiCiz = () => {
    const vur = 14 * H.nabiz(t, T('q1:3'), 0.4);   // "hangi"de eller bir kez kalkar
    if (bun > 0) H.reach('necmi', n, 'R', [hb[0] + 55, hb[1] - 62], bun, 'B');
    for (const [sd, m] of [['R', 138], ['L', -138]]) H.reach('necmi', n, sd, [X.necmi + m, 1238 - vur], sor, 'B');
    n.armR = { ...n.armR, sh: lerp(n.armR.sh, 18, kasi), el: lerp(n.armR.el, -168, kasi) }; H.omuzSilk(n, t, S.cd0 + 5.6, 1.2); if (sor > 0.5) n.elYok = 'LR';
    const r = H.oyna(K, t, null, 'necmi', n); if (sor > 0.5) for (const [sd, m] of [['R', 1], ['L', -1]]) r.parmak(sd, 4, { yon: -Math.PI / 2 + m * 1.1, ac: 0.3, boy: 0.85 });
  };
  // Elif
  if (kos) { const a = W(s, 0, 0.25), ph = yol / 170 * TAU, b = f => ({ hip: 10 * a + Math.sin(f) * 40 * a, knee: 6 + a * (18 + 52 * Math.max(0, Math.sin(f + 1.9))) });
    const e = H.kisi(EL, { view: 'side', facing: dep >= 0 ? 1 : -1, x: ex, y: ey, s: E_BOY * (1 + 0.05 * dep), lean: 8 * a, bob: 0.07 * a * Math.abs(Math.sin(ph)), legL: b(ph), legR: b(ph + Math.PI), expr: GULUS, head: { tilt: -3 } });
    if (dep < 0) { elifUc(K, t, e); necmiCiz(); } else { necmiCiz(); elifUc(K, t, e); } }
  else necmiCiz();
  c.restore();
}

// ——— Ekran: üst satır, altyazı, sayaç, takip kartı ———
function kart(K, s, t, a, x = 505, b0 = 56) {
  const c = K.ctx, u = 0.8 + 0.2 * spring(t - a, 320, 30); let b = b0, w; do { b -= 2; c.font = `800 ${b}px Rubik`; w = c.measureText(s).width + 56; } while (w > 830 && b > 48);   // yazı 48–54 px
  c.save(); c.translate(x, 335); c.scale(u, u); c.beginPath(); c.roundRect(-w / 2, -48, w, 96, 48); c.fillStyle = C.koyu; c.fill(); K.text(s, 0, b * 0.35, b, C.krem, 800); c.restore();
}
const RENK = { defne: '#FFD3C2', necmi: '#DDE3A8', hikmet: '#FFD67A' }, BOLUK = { c2: [0, 5], e1: [0, 3], e2: [0, 3], e3: [0, 3] };   // "Elif diyor ki:" ayrı, Elif'in cümlesi tek parça
function altyazi(K, S, t) {
  let q = captionAt(S.tl, t); if (!q || t >= S.cd0) return; const c = K.ctx, BOL = BOLUK[q.line.id], kc = S.kes.find(k => k > q.line.t1 - 0.3 && k < q.line.t1 + 0.6);   // altyazı kesmeden sonraki plana sarkmaz
  if (kc && t >= kc) return;
  if (BOL) { const w = q.line.words, kel = q.line.text.split(' '); let k = 0; while (k + 1 < BOL.length && t >= w[BOL[k + 1]].t0 - 0.04) k++;
    const a = k ? w[BOL[k]].t0 - 0.04 : q.line.t0 - 0.04, b = BOL[k + 1] ? w[BOL[k + 1]].t0 - 0.04 : q.line.t1 + 0.3; q = { ...q, text: kel.slice(BOL[k], BOL[k + 1]).join(' '), age: t - a, left: b - t }; }
  let boy = 62, L; do L = wrap(c, q.text, boy, 800, 820); while (L.length > 2 && !/^e/.test(q.line.id) && (boy -= 4) >= 46);   // Elif'in üç sözü hep 62 px (gerekirse üç satır)
  const u = 0.9 + 0.1 * spring(q.age, 320, 30), lh = boy * 1.2;
  c.save(); c.translate(505, 1414 - (L.length - 1) * lh); c.scale(u, u); c.globalAlpha = clamp01(Math.min(q.left, kc ? kc - t : 9) / 0.1); c.font = `800 ${boy}px Rubik`; c.textAlign = 'center'; c.lineJoin = 'round';
  L.forEach((r, i) => { c.lineWidth = 24; c.strokeStyle = C.koyu; c.strokeText(r, 0, i * lh); c.fillStyle = RENK[q.line.who]; c.fillText(r, 0, i * lh); }); c.restore();
}
const SG = 0.78;   // sayaç yazıları kamera açıldıktan sonra gelir (yakın planda yüze binmesin)
function sayac(K, t, S) {
  if (t < S.cd0 + SG || t > S.cd) return; const c = K.ctx, dur = S.cd - S.cd0, left = S.cd - t, u = spring(t - S.cd0 - SG, 320, 30) * (1 - ease.exit(seg(t, S.cd - 0.25, 0.25))), son = left < 3, r = 44;
  c.save(); c.translate(505, 438); c.scale(u, u); const b = 1 + 0.1 * (1 - ease.enter(clamp01((1 - (left % 1)) / 0.35)));
  c.lineCap = 'butt'; K.circ(-222, 0, r + 6, C.koyu, 0); c.beginPath(); c.arc(-222, 0, r - 5, -Math.PI / 2, -Math.PI / 2 + TAU * left / dur); c.lineWidth = 11; c.strokeStyle = son ? '#FF6B4A' : C.sari; c.stroke(); K.text(String(Math.ceil(left)), -222, 18 * b, 50 * b, C.krem, 900);
  c.font = '900 58px Rubik'; c.lineJoin = 'round'; c.lineWidth = 18; c.strokeStyle = C.koyu; c.strokeText('SEN DE DÜŞÜN', -148, 21); K.text('SEN DE DÜŞÜN', -148, 21, 58, C.sari, 900, 'left'); c.restore();
}
function kapanis(K, t, u) {   // takip kartı: aynı giriş, Elif balonuyla el sallar
  const c = K.ctx; c.save(); kam(c, 1.5 + 0.02 * u, 520, 1485); mekan(K, t, { ac: 1 });
  const e = ease.enter(seg(u, 0.2, 0.45)), p = kisi(EL, X.elif, { expr: GULUS, head: { tilt: 4 * Math.sin(u * 2.2), look: [0, -0.1] }, armR: { sh: lerp(16, 150, e), el: lerp(-30, 14 + 16 * Math.sin(u * 9), e) } });
  elifCiz(K, t, p, 'balon'); c.restore();
  const a = 0.85 + 0.15 * spring(u + 0.12, 120, 24); c.save(); c.translate(505, 500); c.scale(a, a); c.beginPath(); c.roundRect(-385, -205, 770, 400, 40); c.fillStyle = C.koyu; c.fill();
  K.text(K.up('Bilmece Mesaisi'), 0, -128, 44, C.sari, 900); K.text('Her gün', 0, -34, 88, C.krem, 900); K.text('yeni bilmece', 0, 56, 88, C.krem, 900);
  c.beginPath(); c.roundRect(-150, 92, 300, 78, 39); c.fillStyle = '#D9603F'; c.fill(); K.text('Takip et', 0, 148, 50, C.krem, 800); c.restore();
}
export function draw(K, t, ep, tl, S) {
  if (t >= S.son) return kapanis(K, t, t - S.son);
  if (t < S.p2) giris(K, t, S); else if (t < S.p3) dortlu(K, t, S); else if (t < S.g1) gunIkili(K, t, S, 0); else if (t < S.p4) gecis(K, t, S, 1); else if (t < S.g2) gunIkili(K, t, S, 1);
  else if (t < S.p5) gecis(K, t, S, 2); else if (t < S.p6) gunIkili(K, t, S, 2); else if (t < S.p7) hikmetYakin(K, t, S); else soru(K, t, S);
  if (t >= S.p3 && t < S.g1) kart(K, GUN[0].kart, t, S.p3, 235, 50); else if (t >= S.k2 && t < S.g2) kart(K, GUN[1].kart, t, S.k2, 235, 50); else if (t >= S.k3 && t < S.p6) kart(K, GUN[2].kart, t, S.k3, 235, 50);
  else if (t >= S.cd0 + SG && t < S.cd) kart(K, 'Elif hangi gün doğru söylüyor?', t, S.cd0 + SG);
  altyazi(K, S, t); sayac(K, t, S);
}
