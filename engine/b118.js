// Bölüm 118 · AKŞAM PRATİĞİ (v4 "hikâye" dili, hikâye bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_118_v5.md).
// Logline: Ayşe kızı Nehir'e altı ay önce gitar aldı, ders parasını da veriyor. Nehir her akşam odasına kapanıp bir saat
// çalışıyor; kapının arkasından acemi bir gitar sesi geliyor. Bir akşam Ayşe kızının elini avucuna alıp sever, gülümseyerek
// sorar: "Bu sesler telefondan mı geliyor?" Ayşe nereden anladı? (Cevap arşivde kalır, kesilir.)
// Anlatıcı: Hikmet Bey'in sesi (ekranda yok, balon kuyruksuz). Konuşan yalnız Ayşe (e1, a1). Nehir çocuk, seslendirilmez
// (6 Ara, YAYIN_KURALLARI §4): açılışta annesi "Hadi kızım, saat sekiz oldu!" der, Nehir başını sallayıp odasına koşar.
// GÖSTERME: parmak uçlarına yakın plan yok (el tutma orta planda, avuç/bilek düzeyinde; Ayşe'nin eli Nehir'in elinin
// üstünü örter). Gitar temiz ve tam telli; odada değil, yalnız Nehir'in elinde ya da hediye olarak görünür. Odanın içi
// pratik sırasında hiç görünmez (kapı kapalı). Gitar sesi (engine/b118_gitar.mjs) normal bir gitar; ses kalitesi oynanmaz.
// Yan karakterler (Ayşe, Nehir) cast.js'e dokunulmadan bu dosyada türetilir. Her kare t'nin saf fonksiyonudur; Math.random
// yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Yan karakterler (kadroya eklenmez) ═══════════════════════════
const AY = 'b118_ayse', NE = 'b118_nehir';
if (!H.CARDS[AY]) {
  const d = H.CARDS.defne;
  // Karakter kartı (dondurulmuş) · Ayşe: kırklarında anne. Baş = 1 U, boy ≈ 2,9 U. Koyu kahve saç, arkada topuz;
  // adaçayı yeşili ev hırkası #7D8C5A, krem bluz, kahve etek #5A4636, ten #E6B892. Siluet: topuz + hırka + etek.
  H.CARDS[AY] = {
    ...d, key: AY, name: 'Ayşe', role: "Nehir'in annesi (yan karakter)", seed: 1181,
    head: { w: 0.92, h: 1.0, ear: 0.11 }, neck: 0.06,
    torso: { ...d.torso, len: 0.8, shoulder: 0.6, hip: 0.64, depth: 0.42, belly: 0.06, color: '#7D8C5A', shade: '#67744A' },
    arm: { ...d.arm, w: 0.16, color: '#7D8C5A', shade: '#67744A' },
    leg: { ...d.leg, color: '#5A4636', shade: '#47372A' },
    shoe: { ...d.shoe, color: '#6B4A33' },
    skin: '#E6B892', skinShade: '#CC9C76', hair: '#3B2620', top: '#F1E6D2',
    eyes: { gap: 0.34, w: 0.2, h: 0.24, y: 0.04 },
    features: ['cardigan', 'skirt', 'hairSlick'],
  };
  // Nehir: 13 yaşında. Baş = 1 U, boy ≈ 2,8 U (Elif'ten uzun, ince). Siyah düz saç omuzda, hardal saç bandı;
  // turuncu-hardal kapüşonlu #D98C3A, kot #4A6278, beyaz spor ayakkabı. Siluet: saç bandı + kapüşon + ince uzun bacak.
  H.CARDS[NE] = {
    ...d, key: NE, name: 'Nehir', role: "Ayşe'nin kızı (yan karakter)", seed: 1183,
    head: { w: 0.9, h: 1.0, ear: 0.11 }, neck: 0.05,
    torso: { ...d.torso, len: 0.72, shoulder: 0.54, hip: 0.54, depth: 0.38, belly: 0, color: '#D98C3A', shade: '#BC742B' },
    arm: { ...d.arm, upper: 0.36, lower: 0.34, w: 0.15, color: '#D98C3A', shade: '#BC742B', hand: 0.115 },
    leg: { ...d.leg, upper: 0.39, lower: 0.37, w: 0.16, color: '#4A6278', shade: '#3A4E61' },
    shoe: { ...d.shoe, color: '#F2EFE8', len: 0.27 },
    skin: '#EBC09A', skinShade: '#D2A47E', hair: '#1E1714',
    eyes: { gap: 0.36, w: 0.22, h: 0.27, y: 0.05 },
    features: ['hoodie', 'hairLong'],
  };
}
const SC = { [AY]: 240, [NE]: 214 };

// Ayşe'nin topuzu (başın arkasında, üstte) — drawChar'dan ÖNCE çizilir
function topuz(K, p) {
  const c = H.eklem(AY, p, 'head'), s = p.s, f = p.view === 'side' ? -(p.facing || 1) : 0.55;
  K.ell(c[0] + f * 0.36 * s, c[1] - 0.46 * s, 0.24 * s, 0.22 * s, '#3B2620', LW * 0.8);
  K.ell(c[0] + f * 0.36 * s, c[1] - 0.46 * s, 0.13 * s, 0.1 * s, '#4E342A', 0);
}
// Nehir'in saç bandı (drawChar'dan sonra, başın yerel çerçevesinde)
function sacBandi(K, p) {
  const c = H.eklem(NE, p, 'head'), { ctx } = K, s = p.s;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate((p.head.tilt || 0) * Math.PI / 180);
  ctx.beginPath(); ctx.ellipse(0, -0.02 * s, 0.47 * s, 0.5 * s, 0, Math.PI * 1.12, Math.PI * 1.88);
  ctx.lineWidth = 0.13 * s; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
  ctx.lineWidth = 0.085 * s; ctx.strokeStyle = PAL.mustard; ctx.stroke();
  ctx.restore();
}

// ═══════════════════════════ İfadeler ═══════════════════════════
const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.92, pupil: 1, curve: 0.42, open: 0, w: 1.0 },
  sevgi: { brow: 0.05, browTilt: -0.1, eye: 0.72, pupil: 1, curve: 0.5, open: 0, w: 1.0 },
  nese: { brow: 0.07, browTilt: -0.08, eye: 1.05, pupil: 0.95, curve: 0.55, open: 0, w: 1.05 },
  sasir: { brow: 0.12, browTilt: -0.06, eye: 1.26, pupil: 0.78, curve: -0.02, open: 0, w: 0.6 },
  mahcup: { brow: 0.07, browTilt: -0.2, eye: 0.95, pupil: 1, curve: 0.2, open: 0, w: 0.7 },
  ince: { brow: 0.02, browTilt: 0.14, eye: 0.86, pupil: 1, curve: 0.36, open: 0, w: 0.9 },   // bilmiş tebessüm
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.8, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
  ayik: { brow: 0.06, browTilt: 0.05, eye: 1.0, pupil: 1, curve: 0.3, open: 0, w: 0.9 },     // kulak kesilmiş, memnun
};
const ifKar = (a, b, u) => { const o = {}; for (const k of Object.keys(a)) o[k] = lerp(a[k], b[k], u); return o; };

