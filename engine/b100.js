// Bölüm 100 · ESKİ YIL (v4 "hikâye" dili, hikâye bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_100_v5.md).
// Logline: Hikmet Bey'in mutfağı aylardır yarım. Usta Fikret işe başlarken "İşi altı ay içinde teslim edeceğim" yazıp imzaladığı
// kâğıdı duvardan alır: tarih 15.07.2026, "daha vaktim var". Hikmet "Sen bunu kışın yazdın" der. Kâğıtta kazıntı, silinti yok;
// Defne tarihe yakından bakar: yılın son rakamı önce 5 yazılmış, aynı kalemle üstünden geçilip 6 yapılmış. "Hikmet Bey haklı."
// Akılda kalacak tek şey: yılı şaşıran el, yılın hangi haftasında olduğunu söyler. (Cevap arşivde kalır, kesilir.)
// Ay hanesindeki 7 temiz çizilir (değiştirildiği görünmez). Takvim, yılbaşı süsü, "ocak" yazısı sahnede yok.
// Usta Fikret tek seferlik yan karakterdir: cast.js'e dokunmadan Necmi'nin kartından türetilir (iş tulumu, kulağında tükenmez
// kalem, kalın bıyık, koyu dağınık saç, gözlüksüz). Zaman çizelgesinde konuşanı 'hikmet' yazar (ses: Ahmet +8 Hz, +3%),
// build() 'b100_fikret' yapar. Her kare t'nin saf fonksiyonudur; Math.random yok; anlar kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Usta Fikret (yan karakter) ═══════════════════════════
const FK = 'b100_fikret';
if (!H.CARDS[FK]) {
  const n = H.CARDS.necmi;
  H.CARDS[FK] = {
    ...n, key: FK, name: 'Usta Fikret', role: 'mutfak ustası (yan karakter)', seed: 1001,
    head: { w: 0.94, h: 1.0, ear: 0.13 },
    // iş tulumu: gövde, kol ve bacak tek renk (arduvaz mavisi); yakada beyaz tişört, önde fermuar çizgisi ve düğmeler (cardigan çizimi)
    torso: { ...n.torso, color: '#55707C', shade: '#455C66', belly: 0.12 },
    arm: { ...n.arm, color: '#55707C', shade: '#455C66' },
    leg: { ...n.leg, color: '#55707C', shade: '#455C66' },
    shoe: { ...n.shoe, color: '#3A2E26' },
    skin: '#D39A70', skinShade: '#B9805A', hair: '#2E2622',
    eyes: { ...n.eyes, lid: 0.16 },
    features: ['cardigan', 'hairMessy', 'mustacheThick'],
  };
}
const FK_S = 236;

// ═══════════════════════════ Ölçüler (dünya) ═══════════════════════════
const MUTFAK = 'b100_mutfak';
const X = { hikmet: 345, fikret: 590, defne: 835 };
const Y = { hikmet: 1460, fikret: 1384, defne: 1420 };
const MASA = { ust: 1181, on: 1211 };                       // ada tezgâh
const KD = { c: [190, 1010], k: 0.3 };                       // duvardaki kâğıt (buzdolabının yanında)
const KF = [610, 1104], KDEF = [810, 1118], KK = 0.5;        // elde: Fikret'in ve Defne'nin göğsünde, ölçek
const MATKAP_MASA = [470, 1181];
const METRE = [692, 1181];                                   // şerit metre (tezgâhın ön kenarında; şerit aşağı sarkar)
const MUSLUK = [968, 1181];
// Kameralar [zoom, cx, cy]. Kart 300–509 px: saç tepeleri ≥ 540 px.
const KAM = {
  grup: [1.26, 545, 985],
  hikmet: [1.5, 392, 1000],
  ikiliHF: [1.42, 470, 1000],
  ikiliFD: [1.42, 712, 1000],
  buldum: [1.5, 760, 1006],
};
const KAY = {
  hikmet: { fikret: 470, defne: 380 },
  ikiliHF: { defne: 420 },
  ikiliFD: { hikmet: -440 },
  buldum: { hikmet: -440, fikret: -330 },
};
// Insert bölgesi (ayrı dünya): duvardaki kâğıt ve eldeki kâğıt
const IC = [3000, 880], IK = 1.7;

