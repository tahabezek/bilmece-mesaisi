// Bölüm 229 · TOPLAM DEFNE'DE, ÇARPIM NECMİ'DE (v4 "hikâye" dili, şartlı mantık bilmecesi, cevapsız tasarım;
// storyboard: hikayeler/bolum_229_v5.md).
// Logline: toplamı bilen Defne ile çarpımı bilen Necmi dört cümle konuşur; konuşmanın sonunda ikisi de sayıları bilir.
// Kurgu: toplantı odası. Defne masanın sol ucunda oturur (yandan, yüzü sağa), Necmi sağ ucunda (yandan, yüzü sola);
// Hikmet Bey masanın arkasında ayakta (önden). Hikmet Bey kâğıda yazar (kâğıdın arkası kameraya dönük), katlar, yelek cebine
// koyar; önce Defne'nin, sonra Necmi'nin kulağına eğilir (eli ağzının önünde, dudak okunmaz).
// GÖSTERME (görev):
//  · Kâğıttaki sayılar hiçbir karede yok: kâğıdın yalnız arkası görünür, katlanınca da yazısız kenarı. Kalem ucu kâğıdın arkasında.
//  · Defne'nin ya da Necmi'nin elindeki sayı, aday çift listesi, tablo, hesap, 10 ya da 24, parmak sayma yok.
//    Mekânda rakam taşıyan hiçbir şey yok (saat kadranı rakamsız, takvim yok). Sayaç rakamsız (dilim + saniye nabzı).
//  · Kimse parmak kaldırmaz, kimse masaya parmakla vurmaz (sayma gibi okunur).
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2, D2R = Math.PI / 180;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const HK = 'hikmet', DF = 'defne', NC = 'necmi';

// İfadeler: hiçbirinde ağız açık değil (yalnız konuşanın ağzı oynar)
const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  rahat: { brow: 0.03, browTilt: -0.05, eye: 0.95, pupil: 1, curve: 0.3, open: 0, w: 1.0 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.9, pupil: 1, curve: 0.46, open: 0, w: 1.0 },
  merak: { brow: 0.07, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  dikkat: { brow: 0.06, browTilt: 0.12, eye: 1.05, pupil: 1, curve: 0.05, open: 0, w: 0.8 },
  dusun: { brow: 0.06, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.02, open: 0, w: 0.8 },
  dusun2: { brow: 0.03, browTilt: 0.28, eye: 0.86, pupil: 1, curve: -0.08, open: 0, w: 0.8 },
  aydi: { brow: 0.09, browTilt: -0.1, eye: 1.22, pupil: 0.85, curve: 0.2, open: 0, w: 0.9 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.7, open: 0, w: 1.14 },
  emin: { brow: 0.06, browTilt: 0.06, eye: 0.84, pupil: 1, curve: 0.55, open: 0, w: 1.05 },
  sinsi: { brow: 0.07, browTilt: 0.05, eye: 0.84, pupil: 1, curve: 0.5, open: 0, w: 1.05 },
  kas: { brow: 0.04, browTilt: 0.45, eye: 0.7, pupil: 1, curve: 0.22, open: 0, w: 0.95 },   // Hikmet Bey'in kaşı (tat, 14 Ara)
  masum: { brow: 0.08, browTilt: -0.12, eye: 1.05, pupil: 1, curve: 0.32, open: 0, w: 0.85 },
};
const mixE = (A, B, u) => { const o = {}; for (const k of Object.keys(IF.notr)) o[k] = lerp(A[k] ?? 0, B[k] ?? 0, u); return o; };

// ═══════════════════════════ Ölçüler (dünya) ═══════════════════════════
const ZEMIN = 1500, YB = 1178, YF = 1316, PERVAZ = 20, TX = [318, 762];   // masa üstü arka/ön kenar, masanın iki ucu
const DEF_X = 236, NEC_X = 846, HIK_X = 540, OTUR = 168;   // OTUR: Hikmet Bey oturunca başı bu kadar iner
const HX = { merkez: HIK_X, defne: 500, necmi: 590 };                     // Hikmet Bey'in masa arkasındaki üç yeri
const KAGIT = '#FBF6EC', KAGIT2 = '#E6DDC8', CAY = '#A8401F';
const CAY_D = [378, 1206], CAY_N = [702, 1206], KALEM_MASA = [462, 1228];

