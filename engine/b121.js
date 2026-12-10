// Bölüm 121 · KARDEŞ ZİYARETİ (v4 "hikâye" dili, hikâye bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_121_v5.md).
// Logline: Necmi şehirde, kardeşi Yusuf köyde; ikisinin de arabası yok. Köyle şehir arasında günde bir kez gidip gelen tek
// minibüs var, bozuk yola taksi girmez. Yusuf şehre inip aynı akşam evine döner; Necmi köye her gidişinde, acelesi olsa da en
// az bir gece kalır. Annesi "Kal oğlum, yarın gidersin." der; Necmi: "Kalıyorum anne, zaten kalıyorum!"
// Çerçeve: Necmi ofiste Hikmet Bey'le Defne'ye köyden gelen bal kavanozunu gösterip anlatır; olay geri dönüşte oynanır
// (anlatıcı balonu kuyruksuz, geçmişte kimsenin ağzı anlatıcıyla oynamaz).
// GÖSTERME: minibüs yalnız bir kez, köysüz ve şehirsiz bir tepe yolunda, gün ortasında, uzaktan geçer: köyde park hâlinde, sabah
// köyden kalkarken hiçbir karede yok; camları koyu, şoför görünmez. Saat, sefer saati, tabela, yazı yok (köy evinde duvar saati
// da yok). Necmi'nin köye vardığı an ve evden çıktığı an gösterilmez; köy evinde yolcu çantası elde değil, sedirde durur.
// Yan karakterler (Yusuf, anne) cast.js'e dokunulmadan bu dosyada türetilir. Her kare t'nin saf fonksiyonudur; Math.random yok;
// anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Yan karakterler (kadroya eklenmez) ═══════════════════════════
const YU = 'b121_yusuf', AN = 'b121_anne', NE = 'necmi', HK = 'hikmet', DF = 'defne';
if (!H.CARDS[YU]) {
  const n = H.CARDS.necmi, d = H.CARDS.defne;
  // Karakter kartı (dondurulmuş) · Yusuf: Necmi'nin küçük kardeşi, ellilerinde, köyde çiftçi. Baş = 1 U, boy ≈ 3,0 U.
  // Necmi'ye benzer (aynı baş biçimi, aynı burun ve kaş), ama: gözlük yok, kalem yok, kasket var, kalın siyah bıyık, esmer,
  // koyu kahve yelek + krem gömlek, gri pantolon. Palet: yelek #5B4636, gömlek #E6DCC6, pantolon #55575A, ten #C98E66,
  // saç #2E241E, kasket #6B5A48. Siluet: kasket + geniş omuz + yelek. Çizgi kalınlığı kadronunki (0,05).
  H.CARDS[YU] = {
    ...n, key: YU, name: 'Yusuf', role: "Necmi'nin kardeşi (yan karakter)", seed: 1211,
    head: { w: 0.96, h: 0.98, ear: 0.13 }, neck: 0.05,
    torso: { ...n.torso, len: 0.84, shoulder: 0.7, hip: 0.64, depth: 0.5, belly: 0.06, color: '#5B4636', shade: '#4A3A2C' },
    arm: { ...n.arm, w: 0.18, color: '#E6DCC6', shade: '#CFC4AC' },
    leg: { ...n.leg, upper: 0.4, lower: 0.38, color: '#55575A', shade: '#45474A' },
    shoe: { ...n.shoe, color: '#2A2420' },
    skin: '#C98E66', skinShade: '#B07A55', hair: '#2E241E',
    eyes: { gap: 0.34, w: 0.18, h: 0.21, y: 0.04 },
    features: ['waistcoat', 'hairSlick', 'mustacheThick'], stance: { knee: 4 },
  };
  // Anne: yetmişlerinde köylü kadın (115'teki Zeliha Nine'den ayrı: pas rengi hırka, kahve etek, çiçekli yazma). Baş = 1 U,
  // boy ≈ 2,7 U (kısa, tıknaz). Palet: yazma #F2EBDC + mercan çiçek, hırka #A0573A, etek/şalvar #5E5144, ten #D9A07E.
  H.CARDS[AN] = {
    ...d, key: AN, name: 'Anne', role: "Necmi ile Yusuf'un annesi (yan karakter)", seed: 1213,
    head: { w: 0.96, h: 1.0, ear: 0.12 }, neck: 0.03,
    torso: { ...d.torso, len: 0.74, shoulder: 0.62, hip: 0.76, depth: 0.5, belly: 0.14, color: '#A0573A', shade: '#86472F' },
    arm: { ...d.arm, w: 0.17, color: '#A0573A', shade: '#86472F' },
    leg: { ...d.leg, upper: 0.36, lower: 0.34, w: 0.25, color: '#5E5144', shade: '#4C4237' },
    shoe: { ...d.shoe, color: '#2E2622' },
    skin: '#D9A07E', skinShade: '#C08865', hair: '#CFC7BA',
    eyes: { ...d.eyes, w: 0.18, h: 0.2, lid: 0.26 },
    features: ['cardigan', 'skirt'], stance: { knee: 5 },
  };
}
const SC = { [HK]: 250, [DF]: 245, [NE]: 225, [YU]: 232, [AN]: 214 };

