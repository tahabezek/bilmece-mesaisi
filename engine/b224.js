// Bölüm 224 · BEŞ ÇİZGİLİ CETVEL (v4 "hikâye" dili, şartlı ölçü bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_224_v5.md).
// Logline: Hikmet Bey marangoz ustasından yalnız beş çizgisi olan ama her tam santimetreyi ölçen bir cetvel ister.
// 24 Ara 2026, kullanıcı eleştirisiyle yeniden yazıldı ("ustayı niye Necmi Bey yapıyorsun", "soru iyi anlatılmıyor"):
//  · Usta AYRI bir yan karakterdir (`b224_usta` kartı): konuşmaz; dinler, başını sallar, kaşını kaldırır, şeride çizgi çeker.
//  · Necmi Bey kendi ofis kılığıyla müşteri tarafında, Hikmet Bey'in solunda durur (c1 sorusu, n1 tadı, q2).
//  · Şartların hepsini müşteri (Hikmet Bey) söyler ve her şart oynanır; çözüm oynanmaz.
//  · Defne Hanım bu bölümde konuşmaz ve atölyede görünmez (yalnız kesimden sonraki arşiv "Buldum!" planında).
// Kurgu: tek mekân, marangoz atölyesi. Önde boydan boya tezgâh; arkasında solda Necmi Bey, ortada Hikmet Bey, sağda usta.
// Ustanın önünde çizgisiz, uzun, açık renk tahta şerit; Hikmet Bey'in önünde kendi eski sarı cetveli (örnekler onda oynanır).
// GÖSTERME (belge, bağlayıcı):
//  · Ustanın şeridinde yalnız iki UÇ çizgisi çizilebilir (h1 "ikisi cetvelin iki ucunda"). Aradaki üç çizgiden hiçbiri
//    hiçbir karede çizilmez, işaretlenmez, parmakla gösterilmez.
//  · 9 sayısı, herhangi bir çözüm yerleşimi, çizgi arası mesafe listesi, şeridin boyunu belli eden ölçü YOK.
//    Şeritte ölçü/rakam/çentik yok; eski cetvel rakamsız (yalnız santim çentikleri), sarı ve şeritten ayrı.
//    Eski cetvel şeridin yanına hiç konmaz (boy kıyaslanmasın); n1'den önce kaldırılır, sayaçta tezgâhta yoktur.
//    Sayaç rakamsız (dilim + nabız): ekranda 10→1 sayısı dolaşmaz.
//  · Ekrandaki tek rakamlar örnek şartın kendisi: "3", "6", "3 cm" (h3, eski cetvelin altında).
//  · Sayaçta kimse şeride dokunmaz, kalem şeridin üstünde gezinmez (konum ima edilmez).
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2, D2R = Math.PI / 180;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Karakter kartları ═══════════════════════════
const HK = 'hikmet', NE = 'necmi', DF = 'defne', US = 'b224_usta';
if (!H.CARDS[US]) {
  // Karakter kartı (dondurulmuş) · Usta: kırklarında marangoz; yan karakter, KONUŞMAZ. Baş = 1 U, ölçek 240 px.
  // Necmi Bey'e benzemez: gür koyu kahve dağınık saç (kel değil), kalın bıyık + çene sakalı (ince kır bıyık değil), gözlük yok,
  // esmer ten, geniş omuz, göbeksiz. Kılık: kiremit gömlek, önünde açık keten önlük (göğüslük + cep), kulağında kurşun kalem.
  // Palet: gömlek #B5533C / gölge #974330, önlük #D8C49A / cep #C4AE82, ten #C68A5E, saç #33271F, bıyık ve sakal #4A3B33.
  // Siluet: dağınık saç + sakal + göğüslük. Çizgi kalınlığı kadronunki (0,05).
  H.CARDS[US] = {
    key: US, name: 'Usta', role: 'marangoz ustası (yan karakter, konuşmaz)', seed: 2241,
    head: { w: 0.92, h: 1.0, ear: 0.12 }, neck: 0.07,
    torso: { len: 0.86, shoulder: 0.8, hip: 0.66, depth: 0.5, belly: 0.04, color: '#B5533C', shade: '#974330' },
    arm: { upper: 0.44, lower: 0.42, w: 0.2, color: '#B5533C', shade: '#974330', hand: 0.135 },
    leg: { upper: 0.42, lower: 0.4, w: 0.21, color: '#4B4A46', shade: '#3A3936' },
    shoe: { color: '#2A211B', len: 0.32, h: 0.11 },
    skin: '#C68A5E', skinShade: '#AD754C', hair: '#33271F',
    eyes: { gap: 0.33, w: 0.17, h: 0.2, y: 0.04, lid: 0.24 }, line: 0.05, idle: { blink: [2.6, 5.4] },
    features: ['hairMessy', 'mustacheThick'],
  };
}
const SC = { [HK]: 250, [NE]: 225, [DF]: 245, [US]: 240 };
const ONLUK = '#D8C49A', ONLUK2 = '#C4AE82', SAKAL = '#4A3B33';

