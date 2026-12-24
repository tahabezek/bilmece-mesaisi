// Bölüm 228 · HER GECE ODA DEĞİŞTİREN NECMİ (v4 "hikâye" dili, şartlı strateji bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_228_v5.md).
// Logline: Necmi her gece yan odaya geçmek zorundadır; Defne her sabah tek kapı açar ve onu kesinlikle bulacağını söyler (sayı verilmez: adım sayısı cevabın parçası).
// Kurgu: Hikmet Bey'in yazlık pansiyonu. Tek koridor, arka duvarda yan yana yedi kapı; her kapının üstünde 1–7 numara levhası.
// Kapılar ve levhalar aynı renk. Hikmet Bey ve Defne ön planda (koridorun bu yanında); Necmi yalnız gece sahnesinde görünür.
// GÖSTERME (görev):
//  · Defne'nin açtığı oda sırası; tek/çift odaların farklı renkte boyanması; güne göre işaret; takvim; Necmi'nin birden fazla gece yürüyüşü.
//  · Gece sahnesinde yalnız kaynaktaki örnek oynanır: 3 numaradan 4 numaraya tek geçiş.
//  · Defne h2'de yalnız ortadaki kapının (4) koluna uzanır, açmaz; başka hiçbir kapıya bakış/işaret dizisi yok.
//  · Sayaç rakamsızdır.
// Her kare t'nin saf fonksiyonudur; Math.random yok (toz zerreleri tohumlu üreteçten bir kez kurulur); anlar ses çizelgesinin kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const HK = 'hikmet', DF = 'defne', NC = 'necmi';

// İfadeler: hiçbirinde ağız açık değil (yalnız konuşanın ağzı oynar)
const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  rahat: { brow: 0.03, browTilt: -0.05, eye: 0.95, pupil: 1, curve: 0.3, open: 0, w: 1.0 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.9, pupil: 1, curve: 0.46, open: 0, w: 1.0 },
  merak: { brow: 0.07, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  dusun: { brow: 0.06, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.02, open: 0, w: 0.8 },
  dusun2: { brow: 0.03, browTilt: 0.28, eye: 0.86, pupil: 1, curve: -0.08, open: 0, w: 0.8 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.7, open: 0, w: 1.14 },
  emin: { brow: 0.02, browTilt: 0.12, eye: 0.88, pupil: 1, curve: 0.38, open: 0, w: 1.0 },
  sinsi: { brow: -0.02, browTilt: 0.3, eye: 0.72, pupil: 1, curve: 0.5, open: 0, w: 1.05 },
  kararli: { brow: -0.01, browTilt: 0.2, eye: 0.92, pupil: 1, curve: 0.22, open: 0, w: 0.95 },
};

// ═══════════════════════════ Ölçüler ═══════════════════════════
const KAPI_X = i => 540 + 300 * (i - 4);          // i = 1..7 kapı ortası (dünya x)
const KAPI_W = 230, KAPI_H = 780, KAPI_Y = 720, ZEMIN = 1500, LEVHA_Y = 625;
const FG_Y = 2650;                                // ön plan (Hikmet Bey ve Defne koridorun bu yanında)
const X = { [HK]: 240, [DF]: 840 };
const K_ = { [HK]: 1.6, [DF]: 1.55 };
const KAPI_RENK = '#B9774A', KAPI_IC = '#203A3A';
const NC_X0 = KAPI_X(3), NC_X1 = 352;             // Necmi: 3 numaranın önü → 3 ile 4 arası (4'ün koluna uzanır)
// tohumlu toz zerreleri (döngü: ışık hüzmesinde yavaş süzülür)
const TOZ = (() => { const r = H.mulberry32(228); return Array.from({ length: 34 }, () => [r(), r(), 0.5 + r(), r() * TAU]); })();

