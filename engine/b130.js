// Bölüm 130 · KARLI OTOPARK (v4 "hikâye" dili, hikâye bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_130_v5.md).
// Logline: Ocak ayında Hikmet Bey pazartesi sabahı arabasını öbür arabaların hizasına dümdüz park eder, akşam komşusuyla
// döner; salı öğlen arabası iki park yerinin ortasında, çizgiye yamuk basıyordur. Arabaya kimse dokunmamıştır.
// Gösterme (belge, en kritik kural): KAR HİÇBİR KAREDE YOK. Zemin, araba üstü, kenarda yığın, kürek, tuz, kar lastiği,
// yağan tane, beyaz örtü yok; beyaz araba yok. Pazartesi sahneleri araba camından: kapı paneli zemini örter (zemin görünmez).
// Pazartesi arabalar birbirine hizalı, çizgi görünmez. Salı güneşli, kuru asfalt, beyaz çizgiler net. Duvarda çizgi ya da
// numara levhası yok (olsaydı karda da hizalanılırdı): numaralar yalnız asfaltta. Takoz yok.
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2, D2R = Math.PI / 180;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar_ = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Kıyafet (ocak): kadro kartından türetilmiş, yüz ve oranlar aynı ═══════════════════════════
// Hikmet: açık deve tüyü palto (içte hardal yelek görünür), bordo atkı. Necmi: hırkasının üstüne hardal atkı. Defne: kendi
// ceketi ve fuları (kartı aynen). Komşu (yan karakter, yalnız akşam sahnesinde direksiyonda): konuşmaz.
const HK = 'b130_hikmet', NK = 'b130_necmi', KM = 'b130_komsu';
if (!H.CARDS[HK]) {
  const h = H.CARDS.hikmet, n = H.CARDS.necmi, g = H.CARDS.genc;
  H.CARDS[HK] = {
    ...h, key: HK, seed: 1301, top: '#D19A2E', scarf: '#8E2A2E', scarfDot: '#D9B25A',
    torso: { ...h.torso, color: '#9A7552', shade: '#7E5E40' }, arm: { ...h.arm, color: '#9A7552', shade: '#7E5E40' },
    features: ['blazer', 'scarf', 'hairSlick', 'greyTemples', 'mustacheCurl', 'glassesBold'],
  };
  H.CARDS[NK] = { ...n, key: NK, seed: 1302, scarf: '#C9902E', scarfDot: '#7E5A1C', features: [...n.features, 'scarf'] };
  H.CARDS[KM] = {
    ...g, key: KM, name: 'Komşu', role: 'komşu (yan karakter)', seed: 1303,
    torso: { ...g.torso, color: '#4B5E54', shade: '#3B4C43' }, arm: { ...g.arm, color: '#4B5E54', shade: '#3B4C43' },
    skin: '#CF9A72', skinShade: '#B5805A', hair: '#3A302A', features: ['hairSlick', 'mustacheThick'],
  };
}
const WHO = { hikmet: HK, necmi: NK, defne: 'defne' };

const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.12, open: 0, w: 0.95 },
  gul: { brow: 0.05, browTilt: -0.16, eye: 0.6, pupil: 1, curve: 0.85, open: 0, w: 1.2, smileEyes: true },
  sirit: { brow: 0.04, browTilt: -0.1, eye: 0.85, pupil: 1, curve: 0.6, open: 0, w: 1.05 },
  saskin: { brow: 0.1, browTilt: -0.06, eye: 1.25, pupil: 0.75, curve: -0.05, open: 0, w: 0.7 },
  itiraz: { brow: 0.08, browTilt: -0.2, eye: 1.12, pupil: 0.85, curve: -0.12, open: 0, w: 0.85 },
  emin: { brow: -0.02, browTilt: 0.12, eye: 0.95, pupil: 1, curve: 0.22, open: 0, w: 0.9 },
  dikkat: { brow: 0.08, browTilt: -0.06, eye: 1.08, pupil: 0.9, curve: 0.06, open: 0, w: 0.85 },
  memnun: { brow: 0.03, browTilt: -0.08, eye: 0.9, pupil: 1, curve: 0.45, open: 0, w: 0.95 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.02, open: 0, w: 0.8 },
};

// ═══════════════════════════ Renkler ═══════════════════════════
const ASF = '#5D6A61', ASF2 = '#53605A', CIZ = '#F2EEE2';
const CAR = {
  hikmet: { renk: '#C2412F', golge: '#9A3325' },   // Hikmet'in arabası (kırmızı)
  teal: { renk: '#2F7F7A', golge: '#25655F' },
  hardal: { renk: '#D19A2E', golge: '#AE7D20' },
  gri: { renk: '#7E8A86', golge: '#66716D' },
  lacivert: { renk: '#3E5A76', golge: '#31485E' },
  komsu: { renk: '#6E8A9A', golge: '#58707E' },     // komşunun arabası (gri mavi)
};
const CAM = '#86ABA8', CAM2 = '#A9C8C4', CAMK = '#3F5C5E';

// ═══════════════════════════ Salı: otopark, arkadan bakış (dünya = ekran, zoom 1) ═══════════════════════════
// Perspektif: kaçış noktası (540, 260); derinlik k zemin y'sinden: y = 260 + 1500 k. Hikmet k = 1 (ayak 1760).
const VY = 260, VX = 540;
const kY = k => VY + 1500 * k;
const CK = 0.85, CY = kY(CK);                        // araba sırası: zemin teması ≈ 1535
const DUVAR = kY(0.7);                               // bina dibi ≈ 1310
const ARABA = { x: 462, y: CY, w: 650, h: 520, yaw: 19 * D2R };   // Hikmet'in arabası (arka yüz ortası; burnu sağa-geriye)
const CIZGI_X = 540;                                 // çizgi L2: arabanın altından geçer
const SPOT = 2.5 / 1.8 * 650;                        // park yeri genişliği (araba derinliğinde)
const KS = { hikmet: [250, kY(1.0), 250], necmi: [770, kY(1.04), 234], defne: [962, kY(0.88), 216] };   // x, ayak, ölçek
const KEYOF = { hikmet: HK, necmi: NK, defne: 'defne' };
const kisiS = (k, o = {}) => H.kisi(KEYOF[k], { x: KS[k][0], y: KS[k][1], s: KS[k][2], ...POZ.dur, ...o });

