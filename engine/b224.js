// Bölüm 224 · BEŞ ÇİZGİLİ CETVEL (v4 "hikâye" dili, şartlı ölçü bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_224_v5.md).
// Logline: Hikmet Bey marangoz Necmi'den yalnız beş çizgisi olan ama her tam santimetreyi ölçen bir cetvel ister.
// 14 Ara düzeltme: q1 Hikmet Bey'de (Necmi'ye sorar), tat n1 "Bu iş pahalıya patlar, Hikmet Bey." + Hikmet Bey'in kalkan kaşı.
// Kurgu: tek mekân, Necmi'nin atölyesi. Önde boydan boya tezgâh; arkasında solda Hikmet Bey (müşteri), ortada Necmi (atölye önlüğü,
// kulağında kalem), sağda Defne. Tezgâhta çizgisiz, uzun, açık renk tahta şerit. Şartlar oynanır, çözüm oynanmaz.
// GÖSTERME (belge, bağlayıcı):
//  · Necmi'nin şeridinde hiçbir karede birden fazla çizgi yok: c1'de şeridin SAĞ UCUNA tek çizgi çekilir, başka çizgi yok.
//  · 9 sayısı, herhangi bir çözüm yerleşimi, çizgi arası mesafe listesi, şeridin boyunu belli eden ölçü YOK.
//    Şeritte ölçü/rakam yok; Hikmet Bey'in eski cetveli rakamsız (yalnız santim çentikleri) ve şeritten ayrı renkte (sarı).
//    Sayaç rakamsız (dilim + nabız): ekranda 10→1 sayısı dolaşmaz.
//  · Ekrandaki tek rakamlar örnek şartın kendisi: "3", "6", "3 cm" (h2, eski cetvelin üstünde).
//  · Sayaçta kimse şeride dokunmaz, kalem şeridin üstünde gezinmez (konum ima edilmez).
// Yan karakter yok. Necmi'nin önlüklü hâli `b224_usta` kartıdır (Necmi'nin kendisi; yalnız gövde rengi önlük).
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2, D2R = Math.PI / 180;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Karakter kartları ═══════════════════════════
const HK = 'hikmet', DF = 'defne', NC = 'b224_usta';
if (!H.CARDS[NC]) {
  const nc = H.CARDS.necmi;
  // Necmi (aynı oran, yüz, saç) + marangoz önlüğü: gövde zeytin yeşili kanvas
  H.CARDS[NC] = { ...nc, key: NC, torso: { ...nc.torso, color: '#5E6B45', shade: '#4C5737' }, features: nc.features.filter(f => f !== 'cardigan') };
}
const SC = { [HK]: 250, [DF]: 245, [NC]: 225 };

