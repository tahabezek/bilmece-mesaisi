// Bölüm 119 · VERESİYE EKMEK (v4 "hikâye" dili, hikâye bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_119_v5.md).
// Logline: Hikmet dedenin köyünde fırıncı Rıza da çoban Musa da okuma yazma bilmez. Musa her sabah veresiye bir ekmek alır, ay
// sonunda öder; her ay sonu kavga: "Sen eksik sayarsın." / "Sen fazla sayarsın." Ayrı ayrı çentik tutsalar iki sayı çıkar,
// ikisinin de güvendiği kimse yok. Bir değnek ve bir çakıyla öyle bir yol bulurlar ki bir daha hiç kavga etmezler.
// Çerçeve: bugün, köy evinin önünde dede torunu Ada'ya anlatır; olay geri dönüşte (1964, köy fırını) oynanır. Anlatıcı balonu
// geçmişte kuyruksuz; geçmişte kimsenin ağzı anlatıcıyla oynamaz.
// GÖSTERME: hiçbir karede yarılmış, iki parça ya da çentikli değnek yok. Değnek yalnız bugün, h4'ten itibaren dedenin elinde
// tek, bütün, yontulmamış; çakı kapalı, ağzı hiç açılmaz, değneğe değmez. Geçmişte çentik, çizgi, sayı izi yok (sayma parmakla).
// Musa'nın çoban sopası bütün ve işaretsiz; somunlarda kesik çizgisi yok; somun hiçbir karede bölünmez.
// Yan karakterler (Ada, Rıza, Musa) cast.js'e dokunulmadan bu dosyada türetilir. Her kare t'nin saf fonksiyonudur; Math.random
// yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Kadro (cast.js'e dokunulmaz) ═══════════════════════════
// Karakter kartları (dondurulmuş):
//  Ada · 117'deki kartın birebir kopyası (9 yaş, siyah topuz, arduvaz okul forması, beyaz yaka). Baş = 1 U, boy ≈ 2,45 U.
//  Rıza · fırıncı, kırklarında. İri, göbekli; baş = 1 U, boy ≈ 2,9 U. Palet: açık mavi gömlek #A9C3CC, un lekeli beyaz önlük #F8F5EE,
//         kahve şalvar #6B5440, beyaz takke #F7F3EA, kalın siyah bıyık, kızıl ten #D99470. Siluet: geniş gövde + takke + önlük.
//  Musa · çoban, otuzlarında. Uzun ve ince; baş = 1 U, boy ≈ 3,1 U. Palet: kahverengi kepenek #7B5A3C, zeytin şalvar #4E5640,
//         koyu gri kasket #4F4C48, ince bıyık, yanık ten #C4875E. Siluet: ince uzun + kasket siperi + kıvrık uçlu sopa.
//  Çizgi kalınlığı kadronunki (0,05).
const ADA = 'b119_ada', RZ = 'b119_riza', MU = 'b119_musa';
if (!H.CARDS[ADA]) {
  const d = H.CARDS.defne, hk = H.CARDS.hikmet, g = H.CARDS.genc;
  const FORMA = { color: '#4A5D70', shade: '#3B4B5C' }, GOMLEK = { color: '#EEF0EC', shade: '#D5D8D2' };
  H.CARDS[ADA] = {
    ...d, key: ADA, name: 'Ada', role: 'torun (yan karakter)', seed: 1171,
    head: { w: 0.92, h: 1.0, ear: 0.11 }, neck: 0.03,
    torso: { ...d.torso, len: 0.64, shoulder: 0.52, hip: 0.54, depth: 0.36, belly: 0.02, ...FORMA },
    arm: { ...d.arm, upper: 0.31, lower: 0.29, w: 0.13, hand: 0.11, ...GOMLEK },
    leg: { ...d.leg, upper: 0.32, lower: 0.3, w: 0.15, ...FORMA },
    shoe: { ...d.shoe, color: '#2A1E17', len: 0.24, h: 0.1 },
    skin: '#E8B68E', skinShade: '#CF9C74', hair: '#241B18',
    eyes: { gap: 0.36, w: 0.24, h: 0.3, y: 0.08 },
    features: ['skirt', 'bun'],
  };
  H.CARDS[RZ] = {
    ...hk, key: RZ, name: 'Fırıncı Rıza', role: 'fırıncı (yan karakter)', seed: 1191,
    head: { w: 0.94, h: 0.98, ear: 0.13 }, neck: 0.05,
    torso: { ...hk.torso, len: 0.9, shoulder: 0.8, hip: 0.74, depth: 0.56, belly: 0.24, color: '#A9C3CC', shade: '#8FAAB4' },
    arm: { ...hk.arm, upper: 0.42, lower: 0.4, w: 0.2, color: '#A9C3CC', shade: '#8FAAB4' },
    leg: { ...hk.leg, color: '#6B5440', shade: '#574433' },
    shoe: { ...hk.shoe, color: '#3A2A20' },
    skin: '#D99470', skinShade: '#BF7B58', hair: '#1E1814',
    eyes: { gap: 0.33, w: 0.17, h: 0.19, y: 0.05, lid: 0.22 },
    features: ['mustacheThick'],
  };
  H.CARDS[MU] = {
    ...g, key: MU, name: 'Çoban Musa', role: 'çoban (yan karakter)', seed: 1193,
    head: { w: 0.82, h: 1.04, ear: 0.13 }, neck: 0.08,
    torso: { ...g.torso, len: 0.94, shoulder: 0.64, hip: 0.6, depth: 0.42, belly: 0, color: '#7B5A3C', shade: '#634830' },
    arm: { ...g.arm, upper: 0.46, lower: 0.44, w: 0.18, color: '#7B5A3C', shade: '#634830' },
    leg: { ...g.leg, upper: 0.47, lower: 0.45, w: 0.2, color: '#4E5640', shade: '#3E4533' },
    shoe: { ...g.shoe, color: '#33261C' },
    skin: '#C4875E', skinShade: '#A86F4A', hair: '#2A211C',
    eyes: { gap: 0.32, w: 0.17, h: 0.21, y: 0.05, lid: 0.2 },
    features: ['mustacheThin'],
  };
}
const SC = { hikmet: 250, [ADA]: 186, [RZ]: 246, [MU]: 238 };

