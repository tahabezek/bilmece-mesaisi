// Bölüm 122 · SOLAK KÂTİP (v4 "hikâye" dili, hikâye bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_122_v5.md).
// Logline: Hikmet dede solaktır; 1970'lerde okulda dolma kalemle yazarken elinin kenarı her gün lacivert olurdu. Onun dedesi de
// solaktı; 1920'de on yaşında, okulda kamış kalem ve mürekkeple yazardı, ama eli hiç mürekkebe bulanmazdı. İkisi kalemi aynı
// biçimde tutar, mürekkepleri aynı çabuklukta kurur. Dedenin eli neden hiç mürekkebe bulanmıyordu?
// Çerçeve: bugün, çalışma odasında Hikmet dede torunu Ada'ya anlatır; olay iki geri dönüşte (1920 mektep, 1970'ler sınıf) oynanır.
// Anlatıcı balonu geçmişte kuyruksuz; geçmişte kimsenin ağzı anlatıcıyla oynamaz.
// GÖSTERME: hiçbir karede kâğıdın yüzü, yazı, harf, satır ya da yazan elin yana kayması yok. Kamera önden, sıranın ön tahtası
// kâğıdı örter; yazan el yalnız yerinde hafifçe iner kalkar (yatay yer değiştirme sıfır). Mürekkebe batırma dikeydir (hokka elin
// hemen arkasında). Ekleme planlarında el havada, kâğıt yok. Kurutma kâğıdı hiçbir sahnede yok. Levha, tabela, kitap kapağında yazı yok.
// Solaklık: önden görünüşte ekranın sağındaki el ('R') karakterin sol elidir; kalem her sahnede 'R' elinde.
// Yan karakterler (Ada, çocuk dede, çocuk Hikmet) cast.js'e dokunulmadan bu dosyada türetilir. Her kare t'nin saf fonksiyonudur;
// Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const LAC = '#1F2F6E';   // lacivert mürekkep

// ═══════════════════════════ Kadro (cast.js'e dokunulmaz) ═══════════════════════════
// Karakter kartları (dondurulmuş):
//  Ada · 117/119'daki kartın birebir kopyası (9 yaş, siyah topuz, arduvaz okul forması, beyaz yaka). Baş = 1 U, boy ≈ 2,45 U.
//  Küçük dede (1920) · 10 yaş oğlan. Baş = 1 U, boy ≈ 2,5 U. Palet: kahve mintan #5B4636, beyaz yaka #F7F3EA, kırmızı fes #B3262E
//         (siyah püskül), ten #E2AC84, siyah saç. Siluet: fes + iri yaka.
//  Küçük Hikmet (1970'ler) · 10 yaş oğlan. Baş = 1 U, boy ≈ 2,5 U. Palet: siyah önlük #2A2C31, iri beyaz yaka, Hikmet'in teni
//         #E3AF86 ve saçı #2B2420 (geriye taranmış), kalın siyah gözlük (büyük Hikmet'in kimliği). Siluet: gözlük + iri yaka.
//  Çizgi kalınlığı kadronunki (0,05).
const ADA = 'b122_ada', DC = 'b122_dedec', HC = 'b122_hikmetc';
if (!H.CARDS[ADA]) {
  const d = H.CARDS.defne, hk = H.CARDS.hikmet;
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
  const COCUK = {
    head: { w: 0.9, h: 1.0, ear: 0.12 }, neck: 0.04,
    torso: { ...d.torso, len: 0.66, shoulder: 0.56, hip: 0.54, depth: 0.38, belly: 0.02 },
    arm: { ...d.arm, upper: 0.32, lower: 0.3, w: 0.14, hand: 0.115 },
    leg: { ...d.leg, upper: 0.33, lower: 0.31, w: 0.16 },
    shoe: { ...d.shoe, color: '#2A1E17', len: 0.25, h: 0.1 },
    eyes: { gap: 0.35, w: 0.22, h: 0.27, y: 0.07 },
  };
  H.CARDS[DC] = {
    ...d, ...COCUK, key: DC, name: 'Küçük dede', role: '1920, mektep (yan karakter)', seed: 1221,
    torso: { ...COCUK.torso, color: '#5B4636', shade: '#4A392C' },
    arm: { ...COCUK.arm, color: '#5B4636', shade: '#4A392C' },
    leg: { ...COCUK.leg, color: '#3E3A36', shade: '#302D2A' },
    skin: '#E2AC84', skinShade: '#C8936C', hair: '#221A15',
    features: [],
  };
  H.CARDS[HC] = {
    ...d, ...COCUK, key: HC, name: 'Küçük Hikmet', role: "1970'ler, ilkokul (yan karakter)", seed: 1223,
    torso: { ...COCUK.torso, color: '#2A2C31', shade: '#212327' },
    arm: { ...COCUK.arm, color: '#2A2C31', shade: '#212327' },
    leg: { ...COCUK.leg, color: '#2A2C31', shade: '#212327' },
    skin: hk.skin, skinShade: hk.skinShade, hair: hk.hair,
    eyes: { gap: 0.34, w: 0.2, h: 0.24, y: 0.06 },
    features: ['hairSlick', 'glassesBold'],
  };
}
const SC = { hikmet: 250, [ADA]: 214, [DC]: 250, [HC]: 250 };
const DY = 120;   // Hikmet bugün masanın arkasında oturur: ayak zemini 1500 + DY (masa belden aşağısını örter)

