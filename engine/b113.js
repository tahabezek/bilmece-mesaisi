// Bölüm 113 · KÜS USTALAR (v4 "hikâye" dili, hikâye bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_113_v5.md).
// Logline: Mahallenin iki küs dama ustası (Hikmet Bey içeride, Hüsnü Usta bahçede) aynı akşam dama bilmeyen çaycı İsmet'le
// oynar; birbirlerini görmezler. İsmet tepsiyle iki masa arasında gidip gelir. Gece biter, İsmet tek çay ısmarlamaz.
// Dünya bir kesittir: solda kahvenin içi, ortada ön duvarın kesiti ve kapı boşluğu, sağda gece bahçesi.
// GÖSTERİM: iki tahta hiçbir planda birlikte yok (tahta yalnız kendi oyun planında çizilir: 'bahce' dışarıdaki, 'ic' içerideki);
// tahta hep yandan ince bir kalas, taşlar sırtında küçük tümsekler: diziliş okunmaz. İsmet'in dudağı yalnız kendi repliğinde
// oynar; not, kâğıt yok. Cevap (arşiv, kesilir): İsmet bahçenin hamlesini içeride, içerinin cevabını bahçede oynadı.
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Kadro (cast.js'e dokunulmaz) ═══════════════════════════
const IS = 'b113_ismet', HU = 'b113_husnu';
if (!H.CARDS[IS]) {
  const g = H.CARDS.genc;
  // İsmet: 104'teki b104_ismet kartının birebir kopyası (4 Ara): düz yana taranmış saç, kalın bıyık, beyaz ceket, kırmızı papyon,
  // siyah pantolon. Kerem'in diken saçı ve yeleği kaldırıldı: izleyici konuşan İsmet'i Kerem sanmasın. Ölçü ve ses aynı.
  H.CARDS[IS] = {
    ...g, key: IS, name: 'İsmet', role: 'çaycı (yan karakter)', seed: 1081,
    head: { w: 0.98, h: 1.0, ear: 0.13 }, neck: 0.06,
    torso: { ...g.torso, len: 0.88, shoulder: 0.64, hip: 0.62, depth: 0.46, belly: 0.1, color: '#F4F1EA', shade: '#D8D2C4' },
    arm: { ...g.arm, upper: 0.42, lower: 0.4, w: 0.17, color: '#F4F1EA', shade: '#D8D2C4' },
    leg: { ...g.leg, upper: 0.44, lower: 0.42, color: '#2E2F33', shade: '#222326' },
    shoe: { ...g.shoe, color: '#2A1E17' },
    skin: '#E2AC80', skinShade: '#C99268', hair: '#2A1F1A',
    eyes: { gap: 0.34, w: 0.21, h: 0.26, y: 0.04 },
    features: ['jacket', 'hairSlick', 'mustacheThick'],
  };
  // Hüsnü Usta: karşıdaki saatçi dükkânının sahibi, altmışlarında. İri, göbekli; kır dağınık saç, kır bıyık,
  // kahverengi ceket (kravatsız), krem gömlek. Siluet: geniş omuz + göbek + dağınık beyaz saç.
  H.CARDS[HU] = {
    ...g, key: HU, name: 'Hüsnü Usta', role: 'saatçi, dama ustası (yan karakter)', seed: 1131,
    head: { w: 0.98, h: 1.0, ear: 0.13 }, neck: 0.04,
    torso: { ...g.torso, len: 0.9, shoulder: 0.8, hip: 0.74, depth: 0.58, belly: 0.2, color: '#7A5A3A', shade: '#62472D' },
    arm: { ...g.arm, upper: 0.42, lower: 0.4, w: 0.2, color: '#7A5A3A', shade: '#62472D' },
    leg: { ...g.leg, upper: 0.42, lower: 0.4, w: 0.22, color: '#4A4038', shade: '#3A322B' },
    shoe: { ...g.shoe, color: '#2A1E17' },
    skin: '#C98F68', skinShade: '#AE7650', hair: '#E4DED2', top: '#EFE6D0',
    eyes: { gap: 0.33, w: 0.17, h: 0.2, y: 0.04, lid: 0.28 },
    features: ['suit', 'hairMessy', 'mustacheThin'],
  };
}
const SC = { hikmet: 250, necmi: 225, [IS]: 222, [HU]: 240 };

const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  ciddi: { brow: 0.02, browTilt: 0.22, eye: 0.95, pupil: 1, curve: -0.04, open: 0, w: 0.9 },
  kizgin: { brow: -0.02, browTilt: 0.36, eye: 0.9, pupil: 1, curve: -0.14, open: 0, w: 0.85 },
  asik: { brow: -0.03, browTilt: 0.5, eye: 0.78, pupil: 1, curve: -0.42, open: 0, w: 0.8 },        // asık surat
  emin: { brow: -0.02, browTilt: 0.18, eye: 0.95, pupil: 1, curve: 0.2, open: 0, w: 0.9 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  sevimli: { brow: 0.06, browTilt: -0.12, eye: 1.1, pupil: 0.9, curve: 0.34, open: 0, w: 0.9 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
};

// ═══════════════════════════ Ölçüler (dünya; zemin 1500) ═══════════════════════════
const KAHVE = 'b113_kahve';
const DV = { x0: 676, x1: 796, lento: 812 };                 // ön duvarın kesiti; lentonun altında KAPALI ahşap kapı (iç ile bahçe arasında aralık yok)
const KX = 736;                                              // kapı boşluğunun ortası
// (4 Ara) duvar kesiti kapı boşluğundan geniş (solda 105, sağda 90 px): gövde hizasında İsmet'in kollarının iki yanında zemine kadar okunur
const DUV = { x0: DV.x0 - 105, x1: DV.x1 + 90 };
const GX = 776, GZ = 0.91;                                   // grup planlarının kamera merkezi ve yakınlığı: iki ustanın yüzü x 90–920 içinde
const OT = { hikmet: { x: 440, f: -1 }, [HU]: { x: 1032, f: 1 }, necmi: { x: -230, f: 1 } };   // oturanlar (sırtları duvara)
const MUST = 1258;                                           // masa üstü
const MASA = { ic: [70, 330], dis: [1142, 1402], nec: [-140, 22] };
const TAHTA = { ic: 210, dis: 1262, w: 138, h: 16 };         // tahta: masada yandan görünen kalas (orta x)
const ISX = { ic: 80, dis: 1390 };                          // İsmet'in masanın arkasında durduğu yer (önden)
const BARDAK = { ic: 302, dis: 1200, nec: 4 };              // çay bardağının masadaki yeri (x)

// ═══════════════════════════ Nesneler ═══════════════════════════
// İnce belli çay bardağı (tabaklı). (x, y): tabağın altı. dolu 0..1
function bardak(K, [x, y], k = 1, dolu = 1) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  K.rect(-26, -7, 52, 7, '#F4F1EA', LW * 0.5, 3);
  const yol = c => { c.beginPath(); c.moveTo(-15, -62); c.lineTo(15, -62); c.quadraticCurveTo(7, -40, 11, -20); c.quadraticCurveTo(13, -9, 0, -8); c.quadraticCurveTo(-13, -9, -11, -20); c.quadraticCurveTo(-7, -40, -15, -62); c.closePath(); };
  yol(ctx); ctx.fillStyle = '#E9F0EC'; ctx.fill();
  if (dolu > 0) { ctx.save(); yol(ctx); ctx.clip(); ctx.fillStyle = '#B5482A'; ctx.fillRect(-20, -8 - 50 * dolu, 40, 50 * dolu); ctx.restore(); }
  yol(ctx); ctx.lineWidth = LW * 0.6; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
// Askılı çay tepsisi: el askının tepesindedir; tepsi 112 px aşağıda sallanır (yandan ince elips). bardaklar: [dx, dolu]
function tepsi(K, el, { bardaklar = [], aci = 0 } = {}) {
  const { ctx } = K; ctx.save(); ctx.translate(el[0], el[1]); ctx.rotate(aci);
  const y = 112;
  ctx.beginPath(); ctx.moveTo(-70, y - 4); ctx.quadraticCurveTo(-60, 8, 0, 0); ctx.quadraticCurveTo(60, 8, 70, y - 4);
  ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-70, y - 4); ctx.quadraticCurveTo(-58, 10, 0, 0); ctx.quadraticCurveTo(58, 10, 70, y - 4); ctx.lineWidth = 2.5; ctx.strokeStyle = '#C9C3B4'; ctx.stroke();
  for (const [dx, d] of bardaklar) bardak(K, [dx, y], 0.8, d);
  ctx.beginPath(); ctx.ellipse(0, y + 2, 84, 11, 0, 0, TAU); ctx.fillStyle = '#C9C3B4'; ctx.fill(); ctx.lineWidth = LW * 0.7; ctx.strokeStyle = INK; ctx.stroke();
  K.circ(0, 0, 8, '#C9C3B4', LW * 0.5);
  ctx.restore();
}
// Masa (yandan): mermer üst, tek ayak, ayak tabanı
function masa(K, [x0, x1]) {
  const xm = (x0 + x1) / 2;
  K.rect(xm - 14, MUST + 18, 28, 1500 - MUST - 30, '#3A3330', LW * 0.6, 4);
  K.rect(xm - 70, 1484, 140, 16, '#3A3330', LW * 0.6, 6);
  K.rect(x0, MUST, x1 - x0, 20, '#EDE6D8', LW, 6);
  K.line(x0 + 30, MUST + 10, x0 + 90, MUST + 10, 3, '#C9BFAE');
}
// Dama tahtası (yandan): ince kalas, sırtında taş tümsekleri. Diziliş okunmaz. hamle = { i, t0 } bir taşın sürülmesi
function tahta(K, cx, t, hamle) {
  const w = TAHTA.w, h = TAHTA.h, y = MUST;
  K.rect(cx - w / 2, y - h, w, h, '#B07A45', LW * 0.7, 3);
  K.line(cx - w / 2 + 6, y - h / 2, cx + w / 2 - 6, y - h / 2, 2.5, '#8A5A2E');
  const n = 8;
  for (let i = 0; i < n; i++) {
    let x = cx - w / 2 + 12 + i * (w - 24) / (n - 1), lift = 0;
    if (hamle && i === hamle.i) { const u = seg(t, hamle.t0, 0.42); x += 14 * ease.state(u); lift = 16 * Math.sin(Math.PI * u); }
    K.rect(x - 7, y - h - 8 - lift, 14, 8, i % 2 ? '#2B2420' : '#F1EAD9', LW * 0.45, 3);
  }
}
const tasYeri = (cx, i) => [cx - TAHTA.w / 2 + 12 + i * (TAHTA.w - 24) / 7, MUST - TAHTA.h - 6];

// ═══════════════════════════ Mekân: mahalle kahvesi (iç + ön duvar kesiti + gece bahçesi) ═══════════════════════════
const IC = { ...M.ISIK.aksam, duvar: '#C8974A', bant: '#9C6F33', trim: '#E9D6A8', zemin: '#8C6A48', zeminCizgi: '#735536' };
function semaver(K, x, t) {   // çay ocağı tezgâhında semaver (iç; buhar döngüsü)
  K.rect(x - 150, 1180, 300, 320, '#7A4E2C', LW, 6); K.rect(x - 166, 1166, 332, 22, '#A87A4C', LW, 6);
  const { ctx } = K; ctx.beginPath(); ctx.moveTo(x - 50, 1166); ctx.lineTo(x - 60, 1010); ctx.quadraticCurveTo(x, 970, x + 60, 1010); ctx.lineTo(x + 50, 1166); ctx.closePath(); K.fs('#D9A441', LW);
  K.rect(x - 26, 980, 52, 24, '#B9862F', LW * 0.7, 6); K.line(x + 54, 1090, x + 92, 1100, 8, INK);
  H.buhar(K, x, 960, t, { k: 0.8, n: 2, periyot: 2.1, renk: '#FFF6E2' });
}
function asmaYaprak(K, x, y, r, t, i) {
  const a = 0.16 * Math.sin(TAU * t / 3.4 + i * 1.7), { ctx } = K;
  ctx.save(); ctx.translate(x, y); ctx.rotate(a);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-r, r * 0.4, -r * 0.2, r * 1.4); ctx.quadraticCurveTo(0, r * 1.1, r * 0.2, r * 1.4); ctx.quadraticCurveTo(r, r * 0.4, 0, 0);
  ctx.fillStyle = ['#4F7A3E', '#5E8A45', '#46703A'][i % 3]; ctx.fill(); ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
}
function lamba(K, x, t) {   // sokak lambası + çevresinde dönen iki pervane (düz renk; parlama yok)
  K.rect(x - 9, 560, 18, 940, '#2C3A38', LW * 0.7, 4);
  K.line(x, 580, x - 70, 560, 10, INK); K.line(x, 580, x - 70, 560, 5, '#2C3A38');
  K.poly([[x - 112, 560], [x - 28, 560], [x - 46, 600], [x - 94, 600]], '#2C3A38', LW * 0.7);
  K.rect(x - 92, 600, 44, 14, '#F3D98A', LW * 0.5, 4);
  for (let i = 0; i < 2; i++) { const a = TAU * t / (1.3 + 0.4 * i) + i * 2.2; K.circ(x - 70 + Math.cos(a) * (40 + 12 * i), 640 + Math.sin(a) * (22 + 6 * i), 5, '#EDE6D0', 2.5); }
}
function vitrinSaat(K, x, y, r, h, m) {   // çentiksiz kadran (diş gibi okunmasın)
  K.circ(x, y, r, '#F4ECD8', LW * 0.6);
  const am = m / 60 * TAU, ah = (h % 12) / 12 * TAU;
  K.line(x, y, x + Math.sin(ah) * r * 0.5, y - Math.cos(ah) * r * 0.5, 5, INK);
  K.line(x, y, x + Math.sin(am) * r * 0.74, y - Math.cos(am) * r * 0.74, 4, INK);
  K.circ(x, y, 4, INK, 0);
}
// Kahvenin kapısı (kesitte): kapalıyken lentodan eşiğe dolu ahşap kanat. ac 0..1: yalnız zaman atlamasında İsmet geçerken
// kanat içeri doğru açılır (iç tarafa katlanan dar yamuk), arkasında koyu kapı boşluğu.
function kapi(K, ac) {
  const x0 = DV.x0 + 8, x1 = DV.x1 - 8, y0 = DV.lento + 6, y1 = 1490;
  if (ac < 0.02) {
    K.rect(x0, y0, x1 - x0, y1 - y0, '#7A4E2C', LW * 0.8, 4);
    K.rect(x0 + 16, y0 + 40, x1 - x0 - 32, 250, '#8E5E36', LW * 0.5, 4);
    K.rect(x0 + 16, y0 + 330, x1 - x0 - 32, 300, '#8E5E36', LW * 0.5, 4);
    K.circ(x1 - 20, y0 + 300, 9, PAL.mustard, LW * 0.5);
    return;
  }
  K.rect(x0, y0, x1 - x0, y1 - y0, '#2A2420', LW * 0.8, 2);
  const w = (x1 - x0) * (1 - 0.72 * ac);   // kanat menteşede (sol) içe döner: görünen genişlik daralır
  K.poly([[x0, y0], [x0 + w, y0 + 30 * ac], [x0 + w, y1 - 30 * ac], [x0, y1]], '#7A4E2C', LW * 0.8);
}
function dukkan(K, x0, x1, t) {   // karşıdaki saatçi: kepengi yarı inik, camekânda saatler; asılı yuvarlak saat levhası
  const yb = 1318, yt = 760;
  K.rect(x0, yt, x1 - x0, yb - yt, '#3C5651', LW);
  K.rect(x0 + 30, yt + 150, x1 - x0 - 60, yb - yt - 150, '#E7D59A', LW);
  // camekân saatleri: çentiksiz düz kadran, yalnız akrep/yelkovan dönüyor; Hüsnü Usta'nın başından uzakta, sağ köşede ve alçakta
  // (eski hâli: çentikli kadran bıyığın altına denk geliyor, açık ağız gibi okunuyordu)
  for (let i = 0; i < 2; i++) vitrinSaat(K, x1 - 150 + i * 92, yt + 420, 26, 3 + i * 5 + t / 40, (t * 6 + i * 23) % 60);
  K.rect(x0 + 22, yt + 140, x1 - x0 - 44, 170, '#8C948E', LW * 0.8);                       // kepenk (yarı inik)
  for (let y = yt + 162; y < yt + 310; y += 22) K.line(x0 + 26, y, x1 - 26, y, 3, '#6E7671');
}
M.mekanEkle(KAHVE, {
  gen: [-800, 2200], dongu: ['semaver buharı', 'duvar saati', 'lamba pervaneleri', 'asma yaprakları', 'saatçinin saatleri'],
  arka(K, t, { durum }) {
    const { ctx } = K;
    // — dış: gece gökyüzü, karşı sıra dükkânlar, kaldırım (bahçe zemini)
    ctx.fillStyle = '#16302F'; ctx.fillRect(DV.x1, -600, 1600, 2200);
    K.circ(1500, 330, 44, '#EDE6D0', LW * 0.6);
    K.rect(DV.x1, 820, 260, 498, '#2E4743', LW);
    dukkan(K, 1060, 1440, t);
    K.rect(1440, 900, 400, 418, '#2E4743', LW);
    ctx.fillStyle = '#7F7766'; ctx.fillRect(DV.x1, 1318, 1600, 182); K.line(DV.x1, 1318, 2400, 1318, LW);
    ctx.fillStyle = '#9A8F78'; ctx.fillRect(DV.x0, 1500, 1700, 900); K.line(DV.x1, 1500, 2400, 1500, LW);
    for (let x = DV.x1; x < 2400; x += 170) K.line(x, 1500, x - 120, 2400, 3, '#857A64');
    lamba(K, 1760, t);
    // asma çardağı: direkler, kiriş, yapraklar, ampul dizisi (düz renk)
    K.rect(1580, 560, 20, 940, '#6B4A2E', LW * 0.7, 4);
    K.rect(DV.x1, 548, 860, 22, '#6B4A2E', LW * 0.7, 4);
    for (let i = 0; i < 11; i++) asmaYaprak(K, DV.x1 + 40 + i * 78, 566, 30, t, i);
    ctx.beginPath(); ctx.moveTo(DV.x1, 600); ctx.quadraticCurveTo(1180, 680, 1580, 600); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    for (let i = 0; i < 7; i++) { const u = (i + 0.5) / 7, x = lerp(DV.x1, 1580, u), y = 600 + 160 * u * (1 - u) * 0.5 * 2; K.circ(x, y + 14, 10, ['#F3D98A', '#E9A75A', '#F3D98A'][i % 3], 3); }
    // — iç: duvar, çerçeveli resim, raf, semaver, sarkan lamba
    M.oda(K, { x0: -1400, x1: DV.x0, isik: IC, duvar: 'duz', zemin: 'karo' });
    K.rect(-300, 640, 260, 190, '#7A4E2C', LW); K.rect(-282, 658, 224, 154, '#9FC1B4', LW * 0.6);
    K.poly([[-282, 812], [-210, 720], [-150, 780], [-110, 740], [-58, 812]], '#5E8A6A', LW * 0.5);
    K.rect(-1160, 900, 260, 18, '#7A4E2C', LW * 0.7, 4);
    for (let i = 0; i < 3; i++) K.rect(-1140 + i * 82, 836, 64, 64, ['#B5482A', '#2F7F7A', '#E7C46A'][i], LW * 0.6, 8);
    semaver(K, -880, t);
    M.duvarSaati(K, 540, 690, 46, durum.saat ?? 20.5, t);
    K.line(160, -100, 160, 520, 4, INK); K.poly([[110, 520], [210, 520], [190, 556], [130, 556]], '#E7C46A', LW * 0.6);
    // — ön duvar kesiti: tavandan zemine kesintisiz; lentonun altında kapalı ahşap kapı (pencere, aralık yok)
    // (4 Ara) duvar kapının iki yanında da zemine kadar iner: kalınlık (iki yan yüz koyu şerit), derz çizgisi ve koyu kapı kasası
    K.rect(DUV.x0, -600, DUV.x1 - DUV.x0, 2090, '#E3D2AE', LW);
    K.rect(DUV.x0, -600, 16, 2090, '#BFA779', LW * 0.6); K.rect(DUV.x1 - 16, -600, 16, 2090, '#BFA779', LW * 0.6);
    K.line(DUV.x0 + 30, DV.lento, DUV.x0 + 30, 1490, 3, '#CDB98F'); K.line(DUV.x1 - 30, DV.lento, DUV.x1 - 30, 1490, 3, '#CDB98F');
    K.rect(DV.x0 - 10, DV.lento, DV.x1 - DV.x0 + 20, 1490 - DV.lento, '#4E3220', LW * 0.8, 2);   // kasa
    kapi(K, durum.kapi || 0);
    K.rect(DV.x0 - 10, DV.lento - 18, DV.x1 - DV.x0 + 20, 26, '#7A4E2C', LW * 0.7, 4);
    K.rect(DUV.x0 - 6, 1490, DUV.x1 - DUV.x0 + 12, 14, '#B9A27A', LW * 0.6, 3);
  },
});

