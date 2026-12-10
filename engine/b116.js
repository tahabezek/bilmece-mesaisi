// Bölüm 116 · KAHVEDE YEMİN (v4 "hikâye" dili, hikâye bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_116_v5.md).
// Logline: Necmi, mahallenin cimrisi Cemil Bey'den beş yüz lirasını ister; Cemil Bey "Ödedim" der. Yalan yere yemin etmeyen
// Cemil Bey katlı gazetesini Necmi'ye tutturur, elini kaldırıp "Vallahi o parayı Necmi'nin eline verdim" der, gazetesini geri
// alıp kalkar. Hikmet Bey güler: "Dur Cemil Bey, o gazeteyi bir aç." (Cevap arşivde kalır, kesilir.)
// GÖSTERİM: gazete hep aynı katlı ön yüz (150 × 100, kalınlık çizilmez); içi, arası, kenardan görünen kâğıt hiçbir karede
// yok; parayı koyduğu an yok; gazete tek başına plan almaz; Necmi tutarken Cemil Bey'e bakar.
// Mekân: mahalle kahvesi (113'ün kahvesinin içi), öğleden sonra; sağda sokağa bakan pencere.
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Kadro (cast.js'e dokunulmaz) ═══════════════════════════
const IS = 'b116_ismet', CE = 'b116_cemil', KE = 'necmi', HK = 'hikmet';   // KE: alacaklı Necmi (masanın arkasında, önden)
if (!H.CARDS[IS]) {
  const g = H.CARDS.genc;
  // İsmet: 104'teki yeni kartın (b104_ismet) birebir kopyası: düz yana taranmış saç, kalın bıyık, beyaz ceket, kırmızı papyon.
  // (4 Ara) Kerem'in diken saçı ve bordo yeleği kaldırıldı: konuşan İsmet'i izleyici Kerem sanmasın. Ölçü ve ses aynı.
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
  // Cemil Bey: mahallenin cimrisi, yetmişine yakın. Uzun, ince, hafif kambur; tepesi açık kır saç, dikdörtgen gözlük,
  // bıyıksız; eskimiş gri hırka, krem gömlek, koyu pantolon. Siluet: ince uzun boyun + kambur + koltuk altında gazete.
  H.CARDS[CE] = {
    ...g, key: CE, name: 'Cemil Bey', role: 'mahallenin cimrisi (yan karakter)', seed: 1161,
    head: { w: 0.84, h: 1.06, ear: 0.14 }, neck: 0.1,
    torso: { ...g.torso, len: 0.94, shoulder: 0.6, hip: 0.56, depth: 0.42, belly: 0.03, color: '#5D6660', shade: '#4B534E' },
    arm: { ...g.arm, upper: 0.46, lower: 0.44, w: 0.16, color: '#5D6660', shade: '#4B534E' },
    leg: { ...g.leg, upper: 0.46, lower: 0.44, w: 0.18, color: '#3E3A36', shade: '#302D2A' },
    shoe: { ...g.shoe, color: '#4A3122' },
    skin: '#D9A57E', skinShade: '#BF8A63', hair: '#C9C2B6',
    eyes: { gap: 0.32, w: 0.16, h: 0.19, y: 0.04, lid: 0.32 },
    features: ['cardigan', 'baldSides', 'glassesRect'],
  };
}
const SC = { [HK]: 250, [KE]: 225, [IS]: 222, [CE]: 240 };

const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  ciddi: { brow: 0.02, browTilt: 0.22, eye: 0.95, pupil: 1, curve: -0.04, open: 0, w: 0.9 },
  kizgin: { brow: -0.02, browTilt: 0.4, eye: 0.9, pupil: 1, curve: -0.2, open: 0, w: 0.85 },
  emin: { brow: -0.02, browTilt: 0.18, eye: 0.9, pupil: 1, curve: 0.2, open: 0, w: 0.9 },
  kurnaz: { brow: 0.03, browTilt: 0.1, eye: 0.78, pupil: 1, curve: 0.26, open: 0, w: 0.85 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  sevimli: { brow: 0.06, browTilt: -0.12, eye: 1.1, pupil: 0.9, curve: 0.34, open: 0, w: 0.9 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.8, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
  donuk: { brow: 0.1, browTilt: -0.08, eye: 1.18, pupil: 0.8, curve: -0.06, open: 0, w: 0.75 },   // yakalanmış, donakalmış
};

// ═══════════════════════════ Ölçüler (dünya; zemin 1500) ═══════════════════════════
const KAHVE = 'b116_kahve';
const MUST = 1258;                                   // masa üstü
const MASA = [330, 750];                             // Hikmet ile Cemil'in masası (yandan)
const HX = 220, CX = 860, KX = 540, ISX = 1050;       // Hikmet (oturur, sağa bakar) · Cemil (oturur, sola bakar) · Necmi (masanın arkasında, önden) · İsmet
const BARDAK = { hik: 392, cem: 718 };               // masadaki çay bardakları (x)
const GZ = { w: 150, h: 100 };                       // katlı gazete (ön yüz); kalınlık çizilmez
const YEMIN = { dx: 150, dy: -10 };                  // yemin eli: baş merkezine göre (Cemil sola bakar; +x başın arkası)

// ═══════════════════════════ Nesneler ═══════════════════════════
function bardak(K, [x, y], k = 1, dolu = 1) {   // ince belli çay bardağı (tabaklı); (x, y) tabağın altı
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  K.rect(-26, -7, 52, 7, '#F4F1EA', LW * 0.5, 3);
  const yol = c => { c.beginPath(); c.moveTo(-15, -62); c.lineTo(15, -62); c.quadraticCurveTo(7, -40, 11, -20); c.quadraticCurveTo(13, -9, 0, -8); c.quadraticCurveTo(-13, -9, -11, -20); c.quadraticCurveTo(-7, -40, -15, -62); c.closePath(); };
  yol(ctx); ctx.fillStyle = '#E9F0EC'; ctx.fill();
  if (dolu > 0) { ctx.save(); yol(ctx); ctx.clip(); ctx.fillStyle = '#B5482A'; ctx.fillRect(-20, -8 - 50 * dolu, 40, 50 * dolu); ctx.restore(); }
  yol(ctx); ctx.lineWidth = LW * 0.6; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
// Tabaksız ince belli bardak (elde): (x, y) bardağın dibi
function bardakEl(K, [x, y], dolu = 0.8) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y + 8); bardak(K, [0, 0], 1, dolu); ctx.restore();
}
// Askılı çay tepsisi (113'teki): el askının tepesindedir; tepsi 112 px aşağıda
function tepsi(K, el, { bardaklar = [] } = {}) {
  const { ctx } = K; ctx.save(); ctx.translate(el[0], el[1]);
  const y = 112;
  ctx.beginPath(); ctx.moveTo(-70, y - 4); ctx.quadraticCurveTo(-60, 8, 0, 0); ctx.quadraticCurveTo(60, 8, 70, y - 4);
  ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-70, y - 4); ctx.quadraticCurveTo(-58, 10, 0, 0); ctx.quadraticCurveTo(58, 10, 70, y - 4); ctx.lineWidth = 2.5; ctx.strokeStyle = '#C9C3B4'; ctx.stroke();
  for (const [dx, d] of bardaklar) bardak(K, [dx, y], 0.8, d);
  ctx.beginPath(); ctx.ellipse(0, y + 2, 84, 11, 0, 0, TAU); ctx.fillStyle = '#C9C3B4'; ctx.fill(); ctx.lineWidth = LW * 0.7; ctx.strokeStyle = INK; ctx.stroke();
  K.circ(0, 0, 8, '#C9C3B4', LW * 0.5);
  ctx.restore();
}
function masa(K, [x0, x1]) {   // mermer üstlü kahve masası (yandan)
  const xm = (x0 + x1) / 2;
  K.rect(xm - 14, MUST + 18, 28, 1500 - MUST - 30, '#3A3330', LW * 0.6, 4);
  K.rect(xm - 70, 1484, 140, 16, '#3A3330', LW * 0.6, 6);
  K.rect(x0, MUST, x1 - x0, 20, '#EDE6D8', LW, 6);
  K.line(x0 + 30, MUST + 10, x0 + 90, MUST + 10, 3, '#C9BFAE');
}
// Katlı gazete: hep aynı ön yüz (başlık bandı, iki başlık çizgisi, sütun çizgileri, gri resim). Yazı yok; kalınlık yok.
function gazete(K, [x, y], rot = 0) {
  const { ctx } = K, w = GZ.w, h = GZ.h;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  K.rect(-w / 2, -h / 2, w, h, '#EDE8DA', LW * 0.7, 3);
  K.rect(-w / 2 + 10, -h / 2 + 9, w - 20, 13, '#3B3A36', 0, 2);
  K.line(-w / 2 + 12, -h / 2 + 34, w / 2 - 12, -h / 2 + 34, 6, '#5A5852');
  K.line(-w / 2 + 12, -h / 2 + 46, w / 2 - 40, -h / 2 + 46, 6, '#5A5852');
  K.rect(-w / 2 + 12, -h / 2 + 58, 46, 32, '#A8A397', LW * 0.35, 2);
  for (let i = 0; i < 4; i++) K.line(-w / 2 + 68, -h / 2 + 61 + i * 9, w / 2 - 12, -h / 2 + 61 + i * 9, 3, '#9C988C');
  K.line(w / 2 - 3, -h / 2 + 3, w / 2 - 3, h / 2 - 3, 4, '#CFC8B6');   // kat yeri (sağ kenar)
  ctx.restore();
}

