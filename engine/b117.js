// Bölüm 117 · OKUL ÇIKIŞI EBESİ (v4 "hikâye" dili, hikâye bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_117_v5.md).
// Logline: Hikmet dede torunları Ada ve Efe'yle bahçede "Heykel" oynar: duvara döner, "Bir, iki, üç!" der, döner; kımıldarken
// yakalanan başa döner. Okul çıkışı dede hep kazanır, hafta sonu sabah hep torunlar. Bahçe, duvar, dedenin döndüğü yer aynı;
// ne gözlüğü değişti ne kulağı. Dede okul çıkışı neden hep kazanıyor?
// GÖSTERME: hiçbir karede karakter gölgesi yok (ne duvarda ne yerde; ayak altı temas lekesi cast.js'in yönsüz elipsi, her
// sahnede aynı); güneş çizilmez (gök tek renk, iki zamanda da aynı ışık). Sabah / okul çıkışı farkı yalnız kıyafet ve eşyayla:
// pijama ve terlik + kahvaltı masası / okul forması + kapının dibinde iki okul çantası. Dedenin yüzündeki duvar yüzeyi hiç
// görünmez: duvar yandan, dede ona yandan bakar. Oyunculuk: okul çıkışı "üç" tam kımıldayan çocuğun üstüne düşer, dede hızla
// döner ve aramadan gösterir; sabah yavaş döner, arar, bulamaz.
// Yan karakterler (Ada, Efe) cast.js'e dokunulmadan bu dosyada türetilir. Her kare t'nin saf fonksiyonudur; Math.random yok;
// anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Torunlar (kadroya eklenmez) ═══════════════════════════
// Karakter kartı (dondurulmuş):
//  Ada · 9 yaşında. Baş = 1 U, boy ≈ 2,45 U. Siyah saç, tepede topuz (hardal tokalı). Ten #E8B68E. İri gözler.
//  Efe · 7 yaşında. Baş = 1 U, boy ≈ 2,3 U. Kestane diken diken saç. Ten #DDA57C. İri gözler.
//  Okul: arduvaz forma #4A5D70 + beyaz gömlek kolu #EEF0EC + beyaz yuvarlak yaka; Ada etekli.
//  Sabah: pijama (Ada şeftali #F2B8A2, Efe nane #A9D3C4), kocaman terlik (Ada hardal, Efe mercan).
//  Çizgi kalınlığı kadronunki (0,05). Kimlik (oran, yüz, saç, ten) iki kıyafette aynıdır; yalnız giysi renkleri değişir.
const ADA = 'b117_ada', ADA_PJ = 'b117_ada_pj', EFE = 'b117_efe', EFE_PJ = 'b117_efe_pj';
const FORMA = { color: '#4A5D70', shade: '#3B4B5C' }, GOMLEK = { color: '#EEF0EC', shade: '#D5D8D2' };
if (!H.CARDS[ADA]) {
  const d = H.CARDS.defne;
  const ada = (key, giy, ayak, features) => ({
    ...d, key, name: 'Ada', role: 'torun (yan karakter)', seed: 1171,
    head: { w: 0.92, h: 1.0, ear: 0.11 }, neck: 0.03,
    torso: { ...d.torso, len: 0.64, shoulder: 0.52, hip: 0.54, depth: 0.36, belly: 0.02, ...giy.govde },
    arm: { ...d.arm, upper: 0.31, lower: 0.29, w: 0.13, hand: 0.11, ...giy.kol },
    leg: { ...d.leg, upper: 0.32, lower: 0.3, w: 0.15, ...giy.bacak },
    shoe: { ...d.shoe, ...ayak },
    skin: '#E8B68E', skinShade: '#CF9C74', hair: '#241B18',
    eyes: { gap: 0.36, w: 0.24, h: 0.3, y: 0.08 },
    features,
  });
  const efe = (key, giy, ayak) => ({
    ...d, key, name: 'Efe', role: 'torun (yan karakter)', seed: 1173,
    head: { w: 0.96, h: 1.0, ear: 0.13 }, neck: 0.03,
    torso: { ...d.torso, len: 0.6, shoulder: 0.5, hip: 0.5, depth: 0.36, belly: 0.04, ...giy.govde },
    arm: { ...d.arm, upper: 0.28, lower: 0.26, w: 0.14, hand: 0.11, ...giy.kol },
    leg: { ...d.leg, upper: 0.29, lower: 0.27, w: 0.16, ...giy.bacak },
    shoe: { ...d.shoe, ...ayak },
    skin: '#DDA57C', skinShade: '#C48C64', hair: '#6A4028',
    eyes: { gap: 0.36, w: 0.25, h: 0.31, y: 0.08 },
    features: ['hairSpiky'],
  });
  const okul = { govde: FORMA, kol: GOMLEK, bacak: FORMA };
  const pj = (c, s) => ({ govde: { color: c, shade: s }, kol: { color: c, shade: s }, bacak: { color: c, shade: s } });
  H.CARDS[ADA] = ada(ADA, okul, { color: '#2A1E17', len: 0.24, h: 0.1 }, ['skirt', 'bun']);
  H.CARDS[ADA_PJ] = ada(ADA_PJ, pj('#F2B8A2', '#D99A84'), { color: '#E7C46A', len: 0.31, h: 0.14 }, ['bun']);
  H.CARDS[EFE] = efe(EFE, okul, { color: '#2A1E17', len: 0.25, h: 0.1 });
  H.CARDS[EFE_PJ] = efe(EFE_PJ, pj('#A9D3C4', '#8CB8A8'), { color: '#D9603F', len: 0.32, h: 0.14 });
}
const SC = { hikmet: 250, [ADA]: 186, [ADA_PJ]: 186, [EFE]: 168, [EFE_PJ]: 168 };
const okulMu = k => k === ADA || k === EFE;
// Okul formasının beyaz yuvarlak yakası (önden ve yandan)
function yaka(K, key, p) {
  const n = H.eklem(key, p, 'neck'), s = p.s;
  if (p.view === 'side') { K.ell(n[0] + 0.06 * s * (p.facing || 1), n[1] + 0.09 * s, 0.11 * s, 0.06 * s, '#F7F3EA', LW * 0.55, 0.2 * (p.facing || 1)); return; }
  for (const sx of [-1, 1]) K.ell(n[0] + sx * 0.08 * s, n[1] + 0.09 * s, 0.095 * s, 0.058 * s, '#F7F3EA', LW * 0.55, sx * 0.25);
}
// Pijama: göğüste iki düğme ve cep (önden); yandan yalnız manşet çizgisi
function pijama(K, key, p) {
  const n = H.eklem(key, p, 'neck'), pe = H.eklem(key, p, 'pelvis'), s = p.s, ink = 'rgba(31,36,33,0.55)';
  if (p.view === 'side') return;
  for (let i = 0; i < 3; i++) K.circ(n[0], lerp(n[1], pe[1], 0.25 + i * 0.22), 0.025 * s, '#FBF6EA', 2);
  K.line(n[0] - 0.07 * s, n[1] + 0.05 * s, n[0], n[1] + 0.13 * s, 2.5, ink); K.line(n[0] + 0.07 * s, n[1] + 0.05 * s, n[0], n[1] + 0.13 * s, 2.5, ink);
}

