// Bölüm 132 · TURP GİBİ KULAKLAR (v4 "hikâye" dili, davranışın gizli nedeni, cevapsız tasarım; storyboard: hikayeler/bolum_132_v5.md).
// Logline: Hatice Nine "Kulaklarım turp gibi" der, doktora gitmez; sofrada hiçbir sözü kaçırmaz. Ama yaz akşamı bahçede güneş
// batınca lamba yakılana kadar "Ne dediniz?" diye sorar; sabah namazından sonra, ortalık aydınlanmadan da aynısı olur.
// Kurgu: öğle sofrası (mutfak, gün ışığı) → yaz akşamı bahçe (zaman atlaması: güneş batar, ışık loşlaşır) → kuzen sorar, nine
// "Ne dediniz?" → Defne gaz lambasını yakar (insert) → ışık artar, kuzen çay sorar, nine hemen bardağını uzatır → sabah namazından
// sonra mutfak (loş) → Defne sorar, nine "Ne dediniz?" → Defne kameraya sorar → sayaç (mutfak / lambalı bahçe).
// GÖSTERME (belge):
//  · Nine hiçbir karede konuşanın ağzına eğilerek, dikkatle bakmaz: başı dik, gövdesi eğilmez; bakışı sofrada gezinir.
//  · İşitme cihazı, kulağa götürülen el, "anlamadım" el işareti yok. Yemeni kulakları örter, hiçbir el kulağa gitmez.
//  · Karanlık yüzleri yok etmez: akşam ve sabah ışık yalnız loşlaşır (karartma ≤ 0,26); lamba yanınca ışık açıkça artar.
// Hatice Nine yan karakterdir (`b132_` öneki, kart burada türetilir, cast.js'e dokunulmaz). 115 Zeliha (beyaz yazma, bordo hırka,
// tıknaz), 129 Saniye (petrol eşarp, deve tüyü hırka, gözlük, uzun yüz), 131 anne (kısa kır saç, petrol hırka, gözlük)
// görünüşlerinden ayrı: hardal yemeni (ensede bağlı, çenesi açık), kahve yelek, açık mavi bluz, al yanaklar, gözlüksüz, tespih.
// Kuzen yetişkin yan karakter (`b132_kuzen`). Her kare t'nin saf fonksiyonudur; Math.random yok; anlar kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Karakter kartları (dondurulmuş) ═══════════════════════════
const NI = 'b132_nine', KZ = 'b132_kuzen';
if (!H.CARDS[NI]) {
  const d = H.CARDS.defne, g = H.CARDS.genc;
  // Hatice Nine · yetmişlerinde, orta boylu, dolgun. Baş = 1 U (yuvarlak yüz 1,0 × 0,97), boy ≈ 2,8 U.
  // Palet: yemeni hardal #D9A13B + kiremit/krem çiçek, yelek kahve #5A3F2E, bluz açık mavi #9CC0D2, etek #4A4038,
  // ten #E6B48E, yanak #E39A86, saç kır #CFC9BE. Siluet: ensede bağlı yemeni (çene açık) + yelek + tespih. Çizgi 0,05.
  H.CARDS[NI] = {
    ...d, key: NI, name: 'Hatice Nine', role: "Defne'nin ninesi (yan karakter)", seed: 1321,
    head: { w: 1.0, h: 0.97, ear: 0.1 }, neck: 0.04,
    torso: { ...d.torso, len: 0.8, shoulder: 0.64, hip: 0.72, depth: 0.48, belly: 0.1, color: '#5A3F2E', shade: '#47311F' },
    arm: { ...d.arm, w: 0.16, color: '#9CC0D2', shade: '#80A6BA' },
    leg: { ...d.leg, color: '#4A4038', shade: '#3A322C' },
    shoe: { ...d.shoe, color: '#2E2622' },
    skin: '#E6B48E', skinShade: '#CC9A74', hair: '#CFC9BE', top: '#9CC0D2',
    eyes: { ...d.eyes, w: 0.17, h: 0.19, lid: 0.18 },
    features: ['cardigan', 'skirt'],
  };
  // Kuzen · otuz yaşlarında. Dağınık koyu saç, dikdörtgen gözlük, yeşil gömlek (Kerem'in mavi kapüşonlusundan ayrı).
  H.CARDS[KZ] = {
    ...g, key: KZ, name: 'Kuzen', role: "Defne'nin kuzeni (yan karakter)", seed: 1323,
    head: { w: 0.9, h: 1.0, ear: 0.12 }, neck: 0.07,
    torso: { ...g.torso, len: 0.9, shoulder: 0.7, hip: 0.62, depth: 0.46, belly: 0.03, color: '#4F8A63', shade: '#3F7050' },
    arm: { ...g.arm, w: 0.18, color: '#4F8A63', shade: '#3F7050' },
    leg: { ...g.leg, color: '#3A3F48', shade: '#2D3138' },
    shoe: { ...g.shoe, color: '#2A1E17' },
    skin: '#D9A47C', skinShade: '#BF8A62', hair: '#2E2420',
    eyes: { gap: 0.33, w: 0.17, h: 0.21, y: 0.05 },
    features: ['hairMessy', 'glassesRect'],
  };
}
const SC = { [NI]: 236, defne: 240, [KZ]: 244 };

// Yemeni: ensede bağlı hardal başörtüsü. Başın üstünü ve kulakları örter, alında kır saç perçemi görünür, çene açıktır.
function yemeni(K, p) {
  const c = H.eklem(NI, p, 'head'), { ctx } = K, s = p.s, w = 0.5, h = 0.485;
  const nod = (p.head.nod || 0) * 0.04;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate((p.head.tilt || 0) * Math.PI / 180); ctx.scale(s, s);
  const lw = 0.05;
  // ensedeki uçlar (omuzların ardında, iki yanda kısa)
  for (const sx of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(sx * w * 0.86, h * 0.55); ctx.quadraticCurveTo(sx * w * 1.2, h * 0.95, sx * w * 1.02, h * 1.28); ctx.lineTo(sx * w * 0.74, h * 1.12); ctx.closePath();
    ctx.fillStyle = '#C48C2C'; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  }
  // örtü: başın üstü ve yanları (kulaklar içinde), yüz açıklığı evenodd
  ctx.beginPath();
  ctx.moveTo(0, -h * 1.16);
  ctx.bezierCurveTo(w * 1.02, -h * 1.18, w * 1.24, -h * 0.62, w * 1.18, h * 0.05);
  ctx.quadraticCurveTo(w * 1.14, h * 0.5, w * 0.92, h * 0.72);
  ctx.lineTo(-w * 0.92, h * 0.72);
  ctx.quadraticCurveTo(-w * 1.14, h * 0.5, -w * 1.18, h * 0.05);
  ctx.bezierCurveTo(-w * 1.24, -h * 0.62, -w * 1.02, -h * 1.18, 0, -h * 1.16);
  ctx.closePath();
  ctx.ellipse(0, h * 0.16 + nod, w * 0.84, h * 1.0, 0, 0, TAU, true);
  ctx.fillStyle = '#D9A13B'; ctx.fill('evenodd'); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
  // desen: küçük kiremit ve krem çiçekler (sabit liste)
  ctx.save(); ctx.clip('evenodd');
  for (const [x, y, k] of [[-0.42, -0.42, 0], [-0.08, -0.5, 1], [0.28, -0.44, 0], [0.5, -0.12, 1], [-0.52, -0.1, 1], [0.54, 0.22, 0], [-0.56, 0.24, 0], [0.12, -0.3, 0], [-0.24, -0.28, 1]]) {
    ctx.beginPath(); ctx.arc(x, y, 0.038, 0, TAU); ctx.fillStyle = k ? '#F4EAD2' : '#B8473D'; ctx.fill();
  }
  ctx.restore();
  // alında kır saç perçemi (iki yana taranmış)
  ctx.beginPath(); ctx.ellipse(0, h * 0.16 + nod, w * 0.84, h * 1.0, 0, Math.PI * 1.16, Math.PI * 1.84);
  ctx.quadraticCurveTo(w * 0.18, -h * 0.55 + nod, 0, -h * 0.5 + nod); ctx.quadraticCurveTo(-w * 0.18, -h * 0.55 + nod, -w * 0.84 * Math.cos(Math.PI * 0.16), h * 0.16 + nod - h * Math.sin(Math.PI * 0.16));
  ctx.fillStyle = '#CFC9BE'; ctx.fill(); ctx.lineWidth = lw * 0.5; ctx.strokeStyle = INK; ctx.stroke();
  // ön kenarda ince oya (kiremit)
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI * (1.1 + i * 0.1), x = w * 0.9 * Math.cos(a), y = h * 0.16 + nod + h * 1.06 * Math.sin(a);
    ctx.beginPath(); ctx.arc(x, y, 0.026, 0, TAU); ctx.fillStyle = '#B8473D'; ctx.fill();
  }
  ctx.restore();
}
// Yüz ayrıntısı: al yanaklar, çenede ben, koyu kır kaşlar (ak kaş tende kayboluyor)
function nineYuz(K, p) {
  const c = H.eklem(NI, p, 'head'), { ctx } = K, s = p.s, lk = p.head.look || [0, 0], nod = (p.head.nod || 0) * 0.04;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate((p.head.tilt || 0) * Math.PI / 180); ctx.scale(s, s);
  const ox = lk[0] * 0.06, oy = lk[1] * 0.04 + nod;
  ctx.globalAlpha = 0.55; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 0.26 + ox, 0.2 + oy, 0.085, 0.055, 0, 0, TAU); ctx.fillStyle = '#E3907C'; ctx.fill(); } ctx.globalAlpha = 1;
  ctx.beginPath(); ctx.arc(0.13 + ox, 0.4 + oy, 0.018, 0, TAU); ctx.fillStyle = '#6B4A3A'; ctx.fill();
  ctx.restore();
}
// Tespih: sağ elden sarkan halka; taneler döngüyle kayar (sürekli, sakin). el: dünya noktası
function tespih(K, el, s, t, { kay = 1 } = {}) {
  const { ctx } = K, n = 15, k = s / 236, ph = (t * 0.9 * kay) % 1;
  const L = 74 * k, R = 26 * k;
  const pts = [];
  for (let i = 0; i < n; i++) {
    const u = ((i + ph) / n) % 1, a = u * TAU;
    pts.push([el[0] + Math.sin(a) * R, el[1] + 8 * k + (1 - Math.cos(a)) * 0.5 * L]);
  }
  ctx.save(); ctx.lineWidth = 2.5 * k; ctx.strokeStyle = '#3A2A20'; ctx.beginPath();
  for (let i = 0; i <= n; i++) { const q = pts[i % n]; i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); ctx.restore();
  for (const q of pts) K.circ(q[0], q[1], 6.5 * k, '#8E3B2E', 2.2 * k);
  // imame ve püskül (halkanın dibinde)
  const b = [el[0], el[1] + 8 * k + L];
  K.rect(b[0] - 5 * k, b[1] + 4 * k, 10 * k, 18 * k, '#8E3B2E', 2.2 * k, 3 * k);
  K.line(b[0], b[1] + 22 * k, b[0] - 4 * k, b[1] + 40 * k, 3 * k, '#D9A13B'); K.line(b[0], b[1] + 22 * k, b[0] + 4 * k, b[1] + 40 * k, 3 * k, '#D9A13B');
}