// Beyaz yaka (Ada küçük; çocuklarda iri, 1970 önlüğü gibi)
function yaka(K, key, p, k = 1) {
  const n = H.eklem(key, p, 'neck'), s = p.s;
  for (const sx of [-1, 1]) K.ell(n[0] + sx * 0.085 * k * s, n[1] + 0.09 * s, 0.095 * k * s, 0.058 * k * s, '#F7F3EA', LW * 0.55, sx * 0.25);
}
function basta(K, key, p, fn) {
  const c = H.eklem(key, p, 'head'), { ctx } = K;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate((p.head.tilt || 0) * Math.PI / 180); ctx.scale(p.s, p.s);
  ctx.lineJoin = 'round'; fn(ctx); ctx.restore();
}
// Fes (1920): kesik koni, kırmızı; siyah püskül tepeden arkaya düşer
function fes(K, p) {
  basta(K, DC, p, ctx => {
    ctx.beginPath(); ctx.moveTo(-0.42, -0.3); ctx.lineTo(-0.33, -0.86); ctx.quadraticCurveTo(0, -0.92, 0.33, -0.86); ctx.lineTo(0.42, -0.3);
    ctx.quadraticCurveTo(0, -0.36, -0.42, -0.3); ctx.closePath();
    ctx.fillStyle = '#B3262E'; ctx.fill(); ctx.lineWidth = 0.05; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-0.4, -0.4); ctx.quadraticCurveTo(0, -0.46, 0.4, -0.4); ctx.lineWidth = 0.03; ctx.strokeStyle = '#8E1D24'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0.02, -0.89); ctx.quadraticCurveTo(0.3, -0.86, 0.38, -0.55); ctx.lineWidth = 0.07; ctx.strokeStyle = '#1F1A18'; ctx.lineCap = 'round'; ctx.stroke();
  });
}

const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  sevgi: { brow: 0.05, browTilt: -0.1, eye: 0.78, pupil: 1, curve: 0.46, open: 0, w: 1.0 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.92, pupil: 1, curve: 0.36, open: 0, w: 1.0 },
  odak: { brow: -0.01, browTilt: 0.08, eye: 0.82, pupil: 1, curve: 0.08, open: 0, w: 0.8 },
  hayret: { brow: 0.1, browTilt: -0.12, eye: 1.15, pupil: 0.85, curve: 0.0, open: 0, w: 0.7 },
  mahcup: { brow: 0.06, browTilt: -0.18, eye: 0.9, pupil: 1, curve: 0.18, open: 0, w: 0.85 },
  emin: { brow: -0.02, browTilt: 0.14, eye: 0.9, pupil: 1, curve: 0.3, open: 0, w: 0.95 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
};

// ═══════════════════════════ Nesneler ═══════════════════════════
// Kalem: el noktasından; a = açı (0 = dik yukarı, + = ekranın sağına yatık); L = boy. Ucun %26'sı elin altında kalır.
function kalem(K, el, a, L, tur) {
  const dx = Math.sin(a), dy = -Math.cos(a), top = [el[0] + dx * L * 0.74, el[1] + dy * L * 0.74], uc = [el[0] - dx * L * 0.26, el[1] - dy * L * 0.26];
  const { ctx } = K; ctx.save(); ctx.lineCap = 'round';
  if (tur === 'kamis') {
    H.strokeLine(ctx, uc, top, 15, INK); H.strokeLine(ctx, uc, top, 8, '#C7A266');
    for (const u of [0.45, 0.78]) { const q = kar(uc, top, u); K.line(q[0] - dy * 6, q[1] + dx * 6, q[0] + dy * 6, q[1] - dx * 6, 3, '#8E6A3A'); }
  } else {
    H.strokeLine(ctx, uc, top, 19, INK); H.strokeLine(ctx, uc, top, 12, '#22283A');
    const r = kar(uc, top, 0.62); K.line(r[0] - dy * 7, r[1] + dx * 7, r[0] + dy * 7, r[1] - dx * 7, 4, '#D3A93E');
    const k0 = kar(uc, top, 0.68), k1 = kar(uc, top, 0.92); H.strokeLine(ctx, [k0[0] + dy * 7, k0[1] - dx * 7], [k1[0] + dy * 7, k1[1] - dx * 7], 4, '#D3A93E');
  }
  ctx.restore();
}
// Elin dış kenarında lacivert leke (önden, küçük el): u 0..1 lekenin yoğunluğu
function elLekesi(K, el, r, u) {
  if (u <= 0.01) return;
  const { ctx } = K; ctx.save();
  ctx.beginPath(); ctx.arc(el[0], el[1], r * 0.98, 0, TAU); ctx.clip();
  ctx.globalAlpha = 0.85 * u;
  K.ell(el[0] + r * 0.55, el[1] + r * 0.3, r * 0.75, r * 1.0, LAC, 0, -0.5);
  ctx.globalAlpha = 0.6 * u; K.ell(el[0] + r * 0.1, el[1] + r * 0.75, r * 0.7, r * 0.4, LAC, 0, -0.2);
  ctx.restore();
}
// Hokka (1920): pirinç, kapaksız; içinde siyah mürekkep
function hokka(K, [x, y], k = 1) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.moveTo(-34, 0); ctx.quadraticCurveTo(-44, -30, -22, -46); ctx.lineTo(22, -46); ctx.quadraticCurveTo(44, -30, 34, 0); ctx.closePath();
  K.fs('#C99A3E', LW * 0.6);
  K.ell(0, -46, 24, 7, '#8C6A2A', LW * 0.45); K.ell(0, -46, 15, 4, '#16130F', 0);
  K.line(-30, -16, 30, -16, 3, '#A87E2E');
  ctx.restore();
}
// Mürekkep şişesi (bugün): kare cam şişe, lacivert, siyah kapak; etiketsiz
function murekkepSise(K, [x, y], k = 1) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  K.rect(-30, -60, 60, 60, '#2B3A7A', LW * 0.6, 8);
  K.rect(-22, -52, 10, 40, 'rgba(255,255,255,0.25)', 0, 4);
  K.rect(-17, -84, 34, 26, '#1F2421', LW * 0.5, 4);
  ctx.restore();
}
function cayBardak(K, [x, y], t, k = 1, o = 0) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  K.ell(0, 0, 26, 7, '#F4F1EA', LW * 0.4);
  ctx.beginPath(); ctx.moveTo(-14, -52); ctx.quadraticCurveTo(-5, -30, -12, -4); ctx.lineTo(12, -4); ctx.quadraticCurveTo(5, -30, 14, -52); ctx.closePath();
  K.fs('rgba(240,246,244,0.9)', LW * 0.45);
  ctx.beginPath(); ctx.moveTo(-11, -42); ctx.quadraticCurveTo(-4, -30, -10, -6); ctx.lineTo(10, -6); ctx.quadraticCurveTo(4, -30, 11, -42); ctx.closePath();
  ctx.fillStyle = '#B5482A'; ctx.fill(); ctx.restore();
  H.buhar(K, x, y - 58 * k, t + o, { k: 0.6 * k, n: 2, periyot: 2.2, renk: '#FFFFFF' });
}
// Kapalı defter (bugün): koyu yeşil bez kapak, yazısız, kenarı görünür (yüzü kapalı)
function defter(K, [x, y]) { K.rect(x - 95, y - 22, 190, 22, '#3F6B52', LW * 0.6, 4); K.line(x - 88, y - 6, x + 88, y - 6, 3, '#F4EFE3'); }

