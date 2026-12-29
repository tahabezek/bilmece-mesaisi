// Bölüm 229 · TOPLAM DEFNE HANIM'DA, ÇARPIM NECMİ BEY'DE · v6b (29 Ara 2026, yeni tarz; storyboard: hikayeler/bolum_229_v6.md).
// Eski sürüm: arsiv/229_eski_2026-12-29/. Sıra (kullanıcı düzeltmesi): önce kurulum (h1–h3: seçme, iki fısıltı, şartlar), sonra dört
// cümlelik konuşma (d1, c1, d2, c2; her cümleden sonra karşıdaki düşünür/fark eder), en sonda Hikmet Bey'in tek sorusu ve sayaç.
// Kurgu: toplantı odası, gündüz. Defne Hanım masanın sol ucunda (yandan), Necmi Bey sağ ucunda (yandan), Hikmet Bey masanın arkasında ayakta.
// GÖSTERME (bağlayıcı):
//  · Kâğıttaki sayılar hiçbir karede yok: kâğıdın yalnız arkası görünür, kalem ucu kâğıdın arkasında; katlanınca yazısız dış yüzü.
//  · Defne Hanım'ın ya da Necmi Bey'in elindeki sayı, aday çift listesi, tablo, hesap, parmak sayma yok. Kimse parmak kaldırmaz.
//  · Mekânda rakam taşıyan hiçbir şey yok (saat, takvim, pano yok). Sayaç rakamsız (halka + saniye nabzı). Kart numarasız.
//  · Fısıltıda Hikmet Bey'in eli ağzının önünde: dudak okunmaz. Hikmet Bey'in tekli yakın planlarında öbür ikisi çizilmez (yarım yüz olmasın).
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import { IF, mixE, pIn, W, kar, TAU } from './parca.js';
import { captionAt, wrap } from './sahne.js';
import { uzuv } from './kadro2.js';
const { ease, seg, clamp01, lerp, INK, LW, oyna, POZ, spring, iz } = H;
const HK = 'hikmet', DF = 'defne', NC = 'necmi';
for (const k of [HK, DF, NC]) H.CARDS[k].yeni = true;   // yeni karakter çizimi (kadro2.js)

// Üç ana renk: petrol yeşili duvar · kiremit masa ve zemin · krem (pencere, kâğıt, yazı). Koyu yalnız yazı altı.
const C = { duvar: '#2F6F6A', duvarK: '#255A56', gok: '#CDE7DF', deniz: '#8FC3BC', silu: '#6FA8A1', krem: '#F6E9C8', zemin: '#B9673F', zeminK: '#9C5230', masaUst: '#DB9257', masaOn: '#A8542F', masaK: '#7C3B22', kagit: '#FBF6EC', kagit2: '#DCD0B4', cay: '#A8401F', koyu: '#12302E', sicak: '#FF7A52' };
const RENK = { defne: '#FFC4AA', necmi: '#E6EDB4', hikmet: '#FFD67A' };

// ═══════════════════════════ Ölçüler (dünya) ═══════════════════════════
const ZEMIN = 1500, YB = 1178, YF = 1316, PERVAZ = 20, TX = [318, 762];   // masa üstü arka/ön kenar, masanın iki ucu
const DEF_X = 236, NEC_X = 846, HIK_X = 540;
const HX = { merkez: HIK_X, defne: 500, necmi: 590 };
const CAY_D = [378, 1206], CAY_N = [702, 1206];
const CEP = [HIK_X + 50, 1108], KG_EL = [HIK_X - 40, 1112], KALEM_MASA = [462, 1228];   // yelek cebi; yazarken kâğıdın yeri; kalemin masadaki yeri
const KAS = { brow: 0.04, browTilt: 0.45, eye: 0.7, pupil: 1, curve: 0.22, open: 0, w: 0.95 };   // Hikmet Bey'in çatık kaşı
const kam = (c, z, x, y) => { c.translate(540, 960); c.scale(z, z); c.translate(-x, -y); };

