// Bölüm 214 · ÜÇ ALIN, ÜÇ SAYI (v4 "hikâye" dili, şartlı mantık bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_214_v5.md).
// Logline: üç kişi alnındaki sayıyı bilmiyor; altı kez "bilmiyorum" denir ve yedinci sözde Hikmet Bey sayısını bilir.
// Kurgu: ofis, ayakta üçgen. Hikmet Bey solda TAM PROFİLDEN (yüzü ötekilere dönük); Defne ortada, Necmi sağda, kameraya dönük.
// GÖSTERME (görev):
//  · Hikmet Bey'in notunun yüzü hiçbir karede yok: profilde not yalnız ince bir kâğıt kenarıdır (notYan). Önden planı yok.
//    Boş kâğıt ya da "?" de yok (ötekiler sayıyı görüyor).
//  · Mekânda rakam yalnız iki nottadır: Defne 3, Necmi 4. Saat, takvim, dosya sırtı, sayı taşıyan nesne yok.
//  · Toplama/çıkarma işareti, hesap, düşünce balonu, ok, renk vurgusu yok. Kimse parmakla sayı göstermez (kalkık tek parmak da yok).
//  · Bakışlar gerçek: herkes öteki ikisinin alnına bakabilir; kendi notuna bakmayı dener (gözler yukarı), göremez. Ayna/yansıma yok.
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2, D2R = Math.PI / 180;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const HK = 'hikmet', DF = 'defne', NC = 'necmi';

// İfadeler: hiçbirinde ağız açık değil (yalnız konuşanın ağzı oynar); kaş ≤ 0,09 (not kaşı örtmesin)
const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  rahat: { brow: 0.03, browTilt: -0.05, eye: 0.95, pupil: 1, curve: 0.3, open: 0, w: 1.0 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.9, pupil: 1, curve: 0.46, open: 0, w: 1.0 },
  merak: { brow: 0.07, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  hayret: { brow: 0.09, browTilt: -0.1, eye: 1.28, pupil: 0.75, curve: 0.02, open: 0, w: 0.7 },
  dusun: { brow: 0.06, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.02, open: 0, w: 0.8 },
  dusun2: { brow: 0.03, browTilt: 0.28, eye: 0.86, pupil: 1, curve: -0.08, open: 0, w: 0.8 },
  aydi: { brow: 0.09, browTilt: -0.1, eye: 1.22, pupil: 0.85, curve: 0.2, open: 0, w: 0.9 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.7, open: 0, w: 1.14 },
  sinsi: { brow: 0.07, browTilt: 0.05, eye: 0.84, pupil: 1, curve: 0.5, open: 0, w: 1.05 },
};
const mixE = (A, B, u) => { const o = {}; for (const k of Object.keys(IF.notr)) o[k] = lerp(A[k] ?? 0, B[k] ?? 0, u); return o; };

// ═══════════════════════════ Ölçüler ═══════════════════════════
const X = { [HK]: 178, [DF]: 552, [NC]: 872 };
const SAYI = { [DF]: 3, [NC]: 4 };
const MASA = { fy: 1310, ny: 1900, fx0: 30, fx1: 1035, nx0: -90, nx1: 1160, etek: 90 };
const AHSAP = '#8A5A33', AHSAP2 = '#A8743F', NOT = '#F4D35E', NOT2 = '#E3BC3F';

