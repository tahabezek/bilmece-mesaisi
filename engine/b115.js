// Bölüm 115 · OKUYAMAYAN NİNE (v4 "hikâye" dili, hikâye bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_115_v5.md).
// Logline: 1994. Defne'nin babaannesi Zeliha Nine okuma yazma bilmez; askerdeki oğlu Yusuf'un mektuplarını komşu kızı Gül
// okur. Nine her mektubu öper, zarfını yastığının altında saklar. Mart'ta aynı kışladan yine bir zarf gelir; nine zarfı eline
// alır almaz ağlar. Gül okur: "Anneciğim, merak etme, çok iyiyim, ellerinden öperim." Nine yine de haklıydı.
// Çerçeve: bugünkü Defne, ofiste Hikmet Bey'e babaannesinin kurdeleli zarf destesini anlatır; olay geri dönüşte oynanır
// (anlatıcı balonu kuyruksuz, geçmişte kimsenin ağzı anlatıcıyla oynamaz). Mektubu da anlatıcı aktarır ("Gül okudu: …"):
// Gül çocuk, seslendirilmez (YAYIN_KURALLARI §4); ekranda okur, ağzı kapalı.
// GÖSTERME: hiçbir zarfın ön yüzü (adres, yazı) hiçbir karede görünmez: zarflar hep arka yüzü (kapak) izleyiciye dönük çizilir;
// hepsi aynı renk, aynı ölçü, pulsuz ve damgasız. Yeni zarf ile eski zarflar aynı planda yan yana yok (yastık insertinde yalnız
// eski zarf, Mart planlarında yastık kalkmaz). Mektup kâğıdı da arka yüzüyle görünür.
// Yan karakterler (nine, Gül) cast.js'e dokunulmadan bu dosyada türetilir. Her kare t'nin saf fonksiyonudur; Math.random yok;
// anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Yan karakterler (kadroya eklenmez) ═══════════════════════════
const NI = 'b115_nine', GU = 'b115_gul';
if (!H.CARDS[NI]) {
  const d = H.CARDS.defne;
  // Karakter kartı (dondurulmuş) · Zeliha Nine: yetmişlerinde köylü kadın. Baş = 1 U, boy ≈ 2,7 U (kısa, tıknaz).
  // Palet: beyaz yazma #F4EFE3 + mercan/hardal oya, bordo örgü hırka #7C3B33, koyu yeşil entari ve şalvar #4F5B44, ten #DDA684.
  // Siluet: yazmalı yuvarlak baş + geniş şalvar. Çizgi kalınlığı kadronunki (0,05).
  H.CARDS[NI] = {
    ...d, key: NI, name: 'Zeliha Nine', role: "Defne'nin babaannesi (yan karakter)", seed: 1151,
    head: { w: 0.96, h: 1.0, ear: 0.12 }, neck: 0.03,
    torso: { ...d.torso, len: 0.74, shoulder: 0.62, hip: 0.74, depth: 0.5, belly: 0.14, color: '#7C3B33', shade: '#64302A' },
    arm: { ...d.arm, w: 0.17, color: '#7C3B33', shade: '#64302A' },
    leg: { ...d.leg, upper: 0.36, lower: 0.34, w: 0.25, color: '#4F5B44', shade: '#404A37' },
    shoe: { ...d.shoe, color: '#2E2622' },
    skin: '#DDA684', skinShade: '#C48D6B', hair: '#CFC7BA',
    eyes: { ...d.eyes, w: 0.18, h: 0.2, lid: 0.26 },
    features: ['cardigan', 'skirt'], stance: { knee: 5 },
  };
  // Gül: komşu kızı, 15 yaşında. Baş = 1 U, boy ≈ 2,85 U. Palet: okul önlüğü #2F3440 + beyaz yaka, siyah saç #2A1E1A iki örgü
  // (kırmızı lastik), ten #E3B08A, küçük yuvarlak gözler. Siluet: ince + iki örgü + beyaz yaka (Defne'den ayrışır).
  H.CARDS[GU] = {
    ...d, key: GU, name: 'Gül', role: 'komşu kızı (yan karakter)', seed: 1153,
    head: { w: 0.9, h: 1.0, ear: 0.11 }, neck: 0.06,
    torso: { ...d.torso, len: 0.74, shoulder: 0.54, hip: 0.56, depth: 0.38, belly: 0, color: '#2F3440', shade: '#24282F' },
    arm: { ...d.arm, upper: 0.36, lower: 0.34, w: 0.15, color: '#2F3440', shade: '#24282F' },
    leg: { ...d.leg, upper: 0.38, lower: 0.36, w: 0.16, color: '#2F3440', shade: '#24282F' },
    shoe: { ...d.shoe, color: '#2A1E17' },
    skin: '#E3B08A', skinShade: '#C99670', hair: '#2A1E1A',
    eyes: { gap: 0.38, w: 0.19, h: 0.21, y: 0.05 },
    features: ['hairMessy', 'skirt'],
  };
}
const SC = { hikmet: 250, defne: 245, [NI]: 222, [GU]: 226 };

// Yazma (beyaz başörtüsü, oyalı): drawChar'dan sonra başın yerel çerçevesinde; yüz açıklığı evenodd ile boş kalır
function yazma(K, p) {
  const c = H.eklem(NI, p, 'head'), { ctx } = K, s = p.s, w = 0.48, h = 0.5;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate((p.head.tilt || 0) * Math.PI / 180); ctx.scale(s, s);
  const lw = 0.05;
  ctx.beginPath();
  ctx.moveTo(0, -h * 1.2);
  ctx.bezierCurveTo(w * 1.05, -h * 1.24, w * 1.34, -h * 0.75, w * 1.3, -h * 0.1);
  ctx.quadraticCurveTo(w * 1.3, h * 0.6, w * 1.08, h * 1.0);
  ctx.quadraticCurveTo(w * 0.62, h * 1.32, 0, h * 1.34);
  ctx.quadraticCurveTo(-w * 0.62, h * 1.32, -w * 1.08, h * 1.0);
  ctx.quadraticCurveTo(-w * 1.3, h * 0.6, -w * 1.3, -h * 0.1);
  ctx.bezierCurveTo(-w * 1.34, -h * 0.75, -w * 1.05, -h * 1.24, 0, -h * 1.2);
  ctx.closePath();
  ctx.ellipse(0, h * 0.2, w * 0.8, h * 0.96, 0, 0, TAU, true);
  ctx.fillStyle = '#F4EFE3'; ctx.fill('evenodd'); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  // kat izleri
  ctx.beginPath(); ctx.moveTo(-w * 1.0, -h * 0.7); ctx.quadraticCurveTo(-w * 0.6, -h * 1.0, 0, -h * 1.05);
  ctx.lineWidth = lw * 0.45; ctx.strokeStyle = '#B9B2A2'; ctx.stroke();
  // alnın üstünde ak saç
  ctx.beginPath(); ctx.ellipse(0, h * 0.2, w * 0.8, h * 0.96, 0, Math.PI * 1.17, Math.PI * 1.83);
  ctx.quadraticCurveTo(0, -h * 0.5, -w * 0.8 * Math.cos(Math.PI * 0.17), h * 0.2 - h * 0.96 * Math.sin(Math.PI * 0.17));
  ctx.fillStyle = '#CFC7BA'; ctx.fill(); ctx.lineWidth = lw * 0.5; ctx.strokeStyle = INK; ctx.stroke();
  // oya: yüz açıklığının üst yarısında
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI * (1.08 + i * 0.084), x = w * 0.86 * Math.cos(a), y = h * 0.2 + h * 1.02 * Math.sin(a);
    ctx.beginPath(); ctx.arc(x, y, 0.032, 0, TAU); ctx.fillStyle = i % 2 ? PAL.mustard : '#D9603F'; ctx.fill();
    ctx.lineWidth = lw * 0.35; ctx.strokeStyle = INK; ctx.stroke();
  }
  // çene altında düğüm
  ctx.beginPath(); ctx.ellipse(w * 0.32, h * 1.3, 0.07, 0.055, 0.3, 0, TAU); ctx.fillStyle = '#F4EFE3'; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