// Ağzı kapalı ifadeler (yalnız konuşanın ağzı oynar)
const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  emin: { brow: 0.09, browTilt: -0.08, eye: 1.06, pupil: 0.9, curve: 0.34, open: 0, w: 0.95 },
  sinsi: { brow: 0.08, browTilt: 0.06, eye: 0.8, pupil: 1, curve: 0.42, open: 0, w: 1.0 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.9, pupil: 1, curve: 0.46, open: 0, w: 1.0 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  dikkat: { brow: 0.03, browTilt: 0.12, eye: 0.92, pupil: 1, curve: 0.12, open: 0, w: 0.85 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  dusun2: { brow: 0.05, browTilt: 0.25, eye: 0.9, pupil: 1, curve: -0.06, open: 0, w: 0.8 },
  kas: { brow: 0.17, browTilt: -0.14, eye: 1.12, pupil: 0.82, curve: -0.02, open: 0, w: 0.8 },   // Hikmet Bey'in kalkan kaşı (n1'e tepki)
};

// ═══════════════════════════ Ölçüler (dünya) ═══════════════════════════
const X = { [HK]: 175, [NC]: 650, [DF]: 1100 };
const TZ = { fy: 1236, ny: 1440, fx0: -420, fx1: 1560, nx0: -480, nx1: 1620, on: 112 };   // tezgâh: üst yüz (perspektif) + ön yüz
const SR = { L: 370, d: 30, th: 11, rest: [665, 1273], kalk: [650, 1182] };              // şerit: boy, üst yüz derinliği, kalınlık
const CIZ = SR.L / 2 - 9;                                                                  // tek çizginin şerit üstündeki yeri (sağ uç)
const CT = { cm: 15, n: 30, d: 18, th: 6, x0: 40, y: 1238 };                               // Hikmet Bey'in eski cetveli (rakamsız)
const KALEM0 = [870, 1247];                                                                 // tezgâhtaki kurşun kalem
const ISIK = { ...M.ISIK.gunduz };
const AHSAP = '#8A5A33', AHSAP2 = '#B98A56', CAM = '#E9C98E', CAM2 = '#C9A267';

// ═══════════════════════════ Nesneler ═══════════════════════════
// Tahta şerit: merkez c, açı a; cizgi 0..1 (sağ uçtaki tek çizginin çizilmiş oranı)
function seritCiz(K, [cx, cy], a = 0, cizgi = 0) {
  const { ctx } = K, L = SR.L, d = SR.d, th = SR.th;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(a);
  K.poly([[-L / 2 - 4, d / 2], [L / 2 + 4, d / 2], [L / 2 + 4, d / 2 + th], [-L / 2 - 4, d / 2 + th]], CAM2, LW * 0.7);
  K.poly([[-L / 2, -d / 2], [L / 2, -d / 2], [L / 2 + 4, d / 2], [-L / 2 - 4, d / 2]], CAM, LW * 0.7);
  ctx.save(); ctx.globalAlpha = 0.28; ctx.lineCap = 'round';
  for (const [y, k] of [[-5, 0.7], [3, 1.1]]) { ctx.beginPath(); ctx.moveTo(-L / 2 + 16, y); for (let x = -L / 2 + 16; x <= L / 2 - 16; x += 20) ctx.lineTo(x, y + 1.6 * Math.sin(x * 0.031 * k + y)); ctx.lineWidth = 2; ctx.strokeStyle = '#9C7442'; ctx.stroke(); }
  ctx.restore();
  if (cizgi > 0) { ctx.lineCap = 'round'; H.strokeLine(ctx, [CIZ, -d / 2 + 2], [CIZ + 4 * cizgi, -d / 2 + 2 + (d - 4) * cizgi], 4.2, '#33363A'); }
  ctx.restore();
}
const seritUc = (c, a, s) => [c[0] + Math.cos(a) * s * SR.L / 2, c[1] + Math.sin(a) * s * SR.L / 2];
// Eski cetvel: sarı, rakamsız; santim çentikleri (5'te bir uzun), yarım santim kısa çentik. x0: 0 noktası
function cetvelCiz(K, x0, y, a = 0) {
  const { ctx } = K, L = CT.cm * CT.n, d = CT.d;
  ctx.save(); ctx.translate(x0, y); ctx.rotate(a);
  K.poly([[-4, d], [L + 4, d], [L + 4, d + CT.th], [-4, d + CT.th]], '#C99A2E', LW * 0.6);
  K.poly([[0, 0], [L, 0], [L + 4, d], [-4, d]], '#F2C84B', LW * 0.6);
  ctx.lineCap = 'butt';
  for (let i = 1; i < CT.n * 2; i++) { const x = i * CT.cm / 2, cm = i % 2 === 0, bes = i % 10 === 0; K.line(x, 1.5, x + 0.5, (bes ? 0.62 : cm ? 0.46 : 0.26) * d, cm ? 1.6 : 1.1, INK); }
  ctx.restore();
}
const cmNokta = (x0, y, n) => [x0 + n * CT.cm + 0.3, y + 3];
// Kurşun kalem (uc: tip noktası, aci: kalemin yönü uçtan arkaya)
function kalemCiz(K, uc, aci, boy = 58) {
  const { ctx } = K, e = [uc[0] + Math.cos(aci) * boy, uc[1] + Math.sin(aci) * boy], m = [uc[0] + Math.cos(aci) * 11, uc[1] + Math.sin(aci) * 11];
  ctx.save(); ctx.lineCap = 'round';
  H.strokeLine(ctx, m, e, 13, INK); H.strokeLine(ctx, m, e, 8, '#E2B23A');
  H.strokeLine(ctx, uc, m, 9, INK); H.strokeLine(ctx, uc, m, 5, '#E9CFA4');
  K.circ(uc[0], uc[1], 2.4, '#33363A', 0);
  ctx.restore();
}
// Gönye (dekor; tezgâhta yatar)
function gonyeCiz(K, [x, y]) {
  K.poly([[x, y], [x + 118, y - 4], [x + 120, y + 10], [x + 2, y + 14]], '#9AA3A6', LW * 0.6);
  K.poly([[x - 6, y - 4], [x + 24, y - 5], [x + 26, y + 38], [x - 4, y + 40]], '#7A4A2A', LW * 0.6);
}
function cayCiz(K, x, y, t) {
  const { ctx } = K, k = 1;
  K.ell(x, y, 30, 8, '#E8E2D4', LW * 0.6);
  ctx.beginPath(); ctx.moveTo(x - 15, y - 58); ctx.quadraticCurveTo(x - 17, y - 40, x - 9, y - 28); ctx.quadraticCurveTo(x - 17, y - 12, x - 12, y - 2);
  ctx.lineTo(x + 12, y - 2); ctx.quadraticCurveTo(x + 17, y - 12, x + 9, y - 28); ctx.quadraticCurveTo(x + 17, y - 40, x + 15, y - 58); ctx.closePath();
  K.fs('#B4521E', LW * 0.7);
  ctx.fillStyle = '#F2EBDD'; ctx.fillRect(x - 13, y - 56, 26, 8);
  H.buhar(K, x, y - 66, t, { k: 0.66 * k, n: 2, ara: 18, boy: 62 });             // döngü 1: çay buharı
}
function rendeCiz(K, x, y) {
  K.poly([[x, y], [x + 150, y - 6], [x + 160, y + 26], [x + 6, y + 32]], '#A0663A', LW * 0.7);
  K.poly([[x + 52, y - 4], [x + 92, y - 6], [x + 96, y - 40], [x + 60, y - 38]], '#6E4426', LW * 0.6);
  K.circ(x + 34, y - 6, 13, '#6E4426', LW * 0.6);
}
// talaş kıvrımları (sabit liste)
const TALAS = [[1040, 1300, 0.2], [1075, 1318, 1.4], [1012, 1336, 2.6], [1110, 1290, 3.3], [300, 1404, 0.8], [338, 1418, 2.1], [-90, 1330, 1.1]];
function talasCiz(K) { const { ctx } = K; ctx.save(); ctx.lineCap = 'round'; for (const [x, y, a] of TALAS) { ctx.beginPath(); ctx.ellipse(x, y, 15, 7, a, 0.3, 5.6); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 3.6; ctx.strokeStyle = '#E7C690'; ctx.stroke(); } ctx.restore(); }

// ═══════════════════════════ Mekân: atölye ═══════════════════════════
function oda(K, t) {
  const { ctx } = K;
  M.oda(K, { x0: -1000, x1: 2400, isik: ISIK, duvar: 'duz', zemin: 'ahsap' });
  M.pencere(K, 300, 560, 250, 300, { isik: ISIK, t, manzara: 'istanbul', marti: true });          // döngü 2: martı
  // alet panosu (sağ arka): testere, çekiç, işkence. Ölçü aleti yok.
  K.rect(760, 560, 420, 250, '#C9B796', LW * 0.8, 6);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) K.circ(792 + i * 72, 590 + j * 84, 4, '#A8987A', 0);
  K.poly([[800, 640], [960, 640], [960, 690], [820, 712]], '#A9B1B3', LW * 0.6);                 // testere ağzı
  { const p = []; for (let i = 0; i <= 14; i++) p.push([820 + i * 10, i % 2 ? 712 - i * 1.6 : 704 - i * 1.6]); ctx.save(); ctx.beginPath(); p.forEach((q, i) => i ? ctx.lineTo(...q) : ctx.moveTo(...q)); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
  K.rect(946, 626, 60, 78, '#9A5A30', LW * 0.6, 18); K.rect(962, 646, 28, 34, '#C9B796', 0, 10);   // testere sapı
  K.line(1060, 610, 1060, 760, 12, '#6E4426'); K.rect(1030, 600, 62, 34, '#5A6068', LW * 0.6, 5);   // çekiç
  K.rect(1110, 620, 16, 130, '#C2412F', LW * 0.5, 4); K.rect(1098, 620, 46, 18, '#C2412F', LW * 0.5, 4); K.rect(1098, 732, 46, 18, '#C2412F', LW * 0.5, 4);   // işkence
  // tahta rafı (sol arka): üst üste yatan kalaslar
  K.rect(-380, 760, 330, 16, AHSAP, LW * 0.7, 3);
  for (const [i, c] of ['#C99A62', '#B48552', '#D8B07A', '#A8743F'].entries()) K.rect(-370 + (i % 2) * 14, 736 - i * 24, 300 - (i % 2) * 22, 22, c, LW * 0.6, 4);
  K.rect(-380, 980, 330, 16, AHSAP, LW * 0.7, 3);
  for (const [i, c] of ['#B48552', '#D8B07A', '#C99A62'].entries()) K.rect(-360 + (i % 2) * 20, 956 - i * 24, 290 - (i % 2) * 30, 22, c, LW * 0.6, 4);
}
function tezgahCiz(K, t, { kalem = true } = {}) {
  const { ctx } = K, { fy, ny, fx0, fx1, nx0, nx1, on } = TZ;
  K.rect(nx0, ny, nx1 - nx0, on, AHSAP, LW, 6);
  for (const x of [-200, 300, 800, 1300]) { K.rect(x, ny + 22, 220, 64, '#9C6A3C', LW * 0.6, 6); K.rect(x + 90, ny + 46, 40, 14, PAL.mustard, LW * 0.5, 6); }
  K.poly([[fx0, fy], [fx1, fy], [nx1, ny], [nx0, ny]], AHSAP2, LW);
  ctx.save(); ctx.globalAlpha = 0.32;
  for (const v of [0.28, 0.55, 0.8]) K.line(lerp(fx0, nx0, v) + 30, lerp(fy, ny, v), lerp(fx1, nx1, v) - 30, lerp(fy, ny, v), 4, '#86592E');
  ctx.restore();
  talasCiz(K);
  rendeCiz(K, -330, 1320);
  gonyeCiz(K, [905, 1318]);
  cayCiz(K, 1150, 1372, t);
  if (kalem) kalemCiz(K, KALEM0, -0.32, 58);
}
// Masanın arkasındaki karakterin tezgâha uzanan kolu: tezgâhtan sonra yeniden çizilir (kapsül kırpması)
function kolOnde(K, ciz, key, p, yanlar) {
  const { ctx } = K, r = 0.15 * p.s, segs = [];
  for (const sd of yanlar) {
    const a = H.eklem(key, p, 'el' + sd), b0 = H.eklem(key, p, 'hand' + sd);
    if (b0[1] < TZ.fy - 40) continue;
    const d = H.unit(a, b0), b = [b0[0] + d[0] * 0.06 * p.s, b0[1] + d[1] * 0.06 * p.s];
    segs.push([a, b, d]);
  }
  if (!segs.length) return;
  ctx.save(); ctx.beginPath();
  for (const [a, b, d] of segs) {
    const n = [-d[1], d[0]], th = Math.atan2(d[1], d[0]);
    ctx.moveTo(a[0] + n[0] * r, a[1] + n[1] * r); ctx.lineTo(b[0] + n[0] * r, b[1] + n[1] * r);
    ctx.arc(b[0], b[1], r, th + Math.PI / 2, th - Math.PI / 2, true);
    ctx.lineTo(a[0] - n[0] * r, a[1] - n[1] * r);
    ctx.arc(a[0], a[1], r, th - Math.PI / 2, th + Math.PI / 2 - TAU, true);
    ctx.closePath();
  }
  ctx.clip(); ciz(); ctx.restore();
}
// Kulaktaki kalem (Necmi'nin kostümü; hep aynı yerde)
function kulakKalem(K, p) {
  const { ctx } = K, hd = H.eklem(NC, p, 'head'), s = p.s;
  ctx.save(); ctx.translate(hd[0], hd[1]); ctx.rotate((p.head.tilt || 0) * D2R);
  kalemCiz(K, [0.5 * s, 0.14 * s], -2.0, 0.42 * s);
  ctx.restore();
}

// ═══════════════════════════ Sayaç ve soru panosu (214 düzeni, rakamsız sayaç) ═══════════════════════════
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
  K.circ(cx, y, r * 0.3 * pulse, hot ? PAL.red : INK, 0);
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + TAU * i / 10; K.line(cx + Math.cos(a) * (r - 9), y + Math.sin(a) * (r - 9), cx + Math.cos(a) * (r - 1), y + Math.sin(a) * (r - 1), 4); }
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
    if (q.ilk) K.circ(x0 + pad + 22, y - 16, 15, PAL.mustard, LW * 0.6);
    ctx.font = `700 ${fs}px Rubik`; ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.fillText(q.o, x0 + pad + num, y);
    ctx.restore(); y += lh;
  });
  ctx.restore();
}