function bina(K, t, { x0 = -600, x1 = 1700, dib = DUVAR, cati = 700, isik = 'gunduz' } = {}) {
  // iş yeri: açık kum rengi cephe, iki sıra pencere, giriş saçağı. Duvarda çizgi, numara ya da levha yok.
  const { ctx } = K, ak = isik === 'aksam';
  K.rect(x0, cati, x1 - x0, dib - cati, ak ? '#B8A07E' : '#DCC9A3', LW, 0);
  K.rect(x0, cati - 26, x1 - x0, 30, ak ? '#8E7A5E' : '#B79E74', LW, 0);           // korkuluk
  for (let x = x0 + 40; x < x1 - 120; x += 230) {
    for (const y of [cati + 60, cati + 250]) {
      if (y + 150 > dib - 120) continue;
      K.rect(x, y, 150, 150, ak ? '#F2C66E' : CAM, LW * 0.8, 4);
      if (!ak) { ctx.save(); ctx.beginPath(); ctx.rect(x, y, 150, 150); ctx.clip(); K.poly([[x + 30, y], [x + 70, y], [x + 10, y + 150], [x - 30, y + 150]], CAM2, 0); ctx.restore(); }
      K.line(x + 75, y, x + 75, y + 150, 4, INK);
      K.rect(x - 8, y + 150, 166, 14, ak ? '#8E7A5E' : '#C4AD84', LW * 0.6, 3);
    }
  }
  K.rect(x0, dib - 22, x1 - x0, 22, '#9AA19A', LW * 0.7, 0);                       // bordür
}
// Güvercin döngüsü (çatı korkuluğunda gezinen iki kuş; doğrusal yürüyüş + gagalama)
function guvercinler(K, t, x0, y, n = 2) {
  for (let i = 0; i < n; i++) {
    const per = 7 + i * 2.3, u = ((t / per + i * 0.37) % 1 + 1) % 1, x = x0 + i * 240 + 160 * Math.sin(TAU * u), yon = Math.cos(TAU * u) >= 0 ? 1 : -1;
    const gaga = Math.max(0, Math.sin(TAU * (t * 1.3 + i * 0.4))) ** 6;
    const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(yon, 1);
    K.ell(0, -22, 26, 17, '#8D96A0', LW * 0.55);
    K.circ(20, -40 + 12 * gaga, 11, '#7C8590', LW * 0.55);
    K.poly([[29, -41 + 12 * gaga], [38, -38 + 12 * gaga], [29, -35 + 12 * gaga]], '#D9A43A', 0);
    K.line(-6, -6, -8, 0, 4, '#C2412F'); K.line(6, -6, 6, 0, 4, '#C2412F');
    ctx.restore();
  }
}
// Zemin çizgisi (perspektif): x0 araba derinliğindeki yeri; yA..yB arası
function zeminCizgi(K, x0, yA = DUVAR + 4, yB = 2000) {
  const at = y => { const k = (y - VY) / 1500, x = VX + (x0 - VX) * k / CK, w = 46 * k; return [x, w]; };
  const [xa, wa] = at(yA), [xb, wb] = at(yB);
  K.poly([[xa - wa / 2, yA], [xa + wa / 2, yA], [xb + wb / 2, yB], [xb - wb / 2, yB]], CIZ, 0);
}
// Arabanın arka yüzü (arkadan bakış). yaw > 0: burun sağa-geriye döner, sağ yan görünür (yamuk park).
function arabaArka(K, c) {
  const { x, y, w, h, renk, golge } = c, yaw = c.yaw || 0;
  const wf = w * Math.cos(yaw), sg = yaw >= 0 ? 1 : -1, sw = w * 1.25 * Math.sin(Math.abs(yaw));
  const yB = y - h * 0.15, yS = y - h * 0.57, yR = y - h;
  const xr = x + sg * wf / 2, fx = xr + sg * sw, rise = sw * 0.5, shr = 0.9;
  const F = yy => y + (yy - y) * shr - rise;
  K.ell(x + sg * sw * 0.4, y - 3, wf / 2 + sw * 0.55, h * 0.045, 'rgba(25,35,32,0.4)', 0);
  // arka tekerler (tamponun altında görünür)
  for (const s of [-1, 1]) K.rect(x + s * (wf / 2 - w * 0.13) - w * 0.075, y - h * 0.24, w * 0.15, h * 0.24, '#2B2F33', LW * 0.7, 10);
  if (sw > 3) {   // görünen yan: alt gövde, cam, ön teker
    K.rect(fx - sg * sw * 0.22 - w * 0.055, F(y - h * 0.22), w * 0.11, h * 0.22 * shr, '#2B2F33', LW * 0.7, 8);
    K.poly([[xr, yB], [fx, F(yB)], [fx, F(yS)], [xr, yS]], golge, LW);
    K.poly([[x + sg * wf * 0.43, yS], [fx - sg * sw * 0.08, F(yS)], [fx - sg * sw * 0.3, F(yR + h * 0.02)], [x + sg * wf * 0.31, yR]], '#6F918E', LW);
    K.line(xr + sg * sw * 0.45, yS + (F(yS) - yS) * 0.45 + 4, xr + sg * sw * 0.45, yB + (F(yB) - yB) * 0.45 - 6, LW * 0.6, INK);   // kapı aralığı
    K.ell(fx - sg * 6, F(yS + h * 0.12), 8, 12, '#F2D27A', LW * 0.5);              // yan sinyal
  }
  // kabin
  K.poly([[x - wf * 0.44, yS], [x + wf * 0.44, yS], [x + wf * 0.32, yR], [x - wf * 0.32, yR]], renk, LW);
  K.poly([[x - wf * 0.37, yS - h * 0.035], [x + wf * 0.37, yS - h * 0.035], [x + wf * 0.27, yR + h * 0.065], [x - wf * 0.27, yR + h * 0.065]], CAM, LW * 0.8);
  const { ctx } = K; ctx.save(); K.path([[x - wf * 0.37, yS - h * 0.035], [x + wf * 0.37, yS - h * 0.035], [x + wf * 0.27, yR + h * 0.065], [x - wf * 0.27, yR + h * 0.065]]); ctx.clip();
  K.poly([[x - wf * 0.1, yR], [x + wf * 0.02, yR], [x - wf * 0.2, yS], [x - wf * 0.32, yS]], CAM2, 0); ctx.restore();
  // alt gövde
  K.rect(x - wf / 2, yS, wf, yB - yS, renk, LW, h * 0.06);
  K.rect(x - wf / 2 + 4, yB - h * 0.11, wf - 8, h * 0.11, golge, LW * 0.8, h * 0.04);   // tampon
  K.line(x - wf * 0.42, yS + h * 0.06, x + wf * 0.42, yS + h * 0.06, LW * 0.6, golge);  // bagaj çizgisi
  for (const s of [-1, 1]) {   // stop lambaları
    const sx = x + s * (wf / 2 - wf * 0.13);
    K.rect(sx - wf * 0.11, yS + h * 0.08, wf * 0.22, h * 0.11, c.sinyal && s === 1 ? '#F2A33A' : '#B8322A', LW * 0.7, 8);
    K.rect(sx - wf * 0.09, yS + h * 0.1, wf * 0.07, h * 0.05, '#E26A55', 0, 4);
  }
  K.rect(x - wf * 0.13, yB - h * 0.27, wf * 0.26, h * 0.1, '#F1ECDD', LW * 0.7, 6);      // plaka (yazısız)
  for (let i = 0; i < 3; i++) K.rect(x - wf * 0.1 + i * wf * 0.075, yB - h * 0.24, wf * 0.05, h * 0.04, '#7E8A86', 0, 2);
  K.rect(x + wf * 0.26, yB - 6, wf * 0.08, h * 0.035, '#3A3F3C', LW * 0.5, 4);         // egzoz
}