// ═══════════════════════════ Nesneler ═══════════════════════════
// Akustik gitar: yerel (0,0) alt gövde merkezi; boyun yukarı (−y). G = sapın tutulduğu nokta (yerel).
const GIT = { k: 0.72, sap: -300, alt: 80 };
function gitar(K, [x, y], rot = 0, k = GIT.k, { kurdele = false } = {}) {
  // (x, y) = sapın tutulduğu nokta; gitar bu noktadan döner
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.translate(0, -GIT.sap);
  // sap ve kafa
  K.rect(-15, -380, 30, 236, '#6B4226', LW * 0.9, 4);
  K.poly([[-22, -380], [22, -380], [26, -440], [-26, -440]], '#4E2F1B', LW * 0.9);
  for (let i = 0; i < 3; i++) for (const sx of [-1, 1]) K.circ(sx * 32, -398 - i * 15, 6, '#D9D2C2', LW * 0.4);
  for (let i = 1; i < 6; i++) K.line(-14, -380 + i * 38, 14, -380 + i * 38, 2.5, '#C9B18A');   // perdeler
  // gövde (sekiz biçimi)
  ctx.beginPath();
  ctx.moveTo(0, -152);
  ctx.bezierCurveTo(52, -152, 66, -122, 58, -94); ctx.bezierCurveTo(52, -74, 50, -62, 66, -42);
  ctx.bezierCurveTo(96, -6, 90, 62, 52, 78); ctx.bezierCurveTo(26, 90, -26, 90, -52, 78);
  ctx.bezierCurveTo(-90, 62, -96, -6, -66, -42); ctx.bezierCurveTo(-50, -62, -52, -74, -58, -94);
  ctx.bezierCurveTo(-66, -122, -52, -152, 0, -152); ctx.closePath();
  K.fs('#D29A5A', LW * 1.1);
  ctx.save(); ctx.clip(); K.ell(14, 4, 80, 90, '#C0864A', 0); ctx.restore();
  K.circ(0, -58, 25, '#3A2516', LW * 0.6);
  ctx.beginPath(); ctx.arc(0, -58, 31, 0, TAU); ctx.lineWidth = 4; ctx.strokeStyle = '#8C5A2E'; ctx.stroke();
  K.rect(-30, 22, 60, 13, '#4E2F1B', LW * 0.5, 4);   // köprü
  for (let i = 0; i < 6; i++) { const xx = -10 + i * 4; K.line(xx, -380, xx, 28, 1.4, '#EEE8D8'); }
  if (kurdele) {   // hediye kurdelesi: gövdenin belinde kırmızı bant ve fiyonk
    K.rect(-70, -50, 140, 16, '#C23B34', LW * 0.5, 2);
    K.poly([[0, -42], [-44, -76], [-48, -16]], '#D9463E', LW * 0.6); K.poly([[0, -42], [44, -76], [48, -16]], '#D9463E', LW * 0.6);
    K.poly([[-4, -40], [-22, 20], [-8, 16]], '#C23B34', LW * 0.5); K.poly([[4, -40], [22, 20], [8, 16]], '#C23B34', LW * 0.5);
    K.circ(0, -42, 11, '#B12E2E', LW * 0.5);
  }
  ctx.restore();
}
// Gitar çantası (sırtta; drawChar'dan önce): sap sol omzun üstünden çıkar, gövde sağ kalçanın arkasında
function canta(K, p) {
  const sh = H.eklem(NE, p, 'shL'), pv = H.eklem(NE, p, 'pelvis'), s = p.s;
  const a = [sh[0] - 0.12 * s, sh[1] - 0.95 * s], b = [pv[0] + 0.32 * s, pv[1] + 0.2 * s];
  K.line(a[0], a[1], b[0], b[1], 0.34 * s + 8, INK); K.line(a[0], a[1], b[0], b[1], 0.34 * s, '#3A3F3C');
  K.ell(b[0], b[1], 0.42 * s, 0.5 * s, '#3A3F3C', LW, Math.atan2(b[1] - a[1], b[0] - a[0]) - Math.PI / 2);
  K.circ(a[0], a[1], 0.12 * s, '#3A3F3C', LW * 0.7);
}
function cantaKayis(K, p) {   // göğüsteki kayış (drawChar'dan sonra)
  const shL = H.eklem(NE, p, 'shL'), pv = H.eklem(NE, p, 'pelvis'), s = p.s;
  K.line(shL[0] + 0.04 * s, shL[1] + 0.02 * s, pv[0] + 0.22 * s, pv[1] - 0.06 * s, 0.07 * s + 6, INK);
  K.line(shL[0] + 0.04 * s, shL[1] + 0.02 * s, pv[0] + 0.22 * s, pv[1] - 0.06 * s, 0.07 * s, '#2A2E2C');
}
// Katlı banknot destesi (ders parası)
function para(K, [x, y], rot = 0) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  K.rect(-40, -24, 80, 48, '#B7CFA2', LW * 0.6, 4); K.rect(-34, -18, 80, 48, '#A9C79A', LW * 0.6, 4);
  K.circ(6, 6, 12, '#8FB07E', LW * 0.4); K.line(-26, -8, -8, -8, 3, '#7E9C6E');
  ctx.restore();
}
function cayBardak(K, [x, y], t, k = 1, buhar = true) {   // tabaksız ince belli çay bardağı (elde); (x, y) = dip
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.moveTo(-15, -58); ctx.quadraticCurveTo(-5, -35, -13, -5); ctx.lineTo(13, -5); ctx.quadraticCurveTo(5, -35, 15, -58); ctx.closePath();
  K.fs('rgba(240,246,244,0.9)', LW * 0.5);
  ctx.beginPath(); ctx.moveTo(-12, -46); ctx.quadraticCurveTo(-5, -33, -12, -7); ctx.lineTo(12, -7); ctx.quadraticCurveTo(5, -33, 12, -46); ctx.closePath();
  ctx.fillStyle = '#B5482A'; ctx.fill(); ctx.restore();
  if (buhar) H.buhar(K, x, y - 62 * k, t, { k: 0.7 * k, n: 2, periyot: 2.1, renk: '#FFFFFF' });
}