// ═══════════════════════════ Mekân: pansiyon koridoru ═══════════════════════════
const ISIKLAR = { gun: M.ISIK.sabah, gece: M.ISIK.gece };
function koridor(K, t, I, gece) {
  const { ctx } = K;
  // tavan ve duvar
  K.rect(-900, -600, 2900, 980, H.mixHex(I.bant, '#0E2224', 0.35), 0);
  K.rect(-900, 380, 2900, ZEMIN - 380, I.duvar, 0);
  K.rect(-910, 372, 2920, 26, I.trim, LW * 0.7);
  // duvardaki ince yatay derz (sıva)
  ctx.save(); ctx.globalAlpha = 0.16;
  for (let y = 470; y < ZEMIN - 170; y += 92) K.line(-900, y, 2000, y, 3, I.bant);
  ctx.restore();
  // döngü 1: denizden yansıyan ışık benekleri (duvarda yavaşça kayar)
  ctx.save(); ctx.globalAlpha = gece ? 0.07 : 0.11;
  for (let i = 0; i < 14; i++) {
    const bx = -500 + i * 190 + 70 * Math.sin(t * 0.7 + i * 1.7), by = 470 + (i % 3) * 70 + 18 * Math.sin(t * 0.9 + i);
    const rx = 70 + 26 * Math.sin(t * 1.3 + i * 2.1), ry = 12 + 5 * Math.cos(t * 1.1 + i);
    K.ell(bx, by, rx, ry, gece ? '#B9D4CF' : '#F4F0DA', 0);
  }
  ctx.restore();
  // lambri ve süpürgelik
  K.rect(-900, ZEMIN - 160, 2900, 160, I.bant, 0);
  K.rect(-910, ZEMIN - 172, 2920, 22, I.trim, LW * 0.6);
  // zemin: ahşap tahtalar ve koridor boyunca kilim yolluk
  K.rect(-900, ZEMIN, 2900, 4000, I.zemin, 0);
  for (const dy of [40, 110, 210, 350, 540, 780, 1080, 1460, 1940, 2500]) K.line(-900, ZEMIN + dy, 2000, ZEMIN + dy, 3, I.zeminCizgi);
  const yol = [ZEMIN + 70, ZEMIN + 250];
  K.rect(-900, yol[0], 2900, yol[1] - yol[0], gece ? '#5E3A30' : '#A8503C', LW * 0.6);
  K.rect(-900, yol[0] + 22, 2900, yol[1] - yol[0] - 44, gece ? '#6E5636' : '#D9A54A', 0);
  for (let x = -900; x < 2000; x += 120) K.poly([[x, (yol[0] + yol[1]) / 2], [x + 60, yol[0] + 30], [x + 120, (yol[0] + yol[1]) / 2], [x + 60, yol[1] - 30]], gece ? '#5E3A30' : '#A8503C', 0);
  K.line(-900, ZEMIN, 2000, ZEMIN, LW, INK);
}
// Işık hüzmesi (gündüz güneş, gece ay): soldaki görünmeyen pencereden düz renkli çokgen; içinde toz zerreleri (döngü 2)
function huzme(K, t, gece) {
  const { ctx } = K, A = [[-700, 380], [-200, 380], [1900, ZEMIN + 700], [1100, ZEMIN + 700]];
  ctx.save(); ctx.globalAlpha = gece ? 0.07 : 0.1; K.poly(A, gece ? '#CFE3E0' : '#FFF1C9', 0); ctx.restore();
  ctx.save(); ctx.globalAlpha = gece ? 0.35 : 0.5;
  for (const [u, v, k, f] of TOZ) {
    const s = ((u + t * 0.018 * k) % 1 + 1) % 1, w = lerp(-450, 1500, s), y0 = lerp(380, ZEMIN + 700, s);
    const x = w + lerp(0, 800, v) + 18 * Math.sin(t * 0.8 * k + f), y = y0 + 14 * Math.cos(t * 0.6 * k + f);
    K.circ(x, y, 4 + 3 * k, gece ? '#DDEBE6' : '#FFF6DC', 0);
  }
  ctx.restore();
}
// Kapı + üstündeki numara levhası. Menteşe sağda (yon −1), kol solda.
function kapiCiz(K, i, acik, I) {
  const x = KAPI_X(i) - KAPI_W / 2;
  const k = M.kapi(K, x, KAPI_Y, KAPI_W, KAPI_H, { acik, yon: -1, ic: KAPI_IC, renk: KAPI_RENK, isik: I });
  // kapı paneli (iki kabartma)
  if (acik < 0.02) {
    const c = H.mixHex(KAPI_RENK, '#10292B', I.k * 0.7), d = H.mixHex(c, INK, 0.14);
    K.rect(x + 34, KAPI_Y + 60, KAPI_W - 68, 250, d, LW * 0.5, 8);
    K.rect(x + 34, KAPI_Y + 380, KAPI_W - 68, 330, d, LW * 0.5, 8);
    K.circ(k.kol[0], k.kol[1], 16, PAL.mustard, LW * 0.5);
  }
  // levha
  const lx = KAPI_X(i), lw = 120, lh = 110;
  K.rect(lx - lw / 2 + 6, LEVHA_Y - lh / 2 + 7, lw, lh, INK, 0, 14);
  K.rect(lx - lw / 2, LEVHA_Y - lh / 2, lw, lh, H.mixHex(PAL.cream, '#55625E', I.k * 0.8), LW * 0.7, 14);
  K.text(String(i), lx, LEVHA_Y + 34, 96, INK, 900);
  return k;
}
// Kapı kolu (kapı aralanınca açılan kanatla birlikte kayar)
function kolYeri(i, acik) {
  const a = clamp01(acik) * 82 * Math.PI / 180, lw = KAPI_W * Math.cos(a), xh = KAPI_X(i) + KAPI_W / 2;
  return [xh - lw * 0.84, KAPI_Y + KAPI_H * 0.56 + 6 * Math.sin(a)];
}
// Duvar apliği (gece yanar)
function aplik(K, x, y, on) {
  const { ctx } = K;
  if (on > 0.01) { ctx.save(); ctx.globalAlpha = 0.16 * on; K.poly([[x - 30, y + 20], [x + 30, y + 20], [x + 110, y + 330], [x - 110, y + 330]], '#F6D98C', 0); ctx.restore(); }
  K.rect(x - 8, y - 6, 16, 26, '#3A4A48', LW * 0.5, 4);
  K.poly([[x - 34, y + 22], [x - 20, y - 30], [x + 20, y - 30], [x + 34, y + 22]], H.mixHex('#D8CFB8', '#F8DC8A', on), LW * 0.6);
}
// Ayaklı vantilatör (ön plan; döngü: kafa sağa sola döner, pervane döner)
function vantilator(K, x0, y0, t, k = 1.5) {
  K.ctx.save(); K.ctx.translate(x0, y0); K.ctx.scale(k, k); vantilator0(K, 0, 0, t); K.ctx.restore();
}
function vantilator0(K, x, y, t) {
  const { ctx } = K, yaw = Math.sin(t * 0.9) * 0.55, sx = Math.cos(yaw), hx = x + 40 * Math.sin(yaw), hy = y - 520;
  K.ell(x, y - 10, 110, 26, '#3E4A48', LW * 0.7);
  K.rect(x - 12, hy + 40, 24, y - hy - 50, '#D7D2C4', LW * 0.6, 8);
  K.rect(hx - 34 * sx - 10, hy - 20, 68 * sx + 20, 60, '#D7D2C4', LW * 0.6, 14);
  ctx.save(); ctx.translate(hx, hy); ctx.scale(Math.max(0.35, sx), 1);
  K.circ(0, 0, 118, '#E9E4D6', LW * 0.7);
  for (let b = 0; b < 3; b++) {
    const a = t * 14 + b * TAU / 3;
    ctx.save(); ctx.rotate(a); K.ell(0, -58, 32, 56, '#7FB2A8', LW * 0.4); ctx.restore();
  }
  K.circ(0, 0, 22, '#C1652A', LW * 0.5);
  ctx.save(); ctx.globalAlpha = 0.55;
  for (let r = 40; r <= 112; r += 36) { ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.lineWidth = 3; ctx.strokeStyle = '#6E7C78'; ctx.stroke(); }
  for (let a = 0; a < 12; a++) K.line(0, 0, Math.cos(a * TAU / 12) * 118, Math.sin(a * TAU / 12) * 118, 3, '#6E7C78');
  ctx.restore();
  ctx.restore();
}
// Defne'nin anahtarı (pirinç halka + tek anahtar); el: tutulan nokta, a: anahtarın yönü
function anahtar(K, el, a, k = 1) {
  const { ctx } = K;
  ctx.save(); ctx.translate(el[0], el[1]); ctx.rotate(a); ctx.scale(k, k);
  ctx.beginPath(); ctx.arc(-26, 0, 20, 0, TAU); ctx.lineWidth = 7; ctx.strokeStyle = '#C79A3A'; ctx.stroke();
  K.circ(10, 0, 22, '#E2B54C', LW * 0.6); K.circ(10, 0, 8, '#7A5A22', 0);
  K.rect(28, -7, 70, 14, '#E2B54C', LW * 0.6, 4);
  K.rect(78, 6, 10, 16, '#E2B54C', LW * 0.5, 2); K.rect(92, 6, 8, 12, '#E2B54C', LW * 0.5, 2);
  ctx.restore();
}

