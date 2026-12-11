// Bölüm 213 · YALAN SÖYLEYEN LABORATUVAR (v4 "hikâye" dili, şartlı bilmece, cevapsız tasarım; storyboard: hikayeler/bolum_213_v5.md).
// Logline: on altı su numunesinden biri maddeli; cihaz karışım test eder ama yedi testten en fazla birinde yalan söyleyebilir;
// Defne hangi teste hangi numunenin gireceğini baştan yazmak zorundadır ve maddeli numuneyi kesin bulacağını söyler.
// Kurgu: laboratuvar tezgâhı. Geniş plan (Necmi teknisyen, Defne görevli, Hikmet şef) + tezgâh planı (16 şişe, cihaz) + liste planı.
// GÖSTERME (görev):
//  · Doldurulmuş test listesi, gruplanmış şişe, 0/1 dizisi, "8 / 128 / 136", ok, vurgu YOK. Liste hep boştur; kalem kâğıda değmez.
//  · Maddeli şişe hiçbir karede belli olmaz: 16 şişe aynı çizilir (aynı su, aynı seviye, aynı etiket). İki örnek karışım rastgeledir:
//    2, 7, 11, 13 → POZİTİF; 5, 7, 16 → NEGATİF; a2b'de 7 ve 16'dan yeniden damla alınır ("aynı numuneyi birden çok teste katabiliyorum"; sonuç yine NEGATİF).
//    Bu iki sonuç maddeli şişeyi tek şişeye indirmez; cihazın bir kez yanılabildiği de ayrıca oynanır (ekran bir kez ters döner).
//  · Şişe sayısı her karede 16'dır; 17 numaralı şişe yalnız Necmi'nin elinde, ek soruda görünür.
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
  ciddi: { brow: 0.03, browTilt: 0.16, eye: 0.92, pupil: 1, curve: 0.0, open: 0, w: 0.85 },
  suphe: { brow: 0.02, browTilt: 0.3, eye: 0.7, pupil: 1, curve: -0.08, open: 0, w: 0.8 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  dusun2: { brow: 0.05, browTilt: 0.25, eye: 0.9, pupil: 1, curve: -0.06, open: 0, w: 0.8 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
};

// ═══════════════════════════ Ölçüler ═══════════════════════════
// Geniş plan (dünya): soldan sağa Necmi, Defne, Hikmet; önde tezgâh (üstü kameraya yatık), üstünde raf ve cihaz.
const X = { [NC]: 110, [DF]: 480, [HK]: 800 };
// Tezgâh planı (ekran ölçüsünde; dünya ofseti IOX): üstte iki sıra şişe (1–8, 9–16), altta cihaz
const IOX = 4000, LOX = 8000;
const SH = 128, RAF_A = 790, RAF_B = 960;
const sisePos = n => [136 + 104 * ((n - 1) % 8), n > 8 ? RAF_B : RAF_A];
const MIX1 = [2, 7, 11, 13], MIX2 = [5, 7, 16], MIX3 = [7, 16];
const HUNI = [300, 984], BEK = [708, 704], GIZ = [640, 430];
const CAM = '#EEF4F1', SU = '#BFE0E0', AHSAP = '#8A5A33', AHSAP2 = '#A8743F', TEZ = '#E3E6DD', TEZ2 = '#CDD3C8', GOVDE = '#4E7773';
const DUVAR = '#2E5B5E', DUVAR2 = '#28514F';
// Geniş planda tezgâh üstü: aynı çizim 0,62 ölçekle
const GK = 0.54, GO = [620, 1215];
const genisNokta = ([x, y]) => [GO[0] + (x - 500) * GK, GO[1] + (y - (RAF_A - SH)) * GK];

// ═══════════════════════════ Nesneler ═══════════════════════════
// Şişe: taban ortası (cx, base). 16 şişe birbirinin aynıdır; yalnız etiket numarası değişir.
const siseYol = c => { c.beginPath(); c.moveTo(-17, -128); c.lineTo(17, -128); c.lineTo(17, -104); c.quadraticCurveTo(42, -98, 42, -78); c.lineTo(42, -8); c.quadraticCurveTo(42, 0, 34, 0); c.lineTo(-34, 0); c.quadraticCurveTo(-42, 0, -42, -8); c.lineTo(-42, -78); c.quadraticCurveTo(-42, -98, -17, -104); c.closePath(); };
function sise(K, cx, base, n, { k = 1, rot = 0 } = {}) {
  const { ctx } = K;
  ctx.save(); ctx.translate(cx, base); ctx.rotate(rot); ctx.scale(k, k);
  siseYol(ctx); ctx.fillStyle = CAM; ctx.fill();
  ctx.save(); siseYol(ctx); ctx.clip(); ctx.fillStyle = SU; ctx.fillRect(-50, -88, 100, 92); ctx.restore();
  siseYol(ctx); ctx.lineWidth = LW * 0.8; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  K.rect(-21, -134, 42, 12, '#DDE6E2', LW * 0.6, 4);
  K.rect(-34, -74, 68, 58, PAL.cream, LW * 0.5, 8);
  K.text(String(n), 0, -29, n > 9 ? 44 : 48, INK, 900);
  ctx.restore();
}
function raf(K) {
  K.rect(60, RAF_A - SH - 40, 20, RAF_B + 18 - (RAF_A - SH - 40), AHSAP, LW * 0.8, 4);
  K.rect(920, RAF_A - SH - 40, 20, RAF_B + 18 - (RAF_A - SH - 40), AHSAP, LW * 0.8, 4);
  K.rect(60, RAF_A, 880, 20, AHSAP2, LW * 0.8, 4);
  K.rect(60, RAF_B, 880, 18, AHSAP2, LW * 0.8, 4);
  for (let n = 1; n <= 16; n++) { const [x, b] = sisePos(n); sise(K, x, b, n); }
}
// Cihaz: solda huni (numune buraya damlatılır), ortada ekran. st = { mod: 'bos' | 'analiz' | 'poz' | 'neg', seviye, sars, nab }
const CZ = { x: 190, y: 1068, w: 700, h: 190 };
function cihaz(K, t, st) {
  const { ctx } = K, { x, y, w, h } = CZ;
  K.rect(x, y, w, h, PAL.metal, LW, 22);
  K.rect(x, y + h - 34, w, 34, PAL.metalDark, LW, 12);
  K.rect(x + 40, y + h - 4, 70, 16, INK, 0, 4); K.rect(x + w - 110, y + h - 4, 70, 16, INK, 0, 4);
  // huni (cam): içindeki karışım damla damla dolar, analizde boşalır
  const hy = c => { c.beginPath(); c.moveTo(248, 992); c.lineTo(352, 992); c.lineTo(318, y + 4); c.lineTo(282, y + 4); c.closePath(); };
  hy(ctx); ctx.fillStyle = CAM; ctx.fill();
  if (st.seviye > 0.01) { ctx.save(); hy(ctx); ctx.clip(); ctx.fillStyle = '#9FD0D0'; const hh = 70 * clamp01(st.seviye); ctx.fillRect(240, y + 4 - hh, 120, hh + 4); ctx.restore(); }
  hy(ctx); ctx.lineWidth = LW * 0.8; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  K.rect(268, y - 4, 64, 16, PAL.metalDark, LW * 0.7, 5);
  // çalışma ışığı (döngü): yanıp söner
  K.circ(300, y + 78, 17, (t % 1.2) < 0.6 ? PAL.mustard : '#6E5A2A', LW * 0.7);
  for (let i = 0; i < 3; i++) K.rect(262 + i * 27, y + 116, 20, 10, PAL.metalDark, LW * 0.5, 4);
  // ekran
  const dx = (st.sars || 0) * 9, ex = 410 + dx, ey = y + 30, ew = 440, eh = 114;
  const renk = st.mod === 'poz' ? PAL.coral : st.mod === 'neg' ? PAL.green : '#1C3638';
  K.rect(ex - 10, ey - 10, ew + 20, eh + 20, '#DDE6E2', LW * 0.8, 18);
  K.rect(ex, ey, ew, eh, renk, LW * 0.8, 12);
  if (st.mod === 'poz' || st.mod === 'neg') {
    const s = 1 + 0.07 * (st.nab || 0);
    ctx.save(); ctx.translate(ex + ew / 2, ey + eh / 2); ctx.scale(s, s);
    K.text(st.mod === 'poz' ? 'POZİTİF' : 'NEGATİF', 0, 22, 62, PAL.cream, 900);
    ctx.restore();
  } else {
    for (let i = 0; i < 3; i++) {   // analiz: üç nokta sırayla yanar; boşta: sönük
      const on = st.mod === 'analiz' ? 0.5 + 0.5 * Math.sin(TAU * (t / 0.72 - i / 3)) : 0;
      K.circ(ex + ew / 2 + (i - 1) * 62, ey + eh / 2, 13 + 6 * Math.max(0, on), st.mod === 'analiz' ? H.mixHex('#3E6A6B', PAL.cream, clamp01(on)) : '#34595B', 0);
    }
  }
}
// Pipet: uç noktası tip; cam boru aşağı sarkar, lastik başlık elde
function pipet(K, [x, y], dolu = 0, rot = 0) {
  const { ctx } = K;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  K.poly([[-3, 0], [3, 0], [8, -26], [8, -128], [-8, -128], [-8, -26]], CAM, LW * 0.6);
  if (dolu > 0.02) { ctx.save(); ctx.globalAlpha = dolu; K.poly([[-2, -5], [2, -5], [5, -26], [5, -78], [-5, -78], [-5, -26]], '#8CC5C5', 0); ctx.restore(); }
  K.ell(0, -148, 18, 27, PAL.coral, LW * 0.7);
  ctx.restore();
}
// Tornavida: el noktasından aci yönünde
function tornavida(K, el, aci) {
  const { ctx } = K, d = [Math.cos(aci), Math.sin(aci)], q = k => [el[0] + d[0] * k, el[1] + d[1] * k];
  ctx.save(); ctx.lineCap = 'round';
  H.strokeLine(ctx, q(30), q(118), 15, INK); H.strokeLine(ctx, q(30), q(116), 7, '#C9CFC8');
  H.strokeLine(ctx, q(-34), q(34), 32, INK); H.strokeLine(ctx, q(-34), q(34), 21, PAL.mustard);
  ctx.restore();
  return q(122);
}
// Kalem: el noktasından aci yönünde (uç ileride)
function kalem(K, el, aci, L = 76) {
  const { ctx } = K, d = [Math.cos(aci), Math.sin(aci)], q = k => [el[0] + d[0] * k, el[1] + d[1] * k];
  ctx.save(); ctx.lineCap = 'round';
  H.strokeLine(ctx, q(-48), q(L), 21, INK); H.strokeLine(ctx, q(-48), q(L - 4), 11, PAL.teal);
  H.strokeLine(ctx, q(L - 2), q(L + 12), 8, INK);
  ctx.restore();
  return q(L + 14);
}
// Pano (arkadan): liste yüzü karakterde; yazı görünmez
function panoArka(K, [x, y], rot = 0) {
  const { ctx } = K;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  K.rect(-66, -88, 132, 176, AHSAP2, LW, 12);
  K.rect(-50, -70, 100, 140, '#96683A', 0, 6);
  K.rect(-30, -100, 60, 26, PAL.metal, LW * 0.7, 6);
  ctx.restore();
}
// Tepeden / yandan giren kol: omuz kadraj dışında. p = elin merkezi
const MANSET = { [DF]: '#F3E9D6', [HK]: '#F1EDE2', [NC]: '#666B4C' };
function kol(K, who, p, omuz) {
  const c = H.CARDS[who], { ctx } = K, d = H.unit(omuz, p), bilek = [p[0] - d[0] * 50, p[1] - d[1] * 50];
  ctx.save(); ctx.lineCap = 'round';
  H.strokeLine(ctx, omuz, bilek, 96, INK); H.strokeLine(ctx, omuz, bilek, 84, c.arm.color);
  ctx.lineCap = 'butt';
  const m0 = [bilek[0] - d[0] * 30, bilek[1] - d[1] * 30], m1 = [bilek[0] + d[0] * 6, bilek[1] + d[1] * 6];
  H.strokeLine(ctx, m0, m1, 98, INK); H.strokeLine(ctx, [m0[0] + d[0] * 5, m0[1] + d[1] * 5], [m1[0] - d[0] * 5, m1[1] - d[1] * 5], 86, MANSET[who]);
  ctx.restore();
  return d;
}
function yumruk(K, who, p, d) {
  const c = H.CARDS[who], { ctx } = K;
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(Math.atan2(d[1], d[0]));
  K.ell(0, 0, 40, 36, c.skin, LW * 0.8);
  ctx.restore();
}
function parmakEl(K, who, p, omuz) {   // işaret parmağı p'ye değer
  const c = H.CARDS[who], { ctx } = K, d0 = H.unit(omuz, p), el = [p[0] - d0[0] * 84, p[1] - d0[1] * 84];
  const d = kol(K, who, el, omuz);
  ctx.save(); ctx.lineCap = 'round';
  const u = [el[0] + d[0] * 22, el[1] + d[1] * 22];
  H.strokeLine(ctx, u, p, 30, INK); H.strokeLine(ctx, u, [p[0] - d[0] * 3, p[1] - d[1] * 3], 21, c.skin);
  ctx.restore();
  yumruk(K, who, el, d);
}

// ═══════════════════════════ Zaman yolu ═══════════════════════════
function yolAt(t, pts) {
  let p = pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    const d = pts[i][2] ?? Math.min(0.3, pts[i][0] - pts[i - 1][0]);
    if (d <= 0) { if (t >= pts[i][0]) p = pts[i][1]; continue; }
    p = kar(p, pts[i][1], ease.state(seg(t, pts[i][0] - d, d)));
  }
  return p;
}
const dip = n => { const [x, b] = sisePos(n); return [x, b - SH + 42]; };
// Tezgâhın durumu (tek kaynak: tezgâh planı ve geniş plan buradan çizer)
function tezgahAt(t, tm) {
  let seviye = 0;
  for (const r of tm.R1) seviye += 0.25 * W(t, r + 0.1, 0.1);
  seviye *= 1 - W(t, tm.an1 + 0.1, 1.2);
  let s2 = 0;
  for (const r of tm.R2) s2 += 0.3 * W(t, r + 0.1, 0.1);
  seviye += s2 * (1 - W(t, tm.an2, 0.5));
  let s3 = 0;
  for (const r of tm.R3) s3 += 0.3 * W(t, r + 0.1, 0.1);
  seviye += s3 * (1 - W(t, tm.an3, 0.5));
  let mod = 'bos';
  if (t >= tm.an1) mod = 'analiz';
  if (t >= tm.poz) mod = 'poz';
  if (t >= tm.an2) mod = 'analiz';
  if (t >= tm.neg) mod = 'neg';
  if (t >= tm.an3) mod = 'analiz';
  if (t >= tm.neg3) mod = 'neg';
  if (t >= tm.titre && t < tm.titre + 0.46) mod = 'poz';   // cihaz bir an ters söyler (bir kez)
  if (t >= tm.sifir) mod = 'bos';
  const nab = Math.max(H.nabiz(t, tm.poz), H.nabiz(t, tm.neg), H.nabiz(t, tm.neg3), H.nabiz(t, tm.titre), H.nabiz(t, tm.titre + 0.46));
  const sars = H.sars(t, tm.titre, 0.5, 9) + H.sars(t, tm.tak1, 0.3, 12) * 0.5;
  // pipet (Defne): uç noktası
  const q = [[tm.ins1 - 0.3, GIZ], [tm.ins1 + 0.36, BEK, 0.4]];
  const ekle = (R, N) => R.forEach((r, i) => q.push([r - 0.39, dip(N[i]), 0.26], [r - 0.29, dip(N[i]), 0], [r - 0.02, HUNI, 0.27], [r + 0.1, HUNI, 0]));
  ekle(tm.R1, MIX1); q.push([tm.R1[3] + 0.52, BEK, 0.38]);
  ekle(tm.R2, MIX2); q.push([tm.R2[2] + 0.52, BEK, 0.38]);
  ekle(tm.R3, MIX3); q.push([tm.R3[1] + 0.52, BEK, 0.38]);
  const uc = yolAt(t, q);
  let dolu = 0; const damlalar = [];
  for (const r of [...tm.R1, ...tm.R2, ...tm.R3]) {
    dolu = Math.max(dolu, W(t, r - 0.37, 0.08) * (1 - W(t, r - 0.02, 0.08)));
    const u = seg(t, r, 0.14); if (u > 0 && u < 1) damlalar.push([HUNI[0], lerp(HUNI[1] + 8, CZ.y - 14, u * u)]);
  }
  return { cihaz: { mod, seviye, sars, nab }, uc, dolu, damlalar, pipetVar: t >= tm.ins1 - 0.3 && t < tm.necK + 0.1 };
}

