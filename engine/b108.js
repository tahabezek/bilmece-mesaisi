// Bölüm 108 · KİM ÂŞIK (v4 "hikâye" dili, mantık bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_108_v5.md).
// Kitaptaki "Aşk Sorgusu"nun düzeneğinden uyarlama (metin, ad, çizim alınmadı). Kurgu (koordinatör, 3 Ara): ofisin yılbaşı oyunu
// "Aşk Mahkemesi"nin provası. Hâkim Hikmet Bey kürsüde tokmakla; sanıklar Ferhat (Necmi), Mecnun (Sinan), Kerem (çaycı İsmet);
// zabıt kâtibi Defne; bizim sessiz Kerem seyircide, adaşına gülümser.
// İfadeler söylendikçe ekranın alt yarısındaki zabıt panosuna konuşanın rol adıyla yazılır ve sayaç boyunca hepsi okunur.
// Cevap (arşiv, kesilir): Ferhat yalan söylüyor; Kerem ve Mecnun âşık. Cevap olanlar (İsmet, Sinan) tek başına plan almaz.
// Sinan 098'deki çizimle aynıdır (kart b098.js'ten kopyalandı). İsmet bu dosyada Kerem'in (genc) kartından türetilir; 109'daki
// İsmet ile birebir aynı kart. cast.js'e dokunulmaz. Her kare t'nin saf fonksiyonudur; Math.random yok.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Yan karakterler (kadroya eklenmez) ═══════════════════════════
const SN = 'b108_sinan', IS = 'b108_ismet';
if (!H.CARDS[SN]) {
  const g = H.CARDS.genc;
  // Sinan: 098'deki depo sorumlusu, aynı kart (kısa siyah saç, kalın bıyık, gri-mavi düğmeli iş önlüğü)
  H.CARDS[SN] = {
    ...g, key: SN, name: 'Sinan', role: 'depo sorumlusu (098)', seed: 981,
    head: { w: 0.9, h: 1.0, ear: 0.12 },
    torso: { ...g.torso, shoulder: 0.7, hip: 0.6, color: '#6E8290', shade: '#586A76', belly: 0.05 },
    arm: { ...g.arm, color: '#6E8290', shade: '#586A76' },
    leg: { ...g.leg, color: '#3B3F45', shade: '#2D3035' },
    shoe: { ...g.shoe, color: '#2A1E17' },
    skin: '#D4A07A', skinShade: '#BB8760', hair: '#231C18',
    features: ['cardigan', 'hairMessy', 'mustacheThick'],
  };
  // İsmet: ofisin çaycısı. Kısa boylu, yuvarlak yüzlü, iri gözlü; düz yana taranmış saç, kalın bıyık, beyaz ceket, kırmızı
  // papyon, siyah pantolon. Siluet: kısa + yuvarlak baş + bıyık + beyaz ceket + elinde çay tepsisi.
  // (4 Ara) 104'teki b104_ismet kartına birebir eşlendi; eski diken saç + bordo yelek Kerem'e benziyordu (Kerem kadrajda).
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
}
const SC = { defne: 245, necmi: 225, [SN]: 238, [IS]: 222, hikmet: 250, genc: 232 };

// ═══════════════════════════ Ölçüler (dünya) ═══════════════════════════
const ODA = 'b108_salon';
const X = { defne: 90, sinan: 420, necmi: 640, ismet: 860, hikmet: 1075, kerem: 1440 };
const Y = { defne: 1575, necmi: 1500, sinan: 1500, ismet: 1500, hikmet: 1555, kerem: 1500 };
const KURSU = { x0: 945, x1: 1205, ust: 1250 };          // hâkim kürsüsü (Hikmet oturur, gövdesi kürsünün arkasında)
const KATIP = { x0: -20, x1: 210, ust: 1290 };           // kâtip masası (Defne oturur)
const TAKOZ = [1010, KURSU.ust - 4];                       // tokmağın vurduğu takoz
const PEN = { x: -170, y: 690, w: 220, h: 360 };
const TABELA = { [SN]: ['MECNUN', '#9FC9C2'], [IS]: ['KEREM', '#F2B8A2'], necmi: ['FERHAT', '#E7C46A'] };
// Kameralar [zoom, cx, cy]. Kart 300–≈500 px: saç tepeleri ≥ 540 px.
const KAM = {
  grup: [1.06, 760, 1120],
  defne: [1.38, 255, 1110],
  ihk: [1.26, 1065, 1120],
  hik: [1.42, 1170, 1110],
  s3k: [1.42, 750, 1175],
  s3m: [1.04, 600, 1180],
  fer: [1.25, 650, 1168],
  hik2: [1.12, 985, 1160],
  grup2: [1.0, 760, 1188],
  buldum: [1.5, 140, 1100],
};
const KAY = {
  defne: { sinan: -110, necmi: -110, ismet: 600, hikmet: 600 },
  ihk: { necmi: -620, sinan: -620, defne: -620, kerem: -180 },
  hik: { ismet: -700, sinan: -700, necmi: -700, defne: -700, kerem: -175 },
  s3k: { defne: -400, sinan: -320, hikmet: 320 },
  s3m: { defne: -400, hikmet: 320 },
  hik2: { defne: -500, sinan: -500, necmi: -500, kerem: 300 },
  fer: { defne: -400, sinan: -300, hikmet: 320 },
  buldum: { sinan: 600, necmi: 600, ismet: 600, hikmet: 600 },
};