// Tat (14 Ara revizyon): Necmi gece uyku takkesiyle (lacivert-krem çizgili; kırmızı Noel şapkası gibi okunuyordu, ucu sarkık, ponponlu). Bilmeceye bilgi eklemez; yalnız gece planında.
// Uç, başın dönüşüne ve yürüyüşe göre sallanır (kapalı form: yürüyüşte sönümlü sinüs; boşta sallanma yok).
function takke(K, t, p, tm) {
  const { ctx } = K, side = p.view === 'side';
  const [hx, hy] = H.eklem(NC, p, 'head'), s = p.s, f = side ? (p.facing || 1) : 1;
  const w = 0.96 / 2 * (side ? 1.05 : 1), h = 0.98 / 2;
  const yurU = t >= tm.yur ? Math.exp(-(t - tm.yur) * 1.6) : 0;
  const sal = (p.head?.look?.[0] || 0) * -0.35 + (t >= tm.yur ? 0.22 * Math.sin((t - tm.yur) * TAU * 1.3) * yurU : 0);
  ctx.save(); ctx.translate(hx, hy); ctx.scale(s * f, s); ctx.rotate((p.head?.tilt || 0) * Math.PI / 180);
  const lw = 0.05, RED = '#3F5C7E', KR = '#EFE6D0';
  // sarkan uç: tepeden arkaya/sola, ucunda ponpon
  const a = -0.35 + sal, L = 0.62, ux = -0.05 - Math.cos(a) * L, uy = -h * 1.05 + Math.sin(a) * L * 0.4 + 0.18;
  ctx.beginPath();
  ctx.moveTo(-w * 0.55, -h * 0.78);
  ctx.quadraticCurveTo(-w * 0.9, -h * 1.25, ux, uy);
  ctx.quadraticCurveTo(-w * 0.2, -h * 1.45, w * 0.35, -h * 1.0);
  ctx.closePath(); ctx.fillStyle = RED; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  // kubbe
  ctx.beginPath();
  ctx.moveTo(-w * 1.08, -h * 0.3);
  ctx.bezierCurveTo(-w * 1.1, -h * 1.2, w * 1.1, -h * 1.25, w * 1.08, -h * 0.3);
  ctx.closePath(); ctx.fillStyle = RED; ctx.fill(); ctx.stroke();
  // çizgiler (krem)
  ctx.save(); ctx.clip();
  for (const yy of [-0.62, -0.92]) { ctx.beginPath(); ctx.moveTo(-w * 1.2, h * yy + 0.03); ctx.quadraticCurveTo(0, h * yy - 0.05, w * 1.2, h * yy + 0.03); ctx.lineWidth = 0.06; ctx.strokeStyle = KR; ctx.stroke(); }
  ctx.restore();
  // kıvrık ağız (bant)
  ctx.beginPath(); ctx.moveTo(-w * 1.12, -h * 0.22); ctx.quadraticCurveTo(0, -h * 0.42, w * 1.12, -h * 0.22);
  ctx.lineTo(w * 1.1, -h * 0.42); ctx.quadraticCurveTo(0, -h * 0.62, -w * 1.1, -h * 0.42); ctx.closePath();
  ctx.fillStyle = KR; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
  // ponpon
  ctx.beginPath(); ctx.arc(ux, uy, 0.09, 0, TAU); ctx.fillStyle = KR; ctx.fill(); ctx.stroke();
  ctx.restore();
}

