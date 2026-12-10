// Bölüm 107 · VESİKALIK (v4 "hikâye" dili, hikâye bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_107_v5.md).
// Logline: Mahallenin eski usul fotoğrafçısı Cevdet Usta, Hikmet Bey'in vesikalığını ofise getirir. Hikmet Bey yüzünü
// buruşturur: "Bu ben değilim. Bir tuhaflık var ama ne olduğunu söyleyemiyorum." Cevdet Usta: "Elimi bile sürmedim."
// Defne ve Necmi: "Tıpatıp sizsiniz." Cevdet Usta: "Fotoğraf doğruysa siz kendinizi neden tanımıyorsunuz?" (Cevap kesilir.)
// KİMLİK KİLİDİ (bu bölüm): Hikmet Bey'in yüzünde üç asimetri her planda aynı yerde çizilir (asim()): saç ayrımı ekranın
// solunda, ben ekranın sağındaki yanakta, ekranın solundaki kaş biraz yüksek. Motor yan görünüşte karakteri scale(facing)
// ile çevirir; bu yüzden Hikmet Bey bu bölümde YALNIZ ÖNDEN çizilir (view 'front', facing kullanılmaz), hiçbir plan
// yatay çevrilmez. Vesikalık, aynı çizim fonksiyonu ve aynı asim() ile, çevrilmeden çizilir (birebir düz görüntü).
// Fotoğrafın yüzü yalnız insertte görünür; Hikmet Bey kadrajdayken fotoğrafın arkası kameraya döner. Ayna, cam, yansıma yok.
// Cevdet Usta tek seferlik yan karakterdir: cast.js'e dokunulmadan Kerem'in (genc) kartından bu dosyada türetilir.
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2, D2R = Math.PI / 180;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Cevdet Usta (kadroya eklenmez) ═══════════════════════════
const CV = 'b107_cevdet';
if (!H.CARDS[CV]) {
  const g = H.CARDS.genc;
  // Fotoğrafçı Cevdet Usta: yetmişine yakın; dağınık beyaz saç, ince beyaz bıyık, dikdörtgen gözlük, kül rengi takım;
  // tuhaflık: bordo bere ve boynunda kayışla asılı eski körüklü makine (bölüm içinde çizilir).
  H.CARDS[CV] = {
    ...g, key: CV, name: 'Cevdet Usta', role: 'fotoğrafçı (tek seferlik)', seed: 1071,
    head: { w: 0.9, h: 0.98, ear: 0.13 },
    torso: { ...g.torso, len: 0.86, shoulder: 0.66, hip: 0.62, belly: 0.1, color: '#7C7468', shade: '#655E54' },
    arm: { ...g.arm, color: '#7C7468', shade: '#655E54' },
    leg: { ...g.leg, color: '#4E4A44', shade: '#3E3B36' },
    shoe: { ...g.shoe, color: '#2A1E17' },
    skin: '#D9A27A', skinShade: '#C08760', hair: '#E9E4DA', stance: { knee: 5 },
    features: ['suit', 'tie', 'hairMessy', 'mustacheThin', 'glassesRect'],
  };
}
const C_BOY = 228;

// ═══════════════════════════ Hikmet Bey'in yüz asimetrisi (kilitli; her çizimde aynı) ═══════════════════════════
// Baş yerel birimi (cast.js headFront ile aynı): w = head.w/2, h = head.h/2. Önden çizimde ekranın solu x < 0.
function asim(K, p) {
  const c = H.CARDS.hikmet, E = c.eyes, { ctx } = K, hd = H.eklem('hikmet', p, 'head'), lw = c.line;
  const w = c.head.w / 2, h = c.head.h / 2, ex = typeof p.expr === 'string' ? H.EXPR[p.expr] : p.expr;
  ctx.save(); ctx.translate(hd[0], hd[1]); ctx.scale(p.s, p.s); ctx.rotate((p.head.tilt || 0) * D2R);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // 1) saç ayrımı: ekranın solunda, tepeden alın çizgisine ince açık çizgi; saç ayrımdan sağa taranır
  ctx.beginPath(); ctx.moveTo(-w * 0.45, -h * 0.94); ctx.quadraticCurveTo(-w * 0.47, -h * 0.78, -w * 0.5, -h * 0.6);
  ctx.lineWidth = 0.022; ctx.strokeStyle = '#8A766A'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-w * 0.38, -h * 0.98); ctx.quadraticCurveTo(w * 0.1, -h * 1.0, w * 0.62, -h * 0.82);
  ctx.moveTo(-w * 0.56, -h * 0.96); ctx.quadraticCurveTo(-w * 0.8, -h * 0.82, -w * 0.94, -h * 0.5);
  ctx.lineWidth = lw * 0.45; ctx.strokeStyle = '#4A4038'; ctx.stroke();
  // 2) ben: ekranın sağındaki yanakta, gözlük camının altında
  const ny = (p.head.nod || 0) * 0.055;
  ctx.beginPath(); ctx.arc(w * 0.76, 0.175 + ny, 0.024, 0, TAU); ctx.fillStyle = '#5A3626'; ctx.fill();
  // 3) ekranın solundaki kaş biraz yüksek: kaş silinir, 0,04 birim yukarıda yeniden çizilir; gözlüğün üst kenarı tazelenir
  const sgn = -1, x = sgn * E.gap / 2, y = E.y + ny;
  const ew = E.w / 2 * Math.min(1.15, Math.max(0.9, ex.eye)), eh = E.h / 2 * Math.min(1.3, Math.max(1, ex.eye));
  const by = y - eh - 0.07 - ex.brow, tilt = ex.browTilt * 0.06, inner = x - sgn * ew * 0.9, outer = x + sgn * ew * 1.1;
  const kas = (b, col, lwk) => { ctx.beginPath(); ctx.moveTo(inner, b + tilt); ctx.quadraticCurveTo(x, b - 0.03, outer, b - tilt * 0.4); ctx.lineWidth = lwk; ctx.strokeStyle = col; ctx.stroke(); };
  kas(by, c.skin, lw * 1.2 + 0.026);
  kas(by - 0.045, INK, lw * 1.2);
  ctx.beginPath(); ctx.roundRect(x - 0.135, E.y + ny - 0.105, 0.27, 0.2, 0.05); ctx.lineWidth = lw * 1.3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