// Salı sahnesi (geniş, ikili ve Hikmet planı aynı dünya)
function saliArka(K, t) {
  M.acikHava(K, { x0: -800, x1: 1900, floorY: DUVAR, zemin: 'asfalt', gunes: 0.55, siluet: true, t: t + 12 });
  bina(K, t);
  guvercinler(K, t, 120, 674);
  // bayrak direği (döngü: bayrak dalgalanır; sürekli rüzgâr)
  const fx = 1010; K.line(fx, 700, fx, 480, 8, INK);
  const { ctx } = K; ctx.beginPath(); ctx.moveTo(fx, 490);
  for (let i = 0; i <= 10; i++) ctx.lineTo(fx + i * 14, 490 + 6 * Math.sin(TAU * (t * 1.1 - i / 10)));
  for (let i = 10; i >= 0; i--) ctx.lineTo(fx + i * 14, 560 + 6 * Math.sin(TAU * (t * 1.1 - i / 10)));
  ctx.closePath(); K.fs('#C2412F', LW * 0.6);
  // zemin çizgileri: L1, L2, L3 (L1/L3 kadraj dışına açılır); arabanın altından geçen L2 net
  for (const k of [-2, -1, 0, 1, 2]) zeminCizgi(K, CIZGI_X + k * SPOT);
}

