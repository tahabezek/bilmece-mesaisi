// Bölüm 223 · ADİL PARA, ADALETSİZ OYUN (v4 "hikâye" dili, şartlı olasılık bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_223_v5.md).
// Logline: para tamamen adil; yine de Defne, Hikmet Bey hangi üçlüyü seçerse seçsin daha şanslı olacağını söyler.
// Kurgu: ofis, toplantı masasının arkasında ayakta üç kişi (önden). Hikmet Bey solda, Defne ortada, Necmi sağda; Necmi'nin sağında
// ayaklı küçük yazı tahtası. Necmi hakemdir: parayı atar, tahtaya yazar.
// GÖSTERME (görev):
//  · Hikmet Bey'in ve Defne'nin seçtiği diziler: kâğıtlar hep elde, yüzü sahibine dönük; kamera yalnız kâğıdın SIRTINI görür.
//    Hikmet Bey kâğıdını Defne'ye çevirdiğinde kâğıt kameraya kenarını verir (daralır), yüzü hiçbir karede yok.
//  · Tahtada yalnız kaynaktaki örnek: Y T Y T (dört harf, söylendiği anda) ve son üç harfin altında kayan TEK çizgi.
//  · Yazı-yazı-yazı'ya karşı bir seçim, yüzde, olasılık ağacı, ok, renk vurgusu yok. Para atışlarının sonucu hiç gösterilmez
//    (para yüzü yazısız/simgesiz düz madeni; tutuluşta sonuç okunmaz). Sayaç rakamsızdır (dilim + nabız).
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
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
  hayret: { brow: 0.09, browTilt: -0.1, eye: 1.28, pupil: 0.75, curve: 0.02, open: 0, w: 0.7 },
  dusun: { brow: 0.06, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.02, open: 0, w: 0.8 },
  dusun2: { brow: 0.03, browTilt: 0.28, eye: 0.86, pupil: 1, curve: -0.08, open: 0, w: 0.8 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.7, open: 0, w: 1.14 },
  sinsi: { brow: 0.07, browTilt: 0.05, eye: 0.84, pupil: 1, curve: 0.5, open: 0, w: 1.05 },
  emin: { brow: 0.02, browTilt: 0.12, eye: 0.88, pupil: 1, curve: 0.38, open: 0, w: 1.0 },
};
const mixE = (A, B, u) => { const o = {}; for (const k of Object.keys(IF.notr)) o[k] = lerp(A[k] ?? 0, B[k] ?? 0, u); return o; };

// ═══════════════════════════ Ölçüler ═══════════════════════════
const X = { [HK]: 150, [DF]: 420, [NC]: 800 };
const MASA = { fy: 1310, ny: 1900, fx0: -60, fx1: 1180, nx0: -200, nx1: 1320, etek: 90 };
const AHSAP = '#8A5A33', AHSAP2 = '#A8743F';
const TAHTA = { x0: 898, x1: 1080, y0: 1188, y1: 1298 };
const HARF_X = [932, 970, 1008, 1046], HARF_Y = 1280, HARF_BOY = 46, CIZGI_Y = 1228;
const HARF = ['Y', 'T', 'Y', 'T'];
const ALTIN = '#E2B23E', ALTIN2 = '#B8862A';
const KAGIT = '#EFE6D2', KAGIT2 = '#D9CCB0';