// ═══════════════════════════ Mekân: mahalle kahvesi, öğleden sonra ═══════════════════════════
const IC = { ...M.ISIK.gunduz, duvar: '#C8974A', bant: '#9C6F33', trim: '#E9D6A8', zemin: '#8C6A48', zeminCizgi: '#735536' };
function semaver(K, x, t) {   // çay ocağı tezgâhı ve semaver (buhar döngüsü)
  K.rect(x - 170, 1180, 340, 320, '#7A4E2C', LW, 6); K.rect(x - 186, 1166, 372, 22, '#A87A4C', LW, 6);
  const { ctx } = K; ctx.beginPath(); ctx.moveTo(x - 50, 1166); ctx.lineTo(x - 60, 1010); ctx.quadraticCurveTo(x, 970, x + 60, 1010); ctx.lineTo(x + 50, 1166); ctx.closePath(); K.fs('#D9A441', LW);
  K.rect(x - 26, 980, 52, 24, '#B9862F', LW * 0.7, 6); K.line(x + 54, 1090, x + 92, 1100, 8, INK);
  for (let i = 0; i < 3; i++) bardak(K, [x - 140 + i * 40, 1166], 0.7, 0);
  H.buhar(K, x, 960, t, { k: 0.8, n: 2, periyot: 2.1, renk: '#FFF6E2' });
}
function sokak(K, x, y, w, h, I) {   // pencereden karşı sıra: iki dükkân cephesi, tente, kaldırım
  K.rect(x, y + h * 0.36, w * 0.48, h * 0.64, '#D9C7A0', LW * 0.6);
  K.rect(x + w * 0.52, y + h * 0.28, w * 0.5, h * 0.72, '#B8836A', LW * 0.6);
  K.poly([[x + w * 0.52, y + h * 0.5], [x + w, y + h * 0.5], [x + w, y + h * 0.58], [x + w * 0.5, y + h * 0.58]], '#2F7F7A', LW * 0.5);
  for (let i = 0; i < 2; i++) K.rect(x + 30 + i * 90, y + h * 0.46, 56, 70, '#9FC1B4', LW * 0.4);
  K.rect(x, y + h * 0.86, w, h * 0.14, '#9A8F78', 0);
}
M.mekanEkle(KAHVE, {
  gen: [-900, 1900], dongu: ['semaver buharı', 'çay buharı', 'pencerede martı', 'duvar saati'],
  arka(K, t) {
    M.oda(K, { x0: -1400, x1: 2300, isik: IC, duvar: 'duz', zemin: 'karo' });
    // sol: çerçeveli resim, raf ve kavanozlar, çay ocağı
    K.rect(-520, 640, 250, 180, '#7A4E2C', LW); K.rect(-502, 658, 214, 144, '#9FC1B4', LW * 0.6);
    K.poly([[-502, 802], [-430, 712], [-372, 770], [-332, 734], [-288, 802]], '#5E8A6A', LW * 0.5);
    semaver(K, -150, t);
    K.rect(-330, 880, 300, 18, '#7A4E2C', LW * 0.7, 4);
    for (let i = 0; i < 3; i++) K.rect(-312 + i * 96, 816, 70, 64, ['#B5482A', '#2F7F7A', '#E7C46A'][i], LW * 0.6, 8);
    // orta: duvar saati, asılı tavla
    M.duvarSaati(K, 140, 720, 48, 15.2 + t / 60, t);
    K.rect(450, 560, 220, 150, '#8A5A2E', LW * 0.8, 6); K.line(560, 566, 560, 704, 4, INK);
    for (let i = 0; i < 6; i++) { const xx = 462 + i * 17; K.poly([[xx, 568], [xx + 15, 568], [xx + 7.5, 628]], i % 2 ? '#E9D9B8' : '#B5482A', 2); K.poly([[xx + 110, 568], [xx + 125, 568], [xx + 117.5, 628]], i % 2 ? '#B5482A' : '#E9D9B8', 2); }
    // sağ: sokağa bakan pencere (martı döngüsü), askılık
    M.pencere(K, 1000, 560, 520, 560, { isik: IC, t, manzara: sokak });
    K.rect(1640, 700, 120, 18, '#6B4A2E', LW * 0.6, 4);
    for (let i = 0; i < 3; i++) K.circ(1660 + i * 40, 724, 9, '#6B4A2E', 3);
  },
});