// ═══════════════════════════ Yan görünüş sedan (pazartesi sabah ve akşam, camdan plan) ═══════════════════════════
// Yerel birim (yön +1: burun sağda), zemin y = 0. o: dünyadaki zemin noktası, k ölçek, yon ±1.
const SED = {
  govde: [[-1000, -120], [-1015, -420], [-760, -470], [-540, -790], [300, -800], [600, -480], [980, -440], [1012, -330], [1000, -120]],
  camA: [[-690, -488], [-90, -488], [-90, -755], [-515, -755]],     // arka cam
  camO: [[-25, -488], [520, -488], [300, -762], [-25, -762]],      // ön cam
  teker: [-640, 640], r: 138,
};
function yerel(c, [x, y]) { return [c.x + c.yon * x * c.k, c.y + y * c.k]; }
const camPoly = (c, ad) => SED[ad].map(p => yerel(c, p));
// İç: koltuk başlıkları ve koyu iç (camlardan görünür). Karakterlerden önce.
function sedanIc(K, c) {
  const { ctx } = K;
  for (const ad of ['camA', 'camO']) { ctx.save(); K.path(camPoly(c, ad)); ctx.clip(); ctx.globalAlpha = 0.28; K.path(camPoly(c, ad)); ctx.fillStyle = '#26302E'; ctx.fill(); ctx.restore(); }
  for (const [x, y] of [[-380, -640], [170, -650]]) { const p = yerel(c, [x, y]); K.rect(p[0] - 46 * c.k, p[1] - 70 * c.k, 92 * c.k, 140 * c.k, '#4A3B30', LW * 0.6, 26 * c.k); }
}
// Gövde: camlar delik (evenodd), kapılar, teker, lamba. Karakterlerden sonra.
function sedanGovde(K, c, t) {
  const { ctx } = K, lw = LW;
  const yol = () => { K.path(SED.govde.map(p => yerel(c, p))); for (const ad of ['camA', 'camO']) { const q = camPoly(c, ad); ctx.moveTo(q[0][0], q[0][1]); for (const p of q.slice(1)) ctx.lineTo(p[0], p[1]); ctx.closePath(); } };
  // cam yansıması (yarı saydam şerit; içi görünür)
  for (const ad of ['camA', 'camO']) {
    ctx.save(); K.path(camPoly(c, ad)); ctx.clip(); ctx.globalAlpha = 0.22;
    const q = camPoly(c, ad), xs = q.map(p => p[0]), a = Math.min(...xs), b = Math.max(...xs), y0 = Math.min(...q.map(p => p[1])), y1 = Math.max(...q.map(p => p[1]));
    const ph = ((t * 0.12 * (c.yansima || 1)) % 1 + 1) % 1, xx = a - 200 + ph * (b - a + 400);
    K.poly([[xx, y0], [xx + 70, y0], [xx - 60, y1], [xx - 130, y1]], '#FFFFFF', 0); ctx.restore();
  }
  yol(); ctx.fillStyle = c.renk; ctx.fill('evenodd');
  ctx.save(); yol(); ctx.clip('evenodd');
  const alt = yerel(c, [0, -260]); ctx.fillStyle = c.golge; ctx.fillRect(alt[0] - 1200 * c.k, alt[1], 2400 * c.k, 140 * c.k);   // etek gölgesi
  ctx.restore();
  yol(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  // kapı aralıkları, kollar, ayna
  for (const x of [-90, -25]) { const a = yerel(c, [x, -488]), b = yerel(c, [x, -150]); K.line(a[0], a[1], b[0], b[1], lw * 0.7); }
  { const a = yerel(c, [560, -470]), b = yerel(c, [560, -170]); K.line(a[0], a[1], b[0], b[1], lw * 0.7); const d = yerel(c, [-700, -470]), e = yerel(c, [-700, -170]); K.line(d[0], d[1], e[0], e[1], lw * 0.7); }
  for (const x of [-230, 390]) { const p = yerel(c, [x, -420]); K.rect(p[0] - 34 * c.k, p[1] - 9 * c.k, 68 * c.k, 18 * c.k, '#B9C0BA', lw * 0.6, 8 * c.k); }
  { const p = yerel(c, [585, -500]); K.ell(p[0] + c.yon * 30 * c.k, p[1], 44 * c.k, 30 * c.k, c.golge, lw * 0.8); }
  { const kuşak = [yerel(c, [-1005, -330]), yerel(c, [1005, -330])]; K.line(kuşak[0][0], kuşak[0][1], kuşak[1][0], kuşak[1][1], 5, c.golge); }
  // tekerler (dönme açısı c.aci)
  for (const wx of SED.teker) {
    const p = yerel(c, [wx, -SED.r]), r = SED.r * c.k;
    ctx.save(); ctx.beginPath(); ctx.arc(p[0], p[1] - 4 * c.k, r + 20 * c.k, Math.PI, TAU); ctx.closePath(); ctx.fillStyle = '#26302B'; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
    K.circ(p[0], p[1], r, '#2F3336', lw); K.circ(p[0], p[1], r * 0.55, '#B9C0BA', lw * 0.8);
    for (let i = 0; i < 5; i++) { const a = (c.aci || 0) + i * TAU / 5; K.line(p[0] + Math.cos(a) * r * 0.16, p[1] + Math.sin(a) * r * 0.16, p[0] + Math.cos(a) * r * 0.48, p[1] + Math.sin(a) * r * 0.48, lw * 0.8, INK); }
  }
  // farlar
  { const p = yerel(c, [990, -380]); K.ell(p[0], p[1], 14 * c.k, 26 * c.k, c.far ? '#FBE7A0' : '#F4EFE4', lw * 0.6); const q = yerel(c, [-1008, -380]); K.rect(q[0] - 9 * c.k, q[1] - 26 * c.k, 18 * c.k, 52 * c.k, '#B8322A', lw * 0.6, 6 * c.k); }
}
// Karakteri cam(lar)a kırp: gövdesi kapı panelinin arkasında kalır, alt tarafı hiçbir zaman görünmez
function camdan(K, c, fn) { const { ctx } = K; ctx.save(); ctx.beginPath(); for (const ad of ['camA', 'camO']) { const q = camPoly(c, ad); ctx.moveTo(q[0][0], q[0][1]); for (const p of q.slice(1)) ctx.lineTo(p[0], p[1]); ctx.closePath(); } ctx.clip(); fn(); ctx.restore(); }
// Başı istenen noktaya koy (kırpılmış oturan karakter)
function basa(key, p, hx, hy) { const h = H.eklem(key, p, 'head'); p.x += hx - h[0]; p.y += hy - h[1]; return p; }

// ═══════════════════════════ Kuşbakışı otopark (salı) ═══════════════════════════
const OXU = 9000;
const U = { sira: 760, boy: 460, ara: 300, en: 214, serit: 1230, sira2: 1440 };   // A sırası: y 760..1220 (burun yukarıda)
function arabaUst(K, x, y, ang, c, L = U.boy - 40, Wd = U.en) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  K.rect(-Wd / 2 + 8, -L / 2 + 10, Wd, L, 'rgba(25,35,32,0.35)', 0, 50);
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) K.rect(sx * Wd / 2 - 16, sy * L * 0.3 - 30, 32, 60, '#2B2F33', 0, 8);
  K.rect(-Wd / 2, -L / 2, Wd, L, c.renk, LW, 52);
  K.poly([[-Wd * 0.4, -L * 0.2], [Wd * 0.4, -L * 0.2], [Wd * 0.34, -L * 0.04], [-Wd * 0.34, -L * 0.04]], CAMK, LW * 0.7);   // ön cam
  K.rect(-Wd * 0.34, -L * 0.04, Wd * 0.68, L * 0.3, c.golge, LW * 0.7, 14);                                          // tavan
  K.poly([[-Wd * 0.34, L * 0.26], [Wd * 0.34, L * 0.26], [Wd * 0.38, L * 0.37], [-Wd * 0.38, L * 0.37]], CAMK, LW * 0.7);    // arka cam
  for (const s of [-1, 1]) { K.ell(s * (Wd / 2 + 10), -L * 0.17, 13, 9, c.golge, LW * 0.5); K.rect(s * Wd * 0.3 - 18, -L / 2 + 6, 36, 14, '#F4EFE4', 0, 5); K.rect(s * Wd * 0.3 - 18, L / 2 - 18, 36, 12, '#B8322A', 0, 4); }
  ctx.restore();
}
function insanUst(K, x, y, ang, c) {   // kuşbakışı insan: omuzlar + baş (saç)
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  K.ell(0, 0, 58, 30, c.govde, LW * 0.8); if (c.atki) K.ell(0, 4, 30, 20, c.atki, LW * 0.6);
  K.circ(0, -2, 26, c.sac, LW * 0.8); if (c.tepe) K.circ(0, -4, 15, c.tepe, 0);
  ctx.restore();
}
function kusbakisi(K, t, tm) {
  const { ctx } = K, ox = OXU;
  K.rect(ox - 600, -400, 2400, 2800, ASF, 0);
  // bina çatısı (üstte) ve kaldırım
  K.rect(ox - 600, -400, 2400, U.sira - 90 + 400, '#B79E74', LW, 0);
  for (let x = ox - 560; x < ox + 1700; x += 160) K.rect(x, U.sira - 380, 120, 120, '#A48A62', LW * 0.6, 8);
  K.rect(ox - 600, U.sira - 90, 2400, 60, '#9AA19A', LW, 0);
  // döngü: çatıda güvercin (kuşbakışı)
  for (let i = 0; i < 2; i++) { const u = ((t / (6 + i * 1.7) + i * 0.4) % 1 + 1) % 1, gx = ox + 120 + i * 520 + 180 * Math.sin(TAU * u), gy = U.sira - 170 + i * 20; K.ell(gx, gy, 22, 14, '#8D96A0', LW * 0.5, Math.cos(TAU * u) > 0 ? 0 : Math.PI); K.circ(gx + 18 * Math.sign(Math.cos(TAU * u) || 1), gy, 9, '#7C8590', LW * 0.5); }
  // A sırası çizgileri ve numaralar (13–16)
  const x0 = ox + CIZGI_X;
  for (let i = -3; i <= 3; i++) { const x = x0 + i * U.ara; K.rect(x - 7, U.sira - 30, 14, U.boy + 30, CIZ, 0, 3); }
  ['12', '13', '14', '15', '16', '17'].forEach((s, i) => K.text(s, x0 + (i - 2.5) * U.ara, U.sira + U.boy - 18, 48, '#E9E4D6', 900));
  // B sırası (karşı sıra, burun aşağıda)
  for (let i = -3; i <= 3; i++) { const x = x0 + i * U.ara + 120; K.rect(x - 7, U.sira2, 14, U.boy + 200, CIZ, 0, 3); }
  // A sırası arabaları: öbürleri çizgiye tam oturur, Hikmet'inki iki yerin ortasında, yamuk
  arabaUst(K, x0 - 2 * U.ara + U.ara / 2 - 0, U.sira + U.boy / 2 - 10, 0, CAR.teal);
  arabaUst(K, x0 + 1.5 * U.ara, U.sira + U.boy / 2 - 10, 0, CAR.hardal);
  arabaUst(K, x0 - 3 * U.ara + U.ara / 2, U.sira + U.boy / 2 - 10, 0, CAR.lacivert);
  arabaUst(K, x0 + 2.5 * U.ara, U.sira + U.boy / 2 - 10, 0, CAR.gri);
  arabaUst(K, x0 - 14, U.sira + U.boy / 2, -11 * D2R, CAR.hikmet);
  // B sırası (yalnız üst kısmı kadrajda)
  [CAR.gri, CAR.teal, CAR.lacivert, CAR.hardal].forEach((c, i) => arabaUst(K, x0 + (i - 1.5) * U.ara + 120, U.sira2 + 30 + U.boy / 2, Math.PI, c));
  // sayaçta şeritten bir araba geçer (soldan sağa, sabit hız): yeni olay, cevaba dokunmaz
  if (tm && t > tm.kes.sayac2) { const x = ox - 400 + (t - tm.kes.sayac2 - 0.6) * 420; arabaUst(K, x, U.serit + 105, Math.PI / 2, CAR.lacivert); }
  void tm;
}

