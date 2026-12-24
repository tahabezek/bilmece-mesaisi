// Bölüm 230 · SEKİZ LAMBANIN SIRRI (v4 "hikâye" dili, gösteri bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_230_v5.md).
// 24 Ara 2026: kullanıcı eleştirisiyle yeniden yazıldı. Gerçek bir tur ekranda oynanır, gizli sayı izleyiciye söylenir.
// Logline: Defne Hanım tek bir lambaya dokunur, Necmi Bey hepsini tersine çevirir; Hikmet Bey yine de gizli sayıyı söyler.
// Kurgu: toplantı salonu; öndeki masada 0–7 numaralı sekiz dokunmatik masa lambası (numara abajurun üstünde). Üçü masanın
// ARKASINDA durur; lambaların hepsi her geniş planda görünür.
// Lamba durumları (her karede aynı tablo, lambalar()):
//   gösteri öncesi (Hikmet Bey odada)       : 0, 2, 4, 5 yanık
//   Necmi Bey düzeni kurar (3'ü yakar, 4'ü söndürür) → BAŞLANGIÇ: 0, 2, 3, 5 yanık
//   Defne Hanım 2'yi söndürür               : 0, 3, 5 yanık
//   Necmi Bey hepsini tersine çevirir       : 1, 2, 4, 6, 7 yanık (sayaçta böyle durur)
// GÖSTERME: lambalar eş aralıklı, aynı model; grup, renk kodu, ok, hesap yok. Belirli lambaya yakın plan yok.
// Gizli sayı kartı ("6") yalnız Necmi Bey Defne Hanım'a söylerken görünür; Hikmet Bey içerideyken görünmez.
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
  sinsi: { brow: 0.08, browTilt: 0.06, eye: 1.0, pupil: 1, curve: 0.42, open: 0, w: 1.0 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.9, pupil: 1, curve: 0.46, open: 0, w: 1.0 },
  nTeb: { brow: 0.05, browTilt: -0.05, eye: 1.04, pupil: 0.95, curve: 0.42, open: 0, w: 1.0 },   // Necmi Bey (gözlük: göz kısılınca cam kararıyor)
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  emin: { brow: 0.09, browTilt: -0.08, eye: 1.06, pupil: 0.9, curve: 0.34, open: 0, w: 0.95 },
  hayret: { brow: 0.13, browTilt: -0.1, eye: 1.28, pupil: 0.75, curve: 0.04, open: 0, w: 0.7 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  dusun2: { brow: 0.05, browTilt: 0.25, eye: 0.9, pupil: 1, curve: -0.06, open: 0, w: 0.8 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
  kas: { brow: 0.14, browTilt: -0.12, eye: 1.0, pupil: 1, curve: 0.4, open: 0, w: 1.0 },
};

// ═══════════════════════════ Ölçüler ═══════════════════════════
const X = { [DF]: 225, [NC]: 540, [HK]: 860 }, XD2 = 290;   // XD2: Defne Hanım'ın Necmi Bey'e yaklaştığı ve 2 numaraya dokunduğu yer
const KAPI = { x: 1000, y: 700, w: 215, h: 800, dis: 1340 };
const MASA = { x0: 150, x1: 930, y: 1330 };              // masanın üst yüzü (lambaların tabanı)
const LK = 1.4, LX = i => 218 + 92 * i;                  // sekiz lamba eş aralıklı
const LTEPE = MASA.y - 4 - 122 * LK;                     // abajurun tepesi
const ON0 = [1, 0, 1, 0, 1, 1, 0, 0];                    // gösteri öncesi (kare 0): 0, 2, 4, 5
const ORTU = '#A8432E', ORTU2 = '#8C3524', KAB = '#C8B27E', KAB2 = '#A8915F', SONUK = '#8A968C', YANIK = '#F7CF4A', YANIK2 = '#FFF1B8';

// ═══════════════════════════ Lamba ve masa ═══════════════════════════
// Dokunmatik masa lambası (taban ortası x, y; k ölçek). Yanık: sarı abajur + düz ışık çokgeni; sönük: gri abajur. Numara abajurda.
function lambaCiz(K, x, y, k, on, n) {
  const { ctx } = K, lw = LW * 0.55 * Math.min(1.6, k) / k;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  if (on) K.poly([[-28, -58], [28, -58], [31, -6], [-31, -6]], '#FBE7A0', 0);
  K.ell(0, -5, 24, 7, '#3F4A44', lw);
  K.rect(-3.5, -60, 7, 54, '#3F4A44', lw * 0.8, 3);
  K.circ(0, -53, 9, on ? YANIK2 : '#B9BDB4', lw * 0.7);
  K.poly([[-17, -122], [17, -122], [30, -58], [-30, -58]], on ? YANIK : SONUK, lw);
  K.text(String(n), 0, -74, 40, INK, 900);
  ctx.restore();
}
function lambalar(t, tm) {
  const on = ON0.slice();
  if (t >= tm.p3) on[3] = 1;
  if (t >= tm.p4) on[4] = 0;                     // → başlangıç: 0, 2, 3, 5
  if (t >= tm.dokun) on[2] = 0;                  // Defne Hanım 2'yi söndürür → 0, 3, 5
  if (t >= tm.ters) for (let i = 0; i < 8; i++) on[i] = 1 - on[i];   // → 1, 2, 4, 6, 7
  return on;
}
function masa(K, t, S) {
  const { x0, x1, y } = MASA, on = lambalar(t, S.tm), w = x1 - x0;
  K.rect(x0 - 16, y - 6, w + 32, 28, KAB2, LW * 0.8, 6);                        // üst tabla
  const alt = y + 430, nz = 13;                                                 // masa örtüsü: etek ucu zikzaklı
  K.poly([[x0, y + 22], [x1, y + 22], [x1, alt], ...Array.from({ length: 2 * nz - 1 }, (_, i) => [x1 - (i + 1) * w / (2 * nz), alt + (i % 2 ? 0 : 34)]), [x0, alt]], ORTU, LW * 0.8);
  for (let j = 1; j < 8; j++) K.line(x0 + j * w / 8, y + 96, x0 + j * w / 8 + (j % 2 ? 6 : -6), alt - 8, 5, ORTU2);   // kıvrımlar
  K.rect(x0, alt - 34, w, 14, PAL.mustard, 0, 0);
  K.rect(x0, y + 44, w, 30, PAL.mustard, LW * 0.6, 0);                          // şerit
  for (let i = 0; i < 8; i++) lambaCiz(K, LX(i), y - 4, LK, on[i], i);
}
const tepe = i => [LX(i), LTEPE - 24];   // dokunan elin yeri (abajurun tepesi)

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
  M.duvarSaati(K, 470, 985, 40, 14.2 + t / 60, t);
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
// Necmi Bey'in kumandası (tek düğme: hepsini tersine çevirir); el noktasında, dik
function kumanda(K, el, bas = 0) {
  const { ctx } = K;
  ctx.save(); ctx.translate(el[0], el[1] - 30);
  K.rect(-17, -40, 34, 78, '#2E3833', LW * 0.7, 8);
  K.circ(0, -18 + 2 * bas, 10, PAL.red || PAL.coral, LW * 0.5);
  K.rect(-9, 4, 18, 5, '#56645B', 0, 2); K.rect(-9, 14, 18, 5, '#56645B', 0, 2);
  ctx.restore();
}
// Gizli sayı kartı: Necmi Bey'in elinde, üstünde yalnız "6"
function sayiKarti(K, el, u) {   // u: 0 arka yüz → 1 ön yüz (dikey eksende döner)
  const { ctx } = K, sx = Math.max(0.05, Math.abs(Math.cos(Math.PI * u)));
  ctx.save(); ctx.translate(el[0], el[1] - 85); ctx.scale(sx, 1);
  K.rect(-56 + 5, -73 + 6, 112, 146, INK, 0, 12);
  K.rect(-56, -73, 112, 146, PAL.paper, LW * 0.8, 12);
  if (u > 0.5) { K.text('6', 0, 33, 104, INK, 900); K.rect(-24, 47, 48, 8, INK, 0, 4); }
  else { K.rect(-42, -59, 84, 118, PAL.mustard, LW * 0.5, 8); K.poly([[0, -30], [24, 0], [0, 30], [-24, 0]], PAL.paper, LW * 0.5); }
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
    h1: T('h1'), ben: T('h1:7'), disari: T('h1:8'), h1s: T('h1>'),
    c1: T('c1'), yaktim: T('c1:3'), sondur: T('c1:4'), defne: T('c1:5'), gizli: T('c1:7'), sifirla: T('c1:11'), alti: T('c1:14'), c1s: T('c1>'),
    d1: T('d1'), iki2: T('d1:5'), sondururum: T('d1:7'), d1s: T('d1>'),
    c2: T('c2'), bozma: T('c2:2'), istersem: T('c2:5'), ceviriyorum: T('c2:10'), c2s: T('c2>'),
    h2: T('h2'), h2def: T('h2:3'), h2nec: T('h2:7'), bilm: T('h2:11'), h2s: T('h2>'),
    h3: T('h3'), giz: T('h3:3'), alti2: T('h3:5'), h3s: T('h3>'),
    c3: T('c3'), oyun: T('c3:1'), yine: T('c3:6'), c3s: T('c3>'),
    q1: T('q1'), nasil: T('q1:7'), q1s: T('q1>'),
  };
  // lambalar
  tm.p3 = tm.yaktim + 0.02; tm.p4 = tm.sondur + 0.04;   // Necmi Bey düzeni kurar
  tm.dokun = tm.sondururum + 0.06;                                               // Defne Hanım 2'yi söndürür
  tm.ters = tm.ceviriyorum + 0.3;                                                // Necmi Bey hepsini tersine çevirir
  // kişiler
  tm.hCik = tm.disari;                     // Hikmet Bey kapıdan çıkar
  tm.dAdim = tm.defne - 0.02;              // Defne Hanım Necmi Bey'e yaklaşır
  tm.kartT0 = tm.gizli - 0.1;              // kart 'gizli'de arkası dönük yükselir, 'altı'dan 0,06 sn önce ön yüzü döner
  tm.dCik = tm.d1s + 0.1;                  // Defne Hanım sola, kadraj dışına çıkar
  tm.kum = tm.bozma - 0.05;                // Necmi Bey kumandayı çıkarır
  tm.hGir = tm.ters + 0.3;                 // Hikmet Bey girer
  // sahneler
  tm.sKur = tm.c1 - 0.12; tm.sIki = tm.defne - 0.1; tm.sDokun = tm.iki2 - 0.1; tm.sNec = tm.istersem - 0.1;
  tm.sCevir = tm.ceviriyorum - 0.12; tm.sHik = tm.h2def - 0.1; tm.sBak = tm.h3 - 0.1; tm.sNec3 = tm.c3 - 0.1; tm.sSoru = tm.yine - 0.1;
  tm.kartT1 = tm.sDokun - 0.42;            // kart kesmeden önce iner
  tm.dGir = tm.sSoru - 0.15;               // Defne Hanım geri gelir (Hikmet Bey sayıyı söyledikten sonra)
  const yB = BAS[NC][1];
  const KAM = {
    genis: kam([540, MASA.y], [505, 1375], 1.12),          // sekiz lamba güvenli alanda (x 93–917)
    kur: kam([540, yB], [540, 900], 1.25),
    iki0: kam([540, yB], [540, 950], 1.3),
    iki1: kam([540, yB], [540, 960], 1.42),
    nec: kam([540, yB], [540, 900], 1.45),
    necHik: kam([679, yB], [540, 990], 1.3),
    hik: kam([726, BAS[HK][1]], [540, 930], 1.42),
    sayac: kam([540, MASA.y], [505, 1410], 0.81),
  };
  tm.KAM = KAM;
  const G = KAM.genis;
  const film = H.sahneler([
    { id: 'genis', t0: 0, cam: [[0, ...G], [tm.disari - 0.1, G[0], G[1] + 60, G[2]]], itme: [1.02, 505, 1290] },
    { id: 'kur', t0: tm.sKur, cam: [[0, ...KAM.kur]], itme: [1.03, 540, 1150] },
    { id: 'iki', t0: tm.sIki, cam: [[0, ...KAM.iki0], [tm.gizli, ...KAM.iki1]] },
    { id: 'dokun', t0: tm.sDokun, cam: [[0, ...G]], itme: [1.02, 505, 1290] },
    { id: 'nec', t0: tm.sNec, cam: [[0, ...KAM.nec]], itme: [1.03, 540, 900] },
    { id: 'cevir', t0: tm.sCevir, cam: [[0, ...G]], itme: [1.02, 505, 1290] },
    { id: 'hik', t0: tm.sHik, cam: [[0, ...KAM.hik]], itme: [1.02, 200, 930] },
    { id: 'bak', t0: tm.sBak, cam: [[0, ...G]], itme: [1.02, 505, 1290] },
    { id: 'nec3', t0: tm.sNec3, cam: [[0, ...KAM.necHik]], itme: [1.02, 200, 990] },
    { id: 'soru', t0: tm.sSoru, cam: [[0, ...G]], itme: [1.02, 505, 1290] },
    { id: 'sayac', t0: cd0, cam: [[0, ...KAM.sayac]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...G]] },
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
    if (sc.id === 'sayac') itme(cam, clamp01((t - tm.cd0) / 10), 1.05, 505, 1410);
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    if (id === 'sayac') sorular(K, t, tm, ep.sorular || [], B.top + 106);
    if (t < tm.end && !(t >= tm.cd0 - 0.05 && t < tm.buldum - 0.05))
      H.altyazi(K, S.tl, t, B.cam, B.heads, { y: 524, split: { h1: 7, c1: 5, d1: 5, c2: 5, h2: 7, h3: 3, c3: 6 } });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

const bakF = (h, q, kx = 380, ky = 420) => [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / kx)), Math.max(-0.3, Math.min(0.55, (q[1] - h[1]) / ky))];
const KAMERA = [0, 0.02];
function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tl, { ctx } = K;
  const acik = Math.max(pIn(t, tm.hCik + 0.2, tm.hCik + 1.0, 0.3, 0.28), pIn(t, tm.hGir - 0.12, tm.hGir + 1.0, 0.25, 0.3));
  oda(K, t, acik);
  const xf = kapiXf(acik);

  // ——— Hikmet Bey: 'dışarı'da çıkar, çevirmeden sonra girer ———
  let hp = ayakta(HK, X[HK], { expr: IF.sinsi }), hYuru = false, hYok = false; const hO = { heads };
  let asaAci = -1.2, asaEl = [X[HK] + 140, 1085];
  const hGirBit = tm.hGir + 0.1 + (KAPI.dis - X[HK]) / 560;
  if (t >= tm.hCik && t < tm.hGir + 0.1) {
    if (t < tm.hCik + (KAPI.dis - X[HK]) / 520 + 0.05) { hp = H.yuru(HK, t, { t0: tm.hCik, x0: X[HK], x1: KAPI.dis, hiz: 520, poz: { expr: IF.sinsi } }); hYuru = true; }
    else hYok = true;
  } else if (t >= tm.hGir + 0.1 && t < hGirBit) { hp = H.yuru(HK, t, { t0: tm.hGir + 0.1, x0: KAPI.dis, x1: X[HK], hiz: 560, poz: { expr: IF.emin } }); hYuru = true; }
  // ——— Defne Hanım: Necmi Bey'e yaklaşır, 2'ye dokunur, çıkar; Hikmet Bey sayıyı söyledikten sonra döner ———
  let dp = ayakta(DF, X[DF], { expr: IF.tebessum }), dYuru = false, dYok = false; const dO = { heads };
  if (t >= tm.dAdim && t < tm.dCik) H.yanAdim(dp, t, { t0: tm.dAdim, x0: X[DF], x1: XD2, adim: 2 });
  if (t >= tm.dCik && t < tm.dGir) {
    if (t < tm.dCik + (XD2 + 260) / 620) { dp = H.yuru(DF, t, { t0: tm.dCik, x0: XD2, x1: -260, hiz: 620, poz: { expr: IF.tebessum } }); dYuru = true; } else dYok = true;
  } else if (t >= tm.dGir && t < tm.dGir + (X[DF] + 260) / 600) { dp = H.yuru(DF, t, { t0: tm.dGir, x0: -260, x1: X[DF], hiz: 600, poz: { expr: IF.tebessum } }); dYuru = true; }
  // ——— Necmi Bey ———
  const np = ayakta(NC, X[NC], { expr: IF.merak }); const nO = { heads };
  const hBas = [hp.x, BAS[HK][1]], dBas = [dp.x, BAS[DF][1]], lamb = [540, MASA.y - 90];

  // varsayılan bakışlar
  hp.head.look = bakF(BAS[HK], BAS[NC]); dp.head.look = bakF(dBas, BAS[NC]); np.head.look = KAMERA;

  if (id === 'genis') {
    // kanca: Hikmet Bey değneğiyle lambaları gösterir (0,3 sn'de hareket), "dışarı"da kapıya yürür
    asaAci = lerp(-1.05, -1.7, pIn(t, 0.2, tm.ben - 0.15, 0.4, 0.3));   // değnek yüzün önünden geçmez
    hp.expr = IF.sinsi; hp.head.look = t < 0.3 || t > tm.ben - 0.1 ? KAMERA : bakF(BAS[HK], lamb);
    np.expr = IF.merak; np.head.look = t < tm.ben ? bakF(BAS[NC], lamb) : bakF(BAS[NC], hBas);
    dp.head.look = t < tm.ben ? bakF(dBas, lamb) : bakF(dBas, hBas);
  }
  // Necmi Bey düzeni kurar: bir eli 3'ü yakar, öbür eli 4'ü söndürür
  const wL4 = pIn(t, tm.p3 - 0.34, tm.p3 + 0.18, 0.3, 0.26);
  const wR5 = pIn(t, tm.p4 - 0.34, tm.p4 + 0.2, 0.3, 0.28);
  if (id === 'kur') {
    np.expr = IF.nTeb; np.head.look = t < tm.p4 + 0.3 ? [0, 0.3] : KAMERA;
    dp.expr = IF.merak; dp.head.look = bakF(dBas, [LX(3), LTEPE]);
    if (wL4 > 0.01) nO.L = [tepe(3), wL4, 'A'];
    if (wR5 > 0.01) nO.R = [tepe(4), wR5, 'A'];
  }
  // gizli sayı kartı (yalnız 'iki' sahnesinde)
  const wK = pIn(t, tm.kartT0, tm.kartT1, 0.36, 0.3);
  if (id === 'iki') {
    np.expr = IF.nTeb; np.head.look = t < tm.d1 ? bakF(BAS[NC], dBas) : bakF(BAS[NC], dBas);
    dp.expr = t < tm.d1 - 0.1 ? IF.merak : IF.emin;
    dp.head.look = t < tm.kartT0 + 0.1 ? bakF(dBas, BAS[NC]) : t < tm.d1 - 0.1 ? bakF(dBas, [X[NC] + 158, 1050]) : KAMERA;
    H.onayla(dp, t, tm.alti + 0.45, 1, 0.36);
    if (wK > 0.01) nO.R = [kar(H.elYeri(NC, np, 'R', 'asagi'), [X[NC] + 158, 1128], wK), wK, 'A'];
  }
  // Defne Hanım 2 numaraya dokunur
  const wD = pIn(t, tm.dokun - 0.36, tm.dokun + 0.24, 0.3, 0.26);
  if (id === 'dokun') {
    np.expr = t < tm.c2 ? IF.notr : IF.nTeb; np.head.look = t < tm.d1s ? bakF(BAS[NC], tepe(2)) : KAMERA;
    if (!dYuru && !dYok) {
      dp.expr = IF.dusun; dp.head.look = t < tm.dokun + 0.3 ? [0.2, 0.5] : KAMERA;
      if (wD > 0.01) dO.R = [tepe(2), wD, 'A'];
    }
  }
  // kumanda: 'bozma'da çıkar, çevirdikten sonra iner
  const wU = W(t, tm.kum, 0.35) * (1 - W(t, tm.ters + 0.45, 0.4));
  if (wU > 0.01) nO.R = [kar(H.elYeri(NC, np, 'R', 'asagi'), [X[NC] + 104, 1152], wU), wU, 'A'];
  if (id === 'nec') { np.expr = IF.nTeb; np.head.look = KAMERA; }
  if (id === 'cevir') {
    np.expr = t < tm.ters ? IF.nTeb : IF.gulus; np.head.look = t < tm.ters - 0.15 ? [0.25, 0.3] : t < tm.hGir ? bakF(BAS[NC], lamb) : bakF(BAS[NC], hBas);
    hp.expr = IF.emin; if (!hYuru) hp.head.look = KAMERA;
  }
  if (id === 'hik') {
    hp.expr = t < tm.h2nec ? IF.emin : IF.sinsi; hp.head.look = t > tm.h2nec - 0.1 && t < tm.bilm - 0.1 ? bakF(BAS[HK], BAS[NC]) : KAMERA;
    asaAci = lerp(-1.2, -1.5, pIn(t, tm.h2def - 0.1, tm.h2nec - 0.2, 0.25));
    np.expr = IF.merak; np.head.look = bakF(BAS[NC], hBas);
    H.omuzSilk(hp, t, tm.bilm - 0.05, 0.4);
  }
  if (id === 'bak') {
    // "Yalnızca lambalara bakıyorum": bakış lamba sırasını baştan sona tarar; "Gizli sayı altı"da kameraya döner
    const u = ease.state(seg(t, tm.h3 + 0.1, Math.max(0.6, tm.giz - tm.h3 - 0.3)));
    hp.expr = t < tm.giz - 0.1 ? IF.dusun : IF.emin;
    hp.head.look = t < tm.giz - 0.12 ? [lerp(-0.75, -0.1, u), 0.5] : KAMERA;
    asaAci = lerp(-1.2, -1.62, W(t, tm.alti2 - 0.1, 0.3));
    np.expr = t > tm.alti2 + 0.3 ? IF.hayret : IF.merak; np.head.look = bakF(BAS[NC], hBas);
  }
  if (id === 'nec3') {
    np.expr = t < tm.oyun ? IF.hayret : IF.merak; np.head.look = KAMERA;
    H.onayla(np, t, tm.c3 + 0.04, 1, 0.34);
    const wP = pIn(t, tm.oyun + 0.45, tm.c3s - 0.9, 0.3, 0.3);   // 'tek kelime': tek parmak
    if (wP > 0.01) nO.L = [kar(H.elYeri(NC, np, 'L', 'asagi'), H.elYeri(NC, np, 'L', 'yukari'), wP), wP, 'A'];
    hp.expr = IF.kas; hp.head.look = t < tm.oyun + 0.6 ? bakF(BAS[HK], BAS[NC]) : KAMERA;
    asaAci = -1.62 + 0.42 * W(t, tm.oyun, 0.5);
  }
  if (id === 'soru') {
    np.expr = IF.merak; np.head.look = KAMERA;
    H.omuzSilk(np, t, tm.nasil - 0.05, 0.6);
    hp.expr = IF.sinsi; hp.head.look = KAMERA;
    if (!dYuru) { dp.expr = IF.tebessum; dp.head.look = KAMERA; }
  }
  if (id === 'sayac') {
    const u = t - tm.cd0;
    np.expr = u < 4.8 ? IF.dusun : IF.dusun2;
    np.head.look = [0.38 * Math.sin(TAU * u / 4.4 + 0.5), 0.3 + 0.16 * Math.sin(TAU * u / 3.1)];
    dp.head.look = [0.3 * Math.sin(TAU * u / 5.1 + 2.2), -0.02 + 0.06 * Math.sin(TAU * u / 2.9)]; dp.expr = IF.tebessum;
    hp.head.look = [0.26 * Math.sin(TAU * u / 3.8 + 1.1), 0.02]; hp.expr = IF.sinsi;
    asaAci = -1.0 + 0.3 * Math.sin(TAU * u / 1.9);
    if (u > 6.2) H.onayla(hp, t, tm.cd0 + 6.3, 1, 0.5);
  }
  if (id === 'buldum') { dp.expr = IF.gulus; dp.head.look = KAMERA; dp.y -= H.buldumHop(t, tm.buldum, 46); np.head.look = bakF(BAS[NC], dBas); }

  // ——— çizim: kişiler (ellerindekilerle) → masa ve lambalar → lambaya dokunan eller ———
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
  let d = null;
  if (!dYok) {
    d = oyna(K, t, tl, DF, dp, dO);
    if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem(DF, dp, 'head'), { son: tm.proof, k: dp.s / 245 });
  }
  const n = oyna(K, t, tl, NC, np, nO);
  if (id === 'iki' && wK > 0.01) { sayiKarti(K, n.handR, W(t, tm.alti - 0.34, 0.28)); n.tut('R'); }
  if (wU > 0.01) { kumanda(K, n.handR, pIn(t, tm.ters - 0.12, tm.ters + 0.12, 0.08, 0.12)); n.tut('R'); }
  masa(K, t, S);
  if (id === 'nec3' && nO.L) n.parmak('L', 1);
  if (id === 'kur') { if (nO.L) n.tut('L'); if (wR5 > 0.01) n.tut('R'); }
  if (d && dO.R) d.tut('R');
}
