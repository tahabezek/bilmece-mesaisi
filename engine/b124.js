// Bölüm 124 · BAYRAM KAPISI (v4 "hikâye" dili, cevapsız tasarım; storyboard: hikayeler/bolum_124_v5.md).
// (6 Ara) Çocuklar seslendirilmez: bütün sözler Hikmet Bey'in (Elif merdiveni gösterir, Emir kâğıdı uzatır, Hikmet Bey okur).
// Logline: Bayram sabahı Hikmet Bey'in kapısına bir kardeş grubundan yalnız ikisi çıkar; öbürleri merdivende bekler.
// "Kaç kardeşsiniz, kaç şeker vereyim?" sorusuna Elif ile Emir birer bilmeceyle cevap verir.
// GÖSTERME: merdivendeki kardeşler hiçbir karede yok (ne gölge, ne ayak, ne ses). Merdiven boşluğu yalnız yarım duvar ve
// tırabzanla, aşağısı kadraj dışında. Kapı önünde ayakkabı dizisi yok (tek paspas). Kâsedeki şekerler üst üste yığılı,
// sayılabilir dizi yok. Hikmet Bey'in parmak hesabı yok.
// Yan karakterler (Elif, Emir) cast.js'e dokunulmadan bu dosyada türetilir. Her kare t'nin saf fonksiyonudur; Math.random
// yok (şeker yığını tohumlu üreteçle); anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Çocuklar (kadroya eklenmez) ═══════════════════════════
// Karakter kartı (dondurulmuş):
//  Elif · 10 yaşında. Baş = 1 U, boy ≈ 2,5 U. Uzun koyu kahve saç (#3A2418), ten #E9B993, iri gözler.
//    Bayramlık: vişne kırmızısı elbise #C4473A (gölge #A3382E), beyaz yuvarlak yaka, beyaz külotlu çorap #F2EDE2, kırmızı rugan
//    ayakkabı #8E2A2E. Elinde küçük hardal bayram keseciği.
//  Emir · 8 yaşında. Baş = 1 U, boy ≈ 2,35 U. Yana taranmış kestane saç (#5A3424), ten #DDA57C, iri gözler.
//    Bayramlık: petrol yeşili ceket #2F6F6A (gölge #255955), kırmızı papyon, koyu gri pantolon #3E4247, siyah ayakkabı.
//  Çizgi kalınlığı kadronunki (0,05). Siluet: Elif uzun saç + etek; Emir kısa, papyon.
const EL = 'b124_elif', EM = 'b124_emir', HK = 'hikmet';
if (!H.CARDS[EL]) {
  const d = H.CARDS.defne;
  H.CARDS[EL] = {
    ...d, key: EL, name: 'Elif', role: 'kardeş (yan karakter)', seed: 1241,
    head: { w: 0.92, h: 1.0, ear: 0.11 }, neck: 0.03,
    torso: { ...d.torso, len: 0.66, shoulder: 0.52, hip: 0.56, depth: 0.36, belly: 0.02, color: '#C4473A', shade: '#A3382E' },
    arm: { ...d.arm, upper: 0.32, lower: 0.3, w: 0.13, hand: 0.11, color: '#C4473A', shade: '#A3382E' },
    leg: { ...d.leg, upper: 0.33, lower: 0.31, w: 0.14, color: '#F2EDE2', shade: '#DAD3C4' },
    shoe: { ...d.shoe, color: '#8E2A2E', len: 0.25, h: 0.1 },
    skin: '#E9B993', skinShade: '#CF9E78', hair: '#3A2418',
    eyes: { gap: 0.36, w: 0.24, h: 0.3, y: 0.08 },
    features: ['skirt', 'hairLong'],
  };
  H.CARDS[EM] = {
    ...d, key: EM, name: 'Emir', role: 'kardeş (yan karakter)', seed: 1243,
    head: { w: 0.96, h: 1.0, ear: 0.13 }, neck: 0.03,
    torso: { ...d.torso, len: 0.6, shoulder: 0.5, hip: 0.5, depth: 0.36, belly: 0.04, color: '#2F6F6A', shade: '#255955' },
    arm: { ...d.arm, upper: 0.29, lower: 0.27, w: 0.14, hand: 0.11, color: '#2F6F6A', shade: '#255955' },
    leg: { ...d.leg, upper: 0.3, lower: 0.28, w: 0.16, color: '#3E4247', shade: '#30343A' },
    shoe: { ...d.shoe, color: '#1F1A17', len: 0.25, h: 0.1 },
    skin: '#DDA57C', skinShade: '#C48C64', hair: '#5A3424',
    eyes: { gap: 0.36, w: 0.25, h: 0.31, y: 0.08 },
    features: ['jacket', 'hairSlick'],
  };
}
const SC = { [HK]: 250, [EL]: 215, [EM]: 196 };
// Elif'in beyaz yuvarlak yakası (önden ve yandan)
function yaka(K, p) {
  const n = H.eklem(EL, p, 'neck'), s = p.s;
  if (p.view === 'side') { K.ell(n[0] + 0.06 * s * (p.facing || 1), n[1] + 0.09 * s, 0.11 * s, 0.06 * s, '#F7F3EA', LW * 0.55, 0.2 * (p.facing || 1)); return; }
  for (const sx of [-1, 1]) K.ell(n[0] + sx * 0.08 * s, n[1] + 0.09 * s, 0.1 * s, 0.06 * s, '#F7F3EA', LW * 0.55, sx * 0.25);
}

