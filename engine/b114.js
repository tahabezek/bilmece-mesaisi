// Bölüm 114 · KAPI DELİĞİ (v4 "hikâye" dili, hikâye bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_114_v5.md).
// Logline: Hikmet Bey'in yaşlı annesinin altın bileziği, evde kimse yokken komodinin üstünden kaybolur; kapı zorlanmamış.
// Anahtar iki kişide: borçlu yeğen Tolga (o gün hiç uğramadığını söyler) ve çiçekleri sulayan kapıcı Hasan. Hasan: "Üçte
// faturayı getirdim, zile bastım, açan olmadı. Kapı deliğinden içeri baktım: salon bomboştu, perdeler de kapalıydı."
// Hikmet Bey bileziği kimin aldığını o an anlar. (Cevap arşivde kalır, kesilir.)
// GÖSTERME: kapı deliğinden bakış açısı yok; Hasan'ın deliğe eğildiği an yok; dairenin dış kapısı hiçbir karede çizilmez.
// Hasan tek başına plan almaz, sayaçta kadrajda değildir; güler yüzlü ve yardımsever çizilir. Kimse ona bakarak "anlamaz".
// Yan karakterler (anne, Tolga, Hasan) cast.js'e dokunulmadan bu dosyada türetilir. Her kare t'nin saf fonksiyonudur;
// Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Yan karakterler (kadroya eklenmez) ═══════════════════════════
const AN = 'b114_anne', TO = 'b114_tolga', HA = 'b114_hasan';
if (!H.CARDS[AN]) {
  const d = H.CARDS.defne, g = H.CARDS.genc;
  // Anne: Hikmet Bey'in annesi, seksenlerinde. Ak saç topuz, okuma gözlüğü, adaçayı yeşili hırka, kahve etek; kısa, hafif kambur.
  H.CARDS[AN] = {
    ...d, key: AN, name: 'Anne', role: "Hikmet Bey'in annesi (yan karakter)", seed: 1141,
    head: { w: 0.96, h: 1.0, ear: 0.12 }, neck: 0.04,
    torso: { ...d.torso, len: 0.74, shoulder: 0.6, hip: 0.7, depth: 0.48, belly: 0.12, color: '#5E7A66', shade: '#4B6352' },
    arm: { ...d.arm, w: 0.16, color: '#5E7A66', shade: '#4B6352' },
    leg: { ...d.leg, upper: 0.37, lower: 0.35, color: '#6A4E3E', shade: '#553E31' },
    shoe: { ...d.shoe, color: '#3A2A24' },
    skin: '#E8B995', skinShade: '#CFA07C', hair: '#DAD5CC',
    eyes: { ...d.eyes, w: 0.18, h: 0.21, lid: 0.24 },
    features: ['cardigan', 'skirt', 'bun', 'glassesReading'], stance: { knee: 5 },
  };
  // Tolga: yeğen, yirmilerinde. Dik siyah saç, antrasit sweatshirt, kot, beyaz spor ayakkabı; elinde telefon. Siluet: ince uzun.
  H.CARDS[TO] = {
    ...g, key: TO, name: 'Tolga', role: 'yeğen (yan karakter)', seed: 1143,
    head: { w: 0.86, h: 1.0, ear: 0.12 },
    torso: { ...g.torso, color: '#3A3F45', shade: '#2C3035' },
    arm: { ...g.arm, color: '#3A3F45', shade: '#2C3035' },
    leg: { ...g.leg, color: '#3E5470', shade: '#31435A' },
    skin: '#D9A27C', skinShade: '#BF8862', hair: '#1E1915',
    features: ['hairSpiky'],
  };
  // Kapıcı Hasan: ellilerinde, tıknaz; geriye taranmış kır şakaklı saç, kalın bıyık, kahve hırka. Siluet: geniş gövde + bıyık.
  H.CARDS[HA] = {
    ...g, key: HA, name: 'Hasan', role: 'kapıcı (yan karakter)', seed: 1147,
    head: { w: 0.98, h: 1.0, ear: 0.13 }, neck: 0.04,
    torso: { ...g.torso, len: 0.9, shoulder: 0.78, hip: 0.72, depth: 0.54, belly: 0.18, color: '#7A5A3E', shade: '#634831' },
    arm: { ...g.arm, upper: 0.42, lower: 0.4, w: 0.2, color: '#7A5A3E', shade: '#634831' },
    leg: { ...g.leg, upper: 0.42, lower: 0.4, w: 0.22, color: '#4A4C50', shade: '#3A3C40' },
    shoe: { ...g.shoe, color: '#2A1E17' },
    skin: '#D69C72', skinShade: '#BB835B', hair: '#3A2E28',
    features: ['cardigan', 'hairSlick', 'greyTemples', 'mustacheThick'],
  };
}
const SC = { hikmet: 250, [AN]: 226, [TO]: 240, [HA]: 242 };
const KEY = { anne: AN, hikmet: 'hikmet', tolga: TO, hasan: HA };