// Yazma (çiçekli beyaz başörtüsü): drawChar'dan sonra başın yerel çerçevesinde; yüz açıklığı evenodd ile boş kalır
function yazma(K, p) {
  const c = H.eklem(AN, p, 'head'), { ctx } = K, s = p.s, w = 0.48, h = 0.5, f = p.view === 'side' ? (p.facing || 1) : 0;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate((p.head.tilt || 0) * Math.PI / 180 * (f || 1)); ctx.scale(s, s);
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
  // yüz açıklığı: önden ortada, yandan yüzün baktığı yana kayık
  ctx.ellipse(f * w * 0.42, h * 0.2, w * (f ? 0.7 : 0.8), h * 0.96, 0, 0, TAU, true);
  ctx.fillStyle = '#F2EBDC'; ctx.fill('evenodd'); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  // küçük mercan çiçekler (yazmanın deseni)
  for (const [x, y] of [[-0.95, -0.55], [0.95, -0.55], [-1.12, 0.25], [1.12, 0.25], [0, -1.02], [-0.55, -0.95], [0.55, -0.95]]) {
    if (f && Math.sign(x) === f && Math.abs(x) > 0.9) continue;
    ctx.beginPath(); ctx.arc(x * w, y * h, 0.034, 0, TAU); ctx.fillStyle = '#D9603F'; ctx.fill();
  }
  // alnın üstünde ak saç
  ctx.beginPath(); ctx.ellipse(f * w * 0.42, h * 0.2, w * (f ? 0.7 : 0.8), h * 0.96, 0, Math.PI * 1.17, Math.PI * 1.83);
  ctx.closePath(); ctx.fillStyle = '#CFC7BA'; ctx.fill(); ctx.lineWidth = lw * 0.5; ctx.strokeStyle = INK; ctx.stroke();
  // çene altında düğüm
  ctx.beginPath(); ctx.ellipse(w * 0.32 * (f || 1), h * 1.3, 0.07, 0.055, 0.3, 0, TAU); ctx.fillStyle = '#F2EBDC'; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
// Yusuf'un kasketi: önden kubbe + siper; yandan siper yüzün baktığı yana
function kasket(K, p) {
  const c = H.eklem(YU, p, 'head'), { ctx } = K, s = p.s, side = p.view === 'side', f = p.facing || 1;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate((p.head.tilt || 0) * Math.PI / 180 * (side ? f : 1));
  if (side) {
    ctx.scale(f, 1);
    K.poly([[0.22 * s, -0.33 * s], [0.7 * s, -0.27 * s], [0.66 * s, -0.2 * s], [0.18 * s, -0.24 * s]], '#4E4135', LW * 0.6);
    ctx.beginPath(); ctx.ellipse(-0.02 * s, -0.36 * s, 0.52 * s, 0.26 * s, 0, Math.PI, 0); ctx.closePath(); K.fs('#6B5A48', LW * 0.7);
    K.rect(-0.53 * s, -0.4 * s, 1.0 * s, 0.13 * s, '#5A4B3C', LW * 0.6, 4);
  } else {
    ctx.beginPath(); ctx.ellipse(0, -0.36 * s, 0.53 * s, 0.27 * s, 0, Math.PI, 0); ctx.closePath(); K.fs('#6B5A48', LW * 0.7);
    K.rect(-0.53 * s, -0.4 * s, 1.06 * s, 0.13 * s, '#5A4B3C', LW * 0.6, 4);
    ctx.beginPath(); ctx.ellipse(0, -0.27 * s, 0.42 * s, 0.075 * s, 0, 0, Math.PI); ctx.closePath(); K.fs('#4E4135', LW * 0.6);
  }
  ctx.restore();
}

// ═══════════════════════════ İfadeler (ağız kapalı; konuşurken talkAt açar) ═══════════════════════════
const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  sitem: { brow: 0.05, browTilt: -0.2, eye: 0.95, pupil: 1, curve: 0.12, open: 0, w: 0.9 },
  kaygi: { brow: 0.06, browTilt: -0.22, eye: 1.05, pupil: 0.9, curve: -0.08, open: 0, w: 0.85 },
  bezgin: { brow: -0.01, browTilt: -0.14, eye: 0.7, pupil: 1, curve: -0.06, open: 0, w: 0.9 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.92, pupil: 1, curve: 0.42, open: 0, w: 1.0 },
  sevgi: { brow: 0.05, browTilt: -0.1, eye: 0.7, pupil: 1, curve: 0.5, open: 0, w: 1.0 },
  keyif: { brow: 0.03, browTilt: -0.04, eye: 0.8, pupil: 1, curve: 0.36, open: 0, w: 1.0 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
};

// ═══════════════════════════ Nesneler ═══════════════════════════
// Bal kavanozu: cam, altın bal, kareli bez kapak ipe bağlı. (x, y) kavanozun ortası.
function kavanoz(K, [x, y], k = 1, rot = 0) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  K.rect(-40, -44, 80, 92, 'rgba(236,240,232,0.95)', LW * 0.7, 14);
  K.rect(-34, -26, 68, 68, '#D99A2B', 0, 10);
  K.ell(-16, 4, 7, 22, '#EDBE5A', 0);
  K.rect(-40, -44, 80, 92, null, LW * 0.7, 14);
  // bez kapak
  K.poly([[-50, -46], [50, -46], [42, -66], [0, -74], [-42, -66]], '#C4473A', LW * 0.6);
  for (let i = -2; i <= 2; i++) K.line(i * 18, -48, i * 16, -70, 3, '#F2E6D2');
  K.line(-42, -48, 42, -48, 6, '#E3C27A');
  ctx.restore();
}
// Çay bardağı (elde) + buhar döngüsü
function cayBardak(K, [x, y], t, k = 1, buharVar = true) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.moveTo(-15, -58); ctx.quadraticCurveTo(-5, -35, -13, -5); ctx.lineTo(13, -5); ctx.quadraticCurveTo(5, -35, 15, -58); ctx.closePath();
  K.fs('rgba(240,246,244,0.9)', LW * 0.5);
  ctx.beginPath(); ctx.moveTo(-12, -46); ctx.quadraticCurveTo(-5, -33, -12, -7); ctx.lineTo(12, -7); ctx.quadraticCurveTo(5, -33, 12, -46); ctx.closePath();
  ctx.fillStyle = '#B5482A'; ctx.fill(); ctx.restore();
  if (buharVar) H.buhar(K, x, y - 62 * k, t, { k: 0.7 * k, n: 2, periyot: 2.1, renk: '#FFFFFF' });
}
// Pazar poşeti (elden sarkar): sap noktası h; içinde pırasa ve ekmek
function poset(K, [x, y], k = 1) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  for (const [a, l] of [[-0.25, 120], [-0.12, 135]]) { const ex = Math.sin(a) * l, ey = -Math.cos(a) * l; K.line(-6, 60, -6 + ex, 60 + ey, 16, INK); K.line(-6, 60, -6 + ex, 60 + ey, 10, '#6E9A4E'); }
  K.ell(26, 40, 34, 18, '#D9A55A', LW * 0.5, -0.4);
  K.poly([[-58, 30], [58, 30], [66, 150], [-66, 150]], '#F1EEE6', LW * 0.7);
  K.line(-58, 30, -58, 150, 0); K.line(-30, 50, -26, 140, 3, '#D6D1C4');
  ctx.beginPath(); ctx.moveTo(-34, 30); ctx.quadraticCurveTo(0, -24, 34, 30); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-34, 30); ctx.quadraticCurveTo(0, -24, 34, 30); ctx.lineWidth = 3.5; ctx.strokeStyle = '#F1EEE6'; ctx.stroke();
  ctx.restore();
}
// Yolcu çantası (sedirde duran, kapalı): taban (x, y)
function canta(K, [x, y], k = 1) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.moveTo(-40, -70); ctx.quadraticCurveTo(0, -112, 40, -70); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-40, -70); ctx.quadraticCurveTo(0, -112, 40, -70); ctx.lineWidth = 4; ctx.strokeStyle = '#4A3528'; ctx.stroke();
  K.rect(-90, -76, 180, 76, '#4F6B5E', LW * 0.7, 18);
  K.line(-84, -46, 84, -46, 3, '#3C5248'); K.rect(-14, -54, 28, 14, '#C9A64A', 3, 3);
  ctx.restore();
}
// Katlı yorgan + yastık: (x, y) yorganın alt orta noktası; w genişlik
function yorgan(K, [x, y], k = 1, rot = 0) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  for (let i = 0; i < 3; i++) K.rect(-84, -36 - i * 30, 168, 34, i % 2 ? '#C55A5E' : '#D2696B', LW * 0.6, 14);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) K.circ(-60 + j * 40, -19 - i * 30, 4, '#F2D7B8', 0);
  K.rect(-70, -132, 140, 44, '#F6F1E4', LW * 0.6, 18);   // yastık
  for (let i = 0; i < 6; i++) K.circ(-52 + i * 21, -92, 4, i % 2 ? '#D9603F' : PAL.mustard, 0);
  ctx.restore();
}
// Kol saati (bileğin üstünde): el noktası h, kola göre yön a
function kolSaati(K, h, a, s) {
  const p = [h[0] - Math.cos(a) * 0.17 * s, h[1] - Math.sin(a) * 0.17 * s];
  K.circ(p[0], p[1], 0.07 * s, '#D8D2C2', LW * 0.5); K.circ(p[0], p[1], 0.045 * s, '#F6F1E4', 2);
}

// ═══════════════════════════ Mekân 1: ofis ═══════════════════════════
const OFIS = 'b121_ofis';
const ISIK_O = { ...M.ISIK.gunduz, duvar: '#D7C7A4', bant: '#A88E6A', trim: '#F1EADB', zemin: '#9C7A52', zeminCizgi: '#82633F', k: 0 };
const SAAT_O = [1010, 760];
function panoVeRaf(K) {   // mantar pano (yazısız kâğıtlar) + alçak raf ve saksı
  K.rect(110, 620, 250, 190, '#B98A5A', LW * 0.8, 6);
  for (const [x, y, w, h, r, c] of [[130, 640, 70, 90, -0.06, '#FBF6EC'], [214, 652, 60, 70, 0.05, PAL.mustard], [290, 636, 54, 80, -0.03, '#E7E1D2'], [150, 740, 90, 50, 0.04, '#9FC2B6']]) {
    K.ctx.save(); K.ctx.translate(x + w / 2, y + h / 2); K.ctx.rotate(r); K.rect(-w / 2, -h / 2, w, h, c, LW * 0.4, 2); K.circ(0, -h / 2 + 8, 5, PAL.coral, 0); K.ctx.restore();
  }
  K.rect(-120, 1150, 240, 350, '#8C6A44', LW * 0.8, 6);
  K.rect(-100, 1180, 200, 130, '#9C7A52', LW * 0.5, 4);
  K.poly([[-40, 1072], [40, 1072], [30, 1150], [-30, 1150]], '#C0603A', LW * 0.7);
  for (const [a, l] of [[-0.7, 100], [-0.25, 130], [0.2, 120], [0.65, 95]]) H.yaprak(K, 0, 1080, l, -Math.PI / 2 + a, PAL.green, 1);
}
M.mekanEkle(OFIS, {
  gen: [-600, 1800], dongu: ['martı', 'çay buharı', 'saniye kolu'],
  arka(K, t, { isik }) {
    M.oda(K, { x0: -700, x1: 1900, isik, duvar: 'duz', zemin: 'ahsap' });
    M.pencere(K, 560, 600, 330, 440, { isik, t, manzara: 'istanbul', marti: true });
    M.duvarSaati(K, SAAT_O[0], SAAT_O[1], 48, 15.3 + t / 3600, t);
    panoVeRaf(K);
  },
});