// ═══════════════════════════ Sayaç ve soru panosu (227 düzeni; sayaç rakamsız) ═══════════════════════════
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
  return y0 + h;
}

// ═══════════════════════════ build ═══════════════════════════
const kam = ([wx, wy], [sx, sy], z) => [z, Math.round(wx - (sx - 540) / z), Math.round(wy - (sy - 960) / z)];
const onplan = (key, o = {}) => H.kisi(key, { x: X[key], y: FG_Y, s: H.BOY[key] * K_[key], ...POZ.dur, expr: IF.notr, ...o, head: { tilt: 0, look: [0, 0.02], ...(o.head || {}) } });
const necmiOn = (x, o = {}) => H.kisi(NC, { x, ...POZ.dur, expr: IF.merak, ...o, head: { tilt: 0, look: [0, 0.02], ...(o.head || {}) } });
const BAS = { [HK]: H.eklem(HK, onplan(HK), 'head'), [DF]: H.eklem(DF, onplan(DF), 'head') };
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    h1: T('h1'), yan: T('h1:6'), yedi: T('h1:8'), var: T('h1:10'), necmi: T('h1:11'), hangi: T('h1:16'), defne: T('h1:19'), bilmiyor: T('h1:21'), h1s: T('h1>'),
    h2: T('h2'), sabah: T('h2:3'), bir: T('h2:5'), kapisini: T('h2:7'), acabilir: T('h2:8'), h2s: T('h2>'),
    c1: T('c1'), sag: T('c1:5'), sol: T('c1:8'), zorunda: T('c1:11'), ayni: T('c1:12'), kalamam: T('c1:14'), atla: T('c1:16'), kor: T('c1:17'), cik: T('c1:18'), c1s: T('c1>'),
    c2: T('c2'), uc: T('c2:1'), ertesi: T('c2:4'), iki: T('c2:7'), dort: T('c2:10'), olurum: T('c2:12'), ustelik: T('c2:13'), onceden: T('c2:17'), kac: T('c2:21'), c2s: T('c2>'),
    d1: T('d1'), onuncu: T('d1:2'), kesin: T('d1:3'), d1s: T('d1>'),
    q1: T('q1'), odalari: T('q1:2'), sira: T('q1:4'), q1s: T('q1>'),
  };
  // Necmi'nin tek geçişi (3 → 4): "olurum"da yürür, 4'ün kapısını açar
  tm.yur = tm.olurum + 0.1; tm.yurS = tm.yur + 0.85; tm.kol = tm.yurS + 0.05; tm.ac = tm.kol + 0.32;
  const KAM = {
    genis: kam([540, LEVHA_Y], [540, 540], 0.5),
    ikili: kam([540, LEVHA_Y], [540, -70], 0.8),
    kapi: kam([390, LEVHA_Y], [540, 650], 1.4),
    gece: kam([240, LEVHA_Y], [540, 650], 1.05),
    gece2: kam([400, LEVHA_Y], [540, 600], 1.45),
    sabah: kam([BAS[DF][0], BAS[DF][1]], [600, 900], 1.35),
    hik: kam([BAS[HK][0], BAS[HK][1]], [500, 900], 1.4),
    sayac: kam([540, LEVHA_Y], [540, 840], 0.5),
  };
  tm.KAM = KAM;
  const film = H.sahneler([
    { id: 'genis', t0: 0, cam: [[0, ...KAM.genis]], itme: [1.03, 540, 700] },
    // h2 de bu planda: konuşan Hikmet Bey kadrajda kalır; kamera h2'de Defne'ye doğru kayar (kesmesiz)
    { id: 'ikili', t0: tm.necmi - 0.12, cam: [[0, ...KAM.ikili], [tm.h2 - 0.15, ...kam([700, BAS[DF][1]], [620, 900], 0.95)]] },
    { id: 'gece', t0: tm.c1 - 0.12, cam: [[0, ...KAM.gece], [tm.uc - 0.15, ...kam([240, LEVHA_Y], [540, 650], 1.2)], [tm.iki - 0.45, ...KAM.gece], [tm.ustelik - 0.6, ...KAM.gece2]], gece: true },
    { id: 'sabah', t0: tm.d1 - 0.12, cam: [[0, ...KAM.sabah]], itme: [1.035, 600, 900] },
    { id: 'hik', t0: tm.q1 - 0.12, cam: [[0, ...KAM.hik]], itme: [1.035, 460, 900] },
    { id: 'sayac', t0: cd0, cam: [[0, ...KAM.sayac]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...KAM.sabah]] },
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
    if (sc.id === 'sayac') itme(cam, clamp01((t - tm.cd0) / 10), 1.035, 540, 1100);
    if (sc.id === 'buldum') itme(cam, clamp01((t - tm.buldum) / 6), 1.06, 600, 900);
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    // zaman hapları: geceye geçiş ve sabaha dönüş (zaman atlaması; yalnız "GECE" / "SABAH", gün sayısı yok)
    H.zamanHapi(K, t, tm.c1 + 0.1, tm.c1 + 1.6, 'GECE', { y: B.top + 70, saat: 23.5 });
    H.zamanHapi(K, t, tm.d1 + 0.1, tm.d1 + 1.6, 'SABAH', { y: B.top + 70, saat: 8.0 });
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    if (id === 'sayac') sorular(K, t, tm, ep.sorular || [], B.top + 106);
    if (t < tm.end && !(t >= tm.cd0 - 0.05 && t < tm.buldum - 0.05))
      H.altyazi(K, S.tl, t, B.cam, B.heads, { y: 1300, split: { h1: 11, c1: 12, c2: 13 } });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

const bakF = (h, q, kx = 380, ky = 420) => [Math.max(-0.8, Math.min(0.8, (q[0] - h[0]) / kx)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / ky))];
const KAMERA = [0, 0.02];

