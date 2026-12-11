// Bölüm 216 · KAYBETMEYİ REDDEDEN ADAM (v4 "hikâye" dili, şartlı oyun bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_216_v5.md).
// Logline: Necmi yirmi zarfa dilediği parayı ya da borcu yazar, dilediği sırayla dizer. Sırayla birer zarf alınacak; yalnız en sağdaki
// ya da en soldaki alınabilir. Hikmet Bey ilk başlar, stratejisini baştan söyleyeceğini ve yine de geride kalmayacağını iddia eder.
// Kurgu: ofis, uzun masa (geniş plan; masa üstü kameraya yatık) + tepeden masa planları (zarflar tek sıra, soldan sağa).
// GÖSTERME (görev):
//  · Zarflar numaralanmaz, birer atlayarak renklenmez/işaretlenmez, iki gruba ayrılmaz; toplam, hesap, ok, vurgu YOK.
//  · Kimse zarf almaz (oyun başlamaz); uçlara yalnız dokunulur. Hikmet Bey zarf saymaz. 21. zarf yalnız q2'de ve sayaçta Defne'nin elinde, boş.
//  · Zarf sayısı masada her karede tam 20; tutarlar TUTAR listesinden, her planda aynı sırada. Mürekkep tek renk (artı da eksi de).
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const HK = 'hikmet', DF = 'defne', NC = 'necmi';