// Ağzı kapalı ifadeler (konuşmayanın ağzı oynamaz)
const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  ciddi: { brow: 0.02, browTilt: 0.12, eye: 1.0, pupil: 1, curve: 0.04, open: 0, w: 0.9 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  emin: { brow: -0.02, browTilt: 0.18, eye: 0.95, pupil: 1, curve: 0.24, open: 0, w: 0.9 },
  sakin: { brow: 0.03, browTilt: -0.04, eye: 1.0, pupil: 1, curve: 0.16, open: 0, w: 0.9 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  sevimli: { brow: 0.06, browTilt: -0.12, eye: 1.1, pupil: 0.9, curve: 0.34, open: 0, w: 0.9 },
  gurur: { brow: 0.06, browTilt: 0.06, eye: 0.85, pupil: 1, curve: 0.36, open: 0, w: 1.0 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.9, pupil: 1, curve: 0.46, open: 0, w: 1.0 },
};

// ═══════════════════════════ Zabıt panosu (ekran) ═══════════════════════════
// Her ifade söylenirken panoya konuşanın rol adıyla yazılır (o satırın altyazısıdır), sonra yerinde kalır. Yerler sabittir:
// boş satırlar baştan soluk çizgili durur, yazı geldiği yerde kalır (okunurken kaymaz, ölçeklenmez). Her satır 44 px.
const PANO = { x0: 62, x1: 1018, tx0: 98, tx1: 914, boy: 44, lh: 50, lhK: 76, rp: 6, gap: 6, pad: 12, alt: 1418 };
function panoDuzen(ctx, rows) {
  const Wd = PANO.tx1 - PANO.tx0;
  const out = rows.map(r => {
    const tok = [{ s: r.ad + ':', b: true }, ...r.metin.split(' ').map(s => ({ s }))];
    const lines = []; let cur = [], x = 0;
    ctx.font = `800 ${PANO.boy}px Rubik`; const sp = ctx.measureText(' ').width;
    for (const k of tok) {
      ctx.font = `${k.b ? 900 : 700} ${PANO.boy}px Rubik`; const w = ctx.measureText(k.s).width;
      if (cur.length && x + sp + w > Wd) { lines.push(cur); cur = []; x = 0; }
      const px = cur.length ? x + sp : 0; cur.push({ ...k, x: px }); x = px + w;
    }
    lines.push(cur);
    const lh = r.kural ? PANO.lhK : PANO.lh;
    return { ...r, lines, lh, h: lines.length * lh + 2 * PANO.rp };
  });
  const top = PANO.alt - (2 * PANO.pad + out.reduce((a, r) => a + r.h, 0) + PANO.gap * (out.length - 1));
  let y = top + PANO.pad; for (const r of out) { r.y = y; y += r.h + PANO.gap; }
  // sayaç: kural satırının son satırında yazının bittiği yerin sağı (boş kısım)
  const kr = out.find(r => r.kural), ln = kr.lines[kr.lines.length - 1], son = ln[ln.length - 1];
  ctx.font = `${son.b ? 900 : 700} ${PANO.boy}px Rubik`;
  const sayacYer = [PANO.tx0 + son.x + ctx.measureText(son.s).width, kr.y + PANO.rp + (kr.lines.length - 1) * kr.lh + PANO.lh * 0.76 - 15];
  return { rows: out, top, sayacYer };
}
function panoCiz(K, t, P, aktif) {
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
    r.lines.forEach((ln, i) => {
      for (const k of ln) K.text(k.s, PANO.tx0 + k.x, base(i), PANO.boy, k.b ? r.renk : INK, k.b ? 900 : 700, 'left');
    });
    ctx.restore();
  }
}

