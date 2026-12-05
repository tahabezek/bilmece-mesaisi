// Bölüm 110 · BEŞ KAPI (v4 "hikâye" dili, mantık bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_110_v5.md).
// Kitaptaki "Özgürlük Kapısı"nın düzeneğinden uyarlama (metin, ad, çizim alınmadı).
// Logline: Ofis, Hikmet Bey'in ısmarladığı kaçış odası oyununun son odasında. Yan yana beş renkli kapıdan yalnız biri dışarı
// açılıyor; her kapının notu doğru. Notlar kapılardan alınmış, renkli kartlar olarak elde okunur. Çıkış hangi renk kapıda?
// Kapıların dizilişi HİÇBİR karede gösterilmez: kamera kapıların durduğu yerdedir (kapılar izleyicinin arkasında kalır),
// kartlar karakterlerin elinde sırasız dağılmıştır, sıra ima eden yelpaze ya da dizi yoktur.
// İfadeler söylendikçe ekranın alt yarısındaki panoya kapının adıyla (renkli hap) yazılır ve sayaç boyunca hepsi okunur.
// Cevap (arşiv, kesilir): mavi. Mavi kartı tutan Hikmet sayaçta tek başına plan almaz, kamera onun üstünde beklemez.
// Her kare t'nin saf fonksiyonudur; Math.random yok.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Ölçüler (dünya) ═══════════════════════════
const ODA = 'b110_kacis';
const X = { necmi: 280, hikmet: 515, defne: 850, kerem: 1075 };
const Y = 1500;
// Derinlik: kısa Necmi bir adım geride, uzun Hikmet bir adım önde duruyor; başlar aynı hizaya gelir (pano planlarında dört yüz sığsın)
const YY = { necmi: 1445, hikmet: 1556, defne: 1500, kerem: 1526 };
const KEY = { necmi: 'necmi', hikmet: 'hikmet', defne: 'defne', kerem: 'genc' };
const SC = { necmi: 225, hikmet: 250, defne: 245, genc: 232 };
const MASA = { x: 690, ust: 1290 };                 // kum saatinin durduğu sehpa (Hikmet ile Defne'nin arasında, önde)
const KAPI = {                                       // kapı kartları: renk, yazı rengi
  beyaz: ['#F7F4EC', INK], kirmizi: ['#D9603F', INK], mavi: ['#3D63B8', '#FBF6EA'], sari: ['#E7C46A', INK], siyah: ['#2B2D30', '#FBF6EA'],
};

const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  ciddi: { brow: 0.02, browTilt: 0.12, eye: 1.0, pupil: 1, curve: 0.04, open: 0, w: 0.9 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  emin: { brow: -0.02, browTilt: 0.18, eye: 0.95, pupil: 1, curve: 0.24, open: 0, w: 0.9 },
  sakin: { brow: 0.03, browTilt: -0.04, eye: 1.0, pupil: 1, curve: 0.16, open: 0, w: 0.9 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  telas: { brow: 0.1, browTilt: -0.2, eye: 1.15, pupil: 0.85, curve: -0.04, open: 0, w: 0.8 },
  heyecan: { brow: 0.08, browTilt: -0.1, eye: 1.1, pupil: 0.9, curve: 0.4, open: 0, w: 1.0 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
};

// ═══════════════════════════ Not panosu (ekran) ═══════════════════════════
// Her not okunurken panoya kapının adıyla (kapı renginde hap) yazılır (o satırın altyazısıdır) ve yerinde kalır. Boş satırlar
// baştan soluk çizgili durur; yazı geldiği yerde kalır (okunurken kaymaz, ölçeklenmez). Her satır 44 px.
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
    return { ...r, lines, h: lines.length * PANO.lh + 2 * PANO.rp + (r.sayac ? 18 : 0) };   // sayaç satırı: daire üst satıra binmesin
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
    const a = ease.enter(seg(t, r.t0 - 0.16, 0.14));
    const base = i => r.y + PANO.rp + i * PANO.lh + PANO.lh * 0.76;
    if (a < 1) for (let i = 0; i < r.lines.length; i++) K.line(PANO.tx0, base(i) + 8, PANO.tx1, base(i) + 8, 3, '#E3D8C4');
    if (a <= 0) continue;
    ctx.save(); ctx.globalAlpha = a;
    const akt = clamp01(Math.min(seg(t, r.t0 - 0.16, 0.14), 1 - seg(t, r.t1 + 0.3, 0.3)));
    if (akt > 0.01) K.rect(PANO.x0 + 12, r.y, PANO.x1 - PANO.x0 - 24, r.h, H.mixHex('#FBF6EA', '#F5DF9C', akt), 0, 14);
    r.lines.forEach((ln, i) => {
      for (const k of ln) {
        if (k.hap) {
          const [dolgu, yazi] = KAPI[r.kapi];
          K.rect(PANO.tx0 + k.x, base(i) - 37, k.w, 46, dolgu, LW * 0.7, 12);
          K.text(r.ad, PANO.tx0 + k.x + k.w / 2, base(i) - 1, PANO.boy - 4, yazi, 900);
        } else K.text(k.s, PANO.tx0 + k.x, base(i), PANO.boy, INK, 700, 'left');
      }
    });
    ctx.restore();
  }
}
// "SEN DE DÜŞÜN!" sayacı: son satırda, yazının bittiği yerin sağında (108/109 düzeni)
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