// Büyük el (ekleme planı): sol el, serçe parmak yanı kameraya dönük, kalemi tutar; havada (altında kâğıt yok).
// o = { kalem: 'kamis' | 'dolma', leke: 0..1, kol: kol rengi, manset: manşet rengi, ten, golge }
function buyukEl(K, [x, y], rot, k, o) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.lineJoin = 'round';
  // kol (sağ alttan gelir)
  ctx.beginPath(); ctx.moveTo(40, 40); ctx.lineTo(150, -10); ctx.lineTo(420, 420); ctx.lineTo(220, 520); ctx.closePath(); K.fs(o.kol, LW * 1.2);
  ctx.beginPath(); ctx.moveTo(50, 36); ctx.lineTo(140, -6); ctx.lineTo(176, 46); ctx.lineTo(82, 94); ctx.closePath(); K.fs(o.manset, LW * 1.0);
  // kalem: el içinden; uç sol aşağıda, sap sağ yukarıda
  const uc = [-190, 175], top = [150, -330];
  if (o.kalem === 'kamis') {
    H.strokeLine(ctx, uc, top, 46, INK); H.strokeLine(ctx, uc, top, 34, '#C7A266');
    for (const u of [0.62, 0.86]) { const q = kar(uc, top, u); H.strokeLine(ctx, [q[0] - 14, q[1] - 9], [q[0] + 14, q[1] + 9], 6, '#8E6A3A'); }
    ctx.beginPath(); ctx.moveTo(uc[0] + 14, uc[1] - 6); ctx.lineTo(uc[0] - 22, uc[1] + 30); ctx.lineTo(uc[0] - 6, uc[1] - 18); ctx.closePath(); K.fs('#2A2420', 3);
  } else {
    H.strokeLine(ctx, uc, top, 52, INK); H.strokeLine(ctx, uc, top, 40, '#22283A');
    const r = kar(uc, top, 0.7); H.strokeLine(ctx, [r[0] - 16, r[1] - 11], [r[0] + 16, r[1] + 11], 9, '#D3A93E');
    ctx.beginPath(); ctx.moveTo(uc[0] + 16, uc[1] - 4); ctx.lineTo(uc[0] - 24, uc[1] + 30); ctx.lineTo(uc[0] - 2, uc[1] - 22); ctx.closePath(); K.fs('#D3A93E', 3);
  }
  // avuç / yumruk (serçe yanı): yuvarlak kütle
  ctx.beginPath(); ctx.moveTo(-120, -40); ctx.bezierCurveTo(-130, -120, 40, -150, 110, -70); ctx.bezierCurveTo(170, 0, 150, 90, 80, 110);
  ctx.bezierCurveTo(10, 130, -100, 120, -130, 60); ctx.bezierCurveTo(-145, 20, -135, -10, -120, -40); ctx.closePath();
  K.fs(o.ten, LW * 1.1);
  // kıvrık parmaklar (sol yanda üst üste üç boğum; serçe en altta)
  for (const [py, w] of [[-62, 64], [-8, 66], [44, 58]]) { ctx.beginPath(); ctx.ellipse(-104, py, w * 0.62, 30, 0.12, 0, TAU); K.fs(o.ten, LW * 0.9); }
  // başparmak kalemin üstünde
  ctx.beginPath(); ctx.ellipse(-40, -118, 70, 30, -0.55, 0, TAU); K.fs(o.ten, LW * 0.9);
  ctx.beginPath(); ctx.moveTo(-96, -108); ctx.quadraticCurveTo(-80, -92, -60, -100); ctx.lineWidth = 3; ctx.strokeStyle = o.golge; ctx.stroke();
  // avuç kenarı çizgisi (serçe yanından bileğe)
  ctx.beginPath(); ctx.moveTo(-70, 92); ctx.quadraticCurveTo(10, 120, 84, 96); ctx.lineWidth = 4; ctx.strokeStyle = o.golge; ctx.stroke();
  // lacivert leke: serçe parmağın dışından bileğe kadar el kenarı (yazı izi yok; düz leke)
  if (o.leke > 0.01) {
    ctx.save();
    ctx.beginPath(); ctx.moveTo(-120, -40); ctx.bezierCurveTo(-130, -120, 40, -150, 110, -70); ctx.bezierCurveTo(170, 0, 150, 90, 80, 110);
    ctx.bezierCurveTo(10, 130, -100, 120, -130, 60); ctx.bezierCurveTo(-145, 20, -135, -10, -120, -40); ctx.closePath(); ctx.clip();
    ctx.globalAlpha = 0.88 * o.leke; ctx.beginPath(); ctx.ellipse(10, 112, 150, 44, 0.04, 0, TAU); ctx.fillStyle = LAC; ctx.fill();
    ctx.globalAlpha = 0.5 * o.leke; ctx.beginPath(); ctx.ellipse(70, 70, 70, 30, -0.5, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.save(); ctx.globalAlpha = 0.9 * o.leke;
    ctx.beginPath(); ctx.ellipse(-104, 44, 36, 30, 0.12, Math.PI * 0.15, Math.PI * 0.95); ctx.lineWidth = 16; ctx.strokeStyle = LAC; ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

// ═══════════════════════════ Mekân 1: çalışma odası, bugün ═══════════════════════════
const ODA = 'b122_oda';
const MASA = { x0: 500, x1: 1060, ust: 1290 };
function kitaplik(K) {   // sırtları düz renk, yazısız
  K.rect(-260, 560, 470, 760, '#7A5638', LW * 0.8, 6);
  const renk = ['#B5482A', '#3F6B52', '#D19A2E', '#4A5D70', '#8E2A2E', '#6F9A57', '#C98A4A'];
  for (let r = 0; r < 4; r++) {
    const y = 600 + r * 180; K.rect(-240, y + 150, 430, 16, '#5E4128', 0, 2);
    let x = -230; for (let i = 0; x < 170; i++) { const w = 26 + ((i * 7 + r * 3) % 4) * 6, h = 110 + ((i * 5 + r) % 3) * 14; K.rect(x, y + 150 - h, w, h, renk[(i + r * 2) % renk.length], LW * 0.35, 3); x += w + 4; }
  }
}
function sarkacliSaat(K, t) {   // duvarda sarkaçlı saat (döngü)
  const x = 930, y = 620;
  K.rect(x - 70, y - 90, 140, 330, '#6E4A2E', LW * 0.8, 14);
  K.circ(x, y - 10, 52, '#F4EFE3', LW * 0.6);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; K.line(x + Math.sin(a) * 40, y - 10 - Math.cos(a) * 40, x + Math.sin(a) * 46, y - 10 - Math.cos(a) * 46, 3, INK); }
  K.line(x, y - 10, x + 20, y - 26, 5, INK); K.line(x, y - 10, x - 4, y - 44, 4, INK);
  K.rect(x - 46, y + 60, 92, 160, '#4E3420', LW * 0.5, 8);
  const a = 0.32 * Math.sin(TAU * t / 1.6), L = 120;
  K.line(x, y + 70, x + Math.sin(a) * L, y + 70 + Math.cos(a) * L, 4, '#C99A3E');
  K.circ(x + Math.sin(a) * L, y + 70 + Math.cos(a) * L, 16, '#D3A93E', LW * 0.45);
}
function pencereOda(K, t) {
  const x = 330, y = 600, w = 300, h = 360;
  K.rect(x - 16, y - 16, w + 32, h + 32, '#F4EFE3', LW * 0.8, 4);
  K.rect(x, y, w, h, '#BFD6D8', LW * 0.5, 2);
  for (let i = 0; i < 3; i++) { const bx = x + 60 + i * 90, a = 0.06 * Math.sin(TAU * t / 3.1 + i); H.yaprak(K, bx, y + h, 150 + i * 20, -Math.PI / 2 + a + (i - 1) * 0.25, '#7E9A5A', 1); }
  K.line(x + w / 2, y, x + w / 2, y + h, 8, '#F4EFE3'); K.line(x, y + h * 0.45, x + w, y + h * 0.45, 8, '#F4EFE3');
}
function sandalyeSirt(K, x) {   // Hikmet'in sandalyesinin arkalığı (başın arkasında, omuz hizasının altında)
  K.rect(x - 150, 1080 + DY, 300, 260, '#6E4A2E', LW * 0.8, 24); K.rect(x - 120, 1110 + DY, 240, 200, '#8E2A2E', LW * 0.5, 16);
}
const SISE = [MASA.x1 - 160, MASA.ust - 18];
function masa(K, t) {
  const { x0, x1, ust } = MASA;
  K.rect(x0, ust, x1 - x0, 1500 - ust, '#8C6644', LW * 0.8, 4);
  K.rect(x0 + 30, ust + 40, x1 - x0 - 60, 80, '#7A5638', LW * 0.5, 4); K.circ((x0 + x1) / 2, ust + 80, 8, '#D3A93E', 2);
  K.rect(x0 - 16, ust - 18, x1 - x0 + 32, 26, '#A87A50', LW * 0.7, 6);
  defter(K, [x0 + 80, ust - 18]);
  murekkepSise(K, SISE, 0.9);
  cayBardak(K, [x1 - 50, ust - 18], t, 1.1);
}
M.mekanEkle(ODA, {
  gen: [-300, 1300], dongu: ['sarkaçlı saat', 'çay buharı', 'penceredeki yapraklar'],
  arka(K, t) {
    M.oda(K, { x0: -400, x1: 1500, isik: M.ISIK.gunduz, duvar: 'duz', zemin: 'ahsap' });
    kitaplik(K); pencereOda(K, t); sarkacliSaat(K, t);
  },
  on(K, t) { masa(K, t); },
});

// ═══════════════════════════ Mekân 2: mektep, 1920 ═══════════════════════════
const MEK = 'b122_mektep';
function soba(K, t) {   // dökme soba + ateş (döngü)
  const x = 960, y = 1500;
  K.rect(x - 90, y - 330, 180, 300, '#2F2D2B', LW * 0.8, 14);
  K.line(x, y - 330, x, 400, 34, INK); K.line(x, y - 330, x, 400, 24, '#3B3836');
  const { ctx } = K; ctx.save(); ctx.beginPath(); ctx.rect(x - 50, y - 230, 100, 90); ctx.clip();
  K.rect(x - 50, y - 230, 100, 90, '#3A1E14', 0, 0);
  for (let i = 0; i < 3; i++) H.alev(K, x - 30 + i * 30, y - 145, 0.6, t, { i });
  ctx.restore(); K.rect(x - 50, y - 230, 100, 90, null, LW * 0.6, 6);
  for (const dx of [-70, 70]) K.line(x + dx, y - 30, x + dx, y, 10, INK);
}
function mektepPencere(K, t) {   // kemerli küçük pencere, ahşap parmaklık, dışarıda dal (döngü)
  const x = 40, y = 560, w = 230, h = 330, { ctx } = K;
  ctx.save(); ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x, y + 90); ctx.quadraticCurveTo(x + w / 2, y - 40, x + w, y + 90); ctx.lineTo(x + w, y + h); ctx.closePath();
  ctx.fillStyle = '#CFE0DC'; ctx.fill(); ctx.lineWidth = LW * 0.8; ctx.strokeStyle = INK; ctx.stroke(); ctx.clip();
  for (let i = 0; i < 4; i++) H.yaprak(K, x + 20 + i * 60, y + 60 + (i % 2) * 40, 110, 0.3 + 0.1 * Math.sin(TAU * t / 2.8 + i), '#7E9A5A', 1);
  ctx.restore();
  for (let i = 1; i < 4; i++) K.line(x + i * w / 4, y + 40, x + i * w / 4, y + h, 7, '#6E4A2E');
  K.line(x, y + h / 2, x + w, y + h / 2, 7, '#6E4A2E');
  K.rect(x - 20, y + h, w + 40, 20, '#8C6644', LW * 0.6, 3);
}
M.mekanEkle(MEK, {
  gen: [-300, 1300], dongu: ['soba ateşi', 'penceredeki dal'],
  arka(K, t) {
    K.rect(-400, 0, 1900, 1500, '#EDE3CF', 0, 0);
    K.rect(-400, 1060, 1900, 440, '#9C7A55', LW * 0.6, 0);
    K.line(-400, 1060, 1500, 1060, 10, '#7A5638');
    K.rect(-400, 470, 1900, 36, '#7A5638', LW * 0.6, 0);   // kiriş
    mektepPencere(K, t);
    // askıda heybe ve palto (yazısız)
    K.line(700, 640, 840, 640, 10, '#6E4A2E');
    K.poly([[720, 650], [770, 650], [790, 860], [700, 860]], '#4F5B44', LW * 0.6);
    K.poly([[790, 650], [810, 650], [840, 790], [770, 790]], '#B5482A', LW * 0.5);
    soba(K, t);
  },
});

