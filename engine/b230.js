// Bölüm 230 · SEKİZ LAMBANIN SIRRI (v4 "hikâye" dili, gösteri bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_230_v5.md).
// Logline: Defne tek bir lambaya dokunur, Necmi isterse hepsini tersine çevirir; Hikmet Bey yine de gizli sayıyı söyler.
// Kurgu (sihirbaz): Hikmet Bey sihirbaz, Defne asistan (birinci yarışmacı), Necmi organizatör. Toplantı salonu sahne gibi:
// arka duvarın önünde alçak bir konsol, üstünde 0–7 numaralı sekiz küçük masa lambası (her birinin tabanında düğmesi).
// Kişiler konsolun ÖNÜNDE durur; Necmi baştan sona konsolun ortasında, 4 ve 5 numaralı lambaların önündedir.
// GÖSTERME (görev):
//  · Defne'nin dokunduğu lamba okunmaz: eli Necmi'nin gövdesinin arkasında kalır (geniş plan). Dokunuştan sonra 4 ve 5
//    numaralı lambalar hiçbir karede görünmez (Necmi önlerinde durur, yakın planlar onları kadraj dışında bırakır); böylece
//    ilk düzen (insertte tam görünür) ile son düzen karşılaştırılarak dokunulan lamba bulunamaz.
//  · Grup, renk kodu, ikili sayı, hesap, ok yok. Hikmet Bey sayıyı yüksek sesle söylemez (Necmi'nin kulağına fısıldar).
//  · Lambaların hepsi aynı model; ilk düzen 2, 3, 5, 6 yanık (4 yanık), dokunuştan sonra 3 yanık, ters çevirince 5 yanık.
//    Doğrulanmış yöntemle tutarlı (research/onbir_zor_2026-12-13/dogrulama.mjs): değer 2, gizli 7 → 5 söner; çevirince değer 7.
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
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  dusun2: { brow: 0.05, browTilt: 0.25, eye: 0.9, pupil: 1, curve: -0.06, open: 0, w: 0.8 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
  supheli: { brow: -0.02, browTilt: 0.32, eye: 0.58, pupil: 1, curve: -0.12, open: 0, w: 0.85 },   // 14 Ara: Necmi "Size inanmıyorum"
  kas: { brow: 0.14, browTilt: -0.12, eye: 1.0, pupil: 1, curve: 0.4, open: 0, w: 1.0 },          // Hikmet Bey'in kalkan kaşı
};

// ═══════════════════════════ Ölçüler ═══════════════════════════
const X = { [DF]: 265, [NC]: 618, [HK]: 905 };
const KAPI = { x: 1000, y: 700, w: 215, h: 800, dis: 1340 };
const KONSOL = { x0: 285, x1: 830, y: 1300 };            // konsolun üst yüzü (lambaların tabanı)
const LX = i => 330 + 64 * i;                            // geniş planda lamba merkezleri (4 → 586, 5 → 650: Necmi'nin arkası)
const ON0 = [1, 0, 1, 1, 1, 0, 1, 0];                    // gösteri öncesi (kare 0)
const KAB = '#C8B27E', KAB2 = '#A8915F', SONUK = '#7D8A80', SONUK2 = '#5F6B62', YANIK = '#F7CF4A', YANIK2 = '#FFF1B8';