// ═══════════════════════════ Mekân: apartman dairesi (koridor + salon) ═══════════════════════════
const EV = 'b118_ev';
const ISIK_A = { ...M.ISIK.aksam, duvar: '#C9AE84', bant: '#9A7A55', trim: '#EFE3C9', zemin: '#9C7650', zeminCizgi: '#82613F', k: 0 };
const ISIK_G = { ...M.ISIK.gunduz, duvar: '#E2CFA6', bant: '#B39770', trim: '#F6EEDC', zemin: '#B8925E', zeminCizgi: '#9C7A4C', k: 0 };
const KAPI = { x: 120, y: 770, w: 250, h: 730 };
const SAAT = [1030, 800];
const KANEPE = { x0: 690, x1: 1350 };
const PEN = { x: 1470, y: 640, w: 320, h: 470 };
let OTURAK = 1270;   // build'de Ayşe'nin oturuş yüksekliğinden hesaplanır
function kapiCiz(K, acik, isik, katman) {   // Nehir'in odasının kapısı: 'arka' (kasa + oda içi) / 'kanat'
  const { x, y, w, h } = KAPI;
  if (katman === 'arka') {
    K.rect(x - 16, y - 16, w + 32, h + 16, isik.trim, LW);
    K.rect(x, y, w, h, '#E9C98A', LW * 0.5);
    K.rect(x + 20, y + 60, 90, 120, '#D2734E', LW * 0.4, 4);   // odadaki afiş (kenarı)
    K.rect(x, y + h - 120, w, 120, '#B98F62', 0);
    return;
  }
  const a = clamp01(acik) * 82 * Math.PI / 180, lw = w * Math.cos(a), sk = Math.sin(a), xf = x + lw;
  K.poly([[x, y], [xf, y - 26 * sk], [xf, y + h + 20 * sk], [x, y + h]], '#F2EBDD', LW);
  if (lw > 60) {
    const q = u => x + lw * u;
    K.poly([[q(0.16), y + 70], [q(0.84), y + 70 - 18 * sk], [q(0.84), y + 330 - 8 * sk], [q(0.16), y + 330]], '#E4DACA', LW * 0.6);
    K.poly([[q(0.16), y + 400], [q(0.84), y + 400 - 6 * sk], [q(0.84), y + 660 + 4 * sk], [q(0.16), y + 660]], '#E4DACA', LW * 0.6);
    // kapıdaki çıkartmalar: yıldız ve kalp (yazı yok)
    if (sk < 0.5) { K.circ(q(0.5), y + 150, 26, PAL.mustard, LW * 0.5); K.circ(q(0.38), y + 230, 16, '#D9603F', LW * 0.4); K.circ(q(0.62), y + 236, 12, '#2F7F7A', LW * 0.4); }
  }
  K.circ(x + lw * 0.86, y + h * 0.55 + 6 * sk, 15, PAL.mustard, LW * 0.6);
}
function kanepe(K, katman) {   // ön görünüşte kanepe: 'arka' (sırt + oturak) / 'on' (kolçaklar)
  const { x0, x1 } = KANEPE, y = OTURAK;
  if (katman === 'arka') {
    K.rect(x0 + 30, y - 210, x1 - x0 - 60, 230, '#B5482A', LW, 30);
    for (let i = 0; i < 3; i++) K.rect(x0 + 50 + i * ((x1 - x0 - 100) / 3), y - 190, (x1 - x0 - 100) / 3 - 10, 170, '#C2553A', LW * 0.6, 22);
    K.rect(x0 + 20, y - 8, x1 - x0 - 40, 70, '#A33E33', LW, 16);
    K.rect(x0 + 40, y + 60, x1 - x0 - 80, 1500 - y - 80, '#8E352C', LW, 8);
    K.rect(x0 + 50, 1480, 20, 20, '#4A3122', LW * 0.5); K.rect(x1 - 70, 1480, 20, 20, '#4A3122', LW * 0.5);
    K.circ(x0 + 150, y - 130, 34, PAL.mustard, LW * 0.6);   // minder
    return;
  }
  for (const [xa, xb] of [[x0 - 10, x0 + 60], [x1 - 60, x1 + 10]]) K.rect(xa, y - 90, xb - xa, 1490 - (y - 90), '#A33E33', LW, 18);
}
function sehpa(K, t) {   // kanepenin solunda yan sehpa + iki çay bardağı (buhar döngüsü); ellerden uzakta
  const x = 600, y = 1230;
  K.rect(x - 70, y, 140, 22, '#7A4E2C', LW, 8);
  K.rect(x - 56, y + 22, 16, 1500 - y - 22, '#6B4226', LW * 0.6); K.rect(x + 40, y + 22, 16, 1500 - y - 22, '#6B4226', LW * 0.6);
  K.rect(x - 52, y + 150, 104, 14, '#6B4226', LW * 0.5, 4);
  cayBardak(K, [x - 28, y], t, 1, true); cayBardak(K, [x + 30, y], t, 1, false);
}
function lamba(K, isik) {   // ayaklı lamba (akşam yanık, düz renkli ışık konisi)
  const x = 1410;
  K.line(x, 1490, x, 860, 10, INK); K.rect(x - 40, 1484, 80, 14, '#3A3330', LW * 0.6, 6);
  K.poly([[x - 62, 860], [x + 62, 860], [x + 42, 770], [x - 42, 770]], '#F1D9A0', LW * 0.8);
  if (isik.k === 0 && isik === ISIK_A) H.isikSeridi(K, [[x - 62, 864], [x + 62, 864], [x + 170, 1180], [x - 170, 1180]], { renk: '#F6E2B0', a: 0.28 });
}
function rafVeResim(K) {
  K.rect(520, 980, 220, 16, '#7A4E2C', LW * 0.6, 4);   // raf
  K.rect(540, 900, 46, 80, '#2F7F7A', LW * 0.5, 4); K.rect(592, 916, 40, 64, '#D9603F', LW * 0.5, 4); K.rect(638, 908, 36, 72, PAL.mustard, LW * 0.5, 4);
  K.poly([[690, 980], [730, 980], [724, 940], [696, 940]], '#C0603A', LW * 0.5);
  for (const [a, l] of [[-0.6, 60], [-0.1, 76], [0.45, 62]]) H.yaprak(K, 710, 944, l, -Math.PI / 2 + a, PAL.green, 0.6);
  K.rect(560, 690, 150, 170, '#6B4A2E', LW * 0.7, 4); K.rect(574, 704, 122, 142, '#E9DCC0', LW * 0.4, 2);   // aile fotoğrafı (sade)
  K.circ(612, 760, 18, '#B9A27E', 0); K.circ(660, 772, 14, '#B9A27E', 0); K.poly([[588, 846], [596, 790], [680, 790], [688, 846]], '#B9A27E', 0);
}
M.mekanEkle(EV, {
  gen: [-500, 2000], dongu: ['saniye kolu', 'çay buharı', 'pencerede martı / akşam ışıkları'],
  arka(K, t, { isik, durum }) {
    M.oda(K, { x0: -800, x1: 2300, isik, duvar: 'duz', zemin: 'ahsap' });
    kapiCiz(K, 0, isik, 'arka');
    rafVeResim(K);
    M.pencere(K, PEN.x, PEN.y, PEN.w, PEN.h, { isik: isik === ISIK_A ? M.ISIK.aksam : M.ISIK.gunduz, t, manzara: 'istanbul', marti: true });
    for (const sx of [0, 1]) K.rect(sx ? PEN.x + PEN.w - 30 : PEN.x - 26, PEN.y - 30, 56, PEN.h + 60, '#E8D9B6', LW * 0.6, 6);   // perde
    M.duvarSaati(K, SAAT[0], SAAT[1], 46, durum?.saat ?? 20 + t / 3600, t);
    lamba(K, isik);
    kanepe(K, 'arka');
    sehpa(K, t);
  },
});