// Ağzı kapalı ifadeler (konuşmayanın ağzı oynamaz)
const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  ciddi: { brow: 0.02, browTilt: 0.12, eye: 1.0, pupil: 1, curve: 0.04, open: 0, w: 0.9 },
  kizgin: { brow: -0.03, browTilt: 0.34, eye: 0.95, pupil: 1, curve: -0.12, open: 0, w: 0.9 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  sasir: { brow: 0.11, browTilt: -0.07, eye: 1.24, pupil: 0.8, curve: 0.0, open: 0, w: 0.7 },
  supheli: { brow: -0.04, browTilt: 0.32, eye: 0.62, pupil: 1, curve: -0.04, open: 0, w: 0.85 },
  emin: { brow: -0.02, browTilt: 0.18, eye: 0.95, pupil: 1, curve: 0.24, open: 0, w: 0.9 },
  sakin: { brow: 0.03, browTilt: -0.04, eye: 1.0, pupil: 1, curve: 0.16, open: 0, w: 0.9 },
  keyif: { brow: 0.1, browTilt: -0.12, eye: 0.55, pupil: 1, curve: 0.4, open: 0, w: 1.0 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  bozuk: { brow: 0.04, browTilt: 0.2, eye: 0.85, pupil: 1, curve: -0.2, open: 0, w: 0.85 },
  memnun: { brow: 0.05, browTilt: -0.1, eye: 0.8, pupil: 1, curve: 0.5, open: 0, w: 1.05 },
};

// ═══════════════════════════ Kahraman nesne: kâğıt ═══════════════════════════
// Yerel birim: 300 × 400, merkez 0,0. Tükenmez kalem mürekkebi; tarih rakamları elle çizilir (yazı tipi değil).
const KW = 300, KH = 400;
const MUREKKEP = '#2C4A8E', MUREKKEP2 = '#1F3570';
// Rakam yolları: kutu 0..0.6 × 0..1 (üst 0). Her biri ctx üstünde çizilir (moveTo/lineTo/bezier).
const GLIF = {
  '1': c => { c.moveTo(0.16, 0.22); c.lineTo(0.38, 0.03); c.lineTo(0.37, 0.99); },
  '0': c => { c.ellipse(0.3, 0.5, 0.23, 0.47, 0.04, 0, TAU); },
  '2': c => { c.moveTo(0.07, 0.25); c.bezierCurveTo(0.09, -0.02, 0.56, -0.03, 0.52, 0.29); c.bezierCurveTo(0.49, 0.52, 0.2, 0.7, 0.05, 0.97); c.lineTo(0.58, 0.96); },
  '5': c => { c.moveTo(0.54, 0.04); c.lineTo(0.15, 0.05); c.lineTo(0.11, 0.46); c.bezierCurveTo(0.34, 0.31, 0.63, 0.47, 0.57, 0.71); c.bezierCurveTo(0.51, 0.98, 0.17, 1.02, 0.05, 0.87); },
  '6': c => { c.moveTo(0.5, 0.03); c.bezierCurveTo(0.29, 0.1, 0.08, 0.36, 0.08, 0.66); c.bezierCurveTo(0.08, 0.92, 0.27, 1.0, 0.35, 0.98); c.bezierCurveTo(0.57, 0.96, 0.58, 0.6, 0.34, 0.56); c.bezierCurveTo(0.18, 0.54, 0.1, 0.62, 0.09, 0.71); },
  '7': c => { c.moveTo(0.05, 0.05); c.lineTo(0.57, 0.04); c.lineTo(0.23, 0.99); },
};
// Tarih: "15.07.2026", yılın son hanesi: önce 5, aynı kalemle üstünden 6 (bastırılmış, koyu). Dönen: rakam kutuları (yerel).
const TARIH = ['1', '5', '.', '0', '7', '.', '2', '0', '2', '56'];
const TH = 40, TY = 6;          // rakam yüksekliği ve tarih satırının üst kenarı (yerel)
const tarihKutulari = () => {
  const adv = ch => ch === '.' ? 0.34 * TH : 0.64 * TH;
  const tot = TARIH.reduce((s, ch) => s + adv(ch), 0);
  let x = -tot / 2 - 6; const out = [];
  for (const ch of TARIH) { out.push({ ch, x, w: adv(ch) }); x += adv(ch); }
  return out;
};
const TK = tarihKutulari();
const SON_HANE = (() => { const b = TK[TK.length - 1]; return [b.x + 0.3 * TH, TY + TH * 0.5]; })();   // düzeltilmiş rakamın merkezi (yerel)
const TARIH_MERKEZ = [(TK[0].x + TK[TK.length - 1].x + TK[TK.length - 1].w) / 2, TY + TH / 2];
const JIT = [-0.04, 0.03, 0, -0.02, 0.05, 0, 0.02, -0.03, 0.04, 0.0];   // el yazısının sabit eğim farkları (tohumsuz, sabit)
function glif(ctx, ch, x, y, h, lw, renk, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(h, h);
  ctx.beginPath(); GLIF[ch](ctx); ctx.lineWidth = lw / h; ctx.strokeStyle = renk; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.restore();
}
function tarihCiz(ctx, lw) {
  TK.forEach(({ ch, x }, i) => {
    const rot = JIT[i] * 0.6, y = TY + JIT[(i + 3) % JIT.length] * 6;
    if (ch === '.') { ctx.beginPath(); ctx.arc(x + 0.12 * TH, TY + TH * 0.93, lw * 0.75, 0, TAU); ctx.fillStyle = MUREKKEP; ctx.fill(); return; }
    if (ch === '56') {   // önce 5 yazılmış; sonra aynı kalemle, bastırarak üstünden 6
      glif(ctx, '5', x + 0.1 * TH, y - 0.02 * TH, TH, lw * 0.95, MUREKKEP, rot + 0.03);
      glif(ctx, '6', x - 0.05 * TH, y + 0.03 * TH, TH, lw * 1.4, MUREKKEP2, rot - 0.04);
      return;
    }
    glif(ctx, ch, x, y, TH, lw, MUREKKEP, rot);
  });
}
// İmza: el yazısı kıvrım + alt çizgi (yerel)
function imza(ctx, lw) {
  ctx.save(); ctx.translate(58, 128); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = MUREKKEP; ctx.lineWidth = lw;
  ctx.beginPath();
  ctx.moveTo(-62, 8); ctx.bezierCurveTo(-54, -30, -40, -36, -42, -6); ctx.bezierCurveTo(-44, 20, -52, 26, -48, 4);
  ctx.bezierCurveTo(-40, -14, -30, -2, -26, 6); ctx.bezierCurveTo(-20, 16, -14, -16, -8, -4); ctx.bezierCurveTo(-2, 8, 4, 10, 10, -6);
  ctx.bezierCurveTo(14, -18, 18, 4, 24, 2); ctx.bezierCurveTo(30, 0, 34, -24, 40, -20); ctx.bezierCurveTo(44, -16, 38, 10, 50, 6); ctx.bezierCurveTo(58, 2, 64, -6, 72, -2);
  ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-58, 22); ctx.bezierCurveTo(-20, 16, 30, 18, 78, 12); ctx.stroke();
  ctx.restore();
}
// Kâğıt: c merkez (dünya), k ölçek, o = { rot, sx, bant (köşe bantları), ekranK (ekrandaki ölçek: küçükse yazı yerine çizgi) }
function kagit(K, c, k, o = {}) {
  const { ctx } = K, ek = o.ekranK ?? k;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(o.rot || 0); ctx.scale(k * (o.sx ?? 1), k);
  ctx.lineJoin = 'round';
  K.rect(-KW / 2 + 6, -KH / 2 + 8, KW, KH, 'rgba(20,30,28,0.20)', 0, 3);
  K.rect(-KW / 2, -KH / 2, KW, KH, '#FBF8EF', LW * 0.7, 3);
  // defter çizgileri ve kenar boşluğu
  ctx.save(); ctx.beginPath(); ctx.rect(-KW / 2 + 3, -KH / 2 + 3, KW - 6, KH - 6); ctx.clip();
  for (let y = -KH / 2 + 46; y < KH / 2; y += 34) K.line(-KW / 2, y, KW / 2, y, 1.6, '#CBD8E6');
  K.line(-KW / 2 + 34, -KH / 2, -KW / 2 + 34, KH / 2, 1.6, '#E7B4AA');
  ctx.restore();
  if (ek >= 0.9) {
    // el yazısı (eğik, tükenmez mavi)
    ctx.save(); ctx.transform(1, 0, -0.16, 1, 0, 0);
    ctx.font = '700 27px Rubik'; ctx.fillStyle = MUREKKEP; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillText('İşi altı ay içinde', -KW / 2 + 50, -112);
    ctx.fillText('teslim edeceğim.', -KW / 2 + 50, -74);
    ctx.restore();
  } else {
    // uzaktan: yazı satırı yerine el yazısı izi (okunmaz; ekranda 40 px altı yazı olmasın)
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 5;
    for (const [y, w] of [[-122, 210], [-80, 180]]) { ctx.beginPath(); for (let x = 0; x <= w; x += 6) { const yy = y + 4 * Math.sin(x * 0.32) + (x % 30 < 4 ? -5 : 0); x ? ctx.lineTo(-KW / 2 + 52 + x, yy) : ctx.moveTo(-KW / 2 + 52 + x, yy); } ctx.stroke(); }
    ctx.restore();
  }
  tarihCiz(ctx, ek >= 0.9 ? 4.6 : 7);
  imza(ctx, ek >= 0.9 ? 4 : 6);
  if (o.bant) for (const s of [-1, 1]) {   // köşe bantları (duvara yapıştırılmış)
    ctx.save(); ctx.translate(s * (KW / 2 - 18), -KH / 2 + 6); ctx.rotate(s * 0.5);
    K.rect(-34, -13, 68, 26, 'rgba(236,222,186,0.88)', 2, 2); ctx.restore();
  }
  ctx.restore();
}
// Yerel kâğıt noktası → dünya
const kNok = (c, k, o, [lx, ly]) => { const r = o.rot || 0, cs = Math.cos(r), sn = Math.sin(r); lx *= k * (o.sx ?? 1); ly *= k; return [c[0] + lx * cs - ly * sn, c[1] + lx * sn + ly * cs]; };
// Duvarda kalan bantlar (kâğıt alındıktan sonra)
function bantIzi(K, c, k) {
  const { ctx } = K;
  for (const s of [-1, 1]) { ctx.save(); ctx.translate(c[0] + s * (KW / 2 - 18) * k, c[1] + (-KH / 2 + 6) * k); ctx.rotate(s * 0.5); ctx.scale(k, k); K.rect(-34, -13, 68, 26, 'rgba(236,222,186,0.88)', 2, 2); ctx.restore(); }
}