// ═══════════════════════════ Mekân 3: sınıf, 1970'ler ═══════════════════════════
const SIN = 'b122_sinif';
function karatahta(K) { K.rect(-330, 560, 560, 380, '#2F4A3A', LW * 0.9, 6); K.rect(-330, 940, 560, 20, '#8C6644', LW * 0.6, 3); K.rect(-120, 924, 70, 18, '#C9C3B6', 2, 3); }
function sinifPencere(K, t) {   // pencere, ağaç dalı ve pervazda gagalayan güvercin (döngü)
  const x = 730, y = 560, w = 330, h = 380;
  K.rect(x - 14, y - 14, w + 28, h + 28, '#E9E4D8', LW * 0.8, 4);
  K.rect(x, y, w, h, '#BFD6D8', LW * 0.5, 2);
  for (let i = 0; i < 4; i++) H.yaprak(K, x + 40 + i * 80, y + 40 + (i % 2) * 50, 120, 0.9 + 0.08 * Math.sin(TAU * t / 3 + i), '#6F9A57', 1);
  K.line(x + w / 2, y, x + w / 2, y + h, 9, '#E9E4D8');
  K.rect(x - 26, y + h + 10, w + 52, 22, '#E9E4D8', LW * 0.6, 3);
  const P = 2.4, f = ((t % P) + P) % P, gag = Math.sin(Math.PI * seg(f, 0.7, 0.3)) + Math.sin(Math.PI * seg(f, 1.6, 0.3));
  const gx = x + w - 70, gy = y + h + 8, { ctx } = K;
  ctx.save(); ctx.translate(gx, gy);
  K.ell(0, -26, 36, 24, '#8E9AA0', LW * 0.5); K.poly([[-30, -34], [-56, -22], [-30, -16]], '#6E7A80', LW * 0.4);
  ctx.save(); ctx.translate(28, -42 + 14 * gag); ctx.rotate(0.7 * gag);
  K.circ(0, 0, 13, '#7E8A90', LW * 0.45); K.poly([[11, -2], [22, 2], [11, 5]], '#D9A27A', 2); K.circ(4, -3, 2.5, INK, 0);
  ctx.restore(); ctx.restore();
}
M.mekanEkle(SIN, {
  gen: [-300, 1300], dongu: ['güvercin', 'pencerede dallar'],
  arka(K, t) {
    K.rect(-400, 0, 1900, 1500, '#D7E2CF', 0, 0);
    K.rect(-400, 1000, 1900, 500, '#8FA88C', LW * 0.6, 0);
    karatahta(K); sinifPencere(K, t);
  },
});