// ═══════════════════════════ Lamba ve konsol ═══════════════════════════
// Lamba (taban ortası x, y; k ölçek): taban, gövde, abajur; yanıkken abajur sarı, ampul açık; sönükken gri. dg: düğmeye basılma (0..1)
function lambaCiz(K, x, y, k, on, { dg = 0, ns = null } = {}) {
  const { ctx } = K, lw = LW * 0.55 * Math.min(1.6, k);
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  if (on) K.poly([[-24, -60], [24, -60], [36, -6], [-36, -6]], '#FBE7A0', 0);   // düz ışık çokgeni (konsolun üstüne düşer)
  K.ell(0, -5, 23, 7, '#3F4A44', lw / k);                                       // taban
  K.rect(-3.5, -62, 7, 56, '#3F4A44', lw / k * 0.8, 3);                         // gövde
  K.circ(0, -58, 9, on ? YANIK2 : '#B9BDB4', lw / k * 0.7);                     // ampul
  K.poly([[-14, -110], [14, -110], [28, -62], [-28, -62]], on ? YANIK : SONUK, lw / k);   // abajur
  K.poly([[-9, -104], [-2, -104], [-12, -68], [-21, -68]], on ? '#FFE48A' : SONUK2, 0);  // abajurda şerit (aynı model)
  K.circ(9, -6 + 1.5 * dg, 4.5, PAL.coral, lw / k * 0.6);                       // düğme
  ctx.restore();
  if (ns != null) {   // numara levhası (konsolun ön yüzünde)
    const w = 30 * k, h = 30 * k, yy = y + 10 * k;
    K.rect(x - w / 2, yy, w, h, PAL.paper, lw * 0.8, 5 * k);
    K.text(String(ns), x, yy + h * 0.8, 26 * k, INK, 900);
  }
}
function lambalar(t, tm) {
  const on = ON0.slice();
  if (t >= tm.p5) on[5] = 1;
  if (t >= tm.p4) on[4] = 0;
  if (t >= tm.p0) on[0] = 0;
  if (t >= tm.dokun) on[5] = 0;                  // Defne'nin dokunuşu (görünmez: Necmi'nin arkası)
  if (t >= tm.ters) for (let i = 0; i < 8; i++) on[i] = 1 - on[i];
  return on;
}
// Geniş planda konsol: arka duvarın önünde alçak dolap, üstünde sekiz lamba
function konsolGenis(K, t, S) {
  const { x0, x1, y } = KONSOL, on = lambalar(t, S.tm);
  K.rect(x0 - 10, y - 6, x1 - x0 + 20, 22, KAB2, LW * 0.8, 6);                  // üst tabla
  K.rect(x0, y + 14, x1 - x0, 186, KAB, LW * 0.8, 4);                           // gövde
  for (let j = 0; j < 3; j++) { const a = x0 + 16 + j * (x1 - x0 - 32) / 3; K.rect(a + 6, y + 70, (x1 - x0 - 32) / 3 - 12, 112, KAB2, LW * 0.5, 6); K.circ(a + (x1 - x0 - 32) / 6, y + 92, 6, '#6E5A35', 0); }
  for (let i = 0; i < 8; i++) lambaCiz(K, LX(i), y - 4, 1, on[i], { ns: i });
}