// ═══════════════════════════ Mekân ═══════════════════════════
const ISIK = { ...M.ISIK.gunduz };
function oda(K, t) {
  M.oda(K, { x0: -900, x1: 2500, isik: ISIK, duvar: 'cizgili', zemin: 'ahsap' });
  M.pencere(K, 525, 640, 175, 250, { isik: ISIK, t, manzara: 'istanbul', marti: true });
  // saksı (tahtanın sağ arkasında; döngü: yapraklar hafifçe sallanır)
  K.rect(1150, 1250, 120, 250, '#B5482A', LW, 8); K.rect(1138, 1236, 144, 40, '#C7583A', LW, 8);
  for (const [a, L] of [[-0.62, 250], [-0.3, 330], [0.02, 380], [0.34, 320], [0.66, 240]]) H.yaprak(K, 1210, 1240, L, -Math.PI / 2 + a + 0.035 * Math.sin(TAU * t / 3.1 + a * 5), PAL.green, 1);
}
function bardak(K, x, y, k = 1) {
  const { ctx } = K;
  K.ell(x, y, 34 * k, 9 * k, '#E8E2D4', LW * 0.6);
  ctx.beginPath(); ctx.moveTo(x - 17 * k, y - 66 * k); ctx.quadraticCurveTo(x - 19 * k, y - 46 * k, x - 10 * k, y - 32 * k); ctx.quadraticCurveTo(x - 19 * k, y - 14 * k, x - 14 * k, y - 2 * k);
  ctx.lineTo(x + 14 * k, y - 2 * k); ctx.quadraticCurveTo(x + 19 * k, y - 14 * k, x + 10 * k, y - 32 * k); ctx.quadraticCurveTo(x + 19 * k, y - 46 * k, x + 17 * k, y - 66 * k); ctx.closePath();
  K.fs('#B4521E', LW * 0.7);
  ctx.fillStyle = '#F2EBDD'; ctx.fillRect(x - 15 * k, y - 64 * k, 30 * k, 9 * k);
}
const BARDAK = [[X[HK] + 130, 1400], [X[DF] + 50, 1392], [X[NC] - 20, 1400]];
function masa(K, t) {
  const { ctx } = K, { fy, ny, fx0, fx1, nx0, nx1, etek } = MASA;
  K.poly([[fx0, fy], [fx1, fy], [nx1, ny], [nx0, ny]], AHSAP2, LW);
  ctx.save(); ctx.globalAlpha = 0.35;
  for (const v of [0.3, 0.62]) K.line(lerp(fx0, nx0, v) + 30, lerp(fy, ny, v), lerp(fx1, nx1, v) - 30, lerp(fy, ny, v), 4, '#86592E');
  ctx.restore();
  K.rect(nx0, ny, nx1 - nx0, etek, AHSAP, LW, 6);
  for (const [i, b] of BARDAK.entries()) { bardak(K, b[0], b[1], 1.05); H.buhar(K, b[0], b[1] - 74, t + i * 0.63, { k: 0.72, n: 2, ara: 20, boy: 70 }); }
  // not bloku (üstü boş), şekerlik, tabakta simit (masanın önü boş kalmasın)
  for (let i = 0; i < 3; i++) K.poly([[150, 1500 - i * 6], [300, 1492 - i * 6], [322, 1560 - i * 6], [164, 1570 - i * 6]], i === 2 ? '#F4D35E' : '#E3BC3F', LW * 0.6);
  K.rect(860, 1440, 120, 96, '#E9E2D2', LW, 22); K.ell(920, 1440, 60, 16, '#F7F2E6', LW * 0.7); K.circ(920, 1420, 14, '#E9E2D2', LW * 0.6);
  K.ell(575, 1520, 120, 34, '#E9E2D2', LW * 0.8); K.ell(575, 1508, 74, 30, '#C9873E', LW * 0.8); K.ell(575, 1506, 30, 11, '#E9E2D2', LW * 0.6);
}
// Ayaklı küçük yazı tahtası (masanın arkasında; ayaklar masanın altında kalır)
function tahta(K, t, S) {
  const { ctx } = K, { x0, x1, y0, y1 } = TAHTA;
  K.line(x0 + 40, y1, x0 + 18, 1330, 12, '#6F7A74'); K.line(x1 - 40, y1, x1 - 18, 1330, 12, '#6F7A74');
  K.rect(x0 - 12, y0 - 12, x1 - x0 + 24, y1 - y0 + 24, '#9AA79F', LW, 10);
  K.rect(x0, y0, x1 - x0, y1 - y0, '#F7F5EF', LW * 0.6, 4);
  K.rect(x0 + 6, y1 + 10, x1 - x0 - 12, 12, '#7E8A83', LW * 0.6, 4);        // tepsi
  const yz = yaziAt(t, S.tm);
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
  for (let i = 0; i < 4; i++) {
    const u = yz.harf[i]; if (u <= 0) continue;
    ctx.save(); ctx.beginPath(); ctx.rect(HARF_X[i] - 30, HARF_Y - 70 + (1 - u) * 0, 60 * u, 90); ctx.clip();
    K.text(HARF[i], HARF_X[i], HARF_Y, HARF_BOY, INK, 800);
    ctx.restore();
  }
  if (yz.cizgi) { const [a, b] = yz.cizgi; K.line(a, CIZGI_Y, b, CIZGI_Y, 6, INK); if (b - a > 30) { K.line(a, CIZGI_Y, a, CIZGI_Y + 12, 6, INK); K.line(b, CIZGI_Y, b, CIZGI_Y + 12, 6, INK); } }
  ctx.restore();
}
// Tahtadaki yazının durumu: harfler söylendiği kelimede yazılır; altı çizgi "önce …"de ilk üçlünün, "sonra …"da son üçlünün altına kayar
function yaziAt(t, tm) {
  const harf = tm.harf.map(h => ease.state(seg(t, h - 0.06, 0.26)));
  let cizgi = null, uc = null;
  const a0 = HARF_X[0] - 18, b0 = HARF_X[2] + 18, a1 = HARF_X[1] - 18, b1 = HARF_X[3] + 18;
  if (t >= tm.cz0) {
    const u = ease.state(seg(t, tm.cz0, 0.5)), k = ease.state(seg(t, tm.cz1, 0.4));
    cizgi = [lerp(a0, a1, k), lerp(a0 + (b0 - a0) * u, b1, k)];
    uc = [cizgi[1], CIZGI_Y];
  }
  return { harf, cizgi, uc };
}
// Necmi'nin sağ eli (kalem): harf harf yazar, sonra çizginin ucunu izler; yazmadığında tahtanın solunda dinlenir
function kalemAt(t, tm) {
  const DIN = [856, 1262];
  const yaz = tm.harf.map((h, i) => [h - 0.2, [HARF_X[i] - 12, HARF_Y - 36]]);
  let uc = null, w = 0;
  const g = pIn(t, tm.harf[0] - 0.45, tm.cz1 + 0.75, 0.3, 0.35);
  if (g > 0.001) {
    let p = yaz[0][1];
    for (const [tt, q] of yaz) if (t >= tt) p = q;
    for (let i = 0; i < 4; i++) { const u = seg(t, tm.harf[i] - 0.06, 0.26); if (u > 0 && u < 1) p = [HARF_X[i] - 12 + 24 * u, HARF_Y - 36 + 14 * Math.sin(Math.PI * u * 2)]; }
    for (let i = 1; i < 4; i++) { const u = W(t, tm.harf[i] - 0.26, 0.2); if (u > 0 && u < 1) p = kar([HARF_X[i - 1] + 12, HARF_Y - 36], [HARF_X[i] - 12, HARF_Y - 36], u); }
    if (t >= tm.cz0 - 0.3) { const yz = yaziAt(Math.max(t, tm.cz0), tm), q = [yz.cizgi[1], CIZGI_Y]; p = kar(p, q, W(t, tm.cz0 - 0.3, 0.28)); }
    uc = p; w = g;
  }
  const el = uc ? kar(DIN, [uc[0] + 4, uc[1] - 70], w) : DIN;
  return { el, uc: w > 0.5 ? uc : null, w };
}