// Ada'nın okul yakası (117 ile aynı)
function yaka(K, p) {
  const n = H.eklem(ADA, p, 'neck'), s = p.s;
  for (const sx of [-1, 1]) K.ell(n[0] + sx * 0.08 * s, n[1] + 0.09 * s, 0.095 * s, 0.058 * s, '#F7F3EA', LW * 0.55, sx * 0.25);
}
// Başın yerel çerçevesinde çizim (baş merkezi, eğim, ölçek s)
function basta(K, key, p, fn) {
  const c = H.eklem(key, p, 'head'), { ctx } = K;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(p.view === 'side' ? (p.facing || 1) : 1, 1); ctx.rotate((p.head.tilt || 0) * Math.PI / 180); ctx.scale(p.s, p.s);
  ctx.lineJoin = 'round'; fn(ctx); ctx.restore();
}
// Yan başta göz ucuyla bakış: u = 0 öne, 1 göz bebeği gözün arka köşesinde (cast.js headSide gözüyle aynı ölçüler)
function gozUcu(K, key, p, u) {
  if (u <= 0.01 || p.view !== 'side') return;
  const c = H.CARDS[key], ex = typeof p.expr === 'string' ? null : p.expr; if (!ex) return;
  const w = c.head.w / 2 * 1.05, E = c.eyes, ew = E.w / 2 * 0.8, eh = E.h / 2 * Math.min(1.3, Math.max(1, ex.eye)), exx = w * 0.62, ey = E.y, lw = c.line;
  basta(K, key, p, ctx => {
    ctx.save(); ctx.beginPath(); ctx.ellipse(exx, ey, ew, eh, 0, 0, TAU); ctx.fillStyle = '#FBF8F1'; ctx.fill(); ctx.clip();
    ctx.beginPath(); ctx.ellipse(exx + ew * lerp(0.35, -0.45, u), ey + 0.01, ew * 0.6 * ex.pupil, eh * 0.5 * ex.pupil, 0, 0, TAU); ctx.fillStyle = INK; ctx.fill();
    const cover = clamp01(1 - ex.eye + (E.lid || 0) * (ex.eye < 1 ? 1 : 0.5) * 0.6);
    if (cover > 0) { ctx.fillStyle = c.skin; ctx.fillRect(exx - ew - 0.02, ey - eh - 0.02, ew * 2 + 0.04, (eh * 2 + 0.04) * cover); }
    ctx.restore();
    ctx.beginPath(); ctx.ellipse(exx, ey, ew, eh, 0, 0, TAU); ctx.lineWidth = lw * 0.7; ctx.strokeStyle = INK; ctx.stroke();
  });
}
// Rıza'nın beyaz takkesi
function takke(K, p) {
  basta(K, RZ, p, ctx => {
    ctx.beginPath(); ctx.moveTo(-0.47, -0.28); ctx.lineTo(-0.44, -0.66); ctx.quadraticCurveTo(0, -0.8, 0.44, -0.66); ctx.lineTo(0.47, -0.28);
    ctx.quadraticCurveTo(0, -0.36, -0.47, -0.28); ctx.closePath();
    ctx.fillStyle = '#F7F3EA'; ctx.fill(); ctx.lineWidth = 0.05; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-0.46, -0.4); ctx.quadraticCurveTo(0, -0.48, 0.46, -0.4); ctx.lineWidth = 0.025; ctx.strokeStyle = '#CFC6B4'; ctx.stroke();
  });
}
// Rıza'nın önlüğü (önden): boyundan dize, un lekeli
function onluk(K, p) {
  const n = H.eklem(RZ, p, 'neck'), pe = H.eklem(RZ, p, 'pelvis'), s = p.s;
  if (p.view === 'side') {   // yandan: gövdenin ön yüzünde, boyundan dize
    const f = p.facing || 1, d = H.CARDS[RZ].torso.depth / 2 * s, xb = pe[0] + f * d * 0.15, xo = pe[0] + f * (d + 0.06 * s);
    K.poly([[n[0] + f * 0.1 * s, n[1] + 0.18 * s], [n[0] + f * (d + 0.02 * s), n[1] + 0.26 * s], [xo, pe[1] + 0.42 * s], [xb, pe[1] + 0.42 * s]], '#F8F5EE', LW * 0.6);
    K.line(n[0] + f * 0.1 * s, n[1] + 0.18 * s, n[0] - f * 0.02 * s, n[1] + 0.02 * s, 0.03 * s, '#E9E2D2');
    return;
  }
  const y0 = n[1] + 0.2 * s, y1 = pe[1] + 0.42 * s, w0 = 0.2 * s, w1 = 0.36 * s, cx = (n[0] + pe[0]) / 2;
  K.line(cx - w0, y0, n[0] - 0.12 * s, n[1] + 0.02 * s, 0.03 * s, '#E9E2D2'); K.line(cx + w0, y0, n[0] + 0.12 * s, n[1] + 0.02 * s, 0.03 * s, '#E9E2D2');
  K.poly([[cx - w0, y0], [cx + w0, y0], [cx + w0 * 1.05, pe[1] - 0.24 * s], [cx + w1, pe[1] - 0.18 * s], [cx + w1 * 0.96, y1], [cx - w1 * 0.96, y1], [cx - w1, pe[1] - 0.18 * s], [cx - w0 * 1.05, pe[1] - 0.24 * s]], '#F8F5EE', LW * 0.6);
  for (const [dx, dy, r] of [[-0.1, 0.05, 0.05], [0.14, 0.28, 0.04], [-0.18, 0.4, 0.035], [0.06, 0.52, 0.03]]) K.ell(cx + dx * s, y0 + dy * s, r * s * 1.4, r * s, '#E6E1D6', 0);
}
// Musa'nın kasketi (siperli)
function kasket(K, p) {
  basta(K, MU, p, ctx => {
    ctx.beginPath(); ctx.moveTo(-0.46, -0.26); ctx.bezierCurveTo(-0.5, -0.62, 0.5, -0.7, 0.5, -0.3); ctx.quadraticCurveTo(0, -0.38, -0.46, -0.26); ctx.closePath();
    ctx.fillStyle = '#4F4C48'; ctx.fill(); ctx.lineWidth = 0.05; ctx.strokeStyle = INK; ctx.stroke();
    if (p.view === 'side') { ctx.beginPath(); ctx.ellipse(0.36, -0.28, 0.3, 0.07, 0.1, 0, TAU); ctx.fillStyle = '#3E3B38'; ctx.fill(); ctx.stroke(); }
    else { ctx.beginPath(); ctx.ellipse(0.04, -0.27, 0.42, 0.08, 0.04, 0, TAU); ctx.fillStyle = '#3E3B38'; ctx.fill(); ctx.stroke(); }
  });
}
// Kepenek yakası: omuzlarda kalın keçe kenar
function kepenek(K, p) {
  const l = H.eklem(MU, p, 'shL'), r = H.eklem(MU, p, 'shR'), n = H.eklem(MU, p, 'neck'), s = p.s;
  K.poly([[l[0] - 0.06 * s, l[1] - 0.02 * s], [n[0], n[1] + 0.2 * s], [r[0] + 0.06 * s, r[1] - 0.02 * s], [r[0] + 0.02 * s, r[1] + 0.1 * s], [n[0], n[1] + 0.3 * s], [l[0] - 0.02 * s, l[1] + 0.1 * s]], '#8C6A48', LW * 0.5);
}

const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  sevgi: { brow: 0.05, browTilt: -0.1, eye: 0.78, pupil: 1, curve: 0.46, open: 0, w: 1.0 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.92, pupil: 1, curve: 0.36, open: 0, w: 1.0 },
  kizgin: { brow: -0.02, browTilt: 0.4, eye: 0.9, pupil: 1, curve: -0.2, open: 0, w: 0.85 },
  itiraz: { brow: 0.04, browTilt: 0.26, eye: 1.0, pupil: 1, curve: -0.12, open: 0, w: 0.85 },
  surat: { brow: 0.0, browTilt: 0.3, eye: 0.9, pupil: 1, curve: -0.3, open: 0, w: 0.8 },
  suphe: { brow: 0.02, browTilt: 0.18, eye: 0.78, pupil: 1, curve: -0.08, open: 0, w: 0.8 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
  emin: { brow: -0.02, browTilt: 0.14, eye: 0.9, pupil: 1, curve: 0.3, open: 0, w: 0.95 },
};