const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.92, pupil: 1, curve: 0.42, open: 0, w: 1.0 },
  sevgi: { brow: 0.05, browTilt: -0.1, eye: 0.7, pupil: 1, curve: 0.5, open: 0, w: 1.0 },
  sinsi: { brow: 0.02, browTilt: 0.12, eye: 0.88, pupil: 1, curve: 0.34, open: 0, w: 0.95 },   // "bunlar beni sınıyor"
  kikir: { brow: 0.06, browTilt: -0.12, eye: 0.62, pupil: 1, curve: 0.62, open: 0, w: 1.08 },  // kıkırdama (ağız kapalı)
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
};

// ═══════════════════════════ Nesneler ═══════════════════════════
// Ayaklı cam şekerlik: (x, y) = ayağın alt ortası. Şekerler kubbe biçiminde, üst üste yığılı (tohumlu, dizi değil).
const SEKER = (() => {
  const r = H.mulberry32(12401), out = [], renk = ['#D9603F', '#E3B34A', '#2F7F7A', '#F2EDE2', '#C4473A', '#7FA65A', '#E58FA0'];
  for (let i = 0; i < 46; i++) {
    const a = r() * Math.PI, rr = Math.sqrt(r());
    out.push([Math.cos(a) * 92 * rr, -Math.sin(a) * 46 * rr - 4, r() * TAU, renk[Math.floor(r() * renk.length)], 0.8 + 0.35 * r()]);
  }
  return out.sort((p, q) => q[1] - p[1]);
})();
function sekerCiz(K, x, y, a, c, k) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(k, k);
  K.poly([[-17, 0], [-27, -9], [-27, 9]], c, 2.5); K.poly([[17, 0], [27, -9], [27, 9]], c, 2.5);
  K.ell(0, 0, 18, 12, c, 3); K.line(-6, -8, -6, 8, 2, 'rgba(255,255,255,0.55)');
  ctx.restore();
}
function sekerlik(K, [x, y], k = 1, kapak = 0) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  K.ell(0, -4, 46, 10, 'rgba(225,238,236,0.95)', LW * 0.6);         // taban
  K.rect(-12, -46, 24, 42, 'rgba(225,238,236,0.95)', LW * 0.5, 6);  // ayak
  // şeker yığını (kâsenin ağzından taşan kubbe)
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, -96, 104, 66, 0, Math.PI, 0); ctx.lineTo(104, -40); ctx.lineTo(-104, -40); ctx.closePath(); ctx.clip();
  for (const [sx, sy, a, c, kk] of SEKER) sekerCiz(K, sx, -96 + sy * 1.2, a, c, kk);
  ctx.restore();
  // kâse gövdesi (cam, dilimli)
  ctx.beginPath(); ctx.moveTo(-112, -100); ctx.quadraticCurveTo(-104, -40, -20, -44); ctx.lineTo(20, -44); ctx.quadraticCurveTo(104, -40, 112, -100); ctx.closePath();
  ctx.fillStyle = 'rgba(214,234,230,0.9)'; ctx.fill(); ctx.lineWidth = LW * 0.7; ctx.strokeStyle = INK; ctx.stroke();
  for (const sx of [-70, -24, 24, 70]) K.line(sx, -96, sx * 0.5, -48, 3, 'rgba(255,255,255,0.8)');
  K.ell(0, -100, 112, 12, 'rgba(236,246,244,0.9)', LW * 0.55);
  ctx.restore();
}
// Elif'in bayram keseciği: sap noktası h (elin içi)
function kese(K, [x, y], k = 1) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.moveTo(-10, 2); ctx.quadraticCurveTo(-2, 22, -26, 34); ctx.moveTo(10, 2); ctx.quadraticCurveTo(2, 22, 26, 34); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-26, 34); ctx.quadraticCurveTo(-44, 70, -30, 96); ctx.quadraticCurveTo(0, 108, 30, 96); ctx.quadraticCurveTo(44, 70, 26, 34); ctx.closePath();
  K.fs('#E3B34A', LW * 0.6);
  K.line(-28, 40, 28, 40, 5, '#C4473A');
  for (const [px, py] of [[-12, 66], [12, 74], [0, 88]]) K.circ(px, py, 5, '#C4473A', 0);
  ctx.restore();
}

