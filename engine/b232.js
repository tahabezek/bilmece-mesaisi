// Bölüm 232 · DOKUZ SANATÇI, DÖRT GECE (v4 "hikâye" dili, şartlı düzen bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_232_v5.md).
// Logline: Dokuz sanatçı dört gece aynı yuvarlak masada oturur; her ikili tam bir kez yan yana gelmelidir.
// Kurgu: festival otelinin yemek salonu, akşam. Dokuz sandalyeli tek yuvarlak masa; masada dokuz tabak ve boş isim kartlıkları.
// Hikmet Bey (festivalin sahibi), Necmi (yardımcı) ve Defne (oturma planını yapacak organizatör) masanın arkasında ayakta durur.
// Dokuz sessiz figüran sanatçı `b232_s0 … b232_s8` (kartlar burada türetilir, cast.js'e dokunulmaz); hepsi birbirinden ayırt edilir.
// GÖSTERME (görev): numaralı sanatçılar; herhangi bir gecenin oturma düzeni (yalnız bu akşam görünür, gece değişmez);
//   sabit oturan bir kişi; kayan ya da dönen düzen; bağlantı çizimi (dokuzgen, yıldız). Defne'nin kâğıdı boştur. Sayaç rakamsızdır.
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesinin kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2, D2R = Math.PI / 180;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const HK = 'hikmet', DF = 'defne', NC = 'necmi';

// Ağzı kapalı ifadeler (yalnız konuşanın ağzı oynar)
const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  rahat: { brow: 0.03, browTilt: -0.05, eye: 0.95, pupil: 1, curve: 0.3, open: 0, w: 1.0 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.9, pupil: 1, curve: 0.46, open: 0, w: 1.0 },
  merak: { brow: 0.07, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  dusun: { brow: 0.06, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.02, open: 0, w: 0.8 },
  dusun2: { brow: 0.03, browTilt: 0.28, eye: 0.86, pupil: 1, curve: -0.08, open: 0, w: 0.8 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.7, open: 0, w: 1.14 },
  emin: { brow: 0.02, browTilt: 0.12, eye: 0.88, pupil: 1, curve: 0.38, open: 0, w: 1.0 },
  ciddi: { brow: -0.02, browTilt: 0.14, eye: 0.95, pupil: 1, curve: -0.02, open: 0, w: 0.85 },
  kararli: { brow: -0.01, browTilt: 0.2, eye: 0.92, pupil: 1, curve: 0.22, open: 0, w: 0.95 },
  kas: { brow: 0.1, browTilt: -0.22, eye: 1.02, pupil: 1, curve: 0.26, open: 0, w: 0.95 },   // Defne: tek kaş kalkık, hafif gülümseme (c2 tadı)
};

// ═══════════════════════════ Sanatçılar (dondurulmuş kartlar) ═══════════════════════════
// [koltuk, taban, kıyafet [renk, gölge], ten, saç, özellikler, şapka]
const SK = i => 'b232_s' + i;
const SAN = [
  [0, 'hikmet', ['#7A5C8E', '#634A74'], ['#D9A27A', '#C08760'], '#8A8580', ['hairSlick', 'glassesReading', 'cardigan'], null],
  [1, 'defne', ['#8E3B3B', '#742E2E'], ['#E8B894', '#CF9D78'], '#D9B45A', ['hairLong', 'lashes', 'blazer'], null],
  [2, 'genc', ['#2F7F7A', '#256763'], ['#C68E66', '#AD7650'], '#1F1A17', ['hoodie', 'hairSpiky', 'glassesRect'], null],
  [3, 'defne', ['#B5482A', '#963B22'], ['#F1CDAE', '#D9B08E'], '#C99A4A', ['bun', 'lashes', 'cardigan'], null],
  [4, 'hikmet', ['#3E5A7A', '#30475F'], ['#CF9B74', '#B5825D'], '#3A2E26', ['jacket', 'hairSlick', 'mustacheThin'], null],
  [5, 'defne', ['#5E8A4A', '#4B713A'], ['#C68E66', '#AD7650'], '#1F1A17', ['hairLong', 'lashes', 'cardigan'], null],
  [6, 'genc', ['#C9B89A', '#AE9F82'], ['#E8BC94', '#CFA078'], '#6B4A2E', ['hoodie', 'hairMessy'], null],
  [7, 'hikmet', ['#6B7078', '#565A61'], ['#C68E66', '#AD7650'], '#2A211C', ['waistcoat', 'hairSlick', 'glassesBold'], null],
  [8, 'defne', ['#4E7A8C', '#3F6473'], ['#E3B48E', '#C9966E'], '#2B211C', ['bun', 'lashes', 'glassesCat', 'scarf'], null],
];
for (const [i, taban, [tc, ts], [sk, ss], hair, features] of SAN) {
  const k = SK(i);
  if (H.CARDS[k]) continue;
  const b = H.CARDS[taban];
  H.CARDS[k] = {
    ...b, key: k, name: `Sanatçı ${i + 1}`, role: 'sanatçı (figüran)', seed: 2320 + i,
    torso: { ...b.torso, color: tc, shade: ts, ...(taban === 'hikmet' ? { belly: i === 0 ? 0.08 : 0 } : {}) },
    arm: { ...b.arm, color: tc, shade: ts }, skin: sk, skinShade: ss, hair, features,
    ...(features.includes('scarf') ? { scarf: '#E2B13C', scarfDot: '#B5482A' } : {}),
  };
}

// ═══════════════════════════ Ölçüler ═══════════════════════════
// Oblik görünüş: zemin noktası (x, gy); yükseklik ekranda yukarı. Masa üstü merkezi TC, zemin merkezi GC.
const TC = [540, 1500], TRX = 380, TRY = 155, GC = [540, 1650];
const SRX = 470, SRY = 190, SEAT_H = 90, SS = 200;            // koltuk halkası (zemin), oturak yüksekliği, sanatçı ölçeği
const KOLTUK = Array.from({ length: 9 }, (_, i) => {
  const a = (270 + 40 * i) * D2R, x = GC[0] + SRX * Math.cos(a), gy = GC[1] + SRY * Math.sin(a);
  const tur = i === 0 || i === 1 || i === 8 ? 'on' : i === 2 || i === 7 ? 'yan' : 'sirt';
  return { i, a, x: Math.round(x), gy: Math.round(gy), tur, facing: i === 7 ? 1 : -1 };
});
// Personel masanın yanlarında ayakta durur (önlerinde oturan yok; konuşanın balon kuyruğu ona temiz ulaşır)
const X = { [HK]: -150, [NC]: 1190, [DF]: 1390 }, G = { [HK]: 1560, [NC]: 1520, [DF]: 1470 };
const KAMERA = [0, 0.02];
const DUVAR = '#8C4A3A', DUVAR2 = '#743C30', LAMBRI = '#5E3326', TRIM = '#E9D7B4', ZEMIN = '#B08350', ZEMIN2 = '#987043';
const ISIK = { ...M.ISIK.gece };

