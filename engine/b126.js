// Bölüm 126 · DOKUZUN YARISI (v4 "hikâye" dili, ödül bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_126_v5.md).
// Logline: Hikmet Bey masasının altından bir çikolata çıkarır: "Bunu bilirsen çikolata senin. Dokuzun yarısı dört." Kâğıdı ve
// kalemi Defne'ye doğru iter. Defne "dört buçuk!" der; Hikmet Bey: "Tam dört. Sayıyı nasıl yazdığına bağlı." Yazmak da bölmek de serbest.
// GÖSTERME: hiçbir karede Roma rakamı yok (duvar saati yalnız çizgi, takvim yok, kitap sırtları numarasız). Kâğıt masada yatar ve
// masa göz hizasından görülür: kâğıt yalnız ince beyaz bir şerittir, üstü hiçbir karede görünmez; Defne'nin yazdığı seçilmez. Makas yok
// (kalemlikte yalnız kalemler). Çikolata ambalajı yazısız ve tek parça (bölmeye çağıran çizgiler yok).
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const HK = 'hikmet', DF = 'defne';

const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  sinsi: { brow: 0.08, browTilt: 0.06, eye: 0.8, pupil: 1, curve: 0.42, open: 0, w: 1.0 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.9, pupil: 1, curve: 0.46, open: 0, w: 1.0 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  emin: { brow: 0.09, browTilt: -0.08, eye: 1.06, pupil: 0.9, curve: 0.34, open: 0, w: 0.95 },
  itiraz: { brow: 0.12, browTilt: -0.1, eye: 1.18, pupil: 0.85, curve: 0.2, open: 0, w: 0.9 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  dusun2: { brow: 0.05, browTilt: 0.25, eye: 0.9, pupil: 1, curve: -0.06, open: 0, w: 0.8 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
};

// ═══════════════════════════ Ölçüler (dünya) ═══════════════════════════
const X = { def: 425, hik: 845 };
const MASA = { arka: 1196, on: 1212, x0: 560, x1: 1130 };   // masa göz hizasında: üst yüz yalnız 17 px'lik şerit
const KAGIT0 = 800, KAGIT1 = 630;                           // kâğıdın orta x'i (Hikmet'in önünden Defne'ye itilir)
const KALEMLIK = [1075, MASA.arka + 4];
const CIK_MASA = [950, MASA.arka + 2];                      // çikolata masaya bırakılınca
const PEN = { x: 1250, y: 600, w: 300, h: 440 };
const SAAT = [600, 700, 50];
const IOX = 3460;
const YA0 = 1240;
const saatAt = t => 15.2 + t / 60;

// ═══════════════════════════ Nesneler ═══════════════════════════
// Çikolata: kırmızı ambalajlı düz tablet (yazısız, parça çizgisi yok); (x, y) merkez, w genişlik, rot açı
function cikolata(K, [x, y], w = 120, rot = 0) {
  const { ctx } = K, h = w * 0.42, lw = Math.max(3, w / 30);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  K.rect(-w / 2, -h / 2, w, h, '#C23B32', lw, w / 18);
  K.rect(-w / 2 + w * 0.08, -h / 2, w * 0.2, h, '#E7C46A', lw * 0.6, 0);   // yaldızlı uç kâğıdı
  ctx.restore();
}
// Masada yatan çikolata (göz hizası: ince kalın şerit)
function cikolataMasa(K, [x, y]) {
  K.rect(x - 64, y - 16, 128, 16, '#C23B32', LW * 0.6, 4);
  K.rect(x - 56, y - 16, 22, 16, '#E7C46A', LW * 0.4, 0);
}
// Kâğıt: göz hizasından yatay, ince beyaz şerit (üstü görünmez)
function kagit(K, x) {
  K.rect(x - 105, MASA.arka - 5, 210, 7, '#FBF7EC', LW * 0.45, 1);
}
// Kalem (sarı, sivri uç): a uç noktası, b arka uç
function kalem(K, a, b) {
  const { ctx } = K;
  ctx.save(); ctx.lineCap = 'round';
  H.strokeLine(ctx, a, b, 17, INK); H.strokeLine(ctx, a, b, 10, '#E7C46A');
  const u = H.unit(a, b), m = [a[0] + u[0] * 20, a[1] + u[1] * 20];
  H.strokeLine(ctx, a, m, 10, '#E9D3B0'); K.circ(a[0], a[1], 3.5, INK, 0);
  ctx.restore();
}
function kalemlik(K, [x, y]) {
  // dört kalem, farklı açı ve boyda (düz dizi gibi okunmasın)
  kalem(K, [x - 40, y - 150], [x - 12, y - 40]); kalem(K, [x + 34, y - 136], [x + 8, y - 40]); kalem(K, [x - 8, y - 170], [x - 2, y - 40]);
  K.ctx.save(); K.ctx.lineCap = 'round'; H.strokeLine(K.ctx, [x + 14, y - 120], [x + 4, y - 40], 15, INK); H.strokeLine(K.ctx, [x + 14, y - 120], [x + 4, y - 40], 9, '#3E6A80'); K.ctx.restore();
  K.rect(x - 36, y - 96, 72, 96, '#3E6A80', LW * 0.7, 8);
}
function masa(K) {
  const { arka, on, x0, x1 } = MASA;
  K.poly([[x0 + 6, arka], [x1 - 6, arka], [x1, on], [x0, on]], '#B07A48', LW * 0.8);
  K.rect(x0, on, x1 - x0, 1500 - on + 40, '#8A5A33', LW * 0.8, 0);
  K.rect(x0 + 30, on + 40, 230, 120, '#9C6A3E', LW * 0.6, 6); K.line(x0 + 120, on + 100, x0 + 170, on + 100, 8);
  K.rect(x1 - 260, on + 40, 230, 120, '#9C6A3E', LW * 0.6, 6); K.line(x1 - 170, on + 100, x1 - 120, on + 100, 8);
}

// ═══════════════════════════ Mekân: Hikmet Bey'in odası, öğleden sonra ═══════════════════════════
const ISIK = { ...M.ISIK.gunduz, duvar: '#C4D3D6', bant: '#5D7A80', trim: '#EFE6D2' };
const ODA = 'b126_oda';
M.mekanEkle(ODA, {
  gen: [-600, 2200], dongu: ['pencerede martı', 'duvar saatinin saniye kolu', 'saksıdaki yaprak (rüzgârsız; yalnız pencere ışığı kayar)'],
  arka(K, t, { isik }) {
    M.oda(K, { x0: -700, x1: 2300, isik, duvar: 'duz', zemin: 'ahsap' });
    M.pencere(K, PEN.x, PEN.y, PEN.w, PEN.h, { isik, t, manzara: 'istanbul', marti: true });
    // pencereden duvara düşen ışık (yavaşça kayar)
    K.ctx.save(); K.ctx.globalAlpha = 0.12;
    const k = 20 * Math.sin(t / 9);
    K.poly([[PEN.x, PEN.y + 40], [PEN.x - 380 + k, PEN.y + 230], [PEN.x - 380 + k, 1500], [PEN.x, PEN.y + PEN.h]], '#FFF3D0', 0);
    K.ctx.restore();
    M.duvarSaati(K, SAAT[0], SAAT[1], SAAT[2], saatAt(t), t);   // yalnız çizgili kadran (rakam yok)
    // kitaplık (sol arkada): numarasız renkli sırtlar
    K.rect(-60, 700, 330, 800, '#9C6A3E', LW, 6);
    for (let i = 0; i < 4; i++) {
      K.line(-60, 880 + i * 170, 270, 880 + i * 170, 6, INK);
      for (let j = 0; j < 6; j++) K.rect(-40 + j * 50, 780 + i * 170 + (j % 3) * 10, 40, 96 - (j % 3) * 10, ['#D9603F', '#3E6A80', '#E7C46A', '#7E8460', '#B5482A'][(i * 2 + j) % 5], 3, 3);
    }
    // çerçeveli resim (yazısız manzara)
    K.rect(820, 640, 230, 170, '#8A5A33', LW, 4); K.rect(838, 658, 194, 134, '#A9CFC8', LW * 0.5, 2);
    K.poly([[838, 792], [900, 712], [950, 760], [990, 700], [1032, 792]], '#6E8B5A', LW * 0.4);
    // saksı (sağ önde, pencerenin altında)
    K.rect(1380, 1350, 100, 150, '#B5482A', LW, 8);
    for (const [a, L] of [[-0.5, 160], [-0.15, 200], [0.25, 180], [0.6, 140]]) H.yaprak(K, 1430, 1355, L, -Math.PI / 2 + a, PAL.green, 1);
  },
});

// ═══════════════════════════ Insert: masada çikolata ve kalemlik (sayaç son saniyeleri) ═══════════════════════════
function insert(K, t) {
  const { ctx } = K;
  ctx.save(); ctx.translate(IOX, 0);
  K.rect(-200, -200, 1480, 2400, ISIK.duvar, 0, 0);
  M.pencere(K, 170, 540, 740, 600, { isik: ISIK, t: t * 1.3, manzara: 'istanbul', marti: true });
  K.rect(-200, 1300, 1480, 900, '#8A5A33', 0, 0);
  K.poly([[-200, 1240], [1280, 1240], [1280, 1300], [-200, 1300]], '#B07A48', LW);   // masa yüzü (göz hizası)
  // çikolata masada (yakın; yazısız ambalaj), yanında kalemlik
  K.rect(150, 1156, 470, 84, '#C23B32', LW, 12); K.rect(190, 1156, 92, 84, '#E7C46A', LW * 0.7, 0);
  ctx.save(); ctx.translate(820, 1242); ctx.scale(2.6, 2.6); kalemlik(K, [0, 0]); ctx.restore();
  ctx.restore();
}

// ═══════════════════════════ Kadraj ═══════════════════════════
const ayakta = (key, x, o = {}) => H.kisi(key, { x, ...POZ.dur, head: { tilt: 0, look: [0, 0] }, ...o });
const hikP = (o = {}) => ayakta(HK, X.hik, { y: 1470, ...o });
function kadrajP(pozlar, z, cx, ka = 600) {
  let top = 1e9;
  for (const [key, p] of pozlar) { const h = H.eklem(key, p, 'head'); top = Math.min(top, h[1] - 0.6 * p.s); }
  return [z, cx, Math.round(top + (960 - ka) / z)];
}

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, sayac: cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05, cevap: T('d3>') + 0.15,
    h1: T('h1'), cik: T('h1:2'), dokuz: T('h1:4'), h1s: T('h1>'),
    h2: T('h2'), kagit: T('h2:0'), goster: T('h2:2'), h2s: T('h2>'),
    d1: T('d1'), bucuk: T('d1:3'), d1s: T('d1>'),
    h3: T('h3'), tam: T('h3:3'), sayiyi: T('h3:5'), h3s: T('h3>'),
    d2: T('d2'), yazmak: T('d2:0'), d2s: T('d2>'),
    h4: T('h4'), cikolata: T('h4:6'), h4s: T('h4>'),
    dq: T('dq'), dqs: T('dq>'),
  };
  const both = [[DF, ayakta(DF, X.def)], [HK, hikP()]];
  const K0 = {
    grup: kadrajP(both, 1.13, 612, 580),
    ikili: kadrajP(both, 1.17, 612, 575),
    hik: kadrajP([[HK, hikP()]], 1.5, X.hik + 40, 590),
    def: kadrajP([[DF, ayakta(DF, X.def)]], 1.5, X.def - 60, 590),
    ins: [1.0, 4000, 960],
  };
  tm.K0 = K0;
  tm.hikK = tm.h2 - 0.2; tm.defK = tm.d1 - 0.25; tm.hik2K = tm.h3 - 0.25; tm.ikiK = tm.d2 - 0.3; tm.hik3K = tm.h4 - 0.25;
  tm.def2K = tm.dq - 0.3; tm.insK = cd - 4.8;
  tm.it = tm.kagit + 0.1;                     // kâğıt ve kalem Defne'ye doğru itilir (0,8 sn)
  tm.al = tm.yazmak - 0.1;                    // Defne kalemi alır
  tm.birak = tm.cikolata - 0.35;              // Hikmet çikolatayı masaya bırakır
  const film = H.sahneler([
    { id: 'grup', t0: 0, cam: [[0, ...K0.grup]], itme: [1.05, 0, 8] },
    { id: 'hik', t0: tm.hikK, cam: [[0, ...K0.hik]], itme: [1.03, -6, 0] },
    { id: 'def', t0: tm.defK, cam: [[0, ...K0.def]], itme: [1.03, 6, 0] },
    { id: 'hik2', t0: tm.hik2K, cam: [[0, ...K0.hik]], itme: [1.04, -6, 0] },
    { id: 'ikili', t0: tm.ikiK, cam: [[0, ...K0.ikili]], itme: [1.03, 0, 4] },
    { id: 'hik3', t0: tm.hik3K, cam: [[0, ...K0.hik]], itme: [1.04, -8, 4] },
    { id: 'def2', t0: tm.def2K, cam: [[0, ...K0.def]], itme: [1.03, 6, 0] },
    { id: 'sayac', t0: tm.sayac, cam: [[0, ...K0.ikili]] },
    { id: 'ins', t0: tm.insK, ins: true, cam: [[0, ...K0.ins]] },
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
    if (sc.itme) {
      const u = clamp01((t - sc.t0) / ((sc.t1 ?? tm.end) - sc.t0));
      cam.zoom *= lerp(1, sc.itme[0], u); cam.cx += sc.itme[1] * u; cam.cy += sc.itme[2] * u;
    }
    if (id === 'sayac') {   // sayaç: iki yüze ve masaya doğrusal itme (%10)
      const k = tm.K0.ikili, u = clamp01((t - tm.sayac) / (tm.insK - tm.sayac));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(k[0]), Math.log(k[0] * 1.1), u)), cx: lerp(k[1], k[1] - 10, u), cy: lerp(k[2], k[2] + 24, u) });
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
    const { tm } = S;
    const ya = /^hik/.test(B.sc.id) ? 1372 : YA0;   // Hikmet'in yakın planında balon masanın altına iner (masadaki çikolata görünsün)
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (ya - 185 - 960) / B.cam.zoom]; }
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 56 });
    sayac(K, t, tm.cd, { dur: ep.cdSure || 10 });
    if (t < tm.end && !(t >= tm.sayac - 0.05 && t < tm.buldum - 0.05)) H.altyazi(K, S.tlS, t, B.cam, kb, { y: ya, split: { h1: 4, h3: 5, h4: 6, d4: 3 }, kuyruksuz: !!B.sc.ins });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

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