// ═══════════════════════════ build ═══════════════════════════
const OXP = 3000, OXA = 6000;                        // pazartesi sabah, pazartesi akşam (camdan planlar)
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    h1: T('h1'), h1s: T('h1>'), duz: T('h1:3'),
    h2: T('h2'), ocak: T('h2:0'), obur: T('h2:2'), hiza: T('h2:4'), park: T('h2:5'), h2s: T('h2>'),
    h2b: T('h2b'), komsu: T('h2b:2'), arabasiyla: T('h2b:3'), benimki: T('h2b:5'), kaldi: T('h2b:7'), h2bs: T('h2b>'),
    h3: T('h3'), herkes: T('h3:3'), h3s: T('h3>'),
    n2: T('n2'), itmis: T('n2:1'), n2s: T('n2>'), d1: T('d1'), cekici: T('d1:2'), d1s: T('d1>'),
    h4: T('h4'), kimse: T('h4:1'), h4s: T('h4>'), h4b: T('h4b'), yerde: T('h4b:4'), boya: T('h4b:6'), h4bs: T('h4b>'),
    h5: T('h5'), h5s: T('h5>'),
  };
  tm.kes = { pzt: tm.h2 - 0.3, aksam: tm.h2b - 0.3, ust: tm.h3 - 0.3, grup: tm.herkes, ikili: tm.n2 - 0.2, hikmet: tm.h4 - 0.25, sayac: cd0, sayac2: cd0 + 5 };
  tm.dur = tm.hiza + 0.25;                      // pazartesi: araba komşusunun hizasında durur
  tm.kalk = tm.arabasiyla - 0.1;                // akşam: komşunun arabası kalkar
  // Kameralar [zoom, cx, cy]
  const KAM = {
    genis: [1.05, 590, 1000], grup: [1.08, 596, 1030],
    ikili: [1.42, 868, 1285], hikmet: [1.36, 240, 1222], hikmet2: [1.43, 254, 1236],   // (10 Ara, görüntü düzeltmesi) kadraj sola alındı: Necmi'nin omzu kenarda yarım kalmasın
    pzt: [1.6, OXP - 140, 1500 - 722], aksam: [1.6, OXA + 150, 1500 - 722],
    ust: [1.0, OXU + 540, 1020], ust2: [1.08, OXU + 540, 1000],
  };
  const film = H.sahneler([
    { id: 'sali0', t0: 0, sali: true, cam: [[0, ...KAM.genis], [tm.kes.pzt - 0.1, 1.08, 592, 1008]] },
    { id: 'pzt', t0: tm.kes.pzt, cam: [[0, KAM.pzt[0], KAM.pzt[1] + 30, KAM.pzt[2]], [tm.kes.aksam - 0.1, KAM.pzt[0] * 1.02, KAM.pzt[1] - 30, KAM.pzt[2]]] },
    { id: 'aksam', t0: tm.kes.aksam, cam: [[0, KAM.aksam[0], KAM.aksam[1] - 30, KAM.aksam[2]], [tm.kes.ust - 0.1, KAM.aksam[0] * 1.02, KAM.aksam[1] + 30, KAM.aksam[2]]] },
    { id: 'ust', t0: tm.kes.ust, kisa: true, cam: [[0, ...KAM.ust], [tm.kes.grup - 0.05, KAM.ust[0] * 1.03, KAM.ust[1], KAM.ust[2]]] },
    { id: 'grup', t0: tm.kes.grup, sali: true, cam: [[0, ...KAM.grup], [tm.kes.ikili - 0.1, KAM.grup[0] * 1.02, KAM.grup[1], KAM.grup[2]]] },
    { id: 'ikili', t0: tm.kes.ikili, sali: true, cam: [[0, ...KAM.ikili], [tm.kes.hikmet - 0.1, KAM.ikili[0] * 1.04, KAM.ikili[1] - 6, KAM.ikili[2]]] },
    { id: 'hikmet', t0: tm.kes.hikmet, sali: true, cam: [[0, ...KAM.hikmet], [tm.h4b + 0.2, ...KAM.hikmet2], [tm.kes.sayac - 0.1, KAM.hikmet2[0] * 1.03, KAM.hikmet2[1] + 4, KAM.hikmet2[2]]] },
    { id: 'sayac', t0: tm.kes.sayac, sali: true, cam: [[0, ...KAM.genis]] },
    { id: 'sayac2', t0: tm.kes.sayac2, cam: [[0, ...KAM.ust2]] },
    { id: 'buldum', t0: tm.buldum - 0.05, sali: true, kisa: true, cam: [[0, ...KAM.ikili]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/zoom|aynı hedef|sert kesme sayısı/.test(w)) console.error('sahne uyarısı: ' + w);
  // Zaman çizelgesi: konuşanlar kıyafetli kartlara (dudak ve balon kuyruğu)
  const tlR = { ...tl, lines: tl.lines.map(l => ({ ...l, who: WHO[l.who] || l.who })) };
  // Altyazı kopyası: balon kesmeden önce söner (kesmenin öbür yanına yarı saydam balon taşınmaz)
  const kesL = film.kesmeler;
  const tlS = { ...tlR, lines: tlR.lines.map(l => { const k = kesL.find(c => c > l.t0 + 0.1 && c < l.t1 + 0.35); return k ? { ...l, t1: Math.min(l.t1, k - 0.32) } : l; }) };
  return { tm, film, tlR, tlS, tlA: { ...tl, lines: [] }, KAM };
}

// ═══════════════════════════ draw ═══════════════════════════
function itme(cam, u, z, ax, ay) {
  const z0 = cam.zoom, z1 = z0 * (1 + z * u), wx = cam.cx + (ax - 540) / z0, wy = cam.cy + (ay - 960) / z0;
  cam.zoom = z1; cam.cx = wx - (ax - 540) / z1; cam.cy = wy - (ay - 960) / z1;
}
const YA = { sali0: 650, grup: 650, ikili: 1335, hikmet: 1320, pzt: 1330, aksam: 1330, ust: 1320, sayac: 650, sayac2: 1320, buldum: 1335 };
// Sayaç (sözsüz; "İpucu geliyor" yok): kartın hemen altında tek satır, hap + rozet. Sahneyi karartmaz, yüzlere binmez.
function sayac(K, t, t1, y, dur = 10) {
  const t0 = t1 - dur;
  if (t < t0 - 0.05 || t >= t1) return;
  const { ctx } = K, inU = H.spring(t - (t0 - 0.05), H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, t1 - 0.3, 0.3));
  const left = Math.max(0, t1 - t), n = Math.min(dur, Math.ceil(left - 1e-6)), since = 1 - (left % 1 || 1);
  const pulse = 1 + 0.16 * (1 - ease.enter(clamp01(since / 0.35))), hot = n <= 3, r = 46;
  ctx.font = '900 50px Rubik'; const bw = ctx.measureText('SEN DE DÜŞÜN!').width + 44, tw = bw + 2 * r + 24, x0 = 540 - tw / 2;
  ctx.save(); ctx.translate(540, y); ctx.scale(inU * out, inU * out); ctx.translate(-540, -y);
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
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.006,
  kamera(cam, t, B) {
    const { tm } = S;
    if (B.sc.id === 'sayac') itme(cam, clamp01((t - tm.kes.sayac) / 5), 0.04, 540, 1150);
    if (B.sc.id === 'sayac2') itme(cam, clamp01((t - tm.kes.sayac2) / 5), 0.04, 540, 1050);
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    H.saatRozet(K, t, tm.kes.pzt, { y: B.top + 170, x: 540, saat: 12.5, yon: -1 });
    H.saatRozet(K, t, tm.kes.ust, { y: B.top + 170, x: 540, saat: 18.5, yon: 1 });
    H.zamanHapi(K, t, tm.kes.pzt + 0.2, tm.kes.pzt + 1.6, 'PAZARTESİ SABAH', { y: B.top + 64, saat: 8.5 });
    H.zamanHapi(K, t, tm.kes.aksam + 0.2, tm.kes.aksam + 1.6, 'PAZARTESİ AKŞAM', { y: B.top + 64, saat: 18.25 });
    H.zamanHapi(K, t, tm.kes.ust + 0.2, tm.kes.grup - 0.22, 'SALI ÖĞLEN', { y: B.top + 64, saat: 12.5 });
    const geri = id === 'pzt' || id === 'aksam';
    if (t < tm.end) H.altyazi(K, S.tlS, t, B.cam, B.heads, { y: YA[id] || 1300, kuyruksuz: geri || id === 'ust' || id === 'sayac2' });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

function sahne(K, t, S, B) {
  const id = B.sc.id;
  if (B.sc.sali) saliSahne(K, t, S, B);
  else if (id === 'pzt') pazartesiSabah(K, t, S, B);
  else if (id === 'aksam') pazartesiAksam(K, t, S, B);
  else if (id === 'ust' || id === 'sayac2') kusbakisi(K, t, S.tm);
}

// ——— Salı: geniş, ikili, Hikmet ———
const gulme = (t, a, b, g = 1) => { const u = pIn(t, a, b, 0.25); return { u, dy: -g * 7 * u * Math.abs(Math.sin(TAU * 2.4 * t)) }; };
function saliSahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tlR;
  saliArka(K, t);
  arabaArka(K, { ...ARABA, ...CAR.hikmet });
  const sayacta = id === 'sayac';
  // ——— Defne (arka sağ) ———
  const dp = kisiS('defne', { expr: IF.gul, head: { tilt: 0, look: [-0.35, 0.15] } });
  // ——— Necmi (ön sağ) ———
  const np = kisiS('necmi', { expr: IF.gul, head: { tilt: 0, look: [-0.5, 0.1] } });
  // ——— Hikmet (sol, arabasının yanında) ———
  const hp = kisiS('hikmet', { expr: IF.saskin, head: { tilt: 0, look: [0.45, 0.05] } });
  const HD = { hik: H.eklem(HK, hp, 'head'), nec: H.eklem(NK, np, 'head'), def: H.eklem('defne', dp, 'head') };
  const bak = (key, p, q) => { const h = H.eklem(key, p, 'head'); return [Math.max(-0.8, Math.min(0.8, (q[0] - h[0]) / 360)), Math.max(-0.2, Math.min(0.4, (q[1] - h[1]) / 420))]; };
  const arabaya = [ARABA.x + 60, ARABA.y - ARABA.h * 0.5];
  // Gülme pencereleri: kare 0'dan h1 sonuna, "herkes gülüyor"da, sayaçta ara ara (ağız kapalı, omuzlar sarsılır)
  const gN = [gulme(t, -1, tm.h1s + 0.3), gulme(t, tm.herkes - 0.1, tm.n2 - 0.05), gulme(t, tm.n2s + 0.05, tm.d1 + 0.1, 0.6), gulme(t, tm.d1s, tm.h4 + 0.1, 0.8)];
  const gD = [gulme(t, -1, tm.h1s + 0.4), gulme(t, tm.herkes, tm.n2s + 0.2), gulme(t, tm.d1s + 0.1, tm.h4 + 0.2, 0.7)];
  let nDy = gN.reduce((a, g) => a + g.dy, 0), dDy = gD.reduce((a, g) => a + g.dy, 0);
  if (sayacta) { const u = t - tm.cd0; nDy = -5 * Math.max(0, Math.sin(TAU * u / 3.1)) ** 2 * Math.abs(Math.sin(TAU * 2.4 * t)); dDy = 0; }
  // ——— Hikmet ———
  const hO = { heads };
  if (t < tm.h1s + 0.3) {   // kare 0: avuçları arabaya açık, şaşkın; 0,3 sn'de kameraya döner
    const ac = 1 - W(t, tm.h1s - 0.1, 0.35);
    hp.head.look = kar_([0.55, 0.12], [0.08, 0.05], W(t, 0.3, 0.35));
    const p1 = [arabaya[0] - 240, hp.y - 0.98 * hp.s];
    hO.R = [kar_(H.elYeri(HK, hp, 'R', 'asagi'), p1, ac), ac, 'A'];
    if (t > 0.3) hp.expr = IF.itiraz;
    if (t >= tm.duz - 0.1) hO.L = [[hp.x - 0.75 * hp.s, hp.y - 1.25 * hp.s], pIn(t, tm.duz - 0.1, tm.h1s + 0.1, 0.25), 'B'];   // "dümdüz": sol el düz çizgi çizer
  } else if (id === 'grup') {   // herkes gülüyor: Hikmet sitemle onlara bakar
    hp.expr = IF.itiraz; hp.head.look = bak(HK, hp, HD.nec); Object.assign(hp, POZ.belde);
  } else if (id === 'ikili') {
    hp.expr = IF.itiraz; hp.head.look = bak(HK, hp, t < tm.d1 ? HD.nec : HD.def);
  } else if (id === 'hikmet') {
    hp.expr = IF.itiraz; hp.head.look = [0.12, 0.05];
    // "kimse": iki avuç aşağıda yana açılır (hayır), baş iki yana; "Çizgiler": sağ el çizgiyi gösterir; "boya": avuç yana
    const hayir = pIn(t, tm.kimse - 0.15, tm.h4s + 0.15, 0.28);
    if (hayir > 0.01) {
      const q = s => { const a = H.elYeri(HK, hp, s, 'yan'); return [a[0], a[1] + 0.35 * hp.s]; };
      hO.L = [q('L'), hayir, 'B']; hO.R = [q('R'), hayir, 'B'];
      hp.head.look = [0.22 * Math.sin(TAU * (t - tm.kimse) / 0.6) * hayir, 0.05];
    }
    const goster = pIn(t, tm.h4b - 0.1, tm.yerde + 0.25, 0.3);
    if (goster > 0.01) { hO.R = [[hp.x + 0.95 * hp.s, hp.y - 0.95 * hp.s], goster, 'A']; hp.head.look = kar_(hp.head.look, [0.6, 0.35], goster); hp.expr = IF.dikkat; }
    const boya = pIn(t, tm.boya - 0.1, tm.h4bs + 0.2, 0.28);
    if (boya > 0.01) { const a = H.elYeri(HK, hp, 'L', 'yan'); hO.L = [[a[0], a[1] + 0.25 * hp.s], boya, 'B']; }
    if (t >= tm.h5 - 0.1) { hp.expr = IF.emin; hp.head.look = [0, 0.05]; Object.assign(hp, POZ.belde); }
  } else if (sayacta) {   // sayaç: Hikmet başını kaşır, arabasına bakar (çizgiye değil)
    const u = t - tm.cd0; hp.expr = IF.dusun; hp.head.look = [0.4 + 0.15 * Math.sin(TAU * u / 4), 0.0];
    const kas = pIn(t, tm.cd0 + 1.2, tm.cd0 + 3.6, 0.35);
    if (kas > 0.01) { const h = H.eklem(HK, hp, 'head'); hO.L = [[h[0] - 0.42 * hp.s, h[1] - 0.25 * hp.s], kas, 'B']; }
  } else {   // buldum (arşiv)
    hp.expr = IF.saskin; hp.head.look = bak(HK, hp, HD.def);
  }
  // ——— Necmi ———
  const nO = { heads };
  np.y += nDy;
  if (t < tm.h1s + 0.3 || id === 'grup') {   // gülerek arabayı gösterir
    np.head.look = bak(NK, np, arabaya);
    if (id === 'grup') np.head.look = bak(NK, np, HD.hik);
    const g = id === 'grup' ? W(t, tm.kes.grup + 0.1, 0.3) : 1;
    nO.L = [[np.x - 1.15 * np.s, np.y - 1.55 * np.s], g, 'B'];
  } else if (id === 'ikili') {
    np.head.look = t < tm.d1 ? bak(NK, np, HD.hik) : bak(NK, np, HD.def);
    np.expr = t >= tm.n2 - 0.05 && t < tm.n2s + 0.1 ? IF.sirit : IF.gul;
    const it = pIn(t, tm.itmis - 0.2, tm.n2s + 0.15, 0.25);   // "itmiş": iki avuç ileri iter gibi
    if (it > 0.01) { nO.L = [[np.x - 0.55 * np.s, np.y - 1.6 * np.s], it, 'B']; nO.R = [[np.x + 0.15 * np.s, np.y - 1.6 * np.s], it, 'A']; }
  } else if (id === 'hikmet') {
    np.head.look = bak(NK, np, HD.hik); np.expr = IF.sirit;
  } else if (sayacta) {
    np.head.look = bak(NK, np, arabaya); np.expr = IF.sirit;
  }
  // ——— Defne ———
  const dO = { heads };
  dp.y += dDy;
  if (t < tm.h1s + 0.3 || id === 'grup') {
    dp.head.look = bak('defne', dp, id === 'grup' ? HD.hik : arabaya);
    Object.assign(dp, { armR: { sh: 26, el: -150 } });   // eli ağzında gülüyor (ağzı örtmez: el çenenin yanında)
  } else if (id === 'ikili') {
    dp.head.look = t < tm.d1 ? bak('defne', dp, HD.nec) : bak('defne', dp, HD.hik);
    dp.expr = t >= tm.d1 - 0.05 && t < tm.d1s + 0.1 ? IF.sirit : IF.gul;
    const ya = pIn(t, tm.d1 - 0.1, tm.d1s + 0.2, 0.25);   // "Ya da": sağ işaret parmağı kalkar
    if (ya > 0.01) dO.R = [H.elYeri('defne', dp, 'R', 'yukari'), ya, 'B'];
  } else if (id === 'hikmet') {
    dp.head.look = bak('defne', dp, HD.hik); dp.expr = IF.sirit;
  } else if (sayacta) {
    const u = t - tm.cd0; dp.expr = IF.dusun; dp.head.look = [-0.35 + 0.18 * Math.sin(TAU * u / 3.7), 0.18]; Object.assign(dp, POZ.dusun);
  } else {   // buldum (arşiv)
    dp.expr = H.EXPR ? IF.gul : IF.gul; Object.assign(dp, POZ.yukari); dp.y -= H.buldumHop(t, tm.buldum);
  }
  // çizim sırası: Defne (en arkada), Hikmet, Necmi (en önde)
  const d = oyna(K, t, tl, 'defne', dp, dO);
  if (id === 'ikili' && dO.R) d.isaret('R', [d.handR[0] + 2, d.handR[1] - 60]);
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem('defne', dp, 'head'), { son: tm.proof, k: dp.s / 245 });
  const hk = oyna(K, t, tl, HK, hp, hO);
  if (id === 'hikmet' && hO.R && pIn(t, tm.h4b - 0.1, tm.yerde + 0.25, 0.3) > 0.3) hk.isaret('R', [CIZGI_X, CY + 210]);
  const n = oyna(K, t, tl, NK, np, nO);
  if ((t < tm.h1s + 0.3 || id === 'grup') && nO.L) n.isaret('L', arabaya);
  heads[HK] = hk.head; heads[NK] = n.head; heads.defne = d.head;
}

// ——— Pazartesi sabah: Hikmet arabasını öbür arabanın hizasına park eder (camdan; zemin görünmez) ———
function pazartesiSabah(K, t, S, B) {
  const { tm } = S, { heads } = B;
  // Araba sola ilerler (kamera arabayı izler: araba dünyada sabit, arka plan sağa kayar), komşu arabanın hizasında durur.
  const yol = 520, u = ease.state(clamp01((t - tm.kes.pzt) / (tm.dur - tm.kes.pzt)));
  const kalan = yol * (1 - u);                          // arabanın daha gideceği yol (px)
  const c = { x: OXP, y: 1500, k: 1, yon: -1, ...CAR.hikmet, aci: -kalan / SED.r, yansima: 1 };
  // gök + iş yeri cephesi (uzak: yarı hızla kayar)
  const bx = -kalan * 0.45;
  K.rect(OXP - 1400, -600, 2800, 2600, M.ISIK.sabah.gok, 0);
  M.bulut(K, OXP - 400 + bx * 0.3 + t * 6, 560, 1.1, '#FBF6EC'); M.bulut(K, OXP + 420 + bx * 0.3 + t * 9, 470, 0.8, '#FBF6EC');
  bina(K, t, { x0: OXP - 1500 + bx, x1: OXP + 1500 + bx, dib: 1420, cati: 520 });
  // komşu araba (teal): bir sıra ötede, aynı yönde; Hikmet durduğunda direkleri hizalanır
  const ct = { x: OXP - kalan * 0.94 + 10, y: 1452, k: 0.92, yon: -1, ...CAR.teal, aci: 0, yansima: 0.6 };
  sedanIc(K, ct); sedanGovde(K, ct, t);
  sedanIc(K, c);
  // Hikmet direksiyonda (yandan, sola bakar); durunca sağa (komşuya) bakar, başını sallar; "park ettim"de el freni
  const hp = H.kisi(HK, { s: 205, view: 'side', facing: -1, expr: IF.dikkat, head: { tilt: 0, look: [0, 0] }, armL: { sh: 50, el: 60 }, armR: { sh: 55, el: 70 } });
  basa(HK, hp, OXP - 150, 1500 - 655);
  const don = pIn(t, tm.dur - 0.25, tm.park + 0.1, 0.3);
  if (don > 0.01) { hp.head.look = [-0.9 * don, 0.05]; hp.expr = IF.dikkat; }
  H.onayla(hp, t, tm.dur + 0.15, 1, 0.36);
  if (t > tm.dur + 0.4) hp.expr = IF.memnun;
  const dir = [OXP - 350, 1500 - 505];
  const elFren = pIn(t, tm.hiza + 0.22, tm.h2s + 0.4, 0.25);
  camdan(K, c, () => {
    K.ell(dir[0] - 30, dir[1] + 10, 16, 64, '#3A3F3C', LW * 0.8, -0.3);   // direksiyon
    const a = oyna(K, t, null, HK, hp, { heads, R: [dir, 1 - elFren * 0.7, 'A'] });
    heads[HK] = a.head;
  });
  sedanGovde(K, c, t);
}

// ——— Pazartesi akşam: komşunun arabasıyla eve döner (camdan; araba sağa gider, kamera izler) ———
function pazartesiAksam(K, t, S, B) {
  const { tm } = S, { heads } = B;
  const v = 620, tau = Math.max(0, t - tm.kalk), ivme = 0.9;
  const yolX = tau < ivme ? v * tau * tau / (2 * ivme) : v * (tau - ivme / 2);   // kalkış: kapalı form (hızlanır, sonra sabit)
  const c = { x: OXA, y: 1500, k: 1, yon: 1, ...CAR.komsu, aci: yolX / SED.r, far: true, yansima: 1.4 };
  const I = M.ISIK.aksam;
  K.rect(OXA - 1400, -600, 2800, 2600, I.gok, 0);
  K.circ(OXA + 380, 560, 70, I.gunes, 0);
  // sokak: uzak bloklar (yavaş), yakın dükkân sırası (hızlı), sokak lambaları (döngü: geçip gider)
  const uz = -yolX * 0.3, ya = -yolX;
  for (let i = -6; i < 12; i++) { const x = OXA - 1200 + i * 260 + (uz % 260), h = 360 + 140 * ((i * 37 + 11) % 5) / 4; K.rect(x, 1500 - 520 - h, 240, h + 600, '#9C8468', LW * 0.7, 0); for (let j = 0; j < 3; j++) K.rect(x + 40 + j * 60, 1500 - 470 - h + 40, 36, 50, (i + j) % 3 ? '#F2C66E' : '#7A6A55', 0, 3); }
  const P = 900, ofs = ((ya % P) + P) % P;
  for (let i = -2; i < 4; i++) {
    const x = OXA - 1000 + i * P + ofs;
    K.rect(x, 1500 - 980, 420, 980, '#B8A07E', LW, 0);                              // dükkân cephesi
    K.rect(x + 40, 1500 - 900, 340, 300, '#F2C66E', LW * 0.8, 6); K.line(x + 210, 1500 - 900, x + 210, 1500 - 600, 4);
    K.rect(x + 20, 1500 - 980, 380, 60, '#5E7F6E', LW * 0.7, 0);
    K.rect(x + 470, 1500 - 1400, 20, 1400, '#4A4F57', LW * 0.6, 4);                  // lamba direği
    K.ell(x + 480, 1500 - 1410, 40, 16, '#F8D07E', LW * 0.6);
  }
  sedanIc(K, c);
  // Komşu direksiyonda (yandan, sağa bakar, uzak); Hikmet yolcu koltuğunda (önden, cama yakın).
  // "Benimki otoparkta kaldı": Hikmet geriye bakar, başparmağıyla geriyi gösterir (otopark kadraj dışında, solda).
  const kp = H.kisi(KM, { s: 178, view: 'side', facing: 1, expr: IF.notr, head: { tilt: 0, look: [0, 0] }, armL: { sh: 70, el: 40 }, armR: { sh: 70, el: 40 } });
  basa(KM, kp, OXA + 318, 1500 - 640);
  const hp = H.kisi(HK, { s: 200, expr: IF.notr, head: { tilt: 0, look: [0.5, 0.05] }, ...POZ.rahat });
  basa(HK, hp, OXA + 95, 1500 - 630);
  const geri = pIn(t, tm.benimki - 0.2, tm.h2bs + 0.5, 0.3);
  if (geri > 0.01) { hp.head.look = kar_(hp.head.look, [-0.85, 0.05], geri); hp.expr = IF.itiraz; hp.head.tilt = -6 * geri; }
  const hO = { heads };
  if (geri > 0.01) hO.L = [[hp.x - 0.42 * hp.s, hp.y - 2.0 * hp.s], geri, "B"];
  camdan(K, c, () => {
    oyna(K, t, null, KM, kp, {});
    const a = oyna(K, t, null, HK, hp, hO);
    if (geri > 0.3) a.isaret('L', [a.handL[0] - 60, a.handL[1] - 50]);
    heads[HK] = a.head;
  });
  sedanGovde(K, c, t);
}