// Hikmet Bey: yalnız önden; çizim + asimetri
function hikmet(K, t, tl, p, o) {
  p.view = 'front'; p.facing = 1;
  const r = oyna(K, t, tl, 'hikmet', p, o);
  asim(K, p);
  return r;
}

// ═══════════════════════════ Ölçüler (dünya) ═══════════════════════════
const OFIS = 'b107_ofis';
const X = { cevdet: 380, hikmet: 640, defne: 905, necmi: 1190 };   // (4 Ara) Necmi 1100 → 1190: yüzü Defne'nin saçının arkasında kalmasın
const MASA = { arka: 1160, on: 1205, x0: 770, x1: 1260 };
const KAM = {
  giris: [1.22, 650, 1122],
  cevdet: [1.45, 400, 1010],
  hikmet: [1.45, 640, 1010],
  ikili: [1.3, 775, 1060],
  necmi: [1.36, 1010, 1040],
  hikmet2: [1.45, 640, 1010],
  soru: [1.3, 520, 1060],
  sayac: [1.15, 890, 1100],   // (4 Ara) Necmi sağa alındı; itme boyunca yüzü kadrajda
  buldum: [1.45, 905, 1040],
  ins: [1.0, 4000, 960],
};
const IOX = 3460;

// Ağzı kapalı ifadeler; Hikmet'inkilerde browTilt küçük tutulur (kaş düzeltmesi gözlüğe değmesin)
const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  vesika: { brow: 0.01, browTilt: 0, eye: 1, pupil: 1, curve: 0.06, open: 0, w: 0.92 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  burus: { brow: -0.01, browTilt: 0.08, eye: 0.88, pupil: 1, curve: -0.2, open: 0, w: 0.85 },
  sasir: { brow: 0.11, browTilt: -0.07, eye: 1.24, pupil: 0.8, curve: 0.0, open: 0, w: 0.7 },
  sakin: { brow: 0.03, browTilt: -0.04, eye: 1.0, pupil: 1, curve: 0.16, open: 0, w: 0.9 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.9, pupil: 1, curve: 0.46, open: 0, w: 1.0 },
  israr: { brow: 0.02, browTilt: 0.08, eye: 1.0, pupil: 1, curve: -0.12, open: 0, w: 0.9 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
};
const bak = (k, p, q) => { const h = H.eklem(k, p, 'head'); return [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / 420))]; };

// ═══════════════════════════ Kahraman nesne: vesikalık ═══════════════════════════
const FW = 78, FH = 100;   // dünyada elde tutulan fotoğraf (ölçek k ile büyür)
// Fotoğraf: c merkez, k ölçek. arka: true → arka yüzü (kameraya dönük), yüz görünmez
function vesikalik(K, c, k = 1, { arka = false, rot = 0, t = 0 } = {}) {
  const { ctx } = K, w = FW * k, h = FH * k;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(rot);
  ctx.beginPath(); ctx.rect(-w / 2, -h / 2, w, h); ctx.fillStyle = arka ? '#F2EEE4' : '#FFFFFF'; ctx.fill();
  if (!arka) {
    const m = w * 0.075;
    ctx.save(); ctx.beginPath(); ctx.rect(-w / 2 + m, -h / 2 + m, w - 2 * m, h - 2 * m); ctx.clip();
    ctx.fillStyle = '#D7E0E2'; ctx.fillRect(-w / 2, -h / 2, w, h);
    // (4 Ara) Gerçek vesikalık (~3,5×4,5): baş büyük, kadraj omuz hizasında kesilir. Hikmet Bey'in bölümdeki çizimi, çevrilmeden.
    const s = h * 0.5, p0 = H.kisi('hikmet', { x: 0, y: 0, s, ...POZ.dur }), hd = H.eklem('hikmet', p0, 'head');
    const p = H.kisi('hikmet', { x: 0, y: -h * 0.02 - hd[1], s, ...POZ.dur, expr: IF.vesika, head: { tilt: 0, look: [0, 0] } });
    p.blink = 0;
    H.drawChar(ctx, 'hikmet', p, t); asim(K, p);
    ctx.restore();
  } else {
    ctx.globalAlpha = 0.5; for (let i = 0; i < 3; i++) K.line(-w * 0.3, -h * 0.1 + i * h * 0.12, w * 0.3, -h * 0.1 + i * h * 0.12, Math.max(1.5, k * 1.5), '#B9B2A2'); ctx.globalAlpha = 1;
  }
  // kenar: çerçeve yok; kâğıdın ince kenarı (dünyada küçükken seçilsin diye koyu, insertte açık ve ince)
  ctx.beginPath(); ctx.rect(-w / 2, -h / 2, w, h);
  if (k > 2) { ctx.lineWidth = 3; ctx.strokeStyle = '#B9B2A2'; } else { ctx.lineWidth = 2.5; ctx.strokeStyle = INK; }
  ctx.stroke();
  ctx.restore();
}
// Eski körüklü makine (Cevdet Usta'nın boynunda): c gövdenin merkezi
function makine(K, c, k = 1) {
  const { ctx } = K; ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(k, k);
  K.rect(-44, -30, 88, 60, '#2E2B28', LW * 0.7, 6);
  K.rect(-44, -30, 88, 14, '#9AA3A0', LW * 0.5, 4);
  K.circ(0, 6, 20, '#4A4642', LW * 0.6); K.circ(0, 6, 10, '#7E8E96', LW * 0.4);
  K.rect(24, -42, 14, 12, '#9AA3A0', LW * 0.4, 2);
  ctx.restore();
}
function bere(K, p) {   // bordo bere (başın tepesinde, hafif yana yatık)
  const c = H.CARDS[CV], hd = H.eklem(CV, p, 'head'), s = p.s, h = c.head.h / 2, { ctx } = K;
  ctx.save(); ctx.translate(hd[0], hd[1]); ctx.scale(s, s); ctx.rotate(((p.head.tilt || 0) - 8) * D2R);
  ctx.beginPath(); ctx.ellipse(0.03, -h * 0.92, 0.47, 0.17, 0, 0, TAU); ctx.fillStyle = '#7E2E33'; ctx.fill(); ctx.lineWidth = c.line; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0.05, -h * 0.92 - 0.17); ctx.lineTo(0.08, -h * 0.92 - 0.24); ctx.lineWidth = c.line * 1.2; ctx.stroke();
  ctx.restore();
}
function zarf(K, c, rot = 0) {   // kraft fotoğraf zarfı (Cevdet Usta'nın elinde)
  const { ctx } = K; ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(rot);
  K.rect(-58, -40, 116, 80, '#C9A066', LW * 0.6, 3);
  ctx.beginPath(); ctx.moveTo(-58, -40); ctx.lineTo(0, -4); ctx.lineTo(58, -40); ctx.lineWidth = LW * 0.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}

