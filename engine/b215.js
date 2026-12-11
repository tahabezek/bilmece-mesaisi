// Bölüm 215 · ALTI ORTAĞIN ANLAŞMASI (v4 "hikâye" dili, şartlı bilmece, cevapsız tasarım; storyboard: hikayeler/bolum_215_v5.md).
// Logline: altı ortak 100 puanlık ödülü oylamayla bölüşecek; teklifi reddedilen eli boş gider; ilk teklif en kıdemlide.
// Kurgu: toplantı masası, altı kişi kıdem sırasıyla yan yana (A Hikmet Bey, B Necmi, C, D, E figüran, F Defne); ortada "100 PUAN" kupası.
// Planlar: geniş (altısı + kupa), sol yarı (A, B, C), sağ yarı (D, E, F), kapı (kısa plan). Figüranlar küçük ölçekte çizildiği için
// yarı planların zoom'u 2,35'tir (yüz boyu standart kadronun 1,3× planına denk).
// GÖSTERME (görev):
//  · Hiçbir puan dağılımı, sayı (kupadaki 100 ve kuraldaki 6/4 dışında), hesap, ok, renk vurgusu yok. Kimin evet diyeceği görünmez:
//    oylamada altı levhanın altısı da aynıdır ("OY"), sonuç sayılmaz.
//  · Gerçek ortaklardan hiçbiri masadan kalkmaz. "Ayrılır" şartı boş kapıyla oynanır; "sıra bir sonrakine geçer" şartında
//    yalnız teklif tomarı el değiştirir ve Hikmet Bey onu geri alır (ilk teklif onda).
//  · Kamera kişileri tek tek saymaz; planlar üçlü gruplardır.
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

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

// ═══════════════════════════ Figüranlar (C, D, E): bu bölümün kendi kartları; kadro kartlarına dokunulmaz ═══════════════════════════
if (!H.CARDS.b215_c) {
  const d = H.CARDS.defne, h = H.CARDS.hikmet, g = H.CARDS.genc;
  // C: topuzlu, kedi gözlüklü, petrol mavisi takım
  H.CARDS.b215_c = { ...d, key: 'b215_c', name: 'Ortak C', seed: 131, torso: { ...d.torso, color: '#3F6E8C', shade: '#325873' }, arm: { ...d.arm, color: '#3F6E8C', shade: '#325873' },
    skin: '#E8B894', skinShade: '#CF9D78', hair: '#2B2420', features: ['suit', 'bun', 'glassesCat', 'earrings', 'lashes'] };
  // D: iri, kel tepeli, pos bıyıklı, gri ceket ve papyon
  H.CARDS.b215_d = { ...h, key: 'b215_d', name: 'Ortak D', seed: 151, head: { w: 0.88, h: 1.0, ear: 0.12 }, torso: { ...h.torso, belly: 0.12, color: '#6B7078', shade: '#565A61' }, arm: { ...h.arm, color: '#6B7078', shade: '#565A61' },
    skin: '#CF9B74', skinShade: '#B5825D', hair: '#3A2E26', features: ['jacket', 'baldSides', 'mustacheThick'] };
  // E: genç, dik kızıl saçlı, köşeli gözlüklü, yeşil kapüşonlu
  H.CARDS.b215_e = { ...g, key: 'b215_e', name: 'Ortak E', seed: 171, torso: { ...g.torso, color: '#5E9A4E', shade: '#4B7D3F' }, arm: { ...g.arm, color: '#5E9A4E', shade: '#4B7D3F' },
    skin: '#EBC09A', skinShade: '#D2A57E', hair: '#B5622E', features: ['hoodie', 'hairSpiky', 'glassesRect'] };
}

// ═══════════════════════════ Ölçüler ═══════════════════════════
// Kıdem sırası soldan sağa: A … F. Ortadaki boşlukta kupa. Boyunlar aynı hizada (oturuyorlar); masa belden aşağısını örter.
const NECK = 1252, FY = 1345, NY = 1640, KUPA = [566, 1440], KUPA_G = [566, 1300];
const KISI = [
  { key: 'hikmet', harf: 'A', x: 124, s: 134 }, { key: 'necmi', harf: 'B', x: 260, s: 120 }, { key: 'b215_c', harf: 'C', x: 394, s: 127 },
  { key: 'b215_d', harf: 'D', x: 726, s: 132 }, { key: 'b215_e', harf: 'E', x: 861, s: 128 }, { key: 'defne', harf: 'F', x: 996, s: 128 },
];
const kur0 = (k, o = {}) => H.charBase(k.key, { x: k.x, y: k.y ?? 1500, s: k.s, ...POZ.dur, expr: { ...IF.notr }, ...o, head: { nod: 0, tilt: 0, look: [0, 0.02], ...(o.head || {}) } });
for (const k of KISI) {
  k.y = 1500 - (H.eklem(k.key, kur0(k), 'neck')[1] - NECK);
  const c = H.CARDS[k.key], p = kur0(k);
  k.bas = H.eklem(k.key, p, 'head'); k.kol = (c.arm.upper + c.arm.lower) * k.s; k.omuz = c.torso.shoulder * 0.42 * k.s;
}
const kur = (i, o) => kur0(KISI[i], o);
const A = 0, B_ = 1, C = 2, D = 3, E = 4, F = 5;
const X = i => KISI[i].x, BAS = i => KISI[i].bas;
const KAMERA = [0, 0.02];
const bakF = (h, q, kx = 260, ky = 300) => [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / kx)), Math.max(-0.3, Math.min(0.55, (q[1] - h[1]) / ky))];
const GOGUS_A = [X(A) + 66, 1304], GOGUS_B = [X(B_) + 64, 1304], YUKARI_A = [X(A) + 70, 1190];
const KAPI = { x: -560, y: 760, w: 220, h: 740 };
const ISIK = { ...M.ISIK.gunduz };
const AHSAP = '#A8743F', AHSAP2 = '#C48C52';