// ═══════════════════════════ Kişi kurulumları ═══════════════════════════
const ayakta = (key, o = {}) => H.kisi(key, { x: X[key], y: G[key], ...POZ.dur, expr: IF.notr, ...o, head: { tilt: 0, look: KAMERA, ...(o.head || {}) } });
const BAS = { [HK]: H.eklem(HK, ayakta(HK), 'head'), [NC]: H.eklem(NC, ayakta(NC), 'head'), [DF]: H.eklem(DF, ayakta(DF), 'head') };
// Önden oturan (arka sıra): ayakta pozu, pelvis oturağa iner; bacaklar masanın örtüsü arkasında kalır
function onden(i, o = {}) {
  const k = KOLTUK[i], key = SK(i);
  const p = H.charBase(key, { x: k.x, y: 1500, s: SS, ...POZ.dur, expr: IF.notr, ...o, head: { nod: 0, tilt: 0, look: KAMERA, ...(o.head || {}) } });
  p.y += (k.gy - SEAT_H) - H.eklem(key, p, 'pelvis')[1];
  return p;
}
function yandan(i, o = {}) {
  const k = KOLTUK[i], key = SK(i);
  const p = H.otur(key, { x: k.x, y: k.gy, s: SS, facing: k.facing, expr: IF.notr, ...o, head: { nod: 0, tilt: 0, look: [0, 0], ...(o.head || {}) } });
  return p;
}
// Arkadan görünen (ön sıra): iskelet önden pozdan alınır, çizim kendi fonksiyonumuzla
function sirtPoz(i) {
  const k = KOLTUK[i], key = SK(i);
  const p = H.charBase(key, { x: k.x, y: 1500, s: SS, ...POZ.dur, head: { nod: 0, tilt: 0, look: KAMERA } });
  p.y += (k.gy - SEAT_H) - H.eklem(key, p, 'pelvis')[1];
  return p;
}
const SBAS = KOLTUK.map(k => k.tur === 'on' ? H.eklem(SK(k.i), onden(k.i), 'head') : k.tur === 'yan' ? H.eklem(SK(k.i), yandan(k.i), 'head') : H.eklem(SK(k.i), sirtPoz(k.i), 'head'));
const SGOGUS = KOLTUK.map(k => { const key = SK(k.i), p = k.tur === 'yan' ? yandan(k.i) : k.tur === 'on' ? onden(k.i) : sirtPoz(k.i); const n = H.eklem(key, p, 'neck'), pe = H.eklem(key, p, 'pelvis'); return [lerp(n[0], pe[0], 0.3), lerp(n[1], pe[1], 0.3)]; });