// ═══════════════════════════ Nesneler ═══════════════════════════
// Köy ekmeği (somun): yuvarlak, kızarmış; üstünde kesik çizgisi yok
function somun(K, [x, y], k = 1, rot = 0) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  K.ell(0, 0, 62, 36, '#C98A4A', LW * 0.7);
  K.ell(-8, -10, 42, 16, '#DDA463', 0);
  K.ell(-18, -14, 14, 5, '#EBC48A', 0);
  ctx.restore();
}
// Değnek: tek, bütün, yontulmamış fındık dalı (işaretsiz). c = tutuş noktası, a = açı (rad), L = boy; tutuş oranı u (0 sol uç, 1 sağ uç)
function degnek(K, c, a, L = 250, u = 0.5) {
  const dx = Math.cos(a), dy = Math.sin(a), p0 = [c[0] - dx * L * u, c[1] - dy * L * u], p1 = [c[0] + dx * L * (1 - u), c[1] + dy * L * (1 - u)];
  H.strokeLine(K.ctx, p0, p1, 25, INK); H.strokeLine(K.ctx, p0, p1, 16, '#8A6A48');
  H.strokeLine(K.ctx, [p0[0] + dy * 2, p0[1] - dx * 2], [p1[0] + dy * 2, p1[1] - dx * 2], 3, '#A88660');
  // kabuk düğümü (yontulmamış; çatal ya da çıkıntı yok)
  K.ell(lerp(p0[0], p1[0], 0.7), lerp(p0[1], p1[1], 0.7), 6, 4, '#6E5236', 0, a);
}
// Çakı (kapalı): ahşap sap, pirinç uçlar; ağız görünmez
function caki(K, [x, y], rot = 0, k = 1) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  K.rect(-36, -13, 72, 26, '#C8372F', LW * 0.55, 13);
  K.rect(-36, -13, 13, 26, '#C9CDD0', LW * 0.45, 8); K.rect(23, -13, 13, 26, '#C9CDD0', LW * 0.45, 8);
  K.rect(-6, -5, 12, 10, '#F4F1EA', 2, 3);
  ctx.restore();
}
// Bozuk paralar (avuçta)
function paralar(K, [x, y]) { for (const [dx, dy] of [[-12, 4], [8, 0], [-2, -8], [14, 10]]) K.ell(x + dx, y + dy, 12, 8, '#D8B45A', LW * 0.35); }
// Çoban sopası: el noktasından yere, tepede kıvrık uç (bütün, işaretsiz)
function copanSopa(K, el, zemin = 1500) {
  const top = [el[0] + 6, el[1] - 210], bot = [el[0] - 6, zemin - 4];
  H.strokeLine(K.ctx, bot, top, 20, INK); H.strokeLine(K.ctx, bot, top, 12, '#6E5236');
  const { ctx } = K; ctx.save(); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.bezierCurveTo(top[0] + 2, top[1] - 56, top[0] - 64, top[1] - 62, top[0] - 60, top[1] - 18);
  ctx.lineWidth = 20; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = '#6E5236'; ctx.stroke();
  ctx.restore();
}
function cayBardak(K, [x, y], t, k = 1, o = 0) {   // tabaklı ince belli çay bardağı + buhar (döngü)
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  K.ell(0, 0, 26, 7, '#F4F1EA', LW * 0.4);
  ctx.beginPath(); ctx.moveTo(-14, -52); ctx.quadraticCurveTo(-5, -30, -12, -4); ctx.lineTo(12, -4); ctx.quadraticCurveTo(5, -30, 14, -52); ctx.closePath();
  K.fs('rgba(240,246,244,0.9)', LW * 0.45);
  ctx.beginPath(); ctx.moveTo(-11, -42); ctx.quadraticCurveTo(-4, -30, -10, -6); ctx.lineTo(10, -6); ctx.quadraticCurveTo(4, -30, 11, -42); ctx.closePath();
  ctx.fillStyle = '#B5482A'; ctx.fill(); ctx.restore();
  H.buhar(K, x, y - 58 * k, t + o, { k: 0.6 * k, n: 2, periyot: 2.2, renk: '#FFFFFF' });
}