// ═══════════════════════════ Nesneler ═══════════════════════════
// Kupa: (x, y) kaidenin alt ortası
function kupa(K, [x, y]) {
  const { ctx } = K;
  K.rect(x - 84, y - 60, 168, 60, '#5A3A22', LW, 8);
  K.text('PUAN', x, y - 12, 50, PAL.cream, 900);
  K.rect(x - 17, y - 86, 34, 30, PAL.mustard, LW, 4);
  ctx.save(); ctx.lineCap = 'round';
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(x + s * 60, y - 158, 19, -Math.PI / 2 * 1.1, Math.PI / 2 * 1.1, s < 0); ctx.lineWidth = 17; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 7; ctx.strokeStyle = PAL.mustard; ctx.stroke(); }
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(x - 62, y - 206); ctx.lineTo(x + 62, y - 206); ctx.quadraticCurveTo(x + 62, y - 104, x + 30, y - 84); ctx.lineTo(x - 30, y - 84); ctx.quadraticCurveTo(x - 62, y - 104, x - 62, y - 206); ctx.closePath(); K.fs(PAL.mustard, LW);
  K.rect(x - 68, y - 216, 136, 16, '#E2B13C', LW * 0.8, 6);
  K.text('100', x, y - 126, 54, INK, 900);
}
// Yaka kartı: boyundan asılı harf (A–F)
function rozet(K, k, p) {
  const n = H.eklem(k.key, p, 'neck'), c = [n[0], n[1] + 54];
  K.line(n[0] - 17, n[1] + 6, c[0] - 12, c[1] - 30, 4, '#2A2A2A'); K.line(n[0] + 17, n[1] + 6, c[0] + 12, c[1] - 30, 4, '#2A2A2A');
  K.rect(c[0] - 30, c[1] - 33, 60, 66, PAL.cream, 4, 8);
  K.text(k.harf, c[0], c[1] + 19, 52, INK, 900);
}
// Teklif tomarı: el noktasından aci yönünde uzanan rulo
function tomar(K, p, aci) {
  const { ctx } = K;
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(aci);
  K.rect(-18, -13, 84, 26, '#F3E9D6', LW * 0.7, 7);
  K.ell(62, 0, 6, 12, '#DCCFB2', LW * 0.5);
  K.rect(24, -14, 14, 28, PAL.red, LW * 0.5, 2);
  ctx.restore();
}
// Oy levhası: saplı, hepsi aynı ("OY"). h = el, c = levhanın merkezi
function levha(K, h, c) {
  const { ctx } = K;
  ctx.save(); ctx.lineCap = 'round';
  H.strokeLine(ctx, h, c, 15, INK); H.strokeLine(ctx, h, c, 7, AHSAP2);
  ctx.restore();
  K.rect(c[0] - 56, c[1] - 31, 112, 62, PAL.cream, LW * 0.8, 10);
  K.text('OY', c[0], c[1] + 18, 50, INK, 900);
}
// Masa: üstü kameraya yatık; üstünde kupa, not defterleri, çay bardakları
function masa(K) {
  const { ctx } = K;
  K.rect(-30, NY + 50, 54, 520, '#86592E', LW, 6); K.rect(1110, NY + 50, 54, 520, '#86592E', LW, 6);
  K.poly([[26, FY], [1094, FY], [1204, NY], [-84, NY]], AHSAP2, LW);
  K.rect(-94, NY, 1308, 66, AHSAP, LW, 8);
  for (const [i, k] of KISI.entries()) {
    const x = k.x + (i < 3 ? -6 : 6), y = 1474;
    K.poly([[x - 36, y - 20], [x + 34, y - 20], [x + 42, y + 22], [x - 44, y + 22]], PAL.cream, LW * 0.6);
    for (let j = 0; j < 3; j++) K.line(x - 26 - j * 2, y - 8 + j * 10, x + 22 + j * 2, y - 8 + j * 10, 3, '#B9B4A8');
    K.line(x + 50, y + 18, x + 66, y - 22, 7, INK); K.line(x + 50, y + 18, x + 66, y - 22, 3, PAL.coral);
    if (i % 2) {   // çay bardağı
      const gx = x - 74, gy = y + 14;
      K.ell(gx, gy, 24, 7, PAL.cream, LW * 0.5);
      ctx.beginPath(); ctx.moveTo(gx - 13, gy - 38); ctx.quadraticCurveTo(gx - 5, gy - 20, gx - 12, gy - 2); ctx.lineTo(gx + 12, gy - 2); ctx.quadraticCurveTo(gx + 5, gy - 20, gx + 13, gy - 38); ctx.closePath(); K.fs('#B5482A', LW * 0.6);
    }
  }
  kupa(K, KUPA);
}
// Oda: toplantı odası; duvarda bayrak ipi (döngü), üstte iki pencere (martı döngüsü); solda kapı
function oda(K, t, acik) {
  const { ctx } = K;
  M.oda(K, { x0: -1700, x1: 2000, isik: ISIK, duvar: 'cizgili', zemin: 'ahsap' });
  M.pencere(K, 90, 712, 250, 140, { isik: ISIK, t, manzara: 'istanbul', marti: true });
  M.pencere(K, 800, 712, 250, 140, { isik: ISIK, t: t + 7, manzara: 'istanbul', marti: true });
  const p0 = [-80, 872], p1 = [1280, 872], n = 17, renk = [PAL.coral, PAL.mustard, PAL.cream, '#7E8460'];
  ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.quadraticCurveTo(600, 990, p1[0], p1[1]); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n, x = (1 - u) * (1 - u) * p0[0] + 2 * u * (1 - u) * 600 + u * u * p1[0], y = (1 - u) * (1 - u) * p0[1] + 2 * u * (1 - u) * 990 + u * u * p1[1];
    const s = 7 * Math.sin(TAU * (t / 2.3 + i * 0.13));
    K.poly([[x - 22, y - 2], [x + 22, y - 2], [x + s, y + 50]], renk[i % 4], LW * 0.7);
  }
  // kapı ve "ÇIKIŞ" levhası (yalnız kapı planında kadrajda)
  M.kapi(K, KAPI.x, KAPI.y, KAPI.w, KAPI.h, { acik, yon: 1, ic: '#1C3638', renk: '#8C6A44', isik: ISIK });
  K.rect(-838, 946, 220, 104, PAL.cream, LW, 12);
  K.text(K.up('çıkış'), -728, 1020, 60, INK, 900);
  K.rect(-232, 1360, 96, 140, '#B5482A', LW, 8);
  for (const [a, L] of [[-0.5, 150], [-0.15, 200], [0.25, 170], [0.6, 130]]) H.yaprak(K, -184, 1364, L, -Math.PI / 2 + a + 0.03 * Math.sin(TAU * t / 3.1 + a * 5), PAL.green, 1);
}