// ═══════════════════════════ Mekân 2: köy evi ═══════════════════════════
const KOY = 'b121_koy';
const ISIK_A = { ...M.ISIK.aksam, duvar: '#D9C9A8', bant: '#8EA59C', trim: '#F0E6D0', zemin: '#866443', zeminCizgi: '#6E5238', gok: '#E39A5E', k: 0 };
const ISIK_G = { ...M.ISIK.gece, duvar: '#B9A88A', bant: '#71877F', trim: '#CFC3A8', zemin: '#6E5236', zeminCizgi: '#5A432C', gok: '#16302F', k: 0, yildiz: 1 };
const PEN = { x: 250, y: 640, w: 270, h: 330 };
const SEDIR = { x0: 30, x1: 1040, ust: 1262 };
const SOBA = { x: 1200 };
const KAPI = { x: -160, y: 790, w: 240, h: 710 };
const LAMBA = [1050, 840];
function manzaraKoy(gece) {
  return (K, x, y, w, h) => {
    const { ctx } = K;
    ctx.fillStyle = gece ? '#203B37' : '#A8875C'; ctx.strokeStyle = INK; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x, y + h * 0.6); ctx.quadraticCurveTo(x + w * 0.3, y + h * 0.4, x + w * 0.6, y + h * 0.58); ctx.quadraticCurveTo(x + w * 0.85, y + h * 0.48, x + w, y + h * 0.54);
    ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = gece ? '#18302D' : '#8C7A4E';
    ctx.beginPath(); ctx.moveTo(x, y + h * 0.8); ctx.quadraticCurveTo(x + w * 0.5, y + h * 0.66, x + w, y + h * 0.78); ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill(); ctx.stroke();
    for (const fx of [0.7, 0.78]) { K.line(x + w * fx, y + h * 0.58, x + w * fx, y + h * 0.32, 5, gece ? '#122422' : '#5E4A36'); K.ell(x + w * fx, y + h * 0.38, 14, 42, gece ? '#1B332F' : '#6F8A50', 3); }
  };
}
function pencereKoy(K, t, gece, isik) {
  const { x, y, w, h } = PEN;
  M.pencere(K, x, y, w, h, { isik, t, manzara: manzaraKoy(gece), marti: false, gunes: gece ? null : 0.93, ay: gece ? 0.62 : null, kayit: true });
  K.rect(x - 24, y + h + 10, w + 48, 22, '#8C6A44', LW * 0.7, 4);
  for (const s of [0, 1]) { const x0 = s ? x + w - 46 : x - 10; K.rect(x0, y - 8, 56, h * 0.62, '#FBF8F1', LW * 0.5, 4); }
  if (!gece) {   // akşam: uzakta eve dönen kuşlar (döngü)
    const { ctx } = K; ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    for (let i = 0; i < 3; i++) { const gx = x + (((t * 26 + i * 90) % (w + 60)) - 30), gy = y + h * (0.25 + 0.07 * i) + 4 * Math.sin(t * 1.4 + i);
      ctx.beginPath(); ctx.moveTo(gx - 12, gy); ctx.quadraticCurveTo(gx - 6, gy - 7, gx, gy); ctx.quadraticCurveTo(gx + 6, gy - 7, gx + 12, gy); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); }
    ctx.restore();
  }
}
function sedir(K) {
  const { x0, x1, ust } = SEDIR;
  for (let i = 0; i < 5; i++) { const xx = x0 + 20 + i * 180; K.rect(xx, ust - 150, 170, 160, i % 2 ? '#B5482A' : '#A33E33', LW * 0.7, 26); K.poly([[xx + 85, ust - 120], [xx + 125, ust - 72], [xx + 85, ust - 24], [xx + 45, ust - 72]], '#E3B34A', 3); }
  K.rect(x0, ust, x1 - x0, 1500 - ust, '#7A5638', LW * 0.8, 6);
  K.rect(x0 - 6, ust - 10, x1 - x0 + 12, 44, '#C0603A', LW * 0.7, 10);
  for (let xx = x0 + 30; xx < x1 - 20; xx += 60) K.poly([[xx, ust + 12], [xx + 18, ust - 2], [xx + 36, ust + 12], [xx + 18, ust + 26]], '#E3B34A', 2);
  for (let xx = x0 + 10; xx < x1; xx += 22) K.line(xx, ust + 34, xx, ust + 54, 3, '#E9D9B8');
}
function soba(K, t) {   // odun sobası + çaydanlık (ateş ve buhar döngü)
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
  K.ell(x, 1140, 54, 34, '#C9CDD0', LW * 0.7); K.poly([[x - 44, 1130], [x - 82, 1104], [x - 86, 1112], [x - 50, 1146]], '#C9CDD0', LW * 0.5);
  K.ell(x, 1090, 30, 22, '#D0573A', LW * 0.6); K.circ(x, 1064, 7, '#D0573A', LW * 0.5);
  H.buhar(K, x + 6, 1052, t, { k: 0.8, n: 2, periyot: 2.3, renk: '#FFFFFF' });
}
function gazLambasi(K, t, yanik) {   // duvar rafında gaz lambası; gece yanık (alev döngüsü, düz renkli ışık)
  const [x, y] = LAMBA;
  K.rect(x - 90, y + 50, 180, 16, '#7A4E2C', LW * 0.6, 4);
  if (yanik) H.isikSeridi(K, [[x - 30, y - 40], [x + 30, y - 40], [x + 120, y + 48], [x - 120, y + 48]], { renk: '#F6E2B0', a: 0.3 });
  K.ell(x, y + 30, 34, 20, '#B5622E', LW * 0.6);
  K.rect(x - 8, y + 2, 16, 14, '#8A8F8C', 3, 3);
  const { ctx } = K;
  ctx.beginPath(); ctx.moveTo(x - 18, y + 4); ctx.quadraticCurveTo(x - 30, y - 30, x - 12, y - 62); ctx.lineTo(x + 12, y - 62); ctx.quadraticCurveTo(x + 30, y - 30, x + 18, y + 4); ctx.closePath();
  K.fs('rgba(236,240,232,0.55)', LW * 0.5);
  if (yanik) H.alev(K, x, y - 4, 0.45, t, { i: 3 });
}
function cerceveFoto(K) {   // duvarda aile fotoğrafı (iki erkek çocuk silüeti, sepya)
  const x = 900, y = 640;
  K.rect(x, y, 120, 140, '#6B4A2E', LW * 0.7, 4); K.rect(x + 14, y + 14, 92, 112, '#D9C7A2', LW * 0.4, 2);
  K.circ(x + 42, y + 56, 13, '#A8906A', 0); K.circ(x + 78, y + 62, 11, '#A8906A', 0);
  K.poly([[x + 24, y + 126], [x + 28, y + 76], [x + 96, y + 80], [x + 100, y + 126]], '#A8906A', 0);
}
function kilim(K) {
  const { ctx } = K;
  K.poly([[60, 1512], [1160, 1512], [1300, 1700], [-80, 1700]], '#A33E33', LW * 0.7);
  ctx.save(); ctx.globalAlpha = 0.65;
  for (let i = 0; i < 7; i++) { const cx = 140 + i * 165; K.poly([[cx, 1556], [cx + 44, 1604], [cx, 1652], [cx - 44, 1604]], '#E3B34A', 3); K.circ(cx, 1604, 10, '#2F7F7A', 0); }
  ctx.restore();
}
function kapiKoy(K, acik, isik, gece) {
  const { x, y, w, h } = KAPI;
  K.rect(x - 16, y - 16, w + 32, h + 16, isik.trim, LW);
  K.rect(x, y, w, h, gece ? '#1E2E2C' : '#E7A86A', LW * 0.5);   // dışarısı (akşam turuncusu / gece)
  const a = clamp01(acik) * 80 * Math.PI / 180, lw = w * Math.cos(a), sk = Math.sin(a);
  K.poly([[x, y], [x + lw, y - 24 * sk], [x + lw, y + h + 18 * sk], [x, y + h]], '#7A5638', LW);
  if (lw > 60) { const q = u => x + lw * u; K.poly([[q(0.15), y + 70], [q(0.85), y + 70 - 16 * sk], [q(0.85), y + 320 - 8 * sk], [q(0.15), y + 320]], '#8C6A44', LW * 0.5); K.poly([[q(0.15), y + 390], [q(0.85), y + 390 - 6 * sk], [q(0.85), y + 640 + 4 * sk], [q(0.15), y + 640]], '#8C6A44', LW * 0.5); }
  K.circ(x + lw * 0.86, y + h * 0.52 + 6 * sk, 13, PAL.mustard, LW * 0.5);
}
M.mekanEkle(KOY, {
  gen: [-700, 1900], dongu: ['soba ateşi ve çaydanlık buharı', 'akşam kuşları / gaz lambası alevi'],
  arka(K, t, { isik, durum }) {
    const gece = !!durum?.gece;
    M.oda(K, { x0: -800, x1: 2000, isik, duvar: 'duz', zemin: 'ahsap' });
    K.rect(-800, 1180, 2800, 320, isik.bant, 0, 0); K.line(-800, 1180, 2000, 1180, 6, '#6E8A82');
    kapiKoy(K, durum?.kapi || 0, isik, gece);
    pencereKoy(K, t, gece, isik);
    cerceveFoto(K);
    gazLambasi(K, t, gece);
    kilim(K);
    sedir(K);
    soba(K, t);
  },
});

