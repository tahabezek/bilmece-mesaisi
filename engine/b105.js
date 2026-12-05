// Bölüm 105 · GEÇ GÜLEN (v4 "hikâye" dili, hikâye bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_105_v5.md).
// Logline: Ofis sinemada yabancı bir komedi izliyor. Her espride salon, oyuncu cümlesini bitirmeden kahkahayı basar;
// Kerem hep bir an sonra güler. Necmi: "Kerem'in jetonu geç düşüyor." Defne: geçen hafta yerli filmde herkesle aynı anda
// gülmüştü; "Bu salonda esprileri en iyi anlayan o." Hikmet Bey: "O zaman neden hep herkesten sonra gülüyor?"
// Perdede alt satırda küçük, okunmayan çeviri satırı belirir (vurgulanmaz, anlatıcı söylemez); oyuncunun repliği duyulmaz.
// Kerem konuşmaz. Salon karanlık ama yüzler okunur (perde ışığı düz renkli çokgen).
// Perdedeki iki oyuncu tek seferlik figürandır: cast.js'e dokunulmadan mevcut kartlardan bu dosyada türetilir.
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));

// ═══════════════════════════ Perdedeki oyuncular (kadroya eklenmez) ═══════════════════════════
const YAB = 'b105_yabanci', YER = 'b105_yerli';
if (!H.CARDS[YAB]) {
  const h = H.CARDS.hikmet;
  // Yabancı komedideki oyuncu: Hikmet'in iskeleti; sarı dikleşmiş saç, gri takım, mavi kravat (bıyık, gözlük yok)
  H.CARDS[YAB] = { ...h, key: YAB, name: 'Oyuncu', role: 'perdedeki oyuncu', seed: 1051,
    torso: { ...h.torso, color: '#6F7C86', shade: '#5A656E', belly: 0.05 }, arm: { ...h.arm, color: '#6F7C86', shade: '#5A656E' },
    skin: '#F0C4A6', skinShade: '#D8A788', hair: '#E2B94C', tie: '#2F6FA8', features: ['suit', 'tie', 'hairSlick'] };
}
if (!H.CARDS[YER]) {
  const n = H.CARDS.necmi;
  // Yerli filmdeki oyuncu: Necmi'nin iskeleti; kara bıyık, kasket yerine geriye taranmış siyah saç, kahverengi yelek
  H.CARDS[YER] = { ...n, key: YER, name: 'Yerli oyuncu', role: 'perdedeki oyuncu', seed: 1052,
    torso: { ...n.torso, color: '#8C5A33', shade: '#734828' }, arm: { ...n.arm, color: '#F1EDE2', shade: '#D6D0C2' },
    skin: '#D49A70', skinShade: '#B9805A', hair: '#1F1A17', features: ['waistcoat', 'hairSlick', 'mustacheThick'] };
}

// ═══════════════════════════ Ölçüler ═══════════════════════════
const X = { hikmet: 330, necmi: 510, genc: 690, defne: 870 };
const ON_KOLTUK = 1375;                       // ön sıranın koltuk sırtı (dünya y)
const KAM = {
  sira: [1.28, 600, 1055],
  hn: [1.4, 460, 1020],
  kd: [1.4, 740, 1020],
  defne: [1.55, 880, 1010],
  buldum: [1.55, 880, 1010],
  ins: [1.0, 4000, 960],
};
const IOX = 3460;

