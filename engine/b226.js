// Bölüm 226 · ON İKİ ÇEKMECE · v6 (29 Ara 2026, yeni tarz; storyboard: hikayeler/bolum_226_v6.md). Eski sürüm: arsiv/226_eski_2026-12-29/.
// Logline: Herkes on iki çekmecenin yalnız altısını açabilir; kaptan Defne Hanım tek bir takasla herkesin kendi kartını bulacağını söyler.
// Yeni açılış: Necmi Bey çekmeceye uzanmış, Hikmet Bey "Durun, çekmecelere dokunmak yok!" diye durdurur (kare 0'da hareket başlamış).
// Kurgu: arşiv odası (1'den 12'ye numaralı on iki çekmeceli dolap, sağda koridora açılan kapı aralığı) ve koridor
// (on iki yarışmacı numaralı yaka kartlarıyla; Necmi Bey 4 numara, Defne Hanım kaptan). Film Necmi Bey'in tek sorusuyla kapanır.
// GÖSTERME (bağlayıcı, eski sürümden aynen):
//  · Çekmecelerin içindeki kartların numarası HİÇBİR karede görünmez (kartlar arkası dönük gelir, çekmece içi koyu).
//  · Yarışmacının karttaki numaraya göre ilerlemesi, kendi numaralı çekmeceyi açması, ok, çizgi, sıra, açılan çekmece sayacı YOK.
//  · Hangi iki kartın takas edildiği seçilmez: Defne Hanım takası yalnız elleriyle anlatır (çekmeceye dokunmaz).
//  · Figüran 9 numara h3'te 7, 8 ve 3 numaralı çekmeceleri açar (kendi numarasıyla başlamaz, içleri görünmez, zincir yok).
//  · Necmi Bey'in yaka kartı (4) yalnız koridorda okunur. Açılışta arşivde yandan durur (kart görünmez) ve 8 numaralı çekmeceye uzanır;
//    4 numaralı çekmeceyle eşleşen bir an yoktur.
// Sessiz figüranlar `b226_y1 … b226_y12` (kart burada türetilir, cast.js'e dokunulmaz).
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import { IF, mixE, pIn, W, kar, TAU } from './parca.js';
import { captionAt, wrap } from './sahne.js';
const { ease, seg, clamp01, lerp, INK, LW, oyna, POZ, spring, iz } = H;
const HK = 'hikmet', DF = 'defne', NC = 'necmi';
for (const k of [HK, DF, NC, 'genc']) H.CARDS[k].yeni = true;   // yeni karakter çizimi (kadro2.js)

// Üç ana renk: nane yeşili duvar · bordo dolap ve tribün · krem (plaka, yaka kartı, koridor duvarı, yazı). Zemin koyu erik; kart arkası hardal.
const C = { duvar: '#A9D6CB', duvarK: '#8CC2B4', zemin: '#5B3A45', zeminK: '#472C36', dolap: '#7E2A3A', dolapK: '#5E1F2C', cek: '#9C3B4B', cekA: '#B24C5C', ic: '#2A1420',
  krem: '#F7EBD0', kremK: '#E3D2AC', kart: '#E9B23C', kartK: '#B98718', koyu: '#2A1420', gok: '#DDF0EA', deniz: '#7FB9AE', silu: '#93C7BB', kor: '#F1DDB4', korK: '#DFC692', sicak: '#FF7A52' };
const RENK = { defne: '#FFC4AA', necmi: '#E6EDB4', hikmet: '#FFD67A' };
const F = (brow, browTilt, eye, pupil, curve, w) => ({ brow, browTilt, eye, pupil, curve, open: 0, w });
const SUPHE = F(-0.06, 0.55, 0.34, 1, -0.28, 0.7);   // tat: Necmi Bey'in "hadi canım" bakışı (kısık göz; ağız kapalı)

// ═══════════════════════════ Karakter kartları (dondurulmuş; eski sürümle aynı) ═══════════════════════════
const YK = n => 'b226_y' + n;
const YAR = [   // [no, taban, boy, değişiklik]
  [1, 'genc', 232, { torso: ['#2F7F7A', '#256763'], hair: '#1F1A17', features: ['hairSpiky', 'cardigan'] }],
  [2, 'defne', 238, { torso: ['#9CC0D2', '#80A6BA'], leg: ['#5A4A3A', '#463A2D'], skin: ['#E3B48E', '#C9966E'], hair: '#2B211C', features: ['bun', 'lashes', 'cardigan', 'glassesCat'] }],
  [3, 'hikmet', 240, { torso: ['#8E3B3B', '#742E2E'], belly: 0.1, skin: ['#D9A27A', '#C08760'], hair: '#5A4030', features: ['hairSlick', 'mustacheThick', 'cardigan'] }],
  [5, 'defne', 242, { torso: ['#5E8A4A', '#4B713A'], skin: ['#F1CDAE', '#D9B08E'], hair: '#C99A4A', features: ['hairLong', 'lashes', 'cardigan'] }],
  [6, 'genc', 228, { torso: ['#C9792F', '#A86426'], skin: ['#E8BC94', '#CFA078'], hair: '#6B4A2E', features: ['hoodie', 'hairMessy'] }],
  [7, 'hikmet', 244, { torso: ['#3E5A7A', '#30475F'], belly: 0, skin: ['#C68E66', '#AD7650'], hair: '#1F1A17', features: ['hairSlick', 'glassesRect', 'cardigan'] }],
  [8, 'defne', 236, { torso: ['#4E7A8C', '#3F6473'], skin: ['#D9A27A', '#C08760'], hair: '#8A3B22', features: ['bun', 'lashes', 'cardigan'] }],
  [9, 'genc', 232, { torso: ['#6A8E3A', '#56742F'], hair: '#2A211C', features: ['hoodie', 'hairMessy', 'glassesRect'] }],
  [10, 'hikmet', 246, { torso: ['#C9B89A', '#AE9F82'], hair: '#7A7570', features: ['hairSlick', 'mustacheThin', 'glassesReading', 'cardigan'] }],
  [11, 'defne', 238, { torso: ['#2F3E4C', '#23303B'], leg: ['#6E5A48', '#56463A'], skin: ['#C68E66', '#AD7650'], hair: '#1F1A17', features: ['hairLong', 'lashes', 'cardigan', 'glassesRect'] }],
  [12, 'genc', 230, { torso: ['#A33B3B', '#862F2F'], hair: '#C99A4A', features: ['hoodie', 'hairSpiky'] }],
];
const SC = { [HK]: 250, [DF]: 245, [NC]: 225 };
for (const [no, taban, s, o] of YAR) {
  const k = YK(no); SC[k] = s;
  const b = H.CARDS[taban], [tc, ts] = o.torso;
  H.CARDS[k] = {
    ...b, key: k, name: `Yarışmacı ${no}`, role: 'yarışmacı (figüran)', seed: 2260 + no, yeni: true,
    torso: { ...b.torso, color: tc, shade: ts, ...(o.belly !== undefined ? { belly: o.belly } : {}) },
    arm: { ...b.arm, color: tc, shade: ts },
    leg: o.leg ? { ...b.leg, color: o.leg[0], shade: o.leg[1] } : b.leg,
    ...(o.skin ? { skin: o.skin[0], skinShade: o.skin[1] } : {}),
    hair: o.hair, features: o.features,
  };
}
const NO_KEY = n => n === 4 ? NC : YK(n);
const kamC = (c, z, x, y) => { c.translate(540, 960); c.scale(z, z); c.translate(-x, -y); };
const golge = (K, x, y, s) => K.ell(x, y + 6, s * 0.42, s * 0.045, C.zeminK, 0);
const bakF = (h, q, kx = 380, ky = 420) => [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / kx)), Math.max(-0.3, Math.min(0.55, (q[1] - h[1]) / ky))];
const KAMERA = [0, 0.02];

