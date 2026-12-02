// Bölüm 101 · ÇOK ŞEKERLİ (v4 "hikâye" dili, hikâye bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_101_v5.md).
// Logline: Emre, "geçen ay tanıştık" dediği Zeynep'i ilk kez eve getirir; annesine hiçbir şey anlatmamıştır. Nermin Hanım
// kahveleri sorar: Hikmet Bey sade, Emre orta, Zeynep "fark etmez". Hikmet Bey: "Hanım misafire hep orta yapar." Nermin Hanım
// dört fincanla döner, Zeynep'inkini "Seninki çok şekerli" diye uzatır. Zeynep ilk yudumda durur, Nermin Hanım'a bakar; ikisi
// de gülümser. Hikmet Bey'in kaşları kalkar. (Cevap arşivde kalır, kesilir.)
// Akılda kalacak tek şey: sormadan bilinen kahve, tanışıklığı ele verir.
// Kadro: Hikmet Bey (cast.js) ve üç tek seferlik yan karakter. cast.js'e dokunulmaz; kartlar burada türetilir:
//   b101_nermin (Defne'nin kartından: kısa kır şakaklı saç, vişne hırka ve etek, küpe), b101_zeynep (Defne'nin kartından:
//   topuz, adaçayı yeşili kazak, kahve etek), b101_emre (Kerem'in 'genc' kartından: dik saç, dikdörtgen gözlük, arduvaz kazak).
// Zaman çizelgesinde konuşan 'hikmet' (Emre) ve 'defne' (Nermin, Zeynep) yazar (ses: edge-tts pitch/rate); build() sahnedeki
// kimliğe çevirir. Her kare t'nin saf fonksiyonudur; Math.random yok; anlar kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Yan karakterler ═══════════════════════════
const NER = 'b101_nermin', ZEY = 'b101_zeynep', EMR = 'b101_emre';
if (!H.CARDS[NER]) {
  const b = H.CARDS.defne;
  // Nermin Hanım: Hikmet Bey'in eşi, 50'lerinde. Kısa, geriye taranmış koyu kestane saç, kır şakaklar, altın halka küpe,
  // vişne hırka (beyaz yaka, düğmeler) ve aynı renk etek. Siluet: dolgun gövde + kısa yuvarlak saç + etek.
  H.CARDS[NER] = {
    ...b, key: NER, name: 'Nermin Hanım', role: "Hikmet Bey'in eşi (yan karakter)", seed: 1011,
    head: { w: 0.95, h: 1.0, ear: 0.11 }, neck: 0.06,
    torso: { ...b.torso, len: 0.8, shoulder: 0.66, hip: 0.72, depth: 0.48, belly: 0.1, color: '#9A4F5E', shade: '#7E3E4B' },
    arm: { ...b.arm, w: 0.17, color: '#9A4F5E', shade: '#7E3E4B' },
    leg: { ...b.leg, color: '#5E3A44', shade: '#4A2E36' },
    shoe: { ...b.shoe, color: '#3A2A24' },
    skin: '#E6B48E', skinShade: '#CC9A74', hair: '#3E2C25',
    eyes: { ...b.eyes, w: 0.19, h: 0.23, lid: 0.12 },
    features: ['cardigan', 'skirt', 'hairSlick', 'greyTemples', 'earrings'],
  };
  // Zeynep: 20'lerinde, çekingen misafir. Siyah saç tepede topuz, adaçayı yeşili kazak, kahve etek, ince yapılı.
  H.CARDS[ZEY] = {
    ...b, key: ZEY, name: 'Zeynep', role: "Emre'nin kız arkadaşı (yan karakter)", seed: 1013,
    head: { w: 0.86, h: 0.98, ear: 0.1 }, neck: 0.08,
    torso: { ...b.torso, len: 0.76, shoulder: 0.56, hip: 0.54, depth: 0.38, belly: 0, color: '#6F9A72', shade: '#5A805D' },
    arm: { ...b.arm, w: 0.15, color: '#6F9A72', shade: '#5A805D' },
    leg: { ...b.leg, color: '#3A3F4B', shade: '#2E323C' },
    skin: '#F1CBA8', skinShade: '#D9B08C', hair: '#231A17',
    eyes: { ...b.eyes, w: 0.2, h: 0.25 },
    features: ['bun'],
  };
  // Emre: Hikmet Bey'in oğlu, 20'lerinde. Dik koyu saç, dikdörtgen gözlük, arduvaz kazak, kot. Siluet: uzun + dik saç.
  const g = H.CARDS.genc;
  H.CARDS[EMR] = {
    ...g, key: EMR, name: 'Emre', role: "Hikmet Bey'in oğlu (yan karakter)", seed: 1017,
    torso: { ...g.torso, color: '#5D6B78', shade: '#4B5762' },
    arm: { ...g.arm, color: '#5D6B78', shade: '#4B5762' },
    leg: { ...g.leg, color: '#3E5470', shade: '#31435A' },
    shoe: { ...g.shoe, color: '#2B2420' },
    skin: '#DDA57E', skinShade: '#C48C66', hair: '#241C18',
    features: ['hairSpiky', 'glassesRect'],
  };
}
const SC = { hikmet: 250, [NER]: 240, [ZEY]: 232, [EMR]: 240 };
const ETEK = { [ZEY]: '#8A5A3E', [NER]: '#5E3A44' };       // oturan kadının eteği (bölüm içi çizim)

// ═══════════════════════════ Ölçüler (dünya) ═══════════════════════════
const SALON = 'b101_salon';
const X = { emre: 215, zeynep: 440, nermin: 675, hikmet: 920 };
const SEAT = 1386;                 // oturanın leğen kemiği (minder üstü)
const CLIPY = 1414;                // oturanın kendi bacakları bu çizginin altında kırpılır; dizler ayrıca çizilir
const KNEE = 1442, ANKLE = 1484;
const KANEPE = { x0: 70, x1: 600, sirt: 1112, minder: 1372, on: 1450 };
const BERJER = { x0: 777, x1: 1065, sirt: 1076, minder: 1372, on: 1450 };
const SEHPA = { x0: 150, x1: 560, y: 1452 };
const KAPI = { x: 1170, y: 770, w: 220, h: 730 };
const TEPSI0 = [611, 1262];        // Nermin Hanım'ın sol elindeki tepsinin merkezi
const TEPSI_EMRE = [512, 1236];    // "Emre'ye orta": tepsi Emre'ye uzanır (Zeynep'in göğsünün önünden)
const FIN_X = { E: -84, Z: -28, N: 28, H: 84 };   // tepsideki fincanların yeri (tepsi merkezine göre)
// Kucaktaki fincan (tabak merkezi): oturanın önünde
const KUCAK = { H: [877, 1300], E: [257, 1300], Z: [447, 1212] };
// Kameralar [zoom, cx, cy]. Kart 300–509 px: saç tepeleri ≥ 540 px.
const KAM = {
  grup: [1.1, 567, 1090],
  hikmet: [1.5, 905, 1030],
  ikiliNZ: [1.42, 557, 1040],
  ikiliNZ2: [1.46, 557, 1062],
  zeynep: [1.55, 440, 1066],
  emre: [1.55, 225, 1060],
  cikis: [1.26, 880, 1080],
  buldum: [1.5, 905, 1030],
};
const KAY = {
  hikmet: { nermin: -320 },
  hikmet3: { nermin: -320 },
  buldum: { nermin: -320 },
  ikiliNZ: { emre: -230, hikmet: 230 },
  ikiliNZ2: { emre: -230, hikmet: 230 },
  zeynep: { emre: -250, nermin: 250, hikmet: 300 },
  emre: { zeynep: 270, nermin: 320, hikmet: 320 },
  cikis: { emre: -300, zeynep: -300, hikmet: 900 },
};