// Ağzı kapalı ifadeler (yalnız konuşanın ağzı oynar)
const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  emin: { brow: 0.09, browTilt: -0.08, eye: 1.06, pupil: 0.9, curve: 0.34, open: 0, w: 0.95 },
  sinsi: { brow: 0.08, browTilt: 0.06, eye: 0.8, pupil: 1, curve: 0.42, open: 0, w: 1.0 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.9, pupil: 1, curve: 0.46, open: 0, w: 1.0 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  dikkat: { brow: 0.03, browTilt: 0.12, eye: 0.92, pupil: 1, curve: 0.12, open: 0, w: 0.85 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  dusun2: { brow: 0.05, browTilt: 0.25, eye: 0.9, pupil: 1, curve: -0.06, open: 0, w: 0.8 },
  kas: { brow: 0.17, browTilt: -0.14, eye: 1.12, pupil: 0.82, curve: -0.02, open: 0, w: 0.8 },   // kalkan kaş (Hikmet Bey n1'e, usta h5'e)
};

// ═══════════════════════════ Ölçüler (dünya) ═══════════════════════════
const X = { [NE]: -130, [HK]: 175, [US]: 650, [DF]: 1100 };
const TZ = { fy: 1236, ny: 1440, fx0: -620, fx1: 1560, nx0: -680, nx1: 1620, on: 210 };   // tezgâh: üst yüz (perspektif) + ön yüz
const SR = { L: 370, d: 30, th: 11, rest: [665, 1273], kalk: [650, 1176] };              // şerit: boy, üst yüz derinliği, kalınlık
const UC = SR.L / 2 - 9;                                                                   // uç çizgilerinin şerit merkezine uzaklığı
const CT = { cm: 15, n: 20, d: 18, th: 6, x0: 100, y: 1238 };                               // Hikmet Bey'in eski cetveli (rakamsız)
const KALEM = 100;                                                                          // ustanın kurşun kaleminin boyu (hep aynı)
const ISIK = { ...M.ISIK.gunduz };
const AHSAP = '#8A5A33', AHSAP2 = '#B98A56', CAM = '#E9C98E', CAM2 = '#C9A267';

// ═══════════════════════════ Nesneler ═══════════════════════════
// Tahta şerit: merkez c, açı a; cizL / cizR 0..1 (sol ve sağ UÇ çizgisinin çizilmiş oranı). Başka çizgi çizen kod yok.
function seritCiz(K, [cx, cy], a = 0, cizL = 0, cizR = 0) {
  const { ctx } = K, L = SR.L, d = SR.d, th = SR.th;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(a);
  K.poly([[-L / 2 - 4, d / 2], [L / 2 + 4, d / 2], [L / 2 + 4, d / 2 + th], [-L / 2 - 4, d / 2 + th]], CAM2, LW * 0.7);
  K.poly([[-L / 2, -d / 2], [L / 2, -d / 2], [L / 2 + 4, d / 2], [-L / 2 - 4, d / 2]], CAM, LW * 0.7);
  ctx.save(); ctx.globalAlpha = 0.28; ctx.lineCap = 'round';
  for (const [y, k] of [[-5, 0.7], [3, 1.1]]) { ctx.beginPath(); ctx.moveTo(-L / 2 + 30, y); for (let x = -L / 2 + 30; x <= L / 2 - 30; x += 20) ctx.lineTo(x, y + 1.6 * Math.sin(x * 0.031 * k + y)); ctx.lineWidth = 2; ctx.strokeStyle = '#9C7442'; ctx.stroke(); }
  ctx.restore();
  ctx.lineCap = 'round';
  for (const [sg, v] of [[-1, cizL], [1, cizR]]) if (v > 0) H.strokeLine(ctx, [sg * UC, -d / 2 + 2], [sg * UC + 4 * sg * v, -d / 2 + 2 + (d - 4) * v], 4.6, '#33363A');
  ctx.restore();
}
const seritUc = (c, a, s) => [c[0] + Math.cos(a) * s * SR.L / 2, c[1] + Math.sin(a) * s * SR.L / 2];
// Uç çizgisinin dünya noktaları (şerit tezgâhta, açı 0): [üst, alt]
const ucNokta = (c, sg) => [[c[0] + sg * UC, c[1] - SR.d / 2 + 2], [c[0] + sg * (UC + 4), c[1] + SR.d / 2 - 2]];
// Eski cetvel: sarı, rakamsız; santim çentikleri (5'te bir uzun), yarım santim kısa çentik. x0: 0 noktası. hayalet: kesikli iz
function cetvelCiz(K, x0, y, a = 0, hayalet = 0) {
  const { ctx } = K, L = CT.cm * CT.n, d = CT.d;
  ctx.save(); ctx.translate(x0, y); ctx.rotate(a);
  if (hayalet > 0) {
    ctx.globalAlpha = 0.9 * hayalet; ctx.setLineDash([12, 8]); ctx.lineWidth = 4.2; ctx.strokeStyle = '#5A3C1A'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(L, 0); ctx.lineTo(L + 4, d + CT.th); ctx.lineTo(-4, d + CT.th); ctx.closePath(); ctx.stroke();
    ctx.restore(); return;
  }
  K.poly([[-4, d], [L + 4, d], [L + 4, d + CT.th], [-4, d + CT.th]], '#C99A2E', LW * 0.6);
  K.poly([[0, 0], [L, 0], [L + 4, d], [-4, d]], '#F2C84B', LW * 0.6);
  ctx.lineCap = 'butt';
  for (let i = 1; i < CT.n * 2; i++) { const x = i * CT.cm / 2, cm = i % 2 === 0, bes = i % 10 === 0; K.line(x, 1.5, x + 0.5, (bes ? 0.62 : cm ? 0.46 : 0.26) * d, cm ? 1.6 : 1.1, INK); }
  ctx.restore();
}
const cmNokta = (x0, y, n) => [x0 + n * CT.cm + 0.3, y + 3];
// Kurşun kalem (uc: tip noktası, aci: kalemin yönü uçtan arkaya)
function kalemCiz(K, uc, aci, boy = KALEM) {
  const { ctx } = K, e = [uc[0] + Math.cos(aci) * boy, uc[1] + Math.sin(aci) * boy], m = [uc[0] + Math.cos(aci) * 13, uc[1] + Math.sin(aci) * 13];
  ctx.save(); ctx.lineCap = 'round';
  H.strokeLine(ctx, m, e, 14, INK); H.strokeLine(ctx, m, e, 9, '#E2B23A');
  H.strokeLine(ctx, uc, m, 10, INK); H.strokeLine(ctx, uc, m, 5.5, '#E9CFA4');
  K.circ(uc[0], uc[1], 2.6, '#33363A', 0);
  ctx.restore();
}
// Gönye (dekor; tezgâhta yatar)
function gonyeCiz(K, [x, y]) {
  K.poly([[x, y], [x + 118, y - 4], [x + 120, y + 10], [x + 2, y + 14]], '#9AA3A6', LW * 0.6);
  K.poly([[x - 6, y - 4], [x + 24, y - 5], [x + 26, y + 38], [x - 4, y + 40]], '#7A4A2A', LW * 0.6);
}
function cayCiz(K, x, y, t) {
  const { ctx } = K;
  K.ell(x, y, 30, 8, '#E8E2D4', LW * 0.6);
  ctx.beginPath(); ctx.moveTo(x - 15, y - 58); ctx.quadraticCurveTo(x - 17, y - 40, x - 9, y - 28); ctx.quadraticCurveTo(x - 17, y - 12, x - 12, y - 2);
  ctx.lineTo(x + 12, y - 2); ctx.quadraticCurveTo(x + 17, y - 12, x + 9, y - 28); ctx.quadraticCurveTo(x + 17, y - 40, x + 15, y - 58); ctx.closePath();
  K.fs('#B4521E', LW * 0.7);
  ctx.fillStyle = '#F2EBDD'; ctx.fillRect(x - 13, y - 56, 26, 8);
  H.buhar(K, x, y - 66, t, { k: 0.6, n: 2, ara: 18, boy: 48 });                  // döngü 1: çay buharı
}
function rendeCiz(K, x, y) {
  K.poly([[x, y], [x + 150, y - 6], [x + 160, y + 26], [x + 6, y + 32]], '#A0663A', LW * 0.7);
  K.poly([[x + 52, y - 4], [x + 92, y - 6], [x + 96, y - 40], [x + 60, y - 38]], '#6E4426', LW * 0.6);
  K.circ(x + 34, y - 6, 13, '#6E4426', LW * 0.6);
}
// talaş kıvrımları (sabit liste)
const TALAS = [[1040, 1300, 0.2], [1075, 1318, 1.4], [1012, 1336, 2.6], [760, 1392, 3.3], [610, 1404, 0.8], [648, 1418, 2.1], [-300, 1330, 1.1]];
function talasCiz(K) { const { ctx } = K; ctx.save(); ctx.lineCap = 'round'; for (const [x, y, a] of TALAS) { ctx.beginPath(); ctx.ellipse(x, y, 15, 7, a, 0.3, 5.6); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 3.6; ctx.strokeStyle = '#E7C690'; ctx.stroke(); } ctx.restore(); }

// ═══════════════════════════ Mekân: atölye ═══════════════════════════
function oda(K, t) {
  const { ctx } = K;
  M.oda(K, { x0: -1400, x1: 2400, isik: ISIK, duvar: 'duz', zemin: 'ahsap' });
  M.pencere(K, 300, 500, 250, 300, { isik: ISIK, t, manzara: 'istanbul', marti: true });          // döngü 2: martı
  // alet panosu (sağ arka): testere, çekiç, işkence. Ölçü aleti yok.
  K.rect(800, 520, 420, 250, '#C9B796', LW * 0.8, 6);
  ctx.save(); ctx.translate(40, -40);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) K.circ(792 + i * 72, 590 + j * 84, 4, '#A8987A', 0);
  K.poly([[800, 640], [960, 640], [960, 690], [820, 712]], '#A9B1B3', LW * 0.6);                 // testere ağzı
  { const p = []; for (let i = 0; i <= 14; i++) p.push([820 + i * 10, i % 2 ? 712 - i * 1.6 : 704 - i * 1.6]); ctx.save(); ctx.beginPath(); p.forEach((q, i) => i ? ctx.lineTo(...q) : ctx.moveTo(...q)); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
  K.rect(946, 626, 60, 78, '#9A5A30', LW * 0.6, 18); K.rect(962, 646, 28, 34, '#C9B796', 0, 10);   // testere sapı
  K.line(1060, 610, 1060, 760, 12, '#6E4426'); K.rect(1030, 600, 62, 34, '#5A6068', LW * 0.6, 5);   // çekiç
  K.rect(1110, 620, 16, 130, '#C2412F', LW * 0.5, 4); K.rect(1098, 620, 46, 18, '#C2412F', LW * 0.5, 4); K.rect(1098, 732, 46, 18, '#C2412F', LW * 0.5, 4);   // işkence
  ctx.restore();
  // tahta rafı (sol arka, Necmi Bey'in solunda): üst üste yatan kalaslar
  ctx.save(); ctx.translate(-200, -60);
  K.rect(-380, 760, 330, 16, AHSAP, LW * 0.7, 3);
  for (const [i, c] of ['#C99A62', '#B48552', '#D8B07A', '#A8743F'].entries()) K.rect(-370 + (i % 2) * 14, 736 - i * 24, 300 - (i % 2) * 22, 22, c, LW * 0.6, 4);
  K.rect(-380, 980, 330, 16, AHSAP, LW * 0.7, 3);
  for (const [i, c] of ['#B48552', '#D8B07A', '#C99A62'].entries()) K.rect(-360 + (i % 2) * 20, 956 - i * 24, 290 - (i % 2) * 30, 22, c, LW * 0.6, 4);
  ctx.restore();
}
function tezgahCiz(K, t) {
  const { ctx } = K, { fy, ny, fx0, fx1, nx0, nx1, on } = TZ;
  K.rect(nx0, ny, nx1 - nx0, on, AHSAP, LW, 6);
  for (const x of [-700, -200, 300, 800, 1300]) { K.rect(x, ny + 22, 220, 64, '#9C6A3C', LW * 0.6, 6); K.rect(x + 90, ny + 46, 40, 14, PAL.mustard, LW * 0.5, 6); }
  K.poly([[fx0, fy], [fx1, fy], [nx1, ny], [nx0, ny]], AHSAP2, LW);
  ctx.save(); ctx.globalAlpha = 0.32;
  for (const v of [0.28, 0.55, 0.8]) K.line(lerp(fx0, nx0, v) + 30, lerp(fy, ny, v), lerp(fx1, nx1, v) - 30, lerp(fy, ny, v), 4, '#86592E');
  ctx.restore();
  talasCiz(K);
  rendeCiz(K, -420, 1330);
  gonyeCiz(K, [905, 1318]);
  cayCiz(K, 438, 1404, t);
}
// Kapsül yolu (a → b, yarıçap r); alt yollar hep aynı yönde döner (birleşim kırpmasında delik açılmaz)
function kapsul(ctx, a, b, r) {
  const d = H.unit(a, b), n = [-d[1], d[0]], th = Math.atan2(d[1], d[0]);
  ctx.moveTo(a[0] + n[0] * r, a[1] + n[1] * r); ctx.lineTo(b[0] + n[0] * r, b[1] + n[1] * r);
  ctx.arc(b[0], b[1], r, th + Math.PI / 2, th - Math.PI / 2, true);
  ctx.lineTo(a[0] - n[0] * r, a[1] - n[1] * r);
  ctx.arc(a[0], a[1], r, th - Math.PI / 2, th + Math.PI / 2 - TAU, true);
  ctx.closePath();
}
// Karakteri oynat ve aynı pozu yeniden çizebilen fonksiyonu ver (kırpmalı katmanlar için). Poz her çağrıda kopyadan kurulur:
// yeniden çizimde uzanış ağırlıkları ikinci kez uygulanmaz.
function oynat(K, t, tl, key, p0, o) {
  const ciz = () => oyna(K, t, tl, key, structuredClone(p0), o), r = ciz();
  return { r, ciz, p: r.p };
}
// Masanın arkasındaki karakterin tezgâha uzanan ön kolu: tezgâhtan sonra yeniden çizilir (kapsül kırpması)
function kolOnde(K, C, key, yanlar) {
  const { ctx } = K, p = C.p, c = H.CARDS[key], r = (c.arm.w / 2 + c.line) * p.s, rh = (c.arm.hand + c.line * 0.5) * p.s + 0.5; let var_ = false;
  ctx.save(); ctx.beginPath();
  for (const sd of yanlar) {
    const a = H.eklem(key, p, 'el' + sd), b0 = H.eklem(key, p, 'hand' + sd);
    if (b0[1] < TZ.fy - 40) continue;
    kapsul(ctx, a, b0, r); ctx.moveTo(b0[0] + rh, b0[1]); ctx.arc(b0[0], b0[1], rh, 0, -TAU, true); ctx.closePath(); var_ = true;   // elin ötesine taşmaz: kırpmada gövde görünmesin
  }
  if (var_) { ctx.clip(); C.ciz(); }
  ctx.restore();
}
// İki kolun tamamı (omuz → dirsek → el) yeniden çizilir: önlük göğüslüğünün üstünde kalsınlar
function kolTam(K, C, key) {
  const { ctx } = K, p = C.p, c = H.CARDS[key], r = (c.arm.w / 2 + c.line) * p.s + 1, rh = (c.arm.hand + c.line) * p.s + 1;
  ctx.save(); ctx.beginPath();
  for (const sd of ['L', 'R']) {
    const a = H.eklem(key, p, 'sh' + sd), b = H.eklem(key, p, 'el' + sd), h = H.eklem(key, p, 'hand' + sd);
    kapsul(ctx, a, b, r); kapsul(ctx, b, h, r); ctx.moveTo(h[0] + rh, h[1]); ctx.arc(h[0], h[1], rh, 0, -TAU, true); ctx.closePath();
  }
  ctx.clip(); C.ciz(); ctx.restore();
}
// ——— Ustanın kostümü (kartın parçası; her planda aynı) ———
// Önlük: boyun askıları + göğüslük + cep. Gövdenin üstüne, kolların altına çizilir.
function onluk(K, p) {
  const { ctx } = K, c = H.CARDS[US], n = H.eklem(US, p, 'neck'), s = p.s, x = n[0], top = n[1] + 0.02 * s, lw = c.line * s * 0.8;
  K.poly([[x - 0.1 * s, top + 0.005 * s], [x, top + 0.115 * s], [x + 0.1 * s, top + 0.005 * s]], c.skin, lw);          // açık yaka
  for (const sg of [-1, 1]) K.poly([[x + sg * 0.13 * s, top - 0.005 * s], [x + sg * 0.2 * s, top + 0.012 * s], [x + sg * 0.215 * s, top + 0.2 * s], [x + sg * 0.15 * s, top + 0.2 * s]], ONLUK, lw);
  K.poly([[x - 0.225 * s, top + 0.17 * s], [x + 0.225 * s, top + 0.17 * s], [x + 0.31 * s, top + 0.9 * s], [x - 0.31 * s, top + 0.9 * s]], ONLUK, lw);
  K.rect(x - 0.1 * s, top + 0.3 * s, 0.2 * s, 0.17 * s, ONLUK2, lw * 0.8, 5);
  ctx.save(); ctx.setLineDash([7, 6]); K.line(x - 0.075 * s, top + 0.335 * s, x + 0.075 * s, top + 0.335 * s, 2.4, '#8C7850'); ctx.restore();
}
// Çene sakalı: favoriden çeneye inen bant (bıyıkla aynı renk). Başın çerçevesinde çizilir.
function sakal(K, p) {
  const { ctx } = K, c = H.CARDS[US], hd = H.eklem(US, p, 'head'), s = p.s, w = c.head.w / 2, h = c.head.h / 2;
  const B3 = (u, a, b, c2, d) => { const v = 1 - u; return v * v * v * a + 3 * v * v * u * b + 3 * v * u * u * c2 + u * u * u * d; };
  const dis = sg => Array.from({ length: 9 }, (_, i) => { const u = 0.62 + 0.38 * i / 8; return [sg * B3(u, 0, w * 1.12, w * 1.04, w * 0.55), B3(u, -h, -h, h * 0.55, h * 0.9)]; });
  const R = dis(1), Lq = dis(-1).reverse();
  ctx.save(); ctx.translate(hd[0], hd[1]); ctx.rotate((p.head.tilt || 0) * D2R); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(...R[0]); for (const q of R.slice(1)) ctx.lineTo(...q);
  ctx.quadraticCurveTo(0, h * 1.1, -w * 0.55, h * 0.9);
  for (const q of Lq.slice(1)) ctx.lineTo(...q);
  ctx.quadraticCurveTo(-w * 0.8, 0.335, -0.2, 0.418); ctx.lineTo(0.2, 0.418); ctx.quadraticCurveTo(w * 0.8, 0.335, R[0][0], R[0][1]);
  ctx.closePath(); ctx.fillStyle = SAKAL; ctx.fill(); ctx.lineWidth = c.line * 0.7; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.restore();
}
// Kulaktaki kalemin ucu (dünya; baş dikken) ve yönü
const KULAK_ACI = -2.0;
const kulakUc = hd => [hd[0] + 0.5 * SC[US], hd[1] + 0.14 * SC[US]];
function kulakKalem(K, p) {
  const { ctx } = K, hd = H.eklem(US, p, 'head'), s = p.s;
  ctx.save(); ctx.translate(hd[0], hd[1]); ctx.rotate((p.head.tilt || 0) * D2R);
  kalemCiz(K, [0.5 * s, 0.14 * s], KULAK_ACI, KALEM);
  ctx.restore();
}

// ═══════════════════════════ Sayaç ve soru panosu (214 düzeni, rakamsız sayaç) ═══════════════════════════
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
}