// ═══════════════════════════ build ═══════════════════════════
const kam = ([wx, wy], [sx, sy], z) => [z, Math.round(wx - (sx - 540) / z), Math.round(wy - (sy - 960) / z)];
const on = (key, o = {}) => H.kisi(key, { x: X[key], s: SC[key], ...POZ.dur, expr: IF.notr, ...o, head: { tilt: 0, look: [0, 0.02], ...(o.head || {}) } });
const BAS = { [HK]: H.eklem(HK, on(HK), 'head'), [DF]: H.eklem(DF, on(DF), 'head'), [NC]: H.eklem(NC, on(NC), 'head') };
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    h1: T('h1'), yap: T('h1:4'), ustunde: T('h1:5'), iki: T('h1:6'), uclar: T('h1:7'), dahil: T('h1:8'), bes: T('h1:10'), h1s: T('h1>'),
    c1: T('c1'), degil: T('c1:4'), her: T('c1:6'), tam: T('c1:8'), gelecek: T('c1:10'), c1s: T('c1>'),
    h2: T('h2'), h2iki: T('h2:2'), h2uc: T('h2:5'), h2alti: T('h2:8'), h2cizgiler: T('h2:10'), h2uc2: T('h2:12'), h2s: T('h2>'),
    h3: T('h3'), art: T('h3:1'), kaydir: T('h3:3'), olculeri: T('h3:4'), toplamak: T('h3:5'), yok: T('h3:6'), h3s: T('h3>'),
    h4: T('h4'), h4cm: T('h4:1'), boyuna: T('h4:3'), kadar: T('h4:4'), olc: T('h4:8'), h4s: T('h4>'),
    n1: T('n1'), n1hik: T('n1:4'), n1s: T('n1>'), q1: T('q1'), q1kac: T('q1:6'), q1s: T('q1>'), q2: T('q2'), q2nere: T('q2:2'), q2s: T('q2>'),
  };
  tm.k = { serit: tm.ustunde - 0.14, nec: tm.h1s + 0.4, hik: tm.c1s + 0.35, ins: tm.h2iki - 0.2, kay: tm.h2s + 0.35, grup: tm.h4 - 0.3, nec3: tm.n1 - 0.2, hik2: tm.n1s + 0.15, nec2: tm.q2 - 0.2 };
  // nesne anları
  tm.kalk = 0.3; tm.indir = tm.h1s - 0.12;                       // şerit (açılış): kalkar, iner
  tm.kalemAl = tm.her - 0.55; tm.ciz0 = tm.tam - 0.02; tm.ciz1 = tm.gelecek + 0.1; tm.kalemBirak = tm.c1s - 0.2;
  tm.cetUst = tm.k.hik + 0.12; tm.cetKoy = tm.cetUst + 0.42; tm.cetIn = tm.cetKoy + 0.42;   // cetvel: el yukarı → tezgâha
  tm.kay1 = tm.art - 0.1; tm.kay2 = tm.kaydir - 0.05;                                          // art arda kaydırma (iki adım)
  tm.cetAl = tm.yok + 0.02; tm.cetGit = tm.cetAl + 0.32;                                       // h3 sonunda cetveli kaldırır
  tm.kalk2 = tm.h4 - 0.05; tm.indir2 = tm.h4s + 0.15;                                          // şerit (h4)
  const KAM = {
    genis: kam([645, BAS[HK][1]], [540, 900], 0.88),
    serit: kam([470, BAS[NC][1]], [540, 808], 1.18),
    nec: kam([600, BAS[NC][1]], [540, 812], 1.4),
    hik: kam([330, BAS[HK][1]], [540, 790], 1.22),
    ins: kam([112, 1247], [540, 860], 4.2),
    kay: kam([320, BAS[HK][1]], [520, 770], 1.18),
    grup: kam([420, BAS[NC][1]], [540, 820], 1.14),
    def: kam([875, BAS[DF][1]], [540, 832], 1.42),
    nec3: kam([620, BAS[NC][1]], [540, 820], 1.36),
    hik2: kam([300, BAS[HK][1]], [540, 800], 1.3),
    nec2: kam([600, BAS[NC][1]], [540, 828], 1.44),
    sayac: kam([640, BAS[HK][1]], [540, 1110], 0.88),
  };
  const film = H.sahneler([
    { id: 'genis', t0: 0, cam: [[0, ...KAM.genis]], itme: [1.03, 540, 1000] },
    { id: 'serit', t0: tm.k.serit, cam: [[0, ...KAM.serit]], itme: [1.03, 600, 1000] },
    { id: 'nec', t0: tm.k.nec, cam: [[0, ...KAM.nec]], itme: [1.04, 700, 1120] },
    { id: 'hik', t0: tm.k.hik, cam: [[0, ...KAM.hik]], itme: [1.03, 520, 1000] },
    { id: 'ins', t0: tm.k.ins, cam: [[0, ...KAM.ins]], itme: [1.1, 540, 860], kay: [-10, 0] },
    { id: 'kay', t0: tm.k.kay, cam: [[0, ...KAM.kay]], itme: [1.03, 520, 1000] },
    { id: 'grup', t0: tm.k.grup, cam: [[0, ...KAM.grup]], itme: [1.03, 560, 1000] },
    { id: 'nec3', t0: tm.k.nec3, cam: [[0, ...KAM.nec3]], itme: [1.03, 560, 820] },
    { id: 'hik2', t0: tm.k.hik2, cam: [[0, ...KAM.hik2]], itme: [1.03, 520, 800] },
    { id: 'nec2', t0: tm.k.nec2, cam: [[0, ...KAM.nec2]], itme: [1.03, 530, 828] },
    { id: 'sayac', t0: cd0, cam: [[0, ...KAM.sayac]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...KAM.def]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/zoom|aynı hedef|sert kesme sayısı/.test(w)) console.error('sahne uyarısı: ' + w);
  const tlD = { ...tl, lines: tl.lines.map(l => l.who === 'necmi' ? { ...l, who: NC } : l) };
  const tlS = { ...tl, lines: tl.lines.map(l => ({ ...l })) };
  for (const l of tlS.lines) { const k = film.kesmeler.find(c => c > l.t1 - 0.6 && c < l.t1 + 0.35); if (k) l.t1 = Math.min(l.t1, k - 0.32); }
  return { tm, film, tl, tlD, tlS, tlA: { ...tl, lines: [] }, KAM };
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
    if (sc.id === 'sayac') itme(cam, clamp01((t - tm.cd0) / 10), 1.07, 540, 1250);
    if (sc.id === 'buldum') itme(cam, clamp01((t - tm.buldum) / 6), 1.05, 540, 832);
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    if (id === 'sayac') sorular(K, t, tm, ep.sorular || [], B.top + 106);
    if (id === 'ins') ornek(K, t, tm, B);
    if (t < tm.end && !(t >= tm.cd0 - 0.05 && t < tm.buldum - 0.05))
      H.altyazi(K, S.tlS, t, B.cam, B.heads, { y: id === 'ins' ? 1330 : 1310, split: { h2: 5 } });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});