// ═══════════════════════════ Ölçüler (dünya) ═══════════════════════════
const SALON = 'b114_salon';
const X = { anne: 230, hikmet: 600, tolga: 820, hasan: 1040 };
const Y = 1500;
const KOM = { x: 405, ust: 1212, w: 210 };                 // komodin (üst yüzü)
const TABAK0 = [408, KOM.ust - 10];                        // takı tabağının yeri (dantelin üstünde)
const LAMBA = [342, KOM.ust - 8], BARDAK = [474, KOM.ust - 6];
const PEN = { x: 930, y: 610, w: 460, h: 720 };            // pencere + kapalı perdeler
const SAKSI = { x: 1222, y: 1318 };                        // saksı sehpası (üst raf)
const KAFES = { x: 1300, y: 760 };                         // kanarya kafesi (perdenin önünde asılı)
const ISIK = { ...M.ISIK.aksam, duvar: '#C9AE84', bant: '#8C6B48', trim: '#EFE3C8', zemin: '#9C7448', zeminCizgi: '#7F5C38', k: 0 };

// Plan başına kaydırmalar (kesmenin öbür yanında karakter kadraj dışına ya da konuşana yakın durur)
const KAY = {
  kanca: { tolga: 520, hasan: 520 },
  genis: { anne: 150, tolga: -30, hasan: -40 },
  cevap: { anne: 150, tolga: -30, hasan: -40 },
  anne: { hikmet: 420, tolga: 500, hasan: 500 },
  tolga: { anne: -520, hasan: 520 },
  hasan: { anne: -520, tolga: 760, hasan: -210 },
  perde: { anne: -560, tolga: 760, hasan: -210 },
  hikmet: { tolga: 600, hasan: 600 },
  buldum: { tolga: 600, hasan: 600 },
};

