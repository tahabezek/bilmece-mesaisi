// Bölüm 104 · DİLEKÇE (v4 "hikâye" dili, hikâye bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_104_v5.md).
// Logline: Hikmet Bey masasına oğlunun düğün davetiyelerini koyar; hepsi aynı, üstü yazısız krem zarf. Necmi girer, kapıyı
// kapatır, emeklilik dilekçesini aynı zarfta getirir ve utanıp destenin ortasına sıkıştırır. Hikmet Bey öğlene kadar
// toplantıda; odaya eşit kısa planlarla İsmet (çay), Defne (dosya) ve Necmi (gözlüğünü arar) girer. Dönünce zarfları tek
// tek açar: hepsi davetiye. "Biri Necmi'nin gitmesini istemiyor. Ama dilekçeyi kim aldı?" (Cevap arşivde kalır, kesilir.)
// Video notu: kimse zarflara uzanırken gösterilmez; deste ziyaret planlarında kadraj kenarında; Necmi kötü niyetli çizilmez.
// İsmet yan karakterdir: cast.js'e dokunulmadan Kerem'in (genc) kartından bu dosyada türetilir; kart 108/109'daki İsmet'in
// ölçüleri ve sesi aynıdır (Ahmet +24 Hz +4%); (4 Ara) kıyafet ve saç hikâye dosyasındaki tarife çekildi (beyaz ceket, papyon, bıyık).
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ İsmet (kadroya eklenmez) ═══════════════════════════
const IS = 'b104_ismet';
if (!H.CARDS[IS]) {
  const g = H.CARDS.genc;
  // İsmet: ofisin çaycısı. Kısa boylu, yuvarlak yüzlü, iri gözlü; düz yana taranmış saç, kalın bıyık, beyaz ceket, kırmızı
  // papyon, siyah pantolon (hikâye dosyasındaki tarif). (4 Ara) Kerem'in diken saçı kaldırıldı: izleyici Kerem sanmasın.
  // Siluet: kısa + yuvarlak baş + bıyık + beyaz ceket + elinde çay tepsisi.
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
}
const I_BOY = 222;   // 108/109'daki ölçek

// ═══════════════════════════ Ölçüler (dünya) ═══════════════════════════
const ODA = 'b104_oda';
const MASA = { arka: 1135, on: 1185, x0: 600, x1: 1200 };
const DESTE = [850, 1135];                   // destenin alt orta noktası (masa yüzünde)
const CAY = [655, 1158], DOSYA = [712, 1150];
const SAAT = [560, 690, 52];
const KAPI = { x: 120, y: 770, w: 280, h: 730 };
const PEN = { x: 1290, y: 640, w: 250, h: 430 };
const N = 10;                                // davetiye sayısı (deste)
// Kameralar [zoom, cx, cy]. Kart 300–497 px.
const KAM = {
  grup: [1.22, 650, 1015],
  ikili: [1.3, 800, 1005],
  bos: [1.18, 680, 1010],
  ziyaret: [1.35, 540, 1000],
  hikmet: [1.36, 900, 1010],
  hikmet4: [1.45, 960, 1030],
  sayac: [1.3, 760, 1020],
  buldum: [1.5, 470, 1015],
  ins: [1.0, 4000, 960],
};
const IOX = 3460;   // insert dünyası: ekran x + IOX (kamera [1, 4000, 960])