// Ağzı kapalı ifadeler (konuşmayanın ağzı oynamaz)
const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.12, open: 0, w: 0.95 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  sasir: { brow: 0.12, browTilt: -0.08, eye: 1.26, pupil: 0.78, curve: 0.04, open: 0, w: 0.72 },
  sakin: { brow: 0.03, browTilt: -0.04, eye: 1.0, pupil: 1, curve: 0.18, open: 0, w: 0.9 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.78, pupil: 1, curve: 0.48, open: 0, w: 1.05 },
  keyif: { brow: 0.08, browTilt: -0.12, eye: 0.6, pupil: 1, curve: 0.55, open: 0, w: 1.08 },
  utangac: { brow: 0.06, browTilt: -0.2, eye: 0.85, pupil: 1, curve: 0.26, open: 0, w: 0.8 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  bilmis: { brow: 0.1, browTilt: -0.06, eye: 1.08, pupil: 0.9, curve: 0.3, open: 0, w: 0.95 },
  // konuşurken (ağız talk ile oynar): gülerek konuşma
  gulerek: { brow: 0.05, browTilt: -0.1, eye: 0.8, pupil: 1, curve: 0.42, open: 0, w: 1.0 },
};
const karisIf = (a, b, u) => Object.fromEntries(Object.keys(a).map(k => [k, lerp(a[k], b[k] ?? a[k], u)]));

// ═══════════════════════════ Nesneler ═══════════════════════════
// Fincan + tabak: c tabağın merkezi (dünya), k ölçek. dolu: kahve ve köpük; tabak: false → yalnız fincan (c fincan dibinin ortası)
const KAHVE = '#4A2C1E', KOPUK = '#B98A5E';
function fincan(K, c, k = 1, { dolu = true, tabak = true, t = 0, buhar = true } = {}) {
  const { ctx } = K;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(k, k); ctx.lineJoin = 'round';
  if (tabak) { K.ell(0, 4, 48, 10, '#F4EFE4', LW * 0.6); K.ell(0, 2, 26, 5, '#E3DCCC', 0); }
  const y0 = tabak ? 0 : 0, h = 46;
  // kulp (sağda)
  ctx.beginPath(); ctx.ellipse(27, y0 - h * 0.55, 12, 13, 0, -Math.PI / 2, Math.PI / 2); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 4.5; ctx.strokeStyle = '#F7F3EA'; ctx.stroke();
  // gövde
  ctx.beginPath(); ctx.moveTo(-28, y0 - h); ctx.lineTo(28, y0 - h); ctx.lineTo(22, y0 - 4); ctx.quadraticCurveTo(0, y0 + 2, -22, y0 - 4); ctx.closePath();
  K.fs('#F7F3EA', LW * 0.6);
  K.line(-26, y0 - h + 12, 26, y0 - h + 12, 4, '#C9573F');          // kırmızı şerit (dört fincan aynı)
  K.ell(0, y0 - h, 28, 6, dolu ? KOPUK : '#E3DCCC', LW * 0.5);
  if (dolu) K.ell(0, y0 - h + 1, 17, 3, KAHVE, 0);
  ctx.restore();
  if (dolu && buhar) H.buhar(K, c[0] - 4 * k, c[1] - 52 * k, t + c[0] * 0.003, { k: 0.42 * k, n: 2, ara: 30, boy: 80, renk: '#FBF8F1' });
}
// Tepsi (pirinç, yandan oval): c merkez; fincanlar: { E, Z, N, H } → dolu mu (undefined: tepside yok)
function tepsi(K, c, fin, t, { k = 1, dolu = true } = {}) {
  const { ctx } = K;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(k, k);
  K.ell(0, 6, 132, 18, '#A9822E', LW * 0.7);
  K.ell(0, 0, 132, 16, '#D9A93E', LW * 0.7);
  K.ell(0, 0, 112, 10, '#E7BE5A', 0);
  ctx.restore();
  for (const id of ['E', 'Z', 'N', 'H']) if (fin[id]) fincan(K, [c[0] + FIN_X[id] * k, c[1] - 2], 0.72 * k, { dolu, tabak: true, t: t + FIN_X[id] });
}
// Duvar saati (sarkaçlı): döngü. Sarkaç 1,6 sn'de bir gidip gelir.
function sarkacliSaat(K, x, y, t) {
  const { ctx } = K;
  K.rect(x - 70, y, 140, 330, '#7A4E32', LW * 0.8, 14);
  K.rect(x - 52, y + 150, 104, 160, '#F4EAD2', LW * 0.6, 8);
  const a = 0.32 * Math.sin(TAU * t / 1.6);
  ctx.save(); ctx.translate(x, y + 156); ctx.rotate(a);
  K.line(0, 0, 0, 108, 6, '#B8862E'); K.circ(0, 116, 20, '#D9A93E', LW * 0.6);
  ctx.restore();
  H.clock(K, x, y + 74, 58, 4, 25, t);
}
// Pencere ve tül perde (döngü: perde salınır)
function pencerePerde(K, t, isik) {
  const { ctx } = K, x = 150, y = 560, w = 380, h = 420;
  M.pencere(K, x, y, w, h, { isik, t, manzara: 'istanbul' });
  K.line(x + w / 2, y, x + w / 2, y + h, LW * 0.7);
  // tül (yarı saydam) + yan perdeler (vişne)
  for (const [sx, s] of [[x - 30, 1], [x + w + 30, -1]]) {
    const sal = 10 * Math.sin(TAU * t / 3.1 + (s > 0 ? 0 : 1.3)) + 4 * Math.sin(TAU * t / 1.7);
    ctx.beginPath(); ctx.moveTo(sx, y - 40); ctx.lineTo(sx + s * 92, y - 40);
    ctx.quadraticCurveTo(sx + s * (70 + sal), y + h * 0.5, sx + s * (100 + sal * 1.6), y + h + 60);
    for (let i = 0; i < 4; i++) ctx.lineTo(sx + s * (100 + sal * 1.6 - (i + 1) * 25), y + h + 60 + (i % 2 ? 0 : 12));
    ctx.closePath(); K.fs('#B5654A', LW * 0.7);
    for (let i = 1; i < 4; i++) K.line(sx + s * i * 23, y - 30, sx + s * (i * 23 + sal * 0.4), y + h + 50, 3, '#94503A');
  }
  ctx.save(); ctx.globalAlpha = 0.35;
  const tl = 8 * Math.sin(TAU * t / 2.6);
  ctx.beginPath(); ctx.moveTo(x + 60, y); ctx.lineTo(x + w - 60, y); ctx.quadraticCurveTo(x + w - 50 + tl, y + h * 0.6, x + w - 40 + tl * 1.5, y + h);
  ctx.lineTo(x + 40 + tl * 1.5, y + h); ctx.quadraticCurveTo(x + 50 + tl, y + h * 0.6, x + 60, y); ctx.closePath();
  ctx.fillStyle = '#FBF8F1'; ctx.fill(); ctx.restore();
  K.rect(x - 60, y - 52, w + 120, 16, '#7A4E32', LW * 0.6, 8);       // korniş
}
// Mutfak kapısı (sağ duvarda, açık): içeride tezgâh, ocakta cezve (buhar döngüsü)
function mutfakKapisi(K, t, isik) {
  const { x, y, w, h } = KAPI;
  M.kapi(K, x, y, w, h, { acik: 0.78, yon: 1, ic: '#E9DCC2', renk: '#8C6A44', isik });
  const { ctx } = K;
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  K.rect(x - 10, y + 380, w + 20, 40, '#C79A68', LW * 0.7, 0);       // tezgâh
  K.rect(x - 10, y + 420, w + 20, 330, '#E3D6BC', LW * 0.7, 0);
  for (let i = 0; i < 3; i++) K.rect(x + 8 + i * 74, y + 440, 62, 120, null, 3, 4);
  for (let yy = y + 60; yy < y + 380; yy += 50) K.line(x, yy, x + w, yy, 2.5, '#CDBFA2');
  K.rect(x + 120, y + 366, 80, 14, '#3A3F44', 3, 4);                  // ocak gözü
  // cezve
  ctx.beginPath(); ctx.moveTo(x + 136, y + 366); ctx.lineTo(x + 140, y + 322); ctx.lineTo(x + 176, y + 322); ctx.lineTo(x + 182, y + 366); ctx.closePath(); K.fs('#C98A3E', 3.5);
  K.line(x + 178, y + 330, x + 222, y + 316, 7, INK); K.line(x + 178, y + 330, x + 222, y + 316, 3.5, '#7A4E32');
  ctx.restore();
  H.buhar(K, x + 158, y + 318, t, { k: 0.4, n: 2, ara: 20, boy: 70, renk: '#FBF8F1' });
}
// Kanepe ve berjer: arka (karakterden önce) ve ön (minder önü, kolçaklar; karakterden sonra)
const KOLTUK = '#B5654A', KOLTUK_K = '#94503A', KOLTUK_A = '#C97A5C';
function koltukArka(K, o) {
  K.rect(o.x0 + 10, o.sirt, o.x1 - o.x0 - 20, o.minder - o.sirt + 30, KOLTUK, LW * 0.9, 34);
  K.line(o.x0 + 40, o.sirt + 40, o.x1 - 40, o.sirt + 40, 3, KOLTUK_A);
}
function koltukOn(K, o, iki) {
  const { x0, x1, minder, on } = o;
  K.rect(x0 + 30, minder, x1 - x0 - 60, on - minder, KOLTUK_A, LW * 0.8, 16);           // minder önü
  if (iki) K.line((x0 + x1) / 2, minder + 6, (x0 + x1) / 2, on - 4, 3, KOLTUK_K);
  K.rect(x0 + 20, on - 4, x1 - x0 - 40, 44, KOLTUK_K, LW * 0.8, 8);                     // taban
  for (const fx of [x0 + 48, x1 - 66]) K.rect(fx, on + 38, 18, 1500 - on - 38, '#4A3426', LW * 0.6, 4);
  for (const [ax, s] of [[x0, 1], [x1, -1]]) K.rect(s > 0 ? ax : ax - 62, minder - 92, 62, on - minder + 132, KOLTUK, LW * 0.9, 24);   // kolçaklar
}
// Oturanın dizleri ve baldırları (önden; minder önünün üstüne çizilir)
function oturanBacak(K, key, p) {
  const c = H.CARDS[key], s = p.s, pel = H.eklem(key, p, 'pelvis'), lw = c.line * s * 0.8, w = c.leg.w * s * 1.05;
  const etek = ETEK[key];
  for (const sd of [-1, 1]) {
    const x = pel[0] + sd * 0.13 * s;
    K.rect(x - w * 0.42, KNEE, w * 0.84, ANKLE - KNEE, etek ? '#3A3F4B' : c.leg.color, lw, w * 0.3);
    K.ell(x + sd * 6, ANKLE + 6, 0.17 * s, 0.055 * s, c.shoe.color, lw * 0.9);
    K.rect(x - w / 2, SEAT - 30, w, KNEE - SEAT + 40, etek ? etek : c.leg.color, lw, w * 0.45);
  }
  if (etek) { const a = 0.27 * s, b = 0.36 * s, y0 = SEAT - 44, y1 = KNEE + 10; K.ctx.beginPath(); K.ctx.moveTo(pel[0] - a, y0); K.ctx.lineTo(pel[0] + a, y0); K.ctx.lineTo(pel[0] + b, y1 - 6); K.ctx.quadraticCurveTo(pel[0], y1 + 10, pel[0] - b, y1 - 6); K.ctx.closePath(); K.fs(etek, lw); }
}
// Halı ve sehpa (önde): sehpada dantel ve küçük vazo
function hali(K) {
  K.ell(420, 1500, 560, 50, '#A8505A', 0);
  K.ell(420, 1500, 500, 38, '#C9704E', 0);
  K.ell(420, 1500, 420, 26, '#A8505A', 0);
}
function sehpa(K, t) {
  const { x0, x1, y } = SEHPA, { ctx } = K;
  for (const fx of [x0 + 26, x1 - 44]) K.rect(fx, y + 20, 18, 1500 - y - 14, '#5B3E2A', LW * 0.6, 4);
  K.rect(x0, y, x1 - x0, 24, '#7A4E32', LW * 0.8, 8);
  // dantel örtü
  ctx.beginPath(); ctx.moveTo((x0 + x1) / 2 - 90, y + 2); ctx.lineTo((x0 + x1) / 2 + 90, y + 2);
  for (let i = 0; i <= 6; i++) ctx.quadraticCurveTo((x0 + x1) / 2 + 90 - i * 30 + 15, y + 30, (x0 + x1) / 2 + 90 - (i + 1) * 30, y + 18);
  ctx.closePath(); K.fs('#FBF8F1', 3);
  // vazo ve iki çiçek (sap hafif salınır: perde ile aynı esinti)
  const vx = (x0 + x1) / 2, sal = 0.05 * Math.sin(TAU * t / 3.1);
  ctx.save(); ctx.translate(vx, y); ctx.rotate(sal);
  K.line(-8, -40, -26, -96, 4, '#4E7A4A'); K.line(8, -40, 22, -104, 4, '#4E7A4A');
  K.circ(-26, -100, 13, PAL.mustard, 3); K.circ(22, -108, 13, PAL.coral, 3);
  ctx.restore();
  K.rect(vx - 20, y - 46, 40, 48, '#3F7F7A', LW * 0.6, 12);
}