// Örnek şart (h2): eski cetvelde 3 ve 6 çentiği; "üç santimetre verir"de ikisinin arası ölçü çizgisi ve "3 cm"
function ornek(K, t, tm, B) {
  const x0 = cetvelX(t), p3 = B.ekr(cmNokta(x0, CT.y, 3)), p6 = B.ekr(cmNokta(x0, CT.y, 6)), yE = B.ekr([0, CT.y + CT.d + CT.th])[1];
  const yT = yE + 78, cik = tm.h2uc2 - 0.12;
  H.tag(K, t, tm.h2uc - 0.04, cik, [p3[0], yT], '3', PAL.mustard, INK, 50);
  H.tag(K, t, tm.h2alti - 0.04, cik, [p6[0], yT], '6', PAL.mustard, INK, 50);
  const v = ease.enter(seg(t, tm.h2uc2 - 0.04, 0.3));
  if (v > 0) {
    const { ctx } = K, y = yE + 34, a = [p3[0], y], b = [lerp(p3[0], p6[0], v), y];
    ctx.save(); ctx.lineCap = 'round';
    for (const [lw, c] of [[13, INK], [6, PAL.coral]]) { H.strokeLine(ctx, a, b, lw, c); for (const z of [a, b]) H.strokeLine(ctx, [z[0], y - 16], [z[0], y + 16], lw, c); }
    ctx.restore();
    H.tag(K, t, tm.h2uc2 + 0.1, 1e9, [(p3[0] + p6[0]) / 2, yE + 108], '3 cm', PAL.coral, PAL.paper, 50);
  }
}