// ═══════════════════════════ Arşiv odası (dünya) ═══════════════════════════
const FL = 1500;
const X = { hik0: 212, nec0: 852, def: 150, hik: 850, hik2: 1070, fig: 880 };
const KAPI = { x: 1100, y: 800, w: 220, h: 700 };
// Dosya dolabı: 4 sütun × 3 sıra, altında kaide; çekmece no = sıra * 4 + sütun + 1
const DL = { x0: 300, x1: 740, y0: 985, cw: 105, rh: 125, ix: 310, iy: 1000, kaide: 1378 };
const cek = n => { const c = (n - 1) % 4, r = Math.floor((n - 1) / 4); return { x: DL.ix + c * DL.cw, y: DL.iy + r * DL.rh, w: DL.cw - 6, h: DL.rh - 8 }; };
const kol = n => { const d = cek(n); return [d.x + d.w / 2, d.y + 90]; };   // çekmece kulpu (el hedefi)

function kartCiz(K, [x, y], a = 0, k = 1) {   // kartın ARKASI (numara görünmez)
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(k, k);
  K.rect(-27, -38, 54, 76, C.kart, LW * 0.6, 6); K.rect(-17, -28, 34, 56, C.kartK, 0, 4);
  ctx.restore();
}
// Çekmece: o = açıklık (0 kapalı, 1 açık). Açıkken ön yüz öne (aşağı) gelir, üstünde koyu iç görünür (içindeki kart görünmez).
function cekmeceCiz(K, n, o) {
  const d = cek(n), dy = 12 * o, sk = 1 + 0.06 * o, cx = d.x + d.w / 2, w = d.w * sk;
  if (o > 0.01) {
    const ust = d.y + dy - 34 * o;
    K.poly([[cx - w / 2 + 4, d.y + dy + 2], [cx - w / 2 + 12, ust], [cx + w / 2 - 12, ust], [cx + w / 2 - 4, d.y + dy + 2]], C.ic, LW * 0.6);
  }
  K.rect(cx - w / 2, d.y + dy, w, d.h, o > 0.01 ? C.cekA : C.cek, LW * 0.8, 6);
  K.rect(cx - 39, d.y + dy + 10, 78, 52, C.krem, LW * 0.6, 6);
  K.text(String(n), cx, d.y + dy + 54, 50, INK, 900);
  K.rect(cx - 28, d.y + dy + 82, 56, 16, C.koyu, 0, 6);
}
const desteCiz = (K, el, n) => { for (let i = 0; i < n; i++) kartCiz(K, [el[0] - 4 + i * 0.7, el[1] - 22 - i * 2.6], 0.08); };
function dolapCiz(K, acik = {}, dusen = null) {
  K.rect(DL.x0 + 14, DL.kaide, DL.x1 - DL.x0 - 28, FL - DL.kaide, C.dolapK, LW, 4);
  K.rect(DL.x0 - 6, DL.y0, DL.x1 - DL.x0 + 12, DL.kaide - DL.y0, C.dolap, LW, 8);
  K.rect(DL.x0 - 16, DL.y0 - 16, DL.x1 - DL.x0 + 32, 24, C.dolapK, LW, 6);
  const sira = [...Array(12).keys()].map(i => i + 1).sort((a, b) => (acik[a] || 0) - (acik[b] || 0) || a - b);
  for (const n of sira) {
    if (dusen && dusen.n === n) {   // açılan çekmeceye düşen kart: ön yüzün arkasına girer
      const d = cek(n), { ctx } = K; ctx.save(); ctx.beginPath(); ctx.rect(d.x - 40, d.y - 400, d.w + 80, 400 + 12 * (acik[n] || 0) + 2); ctx.clip();
      kartCiz(K, dusen.p, dusen.a); ctx.restore();
    }
    cekmeceCiz(K, n, acik[n] || 0);
  }
}
// Pencere: düz gök, tek sıra siluet, deniz, vapur (döngü) ve martı (döngü)
function pencere(K, x, y, w, h, t, faz = 0) {
  const c = K.ctx; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  c.fillStyle = C.gok; c.fillRect(x, y, w, h);
  const u = y + h - 52; c.fillStyle = C.silu; c.beginPath(); c.moveTo(x, u);
  for (let i = 0; i <= 12; i++) c.lineTo(x + i * w / 12, u - 14 - 22 * Math.abs(Math.sin(i * 1.7 + faz)) - 12 * Math.abs(Math.sin(i * 0.6 + 1)));
  c.lineTo(x + w, u); c.closePath(); c.fill();
  c.fillStyle = C.deniz; c.fillRect(x, u, w, 60);
  const vx = x - 90 + ((t * 11 + 120 + faz * 60) % (w + 120));
  c.fillStyle = C.krem; c.fillRect(vx, u + 6, 70, 13); c.fillRect(vx + 14, u - 6, 38, 13); c.fillStyle = C.dolap; c.fillRect(vx + 28, u - 20, 9, 15);
  const mx = x - 40 + ((t * 46 + 60 + faz * 90) % (w + 80)), my = y + 46 + 12 * Math.sin(t * 1.1 + faz), kn = 9 * Math.sin(t * 7.5);
  c.beginPath(); c.moveTo(mx - 17, my - kn); c.quadraticCurveTo(mx - 7, my - 6, mx, my); c.quadraticCurveTo(mx + 7, my - 6, mx + 17, my - kn); c.lineWidth = 5; c.lineCap = 'round'; c.strokeStyle = C.koyu; c.stroke();
  c.restore();
  K.rect(x, y, w, h, null, LW, 2); K.line(x + w / 2, y, x + w / 2, y + h, LW * 0.7, INK);
  K.rect(x - 14, y + h, w + 28, 16, C.krem, LW * 0.8, 3);
}
function arsivArka(K, t) {
  const c = K.ctx;
  c.fillStyle = C.duvar; c.fillRect(-1500, -1500, 4500, 3200);
  K.rect(-1500, FL - 96, 4500, 96, C.duvarK, LW);
  K.rect(-1500, FL, 4500, 1800, C.zemin, LW);
  // sol duvarda iki klasör rafı
  const R = H.mulberry32(2261), renk = [C.dolap, C.krem, C.kart, C.koyu, C.cek];
  for (const y of [870, 1040]) { K.rect(-330, y, 370, 16, C.dolapK, LW * 0.7, 3); let x = -318; while (x < 0) { const w = 30 + R() * 16, h = 96 + R() * 26; K.rect(x, y - h, w, h, renk[Math.floor(R() * 5)], LW * 0.6, 3); x += w + 4; } }
  pencere(K, 410, 776, 250, 164, t);
  // kapı aralığı (koridor görünür)
  K.rect(KAPI.x - 14, KAPI.y - 14, KAPI.w + 28, KAPI.h + 14, C.krem, LW, 4);
  K.rect(KAPI.x, KAPI.y, KAPI.w, KAPI.h, C.korK, LW * 0.7);
  K.rect(KAPI.x, FL - 60, KAPI.w, 60, C.kor, 0);
}
function kapiOnu(K) {   // kapının sağındaki duvar (giren/çıkan bunun arkasında kaybolur)
  const c = K.ctx, x = KAPI.x + KAPI.w + 14;
  c.fillStyle = C.duvar; c.fillRect(x, -1500, 3000, 1500 + FL - 96);
  K.rect(x, FL - 96, 3000, 96, C.duvarK, LW); K.rect(x, FL, 3000, 1800, C.zemin, 0); K.line(x, FL, x + 3000, FL, LW, INK);
  K.line(x, KAPI.y - 14, x, FL, LW, INK);
}