// ═══════════════════════════ Para ═══════════════════════════
// Atışlar: [kalkış, süre, yükseklik, yarım tur]. Para yüzü düz: atışın sonucu hiçbir karede okunmaz.
function paraAt(t, tm, el) {
  for (const [a, d, h, n] of tm.atis) {
    if (t >= a && t < a + d) {
      const u = (t - a) / d, y = el[1] - 30 - 4 * h * u * (1 - u);
      return { p: [el[0], y], ry: Math.abs(Math.cos(Math.PI * n * u)), havada: true };
    }
  }
  return { p: [el[0], el[1] - 30], ry: 0.32, havada: false };
}
function elKalk(t, tm) { let o = 0; for (const [a, d] of tm.atis) o += H.nabiz(t, a - 0.12, 0.3) + 0.6 * H.nabiz(t, a + d - 0.08, 0.26); return o; }
function paraCiz(K, c) {
  const r = 26, ry = Math.max(0.1, c.ry);
  K.ell(c.p[0], c.p[1] + 4 * ry, r, r * ry, ALTIN2, LW * 0.7);
  K.ell(c.p[0], c.p[1], r, r * ry, ALTIN, LW * 0.7);
  if (ry > 0.25) K.ell(c.p[0], c.p[1], r * 0.62, r * 0.62 * ry, null, LW * 0.45);
}