// ═══════════════════════════ Mekân: salon ═══════════════════════════
M.mekanEkle(SALON, {
  gen: [-500, 1700], dongu: ['tül perde salınır', 'duvar saatinin sarkacı', 'fincanlardan buhar (döndükten sonra)'],
  kadraj: { grup: KAM.grup },
  arka(K, t, { isik }) {
    M.oda(K, { x0: -600, x1: 1900, isik, duvar: 'cizgili', zemin: 'ahsap' });
    pencerePerde(K, t, isik);
    sarkacliSaat(K, 1060, 520, t);
    mutfakKapisi(K, t, isik);
    // duvarda aile fotoğrafı (Nermin Hanım ile Hikmet Bey'in çerçevesi değil: soyut manzara tablosu)
    K.rect(600, 620, 150, 110, '#7A4E32', LW * 0.7, 6); K.rect(614, 634, 122, 82, '#CFE0D8', 0, 3);
    K.poly([[614, 716], [660, 664], [690, 690], [712, 668], [736, 716]], '#6F9A72', 0);
    hali(K);
  },
});

// ═══════════════════════════ build ═══════════════════════════
const KIM = { e1: EMR, e2: EMR, e3: EMR, a1: NER, a2: NER, a3: NER, z1: ZEY };
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05, cevap: T('d3>') + 0.15,
    e1: T('e1'), anne: T('e1:0'), sur: T('e1:2'), bu: T('e1:3'), zey: T('e1:4'), tanistik: T('e1:7'), e1s: T('e1>'),
    h1: T('h1'), bile: T('h1:1'), etmemis: T('h1:4'), h1s: T('h1>'),
    a1: T('a1'), kizim: T('a1:2'), kahve: T('a1:3'), icer: T('a1:5'), a1s: T('a1>'),
    h2: T('h2'), sade: T('h2:1'), h2s: T('h2>'),
    e2: T('e2'), orta: T('e2:1'), e2s: T('e2>'),
    z1: T('z1'), efendim: T('z1:2'), nasil: T('z1:3'), z1s: T('z1>'),
    h3: T('h3'), misafire: T('h3:1'), orta3: T('h3:3'), h3s: T('h3>'),
    a2: T('a2'), sade2: T('a2:2'), emreye: T('a2:3'), orta2: T('a2:4'), bana: T('a2:5'), az: T('a2:7'), a2s: T('a2>'),
    a3: T('a3'), sana: T('a3:2'), kizim3: T('a3:3'), seninki: T('a3:4'), seker: T('a3:6'), a3s: T('a3>'),
    e3: T('e3'), neyi: T('e3:3'), e3s: T('e3>'),
  };
  // kesmeler
  tm.hikKes1 = tm.h1 - 0.12; tm.nzKes = tm.a1 - 0.12; tm.grup2 = tm.h2 - 0.12; tm.emKes = tm.e2 - 0.1; tm.zeyKes = tm.z1 - 0.12;
  tm.hikKes2 = tm.h3 - 0.12; tm.cikKes = tm.h3s + 0.1; tm.git = tm.h3s + 0.22; tm.donKes = tm.a2 - 0.25; tm.nz2Kes = tm.a3 - 0.15;
  // dağıtım: Hikmet'e (buluşma "sade"de), Emre tepsiden alır ("orta"da), Nermin kendi fincanına dokunur ("az"), Zeynep'e ("kızım"da)
  tm.verH = tm.sade2 - 0.34; tm.alH = tm.verH - 0.36;
  tm.uzatE = tm.emreye - 0.2; tm.alE = tm.orta2 - 0.1; tm.cekE = tm.bana - 0.05;
  tm.verZ = tm.kizim3 - 0.34; tm.alZ = tm.verZ - 0.4;
  // yudum: Zeynep fincanı dudağına götürür, bir an durur, Nermin Hanım'a bakar; ikisi de gülümser
  tm.yud = tm.a3s + 0.15; tm.yudDur = tm.yud + 0.95; tm.yudIn = tm.yudDur + 0.05; tm.bak = tm.yudIn + 0.35; tm.gul = tm.bak + 0.25;
  tm.hikKes3 = tm.gul + 1.3; tm.kas = tm.hikKes3 + 0.2;
  tm.sayKes = tm.e3 - 0.15;
  const film = H.sahneler([
    { id: 'grup', t0: 0, cam: [[0, ...KAM.grup], [tm.hikKes1 - 0.1, 1.12, 567, 1088]] },
    { id: 'hikmet', t0: tm.hikKes1, cam: [[0, ...KAM.hikmet], [tm.nzKes - 0.1, 1.52, 903, 1030]] },
    { id: 'ikiliNZ', t0: tm.nzKes, cam: [[0, ...KAM.ikiliNZ], [tm.grup2 - 0.1, 1.44, 557, 1040]] },
    { id: 'grup2', t0: tm.grup2, cam: [[0, ...KAM.grup], [tm.emKes - 0.1, 1.12, 567, 1090]] },
    { id: 'emre', t0: tm.emKes, cam: [[0, ...KAM.emre], [tm.zeyKes - 0.1, 1.57, 227, 1060]] },
    { id: 'zeynep', t0: tm.zeyKes, cam: [[0, ...KAM.zeynep], [tm.hikKes2 - 0.1, 1.57, 442, 1066]] },
    { id: 'hikmet', t0: tm.hikKes2, cam: [[0, ...KAM.hikmet], [tm.cikKes - 0.1, 1.52, 907, 1030]] },
    { id: 'cikis', t0: tm.cikKes, cam: [[0, ...KAM.cikis], [tm.donKes - 0.1, 1.27, 900, 1080]] },
    { id: 'grup3', t0: tm.donKes, cam: [[0, ...KAM.grup], [tm.nz2Kes - 0.1, 1.12, 567, 1088]] },
    { id: 'ikiliNZ2', t0: tm.nz2Kes, cam: [[0, ...KAM.ikiliNZ2], [tm.a3s - 0.2, 1.47, 557, 1062], [tm.yud + 0.6, 1.68, 556, 1050], [tm.hikKes3 - 0.1, 1.7, 556, 1050]] },
    { id: 'hikmet3', t0: tm.hikKes3, cam: [[0, 1.55, 905, 1030], [tm.kas, 1.55, 905, 1030], [tm.sayKes - 0.1, 1.66, 902, 1010]] },
    { id: 'sayac', t0: tm.sayKes, cam: [[0, ...KAM.grup]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...KAM.buldum]] },
    { id: 'cevap', t0: tm.cevap, cam: [[0, ...KAM.grup], [tm.end - 0.2, 1.15, 565, 1088]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef|sert kesme sayısı|zoom/.test(w)) console.error('sahne uyarısı: ' + w);
  const tlR = { ...tl, lines: tl.lines.map(l => KIM[l.id] ? { ...l, who: KIM[l.id] } : l) };
  // balon kesmede biter (bir sonraki plana taşmasın)
  const kesler = [tm.cd0 - 0.05, tm.hikKes1, tm.nzKes, tm.grup2, tm.emKes, tm.zeyKes, tm.hikKes2, tm.cikKes, tm.donKes, tm.nz2Kes, tm.hikKes3, tm.sayKes, tm.buldum - 0.05].sort((a, b) => a - b);
  const tlS = { ...tlR, lines: tlR.lines.map(l => { const k = kesler.find(c => c > l.t0 + 0.5); return k && l.t1 + 0.3 > k ? { ...l, t1: k - 0.3 } : l; }) };
  const tlA = { ...tl, lines: [] };
  return { tm, film, tlR, tlS, tlA };
}

// ═══════════════════════════ draw ═══════════════════════════
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,   // kart, sayaç ve altyazı ekran katmanında (bölüme özel)
  drift: 0.008,
  kamera(cam, t, B) {
    const { tm } = S, id = B.sc.id;
    if (id === 'sayac') {   // sayaç: grup plânına doğrusal itme (grubun ortasına)
      const u = clamp01((t - tm.sayKes) / (tm.buldum - tm.sayKes));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(1.1), Math.log(1.16), u)), cx: lerp(567, 567, u), cy: lerp(1090, 1076, u) });
    }
    if (id === 'cikis') {   // Nermin Hanım'ı izler: mutfak kapısına doğru (soldan sağa)
      const u = ease.state(seg(t, tm.git - 0.1, tm.donKes - tm.git));
      Object.assign(cam, { zoom: 1.3, cx: lerp(760, 1130, u), cy: 1060 });
    }
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S;
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (YA0 - 185 - 960) / B.cam.zoom]; }
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, { dur: ep.cdSure || 10 });
    if (t < tm.end) H.altyazi(K, S.tlS, t, B.cam, kb, { y: YA0, split: { e1: 3, a2: 5, a3: 4, d4: 3 } });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});