// ═══════════════════════════ Koridor: tribün ve takım ═══════════════════════════
const KK = 0.8;                                       // koridor ölçeği
const RIS = 320, TR = { x0: 495, x1: 1345 };          // basamak yüksekliği, tribün
const XD_K = 30, XN_K = 320, XN_G = 500, XD_G = 345;              // XN_G: Necmi Bey'in geniş plandaki yeri (ön sıranın sol ucu)
const SIRA = [                                         // [no, x, basamak]; iki sıra: önde Necmi Bey (4) ve beş kişi, arkada basamakta altı kişi (yarım adım kaydırılmış)
  [11, 640, 0], [7, 780, 0], [3, 920, 0], [9, 1060, 0], [6, 1200, 0],
  [5, 570, 1], [10, 710, 1], [1, 850, 1], [8, 990, 1], [2, 1130, 1], [12, 1270, 1],
];
function koridorArka(K, t) {
  const c = K.ctx;
  c.fillStyle = C.kor; c.fillRect(-1500, -1500, 4500, 3200);
  K.rect(-1500, FL - 76, 4500, 76, C.korK, LW);
  K.rect(-1500, FL, 4500, 1800, C.zemin, LW);
  K.rect(-1500, 1168, 4500, 14, C.korK, 0);
}
function basamak(K, k) {
  const y = FL - RIS * k;
  K.rect(TR.x0, y, TR.x1 - TR.x0, RIS * k, C.dolap, LW, 4);
  K.rect(TR.x0 - 8, y - 12, TR.x1 - TR.x0 + 16, 24, C.cek, LW, 6);
}
// Yaka kartı (numara): göğsün üst kısmında, iple boyna asılı
function yakaKarti(K, key, p, no) {
  if (p.view === 'side') return;   // yandan görünüşte kart çizilmez
  const n = H.eklem(key, p, 'neck'), pv = H.eklem(key, p, 'pelvis'), s = p.s;
  const c = [lerp(n[0], pv[0], 0.24), lerp(n[1], pv[1], 0.24)], w = s * 0.5, h = s * 0.4, fs = s * 0.33;
  K.line(n[0] - 0.12 * s, n[1] + 4, c[0] - w * 0.3, c[1] - h / 2, 3, C.dolap);
  K.line(n[0] + 0.12 * s, n[1] + 4, c[0] + w * 0.3, c[1] - h / 2, 3, C.dolap);
  K.rect(c[0] - w / 2, c[1] - h / 2, w, h, C.krem, Math.max(3, s * 0.022), 6);
  K.text(String(no), c[0], c[1] + fs * 0.36, fs, INK, 900);
}

