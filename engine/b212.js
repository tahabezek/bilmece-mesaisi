// Bölüm 212 · AÇILMASI İMKÂNSIZ KASA (v4 "hikâye" dili, şartlı bilmece, cevapsız tasarım; storyboard: hikayeler/bolum_212_v5.md).
// Logline: Hikmet Bey (şirket sahibi) kasaya dört şart koyar; çilingir Necmi Usta kilit ve anahtarla bu şartları tutturmak zorundadır.
// Kurgu: tek mekân (ofis). Solda bekleyen dört çalışan, ortada eski çelik kasa (Hikmet Bey kasanın arkasında, eli üstünde),
// sağda çilingir tezgâhı. Dört şart kasanın önünde oynanır: Defne tek başına çevirir, çark takılır; yanına bir çalışan gelir,
// kapak açılır; iki çalışan dener, takılır; üçüncü gelir, açılır. Sonra tezgâh: kilit yığını ve anahtar tomarı.
// GÖSTERME (belge, bağlayıcı):
//  · Kasaya takılmış kilit YOK: dört gösterimde kapak düz, yalnız çark var (şartlar Hikmet Bey'in isteği olarak oynanır).
//  · 7 sayısı, sayılabilir kilit dizisi, kişilerin elinde sayılabilir anahtar, ikili eşleşme şeması, dağıtım tablosu YOK.
//    Tezgâhtaki yığın 29 asma kilit, üst üste ve düzensiz (sayılamaz); anahtar tomarı 13 anahtar, üst üste.
//  · Gösterimlerde kimse özel değil: müdürün yanına gelen Ç3; ikili Ç1 + Ç4; üçlü Ç1 + Ç4 + Ç2.
//  · Ok, ✓/✗, renk vurgusu, hesap yok. Kasa "olmaz"ı çarkın takılmasıyla, "olur"u kapağın açılmasıyla söyler.
// Sessiz figüranlar (`b212_` öneki; kartlar burada türetilir, cast.js'e dokunulmaz): dört çalışan ve Necmi'nin önlüklü hâli.
// Her kare t'nin saf fonksiyonudur; Math.random yok (tohum: mulberry32); anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Karakter kartları (dondurulmuş) ═══════════════════════════
const HK = 'hikmet', DF = 'defne', NC = 'b212_usta', C = ['b212_c1', 'b212_c2', 'b212_c3', 'b212_c4'];
if (!H.CARDS[NC]) {
  const d = H.CARDS.defne, g = H.CARDS.genc, hk = H.CARDS.hikmet, nc = H.CARDS.necmi;
  // Necmi Usta: Necmi'nin kendisi (aynı oran, yüz, saç, hırka kolları) + çilingir önlüğü (gövde deri kahve #8C5C36).
  H.CARDS[NC] = { ...nc, key: NC, torso: { ...nc.torso, color: '#8C5C36', shade: '#74492A' }, features: nc.features.filter(f => f !== 'cardigan') };
  // Ç1 · uzun, ince genç adam; petrol yeşili kazak, siyah dik saç
  H.CARDS[C[0]] = {
    ...g, key: C[0], name: 'Çalışan 1', role: 'çalışan (figüran)', seed: 2121,
    torso: { ...g.torso, color: '#2F7F7A', shade: '#256763' }, arm: { ...g.arm, color: '#2F7F7A', shade: '#256763' },
    leg: { ...g.leg, color: '#4A4F57', shade: '#383C42' }, shoe: { ...g.shoe, color: '#2A1E17' },
    hair: '#1F1A17', features: ['hairSpiky', 'cardigan'],
  };
  // Ç2 · topuzlu kadın; açık mavi gömlek, koyu saç, kedi gözlük
  H.CARDS[C[1]] = {
    ...d, key: C[1], name: 'Çalışan 2', role: 'çalışan (figüran)', seed: 2122,
    head: { w: 0.88, h: 0.98, ear: 0.11 },
    torso: { ...d.torso, color: '#9CC0D2', shade: '#80A6BA' }, arm: { ...d.arm, color: '#9CC0D2', shade: '#80A6BA' },
    leg: { ...d.leg, color: '#5A4A3A', shade: '#463A2D' }, shoe: { ...d.shoe, color: '#2A1E17' },
    skin: '#E3B48E', skinShade: '#C9966E', hair: '#2B211C', features: ['bun', 'lashes', 'cardigan', 'glassesCat'],
  };
  // Ç3 · geniş gövdeli adam; bordo kazak, kahve saç, kalın bıyık
  H.CARDS[C[2]] = {
    ...hk, key: C[2], name: 'Çalışan 3', role: 'çalışan (figüran)', seed: 2123,
    head: { w: 0.92, h: 1.0, ear: 0.12 },
    torso: { ...hk.torso, belly: 0.1, color: '#8E3B3B', shade: '#742E2E' }, arm: { ...hk.arm, color: '#8E3B3B', shade: '#742E2E' },
    leg: { ...hk.leg, color: '#3A3F48', shade: '#2D3138' },
    skin: '#D9A27A', skinShade: '#C08760', hair: '#5A4030', eyes: { gap: 0.33, w: 0.18, h: 0.21, y: 0.04 },
    features: ['hairSlick', 'mustacheThick', 'cardigan'],
  };
  // Ç4 · uzun sarı saçlı kadın; yeşil hırka
  H.CARDS[C[3]] = {
    ...d, key: C[3], name: 'Çalışan 4', role: 'çalışan (figüran)', seed: 2124,
    torso: { ...d.torso, color: '#5E8A4A', shade: '#4B713A' }, arm: { ...d.arm, color: '#5E8A4A', shade: '#4B713A' },
    leg: { ...d.leg, color: '#3A3F48', shade: '#2D3138' }, shoe: { ...d.shoe, color: '#E9E4D8' },
    skin: '#F1CDAE', skinShade: '#D9B08E', hair: '#C99A4A', features: ['hairLong', 'lashes', 'cardigan'],
  };
}
const SC = { [HK]: 250, [DF]: 245, [NC]: 225, [C[0]]: 230, [C[1]]: 238, [C[2]]: 232, [C[3]]: 242 };