// ——— Sıra (geçmiş): önden; kâğıt üstte, ön tahtanın arkasında görünmez ———
function sira(K, x0, x1, ust, renk, kenar) {
  K.rect(x0, ust + 20, x1 - x0, 1500 - ust - 20, renk, LW * 0.8, 4);
  for (let x = x0 + 90; x < x1 - 40; x += 120) K.line(x, ust + 40, x, 1480, 3, H.mixHex(renk, '#000000', 0.18));
  K.rect(x0 - 18, ust, x1 - x0 + 36, 30, kenar, LW * 0.8, 6);
}

// ═══════════════════════════ Kadraj ═══════════════════════════
function basUst(key, x) {
  const p = H.kisi(key, { x, y: key === 'hikmet' ? 1500 + DY : 1500, s: SC[key], ...POZ.dur }), h = H.eklem(key, p, 'head');
  return h[1] - 0.68 * p.s;
}
function kadraj(ks, z, cx, ka = 620) { const top = Math.min(...ks.map(([k, x]) => basUst(k, x))); return [z, cx, Math.round(top + (960 - ka) / z)]; }
const X = { ada: 320, dede: 680, cocuk: 540 };
// Çocuğun sırası: pelvisin biraz üstünde (oturur gibi; ön tahta belden aşağısını örter)
const siraUst = key => { const p = H.kisi(key, { x: X.cocuk, y: 1500, s: SC[key], ...POZ.dur }); return Math.round(H.eklem(key, p, 'pelvis')[1] - 0.34 * p.s); };

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, sayac: cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05, cevap: T('d3>') + 0.15,
    h1: T('h1'), solakti: T('h1:4'), eli1: T('h1:6'), h1s: T('h1>'),
    h2: T('h2'), on2: T('h2'), kamis: T('h2:2'), ve2: T('h2:4'), yazardi: T('h2:6'), h2s: T('h2>'),   // 19 Ara: yıl sözden çıktı ("Çocukken okulda kamış kalem ve mürekkeple yazardı.")
    h3: T('h3'), dolma: T('h3:2'), hergun: T('h3:5'), kenari: T('h3:8'), lacivert: T('h3:9'), h3s: T('h3>'),
    h4: T('h4'), kalemi: T('h4:2'), bicimde: T('h4:4'), murek: T('h4:6'), kururdu: T('h4:10'), h4s: T('h4>'),
    a1: T('a1'), a1eli: T('a1:3'), a1neden: T('a1:6'), a1s: T('a1>'),
  };
  tm.gecmisKes = tm.h2 - 0.3; tm.ins20 = tm.h2s - 0.3; tm.sinifKes = tm.h3 - 0.3; tm.ins70 = tm.lacivert - 0.15;
  tm.bugunKes = tm.h4 - 0.25; tm.adaKes = tm.a1 - 0.25; tm.insKes = tm.buldum - 0.05;   // (10 Ara) sayaçta mektebe dönüş kaldırıldı: ipucu göze sokulmasın; sayaç dede + Ada planında biter
  const K0 = {
    bugun: kadraj([[ADA, X.ada], ['hikmet', X.dede]], 1.28, 540, 600),
    mektep: kadraj([[DC, X.cocuk]], 1.3, 540, 690),
    sinif: kadraj([[HC, X.cocuk]], 1.3, 540, 690),
    bugun2: kadraj([[ADA, X.ada], ['hikmet', X.dede]], 1.22, 596, 600),   // (10 Ara, görüntü düzeltmesi) şişeye uzanan el ve şişe kadrajda kalsın
    ada: kadraj([[ADA, X.ada], ['hikmet', X.dede]], 1.4, 545, 640),
    mson: kadraj([[DC, X.cocuk]], 1.36, 540, 740),
    buldum: kadraj([[ADA, X.ada], ['hikmet', X.dede]], 1.48, 545, 660),   // 6 Ara: Buldum'u dede söyler, ikisi kadrajda
  };
  tm.K0 = K0;
  const it = (k, f = 1.025, dx = 0, dy = 0) => [k[0] * f, k[1] + dx, k[2] + dy];
  const film = H.sahneler([
    { id: 'bugun', t0: 0, dunya: 'oda', kay: [-30, 0], cam: [[0, ...K0.bugun], [tm.gecmisKes - 0.1, ...it(K0.bugun, 1.03, -10)]] },
    { id: 'mektep', t0: tm.gecmisKes, dunya: 'mektep', gecmis: true, kay: [-30, 0], cam: [[0, ...it(K0.mektep, 1, 30)], [tm.ins20 - 0.1, ...it(K0.mektep, 1.05, 0)]] },
    { id: 'ins20', t0: tm.ins20, dunya: 'ins', gecmis: true, kisa: true, cam: [[0, 1, 540, 960], [tm.sinifKes - 0.05, 1.04, 540, 960]] },
    { id: 'sinif', t0: tm.sinifKes, dunya: 'sinif', gecmis: true, kay: [-30, 0], cam: [[0, ...it(K0.sinif, 1, 30)], [tm.ins70 - 0.1, ...it(K0.sinif, 1.05, 0)]] },
    { id: 'ins70', t0: tm.ins70, dunya: 'ins', gecmis: true, kisa: true, cam: [[0, 1, 540, 960], [tm.bugunKes - 0.05, 1.05, 540, 960]] },
    { id: 'bugun2', t0: tm.bugunKes, dunya: 'oda', kay: [30, 0], cam: [[0, ...it(K0.bugun2, 1, -20)], [tm.adaKes - 0.1, ...it(K0.bugun2, 1.04, 0)]] },
    { id: 'ada', t0: tm.adaKes, dunya: 'oda', cam: [[0, ...K0.ada]] },
    { id: 'buldum', t0: tm.buldum - 0.05, dunya: 'oda', kisa: true, cam: [[0, ...K0.buldum]] },
    { id: 'cevap', t0: tm.cevap, dunya: 'oda', cam: [[0, ...K0.bugun2], [tm.end - 0.2, ...it(K0.bugun2, 1.03)]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef|sert kesme sayısı|zoom|kalış/.test(w)) console.error('sahne uyarısı: ' + w);
  // 6 Ara (YAYIN_KURALLARI §4): çocuk seslendirilmez; a1/d3/d4/d6 Hikmet'in sesi ve ağzıyla. Ada'nın ağzı hiç oynamaz.
  const tlS = tl;
  return { tm, film, tlS, tlA: { ...tl, lines: [] }, tlD: tlS };
}

// ═══════════════════════════ draw ═══════════════════════════
const YA0 = 1240;
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.008,
  kamera(cam, t, B) {
    const { tm } = S, id = B.sc.id;
    if (id === 'ada' && t >= tm.sayac) itme(cam, clamp01((t - tm.sayac) / (tm.insKes - tm.sayac)), 0.07, -6, 0, 540, 700);
    if (id === 'ada' && t < tm.sayac) itme(cam, clamp01((t - tm.adaKes) / (tm.sayac - tm.adaKes)), 0.015, 0, 0, 540, 700);
    if (id === 'mson') itme(cam, clamp01((t - tm.insKes) / (tm.buldum - tm.insKes)), 0.08, 0, 0, 540, 760);
  },
  dunya(K, t, B) {
    const d = B.sc.dunya;
    if (d === 'mektep') gecmisSahne(K, t, S, B, DC);
    else if (d === 'sinif') gecmisSahne(K, t, S, B, HC);
    else if (d === 'ins') insSahne(K, t, S, B);
    else odaSahne(K, t, S, B);
  },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (YA0 - 185 - 960) / B.cam.zoom]; }
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    H.saatRozet(K, t, tm.gecmisKes, { x: 380, y: 700, r: 64, saat: 15.5, tur: 6.5, yon: -1 });
    if (id === 'mektep') H.zamanHapi(K, t, tm.gecmisKes + 0.2, tm.gecmisKes + 1.8, 'DEDEMİN ÇOCUKLUĞU', { x: 400, y: 610, size: 40, saat: 9.5 });
    if (id === 'sinif') H.zamanHapi(K, t, tm.sinifKes + 0.2, tm.sinifKes + 1.8, 'BENİM ÇOCUKLUĞUM', { x: 400, y: 610, size: 40, saat: 9.5 });
    sayac(K, t, tm.cd, { dur: ep.cdSure || 10 });
    const anlat = !!B.sc.gecmis;
    if (t < tm.end && !(t >= tm.sayac + 0.05 && t < tm.buldum - 0.05)) H.altyazi(K, S.tlS, t, B.cam, anlat ? {} : kb, { y: anlat ? YA0 : 1262, split: { h3: 5, h4: 6, a1: 4 }, kuyruksuz: anlat });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});