// ═══════════════════════════ Nesneler ═══════════════════════════
function bardak(K, [x, yb], k = 1.2) {
  const { ctx } = K;
  ctx.save(); ctx.translate(x, yb); ctx.scale(k, k);
  K.ell(0, 0, 23, 6, PAL.cream, 2.5);
  const yol = [[-12, -40], [12, -40], [7, -22], [12, -8], [9, -2], [-9, -2], [-12, -8], [-7, -22]];
  K.poly(yol, '#F3EEE4', 2.5);
  ctx.save(); K.path([[-10.5, -34], [10.5, -34], [6.4, -22], [10.6, -8], [8, -3.5], [-8, -3.5], [-10.6, -8], [-6.4, -22]]); ctx.clip();
  ctx.fillStyle = CAY; ctx.fillRect(-14, -31, 28, 40); K.line(-12, -31, 12, -31, 2.5, '#C9603A'); ctx.restore();
  K.poly(yol, null, 2.5);
  ctx.restore();
}
// Kalem: (x, y) uç; açı derece (0 = sağa yatık, −90 = dik yukarı)
function kalem(K, [x, y], aci, L = 96) {
  const { ctx } = K, a = aci * D2R, b = [x + Math.cos(a) * L, y + Math.sin(a) * L];
  ctx.save(); ctx.lineCap = 'round';
  H.strokeLine(ctx, [x, y], b, 20, INK); H.strokeLine(ctx, [x, y], b, 11, '#2F5D7C');
  H.strokeLine(ctx, [x + Math.cos(a) * L * 0.82, y + Math.sin(a) * L * 0.82], b, 11, PAL.cream);
  ctx.restore();
}
// Kâğıt (arkası kameraya dönük; yazı hiçbir zaman çizilmez). kat 0 açık, 1 ikiye katlı; s ölçek.
function kagit(K, [x, y], kat, rot = 0, s = 1) {
  const { ctx } = K, w = 118 * s, h0 = 92 * s, h = lerp(h0, h0 / 2, kat);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * D2R);
  K.rect(-w / 2 + 4, -h / 2 + 5, w, h, 'rgba(0,0,0,0.18)', 0, 4);
  K.rect(-w / 2, -h / 2, w, h, KAGIT, LW * 0.7, 4);
  if (kat > 0.05) { ctx.globalAlpha = clamp01(kat * 2); K.line(-w / 2 + 6, -h / 2 + 7, w / 2 - 6, -h / 2 + 7, 3, KAGIT2); }
  ctx.restore();
}
// Masa (önden): üst yüzey, pervaz, ayaklar; karakterlerden sonra çizilir
function masa(K) {
  const [x0, x1] = TX;
  K.rect(x0 + 22, YF + PERVAZ - 4, 24, ZEMIN - YF - PERVAZ + 4, PAL.woodDark, LW, 4);
  K.rect(x1 - 46, YF + PERVAZ - 4, 24, ZEMIN - YF - PERVAZ + 4, PAL.woodDark, LW, 4);
  K.poly([[x0 + 14, YB], [x1 - 14, YB], [x1, YF], [x0, YF]], PAL.woodTop, LW);
  for (const [y, a, b] of [[YB + 26, 0.05, 0.24], [YB + 64, 0.8, 0.95], [YB + 112, 0.06, 0.22], [YB + 92, 0.83, 0.97]]) K.line(lerp(x0, x1, a), y, lerp(x0, x1, b), y, 3, '#B07A44');
  K.rect(x0 - 4, YF, x1 - x0 + 8, PERVAZ, PAL.wood, LW, 5);
}
// Masanın üstüne uzanan kol (yandan oturan): masa yüzeyinin altında kalan kısmını masadan sonra yeniden çizer (072'deki yöntem)
function kolUst(K, key, p, side, a = 1) {
  if (a <= 0.01) return;
  const { ctx } = K, c = H.CARDS[key], s = p.s, j = n => H.eklem(key, p, n + side), sh = j('sh'), el = j('el'), ha = j('hand');
  ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.rect(-5000, YB - 2, 10000, 3000); ctx.clip();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(sh[0], sh[1]); ctx.lineTo(el[0], el[1]); ctx.lineTo(ha[0], ha[1]);
  ctx.strokeStyle = INK; ctx.lineWidth = (c.arm.w + c.line * 2) * s; ctx.stroke();
  ctx.strokeStyle = c.arm.color; ctx.lineWidth = c.arm.w * s; ctx.stroke();
  ctx.restore();
}
function saksi(K, x, yb, t) {
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.34 + 0.05 * Math.sin(t * 1.7 + i * 0.9);
    H.yaprak(K, x + (i - 3) * 6, yb - 118, 130 - Math.abs(i - 3) * 10, a, i % 2 ? PAL.green : '#4E8441', 1);
  }
  K.poly([[x - 58, yb - 128], [x + 58, yb - 128], [x + 44, yb], [x - 44, yb]], PAL.coral, LW);
  K.rect(x - 64, yb - 140, 128, 22, '#C2512F', LW, 5);
}
// Rakamsız duvar saati (yalnız çentik; ibreler döngü)
function saat(K, x, y, r, t) {
  const { ctx } = K;
  K.circ(x + 5, y + 6, r, INK, 0); K.circ(x, y, r, PAL.paper, LW);
  for (let i = 0; i < 12; i++) { const a = TAU * i / 12; K.line(x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.78, x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9, 4); }
  const ib = (a, L, w) => { ctx.save(); ctx.lineCap = 'round'; H.strokeLine(ctx, [x, y], [x + Math.sin(a) * L, y - Math.cos(a) * L], w, INK); ctx.restore(); };
  ib(TAU * (10.2 + t / 3600) / 12, r * 0.5, 7); ib(TAU * (12 + t / 60) / 60 * 5, r * 0.72, 5); ib(TAU * t / 60, r * 0.8, 2.5);
  K.circ(x, y, 6, INK, 0);
}
// Kilim (zemin; ön plan)
function kilim(K) {
  const x0 = 40, x1 = 1040, y0 = 1540, y1 = 1760;
  K.rect(x0, y0, x1 - x0, y1 - y0, '#3F6E8C', LW, 8);
  K.rect(x0 + 26, y0 + 22, x1 - x0 - 52, y1 - y0 - 44, PAL.mustard, LW * 0.6, 6);
  K.rect(x0 + 56, y0 + 50, x1 - x0 - 112, y1 - y0 - 100, '#325873', LW * 0.6, 4);
}
const ODA = 'b229_toplanti';
M.mekanEkle(ODA, {
  gen: [-500, 1600], dongu: ['pencerede martı', 'duvar saati', 'çay buharı', 'saksı'],
  arka(K, t, { isik }) {
    M.oda(K, { x0: -600, x1: 1700, isik, duvar: 'cizgili', zemin: 'ahsap' });
    M.pencere(K, 620, 640, 300, 330, { isik, t, manzara: 'istanbul', marti: true });
    saat(K, 300, 760, 56, t);
    kilim(K);
    saksi(K, 1090, ZEMIN, t);
    saksi(K, -40, ZEMIN, t + 1.3);
  },
});