const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.12, open: 0, w: 0.9 },
  emin: { brow: -0.02, browTilt: 0.16, eye: 0.95, pupil: 1, curve: 0.22, open: 0, w: 0.9 },
  sevimli: { brow: 0.05, browTilt: -0.1, eye: 1.0, pupil: 0.95, curve: 0.34, open: 0, w: 0.9 },
  gulus: { brow: 0.05, browTilt: -0.12, eye: 0.7, pupil: 1, curve: 0.7, open: 0, w: 1.1, smileEyes: true },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.08, pupil: 0.9, curve: 0.06, open: 0, w: 0.8 },
  sorgu: { brow: 0.1, browTilt: -0.14, eye: 1.05, pupil: 0.9, curve: 0.1, open: 0, w: 0.85 },
  sirit: { brow: 0.04, browTilt: -0.1, eye: 0.85, pupil: 1, curve: 0.55, open: 0, w: 1.0 },
  kuskulu: { brow: 0.06, browTilt: 0.18, eye: 0.92, pupil: 1, curve: 0.2, open: 0, w: 0.85 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.02, open: 0, w: 0.8 },
};

// Sayaç (sözsüz; "İpucu geliyor" yok): kartın hemen altında tek satır, hap + rozet. Sahneyi karartmaz, yüzlere binmez.
function sayac(K, t, t1, y, dur = 10) {
  const t0 = t1 - dur;
  if (t < t0 - 0.05 || t >= t1) return;
  const { ctx } = K, inU = H.spring(t - (t0 - 0.05), H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, t1 - 0.3, 0.3));
  const left = Math.max(0, t1 - t), n = Math.min(dur, Math.ceil(left - 1e-6)), since = 1 - (left % 1 || 1);
  const pulse = 1 + 0.16 * (1 - ease.enter(clamp01(since / 0.35))), hot = n <= 3, r = 46;
  ctx.font = '900 50px Rubik'; const bw = ctx.measureText('SEN DE DÜŞÜN!').width + 44, tw = bw + 2 * r + 24, x0 = 540 - tw / 2;
  ctx.save(); ctx.translate(540, y); ctx.scale(inU * out, inU * out); ctx.translate(-540, -y);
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

// ═══════════════════════════ Nesneler ═══════════════════════════
function cayBardagi(K, x, y, k = 1, dolu = 1) {   // y: tabağın altı
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.ellipse(0, -4, 30, 8, 0, 0, TAU); K.fs('#E8E2D4', LW * 0.5);
  const yol = () => { ctx.beginPath(); ctx.moveTo(-17, -66); ctx.quadraticCurveTo(-19, -44, -10, -36); ctx.quadraticCurveTo(-19, -18, -13, -8); ctx.lineTo(13, -8); ctx.quadraticCurveTo(19, -18, 10, -36); ctx.quadraticCurveTo(19, -44, 17, -66); ctx.closePath(); };
  yol(); ctx.fillStyle = '#E9EEEA'; ctx.fill();
  if (dolu > 0.01) { ctx.save(); yol(); ctx.clip(); ctx.fillStyle = '#B4521E'; ctx.fillRect(-25, -8 - 54 * dolu, 50, 54 * dolu); ctx.restore(); }
  yol(); ctx.lineWidth = LW * 0.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
// Demlik (önden): (x, y) kulp tutuşu; ang eğim (rad, + saat yönü: ağız sağda aşağı); dönen: ağzın ucu
function demlik(K, [x, y], ang = 0, k = 1) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(k, k);
  // kulp solda (el burada), gövde sağda
  ctx.beginPath(); ctx.moveTo(10, -20); ctx.quadraticCurveTo(-26, -10, 4, 30); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(14, 36); ctx.quadraticCurveTo(10, -30, 62, -34); ctx.quadraticCurveTo(114, -30, 110, 36); ctx.closePath(); K.fs('#E9E4D8', LW * 0.7);
  ctx.beginPath(); ctx.moveTo(108, 10); ctx.lineTo(150, -16); ctx.lineTo(154, -8); ctx.lineTo(112, 26); ctx.closePath(); K.fs('#E9E4D8', LW * 0.6);
  K.rect(40, -46, 44, 14, '#E9E4D8', LW * 0.6, 5); K.circ(62, -52, 7, '#B8473D', LW * 0.5);
  for (const dx of [36, 62, 88]) K.circ(dx, 4, 6, '#B8473D', 0);
  ctx.restore();
  const c = Math.cos(ang), s = Math.sin(ang);
  return [x + (152 * c + 12 * s) * k, y + (152 * s - 12 * c) * k];
}
// Gaz lambası: (x, y) tabanın altı. sise: şişenin kaldırılması (px yukarı). Alev karartmadan sonra ayrıca çizilir (ışık kaynağı).
const lambaGeo = (x, y, sise = 0, k = 1) => ({ tepe: [x, y - (200 + sise) * k], boyun: [x + 22 * k, y - (150 + sise) * k], fitil: [x, y - 92 * k] });
function gazLambasi(K, x, y, { sise = 0, k = 1 } = {}) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  // gövde (gaz haznesi): yeşilimsi cam, içinde gaz
  ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(40, 0); ctx.quadraticCurveTo(58, -30, 34, -60); ctx.lineTo(-34, -60); ctx.quadraticCurveTo(-58, -30, -40, 0); ctx.closePath(); K.fs('#7FA89A', LW * 0.7);
  ctx.save(); ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(40, 0); ctx.quadraticCurveTo(58, -30, 34, -60); ctx.lineTo(-34, -60); ctx.quadraticCurveTo(-58, -30, -40, 0); ctx.closePath(); ctx.clip();
  ctx.fillStyle = '#C9A14A'; ctx.fillRect(-60, -32, 120, 40); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(40, 0); ctx.quadraticCurveTo(58, -30, 34, -60); ctx.lineTo(-34, -60); ctx.quadraticCurveTo(-58, -30, -40, 0); ctx.closePath(); ctx.lineWidth = LW * 0.7; ctx.strokeStyle = INK; ctx.stroke();
  // pirinç bilezik ve fitil düğmesi
  K.rect(-30, -78, 60, 20, '#C9963A', LW * 0.6, 5); K.circ(38, -68, 8, '#C9963A', LW * 0.5);
  // fitil
  K.rect(-6, -92, 12, 14, '#5A4636', 0, 2);
  // cam şişe (kaldırılabilir): şişkin gövde + boyun
  ctx.save(); ctx.translate(0, -sise);
  ctx.beginPath(); ctx.moveTo(-24, -80); ctx.quadraticCurveTo(-46, -120, -24, -150); ctx.lineTo(-14, -200); ctx.lineTo(14, -200); ctx.lineTo(24, -150); ctx.quadraticCurveTo(46, -120, 24, -80); ctx.closePath();
  ctx.globalAlpha = 0.28; ctx.fillStyle = '#F4F1E6'; ctx.fill(); ctx.globalAlpha = 1; ctx.lineWidth = LW * 0.6; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
  ctx.restore();
  return lambaGeo(x, y, sise, k);
}
function kibrit(K, el, ang, yanik, k = 1) {   // el: tutuş; çöp elden yukarı-ileri uzanır; alev karartmadan sonra çizilir
  const L = 46 * k, c = Math.cos(ang), s = Math.sin(ang), u = [el[0] + c * L, el[1] + s * L];
  K.line(el[0], el[1], u[0], u[1], 5 * k, '#E9D9B0'); K.circ(u[0], u[1], 5 * k, yanik ? '#3A2A20' : '#B8473D', 0);
  return u;
}
function kibritKutusu(K, x, y, k = 1) { K.rect(x - 34 * k, y - 20 * k, 68 * k, 20 * k, '#C2412F', LW * 0.6, 3); K.rect(x - 34 * k, y - 20 * k, 68 * k, 7 * k, '#5A3A2A', 0, 2); }
function tabak(K, x, y, k = 1, yemek = null) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.ellipse(0, 0, 58, 16, 0, 0, TAU); K.fs('#FBF8F0', LW * 0.55);
  if (yemek === 'pilav') { ctx.beginPath(); ctx.ellipse(0, -8, 38, 16, 0, Math.PI, 0); ctx.closePath(); K.fs('#F3E8C8', LW * 0.45); }
  if (yemek === 'domates') { for (const dx of [-20, 4, 26]) { ctx.beginPath(); ctx.ellipse(dx, -6, 15, 9, 0, 0, TAU); K.fs('#D9503F', LW * 0.4); } K.line(-30, -10, 34, -12, 4, '#4F8A63'); }
  ctx.restore();
}
function ekmek(K, x, y, k = 1) {   // sepette dilim ekmek
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  for (const [dx, a] of [[-26, -0.25], [0, 0], [26, 0.25]]) { ctx.save(); ctx.translate(dx, -40); ctx.rotate(a); K.rect(-20, -34, 40, 48, '#F2D9A2', LW * 0.5, 14); K.rect(-20, -34, 40, 10, '#C98E52', 0, 8); ctx.restore(); }
  ctx.beginPath(); ctx.moveTo(-60, -30); ctx.lineTo(60, -30); ctx.lineTo(48, 0); ctx.lineTo(-48, 0); ctx.closePath(); K.fs('#B98A4E', LW * 0.6);
  for (let i = 0; i < 4; i++) K.line(-52 + i * 4, -22 + i * 6, 52 - i * 4, -22 + i * 6, 3, '#9C7240');
  ctx.restore();
}
function tencere(K, x, y, t, k = 1) {   // çorba tenceresi (döngü: buhar)
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  K.rect(-62, -70, 124, 70, '#C2412F', LW * 0.7, 10); K.rect(-70, -78, 140, 14, '#A8322E', LW * 0.6, 6);
  K.rect(-84, -60, 22, 12, INK, 0, 5); K.rect(62, -60, 22, 12, INK, 0, 5);
  for (const dx of [-30, 0, 30]) K.circ(dx, -36, 7, '#F4EAD2', 0);
  ctx.restore();
  H.buhar(K, x, y - 86 * k, t, { k: 0.7 * k, n: 2, periyot: 2.6, renk: '#FFFFFF' });
}
function karpuz(K, x, y, k = 1, kesik = 0) {   // tabakta karpuz (kesik: dilim sayısı)
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.ellipse(0, 0, 80, 20, 0, 0, TAU); K.fs('#F4EFE4', LW * 0.5);
  ctx.beginPath(); ctx.arc(0, -10, 56, Math.PI, 0); ctx.closePath(); K.fs('#3F7A4E', LW * 0.7);
  ctx.beginPath(); ctx.arc(0, -10, 46, Math.PI, 0); ctx.closePath(); ctx.fillStyle = '#E2553F'; ctx.fill();
  for (const [dx, dy] of [[-22, -26], [0, -36], [20, -24], [-8, -18], [30, -14]]) K.ell(dx, dy, 3, 5, INK, 0);
  for (let i = 0; i < kesik; i++) { const xx = 60 + i * 26; K.poly([[xx, -4], [xx + 22, -4], [xx + 11, -40]], '#E2553F', LW * 0.5); K.line(xx, -4, xx + 22, -4, 6, '#3F7A4E'); }
  ctx.restore();
}