// ═══════════════════════════ Yapışkan notlar ═══════════════════════════
// Önden: alında sarı not, üstünde rakam (dünya ölçüsünde; rakam ≈ 0,27 baş). Karakter çizildikten SONRA çağrılır.
function notOn(K, key, p, rakam) {
  const { ctx } = K, hd = H.eklem(key, p, 'head'), s = p.s, w = 0.35 * s, h = 0.33 * s;
  ctx.save(); ctx.translate(hd[0], hd[1]); ctx.rotate((p.head.tilt || 0) * D2R); ctx.translate(0, -0.4 * s); ctx.rotate(-0.045);
  K.rect(-w / 2, -h / 2, w, h, NOT, LW * 0.8, 5);
  ctx.fillStyle = NOT2; ctx.fillRect(-w / 2 + 3, -h / 2 + 3, w - 6, h * 0.2);          // yapışkan şerit (üstte)
  K.poly([[w / 2 - 17, h / 2], [w / 2, h / 2 - 17], [w / 2 - 17, h / 2 - 17]], NOT2, LW * 0.5);   // kıvrık köşe
  K.text(String(rakam), -1, h * 0.39, 0.29 * s, INK, 900);
  ctx.restore();
  return [hd[0], hd[1] - 0.4 * s];
}
// Profilden: not yüzü öne (ötekilere) bakar; kamera yalnız kâğıdın KENARINI görür. Alın eğrisi boyunca ince sarı şerit, alt ucu hafif kalkık.
function notYan(K, key, p) {
  const { ctx } = K, c = H.CARDS[key], hd = H.eklem(key, p, 'head'), s = p.s, f = p.facing || 1;
  const w = c.head.w / 2 * 1.05, h = c.head.h / 2;
  const P = [[w * 0.15, -h], [w * 0.85, -h], [w * 1.02, -h * 0.4], [w * 0.98, 0]];
  const bz = u => { const a = (1 - u) ** 3, b = 3 * (1 - u) ** 2 * u, cc = 3 * (1 - u) * u * u, d = u ** 3; return [a * P[0][0] + b * P[1][0] + cc * P[2][0] + d * P[3][0], a * P[0][1] + b * P[1][1] + cc * P[2][1] + d * P[3][1]]; };
  const pts = [];
  for (let i = 0; i <= 6; i++) { const u = 0.5 + 0.27 * i / 6, q = bz(u), q2 = bz(u + 0.01), n = H.unit(q, q2), o = 0.02 + 0.03 * Math.max(0, i - 3) / 3; pts.push([q[0] + n[1] * o, q[1] - n[0] * o]); }
  ctx.save(); ctx.translate(hd[0], hd[1]); ctx.scale(f, 1); ctx.rotate((p.head.tilt || 0) * D2R); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const [lw, col] of [[0.062 * s, INK], [0.03 * s, NOT]]) { ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(q[0] * s, q[1] * s) : ctx.moveTo(q[0] * s, q[1] * s)); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.stroke(); }
  ctx.restore();
}

// ═══════════════════════════ Mekân: ofis, toplantı masası ═══════════════════════════
const ISIK = { ...M.ISIK.gunduz };
function oda(K, t) {
  M.oda(K, { x0: -900, x1: 2500, isik: ISIK, duvar: 'cizgili', zemin: 'ahsap' });
  M.pencere(K, -300, 640, 330, 440, { isik: ISIK, t, manzara: 'istanbul', marti: true });
  // saksı (Necmi'nin sağ arkasında; döngü: yapraklar hafifçe sallanır)
  K.rect(1010, 1250, 120, 250, '#B5482A', LW, 8); K.rect(998, 1236, 144, 40, '#C7583A', LW, 8);
  for (const [a, L] of [[-0.62, 250], [-0.3, 330], [0.02, 380], [0.34, 320], [0.66, 240]]) H.yaprak(K, 1070, 1240, L, -Math.PI / 2 + a + 0.035 * Math.sin(TAU * t / 3.1 + a * 5), PAL.green, 1);
}
function bardak(K, x, y, k = 1) {
  const { ctx } = K;
  K.ell(x, y, 34 * k, 9 * k, '#E8E2D4', LW * 0.6);
  ctx.beginPath(); ctx.moveTo(x - 17 * k, y - 66 * k); ctx.quadraticCurveTo(x - 19 * k, y - 46 * k, x - 10 * k, y - 32 * k); ctx.quadraticCurveTo(x - 19 * k, y - 14 * k, x - 14 * k, y - 2 * k);
  ctx.lineTo(x + 14 * k, y - 2 * k); ctx.quadraticCurveTo(x + 19 * k, y - 14 * k, x + 10 * k, y - 32 * k); ctx.quadraticCurveTo(x + 19 * k, y - 46 * k, x + 17 * k, y - 66 * k); ctx.closePath();
  K.fs('#B4521E', LW * 0.7);
  ctx.fillStyle = '#F2EBDD'; ctx.fillRect(x - 15 * k, y - 64 * k, 30 * k, 9 * k);
}
const BARDAK = [[X[HK] + 150, 1366], [X[DF] + 6, 1362], [X[NC] - 24, 1366]];
function masa(K, t) {
  const { ctx } = K, { fy, ny, fx0, fx1, nx0, nx1, etek } = MASA;
  K.poly([[fx0, fy], [fx1, fy], [nx1, ny], [nx0, ny]], AHSAP2, LW);
  ctx.save(); ctx.globalAlpha = 0.35;
  for (const v of [0.3, 0.62]) K.line(lerp(fx0, nx0, v) + 30, lerp(fy, ny, v), lerp(fx1, nx1, v) - 30, lerp(fy, ny, v), 4, '#86592E');
  ctx.restore();
  K.rect(nx0, ny, nx1 - nx0, etek, AHSAP, LW, 6);
  // not bloku (üstü boş) ve keçeli kalem
  for (let i = 0; i < 3; i++) K.poly([[346, 1416 - i * 6], [452, 1410 - i * 6], [470, 1462 - i * 6], [358, 1470 - i * 6]], i === 2 ? NOT : NOT2, LW * 0.6);
  ctx.save(); ctx.lineCap = 'round'; H.strokeLine(ctx, [690, 1474], [796, 1452], 24, INK); H.strokeLine(ctx, [690, 1474], [796, 1452], 14, '#2F3338'); H.strokeLine(ctx, [776, 1456], [796, 1452], 14, PAL.cream); ctx.restore();
  // dosya (kapalı, yazısız) ve üstünde gözlük kılıfı: masanın ön yüzü boş kalmasın
  K.poly([[96, 1500], [318, 1488], [344, 1590], [104, 1606]], '#3F6E8C', LW); K.poly([[112, 1512], [306, 1502], [312, 1524], [116, 1535]], '#325873', 0);
  K.rect(842, 1512, 150, 62, '#7A2B2B', LW, 26);
  for (const [i, b] of BARDAK.entries()) { bardak(K, b[0], b[1], 1.05); H.buhar(K, b[0], b[1] - 74, t + i * 0.63, { k: 0.72, n: 2, ara: 20, boy: 70 }); }
}

