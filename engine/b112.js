// Bölüm 112 · SADE Mİ SÜTLÜ MÜ (v4 "hikâye" dili, mantık bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_112_v5.md).
// Kitaptaki "Sade ya da Sütlü"nün düzeneğinden uyarlama (metin, ad, çizim alınmadı).
// Logline: Kahve molası. Necmi, Hikmet Bey ve Defne her molada ya sade ya sütlü içer; çaycı İsmet karıştırmaktan bıkmıştır.
// Üçü ona birer kural söyler; İsmet: "Bu üçünden biri her molada hep aynı kahveyi içiyor." Hangisi, hangi kahveyi?
// Kurallar söylendikçe alttaki panoya konuşanın adıyla yazılır ve sayaç boyunca okunur. Fincanlar hep yandan görünür:
// içleri (kahvenin rengi) hiçbir karede görünmez; üç fincan birbirinin aynısı.
// İsmet 104/108/109'daki kartın birebir kopyasıdır (cast.js'e dokunulmaz); tezgâhın arkasında durur, elinde cezve ve süt potu.
// Cevap (arşiv, kesilir): Necmi, hep sütlü. Necmi sayaçta tek başına plan almaz. Her kare t'nin saf fonksiyonudur; Math.random yok.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ İsmet (kadroya eklenmez; 104/108/109 ile aynı kart) ═══════════════════════════
const IS = 'b112_ismet';
if (!H.CARDS[IS]) {
  const g = H.CARDS.genc;
  H.CARDS[IS] = {
    ...g, key: IS, name: 'İsmet', role: 'çaycı (yan karakter)', seed: 1081,
    head: { w: 0.98, h: 1.0, ear: 0.13 }, neck: 0.06,
    torso: { ...g.torso, len: 0.88, shoulder: 0.64, hip: 0.62, depth: 0.46, belly: 0.1, color: '#F4F1EA', shade: '#D8D2C4' },
    arm: { ...g.arm, upper: 0.42, lower: 0.4, w: 0.17, color: '#F4F1EA', shade: '#D8D2C4' },
    leg: { ...g.leg, upper: 0.44, lower: 0.42, color: '#2E2F33', shade: '#222326' },
    shoe: { ...g.shoe, color: '#2A1E17' },
    skin: '#E2AC80', skinShade: '#C99268', hair: '#2A1F1A',
    eyes: { gap: 0.34, w: 0.21, h: 0.26, y: 0.04 },
    features: ['jacket', 'hairSlick', 'mustacheThick'],   // (4 Ara) b104_ismet'e eşlendi: beyaz ceket, papyon, bıyık
  };
}

// ═══════════════════════════ Ölçüler (dünya) ═══════════════════════════
const ODA = 'b112_ocak';
const X = { necmi: 360, hikmet: 590, defne: 830, ismet: 1135 };
// Derinlik: kısa Necmi bir adım geride, uzun Hikmet bir adım önde; İsmet tezgâhın arkasında (bacakları görünmez)
const YY = { necmi: 1445, hikmet: 1556, defne: 1500, ismet: 1480 };
const KEY = { necmi: 'necmi', hikmet: 'hikmet', defne: 'defne', ismet: IS };
const SC = { [IS]: 222 };
const TEZ = { x0: 975, x1: 1330, ust: 1262 };
const KAY = {   // pano planlarında kadraj kenarında yarım yüz kalmasın
  pn: { defne: 700, ismet: 700 }, ph: { necmi: -700, ismet: 700 }, pd: { necmi: -700, hikmet: -700 }, pi: { necmi: -700, hikmet: -700 },
  hik: { defne: 700, ismet: 700 }, buldum: { necmi: -700, ismet: 300 },
};