// Ağzı kapalı ifadeler (yalnız konuşanın ağzı oynar)
const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  emin: { brow: 0.09, browTilt: -0.08, eye: 1.06, pupil: 0.9, curve: 0.34, open: 0, w: 0.95 },
  sinsi: { brow: 0.08, browTilt: 0.06, eye: 0.8, pupil: 1, curve: 0.42, open: 0, w: 1.0 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.9, pupil: 1, curve: 0.46, open: 0, w: 1.0 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  zor: { brow: -0.02, browTilt: 0.42, eye: 0.62, pupil: 1, curve: -0.3, open: 0, w: 1.0 },
  suphe: { brow: 0.02, browTilt: 0.3, eye: 0.75, pupil: 1, curve: -0.1, open: 0, w: 0.8 },
  hayret: { brow: 0.13, browTilt: -0.1, eye: 1.28, pupil: 0.75, curve: 0.04, open: 0, w: 0.7 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  dusun2: { brow: 0.05, browTilt: 0.25, eye: 0.9, pupil: 1, curve: -0.06, open: 0, w: 0.8 },
};

// ═══════════════════════════ Ölçüler (dünya) ═══════════════════════════
const FL = 1500;
const KS = { x: 600, y: 1030, w: 360, h: 452 };                       // kasa gövdesi
const KP = { x: KS.x + 24, y: KS.y + 24, w: KS.w - 48, h: KS.h - 50 };  // kapak (menteşe sağda)
const CARK = [KP.x + KP.w * 0.46, KP.y + KP.h * 0.52], CR = 66;        // çark (kapağın üstünde; tek kol budur)
const X = { hik: 900, on: 545, iki: 370, uc: 195, defSoru: 640, necIlk: 1200, necTez: 1590, necSay: 1150 };
const LX = [-790, -575, -360, -145];                                  // bekleyen dört çalışan
const TZ = { x0: 1270, x1: 1860, y: 1235 };                           // tezgâh
const ISIK = { ...M.ISIK.gunduz };

// ═══════════════════════════ Nesneler ═══════════════════════════
// Asma kilit (merkez gövdenin ortası). acik 0..1: halka bir bacağından kalkar. Düz renk; parlama yok.
const KILIT_RENK = [['#C9A64A', '#A98A36'], ['#9BA4A6', '#7E8789'], ['#B8643A', '#9A4F2B'], ['#D9B45A', '#B8963F'], ['#7F8C8E', '#657173']];
function kilitCiz(K, [x, y], { k = 1, rot = 0, renk = 0, acik = 0 } = {}) {
  const { ctx } = K, [c1, c2] = KILIT_RENK[renk % KILIT_RENK.length];
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  const kalk = 16 * acik;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-15, -14); ctx.lineTo(-15, -30 - kalk); ctx.arc(0, -30 - kalk, 15, Math.PI, 0); ctx.lineTo(15, -16 - kalk * 1.0);
  ctx.lineWidth = 15; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 7; ctx.strokeStyle = '#C5CBCB'; ctx.stroke();
  K.rect(-27, -18, 54, 46, c1, LW * 0.7, 9);
  K.rect(-27, 12, 54, 16, c2, 0, 0); K.rect(-27, -18, 54, 46, null, LW * 0.7, 9);
  K.circ(0, 0, 6, INK, 0); K.rect(-2.5, 0, 5, 13, INK, 0, 2);
  ctx.restore();
}
// Yığın: 29 kilit, tohumlu, üst üste (satır ya da dizi okunmaz). Taban tezgâhın üstü.
const YIGIN = (() => {
  const r = H.mulberry32(212), out = [], x0 = 1296, w = 184, taban = TZ.y - 22;
  for (let i = 0; i < 29; i++) {
    const u = r(), tepe = 1 - Math.abs(u - 0.5) * 2, yuk = r() * (18 + 118 * Math.sqrt(tepe));
    out.push({ p: [x0 + u * w, taban - yuk], rot: (r() - 0.5) * 2.2, renk: Math.floor(r() * 5), k: 0.92 + r() * 0.2 });
  }
  return out.sort((a, b) => a.p[1] - b.p[1]);
})();
function yiginCiz(K) { for (const q of YIGIN) kilitCiz(K, q.p, q); }
// Tek anahtar: bas noktasından aci yönünde (0 = aşağı). boy: toplam uzunluk
function anahtarCiz(K, [x, y], aci, renk = '#C9A64A', boy = 78) {
  const { ctx } = K;
  ctx.save(); ctx.translate(x, y); ctx.rotate(aci); ctx.lineCap = 'round';
  K.line(0, 16, 0, boy, 13, INK); K.line(0, 16, 0, boy, 6, renk);
  K.rect(0, boy - 26, 13, 9, renk, LW * 0.5, 2); K.rect(0, boy - 12, 10, 8, renk, LW * 0.5, 2);
  K.circ(0, 10, 15, renk, LW * 0.6); K.circ(0, 8, 5, INK, 0);
  ctx.restore();
}
// Anahtar tomarı: halka + 13 anahtar, üst üste yelpaze (sayılamaz). sal: sallanma açısı (rad)
const TOMAR = (() => { const r = H.mulberry32(2120); return Array.from({ length: 13 }, (_, i) => ({ a: (i / 12 - 0.5) * 2.0 + (r() - 0.5) * 0.16, boy: 64 + r() * 22, renk: ['#C9A64A', '#9BA4A6', '#B8643A', '#D9B45A'][Math.floor(r() * 4)], g: 0.6 + r() * 0.6, sira: r() })).sort((a, b) => a.sira - b.sira); })();
function tomarCiz(K, [x, y], sal = 0, haric = false) {
  const { ctx } = K;
  ctx.beginPath(); ctx.arc(x, y + 4, 27, 0, TAU); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = '#B9BDB6'; ctx.stroke();
  TOMAR.forEach((q, i) => { if (haric && i === 0) return; anahtarCiz(K, [x + Math.sin(q.a) * 20, y + 26 + Math.cos(q.a) * 6], q.a * 0.75 + sal * q.g, q.renk, q.boy); });
}
// Alet çantası (deri; ağzı açık, saplı). p = tabanın ortası
function cantaCiz(K, [x, y], sap = 0) {
  const { ctx } = K;
  K.line(x - 30, y - 118, x - 36, y - 78, 9, '#5A6068'); K.rect(x - 38, y - 150, 16, 36, '#C2412F', LW * 0.5, 5);          // tornavida
  K.line(x + 18, y - 126, x + 22, y - 80, 9, '#8A8F8C'); K.line(x + 34, y - 122, x + 26, y - 80, 9, '#8A8F8C');           // pense
  ctx.beginPath(); ctx.moveTo(x - 70, y - 84); ctx.lineTo(x + 70, y - 84); ctx.lineTo(x + 82, y); ctx.lineTo(x - 82, y); ctx.closePath(); K.fs('#8C5C36', LW * 0.8);
  K.rect(x - 76, y - 92, 152, 20, '#74492A', LW * 0.7, 6);
  K.rect(x - 12, y - 58, 24, 18, PAL.mustard, LW * 0.5, 4);
  ctx.beginPath(); ctx.moveTo(x - 44, y - 90); ctx.quadraticCurveTo(x, y - 150 - sap, x + 44, y - 90); ctx.lineWidth = 15; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 7; ctx.strokeStyle = '#5A3A22'; ctx.stroke();
}
// Kasa: eski çelik, perçinli. ang: çarkın açısı (rad), acik: kapak 0..1 (menteşe sağda, izleyiciye doğru açılır), sx: sarsıntı (px)
function kasaCiz(K, { ang = 0, acik = 0, sx = 0 } = {}) {
  const { ctx } = K, { x, y, w, h } = KS;
  ctx.save(); ctx.translate(sx, 0);
  K.rect(x + 26, y + h - 4, 60, 24, '#3F4A4E', LW * 0.8, 5); K.rect(x + w - 86, y + h - 4, 60, 24, '#3F4A4E', LW * 0.8, 5);
  K.rect(x, y, w, h, '#5E6B70', LW, 16);
  K.rect(x, y, w, 20, '#6F7D82', 0, 0); K.rect(x, y, w, h, null, LW, 16);
  const pr = (px, py) => K.circ(px, py, 5.5, '#8E9A9E', 2.5);
  for (let i = 0; i < 9; i++) { pr(x + 24 + i * (w - 48) / 8, y + 12); pr(x + 24 + i * (w - 48) / 8, y + h - 13); }
  for (let i = 1; i < 10; i++) { pr(x + 12, y + 12 + i * (h - 25) / 10); pr(x + w - 12, y + 12 + i * (h - 25) / 10); }
  const P = KP;
  if (acik > 0.004) {   // iç: koyu, iki raf, dosyalar ve para torbası
    K.rect(P.x, P.y, P.w, P.h, '#1C3638', LW * 0.8, 4);
    for (const ry of [P.y + P.h * 0.36, P.y + P.h * 0.7]) K.rect(P.x + 4, ry, P.w - 8, 12, '#3F4A4E', 3, 2);
    [['#C2412F', 22], ['#E9E4D8', 18], ['#D9A13B', 24], ['#9CC0D2', 20]].reduce((ax, [c, bw]) => { K.rect(ax, P.y + P.h * 0.36 - 84, bw, 84, c, 3, 3); return ax + bw + 3; }, P.x + 22);
    K.ell(P.x + 92, P.y + P.h * 0.7 - 34, 44, 36, '#C9B27E', 3); K.rect(P.x + 76, P.y + P.h * 0.7 - 84, 32, 20, '#C9B27E', 3, 6); K.line(P.x + 74, P.y + P.h * 0.7 - 64, P.x + 110, P.y + P.h * 0.7 - 64, 5, '#8C5C36');
    K.rect(P.x + 30, P.y + P.h - 62, 150, 22, '#E9E4D8', 3, 3); K.rect(P.x + 40, P.y + P.h - 40, 150, 22, '#D8D0BE', 3, 3);
  }
  const a = clamp01(acik) * 78 * Math.PI / 180, cs = Math.cos(a), sk = Math.sin(a), xh = P.x + P.w, xf = xh - P.w * cs;
  K.poly([[xh, P.y], [xf, P.y - 30 * sk], [xf, P.y + P.h + 36 * sk], [xh, P.y + P.h]], H.mixHex('#72808A', INK, 0.16 * sk), LW);
  if (sk > 0.05) K.poly([[xf, P.y - 30 * sk], [xf - 30 * sk, P.y - 30 * sk + 12], [xf - 30 * sk, P.y + P.h + 36 * sk - 12], [xf, P.y + P.h + 36 * sk]], '#4C585D', LW * 0.8);
  const q = (u, v) => [xh - P.w * cs * (1 - u), P.y + P.h * v + (v - 0.45) * 66 * sk * (1 - u)];   // kapak yüzünde nokta (u: serbest kenardan 0..1)
  ctx.beginPath(); for (const [u, v] of [[0.08, 0.06], [0.92, 0.06], [0.92, 0.94], [0.08, 0.94]]) { const p = q(u, v); ctx.lineTo(p[0], p[1]); } ctx.closePath(); ctx.lineWidth = 5; ctx.strokeStyle = '#5A676C'; ctx.stroke();
  for (const v of [0.2, 0.8]) { const p = q(1, v); K.rect(p[0] - 9, p[1] - 30, 22, 60, '#3F4A4E', LW * 0.7, 5); }
  // çark (üç kollu; pirinç)
  const cc = q((CARK[0] - P.x) / P.w, (CARK[1] - P.y) / P.h);
  ctx.save(); ctx.translate(cc[0], cc[1]); ctx.scale(Math.max(0.08, cs), 1 + 0.12 * sk); ctx.rotate(ang); ctx.lineCap = 'round';
  K.circ(0, 0, 30, '#3F4A4E', LW * 0.7);
  for (let i = 0; i < 3; i++) { const b = i * TAU / 3 - Math.PI / 2, ex = Math.cos(b) * CR, ey = Math.sin(b) * CR; K.line(0, 0, ex, ey, 19, INK); K.line(0, 0, ex, ey, 10, '#C9A64A'); }
  ctx.beginPath(); ctx.arc(0, 0, CR, 0, TAU); ctx.lineWidth = 21; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = '#C9A64A'; ctx.stroke();
  for (let i = 0; i < 3; i++) { const b = i * TAU / 3 - Math.PI / 2; K.circ(Math.cos(b) * CR, Math.sin(b) * CR, 11, '#D9B45A', LW * 0.6); }
  K.circ(0, 0, 15, '#C9A64A', LW * 0.7);
  ctx.restore();
  ctx.restore();
}
const carkTut = ang => [CARK[0] + Math.cos(Math.PI + ang) * CR, CARK[1] + Math.sin(Math.PI + ang) * CR];
// Tezgâh: çilingir tezgâhı (üstü + çekmeceli gövde), sağ ucunda mengene
function tezgahCiz(K) {
  const { x0, x1, y } = TZ;
  K.rect(x0 + 24, y + 30, x1 - x0 - 48, FL - y - 30, '#8A5A33', LW, 4);
  for (const [dx, dw] of [[44, 240], [306, 240]]) { K.rect(x0 + dx, y + 62, dw, 78, '#A8743F', LW * 0.7, 6); K.circ(x0 + dx + dw / 2, y + 101, 10, PAL.mustard, LW * 0.6); K.rect(x0 + dx, y + 162, dw, 78, '#A8743F', LW * 0.7, 6); K.circ(x0 + dx + dw / 2, y + 201, 10, PAL.mustard, LW * 0.6); }
  K.rect(x0, y, x1 - x0, 34, '#B98A56', LW, 6);
}
// Arkadaki alet panosu (tezgâhın üstünde, duvarda)
function panoCiz(K) {
  K.rect(1640, 900, 330, 250, '#C9B796', LW * 0.8, 6);
  K.line(1700, 940, 1700, 1090, 12, '#5A6068'); K.rect(1672, 930, 56, 30, '#5A6068', LW * 0.6, 4);                       // çekiç
  K.line(1790, 945, 1790, 1100, 9, '#8A8F8C'); K.rect(1778, 1040, 24, 70, '#C2412F', LW * 0.5, 6);                       // eğe
  K.line(1880, 945, 1880, 1100, 9, '#8A8F8C'); K.rect(1868, 1040, 24, 70, '#D9A13B', LW * 0.5, 6);
}
function oda(K, t) {
  M.oda(K, { x0: -1900, x1: 2900, isik: ISIK, duvar: 'cizgili', zemin: 'ahsap' });
  M.pencere(K, -640, 800, 340, 300, { isik: ISIK, t, manzara: 'istanbul', marti: true });          // döngü: martı
  M.duvarSaati(K, 722, 852, 46, 10.2 + t / 60, t);                                                  // döngü: saniye ibresi
  K.ell(560, 1640, 520, 92, '#C9603A', LW * 0.7); K.ell(560, 1640, 446, 66, '#E9C46A', 0); K.ell(560, 1640, 446, 66, null, 5); K.ell(560, 1640, 360, 44, '#C9603A', 4);   // halı
  panoCiz(K);
}