function itme(cam, u, z, dx = 0, o = 0, ax = 540, ay = 540) {
  const z0 = cam.zoom, z1 = z0 * (1 + z * (u - o)), wx = cam.cx + (ax - 540) / z0, wy = cam.cy + (ay - 960) / z0;
  cam.zoom = z1; cam.cx = wx - (ax - 540) / z1 + dx * (u - o); cam.cy = wy - (ay - 960) / z1;
}

// "SEN DE DÜŞÜN!" sayacı (117/119 ile aynı yerleşim: kartın altında)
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
const karPoz = (p, q, u) => { for (const k of ['armL', 'armR']) if (q[k]) p[k] = { sh: lerp(p[k].sh, q[k].sh, u), el: lerp(p[k].el, q[k].el, u) }; return p; };

// ═══════════════════════════ Bugün: çalışma odası ═══════════════════════════
function odaSahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tlD = S.tlD;
  M.mekanCiz(K, ODA, 'arka', t);
  const sayacta = id === 'ada' && t >= tm.sayac;
  const ap = onden(ADA, X.ada, { expr: IF.merak });
  const aO = { heads };
  const dp = onden('hikmet', X.dede, { expr: IF.sevgi, y: 1500 + DY });
  const dO = { heads };
  const r = H.CARDS.hikmet.arm.hand * SC.hikmet;
  // sol el (ekranda 'R'): kalem; sağ el (ekranda 'L') masada
  let el = [X.dede + 118, 1150 + DY], ka = 0.5, leke = 1;
  dO.L = [[MASA.x0 + 60, MASA.ust - 30], 1, 'A'];
  if (id === 'bugun') {
    const u = ease.enter(seg(t, 0.3, 0.45)), g = pIn(t, tm.eli1 - 0.15, tm.h1s + 0.2, 0.3, 0.35);
    el = [X.dede + 112 + 30 * u - 40 * g, 1170 + DY - 80 - 80 * u + 20 * g]; ka = 0.62 - 0.25 * u;
    dp.head.look = t < tm.solakti - 0.1 ? bak('hikmet', dp, el) : bak('hikmet', dp, BAS(ADA, ap));
    dp.expr = t < tm.solakti ? IF.sevgi : IF.tebessum;
    ap.head.look = t < tm.solakti ? bak(ADA, ap, el) : t < tm.eli1 ? bak(ADA, ap, BAS('hikmet', dp)) : bak(ADA, ap, el);
    ap.expr = t < tm.eli1 ? IF.merak : IF.hayret;
  } else {
    // h4: "kalemi"de kalemi göğüs önüne kaldırıp çevirir; "mürekkeplerimiz"de sağ eliyle şişeye dokunur; "kururdu"da başını sallar
    const kal = W(t, tm.kalemi - 0.3, 0.35), sise = pIn(t, tm.murek - 0.3, tm.kururdu + 0.3, 0.3, 0.35);
    const cevir = id === 'bugun2' ? 0.2 * Math.sin(Math.PI * seg(t, tm.kalemi, 1.2)) : 0;
    el = [X.dede + 112 - 20 * kal, 1170 + DY - 70 * kal]; ka = 0.55 - 0.2 * kal + cevir;
    const sisePt = [SISE[0], SISE[1] - 82];   // "mürekkeplerimiz"de kalemli eli şişenin kapağına iner, dokunur
    if (sise > 0.01) el = kar(el, [sisePt[0] - 6, sisePt[1] - 16], sise);
    dp.expr = IF.sevgi;
    dp.head.look = t < tm.kalemi - 0.2 ? bak('hikmet', dp, BAS(ADA, ap)) : t < tm.murek - 0.2 ? bak('hikmet', dp, el) : t < tm.kururdu ? bak('hikmet', dp, sisePt) : bak('hikmet', dp, BAS(ADA, ap));
    if (id === 'bugun2') H.onayla(dp, t, tm.kururdu + 0.1, 1, 0.36);
    ap.head.look = t < tm.kalemi ? bak(ADA, ap, BAS('hikmet', dp)) : t < tm.murek ? bak(ADA, ap, el) : t < tm.kururdu + 0.2 ? bak(ADA, ap, sisePt) : bak(ADA, ap, BAS('hikmet', dp));
    ap.expr = IF.merak;
    if (id === 'ada') {   // a1'i dede sorar: "eli"de kalemli elini hafifçe kaldırıp ona bakar, sonra yine Ada'ya döner
      const g = pIn(t, tm.a1eli - 0.15, tm.a1neden, 0.3, 0.35);
      el = [el[0] - 20 * g, el[1] - 60 * g];
      dp.expr = IF.tebessum; dp.head.look = g > 0.5 ? bak('hikmet', dp, el) : bak('hikmet', dp, BAS(ADA, ap));
      ap.expr = t < tm.a1s ? IF.merak : IF.dusun; ap.head.look = g > 0.5 ? bak(ADA, ap, el) : bak(ADA, ap, BAS('hikmet', dp));
    }
    if (sayacta) {   // dede kalemi parmaklarında ağır ağır çevirir; Ada eli çenesinde düşünür, kaleme ve dedeye bakar
      const c0 = tm.sayac; dp.expr = IF.emin;
      ka = 0.35 + 0.22 * Math.sin(TAU * (t - c0) / 3.4) * W(t, c0 + 0.2, 0.4);
      dp.head.look = t < c0 + 3.4 ? bak('hikmet', dp, el) : t < c0 + 4.6 ? bak('hikmet', dp, BAS(ADA, ap)) : bak('hikmet', dp, el);
      const ch = W(t, c0 + 0.3, 0.4);
      ap.expr = IF.dusun; karPoz(ap, { armL: { sh: -18, el: 168 } }, ch);
      ap.head.look = t < c0 + 2.4 ? bak(ADA, ap, el) : t < c0 + 3.6 ? [0.3, -0.3] : bak(ADA, ap, el);
    }
    if (id === 'buldum') {   // dede kalemli elini kaldırır, güler; Ada dinler (ağzı kapalı)
      const kb = Math.sin(Math.PI * seg(t, tm.buldum - 0.03, 0.5));
      el = [el[0], el[1] - 60 * kb]; dp.expr = IF.gulus; dp.head.look = bak('hikmet', dp, BAS(ADA, ap));
    }
    if (id === 'buldum' || id === 'cevap') { ap.expr = IF.gulus; ap.head.look = bak(ADA, ap, BAS('hikmet', dp)); }
  }
  dO.R = [el, 1, 'B'];

  {
    K.ctx.save(); K.ctx.beginPath(); K.ctx.rect(-400, 0, 1900, 1500); K.ctx.clip();
    sandalyeSirt(K, X.dede);
    const dc = oyna(K, t, tlD, 'hikmet', dp, dO);
    K.ctx.restore();
    M.mekanCiz(K, ODA, 'on', t);
    kalem(K, dc.handR, ka, 150, 'dolma'); dc.tut('R'); elLekesi(K, dc.handR, r, leke);
    dc.tut('L');
  }
  oyna(K, t, tlD, ADA, ap, aO); yaka(K, ADA, ap);
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, BAS('hikmet', dp), { son: tm.proof, k: dp.s / 245 });
}