// ═══════════════════════════ Tezgâh planı ═══════════════════════════
function tezgahZemin(K) {
  const { ctx } = K;
  K.rect(-400, -400, 1880, 1380, DUVAR, 0, 0);
  ctx.save(); ctx.globalAlpha = 0.55;
  for (let x = -380; x < 1480; x += 124) K.line(x, -400, x, 978, 4, DUVAR2);
  for (let y = 110; y < 978; y += 124) K.line(-400, y, 1480, y, 4, DUVAR2);
  ctx.restore();
  K.rect(-400, 978, 1880, 1900, TEZ, 0, 0);
  K.line(-400, 978, 1480, 978, LW, INK);
  K.rect(-400, 1560, 1880, 44, TEZ2, LW, 0); K.rect(-400, 1604, 1880, 900, GOVDE, LW, 0);
  for (const x of [60, 560]) { K.rect(x, 1660, 440, 300, '#5B8581', LW * 0.7, 8); K.rect(x + 170, 1694, 100, 20, PAL.metal, LW * 0.5, 6); }
  const r = H.mulberry32(213);
  ctx.save(); ctx.globalAlpha = 0.6;
  for (let i = 0; i < 30; i++) { const x = -40 + r() * 1160, y = 1010 + r() * 520; K.line(x, y, x + 34 + r() * 30, y, 4, TEZ2); }
  ctx.restore();
}
function insert(K, t, S) {
  const { ctx } = K, { tm } = S, m = tezgahAt(t, tm);
  ctx.save(); ctx.translate(IOX, 0);
  tezgahZemin(K);
  raf(K);
  if (t >= tm.ins3 - 0.05 && t < tm.necK2 + 0.1) {   // Necmi'nin eli: tornavidanın sapıyla cihazın yanına vurur
    const gir = W(t, tm.ins3 + 0.02, 0.3), vur = Math.max(H.nabiz(t, tm.tak1 - 0.1, 0.24), H.nabiz(t, tm.titre - 0.14, 0.24));
    const el = [lerp(-120, 98, gir) + 22 * vur, 1150 + 4 * vur], d = kol(K, NC, el, [-420, 1135]);
    tornavida(K, el, 0);
    yumruk(K, NC, el, d);
  }
  cihaz(K, t, m.cihaz);
  for (const d of m.damlalar) H.damla(K, d[0], d[1], 8, '#8CC5C5');
  if (m.pipetVar) {   // Defne'nin eli: lastik başlıktan tutar
    const el = [m.uc[0], m.uc[1] - 146], d = kol(K, DF, el, [560, -80]);
    yumruk(K, DF, el, d);
    pipet(K, m.uc, m.dolu);
    ctx.save(); ctx.lineCap = 'round'; H.strokeLine(ctx, [el[0] - 30, el[1] + 4], [el[0] + 6, el[1] + 14], 27, INK); H.strokeLine(ctx, [el[0] - 30, el[1] + 4], [el[0] + 5, el[1] + 14], 18, H.CARDS[DF].skin); ctx.restore();   // başparmak
  }
  ctx.restore();
}