// ═══════════════════════════ Zaman ve kadraj ═══════════════════════════
const on = (key, x, o = {}) => H.kisi(key, { x, s: SC[key], ...POZ.dur, expr: IF.notr, ...o, head: { tilt: 0, look: [0, 0.02], ...(o.head || {}) } });
const kd = ([wx, wy], [sx, sy], z, it = 0.008) => q => { const zz = z * (1 + it * q); return [zz, wx - (sx - 540) / zz, wy - (sy - 960) / zz]; };
// Kadraj kuralı (v6.1): zemin çizgisi (dünya y = FL) her planda ekranda y = 1300'e oturur; altyazı ayakların altında kalır.
const zk = (wx, z, it = 0.008) => kd([wx, FL], [540, 1305], z, it);
const KAM = {   // z üst sınırı: baş üst satırın (y 383) altında kalır
  ac: zk(495, 1.17, 0.006),
  kor: zk(810, 0.93, 0.004),
  ars2: zk(612, 1.2, 0.006),
  ars3: zk(730, 1.12, 0.003),
  hik: zk(1210, 1.2, 0.008),
  def: zk(412, 1.22, 0.006),
  iki: zk(485, 1.1, 0.005),
  nd: zk(175, 1.55, 0.006),
  nec: zk(320, 1.8, 0.008),
  say: zk(175, 1.36, 0.007),
  bul: zk(150, 1.6, 0.008),
};
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, son: T('d6>') + 0.095, buldum: T('d3'),
    h0: T('h0'), dokunmak: T('h0:2'), h0s: T('h0>'),
    h1: T('h1'), numara: T('h1:2'), birden: T('h1:4'), h1s: T('h1>'),
    h2: T('h2'), kart: T('h2:4'), yalniz: T('h2:8'), h2s: T('h2>'),
    h3: T('h3'), alti: T('h3:7'), cekmece3: T('h3:8'), acacak: T('h3:9'), biriniz: T('h3:10'), bulamaz: T('h3:12'), kaybeder: T('h3:14'), h3s: T('h3>'),
    h4: T('h4'), sonra4: T('h4:2'), cekmeceler: T('h4:4'), kapanir: T('h4:5'), konusmak: T('h4:6'), isaret: T('h4:7'), kart4: T('h4:9'), h4s: T('h4>'),
    d1: T('d1'), once: T('d1:2'), butun: T('d1:3'), bakarim: T('d1:5'), istersem: T('d1:6'), iki: T('d1:7'), takas: T('d1:12'), d1s: T('d1>'),
    h5: T('h5'), baktiktan: T('h5:4'), konusamaz: T('h5:7'), h5s: T('h5>'),
    c1: T('c1'), konmadan: T('c1:1'), c1s: T('c1>'),
    d2: T('d2'), hepiniz: T('d2:4'), d2s: T('d2>'),
    q1: T('q1'), nasil: T('q1:4'), q1s: T('q1>'),
  };
  // Hikmet Bey'in kart bırakışları (h2): [çekmece, bırakış anı]
  tm.birak = [[8, tm.kart + 0.1], [4, tm.yalniz + 0.05]];
  // Figüran 9'un açtığı çekmeceler (h3) ve kapattığı anlar (h4)
  tm.fAc = [[7, tm.alti - 0.05], [8, tm.cekmece3 + 0.3], [3, tm.acacak + 0.45]];
  tm.fKap = [[3, tm.cekmeceler - 0.1], [8, tm.cekmeceler + 0.25], [7, tm.cekmeceler + 0.6]];
  tm.fGir = tm.h3 - 0.05; tm.fCik = tm.kapanir + 0.25;
  tm.nGit = tm.h0s + 0.12;                                // Necmi Bey arşivden çıkar
  const plan = [
    ['ac', 0, 'ac'], ['kor1', tm.numara - 0.1, 'kor'], ['ars2', tm.h2 - 0.2, 'ars2'], ['ars3', tm.h3 - 0.25, 'ars3'], ['hik', tm.konusmak - 0.15, 'hik'],
    ['def', tm.d1 - 0.1, 'def'], ['iki', tm.h5 - 0.12, 'iki'], ['c1', tm.c1 - 0.15, 'nec'], ['d2', tm.d2 - 0.12, 'nd'], ['q', tm.q1 - 0.15, 'nec'],
    ['sayac', cd0, 'say'], ['buldum', tm.buldum - 0.05, 'bul'],
  ];
  tm.p = Object.fromEntries(plan.map(([id, t0]) => [id, t0]));
  return { T, tl, ep, tm, plan, cd, cd0, son: tm.son, buldum: tm.buldum };
}
const planOf = (t, S) => { let k = 0; while (k + 1 < S.plan.length && t >= S.plan[k + 1][1]) k++; return S.plan[k]; };

// ——— Hikmet Bey'in el yolu (h2): kulpu çek, desteden kart al, çekmeceye bırak, kapat ———
function hikmetEl(t, tm, rest, deste) {
  let el = rest, w = 0.0001, tutulan = null, dusen = null, kalan = 12;
  const acik = {};
  for (const [n, tD] of tm.birak) {
    const u = t - tD, k = kol(n), d = cek(n), agiz = [d.x + d.w / 2, d.y - 40];
    const o = u < -0.75 ? 0 : u < 0.35 ? W(t, tD - 0.75, 0.25) : 1 - W(t, tD + 0.35, 0.25);
    acik[n] = Math.max(acik[n] || 0, o);
    if (u >= 0) kalan--;
    if (u < -1.0 || u > 0.85) continue;
    const kulp = [k[0], k[1] + 12 * o];
    if (u < -0.75) { const g = W(t, tD - 1.0, 0.25); el = kar(rest, kulp, g); w = g; }
    else if (u < -0.5) { el = kulp; w = 1; }
    else if (u < -0.3) { const g = W(t, tD - 0.5, 0.2); el = kar(kulp, deste, g); w = 1; }
    else if (u < 0) { const g = ease.state(seg(t, tD - 0.3, 0.3)); const p = H.yay(deste, [agiz[0], agiz[1] - 30], g, 60); el = [p[0] + 10, p[1] - 10]; w = 1; tutulan = p; }
    else if (u < 0.15) { el = [agiz[0] + 10, agiz[1] - 40]; w = 1; }
    else if (u < 0.35) { const g = W(t, tD + 0.15, 0.2); el = kar([agiz[0] + 10, agiz[1] - 40], [kulp[0], kulp[1] - 30], g); w = 1; }
    else if (u < 0.6) { el = [kulp[0], kulp[1] - 30]; w = 1; }
    else { const g = W(t, tD + 0.6, 0.25); el = kar([kulp[0], kulp[1] - 30], rest, g); w = 1 - g; }
    if (u >= 0 && u < 0.2) dusen = { n, p: [agiz[0], agiz[1] - 30 + 160 * seg(t, tD, 0.18) ** 2], a: 0 };
  }
  return { el, w: Math.max(w, 0.0001), tutulan, dusen, acik, kalan: Math.max(0, kalan) };
}
// ——— Figüran 9 (arşivde): kapıdan girer, üç çekmece açar, dördüncüye uzanır; "kaybeder"de Hikmet Bey'e bakar; h4'te kapatır, çıkar ———
function fig9(t, tm) {
  const key = YK(9), s = SC[key], acik = {}, FX = X.fig;
  for (const [n, ta] of tm.fAc) acik[n] = W(t, ta, 0.25);
  for (const [n, tk] of tm.fKap) if (acik[n] !== undefined) acik[n] = Math.min(acik[n], 1 - W(t, tk, 0.25));
  if (t < tm.fGir - 0.01 || t > tm.fCik + 2.2) return { p: null, acik };
  let p, R = null, onden = false;
  if (t < tm.kaybeder - 0.05) {
    p = H.yuru(key, t, { t0: tm.fGir, x0: 1440, x1: FX, hiz: 440, s, poz: { expr: IF.merak } });
    let uz = 0;
    for (const [n, ta] of tm.fAc) { const k = kol(n), g = pIn(t, ta - 0.28, ta + 0.5, 0.25, 0.25); if (g > 0.001) { R = [[k[0] + 6, k[1] + 12 * W(t, ta, 0.25)], g, 'oto']; uz = Math.max(uz, g); } }
    const k4 = kol(12), g4 = W(t, tm.biriniz + 0.25, 0.35);   // dördüncü çekmeceye uzanır (açmaz): hakkı bitmedi, aramaya devam ediyor
    if (g4 > 0.001) { R = [[k4[0] + 6, k4[1] - 6], g4, 'oto']; uz = Math.max(uz, g4); }
    const bak = tm.fAc.find(([, ta]) => t > ta && t < ta + 0.6);
    if (!p.yuruyor) p.lean = 9 * uz;
    p.head = { ...p.head, tilt: bak ? 10 : 0 }; p.expr = IF.merak;
  } else if (t < tm.sonra4 - 0.05) {
    onden = true;
    // "kaybeder": elini çeker, Hikmet Bey'e bakar; hafif endişe (omuz düşmesi, üzgün dönüş yok)
    p = on(key, FX, { expr: mixE(IF.merak, IF.uzgun, 0.4 * W(t, tm.kaybeder, 0.3)), head: { tilt: 0, look: [0.7, -0.05] } });
  } else if (t < tm.fCik) {
    let uz = 0;
    p = H.kisi(key, { x: FX, s, view: 'side', facing: -1, ...POZ.dur, expr: IF.notr, head: { tilt: 0, look: [0.8, 0.2] } });
    for (const [n, tk] of tm.fKap) { const k = kol(n), o = 1 - W(t, tk, 0.25), g = pIn(t, tk - 0.25, tk + 0.3, 0.22, 0.2); if (g > 0.001) { R = [[k[0] + 6, k[1] - 16 + 12 * o], g, 'oto']; uz = Math.max(uz, g); } }
    p.lean = 9 * uz;
  } else p = H.yuru(key, t, { t0: tm.fCik, x0: FX, x1: 1480, hiz: 680, s, poz: { expr: IF.notr } });
  return { p, R, acik, onden };
}