// ═══════════════════════════ Karakter yerleşimi ═══════════════════════════
const onden = (key, x, o = {}) => H.kisi(key, { x, s: SC[key], ...POZ.dur, ...o });
// Cemil Bey: oturur (u = 0) → yarı kalkmış (u = 1); ayak yere basılı kalır
function cemilPoz(u, o = {}) {
  const p0 = H.otur(CE, { x: CX, facing: -1, s: SC[CE], lean: 6 });
  const p = u <= 0 ? p0 : H.otur(CE, { x: CX, facing: -1, s: SC[CE], kalca: lerp(84, 40, u), diz: lerp(86, 46, u), lean: lerp(6, 4, u) });
  if (u > 0) { const a0 = H.eklem(CE, p0, 'ankleR')[0], a1 = H.eklem(CE, p, 'ankleR')[0]; p.x += a0 - a1; }
  return Object.assign(p, o, { head: { nod: 0, ...(p.head || {}), ...(o.head || {}) } });
}
const hikPoz = (o = {}) => H.otur(HK, { x: HX, facing: 1, s: SC[HK], lean: 4, ...o });

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05, cevap: T('d3>') + 0.15,
    a1: T('a1'), lira: T('a1:5'), a1s: T('a1>'),
    c1: T('c1'), c1s: T('c1>'),
    a2: T('a2'), kurus: T('a2:4'), a2s: T('a2>'),
    h1: T('h1'), cimri: T('h1:2'), mahalle: T('h1:8'), h1s: T('h1>'),
    i1: T('i1'), i1s: T('i1>'),
    c2: T('c2'), tut: T('c2:3'), c2s: T('c2>'),
    c3: T('c3'), c3s: T('c3>'),
    h2: T('h2'), gaz: T('h2:4'), h2s: T('h2>'),
    d4: T('d4'),
  };
  tm.cemKes = tm.c1 - 0.15; tm.kerKes = tm.a2 - 0.15; tm.hikKes = tm.h1 - 0.15;
  tm.isKes = tm.h1s - 0.2; tm.isYur = tm.isKes + 0.1;            // İsmet sağdan girer
  tm.isCik = tm.i1s + 0.05;                                       // söyler, tepsiyle çay dağıtmaya devam eder (sağdan çıkar)
  tm.yemKes = tm.c2 - 0.2; tm.grupKes = tm.c3 - 0.55; tm.hik2 = tm.h2 - 0.2; tm.sayac = cd0;
  // gazete: koltuk altı → çekip uzatır → Necmi alır → yemin → Cemil geri alır → koltuk altı → kalkar
  tm.cek = tm.c2 + 0.1;                  // el gazetenin ön ucuna varır
  tm.ver = tm.cek + 0.95;                // iki el gazetede (elden ele)
  tm.el = tm.c3 - 0.45;                  // yemin eli kalkar
  tm.elIn = tm.c3s + 0.1;                // yemin eli iner
  tm.geri = tm.c3s + 0.45;               // Cemil gazeteye uzanır
  tm.geriB = tm.geri + 0.55;             // iki el gazetede, Necmi bırakır
  tm.koy = tm.geriB + 0.8;               // koltuk altına yerleşir
  tm.kalk = tm.koy + 0.15;               // kalkmaya başlar
  tm.dur = tm.h2 + 0.02;                 // "Dur": donakalır
  tm.gul = tm.h2 - 0.75;                 // Hikmet güler
  const film = H.sahneler([
    { id: 'grup', t0: 0, cam: [[0, 1.03, 560, 1150], [tm.cemKes - 0.1, 1.05, 560, 1146]] },
    { id: 'cemil', t0: tm.cemKes, cam: [[0, 1.42, 800, 1080], [tm.kerKes - 0.1, 1.44, 798, 1078]] },
    { id: 'kerem', t0: tm.kerKes, cam: [[0, 1.3, 775, 1080], [tm.hikKes - 0.1, 1.32, 773, 1078]] },
    { id: 'hikmet', t0: tm.hikKes, cam: [[0, 1.42, 330, 1080], [tm.isKes - 0.1, 1.45, 330, 1078]] },
    { id: 'ismet', t0: tm.isKes, cam: [[0, 1.2, 870, 1100], [tm.yemKes - 0.1, 1.22, 870, 1098]] },
    { id: 'yemin', t0: tm.yemKes, cam: [[0, 1.3, 800, 1090], [tm.grupKes - 0.1, 1.33, 800, 1088]] },
    { id: 'grup2', t0: tm.grupKes, cam: [[0, 1.02, 560, 1150], [tm.hik2 - 0.1, 1.04, 560, 1146]] },
    { id: 'hik2', t0: tm.hik2, cam: [[0, 1.24, 512, 1090], [tm.sayac - 0.1, 1.26, 514, 1088]] },
    { id: 'sayac', t0: tm.sayac, cam: [[0, 0.99, 560, 1150]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, 1.4, 330, 1080]] },
    { id: 'cevap', t0: tm.cevap, cam: [[0, 1.02, 560, 1150], [tm.end - 0.2, 1.04, 560, 1146]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/sert kesme sayısı|aynı hedef/.test(w)) console.error('sahne uyarısı: ' + w);
  const kim = l => /^c\d/.test(l.id) ? { ...l, who: CE } : /^i\d/.test(l.id) ? { ...l, who: IS } : l;
  const tlD = { ...tl, lines: tl.lines.map(kim) };
  // gazetenin sabit yerleri (Cemil oturur pozdan)
  const p0 = cemilPoz(0), sh = H.eklem(CE, p0, 'shR');
  const G = {
    koltuk: [sh[0] - 6, sh[1] + 66],      // koltuk altında: kol üstünde, gövdeye yaslı
    on: [sh[0] - 150, sh[1] + 70],        // koltuktan çekilmiş (kolun önünde)
    ver: [KX + 104, 1150],                // elden ele buluşma
    gogus: [KX, 1200],                    // Necmi'nin göğsünün önü
  };
  return { tm, film, tlD, G };
}

// Sayaç (ekran): halka + "SEN DE DÜŞÜN!" hapı (113'teki karartmasız çözüm), altyazının yerinde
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
  split: { h1: 7 },
  kamera(cam, t, B) {
    const { tm } = S;
    if (B.sc.id === 'sayac') {   // sayaç boyunca doğrusal itme 1,06 → 1,14 (ortada, gazeteye değil gruba)
      const u = clamp01((t - tm.sayac) / (tm.buldum - tm.sayac));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(0.99), Math.log(1.04), u)), cx: 560, cy: lerp(1150, 1130, u) });
    }
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  kartSon: -1,
  ekran(K, t, B) {
    const { tm } = S;
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, 1350, { dur: ep.cdSure || 10 });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