// ═══════════════════════════ Nesneler ═══════════════════════════
// Matkap: c tutamağın orta noktası (dünya), k ölçek, a açı; don: uç dönüşü (0..1 dönüyor)
function matkap(K, c, k, a, don = 0, t = 0) {
  const { ctx } = K;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(a); ctx.scale(k, k);
  K.rect(-20, -6, 40, 76, '#2F3438', LW * 0.7, 10);                           // tutamak
  K.rect(-26, 62, 52, 30, '#2F3438', LW * 0.7, 6);                            // batarya
  K.rect(-34, -46, 120, 50, '#D9A53A', LW * 0.75, 16);                        // gövde (hardal)
  K.rect(-30, -40, 30, 38, '#2F3438', 0, 8);
  K.rect(86, -34, 22, 26, '#3E4448', LW * 0.6, 4);                            // mandren
  // uç (dönerken spiral çizgiler kayar)
  K.rect(106, -25, 58, 8, '#A9B2B5', LW * 0.5, 3);
  if (don > 0.01) for (let i = 0; i < 4; i++) { const x = 110 + ((i * 14 + t * 900) % 56); K.line(x, -25, x + 5, -17, 2.5, '#5E6A6E'); }
  ctx.restore();
}
// Şerit metre: kutu tezgâhın üstünde, şerit ön kenardan sarkar ve yavaşça salınır (döngü). cek: Fikret'in çekişi (px)
function metre(K, t, cek = 0) {
  const { ctx } = K, [x, y] = METRE;
  const a = 0.09 * Math.sin(TAU * t / 2.6) + 0.02 * Math.sin(TAU * t / 1.1), L = 150 + cek;
  // şerit: kutunun ağzından ön kenara, oradan aşağı
  ctx.save(); ctx.translate(x - 6, MASA.on - 2); ctx.rotate(a);
  K.rect(-9, 0, 18, L, '#F2CF4A', 2.4, 2);
  for (let yy = 14; yy < L - 4; yy += 14) K.line(-9, yy, (yy % 70 < 1 ? 4 : -2), yy, 2, INK);
  K.rect(-12, L - 4, 24, 9, '#8A8F93', 2, 2);   // uç tırnağı
  ctx.restore();
  K.rect(x - 14, y - 50, 70, 54, '#E4B83A', LW * 0.7, 14);
  K.circ(x + 21, y - 23, 15, '#2F3438', LW * 0.5);
  K.rect(x - 12, y - 8, 10, 12, '#F2CF4A', 2, 1);
}
// Musluk ve evye (adanın sağında): damla döngüsü
function musluk(K, t) {
  const { ctx } = K, [x, y] = MUSLUK;
  K.ell(x - 40, y - 2, 70, 9, '#9AA6A8', LW * 0.6);                           // evye kenarı
  K.ell(x - 40, y - 1, 58, 6, '#5F6B6D', 0);
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x + 10, y - 4); ctx.lineTo(x + 10, y - 120); ctx.quadraticCurveTo(x + 10, y - 160, x - 30, y - 160); ctx.lineTo(x - 52, y - 150);
  ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 13; ctx.strokeStyle = '#B9C3C5'; ctx.stroke();
  K.rect(x - 2, y - 92, 34, 14, '#B9C3C5', 3, 5);
  H.damlaDongu(K, x - 52, y - 140, y - 8, t, { periyot: 1.45, r: 7, renk: '#BFE0E0' });
}
// Ada tezgâh: ahşap üst, kapakları sökülmüş alt dolap gözleri, toz örtüsü
function ada(K, t) {
  const { ctx } = K, x0 = -700, x1 = 1900;
  K.rect(x0, MASA.on - 2, x1 - x0, 900, '#E3D6BC', LW * 0.7, 0);              // gövde (boyalı)
  // kapağı sökülmüş gözler: içi koyu, menteşe plakaları, içinde boya kutusu ve alet çantası
  for (let i = -3; i < 9; i++) {
    const gx = 40 + i * 190, gy = MASA.on + 26;
    K.rect(gx, gy, 166, 420, '#5B4A3A', LW * 0.6, 4);
    K.rect(gx + 6, gy + 210, 154, 8, '#4A3C2F', 0, 0);                          // raf
    for (const yy of [gy + 40, gy + 330]) K.rect(gx + 4, yy, 12, 34, '#AEB6B8', 2, 2);
    if (i === 1) { K.rect(gx + 30, gy + 132, 70, 78, '#C9573F', LW * 0.5, 6); K.ell(gx + 65, gy + 132, 35, 8, '#E9C9A0', LW * 0.4); }
    if (i === 3) { K.rect(gx + 24, gy + 150, 118, 60, '#C94A3A', LW * 0.5, 6); K.rect(gx + 60, gy + 136, 46, 16, null, 4, 6); }
    if (i === 4) { K.rect(gx + 40, gy + 140, 60, 70, '#8FA093', LW * 0.5, 6); }
  }
  K.rect(x0, MASA.ust, x1 - x0, MASA.on - MASA.ust, '#C79A68', LW * 0.8, 0);   // tezgâh üstü (ahşap)
  K.line(x0, MASA.ust + 7, x1, MASA.ust + 7, 3, '#D9B285');
  // toz örtüsü: solda tezgâhın üstünü örter, önden dalgalı kenarla sarkar
  ctx.beginPath(); ctx.moveTo(-200, MASA.ust - 6); ctx.lineTo(300, MASA.ust - 10); ctx.quadraticCurveTo(334, MASA.ust + 4, 322, MASA.on + 30);
  for (let x = 322, i = 0; x > -200; x -= 46, i++) ctx.quadraticCurveTo(x - 23, MASA.on + 90 + (i % 2 ? 26 : 0), x - 46, MASA.on + 72 + (i % 3) * 14);
  ctx.closePath(); K.fs('#ECE6D8', LW * 0.6);
  for (const x of [-120, 0, 110, 220]) K.line(x, MASA.on + 6, x - 16, MASA.on + 70, 3, '#CFC6B4');
  ctx.save(); ctx.globalAlpha = 0.55; for (const [x, y, r] of [[60, 1172, 5], [150, 1176, 4], [250, 1170, 6], [190, 1240, 4]]) K.circ(x, y, r, '#BDB3A0', 0); ctx.restore();   // toz lekeleri
}