const bakF = (h, q, kx = 380, ky = 420) => [Math.max(-0.8, Math.min(0.8, (q[0] - h[0]) / kx)), Math.max(-0.4, Math.min(0.55, (q[1] - h[1]) / ky))];
const KAMERA = [0, 0.02];
const T_HB = tm => tm.n1hik - 0.15;
const hNec = b => bakF(b, BAS[HK]);
// Şeridin durumu: { c, a, kalkik, cizgi }
function seritAt(t, tm) {
  const c0 = SR.rest, c1 = SR.kalk;
  let c = c0, u = 0;
  const yol = (a, b) => { const k = W(t, a, 0.42) - W(t, b, 0.4); return k; };
  u = Math.max(yol(tm.kalk, tm.indir), yol(tm.kalk2, tm.indir2));
  c = H.yay(c0, c1, u, 18);
  const cizgi = clamp01((t - tm.ciz0) / (tm.ciz1 - tm.ciz0));
  return { c, a: -0.025 * u, u, cizgi: t >= tm.ciz0 ? ease.state(cizgi) : 0 };
}
// Cetvelin 0 noktası (x) ve yüksekliği; görünür mü, elde mi
function cetvelX(t) { return CT.x0; }
function cetvelAt(t, tm) {
  let x0 = CT.x0, y = CT.y, gor = false, onde = false;
  if (t >= tm.k.hik && t < tm.k.grup) {
    gor = true;
    // tezgâhın arkasından yükselir (arkada çizilir), sonra tezgâha iner (önde)
    const yuk = W(t, tm.cetUst - 0.05, 0.4), in_ = W(t, tm.cetKoy, 0.42);
    y = t < tm.cetKoy ? lerp(CT.y + 110, CT.y - 70, yuk) : lerp(CT.y - 70, CT.y, in_);
    onde = t >= tm.cetKoy;
    // art arda kaydırma: iki adım sola (her adımda hafif kalkar)
    const k1 = W(t, tm.kay1, 0.32), k2 = W(t, tm.kay2, 0.32);
    x0 = CT.x0 - 62 * k1 - 62 * k2;
    y -= 12 * (H.nabiz(t, tm.kay1, 0.32) + H.nabiz(t, tm.kay2, 0.32));
    // kaldırılır ve tezgâhın arkasına iner
    if (t >= tm.cetAl) { const a = W(t, tm.cetAl, 0.3), b = W(t, tm.cetGit, 0.3); y = lerp(lerp(y, CT.y - 70, a), CT.y + 140, b); onde = t < tm.cetGit + 0.05; }
  }
  return { x0, y, gor, onde };
}
// İnsert (h2): yalnız Hikmet Bey'in iki ön kolu yukarıdan (masanın arkasından) gelir; sol işaret parmağı 3'te, sağı 6'da
function insertEller(K, t, tm) {
  const c = H.CARDS[HK], p3 = cmNokta(CT.x0, CT.y, 3), p6 = cmNokta(CT.x0, CT.y, 6);
  const a = W(t, tm.h2uc - 0.4, 0.34), b = W(t, tm.h2alti - 0.4, 0.34);
  const elL = kar([p3[0] - 22, p3[1] - 62], [p3[0] - 12, p3[1] - 22], a), elR = kar([p6[0] + 26, p6[1] - 62], [p6[0] + 12, p6[1] - 22], b);
  const bas = (t0, k) => 2.5 * Math.sin(TAU * Math.max(0, t - t0) / 1.1 + k) * W(t, t0, 0.3);
  elL[1] += bas(tm.h2uc + 0.2, 0); elR[1] += bas(tm.h2alti + 0.2, 1.7); elL[0] += 1.5 * Math.sin(TAU * t / 1.7) * a; elR[0] += 1.5 * Math.sin(TAU * t / 1.9 + 1) * b;
  const { ctx } = K; ctx.save(); ctx.lineCap = 'round';
  for (const [e, dx] of [[elL, -60], [elR, 60]]) { const o = [e[0] + dx, e[1] - 260]; H.strokeLine(ctx, o, e, 22 + 3, INK); H.strokeLine(ctx, o, e, 22, c.arm.color); }
  ctx.restore();
  H.isaret(K, HK, elL, 120, p3); H.isaret(K, HK, elR, 120, p6);
}
function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, u10 = t - tm.cd0;
  oda(K, t);
  const sr = seritAt(t, tm), ct = cetvelAt(t, tm);
  const L = seritUc(sr.c, sr.a, -1), R = seritUc(sr.c, sr.a, 1);
  const cetMerkez = [ct.x0 + CT.cm * CT.n / 2, ct.y + 8];

  // ——— Hikmet Bey (solda) ———
  const hp = on(HK, { expr: IF.emin }), hO = { heads };
  let hIsaret = null, hParmak = 0, hParmakL = null, hTut = null, hYay = 0;
  const hBakSerit = bakF(BAS[HK], [SR.rest[0], 1180]), hBakNec = bakF(BAS[HK], BAS[NC]);
  if (id === 'genis' || id === 'serit') {
    hp.expr = IF.emin; hp.head.look = t < tm.iki - 0.3 ? hBakNec : hBakSerit;
    // "iki uçtakiler": şeridin iki ucunu gösterir · "beş çizgi": beş parmak
    const g = pIn(t, tm.iki - 0.32, tm.bes - 0.3, 0.28, 0.25), f = pIn(t, tm.bes - 0.3, tm.h1s + 0.3, 0.28, 0.3);
    if (g > 0.01) { hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [330, 1120], g), g, 'B']; if (g > 0.6) hIsaret = t < tm.uclar + 0.12 ? L : R; }
    if (f > 0.01) { hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [318, 1015], f), f, 'B']; hParmak = f; }
  }
  if (id === 'nec' || id === 'nec2' || id === 'nec3') { hp.head.look = hBakNec; }
  if (id === 'hik2') {
    // tat: "pahalıya patlar"a tepki: kaşı kalkık Necmi'ye bakar, sonra soruyu Necmi'ye sorar; "kaç"ta sağ el açılır
    hp.expr = t < tm.q1 + 0.35 ? IF.kas : IF.emin; hp.head.look = hBakNec;
    hp.head.tilt = -3 * pIn(t, tm.k.hik2, tm.q1 + 0.35, 0.25, 0.3);
    // tepki: sol el yeleğin cebine (cüzdan) gider, "Olsun"da iner
    const cep = pIn(t, tm.k.hik2 + 0.05, tm.q1 + 0.45, 0.3, 0.3);
    if (cep > 0.01) hO.L = [kar(H.elYeri(HK, hp, 'L', 'asagi'), [BAS[HK][0] + 38, BAS[HK][1] + 205], cep), cep, 'A'];
    const g = pIn(t, tm.q1kac - 0.35, tm.q1s + 0.4, 0.3, 0.3);
    if (g > 0.01) hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [330, 1085], g), g, 'B'];
  }
  if (id === 'hik' || id === 'ins' || id === 'kay') {
    hp.expr = IF.emin; hp.head.look = bakF(BAS[HK], [190, 1250]);
    // sağ el cetveli taşır (yükselir, iner), bırakır
    const tasir = t < tm.cetIn + 0.1;
    if (tasir) { hO.R = [[cetMerkez[0] + 40, ct.y - 4], 1, 'A']; hTut = 'R'; }
    if (id === 'ins' || (id === 'kay' && t < tm.kay1 - 0.32)) {
      // örnek: sol işaret parmağı 3'te, sağ işaret parmağı 6'da
      const a = W(t, tm.h2uc - 0.36, 0.3), b = W(t, tm.h2alti - 0.36, 0.3);
      const x0 = ct.x0, p3 = cmNokta(x0, CT.y, 3), p6 = cmNokta(x0, CT.y, 6);
      hO.L = [kar(H.elYeri(HK, hp, 'L', 'asagi'), [p3[0] - 26, p3[1] - 40], a), Math.max(0.01, a), 'A'];
      if (!tasir) hO.R = [kar([cetMerkez[0] + 40, ct.y - 30], [p6[0] + 28, p6[1] - 40], b), 1, 'A'];
      if (a > 0.6) hParmakL = p3;
      if (b > 0.6) hIsaret = p6;
    }
    if (id === 'kay') {
      // art arda kaydırma: sağ el cetvelin ortasında; "toplamak yok": baş iki yana; sonra cetveli kaldırır
      const tutK = pIn(t, tm.kay1 - 0.3, tm.toplamak - 0.1, 0.26, 0.3), tutA = W(t, tm.cetAl - 0.3, 0.26);
      if (t >= tm.kay1 - 0.32) { hO.R = [[cetMerkez[0] + 40, ct.y - 4], Math.max(tutK, tutA, 0.01), 'A']; if (tutK > 0.6 || tutA > 0.6) hTut = 'R'; }
      const sal = pIn(t, tm.toplamak - 0.05, tm.h3s - 0.05, 0.2, 0.2);
      hp.head.look = [bakF(BAS[HK], [190, 1250])[0] * (1 - sal) + 0.42 * sal * Math.sin(TAU * (t - tm.toplamak) / 0.5), lerp(0.4, 0.1, sal)];
      if (sal > 0.1) hp.expr = IF.dikkat;
    }
  }
  if (id === 'grup') {
    // "Bir santimetreden": baş ve işaret parmağı küçük aralık · "boyuna kadar": iki el açılır (uzunluk)
    hp.expr = IF.emin; hp.head.look = t < tm.boyuna ? KAMERA : hBakSerit;
    const a = pIn(t, tm.h4 - 0.05, tm.boyuna - 0.1, 0.28, 0.25), b = pIn(t, tm.boyuna - 0.1, tm.h4s + 0.2, 0.3, 0.3);
    if (a > 0.01) { hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [282, 1060], a), a, 'B']; if (a > 0.6) hParmak = -1; }
    if (b > 0.01) { hO.L = [kar(H.elYeri(HK, hp, 'L', 'asagi'), [-40, 1130], b), b, 'B']; hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [320, 1130], b), b, 'B']; }
  }
  if (id === 'sayac') {
    hp.expr = IF.sinsi; hp.head.look = [0.3 + 0.22 * Math.sin(TAU * u10 / 4.1 + 0.6), 0.08];
    hO.R = [[262 + 5 * Math.sin(TAU * u10 / 2.3), TZ.fy + 14 - 14 * Math.max(0, Math.sin(TAU * u10 / 0.58)) ** 2], 1, 'A'];   // parmak tıkırtısı
    if (u10 > 6) H.onayla(hp, t, tm.cd0 + 6.2, 1, 0.5);
  }

  // ——— Defne (sağda) ———
  const dp = on(DF, { expr: IF.merak, head: { look: bakF(BAS[DF], [SR.rest[0], 1240]) } }), dO = { heads };
  if (id === 'genis') { dp.head.look = t < 0.9 ? KAMERA : bakF(BAS[DF], [SR.kalk[0], 1180]); H.onayla(dp, t, tm.yap + 0.1, 1, 0.4); }
  if (id === 'nec' || id === 'nec2') { dp.head.look = bakF(BAS[DF], BAS[NC]); }
  if (id === 'sayac') {
    const ce = W(t, tm.cd0 + 0.4, 0.4);
    dp.armR = { sh: lerp(dp.armR.sh, 18, ce), el: lerp(dp.armR.el, -168, ce) };
    dp.expr = u10 < 5 ? IF.dusun : IF.dusun2;
    dp.head.look = H.iz([[tm.cd0, bakF(BAS[DF], [SR.rest[0], 1270])], [tm.cd0 + 2.6, [0.1, -0.45], 0.35], [tm.cd0 + 4.4, bakF(BAS[DF], [SR.rest[0], 1270]), 0.35], [tm.cd0 + 7.0, bakF(BAS[DF], BAS[HK]), 0.35], [tm.cd0 + 8.6, [0.05, 0.2], 0.35]], t);
    dp.head.tilt = 3 * Math.sin(TAU * u10 / 4.2);
  }
  if (id === 'buldum') { dp.expr = IF.gulus; dp.head.look = KAMERA; dp.y -= H.buldumHop(t, tm.buldum, 46); }

  // ——— Necmi (ortada) ———
  const np = on(NC, { expr: IF.dikkat, head: { look: bakF(BAS[NC], BAS[HK]) } }), nO = { heads };
  let nKalem = null, nTutL = false, nTutR = false;
  if (id === 'genis' || id === 'serit' || id === 'grup') {
    // iki el şeridin üstünde (kaldırırken ve indirirken)
    const hL = kar(sr.c, L, 0.8), hR = kar(sr.c, R, 0.8);
    nO.L = [[hL[0], hL[1] - 6], 1, 'A']; nO.R = [[hR[0], hR[1] - 6], 1, 'A']; nTutL = nTutR = true;
    np.expr = id === 'grup' ? IF.tebessum : IF.dikkat;
    np.head.look = id === 'grup' ? (t < tm.boyuna ? bakF(BAS[NC], BAS[HK]) : bakF(BAS[NC], [sr.c[0], sr.c[1]])) : t < tm.iki - 0.2 ? bakF(BAS[NC], BAS[HK]) : bakF(BAS[NC], t < tm.uclar + 0.12 ? L : R);
  }
  if (id === 'nec') {
    // sol el şeridi tutar; sağ el kalemi alır, sağ uca tek çizgi çeker, kalemi yerine bırakır
    const uc0 = [sr.c[0] + CIZ, sr.c[1] - SR.d / 2 + 2], uc1 = [sr.c[0] + CIZ + 4, sr.c[1] + SR.d / 2 - 2];
    const ust = [uc0[0] + 6, uc0[1] - 40], yuk = [uc1[0] + 20, uc1[1] - 46];
    const kaldir = W(t, tm.kalemAl + 0.05, 0.4), in_ = W(t, tm.ciz0 - 0.3, 0.28), geri = W(t, tm.ciz1 + 0.06, 0.28), birak = W(t, tm.kalemBirak, 0.4);
    let uc = kar(KALEM0, ust, kaldir);
    if (in_ > 0) uc = kar(ust, uc0, in_);
    if (t >= tm.ciz0) uc = kar(uc0, uc1, sr.cizgi);
    if (geri > 0) uc = kar(uc1, yuk, geri);
    if (birak > 0) uc = kar(yuk, KALEM0, birak);
    const aci = lerp(lerp(-0.32, -1.15, kaldir), -0.32, birak);
    const tutU = lerp(29, 54, kaldir * (1 - birak)), orta = [uc[0] + Math.cos(aci) * tutU, uc[1] + Math.sin(aci) * tutU];
    const elde = t >= tm.kalemAl && t < tm.kalemBirak + 0.4;
    const ucEl = [R[0] - 75, R[1] - 6];
    let hedef = kar(ucEl, orta, W(t, tm.kalemAl - 0.3, 0.3));
    if (t >= tm.kalemBirak + 0.4) hedef = kar(orta, ucEl, W(t, tm.kalemBirak + 0.42, 0.3));
    nO.R = [hedef, 1, 'A'];
    nO.L = [[sr.c[0] - 70, sr.c[1] - 6], 1, 'A']; nTutL = true;   // sol el şeridin sol yarısında (kollar çaprazlanmaz)
    if (elde) { nKalem = [uc, aci, lerp(58, 70, kaldir * (1 - birak))]; nTutR = true; } else if (t < tm.kalemAl - 0.3) nTutR = true;
    np.expr = t > tm.ciz0 - 0.4 && t < tm.ciz1 + 0.3 ? IF.dikkat : IF.tebessum;
    np.head.look = t < tm.kalemAl - 0.2 ? KAMERA : t < tm.ciz1 + 0.3 ? bakF(BAS[NC], uc0, 300, 300) : KAMERA;
    if (t > tm.ciz1 + 0.35) H.onayla(np, t, tm.ciz1 + 0.4, 1, 0.42);
  }
  if (id === 'hik' || id === 'ins' || id === 'kay') { np.expr = IF.dikkat; np.head.look = bakF(BAS[NC], [200, 1250]); if (id === 'kay') H.onayla(np, t, tm.yok - 0.05, 1, 0.42); }
  if (id === 'nec3') {
    // tat: "Bu iş pahalıya patlar, Hikmet Bey." ustanın sinsi gülümsemesi; önce şeride, "Hikmet Bey"de Hikmet Bey'e bakar, baş eğik
    np.expr = IF.sinsi; np.head.look = t < T_HB(tm) ? bakF(BAS[NC], [SR.rest[0], 1275], 300, 300) : hNec(BAS[NC]);
    np.head.tilt = 5 * W(t, tm.k.nec3 + 0.2, 0.4);
  }
  if (id === 'hik2') { np.expr = IF.sinsi; np.head.look = bakF(BAS[NC], BAS[HK]); }
  if (id === 'nec2') {
    // "Beş çizgiyi nerelere koymalıyım?" şeride bakar, sonra izleyiciye; sol eliyle ensesini kaşır
    np.expr = IF.dusun2; np.head.look = t < tm.q2nere ? bakF(BAS[NC], [SR.rest[0], 1275], 300, 300) : KAMERA;
    const g = W(t, tm.k.nec2 + 0.1, 0.3), o = 9 * Math.sin(TAU * (t - tm.k.nec2) / 0.42) * g;
    np.head.tilt = -4 * g;
    nO.L = [[BAS[NC][0] - 124 + o * 0.4, BAS[NC][1] - 20 + o], g, 'B'];
  }
  if (id === 'sayac' || id === 'buldum') {
    // kalemi göğüs önünde parmaklarında çevirir; şeride bakar, düşünür (kalem şeridin üstünde gezinmez)
    np.expr = u10 < 4.8 ? IF.dusun : IF.dusun2;
    np.head.look = id === 'buldum' ? bakF(BAS[NC], BAS[DF]) : H.iz([[tm.cd0, bakF(BAS[NC], [SR.rest[0], 1275], 300, 300)], [tm.cd0 + 3.3, [0.15, -0.4], 0.35], [tm.cd0 + 5.2, bakF(BAS[NC], [SR.rest[0], 1275], 300, 300)], [tm.cd0 + 8.0, bakF(BAS[NC], BAS[HK]), 0.35]], t);
    np.head.tilt = 4 * Math.sin(TAU * u10 / 4.6);
    const al = W(t, tm.cd0 + 0.2, 0.3), kalk = W(t, tm.cd0 + 0.55, 0.45);
    const aci = lerp(-0.32, -1.25, kalk) + kalk * 0.55 * Math.sin(TAU * Math.max(0, u10 - 1.2) / 1.7);
    const orta = kar([KALEM0[0] + Math.cos(-0.32) * 29, KALEM0[1] + Math.sin(-0.32) * 29], [X[NC] + 95, 1120], kalk);
    const yb = lerp(29, 42, kalk), uc = [orta[0] - Math.cos(aci) * yb, orta[1] - Math.sin(aci) * yb];
    nO.R = [kar(H.elYeri(NC, np, 'R', 'asagi'), orta, al), Math.max(0.01, al), 'A'];
    if (al > 0.9) { nKalem = [uc, aci, lerp(58, 84, kalk)]; nTutR = true; }
  }

  // ——— çizim: karakterler → cetvel (arkada) → tezgâh → şerit → kollar (önde) → nesneler ve tutan eller ———
  const NCV = id !== 'ins', DFV = !/^(ins|nec|nec2|nec3)$/.test(id), HKV = !/^(ins|nec|nec2|nec3|buldum)$/.test(id);
  const cizH = () => oyna(K, t, S.tl, HK, hp, hO), cizD = () => oyna(K, t, S.tl, DF, dp, dO), cizN = () => oyna(K, t, S.tlD, NC, np, nO);
  let h = null, d = null, n = null;
  if (DFV) d = cizD();
  if (NCV) { n = cizN(); kulakKalem(K, np); }
  if (HKV) h = cizH();
  if (ct.gor && !ct.onde) { cetvelCiz(K, ct.x0, ct.y); if (h && hTut) h.tut(hTut); }
  tezgahCiz(K, t, { kalem: !nKalem });
  seritCiz(K, sr.c, sr.a, sr.cizgi);
  if (ct.gor && ct.onde) cetvelCiz(K, ct.x0, ct.y);
  if (id === 'ins') insertEller(K, t, tm);
  const uzanan = o => ['L', 'R'].filter(sd => o[sd] && (o[sd][1] ?? 1) > 0.05);   // yalnız tezgâha uzanan kol öne çizilir (sarkan el masanın arkasında kalır)
  if (d) kolOnde(K, cizD, DF, dp, uzanan(dO));
  if (n) kolOnde(K, cizN, NC, np, uzanan(nO));
  if (h) kolOnde(K, cizH, HK, hp, uzanan(hO));
  if (n) {
    if (nKalem) kalemCiz(K, nKalem[0], nKalem[1], nKalem[2] || 58);
    if (nTutL) n.tut('L'); if (nTutR) n.tut('R');
  }
  if (h) {
    if (ct.gor && ct.onde && hTut) h.tut(hTut);
    if (hIsaret) h.isaret('R', hIsaret);
    if (hParmakL) h.isaret('L', hParmakL);
    if (hParmak > 0.5) h.parmak('R', 5 * clamp01((hParmak - 0.5) * 2.4), { yon: -Math.PI / 2, ac: 0.3, toplam: 5 });
    if (hParmak === -1) h.parmak('R', 2, { yon: -Math.PI / 2 - 0.5, ac: 0.18, boy: 0.8, toplam: 2 });
  }
  if (id === 'buldum' && d) H.buldumIsin(K, t, tm.buldum, H.eklem(DF, dp, 'head'), { son: tm.proof, k: dp.s / 245 });
  if (heads[NC]) heads.necmi = heads[NC];
  if (!heads.necmi) heads.necmi = BAS[NC];
  if (id === 'ins') heads.hikmet = [107, 1018];   // konuşan Hikmet Bey kadrajın üstünde: kuyruk yukarı, kollara doğru
  if (!heads.hikmet) heads.hikmet = BAS[HK];
  if (!heads.defne) heads.defne = BAS[DF];
}