// ═══════════════════════════ Mekân 1: mutfak (ox 0) ═══════════════════════════
// Öğle sofrası (gün ışığı) ve sabah namazından sonra (loş). Masa ortada; sağda tezgâh ve tüp ocak; tezgâhın sağında pencere.
const MS = { ust: 1238, on: 1296, x0: 170, x1: 910 };              // öğle masası (örtü yere kadar)
const TZ = { ust: 1224, x0: 1150, x1: 1680 };                      // tezgâh (nine sabah arkasında durur)
const MUT = { pen: [1540, 560, 260, 360], sol: [-170, 620, 280, 360] };
const MUT_GUN = { ...M.ISIK.gunduz, duvar: '#E5CC97', bant: '#B98A56', trim: '#F4EAD4', zemin: '#B98E5E', zeminCizgi: '#9C7448', gok: '#CFE3DD' };
const MUT_SAB = { ...M.ISIK.sabah, duvar: '#B9A47E', bant: '#8E6E4A', trim: '#D9CDB4', zemin: '#94744E', zeminCizgi: '#7A5E3E', gok: '#2C4446', gunes: '#EDE6D0', k: 0.3 };
const KOY = (K, x, y, w, h, I) => {   // pencere manzarası: tepe, kavak, ev
  const base = y + h * 0.72, { ctx } = K, kk = I.k > 0.2 ? 0.75 : 0.35;
  ctx.beginPath(); ctx.moveTo(x, base); ctx.quadraticCurveTo(x + w * 0.4, base - 70, x + w, base - 20); ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath();
  ctx.fillStyle = H.mixHex('#7FA35E', I.gok, kk); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  for (const fx of [0.22, 0.3]) { K.ell(x + w * fx, base - 70, 16, 54, H.mixHex('#4F7A45', I.gok, kk), 4); }
  K.rect(x + w * 0.62, base - 64, 64, 46, H.mixHex('#E9DCC2', I.gok, kk), 4, 0); K.poly([[x + w * 0.62 - 8, base - 64], [x + w * 0.62 + 32, base - 92], [x + w * 0.62 + 72, base - 64]], H.mixHex('#B8473D', I.gok, kk), 4);
};
function mutfakArka(K, t, I, { sabah = false } = {}) {
  M.oda(K, { x0: -700, x1: 2400, isik: I, duvar: 'fayans', zemin: 'karo' });
  // pencereler: sol (öğle), sağ (sabah planında)
  for (const [x, y, w, h] of [MUT.sol, MUT.pen]) M.pencere(K, x, y, w, h, { isik: I, t, manzara: KOY, marti: !sabah, gunes: sabah ? null : 0.8 });
  if (sabah) {   // ufukta ince açık bant (henüz doğmamış güneş); sabit
    const [x, y, w, h] = MUT.pen; K.ctx.save(); K.ctx.beginPath(); K.ctx.rect(x, y, w, h); K.ctx.clip();
    K.rect(x, y + h * 0.56, w, h * 0.06, '#4E625C', 0); K.ctx.restore(); K.line(x + w / 2, y, x + w / 2, y + h, LW); K.line(x, y + h * 0.5, x + w, y + h * 0.5, LW);
  }
  // perde (sol pencere)
  K.rect(MUT.sol[0] - 40, 590, 60, 430, '#E9C46A', LW * 0.6, 8); K.rect(MUT.sol[0] + MUT.sol[2] - 20, 590, 60, 430, '#E9C46A', LW * 0.6, 8);
  // raf: kavanozlar (renkli), bakır cezve
  K.rect(250, 640, 560, 20, '#8C5C36', LW * 0.7, 4);
  for (const [x, h, c] of [[290, 90, '#D9603F'], [370, 110, '#E2B13C'], [450, 80, '#7FA35E'], [530, 100, '#F4EFE4'], [610, 86, '#B8473D']]) { K.rect(x - 28, 640 - h, 56, h, H.mixHex(c, '#FFFFFF', 0.15), LW * 0.6, 8); K.rect(x - 30, 640 - h - 14, 60, 16, '#5A4636', LW * 0.5, 4); }
  K.rect(700, 560, 70, 80, '#C9763A', LW * 0.6, 10); K.line(770, 590, 830, 570, 8, INK);
  // duvar saati (döngü: saniye ibresi)
  M.duvarSaati(K, 1200, 600, 58, sabah ? 5.67 + t / 3600 : 12.6 + t / 3600, t);
  // ampul (kablo tavandan; öğle ve sabah yanmıyor)
  K.line(540, -400, 540, 560, 4, INK); K.rect(522, 556, 36, 26, '#4A4F57', LW * 0.5, 4); K.circ(540, 606, 30, '#E9E4D8', LW * 0.6);
  // seccade (sabah: sandalyenin sırtında katlı; öğle: dolabın üstünde katlı)
  if (sabah) { M.sandalye(K, 760, 1500, { w: 120, sirt: 330, yon: 1 }); K.rect(730, 1170, 70, 120, '#8E2A2E', LW * 0.6, 6); K.rect(736, 1184, 58, 92, '#B8473D', 0, 4); K.line(740, 1230, 790, 1230, 4, '#E2B13C'); }
  // tezgâh arkası: tüp ocak ve raf
  K.rect(TZ.x0 + 40, 820, 420, 18, '#8C5C36', LW * 0.6, 4); for (const [x, c] of [[TZ.x0 + 90, '#F4EFE4'], [TZ.x0 + 170, '#9FC9C2'], [TZ.x0 + 250, '#F4EFE4']]) { K.rect(x - 30, 760, 60, 60, c, LW * 0.5, 6); }
}
function tezgahOn(K, t, { alevAcik = true, caydanlik = true } = {}) {
  const { x0, x1, ust } = TZ;
  K.rect(x0 - 10, ust, x1 - x0 + 20, 26, '#D9CDB4', LW, 4);
  K.rect(x0, ust + 26, x1 - x0, 1500 - ust - 26, '#7E8A86', LW, 0);
  for (let i = 0; i < 3; i++) { K.rect(x0 + 20 + i * 172, ust + 50, 152, 200, '#8E9A96', LW * 0.6, 6); K.rect(x0 + 80 + i * 172, ust + 66, 32, 10, '#4A4F57', 0, 4); }
  // tüp ocak (tezgâhın üstünde), döngü: alev + buhar
  const ox = x0 + 440;
  K.rect(ox - 70, ust - 34, 140, 34, '#3A3F44', LW * 0.7, 6); K.circ(ox, ust - 34, 30, '#2A2E33', LW * 0.6);
  if (alevAcik) for (let i = 0; i < 5; i++) { const a = -Math.PI * 0.85 + i * Math.PI * 0.175; const fx = ox + Math.cos(a) * 26; H.alev(K, fx, ust - 36, 0.22, t, { i, guc: 0.8 }); }
  if (caydanlik) {
    K.rect(ox - 50, ust - 150, 100, 110, '#B8473D', LW * 0.7, 16); K.rect(ox - 30, ust - 200, 60, 54, '#C9534A', LW * 0.6, 12); K.rect(ox - 14, ust - 214, 28, 16, INK, 0, 5);
    K.line(ox + 50, ust - 110, ox + 92, ust - 140, 12, INK);
    H.buhar(K, ox + 2, ust - 220, t, { k: 0.75, n: 2, periyot: 2.4, renk: '#FFFFFF' });
  }
}
function masaOn(K, { ust, on, x0, x1 }, renk, desen) {
  const { ctx } = K, acik = 26;
  ctx.beginPath(); ctx.moveTo(x0, ust); ctx.lineTo(x1, ust); ctx.lineTo(x1 + acik, on); ctx.lineTo(x0 - acik, on); ctx.closePath(); K.fs(renk, LW);
  K.rect(x0 - acik, on, x1 - x0 + 2 * acik, 1500 - on + 12, renk, LW, 0);
  ctx.save(); ctx.beginPath(); ctx.rect(x0 - acik, ust, x1 - x0 + 2 * acik, 1520 - ust); ctx.clip();
  desen(ctx, x0 - acik, x1 + acik, ust, 1520);
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(x0, ust); ctx.lineTo(x1, ust); ctx.lineTo(x1 + acik, on); ctx.lineTo(x0 - acik, on); ctx.closePath(); ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.stroke();
  K.line(x0 - acik, on, x1 + acik, on, LW);
  K.rect(x0 - acik, on, x1 - x0 + 2 * acik, 1500 - on + 12, null, LW, 0);
}
const kareliDesen = (ctx, a, b, y0, y1) => { ctx.globalAlpha = 0.5; for (let x = a; x < b; x += 52) { ctx.fillStyle = '#D9603F'; ctx.fillRect(x, y0, 24, y1 - y0); } for (let y = y0 + 20; y < y1; y += 52) { ctx.fillStyle = '#D9603F'; ctx.fillRect(a, y, b - a, 24); } ctx.globalAlpha = 1; };
const muşambaDesen = (ctx, a, b, y0, y1) => { for (let x = a + 30; x < b; x += 90) for (let y = y0 + 34; y < y1; y += 90) { ctx.beginPath(); ctx.arc(x + ((y / 90) % 2) * 45, y, 12, 0, TAU); ctx.fillStyle = '#E2B13C'; ctx.fill(); ctx.beginPath(); ctx.arc(x + ((y / 90) % 2) * 45, y, 5, 0, TAU); ctx.fillStyle = '#B8473D'; ctx.fill(); } };