// ═══════════════════════════ Mekân: yarım kalmış mutfak ═══════════════════════════
M.mekanEkle(MUTFAK, {
  gen: [-700, 1900], dongu: ['musluk damlası', 'şerit metrenin salınan şeridi'],
  kadraj: { grup: KAM.grup },
  arka(K, t, { isik }) {
    const { ctx } = K;
    M.oda(K, { x0: -800, x1: 2000, isik, duvar: 'duz', zemin: 'karo' });
    // tezgâh arkası fayans; ortada sökülmüş fayansların sıva izi
    const y0 = 930, y1 = MASA.ust;
    K.rect(100, y0, 1500, y1 - y0, '#E9DCC2', 0, 0);
    for (let x = 100; x < 1600; x += 64) K.line(x, y0, x, y1, 2.5, '#CDBFA2');
    for (let y = y0 + 64; y < y1; y += 64) K.line(100, y, 1600, y, 2.5, '#CDBFA2');
    K.poly([[612, 994], [740, 994], [740, 1058], [804, 1058], [804, 1122], [676, 1122], [676, 1058], [612, 1058]], '#B9AE98', 3);
    K.line(100, y0, 1600, y0, LW * 0.7);
    // üst dolaplar: kapakları sökülmüş, raflar ve kavanozlar açıkta
    for (let i = 0; i < 4; i++) {
      const dx = 250 + i * 190;
      K.rect(dx, 560, 176, 230, '#E3D6BC', LW * 0.7, 3);
      K.rect(dx + 12, 572, 152, 206, '#6A5644', 0, 2);
      K.rect(dx + 12, 670, 152, 8, '#E3D6BC', 0, 0);
      for (const yy of [590, 740]) K.rect(dx + 8, yy, 10, 28, '#AEB6B8', 2, 2);   // menteşe plakaları
      if (i === 0) { K.rect(dx + 30, 626, 34, 44, '#E9C9A0', 3, 4); K.rect(dx + 80, 632, 30, 38, '#D9603F', 3, 4); }
      if (i === 2) { K.rect(dx + 40, 720, 60, 52, '#F4EDE0', 3, 4); K.rect(dx + 108, 730, 34, 42, '#8FA093', 3, 4); }
      if (i === 3) K.rect(dx + 26, 622, 44, 48, '#D19A2E', 3, 4);
    }
    // sökülmüş iki dolap kapağı: sağda duvara yaslı
    for (const [x, a, c] of [[880, -0.09, '#E7DCC6'], [948, -0.14, '#DED2BA']]) {
      ctx.save(); ctx.translate(x, MASA.ust); ctx.rotate(a);
      K.rect(-2, -250, 84, 250, c, LW * 0.7, 3); K.rect(10, -236, 60, 222, null, 3, 2); K.rect(64, -150, 8, 34, '#8A8F93', 2, 2);
      ctx.restore();
    }
    // buzdolabı (solda) ve yanında duvardaki kâğıt
    K.rect(-170, 470, 286, 760, '#F1EEE6', LW * 0.8, 14);
    K.line(-170, 700, 116, 700, LW * 0.6);
    K.rect(86, 540, 14, 120, '#B9C3C5', 3, 6); K.rect(86, 730, 14, 170, '#B9C3C5', 3, 6);
    // prizde asılı matkap şarjı yok; tavanda sökük spot kablosu (sabit)
    K.line(600, 380, 600, 470, 4, INK); K.circ(600, 478, 10, '#E9DCC2', 3);
  },
});

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05, cevap: T('d3>') + 0.15,
    h1: T('h1'), bitecekti: T('h1:2'), yarim: T('h1:5'), h1s: T('h1>'),
    h2: T('h2'), fikret: T('h2:0'), bu: T('h2:4'), kagidi: T('h2:5'), eliyle: T('h2:7'), imzaladi: T('h2:9'), h2s: T('h2>'),
    h3: T('h3'), aylardir: T('h3:0'), burada: T('h3:6'), suren: T('h3:7'), doldu: T('h3:9'), h3s: T('h3>'),
    f1: T('f1'), temmuzda: T('f1:2'), daha: T('f1:4'), var: T('f1:6'), f1s: T('f1>'),
    h4: T('h4'), hayir: T('h4:0'), kisin: T('h4:3'), h4s: T('h4>'),
    f2: T('f2'), tarih: T('f2:2'), ortada: T('f2:3'), f2s: T('f2>'),
    d1: T('d1'), bakayim: T('d1:1'), kazinti: T('d1:2'), silinti: T('d1:4'), yazi: T('d1:6'), kalem: T('d1:8'), sizin: T('d1:10'), d1s: T('d1>'),
    d2: T('d2'), hakli: T('d2:4'), d2s: T('d2>'),
    h5: T('h5'), bravo: T('h5:0'), nereden: T('h5:3'), h5s: T('h5>'),
  };
  tm.ins1 = tm.kagidi - 0.06;                 // duvardaki kâğıda insert ("kâğıdı")
  tm.hikKes = tm.h3 - 0.1;                    // Hikmet yakın
  tm.alKes = tm.f1 - 0.38;                    // insert: Fikret kâğıdı duvardan alır (eylem sözden önce)
  tm.al = tm.alKes + 0.12;                    // el kâğıda varır
  tm.ikiKes = tm.daha - 0.1;                  // ikili: Hikmet ve Fikret
  tm.fdKes = tm.d1 - 0.2;                     // ikili: Fikret ve Defne
  tm.ver = tm.d1 + 0.02;                      // "Bir bakayım": Fikret kâğıdı Defne'ye verir
  tm.tarihKes = tm.d1s + 0.05;                // insert: Defne'nin elinde tarih
  tm.parmak = tm.tarihKes + 0.3;              // parmak son haneye değer
  tm.grupKes = tm.h5 - 0.15;                  // grup ve sayaç
  tm.sayIns = cd - 4.8;                       // sayacın son 4,8 sn'si: eldeki kâğıt
  const film = H.sahneler([
    { id: 'grup', t0: 0, cam: [[0, ...KAM.grup], [tm.ins1 - 0.1, 1.28, 547, 986]] },
    { id: 'duvar', t0: tm.ins1, ins: true, cam: [[0, 1.0, 3000, 900]] },
    { id: 'hikmet', t0: tm.hikKes, cam: [[0, ...KAM.hikmet], [tm.alKes - 0.1, 1.52, 394, 1000]] },
    { id: 'al', t0: tm.alKes, ins: true, cam: [[0, 1.0, 3000, 900]] },
    { id: 'ikiliHF', t0: tm.ikiKes, cam: [[0, ...KAM.ikiliHF], [tm.f2 - 0.2, 1.43, 474, 1000], [tm.fdKes - 0.1, 1.44, 476, 1000]] },
    { id: 'ikiliFD', t0: tm.fdKes, cam: [[0, ...KAM.ikiliFD], [tm.tarihKes - 0.1, 1.44, 716, 1000]] },
    { id: 'tarih', t0: tm.tarihKes, ins: true, cam: [[0, 1.0, 3000, 900]] },
    { id: 'sayac', t0: tm.grupKes, cam: [[0, ...KAM.grup]] },
    { id: 'kagitSay', t0: tm.sayIns, ins: true, cam: [[0, 1.0, 3000, 900]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...KAM.buldum]] },
    { id: 'cevap', t0: tm.cevap, cam: [[0, ...KAM.grup], [tm.end - 0.2, 1.28, 549, 988]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef|sert kesme sayısı|zoom/.test(w)) console.error('sahne uyarısı: ' + w);
  // Fikret'in satırları zaman çizelgesinde 'hikmet' sesiyle; sahnede konuşan b100_fikret
  const tlR = { ...tl, lines: tl.lines.map(l => l.id === 'f1' || l.id === 'f2' ? { ...l, who: FK } : l) };
  // balonlar kesmeden 0,25 sn önce söner (bir sonraki plana taşmasın); h2 insert boyunca sürer
  const kis = { h3: tm.alKes, f2: tm.fdKes, h5: tm.cd0 + 0.2 };
  const tlS = { ...tlR, lines: tlR.lines.map(l => kis[l.id] ? { ...l, t1: Math.min(l.t1, kis[l.id] - 0.25) } : l) };
  const tlA = { ...tl, lines: [] };
  return { tm, film, tlR, tlS, tlA };
}

// ═══════════════════════════ Kâğıdın durumu ═══════════════════════════
// { yer: 'duvar' | 'fikret' | 'defne', c, k, rot } (oda dünyası)
function kagitAt(tm, t) {
  if (t < tm.alKes + 0.5) return { yer: 'duvar', c: KD.c, k: KD.k, rot: 0 };
  if (t < tm.ver) return { yer: 'fikret', c: KF, k: KK, rot: -0.03 };
  const v = H.elVer(t, tm.ver, KF, KDEF, { uzat: 0.32, ortak: 0.2, cek: 0.42, kaldir: 20 });
  return { yer: v.alW > 0.5 || t > v.tS ? 'defne' : 'fikret', c: v.p, k: KK, rot: lerp(-0.03, 0.03, clamp01((t - tm.ver) / 1.1)), v };
}

// ═══════════════════════════ draw ═══════════════════════════
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,   // kart, sayaç ve altyazı ekran katmanında (bölüme özel)
  drift: 0.008,
  kamera(cam, t, B) {
    const { tm } = S, id = B.sc.id;
    if (id === 'sayac') {   // sayaç: grup plânına doğrusal itme (Defne ve elindeki kâğıda)
      const u = clamp01((t - tm.grupKes) / (tm.sayIns - tm.grupKes));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(1.26), Math.log(1.34), u)), cx: lerp(545, 600, u), cy: lerp(985, 1000, u) });
    }
    if (id === 'duvar') {   // duvardaki kâğıt: yavaş itme
      const u = clamp01((t - tm.ins1) / (tm.hikKes - tm.ins1));
      Object.assign(cam, { zoom: lerp(1.0, 1.06, u), cx: 3000, cy: lerp(900, 896, u) });
    }
    if (id === 'al') {      // kâğıt duvardan alınır; "temmuzda"da tarihe yaklaşır
      const v = ease.state(seg(t, tm.temmuzda - 0.25, 0.5)), p = insKagit(S, t, 'al');
      const d = kNok(p.c, p.k, p, TARIH_MERKEZ);
      Object.assign(cam, { zoom: lerp(1.0, 1.12, v), cx: lerp(3000, d[0], v * 0.6), cy: lerp(900, d[1] + 60, v * 0.6) });
    }
    if (id === 'tarih') {   // tarihe yaklaşır ve son haneye değen parmakla birlikte kıpırdamadan durur
      const v = ease.state(seg(t, tm.tarihKes + 0.08, 0.55)), p = insKagit(S, t, 'tarih');
      const d = kNok(p.c, p.k, p, [TARIH_MERKEZ[0] + 22, TARIH_MERKEZ[1]]);
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(1.0), Math.log(1.5), v)), cx: lerp(3000, d[0], v), cy: lerp(900, d[1] - 10, v) });
    }
    if (id === 'kagitSay') {   // sayacın sonu: kâğıdın tamamından tarihe doğrusal itme
      const u = clamp01((t - tm.sayIns) / (tm.buldum - tm.sayIns)), p = insKagit(S, t, 'kagitSay');
      const d = kNok(p.c, p.k, p, TARIH_MERKEZ);
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(1.0), Math.log(1.2), u)), cx: lerp(3000, d[0], u * 0.5), cy: lerp(900, d[1], u * 0.5) });
    }
  },
  dunya(K, t, B) {
    if (B.sc.ins) insertSahne(K, t, S, B);
    else sahne(K, t, S, B);
  },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    const YA = YA0, ins = !!B.sc.ins;
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (YA - 185 - 960) / B.cam.zoom]; }
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, { dur: ep.cdSure || 10 });
    if (t < tm.end) H.altyazi(K, S.tlS, t, B.cam, kb, { y: YA, split: { h2: 5, h3: 7, d1: 4, d4: 9 }, kuyruksuz: ins });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});
