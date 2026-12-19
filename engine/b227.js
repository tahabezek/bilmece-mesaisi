// Bölüm 227 · EN ZAYIF ATICI (v4 "hikâye" dili, şartlı olasılık bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_227_v5.md).
// Logline: üç kişilik lazer oyununda en zayıf olan Necmi'ye ilk sırasında pas hakkı verilir; kime ateş etmeli?
// Kurgu: şirket gezisinde lazer oyun salonu. Üç kişi üçgen biçiminde, önden: Hikmet Bey önde solda, Necmi önde sağda, Defne
// arkada ortada (uzakta, küçük ölçek). Önlerinde alçak siperler. Üçü de lazer yeleği giymiş; yelekler hep yeşil.
// Her oyuncunun başının üstünde bir sıra lambası var (d1'de sıra söylendikçe yanar).
// GÖSTERME (görev):
//  · Necmi'nin karar anı (namlunun bir kişiye dönmesi, havaya ya da yere ateş); herhangi bir atış ya da sonucu; lazer ışını yok.
//  · Yüzde, kesir, olasılık ağacı, kimin kime ateş ettiği. Kimse vurulmaz, oyun başlamaz, yelekler hep yeşil.
//  · Silahlar oyuncak lazer tabancası (turuncu-beyaz plastik, yeşil mercek); namlular hep aşağıda, kimseye dönmez.
//  · Sayaç rakamsızdır (cevap bir yüzde).
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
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
  hayret: { brow: 0.09, browTilt: -0.1, eye: 1.28, pupil: 0.75, curve: 0.02, open: 0, w: 0.7 },
  dusun: { brow: 0.06, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.02, open: 0, w: 0.8 },
  dusun2: { brow: 0.03, browTilt: 0.28, eye: 0.86, pupil: 1, curve: -0.08, open: 0, w: 0.8 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.7, open: 0, w: 1.14 },
  emin: { brow: 0.02, browTilt: 0.12, eye: 0.88, pupil: 1, curve: 0.38, open: 0, w: 1.0 },
  mahcup: { brow: 0.06, browTilt: 0.3, eye: 0.92, pupil: 1, curve: 0.12, open: 0, w: 0.85 },
  gergin: { brow: 0.08, browTilt: 0.22, eye: 1.15, pupil: 0.8, curve: -0.12, open: 0, w: 0.75 },
};

// ═══════════════════════════ Ölçüler ═══════════════════════════
const X = { [HK]: 250, [DF]: 560, [NC]: 890 };
const DF_Y = 1330, DF_S = 0.86, NC_Y = 1700, NC_S = 1.12;
const DUVAR_Y = 1170;                                  // duvar-zemin çizgisi
const LAMBA = { [NC]: [890, 950], [HK]: [250, 680], [DF]: [560, 665] };
const TURUNCU = '#E8833A', TURUNCU2 = '#C1652A', BEYAZ = '#F2EEE4', MERCEK = '#4FC46A';
const YESIL = '#3FBF62', YESIL_ACIK = '#B4F2BD', YELEK = '#34403C';
const SIPER = '#D9822B', SIPER2 = '#B4641F';