const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  ciddi: { brow: 0.02, browTilt: 0.12, eye: 1.0, pupil: 1, curve: 0.04, open: 0, w: 0.9 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  sasir: { brow: 0.11, browTilt: -0.07, eye: 1.24, pupil: 0.8, curve: 0.0, open: 0, w: 0.7 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  kaygi: { brow: 0.06, browTilt: -0.22, eye: 1.05, pupil: 0.9, curve: -0.06, open: 0, w: 0.85 },
  uzgun: { brow: 0.08, browTilt: -0.3, eye: 0.95, pupil: 1, curve: -0.12, open: 0, w: 0.85 },
  kizgin: { brow: -0.04, browTilt: 0.32, eye: 0.95, pupil: 1, curve: -0.08, open: 0, w: 0.85 },
  alingan: { brow: 0.05, browTilt: 0.22, eye: 1.02, pupil: 1, curve: -0.12, open: 0, w: 0.85 },
  sikkin: { brow: 0.0, browTilt: 0.1, eye: 0.82, pupil: 1, curve: -0.04, open: 0, w: 0.85 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.92, pupil: 1, curve: 0.42, open: 0, w: 1.0 },
  emin: { brow: 0.04, browTilt: 0.14, eye: 1.08, pupil: 0.9, curve: 0.08, open: 0, w: 0.85 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
};

// ═══════════════════════════ Nesneler ═══════════════════════════
// Takı tabağı: beyaz porselen, lacivert kenar. ac: 0 yatık (masada), 1 yüzü izleyiciye dönük (elde); içi boş.
function tabak(K, [x, y], k = 1, ac = 0, rot = 0) {
  const { ctx } = K, rx = 52 * k, ry = rx * lerp(0.3, 0.82, ac);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  K.ell(0, ry * 0.25, rx, ry, '#E9E4D8', LW * 0.7 * k);
  K.ell(0, 0, rx, ry, '#FBF8F1', LW * 0.7 * k);
  K.ell(0, 0, rx * 0.86, ry * 0.86, null, 5 * k); ctx.lineWidth = 5 * k; ctx.strokeStyle = '#2F5E9E'; ctx.stroke();
  K.ell(0, ry * 0.08, rx * 0.56, ry * 0.56, '#F2EEE4', 2.5 * k);
  ctx.restore();
}
function cayBardak(K, [x, y], t, k = 1) {   // tabaklı ince belli çay bardağı + buhar (döngü)
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  K.ell(0, 0, 30, 6, '#E9E2D0', LW * 0.5);
  ctx.beginPath(); ctx.moveTo(-15, -58); ctx.quadraticCurveTo(-5, -35, -13, -5); ctx.lineTo(13, -5); ctx.quadraticCurveTo(5, -35, 15, -58); ctx.closePath();
  K.fs('rgba(240,246,244,0.9)', LW * 0.5);
  ctx.beginPath(); ctx.moveTo(-12, -46); ctx.quadraticCurveTo(-5, -33, -12, -7); ctx.lineTo(12, -7); ctx.quadraticCurveTo(5, -33, 12, -46); ctx.closePath();
  ctx.fillStyle = '#B5482A'; ctx.fill(); ctx.restore();
  H.buhar(K, x, y - 62 * k, t, { k: 0.7 * k, n: 2, periyot: 2.1, renk: '#FFFFFF' });
}
function lamba(K, [x, y], k = 1) {   // abajur (yanık); ışık düz renkli bir çokgen
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.save(); ctx.globalAlpha = 0.22; K.poly([[-40, -118], [40, -118], [120, 0], [-120, 0]], '#F6E2A8', 0); ctx.restore();
  K.ell(0, -4, 30, 7, '#8C6A44', LW * 0.6);
  K.poly([[-9, -6], [9, -6], [6, -70], [-6, -70]], '#B88A4A', LW * 0.6);
  K.ell(0, -40, 20, 26, '#C79A55', LW * 0.6);
  K.poly([[-34, -118], [34, -118], [56, -66], [-56, -66]], '#F2D8A0', LW * 0.7);
  K.line(-48, -84, 48, -84, 3, '#E0BD7A');
  ctx.restore();
}
function dantel(K, x, y, w) {   // komodin örtüsü (dantel): tırtıklı kenar
  const { ctx } = K;
  K.poly([[x - w / 2, y - 14], [x + w / 2, y - 14], [x + w / 2 + 8, y + 2], [x - w / 2 - 8, y + 2]], '#FBF8F1', LW * 0.5);
  ctx.beginPath(); for (let i = 0; i <= 12; i++) { const xx = x - w / 2 - 8 + i * (w + 16) / 12; ctx.moveTo(xx + 9, y + 2); ctx.arc(xx, y + 2, 9, 0, Math.PI); }
  ctx.fillStyle = '#FBF8F1'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
}
function komodin(K) {
  const { x, ust, w } = KOM;
  K.rect(x - w / 2 - 10, ust - 4, w + 20, 22, '#8A5A33', LW * 0.8, 5);
  K.rect(x - w / 2, ust + 18, w, 1460 - ust - 18, '#9C6A3E', LW * 0.8, 0);
  for (let i = 0; i < 2; i++) { K.rect(x - w / 2 + 16, ust + 34 + i * 110, w - 32, 94, '#A8764A', LW * 0.6, 6); K.circ(x, ust + 81 + i * 110, 9, PAL.mustard, LW * 0.5); }
  K.rect(x - w / 2 + 6, 1460, 18, 40, '#7A4E2C', LW * 0.6, 0); K.rect(x + w / 2 - 24, 1460, 18, 40, '#7A4E2C', LW * 0.6, 0);
  dantel(K, x, ust - 4, w - 30);
}
function zarf(K, [x, y], rot = 0, k = 1) {   // fatura zarfı (pencereli, yazısız)
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  K.rect(-50, -30, 100, 60, '#F6F3EA', LW * 0.6, 4);
  K.rect(-38, -6, 46, 20, '#DCE6EA', 2.5, 3);
  K.rect(16, -22, 24, 10, '#3E6A80', 0, 2);
  ctx.restore();
}
function telefon(K, [x, y], rot = 0) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  K.rect(-20, -38, 40, 76, '#26292D', LW * 0.6, 8); K.rect(-14, -30, 28, 56, '#4E6C78', 0, 4);
  ctx.restore();
}
function saksilar(K, t) {   // saksı sehpası: iki katlı, sardunya ve sarmaşık
  const { x, y } = SAKSI;
  K.rect(x - 70, y, 140, 16, '#8A5A33', LW * 0.6, 4); K.rect(x - 70, y + 92, 140, 14, '#8A5A33', LW * 0.6, 4);
  K.line(x - 58, y + 16, x - 64, 1500, 10, '#7A4E2C'); K.line(x + 58, y + 16, x + 64, 1500, 10, '#7A4E2C');
  for (const [dx, dy, L] of [[-30, 0, 1], [32, 92, 0.8]]) {
    const px = x + dx, py = y + dy;
    for (const [a, l] of [[-0.6, 90], [-0.2, 120], [0.25, 110], [0.7, 80]]) H.yaprak(K, px, py - 50, l * L, -Math.PI / 2 + a, PAL.green, 1);
    if (dy === 0) for (const [fx, fy] of [[-26, -150], [20, -160], [44, -118]]) { K.circ(px + fx, py + fy, 14, '#D9603F', LW * 0.5); K.circ(px + fx, py + fy, 5, PAL.mustard, 0); }
    K.poly([[px - 34, py - 52], [px + 34, py - 52], [px + 26, py], [px - 26, py]], '#C0603A', LW * 0.7);
    K.rect(px - 38, py - 60, 76, 12, '#A85030', LW * 0.6, 3);
  }
  void t;
}
function perde(K) {   // pencere kapalı perdenin arkasında: iki kanat ortada buluşur
  const { x, y, w, h } = PEN, { ctx } = K;
  K.rect(x - 30, y - 22, w + 60, 14, '#6B4A2E', LW * 0.7, 6);
  for (const s of [0, 1]) {
    const x0 = s ? x + w / 2 - 6 : x - 20, x1 = s ? x + w + 20 : x + w / 2 + 6;
    K.rect(x0, y - 10, x1 - x0, h + 10, '#A8443A', LW * 0.8, 4);
    ctx.save(); ctx.globalAlpha = 0.5;
    for (let xx = x0 + 34; xx < x1 - 10; xx += 46) K.line(xx, y + 6, xx + (s ? 6 : -6), y + h - 8, 7, '#8C3730');
    ctx.restore();
    K.rect(x0, y + h - 28, x1 - x0, 28, '#8C3730', LW * 0.6, 3);
  }
  for (let i = 0; i < 9; i++) K.circ(x - 10 + i * (w + 20) / 8, y - 14, 8, PAL.mustard, 3);
}
function kafes(K, t) {   // kanarya kafesi; kuş iki tünek arasında sekiyor (döngü, 1,6 sn)
  const { x, y } = KAFES, { ctx } = K;
  K.line(x, 300, x, y - 120, 4, INK);
  ctx.beginPath(); ctx.moveTo(x - 70, y - 40); ctx.quadraticCurveTo(x - 70, y - 120, x, y - 120); ctx.quadraticCurveTo(x + 70, y - 120, x + 70, y - 40); ctx.closePath();
  ctx.fillStyle = 'rgba(255,250,235,0.18)'; ctx.fill();
  for (let i = 0; i <= 6; i++) { const xx = x - 70 + i * 140 / 6; ctx.beginPath(); ctx.moveTo(xx, y + 80); ctx.lineTo(xx, y - 40); ctx.quadraticCurveTo(xx, y - 120 + Math.abs(xx - x) * 0.9, x, y - 120); ctx.lineWidth = 3; ctx.strokeStyle = '#B08A3A'; ctx.stroke(); }
  K.rect(x - 80, y + 78, 160, 18, '#B08A3A', LW * 0.6, 4);
  K.line(x - 56, y + 10, x - 4, y + 10, 4, '#7A4E2C'); K.line(x + 6, y + 40, x + 58, y + 40, 4, '#7A4E2C');
  const P = 1.6, ph = ((t % P) + P) % P, sol = Math.floor(t / P) % 2 === 0, u = ease.state(clamp01(ph / 0.22));
  const a = sol ? [x - 30, y + 10] : [x + 32, y + 40], b = sol ? [x + 32, y + 40] : [x - 30, y + 10];
  const p = ph < 0.22 ? H.yay(a, b, u, 26) : b, yon = (sol ? 1 : -1);
  K.ell(p[0], p[1] - 16, 16, 13, '#F2CE3A', LW * 0.5);
  K.circ(p[0] + 12 * yon, p[1] - 30, 10, '#F2CE3A', LW * 0.5);
  K.poly([[p[0] + 20 * yon, p[1] - 32], [p[0] + 28 * yon, p[1] - 29], [p[0] + 20 * yon, p[1] - 26]], '#E08A2E', 2);
  K.circ(p[0] + 15 * yon, p[1] - 32, 2.5, INK, 0);
  K.poly([[p[0] - 14 * yon, p[1] - 18], [p[0] - 30 * yon, p[1] - 8], [p[0] - 26 * yon, p[1] - 2]], '#E0B42E', 2);
}
function kanepe(K) {   // duvar dibinde eski kanepe (dantel örtülü)
  K.rect(640, 1180, 300, 180, '#8E6A4E', LW * 0.8, 18);
  K.rect(620, 1300, 340, 120, '#9C7A5A', LW * 0.8, 14);
  K.rect(612, 1260, 40, 160, '#8E6A4E', LW * 0.7, 14); K.rect(928, 1260, 40, 160, '#8E6A4E', LW * 0.7, 14);
  K.line(640, 1420, 640, 1500, 10, '#5A3A22'); K.line(940, 1420, 940, 1500, 10, '#5A3A22');
}
function isleme(K) {   // duvarda çerçeveli kanaviçe
  K.rect(352, 800, 112, 136, '#8A5A33', LW * 0.7, 4); K.rect(366, 814, 84, 108, '#F3EAD6', LW * 0.4, 2);
  K.circ(408, 856, 18, '#C0603A', 2.5); K.circ(390, 884, 12, '#D9603F', 2.5); K.circ(426, 888, 12, '#2F7F7A', 2.5);
}
function hali(K) {   // kırmızı desenli halı
  const { ctx } = K;
  K.poly([[180, 1512], [1260, 1512], [1420, 1700], [40, 1700]], '#A33E33', LW * 0.7);
  K.poly([[230, 1530], [1210, 1530], [1340, 1680], [110, 1680]], null, 4);
  ctx.save(); ctx.globalAlpha = 0.6;
  for (let i = 0; i < 6; i++) { const cx = 300 + i * 170; K.poly([[cx, 1560], [cx + 40, 1605], [cx, 1650], [cx - 40, 1605]], '#E3B34A', 3); }
  ctx.restore();
}

// ═══════════════════════════ Mekân: annenin salonu, akşam ═══════════════════════════
M.mekanEkle(SALON, {
  gen: [-700, 2300], dongu: ['kanaryanın sekmesi', 'çay buharı'],
  arka(K, t, { isik }) {
    M.oda(K, { x0: -800, x1: 2400, isik, duvar: 'cizgili', zemin: 'ahsap' });
    hali(K);
    perde(K);
    isleme(K);
    kanepe(K);
    saksilar(K, t);
    kafes(K, t);
  },
});

// ═══════════════════════════ Kadraj (iskeletten) ═══════════════════════════
const KART_ALT = 565;
function kadraj(ks, kay, z, cx) {
  let top = 1e9;
  for (const k of ks) {
    const key = KEY[k], p = H.kisi(key, { x: X[k] + (kay[k] || 0), y: Y, s: SC[key], ...POZ.dur }), h = H.eklem(key, p, 'head');
    top = Math.min(top, h[1] - 0.66 * p.s);
  }
  return [z, cx, Math.round(top + (960 - KART_ALT) / z)];
}
const IOX = 3460;   // insert dünyası: ekran x + IOX (kamera [1, 4000, 960])

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05, cevap: T('d3>') + 0.15,
    h1: T('h1'), kayb: T('h1:5'), h1s: T('h1>'),
    a1: T('a1'), kapida: T('a1:4'), a1s: T('a1>'),
    h2: T('h2'), iki: T('h2:3'), tolga: T('h2:6'), hasan: T('h2:9'), h2s: T('h2>'),
    t1: T('t1'), amca: T('t1:4'), borc: T('t1:5'), t1s: T('t1>'),
    s1: T('s1'), fatura: T('s1:1'), zile: T('s1:3'), s1s: T('s1>'),
    s2: T('s2'), salon: T('s2:5'), perde: T('s2:7'), s2s: T('s2>'),
    h3: T('h3'), anladim: T('h3:4'), h3s: T('h3>'),
  };
  tm.anneKes = tm.a1 - 0.15; tm.genisKes = tm.h2 - 0.15; tm.tolgaKes = tm.t1 - 0.15;
  tm.hasanKes = tm.s1 - 0.2; tm.perdeKes = tm.s2 - 0.18; tm.hikKes = tm.h3 - 0.2;
  tm.insKes = cd - 4.6; tm.sayac = cd0;
  tm.ver = tm.fatura - 0.05;                          // fatura elden ele
  const K0 = {
    kanca: kadraj(['anne', 'hikmet'], KAY.kanca, 1.3, 415),
    anne: kadraj(['anne'], KAY.anne, 1.45, 300),
    genis: kadraj(['anne', 'hikmet', 'tolga', 'hasan'], KAY.genis, 1.0, 690),
    tolga: kadraj(['hikmet', 'tolga'], KAY.tolga, 1.62, 770),   // (10 Ara, bağımsız göz) Hasan planından ayrışsın: daha sıkı, Tolga'ya kaymış kadraj
    hasan: kadraj(['hikmet', 'hasan'], KAY.hasan, 1.36, 716),
    perde: kadraj(['hikmet', 'hasan'], KAY.perde, 1.16, 800),
    hikmet: kadraj(['anne', 'hikmet'], KAY.hikmet, 1.38, 438),
    buldum: kadraj(['hikmet'], KAY.buldum, 1.45, 600),
  };
  tm.K0 = K0;
  const it = (k, f = 1.025, dx = 0, dy = 0) => [k[0] * f, k[1] + dx, k[2] + dy];
  const film = H.sahneler([
    { id: 'kanca', t0: 0, cam: [[0, ...K0.kanca], [tm.anneKes - 0.1, ...it(K0.kanca, 1.025, 6)]] },
    { id: 'anne', t0: tm.anneKes, cam: [[0, ...K0.anne], [tm.genisKes - 0.1, ...it(K0.anne, 1.02)]] },
    // (10 Ara) ipucu göze sokulmasın: Hasan önce konuşur, Tolga sonra; 'perde' planı, perdeye işaret ve bakış kaldırıldı
    { id: 'genis', t0: tm.genisKes, cam: [[0, ...K0.genis], [tm.hasanKes - 0.1, ...it(K0.genis, 1.03, 10)]] },
    { id: 'hasan', t0: tm.hasanKes, cam: [[0, ...K0.hasan], [tm.tolgaKes - 0.1, ...it(K0.hasan, 1.04)]] },
    { id: 'tolga', t0: tm.tolgaKes, cam: [[0, ...K0.tolga], [tm.hikKes - 0.1, ...it(K0.tolga, 1.025)]] },
    { id: 'hikmet', t0: tm.hikKes, cam: [[0, ...K0.hikmet], [tm.sayac, ...it(K0.hikmet, 1.01)], [tm.insKes - 0.1, ...it(K0.hikmet, 1.06, 20)]] },
    { id: 'ins', t0: tm.insKes, ins: true, cam: [[0, 1, 4000, 960]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...K0.buldum]] },
    { id: 'cevap', t0: tm.cevap, cam: [[0, ...K0.genis], [tm.end - 0.2, ...it(K0.genis, 1.03)]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef|sert kesme sayısı|zoom/.test(w)) console.error('sahne uyarısı: ' + w);
  const KIM = { a1: AN, t1: TO, s1: HA, s2: HA };
  const kim = l => KIM[l.id] ? { ...l, who: KIM[l.id] } : l;
  const tlS = { ...tl, lines: tl.lines.map(kim) };
  const tlA = { ...tl, lines: [] };
  const tlD = { ...tl, lines: tl.lines.map(kim) };
  return { tm, film, tlS, tlA, tlD };
}

// ═══════════════════════════ draw ═══════════════════════════
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.008,
  kamera(cam, t, B) {
    const { tm } = S, id = B.sc.id;
    if (id === 'hikmet' && t >= tm.sayac) {   // sayaç: Hikmet Bey ile annesine doğrusal itme
      const k = tm.K0.hikmet, u = clamp01((t - tm.sayac) / (tm.insKes - tm.sayac));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(k[0]), Math.log(1.44), u)), cx: lerp(k[1], k[1] + 24, u), cy: lerp(k[2], k[2] + 6, u) });
    }
    if (id === 'ins') {
      const u = clamp01((t - tm.insKes) / (tm.buldum - tm.insKes));
      Object.assign(cam, { zoom: Math.exp(lerp(0, Math.log(1.1), u)), cx: 4000, cy: lerp(960, 1010, u) });
    }
  },
  dunya(K, t, B) {
    if (B.sc.id === 'ins') insert(K, t, S);
    else sahne(K, t, S, B);
  },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (YA0 - 185 - 960) / B.cam.zoom]; }
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, { dur: ep.cdSure || 10 });
    // (10 Ara, görüntü düzeltmesi) sayaç başlayınca altyazı sert çıkar: sönerken "SEN DE DÜŞÜN!" etiketiyle üst üste biniyordu
    if (t < tm.end && !(t >= tm.sayac + 0.02 && t < tm.buldum - 0.05)) H.altyazi(K, S.tlS, t, B.cam, kb, { y: YA0, split: { h1: 3, a1: 4, h2: 6, t1: 5, s2: 5, d4: 6 }, kuyruksuz: id === 'ins' });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});
