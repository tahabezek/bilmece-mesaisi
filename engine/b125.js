// Bölüm 125 · KAYBOLAN ŞEY (v4 "hikâye" dili, metafor bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_125_v5.md).
// Logline: Mesai bitmek üzere, ofiste kimse kalmamış. Necmi çay molasında Defne'ye gururla bilmecesini sorar: "Öyle bir şey var
// ki adını söylediğin anda kaybolur." Defne "Sır mı?", sonra "Rüya mı?" der; Necmi: "Söyleyince kaybolur dedim, anlatınca değil."
// GÖSTERME: "sessiz/sus" levhası yok, dudakta parmak yok (hiçbir el ağız hizasına çıkmaz), kütüphane yok. Ses tasarımı olağan:
// efekt yok, ani susma yok. Ofisin boşluğu yalnız akşam ışığı ve askıdaki tek paltoyla verilir (görsel-mantık: cevap öğrenilince
// "ofis gerçekten bomboştu" denir; hiçbir kare gürültülü bir ortam göstermez: telefon, radyo, kalabalık yok).
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const NE = 'necmi', DF = 'defne';

const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  gurur: { brow: 0.06, browTilt: -0.1, eye: 0.86, pupil: 1, curve: 0.52, open: 0, w: 1.05 },
  sinsi: { brow: 0.08, browTilt: 0.06, eye: 0.8, pupil: 1, curve: 0.42, open: 0, w: 1.0 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.9, pupil: 1, curve: 0.46, open: 0, w: 1.0 },
  emin: { brow: 0.09, browTilt: -0.08, eye: 1.06, pupil: 0.9, curve: 0.34, open: 0, w: 0.95 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  dusun2: { brow: 0.05, browTilt: 0.25, eye: 0.9, pupil: 1, curve: -0.06, open: 0, w: 0.8 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
};

// ═══════════════════════════ Ölçüler (dünya) ═══════════════════════════
const X = { nec: 410, def: 790 };
const MASA = { x: 600, top: 1190, r: 120 };            // ayaklı yuvarlak çay masası (iki kişinin arasında)
const CAYD = [572, MASA.top];                          // çaydanlık (alt orta)
const SEKER = [672, MASA.top];
const PEN = { x: 60, y: 560, w: 330, h: 440 };
const SAAT = [600, 880, 46];
const ASKI = [1040, 1500];                             // portmanto (askıda tek palto: Necmi'ninki)
const IOX = 3460;                                      // insert dünyası (kamera [1, 4000, 960])
const YA0 = 1240;
const BK = 1.75;   // elde tutulan bardağın ölçeği
const saatAt = t => 17.82 + t / 60;                    // 17.49 → mesai bitmek üzere
const gunesAt = t => 0.905 + t * 0.0009;               // güneş batıya iner (yavaş, sürekli)

// ═══════════════════════════ Nesneler ═══════════════════════════
// İnce belli çay bardağı (önden); (x, y) taban ortası, k ölçek. Elde tutulan bardakta buhar yok (ağız önünde sigara gibi okunmasın).
function bardak(K, [x, y], k = 1, { tabak = false, kasik = null } = {}) {
  const { ctx } = K;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  if (tabak) K.ell(0, 2, 34, 7, '#E9E2D0', LW * 0.5 / k);
  if (kasik) {   // çay kaşığı: bardağın içinden yukarı, ucu küçük bir daire çizerek döner
    const a = kasik.a, ux = 9 * Math.cos(a), uy = 3 * Math.sin(a);
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(ux, -20 + uy); ctx.lineTo(ux * 1.6 + 6, -78); ctx.lineWidth = 7 / k + 2; ctx.strokeStyle = INK; ctx.stroke();
    ctx.lineWidth = 5; ctx.strokeStyle = '#C9CED0'; ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(-16, -60); ctx.quadraticCurveTo(-5, -36, -14, -4); ctx.lineTo(14, -4); ctx.quadraticCurveTo(5, -36, 16, -60); ctx.closePath();
  ctx.fillStyle = 'rgba(240,246,244,0.92)'; ctx.fill(); ctx.lineWidth = LW * 0.55 / k * 1.6; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-13, -48); ctx.quadraticCurveTo(-5, -34, -12, -7); ctx.lineTo(12, -7); ctx.quadraticCurveTo(5, -34, 13, -48); ctx.closePath();
  ctx.fillStyle = '#B5482A'; ctx.fill();
  ctx.restore();
}
// Demlikli çaydanlık (önden, iki katlı); (x, y) taban ortası
function caydanlik(K, [x, y], t, k = 1) {
  const { ctx } = K;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  const lw = LW * 0.8 / k * 1.2;
  // alt büyük gövde
  ctx.beginPath(); ctx.moveTo(-78, 0); ctx.quadraticCurveTo(-96, -60, -64, -110); ctx.lineTo(64, -110); ctx.quadraticCurveTo(96, -60, 78, 0); ctx.closePath();
  ctx.fillStyle = '#C9D0CC'; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
  K.line(-84, -40, 84, -40, 3, '#9AA3A0');
  // emzik (sağa)
  ctx.beginPath(); ctx.moveTo(70, -60); ctx.quadraticCurveTo(120, -70, 132, -112); ctx.lineTo(118, -114); ctx.quadraticCurveTo(108, -84, 70, -84); ctx.closePath();
  ctx.fillStyle = '#C9D0CC'; ctx.fill(); ctx.stroke();
  // üst demlik
  ctx.beginPath(); ctx.moveTo(-46, -110); ctx.quadraticCurveTo(-60, -150, -38, -186); ctx.lineTo(38, -186); ctx.quadraticCurveTo(60, -150, 46, -110); ctx.closePath();
  ctx.fillStyle = '#E3E7E4'; ctx.fill(); ctx.stroke();
  K.rect(-22, -204, 44, 18, '#9AA3A0', lw * 0.7, 6);
  K.circ(0, -212, 9, INK, 0);
  // kulp
  ctx.beginPath(); ctx.moveTo(-70, -70); ctx.bezierCurveTo(-140, -80, -130, -150, -52, -150); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke();
  ctx.lineWidth = 6; ctx.strokeStyle = '#7E8784'; ctx.stroke();
  ctx.restore();
  H.buhar(K, x + 125 * k, y - 120 * k, t, { k: 0.75 * k, n: 2, periyot: 2.2, renk: '#FFFFFF', boy: 90 });
}
function sekerlik(K, [x, y], k = 1) {
  const { ctx } = K;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.moveTo(-36, -50); ctx.quadraticCurveTo(-40, 0, 0, 0); ctx.quadraticCurveTo(40, 0, 36, -50); ctx.closePath();
  ctx.fillStyle = '#E7C46A'; ctx.fill(); ctx.lineWidth = LW * 0.6 / k * 1.4; ctx.strokeStyle = INK; ctx.stroke();
  K.ell(0, -50, 38, 9, '#F4E3A8', LW * 0.5 / k * 1.4);
  ctx.restore();
}
function masa(K) {
  const { x, top, r } = MASA;
  K.rect(x - 14, top + 10, 28, 1500 - top - 22, '#6E4A2E', LW * 0.7, 4);
  K.ell(x, 1494, 80, 12, '#6E4A2E', LW * 0.6);
  K.ell(x, top + 8, r, 22, '#8A5A33', LW * 0.8);
  K.ell(x, top, r, 22, '#B07A48', LW * 0.8);
}
// Portmanto: askıda yalnız bir palto (mesai bitmek üzere, herkes gitmiş)
function portmanto(K, [x, y]) {
  K.rect(x - 9, y - 760, 18, 750, '#6E4A2E', LW * 0.7, 5);
  K.ell(x, y - 6, 90, 14, '#6E4A2E', LW * 0.6);
  for (const s of [-1, 1]) K.line(x, y - 720, x + s * 62, y - 760, 10, INK), K.line(x, y - 720, x + s * 62, y - 760, 5, '#8A5A33');
  // palto (sol kancada): kahverengi, düz renk
  const { ctx } = K;
  const cx = x - 58, top = y - 752;
  ctx.beginPath(); ctx.moveTo(cx - 18, top + 6); ctx.lineTo(cx - 74, top + 40); ctx.lineTo(cx - 84, top + 380); ctx.lineTo(cx + 84, top + 380); ctx.lineTo(cx + 74, top + 40); ctx.lineTo(cx + 18, top + 6); ctx.closePath();
  ctx.fillStyle = '#7A5A3E'; ctx.fill(); ctx.lineWidth = LW * 0.7; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  K.poly([[cx - 18, top + 6], [cx, top + 70], [cx + 18, top + 6]], '#5E432C', LW * 0.5);
  K.line(cx, top + 70, cx, top + 376, 4, '#4E3726');
  for (const s of [-1, 1]) K.line(cx + s * 74, top + 44, cx + s * 70, top + 300, 4, '#5E432C');
  for (const yy of [140, 220, 300]) K.circ(cx + 14, top + yy, 6, '#3A2A1E', 0);
}
// Arka duvardaki boş çalışma masası (monitör kapalı, sandalye masaya itilmiş)
function bosMasa(K, x) {
  K.rect(x - 150, 1210, 300, 22, '#B07A48', LW * 0.7, 4);
  K.rect(x - 140, 1232, 18, 268, '#8A5A33', LW * 0.6, 3); K.rect(x + 122, 1232, 18, 268, '#8A5A33', LW * 0.6, 3);
  K.rect(x - 70, 1060, 140, 96, '#2F3B3A', LW * 0.7, 6);          // kapalı monitör (koyu, ekranda yazı yok)
  K.rect(x - 10, 1156, 20, 40, '#4A5554', LW * 0.5, 2); K.rect(x - 44, 1194, 88, 16, '#4A5554', LW * 0.5, 4);
  K.rect(x - 60, 1260, 120, 26, '#3E6A80', LW * 0.6, 8); K.rect(x - 52, 1170, 104, 92, '#3E6A80', LW * 0.6, 10);   // itilmiş sandalye sırtı
}

// ═══════════════════════════ Mekân: ofisin çay köşesi, akşam ═══════════════════════════
const ISIK = { ...M.ISIK.aksam, duvar: '#D3C3A2', bant: '#8A6F4E', trim: '#EFE3C8' };
const ODA = 'b125_cay';
M.mekanEkle(ODA, {
  gen: [-600, 2200], dongu: ['çaydanlıktan buhar', 'pencerede martı ve batan güneş', 'duvar saatinin saniye kolu'],
  arka(K, t, { isik }) {
    M.oda(K, { x0: -700, x1: 2300, isik, duvar: 'duz', zemin: 'ahsap' });
    // akşam güneşi: pencereden duvara düşen sıcak ışık çokgeni
    M.pencere(K, PEN.x, PEN.y, PEN.w, PEN.h, { isik, t, gunes: gunesAt(t), manzara: 'istanbul', marti: true });
    K.ctx.save(); K.ctx.globalAlpha = 0.16;
    K.poly([[PEN.x + PEN.w, PEN.y + 40], [PEN.x + PEN.w + 420, PEN.y + 260], [PEN.x + PEN.w + 420, 1500], [PEN.x + PEN.w, PEN.y + PEN.h]], '#F8D07E', 0);
    K.ctx.restore();
    M.duvarSaati(K, SAAT[0], SAAT[1], SAAT[2], saatAt(t), t);
    bosMasa(K, 225);
    portmanto(K, ASKI);
    // sağda arka dolap üstünde bardak tepsisi
    K.rect(1320, 1120, 340, 380, '#9C6A3E', LW, 6); K.rect(1320, 1100, 340, 24, '#B07A48', LW * 0.7, 4);
    for (let i = 0; i < 4; i++) bardak(K, [1370 + i * 75, 1100], 0.8, { tabak: true });
  },
});

// ═══════════════════════════ Insert: masa ve pencere (sayaç son saniyeleri) ═══════════════════════════
function insert(K, t) {
  const { ctx } = K;
  ctx.save(); ctx.translate(IOX, 0);
  K.rect(-200, -200, 1480, 2400, ISIK.duvar, 0, 0);
  M.pencere(K, 150, 520, 780, 640, { isik: ISIK, t: t * 1.4, gunes: gunesAt(t) + 0.02, manzara: 'istanbul', marti: true });
  K.rect(-200, 1290, 1480, 900, '#9C6A3E', 0, 0);              // masa yüzü (yakın)
  K.ell(540, 1300, 900, 60, '#B07A48', LW);
  caydanlik(K, [470, 1360], t, 1.6);
  sekerlik(K, [790, 1350], 1.5);
  ctx.restore();
}

// ═══════════════════════════ Kadraj (iskeletten) ═══════════════════════════
const ayakta = (key, x, o = {}) => H.kisi(key, { x, ...POZ.dur, head: { tilt: 0, look: [0, 0] }, ...o });
function kadrajP(pozlar, z, cx, ka = 600) {   // baş tepesi ekranda ka'da
  let top = 1e9;
  for (const [key, p] of pozlar) { const h = H.eklem(key, p, 'head'); top = Math.min(top, h[1] - 0.6 * p.s); }
  return [z, cx, Math.round(top + (960 - ka) / z)];
}

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, sayac: cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05, cevap: T('d3>') + 0.15,
    n1: T('n1'), kaybolur: T('n1:10'), n1s: T('n1>'),
    n2: T('n2'), nedir: T('n2:3'), n2s: T('n2>'),
    d1: T('d1'), soyle: T('d1:2'), d1s: T('d1>'),
    n4: T('n4'), n4s: T('n4>'),
    d2: T('d2'), anlat: T('d2:4'), ucup: T('d2:5'), d2s: T('d2>'),
    n3: T('n3'), dedim: T('n3:2'), anlat3: T('n3:3'), n3s: T('n3>'),
    n5: T('n5'), caylar: T('n5:4'), n5s: T('n5>'),
    dq: T('dq'), dqs: T('dq>'),
  };
  const K0 = {
    grup: kadrajP([[NE, ayakta(NE, X.nec)], [DF, ayakta(DF, X.def)]], 1.24, 600, 575),
    ikili: kadrajP([[NE, ayakta(NE, X.nec)], [DF, ayakta(DF, X.def)]], 1.29, 600, 565),
    nec: kadrajP([[NE, ayakta(NE, X.nec)]], 1.52, X.nec + 30, 590),
    def: kadrajP([[DF, ayakta(DF, X.def)]], 1.52, X.def - 30, 590),
    ins: [1.0, 4000, 960],
  };
  tm.K0 = K0;
  tm.necK = tm.n2 - 0.15; tm.defK = tm.d1 - 0.2; tm.ikiK = tm.n4 - 0.35; tm.def2K = tm.d2 - 0.2; tm.nec2K = tm.n3 - 0.2;
  tm.iki2K = tm.n5 - 0.2; tm.def3K = tm.dq - 0.25; tm.insK = tm.buldum - 0.05;   // (10 Ara) sayaçtaki insansız pencere planı kaldırıldı; sayaç ikili planda biter
  const film = H.sahneler([
    { id: 'grup', t0: 0, cam: [[0, ...K0.grup]], itme: [1.045, -6, 8] },
    { id: 'nec', t0: tm.necK, cam: [[0, ...K0.nec]], itme: [1.03, 4, 0] },
    { id: 'def', t0: tm.defK, cam: [[0, ...K0.def]], itme: [1.03, -4, 0] },
    { id: 'ikili', t0: tm.ikiK, cam: [[0, ...K0.ikili]], itme: [1.03, 0, 4] },
    { id: 'def2', t0: tm.def2K, cam: [[0, ...K0.def]], itme: [1.035, -6, 0] },
    { id: 'nec2', t0: tm.nec2K, cam: [[0, ...K0.nec]], itme: [1.035, 6, 0] },
    { id: 'iki2', t0: tm.iki2K, cam: [[0, ...K0.ikili]], itme: [1.03, 0, 4] },
    { id: 'def3', t0: tm.def3K, cam: [[0, ...K0.def]], itme: [1.03, -4, 0] },
    { id: 'sayac', t0: tm.sayac, cam: [[0, ...K0.ikili]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...K0.def]] },
    { id: 'cevap', t0: tm.cevap, cam: [[0, ...K0.grup]], itme: [1.03, 0, 0] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef|sert kesme sayısı|zoom|kalış|iki kesme/.test(w)) console.error('sahne uyarısı: ' + w);
  return { tm, film, tlS: tl, tlA: { ...tl, lines: [] }, tlD: tl };
}