const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  emin: { brow: -0.02, browTilt: 0.16, eye: 0.88, pupil: 1, curve: 0.38, open: 0, w: 0.95 },   // kendinden emin, sinsi gülümseme
  sakin: { brow: 0.03, browTilt: -0.04, eye: 1.0, pupil: 1, curve: 0.2, open: 0, w: 0.9 },
  sasir: { brow: 0.11, browTilt: -0.07, eye: 1.2, pupil: 0.8, curve: -0.02, open: 0, w: 0.7 },   // şaşkın (ağız kapalı)
  saskin2: { brow: 0.09, browTilt: -0.2, eye: 1.08, pupil: 0.85, curve: -0.08, open: 0, w: 0.8 },   // arıyor, bulamıyor
  eyvah: { brow: 0.1, browTilt: -0.3, eye: 1.2, pupil: 0.8, curve: -0.22, open: 0, w: 0.75 },
  surat: { brow: 0.0, browTilt: 0.3, eye: 0.95, pupil: 1, curve: -0.3, open: 0, w: 0.8 },   // somurtma
  itiraz: { brow: 0.04, browTilt: 0.24, eye: 1.0, pupil: 1, curve: -0.1, open: 0, w: 0.85 },
  sinsi: { brow: 0.02, browTilt: 0.1, eye: 0.9, pupil: 1, curve: 0.26, open: 0, w: 0.9 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
  pes: { brow: 0.06, browTilt: -0.18, eye: 0.85, pupil: 1, curve: 0.3, open: 0, w: 1.0 },   // yenilgiyi gülerek kabul
};

// ═══════════════════════════ Mekân: arka bahçe ═══════════════════════════
const BAHCE = 'b117_bahce';
const GOK = '#CFE3E2';                      // tek renk gök, iki zamanda da aynı (güneş yok)
const ISIK = { ...M.ISIK.gunduz, gok: GOK, sehir: '#9DB0A6' };
const DUV = { x0: 960, x1: 1300, ust: 600 };   // ebenin döndüğü yüksek duvar (sıvalı, taş tabanlı)
const ALCAK = 1185;                         // arka alçak taş duvarın üstü
const MASA = { x0: 210, x1: 450, ust: 1290 };
const KAPI = { x: -40 };                    // bahçe kapısı (sol)
const CIZGI = 250;                          // tebeşirle çizilmiş başlama çizgisi (zemin)
const DEDE = { x: 870 };                    // dedenin duvar önündeki yeri (hep aynı)