// ═══════════════════════════ Salon (dünya) ═══════════════════════════
function salon(K, t) {
  const { ctx } = K;
  K.rect(-900, -700, 3000, 2000, DUVAR, 0);
  // duvar kâğıdı: ince dikey çizgiler
  ctx.save(); ctx.globalAlpha = 0.22;
  for (let x = -880; x < 2100; x += 70) K.line(x, -700, x, 1180, 5, DUVAR2);
  ctx.restore();
  // pencereler (gece; ay ve şehir ışıkları döngüsü)
  for (const [px, ay] of [[-560, 0.34], [1330, 0.36]]) M.pencere(K, px, 360, 330, 560, { isik: ISIK, t, ay: ay + 0.004 * t, manzara: 'istanbul', marti: false });
  // bayrak ipi (festival süsü; yazısız): iki sıra üçgen flama, hafif esinti
  for (const [y0, sark, ph] of [[430, 70, 0], [560, 55, 1.3]]) {
    const x0 = -700, x1 = 1800, n = 26;
    const yAt = u => y0 + sark * 4 * u * (1 - u) - sark / 2 + 6 * Math.sin(t * 1.1 + u * 9 + ph);
    ctx.beginPath(); for (let k = 0; k <= 60; k++) { const u = k / 60, x = lerp(x0, x1, u), y = yAt(u); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
    const R = ['#D19A2E', '#2F7F7A', '#C2412F', '#F4EDE0', '#5E9A4E'];
    for (let k = 0; k < n; k++) {
      const u = (k + 0.5) / n, x = lerp(x0, x1, u), y = yAt(u), sw = 5 * Math.sin(t * 1.7 + k * 0.8 + ph);
      K.poly([[x - 30, y], [x + 30, y], [x + sw, y + 62]], R[(k + (ph ? 2 : 0)) % 5], LW * 0.5);
    }
  }
  // aplikler (yanar; düz ışık çokgeni)
  for (const ax of [60, 1020]) aplik(K, ax, 760, t);
  // lambri
  K.rect(-900, 1000, 3000, 190, LAMBRI, 0);
  K.rect(-910, 990, 3020, 22, TRIM, LW * 0.6);
  for (let x = -860; x < 2100; x += 180) K.rect(x, 1036, 140, 120, null, LW * 0.4, 8);
  // zemin (parke) + halı
  K.rect(-900, 1180, 3000, 2000, ZEMIN, 0);
  K.line(-900, 1180, 2100, 1180, LW, INK);
  for (const dy of [30, 80, 150, 240, 350, 480, 640, 830]) K.line(-900, 1180 + dy, 2100, 1180 + dy, 3, ZEMIN2);
  K.ell(GC[0], GC[1], 640, 270, '#7A3448', LW * 0.7);
  K.ell(GC[0], GC[1], 590, 240, null, LW * 0.4);
  ctx.save(); ctx.globalAlpha = 0.5; K.ell(GC[0], GC[1], 560, 225, null, 0); ctx.restore();
}
function aplik(K, x, y, t) {
  const { ctx } = K;
  ctx.save(); ctx.globalAlpha = 0.13 + 0.015 * Math.sin(t * 5.3 + x);
  K.poly([[x - 36, y + 26], [x + 36, y + 26], [x + 120, y + 300], [x - 120, y + 300]], '#F6D98C', 0);
  ctx.restore();
  K.rect(x - 9, y - 6, 18, 30, '#3A4A48', LW * 0.5, 4);
  K.poly([[x - 38, y + 26], [x - 22, y - 34], [x + 22, y - 34], [x + 38, y + 26]], '#F8DC8A', LW * 0.6);
}

// Masa: oblik yuvarlak, beyaz örtü; üstünde dokuz tabak, bardaklar, boş isim kartlıkları, ortada mumlar ve çiçek
const UST = (a, r = 1) => [TC[0] + TRX * r * Math.cos(a), TC[1] + TRY * r * Math.sin(a)];
function masa(K, t) {
  const { ctx } = K;
  // örtü eteği
  ctx.beginPath(); ctx.ellipse(TC[0], TC[1], TRX, TRY, 0, 0, Math.PI); ctx.lineTo(TC[0] - TRX, TC[1]);
  ctx.beginPath();
  ctx.moveTo(TC[0] - TRX, TC[1]);
  ctx.lineTo(TC[0] - TRX - 6, TC[1] + 140);
  for (let k = 0; k <= 12; k++) { const a = Math.PI - Math.PI * k / 12; ctx.lineTo(TC[0] + (TRX + 6) * Math.cos(a), TC[1] + 140 + TRY * Math.sin(a) + (k % 2 ? 6 : 0)); }
  ctx.lineTo(TC[0] + TRX, TC[1]);
  ctx.closePath(); K.fs('#E9E1D0', LW);
  for (let k = 1; k < 12; k += 2) { const a = Math.PI - Math.PI * k / 12, x = TC[0] + TRX * Math.cos(a), y = TC[1] + TRY * Math.sin(a); K.line(x, y + 18, x * 1.0, y + 140, 3, '#C9BFA9'); }
  // üst
  K.ell(TC[0], TC[1], TRX, TRY, PAL.cream, LW);
  K.ell(TC[0], TC[1], TRX * 0.93, TRY * 0.93, null, LW * 0.3);
  // tabaklar, bardaklar, kartlıklar (her koltuğun önünde)
  const sira = KOLTUK.map(k => k.i).sort((a, b) => Math.sin(KOLTUK[a].a) - Math.sin(KOLTUK[b].a));
  for (const i of sira) {
    const a = KOLTUK[i].a, p = UST(a, 0.72), g = UST(a + 0.3, 0.8), c = UST(a - 0.26, 0.55);
    K.ell(p[0], p[1], 62, 25, '#F4EFE4', LW * 0.6);
    K.ell(p[0], p[1], 42, 16, '#D9603F', LW * 0.4);
    // bardak
    K.rect(g[0] - 11, g[1] - 44, 22, 44, '#CFE3E0', LW * 0.5, 4);
    K.rect(g[0] - 9, g[1] - 22, 18, 20, '#B5482A', 0, 3);
    // boş isim kartlığı (çadır kart)
    K.poly([[c[0] - 28, c[1]], [c[0] + 28, c[1]], [c[0] + 22, c[1] - 30], [c[0] - 22, c[1] - 30]], '#FBF6EC', LW * 0.5);
  }
  // ortada: çiçek ve üç mum (döngü: alev)
  const m = [TC[0], TC[1] - 36];
  K.ell(m[0], m[1] + 8, 70, 22, '#C48C52', LW * 0.6);
  for (const [dx, dy, r, c] of [[-24, -34, 22, '#D9603F'], [18, -40, 20, '#D19A2E'], [-2, -58, 18, '#C2412F'], [34, -20, 16, '#E2B13C'], [-40, -14, 16, '#C2412F']]) K.circ(m[0] + dx, m[1] + dy, r, c, LW * 0.5);
  for (const [dx, dy] of [[-28, -6], [10, -24], [30, -4]]) K.circ(m[0] + dx, m[1] + dy, 10, '#5E9A4E', LW * 0.4);
  for (const [k, dx] of [[0, -150], [1, 150]]) {
    const x = m[0] + dx, y = m[1] + 4;
    K.rect(x - 9, y - 90, 18, 90, '#F4EDE0', LW * 0.6, 4);
    K.ell(x, y, 24, 9, '#C79A3A', LW * 0.5);
    H.alev(K, x, y - 92, 0.9, t, { i: k });
  }
}

// Sandalye (arka sıra: sırtlık kişinin arkasında, kişiden önce çizilir)
function sandalyeArka(K, x, gy, s) {
  const y0 = gy - SEAT_H, w = 0.52 * s;
  K.rect(x - w - 8, y0 - 0.9 * s, 22, 0.9 * s + 20, PAL.woodDark, LW * 0.8, 6);
  K.rect(x + w - 14, y0 - 0.9 * s, 22, 0.9 * s + 20, PAL.woodDark, LW * 0.8, 6);
  K.rect(x - w - 14, y0 - 0.96 * s, 2 * w + 28, 34, PAL.woodTop, LW * 0.8, 10);
}
// Ön sıra sandalyesi: sırtlık kişinin önünde (kişiden sonra çizilir), alt gövdeyi örter
function sandalyeOn(K, x, gy, s) {
  const y0 = gy - SEAT_H, w = 0.42 * s;
  K.rect(x - w - 6, y0 - 0.55 * s, 20, 0.55 * s + SEAT_H, PAL.woodDark, LW * 0.8, 6);
  K.rect(x + w - 14, y0 - 0.55 * s, 20, 0.55 * s + SEAT_H, PAL.woodDark, LW * 0.8, 6);
  K.rect(x - w - 12, y0 - 0.62 * s, 2 * w + 24, 40, PAL.woodTop, LW * 0.8, 10);
  K.rect(x - w + 6, y0 - 0.18 * s, 2 * w - 12, 26, PAL.woodTop, LW * 0.6, 8);
}

// Arkadan görünen sanatçı: baş (saç), kulaklar, boyun, gövde, kollar. bak: −1..1 (baş sola/sağa döner, yanaktan biraz ten görünür)
// el: { L: [x, y] | null, R: [x, y] | null } tokalaşma için uzanan el
function sirtCiz(K, i, bak = 0, el = {}) {
  const key = SK(i), c = H.CARDS[key], p = sirtPoz(i), s = SS, lw = c.line * s, f = c.features;
  const n = H.eklem(key, p, 'neck'), pe = H.eklem(key, p, 'pelvis'), hd = H.eklem(key, p, 'head');
  const shw = c.torso.shoulder * 0.5 * s, hpw = c.torso.hip * 0.5 * s, aw = c.arm.w * s;
  const { ctx } = K;
  // kollar (yanlarda; uzanan kol omuzdan ele)
  for (const sd of [-1, 1]) {
    const sh = [n[0] + sd * (shw - aw * 0.35), n[1] + 0.08 * s], hedef = el[sd < 0 ? 'L' : 'R'];
    const uc = hedef || [sh[0] + sd * 0.1 * s, sh[1] + 0.75 * s];
    ctx.save(); ctx.lineCap = 'round';
    H.strokeLine(ctx, sh, uc, aw + lw * 2, INK); H.strokeLine(ctx, sh, uc, aw, c.arm.color);
    ctx.restore();
    if (hedef) K.circ(uc[0], uc[1], c.arm.hand * s, c.skin, lw);
  }
  // gövde
  K.poly([[n[0] - shw, n[1] + 0.04 * s], [n[0] + shw, n[1] + 0.04 * s], [pe[0] + hpw, pe[1] + 0.1 * s], [pe[0] - hpw, pe[1] + 0.1 * s]], c.torso.color, lw);
  K.line(n[0], n[1] + 0.12 * s, pe[0], pe[1], lw * 0.6, c.torso.shade);
  if (f.includes('hoodie')) K.ell(n[0], n[1] + 0.08 * s, 0.3 * s, 0.13 * s, c.torso.shade, lw);
  // boyun
  K.rect(n[0] - 0.09 * s, n[1] - 0.12 * s, 0.18 * s, 0.2 * s, c.skinShade, lw * 0.8, 6);
  // baş: arkadan saç; dönünce yanak görünür
  const hw = c.head.w * 0.5 * s, hh = 0.5 * s, ox = bak * 0.18 * s;
  if (f.includes('hairLong')) K.poly([[hd[0] - hw * 1.12, hd[1]], [hd[0] + hw * 1.12, hd[1]], [hd[0] + hw * 1.25, hd[1] + hh * 1.9], [hd[0] - hw * 1.25, hd[1] + hh * 1.9]], c.hair, lw);
  for (const sd of [-1, 1]) K.ell(hd[0] + sd * hw * 0.98 + ox * 0.4, hd[1] + 0.04 * s, c.head.ear * s, c.head.ear * 1.2 * s, c.skin, lw);
  K.ell(hd[0], hd[1], hw, hh, c.skin, lw);
  ctx.save(); ctx.beginPath(); ctx.ellipse(hd[0], hd[1], hw, hh, 0, 0, TAU); ctx.clip();
  const bald = f.includes('baldSides');
  if (bald) K.ell(hd[0] - ox, hd[1] + hh * 0.55, hw * 1.1, hh * 0.5, c.hair, 0);
  else K.ell(hd[0] - ox, hd[1] - hh * 0.05, hw * 1.05 - Math.abs(ox) * 0.3, hh * 1.08, c.hair, 0);
  ctx.restore();
  K.ell(hd[0], hd[1], hw, hh, null, lw);
  if (f.includes('bun')) K.circ(hd[0], hd[1] - hh * 0.62, 0.17 * s, c.hair, lw);
  if (f.includes('hairSpiky') || f.includes('hairMessy')) for (let k = -2; k <= 2; k++) K.poly([[hd[0] + k * hw * 0.34 - 14, hd[1] - hh * 0.9], [hd[0] + k * hw * 0.38, hd[1] - hh * 1.14], [hd[0] + k * hw * 0.34 + 14, hd[1] - hh * 0.9]], c.hair, lw * 0.6);
  if (f.includes('glassesRect') || f.includes('glassesBold') || f.includes('glassesCat')) for (const sd of [-1, 1]) K.line(hd[0] + sd * hw * 0.92, hd[1] - 0.02 * s, hd[0] + sd * hw * 0.98, hd[1] + 0.06 * s, lw * 0.8, INK);
}

// ═══════════════════════════ Sayaç ve soru panosu (228 düzeni; sayaç rakamsız) ═══════════════════════════
function sayac(K, t, t1, y, dur = 10) {
  const t0 = t1 - dur;
  if (t < t0 - 0.05 || t >= t1) return;
  const { ctx } = K, inU = H.spring(t - (t0 - 0.05), H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, t1 - 0.3, 0.3));
  const left = Math.max(0, t1 - t), since = 1 - (left % 1 || 1);
  const pulse = 1 + 0.16 * (1 - ease.enter(clamp01(since / 0.35))), hot = left <= 3, r = 46;
  ctx.font = '900 50px Rubik'; const bw = ctx.measureText('SEN DE DÜŞÜN!').width + 44, tw = bw + 2 * r + 24, x0 = 505 - tw / 2;
  ctx.save(); ctx.translate(505, y); ctx.scale(inU * out, inU * out); ctx.translate(-505, -y);
  K.rect(x0 + 6, y - 30 + 7, bw, 60, INK, 0, 30); K.rect(x0, y - 30, bw, 60, PAL.mustard, LW, 30);
  K.text('SEN DE DÜŞÜN!', x0 + bw / 2, y + 18, 50, INK, 900);
  const cx = x0 + bw + 24 + r;
  K.circ(cx + 5, y + 7, r, INK, 0); K.circ(cx, y, r, PAL.paper, LW);
  ctx.beginPath(); ctx.moveTo(cx, y); ctx.arc(cx, y, r - 9, -Math.PI / 2, -Math.PI / 2 + TAU * (left / dur)); ctx.closePath();
  ctx.fillStyle = hot ? PAL.coral : PAL.mustard; ctx.fill();
  K.circ(cx, y, r * 0.3 * pulse, hot ? PAL.red : INK, 0);
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + TAU * i / 10; K.line(cx + Math.cos(a) * (r - 9), y + Math.sin(a) * (r - 9), cx + Math.cos(a) * (r - 1), y + Math.sin(a) * (r - 1), 4); }
  ctx.restore();
}
function sorular(K, t, tm, L, y0) {
  if (!L.length || t < tm.cd0 - 0.05 || t >= tm.cd) return;
  const { ctx } = K, x0 = 70, w = 940, pad = 26, fs = 50, lh = 58, num = 58;
  ctx.font = `700 ${fs}px Rubik`;
  const sat = [];
  L.forEach((m, i) => { let cur = ''; const out = [];
    for (const k of m.split(' ')) { const dn = cur ? cur + ' ' + k : k; if (ctx.measureText(dn).width > w - 2 * pad - num - 20) { out.push(cur); cur = k; } else cur = dn; }
    out.push(cur); out.forEach((o, j) => sat.push({ i, o, ilk: j === 0 })); });
  const h = pad * 2 + sat.length * lh + (L.length - 1) * 16;
  const inU = H.spring(t - tm.cd0, H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, tm.cd - 0.3, 0.3));
  ctx.save(); ctx.globalAlpha = clamp01(inU * 1.5) * out;
  ctx.translate(540, y0); ctx.scale(0.94 + 0.06 * inU, 0.94 + 0.06 * inU); ctx.translate(-540, -y0);
  K.rect(x0 + 8, y0 + 9, w, h, INK, 0, 26); K.rect(x0, y0, w, h, PAL.paper, LW, 26);
  let y = y0 + pad + lh * 0.78;
  sat.forEach((q, n) => {
    if (q.ilk && n > 0) y += 16;
    const g = ease.enter(seg(t, tm.cd0 + 0.15 + q.i * 0.3, 0.3));
    ctx.save(); ctx.globalAlpha *= g; ctx.translate(0, 12 * (1 - g));
    if (q.ilk) K.circ(x0 + pad + 22, y - 16, 15, PAL.mustard, LW * 0.6);
    ctx.font = `700 ${fs}px Rubik`; ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.fillText(q.o, x0 + pad + num, y);
    ctx.restore(); y += lh;
  });
  ctx.restore();
  return y0 + h;
}