// ═══════════════════════════ Sayaç ve soru panosu (214 düzeni, rakamsız) ═══════════════════════════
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
const oturan = (key, o = {}) => H.otur(key, { x: key === DF ? DEF_X : NEC_X, facing: key === DF ? 1 : -1, el: false, expr: IF.notr, ...o, head: { tilt: 0, look: [0.8, 0.05], ...(o.head || {}) } });
const ayakta = (o = {}) => H.kisi(HK, { x: HIK_X, ...POZ.dur, expr: IF.notr, ...o, head: { tilt: 0, look: [0, 0.02], ...(o.head || {}) } });
const BAS = { [HK]: H.eklem(HK, ayakta(), 'head'), [DF]: H.eklem(DF, oturan(DF), 'head'), [NC]: H.eklem(NC, oturan(NC), 'head') };

export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    h1: T('h1'), secdim: T('h1:7'), bu: T('h1:8'), toplami: T('h1:11'), h1s: T('h1>'),
    h2: T('h2'), necmiye: T('h2:3'), soyledim: T('h2:5'), bilmiyor: T('h2:6'), bu2: T('h2:13'), ikiniz: T('h2:15'), h2s: T('h2>'),
    h3: T('h3'), kusursuz: T('h3:2'), birbiriniz: T('h3:4'), yalan: T('h3:9'), elinizdeki: T('h3:11'), soylemek: T('h3:13'), h3s: T('h3>'),
    d1: T('d1'), d1s: T('d1>'), c1: T('c1'), ben: T('c1:7'), c1s: T('c1>'), d2: T('d2'), d2s: T('d2>'), c2: T('c2'), c2s: T('c2>'),
    q1: T('q1'), q1s: T('q1>'),
  };
  // Hikmet'in kâğıt işi (h1 boyunca): yazar → kalemi masaya bırakır → katlar → cebine koyar → Defne'ye doğru kayar
  tm.yazBit = tm.secdim - 0.2; tm.kalemBirak = tm.yazBit + 0.42; tm.katla = tm.kalemBirak + 0.08; tm.al = tm.katla + 0.42;
  tm.cep = tm.al + 0.62; tm.cepBit = tm.cep + 0.12; tm.kay = tm.cepBit + 0.35;
  // TAT (14 Ara, yalnız görüntü): Necmi kâğıda uzanır; Hikmet Bey "farklı" sonrası duraklamada kaşlarını çatıp ona bakar,
  // kâğıdı göğsüne çeker; Necmi masum bir yüzle geri çekilir ve çayından yudum alır. Bilgi taşımaz, şartlara dokunmaz.
  tm.kasA = T('h1:1') + 0.25; tm.kasB = tm.kasA + 1.0; tm.nGeri = tm.kasA + 0.45; tm.nYud = tm.nGeri + 0.35;
  tm.fisD = tm.h1s + 0.12; tm.fisN = tm.necmiye - 0.12; tm.gen2 = tm.bilmiyor - 0.12; tm.donus = tm.gen2 + 0.1;
  tm.hik = tm.h3 - 0.15; tm.gen3 = tm.yalan - 0.12; tm.otur = tm.d1 - 0.18;   // Hikmet Bey konuşmayı oturup dinler
  tm.def1 = tm.d1 - 0.18; tm.nec1 = tm.d1s + 0.18; tm.def2 = tm.c1s + 0.22; tm.nec2 = tm.d2s + 0.2; tm.hik4 = tm.c2s + 0.22;
  const KAM = {
    genis: kam([HIK_X, BAS[HK][1]], [540, 700], 1.25),
    fisD: kam([(BAS[DF][0] + HX.defne) / 2, 990], [540, 860], 1.45),
    fisN: kam([(BAS[NC][0] + HX.necmi) / 2, 1000], [540, 860], 1.45),
    hik: kam([HIK_X, BAS[HK][1]], [540, 730], 1.42),
    hikO: kam([HIK_X, BAS[HK][1] + OTUR], [540, 900], 1.42),
    def: kam([BAS[DF][0] + 60, BAS[DF][1]], [430, 1000], 1.6),
    nec: kam([BAS[NC][0] - 60, BAS[NC][1]], [650, 1030], 1.6),
    sayac: kam([HIK_X, BAS[HK][1] + OTUR], [540, 1060], 1.1),
  };
  tm.KAM = KAM;
  const film = H.sahneler([
    { id: 'genis', t0: 0, cam: [[0, ...KAM.genis]], itme: [1.04, 540, 760] },
    { id: 'fisD', t0: tm.fisD, cam: [[0, ...KAM.fisD]], itme: [1.03, 540, 860] },
    { id: 'fisN', t0: tm.fisN, cam: [[0, ...KAM.fisN]], itme: [1.03, 540, 860] },
    { id: 'genis2', t0: tm.gen2, cam: [[0, ...KAM.genis]], itme: [1.03, 540, 760] },
    { id: 'hik', t0: tm.hik, cam: [[0, ...KAM.hik]], itme: [1.04, 540, 730] },
    { id: 'genis3', t0: tm.gen3, cam: [[0, ...KAM.genis]], itme: [1.03, 540, 760] },
    { id: 'def1', t0: tm.def1, cam: [[0, ...KAM.def]], itme: [1.03, 430, 1000] },
    { id: 'nec1', t0: tm.nec1, cam: [[0, ...KAM.nec]], itme: [1.035, 650, 1030] },
    { id: 'def2', t0: tm.def2, cam: [[0, ...KAM.def]], itme: [1.03, 430, 1000] },
    { id: 'nec2', t0: tm.nec2, cam: [[0, ...KAM.nec]], itme: [1.03, 650, 1030] },
    { id: 'hik4', t0: tm.hik4, cam: [[0, ...KAM.hikO]], itme: [1.035, 540, 900] },
    { id: 'sayac', t0: cd0, cam: [[0, ...KAM.sayac]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...KAM.def]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/zoom|aynı hedef|sert kesme sayısı/.test(w)) console.error('sahne uyarısı: ' + w);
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
    if (sc.id === 'sayac') itme(cam, clamp01((t - tm.cd0) / 10), 1.07, 540, 1250);
    if (sc.id === 'buldum') itme(cam, clamp01((t - tm.buldum) / 6), 1.06, 430, 1000);
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    if (id === 'sayac') sorular(K, t, tm, ep.sorular || [], B.top + 106);
    if (t < tm.end && !(t >= tm.cd0 - 0.05 && t < tm.buldum - 0.05))
      H.altyazi(K, S.tl, t, B.cam, B.heads, { y: 1300 });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

// Hikmet Bey'in sandalyesi (masanın arkasında, ortada; önden yalnız sırtı görünür) ve oturunca masanın altında görünen bacakları
function hikSandalye(K) {
  K.rect(HIK_X - 92, 1052, 184, 70, PAL.woodTop, LW, 10);
  K.rect(HIK_X - 84, 1110, 18, 80, PAL.wood, LW, 5); K.rect(HIK_X + 66, 1110, 18, 80, PAL.wood, LW, 5);
}
function oturanBacak(K, hx, u) {
  if (u <= 0.01) return;
  const c = H.CARDS[HK], s = H.BOY[HK], w = c.leg.w * s, y0 = YF + PERVAZ;
  for (const dx of [-0.42 * w - 8, 0.42 * w + 8]) {
    K.rect(hx + dx - w / 2, y0 - 6, w, ZEMIN - y0 - 6, c.leg.color, LW, 6);
    K.ell(hx + dx, ZEMIN - 10, w * 0.62, 16, c.shoe.color, LW);
  }
}
// ——— Kâğıt ve kalemin tek durum fonksiyonu ———
// Dönen: { kagit: { p, kat, rot, s, el: 'L'|'R'|'LR'|null, gorunur }, kalem: { p, aci, el } }
const KG_EL = [HIK_X - 40, 1112];                   // yazarken kâğıt sol elde, göğüs önünde
const CEP = [HIK_X + 50, 1108];                      // yelek cebi (ekranda sağ göğüs)
function nesneAt(t, tm, hx) {
  const dx = hx - HIK_X;
  let kg, km;
  // kalem: yazarken kâğıdın arkasında karalar (ucu görünmez), sonra masaya bırakılır
  if (t < tm.yazBit) {
    const sx = 16 * Math.sin(TAU * t / 0.55) + 8 * Math.sin(TAU * t / 0.23), sy = 5 * Math.sin(TAU * t / 0.37);
    km = { p: [KG_EL[0] + 4 + sx, KG_EL[1] - 4 + sy], aci: -62, el: 'R', arka: true };
  } else if (t < tm.kalemBirak) {
    const u = ease.state(seg(t, tm.yazBit, tm.kalemBirak - tm.yazBit));
    km = { p: H.yay([KG_EL[0] + 4, KG_EL[1] - 4], KALEM_MASA, u, 50), aci: lerp(-62, -8, u), el: 'R', arka: u < 0.25 };
  } else km = { p: KALEM_MASA, aci: -8, el: null };
  // kâğıt
  if (t < tm.al) kg = { p: KG_EL, kat: ease.state(seg(t, tm.katla, 0.3)), rot: -4, s: 1, el: t >= tm.katla - 0.05 && t < tm.al ? 'LR' : 'L' };
  else if (t < tm.cep) { const u = ease.state(seg(t, tm.al, tm.cep - tm.al)); kg = { p: H.yay(KG_EL, CEP, u, 40), kat: 1, rot: lerp(-4, 8, u), s: 1, el: 'R' }; }
  else { const u = ease.state(seg(t, tm.cep, 0.14)); kg = { p: [CEP[0], CEP[1] + 22 * u], kat: 1, rot: 8, s: lerp(1, 0.8, u), el: u < 1 ? 'R' : null, cepte: true }; }
  kg.p = [kg.p[0] + dx, kg.p[1]];
  if (km.el) km.p = [km.p[0] + dx, km.p[1]];
  // tat: Hikmet Bey yazdığı kâğıdı Necmi'den yana kapatır (göğsüne ve sola çeker), sonra yazmaya döner
  const sk = t < tm.yazBit ? pIn(t, tm.kasA - 0.1, tm.kasB, 0.25, 0.35) : 0;
  if (sk > 0.001) { kg.p = [kg.p[0] - 26 * sk, kg.p[1] - 14 * sk]; kg.rot -= 9 * sk; if (km.el) km.p = [km.p[0] - 26 * sk, km.p[1] - 14 * sk]; }
  return { kg, km };
}
// Yelek cebi: ince bir cep ağzı (bölüm boyu aynı); kâğıt girince üst kenarı cep ağzından az görünür (yazısız)
function cep(K, hx, icinde, dy = 0) {
  const x = CEP[0] + hx - HIK_X, y = CEP[1] + 14 + dy;
  if (icinde) K.rect(x - 26, y - 9, 44, 12, KAGIT, LW * 0.5, 2);
  K.line(x - 36, y + 3, x + 34, y + 3, 5, '#9C6F1E');
}

const bakF = (h, q, kx = 380, ky = 420) => [Math.max(-0.85, Math.min(0.85, (q[0] - h[0]) / kx)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / ky))];
function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tl;
  M.mekanCiz(K, ODA, 'arka', t, { isik: M.ISIK.gunduz });

  // ——— Hikmet Bey (masanın arkasında, önden) ———
  let hx = HIK_X;
  const hp = ayakta({ expr: IF.rahat });
  // kayma: merkez → Defne'nin yanı (h1 sonu); Necmi'nin yanı (fisN, kesmede); genis2'de Necmi'nin yanından merkeze döner
  if (t < tm.fisN) H.yanAdim(hp, t, { t0: tm.kay, x0: HX.merkez, x1: HX.defne, adim: 3 });
  else if (t < tm.gen2) hp.x = HX.necmi;
  else H.yanAdim(hp, t, { t0: tm.donus, x0: HX.necmi, x1: HX.merkez, adim: 3 });
  hx = hp.x;
  const oy = t >= tm.otur ? OTUR : 0;   // oturma kesmede olur (ayakta → oturmuş)
  hp.y += oy;
  const hO = { heads };
  const { kg, km } = nesneAt(t, tm, hx);
  const hBas = H.eklem(HK, hp, 'head');
  // fısıltı: eğilir (masa arkasında dizleri kırılır), başı dinleyene yatar, eli ağzının önünde (dudak okunmaz)
  let fis = 0, fisYon = 0;
  if (id === 'genis' || id === 'fisD') { fis = W(t, tm.fisD - 0.25, 0.35); fisYon = -1; }
  if (id === 'fisN') { fis = W(t, tm.fisN - 0.05, 0.3); fisYon = 1; }
  if (fis > 0) {
    hp.y += 64 * fis; hp.head = { ...hp.head, tilt: 8 * fisYon * fis, look: [0.7 * fisYon * fis, 0.3 * fis] };
    hp.expr = IF.sinsi;
  }

  // ——— Defne ve Necmi (oturur, yandan) ———
  const dp = oturan(DF, { expr: IF.dikkat }), np = oturan(NC, { expr: IF.dikkat });
  dp.lean = 6; np.lean = 6;
  const dO = { heads }, nO = { heads };
  const dMasa = [DEF_X + 128, YB + 36], nMasa = [NEC_X - 128, YB + 36];
  dO.R = [dMasa, 1, 'A']; nO.R = [nMasa, 1, 'A'];
  let dMasaA = 1, nMasaA = 1;
  const dBakH = [0.55, -0.35], nBakH = [0.55, -0.35], dBakN = [0.85, 0.05], nBakD = [0.85, 0.05];
  dp.head.look = dBakH; np.head.look = nBakH;

  if (id === 'genis') {
    // kare 0: Hikmet Bey kâğıda yazıyor; Necmi uzanıp bakmaya çalışır (kâğıdın arkasını görür), Defne merakla izler
    hp.expr = IF.sinsi; hp.head.look = [-0.15, 0.45];
    const bak = pIn(t, 0.3, tm.nGeri, 0.35, 0.35);
    np.lean = 6 + 12 * bak; np.head.tilt = -6 * bak; np.expr = mixE(IF.dikkat, IF.merak, bak);
    dp.expr = IF.merak;
    // tat: Hikmet Bey'in kaşı; Necmi masum yüzle geri çekilir, çay yudumlar; Defne hafifçe gülümser
    const kas = pIn(t, tm.kasA, tm.kasB, 0.22, 0.3);
    if (kas > 0.01) { hp.expr = mixE(IF.sinsi, IF.kas, kas); hp.head.look = [lerp(-0.15, 0.55, kas), lerp(0.45, 0.1, kas)]; hp.head.tilt = 8 * kas; }
    if (t > tm.nGeri) { const g = W(t, tm.nGeri, 0.3); np.expr = mixE(IF.merak, IF.masum, g); np.head.look = kar(nBakH, [0.15, -0.6], g); }
    if (t > tm.nYud + 1.6) np.head.look = nBakH;
    if (t > tm.kasA + 0.5) dp.expr = mixE(IF.merak, IF.gulus, 0.8 * W(t, tm.kasA + 0.5, 0.35));
    if (t > tm.cepBit) { hp.head.look = [-0.6, 0.1]; }
  }
  if (id === 'fisD') {
    dp.expr = mixE(IF.dikkat, IF.merak, W(t, tm.fisD + 0.5, 0.3)); dp.head.look = [0.2, 0.1]; dp.head.tilt = -4;
    H.onayla(dp, t, tm.h2 + 0.6, 1, 0.5);
    np.head.look = [0.75, -0.25];
  }
  if (id === 'fisN') {
    np.expr = mixE(IF.dikkat, IF.merak, W(t, tm.fisN + 0.4, 0.3)); np.head.look = [0.2, 0.1]; np.head.tilt = -4;
    H.onayla(np, t, tm.soyledim + 0.1, 1, 0.5);
    dp.head.look = [0.85, -0.2];
  }
  if (id === 'genis2') {
    // "Bu kuralları ikiniz de biliyorsunuz." merkeze döner; iki elini iki yana açar
    hp.expr = IF.rahat; hp.head.look = H.iz([[0, [0.5, 0.1]], [tm.ikiniz - 0.2, [-0.5, 0.1], 0.3], [tm.ikiniz + 0.6, [0.5, 0.1], 0.3]], t);
    const g = pIn(t, tm.ikiniz - 0.25, tm.h2s + 0.3, 0.3);
    if (g > 0.01) { hO.L = [kar(H.elYeri(HK, hp, 'L', 'asagi'), [hx - 150, 1190], g), g, 'B']; hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [hx + 150, 1190], g), g, 'B']; }
    H.onayla(dp, t, tm.ikiniz + 0.3, 1, 0.45); H.onayla(np, t, tm.ikiniz + 0.45, 1, 0.45);
    dp.expr = IF.rahat; np.expr = IF.rahat;
  }
  if (id === 'hik') {
    // "İkiniz de kusursuz düşünürsünüz, birbirinizin de öyle düşündüğünü bilirsiniz." sol el Defne'yi, sağ el Necmi'yi gösterir; sonra eller göğüste birleşir
    hp.expr = IF.rahat;
    hp.head.look = H.iz([[0, [-0.45, 0.05]], [tm.kusursuz + 0.2, [0.45, 0.05], 0.3], [tm.birbiriniz + 0.1, [0, 0.02], 0.3]], t);
    const a = pIn(t, tm.hik + 0.1, tm.birbiriniz, 0.3), b = pIn(t, tm.birbiriniz - 0.1, tm.h3s + 1, 0.3);
    if (a > 0.01) { hO.L = [kar(H.elYeri(HK, hp, 'L', 'asagi'), [hx - 112, 1160], a), a, 'B']; hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [hx + 112, 1160], a), a, 'B']; }
    if (b > 0.01) { hO.L = [kar(H.elYeri(HK, hp, 'L', 'asagi'), [hx - 40, 1080], b), b, 'A']; hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [hx + 40, 1080], b), b, 'A']; }
    H.onayla(hp, t, tm.birbiriniz + 0.6, 1, 0.5);
  }
  if (id === 'genis3') {
    // "Yalan yok, elinizdeki sayıyı söylemek yok." Hikmet Bey iki avucunu aşağı bastırır; ikisi başını sallar
    hp.expr = IF.rahat; hp.head.look = H.iz([[0, [-0.4, 0.1]], [tm.elinizdeki, [0.4, 0.1], 0.35]], t);
    const g = pIn(t, tm.gen3 + 0.05, tm.h3s + 0.2, 0.3);
    if (g > 0.01) { hO.L = [kar(H.elYeri(HK, hp, 'L', 'asagi'), [hx - 120, 1130], g), g, 'B']; hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [hx + 120, 1130], g), g, 'B']; }
    dp.expr = IF.rahat; np.expr = IF.rahat;
    H.onayla(dp, t, tm.yalan + 0.5, 1, 0.45); H.onayla(np, t, tm.soylemek + 0.2, 1, 0.45);
    dp.head.look = dBakH; np.head.look = nBakH;
    if (t > tm.h3s + 0.1) { dp.head.look = dBakN; np.head.look = nBakD; }
  }
  if (/^def|^nec/.test(id)) {   // dinleyen Hikmet Bey konuşana bakar (ağzı kapalı)
    const kon = t < tm.d1s + 0.1 ? DF : t < tm.c1s + 0.1 ? NC : t < tm.d2s + 0.1 ? DF : NC;
    hp.expr = IF.tebessum; hp.head.look = kon === DF ? [-0.6, 0.2] : [0.6, 0.2];
  }
  if (id === 'def1') {   // "Ben sayıları bilmiyorum." sakin, Necmi'ye bakar
    dp.expr = IF.rahat; dp.head.look = dBakN; H.omuzSilk(dp, t, tm.d1 + 0.5, 0.35);
    np.head.look = nBakD;
  }
  if (id === 'nec1') {   // dinler, düşünür (eli çenede), sonra konuşur
    np.head.look = nBakD; dp.head.look = dBakN;
    const ce = pIn(t, tm.nec1 + 0.05, tm.c1 + 1.2, 0.35);
    np.expr = t < tm.c1 ? IF.dusun2 : IF.emin;
    if (ce > 0.01) { const b = H.eklem(NC, np, 'head'); nO.R = [kar(nMasa, [b[0] - 50, b[1] + 120], ce), 1, 'B']; nMasaA = 1 - ce; }
    H.onayla(np, t, tm.ben + 0.1, 1, 0.45);
  }
  if (id === 'def2') {   // düşünür → aydınlanır → gülümser: "O zaman artık sayıları biliyorum."
    dp.head.look = dBakN; np.head.look = nBakD;
    const ce = pIn(t, tm.def2 + 0.05, tm.d2 - 0.25, 0.3);
    dp.expr = t < tm.d2 - 0.35 ? IF.dusun2 : mixE(IF.aydi, IF.gulus, W(t, tm.d2 - 0.1, 0.3));
    if (ce > 0.01) { const b = H.eklem(DF, dp, 'head'); dO.R = [kar(dMasa, [b[0] + 52, b[1] + 118], ce), 1, 'B']; dMasaA = 1 - ce; }
    dp.head.tilt = -4 * W(t, tm.d2 - 0.35, 0.3);
  }
  if (id === 'nec2') {   // kısa düşünme, sonra kendinden emin gülümser: "Şimdi ben de biliyorum."
    dp.head.look = dBakN; np.head.look = nBakD;
    np.expr = t < tm.c2 - 0.3 ? IF.dusun : mixE(IF.aydi, IF.emin, W(t, tm.c2 - 0.15, 0.3));
    H.onayla(np, t, tm.c2 + 0.5, 1, 0.45);
  }
  if (id === 'hik4') {   // "Sizce ben hangi iki sayıyı seçtim?" kameraya döner, cebine dokunur, avucunu açar
    hp.expr = IF.sinsi; hp.head.look = [0, 0.02];
    const a = pIn(t, tm.hik4 + 0.05, tm.q1 + 1.0, 0.3), b = pIn(t, tm.q1 + 0.95, tm.q1s + 2, 0.3);
    if (a > 0.01) hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [CEP[0] + hx - HIK_X + 6, CEP[1] + 22 + oy], a), a, 'A'];
    if (b > 0.01) hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [hx + 170, 1080 + oy * 0.6], b), b, 'B'];
  }
  if (id === 'sayac') {   // düşünme süresi: Defne ve Necmi birbirine bakar, çaylarını yudumlar; Hikmet Bey ikisine bakar
    const c0 = tm.cd0;
    hp.expr = IF.sinsi; hp.head.look = H.iz([[c0, [-0.5, 0.15]], [c0 + 3.2, [0.5, 0.15], 0.4], [c0 + 6.4, [0, 0.05], 0.4], [c0 + 8.4, [-0.5, 0.15], 0.4]], t);
    dp.expr = IF.emin; np.expr = IF.emin; dp.head.look = dBakN; np.head.look = nBakD;
    H.onayla(dp, t, c0 + 1.6, 1, 0.5); H.onayla(np, t, c0 + 6.0, 1, 0.5);
  }
  if (id === 'buldum') { dp.expr = IF.gulus; dp.head.look = [0.2, 0]; dp.y -= H.buldumHop(t, tm.buldum, 46); dMasaA = 1; }

  // çay yudumu (sayaç): Defne c0+2.8, Necmi c0+5.2 (bardak masadan ağza, sonra masaya)
  const yudum = (t0, key, CP, sc = 'sayac') => {
    if (id !== sc) return null;
    const u = pIn(t, t0, t0 + 1.4, 0.45, 0.4); if (u <= 0.001) return null;
    const p = key === DF ? dp : np, b = H.eklem(key, p, 'head'), f = key === DF ? 1 : -1;
    return { p: kar(CP, [b[0] + f * 70, b[1] + 92], u), u };
  };
  const dY = yudum(tm.cd0 + 2.8, DF, CAY_D), nY = yudum(tm.cd0 + 5.2, NC, CAY_N) || yudum(tm.nYud, NC, CAY_N, 'genis');
  if (dY) { dO.R = [[dY.p[0] - 6, dY.p[1] - 30], 1, 'B']; dMasaA = 1 - dY.u; }
  if (nY) { nO.R = [[nY.p[0] + 6, nY.p[1] - 30], 1, 'B']; nMasaA = 1 - nY.u; }

  // Hikmet'in kâğıt ve kalem elleri
  if (km.el === 'R') hO.R = [km.arka ? [km.p[0] + 18, km.p[1] + 34] : [km.p[0] + 30, km.p[1] - 8], 1, 'A'];
  if (kg.el === 'L' || kg.el === 'LR') hO.L = [[kg.p[0] - 52, kg.p[1] + 22], 1, 'A'];
  if (kg.el === 'R' || kg.el === 'LR') hO.R = [[kg.p[0] + 50, kg.p[1] + 10], 1, 'A'];
  const elIn = W(t, tm.cepBit, 0.3);   // cepten sonra eller iner
  if (t >= tm.cepBit && t < tm.cepBit + 0.3 && !(id === 'fisD')) hO.R = [kar([CEP[0] + hx - HIK_X + 50, CEP[1] + 24], H.elYeri(HK, hp, 'R', 'asagi'), elIn), 1, 'A'];
  if (t >= tm.al && t < tm.al + 0.3) hO.L = [kar([KG_EL[0] - 52 + hx - HIK_X, KG_EL[1] + 22], H.elYeri(HK, hp, 'L', 'asagi'), W(t, tm.al, 0.3)), 1, 'A'];
  // fısıltı eli (ağzın önünde, dinleyenin tarafında değil kameranın önünde)
  let fisEl = null;
  if (fis > 0.01) {
    const side = fisYon < 0 ? 'L' : 'R', m = [hBas[0] + fisYon * 46, hBas[1] + 64 * fis + 70];
    hO[side] = [kar(H.elYeri(HK, hp, side, 'asagi'), m, fis), 1, 'B'];
    fisEl = side;
  }

  // ——— çizim: sandalyeler → Hikmet (derinde) → Defne, Necmi → masa → masa üstü → kollar ve tutan eller ———
  const so = H.oturak(DF, dp), sn = H.oturak(NC, np);
  M.sandalye(K, so.x, so.y, { yon: 1, w: 118, sirt: 160 }); M.sandalye(K, sn.x, sn.y, { yon: -1, w: 118, sirt: 160 });
  hikSandalye(K);
  if (oy > 0.5) { K.ctx.save(); K.ctx.beginPath(); K.ctx.rect(-5000, -5000, 10000, 5000 + YF + PERVAZ); K.ctx.clip(); }
  const hc = oyna(K, t, tl, HK, hp, hO);
  if (oy > 0.5) { K.ctx.restore(); oturanBacak(K, hx, oy / OTUR); }
  if (km.arka) kalem(K, km.p, km.aci);
  cep(K, hx, !!kg.cepte && kg.el === null, oy);
  if (!kg.cepte || kg.el) kagit(K, kg.p, kg.kat, kg.rot, kg.s);
  if (kg.cepte && kg.el) cep(K, hx, false, oy);
  if (kg.el === 'L' || kg.el === 'LR') hc.tut('L');
  if (kg.el === 'R' || kg.el === 'LR') hc.tut('R');
  if (km.el === 'R' && km.arka) hc.tut('R');
  if (fisEl) hc.tut(fisEl);
  const dc = oyna(K, t, tl, DF, dp, dO);
  const nc = oyna(K, t, tl, NC, np, nO);
  for (const k of [DF, NC]) if (heads[k]) heads[k] = [heads[k][0], heads[k][1] + 10];
  masa(K);
  if (!km.arka) kalem(K, km.p, km.aci);
  if (km.el === 'R' && !km.arka) hc.tut('R');
  if (!dY) { bardak(K, CAY_D); H.buhar(K, CAY_D[0], CAY_D[1] - 56, t, { k: 0.4, n: 2, ara: 14, boy: 70 }); }
  if (!nY) { bardak(K, CAY_N); H.buhar(K, CAY_N[0], CAY_N[1] - 56, t + 0.7, { k: 0.4, n: 2, ara: 14, boy: 70 }); }
  kolUst(K, DF, dp, 'R', dMasaA); if (dMasaA > 0.5) dc.tut('R');
  kolUst(K, NC, np, 'R', nMasaA); if (nMasaA > 0.5) nc.tut('R');
  if (dY) { bardak(K, [dY.p[0], dY.p[1]]); dc.tut('R'); }
  if (nY) { bardak(K, [nY.p[0], nY.p[1]]); nc.tut('R'); }
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem(DF, dp, 'head'), { son: tm.proof });
}
