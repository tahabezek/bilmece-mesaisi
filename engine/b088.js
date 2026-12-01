// Bölüm 88 · HESAP KAVGASI (v4 "hikâye" dili, kısa format, cevapsız tasarım; storyboard: hikayeler/bolum_088_v5.md).
// Mekanizma: işlem kısıtı (S2). İsim yerine yer (numara) çekilir, ad bir sonraki numaranın kılıfına konur: dörtlü tek döngüde
// kimse kendine düşmez (cevap arşivde kalır, kesilir).
// Logline: Esnaf lokantasında dört iş arkadaşı her seferinde "ben ödeyeceğim" diye hesap kılıfını çekiştirir. Hikmet Bey kılıfı
// alıp masaya vurur: bu sefer herkes başka birinin hesabını ödeyecek; kendi hesabını kimin ödediğini kimse bilmeyecek, ben dahil.
// Necmi sepetten isim çekmeyi önerir ("kendini çeken geri atsın"); Defne son peçeteyi çeker (kendi adı), Necmi sepeti ters
// çevirir: boş. "Nasıl yapacağız?"
// Akılda kalacak tek şey: isim değil, başka bir şey çekilebilir.
// Sızıntı yasağı: kimse sayaç boyunca numaralı kılıflara uzanmaz, bakmaz, onları göstermez; ekranda "numara" yazısı yok.
// Kerem konuşmaz: kancada kılıfı çekiştirir, baş sallar, sayaçta parmaklarıyla sayar, omuz silker.
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Ölçüler (dünya) ═══════════════════════════
const ODA = 'b088_lokanta';
const X = { hikmet: 262, genc: 452, necmi: 650, defne: 838 };   // grup plânında kenar kulak/küpe kırpılmasın
const Y = { hikmet: 1540, genc: 1500, necmi: 1460, defne: 1500 };   // Hikmet bir basamak alçakta, Necmi bir basamak yüksekte: başlar aynı hizada
const SY = 1203;                                     // masada nesnelerin oturduğu çizgi (arka kenarın hemen önü)
const MASA = { ust: 1181, on: 1300 };                 // masa üstü (derin): arka kenar → ön kenar; önünden kareli örtü sarkar
const KILIF = { x0: 150, w: 72, h: 100, ara: 8, y: SY + 20 };   // standın tabanı masanın ön yarısında: göğüsler görünür     // dört hesap kılıfı, Hikmet ile Kerem'in önündeki standda (1, 2, 3, 4)
const SEPET_YER = [612, SY];                          // ekmek sepeti (Necmi'nin önü)
const DESTE = [808, SY];                              // boş peçete destesi ve kalem (Defne'nin önü)
const CAY = [[520, SY + 2], [722, SY + 2]];           // ince belli çay bardakları
const HESAP_YATIK = [318, SY + 2];                    // Hikmet'in masaya vurduğu hesap kılıfı (yatık; standın arkasında)
// Kameralar [zoom, cx, cy]. Kart 300–509 px: saç tepeleri (≈ 750 dünya) ≥ 540 px.
const KAM = {
  grup: [1.3, 548, 1060],
  hikmet: [1.5, 340, 1028],
  insert: [1.55, 470, 1020],
  necmi: [1.5, 560, 1028],
  defne: [1.5, 760, 1028],
  buldum: [1.5, 800, 1028],
};
// Yakın plânlarda kadraj kenarında yarım yüz kalmasın: o plânda görünmeyecek kişiler dışarı kaydırılır
const KAY = {
  hikmet: { necmi: 330, defne: 330 },
  insert: { hikmet: -340, defne: 340 },
  necmi: { hikmet: -340, defne: 330 },
  defne: { hikmet: -520, genc: -340 },
  buldum: { hikmet: -520, genc: -340 },
};

