// Bölüm 109 · KIRIK VAZO (v4 "hikâye" dili, mantık bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_109_v5.md).
// Kitaptaki "Antik Heykeller"in düzeneğinden uyarlama (metin, ad, çizim alınmadı).
// Logline: Hikmet Bey'in dedesinden kalan vazo sabah paramparça bulunur. Gece binada dört kişi vardı: İsmet, Gülten Abla,
// Rıfat, Cemal. Dördü de birer söz söyler; Hikmet Bey: "Dördünden yalnız biri doğru söylüyor." Soru: vazoyu kim kırdı?
// İfadeler söylendikçe ekranın alt yarısındaki panoya konuşanın adıyla yazılır, sayaç boyunca hepsi okunur.
// Cevap (arşiv, kesilir): İsmet. Cevap olan İsmet tek başına plan almaz, sayaçta kadrajda değildir; masum ve sevimli çizilir.
// İsmet 108'deki kartın aynısıdır. Gülten Abla Defne'nin, Rıfat ve Cemal Kerem'in (genc) kartından bu dosyada türetilir;
// cast.js'e dokunulmaz. Her kare t'nin saf fonksiyonudur; Math.random yok.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Yan karakterler (kadroya eklenmez) ═══════════════════════════
const IS = 'b109_ismet', GU = 'b109_gulten', RI = 'b109_rifat', CE = 'b109_cemal';
if (!H.CARDS[IS]) {
  const g = H.CARDS.genc, d = H.CARDS.defne;
  // İsmet: ofisin çaycısı (104/108'deki kartın aynısı). Kısa boylu, yuvarlak yüzlü, iri gözlü; düz yana taranmış saç, kalın
  // bıyık, beyaz ceket, kırmızı papyon. (4 Ara) b104_ismet'e eşlendi. Rıfat (uzun ince, lacivert takım) ve Cemal (iri, lacivert
  // yelek) da bıyıklı; İsmet kısa boyu ve beyaz ceketiyle ayrılır.
  H.CARDS[IS] = {
    ...g, key: IS, name: 'İsmet', role: 'çaycı (yan karakter)', seed: 1081,
    head: { w: 0.98, h: 1.0, ear: 0.13 }, neck: 0.06,
    torso: { ...g.torso, len: 0.88, shoulder: 0.64, hip: 0.62, depth: 0.46, belly: 0.1, color: '#F4F1EA', shade: '#D8D2C4' },
    arm: { ...g.arm, upper: 0.42, lower: 0.4, w: 0.17, color: '#F4F1EA', shade: '#D8D2C4' },
    leg: { ...g.leg, upper: 0.44, lower: 0.42, color: '#2E2F33', shade: '#222326' },
    shoe: { ...g.shoe, color: '#2A1E17' },
    skin: '#E2AC80', skinShade: '#C99268', hair: '#2A1F1A',
    eyes: { gap: 0.34, w: 0.21, h: 0.26, y: 0.04 },
    features: ['jacket', 'hairSlick', 'mustacheThick'],
  };
  // Gülten Abla: temizlikçi, ellilerinde. Topuzlu kır kestane saç, mavi iş önlüğü, lacivert etek; tıknaz. Siluet: topuz + geniş kalça + paspas.
  H.CARDS[GU] = {
    ...d, key: GU, name: 'Gülten Abla', role: 'temizlikçi (yan karakter)', seed: 1091,
    head: { w: 0.98, h: 1.0, ear: 0.11 }, neck: 0.05,
    torso: { ...d.torso, len: 0.82, shoulder: 0.68, hip: 0.78, depth: 0.5, belly: 0.14, color: '#5B93A6', shade: '#477889' },
    arm: { ...d.arm, w: 0.18, color: '#5B93A6', shade: '#477889' },
    leg: { ...d.leg, upper: 0.4, lower: 0.38, color: '#34404C', shade: '#28313A' },
    shoe: { ...d.shoe, color: '#3A2A24' },
    skin: '#E0A982', skinShade: '#C68F69', hair: '#7A6252',
    eyes: { ...d.eyes, w: 0.19, h: 0.23, lid: 0.18 },
    features: ['cardigan', 'skirt', 'bun', 'greyTemples'],
  };
  // Rıfat: şirketin şoförü. Uzun ince; geriye taranmış siyah saç, kalın bıyık, lacivert takım, bordo kravat. Siluet: uzun + anahtarlık.
  H.CARDS[RI] = {
    ...g, key: RI, name: 'Rıfat', role: 'şoför (yan karakter)', seed: 1093,
    head: { w: 0.84, h: 1.02, ear: 0.12 },
    torso: { ...g.torso, shoulder: 0.66, hip: 0.54, color: '#33415A', shade: '#283447' },
    arm: { ...g.arm, color: '#33415A', shade: '#283447' },
    leg: { ...g.leg, color: '#2B3446', shade: '#212838' },
    shoe: { ...g.shoe, color: '#1F1A17' },
    skin: '#C99470', skinShade: '#AE7B58', hair: '#1E1A18',
    features: ['suit', 'tie', 'hairSlick', 'mustacheThick'],
  };
  // Cemal: gece güvenlikçisi. İri yapılı, geniş omuzlu; tepesi açık, kalın bıyık; lacivert yelek (sarı şerit), açık mavi gömlek. Siluet: geniş + fener.
  H.CARDS[CE] = {
    ...g, key: CE, name: 'Cemal', role: 'güvenlikçi (yan karakter)', seed: 1097,
    head: { w: 0.96, h: 1.0, ear: 0.13 }, neck: 0.04,
    torso: { ...g.torso, len: 0.9, shoulder: 0.86, hip: 0.72, depth: 0.56, belly: 0.16, color: '#2F3B4A', shade: '#25303C' },
    arm: { ...g.arm, upper: 0.42, lower: 0.4, w: 0.21, color: '#9DB8CC', shade: '#829EB2' },
    leg: { ...g.leg, upper: 0.42, lower: 0.4, w: 0.22, color: '#2A2F38', shade: '#20242B' },
    shoe: { ...g.shoe, color: '#1F1A17' },
    skin: '#D19A72', skinShade: '#B68057', hair: '#3A2E28',
    features: ['vest', 'baldSides', 'mustacheThick'],
  };
}
const SC = { hikmet: 250, defne: 245, [IS]: 222, [GU]: 228, [RI]: 240, [CE]: 240 };