// ═══════════════════════════ Mekân: ofisin giriş köşesi ═══════════════════════════
const ISIK = { ...M.ISIK.gunduz, duvar: '#E0C7A2', bant: '#8E5F3E', trim: '#F1E6D0', zemin: '#B8925E', zeminCizgi: '#9C7A4C' };
const SEBIL = [190, 1500];
M.mekanEkle(OFIS, {
  gen: [-600, 2000], dongu: ['su sebilinde kabarcık', 'duvar saatinin saniye kolu'],
  arka(K, t) {
    const { ctx } = K;
    M.oda(K, { x0: -700, x1: 2200, isik: ISIK, duvar: 'cizgili', zemin: 'ahsap' });
    // mantar pano ve notlar
    K.rect(470, 640, 380, 260, '#C89B66', LW, 8);
    for (const [x, y, r, col] of [[510, 670, -0.06, '#FBF6EC'], [610, 690, 0.05, '#F2D78A'], [720, 668, -0.03, '#FBF6EC'], [540, 790, 0.04, '#BFD9C9'], [680, 800, -0.05, '#FBF6EC']]) {
      ctx.save(); ctx.translate(x + 45, y + 45); ctx.rotate(r); K.rect(-45, -45, 90, 90, col, LW * 0.5, 2);
      for (let i = 0; i < 3; i++) K.line(-30, -20 + i * 18, 30, -20 + i * 18, 3, '#B9B2A2');
      K.circ(0, -38, 7, PAL.coral, LW * 0.3); ctx.restore();
    }
    M.duvarSaati(K, 1090, 690, 56, 10.4 + t / 3600, t);
    // kapı (sağ arkada)
    M.kapi(K, 1420, 770, 260, 730, { acik: 0, renk: '#7A5636', isik: ISIK });
    // su sebili (döngü: şişede kabarcık yükselir)
    const [sx, sy] = SEBIL;
    K.rect(sx - 70, sy - 420, 140, 420, '#E9E4DA', LW, 10);
    K.rect(sx - 50, sy - 360, 100, 40, '#9AA3A0', LW * 0.5, 6);
    K.rect(sx - 10, sy - 330, 20, 26, '#3E6A80', LW * 0.5, 3);
    ctx.beginPath(); ctx.moveTo(sx - 56, sy - 430); ctx.lineTo(sx + 56, sy - 430); ctx.quadraticCurveTo(sx + 66, sy - 560, sx + 40, sy - 610); ctx.lineTo(sx - 40, sy - 610); ctx.quadraticCurveTo(sx - 66, sy - 560, sx - 56, sy - 430); ctx.closePath();
    K.fs('#BFDDE6', LW * 0.8);
    for (let i = 0; i < 2; i++) { const u = ((t + i * 1.15) % 2.3) / 2.3; K.circ(sx - 10 + 14 * i, sy - 445 - 150 * u, 6 + 8 * u, '#E6F3F6', LW * 0.4); }
    // saksı (kapının solunda)
    K.rect(1300, 1360, 90, 140, '#B5482A', LW, 8);
    for (const [a, L] of [[-0.5, 140], [-0.15, 180], [0.25, 160], [0.6, 120]]) H.yaprak(K, 1345, 1365, L, -Math.PI / 2 + a, PAL.green, 1);
  },
});
function masa(K) {   // Defne'nin masası (önden), üstünde lamba ve kâğıt
  const { arka, on, x0, x1 } = MASA;
  K.poly([[x0 + 14, arka], [x1 - 14, arka], [x1, on], [x0, on]], '#B07A48', LW * 0.8);
  K.rect(x0, on, x1 - x0, 1500 - on + 40, '#8A5A33', LW * 0.8, 0);
  K.rect(x0 + 30, on + 40, 200, 110, '#9C6A3E', LW * 0.6, 6); K.line(x0 + 105, on + 95, x0 + 155, on + 95, 8);
  K.rect(x1 - 230, on + 40, 200, 110, '#9C6A3E', LW * 0.6, 6); K.line(x1 - 155, on + 95, x1 - 105, on + 95, 8);
  K.rect(x1 - 150, arka - 20, 110, 24, '#FBF6EC', LW * 0.5, 2);
  K.rect(x0 + 40, arka - 70, 46, 70, PAL.teal, LW * 0.5, 6);   // kalemlik (alçak; yüzlere değmez)
  for (const [dx, col] of [[-10, PAL.coral], [6, PAL.mustard], [16, INK]]) K.line(x0 + 63 + dx, arka - 70, x0 + 63 + dx * 1.6, arka - 112, 6, col);
}