// Necmi'nin gece pozu: 3'ün önünde → yürür (3 → 4 arası) → 4'ün kapısını açar
function necmiPoz(t, tm) {
  if (t >= tm.yur && t < tm.yurS) return { p: H.yuru(NC, t, { t0: tm.yur, x0: NC_X0, x1: NC_X1, t1: tm.yurS }), yan: true };
  return { p: necmiOn(t < tm.yur ? NC_X0 : NC_X1), yan: false };
}
function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tl, gece = !!B.sc.gece;
  const I = gece ? ISIKLAR.gece : ISIKLAR.gun;
  koridor(K, t, I, gece);
  // kapılar: gece 3 açık (Necmi oradan çıktı), 4 Necmi açınca açılır; gündüz hepsi kapalı
  const acik4 = gece ? ease.state(seg(t, tm.ac, 0.5)) * 0.8 : 0;
  for (let i = 1; i <= 7; i++) kapiCiz(K, i, gece && i === 3 ? 0.8 : i === 4 ? acik4 : 0, I);
  for (let i = 1; i <= 6; i++) aplik(K, (KAPI_X(i) + KAPI_X(i + 1)) / 2, 860, gece ? 1 : 0);
  huzme(K, t, gece);

  if (gece) { necmiSahnesi(K, t, S, B); return; }

  const hp = onplan(HK, { expr: IF.rahat }), hO = { heads };
  const dp = onplan(DF, { expr: IF.tebessum }), dO = { heads };
  const konusan = (() => { for (const l of tl.lines) if (t >= l.t0 - 0.1 && t < l.t1 + 0.25) return l.who; return null; })();
  const bak = (k, hedef) => bakF(BAS[k], hedef, 380, 420);
  for (const [k, p] of [[HK, hp], [DF, dp]]) p.head.look = konusan && konusan !== k && konusan !== NC ? bak(k, BAS[konusan]) : KAMERA;

  // Defne'nin anahtarı: sol elde (ekranın solu), göğüs altında
  let dAn = null;
  if (id === 'genis') {
    // "yan yana yedi oda": Hikmet Bey açık avuçla koridor boyunca soldan sağa süpürür (tek kapıyı göstermez)
    const g = pIn(t, tm.yan - 0.1, tm.necmi - 0.1, 0.35, 0.3), s = ease.state(seg(t, tm.yan, Math.max(0.6, tm.var - tm.yan)));
    if (g > 0.01) hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [lerp(X[HK] + 120, X[HK] + 380, s), BAS[HK][1] + 330 - 60 * s], g), g, 'B'];
    dp.head.look = t > tm.yan && t < tm.necmi ? H.iz([[tm.yan, [-0.5, -0.45]], [tm.var, [0.5, -0.45], Math.max(0.6, tm.var - tm.yan)]], t) : dp.head.look;
    dp.expr = IF.merak;
  }
  if (id === 'ikili') {
    // "Necmi bunlardan birinde saklanıyor": Defne kapılara göz gezdirir; "Defne bilmiyor": omuz silker
    dp.expr = t > tm.defne ? IF.dusun2 : IF.merak;
    dp.head.look = H.iz([[tm.necmi, bak(DF, BAS[HK])], [tm.necmi + 0.6, [-0.35, -0.5], 0.4], [tm.hangi, [0.35, -0.5], 0.9], [tm.defne - 0.1, bak(DF, BAS[HK]), 0.3]], t);
    if (t > tm.defne - 0.2) Object.assign(dp, H.omuzSilk(dp, t, tm.defne + 0.05, 0.6));
    const g = pIn(t, tm.necmi + 0.05, tm.hangi + 0.3, 0.3, 0.35);
    if (g > 0.01) hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [X[HK] + 300, BAS[HK][1] + 150], g), g, 'B'];
    hp.head.look = H.iz([[tm.necmi, [0.3, -0.4]], [tm.hangi, bak(HK, BAS[DF]), 0.3]], t);
  }
  if (id === 'sayac') {
    const u = t - tm.cd0, c0 = tm.cd0;
    hp.expr = u < 5 ? IF.dusun2 : IF.dusun;
    hp.head.look = H.iz([[c0, bak(HK, BAS[DF])], [c0 + 2.6, [0.05, -0.45], 0.4], [c0 + 5.6, bak(HK, BAS[DF]), 0.35], [c0 + 8.2, KAMERA, 0.35]], t);
    dp.expr = u < 4 ? IF.dusun : IF.kararli;
    dp.head.look = H.iz([[c0, [0, -0.5]], [c0 + 1.8, bak(DF, BAS[HK]), 0.35], [c0 + 4.4, [0, -0.5], 0.4], [c0 + 7.2, KAMERA, 0.35]], t);
    const g = W(t, c0 + 0.4, 0.4);
    hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [BAS[HK][0] + 20, BAS[HK][1] + 250], g), g, 'A'];
  }
  if (id === 'sabah' || id === 'buldum') {
    // "Yine de sizi kesinlikle bulacağım, Necmi Bey.": Defne koridora bakar, sonra kameraya; "kesinlikle"de baş sallar
    dp.expr = IF.kararli;
    dp.head.look = H.iz([[tm.d1, [-0.6, -0.35]], [tm.onuncu, KAMERA, 0.35]], t);
    H.onayla(dp, t, tm.kesin + 0.05, 1, 0.4);
    if (id === 'buldum') { dp.expr = IF.gulus; dp.head.look = KAMERA; dp.y -= H.buldumHop(t, tm.buldum, 46 * K_[DF]); }
  }
  if (id === 'hik') {
    // "Defne odaları hangi sırayla açmalı?": açık avuç kapılar boyunca yatay yay çizer, sonra kameraya döner
    hp.expr = IF.merak;
    const g = pIn(t, tm.odalari - 0.15, tm.q1s + 0.3, 0.3, 0.35), s = ease.state(seg(t, tm.odalari, 0.9));
    if (g > 0.01) hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [lerp(X[HK] + 160, X[HK] + 420, s), BAS[HK][1] + 330 - 50 * s], g), g, 'B'];
    hp.head.look = H.iz([[tm.q1, [0.45, -0.3]], [tm.sira, KAMERA, 0.35]], t);
  }

  // ——— Defne kapı planı (h2): ortadaki kapının (4) koluna uzanır, açmaz ———

  // ——— çizim: Hikmet Bey → Defne → vantilatör ———
  if (id !== 'sabah' && id !== 'buldum') oyna(K, t, tl, HK, hp, hO);   // yakın planda kenarda yarım Hikmet kalmasın
  dO.L = [H.elYeri(DF, dp, 'L', 'gogus'), 1, 'A'];
  let anA = -0.5, parmakD = 0;
  if (id === 'ikili') {
    // h2 "yalnızca bir": sağ işaret parmağı kalkar; "kapısını açabilir": anahtarı kaldırıp gösterir (hiçbir kapıyı açmaz)
    const f = pIn(t, tm.bir - 0.3, tm.kapisini - 0.05, 0.28, 0.3), r = pIn(t, tm.kapisini - 0.05, tm.h2s + 0.4, 0.3, 0.35);
    if (f > 0.01) { dO.R = [kar(H.elYeri(DF, dp, 'R', 'asagi'), H.elYeri(DF, dp, 'R', 'yukari'), f), f, 'B']; parmakD = f; }
    if (r > 0.01) { dO.L = [kar(H.elYeri(DF, dp, 'L', 'gogus'), H.elYeri(DF, dp, 'L', 'yukari'), r), 1, 'B']; anA = lerp(-0.5, -1.6, r); }
    if (t > tm.h2) { dp.expr = IF.emin; dp.head.look = bak(DF, BAS[HK]); }
  }
  const d = oyna(K, t, tl, DF, dp, dO);
  anahtar(K, d.handL, anA, dp.s / 245 * 0.8);
  if (parmakD > 0.6) d.parmak('R', 1, { yon: -Math.PI / 2 });
  d.tut('L');
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem(DF, dp, 'head'), { son: tm.proof, k: dp.s / 245 });
  vantilator(K, 1250, FG_Y + 40, t);
}