// Gül'ün okul önlüğü yakası (beyaz, yuvarlak)
function yaka(K, p) {
  const n = H.eklem(GU, p, 'neck'), s = p.s;
  for (const sx of [-1, 1]) K.ell(n[0] + sx * 0.085 * s, n[1] + 0.1 * s, 0.1 * s, 0.062 * s, '#F7F3EA', LW * 0.6, sx * 0.25);
}
// Gül'ün iki örgüsü (kulak hizasından omza), kırmızı lastikli
function orgu(K, p) {
  const c = H.eklem(GU, p, 'head'), { ctx } = K, s = p.s;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate((p.head.tilt || 0) * Math.PI / 180);
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 4; i++) K.ell(sx * (0.5 + i * 0.015) * s, (0.12 + i * 0.15) * s, 0.09 * s, 0.1 * s, '#2A1E1A', LW * 0.7);
    K.rect(sx * 0.56 * s - 0.06 * s, 0.62 * s, 0.12 * s, 0.05 * s, '#C23B34', LW * 0.5, 4);
    K.poly([[sx * 0.56 * s - 0.05 * s, 0.67 * s], [sx * 0.56 * s + 0.05 * s, 0.67 * s], [sx * 0.58 * s, 0.82 * s], [sx * 0.54 * s, 0.82 * s]], '#2A1E1A', LW * 0.5);
  }
  ctx.restore();
}
// Ninenin kaşları (ak kaş tende kayboluyor): koyu, ifadeye göre iç uçları kalkık
function kas(K, p, u) {
  const c = H.eklem(NI, p, 'head'), { ctx } = K, s = p.s;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate((p.head.tilt || 0) * Math.PI / 180);
  for (const sx of [-1, 1]) K.line(sx * 0.27 * s, -0.13 * s + 0.0 * u * s, sx * 0.08 * s, -0.15 * s - 0.07 * u * s, 0.035 * s, '#7A6E64');
  ctx.restore();
}
// Gözyaşı: sol gözden süzülen damla (1,5 sn döngü), u = 0..1 görünürlük
function gozYasi(K, key, p, t, u) {
  if (u < 0.02) return;
  const c = H.eklem(key, p, 'head'), s = p.s, { ctx } = K;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate((p.head.tilt || 0) * Math.PI / 180); ctx.globalAlpha = u;
  const ph = ((t % 1.5) + 1.5) % 1.5 / 1.5, x = -0.2 * s, y0 = 0.12 * s;
  ctx.beginPath(); ctx.moveTo(x, y0); ctx.quadraticCurveTo(x - 0.03 * s, y0 + 0.1 * s, x - 0.02 * s, y0 + 0.2 * s * ph);
  ctx.lineWidth = 0.025 * s; ctx.strokeStyle = 'rgba(160,205,220,0.85)'; ctx.lineCap = 'round'; ctx.stroke();
  K.ell(x - 0.02 * s, y0 + 0.2 * s * ph + 0.02 * s, 0.022 * s, 0.03 * s, '#CFE8F0', 2);
  ctx.restore();
}

// ═══════════════════════════ İfadeler ═══════════════════════════
const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  kaygi: { brow: 0.06, browTilt: -0.22, eye: 1.05, pupil: 0.9, curve: -0.06, open: 0, w: 0.85 },
  uzgun: { brow: 0.08, browTilt: -0.3, eye: 0.95, pupil: 1, curve: -0.12, open: 0, w: 0.85 },
  hasret: { brow: 0.05, browTilt: -0.16, eye: 0.9, pupil: 1, curve: 0.18, open: 0, w: 0.9 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.92, pupil: 1, curve: 0.42, open: 0, w: 1.0 },
  sevgi: { brow: 0.05, browTilt: -0.1, eye: 0.7, pupil: 1, curve: 0.5, open: 0, w: 1.0 },
  aglama: { brow: 0.12, browTilt: -0.38, eye: 0.62, pupil: 1, curve: -0.5, open: 0, w: 0.7 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
  emin: { brow: 0.04, browTilt: 0.14, eye: 1.08, pupil: 0.9, curve: 0.08, open: 0, w: 0.85 },
};
const ifKar = (a, b, u) => { const o = {}; for (const k of Object.keys(a)) o[k] = lerp(a[k], b[k], u); return o; };

// ═══════════════════════════ Nesneler ═══════════════════════════
const ZRF = '#EEE4CB';   // bütün zarflar tek renk, tek ölçü
// Zarf, ARKA yüzü (kapak) izleyiciye dönük; ön yüz hiçbir yerde çizilmez. yat: 0 dik (elde), 1 yatık (perspektifte basık)
function zarf(K, [x, y], rot = 0, k = 1, yat = 0) {
  const { ctx } = K, w = 116, h = 74 * lerp(1, 0.34, yat);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  K.rect(-w / 2, -h / 2, w, h, ZRF, LW * 0.6, 4);
  ctx.beginPath(); ctx.moveTo(-w / 2 + 3, -h / 2 + 3); ctx.lineTo(0, h * 0.12); ctx.lineTo(w / 2 - 3, -h / 2 + 3);
  ctx.moveTo(-w / 2 + 3, h / 2 - 3); ctx.lineTo(-w * 0.12, h * 0.02); ctx.moveTo(w / 2 - 3, h / 2 - 3); ctx.lineTo(w * 0.12, h * 0.02);
  ctx.lineWidth = 2.6; ctx.strokeStyle = '#A89C80'; ctx.stroke();
  ctx.restore();
}
// Kurdeleyle bağlı eski zarf destesi (bugün): arka yüzler, soluk kurdele
function deste(K, [x, y], rot = 0, k = 1) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  for (let i = 5; i >= 0; i--) K.rect(-58 + i * 2.5, -37 - i * 4, 116, 74, i ? '#E6DBBE' : '#ECE1C5', LW * 0.5, 4);
  ctx.beginPath(); ctx.moveTo(-55, -34); ctx.lineTo(0, 9); ctx.lineTo(55, -34); ctx.lineWidth = 2.6; ctx.strokeStyle = '#A89C80'; ctx.stroke();
  K.rect(-10, -60, 20, 98, '#B5604A', LW * 0.4, 0);
  K.rect(-58, -4, 116, 16, '#B5604A', LW * 0.4, 0);
  K.ell(-12, -4, 16, 10, '#B5604A', LW * 0.5, -0.5); K.ell(12, -4, 16, 10, '#B5604A', LW * 0.5, 0.5);
  K.circ(0, -3, 7, '#9C4A38', LW * 0.4);
  ctx.restore();
}
// Mektup kâğıdı, arka yüzü: ac 0 katlı, 1 açık
function mektup(K, [x, y], rot = 0, k = 1, ac = 1) {
  const { ctx } = K, w = lerp(64, 150, ac), h = lerp(92, 196, ac);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  K.rect(-w / 2, -h / 2, w, h, '#FAF7EE', LW * 0.6, 3);
  if (ac > 0.5) { K.line(-w / 2 + 4, -h / 6, w / 2 - 4, -h / 6, 2, '#D8D2C2'); K.line(-w / 2 + 4, h / 6, w / 2 - 4, h / 6, 2, '#D8D2C2'); }
  ctx.restore();
}
function cayBardak(K, [x, y], t, k = 1) {   // tabaksız ince belli çay bardağı (elde) + buhar (döngü)
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.moveTo(-15, -58); ctx.quadraticCurveTo(-5, -35, -13, -5); ctx.lineTo(13, -5); ctx.quadraticCurveTo(5, -35, 15, -58); ctx.closePath();
  K.fs('rgba(240,246,244,0.9)', LW * 0.5);
  ctx.beginPath(); ctx.moveTo(-12, -46); ctx.quadraticCurveTo(-5, -33, -12, -7); ctx.lineTo(12, -7); ctx.quadraticCurveTo(5, -33, 12, -46); ctx.closePath();
  ctx.fillStyle = '#B5482A'; ctx.fill(); ctx.restore();
  H.buhar(K, x, y - 62 * k, t, { k: 0.7 * k, n: 2, periyot: 2.1, renk: '#FFFFFF' });
}