function evler(K) {   // alçak duvarın arkasında komşu çatıları (düz renk)
  const R = [[-420, 980, 260, '#D8C7A8', '#B5604A'], [-140, 1010, 300, '#E2D5BC', '#A8503D'], [200, 960, 240, '#CDBFA4', '#B5604A'], [500, 1000, 280, '#E2D5BC', '#9C4A38']];
  for (const [x, y, w, c, r] of R) {
    K.rect(x, y, w, ALCAK - y + 20, c, LW * 0.6, 0);
    K.poly([[x - 26, y + 4], [x + w / 2, y - 92], [x + w + 26, y + 4]], r, LW * 0.6);
    K.rect(x + w * 0.3, y + 50, w * 0.22, 70, '#9DB7B0', LW * 0.45, 4); K.line(x + w * 0.41, y + 50, x + w * 0.41, y + 120, 3);
  }
}
function incir(K, t) {   // alçak duvarın arkasında incir ağacı; yapraklar rüzgârda hışırdar (döngü)
  const x = 620, y = ALCAK;
  K.line(x, y + 10, x - 10, y - 200, 34, INK); K.line(x, y + 10, x - 10, y - 200, 24, '#7A5A3E');
  K.line(x - 8, y - 150, x - 110, y - 260, 18, INK); K.line(x - 8, y - 150, x - 110, y - 260, 11, '#7A5A3E');
  const B = [[-120, -300, 120], [0, -330, 135], [110, -280, 110], [-60, -220, 100], [70, -210, 95]];
  B.forEach(([dx, dy, r], i) => { const o = 4 * Math.sin(TAU * t / 2.8 + i * 1.3); K.ell(x + dx + o, y + dy, r, r * 0.78, i % 2 ? '#6F9A57' : '#7FA862', LW * 0.6); });
  for (let i = 0; i < 9; i++) { const a = i * 0.7 + 0.3 * Math.sin(TAU * t / 2.2 + i); H.yaprak(K, x - 140 + (i % 5) * 70, y - 330 + Math.floor(i / 5) * 110, 46, -Math.PI / 2 + a, '#5E8A48', 1); }
}
function alcakDuvar(K) {   // arka alçak taş duvar
  K.rect(-900, ALCAK, DUV.x0 + 900, 1500 - ALCAK, '#C9B994', LW * 0.7, 0);
  K.rect(-900, ALCAK - 22, DUV.x0 + 900, 30, '#B3A27C', LW * 0.6, 4);
  for (let r = 0; r < 4; r++) for (let x = -900 + (r % 2) * 60; x < DUV.x0 - 40; x += 120) K.rect(x + 6, ALCAK + 18 + r * 76, 108, 64, '#D3C4A0', 2.5, 10);
}
function serce(K, t) {   // alçak duvarın üstünde serçe: iki nokta arasında seker, gagalar (döngü, 3,2 sn)
  const P = 3.2, f = ((t % P) + P) % P, x0 = -260, x1 = -170;
  const u = ease.state(seg(f, 1.0, 0.32)) * (1 - ease.state(seg(f, 2.6, 0.32)));
  const hop = 26 * Math.sin(Math.PI * seg(f, 1.0, 0.32)) + 26 * Math.sin(Math.PI * seg(f, 2.6, 0.32));
  const x = lerp(x0, x1, u), y = ALCAK - 40 - hop, yon = f > 1.0 && f < 2.6 ? 1 : -1, gaga = 0.4 * Math.sin(Math.PI * seg(f, 1.7, 0.3));
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(yon, 1);
  K.ell(0, 0, 26, 18, '#9C7A55', LW * 0.5); K.ell(-6, 4, 16, 10, '#E9DCC0', 0);
  ctx.save(); ctx.translate(18, -14); ctx.rotate(gaga); K.circ(0, 0, 13, '#8A6A48', LW * 0.5); K.poly([[11, -2], [24, 2], [11, 5]], '#D19A2E', 2); K.circ(4, -3, 2.6, INK, 0); ctx.restore();
  K.poly([[-22, -4], [-44, -12], [-40, 4]], '#7A5A3E', LW * 0.4);
  K.line(-4, 16, -6, 40, 3); K.line(6, 16, 6, 40, 3);
  ctx.restore();
}
function yuksekDuvar(K) {   // ebenin duvarı: sıvalı, üstte kiremit şapka, altta taş etek (yüzey düz, iz yok)
  const { x0, x1, ust } = DUV;
  K.rect(x0, ust, x1 - x0, 1500 - ust, '#E9DFC8', LW, 0);
  K.rect(x0 - 18, ust - 30, x1 - x0 + 36, 40, '#B5604A', LW * 0.8, 6);
  for (let x = x0 - 6; x < x1 + 10; x += 46) K.line(x, ust - 26, x, ust + 6, 3, '#8E4636');
  K.rect(x0, 1330, x1 - x0, 170, '#C9B994', LW * 0.7, 0);
  for (let r = 0; r < 2; r++) for (let x = x0 + (r % 2) * 50; x < x1 - 20; x += 100) K.rect(x + 6, 1342 + r * 76, 88, 62, '#D3C4A0', 2.5, 10);
  K.line(x0 + 120, ust + 200, x0 + 150, ust + 260, 2.5, '#CDBFA4'); K.line(x0 + 150, ust + 260, x0 + 138, ust + 300, 2.5, '#CDBFA4');   // ince sıva çatlağı
}
function bahceKapisi(K) {   // demir bahçe kapısı (solda, aralık)
  const x = KAPI.x;
  K.rect(x - 150, 1000, 34, 500, '#C9B994', LW * 0.7, 4); K.rect(x + 116, 1000, 34, 500, '#C9B994', LW * 0.7, 4);
  for (let i = 0; i < 6; i++) K.line(x - 110 + i * 44, 1060, x - 110 + i * 44, 1480, 7, '#3E4A48');
  K.line(x - 116, 1070, x + 116, 1070, 8, '#3E4A48'); K.line(x - 116, 1300, x + 116, 1300, 8, '#3E4A48');
}
function masa(K, sabah, t) {   // bahçe masası; sabah üstünde kahvaltı (çaydanlık buharı döngü), okul çıkışı saksı sardunya
  const { x0, x1, ust } = MASA;
  K.line(x0 + 30, ust, x0 + 22, 1500, 12, INK); K.line(x1 - 30, ust, x1 - 22, 1500, 12, INK);
  K.line(x0 + 30, ust, x0 + 22, 1500, 6, '#8E6A44'); K.line(x1 - 30, ust, x1 - 22, 1500, 6, '#8E6A44');
  K.rect(x0 - 10, ust - 18, x1 - x0 + 20, 24, '#B07A48', LW * 0.7, 6);
  if (sabah) {
    const cx = x0 + 70;   // demlik + çaydanlık
    K.ell(cx, ust - 52, 46, 34, '#C9CDD0', LW * 0.6); K.poly([[cx + 36, ust - 60], [cx + 70, ust - 84], [cx + 74, ust - 76], [cx + 42, ust - 46]], '#C9CDD0', LW * 0.45);
    K.ell(cx, ust - 98, 26, 18, '#D0573A', LW * 0.5); K.circ(cx, ust - 118, 6, '#D0573A', LW * 0.4);
    H.buhar(K, cx - 4, ust - 128, t, { k: 0.7, n: 2, periyot: 2.3, renk: '#FFFFFF' });
    for (const [bx, dolu] of [[x0 + 150, 1], [x0 + 186, 1]]) {   // çay bardakları
      K.poly([[bx - 11, ust - 58], [bx + 11, ust - 58], [bx + 8, ust - 20], [bx - 8, ust - 20]], 'rgba(240,246,244,0.9)', LW * 0.4);
      if (dolu) K.poly([[bx - 9, ust - 50], [bx + 9, ust - 50], [bx + 7, ust - 22], [bx - 7, ust - 22]], '#B5482A', 0);
    }
    K.ell(x1 - 46, ust - 26, 34, 12, '#F4F1EA', LW * 0.45);   // simit tabağı
    K.ell(x1 - 46, ust - 38, 26, 14, '#C98A4A', LW * 0.5); K.ell(x1 - 46, ust - 40, 9, 4, '#F4F1EA', 2);
  } else {
    const cx = x1 - 70;   // sardunya
    K.poly([[cx - 34, ust - 64], [cx + 34, ust - 64], [cx + 26, ust - 6], [cx - 26, ust - 6]], '#C0603A', LW * 0.6);
    for (const [a, l] of [[-0.6, 64], [-0.1, 80], [0.45, 66]]) H.yaprak(K, cx, ust - 64, l, -Math.PI / 2 + a + 0.04 * Math.sin(TAU * t / 2.6), PAL.green, 1);
    for (const [dx, dy] of [[-30, -132], [8, -150], [36, -118]]) K.circ(cx + dx, ust + dy, 15, '#D9603F', LW * 0.45);
  }
}
function canta(K, x, renk, kapak) {   // kapının dibinde okul çantası (sırt çantası)
  K.rect(x - 52, 1400, 104, 100, renk, LW * 0.7, 18);
  K.rect(x - 44, 1388, 88, 44, kapak, LW * 0.6, 16);
  K.rect(x - 30, 1446, 60, 38, kapak, LW * 0.5, 8);
  K.line(x - 22, 1394, x - 30, 1366, 6); K.line(x + 22, 1394, x + 30, 1366, 6); K.line(x - 30, 1366, x + 30, 1366, 6);
}
M.mekanEkle(BAHCE, {
  gen: [-900, 1700], dongu: ['bulutlar', 'serçe', 'incir yaprakları', 'çaydanlık buharı (sabah)'],
  arka(K, t, { durum }) {
    const sabah = !!durum?.sabah;
    M.acikHava(K, { x0: -900, x1: 1700, floorY: 1500, isik: ISIK, zemin: 'cim', gunes: null, ay: null, siluet: false, bulutlar: true, t });
    evler(K); incir(K, t); alcakDuvar(K); serce(K, t);
    bahceKapisi(K);
    // tebeşir başlama çizgisi (zeminde, perspektifte basık)
    K.poly([[CIZGI - 16, 1506], [CIZGI + 16, 1506], [CIZGI - 6, 1600], [CIZGI - 40, 1600]], '#F4F1EA', 0);
    masa(K, sabah, t);
    if (!sabah) { canta(K, 30, '#D9603F', '#B84D31'); canta(K, -100, '#E7C46A', '#C9A24A'); }
    yuksekDuvar(K);
  },
});