const IF = {
  izle: { brow: 0.03, browTilt: -0.02, eye: 1.05, pupil: 1, curve: 0.12, open: 0, w: 0.9 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  sakin: { brow: 0.03, browTilt: -0.04, eye: 1.0, pupil: 1, curve: 0.16, open: 0, w: 0.9 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  emin: { brow: -0.02, browTilt: 0.18, eye: 0.95, pupil: 1, curve: 0.24, open: 0, w: 0.9 },
  sevinc: { brow: 0.1, browTilt: -0.08, eye: 1.12, pupil: 0.9, curve: 0.5, open: 0, w: 1.05 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.9, pupil: 1, curve: 0.46, open: 0, w: 1.0 },
  kahkaha: { brow: 0.07, browTilt: -0.14, eye: 0.55, pupil: 1, curve: 0.8, open: 0.5, w: 1.2, smileEyes: true },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
};

// ═══════════════════════════ Kahkaha (tek fonksiyon) ═══════════════════════════
// g: kahkaha anları; her biri 1,5 sn; omuzlar 4 Hz sarsılır, baş geriye atılır. Döndürür: 0..1 kahkaha ağırlığı ve sarsıntı
function kahkaha(t, g, d = 1.5) {
  let w = 0, s = 0;
  for (const a of g) {
    if (t < a - 0.05 || t > a + d + 0.3) continue;
    const u = W(t, a - 0.04, 0.16) * (1 - W(t, a + d, 0.3));
    if (u > w) { w = u; s = Math.abs(Math.sin(TAU * 2.2 * (t - a))) * u * (1 - 0.5 * seg(t, a, d)); }
  }
  return { w, s };
}
function gulsun(p, t, g) {
  const k = kahkaha(t, g);
  if (k.w > 0.5) p.expr = IF.kahkaha;
  p.y -= 9 * k.s; p.head.nod = (p.head.nod || 0) - 0.22 * k.w; p.head.tilt = (p.head.tilt || 0) + 4 * k.w;
  return k.w;
}

// ═══════════════════════════ Salon ═══════════════════════════
const DUVAR = '#203A3B', DUVAR2 = '#2A4747', KOLTUK = '#8E2F2A', KOLTUK2 = '#6F2420';
function perdeIsigi(t) { return 0.5 + 0.25 * Math.sin(TAU * t / 1.7) + 0.15 * Math.sin(TAU * t / 0.63 + 1); }
function koltukSirti(K, x, y, w = 190) {   // önden koltuk sırtı (üstü yuvarlak)
  K.rect(x - w / 2, y, w, 520, KOLTUK, LW, 34);
  K.rect(x - w / 2 + 18, y + 14, w - 36, 34, '#A43A33', 0, 16);
}
// Arka sıralardaki seyirci siluetleri (salon), kahkahada sarsılır
const SIL = [[-120, 1], [90, 0], [330, 1], [560, 0], [800, 1], [1030, 0], [1260, 1]];
function salonArka(K, t, g) {
  const { ctx } = K;
  K.rect(-800, -400, 3000, 2600, DUVAR, 0, 0);
  for (let x = -760; x < 2200; x += 140) K.rect(x, 300, 80, 700, DUVAR2, 0, 30);    // duvar panelleri
  // perde ışığı: salonun üstünde düz renkli açık çokgen (döngü 1)
  ctx.save(); ctx.globalAlpha = 0.1 + 0.08 * perdeIsigi(t);
  K.poly([[-800, 200], [2200, 200], [2200, 1400], [-800, 1400]], '#CFE3DC', 0); ctx.restore();
  // arka sıra: koltuk tepeleri ve siluetler (döngü 2: salon güler)
  const k = kahkaha(t, g);
  for (const [x, i] of SIL) {
    const dy = -8 * k.s * (i ? 1 : 0.7);
    K.circ(x, 760 + dy, 62, '#14292A', 0); K.rect(x - 92, 800 + dy, 184, 200, '#14292A', 0, 60);
  }
  for (let x = -700; x < 2100; x += 230) K.rect(x - 105, 880, 210, 300, KOLTUK2, LW * 0.6, 30);
}

// ═══════════════════════════ Perde (insert; ekran koordinatı) ═══════════════════════════
const PR = { x: 60, y: 560, w: 960, h: 720 };
// konusma: [t0, t1] oyuncunun cümlesi; alt: çeviri satırının belirdiği an (yerli filmde null)
function perde(K, t, { yerli = false, konusma, alt }) {
  const { ctx } = K;
  K.rect(-200, -200, 1480, 2400, DUVAR, 0, 0);
  ctx.save(); ctx.globalAlpha = 0.12; K.poly([[PR.x - 40, PR.y - 30], [PR.x + PR.w + 40, PR.y - 30], [1300, 2200], [-220, 2200]], '#CFE3DC', 0); ctx.restore();
  K.rect(PR.x - 18, PR.y - 18, PR.w + 36, PR.h + 36, '#0E1B1C', 0, 6);
  ctx.save(); ctx.beginPath(); ctx.rect(PR.x, PR.y, PR.w, PR.h); ctx.clip();
  if (!yerli) {   // yabancı komedi: kafe duvarı, pencere, saksı
    K.rect(PR.x, PR.y, PR.w, PR.h, '#E7C9A0', 0, 0);
    K.rect(PR.x + 560, PR.y + 60, 300, 260, '#9FC9D6', LW, 6); K.line(PR.x + 710, PR.y + 60, PR.x + 710, PR.y + 320, 6, INK);
    K.rect(PR.x, PR.y + 560, PR.w, 160, '#B5714A', 0, 0);
  } else {        // yerli film: ahşap konak odası, perdeli pencere (sıcak ton)
    K.rect(PR.x, PR.y, PR.w, PR.h, '#D9B98A', 0, 0);
    K.rect(PR.x + 90, PR.y + 60, 260, 300, '#A9CFD0', LW, 6);
    K.poly([[PR.x + 80, PR.y + 50], [PR.x + 170, PR.y + 50], [PR.x + 130, PR.y + 370], [PR.x + 80, PR.y + 370]], '#C2452D', LW * 0.6);
    K.poly([[PR.x + 360, PR.y + 50], [PR.x + 270, PR.y + 50], [PR.x + 310, PR.y + 370], [PR.x + 360, PR.y + 370]], '#C2452D', LW * 0.6);
    K.rect(PR.x, PR.y + 560, PR.w, 160, '#7A4E2C', 0, 0);
  }
  const key = yerli ? YER : YAB;
  const p = H.kisi(key, { x: yerli ? 660 : 400, y: 1700, s: 340, expr: IF.sevinc, ...POZ.dur, head: { tilt: 0, look: [yerli ? -0.3 : 0.3, 0] } });
  const [k0, k1] = konusma;
  if (t >= k0 && t < k1) { const ph = (t - k0) * 4.6; p.talk = 0.25 + 0.75 * Math.abs(Math.sin(Math.PI * ph)); }
  const el = pIn(t, k0 + 0.2, k1 - 0.1, 0.3);
  const o = {};
  if (el > 0.01) o.R = [H.elYeri(key, p, 'R', 'gogus'), el, 'B'];
  oyna(K, t, null, key, p, o);
  // çeviri satırı (yalnız yabancı filmde): iki kısa beyaz satır, okunmaz küçüklükte; oyuncu cümlesini bitirmeden belirir
  if (!yerli && alt != null && t >= alt && t < k1 + 0.25) {
    const yy = PR.y + PR.h - 74;
    for (const [i, segs] of [[0, [70, 44, 96, 58, 80]], [1, [52, 110, 64, 70]]]) {
      const tw = segs.reduce((a, b) => a + b + 14, -14); let x = PR.x + PR.w / 2 - tw / 2;
      for (const s of segs) { K.rect(x - 2, yy + i * 30 - 2, s + 4, 16, INK, 0, 4); K.rect(x, yy + i * 30, s, 12, '#FFFFFF', 0, 4); x += s + 14; }
    }
  }
  ctx.restore();
  K.rect(PR.x, PR.y, PR.w, PR.h, null, LW, 0);
  // perdenin altında ön sıradaki başların siluetleri (sırtı dönük salon)
  for (let i = 0; i < 6; i++) { const x = 40 + i * 200 + (i % 2) * 30; K.circ(x, 1640 + (i % 2) * 20, 92, '#0E1B1C', 0); K.rect(x - 140, 1700 + (i % 2) * 20, 280, 400, '#0E1B1C', 0, 80); }
}

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    h0: T('h0'), h0s: T('h0>'),
    n0: T('n0'), jeton: T('n0:2'), n0s: T('n0>'),
    h1: T('h1'), espri: T('h1:2'), sonra: T('h1:6'), h1s: T('h1>'),
    d1: T('d1'), gecen: T('d1:2'), d1s: T('d1>'),
    d2: T('d2'), anlayan: T('d2:5'), o: T('d2:6'), d2s: T('d2>'),
    h2: T('h2'), neden: T('h2:2'), h2s: T('h2>'),
  };
  // Espri döngüleri: perde (oyuncu konuşur, çeviri satırı belirir) → salon güler (G) → Kerem 0,7 sn sonra (oyuncu cümlesini bitirir)
  const GEC = 0.7;
  tm.G = [0.35];
  tm.p2 = tm.h0s + 0.3; tm.G.push(tm.p2 + 1.6);
  tm.p3 = tm.n0s + 0.28; tm.G.push(tm.p3 + 1.55);
  tm.p4 = cd0 + 1.4; tm.G.push(tm.p4 + 1.6);
  tm.G.push(cd0 + 7.4);
  tm.K = tm.G.map(g => g + GEC);
  tm.K[0] = tm.G[0] + GEC;
  // geri dönüş (geçen hafta, yerli film): herkes aynı anda güler
  tm.geri = tm.gecen - 0.06;
  tm.geriSal = tm.geri + 1.35;
  tm.geriG = tm.geriSal + 0.15;
  tm.geriCik = tm.d2 - 0.12;
  const film = H.sahneler([
    { id: 'sira', t0: 0, cam: [[0, ...KAM.sira], [tm.p2 - 0.1, 1.32, 600, 1054]] },
    { id: 'perde2', t0: tm.p2, ins: true, konusma: [tm.p2, tm.K[1]], alt: tm.p2 + 0.2, cam: [[0, ...KAM.ins]] },
    { id: 'sira2', t0: tm.G[1] - 0.05, cam: [[0, ...KAM.sira]] },
    { id: 'hn', t0: tm.n0 - 0.12, cam: [[0, ...KAM.hn]] },
    { id: 'perde3', t0: tm.p3, ins: true, konusma: [tm.p3, tm.K[2]], alt: tm.p3 + 0.2, cam: [[0, ...KAM.ins]] },
    { id: 'kd', t0: tm.G[2] - 0.05, cam: [[0, ...KAM.kd]] },
    { id: 'hn2', t0: tm.h1 - 0.12, cam: [[0, ...KAM.hn]] },
    { id: 'defne', t0: tm.d1 - 0.12, cam: [[0, ...KAM.defne]] },
    { id: 'geriPerde', t0: tm.geri, ins: true, geri: true, konusma: [tm.geri, tm.geriG + 0.1], cam: [[0, ...KAM.ins]] },
    { id: 'geriSira', t0: tm.geriSal, geri: true, cam: [[0, 1.3, 620, 1030]] },   // (4 Ara) biraz aşağıda: üstte hap yeri
    { id: 'kd2', t0: tm.geriCik, cam: [[0, ...KAM.kd]] },
    { id: 'hn3', t0: tm.h2 - 0.12, cam: [[0, ...KAM.hn]] },
    { id: 'sayac', t0: cd0, cam: [[0, ...KAM.sira]] },
    { id: 'perde4', t0: tm.p4, ins: true, konusma: [tm.p4, tm.K[3]], alt: tm.p4 + 0.2, cam: [[0, ...KAM.ins]] },
    { id: 'sayac2', t0: tm.G[3] - 0.05, cam: [[0, ...KAM.sira]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...KAM.buldum]] },
    { id: 'cevap', t0: T('d3>') + 0.15, cam: [[0, ...KAM.sira], [tm.end - 0.2, 1.32, 600, 1054]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef|sert kesme sayısı|zoom|kalış/.test(w)) console.error('sahne uyarısı: ' + w);
  const kis = { h2: cd0 - 0.35 };   // (4 Ara) h2 balonu sayaç girmeden (cd0 − 0,05) tamamen kalkar
  const tlS = { ...tl, lines: tl.lines.map(l => kis[l.id] ? { ...l, t1: Math.min(l.t1, kis[l.id]) } : l) };
  return { tm, film, tlS, tlA: { ...tl, lines: [] }, tlD: tl };
}

// ═══════════════════════════ draw ═══════════════════════════
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.008,
  kamera(cam, t, B) {
    const { tm } = S, id = B.sc.id;
    if (id === 'sayac2') {   // sayaç: Kerem'e doğru doğrusal itme (sıra ortada kalır)
      const u = clamp01((t - tm.G[3]) / (tm.buldum - tm.G[3]));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(1.3), Math.log(1.36), u)), cx: lerp(600, 630, u), cy: lerp(1055, 1045, u) });
    }
    if (B.sc.ins) {
      const u = clamp01(B.sc.lt / 1.8);
      Object.assign(cam, { zoom: Math.exp(lerp(0, Math.log(1.04), u)), cx: 4000, cy: 960 });
    }
    if (id === 'geriSira') { const u = clamp01(B.sc.lt / (tm.geriCik - tm.geriSal)); cam.cx = lerp(620, 580, u); }   // geri dönüşte sağdan sola
  },
  dunya(K, t, B) {
    const sc = B.sc;
    if (sc.ins) { const { ctx } = K; ctx.save(); ctx.translate(IOX, 0); perde(K, t, { yerli: !!sc.geri, konusma: sc.konusma, alt: sc.alt }); ctx.restore(); }
    else salon(K, t, S, B);
  },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (YA0 - 185 - 960) / B.cam.zoom]; }
    if (B.sc.geri) H.gecmisTonu(K, 0.1);
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    H.saatRozet(K, t, tm.geri, { x: 540, y: 660, r: 70, saat: 21.3 });
    if (id === 'geriPerde') H.zamanHapi(K, t, tm.geri + 0.2, tm.geriSal + 1, 'GEÇEN HAFTA', { y: 660, saat: 21.3 });   // (4 Ara) kesmede aynı karede gider
    // (4 Ara) sıra planında da hap kalır (bugünkü sıradan ayrılsın); yüzlere binmesin diye kartla başlar arasında, küçük
    if (id === 'geriSira') H.zamanHapi(K, t, tm.geriSal - 0.6, tm.geriCik + 1, 'GEÇEN HAFTA', { y: 515, size: 40, saat: 21.3 });
    sayac(K, t, tm.cd, { dur: ep.cdSure || 10 });
    if (t < tm.end) H.altyazi(K, S.tlS, t, B.cam, kb, { y: YA0, split: { h1: 1, d1: 2, d4: 5 }, kuyruksuz: !!B.sc.ins || !!B.sc.geri });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});