const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  ciddi: { brow: 0.02, browTilt: 0.12, eye: 1.0, pupil: 1, curve: 0.04, open: 0, w: 0.9 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  emin: { brow: -0.02, browTilt: 0.18, eye: 0.95, pupil: 1, curve: 0.24, open: 0, w: 0.9 },
  sakin: { brow: 0.03, browTilt: -0.04, eye: 1.0, pupil: 1, curve: 0.16, open: 0, w: 0.9 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  bikkin: { brow: 0.04, browTilt: -0.26, eye: 0.85, pupil: 1, curve: -0.1, open: 0, w: 0.85 },
  sevimli: { brow: 0.06, browTilt: -0.12, eye: 1.1, pupil: 0.9, curve: 0.34, open: 0, w: 0.9 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
};

// ═══════════════════════════ Kural panosu (ekran; 110/111 ile aynı düzen) ═══════════════════════════
const PANO = { x0: 62, x1: 1018, tx0: 98, tx1: 916, boy: 44, lh: 49, rp: 4, gap: 5, pad: 10, alt: 1418, hapPad: 12 };
function panoDuzen(ctx, rows) {
  const Wd = PANO.tx1 - PANO.tx0;
  ctx.font = `700 ${PANO.boy}px Rubik`; const sp = ctx.measureText(' ').width;
  const out = rows.map(r => {
    ctx.font = `900 ${PANO.boy - 4}px Rubik`; const hw = ctx.measureText(r.ad).width + 2 * PANO.hapPad;
    const tok = [{ s: r.ad, hap: true, w: hw }, ...r.metin.split(' ').map((s, i) => { ctx.font = `700 ${PANO.boy}px Rubik`; return { s, w: ctx.measureText(s).width, kir: (r.kir || []).includes(i) }; })];
    const lines = []; let cur = [], x = 0;
    for (const k of tok) {
      if (cur.length && (k.kir || x + sp + k.w > Wd)) { lines.push(cur); cur = []; x = 0; }
      const px = cur.length ? x + sp : 0; cur.push({ ...k, x: px }); x = px + k.w;
    }
    lines.push(cur);
    return { ...r, lines, h: lines.length * PANO.lh + 2 * PANO.rp + (r.sayac ? 18 : 0) };
  });
  const top = PANO.alt - (2 * PANO.pad + out.reduce((a, r) => a + r.h, 0) + PANO.gap * (out.length - 1));
  let y = top + PANO.pad; for (const r of out) { r.y = y; y += r.h + PANO.gap; }
  const kr = out.find(r => r.sayac), ln = kr.lines[kr.lines.length - 1], son = ln[ln.length - 1];
  const sayacYer = [PANO.tx0 + son.x + son.w, kr.y + PANO.rp + (kr.lines.length - 1) * PANO.lh + PANO.lh * 0.76 - 2];
  return { rows: out, top, sayacYer };
}
function panoCiz(K, t, P) {
  const { ctx } = K;
  K.rect(PANO.x0 + 8, P.top + 10, PANO.x1 - PANO.x0, PANO.alt - P.top, INK, 0, 22);
  K.rect(PANO.x0, P.top, PANO.x1 - PANO.x0, PANO.alt - P.top, '#FBF6EA', LW, 22);
  for (const r of P.rows) {
    const a = r.kural && !r.kuralSonra ? 1 : ease.enter(seg(t, r.t0 - 0.16, 0.14));
    const base = i => r.y + PANO.rp + i * PANO.lh + PANO.lh * 0.76;
    if (a < 1) for (let i = 0; i < r.lines.length; i++) K.line(PANO.tx0, base(i) + 8, PANO.tx1, base(i) + 8, 3, '#E3D8C4');
    if (a <= 0) continue;
    ctx.save(); ctx.globalAlpha = a;
    const akt = r.kural ? 0 : clamp01(Math.min(seg(t, r.t0 - 0.16, 0.14), 1 - seg(t, r.t1 + 0.3, 0.3)));
    const zemin = r.kural ? '#F6D8CC' : H.mixHex('#FBF6EA', '#F5DF9C', akt);
    if (r.kural || akt > 0.01) K.rect(PANO.x0 + 12, r.y, PANO.x1 - PANO.x0 - 24, r.h, zemin, 0, 14);
    r.lines.forEach((ln, i) => {
      for (const k of ln) {
        if (k.hap) { K.rect(PANO.tx0 + k.x, base(i) - 37, k.w, 46, r.dolgu, LW * 0.7, 12); K.text(r.ad, PANO.tx0 + k.x + k.w / 2, base(i) - 1, PANO.boy - 4, r.yazi, 900); }
        else K.text(k.s, PANO.tx0 + k.x, base(i), PANO.boy, INK, 700, 'left');
      }
    });
    ctx.restore();
  }
}
function sayac(K, t, t1, [x0, y], { dur = 10 } = {}) {
  const t0 = t1 - dur;
  if (t < t0 - 0.05 || t >= t1) return;
  const { ctx } = K, inU = H.spring(t - (t0 - 0.05), H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, t1 - 0.3, 0.3));
  const left = Math.max(0, t1 - t), n = Math.min(dur, Math.ceil(left - 1e-6)), since = 1 - (left % 1 || 1);
  const pulse = 1 + 0.16 * (1 - ease.enter(clamp01(since / 0.35)));
  ctx.font = '900 44px Rubik'; const bw = ctx.measureText('SEN DE DÜŞÜN!').width + 44;
  const hot = n <= 3, r = 38, px = 916 - bw / 2, x = Math.min(x0 + 52 + r, px - bw / 2 - r - 8);
  ctx.save(); ctx.translate(x, y); ctx.scale(inU * out, inU * out);
  K.circ(6, 8, r, INK, 0); K.circ(0, 0, r, PAL.paper, LW);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r - 9, -Math.PI / 2, -Math.PI / 2 + TAU * (left / dur)); ctx.closePath();
  ctx.fillStyle = hot ? PAL.coral : PAL.mustard; ctx.fill();
  K.circ(0, 0, r * 0.72, PAL.paper, LW * 0.8);
  ctx.save(); ctx.scale(pulse, pulse); K.text(String(Math.max(n, 0)), 0, 16, 44, hot ? PAL.red : INK, 900); ctx.restore();
  ctx.restore();
  ctx.save(); ctx.translate(px, y); ctx.scale(inU * out, inU * out);
  K.rect(-bw / 2 + 5, -29 + 7, bw, 58, INK, 0, 29); K.rect(-bw / 2, -29, bw, 58, PAL.mustard, LW, 29);
  K.text('SEN DE DÜŞÜN!', 0, 16, 44, INK, 900);
  ctx.restore();
}