// ═══════════════════════════ Mekân 2: bahçe (ox 4000), asmanın altında ═══════════════════════════
const BX = 4000;
const BM = { ust: 1238, on: 1296, x0: BX + 120, x1: BX + 950 };
const LAMBA = [BX + 680, BM.ust + 30];
// Işık: A = gün batımı (altın), G = alacakaranlık (loş; lacivert/mor yok), L = lamba yanık gece
const BI_A = { ...M.ISIK.aksam, gok: '#EBAE6E', gunes: '#F8D07E', sehir: '#8E7F66', zemin: '#86A862', k: 0 };
const BI_G = { ...M.ISIK.aksam, gok: '#9C8676', gunes: '#E9C08A', sehir: '#6E6656', zemin: '#6F8A55', k: 0.06 };
const BI_N = { ...M.ISIK.gece, gok: '#2E4442', sehir: '#1E3030', k: 0.1, yildiz: 0.6 };
const KARANLIK = 0.26;     // alacakaranlıkta dünya karartması (yüzler okunur kalır)
function bahceArka(K, t, I, { gunes = 0.9 } = {}) {
  const { ctx } = K;
  M.acikHava(K, { x0: BX - 900, x1: BX + 2100, floorY: 1500, isik: I, zemin: 'cim', gunes, siluet: false, bulutlar: I.yildiz < 0.3, t });
  // uzak tepeler ve kavaklar
  ctx.beginPath(); ctx.moveTo(BX - 900, 1080); ctx.quadraticCurveTo(BX - 200, 900, BX + 500, 1020); ctx.quadraticCurveTo(BX + 1300, 1110, BX + 2100, 960); ctx.lineTo(BX + 2100, 1500); ctx.lineTo(BX - 900, 1500); ctx.closePath();
  ctx.fillStyle = H.mixHex('#7F9A62', I.gok, 0.45); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  // döngü 1: kırlangıçlar (gökte iki kuş sabit hızla geçer)
  if (I.yildiz < 0.3) for (let i = 0; i < 2; i++) { const per = 9 + i * 3, u = ((t / per + i * 0.45) % 1 + 1) % 1, gx = BX - 300 + u * 1800, gy = 640 + i * 70 + 18 * Math.sin(TAU * u * 2); const fl = Math.sin(TAU * t * 3 + i) * 10; ctx.beginPath(); ctx.moveTo(gx - 22, gy - fl); ctx.quadraticCurveTo(gx - 10, gy - 12, gx, gy); ctx.quadraticCurveTo(gx + 10, gy - 12, gx + 22, gy - fl); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); }
  // bahçe duvarı (taş) ve evin köşesi (solda, kapı)
  K.rect(BX - 900, 1130, 3000, 370, H.mixHex('#C9B48E', I.gok, 0.15), LW, 0);
  for (let y = 1130; y < 1500; y += 62) for (let x = BX - 900 + ((y / 62) % 2) * 60; x < BX + 2100; x += 120) K.rect(x, y, 120, 62, null, 3, 6);
  K.rect(BX - 900, 1110, 3000, 26, H.mixHex('#A8936E', I.gok, 0.15), LW * 0.7, 4);
  K.rect(BX - 900, 380, 640, 1120, H.mixHex('#E9DCC2', I.gok, 0.2), LW, 0);
  K.rect(BX - 560, 800, 230, 700, '#8C5C36', LW, 6); K.circ(BX - 360, 1160, 10, '#C9963A', LW * 0.5);
  // asma çardağı: direkler ve kirişler
  for (const x of [BX + 20, BX + 1060]) K.rect(x - 16, 470, 32, 1040, '#7A5634', LW * 0.8, 4);
  K.rect(BX - 300, 450, 1500, 30, '#8C6440', LW * 0.8, 4);
  // asma yaprakları (sabit liste; uçları rüzgârla çok az döner: döngü 2)
  const Y = [[-180, 520], [-60, 560], [60, 510], [160, 580], [260, 520], [380, 570], [500, 515], [610, 575], [720, 520], [840, 565], [950, 515], [1060, 580], [1150, 525], [-120, 470], [320, 470], [700, 470], [1000, 470]];
  for (const [i, [dx, dy]] of Y.entries()) {
    const a = 0.08 * Math.sin(TAU * (t / 3.2 + i * 0.17));
    ctx.save(); ctx.translate(BX + dx, dy); ctx.rotate(a + ((i % 3) - 1) * 0.3);
    ctx.beginPath(); ctx.moveTo(0, -46); ctx.quadraticCurveTo(44, -40, 40, 2); ctx.quadraticCurveTo(26, 40, 0, 50); ctx.quadraticCurveTo(-26, 40, -40, 2); ctx.quadraticCurveTo(-44, -40, 0, -46); ctx.closePath();
    ctx.fillStyle = H.mixHex(i % 2 ? '#5E8A4A' : '#6F9A55', I.gok, 0.12); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
  }
  for (const [dx, dy] of [[110, 610], [560, 600], [900, 612]]) for (let r = 0; r < 4; r++) for (let c = 0; c <= 3 - r; c++) K.circ(BX + dx + (c - (3 - r) / 2) * 18, dy + r * 17, 10, '#7A4E7A', 3);
  // lamba yerine askı çivisi yok: lamba masada
}