// ═══════════════════════════ Mekân: lazer oyun salonu ═══════════════════════════
function salon(K, t) {
  const { ctx } = K;
  // duvar: koyu petrol, açık petrol paneller, köşeli boya şeritleri
  K.rect(-900, -400, 2900, DUVAR_Y + 400, '#1C3638', 0);
  for (let i = -3; i < 9; i++) {
    const x = i * 230;
    K.poly([[x + 12, 120], [x + 218, 120], [x + 218, DUVAR_Y - 40], [x + 12, DUVAR_Y - 40]], '#22464A', LW * 0.5);
  }
  K.poly([[-900, 900], [2000, 690], [2000, 740], [-900, 950]], PAL.mustard, LW * 0.6);
  K.poly([[-900, 975], [2000, 765], [2000, 790], [-900, 1000]], PAL.coral, LW * 0.6);
  // döngü 1: duvardaki iki döner ikaz lambası, duvarda süpüren düz ışık dilimi
  for (const [bx, by, f] of [[95, 800, 0], [985, 780, 0.5]]) {
    const a = TAU * (t / 2.4 + f), sx = Math.cos(a);
    ctx.save(); ctx.globalAlpha = 0.07 * (0.4 + 0.6 * Math.abs(sx));
    K.poly([[bx, by], [bx + 520 * sx - 40, by - 260], [bx + 520 * sx + 60, by + 230]], '#F2C14E', 0);
    ctx.restore();
    K.rect(bx - 26, by + 18, 52, 22, '#4A5452', LW * 0.6, 6);
    K.ell(bx, by + 8, 22, 26, '#E39B2E', LW * 0.6);
    K.rect(bx - 6 + 14 * sx, by - 8, 12, 30, '#FBE3A6', 0, 4);
  }
  // zemin
  K.rect(-900, DUVAR_Y, 2900, 1400, '#2C4340', 0);
  K.line(-900, DUVAR_Y, 2000, DUVAR_Y, LW, INK);
  ctx.save(); ctx.globalAlpha = 0.5;
  for (const [a, b] of [[[-200, 1230], [1300, 1230]], [[-400, 1560], [1500, 1560]]]) { ctx.setLineDash([60, 40]); K.line(a[0], a[1], b[0], b[1], 8, PAL.mustard); }
  ctx.setLineDash([]); ctx.restore();
}
// Sıra lambası: tavandan sarkan, yanınca hardal; altına düz ışık konisi
function lamba(K, [x, y], on, k = 1) {
  const { ctx } = K;
  K.line(x, -300, x, y - 30 * k, 6, '#0F2224');
  if (on > 0.01) { ctx.save(); ctx.globalAlpha = 0.22 * on; K.poly([[x - 26 * k, y + 10 * k], [x + 26 * k, y + 10 * k], [x + 120 * k, y + 250 * k], [x - 120 * k, y + 250 * k]], '#F2C14E', 0); ctx.restore(); }
  K.poly([[x - 40 * k, y + 8 * k], [x - 24 * k, y - 30 * k], [x + 24 * k, y - 30 * k], [x + 40 * k, y + 8 * k]], '#4A5452', LW * 0.7);
  K.ell(x, y + 10 * k, 30 * k, 12 * k, H.mixHex('#59625F', '#F4C64F', on), LW * 0.6);
}
// Alçak siper: turuncu köpük blok, üstte hardal led sırası (döngü: sırayla yanar)
function siper(K, x0, x1, y0, y1, t, f = 0) {
  K.rect(x0, y0, x1 - x0, y1 - y0, SIPER, LW, 22);
  K.rect(x0 + 6, y0 + 6, x1 - x0 - 12, 26, SIPER2, 0, 14);
  K.rect(x0, y0 + 90, x1 - x0, 22, '#2F3A38', LW * 0.6, 4);
  const n = 6;
  for (let i = 0; i < n; i++) {
    const u = ((t / 1.5 + f - i / n) % 1 + 1) % 1, on = u < 0.18 ? 1 - u / 0.18 : 0;
    K.circ(lerp(x0 + 30, x1 - 30, i / (n - 1)), y0 + 60, 9, H.mixHex('#6E5A2E', '#F6D36B', on), LW * 0.4);
  }
}