// ═══════════════════════════ Liste planı: yedi boş satır ═══════════════════════════
const SATIR = i => 752 + i * 70;
function liste(K, t, S) {
  const { ctx } = K, { tm } = S;
  ctx.save(); ctx.translate(LOX, 0);
  K.rect(-400, -400, 1880, 2800, TEZ, 0, 0);
  const r = H.mulberry32(2130);
  ctx.save(); ctx.globalAlpha = 0.6;
  for (let i = 0; i < 60; i++) { const x = -40 + r() * 1160, y = 300 + r() * 1500; K.line(x, y, x + 34 + r() * 30, y, 4, TEZ2); }
  ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.25; K.rect(182, 554, 740, 716, INK, 0, 22); ctx.restore();
  K.rect(170, 540, 740, 716, AHSAP2, LW, 22);
  K.rect(196, 596, 688, 638, PAL.cream, LW * 0.7, 8);
  K.rect(430, 518, 220, 66, PAL.metal, LW, 12); K.rect(480, 534, 120, 22, PAL.metalDark, LW * 0.5, 8);
  K.text('TEST PLANI', 540, 676, 52, INK, 900);
  for (let i = 0; i < 7; i++) { const y = SATIR(i); K.text(`${i + 1}. TEST`, 312, y, 46, INK, 800); K.line(440, y + 8, 846, y + 8, 5, '#B9B4A8'); }
  // Hikmet Bey'in parmağı: yedi satıra sırayla dokunur (sağdan girer)
  if (t < tm.kalemGir + 0.5) {
    const q = [[tm.liste - 0.1, [1010, 560]], [tm.tik[0], [872, SATIR(0) - 8], 0.3]];
    for (let i = 1; i < 7; i++) q.push([tm.tik[i], [872, SATIR(i) - 8], 0.17]);
    q.push([tm.tik[6] + 0.25, [872, SATIR(6) - 8], 0], [tm.tik[6] + 0.7, [1130, 1010], 0.4]);
    const p = yolAt(t, q);
    let kalk = 0; for (const tt of tm.tik) kalk = Math.max(kalk, Math.sin(Math.PI * seg(t, tt - 0.17, 0.17)));
    parmakEl(K, HK, [p[0] + 16 * kalk, p[1] - 6 * kalk], [1500, 420]);
  }
  // Defne'nin eli: kalemle ilk satırın başına gelir, yazmaz (liste hep boş)
  if (t >= tm.kalemGir - 0.05) {
    const g = W(t, tm.kalemGir, 0.42), tk = 0.5 + 0.5 * Math.sin(TAU * Math.max(0, t - tm.kalemGir - 0.5) / 0.9);
    const el = kar([-130, 770], [112 + 8 * tk * g, 772], g), d = kol(K, DF, el, [-520, 800]);
    kalem(K, el, -0.12, 84);
    yumruk(K, DF, el, d);
  }
  ctx.restore();
}