const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  ciddi: { brow: 0.02, browTilt: 0.12, eye: 1.0, pupil: 1, curve: 0.04, open: 0, w: 0.9 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  sasir: { brow: 0.11, browTilt: -0.07, eye: 1.24, pupil: 0.8, curve: 0.0, open: 0, w: 0.7 },
  sakin: { brow: 0.03, browTilt: -0.04, eye: 1.0, pupil: 1, curve: 0.16, open: 0, w: 0.9 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  kaygi: { brow: 0.06, browTilt: -0.22, eye: 1.05, pupil: 0.9, curve: -0.06, open: 0, w: 0.85 },
  uzgun: { brow: 0.08, browTilt: -0.3, eye: 0.95, pupil: 1, curve: -0.12, open: 0, w: 0.85 },
  sevinc: { brow: 0.1, browTilt: -0.08, eye: 1.12, pupil: 0.9, curve: 0.5, open: 0, w: 1.05 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.9, pupil: 1, curve: 0.46, open: 0, w: 1.0 },
  mahcup: { brow: 0.06, browTilt: -0.2, eye: 0.9, pupil: 1, curve: 0.3, open: 0, w: 0.9 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
  sevimli: { brow: 0.06, browTilt: -0.12, eye: 1.1, pupil: 0.9, curve: 0.34, open: 0, w: 0.9 },   // İsmet (108/109 ile aynı)
};

// ═══════════════════════════ Kahraman nesne: krem zarf ve deste ═══════════════════════════
const ZR = '#F1E3BF', ZR2 = '#E2CFA0';
// Önden zarf (elde tutulan ya da insertte): merkez c, genişlik w (en/boy 1,5). yirt: 0..1 üst şerit koparılır; kart: 0..1 içinden çıkan kart
function zarf(K, [x, y], w, rot = 0, { yirt = 0, kart = 0, isim = false, bos = false } = {}) {
  const { ctx } = K, h = w / 1.5, lw = Math.max(2.5, w / 60);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  if (kart > 0) davetiye(K, [0, -h * (isim ? 0.8 : 0.62) * kart + h * 0.05], w * 0.86, isim);
  K.rect(-w / 2, -h / 2 + (yirt > 0 ? h * 0.08 : 0), w, h - (yirt > 0 ? h * 0.08 : 0), ZR, lw, w / 40);
  ctx.beginPath(); ctx.moveTo(-w / 2 + lw, h / 2 - lw); ctx.lineTo(0, h * 0.02); ctx.lineTo(w / 2 - lw, h / 2 - lw);
  ctx.lineWidth = lw * 0.7; ctx.strokeStyle = ZR2; ctx.stroke();
  if (yirt <= 0 && !bos) {   // kapalı kapak (arkadan görünmez; önde ince kapak çizgisi)
    ctx.beginPath(); ctx.moveTo(-w / 2 + lw, -h / 2 + lw); ctx.lineTo(0, h * 0.08); ctx.lineTo(w / 2 - lw, -h / 2 + lw);
    ctx.lineWidth = lw * 0.8; ctx.strokeStyle = '#C9B27E'; ctx.stroke();
  }
  if (yirt > 0) {            // kopan şerit sağa uçar
    const u = ease.enter(clamp01(yirt));
    ctx.save(); ctx.translate(w * 0.62 * u, -h * 0.5 - h * 0.25 * u); ctx.rotate(0.6 * u);
    ctx.globalAlpha = 1 - clamp01((yirt - 0.7) / 0.3);
    zigzag(ctx, -w / 2, w / 2, 0, h * 0.08); ctx.fillStyle = ZR; ctx.fill(); ctx.lineWidth = lw * 0.8; ctx.strokeStyle = INK; ctx.stroke();
    ctx.restore();
    zigzag(ctx, -w / 2, w / 2, -h / 2 + h * 0.08, 0, true); ctx.lineWidth = lw * 0.8; ctx.strokeStyle = INK; ctx.stroke();
  }
  ctx.restore();
}
function zigzag(ctx, x0, x1, y, hh, acik = false) {
  ctx.beginPath(); const n = 14;
  if (!acik) { ctx.moveTo(x0, y - hh); ctx.lineTo(x1, y - hh); }
  else ctx.moveTo(x1, y);
  for (let i = 0; i <= n; i++) { const xx = acik ? x1 - (x1 - x0) * i / n : x1 - (x1 - x0) * i / n; ctx.lineTo(xx, y + (i % 2 ? -1 : 1) * Math.max(3, Math.abs(hh) * 0.12)); }
  if (!acik) ctx.closePath();
}
// Davetiye kartı: iki yüzük, kurdele; isim: "EMRE & ZEYNEP" (yalnız insertte, ≥ 44 px)
function davetiye(K, [x, y], w, isim = false) {
  const { ctx } = K, h = w * 0.72, lw = Math.max(2.5, w / 70);
  K.rect(x - w / 2, y - h / 2, w, h, '#FFFBF0', lw, w / 50);
  K.rect(x - w / 2 + w * 0.05, y - h / 2 + w * 0.05, w * 0.9, h - w * 0.1, null, lw * 0.5, w / 60);
  const ry = isim ? y - h * 0.16 : y, r = w * 0.085;
  ctx.lineWidth = w / 42; ctx.strokeStyle = '#C9A24A';
  ctx.beginPath(); ctx.arc(x - r * 0.6, ry, r, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + r * 0.6, ry, r, 0, TAU); ctx.stroke();
  if (isim) K.text(K.up('Emre & Zeynep'), x, y + h * 0.24, Math.round(w * 0.1), '#8E2A2E', 900);
}
// Masada yatan deste (önden): alt orta [x, y], n zarf; araya: { i, u } (i. zarfın üstüne giren boşluk)
const KAY_X = [0, 4, -3, 2, -5, 3, -2, 5, -4, 1, 3, -1];
function deste(K, [x, y], n, { k = 1, araya = null } = {}) {
  const w = 150 * k, th = 8 * k;
  let yy = y;
  for (let i = 0; i < n; i++) {
    if (araya && i === araya.i) yy -= th * araya.u;
    const dx = KAY_X[i % KAY_X.length] * k;
    K.rect(x - w / 2 + dx, yy - th, w, th, i % 2 ? ZR : '#EEDDB4', Math.max(1.5, 2.2 * k), 2 * k);
    yy -= th;
  }
  // en üstteki zarfın kapak çizgisi (yatık)
  K.line(x - w * 0.38, yy + th * 0.3, x + w * 0.38, yy + th * 0.3, Math.max(1.5, 2 * k), '#C9B27E');
  return yy;
}
// Açılmış zarflar yığını (masada; yırtık ağızlar) ve yatık davetiye kartları
function acikYigin(K, [x, y], n, k = 1) {
  const { ctx } = K;
  for (let i = 0; i < n; i++) {
    const dx = (i * 37 % 90 - 45) * k, dy = -i * 3.2 * k, r = ((i * 53) % 21 - 10) * 0.012;
    ctx.save(); ctx.translate(x + dx, y + dy - 6 * k); ctx.rotate(r);
    K.rect(-62 * k, -9 * k, 124 * k, 14 * k, i % 3 === 0 ? '#FFFBF0' : ZR, 2 * k, 2 * k);
    if (i % 3) zigzag(ctx, -62 * k, 62 * k, -9 * k, 0, true), (ctx.lineWidth = 2 * k), (ctx.strokeStyle = INK), ctx.stroke();
    ctx.restore();
  }
}
function cayBardak(K, [x, y], t, buhar = true) {
  const { ctx } = K;
  K.ell(x, y, 30, 6, '#E9E2D0', LW * 0.5);
  ctx.beginPath(); ctx.moveTo(x - 15, y - 58); ctx.quadraticCurveTo(x - 5, y - 35, x - 13, y - 5); ctx.lineTo(x + 13, y - 5); ctx.quadraticCurveTo(x + 5, y - 35, x + 15, y - 58); ctx.closePath();
  K.fs('rgba(240,246,244,0.9)', LW * 0.5);
  ctx.beginPath(); ctx.moveTo(x - 12, y - 46); ctx.quadraticCurveTo(x - 5, y - 33, x - 12, y - 7); ctx.lineTo(x + 12, y - 7); ctx.quadraticCurveTo(x + 5, y - 33, x + 12, y - 46); ctx.closePath();
  ctx.fillStyle = '#B5482A'; ctx.fill();
  if (buhar) H.buhar(K, x, y - 62, t, { k: 0.7, n: 2, periyot: 2.1, renk: '#FFFFFF' });
}
function tepsi(K, [x, y]) {   // önden tepsi (yatık elips + kenar), y: tepsi yüzü
  K.ell(x, y + 6, 92, 16, '#9AA3A0', LW * 0.7);
  K.ell(x, y, 92, 14, '#C9D0CC', LW * 0.7);
}
function dosyaEl(K, [x, y], rot = 0) {   // elde dik mavi dosya
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  K.rect(-70, -92, 140, 184, '#3E6A80', LW * 0.8, 6); K.rect(-52, -60, 104, 34, '#FBF7EC', LW * 0.5, 4);
  ctx.restore();
}
function dosyaMasa(K, [x, y]) {   // masada yatan dosya
  K.poly([[x - 66, y - 14], [x + 66, y - 14], [x + 74, y], [x - 74, y]], '#3E6A80', LW * 0.6);
  K.rect(x - 74, y, 148, 7, '#2F5568', LW * 0.5, 2);
}

// ═══════════════════════════ Mekân: Hikmet Bey'in odası ═══════════════════════════
const ISIK = { ...M.ISIK.gunduz, duvar: '#B9CDC3', bant: '#5E7F76', trim: '#EFE6D2' };
function masa(K) {
  const { arka, on, x0, x1 } = MASA;
  K.poly([[x0 + 14, arka], [x1 - 14, arka], [x1, on], [x0, on]], '#B07A48', LW * 0.8);
  K.line(x0 + 20, arka + 8, x1 - 20, arka + 8, 3, '#C9925C');
  K.rect(x0, on, x1 - x0, 1500 - on + 40, '#8A5A33', LW * 0.8, 0);
  K.rect(x0 + 30, on + 40, 220, 120, '#9C6A3E', LW * 0.6, 6); K.line(x0 + 115, on + 100, x0 + 165, on + 100, 8);
  K.rect(x1 - 250, on + 40, 220, 120, '#9C6A3E', LW * 0.6, 6); K.line(x1 - 165, on + 100, x1 - 115, on + 100, 8);
}
function saatAt(t, tm) {   // ondalık saat: sabah 9.05 → atlamada 9.2–10.3 → ziyaretler → öğlen 12.08
  if (t < tm.atla) return 9.05 + (t / 3600) * 60;
  if (t < tm.P1) return H.saatSar(9.25, 10.3, ease.state(seg(t, tm.atla + 0.1, tm.P1 - tm.atla - 0.2)));
  if (t < tm.P2) return 10.33 + (t - tm.P1) / 60;
  if (t < tm.P3) return 11.0 + (t - tm.P2) / 60;
  if (t < tm.P4) return 11.62 + (t - tm.P3) / 60;
  return 12.08 + (t - tm.P4) / 60;
}
M.mekanEkle(ODA, {
  gen: [-600, 2200], dongu: ['pencerede martı', 'duvar saati', 'çaydan buhar (İsmet\'ten sonra)'],
  kadraj: { grup: KAM.grup },
  arka(K, t, { isik, durum }) {
    const { tm, kapiAcik } = durum;
    M.oda(K, { x0: -700, x1: 2300, isik, duvar: 'duz', zemin: 'ahsap' });
    M.kapi(K, KAPI.x, KAPI.y, KAPI.w, KAPI.h, { acik: kapiAcik, ic: '#D8CDB4', renk: '#7A5636', isik, cam: true });
    M.pencere(K, PEN.x, PEN.y, PEN.w, PEN.h, { isik, t, manzara: 'istanbul', marti: true });
    M.duvarSaati(K, SAAT[0], SAAT[1], SAAT[2], saatAt(t, tm), t);
    // dosya rafı (sağ arkada) ve saksı
    K.rect(1600, 760, 300, 520, '#9C6A3E', LW, 6);
    for (let i = 0; i < 3; i++) { K.line(1600, 920 + i * 150, 1900, 920 + i * 150, 6, INK); for (let j = 0; j < 6; j++) K.rect(1618 + j * 44, 840 + i * 150 + (j % 2) * 8, 34, 72 - (j % 2) * 8, ['#D9603F', '#3E6A80', '#E7C46A', '#7E8460'][(i + j) % 4], 3, 3); }
    K.rect(1180, 1350, 90, 150, '#B5482A', LW, 8);
    for (const [a, L] of [[-0.5, 150], [-0.15, 190], [0.25, 170], [0.6, 130]]) H.yaprak(K, 1225, 1355, L, -Math.PI / 2 + a, PAL.green, 1);
  },
});

// ═══════════════════════════ Inserts (ekran koordinatı, dünya x + IOX) ═══════════════════════════
function cayBardakB(K) { K.rect(-200, 560, 1480, 18, '#5E7F76', 0, 0); }
const NS = H.CARDS.necmi, HSK = H.CARDS.hikmet;
// Kol + avuç (alttan gelen): bilek 'bilek', yön 'yon' (birim), renk kol
function kolEl(K, bilek, yon, { kol, deri, s = 1, parmak = 'duz' }) {
  const { ctx } = K, geri = [bilek[0] - yon[0] * 1600, bilek[1] - yon[1] * 1600], dik = [-yon[1], yon[0]];
  ctx.save(); ctx.lineCap = 'round';
  K.line(geri[0], geri[1], bilek[0], bilek[1], 120 * s, INK); K.line(geri[0], geri[1], bilek[0], bilek[1], 108 * s, kol);
  const av = [bilek[0] + yon[0] * 58 * s, bilek[1] + yon[1] * 58 * s];
  K.ell(av[0], av[1], 60 * s, 52 * s, deri, LW * 0.8, Math.atan2(yon[1], yon[0]));
  for (let i = 0; i < 4; i++) {
    const b = [av[0] + dik[0] * (-33 + i * 22) * s + yon[0] * 30 * s, av[1] + dik[1] * (-33 + i * 22) * s + yon[1] * 30 * s];
    const L = (parmak === 'kisa' ? 34 : 54 - Math.abs(i - 1.5) * 7) * s, u = [b[0] + yon[0] * L, b[1] + yon[1] * L];
    K.line(b[0], b[1], u[0], u[1], 28 * s, INK); K.line(b[0], b[1], u[0], u[1], 19 * s, deri);
  }
  ctx.restore();
}
// Necmi'nin eli zarfı destenin ortasına sıkıştırır (kimse çekerken gösterilmez)
const DI = { x: 560, y: 1130, k: 4.4, i: 5 };
function desteIns(K, t, tm) {
  K.rect(-200, 1130, 1480, 1100, '#B07A48', 0, 0);                 // masa yüzü
  K.rect(-200, 1130, 1480, 10, '#8A5A33', 0, 0);
  cayBardakB(K);
  const u = ease.state(seg(t, tm.sok, 0.8));                       // zarf soldan girer
  const ac = Math.min(1, u * 1.6);
  const w = 150 * DI.k, th = 8 * DI.k;
  // önce desteyi çiz (araya boşluk açılır), sonra giren zarf boşluğa
  const top = deste(K, [DI.x, DI.y], N, { k: DI.k, araya: { i: DI.i, u: ac } });
  const gy = DI.y - th * DI.i - th * ac;                           // boşluğun alt kenarı
  const gx = lerp(DI.x - 560, DI.x + 2, u);
  K.rect(gx - w / 2, gy, w, th, ZR, 2.2 * DI.k * 0.9, 2 * DI.k);
  // el: zarfın sol kenarını iter, iş bitince geri çekilir
  const geri = ease.state(seg(t, tm.sok + 0.95, 0.4));
  const el = [gx - w / 2 - 70 - 380 * geri, gy + th / 2 + 40 + 120 * geri];
  kolEl(K, el, H.unit([0, 1900], [540, 1100]), { kol: NS.arm.color, deri: NS.skin, s: 1.05 });
  void top;
}
// Hikmet'in elleri zarfı yırtar, içinden davetiye çıkar ("EMRE & ZEYNEP")
function acIns(K, t, tm) {
  K.rect(-200, 1380, 1480, 900, '#B07A48', 0, 0);
  acikYigin(K, [540, 1440], 3, 2.4);
  const yirt = clamp01((t - tm.yirtIns) / 0.45), kart = ease.enter(seg(t, tm.yirtIns + 0.25, 0.45));
  const c = [540, 1120];
  zarf(K, c, 640, -0.02, { yirt, kart, isim: true });
  kolEl(K, [210, 1370], H.unit([60, 1900], [210, 1260]), { kol: HSK.arm.color, deri: HSK.skin, s: 1.1, parmak: 'kisa' });
  kolEl(K, [860, 1350], H.unit([1040, 1900], [860, 1260]), { kol: HSK.arm.color, deri: HSK.skin, s: 1.1, parmak: 'kisa' });
}
// Sayaç insertı: açılmış zarflar ve davetiyeler (masada, önden; yazısız)
function yiginIns(K, t, tm) {
  K.rect(-200, 1180, 1480, 1000, '#B07A48', 0, 0);
  K.rect(-200, 1180, 1480, 10, '#8A5A33', 0, 0);
  const { ctx } = K;
  for (let i = 0; i < 5; i++) {   // dik duran açık davetiyeler
    ctx.save(); ctx.translate(250 + i * 140, 1040 - (i % 2) * 18); ctx.rotate(-0.16 + i * 0.08);
    davetiye(K, [0, 0], 230, false); ctx.restore();
  }
  for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(320 + i * 150, 1235 + (i % 2) * 24); ctx.rotate(0.12 - i * 0.07); zarf(K, [0, 0], 300, 0, { yirt: 1.2, bos: true }); ctx.restore(); }
  void t; void tm;
}
function insert(K, t, S, B) {
  const { tm } = S, { ctx } = K, id = B.sc.id;
  ctx.save(); ctx.translate(IOX, 0);
  K.rect(-200, -200, 1480, 2400, ISIK.duvar, 0, 0);
  if (id === 'desteIns') desteIns(K, t, tm);
  else if (id === 'acIns') acIns(K, t, tm);
  else yiginIns(K, t, tm);
  ctx.restore();
}

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    h1: T('h1'), gel: T('h1:0'), aldigin: T('h1:2'), h1s: T('h1>'),
    n0: T('n0'), emek: T('n0:1'), musait: T('n0:3'), n0s: T('n0>'),
    h2: T('h2'), toplanti: T('h2:3'), sonra: T('h2:4'), h2s: T('h2>'),
    i1: T('i1'), cayini: T('i1:3'), i1s: T('i1>'),
    d1: T('d1'), dosya: T('d1:1'), d1s: T('d1>'),
    n2: T('n2'), burada: T('n2:1'), acaba: T('n2:4'), n2s: T('n2>'),
    h3: T('h3'), dilekce: T('h3:2'), h3s: T('h3>'),
    h4: T('h4'), ama: T('h4:4'), h4s: T('h4>'),
  };
  tm.ikiKes = tm.n0 - 0.12;
  tm.desteKes = tm.musait + 0.28;                 // insert: zarf destenin ortasına girer
  tm.sok = tm.desteKes + 0.25;
  tm.iki2Kes = tm.sok + 2.1;
  tm.atla = tm.h2s + 0.3;                          // zaman atlaması: boş oda, saat sarar
  tm.P1 = tm.i1 - 0.4;                             // eşit ziyaret planları (≈ 3,2 sn)
  tm.P2 = tm.d1 - 0.4;
  tm.P3 = tm.n2 - 0.4;
  tm.P4 = tm.P3 + (tm.P2 - tm.P1);                 // Hikmet döner
  tm.cayKon = tm.cayini - 0.12 + 0.65;             // İsmet'in bardağı masaya değer
  tm.dosyaKon = tm.dosya - 0.05 + 0.6;             // Defne'nin dosyası masaya değer
  tm.yirt = [tm.P4 + 0.55];
  tm.acKes = tm.P4 + 0.85; tm.yirtIns = tm.acKes + 0.25;
  tm.hik3Kes = tm.acKes + 1.8;
  tm.yirt.push(tm.hik3Kes + 0.25, tm.hik3Kes + 0.85);
  tm.hik4Kes = tm.h4 - 0.12;
  tm.sayac = cd0;
  tm.sayIns = cd - 4.8;
  tm.cevap0 = T('d3>') + 0.15;
  const film = H.sahneler([
    { id: 'grup', t0: 0, cam: [[0, ...KAM.grup], [tm.ikiKes - 0.1, 1.24, 648, 1014]] },
    { id: 'ikili', t0: tm.ikiKes, cam: [[0, ...KAM.ikili], [tm.desteKes - 0.1, 1.32, 802, 1004]] },
    { id: 'desteIns', t0: tm.desteKes, ins: true, cam: [[0, ...KAM.ins]] },
    { id: 'ikili2', t0: tm.iki2Kes, cam: [[0, ...KAM.ikili], [tm.atla - 0.1, 1.32, 798, 1004]] },
    { id: 'atla', t0: tm.atla, cam: [[0, ...KAM.bos]] },
    { id: 'ismet', t0: tm.P1, cam: [[0, ...KAM.ziyaret]] },
    { id: 'defne', t0: tm.P2, cam: [[0, ...KAM.ziyaret]] },
    { id: 'necmi', t0: tm.P3, cam: [[0, ...KAM.ziyaret]] },
    { id: 'don', t0: tm.P4, cam: [[0, ...KAM.hikmet]] },
    { id: 'acIns', t0: tm.acKes, ins: true, cam: [[0, ...KAM.ins]] },
    { id: 'hikmet3', t0: tm.hik3Kes, cam: [[0, ...KAM.hikmet], [tm.hik4Kes - 0.1, 1.38, 902, 1010]] },
    { id: 'hikmet4', t0: tm.hik4Kes, cam: [[0, ...KAM.hikmet4]] },
    { id: 'sayac', t0: tm.sayac, cam: [[0, ...KAM.sayac]] },
    { id: 'yiginIns', t0: tm.sayIns, ins: true, cam: [[0, ...KAM.ins]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...KAM.buldum]] },
    { id: 'cevap', t0: tm.cevap0, cam: [[0, ...KAM.grup], [tm.end - 0.2, 1.2, 678, 1008]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef|sert kesme sayısı|zoom|kalış/.test(w)) console.error('sahne uyarısı: ' + w);
  // İsmet'in satırı Ahmet sesiyle (perde ve hızla ayrışır): dudak ve balon kuyruğu İsmet'e bağlanır
  const kim = l => l.id === 'i1' ? { ...l, who: IS } : l;
  const kis = { n0: tm.desteKes + 0.3, h4: tm.cd0 - 0.35 };   // (4 Ara) h4 balonu sayaç girmeden (cd0 − 0,05) tamamen kalkar
  const tlS = { ...tl, lines: tl.lines.map(kim).map(l => kis[l.id] ? { ...l, t1: Math.min(l.t1, kis[l.id]) } : l) };
  const tlA = { ...tl, lines: [] };
  const tlD = { ...tl, lines: tl.lines.map(kim) };
  return { tm, film, tlS, tlA, tlD };
}

// ═══════════════════════════ draw ═══════════════════════════
const INS = id => id === 'desteIns' || id === 'acIns' || id === 'yiginIns';
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.008,
  kamera(cam, t, B) {
    const { tm } = S, id = B.sc.id;
    if (id === 'sayac') {
      const u = clamp01((t - tm.sayac) / (tm.sayIns - tm.sayac));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(1.3), Math.log(1.4), u)), cx: lerp(760, 800, u), cy: lerp(1020, 1018, u) });
    }
    if (id === 'yiginIns') {
      const u = clamp01((t - tm.sayIns) / (tm.buldum - tm.sayIns));
      Object.assign(cam, { zoom: Math.exp(lerp(0, Math.log(1.12), u)), cx: 4000, cy: lerp(960, 1000, u) });
    }
    if (id === 'desteIns') {
      const u = clamp01((t - tm.desteKes) / (tm.iki2Kes - tm.desteKes));
      Object.assign(cam, { zoom: Math.exp(lerp(0, Math.log(1.05), u)), cx: 4000, cy: lerp(960, 1000, u) });
    }
  },
  dunya(K, t, B) {
    if (INS(B.sc.id)) insert(K, t, S, B);
    else sahne(K, t, S, B);
  },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (YA0 - 185 - 960) / B.cam.zoom]; }
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    if (id === 'atla') H.zamanHapi(K, t, tm.atla + 0.1, tm.P1 - 0.06, 'TOPLANTI SÜRERKEN', { y: 1060, saat: 10.3 });   // kesmede hap da gider (İsmet'in yüzüne binmez)
    if (id === 'don') H.zamanHapi(K, t, tm.P4 + 0.2, tm.acKes + 1, 'ÖĞLEN', { y: 1300, saat: 12.1 });   // (4 Ara) kesmede aynı karede gider
    sayac(K, t, tm.cd, { dur: ep.cdSure || 10 });
    if (t < tm.end) H.altyazi(K, S.tlS, t, B.cam, kb, { y: YA0, split: { h1: 2, n0: 2, h4: 4, d4: 6 }, kuyruksuz: INS(id) });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});