const YA0 = 1250;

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

// ═══════════════════════════ Salon sahnesi ═══════════════════════════
const PERDE_BAK = [0, -0.22];
function misir(K, [x, y]) {   // patlamış mısır kutusu (kırmızı-beyaz çizgili)
  K.poly([[x - 46, y - 96], [x + 46, y - 96], [x + 36, y], [x - 36, y]], '#FBF7EC', LW * 0.7);
  for (const dx of [-26, 0, 26]) K.poly([[x + dx - 8, y - 96], [x + dx + 8, y - 96], [x + dx * 0.78 + 6, y], [x + dx * 0.78 - 6, y]], '#C2452D', 0);
  for (const [dx, dy] of [[-30, -100], [-10, -108], [12, -104], [32, -98], [0, -96], [-20, -94]]) K.circ(x + dx, y + dy, 12, '#F4E2A8', 2.5);
}
function bardak(K, [x, y]) {   // kapaklı içecek bardağı, pipet
  K.poly([[x - 30, y - 100], [x + 30, y - 100], [x + 24, y], [x - 24, y]], '#3E6A80', LW * 0.7);
  K.rect(x - 34, y - 110, 68, 14, '#E9E2D0', LW * 0.6, 4); K.line(x + 6, y - 110, x + 16, y - 156, 7, '#C2452D');
}