// Ağzı kapalı ifadeler (konuşmayanın ağzı oynamaz)
const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  ciddi: { brow: 0.02, browTilt: 0.12, eye: 1.0, pupil: 1, curve: 0.04, open: 0, w: 0.9 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  inat: { brow: -0.04, browTilt: 0.3, eye: 0.85, pupil: 1, curve: 0.02, open: 0, w: 0.85 },   // kanca: kılıfı bırakmayan
  mahcup: { brow: 0.12, browTilt: -0.16, eye: 0.92, pupil: 1, curve: 0.28, open: 0, w: 1.0 },
  emin: { brow: -0.02, browTilt: 0.18, eye: 0.95, pupil: 1, curve: 0.24, open: 0, w: 0.9 },
  sakin: { brow: 0.03, browTilt: -0.04, eye: 1.0, pupil: 1, curve: 0.16, open: 0, w: 0.9 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
};

// ═══════════════════════════ Nesneler ═══════════════════════════
// Ekmek sepeti (hasır, içinde kareli bez): st = { p: taban ortası, rot }. Yerel (0,0) taban; ağız (0,−78). Dönme merkezi (0,−37).
const SEPET_M = 37;
const sepetNok = (st, [lx, ly]) => { const c = Math.cos(st.rot || 0), s = Math.sin(st.rot || 0), dx = lx, dy = ly + SEPET_M; return [st.p[0] + dx * c - dy * s, st.p[1] - SEPET_M + dx * s + dy * c]; };
function sepet(K, st) {
  const { ctx } = K;
  ctx.save(); ctx.translate(st.p[0], st.p[1] - SEPET_M); ctx.rotate(st.rot || 0); ctx.translate(0, SEPET_M);
  ctx.lineJoin = 'round';
  // bezin uçları (ağızdan sarkar)
  K.poly([[-70, -70], [-104, -40], [-60, -58]], '#F3EBDA', LW * 0.5);
  K.poly([[70, -70], [106, -38], [58, -58]], '#C9573F', LW * 0.5);
  // gövde (hasır)
  const govdeYol = () => { ctx.beginPath(); ctx.moveTo(-90, -74); ctx.lineTo(-66, 0); ctx.lineTo(66, 0); ctx.lineTo(90, -74); ctx.closePath(); };
  govdeYol(); K.fs('#C99A55', LW * 0.8);
  ctx.save(); govdeYol(); ctx.clip();
  for (let y = -66; y < 0; y += 15) K.line(-100, y, 100, y, 3, '#9E7034');
  for (let i = -6; i <= 6; i++) { const x = i * 15 + (i % 2 ? 4 : -4); K.line(x * 1.1, -74, x * 0.8, 0, 2.2, '#B3843F'); }
  ctx.restore();
  govdeYol(); ctx.lineWidth = LW * 0.8; ctx.strokeStyle = INK; ctx.stroke();
  // ağız: hasır kenar
  K.rect(-96, -84, 192, 18, '#B88A47', LW * 0.7, 9);
  for (let x = -84; x <= 84; x += 14) K.line(x, -82, x + 7, -68, 2.2, '#8E6630');
  ctx.restore();
}
// Peçete (elde): c merkez; ad tr-TR büyük harf, 38 px (grup plânında ≥ 49 px). Tutuş noktası sol uç: c + [−108, 12]
const FIS = { w: 224, h: 66 };
const fisTutus = c => [c[0] - 108, c[1] + 12];
function fis(K, c, ad, rot = 0) {
  const { ctx } = K;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(rot);
  K.rect(-FIS.w / 2 + 6, -FIS.h / 2 + 8, FIS.w, FIS.h, 'rgba(20,30,28,0.22)', 0, 4);
  K.rect(-FIS.w / 2, -FIS.h / 2, FIS.w, FIS.h, '#FFFFFF', LW * 0.6, 4);
  K.poly([[FIS.w / 2 - 26, -FIS.h / 2], [FIS.w / 2, -FIS.h / 2], [FIS.w / 2, -FIS.h / 2 + 26]], '#DCE8EC', LW * 0.4);   // katlı köşe
  K.text(ad, 24, 15, 38, INK, 900);
  ctx.restore();
}
// Masaya bırakılmış peçete (yatık)
function fisYatik(K, [x, y]) { K.poly([[x - 104, y], [x + 104, y], [x + 92, y - 10], [x - 92, y - 10]], '#FFFFFF', LW * 0.5); }
// Numaralı hesap kılıfı (dik): (x, yb) taban ortası; deri, dikiş izi, altın rakam (grup plânında ≥ 60 px)
function kilif(K, x, yb, n) {
  const { ctx } = K, w = KILIF.w, h = KILIF.h, y0 = yb - h;
  K.rect(x - w / 2, y0, w, h, '#5A3826', LW * 0.7, 6);
  ctx.save(); ctx.strokeStyle = '#A07A55'; ctx.lineWidth = 2.5; ctx.setLineDash([7, 6]); ctx.strokeRect(x - w / 2 + 8, y0 + 8, w - 16, h - 16); ctx.restore();
  K.text(String(n), x, yb - 32, 48, PAL.mustard, 900);
}
const kilifX = i => KILIF.x0 + KILIF.w / 2 + i * (KILIF.w + KILIF.ara);
function kilifStandi(K) {
  for (let i = 0; i < 4; i++) kilif(K, kilifX(i), KILIF.y - 4, i + 1);
  const x0 = KILIF.x0 - 12, x1 = kilifX(3) + KILIF.w / 2 + 12;
  K.rect(x0, KILIF.y - 16, x1 - x0, 16, '#8A5C3A', LW * 0.6, 4);   // standın alçak ön dudağı (rakamları örtmez)
}
// Lokantanın hesap kılıfı (kanca): c merkez, yatay; "HESAP" altın yazı
const HK = { w: 248, h: 94 };
function hesapKilifi(K, c, rot = 0) {
  const { ctx } = K;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(rot);
  K.rect(-HK.w / 2 + 6, -HK.h / 2 + 9, HK.w, HK.h, 'rgba(20,30,28,0.22)', 0, 8);
  K.rect(-HK.w / 2, -HK.h / 2, HK.w, HK.h, '#7A2430', LW * 0.7, 8);
  ctx.save(); ctx.strokeStyle = '#B0545E'; ctx.lineWidth = 2.5; ctx.setLineDash([8, 6]); ctx.strokeRect(-HK.w / 2 + 9, -HK.h / 2 + 9, HK.w - 18, HK.h - 18); ctx.restore();
  K.text('HESAP', 0, 17, 48, PAL.mustard, 900);
  ctx.restore();
}
function hesapYatik(K, [x, y]) {
  K.poly([[x - 112, y], [x + 112, y], [x + 98, y - 16], [x - 98, y - 16]], '#7A2430', LW * 0.6);
  K.line(x - 90, y - 8, x + 90, y - 8, 2.5, '#B0545E');
}
// Boş peçete destesi ve kalem
function deste(K, [x, y]) {
  for (let i = 0; i < 4; i++) K.rect(x - 70 + i * 2, y - 8 - i * 7, 140, 7, i % 2 ? '#EEF3F4' : '#FFFFFF', 2.5, 2);
  const { ctx } = K; ctx.save(); ctx.translate(x + 40, y - 40); ctx.rotate(-0.18);
  K.rect(-62, -7, 112, 14, '#2F6E8E', LW * 0.5, 6); K.poly([[50, -6], [70, 0], [50, 6]], '#E9DCC2', LW * 0.4); K.rect(-62, -7, 22, 14, '#1F4A60', 0, 4);
  ctx.restore();
}
// İnce belli çay bardağı, tabaklı: (x, yb) tabağın altı
function bardak(K, [x, yb], k = 1) {
  const { ctx } = K;
  ctx.save(); ctx.translate(x, yb); ctx.scale(k, k);
  K.ell(0, -3, 34, 8, PAL.cream, 2.5);
  const yol = [[-17, -64], [17, -64], [10, -36], [17, -14], [13, -6], [-13, -6], [-17, -14], [-10, -36]];
  K.poly(yol, '#F3EEE4', 2.5);
  K.poly([[-15, -54], [15, -54], [9, -36], [15, -14], [11.5, -8], [-11.5, -8], [-15, -14], [-9, -36]], '#A8401F', 0);
  K.line(-13, -54, 13, -54, 2.5, '#C9603A');
  K.poly(yol, null, 2.5);
  ctx.restore();
}
// Boş tabak (masanın önünde; yemek bitti)
function tabak(K, [x, y]) {
  K.ell(x, y, 92, 20, '#F7F3EA', LW * 0.6); K.ell(x, y - 2, 58, 11, '#E8E1D2', 2);
  K.ell(x + 18, y - 4, 10, 3.5, '#C9573F', 0); K.ell(x - 24, y - 1, 7, 2.5, '#7FAE8E', 0);   // yemek kırıntıları
}
const TABAK = [[250, 1268], [450, 1272], [650, 1266], [848, 1270]];

// ═══════════════════════════ Mekân: esnaf lokantası ═══════════════════════════
function masa(K) {
  const { ctx } = K, x0 = -600, x1 = 1900;
  K.poly([[x0, MASA.ust], [x1, MASA.ust], [x1, MASA.on], [x0, MASA.on]], '#E9E2D0', LW * 0.8);   // mermer masa üstü (derin)
  K.line(x0, MASA.ust + 7, x1, MASA.ust + 7, 3, '#F6F1E4');
  for (const [y, a, b] of [[MASA.ust + 40, 0.12, 0.3], [MASA.ust + 78, 0.6, 0.78], [MASA.ust + 58, 0.38, 0.47]]) K.line(lerp(-100, 1300, a), y, lerp(-100, 1300, b), y, 2.5, '#D9D0BA');
  // kırmızı-krem kareli lokanta örtüsü: masanın önünden sarkar (altyazı ve sayaç bunun üstünde)
  const y0 = MASA.on - 2, h = 900, q = 58;
  K.rect(x0, y0, x1 - x0, h, '#F3EBDA', LW * 0.7, 0);
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, h); ctx.clip();
  ctx.globalAlpha = 0.5; for (let x = x0; x < x1; x += q * 2) K.rect(x, y0, q, h, '#C9573F', 0, 0);
  for (let y = y0; y < y0 + h; y += q * 2) K.rect(x0, y, x1 - x0, q, '#C9573F', 0, 0);
  ctx.globalAlpha = 1;
  ctx.restore();
  K.line(x0, y0, x1, y0, LW * 0.8, INK);
  K.rect(x0, MASA.on - 6, x1 - x0, 12, '#D6CCB4', LW * 0.6, 0);   // mermerin ön kenarı
}
// Taş fırın: kubbe, ağız, odun ateşi (döngü)
function firin(K, t) {
  const { ctx } = K, cx = 60, yb = 1181;
  ctx.beginPath(); ctx.moveTo(cx - 230, yb); ctx.lineTo(cx - 230, yb - 250); ctx.quadraticCurveTo(cx, yb - 470, cx + 230, yb - 250); ctx.lineTo(cx + 230, yb); ctx.closePath();
  K.fs('#C9B49A', LW * 0.8);
  const r = H.mulberry32(881);
  for (let i = 0; i < 16; i++) { const x = cx - 200 + r() * 400, y = yb - 40 - r() * 300; if (Math.abs(x - cx) < 210 - (yb - y) * 0.25) K.rect(x - 22, y - 9, 44, 18, '#B9A184', 2.5, 4); }
  const ax0 = cx - 95, ax1 = cx + 95, ay = yb - 40, ah = 140;
  ctx.beginPath(); ctx.moveTo(ax0, ay); ctx.lineTo(ax0, ay - ah + 60); ctx.quadraticCurveTo(cx, ay - ah - 30, ax1, ay - ah + 60); ctx.lineTo(ax1, ay); ctx.closePath();
  K.fs('#2B201B', LW * 0.7);
  ctx.save(); ctx.clip();
  K.rect(ax0, ay - 30, ax1 - ax0, 30, '#5A2E1C', 0, 0);
  for (let i = 0; i < 5; i++) H.alev(K, ax0 + 28 + i * 34, ay - 18, 1.9 + 0.35 * Math.sin(i * 2.1), t, { i, guc: 1 });
  ctx.restore();
  K.rect(ax0 - 18, ay, ax1 - ax0 + 36, 22, '#9C8468', LW * 0.6, 4);
}
// Sağda bakır tencereler rafı
function raf(K) {
  K.rect(860, 800, 340, 16, '#8A5C3A', LW * 0.6, 3);
  for (const [x, r, c] of [[910, 34, '#C47A45'], [990, 44, '#B86E3C'], [1080, 30, '#C47A45'], [1150, 38, '#B86E3C']]) {
    K.rect(x - r, 800 - r * 1.4, r * 2, r * 1.4, c, LW * 0.6, 8);
    K.rect(x - r - 10, 800 - r * 1.4 - 6, r * 2 + 20, 10, '#9B5A30', LW * 0.5, 4);
  }
}
M.mekanEkle(ODA, {
  gen: [-600, 1900], dongu: ['fırında yanan ateş', 'çay bardaklarından yükselen buhar'],
  capa: { sepet: SEPET_YER }, kadraj: { grup: KAM.grup },
  arka(K, t, { isik }) {
    M.oda(K, { x0: -700, x1: 2000, isik, duvar: 'fayans', zemin: 'karo' });
    firin(K, t);
    raf(K);
  },
});

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05, cevap: T('d3>') + 0.15,
    nk: T('nk'), nks: T('nk>'),
    h1: T('h1'), kavga: T('h1:2'), bu: T('h1:4'), sefer: T('h1:5'), herkes: T('h1:6'), h1s: T('h1>'),
    h2: T('h2'), kimin: T('h2:2'), kimse2: T('h2:4'), ben: T('h2:6'), h2s: T('h2>'),
    n0: T('n0'), sepetten: T('n0:1'), ceken: T('n0:6'), atar: T('n0:8'), yeniden: T('n0:9'), ceker: T('n0:10'), n0s: T('n0>'),
    d2: T('d2'), son: T('d2:1'), cekenD: T('d2:2'), torbada: T('d2:5'), nasil: T('d2:8'), d2s: T('d2>'),
  };
  tm.kimse = tm.h2;                                        // "Kendi hesabını…": ikaz parmağı
  tm.hikKes = tm.bu - 0.12; tm.insKes = tm.n0 - 0.12; tm.necKes = tm.atar - 0.12; tm.defKes = tm.d2 - 0.12; tm.sayac = Math.min(cd0 - 0.05, tm.d2s);
  tm.kap = tm.h1 - 0.05;                                   // Hikmet kılıfı herkesin elinden çeker (0,35 sn)
  tm.koy = tm.sefer + 0.1;                                 // kılıf masaya vurulur (knock)
  tm.fisN = tm.ceken - 0.1; tm.fisNIn = tm.atar - 0.05;     // "NECMİ" çıkar, geri atılır
  tm.fisH = tm.yeniden - 0.05; tm.fisHIn = tm.n0s + 0.05;   // "HİKMET" çıkar; Necmi'nin sözü bitince masanın arkasına (cebine) iner (Defne'nin peçetesiyle üst üste binmez)
  tm.fisD = tm.cekenD - 0.12; tm.fisDBirak = cd0 + 0.25;   // Defne son peçeteyi çeker ("DEFNE"); sayaçta masaya bırakır
  tm.ters = tm.torbada - 0.2; tm.tersBit = tm.nasil + 0.05;   // Necmi sepeti ters çevirir: boş
  const film = H.sahneler([
    { id: 'grup', t0: 0, cam: [[0, ...KAM.grup], [tm.hikKes - 0.1, 1.33, 548, 1056]] },
    { id: 'hikmet', t0: tm.hikKes, cam: [[0, ...KAM.hikmet], [tm.insKes - 0.1, 1.54, 346, 1026]] },
    { id: 'insert', t0: tm.insKes, cam: [[0, ...KAM.insert], [tm.necKes - 0.1, 1.58, 474, 1018]] },
    { id: 'necmi', t0: tm.necKes, cam: [[0, ...KAM.necmi], [tm.defKes - 0.1, 1.52, 564, 1027]] },
    { id: 'defne', t0: tm.defKes, cam: [[0, ...KAM.defne], [tm.sayac - 0.1, 1.53, 764, 1027]] },
    { id: 'sayac', t0: tm.sayac, cam: [[0, ...KAM.grup]] },                     // sayaç: doğrusal itme kamera() ile
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...KAM.buldum]] },
    { id: 'cevap', t0: tm.cevap, cam: [[0, ...KAM.grup], [tm.end - 0.2, 1.42, 600, 1046]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef/.test(w)) console.error('sahne uyarısı: ' + w);
  // d2 balonu sayaç kesmesinde söner
  const tlS = { ...tl, lines: tl.lines.map(l => l.id === 'd2' ? { ...l, t1: Math.min(l.t1, tm.sayac - 0.3) } : l.id === 'n0' ? { ...l, t1: Math.min(l.t1, tm.defKes - 0.3) } : l) };   // n0 balonu Defne kesmesine taşmaz
  const tlA = { ...tl, lines: [] };
  return { tm, film, tlS, tlA };
}