// ═══════════════════════════ Nesneler ═══════════════════════════
// Kapı notu: kapıdan sökülmüş renkli kart (arkası izleyiciye dönük; üstte bant parçası). c merkez, rot açı
function notKart(K, kapi, c, rot = 0, k = 1) {
  const { ctx } = K, [dolgu] = KAPI[kapi];
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(rot); ctx.scale(k, k);
  K.rect(-58 + 5, -40 + 6, 116, 80, 'rgba(20,30,28,0.25)', 0, 6);
  K.rect(-58, -40, 116, 80, dolgu, LW * 0.8, 6);
  ctx.save(); ctx.rotate(-0.12); K.rect(-24, -50, 48, 20, 'rgba(240,232,205,0.85)', LW * 0.35, 2); ctx.restore();
  ctx.restore();
}
// Kum saati (süre azalıyor): üst hazne u ile boşalır, alt dolar; ortada akan ince şerit
function kumSaati(K, [x, y], u, t, akiyor) {
  const { ctx } = K, h = 220, w = 120;
  K.rect(x - w / 2 - 10, y - 14, w + 20, 16, '#7A4E2C', LW * 0.8, 4);
  K.rect(x - w / 2 - 10, y - h - 2, w + 20, 16, '#7A4E2C', LW * 0.8, 4);
  const camYol = () => { ctx.beginPath(); ctx.moveTo(x - w / 2, y - h + 14); ctx.quadraticCurveTo(x - w / 2, y - h / 2 - 22, x - 6, y - h / 2); ctx.quadraticCurveTo(x - w / 2, y - h / 2 + 22, x - w / 2, y - 14); ctx.lineTo(x + w / 2, y - 14); ctx.quadraticCurveTo(x + w / 2, y - h / 2 + 22, x + 6, y - h / 2); ctx.quadraticCurveTo(x + w / 2, y - h / 2 - 22, x + w / 2, y - h + 14); ctx.closePath(); };
  camYol(); ctx.fillStyle = 'rgba(230,240,238,0.55)'; ctx.fill();
  ctx.save(); camYol(); ctx.clip();
  const ust = (1 - u) * 0.85, alt = u * 0.85 + 0.05, kum = '#D9B26A';
  K.rect(x - w / 2, y - h / 2 - (h / 2 - 16) * ust, w, (h / 2 - 16) * ust + 2, kum, 0, 0);
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - 14); ctx.lineTo(x - w / 2, y - 14 - (h / 2 - 20) * alt * 0.8); ctx.quadraticCurveTo(x, y - 14 - (h / 2 - 20) * alt * 1.15, x + w / 2, y - 14 - (h / 2 - 20) * alt * 0.8); ctx.lineTo(x + w / 2, y - 14); ctx.closePath(); ctx.fillStyle = kum; ctx.fill();
  if (akiyor) { const f = (t * 6) % 1; K.line(x, y - h / 2, x, y - 16, 4, kum); K.circ(x, y - h / 2 + 10 + f * 50, 3, '#B48D45', 0); }
  ctx.restore();
  camYol(); ctx.lineWidth = LW * 0.8; ctx.strokeStyle = INK; ctx.stroke();
  for (const s of [-1, 1]) K.line(x + s * (w / 2 + 4), y - h, x + s * (w / 2 + 4), y - 12, 7, '#5E3B22');
}
function sehpa(K) {
  const { x, ust } = MASA;
  K.rect(x - 130, ust - 16, 260, 22, '#8C5A33', LW, 6);
  K.line(x - 100, ust + 6, x - 112, 1500, 12, INK); K.line(x - 100, ust + 6, x - 112, 1500, 6, '#7A4E2C');
  K.line(x + 100, ust + 6, x + 112, 1500, 12, INK); K.line(x + 100, ust + 6, x + 112, 1500, 6, '#7A4E2C');
}
function fener(K, el, yon = 0) {   // el feneri (kapalı), tutulduğu yerden aşağı
  const { ctx } = K; ctx.save(); ctx.translate(el[0], el[1]); ctx.rotate(yon);
  K.rect(-14, -10, 28, 76, '#3A3F45', LW * 0.7, 6); K.rect(-20, 60, 40, 26, '#5A6168', LW * 0.7, 5); K.ell(0, 88, 16, 5, '#F2E7B8', LW * 0.5);
  ctx.restore();
}