// ═══════════════════════════ Mekân 1: ofis, bugün ═══════════════════════════
const OFIS = 'b115_ofis';
const ISIK_O = { ...M.ISIK.gunduz, duvar: '#BFCDC2', bant: '#8DA59B', trim: '#F1EADB', zemin: '#B8925E', zeminCizgi: '#9C7A4C', k: 0 };
const SAAT_O = [236, 880];
function dolap(K) {   // alçak dosya dolabı + saksı
  K.rect(40, 1190, 250, 310, '#C9B38C', LW * 0.8, 6);
  for (let i = 0; i < 2; i++) { K.rect(58, 1214 + i * 140, 214, 118, '#D6C29B', LW * 0.6, 5); K.rect(140, 1262 + i * 140, 50, 14, '#8C7A5A', LW * 0.4, 6); }
  K.poly([[120, 1112], [210, 1112], [198, 1190], [132, 1190]], '#C0603A', LW * 0.7);
  for (const [a, l] of [[-0.7, 110], [-0.25, 140], [0.2, 130], [0.65, 100]]) H.yaprak(K, 165, 1120, l, -Math.PI / 2 + a, PAL.green, 1);
}
M.mekanEkle(OFIS, {
  gen: [-600, 1800], dongu: ['martı', 'çay buharı', 'saniye kolu'],
  arka(K, t, { isik, durum }) {
    M.oda(K, { x0: -700, x1: 1900, isik, duvar: 'duz', zemin: 'ahsap' });
    M.pencere(K, 860, 640, 380, 470, { isik, t, manzara: 'istanbul', marti: true });
    M.duvarSaati(K, SAAT_O[0], SAAT_O[1], 50, durum?.saat ?? 10.4 + t / 3600, t);
    dolap(K);
  },
});