// ═══════════════════════════ Arşiv sahnesi ═══════════════════════════
function arsiv(K, t, S, id) {
  const { tm, tl } = S;
  arsivArka(K, t);
  if (id === 'ac') return acilis(K, t, S);
  // Hikmet Bey: h2'de dolabın sağında, h3'te kapıya doğru yan adımla çekilir
  const hp = on(HK, t < tm.h3 || id === 'iki' ? X.hik : X.hik2, { expr: IF.rahat });
  if (t >= tm.h3 && t < tm.h3 + 1.6) H.yanAdim(hp, t, { t0: tm.h3 + 0.05, x0: X.hik, x1: X.hik2, adim: 3 });
  const deste = [hp.x + 40, 1190];
  const hE = t < tm.h3 ? hikmetEl(t, tm, H.elYeri(HK, hp, 'L', 'gogus'), [deste[0] - 6, deste[1] - 44]) : { el: null, w: 0, acik: {}, kalan: 10 };
  const f = fig9(t, tm), acik = { ...hE.acik };
  for (const n in f.acik) acik[n] = Math.max(acik[n] || 0, f.acik[n]);

  // Defne Hanım (d1 ve h5'te dolabın solunda)
  const defVar = id === 'def' || id === 'iki';
  let d = null, dIsaret = null, dParmak = null, dp = null;
  if (defVar) {
    dp = on(DF, X.def, { expr: IF.merak }); const dO = {};
    if (id === 'def') {
      dp.expr = IF.emin;
      const gK = pIn(t, tm.d1 + 0.05, tm.once - 0.1, 0.3, 0.3);            // "Ben kaptanım": el göğüste
      if (gK > 0.001) dO.L = [H.elYeri(DF, dp, 'L', 'gogus'), gK, 'A'];
      const gS = pIn(t, tm.butun - 0.2, tm.istersem - 0.1, 0.3, 0.3);      // "bütün çekmecelere": el dolabın üstünden geçer (dokunmaz)
      if (gS > 0.001) { const x = lerp(286, 336, ease.state(seg(t, tm.butun, tm.bakarim + 0.3 - tm.butun))); dO.R = [[x - 20, 968], gS, 'B']; dIsaret = [x + 90, 976]; }
      const g2 = pIn(t, tm.iki - 0.2, tm.takas - 0.15, 0.25, 0.25);        // "iki": iki parmak
      if (g2 > 0.001) { dO.R = [H.elYeri(DF, dp, 'R', 'yukari'), g2, 'B']; if (g2 > 0.6) dParmak = 2; }
      const gT = pIn(t, tm.takas - 0.15, tm.d1s + 0.2, 0.25, 0.3);         // "takas": iki el göğüs önünde yer değiştirir
      if (gT > 0.001) {
        const u = ease.state(seg(t, tm.takas + 0.05, 0.45)), c = H.eklem(DF, dp, 'neck'), y = c[1] + 150;
        dO.L = [[lerp(c[0] - 70, c[0] + 60, u), y - 20 * Math.sin(Math.PI * u)], gT, 'A'];
        dO.R = [[lerp(c[0] + 70, c[0] - 60, u), y + 20 * Math.sin(Math.PI * u)], gT, 'A'];
      }
      dp.head.look = t < tm.butun - 0.1 ? KAMERA : t < tm.istersem ? [0.6, 0.25] : KAMERA;
    } else {
      dp.expr = mixE(mixE(IF.rahat, IF.kas, pIn(t, tm.h5 + 0.7, tm.baktiktan, 0.3)), IF.dusun, W(t, tm.baktiktan + 0.3, 0.4)); dp.head.look = bakF(H.eklem(DF, dp, 'head'), H.eklem(HK, hp, 'head')); dp.head.tilt = -5 * pIn(t, tm.h5 + 0.7, tm.baktiktan + 0.2, 0.3);
      H.onayla(dp, t, tm.konusamaz + 0.5, 1, 0.45);
    }
    golge(K, dp.x, FL, dp.s);
    d = oyna(K, t, tl, DF, dp, dO);
    if (dParmak) d.parmak('R', dParmak, { yon: -Math.PI / 2 - 0.15, ac: 0.4 });
  }
  dolapCiz(K, acik, hE.dusen);
  if (dIsaret) d.isaret('R', dIsaret);

  // figüran 9 (Hikmet Bey'in arkasından geçer)
  if (f.p) { const fO = {}; if (f.R) fO.R = f.R; golge(K, f.p.x, FL, f.p.s); oyna(K, t, null, YK(9), f.p, fO); yakaKarti(K, YK(9), f.p, 9); }

  // Hikmet Bey
  const hO = { R: [deste, 1, 'A'] };
  if (t < tm.h3) {
    hO.L = [hE.el, hE.w, 'A'];
    hp.head.look = hE.w > 0.3 ? bakF(H.eklem(HK, hp, 'head'), hE.el) : [-0.3, 0.2];
  } else if (id === 'ars3') {
    hp.expr = t < tm.biriniz ? IF.rahat : IF.dikkat; H.onayla(hp, t, tm.h3s - 0.45, 1, 0.45);
    hp.head.look = f.p ? bakF(H.eklem(HK, hp, 'head'), H.eklem(YK(9), f.p, 'head')) : [-0.4, 0.05];
    Object.assign(hp, POZ.belde);
  } else if (id === 'hik') {
    hp.expr = IF.dikkat; hp.head.look = KAMERA;
    const g = pIn(t, tm.konusmak - 0.1, tm.h4s + 0.1, 0.3, 0.3);   // parmak sallar (dolap tarafındaki eliyle)
    if (g > 0.001) hp.armL = { sh: lerp(POZ.dur.armL.sh, POZ.ikaz.armR.sh, g), el: lerp(POZ.dur.armL.el, POZ.ikaz.armR.el, g) + 9 * g * Math.sin(TAU * 2.2 * (t - tm.konusmak)) * W(t, tm.isaret - 0.2, 0.2) * (1 - W(t, tm.kart4, 0.2)) };
    H.onayla(hp, t, tm.h4s - 0.4, 1, 0.4);
  } else if (defVar) {
    hp.expr = IF.rahat;
    hp.head.look = bakF(H.eklem(HK, hp, 'head'), H.eklem(DF, dp, 'head'));
    if (id === 'iki') {
      const g = pIn(t, tm.h5 + 0.1, tm.baktiktan - 0.1, 0.3, 0.3);    // avuç Defne Hanım'a açık
      if (g > 0.001) hO.L = [[hp.x - 160, 952], g, 'B'];
      const g2 = pIn(t, tm.baktiktan, tm.h5s + 0.2, 0.3, 0.3);         // parmak sallar
      if (g2 > 0.001) hp.armL = { sh: lerp(POZ.dur.armL.sh, POZ.ikaz.armR.sh, g2), el: lerp(POZ.dur.armL.el, POZ.ikaz.armR.el, g2) + 8 * g2 * Math.sin(TAU * 2.2 * (t - tm.baktiktan)) * (1 - W(t, tm.konusamaz, 0.3)) };
    }
  }
  golge(K, hp.x, FL, hp.s);
  const h = oyna(K, t, tl, HK, hp, hO);
  if (id === 'hik' && t > tm.konusmak + 0.1 && t < tm.h4s) h.parmak('L', 1, { yon: -Math.PI / 2, boy: 1.1 });
  if (id === 'iki' && t > tm.baktiktan + 0.25 && t < tm.h5s + 0.05) h.parmak('L', 1, { yon: -Math.PI / 2, boy: 1.1 });
  desteCiz(K, h.handR, hE.kalan); h.tut('R');   // deste hep elinde: kartların çoğu henüz konmadı (h2 ve h3 gösterimdir)
  if (hE.tutulan) { kartCiz(K, hE.tutulan, -0.1); h.tut('L'); }
  kapiOnu(K);
}
// Açılış: Necmi Bey 8 numaralı çekmecenin kulpuna uzanmış; Hikmet Bey avucunu kaldırıp durdurur. Necmi Bey elini çeker, kapıdan çıkar.
function acilis(K, t, S) {
  const { tm, tl } = S, k8 = kol(8);
  dolapCiz(K);
  // Necmi Bey
  if (t >= tm.nGit) {
    const p = H.yuru(NC, t, { t0: tm.nGit, x0: X.nec0, x1: 1470, hiz: 430, poz: { expr: IF.uzgun } });
    golge(K, p.x, FL, p.s); oyna(K, t, null, NC, p, {});
  } else {
    const uz = ease.state(seg(t, -0.34, 0.5)), cekil = W(t, 0.46, 0.3);
    const p = H.kisi(NC, { x: X.nec0, s: SC[NC], view: 'side', facing: -1, ...POZ.dur, lean: 3 * uz * (1 - cekil) - 3 * cekil,
      expr: t < 0.3 ? IF.sinsi : mixE(IF.aydi, IF.uzgun, W(t, 1.1, 0.4)), head: { tilt: 0, look: [0.8, t < 0.35 ? 0.3 : -0.25] } });
    golge(K, p.x, FL, p.s);
    oyna(K, t, null, NC, p, { R: [kar([k8[0] + 30, k8[1] - 2], [X.nec0 - 58, 1236], cekil), uz, 'oto'] });
  }
  // Hikmet Bey (dolabın solunda): "dur" avucu, "dokunmak yok"ta el iki kez sallanır; h1 "Çekmeceler de"de dolabı gösterir
  const hp = on(HK, X.hik0, { expr: mixE(IF.kizgin, IF.dikkat, W(t, 0.9, 0.5)), head: { tilt: 3, look: t < tm.h1 - 0.1 ? [0.75, 0.12] : t < tm.h1 + 0.55 ? [0.55, 0.4] : KAMERA } });
  const kalk = ease.state(seg(t, -0.26, 0.36)), gos = W(t, tm.h1 - 0.15, 0.3);
  const avuc = [X.hik0 + 176 + 12 * Math.sin(TAU * 2.4 * (t - tm.dokunmak)) * pIn(t, tm.dokunmak - 0.1, tm.h0s - 0.05, 0.2), 925];
  const hedef = kar(avuc, [X.hik0 + 150 + 30 * ease.state(seg(t, tm.h1, 0.6)), 950], gos);
  golge(K, hp.x, FL, hp.s);
  const h = oyna(K, t, tl, HK, hp, { R: [kar(H.elYeri(HK, hp, 'R', 'asagi'), hedef, kalk), 1, 'B'], L: [[X.hik0 - 40, 1196], 1, 'A'] });
  desteCiz(K, h.handL, 12); h.tut('L');   // kartlar henüz elinde: oyun başlamadı
  if (kalk > 0.6) h.parmak('R', 5, { yon: -Math.PI / 2 + 0.12 + 0.9 * gos, ac: 0.55 });
  kapiOnu(K);
}