// ═══════════════════════════ Dış mekânlar (ekran düzleminde çizilir; kamera ≈ 1x) ═══════════════════════════
// Tepe yolu (köy de şehir de görünmez): gök, iki sıra tepe, kıvrılan toprak yol, kavaklar, ön planda taş duvar ve çimen.
const YOL_Y = x => 1150 + 26 * Math.sin((x + 120) / 260);
function tepeYolu(K, t) {
  const { ctx } = K;
  M.gok(K, -600, -400, 2400, 1700, { isik: { ...M.ISIK.gunduz, gok: '#CFE0DC' }, gunes: 0.62, r: 60 });
  for (let i = 0; i < 3; i++) { const xx = -300 + ((i * 520 + t * (10 + 4 * i)) % 1900); M.bulut(K, xx, 640 + i * 70, 1.0 - i * 0.15, '#FBF6EC'); }
  // uzak tepeler
  ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.lineJoin = 'round';
  ctx.fillStyle = '#A9B98E'; ctx.beginPath(); ctx.moveTo(-600, 980); ctx.quadraticCurveTo(-200, 760, 200, 900); ctx.quadraticCurveTo(560, 1010, 880, 840); ctx.quadraticCurveTo(1200, 720, 1700, 930); ctx.lineTo(1700, 1300); ctx.lineTo(-600, 1300); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#8FA56E'; ctx.beginPath(); ctx.moveTo(-600, 1100); ctx.quadraticCurveTo(-100, 960, 380, 1060); ctx.quadraticCurveTo(800, 1130, 1700, 1010); ctx.lineTo(1700, 1400); ctx.lineTo(-600, 1400); ctx.closePath(); ctx.fill(); ctx.stroke();
  // tarla şeritleri
  for (const [x0, y0, x1, y1] of [[-300, 1080, 120, 1050], [700, 1050, 1200, 1030]]) K.line(x0, y0, x1, y1, 3, '#7E955E');
  // kavak sırası (yolun arkasında)
  for (const x of [80, 140, 900, 960, 1020]) { const y = YOL_Y(x) - 40; K.line(x, y + 30, x, y - 160, 7, '#5E4A36'); K.ell(x, y - 130, 22, 78, '#6F8A50', 3.5); }
  // toprak yol (çukurlu, taşlı)
  ctx.beginPath(); for (let x = -650; x <= 1750; x += 20) { const y = YOL_Y(x) - 24; x === -650 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
  for (let x = 1750; x >= -650; x -= 20) ctx.lineTo(x, YOL_Y(x) + 34);
  ctx.closePath(); ctx.fillStyle = '#C9A877'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  for (const [x, dy, r] of [[-120, 6, 16], [240, 12, 12], [520, 2, 18], [760, 14, 10], [1120, 4, 15], [1400, 10, 12]]) K.ell(x, YOL_Y(x) + dy, r * 2, r * 0.6, '#A98758', 2.5);
  // ön plan: çimen ve taş duvar
  ctx.fillStyle = '#7F9A5E'; ctx.beginPath(); ctx.moveTo(-600, 1190); ctx.quadraticCurveTo(300, 1240, 1700, 1200); ctx.lineTo(1700, 2400); ctx.lineTo(-600, 2400); ctx.closePath(); ctx.fill(); ctx.lineWidth = 4; ctx.stroke();
  for (let i = 0; i < 9; i++) { const x = -40 + i * 140, y = 1500 - (i % 2) * 8; K.ell(x, y, 80, 38, i % 3 ? '#B8B0A0' : '#A69E8E', LW * 0.6); }
  for (let i = 0; i < 8; i++) { const x = 30 + i * 140, y = 1446; K.ell(x, y, 74, 34, i % 2 ? '#C2BAA8' : '#AFA796', LW * 0.6); }
}
// Uçan kuşlar (döngü)
function kuslar(K, t, x0, y0, n = 3) {
  const { ctx } = K;
  for (let i = 0; i < n; i++) {
    const gx = x0 + ((t * 70 + i * 140) % 1500) - 300, gy = y0 + i * 36 + 8 * Math.sin(t * 1.6 + i), k = 1 - 0.15 * i, fl = 6 * Math.sin(t * 8 + i);
    ctx.beginPath(); ctx.moveTo(gx - 18 * k, gy - fl); ctx.quadraticCurveTo(gx - 8 * k, gy - 10 * k, gx, gy); ctx.quadraticCurveTo(gx + 8 * k, gy - 10 * k, gx + 18 * k, gy - fl);
    ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
  }
}
// Koyu cam (içi görünmez; yansıma şeridi doğrusal kayar)
function koyuCam(K, pts, t, i, renk = '#2C4544') {
  const { ctx } = K;
  ctx.save(); K.path(pts); ctx.fillStyle = renk; ctx.fill(); ctx.clip();
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), a = Math.min(...xs), b = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), w = b - a + 120;
  const x = a - 60 + (((t * 40 + i * 37) / w) % 1) * w;
  K.path([[x, y0], [x + 20, y0], [x + 20 - (y1 - y0) * 0.5, y1], [x - (y1 - y0) * 0.5, y1]]); ctx.fillStyle = 'rgba(170,200,192,0.3)'; ctx.fill();
  ctx.restore();
  K.poly(pts, null, LW * 0.7);
}
// Köy minibüsü (yandan, burnu sağda; küçük ölçek). Camlar koyu: şoför ve yolcu görünmez. (x, y) = tekerleklerin zemin ortası.
function minibus(K, [x, y], t, k = 1, egim = 0) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(egim); ctx.scale(k, k);
  const L = 300, top = -150;
  K.ell(0, 2, L / 2 + 20, 8, 'rgba(20,30,28,0.3)', 0);
  const govde = [[-L / 2, -22], [-L / 2, top + 8], [-L / 2 + 10, top], [L / 2 - 60, top], [L / 2 - 8, top + 52], [L / 2, top + 60], [L / 2, -22]];
  ctx.save(); K.path(govde); ctx.clip();
  ctx.fillStyle = '#EFE8D8'; ctx.fillRect(-L / 2 - 10, top - 10, L + 20, 180);
  ctx.fillStyle = '#C0503A'; ctx.fillRect(-L / 2 - 10, -66, L + 20, 14);
  ctx.fillStyle = PAL.mustard; ctx.fillRect(-L / 2 - 10, -52, L + 20, 6);
  ctx.restore();
  K.poly(govde, null, LW * 0.8);
  koyuCam(K, [[L / 2 - 64, top + 10], [L / 2 - 14, top + 56], [L / 2 - 14, -80], [L / 2 - 64, -80]], t, 0);
  for (let i = 0; i < 4; i++) koyuCam(K, [[-L / 2 + 14 + i * 54, top + 14], [-L / 2 + 60 + i * 54, top + 14], [-L / 2 + 60 + i * 54, -80], [-L / 2 + 14 + i * 54, -80]], t, i + 1);
  K.rect(L / 2 - 10, -50, 12, 16, '#F7E7A8', 2.5, 3);
  for (const wx of [-L / 2 + 62, L / 2 - 62]) {
    K.circ(wx, -18, 26, '#2B2F33', LW * 0.7); K.circ(wx, -18, 11, '#B9C0BA', 3);
    const a = -t * 9; K.line(wx + 10 * Math.cos(a), -18 + 10 * Math.sin(a), wx - 10 * Math.cos(a), -18 - 10 * Math.sin(a), 3, '#4A4F57');
  }
  ctx.restore();
}
// Sarı taksi (yandan, burnu sağda). Tepe lambası yazısız; camlar koyu.
function taksi(K, [x, y], t, k = 1) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  K.ell(0, 2, 230, 12, 'rgba(20,30,28,0.3)', 0);
  const govde = [[-215, -40], [-210, -110], [-120, -118], [-70, -190], [90, -190], [150, -118], [205, -104], [215, -40]];
  K.poly(govde, '#F2C230', LW * 0.9);
  K.line(-210, -82, 212, -78, 4, '#C99A1E');
  for (let i = 0; i < 9; i++) K.rect(-100 + i * 22, -84 + (i % 2) * 0, 22, 12, i % 2 ? '#2B2F33' : '#F6F1E4', 0, 0);
  koyuCam(K, [[-108, -122], [-66, -180], [4, -180], [4, -122]], t, 0);
  koyuCam(K, [[16, -122], [16, -180], [84, -180], [136, -122]], t, 1);
  K.line(10, -186, 10, -50, LW * 0.5);
  K.rect(-34, -214, 68, 26, '#F6F1E4', LW * 0.6, 6);
  K.rect(206, -76, 14, 20, '#F7E7A8', 2.5, 3); K.rect(-222, -76, 12, 18, '#D9603F', 2.5, 3);
  for (const wx of [-128, 132]) { K.circ(wx, -38, 40, '#2B2F33', LW * 0.8); K.circ(wx, -38, 17, '#B9C0BA', 3.5); }
  ctx.restore();
}
// Asfaltın bittiği yer: solda asfalt, sağda çukurlu toprak yol (su birikintili). Zemin 1500.
const AS_X = 600;
function asfaltSonu(K, t) {
  const { ctx } = K;
  M.gok(K, -600, -400, 2600, 1500, { isik: { ...M.ISIK.gunduz, gok: '#CFE0DC' }, gunes: 0.3, r: 56 });
  for (let i = 0; i < 3; i++) { const xx = -300 + ((i * 600 + t * (12 + 4 * i)) % 2100); M.bulut(K, xx, 620 + i * 80, 1.0 - i * 0.15, '#FBF6EC'); }
  ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.lineJoin = 'round';
  ctx.fillStyle = '#A9B98E'; ctx.beginPath(); ctx.moveTo(-600, 1150); ctx.quadraticCurveTo(0, 940, 600, 1080); ctx.quadraticCurveTo(1100, 1180, 1900, 1000); ctx.lineTo(1900, 1500); ctx.lineTo(-600, 1500); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (const x of [900, 980, 1060]) { K.line(x, 1300, x, 1110, 7, '#5E4A36'); K.ell(x, 1140, 22, 78, '#6F8A50', 3.5); }
  // zemin: asfalt | toprak
  ctx.fillStyle = '#7F9A5E'; ctx.fillRect(-600, 1290, 2600, 1200);
  K.line(-600, 1290, 2000, 1290, 4);
  ctx.fillStyle = '#5D6A61'; ctx.beginPath(); ctx.moveTo(-600, 1400); ctx.lineTo(AS_X, 1400); for (let i = 0; i <= 8; i++) ctx.lineTo(AS_X + (i % 2 ? 26 : -8), 1400 + i * 32); ctx.lineTo(AS_X + 40, 2400); ctx.lineTo(-600, 2400); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (let x = -560; x < AS_X - 60; x += 150) K.rect(x, 1570, 80, 12, '#E9E4D8', 0, 2);
  ctx.fillStyle = '#B8935E'; ctx.beginPath(); ctx.moveTo(AS_X, 1400); for (let i = 0; i <= 8; i++) ctx.lineTo(AS_X + (i % 2 ? 26 : -8), 1400 + i * 32); ctx.lineTo(AS_X + 40, 2400); ctx.lineTo(2000, 2400); ctx.lineTo(2000, 1400); ctx.closePath(); ctx.fill(); ctx.stroke();
  // çukurlar ve su birikintisi (halka döngüsü), taşlar
  for (const [x, y, rx, ry] of [[720, 1470, 70, 18], [930, 1540, 90, 22], [1160, 1450, 60, 15], [1300, 1580, 80, 20]]) {
    K.ell(x, y, rx, ry, '#8E7048', 3); K.ell(x, y + 2, rx * 0.78, ry * 0.65, '#9FB8B2', 0);
    const u = ((t * 0.7 + x * 0.013) % 1); ctx.save(); ctx.globalAlpha = 0.6 * (1 - u); K.ell(x, y + 2, rx * 0.25 + rx * 0.5 * u, ry * 0.2 + ry * 0.4 * u, null, 2.5); ctx.restore();
  }
  for (const [x, y, r] of [[640, 1520, 14], [820, 1420, 10], [1050, 1500, 16], [1240, 1520, 12], [1420, 1440, 14]]) K.ell(x, y, r * 1.4, r, '#A69E8E', 3);
}
// Şehir kaldırımı: dükkânlar (yazısız), tenteler, sokak lambası, güvercinler (döngü)
function sehir(K, t) {
  const { ctx } = K;
  M.gok(K, -600, -400, 2600, 1500, { isik: { ...M.ISIK.gunduz, gok: '#D6E2DD' }, gunes: null });
  for (let i = 0; i < 2; i++) { const xx = -300 + ((i * 800 + t * 14) % 2100); M.bulut(K, xx, 470 + i * 90, 0.9, '#FBF6EC'); }
  const binalar = [[-420, 220, 360, '#D9B48A'], [-60, 380, 300, '#C9D3C4'], [320, 520, 330, '#E3C9A0'], [840, 900, 360, '#BFCBC0']];
  for (const [x, top, w, c] of binalar) {
    K.rect(x, top, w, 1500 - top, c, LW * 0.8, 0);
    for (let yy = top + 60; yy < 1000; yy += 170) for (let xx = x + 40; xx < x + w - 70; xx += 110) { K.rect(xx, yy, 66, 100, '#E9EEE8', LW * 0.5, 3); K.line(xx + 33, yy, xx + 33, yy + 100, 3, INK); }
  }
  // dükkânlar: tente + vitrin (yazısız)
  const dk = [[-400, PAL.mustard, 'simit'], [-40, PAL.teal, 'tencere'], [340, PAL.coral, 'kumas'], [860, '#7E8460', 'simit']];
  for (const [x, tc, ne] of dk) {
    K.rect(x + 20, 1080, 300, 320, '#E9EEE8', LW * 0.7, 4);
    if (ne === 'simit') for (let i = 0; i < 6; i++) { const cx = x + 80 + (i % 3) * 90, cy = 1230 + Math.floor(i / 3) * 80; K.circ(cx, cy, 30, '#C98A44', LW * 0.5); K.circ(cx, cy, 11, '#E9EEE8', 2); }
    if (ne === 'tencere') for (let i = 0; i < 3; i++) { K.rect(x + 50 + i * 90, 1220, 70, 50, '#B9C0BA', LW * 0.5, 6); K.rect(x + 46 + i * 90, 1212, 78, 12, '#8A8F8C', 3, 4); }
    if (ne === 'kumas') for (let i = 0; i < 4; i++) K.rect(x + 50 + i * 64, 1150, 50, 200, ['#C4473A', '#2F7F7A', PAL.mustard, '#E9DCC0'][i], LW * 0.5, 4);
    ctx.beginPath(); ctx.moveTo(x, 1080); ctx.lineTo(x + 340, 1080); ctx.lineTo(x + 360, 1000); ctx.lineTo(x - 20, 1000); ctx.closePath(); ctx.fillStyle = '#F6F1E4'; ctx.fill();
    ctx.save(); ctx.clip(); for (let i = 0; i < 8; i++) { ctx.fillStyle = tc; ctx.fillRect(x - 20 + i * 48, 990, 24, 100); } ctx.restore();
    ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
    for (let i = 0; i < 8; i++) K.ell(x + 2 + i * 48, 1084, 24, 10, i % 2 ? '#F6F1E4' : tc, 3);
  }
  // kaldırım
  ctx.fillStyle = '#CFC6B4'; ctx.fillRect(-600, 1400, 2600, 1200); K.line(-600, 1400, 2000, 1400, 4);
  for (let x = -600; x < 2000; x += 160) K.line(x, 1400, x - 60, 1800, 3, '#B5AC98');
  K.line(-600, 1560, 2000, 1560, 3, '#B5AC98');
  // sokak lambası
  K.line(760, 1430, 760, 760, 12, INK); K.line(760, 1430, 760, 760, 6, '#4A4F57'); K.rect(720, 740, 80, 30, '#4A4F57', LW * 0.6, 8);
}
function guvercinler(K, t, list) {   // gagalayan güvercinler (baş inip kalkar, döngü)
  for (const [x, y, ph, f] of list) {
    const g = Math.max(0, Math.sin(TAU * (t * 0.9 + ph))) ** 2, { ctx } = K;
    ctx.save(); ctx.translate(x, y); ctx.scale(f, 1);
    K.ell(0, -20, 30, 18, '#8C9599', LW * 0.6); K.poly([[-26, -22], [-46, -30], [-40, -14]], '#6E777B', 3);
    const hx = 26 + 6 * g, hy = -34 + 22 * g; K.line(14, -26, hx, hy, 10, '#8C9599'); K.circ(hx, hy, 11, '#7C8589', LW * 0.5); K.poly([[hx + 9, hy - 2], [hx + 18, hy + 2], [hx + 9, hy + 5]], '#D9A55A', 0);
    K.line(-4, -4, -6, 4, 3, '#C9603A'); K.line(6, -4, 8, 4, 3, '#C9603A');
    ctx.restore();
  }
}