// ═══════════════════════════ Mekân 1: köy evinin önü, bugün ═══════════════════════════
const EV = 'b119_ev';
const ISIK_E = { ...M.ISIK.gunduz, gok: '#EAD9B6', k: 0 };
const SEHPA = { x: 150, ust: 1330 };
const TAVUK = { x: 900 };
function tavuk(K, t) {   // gagalayan tavuk (döngü 2,6 sn): iki adım, iki gagalama
  const P = 2.6, f = ((t % P) + P) % P, x = TAVUK.x + 22 * ease.state(seg(f, 0.2, 0.5)) - 22 * ease.state(seg(f, 1.7, 0.5)), y = 1478;
  const gag = Math.sin(Math.PI * seg(f, 0.9, 0.3)) + Math.sin(Math.PI * seg(f, 2.3, 0.25));
  const { ctx } = K; ctx.save(); ctx.translate(x, y);
  K.line(-8, 0, -10, 22, 4, '#C98A2E'); K.line(10, 0, 12, 22, 4, '#C98A2E');
  K.ell(0, -30, 46, 32, '#B5683A', LW * 0.6);
  K.poly([[-40, -42], [-66, -74], [-58, -30]], '#8E4E2A', LW * 0.5);
  ctx.save(); ctx.translate(34, -50 + 34 * gag); ctx.rotate(0.9 * gag);
  K.circ(0, 0, 17, '#B5683A', LW * 0.5); K.poly([[-4, -16], [2, -26], [8, -15]], '#D0453A', 2);
  K.poly([[14, -3], [28, 2], [14, 6]], '#E3B34A', 2); K.circ(5, -4, 3, INK, 0);
  ctx.restore(); ctx.restore();
}
function asma(K, t) {   // saçak altında asma: yapraklar sallanır (döngü)
  K.line(-500, 560, 1500, 560, 10, INK); K.line(-500, 560, 1500, 560, 5, '#7A5A3E');
  for (let i = 0; i < 22; i++) {
    const x = -460 + i * 88, a = Math.PI / 2 + 0.5 * ((i % 3) - 1) + 0.08 * Math.sin(TAU * t / 2.6 + i * 0.9);
    H.yaprak(K, x, 566, 70 + (i % 3) * 14, a, i % 2 ? '#6F9A57' : '#5E8A48', 1);
  }
}
function pencereEv(K, t) {   // mavi pervazlı pencere + saksı sardunyalar
  const x = 380, y = 640, w = 250, h = 250;
  K.rect(x - 18, y - 18, w + 36, h + 36, '#5E8FA8', LW * 0.8, 6);
  K.rect(x, y, w, h, '#D6E2DC', LW * 0.6, 2);
  K.rect(x + 14, y + 10, w / 2 - 22, h - 20, '#FBF8F1', 0, 2);   // tül perde
  K.line(x + w / 2, y, x + w / 2, y + h, 8, '#5E8FA8'); K.line(x, y + h / 2, x + w, y + h / 2, 8, '#5E8FA8');
  K.rect(x - 34, y + h + 16, w + 68, 22, '#8C6A44', LW * 0.6, 4);
  for (const [px, i] of [[x + 30, 0], [x + w - 30, 1]]) {
    K.poly([[px - 30, y + h - 46], [px + 30, y + h - 46], [px + 23, y + h + 16], [px - 23, y + h + 16]], '#C0603A', LW * 0.55);
    for (const [a, l] of [[-0.6, 56], [-0.1, 66], [0.5, 54]]) H.yaprak(K, px, y + h - 46, l, -Math.PI / 2 + a + 0.05 * Math.sin(TAU * t / 2.4 + i), PAL.green, 1);
    for (const [dx, dy] of [[-22, -108], [6, -122], [28, -96]]) K.circ(px + dx, y + h + dy, 12, '#D9603F', LW * 0.4);
  }
}
function sedirEv(K) {   // duvar dibinde eski tahta sedir
  K.rect(-300, 1250, 1500, 28, '#9A6E44', LW * 0.7, 6);
  for (const x of [-260, 200, 660, 1120]) K.rect(x, 1278, 22, 222, '#7A5638', LW * 0.6, 3);
  K.rect(-300, 1186, 1500, 64, '#B5482A', LW * 0.6, 12);
  for (let x = -280; x < 1180; x += 90) K.poly([[x, 1218], [x + 22, 1196], [x + 44, 1218], [x + 22, 1240]], '#E3B34A', 2);
}
function sehpa(K, t, ekmekVar) {   // alçak sehpa: iki çay (buhar döngü), bugün ekmek
  const { x, ust } = SEHPA;
  K.line(x - 90, ust, x - 100, 1500, 14, INK); K.line(x + 90, ust, x + 100, 1500, 14, INK);
  K.line(x - 90, ust, x - 100, 1500, 7, '#8E6A44'); K.line(x + 90, ust, x + 100, 1500, 7, '#8E6A44');
  K.rect(x - 130, ust - 16, 260, 24, '#B07A48', LW * 0.7, 6);
  cayBardak(K, [x - 70, ust - 16], t, 1.1, 0); cayBardak(K, [x - 18, ust - 16], t, 1.1, 0.9);
  if (ekmekVar) { K.ell(x + 66, ust - 18, 62, 10, '#F4EFE3', LW * 0.45); somun(K, [x + 66, ust - 44], 0.9); }
}
M.mekanEkle(EV, {
  gen: [-500, 1500], dongu: ['asma yaprakları', 'çay buharı', 'gagalayan tavuk'],
  arka(K, t, { durum }) {
    M.acikHava(K, { x0: -600, x1: 1600, floorY: 1500, isik: ISIK_E, zemin: 'cim', gunes: null, ay: null, siluet: false, bulutlar: true, t });
    // taş duvarlı ev cephesi
    K.rect(-600, 520, 2200, 980, '#D9C9A6', LW * 0.8, 0);
    for (let r = 0; r < 12; r++) for (let x = -600 + (r % 2) * 70; x < 1600; x += 140) K.rect(x + 6, 530 + r * 80, 128, 68, '#CDBB95', 2.5, 12);
    K.poly([[-620, 540], [1620, 540], [1660, 480], [-660, 480]], '#9C4A38', LW * 0.8);   // saçak
    pencereEv(K, t);
    // ahşap kapı (sağda)
    K.rect(1030, 820, 240, 680, '#7A5638', LW * 0.8, 6);
    for (let i = 0; i < 3; i++) K.rect(1050, 846 + i * 214, 200, 190, '#8C6644', LW * 0.45, 4);
    sedirEv(K);
    asma(K, t);
    sehpa(K, t, !!durum?.ekmek);
    tavuk(K, t);
  },
});

// ═══════════════════════════ Mekân 2: köy fırını, 1964 ═══════════════════════════
const FIRIN = 'b119_firin';
const ISIK_F = { ...M.ISIK.gunduz, gok: '#DCE8E4', k: 0 };
const TEZ = { x0: 560, x1: 1240, ust: 1236 };   // tezgâh
const OCAK = { x: 1000, y: 1010, w: 200, h: 190 };   // kemerli fırın ağzı (iç duvarda)
function koyun(K, x, y, k, t, i) {   // otlayan koyun (döngü): yavaş yürür, başı eğilip kalkar
  const P = 3.4 + (i % 3) * 0.7, f = (((t + i * 1.3) % P) + P) % P, eg = Math.sin(Math.PI * seg(f, 0.6, 1.6));
  const { ctx } = K; ctx.save(); ctx.translate(x + 14 * Math.sin(TAU * (t + i) / 9), y); ctx.scale(k * (i % 2 ? -1 : 1), k);
  for (const lx of [-22, -8, 12, 24]) K.line(lx, 0, lx, 26, 5, INK);
  for (const [dx, dy, r] of [[-20, -16, 22], [0, -22, 24], [20, -16, 22], [-8, -4, 22], [12, -4, 22]]) K.circ(dx, dy, r, '#F3F0E8', LW * 0.45);
  ctx.save(); ctx.translate(40, -16 + 16 * eg); ctx.rotate(0.5 * eg);
  K.ell(0, 0, 16, 12, '#3A3532', LW * 0.4); K.ell(-6, -10, 8, 4, '#3A3532', 0);
  ctx.restore(); ctx.restore();
}
function tepeler(K, t) {
  const { ctx } = K;
  ctx.save(); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-700, 1180); ctx.quadraticCurveTo(-400, 980, -100, 1120); ctx.quadraticCurveTo(220, 1000, 600, 1140); ctx.lineTo(600, 1500); ctx.lineTo(-700, 1500); ctx.closePath();
  ctx.fillStyle = '#A9B88A'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-700, 1300); ctx.quadraticCurveTo(-300, 1200, 100, 1290); ctx.quadraticCurveTo(360, 1250, 600, 1300); ctx.lineTo(600, 1500); ctx.lineTo(-700, 1500); ctx.closePath();
  ctx.fillStyle = '#93A671'; ctx.fill(); ctx.stroke();
  ctx.restore();
  // kavaklar
  for (const [x, y] of [[-260, 1060], [-200, 1070]]) { K.line(x, y + 50, x, y - 40, 6, '#6A5440'); K.ell(x, y - 60, 20, 70, '#7E9A5A', 3); }
  // koyunlar (uzakta)
  for (const [x, y, k, i] of [[-420, 1150, 0.62, 0], [-330, 1170, 0.6, 1], [-30, 1135, 0.55, 2], [60, 1150, 0.58, 3], [180, 1120, 0.5, 4]]) koyun(K, x, y, k, t, i);
}
function firinBina(K, t) {
  // taş bina
  K.rect(TEZ.x0 - 40, 560, 1400, 940, '#CDBB95', LW * 0.8, 0);
  for (let r = 0; r < 11; r++) for (let x = TEZ.x0 - 40 + (r % 2) * 60; x < TEZ.x0 + 1360; x += 120) K.rect(x + 6, 570 + r * 84, 108, 72, '#D9C9A6', 2.5, 12);
  K.poly([[TEZ.x0 - 70, 580], [TEZ.x0 + 1400, 580], [TEZ.x0 + 1440, 520], [TEZ.x0 - 110, 520]], '#9C4A38', LW * 0.8);
  // dükkân ağzı (içerisi sıcak loş)
  K.rect(TEZ.x0, 760, TEZ.x1 - TEZ.x0, 740, '#6B4A34', LW * 0.8, 4);
  K.rect(TEZ.x0, 760, TEZ.x1 - TEZ.x0, 26, '#5A3C28', 0, 0);
  // iç duvarda kemerli fırın ağzı + ateş (döngü)
  const { x, y, w, h } = OCAK, { ctx } = K;
  K.rect(x - w / 2 - 40, y - h / 2 - 50, w + 80, h + 120, '#B8A27C', LW * 0.6, 60);
  ctx.save(); ctx.beginPath(); ctx.moveTo(x - w / 2, y + h / 2); ctx.lineTo(x - w / 2, y - h / 6); ctx.quadraticCurveTo(x, y - h / 2 - 50, x + w / 2, y - h / 6); ctx.lineTo(x + w / 2, y + h / 2); ctx.closePath();
  ctx.fillStyle = '#3A1E14'; ctx.fill(); ctx.lineWidth = LW * 0.7; ctx.strokeStyle = INK; ctx.stroke(); ctx.clip();
  K.rect(x - w / 2, y + h / 2 - 50, w, 50, '#7A2A18', 0, 0);
  for (let i = 0; i < 5; i++) H.alev(K, x - 70 + i * 35, y + h / 2 - 10, 0.75, t, { i });
  ctx.restore();
  // raf ve somunlar (içeride, solda)
  K.rect(TEZ.x0 + 20, 930, 300, 16, '#8C6A44', LW * 0.5, 3);
  for (let i = 0; i < 4; i++) somun(K, [TEZ.x0 + 70 + i * 68, 904], 0.62);
}
function tezgah(K, t) {   // tahta tezgâh (Rıza'nın önünde) + buharı tüten somunlar
  const { x0, x1, ust } = TEZ;
  K.rect(x0 - 20, ust, x1 - x0 + 40, 1500 - ust, '#9A6E44', LW * 0.8, 4);
  for (let x = x0 + 40; x < x1; x += 110) K.line(x, ust + 30, x, 1500, 3, '#86603B');
  K.rect(x0 - 34, ust - 14, x1 - x0 + 68, 28, '#B07A48', LW * 0.7, 6);
  for (const [dx, i] of [[960 - x0, 0], [1080 - x0, 1]]) { somun(K, [x0 + dx, ust - 36], 0.95); H.buhar(K, x0 + dx, ust - 76, t + i * 0.8, { k: 0.75, n: 2, periyot: 2.4, renk: '#FFFFFF' }); }
}
M.mekanEkle(FIRIN, {
  gen: [-700, 1700], dongu: ['fırın ateşi', 'ekmek buharı', 'otlayan koyunlar', 'bulutlar'],
  arka(K, t) {
    M.acikHava(K, { x0: -800, x1: 1800, floorY: 1500, isik: ISIK_F, zemin: 'cim', gunes: null, ay: null, siluet: false, bulutlar: true, t });
    tepeler(K, t);
    firinBina(K, t);
  },
  on(K, t) { tezgah(K, t); },
});