// Ön plan: bahçede sardunya saksıları, mutfakta kilim (boş zemini doldurur; t'ye bağlı değil)
function bahceOn(K) {
  for (const [dx, k] of [[60, 1], [330, 0.9], [610, 1.05], [880, 0.95], [1110, 1]]) {
    const x = BX + dx, y = 1720, { ctx } = K;
    for (const [lx, ly, c] of [[-40, -120, '#D9503F'], [0, -150, '#E2553F'], [42, -118, '#D9503F'], [-14, -96, '#C2412F'], [22, -92, '#E2553F']]) {
      K.line(x, y - 90 * k, x + lx * k, y + ly * k + 20, 5, '#4F8A63');
      ctx.beginPath(); ctx.ellipse(x + lx * k - 16 * k, y + ly * k + 20, 26 * k, 20 * k, 0, 0, TAU); K.fs('#5E8A4A', 3);
      K.circ(x + lx * k, y + ly * k, 22 * k, c, 3);
    }
    ctx.beginPath(); ctx.moveTo(x - 60 * k, y - 90 * k); ctx.lineTo(x + 60 * k, y - 90 * k); ctx.lineTo(x + 46 * k, y + 20); ctx.lineTo(x - 46 * k, y + 20); ctx.closePath(); K.fs('#B8643A', LW * 0.7);
    K.rect(x - 64 * k, y - 100 * k, 128 * k, 22 * k, '#C9763A', LW * 0.6, 4);
  }
}
function kilim(K, x0, x1, y0 = 1525, y1 = 1760) {
  const { ctx } = K;
  K.rect(x0, y0, x1 - x0, y1 - y0, '#A8322E', LW * 0.7, 4);
  K.rect(x0 + 18, y0 + 18, x1 - x0 - 36, y1 - y0 - 36, '#C2412F', 3, 2);
  for (let x = x0 + 70; x < x1 - 40; x += 110) { ctx.beginPath(); ctx.moveTo(x, (y0 + y1) / 2 - 50); ctx.lineTo(x + 40, (y0 + y1) / 2); ctx.lineTo(x, (y0 + y1) / 2 + 50); ctx.lineTo(x - 40, (y0 + y1) / 2); ctx.closePath(); K.fs('#E2B13C', 3); K.circ(x, (y0 + y1) / 2, 10, '#2F7F7A', 0); }
  for (let x = x0; x <= x1; x += 22) { K.line(x, y0, x, y0 - 12, 3, '#E9DCC2'); K.line(x, y1, x, y1 + 12, 3, '#E9DCC2'); }
}

// ═══════════════════════════ Oturan kişi (önden; gövde masanın ardında, belden yukarısı görünür) ═══════════════════════════
const oturan = (key, x, ust, o = {}) => {
  const p = H.kisi(key, { x, s: SC[key], ...POZ.dur, ...o });
  const pel = H.eklem(key, p, 'pelvis'); p.y += ust + 0.1 * p.s - pel[1];
  return p;
};
// Mutfak öğle: Defne (sol), nine (orta), kuzen (sağ). Bahçe: kuzen (sol), nine (orta), Defne (sağ).
const OG = { defne: 270, [NI]: 540, [KZ]: 810 };
const BH = { [KZ]: BX + 230, [NI]: BX + 490, defne: BX + 840 };