// ═══════════════════════════ draw ═══════════════════════════
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.008,
  kamera(cam, t, B) {
    const { tm } = S, sc = B.sc, id = sc.id;
    if (sc.itme) {   // sahne boyunca doğrusal itme
      const u = clamp01((t - sc.t0) / ((sc.t1 ?? tm.end) - sc.t0));
      cam.zoom *= lerp(1, sc.itme[0], u); cam.cx += sc.itme[1] * u; cam.cy += sc.itme[2] * u;
    }
    if (id === 'sayac') {   // sayaç: iki yüze doğrusal itme (%10)
      const k = tm.K0.ikili, u = clamp01((t - tm.sayac) / (tm.insK - tm.sayac));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(k[0]), Math.log(k[0] * 1.1), u)), cx: k[1], cy: lerp(k[2], k[2] + 20, u) });
    }
    if (id === 'ins') {
      const u = clamp01((t - tm.insK) / (tm.buldum - tm.insK));
      Object.assign(cam, { zoom: Math.exp(lerp(0, Math.log(1.1), u)), cx: 4000, cy: lerp(960, 990, u) });
    }
  },
  dunya(K, t, B) {
    if (B.sc.ins) insert(K, t);
    else sahne(K, t, S, B);
  },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (YA0 - 185 - 960) / B.cam.zoom]; }
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 58 });
    sayac(K, t, tm.cd, { dur: ep.cdSure || 10 });
    if (t < tm.end && !(t >= tm.sayac - 0.05 && t < tm.buldum - 0.05)) H.altyazi(K, S.tlS, t, B.cam, kb, { y: YA0, split: { n1: 6, n5: 3, dq: 4, d4: 4 }, kuyruksuz: !!B.sc.ins });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