// ═══════════════════════════ Gazete durumu ═══════════════════════════
// Dönen: { c: merkez, r: açı, kat: 'koltuk' (kolun altında: kol üstte çizilir) | 'ust' (elde) }
function gazeteAt(t, S, cp) {
  const { tm, G } = S;
  // koltuk altındaki yer Cemil'in omzuna bağlı (kalkarken onunla gider)
  const sh = H.eklem(CE, cp, 'shR'), sh0 = H.eklem(CE, cemilPoz(0), 'shR');
  const dK = [sh[0] - sh0[0], sh[1] - sh0[1]], koltuk = [G.koltuk[0] + dK[0], G.koltuk[1] + dK[1]];
  const rK = -0.1 + (cp.lean - 6) * Math.PI / 180 * 0.6;
  if (t < tm.cek) return { c: koltuk, r: rK, kat: 'koltuk' };
  if (t < tm.cek + 0.34) return { c: kar(koltuk, G.on, W(t, tm.cek, 0.34)), r: lerp(rK, -0.05, W(t, tm.cek, 0.34)), kat: 'koltuk' };
  if (t < tm.ver + 0.17) return { c: H.yay(G.on, G.ver, W(t, tm.cek + 0.34, tm.ver - tm.cek - 0.34), 40), r: lerp(-0.05, 0, W(t, tm.cek + 0.34, 0.5)), kat: 'ust' };
  if (t < tm.geri + 0.28) return { c: kar(G.ver, G.gogus, ease.enter(seg(t, tm.ver + 0.17, 0.45))), r: 0, kat: 'ust' };
  if (t < tm.geriB) return { c: G.gogus, r: 0, kat: 'ust' };
  if (t < tm.koy - 0.34) return { c: H.yay(G.gogus, G.on, W(t, tm.geriB, tm.koy - 0.34 - tm.geriB), 30), r: lerp(0, -0.05, W(t, tm.geriB, 0.5)), kat: 'ust' };
  return { c: kar(G.on, koltuk, W(t, tm.koy - 0.34, 0.34)), r: lerp(-0.05, rK, W(t, tm.koy - 0.34, 0.34)), kat: 'koltuk' };
}