function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tlD = S.tlD;
  M.mekanCiz(K, ODA, 'arka', t, { isik: ISIK });
  const sayacta = t >= tm.sayac && t < tm.buldum - 0.05;
  const hikVar = !/^def|^buldum/.test(id), defVar = !/^hik/.test(id);
  const hp = hikP({ expr: IF.sinsi }), dp = ayakta(DF, X.def, { expr: IF.merak });
  const HH = H.eklem(HK, hp, 'head'), DH = H.eklem(DF, dp, 'head');
  hp.head.look = bak(HK, hp, DH); dp.head.look = bak(DF, dp, HH);

  // ——— Kâğıt ve kalem: Hikmet'in önünden Defne'ye itilir; Defne kalemi alır ———
  const itU = ease.state(seg(t, tm.it, 0.8));
  const kx = lerp(KAGIT0, KAGIT1, itU);
  const kalemMasa = [[kx - 70, MASA.arka - 10], [kx + 60, MASA.arka - 16]];   // kâğıdın üstünde yatan kalem (uç Defne'ye)
  const alU = ease.enter(seg(t, tm.al + 0.28, 0.4));
  const defKalem = t >= tm.al + 0.28;

  // ——— Hikmet (masanın arkasında) ———
  const hO = { heads };
  // çikolata: 0,3 sn'de masanın altından (çekmeceden) sol elde kalkar; h4'te masaya bırakılır
  const cikU = ease.enter(seg(t, 0.3, 0.42));
  const birakU = ease.state(seg(t, tm.birak, 0.6));
  const cikEl = [hp.x + 0.46 * hp.s, lerp(MASA.on + 60, hp.y - 1.5 * hp.s, cikU)];   // sağ el (dış yan): çikolata
  let cik = kar(cikEl, [CIK_MASA[0], CIK_MASA[1] - 30], birakU);
  if (id === 'hik2') cik = [cik[0], cik[1] - 40 * pIn(t, tm.tam - 0.3, tm.h3s, 0.3)];   // "tam dört": çikolatayı kaldırır
  const cikElde = birakU < 1;
  if (cikElde) hO.R = [[cik[0] - 6, cik[1] + 8], 1, 'B'];
  else hO.R = [[cik[0] - 6, cik[1] + 8], 1 - W(t, tm.birak + 0.6, 0.3), 'B'];
  // sol el (Defne yanı): "kâğıtla" kâğıdı ve kalemi Defne'ye doğru iter, sonra çekilir
  const itEl = pIn(t, tm.it - 0.28, tm.it + 0.95, 0.28, 0.35);
  if (itEl > 0.01) hO.L = [[kx + 80, MASA.arka - 18], itEl, 'A'];
  if (id === 'grup') { hp.expr = IF.sinsi; if (t < 0.75) hp.head.look = bak(HK, hp, cik); }
  if (id === 'hik') { hp.head.look = t < tm.it + 0.8 ? bak(HK, hp, [kx, MASA.arka]) : [-0.45, 0.02]; }
  if (id === 'hik2') { hp.expr = IF.emin; hp.head.look = [-0.42, 0]; if (t > tm.sayiyi) H.onayla(hp, t, tm.sayiyi + 0.1, 1, 0.45); }
  if (id === 'ikili') { hp.expr = IF.tebessum; }
  if (id === 'hik3') { hp.expr = IF.tebessum; hp.head.look = t < tm.birak + 0.7 && t > tm.birak - 0.1 ? bak(HK, hp, CIK_MASA) : [-0.42, 0.02]; }
  if (sayacta) {
    const c0 = tm.sayac; hp.expr = IF.sinsi;
    hp.head.look = t < c0 + 3 ? bak(HK, hp, [KAGIT1, MASA.arka]) : t < c0 + 4.6 ? bak(HK, hp, DH) : bak(HK, hp, [KAGIT1, MASA.arka]);
    const kol = W(t, c0 + 0.5, 0.45);   // iki el masanın kenarında, ayrı (kollar çaprazlanmaz)
    hO.L = [[hp.x - 0.4 * hp.s, MASA.arka - 14], kol, 'A'];
  }
  if (id === 'cevap') hp.expr = IF.merak;
  hp.y -= 0;

  // ——— Defne (masanın sol önünde) ———
  const dO = { heads };
  let dKalemUc = null;
  if (id === 'def') {   // "dört buçuk!": sol avuç Hikmet'e açılır
    dp.expr = IF.itiraz;
    const a = pIn(t, tm.d1 + 0.1, tm.d1s + 0.35, 0.3);
    if (a > 0.01) dO.R = [kar(H.elYeri(DF, dp, 'R', 'asagi'), [dp.x + 0.6 * dp.s, dp.y - 1.25 * dp.s], a), 1, 'B'];
    dp.head.look = [0.42, -0.04];
  }
  if (id === 'grup') { dp.expr = t < tm.dokuz ? IF.merak : IF.dusun; }
  if (id === 'ikili' || id === 'def2' || sayacta) {
    // kalemi alır: sağ el kâğıttaki kaleme uzanır (0,28 sn), kaldırır, göğüs önünde tutar
    const uz = W(t, tm.al, 0.28);
    const tutus = [kx - 40, MASA.arka - 14];
    const gogus = [dp.x + 0.55 * dp.s, dp.y - 1.12 * dp.s];
    let el = defKalem ? kar(tutus, gogus, alU) : tutus;
    let yaz = 0;
    if (id === 'def2' || sayacta) {   // kâğıda eğilir; sayaçta yazar (el kâğıdın üstünde kısa gidip gelir), arada durup düşünür
      const in0 = W(t, tm.def2K + 0.2, 0.4);
      const yazar = sayacta ? pIn(t, tm.sayac + 0.6, tm.sayac + 3.4, 0.3) + pIn(t, tm.sayac + 5.0, tm.insK + 0.4, 0.3) : 0;
      yaz = yazar;
      const sx = KAGIT1 - 20 + 26 * Math.sin(TAU * t / 0.9) * yazar, sy = MASA.arka - 12 - 8 * Math.abs(Math.sin(TAU * t / 0.45)) * yazar;
      el = kar(gogus, [sx, sy], Math.max(in0, sayacta ? 1 - W(t, tm.sayac + 3.4, 0.3) * (1 - W(t, tm.sayac + 4.9, 0.3)) * 0.65 : 0));
      dp.head.look = bak(DF, dp, [KAGIT1, MASA.arka]);
      dp.expr = IF.dusun;
      if (sayacta && t > tm.sayac + 3.4 && t < tm.sayac + 5.0) { dp.head.look = [0.15, -0.35]; dp.expr = IF.dusun2; }
      void yaz;
    }
    if (uz > 0.01 || defKalem) dO.R = [el, defKalem ? 1 : uz, 'A'];
    if (defKalem) dKalemUc = 1;
    if (id === 'ikili') { dp.expr = IF.merak; dp.head.look = t < tm.al + 0.3 ? bak(DF, dp, [kx, MASA.arka]) : bak(DF, dp, HH); }
  }
  if (id === 'buldum') { dp.expr = IF.gulus; dp.head.look = [0.1, -0.1]; dO.L = [H.elYeri(DF, dp, 'L', 'yukari'), W(t, tm.buldum - 0.05, 0.25), 'B']; }
  if (id === 'cevap') dp.expr = IF.tebessum;
  dp.y -= H.buldumHop(t, tm.buldum, 46);

  // ——— Çizim: Hikmet → masa → masadakiler → Hikmet'in elleri → Defne ———
  let hc = null;
  const cikAlti = cikElde && cik[1] > MASA.arka - 30;   // çekmeceden çıkarken çikolata masanın arkasında kalır
  if (hikVar) { hc = oyna(K, t, tlD, HK, hp, hO); if (cikAlti) { cikolata(K, cik, 128, 0.08); hc.tut('R'); } }
  masa(K);
  kalemlik(K, KALEMLIK);
  kagit(K, kx);
  if (!defKalem) kalem(K, kalemMasa[0], kalemMasa[1]);
  if (!cikElde) cikolataMasa(K, CIK_MASA);
  if (hc) {
    if (cikElde && !cikAlti) { cikolata(K, cik, 128, 0.08); hc.tut('R'); }
    if (hO.L && hO.L[1] > 0.5) hc.tut('L');
  }
  if (!defVar) return;
  const dc = oyna(K, t, tlD, DF, dp, dO);
  if (dKalemUc) {   // kalem elde: uç aşağı-sağa (kâğıda), arka uç yukarı; yüze yaklaşmaz
    const h = dc.handR;
    kalem(K, [h[0] + 16, h[1] + 42], [h[0] - 12, h[1] - 50]);
    dc.tut('R');
  }
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem(DF, dp, 'head'), { son: tm.proof, k: dp.s / 245 });
}