const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  sinsi: { brow: 0.08, browTilt: 0.06, eye: 0.8, pupil: 1, curve: 0.42, open: 0, w: 1.0 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.9, pupil: 1, curve: 0.46, open: 0, w: 1.0 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  emin: { brow: 0.09, browTilt: -0.08, eye: 1.06, pupil: 0.9, curve: 0.34, open: 0, w: 0.95 },
  hayret: { brow: 0.13, browTilt: -0.1, eye: 1.28, pupil: 0.75, curve: 0.04, open: 0, w: 0.7 },
  suphe: { brow: 0.02, browTilt: 0.3, eye: 0.7, pupil: 1, curve: -0.08, open: 0, w: 0.8 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  dusun2: { brow: 0.05, browTilt: 0.25, eye: 0.9, pupil: 1, curve: -0.06, open: 0, w: 0.8 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
};

// ═══════════════════════════ Ölçüler ═══════════════════════════
// Geniş plan (dünya): soldan sağa Defne, Hikmet, Necmi; önde uzun masa, üstü kameraya yatık.
const X = { [DF]: 190, [HK]: 520, [NC]: 790 };
// Tepeden masa planı (dünya ofseti IOX): zarflar tek sıra, soldan sağa. TUTAR sabit listedir; sıra hiçbir planda değişmez.
const IOX = 6000, EW = 168, EH = 272, PITCH = 186, RY = 1000, N = 20;
const TUTAR = [500, -200, 750, 50, -800, 400, -300, -100, 950, 350, 900, -250, -120, 850, 450, 700, -550, -650, 150, 600];
const etiket = v => (v > 0 ? '+' : '−') + Math.abs(v);
const zx = i => IOX + 300 + i * PITCH;
const MT = { x0: zx(0) - EW / 2 - 106, x1: zx(N - 1) + EW / 2 + 106, y0: 700, y1: 1300, s0: 846, s1: 1154 };   // masa ve üstündeki yolluk
const ZO = 1080 / (6 * PITCH), ZI = ZO;                                   // uç planları (5 zarf + masa ucu) · orta plan (tam 6 zarf)
const CY = z => RY - 40 / z;                                              // sıra ekranda y = 1000 (altyazı tepeden planda kartın altında durur)
const CXL = zx(4) + PITCH / 2 - 540 / ZI, CXR = zx(15) - PITCH / 2 + 540 / ZI, CXO = zx(7) - PITCH / 2 + 540 / ZO;
const ORTA = 8;                                                           // Hikmet Bey'in uzandığı ortadaki zarf
const AHSAP = '#8A5A33', AHSAP2 = '#A8743F', AHSAP3 = '#6E4726', YOLLUK = '#2F5F62', YOLLUK2 = '#27504F', HALI = '#8E4636', HALI2 = '#7A3A2D';
// Geniş plan eşlemesi: tepeden plandaki nokta → geniş plandaki masa üstü
const GS = 911 / ((N - 1) * PITCH + EW), GSY = 0.3, GX0 = 34.4, GY0 = 1230;
const gen = ([ix, iy]) => [GX0 + (ix - (zx(0) - EW / 2)) * GS, GY0 + (iy - MT.y0) * GSY];

// ═══════════════════════════ Nesneler ═══════════════════════════
// Zarf (yerel merkez p): v = tutar (null: boş zarf); yaz 0..2 = yazının açılan kısmı (1: sayı bitti, 2: "TL" de bitti)
function zarfCiz(K, p, v, { yaz = 2, rot = 0, k = 1, kx = 1, golge = 1, kapak = 1 } = {}) {
  const { ctx } = K;
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.scale(k * kx, k);
  if (golge) { ctx.save(); ctx.globalAlpha = 0.3; K.rect(-EW / 2 + 8, -EH / 2 + 11, EW, EH, INK, 0, 10); ctx.restore(); }
  K.rect(-EW / 2, -EH / 2, EW, EH, PAL.cream, LW * 0.8, 10);
  if (kapak) { ctx.beginPath(); ctx.moveTo(-EW / 2 + 5, -EH / 2 + 6); ctx.lineTo(0, -EH / 2 + 70); ctx.lineTo(EW / 2 - 5, -EH / 2 + 6); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = '#CDBE9C'; ctx.stroke(); }
  if (v != null && yaz > 0) {
    const satir = (s, y, boy, u) => {
      if (u <= 0) return;
      ctx.save(); if (u < 1) { ctx.beginPath(); ctx.rect(-EW / 2, y - boy, EW * (0.08 + 0.84 * u), boy * 1.4); ctx.clip(); }
      K.text(s, 0, y, boy, INK, 900); ctx.restore();
    };
    satir(etiket(v), 34, 56, clamp01(yaz)); satir('TL', 100, 53, clamp01(yaz - 1));
  }
  ctx.restore();
}
// Tepeden el: omuz kadraj dışında (uzak kenar, yukarıda). kip: 'isaret' (işaret parmağı), 'avuc' (açık avuç), 'kalem' (uç = p)
function elUst(K, who, p, omuz, { kip = 'isaret' } = {}) {
  const c = H.CARDS[who], { ctx } = K;
  let d = H.unit(omuz, p), e = null;
  if (kip === 'kalem') {   // p kalemin ucudur; el uçtan geride, kalem ele çapraz durur
    e = [Math.cos(0.42) * d[0] - Math.sin(0.42) * d[1], Math.sin(0.42) * d[0] + Math.cos(0.42) * d[1]];
    p = [p[0] - e[0] * 66 + d[0] * 40, p[1] - e[1] * 66 + d[1] * 40]; d = H.unit(omuz, p);
  }
  const el = [p[0] - d[0] * 40, p[1] - d[1] * 40], bilek = [p[0] - d[0] * 88, p[1] - d[1] * 88];
  ctx.save(); ctx.lineCap = 'round';
  H.strokeLine(ctx, omuz, bilek, 96, INK); H.strokeLine(ctx, omuz, bilek, 84, c.arm.color);
  ctx.lineCap = 'butt';
  const m0 = [bilek[0] - d[0] * 30, bilek[1] - d[1] * 30], m1 = [bilek[0] + d[0] * 6, bilek[1] + d[1] * 6];
  H.strokeLine(ctx, m0, m1, 98, INK); H.strokeLine(ctx, [m0[0] + d[0] * 5, m0[1] + d[1] * 5], [m1[0] - d[0] * 5, m1[1] - d[1] * 5], 86, who === DF ? '#F3E9D6' : who === HK ? '#F1EDE2' : '#666B4C');
  ctx.lineCap = 'round';
  const parmak = (aci, boy, w = 21) => {
    const q = [Math.cos(aci) * d[0] - Math.sin(aci) * d[1], Math.sin(aci) * d[0] + Math.cos(aci) * d[1]];
    const u = [el[0] + q[0] * 22, el[1] + q[1] * 22], v = [el[0] + q[0] * boy, el[1] + q[1] * boy];
    H.strokeLine(ctx, u, v, w + 9, INK); H.strokeLine(ctx, u, v, w, c.skin);
  };
  if (kip === 'avuc') { for (const a of [-0.5, -0.17, 0.17, 0.5]) parmak(a, 78); parmak(1.25, 56, 20); }
  else if (kip === 'kalem') {
    const uc = [el[0] + e[0] * 66, el[1] + e[1] * 66], arka = [el[0] - e[0] * 96, el[1] - e[1] * 96];
    H.strokeLine(ctx, arka, uc, 20, INK); H.strokeLine(ctx, arka, [uc[0] - e[0] * 22, uc[1] - e[1] * 22], 11, PAL.coral);
    H.strokeLine(ctx, [uc[0] - e[0] * 20, uc[1] - e[1] * 20], [uc[0] - e[0] * 5, uc[1] - e[1] * 5], 9, PAL.cream);
    parmak(0.3, 46, 20);
  } else { parmak(1.2, 50, 20); parmak(0, 86); }
  ctx.translate(el[0], el[1]); ctx.rotate(Math.atan2(d[1], d[0]));
  K.ell(0, 0, 40, 36, c.skin, LW * 0.8);
  ctx.restore();
}
const dokun = (hedef, omuz) => { const d = H.unit(omuz, hedef); return [hedef[0] - d[0] * 46, hedef[1] - d[1] * 46]; };   // işaret parmağının ucu hedefe değsin

// Durak listesi: [[t, [x, y], d?]…]; her durağa kendi anında varılır, yol d sn sürer (varsayılan en çok 0,3 sn)
function yolAt(t, pts) {
  let p = pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    const d = pts[i][2] ?? Math.min(0.3, pts[i][0] - pts[i - 1][0]);
    if (d <= 0) { if (t >= pts[i][0]) p = pts[i][1]; continue; }
    p = kar(p, pts[i][1], ease.state(seg(t, pts[i][0] - d, d)));
  }
  return p;
}

// ═══════════════════════════ Zarfların durumu (tek kaynak: tepeden plan ve geniş plan buradan çizer) ═══════════════════════════
// Yalnız son zarf (20.) değişir: kare 0'da boş ve yamuk durur; Necmi tutarı yazar, sonra hizaya iter. Uçlara dokununca zarf hafifçe bastırılır.
function zarfAt(t, tm, i) {
  let p = [zx(i), RY], rot = 0, yaz = 2, k = 1;
  if (i === N - 1) {
    const u = 1 - W(t, tm.duzelt, 0.32);
    p = [zx(i) + 14 * u, RY + 30 * u]; rot = 0.1 * u;
    yaz = seg(t, tm.yaz, 0.85) + seg(t, tm.yaz + 0.95, 0.35);
    k = 1 - 0.035 * H.nabiz(t, tm.sagTik - 0.02, 0.3);
  }
  if (i === 0) k = 1 - 0.035 * H.nabiz(t, tm.solTik - 0.02, 0.3);
  return { p, rot, yaz, k };
}
const yerel = (z, [lx, ly]) => [z.p[0] + Math.cos(z.rot) * lx - Math.sin(z.rot) * ly, z.p[1] + Math.sin(z.rot) * lx + Math.cos(z.rot) * ly];

// ═══════════════════════════ Tepeden masa planı ═══════════════════════════
function ustPlan(K, t, S, id) {
  const { ctx } = K, { tm } = S;
  // zemin, halı, yakın kenardaki sandalyeler (masanın altına itilmiş)
  K.rect(IOX - 900, -700, 6600, 3800, PAL.floor, 0, 0);
  const r = H.mulberry32(216);
  for (let y = -640; y < 3000; y += 130) { K.line(IOX - 900, y, IOX + 5700, y, 4, PAL.floorDark); for (let j = 0; j < 9; j++) { const x = IOX - 900 + (j + r()) * 730; K.line(x, y, x, y + 130, 4, PAL.floorDark); } }
  K.rect(MT.x0 - 240, MT.y0 - 250, MT.x1 - MT.x0 + 480, 2400, HALI, LW, 18);
  ctx.lineWidth = 10; ctx.strokeStyle = PAL.mustard; ctx.beginPath(); ctx.roundRect(MT.x0 - 200, MT.y0 - 210, MT.x1 - MT.x0 + 400, 2320, 10); ctx.stroke();
  for (let k = 0; k < 4; k++) for (let x = MT.x0 - 120 + (k % 2) * 120; x < MT.x1 + 200; x += 240) { const y = 1560 + k * 150; K.poly([[x, y - 56], [x + 66, y], [x, y + 56], [x - 66, y]], HALI2, 0); }
  for (let j = 0; j < 7; j++) {
    const cx = MT.x0 + 330 + j * 545;
    K.rect(cx - 118, 1215, 236, 215, AHSAP, LW, 20); K.rect(cx - 96, 1236, 192, 150, '#B5482A', LW * 0.6, 14);
    K.rect(cx - 132, 1418, 264, 50, AHSAP2, LW, 20);
  }
  // masa ve yolluk
  ctx.save(); ctx.globalAlpha = 0.28; K.rect(MT.x0 + 14, MT.y0 + 20, MT.x1 - MT.x0, MT.y1 - MT.y0, INK, 0, 22); ctx.restore();
  K.rect(MT.x0, MT.y0, MT.x1 - MT.x0, MT.y1 - MT.y0, AHSAP2, LW, 22);
  ctx.lineWidth = 5; ctx.strokeStyle = '#96683A'; ctx.beginPath(); ctx.roundRect(MT.x0 + 22, MT.y0 + 22, MT.x1 - MT.x0 - 44, MT.y1 - MT.y0 - 44, 10); ctx.stroke();
  K.rect(MT.x0 + 40, MT.s0, MT.x1 - MT.x0 - 80, MT.s1 - MT.s0, YOLLUK, LW * 0.8, 6);
  for (const y of [MT.s0 + 15, MT.s1 - 15]) K.line(MT.x0 + 58, y, MT.x1 - 58, y, 4, PAL.mustard);
  // masadaki eşyalar: çay bardakları (uzak kenar boşluğunda), mürekkep şişesi (sağ uçta, Necmi'nin önünde)
  const cay = (x, y) => { K.circ(x, y, 50, PAL.cream, LW * 0.7); K.circ(x, y, 31, '#B5482A', LW * 0.6); K.circ(x, y, 22, '#8C2F1C', 0); K.circ(x - 7, y - 7, 6, '#D98A6A', 0); };
  cay(zx(2) + 60, 772); cay(zx(10) + 40, 772); cay(zx(16) - 30, 772);
  K.rect(zx(18) + 34, 734, 84, 84, INK, LW * 0.6, 12); K.circ(zx(18) + 76, 776, 24, '#3B4E57', LW * 0.5);
  // zarflar
  for (let i = 0; i < N; i++) { const z = zarfAt(t, tm, i); zarfCiz(K, z.p, TUTAR[i], z); }
  // eller
  if (id === 'pan') {
    const z = zarfAt(t, tm, N - 1), y0 = tm.yaz;
    if (t < y0 + 1.9) {   // Necmi: kalemle son zarfa tutarı yazar
      const u1 = seg(t, y0, 0.85), u2 = seg(t, y0 + 0.95, 0.35);
      const uc = t < y0 ? yerel(z, [-62, 12 - 16 * (1 - W(t, y0 - 0.2, 0.2))]) : t < y0 + 0.9 ? yerel(z, [-62 + 124 * u1, 16 + 15 * Math.sin(u1 * Math.PI * 7)]) : yerel(z, [-30 + 60 * u2, 84 + 12 * Math.sin(u2 * Math.PI * 4)]);
      const p = kar(uc, [zx(N - 1) + 200, 380], W(t, y0 + 1.42, 0.42));
      elUst(K, NC, p, [zx(N - 1) + 330, -40], { kip: 'kalem' });
    }
    if (t >= tm.duzelt - 0.5) {   // Necmi'nin öbür eli: zarfı hizaya iter, sonra "en sağdaki"ne dokunur
      const om = [zx(16) + 20, -160], ust = yerel(z, [-6, -84]), hav = [ust[0], ust[1] - 34];
      const h = yolAt(t, [[tm.duzelt - 0.5, [zx(17) + 40, 360]], [tm.duzelt - 0.06, yerel(zarfAt(tm.duzelt - 0.06, tm, N - 1), [-6, -84]), 0.38], [tm.duzelt + 0.4, ust, 0], [tm.duzelt + 0.72, hav, 0.26], [tm.sagTik, ust, 0.14], [tm.sagTik + 0.34, ust, 0], [tm.sagTik + 0.62, hav, 0.24]]);
      elUst(K, NC, dokun(t >= tm.duzelt - 0.06 && t < tm.duzelt + 0.4 ? ust : h, om), om);
    }
  }
  if (id === 'sol') {   // Defne: "en soldaki"ne dokunur
    const om = [zx(3) + 60, -160], ust = [zx(0) + 6, RY - 84], hav = [ust[0] + 8, ust[1] - 40];
    const h = yolAt(t, [[tm.sol, hav], [tm.solTik, ust, 0.14], [tm.solTik + 0.36, ust, 0], [tm.solTik + 0.64, hav, 0.24], [tm.orta - 0.1, [zx(1), 420], 0.4]]);
    elUst(K, DF, dokun(h, om), om);
  }
  if (id === 'orta') {  // Hikmet Bey ortadaki bir zarfa uzanır; Necmi'nin açık avcu araya girer: "dokunmak yok"
    const omH = [zx(ORTA) + 150, -160], dur = [zx(ORTA) + 4, RY - 168];
    const h = yolAt(t, [[tm.orta, [zx(ORTA) + 90, 470]], [tm.uzan + 0.5, dur, 0.5], [tm.cekil, dur, 0], [tm.cekil + 0.45, [zx(ORTA) + 110, 440], 0.45]]);
    elUst(K, HK, dokun(h, omH), omH);
    if (t >= tm.avuc - 0.3) {
      const omN = [zx(ORTA + 4) + 260, 250], sal = W(t, tm.avuc + 0.1, 0.15) * 26 * Math.sin(TAU * Math.max(0, t - tm.avuc - 0.1) / 0.42);
      const a = yolAt(t, [[tm.avuc - 0.3, [zx(ORTA + 3) + 100, 560]], [tm.avuc + 0.06, [zx(ORTA) + 84, RY - 178], 0.36]]);
      elUst(K, NC, [a[0] + sal, a[1] - sal * 0.25], omN, { kip: 'avuc' });
    }
  }
}

// ═══════════════════════════ Geniş plan: masa (üstü kameraya yatık) ═══════════════════════════
function masaGenis(K, t, S) {
  const { ctx } = K, { tm } = S;
  const a = gen([MT.x0, MT.y0]), b = gen([MT.x1, MT.y1]), s0 = gen([MT.x0 + 40, MT.s0]), s1 = gen([MT.x1 - 40, MT.s1]);
  // ön yüz (banko) ve süpürgelik
  K.rect(a[0] - 14, b[1] - 4, b[0] - a[0] + 28, 330, AHSAP, LW, 6);
  for (let x = a[0] + 60; x < b[0] - 30; x += 118) K.line(x, b[1] + 44, x, b[1] + 300, 4, AHSAP3);
  K.rect(a[0] - 24, b[1] + 300, b[0] - a[0] + 48, 46, AHSAP3, LW, 6);
  for (let j = 0; j < 7; j++) {   // yakın kenardaki sandalyeler (arkalıkları kameraya dönük)
    const cx = gen([MT.x0 + 330 + j * 545, 0])[0];
    K.rect(cx - 50, b[1] + 196, 100, 300, AHSAP3, LW, 8); K.rect(cx - 58, b[1] + 150, 116, 230, AHSAP2, LW, 22); K.rect(cx - 40, b[1] + 172, 80, 150, '#B5482A', LW * 0.6, 12);
  }
  // masa üstü
  K.poly([[a[0] - 4, a[1]], [b[0] + 4, a[1]], [b[0] + 22, b[1]], [a[0] - 22, b[1]]], AHSAP2, LW);
  K.rect(a[0] - 22, b[1], b[0] - a[0] + 44, 40, '#96683A', LW, 6);
  K.rect(s0[0], s0[1], s1[0] - s0[0], s1[1] - s0[1], YOLLUK, LW * 0.6, 3);
  for (const y of [s0[1] + 6, s1[1] - 6]) K.line(s0[0] + 8, y, s1[0] - 8, y, 2.5, PAL.mustard);
  for (const [x, y] of [[zx(2) + 60, 772], [zx(10) + 40, 772], [zx(16) - 30, 772]]) { const q = gen([x, y]); K.ell(q[0], q[1], 15, 9, PAL.cream, 3); K.ell(q[0], q[1], 9, 5.5, '#B5482A', 2.5); }
  { const q = gen([zx(18) + 76, 776]); K.rect(q[0] - 11, q[1] - 10, 22, 17, INK, 2, 3); }
  // zarflar: aynı durum, aynı sıra
  for (let i = 0; i < N; i++) {
    const z = zarfAt(t, tm, i), q = gen(z.p), w = EW * GS, h = EH * GSY;
    ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(z.rot * 0.8);
    ctx.save(); ctx.globalAlpha = 0.3; K.rect(-w / 2 + 3, -h / 2 + 4, w, h, INK, 0, 3); ctx.restore();
    K.rect(-w / 2, -h / 2, w, h, PAL.cream, 3, 3);
    ctx.beginPath(); ctx.moveTo(-w / 2 + 2, -h / 2 + 2); ctx.lineTo(0, -h / 2 + 20); ctx.lineTo(w / 2 - 2, -h / 2 + 2); ctx.lineWidth = 1.6; ctx.strokeStyle = '#CDBE9C'; ctx.stroke();
    if (z.yaz > 0) {
      ctx.save(); ctx.scale(GS, GSY);
      if (z.yaz < 1) { ctx.beginPath(); ctx.rect(-EW / 2, -40, EW * z.yaz, 160); ctx.clip(); }
      K.text(etiket(TUTAR[i]), 0, 34, 62, INK, 900); if (z.yaz >= 2) K.text('TL', 0, 100, 53, INK, 900);
      ctx.restore();
    }
    ctx.restore();
  }
}

// ═══════════════════════════ Mekân: toplantı odası ═══════════════════════════
const ISIK = { ...M.ISIK.gunduz };
function oda(K, t) {
  M.oda(K, { x0: -900, x1: 2500, isik: ISIK, duvar: 'duz', zemin: 'ahsap' });
  M.pencere(K, 262, 640, 190, 330, { isik: ISIK, t, manzara: 'istanbul', marti: true });
  M.duvarSaati(K, 655, 760, 50, 15.4 + t / 60, t);
  // pano (sol duvarda, boş mantar pano: yazı yok) ve saksı
  K.rect(-110, 660, 200, 260, '#B98A5A', LW, 8); K.rect(-88, 682, 156, 216, '#C99B66', 0, 4);
  for (const [x, y, c] of [[-60, 716, PAL.coral], [20, 742, PAL.mustard], [-30, 820, PAL.cream]]) { K.rect(x - 26, y - 20, 62, 50, c, LW * 0.5, 3); K.circ(x + 5, y - 14, 6, PAL.red, 0); }
  K.rect(985, 1040, 100, 130, '#B5482A', LW, 8);
  for (const [a, L] of [[-0.5, 170], [-0.15, 230], [0.25, 200], [0.6, 150]]) H.yaprak(K, 1035, 1045, L, -Math.PI / 2 + a + 0.03 * Math.sin(TAU * t / 3.1 + a * 5), PAL.green, 1);
}

// ═══════════════════════════ Sayaç ve soru panosu (206 ile aynı düzen) ═══════════════════════════
function sayac(K, t, t1, y, dur = 10) {
  const t0 = t1 - dur;
  if (t < t0 - 0.05 || t >= t1) return;
  const { ctx } = K, inU = H.spring(t - (t0 - 0.05), H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, t1 - 0.3, 0.3));
  const left = Math.max(0, t1 - t), n = Math.min(dur, Math.ceil(left - 1e-6)), since = 1 - (left % 1 || 1);
  const pulse = 1 + 0.16 * (1 - ease.enter(clamp01(since / 0.35))), hot = n <= 3, r = 46;
  ctx.font = '900 50px Rubik'; const bw = ctx.measureText('SEN DE DÜŞÜN!').width + 44, tw = bw + 2 * r + 24, x0 = 505 - tw / 2;
  ctx.save(); ctx.translate(505, y); ctx.scale(inU * out, inU * out); ctx.translate(-505, -y);
  K.rect(x0 + 6, y - 30 + 7, bw, 60, INK, 0, 30); K.rect(x0, y - 30, bw, 60, PAL.mustard, LW, 30);
  K.text('SEN DE DÜŞÜN!', x0 + bw / 2, y + 18, 50, INK, 900);
  const cx = x0 + bw + 24 + r;
  K.circ(cx + 5, y + 7, r, INK, 0); K.circ(cx, y, r, PAL.paper, LW);
  ctx.beginPath(); ctx.moveTo(cx, y); ctx.arc(cx, y, r - 9, -Math.PI / 2, -Math.PI / 2 + TAU * (left / dur)); ctx.closePath();
  ctx.fillStyle = hot ? PAL.coral : PAL.mustard; ctx.fill();
  K.circ(cx, y, r * 0.72, PAL.paper, LW * 0.8);
  ctx.save(); ctx.translate(cx, y); ctx.scale(pulse, pulse); K.text(String(Math.max(n, 0)), 0, 18, 50, hot ? PAL.red : INK, 900); ctx.restore();
  ctx.restore();
}
function sorular(K, t, tm, L, y0) {
  if (!L.length || t < tm.cd0 - 0.05 || t >= tm.cd) return;
  const { ctx } = K, x0 = 70, w = 940, pad = 26, fs = 50, lh = 58, num = 58;
  ctx.font = `700 ${fs}px Rubik`;
  const sat = [];
  L.forEach((m, i) => { let cur = ''; const out = [];
    for (const k of m.split(' ')) { const dn = cur ? cur + ' ' + k : k; if (ctx.measureText(dn).width > w - 2 * pad - num - 20) { out.push(cur); cur = k; } else cur = dn; }
    out.push(cur); out.forEach((o, j) => sat.push({ i, o, ilk: j === 0 })); });
  const h = pad * 2 + sat.length * lh + (L.length - 1) * 16;
  const inU = H.spring(t - tm.cd0, H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, tm.cd - 0.3, 0.3));
  ctx.save(); ctx.globalAlpha = clamp01(inU * 1.5) * out;
  ctx.translate(540, y0); ctx.scale(0.94 + 0.06 * inU, 0.94 + 0.06 * inU); ctx.translate(-540, -y0);
  K.rect(x0 + 8, y0 + 9, w, h, INK, 0, 26); K.rect(x0, y0, w, h, PAL.paper, LW, 26);
  let y = y0 + pad + lh * 0.78;
  sat.forEach((q, n) => {
    if (q.ilk && n > 0) y += 16;
    const g = ease.enter(seg(t, tm.cd0 + 0.15 + q.i * 0.3, 0.3));
    ctx.save(); ctx.globalAlpha *= g; ctx.translate(0, 12 * (1 - g));
    if (q.ilk) { K.circ(x0 + pad + 22, y - 16, 24, PAL.mustard, LW * 0.6); K.text(String(q.i + 1), x0 + pad + 22, y - 4, 32, INK, 900); }
    ctx.font = `700 ${fs}px Rubik`; ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.fillText(q.o, x0 + pad + num, y);
    ctx.restore(); y += lh;
  });
  ctx.restore();
}