const YA0 = 1240;

// "SEN DE DÜŞÜN!" sayacı (perde yok; paylaşım hapı yok): daire solda altta, başlık sağda (b100 ile aynı)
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

// ═══════════════════════════ Yardımcılar ═══════════════════════════
const bak = (k, p, q) => { const h = H.eklem(k, p, 'head'); return [Math.max(-0.8, Math.min(0.8, (q[0] - h[0]) / 300)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / 420))]; };
const sallaBas = (p, t, t0, d = 0.7) => { if (t >= t0 && t < t0 + d) p.head.look = [0.32 * Math.sin(TAU * (t - t0) / 0.35) * (1 - seg(t, t0, d)), p.head.look[1]]; };
// Oturan kişi (önden): leğen minderin üstüne iner
function oturan(key, x, o = {}) {
  const p = H.kisi(key, { x, s: SC[key], ...POZ.dur, expr: IF.notr, head: { tilt: 0, look: [0, 0] }, ...o });
  const pel = H.eklem(key, p, 'pelvis'); p.y += SEAT - pel[1];
  return p;
}
function ciz(K, t, tl, key, p, o, kirp) {
  if (!kirp) return oyna(K, t, tl, key, p, o);
  const { ctx } = K; ctx.save(); ctx.beginPath(); ctx.rect(-3000, -3000, 8000, CLIPY + 3000); ctx.clip();
  const r = oyna(K, t, tl, key, p, o); ctx.restore(); return r;
}
// Ağız (fincan dudağa): baş merkezinden
const agiz = (key, p) => { const h = H.eklem(key, p, 'head'); return [h[0] + 0.02 * p.s, h[1] + 0.36 * p.s]; };