// ═══════════════════════════ Ölçüler (dünya) ═══════════════════════════
const ODA = 'b109_oda';
const X = { kaide: 120, hikmet: 330, defne: 545, rifat: 780, gulten: 990, ismet: 1200, cemal: 1415 };
const Y = 1500;
const KAIDE = { x: 120, ust: 1190, w: 150 };
const PEN = { x: 1150, y: 690, w: 300, h: 420 };
// Kameralar [zoom, cx, cy]. Kart 300–≈485 px: saç tepeleri ≥ 515 px; yüzler panonun (≈ 860 px) üstünde.
const KAM = {
  vazo: [1.24, 330, 1110],
  sira: [1.0, 1100, 1160],
  hik: [1.36, 430, 1080],
  si: [1.24, 1095, 1161],
  sg: [1.0, 885, 1186],
  sc: [1.24, 1308, 1154],
  sr: [1.26, 800, 1096],
  ikili: [1.24, 440, 1120],
  buldum: [1.5, 545, 1090],
};
const KAY = {
  vazo: { rifat: 500, gulten: 500, ismet: 500, cemal: 500 },
  hik: { rifat: 500, gulten: 500, ismet: 500, cemal: 500 },
  ikili: { rifat: 500, gulten: 500, ismet: 500, cemal: 500 },
  buldum: { rifat: 500, gulten: 500, ismet: 500, cemal: 500 },
  sira: { hikmet: -500, defne: -500 },
  si: { hikmet: -500, defne: -500, rifat: -400, cemal: 400 },
  sg: { hikmet: -500, defne: -500, rifat: -600, ismet: 600, cemal: 600 },
  sc: { hikmet: -500, defne: -500, gulten: -500, rifat: -500 },
  sr: { hikmet: -500, defne: -500, gulten: 700, ismet: 700, cemal: 700 },
};