// ═══════════════════════════ Inserts (ekran koordinatı, dünya x + IOX) ═══════════════════════════
function kolEl(K, bilek, yon, { kol, deri, s = 1 }) {
  const { ctx } = K, geri = [bilek[0] - yon[0] * 1600, bilek[1] - yon[1] * 1600], dik = [-yon[1], yon[0]];
  ctx.save(); ctx.lineCap = 'round';
  K.line(geri[0], geri[1], bilek[0], bilek[1], 120 * s, INK); K.line(geri[0], geri[1], bilek[0], bilek[1], 108 * s, kol);
  const av = [bilek[0] + yon[0] * 58 * s, bilek[1] + yon[1] * 58 * s];
  K.ell(av[0], av[1], 60 * s, 52 * s, deri, LW * 0.8, Math.atan2(yon[1], yon[0]));
  for (let i = 0; i < 4; i++) {   // kıvrık parmaklar: fotoğrafın kenarını tutar
    const b = [av[0] + dik[0] * (-33 + i * 22) * s + yon[0] * 30 * s, av[1] + dik[1] * (-33 + i * 22) * s + yon[1] * 30 * s];
    const u = [b[0] + yon[0] * 32 * s, b[1] + yon[1] * 32 * s];
    K.line(b[0], b[1], u[0], u[1], 28 * s, INK); K.line(b[0], b[1], u[0], u[1], 19 * s, deri);
  }
  ctx.restore();
}
// Fotoğraf insertı: vesikalık iki elin arasında, büyük; arka planda tutanın kıyafeti
function fotoIns(K, t, S, B) {
  const { tm } = S, defne = B.sc.id === 'fotoIns2';
  const kc = defne ? H.CARDS.defne : H.CARDS.hikmet;
  K.rect(-200, -200, 1480, 2400, defne ? '#E0C7A2' : '#E0C7A2', 0, 0);
  K.rect(-200, 1250, 1480, 1000, defne ? '#B07A48' : H.CARDS.hikmet.torso.color, 0, 0);
  const t0 = defne ? tm.foto2Kes : tm.fotoKes, u = ease.state(seg(t, t0, 0.5));
  // (4 Ara) elde tutulan fotoğraf hafifçe salınır (sürekli döngü; küçülen fotoğrafla insert donuk kalmasın)
  const sal = Math.sin(TAU * (t - t0) / 2.6), sal2 = Math.sin(TAU * (t - t0) / 3.4 + 1.1);
  const k = 5.6, c = [540 + 14 * sal, lerp(930, 905, u) + 10 * sal2], rot = lerp(-0.035, -0.02, u) + 0.03 * sal2;
  const w = FW * k, h = FH * k;
  K.ctx.save(); K.ctx.translate(c[0] + 10, c[1] + 14); K.ctx.rotate(rot); K.rect(-w / 2, -h / 2, w, h, 'rgba(40,30,20,0.18)', 0, 0); K.ctx.restore();   // kâğıt gölgesi
  vesikalik(K, c, k, { rot, t });
  // eller fotoğrafın iki yan kenarını, alt köşelere yakın tutar (başparmaklar önde)
  const ys = c[1] + h * 0.3;
  kolEl(K, [c[0] - w / 2 - 70, ys + 70], H.unit([-200, 1900], [c[0] - w / 2 - 70, ys + 70]), { kol: kc.arm.color, deri: kc.skin, s: 1.0 });
  kolEl(K, [c[0] + w / 2 + 70, ys + 70], H.unit([1280, 1900], [c[0] + w / 2 + 70, ys + 70]), { kol: kc.arm.color, deri: kc.skin, s: 1.0 });
  for (const sx of [-1, 1]) { K.ell(c[0] + sx * (w / 2 - 6), ys, 30, 44, kc.skin, LW * 0.8, sx * 0.3); }
}
function insert(K, t, S, B) {
  const { ctx } = K;
  ctx.save(); ctx.translate(IOX, 0); fotoIns(K, t, S, B); ctx.restore();
}

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    c0: T('c0'), vesika: T('c0:3'), c0s: T('c0>'),
    h1: T('h1'), ben: T('h1:2'), h1s: T('h1>'),
    c1: T('c1'), elimi: T('c1:2'), c1s: T('c1>'),
    c2: T('c2'), makinem: T('c2:2'), c2s: T('c2>'),
    h2: T('h2'), tuhaf: T('h2:1'), ama: T('h2:3'), h2s: T('h2>'),
    d1: T('d1'), tipatip: T('d1:2'), d1s: T('d1>'),
    n1: T('n1'), n1tip: T('n1:2'), n1s: T('n1>'),
    h3: T('h3'), yuzu: T('h3:3'), bu2: T('h3:5'), h3s: T('h3>'),
    c3: T('c3'), siz: T('c3:2'), c3s: T('c3>'),
  };
  tm.fotoKes = tm.h1s + 0.1;
  tm.cevKes = tm.c1 - 0.15;
  tm.hikKes = tm.h2 - 0.15;
  tm.ikiKes = tm.h2s + 0.1;
  tm.ver = tm.ikiKes + 0.12;                          // Hikmet fotoğrafı Defne'ye uzatır
  tm.necKes = tm.n1 - 0.2;
  tm.hik2Kes = tm.h3 - 0.15;
  tm.soruKes = tm.c3 - 0.15;
  tm.sayKes = cd0 + 0.1;
  tm.foto2Kes = tm.buldum - 0.05;   // (10 Ara) sayaçtaki ikinci fotoğraf yakın çekimi kaldırıldı: ipucu göze sokulmasın; itme sayacın sonuna uzar
  tm.cevap0 = T('d3>') + 0.15;
  const film = H.sahneler([
    { id: 'giris', t0: 0, cam: [[0, ...KAM.giris], [tm.c0s, 1.26, 600, 1110], [tm.fotoKes - 0.1, 1.3, 610, 1100]] },
    { id: 'fotoIns', t0: tm.fotoKes, ins: true, cam: [[0, ...KAM.ins]] },
    { id: 'cevdet', t0: tm.cevKes, cam: [[0, ...KAM.cevdet], [tm.c2, 1.45, 404, 1012], [tm.hikKes - 0.1, 1.46, 408, 1014]] },
    { id: 'hikmet', t0: tm.hikKes, cam: [[0, ...KAM.hikmet], [tm.ikiKes - 0.1, 1.46, 644, 1012]] },
    { id: 'ikili', t0: tm.ikiKes, cam: [[0, ...KAM.ikili], [tm.necKes - 0.1, 1.32, 780, 1058]] },
    { id: 'necmi', t0: tm.necKes, cam: [[0, ...KAM.necmi], [tm.hik2Kes - 0.1, 1.38, 1012, 1038]] },
    { id: 'hikmet2', t0: tm.hik2Kes, cam: [[0, ...KAM.hikmet2], [tm.soruKes - 0.1, 1.46, 636, 1012]] },
    { id: 'soru', t0: tm.soruKes, cam: [[0, ...KAM.soru], [tm.sayKes - 0.1, 1.32, 524, 1058]] },
    { id: 'sayac', t0: tm.sayKes, cam: [[0, ...KAM.sayac]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...KAM.buldum]] },
    { id: 'cevap', t0: tm.cevap0, cam: [[0, ...KAM.giris], [tm.end - 0.2, 1.24, 655, 1120]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/sert kesme sayısı|kalış/.test(w)) console.error('sahne uyarısı: ' + w);
  // Cevdet Usta'nın satırları Ahmet sesiyle (perde ve hızla ayrışır): dudak ve balon kuyruğu Cevdet'e bağlanır
  const kim = l => /^c\d/.test(l.id) ? { ...l, who: CV } : l;
  const tlS = { ...tl, lines: tl.lines.map(kim).map(l => l.id === 'c3' ? { ...l, t1: Math.min(l.t1, cd0 - 0.35) } : l) };   // (4 Ara) c3 balonu sayaç girmeden kalkar
  const tlA = { ...tl, lines: [] };
  const tlD = { ...tl, lines: tl.lines.map(kim) };
  return { tm, film, tlS, tlA, tlD };
}

// ═══════════════════════════ draw ═══════════════════════════
const INS = id => id === 'fotoIns' || id === 'fotoIns2';
const YA0 = 1250;
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.008,
  kamera(cam, t, B) {
    const { tm } = S, id = B.sc.id;
    if (id === 'sayac') {
      const u = clamp01((t - tm.sayKes) / (tm.foto2Kes - tm.sayKes));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(1.15), Math.log(1.27), u)), cx: lerp(890, 895, u), cy: lerp(1100, 1080, u) });
    }
    if (INS(id)) {
      const a = id === 'fotoIns' ? tm.fotoKes : tm.foto2Kes, b = id === 'fotoIns' ? tm.cevKes : tm.buldum;
      const u = clamp01((t - a) / (b - a));
      Object.assign(cam, { zoom: Math.exp(lerp(0, Math.log(1.06), u)), cx: 4000, cy: lerp(960, 975, u) });
    }
  },
  dunya(K, t, B) {
    if (INS(B.sc.id)) insert(K, t, S, B);
    else sahne(K, t, S, B);
  },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (YA0 - 185 - 960) / B.cam.zoom]; }
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, { dur: ep.cdSure || 10 });
    if (t < tm.end) H.altyazi(K, S.tlS, t, B.cam, kb, { y: YA0, split: { c0: 2, c1: 2, c2: 3, h2: 3, n1: 2, h3: 4, c3: 2, d4: 5 }, kuyruksuz: INS(id) });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