// ═══════════════════════════ Kadraj ═══════════════════════════
function kadraj(pozlar, z, cx, ka = 600) {   // pozlar: [[key, p]…]; baş tepesi ekranda ka'da
  let top = 1e9;
  for (const [key, p] of pozlar) { const h = H.eklem(key, p, 'head'); top = Math.min(top, h[1] - 0.6 * p.s); }
  return [z, cx, Math.round(top + (960 - ka) / z)];
}
const ayakta = (key, x, o = {}) => H.kisi(key, { x, y: 1500, s: SC[key], ...POZ.dur, head: { tilt: 0, look: [0, 0] }, ...o });
// Oturan (yandan): oturak yüksekliği OTURAK'a eşitlenir; u: 0 ayakta → 1 oturmuş
function oturan(key, x, facing, u = 1, o = {}) {
  const p = H.otur(key, { x, y: 1500, s: SC[key], facing, lean: 4, kalca: lerp(4, 84, u), diz: lerp(6, 86, u), el: u > 0.6 });
  const dy = OTURAK - H.oturak(key, p).y;
  p.y += dy * u;
  if (u < 1) { const a0 = H.eklem(key, H.otur(key, { x, y: 1500, s: SC[key], facing, kalca: 4, diz: 6, el: false }), 'ankleR')[0], a1 = H.eklem(key, p, 'ankleR')[0]; p.x += (a0 - a1) * (1 - u); }
  return Object.assign(p, o, { head: { nod: 0, tilt: 0, look: [0, 0], ...(o.head || {}) } });
}

// Yerler (dünya x)
const X = { nehirKapi: 300, kapiIci: 245, ayseKor: 640, ayseKor2: 520, ayseOtur: 1100, nehirOtur: 760, gAyse: 740, gNehir: 1000 };

// Gitar tıngırtı anları (b118_gitar.mjs ile aynı listeler): Ayşe'nin başı bunlara eşlik eder
const VUR1 = [0, 0.66, 1.42, 2.55, 3.2, 4.3, 4.95, 5.6], SUS1 = 3.2;
const VUR2 = [0, 0.34, 0.68, 1.02, 1.36, 1.95, 2.9, 3.9, 4.55, 5.5, 6.3, 7.2], SUS2 = 1.95;

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  {   // kanepe yüksekliği: Ayşe'nin doğal oturuşu
    const p = H.otur(AY, { x: 0, y: 1500, s: SC[AY], facing: -1, lean: 4 }); OTURAK = Math.round(H.oturak(AY, p).y);
  }
  const tm = {
    cd, cd0, sayac: cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05, cevap: T('d3>') + 0.15,
    e1: T('e1'), kizim: T('e1:1'), sekiz: T('e1:3'), e1s: T('e1>'),
    h1: T('h1'), tam: T('h1:5'), h1s: T('h1>'),
    h2: T('h2'), ayse2: T('h2:3'), h2s: T('h2>'),
    h3: T('h3'), parasi: T('h3:3'), h3s: T('h3>'),
    h4: T('h4'), kapinin: T('h4:2'), acemi: T('h4:6'), h4s: T('h4>'),
    h5: T('h5'), dolunca: T('h5:1'), oturdu: T('h5:5'), h5s: T('h5>'),
    h6: T('h6'), elini: T('h6:2'), sevdi: T('h6:6'), h6s: T('h6>'),
    a1: T('a1'), telefon: T('a1:2'), a1s: T('a1>'),
    h7: T('h7'), h7s: T('h7>'),
  };
  tm.b1 = tm.e1s + 0.55; tm.b2 = tm.h4 - 0.95;       // gitar bölümlerinin başı (b118_gitar.mjs)
  tm.gir = tm.e1s - 0.02; tm.kapan = tm.gir + 0.32;  // Nehir odaya girer, kapı kapanır
  tm.salonKes = tm.tam - 0.1; tm.gecmisKes = tm.h2 - 0.3; tm.paraKes = tm.h3 - 0.3; tm.aksamKes = tm.h4 - 1.0;
  tm.saatKes = tm.h5 - 0.35; tm.hit = tm.dolunca; tm.kanepeKes = tm.dolunca + 0.25; tm.elKes = tm.h6 - 0.3;
  tm.ver = tm.ayse2 - 0.55;                  // hediye gitar elden ele
  tm.paraVer = tm.parasi - 0.35;             // ders parası elden ele
  tm.yur0 = tm.kanepeKes + 0.2; tm.yur1 = tm.oturdu - 0.12; tm.otur1 = tm.yur1 + 0.42;
  tm.tut = tm.elini - 0.2;                   // Ayşe kızının elini avucuna alır
  tm.sev = tm.elini + 0.75;                  // okşamaya başlar

  // pozlar (kadraj için)
  const nK = ayakta(NE, X.nehirKapi), aK = ayakta(AY, X.ayseKor), aO = oturan(AY, X.ayseOtur, -1), nO = oturan(NE, X.nehirOtur, 1);
  const K0 = {
    kor: kadraj([[NE, nK], [AY, aK]], 1.3, 470),
    kor2: kadraj([[AY, aK]], 1.42, 520),
    salon: kadraj([[AY, aO]], 1.3, 1010, 640),
    gecmis: kadraj([[AY, ayakta(AY, X.gAyse)], [NE, ayakta(NE, X.gNehir)]], 1.28, 870, 675),
    para: kadraj([[AY, ayakta(AY, X.gAyse)], [NE, ayakta(NE, X.gNehir)]], 1.42, 880),
    aksam: kadraj([[AY, ayakta(AY, X.ayseKor2)]], 1.3, 380, 680),
    genis: [0.98, 700, 1080],
    el: kadraj([[AY, aO], [NE, nO]], 1.3, 930, 640),
    buldum: kadraj([[AY, aO]], 1.45, 1060),
  };
  tm.K0 = K0;
  const it = (k, f = 1.025, dx = 0, dy = 0) => [k[0] * f, k[1] + dx, k[2] + dy];
  const film = H.sahneler([
    { id: 'kor', t0: 0, cam: [[0, ...K0.kor], [tm.kapan + 0.3, ...K0.kor], [tm.salonKes - 0.1, ...it(K0.kor, 1.06, 60, 8)]] },
    { id: 'salon', t0: tm.salonKes, cam: [[0, ...K0.salon], [tm.gecmisKes - 0.1, ...it(K0.salon, 1.04, -30)]] },
    { id: 'gecmis', t0: tm.gecmisKes, geri: true, cam: [[0, ...it(K0.gecmis, 1, 40)], [tm.paraKes - 0.1, ...it(K0.gecmis, 1.04, -20)]] },
    { id: 'para', t0: tm.paraKes, geri: true, cam: [[0, ...K0.para], [tm.aksamKes - 0.1, ...it(K0.para, 1.03, 30)]] },
    { id: 'aksam', t0: tm.aksamKes, cam: [[0, ...K0.aksam], [tm.saatKes - 0.1, ...it(K0.aksam, 1.07, -40, 10)]] },
    { id: 'saat', t0: tm.saatKes, dunya: 'saat', kisa: true, cam: [[0, 1, 4540, 960], [tm.kanepeKes - 0.05, 1.04, 4540, 960]] },
    { id: 'kanepe', t0: tm.kanepeKes, cam: [[0, ...K0.genis], [tm.elKes - 0.1, ...it(K0.genis, 1.04, 50, 10)]] },
    { id: 'el', t0: tm.elKes, cam: [[0, ...K0.el], [tm.a1 - 0.1, ...it(K0.el, 1.03)], [tm.sayac, ...it(K0.el, 1.06, 0, 10)]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...K0.buldum]] },
    { id: 'cevap', t0: tm.cevap, cam: [[0, ...K0.el], [tm.end - 0.2, ...it(K0.el, 1.03)]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef|sert kesme sayısı|zoom/.test(w)) console.error('sahne uyarısı: ' + w);
  const KIM = { e1: AY, a1: AY };
  const tlS = { ...tl, lines: tl.lines.map(l => KIM[l.id] ? { ...l, who: KIM[l.id] } : l) };
  return { tm, film, tlS, tlA: { ...tl, lines: [] }, tlD: tlS };
}

// ═══════════════════════════ draw ═══════════════════════════
const YA0 = 1240;
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.008,
  kamera(cam, t, B) {
    const { tm } = S, id = B.sc.id;
    if (id === 'el' && t >= tm.sayac) {   // sayaç: iki yüze doğrusal itme (eller kadrajın altında kalır)
      const k = tm.K0.el, u = clamp01((t - tm.sayac) / (tm.buldum - 0.05 - tm.sayac));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(k[0] * 1.06), Math.log(1.45), u)), cx: k[1], cy: lerp(k[2] + 10, k[2] - 6, u) });
    }
    if (id === 'aksam') {   // Ayşe kapıya doğru eğilirken kamera da kapıya kayar (doğrusal)
      const k = tm.K0.aksam, u = clamp01((t - tm.aksamKes) / (tm.saatKes - tm.aksamKes));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(k[0]), Math.log(k[0] * 1.07), u)), cx: lerp(k[1], k[1] - 40, u), cy: lerp(k[2], k[2] + 22, u) });
    }
  },
  dunya(K, t, B) {
    if (B.sc.dunya === 'saat') saatInsert(K, t, S);
    else evSahne(K, t, S, B);
  },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (YA0 - 185 - 960) / B.cam.zoom]; }
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    if (id === 'gecmis') H.zamanHapi(K, t, tm.gecmisKes + 0.2, tm.gecmisKes + 1.75, 'ALTI AY ÖNCE', { x: 400, y: 545, saat: 14.3 });
    sayac(K, t, tm.cd, { dur: ep.cdSure || 10 });
    const cap = S.tlS.lines.find(l => t >= l.t0 - 0.05 && t < l.t1 + 0.6);
    const anlatici = !cap || cap.who === 'hikmet';
    if (t < tm.end && !(t >= tm.sayac + 0.05 && t < tm.buldum - 0.05)) H.altyazi(K, S.tlS, t, B.cam, kb, { y: YA0, split: { h1: 5, h4: 4, d4: 5 }, kuyruksuz: anlatici || id === 'saat' });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