// ═══════════════════════════ Koridor sahnesi ═══════════════════════════
function koridor(K, t, S, id) {
  const { tm, tl } = S;
  koridorArka(K, t);
  const u10 = t - S.cd0, genis = id === 'kor1';
  const sD = SC[DF] * KK, sN = SC[NC] * KK;
  // Necmi Bey (4): kor1'de soldan (arşiv kapısından) yürüyerek gelir
  const gel = { t0: tm.p.kor1 - 0.2, x0: 150, x1: XN_G, hiz: 340, s: sN, poz: { expr: IF.uzgun } }, gelSon = gel.t0 + (XN_G - 150) / 340;
  let np = id === 'kor1' && t < gelSon ? H.yuru(NC, t, gel) : H.kisi(NC, { x: genis ? XN_G : XN_K, s: sN, ...POZ.dur, expr: IF.tebessum, head: { tilt: 0, look: [0, 0.02] } });
  const nHead = [np.x, FL - 2.18 * sN], XD = genis ? XD_G : XD_K, dHead = [XD, FL - 2.2 * sD];
  // tribün ve takım (arkadan öne)
  if (genis) for (const b of [1, 0]) {
    if (b) basamak(K, b);
    SIRA.forEach(([no, x, bs], i) => {
      if (bs !== b) return;
      const key = YK(no), y = FL - RIS * bs, p = H.kisi(key, { x, y, s: SC[key] * KK, ...POZ.dur, expr: i % 2 ? IF.merak : IF.notr, head: { tilt: 0, look: [0, 0.02] } });
      const hd = [x, y - 2.3 * p.s];
      p.head.look = bakF(hd, nHead, 520, 520);
      if (id === 'kor1' && i % 3 === 1) H.onayla(p, t, tm.birden + 0.07 * i, 1, 0.4);
      if (id === 'c1') { p.expr = i % 3 === 0 ? IF.dikkat : IF.merak; if (i % 2 === 0) H.onayla(p, t, tm.c1s - 0.5 + 0.05 * i, 1, 0.4); p.head.tilt = 3 * Math.sin(t * 1.3 + i * 1.9); }
      if (bs === 0) golge(K, x, FL, p.s);
      oyna(K, t, null, key, p, {}); yakaKarti(K, key, p, no);
    });
  }
  // Defne Hanım (kaptan; en solda)
  const dp = H.kisi(DF, { x: XD, s: sD, ...POZ.dur, expr: IF.rahat, head: { tilt: 0, look: [0, 0.02] } }), dO = {}, nO = {};
  if (genis) { dp.head.look = bakF(dHead, nHead, 300); dp.expr = id === 'kor1' ? IF.tebessum : IF.merak; }
  if (id === 'd2') {
    dp.expr = IF.emin; dp.head.look = t < tm.hepiniz ? [0.6, 0.05] : KAMERA;
    const g = pIn(t, tm.d2 + 0.05, tm.d2s + 0.2, 0.3, 0.3);
    if (g > 0.001) dO.R = [[XD_K + 112, FL - 1.42 * sD], g, 'B'];   // takımı gösterir (sağa, omuz altında)
    Object.assign(dp, POZ.belde);
  }
  if (id === 'sayac') {
    Object.assign(dp, POZ.dusun); dp.expr = u10 < 5 ? IF.dusun : IF.dusun2;
    dp.head.look = [0.25 + 0.3 * Math.sin(TAU * u10 / 5.1 + 2.2), 0.08 + 0.1 * Math.sin(TAU * u10 / 2.9)];
    dp.head.tilt = 5 * Math.sin(TAU * u10 / 4.2); dp.lean = 3.6 * Math.sin(TAU * u10 / 3.3 + 0.6);   // ağırlığını bir ayaktan öbürüne verir
  }
  if (id === 'buldum') { dp.expr = IF.gulus; dp.y -= H.buldumHop(t, tm.buldum, 30); }
  if (id !== 'q' && id !== 'c1') { golge(K, XD, FL, sD); oyna(K, t, tl, DF, dp, dO); }

  // Necmi Bey
  if (id === 'kor1' && np.yuruyor === undefined) { np.expr = IF.merak; np.head.look = [-0.5, 0.05]; }
  if (id === 'c1') {   // takıma (sağa, kadraj dışı) döner, eliyle gösterir; sonunda Defne Hanım'a bakar
    np.expr = IF.emin; np.head.look = t < tm.c1s - 0.3 ? [0.7, -0.05] : [-0.6, 0.02]; np.head.tilt = 4; H.onayla(np, t, tm.c1s - 0.75, 1, 0.4);
    const g = pIn(t, tm.c1 + 0.1, tm.c1s + 0.2, 0.3, 0.3);
    if (g > 0.001) nO.R = [[XN_K + 122, FL - 1.5 * sN + 8 * Math.sin(TAU * 1.6 * (t - tm.c1))], g, 'B'];
  }
  if (id === 'd2') {   // tat (yalnız görüntü): "hepiniz"de kameraya döner, gözlerini kısar, eli belinde
    const sp = W(t, tm.hepiniz + 0.15, 0.3);
    np.expr = sp > 0.5 ? SUPHE : IF.tebessum; np.head.look = sp > 0.5 ? KAMERA : bakF(nHead, dHead, 300);
    if (sp > 0.001) { np.armL = { sh: lerp(POZ.dur.armL.sh, POZ.belde.armL.sh, sp), el: lerp(POZ.dur.armL.el, POZ.belde.armL.el, sp) }; np.head.tilt = 11 * sp; }
  }
  if (id === 'q') {    // "Altışar hakla hepimiz kartımızı nasıl buluruz?": iki eli açık, önce Defne Hanım'a, sonra kameraya
    const g = pIn(t, tm.q1 - 0.05, S.cd0 + 0.2, 0.3, 0.3), kamU = W(t, tm.nasil - 0.15, 0.3);
    np.expr = mixE(IF.merak, IF.kas, kamU); np.head.look = kar([-0.7, 0], KAMERA, kamU); np.head.tilt = -5 * (1 - kamU) + 4 * kamU;
    if (g > 0.001) { const b = 7 * Math.sin(TAU * 1.5 * (t - tm.q1)); nO.R = [[XN_K + 118, FL - 1.52 * sN + b], g, 'B']; nO.L = [[XN_K - 118, FL - 1.52 * sN - b], g, 'B']; }
  }
  if (id === 'sayac' || id === 'buldum') {   // kararsızlık: Defne Hanım'a bakar, çenesini kaşır, omuz silker, tribüne bakar, yine düşünür
    const dus = pIn(u10, 1.2, 3.6, 0.4) + pIn(u10, 6.6, 9.4, 0.4);
    np.armR = { sh: lerp(POZ.dur.armR.sh, POZ.dusun.armR.sh, dus), el: lerp(POZ.dur.armR.el, POZ.dusun.armR.el, dus) + 7 * dus * Math.sin(TAU * 2.6 * u10) };   // çenesini kaşır
    np.lean = 3 * Math.sin(TAU * u10 / 2.7);
    np.expr = u10 < 3.8 ? IF.dusun : u10 < 5.6 ? IF.kas : IF.dusun2;
    np.head.look = id === 'buldum' ? [-0.7, 0] : iz([[S.cd0, KAMERA], [S.cd0 + 0.3, [-0.7, 0], 0.35], [S.cd0 + 1.4, [0.2, 0.3], 0.4], [S.cd0 + 3.8, [-0.6, 0.05], 0.35], [S.cd0 + 5.2, [0.7, -0.15], 0.4], [S.cd0 + 6.8, [0.1, 0.35], 0.4], [S.cd0 + 8.6, [-0.65, 0], 0.4]], t);
    np.head.tilt = iz([[S.cd0, 4], [S.cd0 + 1.4, -5, 0.4], [S.cd0 + 3.8, 3, 0.4], [S.cd0 + 5.2, -3, 0.4], [S.cd0 + 6.8, 6, 0.4], [S.cd0 + 8.6, -2, 0.4]], t);
    if (id === 'sayac') { H.omuzSilk(np, t, S.cd0 + 4.2, 0.6); const a = pIn(u10, 4.1, 5.2, 0.3); if (a > 0.001) nO.L = [[XN_K - 112, FL - 1.4 * sN], a, 'B']; }
  }
  golge(K, np.x, np.y || FL, sN);
  oyna(K, t, tl, NC, np, nO);
  if (np.view !== 'side') yakaKarti(K, NC, np, 4);
}