// ═══════════════════════════ build ═══════════════════════════
const kam = ([wx, wy], [sx, sy], z) => [z, Math.round(wx - (sx - 540) / z), Math.round(wy - (sy - 960) / z)];
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    hn1: T('hn1'), doktor: T('hn1:3'), hn1s: T('hn1>'),
    d1: T('d1'), sofra: T('d1:2'), d1s: T('d1>'),
    d2: T('d2'), gunes: T('d2:4'), d2s: T('d2>'),
    s1: T('s1'), s1s: T('s1>'), hn2: T('hn2'), hn2s: T('hn2>'),
    dl: T('dla'), dls: T('dla>'), s2: T('s2'), cay: T('s2:1'), s2s: T('s2>'),
    dy: T('dlb'), dys: T('dlb>'), d5: T('d5'), yorgun: T('d5:3'), d5s: T('d5>'),
    ds: T('dsb'), dss: T('dsb>'), d7: T('d7'), d7s: T('d7>'), hn4: T('hn4'), hn4s: T('hn4>'), d8: T('d8'), d8s: T('d8>'),
  };
  tm.kes = { aksam: tm.d2 - 0.3, ikili: tm.s1 - 0.25, lamba: tm.dl - 0.25, isik: tm.s2 - 0.3, sabah: tm.ds - 0.3, iki: tm.d7 - 0.3, defne: tm.d8 - 0.25, sayac: cd0, sayac2: cd0 + 5 };
  // Zaman atlaması (bahçe): güneş batar, ışık loşlaşır (kadraj sabit)
  tm.atla = tm.gunes - 0.15; tm.atlaD = 1.8;
  // Lamba: kibrit çakılır, şişe kalkar, fitil tutuşur, şişe iner
  tm.cak = tm.kes.lamba + 0.45; tm.kalk = tm.cak + 0.1; tm.tutus = tm.cak + 0.75; tm.sondur = tm.tutus + 0.45; tm.indir = tm.tutus + 0.35;
  // Çay: "çay"da nine bardağı uzatır; kuzen doldurur; nine geri çeker
  tm.uzat = tm.cay + 0.05; tm.dok = tm.cay + 0.75; tm.dokS = tm.dok + 1.0; tm.geri = tm.dokS + 0.25;
  // Sabah: Defne soldan girer
  tm.gir = tm.ds + 1.6;
  const hd = (key, x, o) => H.eklem(key, oturan(key, x, MS.ust, o), 'head');
  const NH = hd(NI, OG[NI]), DH = hd('defne', OG.defne), KH = hd(KZ, OG[KZ]);
  const BN = hd(NI, BH[NI]), BD = hd('defne', BH.defne), BK = hd(KZ, BH[KZ]);
  const KAM = {
    ogle: kam([540, NH[1]], [540, 770], 1.32),
    ogle2: kam([540, NH[1]], [540, 780], 1.36),
    aksam: kam([BX + 535, BN[1]], [540, 780], 1.15),
    ikili: kam([BX + 315, BN[1]], [540, 790], 1.45),
    lamba: kam(BD, [830, 700], 1.5),
    isik: kam([BX + 535, BN[1]], [540, 790], 1.15),
    sabah: kam([1300, 900], [540, 800], 1.2),
    iki: kam([1240, 880], [540, 800], 1.34),
    defne: kam([1150, 880], [540, 800], 1.46),
    sayac: kam([1300, 900], [540, 800], 1.2),
    sayac2: kam([BX + 535, BN[1]], [540, 790], 1.14),
  };
  const film = H.sahneler([
    { id: 'ogle', t0: 0, mutfak: 'ogle', cam: [[0, ...KAM.ogle], [tm.d1 - 0.1, ...KAM.ogle], [tm.kes.aksam - 0.1, ...KAM.ogle2]] },
    { id: 'aksam', t0: tm.kes.aksam, bahce: true, cam: [[0, ...KAM.aksam], [tm.kes.ikili - 0.1, KAM.aksam[0] * 1.03, KAM.aksam[1], KAM.aksam[2]]] },
    { id: 'ikili', t0: tm.kes.ikili, bahce: true, cam: [[0, ...KAM.ikili], [tm.kes.lamba - 0.1, KAM.ikili[0] * 1.03, KAM.ikili[1], KAM.ikili[2]]] },
    // (10 Ara) ipucu göze sokulmasın: lamba yakın planı kaldırıldı; Defne lambayı geniş planda, sofradaki eylemin içinde yakar ('isik' ile aynı kadraj, kesme yok)
    { id: 'lamba', t0: tm.kes.lamba, bahce: true, cam: [[0, ...KAM.isik]] },
    { id: 'isik', t0: tm.kes.isik, bahce: true, cam: [[0, ...KAM.isik], [tm.kes.sabah - 0.1, KAM.isik[0] * 1.06, KAM.isik[1], KAM.isik[2] - 10]] },
    { id: 'sabah', t0: tm.kes.sabah, mutfak: 'sabah', cam: [[0, ...KAM.sabah], [tm.kes.iki - 0.1, KAM.sabah[0] * 1.03, KAM.sabah[1] - 20, KAM.sabah[2]]] },
    { id: 'iki', t0: tm.kes.iki, mutfak: 'sabah', cam: [[0, ...KAM.iki], [tm.kes.defne - 0.1, KAM.iki[0] * 1.03, KAM.iki[1], KAM.iki[2]]] },
    { id: 'defne', t0: tm.kes.defne, mutfak: 'sabah', cam: [[0, ...KAM.defne]] },
    { id: 'sayac', t0: tm.kes.sayac, mutfak: 'sabah', cam: [[0, ...KAM.sayac]] },
    { id: 'sayac2', t0: tm.kes.sayac2, mutfak: 'sabah', cam: [[0, ...KAM.iki]] },   // (10 Ara) sayaç lambalı bahçeye dönmez; mutfakta kalır
    { id: 'buldum', t0: tm.buldum - 0.05, mutfak: 'sabah', kisa: true, cam: [[0, ...KAM.defne]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/zoom|aynı hedef|sert kesme sayısı/.test(w)) console.error('sahne uyarısı: ' + w);
  // Konuşan eşlemesi (dudak): nine ve kuzen yan karakter; Defne'nin anlatımı (sahnede değil) dudak oynatmaz
  const ANLATIM = new Set(['d1', 'd2', 'dla', 'dlb', 'd5', 'dsb']);
  const KIM = { hn1: NI, hn2: NI, hn4: NI, s1: KZ, s2: KZ };
  const tlD = { ...tl, lines: tl.lines.filter(l => !ANLATIM.has(l.id)).map(l => KIM[l.id] ? { ...l, who: KIM[l.id] } : l) };
  // Altyazı: balon kesmeden önce söner; anlatım balonu kuyruksuz
  const kesL = film.kesmeler;
  const tlS = { ...tl, lines: tl.lines.map(l => { const k = kesL.find(c => c > l.t0 + 0.1 && c < l.t1 + 0.35); const w = KIM[l.id] ? { ...l, who: KIM[l.id] } : ANLATIM.has(l.id) ? { ...l, who: 'anlatici' } : l; return k ? { ...w, t1: Math.min(l.t1, k - 0.32) } : w; }) };
  return { tm, film, tlD, tlS, tlA: { ...tl, lines: [] }, KAM, ANLATIM };
}

// ═══════════════════════════ draw ═══════════════════════════
function itme(cam, u, z, ax, ay) {
  const z0 = cam.zoom, z1 = z0 * (1 + z * u), wx = cam.cx + (ax - 540) / z0, wy = cam.cy + (ay - 960) / z0;
  cam.zoom = z1; cam.cx = wx - (ax - 540) / z1; cam.cy = wy - (ay - 960) / z1;
}
const YA = { ogle: 1330, aksam: 1330, ikili: 1330, lamba: 1330, isik: 1330, sabah: 1330, iki: 1330, defne: 1330, buldum: 1330 };
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.006,
  kamera(cam, t, B) {
    const { tm } = S;
    if (B.sc.id === 'sayac') itme(cam, clamp01((t - tm.kes.sayac) / 5), 0.04, 540, 1000);
    if (B.sc.id === 'sayac2') itme(cam, clamp01((t - tm.kes.sayac2) / 5), 0.04, 540, 1000);
    if (B.sc.id === 'defne') itme(cam, clamp01((t - tm.kes.defne) / 3), 0.03, 540, 900);
    if (B.sc.id === 'buldum') itme(cam, clamp01((t - tm.buldum) / 10), 0.12, 540, 900);
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    H.zamanHapi(K, t, tm.kes.aksam + 0.2, tm.kes.ikili - 0.25, 'YAZ AKŞAMI', { y: B.top + 64, saat: 19.75 });
    H.zamanHapi(K, t, tm.kes.sabah + 0.2, tm.kes.sabah + 2.4, 'SABAH NAMAZINDAN SONRA', { y: B.top + 64, saat: 5.5 });
    if (t < tm.end) {
      const cap = H.altyazi(K, S.tlS, t, B.cam, B.heads, { y: YA[id] || 1330, kuyruksuz: false && id });
      void cap;
    }
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
  kuyruksuz: () => false,
});

function sahne(K, t, S, B) {
  const sc = B.sc;
  if (sc.mutfak === 'ogle') ogleSahne(K, t, S, B);
  else if (sc.mutfak === 'sabah') sabahSahne(K, t, S, B);
  else if (sc.bahce) bahceSahne(K, t, S, B);
}

// ——— Öğle sofrası (mutfak, gün ışığı) ———
function ogleSahne(K, t, S, B) {
  const { tm } = S, { heads } = B, tl = S.tlD;
  mutfakArka(K, t, MUT_GUN);
  const NHd = H.eklem(NI, oturan(NI, OG[NI], MS.ust), 'head'), DHd = H.eklem('defne', oturan('defne', OG.defne, MS.ust), 'head'), KHd = H.eklem(KZ, oturan(KZ, OG[KZ], MS.ust), 'head');
  const bak = (h, q) => [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.3, Math.min(0.4, (q[1] - h[1]) / 420))];
  // ——— Nine: "Kulaklarım turp gibi!" (gururlu, başı dik); "Doktora gitmem": sol el aşağıda yana savuşturur ———
  const np = oturan(NI, OG[NI], MS.ust, { expr: IF.emin, head: { tilt: 0, look: bak(NHd, DHd) } });
  const nO = { heads };
  if (t < tm.hn1s + 0.3) {
    np.head.look = kar(bak(NHd, DHd), [0.05, 0.02], W(t, 0.3, 0.35));
    np.head.tilt = -4 * W(t, 0.3, 0.35);
    const sav = pIn(t, tm.doktor - 0.15, tm.hn1s + 0.2, 0.28);
    if (sav > 0.01) { const a = H.elYeri(NI, np, 'L', 'yan'); nO.L = [[a[0] - 0.1 * np.s, a[1] + 0.32 * np.s], sav, 'B']; }
  } else {
    // ekmek sepetini kuzenden alır, gülümser, başını sallar
    np.expr = IF.sevimli; np.head.look = bak(NHd, KHd);
  }
  // sağ el: tespih (masanın üstünde, göğüs önünde değil: masaya yakın)
  const tesEl = [np.x + 0.42 * np.s, MS.ust - 0.05 * np.s];
  nO.R = [tesEl, 1, 'A'];
  // ——— Ekmek sepeti: kuzen uzatır, nine alır (d1 boyunca; sofrada her şey yolunda) ———
  const A = [OG[KZ] - 120, MS.ust + 18], Bp = [OG[NI] + 120, MS.ust + 18];
  const v = H.elVer(t, tm.d1 + 0.4, A, Bp, { kaldir: 40 });
  const sepet = t < tm.d1 + 0.4 ? A : v.p;
  if (t >= tm.d1 + 0.4 - 0.3) {
    nO.R = [[sepet[0] - 50, sepet[1] - 26], v.alW, 'A'];
    if (t > v.tB + 0.6) nO.R = [kar([sepet[0] - 50, sepet[1] - 26], tesEl, W(t, v.tB + 0.6, 0.35)), 1, 'A'];
  }
  if (t > v.tB) { H.onayla(np, t, v.tB + 0.1, 1, 0.4); np.expr = IF.gulus; }
  // ——— Defne: kare 0'da kuşkulu (izleyicinin şaşkınlığı), kaşığı tabakta ———
  const dp = oturan('defne', OG.defne, MS.ust, { expr: IF.kuskulu, head: { tilt: 0, look: bak(DHd, NHd) } });
  const dO = { heads, L: [[OG.defne - 110, MS.ust + 10], 1, 'B'], R: [[OG.defne + 110, MS.ust + 14], 1, 'B'] };
  if (t > tm.hn1s + 0.3) { dp.expr = IF.sirit; dp.head.look = bak(DHd, kar(NHd, KHd, 0.5)); }
  // ——— Kuzen: sepeti uzatır ———
  const kp = oturan(KZ, OG[KZ], MS.ust, { expr: IF.sevimli, head: { tilt: 0, look: bak(KHd, NHd) } });
  const kO = { heads, L: [[sepet[0] + 50, sepet[1] - 26], t < tm.d1 + 0.4 ? W(t, tm.d1 + 0.1, 0.28) : v.verW, 'A'], R: [[OG[KZ] + 110, MS.ust + 12], 1, 'B'] };
  if (t < tm.d1 + 0.1) kO.L = [[OG[KZ] - 110, MS.ust + 12], 1, 'B'];
  // çizim: kişiler → masa → masadakiler → tutan eller
  const d = oyna(K, t, tl, 'defne', dp, dO);
  const k = oyna(K, t, tl, KZ, kp, kO);
  const n = oyna(K, t, tl, NI, np, nO); yemeni(K, np); nineYuz(K, np);
  masaOn(K, MS, '#F4EFE4', kareliDesen);
  kilim(K, 60, 1020);
  tabak(K, OG.defne, MS.ust + 30, 0.95, 'pilav'); tabak(K, OG[NI] - 30, MS.ust + 32, 0.95, 'pilav'); tabak(K, OG[KZ] + 10, MS.ust + 30, 0.95, 'pilav');
  tencere(K, 400, MS.ust + 26, t, 0.9); tabak(K, 690, MS.ust + 34, 0.85, 'domates');
  cayBardagi(K, OG[NI] + 60, MS.ust + 34, 0.85); cayBardagi(K, OG.defne + 90, MS.ust + 32, 0.85); cayBardagi(K, OG[KZ] - 80, MS.ust + 32, 0.85);
  ekmek(K, sepet[0], sepet[1] + 16, 0.9);
  d.tut('L'); d.tut('R'); k.tut('R'); if (kO.L[1] > 0.3) k.tut('L');
  n.tut('R'); if (nO.L) n.tut('L');
  if (nO.R[1] > 0.8 && Math.hypot(n.handR[0] - tesEl[0], n.handR[1] - tesEl[1]) < 30) tespih(K, n.handR, np.s, t);
}