// Fincanların durumu: { yer, c (tabak merkezi ya da fincan dibi), tabak, k }
function fincanlar(S, t, P) {
  const { tm } = S, out = {};
  const tepsiC = tepsiAt(S, t);
  const onTepsi = id => [tepsiC[0] + FIN_X[id], tepsiC[1] - 2];
  // Hikmet: Nermin alır, uzatır ("sade"de buluşur), Hikmet kucağına çeker
  if (t < tm.verH) out.H = { yer: 'tepsi' };
  else { const v = H.elVer(t, tm.verH, onTepsi('H'), KUCAK.H, { bulus: [812, 1232], uzat: 0.34, ortak: 0.18, cek: 0.42, kaldir: 0 }); out.H = { yer: t < v.tB ? 'nermin' : 'hikmet', c: v.p, v }; }
  // Emre: tepsiden alır ("orta"da), kucağına çeker
  if (t < tm.alE) out.E = { yer: 'tepsi' };
  else { const u = W(t, tm.alE, 0.42); out.E = { yer: 'emre', c: H.yay(onTepsiE(S, tm.alE), KUCAK.E, ease.enter(seg(t, tm.alE, 0.42)), 40), u }; }
  // Nermin'in kendi fincanı: tepside kalır (sayaçta alır, yudumlar)
  out.N = { yer: 'tepsi' };
  if (t >= tm.cd0 + 1.2) out.N = { yer: 'nermin2' };
  // Zeynep: Nermin alır, uzatır ("kızım"da buluşur), Zeynep kucağına çeker
  if (t < tm.verZ) out.Z = { yer: 'tepsi' };
  else { const v = H.elVer(t, tm.verZ, onTepsi('Z'), KUCAK.Z, { bulus: [578, 1205], uzat: 0.34, ortak: 0.2, cek: 0.45, kaldir: 0 }); out.Z = { yer: t < v.tB ? 'nermin' : 'zeynep', c: v.p, v }; }
  return out;
}
const onTepsiE = (S, t) => { const c = tepsiAt(S, t); return [c[0] + FIN_X.E, c[1] - 2]; };
// Tepsinin yeri: Nermin'in sol elinde; "Emre'ye"de Emre'ye uzanır, "bana"da geri gelir
function tepsiAt(S, t) {
  const { tm } = S;
  const u = W(t, tm.uzatE, 0.36) * (1 - W(t, tm.cekE, 0.36));
  return kar(TEPSI0, TEPSI_EMRE, u);
}