// ═══════════════════════════ Pozlar ═══════════════════════════
// Çocuk yandan, sinsi adım: steps = [[t0, dur, dx]…] (x0'dan). Adımda yakın bacak kalkar; durunca adım duruşu.
function adimX(t, x0, steps) { let x = x0; for (const [a, d, dx] of steps) x += dx * ease.state(seg(t, a, d)); return x; }
function adimU(t, steps) { for (let i = 0; i < steps.length; i++) { const [a, d] = steps[i]; if (t >= a && t < a + d) return [seg(t, a, d), i]; } return [0, -1]; }
function sinsi(key, t, x0, steps, o = {}) {
  const s = SC[key], [u, i] = adimU(t, steps), k = Math.sin(Math.PI * u), on = i % 2 === 0;
  const kalk = { hip: 12 + 26 * k, knee: 10 + 46 * k }, bas = { hip: -8 - 6 * k, knee: 6 + 4 * k };
  const p = H.kisi(key, {
    view: 'side', facing: 1, x: adimX(t, x0, steps), s, lean: 9 + 3 * k, bob: 0.02 * k,
    legR: on ? kalk : bas, legL: on ? bas : kalk,
    armR: { sh: 30 + 14 * k, el: 50 }, armL: { sh: -24 - 8 * k, el: 34 },
    expr: o.expr || IF.sinsi, head: { tilt: 0, look: [0.4, 0.1] },
  });
  if (i < 0) { p.legR = { hip: 14, knee: 10 }; p.legL = { hip: -10, knee: 8 }; }
  return p;
}
// Heykel duruşu (yandan): w ile karışır. tip: 'ucak' (kollar açık, arka bacak havada) · 'tek' (öndeki ayak havada)
function heykel(p, tip, w) {
  if (w <= 0) return p;
  const H0 = tip === 'ucak'
    ? { armR: { sh: 50, el: -6 }, armL: { sh: -84, el: 4 }, legR: { hip: 6, knee: 4 }, legL: { hip: -38, knee: 56 }, lean: 16 }
    : { armR: { sh: 70, el: -24 }, armL: { sh: -46, el: 18 }, legR: { hip: 42, knee: 52 }, legL: { hip: -6, knee: 4 }, lean: 6 };
  for (const k of ['armR', 'armL', 'legR', 'legL']) p[k] = { hip: lerp(p[k].hip ?? 0, H0[k].hip ?? 0, w), knee: lerp(p[k].knee ?? 0, H0[k].knee ?? 0, w), sh: lerp(p[k].sh ?? 0, H0[k].sh ?? 0, w), el: lerp(p[k].el ?? 0, H0[k].el ?? 0, w) };
  p.lean = lerp(p.lean, H0.lean, w);
  return p;
}
// Dede duvarda (yandan, yüzü duvara): sağ ön kolu duvarın kenarına dayalı, baş hafif öne
function dedeDuvar(t) {
  const p = H.kisi('hikmet', { view: 'side', facing: 1, x: DEDE.x, s: SC.hikmet, lean: 5, expr: IF.emin, head: { tilt: 5, look: [0.5, 0.0] } });
  p.armR = { sh: -18, el: 34 };   // yakın kol gevşek, yüzü örtmez
  return p;
}
// dedenin uzak (L) ön kolunu dayadığı yer (hep aynı): kol başın arkasında kalır, yüz açık
const DUVAR_EL = [DUV.x0 + 6, 770];

// ═══════════════════════════ Kadraj ═══════════════════════════
function basUst(key, x, view = 'front') {
  const p = H.kisi(key, { x, y: 1500, s: SC[key], view, facing: 1, ...POZ.dur }), h = H.eklem(key, p, 'head');
  return h[1] - 0.66 * p.s;
}
// ks: [[key, x]]; ka: en üst başın ekran y'si
function kadraj(ks, z, cx, ka = 600) { const top = Math.min(...ks.map(([k, x]) => basUst(k, x))); return [z, cx, Math.round(top + (960 - ka) / z)]; }