// ═══════════════════════════ Mekân: kaçış odasının son odası ═══════════════════════════
// Arka duvar (kapıların karşısı): eski tuğla, sarkaçlı duvar saati (döngü), tavandan sarkan ampul (döngü), kilitli sandık, harita.
const ISIK = { ...M.ISIK.aksam, duvar: '#3E5A57', bant: '#2F4744', trim: '#D8C7A3', zemin: '#8E6A44', zeminCizgi: '#755535' };
function sarkacliSaat(K, x, y, t) {
  K.rect(x - 70, y - 90, 140, 330, '#6E4426', LW, 10);
  K.circ(x, y, 52, '#F3EBD8', LW * 0.8);
  const s = 9.33 + t / 3600 * 60;
  const hA = (s % 12) / 12 * TAU - Math.PI / 2, mA = (s % 1) * TAU - Math.PI / 2;
  K.line(x, y, x + Math.cos(hA) * 26, y + Math.sin(hA) * 26, 6, INK); K.line(x, y, x + Math.cos(mA) * 40, y + Math.sin(mA) * 40, 4, INK);
  const a = 0.32 * Math.sin(TAU * t / 1.6), p0 = [x, y + 70], p1 = [x + Math.sin(a) * 120, y + 70 + Math.cos(a) * 120];
  K.rect(x - 52, y + 62, 104, 160, '#3B2616', LW * 0.6, 6);
  K.line(p0[0], p0[1], p1[0], p1[1], 4, '#C9A24A'); K.circ(p1[0], p1[1], 16, '#E7C46A', LW * 0.6);
}
function ampul(K, x, t) {   // tavandan sarkan ampul: yavaş salınım (sahne döngüsü), düz renkli ışık konisi
  const a = 0.07 * Math.sin(TAU * t / 3.4), L = 330, b = [x + Math.sin(a) * L, 300 + Math.cos(a) * L];
  K.line(x, 260, b[0], b[1], 4, INK);
  K.rect(b[0] - 16, b[1] - 6, 32, 24, '#5A6168', LW * 0.6, 4);
  K.circ(b[0], b[1] + 36, 22, '#F6E3A8', LW * 0.7);
}
M.mekanEkle(ODA, {
  gen: [-700, 2200], dongu: ['sarkaçlı saat', 'sallanan ampul', 'kum saati'],
  arka(K, t) {
    M.oda(K, { x0: -800, x1: 2300, isik: ISIK, duvar: 'duz', zemin: 'ahsap' });
    const { ctx } = K;
    ctx.globalAlpha = 0.16; for (let r = 0; r < 18; r++) for (let c = 0; c < 26; c++) K.rect(-800 + c * 120 + (r % 2) * 60, 480 + r * 52, 112, 44, '#24393A', 0, 3); ctx.globalAlpha = 1;
    sarkacliSaat(K, 1260, 860, t);
    // harita (sol arkada) ve kilitli sandık
    K.rect(-120, 760, 260, 190, '#E9DCC0', LW, 4); K.line(-90, 800, 100, 900, 4, '#B5482A'); K.circ(100, 900, 9, '#B5482A', 0); K.line(-80, 880, 20, 820, 3, '#8C7A5A');
    K.rect(1380, 1330, 260, 170, '#7A4E2C', LW, 8); K.rect(1380, 1330, 260, 40, '#8C5A33', LW, 8); K.rect(1494, 1380, 32, 42, '#C9A24A', LW * 0.6, 4);
    ampul(K, 640, t);
  },
});