// ——— Bahçe: akşam (zaman atlaması), ikili, lamba, ışık, sayaç 2 ———
function bahceSahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tlD;
  // ışık
  const u = id === 'aksam' ? H.atlama(t, tm.atla, tm.atlaD) : 1;            // 0 gün batımı → 1 alacakaranlık
  const lamba = id === 'sayac2' ? 1 : id === 'lamba' ? W(t, tm.tutus, 0.7) : id === 'isik' ? 1 : 0;
  const gece = id === 'sayac2' ? 1 : id === 'isik' ? 0.35 * W(t, tm.kes.isik, 4) : 0;
  let I = M.isikKaris(BI_A, BI_G, u); if (gece > 0) I = M.isikKaris(I, BI_N, gece);
  const karanlik = (KARANLIK * u + 0.06 * gece) * (1 - 0.75 * lamba);
  bahceArka(K, t, I, { gunes: lerp(0.9, 1.06, u) });
  const NHd = H.eklem(NI, oturan(NI, BH[NI], BM.ust), 'head'), DHd = H.eklem('defne', oturan('defne', BH.defne, BM.ust), 'head'), KHd = H.eklem(KZ, oturan(KZ, BH[KZ], BM.ust), 'head');
  const bak = (h, q) => [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.3, Math.min(0.4, (q[1] - h[1]) / 420))];
  // ——— Nine ———
  const np = oturan(NI, BH[NI], BM.ust, { expr: IF.sevimli, head: { tilt: 0, look: [0.1, 0.1] } });
  const nO = { heads };
  const tesEl = [np.x + 0.42 * np.s, BM.ust - 0.05 * np.s];
  const bardakYer = [BH[NI] - 75, BM.ust + 34];
  nO.R = [tesEl, 1, 'A']; nO.L = [[bardakYer[0] - 8, bardakYer[1] - 40], 1, 'B'];
  let bardak = bardakYer, dolu = 0.35;
  // bakış: sofrada gezinir (bardağa, Defne'ye, kuzene); konuşana eğilmez, başı dik
  const gez = tt => { const u2 = ((tt / 5.2) % 1 + 1) % 1; return u2 < 0.3 ? bak(NHd, KHd) : u2 < 0.55 ? [0.15, 0.3] : u2 < 0.8 ? bak(NHd, DHd) : [0.05, 0.12]; };
  np.head.look = gez(t);
  if (id === 'aksam') { np.expr = IF.sevimli; }
  if (id === 'ikili') {
    np.head.look = t < tm.s1 + 0.6 ? [0.12, 0.28] : bak(NHd, KHd);   // önce tespihine bakar, sonra kuzene döner
    np.expr = t >= tm.hn2 - 0.1 ? IF.sorgu : IF.notr;
  }
  if (id === 'lamba') { np.head.look = bak(NHd, DHd); np.expr = IF.notr; }
  if (id === 'isik') {
    np.expr = IF.sevimli; np.head.look = bak(NHd, KHd);
    // "çay"da bardağını hemen uzatır, dolunca geri çeker, bir yudum alır
    const uz = pIn(t, tm.uzat, tm.geri, 0.32, 0.4);
    const hedef = [BH[NI] - 150, BM.ust - 50];
    if (t >= tm.uzat - 0.3) {
      bardak = t < tm.uzat ? bardakYer : kar(bardakYer, hedef, uz);
      nO.L = [[bardak[0] - 8, bardak[1] - 40], 1, 'B'];
      if (t > tm.geri + 0.5) { bardak = kar(bardakYer, [np.x - 0.16 * np.s, BM.ust - 0.5 * np.s], pIn(t, tm.d5 + 0.2, tm.d5s, 0.4)); nO.L = [[bardak[0] - 8, bardak[1] - 40], 1, 'B']; }
    }
    dolu = lerp(0.35, 0.95, W(t, tm.dok + 0.15, 0.85));
    if (t >= tm.uzat) { np.expr = IF.sevimli; H.onayla(np, t, tm.uzat, 2, 0.34); }
  }
  if (id === 'sayac2') { np.expr = IF.sevimli; np.head.look = gez(t + 1.3); dolu = 0.7; }
  // ——— Kuzen ———
  const kp = oturan(KZ, BH[KZ], BM.ust, { expr: IF.sevimli, head: { tilt: 0, look: bak(KHd, NHd) } });
  const kO = { heads, L: [[BH[KZ] - 110, BM.ust + 12], 1, 'B'], R: [[BH[KZ] + 110, BM.ust + 12], 1, 'B'] };
  let demlikEl = null, dang = 0;
  if (id === 'ikili') { kp.expr = t < tm.s1s ? IF.sevimli : IF.sirit; kp.head.look = t < tm.s1s ? kar(bak(KHd, NHd), bak(KHd, DHd), 0.4 + 0.4 * Math.sin(TAU * (t - tm.s1) / 3)) : bak(KHd, NHd); }
  if (id === 'aksam') kp.head.look = bak(KHd, DHd);
  if (id === 'lamba') kp.head.look = bak(KHd, LAMBA);
  if (id === 'isik') {
    kp.head.look = t < tm.d5 ? bak(KHd, NHd) : bak(KHd, DHd);
    // demliği kaldırır (s2 başında), nine bardağı uzatınca döker, bırakır
    const al = W(t, tm.s2 - 0.1, 0.35), dok = pIn(t, tm.dok, tm.dokS, 0.3);
    const demYer = [BH[KZ] + 60, BM.ust + 6], kalk = [BH[KZ] + 150, BM.ust - 40];
    demlikEl = kar(demYer, kalk, al * (1 - W(t, tm.dokS + 0.3, 0.4)));
    dang = 0.75 * dok;
    kO.R = [demlikEl, 1, 'A'];
    if (t > tm.d5 + 0.3) H.omuzSilk(kp, t, tm.yorgun - 0.1, 0.5);
  }
  if (id === 'sayac2') {
    // karpuz keser (bıçak döngüsü), nineye dilim uzatmaz: yalnız keser
    kp.expr = IF.sevimli; kp.head.look = [0.3, 0.35];
    const kes = 0.5 + 0.5 * Math.sin(TAU * (t - tm.kes.sayac2) / 1.3);
    kO.R = [[BH[KZ] + 120, BM.ust - 40 + 26 * kes], 1, 'A'];
  }
  // ——— Defne ———
  const dp = oturan('defne', BH.defne, BM.ust, { expr: IF.sevimli, head: { tilt: 0, look: bak(DHd, NHd) } });
  const dO = { heads, L: [[BH.defne - 110, BM.ust + 12], 1, 'B'], R: [[BH.defne + 110, BM.ust + 12], 1, 'B'] };
  let kib = null, kibYan = 0, sise = 0;
  if (id === 'ikili') { dp.head.look = t < tm.hn2 ? bak(DHd, KHd) : bak(DHd, NHd); dp.expr = t > tm.hn2 + 0.4 ? IF.sirit : IF.sevimli; }
  if (id === 'lamba') {
    dp.expr = IF.notr; dp.head.look = bak(DHd, [LAMBA[0], LAMBA[1] - 120]);
    // sol el şişeyi kaldırır/indirir, sağ el kibriti çakar ve fitile götürür
    sise = 70 * W(t, tm.kalk, 0.35) * (1 - W(t, tm.indir, 0.35));
    const lt = lambaGeo(LAMBA[0], LAMBA[1], sise);
    dO.L = [lt.boyun, W(t, tm.kalk - 0.3, 0.28) * (1 - W(t, tm.indir + 0.4, 0.3)), 'B'];
    const kutu = [BH.defne + 80, BM.ust + 26];
    const cak = W(t, tm.cak - 0.15, 0.2);
    const fitil = [LAMBA[0] + 27, LAMBA[1] - 92 + 37];
    let el = kar([kutu[0] - 10, kutu[1] - 20], [kutu[0] + 30, kutu[1] - 30], cak);
    el = kar(el, fitil, W(t, tm.cak + 0.2, 0.4));
    el = kar(el, [BH.defne + 130, BM.ust - 40], W(t, tm.sondur - 0.1, 0.35));
    dO.R = [el, W(t, tm.kes.lamba, 0.25), 'A'];
    kib = el; kibYan = W(t, tm.cak, 0.08) * (1 - W(t, tm.sondur + 0.3, 0.12));
  }
  if (id === 'isik') { dp.head.look = t < tm.d5 ? bak(DHd, NHd) : bak(DHd, KHd); dp.expr = t < tm.d5 ? IF.sevimli : IF.sirit; }
  if (id === 'sayac2') { dp.expr = IF.dusun; Object.assign(dp, POZ.dusun); delete dO.R; dp.head.look = [-0.25 + 0.2 * Math.sin(TAU * (t - tm.kes.sayac2) / 3.7), 0.15]; }
  // çizim
  const k = oyna(K, t, tl, KZ, kp, kO);   // insertte kuzen kadraj dışında (kenarda yarım beden kalmasın)
  const d = oyna(K, t, tl, 'defne', dp, dO);
  const n = oyna(K, t, tl, NI, np, nO); yemeni(K, np); nineYuz(K, np);
  masaOn(K, BM, '#E8F0E6', muşambaDesen);
  bahceOn(K);
  // masadakiler: tabak, karpuz (sayaçta), kuzenin bardağı, Defne'nin bardağı, kibrit kutusu, lamba
  cayBardagi(K, BH[KZ] - 80, BM.ust + 34, 0.85, 0.8); cayBardagi(K, BH.defne + 40, BM.ust + 36, 0.85, 0.6);
  if (id === 'sayac2') karpuz(K, BH[KZ] + 140, BM.ust + 40, 0.9, 2);
  else tabak(K, BX + 300, BM.ust + 44, 0.8, 'domates');
  kibritKutusu(K, BH.defne + 80, BM.ust + 26);
  const L = gazLambasi(K, LAMBA[0], LAMBA[1], { sise });
  if (demlikEl) { const agiz = demlik(K, demlikEl, dang, 0.75); if (dang > 0.5) H.akis(K, agiz, [bardak[0], bardak[1] - 50], 7, '#B4521E', 0, W(t, tm.dok + 0.1, 0.15) * (1 - W(t, tm.dokS - 0.15, 0.15))); }
  else demlik(K, [BH[KZ] + 60, BM.ust + 6], 0, 0.75);
  cayBardagi(K, bardak[0], bardak[1], 0.85, dolu);
  if (k) { k.tut('R'); k.tut('L'); } d.tut('L');
  if (dO.R) d.tut('R');
  n.tut('R'); n.tut('L');
  let kibUc = null; if (kib) kibUc = kibrit(K, kib, -2.2, t > tm.sondur + 0.3);
  if (nO.R[1] > 0.8 && Math.hypot(n.handR[0] - tesEl[0], n.handR[1] - tesEl[1]) < 30) tespih(K, n.handR, np.s, t);
  // döngü (lamba yanınca): lambanın çevresinde iki pervane (kapalı formül)
  // karartma: dünya loşlaşır; lamba yanınca masanın çevresi düz renkli ışık çokgeniyle aydınlanır
  H.karart(K, karanlik, '#13292B');
  if (lamba > 0.01) {
    const { ctx } = K; ctx.save(); ctx.globalAlpha = 0.24 * lamba; ctx.fillStyle = '#FFE3A0';
    ctx.beginPath(); ctx.ellipse(LAMBA[0] - 150, LAMBA[1] - 170, 640, 430, 0, 0, TAU); ctx.fill(); ctx.restore();
    H.alev(K, L.fitil[0], L.fitil[1] + 4, 0.62 * lamba, t, { i: 3, guc: lamba });
    for (let i = 0; i < 2; i++) { const a = TAU * (t / (1.7 + i * 0.6) + i * 0.4), px = LAMBA[0] + Math.cos(a) * (46 + i * 18), py = LAMBA[1] - 240 + Math.sin(a * 1.3) * 22; K.ell(px, py, 9, 6, '#EDE2C6', 2.5); }
  }
  if (kibUc && kibYan > 0.02) H.alev(K, kibUc[0], kibUc[1] - 3, 0.42, t, { i: 5, guc: kibYan });
  if (kibUc && t > tm.sondur + 0.3) H.duman(K, kibUc[0], kibUc[1] - 6, t, tm.sondur + 0.3, { sure: 1.1, k: 0.5 });
}