// "SEN DE DÜŞÜN!" sayacı: panonun kural satırında, yazının bittiği yerin sağında (daire, sonra başlık)
function sayac(K, t, t1, [x0, y], { dur = 10 } = {}) {
  const t0 = t1 - dur;
  if (t < t0 - 0.05 || t >= t1) return;
  const { ctx } = K, inU = H.spring(t - (t0 - 0.05), H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, t1 - 0.3, 0.3));
  const left = Math.max(0, t1 - t), n = Math.min(dur, Math.ceil(left - 1e-6)), since = 1 - (left % 1 || 1);
  const pulse = 1 + 0.16 * (1 - ease.enter(clamp01(since / 0.35)));
  ctx.font = '900 44px Rubik'; const bw = ctx.measureText('SEN DE DÜŞÜN!').width + 44;
  const hot = n <= 3, r = 42, px = 916 - bw / 2, x = Math.min(x0 + 34 + r, px - bw / 2 - r - 10);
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
// Boyuna asılı karton ad kartı (oyun için kâğıttan); yazı dünyada 46 px (grup planında ekranda ≥ 48 px)
function tabela(K, key, p) {
  const [ad, renk] = TABELA[key];
  const n = H.eklem(key, p, 'neck'), s = p.s, c = [n[0], n[1] + 0.38 * s], w = 214, h = 74;
  K.line(n[0] - 0.16 * s, n[1] + 0.04 * s, c[0] - w * 0.36, c[1] - h / 2, 3, INK);
  K.line(n[0] + 0.16 * s, n[1] + 0.04 * s, c[0] + w * 0.36, c[1] - h / 2, 3, INK);
  K.rect(c[0] - w / 2 + 5, c[1] - h / 2 + 6, w, h, 'rgba(20,30,28,0.22)', 0, 8);
  K.rect(c[0] - w / 2, c[1] - h / 2, w, h, renk, LW * 0.8, 8);
  K.text(ad, c[0], c[1] + 16, 46, INK, 900);
  K.circ(c[0] - w * 0.36, c[1] - h / 2 + 10, 4, INK, 0); K.circ(c[0] + w * 0.36, c[1] - h / 2 + 10, 4, INK, 0);
}
function kursu(K) {
  const { x0, x1, ust } = KURSU;
  K.rect(x0 - 12, ust - 18, x1 - x0 + 24, 26, '#9C6A3C', LW, 6);
  K.rect(x0, ust + 8, x1 - x0, 1520 - ust, '#7A4E2C', LW, 0);
  K.rect(x0 + 24, ust + 40, x1 - x0 - 48, 170, '#8E5E36', LW * 0.6, 8);
  // terazi amblemi (çizgi; yazı yok)
  const cx = (x0 + x1) / 2, cy = ust + 125;
  K.line(cx, cy - 52, cx, cy + 44, 6, '#E7C46A'); K.line(cx - 58, cy - 34, cx + 58, cy - 34, 6, '#E7C46A');
  for (const s of [-1, 1]) { K.line(cx + s * 58, cy - 34, cx + s * 42, cy + 4, 3, '#E7C46A'); K.line(cx + s * 58, cy - 34, cx + s * 74, cy + 4, 3, '#E7C46A'); K.line(cx + s * 38, cy + 4, cx + s * 78, cy + 4, 6, '#E7C46A'); }
  K.line(cx - 26, cy + 44, cx + 26, cy + 44, 7, '#E7C46A');
  K.rect(TAKOZ[0] - 34, TAKOZ[1] - 12, 68, 16, '#5E3B22', LW * 0.6, 4);   // takoz
}
// Tokmak: el h'de, sap el → baş yönünde (aci), baş sapa dik
function tokmak(K, h, aci) {
  const { ctx } = K, d = [Math.cos(aci), Math.sin(aci)], b = [h[0] + d[0] * 78, h[1] + d[1] * 78];
  K.line(h[0] - d[0] * 18, h[1] - d[1] * 18, b[0], b[1], 13, INK); K.line(h[0] - d[0] * 18, h[1] - d[1] * 18, b[0], b[1], 7, '#C98E52');
  ctx.save(); ctx.translate(b[0], b[1]); ctx.rotate(aci);
  K.rect(-17, -36, 34, 72, '#8C5A33', LW * 0.8, 8); K.line(-17, -18, 17, -18, 3, '#E7C46A'); K.line(-17, 18, 17, 18, 3, '#E7C46A');
  ctx.restore();
}
function katipMasa(K) {
  const { x0, x1, ust } = KATIP;
  K.rect(x0 - 10, ust - 16, x1 - x0 + 20, 24, '#C79A68', LW, 6);
  K.rect(x0, ust + 8, x1 - x0, 1520 - ust, '#A8743F', LW, 0);
  K.rect(x0 + 22, ust + 36, x1 - x0 - 44, 90, '#B98450', LW * 0.6, 6); K.line(x0 + 90, ust + 80, x0 + 140, ust + 80, 7);
}
function defter(K, c, rot = 0) {   // açık defter (Defne'nin zabtı), yazı çizgileri okunmaz
  const { ctx } = K; ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(rot);
  K.rect(-78, -50, 156, 100, '#2F7F7A', LW * 0.8, 6);
  K.rect(-72, -44, 70, 88, '#FBF7EC', LW * 0.5, 3); K.rect(2, -44, 70, 88, '#FBF7EC', LW * 0.5, 3);
  for (let i = 0; i < 4; i++) { K.line(-62, -28 + i * 18, -12, -28 + i * 18, 3, '#B9B3A6'); K.line(12, -28 + i * 18, 62 - (i % 2) * 18, -28 + i * 18, 3, '#B9B3A6'); }
  ctx.restore();
}
function kalem(K, h, aci = -0.9) {
  const d = [Math.cos(aci), Math.sin(aci)];
  K.line(h[0] - d[0] * 46, h[1] - d[1] * 46, h[0] + d[0] * 26, h[1] + d[1] * 26, 9, INK);
  K.line(h[0] - d[0] * 46, h[1] - d[1] * 46, h[0] + d[0] * 26, h[1] + d[1] * 26, 5, '#3D63B8');
}
function cayBardak(K, [x, y], k = 1) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  K.ell(0, 0, 26, 5, '#E9E2D0', LW * 0.5);
  ctx.beginPath(); ctx.moveTo(-13, -50); ctx.quadraticCurveTo(-4, -30, -11, -4); ctx.lineTo(11, -4); ctx.quadraticCurveTo(4, -30, 13, -50); ctx.closePath();
  K.fs('rgba(240,246,244,0.9)', LW * 0.5);
  ctx.beginPath(); ctx.moveTo(-10, -40); ctx.quadraticCurveTo(-4, -28, -10, -6); ctx.lineTo(10, -6); ctx.quadraticCurveTo(4, -28, 10, -40); ctx.closePath();
  ctx.fillStyle = '#B5482A'; ctx.fill(); ctx.restore();
}
function tepsi(K, c, t) {   // İsmet'in çay tepsisi: iki bardak, buhar
  K.ell(c[0], c[1] + 4, 96, 16, '#B8BFC2', LW * 0.8);
  K.ell(c[0], c[1], 88, 12, '#D9DEE0', LW * 0.5);
  cayBardak(K, [c[0] - 34, c[1] - 2], 0.85); cayBardak(K, [c[0] + 32, c[1] - 2], 0.85);
  H.buhar(K, c[0] - 34, c[1] - 48, t, { k: 0.55, n: 2, periyot: 2.1, renk: '#FFFFFF' });
}