// h2: Defne koridorda, 3 ile 4 arasında; "yalnızca bir"de işaret parmağı, "kapısını açabilir"de anahtarla kola uzanır (açmaz)
function kapiPlani(K, t, S, B) {
  const { tm } = S, tl = S.tl;
  const dp = H.kisi(DF, { x: 300, ...POZ.dur, expr: IF.emin, head: { tilt: 0, look: KAMERA } });
  const kol = kolYeri(4, 0);
  dp.head.look = H.iz([[tm.h2, KAMERA], [tm.kapisini - 0.1, [0.6, 0.1], 0.3]], t);
  const f = pIn(t, tm.bir - 0.3, tm.kapisini - 0.05, 0.28, 0.3);
  const r = W(t, tm.kapisini - 0.05, 0.3);
  const dO = { heads: B.heads };
  if (f > 0.01) dO.L = [kar(H.elYeri(DF, dp, 'L', 'asagi'), H.elYeri(DF, dp, 'L', 'yukari'), f), f, 'B'];
  dO.R = [kar(H.elYeri(DF, dp, 'R', 'gogus'), H.elYeri(DF, dp, 'R', 'yukari'), r), 1, 'B'];
  const d = oyna(K, t, tl, DF, dp, dO);
  anahtar(K, d.handR, lerp(-0.1, -1.35, r), 1);
  d.tut('R');
  if (f > 0.6) d.parmak('L', 1, { yon: -Math.PI / 2 });
}