const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  ciddi: { brow: 0.02, browTilt: 0.12, eye: 1.0, pupil: 1, curve: 0.04, open: 0, w: 0.9 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  emin: { brow: -0.02, browTilt: 0.18, eye: 0.95, pupil: 1, curve: 0.24, open: 0, w: 0.9 },
  sakin: { brow: 0.03, browTilt: -0.04, eye: 1.0, pupil: 1, curve: 0.16, open: 0, w: 0.9 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  uzgun: { brow: 0.08, browTilt: -0.3, eye: 0.95, pupil: 1, curve: -0.12, open: 0, w: 0.85 },
  kizgin: { brow: -0.04, browTilt: 0.32, eye: 0.95, pupil: 1, curve: -0.08, open: 0, w: 0.85 },
  sevimli: { brow: 0.06, browTilt: -0.12, eye: 1.1, pupil: 0.9, curve: 0.34, open: 0, w: 0.9 },
  sasir: { brow: 0.11, browTilt: -0.07, eye: 1.24, pupil: 0.8, curve: 0.0, open: 0, w: 0.7 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
};

// ═══════════════════════════ İfade panosu (ekran) ═══════════════════════════
// Her ifade söylenirken panoya konuşanın adıyla yazılır (o satırın altyazısıdır) ve yerinde kalır. Boş satırlar baştan soluk
// çizgili durur; yazı geldiği yerde kalır (okunurken kaymaz, ölçeklenmez). Her satır 44 px. (108 ile aynı pano.)
const PANO = { x0: 62, x1: 1018, tx0: 98, tx1: 914, boy: 44, lh: 50, lhK: 76, rp: 6, gap: 6, pad: 12, alt: 1418 };
function panoDuzen(ctx, rows) {
  const Wd = PANO.tx1 - PANO.tx0;
  const out = rows.map(r => {
    const tok = [{ s: r.ad + ':', b: true }, ...r.metin.split(' ').map(s => ({ s }))];
    const lines = []; let cur = [], x = 0;
    ctx.font = `800 ${PANO.boy}px Rubik`; const sp = ctx.measureText(' ').width;
    for (const k of tok) {
      ctx.font = `${k.b ? 900 : 700} ${PANO.boy}px Rubik`; const w = ctx.measureText(k.s).width;
      if (cur.length && !(r.birlik && cur[cur.length - 1].s === r.birlik[0] && k.s === r.birlik[1]) && x + sp + w > Wd) { lines.push(cur); cur = []; x = 0; }
      const px = cur.length ? x + sp : 0; cur.push({ ...k, x: px }); x = px + w;
    }
    lines.push(cur);
    const lh = r.kural ? PANO.lhK : PANO.lh;
    return { ...r, lines, lh, h: lines.length * lh + 2 * PANO.rp };
  });
  const top = PANO.alt - (2 * PANO.pad + out.reduce((a, r) => a + r.h, 0) + PANO.gap * (out.length - 1));
  let y = top + PANO.pad; for (const r of out) { r.y = y; y += r.h + PANO.gap; }
  const kr = out.find(r => r.kural), ln = kr.lines[kr.lines.length - 1], son = ln[ln.length - 1];
  ctx.font = `${son.b ? 900 : 700} ${PANO.boy}px Rubik`;
  const sayacYer = [PANO.tx0 + son.x + ctx.measureText(son.s).width, kr.y + PANO.rp + (kr.lines.length - 1) * kr.lh + PANO.lh * 0.76 - 15];
  return { rows: out, top, sayacYer };
}
function panoCiz(K, t, P) {
  const { ctx } = K;
  K.rect(PANO.x0 + 8, P.top + 10, PANO.x1 - PANO.x0, PANO.alt - P.top, INK, 0, 22);
  K.rect(PANO.x0, P.top, PANO.x1 - PANO.x0, PANO.alt - P.top, '#FBF6EA', LW, 22);
  for (const r of P.rows) {
    const a = ease.enter(seg(t, r.t0 - 0.16, 0.14));
    const base = i => r.y + PANO.rp + i * r.lh + PANO.lh * 0.76 + (r.kural ? (r.lh - PANO.lh) / 2 : 0);
    if (a < 1) for (let i = 0; i < r.lines.length; i++) K.line(PANO.tx0, base(i) + 8, PANO.tx1, base(i) + 8, 3, '#E3D8C4');
    if (a <= 0) continue;
    ctx.save(); ctx.globalAlpha = a;
    const akt = r.kural ? 0 : clamp01(Math.min(seg(t, r.t0 - 0.16, 0.14), 1 - seg(t, r.t1 + 0.3, 0.3)));
    const zemin = r.kural ? '#F6D8CC' : H.mixHex('#FBF6EA', '#F5DF9C', akt);
    if (r.kural || akt > 0.01) K.rect(PANO.x0 + 12, r.y, PANO.x1 - PANO.x0 - 24, r.h, zemin, 0, 14);
    r.lines.forEach((ln, i) => { for (const k of ln) K.text(k.s, PANO.tx0 + k.x, base(i), PANO.boy, k.b ? r.renk : INK, k.b ? 900 : 700, 'left'); });
    ctx.restore();
  }
}
// "SEN DE DÜŞÜN!" sayacı: kural satırında, yazının bittiği yerin sağında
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
// Çini desenli parça (mavi-beyaz). Yerel koordinatlı çokgen + desen şeritleri; c merkez, k ölçek, rot açı
const PARCA = [
  [[-60, -40], [52, -52], [66, 18], [10, 50], [-54, 30]],
  [[-40, -26], [44, -20], [30, 26], [-30, 30]],
  [[-30, -30], [34, -10], [12, 30], [-28, 18]],
  [[-24, -16], [26, -20], [20, 16], [-18, 20]],
];
function parca(K, i, c, k, rot) {
  const { ctx } = K; ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(rot); ctx.scale(k, k);
  const pts = PARCA[i % PARCA.length];
  K.poly(pts, '#F4F1EA', LW / k * 0.7);
  ctx.save(); K.path(pts); ctx.clip();
  K.line(-80, -10, 80, -22, 12, '#2F5E9E'); K.line(-80, 14, 80, 2, 5, '#2F5E9E');
  K.circ(-8, -30, 9, '#2F5E9E', 0); K.circ(24, 22, 7, '#C9A24A', 0);
  ctx.restore(); K.poly(pts, null, LW / k * 0.7);
  ctx.restore();
}
function kaide(K) {   // vazonun durduğu ahşap kaide; üstünde kırık dip parçası
  const { x, ust, w } = KAIDE;
  K.rect(x - w / 2 - 14, ust - 18, w + 28, 26, '#9C6A3C', LW, 6);
  K.rect(x - w / 2, ust + 8, w, 1500 - ust - 8, '#7A4E2C', LW, 0);
  K.rect(x - w / 2 + 18, ust + 40, w - 36, 200, '#8E5E36', LW * 0.6, 6);
  // kırık dip: alt kısım duruyor, üst kenarı tırtıklı
  K.poly([[x - 46, ust - 18], [x - 50, ust - 70], [x - 26, ust - 56], [x - 10, ust - 84], [x + 12, ust - 60], [x + 30, ust - 78], [x + 50, ust - 62], [x + 46, ust - 18]], '#F4F1EA', LW);
  K.line(x - 48, ust - 40, x + 48, ust - 40, 10, '#2F5E9E');
}
function yerParcalari(K) {   // yerde dağılmış parçalar
  const L = [[x => x - 40, 1480, 0, 0.9, 0.3], [x => x + 90, 1490, 1, 0.8, -0.5], [x => x + 180, 1470, 2, 0.7, 0.9], [x => x - 110, 1486, 3, 0.9, 1.6], [x => x + 260, 1492, 3, 0.6, 2.2]];
  for (const [fx, y, i, k, r] of L) parca(K, i, [fx(KAIDE.x), y], k, r);
}
function cayBardak(K, [x, y], k = 1) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  K.ell(0, 0, 26, 5, '#E9E2D0', LW * 0.5);
  ctx.beginPath(); ctx.moveTo(-13, -50); ctx.quadraticCurveTo(-4, -30, -11, -4); ctx.lineTo(11, -4); ctx.quadraticCurveTo(4, -30, 13, -50); ctx.closePath();
  K.fs('rgba(240,246,244,0.9)', LW * 0.5);
  ctx.beginPath(); ctx.moveTo(-10, -40); ctx.quadraticCurveTo(-4, -28, -10, -6); ctx.lineTo(10, -6); ctx.quadraticCurveTo(4, -28, 10, -40); ctx.closePath();
  ctx.fillStyle = '#B5482A'; ctx.fill(); ctx.restore();
}
function tepsi(K, c, t) {
  K.ell(c[0], c[1] + 4, 96, 16, '#B8BFC2', LW * 0.8);
  K.ell(c[0], c[1], 88, 12, '#D9DEE0', LW * 0.5);
  cayBardak(K, [c[0] - 34, c[1] - 2], 0.85); cayBardak(K, [c[0] + 32, c[1] - 2], 0.85);
  H.buhar(K, c[0] - 34, c[1] - 48, t, { k: 0.55, n: 2, periyot: 2.1, renk: '#FFFFFF' });
}
function paspas(K, el, ust) {   // sap elden yukarı ve aşağı; alt uçta paspas başı (zemine değer)
  const alt = [el[0] + 18, 1488], tep = [el[0] - 4, ust];
  K.line(tep[0], tep[1], alt[0], alt[1] - 20, 13, INK); K.line(tep[0], tep[1], alt[0], alt[1] - 20, 7, '#C9A24A');
  K.rect(alt[0] - 60, alt[1] - 26, 120, 26, '#D9603F', LW * 0.8, 6);
  for (let i = 0; i < 6; i++) K.line(alt[0] - 50 + i * 20, alt[1] - 2, alt[0] - 54 + i * 20, alt[1] + 10, 6, '#E9E2D0');
}
function kova(K, x) {
  K.poly([[x - 50, 1400], [x + 50, 1400], [x + 40, 1500], [x - 40, 1500]], '#E7C46A', LW);
  K.ell(x, 1400, 50, 10, '#7FB2C4', LW * 0.7);
}
function anahtar(K, el, t, sal) {   // parmakta sallanan anahtarlık (döngü)
  const a = 0.5 * Math.sin(TAU * t / 0.9) * sal + 0.25;
  const h = [el[0] + Math.sin(a) * 40, el[1] + Math.cos(a) * 40];
  K.circ(el[0], el[1] + 4, 13, null, 5);
  K.line(el[0], el[1] + 14, h[0], h[1], 4, INK);
  K.rect(h[0] - 12, h[1] - 4, 24, 46, '#C9A24A', 3, 4); K.rect(h[0] + 12, h[1] + 4, 32, 20, '#2F3338', 3, 6);
}
function fener(K, el) {   // el feneri (kapalı)
  K.rect(el[0] - 14, el[1] - 10, 28, 76, '#3A3F45', LW * 0.7, 6);
  K.rect(el[0] - 20, el[1] + 60, 40, 26, '#5A6168', LW * 0.7, 5);
  K.ell(el[0], el[1] + 88, 16, 5, '#F2E7B8', LW * 0.5);
}

// ═══════════════════════════ Mekân: Hikmet Bey'in odası, sabah ═══════════════════════════
M.mekanEkle(ODA, {
  gen: [-700, 2200], dongu: ['pencerede martı', 'duvar saati', 'çaydan buhar'],
  kadraj: { vazo: KAM.vazo },
  arka(K, t, { isik }) {
    M.oda(K, { x0: -800, x1: 2400, isik, duvar: 'duz', zemin: 'karo' });
    M.pencere(K, PEN.x, PEN.y, PEN.w, PEN.h, { isik, t, manzara: 'istanbul', marti: true, gunes: 0.25 });
    M.duvarSaati(K, 700, 780, 50, 8.75 + t / 3600, t);
    // vazonun eski yeri: duvarda soluk iz yok; arkada kitaplık
    K.rect(-330, 820, 300, 680, '#8C5A33', LW, 6);
    for (let i = 0; i < 4; i++) { K.line(-320, 980 + i * 150, -40, 980 + i * 150, 8, INK); for (let j = 0; j < 6; j++) K.rect(-306 + j * 44, 900 + i * 150 - (j % 3) * 8, 34, 72 + (j % 3) * 8, ['#D9603F', '#2F7F7A', '#E7C46A', '#9FC9C2'][(i + j) % 4], LW * 0.5, 3); }
  },
});

const KEY = { hikmet: 'hikmet', defne: 'defne', rifat: RI, gulten: GU, ismet: IS, cemal: CE };
const PANO_UST = 857, KART_ALT = 528;
function yuzKam(ks, kay, zmax, dx = 0) {
  let top = 1e9, chin = -1e9, x0 = 1e9, x1 = -1e9;
  for (const k of ks) {
    const key = KEY[k], p = H.kisi(key, { x: X[k] + (kay[k] || 0), y: Y, s: SC[key], ...POZ.dur }), h = H.eklem(key, p, 'head');
    top = Math.min(top, h[1] - 0.66 * p.s); chin = Math.max(chin, h[1] + 0.52 * p.s); x0 = Math.min(x0, h[0]); x1 = Math.max(x1, h[0]);
  }
  const z = Math.min(zmax, (PANO_UST - 18 - KART_ALT) / (chin - top));
  return [+z.toFixed(3), (x0 + x1) / 2 + dx, Math.round(top + (960 - KART_ALT) / z)];
}

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05, cevap: T('d3>') + 0.15,
    h1: T('h1'), kim: T('h1:3'), aksam: T('h1:5'), param: T('h1:8'), h1s: T('h1>'),
    d1: T('d1'), ismet: T('d1:6'), gulten: T('d1:7'), rifat: T('d1:9'), cemal: T('d1:11'), d1s: T('d1>'),
    h2: T('h2'), teker: T('h2:2'), h2s: T('h2>'),
    i1: T('i1'), i1s: T('i1>'), g1: T('g1'), gordum: T('g1:4'), g1s: T('g1>'),
    c1: T('c1'), gulten2: T('c1:2'), c1s: T('c1>'), r1: T('r1'), yalanci: T('r1:4'), r1s: T('r1>'),
    h3: T('h3'), h3s: T('h3>'),
  };
  tm.siraKes = tm.d1 - 0.12; tm.hikKes = tm.h2 - 0.12;
  tm.iKes = tm.i1 - 0.3; tm.gKes = tm.g1 - 0.3; tm.cKes = tm.c1 - 0.3; tm.rKes = tm.r1 - 0.3; tm.kKes = tm.h3 - 0.3;
  tm.sayac = cd0;
  // Pano planları: kadraj iskeletten hesaplanır (saç tepesi ≥ 528 px, çene panonun ≈ 18 px üstünde)
  const KAMp = { si: yuzKam(['gulten', 'ismet'], KAY.si, 1.4), sg: yuzKam(['gulten'], KAY.sg, 1.3, -70), sc: yuzKam(['ismet', 'cemal'], KAY.sc, 1.4), sr: yuzKam(['rifat'], KAY.sr, 1.3, 40) };
  const ile = (k, f = 1.02) => [k[0] * f, k[1], k[2]];
  const film = H.sahneler([
    { id: 'vazo', t0: 0, cam: [[0, ...KAM.vazo], [tm.siraKes - 0.1, 1.29, 318, 1112]] },
    { id: 'sira', t0: tm.siraKes, cam: [[0, ...KAM.sira], [tm.hikKes - 0.1, 1.03, 1100, 1158]] },
    { id: 'hik', t0: tm.hikKes, cam: [[0, ...KAM.hik], [tm.iKes - 0.1, 1.39, 436, 1078]] },
    { id: 'si', t0: tm.iKes, pano: true, cam: [[0, ...KAMp.si], [tm.gKes - 0.1, ...ile(KAMp.si)]] },
    { id: 'sg', t0: tm.gKes, pano: true, cam: [[0, ...KAMp.sg], [tm.cKes - 0.1, ...ile(KAMp.sg)]] },
    { id: 'sc', t0: tm.cKes, pano: true, cam: [[0, ...KAMp.sc], [tm.rKes - 0.1, ...ile(KAMp.sc)]] },
    { id: 'sr', t0: tm.rKes, pano: true, cam: [[0, ...KAMp.sr], [tm.kKes - 0.1, ...ile(KAMp.sr)]] },
    { id: 'ikili', t0: tm.kKes, pano: true, cam: [[0, ...KAM.ikili]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...KAM.buldum]] },
    { id: 'cevap', t0: tm.cevap, cam: [[0, ...KAM.sira], [tm.end - 0.2, 1.03, 1100, 1158]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef|sert kesme sayısı/.test(w)) console.error('sahne uyarısı: ' + w);
  const KIM = { i1: IS, g1: GU, c1: CE, r1: RI };
  const kim = l => KIM[l.id] ? { ...l, who: KIM[l.id] } : l;
  const PANOID = ['i1', 'g1', 'c1', 'r1', 'h3'];
  const kis = { h1: tm.siraKes, d1: tm.hikKes };
  const tlS = { ...tl, lines: tl.lines.filter(l => !PANOID.includes(l.id)).map(l => kis[l.id] ? { ...l, t1: Math.min(l.t1, kis[l.id] + 2) } : l) };
  const tlA = { ...tl, lines: [] };
  const tlD = { ...tl, lines: tl.lines.map(kim) };
  const L = id => tl.lines.find(l => l.id === id);
  const rows = [
    { id: 'i1', ad: 'İsmet', renk: '#B5482A', metin: 'Vazoyu kıran ben değilim.' },
    { id: 'g1', ad: 'Gülten Abla', renk: '#2A7069', metin: 'Rıfat kırdı; gece onu gördüm.' },
    { id: 'c1', ad: 'Cemal', renk: '#3E5A8A', metin: "Hayır, kıran Gülten Abla'nın kendisi.", birlik: ['Gülten', "Abla'nın"] },
    { id: 'r1', ad: 'Rıfat', renk: '#8A6414', metin: 'Gülten Abla koca bir yalancı!', birlik: ['Gülten', 'Abla'] },
    { id: 'h3', ad: 'Hikmet', renk: '#8E2A2E', metin: 'Dördünden yalnız biri doğru söylüyor.', kural: true },
  ].map(r => ({ ...r, t0: L(r.id).t0, t1: L(r.id).t1 }));
  return { tm, film, tlS, tlA, tlD, rows };
}

// ═══════════════════════════ draw ═══════════════════════════
let PANO_CACHE = null;
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.008,
  kamera(cam, t, B) {
    const { tm } = S;
    if (B.sc.id === 'ikili' && t >= tm.sayac) {   // sayaç: Hikmet Bey ile Defne'ye doğrusal itme
      const u = clamp01((t - tm.sayac) / (tm.buldum - tm.sayac));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(1.24), Math.log(1.32), u)), cx: lerp(440, 445, u), cy: lerp(1120, 1104, u) });
    }
    // (4 Ara, hareket kapısı) pano planlarında yüz şeridi panonun üstünde dar kalır: bekleyiş boyunca doğrusal itme
    if (B.sc.pano && ITME[B.sc.id]) { const [z, dx, o] = ITME[B.sc.id]; itme(cam, clamp01(B.sc.lt / (B.sc.t1 - B.sc.t0)), z, dx, o); }
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S;
    if (!PANO_CACHE) PANO_CACHE = panoDuzen(K.ctx, S.rows);
    const P = PANO_CACHE;
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (YA0 - 185 - 960) / B.cam.zoom]; }
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    if (B.sc.pano) { panoCiz(K, t, P); sayac(K, t, tm.cd, P.sayacYer, { dur: ep.cdSure || 10 }); }
    if (t < tm.end) H.altyazi(K, S.tlS, t, B.cam, kb, { y: YA0, split: { h1: 5, d1: 6, h2: 2, d3: 1, d4: 5 } });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});