// ═══════════════════════════ Sahne ═══════════════════════════
function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tlR;
  const isik = M.ISIK.gunduz;
  M.mekanCiz(K, SALON, 'arka', t, { isik });
  const kay = KAY[id] || {};
  const yer = k => X[k] + (kay[k] || 0);
  const sayacta = t >= tm.cd0 && t < tm.buldum;
  const dolu = t >= tm.donKes;              // mutfaktan dönünce fincanlar dolu
  const F = dolu ? fincanlar(S, t) : null;
  // plân içi kaydırma (KAY): elde ya da kucakta olan fincan sahibiyle, tepsidekiler Nermin'le kayar
  if (F) for (const v of Object.values(F)) if (v.c) {
    const sahip = { hikmet: 'hikmet', emre: 'emre', zeynep: 'zeynep' }[v.yer] || 'nermin';
    v.c = [v.c[0] + (kay[sahip] || 0), v.c[1]];
  }
  const kN = kay.nermin || 0, kZ = kay.zeynep || 0;
  const HEAD = { emre: [yer('emre'), 1040], zeynep: [yer('zeynep'), 1060], nermin: [yer('nermin'), 950], hikmet: [yer('hikmet'), 1000] };

  // ——— Nermin Hanım: önce mi sonra mı? Yürürken koltukların arkasından geçer ———
  const yuruyor = t >= tm.git && t < tm.donKes;
  let np, nO = { heads };
  if (yuruyor) {
    np = H.yuru(NER, t, { t0: tm.git, x0: yer('nermin'), x1: 1480, hiz: 330, s: SC[NER], poz: { expr: IF.gulus } });
    np.head.look = [0.3, 0];
  } else {
    np = H.kisi(NER, { x: yer('nermin'), s: SC[NER], expr: IF.sakin, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  }

  // ——— Zeynep ———
  const zp = oturan(ZEY, yer('zeynep'), { expr: IF.utangac });
  const zO = { heads };
  // ——— Emre ———
  const ep = oturan(EMR, yer('emre'), { expr: IF.gulus });
  const eO = { heads };
  // ——— Hikmet ———
  const hp = oturan('hikmet', yer('hikmet'), { expr: IF.merak });
  const hO = { heads };

  // Bakışlar (varsayılan): herkes konuşana bakar
  const konusan = (() => { for (const l of tl.lines) if (t >= l.t0 - 0.1 && t < l.t1 + 0.2) return l.who; return null; })();
  const bas = { [EMR]: HEAD.emre, [ZEY]: HEAD.zeynep, [NER]: HEAD.nermin, hikmet: HEAD.hikmet };
  if (konusan && bas[konusan]) {
    if (konusan !== EMR) ep.head.look = bak(EMR, ep, bas[konusan]);
    if (konusan !== ZEY) zp.head.look = bak(ZEY, zp, bas[konusan]);
    if (konusan !== 'hikmet') hp.head.look = bak('hikmet', hp, bas[konusan]);
    if (konusan !== NER && !yuruyor) np.head.look = bak(NER, np, bas[konusan]);
  }

  // ═══ 1. Kanca (e1): Emre "sürpriz"de kollarını açar, "Bu Zeynep"te avucu Zeynep'e ═══
  let eAc = 0, eAvuc = 0, eOrta = 0, eSor = 0, eAl = 0;
  let zSalla = 0;
  if (t < tm.h1s) {
    eAc = pIn(t, tm.sur - 0.3, tm.bu - 0.1, 0.3, 0.3);
    if (eAc > 0.01) { ep.armL = { sh: lerp(ep.armL.sh, 120, eAc), el: lerp(ep.armL.el, -12, eAc) }; ep.armR = { sh: lerp(ep.armR.sh, 40, eAc), el: lerp(ep.armR.el, 70, eAc) }; }
    eAvuc = pIn(t, tm.zey - 0.3, tm.e1s + 0.25, 0.3, 0.3);
    if (eAvuc > 0.01) eO.R = [[yer('emre') + 150, 1236], eAvuc, 'A'];
    if (t >= tm.zey) ep.head.look = bak(EMR, ep, HEAD.zeynep);
    if (t < tm.zey) ep.head.look = bak(EMR, ep, HEAD.nermin);
    // Zeynep: utangaç gülümser; "tanıştık"ta başıyla selam verir
    zp.head.look = t < tm.zey ? bak(ZEY, zp, HEAD.emre) : bak(ZEY, zp, HEAD.nermin);
    if (t >= tm.tanistik - 0.1 && t < tm.tanistik + 0.6) H.onayla(zp, t, tm.tanistik - 0.1, 1, 0.5);
    // Nermin: tepsi iki elde; "sürpriz"de kaşları kalkar, sonra gülümser
    np.expr = t < tm.sur - 0.1 ? IF.sakin : t < tm.zey ? IF.sasir : IF.gulus;
    // Hikmet: şaşkın, Zeynep'e bakar
    hp.expr = t < tm.sur - 0.1 ? IF.merak : IF.sasir;
    if (t > tm.zey) hp.head.look = bak('hikmet', hp, HEAD.zeynep);
  }
  // ═══ h1: Hikmet gülerek, sol avucu Emre'ye ═══
  let hAvuc = 0, hParmak = 0, hAvuc3 = 0;
  if (t >= tm.hikKes1 && t < tm.nzKes) {
    hp.expr = IF.gulerek; hp.head.look = [-0.6, 0.05];
    hAvuc = pIn(t, tm.bile - 0.3, tm.h1s + 0.2, 0.3, 0.3);
    if (hAvuc > 0.01) hO.L = [[yer('hikmet') - 95, 1170], hAvuc, 'A'];
    if (t >= tm.etmemis) sallaBas(hp, t, tm.etmemis, 0.6);
  }
  // ═══ a1: Nermin Zeynep'e gülümser; "Kahveleri"de tepsiyi hafifçe kaldırır ═══
  let nTepsiK = 0;
  if (t >= tm.nzKes && t < tm.grup2) {
    np.expr = IF.gulerek; np.head.look = bak(NER, np, HEAD.zeynep); np.head.tilt = -5 * W(t, tm.a1, 0.3);
    nTepsiK = 14 * H.nabiz(t, tm.kahve, 0.5);
    zp.expr = IF.utangac; zp.head.look = bak(ZEY, zp, HEAD.nermin);
    if (t >= tm.kizim && t < tm.kizim + 0.6) H.onayla(zp, t, tm.kizim, 1, 0.5);
  }
  // ═══ h2 / e2: Hikmet işaret parmağını kaldırır ("sade"), Emre avucunu ("orta") ═══
  if (t >= tm.grup2 && t < tm.zeyKes) {
    hp.expr = IF.sakin;
    hParmak = pIn(t, tm.sade - 0.3, tm.h2s + 0.3, 0.3, 0.3);
    if (hParmak > 0.01) hO.L = [H.elYeri('hikmet', hp, 'L', 'gogus'), hParmak, 'A'];
    eOrta = pIn(t, tm.orta - 0.3, tm.e2s + 0.25, 0.3, 0.3);
    if (eOrta > 0.01) eO.R = [[yer('emre') + 118, 1180], eOrta, 'A'];
    np.expr = IF.gulus;
  }
  // ═══ z1: Zeynep çekinerek; "nasıl olursa"da omuz silker ═══
  if (t >= tm.zeyKes && t < tm.hikKes2) {
    zp.expr = { ...IF.utangac, curve: 0.2 }; zp.head.look = [0.45, 0.25]; zp.head.tilt = 4 * W(t, tm.nasil, 0.3);
    if (t >= tm.nasil) H.omuzSilk(zp, t, tm.nasil, 0.45);
    if (t < tm.efendim) zp.head.look = [0.6, -0.05];
  }
  // ═══ h3: Hikmet gülerek, sol avucu Zeynep'e ═══
  if (t >= tm.hikKes2 && t < tm.cikKes) {
    hp.expr = IF.gulerek; hp.head.look = [-0.7, 0.1];
    hAvuc3 = pIn(t, tm.misafire - 0.3, tm.h3s + 0.4, 0.3, 0.3);
    if (hAvuc3 > 0.01) hO.L = [[yer('hikmet') - 95, 1175], hAvuc3, 'A'];
    if (t >= tm.orta3) H.onayla(hp, t, tm.orta3, 1, 0.4);
  }
  // ═══ çıkış: Nermin gülümseyerek mutfağa yürür; Hikmet güler, Zeynep gözleriyle onu izler ═══
  if (t >= tm.cikKes && t < tm.donKes) {
    hp.expr = IF.keyif; hp.head.look = bak('hikmet', hp, HEAD.zeynep);
    zp.head.look = bak(ZEY, zp, [np.x, 950]); zp.expr = IF.utangac;
    ep.head.look = bak(EMR, ep, HEAD.zeynep);
    if (!yuruyor) np.expr = IF.gulus;
  }
  // ═══ a2: dağıtım ═══
  let nUz = 0, nSagW = 0, nSagHedef = null, nDokun = 0;
  if (dolu) {
    np.expr = t < tm.a3 ? IF.sakin : np.expr;
    // Nermin'in sağ eli: Hikmet'in fincanını alıp uzatır
    if (F.H.v && t < F.H.v.tS) { nSagW = Math.min(1, F.H.v.verW, W(t, tm.alH, 0.3)); nSagHedef = [F.H.c[0] + 30, F.H.c[1] - 4]; }
    else if (t < tm.verH) { nSagW = W(t, tm.alH, 0.3); const c = tepsiAt(S, t); nSagHedef = [c[0] + FIN_X.H + 30, c[1] - 6]; }
    if (t >= tm.a2 && t < tm.emreye) np.head.look = bak(NER, np, HEAD.hikmet);
    if (t >= tm.emreye - 0.1 && t < tm.bana) np.head.look = bak(NER, np, HEAD.emre);
    // "az şekerli": sağ işaret parmağı kendi fincanına
    nDokun = pIn(t, tm.bana - 0.15, tm.a2s + 0.15, 0.28, 0.3);
    if (nDokun > 0.01) { const c = tepsiAt(S, t); nSagW = nDokun; nSagHedef = [c[0] + FIN_X.N + 26, c[1] - 30]; np.head.look = [0.0, 0.5]; }
    // Zeynep'in fincanı: alır, uzatır
    if (t >= tm.alZ - 0.3 && t < tm.verZ) { const c = tepsiAt(S, t); nSagW = W(t, tm.alZ - 0.3, 0.3); nSagHedef = [c[0] + FIN_X.Z + 30, c[1] - 6]; }
    if (F.Z.v && t < F.Z.v.tS) { nSagW = Math.min(1, F.Z.v.verW); nSagHedef = [F.Z.c[0] + 30, F.Z.c[1] - 4]; }
    if (nSagW > 0.01 && nSagHedef) nO.R = [nSagHedef, nSagW, 'A'];
    if (t >= tm.a3 - 0.2) { np.head.look = bak(NER, np, HEAD.zeynep); np.expr = t < tm.a3s ? IF.gulerek : IF.sakin; }
  }
  // Nermin'in sol eli: tepsi (kanca ve dönüşte); yürürken yakın el
  const tc0 = dolu ? tepsiAt(S, t) : [TEPSI0[0] + 36, TEPSI0[1] + 6 - nTepsiK], tc = [tc0[0] + kN, tc0[1]];
  if (!yuruyor) {
    nO.L = dolu ? [[tc[0] + 8, tc[1] + 14], 1, 'A'] : [[np.x - 14, 1268], 1, 'A'];
    if (!dolu) nO.R = [[np.x + 14, 1268], 1, 'A'];   // kanca: elleri önde kavuşmuş (tepsi yok; kahveler sorulduktan sonra gelir)
  }
  // Hikmet: fincanı sol eliyle alır, kucağında tutar
  let hFin = 0;
  if (dolu) {
    const v = F.H.v;
    if (v) { hFin = v.alW; hO.L = [[F.H.c[0] - 30, F.H.c[1] + 4], v.alW, 'B']; }
    if (t < tm.a3) hp.expr = t < tm.sade2 + 0.3 ? IF.gulus : IF.sakin;
  }
  // Emre: tepsiden alır
  if (dolu) {
    if (t >= tm.uzatE && t < tm.alE) { const w = W(t, tm.uzatE + 0.05, 0.3); const c = onTepsiE(S, t); eO.R = [[c[0] - 32, c[1] - 6], w, 'A']; eAl = w; }
    if (F.E.yer === 'emre') { eO.R = [[F.E.c[0] - 32, F.E.c[1] - 4], 1, 'A']; eAl = 1; }
    if (t >= tm.uzatE - 0.1 && t < tm.bana) ep.head.look = bak(EMR, ep, tepsiAt(S, t));
    zp.head.tilt = -6 * pIn(t, tm.uzatE, tm.cekE, 0.3);   // tepsi önünden geçerken Zeynep hafifçe geri çekilir
  }
  // Zeynep: fincanı sağ eliyle alır, iki eliyle kucağında tutar; yudum
  let zFin = 0, yudumU = 0, zSol = 0;
  if (dolu && F.Z.v) {
    const v = F.Z.v; zFin = v.alW;
    zO.R = [[F.Z.c[0] + 34, F.Z.c[1] + 2], v.alW, 'B'];
    zSol = W(t, v.tS - 0.1, 0.3);
    if (zSol > 0.01) zO.L = [[KUCAK.Z[0] - 34, KUCAK.Z[1] + 4], zSol, 'B'];
    zp.head.look = t < tm.seninki ? bak(ZEY, zp, HEAD.nermin) : [0.1, 0.5];   // "Seninki çok şekerli": fincanına bakar
    zp.expr = IF.utangac;
  }
  // yudum: sağ el fincanı tabaktan kaldırır, dudağa götürür, bir an durur, biraz indirir; göz Nermin'e, ikisi gülümser
  if (t >= tm.yud - 0.3) {
    yudumU = W(t, tm.yud, 0.45) * (1 - W(t, tm.yudIn, 0.3));
    if (t >= tm.cd0 - 0.3) yudumU *= 1 - W(t, tm.hikKes3 + 0.4, 0.4);
    if (t < tm.bak) zp.head.look = [0.05, 0.45 - 0.3 * W(t, tm.yud, 0.4)];
    else { zp.head.look = kar([0.05, 0.15], [0.75, -0.25], W(t, tm.bak, 0.25)); }
    zp.expr = t < tm.yudDur ? IF.dusun : t < tm.gul ? { ...IF.sasir, brow: 0.08, eye: 1.12 } : karisIf(IF.dusun, IF.keyif, W(t, tm.gul, 0.3));
    if (t >= tm.yud - 0.2 && t < tm.hikKes3) { np.head.look = [-0.8, 0.4]; np.head.tilt = -4; np.expr = t < tm.gul + 0.08 ? IF.sakin : karisIf(IF.sakin, IF.keyif, W(t, tm.gul + 0.08, 0.3)); }
  }
  if (yudumU > 0.02) { const c = zeynepYudum(zp, yudumU); zO.R = [[c[0] + 26, c[1] - 20], 1, 'B']; }
  // ═══ Hikmet'in kaşları kalkar ═══
  if (t >= tm.hikKes3 && t < tm.sayKes) {
    hp.expr = karisIf(IF.sakin, { ...IF.sasir, brow: 0.34, eye: 1.35 }, W(t, tm.kas, 0.35)); hp.head.tilt = -4 * W(t, tm.kas, 0.35);
    hp.head.look = kar([-0.75, 0.1], [-0.55, 0.22], W(t, tm.kas + 0.5, 0.4));
  }
  // ═══ Sayaç (e3 ve 10 sn): Emre sorar; Hikmet cevapsız bakar ═══
  let eSorL = 0, nYud = 0, hYud = 0, eSilk = 0;
  if (t >= tm.sayKes && t < tm.buldum) {
    ep.expr = t < tm.e3s ? IF.merak : IF.dusun; ep.head.look = bak(EMR, ep, HEAD.hikmet);
    eSor = pIn(t, tm.e3 + 0.1, tm.e3s + 0.3, 0.3, 0.3);
    if (eSor > 0.01) eO.L = [[yer('emre') - 30, 1185], eSor, 'B'];
    // Hikmet: kaşları kalkık, Nermin'e, sonra Zeynep'e bakar; sonra ağzı kapalı bilmiş bir gülümseme
    const c0 = tm.cd0;
    hp.expr = t < c0 + 3 ? IF.sasir : karisIf(IF.sasir, IF.bilmis, W(t, c0 + 3, 0.4));
    const seq = t < tm.e3s ? HEAD.emre : t < c0 + 1.6 ? HEAD.nermin : t < c0 + 3.2 ? HEAD.zeynep : t < c0 + 5 ? HEAD.nermin : t < c0 + 7.4 ? HEAD.zeynep : HEAD.nermin;
    hp.head.look = bak('hikmet', hp, seq);
    if (t >= c0 + 7.6 && t < c0 + 8.6) H.onayla(hp, t, c0 + 7.6, 2, 0.42);
    // Nermin: kendi fincanını tepsiden alır, yudumlar; Zeynep'e bakar
    nYud = pIn(t, c0 + 1.2, c0 + 9.3, 0.4, 0.4);
    np.expr = IF.sakin; np.head.look = bak(NER, np, t < c0 + 4 ? HEAD.zeynep : HEAD.hikmet);
    // Zeynep: kucağına bakar, sonra Emre'ye
    zp.expr = IF.utangac; zp.head.look = t < c0 + 5.5 ? [0.1, 0.5] : bak(ZEY, zp, HEAD.emre);
    // Emre: anne ile Zeynep arasında bakar, omuz silker
    if (t > tm.e3s + 0.3) ep.head.look = bak(EMR, ep, t < c0 + 3 ? HEAD.nermin : t < c0 + 6 ? HEAD.zeynep : HEAD.hikmet);
    if (t >= c0 + 6.4) { H.omuzSilk(ep, t, c0 + 6.4, 0.5); eSilk = 1; }
  }
  const nF = nYud > 0.01 ? nerminFincan(S, t, np, tc) : null;
  if (nF) nO.R = [[nF.c[0] + 26, nF.c[1] - 20], nYud, nF.agiz > 0.01 ? 'B' : 'A'];
  if (id === 'buldum' || id === 'cevap') { hp.expr = IF.keyif; hp.head.look = bak('hikmet', hp, HEAD.nermin); np.expr = IF.keyif; zp.expr = IF.keyif; ep.expr = IF.sasir; }
  hp.y -= H.buldumHop(t, tm.buldum, 30);

  // ═══ Çizim ═══
  // Nermin yürürken koltukların arkasından geçer
  const nArkada = yuruyor;
  let nc = null;
  const nTepsiCiz = () => {
    if (yuruyor) {
      const hnd = H.eklem(NER, np, 'shR');
      const tp = [hnd[0] + 0.48 * np.s, hnd[1] + 0.52 * np.s];
      return tp;
    }
    return tc;
  };
  if (yuruyor) {
    // yürürken eli boş
  }
  if (nArkada) { nc = oyna(K, t, tl, NER, np, nO); }

  koltukArka(K, KANEPE); const BJ = { ...BERJER, x0: BERJER.x0 + (kay.hikmet || 0), x1: BERJER.x1 + (kay.hikmet || 0) }; koltukArka(K, BJ);
  const zc = ciz(K, t, tl, ZEY, zp, zO, true);
  const ec = ciz(K, t, tl, EMR, ep, eO, true);
  const hc = ciz(K, t, tl, 'hikmet', hp, hO, true);
  koltukOn(K, KANEPE, true); koltukOn(K, BJ, false);
  oturanBacak(K, EMR, ep); oturanBacak(K, ZEY, zp); oturanBacak(K, 'hikmet', hp);
  sehpa(K, t);
  // kucaktaki fincanlar (oturanların önünde)
  if (dolu) {
    if (F.H.yer === 'hikmet') fincan(K, F.H.c, 0.72, { t });
    if (F.E.yer === 'emre') fincan(K, F.E.c, 0.72, { t: t + 1 });
    if (F.Z.yer === 'zeynep') zeynepFincan(K, t, S, zp, zc, yudumU, F.Z.c);
  }
  // tutan eller (oturanlar)
  if (dolu && F.H.yer === 'hikmet') hc.tut('L');
  else if (hFin > 0.6) hc.tut('L');
  if (hParmak > 0.6) hc.parmak('L', 1, { toplam: 1, yon: -Math.PI / 2 + 0.2, boy: 0.9 });
  if (eAl > 0.6 || (dolu && F.E.yer === 'emre')) ec.tut('R');
  if (zFin > 0.6 && F.Z.yer === 'zeynep') { if (yudumU < 0.05) ec && zc.tut('R'); if (zSol > 0.6) zc.tut('L'); }

  // Nermin (önde): tepsi ve eller
  if (!nArkada) {
    nc = oyna(K, t, tl, NER, np, nO);
    const fin = dolu ? { E: F.E.yer === 'tepsi', Z: F.Z.yer === 'tepsi', N: F.N.yer === 'tepsi' && nYud < 0.05, H: F.H.yer === 'tepsi' } : { E: 1, Z: 1, N: 1, H: 1 };
    if (dolu) tepsi(K, tc, fin, t, { k: 0.82, dolu });
    nc.tut('L'); if (!dolu) nc.tut('R');
    if (dolu) {
      if (F.H.yer === 'nermin') { fincan(K, F.H.c, 0.72, { t }); nc.tut('R'); }
      if (F.Z.yer === 'nermin') { fincan(K, F.Z.c, 0.72, { t: t + 2 }); nc.tut('R'); }
      else if (F.Z.v && F.Z.v.ortak) {}
      if (nF && nYud > 0.05) { fincan(K, nF.c, 0.72, { tabak: false, t: t + 3, buhar: nF.agiz < 0.5 }); H.grip(K, NER, [nF.c[0] + 26, nF.c[1] - 20], np.s); }
      if (nDokun > 0.6) nc.isaret('R', [tc[0] + FIN_X.N, tc[1] - 32]);
      else if (nSagW > 0.6 && !(F.H.yer === 'nermin') && !(F.Z.yer === 'nermin') && t < tm.verZ + 0.1 && t > tm.alH) nc.tut('R');
      // ortak tutuş anında alanın eli de fincanın üstünde
      if (F.H.v && F.H.v.ortak) hc.tut('L');
      if (F.Z.v && F.Z.v.ortak) zc.tut('R');
    }
  }
  if (eSor > 0.6) ec.parmak('L', 4, { toplam: 4, yon: -Math.PI / 2 - 0.5, ac: 0.35, boy: 0.7 });
  if (hAvuc > 0.6 || hAvuc3 > 0.6) hc.parmak('L', 4, { toplam: 4, yon: Math.PI + 0.35, ac: 0.3, boy: 0.7 });
  if (eAvuc > 0.6) ec.parmak('R', 4, { toplam: 4, yon: -0.25, ac: 0.3, boy: 0.7 });
  if (eOrta > 0.6) ec.parmak('R', 4, { toplam: 4, yon: -Math.PI / 2 + 0.2, ac: 0.3, boy: 0.8 });
  // Hikmet'in kalkan kaşları: kalın gözlük çerçevesi kaşı örttüğü için kaşlar çerçevenin üstüne ayrıca çizilir
  if (id === 'hikmet3' || id === 'sayac') {
    const u = id === 'hikmet3' ? W(t, tm.kas, 0.35) : 1, h = hc.head, s = hp.s, rot = (hp.head.tilt || 0) * Math.PI / 180;
    K.ctx.save(); K.ctx.translate(h[0], h[1]); K.ctx.rotate(rot); K.ctx.lineCap = 'round';
    for (const sd of [-1, 1]) {
      const y = -0.155 * s - 0.065 * s * u, x0 = sd * 0.07 * s, x1 = sd * 0.26 * s;
      K.ctx.beginPath(); K.ctx.moveTo(x0, y + 0.01 * s); K.ctx.quadraticCurveTo((x0 + x1) / 2, y - 0.045 * s * (0.5 + u), x1, y + 0.02 * s);
      K.ctx.lineWidth = 0.05 * s; K.ctx.strokeStyle = INK; K.ctx.stroke();
    }
    K.ctx.restore();
  }
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem('hikmet', hp, 'head'), { son: tm.proof, k: hp.s / 245 });
}
function zeynepYudum(zp, yU) { const m = agiz(ZEY, zp); return H.yay(KUCAK.Z, [m[0] + 4, m[1] + 40], yU, 30); }
// Nermin'in kendi fincanı (sayaç): tepsiden alır, göğsünde tutar, bir kez yudumlar, tepsiye geri koyar
function nerminFincan(S, t, np, tc) {
  const c0 = S.tm.cd0, tray = [tc[0] + FIN_X.N, tc[1] - 2], gogus = [np.x + 44, 1200], m = agiz(NER, np), dudak = [m[0] + 6, m[1] + 40];
  const u1 = W(t, c0 + 1.2, 0.4), u2 = W(t, c0 + 3.0, 0.45) * (1 - W(t, c0 + 4.3, 0.4)), u3 = W(t, c0 + 8.9, 0.4);
  if (u3 > 0) return { c: H.yay(gogus, tray, u3, 30), agiz: 0 };
  if (u2 > 0) return { c: H.yay(gogus, dudak, u2, 20), agiz: u2 };
  return { c: H.yay(tray, gogus, u1, 30), agiz: 0 };
}
// Zeynep'in fincanı: tabak sol elde kucakta; yudumda sağ el fincanı dudağa götürür
function zeynepFincan(K, t, S, zp, zc, yU, pos) {
  const tab = KUCAK.Z;
  if (yU < 0.02) { fincan(K, pos, 0.72, { t: t + 2 }); return; }
  // tabak yalnız
  K.ctx.save(); K.ctx.translate(tab[0], tab[1]); K.ctx.scale(0.72, 0.72); K.ell(0, 4, 48, 10, '#F4EFE4', LW * 0.6); K.ell(0, 2, 26, 5, '#E3DCCC', 0); K.ctx.restore();
  const c = zeynepYudum(zp, yU);
  K.ctx.save(); K.ctx.translate(c[0], c[1]); K.ctx.rotate(-0.25 * yU); K.ctx.translate(-c[0], -c[1]);
  fincan(K, c, 0.72, { tabak: false, t: t + 2, buhar: yU < 0.5 });
  K.ctx.restore();
  H.grip(K, ZEY, [c[0] + 26, c[1] - 20], zp.s);
}