// ═══════════════════════════ Insert: lamba sırası, önden yakın ═══════════════════════════
const IOX = 4000;
const IL = { x: i => 148 + 112 * i, y: 1065, k: 1.62 };
const elUst = (K, who, p, omuz) => {   // önden yakında el (omuz kadraj dışında, aşağıda): kol, bilek, el, işaret parmağı
  const c = H.CARDS[who], { ctx } = K, d = H.unit(omuz, p);
  const el = [p[0] - d[0] * 40, p[1] - d[1] * 40], bilek = [p[0] - d[0] * 88, p[1] - d[1] * 88];
  ctx.save(); ctx.lineCap = 'round';
  H.strokeLine(ctx, omuz, bilek, 96, INK); H.strokeLine(ctx, omuz, bilek, 84, c.arm.color);
  ctx.lineCap = 'butt';
  const m0 = [bilek[0] - d[0] * 30, bilek[1] - d[1] * 30], m1 = [bilek[0] + d[0] * 6, bilek[1] + d[1] * 6];
  H.strokeLine(ctx, m0, m1, 98, INK); H.strokeLine(ctx, [m0[0] + d[0] * 5, m0[1] + d[1] * 5], [m1[0] - d[0] * 5, m1[1] - d[1] * 5], 86, '#666B4C');
  ctx.lineCap = 'round';
  const parmak = (aci, boy, w = 21) => {
    const q = [Math.cos(aci) * d[0] - Math.sin(aci) * d[1], Math.sin(aci) * d[0] + Math.cos(aci) * d[1]];
    const u = [el[0] + q[0] * 22, el[1] + q[1] * 22], v = [el[0] + q[0] * boy, el[1] + q[1] * boy];
    H.strokeLine(ctx, u, v, w + 9, INK); H.strokeLine(ctx, u, v, w, c.skin);
  };
  parmak(1.2, 50, 20); parmak(0, 86);
  ctx.translate(el[0], el[1]); ctx.rotate(Math.atan2(d[1], d[0]));
  K.ell(0, 0, 40, 36, c.skin, LW * 0.8);
  ctx.restore();
};
function yolAt(t, pts) {
  let p = pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    const d = pts[i][2] ?? Math.min(0.3, pts[i][0] - pts[i - 1][0]);
    if (d <= 0) { if (t >= pts[i][0]) p = pts[i][1]; continue; }
    p = kar(p, pts[i][1], ease.state(seg(t, pts[i][0] - d, d)));
  }
  return p;
}
function insert(K, t, S) {
  const { ctx } = K, { tm } = S, on = lambalar(t, tm);
  ctx.save(); ctx.translate(IOX, 0);
  // duvar (çizgili), bayrak ipi, konsol
  K.rect(-300, -300, 1680, 1700, '#E9DFC9', 0, 0);
  for (let x = -280; x < 1380; x += 70) K.rect(x, -300, 26, 1700, '#E1D5BC', 0, 0);
  const p0 = [-200, 560], p1 = [1280, 545];
  ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.quadraticCurveTo(540, 700, p1[0], p1[1]); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  const renk = [PAL.coral, PAL.mustard, PAL.cream, '#7E8460'];
  for (let i = 0; i < 11; i++) {
    const u = (i + 0.5) / 11, x = (1 - u) * (1 - u) * p0[0] + 2 * u * (1 - u) * 540 + u * u * p1[0], y = (1 - u) * (1 - u) * p0[1] + 2 * u * (1 - u) * 700 + u * u * p1[1];
    const s = 9 * Math.sin(TAU * (t / 2.3 + i * 0.13));
    K.poly([[x - 38, y - 3], [x + 38, y - 3], [x + s, y + 88]], renk[i % 4], LW * 0.8);
  }
  K.rect(-300, IL.y - 8, 1680, 34, KAB2, LW, 0);
  K.rect(-300, IL.y + 26, 1680, 700, KAB, LW, 0);
  // basılan düğme: el düğmeye vardığında 0,12 sn iner
  const bas = i => ({ 5: tm.p5, 4: tm.p4, 0: tm.p0 })[i];
  for (let i = 0; i < 8; i++) {
    const b = bas(i), dg = b != null ? pIn(t, b - 0.06, b + 0.1, 0.06, 0.1) : 0;
    lambaCiz(K, IL.x(i), IL.y, IL.k, on[i], { dg, ns: i });
  }
  // Necmi'nin eli (c1): önce 5'i yakar, sonra 4'ü ve 0'ı söndürür
  if (t >= tm.ins1 && t < tm.iki) {
    const B = i => [IL.x(i) + 15 * IL.k, IL.y - 6 * IL.k - 4];
    const dis = [700, 1500], q = yolAt(t, [[tm.p5 - 0.5, dis], [tm.p5 - 0.04, B(5), 0.42], [tm.p5 + 0.12, B(5), 0], [tm.p4 - 0.04, B(4), 0.3], [tm.p4 + 0.1, B(4), 0], [tm.p0 - 0.04, B(0), 0.36], [tm.p0 + 0.14, B(0), 0], [tm.p0 + 0.55, [420, 1520], 0.38]]);
    const omuz = [q[0] * 0.5 + 520, 2250];
    elUst(K, NC, [q[0], q[1] + 6], omuz);
  }
  ctx.restore();
}