// Plan başına yerler (dünya x)
const YER = {
  ac: { ada: 290, efe: 520 },          // açılış: iki çocuk yolda
  coc: { ada: 480, efe: 270 },         // Efe başa döndü
  sab: { ada: 470, efe: 330 },
  say: { ada: 440, efe: 290 },         // sayaç: yeni tur, baştan         // sabah: pijamalı yola çıkış
  ok2: { ada: 290, efe: 475 },         // bugün, konuşma
};

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, sayac: cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05, cevap: T('d3>') + 0.15,
    h1: T('h1'), iki1: T('h1:1'), uc1: T('h1:2'), kim: T('h1:3'), efe1: T('h1:5'), basa: T('h1:7'), h1s: T('h1>'),
    a1: T('a1'), sabahK: T('a1:3'), biz: T('a1:6'), a1s: T('a1>'),
    e1: T('e1'), sen: T('e1:4'), e1s: T('e1>'),
    h2: T('h2'), uc2: T('h2:2'), h2s: T('h2>'),
    a2: T('a2'), yak: T('a2:2'), yine: T('a2:3'), a2s: T('a2>'),
    e2: T('e2'), gozE: T('e2:2'), e2s: T('e2>'),
    h3: T('h3'), gozl: T('h3:1'), kulak: T('h3:4'), bahce: T('h3:5'), duvar: T('h3:7'), dondugum: T('h3:9'), ayni3: T('h3:12'), h3s: T('h3>'),
    e3: T('e3'), e3s: T('e3>'),
  };
  tm.cocKes = tm.a1 - 0.3; tm.sabKes = tm.e1s + 0.25; tm.ok2Kes = tm.e2 - 0.3; tm.dedeKes = tm.h3 - 0.15; tm.soruKes = tm.e3 - 0.3;
  // açılış: "üç" tam Efe'nin adımının ortasına düşer; dede hızla döner (0,12 sn), aramadan gösterir
  tm.don1 = tm.uc1 + 0.02;
  tm.efeAdim = [[0.3, 0.5, 50], [tm.uc1 - 0.3, 0.5, 50]];           // ikinci adım "üç"te havada kalır
  tm.efeDon = Math.max(tm.basa - 0.12, tm.cocKes - 0.22);                                       // başa yürür
  tm.adaAdim = [[0.55, 0.42, 40]];
  tm.adaDon = tm.uc1 - 0.32;                                        // Ada dedenin dönüşünü sezip donar
  // sabah: yavaş "üç", dede gecikerek döner, arar, bulamaz, duvara döner; Ada koşar, sırtına dokunur
  tm.sAdaAdim = [[tm.sabKes + 0.35, 0.42, 70], [tm.sabKes + 1.25, 0.42, 70]];
  tm.sEfeAdim = [[tm.sabKes + 0.7, 0.42, 60], [tm.sabKes + 1.55, 0.42, 60]];
  tm.sDon = tm.uc2 + 0.22;                                          // geç döner
  tm.sAra = tm.sDon + 0.35;                                         // arar
  tm.sGeri = tm.a2 - 0.62;                                          // duvara geri döner
  tm.sKos = tm.sGeri + 0.12;                                        // Ada son adımları
  tm.sDok = tm.yak - 0.12;                                          // Ada dokunur
  tm.sIrk = tm.yak + 0.18;                                          // dede irkilip döner
  // bugün: dede duvara döner ("döndüğüm yer")
  tm.duvaraDon = tm.dondugum - 0.05;
  // sayaç: yeni tur, çocuklar sinsi sinsi ilerler
  tm.cAdaAdim = [0.6, 2.1, 3.0, 5.2, 6.1, 8.3].map((a, i) => [cd0 + a, 0.45, 32 + (i % 2) * 4]);
  tm.cEfeAdim = [1.2, 2.6, 4.1, 5.8, 7.4, 8.8].map((a, i) => [cd0 + a, 0.45, 20 + (i % 2) * 4]);

  const Y = YER;
  const K0 = {
    ac: kadraj([['hikmet', DEDE.x], [ADA, Y.ac.ada]], 1.1, 625, 590),
    coc: kadraj([[ADA, Y.coc.ada], [EFE, Y.coc.efe]], 1.36, 380, 700),
    sab: kadraj([['hikmet', DEDE.x], [ADA_PJ, Y.sab.ada]], 1.04, 640, 590),
    ok2: kadraj([['hikmet', DEDE.x], [ADA, Y.ok2.ada]], 1.04, 610, 600),
    dede: kadraj([['hikmet', DEDE.x]], 1.42, 945, 640),
    soru: kadraj([[ADA, Y.ok2.ada], [EFE, Y.ok2.efe]], 1.42, 400, 700),
    say: kadraj([['hikmet', DEDE.x], [ADA, Y.say.ada]], 1.06, 660, 650),
    buldum: kadraj([[ADA, 600]], 1.45, 600, 700),
  };
  tm.K0 = K0;
  const it = (k, f = 1.025, dx = 0, dy = 0) => [k[0] * f, k[1] + dx, k[2] + dy];
  const film = H.sahneler([
    { id: 'ac', t0: 0, cam: [[0, ...K0.ac], [tm.cocKes - 0.1, ...it(K0.ac, 1.04, -20)]] },
    { id: 'coc', t0: tm.cocKes, cam: [[0, ...K0.coc], [tm.sabKes - 0.1, ...it(K0.coc, 1.04, 16)]] },
    { id: 'sab', t0: tm.sabKes, geri: true, kay: [-30, 0], cam: [[0, ...it(K0.sab, 1, -10)], [tm.ok2Kes - 0.1, ...it(K0.sab, 1.04, -30)]] },
    { id: 'ok2', t0: tm.ok2Kes, kay: [30, 0], cam: [[0, ...it(K0.ok2, 1, -20)], [tm.dedeKes - 0.1, ...it(K0.ok2, 1.03, 0)]] },
    { id: 'dede', t0: tm.dedeKes, cam: [[0, ...K0.dede], [tm.soruKes - 0.1, ...it(K0.dede, 1.04, 10)]] },
    { id: 'soru', t0: tm.soruKes, cam: [[0, ...K0.soru], [tm.sayac - 0.1, ...it(K0.soru, 1.04, 6)]] },
    { id: 'say', t0: tm.sayac, cam: [[0, ...K0.say]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...K0.buldum]] },
    { id: 'cevap', t0: tm.cevap, cam: [[0, ...K0.say], [tm.end - 0.2, ...it(K0.say, 1.03)]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef|sert kesme sayısı|zoom|kalış/.test(w)) console.error('sahne uyarısı: ' + w);
  const KIM = { a1: ADA, e1: EFE, a2: ADA_PJ, e2: EFE, e3: EFE, d3: ADA, d4: ADA, d6: ADA };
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
    const { tm } = S;
    if (B.sc.id === 'say') {   // sayaç: doğrusal itme, başların üst hizası sabit
      const u = clamp01((t - tm.sayac) / (tm.buldum - tm.sayac));
      itme(cam, u, 0.08, 30, 0, 540, 660);
    }
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (YA0 - 185 - 960) / B.cam.zoom]; }
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    H.saatRozet(K, t, tm.sabKes, { x: 960, y: 1130, r: 64, saat: 15.5, tur: 6.5, yon: -1 });
    if (id === 'sab') H.zamanHapi(K, t, tm.sabKes + 0.2, tm.sabKes + 1.8, 'GEÇEN CUMARTESİ', { x: 330, y: 610, saat: 9.5 });
    sayac(K, t, tm.cd, { dur: ep.cdSure || 10 });
    if (t < tm.end && !(t >= tm.sayac + 0.05 && t < tm.buldum - 0.05)) H.altyazi(K, S.tlS, t, B.cam, kb, { y: YA0, split: { h1: 3, a1: 4, h3: 5, d4: 5 } });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});