// "SEN DE DÜŞÜN!" sayacı (104/114/115 ile aynı yerleşim)
function sayac(K, t, t1, { dur = 10 } = {}) {
  const t0 = t1 - dur;
  if (t < t0 - 0.05 || t >= t1) return;
  const { ctx } = K, inU = H.spring(t - (t0 - 0.05), H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, t1 - 0.3, 0.3));
  const left = Math.max(0, t1 - t), n = Math.min(dur, Math.ceil(left - 1e-6)), since = 1 - (left % 1 || 1);
  const pulse = 1 + 0.16 * (1 - ease.enter(clamp01(since / 0.35)));
  const hot = n <= 3, x = 190, y = 1330, r = 68;
  ctx.save(); ctx.translate(x, y); ctx.scale(inU * out, inU * out);
  K.circ(8, 10, r, INK, 0); K.circ(0, 0, r, PAL.paper, LW);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r - 11, -Math.PI / 2, -Math.PI / 2 + TAU * (left / dur)); ctx.closePath();
  ctx.fillStyle = hot ? PAL.coral : PAL.mustard; ctx.fill();
  K.circ(0, 0, r * 0.66, PAL.paper, LW * 0.8);
  ctx.save(); ctx.scale(pulse, pulse); K.text(String(Math.max(n, 0)), 0, 21, 58, hot ? PAL.red : INK, 900); ctx.restore();
  ctx.restore();
  ctx.save(); ctx.translate(600, 1330); ctx.scale(inU * out, inU * out);
  ctx.font = '900 50px Rubik'; const bw = ctx.measureText('SEN DE DÜŞÜN!').width + 60;
  K.rect(-bw / 2 + 8, -38 + 10, bw, 76, INK, 0, 38); K.rect(-bw / 2, -38, bw, 76, PAL.mustard, LW, 38);
  K.text('SEN DE DÜŞÜN!', 0, 18, 50, INK, 900);
  ctx.restore();
}

const bak = (k, p, q) => { const h = H.eklem(k, p, 'head'); return [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / 420))]; };
// tıngırtıya eşlik: her vuruşta 0,3 sn'lik küçük baş eğilmesi (motivasyonlu; boşta sallanma değil)
function esli(t, t0, list, son) {
  let v = 0; for (const o of list) { const a = t0 + o; if (a < son) v = Math.max(v, Math.sin(Math.PI * seg(t, a, 0.3))); } return v;
}