// ═══════════════════════════ Kamera yardımcıları ═══════════════════════════
const KART_ALT = 528;
const KAY = {   // pano planlarında kadraj kenarında yarım yüz kalmasın: plan dışındakiler yana çekilir
  pb: { necmi: -600, hikmet: -600 }, pk: { defne: 600, kerem: 600 }, pm: { necmi: -600, kerem: 600 },
  ps: { defne: 600, kerem: 600, hikmet: 120 }, py: { necmi: -700, hikmet: -700, kerem: 600 },
  hik: { defne: 600, kerem: 600 }, defne: { necmi: -600, hikmet: -600 }, buldum: { necmi: -600, kerem: 120 },
};
function yuzKam(ks, panoUst, zmax, dx = 0, kay = {}) {
  let top = 1e9, chin = -1e9, x0 = 1e9, x1 = -1e9;
  for (const k of ks) {
    const key = KEY[k], p = H.kisi(key, { x: X[k] + (kay[k] || 0), y: YY[k], ...POZ.dur }), h = H.eklem(key, p, 'head');
    top = Math.min(top, h[1] - 0.66 * p.s); chin = Math.max(chin, h[1] + 0.52 * p.s); x0 = Math.min(x0, h[0]); x1 = Math.max(x1, h[0]);
  }
  const z = Math.max(0.94, Math.min(zmax, (panoUst - 18 - KART_ALT) / (chin - top)));
  return [+z.toFixed(3), (x0 + x1) / 2 + dx, Math.round(top + (960 - KART_ALT) / z)];
}

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05, cevap: T('d3>') + 0.15,
    h1: T('h1'), oda: T('h1:1'), bes: T('h1:2'), h1s: T('h1>'),
    d1: T('d1'), yan: T('d1:1'), not: T('d1:7'), hepsi: T('d1:10'), d1s: T('d1>'),
    h2: T('h2'), okuyun: T('h2:2'), h2s: T('h2>'),
    b1: T('b1'), b1s: T('b1>'), k1: T('k1'), k1s: T('k1>'), m1: T('m1'), m1s: T('m1>'),
    s1: T('s1'), s1s: T('s1>'), y1: T('y1'), y1s: T('y1>'),
  };
  tm.koy = 0.3;                                          // Hikmet kum saatini sehpaya koyar (kare 0'da elinde, 0,3'te değer)
  tm.defKes = tm.d1 - 0.12; tm.hikKes = tm.h2 - 0.12;
  tm.bKes = tm.b1 - 0.3; tm.kKes = tm.k1 - 0.3; tm.mKes = tm.m1 - 0.3; tm.sKes = tm.s1 - 0.3; tm.yKes = tm.y1 - 0.3;
  tm.sayac = cd0;
  // Pano düzeni (yazı ölçüsü belge fontuyla) → pano planlarının kadrajı iskeletten
  const rows = [
    { id: 'b1', kapi: 'beyaz', ad: 'Beyaz', metin: 'Çıkış ile aramda yalnız bir kapı var.' },
    { id: 'k1', kapi: 'kirmizi', ad: 'Kırmızı', metin: 'Çıkış ile aramda en az bir kapı var.' },
    { id: 'm1', kapi: 'mavi', ad: 'Mavi', metin: 'Beyaz ve sarı kapılarla aramda en az bir kapı var.' },
    { id: 's1', kapi: 'siyah', ad: 'Siyah', metin: 'Beyaz kapının solundayım.' },
    { id: 'y1', kapi: 'sari', ad: 'Sarı', metin: 'En sağdaki kapı benim; beyaz kapı ile aramda yalnız bir kapı var.', kir: [4, 10], sayac: true },
  ].map(r => { const l = tl.lines.find(x => x.id === r.id); return { ...r, t0: l.t0, t1: l.t1 }; });
  const cv = document.createElement('canvas').getContext('2d');
  const P = panoDuzen(cv, rows);
  const KAMp = {
    pb: yuzKam(['defne', 'kerem'], P.top, 1.4, 0, KAY.pb),
    pk: yuzKam(['necmi', 'hikmet'], P.top, 1.4, 0, KAY.pk),
    pm: yuzKam(['hikmet', 'defne'], P.top, 1.4, 0, KAY.pm),
    ps: yuzKam(['necmi', 'hikmet'], P.top, 1.3, 0, KAY.ps),
    py: yuzKam(['defne'], P.top, 1.3, 0, KAY.py),
    sayac: yuzKam(['necmi', 'hikmet', 'defne', 'kerem'], P.top, 1.3),
  };
  const ile = (k, f = 1.02) => [k[0] * f, k[1], k[2]];
  const film = H.sahneler([
    { id: 'oda', t0: 0, cam: [[0, 1.06, 678, 1080], [tm.defKes - 0.1, 1.1, 678, 1075]] },
    { id: 'defne', t0: tm.defKes, cam: [[0, 1.36, 900, 1075], [tm.hikKes - 0.1, 1.4, 905, 1072]] },
    { id: 'hik', t0: tm.hikKes, cam: [[0, 1.38, 450, 1075], [tm.bKes - 0.1, 1.42, 454, 1070]] },
    { id: 'pb', t0: tm.bKes, pano: true, cam: [[0, ...KAMp.pb], [tm.kKes - 0.1, ...ile(KAMp.pb)]] },
    { id: 'pk', t0: tm.kKes, pano: true, cam: [[0, ...KAMp.pk], [tm.mKes - 0.1, ...ile(KAMp.pk)]] },
    { id: 'pm', t0: tm.mKes, pano: true, cam: [[0, ...KAMp.pm], [tm.sKes - 0.1, ...ile(KAMp.pm)]] },
    { id: 'ps', t0: tm.sKes, pano: true, cam: [[0, ...KAMp.ps], [tm.yKes - 0.1, ...ile(KAMp.ps)]] },
    { id: 'py', t0: tm.yKes, pano: true, cam: [[0, ...KAMp.py], [tm.sayac - 0.1, ...ile(KAMp.py)]] },
    { id: 'sayac', t0: tm.sayac, pano: true, cam: [[0, ...KAMp.sayac]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, 1.5, X.defne - 40, 1090]] },
    { id: 'cevap', t0: tm.cevap, cam: [[0, 1.06, 678, 1080], [tm.end - 0.2, 1.09, 678, 1076]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef|sert kesme sayısı/.test(w)) console.error('sahne uyarısı: ' + w);
  const PANOID = rows.map(r => r.id);
  const kis = { h1: tm.defKes, d1: tm.hikKes };
  const tlS = { ...tl, lines: tl.lines.filter(l => !PANOID.includes(l.id)).map(l => kis[l.id] ? { ...l, t1: Math.min(l.t1, kis[l.id] + 2) } : l) };
  const tlA = { ...tl, lines: [] };
  return { tm, film, tlS, tlA, tlD: tl, P, KAMp };
}

// ═══════════════════════════ draw ═══════════════════════════
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.008,
  kamera(cam, t, B) {
    const { tm } = S;
    if (B.sc.id === 'sayac') {   // sayaç: dörtlünün ortasına doğrusal itme (kimsenin üstünde beklemez)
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
    if (t < tm.end) H.altyazi(K, S.tlS, t, B.cam, kb, { y: YA0, split: { h1: 2, d1: 9, h2: 2, d3: 1, d4: 6 } });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});
const YA0 = 1240;
// (4 Ara) Bekleyişte doğrusal itme: plan boyunca zoom ×(1 + z (u − o)); başların üst hizası (ekran y = ay) sabit kalır,
// yüzler panoya doğru büyür, kartın altına girmez. dx: plan boyunca dünya px yana kayma. o = 0: plan asıl kadrajla başlar;
// o = 0,5: asıl kadraj planın ortasında; o = 1: plan biraz genişten başlar, asıl kadrajda biter (kenardaki yüz kesilmez).
// Pano ve sayaç ekran uzayında, kıpırdamaz.
const ITME = { pb: [0.08, 40], pk: [0.08, 40], pm: [0.08, 40], ps: [0.08, 40], py: [0.08, 40], sayac: [0.1, 0, 1] };
function itme(cam, u, z, dx = 0, o = 0, ax = 540, ay = 540) {
  const z0 = cam.zoom, z1 = z0 * (1 + z * (u - o)), wx = cam.cx + (ax - 540) / z0, wy = cam.cy + (ay - 960) / z0;
  cam.zoom = z1; cam.cx = wx - (ax - 540) / z1 + dx * (u - o); cam.cy = wy - (ay - 960) / z1;
}

// ═══════════════════════════ Dünya ═══════════════════════════
const bak = (k, p, q) => { const h = H.eklem(k, p, 'head'); return [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / 420))]; };