// ═══════════════════════════ Lazer yeleği ═══════════════════════════
// Gövdenin üstüne çizilir; kollar ve eller sonra yeniden çizilir (kolKatmani). nabiz: 0..1 ışıkların parlaması (yine yeşil)
function yelek(K, key, p, nabiz = 0) {
  const { ctx } = K, c = H.CARDS[key], s = p.s, T = c.torso;
  const n = H.eklem(key, p, 'neck'), pl = H.eklem(key, p, 'pelvis');
  const top = n[1] + 0.03 * s, bot = pl[1] + 0.03 * s, sw = T.shoulder / 2 * s, hw = T.hip / 2 * s, b = T.belly * s;
  const lw = c.line * s * 0.8;
  const yol = () => {
    ctx.beginPath();
    ctx.moveTo(n[0] - 0.11 * s, top);
    ctx.lineTo(n[0] - sw + 0.06 * s, top + 0.01 * s);
    ctx.quadraticCurveTo(n[0] - sw - 0.005 * s, top + 0.03 * s, n[0] - sw + 0.005 * s, top + 0.15 * s);
    ctx.quadraticCurveTo(n[0] - sw - b * 0.8, (top + bot) / 2, pl[0] - hw - b * 0.7 + 0.03 * s, bot);
    ctx.lineTo(pl[0] + hw + b * 0.7 - 0.03 * s, bot);
    ctx.quadraticCurveTo(n[0] + sw + b * 0.8, (top + bot) / 2, n[0] + sw - 0.005 * s, top + 0.15 * s);
    ctx.quadraticCurveTo(n[0] + sw + 0.005 * s, top + 0.03 * s, n[0] + sw - 0.06 * s, top + 0.01 * s);
    ctx.lineTo(n[0] + 0.11 * s, top);
    ctx.lineTo(n[0], top + 0.24 * s);
    ctx.closePath();
  };
  const yes = H.mixHex(YESIL, YESIL_ACIK, clamp01(nabiz));
  ctx.save();
  yol(); ctx.fillStyle = YELEK; ctx.fill();
  ctx.clip();
  // bel şeridi ve omuz pedleri (yeşil ışık)
  ctx.fillStyle = yes; ctx.fillRect(pl[0] - hw - b - 0.1 * s, bot - 0.1 * s, 2 * (hw + b) + 0.2 * s, 0.05 * s);
  ctx.restore();
  yol(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  for (const sg of [-1, 1]) K.rect(n[0] + sg * (sw - 0.17 * s) - 0.075 * s, top + 0.015 * s, 0.15 * s, 0.075 * s, yes, lw * 0.7, 0.03 * s);
  // göğüs sensörü
  const g = [n[0], top + 0.38 * s];
  K.circ(g[0], g[1], 0.085 * s, '#1F2826', lw * 0.7);
  K.circ(g[0], g[1], 0.055 * s, yes, 0);
}
// Kolları ve elleri yeleğin üstüne yeniden çiz: karakter, yalnız kol kapsüllerine kırpılarak bir kez daha çizilir.
function kolKatmani(K, t, key, p) {
  const { ctx } = K, c = H.CARDS[key], s = p.s, r = (c.arm.w / 2 + c.line * 0.55) * s, rh = (c.arm.hand + c.line * 0.6) * s;
  ctx.save(); ctx.beginPath();
  for (const sd of ['L', 'R']) {
    const a = H.eklem(key, p, 'sh' + sd), e = H.eklem(key, p, 'el' + sd), h = H.eklem(key, p, 'hand' + sd);
    for (const [q0, q1] of [[a, e], [e, h]]) {
      const L = Math.hypot(q1[0] - q0[0], q1[1] - q0[1]), n = Math.max(2, Math.ceil(L / (r * 0.5)));
      for (let i = 0; i <= n; i++) { const q = kar(q0, q1, i / n); ctx.moveTo(q[0] + r, q[1]); ctx.arc(q[0], q[1], r, 0, TAU); }
    }
    ctx.moveTo(h[0] + rh, h[1]); ctx.arc(h[0], h[1], rh, 0, TAU);
  }
  ctx.clip();
  H.drawChar(ctx, key, p, t);
  ctx.restore();
}

// ═══════════════════════════ Oyuncak lazer tabancası ═══════════════════════════
// el: kabzanın tutulduğu nokta; a: namlunun yönü (radyan, 0 = sağ); k: ölçek. Namlu sola bakıyorsa tabanca aynalanır (kabza aşağıda kalır).
function tabanca(K, el, a, k = 1) {
  const { ctx } = K, ayna = Math.cos(a) < 0;
  ctx.save(); ctx.translate(el[0], el[1]);
  if (ayna) { ctx.scale(-1, 1); ctx.rotate(Math.PI - a); } else ctx.rotate(a);
  ctx.scale(k, k); ctx.translate(-8, -34);
  const lw = LW * 0.75;
  // kabza
  K.poly([[-14, 2], [22, 2], [30, 62], [-2, 66]], '#3B4442', lw);
  // gövde
  K.rect(-46, -30, 140, 40, TURUNCU, lw, 16);
  K.rect(-40, -40, 96, 14, BEYAZ, lw, 7);
  K.rect(-30, -14, 70, 10, TURUNCU2, 0, 5);
  // namlu ve mercek
  K.rect(90, -24, 46, 24, BEYAZ, lw, 8);
  K.circ(140, -12, 11, MERCEK, lw * 0.8);
  // tetik korkuluğu
  ctx.beginPath(); ctx.arc(30, 14, 12, 0, Math.PI); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}

// ═══════════════════════════ Sayaç ve soru panosu (206/223 düzeni) ═══════════════════════════
// Sayaç rakamsız (dilim + saniye nabzı): cevap bir yüzde olduğundan ekranda dolaşan rakam olmasın.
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
const onden = (key, o = {}) => H.kisi(key, { x: X[key], ...(key === DF ? { y: DF_Y, s: H.BOY[DF] * DF_S } : key === NC ? { y: NC_Y, s: H.BOY[NC] * NC_S } : {}), ...POZ.dur, expr: IF.notr, ...o, head: { tilt: 0, look: [0, 0.02], ...(o.head || {}) } });
const BAS = { [HK]: H.eklem(HK, onden(HK), 'head'), [DF]: H.eklem(DF, onden(DF), 'head'), [NC]: H.eklem(NC, onden(NC), 'head') };
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    h1: T('h1'), ucumuz: T('h1:0'), vurulan: T('h1:3'), elenir: T('h1:4'), tek: T('h1:6'), h1s: T('h1>'),
    h2: T('h2'), nNec: T('h2:0'), nHik: T('h2:5'), nDef: T('h2:8'), her: T('h2:11'), h2s: T('h2>'),
    d1: T('d1'), lNec: T('d1:2'), lHik: T('d1:4'), lDef: T('d1:8'), hep: T('d1:9'), doner: T('d1:11'), elenen: T('d1:12'), d1s: T('d1>'),
    d2: T('d2'), herkes: T('d2:0'), bilir: T('d2:3'), kendi: T('d2:5'), d2s: T('d2>'),
    c1: T('c1'), zayif: T('c1:1'), yalnizca: T('c1:4'), ilk: T('c1:5'), pas: T('c1:7'), c1s: T('c1>'),
    h3: T('h3'), disinda: T('h3:1'), herkes3: T('h3:2'), kalan: T('h3:5'), birine: T('h3:7'), zorunda: T('h3:10'), h3s: T('h3>'),
    q1: T('q1'), kimi: T('q1:2'), yoksa: T('q1:4'), q1s: T('q1>'),
    q2: T('q2'), necminin: T('q2:3'), yuzde: T('q2:6'), q2s: T('q2>'),
  };
  const KAM = {
    genis: kam([545, 760], [540, 560], 1.06),
    gövde: kam([545, 1150], [540, 1000], 1.12),
    lamba: kam([560, 650], [540, 530], 0.92),
    def: kam([360, 880], [540, 930], 1.4),
    nec: kam([BAS[NC][0], BAS[NC][1]], [665, 1060], 1.32),
    hik: kam([BAS[HK][0], BAS[HK][1]], [440, 900], 1.45),
    ikili: kam([745, 1060], [540, 960], 1.4),   // (14 Ara) Necmi konuşuyor: altyazı ağzının altında kalsın
    hik2: kam([BAS[HK][0], BAS[HK][1]], [460, 930], 1.38),
    sayac: kam([545, 755], [540, 990], 0.98),
  };
  tm.KAM = KAM;
  const film = H.sahneler([
    { id: 'genis', t0: 0, cam: [[0, ...KAM.genis]], itme: [1.035, 540, 900] },
    { id: 'govde', t0: tm.h2 - 0.12, cam: [[0, ...KAM.gövde]], itme: [1.03, 540, 1000] },
    { id: 'lamba', t0: tm.d1 - 0.12, cam: [[0, ...KAM.lamba]], itme: [1.03, 540, 900] },
    { id: 'def', t0: tm.d2 - 0.12, cam: [[0, ...KAM.def]], itme: [1.035, 540, 900] },
    { id: 'nec', t0: tm.c1 - 0.12, cam: [[0, ...KAM.nec]], itme: [1.035, 560, 900] },
    { id: 'hik', t0: tm.h3 - 0.12, cam: [[0, ...KAM.hik]], itme: [1.035, 500, 880] },
    { id: 'ikili', t0: tm.q1 - 0.12, cam: [[0, ...KAM.ikili]], itme: [1.035, 540, 920] },
    { id: 'hik2', t0: tm.q2 - 0.12, cam: [[0, ...KAM.hik2]], itme: [1.035, 560, 900] },
    { id: 'sayac', t0: cd0, cam: [[0, ...KAM.sayac]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...KAM.def]] },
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
    if (sc.id === 'sayac') itme(cam, clamp01((t - tm.cd0) / 10), 1.04, 540, 1200);
    if (sc.id === 'buldum') itme(cam, clamp01((t - tm.buldum) / 6), 1.06, 540, 900);
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    if (id === 'sayac') sorular(K, t, tm, ep.sorular || [], B.top + 106);
    if (t < tm.end && !(t >= tm.cd0 - 0.05 && t < tm.buldum - 0.05))
      H.altyazi(K, S.tl, t, B.cam, B.heads, { y: 1300, split: { d1: 8, h2: 8 } });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

const bakF = (h, q, kx = 380, ky = 420) => [Math.max(-0.8, Math.min(0.8, (q[0] - h[0]) / kx)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / ky))];
const KAMERA = [0, 0.02];
// Sıra lambalarının durumu: d1'de söylendikçe yanar; "hep böyle döner"de bir tur daha; q1'den sonra Necmi'nin sırası (yanık kalır)
function lambaAt(t, tm) {
  const o = { [NC]: 0, [HK]: 0, [DF]: 0 };
  const tek = (a, b) => pIn(t, a - 0.04, b, 0.16, 0.2);
  o[NC] += tek(tm.lNec, tm.lHik - 0.05); o[HK] += tek(tm.lHik, tm.lDef - 0.05); o[DF] += tek(tm.lDef, tm.hep - 0.02);
  const tur = [tm.hep, tm.hep + 0.24, tm.hep + 0.48];
  o[NC] += tek(tur[0], tur[1]); o[HK] += tek(tur[1], tur[2]); o[DF] += tek(tur[2], tur[2] + 0.3);
  o[NC] += W(t, tm.q1 - 0.1, 0.2);
  for (const k of [HK, DF]) o[k] = clamp01(o[k]);
  return o;
}
// Yelek nabzı: açılışta sırayla (oyun hazır), h2'de adı söylenenin yeleği
function nabizAt(t, tm, key) {
  const ac = { [NC]: 0.3, [HK]: 0.42, [DF]: 0.54 }[key];
  const ad = { [NC]: tm.nNec, [HK]: tm.nHik, [DF]: tm.nDef }[key];
  return Math.max(H.nabiz(t, ac, 0.4), pIn(t, ad - 0.05, ad + 0.9, 0.15, 0.3));
}
function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tl;
  salon(K, t);
  const lm = lambaAt(t, tm);
  for (const k of [HK, DF, NC]) lamba(K, LAMBA[k], lm[k], k === DF ? 1.35 : 1.5);

  const hp = onden(HK, { expr: IF.rahat }), hO = { heads };
  const dp = onden(DF, { expr: IF.tebessum }), dO = { heads };
  const np = onden(NC, { expr: IF.merak }), nO = { heads };

  // varsayılan bakışlar: dinleyen konuşana bakar
  const bas = BAS;
  const konusan = (() => { for (const l of tl.lines) if (t >= l.t0 - 0.1 && t < l.t1 + 0.25) return l.who; return null; })();
  const bak = (k, hedef) => bakF(bas[k], hedef, 380, 420);
  for (const [k, p] of [[HK, hp], [DF, dp], [NC, np]]) {
    if (konusan && konusan !== k) p.head.look = bak(k, bas[konusan]);
    else p.head.look = KAMERA;
  }

  // tabanca tutuşu: hep namlu aşağıda, dış elde
  const hEl = H.elYeri(HK, hp, 'L', 'asagi'), nEl = H.elYeri(NC, np, 'R', 'asagi'), dEl = H.elYeri(DF, dp, 'L', 'asagi');
  let hTab = { el: [hEl[0] - 18, hEl[1] - 30], a: Math.PI * 0.64 };
  let nTab = { el: [nEl[0] + 16, nEl[1] - 30], a: Math.PI * 0.36 };
  let dTab = { el: [dEl[0] - 14, dEl[1] - 24], a: Math.PI * 0.62 };

  // ——— sahneye göre eylem ———
  if (id === 'genis') {
    // "Üçümüz lazer oyunundayız": Hikmet Bey sağ eliyle ikisini gösterir; "Vurulan elenir": Necmi yutkunur, Defne yeleğine dokunur
    hp.expr = IF.rahat; dp.expr = IF.tebessum; np.expr = t > tm.vurulan ? IF.gergin : IF.merak;
    const g = pIn(t, tm.ucumuz + 0.05, tm.vurulan - 0.1, 0.3, 0.35);
    if (g > 0.01) hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [X[HK] + 110, BAS[HK][1] + 285], g), g, 'B'];
    const d = pIn(t, tm.elenir, tm.h1s + 0.1, 0.3, 0.3);
    if (d > 0.01) { const sn = H.eklem(DF, dp, 'neck'); dO.R = [kar(H.elYeri(DF, dp, 'R', 'asagi'), [sn[0] + 6, sn[1] + 0.38 * dp.s + 14], d), d, 'A']; }
    if (t > tm.elenir) dp.head.look = H.iz([[tm.elenir, bak(DF, BAS[HK])], [tm.elenir + 0.1, [0, 0.3], 0.3], [tm.h1s - 0.3, bak(DF, BAS[HK]), 0.3]], t);
  }
  if (id === 'govde') {
    // adı söylenenin yeleği yanıp söner, o kişi başını bir kez sallar
    H.onayla(np, t, tm.nNec + 0.1, 1, 0.4); H.onayla(hp, t, tm.nHik + 0.1, 1, 0.4); H.onayla(dp, t, tm.nDef + 0.1, 1, 0.4);
    np.expr = t < tm.nHik ? IF.mahcup : IF.merak; dp.expr = t > tm.nDef ? IF.emin : IF.tebessum;
    if (t > tm.nNec && t < tm.nHik - 0.2) { dp.head.look = bak(DF, BAS[NC]); }
    if (t > tm.nDef - 0.1 && t < tm.her) { np.head.look = bak(NC, BAS[DF]); }
  }
  if (id === 'lamba') {
    // sıra lambaları: herkes yanan lambaya bakar
    for (const [k, p] of [[HK, hp], [NC, np]]) {
      let hedef = null;
      for (const q of [NC, HK, DF]) if (lm[q] > 0.5) hedef = LAMBA[q];
      if (hedef && t < tm.elenen) p.head.look = bak(k, hedef);
    }
    np.expr = IF.merak; hp.expr = IF.rahat;
  }
  if (id === 'def') {
    // "Herkes bu ihtimalleri bilir…": Defne önce Hikmet Bey'e, sonra Necmi'ye bakar
    dp.expr = IF.emin;
    dp.head.look = H.iz([[0, bak(DF, BAS[HK])], [tm.bilir, bak(DF, BAS[NC]), 0.3], [tm.kendi + 0.2, KAMERA, 0.3]], t);
    H.onayla(dp, t, tm.d2s - 0.5, 1, 0.42);
  }
  if (id === 'nec') {
    // "En zayıf olduğum için": sol el göğsünde; "yalnızca ilk sıramda": işaret parmağı kalkar
    np.expr = t < tm.yalnizca ? IF.mahcup : IF.tebessum;
    np.head.look = t < tm.yalnizca ? [0, 0.18] : KAMERA;
  }
  if (id === 'hik') {
    hp.expr = IF.rahat;
    hp.head.look = H.iz([[0, KAMERA], [tm.herkes3, bak(HK, BAS[DF]), 0.3], [tm.kalan, bak(HK, BAS[NC]), 0.35], [tm.zorunda, KAMERA, 0.3]], t);
    H.onayla(hp, t, tm.zorunda + 0.1, 1, 0.42);
  }
  if (id === 'ikili') {
    // (14 Ara) Necmi kendi derdini sorar; tabancasını göğsüne kaldırır, namlu aşağıda; gözleri ikisi arasında gider gelir.
    // Defne dinler (bakışı varsayılan: konuşana), elini kaldırmaz.
    dp.expr = IF.merak;
    np.expr = IF.gergin;
    np.head.look = H.iz([[0, bak(NC, BAS[DF])], [tm.kimi, [-0.8, 0.05], 0.22], [tm.kimi + 0.7, bak(NC, BAS[DF]), 0.22], [tm.yoksa + 0.25, [-0.8, 0.05], 0.22], [tm.q1s + 0.2, [-0.2, 0.3], 0.3]], t);
  }
  if (id === 'hik2') {
    hp.expr = IF.merak;
    hp.head.look = H.iz([[0, bak(HK, BAS[NC])], [tm.yuzde - 0.1, KAMERA, 0.3]], t);
  }
  if (id === 'sayac') {
    const u = t - tm.cd0, c0 = tm.cd0;
    hp.expr = u < 5 ? IF.dusun2 : IF.dusun;
    hp.head.look = H.iz([[c0, bak(HK, BAS[NC])], [c0 + 3.0, [0.1, 0.3], 0.3], [c0 + 6.2, bak(HK, BAS[DF]), 0.3], [c0 + 8.4, bak(HK, BAS[NC]), 0.3], [c0 + 9.3, [0.15, 0.32], 0.3]], t);
    dp.expr = IF.emin;
    dp.head.look = H.iz([[c0, bak(DF, BAS[NC])], [c0 + 2.4, KAMERA, 0.3], [c0 + 5.2, bak(DF, BAS[HK]), 0.3], [c0 + 7.6, bak(DF, BAS[NC]), 0.3], [c0 + 9.0, KAMERA, 0.3]], t);
    np.expr = u < 4.6 ? IF.gergin : IF.dusun;
    np.head.look = H.iz([[c0, bak(NC, BAS[HK])], [c0 + 1.6, bak(NC, BAS[DF]), 0.22], [c0 + 3.2, bak(NC, BAS[HK]), 0.22], [c0 + 4.8, [0, 0.32], 0.3], [c0 + 7.0, bak(NC, BAS[DF]), 0.22], [c0 + 7.7, [0, 0.32], 0.22], [c0 + 8.4, bak(NC, BAS[HK]), 0.22]], t);
  }
  if (id === 'buldum') { dp.expr = IF.gulus; dp.head.look = KAMERA; dp.y -= H.buldumHop(t, tm.buldum, 46 * DF_S); }

  // ——— el hedefleri ———
  // Necmi: sağ elde tabanca; c1'de sol el göğüste, sonra işaret parmağı; q1'den sonra tabanca göğüs hizasında (namlu aşağıda)
  const gogusN = H.eklem(NC, np, 'neck');
  const kalkN = W(t, tm.q1 + 0.2, 0.4) * (1 - W(t, tm.cd0 + 0.3, 0.5));   // (14 Ara, bağımsız göz) sayaçta tabanca yeniden yanda: uzun göğüs tutuşu "ateş etmeyecek" diye okunmasın
  if (kalkN > 0.001) {
    const hedef = [gogusN[0] + 70, gogusN[1] + 150];
    nTab = { el: kar(nTab.el, hedef, kalkN), a: lerp(nTab.a, Math.PI * 0.42, kalkN) };
  }
  // (14 Ara) tat: "Necmi'nin isabet ihtimali üçte bir" denince Necmi umursamaz, tabancasının gövdesini koluyla parlatır
  // (namlu aşağıda, kimseye dönmez; yalnız görüntü)
  const cila = id === 'govde' ? pIn(t, tm.nNec + 0.6, tm.nDef - 0.15, 0.35, 0.35) : 0;
  if (cila > 0.001) {
    const a = lerp(nTab.a, Math.PI * 0.42, cila), el = kar(nTab.el, [gogusN[0] + 30, gogusN[1] + 133], cila), k = np.s / 250 * 0.95;
    nTab = { el, a };
    const lx = (24 - 8) * k, ly = (-10 - 34) * k, gov = [el[0] + lx * Math.cos(a) - ly * Math.sin(a), el[1] + lx * Math.sin(a) + ly * Math.cos(a)];
    const f = TAU * (t - tm.nNec) / 0.42, ov = [gov[0] + 28 * Math.sin(f), gov[1] - 6 + 10 * Math.cos(f)];
    nO.L = [kar(H.elYeri(NC, np, 'L', 'asagi'), ov, cila), cila, 'A'];
    if (cila > 0.5) { np.expr = IF.emin; np.head.look = [0.25, 0.4]; }
  }
  nO.R = [nTab.el, 1, 'A'];
  let parmakN = 0;
  if (id === 'nec') {
    const g = pIn(t, tm.zayif - 0.1, tm.yalnizca - 0.05, 0.28, 0.28);
    const f = pIn(t, tm.yalnizca - 0.02, tm.pas - 0.1, 0.3, 0.3);
    if (g > 0.01) nO.L = [kar(H.elYeri(NC, np, 'L', 'asagi'), [gogusN[0] - 10, gogusN[1] + 95], g), g, 'A'];
    if (f > 0.01) { nO.L = [kar(H.elYeri(NC, np, 'L', 'asagi'), H.elYeri(NC, np, 'L', 'yukari'), f), f, 'B']; parmakN = f; }
  }
  if (kalkN > 0.001) {   // ikinci el kabzaya destek
    nO.L = [kar(H.elYeri(NC, np, 'L', 'asagi'), [nTab.el[0] - 30, nTab.el[1] + 14], kalkN), kalkN, 'A'];
  }
  // Hikmet: sol elde tabanca; h3'te sağ el açık avuçla kalanları gösterir, q2'de Necmi'yi
  hO.L = [hTab.el, 1, 'A'];
  if (id === 'hik') {
    const g = pIn(t, tm.herkes3 - 0.05, tm.zorunda + 0.2, 0.3, 0.3);
    const yon = W(t, tm.kalan - 0.05, 0.4);
    if (g > 0.01) hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [X[HK] + 95 + 20 * yon, BAS[HK][1] + 300 - 15 * yon], g), g, 'B'];
  }
  if (id === 'hik2') {
    const g = pIn(t, tm.q2 + 0.1, tm.q2s + 0.3, 0.3, 0.3);
    if (g > 0.01) hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [X[HK] + 100, BAS[HK][1] + 290], g), g, 'B'];
  }
  if (id === 'sayac') {
    const g = W(t, tm.cd0 + 0.4, 0.4);
    hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [BAS[HK][0] + 14, BAS[HK][1] + 150], g), g, 'A'];
  }
  // Defne: sol elde tabanca
  dO.L = [dTab.el, 1, 'A'];

  // ——— çizim: Defne (arkada) → onun siperi → Hikmet ve Necmi → ön siperler ———
  const ciz = (key, p, o, tab, nab) => {
    const r = oyna(K, t, tl, key, p, o);
    yelek(K, key, p, nab);
    kolKatmani(K, t, key, p);
    if (tab) tabanca(K, tab.el, tab.a, p.s / 250 * 0.95);
    return r;
  };
  {
    const d = ciz(DF, dp, dO, null, nabizAt(t, tm, DF));
    tabanca(K, d.handL, dTab.a, dp.s / 250 * 0.95);
    d.tut('L');
    if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem(DF, dp, 'head'), { son: tm.proof, k: dp.s / 245 });
  }
  siper(K, 455, 665, 1222, 1360, t, 0.3);
  {
    const h = ciz(HK, hp, hO, null, nabizAt(t, tm, HK));
    tabanca(K, h.handL, hTab.a, hp.s / 250 * 0.95);
    h.tut('L');
  }
  siper(K, 70, 430, 1400, 2200, t, 0);
  {
    const n = ciz(NC, np, nO, null, nabizAt(t, tm, NC));
    tabanca(K, n.handR, nTab.a, np.s / 250 * 0.95);
    n.tut('R');
    if (kalkN > 0.3 || cila > 0.3) n.tut('L');
    if (parmakN > 0.6) n.parmak('L', 1, { yon: -Math.PI / 2, boy: 1.5 });
  }
  siper(K, 720, 1080, 1600, 2300, t, 0.5);
}