// ═══════════════════════════ Mekân: apartman sahanlığı ═══════════════════════════
const SAH = 'b124_sahanlik';
const KAPI = { x0: 690, x1: 1010, ust: 720 };
const PEN = { x: 230, y: 520, w: 260, h: 340 };
const MERD = 110;   // sahanlığın bittiği yer: solunda merdiven boşluğu (aşağısı kadraj dışında)
function koridor(K) {   // Hikmet Bey'in evinin içi (kapı açıklığından): sıcak duvar, halı yolluk, tavan ışığı; baş arkasında nesne yok
  const { x0, x1, ust } = KAPI, { ctx } = K;
  K.rect(x0, ust, x1 - x0, 1500 - ust, '#E9D3A6', 0, 0);
  K.rect(x0, 1330, x1 - x0, 170, '#B88A58', 0, 0);
  K.poly([[x0 + 60, 1500], [x1 - 60, 1500], [x1 - 110, 1330], [x0 + 110, 1330]], '#B5482A', 3);
  for (let i = 0; i < 4; i++) K.line(x0 + 104 + i * 10, 1352 + i * 40, x1 - 104 - i * 10, 1352 + i * 40, 3, '#E3B34A');
  K.line(x0, 1330, x1, 1330, 4);
  // koridorun sonunda kapı (uzakta, yarı açık), başın çok altında
  K.rect(x0 + 40, 1040, 90, 290, '#C9A06A', LW * 0.5, 2);
  ctx.save(); ctx.globalAlpha = 0.28; K.poly([[x0 + 20, ust], [x1 - 20, ust], [x1 - 70, 1330], [x0 + 70, 1330]], '#FFF6DC', 0); ctx.restore();
  // içe açılmış kapı kanadı (sağda)
  K.poly([[x1 - 70, ust + 20], [x1, ust], [x1, 1500], [x1 - 70, 1470]], '#8A5A36', LW * 0.7);
  K.circ(x1 - 56, 1110, 9, PAL.mustard, 3);
}
function merdiven(K) {   // merdiven boşluğu: yarım duvar ve ahşap tırabzan aşağı iner; basamaklar duvarın arkasında
  const { ctx } = K;
  // boşluk (aşağı kat, gölgede)
  K.rect(-900, 1090, 900 + MERD, 900, '#B9AE96', 0, 0);
  // inen yarım duvar (eğik), üstünde tırabzan
  ctx.beginPath(); ctx.moveTo(MERD, 1180); ctx.lineTo(-900, 1180 + 0.62 * (900 + MERD)); ctx.lineTo(-900, 2400); ctx.lineTo(MERD, 2400); ctx.closePath();
  ctx.fillStyle = '#A9BFA8'; ctx.fill(); ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.stroke();
  K.line(MERD + 4, 1170, -900, 1170 + 0.62 * (900 + MERD), 22, INK); K.line(MERD + 4, 1170, -900, 1170 + 0.62 * (900 + MERD), 14, '#8A5A36');
  K.rect(MERD - 14, 1150, 34, 350, '#8A5A36', LW * 0.7, 4);   // tırabzan babası
  K.circ(MERD + 3, 1144, 16, '#8A5A36', LW * 0.6);
}
function sahanlikPenceresi(K, t) {
  const { x, y, w, h } = PEN, I = { ...M.ISIK.sabah, trim: '#F3EDE0', gok: '#D8E7E2' };
  M.pencere(K, x, y, w, h, { isik: I, t, gunes: 0.3, manzara: (K2, px, py, pw, ph) => {
    const base = py + ph * 0.82;   // karşı apartmanlar (yazısız) + bayrak direği yok
    for (const [fx, fw, fh, c] of [[0, 0.34, 0.42, '#D9B48A'], [0.36, 0.3, 0.56, '#C9D3C4'], [0.68, 0.34, 0.36, '#E3C9A0']]) {
      K2.rect(px + pw * fx, base - ph * fh, pw * fw, ph * fh + 40, c, 3, 0);
      for (let yy = base - ph * fh + 16; yy < base - 20; yy += 46) K2.rect(px + pw * fx + 14, yy, pw * fw - 28, 22, '#EEF2EE', 2, 2);
    }
    for (let i = 0; i < 2; i++) M.bulut(K2, px + ((i * 160 + t * 16) % (pw + 160)) - 80, py + 60 + i * 50, 0.55, '#FBF6EC');   // bulut döngüsü
  }, marti: true });
  K.rect(x - 26, y + h + 12, w + 52, 20, '#F3EDE0', LW * 0.6, 4);
}
function paspas(K) { K.poly([[KAPI.x0 + 20, 1500], [KAPI.x1 - 20, 1500], [KAPI.x1 + 10, 1556], [KAPI.x0 - 10, 1556]], '#A0573A', LW * 0.6); K.poly([[KAPI.x0 + 50, 1510], [KAPI.x1 - 50, 1510], [KAPI.x1 - 30, 1546], [KAPI.x0 + 30, 1546]], '#B86A48', 2.5); }
M.mekanEkle(SAH, {
  gen: [-900, 2000], dongu: ['pencerede bulut ve kuş', 'sahanlığa düşen güneş'],
  arka(K, t) {
    const { ctx } = K;
    K.rect(-900, -600, 2900, 2100, '#EFE6D0', 0, 0);                         // üst duvar
    K.rect(-900, 1100, 2900, 400, '#A9BFA8', 0, 0); K.line(-900, 1100, 2000, 1100, 6, '#7E9A84');   // yağlı boya alt duvar
    K.rect(-900, 1500, 2900, 900, '#D8CDB6', 0, 0); K.line(-900, 1500, 2000, 1500, LW);               // mozaik sahanlık
    for (let x = -900; x < 2000; x += 110) K.line(x, 1500, x - 80, 2400, 2.5, '#C4B8A0');
    for (const yy of [1580, 1690, 1830]) K.line(-900, yy, 2000, yy, 2.5, '#C4B8A0');
    sahanlikPenceresi(K, t);
    // pencereden sahanlığa düşen güneş (yavaş kayan düz ışık; döngü)
    const kay = 30 * Math.sin(TAU * t / 14);
    ctx.save(); ctx.globalAlpha = 0.22; K.poly([[PEN.x + 40 + kay, 1500], [PEN.x + PEN.w + 40 + kay, 1500], [PEN.x + PEN.w + 200 + kay, 1640], [PEN.x + 140 + kay, 1640]], '#FFF2C8', 0); ctx.restore();
    merdiven(K);
    // kapı kasası + iç
    K.rect(KAPI.x0 - 26, KAPI.ust - 26, KAPI.x1 - KAPI.x0 + 52, 1500 - KAPI.ust + 26, '#F3EDE0', LW);
    koridor(K);
    K.rect(KAPI.x0, KAPI.ust, KAPI.x1 - KAPI.x0, 1500 - KAPI.ust, null, LW * 0.8, 0);
    // zil ve boş isimlik (yazısız)
    K.rect(KAPI.x1 + 50, 1040, 40, 56, '#F3EDE0', LW * 0.5, 6); K.circ(KAPI.x1 + 70, 1068, 10, '#C9A64A', 3);
    paspas(K);
  },
});