// ═══════════════════════════ Mekân 2: köy evi, 1994 ═══════════════════════════
const KOY = 'b115_koy';
const ISIK_K = { ...M.ISIK.gunduz, duvar: '#E6DCC3', bant: '#86A39C', trim: '#F4EEDF', zemin: '#8E6A44', zeminCizgi: '#74553A', gok: '#DCE3E0', k: 0 };
const ISIK_M = { ...ISIK_K, gok: '#E9D9B4' };
const PEN_K = { x: 400, y: 650, w: 300, h: 340 };
const SEDIR = { x0: 150, x1: 870, ust: 1250 };
const YASTIK = { x: 250, y: 1250 };
const SOBA = { x: 960 };
const DSAAT = { x: 250, y: 740 };
function manzaraKoy(mevsim, t) {
  return (K, x, y, w, h) => {
    const { ctx } = K, kis = mevsim === 'kis';
    // tepeler
    ctx.fillStyle = kis ? '#F3F1EA' : '#9CA97A'; ctx.strokeStyle = INK; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x, y + h * 0.62); ctx.quadraticCurveTo(x + w * 0.3, y + h * 0.42, x + w * 0.6, y + h * 0.6); ctx.quadraticCurveTo(x + w * 0.85, y + h * 0.5, x + w, y + h * 0.56);
    ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (!kis) for (const [fx, fy, r] of [[0.2, 0.62, 30], [0.55, 0.66, 24], [0.82, 0.6, 20]]) K.ell(x + w * fx, y + h * fy, r * 1.6, r * 0.5, '#F3F1EA', 0);
    // kavak
    for (const fx of [0.72, 0.8]) { K.line(x + w * fx, y + h * 0.58, x + w * fx, y + h * 0.3, 5, '#6A5440'); if (!kis) K.ell(x + w * fx, y + h * 0.36, 16, 46, '#7E9A5A', 3); }
    if (kis) {   // kar yağışı (döngü)
      for (let i = 0; i < 26; i++) {
        const fx = (i * 0.383) % 1, sp = 46 + (i % 5) * 9, fy = ((t * sp + i * 61) % (h + 20)) - 10;
        K.circ(x + w * fx + 7 * Math.sin(t * 1.3 + i), y + fy, 4 + (i % 3), '#FFFFFF', 0);
      }
    }
  };
}
function pencereKoy(K, t, mevsim, isik) {
  const { x, y, w, h } = PEN_K;
  M.pencere(K, x, y, w, h, { isik, t, manzara: manzaraKoy(mevsim, t), marti: false, gunes: mevsim === 'kis' ? null : 0.3, kayit: true });
  K.rect(x - 24, y + h + 10, w + 48, 22, '#8C6A44', LW * 0.7, 4);   // pervaz
  // dantel perde kenarları
  for (const s of [0, 1]) { const x0 = s ? x + w - 46 : x - 10; K.rect(x0, y - 8, 56, h * 0.62, '#FBF8F1', LW * 0.5, 4); }
  if (mevsim !== 'kis') {   // saçaktan damlayan eriyen kar (döngü)
    for (const [fx, o] of [[0.25, 0], [0.62, 0.7]]) H.damlaDongu(K, x + w * fx, y + 8, y + h * 0.45, t + o, { periyot: 1.4 });
  }
}
function sedir(K) {
  const { x0, x1, ust } = SEDIR;
  // arkalık minderleri
  for (let i = 0; i < 4; i++) { const xx = x0 + 120 + i * 170; K.rect(xx, ust - 150, 160, 160, i % 2 ? '#B5482A' : '#A33E33', LW * 0.7, 26); K.poly([[xx + 80, ust - 120], [xx + 120, ust - 72], [xx + 80, ust - 24], [xx + 40, ust - 72]], '#E3B34A', 3); }
  K.rect(x0, ust, x1 - x0, 1500 - ust, '#7A5638', LW * 0.8, 6);
  K.rect(x0 - 6, ust - 10, x1 - x0 + 12, 44, '#C0603A', LW * 0.7, 10);
  for (let xx = x0 + 30; xx < x1 - 20; xx += 60) K.poly([[xx, ust + 12], [xx + 18, ust - 2], [xx + 36, ust + 12], [xx + 18, ust + 26]], '#E3B34A', 2);
  // saçaklı örtü kenarı
  for (let xx = x0 + 10; xx < x1; xx += 22) K.line(xx, ust + 34, xx, ust + 54, 3, '#E9D9B8');
}
function yastik(K, [x, y], lift = 0, k = 1) {   // yatak yastığı (oyalı kenar); lift: ön kenarı kalkar
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(-0.16 * lift); ctx.translate(0, -30 * lift);
  K.rect(-96, -62, 192, 62, '#F6F1E4', LW * 0.7, 26);
  K.line(-70, -20, 70, -20, 2.5, '#D8CFBC');
  for (let i = 0; i < 9; i++) K.circ(-84 + i * 21, -2, 5, i % 2 ? '#D9603F' : PAL.mustard, 2);
  K.circ(0, -38, 10, '#D9603F', 2.5); K.circ(-16, -34, 6, '#2F7F7A', 2); K.circ(16, -34, 6, '#2F7F7A', 2);
  ctx.restore();
}
function cerceveFoto(K) {   // duvarda aile fotoğrafı (eski, sepya; yüzsüz silüet)
  K.rect(560, 520, 100, 120, '#6B4A2E', LW * 0.7, 4); K.rect(574, 534, 72, 92, '#D9C7A2', LW * 0.4, 2);
  K.circ(610, 568, 15, '#A8906A', 0); K.poly([[588, 626], [592, 596], [628, 596], [632, 626]], '#A8906A', 0);
}
function sarkacliSaat(K, t) {   // sarkaçlı duvar saati (döngü, 1,6 sn)
  const { x, y } = DSAAT, a = 0.22 * Math.sin(TAU * t / 1.6);
  K.rect(x - 46, y - 70, 92, 240, '#7A4E2C', LW * 0.8, 10);
  K.circ(x, y - 18, 34, '#F3EAD6', LW * 0.6);
  K.line(x, y - 18, x + 4, y - 40, 4); K.line(x, y - 18, x + 18, y - 12, 4);
  K.rect(x - 32, y + 24, 64, 132, '#5E3C22', LW * 0.5, 6);
  const L = 96, px = x + Math.sin(a) * L, py = y + 30 + Math.cos(a) * L;
  K.line(x, y + 30, px, py, 4, '#C9A64A'); K.circ(px, py, 13, '#D8B45A', LW * 0.5);
}
function soba(K, t) {   // odun sobası + üstünde çaydanlık (buhar ve ateş döngü)
  const x = SOBA.x;
  K.line(x - 2, 1180, x - 2, 300, 34, INK); K.line(x - 2, 1180, x - 2, 300, 26, '#55504A');
  K.line(x - 60, 1440, x - 66, 1500, 10, INK); K.line(x + 60, 1440, x + 66, 1500, 10, INK);
  K.rect(x - 76, 1180, 152, 262, '#4A4440', LW * 0.8, 18);
  K.rect(x - 84, 1170, 168, 22, '#3A3532', LW * 0.6, 6);
  K.rect(x - 40, 1300, 80, 70, '#2A2624', LW * 0.6, 8);
  const { ctx } = K; ctx.save(); ctx.beginPath(); ctx.rect(x - 34, 1306, 68, 58); ctx.clip();
  K.rect(x - 34, 1306, 68, 58, '#6A2A1A', 0, 0);
  for (let i = 0; i < 3; i++) H.alev(K, x - 18 + i * 18, 1362, 0.55, t, { i });
  ctx.restore();
  // çaydanlık + demlik
  K.ell(x, 1140, 54, 34, '#C9CDD0', LW * 0.7); K.poly([[x + 44, 1130], [x + 82, 1104], [x + 86, 1112], [x + 50, 1146]], '#C9CDD0', LW * 0.5);
  K.ell(x, 1090, 30, 22, '#D0573A', LW * 0.6); K.circ(x, 1064, 7, '#D0573A', LW * 0.5);
  H.buhar(K, x - 6, 1052, t, { k: 0.8, n: 2, periyot: 2.3, renk: '#FFFFFF' });
}
function kilim(K) {
  const { ctx } = K;
  K.poly([[60, 1512], [1060, 1512], [1200, 1700], [-80, 1700]], '#A33E33', LW * 0.7);
  ctx.save(); ctx.globalAlpha = 0.65;
  for (let i = 0; i < 6; i++) { const cx = 140 + i * 170; K.poly([[cx, 1556], [cx + 44, 1604], [cx, 1652], [cx - 44, 1604]], '#E3B34A', 3); K.circ(cx, 1604, 10, '#2F7F7A', 0); }
  ctx.restore();
}
M.mekanEkle(KOY, {
  gen: [-700, 1800], dongu: ['kar yağışı / eriyen kar damlası', 'sarkaç', 'soba ateşi ve çaydanlık buharı'],
  arka(K, t, { isik, durum }) {
    const mevsim = durum?.mevsim || 'kis';
    M.oda(K, { x0: -800, x1: 1900, isik, duvar: 'duz', zemin: 'ahsap' });
    // badananın alt bandı (çivit yeşili)
    K.rect(-800, 1180, 2700, 320, '#9DB7B0', 0, 0); K.line(-800, 1180, 1900, 1180, 6, '#7E9E96');
    M.kapi(K, -90, 780, 250, 720, { acik: durum?.kapi || 0, yon: 1, ic: mevsim === 'kis' ? '#EEF0EA' : '#E7DDBE', renk: '#7A5638', isik });
    pencereKoy(K, t, mevsim, isik);
    cerceveFoto(K);
    sarkacliSaat(K, t);
    kilim(K);
    sedir(K);
    yastik(K, [YASTIK.x, YASTIK.y]);
    soba(K, t);
  },
});

// ═══════════════════════════ Kadraj (iskeletten) ═══════════════════════════
function kadraj(ks, z, cx, ka = 600) {
  let top = 1e9;
  for (const [key, x] of ks) {
    const p = H.kisi(key, { x, y: 1500, s: SC[key], ...POZ.dur }), h = H.eklem(key, p, 'head');
    top = Math.min(top, h[1] - 0.68 * p.s);
  }
  return [z, cx, Math.round(top + (960 - ka) / z)];
}
const IOX = 3460;   // yastık insert dünyası: ekran x + IOX (kamera [1, 4000, 960])