// ═══════════════════════════ Nesneler ═══════════════════════════
function bardak(K, [x, yb], k = 1.2) {
  const { ctx } = K;
  ctx.save(); ctx.translate(x, yb); ctx.scale(k, k);
  K.ell(0, 0, 23, 6, C.krem, 2.5);
  const yol = [[-12, -40], [12, -40], [7, -22], [12, -8], [9, -2], [-9, -2], [-12, -8], [-7, -22]];
  K.poly(yol, '#F3EEE4', 2.5);
  ctx.save(); K.path([[-10.5, -34], [10.5, -34], [6.4, -22], [10.6, -8], [8, -3.5], [-8, -3.5], [-10.6, -8], [-6.4, -22]]); ctx.clip();
  ctx.fillStyle = C.cay; ctx.fillRect(-14, -31, 28, 40); ctx.restore();
  K.poly(yol, null, 2.5);
  ctx.restore();
}
// Kâğıt (arkası kameraya dönük; yazı hiçbir zaman çizilmez). kat 0 açık, 1 ikiye katlı
function kagit(K, [x, y], kat, rot = 0, s = 1) {
  const { ctx } = K, w = 118 * s, h = lerp(92, 46, kat) * s;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180);
  K.rect(-w / 2, -h / 2, w, h, C.kagit, LW * 0.7, 4);
  if (kat > 0.05) { ctx.globalAlpha = clamp01(kat * 2); K.line(-w / 2 + 6, -h / 2 + 7, w / 2 - 6, -h / 2 + 7, 3, C.kagit2); }
  ctx.restore();
}
function kalem(K, [x, y], aci, L = 96) {   // (x, y) uç; açı derece
  const { ctx } = K, a = aci * Math.PI / 180, b = [x + Math.cos(a) * L, y + Math.sin(a) * L];
  ctx.save(); ctx.lineCap = 'round';
  H.strokeLine(ctx, [x, y], b, 20, INK); H.strokeLine(ctx, [x, y], b, 11, C.duvar); H.strokeLine(ctx, [x + Math.cos(a) * L * 0.82, y + Math.sin(a) * L * 0.82], b, 11, C.krem);
  ctx.restore();
}
function cep(K, hx, icinde) {   // yelek cebi: ince cep ağzı; kâğıt içindeyken yazısız üst kenarı görünür
  const x = CEP[0] + hx - HIK_X, y = CEP[1] + 14;
  if (icinde) K.rect(x - 26, y - 9, 44, 12, C.kagit, LW * 0.5, 2);
  K.line(x - 36, y + 3, x + 34, y + 3, 5, '#9C6F1E');
}
function sandalye(K, x, y, yon) {
  const w = 118, sirt = 160, xb = x - yon * (w / 2 - 4), xf = x + yon * (w / 2 - 14);
  K.rect(xb - 9, y - sirt, 18, ZEMIN - y + sirt, C.masaK, LW, 6); K.rect(xf - 8, y + 10, 16, ZEMIN - y - 10, C.masaK, LW, 6);
  K.rect(Math.min(xb - yon * 2, xb + yon * 26), y - sirt, 28, 84, C.masaOn, LW, 8); K.rect(x - w / 2, y, w, 24, C.masaOn, LW, 8);
}
function masa(K) {   // önü kapalı toplantı masası; arkasındaki herkesten sonra çizilir
  const [x0, x1] = TX;
  K.rect(x0 + 12, YF + PERVAZ - 4, x1 - x0 - 24, ZEMIN - YF - PERVAZ + 4, C.masaOn, LW, 4);
  K.rect(x0 + 46, YF + PERVAZ + 26, x1 - x0 - 92, ZEMIN - YF - PERVAZ - 56, C.masaK, LW * 0.7, 6);
  K.poly([[x0 + 14, YB], [x1 - 14, YB], [x1, YF], [x0, YF]], C.masaUst, LW);
  K.rect(x0 - 4, YF, x1 - x0 + 8, PERVAZ, C.masaK, LW, 5);
}
// Masanın üstüne uzanan kol (yandan oturan): masa yüzeyinin üstünde kalan kısmını masadan sonra yeniden çizer
function kolUst(K, key, p, a = 1) {
  if (a <= 0.01) return;
  const { ctx } = K, c = H.CARDS[key], s = p.s, j = n => H.eklem(key, p, n + 'R');
  ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.rect(-5000, YB - 2, 10000, 3000); ctx.clip();
  uzuv(ctx, [j('sh'), j('el'), j('hand')], c.arm.w * s, c.arm.color, c.line * s);
  ctx.restore();
}
// Oda: düz duvar, boydan boya pencere şeridi (Boğaz, tek vapur, tek martı), düz zemin, kilim
const PEN = [[-600, 340], [-230, 340], [140, 340], [510, 340], [880, 340], [1250, 340]], PY = 806, PH = 276;
function oda(K, t) {
  const c = K.ctx;
  c.fillStyle = C.duvar; c.fillRect(-1200, -1200, 3500, 2800);
  c.save(); c.beginPath(); for (const [x, w] of PEN) c.rect(x, PY, w, PH); c.clip();
  c.fillStyle = C.gok; c.fillRect(-1200, PY, 3500, PH);
  const u = PY + PH - 84;   // ufuk
  c.fillStyle = C.silu; c.beginPath(); c.moveTo(-1200, u);
  for (let i = 0; i <= 40; i++) { const x = -1200 + i * 87.5; c.lineTo(x, u - 26 - 30 * Math.abs(Math.sin(i * 1.7)) - 18 * Math.abs(Math.sin(i * 0.6 + 1))); }
  c.lineTo(2300, u); c.closePath(); c.fill();
  c.fillStyle = C.deniz; c.fillRect(-1200, u, 3500, 90);
  const vx = -160 + (t * 13 + 500) % 1500;   // vapur
  c.fillStyle = C.krem; c.fillRect(vx, u + 6, 120, 22); c.fillRect(vx + 24, u - 14, 66, 22); c.fillStyle = C.zemin; c.fillRect(vx + 48, u - 36, 16, 24); c.fillStyle = C.duvarK; c.fillRect(vx - 6, u + 28, 132, 8);
  const mx = -200 + (t * 58 + 420) % 1500, my = PY + 74 + 16 * Math.sin(t * 1.1), kn = 13 * Math.sin(t * 7.5);   // martı
  c.beginPath(); c.moveTo(mx - 24, my - kn); c.quadraticCurveTo(mx - 10, my - 8, mx, my); c.quadraticCurveTo(mx + 10, my - 8, mx + 24, my - kn); c.lineWidth = 6; c.lineCap = 'round'; c.strokeStyle = C.duvarK; c.stroke();
  c.restore();
  for (const [x, w] of PEN) K.rect(x, PY, w, PH, null, 12, 2);
  for (const [x, w] of PEN) { c.strokeStyle = C.krem; c.lineWidth = 6; c.strokeRect(x, PY, w, PH); }
  K.rect(-1200, PY + PH + 14, 3500, 24, C.krem, LW, 4);
  K.rect(-1200, PY + PH + 38, 3500, ZEMIN - PY - PH - 38, C.duvarK, LW);
  K.rect(-1200, ZEMIN, 3500, 1700, C.zemin, LW);
  K.rect(40, 1548, 1000, 200, C.krem, LW, 10); K.rect(70, 1574, 940, 148, C.duvar, LW * 0.7, 6); K.rect(104, 1602, 872, 92, C.krem, LW * 0.6, 4);
  K.ell(540, ZEMIN + 8, 300, 15, C.zeminK, 0); for (const x of [DEF_X - 18, NEC_X + 18]) K.ell(x, ZEMIN + 8, 96, 12, C.zeminK, 0);
}