// ═══════════════════════════ Kadraj (iskeletten) ═══════════════════════════
function kadrajP(pozlar, z, cx, ka = 600) {   // pozlar: [[key, p]…]; en üst baş tepesi ekranda ka'da
  let top = 1e9;
  for (const [key, p] of pozlar) { const h = H.eklem(key, p, 'head'); top = Math.min(top, h[1] - 0.62 * p.s); }
  return [z, cx, Math.round(top + (960 - ka) / z)];
}
function kadrajF(pozlar, cx, ka, fy) {   // en üst baş tepesi ekranda ka'da, ayaklar (zemin 1500) ekranda fy'de
  let top = 1e9;
  for (const [key, p] of pozlar) { const h = H.eklem(key, p, 'head'); top = Math.min(top, h[1] - 0.62 * p.s); }
  const z = (fy - ka) / (1500 - top);
  return [+z.toFixed(3), cx, Math.round(top + (960 - ka) / z)];
}
const ayakta = (key, x, o = {}) => H.kisi(key, { x, y: 1500, s: SC[key], ...POZ.dur, head: { tilt: 0, look: [0, 0] }, ...o, ...(o.head ? { head: { tilt: 0, look: [0, 0], ...o.head } } : {}) });
const bak = (k, p, q) => { const h = H.eklem(k, p, 'head'); return [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / 420))]; };
const X = { hik: 840, emir: 500, elif: 220, emirOp: 545, emir2: 550 };   // (6 Ara) Elif 300 → 220, Emir 480 → 500: iki kişilik planda kenarda yarım kalmasın
// (6 Ara) Kâğıt: Emir cebinden katlanmış bir kâğıt çıkarır, Hikmet Bey'e uzatır; Hikmet Bey sol elinde tutup okur.
const CEP = [X.emir2 + 40, 1362], UZAT = [X.emir2 + 88, 1282], BULUS = [680, 1228], OKU = [785, 1115];

// ═══════════════════════════ build ═══════════════════════════
// (6 Ara) Çocuklar seslendirilmez (YAYIN_KURALLARI §4, 117 dersi). Bütün sözler Hikmet Bey'in: Elif sözsüz merdiveni gösterir
// ("Demek öbürleri aşağıda, merdivende bekliyor."), Emir kâğıdı uzatır ("Kâğıda mı yazdınız?…"), Hikmet Bey iki cümleyi
// kâğıttan okur ("Elif yazmış: …", "Emir de yazmış: …"). Çocukların ağzı hiç oynamaz; kıkırdar, bakar, başını sallar.
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, sayac: cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05, cevap: T('d3>') + 0.15,
    h1: T('h1'), kac1: T('h1:3'), seker: T('h1:6'), h1s: T('h1>'),
    hm: T('hm'), asagi: T('hm:2'), hms: T('hm>'),
    hb: T('hb'), hadi: T('hb:3'), hbs: T('hb>'),
    he: T('he'), heq: T('he:2'), hes: T('he>'),
    hr: T('hr'), hrq: T('hr:3'), hrs: T('hr>'),
    h3: T('h3'), durun: T('h3:3'), kacKiz: T('h3:5'), h3s: T('h3>'),
  };
  tm.merdKes = tm.h1s + 0.05; tm.hikKes = tm.hm - 0.1; tm.verKes = tm.hms + 0.1;
  tm.eOkuKes = tm.he - 0.25; tm.mOkuKes = tm.hr - 0.25; tm.ucluKes = tm.h3 - 0.25;
  tm.say2Kes = cd - 4.6;
  tm.opucuk = 0.0;   // kare 0: Emir Hikmet Bey'in elini öpüyor (yandan); 0,3'te alnına koyar, ~1,1'de bırakır
  tm.adim = tm.verKes + 0.05;          // Emir iki yan adımla Hikmet Bey'e yaklaşır (0,78 sn)
  tm.cep = tm.verKes + 0.6;            // eli cebine
  tm.cek = tm.verKes + 0.85;           // kâğıdı çıkarıp uzatmaya kaldırır
  tm.ver = tm.verKes + 1.12;           // elden ele (elVer): Hikmet Bey "Kâğıda" derken tutar
  tm.geri2 = tm.ver + 0.98;           // kâğıdı bırakınca iki yan adımla ablasının yanına döner
  tm.isaret = tm.h1s - 0.25;           // Elif merdiveni gösterir

  const pH = ayakta(HK, X.hik), pEl = ayakta(EL, X.elif), pEm = ayakta(EM, X.emir);
  const H3 = [[HK, pH], [EL, pEl], [EM, pEm]], C2 = [[EL, pEl], [EM, pEm]];
  const K0 = {
    kapi: kadrajF(H3, 532, 630, 1540),
    merd: kadrajF(C2, 330, 600, 1600),
    hik: kadrajF([[HK, pH]], 930, 600, 1880),
    ver: kadrajF([[EM, pEm], [HK, pH]], 752, 620, 1700),
    eOku: kadrajF(H3, 530, 640, 1600),
    mOku: kadrajF([[EM, pEm], [HK, pH]], 752, 640, 1720),
    uclu: kadrajF(H3, 532, 630, 1550),
    say1: kadrajF(C2, 330, 850, 1660),    // sayaç: yüzler kutuların altında (kutular kartın hemen altında)
    say2: kadrajF([[HK, pH]], 968, 840, 1960),
    buldum: kadrajF([[HK, pH]], 930, 600, 1880),
  };
  tm.K0 = K0;
  const film = H.sahneler([
    { id: 'kapi', t0: 0, cam: [[0, ...K0.kapi]], itme: [1.05, -8, 8] },
    { id: 'merd', t0: tm.merdKes, kisa: true, cam: [[0, ...K0.merd]], itme: [1.03, -6, 0] },
    { id: 'hik', t0: tm.hikKes, cam: [[0, ...K0.hik]], itme: [1.05, 0, 6] },
    { id: 'ver', t0: tm.verKes, cam: [[0, ...K0.ver]], itme: [1.0, 0, 10] },
    { id: 'eOku', t0: tm.eOkuKes, cam: [[0, ...K0.eOku]], itme: [1.03, -4, 0] },
    { id: 'mOku', t0: tm.mOkuKes, cam: [[0, ...K0.mOku]], itme: [1.0, 0, 10] },
    { id: 'uclu', t0: tm.ucluKes, cam: [[0, ...K0.uclu]], itme: [1.05, 0, 8] },
    { id: 'say1', t0: tm.sayac, cam: [[0, ...K0.say1]] },
    { id: 'say2', t0: tm.say2Kes, cam: [[0, ...K0.say2]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...K0.buldum]] },
    { id: 'cevap', t0: tm.cevap, cam: [[0, ...K0.uclu]], itme: [1.03, 0, 0] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef|sert kesme sayısı|zoom/.test(w)) console.error('sahne uyarısı: ' + w);
  return { tm, film, tlS: tl, tlA: { ...tl, lines: [] } };
}