function sahne(K, t, S, B) {
  const HEAD = k => [X[k] + ((KAY[B.sc.id] || {})[k] || 0), 950];
  const { tm } = S, { heads } = B, id = B.sc.id, tlD = S.tlD;
  M.mekanCiz(K, ODA, 'arka', t);
  const kay = KAY[id] || {}, xs = k => X[k] + (kay[k] || 0);
  const sayacta = t >= tm.sayac && t < tm.buldum - 0.05;
  // kim okuyor (o anda kartını göğsüne kaldırır)
  const okur = (a, b) => pIn(t, a - 0.25, b + 0.25, 0.3);
  const ok = { defB: okur(tm.b1, tm.b1s), necK: okur(tm.k1, tm.k1s), hikM: okur(tm.m1, tm.m1s), necS: okur(tm.s1, tm.s1s), defY: okur(tm.y1, tm.y1s) };
  const konusan = [['defne', tm.b1, tm.b1s], ['necmi', tm.k1, tm.k1s], ['hikmet', tm.m1, tm.m1s], ['necmi', tm.s1, tm.s1s], ['defne', tm.y1, tm.y1s], ['hikmet', tm.h1, tm.h1s], ['defne', tm.d1, tm.d1s], ['hikmet', tm.h2, tm.h2s]]
    .find(([, a, b]) => t >= a - 0.2 && t < b + 0.4);
  const dinle = (k, p) => { if (konusan && konusan[0] !== k) p.head.look = bak(KEY[k], p, HEAD(konusan[0])); };

  // ——— Necmi (sol elde siyah, sağ elde kırmızı kart) ———
  const np = H.kisi('necmi', { x: xs('necmi'), y: YY.necmi, expr: IF.merak, ...POZ.dur, head: { tilt: 0, look: [0.3, 0.05] } });
  dinle('necmi', np);
  const nAs = side => { const e = H.elYeri('necmi', np, side, 'asagi'); return [e[0] + (side === 'L' ? 18 : -18), e[1] - 70]; };
  const nOku = side => { const g = H.elYeri('necmi', np, side, 'gogus'); return [g[0] + (side === 'L' ? 30 : -30), g[1] + 6]; };
  const nR = kar(nAs('R'), nOku('R'), ok.necK), nL = kar(nAs('L'), nOku('L'), ok.necS);
  if (ok.necK > 0.3) { np.head.look = [0.18, 0.42]; np.expr = IF.ciddi; }
  if (ok.necS > 0.3) { np.head.look = [-0.18, 0.42]; np.expr = IF.ciddi; }
  if (sayacta) { np.expr = IF.dusun; np.head.look = [0.22 * Math.sin(TAU * (t - tm.sayac) / 3.2), 0.4]; }

  // ——— Hikmet (sağ elde mavi kart; kare 0'da sol eli kum saatinde) ———
  const hp = H.kisi('hikmet', { x: xs('hikmet'), y: YY.hikmet, expr: IF.heyecan, ...POZ.dur, head: { tilt: 0, look: [0.1, 0.1] } });
  dinle('hikmet', hp);
  const KUM = [MASA.x, MASA.ust - 16];
  const kumDus = H.dus(t, 0, tm.koy, [KUM[0], KUM[1] - 26], KUM);
  const hL = 1 - W(t, tm.koy + 0.15, 0.3);
  const hO = { heads };
  if (hL > 0.01) hO.R = [[kumDus[0] - 30, kumDus[1] - 175], hL, 'A'];
  const hAs = [H.elYeri('hikmet', hp, 'L', 'asagi')[0] + 18, H.elYeri('hikmet', hp, 'L', 'asagi')[1] - 80];
  const hOku = [H.elYeri('hikmet', hp, 'L', 'gogus')[0] + 30, H.elYeri('hikmet', hp, 'L', 'gogus')[1] + 6];
  let hR = kar(hAs, hOku, ok.hikM);
  if (ok.hikM > 0.3) { hp.head.look = [0.18, 0.42]; hp.expr = IF.ciddi; }
  if (id === 'oda') hp.head.look = t < tm.bes ? bak('hikmet', hp, KUM) : [0.05, 0.05];
  let hGos = 0;
  if (id === 'hik') { hp.expr = IF.telas; hp.head.look = t < tm.okuyun ? bak('hikmet', hp, KUM) : [0.4, 0.1]; hGos = pIn(t, tm.h2 - 0.05, tm.okuyun - 0.05, 0.3); }
  if (hGos > 0.01) hO.R = [[KUM[0] - 70, KUM[1] - 230], hGos, 'A'];   // kum saatini gösterir
  if (sayacta) { hp.expr = IF.dusun; hp.head.look = t < tm.sayac + 5 ? bak('hikmet', hp, KUM) : [0.1, 0.42]; }

  // ——— Defne (sağ elde beyaz, sol elde sarı kart) ———
  const dp = H.kisi('defne', { x: xs('defne'), y: YY.defne, expr: IF.merak, ...POZ.dur, head: { tilt: 0, look: [-0.1, 0.1] } });
  dinle('defne', dp);
  const dO = { heads };
  const dAs = side => { const e = H.elYeri('defne', dp, side, 'asagi'); return [e[0] + (side === 'L' ? 18 : -18), e[1] - 70]; };
  const dOku = side => { const g = H.elYeri('defne', dp, side, 'gogus'); return [g[0] + (side === 'L' ? 30 : -30), g[1] + 6]; };
  let dR = kar(dAs('R'), dOku('R'), ok.defB), dL = kar(dAs('L'), dOku('L'), ok.defY);
  if (ok.defB > 0.3) { dp.head.look = [-0.18, 0.42]; dp.expr = IF.ciddi; }
  if (ok.defY > 0.3) { dp.head.look = [0.18, 0.42]; dp.expr = IF.ciddi; }
  if (id === 'defne') {   // "her kapının üstünde bir not": iki kartı birden kaldırır; "hepsi doğru"da indirir
    const u = pIn(t, tm.not - 0.4, tm.hepsi + 0.1, 0.32);
    dR = kar(dR, [dOku('R')[0] - 10, dOku('R')[1] - 20], u); dL = kar(dL, [dOku('L')[0] + 10, dOku('L')[1] - 20], u);
    dp.head.look = t < tm.not - 0.4 ? [-0.25, 0.1] : [0.0, 0.15]; dp.expr = IF.emin;
  }
  if (sayacta) {
    dp.expr = IF.dusun; dp.head.look = [-0.12 + 0.2 * Math.sin(TAU * (t - tm.sayac) / 4.5), 0.08];
    dp.head.look[1] = 0.3 + 0.12 * Math.sin(TAU * (t - tm.sayac) / 3.7);   // iki kartı arasında gezinir
  }
  if (id === 'buldum') { dp.expr = IF.gulus; dp.head.look = [0, -0.1]; }   // kart kaldırmaz (hiçbir renk öne çıkmaz)
  dp.y -= H.buldumHop(t, tm.buldum, 50);
  dO.R = [dR, 1, 'A']; dO.L = [dL, 1, 'A'];

  // ——— Kerem (konuşmaz; el feneri) ———
  const kp = H.kisi('genc', { x: xs('kerem'), y: YY.kerem, expr: IF.sakin, ...POZ.dur, head: { tilt: 0, look: [-0.3, 0.05] } });
  dinle('kerem', kp);
  const kO = { heads, sessiz: true };
  const kEl = H.elYeri('genc', kp, 'R', 'asagi');
  kO.R = [[kEl[0] - 10, kEl[1] - 30], 1, 'A'];
  let kSay = 0;
  if (sayacta) {   // parmaklarıyla sayar (kart saymaz; kendi kendine düşünür)
    kp.expr = IF.dusun; kp.head.look = [-0.05, 0.25];
    kSay = pIn(t, tm.sayac + 2.0, tm.sayac + 8.6, 0.35);
    if (kSay > 0.01) kO.L = [kar(H.elYeri('genc', kp, 'L', 'asagi'), H.elYeri('genc', kp, 'L', 'gogus'), kSay), 1, 'A'];
  }

  // ——— Çizim (arkadan öne: Necmi, Hikmet, sehpa + kum saati, Defne, Kerem) ———
  const nc = oyna(K, t, tlD, 'necmi', np, { heads, R: [nR, 1, 'A'], L: [nL, 1, 'A'] });
  notKart(K, 'kirmizi', [nc.handR[0] + 4, nc.handR[1] - 26], -0.06 + 0.06 * ok.necK); nc.tut('R');
  notKart(K, 'siyah', [nc.handL[0] - 4, nc.handL[1] - 26], 0.08 - 0.08 * ok.necS); nc.tut('L');
  hO.L = [hR, 1, 'A'];
  const dc = oyna(K, t, tlD, 'defne', dp, dO);
  notKart(K, 'beyaz', [dc.handR[0] + 4, dc.handR[1] - 26], -0.06 + 0.06 * ok.defB); dc.tut('R');
  notKart(K, 'sari', [dc.handL[0] - 4, dc.handL[1] - 26], 0.07 - 0.07 * ok.defY); dc.tut('L');
  const hc = oyna(K, t, tlD, 'hikmet', hp, hO);
  notKart(K, 'mavi', [hc.handL[0] - 4, hc.handL[1] - 26], 0.06 - 0.06 * ok.hikM); hc.tut('L');
  sehpa(K);                                            // sehpa ve kum saati önde (ikisinin arasında)
  const kumU = clamp01(0.08 + t / 70);
  kumSaati(K, kumDus, kumU, t, t >= tm.koy);
  if (hL > 0.5) hc.tut('R');
  if (hGos > 0.6) hc.isaret('R', [KUM[0] - 10, KUM[1] - 120]);
  const kc = oyna(K, t, null, 'genc', kp, kO);
  fener(K, kc.handR, 0.1); kc.tut('R');
  if (kSay > 0.6) kc.parmak('L', clamp01((t - tm.sayac - 2.4) / 5) * 5, { toplam: 5, yon: -Math.PI / 2 - 0.3 });
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem('defne', dp, 'head'), { son: tm.proof, k: dp.s / 245 });
}