// ═══════════════════════════ Zaman durumları ═══════════════════════════
// Kanca: dört el tek kılıfta, kılıf iki yana çekiştirilir (kare 0'dan). Hikmet çekip alır, kaldırır, masaya vurur.
const HK_ORTA = [500, 1092], HK_HIK = [350, 1058];
function hesapAt(tm, t) {
  if (t < tm.kap) {
    const a = Math.min(1, 0.55 + t / 1.2);                     // çekiştirme kare 0'da başlar, ilk saniyede sertleşir
    return { c: [HK_ORTA[0] + 20 * a * Math.sin(TAU * t / 0.46), HK_ORTA[1] + 5 * Math.sin(TAU * t / 0.23)], rot: 0.07 * a * Math.sin(TAU * t / 0.46 + 0.6), kim: 'hepsi' };
  }
  if (t < tm.kap + 0.35) return { c: kar(HK_ORTA, HK_HIK, ease.state(seg(t, tm.kap, 0.35))), rot: 0, kim: 'hikmet' };
  if (t < tm.koy - 0.32) { const s = H.nabiz(t, tm.kavga, 0.3); return { c: [HK_HIK[0], HK_HIK[1] - 18 * s], rot: -0.05 * s, kim: 'hikmet' }; }
  if (t < tm.koy) { const u = ease.exit(seg(t, tm.koy - 0.32, 0.32)); return { c: kar(HK_HIK, [HESAP_YATIK[0], HESAP_YATIK[1] - 22], u), rot: 0, kim: 'hikmet' }; }
  return { yatik: true, kim: t < tm.koy + 0.3 ? 'hikmet' : 'masa' };
}
// Sepet: { p, rot, kim: 'necmi' | 'masa' }
function sepetAt(tm, t) {
  const yukari = [600, 1170];
  if (t >= tm.ters && t < tm.tersBit + 0.45) {
    const u = ease.state(seg(t, tm.ters, 0.45)), d = ease.state(seg(t, tm.tersBit, 0.45));
    const sal = 7 * Math.sin(TAU * (t - tm.ters - 0.45) / 0.3) * clamp01((t - tm.ters - 0.45) / 0.1) * (1 - d) * (t < tm.tersBit ? 1 : 0);
    const p = kar(kar(SEPET_YER, yukari, u), SEPET_YER, d);
    return { p: [p[0], p[1] + sal], rot: Math.PI * u * (1 - d), kim: 'necmi' };
  }
  return { p: SEPET_YER, rot: 0, kim: 'masa' };
}