// ═══════════════════════════ Mekân: toplantı salonu, gösteri günü ═══════════════════════════
const ISIK = { ...M.ISIK.gunduz };
function oda(K, t, acik) {
  const { ctx } = K;
  M.oda(K, { x0: -900, x1: 2500, isik: ISIK, duvar: 'cizgili', zemin: 'ahsap' });
  M.pencere(K, -330, 640, 330, 420, { isik: ISIK, t, manzara: 'istanbul', marti: true });
  const p0 = [20, 770], p1 = [960, 760], n = 13, renk = [PAL.coral, PAL.mustard, PAL.cream, '#7E8460'];
  ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.quadraticCurveTo(490, 900, p1[0], p1[1]); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n, x = (1 - u) * (1 - u) * p0[0] + 2 * u * (1 - u) * 490 + u * u * p1[0], y = (1 - u) * (1 - u) * p0[1] + 2 * u * (1 - u) * 900 + u * u * p1[1];
    const s = 7 * Math.sin(TAU * (t / 2.3 + i * 0.13));
    K.poly([[x - 26, y - 2], [x + 26, y - 2], [x + s, y + 62]], renk[i % 4], LW * 0.7);
  }
  M.duvarSaati(K, 430, 1030, 40, 14.2 + t / 60, t);
  M.kapi(K, KAPI.x, KAPI.y, KAPI.w, KAPI.h, { acik, yon: -1, ic: '#1C3638', renk: '#8C6A44', isik: ISIK });
  K.rect(1300, 1340, 110, 160, '#B5482A', LW, 8);
  for (const [a, L] of [[-0.5, 170], [-0.15, 220], [0.25, 190], [0.6, 150]]) H.yaprak(K, 1355, 1345, L, -Math.PI / 2 + a + 0.03 * Math.sin(TAU * t / 3.1 + a * 5), PAL.green, 1);
}
const kapiXf = acik => KAPI.x + KAPI.w - KAPI.w * Math.cos(clamp01(acik) * 82 * Math.PI / 180);
function asa(K, el, aci, L = 190) {
  const { ctx } = K, d = [Math.cos(aci), Math.sin(aci)], a = [el[0] - d[0] * 34, el[1] - d[1] * 34], b = [el[0] + d[0] * L, el[1] + d[1] * L];
  ctx.save(); ctx.lineCap = 'round';
  H.strokeLine(ctx, a, b, 22, INK); H.strokeLine(ctx, a, b, 13, '#2A2A2A');
  ctx.lineCap = 'butt';
  H.strokeLine(ctx, [b[0] - d[0] * 30, b[1] - d[1] * 30], b, 13, PAL.cream); H.strokeLine(ctx, a, [a[0] + d[0] * 24, a[1] + d[1] * 24], 13, PAL.cream);
  ctx.restore();
}
// Necmi'nin kumandası (tek düğme: hepsini tersine çevirir); el noktasında, dik
function kumanda(K, el, bas = 0) {
  const { ctx } = K;
  ctx.save(); ctx.translate(el[0], el[1] - 30);
  K.rect(-17, -40, 34, 78, '#2E3833', LW * 0.7, 8);
  K.circ(0, -18 + 2 * bas, 10, PAL.red || PAL.coral, LW * 0.5);
  K.rect(-9, 4, 18, 5, '#56645B', 0, 2); K.rect(-9, 14, 18, 5, '#56645B', 0, 2);
  ctx.restore();
}