// Kâğıdın durumu: kimin elinde, nerede (el hedefi), açık mı. Çizim tutan elin gerçek yerinde yapılır (el kâğıda değer).
function kagitAt(t, tm) {
  if (t < tm.cek - 0.12) return null;   // cepte
  if (t < tm.ver) return { kim: 'emir', hedef: kar(CEP, UZAT, ease.enter(seg(t, tm.cek - 0.12, 0.34))), acik: 0, verW: 1, alW: 0 };
  const v = H.elVer(t, tm.ver, UZAT, OKU, { bulus: BULUS });
  return { kim: t < v.tB ? 'emir' : 'hikmet', hedef: v.p, acik: ease.state(seg(t, v.tS - 0.05, 0.3)), verW: v.verW, alW: v.alW, ortak: v.ortak, v };
}

// ═══════════════════════════ draw ═══════════════════════════
const YA0 = 1240;
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.008,
  kamera(cam, t, B) {
    const { tm } = S, sc = B.sc;
    if (sc.itme) {   // sahne boyunca doğrusal itme
      const u = clamp01((t - sc.t0) / (sc.t1 - sc.t0));
      cam.zoom *= lerp(1, sc.itme[0], u); cam.cx += sc.itme[1] * u; cam.cy += sc.itme[2] * u;
    }
    if (sc.id === 'say1' || sc.id === 'say2') {   // sayaç: doğrusal itme (%9), yüzlere doğru
      const k = tm.K0[sc.id], u = clamp01((t - sc.t0) / (sc.t1 - sc.t0));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(k[0]), Math.log(k[0] * 1.09), u)), cx: k[1] + (sc.id === 'say2' ? 20 : 0) * u, cy: k[2] + 40 * u });
    }
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S;
    const ya = B.sc.id === 'ver' || B.sc.id === 'mOku' ? YA0 + 130 : YA0;   // (6 Ara) iki kişilik planda balon Emir'in yüzüne binmesin
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (ya - 185 - 960) / B.cam.zoom]; }
    let alt = 300;
    if (t < tm.proof) alt = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    if (t >= tm.sayac - 0.05 && t < tm.buldum - 0.05) sozKutulari(K, t, tm, alt + 26);
    sayac(K, t, tm.cd, { dur: ep.cdSure || 10 });
    if (t < tm.end && !(t >= tm.sayac + 0.05 && t < tm.buldum - 0.05)) H.altyazi(K, S.tlS, t, B.cam, kb, { y: ya, split: { he: 7, hr: 6, h3: 3, d4: 7 }, kuyruksuz: B.sc.id === 'merd' });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