// ═══════════════════════════ Zaman ve kadraj ═══════════════════════════
const oturan = (key, o = {}) => H.otur(key, { x: key === DF ? DEF_X : NEC_X, facing: key === DF ? 1 : -1, el: false, expr: IF.notr, ...o, head: { tilt: 0, look: [0.8, 0.05], ...(o.head || {}) } });
const ayakta = (o = {}) => H.kisi(HK, { x: HIK_X, ...POZ.dur, expr: IF.notr, ...o, head: { tilt: 0, look: [0, 0.02], ...(o.head || {}) } });
const BAS = { [HK]: H.eklem(HK, ayakta(), 'head'), [DF]: H.eklem(DF, oturan(DF), 'head'), [NC]: H.eklem(NC, oturan(NC), 'head') };
const kd = ([wx, wy], [sx, sy], z, it = 0.012) => q => { const zz = z * (1 + it * q); return [zz, wx - (sx - 540) / zz, wy - (sy - 960) / zz]; };
const KAM = {
  genis: kd([HIK_X, BAS[HK][1]], [540, 700], 1.35, 0.006),
  def: kd([BAS[DF][0] + 60, BAS[DF][1]], [490, 925], 1.5),
  nec: kd([BAS[NC][0] - 60, BAS[NC][1]], [590, 925], 1.5),
  hik: kd([HIK_X, BAS[HK][1]], [540, 715], 1.7),
  fisD: kd([(BAS[DF][0] + HX.defne) / 2, 990], [540, 850], 1.45),
  fisN: kd([(BAS[NC][0] + HX.necmi) / 2, 1000], [540, 850], 1.45),
  sayac: kd([HIK_X, BAS[HK][1]], [540, 800], 1.32, 0.004),
};
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const S = { T, tl, ep, cd, cd0, son: T('d6>') + 0.095, buldum: T('d3') };
  S.plan = [
    ['ac', 0, 'genis'], ['hikB', T('h1:8') - 0.1, 'hik'], ['fisD', T('h2') - 0.12, 'fisD'], ['fisN', T('h2:3') - 0.12, 'fisN'], ['gen2', T('h2:7') - 0.12, 'genis'],
    ['hik', T('h3') - 0.12, 'hik'], ['gen3', T('h3:9') - 0.12, 'genis'], ['def1', T('d1') - 0.22, 'def'], ['nec1', T('d1>') + 0.12, 'nec'], ['genC', T('c1:7') - 0.12, 'genis'],
    ['def2', T('c1>') + 0.45, 'def'], ['nec2', T('d2>') + 0.15, 'nec'], ['q', T('c2>') + 0.12, 'hik'], ['sayac', cd0, 'sayac'], ['buldum', S.buldum - 0.05, 'def'],
  ];
  S.p = Object.fromEntries(S.plan.map(([id, t0]) => [id, t0]));
  // kâğıt işi (h1): yazar → kalemi masaya bırakır → katlar → yelek cebine koyar
  S.yazBit = T('h1:7') - 0.2; S.kalemBirak = S.yazBit + 0.42; S.katla = S.kalemBirak + 0.08; S.al = S.katla + 0.42; S.cep = S.al + 0.62; S.cepBit = S.cep + 0.14;
  S.kasA = T('h1:1') + 0.25; S.kasB = S.kasA + 1.0; S.nGeri = S.kasA + 0.45;   // tat: Necmi Bey kâğıda uzanır, Hikmet Bey kaşını çatar
  return S;
}
const planOf = (t, S) => { let k = 0; while (k + 1 < S.plan.length && t >= S.plan[k + 1][1]) k++; return S.plan[k]; };

// Kâğıt ve kalemin tek durum fonksiyonu → kg { p, kat, rot, s, el: 'L'|'LR'|'R'|null, cepte }, km { p, aci, el, arka }
function nesneAt(t, S, hx) {
  const dx = hx - HIK_X; let kg, km;
  if (t < S.yazBit) { const sx = 16 * Math.sin(TAU * t / 0.55) + 8 * Math.sin(TAU * t / 0.23), sy = 5 * Math.sin(TAU * t / 0.37); km = { p: [KG_EL[0] + 4 + sx, KG_EL[1] - 4 + sy], aci: -62, el: true, arka: true }; }
  else if (t < S.kalemBirak) { const u = ease.state(seg(t, S.yazBit, S.kalemBirak - S.yazBit)); km = { p: H.yay([KG_EL[0] + 4, KG_EL[1] - 4], KALEM_MASA, u, 50), aci: lerp(-62, -8, u), el: true, arka: u < 0.25 }; }
  else km = { p: KALEM_MASA, aci: -8, el: false };
  if (t < S.al) kg = { p: KG_EL, kat: ease.state(seg(t, S.katla, 0.3)), rot: -4, s: 1, el: t >= S.katla - 0.05 ? 'LR' : 'L' };
  else if (t < S.cep) { const u = ease.state(seg(t, S.al, S.cep - S.al)); kg = { p: H.yay(KG_EL, CEP, u, 40), kat: 1, rot: lerp(-4, 8, u), s: 1, el: 'R' }; }
  else { const u = ease.state(seg(t, S.cep, 0.14)); kg = { p: [CEP[0], CEP[1] + 22 * u], kat: 1, rot: 8, s: lerp(1, 0.8, u), el: u < 1 ? 'R' : null, cepte: u >= 1 }; }
  kg.p = [kg.p[0] + dx, kg.p[1]];
  const sk = t < S.yazBit ? pIn(t, S.kasA - 0.1, S.kasB, 0.25, 0.35) : 0;   // tat: kâğıdı Necmi Bey'den yana kapatır
  if (sk > 0.001) { kg.p = [kg.p[0] - 26 * sk, kg.p[1] - 14 * sk]; kg.rot -= 9 * sk; if (km.el) km.p = [km.p[0] - 26 * sk, km.p[1] - 14 * sk]; }
  return { kg, km };
}