// ═══════════════════════════ Karakter yerleşimi ═══════════════════════════
const otur = (key, o = {}) => H.otur(key, { x: OT[key].x, facing: OT[key].f, s: SC[key], ...o });
const onden = (key, x, o = {}) => H.kisi(key, { x, s: SC[key], ...POZ.dur, ...o });
const basY = (key, p) => H.eklem(key, p, 'head');

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05, cevap: T('d3>') + 0.15,
    i1: T('i1'), hik: T('i1:0'), hus: T('i1:2'), i1s: T('i1>'),
    h1: T('h1'), h1s: T('h1>'), u1: T('u1'), u1s: T('u1>'),
    i2: T('i2'), icer: T('i2:1'), bah: T('i2:3'), birden: T('i2:7'), cay: T('i2:11'), i2s: T('i2>'),
    i3: T('i3'), hamle: T('i3:3'), i3s: T('i3>'),
    h2: T('h2'), marifet: T('h2:4'), h2s: T('h2>'),
    i4: T('i4'), sizden: T('i4:7'), i4s: T('i4>'),
    n1: T('n1'), n1s: T('n1>'),
  };
  tm.kalk = 0.3;                                    // İsmet kare 0'da tepsiyi kaldırır
  tm.hikKes = tm.h1 - 0.15; tm.husKes = tm.u1 - 0.15; tm.kapi2 = tm.i2 - 0.15;
  tm.evet = tm.i2s + 0.12;                         // iki usta başını sallar
  tm.bahce = tm.i3 - 0.62; tm.koyD = tm.bahce + 0.12; tm.husHamle = tm.i3s + 0.2;
  tm.ic = tm.h2 - 0.78; tm.koyI = tm.ic + 0.12; tm.isHamle = tm.marifet + 0.1;
  tm.gece = tm.isHamle + 0.95; tm.atla = tm.gece + 0.25; tm.atlaD = 1.9;  // zaman atlaması (kadraj sabit)
  tm.hap0 = tm.atla + tm.atlaD - 0.55; tm.hap1 = tm.i4 + 1.6;
  tm.necKes = tm.n1 - 0.3; tm.sayac = cd0;
  const film = H.sahneler([
    { id: 'kapi', t0: 0, cam: [[0, GZ - 0.01, GX, 1176], [tm.hikKes - 0.1, GZ, GX, 1172]] },
    { id: 'hik', t0: tm.hikKes, cam: [[0, 1.4, 563, 1080], [tm.husKes - 0.1, 1.42, 562, 1078]] },   // tepsi ve bardaklar kadrajda; Hüsnü'nün saçı kenarda kalmaz
    { id: 'hus', t0: tm.husKes, kisa: true, cam: [[0, 1.4, 965, 1080], [tm.kapi2 - 0.1, 1.43, 967, 1078]] },
    { id: 'kapi2', t0: tm.kapi2, cam: [[0, GZ - 0.01, GX, 1146], [tm.bahce - 0.1, GZ, GX, 1140]] },
    { id: 'bahce', t0: tm.bahce, cam: [[0, 1.3, 1245, 1110], [tm.ic - 0.1, 1.34, 1247, 1106]] },   // (4 Ara) İsmet'in yüzü x 920'nin içinde
    { id: 'ic', t0: tm.ic, cam: [[0, 1.3, 270, 1110], [tm.gece - 0.1, 1.34, 268, 1106]] },
    { id: 'gece', t0: tm.gece, cam: [[0, GZ - 0.01, GX, 1110], [tm.atla + tm.atlaD, GZ - 0.01, GX, 1110], [tm.necKes - 0.1, GZ, GX, 1106]] },
    { id: 'necmi', t0: tm.necKes, cam: [[0, 1.16, -170, 1150], [tm.sayac - 0.1, 1.3, -166, 1140]] },   // (4 Ara) yalnız Necmi: Hikmet'in yüzü kenarda yarım kalıyordu, kadraj dışı
    { id: 'sayac', t0: tm.sayac, cam: [[0, GZ - 0.02, GX, 1150]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, 1.4, -160, 1080]] },
    { id: 'cevap', t0: tm.cevap, cam: [[0, GZ - 0.01, GX, 1176], [tm.end - 0.2, GZ, GX, 1172]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/sert kesme sayısı|aynı hedef/.test(w)) console.error('sahne uyarısı: ' + w);
  const kim = l => /^i\d/.test(l.id) ? { ...l, who: IS } : l.id === 'u1' ? { ...l, who: HU } : l;
  const tlD = { ...tl, lines: tl.lines.map(kim) };
  return { tm, film, tlD };
}

// Sayaç (ekran): halka + "SEN DE DÜŞÜN!" hapı, altyazının yerinde (sayaçta altyazı yok); yüzleri örtmez
function sayac(K, t, t1, y, { dur = 10 } = {}) {
  const t0 = t1 - dur;
  if (t < t0 - 0.05 || t >= t1) return;
  const { ctx } = K, inU = H.spring(t - (t0 - 0.05), H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, t1 - 0.3, 0.3));
  const left = Math.max(0, t1 - t), n = Math.min(dur, Math.ceil(left - 1e-6)), since = 1 - (left % 1 || 1);
  const pulse = 1 + 0.16 * (1 - ease.enter(clamp01(since / 0.35)));
  ctx.font = '900 46px Rubik'; const bw = ctx.measureText('SEN DE DÜŞÜN!').width + 48;
  const hot = n <= 3, r = 44, gap = 22, tot = 2 * r + gap + bw, x = 540 - tot / 2 + r, px = 540 + tot / 2 - bw / 2;
  ctx.save(); ctx.translate(x, y); ctx.scale(inU * out, inU * out);
  K.circ(6, 8, r, INK, 0); K.circ(0, 0, r, PAL.paper, LW);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r - 9, -Math.PI / 2, -Math.PI / 2 + TAU * (left / dur)); ctx.closePath();
  ctx.fillStyle = hot ? PAL.coral : PAL.mustard; ctx.fill();
  K.circ(0, 0, r * 0.72, PAL.paper, LW * 0.8);
  ctx.save(); ctx.scale(pulse, pulse); K.text(String(Math.max(n, 0)), 0, 17, 48, hot ? PAL.red : INK, 900); ctx.restore();
  ctx.restore();
  ctx.save(); ctx.translate(px, y); ctx.scale(inU * out, inU * out);
  K.rect(-bw / 2 + 5, -31 + 7, bw, 62, INK, 0, 31); K.rect(-bw / 2, -31, bw, 62, PAL.mustard, LW, 31);
  K.text('SEN DE DÜŞÜN!', 0, 17, 46, INK, 900);
  ctx.restore();
}