// ═══════════════════════════ Sayaç ve soru panosu (206 düzeni) ═══════════════════════════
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
// Altyazı: uzun replikler anlam parçalarına bölünür (her parça en çok iki satır); parça kendi ilk kelimesinin ölçülmüş anında gelir
const PARCA = { a1: [0, 6], a2: [0, 6, 10, 13], c1: [0, 6, 11], a3: [0, 5, 10, 18], h0: [0, 4], h1: [0, 3] };
function altyazi(K, tl, t, cam, heads, y, kuyruksuz, kisa) {
  const L = tl.lines;
  for (let i = L.length - 1; i >= 0; i--) {
    const l = L[i], end = Math.min(Math.max(l.t1 + 0.3, l.t0 + 1.25), (L[i + 1]?.t0 ?? 1e9) - 0.04);
    if (t < l.t0 - 0.04 || t >= end) continue;
    const cuts = PARCA[l.id] || [0], tx = l.text.split(' ');
    let k = 0; while (k + 1 < cuts.length && t >= l.words[cuts[k + 1]].t0 - 0.04) k++;
    const t0 = (k ? l.words[cuts[k]].t0 : l.t0) - 0.04, t1 = k + 1 < cuts.length ? l.words[cuts[k + 1]].t0 - 0.04 : end;
    const text = tx.slice(cuts[k], cuts[k + 1] ?? tx.length).join(' ');
    let hd = !kuyruksuz && heads[l.who] ? H.toScreen(cam, heads[l.who]) : null;
    if (hd) hd = hd[1] < -200 || hd[1] > 1250 ? null : [Math.min(1300, Math.max(-220, hd[0])), hd[1]];
    if (hd && kisa) { const x = Math.min(880, Math.max(130, hd[0])); K.poly([[x - 20, y + 6], [x, y - 20], [x + 20, y + 6]], '#FFFFFF', LW); H.caption(K, { line: l, text, age: t - t0, left: t1 - t }, { y, head: null, ...(text.length > 56 ? { size: 44, maxW: 860 } : {}) }); return; }
    H.caption(K, { line: l, text, age: t - t0, left: t1 - t }, { y, head: hd, ...(text.length > 56 ? { size: 44, maxW: 860 } : {}) });
    return;
  }
}