// ═══════════════════════════ Sayaç ve soru panosu (206 düzeni) ═══════════════════════════
function sayac(K, t, t1, y, dur = 10) {
  const t0 = t1 - dur;
  if (t < t0 - 0.05 || t >= t1) return;
  const { ctx } = K, inU = H.spring(t - (t0 - 0.05), H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, t1 - 0.3, 0.3));
  const left = Math.max(0, t1 - t), n = Math.min(dur, Math.ceil(left - 1e-6)), since = 1 - (left % 1 || 1);
  const pulse = 1 + 0.16 * (1 - ease.enter(clamp01(since / 0.35))), hot = n <= 3, r = 46;
  ctx.font = '900 50px Rubik'; const bw = ctx.measureText('SEN DE DÜŞÜN!').width + 44, tw = bw + 2 * r + 24, x0 = 505 - tw / 2;
  ctx.save(); ctx.translate(505, y); ctx.scale(inU * out, inU * out); ctx.translate(-505, -y);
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
    if (q.ilk) { K.circ(x0 + pad + 22, y - 16, 24, PAL.mustard, LW * 0.6); K.text(String(q.i + 1), x0 + pad + 22, y - 4, 32, INK, 900); }
    ctx.font = `700 ${fs}px Rubik`; ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.fillText(q.o, x0 + pad + num, y);
    ctx.restore(); y += lh;
  });
  ctx.restore();
}