// ═══════════════════════════ draw ═══════════════════════════
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlD, S, {
  drift: 0.008,
  split: { i1: 4, i2: 5, i4: 3 },
  kamera(cam, t, B) {
    const { tm } = S;
    if (B.sc.id === 'sayac') {   // sayaç boyunca doğrusal itme 0,89 → 0,91 (yüzler güvenli alanda kalır)
      const u = clamp01((t - tm.sayac) / (tm.buldum - tm.sayac));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(GZ - 0.02), Math.log(GZ), u)), cx: GX, cy: lerp(1150, 1136, u) });
    }
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  kartSon: -1,
  ekran(K, t, B) {
    const { tm } = S;
    const top = t < tm.proof ? 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 }) : 300;
    H.zamanHapi(K, t, tm.hap0, tm.hap1, 'GECE YARISI', { y: top + 50, saat: 24 });
    sayac(K, t, tm.cd, 1350, { dur: ep.cdSure || 10 });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

// ═══════════════════════════ Dünya ═══════════════════════════
const ATLA_YOL = [[340, 1140], [1140, 340], [340, KX]];   // zaman atlamasında İsmet'in üç geçişi (iç → bahçe → iç → kapı)
function saatAt(t, tm) {
  if (t < tm.atla) return 20.5 + t / 60;
  const u = ease.state(seg(t, tm.atla, tm.atlaD));
  return lerp(20.5 + tm.atla / 60, 24.0, u) + Math.max(0, t - tm.atla - tm.atlaD) / 60;
}