const YA0 = 1240;

// "SEN DE DÜŞÜN!" sayacı (104 ile aynı yerleşim)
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

// ═══════════════════════════ Insert: komodinin üstü (sayacın son saniyeleri) ═══════════════════════════
function insert(K, t, S) {
  const { ctx } = K;
  ctx.save(); ctx.translate(IOX, 0);
  K.rect(-200, -200, 1480, 2400, ISIK.duvar, 0, 0);
  ctx.save(); ctx.globalAlpha = 0.18; for (let x = -200; x < 1300; x += 92) K.line(x, -200, x, 1300, 6, ISIK.bant); ctx.restore();
  // komodinin üst yüzü ve çekmece
  K.rect(-200, 1180, 1480, 60, '#8A5A33', LW, 0);
  K.rect(-200, 1240, 1480, 900, '#9C6A3E', LW, 0);
  K.rect(90, 1290, 900, 260, '#A8764A', LW * 0.8, 12); K.circ(540, 1420, 22, PAL.mustard, LW * 0.6);
  // dantel
  K.poly([[60, 1150], [1020, 1150], [1060, 1196], [20, 1196]], '#FBF8F1', LW * 0.7);
  ctx.beginPath(); for (let i = 0; i <= 18; i++) { const xx = 20 + i * 1040 / 18; ctx.moveTo(xx + 28, 1196); ctx.arc(xx, 1196, 28, 0, Math.PI); }
  ctx.fillStyle = '#FBF8F1'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
  lamba(K, [230, 1168], 2.6);
  cayBardak(K, [860, 1176], t, 2.4);
  tabak(K, [540, 1150], 3.2, 0.1);
  ctx.restore();
  void S;
}