// Kolun altındaki gazete: karakter çizilir → gazete → yakın üst kol (omuz–dirsek) aynı karakterle yeniden, yalnız kol
// şeridine kırpılarak çizilir. Böylece kol gazetenin üstünde kalır.
function kolUstu(K, t, key, p, cizKarakter) {
  const sh = H.eklem(key, p, 'shR'), el = H.eklem(key, p, 'elR'), hd = H.eklem(key, p, 'handR');
  const c = H.CARDS[key], r = (c.arm.w / 2 + c.line * 0.6) * p.s;
  const { ctx } = K; ctx.save(); ctx.beginPath();
  for (const [a, b] of [[sh, el], [el, hd]]) {
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L * r, ny = dx / L * r;
    // (10 Ara, görüntü düzeltmesi) dörtgenler yaylarla aynı yönde dolanır; ters yönde 'nonzero' kırpma dirsekte delik açıyordu
    ctx.moveTo(a[0] + nx, a[1] + ny); ctx.lineTo(a[0] - nx, a[1] - ny); ctx.lineTo(b[0] - nx, b[1] - ny); ctx.lineTo(b[0] + nx, b[1] + ny); ctx.closePath();
  }
  ctx.moveTo(sh[0] + r, sh[1]); ctx.arc(sh[0], sh[1], r, 0, TAU);   // omuz başı: kırpma kenarı kolun kendi çizgisinde kalsın
  ctx.moveTo(el[0] + r, el[1]); ctx.arc(el[0], el[1], r, 0, TAU);
  ctx.moveTo(hd[0] + r * 1.3, hd[1]); ctx.arc(hd[0], hd[1], r * 1.3, 0, TAU);
  ctx.clip('nonzero');
  cizKarakter();
  ctx.restore();
}