// ═══════════════════════════ Kadraj ═══════════════════════════
function basUst(key, x) {
  const p = H.kisi(key, { x, y: 1500, s: SC[key], ...POZ.dur }), h = H.eklem(key, p, 'head');
  return h[1] - 0.68 * p.s;
}
function kadraj(ks, z, cx, ka = 620) { const top = Math.min(...ks.map(([k, x]) => basUst(k, x))); return [z, cx, Math.round(top + (960 - ka) / z)]; }
const X = { ada: 305, dede: 670, musa: 360, riza: 740 };

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, sayac: cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05, cevap: T('d3>') + 0.15,
    h1: T('h1'), firinci: T('h1:2'), musa1: T('h1:6'), h1s: T('h1>'),
    h2: T('h2'), ekmek2: T('h2:5'), ay2: T('h2:7'), h2s: T('h2>'),
    r1: T('r1'), otuz: T('r1:0'), sen1: T('r1:4'), eksik: T('r1:5'), r1s: T('r1>'),
    m1: T('m1'), yirmi: T('m1:0'), aldim: T('m1:2'), sen2: T('m1:4'), fazla: T('m1:5'), m1s: T('m1>'),
    h3: T('h3'), centik: T('h3:2'), iki3: T('h3:4'), ikisinin: T('h3:7'), kimse: T('h3:10'), h3s: T('h3>'),
    h4: T('h4'), degnek: T('h4:1'), cakiyla: T('h4:4'), bir4: T('h4:10'), h4s: T('h4>'),
    a1: T('a1'), a1deg: T('a1:3'), a1caki: T('a1:6'), a1s: T('a1>'),
  };
  tm.gecmisKes = tm.h2 - 0.3; tm.rizaKes = tm.r1 - 0.45; tm.musaKes = tm.m1 - 0.25; tm.kusKes = tm.h3 - 0.35;
  tm.bugunKes = tm.h4 - 0.4; tm.adaKes = tm.a1 - 0.25; tm.insKes = cd - 4.6;
  tm.ver = tm.ekmek2 - 0.45;              // somun Rıza'dan Musa'ya
  tm.ver2 = tm.insKes + 0.9;              // sayaç sonu: yine sabah, yine somun
  tm.cep = tm.cakiyla - 0.3;              // sol el cebe gider
  const K0 = {
    bugun: kadraj([[ADA, X.ada], ['hikmet', X.dede]], 1.28, 515, 620),
    firin: kadraj([[MU, X.musa], [RZ, X.riza]], 1.2, 545, 620),
    riza: kadraj([[RZ, X.riza]], 1.42, 760, 640),
    musa: kadraj([[MU, X.musa]], 1.42, 360, 640),
    kus: kadraj([[MU, X.musa], [RZ, X.riza]], 1.1, 565, 630),
    bugun2: kadraj([[ADA, X.ada], ['hikmet', X.dede]], 1.28, 515, 620),
    ada: kadraj([[ADA, X.ada], ['hikmet', X.dede]], 1.4, 505, 490),   // 6 Ara: iki satırlık soru balonu Ada'nın yüzüne binmesin diye yüzler yukarıda
    ins: kadraj([[MU, X.musa], [RZ, X.riza]], 1.2, 540, 620),
    buldum: kadraj([[ADA, X.ada], ['hikmet', X.dede]], 1.5, 540, 620),   // 6 Ara: Buldum'u dede söyler, ikisi kadrajda
  };
  tm.K0 = K0;
  const it = (k, f = 1.025, dx = 0, dy = 0) => [k[0] * f, k[1] + dx, k[2] + dy];
  const film = H.sahneler([
    { id: 'bugun', t0: 0, dunya: 'ev', kay: [-30, 0], cam: [[0, ...K0.bugun], [tm.gecmisKes - 0.1, ...it(K0.bugun, 1.03, -10)]] },
    { id: 'sabah', t0: tm.gecmisKes, dunya: 'firin', gecmis: true, kay: [-30, 0], cam: [[0, ...it(K0.firin, 1, 30)], [tm.rizaKes - 0.1, ...it(K0.firin, 1.04, 0)]] },
    { id: 'riza', t0: tm.rizaKes, dunya: 'firin', gecmis: true, cam: [[0, ...K0.riza], [tm.musaKes - 0.1, ...it(K0.riza, 1.03, 6)]] },
    { id: 'musa', t0: tm.musaKes, dunya: 'firin', gecmis: true, cam: [[0, ...K0.musa], [tm.kusKes - 0.1, ...it(K0.musa, 1.03, -6)]] },
    { id: 'kus', t0: tm.kusKes, dunya: 'firin', gecmis: true, cam: [[0, ...K0.kus], [tm.bugunKes - 0.1, ...it(K0.kus, 1.05, 0)]] },
    { id: 'bugun2', t0: tm.bugunKes, dunya: 'ev', kay: [30, 0], cam: [[0, ...it(K0.bugun2, 1, -20)], [tm.adaKes - 0.1, ...it(K0.bugun2, 1.04, 0)]] },
    { id: 'ada', t0: tm.adaKes, dunya: 'ev', cam: [[0, ...K0.ada]] },
    { id: 'ins', t0: tm.insKes, dunya: 'firin', gecmis: true, cam: [[0, ...K0.ins]] },
    { id: 'buldum', t0: tm.buldum - 0.05, dunya: 'ev', kisa: true, cam: [[0, ...K0.buldum]] },
    { id: 'cevap', t0: tm.cevap, dunya: 'ev', cam: [[0, ...K0.bugun2], [tm.end - 0.2, ...it(K0.bugun2, 1.03)]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef|sert kesme sayısı|zoom|kalış/.test(w)) console.error('sahne uyarısı: ' + w);
  // 6 Ara (YAYIN_KURALLARI §4): çocuk seslendirilmez; a1/d3/d4/d6 Hikmet'in sesi ve ağzıyla. Ada'nın ağzı hiç oynamaz.
  const KIM = { r1: RZ, m1: MU };
  const kim = l => KIM[l.id] ? { ...l, who: KIM[l.id] } : l;
  const tlS = { ...tl, lines: tl.lines.map(kim) };
  return { tm, film, tlS, tlA: { ...tl, lines: [] }, tlD: tlS };
}

// ═══════════════════════════ draw ═══════════════════════════
const YA0 = 1240;
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.008,
  kamera(cam, t, B) {
    const { tm } = S, id = B.sc.id;
    if (id === 'ada' && t >= tm.sayac) itme(cam, clamp01((t - tm.sayac) / (tm.insKes - tm.sayac)), 0.07, 8, 0, 540, 560);
    if (id === 'ada' && t < tm.sayac) itme(cam, clamp01((t - tm.adaKes) / (tm.sayac - tm.adaKes)), 0.015, 0, 0, 540, 560);
    if (id === 'ins') itme(cam, clamp01((t - tm.insKes) / (tm.buldum - tm.insKes)), 0.08, 24, 0, 540, 620);
  },
  dunya(K, t, B) {
    if (B.sc.dunya === 'firin') firinSahne(K, t, S, B);
    else evSahne(K, t, S, B);
  },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (YA0 - 185 - 960) / B.cam.zoom]; }
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    H.saatRozet(K, t, tm.gecmisKes, { x: 960, y: 1120, r: 64, saat: 16.5, tur: 6.5, yon: -1 });
    if (id === 'sabah') H.zamanHapi(K, t, tm.gecmisKes + 0.2, tm.gecmisKes + 1.8, '1964', { x: 330, y: 610, saat: 7.5 });
    if (id === 'riza') H.zamanHapi(K, t, tm.rizaKes + 0.2, tm.rizaKes + 1.75, 'AY SONU', { x: 330, y: 610, saat: 7.5 });
    sayac(K, t, tm.cd, { dur: ep.cdSure || 10 });
    const anlat = !!B.sc.gecmis;   // geçmişte anlatıcı (dede) kadrajda yok: balon kuyruksuz
    if (t < tm.end && !(t >= tm.sayac + 0.05 && t < tm.buldum - 0.05)) H.altyazi(K, S.tlS, t, B.cam, anlat ? Object.fromEntries(Object.entries(kb).filter(([k]) => k !== 'hikmet')) : kb, { y: id === 'ada' ? 1262 : YA0, split: { h1: 6, h3: 7, h4: 8 }, kuyruksuz: anlat && (t < tm.r1 - 0.1 || t > tm.m1s + 0.1) });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});