// ═══════════════════════════ Dünya (salon) ═══════════════════════════
const bak = (k, p, q) => { const h = H.eklem(k, p, 'head'); return [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / 420))]; };
const DUSUN_L = { armL: { sh: 18, el: -168 } };   // sol el çenede (POZ.dusun'un aynası)

function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tlD = S.tlD;
  M.mekanCiz(K, SALON, 'arka', t, { isik: ISIK });
  const kay = KAY[id] || {};
  const yer = k => X[k] + (kay[k] || 0);
  const sayacta = t >= tm.sayac && t < tm.buldum - 0.05;
  const HEAD = k => [yer(k), Y - 650];

  // ——— Fatura zarfı: Hasan'ın sol elinde → Hikmet Bey'in sağ eline ———
  const hasanVar = id === 'genis' || id === 'hasan' || id === 'perde' || id === 'cevap';

  // ——— Hikmet ———
  const hp = H.kisi('hikmet', { x: yer('hikmet'), y: Y, expr: IF.kaygi, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  if (sayacta) Object.assign(hp, DUSUN_L);
  const hO = { heads };
  let tab = { p: TABAK0, ac: 0, el: false };
  // kanca: tabağı komodinden alır, boş yüzünü gösterir, geri koyar
  if (id === 'kanca') {
    const HOLD = kar(H.elYeri('hikmet', hp, 'L', 'gogus'), [hp.x - 120, 1130], 0.6);
    const kalk = ease.enter(seg(t, 0.3, 0.45)), koy = ease.state(seg(t, 2.95, 0.5));
    const p = t < 2.95 ? H.yay(TABAK0, HOLD, kalk, 40) : H.yay(HOLD, TABAK0, koy, 30);
    tab = { p, ac: t < 2.95 ? kalk : 1 - koy, el: t < 3.5 };
    const w = 1 - W(t, 3.5, 0.3);
    if (w > 0.01) hO.L = [[p[0] - 46, p[1] + 4], w, 'A'];
    hp.expr = t < tm.kayb ? IF.uzgun : IF.kizgin;
    hp.head.look = bak('hikmet', hp, t < 3.2 ? p : HEAD('anne'));
  }
  if (id === 'anne') hp.head.look = bak('hikmet', hp, HEAD('anne'));
  if (id === 'genis' || id === 'cevap') {
    hp.expr = IF.ciddi;
    hp.head.look = t < tm.tolga - 0.1 ? [0.05, 0.1] : t < tm.hasan - 0.1 ? bak('hikmet', hp, HEAD('tolga')) : bak('hikmet', hp, HEAD('hasan'));
    if (id === 'genis') { const u = pIn(t, tm.iki - 0.3, tm.h2s + 0.1, 0.3); if (u > 0.01) hO.R = [kar(H.elYeri('hikmet', hp, 'R', 'gogus'), H.elYeri('hikmet', hp, 'R', 'yukari'), 0.38), u, 'B']; }
  }
  if (id === 'tolga') { hp.expr = t < tm.borc ? IF.ciddi : IF.dusun; hp.head.look = bak('hikmet', hp, HEAD('tolga')); }
  // fatura: Hasan uzatır, Hikmet alır (iki el en az 5 kare zarfta)
  const A = [yer('hasan') - 120, 1180], Bz = [yer('hikmet') + 92, 1168];
  if (id === 'tolga') hO.R = [[Bz[0] - 60, Bz[1] + 30], 1, 'A'];   // fatura Hikmet'in elinde kalır (Hasan planından süreklilik)
  const v = H.elVer(t, tm.ver, A, Bz, { uzat: 0.4, ortak: 0.2, cek: 0.4 });
  const zarfHik = t >= v.tB;   // Hikmet'te mi
  if (id === 'hasan' || id === 'perde') {
    hp.expr = IF.merak;
    hp.head.look = id === 'perde' && t > tm.perde - 0.1 && t < tm.s2s ? bak('hikmet', hp, [PEN.x + 140, 900]) : bak('hikmet', hp, HEAD('hasan'));
    if (t >= tm.ver - 0.3) hO.R = [zarfHik ? Bz : v.p, zarfHik ? 1 : v.alW, 'A'];
  }
  if (id === 'hikmet') {   // fatura bu planda yok (Hasan'a işaret gibi okunmasın): sağ el serbest
    hp.expr = t < tm.anladim - 0.1 ? IF.dusun : IF.emin;
    hp.head.look = t < tm.anladim - 0.1 ? [0.1, 0.32] : [-0.05, 0.05];
    if (sayacta) {
      const c0 = tm.sayac; hp.expr = IF.dusun;
      hp.head.look = t < c0 + 2.6 ? bak('hikmet', hp, TABAK0) : t < c0 + 4.6 ? [-0.28, -0.16] : [-0.12 + 0.12 * Math.sin(TAU * (t - c0) / 3.2), 0.05];
      const ch = 1 - pIn(t, c0 + 0.4, 1e9, 0.4);   // sol el çeneye (hazır poz), başta aşağıdan gelir
      if (ch > 0.01) hO.L = [H.elYeri('hikmet', hp, 'L', 'asagi'), ch, 'A'];
    }
  }
  if (id === 'buldum') { hp.expr = IF.gulus; hp.head.look = [0, -0.1]; hO.L = [H.elYeri('hikmet', hp, 'L', 'yukari'), W(t, tm.buldum - 0.05, 0.25), 'B']; hO.R = [Bz, 1, 'A']; }
  hp.y -= H.buldumHop(t, tm.buldum, 46);

  // ——— Anne ———
  const ap = H.kisi(AN, { x: yer('anne'), y: Y, s: SC[AN], expr: IF.kaygi, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const aO = { heads };
  const pel = H.eklem(AN, ap, 'pelvis');
  const bilek = [ap.x + 6, pel[1] - 48];
  const ovus = sayacta || id === 'anne' ? 5 * Math.sin(TAU * t / 1.1) : 0;
  aO.L = [bilek, 1, 'A']; aO.R = [[bilek[0] + 18 + ovus, bilek[1] - 6], 1, 'A'];
  ap.head.look = bak(AN, ap, HEAD('hikmet'));
  if (id === 'kanca') { ap.expr = IF.uzgun; ap.head.look = bak(AN, ap, t < 3.2 ? tab.p : HEAD('hikmet')); }
  if (id === 'anne') {
    ap.expr = IF.uzgun; ap.head.look = t < tm.kapida - 0.1 ? [0.55, 0.05] : [0.2, 0.1];
    const ac = pIn(t, tm.kapida - 0.15, tm.a1s + 0.15, 0.3);
    if (ac > 0.01) { aO.R = [kar(aO.R[0], H.elYeri(AN, ap, 'R', 'gogus'), 0.9 * ac), 1, 'B']; aO.L = [kar(bilek, H.elYeri(AN, ap, 'L', 'gogus'), 0.9 * ac), 1, 'B']; }
  }
  if (id === 'genis' || id === 'cevap') ap.head.look = t < tm.tolga ? bak(AN, ap, HEAD('hikmet')) : t < tm.hasan ? bak(AN, ap, HEAD('tolga')) : bak(AN, ap, HEAD('hasan'));
  if (id === 'hikmet') { ap.expr = t < tm.anladim ? IF.kaygi : IF.sasir; ap.head.look = bak(AN, ap, HEAD('hikmet')); }

  // ——— Tolga (telefon) ———
  const tp = H.kisi(TO, { x: yer('tolga'), y: Y, s: SC[TO], expr: IF.sikkin, ...POZ.dur, head: { tilt: 0, look: [0, 0.5] } });
  const tO = { heads };
  const TEL = [tp.x + 40, 1150];
  tO.R = [TEL, 1, 'A']; tO.L = [[TEL[0] - 50, TEL[1] + 10], 1, 'A'];
  let telR = -0.2;
  if (id === 'genis' || id === 'cevap') {
    if (t > tm.tolga - 0.1) { tp.expr = IF.alingan; tp.head.look = bak(TO, tp, HEAD('hikmet')); tO.L = [[TEL[0] - 50, TEL[1] + 10], 1 - W(t, tm.tolga, 0.3), 'A']; }
    if (t > tm.hasan) tp.head.look = bak(TO, tp, HEAD('hasan'));
  }
  if (id === 'tolga') {
    tp.expr = IF.alingan; tp.head.look = bak(TO, tp, HEAD('hikmet'));
    const R0 = H.elYeri(TO, tp, 'R', 'asagi'); tO.R = [[R0[0] - 4, R0[1] - 30], 1, 'A']; telR = 0.1;
    const ac = pIn(t, tm.t1 + 0.05, tm.borc - 0.05, 0.3), gog = pIn(t, tm.borc - 0.05, tm.t1s + 0.3, 0.3);
    const L0 = H.elYeri(TO, tp, 'L', 'asagi');
    const nk = H.eklem(TO, tp, 'neck')[1];   // "Ben": el kendi göğsünün önünde, açık avuç; "Borcum": el göğüste (kol Hikmet'in önüne geçmez)
    tO.L = [ac > 0.01 ? kar(L0, [tp.x - 36, nk + 0.8 * tp.s], ac) : gog > 0.01 ? kar(L0, [tp.x + 6, nk + 0.62 * tp.s], gog) : L0, 1, 'A'];
  }

  // ——— Hasan (fatura; sulama kabı yok: görüntü çiçek sulamayı o güne bağlamasın) ———
  const sp = H.kisi(HA, { x: yer('hasan'), y: Y, s: SC[HA], expr: IF.tebessum, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const sO = { heads };
  let zarfHas = null;
  if (id === 'genis' || id === 'cevap') {
    sp.head.look = t < tm.hasan - 0.05 ? [0.55, 0.42] : bak(HA, sp, HEAD('hikmet'));   // önce saksılara bakar, "Hasan'da" döner
    const L0 = H.elYeri(HA, sp, 'L', 'asagi');
    if (id === 'genis') { sO.L = [[L0[0] + 6, L0[1] - 26], 1, 'A']; zarfHas = { el: true, rot: 1.35 }; }
  }
  if (id === 'hasan' || id === 'perde') {
    sp.head.look = bak(HA, sp, HEAD('hikmet'));
    {   // (10 Ara) "perdeler de kapalıydı": perdeyi göstermez; başını iki yana sallar (plan donuk kalmasın)
      const hs = pIn(t, tm.perde - 0.05, tm.s2s + 0.2, 0.2);
      if (hs > 0.01) { sp.head.look = [sp.head.look[0] + 0.24 * hs * Math.sin(TAU * (t - tm.perde) / 0.66), sp.head.look[1]]; sp.head.tilt = 3 * hs * Math.sin(TAU * (t - tm.perde) / 0.66); }
    }
    if (!zarfHik) { sO.L = [[v.p[0] - 34, v.p[1] + 6], v.verW > 0.01 ? 1 : 0, 'A']; zarfHas = { p: v.p, rot: 0 }; }
    else {
      const sw = pIn(t, tm.salon - 0.2, tm.perde + 0.3, 0.3);   // "salon": açık avuçla odayı gösterir (kol Hikmet'in yüzüne binmez)
      if (sw > 0.01) sO.L = [kar(H.elYeri(HA, sp, 'L', 'asagi'), [sp.x - 120, 1250], 0.9), sw, 'B'];
    }
  }

  // ——— Çizim (arkadan öne: komodin → anne → hikmet → tolga → hasan) ———
  komodin(K);
  lamba(K, LAMBA, 1);
  cayBardak(K, BARDAK, t, 0.9);
  if (!tab.el) tabak(K, tab.p, 1, tab.ac);
  const ac_ = oyna(K, t, tlD, AN, ap, aO);
  ac_.tut('R');
  const hc = oyna(K, t, tlD, 'hikmet', hp, hO);
  if (tab.el) { tabak(K, tab.p, 1, tab.ac, -0.1 * tab.ac); if (hO.L && hO.L[1] > 0.5) hc.tut('L'); }
  if (id === 'genis' && hO.R && hO.R[1] > 0.6) hc.parmak('R', 2, { toplam: 2, ac: 0.42 });
  if (zarfHik && (id === 'hasan' || id === 'tolga' || id === 'perde' || id === 'buldum')) { zarf(K, [hc.handR[0] + 8, hc.handR[1] - 18], -0.12); hc.tut('R'); }
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem('hikmet', hp, 'head'), { son: tm.proof, k: hp.s / 245 });
  const tc = oyna(K, t, tlD, TO, tp, tO);
  telefon(K, [tc.handR[0] - 6, tc.handR[1] - 20], telR); tc.tut('R');
  if (hasanVar) {
    const sc_ = oyna(K, t, tlD, HA, sp, sO);
    if (zarfHas) {
      zarf(K, zarfHas.el ? [sc_.handL[0] - 4, sc_.handL[1] + 16] : zarfHas.p, zarfHas.rot);
      if (sO.L && sO.L[1] > 0.5) sc_.tut('L');
      if (!zarfHas.el && v.alW > 0.85) hc.tut('R');   // elden ele: iki el zarfta
    }
    if (id === 'perde' && sO.R && t > tm.perde) sc_.isaret('R', [PEN.x + 120, 860]);
  }
}