// ═══════════════════════════ Nesneler (fincanlar hep yandan: içleri görünmez) ═══════════════════════════
function fincan(K, [x, y], k = 1) {   // y: tabağın altı. Ağız düz çizgi (iç görünmez); üç fincan aynı
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  K.rect(-46, -10, 92, 10, '#F4F1EA', LW * 0.6, 5);                                   // tabak (yandan)
  ctx.beginPath(); ctx.moveTo(-30, -62); ctx.lineTo(30, -62); ctx.quadraticCurveTo(28, -14, 14, -10); ctx.lineTo(-14, -10); ctx.quadraticCurveTo(-28, -14, -30, -62); ctx.closePath();
  K.fs('#FBF8F0', LW * 0.7);
  K.line(-24, -46, 24, -46, 5, '#2F7F7A');                                               // fincan şeridi
  ctx.beginPath(); ctx.arc(34, -42, 12, -Math.PI / 2, Math.PI / 2); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
function cezve(K, el, aci = 0) {   // el: sapın tutulduğu yer; gövde sapın ucunda
  const { ctx } = K; ctx.save(); ctx.translate(el[0], el[1]); ctx.rotate(aci);
  K.line(0, 0, -70, 6, 12, INK); K.line(0, 0, -70, 6, 6, '#5E3B22');
  ctx.beginPath(); ctx.moveTo(-70, -30); ctx.lineTo(-130, -30); ctx.lineTo(-136, 30); ctx.quadraticCurveTo(-100, 42, -64, 30); ctx.closePath(); K.fs('#C98E52', LW * 0.7);
  K.line(-132, -30, -146, -38, 6, INK);
  ctx.restore();
}
function sutPotu(K, el) {   // süt potu (kulpundan tutulur), beyaz emaye
  const { ctx } = K; ctx.save(); ctx.translate(el[0], el[1]);
  ctx.beginPath(); ctx.moveTo(14, -50); ctx.lineTo(80, -50); ctx.lineTo(86, 40); ctx.quadraticCurveTo(48, 52, 10, 40); ctx.closePath(); K.fs('#F4F1EA', LW * 0.7);
  K.line(10, -50, 0, -60, 5, INK); K.line(18, -20, 80, -20, 5, '#3E6A80');
  ctx.beginPath(); ctx.arc(10, -6, 18, Math.PI / 2, Math.PI * 1.5); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}

// ═══════════════════════════ Mekân: çay ocağı (kahve köşesi) ═══════════════════════════
const ISIK = { ...M.ISIK.gunduz, duvar: '#2F6563', bant: '#26514F' };
function tezgah(K, t) {
  const { x0, x1, ust } = TEZ;
  K.rect(x0 - 14, ust - 18, x1 - x0 + 28, 26, '#C79A68', LW, 6);
  K.rect(x0, ust + 8, x1 - x0, 1500 - ust, '#8A5A33', LW, 0);
  K.rect(x0 + 26, ust + 40, 140, 150, '#9C6A3E', LW * 0.6, 6); K.rect(x1 - 166, ust + 40, 140, 150, '#9C6A3E', LW * 0.6, 6);
  // ocak ve üstünde cezve (döngü: buhar)
  K.rect(x1 - 130, ust - 34, 110, 18, '#3A3F45', LW * 0.6, 4);
  H.buhar(K, x1 - 75, ust - 70, t, { k: 0.7, n: 2, periyot: 2.0, renk: '#FFFFFF' });
}
M.mekanEkle(ODA, {
  gen: [-700, 2200], dongu: ['pencerede martı', 'duvar saati', 'ocaktan buhar'],
  arka(K, t) {
    M.oda(K, { x0: -800, x1: 2400, isik: ISIK, duvar: 'fayans', zemin: 'karo' });
    M.pencere(K, -120, 650, 330, 430, { isik: ISIK, t, manzara: 'istanbul', marti: true });
    M.duvarSaati(K, 600, 700, 48, 15.5 + t / 3600, t);
    // raf: kavanozlar (etiketsiz), fincan dizisi (yandan)
    K.rect(960, 820, 420, 20, '#9C6A3E', LW, 4);
    for (let i = 0; i < 4; i++) K.rect(985 + i * 95, 735, 66, 85, ['#E7C46A', '#B5482A', '#9FC9C2', '#E9DCC0'][i], LW * 0.6, 10);
    K.rect(960, 1010, 420, 20, '#9C6A3E', LW, 4);
    for (let i = 0; i < 4; i++) fincan(K, [1010 + i * 100, 1010], 0.7);
  },
});

// ═══════════════════════════ Kamera ═══════════════════════════
const KART_ALT = 528;
const kisiP = (k, kay = {}, o = {}) => H.kisi(KEY[k], { x: X[k] + (kay[k] || 0), y: YY[k], ...(SC[KEY[k]] ? { s: SC[KEY[k]] } : {}), ...POZ.dur, ...o });
function yuzKam(ks, panoUst, zmax, dx = 0, kay = {}) {
  let top = 1e9, chin = -1e9, x0 = 1e9, x1 = -1e9;
  for (const k of ks) {
    const p = kisiP(k, kay), h = H.eklem(KEY[k], p, 'head');
    top = Math.min(top, h[1] - 0.66 * p.s); chin = Math.max(chin, h[1] + 0.56 * p.s); x0 = Math.min(x0, h[0]); x1 = Math.max(x1, h[0]);
  }
  const z = Math.max(0.94, Math.min(zmax, (panoUst - 24 - KART_ALT) / (chin - top)));
  return [+z.toFixed(3), (x0 + x1) / 2 + dx, Math.round(top + (960 - KART_ALT) / z)];
}

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05, cevap: T('d3>') + 0.15,
    i1: T('i1'), sade: T('i1:5'), sutlu: T('i1:7'), bikti: T('i1:8'), i1s: T('i1>'),
    h1: T('h1'), h1s: T('h1>'),
    n1: T('n1'), n1s: T('n1>'), h2: T('h2'), h2s: T('h2>'), d1: T('d1'), d1s: T('d1>'), i2: T('i2'), ama: T('i2:9'), i2s: T('i2>'),
  };
  tm.kalk = 0.3;                                       // İsmet kare 0'da cezve ve potu kaldırmaya başlar
  tm.hikKes = tm.h1 - 0.12;
  tm.nKes = tm.n1 - 0.3; tm.hKes = tm.h2 - 0.3; tm.dKes = tm.d1 - 0.3; tm.iKes = tm.i2 - 0.3; tm.sayac = cd0;
  const rows = [
    { id: 'n1', ad: 'Necmi', dolgu: '#7E8460', yazi: '#FBF6EA', metin: "Ben sade içersem, Hikmet Bey'le Defne ikisi de aynı kahveyi içer." },
    { id: 'h2', ad: 'Hikmet', dolgu: '#D19A2E', yazi: INK, metin: 'Ben sütlü içersem, Defne ile Necmi ikisi de aynı kahveyi içer.' },
    { id: 'd1', ad: 'Defne', dolgu: '#D9603F', yazi: INK, metin: "Ben sade içersem, Necmi ile Hikmet Bey'den biri sade, öbürü sütlü içer." },
    { id: 'i2', ad: 'İsmet', dolgu: '#8E3B2E', yazi: '#FBF6EA', metin: 'Bu üçünden biri her molada hep aynı kahveyi içiyor.', kural: true, kuralSonra: true, kir: [5, 8], sayac: true },
  ].map(r => { const l = tl.lines.find(x => x.id === r.id); return { ...r, t0: l.t0, t1: l.t1 }; });
  const P = panoDuzen(document.createElement('canvas').getContext('2d'), rows);
  const KAMp = {
    pn: yuzKam(['necmi', 'hikmet'], P.top, 1.4, 0, KAY.pn),
    ph: yuzKam(['hikmet', 'defne'], P.top, 1.4, 0, KAY.ph),
    pd: yuzKam(['defne', 'ismet'], P.top, 1.4, 0, KAY.pd),
    pi: yuzKam(['defne', 'ismet'], P.top, 1.4, 40, KAY.pi),
    sayac: yuzKam(['necmi', 'hikmet', 'defne', 'ismet'], P.top, 1.3),
  };
  const ile = (k, f = 1.02) => [k[0] * f, k[1], k[2]];
  const film = H.sahneler([
    { id: 'ocak', t0: 0, cam: [[0, 1.02, 772, 1080], [tm.hikKes - 0.1, 1.06, 772, 1075]] },
    { id: 'hik', t0: tm.hikKes, cam: [[0, 1.36, 480, 1070], [tm.nKes - 0.1, 1.4, 484, 1066]] },
    { id: 'pn', t0: tm.nKes, pano: true, cam: [[0, ...KAMp.pn], [tm.hKes - 0.1, ...ile(KAMp.pn)]] },
    { id: 'ph', t0: tm.hKes, pano: true, cam: [[0, ...KAMp.ph], [tm.dKes - 0.1, ...ile(KAMp.ph)]] },
    { id: 'pd', t0: tm.dKes, pano: true, cam: [[0, ...KAMp.pd], [tm.iKes - 0.1, ...ile(KAMp.pd)]] },
    { id: 'pi', t0: tm.iKes, pano: true, cam: [[0, ...ile(KAMp.pi, 1.04)], [tm.sayac - 0.1, ...ile(KAMp.pi, 1.06)]] },
    { id: 'sayac', t0: tm.sayac, pano: true, cam: [[0, ...KAMp.sayac]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, 1.5, X.defne - 30, 1090]] },
    { id: 'cevap', t0: tm.cevap, cam: [[0, 1.02, 772, 1080], [tm.end - 0.2, 1.05, 772, 1076]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef|sert kesme sayısı/.test(w)) console.error('sahne uyarısı: ' + w);
  const kim = l => (l.id === 'i1' || l.id === 'i2') ? { ...l, who: IS } : l;
  const PANOID = rows.map(r => r.id);
  const kis = { i1: tm.hikKes, h1: tm.nKes };
  const tlS = { ...tl, lines: tl.lines.filter(l => !PANOID.includes(l.id)).map(kim).map(l => kis[l.id] ? { ...l, t1: Math.min(l.t1, kis[l.id] + 2) } : l) };
  return { tm, film, tlS, tlA: { ...tl, lines: [] }, tlD: { ...tl, lines: tl.lines.map(kim) }, P, KAMp };
}

// ═══════════════════════════ draw ═══════════════════════════
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.008,
  kamera(cam, t, B) {
    const { tm } = S;
    if (B.sc.id === 'sayac') {
      const k = S.KAMp.sayac, u = clamp01((t - tm.sayac) / (tm.buldum - tm.sayac));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(k[0]), Math.log(k[0] * 1.05), u)), cx: k[1], cy: lerp(k[2], k[2] - 12, u) });
    }
    // (4 Ara, hareket kapısı) pano planlarında yüz şeridi panonun üstünde dar kalır: bekleyiş boyunca doğrusal itme
    if (B.sc.pano && ITME[B.sc.id]) { const [z, dx, o] = ITME[B.sc.id]; itme(cam, clamp01(B.sc.lt / (B.sc.t1 - B.sc.t0)), z, dx, o); }
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, P = S.P;
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (YA0 - 185 - 960) / B.cam.zoom]; }
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    if (B.sc.pano) { panoCiz(K, t, P); sayac(K, t, tm.cd, P.sayacYer, { dur: ep.cdSure || 10 }); }
    if (t < tm.end) H.altyazi(K, S.tlS, t, B.cam, kb, { y: YA0, split: { i1: 5, h1: 2, d3: 1, d4: 3 } });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});