// Sayaçta iki cümle yazılı kalır (kartın altında, yüzlerin üstünde; okunurken kıpırdamaz)
const SOZ = [
  ['Elif:', 'Benim kaç kız kardeşim varsa, o kadar da erkek kardeşim var.', '#C4473A'],
  ['Emir:', 'Benim erkek kardeşlerim, kız kardeşlerimin yarısı kadar.', '#2F6F6A'],
];
function sozKutulari(K, t, tm, y0) {
  const { ctx } = K, size = 44, lh = 54, x = 96, w = 824;
  let y = y0;
  SOZ.forEach(([ad, soz, renk], i) => {
    const a = tm.sayac + 0.2 + i * 0.08, inU = H.spring(t - a, H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, tm.buldum - 0.3, 0.25));
    // satır kırma (ölçülü)
    ctx.font = `900 ${size}px Rubik`; const adW = ctx.measureText(ad + ' ').width;
    ctx.font = `700 ${size}px Rubik`;
    const kel = soz.split(' '), satir = []; let cur = '', ilk = true;
    for (const k of kel) { const dene = cur ? cur + ' ' + k : k, lim = w - 70 - (ilk ? adW : 0); if (ctx.measureText(dene).width > lim && cur) { satir.push(cur); cur = k; ilk = false; } else cur = dene; }
    satir.push(cur);
    const h = 28 + satir.length * lh;
    if (t >= a - 0.01) {
      ctx.save(); ctx.globalAlpha = clamp01(out); ctx.translate(x + w / 2, y + h / 2); ctx.scale(lerp(0.9, 1, clamp01(inU)), lerp(0.9, 1, clamp01(inU))); ctx.globalAlpha *= clamp01(inU * 1.4);
      K.rect(-w / 2 + 8, -h / 2 + 10, w, h, INK, 0, 22); K.rect(-w / 2, -h / 2, w, h, '#FBF6EA', LW, 22);
      K.rect(-w / 2 + 14, -h / 2 + 14, 14, h - 28, renk, 0, 7);
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      satir.forEach((s, j) => {
        let sx = -w / 2 + 48; const sy = -h / 2 + 14 + lh * (j + 1) - 12;
        if (j === 0) { ctx.font = `900 ${size}px Rubik`; ctx.fillStyle = renk; ctx.fillText(ad, sx, sy); sx += adW; }
        ctx.font = `700 ${size}px Rubik`; ctx.fillStyle = INK; ctx.fillText(s, sx, sy);
      });
      ctx.restore();
    }
    y += h + 18;
  });
}

// "SEN DE DÜŞÜN!" sayacı (121 ile aynı yerleşim)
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

// Katlanmış / açılmış kâğıt (arka yüzü izleyiciye dönük: yazı görünmez). (x, y) = tutan elin yeri.
function kagit(K, [x, y], acik, s, sol) {
  const k = s / 250, w = lerp(70, 72, acik) * k * (s < 250 ? 250 / s : 1), h = lerp(52, 94, acik) * k * (s < 250 ? 250 / s : 1), { ctx } = K;
  ctx.save(); ctx.translate(x + (sol ? -6 : 8) * k, y - h * 0.62); ctx.rotate((sol ? -0.12 : 0.1) * (1 - 0.4 * acik));
  K.rect(-w / 2 + 4 * k, -h / 2 + 5 * k, w, h, 'rgba(31,26,23,0.25)', 0, 4 * k);
  K.rect(-w / 2, -h / 2, w, h, '#FBF6EA', LW * 0.55, 4 * k);
  K.line(-w / 2 + 3, 0, w / 2 - 3, 0, 2.5, '#D9CDB5');                          // katlama izi
  if (acik > 0.5) K.line(0, -h / 2 + 3, 0, h / 2 - 3, 2, '#E3D8C4');
  ctx.restore();
}