// Plan başına yerler (dünya x)
const YER = {
  ofis: { defne: 430, hikmet: 700 },
  koy: { gul: 430, nine: 680 },
  mart: { gul: 40, nine: 625 },
  verme: { gul: 520, nine: 740 },
  gul: { gul: 520, nine: 1700 },
  nine: { gul: -600, nine: 720 },
  ins: { gul: 520, nine: 740 },
};

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, sayac: cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05, cevap: T('d3>') + 0.15,
    d1: T('d1'), babaannem: T('d1:5'), d1s: T('d1>'),
    a2: T('a2'), gul: T('a2:7'), a2s: T('a2>'),
    a3: T('a3'), oper: T('a3:3'), zarfini: T('a3:4'), yastik: T('a3:5'), a3s: T('a3>'),
    a4: T('a4'), zarf4: T('a4:6'), a4s: T('a4>'),
    a5: T('a5'), zarfi5: T('a5:1'), aglama: T('a5:5'), a5s: T('a5>'),
    g1: T('g1'), iyiyim: T('g1:6'), g1s: T('g1>'),   // g1 anlatıcının (Defne): "Gül okudu: …"
    z1: T('z1'), iyi: T('z1:2'), z1s: T('z1>'),
    d2: T('d2'), hakli: T('d2:1'), d2s: T('d2>'),
    h1: T('h1'), nasil: T('h1:7'), h1s: T('h1>'),
  };
  tm.koyKes = tm.a2 - 0.3; tm.yasKes = tm.zarfini - 0.1; tm.martKes = tm.a4 - 0.45; tm.verKes = tm.a5 - 0.3;
  tm.gulKes = tm.g1 - 0.12; tm.nineKes = tm.z1 - 0.3; tm.ofisKes = tm.d2 - 0.35; tm.insKes = tm.buldum - 0.05;   // (10 Ara) sayaçta 1994'e dönüş kaldırıldı: ipucu göze sokulmasın
  tm.ver1 = tm.gul - 0.2;            // Gül zarfı nineye verir (rutin)
  tm.op = tm.oper - 0.32;            // öpücük
  tm.ver2 = tm.zarfi5 - 0.3;         // Mart: Gül zarfı uzatır
  tm.bak = tm.ver2 + 0.75;           // nine zarfa bakar
  tm.agla = tm.aglama - 0.2;         // yüz buruşur
  tm.gogus = tm.aglama + 0.25;       // zarfı göğsüne bastırır
  tm.cek = tm.a5s + 0.12;            // Gül mektubu zarftan çeker
  const Y = YER;
  const K0 = {
    ofis: kadraj([['defne', Y.ofis.defne], ['hikmet', Y.ofis.hikmet]], 1.28, 575),
    koy: kadraj([[GU, Y.koy.gul], [NI, Y.koy.nine]], 1.24, 560, 660),
    mart: kadraj([[GU, Y.mart.gul], [NI, Y.mart.nine]], 1.12, 372, 660),
    verme: kadraj([[GU, Y.verme.gul], [NI, Y.verme.nine]], 1.36, 632),
    gul: kadraj([[GU, Y.gul.gul]], 1.45, 545),
    nine: kadraj([[NI, Y.nine.nine]], 1.45, 712),
    ofis2: kadraj([['defne', Y.ofis.defne], ['hikmet', Y.ofis.hikmet]], 1.28, 575),
    h1: kadraj([['defne', Y.ofis.defne], ['hikmet', Y.ofis.hikmet]], 1.34, 590),
    ins: kadraj([[GU, Y.ins.gul], [NI, Y.ins.nine]], 1.22, 632),
    buldum: kadraj([['hikmet', Y.ofis.hikmet]], 1.45, 700),
  };
  tm.K0 = K0;
  const it = (k, f = 1.025, dx = 0, dy = 0) => [k[0] * f, k[1] + dx, k[2] + dy];
  const film = H.sahneler([
    { id: 'ofis', t0: 0, dunya: 'ofis', cam: [[0, ...K0.ofis], [tm.koyKes - 0.1, ...it(K0.ofis, 1.03, -40)]] },
    // (10 Ara) yastık altındaki zarf destesi yakın çekimi kaldırıldı; a3 bu planda biter (nine zarfı öper, kucağına indirir)
    { id: 'koy', t0: tm.koyKes, dunya: 'koy', cam: [[0, ...K0.koy], [tm.yasKes - 0.1, ...it(K0.koy, 1.08, 50, 10)], [tm.martKes - 0.1, ...it(K0.koy, 1.13, 78, 14)]] },
    { id: 'mart', t0: tm.martKes, dunya: 'koy', cam: [[0, ...K0.mart], [tm.verKes - 0.1, ...it(K0.mart, 1.04, 20)]] },
    { id: 'verme', t0: tm.verKes, dunya: 'koy', cam: [[0, ...K0.verme], [tm.gulKes - 0.1, ...it(K0.verme, 1.03, 10)]] },
    { id: 'gul', t0: tm.gulKes, dunya: 'koy', cam: [[0, ...K0.gul], [tm.nineKes - 0.1, ...it(K0.gul, 1.02, 6)]] },
    { id: 'nine', t0: tm.nineKes, dunya: 'koy', cam: [[0, ...K0.nine], [tm.ofisKes - 0.1, ...it(K0.nine, 1.02, -6)]] },
    { id: 'ofis2', t0: tm.ofisKes, dunya: 'ofis', cam: [[0, ...K0.ofis2], [tm.h1 - 0.2, ...it(K0.ofis2, 1.02, 10)], [tm.h1 + 0.4, ...K0.h1], [tm.sayac, ...it(K0.h1, 1.01, 4)]] },
    { id: 'buldum', t0: tm.buldum - 0.05, dunya: 'ofis', kisa: true, cam: [[0, ...K0.buldum]] },
    { id: 'cevap', t0: tm.cevap, dunya: 'ofis', cam: [[0, ...K0.ofis], [tm.end - 0.2, ...it(K0.ofis, 1.03)]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef|sert kesme sayısı|zoom/.test(w)) console.error('sahne uyarısı: ' + w);
  const KIM = { z1: NI };   // g1 anlatıcıda kalır (6 Ara: çocuk seslendirilmez; Gül okur görünür, ağzı kapalı)
  const kim = l => KIM[l.id] ? { ...l, who: KIM[l.id] } : l;
  const tlS = { ...tl, lines: tl.lines.map(kim) };
  return { tm, film, tlS, tlA: { ...tl, lines: [] }, tlD: tlS };
}

// ═══════════════════════════ draw ═══════════════════════════
const YA0 = 1240;
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.008,
  kamera(cam, t, B) {
    const { tm } = S, id = B.sc.id;
    if (id === 'ofis2' && t >= tm.sayac) {   // sayaç: Defne ile Hikmet Bey'e doğrusal itme
      const k = tm.K0.h1, u = clamp01((t - tm.sayac) / (tm.insKes - tm.sayac));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(k[0] * 1.01), Math.log(1.44), u)), cx: lerp(k[1] + 4, k[1] + 14, u), cy: lerp(k[2], k[2] + 18, u) });
    }
    if (id === 'ins') {   // sayacın son saniyeleri: 1994, nine ile Gül; doğrusal itme
      const k = tm.K0.ins, u = clamp01((t - tm.insKes) / (tm.buldum - tm.insKes));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(k[0]), Math.log(k[0] * 1.1), u)), cx: lerp(k[1], k[1] + 30, u), cy: lerp(k[2], k[2] + 14, u) });
    }
  },
  dunya(K, t, B) {
    const d = B.sc.dunya;
    if (d === 'ins') yastikInsert(K, t, S);
    else if (d === 'koy') koySahne(K, t, S, B);
    else ofisSahne(K, t, S, B);
  },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (YA0 - 185 - 960) / B.cam.zoom]; }
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    if (id === 'koy') H.zamanHapi(K, t, tm.koyKes + 0.2, tm.koyKes + 1.75, '1994', { y: 560, saat: 15.2 });
    if (id === 'mart') H.zamanHapi(K, t, tm.martKes + 0.2, tm.martKes + 1.75, 'MART', { y: 560, saat: 16.4 });
    sayac(K, t, tm.cd, { dur: ep.cdSure || 10 });
    if (t < tm.end && !(t >= tm.sayac + 0.05 && t < tm.buldum - 0.05)) H.altyazi(K, S.tlS, t, B.cam, kb, { y: YA0, split: { d1: 5, h1: 3, d4: 5 }, kuyruksuz: id === 'yastik' || id === 'ins' });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