// ═══════════════════════════ Sahne ═══════════════════════════
function sahne(K, t, S, id) {
  const { T, tl, p: P } = S;
  oda(K, t);
  // ——— Hikmet Bey (masanın arkasında ayakta, önden) ———
  const hp = ayakta({ expr: IF.rahat }), hO = {};
  if (id === 'fisD') hp.x = HX.defne; else if (id === 'fisN') hp.x = HX.necmi; else if (id === 'gen2') H.yanAdim(hp, t, { t0: P.gen2 + 0.1, x0: HX.necmi, x1: HX.merkez, adim: 2 });
  const hx = hp.x, { kg, km } = nesneAt(t, S, hx), solo = id === 'hikB' || id === 'hik' || id === 'q', hBas = H.eklem(HK, hp, 'head'), asagi = sd => H.elYeri(HK, hp, sd, 'asagi');
  const elH = (sd, hedef, w, dirsek = 'B') => { if (w > 0.01) hO[sd] = [kar(asagi(sd), hedef, w), 1, dirsek]; };
  let fis = 0, fisYon = 0;
  if (id === 'fisD') { fis = W(t, P.fisD - 0.12, 0.3); fisYon = -1; }
  if (id === 'fisN') { fis = W(t, P.fisN - 0.12, 0.3); fisYon = 1; }
  if (fis > 0) { hp.y += 64 * fis; hp.head = { ...hp.head, tilt: 8 * fisYon * fis, look: [0.7 * fisYon * fis, 0.3 * fis] }; hp.expr = IF.sinsi; }

  // ——— Defne Hanım ve Necmi Bey (oturur, yandan) ———
  const dp = oturan(DF, { expr: IF.rahat }), np = oturan(NC, { expr: IF.rahat });
  dp.lean = 6; np.lean = 6;
  const dO = {}, nO = {}, dMasa = [DEF_X + 128, YB + 36], nMasa = [NEC_X - 128, YB + 36];
  dO.R = [dMasa, 1, 'A']; nO.R = [nMasa, 1, 'A'];
  let dMasaA = 1, nMasaA = 1;
  const dBakH = [0.55, -0.35], nBakH = [0.55, -0.35], dBakN = [0.85, 0.05], nBakD = [0.85, 0.05];
  dp.head.look = dBakH; np.head.look = nBakH;

  if (id === 'ac') {   // kare 0: Hikmet Bey kâğıda yazıyor (arkası kameraya); Necmi Bey uzanıp bakmaya çalışır, Hikmet Bey kaşını çatıp kâğıdı kapatır
    hp.expr = IF.sinsi; hp.head.look = [-0.15, 0.45];
    const bk = pIn(t, 0.25, S.nGeri, 0.35, 0.35), kas = pIn(t, S.kasA, S.kasB, 0.22, 0.3);
    np.lean = 6 + 12 * bk; np.head.tilt = -6 * bk; np.expr = mixE(IF.dikkat, IF.merak, bk); np.head.look = kar(nBakH, [0.75, -0.1], bk);
    if (kas > 0.01) { hp.expr = mixE(IF.sinsi, KAS, kas); hp.head.look = [lerp(-0.15, 0.55, kas), lerp(0.45, 0.1, kas)]; hp.head.tilt = 8 * kas; }
    if (t > S.nGeri) { const g = W(t, S.nGeri, 0.3) * (1 - W(t, S.nGeri + 1.3, 0.4)); np.expr = mixE(IF.dikkat, IF.tebessum, g); np.head.look = kar(nBakH, [0.15, -0.6], g); }
    dp.expr = mixE(IF.merak, IF.gulus, 0.8 * pIn(t, S.kasA + 0.5, S.kasA + 2.2, 0.35));
  }
  if (id === 'hikB') {   // "Bu iki sayının toplamı on sekizi geçmiyor.": kâğıdı katlar, cebine koyar; sol avuç göğüs hizasında yatay durur (sınır)
    hp.expr = IF.rahat; hp.head.look = iz([[0, [-0.1, 0.4]], [S.cep, [0, 0.02], 0.3]], t);
    const a = pIn(t, Math.max(S.al + 0.35, T('h1:11') - 0.2), T('h1>') + 0.15, 0.3); elH('L', [hx - 118, 1120 - 10 * H.nabiz(t, T('h1:14'), 0.4)], a);
    H.onayla(hp, t, T('h1:14') + 0.1, 1, 0.45);
  }
  if (id === 'fisD') {   // "Defne Hanım'a toplamı…": kulağına eğilir; eli ağzının önünde, Defne Hanım başını sallar
    dp.expr = mixE(IF.dikkat, IF.merak, W(t, P.fisD + 0.5, 0.3)); dp.head.look = [0.2, 0.1]; dp.head.tilt = -4; H.onayla(dp, t, T('h2:2') + 0.1, 1, 0.5);
    np.head.look = [0.75, -0.25];
  }
  if (id === 'fisN') {   // "…Necmi Bey'e çarpımı söyledim."
    np.expr = mixE(IF.dikkat, IF.merak, W(t, P.fisN + 0.4, 0.3)); np.head.look = [0.2, 0.1]; np.head.tilt = -4; H.onayla(np, t, T('h2:6') + 0.1, 1, 0.5);
    dp.head.look = [0.85, -0.2];
  }
  if (id === 'gen2') {   // "Defne Hanım çarpımı, Necmi Bey de toplamı bilmiyor." eliyle sırayla gösterir; "ikiniz de"de iki eli açılır
    hp.expr = IF.rahat;
    hp.head.look = iz([[0, [0.5, 0.1]], [T('h2:7') + 0.05, [-0.5, 0.1], 0.3], [T('h2:10') - 0.1, [0.5, 0.1], 0.3], [T('h2:15') - 0.1, [0, 0.02], 0.3], [T('h2:17') - 0.2, [-0.5, 0.1], 0.3], [T('h2:17') + 0.5, [0.5, 0.1], 0.3]], t);
    const a = pIn(t, T('h2:7') + 0.3, T('h2:10') - 0.15, 0.3), b = pIn(t, T('h2:10') - 0.1, T('h2:15') - 0.15, 0.3), g = pIn(t, T('h2:17') - 0.25, T('h2>') + 0.3, 0.3);
    elH('L', [hx - 150, 1160], Math.max(a, g)); elH('R', [hx + 150, 1160], Math.max(b, g));
    dp.expr = IF.rahat; np.expr = IF.rahat;
    H.onayla(dp, t, T('h2:17') + 0.3, 1, 0.45); H.onayla(np, t, T('h2:17') + 0.45, 1, 0.45);
  }
  if (id === 'hik') {   // "İkiniz de kusursuz düşünürsünüz…": iki eliyle ikisini gösterir; sonra eller göğüs önünde birleşir
    hp.expr = IF.rahat;
    hp.head.look = iz([[0, [-0.45, 0.05]], [T('h3:2') + 0.2, [0.45, 0.05], 0.3], [T('h3:4') + 0.1, [0, 0.02], 0.3]], t);
    const a = pIn(t, P.hik + 0.1, T('h3:4'), 0.3), b = pIn(t, T('h3:4') - 0.1, T('h3>') + 1, 0.3);
    if (a > 0.01) { hO.L = [kar(asagi('L'), [hx - 112, 1160], a), 1, 'B']; hO.R = [kar(asagi('R'), [hx + 112, 1160], a), 1, 'B']; }
    if (b > 0.01) { hO.L = [kar(asagi('L'), [hx - 40, 1090], b), 1, 'A']; hO.R = [kar(asagi('R'), [hx + 40, 1090], b), 1, 'A']; }
    H.onayla(hp, t, T('h3:8') + 0.1, 1, 0.5);
  }
  if (id === 'gen3') {   // "Yalan yok, elinizdeki sayıyı söylemek yok.": iki avucunu aşağı bastırır; ikisi başını sallar
    hp.expr = IF.rahat; hp.head.look = iz([[0, [-0.4, 0.1]], [T('h3:11'), [0.4, 0.1], 0.35]], t);
    const g = pIn(t, P.gen3 + 0.05, T('h3>') + 0.2, 0.3), v = 14 * (H.nabiz(t, T('h3:10'), 0.4) + H.nabiz(t, T('h3:14'), 0.4));
    elH('L', [hx - 120, 1130 + v], g); elH('R', [hx + 120, 1130 + v], g);
    H.onayla(dp, t, T('h3:9') + 0.5, 1, 0.45); H.onayla(np, t, T('h3:13') + 0.2, 1, 0.45);
  }
  if (id === 'gen3' && t > T('h3>') + 0.05) { hp.head.look = [-0.6, 0.2]; dp.head.look = dBakN; np.head.look = nBakD; }
  if (/^def|^nec|genC/.test(id)) {   // dinleyen Hikmet Bey konuşana bakar (ağzı kapalı)
    const kon = t < T('d1>') + 0.1 ? DF : t < T('c1>') + 0.3 ? NC : t < T('d2>') + 0.1 ? DF : NC;
    hp.expr = IF.tebessum; hp.head.look = kon === DF ? [-0.6, 0.2] : [0.6, 0.2];
  }
  if (id === 'def1') {   // "Ben sayıları bilmiyorum.": sakin; eli masadan kalkıp açılır
    const a = pIn(t, T('d1:1') - 0.1, T('d1>') + 0.2, 0.3);
    dp.expr = mixE(IF.dusun, IF.rahat, W(t, T('d1') + 0.1, 0.3)); dp.head.look = kar([0.6, 0.4], dBakN, W(t, T('d1') - 0.1, 0.3)); dp.head.tilt = -5 * a;
    dO.R = [[dMasa[0] + 14 * a, dMasa[1] - 44 * a], 1, 'A']; np.expr = IF.dikkat; np.head.look = nBakD;
  }
  if (id === 'nec1') {   // tepki: bunu bekliyordu (baş onayı, kendinden emin); sonra konuşur
    np.head.look = nBakD; dp.head.look = dBakN; dp.expr = IF.dikkat;
    np.expr = mixE(IF.dikkat, IF.emin, W(t, P.nec1 + 0.05, 0.3)); H.onayla(np, t, P.nec1 + 0.1, 1, 0.45);
    const a = pIn(t, T('c1:1') - 0.1, T('c1:6') + 0.4, 0.3); nO.R = [[nMasa[0] - 14 * a, nMasa[1] - 44 * a], 1, 'A'];
    H.onayla(np, t, T('c1:6') + 0.05, 1, 0.45);
  }
  if (id === 'genC') {   // "Ben de sayıları bilmiyorum.": Necmi Bey'in eli açılır; Defne Hanım şaşırır, sonra düşünmeye başlar
    const a = pIn(t, P.genC + 0.05, T('c1>') + 0.1, 0.3);
    np.expr = IF.rahat; np.head.look = nBakD; np.head.tilt = -5 * a; nO.R = [[nMasa[0] - 14 * a, nMasa[1] - 44 * a], 1, 'A'];
    const s1 = pIn(t, T('c1:9'), T('c1>') + 0.2, 0.25, 0.3), g = W(t, T('c1>') + 0.15, 0.3);
    dp.expr = mixE(mixE(IF.dikkat, IF.kas, s1), IF.dusun2, g); dp.lean = 6 - 3 * s1; dp.head.look = kar(dBakN, [0.6, 0.4], g);
  }
  if (id === 'def2') {   // düşünür (eli çenesinin altında, gözler masada) → fark eder → gülümser: "O zaman artık sayıları biliyorum."
    np.head.look = nBakD; np.expr = IF.dikkat;
    const far = W(t, T('d2') - 0.38, 0.25), ce = pIn(t, P.def2 - 0.3, T('d2') - 0.3, 0.3);
    dp.expr = mixE(IF.dusun2, mixE(IF.aydi, IF.gulus, W(t, T('d2') + 0.1, 0.4)), far); dp.head.look = kar(iz([[0, [0.6, 0.4]], [P.def2 + 0.3, [0.35, -0.35], 0.3]], t), dBakN, far);
    if (ce > 0.01) { const b = H.eklem(DF, dp, 'head'); dO.R = [kar(dMasa, [b[0] + 52, b[1] + 118], ce), 1, 'B']; dMasaA = 1 - ce; }
    dp.head.tilt = 4 * (1 - far) - 4 * far; dp.lean = 6 - 3 * far;
    H.onayla(dp, t, T('d2:4') + 0.05, 1, 0.45);
  }
  if (id === 'nec2') {   // şaşırır (geri çekilir) → düşünür (gözler masada) → fark eder: "Şimdi ben de biliyorum."
    dp.head.look = dBakN; dp.expr = IF.gulus;
    const s1 = pIn(t, P.nec2 - 0.05, P.nec2 + 0.42, 0.18, 0.25), far = W(t, T('c2') - 0.25, 0.22);
    np.expr = mixE(mixE(IF.dusun2, IF.kas, s1), mixE(IF.aydi, IF.emin, W(t, T('c2') + 0.1, 0.4)), far);
    np.lean = 6 - 5 * s1; np.head.look = kar(kar([0.6, 0.45], nBakD, s1), nBakD, far); np.head.tilt = 5 * (1 - far) * (1 - s1);
    H.onayla(np, t, T('c2:3') + 0.05, 1, 0.45);
  }
  if (id === 'q') {   // "Ben hangi iki sayıyı seçtim?": kameraya döner, cebine dokunur, avucunu açar
    hp.expr = IF.sinsi; hp.head.look = iz([[0, [0.6, 0.2]], [P.q + 0.02, [0, 0.02], 0.25]], t); hp.head.tilt = 4 * W(t, T('q1:1'), 0.4);
    const a = pIn(t, P.q + 0.02, T('q1:2') + 0.1, 0.25), b = pIn(t, T('q1:2') + 0.05, S.cd0 + 2, 0.3);
    if (a > 0.01) hO.R = [kar(asagi('R'), [CEP[0] + 6, CEP[1] + 22], a), 1, 'A'];
    if (b > 0.01) hO.R = [kar(a > 0.01 ? hO.R[0] : asagi('R'), [hx + 170, 1085], b), 1, 'B'];
  }
  if (id === 'sayac') {   // düşünme süresi: ikisi bildiğinden emin, sırayla çay yudumlar; Hikmet Bey ikisine bakar, cebini yoklar
    const c0 = S.cd0, s = t - c0;
    hp.expr = IF.sinsi; hp.head.look = iz([[c0, [0, 0.02]], [c0 + 0.6, [-0.5, 0.15], 0.4], [c0 + 3.0, [0.5, 0.15], 0.4], [c0 + 5.4, [0, 0.05], 0.4], [c0 + 7.4, [0.15, 0.4], 0.35], [c0 + 8.6, [-0.5, 0.15], 0.4]], t);
    hp.head.tilt = iz([[c0, 4], [c0 + 0.6, -3, 0.4], [c0 + 3.0, 3, 0.4], [c0 + 5.4, 0, 0.4], [c0 + 8.6, -3, 0.4]], t);
    elH('R', [hx + 170, 1085], 1 - W(s, 0.2, 0.4));
    const cp = pIn(s, 7.1, 8.3, 0.3); if (cp > 0.01) hO.R = [kar(asagi('R'), [CEP[0] + 6, CEP[1] + 22], cp), 1, 'A'];
    elH('L', [hx - 60, 1100], pIn(s, 1.2, 2.6, 0.35) + pIn(s, 9.0, 9.9, 0.3), 'A');
    dp.expr = IF.emin; np.expr = IF.emin;
    dp.head.look = iz([[c0, dBakH], [c0 + 0.9, dBakN, 0.4], [c0 + 4.6, dBakH, 0.4], [c0 + 6.6, dBakN, 0.4]], t);
    np.head.look = iz([[c0, nBakH], [c0 + 1.6, nBakD, 0.4], [c0 + 3.8, nBakH, 0.4], [c0 + 7.6, nBakD, 0.4]], t);
    H.onayla(dp, t, c0 + 1.4, 1, 0.5); H.onayla(np, t, c0 + 4.2, 1, 0.5); H.onayla(dp, t, c0 + 8.9, 1, 0.5);
  }
  if (id === 'buldum') { dp.expr = IF.gulus; dp.head.look = [0.2, 0]; dp.y -= H.buldumHop(t, S.buldum, 40); }

  // çay yudumu (sayaç): Defne Hanım c0+2.4, Necmi Bey c0+5.6 (bardak masadan ağza, sonra masaya)
  const yudum = (t0, key, CP) => {
    if (id !== 'sayac') return null;
    const u = pIn(t, t0, t0 + 1.4, 0.45, 0.4); if (u <= 0.001) return null;
    const b = H.eklem(key, key === DF ? dp : np, 'head'), f = key === DF ? 1 : -1;
    return { p: kar(CP, [b[0] + f * 122, b[1] + 96], u), u };
  };
  const dY = yudum(S.cd0 + 2.4, DF, CAY_D), nY = yudum(S.cd0 + 5.6, NC, CAY_N);
  if (dY) { dO.R = [[dY.p[0] + 4, dY.p[1] - 26], 1, 'A']; dMasaA = 1 - dY.u; }
  if (nY) { nO.R = [[nY.p[0] - 4, nY.p[1] - 26], 1, 'A']; nMasaA = 1 - nY.u; }

  // Hikmet Bey'in kâğıt ve kalem elleri, fısıltı eli
  if (km.el) hO.R = [km.arka ? [km.p[0] + 18, km.p[1] + 34] : [km.p[0] + 30, km.p[1] - 8], 1, 'A'];
  if (kg.el === 'L' || kg.el === 'LR') hO.L = [[kg.p[0] - 52, kg.p[1] + 22], 1, 'A'];
  if (kg.el === 'R' || kg.el === 'LR') hO.R = [[kg.p[0] + 50, kg.p[1] + 10], 1, 'A'];
  if (!kg.el && t < S.cepBit + 0.3) hO.R = [kar([CEP[0] + hx - HIK_X + 50, CEP[1] + 32], asagi('R'), W(t, S.cepBit, 0.3)), 1, 'A'];
  if (t >= S.al && t < S.al + 0.3) hO.L = [kar([KG_EL[0] - 52 + hx - HIK_X, KG_EL[1] + 22], asagi('L'), W(t, S.al, 0.3)), 1, 'A'];
  let fisEl = null;
  if (fis > 0.01) { fisEl = fisYon < 0 ? 'L' : 'R'; hO[fisEl] = [kar(asagi(fisEl), [hBas[0] + fisYon * 46, hBas[1] + 64 * fis + 70], fis), 1, 'B']; }

  // ——— çizim: sandalyeler → Hikmet Bey → Defne Hanım, Necmi Bey → masa → masa üstü → kollar ve tutan eller ———
  const so = H.oturak(DF, dp), sn = H.oturak(NC, np);
  if (!solo) { sandalye(K, so.x, so.y, 1); sandalye(K, sn.x, sn.y, -1); }
  K.ctx.save(); K.ctx.beginPath(); K.ctx.rect(-5000, -5000, 10000, 5000 + ZEMIN - 6); K.ctx.clip();   // masanın arkasında: eğilince ayakları masanın altından çıkmaz
  const hc = oyna(K, t, tl, HK, hp, hO); K.ctx.restore();
  if (km.el && km.arka) kalem(K, km.p, km.aci);
  cep(K, hx, !!kg.cepte);
  if (!kg.cepte) { kagit(K, kg.p, kg.kat, kg.rot, kg.s); if (kg.s < 1) cep(K, hx, false); if (kg.el === 'L' || kg.el === 'LR') hc.tut('L'); if (kg.el === 'R' || kg.el === 'LR') hc.tut('R'); }
  if (km.el && km.arka) hc.tut('R');
  if (fisEl) hc.tut(fisEl);
  let dc, nc; if (!solo) { dc = oyna(K, t, tl, DF, dp, dO); nc = oyna(K, t, tl, NC, np, nO); }
  masa(K);
  if (!(km.el && km.arka)) kalem(K, km.p, km.aci);
  if (km.el && !km.arka) hc.tut('R');
  if (!dY) { bardak(K, CAY_D); H.buhar(K, CAY_D[0], CAY_D[1] - 56, t, { k: 0.4, n: 2, ara: 14, boy: 70, renk: C.krem }); }
  if (!nY) { bardak(K, CAY_N); H.buhar(K, CAY_N[0], CAY_N[1] - 56, t + 0.7, { k: 0.4, n: 2, ara: 14, boy: 70, renk: C.krem }); }
  if (solo) return;
  kolUst(K, DF, dp, dMasaA); if (dMasaA > 0.5) dc.tut('R');
  kolUst(K, NC, np, nMasaA); if (nMasaA > 0.5) nc.tut('R');
  if (dY) { bardak(K, dY.p); dc.tut('R'); }
  if (nY) { bardak(K, nY.p); nc.tut('R'); }
}