// ═══════════════════════════ Mekân: prova salonu (toplantı odası, yılbaşı süsü) ═══════════════════════════
function kar_(K, p, t) {   // pencerede yağan kar (tohumlu sabit liste; t'nin saf fonksiyonu)
  const { ctx } = K; ctx.save(); ctx.beginPath(); ctx.rect(p.x, p.y, p.w, p.h); ctx.clip();
  for (let i = 0; i < 22; i++) {
    const x = p.x + ((i * 53.7) % p.w) + 10 * Math.sin(t * 1.3 + i), y = p.y + ((((i * 91.3) % p.h) + t * 70) % (p.h + 20)) - 10;
    K.circ(x, y, 4 + (i % 3), '#FFFFFF', 0);
  }
  ctx.restore();
}
function girlanda(K, t) {   // yılbaşı süsü: duvarda kâğıt bayrak dizisi (rüzgârsız; yalnız dizi ipi)
  const { ctx } = K, renk = ['#D9603F', '#E7C46A', '#2F7F7A', '#F3E9D6'];
  for (let s = 0; s < 2; s++) {
    const x0 = -200 + s * 900, x1 = x0 + 900, sag = 70;
    const yAt = x => 690 + sag * Math.sin(Math.PI * (x - x0) / (x1 - x0));
    ctx.beginPath(); for (let x = x0; x <= x1; x += 20) x === x0 ? ctx.moveTo(x, yAt(x)) : ctx.lineTo(x, yAt(x)); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    for (let i = 1; i < 12; i++) { const x = x0 + i * 75, y = yAt(x); K.poly([[x - 24, y], [x + 24, y], [x, y + 46]], renk[(i + s) % 4], LW * 0.5); }
  }
}
M.mekanEkle(ODA, {
  gen: [-700, 2200], dongu: ['pencerede kar', 'çaydan buhar', 'duvar saati'],
  kadraj: { grup: KAM.grup },
  arka(K, t, { isik }) {
    M.oda(K, { x0: -800, x1: 2300, isik, duvar: 'cizgili', zemin: 'ahsap' });
    const p = M.pencere(K, PEN.x, PEN.y, PEN.w, PEN.h, { isik, t, manzara: 'istanbul', marti: false });
    kar_(K, p, t);
    girlanda(K, t);
    M.duvarSaati(K, 1300, 820, 46, 17.1 + t / 3600, t);
    // seyirci sandalyeleri (sağda, Kerem'in arkasında)
    for (const x of [1330, 1560]) { K.rect(x, 1240, 150, 22, '#3E6A80', LW, 6); K.rect(x + 10, 1100, 130, 140, '#4F7F94', LW, 10); K.line(x + 20, 1262, x + 14, 1500, 8); K.line(x + 130, 1262, x + 136, 1500, 8); }
  },
});

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05, cevap: T('d3>') + 0.15,
    h1: T('h1'), aranizda: T('h1:2'), varsa: T('h1:8'), h1s: T('h1>'),
    d1: T('d1'), necmi: T('d1:3'), ferhat: T('d1:4'), sinan: T('d1:5'), mecnun: T('d1:6'), bizim: T('d1:7'), ismet: T('d1:8'), kerem: T('d1:10'), d1s: T('d1>'),
    h3: T('h3'), katip: T('h3:4'), zabta: T('h3:6'), h3s: T('h3>'),
    k1: T('k1'), k1s: T('k1>'),
    m1: T('m1'), degil: T('m1:6'), m1s: T('m1>'),
    f1: T('f1'), benim: T('f1:7'), f1s: T('f1>'),
    h2: T('h2'), yalan: T('h2:4'), h2s: T('h2>'),
  };
  tm.slam0 = 0.4;                         // kare 0'da kalkık tokmak 0,4 sn'de iner (efekt 'knock' @0.4)
  tm.slam2 = tm.yalan - 0.04;             // "yalan"da ikinci vuruş
  tm.defKes = tm.d1 - 0.12; tm.ihkKes = tm.bizim - 0.12; tm.hikKes = tm.h3 - 0.12;
  tm.kKes = tm.k1 - 0.3; tm.mKes = tm.m1 - 0.3; tm.fKes = tm.f1 - 0.3; tm.gKes = tm.h2 - 0.3;
  tm.sayac = cd0;
  const film = H.sahneler([
    { id: 'grup', t0: 0, cam: [[0, ...KAM.grup], [tm.defKes - 0.1, 1.09, 760, 1118]] },
    { id: 'defne', t0: tm.defKes, cam: [[0, ...KAM.defne], [tm.ihkKes - 0.1, 1.42, 365, 1108]] },
    { id: 'ihk', t0: tm.ihkKes, cam: [[0, ...KAM.ihk], [tm.hikKes - 0.1, 1.28, 1082, 1118]] },
    { id: 'hik', t0: tm.hikKes, cam: [[0, ...KAM.hik], [tm.kKes - 0.1, 1.44, 1160, 1108]] },
    { id: 's3k', t0: tm.kKes, pano: true, cam: [[0, ...KAM.s3k], [tm.mKes - 0.1, 1.44, 752, 1172]] },
    { id: 's3m', t0: tm.mKes, pano: true, cam: [[0, ...KAM.s3m], [tm.fKes - 0.1, 1.06, 594, 1178]] },
    { id: 'fer', t0: tm.fKes, pano: true, cam: [[0, ...KAM.fer], [tm.gKes - 0.1, 1.27, 652, 1166]] },
    { id: 'hik2', t0: tm.gKes, pano: true, cam: [[0, ...KAM.hik2], [tm.sayac - 0.1, 1.14, 985, 1158]] },
    { id: 'grup2', t0: tm.sayac, pano: true, cam: [[0, ...KAM.grup2]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...KAM.buldum]] },
    { id: 'cevap', t0: tm.cevap, cam: [[0, ...KAM.grup], [tm.end - 0.2, 1.09, 760, 1118]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef|sert kesme sayısı/.test(w)) console.error('sahne uyarısı: ' + w);
  // Konuşanlar: İsmet (k1) ve Sinan (m1) Ahmet sesiyle üretildi; dudak İsmet'e ve Sinan'a bağlanır
  const kim = l => l.id === 'k1' ? { ...l, who: IS } : l.id === 'm1' ? { ...l, who: SN } : l;
  const PANOID = ['k1', 'm1', 'f1', 'h2'];
  const kis = { h1: tm.defKes, d1: tm.hikKes };
  const tlS = { ...tl, lines: tl.lines.filter(l => !PANOID.includes(l.id)).map(l => kis[l.id] ? { ...l, t1: Math.min(l.t1, kis[l.id] + 2) } : l) };
  const tlA = { ...tl, lines: [] };
  const tlD = { ...tl, lines: tl.lines.map(kim) };
  const L = id => tl.lines.find(l => l.id === id);
  const rows = [
    { id: 'k1', ad: 'Kerem', renk: '#B5482A', metin: "Ferhat ile Mecnun'dan yalnız biri âşık." },
    { id: 'm1', ad: 'Mecnun', renk: '#2A7069', metin: "Kerem ile Ferhat'tan yalnız biri âşık değil." },
    { id: 'f1', ad: 'Ferhat', renk: '#8A6414', metin: 'Ne Kerem ne Mecnun; âşık olan yalnız benim.' },
    { id: 'h2', ad: 'Hâkim', renk: '#8E2A2E', metin: 'Üç sanıktan yalnız biri yalan söylüyor.', kural: true },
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
    if (B.sc.id === 'grup2' && t >= tm.sayac) {   // sayaç: ortaya doğrusal itme (kimsenin üstünde beklemez)
      const u = clamp01((t - tm.sayac) / (tm.buldum - tm.sayac));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(1.0), Math.log(1.07), u)), cx: 760, cy: lerp(1188, 1172, u) });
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
    if (B.sc.pano) panoCiz(K, t, P);
    if (B.sc.pano) sayac(K, t, tm.cd, P.sayacYer, { dur: ep.cdSure || 10 });
    if (t < tm.end) H.altyazi(K, S.tlS, t, B.cam, kb, { y: YA0, split: { h1: 3, d1: 3, h3: 4, d3: 1, d4: 2 } });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});