function itme(cam, u, z, dx = 0, o = 0, ax = 540, ay = 540) {
  const z0 = cam.zoom, z1 = z0 * (1 + z * (u - o)), wx = cam.cx + (ax - 540) / z0, wy = cam.cy + (ay - 960) / z0;
  cam.zoom = z1; cam.cx = wx - (ax - 540) / z1 + dx * (u - o); cam.cy = wy - (ay - 960) / z1;
}

// "SEN DE DÜŞÜN!" sayacı (117 ile aynı yerleşim: kartın altında, yüzlerin üstünde değil)
function sayac(K, t, t1, { dur = 10 } = {}) {
  const t0 = t1 - dur;
  if (t < t0 - 0.05 || t >= t1) return;
  const { ctx } = K, inU = H.spring(t - (t0 - 0.05), H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, t1 - 0.3, 0.3));
  const left = Math.max(0, t1 - t), n = Math.min(dur, Math.ceil(left - 1e-6)), since = 1 - (left % 1 || 1);
  const pulse = 1 + 0.16 * (1 - ease.enter(clamp01(since / 0.35)));
  const hot = n <= 3, x = 170, y = 580, r = 52;
  ctx.save(); ctx.translate(x, y); ctx.scale(inU * out, inU * out);
  K.circ(8, 10, r, INK, 0); K.circ(0, 0, r, PAL.paper, LW);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r - 11, -Math.PI / 2, -Math.PI / 2 + TAU * (left / dur)); ctx.closePath();
  ctx.fillStyle = hot ? PAL.coral : PAL.mustard; ctx.fill();
  K.circ(0, 0, r * 0.66, PAL.paper, LW * 0.8);
  ctx.save(); ctx.scale(pulse, pulse); K.text(String(Math.max(n, 0)), 0, 17, 48, hot ? PAL.red : INK, 900); ctx.restore();
  ctx.restore();
  ctx.save(); ctx.translate(450, 580); ctx.scale(inU * out, inU * out);
  ctx.font = '900 46px Rubik'; const bw = ctx.measureText('SEN DE DÜŞÜN!').width + 50;
  K.rect(-bw / 2 + 7, -33 + 9, bw, 66, INK, 0, 33); K.rect(-bw / 2, -33, bw, 66, PAL.mustard, LW, 33);
  K.text('SEN DE DÜŞÜN!', 0, 16, 46, INK, 900);
  ctx.restore();
}

const bak = (k, p, q) => { const h = H.eklem(k, p, 'head'); return [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / 420))]; };
const onden = (key, x, o = {}) => H.kisi(key, { x, y: 1500, s: SC[key], ...POZ.dur, expr: IF.notr, head: { tilt: 0, look: [0, 0] }, ...o });
const BAS = (key, p) => H.eklem(key, p, 'head');
const BELDE = { armL: { sh: 38, el: -118 }, armR: { sh: 38, el: -118 } };
const karPoz = (p, q, u) => { for (const k of ['armL', 'armR']) if (q[k]) p[k] = { sh: lerp(p[k].sh, q[k].sh, u), el: lerp(p[k].el, q[k].el, u) }; return p; };