// c1–c2: gece, Necmi
function necmiSahnesi(K, t, S, B) {
  const { tm } = S, tl = S.tl;
  const { p: np, yan } = necmiPoz(t, tm);
  const nO = { heads: B.heads };
  if (!yan) {
    np.expr = IF.merak;
    // c1: "sağımdaki" → sol kol (ekranın solu, 2 numaraya doğru); "solumdaki" → sağ kol (4 numaraya doğru)
    const a = pIn(t, tm.sag - 0.2, tm.zorunda + 0.4, 0.3, 0.35), b = pIn(t, tm.sol - 0.2, tm.zorunda + 0.4, 0.3, 0.35);
    if (t < tm.c1s + 0.3) {
      if (a > 0.01) nO.L = [kar(H.elYeri(NC, np, 'L', 'asagi'), [np.x - 260, 1110], a), a, 'B'];
      if (b > 0.01) nO.R = [kar(H.elYeri(NC, np, 'R', 'asagi'), [np.x + 260, 1110], b), b, 'B'];
      np.head.look = H.iz([[tm.c1, KAMERA], [tm.sag, [-0.6, -0.1], 0.3], [tm.sol, [0.6, -0.1], 0.3], [tm.zorunda + 0.2, KAMERA, 0.3]], t);
      // "kalamam, atlayamam, çıkamam": işaret parmağı sallanır, baş üç kez iki yana
      const w = pIn(t, tm.ayni - 0.1, tm.c1s + 0.1, 0.3, 0.3);
      if (w > 0.01) {
        const sal = Math.sin((t - tm.ayni) * TAU * 1.6) * 26 * w;
        nO.R = [kar(H.elYeri(NC, np, 'R', 'asagi'), [np.x + 120 + sal, 1010], w), w, 'B'];
        np.head.look = [0.22 * Math.sin((t - tm.ayni) * TAU * 1.0) * w, 0.02];
        np.expr = IF.emin;
      }
      var parmakR = w;
    } else {
      // c2: "üç numaralı" → üstündeki levhayı gösterir; "iki" → 2'nin levhası, "dört" → 4'ün levhası
      const u = pIn(t, tm.uc - 0.2, tm.ertesi, 0.3, 0.3);
      if (u > 0.01) nO.R = [kar(H.elYeri(NC, np, 'R', 'asagi'), H.elYeri(NC, np, 'R', 'yukari'), u), u, 'B'];
      const a2 = pIn(t, tm.iki - 0.22, tm.olurum - 0.05, 0.25, 0.25), b2 = pIn(t, tm.dort - 0.22, tm.olurum - 0.05, 0.25, 0.25);
      if (a2 > 0.01) nO.L = [kar(H.elYeri(NC, np, 'L', 'asagi'), [np.x - 280, 1010], a2), a2, 'B'];
      if (b2 > 0.01) nO.R = [kar(H.elYeri(NC, np, 'R', 'asagi'), [np.x + 280, 1010], b2), b2, 'B'];
      np.head.look = H.iz([[tm.c2, KAMERA], [tm.uc, [0.15, -0.5], 0.3], [tm.ertesi, KAMERA, 0.3], [tm.iki - 0.1, [-0.6, -0.45], 0.22], [tm.dort - 0.1, [0.6, -0.45], 0.22], [tm.olurum, KAMERA, 0.3]], t);
      if (t >= tm.yurS) {
        // 4'ün kapısını açar, sonra "planını önceden bilip": şakağına dokunur, sinsi gülümser
        const k = pIn(t, tm.kol - 0.25, tm.ac + 0.55, 0.25, 0.3);
        if (k > 0.01) nO.R = [kar(H.elYeri(NC, np, 'R', 'asagi'), kolYeri(4, ease.state(seg(t, tm.ac, 0.5)) * 0.8), k), k, 'A'];
        np.head.look = H.iz([[tm.yurS, [0.6, 0]], [tm.ac + 0.5, KAMERA, 0.3]], t);
        const s = pIn(t, tm.onceden - 0.2, tm.kac + 0.1, 0.3, 0.3);
        if (s > 0.01) {   // sinsi sinsi ellerini ovuşturur (göğüs hizasında)
          const g = H.eklem(NC, np, 'neck'), o = 12 * Math.sin((t - tm.onceden) * TAU * 2.2) * s;
          nO.L = [kar(H.elYeri(NC, np, 'L', 'asagi'), [g[0] - 14 + o, g[1] + 150], s), s, 'A'];
          nO.R = [kar(H.elYeri(NC, np, 'R', 'asagi'), [g[0] + 14 + o, g[1] + 156], s), s, 'A'];
        }
        np.expr = t > tm.ac + 0.4 ? IF.sinsi : IF.merak;
      }
    }
  }
  const n = oyna(K, t, tl, NC, np, nO);
  takke(K, t, np, tm);
  if (!yan && t < tm.c1s + 0.3 && t > tm.ayni - 0.1 && parmakR > 0.6) n.parmak('R', 1, { yon: -Math.PI / 2 });
  if (!yan && t >= tm.c1s + 0.3 && t < tm.ertesi && pIn(t, tm.uc - 0.2, tm.ertesi, 0.3, 0.3) > 0.6) n.parmak('R', 1, { yon: -Math.PI / 2 });
  if (!yan && t >= tm.c1s + 0.3 && t < tm.olurum) {
    if (pIn(t, tm.iki - 0.22, tm.olurum - 0.05, 0.25, 0.25) > 0.6) n.parmak('L', 1, { yon: Math.PI - 0.25 });
    if (pIn(t, tm.dort - 0.22, tm.olurum - 0.05, 0.25, 0.25) > 0.6) n.parmak('R', 1, { yon: -0.25 });
  }
  if (!yan && t >= tm.yurS && pIn(t, tm.kol - 0.25, tm.ac + 0.55, 0.25, 0.3) > 0.8) n.tut('R');
  vantilator(K, 1250, FG_Y + 40, t);
}