// ═══════════════════════════ Kadraj (iskeletten) ═══════════════════════════
function kadrajP(pozlar, z, cx, ka = 600) {   // pozlar: [[key, p]…]; baş tepesi ekranda ka'da
  let top = 1e9;
  for (const [key, p] of pozlar) { const h = H.eklem(key, p, 'head'); top = Math.min(top, h[1] - 0.6 * p.s); }
  return [z, cx, Math.round(top + (960 - ka) / z)];
}
const ayakta = (key, x, o = {}) => H.kisi(key, { x, y: 1500, s: SC[key], ...POZ.dur, head: { tilt: 0, look: [0, 0] }, ...o });
let OTURAK = 1262;
function oturan(key, x, facing, o = {}) {
  const p = H.otur(key, { x, y: 1500, s: SC[key], facing, lean: 4, kalca: 84, diz: 86, el: true });
  p.y += OTURAK - H.oturak(key, p).y;
  return Object.assign(p, o, { head: { nod: 0, tilt: 0, look: [0, 0], ...(o.head || {}) } });
}

// Yerler (dünya x)
const X = { odef: 380, onec: 575, ohik: 790, necS: 220, yusS: 920, anne0: 595, anne1: 578, yusKapi: 110, yusIc: 330, anneSoba: 760 };

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  {   // sedir yüksekliği: Necmi'nin doğal oturuşu
    const p = H.otur(NE, { x: 0, y: 1500, s: SC[NE], facing: 1, lean: 4 }); OTURAK = Math.round(H.oturak(NE, p).y);
  }
  const tm = {
    cd, cd0, sayac: cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05, cevap: T('d3>') + 0.15,
    k1: T('k1'), yusuf1: T('k1:1'), sehirde: T('k1:5'), arabasi: T('k1:8'), k1s: T('k1>'),
    k2: T('k2'), kirk: T('k2:1'), gunde: T('k2:4'), minibus: T('k2:11'), k2s: T('k2>'),
    k3: T('k3'), taksi: T('k3:2'), girmez: T('k3:3'), minibusten: T('k3:4'), islemez: T('k3:7'), k3s: T('k3>'),
    k4: T('k4'), iner: T('k4:2'), gorur: T('k4:4'), ayni: T('k4:5'), evine: T('k4:7'), doner: T('k4:8'), k4s: T('k4>'),
    k5: T('k5'), koye: T('k5:2'), acelem: T('k5:5'), gece: T('k5:11'), k5s: T('k5>'),
    a1: T('a1'), yarin: T('a1:2'), gidersin: T('a1:3'), a1s: T('a1>'),
    n2: T('n2'), zaten: T('n2:2'), n2s: T('n2>'),
    h1: T('h1'), neden: T('h1:5'), h1s: T('h1>'),
  };
  tm.yolKes = tm.k2 - 0.3; tm.taksiKes = tm.k3 - 0.3; tm.sehirKes = tm.k4 - 0.3; tm.aksamKes = tm.ayni - 0.1;
  tm.geceKes = tm.k5 - 0.12; /* Necmi sahnesine kesme "Ama ben" altyazısından önce */ tm.anneKes = tm.a1 - 0.3; tm.necKes = tm.n2 - 0.25; tm.ofisKes = tm.h1 - 0.3; tm.gece2Kes = cd - 4.6;
  // minibüs: soldan girer, "minibüs"te kadrajın ortasında, sahne sonunda sağ kenara yakın (doğrusal, sürekli)
  tm.bus = { t0: tm.gunde - 1.0, x0: -260, tM: tm.minibus + 0.1, xM: 560 };
  tm.bus.v = (tm.bus.xM - tm.bus.x0) / (tm.bus.tM - tm.bus.t0);
  // taksi: soldan aynı yönde girer, "girmez"de asfaltın bitiminde durur
  tm.tax = { t0: tm.taksiKes, x0: -120, t1: tm.girmez + 0.05, x1: AS_X - 225 };
  // Yusuf şehirde: soldan yürür, "görür"de durur; köy evinde kapıdan girer
  tm.yur = { t0: tm.sehirKes + 0.05, x0: 130, t1: tm.gorur - 0.15, x1: 470 };
  tm.kapiAc = tm.aksamKes + 0.02; tm.gir = { t0: tm.aksamKes + 0.25, x0: X.yusKapi, t1: tm.doner + 0.1, x1: X.yusIc };
  // gece: Necmi saatine bakar ("acelem"); anne yorganla ona yürür ("gece")
  tm.saat1 = tm.acelem - 0.3; tm.anneYur = { t0: tm.gece - 0.3, x0: X.anne0, t1: tm.anneKes - 0.05, x1: X.anne1 };
  tm.birak = tm.gidersin - 0.1;                      // anne yorganı Necmi'nin yanına bırakır
  tm.saat2 = tm.gece2Kes + 0.9;

  const pNec = oturan(NE, X.necS, 1), pYus = oturan(YU, X.yusS, -1), pAn = ayakta(AN, X.anne0), pAn1 = ayakta(AN, X.anne1);
  const K0 = {
    ofis: kadrajP([[DF, ayakta(DF, X.odef)], [NE, ayakta(NE, X.onec)], [HK, ayakta(HK, X.ohik)]], 1.24, 585, 640),
    ofis2: kadrajP([[DF, ayakta(DF, X.odef)], [NE, ayakta(NE, X.onec)], [HK, ayakta(HK, X.ohik)]], 1.28, 590, 640),
    yol: [1.45, 560, 1060], taksi: [1.3, 560, 1340], sehir: [1.18, 470, 1060],
    aksam: kadrajP([[YU, ayakta(YU, X.yusIc)], [AN, ayakta(AN, X.anneSoba)]], 1.0, 450, 690),
    gece: kadrajP([[NE, pNec], [YU, pYus], [AN, pAn]], 0.97, 570, 700),
    anne: kadrajP([[NE, pNec], [AN, pAn1]], 1.38, 400, 640),
    nec: kadrajP([[NE, pNec]], 1.45, 340, 640),
    gece2: kadrajP([[NE, pNec]], 1.2, 380, 680),
    buldum: kadrajP([[HK, ayakta(HK, X.ohik)]], 1.45, 790),
  };
  tm.K0 = K0;
  const it = (k, f = 1.025, dx = 0, dy = 0) => [k[0] * f, k[1] + dx, k[2] + dy];
  const film = H.sahneler([
    { id: 'ofis', t0: 0, dunya: 'ofis', cam: [[0, ...K0.ofis]], itme: [1.05, -10, 6] },
    { id: 'yol', t0: tm.yolKes, dunya: 'yol', cam: [[0, ...K0.yol]], itme: [1.06, 30, 30] },
    { id: 'taksi', t0: tm.taksiKes, dunya: 'taksi', cam: [[0, ...K0.taksi]] },
    { id: 'sehir', t0: tm.sehirKes, dunya: 'sehir', cam: [[0, ...K0.sehir]], itme: [1.04, 60, 0] },
    { id: 'aksam', t0: tm.aksamKes, dunya: 'koy', cam: [[0, ...K0.aksam]], itme: [1.04, -20, 0] },
    { id: 'gece', t0: tm.geceKes, dunya: 'koy', cam: [[0, ...K0.gece]], itme: [1.05, -20, 10] },
    { id: 'anne', t0: tm.anneKes, dunya: 'koy', cam: [[0, ...K0.anne]], itme: [1.03, -10, 0] },
    // (10 Ara, bağımsız göz) Necmi tek planı kaldırıldı: aynı kadrajda kesilince anne tek karede kayboluyordu; cevap ikili planda verilir
    { id: 'ofis2', t0: tm.ofisKes, dunya: 'ofis', cam: [[0, ...K0.ofis2], [tm.sayac, ...it(K0.ofis2, 1.02)]] },
    { id: 'gece2', t0: tm.gece2Kes, dunya: 'koy', cam: [[0, ...K0.gece2]] },
    { id: 'buldum', t0: tm.buldum - 0.05, dunya: 'ofis', kisa: true, cam: [[0, ...K0.buldum]] },
    { id: 'cevap', t0: tm.cevap, dunya: 'ofis', cam: [[0, ...K0.ofis], [tm.end - 0.2, ...it(K0.ofis, 1.03)]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef|sert kesme sayısı|zoom/.test(w)) console.error('sahne uyarısı: ' + w);
  // konuşanlar: anlatıcı satırları (k2–k5) kimseye bağlı değil: ağız oynamaz, balon kuyruksuz
  const KIM = { k2: 'anlatici', k3: 'anlatici', k4: 'anlatici', k5: 'anlatici', a1: AN };
  const tlS = { ...tl, lines: tl.lines.map(l => KIM[l.id] ? { ...l, who: KIM[l.id] } : l) };
  return { tm, film, tlS, tlA: { ...tl, lines: [] }, tlD: tlS };
}

// ═══════════════════════════ draw ═══════════════════════════
const YA0 = 1240;
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.008,
  kamera(cam, t, B) {
    const { tm } = S, id = B.sc.id, sc = B.sc;
    if (sc.itme) {   // sahne boyunca doğrusal itme (bekleyişte %3–8)
      const u = clamp01((t - sc.t0) / (sc.t1 - sc.t0));
      cam.zoom *= lerp(1, sc.itme[0], u); cam.cx += sc.itme[1] * u; cam.cy += sc.itme[2] * u;
    }
    if (id === 'taksi') {   // "minibüsten": kamera boş toprak yola doğru sağa kayar (doğrusal)
      const k = tm.K0.taksi, u = clamp01((t - tm.minibusten) / (tm.sehirKes - tm.minibusten));
      Object.assign(cam, { zoom: lerp(k[0], k[0] * 1.06, u), cx: lerp(k[1], k[1] + 460, u), cy: lerp(k[2], k[2] - 10, u) });
    }
    if (id === 'ofis2' && t >= tm.sayac) {   // sayaç: üç yüze doğrusal itme
      const k = tm.K0.ofis2, u = clamp01((t - tm.sayac) / (tm.gece2Kes - tm.sayac));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(k[0] * 1.02), Math.log(k[0] * 1.12), u)), cx: lerp(k[1], k[1] - 6, u), cy: lerp(k[2], k[2] + 14, u) });
    }
    if (id === 'gece2') {   // sayacın son saniyeleri: köy evi, Necmi tek başına; doğrusal itme
      const k = tm.K0.gece2, u = clamp01((t - tm.gece2Kes) / (tm.buldum - tm.gece2Kes));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(k[0]), Math.log(k[0] * 1.1), u)), cx: lerp(k[1], k[1] - 20, u), cy: lerp(k[2], k[2] + 12, u) });
    }
    if (id === 'sehir') {   // Yusuf'u izler (doğrusal kayma)
      const k = tm.K0.sehir, u = clamp01((t - tm.sehirKes) / (tm.aksamKes - tm.sehirKes));
      Object.assign(cam, { zoom: lerp(k[0], k[0] * 1.04, u), cx: lerp(k[1] - 60, k[1] + 40, u), cy: k[2] });
    }
  },
  dunya(K, t, B) {
    const d = B.sc.dunya;
    if (d === 'yol') yolSahne(K, t, S, B);
    else if (d === 'taksi') taksiSahne(K, t, S, B);
    else if (d === 'sehir') sehirSahne(K, t, S, B);
    else if (d === 'koy') koySahne(K, t, S, B);
    else ofisSahne(K, t, S, B);
  },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (YA0 - 185 - 960) / B.cam.zoom]; }
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    if (id === 'yol') H.tag(K, t, tm.kirk - 0.04, tm.gunde + 0.6, B.ekr([300, YOL_Y(300) - 120]), '40 km', PAL.mustard, INK, 50);
    sayac(K, t, tm.cd, { dur: ep.cdSure || 10 });
    if (t < tm.end && !(t >= tm.sayac + 0.05 && t < tm.buldum - 0.05)) H.altyazi(K, S.tlS, t, B.cam, kb, { y: YA0, split: { k2: 4, k5: 5, h1: 4, d4: 5 } });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