const YA0 = 1240;   // altyazı balonunun üstü: iki satırlık balon 1415 px'te biter (güvenli alan 1420)

// "SEN DE DÜŞÜN!" sayacı (perde yok; paylaşım hapı yok): daire solda altta, başlık sağda (093'ten)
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

// ═══════════════════════════ Insert: kâğıt yakından ═══════════════════════════
// Kol ve el renkleri: Hikmet beyaz gömlek, Fikret tulum, Defne mercan ceket
const KOL = {
  hikmet: [H.CARDS.hikmet.arm.color, H.CARDS.hikmet.arm.shade, H.CARDS.hikmet.skin],
  fikret: ['#55707C', '#455C66', '#D39A70'],
  defne: [H.CARDS.defne.arm.color, H.CARDS.defne.arm.shade, H.CARDS.defne.skin],
};
// Kenarı kavrayan el (093): dört parmak ucu kâğıdın ön yüzüne kıvrılır, kol kenarın dışında kalır. s = −1 sol, +1 sağ; yKay: tutuş yüksekliği
function kavrayanEl(K, ex, cy, s, kim, a = 1) {
  if (a <= 0.01) return;
  const [kol, kol2, ten] = KOL[kim], d = 46 * (1 - a);
  K.rect(s < 0 ? ex - 360 - d : ex + 8 + d, cy - 40, 352, 150, kol, LW * 0.8, 30);
  K.rect(s < 0 ? ex - 46 - d : ex + 8 + d, cy - 44, 38, 158, kol2, LW * 0.6, 12);
  for (let i = 0; i < 4; i++) {
    const y = cy - 30 + i * 32, x0 = ex + s * (8 + d), x1 = ex - s * (30 - d * 0.5);
    K.ctx.lineCap = 'round'; K.line(x0, y, x1, y, 30, INK); K.line(x0, y, x1, y, 22, ten);
  }
}
// İşaret eden el (093): kol 'den' noktasından gelir, işaret parmağının ucu 'uc'a değer
function isaretEl(K, uc, den, kim, a = 1) {
  if (a <= 0.01) return;
  const { ctx } = K, [kol, kol2, ten] = KOL[kim];
  const yon = H.unit(den, uc), tip = kar(den, uc, a);
  const avuc = [tip[0] - yon[0] * 86, tip[1] - yon[1] * 86], bilek = [avuc[0] - yon[0] * 44, avuc[1] - yon[1] * 44];
  const geri = [bilek[0] - yon[0] * 1600, bilek[1] - yon[1] * 1600];
  ctx.save(); ctx.lineCap = 'round';
  K.line(geri[0], geri[1], bilek[0], bilek[1], 108, INK); K.line(geri[0], geri[1], bilek[0], bilek[1], 96, kol);
  const m0 = [bilek[0] - yon[0] * 26, bilek[1] - yon[1] * 26];
  K.line(m0[0], m0[1], bilek[0], bilek[1], 112, INK); K.line(m0[0], m0[1], bilek[0], bilek[1], 100, kol2);
  const dik = [-yon[1], yon[0]];
  K.circ(avuc[0], avuc[1], 44, ten, LW * 0.8);
  for (let i = 0; i < 3; i++) { const q = [avuc[0] + dik[0] * (18 - i * 16) + yon[0] * 26, avuc[1] + dik[1] * (18 - i * 16) + yon[1] * 26]; K.circ(q[0], q[1], 13, ten, LW * 0.6); }
  const kok = [avuc[0] + yon[0] * 28 - dik[0] * 22, avuc[1] + yon[1] * 28 - dik[1] * 22];
  K.line(kok[0], kok[1], tip[0], tip[1], 32, INK); K.line(kok[0], kok[1], tip[0], tip[1], 22, ten);
  ctx.restore();
}
// Insert sahnelerinde kâğıdın yeri: { c, k, rot }
function insKagit(S, t, id) {
  const { tm } = S;
  if (id === 'duvar') return { c: IC, k: IK, rot: 0 };
  if (id === 'al') {   // el kâğıdın sağ kenarını tutar, bantlardan kurtarır, hafif döndürüp kendine çeker
    const u = ease.state(seg(t, tm.al + 0.12, 0.45));
    return { c: [IC[0] + 30 * u, IC[1] + 26 * u], k: IK * (1 + 0.04 * u), rot: -0.05 * u };
  }
  // Defne'nin elinde (tarih ve sayaç): kıpırdamaz; yalnız sayaçta 3 px nefes alır
  const nefes = id === 'kagitSay' ? 3 * Math.sin(TAU * (t - tm.sayIns) / 3.4) : 0;
  return { c: [IC[0], IC[1] + 20 + nefes], k: IK, rot: 0.0 };
}
function insertArka(K, t, duvar) {
  const { ctx } = K;
  K.rect(2200, -300, 1600, 2600, M.ISIK.gunduz.duvar, 0, 0);
  if (duvar) {
    // duvar: solda buzdolabının yan yüzü (beyaz), altta fayans bandı
    K.rect(2190, 200, 330, 1700, '#F1EEE6', LW * 0.9, 18);
    K.rect(2470, 380, 22, 260, '#B9C3C5', 4, 10);
    K.rect(2200, 1420, 1600, 600, '#E9DCC2', 0, 0);
    for (let x = 2200; x < 3800; x += 110) K.line(x, 1420, x, 2020, 3, '#CDBFA2');
    K.line(2200, 1420, 3800, 1420, LW * 0.8);
  } else {
    // eldeki kâğıdın arkası: üst dolap gözleri ve musluk (damla döngüsü)
    for (let i = 0; i < 3; i++) { const dx = 2260 + i * 420; K.rect(dx, 180, 380, 380, '#E3D6BC', LW * 0.8, 4); K.rect(dx + 22, 200, 336, 340, '#6A5644', 0, 3); K.rect(dx + 22, 360, 336, 14, '#E3D6BC', 0, 0); }
    K.rect(2200, 1050, 1600, 900, '#E9DCC2', 0, 0);
    for (let x = 2200; x < 3800; x += 110) K.line(x, 1050, x, 1950, 3, '#CDBFA2');
    ctx.save(); ctx.translate(3560, 1330); ctx.scale(2.2, 2.2); ctx.translate(-MUSLUK[0], -MUSLUK[1]); musluk(K, t); ctx.restore();
  }
}
function insertSahne(K, t, S, B) {
  const { tm } = S, id = B.sc.id;
  const p = insKagit(S, t, id);
  insertArka(K, t, id === 'duvar' || id === 'al');
  if (id === 'duvar') {
    kagit(K, p.c, p.k, { bant: true });
    // Hikmet'in parmağı: "kendi eliyle"de yazıya, "imzaladı"da imzaya değer
    const yazi = kNok(p.c, p.k, p, [10, -46]), imz = kNok(p.c, p.k, p, [76, 150]);
    const u = ease.state(seg(t, tm.eliyle - 0.3, 0.3));
    const g = ease.state(seg(t, tm.imzaladi - 0.3, 0.35));
    const hedef = kar(yazi, imz, g), dokun = 10 * H.nabiz(t, tm.imzaladi + 0.06, 0.3);
    isaretEl(K, [hedef[0] + 16, hedef[1] + 12 + dokun], [hedef[0] + 900, hedef[1] + 150], 'hikmet', u);   // kol yandan gelir: tarihin üstünden geçmez
    return;
  }
  if (id === 'al') {
    // bantlar duvarda kalır; el kâğıdın sağ kenarını kavrar ve çeker
    const ayr = ease.state(seg(t, tm.al + 0.12, 0.3));
    if (ayr > 0.5) bantIzi(K, IC, IK);
    kagit(K, p.c, p.k, { bant: ayr <= 0.5, rot: p.rot });
    const kenar = kNok(p.c, p.k, p, [KW / 2, 30]);
    kavrayanEl(K, kenar[0], kenar[1], 1, 'fikret', ease.state(seg(t, tm.alKes, 0.12 + 0.12)));
    return;
  }
  // Defne'nin elinde: iki el kenarlardan tutar
  kagit(K, p.c, p.k, { rot: p.rot });
  const sol = kNok(p.c, p.k, p, [-KW / 2, 60]), sag = kNok(p.c, p.k, p, [KW / 2, 60]);
  kavrayanEl(K, sol[0], sol[1], -1, 'defne', 1);
  if (id === 'tarih') {
    // sağ el kâğıdı bırakmadan işaret parmağı son hanenin altına değer; değdikten sonra kıpırdamaz
    kavrayanEl(K, sag[0], sag[1], 1, 'defne', 1 - ease.state(seg(t, tm.parmak - 0.55, 0.25)));
    const hane = kNok(p.c, p.k, p, [SON_HANE[0] + 4, TY + TH + 10]);
    const u = ease.state(seg(t, tm.parmak - 0.3, 0.34));
    isaretEl(K, [hane[0] + 4, hane[1] + 8], [hane[0] + 240, hane[1] + 1000], 'defne', u);
  } else kavrayanEl(K, sag[0], sag[1], 1, 'defne', 1);
}