// ═══════════════════════════ Ev ═══════════════════════════
function evSahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tlD = S.tlD;
  const gecmis = id === 'gecmis' || id === 'para', isik = gecmis ? ISIK_G : ISIK_A;
  // duvar saati: salonda bir saatlik pratik hızla akar, geçmişe girerken 0,4 sn geri sarar; akşam 2'de 20:58 → 21:00
  let saat = 20.02 + t / 3600;
  if (id === 'salon') { const u = H.atlama(t, tm.salonKes + 0.3, 1.5), g = H.geriDonus(t, tm.gecmisKes); saat = H.saatSar(20.02, 20.92, u) - 1.4 * g.sar; }
  if (gecmis) saat = 14.3 + t / 3600;
  if (id === 'aksam') saat = 20.9 + (t - tm.aksamKes) / 600;
  if (id === 'kanepe' || id === 'el' || id === 'cevap' || id === 'buldum') saat = 21.0 + (t - tm.hit) / 3600;
  M.mekanCiz(K, EV, 'arka', t, { isik, durum: { saat } });

  if (id === 'kor') return korSahne(K, t, S, B, isik);
  if (id === 'aksam') return aksamSahne(K, t, S, B, isik);
  if (gecmis) return gecmisSahne(K, t, S, B, isik);
  return salonSahne(K, t, S, B, isik);
}

// ——— Koridor, akşam: Nehir gitarıyla odasına girer, kapı kapanır; Ayşe çayıyla dinler ———
function korSahne(K, t, S, B, isik) {
  const { tm } = S, { heads } = B, tlD = S.tlD;
  const kapiAcik = 1 - ease.state(seg(t, tm.kapan - 0.04, 0.34));
  // Ayşe
  const ap = ayakta(AY, X.ayseKor, { expr: IF.sevgi });
  const aO = { heads }, CAY = [X.ayseKor + 78, 1228];
  const yud = pIn(t, tm.h1 + 1.5, tm.h1 + 2.4, 0.35, 0.35);   // bir yudum (bardak çeneye kadar değil, göğüs hizasında kalkar)
  const cay = [CAY[0] - 10 * yud, CAY[1] - 70 * yud];
  aO.R = [cay, 1, 'A'];
  // Nehir
  const yurU = seg(t, tm.gir, 0.36);
  let np, nO = { heads }, g = null;
  if (t < tm.gir) {
    np = ayakta(NE, X.nehirKapi, { expr: IF.nese });
    // annesinin "Hadi kızım"ına gitarı kaldırarak karşılık verir, "saat sekiz"de başını sallar (ağzı kapalı)
    const kalk = ease.enter(seg(t, tm.kizim, 0.4)) * (1 - ease.state(seg(t, tm.gir - 0.3, 0.3)));
    const el = [X.nehirKapi + 92, 1500 - 2 - (GIT.alt - GIT.sap) * GIT.k - 26 * kalk];
    nO.R = [el, 1, 'B']; g = { p: el, rot: 0.04 - 0.05 * kalk };
    np.head.look = t < 0.3 ? [0.3, 0] : bak(NE, np, H.eklem(AY, ap, 'head'));
    H.onayla(np, t, tm.sekiz + 0.05, 1, 0.36);
    ap.head.look = bak(AY, ap, H.eklem(NE, np, 'head'));
  } else {
    np = H.yuru(NE, t, { t0: tm.gir, x0: X.nehirKapi, x1: X.kapiIci, t1: tm.gir + 0.36, s: SC[NE] });
    np.expr = IF.nese; np.head = { ...(np.head || {}), nod: 0, tilt: 0, look: [0, 0] };
    const sh = H.eklem(NE, np, 'shR'), el = [sh[0] - 30, 1500 - 26 - (GIT.alt - GIT.sap) * GIT.k];
    nO.R = [el, 1, 'A']; g = { p: el, rot: -0.05 };
    ap.head.look = bak(AY, ap, [KAPI.x + KAPI.w / 2, 1000]);
    ap.expr = t < tm.h1 ? IF.sevgi : IF.ayik;
    const e = esli(t, tm.b1, VUR1, tm.salonKes);
    ap.head.tilt = -5 * e;
  }
  const nVar = t < tm.kapan + 0.4;
  if (nVar) {
    const nc = oyna(K, t, tlD, NE, np, nO); sacBandi(K, np);
    gitar(K, g.p, g.rot); nc.tut('R');
  }
  kapiCiz(K, kapiAcik, isik, 'kanat');
  topuz(K, ap);
  const ac = oyna(K, t, tlD, AY, ap, aO);
  cayBardak(K, [ac.handR[0] + 2, ac.handR[1] + 44], t, 1.5, false); ac.tut('R');
}

// ——— Koridor, bir akşam: Ayşe kapının önünde çayıyla durur, kapıya eğilir, dinler ———
function aksamSahne(K, t, S, B, isik) {
  const { tm } = S, { heads } = B, tlD = S.tlD;
  kapiCiz(K, 0, isik, 'kanat');
  const egil = W(t, tm.kapinin - 0.2, 0.5);
  const ap = ayakta(AY, X.ayseKor2, { expr: IF.ayik });
  ap.lean = -7 * egil;
  ap.head.look = [lerp(-0.2, -0.55, egil), 0.05];
  const e = esli(t, tm.b2, VUR2, tm.saatKes);
  ap.head.tilt = -4 - 6 * egil - 4 * e;
  const sus = pIn(t, tm.b2 + SUS2 + 0.02, tm.b2 + SUS2 + 0.55, 0.12, 0.3);   // vızıltılı akorda yüzünü buruşturur, sonra güler
  ap.expr = sus > 0.1 ? ifKar(IF.ayik, { brow: 0.1, browTilt: 0.3, eye: 0.6, pupil: 1, curve: 0.1, open: 0, w: 0.9 }, sus) : t > tm.acemi ? IF.tebessum : IF.ayik;
  const aO = { heads };
  const yud = pIn(t, tm.h4s - 0.2, tm.h4s + 0.6, 0.35, 0.35);
  aO.R = [[X.ayseKor2 + 78 - 10 * yud, 1228 - 70 * yud], 1, 'A'];
  topuz(K, ap);
  const ac = oyna(K, t, tlD, AY, ap, aO);
  cayBardak(K, [ac.handR[0] + 2, ac.handR[1] + 44], t, 1.5, false); ac.tut('R');
}