// ═══════════════════════════ build ═══════════════════════════
const kam = ([wx, wy], [sx, sy], z) => [z, Math.round(wx - (sx - 540) / z), Math.round(wy - (sy - 960) / z)];
const on = (key, o = {}) => H.kisi(key, { x: X[key], s: SC[key], ...POZ.dur, expr: IF.notr, ...o, head: { tilt: 0, look: [0, 0.02], ...(o.head || {}) } });
const BAS = Object.fromEntries([HK, NE, DF, US].map(k => [k, H.eklem(k, on(k), 'head')]));
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    h1: T('h1'), cetvel: T('h1:4'), yap: T('h1:5'), ustunde: T('h1:6'), bes: T('h1:8'), olsun: T('h1:10'), ikisi: T('h1:11'), cetvelin: T('h1:12'), iki2: T('h1:13'), ucunda: T('h1:14'), h1s: T('h1>'),
    c1: T('c1'), esit: T('c1:1'), mi: T('c1:2'), olacak: T('c1:3'), c1hik: T('c1:4'), c1s: T('c1>'),
    h2: T('h2'), ama: T('h2:2'), her: T('h2:3'), h2cizgi: T('h2:4'), tam: T('h2:5'), stm: T('h2:6'), gelecek: T('h2:7'), h2s: T('h2>'),
    h3: T('h3'), h3iki: T('h3:1'), aradaki: T('h3:4'), olcumdur: T('h3:6'), mesela: T('h3:7'), ucuncu: T('h3:8'), altinci: T('h3:10'), uc: T('h3:14'), h3s: T('h3>'),
    h4: T('h4'), kaydir: T('h4:1'), ikiOlcu: T('h4:2'), toplamak: T('h4:4'), yok: T('h4:5'), h4s: T('h4>'),
    h5: T('h5'), h5cetvelin: T('h5:2'), kadar: T('h5:5'), h5her: T('h5:6'), h5tam: T('h5:7'), h5stm: T('h5:8'), boyle: T('h5:9'), h5s: T('h5>'),
    n1: T('n1'), n1hik: T('n1:4'), n1s: T('n1>'), q1: T('q1'), sizce: T('q1:1'), q1kac: T('q1:6'), q1s: T('q1>'), q2: T('q2'), q2nere: T('q2:2'), q2s: T('q2>'),
  };
  tm.k = { serit: tm.ustunde - 0.14, ikili: tm.c1 - 0.15, insA: tm.her - 0.1, hik: tm.h3 - 0.14, insB: tm.mesela - 0.2, kay: tm.h4 - 0.1, tara: tm.h5 - 0.14, nec3: tm.n1 - 0.2, hik2: tm.n1s + 0.13, nec2: tm.q2 - 0.1 };
  // ——— nesne anları ———
  tm.koy = tm.cetvel - 0.12;                                                   // usta şeridi tezgâha koyar (0,5 sn)
  tm.kulak = tm.bes - 0.36; tm.al = tm.kulak + 0.36;                           // el kulağa gider · kalem kulaktan ayrılır
  tm.cL0 = tm.cetvelin - 0.05; tm.cL1 = tm.cL0 + 0.38;                         // sol uç çizgisi
  tm.cR0 = tm.ucunda - 0.03; tm.cR1 = tm.cR0 + 0.38;                           // sağ uç çizgisi
  tm.cetUst = tm.ama - 0.35; tm.cetKoy = tm.cetUst + 0.4; tm.cetIn = tm.cetKoy + 0.4;   // eski cetvel: tezgâhın arkasından çıkar → tezgâha
  tm.kay1 = tm.kaydir - 0.02; tm.kay2 = tm.ikiOlcu - 0.02;                     // "kaydırmak": iki adım
  tm.carpi = tm.kay2 + 0.34; tm.geri = tm.yok - 0.08;                      // çarpı · cetvel yerine çekilir
  tm.hop = [tm.h5her, tm.h5tam, tm.h5stm, tm.h5stm + 0.42];                    // "her tam santimetreyi": dört sekme
  const KAM = {
    genis: kam([308, BAS[HK][1]], [540, 806], 0.9),
    serit: kam([470, BAS[HK][1]], [540, 750], 1.1),
    ikili: kam([40, BAS[HK][1]], [540, 746], 1.26),
    ins: kam([167, 1247], [540, 772], 5.4),
    hik: kam([425, BAS[HK][1]], [540, 745], 1.15),
    kay: kam([290, BAS[HK][1]], [540, 770], 1.0),
    tara: kam([418, BAS[HK][1]], [540, 748], 1.17),
    nec3: kam([-120, BAS[NE][1]], [540, 820], 1.36),
    hik2: kam([185, BAS[HK][1]], [540, 800], 1.3),
    nec2: kam([-135, BAS[NE][1]], [540, 828], 1.44),
    sayac: kam([308, BAS[HK][1]], [540, 1104], 0.9),
    def: kam([X[DF], BAS[DF][1]], [540, 832], 1.42),
  };
  const film = H.sahneler([
    { id: 'genis', t0: 0, cam: [[0, ...KAM.genis]], itme: [1.03, 540, 1000] },
    { id: 'serit', t0: tm.k.serit, cam: [[0, ...KAM.serit]], itme: [1.03, 640, 1100] },
    { id: 'ikili', t0: tm.k.ikili, cam: [[0, ...KAM.ikili]], itme: [1.03, 540, 900] },
    { id: 'insA', t0: tm.k.insA, cam: [[0, ...KAM.ins]] },
    { id: 'hik', t0: tm.k.hik, cam: [[0, ...KAM.hik]], itme: [1.03, 420, 1000] },
    { id: 'insB', t0: tm.k.insB, cam: [[0, ...KAM.ins]] },
    { id: 'kay', t0: tm.k.kay, cam: [[0, ...KAM.kay]], itme: [1.03, 480, 1000] },
    { id: 'tara', t0: tm.k.tara, cam: [[0, ...KAM.tara]], itme: [1.03, 520, 1000] },
    { id: 'nec3', t0: tm.k.nec3, cam: [[0, ...KAM.nec3]], itme: [1.03, 560, 820] },
    { id: 'hik2', t0: tm.k.hik2, cam: [[0, ...KAM.hik2]], itme: [1.03, 520, 800] },
    { id: 'nec2', t0: tm.k.nec2, cam: [[0, ...KAM.nec2]], itme: [1.03, 530, 828] },
    { id: 'sayac', t0: cd0, cam: [[0, ...KAM.sayac]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...KAM.def]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/zoom|aynı hedef|sert kesme sayısı/.test(w)) console.error('sahne uyarısı: ' + w);
  const tlS = { ...tl, lines: tl.lines.map(l => ({ ...l })) };
  for (const l of tlS.lines) { const k = film.kesmeler.find(c => c > l.t1 - 0.6 && c < l.t1 + 0.35); if (k) l.t1 = Math.min(l.t1, k - 0.32); }
  // insert planlarında etiketler sabit kameradan yerleşir (okunurken oynamaz)
  const insKam = { zoom: KAM.ins[0] * 1.012, cx: KAM.ins[1], cy: KAM.ins[2] }, kayKam = { zoom: KAM.kay[0] * 1.015, cx: KAM.kay[1], cy: KAM.kay[2] };
  return { tm, film, tl, tlS, tlA: { ...tl, lines: [] }, KAM, insKam, kayKam };
}

// ═══════════════════════════ draw ═══════════════════════════
function itme(cam, u, z, ax, ay) {
  const z0 = cam.zoom, z1 = z0 * (1 + (z - 1) * u), wx = cam.cx + (ax - 540) / z0, wy = cam.cy + (ay - 960) / z0;
  cam.zoom = z1; cam.cx = wx - (ax - 540) / z1; cam.cy = wy - (ay - 960) / z1;
}
const INS = id => id === 'insA' || id === 'insB';
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.006,
  kamera(cam, t, B) {
    const { tm } = S, sc = B.sc;
    if (sc.itme) itme(cam, clamp01((t - sc.t0) / Math.min(8, (sc.t1 ?? tm.end) - sc.t0)), sc.itme[0], sc.itme[1], sc.itme[2]);
    if (sc.id === 'sayac') itme(cam, clamp01((t - tm.cd0) / 10), 1.03, 540, 1250);
    if (sc.id === 'buldum') itme(cam, clamp01((t - tm.buldum) / 6), 1.05, 540, 832);
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    if (id === 'sayac') sorular(K, t, tm, ep.sorular || [], B.top + 106);
    if (id === 'insA') tamSantim(K, t, S);
    if (id === 'insB') ornek(K, t, S);
    if (id === 'kay') carpi(K, t, S);
    if (t < tm.end && !(t >= tm.cd0 - 0.05 && t < tm.buldum - 0.05))
      H.altyazi(K, S.tlS, t, B.cam, B.heads, { y: id === 'insB' && t >= tm.mesela - 0.04 ? 1205 : 1255, split: { h1: 6, h3: 7, h5: 6 }, kuyruksuz: INS(id) || /^(hik|kay|tara)$/.test(id) });   // cetvel planlarında kuyruk parmakların ve çentiklerin üstüne biniyordu
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});
const buyukIsaret = (K, t, a, b, [x, y], ok, k = 1.9) => { const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); H.mark(K, t, a, b, [0, 0], ok); ctx.restore(); };
// h2 "her çizgi tam santimetreye gelecek": parmak iki çentiğin arasına basar (✗), çentiğin tam üstüne kayar (✓). Yazı yok.
const ARA = 5.5, TAM = 6;
function tamSantim(K, t, S) {
  const { tm } = S, e = p => H.toScreen(S.insKam, p), yE = e([0, CT.y + CT.d + CT.th])[1] + 84;
  buyukIsaret(K, t, tm.k.insA + 0.12, tm.tam - 0.12, [e(cmNokta(CT.x0, CT.y, ARA))[0], yE], false);
  buyukIsaret(K, t, tm.tam + 0.24, 1e9, [e(cmNokta(CT.x0, CT.y, TAM))[0], yE], true);
}
// h3 örneği: eski cetvelde 3 ve 6 çentiği; "üç santimetreyi ölçerim"de ikisinin arası ölçü çizgisi ve "3 cm". Etiketler sabit durur.
function ornek(K, t, S) {
  const { tm } = S, e = p => H.toScreen(S.insKam, p), p3 = e(cmNokta(CT.x0, CT.y, 3)), p6 = e(cmNokta(CT.x0, CT.y, 6)), yE = e([0, CT.y + CT.d + CT.th])[1];
  H.tag(K, t, tm.ucuncu - 0.04, 1e9, [p3[0], yE + 118], '3', PAL.mustard, INK, 66);
  H.tag(K, t, tm.altinci - 0.04, 1e9, [p6[0], yE + 118], '6', PAL.mustard, INK, 66);
  const v = ease.enter(seg(t, tm.uc - 0.04, 0.3));
  if (v > 0) {
    const { ctx } = K, y = yE + 36, a = [p3[0], y], b = [lerp(p3[0], p6[0], v), y];
    ctx.save(); ctx.lineCap = 'round';
    for (const [lw, c] of [[14, INK], [7, PAL.coral]]) { H.strokeLine(ctx, a, b, lw, c); for (const z of [a, b]) H.strokeLine(ctx, [z[0], y - 17], [z[0], y + 17], lw, c); }
    ctx.restore();
    H.tag(K, t, tm.uc + 0.12, 1e9, [(p3[0] + p6[0]) / 2, yE + 252], '3 cm', PAL.coral, PAL.paper, 66);
  }
}
// h4 "kaydırmak, toplamak yok": kaydırılmış cetvelin üstünde çarpı (yazı yok)
function carpi(K, t, S) {
  const { tm } = S;
  buyukIsaret(K, t, tm.carpi, tm.geri + 0.06, H.toScreen(S.kayKam, [CT.x0 - 120 + 70, CT.y + 10]), false, 1.7);
}