const YA0 = 1240;
// (4 Ara) Bekleyişte doğrusal itme: plan boyunca zoom ×(1 + z (u − o)); başların üst hizası (ekran y = ay) sabit kalır,
// yüzler panoya doğru büyür, kartın altına girmez. dx: plan boyunca dünya px yana kayma. o = 0: plan asıl kadrajla başlar;
// o = 0,5: asıl kadraj planın ortasında; o = 1: plan biraz genişten başlar, asıl kadrajda biter (kenardaki yüz kesilmez).
// Pano ve sayaç ekran uzayında, kıpırdamaz.
const ITME = { pn: [0.08, 40], ph: [0.08, 40], pd: [0.08, 40], pi: [0.08, 40], sayac: [0.1, 0, 1] };
function itme(cam, u, z, dx = 0, o = 0, ax = 540, ay = 540) {
  const z0 = cam.zoom, z1 = z0 * (1 + z * (u - o)), wx = cam.cx + (ax - 540) / z0, wy = cam.cy + (ay - 960) / z0;
  cam.zoom = z1; cam.cx = wx - (ax - 540) / z1 + dx * (u - o); cam.cy = wy - (ay - 960) / z1;
}

// ═══════════════════════════ Dünya ═══════════════════════════
const bak = (k, p, q) => { const h = H.eklem(k, p, 'head'); return [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / 420))]; };