// ═══════════════════════════ Sayaç ve soru panosu (206 düzeni) ═══════════════════════════
// SAYAC_RAKAM false: geri sayım rakamsız (dilim + saniye nabzı). Bu bölümde ekranda dolaşan tek haneli sayılar cevap adaylarını da
// gösterirdi (GÖSTERME: cevap sayısı ve öteki aday hiçbir yerde). true yapılırsa 206'daki rakamlı sayaç döner.
const SAYAC_RAKAM = false;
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
  if (SAYAC_RAKAM) { K.circ(cx, y, r * 0.72, PAL.paper, LW * 0.8); ctx.save(); ctx.translate(cx, y); ctx.scale(pulse, pulse); K.text(String(Math.max(n, 0)), 0, 18, 50, hot ? PAL.red : INK, 900); ctx.restore(); }
  else { K.circ(cx, y, r * 0.3 * pulse, hot ? PAL.red : INK, 0); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + TAU * i / 10; K.line(cx + Math.cos(a) * (r - 9), y + Math.sin(a) * (r - 9), cx + Math.cos(a) * (r - 1), y + Math.sin(a) * (r - 1), 4); } }
  ctx.restore();
}
// Düşünme süresinde iki soru yazıyla: sayacın altında kâğıt pano; maddeler 0,3 sn arayla girer, okunurken kıpırdamaz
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
    if (q.ilk) K.circ(x0 + pad + 22, y - 16, 15, PAL.mustard, LW * 0.6);   // madde imi (rakamsız: ekranda yalnız 3 ve 4 okunur)
    ctx.font = `700 ${fs}px Rubik`; ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.fillText(q.o, x0 + pad + num, y);
    ctx.restore(); y += lh;
  });
  ctx.restore();
}