const bakF = (h, q, kx = 380, ky = 420) => [Math.max(-0.8, Math.min(0.8, (q[0] - h[0]) / kx)), Math.max(-0.4, Math.min(0.55, (q[1] - h[1]) / ky))];
const KAMERA = [0, 0.02];
// Şeridin durumu: açılışta ustanın elinde (havada), tm.koy'da tezgâha iner; uç çizgileri h1'in sonunda çizilir
function seritAt(t, tm) {
  const u = 1 - W(t, tm.koy, 0.5);
  const c = H.yay(SR.rest, SR.kalk, u, 0);
  return { c, a: (-0.03 + 0.022 * Math.sin(TAU * t / 1.5)) * u, u, cizL: t >= tm.cL0 ? ease.state(clamp01((t - tm.cL0) / (tm.cL1 - tm.cL0))) : 0, cizR: t >= tm.cR0 ? ease.state(clamp01((t - tm.cR0) / (tm.cR1 - tm.cR0))) : 0 };
}
// Eski cetvel: x0 (0 noktası), y, görünür mü, tezgâhın üstünde mi; kay = kaydırma oranı (hayalet iz için)
function cetvelAt(t, tm) {
  let x0 = CT.x0, y = CT.y, gor = false, onde = false, kay = 0;
  if (t >= tm.cetUst - 0.05 && t < tm.k.nec3) {
    gor = true;
    const yuk = W(t, tm.cetUst - 0.05, 0.4), in_ = W(t, tm.cetKoy, 0.4);
    y = t < tm.cetKoy ? lerp(CT.y + 110, CT.y - 70, yuk) : lerp(CT.y - 70, CT.y, in_);
    onde = t >= tm.cetKoy;
    // "kaydırmak": iki adım sola (her adımda hafif kalkar); "yok"ta yerine çekilir
    const k1 = W(t, tm.kay1, 0.3), k2 = W(t, tm.kay2, 0.3), g = W(t, tm.geri, 0.34);
    kay = (k1 + k2) / 2 * (1 - g);
    x0 = CT.x0 - 120 * kay;
    y -= 12 * (H.nabiz(t, tm.kay1, 0.3) + H.nabiz(t, tm.kay2, 0.3) + H.nabiz(t, tm.geri, 0.34));
  }
  return { x0, y, gor, onde, kay };
}
// h5 taraması: sağ işaret parmağının cetvel üstündeki yeri (x) ve sekme yüksekliği
const TARA0 = CT.x0 + 3 * CT.cm, TARA1 = CT.x0 + (CT.n - 0.4) * CT.cm;
function taraAt(t, tm) {
  const x = H.iz([[0, TARA0, 0], [tm.h5cetvelin - 0.1, TARA1, tm.kadar + 0.25 - (tm.h5cetvelin - 0.1)], ...tm.hop.map((h, i) => [h - 0.04, TARA1 - 75 * (i + 1), 0.26])], t);
  let kalk = 0; for (const h of tm.hop) kalk += H.nabiz(t, h, 0.26);
  return { x, kalk: 24 * kalk };
}
// İnsert elleri: yalnız Hikmet Bey'in ön kolları yukarıdan (tezgâhın arkasından) gelir
function insertEl(K, hedef, yan, bas = 0) {
  const c = H.CARDS[HK], e = [hedef[0] + yan * 12, hedef[1] - 22 + bas], o = [e[0] + yan * 10, e[1] - 42], { ctx } = K;
  ctx.save(); ctx.lineCap = 'round'; H.strokeLine(ctx, o, e, 25, INK); H.strokeLine(ctx, o, e, 22, c.arm.color); ctx.restore();
  H.isaret(K, HK, e, 120, hedef);
}
function insertEller(K, t, tm, id) {
  const bas = (t0, k) => 2.2 * Math.sin(TAU * Math.max(0, t - t0) / 1.1 + k) * W(t, t0, 0.3);
  if (id === 'insA') {
    // sağ işaret parmağı: iki çentiğin arası → tam çentik
    const n = lerp(ARA, TAM, W(t, tm.tam - 0.02, 0.24)), q = cmNokta(CT.x0, CT.y, n);
    insertEl(K, [q[0], q[1] - 16 * (1 - W(t, tm.k.insA - 0.1, 0.22)) - 5 * H.nabiz(t, tm.tam - 0.02, 0.24)], 1, bas(tm.tam + 0.3, 0.4));
  } else {
    insertEl(K, cmNokta(CT.x0, CT.y, 3), -1, bas(tm.k.insB, 0)); insertEl(K, cmNokta(CT.x0, CT.y, 6), 1, bas(tm.k.insB, 1.7));
  }
}
function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, u10 = t - tm.cd0;
  oda(K, t);
  const sr = seritAt(t, tm), ct = cetvelAt(t, tm);
  const sL = seritUc(sr.c, sr.a, -1), sR = seritUc(sr.c, sr.a, 1);
  const cetMerkez = [ct.x0 + CT.cm * CT.n / 2, ct.y + 8], tut = [cetMerkez[0] + 40, ct.y - 4];
  const p3 = cmNokta(CT.x0, CT.y, 3), p6 = cmNokta(CT.x0, CT.y, 6), p1 = cmNokta(CT.x0, CT.y, 1);

  // ——— Usta (sağda; konuşmaz) ———
  // sol uç çizgisi için şeridin sol ucuna doğru yan adım atar, sağ uç için geri gelir
  const adim = id === 'serit' ? pIn(t, tm.cL0 - 0.78, tm.cL1 + 0.02, 0.42, 0.38) : 0;
  const up = on(US, { x: X[US] - 96 * adim + 14 * (id === 'serit' ? W(t, tm.cL1 + 0.02, 0.38) : 0), expr: IF.dikkat, head: { look: bakF(BAS[US], BAS[HK]) } }), uO = { heads: {}, sessiz: true };
  const uBas = [up.x, BAS[US][1]], kUc = kulakUc(BAS[US]);
  let uKalem = null, uTutL = false, uTutR = false;
  const bakSerit = bakF(BAS[US], [SR.rest[0], 1275], 300, 300);
  if (id === 'genis') {
    // şeridi iki eliyle tutar, bakar; "cetvel yap"ta tezgâha koyar
    const hL = kar(sr.c, sL, 0.8), hR = kar(sr.c, sR, 0.8);
    uO.L = [[hL[0], hL[1] - 6], 1, 'A']; uO.R = [[hR[0], hR[1] - 6], 1, 'A']; uTutL = uTutR = true;
    up.head.look = t < tm.h1 + 0.5 ? bakF(BAS[US], [sr.c[0], sr.c[1]], 300, 300) : t < tm.koy - 0.1 ? bakF(BAS[US], BAS[HK]) : bakSerit;
    up.expr = t < tm.koy - 0.1 ? IF.merak : IF.dikkat;
    H.onayla(up, t, tm.yap - 0.05, 1, 0.4);
  }
  if (id === 'serit') {
    // sağ el kulağındaki kalemi alır; "ikisi cetvelin iki ucunda"da şeridin SOL ucuna, sonra SAĞ ucuna birer çizgi çeker
    const [l0, l1] = ucNokta(SR.rest, -1), [r0, r1] = ucNokta(SR.rest, 1);
    const uc = H.iz([[0, kUc, 0], [tm.al, [l0[0] + 8, l0[1] - 46], tm.cL0 - 0.34 - tm.al], [tm.cL0 - 0.3, l0, 0.28], [tm.cL0, l1, tm.cL1 - tm.cL0],
      [tm.cL1 + 0.02, r0, tm.cR0 - tm.cL1 - 0.04, ease.state, 46], [tm.cR0, r1, tm.cR1 - tm.cR0], [tm.cR1 + 0.04, [r1[0] + 16, r1[1] - 50], 0.3]], t);
    const aci = H.iz([[0, KULAK_ACI, 0], [tm.al, -1.12, 0.5]], t);
    const tutU = lerp(46, 64, W(t, tm.al, 0.5)), orta = [uc[0] + Math.cos(aci) * tutU, uc[1] + Math.sin(aci) * tutU];
    const elde = t >= tm.al;
    uO.R = [kar(kar(sR, sr.c, 0.2), orta, W(t, tm.kulak, 0.34)), 1, 'A'];
    if (elde) uKalem = [uc, aci]; else if (t < tm.kulak) uTutR = true;   // kalem elin ÜSTÜNE çizilir (el kalemi örtmesin)
    // sol el: şeridi tutar; sol uç çizilirken çekilir (kollar çaprazlanmaz), sağ uç çizilirken yeniden bastırır
    const solW = 1 - pIn(t, tm.al + 0.1, tm.cL1 + 0.05, 0.3, 0.3);
    uO.L = [[lerp(kar(sr.c, sL, 0.8)[0], kar(sr.c, sL, 0.5)[0], W(t, tm.al, 0.4)), sr.c[1] - 6], Math.max(0.01, solW), 'A']; uTutL = solW > 0.9;
    up.expr = IF.dikkat;
    up.head.look = t < tm.kulak ? bakF(uBas, [318, 1015]) : t < tm.cL0 - 0.4 ? bakF(uBas, BAS[HK]) : bakF(uBas, t < tm.cL1 + 0.1 ? l0 : r0, 300, 300);
  }
  if (id === 'hik' || id === 'tara' || id === 'kay') {
    // dinler: eller şeridin iki ucunda; Hikmet Bey'in cetveline bakar
    uO.L = [[sL[0] + 96, sr.c[1] - 6], 1, 'B']; uO.R = [[sR[0] - 96, sr.c[1] - 6], 1, 'B'];   // dirsekler dışarıda (kollar çaprazlanmaz) uTutL = uTutR = true;
    up.head.look = bakF(BAS[US], [cetMerkez[0], 1250]);
    if (id === 'hik') { up.expr = IF.notr; if (t > tm.aradaki) up.head.look = bakF(BAS[US], BAS[HK]); H.onayla(up, t, tm.olcumdur + 0.1, 1, 0.42); }
    if (id === 'kay') { up.expr = IF.dikkat; H.onayla(up, t, tm.yok - 0.1, 1, 0.42); }
    if (id === 'tara') {
      // parmağı izler; "her tam santimetreyi"de kaşı kalkar, başı yana eğilir (zor iş); sonda Hikmet Bey'e bakar
      const zor = W(t, tm.h5her + 0.1, 0.35);
      up.expr = zor > 0.5 ? IF.kas : IF.notr; up.head.tilt = 5 * zor;
      up.head.look = t < tm.boyle ? bakF(BAS[US], [taraAt(t, tm).x, 1250]) : bakF(BAS[US], BAS[HK]);
    }
  }
  if (id === 'sayac') {
    // kalemi kulağından alır, göğüs önünde parmaklarında çevirir; şeride bakar, düşünür (kalem şeridin üstünde gezinmez)
    up.expr = u10 < 4.8 ? IF.dusun : IF.dusun2;
    up.head.look = H.iz([[tm.cd0, bakSerit], [tm.cd0 + 3.3, [0.15, -0.4], 0.35], [tm.cd0 + 5.2, bakSerit], [tm.cd0 + 8.0, bakF(BAS[US], BAS[HK]), 0.35]], t);
    up.head.tilt = 4 * Math.sin(TAU * Math.max(0, u10 - 1.4) / 4.6) * W(t, tm.cd0 + 1.4, 0.6);
    const tAl = tm.cd0 + 0.62, gogus = [X[US] + 92, BAS[US][1] + 196];
    const dn = W(t, tAl + 0.5, 0.5), aci = H.iz([[0, KULAK_ACI, 0], [tAl, -1.25, 0.5]], t) + dn * 0.55 * Math.sin(TAU * Math.max(0, t - tAl - 0.6) / 1.7);
    const orta = H.iz([[0, [kUc[0] + Math.cos(KULAK_ACI) * 46, kUc[1] + Math.sin(KULAK_ACI) * 46], 0], [tAl, gogus, 0.5]], t);
    uO.R = [kar(H.elYeri(US, up, 'R', 'asagi'), orta, W(t, tm.cd0 + 0.26, 0.34)), Math.max(0.01, W(t, tm.cd0 + 0.26, 0.34)), 'A'];
    if (t >= tAl) uKalem = [[orta[0] - Math.cos(aci) * 46, orta[1] - Math.sin(aci) * 46], aci];
  }

  // ——— Hikmet Bey (ortada; müşteri, şartları o söyler) ———
  const hp = on(HK, { expr: IF.emin }), hO = { heads };
  let hIsaret = null, hParmak = 0, hParmakL = null, hTut = null;
  const hBakSerit = bakF(BAS[HK], [SR.rest[0], 1180]), hBakUs = bakF(BAS[HK], BAS[US]), hBakNe = bakF(BAS[HK], BAS[NE]), hBakCet = bakF(BAS[HK], [250, 1250]);
  if (id === 'genis') {
    // "Usta, bana özel bir cetvel yap": ustaya bakar, sağ eli ricayla açılır
    hp.head.look = hBakUs;
    const g = pIn(t, tm.h1 - 0.05, tm.yap + 0.25, 0.3, 0.3);
    if (g > 0.01) hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [326, 1118 - 8 * Math.sin(TAU * t / 1.1)], g), g, 'B'];
  }
  if (id === 'serit') {
    // "yalnız beş çizgi": beş parmak · "ikisi cetvelin iki ucunda": şeridin önce sol, sonra sağ ucunu gösterir
    const f = pIn(t, tm.bes - 0.34, tm.ikisi - 0.2, 0.28, 0.26), g = pIn(t, tm.ikisi - 0.18, tm.h1s + 0.4, 0.28, 0.3);
    hp.head.look = t < tm.ikisi - 0.3 ? hBakUs : hBakSerit;
    if (f > 0.01) { hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [318, 1002], f), f, 'B']; hParmak = f; }
    if (g > 0.01) { hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [322, 1124], g), g, 'B']; if (g > 0.6) hIsaret = t < tm.iki2 - 0.1 ? [sL[0], sL[1] - 20] : [sR[0], sR[1] - 20]; }
  }
  if (id === 'ikili') {
    // Necmi Bey'i dinler; "Şart değil": başı iki yana; "Ama…": eski cetvelini tezgâhın arkasından çıkarıp önüne koyar
    const sal = pIn(t, tm.h2 - 0.04, tm.ama - 0.08, 0.18, 0.2);
    hp.head.look = t < tm.h2 - 0.1 ? hBakNe : t < tm.cetUst ? [hBakNe[0] * (1 - sal) + 0.4 * sal * Math.sin(TAU * (t - tm.h2) / 0.46), 0.06] : hBakCet;
    hp.expr = t < tm.h2 - 0.1 ? IF.tebessum : IF.emin;
    const al = W(t, tm.cetUst - 0.3, 0.3);
    if (al > 0.01) { hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), tut, al), al, 'A']; if (ct.gor) hTut = 'R'; }
  }
  if (id === 'hik') {
    // "iki çizgi seçerim": iki işaret parmağı cetvelde iki çentiğe iner · "aradaki mesafe": iki el aralığı bozmadan kalkar
    const a = W(t, tm.h3iki - 0.32, 0.3), kalk = 44 * pIn(t, tm.aradaki - 0.06, tm.olcumdur + 0.5, 0.3, 0.26);
    hO.L = [kar(H.elYeri(HK, hp, 'L', 'asagi'), [p3[0] - 26, p3[1] - 40 - kalk], a), Math.max(0.01, a), 'B'];
    hO.R = [[p6[0] + 28, p6[1] - 40 - kalk], 1, 'B'];
    if (a > 0.6) hParmakL = [p3[0], p3[1] - kalk * 0.6];
    hIsaret = [p6[0], p6[1] - kalk * 0.6];
    hp.head.look = t > tm.aradaki + 0.1 && t < tm.olcumdur + 0.55 ? hBakUs : hBakCet;
  }
  if (id === 'kay') {
    // "kaydırmak": cetveli iki adım kaydırır · "toplamak yok": başı iki yana, cetveli yerine çeker
    hO.R = [tut, 1, 'A']; hTut = 'R';
    const sal = pIn(t, tm.toplamak - 0.1, tm.h4s + 0.02, 0.2, 0.2);
    hp.head.look = [hBakCet[0] * (1 - sal) + 0.42 * sal * Math.sin(TAU * (t - tm.toplamak) / 0.5), lerp(0.4, 0.1, sal)];
    if (sal > 0.1) hp.expr = IF.dikkat;
  }
  if (id === 'tara') {
    // "Bir santimetreden": sol işaret parmağı ilk santimde · "cetvelin tam boyuna kadar": sağ parmak cetveli boydan boya tarar ·
    // "her tam santimetreyi": parmak çentik çentik geri seker · "böyle ölçebilmeliyim": eli ustaya açılır
    const tr = taraAt(t, tm), aL = pIn(t, tm.h5 - 0.12, tm.h5her - 0.1, 0.28, 0.28), aR = pIn(t, tm.h5cetvelin - 0.5, tm.boyle - 0.1, 0.3, 0.26), son = W(t, tm.boyle - 0.06, 0.32);
    if (aL > 0.01) { hO.L = [kar(H.elYeri(HK, hp, 'L', 'asagi'), [p1[0] - 24, p1[1] - 40], aL), aL, 'A']; if (aL > 0.6) hParmakL = p1; }
    if (aR > 0.01) { hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [tr.x + 26, CT.y - 37 - tr.kalk], aR), aR, 'A']; if (aR > 0.6) hIsaret = [tr.x, CT.y + 3 - tr.kalk * 0.5]; }
    if (son > 0.01) { hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [340, 1112], son), son, 'B']; if (son > 0.3) hIsaret = null; }
    hp.head.look = son > 0.3 ? hBakUs : aR > 0.3 ? bakF(BAS[HK], [tr.x, 1250]) : KAMERA;
  }
  if (id === 'hik2') {
    // tat: "pahalıya patlar"a tepki: kaşı kalkık Necmi Bey'e bakar, sol eli cebine (cüzdan) gider; "Olsun." · "Sizce…": izleyiciye sorar
    hp.expr = t < tm.q1 + 0.35 ? IF.kas : IF.emin;
    hp.head.look = t < tm.sizce - 0.15 ? hBakNe : KAMERA;
    hp.head.tilt = -3 * pIn(t, tm.k.hik2, tm.q1 + 0.35, 0.25, 0.3);
    const cep = pIn(t, tm.k.hik2 + 0.05, tm.q1 + 0.5, 0.3, 0.3);
    if (cep > 0.01) hO.L = [kar(H.elYeri(HK, hp, 'L', 'asagi'), [BAS[HK][0] + 38, BAS[HK][1] + 205], cep), cep, 'A'];
    const g = pIn(t, tm.q1kac - 0.35, tm.q1s + 0.4, 0.3, 0.3);
    if (g > 0.01) hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [330, 1085], g), g, 'B'];
  }
  if (id === 'sayac') {
    hp.expr = IF.sinsi; hp.head.look = [0.3 + 0.22 * Math.sin(TAU * u10 / 4.1 + 0.6), 0.08];
    hO.R = [[262 + 5 * Math.sin(TAU * u10 / 2.3), TZ.fy + 14 - 14 * Math.max(0, Math.sin(TAU * u10 / 0.58)) ** 2], 1, 'A'];   // parmak tıkırtısı
    if (u10 > 6) H.onayla(hp, t, tm.cd0 + 6.2, 1, 0.5);
  }

  // ——— Necmi Bey (solda; müşteri tarafında, ofis kılığıyla) ———
  const np = on(NE, { expr: IF.merak, head: { look: bakF(BAS[NE], [SR.rest[0], 1180]) } }), nO = { heads };
  let nKes = null;
  const nBakHik = bakF(BAS[NE], BAS[HK]);
  if (id === 'genis') { np.head.look = t < tm.cetvel ? nBakHik : bakF(BAS[NE], [sr.c[0], sr.c[1]]); H.onayla(np, t, tm.yap + 0.1, 1, 0.4); }
  if (id === 'ikili') {
    // "Aralar eşit mi olacak": işaret parmağıyla tezgâhın kenarına üç eşit aralıklı nokta basar; "Hikmet Bey?"de ona döner
    const g = pIn(t, tm.c1 - 0.3, tm.c1s + 0.2, 0.28, 0.3);
    const el = H.iz([[0, [-84, 1150], 0], [tm.c1 - 0.06, [-76, 1204], 0.24], [tm.esit - 0.08, [-30, 1204], 0.28, ease.state, 30], [tm.mi - 0.08, [16, 1204], 0.28, ease.state, 30]], t);
    if (g > 0.01) { nO.R = [kar(H.elYeri(NE, np, 'R', 'asagi'), el, g), g, 'A']; if (g > 0.6) nKes = [el[0] + 4, el[1] + 46]; }
    np.expr = t < tm.c1s + 0.2 ? IF.merak : IF.dikkat;
    np.head.look = t < tm.olacak ? bakF(BAS[NE], el, 260, 260) : t < tm.cetUst + 0.2 ? nBakHik : bakF(BAS[NE], [200, 1250]);
    np.head.tilt = 4 * pIn(t, tm.c1hik - 0.1, tm.h2 + 0.1, 0.25, 0.3);
    H.onayla(np, t, tm.ama - 0.1, 1, 0.4);
  }
  if (id === 'kay') { np.expr = IF.dikkat; np.head.look = t < tm.toplamak ? bakF(BAS[NE], [cetMerkez[0], 1250]) : nBakHik; }
  if (id === 'nec3') {
    // tat: "Bu iş pahalıya patlar, Hikmet Bey." sinsi gülümseme; önce ustanın şeridine doğru, "Hikmet Bey"de Hikmet Bey'e bakar
    np.expr = IF.sinsi; np.head.look = t < tm.n1hik - 0.15 ? bakF(BAS[NE], [SR.rest[0], 1275], 600, 300) : nBakHik;
    np.head.tilt = 5 * W(t, tm.k.nec3 + 0.2, 0.4);
  }
  if (id === 'nec2') {
    // "Beş çizgi nerelere konmalı?" şeride doğru bakar, sonra izleyiciye; sol eliyle ensesini kaşır
    np.expr = IF.dusun2; np.head.look = t < tm.q2nere ? bakF(BAS[NE], [SR.rest[0], 1275], 600, 300) : KAMERA;
    const g = W(t, tm.k.nec2 + 0.1, 0.3), o = 9 * Math.sin(TAU * (t - tm.k.nec2) / 0.42) * g;
    np.head.tilt = -4 * g;
    nO.L = [[BAS[NE][0] - 124 + o * 0.4, BAS[NE][1] - 20 + o], g, 'B'];
  }
  if (id === 'sayac') {
    // eli çenesinde düşünür; şeride, tavana, Hikmet Bey'e bakar
    const ce = W(t, tm.cd0 + 0.4, 0.4);
    np.armR = { sh: lerp(np.armR.sh, 18, ce), el: lerp(np.armR.el, -168, ce) };
    np.expr = u10 < 5 ? IF.dusun : IF.dusun2;
    np.head.look = H.iz([[tm.cd0, bakF(BAS[NE], [SR.rest[0], 1270], 600, 300)], [tm.cd0 + 2.6, [0.1, -0.45], 0.35], [tm.cd0 + 4.4, bakF(BAS[NE], [SR.rest[0], 1270], 600, 300), 0.35], [tm.cd0 + 7.0, nBakHik, 0.35], [tm.cd0 + 8.6, [0.05, 0.2], 0.35]], t);
    np.head.tilt = 3 * Math.sin(TAU * u10 / 4.2);
  }

  // ——— Defne Hanım: yalnız kesimden sonraki arşiv planında ("Buldum!") ———
  const dp = on(DF, { expr: IF.gulus, head: { look: KAMERA } });
  if (id === 'buldum') dp.y -= H.buldumHop(t, tm.buldum, 46);

  // ——— çizim: karakterler → cetvel (arkada) → tezgâh → şerit → cetvel → kollar (önde) → nesneler ve tutan eller ———
  const USV = /^(genis|serit|hik|kay|tara|sayac)$/.test(id), HKV = /^(genis|serit|ikili|hik|kay|tara|hik2|sayac)$/.test(id), NEV = /^(genis|ikili|kay|nec3|nec2|sayac)$/.test(id);
  let h = null, n = null, u = null, d = null;
  if (id === 'buldum') d = oynat(K, t, S.tl, DF, dp, { heads });
  if (NEV) n = oynat(K, t, S.tl, NE, np, nO);
  if (USV) { u = oynat(K, t, null, US, up, uO); onluk(K, u.p); kolTam(K, u, US); sakal(K, u.p); if (!uKalem) kulakKalem(K, u.p); }
  if (HKV) h = oynat(K, t, S.tl, HK, hp, hO);
  if (ct.gor && !ct.onde) { cetvelCiz(K, ct.x0, ct.y); if (h && hTut) h.r.tut(hTut); }
  tezgahCiz(K, t);
  seritCiz(K, sr.c, sr.a, sr.cizL, sr.cizR);
  if (ct.gor && ct.onde) { if (ct.kay > 0.02) cetvelCiz(K, CT.x0, CT.y, 0, clamp01(ct.kay * 3)); cetvelCiz(K, ct.x0, ct.y); }
  if (INS(id)) insertEller(K, t, tm, id);
  const uzanan = o => ['L', 'R'].filter(sd => o[sd] && (o[sd][1] ?? 1) > 0.05);   // yalnız tezgâha uzanan kol öne çizilir (sarkan el tezgâhın arkasında kalır)
  if (n) kolOnde(K, n, NE, uzanan(nO));
  if (u) kolOnde(K, u, US, uzanan(uO));
  if (h) kolOnde(K, h, HK, uzanan(hO));
  if (u) {
    if (uTutL) u.r.tut('L'); if (uTutR) u.r.tut('R');
    if (uKalem) kalemCiz(K, uKalem[0], uKalem[1]);
  }
  if (n && nKes) n.r.isaret('R', nKes);
  if (h) {
    if (ct.gor && ct.onde && hTut) h.r.tut(hTut);
    if (hIsaret) h.r.isaret('R', hIsaret);
    if (hParmakL) h.r.isaret('L', hParmakL);
    if (hParmak > 0.5) h.r.parmak('R', 5 * clamp01((hParmak - 0.5) * 2.4), { yon: -Math.PI / 2, ac: 0.3, toplam: 5 });
  }
  if (id === 'buldum' && d) H.buldumIsin(K, t, tm.buldum, H.eklem(DF, d.p, 'head'), { son: tm.proof, k: dp.s / 245 });
  if (INS(id)) heads.hikmet = [167, 1018];
  if (!heads.hikmet) heads.hikmet = BAS[HK];
  if (!heads.necmi) heads.necmi = BAS[NE];
  if (!heads.defne) heads.defne = BAS[DF];
}