const YA0 = 1240;

// "SEN DE DÜŞÜN!" sayacı (098, 103 ile aynı yerleşim)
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

// ═══════════════════════════ Dünya (oda) ═══════════════════════════
const bak = (k, p, q) => { const h = H.eklem(k, p, 'head'); return [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / 420))]; };
const cene = (key, p, m) => { const h = H.eklem(key, p, 'head'); return [h[0] + m * 0.43 * p.s, h[1] + 0.4 * p.s]; };
const KAPI_ON = [300, 640];   // kapıya bakış hedefi

function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id;
  const ziyaret = id === 'ismet' || id === 'defne' || id === 'necmi';
  const kapiAcik = id === 'grup' ? 0.42 * (1 - W(t, 0.3, 0.55)) : ziyaret ? 0.72 : (id === 'buldum' || id === 'cevap') ? 0.72 : 0;
  M.mekanCiz(K, ODA, 'arka', t, { isik: ISIK, durum: { tm, kapiAcik } });
  const sayacta = t >= tm.sayac && t < tm.buldum - 0.05;
  const tlD = S.tlD;
  const yazili = t >= tm.P4;                         // Hikmet döndü: zarflar açılıyor
  const acilan = yazili ? tm.yirt.filter(a => t >= a).length + (t >= tm.hik3Kes ? 6 : 0) : 0;

  // ——— Hikmet (masanın arkasında) ———
  const hikVar = !ziyaret && id !== 'atla';
  let hc = null, hO = { heads }, hp = null, hZarf = null;
  if (hikVar) {
    hp = H.kisi('hikmet', { x: 960, y: 1470, expr: IF.sevinc, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
    const NE = [id === 'grup' ? 380 : 620, 880];
    if (id === 'grup') {
      const birak = 1 - W(t, 0.85, 0.3);
      if (birak > 0.01) { hO.L = [[DESTE[0] - 70, DESTE[1] - 40 + 28 * (1 - W(t, 0.3, 0.3))], birak, 'A']; hO.R = [[DESTE[0] + 70, DESTE[1] - 40 + 28 * (1 - W(t, 0.3, 0.3))], birak, 'A']; }
      const el = pIn(t, 1.05, tm.h1s + 0.1, 0.3);
      if (el > 0.01) hO.L = [H.elYeri('hikmet', hp, 'L', 'yan'), el, 'B'];
      hp.head.look = t < 0.9 ? bak('hikmet', hp, DESTE) : bak('hikmet', hp, NE);
    }
    if (id === 'ikili' || id === 'ikili2') {
      hp.expr = t < tm.emek ? IF.sevinc : t < tm.iki2Kes ? IF.sasir : IF.kaygi;
      hp.head.look = bak('hikmet', hp, t > tm.musait && t < tm.iki2Kes ? DESTE : NE);
      const el = pIn(t, tm.h2 + 0.1, tm.h2s + 0.2, 0.3);
      if (el > 0.01) hO.L = [H.elYeri('hikmet', hp, 'L', 'gogus'), el, 'A'];
    }
    if (id === 'don' || id === 'hikmet3') {
      hp.expr = t < tm.h3 ? IF.merak : IF.sasir; hp.head.look = [-0.25, 0.45];
      const L = [hp.x - 125, hp.y - 330], R = [hp.x - 5, hp.y - 330];
      hO.L = [L, 1, 'A']; hO.R = [R, 1, 'A'];
      hZarf = { c: [(L[0] + R[0]) / 2, L[1] - 20], yirt: tm.yirt.reduce((a, y) => Math.max(a, t >= y && t < y + 0.6 ? (t - y) / 0.45 : 0), 0) };
      if (id === 'hikmet3' && t > tm.dilekce - 0.2) { hO.R = [H.elYeri('hikmet', hp, 'R', 'gogus'), W(t, tm.dilekce - 0.2, 0.3), 'B']; hZarf.tek = true; }
    }
    if (id === 'hikmet4') {
      hp.expr = t < tm.ama ? IF.kaygi : IF.dusun;
      hp.head.look = t < tm.ama ? [0, 0.05] : bak('hikmet', hp, KAPI_ON);
      hO.L = [[hp.x - 90, hp.y - 360], 1, 'A']; hZarf = { c: [hp.x - 90, hp.y - 400], tek: true, bos: true };
      const el = pIn(t, tm.h4 + 0.15, tm.ama + 0.1, 0.3);
      if (el > 0.01) hO.R = [H.elYeri('hikmet', hp, 'R', 'gogus'), el, 'A'];
    }
    if (sayacta) {
      const c0 = tm.cd0; hp.expr = IF.dusun;
      hO.L = [[hp.x - 90, hp.y - 360], 1, 'A']; hZarf = { c: [hp.x - 90, hp.y - 400], tek: true, bos: true };
      hp.head.look = t < c0 + 2.6 ? bak('hikmet', hp, [hp.x - 90, hp.y - 420]) : t < c0 + 5.0 ? bak('hikmet', hp, KAPI_ON) : bak('hikmet', hp, [CAY[0], CAY[1] - 40]);
      const ch = pIn(t, c0 + 5.2, c0 + 8.2, 0.35);
      if (ch > 0.01) hO.R = [cene('hikmet', hp, 1), ch, 'B'];
      if (t > c0 + 2.6 && t < c0 + 3.4) hp.head.tilt = 6 * Math.sin(Math.PI * seg(t, c0 + 2.6, 0.8));
    }
    if (id === 'cevap' || id === 'buldum') { hp.expr = IF.merak; hp.head.look = bak('hikmet', hp, [470, 860]); }
    hc = oyna(K, t, tlD, 'hikmet', hp, hO);
    if (hZarf) {
      if (hZarf.tek || hZarf.bos) zarf(K, hZarf.c, 130, -0.1, { yirt: hZarf.bos ? 1.2 : 0, bos: hZarf.bos });
      else zarf(K, hZarf.c, 130, 0, { yirt: hZarf.yirt });
      hc.tut('L'); if (!hZarf.tek) hc.tut('R');
    }
  }

  // ——— Masa ve masa üstü ———
  masa(K);
  if (t >= tm.cayKon) cayBardak(K, CAY, t);
  if (t >= tm.dosyaKon) dosyaMasa(K, DOSYA);
  if (!yazili) {
    const dusY = id === 'grup' ? -28 * (1 - W(t, 0.3, 0.3)) : 0;
    deste(K, [DESTE[0], DESTE[1] + dusY], N);
  } else {
    const kalan = Math.max(0, N - acilan);
    if (kalan > 0) deste(K, DESTE, kalan);
    acikYigin(K, [DESTE[0] + 20, DESTE[1]], Math.min(N, acilan + 1), 0.9);
  }
  if (hc && hO.L && hO.L[1] > 0.5 && id === 'grup' && t < 0.9) { hc.tut('L'); hc.tut('R'); }

  // ——— Necmi ———
  if (id === 'grup' || id === 'ikili' || id === 'ikili2' || id === 'necmi') {
    const x = id === 'grup' ? 380 : id === 'necmi' ? 470 : 620;
    const np = H.kisi('necmi', { x, y: 1500, expr: IF.kaygi, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
    // (4 Ara) eşit fırsat: Necmi de İsmet ve Defne gibi masanın sol köşesine (çay ve dosya hizası) iki yan adımla gelir; desteye uzanmaz
    if (id === 'necmi') H.yanAdim(np, t, { t0: tm.P3 + 0.6, x0: 470, x1: 560, adim: 2 });
    const nO = { heads };
    let nZ = null;
    const HK = [960, 850];
    if (id === 'grup') {
      const kol = 1 - W(t, 0.75, 0.3);
      np.head.look = bak('necmi', np, HK);
      if (kol > 0.01) nO.L = [[KAPI.x + KAPI.w * 0.42 * 0.9, KAPI.y + KAPI.h * 0.56], kol, 'B'];
      else nO.L = [[np.x - 38, np.y - 290], W(t, 0.95, 0.3), 'A'];
      nO.R = [[np.x + 38, np.y - 290], 1, 'A'];
      nZ = [np.x, np.y - 305];
    }
    if (id === 'ikili') {
      np.head.look = bak('necmi', np, t < tm.musait ? HK : DESTE);
      np.expr = t < tm.n0 ? IF.kaygi : IF.mahcup;
      const u = W(t, tm.musait - 0.05, 0.32);
      nO.L = [[np.x - 38, np.y - 290], 1 - u, 'A'];
      const R0 = [np.x + 38, np.y - 290], R1 = [DESTE[0] - 70, DESTE[1] - 40];
      nO.R = [kar(R0, R1, u), 1, 'A'];
      nZ = kar([np.x, np.y - 305], [DESTE[0] - 20, DESTE[1] - 46], u);
    }
    if (id === 'ikili2') {
      np.expr = IF.uzgun; np.head.look = t < tm.h2 ? [0.05, 0.4] : t < tm.h2s ? bak('necmi', np, HK) : bak('necmi', np, KAPI_ON);
      np.head.tilt = -4;
      if (t > tm.sonra) H.onayla(np, t, tm.sonra + 0.2, 1, 0.5);
    }
    if (id === 'necmi') {
      np.expr = t < tm.acaba ? IF.merak : IF.mahcup;
      const tt = t - tm.P3;
      np.head.look = t < tm.burada ? [-0.45, 0] : t < tm.acaba - 0.2 ? [0.5 * Math.sin(TAU * (tt - 0.8) / 2.2), 0.3] : [0, 0];
      const cep = pIn(t, tm.burada + 0.2, tm.acaba - 0.15, 0.3);
      if (cep > 0.01) nO.L = [H.elYeri('necmi', np, 'L', 'gogus'), cep, 'A'];
      const gz = W(t, tm.acaba + 0.05, 0.3);
      if (gz > 0.01) nO.R = [H.elYeri('necmi', np, 'R', 'yukari'), gz, 'B'];
    }
    const nc = oyna(K, t, tlD, 'necmi', np, nO);
    if (nZ) { zarf(K, nZ, 120, 0); if (nO.R) nc.tut('R'); if (nO.L && nO.L[1] > 0.5 && id !== 'grup' || (id === 'grup' && t > 1.1)) nc.tut('L'); }
    if (id === 'necmi' && t > tm.acaba + 0.3) nc.isaret('R', [H.eklem('necmi', np, 'head')[0] + 40, H.eklem('necmi', np, 'head')[1] + 12]);
  }

  // ——— İsmet ———
  if (id === 'ismet') {
    // Tepsi 108/109'daki gibi iki elde, ama göğüs altında (altyazı balonunun üstünde kalsın); sağ el bardağı masaya koyar, tepsiye döner
    const ip = H.kisi(IS, { x: 480, y: 1500, s: I_BOY, expr: IF.sevimli, ...POZ.dur, head: { tilt: 0, look: [0.35, 0.3] } });
    const iO = { heads };
    const TP = [ip.x, 1180];
    iO.L = [[TP[0] - 78, TP[1] + 4], 1, 'B'];
    const al = W(t, tm.cayini - 0.45, 0.28), tasi = ease.state(seg(t, tm.cayini - 0.12, 0.65)), cek = W(t, tm.cayKon + 0.08, 0.3);
    const B0 = [TP[0] + 40, TP[1] - 2];
    const bard = H.yay(B0, CAY, tasi, 60);
    iO.R = [kar([TP[0] + 78, TP[1] + 4], [bard[0], bard[1] - 30], Math.min(al, 1 - cek)), 1, 'B'];
    if (t > tm.i1s) ip.head.look = bak(IS, ip, KAPI_ON);
    const ic = oyna(K, t, tlD, IS, ip, iO);
    tepsi(K, TP);
    if (t < tm.cayKon) cayBardak(K, bard, t, false);
    ic.tut('L'); ic.tut('R');
  }

  // ——— Defne ———
  if (id === 'defne' || id === 'buldum' || id === 'cevap') {
    const dp = H.kisi('defne', { x: 470, y: 1500, expr: IF.sakin, ...POZ.dur, head: { tilt: 0, look: [0.3, 0.2] } });
    const dO = { heads };
    let dD = null;
    if (id === 'defne') {
      const u = ease.state(seg(t, tm.dosya - 0.05, 0.6)), cek = W(t, tm.dosyaKon + 0.08, 0.3);
      const D0 = [dp.x + 10, dp.y - 400];
      dD = t < tm.dosyaKon ? kar(D0, [DOSYA[0], DOSYA[1] - 60], u) : null;
      dO.L = [dD ? [dD[0] - 62, dD[1] + 30] : [dp.x - 60, dp.y - 340], dD ? 1 : 1 - cek, 'A'];
      dO.R = [dD ? [dD[0] + 62, dD[1] + 30] : [dp.x + 70, dp.y - 340], dD ? 1 : 1 - cek, 'A'];
      dp.head.look = t < tm.d1s ? bak('defne', dp, DOSYA) : bak('defne', dp, KAPI_ON);
    }
    if (id === 'buldum') { dp.expr = IF.gulus; dp.head.look = [0, -0.1]; dO.R = [H.elYeri('defne', dp, 'R', 'yukari'), W(t, tm.buldum - 0.05, 0.25), 'B']; }
    if (id === 'cevap') { dp.head.look = bak('defne', dp, [1000, 850]); }
    dp.y -= H.buldumHop(t, tm.buldum, 50);
    const dc = oyna(K, t, tlD, 'defne', dp, dO);
    if (dD) { dosyaEl(K, dD, 0.04 * (1 - seg(t, tm.dosya, 0.6))); dc.tut('L'); dc.tut('R'); }
    if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem('defne', dp, 'head'), { son: tm.proof, k: dp.s / 245 });
  }
}