// "SEN DE DÜŞÜN!" sayacı (115/118 ile aynı yerleşim)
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

// ═══════════════════════════ Ofis (bugün) ═══════════════════════════
function ofisSahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tlD = S.tlD;
  M.mekanCiz(K, OFIS, 'arka', t, { isik: ISIK_O });
  const sayacta = t >= tm.sayac && t < tm.buldum - 0.05;
  const NH = [X.onec, 900], DH = [X.odef, 830], HH = [X.ohik, 820];

  // ——— Necmi: köyden gelen bal kavanozu iki elinde ———
  const np = ayakta(NE, X.onec, { expr: IF.keyif });
  const nO = { heads };
  let jar = [X.onec + 4, 1250];
  if (id === 'ofis') {   // kare 0: kavanoz elde; 0,3 sn'de kaldırıp gösterir, "Yusuf"ta kavanoza bakar, "arabası"nda Hikmet Bey'e döner
    const u = ease.enter(seg(t, 0.3, 0.45)), d = ease.state(seg(t, tm.arabasi - 0.3, 0.4));
    jar = [X.onec + 4, 1250 - 18 * u + 18 * d];
    np.head.look = t < tm.yusuf1 - 0.1 ? bak(NE, np, DH) : t < tm.arabasi - 0.3 ? bak(NE, np, jar) : bak(NE, np, HH);
    np.expr = t < tm.arabasi - 0.3 ? IF.keyif : IF.sitem;
  }
  if (id === 'ofis2' || id === 'cevap') {
    np.expr = IF.sitem; np.head.look = bak(NE, np, HH);
    if (sayacta) {   // sayaç: kavanozu kaldırıp bakar, iç çeker; sonra pencereye bakar
      const c0 = tm.sayac, kal = pIn(t, c0 + 1.2, c0 + 4.4, 0.45, 0.45);
      jar = [X.onec + 4, 1250 - 16 * kal];
      np.head.look = t < c0 + 1.0 ? bak(NE, np, HH) : t < c0 + 4.6 ? bak(NE, np, jar) : [0.45, -0.22];
      np.expr = t < c0 + 4.6 ? IF.bezgin : IF.dusun;
    }
  }
  if (id === 'buldum') jar = [X.onec + 4, 1250];
  nO.L = [[jar[0] - 46, jar[1] + 10], 1, 'A']; nO.R = [[jar[0] + 46, jar[1] + 10], 1, 'A'];

  // ——— Defne ———
  const dp = ayakta(DF, X.odef, { expr: IF.tebessum });
  const dO = { heads };
  dp.head.look = bak(DF, dp, jar);
  if (id === 'ofis' && t > tm.sehirde) dp.head.look = bak(DF, dp, NH);
  if (id === 'ofis2' || id === 'cevap') { dp.head.look = bak(DF, dp, NH); dp.expr = IF.merak; }
  if (sayacta) {   // Defne düşünür: sağ el çenede (dış kol değil, POZ.dusun), sonra yukarı bakar
    const c0 = tm.sayac; Object.assign(dp, POZ.dusun); dp.expr = IF.dusun;
    dp.head.look = t < c0 + 3.0 ? [0.3, -0.25] : [0.1 * Math.sin(TAU * (t - c0) / 3.6), -0.18];
  }

  // ——— Hikmet (çay bardağı) ———
  const hp = ayakta(HK, X.ohik, { expr: IF.merak });
  const hO = { heads };
  const CAY = [X.ohik + 104, 1196];
  hO.R = [CAY, 1, 'B'];
  hp.head.look = bak(HK, hp, id === 'ofis' && t < tm.sehirde ? jar : NH);
  if (id === 'ofis2' || id === 'cevap') {
    hp.expr = t < tm.h1s ? IF.merak : IF.dusun;
    if (t < tm.h1s + 0.2) H.onayla(hp, t, tm.neden - 0.05, 1, 0.42);   // "neden": başıyla Necmi'ye sorar (kol Necmi'nin başına uzanmaz)
    if (sayacta) {
      const c0 = tm.sayac; hp.expr = IF.dusun;
      hp.head.look = t < c0 + 2.2 ? [-0.25, -0.2] : [-0.1 + 0.1 * Math.sin(TAU * (t - c0) / 3.4), 0.06];
      const hh = H.eklem(HK, hp, 'head'), cene = [hh[0] - 6, hh[1] + 0.6 * hp.s];
      hO.L = [kar(H.elYeri(HK, hp, 'L', 'asagi'), cene, W(t, c0 + 0.6, 0.45)), 1, 'A'];
    }
  }
  if (id === 'buldum') { hp.expr = IF.gulus; hp.head.look = [0, -0.1]; hO.L = [H.elYeri(HK, hp, 'L', 'yukari'), W(t, tm.buldum - 0.05, 0.25), 'B']; }
  hp.y -= H.buldumHop(t, tm.buldum, 46);

  // ——— Çizim (Defne → Hikmet → Necmi önde) ———
  oyna(K, t, tlD, DF, dp, dO);
  const hc = oyna(K, t, tlD, HK, hp, hO);
  cayBardak(K, [hc.handR[0] + 2, hc.handR[1] + 44], t, 1.6); hc.tut('R');
  const nc = oyna(K, t, tlD, NE, np, nO);
  kavanoz(K, jar, 1); nc.tut('L'); nc.tut('R');
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem(HK, hp, 'head'), { son: tm.proof, k: hp.s / 245 });
}