// ═══════════════════════════ draw ═══════════════════════════
// Rozet: bugün yayınlanan sürümle aynı numara (#73). sira alanı (55.5) yalnız kuyruk sırasıdır; JSON'a dokunulmaz.
const ROZET = 73;
const YA = 1250;   // altyazı balonunun üstü (masa önü / örtü); iki satırlık balon güvenli alanda biter
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,   // kart, sayaç ve altyazı ekran katmanında (bölüme özel)
  drift: 0.008,
  kamera(cam, t, B) {
    const { tm } = S;
    if (B.sc.id === 'sayac') {   // sayaç: doğrusal itme
      const u = clamp01((t - tm.sayac) / (tm.buldum - tm.sayac));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(1.3), Math.log(1.355), u)), cx: lerp(548, 552, u), cy: lerp(1060, 1052, u) });
    }
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S;
    // kısa kuyruk: baş noktası balonun 185 px üstüne indirilir (uç balonun 35 px üstünde kalır; masadaki nesnelerin üstüne binmez)
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (YA - 185 - 960) / B.cam.zoom]; }
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ROZET, { size: 54 });
    sayac(K, t, tm.cd, { dur: ep.cdSure || 10 });
    if (t < tm.end) H.altyazi(K, S.tlS, t, B.cam, kb, { y: YA, split: { h1: 4, n0: 5, d2: 8, d4: 14 } });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