// ═══════════════════════════ Dünya ═══════════════════════════
function sahne(K, t, S, B) {
  const { tm, tlD, G } = S, { heads, sc } = B, id = sc.id;
  M.mekanCiz(K, KAHVE, 'arka', t);
  const sayacta = id === 'sayac';

  // ——— Cemil Bey (sağda, oturur, sola bakar) ———
  const kalkU = id === 'buldum' || id === 'cevap' ? 0.9 : 0.9 * ease.state(seg(t, tm.kalk, 0.6)) * (t < tm.dur ? 1 : 1);
  const cp = cemilPoz(kalkU, { expr: IF.kurnaz, head: { tilt: 0, look: [0.5, -0.05] } });
  if (t >= tm.c1 - 0.1 && t < tm.c1s + 0.3) cp.expr = IF.emin;
  if (t >= tm.a2 && t < tm.i1 - 0.2) { cp.expr = IF.kurnaz; cp.head.look = [0.45, -0.1]; }
  if (t >= tm.h1 && t < tm.h1s) cp.head.look = [0.55, 0.1];                               // Hikmet'e bakar
  if (t >= tm.i1 - 0.1 && t < tm.c2 - 0.1) { cp.head.look = [-0.2, 0.05]; cp.expr = IF.ciddi; }   // arkasındaki İsmet'e döner
  if (t >= tm.c2 - 0.1 && t < tm.kalk) { cp.head.look = [0.5, -0.15]; cp.expr = IF.ciddi; }      // Necmi'ye
  if (t >= tm.c3 - 0.2 && t < tm.c3s + 0.2) { cp.expr = IF.emin; cp.head = { ...cp.head, tilt: -4, look: [0.4, -0.2] }; }
  if (t >= tm.kalk && t < tm.dur) { cp.expr = IF.kurnaz; cp.head.look = [0.3, 0.1]; }
  if (t >= tm.dur) {                                                                        // "Dur": donakalır
    cp.expr = IF.donuk; cp.head.look = [0.6, 0.1];
    if (sayacta) cp.head.look = [0.5 + 0.12 * Math.sin(TAU * (t - tm.sayac) / 2.8), 0.08 + 0.1 * Math.sin(TAU * (t - tm.sayac) / 3.7)];
  }
  if (t >= tm.c1 && t < tm.c1s + 0.2) cp.head.tilt = 5 * Math.sin(TAU * (t - tm.c1) / 1.1);   // umursamaz baş sallayışı
  if ((t >= tm.c1 && t < tm.c1s) || (t >= tm.c2 && t < tm.c2s) || (t >= tm.c3 && t < tm.c3s)) cp.expr = { ...cp.expr, w: 1.3 };
  const gz = gazeteAt(t, S, cp);
  // Cemil'in yakın eli (R): koltuktaki gazeteyi kola yaslı tutar; çeker, uzatır, bırakır; yemin; geri alır
  const cO = { heads };
  const cpSh = H.eklem(CE, cp, 'shR');
  const elKoltuk = [cpSh[0] - 46, cpSh[1] + 150];                           // el gazetenin altında (gövdeye yaslı)
  let cTut = false, cYemin = 0;
  if (t < tm.cek - 0.3 || t >= tm.koy) {
    let e = elKoltuk;
    if (t >= tm.c1 + 0.2 && t < tm.c1s + 0.1) {                             // "Ödedim ya": ön kol avuç yukarı açılır
      const w = pIn(t, tm.c1 + 0.2, tm.c1s - 0.2, 0.3);
      e = kar(elKoltuk, [cpSh[0] - 150, cpSh[1] + 70], w);
    }
    cO.R = [e, 1, 'A'];
  } else if (t < tm.ver + 0.17) {                                           // gazetenin ön ucunu tutar, çeker, uzatır
    const tut = [gz.c[0] - GZ.w / 2 + 16, gz.c[1] + 6], w = W(t, tm.cek - 0.3, 0.28);
    cO.R = [kar(elKoltuk, tut, w), 1, 'A']; cTut = w > 0.9;
  } else if (t < tm.el) {
    const tut = [G.ver[0] - GZ.w / 2 + 16, G.ver[1] + 6];
    cO.R = [kar(tut, elKoltuk, W(t, tm.ver + 0.17, 0.35)), 1, 'A'];
  } else if (t < tm.geri) {                                                  // yemin eli: kendi omzunun üstünde, baş hizasında,
    // başın arka yanında (yüze, çeneye ve gazeteye değmez; gazeteden en az bir avuç uzak)
    const hd = H.eklem(CE, cp, 'head'), yuk = [hd[0] + YEMIN.dx, hd[1] + YEMIN.dy], w = pIn(t, tm.el, tm.elIn, 0.32, 0.3);
    cO.R = [kar(elKoltuk, yuk, w), 1, 'A']; cYemin = w;
  } else {                                                                   // geri alır, koltuğa yerleştirir
    const tut = [gz.c[0] - GZ.w / 2 + 16, gz.c[1] + 6], w = W(t, tm.geri, 0.28);
    const bit = W(t, tm.koy - 0.02, 0.2);
    cO.R = [kar(kar(elKoltuk, tut, w), elKoltuk, bit), 1, 'A']; cTut = w > 0.9 && bit < 0.1;
  }
  if (t >= tm.el && t < tm.geri) cp.lean = (cp.lean || 0) - 3 * pIn(t, tm.el, tm.elIn, 0.32);

  // ——— Hikmet Bey (solda, oturur, sağa bakar) ———
  const hp = hikPoz({ expr: IF.notr, head: { tilt: 0, look: [0.5, -0.05] } });
  if (t >= tm.a1 && t < tm.c1) hp.head.look = [0.4, -0.15];                 // Necmi'ye
  if (t >= tm.c1 && t < tm.h1 - 0.2) { hp.head.look = [0.6, 0]; hp.expr = IF.dusun; }
  if (t >= tm.h1 - 0.2 && t < tm.h1s + 0.3) { hp.expr = IF.emin; hp.head.look = [0.45, -0.2]; }
  if (t >= tm.i1 - 0.2 && t < tm.c3 - 0.3) { hp.expr = IF.dusun; hp.head.look = [0.6, 0]; }
  if (t >= tm.c3 - 0.3 && t < tm.gul) { hp.expr = IF.dusun; hp.head.look = [0.6, 0.05]; }
  if (t >= tm.gul) { hp.expr = IF.gulus; hp.head.look = [0.6, -0.02]; }
  if (t >= tm.gul && t < tm.h2) hp.lean = 4 + 4 * H.nabiz(t, tm.gul, 0.36) + 3 * H.nabiz(t, tm.gul + 0.36, 0.34);   // kısa gülüş
  if (sayacta) hp.head.look = [0.55 + 0.1 * Math.sin(TAU * (t - tm.sayac) / 3.3), -0.02];
  // Hikmet'in yakın eli: bardak (h1'de kaldırır, h1 sonu koyar); sayaçta bir yudum
  const hO = { heads };
  const bMasa = [BARDAK.hik, MUST], hSh = H.eklem(HK, hp, 'shR');
  const bKalk = pIn(t, tm.h1 + 0.1, tm.h1s - 0.25, 0.4, 0.35) + (sayacta ? pIn(t, tm.sayac + 3.2, tm.sayac + 5.6, 0.45, 0.4) : 0);
  const bGog = [hSh[0] + 92, hSh[1] + 70];
  let hBardak = kar([bMasa[0], bMasa[1] - 4], bGog, bKalk);
  const hEl = [hBardak[0] - 2, hBardak[1] - 14];
  let hDur = 0;
  const hW = id === 'hikmet' || id === 'grup' || sayacta || id === 'kerem' || id === 'cemil' ? 1 : 1;
  hO.R = [hEl, hW, 'A'];
  if (t >= tm.h2 - 0.1 && t < tm.h2s + 0.3) {                                  // "Dur": açık avucu kaldırır (bardağı bırakır)
    const w = pIn(t, tm.h2 - 0.1, tm.h2s, 0.3);
    hO.R = [kar(hEl, [hSh[0] + 132, hSh[1] + 58], w), 1, 'A']; hDur = w; hBardak = [bMasa[0], bMasa[1] - 4];
    hO.bardaktaDegil = w > 0.05;
  }

  // ——— Necmi (masanın arkasında, önden) ———
  const kp = onden(KE, KX, { expr: IF.ciddi, head: { tilt: 0, look: [0.45, 0.1] } });
  const kO = { heads };
  if (t >= tm.a1 - 0.1 && t < tm.a1s + 0.3) kp.expr = IF.ciddi;
  if (t >= tm.c1 && t < tm.a2) { kp.expr = IF.kizgin; kp.head.look = [0.5, 0.15]; }
  if (t >= tm.a2 - 0.1 && t < tm.a2s + 0.3) kp.expr = IF.kizgin;
  if (t >= tm.h1 && t < tm.h1s + 0.2) { kp.head.look = [-0.5, 0.15]; kp.expr = IF.ciddi; }   // Hikmet'e
  if (t >= tm.h1s + 0.2 && t < tm.i1 + 0.3) { kp.head.look = [0.55, 0.1]; }
  if (t >= tm.i1 + 0.3) { kp.head.look = [0.5, 0.15]; kp.expr = IF.ciddi; }                  // Cemil'e bakar (gazeteye değil)
  if (t >= tm.c2 && t < tm.gul) { kp.head.look = [1, -0.08]; kp.head.tilt = 7; }   // başı ve gözleri Cemil'e (gazeteye değil)
  if (t >= tm.c3 && t < tm.c3s + 0.5) kp.expr = IF.merak;
  if (t >= tm.c3s + 0.5) kp.expr = IF.kizgin;
  if (t >= tm.gul) { kp.expr = IF.merak; kp.head.look = [-0.5, 0.1]; }                     // Hikmet güler: ona döner
  if (sayacta) kp.head.look = [Math.sin(TAU * (t - tm.sayac) / 4.4) > 0 ? -0.5 : 0.5, 0.1];   // Hikmet ↔ Cemil
  // a1: sağ avuç açık, Cemil'e uzanır (para ister). 0,3 sn'de başlar (kare 0'ın ilk hareketi)
  const kSh = H.shoulder(KE, kp, 'R');
  const avuc = pIn(t, 0.3, tm.c1 + 0.2, 0.35, 0.3);
  if (avuc > 0.01) kO.R = [[kSh[0] + 45, kSh[1] + 40], avuc, 'A'];
  if (t >= tm.kurus - 0.4 && t < tm.a2s + 0.4) kO.R = [[KX + 6, kSh[1] + 70], pIn(t, tm.kurus - 0.4, tm.a2s + 0.1, 0.3), 'A'];   // el göğsünde
  // gazeteyi iki elle tutar
  const gzL = [gz.c[0] - GZ.w / 2 + 6, gz.c[1] + 12], gzR = [gz.c[0] + GZ.w / 2 - 6, gz.c[1] + 12];
  const kAl = t < tm.ver ? W(t, tm.ver - 0.32, 0.3) : t < tm.geriB ? 1 : 1 - W(t, tm.geriB, 0.3);
  let kTut = false;
  if (kAl > 0.001 && t >= tm.ver - 0.4 && t < tm.geriB + 0.35) { kO.L = [gzL, kAl, 'A']; kO.R = [gzR, kAl, 'A']; kTut = kAl > 0.9; }

  // ——— İsmet (sağdan girer; tepsi elinde) ———
  let ip, iO = { heads }, iTepsiSd = 'R', bez = false;
  const isGorunur = t >= tm.isYur;
  if (isGorunur) {
    if (t >= tm.isCik) {
      if (t < tm.isCik + 0.8) { ip = H.yuru(IS, t, { t0: tm.isCik, t1: tm.isCik + 0.8, x0: ISX, x1: 1420, s: SC[IS] }); ip.expr = IF.sevimli; }
    } else if (t < tm.isYur + 0.95) {
      ip = H.yuru(IS, t, { t0: tm.isYur, t1: tm.isYur + 0.95, x0: 1320, x1: ISX, s: SC[IS] });
      ip.expr = IF.sevimli;
    } else {
      ip = onden(IS, ISX, { expr: IF.sevimli, head: { tilt: 0, look: [-0.5, 0.15] } });
      if (t >= tm.i1 - 0.2 && t < tm.i1s + 0.3) {
        ip.expr = IF.gulus;
        iO.L = [[ISX - 62, 1215], pIn(t, tm.i1 - 0.15, tm.i1s + 0.1, 0.3), 'B'];             // açık avuç Cemil'e
      }
      if (t >= tm.c2 && t < tm.gul) ip.head.look = [-0.6, 0.15];
      if (t >= tm.gul) { ip.head.look = [-0.6, 0.0]; ip.expr = IF.merak; }
      if (sayacta) {   // tepsinin kenarını bezle siler (döngü)
        ip.expr = IF.merak;
        ip.head.look = [-0.5 + 0.15 * Math.sin(TAU * (t - tm.sayac) / 4.1), 0.25];
        bez = true;
      }
    }
  }

  // ——— Çizim: sandalyeler → Necmi ve İsmet (derinde) → oturanlar → masa → bardaklar → gazete → tutan eller ———
  const hs = H.oturak(HK, hp); M.sandalye(K, hs.x, hs.y, { yon: 1, w: 118, sirt: 160 });
  const cs = H.oturak(CE, cemilPoz(0)); M.sandalye(K, cs.x, cs.y, { yon: -1, w: 118, sirt: 160 });
  const kc = oyna(K, t, tlD, KE, kp, kO);
  let ic = null, tepsiEl = null;
  if (ip) {
    if (ip.view === 'side') {
      const a = H.elYeri(IS, ip, 'R', 'asagi'); tepsiEl = [a[0] + 14 * ip.facing, a[1] - 6];
      iO.R = [tepsiEl, 1, 'A'];
    } else {
      tepsiEl = [ISX + 112, 1290];
      if (bez) { iTepsiSd = 'R'; const a = TAU * (t - tm.sayac) / 1.5; iO.L = [[ISX + 40 + 22 * Math.cos(a), 1290 + 104 + 6 * Math.sin(a)], 1, 'A']; }
      iO.R = [tepsiEl, 1, 'A'];
    }
    ic = oyna(K, t, tlD, IS, ip, iO);
  }
  const hc = oyna(K, t, tlD, HK, hp, hO);
  const drawCemil = () => oyna(K, t, tlD, CE, cp, cO);
  const cc = drawCemil();
  masa(K, MASA);
  bardak(K, [BARDAK.cem, MUST], 1, 0.7);
  if (!hO.bardaktaDegil && bKalk > 0.02) bardakEl(K, hBardak, 0.75); else bardak(K, [BARDAK.hik, MUST], 1, 0.75);
  H.buhar(K, BARDAK.cem, MUST - 70, t, { k: 0.4, n: 2, renk: '#FFF6E2' });
  if (bKalk < 0.02 || hO.bardaktaDegil) H.buhar(K, BARDAK.hik, MUST - 70, t + 0.7, { k: 0.4, n: 2, renk: '#FFF6E2' });
  // gazete
  gazete(K, gz.c, gz.r);
  if (gz.kat === 'koltuk') kolUstu(K, t, CE, cp, () => drawCemil());
  if (cTut) cc.tut('R');
  if (kTut) { kc.tut('L'); kc.tut('R'); }
  if (!(t >= tm.h2 - 0.1 && t < tm.h2s + 0.3)) hc.tut('R');
  else if (hDur > 0.3) hc.parmak('R', 4 * hDur, { yon: -Math.PI / 2 + 0.3, ac: 0.32, toplam: 4 });
  if (cYemin > 0.3) cc.parmak('R', 4 * cYemin, { yon: -Math.PI / 2 - 0.15, ac: 0.3, boy: 0.85, toplam: 4 });
  if (ic) {
    tepsi(K, ic.handR, { bardaklar: [[-34, 1], [34, 1]] }); ic.tut('R');
    if (bez) { const e = ic.handL; K.rect(e[0] - 24, e[1] - 8, 48, 34, '#F4F1EA', LW * 0.6, 8); ic.tut('L'); }
  }
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem(HK, hp, 'head'), { son: tm.proof, k: hp.s / 245 });
}