// ═══════════════════════════ build ═══════════════════════════
const kam = ([wx, wy], [sx, sy], z) => [z, wx - (sx - 540) / z, wy - (sy - 960) / z];
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    a1: T('a1'), a2: T('a2'), c1: T('c1'), a3: T('a3'), h0: T('h0'), h1: T('h1'), q2: T('q2'),
    kidemli: T('a1:7'), hikmetBey: T('a1:8'),
    sol1: T('a1:6') - 0.08, sag1: T('a1:10') - 0.06, sol2: T('a2') - 0.12, gen2: T('a2:6') - 0.2, sag2: T('a2:10') - 0.1,
    pad: T('a2:6') - 0.08, padIn: T('a2:9') + 0.12, yani: T('a2:13'), dort: T('a2:18'), evetle: T('a2:19'),
    sol3: T('c1') - 0.12, durt: T('c1:1') - 0.12, disari: T('c1:3') - 0.1, kapi: T('c1:4') - 0.05, sol4: T('c1:6') - 0.1,
    al: T('c1:8') - 0.3, tek: T('c1:11'), yuz: T('c1:13'),
    gen3: T('a3') - 0.1, otekiler: T('a3:5'), dusundugunu: T('a3:8'), sag3: T('a3:10') - 0.1, puan: T('a3:11'), fazlaysa: T('a3:15'), evet: T('a3:16'),
    az: T('a3:18'), esitse: T('a3:21'), hayir: T('a3:22'),
    sol5: T('h0') - 0.12, eksiye: T('h0:2'), gen5: T('h0:4') - 0.1,
    sol6: T('h1') - 0.12, kap: T('h1') - 0.1, h1b: T('h1:4') - 0.15, kendime: T('h1:4'), kac: T('h1:7'),
    gen4: T('q2') - 0.12,
  };
  const KAM = {
    genis: kam([124, 1172], [113, 935], 0.9), sayac: kam([124, 1172], [113, 935], 0.9),
    sol: kam([124, 1172], [246, 840], 2.35), sag: kam([726, 1172], [171.5, 840], 2.35),
    kapi: kam([KAPI.x + KAPI.w / 2, 1130], [640, 1010], 1.3),
  };
  tm.KAM = KAM;
  const film = H.sahneler([
    { id: 'genis', t0: 0, cam: [[0, ...KAM.genis]], itme: [1.03, 540, 900] },
    { id: 'sol1', t0: tm.sol1, cam: [[0, ...KAM.sol]], itme: [1.03, 480, 840] },
    { id: 'sag1', t0: tm.sag1, cam: [[0, ...KAM.sag]], itme: [1.03, 480, 840] },
    { id: 'sol2', t0: tm.sol2, cam: [[0, ...KAM.sol]], itme: [1.03, 480, 840] },
    { id: 'genis2', t0: tm.gen2, cam: [[0, ...KAM.genis]], itme: [1.035, 540, 760] },
    { id: 'sag2', t0: tm.sag2, cam: [[0, ...KAM.sag]], itme: [1.04, 480, 840] },
    { id: 'sol3', t0: tm.sol3, cam: [[0, ...KAM.sol]], itme: [1.03, 480, 840] },
    { id: 'kapi', t0: tm.kapi, kisa: true, cam: [[0, ...KAM.kapi]], itme: [1.05, 640, 1010] },
    { id: 'sol4', t0: tm.sol4, cam: [[0, ...KAM.sol]], itme: [1.04, 480, 840] },
    { id: 'genis3', t0: tm.gen3, cam: [[0, ...KAM.genis]], itme: [1.04, 540, 900] },
    { id: 'sag3', t0: tm.sag3, cam: [[0, ...KAM.sag]], itme: [1.04, 480, 840] },
    { id: 'sol5', t0: tm.sol5, cam: [[0, ...KAM.sol]], itme: [1.03, 480, 840] },
    { id: 'genis5', t0: tm.gen5, cam: [[0, ...KAM.genis]], itme: [1.03, 540, 900] },
    { id: 'sol6', t0: tm.sol6, cam: [[0, ...KAM.sol]], itme: [1.04, 480, 840] },
    { id: 'genis4', t0: tm.gen4, cam: [[0, ...KAM.genis]], itme: [1.02, 540, 900] },
    { id: 'sayac', t0: cd0, kesme: false, cam: [[0, ...KAM.sayac]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...KAM.sag]] },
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
  drift: 0.004,
  kamera(cam, t, B) {
    const { tm } = S, sc = B.sc;
    if (sc.itme) itme(cam, clamp01((t - sc.t0) / Math.min(8, (sc.t1 ?? tm.end) - sc.t0)), sc.itme[0], sc.itme[1], sc.itme[2]);
    if (sc.id === 'sayac') { itme(cam, 1, 1.02, 540, 900); itme(cam, clamp01((t - tm.cd0) / 10), 1.06, 540, 1080); }
    if (sc.id === 'buldum') itme(cam, clamp01((t - tm.buldum) / 6), 1.05, 480, 840);
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id, up = K.up;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    // kural etiketleri: her biri söylenen şartın kendisidir (kartın altında, sabit yerde; aynı anda tek etiket)
    const ty = B.top + 68, et = (a, b, s) => H.tag(K, t, a, b, [505, ty], up(s), PAL.mustard, INK, 46);
    et(tm.sag2 + 0.22, tm.yani - 0.12, 'yarıdan fazla evet: kabul');
    et(tm.yani + 0.1, tm.sol3 - 0.25, '6 kişide en az 4 evet');
    et(tm.kapi + 0.22, tm.sol4 + 1.0, 'reddedilen puansız ayrılır');
    et(tm.tek + 0.05, tm.gen3 - 0.25, 'tek kalan: 100 puan');
    et(tm.fazlaysa - 0.04, tm.az - 0.15, 'puan fazlaysa: evet');
    et(tm.az + 0.05, tm.sol5 - 0.25, 'az ya da eşitse: hayır');
    et(tm.sol5 + 0.3, tm.gen5 - 0.2, 'puan bölünmez, eksi olmaz');
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    if (id === 'sayac') sorular(K, t, tm, ep.sorular || [], B.top + 106);
    if (t < tm.end && !(t >= tm.cd0 - 0.05 && t < tm.buldum - 0.05)) altyazi(K, S.tl, t, B.cam, B.heads, 1252, id === 'kapi', /^sol|^sag|^buldum/.test(id));
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

// ——— Altı kişinin duruşu (tek kaynak): P[i] poz, U[i] = { L, R: [hedef, w, dirsek] }, ek = el işaretleri ———
function durum(t, S, id) {
  const { tm } = S, P = KISI.map((_, i) => kur(i)), U = KISI.map(() => ({})), ek = KISI.map(() => ({}));
  const bak = (i, q) => { P[i].head.look = bakF(BAS(i), q); }, bakK = (i, j) => bak(i, BAS(j));
  const ifa = (i, e) => { P[i].expr = { ...IF[e] }; };
  ifa(A, 'sinsi'); ifa(B_, 'notr'); ifa(C, 'notr'); ifa(D, 'notr'); ifa(E, 'merak'); ifa(F, 'tebessum');

  // ——— teklif tomarı: Hikmet'te → (c1) Necmi alır → (h1) Hikmet geri alır ———
  let sp, tutA = 0, tutB = 0;
  if (t < tm.al) {
    const selam = pIn(t, tm.hikmetBey - 0.1, tm.sag1, 0.25, 0.2), yuk = pIn(t, tm.a2 + 0.12, tm.gen2 - 0.32, 0.35, 0.24);
    sp = kar(kar(GOGUS_A, [X(A) + 60, 1272], selam), YUKARI_A, yuk); tutA = 1;
  } else if (t < tm.kap) {
    const v = H.elVer(t, tm.al, GOGUS_A, GOGUS_B, { kaldir: 12 });
    sp = v.p; tutA = v.verW; tutB = v.alW;
  } else {
    const v = H.elVer(t, tm.kap, GOGUS_B, GOGUS_A, { kaldir: 12 }), u = ease.enter(seg(t, v.tS, 0.36)), dn = W(t, tm.h1b, 0.35);
    sp = t < v.tS ? v.p : kar(kar(GOGUS_A, YUKARI_A, u), GOGUS_A, dn);
    tutA = v.alW; tutB = v.verW;
    if (id === 'sayac') { const u2 = t - tm.cd0; sp = [sp[0], sp[1] - 9 * Math.max(0, Math.sin(TAU * u2 * 1.4)) * (u2 % 5 < 2.6 ? 1 : 0)]; }
  }
  if (tutA > 0.01) U[A].R = [sp, tutA, 'A'];
  if (tutB > 0.01) U[B_].R = [sp, tutB, 'A'];
  const fx = clamp01((sp[0] - GOGUS_A[0]) / (GOGUS_B[0] - GOGUS_A[0])), fy = clamp01((1308 - sp[1]) / 124);
  const tomarAci = lerp(-1.5, -1.64, fx) + 0 * fy;

  if (id === 'genis') {
    const g = W(t, 0.22, 0.3);
    for (let i = 0; i < 6; i++) P[i].head.look = kar(KAMERA, bakF(BAS(i), KUPA_G), g);
    ifa(D, 'emin'); ifa(B_, 'merak');
    if (t > 1.7) P[F].head.look = KAMERA;
    const gg = pIn(t, 0.05, tm.a1 + 2.0, 0.3, 0.3);
    if (gg > 0.01) { U[F].L = [[X(F) - 74, 1288], gg, 'B']; if (gg > 0.6) ek[F].isaretL = KUPA_G; }
  }
  if (id === 'sol1') {
    ifa(A, t < tm.hikmetBey ? 'emin' : 'gulus'); P[A].head.look = KAMERA; H.onayla(P[A], t, tm.hikmetBey + 0.05, 1, 0.42);
    ifa(B_, 'tebessum'); bakK(B_, A); bakK(C, A);
  }
  if (id === 'sag1') {
    ifa(F, 'gulus'); P[F].head.look = KAMERA;
    const w = pIn(t, tm.sag1 + 0.02, tm.sol2 - 0.2, 0.25, 0.2);
    U[F].R = [[X(F) + 84, 1206 + 5 * Math.sin(TAU * (t - tm.sag1) / 0.5)], w, 'B']; if (w > 0.5) ek[F].avucR = true;
    ifa(D, 'tebessum'); bakK(D, F); ifa(E, 'merak'); bakK(E, F);
  }
  if (id === 'sol2') {
    ifa(A, 'emin'); if (t < tm.a2 + 0.7) P[A].head.look = KAMERA; else bak(A, YUKARI_A);
    ifa(B_, 'merak'); bak(B_, YUKARI_A); ifa(C, 'merak'); bak(C, YUKARI_A);
  }
  if (id === 'genis2') {
    // "kendisi dahil herkes oylar": altı levha birden kalkar (hepsi aynı: OY); sonuç sayılmaz, levhalar iner
    for (let i = 0; i < 6; i++) {
      const k = KISI[i], sd = i === A ? 'L' : 'R', sg = sd === 'L' ? -1 : 1, u = H.kaldir(t, [[tm.pad + 0.07 * i, tm.padIn]]);
      U[i][sd] = [[k.x + sg * (k.omuz + 14), NECK + 13 - 0.8 * k.kol], u, 'B'];
      ek[i].levha = [sd, u, sg];
      const yan = t < tm.pad + 1.0 ? 0 : (i % 2 ? -1 : 1) * 0.65;
      P[i].head.look = [lerp(0, yan || sg * 0.25, u), lerp(0.02, yan ? 0.02 : -0.28, u)];
      ifa(i, i === A ? 'emin' : i % 2 ? 'merak' : 'dusun');
    }
  }
  if (id === 'sag2') {
    ifa(F, 'emin'); P[F].head.look = KAMERA;
    const w = pIn(t, tm.dort - 0.34, tm.sol3 - 0.28, 0.28, 0.22);   // "en az dört evet": dört parmak (şartın kendisi)
    U[F].R = [[X(F) + 84, 1206], w, 'B']; if (w > 0.5) ek[F].dortR = clamp01((t - (tm.dort - 0.2)) / 0.3) * 4;
    bakK(D, F); ifa(E, 'merak'); bakK(E, F); H.onayla(P[E], t, tm.evetle + 0.2, 1, 0.4);
  }
  if (id === 'sol3') {
    // "Geçmezse teklif eden…": Necmi, teklif eden Hikmet Bey'i dürter; "…ayrılır": parmak kapıyı (sol, kadraj dışı) gösterir
    const g1 = W(t, tm.durt, 0.28), g2 = W(t, tm.disari, 0.28);
    U[B_].L = [kar([X(B_) - 66, 1282], [X(B_) - 62, 1236], g2), g1, 'A'];
    if (g1 > 0.6) ek[B_].isaretL = kar([X(A) + 40, 1278], [X(A) - 300, 1190], g2);
    ifa(B_, 'emin'); P[B_].head.look = g2 > 0.5 ? [-0.75, 0] : bakF(BAS(B_), BAS(A));
    ifa(A, g1 > 0.5 ? 'hayret' : 'emin'); P[A].head.look = g2 > 0.5 ? [-0.75, 0.02] : g1 > 0.5 ? bakF(BAS(A), [X(B_) - 70, 1280]) : bakF(BAS(A), BAS(B_));
    ifa(C, 'merak'); P[C].head.look = g2 > 0.5 ? [-0.75, 0] : bakF(BAS(C), BAS(B_));
  }
  if (id === 'sol4') {
    const sonra = t >= tm.al + 0.5;
    ifa(A, sonra ? 'suphe' : 'hayret'); bak(A, sp);
    ifa(B_, sonra ? 'sinsi' : 'emin'); P[B_].head.look = t >= tm.tek - 0.1 && t < tm.yuz + 0.5 ? [0.72, 0.04] : sonra ? KAMERA : bakF(BAS(B_), sp);
    ifa(C, t >= tm.tek ? 'sinsi' : 'merak'); if (t >= tm.tek - 0.05) P[C].head.look = [0.72, 0.06]; else bak(C, sp);
  }
  if (id === 'genis3') {
    // "Herkes yalnız kendi puanını düşünür": altısı kupaya eğilir · "ötekilerin de öyle düşündüğünü bilir": yan gözle birbirine bakar
    const g = pIn(t, tm.a3 - 0.05, tm.otekiler - 0.18, 0.35, 0.3), y = W(t, tm.otekiler - 0.12, 0.25);
    for (let i = 0; i < 6; i++) {
      P[i].lean = (i < 3 ? 1 : -1) * 7 * g;
      const yon = (i % 2 ? 1 : -1) * (t < tm.dusundugunu ? 1 : -1);
      P[i].head.look = kar(kar(KAMERA, bakF(BAS(i), KUPA_G), W(t, tm.a3 - 0.05, 0.3)), [0.72 * yon, 0.02], y);
      ifa(i, y > 0.5 ? 'suphe' : 'sinsi');
    }
    if (y > 0.5) { ifa(F, 'emin'); P[F].head.look = KAMERA; }
  }
  if (id === 'sag3') {
    // "fazlaysa evet · az ya da eşitse hayır": Defne iki eliyle tartar (sağ el yukarı = fazla; aşağı = az; eşit = aynı hizada)
    const w = pIn(t, tm.puan - 0.15, tm.sol5 - 0.2, 0.3, 0.22);
    const bal = W(t, tm.fazlaysa - 0.12, 0.3) - 2 * W(t, tm.az - 0.1, 0.3) + W(t, tm.esitse - 0.1, 0.25);
    U[F].R = [[X(F) + 80, 1226 - 30 * bal], w, 'B']; U[F].L = [[X(F) - 74, 1226 + 30 * bal], w, 'B'];
    if (w > 0.5) { ek[F].avucR = true; ek[F].avucL = true; }
    ifa(F, 'emin'); P[F].head.look = KAMERA; H.onayla(P[F], t, tm.evet - 0.05, 1, 0.4);
    const hy = t - tm.hayir + 0.05;   // "hayır": baş iki yana
    if (hy > 0 && hy < 0.7) { P[F].head.look = [0.55 * Math.sin(TAU * hy / 0.35) * (1 - hy / 0.7), 0.02]; P[F].head.tilt = 5 * Math.sin(TAU * hy / 0.35) * (1 - hy / 0.7); }
    ifa(D, 'dusun'); bakK(D, F); ifa(E, 'merak'); bakK(E, F);
  }
  if (id === 'sol5') {
    // "Puanlar bölünmez, eksiye düşmez": Hikmet Bey parmağını kaldırır
    const w = pIn(t, tm.h0 + 0.02, tm.gen5 - 0.12, 0.28, 0.2);
    U[A].L = [[X(A) - 80 + 4 * Math.sin(TAU * (t - tm.h0) / 0.55), 1218], w, 'B']; if (w > 0.6) ek[A].isaretL = [X(A) - 80, 1000];
    ifa(A, 'emin'); P[A].head.look = KAMERA;
    ifa(B_, 'tebessum'); bakK(B_, A); ifa(C, 'dusun'); bakK(C, A);
  }
  if (id === 'genis5') {
    // "yüz puanın hepsi dağıtılır": Hikmet Bey kupayı gösterir, herkes kupaya bakar
    const w = W(t, tm.gen5 + 0.02, 0.28);
    U[A].R = [[X(A) + 70, 1276], w, 'B']; if (w > 0.6) ek[A].isaretR = KUPA_G;
    for (let i = 0; i < 6; i++) bak(i, KUPA_G);
    ifa(A, 'emin'); ifa(B_, 'tebessum'); ifa(C, 'merak'); ifa(D, 'merak'); ifa(E, 'merak'); ifa(F, 'tebessum');
    H.onayla(P[D], t, tm.gen5 + 0.9, 1, 0.42);
  }
  if (id === 'sol6') {
    // "İlk teklif benim.": Hikmet Bey tomarı geri alır, kaldırır · "…kendime…": göğsüne bastırır, kupaya (sağ, kadraj dışı) bakar
    const aldi = t >= tm.kap + 0.5;
    ifa(A, !aldi ? 'suphe' : t < tm.h1b ? 'gulus' : 'sinsi');
    P[A].head.look = !aldi ? bakF(BAS(A), GOGUS_B) : t < tm.h1b ? KAMERA : t < tm.kac - 0.1 ? [0.74, 0.05] : KAMERA;
    ifa(B_, !aldi ? 'sinsi' : t < tm.kap + 1.2 ? 'hayret' : 'suphe'); bakK(B_, A);
    ifa(C, aldi ? 'suphe' : 'merak'); bakK(C, A);
  }
  if (id === 'genis4') {
    // "Ötekilere kaçar puan vermeli?": Necmi açık eliyle ötekileri gösterir
    const w = W(t, tm.q2 + 0.02, 0.3);
    U[B_].R = [[X(B_) + 64 + 7 * Math.sin(TAU * (t - tm.q2) / 0.9), 1268], w, 'B']; if (w > 0.6) ek[B_].avucYan = true;
    ifa(B_, 'merak'); P[B_].head.look = [0.7, 0.02];
    ifa(A, 'sinsi'); P[A].head.look = KAMERA;
    for (const i of [C, D, E, F]) { bakK(i, A); ifa(i, i % 2 ? 'suphe' : 'merak'); }
  }
  if (id === 'sayac') {
    // düşünme süresi: altısı yan gözle birbirine bakar; sahne durmaz
    const u = t - tm.cd0, Tp = [3.8, 4.6, 3.3, 5.2, 4.1, 4.9], fz = [0.4, 2.1, 4.0, 1.2, 3.1, 5.2];
    for (let i = 0; i < 6; i++) {
      P[i].head.look = [0.7 * Math.sin(TAU * u / Tp[i] + fz[i]), 0.03 + 0.05 * Math.sin(TAU * u / 2.7 + i)];
      P[i].head.tilt = 4 * Math.sin(TAU * u / (Tp[i] * 1.3) + fz[i] * 0.7);
      P[i].lean = 2.2 * Math.sin(TAU * u / (Tp[i] * 1.6) + fz[i]);
    }
    ifa(A, 'sinsi'); ifa(B_, u < 5 ? 'dusun' : 'dusun2'); ifa(C, 'suphe'); ifa(D, u < 6 ? 'dusun2' : 'dusun'); ifa(E, u < 4 ? 'merak' : 'dusun'); ifa(F, 'dusun');
    const ce = W(t, tm.cd0 + 0.5, 0.4);   // Necmi ve Defne: el çenede
    P[B_].armR = { sh: lerp(P[B_].armR.sh, 18, ce), el: lerp(P[B_].armR.el, -168, ce) };
    const cf = W(t, tm.cd0 + 2.2, 0.4);
    P[F].armR = { sh: lerp(P[F].armR.sh, 18, cf), el: lerp(P[F].armR.el, -168, cf) };
    H.onayla(P[D], t, tm.cd0 + 3.1, 1, 0.5); H.onayla(P[D], t, tm.cd0 + 7.4, 1, 0.5);
    H.omuzSilk(P[E], t, tm.cd0 + 5.6, 0.7);
  }
  if (id === 'buldum') {
    ifa(F, 'gulus'); P[F].head.look = KAMERA; P[F].y -= H.buldumHop(t, tm.buldum, 34);
    ifa(D, 'hayret'); bakK(D, F); ifa(E, 'hayret'); bakK(E, F);
  }
  for (let i = 0; i < 6; i++) for (const sd of ['L', 'R']) if (U[i][sd] && U[i][sd][1] > 0.005) H.reach(KISI[i].key, P[i], sd, U[i][sd][0], U[i][sd][1], U[i][sd][2] ?? 'oto');
  return { P, ek, sp, tomarAci, tutA, tutB };
}

function sahne(K, t, S, B) {
  const { tm } = S, id = B.sc.id;
  const acik = id === 'kapi' ? 0.62 * W(t, tm.kapi + 0.12, 0.5) : 0;
  oda(K, t, acik);
  if (id === 'kapi') return;
  const st = durum(t, S, id), { P, ek } = st;
  const gor = /^sol/.test(id) ? [0, 1, 2] : /^sag|^buldum/.test(id) ? [3, 4, 5] : [0, 1, 2, 3, 4, 5];
  const el = (i, sd) => H.eklem(KISI[i].key, P[i], sd === 'L' ? 'handL' : 'handR');
  // oy levhaları başların arkasından yükselir (karakterlerden önce çizilir)
  for (const i of gor) if (ek[i].levha && ek[i].levha[1] > 0.02) { const [sd, , sg] = ek[i].levha, h = el(i, sd); levha(K, h, [KISI[i].x + sg * 12, h[1] - 188]); }
  for (const i of gor) {
    const k = KISI[i], r = H.oyna(K, t, S.tl, k.key, P[i], { heads: B.heads });
    rozet(K, k, P[i]);
    if (id === 'buldum' && i === F) H.buldumIsin(K, t, tm.buldum, H.eklem(k.key, P[i], 'head'), { son: tm.proof, k: k.s / 245 });
    if (ek[i].levha && ek[i].levha[1] > 0.02) r.tut(ek[i].levha[0]);
    if (ek[i].isaretL) r.isaret('L', ek[i].isaretL);
    if (ek[i].isaretR) r.isaret('R', ek[i].isaretR);
    if (ek[i].avucR) r.parmak('R', 4, { yon: -Math.PI / 2 + 0.12, ac: 0.3 });
    if (ek[i].avucL) r.parmak('L', 4, { yon: -Math.PI / 2 - 0.12, ac: 0.3 });
    if (ek[i].dortR) r.parmak('R', ek[i].dortR, { yon: -Math.PI / 2, ac: 0.34, toplam: 4 });
    if (ek[i].avucYan) r.parmak('R', 4, { yon: -0.15, ac: 0.26 });
  }
  // tomar ve onu tutan el(ler): iki karakter de çizildikten sonra (el değiştirirken iki el de üstünde)
  if (gor.includes(A)) {
    tomar(K, st.sp, st.tomarAci);
    if (st.tutA > 0.5) H.grip(K, 'hikmet', el(A, 'R'), KISI[A].s);
    if (st.tutB > 0.5) H.grip(K, 'necmi', el(B_, 'R'), KISI[B_].s);
  }
  masa(K);
}