// "SEN DE DÜŞÜN!" sayacı (perde yok; paylaşım hapı yok): daire solda altta, başlık sağda (örtünün üstünde)
function sayac(K, t, t1, { dur = 10 } = {}) {
  const t0 = t1 - dur;
  if (t < t0 - 0.05 || t >= t1) return;
  const { ctx } = K, inU = H.spring(t - (t0 - 0.05), H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, t1 - 0.3, 0.3));
  const left = Math.max(0, t1 - t), n = Math.min(dur, Math.ceil(left - 1e-6)), since = 1 - (left % 1 || 1);
  const pulse = 1 + 0.16 * (1 - ease.enter(clamp01(since / 0.35)));
  const hot = n <= 3, x = 190, y = 1340, r = 68;
  ctx.save(); ctx.translate(x, y); ctx.scale(inU * out, inU * out);
  K.circ(8, 10, r, INK, 0); K.circ(0, 0, r, PAL.paper, LW);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r - 11, -Math.PI / 2, -Math.PI / 2 + TAU * (left / dur)); ctx.closePath();
  ctx.fillStyle = hot ? PAL.coral : PAL.mustard; ctx.fill();
  K.circ(0, 0, r * 0.66, PAL.paper, LW * 0.8);
  ctx.save(); ctx.scale(pulse, pulse); K.text(String(Math.max(n, 0)), 0, 21, 58, hot ? PAL.red : INK, 900); ctx.restore();
  ctx.restore();
  ctx.save(); ctx.translate(600, 1340); ctx.scale(inU * out, inU * out);
  ctx.font = '900 50px Rubik'; const bw = ctx.measureText('SEN DE DÜŞÜN!').width + 60;
  K.rect(-bw / 2 + 8, -38 + 10, bw, 76, INK, 0, 38); K.rect(-bw / 2, -38, bw, 76, PAL.mustard, LW, 38);
  K.text('SEN DE DÜŞÜN!', 0, 18, 50, INK, 900);
  ctx.restore();
}

// ═══════════════════════════ Dünya ═══════════════════════════
// Bakış: baştan hedef noktaya (dünya)
const bak = (k, p, q) => { const h = H.eklem(k, p, 'head'); return [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / 420))]; };
const cene = (key, p, m) => { const h = H.eklem(key, p, 'head'); return [h[0] + m * 0.43 * p.s, h[1] + 0.4 * p.s]; };