// ═══════════════════════════ build ═══════════════════════════
const kam = ([wx, wy], [sx, sy], z) => [z, Math.round(wx - (sx - 540) / z), Math.round(wy - (sy - 960) / z)];
const onden = (key, o = {}) => H.kisi(key, { x: X[key], ...POZ.dur, expr: IF.notr, ...o, head: { tilt: 0, look: [0, 0.02], ...(o.head || {}) } });
const profil = (o = {}) => H.kisi(HK, { view: 'side', facing: 1, x: X[HK], lean: 0, armL: { sh: -8, el: 12 }, armR: { sh: 2, el: 16 }, legL: { hip: 3, knee: 3 }, legR: { hip: -3, knee: 3 }, expr: IF.notr, ...o, head: { tilt: 0, ...(o.head || {}) } });
const BAS = { [HK]: H.eklem(HK, profil(), 'head'), [DF]: H.eklem(DF, onden(DF), 'head'), [NC]: H.eklem(NC, onden(NC), 'head') };
const ALIN = { [HK]: [BAS[HK][0] + 105, BAS[HK][1] - 60], [DF]: [BAS[DF][0], BAS[DF][1] - 98], [NC]: [BAS[NC][0], BAS[NC][1] - 90] };
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    a1: T('a1'), yapis: T('a1:5'), herkes: T('a1:6'), goruyor: T('a1:9'), kendi: T('a1:10'), a1s: T('a1>'),
    a2: T('a2'), tek: T('a2:1'), sayilardan: T('a2:4'), oteki: T('a2:6'), a2s: T('a2>'),
    a2b: T('a2b'), ucumuz: T('a2b:4'), kusursuz: T('a2b:6'), dogruyu: T('a2b:9'), a2bs: T('a2b>'),
    h1: T('h1'), h1s: T('h1>'), a3: T('a3'), a3s: T('a3>'), c1: T('c1'), c1s: T('c1>'),
    h2: T('h2'), h2s: T('h2>'), a4: T('a4'), a4s: T('a4>'), c2: T('c2'), c2s: T('c2>'),
    h3: T('h3'), biliyorum: T('h3:3'), h3s: T('h3>'), c3: T('c3'), soylemedi: T('c3:4'), c3s: T('c3>'),
    q1: T('q1'), uc: T('q1:2'), necmiBey: T('q1:3'), dort: T('q1:6'), benim: T('q1:8'), bunu: T('q1:13'), q1s: T('q1>'),
  };
  tm.ikili = tm.herkes - 0.1; tm.gen2 = tm.a2 - 0.12;
  tm.def0 = tm.a2b - 0.12; tm.gen2b = tm.ucumuz - 0.12;
  tm.hik1 = tm.h1 - 0.2; tm.def1 = tm.a3 - 0.15; tm.nec1 = tm.c1 - 0.15;
  tm.hik2 = tm.c1s + 0.25; tm.def2 = tm.h2s + 0.2; tm.nec2 = tm.a4s + 0.2;
  tm.hik3 = tm.c2s + 0.2; tm.aydi = tm.h3 - 0.78; tm.nec3 = tm.c3 - 0.15;
  tm.gen4 = tm.q1 - 0.15; tm.hik4 = tm.benim - 0.12;
  const KAM = {
    genis: kam([498, BAS[HK][1]], [540, 790], 1.06),
    ikili: kam([(X[DF] + X[NC]) / 2 + 8, (BAS[DF][1] + BAS[NC][1]) / 2], [505, 800], 1.28),
    hik: kam([X[HK] + 62, BAS[HK][1]], [470, 810], 1.38),
    def: kam([X[DF], BAS[DF][1]], [505, 838], 1.42),
    nec: kam([X[NC] - 6, BAS[NC][1]], [505, 838], 1.42),
    sayac: kam([525, BAS[HK][1]], [520, 1140], 0.9),
  };
  tm.KAM = KAM;
  const yakin = (k, z, dx = 0, dy = 0) => [z, Math.round(KAM[k][1] + dx), Math.round(KAM[k][2] + dy)];
  const film = H.sahneler([
    { id: 'genis', t0: 0, cam: [[0, ...KAM.genis]], itme: [1.03, 520, 760] },
    { id: 'ikili', t0: tm.ikili, cam: [[0, ...KAM.ikili]], itme: [1.035, 505, 800] },
    { id: 'genis2', t0: tm.gen2, cam: [[0, ...KAM.genis]], itme: [1.03, 520, 760] },
    { id: 'def0', t0: tm.def0, cam: [[0, ...KAM.def]], itme: [1.03, 505, 838] },
    { id: 'genis2b', t0: tm.gen2b, cam: [[0, ...KAM.genis]], itme: [1.03, 520, 760] },
    { id: 'hik1', t0: tm.hik1, cam: [[0, ...KAM.hik]], itme: [1.03, 470, 810] },
    { id: 'def1', t0: tm.def1, kisa: true, cam: [[0, ...KAM.def]], itme: [1.03, 505, 838] },
    { id: 'nec1', t0: tm.nec1, kisa: true, cam: [[0, ...KAM.nec]], itme: [1.03, 505, 838] },
    { id: 'hik2', t0: tm.hik2, cam: [[0, ...yakin('hik', 1.45, 6, 4)]], itme: [1.03, 470, 810] },
    { id: 'def2', t0: tm.def2, cam: [[0, ...yakin('def', 1.46)]], itme: [1.03, 505, 838] },
    { id: 'nec2', t0: tm.nec2, cam: [[0, ...yakin('nec', 1.46)]], itme: [1.03, 505, 838] },
    { id: 'hik3', t0: tm.hik3, cam: [[0, ...KAM.hik], [tm.aydi + 0.25, ...yakin('hik', 1.46, 8, 2)]] },
    { id: 'nec3', t0: tm.nec3, cam: [[0, ...KAM.nec]], itme: [1.035, 505, 838] },
    { id: 'genis4', t0: tm.gen4, cam: [[0, ...KAM.genis]], itme: [1.03, 520, 760] },
    { id: 'hik4', t0: tm.hik4, cam: [[0, ...yakin('hik', 1.42, 4, 2)]], itme: [1.035, 470, 810] },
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
    if (sc.id === 'sayac') itme(cam, clamp01((t - tm.cd0) / 10), 1.07, 520, 1210);
    if (sc.id === 'buldum') itme(cam, clamp01((t - tm.buldum) / 6), 1.06, 505, 838);
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    if (id === 'sayac') sorular(K, t, tm, ep.sorular || [], B.top + 106);
    if (t < tm.end && !(t >= tm.cd0 - 0.05 && t < tm.buldum - 0.05))
      H.altyazi(K, S.tl, t, B.cam, B.heads, { y: /^genis/.test(id) ? 1306 : 1292, split: { a2: 4 } });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

const bakF = (h, q, kx = 380, ky = 420) => [Math.max(-0.8, Math.min(0.8, (q[0] - h[0]) / kx)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / ky))];
const KAMERA = [0, 0.02], YUKARI = [0, -1];
function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tl;
  oda(K, t);
  const hikVar = /^genis|^hik|^sayac/.test(id), defVar = /^genis|^ikili|^def|^sayac|^buldum/.test(id), necVar = /^genis|^ikili|^nec|^sayac/.test(id);

  // ——— Hikmet (profil, yüzü sağa: ötekilere bakar) ———
  const hp = profil({ expr: IF.rahat }), hO = { heads };
  const hBas = BAS[HK], hOmuz = H.shoulder(HK, hp, 'R');
  const EL = { cene: [hBas[0] + 46, hBas[1] + 158], avuc: [X[HK] + 172, hOmuz[1] + 128], gogus: [X[HK] + 96, hOmuz[1] + 118], one: [X[HK] + 150, hOmuz[1] + 120] };
  // ——— Defne, Necmi (önden) ———
  const dp = onden(DF, { expr: IF.tebessum }), dO = { heads };
  const np = onden(NC, { expr: IF.merak }), nO = { heads };
  const dBakHik = bakF(BAS[DF], ALIN[HK]), dBakNec = bakF(BAS[DF], ALIN[NC], 300, 300);
  const nBakHik = bakF(BAS[NC], ALIN[HK]), nBakDef = bakF(BAS[NC], ALIN[DF], 300, 300);
  let dTut = null;

  if (id === 'genis') {
    // kare 0: üçü alınlarında notla; Defne notunun köşesine bastırıyor ("yapıştırdık"), Necmi kendi notunu görmeye çalışıyor
    // (kol alna yetişmiyor: not elle gösterilmez; Defne açık elle üçünü gösterir)
    const g = pIn(t, 0.3, tm.yapis + 0.5, 0.3, 0.35);
    if (g > 0.01) { dO.L = [kar(H.elYeri(DF, dp, 'L', 'asagi'), [X[DF] - 132, 1172], g), g, 'B']; dO.R = [kar(H.elYeri(DF, dp, 'R', 'asagi'), [X[DF] + 132, 1172], g), g, 'B']; }
    dp.expr = IF.tebessum; dp.head.look = t < 1.5 ? KAMERA : dBakHik;
    np.expr = t < 1.3 ? IF.merak : IF.rahat;
    np.head.look = H.iz([[0, [0, -0.25]], [0.3, YUKARI, 0.25], [1.35, nBakDef, 0.3]], t); np.head.tilt = -4 * pIn(t, 0.3, 1.3, 0.25);
    hp.expr = IF.rahat; H.onayla(hp, t, tm.yapis - 0.1, 1, 0.5);
  }
  if (id === 'ikili') {
    // "Herkes ötekilerin sayısını görüyor": birbirlerinin alnına bakarlar · "kendisininkini göremiyor": gözler yukarı, kendi notuna
    const yk = W(t, tm.kendi - 0.05, 0.3);
    dp.expr = mixE(IF.tebessum, IF.merak, yk);
    dp.head.look = H.iz([[0, dBakNec], [tm.goruyor - 0.45, dBakHik, 0.3], [tm.kendi - 0.05, YUKARI, 0.3]], t);
    np.expr = mixE(IF.rahat, IF.merak, yk);
    np.head.look = H.iz([[0, nBakDef], [tm.goruyor - 0.3, nBakHik, 0.3], [tm.kendi + 0.1, YUKARI, 0.3]], t);
    np.head.tilt = -5 * W(t, tm.kendi + 0.1, 0.3);
    const g = pIn(t, tm.ikili + 0.15, tm.kendi - 0.2, 0.3, 0.25);   // Defne açık elle Necmi'yi gösterir
    if (g > 0.01) dO.R = [kar(H.elYeri(DF, dp, 'R', 'asagi'), [X[DF] + 150, 1150], g), g, 'B'];
  }
  if (id === 'genis2') {
    // "Bildiğimiz tek şey şu:" (sol el göğüs önünde) · "sayılardan biri, öteki ikisinin toplamı." (iki el açılır)
    const a = pIn(t, tm.tek - 0.1, tm.a2s + 0.1, 0.3, 0.3), b = pIn(t, tm.sayilardan - 0.1, tm.a2s + 0.1, 0.3, 0.3);
    dp.expr = IF.rahat; dp.head.look = H.iz([[0, dBakHik], [tm.sayilardan - 0.1, dBakNec, 0.3], [tm.oteki + 0.3, KAMERA, 0.3]], t);
    if (a > 0.01) dO.L = [kar(H.elYeri(DF, dp, 'L', 'asagi'), [X[DF] - 128, 1168], a), a, 'B'];
    if (b > 0.01) dO.R = [kar(H.elYeri(DF, dp, 'R', 'asagi'), [X[DF] + 128, 1168], b), b, 'B'];
    np.expr = IF.merak; np.head.look = nBakDef;
    hp.expr = IF.rahat; H.onayla(hp, t, tm.a2s - 0.5, 1, 0.5);
  }
  if (id === 'def0') {   // "Sayılar aynı da olabilir." Necmi'nin, sonra Hikmet Bey'in alnına bakar; omuz silker
    dp.expr = IF.rahat;
    dp.head.look = H.iz([[0, dBakNec], [tm.a2b + 0.4, dBakHik, 0.25], [tm.a2b + 0.95, KAMERA, 0.25]], t);
    H.omuzSilk(dp, t, tm.a2b + 0.5, 0.5);
  }
  if (id === 'genis2b') {   // "Üçümüz de kusursuz düşünür, hep doğruyu söyleriz." Defne iki eliyle ötekileri gösterir; Hikmet Bey ve Necmi başını sallar
    const g = pIn(t, tm.gen2b + 0.05, tm.a2bs + 0.1, 0.3, 0.3);
    dp.expr = IF.tebessum; dp.head.look = H.iz([[0, dBakHik], [tm.dogruyu - 0.15, dBakNec, 0.3]], t);
    if (g > 0.01) { dO.L = [kar(H.elYeri(DF, dp, 'L', 'asagi'), [X[DF] - 132, 1172], g), g, 'B']; dO.R = [kar(H.elYeri(DF, dp, 'R', 'asagi'), [X[DF] + 132, 1172], g), g, 'B']; }
    hp.expr = IF.rahat; H.onayla(hp, t, tm.kusursuz + 0.05, 1, 0.5);
    np.expr = IF.rahat; np.head.look = nBakDef; H.onayla(np, t, tm.dogruyu + 0.05, 1, 0.45);
  }
  if (id === 'hik1') {   // "Kendi sayımı bilmiyorum." rahat; avucunu açar
    const g = pIn(t, tm.h1 + 0.1, tm.h1s + 0.15, 0.28, 0.25);
    hp.expr = IF.rahat; hp.head.tilt = -3 * g;
    if (g > 0.01) hO.R = [EL.avuc, g, 'A'];
  }
  if (id === 'def1') {   // "Ben de bilmiyorum."
    dp.expr = IF.tebessum; dp.head.look = t < tm.a3 + 0.25 ? dBakHik : KAMERA;
    H.omuzSilk(dp, t, tm.a3 + 0.12, 0.45);
  }
  if (id === 'nec1') {   // "Ben de bilmiyorum."
    np.expr = IF.rahat; np.head.look = t < tm.c1 + 0.3 ? nBakDef : KAMERA;
    H.omuzSilk(np, t, tm.c1 + 0.15, 0.5);
  }
  if (id === 'hik2') {   // eli çenede, kaş çatık: "Hâlâ bilmiyorum."
    const g = W(t, tm.hik2 + 0.05, 0.3);
    hp.expr = IF.dusun2; hp.head.tilt = 4 * g;
    hO.R = [EL.cene, g, 'A'];
  }
  if (id === 'def2') {   // önce Hikmet Bey'in alnına, sonra Necmi'nin alnına bakar: "Ben de hâlâ bilmiyorum."
    dp.expr = IF.dusun2; dp.armL = { ...POZ.belde.armL };
    dp.head.look = H.iz([[0, dBakHik], [tm.def2 + 0.34, dBakNec, 0.22], [tm.a4 + 0.3, KAMERA, 0.25]], t);
    dp.head.tilt = 5 * W(t, tm.a4 - 0.1, 0.3);
  }
  if (id === 'nec2') {   // ensesini kaşır; bakışı ikisi arasında gider: "Ben de hâlâ bilmiyorum."
    const g = W(t, tm.nec2 + 0.02, 0.26), o = 9 * Math.sin(TAU * (t - tm.nec2) / 0.42) * g;
    np.expr = IF.dusun2; np.head.tilt = -4 * g;
    np.head.look = H.iz([[0, nBakDef], [tm.nec2 + 0.32, nBakHik, 0.22], [tm.c2 + 0.45, KAMERA, 0.25]], t);
    nO.L = [[BAS[NC][0] - 124 + o * 0.4, BAS[NC][1] - 20 + o], g, 'B'];
  }
  if (id === 'hik3') {   // düşünür → kaşı kalkar → gülümser: "Şimdi kendi sayımı biliyorum."
    const a = W(t, tm.aydi, 0.22), b = W(t, tm.aydi + 0.42, 0.3), el = 1 - W(t, tm.aydi + 0.05, 0.4);
    hp.expr = b > 0 ? mixE(IF.aydi, IF.gulus, b) : mixE(IF.dusun2, IF.aydi, a);
    hp.head.tilt = lerp(4, -5, a);
    if (el > 0.01) hO.R = [EL.cene, el, 'A'];
    const g = pIn(t, tm.biliyorum - 0.1, tm.h3s + 0.4, 0.3, 0.3);
    if (el <= 0.01 && g > 0.01) hO.R = [EL.gogus, g, 'A'];
    H.onayla(hp, t, tm.biliyorum + 0.1, 1, 0.45);
  }
  if (id === 'nec3') {   // "Kimse yeni bir sayı söylemedi ki!"
    np.expr = IF.hayret; np.head.look = t < tm.soylemedi - 0.1 ? nBakHik : KAMERA;
    H.omuzSilk(np, t, tm.c3 + 0.1, tm.c3s - tm.c3 - 0.3);
  }
  if (id === 'genis4') {   // "Defne'nin alnında üç, Necmi Bey'in alnında dört yazıyor."
    hp.expr = IF.sinsi;
    const g = pIn(t, tm.q1 + 0.05, tm.hik4 + 0.2, 0.3, 0.3);
    hO.R = [EL.one, g, 'A'];
    dp.expr = IF.merak; dp.head.look = dBakHik; H.onayla(dp, t, tm.uc + 0.12, 1, 0.42);
    np.expr = IF.merak; np.head.look = t < tm.necmiBey ? nBakDef : nBakHik; H.onayla(np, t, tm.dort + 0.12, 1, 0.42);
  }
  if (id === 'hik4') {   // "Benim alnımda hangi sayı var, bunu nasıl öğrendim?"
    const a = pIn(t, tm.hik4 + 0.02, tm.bunu - 0.15, 0.26, 0.25), b = W(t, tm.bunu - 0.1, 0.3);
    hp.expr = IF.sinsi; hp.head.tilt = -3;
    hO.R = b > 0.01 ? [kar(EL.gogus, EL.avuc, b), 1, 'A'] : [EL.gogus, a, 'A'];
  }
  if (id === 'sayac') {   // düşünme süresi: sahne durmaz; Defne ve Necmi alınlara bakıp düşünür, Hikmet Bey gülümser
    const u = t - tm.cd0, c0 = tm.cd0;
    hp.expr = IF.sinsi; H.onayla(hp, t, c0 + 2.2, 1, 0.6); H.onayla(hp, t, c0 + 6.4, 1, 0.6);
    hp.head.tilt = (hp.head.tilt || 0) - 3;
    dp.expr = u < 5 ? IF.dusun : IF.dusun2;
    dp.head.look = H.iz([[c0, dBakHik], [c0 + 1.3, dBakNec, 0.3], [c0 + 3.4, YUKARI, 0.3], [c0 + 5.2, dBakHik, 0.3], [c0 + 7.4, dBakNec, 0.3], [c0 + 8.9, [0.1, 0.3], 0.3]], t);
    const ce = W(t, c0 + 0.5, 0.4);
    dp.armR = { sh: lerp(dp.armR.sh, 18, ce), el: lerp(dp.armR.el, -168, ce) };
    dp.head.tilt = 4 * Math.sin(TAU * u / 5);
    np.expr = u < 4.4 ? IF.dusun2 : IF.dusun;
    np.head.look = H.iz([[c0, nBakHik], [c0 + 0.8, YUKARI, 0.3], [c0 + 2.6, nBakDef, 0.3], [c0 + 4.6, nBakHik, 0.3], [c0 + 6.6, YUKARI, 0.3], [c0 + 8.2, nBakDef, 0.3]], t);
    np.head.tilt = -5 * (pIn(t, c0 + 0.8, c0 + 2.6, 0.3) + pIn(t, c0 + 6.6, c0 + 8.2, 0.3));
    const g = pIn(t, c0 + 3.0, c0 + 6.4, 0.3, 0.3), o = 9 * Math.sin(TAU * u / 0.42) * g;
    if (g > 0.01) nO.L = [[BAS[NC][0] - 124 + o * 0.4, BAS[NC][1] - 20 + o], g, 'B'];
  }
  if (id === 'buldum') { dp.expr = IF.gulus; dp.head.look = KAMERA; dp.y -= H.buldumHop(t, tm.buldum, 46); }

  // ——— çizim: karakterler → notlar → masa (önde) ———
  if (necVar) { oyna(K, t, tl, NC, np, nO); notOn(K, NC, np, SAYI[NC]); }
  if (defVar) {
    const d = oyna(K, t, tl, DF, dp, dO); notOn(K, DF, dp, SAYI[DF]);
    if (dTut) d.tut(dTut);
    if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem(DF, dp, 'head'), { son: tm.proof, k: dp.s / 245 });
  }
  if (hikVar) {
    const gul = clamp01(((hp.expr.curve ?? 0) - 0.3) / 0.35);   // profilde gülüş bıyığın altında kayboluyordu: gülen göz + yanak (önden görünüşteki yanakla aynı dil)
    if (gul > 0.75) hp.expr = { ...hp.expr, smileEyes: true };
    oyna(K, t, tl, HK, hp, hO); notYan(K, HK, hp);
    if (gul > 0.02) {
      const { ctx } = K, hd = H.eklem(HK, hp, 'head'), s = hp.s;
      ctx.save(); ctx.translate(hd[0], hd[1]); ctx.rotate((hp.head.tilt || 0) * D2R);
      ctx.globalAlpha = gul; K.ell(0.2 * s, 0.2 * s, 0.075 * s, 0.045 * s, 'rgba(214,96,80,0.38)', 0);
      ctx.beginPath(); ctx.arc(0.3 * s, 0.24 * s, 0.1 * s, 0.35 * Math.PI, 0.8 * Math.PI); ctx.lineWidth = 0.035 * s; ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.stroke();
      ctx.restore();
    }
  }
  masa(K, t);
}