// ═══════════════════════════ Dünya (mutfak) ═══════════════════════════
const bak = (k, p, q) => { const h = H.eklem(k, p, 'head'); return [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / 420))]; };
const cene = (key, p, m) => { const h = H.eklem(key, p, 'head'); return [h[0] + m * 0.43 * p.s, h[1] + 0.4 * p.s]; };
const sallaBas = (p, t, t0, d = 0.7) => { if (t >= t0 && t < t0 + d) p.head.look = [0.32 * Math.sin(TAU * (t - t0) / 0.35) * (1 - seg(t, t0, d)), p.head.look[1]]; };
// Kulaktaki tükenmez kalem (Fikret): başın sağında (ekranın sağı), kulağın üstünde
function kulakKalemi(K, hc, s, look = 0) {
  const { ctx } = K, c = H.CARDS[FK];
  ctx.save(); ctx.translate(hc[0] + (c.head.w * 0.5 + 0.02 + look * 0.06) * s, hc[1] - 0.16 * s); ctx.rotate(-0.42); ctx.scale(s / 236, s / 236);
  K.rect(-40, -7, 80, 14, '#F4EDE0', 3, 7);                // gövde (beyaz)
  K.rect(-44, -7, 14, 14, MUREKKEP, 3, 4);                 // kapak (mavi)
  K.rect(-30, -11, 34, 5, MUREKKEP, 2, 2);                 // klips
  ctx.beginPath(); ctx.moveTo(40, -6); ctx.lineTo(54, 0); ctx.lineTo(40, 6); ctx.closePath(); K.fs('#B9C3C5', 2.5);
  ctx.restore();
}