function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id;
  const tlTum = S.tlS;
  M.mekanCiz(K, ODA, 'arka', t, { isik: M.ISIK.gunduz });
  const kay = KAY[id] || {};
  const hk = hesapAt(tm, t);
  // kancada gövdeler çekiştirmeyle yana sallanır (kılıfın x salınımıyla aynı fazda)
  const cek = t < tm.kap ? (hk.c[0] - HK_ORTA[0]) / 20 : 0;
  const yer = k => X[k] + (kay[k] || 0) + 7 * cek;
  const sayacta = t >= tm.sayac && t < tm.buldum;
  const sp = sepetAt(tm, t);
  const agiz = sepetNok(sp, [0, -78]), kenar = sepetNok(sp, [-70, -76]), govde = sepetNok(sp, [0, -40]);
  const HEAD = k => [X[k] + (kay[k] || 0), Y[k] - 600];   // yaklaşık baş (bakış hedefi)
  // kancada kılıfın tutulan dört noktası (kılıf dönerken birlikte döner)
  const hkNok = (dx, dy) => { const c = Math.cos(hk.rot || 0), s = Math.sin(hk.rot || 0); return [hk.c[0] + dx * c - dy * s, hk.c[1] + dx * s + dy * c]; };
  const birak = 1 - W(t, tm.kap, 0.3);   // öbür üçünün eli kılıftan çekilir
  const sonNok = { genc: [HK_ORTA[0] - 110, HK_ORTA[1] + 30], necmi: [HK_ORTA[0] + 96, HK_ORTA[1] + 46], defne: [HK_ORTA[0] + 124, HK_ORTA[1] + 30] };
  const kancaEli = (key, p, side, nok) => {   // kanca boyunca kılıfta; kapınca kalçaya iner
    if (t < tm.kap) return [nok, 1, 'A'];
    return [kar(nok, H.elYeri(key, p, side, 'asagi'), 1 - birak), birak, 'A'];
  };

  

  // ——— Hikmet (solda; önünde kılıf standı) ———
  const hp = H.kisi('hikmet', { x: yer('hikmet'), y: Y.hikmet, expr: IF.inat, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const hO = { heads };
  if (hk.c) hp.head.look = bak('hikmet', hp, hk.c);
  let hTut = false;
  if (t < tm.kap) { hO.R = [hkNok(-124, -6), 1, 'A']; hTut = true; }
  else if (hk.c) { hO.R = [hkNok(-118, 12), 1, 'A']; hTut = true; }
  else if (t < tm.koy + 0.65) { const w = W(t, tm.koy + 0.3, 0.3); hO.R = [kar([HESAP_YATIK[0] - 70, HESAP_YATIK[1] - 18], H.elYeri('hikmet', hp, 'R', 'asagi'), w), 1 - w, 'A']; hTut = t < tm.koy + 0.3; }
  if (t >= tm.kap && t < tm.h2) { hp.expr = IF.ciddi; hp.head.look = t < tm.koy ? (t < tm.kavga ? [0.3, 0.05] : bak('hikmet', hp, HEAD('necmi'))) : bak('hikmet', hp, HESAP_YATIK); }
  // "herkes başka birinin": sağ el açık avuç, gruba doğru
  const wHerkes = t >= tm.koy + 0.3 ? pIn(t, tm.herkes - 0.25, tm.h1s + 0.2, 0.28, 0.3) : 0;
  const herkesEl = H.elYeri('hikmet', hp, 'L', 'gogus').map((v, i) => v + [-30, -110][i]);   // sol el: Kerem'in yüzünün önüne geçmez
  if (wHerkes > 0.01) { hO.L = [herkesEl, wHerkes, 'B']; hp.head.look = [0.35, 0.05]; }
  // h2 "Kendi hesabını kimin ödediğini": sol el yukarıda, işaret parmağı sallanır; "kimse bilmeyecek": baş iki yana; "ben dahil": sol el göğsüne
  const wIkaz = pIn(t, tm.kimse - 0.25, tm.kimse2 - 0.05, 0.28, 0.3);
  if (wIkaz > 0.01) hO.L = [H.elYeri('hikmet', hp, 'L', 'yukari').map((v, i) => v + [10, 70][i]), wIkaz, 'B'];
  const wBen = pIn(t, tm.ben - 0.3, tm.h2s + 0.35, 0.28, 0.3);
  const gogus = H.eklem('hikmet', hp, 'neck').map((v, i) => v + [-10, 30][i]);
  if (wBen > 0.01) hO.L = [gogus, wBen, 'A'];
  if (t >= tm.h2 && t < tm.n0) {
    hp.expr = IF.ciddi;
    hp.head.look = [0.15 * Math.sin(TAU * (t - tm.kimse) / 1.6), 0.05];
    if (t >= tm.kimse2 && t < tm.ben - 0.1) hp.head.look = [0.4 * Math.sin(TAU * (t - tm.kimse2) / 0.6), 0.05];
    if (t >= tm.ben - 0.1) hp.head.look = [0.1, 0.15];
  }
  if (t >= tm.n0 && t < tm.sayac) { hp.head.look = bak('hikmet', hp, HEAD(t < tm.d2 ? 'necmi' : 'defne')); hp.expr = IF.notr; }
  // sayaç: eli çenesinde; bakışı sepet ve insanlar arasında gezer (kılıflara değil)
  let hCene = 0;
  if (sayacta) {
    const c0 = tm.cd0; hp.expr = IF.dusun;
    hCene = pIn(t, c0 + 5.2, tm.buldum - 0.4, 0.35);
    if (hCene > 0.01) hO.L = [cene('hikmet', hp, -1), hCene, 'B'];   // sol el: parmak Kerem'in yanağına binmez
    const j = Math.floor((t - c0) / 1.7) % 3;
    hp.head.look = bak('hikmet', hp, [[SEPET_YER[0], 1110], HEAD('genc'), HEAD('defne')][(j + 3) % 3]);
  }
  if (id === 'cevap') hp.head.look = bak('hikmet', hp, HEAD('defne'));

  // ——— Kerem (genc; konuşmaz) ———
  const kp = H.kisi(H.KEREM, { x: yer('genc'), y: Y.genc, expr: IF.inat, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const kO = { heads, sessiz: true };
  kp.head.look = hk.c ? bak('genc', kp, hk.c) : bak('genc', kp, HEAD('hikmet'));
  const kTut = t < tm.kap + 0.3;
  if (kTut) kO.R = kancaEli('genc', kp, 'R', t < tm.kap ? hkNok(-110, 30) : sonNok.genc);
  // Hikmet kılıfı alınca: mahcup, "kavga"da başını yana eğer
  if (t >= tm.kap && t < tm.h2) { kp.expr = IF.mahcup; kp.head.look = t < tm.koy ? [-0.35, 0.15] : bak('genc', kp, HESAP_YATIK); kp.head.tilt = 6 * W(t, tm.kavga, 0.3); }
  if (t >= tm.h2 && t < tm.n0) { kp.expr = IF.notr; kp.head.look = bak('genc', kp, HEAD('hikmet')); if (t >= tm.kimse2 && t < tm.ben - 0.1) kp.head.look = [0.15 + 0.12 * Math.sin(TAU * (t - tm.kimse2) / 1.1), 0.2]; H.onayla(kp, t, tm.kimin, 1, 0.38); }
  if (t >= tm.ben - 0.1 && t < tm.n0) H.onayla(kp, t, tm.ben, 1, 0.4);
  // n0: Necmi'nin peçetesine bakar, "geri atsın"da onaylar
  if (t >= tm.n0 && t < tm.d2) { kp.expr = IF.emin; kp.head.look = bak('genc', kp, t < tm.fisN ? agiz : [600, 1100]); H.onayla(kp, t, tm.atar, 2, 0.3); }
  // sayaç: parmaklarıyla dört kişiyi sayar (her sayıda başka birine bakar), omuz silker, yeniden sayar
  let kSay = 0, kN = 0;
  if (sayacta) {
    const c0 = tm.cd0; kp.expr = IF.dusun;
    const say = (a) => { const u = (t - a) / 0.62; return u < 0 ? 0 : Math.min(4, Math.floor(u) + 1); };
    kSay = Math.max(pIn(t, c0 + 0.5, c0 + 3.6, 0.3), pIn(t, c0 + 6.4, c0 + 9.0, 0.3));
    kN = t < c0 + 5 ? say(c0 + 0.8) : say(c0 + 6.6);
    if (kSay > 0.01) {
      kO.R = [H.elYeri('genc', kp, 'R', 'gogus').map((v, i) => v + [40, -55][i]), kSay, 'B'];
      const kim = ['hikmet', 'necmi', 'defne', 'genc'][Math.max(0, kN - 1)];
      kp.head.look = kim === 'genc' ? [0.1, 0.45] : bak('genc', kp, HEAD(kim));
    }
    if (t >= c0 + 4.1 && t < c0 + 5.6) { H.omuzSilk(kp, t, c0 + 4.1, 0.7); kp.head.look = [0, 0]; }
  }
  if (id === 'cevap') { kp.head.look = bak('genc', kp, HEAD('defne')); for (let k = 0; k < 6; k++) H.onayla(kp, t, tm.cevap + 1.2 + k * 2.1, 1, 0.4); }

  // ——— Necmi ———
  const np = H.kisi('necmi', { x: yer('necmi'), y: Y.necmi, expr: IF.inat, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const nO = { heads };
  np.head.look = hk.c ? bak('necmi', np, hk.c) : bak('necmi', np, HEAD('hikmet'));
  const nKanca = t < tm.kap + 0.3;
  if (nKanca) nO.L = kancaEli('necmi', np, 'L', t < tm.kap ? hkNok(96, 46) : sonNok.necmi);
  if (t >= tm.kap && t < tm.h2) { np.expr = IF.mahcup; np.head.look = bak('necmi', np, t < tm.koy ? HEAD('hikmet') : HESAP_YATIK); }
  if (t >= tm.h2 && t < tm.n0) { np.head.look = bak('necmi', np, HEAD('hikmet')); np.expr = IF.merak; }
  // n0: sepete uzanır; "çeken"de "NECMİ" çıkar (kendi adı), "geri atsın"; "yeniden çeksin": "HİKMET"
  const fisNYer = [648, 1112];   // Necmi'nin kendi göğsünün önünde
  let fisN = null, fisH = null, nFis = false, nKenar = false;
  if (t >= tm.insKes && t < tm.d2 + 0.9) {
    np.expr = IF.emin;
    const wEl = W(t, tm.insKes, 0.3);
    let el = kenar;
    nKenar = t < tm.fisN;
    // kâğıt çıkışı: ağızdan gösterme yerine; geri atış: gösterme yerinden ağıza
    const cN = kar(agiz, fisNYer, ease.enter(seg(t, tm.fisN, 0.35))), cNin = kar(fisNYer, [agiz[0] + 10, agiz[1] + 40], ease.state(seg(t, tm.fisNIn, 0.32)));
    const cH = kar(agiz, fisNYer, ease.enter(seg(t, tm.fisH, 0.35))), cHin = kar(fisNYer, [530, 1420], ease.state(seg(t, tm.fisHIn, 0.5)));
    if (t < tm.fisN) el = kar(kenar, [agiz[0] - 70, agiz[1] + 12], W(t, tm.sepetten, 0.3));
    else if (t < tm.fisNIn + 0.32) { fisN = t < tm.fisNIn ? cN : cNin; el = fisTutus(fisN); }
    else if (t < tm.fisH) el = kar(fisTutus([agiz[0] + 10, agiz[1] + 40]), [agiz[0] - 70, agiz[1] + 12], W(t, tm.fisNIn + 0.32, 0.25));
    else if (t < tm.fisHIn + 0.5) { fisH = t < tm.fisHIn ? cH : cHin; el = fisTutus(fisH); }
    else { el = H.elYeri('necmi', np, 'L', 'asagi'); }
    nFis = !!(fisN || fisH);
    nO.L = [el, wEl, 'A'];
    np.head.look = fisN || fisH ? bak('necmi', np, fisN || fisH) : bak('necmi', np, agiz);
    if (fisH && t >= tm.ceker + 0.2) np.head.look = [0.3, 0.1];
    if (t >= tm.d2) { np.head.look = bak('necmi', np, HEAD('defne')); np.expr = IF.merak; }
  }
  // d2: Necmi sepeti ters çevirir (sağ el gövdede); boş
  const nTers = t >= tm.ters - 0.3 && t < tm.tersBit + 0.75;
  if (nTers) {
    const w = pIn(t, tm.ters - 0.3, tm.tersBit + 0.45, 0.28, 0.3);
    nO.R = [[govde[0] + 60, govde[1]], w, 'A'];
    np.head.look = bak('necmi', np, govde); np.expr = IF.merak;
  }
  // sayaç: sepetin içine bakar, eli çenesinde düşünür
  let nBak = 0, nCene = 0;
  if (sayacta) {
    const c0 = tm.cd0; np.expr = IF.dusun;
    nBak = pIn(t, c0 + 0.6, c0 + 2.9, 0.3);
    nCene = pIn(t, c0 + 3.5, c0 + 6.8, 0.35);
    if (nBak > 0.01) { nO.R = [sepetNok(sp, [70, -76]), nBak, 'A']; np.head.look = bak('necmi', np, agiz); }
    if (nCene > 0.01) { nO.L = [cene('necmi', np, -1), nCene, 'B']; np.head.look = [-0.3, -0.25]; }
    if (t >= c0 + 6.8) np.head.look = Math.floor((t - c0 - 6.8) / 1.2) % 2 ? bak('necmi', np, HEAD('defne')) : bak('necmi', np, HEAD('genc'));
  }
  if (id === 'cevap') { np.head.look = bak('necmi', np, HEAD('defne')); for (let k = 0; k < 6; k++) H.onayla(np, t, tm.cevap + 2.2 + k * 2.1, 1, 0.4); }

  // ——— Defne (sağda) ———
  const dp = H.kisi('defne', { x: yer('defne'), y: Y.defne, expr: IF.inat, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const dO = { heads };
  dp.head.look = hk.c ? bak('defne', dp, hk.c) : bak('defne', dp, HEAD('hikmet'));
  const dKanca = t < tm.kap + 0.3;
  if (dKanca) dO.L = kancaEli('defne', dp, 'L', t < tm.kap ? hkNok(124, 30) : sonNok.defne);
  if (t >= tm.kap && t < tm.h2) dp.expr = t < tm.koy ? IF.mahcup : IF.sakin;
  if (t >= tm.n0 && t < tm.d2) { dp.expr = IF.ciddi; dp.head.look = bak('defne', dp, fisN || fisH || agiz); }
  // d2: "Olmaz": sağ el tek parmak; "son çeken": sol el sepetten son peçeteyi çeker ("DEFNE"), gösterir; soru: omuz silker
  const fisDYer = [800, 1138];
  let fisD = null, dTek = 0;
  if (t >= tm.defKes && t < tm.sayac + 1.2) {
    dp.expr = IF.ciddi;
    dTek = pIn(t, tm.d2 - 0.1, tm.cekenD - 0.25, 0.25, 0.25);
    if (dTek > 0.01) dO.R = [H.elYeri('defne', dp, 'R', 'gogus').map((v, i) => v + [50, -120][i]), dTek, 'B'];
    dp.head.look = t < tm.son - 0.1 ? [0.35 * Math.sin(TAU * (t - tm.d2) / 0.55), 0.05] : bak('defne', dp, agiz);
    const wUz = W(t, tm.fisD - 0.3, 0.28);
    if (t >= tm.fisD - 0.3) {
      const c = kar(agiz, fisDYer, ease.enter(seg(t, tm.fisD, 0.4)));
      const cB = kar(fisDYer, [770, SY + 20], ease.state(seg(t, tm.fisDBirak, 0.4)));
      const birakti = t >= tm.fisDBirak + 0.4;
      if (!birakti) { fisD = t < tm.fisD ? null : (t < tm.fisDBirak ? c : cB); }
      const el = t < tm.fisD ? kar(H.elYeri('defne', dp, 'L', 'asagi'), [agiz[0] - 70, agiz[1] + 12], wUz) : fisTutus(fisD || cB);
      dO.L = [el, birakti ? 1 - W(t, tm.fisDBirak + 0.4, 0.3) : 1, 'A'];
      if (fisD && t >= tm.fisD + 0.3) dp.head.look = t < tm.torbada ? bak('defne', dp, fisD) : bak('defne', dp, govde);
    }
    if (t >= tm.nasil - 0.1 && t < tm.sayac) { H.omuzSilk(dp, t, tm.nasil, Math.max(0.2, tm.d2s - tm.nasil - 0.2)); dp.head.look = [0, 0]; }
  }
  // sayaç: parmak yanakta düşünür; sepete ve insanlara bakar (kılıflara değil)
  let dParmak = false;
  if (sayacta) {
    const c0 = tm.cd0; dp.expr = IF.dusun;
    const dThink = Math.max(pIn(t, c0 + 1.0, c0 + 4.2, 0.35), pIn(t, c0 + 6.2, c0 + 9.3, 0.35));
    dp.head.look = dThink > 0.4 ? [0.25 + 0.15 * Math.sin(TAU * (t - c0) / 2.3), -0.25] : bak('defne', dp, govde);
    dp.head.tilt = 4 * Math.sin(TAU * (t - c0) / 3.1);
    if (dThink > 0.01) { const h = H.eklem('defne', dp, 'head'); dO.R = [[h[0] + 0.43 * dp.s, h[1] + 0.4 * dp.s], dThink, 'B']; dParmak = dThink > 0.6; }
  }
  if (id === 'buldum') { dp.expr = IF.gulus; dp.head.look = [0, -0.1]; dO.R = [H.elYeri('defne', dp, 'R', 'yukari'), W(t, tm.buldum - 0.05, 0.25), 'B']; }
  if (id === 'cevap') { dp.expr = IF.sakin; dO.R = [H.elYeri('defne', dp, 'R', 'gogus').map((v, i) => v + [60, -40][i]), W(t, tm.cevap, 0.3), 'A']; }
  dp.y -= H.buldumHop(t, tm.buldum, 50);

  // ——— Çizim: karakterler → (inen peçeteler) → masa → nesneler → tutan eller ———
  const hc = oyna(K, t, tlTum, 'hikmet', hp, hO);
  const kc = oyna(K, t, null, H.KEREM, kp, kO);
  const nc = oyna(K, t, tlTum, 'necmi', np, nO);
  const dc = oyna(K, t, tlTum, 'defne', dp, dO);
  // masanın arkasına inen peçete (cebe): masadan önce çizilir
  if (fisH && t >= tm.fisHIn) { fis(K, fisH, 'HİKMET'); nc.tut('L'); }
  // sepetten çıkan peçete: ağızdan yükselirken sepetin arkasında; ağzın üstüne çıkınca önünde (yazı tam okunur)
  const onde = c => c && Math.hypot(c[0] - agiz[0], c[1] - agiz[1]) > 60;
  const ondeN = fisN && seg(t, tm.fisN, 0.35) > 0.35 && seg(t, tm.fisNIn, 0.32) < 0.6, ondeH = fisH && seg(t, tm.fisH, 0.35) > 0.35;
  if (fisN && !ondeN) fis(K, fisN, 'NECMİ');
  if (fisH && t < tm.fisHIn && !ondeH) fis(K, fisH, 'HİKMET');
  if (fisD && t < tm.fisDBirak && !onde(fisD)) fis(K, fisD, 'DEFNE');
  masa(K);
  kilifStandi(K);
  deste(K, DESTE);
  for (const b of CAY) bardak(K, b);
  H.buhar(K, CAY[0][0], CAY[0][1] - 70, t, { k: 0.8, n: 2, periyot: 2.1 });
  H.buhar(K, CAY[1][0], CAY[1][1] - 70, t + 0.8, { k: 0.8, n: 2, periyot: 2.3 });
  if (hk.yatik) hesapYatik(K, HESAP_YATIK);
  if (t >= tm.fisDBirak + 0.4 && t < tm.buldum) fisYatik(K, [770, SY + 21]);
  if (fisD && t >= tm.fisDBirak) fis(K, fisD, 'DEFNE', 0);
  sepet(K, sp);
  for (const p of TABAK) tabak(K, p);
  if (ondeN) fis(K, fisN, 'NECMİ');
  if (fisH && t < tm.fisHIn && ondeH) fis(K, fisH, 'HİKMET');
  if (fisD && t < tm.fisDBirak && onde(fisD)) fis(K, fisD, 'DEFNE');
  if (hk.c) hesapKilifi(K, hk.c, hk.rot);
  // tutan eller (nesnenin üstünde)
  if (hTut) hc.tut('R');
  if (wHerkes > 0.6) hc.parmak('L', 4, { toplam: 4, yon: -Math.PI / 2 - 0.35, ac: 0.28, boy: 0.8 });
  if (wIkaz > 0.6) hc.parmak('L', 1, { toplam: 1, yon: -Math.PI / 2 + 0.3 * Math.sin(TAU * (t - tm.kimse) / 0.5), boy: 1 });
  if (wBen > 0.6) hc.isaret('L', [gogus[0] + 6, gogus[1] - 120]);   // parmak kendine (yukarı), kılıflara değil
  if (hCene > 0.6) hc.parmak('L', 1, { toplam: 1, yon: -Math.PI / 2 - 0.25, boy: 0.95 });
  if (t < tm.kap + 0.05) { kc.tut('R'); nc.tut('L'); dc.tut('L'); }
  if (kSay > 0.6 && kN > 0) kc.parmak('R', kN, { toplam: 4, yon: -Math.PI / 2, ac: 0.32, boy: 0.85 });
  if (nKenar && t >= tm.insKes) nc.tut('L');
  if (nFis && !(fisH && t >= tm.fisHIn)) nc.tut('L');
  if (nTers && t >= tm.ters - 0.05 && t < tm.tersBit + 0.45) nc.tut('R');
  if (nBak > 0.6) nc.tut('R');
  if (nCene > 0.6) nc.parmak('L', 1, { toplam: 1, yon: -Math.PI / 2 - 0.25, boy: 0.95 });
  if (dTek > 0.6) dc.parmak('R', 1, { toplam: 1, yon: -Math.PI / 2 + 0.32 * Math.sin(TAU * (t - tm.d2) / 0.45), boy: 1.15 });   // "olmaz": parmak sallanır
  if (t >= tm.fisD - 0.05 && t < tm.fisDBirak + 0.4) dc.tut('L');
  if (dParmak) dc.parmak('R', 1, { toplam: 1, yon: -Math.PI / 2 - 0.25, boy: 0.95 });
  if (id === 'cevap') dc.parmak('R', 1, { toplam: 1, yon: -Math.PI / 2 - 0.4, boy: 1 });
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem('defne', dp, 'head'), { son: tm.proof, k: dp.s / 245 });
}