// ═══════════════════════════ Kâğıtlar (sırtı kameraya) ═══════════════════════════
// c: merkez, d: dönüş 0..1 (1: yüzü yana dönmüş, kameraya kenarını verir), yon: dönüş yönü (+1 sağa)
function kagit(K, [cx, cy], d = 0, yon = 1) {
  const w = 112 * lerp(1, 0.18, d), h = 80, x = cx + yon * 28 * d;
  K.rect(x - w / 2, cy - h / 2, w, h, d > 0.6 ? KAGIT2 : KAGIT, LW * 0.7, 6);
  if (d < 0.6) { const { ctx } = K; ctx.save(); ctx.globalAlpha = 0.5; K.rect(x - w / 2 + 10, cy - h / 2 + 10, w - 20, h - 20, null, 3, 4); ctx.restore(); }
}
function kalemSap(K, [x, y], egik = 0.25) {   // kâğıdın arkasında yazan kalemin üst ucu
  const a = [x, y], b = [x + 46 * Math.sin(egik), y - 46 * Math.cos(egik)];
  K.line(a[0], a[1], b[0], b[1], 16, INK); K.line(a[0], a[1], b[0], b[1], 8, '#2F6E9A');
}

// ═══════════════════════════ Sayaç ve soru panosu (206/214 düzeni) ═══════════════════════════
// Sayaç rakamsız (dilim + saniye nabzı): cevap bir yüzde olduğundan ekranda dolaşan rakam olmasın.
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
const onden = (key, o = {}) => H.kisi(key, { x: X[key], ...POZ.dur, expr: IF.notr, ...o, head: { tilt: 0, look: [0, 0.02], ...(o.head || {}) } });
const NPARA_UST = [690, 1110];   // c3: Necmi parayı yüz hizasına kaldırır (sol el)
const BAS = { [HK]: H.eklem(HK, onden(HK), 'head'), [DF]: H.eklem(DF, onden(DF), 'head'), [NC]: H.eklem(NC, onden(NC), 'head') };
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    h1: T('h1'), secH: T('h1:7'), h1s: T('h1>'),
    d1: T('d1'), sizin: T('d1:2'), sonra: T('d1:4'), farkli: T('d1:5'), secD: T('d1:9'), d1s: T('d1>'),
    c1: T('c1'), parayi: T('c1:1'), atarim: T('c1:3'), son: T('c1:8'), bakarim: T('c1:11'), kimin: T('c1:12'), kazanir: T('c1:17'), c1s: T('c1>'),
    c2: T('c2'), harf: [T('c2:1'), T('c2:2'), T('c2:3'), T('c2:4')], once: T('c2:6'), cz0: T('c2:7') - 0.05, sonra2: T('c2:10'), cz1: T('c2:11') - 0.12, c2s: T('c2>'),
    c3: T('c3'), parada: T('c3:1'), hile: T('c3:2'), c3s: T('c3>'),
    h2: T('h2'), para: T('h2:0'), adil: T('h2:2'), hicbir: T('h2:3'), h2s: T('h2>'),
    d2: T('d2'), kazanma: T('d2:4'), yuksek: T('d2:7'), bulurum: T('d2:10'), d2s: T('d2>'),
    q1: T('q1'), q1s: T('q1>'),
    q2: T('q2'), ben: T('q2:1'), secersem: T('q2:5'), defnenin: T('q2:6'), yuzde: T('q2:11'), q2s: T('q2>'),
  };
  tm.ikili = tm.d1 - 0.1; tm.nec = tm.c1 - 0.15; tm.gen2 = tm.kimin - 0.12; tm.tah = tm.c2 - 0.15;
  tm.gen3 = tm.h2 - 0.15; tm.def = tm.d2 - 0.15; tm.nec3 = tm.c3 - 0.15; tm.nec2 = tm.q1 - 0.15; tm.hik = tm.q2 - 0.12;
  // Para atışları [kalkış, süre, yükseklik, yarım tur] — hiçbirinin sonucu görünmez
  tm.atis = [
    [0.3, 0.78, 150, 6], [1.75, 0.78, 150, 6], [3.2, 0.7, 130, 5],
    [tm.parayi - 0.05, 0.7, 190, 6], [tm.parayi + 0.8, 0.7, 190, 6], [tm.parayi + 1.6, 0.7, 190, 6], [tm.son - 0.1, 0.7, 170, 5],
    [tm.hicbir - 0.1, 1.25, 420, 12],   // Hikmet Bey önce Necmi'ye döner ("Para tamamen adil"), atış "hiçbir atış…"ta
    [tm.q1s - 0.1, 0.72, 150, 6],
    [cd0 + 1.0, 0.8, 180, 6], [cd0 + 3.3, 0.8, 180, 6], [cd0 + 5.6, 0.8, 180, 6], [cd0 + 7.9, 0.8, 180, 6],
  ];
  const KAM = {
    genis: kam([548, BAS[HK][1]], [540, 860], 0.98),
    ikili: kam([215, BAS[HK][1]], [540, 880], 1.35),
    nec: kam([930, HARF_Y], [540, 1180], 1.45),
    nec3: kam([BAS[NC][0] + 120, BAS[NC][1] + 20], [540, 860], 1.7),
    tahta: kam([985, 1250], [540, 1110], 1.6),
    def: kam([280, BAS[DF][1]], [540, 940], 1.42),
    hik: kam([230, BAS[HK][1]], [540, 880], 1.45),
    sayac: kam([556, BAS[HK][1]], [540, 1120], 0.97),
  };
  tm.KAM = KAM;
  const film = H.sahneler([
    { id: 'genis', t0: 0, cam: [[0, ...KAM.genis]], itme: [1.035, 540, 820] },
    { id: 'ikili', t0: tm.ikili, cam: [[0, ...KAM.ikili]], itme: [1.035, 560, 860] },
    { id: 'nec', t0: tm.nec, cam: [[0, ...KAM.nec]], itme: [1.035, 400, 860] },
    { id: 'genis2', t0: tm.gen2, cam: [[0, ...KAM.genis]], itme: [1.03, 540, 820] },
    { id: 'tahta', t0: tm.tah, cam: [[0, ...KAM.tahta]], itme: [1.03, 540, 1000] },
    { id: 'def', t0: tm.def, cam: [[0, ...KAM.def]], itme: [1.035, 720, 880] },
    { id: 'nec3', t0: tm.nec3, kisa: true, cam: [[0, ...KAM.nec3]], itme: [1.03, 420, 820] },
    { id: 'genis3', t0: tm.gen3, cam: [[0, ...KAM.genis]], itme: [1.035, 540, 820] },
    { id: 'nec2', t0: tm.nec2, kisa: true, cam: [[0, ...KAM.nec]], itme: [1.03, 400, 860] },
    { id: 'hik', t0: tm.hik, cam: [[0, ...KAM.hik]], itme: [1.035, 460, 820] },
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
    if (sc.id === 'sayac') itme(cam, clamp01((t - tm.cd0) / 10), 1.035, 540, 1200);
    if (sc.id === 'buldum') itme(cam, clamp01((t - tm.buldum) / 6), 1.06, 720, 880);
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    if (id === 'sayac') sorular(K, t, tm, ep.sorular || [], B.top + 106);
    if (t < tm.end && !(t >= tm.cd0 - 0.05 && t < tm.buldum - 0.05))
      H.altyazi(K, S.tl, t, B.cam, B.heads, { y: /^genis/.test(id) ? 1306 : 1292, split: { d2: 4 } });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

const bakF = (h, q, kx = 380, ky = 420) => [Math.max(-0.8, Math.min(0.8, (q[0] - h[0]) / kx)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / ky))];
const KAMERA = [0, 0.02];
function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tl;
  oda(K, t);

  const hp = onden(HK, { expr: IF.rahat }), hO = { heads };
  const dp = onden(DF, { expr: IF.tebessum }), dO = { heads };
  const np = onden(NC, { expr: IF.merak }), nO = { heads };
  const hSh = H.shoulder(HK, hp, 'R'), dSh = H.shoulder(DF, dp, 'R');

  // ——— Hikmet'in kâğıdı: sağ elde göğüs önünde; h1'de arkasından yazar, d1'de Defne'ye çevirir ———
  const hKag = [hSh[0] + 40, hSh[1] + 128];
  const hDon = pIn(t, tm.sizin - 0.15, tm.farkli - 0.05, 0.3, 0.3);
  const hYaz = pIn(t, 0.3, tm.secH + 0.35, 0.25, 0.3);
  // ——— Defne'nin kâğıdı: sol elde; d1'in sonunda arkasından yazar ———
  const dKag = [dSh[0] - 30, dSh[1] + 100];
  const dYaz = pIn(t, tm.farkli + 0.1, tm.d1s + 0.25, 0.25, 0.3);

  // ——— Necmi: sol elde para, sağ elde kalem ———
  const nParaEl = [664, 1252];
  const kl = kalemAt(t, tm);

  // varsayılan bakışlar: dinleyen konuşana bakar
  const bas = { [HK]: BAS[HK], [DF]: BAS[DF], [NC]: BAS[NC] };
  const konusan = (() => { for (const l of tl.lines) if (t >= l.t0 - 0.1 && t < l.t1 + 0.25) return l.who; return null; })();
  const bak = (k, hedef) => bakF(bas[k], hedef, 380, 420);
  const paraDurum = paraAt(t, tm, [nParaEl[0], nParaEl[1] - 34 * clamp01(elKalk(t, tm))]);
  for (const [k, p] of [[HK, hp], [DF, dp], [NC, np]]) {
    if (konusan && konusan !== k) p.head.look = bak(k, bas[konusan]);
    else p.head.look = KAMERA;
  }

  // ——— sahneye göre eylem ———
  if (id === 'genis') {
    // Hikmet Bey kâğıdının arkasından üç atışlık dizisini yazar; Defne onu izler; Necmi parayı atıp tutar
    hp.expr = IF.rahat; hp.head.look = t < 2.9 ? bak(HK, [hKag[0], hKag[1] - 20]) : KAMERA;
    dp.expr = IF.merak; dp.head.look = bak(DF, [hKag[0] + 10, hKag[1]]);
    np.expr = IF.rahat; np.head.look = paraDurum.havada ? bak(NC, paraDurum.p) : bak(NC, BAS[HK]);
  }
  if (id === 'ikili') {
    // "Ben de sizinkini gördükten sonra": Hikmet Bey kâğıdını Defne'ye çevirir, Defne bakar; "farklı bir üçlü": Defne kendi kâğıdına yazar
    hp.expr = IF.rahat; hp.head.look = hDon > 0.3 ? bak(HK, BAS[DF]) : bak(HK, BAS[DF]);
    dp.expr = hDon > 0.3 ? IF.dusun : IF.tebessum;
    dp.head.look = H.iz([[0, bak(DF, BAS[HK])], [tm.sizin - 0.05, bak(DF, [hKag[0] + 20, hKag[1]]), 0.25], [tm.farkli, bak(DF, [dKag[0], dKag[1] - 20]), 0.25], [tm.secD + 0.1, bak(DF, BAS[HK]), 0.25]], t);
    dp.head.tilt = -6 * hDon;
  }
  if (id === 'nec') {
    // "Ben parayı durmadan atarım ve her atıştan sonra son üç atışa bakarım."
    np.expr = IF.rahat;
    np.head.look = paraDurum.havada ? bak(NC, paraDurum.p) : (t > tm.son - 0.2 ? bak(NC, [HARF_X[2], HARF_Y - 40]) : KAMERA);
  }
  if (id === 'genis2') {
    // "Kimin dizisi önce çıkarsa o kazanır.": Necmi sağ eliyle önce Hikmet Bey'i, sonra Defne'yi gösterir; ikisi kâğıtlarını göğsüne bastırır
    np.expr = IF.rahat;
    np.head.look = H.iz([[0, bak(NC, BAS[HK])], [tm.kazanir - 0.6, bak(NC, BAS[DF]), 0.3]], t);
    hp.expr = IF.sinsi; dp.expr = IF.sinsi;
    hp.head.look = bak(HK, BAS[NC]); dp.head.look = bak(DF, BAS[NC]);
  }
  if (id === 'tahta') {
    np.expr = IF.rahat;
    np.head.look = kl.uc ? bak(NC, kl.uc) : KAMERA;
  }
  if (id === 'genis3') {
    // "Para tamamen adil; hiçbir atış öncekilerden etkilenmez." (Necmi'nin şüphesine yanıt): Necmi parayı yükseğe atar, herkes paraya bakar
    hp.expr = IF.rahat; dp.expr = IF.merak; np.expr = IF.merak;
    if (!paraDurum.havada && t < tm.hicbir) { hp.head.look = bak(HK, BAS[NC]); dp.head.look = bak(DF, BAS[HK]); np.head.look = bak(NC, BAS[HK]); }
    else if (paraDurum.havada) { hp.head.look = bak(HK, paraDurum.p); dp.head.look = bak(DF, paraDurum.p); np.head.look = bak(NC, paraDurum.p); }
    else if (t > tm.h2 + 1.6) { dp.head.look = bak(DF, BAS[HK]); np.head.look = bak(NC, BAS[HK]); hp.head.look = KAMERA; }
    H.onayla(hp, t, tm.adil + 0.05, 1, 0.42);
  }
  if (id === 'def') {
    // "Hangi diziyi seçerseniz seçin, kazanma ihtimali sizinkinden yüksek bir dizi bulurum."
    dp.expr = IF.emin; hp.expr = mixE(IF.rahat, IF.merak, W(t, tm.kazanma, 0.3));
    dp.head.look = H.iz([[0, bak(DF, BAS[HK])], [tm.bulurum - 0.2, KAMERA, 0.3]], t);
    H.onayla(dp, t, tm.bulurum + 0.05, 1, 0.42);
  }
  if (id === 'nec3') {   // "Bu parada hile var!": seyircinin şüphesi; Necmi parayı gözüne yaklaştırıp evirir çevirir (sonuç/yüz okunmaz: para yüzü düz)
    np.expr = mixE(IF.merak, IF.dusun2, W(t, tm.c3 + 0.1, 0.3));
    np.head.look = bak(NC, [NPARA_UST[0], NPARA_UST[1] - 30]);
    np.head.tilt = -5 * W(t, tm.c3, 0.3);
  }
  if (id === 'nec2') {   // "Defne bunu nasıl başaracak?"
    np.expr = IF.hayret; np.head.look = t < tm.q1 + 0.9 ? bak(NC, BAS[DF]) : KAMERA;
    H.omuzSilk(np, t, tm.q1 + 0.15, 0.6);
  }
  if (id === 'hik') {   // "Peki ben yazı-yazı-yazı seçersem, Defne'nin kazanma ihtimali en fazla yüzde kaça çıkar?"
    hp.expr = IF.dusun2; dp.expr = IF.emin;
    hp.head.look = H.iz([[0, KAMERA], [tm.defnenin - 0.1, bak(HK, BAS[DF]), 0.3], [tm.yuzde, KAMERA, 0.3]], t);
    dp.head.look = bak(DF, BAS[HK]);
  }
  if (id === 'sayac') {
    const u = t - tm.cd0, c0 = tm.cd0;
    hp.expr = u < 5 ? IF.dusun2 : IF.dusun;
    hp.head.look = H.iz([[c0, bak(HK, [HARF_X[1], HARF_Y - 40])], [c0 + 3.0, bak(HK, BAS[DF]), 0.3], [c0 + 6.0, [0.1, 0.3], 0.3], [c0 + 8.2, bak(HK, [HARF_X[1], HARF_Y - 40]), 0.3]], t);
    dp.expr = IF.sinsi;
    dp.head.look = H.iz([[c0, bak(DF, BAS[HK])], [c0 + 2.2, bak(DF, [HARF_X[2], HARF_Y - 40]), 0.3], [c0 + 5.0, KAMERA, 0.3], [c0 + 7.4, bak(DF, BAS[NC]), 0.3]], t);
    dp.head.tilt = 4 * Math.sin(TAU * u / 5);
    np.expr = u < 4.4 ? IF.merak : IF.dusun;
    np.head.look = paraDurum.havada ? bak(NC, paraDurum.p) : bak(NC, BAS[DF]);
  }
  if (id === 'buldum') { dp.expr = IF.gulus; dp.head.look = KAMERA; dp.y -= H.buldumHop(t, tm.buldum, 46); }

  // ——— el hedefleri ———
  // Hikmet: sağ el kâğıdın sağ alt köşesinde; sol el yazarken kâğıdın arkasında, yoksa göğüs önünde kâğıdın altında
  const hKagSon = [hKag[0] + 40 * hDon, hKag[1] - 12 * hDon];
  hO.R = [[hKagSon[0] + 48 - 40 * hDon, hKagSon[1] + 26], 1, 'A'];
  const hYazP = [hKag[0] - 22 + 26 * Math.sin(TAU * t / 0.55), hKag[1] - 6 + 6 * Math.sin(TAU * t / 0.31)];
  if (id === 'hik') {   // q2: sol el göğsüne gider ("Ben"), sonra avuç açılır
    const a = pIn(t, tm.ben + 0.02, tm.defnenin - 0.05, 0.25, 0.28), b = pIn(t, tm.yuzde - 0.1, tm.q2s + 0.3, 0.3, 0.3);
    hO.L = [kar(H.elYeri(HK, hp, 'L', 'asagi'), [X[HK] - 10, BAS[HK][1] + 210], a), a, 'B'];
    if (b > 0.01) hO.L = [kar(H.elYeri(HK, hp, 'L', 'asagi'), [X[HK] - 150, BAS[HK][1] + 300], b), b, 'B'];
  } else if (id === 'sayac') {
    const g = W(t, tm.cd0 + 0.4, 0.4);
    hO.L = [kar(H.elYeri(HK, hp, 'L', 'asagi'), [BAS[HK][0] - 10, BAS[HK][1] + 150], g), g, 'A'];
  } else if (hYaz > 0.01) hO.L = [kar(H.elYeri(HK, hp, 'L', 'asagi'), hYazP, hYaz), hYaz, 'A'];

  // Defne: sol el kâğıdı tutar; sağ el yazarken kâğıdın arkasında
  dO.R = [[dKag[0] + 44, dKag[1] + 24], 1, 'B'];
  const dYazP = [dKag[0] - 14 + 24 * Math.sin(TAU * t / 0.5), dKag[1] - 4 + 6 * Math.sin(TAU * t / 0.29)];
  if (dYaz > 0.01) dO.L = [kar(H.elYeri(DF, dp, 'L', 'asagi'), dYazP, dYaz), dYaz, 'A'];
  if (id === 'def') {   // iddia: sağ el açık avuçla Hikmet Bey'e doğru
    const g = pIn(t, tm.d2 + 0.1, tm.d2s + 0.2, 0.3, 0.3);
    if (g > 0.01) dO.L = [kar(H.elYeri(DF, dp, 'L', 'asagi'), [X[DF] - 120, BAS[DF][1] + 245], g), g, 'B'];
  }
  

  // Necmi: sol el para; sağ el kalem ya da gösterme
  nO.L = [[nParaEl[0], nParaEl[1] - 34 * clamp01(elKalk(t, tm))], 1, 'B'];
  nO.R = [kl.el, 1, 'A'];
  if (id === 'genis2') {
    const a = pIn(t, tm.kimin + 0.05, tm.c1s + 0.2, 0.3, 0.3), hedef = kar([X[HK] + 330, 1150], [X[DF] + 250, 1130], W(t, tm.kazanir - 0.6, 0.3));
    if (a > 0.01) nO.R = [kar(kl.el, hedef, a), 1, 'B'];
  }
  if (id === 'nec2') nO.R = [[856, 1262], 1, 'A'];
  if (id === 'nec3') { const g = pIn(t, tm.c3 - 0.2, tm.c3s + 0.15, 0.3, 0.3); nO.L = [kar(nO.L[0], NPARA_UST, g), 1, 'B']; }

  // ——— çizim: tahta (Necmi'nin yanında, arkada) → karakterler → nesneler → tutan eller → masa (önde) ———
  tahta(K, t, S);
  {
    const n = oyna(K, t, tl, NC, np, nO);
    const pd = paraAt(t, tm, n.handL);
    if (id === 'nec3') pd.ry = 0.32 + 0.6 * W(t, tm.parada, 0.25) * Math.abs(Math.sin(Math.PI * clamp01((t - tm.parada) / 0.9)));
    paraCiz(K, pd);
    const hr = n.handR;
    if (kl.uc && id !== 'genis2') { K.line(hr[0], hr[1] - 10, kl.uc[0], kl.uc[1], 14, INK); K.line(hr[0], hr[1] - 10, kl.uc[0], kl.uc[1] - 6, 7, '#2F3338'); }
    else { K.line(hr[0] - 6, hr[1] - 30, hr[0] + 4, hr[1] + 28, 14, INK); K.line(hr[0] - 6, hr[1] - 30, hr[0] + 4, hr[1] + 28, 7, '#2F3338'); }
    n.tut('R');
  }
  {
    const d = oyna(K, t, tl, DF, dp, dO);
    if (dYaz > 0.3) kalemSap(K, [dYazP[0] + 4, dKag[1] - 40], -0.3);
    kagit(K, dKag, 0, 1);
    d.tut('R');
    if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem(DF, dp, 'head'), { son: tm.proof, k: dp.s / 245 });
  }
  {
    const h = oyna(K, t, tl, HK, hp, hO);
    if (hYaz > 0.3) kalemSap(K, [hYazP[0] + 4, hKag[1] - 40], 0.25);
    kagit(K, hKagSon, hDon, 1);
    h.tut('R');
  }
  masa(K, t);
}