// ═══════════════════════════ Sayaç ve soru panosu (206'dan) ═══════════════════════════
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
const ayakta = (key, x, o = {}) => H.kisi(key, { x, ...POZ.dur, ...o, head: { tilt: 0, look: [0, 0.02], ...(o.head || {}) } });
const BAS = {}; for (const k of [HK, DF, NC]) BAS[k] = H.eklem(k, ayakta(k, X[k]), 'head');
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    h1: T('h1'), sifir: T('h1:4'), ben: T('h1:7'), disari: T('h1:8'), h1s: T('h1>'),
    c1: T('c1'), yaktim: T('c1:3'), sondur: T('c1:4'), defne: T('c1:5'), kulak: T('c1:8'), c1s: T('c1>'),
    d1: T('d1'), ya: T('d1:6'), sondururum: T('d1:9'), sonra: T('d1:10'), d1s: T('d1>'),
    c2: T('c2'), hakkim: T('c2:3'), var: T('c2:4'), sekizini: T('c2:6'), cevir: T('c2:9'), c2s: T('c2>'),
    h2: T('h2'), h2def: T('h2:3'), h2nec: T('h2:6'), h2yal: T('h2:10'), h2say: T('h2:14'), h2s: T('h2>'),
    d2: T('d2'), d2s: T('d2>'), q1: T('q1'), q1say: T('q1:2'), q1s: T('q1>'), q2: T('q2'), q2s: T('q2>'),
  };
  // lambalar
  tm.p5 = tm.yaktim + 0.02; tm.p4 = tm.sondur - 0.04; tm.p0 = tm.sondur + 0.34;
  tm.dokun = tm.sondururum + 0.06;
  tm.ters = tm.cevir + 0.3;
  // kişiler
  tm.hCik = tm.disari;                     // Hikmet kapıdan çıkar
  tm.dAdim = tm.kulak - 0.05;              // Defne Necmi'nin yanına gelir (fısıltı için)
  tm.fis = tm.c1s + 0.04;                  // Necmi fısıldar
  tm.uzan = tm.ya + 0.12;                  // Defne elini Necmi'nin arkasına uzatır
  tm.dCik = tm.sonra + 0.05;               // Defne sola, kadraj dışına çıkar
  tm.kum = tm.hakkim - 0.05;               // Necmi kumandayı çıkarır
  tm.hGir = tm.ters + 0.45;                // Hikmet girer
  tm.dGir = tm.h2s + 0.3;                  // Defne geri gelir (soldan); 14 Ara: Hikmet son düzene bakıp fısıldamaya başladıktan sonra kadraja girer (bağımsız göz: erken dönüş "işaretleştiler" okuması)
  tm.hAdim = tm.h2say + 0.05;              // Hikmet Necmi'ye yaklaşır
  tm.hFis = tm.h2s + 0.05;                 // Hikmet sayıyı Necmi'nin kulağına fısıldar
  tm.hay = tm.hFis + 0.55;
  tm.hGeri = tm.h2s + 0.9;                 // Hikmet yerine döner                 // Necmi'nin hayreti
  // sahneler
  tm.ins0 = tm.sifir - 0.04; tm.gen2 = tm.ben - 0.06; tm.ins1 = tm.c1 - 0.2; tm.iki = T('c1:6') - 0.1;
  tm.defK = tm.d1 - 0.12; tm.gen3 = tm.ya - 0.1; tm.necK = tm.c2 - 0.1; tm.gen4 = tm.sekizini - 0.12;
  tm.hikK = tm.h2 - 0.08; tm.gen5 = tm.h2yal - 0.1; tm.def2 = tm.hGeri + 0.95; tm.nec2 = tm.q1 - 0.1; tm.hikQ = tm.q2 - 0.1;
  const XD2 = 430;
  const KAM = {
    genis: kam([610, 1500], [540, 1600], 1.12),
    iki0: kam([(X[DF] + X[NC]) / 2, BAS[NC][1]], [540, 860], 1.2),
    iki1: kam([(XD2 + X[NC]) / 2, BAS[NC][1]], [540, 860], 1.3),
    def: kam([XD2, BAS[DF][1]], [440, 840], 1.42),
    nec: kam([X[NC], BAS[NC][1]], [540, 800], 1.42),
    hik: kam([X[HK], BAS[HK][1]], [205, 800], 1.42),
    defNec: kam([372, BAS[NC][1]], [540, 850], 1.3),
    necHik: kam([830, BAS[NC][1]], [540, 830], 1.32),
    hikQ: kam([862, BAS[HK][1]], [540, 830], 1.42),   // q2 (Hikmet "Peki…"): Necmi + Hikmet, Hikmet'e itiş
    sayac: kam([600, BAS[HK][1]], [520, 1150], 0.9),
  };
  tm.KAM = KAM;
  const INS = [1.08, IOX + 540, 1000];
  const film = H.sahneler([
    { id: 'genis', t0: 0, cam: [[0, ...KAM.genis]], itme: [1.03, 540, 1100] },
    { id: 'ins0', ins: true, t0: tm.ins0, cam: [[0, ...INS]], itme: [1.04, 540, 1000] },
    { id: 'genis2', t0: tm.gen2, cam: [[0, ...KAM.genis]], itme: [1.03, 760, 1100] },
    { id: 'ins1', ins: true, t0: tm.ins1, cam: [[0, 1.1, IOX + 520, 1010]], itme: [1.04, 500, 1000] },
    { id: 'iki', t0: tm.iki, cam: [[0, ...KAM.iki0], [tm.dAdim + 0.2, ...KAM.iki1]] },
    { id: 'def', t0: tm.defK, cam: [[0, ...KAM.def]], itme: [1.03, 440, 840] },
    { id: 'genis3', t0: tm.gen3, cam: [[0, ...KAM.genis]], itme: [1.03, 540, 1100] },
    { id: 'nec', t0: tm.necK, cam: [[0, ...KAM.nec]], itme: [1.03, 540, 800] },
    { id: 'genis4', t0: tm.gen4, cam: [[0, ...KAM.genis]], itme: [1.03, 640, 1100] },
    { id: 'hik', t0: tm.hikK, cam: [[0, ...KAM.hik]], itme: [1.03, 205, 800] },
    { id: 'genis5', t0: tm.gen5, cam: [[0, ...KAM.genis]], itme: [1.03, 700, 1050] },
    { id: 'def2', t0: tm.def2, cam: [[0, ...KAM.defNec]], itme: [1.03, 400, 850] },
    { id: 'nec2', t0: tm.nec2, cam: [[0, ...KAM.necHik], [tm.hikQ, ...KAM.hikQ]] },
    { id: 'sayac', t0: cd0, cam: [[0, ...KAM.sayac]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...KAM.defNec]] },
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
    if (sc.id === 'sayac') itme(cam, clamp01((t - tm.cd0) / 10), 1.07, 520, 1210);
  },
  dunya(K, t, B) { if (B.sc.ins) insert(K, t, S); else sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, ins = !!B.sc.ins, id = B.sc.id;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    if (id === 'sayac') sorular(K, t, tm, ep.sorular || [], B.top + 106);
    if (t < tm.end && !(t >= tm.cd0 - 0.05 && t < tm.buldum - 0.05))
      H.altyazi(K, S.tl, t, B.cam, ins ? {} : B.heads, { y: ins ? 1300 : /^genis/.test(id) ? 640 : 1320, split: { c1: 5, d1: 9, h2: 10, q1: 2, q2: 4 }, kuyruksuz: ins });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

const bakF = (h, q, kx = 380, ky = 420) => [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / kx)), Math.max(-0.3, Math.min(0.55, (q[1] - h[1]) / ky))];
const KAMERA = [0, 0.02];
function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tl, { ctx } = K;
  const acik = Math.max(pIn(t, tm.hCik + 0.2, tm.hCik + 0.95, 0.3, 0.28), pIn(t, tm.hGir - 0.12, tm.hGir + 1.0, 0.25, 0.3));
  oda(K, t, acik);
  const xf = kapiXf(acik);
  konsolGenis(K, t, S);

  // ——— Hikmet ———
  let hp = ayakta(HK, X[HK], { expr: IF.sinsi }), hYuru = false, hYok = false; const hO = { heads };
  let asaAci = -1.2, asaEl = [X[HK] + 150, 1150];
  const hGirBit = tm.hGir + 0.1 + (KAPI.dis - X[HK]) / 560;
  if (t >= tm.hCik && t < tm.hGir + 0.1) {
    if (t < tm.hCik + (KAPI.dis - X[HK]) / 520 + 0.05) { hp = H.yuru(HK, t, { t0: tm.hCik, x0: X[HK], x1: KAPI.dis, hiz: 520, poz: { expr: IF.sinsi } }); hYuru = true; }
    else hYok = true;
  } else if (t >= tm.hGir + 0.1 && t < hGirBit) { hp = H.yuru(HK, t, { t0: tm.hGir + 0.1, x0: KAPI.dis, x1: X[HK], hiz: 560, poz: { expr: IF.emin } }); hYuru = true; }
  if (!hYuru && t >= tm.hAdim && t < tm.hGeri) H.yanAdim(hp, t, { t0: tm.hAdim, x0: X[HK], x1: 790, adim: 2 });
  if (!hYuru && t >= tm.hGeri) H.yanAdim(hp, t, { t0: tm.hGeri, x0: 790, x1: X[HK], adim: 2 });
  const hx = hYuru ? hp.x : hp.x;
  // ——— Defne ———
  let dp = ayakta(DF, X[DF], { expr: IF.tebessum }), dYuru = false, dYok = false; const dO = { heads };
  if (t >= tm.dAdim && t < tm.dCik) H.yanAdim(dp, t, { t0: tm.dAdim, x0: X[DF], x1: 430, adim: 3 });
  if (t >= tm.dCik && t < tm.dGir) {
    const tb = tm.dCik + (430 + 300) / 620;
    if (t < tb) { dp = H.yuru(DF, t, { t0: tm.dCik, x0: 430, x1: -300, hiz: 620, poz: { expr: IF.tebessum } }); dYuru = true; } else dYok = true;
  } else if (t >= tm.dGir && t < tm.dGir + (X[DF] + 300) / 600) { dp = H.yuru(DF, t, { t0: tm.dGir, x0: -300, x1: X[DF], hiz: 600, poz: { expr: IF.tebessum } }); dYuru = true; }
  // ——— Necmi ———
  const np = ayakta(NC, X[NC], { expr: IF.merak }); const nO = { heads };
  const kumVar = t >= tm.kum + 0.25;

  // ——— sahne sahne poz ve bakış ———
  // varsayılan bakışlar
  hp.head.look = bakF(BAS[HK], BAS[NC]); dp.head.look = bakF(BAS[DF], BAS[NC]); np.head.look = KAMERA;
  if (t < tm.gen2 + 0.01 || id === 'genis' || id === 'genis2') {
    // kanca: Hikmet değneği kaldırmış, 0,3 sn'de değnek lambaları gösterir; "dışarı"da kapıya yürür
    asaEl = [X[HK] + 160, 1110]; asaAci = lerp(-1.25, -2.15, pIn(t, 0.3, tm.ben - 0.2, 0.35, 0.3));
    hp.expr = IF.sinsi; hp.head.look = t < 0.25 ? KAMERA : bakF(BAS[HK], [450, 1250]);
    np.expr = IF.merak; np.head.look = bakF(BAS[NC], [hx, BAS[HK][1]]);
    dp.head.look = bakF(BAS[DF], [hx, BAS[HK][1]]);
  }
  if (id === 'iki') {
    // "Defne, gizli sayımı kulağına söylüyorum": Defne önce lambalara bakar, sonra Necmi'nin yanına gelir; fısıltı
    np.expr = IF.sinsi; np.head.look = bakF(BAS[NC], [dp.x, BAS[DF][1]]);
    const lamb = pIn(t, tm.iki + 0.08, tm.kulak - 0.05, 0.2);
    dp.head.look = lamb > 0.5 ? [0.55, 0.5] : bakF(BAS[DF], BAS[NC]); dp.expr = IF.merak;
    const f = pIn(t, tm.fis, tm.d1 - 0.35, 0.3, 0.25);   // Necmi eğilir, sol eliyle ağzını kapatır
    if (f > 0.01) {
      np.head = { ...np.head, tilt: -5 * f, look: [-0.6, 0.1] };
      np.armL = { sh: lerp(np.armL.sh, 18, f), el: lerp(np.armL.el, -168, f) };
      dp.head = { ...dp.head, tilt: 7 * f, look: [0.1, 0.1] }; dp.expr = IF.dusun;
      H.onayla(dp, t, tm.fis + 0.65, 1, 0.38);
    }
  }
  if (id === 'def') { dp.expr = IF.emin; dp.head.look = KAMERA; np.head.look = bakF(BAS[NC], [430, BAS[DF][1]]); }
  if (id === 'genis3') {
    // Defne elini Necmi'nin arkasına uzatır (dokunduğu lamba görünmez), "Sonra çıkarım"da sola çıkar
    np.expr = IF.notr; np.head.look = [-0.2, -0.25];   // Necmi yukarı bakar: gözü lambada değil
    if (!dYuru) {
      const u = pIn(t, tm.uzan, tm.dokun + 0.3, 0.3, 0.28);
      dp.expr = IF.dusun; dp.head.look = [0.5, 0.35];
      if (u > 0.04) {   // yandan: Necmi'ye dönük, eli onun arkasındaki konsola gider (hangi lamba olduğu görünmez)
        dp = H.kisi(DF, { x: dp.x - 15, view: 'side', facing: 1, lean: 2 * u, expr: IF.dusun, head: { tilt: 0, look: [0.3, 0.4] } });
        dO.R = [[604, 1250], u, 'A'];
      }
    }
  }
  if (id === 'nec') {
    // "Bozmak için bir hakkım var": kumandayı cebinden çıkarır, gösterir
    np.expr = t < tm.var ? IF.sinsi : IF.gulus; np.head.look = KAMERA;
  }
  if (id === 'genis4') { np.expr = IF.sinsi; np.head.look = t < tm.ters + 0.2 ? KAMERA : [0.3, 0.3]; hp.expr = IF.emin; hp.head.look = bakF(BAS[HK], [450, 1250]); }
  if (id === 'hik') {
    hp.expr = t < tm.h2nec ? IF.emin : IF.sinsi; hp.head.look = t > tm.h2nec - 0.1 && t < tm.h2nec + 0.9 ? [-0.6, 0.08] : KAMERA;
    asaEl = [X[HK] + 160, 1110]; asaAci = lerp(-1.2, -1.55, pIn(t, tm.h2def - 0.1, tm.h2nec - 0.2, 0.25));
  }
  if (id === 'genis5') {
    // "Yalnızca son hâllerine bakarak…": Hikmet lambalara bakar; Defne soldan döner; Hikmet Necmi'nin kulağına fısıldar
    hp.expr = IF.emin; hp.head.look = t < tm.hAdim ? bakF(BAS[HK], [430, 1240]) : bakF(BAS[HK], BAS[NC]);
    np.head.look = bakF(BAS[NC], [hp.x, BAS[HK][1]]); np.expr = t > tm.hay ? IF.hayret : IF.merak; if (t > tm.d2) { dp.head.look = KAMERA; dp.expr = IF.emin; }
    dp.head.look = bakF(BAS[DF], [hp.x, BAS[HK][1]]);
    const f = pIn(t, tm.hFis, tm.hGeri - 0.05, 0.25, 0.2);
    if (f > 0.01) {
      hp.head = { ...hp.head, tilt: -9 * f, look: [-0.6, 0.12] };
      hp.armL = { sh: lerp(hp.armL.sh, 18, f), el: lerp(hp.armL.el, -168, f) };
      np.head = { ...np.head, tilt: 6 * f };
    }
  }
  if (id === 'def2' || id === 'buldum') {
    dp.expr = IF.emin; dp.head.look = KAMERA; np.expr = IF.merak; np.head.look = bakF(BAS[NC], BAS[DF]);
    if (id === 'buldum') { dp.expr = IF.gulus; dp.y -= H.buldumHop(t, tm.buldum, 46); }
  }
  if (id === 'nec2') {
    // q1 (14 Ara): Necmi seyircinin şüphesini söyler, gözlerini kısıp Hikmet'e bakar; Hikmet Bey kaşını kaldırır.
    // q2: Hikmet Bey "Peki…" diye sorar (kamera ona itilir); Necmi düşünür.
    const sorgu = t < tm.q1say - 0.05;
    np.expr = t < tm.q2 ? (sorgu ? IF.supheli : IF.merak) : IF.dusun;
    np.head.look = t < tm.q2 ? bakF(BAS[NC], BAS[HK]) : [0.25, 0.32];
    if (t < tm.q2) np.head = { ...np.head, tilt: 4 * pIn(t, tm.q1 - 0.05, tm.q1say + 0.3, 0.25) };
    hp.expr = t < tm.q1 + 0.35 ? IF.sinsi : t < tm.q2 - 0.1 ? IF.kas : IF.emin;
    hp.head.look = t < tm.q2 - 0.1 ? bakF(BAS[HK], BAS[NC]) : KAMERA;
  }
  if (id === 'sayac') {
    const u = t - tm.cd0;
    np.expr = u < 4.8 ? IF.dusun : IF.dusun2;
    np.head.look = [0.38 * Math.sin(TAU * u / 4.4 + 0.5), 0.3 + 0.16 * Math.sin(TAU * u / 3.1)];
    dp.head.look = [0.3 * Math.sin(TAU * u / 5.1 + 2.2), -0.02 + 0.06 * Math.sin(TAU * u / 2.9)]; dp.expr = IF.tebessum;
    const ce = W(t, tm.cd0 + 0.5, 0.4); dp.armR = { sh: lerp(dp.armR.sh, 18, ce), el: lerp(dp.armR.el, -168, ce) };
    hp.head.look = [0.26 * Math.sin(TAU * u / 3.8 + 1.1), 0.02]; hp.expr = IF.sinsi;
    asaEl = [hp.x + 165, 1135]; asaAci = -0.95 + 0.3 * Math.sin(TAU * u / 1.9);
    if (u > 6.2) H.onayla(hp, t, tm.cd0 + 6.3, 1, 0.5);
  }
  // Hikmet döndükten sonra değnek yeni yerinde (790)
  if (t >= tm.hAdim && id !== 'sayac') asaEl = [hp.x + 150, 1110];
  // Necmi'nin kumandası: sağ el göğüs önünde
  if (kumVar || t >= tm.kum) {
    const g = W(t, tm.kum, 0.35);
    nO.R = [kar(H.elYeri(NC, np, 'R', 'asagi'), [X[NC] + 70, 1225], g), g, 'A'];
  }

  // ——— çizim: Hikmet, Defne (Necmi'nin arkasında kalabilir), Necmi ———
  const klipli = (p, fn) => {
    if (p.x < KAPI.x - 110) return fn();
    ctx.save(); ctx.beginPath(); ctx.rect(-6000, -4000, 6000 + xf, 9000); ctx.clip(); fn(); ctx.restore();
  };
  if (!hYok) {
    const ciz = () => {
      if (!hYuru) hO.R = [asaEl, 1, 'B'];
      const h = oyna(K, t, tl, HK, hp, hO);
      asa(K, h.handR, hYuru ? (hp.facing > 0 ? -1.1 : -2.05) : asaAci); h.tut('R');
    };
    if (hYuru) klipli(hp, ciz); else ciz();
  }
  if (!dYok) {
    const d = oyna(K, t, tl, DF, dp, dO);
    if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem(DF, dp, 'head'), { son: tm.proof, k: dp.s / 245 });
    void d;
  }
  const n = oyna(K, t, tl, NC, np, nO);
  if (nO.R) { kumanda(K, n.handR, pIn(t, tm.ters - 0.12, tm.ters + 0.12, 0.08, 0.12)); n.tut('R'); }
}