// "SEN DE DÜŞÜN!" sayacı (104 ile aynı yerleşim)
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

// ═══════════════════════════ Dünya (ofis) ═══════════════════════════
// Yakın planlarda kadraj kenarında yarım yüz kalmasın: konuşmayanlar dışarı kaydırılır (b101 yöntemi)
const KAY = {
  cevdet: { hikmet: 300, defne: 340 },
  hikmet: { cevdet: -260, defne: 260 },
  hikmet2: { cevdet: -260, defne: 260 },
  ikili: { cevdet: -320 },
  soru: { defne: 260 },
  buldum: { hikmet: -260 },
};
const xOf = (id, k) => X[k] + ((KAY[id] || {})[k] || 0);
// Fotoğrafın durumu: kimin elinde, nerede. Kadrajda daima arka yüzü kameraya döner (yüz yalnız insertte).
// (4 Ara) Zarfın yeri (Cevdet Usta uzatır); fotoğraf 1,0–2,5 sn arasında zarftan çıkar
// (10 Ara, görüntü düzeltmesi) Fotoğraf çıkınca usta zarfı indirir; zarf sonraki planlarda da elinde kalır (süreklilik)
const ZARF = t => { const g = W(t, 2.6, 0.5); return [X.cevdet + 70 + 55 * W(t, 0.3, 0.5) - 50 * g, 1500 - (1.55 - 0.15 * g) * C_BOY]; };
const CIK = [1.0, 1.65, 2.5];   // çekmeye başlar · zarftan tamamen çıkar · karın hizasında
function fotoAt(t, tm, hp, dp) {
  const hEl = [hp.x + 12, hp.y - 1.5 * hp.s];                   // Hikmet: karın hizası (yüzü örtmez)
  const dEl = [dp.x - 10, dp.y - 1.38 * dp.s];                    // Defne: göğüs altı (yüzü örtmez)
  if (t < CIK[2]) {
    const z = ZARF(t), ust = [z[0] + 4, z[1] - 92];
    if (t < CIK[0]) return { p: [z[0], z[1] - 6], kim: 'Z' };
    if (t < CIK[1]) return { p: kar([z[0], z[1] - 6], ust, ease.state(seg(t, CIK[0], CIK[1] - CIK[0]))), kim: 'Z' };
    return { p: kar(ust, hEl, ease.state(seg(t, CIK[1], CIK[2] - CIK[1]))), kim: 'H' };
  }
  if (t < tm.ver) return { p: hEl, kim: 'H' };
  const u = ease.state(seg(t, tm.ver, 0.4));                     // Hikmet uzatır
  const orta = [(hp.x + dp.x) / 2 + 20, hp.y - 1.7 * hp.s];
  if (t < tm.ver + 0.62) return { p: kar(hEl, orta, u), kim: t < tm.ver + 0.45 ? 'H' : 'HD' };
  const v = ease.state(seg(t, tm.ver + 0.62, 0.4));              // Defne kendine çeker
  return { p: kar(orta, dEl, v), kim: 'D' };
}
function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tlD = S.tlD;
  M.mekanCiz(K, OFIS, 'arka', t);
  const sayacta = t >= tm.cd0 && t < tm.buldum - 0.05;
  const hp = H.kisi('hikmet', { x: xOf(id, 'hikmet'), expr: IF.burus, ...POZ.dur, head: { tilt: 0, look: [0, 0.3] } });
  const dp = H.kisi('defne', { x: xOf(id, 'defne'), expr: IF.sakin, ...POZ.dur, head: { tilt: 0, look: [-0.4, 0] } });
  const F = fotoAt(t, tm, hp, dp);
  if (id === 'necmi') F.p = [F.p[0] + 40, F.p[1] - 58];   // (4 Ara) Defne fotoğrafı göğüs hizasına kaldırır: Necmi'nin parmağı seçilsin
  let necmiKol = null;
  const hikVar = id !== 'necmi', defVar = id !== 'cevdet' || xOf(id, 'defne') < 1500;

  // ——— Necmi (masanın arkasında, Defne'nin yanında) ———
  if (id === 'necmi' || id === 'sayac' || id === 'cevap' || id === 'buldum') {
    const np = H.kisi('necmi', { x: X.necmi, expr: IF.merak, ...POZ.dur, head: { tilt: 0, look: [-0.5, 0.3] } });
    const nO = { heads };
    if (id === 'necmi') {
      np.head.tilt = -7 * W(t, tm.necKes + 0.1, 0.4); np.expr = t < tm.n1 ? IF.merak : IF.tebessum;
      np.head.look = t < tm.n1tip ? bak('necmi', np, F.p) : bak('necmi', np, [X.hikmet, 900]);
      const g = pIn(t, tm.n1tip - 0.35, tm.n1s, 0.3);
      if (g > 0.01) nO.L = [[F.p[0] + 105, F.p[1] - 30], g, 'A'];
    }
    if (sayacta) { np.expr = IF.dusun; np.head.look = bak('necmi', np, [X.hikmet, 900]); }
    if (id === 'buldum' || id === 'cevap') np.head.look = bak('necmi', np, [X.defne, 900]);
    const nc = oyna(K, t, tlD, 'necmi', np, nO);
    if (id === 'necmi' && nO.L) necmiKol = { np, g: nO.L[1] };   // gösteren kol Defne'nin önüne, en son yeniden çizilir
    else if (nO.L && nO.L[1] > 0.6) nc.isaret('L', F.p);
  }

  // ——— Defne (masanın arkasında) ———
  let dc = null, dTut = 0;
  if (defVar) {
    const dO = { heads };
    if (F.kim === 'D' || F.kim === 'HD') {   // fotoğraf Defne'nin elinde (sol el; ikili ve Necmi planında iki el)
      dTut = id === 'ikili' || id === 'necmi' ? 2 : 1;
      dO[id === 'buldum' ? 'R' : 'L'] = [[F.p[0] + (id === 'buldum' ? 34 : -34), F.p[1] + 26], 1, 'A'];
      if (dTut === 2) dO.R = [[F.p[0] + 34, F.p[1] + 26], F.kim === 'D' ? 1 : 0, 'A'];
    } else if (id === 'ikili') dO.L = [[F.p[0] - 30, F.p[1] + 20], W(t, tm.ver + 0.2, 0.25), 'A'];
    if (id === 'giris' || id === 'cevdet' || id === 'soru') { dp.expr = IF.merak; dp.head.look = bak('defne', dp, [X.hikmet, 900]); }
    if (id === 'ikili') { dp.head.look = t < tm.tipatip ? bak('defne', dp, F.p) : bak('defne', dp, [hp.x, 880]); dp.expr = t < tm.d1 ? IF.merak : IF.tebessum; }
    if (id === 'necmi') { dp.head.look = t < tm.n1tip ? bak('defne', dp, F.p) : bak('defne', dp, [X.necmi, 880]); dp.expr = IF.tebessum; }
    if (id === 'hikmet' || id === 'hikmet2') dp.head.look = bak('defne', dp, [hp.x, 900]);
    if (sayacta) {
      dp.expr = IF.dusun; dp.head.look = t < tm.cd0 + 3 ? bak('defne', dp, [X.hikmet, 900]) : bak('defne', dp, F.p);
      const ch = pIn(t, tm.cd0 + 1, tm.cd0 + 9, 0.35); if (ch > 0.01) dO.R = [H.elYeri('defne', dp, 'R', 'gogus'), ch, 'A'];
    }
    if (id === 'buldum') { dp.expr = IF.gulus; dp.head.look = [0, -0.1]; dO.L = [H.elYeri('defne', dp, 'L', 'yukari'), W(t, tm.buldum - 0.05, 0.25), 'B']; }   // sol el kalkar (Necmi'nin yüzüne binmez)
    if (id === 'cevap') dp.head.look = bak('defne', dp, [X.hikmet, 900]);
    dp.y -= H.buldumHop(t, tm.buldum, 50);
    const dpo = { ...dO };
    dc = oyna(K, t, tlD, 'defne', dp, dpo);
    dc.dO = dO;
    if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem('defne', dp, 'head'), { son: tm.proof, k: dp.s / 245 });
  }
  masa(K);

  // ——— Cevdet Usta ———
  if (id === 'giris' || id === 'cevdet' || id === 'soru' || id === 'cevap' || id === 'hikmet' || id === 'hikmet2' || id === 'ikili') {
    const cp = H.kisi(CV, { x: xOf(id, 'cevdet'), s: C_BOY, expr: IF.tebessum, ...POZ.dur, head: { tilt: 0, look: [0.5, 0] } });
    const cO = { heads };
    const mk = [cp.x + 4, cp.y - 1.75 * cp.s];
    let zf = [cp.x + 75, cp.y - 1.4 * cp.s];   // zarf: sağ elde, karın hizasında
    if (id === 'giris') {
      cp.head.look = bak(CV, cp, [X.hikmet, 880]);
      cp.expr = t < tm.h1 ? IF.tebessum : IF.sasir;
      const z = ZARF(t);
      zf = z; cO.R = [[z[0] + 30, z[1] + 10], 1, 'A'];
    }
    if (id === 'cevdet') {
      cp.head.look = bak(CV, cp, [hp.x, 880]);
      cp.expr = t < tm.c2 ? IF.israr : IF.tebessum;
      const el = pIn(t, tm.elimi - 0.1, tm.c1s, 0.3);                 // "Elimi": avucunu açar
      if (el > 0.01) cO.L = [H.elYeri(CV, cp, 'L', 'yan'), el, 'B'];
      const mkEl = pIn(t, tm.makinem - 0.3, tm.c2s + 0.2, 0.3);       // "makinem": makineye dokunur
      if (mkEl > 0.01) cO.L = [[mk[0] - 30, mk[1] - 6], mkEl, 'A'];                // sağ elde zarf var: makineye sol el gider
    }
    if (id === 'soru') { cp.expr = IF.merak; cp.head.look = bak(CV, cp, [hp.x, 880]); const g = pIn(t, tm.siz - 0.2, tm.c3s + 0.2, 0.3); if (g > 0.01) zf = kar(zf, [cp.x + 112, cp.y - 1.56 * cp.s], g); }   // "siz": zarflı eliyle gösterir
    if (id !== 'giris') cO.R = [[zf[0] + 30, zf[1] + 10], 1, 'A'];
    if (id === 'cevap' || id === 'ikili') cp.head.look = bak(CV, cp, [X.defne, 900]);
    const cc = oyna(K, t, tlD, CV, cp, cO);
    bere(K, cp);
    const nk = H.eklem(CV, cp, 'neck');
    K.line(mk[0] - 40, mk[1] - 28, nk[0] - 22, nk[1] + 12, 5, '#2E2B28'); K.line(mk[0] + 40, mk[1] - 28, nk[0] + 22, nk[1] + 12, 5, '#2E2B28');
    makine(K, mk, 0.9);
    if (zf) {
      if (F.kim === 'Z' && t >= CIK[0]) vesikalik(K, F.p, 1, { arka: true, rot: -0.08 });   // zarftan çıkan fotoğraf (arkası kameraya)
      zarf(K, zf, -0.08); cc.tut('R');
    }
    if (cO.L && id === 'cevdet' && t > tm.c2 - 0.2 && cO.L[1] > 0.5) cc.tut('L');
  }

  // ——— Hikmet Bey (yalnız önden) ———
  if (hikVar) {
    const hO = { heads };
    const elde = F.kim === 'H' || F.kim === 'HD';
    if (elde) { hO.L = [[F.p[0] - 34, F.p[1] + 26], 1, 'A']; hO.R = [[F.p[0] + 34, F.p[1] + 26], F.kim === 'HD' && t > tm.ver + 0.5 ? 0 : 1, 'A']; }
    let cekiyor = false;
    if (t < CIK[2]) {   // (4 Ara) sol eliyle zarfa uzanır (0,5–1,0), fotoğrafı üst kenarından çeker; sağ el karın hizasında karşılar
      const z = ZARF(t);
      if (F.kim === 'Z') { cekiyor = t >= CIK[0] - 0.1; hO.L = [[F.p[0] - 10, F.p[1] - 46], W(t, 0.5, 0.5), 'A']; delete hO.R; }
      else { cekiyor = true; hO.L = [[F.p[0] - 10, F.p[1] - 46 + 72 * W(t, CIK[2] - 0.45, 0.4)], 1, 'A']; hO.R = [[F.p[0] + 34, F.p[1] + 26], W(t, CIK[2] - 0.5, 0.4), 'A']; }
      void z;
    }
    if (id === 'giris') {
      hp.expr = t < tm.h1 - 0.3 ? IF.merak : IF.burus;
      hp.head.look = t < tm.h1 ? bak('hikmet', hp, F.p) : bak('hikmet', hp, [X.cevdet, 880]);
      hp.head.tilt = t > tm.h1 ? -4 : 0;
    }
    if (id === 'cevdet' || id === 'soru') { hp.expr = IF.burus; hp.head.look = bak('hikmet', hp, [xOf(id, 'cevdet'), 880]); }
    if (id === 'hikmet') {
      hp.expr = IF.burus; hp.head.look = t < tm.ama ? bak('hikmet', hp, F.p) : [0.1, 0.1];
      hp.head.tilt = -6 * Math.sin(Math.PI * seg(t, tm.tuhaf, 1.2));
    }
    if (id === 'ikili') { hp.expr = t < tm.d1 ? IF.burus : IF.israr; hp.head.look = bak('hikmet', hp, [dp.x, 880]); }
    if (id === 'hikmet2') {
      hp.expr = IF.israr; hp.head.look = [0.05, 0.05];
      const g = pIn(t, tm.yuzu - 0.25, tm.bu2 + 0.1, 0.3);            // eli göğsüne
      if (g > 0.01) hO.R = [H.elYeri('hikmet', hp, 'R', 'gogus'), g, 'A'];
      if (t > tm.bu2) H.onayla(hp, t, tm.bu2, 1, 0.4);
    }
    if (sayacta) { hp.expr = IF.dusun; hp.head.look = [0.1, 0.25]; hp.head.tilt = -3 * Math.sin(Math.PI * seg(t, tm.sayKes + 1.5, 2.5)); }
    if (id === 'buldum' || id === 'cevap') { hp.expr = IF.merak; hp.head.look = bak('hikmet', hp, [X.defne, 900]); }
    const hc = hikmet(K, t, tlD, hp, hO);
    if (elde) { vesikalik(K, F.p, 1, { arka: true, rot: -0.04 }); hc.tut('L'); if (hO.R && hO.R[1] > 0.5) hc.tut('R'); }
    else if (cekiyor) hc.tut('L');
  }
  // fotoğraf Defne'deyse: fotoğraf, sonra tutan eller
  if ((F.kim === 'D' || F.kim === 'HD') && dc && dTut) {
    if (F.kim === 'D') vesikalik(K, F.p, 1, { arka: true, rot: 0.03 });
    dc.tut(id === 'buldum' ? 'R' : 'L'); if (dTut === 2 && dc.dO.R && dc.dO.R[1] > 0.5) dc.tut('R');
  }
  // (4 Ara) Necmi'nin gösteren kolu: Necmi Defne'nin arkasında çizildiği için kol görünmüyordu; omuzdan ele yeniden çizilir,
  // işaret parmağı fotoğrafa uzanır
  if (necmiKol && necmiKol.g > 0.05) {
    const { np, g } = necmiKol, c = H.CARDS.necmi, sh = H.eklem('necmi', np, 'shL'), el = H.eklem('necmi', np, 'elL'), hd = H.eklem('necmi', np, 'handL');
    const w = c.arm.w * np.s, lw = c.line * np.s;
    K.ctx.save(); K.ctx.globalAlpha = clamp01((g - 0.45) * 4);
    for (const [a, b] of [[el, hd]]) K.line(a[0], a[1], b[0], b[1], w + lw * 2, INK);
    for (const [a, b] of [[el, hd]]) K.line(a[0], a[1], b[0], b[1], w, c.arm.color);
    K.ctx.restore();
    void sh;
    if (g > 0.7) H.isaret(K, 'necmi', hd, np.s, [F.p[0] + 10, F.p[1] - 20], 1.7);
  }
}