// ═══════════════════════════ Bugün: köy evinin önü ═══════════════════════════
function evSahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tlD = S.tlD;
  const ilk = id === 'bugun';
  M.mekanCiz(K, EV, 'arka', t, { durum: { ekmek: !ilk } });
  const sayacta = id === 'ada' && t >= tm.sayac;

  // ——— Ada ———
  const ap = onden(ADA, X.ada, { expr: IF.tebessum });
  const aO = { heads };
  // ——— Dede ———
  const dp = onden('hikmet', X.dede, { expr: IF.sevgi });
  const dO = { heads };
  let ekmek = null, deg = null, ck = null;

  if (ilk) {
    // kare 0: somun iki elde; 0,3 sn'de hafifçe kalkar, dede ona bakar; "fırıncı"da Ada'ya döner
    const u = ease.enter(seg(t, 0.3, 0.45));
    ekmek = [X.dede - 6, 1150 - 30 * u];
    dO.L = [[ekmek[0] - 58, ekmek[1] + 6], 1, 'B']; dO.R = [[ekmek[0] + 58, ekmek[1] + 6], 1, 'B'];
    dp.head.look = t < tm.firinci - 0.1 ? bak('hikmet', dp, ekmek) : bak('hikmet', dp, BAS(ADA, ap));
    dp.expr = t < tm.firinci - 0.1 ? IF.sevgi : IF.tebessum;
    ap.head.look = t < tm.firinci ? bak(ADA, ap, ekmek) : bak(ADA, ap, BAS('hikmet', dp));
    ap.expr = t < tm.firinci ? IF.tebessum : IF.merak;
    H.onayla(ap, t, tm.musa1, 1, 0.34);
  } else {
    // değnek sağ elde (dış yanda, yüze binmez); "değnek"te hafifçe kalkar; "çakıyla"da sol el yelek cebinden kapalı çakıyı çıkarır
    // a1'de ("değnek") soruyu sorarken değneği yine hafifçe kaldırır; Buldum'da kısa bir kaldırış
    const kalk = Math.max(pIn(t, tm.degnek - 0.15, tm.cakiyla + 0.1, 0.3, 0.35), id === 'ada' ? pIn(t, tm.a1deg - 0.15, tm.a1caki + 0.1, 0.3, 0.35) : 0,
      id === 'buldum' ? Math.sin(Math.PI * seg(t, tm.buldum - 0.03, 0.5)) : 0);
    const dn = sayacta ? 11 * Math.sin(TAU * (t - tm.sayac) / 3.2) * W(t, tm.sayac + 0.2, 0.4) : 0;
    const el = [X.dede + 70, 1140 - 30 * kalk];
    deg = { c: [el[0], el[1] - 2], a: (-12 + dn) * Math.PI / 180, L: 240, u: 0.48 };
    dO.R = [el, 1, 'B'];
    const cebe = W(t, tm.cep, 0.28), cik = W(t, tm.cep + 0.4, 0.35);
    if (id === 'buldum' || id === 'cevap' || t >= tm.cep) {
      const cep = [X.dede - 30, 1170], sun = [X.dede - 115, 1110];
      const hed = id === 'bugun2' ? kar(kar(H.elYeri('hikmet', dp, 'L', 'asagi'), cep, cebe), sun, cik) : sun;
      dO.L = [hed, 1, 'A'];
      if (id !== 'bugun2' || cik > 0.05) ck = [hed[0] - 4, hed[1] - 40];
    }
    dp.expr = IF.sevgi;
    dp.head.look = t < tm.degnek - 0.1 ? bak('hikmet', dp, BAS(ADA, ap)) : t < tm.cakiyla + 0.2 ? bak('hikmet', dp, deg.c) : t < tm.bir4 - 0.2 ? bak('hikmet', dp, ck || deg.c) : bak('hikmet', dp, BAS(ADA, ap));
    if (t >= tm.bir4 - 0.2) dp.expr = IF.tebessum;
    if (id === 'ada') { dp.expr = IF.tebessum; dp.head.look = t > tm.a1deg - 0.1 && t < tm.a1caki + 0.2 ? bak('hikmet', dp, deg.c) : bak('hikmet', dp, BAS(ADA, ap)); }
    if (id === 'buldum') { dp.expr = IF.gulus; dp.head.look = bak('hikmet', dp, BAS(ADA, ap)); }
    if (sayacta) {   // dede değneği ağır ağır çevirir, ona bakar; arada Ada'ya göz ucuyla bakar
      const c0 = tm.sayac; dp.expr = IF.emin;
      dp.head.look = t < c0 + 3.2 ? bak('hikmet', dp, deg.c) : t < c0 + 4.4 ? bak('hikmet', dp, BAS(ADA, ap)) : bak('hikmet', dp, deg.c);
    }
    // Ada: değneğe, çakıya, dedeye bakar
    ap.expr = IF.merak;
    ap.head.look = t < tm.degnek ? bak(ADA, ap, BAS('hikmet', dp)) : t < tm.cakiyla + 0.3 ? bak(ADA, ap, deg.c) : t < tm.bir4 ? bak(ADA, ap, ck || deg.c) : bak(ADA, ap, BAS('hikmet', dp));
    if (id === 'ada') { ap.expr = t < tm.a1s ? IF.merak : IF.dusun; ap.head.look = t > tm.a1deg && t < tm.a1caki + 0.3 ? bak(ADA, ap, deg.c) : bak(ADA, ap, BAS('hikmet', dp)); }
    if (sayacta) {   // eli çenede, değneğe bakar
      const c0 = tm.sayac, ch = W(t, c0 + 0.3, 0.4);
      ap.expr = IF.dusun; karPoz(ap, { armR: { sh: 18, el: -168 } }, ch);
      ap.head.look = t < c0 + 2.4 ? bak(ADA, ap, deg.c) : t < c0 + 3.6 ? [0.35, -0.3] : bak(ADA, ap, deg.c);
    }
    if (id === 'buldum' || id === 'cevap') { ap.expr = IF.gulus; ap.head.look = bak(ADA, ap, BAS('hikmet', dp)); }   // dinler, ağzı kapalı
  }

  // ——— Çizim: dede, nesneleri, Ada ———
  {
    const dc = oyna(K, t, tlD, 'hikmet', dp, dO);
    if (ekmek) { somun(K, ekmek, 1.0); dc.tut('L'); dc.tut('R'); }
    if (deg) { degnek(K, deg.c, deg.a, deg.L, deg.u); dc.tut('R'); }
    if (ck) { caki(K, ck, -0.35, 1.05); dc.tut('L'); }
  }
  const ac = oyna(K, t, tlD, ADA, ap, aO); yaka(K, ap);
  void ac;
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, BAS('hikmet', dp), { son: tm.proof, k: dp.s / 245 });
}