// ——— Altı ay önce, gündüz: hediye gitar (h2) ve ders parası (h3) ———
function gecmisSahne(K, t, S, B, isik) {
  const { tm } = S, { heads } = B, tlD = S.tlD, id = B.sc.id;
  const ap = ayakta(AY, X.gAyse, { expr: IF.sevgi }), np = ayakta(NE, X.gNehir, { expr: IF.merak });
  const aO = { heads }, nO = { heads };
  if (id === 'gecmis') {
    // Ayşe kurdeleli gitarı iki eliyle (yatay) tutar, kızına uzatır; Nehir iki eliyle alır, göğsüne bastırır
    const A = [X.gAyse + 110, 1262], Bn = [X.gNehir - 70, 1250];
    const v = H.elVer(t, tm.ver, A, Bn, { uzat: 0.4, ortak: 0.22, cek: 0.42, kaldir: 30 });
    const sar = W(t, v.tS + 0.15, 0.4), gp = kar(v.p, [X.gNehir - 30, 1236], sar);
    const rot = -Math.PI / 2 + 0.12;   // gövde sağda, sap solda (yatay)
    const gpSap = gp, gpGov = [gp[0] + (GIT.sap * -1 - 30) * GIT.k * 1, gp[1] + 6];   // gövdenin ortası: sapın sağında
    if (t < v.tB) {
      aO.L = [[gpSap[0] + 8, gpSap[1] + 4], 1, 'A']; aO.R = [[gpGov[0] - 30, gpGov[1] + 30], 1, 'A'];
      nO.L = [[gpSap[0] + 60, gpSap[1] + 6], v.alW, 'A']; nO.R = [[gpGov[0] + 20, gpGov[1] + 28], v.alW, 'A'];
    } else {
      nO.L = [[gpSap[0] + 60, gpSap[1] + 6], 1, 'A']; nO.R = [[gpGov[0] + 20, gpGov[1] + 28], 1, 'A'];
      aO.L = [kar([gpSap[0] + 8, gpSap[1] + 4], H.elYeri(AY, ap, 'L', 'asagi'), W(t, v.tB, 0.4)), 1, 'A'];
      aO.R = [kar([gpGov[0] - 30, gpGov[1] + 30], H.elYeri(AY, ap, 'R', 'asagi'), W(t, v.tB, 0.4)), 1, 'A'];
    }
    np.expr = t < tm.ver + 0.3 ? IF.merak : t < v.tB ? IF.sasir : IF.nese;
    np.head.look = t < v.tB ? bak(NE, np, gp) : bak(NE, np, H.eklem(AY, ap, 'head'));
    ap.head.look = t < v.tB ? bak(AY, ap, gp) : bak(AY, ap, H.eklem(NE, np, 'head'));
    if (t > v.tB + 0.6) { np.head.tilt = -6 * W(t, v.tB + 0.6, 0.4); }
    topuz(K, ap);
    const ac = oyna(K, t, tlD, AY, ap, aO);
    const nc = oyna(K, t, tlD, NE, np, nO); sacBandi(K, np);
    gitar(K, gp, rot, GIT.k, { kurdele: true });
    if (t < v.tB) { ac.tut('L'); ac.tut('R'); }
    if (v.alW > 0.85) { nc.tut('L'); nc.tut('R'); }
    return;
  }
  // ders parası: Nehir sırtında gitar çantası; Ayşe katlı parayı uzatır, Nehir alır, cebine koyar gibi indirir
  const A = [X.gAyse + 96, 1180], Bn = [X.gNehir - 80, 1176];
  const v = H.elVer(t, tm.paraVer, A, Bn, { uzat: 0.32, ortak: 0.2, cek: 0.4, kaldir: 20 });
  const in_ = W(t, v.tS + 0.35, 0.4), pp = kar(v.p, [X.gNehir + 50, 1300], in_);
  aO.R = t < v.tB ? [[v.p[0] + 4, v.p[1] + 8], 1, 'A'] : [kar([v.p[0] + 4, v.p[1] + 8], H.elYeri(AY, ap, 'R', 'asagi'), W(t, v.tB, 0.4)), 1, 'A'];
  const nW = t < v.tB ? v.alW : 1;
  nO.L = [[pp[0] + 4, pp[1] + 6], nW, 'A'];
  ap.expr = IF.tebessum; np.expr = t < v.tB ? IF.merak : IF.nese;
  ap.head.look = bak(AY, ap, t < v.tB ? pp : H.eklem(NE, np, 'head'));
  np.head.look = bak(NE, np, t < v.tB + 0.3 ? pp : H.eklem(AY, ap, 'head'));
  if (t > v.tB + 0.5) H.onayla(np, t, v.tB + 0.55, 1, 0.36);
  canta(K, np);
  topuz(K, ap);
  const ac = oyna(K, t, tlD, AY, ap, aO);
  const nc = oyna(K, t, tlD, NE, np, nO); sacBandi(K, np); cantaKayis(K, np);
  if (in_ < 0.98) { para(K, pp, -0.1); if (t < v.tB) ac.tut('R'); if (nW > 0.85) nc.tut('L'); }
}