// ═══════════════════════════ Geçmiş: 1920 mektep / 1970'ler sınıf ═══════════════════════════
// Çocuk sıranın arkasında, önden. Yazan el (ekranda 'R', çocuğun sol eli) yerinde hafifçe iner kalkar; yatay kayma yok.
function gecmisSahne(K, t, S, B, key) {
  const { tm } = S, { heads } = B, id = B.sc.id;
  const mek = key === DC, x = X.cocuk, ust = siraUst(key), s = SC[key];
  M.mekanCiz(K, mek ? MEK : SIN, 'arka', t);
  K.rect(-400, 1500, 1900, 900, mek ? '#7A5638' : '#6E7F6A', 0, 0);
  const p = onden(key, x, { expr: IF.odak });
  const r = H.CARDS[key].arm.hand * s;
  const yaz0 = [x + 0.4 * s, ust - 0.08 * s];
  let kalk = 0;
  if (id === 'sinif') kalk = W(t, tm.hergun - 0.2, 0.4);                 // "her gün"de elini kaldırıp kenarına bakar
  const bob = (1 - kalk) * 5 * Math.sin(TAU * t * 2.7) * Math.sin(TAU * t * 0.9 + 0.6);   // yalnız dikey; yatay kayma yok
  const hok = [x + 0.78 * s, ust + 4];   // hokka: elin dışında, yerinde durur (el ona gitmez)
  let el = [yaz0[0], yaz0[1] + bob];
  el = kar(el, [x + 0.98 * s, ust - 0.62 * s], kalk);
  let ka = mek ? 0.42 : 0.5;
  if (kalk > 0) ka = lerp(ka, 0.2, kalk);
  const pO = { heads, R: [el, 1, 'B'], L: [[x - 0.36 * s, ust - 0.05 * s], 1, 'A'], sessiz: true };
  p.head.look = kalk > 0.3 ? bak(key, p, el) : [0.15, 0.42];
  if (id === 'mektep') {   // "Çocukken"de başını kaldırıp karşıya (hocaya) bakar, "kamış"ta yeniden yazısına eğilir
    const kal = pIn(t, tm.on2 - 0.1, tm.kamis - 0.1, 0.3, 0.3);
    p.head.look = kar([0.15, 0.42], [-0.25, -0.12], kal); if (kal > 0.5) p.expr = IF.tebessum;
  }
  if (id === 'mson') p.head.look = [0.12 + 0.05 * Math.sin(TAU * (t - tm.insKes) / 3), 0.4];
  if (id === 'sinif' && t >= tm.lacivert - 0.4) p.expr = IF.mahcup;
  // çizim: çocuk → (1920) hokka → sıra → kalem → tutan el
  const { ctx } = K;
  ctx.save(); ctx.beginPath(); ctx.rect(-400, 0, 1900, ust + 10); ctx.clip();
  const c = oyna(K, t, null, key, p, pO);
  if (mek) fes(K, p); yaka(K, key, p, mek ? 1.05 : 1.35);
  ctx.restore();
  if (mek) sira(K, x - 0.95 * s, x + 0.95 * s, ust, '#8C6644', '#A87A50');
  else sira(K, x - 0.95 * s, x + 0.95 * s, ust, '#7A5638', '#4F7A5A');
  if (mek) hokka(K, hok, 0.95);
  kalem(K, c.handR, ka, mek ? 170 : 150, mek ? 'kamis' : 'dolma');
  c.tut('R'); c.tut('L');
  if (!mek) elLekesi(K, c.handR, r, clamp01(kalk * 1.3));
}