// ═══════════════════════════ Ekran katmanı ═══════════════════════════
function kart(K, L, t, a) {   // üst satır(lar): en çok iki satır, yazı ≥ 48 px
  const c = K.ctx, u = 0.8 + 0.2 * spring(t - a, 320, 30); let b = 52; c.font = `800 ${b}px Rubik`; const w0 = Math.max(...L.map(s => c.measureText(s).width)); if (w0 > 770) b = Math.max(48, Math.floor(b * 770 / w0));
  c.font = `800 ${b}px Rubik`; const w = Math.max(...L.map(s => c.measureText(s).width)) + 60, lh = 62, h = 34 + L.length * lh, cy = 287 + h / 2;
  c.save(); c.translate(505, cy); c.scale(u, u); c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 40); c.fillStyle = C.koyu; c.fill();
  L.forEach((s, i) => K.text(s, 0, -h / 2 + 17 + lh * i + b * 0.86, b, C.krem, 800)); c.restore();
}
const BOLUK = { c1: [0, 2, 7], h1: [0, 4, 8], h2: [0, 3, 7, 10, 15], h3: [0, 4, 9] };   // altyazı parçaları: kelimenin anında değişir
function parca(q, t) {
  const BOL = BOLUK[q.line.id]; if (!BOL) return q; const w = q.line.words, kel = q.line.text.split(' '); let k = 0; while (k + 1 < BOL.length && t >= w[BOL[k + 1]].t0 - 0.04) k++;
  const a = k ? w[BOL[k]].t0 - 0.04 : q.line.t0 - 0.04, b = BOL[k + 1] ? w[BOL[k + 1]].t0 - 0.04 : q.line.t1 + 0.3; return { ...q, text: kel.slice(BOL[k], BOL[k + 1]).join(' '), age: t - a, left: b - t };
}
function altyazi(K, S, t) {
  let q = captionAt(S.tl, t); if (!q || (t >= S.cd0 && t < S.buldum - 0.05)) return; q = parca(q, t);
  const c = K.ctx; let fs = 62, L = wrap(c, q.text, fs, 800, 800); while (L.length > 2 && fs > 50) { fs -= 2; L = wrap(c, q.text, fs, 800, 800); }
  const u = 0.9 + 0.1 * spring(q.age, 320, 30), lh = fs * 1.19;
  c.save(); c.translate(505, 1408 - (L.length - 1) * lh); c.scale(u, u); c.globalAlpha = clamp01(q.left / 0.1); c.font = `800 ${fs}px Rubik`; c.textAlign = 'center'; c.lineJoin = 'round';
  L.forEach((r, i) => { c.lineWidth = 20; c.strokeStyle = C.koyu; c.strokeText(r, 0, i * lh); c.fillStyle = RENK[q.line.who]; c.fillText(r, 0, i * lh); }); c.restore();
}
function sayac(K, t, S) {   // RAKAMSIZ: azalan halka + saniyede bir nabız atan nokta (ekranda hiçbir rakam yok)
  if (t < S.cd0 || t > S.cd) return; const c = K.ctx, dur = S.cd - S.cd0, left = S.cd - t, u = spring(t - S.cd0, 320, 30) * (1 - ease.exit(seg(t, S.cd - 0.25, 0.25))), son = left < 3, r = 44;
  c.save(); c.translate(505, 505); c.scale(u, u); const b = 1 + 0.45 * (1 - ease.enter(clamp01((1 - (left % 1)) / 0.35)));
  c.lineCap = 'butt'; K.circ(-222, 0, r + 6, C.koyu, 0); c.beginPath(); c.arc(-222, 0, r - 5, -Math.PI / 2, -Math.PI / 2 + TAU * left / dur); c.lineWidth = 11; c.strokeStyle = son ? C.sicak : C.masaUst; c.stroke(); K.circ(-222, 0, 12 * b, son ? C.sicak : C.krem, 0);
  c.font = '900 58px Rubik'; c.lineJoin = 'round'; c.lineWidth = 18; c.strokeStyle = C.koyu; c.strokeText('SEN DE DÜŞÜN', -148, 21); K.text('SEN DE DÜŞÜN', -148, 21, 58, C.masaUst, 900, 'left'); c.restore();
}
function kapanis(K, t, u) {   // takip kartı: aynı oda; üçü kameraya döner, Hikmet Bey el sallar
  const c = K.ctx; c.save(); kam(c, 1.12 + 0.01 * u, 540, BAS[HK][1] - (930 - 960) / 1.12); oda(K, t);
  const e = ease.enter(seg(u, 0.2, 0.5)), hp = ayakta({ expr: IF.gulus, head: { tilt: 4 * Math.sin(u * 2.2), look: [0, 0.02] } }), dp = oturan(DF, { expr: IF.gulus, lean: 6, head: { look: [0.3, 0] } }), np = oturan(NC, { expr: IF.emin, lean: 6, head: { look: [0.3, 0] } });
  const so = H.oturak(DF, dp), sn = H.oturak(NC, np); sandalye(K, so.x, so.y, 1); sandalye(K, sn.x, sn.y, -1);
  const hO = { R: [kar(H.elYeri(HK, hp, 'R', 'asagi'), [HIK_X + 190 + 16 * Math.sin(u * 8), 960], e), 1, 'B'] };
  oyna(K, t, null, HK, hp, hO); cep(K, HIK_X, true);
  const dc = oyna(K, t, null, DF, dp, { R: [[DEF_X + 128, YB + 36], 1, 'A'] }), nc = oyna(K, t, null, NC, np, { R: [[NEC_X - 128, YB + 36], 1, 'A'] });
  masa(K); kalem(K, KALEM_MASA, -8); bardak(K, CAY_D); bardak(K, CAY_N); H.buhar(K, CAY_D[0], CAY_D[1] - 56, t, { k: 0.4, n: 2, ara: 14, boy: 70, renk: C.krem }); H.buhar(K, CAY_N[0], CAY_N[1] - 56, t + 0.7, { k: 0.4, n: 2, ara: 14, boy: 70, renk: C.krem });
  kolUst(K, DF, dp); dc.tut('R'); kolUst(K, NC, np); nc.tut('R'); c.restore();
  const a = 0.85 + 0.15 * spring(u + 0.12, 120, 24); c.save(); c.translate(505, 500); c.scale(a, a); c.beginPath(); c.roundRect(-385, -205, 770, 400, 40); c.fillStyle = C.koyu; c.fill(); K.text(K.up('Bilmece Mesaisi'), 0, -128, 44, C.masaUst, 900); K.text('Her gün', 0, -34, 88, C.krem, 900); K.text('yeni bilmece', 0, 56, 88, C.krem, 900); c.beginPath(); c.roundRect(-150, 92, 300, 78, 39); c.fillStyle = C.masaOn; c.fill(); K.text('Takip et', 0, 148, 50, C.krem, 800); c.restore();
}
export function draw(K, t, ep, tl, S) {
  const c = K.ctx; if (t >= S.son) return kapanis(K, t, t - S.son);
  const [id, t0, k] = planOf(t, S); c.save(); kam(c, ...KAM[k](t - t0)); sahne(K, t, S, id); c.restore();
  const P = S.p;
  if (t >= S.cd0) { if (t < S.cd) kart(K, ['Hikmet Bey hangi iki', 'sayıyı seçti?'], t, S.cd0); }
  else if (t >= P.fisN) kart(K, ['Defne Hanım toplamı biliyor.', 'Necmi Bey çarpımı biliyor.'], t, P.fisN);
  else if (t >= P.fisD) kart(K, ['Defne Hanım toplamı biliyor.'], t, P.fisD);
  else kart(K, ['Hikmet Bey iki sayı seçti.'], t, -1);
  altyazi(K, S, t); sayac(K, t, S);
}