const YA0 = 1240;
// (4 Ara) Bekleyişte doğrusal itme: plan boyunca zoom ×(1 + z (u − o)); başların üst hizası (ekran y = ay) sabit kalır,
// yüzler panoya doğru büyür, kartın altına girmez. dx: plan boyunca dünya px yana kayma. o = 0: plan asıl kadrajla başlar;
// o = 0,5: asıl kadraj planın ortasında; o = 1: plan biraz genişten başlar, asıl kadrajda biter (kenardaki yüz kesilmez).
// Pano ve sayaç ekran uzayında, kıpırdamaz.
const ITME = { s3k: [0.08, 40], s3m: [0.08, 40], fer: [0.08, 40], hik2: [0.06, -30], grup2: [0.06, 60, 0.5] };
function itme(cam, u, z, dx = 0, o = 0, ax = 540, ay = 540) {
  const z0 = cam.zoom, z1 = z0 * (1 + z * (u - o)), wx = cam.cx + (ax - 540) / z0, wy = cam.cy + (ay - 960) / z0;
  cam.zoom = z1; cam.cx = wx - (ax - 540) / z1 + dx * (u - o); cam.cy = wy - (ay - 960) / z1;
}

// ═══════════════════════════ Dünya ═══════════════════════════
const bak = (k, p, q) => { const h = H.eklem(k, p, 'head'); return [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / 420))]; };
const sallaBas = (p, t, t0, d = 0.7) => { if (t >= t0 && t < t0 + d) p.head.look = [0.32 * Math.sin(TAU * (t - t0) / 0.35) * (1 - seg(t, t0, d)), p.head.look[1]]; };