// sayaç: Fikret matkabı kaldırır (0,4 sn), bakar, geri koyar
const matkapKalk = (t, tm) => ease.enter(seg(t, tm.cd0 + 1.25, 0.4)) * (1 - ease.state(seg(t, tm.cd0 + 2.55, 0.35)));
const matkapEl = (t, tm) => [MATKAP_MASA[0] + 6, MATKAP_MASA[1] - 8 - 60 * matkapKalk(t, tm)];
function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tlR;
  M.mekanCiz(K, MUTFAK, 'arka', t, { isik: M.ISIK.gunduz });
  const kay = KAY[id] || {};
  const yer = k => X[k] + (kay[k] || 0);
  const sayacta = t >= tm.cd0 && t < tm.sayIns;
  const kg = kagitAt(tm, t);
  // duvardaki kâğıt (ya da kalan bantlar)
  if (kg.yer === 'duvar') kagit(K, KD.c, KD.k, { bant: true, ekranK: KD.k * B.cam.zoom });
  else bantIzi(K, KD.c, KD.k);
  const HEAD = k => [yer(k), Y[k] - 560];
  const KAGIT = kg.yer === 'duvar' ? KD.c : kg.c;

  // ——— Hikmet (solda) ———
  const hp = H.kisi('hikmet', { x: yer('hikmet'), y: Y.hikmet, expr: IF.bozuk, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const hO = { heads };
  hp.head.look = bak('hikmet', hp, HEAD('fikret'));
  // h1: "bitecekti" sol el başın yanında açık avuç (dış yan: dolaplara); "yarım"da omuz silker
  let hAvuc = 0, hGos = 0, hIkaz = 0, hKis = 0, hBravo = 0, hSor = 0, hCene = 0, hBel = 0;
  if (t < tm.ins1) {
    hAvuc = pIn(t, tm.bitecekti - 0.3, tm.yarim - 0.05, 0.3);
    if (hAvuc > 0.01) { hO.L = [H.elYeri('hikmet', hp, 'L', 'yukari'), hAvuc, 'B']; hp.head.look = bak('hikmet', hp, [400, 640]); }
    if (t >= tm.yarim - 0.05) H.omuzSilk(hp, t, tm.yarim - 0.05, 0.45);
    // h2: "Fikret Usta"da Fikret'e bakar; "bu kâğıdı"nda sol el duvardaki kâğıdı gösterir
    if (t >= tm.h2) { hp.expr = IF.ciddi; hp.head.look = bak('hikmet', hp, t < tm.bu - 0.2 ? HEAD('fikret') : KD.c); }
    hGos = W(t, tm.bu - 0.28, 0.28);
    if (hGos > 0.01) hO.L = [[KD.c[0] + 30, KD.c[1] + 95], hGos, 'A'];
  }
  // h3: "Aylardır" sağ avuç Fikret'e; "Süren çoktan doldu" parmak sallar
  if (id === 'hikmet') {
    hp.expr = IF.kizgin; hp.head.look = bak('hikmet', hp, [X.fikret, 860]);
    hIkaz = pIn(t, tm.suren - 0.28, tm.h3s + 0.1, 0.28, 0.3);
    if (hIkaz > 0.01) { hO.L = [[KD.c[0] + 30, KD.c[1] + 95 + 10 * H.nabiz(t, tm.doldu, 0.3)], hIkaz, 'A']; hp.head.look = bak('hikmet', hp, KD.c); }
    { const a = pIn(t, tm.aylardir + 0.1, tm.suren - 0.3, 0.3); if (a > 0.01) hO.R = [[hp.x + 210, 1080], a, 'A']; hAvuc = a; }
  }
  // ikili (f1, h4): "Hayır" başını sallar; "kışın" sağ işaret parmağı Fikret'in elindeki kâğıda
  if (id === 'ikiliHF') {
    hp.expr = t < tm.h4 ? IF.supheli : t < tm.h4s ? IF.kizgin : IF.bozuk;
    hp.head.look = bak('hikmet', hp, t < tm.h4 ? KF : t < tm.f2 ? HEAD('fikret') : KF);
    if (t >= tm.hayir) sallaBas(hp, t, tm.hayir + 0.02, 0.6);
    hKis = pIn(t, tm.kisin - 0.3, tm.h4s + 0.25, 0.28, 0.3);
    if (hKis > 0.01) hO.R = [[KF[0] - 165, KF[1] - 70], hKis, 'A'];
  }
  // grup (h5): "Bravo" sağ avuç Defne'ye; "nereden" iki avuç açık (soru)
  if (id === 'sayac') {
    hp.expr = t < tm.h5s ? IF.memnun : IF.dusun; hp.head.look = bak('hikmet', hp, t < tm.h5s ? HEAD('defne') : KAGIT);
    hBravo = pIn(t, tm.bravo - 0.2, tm.nereden - 0.3, 0.28);
    if (hBravo > 0.01) hO.R = [[hp.x + 150, 1040], hBravo, 'A'];
    hSor = pIn(t, tm.nereden - 0.3, tm.h5s + 0.2, 0.28, 0.3);
    if (hSor > 0.01) for (const k of ['armL', 'armR']) hp[k] = { sh: lerp(hp[k].sh, 22, hSor), el: lerp(hp[k].el, 84, hSor) };
    // sayaç: eli çenede, sonra iki eli belde; bakışı kâğıtla Fikret arasında
    if (sayacta) {
      const c0 = tm.cd0;
      hCene = pIn(t, c0 + 0.4, c0 + 3.0, 0.35);
      if (hCene > 0.01) hO.L = [cene('hikmet', hp, -1), hCene, 'B'];
      hBel = pIn(t, c0 + 3.4, c0 + 9.5, 0.35);
      if (hBel > 0.01) for (const k of ['armL', 'armR']) hp[k] = { sh: lerp(hp[k].sh, 40, hBel), el: lerp(hp[k].el, -118, hBel) };
      if (t > c0 + 3.4) hp.head.look = bak('hikmet', hp, Math.floor((t - c0 - 3.4) / 1.5) % 2 ? HEAD('fikret') : KAGIT);
    }
  }
  if (id === 'cevap' || id === 'buldum') hp.head.look = bak('hikmet', hp, HEAD('defne'));

  // ——— Fikret (ortada) ———
  const fp = H.kisi(FK, { x: yer('fikret'), y: Y.fikret, s: FK_S, expr: IF.notr, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const fO = { heads };
  fp.head.look = bak(FK, fp, HEAD('hikmet'));
  let mk = null, fTut = 0, fVer = 0, fDokun = 0, fMetre = 0;
  if (t < tm.ins1) {
    // matkap iki elde, göğüs hizasında; 0,3 sn'de tetiğe basar (uç döner); "yarım"da indirir ve Hikmet'e bakar
    const in2 = W(t, tm.yarim - 0.1, 0.35);
    const c = [fp.x + 40, 1080 + 30 * in2];
    mk = { c, a: lerp(-0.42, -0.12, in2), don: t >= 0.3 && t < 1.05 ? 1 : 0 };
    fO.R = [[c[0] + 4, c[1] + 30], 1, 'A']; fO.L = [[c[0] - 40, c[1] - 6], 1, 'A'];
    fp.expr = t < tm.yarim ? IF.sakin : IF.bozuk;
    fp.head.look = t < 1.1 ? bak(FK, fp, [c[0] + 160, c[1] - 120]) : bak(FK, fp, HEAD('hikmet'));
  }
  // ikili (f1, h4, f2): kâğıt iki elde göğsünde; "tarih"te sağ işaret parmağı tarihe dokunur
  if (kg.yer === 'fikret' || (id === 'ikiliFD' && t < tm.ver + 0.6)) {
    fTut = 1;
    fp.expr = t < tm.f1s ? IF.emin : t < tm.f2 ? IF.bozuk : IF.emin;
    fp.head.look = t < tm.f1s ? [0.05, 0.08] : bak(FK, fp, HEAD('hikmet'));
    const c = kg.c, k = kg.k;
    fO.L = [kNok(c, k, kg, [-KW / 2 - 4, 125]), 1, 'A'];
    fO.R = [kNok(c, k, kg, [KW / 2 + 4, 125]), 1, 'A'];
    if (id === 'ikiliHF') {
      fDokun = pIn(t, tm.tarih - 0.3, tm.f2s + 0.2, 0.28, 0.3);
      if (fDokun > 0.01) { fO.R = [kNok(c, k, kg, [TARIH_MERKEZ[0] + 70, TY + TH + 60]), fDokun, 'A']; fp.head.look = bak(FK, fp, HEAD('hikmet')); }
    }
    if (id === 'ikiliFD') {   // "Bir bakayım": kâğıdı Defne'ye uzatır
      const v = kg.v; fVer = v ? v.verW : 0;
      fO.R = [kNok(c, k, kg, [KW / 2 + 4, 125]), v ? v.verW : 1, 'A'];
      fO.L = [kNok(c, k, kg, [-KW / 2 - 4, 125]), v ? Math.min(1, v.verW) : 1, 'A'];
      fp.head.look = bak(FK, fp, HEAD('defne'));
    }
  }
  if (id === 'ikiliFD' && t >= tm.ver + 0.6) {
    // Defne inceler: Fikret kollarını belde, kendinden emin; "kalem"de kulağındaki kalemi tıklar (baş sallar)
    fp.expr = t < tm.d1s ? IF.emin : IF.bozuk;
    fp.head.look = bak(FK, fp, KDEF);
    const bel = W(t, tm.ver + 0.6, 0.35);
    fp.armL = { sh: lerp(fp.armL.sh, 38, bel), el: lerp(fp.armL.el, -118, bel) };
    if (t >= tm.kalem - 0.1 && t < tm.d1s) H.onayla(fp, t, tm.kalem - 0.1, 1, 0.42);
  }
  if (id === 'tarih' || id === 'sayac' || id === 'kagitSay' || id === 'buldum' || id === 'cevap') {
    fp.expr = id === 'sayac' && t < tm.cd0 ? IF.bozuk : IF.supheli;
    fp.head.look = bak(FK, fp, t < tm.cd0 ? HEAD('hikmet') : KAGIT);
    fp.armL = { sh: 38, el: -118 };   // sol el belde
    // sayaç: şerit metreyi çeker, bırakır (şerit geri sarılır); başını iki yana sallar
    if (sayacta) {
      const c0 = tm.cd0;
      fMetre = pIn(t, c0 + 0.9, c0 + 3.1, 0.28, 0.28);
      if (fMetre > 0.01) { fO.L = [matkapEl(t, tm), fMetre, 'A']; fp.head.look = bak(FK, fp, matkapEl(t, tm)); }
      if (t >= c0 + 3.6 && t < c0 + 4.4) sallaBas(fp, t, c0 + 3.6, 0.8);
      if (t > c0 + 4.6) fp.head.look = bak(FK, fp, Math.floor((t - c0 - 4.6) / 1.7) % 2 ? KAGIT : HEAD('hikmet'));
    }
  }
  if (id === 'hikmet') fp.expr = IF.bozuk;

  // ——— Defne (sağda) ———
  const dp = H.kisi('defne', { x: yer('defne'), y: Y.defne, expr: IF.merak, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const dO = { heads };
  dp.head.look = bak('defne', dp, t < tm.bu ? HEAD('hikmet') : KD.c);
  if (t < tm.ins1 && t >= tm.yarim) dp.head.tilt = 5 * W(t, tm.yarim, 0.3);
  let dTut = 0, dYazi = 0, dCene = 0;
  if (kg.yer === 'defne' || (id === 'ikiliFD' && kg.v && kg.v.alW > 0.01)) {
    const c = kg.c, k = kg.k, w = kg.v ? kg.v.alW : 1;
    dTut = w;
    dO.L = [kNok(c, k, kg, [-KW / 2 - 4, 125]), w, 'A'];
    dO.R = [kNok(c, k, kg, [KW / 2 + 4, 125]), w, 'A'];
    dp.expr = IF.dusun; dp.head.look = bak('defne', dp, kNok(c, k, kg, [0, -40]));
    dp.head.tilt = -5 * W(t, tm.kazinti - 0.2, 0.3);
    // "Yazı" sol işaret parmağı yazıya değer; "sizin"de Fikret'e bakar
    if (id === 'ikiliFD') {
      dYazi = pIn(t, tm.yazi - 0.28, tm.d1s, 0.26, 0.3);
      if (dYazi > 0.01) dO.L = [kNok(c, k, kg, [-40, -70]), dYazi, 'A'];
      if (t >= tm.kalem - 0.05) { dp.expr = IF.sakin; dp.head.look = bak('defne', dp, HEAD('fikret')); }
    }
  }
  if (id === 'sayac') {
    dp.expr = t < tm.cd0 ? IF.emin : IF.sakin;
    dp.head.look = bak('defne', dp, t < tm.h5s ? HEAD('hikmet') : kg.c);
    if (sayacta) {
      const c0 = tm.cd0;
      dCene = pIn(t, c0 + 2.2, c0 + 4.6, 0.35);   // sağ el kâğıdı bırakmadan çeneye gitmez: kâğıt tek elde, sağ el yanağında
      if (dCene > 0.01) { const h = H.eklem('defne', dp, 'head'); dO.R = [[h[0] + 0.43 * dp.s, h[1] + 0.4 * dp.s], dCene, 'B']; dp.head.look = [-0.25, 0.25]; }
    }
  }
  if (id === 'buldum') { dp.expr = { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 }; dp.head.look = [0, -0.1]; }
  dp.y -= H.buldumHop(t, tm.buldum, 50);

  // ——— Çizim: karakterler → ada → nesneler → tutan eller ———
  const hc = oyna(K, t, tl, 'hikmet', hp, hO);
  const fc = oyna(K, t, tl, FK, fp, fO);
  kulakKalemi(K, fc.head, FK_S, fp.head.look[0]);
  const dc = oyna(K, t, tl, 'defne', dp, dO);
  ada(K, t);
  // matkap: önce Fikret'in elinde; sonra tezgâhta
  if (mk) { matkap(K, mk.c, 0.62, mk.a, mk.don, t); if (mk.don) H.puf(K, mk.c[0] + 105, mk.c[1] - 70, t, { k: 0.45, n: 3, periyot: 0.5, yon: -0.6, yol: 90, kalk: 20 }); }
  else { const k = matkapKalk(t, tm); matkap(K, [MATKAP_MASA[0], MATKAP_MASA[1] - 26 - 60 * k], 0.62, -0.25 * k, 0, t); }
  metre(K, t, 0);
  musluk(K, t);
  if (kg.yer !== 'duvar') kagit(K, kg.c, kg.k, { rot: kg.rot, ekranK: kg.k * B.cam.zoom });
  // tutan eller (nesnenin üstünde)
  if (mk) { fc.tut('R'); fc.tut('L'); }
  if (fTut && !(id === 'ikiliFD' && kg.v && kg.v.verW < 0.5)) { fc.tut('L'); if (fDokun > 0.6) fc.isaret('R', kNok(kg.c, kg.k, kg, [TARIH_MERKEZ[0] + 40, TY + TH - 6])); else fc.tut('R'); }
  if (dTut > 0.5) { if (dYazi > 0.6) dc.isaret('L', kNok(kg.c, kg.k, kg, [-60, -96])); else dc.tut('L'); if (dCene < 0.5) dc.tut('R'); }
  if (dCene > 0.6) dc.parmak('R', 1, { toplam: 1, yon: -Math.PI / 2 - 0.25, boy: 0.95 });
  if (hGos > 0.6 && t < tm.ins1) hc.isaret('L', KD.c);
  if (hIkaz > 0.6) hc.isaret('L', KD.c);
  if (hKis > 0.6) hc.isaret('R', kNok(KF, KK, { rot: -0.03 }, [TARIH_MERKEZ[0] - 60, 0]));
  if (hCene > 0.6) hc.tut('L');
  if (fMetre > 0.6) fc.tut('L');
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem('defne', dp, 'head'), { son: tm.proof, k: dp.s / 245 });
}