// ═══════════════════════════ Mekân: laboratuvar ═══════════════════════════
const ISIK = { ...M.ISIK.gunduz };
function oda(K, t) {
  const { ctx } = K;
  M.oda(K, { x0: -900, x1: 2500, isik: ISIK, duvar: 'fayans', zemin: 'karo' });
  // havalandırma pervanesi (döngü)
  const fx = 356, fy = 1000, a = TAU * t / 2.4;
  K.rect(fx - 74, fy - 74, 148, 148, '#DDE6E2', LW, 14); K.circ(fx, fy, 58, '#1C3638', LW * 0.8);
  ctx.save(); ctx.translate(fx, fy); ctx.rotate(a);
  for (let i = 0; i < 3; i++) { ctx.rotate(TAU / 3); K.poly([[0, -6], [48, -18], [50, 6], [0, 6]], PAL.metal, LW * 0.5); }
  ctx.restore(); K.circ(fx, fy, 11, PAL.mustard, LW * 0.6);
  M.duvarSaati(K, 655, 1000, 46, 10.4 + t / 60, t);
  // sağ duvarda dolap
  K.rect(960, 780, 330, 420, '#DDE6E2', LW, 10); K.line(1125, 790, 1125, 1190, LW * 0.7, INK);
  K.circ(1100, 1000, 9, PAL.metalDark, LW * 0.5); K.circ(1150, 1000, 9, PAL.metalDark, LW * 0.5);
  K.rect(-320, 780, 300, 420, '#DDE6E2', LW, 10); K.line(-170, 790, -170, 1190, LW * 0.7, INK);
}
// Geniş planda tezgâh: üstü kameraya yatık; raf ve cihaz aynı çizimle, küçültülerek
const TZ = { fy: 1300, ny: 1640, fx0: 20, fx1: 1010, nx0: -60, nx1: 1090 };
function tezgahGenis(K, t, S) {
  const { ctx } = K, { fy, ny, fx0, fx1, nx0, nx1 } = TZ, m = tezgahAt(t, S.tm);
  K.rect(nx0 - 6, ny, nx1 - nx0 + 12, 520, GOVDE, LW, 8);
  for (const x of [nx0 + 80, 540 + 40]) { K.rect(x, ny + 70, 390, 330, '#5B8581', LW * 0.7, 8); K.rect(x + 150, ny + 100, 90, 18, PAL.metal, LW * 0.5, 6); }
  K.poly([[fx0, fy], [fx1, fy], [nx1 + 12, ny], [nx0 - 12, ny]], TEZ, LW);
  K.rect(nx0 - 12, ny, nx1 - nx0 + 24, 34, TEZ2, LW, 6);
  ctx.save(); ctx.translate(GO[0], GO[1]); ctx.scale(GK, GK); ctx.translate(-500, -(RAF_A - SH));
  raf(K); cihaz(K, t, m.cihaz);
  ctx.restore();
}
// Defne'nin önlüğü (sahneye özgü giysi; kimlik kartı değişmez): boyundan askılı beyaz önlük, göğüs cebi
function onluk(K, p) {
  const n = H.eklem(DF, p, 'neck'), pl = H.eklem(DF, p, 'pelvis'), s = p.s, { ctx } = K;
  const x = lerp(n[0], pl[0], 0.5), top = n[1] + 0.2 * s, bel = pl[1] - 0.3 * s, alt = pl[1] + 0.42 * s;
  ctx.save(); ctx.lineCap = 'round';
  K.line(x - 0.15 * s, top + 4, n[0] - 0.09 * s, n[1] + 0.04 * s, 5, INK); K.line(x + 0.15 * s, top + 4, n[0] + 0.09 * s, n[1] + 0.04 * s, 5, INK);
  K.poly([[x - 0.17 * s, top], [x + 0.17 * s, top], [x + 0.19 * s, bel], [x + 0.26 * s, bel + 0.05 * s], [x + 0.27 * s, alt], [x - 0.27 * s, alt], [x - 0.26 * s, bel + 0.05 * s], [x - 0.19 * s, bel]], '#F6F3EA', LW * 0.8);
  K.rect(x + 0.03 * s, top + 0.1 * s, 0.11 * s, 0.1 * s, '#E6E0D2', LW * 0.5, 5);
  ctx.restore();
}