// "SEN DE DÜŞÜN!" sayacı (104/114 ile aynı yerleşim)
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
const DUSUN_L = { armL: { sh: 18, el: 168 } };   // sol el çenede (POZ.dusun'un aynası)

// ═══════════════════════════ Ofis (bugün) ═══════════════════════════
function ofisSahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tlD = S.tlD;
  // geri dönüş: duvar saati kesmeden 0,4 sn önce geri sarar; dönüşte ileri sarar
  const gir = H.geriDonus(t, tm.koyKes), don = ease.state(seg(t, tm.ofisKes - 0.02, 0.4));
  const saat = id === 'ofis' ? 10.4 + t / 3600 - 1.5 * gir.sar : 10.42 + t / 3600 + 0 * don;
  M.mekanCiz(K, OFIS, 'arka', t, { isik: ISIK_O, durum: { saat } });
  const X = YER.ofis, sayacta = t >= tm.sayac && t < tm.buldum - 0.05;

  // ——— Defne (deste) ———
  const dp = H.kisi('defne', { x: X.defne, y: 1500, expr: IF.hasret, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const dO = { heads };
  let dst = [X.defne + 18, 1128], drot = 0;
  if (id === 'ofis') {   // kare 0: deste elde; 0,3 sn'de hafifçe kaldırıp ona bakar
    const u = ease.enter(seg(t, 0.3, 0.45));
    dst = [X.defne + 18 + 6 * u, 1128 - 22 * u]; drot = -0.06 * u;
    dp.head.look = t < tm.babaannem - 0.1 ? bak('defne', dp, dst) : bak('defne', dp, [X.hikmet, 830]);
    dp.expr = t < tm.babaannem - 0.1 ? IF.hasret : IF.uzgun;
  }
  if (id === 'ofis2' || id === 'cevap') {
    dp.expr = IF.uzgun; dp.head.look = bak('defne', dp, dst);
    if (t >= tm.h1 - 0.1) { dp.expr = IF.hasret; dp.head.look = bak('defne', dp, [X.hikmet, 830]); }
    if (sayacta) {   // (10 Ara) sayaçta deste aşağı iner (bandın altında kalır), okşama yok; Defne önce pencereye, sonra Hikmet Bey'e bakar
      const c0 = tm.sayac; dst = [dst[0], dst[1] + 96 * W(t, c0 + 0.25, 0.8)];
      dp.head.look = t < c0 + 1.2 ? bak('defne', dp, dst) : t < c0 + 6.2 ? [0.62, -0.08] : bak('defne', dp, [X.hikmet, 830]); dp.expr = IF.hasret;
    }
  }
  if (id === 'buldum') dst = null;
  if (dst) {
    const ov = 0;
    dO.L = [[dst[0] - 62, dst[1] + 8], 1, 'A']; dO.R = [[dst[0] + 60 + ov, dst[1] - 2], 1, 'A'];
  }

  // ——— Hikmet (çay bardağı) ———
  const hp = H.kisi('hikmet', { x: X.hikmet, y: 1500, expr: IF.merak, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const hO = { heads };
  const CAY = [X.hikmet + 104, 1196];
  hO.R = [CAY, 1, 'B'];
  hp.head.look = dst ? bak('hikmet', hp, dst) : [0, 0];
  if (id === 'ofis' && t > tm.babaannem) hp.head.look = bak('hikmet', hp, [X.defne, 830]);
  if (id === 'ofis2' || id === 'cevap') {
    hp.head.look = bak('hikmet', hp, [X.defne, 830]); hp.expr = t < tm.h1 ? IF.uzgun : IF.dusun;
    const ac = pIn(t, tm.nasil - 0.35, tm.h1s + 0.3, 0.3);   // "nasıl": sol avuç açılır (Defne'ye doğru, yüzün altında)
    if (ac > 0.01) hO.L = [kar(H.elYeri('hikmet', hp, 'L', 'asagi'), [X.hikmet - 120, 1180], ac), 1, 'A'];
    if (sayacta) {
      const c0 = tm.sayac; hp.expr = IF.dusun;
      hp.head.look = t < c0 + 2.2 ? [-0.3, -0.18] : [-0.1 + 0.1 * Math.sin(TAU * (t - c0) / 3.4), 0.08];
      const hh = H.eklem('hikmet', hp, 'head'), cene = [hh[0] - 6, hh[1] + 0.6 * hp.s];
      hO.L = [kar(H.elYeri('hikmet', hp, 'L', 'asagi'), cene, W(t, c0 + 0.2, 0.45)), 1, 'A'];
    }
  }
  if (id === 'buldum') { hp.expr = IF.gulus; hp.head.look = [0, -0.1]; hO.L = [H.elYeri('hikmet', hp, 'L', 'yukari'), W(t, tm.buldum - 0.05, 0.25), 'B']; }
  hp.y -= H.buldumHop(t, tm.buldum, 46);

  // ——— Çizim ———
  if (id !== 'buldum') {
    const dc = oyna(K, t, tlD, 'defne', dp, dO);
    if (dst) { deste(K, dst, drot); dc.tut('L'); dc.tut('R'); }
  }
  const hc = oyna(K, t, tlD, 'hikmet', hp, hO);
  cayBardak(K, [hc.handR[0] + 2, hc.handR[1] + 44], t, 1.6); hc.tut('R');
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem('hikmet', hp, 'head'), { son: tm.proof, k: hp.s / 245 });
}

// ═══════════════════════════ Köy evi (1994) ═══════════════════════════
function koySahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tlD = S.tlD;
  const mevsim = id === 'koy' ? 'kis' : 'mart';
  const kapi = id === 'mart' ? lerp(0.35, 1, ease.enter(seg(t, tm.martKes, 0.45))) : 0;
  M.mekanCiz(K, KOY, 'arka', t, { isik: mevsim === 'kis' ? ISIK_K : ISIK_M, durum: { mevsim, kapi } });
  const X = YER[id] || YER.koy;

  const np = H.kisi(NI, { x: X.nine, y: 1500, s: SC[NI], expr: IF.tebessum, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const gp = H.kisi(GU, { x: X.gul, y: 1500, s: SC[GU], expr: IF.tebessum, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const nO = { heads }, gO = { heads };
  const NH = () => H.eklem(NI, np, 'head'), GH = () => H.eklem(GU, gp, 'head');
  let z = null, zEl = null, mk = null, yas = 0;   // z: zarf {p, rot, k}; zEl: kimin elinde; mk: mektup

  if (id === 'koy') {
    // Gül zarfı (mektup okunmuş, içinde) iki eliyle tutuyor; "Gül"de nineye verir; nine zarfı öper
    const A = [X.gul + 30, 1172], Bn = [X.nine - 22, 1172];
    const v = H.elVer(t, tm.ver1, A, Bn, { uzat: 0.36, ortak: 0.2, cek: 0.4 });
    const nineEl = t >= v.tB;
    const opU = pIn(t, tm.op, tm.yasKes + 0.5, 0.32, 0.3);
    const nh = NH(), dudak = [nh[0] - 4, nh[1] + 0.3 * np.s + 34];
    const inU = W(t, tm.yasKes + 0.55, 0.55);   // öpücükten sonra zarf kucağa iner
    const zp = nineEl ? kar(kar(Bn, [Bn[0] + 8, Bn[1] + 64], inU), dudak, opU) : v.p;
    z = { p: zp, rot: nineEl ? -0.05 * opU : 0, k: 0.92 };
    gp.head.look = bak(GU, gp, t < tm.ver1 + 0.6 ? NH() : zp); gp.expr = IF.tebessum;
    np.head.look = t < tm.ver1 - 0.1 ? bak(NI, np, GH()) : bak(NI, np, zp); np.expr = t < tm.ver1 + 0.5 ? IF.tebessum : IF.sevgi;
    if (opU > 0.05) { np.head.look = [0, 0.45]; np.head.tilt = -6 * opU; np.expr = IF.sevgi; }
    // eller
    if (!nineEl) {
      gO.R = [[v.p[0] + 50, v.p[1] + 4], 1, 'A']; gO.L = [[v.p[0] - 50, v.p[1] + 4], v.verW, 'A'];
      nO.L = [[v.p[0] - 52, v.p[1] + 4], v.alW, 'A']; nO.R = [[v.p[0] + 52, v.p[1] + 4], v.alW, 'A'];
      zEl = v.alW > 0.85 ? 'iki' : 'gul';
    } else {
      nO.L = [[zp[0] - 52, zp[1] + 4], 1, 'A']; nO.R = [[zp[0] + 52, zp[1] + 4], 1, 'A'];
      gO.R = [kar([v.p[0] + 50, v.p[1] + 4], H.elYeri(GU, gp, 'R', 'asagi'), W(t, v.tB, 0.4)), 1, 'A'];
      zEl = 'nine';
    }
  }
  if (id === 'mart') {
    // Gül kapıda, zarfı kaldırmış; nine pencerenin önünden ona döner
    const EL = [X.gul + 96, 1180 - 34 * ease.enter(seg(t, tm.zarf4 - 0.3, 0.4))];
    gO.R = [EL, 1, 'A'];
    z = { p: [EL[0] + 34, EL[1] - 16], rot: 0.08, k: 0.92 }; zEl = 'gul';
    gp.expr = IF.tebessum; gp.head.look = bak(GU, gp, NH());
    np.expr = t < tm.martKes + 0.6 ? IF.notr : IF.merak;
    np.head.look = t < tm.martKes + 0.35 ? [0.4, -0.05] : bak(NI, np, z.p);
  }
  if (id === 'verme' || id === 'nine' || id === 'ins' || id === 'gul') {
    const A = [X.gul + 70, 1150], Bn = [X.nine - 18, 1160];
    const v = H.elVer(t, tm.ver2, A, Bn, { uzat: 0.36, ortak: 0.2, cek: 0.4 });
    const nineEl = id !== 'verme' || t >= v.tB;
    const gog = id === 'verme' ? W(t, tm.gogus, 0.45) : 1;
    const nk = H.eklem(NI, np, 'neck'), GOG = [X.nine + 2, nk[1] + 0.5 * np.s];
    const zp = nineEl ? kar(Bn, GOG, gog) : v.p;
    z = { p: zp, rot: 0, k: 0.92 };
    // ağlama
    const ag = id === 'verme' ? W(t, tm.agla, 0.4) : 1;
    np.expr = ifKar(IF.tebessum, IF.aglama, ag);
    yas = id === 'verme' ? W(t, tm.gogus + 0.2, 0.4) : 1;
    if (id === 'verme') {
      np.head.look = t < tm.ver2 - 0.1 ? bak(NI, np, GH()) : t < tm.gogus ? [-0.08, 0.5] : [0.05, 0.3];
      if (t < tm.ver2 + 0.6) np.expr = IF.tebessum;
      gp.expr = t < tm.agla + 0.15 ? IF.tebessum : IF.kaygi;
      gp.head.look = bak(GU, gp, t < tm.ver2 + 0.5 ? NH() : t < tm.cek - 0.1 ? NH() : zp);
      if (!nineEl) {
        gO.R = [[v.p[0] + 48, v.p[1] + 4], 1, 'A']; gO.L = [[v.p[0] - 48, v.p[1] + 4], v.verW, 'A'];
        nO.L = [[v.p[0] - 52, v.p[1] + 4], v.alW, 'A']; nO.R = [[v.p[0] + 52, v.p[1] + 4], v.alW, 'A'];
        zEl = v.alW > 0.85 ? 'iki' : 'gul';
      } else {
        nO.L = [[zp[0] - 50, zp[1] + 6], 1, 'A']; nO.R = [[zp[0] + 50, zp[1] + 6], 1, 'A'];
        zEl = 'nine';
        // Gül mektubu zarftan çeker
        const uz = W(t, tm.cek, 0.28), ck = ease.enter(seg(t, tm.cek + 0.28, 0.42));
        if (t >= tm.cek) {
          const ust = [zp[0] - 4, zp[1] - 40], son = [X.gul + 56, 1150];
          const mp = ck > 0 ? H.yay(ust, son, ck, 50) : ust;
          mk = { p: [mp[0], mp[1] + 18 * (1 - ck)], ac: 0, ic: ck < 0.15 };
          gO.R = [kar(H.elYeri(GU, gp, 'R', 'asagi'), [mp[0] + 8, mp[1] - 20], uz), 1, 'A'];
        } else gO.R = [kar([v.p[0] + 48, v.p[1] + 4], H.elYeri(GU, gp, 'R', 'asagi'), W(t, v.tB, 0.4)), 1, 'A'];
      }
    } else {
      zEl = 'nine';
      nO.L = [[zp[0] - 50, zp[1] + 6], 1, 'A']; nO.R = [[zp[0] + 50, zp[1] + 6], 1, 'A'];
    }
    if (id === 'gul') {
      // Gül mektubu açar ve okur; "iyiyim"de umutla nineye bakar
      const ac = ease.state(seg(t, tm.gulKes + 0.02, 0.36));
      const MP = [X.gul + 6, 1196];
      mk = { p: kar([X.gul + 56, 1150], MP, ac), ac };
      gO.R = [[mk.p[0] + lerp(10, 70, ac), mk.p[1] - lerp(20, 40, ac)], 1, 'A'];
      gO.L = [[mk.p[0] - 70, mk.p[1] - 40], ac, 'A'];
      gp.expr = t < tm.iyiyim - 0.1 ? IF.dusun : IF.tebessum;
      gp.head.look = t < tm.iyiyim - 0.1 ? [0.0, 0.42] : [0.62, 0.0];
    }
    if (id === 'nine') {
      np.head.look = [-0.2, 0.15];
      const sal = seg(t, tm.iyi - 0.05, 0.75);   // "iyi değil": başını iki yana sallar
      np.head.tilt = 7 * Math.sin(TAU * 2 * sal) * (1 - sal);
      np.head.look = [-0.2 + 0.25 * Math.sin(TAU * 2 * sal) * (1 - sal), 0.15];
    }
    if (id === 'ins') {
      np.head.look = [0.0, 0.32]; np.head.tilt = -4;
      gp.expr = IF.kaygi; gp.head.look = bak(GU, gp, NH());
      mk = { p: [X.gul + 50, 1170], ac: 0 };
      gO.R = [[mk.p[0] + 6, mk.p[1] - 10], 1, 'A'];
      gO.L = [kar(H.elYeri(GU, gp, 'L', 'asagi'), [X.gul + 120, 1120], 0.0), 1, 'A'];
      // Gül sol elini nineye uzatıp omzuna koyar (teselli), yavaşça
      const om = H.eklem(NI, np, 'shL');
      gO.L = [kar(H.elYeri(GU, gp, 'L', 'asagi'), [om[0] + 6, om[1] + 18], W(t, tm.insKes + 0.6, 0.6)), 1, 'B'];
    }
  }

  // ——— Çizim (arkadan öne: Gül → nine) ———
  const gVar = id !== 'nine', nVar = id !== 'gul';
  let gc = null, nc = null;
  if (gVar) {
    gc = oyna(K, t, tlD, GU, gp, gO); yaka(K, gp); orgu(K, gp);
  }
  if (mk && mk.ic) mektup(K, mk.p, 0, 0.9, 0);
  if (nVar) {
    nc = oyna(K, t, tlD, NI, np, nO); yazma(K, np); kas(K, np, yas); gozYasi(K, NI, np, t, yas);
  }
  if (mk && !mk.ic) { mektup(K, mk.p, 0, 0.72, mk.ac); if (gc) gc.tut('R'); if (gc && id === 'gul' && gO.L[1] > 0.5) gc.tut('L'); }
  if (z && (zEl !== 'gul' || gVar)) {
    zarf(K, z.p, z.rot, z.k);
    if (zEl === 'nine' || zEl === 'iki') { nc?.tut('L'); nc?.tut('R'); }
    if (zEl === 'gul' || zEl === 'iki') { gc?.tut('R'); if (gO.L && gO.L[1] > 0.5 && id !== 'mart') gc?.tut('L'); }
  }
  if (id === 'ins' && gc) gc.tut('L');
}

// ═══════════════════════════ Insert: yastığın altı (rutin; yalnız eski zarflar) ═══════════════════════════
function el(K, from, to, renk) {   // kol (hırka) + el, ekranın altından gelir
  K.line(from[0], from[1], to[0], to[1], 184, INK); K.line(from[0], from[1], to[0], to[1], 168, renk);
  const u = H.unit(from, to), cuf = [to[0] - u[0] * 40, to[1] - u[1] * 40];
  K.line(cuf[0] - u[1] * 82, cuf[1] + u[0] * 82, cuf[0] + u[1] * 82, cuf[1] - u[0] * 82, 7, '#5E2A24');
  K.ell(to[0] + u[0] * 26, to[1] + u[1] * 26, 92, 74, '#DDA684', LW * 1.1, Math.atan2(u[1], u[0]));
  K.ell(to[0] + u[0] * 40 - u[1] * 70, to[1] + u[1] * 40 + u[0] * 70, 34, 22, '#DDA684', LW * 0.9, Math.atan2(u[1], u[0]));
}
function yastikInsert(K, t, S) {
  const { tm } = S, { ctx } = K, lt = t - tm.yasKes;
  ctx.save(); ctx.translate(IOX, 0);
  K.rect(-200, -200, 1480, 2400, ISIK_K.duvar, 0, 0);
  K.rect(-200, 820, 1480, 300, '#9DB7B0', 0, 0); K.line(-200, 820, 1280, 820, 8, '#7E9E96');
  // sedirin minderi (yakın)
  K.rect(-200, 1150, 1480, 900, '#7A5638', LW, 0);
  K.rect(-200, 1110, 1480, 120, '#C0603A', LW, 16);
  for (let xx = -160; xx < 1280; xx += 150) K.poly([[xx, 1170], [xx + 45, 1132], [xx + 90, 1170], [xx + 45, 1208]], '#E3B34A', 4);
  // zarf destesi (eski zarflar; kenardan görünür, yüzleri görünmez)
  const SX = 560, SY = 1124;
  for (let i = 0; i < 9; i++) { const y = SY - i * 9; K.poly([[SX - 190, y], [SX + 170, y], [SX + 190, y - 9], [SX - 170, y - 9]], i % 2 ? '#E6DBBE' : ZRF, 2.5); }
  // yastık: sağdan kaldırılır
  const lift = ease.state(seg(lt, 0.05, 0.42)) * (1 - ease.state(seg(lt, 1.6, 0.45)));
  const yerde = lt >= 0.98;   // zarf destenin üstünde: yastık onun üstüne iner
  if (yerde) zarf(K, [SX, SY - 86], 0, 3.0, 1);
  ctx.save(); ctx.translate(SX - 360, SY + 4); ctx.rotate(-0.3 * lift); ctx.translate(-(SX - 360), -(SY + 4));
  ctx.translate(0, -60 * lift);
  yastik(K, [SX, SY + 4], 0, 3.1);
  ctx.restore();
  const piv = [SX - 360, SY + 4], aa = -0.3 * lift, rx = 298 + 360, ry = -40;   // yastığın sağ-ön köşesi (dönüşten sonra)
  const kose = [piv[0] + rx * Math.cos(aa) - ry * Math.sin(aa), piv[1] + rx * Math.sin(aa) + ry * Math.cos(aa) - 60 * lift];
  const birakY = ease.state(seg(lt, 2.1, 0.4));   // yastık indikten sonra el çekilir
  const sagEl = kar([kose[0] - 20, kose[1] + 30], [1200, 1800], birakY);
  // sol el yeni gelen zarfı (rutin) destenin üstüne koyar
  const ZA = [120, 1560], ZU = [SX - 10, SY - 150], ZD = [SX, SY - 86];
  let zp = ZA, birak = 1;
  if (lt < 0.75) zp = H.tasi(t, tm.yasKes + 0.12, 0.62, ZA, ZU, 60);
  else zp = H.dus(t, tm.yasKes + 0.75, tm.yasKes + 0.98, ZU, ZD);
  const cek = ease.state(seg(lt, 1.05, 0.4));
  const solEl = kar([zp[0] - 10, zp[1] + 26], [-120, 2100], cek);
  if (!yerde) zarf(K, zp, 0, 3.0, ease.state(seg(lt, 0.4, 0.5)));
  void birak;
  el(K, [solEl[0] - 170, 2250], solEl, '#7C3B33');
  el(K, [sagEl[0] + 170, 2250], sagEl, '#7C3B33');
  ctx.restore();
}