function sahne(K, t, S, B) {
  const { tm, tlD } = S, { heads, sc } = B, id = sc.id;
  const gece = t >= tm.atla + tm.atlaD * 0.5;          // zaman atlamasının ortasından sonra gece yarısı
  // kapı yalnız zaman atlamasında, İsmet kapıdan geçerken açılır; başka her karede kapalı
  let kapiAc = 0;
  if (id === 'gece' && t >= tm.atla && t < tm.atla + tm.atlaD) {
    const L = ATLA_YOL, d = tm.atlaD / L.length, k = Math.min(L.length - 1, Math.floor((t - tm.atla) / d));
    const x = H.yuru(IS, t, { t0: tm.atla + k * d, t1: tm.atla + (k + 1) * d, x0: L[k][0], x1: L[k][1], s: SC[IS] }).x;
    kapiAc = ease.state(clamp01(1 - (Math.abs(x - KX) - 110) / 140));
    kapiAc *= 1 - ease.state(seg(t, tm.atla + tm.atlaD - 0.28, 0.28));   // son geçişte kapının önünde durur: kanat arkasında kapanır
  }
  M.mekanCiz(K, KAHVE, 'arka', t, { durum: { saat: saatAt(t, tm), kapi: kapiAc } });

  // ——— Necmi (yalnız içerinin sol köşesinde; 'necmi' ve 'buldum' planlarında görünür) ———
  if (id === 'necmi' || id === 'buldum' || id === 'cevap') {
    const np = otur('necmi', { expr: id === 'buldum' ? IF.gulus : IF.dusun, head: { tilt: 2, look: [0.5, 0.05] } });
    if (id === 'necmi') {   // (4 Ara) yalnız Necmi kadrajda: gazeteden başını kaldırıp kapıya bakar, öne eğilir (iki döngü: bakış, gövde)
      np.expr = t > tm.n1 - 0.25 ? IF.merak : IF.dusun;
      const u = t - tm.necKes;
      np.head = { ...np.head, tilt: 2 + 4 * Math.sin(TAU * u / 2.4), look: [0.5, lerp(0.35, 0.05, W(t, tm.necKes + 0.2, 0.5)) + 0.06 * Math.sin(TAU * u / 1.7)] };
      np.lean = 2 + 6 * W(t, tm.n1 - 0.3, 0.5) + 2 * Math.sin(TAU * u / 2.1);
    }
    const o = H.oturak('necmi', np); M.sandalye(K, o.x, o.y, { yon: 1, w: 118, sirt: 160 });
    np.y -= H.buldumHop(t, tm.buldum, 50);
    const nc = oyna(K, t, tlD, 'necmi', np, { heads, R: [[BARDAK.nec - 4, MUST - 30], 1, 'A'] });
    masa(K, MASA.nec);
    K.rect(MASA.nec[0] + 22, MUST - 10, 96, 10, '#E9E1CC', LW * 0.5, 2); K.line(MASA.nec[0] + 30, MUST - 5, MASA.nec[0] + 108, MUST - 5, 2, '#9A927E');   // katlanmış gazete
    bardak(K, [BARDAK.nec, MUST], 1, 0.6); nc.tut('R');
    if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, basY('necmi', np), { son: tm.proof, k: np.s / 245 });
  }

  // ——— İçerideki masa: Hikmet Bey (sırtı duvara, yüzü sola) ———
  const hp = otur('hikmet', { expr: IF.ciddi, head: { tilt: 0, look: [0.4, 0.1] } });
  const hikKon = t >= tm.h1 - 0.15 && t < tm.h1s + 0.3 || t >= tm.h2 - 0.15 && t < tm.h2s + 0.3;
  if (hikKon) hp.expr = IF.kizgin;
  if (t >= tm.h2 - 0.2 && t < tm.gece) { hp.expr = t < tm.h2s + 0.2 ? IF.emin : IF.dusun; hp.head.look = [0.5, 0.35]; }
  if (gece) { hp.expr = IF.asik; hp.head = { ...hp.head, tilt: -6, look: [0.3, 0.25] }; }
  if (t >= tm.evet - 0.05 && t < tm.evet + 0.8) H.onayla(hp, t, tm.evet, 2, 0.34);
  if (id === 'gece' && t > tm.atla && t < tm.atla + tm.atlaD) hp.lean = 3 + 8 * Math.abs(Math.sin(TAU * (t - tm.atla) / 1.2));   // hızlandırılmış: tahtaya eğilip doğrulur

  // ——— Bahçedeki masa: Hüsnü Usta (sırtı duvara, yüzü sağa) ———
  const up = otur(HU, { expr: IF.ciddi, head: { tilt: 0, look: [0.4, 0.1] } });
  if (t >= tm.u1 - 0.15 && t < tm.u1s + 0.3) up.expr = IF.kizgin;
  if (t >= tm.i3 - 0.2 && t < tm.ic) { up.expr = IF.dusun; up.head.look = [0.5, 0.35]; }
  if (gece) { up.expr = IF.asik; up.head = { ...up.head, tilt: -6, look: [0.3, 0.25] }; }
  if (t >= tm.evet + 0.1 && t < tm.evet + 0.9) H.onayla(up, t, tm.evet + 0.12, 2, 0.34);
  if (gece && t >= tm.sizden && t < tm.sizden + 1.4) up.head.look = [0.3 + 0.25 * Math.sin(TAU * (t - tm.sizden) / 0.7), 0.25];   // başını iki yana sallar
  if (id === 'sayac') {   // sayaç: iki usta homurdanır (bakış iner kalkar), sırayla
    hp.head.look = [0.3, 0.2 + 0.12 * Math.sin(TAU * (t - tm.sayac) / 3.1)];
    up.head.look = [0.3 + 0.2 * Math.sin(TAU * (t - tm.sayac) / 2.6), 0.25];
  }
  if (id === 'gece' && t > tm.atla && t < tm.atla + tm.atlaD) up.lean = 3 + 8 * Math.abs(Math.sin(TAU * (t - tm.atla) / 1.1 + 1));


  // ——— İsmet: kapıda (önden) · bahçede ve içeride masanın arkasında (önden) · zaman atlamasında yürür (yandan) ———
  const dolu2 = [[-34, 1], [34, 1]], bos3 = [[-46, 0.08], [0, 0.05], [46, 0.1]];
  const atlamada = id === 'gece' && t >= tm.atla && t < tm.atla + tm.atlaD;
  let ip, iO = { heads }, tsd = 'R', tepsiEl, tepsiB = dolu2, elBardak = null, bsd = null, bez = false;
  if (id === 'bahce' || id === 'ic') {
    const dis = id === 'bahce', koy = dis ? tm.koyD : tm.koyI;
    ip = onden(IS, dis ? ISX.dis : ISX.ic, { expr: IF.sevimli, head: { tilt: 0, look: [dis ? -0.5 : 0.5, 0.3] } });
    tsd = dis ? 'R' : 'L'; bsd = dis ? 'L' : 'R';                     // tepsi dış elde, bardak masaya yakın elde
    const a = H.elYeri(IS, ip, tsd, 'asagi'); tepsiEl = [a[0] + (dis ? 26 : -26), a[1] - 6];
    tepsiB = [[dis ? 34 : -34, 1]];
    const sx = dis ? 10 : -10, hedef = [dis ? BARDAK.dis : BARDAK.ic, MUST], bas = [hedef[0], MUST - 46];
    const u = W(t, koy, 0.3), cek = W(t, koy + 0.42, 0.32);
    if (t < koy + 0.42) { elBardak = kar(bas, hedef, u); iO[bsd] = [[elBardak[0] + sx, elBardak[1] - 40], 1, 'A']; }
    else if (cek < 1) iO[bsd] = [[hedef[0] + sx, hedef[1] - 40], 1 - cek, 'A'];
    if (!dis && t > tm.isHamle - 0.5 && t < tm.isHamle + 1.0) {          // içeride ilk taşı İsmet sürer
      const tas = tasYeri(TAHTA.ic, 6), w = pIn(t, tm.isHamle - 0.4, tm.isHamle + 0.55, 0.3);
      iO[bsd] = [[tas[0] + 14 * W(t, tm.isHamle, 0.42) + 6, tas[1] - 14], w, 'A'];
    }
    if (dis && t > tm.i3 - 0.1 && t < tm.i3s + 0.5) {                     // "Buyur usta": açık avuç tahtaya doğru
      iO[bsd] = [[TAHTA.dis + 80, MUST - 80], pIn(t, tm.i3, tm.i3s + 0.2, 0.3), 'A'];
      ip.expr = IF.emin; ip.head.look = [-0.5, 0.2];
    }
  } else if (atlamada) {
    // hızlandırılmış: üç geçiş (iç → bahçe → iç → kapı), yandan, tepsi yakın elde
    const L = ATLA_YOL, n = L.length, d = tm.atlaD / n, k = Math.min(n - 1, Math.floor((t - tm.atla) / d));
    ip = H.yuru(IS, t, { t0: tm.atla + k * d, t1: tm.atla + (k + 1) * d, x0: L[k][0], x1: L[k][1], s: SC[IS] });
    ip.expr = IF.sevimli;
    const a = H.elYeri(IS, ip, 'R', 'asagi'); tepsiEl = [a[0] + 14 * ip.facing, a[1] - 6]; tsd = 'R';
    tepsiB = k === 2 ? bos3 : dolu2;
  } else {
    // kapı boşluğunda, önden. Tepsi sağ elde; "içeride"de sol avuç sola, "bahçede"de tepsili el sağa açılır
    ip = onden(IS, KX, { expr: IF.sevimli, head: { tilt: 0, look: [0, 0.05] } });
    tsd = 'R';
    const kalk = id === 'kapi' ? W(t, tm.kalk, 0.4) * (1 - W(t, tm.kalk + 1.8, 0.4)) : 0;
    let tx = KX + 118, ty = 1300 - 54 * kalk;
    if (t < tm.i1s + 0.3) ip.head.look = [t >= tm.hik + 0.05 && t < tm.hus - 0.05 ? -0.6 : t >= tm.hus - 0.05 ? 0.6 : 0, 0.05];
    if (t >= tm.i2 - 0.2 && t < tm.i2s + 0.3) {
      const a = pIn(t, tm.icer - 0.3, tm.bah - 0.3, 0.28), b = pIn(t, tm.bah - 0.25, tm.birden + 0.2, 0.28);
      if (a > 0.01) iO.L = [[KX - 150, 1100], a, 'B'];   // (4 Ara) el duvarın önünde kalır, Hikmet'e uzanmaz
      tx += 70 * b; ty -= 60 * b;
      ip.head.look = [a > 0.5 ? -0.55 : b > 0.5 ? 0.55 : 0, 0.05];
    }
    if (gece) tepsiB = bos3;
    if (id === 'sayac') {   // sayaç: tepsi sol elde, sağ eldeki bezle kenarını siler (döngü)
      tsd = 'L'; tx = KX - 118; ty = 1300;
      const a = TAU * (t - tm.sayac) / 1.5;
      iO.R = [[tx + 46 + 22 * Math.cos(a), ty + 104 + 6 * Math.sin(a)], 1, 'A']; bez = true;
      ip.head.look = [0.1 * Math.sin(TAU * (t - tm.sayac) / 4.2), 0.35];
    }
    tepsiEl = [tx, ty]; iO[tsd] = [tepsiEl, 1, 'A'];
    if (gece && id !== 'sayac' && t >= tm.i4 - 0.15 && t < tm.i4 + 1.3) iO.L = [[KX - 110, 935], pIn(t, tm.i4 - 0.15, tm.i4 + 1.0, 0.28), 'B'];   // "İyi geceler": el omuz hizasında kalkar (Hikmet'in başına uzanmaz)
  }
  if ((id === 'kapi' && t < tm.i1s + 0.3) || (t >= tm.i2 - 0.2 && t < tm.i2s + 0.3) || (t >= tm.i4 - 0.2 && t < tm.i4s + 0.3)) ip.expr = IF.gulus;
  if (gece && id !== 'gece') ip.expr = IF.sevimli;

  // ——— Çizim: sandalyeler → İsmet (derinde) → oturanlar → masalar → tahta → bardaklar → tutan eller ———
  const hikVar = id !== 'necmi';   // (4 Ara) Necmi planında Hikmet çizilmez (sağ kenarda yarım baş kalmasın)
  const hs = H.oturak('hikmet', hp); if (hikVar) M.sandalye(K, hs.x, hs.y, { yon: -1, w: 118, sirt: 160 });
  const husVar = id !== 'hik';   // Hikmet yakın planında Hüsnü kadraj dışı (kenarda yarım saç kalmasın)
  const us = H.oturak(HU, up); if (husVar) M.sandalye(K, us.x, us.y, { yon: 1, w: 118, sirt: 160 });
  const ic = atlamada ? null : oyna(K, t, tlD, IS, ip, iO);
  const hO = { heads };
  if (id === 'ic' && t > tm.h2s) hO.R = [[BARDAK.ic + 8, MUST - 34], pIn(t, tm.h2s + 0.05, tm.gece + 1, 0.3), 'A'];   // bardağına uzanır
  const uO = { heads }, tasD = tasYeri(TAHTA.dis, 2);
  if (id === 'bahce' && t > tm.husHamle - 0.4) uO.R = [[tasD[0] + 14 * W(t, tm.husHamle, 0.42) - 4, tasD[1] - 14], pIn(t, tm.husHamle - 0.32, tm.husHamle + 0.6, 0.3), 'A'];
  const hc = hikVar ? oyna(K, t, tlD, 'hikmet', hp, hO) : null;
  const uc = husVar ? oyna(K, t, tlD, HU, up, uO) : null;
  const icA = ic || oyna(K, t, tlD, IS, ip, iO);   // zaman atlamasında yürüyen İsmet ustaların önünden geçer (görünsün)
  masa(K, MASA.ic); masa(K, MASA.dis);
  if (id === 'ic') tahta(K, TAHTA.ic, t, { i: 6, t0: tm.isHamle });
  if (id === 'bahce') tahta(K, TAHTA.dis, t, { i: 2, t0: tm.husHamle });
  // masadaki bardaklar: oyun başlayınca dolu; gece yarısı boş
  const bI = id === 'ic' ? t >= tm.koyI + 0.3 : t >= tm.gece, bD = id === 'bahce' ? t >= tm.koyD + 0.3 : t >= tm.gece;
  if (bI) bardak(K, [BARDAK.ic, MUST], 1, gece ? 0.06 : 1);
  if (bD) bardak(K, [BARDAK.dis, MUST], 1, gece ? 0.06 : 1);
  if (elBardak) bardak(K, elBardak, 1, 1);
  if (bsd && iO[bsd] && iO[bsd][1] > 0.6) icA.tut(bsd);
  if (uO.R && uO.R[1] > 0.6) uc.tut('R');
  if (hO.R && hO.R[1] > 0.6) hc.tut('R');
  tepsi(K, tsd === 'L' ? icA.handL : icA.handR, { bardaklar: tepsiB });
  icA.tut(tsd);
  if (bez) { const e = icA.handR; K.rect(e[0] - 24, e[1] - 8, 48, 34, '#F4F1EA', LW * 0.6, 8); icA.tut('R'); }
  if (!gece) {   // çay buharı
    if (bI) H.buhar(K, BARDAK.ic, MUST - 70, t, { k: 0.4, n: 2, renk: '#FFF6E2' });
    if (bD) H.buhar(K, BARDAK.dis, MUST - 70, t + 0.7, { k: 0.4, n: 2, renk: '#FFF6E2' });
  }
}