// ═══════════════════════════ Sayaç ve soru panosu ═══════════════════════════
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
// Düşünme süresinde iki soru yazıyla: sayacın altında kâğıt pano; maddeler 0,3 sn arayla girer, okunurken kıpırdamaz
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
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    a1: T('a1'), a2: T('a2'), a2p: T('a2p'), a2n: T('a2n'), a2b: T('a2b'), c1: T('c1'), c1s: T('c1>'), h1: T('h1'), h1s: T('h1>'),
    a3: T('a3'), a3kesin: T('a3:7'), q1: T('q1'), q1defne: T('q1:1'), q2: T('q2'), q2on: T('q2:1'),
    arizali: T('c1:2'), hic: T('c1:9'), degis: T('h1:14'),
  };
  tm.ins1 = T('a1:6') - 0.09;                                     // "…aradığımız madde var": tezgâh planı
  tm.R1 = [-0.45, 0.3, 1.05, 1.8].map(d => tm.a2 + d);            // 1. karışım: damlaların huniye düştüğü anlar
  tm.an1 = tm.R1[3] + 0.2;
  tm.poz = T('a2p:3') - 0.04;                                     // "pozitif"
  tm.R2 = [0.75, 1.45, 2.15].map(d => T('a2p:3') + d);            // 2. karışım
  tm.an2 = tm.R2[2] + 0.2;
  tm.neg = Math.max(T('a2n:2') - 0.04, tm.an2 + 0.3);             // "negatif"
  tm.R3 = [0.55, 1.3].map(d => tm.a2b + d);                       // a2b: 7 ve 16'dan yeniden damla alınır
  tm.an3 = tm.R3[1] + 0.2; tm.neg3 = tm.an3 + 0.75;
  tm.necK = tm.c1 - 0.15;
  tm.ins3 = T('c1:3') - 0.1;                                      // "Testlerin en fazla biri…": cihaz
  tm.tak1 = T('c1:3') + 0.3;
  tm.titre = T('c1:7') - 0.04;                                    // "yanlış": ekran bir kez ters döner
  tm.necK2 = tm.hic - 0.1;
  tm.hikK = tm.h1 - 0.16; tm.sifir = tm.hikK;
  tm.liste = T('h1:4') - 0.08;                                    // "Hangi teste…": yedi boş satır
  tm.tik = [0, 1, 2, 3, 4, 5, 6].map(i => T('h1:4') + 0.32 + i * (T('h1:8') + 0.35 - T('h1:4') - 0.32) / 6);
  tm.kalemGir = T('h1:10') - 0.3;                                 // "baştan": Defne'nin kalemi gelir
  tm.iki = T('h1:12') - 0.08;                                     // "sonuçlara bakıp değiştirmek yok"
  tm.defK = tm.a3 - 0.13;
  tm.hikQ = tm.q1 - 0.15;
  tm.necQ = tm.q2 - 0.14;
  const INS = [1, IOX + 540, 960];
  const KAM = {
    genis: kam([480, BAS[HK][1]], [540, 664], 0.84),
    hik: kam([X[HK] + 30, BAS[HK][1]], [505, 800], 1.42),
    nec: kam([X[NC] - 12, BAS[NC][1]], [505, 800], 1.42),
    iki: kam([(X[DF] + X[HK]) / 2, BAS[DF][1] - 30], [505, 770], 1.42),
    def: kam([X[DF] + 10, BAS[DF][1]], [505, 770], 1.42),
    sayac: kam([480, BAS[HK][1]], [540, 1075], 0.92),
  };
  tm.KAM = KAM;
  const film = H.sahneler([
    { id: 'genis', t0: 0, cam: [[0, ...KAM.genis]], itme: [1.05, 600, 1000] },
    { id: 'ins1', ins: 'tez', t0: tm.ins1, cam: [[0, ...INS], [tm.a2p - 0.2, 1.03, IOX + 540, 962], [tm.a2b - 0.25, 1.05, IOX + 530, 962]], itme: [1.03, 540, 1100] },
    { id: 'nec', t0: tm.necK, cam: [[0, ...KAM.nec]], itme: [1.03, 505, 800] },
    { id: 'ins3', ins: 'tez', t0: tm.ins3, cam: [[0, 1.08, IOX + 505, 1150 - (1130 - 960) / 1.08]], itme: [1.03, 630, 1150] },
    { id: 'nec2', t0: tm.necK2, cam: [[0, KAM.nec[0] * 1.03, KAM.nec[1], KAM.nec[2]]], itme: [1.03, 505, 800] },
    { id: 'hik', t0: tm.hikK, cam: [[0, ...KAM.hik]], itme: [1.03, 505, 800] },
    { id: 'liste', ins: 'liste', t0: tm.liste, cam: [[0, 1, LOX + 540, 960]], itme: [1.035, 540, 900] },
    { id: 'iki', t0: tm.iki, cam: [[0, ...KAM.iki]], itme: [1.03, 505, 800] },
    { id: 'def', t0: tm.defK, cam: [[0, ...KAM.def]], itme: [1.04, 505, 770] },
    { id: 'hikq', t0: tm.hikQ, cam: [[0, KAM.hik[0], KAM.hik[1] - 60, KAM.hik[2]]], itme: [1.04, 505, 800] },
    { id: 'necq', t0: tm.necQ, cam: [[0, ...KAM.nec]], itme: [1.04, 505, 800] },
    { id: 'sayac', t0: cd0, cam: [[0, ...KAM.sayac]] },
    { id: 'buldum', t0: tm.buldum - 0.05, cam: [[0, ...KAM.def]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/zoom|aynı hedef|sert kesme sayısı/.test(w)) console.error('sahne uyarısı: ' + w);
  return { tm, film, tl, tlA: { ...tl, lines: [] } };
}

// ═══════════════════════════ draw ═══════════════════════════
function itme(cam, u, z, ax, ay) {
  const z0 = cam.zoom, z1 = z0 * (1 + (z - 1) * u), wx = cam.cx + (ax - 540) / z0, wy = cam.cy + (ay - 960) / z0;
  cam.zoom = z1; cam.cx = wx - (ax - 540) / z1; cam.cy = wy - (ay - 960) / z1;
}
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.006,
  kamera(cam, t, B) {
    const { tm } = S, sc = B.sc;
    if (sc.itme) itme(cam, clamp01((t - sc.t0) / Math.min(8, (sc.t1 ?? tm.end) - sc.t0)), sc.itme[0], sc.itme[1], sc.itme[2]);
    if (sc.id === 'sayac') itme(cam, clamp01((t - tm.cd0) / 10), 1.07, 540, 1150);
    if (sc.id === 'buldum') itme(cam, clamp01((t - tm.buldum) / 6), 1.06, 505, 770);
  },
  dunya(K, t, B) { if (B.sc.ins === 'tez') insert(K, t, S); else if (B.sc.ins === 'liste') liste(K, t, S); else sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, ins = !!B.sc.ins;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    if (B.sc.id === 'sayac') sorular(K, t, tm, ep.sorular || [], B.top + 106);
    if (t < tm.end && !(t >= tm.cd0 - 0.05 && t < tm.buldum - 0.05))
      H.altyazi(K, S.tl, t, B.cam, ins ? {} : B.heads, { y: B.sc.id === 'genis' ? 1304 : 1290, kuyruksuz: ins || B.sc.id === 'genis' });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

// ——— Geniş plan ve yakın planlar: laboratuvar. Soldan sağa Necmi, Defne, Hikmet; önde tezgâh ———
const bakF = (h, q, kx = 380, ky = 420) => [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / kx)), Math.max(-0.3, Math.min(0.55, (q[1] - h[1]) / ky))];
const KAMERA = [0, 0.02], CIHAZ_G = genisNokta([540, 1160]);
function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tl;
  oda(K, t);
  const sayacta = id === 'sayac', son = id === 'buldum';
  const np = ayakta(NC, { expr: IF.merak }), nO = { heads };
  const dp = ayakta(DF, { expr: IF.tebessum }), dO = { heads };
  const hp = ayakta(HK, { expr: IF.notr }), hO = { heads };
  const asagi = (k, p, sd) => H.elYeri(k, p, sd, 'asagi');
  // eşyalar: Necmi tornavida → 17 numaralı şişe; Defne pipet → pano + kalem; Hikmet pano (listeyi verene kadar)
  let torn = null, sise17 = null, pip = null, dPano = null, dKalem = null, hPano = null, hParmak = false;

  if (id === 'genis') {
    // kanca: Defne eliyle rafı baştan sona gösterir (0,3 sn'de başlar); Necmi cihaza kuşkuyla bakar; Hikmet Bey'in elinde pano
    const s = ease.state(seg(t, 0.3, 1.5));
    const el = [lerp(X[DF] - 20, X[DF] + 190, s), 1192 - 14 * Math.sin(Math.PI * s)];
    dO.R = [el, 1, 'B']; dO.L = [[X[DF] - 116, 1150], 1, 'B']; pip = -0.1;
    dp.expr = IF.tebessum; dp.head.look = t < 0.28 ? KAMERA : bakF(BAS[DF], [el[0], 1160]);
    nO.R = [[X[NC] + 108, 1250], 1, 'B']; torn = 0.2;
    np.expr = IF.suphe; np.head.look = bakF(BAS[NC], CIHAZ_G);
    hO.R = [[X[HK] + 118, 1250], 1, 'B']; hPano = 0.1;
    hp.expr = IF.ciddi; hp.head.look = bakF(BAS[HK], BAS[DF]);
  }
  if (id === 'nec' || id === 'nec2') {
    // "Ama cihaz arızalı." (başını sallar, tornavidayla cihazı gösterir) · "hiç yanılmayabilir de." (omuz silker)
    const ilk = id === 'nec';
    const k = ilk ? pIn(t, tm.necK + 0.02, tm.ins3 - 0.05, 0.25, 0.1) : 0;
    nO.R = [kar([X[NC] + 108, 1250], [X[NC] + 135, 1195], ilk ? 1 : 0), 1, 'B']; torn = ilk ? 0.5 + 0.14 * Math.sin(TAU * (t - tm.arizali) / 0.5) * pIn(t, tm.arizali - 0.1, tm.arizali + 0.9, 0.15) : 0.9;
    np.expr = ilk ? IF.suphe : (t < tm.hic + 0.5 ? IF.merak : IF.tebessum);
    np.head.look = ilk ? [0.26 * Math.sin(TAU * (t - tm.c1) / 0.55) * k, 0.04] : KAMERA;
    if (!ilk) H.omuzSilk(np, t, tm.hic + 0.1, 0.8);
  }
  if (id === 'hik') {
    // "Yedi test hakkın var.": panoyu kaldırır, sonra tezgâha indirir
    const k = pIn(t, tm.h1 - 0.05, tm.liste - 0.32, 0.34, 0.3);
    hO.R = [kar([X[HK] + 118, 1250], [X[HK] + 168, 1135], k), 1, 'B']; hPano = lerp(0.1, -0.06, k);
    hp.expr = IF.ciddi; hp.head.look = t < tm.h1 + 0.9 ? bakF(BAS[HK], BAS[DF]) : KAMERA;
  }
  if (id === 'iki') {
    // "sonuçlara bakıp değiştirmek yok.": Hikmet Bey parmak sallar; pano ve kalem Defne'de
    const g = W(t, tm.iki + 0.02, 0.25), sal = pIn(t, tm.degis - 0.1, tm.h1s + 0.1, 0.15, 0.2);
    hp.armR = { sh: lerp(hp.armR.sh, 150 + 9 * sal * Math.sin(TAU * (t - tm.degis) / 0.44), g), el: lerp(hp.armR.el, -8, g) }; hParmak = g > 0.7;
    hp.expr = IF.ciddi; hp.head.look = bakF(BAS[HK], BAS[DF]);
    dO.L = [[X[DF] - 85, 1236], 1, 'B']; dPano = -0.1; dO.R = [[X[DF] + 86, 1240], 1, 'B']; dKalem = -1.1;
    dp.expr = IF.tebessum; dp.head.look = bakF(BAS[DF], BAS[HK]);
    H.onayla(dp, t, tm.h1s - 0.25, 1, 0.42);
  }
  if (id === 'def' || son) {
    // "Olsun. Cihaz yanlış söylese de maddeli numuneyi kesin bulurum.": kalemi kaldırır
    const k = son ? 1 : W(t, tm.a3kesin - 0.2, 0.3);
    dO.L = [[X[DF] - 85, 1236], 1, 'B']; dPano = -0.1;
    dO.R = [kar([X[DF] + 86, 1240], [X[DF] + 138, 1125], k), 1, 'B']; dKalem = lerp(-1.1, -1.5, k);
    dp.expr = son ? IF.gulus : t < tm.a3 + 0.45 ? IF.tebessum : IF.emin; dp.head.look = KAMERA;
    if (!son) H.onayla(dp, t, tm.a3kesin + 0.25, 1, 0.4);
    hp.expr = IF.sinsi; hp.head.look = bakF(BAS[HK], BAS[DF]);
  }
  if (id === 'hikq') {
    // "Sizce Defne bunu nasıl başarır?": kameraya; "Defne"de onu gösterir
    const g = W(t, tm.q1defne - 0.15, 0.3);
    hp.armL = { sh: lerp(hp.armL.sh, 86, g), el: lerp(hp.armL.el, 8, g) };
    hp.expr = IF.sinsi; hp.head.look = KAMERA;
    dO.L = [[X[DF] - 85, 1236], 1, 'B']; dPano = -0.1; dO.R = [[X[DF] + 86, 1240], 1, 'B']; dKalem = -1.1;
    dp.expr = IF.emin; dp.head.look = KAMERA;
  }
  if (id === 'necq' || sayacta) {
    // "Numune on yedi tane olsaydı…": Necmi "on yedi"de 17 numaralı şişeyi kaldırır
    const g = sayacta ? 1 : W(t, tm.q2on - 0.34, 0.32), u = t - tm.cd0;
    const el = kar(asagi(NC, np, 'R'), [X[NC] + 176, sayacta ? 1185 : 1150], g);
    nO.R = [el, 1, 'B']; sise17 = g > 0.02 ? (sayacta ? 0.14 * Math.sin(TAU * u / 2.6) : 0.04) : null;
    np.expr = sayacta ? (u < 4.8 ? IF.dusun : IF.dusun2) : IF.merak;
    np.head.look = sayacta ? [0.3 + 0.2 * Math.sin(TAU * u / 4.4 + 0.5), 0.12 + 0.1 * Math.sin(TAU * u / 3.1)] : KAMERA;
  }
  if (sayacta) {   // düşünme süresi: sahne durmaz
    const u = t - tm.cd0, tk = Math.sin(Math.PI * seg((u + 0.4) % 1.3, 0, 0.3));
    dO.L = [[X[DF] - 52, 1262], 1, 'B']; dPano = -0.06;
    dO.R = [[X[DF] + 84, 1222 + 16 * tk], 1, 'B']; dKalem = 2.45;
    dp.expr = IF.tebessum; dp.head.look = [0.3 * Math.sin(TAU * u / 5.1 + 2.2), -0.02 + 0.06 * Math.sin(TAU * u / 2.9)];
    const ce = W(t, tm.cd0 + 0.5, 0.4);
    hp.armR = { sh: lerp(hp.armR.sh, 18, ce), el: lerp(hp.armR.el, -168, ce) };
    hp.expr = u < 5.4 ? IF.dusun : IF.dusun2; hp.head.look = [0.26 * Math.sin(TAU * u / 3.8 + 1.1), 0.02 + 0.1 * Math.sin(TAU * u / 2.7)];
    if (u > 6.2) H.onayla(hp, t, tm.cd0 + 6.3, 1, 0.5);
  }
  if (son) dp.y -= H.buldumHop(t, tm.buldum, 46);

  // ——— çizim: karakterler (tezgâhın arkasında) → tezgâh, raf, cihaz ———
  if (!/^def|^buldum|^hik|^iki/.test(id)) {
    const n = oyna(K, t, tl, NC, np, nO);
    if (torn != null) { tornavida(K, n.handR, torn); n.tut('R'); }
    if (sise17 != null) { sise(K, n.handR[0] + 4, n.handR[1] - 26, 17, { rot: sise17 }); n.tut('R'); }
  }
  if (!/^nec|^hik/.test(id)) {
    const d = oyna(K, t, tl, DF, dp, dO);
    onluk(K, dp);
    if (dPano != null) { panoArka(K, [d.handL[0] + 34, d.handL[1] - 30], dPano); d.tut('L'); }
        if (pip != null) { pipet(K, [d.handL[0] + 150 * Math.sin(pip) * -1, d.handL[1] + 150 * Math.cos(pip)], 0, pip); d.tut('L'); d.tut('R'); }
    if (dKalem != null) { kalem(K, d.handR, dKalem); d.tut('R'); }
    if (son) H.buldumIsin(K, t, tm.buldum, H.eklem(DF, dp, 'head'), { son: tm.proof, k: dp.s / 245 });
  }
  if (!/^nec|^def|^buldum/.test(id)) {
    const h = oyna(K, t, tl, HK, hp, hO);
    if (hPano != null) { panoArka(K, [h.handR[0] + 10, h.handR[1] - 44], hPano); h.tut('R'); }
    if (hParmak) h.parmak('R', 1, { yon: -Math.PI / 2 });
  }
  if (id === 'genis' || sayacta) tezgahGenis(K, t, S);   // tek kişilik yakın planlarda tezgâh kadraja girmez
}