function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tlD = S.tlD;
  M.mekanCiz(K, ODA, 'arka', t);
  const kay = KAY[id] || {};
  const HEAD = k => H.eklem(KEY[k], kisiP(k, kay), 'head');
  const sayacta = t >= tm.sayac && t < tm.buldum - 0.05;
  const konusan = [['ismet', tm.i1, tm.i1s], ['hikmet', tm.h1, tm.h1s], ['necmi', tm.n1, tm.n1s], ['hikmet', tm.h2, tm.h2s], ['defne', tm.d1, tm.d1s], ['ismet', tm.i2, tm.i2s]]
    .find(([, a, b]) => t >= a - 0.2 && t < b + 0.4);
  const dinle = (k, p) => { if (konusan && konusan[0] !== k && Math.abs(kay[konusan[0]] || 0) < 500) p.head.look = bak(KEY[k], p, HEAD(konusan[0])); };
  // Üç müşteri: fincan tabağıyla sol elde göğüs altında; konuşan elini (sağ) açar
  const musteri = (k, o) => {
    const key = KEY[k], p = kisiP(k, kay, { expr: IF.merak, head: { tilt: 0, look: [0.3, 0.1] }, ...o });
    dinle(k, p);
    const O = { heads };
    const g = H.elYeri(key, p, 'L', 'gogus'); const F = [g[0] - 6, g[1] + 72];
    O.L = [[F[0] - 10, F[1] + 6], 1, 'A'];
    const kon = konusan && konusan[0] === k;
    const ac = kon ? pIn(t, konusan[1] + 0.05, konusan[2] + 0.2, 0.3) : 0;
    if (ac > 0.01) O.R = [kar(H.elYeri(key, p, 'R', 'gogus'), H.elYeri(key, p, 'R', 'yan'), 0.6), ac, 'B'];
    if (kon) { p.expr = IF.emin; p.head.look = [0.1, 0.05]; }
    return { p, O, F, ac };
  };
  const N = musteri('necmi'), Hk = musteri('hikmet'), D = musteri('defne');
  if (sayacta) {
    N.p.expr = IF.dusun; N.p.head.look = [0.2 * Math.sin(TAU * (t - tm.sayac) / 4.4), 0.15];
    Hk.p.expr = IF.dusun; Hk.p.head.look = [-0.2 + 0.2 * Math.sin(TAU * (t - tm.sayac) / 5.2), 0.2];
    D.p.expr = IF.dusun; D.p.head.look = [-0.15 + 0.25 * Math.sin(TAU * (t - tm.sayac) / 3.9), 0.08];
    const ch = pIn(t, tm.sayac + 1.0, tm.sayac + 8.0, 0.35);
    if (ch > 0.01) D.O.R = [[D.p.x + 0.43 * D.p.s, H.eklem('defne', D.p, 'head')[1] + 0.42 * D.p.s], ch, 'B'];
  }
  if (id === 'buldum') { D.p.expr = IF.gulus; D.p.head.look = [0, -0.1]; D.O.R = [H.elYeri('defne', D.p, 'R', 'yukari'), W(t, tm.buldum - 0.05, 0.25), 'B']; }
  D.p.y -= H.buldumHop(t, tm.buldum, 50);
  // İsmet: sağ elde cezve, sol elde süt potu; "sade"de cezveyi, "sütlü"de potu kaldırır; "bıktım"da omuz silker
  const ip = kisiP('ismet', kay, { expr: IF.bikkin, head: { tilt: 0, look: [-0.4, 0.1] } });
  dinle('ismet', ip);
  if (konusan && konusan[0] === 'ismet') { ip.head.look = [-0.2, 0.05]; ip.expr = id === 'ocak' ? IF.bikkin : IF.emin; }
  if (id === 'ocak' && t > tm.bikti - 0.1 && t < tm.bikti + 1.2) H.omuzSilk(ip, t, tm.bikti - 0.05, 0.4);
  if (sayacta) { ip.expr = IF.sevimli; ip.head.look = [-0.4 + 0.25 * Math.sin(TAU * (t - tm.sayac) / 3.3), 0.1]; }
  const ust = TEZ.ust - 40;
  const kalk0 = W(t, tm.kalk, 0.35) * (1 - W(t, tm.i1s + 0.2, 0.4));
  const cezU = Math.max(kalk0 * 0.4, pIn(t, tm.sade - 0.25, tm.sutlu - 0.1, 0.28));
  const potU = Math.max(kalk0 * 0.4, pIn(t, tm.sutlu - 0.25, tm.bikti + 0.1, 0.28));
  const cezEl = [ip.x + 120, lerp(ust, ust - 120, cezU)], potEl = [ip.x - 120, lerp(ust, ust - 120, potU)];
  const iO = { heads, R: [cezEl, 1, 'A'], L: [potEl, 1, 'A'] };

  // ——— Çizim: İsmet → tezgâh → cezve/pot; Necmi, Defne, Hikmet (önde) ———
  const ic = oyna(K, t, tlD, IS, ip, iO);
  tezgah(K, t);
  cezve(K, ic.handR, 0); ic.tut('R');
  sutPotu(K, ic.handL); ic.tut('L');
  for (const [k, C] of [['necmi', N], ['defne', D], ['hikmet', Hk]]) {
    const c = oyna(K, t, tlD, KEY[k], C.p, C.O);
    fincan(K, [c.handL[0] + 12, c.handL[1] - 4], 0.9); c.tut('L');
    if (k === 'defne' && sayacta && C.O.R && C.O.R[1] > 0.6) c.parmak('R', 1, { toplam: 1, yon: -Math.PI / 2 - 0.25, boy: 0.95 });
    if (k === 'defne' && id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem('defne', C.p, 'head'), { son: tm.proof, k: C.p.s / 245 });
  }
}