// ——— Sabah namazından sonra (mutfak, loş): nine tezgâhta çay koyar; Defne soldan girer ———
const SAB = { nine: 1360, defne: 1080 };
function sabahSahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tlD;
  mutfakArka(K, t, MUT_SAB, { sabah: true });
  kilim(K, 700, 1700, 1540, 1780);
  // ——— Nine: tezgâhın ardında ———
  const np = H.kisi(NI, { x: SAB.nine, s: SC[NI], ...POZ.dur, expr: IF.notr, head: { tilt: 0, look: [0.1, 0.25] } });
  const NHd = H.eklem(NI, np, 'head');
  const nO = { heads };

  // ——— Defne: soldan girer, durur, sorar ———
  const YW = { t0: tm.gir, x0: SAB.defne - 520, x1: SAB.defne, hiz: 400, s: SC.defne };
  const yurur = id === 'sabah' && t < tm.gir + 520 / 400 + 0.12;
  const DHd = H.eklem('defne', H.kisi('defne', { x: SAB.defne, s: SC.defne }), 'head');
  const dp = yurur ? H.yuru('defne', Math.max(t, tm.gir), YW) : H.kisi('defne', { x: SAB.defne, s: SC.defne, ...POZ.dur, expr: IF.sevimli, head: { tilt: 0, look: [0.4, 0.05] } });
  if (yurur) dp.expr = IF.sevimli;
  const bak = (h, q) => [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.3, Math.min(0.4, (q[1] - h[1]) / 420))];
  const dO = { heads };
  // nine: önce ocağa ve bardaklara bakar; Defne konuşurken başını ona çevirir (eğilmez); "Ne dediniz" sorgu
  if (id === 'sabah') { np.head.look = t < tm.gir + 0.8 ? [0.1, 0.3] : bak(NHd, DHd); }
  if (id === 'iki' || id === 'defne' || id === 'buldum') {
    np.head.look = bak(NHd, DHd); np.expr = t >= tm.hn4 - 0.1 ? IF.sorgu : IF.notr;
    if (t < tm.d7 + 0.3) np.head.look = kar([0.1, 0.3], bak(NHd, DHd), W(t, tm.d7 - 0.1, 0.3));
  }
  // nine çaydanlığı ocaktan bardaklara doğru tutmaz; elleri tezgâhta: sol el tezgâhta, sağ el bardak tabağında
  nO.L = [[SAB.nine - 110, TZ.ust - 6], 1, 'A'];
  nO.R = [[SAB.nine + 60, TZ.ust - 6], 1, 'A'];
  let dolu = 0;
  if (id === 'sayac' || id === 'sayac2') {
    // bardaklara çay koyar: çaydanlığı kaldırır, iki bardağa döker (sakin döngü)
    np.head.look = [-0.25, 0.32]; np.expr = IF.sevimli;
    dolu = W(t, tm.kes.sayac + 1.0, 1.4);
  }
  if ((id === 'sabah' && !yurur) || id === 'iki') dp.head.look = bak(DHd, NHd);
  if (id === 'iki' && t >= tm.d7 - 0.1 && t < tm.d7s + 0.3) { dp.expr = IF.sevimli; }
  if (id === 'iki' && t > tm.hn4) { dp.expr = IF.sirit; }
  if (id === 'defne') { dp.head.look = kar(bak(DHd, NHd), [0, 0.04], W(t, tm.d8 - 0.2, 0.35)); dp.expr = IF.merak; const g = pIn(t, tm.d8 + 0.1, tm.d8s + 0.4, 0.3); if (g > 0.01) { const y = dp.y - 1.3 * dp.s; dO.L = [[dp.x - 0.62 * dp.s, y], g, 'B']; dO.R = [[dp.x + 0.62 * dp.s, y], g, 'B']; } }
  if (id === 'sayac' || id === 'sayac2') { dp.expr = IF.dusun; Object.assign(dp, POZ.dusun); dp.head.look = [0.2 + 0.18 * Math.sin(TAU * (t - tm.cd0) / 3.9), 0.12]; }
  if (id === 'buldum') { dp.expr = { ...IF.gulus }; Object.assign(dp, POZ.yukari); dp.y -= H.buldumHop(t, tm.buldum); }
  // çizim: nine → tezgâh → tezgâhtakiler → eller; Defne en önde
  const n = oyna(K, t, tl, NI, np, nO); yemeni(K, np); nineYuz(K, np);
  tezgahOn(K, t, { alevAcik: true, caydanlik: true });
  cayBardagi(K, SAB.nine + 60, TZ.ust, 0.85, dolu); cayBardagi(K, SAB.nine - 20, TZ.ust, 0.85, dolu * 0.9);
  n.tut('L'); n.tut('R');
  const d = id === 'sabah' && t < tm.gir ? null : oyna(K, t, tl, 'defne', dp, dO);
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem('defne', dp, 'head'), { son: tm.proof, k: dp.s / 245 });
  void d;
  H.karart(K, id === 'buldum' ? 0 : 0.34, '#13292B');
}