function salon(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, geri = !!B.sc.geri;
  const tlD = S.tlD;
  const Gs = geri ? [tm.geriG] : tm.G, Ks = geri ? [tm.geriG] : tm.K;
  salonArka(K, t, Gs);
  // (4 Ara) Kadraj hilesi: yakın planlarda kenara düşen kişi kadrajın tamamen dışına alınır (yarım yüz kalmaz).
  // hn: Hikmet + Necmi + Kerem tam içeride, Defne sağda tam dışarıda · kd: Necmi + Kerem + Defne, Hikmet solda tam dışarıda · defne (1,55x): Necmi solda tam dışarıda
  const OFF = { hikmet: id === 'kd' || id === 'kd2' ? -120 : 0, necmi: id === 'defne' || id === 'buldum' ? -130 : 0, genc: 0, defne: id === 'hn' || id === 'hn2' || id === 'hn3' ? 120 : 0 };
  const XX = k => X[k] + OFF[k];
  // kendi sıralarının koltuk sırtları (arkalarında)
  for (const k of Object.keys(X)) koltukSirti(K, XX(k), 1010);
  const sayacta = t >= tm.cd0 && t < tm.buldum - 0.05;

  // ——— Hikmet ———
  const hp = H.kisi('hikmet', { x: XX('hikmet'), y: 1500, expr: IF.izle, ...POZ.dur, head: { tilt: 0, look: PERDE_BAK } });
  const hO = { heads };
  hO.R = [[hp.x + 60, hp.y - 300], 1, 'A'];
  if (!geri) {
    if (id === 'hn2' || id === 'hn3') { hp.expr = id === 'hn2' ? IF.emin : IF.dusun; hp.head.look = [0.55, 0.05]; }
    if (id === 'hn') { hp.head.look = [0.4, 0.05]; hp.expr = IF.sakin; }
    if (t >= tm.h0 - 0.1 && t < tm.h0s + 0.2) { hp.expr = IF.sevinc; hp.head.look = [0.3, 0]; }
    if (sayacta) { hp.head.look = t < tm.G[3] ? PERDE_BAK : t < tm.G[3] + 3.2 ? [0.55, 0.05] : PERDE_BAK; }
    if (id === 'cevap' || id === 'buldum') hp.head.look = [0.6, 0];
  }
  if (!(t >= tm.h0 - 0.1 && t < tm.h0s)) gulsun(hp, t, Gs);
  // ——— Necmi ———
  const np = H.kisi('necmi', { x: XX('necmi'), y: 1500, expr: IF.izle, ...POZ.dur, head: { tilt: 0, look: PERDE_BAK } });
  const nO = { heads };
  const mis = [np.x - 10, 1250];
  // mısıra uzanma döngüsü: sol el kutuda, sağ el periyodik olarak kutuya dalar (yüze kalkmaz)
  const dong = 0.5 - 0.5 * Math.cos(TAU * ((t + 0.7) % 3.2) / 3.2);
  nO.L = [[mis[0] - 40, mis[1] - 40], 1, 'A'];
  nO.R = [[mis[0] + 30 + 40 * dong, mis[1] - 110 - 70 * dong], 1, 'A'];
  if (geri) { nO.L = [[mis[0] - 15, mis[1] - 40], 1, 'A']; nO.R = [[mis[0] + 65, mis[1] - 40], 1, 'A']; }   // (4 Ara) geçen hafta: elinde mısır değil bardak (iki elle tutar)
  if (!geri) {
    if (id === 'hn' && t >= tm.n0 - 0.1) { np.expr = IF.tebessum; np.head.look = [-0.5, 0.05]; nO.R = [[np.x - 120, np.y - 360], pIn(t, tm.n0, tm.n0s + 0.1, 0.3), 'A']; }
    if (id === 'hn2' || id === 'hn3') np.head.look = [-0.5, 0.05];
    if (id === 'cevap' || id === 'buldum') np.head.look = [0.5, 0];
  }
  gulsun(np, t, Gs);
  // ——— Kerem (genc): her espride 0,7 sn sonra güler; yerli filmde herkesle birlikte ———
  const kp = H.kisi('genc', { x: X.genc, y: 1500, expr: IF.izle, ...POZ.dur, head: { tilt: 0, look: PERDE_BAK } });
  const kO = { heads };
  kO.L = [[kp.x - 60, kp.y - 300], 1, 'A']; kO.R = [[kp.x + 60, kp.y - 300], 1, 'A'];
  if (id === 'cevap' || id === 'buldum') kp.head.look = [0.4, 0];
  gulsun(kp, t, Ks);
  // ——— Defne ———
  const dp = H.kisi('defne', { x: XX('defne'), y: 1500, expr: IF.izle, ...POZ.dur, head: { tilt: 0, look: PERDE_BAK } });
  const dO = { heads };
  dO.L = [[dp.x - 50, dp.y - 290], 1, 'A']; dO.R = [[dp.x + 50, dp.y - 290], 1, 'A'];
  if (!geri) {
    if (id === 'kd' && t > tm.G[2] + 1.6) { dp.head.look = [-0.55, 0.05]; dp.expr = IF.tebessum; }
    if (id === 'defne') { dp.expr = IF.emin; dp.head.look = [-0.5, 0.05]; }
    if (id === 'kd2') { dp.expr = IF.emin; dp.head.look = t < tm.anlayan ? [-0.35, 0.05] : [-0.6, 0.05]; }
    if (id === 'hn' || id === 'hn2' || id === 'hn3') dp.head.look = [-0.6, 0.05];
    if (sayacta && t > tm.G[3] + 1.8 && t < tm.G[4] - 0.2) { dp.expr = IF.tebessum; dp.head.look = [-0.55, 0.0]; }
    if (id === 'buldum') { dp.expr = IF.gulus; dp.head.look = [0, -0.1]; dO.R = [H.elYeri('defne', dp, 'R', 'yukari'), W(t, tm.buldum - 0.05, 0.25), 'B']; }
    if (id === 'cevap') dp.head.look = [-0.5, 0];
  }
  if (!(t >= tm.d1 - 0.1 && t < tm.d2s + 0.1 && !geri)) gulsun(dp, t, Gs);
  dp.y -= H.buldumHop(t, tm.buldum, 50);

  const sessiz = geri;   // geri dönüşte anlatan Defne'nin ağzı oynamaz
  const hc = oyna(K, t, tlD, 'hikmet', hp, { ...hO, sessiz });
  bardak(K, [hc.handR[0], hc.handR[1] + 40]); hc.tut('R');
  const nc = oyna(K, t, tlD, 'necmi', np, { ...nO, sessiz });
  if (geri) { bardak(K, [mis[0] + 25, mis[1] - 10]); nc.tut('L'); nc.tut('R'); }
  else { misir(K, mis); nc.tut('L'); }
  oyna(K, t, tlD, 'defne', dp, { ...dO, sessiz });
  oyna(K, t, tlD, 'genc', kp, { ...kO, sessiz: true });   // Kerem önde: yüzü hiç örtülmez
  // ön sıranın koltuk sırtları (gövdeleri örter)
  for (let x = 180; x < 1100; x += 210) koltukSirti(K, x, ON_KOLTUK, 196);
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem('defne', dp, 'head'), { son: tm.proof, k: dp.s / 245 });
}