function itme(cam, u, z, dx = 0, o = 0, ax = 540, ay = 540) {
  const z0 = cam.zoom, z1 = z0 * (1 + z * (u - o)), wx = cam.cx + (ax - 540) / z0, wy = cam.cy + (ay - 960) / z0;
  cam.zoom = z1; cam.cx = wx - (ax - 540) / z1 + dx * (u - o); cam.cy = wy - (ay - 960) / z1;
}

// "SEN DE DÜŞÜN!" sayacı (115 ile aynı yerleşim)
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

// Çocuk konuşurken: replik boyunca ağız aşağı kıvrılmaz (somurtma düzleşir), dudak hareketi büyütülür
function konusOyna(K, t, tl, key, p, o) {
  const l = tl.lines.find(q => q.who === key && t >= q.t0 - 0.05 && t <= q.t1 + 0.05);
  if (!l) return oyna(K, t, tl, key, p, o);
  p.expr = { ...p.expr, curve: Math.max(0.06, p.expr.curve ?? 0), w: Math.max(1.05, p.expr.w ?? 1), open: Math.max(0.12, p.expr.open ?? 0) };
  p.talk = Math.min(1.8, 1.7 * H.talkAt(tl, key, t));
  return oyna(K, t, tl, key, p, { ...o, sessiz: true });
}
// ═══════════════════════════ Sahne ═══════════════════════════
function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tlD = S.tlD;
  const sabah = id === 'sab';
  M.mekanCiz(K, BAHCE, 'arka', t, { durum: { sabah } });
  const A = sabah ? ADA_PJ : ADA, E = sabah ? EFE_PJ : EFE;
  const kisiler = [];   // [key, poz, o, sonra(çizimden sonra)]
  let dp = null, dO = { heads }, dSonra = null;

  if (id === 'ac') {
    // ——— Efe: iki sinsi adım; ikincisinde "üç" ile havada yakalanır, sonra başa yürür ———
    const tDon = tm.don1;
    let ep_;
    if (t < tm.efeDon) {
      const tt = Math.min(t, tDon);
      ep_ = sinsi(E, tt, YER.ac.efe, tm.efeAdim, { expr: IF.sinsi });
      if (t >= tDon) { ep_.expr = IF.eyvah; ep_.head.look = [0.6, -0.05]; }
      if (t >= tm.efe1 - 0.1) {   // yakalandığını anlar: ayak iner, omuz düşer
        const u = W(t, tm.efe1 - 0.1, 0.35); ep_.legR = { hip: lerp(ep_.legR.hip, 8, u), knee: lerp(ep_.legR.knee, 6, u) }; ep_.lean = lerp(ep_.lean, 2, u);
        ep_.armR = { sh: lerp(ep_.armR.sh, 4, u), el: lerp(ep_.armR.el, 8, u) }; ep_.armL = { sh: lerp(ep_.armL.sh, -4, u), el: lerp(ep_.armL.el, 8, u) }; ep_.expr = IF.surat;
      }
    } else {
      const x0 = adimX(tm.don1, YER.ac.efe, tm.efeAdim);
      ep_ = H.yuru(E, t, { t0: tm.efeDon, x0, x1: CIZGI + 20, s: SC[E], hiz: 230 }); ep_.expr = IF.surat;
    }
    // ——— Ada: bir adım, sonra uçak heykeli (önce çizilir: başa yürüyen Efe önden geçer) ———
    const ap = sinsi(A, Math.min(t, tm.adaDon), YER.ac.ada, tm.adaAdim);
    heykel(ap, 'ucak', W(t, tm.adaDon, 0.22));
    if (t > tm.adaDon) ap.expr = t < tm.efe1 ? IF.sasir : IF.sinsi;
    kisiler.push([A, ap, { heads }]);
    kisiler.push([E, ep_, { heads }]);
    // ——— Dede: duvarda; "üç"te hızla döner ve Efe'yi gösterir ———
    if (t < tm.don1) { dp = dedeDuvar(t); dO.L = [DUVAR_EL, 1, 'A']; }
    else {
      dp = onden('hikmet', DEDE.x, { expr: IF.emin });
      const efeH = BAS(E, ep_);
      dp.head.look = bak('hikmet', dp, efeH);
      const g = pIn(t, tm.don1 + 0.04, tm.basa + 0.2, 0.2, 0.35);
      if (g > 0.01) { dO.L = [kar(H.elYeri('hikmet', dp, 'L', 'asagi'), [DEDE.x - 0.36 * SC.hikmet, H.eklem('hikmet', dp, 'shL')[1] + 60], g), 1, 'A']; dSonra = dc => { if (g > 0.6) H.isaret(K, 'hikmet', dc.handL, dc.p.s, efeH, 0.55); }; }
      if (t > tm.basa + 0.2) dp.head.look = bak('hikmet', dp, [CIZGI, 1200]);
    }
  }

  if (id === 'coc') {
    // Ada ellerini beline koyar, Efe somurtur; "hep sen"de Efe sağa (dedeye) gösterir
    const ap = onden(A, YER.coc.ada, { expr: IF.itiraz, armL: { sh: 38, el: -118 }, armR: { sh: 38, el: -118 } });
    ap.head.look = [0.55, -0.05];
    if (t < tm.a1 - 0.1) ap.head.look = [-0.4, 0.05];
    if (t > tm.e1 - 0.1 && t < tm.e1s + 0.1) ap.head.look = [-0.45, 0.08];
    if (t >= tm.e1s + 0.1) ap.head.look = [0.55, -0.05];
    H.onayla(ap, t, tm.biz - 0.05, 1, 0.34);
    kisiler.push([A, ap, { heads }]);
    const ep_ = onden(E, YER.coc.efe, { expr: IF.surat });
    ep_.head.look = t < tm.e1 - 0.15 ? bak(E, ep_, BAS(A, ap)) : [0.6, -0.05];
    const eO = { heads }, eS = null;
    H.onayla(ep_, t, tm.sen - 0.05, 1, 0.3);
    kisiler.push([E, ep_, eO, eS]);
  }

  if (id === 'sab') {
    // ——— pijamalı torunlar ———
    const donmus = t >= tm.uc2 - 0.12;
    const ap = sinsi(A, t < tm.sKos ? Math.min(t, tm.uc2 - 0.12) : t, YER.sab.ada, [...tm.sAdaAdim, [tm.sKos, 0.55, 90]], { expr: IF.sinsi });
    if (donmus && t < tm.sKos) { heykel(ap, 'tek', W(t, tm.uc2 - 0.12, 0.2)); ap.expr = IF.sinsi; }
    const aO = { heads };
    let aS = null;
    if (t >= tm.sKos + 0.5) {   // dokunma ve sevinç
      const dk = pIn(t, tm.sDok - 0.2, tm.yine - 0.1, 0.22, 0.3);
      ap.legR = { hip: 12, knee: 8 }; ap.legL = { hip: -8, knee: 6 }; ap.lean = 6; ap.expr = IF.gulus;
      if (dk > 0.01) aO.R = [[DEDE.x - 78, 1300], dk, 'A'];
      if (t >= tm.yine - 0.1) {   // sevinç: önden, kollar yana-yukarı açık (yüzü örtmez)
        const u = W(t, tm.yine - 0.1, 0.3), q = onden(A, ap.x, { expr: IF.gulus, armL: { sh: lerp(14, 135, u), el: -20 * u }, armR: { sh: lerp(14, 135, u), el: -20 * u } });
        q.head.look = [0.3, -0.1]; q.y -= 26 * Math.sin(Math.PI * seg(t, tm.yine, 0.42)); Object.assign(ap, q);
      }
    }
    const ep_ = sinsi(E, Math.min(t, tm.uc2 - 0.12), YER.sab.efe, tm.sEfeAdim, { expr: IF.sinsi });
    if (donmus) { heykel(ep_, 'ucak', W(t, tm.uc2 - 0.12, 0.2)); ep_.expr = IF.sinsi; }
    if (t >= tm.yine - 0.1) {   // Efe sevinçle zıplar (önden)
      const ex = adimX(tm.uc2, YER.sab.efe, tm.sEfeAdim), u = W(t, tm.yine - 0.1, 0.25);
      const q = onden(E, ex, { expr: IF.gulus, armL: { sh: lerp(30, 135, u), el: -20 * u }, armR: { sh: lerp(30, 135, u), el: -20 * u } });
      q.y -= 34 * Math.sin(Math.PI * seg(t, tm.yine + 0.05, 0.42));
      kisiler.push([E, q, { heads }]);
    } else kisiler.push([E, ep_, { heads }]);
    kisiler.push([A, ap, aO, aS]);
    // ——— Dede: yavaş "üç", gecikerek döner, arar, bulamaz, duvara döner; dokununca irkilir, güler ———
    const onde = (t >= tm.sDon && t < tm.sGeri) || t >= tm.sIrk;
    if (!onde) { dp = dedeDuvar(t); dp.expr = IF.sakin; dO.L = [DUVAR_EL, 1, 'A']; }
    else {
      dp = onden('hikmet', DEDE.x, { expr: IF.saskin2 });
      if (t < tm.sGeri) {
        const f = seg(t, tm.sAra, tm.sGeri - tm.sAra - 0.1);
        dp.head.look = [lerp(-0.7, -0.25, 0.5 - 0.5 * Math.cos(TAU * f)), 0.12];
        const k = pIn(t, tm.sAra + 0.1, tm.sGeri - 0.05, 0.3, 0.2);   // başını kaşır
        if (k > 0.01) { const hh = BAS('hikmet', dp); dO.R = [kar(H.elYeri('hikmet', dp, 'R', 'asagi'), [hh[0] + 0.5 * SC.hikmet, hh[1] - 0.18 * SC.hikmet + 10 * Math.sin(TAU * t * 3)], k), 1, 'B']; }
      } else {
        dp.expr = t < tm.yine ? IF.sasir : IF.pes;
        dp.head.look = bak('hikmet', dp, [DEDE.x - 140, 1150]);
        if (t >= tm.yine) { const hh = BAS('hikmet', dp), k = W(t, tm.yine, 0.35); dO.R = [kar(H.elYeri('hikmet', dp, 'R', 'asagi'), [hh[0] + 0.5 * SC.hikmet, hh[1] - 0.1 * SC.hikmet], k), 1, 'B']; }
      }
    }
  }

  if (id === 'ok2' || id === 'dede' || id === 'soru' || id === 'say' || id === 'cevap' || id === 'buldum') {
    const sayacta = id === 'say' || id === 'cevap' || id === 'buldum';
    // ——— Dede ———
    const duvarda = sayacta || id === 'soru' || (id === 'dede' && t >= tm.duvaraDon);
    if (duvarda) {
      dp = dedeDuvar(t); dO.L = [DUVAR_EL, id === 'dede' ? W(t, tm.duvaraDon, 0.3) : 1, 'A'];
      if (id === 'dede') { dp.expr = IF.emin; }
      if (sayacta) { dp.expr = IF.emin; dp.head.look = [0.5, 0.06 * Math.sin(TAU * (t - tm.sayac) / 4.2)]; }
    } else {
      dp = onden('hikmet', DEDE.x, { expr: IF.sakin });
      dp.head.look = bak('hikmet', dp, [YER.ok2.efe, 1150]);
      if (id === 'dede') {
        dp.expr = IF.emin; dp.head.look = [-0.15, 0.05];
        const hh = BAS('hikmet', dp), s = SC.hikmet;
        // "gözlüğüm": sağ el başın yanına, işaret parmağı gözlüğe; "kulağım": kulağa
        const g = pIn(t, tm.gozl - 0.3, tm.bahce - 0.15, 0.28, 0.3);
        const kul = W(t, tm.kulak - 0.2, 0.25);
        if (g > 0.01) {
          dO.R = [kar(H.elYeri('hikmet', dp, 'R', 'asagi'), [hh[0] + 0.66 * s, hh[1] + 0.08 * s - 0.1 * s * kul], g), 1, 'B'];
          if (g > 0.6) dSonra = dc => dc.isaret('R', kul < 0.5 ? [hh[0] + 0.22 * s, hh[1] - 0.02 * s] : [hh[0] + 0.45 * s, hh[1] + 0.02 * s]);
        }
        // "bahçe aynı": sol kol bahçeye açılır; "duvar aynı": sağ el duvara dokunur
        const b = pIn(t, tm.bahce - 0.2, tm.duvar + 0.1, 0.3, 0.3);
        if (b > 0.01) dO.L = [kar(H.elYeri('hikmet', dp, 'L', 'asagi'), kar(H.elYeri('hikmet', dp, 'L', 'asagi'), H.elYeri('hikmet', dp, 'L', 'yan'), 0.4), b), 1, 'A'];
        const dv = pIn(t, tm.duvar - 0.25, tm.duvaraDon, 0.28, 0.15);
        if (dv > 0.01) { dO.R = [kar(H.elYeri('hikmet', dp, 'R', 'asagi'), [DUV.x0 + 22, 1130], dv), 1, 'A']; dSonra = null; }
        if (t >= tm.bahce - 0.2 && t < tm.duvar - 0.1) dp.head.look = [-0.6, 0.0];
        if (t >= tm.duvar - 0.1) dp.head.look = [0.6, 0.0];
      }
    }
    // ——— Çocuklar ———
    let ap, ep_;
    const aO = { heads }, eO = { heads };
    if (sayacta) {
      ap = sinsi(A, t, YER.say.ada, tm.cAdaAdim); ep_ = sinsi(E, t, YER.say.efe, tm.cEfeAdim);
      // adım aralarında heykel duruşu
      const [ua] = adimU(t, tm.cAdaAdim), [ue] = adimU(t, tm.cEfeAdim);
      if (ua === 0) heykel(ap, 'ucak', 0.55);
      if (ue === 0) heykel(ep_, 'tek', 0.45);
      ap.expr = IF.sinsi; ep_.expr = IF.sinsi;
      ap.head.look = [0.5, 0.05]; ep_.head.look = [0.5, 0.05];
    } else {
      ap = onden(A, YER.ok2.ada, { expr: IF.merak }); ep_ = onden(E, YER.ok2.efe, { expr: IF.merak });
      ap.head.look = bak(A, ap, [DEDE.x, 850]); ep_.head.look = bak(E, ep_, [DEDE.x, 850]);
      if (id === 'ok2') { ep_.expr = IF.itiraz; }
      if (id === 'soru') {
        // Efe ablasına eğilip sorar; Ada düşünür, sonra dedeye bakar
        ep_.expr = IF.merak; ep_.head.look = bak(E, ep_, BAS(A, ap)); ep_.head.tilt = -5 * W(t, tm.soruKes + 0.1, 0.3); ep_.x -= 4 * W(t, tm.soruKes + 0.1, 0.3);
        ap.expr = IF.dusun; ap.head.look = t < tm.e3s - 0.2 ? bak(A, ap, BAS(E, ep_)) : [0.5, -0.25];
        const ch = pIn(t, tm.e3s - 0.3, tm.sayac + 2, 0.35);
        if (ch > 0.01) { Object.assign(ap.armR, { sh: lerp(ap.armR.sh, 18, ch), el: lerp(ap.armR.el, -168, ch) }); }
      }
    }
    kisiler.push([A, ap, aO], [E, ep_, eO]);
    if (id === 'buldum') { ap.expr = IF.gulus; }
  }

  // ——— Çizim: dede (arkada sağda), sonra çocuklar ———
  const dvar = !!dp && id !== 'coc' && id !== 'soru' && id !== 'buldum';
  if (dvar) {
    const dc = oyna(K, t, tlD, 'hikmet', dp, dO);
    if (dSonra) dSonra(dc);
  }
  for (const [key, p, o, sonra] of kisiler) {
    if (id === 'buldum' && !okulMu(key)) continue;
    if (id === 'buldum' && key === EFE) continue;
    const c = konusOyna(K, t, tlD, key, p, o);
    if (okulMu(key)) yaka(K, key, p); else pijama(K, key, p);
    if (sonra) sonra(c);
    if (key === ADA_PJ && o.R && o.R[1] > 0.6) c.tut('R');
  }
  if (id === 'buldum') { const ap = kisiler.find(k => k[0] === ADA)[1]; H.buldumIsin(K, t, tm.buldum, BAS(ADA, ap), { son: tm.proof, k: ap.s / 245 }); }
}