const YA0 = 1240;
// (4 Ara) Bekleyişte doğrusal itme: plan boyunca zoom ×(1 + z (u − o)); başların üst hizası (ekran y = ay) sabit kalır,
// yüzler panoya doğru büyür, kartın altına girmez. dx: plan boyunca dünya px yana kayma. o = 0: plan asıl kadrajla başlar;
// o = 0,5: asıl kadraj planın ortasında; o = 1: plan biraz genişten başlar, asıl kadrajda biter (kenardaki yüz kesilmez).
// Pano ve sayaç ekran uzayında, kıpırdamaz.
const ITME = { si: [0.08, 40], sg: [0.08, 40], sc: [0.08, 40], sr: [0.08, 40], ikili: [0.08, 0] };
function itme(cam, u, z, dx = 0, o = 0, ax = 540, ay = 540) {
  const z0 = cam.zoom, z1 = z0 * (1 + z * (u - o)), wx = cam.cx + (ax - 540) / z0, wy = cam.cy + (ay - 960) / z0;
  cam.zoom = z1; cam.cx = wx - (ax - 540) / z1 + dx * (u - o); cam.cy = wy - (ay - 960) / z1;
}

// ═══════════════════════════ Dünya ═══════════════════════════
const bak = (k, p, q) => { const h = H.eklem(k, p, 'head'); return [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / 420))]; };