// ═══════════════════════════ build ═══════════════════════════
const kam = ([wx, wy], [sx, sy], z) => [z, Math.round(wx - (sx - 540) / z), Math.round(wy - (sy - 960) / z)];
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    h1: T('h1'), dokuz: T('h1:1'), sanatci: T('h1:2'), dort: T('h1:4'), gece: T('h1:5'), dokuzu: T('h1:7'), hep: T('h1:9'), yuvarlak: T('h1:11'), yemek: T('h1:13'), h1s: T('h1>'),
    h2: T('h2'), herbiri: T('h2:2'), sekiz: T('h2:5'), biriyle: T('h2:7'), tam: T('h2:8'), yan2: T('h2:11'), olsun: T('h2:14'), h2s: T('h2>'),
    h3: T('h3'), ikili: T('h3:1'), ayri: T('h3:3'), yan3: T('h3:5'), gelmesin: T('h3:7'), h3s: T('h3>'),
    c1: T('c1'), masa: T('c1:1'), herkes: T('c1:3'), sag: T('c1:5'), sol: T('c1:7'), var: T('c1:9'), c1s: T('c1>'),
    d1: T('d1'), plan: T('d1:1'), benden: T('d1:2'), d1s: T('d1>'),
    c2: T('c2'), yemek2: T('c2:2'), tadar: T('c2:3'), c2s: T('c2>'),
    q1: T('q1'), q1d: T('q1:1'), q1dort: T('q1:4'), nasil: T('q1:7'), q1s: T('q1>'),
  };
  const KAM = {
    genis: kam([620, 805], [540, 640], 0.58),
    tok: kam([405, 820], [540, 520], 0.8),
    hik: kam([155, 945], [540, 710], 1.2),
    nec: kam([1105, 805], [540, 585], 1.19),
    def: kam([BAS[DF][0], BAS[DF][1]], [640, 880], 1.3),
    nec2: kam([1290, BAS[NC][1]], [540, 860], 1.3),
    sayac: kam([620, 805], [540, 790], 0.58),
  };
  tm.KAM = KAM;
  const film = H.sahneler([
    { id: 'genis', t0: 0, cam: [[0, ...KAM.genis]], itme: [1.07, 480, 900] },
    { id: 'tok', t0: tm.h2 - 0.12, cam: [[0, ...KAM.tok]], itme: [1.04, 540, 1000] },
    { id: 'hik', t0: tm.h3 - 0.12, cam: [[0, ...KAM.hik]], itme: [1.03, 470, 900] },
    { id: 'nec', t0: tm.c1 - 0.12, cam: [[0, ...KAM.nec]], itme: [1.03, 560, 900] },
    { id: 'def', t0: tm.d1 - 0.12, cam: [[0, ...KAM.def]], itme: [1.03, 600, 900] },
    { id: 'nec2', t0: tm.c2 - 0.12, cam: [[0, ...KAM.nec2]], itme: [1.035, 520, 900] },
    { id: 'sayac', t0: cd0, cam: [[0, ...KAM.sayac]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...KAM.def]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/zoom|aynı hedef|sert kesme sayısı/.test(w)) console.error('sahne uyarısı: ' + w);
  // tokalaşmalar: komşu ikililer, iki dalgada (yalnız bu akşam; sıra izlemez, dairenin çevresinde yürümez)
  const d1 = tm.herbiri - 0.1, d2 = tm.biriyle - 0.05;
  tm.tok = [[8, 0, d1], [2, 3, d1 + 0.08], [4, 5, d1 + 0.16], [6, 7, d1 + 0.05], [1, 2, d2], [0, 1, d2 + 0.1], [3, 4, d2 + 0.04], [5, 6, d2 + 0.12], [7, 8, d2 + 0.06]];
  return { tm, film, tl, tlA: { ...tl, lines: [] } };
}

// ═══════════════════════════ draw ═══════════════════════════
function itme(cam, u, z, ax, ay) {
  const z0 = cam.zoom, z1 = z0 * (1 + (z - 1) * u), wx = cam.cx + (ax - 540) / z0, wy = cam.cy + (ay - 960) / z0;
  cam.zoom = z1; cam.cx = wx - (ax - 540) / z1; cam.cy = wy - (ay - 960) / z1;
}
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.006,
  kamera(cam, t, B) {
    const { tm } = S, sc = B.sc;
    if (sc.itme) itme(cam, clamp01((t - sc.t0) / Math.min(8, (sc.t1 ?? tm.end) - sc.t0)), sc.itme[0], sc.itme[1], sc.itme[2]);
    if (sc.id === 'sayac') itme(cam, clamp01((t - tm.cd0) / 10), 1.05, 540, 1100);
    if (sc.id === 'buldum') itme(cam, clamp01((t - tm.buldum) / 6), 1.06, 600, 900);
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    if (id === 'sayac') sorular(K, t, tm, ep.sorular || [], B.top + 106);
    if (t < tm.end && !(t >= tm.cd0 - 0.05 && t < tm.buldum - 0.05))
      H.altyazi(K, S.tl, t, B.cam, B.heads, { y: 1300, split: { h1: 4, h2: 8 } });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

const bakF = (h, q, kx = 380, ky = 420) => [Math.max(-0.8, Math.min(0.8, (q[0] - h[0]) / kx)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / ky))];
const konusanAt = (tl, t) => { for (const l of tl.lines) if (t >= l.t0 - 0.1 && t < l.t1 + 0.25) return l.who; return null; };

// Tokalaşma: (i, j) ikilisinin elleri ortada buluşur; buluşunca üç kez sallanır
function tokAt(t, tm, i) {
  const r = {};
  for (const [a, b, t0] of tm.tok) {
    if (a !== i && b !== i) continue;
    const w = pIn(t, t0, t0 + 1.35, 0.3, 0.3);
    if (w <= 0.01) continue;
    const pa = SGOGUS[a], pb = SGOGUS[b], m = [(pa[0] + pb[0]) / 2, (pa[1] + pb[1]) / 2 - 0.1 * SS];
    const sal = 9 * Math.sin((t - t0 - 0.3) * TAU * 2.6) * pIn(t, t0 + 0.3, t0 + 1.1, 0.12, 0.15);
    const o = i === a ? b : a, sd = KOLTUK[o].x < KOLTUK[i].x ? 'L' : 'R';
    r[sd] = { p: [m[0], m[1] + sal], w, komsu: o };
  }
  return r;
}

function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tl;
  salon(K, t);
  const kon = konusanAt(tl, t);
  const konBas = kon ? BAS[kon] : null;
  const sayacta = id === 'sayac';


  // ——— sanatçılar: arka sıra (önden) → yanlar (yandan) → masa → ön sıra (arkadan) ———
  const bakis = i => {
    // dinleyen konuşana bakar; sayaçta komşusuna ya da masaya
    const h = SBAS[i];
    if (sayacta) {
      const r = H.mulberry32(500 + i), ph = r() * 6, k = Math.floor((t - tm.cd0 + ph) / 2.4) % 3;
      const kom = KOLTUK[(i + (k === 0 ? 1 : 8)) % 9];
      return k === 2 ? [0, 0.35] : bakF(h, SBAS[kom.i]);
    }
    if (konBas) return bakF(h, konBas);
    return KAMERA;
  };
  const tokGor = id === 'genis' || id === 'tok' || id === 'sayac';
  const ciz = i => {
    const k = KOLTUK[i], key = SK(i), tok = tokGor ? tokAt(t, tm, i) : {};
    if (k.tur === 'on') {
      sandalyeArka(K, k.x, k.gy, SS);
      const p = onden(i, { expr: sayacta ? IF.dusun : IF.tebessum });
      p.head.look = bakis(i);
      for (const [sd, v] of Object.entries(tok)) p.head.look = bakF(SBAS[i], SBAS[v.komsu]);
      const o = {};
      for (const [sd, v] of Object.entries(tok)) o[sd] = [v.p, v.w, 'A'];
      // c1: Necmi'nin örneği (koltuk 1): sağındaki ve solundaki komşusuna döner
      if (false) p.head.look = H.iz([[tm.c1, bakF(SBAS[1], BAS[NC])], [tm.sag - 0.05, bakF(SBAS[1], SBAS[0]), 0.3], [tm.sol - 0.05, bakF(SBAS[1], SBAS[2]), 0.3], [tm.var + 0.1, bakF(SBAS[1], BAS[NC]), 0.3]], t);
      if (id === 'hik' && (i === 8 || i === 0)) p.head.look = bakF(SBAS[i], BAS[HK]);
      if (i === 1 && id === 'nec') {
        const w = pIn(t, tm.sag - 0.15, tm.var + 0.45, 0.3, 0.3);
        if (w > 0.01) { p.head.look = bakF(SBAS[1], SBAS[2]); o.R = [[SGOGUS[1][0] + 95, SGOGUS[1][1] - 70], w, 'A']; p.expr = IF.tebessum; }
      }
      const r = oyna(K, t, null, key, p, o);
      return r;
    }
    if (k.tur === 'yan') {
      const p = yandan(i, { expr: IF.tebessum });
      const s = H.oturak(key, p);
      M.sandalye(K, s.x, s.y, { yon: k.facing, zemin: k.gy, w: 0.65 * SS, sirt: 0.85 * SS });
      const v = tok.L || tok.R;
      if (v) H.reach(key, p, 'R', v.p, v.w, 'A');
      p.head.tilt = 0;
      return oyna(K, t, null, key, p, {});
    }
  };
  const sira = KOLTUK.filter(k => k.tur !== 'sirt').sort((a, b) => a.gy - b.gy).map(k => k.i);
  for (const i of sira) ciz(i);
  // ——— personel (masanın yanlarında ayakta; oturanlarla örtüşmez): Hikmet Bey, Necmi, Defne ———
  personel(K, t, S, B, kon);
  masa(K, t);
  // önden oturanların tokalaşan elleri masanın üstünde kalmasın diye: el, masanın uzak kenarının üstündedir (göğüs hizası)
  const on = KOLTUK.filter(k => k.tur === 'sirt').sort((a, b) => a.gy - b.gy);
  for (const k of on) {
    const tok = tokGor ? tokAt(t, tm, k.i) : {};
    let bak = 0;
    if (Object.keys(tok).length) bak = tok.L ? -0.8 : 0.8;
    else if (konBas) bak = Math.max(-1, Math.min(1, (konBas[0] - SBAS[k.i][0]) / 500));
    else if (sayacta) { const r = H.mulberry32(700 + k.i), ph = r() * 5; bak = Math.sin((t + ph) * 0.9) > 0.3 ? 0.6 : Math.sin((t + ph) * 0.9) < -0.3 ? -0.6 : 0; }
    let elR = tok.R ? tok.R.p : null;
    if (k.i === 3 && id === 'nec') { const w = pIn(t, tm.sol - 0.15, tm.var + 0.45, 0.3, 0.3); if (w > 0.01) bak = 0.9 * w; if (w > 0.5) elR = [SGOGUS[3][0] + 60, SGOGUS[3][1] - 120]; }
    sirtCiz(K, k.i, bak, { L: tok.L ? tok.L.p : null, R: elR });
    sandalyeOn(K, k.x, k.gy, SS);
  }
  // buhar (döngü): tabaklardan
  for (const k of KOLTUK) if (k.tur !== 'sirt') { const p = UST(k.a, 0.72); H.buhar(K, p[0], p[1] - 10, t + k.i * 0.7, { k: 0.7 }); }
}