// ═══════════════════════════ Tepe yolu: tek minibüs uzaktan geçer ═══════════════════════════
function yolSahne(K, t, S) {
  const { tm } = S;
  tepeYolu(K, t);
  kuslar(K, t, 200, 700);
  const b = tm.bus, x = b.x0 + b.v * Math.max(0, t - b.t0);
  if (t >= b.t0 && x < 1500) {
    const y = YOL_Y(x) + 6, eg = Math.atan(26 / 260 * Math.cos((x + 120) / 260)) * 0.8;
    H.puf(K, x - 170, y - 20, t, { k: 0.7, n: 3, periyot: 0.8, yon: Math.PI, yol: 110, kalk: 30, renk: '#D8C29A' });
    minibus(K, [x, y + 2 * Math.sin(t * 17)], t, 1, eg);
  }
}
// ═══════════════════════════ Asfaltın bittiği yer: taksi durur ═══════════════════════════
function taksiSahne(K, t, S) {
  const { tm } = S, x = tm.tax;
  asfaltSonu(K, t);
  kuslar(K, t, 700, 720, 2);
  const u = clamp01((t - x.t0) / (x.t1 - x.t0)), q = 1 - (1 - u) * (1 - u);   // sabit yavaşlama: girişte ~minibüs hızı, durakta 0
  const geri = ease.state(seg(t, tm.minibusten - 0.1, 1.7));   // "minibüsten": taksi geri geri çekilir
  const tx = lerp(x.x0, x.x1, q) - 620 * geri;
  if (t >= x.t1 - 0.05) H.puf(K, tx - 230, 1452, t, { k: 0.5, n: 3, periyot: 0.9, yon: Math.PI, yol: 80, kalk: 24 });
  taksi(K, [tx, 1490], t, 1);
}
// ═══════════════════════════ Şehir: Yusuf işini görür ═══════════════════════════
function sehirSahne(K, t, S, B) {
  const { tm } = S, { heads } = B;
  sehir(K, t);
  guvercinler(K, t, [[640, 1520, 0, -1], [720, 1560, 0.4, 1], [180, 1600, 0.7, 1]]);
  const W0 = tm.yur;
  let p;
  if (t < W0.t1) p = H.yuru(YU, t, { t0: W0.t0, x0: W0.x0, x1: W0.x1, t1: W0.t1, s: SC[YU] });
  else { p = H.yuru(YU, W0.t1, { t0: W0.t0, x0: W0.x0, x1: W0.x1, t1: W0.t1, s: SC[YU] }); H.onayla(p, t, tm.gorur - 0.05, 1, 0.45); }
  p.expr = IF.keyif; p.head = { ...p.head, look: [0.2, 0] };
  const pel = H.eklem(YU, p, 'pelvis'), el = [pel[0] + 0.12 * p.s, pel[1] + 0.32 * p.s];
  const kalk = t >= tm.gorur - 0.35 ? pIn(t, tm.gorur - 0.35, tm.aksamKes + 0.5, 0.35) : 0;   // "görür": poşeti hafif kaldırıp içine bakar
  const h = [el[0] + 0.06 * p.s * kalk, el[1] - 0.22 * p.s * kalk];
  if (kalk > 0.3) p.head.look = [0.2, 0.35];
  const c = oyna(K, t, S.tlD, YU, p, { heads, R: [h, 1, 'A'] });
  kasket(K, p);
  poset(K, [c.handR[0], c.handR[1] - 4], 0.95); c.tut('R');
}