// ═══════════════════════════ 1964: köy fırını ═══════════════════════════
function firinSahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tlD = S.tlD;
  M.mekanCiz(K, FIRIN, 'arka', t);
  let mp = onden(MU, X.musa, { expr: IF.notr }), rp = onden(RZ, X.riza, { expr: IF.notr });
  let mGoz = 0, rGoz = 0;
  const mO = { heads }, rO = { heads };
  const SOPA_EL = () => H.elYeri(MU, mp, 'L', 'asagi');
  mO.L = [[X.musa - 112, 1250], 1, 'A'];   // sopa sol elde (dış yanda)
  let som = null, somEl = null, para = null;
  const mVar = id !== 'riza', rVar = id !== 'musa';
  let mSonra = null, rSonra = null;

  if (id === 'sabah' || id === 'ins') {
    // somun Rıza'dan Musa'ya (tezgâhın üstünden); "ay sonunda"da ikisi baş sallar
    const tv = id === 'sabah' ? tm.ver : tm.ver2;
    const A = [X.riza - 130, 1196], Bm = [X.musa + 112, 1112];   // Musa somunu göğüs hizasında tutar (altyazının üstünde)
    const v = H.elVer(t, tv, A, Bm, { bulus: [575, 1178], uzat: 0.42, ortak: 0.2, cek: 0.45 });
    som = v.p;
    const ver = t < v.tB;
    rO.L = [[v.p[0] + 52, v.p[1] + 4], 1, 'B'];
    if (!ver) rO.L = [kar([v.M[0] + 52, v.M[1] + 4], H.elYeri(RZ, rp, 'L', 'asagi'), W(t, v.tB, 0.4)), 1, 'B'];
    mO.R = [[v.p[0] - 48, v.p[1] + 6], ver ? v.alW : 1, 'B'];
    somEl = ver ? (v.alW > 0.85 ? 'iki' : 'riza') : 'musa';
    rp.expr = IF.tebessum; mp.expr = IF.notr;
    rp.head.look = t < tv + 0.6 ? bak(RZ, rp, som) : bak(RZ, rp, BAS(MU, mp));
    mp.head.look = t < tv + 0.6 ? bak(MU, mp, som) : bak(MU, mp, BAS(RZ, rp));
    if (id === 'sabah') { H.onayla(mp, t, tm.ay2 - 0.05, 1, 0.36); H.onayla(rp, t, tm.ay2 + 0.1, 1, 0.36); }
    if (id === 'ins') {   // sayaç sonu: ikisi birbirini süzer
      rp.expr = t < tv + 0.8 ? IF.notr : IF.suphe; mp.expr = t < tv + 0.8 ? IF.notr : IF.suphe;
      const c = t - tm.insKes;
      if (c > 2.6) { rp.head.look = bak(RZ, rp, som); mp.head.look = [0.2 + 0.25 * Math.sin(TAU * (c - 2.6) / 3), -0.05]; }
    }
  }
  if (id === 'riza') {
    // "Otuz"da avucunu tezgâha vurur; "Sen eksik"te eller belde, baş sallar
    rp.expr = IF.kizgin; rp.head.look = [-0.55, 0.02];
    const vur = pIn(t, tm.otuz - 0.28, tm.sen1 - 0.3, 0.24, 0.3), belde = W(t, tm.sen1 - 0.25, 0.32);
    if (vur > 0.01) rO.L = [kar(H.elYeri(RZ, rp, 'L', 'asagi'), [X.riza - 150, TEZ.ust - 6], vur), 1, 'A'];
    karPoz(rp, BELDE, belde);
    const sal = seg(t, tm.eksik - 0.05, 0.8);
    rp.head.tilt = 6 * Math.sin(TAU * 2 * sal) * (1 - sal);
    rp.head.look = [-0.55 + 0.2 * Math.sin(TAU * 2 * sal) * (1 - sal), 0.02];
  }
  if (id === 'musa') {
    // avucunda bozuk paralar (sağ el, Rıza'ya doğru); "aldım"da göğsüne vurur; "Sen fazla"da başıyla gösterir
    mp.expr = IF.itiraz; mp.head.look = [0.55, 0.0];
    const sall = 6 * Math.sin(TAU * (t - tm.yirmi) / 0.36) * pIn(t, tm.yirmi, tm.aldim - 0.1, 0.1, 0.15);
    const gog = 0;
    const avuc = [X.musa + 116, 1092 + sall];   // açık avuç göğüs hizasında, bozuk paralar görünür
    mO.R = [kar(avuc, [X.musa + 40, 1090], gog), 1, 'B'];
    para = gog < 0.3 ? [avuc[0] + 6, avuc[1] - 16] : null;
    H.onayla(mp, t, tm.sen2 - 0.05, 1, 0.4);
    if (t >= tm.sen2) mp.expr = IF.surat;
  }
  if (id === 'kus') {
    // sırt sırta, küs (yandan, yüzler ayrı yönlere: Musa sola, Rıza sağa); ikisi de parmakla sayar; "iki sayı"da göz ucuyla
    // bakışır (göz bebeği arka köşeye kayar, baş dönmez); "güvendiği kimse yoktu"da omuz silker
    const yandan = (key, x, f) => H.kisi(key, { x, y: 1500, s: SC[key], view: 'side', facing: f, expr: IF.surat, head: { tilt: 0, look: [0, 0] } });
    mp = yandan(MU, X.musa, -1); rp = yandan(RZ, X.riza, 1);
    const bakis = pIn(t, tm.iki3 - 0.1, tm.ikisinin - 0.1, 0.25, 0.25);
    mGoz = rGoz = bakis;
    if (t >= tm.ikisinin) { rp.expr = IF.dusun; mp.expr = IF.dusun; }
    H.omuzSilk(rp, t, tm.kimse - 0.1, 0.5);
    // parmakla sayma (göğüs önünde, yüzün altında)
    const say = pIn(t, tm.centik - 0.35, tm.iki3 + 0.05, 0.3, 0.3), n = 4 * clamp01((t - tm.centik + 0.05) / 1.0);
    if (say > 0.01) {
      const mh = [X.musa - 78, 1150], rh = [X.riza + 78, 1150];   // göğsün önünde (yüzün yönünde)
      mO.R = [kar(H.elYeri(MU, mp, 'R', 'asagi'), mh, say), 1, 'B'];
      if (t < tm.kimse - 0.1) rO.R = [kar(H.elYeri(RZ, rp, 'R', 'asagi'), rh, say), 1, 'B'];
      if (say > 0.6) { mSonra = c => c.parmak('R', n, { toplam: 4 }); rSonra = c => c.parmak('R', Math.max(0, n - 0.4), { toplam: 4 }); }
    }
  }

  // ——— Çizim: Rıza (tezgâhın arkasında) → tezgâh → Musa → somun → eller ———
  let rc = null, mc = null;
  if (rVar) { rc = oyna(K, t, tlD, RZ, rp, rO); onluk(K, rp); gozUcu(K, RZ, rp, rGoz); takke(K, rp); }
  M.mekanCiz(K, FIRIN, 'on', t);
  if (rc && rSonra) rSonra(rc);
  if (rc && rO.L && id === 'riza' && t < tm.sen1) rc.tut('L');
  if (mVar) {
    const el = SOPA_EL();
    void el;
    mc = oyna(K, t, tlD, MU, mp, mO); kepenek(K, mp); gozUcu(K, MU, mp, mGoz); kasket(K, mp);
    copanSopa(K, mc.handL); mc.tut('L');
    if (mSonra) mSonra(mc);
  }
  if (som && (somEl !== 'musa' || mVar)) {
    somun(K, som, 0.95);
    if (rc && (somEl === 'riza' || somEl === 'iki')) rc.tut('L');
    if (mc && (somEl === 'musa' || somEl === 'iki')) mc.tut('R');
  }
  if (para && mc) { mc.tut('R'); paralar(K, para); }
}