// "SEN DE DÜŞÜN!" sayacı (104/121 ile aynı yerleşim)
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

// ═══════════════════════════ Dünya ═══════════════════════════
const bak = (k, p, q) => { const h = H.eklem(k, p, 'head'); return [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / 420))]; };
// "Hayır" baş sallaması: bakış iki yana gidip gelir (n kez, her biri d sn), zarf ile yumuşar
const basHayir = (p, t, t0, n = 2, d = 0.34) => { const u = (t - t0) / d; if (u > 0 && u < n) p.head.look[0] += 0.34 * Math.sin(TAU * u) * Math.sin(Math.PI * u / n); };

function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tlD = S.tlD;
  M.mekanCiz(K, ODA, 'arka', t, { isik: ISIK });
  const sayacta = t >= tm.sayac && t < tm.buldum - 0.05;
  const np = ayakta(NE, X.nec, { expr: IF.gurur }), dp = ayakta(DF, X.def, { expr: IF.merak });
  const NH = H.eklem(NE, np, 'head'), DH = H.eklem(DF, dp, 'head');
  np.head.look = bak(NE, np, DH); dp.head.look = bak(DF, dp, NH);

  // ——— Necmi: bardak sol elde (dış yan), sağ el jest yapar ———
  const nO = { heads };
  const nNk = H.eklem(NE, np, 'neck'), nPl = H.eklem(NE, np, 'pelvis');
  let nCay = [lerp(nNk[0], nPl[0], 0.4) - 0.34 * np.s, lerp(nNk[1], nPl[1], 0.42) + 0.2 * np.s];   // bardağın tabanı (göğüs hizası)
  const kalk = id === 'grup' ? ease.enter(seg(t, 0.3, 0.4)) * 22 : 0;       // 0,3 sn: bardağı kaldırır (ilk hareket)
  nCay = [nCay[0], nCay[1] - kalk];
  if (id === 'iki2') nCay = [nCay[0], nCay[1] - 40 * pIn(t, tm.caylar - 0.25, tm.n5s + 0.1, 0.3)];   // "çaylar benden": bardağı kaldırır
  if (sayacta) nCay = [nCay[0], nCay[1] - 18 * pIn(t, tm.sayac + 3.2, tm.sayac + 5.2, 0.4)];
  nO.L = [[nCay[0], nCay[1] - BK * 30], 1, 'A'];
  let nParmak = 0;
  if (id === 'nec') {   // "nedir o?": avuç Defne'ye açılır
    const a = pIn(t, tm.nedir - 0.3, tm.n2s + 0.4, 0.3);
    if (a > 0.01) nO.R = [kar(H.elYeri(NE, np, 'R', 'asagi'), [np.x + 0.62 * np.s, np.y - 1.25 * np.s], a), 1, 'B'];
    np.head.look = [0.4, 0.05];
  }
  if (id === 'nec2') {  // "dedim": işaret parmağı göğüs hizasında kalkar (yüze çıkmaz)
    np.expr = IF.emin;
    nParmak = pIn(t, tm.dedim - 0.25, tm.n3s + 0.1, 0.3);
    if (nParmak > 0.01) nO.R = [kar(H.elYeri(NE, np, 'R', 'asagi'), [np.x + 0.46 * np.s, np.y - 1.66 * np.s], nParmak), 1, 'B'];
    np.head.look = [0.38, 0.02];
  }
  if (id === 'ikili') { basHayir(np, t, tm.n4 - 0.1, 2, 0.36); np.expr = IF.sinsi; }
  if (id === 'iki2') np.expr = IF.gurur;
  if (sayacta) {
    const c0 = tm.sayac; np.expr = IF.sinsi;
    np.head.look = t < c0 + 2.8 ? bak(NE, np, DH) : t < c0 + 5.4 ? bak(NE, np, [nCay[0], nCay[1] - 40]) : [-0.5, -0.12];   // Defne'ye, bardağına, pencereye
  }
  if (id === 'def' || id === 'def2' || id === 'def3' || id === 'buldum') np.expr = IF.gurur;

  // ——— Defne: bardak sağ elde (dış yan), sol el karıştırır / jest yapar ———
  const dO = { heads };
  const dNk = H.eklem(DF, dp, 'neck'), dPl = H.eklem(DF, dp, 'pelvis');
  const dCay = [lerp(dNk[0], dPl[0], 0.4) + 0.34 * dp.s, lerp(dNk[1], dPl[1], 0.42) + 0.2 * dp.s];
  dO.R = [[dCay[0], dCay[1] - BK * 30], 1, 'A'];
  let kasik = null;
  if (id === 'grup') {   // kare 0: kaşıkla çayını karıştırır (sol el bardağın üstünde küçük daire), "kaybolur"da durur
    const kar0 = 1 - W(t, tm.kaybolur - 0.1, 0.3);
    const a = TAU * t / 0.55;
    kasik = { a };
    const tut = [dCay[0] + BK * (9 * Math.cos(a) * 1.6 + 6), dCay[1] - BK * 78];
    if (kar0 > 0.01) dO.L = [tut, kar0, 'A'];
    else kasik = { a: TAU * (tm.kaybolur - 0.1) / 0.55 };
    dp.expr = t < tm.kaybolur ? IF.tebessum : IF.merak;
  }
  if (id === 'def') {   // "Sır mı? Söyleyince sır kalmaz ki.": sol avuç yana açılır
    dp.expr = IF.merak;
    const a = pIn(t, tm.soyle - 0.25, tm.d1s + 0.3, 0.3);
    if (a > 0.01) dO.L = [kar(H.elYeri(DF, dp, 'L', 'asagi'), [dp.x - 0.62 * dp.s, dp.y - 1.22 * dp.s], a), 1, 'B'];
    dp.head.look = [-0.35, -0.05];
  }
  if (id === 'ikili') { dp.expr = IF.dusun; }
  let dAvuc = 0;
  if (id === 'def2') {   // "uçup gider": sol el göğüs önünde, yumruk avuç açılır (parmaklar yelpaze); el baş hizasına çıkmaz
    dp.expr = IF.emin;
    dAvuc = W(t, tm.ucup - 0.15, 0.45) * (1 - W(t, tm.d2s + 0.25, 0.3));
    const b = W(t, tm.anlat - 0.3, 0.3) * (1 - W(t, tm.d2s + 0.25, 0.3));
    const dNk2 = H.eklem(DF, dp, 'neck');
    if (b > 0.01) dO.L = [kar(H.elYeri(DF, dp, 'L', 'asagi'), [dNk2[0] - 0.42 * dp.s, dNk2[1] + 0.55 * dp.s - 0.12 * dp.s * dAvuc], b), 1, 'B'];
    dp.head.look = [-0.3, -0.1 * dAvuc];
  }
  if (id === 'iki2') { dp.expr = IF.tebessum; }
  if (id === 'def3') {   // soruyu kendi kendine tekrarlar: yukarı bakar
    dp.expr = IF.dusun; dp.head.look = [-0.2 + 0.25 * W(t, tm.dq + 1.2, 0.5), -0.35];
    dp.head.tilt = -5 * W(t, tm.dq + 0.3, 0.5);
  }
  if (sayacta) {
    const c0 = tm.sayac; dp.expr = t < c0 + 4.5 ? IF.dusun : IF.dusun2;
    dp.head.look = t < c0 + 2.2 ? [-0.15, -0.35] : t < c0 + 4.5 ? bak(DF, dp, [CAYD[0], CAYD[1] - 120]) : [0.3 * Math.sin(TAU * (t - c0 - 4.5) / 3.2), -0.3];
    dp.head.tilt = 6 * Math.sin(TAU * (t - c0) / 5.5);
    // iki elle bardağı tutar
    dO.L = [[dCay[0] - BK * 18, dCay[1] - BK * 22], W(t, c0 + 0.4, 0.4), 'A'];
  }
  if (id === 'buldum') { dp.expr = IF.gulus; dp.head.look = [0, -0.1]; dO.L = [H.elYeri(DF, dp, 'L', 'yukari'), W(t, tm.buldum - 0.05, 0.25), 'B']; }
  if (id === 'cevap') { dp.expr = IF.tebessum; np.expr = IF.merak; }
  dp.y -= H.buldumHop(t, tm.buldum, 46);

  // ——— Çizim: Necmi → masa → Defne ———
  // tek kişilik yakın planlarda öbür karakter kadraj dışında kalır (kenarda yarım yüz olmasın diye çizilmez)
  const necVar = !/^def|^buldum/.test(id), defVar = !/^nec/.test(id);
  masa(K);
  caydanlik(K, CAYD, t, 0.62);
  sekerlik(K, SEKER, 0.8);
  if (necVar) {
    const nc = oyna(K, t, tlD, NE, np, nO);
    bardak(K, [nc.handL[0], nc.handL[1] + BK * 30], BK);
    nc.tut('L');
    if (nParmak > 0.3) nc.isaret('R', [nc.handR[0] + 6, nc.handR[1] - 90]);
  }
  if (!defVar) return;
  const dc = oyna(K, t, tlD, DF, dp, dO);
  bardak(K, [dc.handR[0], dc.handR[1] + BK * 30], BK, { kasik });
  dc.tut('R');
  if (id === 'grup' && dO.L) dc.tut('L');
  if (dAvuc > 0.05) dc.parmak('L', 4 * dAvuc, { yon: -Math.PI / 2 - 0.55, ac: 0.42, toplam: 4 });
  if (sayacta && dO.L && dO.L[1] > 0.5) dc.tut('L');
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem(DF, dp, 'head'), { son: tm.proof, k: dp.s / 245 });
}