// ═══════════════════════════ Köy evi: akşam (Yusuf döner), gece (Necmi kalır) ═══════════════════════════
function koySahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tlD = S.tlD;
  const gece = id !== 'aksam';
  const kapi = id === 'aksam' ? ease.enter(seg(t, tm.kapiAc, 0.4)) * (1 - ease.state(seg(t, tm.doner + 0.3, 0.45))) : 0;
  M.mekanCiz(K, KOY, 'arka', t, { isik: gece ? ISIK_G : ISIK_A, durum: { gece, kapi } });

  if (id === 'aksam') {
    // anne sobanın başında; kapı açılınca döner, gülümser
    const ap = ayakta(AN, X.anneSoba, { expr: IF.notr });
    const don = t > tm.kapiAc + 0.35;
    ap.head.look = don ? [-0.55, 0] : [0.4, 0.15]; ap.expr = don ? IF.sevgi : IF.notr;
    const aO = { heads };
    oyna(K, t, tlD, AN, ap, aO); yazma(K, ap);
    // Yusuf kapıdan girer (yandan, sağa), poşet elde; durunca anneye bakar
    const G = tm.gir;
    const yp = t < G.t1 ? H.yuru(YU, Math.max(t, G.t0), { t0: G.t0, x0: G.x0, x1: G.x1, t1: G.t1, s: SC[YU] }) : H.yuru(YU, G.t1, { t0: G.t0, x0: G.x0, x1: G.x1, t1: G.t1, s: SC[YU] });
    yp.expr = IF.tebessum; yp.head = { ...yp.head, look: [0.3, 0] };
    const pel = H.eklem(YU, yp, 'pelvis'), el = [pel[0] + 0.12 * yp.s, pel[1] + 0.32 * yp.s];
    const c = oyna(K, t, tlD, YU, yp, { heads, R: [el, 1, 'A'] });
    kasket(K, yp);
    poset(K, [c.handR[0], c.handR[1] - 4], 0.95); c.tut('R');
    return;
  }

  // ——— gece: Necmi sedirin solunda (sağa dönük), çantası yanında; Yusuf sağda çayıyla; anne yorganla ———
  // Anne yorganı "gidersin"de Necmi'nin kucağına verir (elden ele); Necmi sonra yorganı kucağında tutar.
  const yusVar = id === 'gece', anneVar = id === 'gece' || id === 'anne';
  const np = oturan(NE, X.necS, 1, { expr: IF.notr });
  const nO = { heads };
  const npel = H.eklem(NE, np, 'pelvis'), nkn = H.eklem(NE, np, 'kneeR');
  const KUCAK = [lerp(npel[0], nkn[0], 0.6), npel[1] - 0.06 * np.s];   // yorganın kucaktaki alt orta noktası
  let saatU = 0;
  if (id === 'gece') saatU = pIn(t, tm.saat1, tm.gece - 0.2, 0.3, 0.3);
  if (id === 'gece2') saatU = pIn(t, tm.saat2, tm.saat2 + 1.6, 0.3, 0.35);
  const nk = H.eklem(NE, np, 'neck');
  if (saatU > 0.01) {
    nO.R = [[nk[0] + 0.42 * np.s, nk[1] + 0.5 * np.s], saatU, 'A'];
    np.head.look = [0.5 * saatU, 0.55 * saatU]; np.head.tilt = 8 * saatU; np.expr = IF.kaygi;
  }
  if (id === 'gece' && t > tm.gece - 0.2) { np.head.look = bak(NE, np, [X.anne1, 900]); np.expr = IF.kaygi; }
  if (id === 'anne') { np.head.look = bak(NE, np, [X.anne1, 880]); np.expr = t < tm.gidersin ? IF.kaygi : IF.bezgin; }
  if (id === 'nec') { np.head.look = [0.45, -0.05]; np.expr = IF.bezgin; }
  if (id === 'gece2' && saatU < 0.01) { np.head.look = t < tm.saat2 ? [0.35, 0.05] : [-0.5, -0.25]; np.expr = t < tm.saat2 + 1.9 ? IF.bezgin : IF.dusun; }

  const yp = oturan(YU, X.yusS, -1, { expr: IF.keyif });
  const yO = { heads };
  const yk = H.eklem(YU, yp, 'neck');
  const yud = pIn(t, tm.geceKes + 0.6, tm.geceKes + 1.5, 0.35, 0.35);
  yO.R = [[yk[0] - 0.4 * yp.s, yk[1] + 0.75 * yp.s - 0.18 * yp.s * yud], 1, 'A'];
  yp.head.look = t > tm.gece - 0.3 ? bak(YU, yp, [X.anne1, 900]) : bak(YU, yp, [X.necS, 900]);
  if (t > tm.acelem && t < tm.gece) yp.expr = IF.tebessum;

  // anne ve yorgan
  let ap = null, aO = { heads }, yrg = null, aTut = 0, nTut = 0;
  if (anneVar) {
    const A = tm.anneYur;
    if (t >= A.t0) {
      ap = H.yuru(AN, Math.min(t, A.t1), { t0: A.t0, x0: A.x0, x1: A.x1, t1: A.t1, s: SC[AN] });
      ap.expr = t < tm.gidersin ? IF.sevgi : IF.tebessum; ap.head = { ...ap.head, look: [0.25, 0.1] };
    } else {
      ap = ayakta(AN, A.x0, { expr: IF.tebessum });
      ap.head.look = t < tm.acelem + 0.2 ? bak(AN, ap, [X.yusS, 950]) : bak(AN, ap, [X.necS, 950]);
    }
    const pel = H.eklem(AN, ap, 'pelvis'), f = ap.view === 'side' ? (ap.facing || 1) : 0;
    const elde = [pel[0] + f * 0.42 * ap.s, pel[1] + 0.02 * ap.s];
    const v = id === 'anne' ? H.elVer(t, tm.birak, elde, KUCAK, { uzat: 0.36, ortak: 0.2, cek: 0.4 }) : null;
    yrg = v ? v.p : elde;
    if (id === 'anne') yrg = [yrg[0], yrg[1] - 30 * pIn(t, tm.zaten - 0.3, tm.ofisKes + 0.3, 0.3)];   // "zaten": Necmi yorganı hafif kaldırır
    aTut = v ? v.verW : 1; nTut = v ? v.alW : 0;
    const tutus = [yrg[0] + (f ? -f * 62 : 60), yrg[1] - 50];
    aO.R = [tutus, aTut, 'A'];
    if (!f) aO.L = [[yrg[0] - 60, yrg[1] - 50], 1, 'A'];
    if (nTut > 0.01) nO.R = [[yrg[0] - 40, yrg[1] - 56], nTut, 'A'];
  } else {
    yrg = KUCAK; nTut = 1;
    if (saatU < 0.01) nO.R = [[yrg[0] - 40, yrg[1] - 56 - (id === 'nec' ? 30 * pIn(t, tm.zaten - 0.3, tm.ofisKes + 0.3, 0.3) : 0)], 1, 'A'];
    if (id === 'nec') yrg = [yrg[0], yrg[1] - 30 * pIn(t, tm.zaten - 0.3, tm.ofisKes + 0.3, 0.3)];   // "zaten": yorganı hafif kaldırır
  }

  // ——— Çizim ———
  canta(K, [X.necS - 130, OTURAK - 2], 0.9);
  const nc = oyna(K, t, tlD, NE, np, nO);
  if (saatU > 0.01) kolSaati(K, nc.handR, -0.6, np.s);
  if (yusVar) {
    const yc = oyna(K, t, tlD, YU, yp, yO); kasket(K, yp);
    cayBardak(K, [yc.handR[0], yc.handR[1] + 36], t, 1.3); yc.tut('R');
  }
  let ac = null;
  if (ap) { ac = oyna(K, t, tlD, AN, ap, aO); yazma(K, ap); }
  yorgan(K, yrg, 0.82);
  if (ac && aTut > 0.5) { ac.tut('R'); if (aO.L) ac.tut('L'); }
  if (nTut > 0.5 && saatU < 0.5) nc.tut('R');
}