function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tlD = S.tlD;
  M.mekanCiz(K, ODA, 'arka', t, { isik: M.ISIK.sabah });
  const kay = KAY[id] || {};
  const yer = k => X[k] + (kay[k] || 0);
  const sayacta = t >= tm.sayac && t < tm.buldum - 0.05;
  const HEAD = k => [yer(k), Y - 640];
  const SIRA = [(yer('rifat') + yer('cemal')) / 2, 880];
  const YER = [KAIDE.x + 80, 1480];

  // ——— Hikmet (elinde büyük bir parça) ———
  const hp = H.kisi('hikmet', { x: yer('hikmet'), y: Y, expr: IF.uzgun, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const hO = { heads };
  const PAR = H.elYeri('hikmet', hp, 'R', 'gogus'); PAR[0] -= 20; PAR[1] -= 10;
  hO.R = [PAR, 1, 'A'];
  hp.head.look = [0.05, 0.4];
  let hGos = 0;
  if (id === 'vazo') { hp.head.look = t < tm.aksam ? [0.0, 0.45] : bak('hikmet', hp, YER); hp.expr = t < tm.kim ? IF.uzgun : IF.kizgin; }
  if (id === 'hik') { hp.expr = IF.kizgin; hp.head.look = [0.7, 0.05]; hGos = pIn(t, tm.h2 - 0.05, tm.h2s + 0.2, 0.3); }
  if (id === 'ikili') { hp.expr = t < tm.sayac ? IF.ciddi : IF.dusun; hp.head.look = t < tm.sayac ? bak('hikmet', hp, HEAD('defne')) : [0.05 + 0.15 * Math.sin(TAU * (t - tm.sayac) / 6), 0.42]; }
  if (hGos > 0.01) hO.L = [kar(H.elYeri('hikmet', hp, 'L', 'gogus'), H.elYeri('hikmet', hp, 'L', 'yan'), 0.55), hGos, 'B'];   // açık avuç: "anlatın"

  // ——— Defne ———
  const dp = H.kisi('defne', { x: yer('defne'), y: Y, expr: IF.merak, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const dO = { heads };
  dp.head.look = bak('defne', dp, t < tm.d1 ? PAR : SIRA);
  if (id === 'vazo') dp.expr = IF.sasir;
  if (id === 'ikili') {
    dp.expr = IF.dusun; dp.head.look = bak('defne', dp, HEAD('hikmet'));
    if (sayacta) { dp.head.look = [-0.1 + 0.2 * Math.sin(TAU * (t - tm.sayac) / 4.5), 0.1]; dO.R = [[dp.x + 0.43 * dp.s, H.eklem('defne', dp, 'head')[1] + 0.42 * dp.s], pIn(t, tm.sayac + 1.0, tm.sayac + 8.2, 0.35), 'B']; }
  }
  if (id === 'buldum') { dp.expr = IF.gulus; dp.head.look = [0, -0.1]; dO.R = [H.elYeri('defne', dp, 'R', 'yukari'), W(t, tm.buldum - 0.05, 0.25), 'B']; }
  dp.y -= H.buldumHop(t, tm.buldum, 50);

  // ——— Rıfat (anahtarlık) ———
  const rp = H.kisi(RI, { x: yer('rifat'), y: Y, s: SC[RI], expr: IF.sakin, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const rO = { heads };
  rp.head.look = [-0.4, 0.05];
  const rEl = H.elYeri(RI, rp, 'R', 'gogus');
  rO.R = [[rEl[0] + 30, rEl[1] + 40], 1, 'A'];
  let rGos = 0;
  if (id === 'sg') { rp.expr = t > tm.g1 + 0.2 ? IF.sasir : IF.sakin; rp.head.look = bak(RI, rp, HEAD('gulten')); }
  if (id === 'sr') { rp.expr = IF.kizgin; rp.head.look = bak(RI, rp, HEAD('gulten')); rGos = pIn(t, tm.r1 + 0.05, tm.r1s + 0.3, 0.3); }
  if (rGos > 0.01) rO.R = [kar([rEl[0] + 30, rEl[1] + 40], [rp.x + 250, rp.y - 560], 0.9), 1, 'B'];
  if (id === 'sira' && t > tm.rifat - 0.2) rp.expr = IF.emin;

  // ——— Gülten Abla (paspas, kova) ———
  const gp = H.kisi(GU, { x: yer('gulten'), y: Y, s: SC[GU], expr: IF.sakin, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const gO = { heads };
  gp.head.look = [-0.3, 0.05];
  const gEl = [gp.x + 120, gp.y - 0.98 * gp.s];
  gO.R = [gEl, 1, 'A'];
  let gGos = 0;
  if (id === 'sg') { gp.expr = IF.emin; gp.head.look = bak(GU, gp, HEAD('rifat')); gGos = pIn(t, tm.g1 + 0.05, tm.g1s + 0.3, 0.3); }
  if (id === 'si') gp.head.look = bak(GU, gp, HEAD('ismet'));
  if (id === 'sr') { gp.expr = t > tm.yalanci - 0.2 ? IF.sasir : IF.sakin; gp.head.look = bak(GU, gp, HEAD('rifat')); }
  if (gGos > 0.01) gO.L = [kar(H.elYeri(GU, gp, 'L', 'gogus'), [gp.x - 280, gp.y - 470], 0.85), gGos, 'B'];

  // ——— İsmet (çay tepsisi) ———
  const ip = H.kisi(IS, { x: yer('ismet'), y: Y, s: SC[IS], expr: IF.sevimli, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const iO = { heads };
  ip.head.look = [-0.35, 0.05];
  if (id === 'si') { ip.head.look = [-0.08, 0.05]; ip.head.tilt = -5; }
  if (id === 'sc') { ip.head.look = bak(IS, ip, HEAD('cemal')); }
  if (id === 'sira' && t > tm.ismet - 0.1 && t < tm.ismet + 0.9) H.onayla(ip, t, tm.ismet - 0.05, 1, 0.45);
  const elY = ip.y - 0.7 * ip.s, TEPSI = [ip.x, elY - 6];
  iO.L = [[TEPSI[0] - 78, TEPSI[1] + 4], 1, 'A']; iO.R = [[TEPSI[0] + 78, TEPSI[1] + 4], 1, 'A'];

  // ——— Cemal (fener) ———
  const cp = H.kisi(CE, { x: yer('cemal'), y: Y, s: SC[CE], expr: IF.ciddi, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const cO = { heads };
  cp.head.look = [-0.45, 0.05];
  const cEl = H.elYeri(CE, cp, 'R', 'asagi');
  cO.R = [[cEl[0] + 10, cEl[1] - 20], 1, 'A'];
  let cGos = 0;
  if (id === 'sc') { cp.expr = IF.kizgin; cp.head.look = [-0.7, 0.0]; cGos = pIn(t, tm.gulten2 - 0.3, tm.c1s + 0.3, 0.3); }
  if (cGos > 0.01) cO.L = [[cp.x - 0.62 * cp.s, cp.y - 0.92 * cp.s], cGos, 'B'];   // eli belde (yana işaret etmez: kol İsmet'in yüzüne binerdi)

  // ——— Çizim ———
  kaide(K); yerParcalari(K);
  const hc = oyna(K, t, tlD, 'hikmet', hp, hO);
  parca(K, 0, [hc.handR[0] - 24, hc.handR[1] - 44], 1.75, -0.25); hc.tut('R');
  const dc = oyna(K, t, tlD, 'defne', dp, dO);
  if (dO.R && id === 'ikili' && dO.R[1] > 0.6) dc.parmak('R', 1, { toplam: 1, yon: -Math.PI / 2 - 0.25, boy: 0.95 });
  const rc = oyna(K, t, tlD, RI, rp, rO);
  anahtar(K, rc.handR, t, 1); rc.tut('R');
  if (rGos > 0.6) rc.isaret('R', [rp.x + 600, rp.y - 600]);
  kova(K, gp.x - 125);
  const gc = oyna(K, t, tlD, GU, gp, gO);
  paspas(K, gc.handR, gp.y - 1.9 * gp.s); gc.tut('R');
  if (gGos > 0.6) gc.isaret('L', [gp.x - 600, gp.y - 520]);
  const ic = oyna(K, t, tlD, IS, ip, iO);
  tepsi(K, TEPSI, t); ic.tut('L'); ic.tut('R');
  const cc = oyna(K, t, tlD, CE, cp, cO);
  fener(K, cc.handR); cc.tut('R');
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem('defne', dp, 'head'), { son: tm.proof, k: dp.s / 245 });
}