function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tlD = S.tlD;
  M.mekanCiz(K, ODA, 'arka', t, { isik: M.ISIK.gunduz });
  const kay = KAY[id] || {};
  const yer = k => X[k] + (kay[k] || 0);
  const sayacta = t >= tm.sayac && t < tm.buldum - 0.05;
  const HEAD = k => [yer(k), Y[k] - 640];
  const SANIK = [(yer('necmi') + yer('ismet')) / 2, 900];

  // ——— Kerem (seyirci, sağda; konuşmaz) ———
  const kp = H.kisi('genc', { x: yer('kerem'), y: Y.kerem, expr: IF.sakin, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const kO = { heads, sessiz: true };
  kp.head.look = bak('genc', kp, HEAD('hikmet'));
  let kGos = 0;
  if (id === 'ihk') {
    kp.head.look = bak('genc', kp, HEAD('ismet'));
    kGos = pIn(t, tm.kerem - 0.25, tm.h3 - 0.05, 0.28);
    if (t > tm.kerem - 0.2) { kp.expr = IF.gulus; kp.head.tilt = -7 * W(t, tm.kerem - 0.2, 0.3); }
    if (kGos > 0.01) kO.R = [H.elYeri('genc', kp, 'R', 'gogus'), kGos, 'A'];
  }
  if (id === 'hik') { kp.expr = IF.tebessum; kp.head.look = bak('genc', kp, t < tm.katip ? SANIK : HEAD('defne')); }

  // ——— Hikmet (hâkim, kürsüde oturur) ———
  const hp = H.kisi('hikmet', { x: yer('hikmet'), y: Y.hikmet, expr: IF.ciddi, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const hO = { heads };
  // tokmak: kare 0'da kalkık; 0,3–0,4 iner; "yalan"da yine kalkıp iner; arada takozun yanında durur
  const UST = [hp.x + 175, hp.y - 690], VUR = [TAKOZ[0] + 58, TAKOZ[1] - 54], DUR = [TAKOZ[0] + 92, TAKOZ[1] - 30];
  let el = DUR, aci = Math.PI * 0.8;
  const in0 = ease.exit(seg(t, tm.slam0 - 0.1, 0.1));
  if (t < tm.slam0 + 0.25) { el = kar(UST, VUR, in0); aci = lerp(-Math.PI * 0.62, Math.PI * 0.75, in0); }
  else if (t < tm.slam0 + 0.6) { const u = W(t, tm.slam0 + 0.25, 0.3); el = kar(VUR, DUR, u); aci = Math.PI * 0.75 + 0.05 * u; }
  const k2 = W(t, tm.slam2 - 0.55, 0.3), in2 = ease.exit(seg(t, tm.slam2 - 0.1, 0.1)), out2 = W(t, tm.slam2 + 0.3, 0.3);
  if (t >= tm.slam2 - 0.55 && t < tm.slam2 + 0.6) {
    if (t < tm.slam2 - 0.1) { el = kar(DUR, UST, k2); aci = lerp(Math.PI * 0.8, -Math.PI * 0.62, k2); }
    else if (t < tm.slam2 + 0.3) { el = kar(UST, VUR, in2); aci = lerp(-Math.PI * 0.62, Math.PI * 0.75, in2); }
    else { el = kar(VUR, DUR, out2); aci = Math.PI * 0.75 + 0.05 * out2; }
  }
  hO.R = [el, 1, 'A'];
  hp.head.look = bak('hikmet', hp, SANIK);
  if (t < tm.h1s) { hp.expr = IF.emin; }
  let hGos = 0;
  if (id === 'hik') {
    hp.expr = IF.emin;
    hGos = pIn(t, tm.hikKes + 0.05, tm.h3s + 0.2, 0.3);
    hp.head.look = t < tm.katip ? [-0.6, 0.05] : [-0.75, 0.1];
  }
  if (id === 'grup' && t > tm.aranizda - 0.3 && t < tm.h1s) hGos = pIn(t, tm.aranizda - 0.3, tm.h1s, 0.3);
  if (hGos > 0.01) hO.L = [kar(H.elYeri('hikmet', hp, 'L', 'gogus'), [hp.x - 230, hp.y - 560], 0.85), hGos, 'B'];
  if (id === 'grup2') { hp.expr = t < tm.sayac ? IF.ciddi : IF.dusun; hp.head.look = t < tm.sayac ? SANIK : [0.25 * Math.sin(TAU * (t - tm.sayac) / 5), 0.1]; }

  // ——— Defne (kâtip, oturur; defter sol elde, kalem sağda) ———
  const dp = H.kisi('defne', { x: yer('defne'), y: Y.defne, expr: IF.merak, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const dO = { heads };
  const DEF = [dp.x - 20, KATIP.ust - 34];
  dp.head.look = bak('defne', dp, t < tm.d1 ? HEAD('hikmet') : SANIK);
  let dGos = 0, dYaz = 1;
  if (id === 'defne') {
    dp.expr = IF.sakin; dp.head.look = bak('defne', dp, HEAD('necmi'));
    dGos = pIn(t, tm.necmi - 0.3, tm.d1s + 0.3, 0.3); dYaz = 1 - dGos;
  }
  if (id === 'grup2' || id === 's3k' || id === 's3m' || id === 'fer') { dp.expr = IF.dusun; dp.head.look = [0.1, 0.45]; }
  if (id === 'grup2' && sayacta) { dp.head.look = t < tm.sayac + 4 ? [0.1, 0.45] : bak('defne', dp, SANIK); }
  if (id === 'buldum') { dp.expr = IF.gulus; dp.head.look = [0, -0.1]; dYaz = 0; dO.R = [H.elYeri('defne', dp, 'R', 'yukari'), W(t, tm.buldum - 0.05, 0.25), 'B']; }
  const yazU = (t * 1.7) % 1, YAZ = [DEF[0] + 20 + 50 * Math.sin(TAU * yazU), DEF[1] - 4 + 6 * Math.sin(TAU * 2 * yazU)];
  dO.L = [[DEF[0] - 60, DEF[1] + 6], 1, 'A'];
  if (dYaz > 0.01 && !dO.R) dO.R = [YAZ, dYaz, 'A'];
  if (dGos > 0.01) dO.R = [kar(YAZ, [dp.x + 230, dp.y - 640], dGos), 1, 'B'];
  dp.y -= H.buldumHop(t, tm.buldum, 50);

  // ——— Necmi (Ferhat) ———
  const np = H.kisi('necmi', { x: yer('necmi'), y: Y.necmi, expr: IF.merak, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const nO = { heads };
  np.head.look = bak('necmi', np, HEAD('hikmet'));
  let nGog = 0, nYan = 0;
  if (id === 'defne' && t > tm.ferhat - 0.3) { np.expr = IF.gurur; nGog = pIn(t, tm.ferhat - 0.3, tm.sinan, 0.28); np.head.look = bak('necmi', np, HEAD('defne')); }
  if (id === 'fer') {   // kendini öne atar: bir adım öne (ölçek +%7), eli göğsünde, "benim"de kolu açılır
    const u = pIn(t, tm.f1 - 0.25, tm.f1s + 0.35, 0.35);
    np.s = SC.necmi * (1 + 0.07 * u); np.y = Y.necmi + 34 * u;
    nGog = pIn(t, tm.f1 - 0.2, tm.f1s + 0.3, 0.3); nYan = pIn(t, tm.benim - 0.3, tm.f1s + 0.3, 0.3);
    np.expr = IF.gurur; np.head.look = [0.05, -0.12]; np.head.tilt = -4 * u;
  }
  if (id === 's3k' || id === 's3m') np.head.look = bak('necmi', np, id === 's3k' ? HEAD('ismet') : HEAD('sinan'));
  if (sayacta) { np.expr = IF.gurur; np.head.look = [0.1, -0.1]; nGog = pIn(t, tm.sayac + 1, tm.sayac + 5, 0.35); }
  if (nGog > 0.01) nO.L = [H.elYeri('necmi', np, 'L', 'gogus'), nGog, 'A'];
  if (nYan > 0.01) nO.R = [H.elYeri('necmi', np, 'R', 'yan'), nYan, 'B'];

  // ——— Sinan (Mecnun) ———
  const sp = H.kisi(SN, { x: yer('sinan'), y: Y.sinan, s: SC[SN], expr: IF.sakin, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const sO = { heads };
  sp.head.look = bak(SN, sp, HEAD('hikmet'));
  let sPar = 0;
  if (id === 'defne' && t > tm.mecnun - 0.3) { sp.head.look = bak(SN, sp, HEAD('defne')); }
  if (id === 's3k') sp.head.look = bak(SN, sp, HEAD('ismet'));
  if (id === 's3m') { sp.expr = IF.emin; sPar = pIn(t, tm.m1 + 0.1, tm.m1s + 0.3, 0.3); sp.head.look = [0.2, 0.0]; }
  if (id === 'fer') { sp.head.look = bak(SN, sp, HEAD('necmi')); }
  if (sayacta) { sp.expr = IF.sakin; sp.head.look = bak(SN, sp, t < tm.sayac + 5 ? HEAD('necmi') : HEAD('hikmet')); if (t > tm.sayac + 6 && t < tm.sayac + 7.4) H.omuzSilk(sp, t, tm.sayac + 6, 0.5); }
  if (sPar > 0.01) sO.R = [kar(H.elYeri(SN, sp, 'R', 'gogus'), [sp.x + 150, sp.y - 560], 0.9), sPar, 'B'];

  // ——— İsmet (Kerem; elinde çay tepsisi) ———
  const ip = H.kisi(IS, { x: yer('ismet'), y: Y.ismet, s: SC[IS], expr: IF.sevimli, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const iO = { heads };
  ip.head.look = bak(IS, ip, HEAD('hikmet'));
  let iSal = 0;
  if (id === 'ihk') { ip.head.look = bak(IS, ip, HEAD('kerem')); if (t > tm.ismet - 0.1) ip.head.tilt = -6 * W(t, tm.ismet - 0.1, 0.3); }
  if (id === 's3k') { ip.expr = IF.sevimli; ip.head.look = [-0.1, 0.05]; ip.head.tilt = -5; }
  if (id === 's3m') ip.head.look = bak(IS, ip, HEAD('sinan'));
  if (id === 'fer') ip.head.look = bak(IS, ip, HEAD('necmi'));
  if (sayacta) { ip.head.look = t < tm.sayac + 3 ? [0.05, 0.5] : bak(IS, ip, HEAD('necmi')); }
  const elY = ip.y - 0.7 * ip.s, TEPSI = [ip.x, elY - 6];
  iO.L = [[TEPSI[0] - 78, TEPSI[1] + 4], 1, 'A']; iO.R = [[TEPSI[0] + 78, TEPSI[1] + 4], 1, 'A'];

  // ——— Çizim: Hikmet → kürsü → tokmak; Kerem; Defne → kâtip masası; sanıklar → ad kartları → tepsi ———
  const hc = oyna(K, t, tlD, 'hikmet', hp, hO);
  kursu(K);
  tokmak(K, hc.handR, aci); hc.tut('R');
  if (hGos > 0.6) hc.isaret('L', [hp.x - 600, hp.y - 640]);
  const kc = oyna(K, t, null, 'genc', kp, kO);
  if (kGos > 0.6) kc.isaret('R', [kp.x, kp.y - 0.95 * kp.s * 2.0]);
  const dc = oyna(K, t, tlD, 'defne', dp, dO);
  katipMasa(K);
  defter(K, DEF, -0.04); dc.tut('L');
  if (!(id === 'buldum')) { if (dGos > 0.6) dc.isaret('R', [dp.x + 600, dp.y - 660]); else { kalem(K, dc.handR); dc.tut('R'); } }
  const nc = oyna(K, t, tlD, 'necmi', np, nO); tabela(K, 'necmi', np);
  if (nGog > 0.3) nc.tut('L');
  const sc = oyna(K, t, tlD, SN, sp, sO); tabela(K, SN, sp);
  if (sPar > 0.6) sc.parmak('R', 1, { toplam: 1, yon: -Math.PI / 2 + 0.2, boy: 1 });
  const ic = oyna(K, t, tlD, IS, ip, iO); tabela(K, IS, ip);
  tepsi(K, TEPSI, t); ic.tut('L'); ic.tut('R');
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem('defne', dp, 'head'), { son: tm.proof, k: dp.s / 245 });
}