// ═══════════════════════════ Ekleme: büyük el (1920 temiz / 1970'ler lacivert) ═══════════════════════════
function insSahne(K, t, S, B) {
  const { tm } = S, id = B.sc.id, yirmi = id === 'ins20', t0 = yirmi ? tm.ins20 : tm.ins70;
  K.rect(-200, -200, 1480, 2400, yirmi ? '#EDE3CF' : '#D7E2CF', 0, 0);
  K.rect(-200, 1280, 1480, 1000, yirmi ? '#9C7A55' : '#8FA88C', LW * 0.6, 0);
  // el havada, ağır ağır döner (kenar kameraya döner): 0,5 sn'de oturur
  const u = ease.enter(seg(t, t0, 0.55)), sal = 0.03 * Math.sin(TAU * (t - t0) / 2.2);
  buyukEl(K, [520 + 30 * (1 - u), 980 + 60 * (1 - u)], -0.12 + 0.16 * (1 - u) + sal, 1.25, {
    kalem: yirmi ? 'kamis' : 'dolma', leke: yirmi ? 0 : 1,
    kol: yirmi ? '#5B4636' : '#2A2C31', manset: yirmi ? '#F7F3EA' : '#2A2C31',
    ten: yirmi ? '#E2AC84' : H.CARDS.hikmet.skin, golge: yirmi ? '#C8936C' : H.CARDS.hikmet.skinShade,
  });
}