// ═══════════════════════════ Ekran katmanı ═══════════════════════════
function kart(K, s, t, a) {
  const c = K.ctx, u = 0.8 + 0.2 * spring(t - a, 320, 30); let b = 54; c.font = `800 ${b}px Rubik`; const w0 = c.measureText(s).width; if (w0 > 760) b = Math.max(44, Math.floor(b * 760 / w0));
  c.save(); c.translate(505, 335); c.scale(u, u); c.font = `800 ${b}px Rubik`; const w = c.measureText(s).width + 60;
  c.beginPath(); c.roundRect(-w / 2, -48, w, 96, 48); c.fillStyle = C.koyu; c.fill(); K.text(s, 0, b * 0.35, b, C.krem, 800); c.restore();
}
const BOLUK = { h2: [0, 6], h3: [0, 5, 10], h4: [0, 4, 6, 9], d1: [0, 6, 10], h5: [0, 4], d2: [0, 4] };   // altyazı parçaları: kelimenin anında değişir
function parca(q, t) {
  const BOL = BOLUK[q.line.id]; if (!BOL) return { ...q, text: q.line.text, age: t - (q.line.t0 - 0.04), left: 9 };
  const w = q.line.words, kel = q.line.text.split(' '); let k = 0; while (k + 1 < BOL.length && t >= w[BOL[k + 1]].t0 - 0.04) k++;
  const a = k ? w[BOL[k]].t0 - 0.04 : q.line.t0 - 0.04, b = BOL[k + 1] ? w[BOL[k + 1]].t0 - 0.04 : 1e9; return { ...q, text: kel.slice(BOL[k], BOL[k + 1]).join(' '), age: t - a, left: Math.min(q.left + 9 * (BOL[k + 1] ? 0 : 0), b - t, BOL[k + 1] ? 9 : q.left) };
}
function altyazi(K, S, t) {
  let q = captionAt(S.tl, t); if (!q || (t >= S.cd0 && t < S.buldum - 0.05)) return; q = parca(q, t);
  const c = K.ctx; let fs = 62, L = wrap(c, q.text, fs, 800, 800); while (L.length > 2 && fs > 48) { fs -= 2; L = wrap(c, q.text, fs, 800, 800); }
  const u = 0.9 + 0.1 * spring(q.age, 320, 30), lh = fs * 1.19;
  c.save(); c.translate(505, 1408 - (L.length - 1) * lh); c.scale(u, u); c.globalAlpha = clamp01(q.left / 0.1); c.font = `800 ${fs}px Rubik`; c.textAlign = 'center'; c.lineJoin = 'round';
  L.forEach((r, i) => { c.lineWidth = 20; c.strokeStyle = C.koyu; c.strokeText(r, 0, i * lh); c.fillStyle = RENK[q.line.who]; c.fillText(r, 0, i * lh); }); c.restore();
}
function sayac(K, t, S) {
  if (t < S.cd0 || t > S.cd) return; const c = K.ctx, dur = S.cd - S.cd0, left = S.cd - t, u = spring(t - S.cd0, 320, 30) * (1 - ease.exit(seg(t, S.cd - 0.25, 0.25))), son = left < 3, r = 44;
  c.save(); c.translate(505, 438); c.scale(u, u); const b = 1 + 0.1 * (1 - ease.enter(clamp01((1 - (left % 1)) / 0.35)));
  c.lineCap = 'butt'; K.circ(-222, 0, r + 6, C.koyu, 0); c.beginPath(); c.arc(-222, 0, r - 5, -Math.PI / 2, -Math.PI / 2 + TAU * left / dur); c.lineWidth = 11; c.strokeStyle = son ? C.sicak : C.kart; c.stroke(); K.text(String(Math.ceil(left)), -222, 18 * b, 50 * b, C.krem, 900);
  c.font = '900 58px Rubik'; c.lineJoin = 'round'; c.lineWidth = 18; c.strokeStyle = C.koyu; c.strokeText('SEN DE DÜŞÜN', -148, 21); K.text('SEN DE DÜŞÜN', -148, 21, 58, C.kart, 900, 'left'); c.restore();
}
function kapanis(K, t, u, S) {   // takip kartı: aynı koridor; Defne Hanım ve Necmi Bey kameraya döner, Necmi Bey el sallar
  const c = K.ctx, sD = SC[DF] * KK, sN = SC[NC] * KK; c.save(); kamC(c, 1.3 + 0.01 * u, 175, 1085); koridorArka(K, t);
  const e = ease.enter(seg(u, 0.2, 0.5)), dp = H.kisi(DF, { x: XD_K, s: sD, ...POZ.dur, expr: IF.gulus, head: { tilt: 3 * Math.sin(u * 1.7), look: [0.2, 0] } }), np = H.kisi(NC, { x: XN_K, s: sN, ...POZ.dur, expr: IF.gulus, head: { tilt: 4 * Math.sin(u * 2.2), look: [-0.2, 0] } });
  golge(K, XD_K, FL, sD); golge(K, XN_K, FL, sN); oyna(K, t, null, DF, dp, {});
  oyna(K, t, null, NC, np, { R: [kar(H.elYeri(NC, np, 'R', 'asagi'), [XN_K + 120 + 12 * Math.sin(u * 8), FL - 2.2 * sN], e), 1, 'B'] }); yakaKarti(K, NC, np, 4); c.restore();
  const a = 0.85 + 0.15 * spring(u + 0.12, 120, 24); c.save(); c.translate(505, 520); c.scale(a, a); c.beginPath(); c.roundRect(-385, -205, 770, 400, 40); c.fillStyle = C.koyu; c.fill(); K.text(K.up('Bilmece Mesaisi'), 0, -128, 44, C.kart, 900); K.text('Her gün', 0, -34, 88, C.krem, 900); K.text('yeni bilmece', 0, 56, 88, C.krem, 900); c.beginPath(); c.roundRect(-150, 92, 300, 78, 39); c.fillStyle = C.cek; c.fill(); K.text('Takip et', 0, 148, 50, C.krem, 800); c.restore();
}
const ARSIV = new Set(['ac', 'ars2', 'ars3', 'hik', 'def', 'iki']);
export function draw(K, t, ep, tl, S) {
  const c = K.ctx; if (t >= S.son) return kapanis(K, t, t - S.son, S);
  const [id, t0, k] = planOf(t, S); c.save(); kamC(c, ...KAM[k](t - t0)); if (ARSIV.has(id)) arsiv(K, t, S, id); else koridor(K, t, S, id); c.restore();
  if (t >= S.cd0) { if (t < S.cd) kart(K, ep.sorular[0], t, S.cd0); } else kart(K, ep.card[0], t, -1);
  altyazi(K, S, t); sayac(K, t, S);
}