// ═══════════════════════════ build ═══════════════════════════
const kam = ([wx, wy], [sx, sy], z) => [z, Math.round(wx - (sx - 540) / z), Math.round(wy - (sy - 960) / z)];
const ayakta = (key, o = {}) => H.kisi(key, { x: X[key], ...POZ.dur, ...o, head: { tilt: 0, look: [0, 0.02], ...(o.head || {}) } });
const BAS = {}; for (const k of [HK, DF, NC]) BAS[k] = H.eklem(k, ayakta(k), 'head');
const PAN_R = 0.55;   // tepeden kaydırma: 0,55 sn'de hızlanır, sabit hızla gider, 0,55 sn'de durur (kapalı formül)
function panU(t, t0, t1) {
  const D = t1 - t0, x = Math.max(0, Math.min(D, t - t0)), v = 1 / (D - PAN_R);
  return x < PAN_R ? v * x * x / (2 * PAN_R) : x < D - PAN_R ? v * (x - PAN_R / 2) : 1 - v * (D - x) * (D - x) / (2 * PAN_R);
}
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    h1: T('h1'), c1: T('c1'), a1: T('a1'), a1herkes: T('a1:2'), a1topla: T('a1:4'), a1s: T('a1>'),
    h2: T('h2'), h2strat: T('h2:3'), h2yine: T('h2:9'), h2az: T('h2:13'), h2s: T('h2>'),
    c2: T('c2'), c2ben: T('c2:2'), c2yine: T('c2:4'), c2s: T('c2>'),
    q1: T('q1'), q1nasil: T('q1:3'), q2: T('q2'), q2yirmi: T('q2:2'), q2s: T('q2>'),
  };
  tm.pan0 = T('h1:2') + 0.25;                 // "yirmi…": tepeden plana kesme, sol uçtan sağ uca kaydırma
  tm.pan1 = tm.c1 - 0.2;
  tm.yaz = tm.c1 - 0.05;                      // Necmi son zarfa tutarı yazar
  tm.duzelt = Math.max(T('c1:3') + 0.15, tm.yaz + 1.5);   // zarfı hizaya iter ("dizin")
  tm.sagTik = T('c1:6');                      // "…sağdaki"
  tm.sol = T('c1:7') - 0.02;                  // "ya da en soldaki": sol uca kesme
  tm.solTik = T('c1:10');
  tm.orta = T('c1:12') - 0.15;                // "Ortadakilere…": orta plana kesme
  tm.uzan = tm.orta + 0.05; tm.avuc = T('c1:13') - 0.12; tm.cekil = tm.avuc + 0.32;
  tm.gen2 = tm.a1 - 0.12;
  tm.hik = tm.h2 - 0.1; tm.ikiHN = tm.h2yine - 0.1; tm.nec = tm.c2 - 0.1; tm.ikiDH = tm.q1 - 0.12; tm.def = tm.q2 - 0.1;
  tm.zarf21 = tm.q2yirmi - 0.3;               // Defne boş bir zarf kaldırır
  const KAM = {
    genis: kam([490, BAS[HK][1]], [505, 680], 0.9),
    hik: kam([X[HK] + 6, BAS[HK][1]], [505, 880], 1.42),
    nec: kam([X[NC] - 4, BAS[NC][1]], [505, 985], 1.42),
    def: kam([X[DF] + 16, BAS[DF][1]], [505, 880], 1.42),
    ikiHN: kam([(X[HK] + X[NC]) / 2, BAS[HK][1]], [505, 880], 1.42),
    ikiDH: kam([(X[DF] + X[HK]) / 2, BAS[HK][1]], [505, 880], 1.42),
    sayac: kam([490, BAS[HK][1]], [505, 1016], 0.8),
  };
  tm.KAM = KAM;
  const film = H.sahneler([
    { id: 'genis', t0: 0, cam: [[0, ...KAM.genis]], itme: [1.05, 505, 1000] },
    { id: 'pan', ins: true, t0: tm.pan0, cam: [[0, ZI, CXL, CY(ZI)]] },
    { id: 'sol', ins: true, t0: tm.sol, cam: [[0, ZI, CXL, CY(ZI)]] },
    { id: 'orta', ins: true, t0: tm.orta, cam: [[0, ZO, CXO, CY(ZO)]] },
    { id: 'genis2', t0: tm.gen2, cam: [[0, ...KAM.genis]], itme: [1.04, 505, 1100] },
    { id: 'hik', t0: tm.hik, cam: [[0, ...KAM.hik]], itme: [1.035, 505, 880] },
    { id: 'ikiHN', t0: tm.ikiHN, cam: [[0, ...KAM.ikiHN]], itme: [1.03, 505, 880] },
    { id: 'nec', t0: tm.nec, cam: [[0, ...KAM.nec]], itme: [1.035, 505, 985] },
    { id: 'ikiDH', t0: tm.ikiDH, cam: [[0, ...KAM.ikiDH]], itme: [1.03, 505, 880] },
    { id: 'def', t0: tm.def, cam: [[0, ...KAM.def]], itme: [1.035, 505, 880] },
    { id: 'sayac', t0: cd0, cam: [[0, ...KAM.sayac]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...KAM.def]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/zoom|aynı hedef|sert kesme sayısı/.test(w)) console.error('sahne uyarısı: ' + w);
  // altyazı: h1 üç parçada gösterilir (kelime çapalarından; ses ve dudak asıl satırdan okunur)
  const bol = (l, kes) => { const tw = l.text.split(' '), uc = [0, ...kes, tw.length];
    return uc.slice(0, -1).map((a, i) => { const b = uc[i + 1], w = l.words.slice(a, b); return { ...l, id: l.id + 'abc'[i], text: tw.slice(a, b).join(' '), words: w, t0: w[0].t0, t1: i < uc.length - 2 ? l.words[b].t0 - 0.05 : l.t1 }; }); };
  const tlC = { ...tl, lines: tl.lines.flatMap(l => l.id === 'h1' ? bol(l, [10, 15]) : [l]) };
  return { tm, film, tl, tlC, tlA: { ...tl, lines: [] } };
}

// ═══════════════════════════ draw ═══════════════════════════
function itme(cam, u, z, ax, ay) {
  const z0 = cam.zoom, z1 = z0 * (1 + (z - 1) * u), wx = cam.cx + (ax - 540) / z0, wy = cam.cy + (ay - 960) / z0;
  cam.zoom = z1; cam.cx = wx - (ax - 540) / z1; cam.cy = wy - (ay - 960) / z1;
}
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.004,
  kamera(cam, t, B) {
    const { tm } = S, sc = B.sc;
    if (sc.ins) { cam.zoom = sc.id === 'orta' ? ZO : ZI; cam.cy = CY(cam.zoom); cam.cx = sc.id === 'orta' ? CXO : sc.id === 'sol' ? CXL : lerp(CXL, CXR, panU(t, tm.pan0 + 0.15, tm.pan1)); }
    if (sc.itme) itme(cam, clamp01((t - sc.t0) / Math.min(8, (sc.t1 ?? tm.end) - sc.t0)), sc.itme[0], sc.itme[1], sc.itme[2]);
    if (sc.id === 'sayac') itme(cam, clamp01((t - tm.cd0) / 10), 1.07, 505, 1330);
    if (sc.id === 'buldum') itme(cam, clamp01((t - tm.buldum) / 6), 1.06, 505, 880);
  },
  dunya(K, t, B) { if (B.sc.ins) ustPlan(K, t, S, B.sc.id); else sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, ins = !!B.sc.ins, id = B.sc.id;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    if (id === 'sayac') sorular(K, t, tm, ep.sorular || [], B.top + 106);
    if (t < tm.end && !(t >= tm.cd0 - 0.05 && t < tm.buldum - 0.05))
      H.altyazi(K, S.tlC, t, B.cam, ins ? {} : B.heads, { y: ins ? 525 : /^genis/.test(id) ? 1262 : id === 'nec' ? 1195 : 1225, kuyruksuz: ins || /^genis/.test(id) });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

// ——— Geniş plan ve yakın planlar: toplantı odası. Soldan sağa Defne, Hikmet, Necmi; önde masa ———
const bakF = (h, q, kx = 380, ky = 420) => [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / kx)), Math.max(-0.3, Math.min(0.55, (q[1] - h[1]) / ky))];
const KAMERA = [0, 0.02], MASA_SAG = [900, 1500], MASA_ORTA = [490, 1500];
function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tl;
  oda(K, t);
  const sayacta = id === 'sayac', u = t - tm.cd0;
  const np = ayakta(NC, { expr: IF.merak }), nO = { heads };
  const dp = ayakta(DF, { expr: IF.tebessum }), dO = { heads };
  const hp = ayakta(HK, { expr: IF.sinsi }), hO = { heads };
  const gogus = k => BAS[k][1] + 0.98 * H.BOY[k];
  // varsayılanlar: Hikmet Bey kollarını kavuşturmuş; Necmi kalemi göğsünde tutar
  let kavus = 1, kalem = [X[NC] + 58, gogus(NC) - 8], kalemAci = -1.25, kalemW = 1;
  let zarf21 = null;

  if (id === 'genis') {
    // kanca: Hikmet Bey kollarını kavuşturmuş, Necmi'ye döner; Necmi kalemi masaya indirir (0,3 sn'de hareket)
    hp.expr = IF.sinsi; hp.head.look = t < 0.22 ? KAMERA : bakF(BAS[HK], BAS[NC]);
    const g = W(t, 0.12, 0.4);
    kalem = kar([X[NC] + 58, gogus(NC) - 60], [X[NC] + 96, gogus(NC) + 34], g); kalemAci = lerp(-1.25, 1.2, g);
    np.expr = IF.dusun; np.head.look = kar([-0.3, 0.05], bakF(BAS[NC], MASA_SAG), g);
    dp.expr = IF.merak; dp.head.look = bakF(BAS[DF], BAS[HK]);
  }
  if (id === 'genis2') {
    // Defne: "Zarflar bitince herkesin aldıkları toplanır." (iki oyuncuyu gösterir, sonra iki elini birleştirir)
    const g = pIn(t, tm.a1herkes - 0.15, tm.a1topla - 0.1, 0.28, 0.25), b = W(t, tm.a1topla - 0.08, 0.3);
    dp.expr = IF.tebessum; dp.head.look = b > 0.5 ? KAMERA : bakF(BAS[DF], BAS[HK]);
    const asagiR = H.elYeri(DF, dp, 'R', 'asagi'), asagiL = H.elYeri(DF, dp, 'L', 'asagi');
    const rr = kar(kar(asagiR, [X[DF] + 165, gogus(DF) - 40], g), [X[DF] + 26, gogus(DF)], b), ll = kar(asagiL, [X[DF] - 26, gogus(DF)], b);
    if (g + b > 0.01) dO.R = [rr, Math.min(1, g + b), 'A'];
    if (b > 0.01) dO.L = [ll, b, 'A'];
    hp.expr = IF.sinsi; hp.head.look = bakF(BAS[HK], BAS[DF]);
    np.expr = IF.merak; np.head.look = bakF(BAS[NC], BAS[DF]);
  }
  if (id === 'hik') {
    // "İlk ben başlarım." (işaret parmağı havada) · "Stratejimi de size baştan söylerim." (Necmi'ye döner, eli ona açılır)
    const a = pIn(t, tm.h2 - 0.02, tm.h2strat - 0.18, 0.26, 0.24), b = W(t, tm.h2strat - 0.12, 0.3);
    kavus = 0; hO._kavusL = 1;
    hp.expr = b > 0.5 ? IF.tebessum : IF.emin; hp.head.look = b > 0.5 ? [0.55, 0.02] : KAMERA;
    const g0 = [X[HK] - 40, gogus(HK) + 6], yuk = H.elYeri(HK, hp, 'R', 'yukari'), ac = [X[HK] + 170, gogus(HK) - 30];
    hO.R = [kar(kar(g0, yuk, a), ac, b), 1, 'B']; hO._parmak = a > 0.6 && b < 0.2; hO._avuc = b > 0.7;
    np.head.look = bakF(BAS[NC], BAS[HK]); dp.head.look = bakF(BAS[DF], BAS[HK]);
  }
  if (id === 'ikiHN') {
    // "Yine de toplamım sizinkinden az olmaz." (kollar kavuşur, kameraya) · Necmi kuşkuyla bakar
    hp.expr = IF.emin; hp.head.look = KAMERA; H.onayla(hp, t, tm.h2az - 0.05, 1, 0.45);
    np.expr = IF.suphe; np.head.look = bakF(BAS[NC], BAS[HK]);
  }
  if (id === 'nec') {
    // "Bütün zarfları ben dizeceğim," (kalemle masayı gösterir) · "yine mi kaybetmeyeceksiniz?" (Hikmet Bey'e döner)
    const a = pIn(t, tm.c2 + 0.1, tm.c2yine - 0.2, 0.3, 0.26), b = W(t, tm.c2yine - 0.12, 0.25);
    np.expr = b > 0.5 ? IF.hayret : IF.suphe; np.head.look = b > 0.5 ? [-0.6, 0.02] : kar(KAMERA, [-0.25, 0.45], a);
    kalem = kar(kalem, [X[NC] - 30, gogus(NC) + 46], a); kalemAci = lerp(-1.25, 2.2, a);
    hp.head.look = bakF(BAS[HK], BAS[NC]);
  }
  if (id === 'ikiDH') {
    // Defne: "Hikmet Bey bunu nasıl garanti ediyor?" (kameraya; eliyle Hikmet Bey'i gösterir)
    const g = W(t, tm.q1 - 0.02, 0.28);
    dp.expr = IF.merak; dp.head.look = KAMERA;
    dO.R = [kar(H.elYeri(DF, dp, 'R', 'asagi'), [X[DF] + 150, gogus(DF) - 20], g), g, 'A']; dO._isaret = g > 0.7 ? [X[HK] - 105, gogus(HK) - 30] : null;
    hp.expr = IF.sinsi; hp.head.look = KAMERA; H.onayla(hp, t, tm.q1nasil + 0.05, 1, 0.5);
  }
  if (id === 'def' || sayacta || id === 'buldum') {
    dp.expr = id === 'def' ? IF.merak : IF.dusun; dp.head.look = KAMERA;
    hp.expr = IF.sinsi; hp.head.look = id === 'def' ? bakF(BAS[HK], BAS[DF]) : KAMERA;
    if (t >= tm.zarf21) {   // "yirmi bir": Defne boş bir zarf kaldırır
      const g = W(t, tm.zarf21, 0.3), in2 = sayacta ? W(t, tm.cd0 + 0.3, 0.5) : id === 'buldum' ? 1 : 0;
      const el = kar(kar(H.elYeri(DF, dp, 'L', 'asagi'), [X[DF] - 128, BAS[DF][1] + 60], g), [X[DF] - 96, gogus(DF) + 10], in2);
      dO.L = [el, 1, 'B']; zarf21 = { p: [el[0] - 6, el[1] - 38], rot: lerp(-0.12, -0.05, in2), kx: 1 };
    }
  }
  if (sayacta) {   // düşünme süresi: sahne durmaz
    np.expr = u < 4.8 ? IF.dusun : IF.dusun2;
    np.head.look = [-0.2 + 0.5 * Math.sin(TAU * u / 4.4 + 0.5), 0.4 + 0.12 * Math.sin(TAU * u / 3.1)];   // zarfları gözden geçirir
    const ce = W(t, tm.cd0 + 0.5, 0.4);
    kalem = kar(kalem, [X[NC] + 46, BAS[NC][1] + 96], ce); kalemAci = lerp(-1.25, -1.0, ce) + 0.22 * Math.sin(TAU * u / 1.3) * ce;   // kalemi çenesinde oynatır
    dp.expr = IF.dusun; dp.head.look = [-0.35 + 0.12 * Math.sin(TAU * u / 5.1), 0.3 + 0.08 * Math.sin(TAU * u / 2.9)];   // elindeki zarfa bakar
    if (zarf21) { const f = seg(t, tm.cd0 + 2.6, 0.5) + seg(t, tm.cd0 + 6.4, 0.5), c = Math.cos(Math.PI * (f <= 1 ? ease.state(f) : 1 + ease.state(f - 1))); zarf21.kx = Math.max(0.08, Math.abs(c)); zarf21.arka = c < 0; }   // zarfı çevirip bakar
    hp.head.look = [0.26 * Math.sin(TAU * u / 3.8 + 1.1), 0.02];
    if (u > 6.2) H.onayla(hp, t, tm.cd0 + 6.3, 1, 0.5);
  }
  if (id === 'buldum') { dp.expr = IF.gulus; dp.y -= H.buldumHop(t, tm.buldum, 46); }

  // ——— çizim: karakterler (masanın arkasında) → masa ———
  const yalniz = { hik: HK, nec: NC, def: DF, buldum: DF }[id], gizli = k => (yalniz && yalniz !== k) || (id === 'ikiHN' && k === DF) || (id === 'ikiDH' && k === NC);   // yakın planda kenarda yarım yüz kalmasın
  if (!gizli(DF)) { // Defne
    const d = oyna(K, t, tl, DF, dp, dO);
    if (dO._isaret) d.isaret('R', dO._isaret);
    if (zarf21) { zarfCiz(K, zarf21.p, null, { rot: zarf21.rot, k: 0.4, kx: zarf21.kx, kapak: zarf21.arka ? 0 : 1, golge: 0 }); d.tut('L'); }
    if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem(DF, dp, 'head'), { son: tm.proof, k: dp.s / 245 });
  }
  if (!gizli(HK)) { // Hikmet
    if (kavus) { hO.L = [[X[HK] + 44, gogus(HK) + 16], 1, 'A']; hO.R = [[X[HK] - 44, gogus(HK) + 2], 1, 'A']; }
    else if (hO._kavusL) hO.L = [[X[HK] + 44, gogus(HK) + 16], 1, 'A'];
    const h = oyna(K, t, tl, HK, hp, hO);
    if (hO._parmak) h.isaret('R', [h.handR[0] + 6, h.handR[1] - 120]);
    if (hO._avuc) h.parmak('R', 4, { yon: -0.25, ac: 0.28 });
  }
  if (!gizli(NC)) { // Necmi (kalem elinde)
    nO.R = [kalem, kalemW, 'A'];
    const n = oyna(K, t, tl, NC, np, nO), d = [Math.cos(kalemAci), Math.sin(kalemAci)], el = n.handR;
    const a = [el[0] - d[0] * 30, el[1] - d[1] * 30], b = [el[0] + d[0] * 62, el[1] + d[1] * 62];
    K.ctx.save(); K.ctx.lineCap = 'round'; H.strokeLine(K.ctx, a, b, 15, INK); H.strokeLine(K.ctx, a, [b[0] - d[0] * 14, b[1] - d[1] * 14], 8, PAL.coral); K.ctx.restore();
    n.tut('R');
  }
  masaGenis(K, t, S);
}