// ═══════════════════════════ build ═══════════════════════════
const on = (key, x, o = {}) => H.kisi(key, { x, s: SC[key], ...POZ.dur, ...o, head: { tilt: 0, look: [0, 0.02], ...(o.head || {}) } });
const yan = (key, x, o = {}) => H.kisi(key, { view: 'side', facing: 1, x, s: SC[key], ...o });
const BAS = { [HK]: H.eklem(HK, on(HK, X.hik), 'head'), [DF]: H.eklem(DF, on(DF, X.defSoru), 'head') };
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    h1: T('h1'), dort: T('h1:8'), h1s: T('h1>'),
    h2: T('h2'), h2kasayi: T('h2:3'), h2tek: T('h2:4'), h2s: T('h2>'),
    h3: T('h3'), h3dort: T('h3:1'), h3herhangi: T('h3:3'), h3s: T('h3>'),
    h4: T('h4'), h4iki: T('h4:1'), h4mudur: T('h4:3'), h4s: T('h4>'),
    h5: T('h5'), h5bir: T('h5:2'), h5mudur: T('h5:5'), h5s: T('h5>'),
    c1: T('c1'), anahtar: T('c1:2'), isted: T('c1:5'), her: T('c1:7'), acar: T('c1:12'), kasa: T('c1:13'), c1s: T('c1>'),
    herkes: T('c1b'), kendi: T('c1b:2'), kullanir: T('c1b:5'), c1bs: T('c1b>'),
    q1: T('q1'), q1kac: T('q1:5'), q1s: T('q1>'), q2: T('q2'), q2kime: T('q2:1'), q2s: T('q2>'),
  };
  // gösterimler
  tm.f1 = T('h2:6') + 0.05;                    // Defne tek başına: çark takılır
  tm.ac2 = T('h3:6') + 0.5;                    // Defne + bir çalışan: kapak açılır
  tm.f3 = T('h4:5') + 0.05;                    // iki çalışan: çark takılır
  tm.ac4 = T('h5:8') + 0.35;                   // üç çalışan: kapak açılır
  tm.k = { d1: tm.h2 - 0.3, sira: tm.h3 - 0.2, d2: T('h3:4') - 0.03, d3: tm.h4 - 0.3, tez: tm.c1 - 0.3, iki: tm.q2 - 0.25 };
  const KAM = {
    acilis: [1.1, 975, 1132],
    d1: [1.22, 740, 1095],
    sira: [1.0, -467, 1212],
    d2: [1.15, 660, 1116],
    d3: [1.18, 665, 1107],
    d4: [1.02, 520, 1162],
    tez: [1.36, 1545, 1204], tez2: [1.46, 1565, 1190], tez3: [1.4, 1535, 1196],
    iki: [1.4, 770, 1051],
    sayac: [1.0, 905, 780],
  };
  const film = H.sahneler([
    { id: 'acilis', t0: 0, cam: [[0, ...KAM.acilis]], itme: [1.04, 420, 900] },
    { id: 'd1', t0: tm.k.d1, cam: [[0, ...KAM.d1]], itme: [1.03, 500, 900] },
    { id: 'sira', t0: tm.k.sira, cam: [[0, ...KAM.sira]], itme: [1.03, 540, 900] },
    { id: 'd2', t0: tm.k.d2, cam: [[0, ...KAM.d2]], itme: [1.03, 500, 900] },
    { id: 'd3', t0: tm.k.d3, cam: [[0, ...KAM.d3], [tm.h5 - 0.35, ...KAM.d4]] },
    { id: 'tez', t0: tm.k.tez, cam: [[0, ...KAM.tez], [tm.her - 0.2, ...KAM.tez2], [tm.kasa - 0.15, ...KAM.tez], [tm.q1 - 0.25, ...KAM.tez3]] },
    { id: 'iki', t0: tm.k.iki, cam: [[0, ...KAM.iki]], itme: [1.03, 505, 860] },
    { id: 'sayac', t0: cd0, cam: [[0, ...KAM.sayac]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, 1.05, 905, 800]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/zoom|aynı hedef|sert kesme sayısı/.test(w)) console.error('sahne uyarısı: ' + w);
  // dudak: Necmi'nin satırları önlüklü kartla oynar. Altyazı: c1 üç parçada (şart cümleleri ayrı ayrı okunur)
  const tlD = { ...tl, lines: tl.lines.map(l => l.who === 'necmi' ? { ...l, who: NC } : l) };
  const c1 = tl.L.c1, kw = c1.text.split(' ');
  const parca = (id, a, b, t1) => ({ ...c1, id, text: kw.slice(a, b).join(' '), words: c1.words.slice(a, b), t0: a ? c1.words[a].t0 : c1.t0, t1 });
  const tlS = { ...tl, lines: tl.lines.flatMap(l => l.id !== 'c1' ? [{ ...l }] : [parca('c1', 0, 7, c1.words[7].t0 - 0.1), parca('c1x', 7, 13, c1.words[13].t0 - 0.1), parca('c1y', 13, 18, c1.t1)]) };
  for (const l of tlS.lines) { if (l.id === 'h3') continue; const k = film.kesmeler.find(c => c > l.t0 + 0.1 && c < l.t1 + 0.35); if (k) l.t1 = Math.min(l.t1, k - 0.32); }
  return { tm, film, tl, tlD, tlS, tlA: { ...tl, lines: [] }, KAM };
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
    if (sc.id === 'sayac') itme(cam, clamp01((t - tm.cd0) / 10), 1.06, 520, 1180);
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    if (id === 'sayac') sorular(K, t, tm, ep.sorular || [], B.top + 106);
    if (t < tm.end && !(t >= tm.cd0 - 0.05 && t < tm.buldum - 0.05))
      H.altyazi(K, S.tlS, t, B.cam, B.heads, { y: id === 'tez' ? 1290 : id === 'acilis' ? 1280 : 1290, kuyruksuz: id === 'sira' });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

const bakF = (h, q, kx = 380, ky = 420) => [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / kx)), Math.max(-0.3, Math.min(0.55, (q[1] - h[1]) / ky))];
const KAMERA = [0, 0.02];
// Kasanın önünde yandan duran kişi (yüzü kasaya). el: [hedef, w] → yakın kol uzanır
function yandan(K, t, key, x, { el = null, expr = IF.notr, lean = 0 } = {}) {
  const p = yan(key, x, { expr, lean });
  const r = oyna(K, t, null, key, p, el && el[1] > 0.01 ? { R: [el[0], el[1], 'A'] } : {});
  return { r, p, tut: () => { if (el && el[1] > 0.6) r.tut('R'); } };
}
function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, u10 = t - tm.cd0;
  oda(K, t);

  // ——— kasanın durumu (her gösterim kesmeyle başlar: kapak kapalı) ———
  let ang = 0, acik = 0, sx = 0;
  const takil = (tDene, tF) => { ang = 0.3 * (W(t, tDene, 0.22) - W(t, tF + 0.3, 0.3)) + 0.1 * H.sars(t, tF, 0.45, 10); sx = 4 * H.sars(t, tF, 0.4, 12); };
  const acil = (tDene, tA) => { ang = 0.3 * W(t, tDene, 0.22) + 3.6 * ease.state(seg(t, tA - 0.45, 0.5)); acik = ease.enter(seg(t, tA, 0.6)); };
  if (id === 'acilis') { ang = 0.07 * H.sars(t, 0.32, 0.5, 9); sx = 3 * H.sars(t, 0.32, 0.35, 12); }
  if (id === 'd1') takil(tm.h2tek, tm.f1);
  if (id === 'd2') acil(tm.h3s - 0.86 + 0.0, tm.ac2);
  if (id === 'd3') { if (t < tm.h5 - 0.3) takil(tm.h4mudur, tm.f3); else acil(tm.h5mudur, tm.ac4); }

  // ——— Hikmet Bey: kasanın arkasında, sol eli kasanın üstünde ———
  const hp = on(HK, X.hik, { expr: IF.emin });
  let hEl = [770, KS.y - 8], hR = null, hParmak = 0;
  if (id === 'acilis') {
    hEl = t < 0.32 ? H.dus(t, 0.16, 0.32, [770, KS.y - 86], [770, KS.y - 8]) : hEl;      // 0,3 sn'de kasaya vurur
    hp.expr = IF.sinsi; hp.head.look = t < 0.5 ? bakF(BAS[HK], [780, 1100]) : [0.6, 0.12];
    const g = pIn(t, tm.dort - 0.34, tm.h1s + 0.1, 0.28, 0.25);                           // "dört şartım": dört parmak
    if (g > 0.01) { hR = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [1040, 960], g), g, 'B']; hParmak = g; }
  } else if (/^d[1-3]$/.test(id)) {
    hp.head.look = [-0.62, 0.3]; hp.expr = IF.emin;
    for (const tt of [tm.f1 + 0.25, tm.ac2 + 0.45, tm.f3 + 0.25, tm.ac4 + 0.45]) H.onayla(hp, t, tt, 1, 0.42);
  } else if (id === 'iki' || id === 'buldum') {
    hp.expr = IF.sinsi; hp.head.look = bakF(BAS[HK], BAS[DF]);
  } else if (id === 'sayac') {
    hp.expr = IF.sinsi; hp.head.look = [0.26 * Math.sin(TAU * u10 / 3.8 + 1.1), 0.04];
    hEl = [770 + 6 * Math.sin(TAU * u10 / 2.4), KS.y - 8 - 16 * Math.max(0, Math.sin(TAU * u10 / 0.62)) ** 2];   // parmak tıkırtısı
    if (u10 > 6.2) H.onayla(hp, t, tm.cd0 + 6.3, 1, 0.5);
  }
  const hO = { heads, L: [hEl, 1, 'B'] }; if (hR) hO.R = hR;
  const h = oyna(K, t, S.tl, HK, hp, hO);
  if (hParmak > 0.5) h.parmak('R', 4 * clamp01((hParmak - 0.5) * 2.4), { yon: -Math.PI / 2, ac: 0.34, toplam: 4 });
  kasaCiz(K, { ang, acik, sx });
  h.tut('L');

  // ——— bekleyen dört çalışan (solda) ———
  if (id === 'sira') {
    const cik = tm.h3herhangi - 0.05, order = [0, 1, 3, 2];
    for (const i of order) {
      const k = C[i];
      if (i === 2 && t >= cik) { oyna(K, t, null, k, H.yuru(k, t, { t0: cik, x0: LX[2], x1: 420, hiz: 470, s: SC[k], poz: { expr: IF.tebessum } }), {}); continue; }
      const p = on(k, LX[i], { expr: IF.notr, head: { look: [0.45, 0.02] } });
      H.onayla(p, t, tm.h3dort + 0.05 + i * 0.08, 1, 0.38);
      if (t > cik + 0.15) p.head.look = [i < 2 ? 0.7 : i === 3 ? lerp(-0.6, 0.7, W(t, cik + 0.45, 0.5)) : 0.6, 0.02];
      oyna(K, t, null, k, p, {});
    }
  }

  // ——— gösterimler ———
  const cT = carkTut(ang), omuz = (key, x) => { const q = H.eklem(key, yan(key, x), 'shR'); return [q[0] - 34, q[1] + 6]; };
  if (id === 'd1') {
    const yw = { t0: tm.k.d1 - 0.25, x0: 240, x1: X.on, hiz: 430, s: SC[DF], poz: { expr: IF.emin } }, t1 = yw.t0 + (X.on - 240) / 430;
    if (t < t1) oyna(K, t, null, DF, H.yuru(DF, t, yw), {});
    else if (t < tm.f1 + 0.62) {
      const w = pIn(t, tm.h2 + 0.75, tm.f1 + 0.42, 0.3, 0.2), zor = pIn(t, tm.h2tek, tm.f1 + 0.4, 0.2, 0.2);
      const d = yandan(K, t, DF, X.on, { el: [cT, w], expr: zor > 0.5 ? IF.zor : IF.emin, lean: 7 * zor });
      d.tut();
    } else {
      const p = on(DF, X.on, { expr: IF.suphe, head: { look: [0.55, -0.12] } });
      H.omuzSilk(p, t, tm.f1 + 0.68, 0.45);
      oyna(K, t, null, DF, p, { heads });
    }
  }
  if (id === 'd2') {
    const k = C[2], yw = { t0: tm.k.d2 - 0.25, x0: 120, x1: X.iki, hiz: 430, s: SC[k], poz: { expr: IF.tebessum } }, t1 = yw.t0 + (X.iki - 120) / 430;
    const tYan = tm.k.d2 + 0.42, tOn = tm.ac2 + 0.4, dene = tm.h3s - 0.86;
    // çalışan (arkada), sonra Defne (önde)
    if (t < t1) oyna(K, t, null, k, H.yuru(k, t, yw), {});
    else if (t < tOn) { const w = pIn(t, tYan + 0.2, tm.ac2 - 0.1, 0.28, 0.2); yandan(K, t, k, X.iki, { el: [omuz(DF, X.on), w], expr: IF.tebessum, lean: 4 * w }).tut(); }
    else { const p = on(k, X.iki - 45, { expr: IF.gulus, head: { look: [0.5, 0.05] } }); H.onayla(p, t, tOn + 0.1, 1, 0.4); oyna(K, t, null, k, p, {}); }
    if (t < tYan) oyna(K, t, null, DF, on(DF, X.on, { expr: IF.tebessum, head: { look: [-0.6, 0.02] } }), { heads });
    else if (t < tOn) { const w = pIn(t, tYan + 0.05, tm.ac2 - 0.06, 0.28, 0.2); yandan(K, t, DF, X.on, { el: [cT, w], expr: IF.emin, lean: 5 * pIn(t, dene, tm.ac2, 0.2, 0.2) }).tut(); }
    else oyna(K, t, null, DF, on(DF, X.on, { expr: IF.gulus, head: { look: [0.55, -0.1] } }), { heads });
  }
  if (id === 'd3') {
    const a = C[0], b = C[3], c = C[1];
    const tYan1 = tm.h4iki - 0.1, tOn1 = tm.f3 + 0.62, tYan2 = tm.h5bir, tOn2 = tm.ac4 + 0.4;
    const yw = { t0: tm.h5 - 0.25, x0: -90, x1: X.uc, hiz: 430, s: SC[c], poz: { expr: IF.tebessum } }, t1 = yw.t0 + (X.uc + 90) / 430;
    const yanMi = (t >= tYan1 && t < tOn1) || (t >= tYan2 && t < tOn2);
    const w = Math.max(pIn(t, tYan1 + 0.1, tm.f3 + 0.42, 0.28, 0.2), pIn(t, tYan2 + 0.1, tm.ac4 - 0.08, 0.28, 0.2));
    const zor = Math.max(pIn(t, tm.h4mudur, tm.f3 + 0.4, 0.2, 0.2), pIn(t, tm.h5mudur, tm.ac4, 0.2, 0.2));
    // üçüncü (en arkada)
    if (t >= yw.t0) {
      if (t < t1) oyna(K, t, null, c, H.yuru(c, t, yw), {});
      else if (t >= tYan2 && t < tOn2) yandan(K, t, c, X.uc, { el: [omuz(b, X.iki), w], expr: IF.emin, lean: 5 * zor }).tut();
      else { const p = on(c, X.uc, { expr: t >= tOn2 ? IF.gulus : IF.tebessum, head: { look: [0.6, 0.03] } }); if (t >= tOn2) H.onayla(p, t, tOn2 + 0.16, 1, 0.4); oyna(K, t, null, c, p, {}); }
    }
    if (yanMi) {
      yandan(K, t, b, X.iki, { el: [omuz(a, X.on), w], expr: t < tOn1 && zor > 0.5 ? IF.zor : IF.emin, lean: 5 * zor }).tut();
      yandan(K, t, a, X.on, { el: [cT, w], expr: t < tOn1 && zor > 0.5 ? IF.zor : IF.emin, lean: 7 * zor }).tut();
    } else {
      const son = t >= tOn2, orta = t >= tOn1 && t < tYan2, gel = orta ? W(t, yw.t0 + 0.1, 0.3) : 0;
      const pb = on(b, X.iki, { expr: son ? IF.gulus : orta ? IF.suphe : IF.merak, head: { look: son ? [0.6, 0.03] : orta ? kar([0.6, 0], [-0.65, 0.02], gel) : [0.6, 0] } });
      const pa = on(a, X.on, { expr: son ? IF.gulus : orta ? IF.suphe : IF.merak, head: { look: son ? [0.5, -0.1] : orta ? kar([-0.6, 0.02], [-0.7, 0.02], gel) : [-0.6, 0.02] } });
      if (orta) H.omuzSilk(pa, t, tOn1 + 0.08, 0.5);
      if (son) { H.onayla(pb, t, tOn2 + 0.08, 1, 0.4); H.onayla(pa, t, tOn2, 1, 0.4); }
      oyna(K, t, null, b, pb, {}); oyna(K, t, null, a, pa, {});
    }
  }

  // ——— Defne: soru ve sayaç (kasanın önünde) ———
  if (id === 'iki' || id === 'sayac' || id === 'buldum') {
    const dp = on(DF, X.defSoru, { expr: IF.merak, head: { look: KAMERA } }), dO = { heads };
    let avuc = 0;
    if (id === 'iki') {
      avuc = pIn(t, tm.q2 + 0.02, tm.q2s + 0.1, 0.3, 0.3);                                 // iki avuç açık: "kime, nasıl?"
      if (avuc > 0.01) { const y = dp.y - 1.02 * dp.s; dO.L = [[dp.x - 0.58 * dp.s, y], avuc, 'A']; dO.R = [[dp.x + 0.58 * dp.s, y + 6], avuc, 'A']; }
      dp.head.tilt = 4 * pIn(t, tm.q2kime, tm.q2s, 0.3, 0.3);
    }
    if (id === 'sayac') {
      const ce = W(t, tm.cd0 + 0.4, 0.4);
      dp.armR = { sh: lerp(dp.armR.sh, 18, ce), el: lerp(dp.armR.el, -168, ce) };
      dp.expr = u10 < 5 ? IF.dusun : IF.dusun2;
      dp.head.look = [0.32 * Math.sin(TAU * u10 / 5.1 + 2.2), 0.02 + 0.1 * Math.sin(TAU * u10 / 2.9)];
      dp.head.tilt = 3 * Math.sin(TAU * u10 / 4.2);
    }
    if (id === 'buldum') { dp.expr = IF.gulus; dp.y -= H.buldumHop(t, tm.buldum, 46); }
    const d = oyna(K, t, S.tl, DF, dp, dO);
    if (avuc > 0.6) { d.parmak('L', 4, { yon: -Math.PI / 2 - 0.25, ac: 0.3 }); d.parmak('R', 4, { yon: -Math.PI / 2 + 0.25, ac: 0.3 }); }
    if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem(DF, dp, 'head'), { son: tm.proof, k: dp.s / 245 });
  }

  // ——— Necmi Usta ———
  if (id === 'acilis') {
    const np = on(NC, X.necIlk, { expr: IF.merak, head: { look: t < tm.h1 + 1.2 ? [-0.6, -0.1] : t < tm.dort - 0.3 ? [-0.7, 0.3] : [-0.6, -0.1] } });
    H.onayla(np, t, tm.h1s - 0.25, 2, 0.34);
    oyna(K, t, S.tlD, NC, np, { heads });
  }
  const tezde = id === 'tez', sayacta = id === 'sayac';
  let nTez = null;
  if (tezde) {
    const nx = X.necTez, np = on(NC, nx, { expr: IF.tebessum });
    // sol el: yığından bir kilit alır, kaldırır; "Kasa"da göğüs önüne getirir; soruda yeniden kaldırır
    const L0 = [nx - 74, TZ.y - 2], Ly = [1440, 1120], Lk = [nx - 172, 1078], Lg = [nx - 52, 1172], Lm = [nx - 70, TZ.y - 34];
    const eL = H.iz([[0, L0], [tm.c1 - 0.42, Ly, 0.22], [tm.c1 - 0.12, Lk, 0.4, ease.enter], [tm.her - 0.25, Lg, 0.45], [tm.kasa - 0.02, Lm, 0.45], [tm.q1kac - 0.3, Lk, 0.4, ease.enter]], t);
    const kilitVar = t >= tm.c1 - 0.2;
    // sağ el: anahtar tomarını kaldırır; bir anahtarı kilide sokar ("Her anahtar yalnız kendi kilidini açar"); "kendisine"de göğsüne bastırır
    const R0 = [nx + 96, TZ.y + 60], Rk = [nx + 158, 1052], Rg = [nx + 34, 1238], Rc = [nx + 60, 1176];
    const eR = H.iz([[0, R0], [tm.anahtar - 0.2, Rk, 0.4, ease.enter], [tm.her - 0.2, Rg, 0.45], [tm.kasa - 0.1, Rk, 0.45], [tm.kendi - 0.15, Rc, 0.4]], t);
    const sokulu = t >= tm.her + 0.25 && t < tm.kasa - 0.1;
    const acikK = ease.enter(seg(t, tm.acar, 0.16));
    const sal = 0.5 * H.sars(t, tm.anahtar + 0.15, 1.3, 2.3) + 0.4 * H.sars(t, tm.isted, 1.0, 2.6) + 0.45 * H.sars(t, tm.kasa + 0.3, 1.2, 2.3) + 0.3 * H.sars(t, tm.kendi + 0.2, 0.9, 2.6);
    np.head.look = t < tm.c1 - 0.1 ? [-0.5, 0.35] : t < tm.her - 0.15 ? KAMERA : t < tm.kasa - 0.15 ? [-0.1, 0.5] : t < tm.c1s + 0.1 ? [-0.7, 0] : KAMERA;
    np.expr = t >= tm.q1 - 0.1 ? IF.merak : IF.tebessum;
    if (t >= tm.kullanir) H.onayla(np, t, tm.kullanir + 0.05, 1, 0.42);
    np.head.tilt = 5 * pIn(t, tm.q1kac - 0.2, tm.q1s + 0.3, 0.3, 0.3);
    const n = oyna(K, t, S.tlD, NC, np, { heads, L: [eL, 1, 'B'], R: [eR, 1, 'A'] });
    nTez = { n, eL, eR, kilitVar, sokulu, acikK, sal };
  }
  tezgahCiz(K); yiginCiz(K);
  if (!tezde) cantaCiz(K, [1850, 1578]);
  if (nTez) {
    const { n, eL, eR, kilitVar, sokulu, acikK, sal } = nTez;
    cantaCiz(K, [1850, 1578]);
    const kp = [n.handL[0] + 4, n.handL[1] - 8];
    if (sokulu) { const a0 = [n.handR[0] - 4, n.handR[1] - 4], b0 = [kp[0], kp[1] + 22]; anahtarCiz(K, a0, Math.atan2(-(b0[0] - a0[0]), b0[1] - a0[1]), '#C9A64A', Math.hypot(b0[0] - a0[0], b0[1] - a0[1]) + 6); }
    if (kilitVar) { kilitCiz(K, kp, { k: 1.25, renk: 0, acik: acikK, rot: -0.06 }); n.tut('L'); }
    if (t >= tm.anahtar - 0.25) { tomarCiz(K, [n.handR[0], n.handR[1] + 4], sal, sokulu); n.tut('R'); }
  }
  if (sayacta || id === 'buldum') {
    const nx = X.necSay, np = on(NC, nx, { expr: u10 < 4.8 ? IF.dusun : IF.dusun2 });
    np.head.look = id === 'buldum' ? [-0.6, 0] : [0.34 * Math.sin(TAU * u10 / 4.4 + 0.5), 0.12 + 0.14 * Math.sin(TAU * u10 / 3.1)];
    const eL = [nx - 100, 1196 - 14 * Math.sin(TAU * u10 / 2.6) ** 2], eR = [nx + 92, 1168];
    const n = oyna(K, t, S.tlD, NC, np, { heads, L: [eL, 1, 'B'], R: [eR, 1, 'B'] });
    kilitCiz(K, [n.handL[0] + 2, n.handL[1] - 10], { k: 1.2, renk: 0, rot: 0.1 * Math.sin(TAU * u10 / 2.6) }); n.tut('L');
    tomarCiz(K, [n.handR[0], n.handR[1] + 4], 0.3 * Math.sin(TAU * u10 / 1.3)); n.tut('R');
  }
  if (heads[NC]) heads.necmi = heads[NC];
  if (!heads.necmi) heads.necmi = [X.necTez, 1009];
}