// ——— Salon: (h1) Ayşe kanepede çayıyla dinler; (h5) Nehir odadan çıkıp yanına oturur; (h6, a1) el ———
function salonSahne(K, t, S, B, isik) {
  const { tm } = S, { heads } = B, tlD = S.tlD, id = B.sc.id;
  if (id === 'salon') {
    const ap = oturan(AY, X.ayseOtur, -1, 1, { expr: IF.ayik });
    const e = esli(t, tm.b1, VUR1, tm.gecmisKes);
    ap.head.look = [0.5, -0.05]; ap.head.tilt = 3 + 4 * e;
    const aO = { heads }, CAY = H.eklem(AY, ap, 'kneeR');
    const yud = pIn(t, tm.salonKes + 0.9, tm.salonKes + 1.7, 0.35, 0.35);
    aO.R = [[CAY[0] - 40, CAY[1] - 40 - 60 * yud], 1, 'A'];
    topuz(K, ap);
    const ac = oyna(K, t, tlD, AY, ap, aO);
    cayBardak(K, [ac.handR[0] - 2, ac.handR[1] + 44], t, 1.5, false); ac.tut('R');
    kanepe(K, 'on');
    return;
  }
  // kanepe / el / buldum / cevap
  const kanepeS = id === 'kanepe';
  const ap = oturan(AY, X.ayseOtur, -1, 1, { expr: IF.tebessum });
  let np;
  if (kanepeS && t < tm.yur1) {
    const kapi = ease.state(seg(t, tm.kanepeKes + 0.02, 0.3));
    kapiCiz(K, kapi, isik, 'kanat');
    np = t < tm.yur0 ? ayakta(NE, X.kapiIci, { expr: IF.nese }) : H.yuru(NE, t, { t0: tm.yur0, x0: X.kapiIci, x1: X.nehirOtur, t1: tm.yur1, s: SC[NE] });
    np.expr = IF.nese; np.head = { ...(np.head || {}), nod: 0, tilt: 0, look: [0.3, 0] };
  } else {
    if (kanepeS) kapiCiz(K, 1, isik, 'kanat');
    const u = kanepeS ? ease.state(seg(t, tm.yur1, tm.otur1 - tm.yur1)) : 1;
    np = oturan(NE, X.nehirOtur, 1, u, { expr: IF.nese });
  }
  const aO = { heads }, nO = { heads };
  const aH = () => H.eklem(AY, ap, 'head'), nH = () => H.eklem(NE, np, 'head');
  ap.head.look = bak(AY, ap, nH()); np.head.look = bak(NE, np, aH());
  // el tutma: Nehir'in yakın eli dizinin önünde; Ayşe yakın eliyle avucuna alır, uzak eliyle elin üstünü sever
  const elOrta = () => { const k1 = H.eklem(NE, np, 'kneeR'), k2 = H.eklem(AY, ap, 'kneeR'); return [(k1[0] + k2[0]) / 2 - 6, Math.min(k1[1], k2[1]) - 34]; };
  const elVar = id !== 'kanepe';
  if (elVar) {
    // (10 Ara) ipucu göze sokulmasın: el tutma yalnız h6 boyunca; sorudan hemen önce bırakılır, sayaçta eller ayrı
    const birak = id === 'el' ? W(t, tm.a1 - 0.5, 0.42) : 1;
    const P = elOrta(), tutW = (id === 'el' ? W(t, tm.tut, 0.34) : 1) * (1 - birak);
    const kalk = (id === 'el' ? W(t, tm.tut + 0.3, 0.4) : 1) * (1 - birak);
    const NP = [P[0], P[1] + 18 - 22 * kalk];
    const nkDiz = H.eklem(NE, np, 'kneeR');
    nO.R = [kar([nkDiz[0] - 10, nkDiz[1] - 18], NP, kalk), 1, 'A'];
    aO.R = [[NP[0] + 10, NP[1] + 16], tutW, 'A'];
    const sevW = id === 'el' ? W(t, tm.sev, 0.3) * (1 - W(t, tm.a1 + 0.2, 0.4) * 0.6) : 0.4;
    const okse = 14 * Math.sin(TAU * Math.max(0, t - tm.sev) / 1.1) * sevW;
    aO.L = [[NP[0] + 4 + okse, NP[1] - 14], tutW * kalk, 'B'];
  }
  // ifadeler ve bakış
  if (id === 'el') {
    const h6 = t >= tm.tut && t < tm.a1 - 0.15;
    if (h6) { ap.expr = IF.sevgi; ap.head.look = [-0.35, 0.5]; ap.head.tilt = 5; np.expr = IF.tebessum; }
    if (t >= tm.a1 - 0.15) {   // soru: başını kaldırır, gülümser
      ap.expr = IF.ince; ap.head.look = bak(AY, ap, nH()); ap.head.tilt = -3;
      const s = W(t, tm.telefon + 0.1, 0.25);
      np.expr = ifKar(IF.tebessum, IF.sasir, s); np.lean = 4 - 5 * s;
    }
    if (t >= tm.h7) {   // anlatıcı soruyor: Nehir kapıya bakar, sonra annesine mahcup döner
      np.expr = IF.sasir;
      np.head.look = t < tm.h7 + 1.2 ? [-0.75, -0.05] : bak(NE, np, aH());
      if (t >= tm.h7 + 1.2) np.expr = IF.mahcup;
    }
    if (t >= tm.sayac) {
      const c = t - tm.sayac;
      np.expr = c < 2.6 ? IF.mahcup : c < 5.4 ? IF.dusun : IF.mahcup;
      np.head.look = c < 1.0 ? bak(NE, np, aH()) : c < 2.6 ? [-0.7, -0.08] : c < 5.4 ? [0.1, -0.3] : bak(NE, np, aH());
      np.head.tilt = c > 5.4 ? -5 * W(t, tm.sayac + 5.4, 0.4) : 0;
      // mahcup gülümser, başını annesinin omzuna yaslar (sıcak kapanış; eller birlikte kalır)
      const yas = W(t, tm.sayac + 5.6, 0.7);
      if (yas > 0) { np.x += 26 * yas; np.lean = 4 + 13 * yas; np.head.tilt = lerp(np.head.tilt, 9, yas); np.expr = ifKar(IF.mahcup, IF.sevgi, yas); np.head.look = [0.3, 0.1]; }
      ap.expr = c < 4 ? IF.ince : c < 7.2 ? IF.sevgi : IF.gulus;
      ap.head.tilt = -3 - 7 * W(t, tm.sayac + 3.4, 0.4);
      // Nehir başını yana eğip dudak büker (ne bileyim); Ayşe yavaşça başını sallar (biliyorum)
      const bk = pIn(t, tm.sayac + 2.0, tm.sayac + 3.3, 0.3, 0.3);
      if (bk > 0) { np.head.tilt = (np.head.tilt || 0) - 10 * bk; np.lean = (np.lean ?? 4) - 5 * bk; }
      if (c > 4.0 && c < 5.0) H.onayla(ap, t, tm.sayac + 4.1, 2, 0.42);
      ap.head.look = bak(AY, ap, nH());
    }
  }
  if (id === 'buldum') { ap.expr = IF.gulus; ap.head.look = [-0.2, -0.1]; np.expr = IF.mahcup; }
  if (id === 'cevap') { ap.expr = IF.tebessum; np.expr = IF.mahcup; }
  ap.y -= id === 'buldum' ? H.buldumHop(t, tm.buldum, 30) : 0;
  // çizim: Nehir → Ayşe (Ayşe'nin elleri Nehir'in elinin üstünde)
  const nc = oyna(K, t, tlD, NE, np, nO); sacBandi(K, np);
  topuz(K, ap);
  const ac = oyna(K, t, tlD, AY, ap, aO);
  if (elVar) { ac.tut('R'); if (aO.L[1] > 0.5) ac.tut('L'); }
  kanepe(K, 'on');
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, aH(), { son: tm.proof, k: ap.s / 245 });
  void nc;
}

// ═══════════════════════════ Insert: duvar saati 21.00'e varır ═══════════════════════════
const SOX = 4000;
function saatInsert(K, t, S) {
  const { tm } = S, { ctx } = K;
  ctx.save(); ctx.translate(SOX, 0);
  K.rect(-200, -200, 1480, 2400, ISIK_A.duvar, 0, 0);
  K.rect(-200, 1360, 1480, 900, ISIK_A.bant, 0, 0); K.line(-200, 1360, 1280, 1360, 8, '#86684A');
  // saat: dakika kolu 59'dan tam 12'ye (dolunca)
  // dakika kolu 55'ten doğrusal ilerler, son dakikayı tek tıkla atlar: 21.00 (gitar o an susar)
  const dk = t < tm.hit - 0.08 ? lerp(55.2, 59, clamp01((t - tm.saatKes) / (tm.hit - 0.08 - tm.saatKes))) : 59 + ease.state(seg(t, tm.hit - 0.08, 0.08)), saat = 20 + dk / 60;
  K.rect(-200, 1230, 1480, 300, '#B5482A', LW, 30);   // kanepenin sırtı (saatin altında)
  for (let i = 0; i < 3; i++) K.rect(-120 + i * 460, 1262, 420, 240, '#C2553A', LW * 0.6, 26);
  K.rect(-60, 360, 230, 270, '#6B4A2E', LW * 0.7, 4); K.rect(-36, 384, 182, 222, '#E9DCC0', LW * 0.4, 2);   // aile fotoğrafı (kenarda)
  M.duvarSaati(K, 540, 900, 250, saat, t);
  ctx.restore();
}