// ═══════════════════════════ Sahne (tek mekân, her plan aynı yerleşim) ═══════════════════════════
function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tlS;
  M.mekanCiz(K, SAH, 'arka', t);
  const sayacta = t >= tm.sayac && t < tm.buldum - 0.05;
  const emX = t < tm.geri2 ? lerp(X.emir, X.emir2, clamp01((t - tm.adim) / 0.78)) : lerp(X.emir2, X.emir, clamp01((t - tm.geri2) / 0.78));
  const HH = [X.hik, 860], ELH = [X.elif, 1130], EMH = [emX, 1200];
  const kg = kagitAt(t, tm);

  // ——— Hikmet Bey: kapıda, sağ elinde şekerlik; konuşan hep o ———
  const hp = ayakta(HK, X.hik, { expr: IF.tebessum });
  const hO = { heads };
  let kalk = 0;
  if (id === 'say2') kalk = pIn(t, tm.say2Kes + 0.5, tm.say2Kes + 2.6, 0.4);    // kâseye bakıp düşünür
  const KASE = [X.hik + 78, 1232 - 26 * kalk];
  hO.R = [KASE, 1, 'B'];
  hp.head.look = bak(HK, hp, EMH);
  // kare 0: Emir elini öpüyor; Hikmet sol elini uzatmış
  let opu = 0, alin = 0;
  if (id === 'kapi') {
    opu = 1 - W(t, 1.05, 0.4);                  // el öpme: 0 → 1,05 elde, 1,45'te biter
    alin = pIn(t, 0.3, 0.85, 0.3, 0.25);        // 0,3: alnına koyar
    hp.expr = t < 1.2 ? IF.sevgi : IF.tebessum;
    hp.head.look = t < 1.6 ? bak(HK, hp, [X.emirOp + 80, 1180]) : t < tm.seker - 0.2 ? bak(HK, hp, ELH) : bak(HK, hp, KASE);
    if (t > tm.isaret + 0.2) hp.head.look = [-0.6, 0.25];   // Elif merdiveni gösterince oraya bakar
  }
  if (id === 'merd' || id === 'hik') { hp.expr = t < tm.asagi + 0.5 ? IF.merak : IF.tebessum; hp.head.look = t < tm.asagi + 0.5 ? [-0.7, 0.3] : bak(HK, hp, ELH); }
  if (id === 'ver') { hp.expr = t < tm.hadi ? IF.merak : IF.tebessum; hp.head.look = kg ? bak(HK, hp, kg.hedef) : bak(HK, hp, EMH); if (t > tm.hadi + 0.1) hp.head.look = bak(HK, hp, OKU); }
  const okur = (a, b) => t >= a && t < b;
  if (id === 'eOku') { const o = okur(tm.he - 0.3, tm.hes - 0.5); hp.expr = IF.tebessum; hp.head.look = o ? bak(HK, hp, OKU) : bak(HK, hp, ELH); hp.head.tilt = o ? 4 : 0; }
  if (id === 'mOku') { const o = okur(tm.hr - 0.3, tm.hrs - 0.5); hp.expr = IF.tebessum; hp.head.look = o ? bak(HK, hp, OKU) : bak(HK, hp, EMH); hp.head.tilt = o ? 4 : 0; }
  if (id === 'uclu') { hp.expr = t < tm.durun ? IF.sinsi : IF.tebessum; hp.head.look = bak(HK, hp, t < tm.durun ? EMH : ELH); if (t < tm.durun + 0.5) H.onayla(hp, t, tm.h3 + 0.5, 1, 0.42); }
  if (id === 'say2') { hp.expr = IF.dusun; hp.head.look = t < tm.say2Kes + 2.4 ? bak(HK, hp, KASE) : [-0.2, -0.3]; hp.head.tilt = t < tm.say2Kes + 2.4 ? 4 : -5; }
  if (id === 'cevap') { hp.expr = IF.tebessum; hp.head.look = bak(HK, hp, ELH); }
  // kâğıt: alırken sol el ona gider, sonra okuma yerinde durur
  if (kg && (kg.kim === 'hikmet' || kg.alW > 0.01)) hO.L = [kg.kim === 'hikmet' && t >= kg.v.tS ? OKU : kg.hedef, kg.kim === 'hikmet' ? 1 : kg.alW, 'A'];
  if (id === 'buldum') { hp.expr = IF.gulus; hp.head.look = [0, -0.1]; hO.L = [H.elYeri(HK, hp, 'L', 'yukari'), W(t, tm.buldum - 0.05, 0.25), 'B']; }
  hp.y -= H.buldumHop(t, tm.buldum, 46);

  // ——— Emir ———
  let mp;
  const mO = { heads };
  const GERI = { t0: 1.45, x0: X.emirOp, x1: X.emir, t1: 2.55 };
  if (id === 'kapi' && t < GERI.t0) {   // yandan: eğilmiş, el öper
    const eg = opu;
    mp = H.kisi(EM, { view: 'side', facing: 1, x: X.emirOp, s: SC[EM], lean: 4 + 14 * eg, expr: IF.sevgi, head: { tilt: 12 * eg + 10 * alin, look: [0.5, 0.25 * eg] } });
  } else if (id === 'kapi' && t < GERI.t1) {   // geri geri ablasının yanına döner
    mp = H.yuru(EM, t, { ...GERI, s: SC[EM], geri: true, hiz: 200 }); mp.expr = IF.tebessum; mp.head = { ...mp.head, look: [0.5, 0] };
  } else {
    mp = ayakta(EM, X.emir, { expr: IF.tebessum });
    if (t >= tm.adim && t < tm.geri2) H.yanAdim(mp, t, { t0: tm.adim, x0: X.emir, x1: X.emir2, adim: 2 });
    else if (t >= tm.geri2) H.yanAdim(mp, t, { t0: tm.geri2, x0: X.emir2, x1: X.emir, adim: 2 });
    mp.head.look = bak(EM, mp, HH);
  }
  // Elif
  const lp = ayakta(EL, X.elif, { expr: IF.tebessum });
  lp.head.look = bak(EL, lp, HH);
  const lO = { heads };
  const elifEl = H.elYeri(EL, lp, 'R', 'asagi');
  lO.R = [[elifEl[0] + 4, elifEl[1] - 6], 1, 'A'];
  // Elif sözsüz merdiveni gösterir (h1'in sonundan hm'nin sonuna); Hikmet Bey "Demek öbürleri aşağıda…" der
  const isaret = pIn(t, tm.isaret, tm.hms - 0.4, 0.3, 0.35);
  if (isaret > 0.01) { lp.head.look = isaret > 0.5 && t < tm.hm + 0.6 ? [-0.6, 0.25] : bak(EL, lp, HH); lp.expr = IF.tebessum; H.onayla(lp, t, tm.hms - 0.9, 1, 0.42); }
  if (id === 'merd') mp.head.look = bak(EM, mp, [MERD, 1250]);
  if (id === 'ver') {   // Emir yaklaşır, cebinden kâğıdı çıkarıp uzatır; Elif kardeşine bakıp kıkırdar
    mp.expr = IF.sinsi; mp.head.look = bak(EM, mp, t < tm.cep ? HH : kg ? kg.hedef : CEP);
    lp.expr = IF.kikir; lp.head.look = bak(EL, lp, EMH);
    if (t < tm.cek - 0.12) mO.R = [CEP, W(t, tm.cep, 0.28), 'A'];
    if (t > tm.hbs - 0.2) mp.head.look = bak(EM, mp, HH);
  }
  if (kg && kg.kim === 'emir') mO.R = [kg.hedef, 1, 'A'];
  else if (kg && kg.verW > 0.01) mO.R = [kar(H.elYeri(EM, mp, 'R', 'asagi'), kg.hedef, kg.verW), 1, 'A'];
  if (id === 'eOku') {   // "Elif yazmış": Elif kıkırdar, sonra Hikmet Bey'e bakıp başını sallar; Emir ablasına bakar
    lp.expr = IF.kikir; lp.head.look = t < tm.heq + 0.3 ? bak(EL, lp, EMH) : bak(EL, lp, HH);
    if (t > tm.he && t < tm.heq + 0.3) lp.y -= 5 * Math.abs(Math.sin(TAU * 2.4 * (t - tm.he)));
    H.onayla(lp, t, tm.hes - 0.6, 2, 0.34);
    mp.expr = IF.tebessum; mp.head.look = t < tm.heq + 0.6 ? bak(EM, mp, ELH) : bak(EM, mp, HH);
  }
  if (id === 'mOku') {   // "Emir de yazmış": Emir kıkırdar, sonra Hikmet Bey'e bakıp başını sallar
    mp.expr = t < tm.hrq ? IF.kikir : IF.sinsi; mp.head.look = t < tm.hrq ? bak(EM, mp, ELH) : bak(EM, mp, HH);
    if (t > tm.hr && t < tm.hrq + 0.2) mp.y -= 5 * Math.abs(Math.sin(TAU * 2.4 * (t - tm.hr)));
    H.onayla(mp, t, tm.hrs - 0.6, 2, 0.34);
    lp.expr = IF.kikir; lp.head.look = bak(EL, lp, EMH);
  }
  if (id === 'uclu') {   // "beni sınıyorsunuz": çocuklar sırıtır, birbirine bakar
    lp.expr = IF.sinsi; mp.expr = IF.sinsi;
    lp.head.look = t < tm.durun ? bak(EL, lp, EMH) : bak(EL, lp, HH); mp.head.look = t < tm.durun ? bak(EM, mp, ELH) : bak(EM, mp, HH);
  }
  if (sayacta) {   // sayaç: kıkırdaşır, sonra Hikmet Bey'e bakıp bekler (ağızlar kapalı)
    const c0 = tm.sayac, k = (t - c0);
    lp.expr = IF.kikir; mp.expr = IF.kikir;
    const birbirine = (k > 0.6 && k < 2.8) || (k > 6.2 && k < 7.6);
    lp.head.look = birbirine ? bak(EL, lp, EMH) : bak(EL, lp, HH); mp.head.look = birbirine ? bak(EM, mp, ELH) : bak(EM, mp, HH);
    if (k > 0.8 && k < 2.6) { lp.y -= 5 * Math.abs(Math.sin(TAU * 2.4 * k)); mp.y -= 5 * Math.abs(Math.sin(TAU * 2.4 * k + 0.6)); }
    if (k > 3.2 && k < 5.4) { mp.expr = IF.tebessum; lp.expr = IF.tebessum; lO.L = [H.elYeri(EL, lp, 'L', 'gogus'), pIn(t, c0 + 3.3, c0 + 5.2, 0.3), 'A']; }   // Elif kesesini iki eliyle tutar
  }
  if (id === 'cevap') { lp.expr = IF.gulus; mp.expr = IF.gulus; }
  if (isaret > 0.01) lO.L = [[X.elif - 160, 1300], isaret, 'B'];   // kol merdiven boşluğuna doğru uzanır

  // ——— el öpme: Hikmet'in sol eli Emir'in dudağında / alnında ———
  let opEl = null;
  if (id === 'kapi' && t < GERI.t0) {
    const hc0 = H.eklem(EM, mp, 'head');
    opEl = [hc0[0] + 0.52 * mp.s, hc0[1] + (0.3 - 0.28 * alin) * mp.s];
    hO.L = [opEl, opu, 'A'];
    mO.R = [[opEl[0] - 0.08 * mp.s, opEl[1] + 0.12 * mp.s], opu * (1 - alin), 'A'];
  }

  // ——— Çizim: Elif → Emir → Hikmet (eli Emir'in önünde) → kâğıt → tutan eller ———
  const lc = oyna(K, t, tl, EL, lp, lO); yaka(K, lp);
  kese(K, [lc.handR[0], lc.handR[1] - 4], 0.9); lc.tut('R');
  if (isaret > 0.5) lc.isaret('L', [X.elif - 320, 1400]);
  // el öperken Hikmet önce çizilir: Emir'in yüzü Hikmet'in elinin üstüne düşer (dudak elde), Emir'in eli de tutar
  let hc = null;
  const hikCiz = () => { hc = oyna(K, t, tl, HK, hp, hO); sekerlik(K, [hc.handR[0], hc.handR[1] + 24], 0.8); hc.tut('R'); };
  const opuyor = !!opEl;
  if (opuyor) hikCiz();
  const mc = oyna(K, t, tl, EM, mp, mO);
  if (!opuyor) hikCiz();
  if (opEl && opu * (1 - alin) > 0.5) mc.tut('R');
  if (kg) {
    const hik = kg.kim === 'hikmet';
    kagit(K, hik ? hc.handL : mc.handR, kg.acik, hik ? SC[HK] : SC[EM], hik);
    if (!hik || kg.ortak) mc.tut('R');
    if (hik || kg.ortak) hc.tut('L');
  }
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem(HK, hp, 'head'), { son: tm.proof, k: hp.s / 245 });
}