// Personel: Hikmet Bey (sol), Necmi (koltuk 1'in arkası), Defne (sağ). Masanın arkasında ayakta; alt gövdeleri oturanların arkasında kalır.
function personel(K, t, S, B, kon) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tl, sayacta = id === 'sayac';
  const hp = ayakta(HK, { expr: IF.rahat }), np = ayakta(NC, { expr: IF.tebessum }), dp = ayakta(DF, { expr: IF.tebessum });
  const bak = (k, hedef) => bakF(BAS[k], hedef);
  for (const [k, p] of [[HK, hp], [NC, np], [DF, dp]]) p.head.look = kon && kon !== k ? bak(k, BAS[kon]) : KAMERA;
  const hO = { heads }, nO = { heads }, dO = { heads };
  let hParmak = 0, hIsaret = null, nIsL = null, nIsR = null;

  // ——— Hikmet Bey ———
  // h1 "dokuz sanatçı": açık avuç masaya; "Dört gece": el başın yanında, dört parmak; "hep aynı yuvarlak masada": avuç yine masaya
  if (t < tm.h2 - 0.12) {
    const a = pIn(t, tm.dokuz - 0.2, tm.dort - 0.15, 0.3, 0.25), d = pIn(t, tm.dort - 0.15, tm.dokuzu, 0.25, 0.3), m = pIn(t, tm.hep - 0.1, tm.h1s + 0.4, 0.3, 0.35);
    if (a > 0.01) hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [330, 820], a), a, 'B'];
    if (d > 0.01) { hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), H.elYeri(HK, hp, 'R', 'yukari'), d), d, 'B']; hParmak = d; }
    if (m > 0.01) hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [340, 860], m), m, 'B'];
    hp.head.look = a > 0.3 || m > 0.3 ? bak(HK, [400, 1300]) : KAMERA;
    hp.expr = IF.rahat;
  } else if (t < tm.h3 - 0.12) {
    // h2: tokalaşmaları izler; "tam bir kez": işaret parmağı
    const f = pIn(t, tm.tam - 0.2, tm.h2s + 0.2, 0.28, 0.3);
    if (f > 0.01) { hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), H.elYeri(HK, hp, 'R', 'yukari'), f), f, 'B']; hParmak = f > 0.6 ? 1 : 0; }
    hp.head.look = f > 0.3 ? KAMERA : bak(HK, [540, 1300]);
  } else if (t < tm.c1 - 0.12) {
    // h3 "ikili": el başının yanında, iki parmak; "gelmesin": işaret parmağı sallanır, baş iki yana (oturanlara dokunmaz)
    const g = pIn(t, tm.ikili - 0.2, tm.yan3, 0.28, 0.28), w = W(t, tm.yan3 - 0.05, 0.3);
    if (g > 0.01) { hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), H.elYeri(HK, hp, 'R', 'yukari'), g), g, 'B']; if (g > 0.6) hParmak = 2; }
    hp.head.look = KAMERA;
    if (w > 0.01) {
      const sal = Math.sin((t - tm.yan3) * TAU * 1.7) * 22 * w;
      hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [H.elYeri(HK, hp, 'R', 'yukari')[0] + sal, H.elYeri(HK, hp, 'R', 'yukari')[1] + 10], w), w, 'B'];
      hp.head.look = [0.2 * Math.sin((t - tm.yan3) * TAU * 1.1) * w, 0.02];
      hp.expr = IF.ciddi; hParmak = w > 0.6 ? 1 : 0;
    }
  }
  if (sayacta) {
    const c0 = tm.cd0;
    hp.expr = t - c0 < 5 ? IF.dusun2 : IF.dusun;
    hp.head.look = H.iz([[c0, [0.3, 0.3]], [c0 + 2.6, [0.6, -0.1], 0.4], [c0 + 5.6, bak(HK, BAS[DF]), 0.35], [c0 + 8.2, KAMERA, 0.35]], t);
  }

  // ——— Necmi ———
  if (t >= tm.c1 - 0.12 && t < tm.d1 - 0.12) {
    // "Bu masa yuvarlak": masaya bakar; "herkesin": sol eli yanındaki (koltuk 2, sola dönük) sanatçının sırtına koyar.
    // Sola dönük oturanın sağı masanın arka yanıdır: "sağında" koltuk 1, "solunda" ön yandaki koltuk 3 ona döner (komşular kendileri gösterir)
    const o = pIn(t, tm.herkes - 0.2, tm.var + 0.5, 0.3, 0.3);
    if (o > 0.01) nO.L = [kar(H.elYeri(NC, np, 'L', 'asagi'), [1075, 1400], o), o, 'A'];
    np.head.look = H.iz([[tm.c1, KAMERA], [tm.masa, bak(NC, TC), 0.3], [tm.sag - 0.1, bak(NC, SBAS[1]), 0.3], [tm.sol - 0.1, bak(NC, SBAS[3]), 0.3], [tm.var + 0.1, KAMERA, 0.3]], t);
    np.expr = IF.merak;
  }
  if (id === 'nec2' && t < tm.q1 - 0.2) {
    // c2 tadı "Ben de yemekleri tadarım.": "yemekleri"de masadaki tabaklara bakar, "tadarım"da kameraya; sol el karnına (hafif sıvazlar)
    np.head.look = H.iz([[tm.c2 - 0.1, KAMERA], [tm.yemek2 - 0.1, bak(NC, UST(KOLTUK[2].a, 0.72)), 0.3], [tm.tadar, KAMERA, 0.3]], t);
    np.expr = IF.emin;
    const k = pIn(t, tm.yemek2 - 0.1, tm.c2s + 0.25, 0.3, 0.3);
    if (k > 0.01) {
      const ne = H.eklem(NC, np, 'neck'), pe = H.eklem(NC, np, 'pelvis'), kr = [lerp(ne[0], pe[0], 0.7) + 10 + 6 * Math.sin((t - tm.tadar) * TAU * 1.6) * W(t, tm.tadar, 0.2), lerp(ne[1], pe[1], 0.7)];
      nO.L = [kar(H.elYeri(NC, np, 'L', 'asagi'), kr, k), k, 'A'];
    }
  }
  if (id === 'nec2' && t >= tm.q1 - 0.2) {
    // q1 "Defne, bu dokuz sanatçıyı … nasıl oturtacaksın?": Defne'ye seslenir, ona bakar; "nasıl"da avucu Defne'ye açılır
    np.head.look = bak(NC, BAS[DF]);
    const g = pIn(t, tm.nasil - 0.25, tm.q1s + 0.5, 0.3, 0.3);
    if (g > 0.01) nO.R = [kar(H.elYeri(NC, np, 'R', 'asagi'), [np.x + 120, BAS[NC][1] + 190], g), g, 'B'];
    np.expr = IF.merak;
  }
  if (sayacta) {
    const c0 = tm.cd0;
    np.expr = IF.dusun;
    np.head.look = H.iz([[c0, [-0.4, 0.3]], [c0 + 3.2, bak(NC, BAS[DF]), 0.4], [c0 + 6.4, [-0.5, 0.2], 0.4], [c0 + 8.6, KAMERA, 0.35]], t);
  }

  // ——— Defne: solda boş not panosu (sol el), sağda kalem ———
  let pano = H.elYeri(DF, dp, 'L', 'gogus');
  dO.L = [pano, 1, 'A'];
  dO.R = [[dp.x + 34, BAS[DF][1] + 250], 1, 'A'];
  if (id === 'def' || id === 'buldum') {
    // d1 "Oturma planı benden.": panoya bakar, sonra kameraya; "benden"de baş sallar
    dp.expr = IF.kararli;
    dp.head.look = H.iz([[tm.d1 - 0.1, [-0.35, 0.45]], [tm.benden - 0.05, KAMERA, 0.3]], t);
    H.onayla(dp, t, tm.benden + 0.05, 1, 0.4);
    if (id === 'buldum') { dp.expr = IF.gulus; dp.head.look = KAMERA; dp.y -= H.buldumHop(t, tm.buldum, 46); }
  }
  if (id === 'nec2' && t < tm.q1 - 0.1) {
    // c2: Necmi'ye döner, tek kaşı kalkar (söz yok)
    dp.head.look = bak(DF, BAS[NC]);
    if (t > tm.yemek2) dp.expr = IF.kas;
  }
  if (sayacta) {
    // düşünür: kalem çenesinin yanında; bakış masa, tavan, kamera (masadaki kişiler arasında sıra izlemez)
    const c0 = tm.cd0, g = W(t, c0 + 0.6, 0.4) * (1 - W(t, c0 + 8.6, 0.35));
    dp.expr = t - c0 < 4 ? IF.dusun : IF.kararli;
    dp.head.look = H.iz([[c0, [-0.4, 0.45]], [c0 + 2.2, [0.1, -0.5], 0.4], [c0 + 5.0, [-0.5, 0.35], 0.4], [c0 + 7.6, KAMERA, 0.35]], t);
    if (g > 0.01) dO.R = [kar([dp.x + 34, BAS[DF][1] + 250], [BAS[DF][0] + 58, BAS[DF][1] + 120], g), 1, 'A'];
  }

  // çizim (soldan sağa): Hikmet Bey, Necmi, Defne
  const h = oyna(K, t, tl, HK, hp, hO);
  if (hParmak > 0.6 && t < tm.h2 - 0.12) h.parmak('R', 4, { yon: -Math.PI / 2, toplam: 4 });
  else if (hParmak === 2) h.parmak('R', 2, { yon: -Math.PI / 2, toplam: 2 });
  else if (hParmak > 0.6) h.parmak('R', 1, { yon: -Math.PI / 2 });
  if (hIsaret) h.isaret('R', hIsaret);
  const n = oyna(K, t, tl, NC, np, nO);
  if (nIsL) n.isaret('L', nIsL);
  if (nIsR) n.isaret('R', nIsR);
  const d = oyna(K, t, tl, DF, dp, dO);
  pano = d.handL;
  notPanosu(K, pano);
  d.tut('L');
  kalem(K, d.handR, sayacta ? -2.2 : -0.9);
  d.tut('R');
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem(DF, dp, 'head'), { son: tm.proof });
}
function notPanosu(K, [x, y]) {
  K.rect(x - 20, y - 120, 150, 200, '#A8743F', LW * 0.7, 10);
  K.rect(x - 6, y - 104, 122, 170, PAL.cream, LW * 0.4, 4);
  K.rect(x + 25, y - 132, 60, 26, '#8FA093', LW * 0.6, 6);
}
function kalem(K, [x, y], a) {
  const { ctx } = K;
  ctx.save(); ctx.translate(x, y); ctx.rotate(a);
  K.rect(-6, -10, 90, 13, '#2F7F7A', LW * 0.5, 4);
  K.poly([[84, -10], [100, -3.5], [84, 3]], '#E9D2A8', LW * 0.4);
  ctx.restore();
}
