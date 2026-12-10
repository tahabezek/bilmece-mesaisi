// Bölüm 129 · ÖTMEYEN ÇAYDANLIK (v4 "hikâye" dili, kendini ele verdiren tuzak, cevapsız tasarım; storyboard: hikayeler/bolum_129_v5.md).
// Logline: Saniye Babaanne'nin bayram parası kaybolur; babaanne eski düdüklü çaydanlığı karanlık kilerden indirir, "parayı alan
// dokunursa öter" der. Dört torun tek tek kilere girer, çıkar, sofraya oturur. Çaydanlık hiç ötmez; babaanne yine de suçluyu bilir.
// Anlatıcı Hikmet Bey'in sesidir (ekranda yok, balon kuyruksuz). Torunlar çocuktur, hiç konuşmaz (YAYIN_KURALLARI §4).
// GÖSTERME:
//  · Avuçlar kilerden sonra hiçbir karede görünmez: kilerin önünden ve sofradan geçen herkesin beli uzun sofranın arkasında kalır;
//    sofrada eller masanın altındadır. (Kilere girmeden önce eller görünebilir: o anda hepsi temiz, cevapla çelişmez.)
//  · Kilerin içi görünmez: kapı aralığı düz karanlıktır; içeri giren beden kapı aralığına kırpılır ve kararır.
//  · Dört torunun girişi ve çıkışı aynı süre, aynı kadraj (tek fonksiyon, sabit kamera); Emre ayrı plan, ayrı ifade almaz.
//  · Babaanne "Emre" derken kamera kaymaz: geniş sofra planı, itme masanın ortasına.
//  · Adil ipucu: "odun ocağında kullandığı eski çaydanlık" sözü ve çaydanlığın koyu, mat yüzeyi (parlama yok, etiket yok, insert yok).
//    Babaanne çaydanlığı bezle, kulpundan tutar.
// Saniye Babaanne 115'teki Zeliha Nine'den ayrı kişidir: uzun ince yapı, petrol yeşili puantiyeli eşarp (yandan bağlı), deve tüyü
// hırka, koyu gri etek, okuma gözlüğü, uzun yüz. Kartlar bu dosyada türetilir (cast.js'e dokunulmaz).
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
import { captionAt } from './sahne.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Karakter kartları (dondurulmuş, kadroya eklenmez) ═══════════════════════════
const SA = 'b129_saniye', ZE = 'b129_zeynep', EM = 'b129_emre', KA = 'b129_kaan', EL = 'b129_elif';
if (!H.CARDS[SA]) {
  const d = H.CARDS.defne;
  // Saniye Babaanne · yetmişlerinde, uzun ince. Baş = 1 U (uzun yüz 0,84 × 1,06), boy ≈ 2,9 U.
  // Palet: eşarp petrol yeşili #2E6B63 + krem puantiye, hırka deve tüyü #8A6A48, etek koyu gri #3E4650, ten #E8C0A0, ak saç #D9D4CC.
  // Siluet: yandan bağlanmış eşarp ucu + okuma gözlüğü + uzun etek. Çizgi kalınlığı kadronunki (0,05).
  H.CARDS[SA] = {
    ...d, key: SA, name: 'Saniye Babaanne', role: 'babaanne (yan karakter)', seed: 1291,
    head: { w: 0.84, h: 1.06, ear: 0.11 }, neck: 0.05,
    torso: { ...d.torso, len: 0.84, shoulder: 0.58, hip: 0.7, depth: 0.44, belly: 0.05, color: '#8A6A48', shade: '#715639' },
    arm: { ...d.arm, upper: 0.39, lower: 0.37, w: 0.15, color: '#8A6A48', shade: '#715639', hand: 0.115 },
    leg: { ...d.leg, upper: 0.42, lower: 0.4, w: 0.23, color: '#3E4650', shade: '#30363E' },
    shoe: { ...d.shoe, color: '#2A2420' },
    skin: '#E8C0A0', skinShade: '#CFA684', hair: '#D9D4CC',
    eyes: { gap: 0.31, w: 0.16, h: 0.18, y: 0.05, lid: 0.3 },
    features: ['cardigan', 'skirt', 'glassesReading'],
  };
  // Torunlar · 8–11 yaş. Baş = 1 U, boy ≈ 2,4–2,5 U, iri gözler. Bayramlık giysiler; konuşmazlar.
  const cocuk = (key, name, seed, o) => ({
    ...d, key, name, role: 'torun (yan karakter)', seed,
    head: { w: o.bw || 0.92, h: 1.0, ear: 0.12 }, neck: 0.03,
    torso: { ...d.torso, len: o.len || 0.64, shoulder: 0.52, hip: 0.52, depth: 0.36, belly: 0.02, color: o.renk, shade: o.golge },
    arm: { ...d.arm, upper: 0.31, lower: 0.29, w: 0.13, hand: 0.11, color: o.kol || o.renk, shade: o.kolG || o.golge },
    leg: { ...d.leg, upper: o.bacak || 0.32, lower: (o.bacak || 0.32) - 0.02, w: 0.15, color: o.alt, shade: o.altG },
    shoe: { ...d.shoe, color: '#2A1E17', len: 0.25, h: 0.1 },
    skin: o.ten, skinShade: o.tenG, hair: o.sac, top: o.ust || d.top,
    eyes: { gap: 0.36, w: 0.24, h: 0.29, y: 0.08 }, features: o.f,
  });
  // Zeynep (11): uzun siyah saç, kiremit kırmızısı elbise. Emre (10): dağınık kestane saç, petrol mavisi kazak.
  // Kaan (9): diken siyah saç, dikdörtgen gözlük, çimen yeşili kazak. Elif (8): kızıl kahve topuz, hardal hırka.
  H.CARDS[ZE] = cocuk(ZE, 'Zeynep', 1293, { renk: '#B8473D', golge: '#983A31', alt: '#3A3530', altG: '#2C2824', ten: '#EBC3A0', tenG: '#D2A884', sac: '#2A1E1A', len: 0.68, bacak: 0.34, f: ['hairLong', 'skirt'] });
  H.CARDS[EM] = cocuk(EM, 'Emre', 1295, { renk: '#3F7C86', golge: '#32656D', alt: '#3A3F48', altG: '#2D3138', ten: '#E3B08A', tenG: '#C99670', sac: '#5A3A26', f: ['hairMessy'] });
  H.CARDS[KA] = cocuk(KA, 'Kaan', 1297, { renk: '#6A8F45', golge: '#567538', alt: '#4A4038', altG: '#3A322C', ten: '#D9A27A', tenG: '#BF8860', sac: '#1F1A17', bw: 0.96, len: 0.62, bacak: 0.3, f: ['hairSpiky', 'glassesRect'] });
  H.CARDS[EL] = cocuk(EL, 'Elif', 1299, { renk: '#D6A23C', golge: '#B8862C', alt: '#5A3B3B', altG: '#472E2E', ten: '#F0C8A6', tenG: '#D7AC88', sac: '#7A3E24', len: 0.6, bacak: 0.3, f: ['bun', 'skirt', 'cardigan'] });
}
const SC = { [SA]: 232, [ZE]: 186, [EM]: 182, [KA]: 176, [EL]: 170 };
const COCUK = [ZE, EM, KA, EL];                       // sofra ve sıra düzeni (soldan sağa)
const MONTAJ = [KA, EM, EL, ZE];                      // kilere giriş sırası (Emre ikinci; ne ilk ne son)

// Eşarp: başın yerel çerçevesinde, yüz açıklığı boş; yandan (izleyicinin solunda) düğüm ve iki uç
function esarp(K, p) {
  const c = H.eklem(SA, p, 'head'), { ctx } = K, s = p.s, w = 0.45, h = 0.53, lw = 0.05;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate((p.head.tilt || 0) * Math.PI / 180); ctx.scale(s, s);
  const yol = () => {
    ctx.beginPath();
    ctx.moveTo(0, -h * 1.16);
    ctx.bezierCurveTo(w * 1.1, -h * 1.18, w * 1.3, -h * 0.6, w * 1.22, h * 0.1);
    ctx.quadraticCurveTo(w * 1.18, h * 0.82, w * 0.7, h * 1.18);
    ctx.quadraticCurveTo(0, h * 1.36, -w * 0.78, h * 1.16);
    ctx.quadraticCurveTo(-w * 1.22, h * 0.8, -w * 1.24, h * 0.1);
    ctx.bezierCurveTo(-w * 1.3, -h * 0.6, -w * 1.1, -h * 1.18, 0, -h * 1.16);
    ctx.closePath();
  };
  yol(); ctx.ellipse(0, h * 0.16, w * 0.84, h * 0.94, 0, 0, TAU, true);
  ctx.fillStyle = '#2E6B63'; ctx.fill('evenodd'); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  // puantiye (sabit liste, yüz açıklığının dışında)
  ctx.save(); yol(); ctx.ellipse(0, h * 0.16, w * 0.84, h * 0.94, 0, 0, TAU, true); ctx.clip('evenodd');
  for (const [x, y] of [[-0.42, -0.42], [-0.1, -0.56], [0.24, -0.5], [0.46, -0.24], [-0.5, -0.06], [0.52, 0.18], [-0.48, 0.34], [0.36, 0.52], [-0.24, 0.66], [0.06, 0.7], [0.0, -0.36], [-0.3, -0.22], [0.3, -0.18]]) {
    ctx.beginPath(); ctx.arc(x, y, 0.034, 0, TAU); ctx.fillStyle = '#EFE6D2'; ctx.fill();
  }
  ctx.restore();
  // alında ak saç
  ctx.beginPath(); ctx.ellipse(0, h * 0.16, w * 0.84, h * 0.94, 0, Math.PI * 1.16, Math.PI * 1.84);
  ctx.quadraticCurveTo(0, -h * 0.5, -w * 0.84 * Math.cos(Math.PI * 0.16), h * 0.16 - h * 0.94 * Math.sin(Math.PI * 0.16));
  ctx.fillStyle = '#D9D4CC'; ctx.fill(); ctx.lineWidth = lw * 0.5; ctx.strokeStyle = INK; ctx.stroke();
  // yan düğüm ve iki uç (izleyicinin solu, çene hizası)
  const kx = -w * 0.96, ky = h * 1.0;
  ctx.beginPath(); ctx.moveTo(kx, ky); ctx.quadraticCurveTo(kx - 0.16, ky + 0.2, kx - 0.1, ky + 0.42); ctx.lineTo(kx + 0.02, ky + 0.38); ctx.quadraticCurveTo(kx - 0.02, ky + 0.2, kx + 0.06, ky + 0.04); ctx.closePath();
  ctx.fillStyle = '#2E6B63'; ctx.fill(); ctx.lineWidth = lw * 0.8; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(kx + 0.04, ky); ctx.quadraticCurveTo(kx + 0.02, ky + 0.24, kx + 0.12, ky + 0.36); ctx.lineTo(kx + 0.2, ky + 0.3); ctx.quadraticCurveTo(kx + 0.1, ky + 0.16, kx + 0.12, ky + 0.0); ctx.closePath();
  ctx.fillStyle = '#2E6B63'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(kx + 0.04, ky + 0.02, 0.07, 0.055, 0.4, 0, TAU); ctx.fillStyle = '#2A5F58'; ctx.fill(); ctx.stroke();
  // yaş çizgileri: göz kenarı ve ağız kenarı
  ctx.lineWidth = lw * 0.4; ctx.strokeStyle = 'rgba(120,80,60,0.55)'; ctx.lineCap = 'round';
  for (const sx of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(sx * 0.3, h * 0.4); ctx.quadraticCurveTo(sx * 0.36, h * 0.56, sx * 0.3, h * 0.7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sx * 0.4, h * 0.06); ctx.lineTo(sx * 0.47, h * 0.02); ctx.stroke();
  }
  ctx.restore();
}

// ═══════════════════════════ İfadeler ═══════════════════════════
const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.08, open: 0, w: 0.9 },
  endise: { brow: 0.07, browTilt: -0.2, eye: 1.08, pupil: 0.9, curve: -0.1, open: 0, w: 0.75 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.04, open: 0, w: 0.75 },
  ciddi: { brow: 0.02, browTilt: 0.05, eye: 1.0, pupil: 1, curve: 0.0, open: 0, w: 0.8 },
  saskin: { brow: 0.12, browTilt: -0.08, eye: 1.22, pupil: 0.8, curve: -0.02, open: 0, w: 0.7 },
  dertli: { brow: 0.06, browTilt: -0.22, eye: 0.95, pupil: 1, curve: -0.12, open: 0, w: 0.85 },
  sert: { brow: -0.02, browTilt: 0.2, eye: 0.92, pupil: 1, curve: -0.04, open: 0, w: 0.8 },
  bilge: { brow: 0.02, browTilt: 0.1, eye: 0.85, pupil: 1, curve: 0.2, open: 0, w: 0.85 },
};

// ═══════════════════════════ Ölçüler (dünya) ═══════════════════════════
const KAPI = { x: 1095, y: 760, w: 230, h: 740 };     // kiler kapısı (açıklık), menteşe sağda
const KX = KAPI.x + KAPI.w / 2;                        // kapı ortası (1210)
const KOMO = { x0: 205, x1: 345, ust: 1250 };           // komodin (açılışta Zeynep'in arkasında, çekmecesi açık)
const SEDIR = { x0: 660, x1: 1800, ust: 1345, alt: 1760 };             // kiler önünde, kameraya yakın sedirin arkalığı: beller arkasında kalır
const MASA = { x0: 1480, x1: 2520, ust: 1360 };                         // sofra: üstten bakılan, yemek dolu masa yüzü (yakın kenarı kadraj dışında)
const SIRA0 = { [ZE]: 374, [EM]: 557, [KA]: 741, [EL]: 924 };   // babaanne arkada, başı çocukların başlarının üstünde           // açılışta ayakta duruş
const OTUR = { [ZE]: 1688, [EM]: 1895, [KA]: 2100, [EL]: 2308 };        // sofrada oturuş
const SAX = { giris: 635, kapi: 1030, kiler: 920, sofra: 1997 };   // açılışta ve sofrada babaanne çocukların arkasında, ortada
const HY = 1195;                                        // oturan torunların baş merkezi
const KDARK = '#15120F';
const yOf = {}; for (const k of COCUK) { const p = H.kisi(k, { x: 0, y: 1500, s: SC[k], ...POZ.dur }); yOf[k] = 1500 + (HY - H.eklem(k, p, 'head')[1]) + (k === ZE ? -6 : k === EL ? 8 : 0); }

// ═══════════════════════════ Nesneler ═══════════════════════════
// Eski düdüklü çaydanlık. (x, y) = kulpun tepesi (tutuş noktası). Koyu, mat; parlama yok. Yüzeydeki lekeler sabit listeden.
function caydanlik(K, [x, y], k = 1, rot = 0) {
  const { ctx } = K;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  // emzik + düdük
  ctx.beginPath(); ctx.moveTo(44, 104); ctx.quadraticCurveTo(78, 86, 96, 58); ctx.lineTo(108, 66); ctx.quadraticCurveTo(90, 100, 52, 128); ctx.closePath();
  K.fs('#36322E', LW * 0.6);
  ctx.save(); ctx.translate(102, 60); ctx.rotate(-0.55); K.rect(-10, -12, 20, 18, '#2C2926', LW * 0.5, 4); K.line(-8, -12, 10, -22, 5, '#2C2926'); ctx.restore();
  // gövde
  ctx.beginPath();
  ctx.moveTo(-34, 60); ctx.lineTo(34, 60);
  ctx.bezierCurveTo(52, 70, 70, 108, 66, 140); ctx.quadraticCurveTo(64, 152, 50, 154);
  ctx.lineTo(-50, 154); ctx.quadraticCurveTo(-64, 152, -66, 140); ctx.bezierCurveTo(-70, 108, -52, 70, -34, 60); ctx.closePath();
  K.fs('#3A3632', LW * 0.7);
  ctx.save(); ctx.clip();
  // dipte ateş görmüş koyu bant (dalgalı üst kenar) ve sabit lekeler
  ctx.beginPath(); ctx.moveTo(-80, 160); ctx.lineTo(-80, 128);
  for (let i = 0; i <= 8; i++) ctx.lineTo(-80 + i * 20, 124 + (i % 2 ? -7 : 4) + (i % 3) * 2);
  ctx.lineTo(80, 160); ctx.closePath(); ctx.fillStyle = '#26231F'; ctx.fill();
  for (const [ex, ey, rx, ry, c] of [[-30, 92, 18, 11, '#2D2A26'], [22, 84, 14, 9, '#433C34'], [40, 114, 16, 12, '#2B2824'], [-46, 118, 12, 14, '#45403A'], [4, 106, 22, 10, '#302C28'], [-12, 72, 10, 6, '#45403A']])
    K.ell(ex, ey, rx, ry, c, 0);
  K.line(-56, 100, -48, 136, 3, '#4B453E');              // sol kenarda mat bir kenar çizgisi (biçim için; parlama değil)
  ctx.restore();
  // kapak ve topuz
  ctx.beginPath(); ctx.ellipse(0, 60, 30, 8, 0, 0, TAU); K.fs('#302D29', LW * 0.6);
  K.circ(0, 50, 9, '#24211E', LW * 0.6);
  // kulp (bakalit, kemer)
  ctx.beginPath(); ctx.moveTo(-40, 66); ctx.quadraticCurveTo(-46, 4, 0, 0); ctx.quadraticCurveTo(46, 4, 40, 66);
  ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
  ctx.lineWidth = 9; ctx.strokeStyle = '#25221F'; ctx.stroke();
  ctx.restore();
}
// Tutuş bezi: kırmızı-beyaz kareli, kulpun tepesine sarılı; bir ucu sarkar. Elden önce çizilir (el bezin üstünde).
function bez(K, [x, y], k = 1, sark = 1) {
  const { ctx } = K;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.moveTo(-30, -14); ctx.lineTo(30, -16); ctx.lineTo(34, 14); ctx.lineTo(10, 20 + 34 * sark); ctx.lineTo(-6, 16 + 30 * sark); ctx.lineTo(-32, 12); ctx.closePath();
  K.fs('#F3EBDD', LW * 0.6);
  ctx.save(); ctx.clip();
  for (let i = -3; i <= 3; i++) { K.line(i * 14, -30, i * 14 + 8, 70, 5, 'rgba(192,64,52,0.85)'); K.line(-50, -10 + i * 14 + 12, 50, -12 + i * 14 + 12, 5, 'rgba(192,64,52,0.6)'); }
  ctx.restore();
  ctx.restore();
}
// Bayram zarfı (boş, kapağı açık): elde, eğilerek boş olduğu görünür
function bayramZarfi(K, [x, y], rot = 0) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  K.rect(-46, -30, 92, 60, '#F4EEDC', LW * 0.6, 4);
  K.poly([[-46, -30], [46, -30], [0, -64]], '#EDE4CC', LW * 0.5);      // açık kapak
  K.poly([[-42, -26], [42, -26], [0, 4]], '#E2D7BC', 0);                // içi (boş)
  K.rect(-38, 8, 76, 10, '#C9463D', 0, 3);                               // kenarında kırmızı bayram şeridi
  ctx.restore();
}
function cayBardagi(K, x, y, k = 1) {   // y: tabağın altı
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.ellipse(0, -4, 28, 7, 0, 0, TAU); K.fs('#E8E2D4', LW * 0.45);
  ctx.beginPath(); ctx.moveTo(-16, -62); ctx.quadraticCurveTo(-18, -42, -10, -34); ctx.quadraticCurveTo(-18, -18, -12, -8); ctx.lineTo(12, -8);
  ctx.quadraticCurveTo(18, -18, 10, -34); ctx.quadraticCurveTo(18, -42, 16, -62); ctx.closePath(); K.fs('#B4521E', LW * 0.45);
  K.rect(-15, -62, 30, 8, '#F2EBDD', 0, 2);
  ctx.restore();
}
function tabak(K, x, y, k = 1, baklava = true) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.ellipse(0, -6, 46, 11, 0, 0, TAU); K.fs('#F7F3EA', LW * 0.45);
  if (baklava) { ctx.beginPath(); ctx.moveTo(-16, -10); ctx.lineTo(0, -24); ctx.lineTo(16, -10); ctx.lineTo(0, -4); ctx.closePath(); K.fs('#D9A04E', 3); K.circ(0, -13, 3, '#6E9A4A', 0); }
  ctx.restore();
}
function tepsi(K, x, y, k = 1) {   // bakır baklava tepsisi
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.ellipse(0, -10, 118, 24, 0, 0, TAU); K.fs('#C27A3A', LW * 0.6);
  ctx.beginPath(); ctx.ellipse(0, -13, 102, 18, 0, 0, TAU); K.fs('#D99A55', LW * 0.4);
  for (let i = -3; i <= 3; i++) for (let j = 0; j < 2; j++) {
    const bx = i * 28 + (j ? 14 : 0), by = -20 + j * 11; if (Math.abs(bx) > 88 - j * 10) continue;
    ctx.beginPath(); ctx.moveTo(bx, by - 9); ctx.lineTo(bx + 13, by); ctx.lineTo(bx, by + 5); ctx.lineTo(bx - 13, by); ctx.closePath(); K.fs(j ? '#C98B3C' : '#E2B45E', 3);
  }
  ctx.restore();
}
function sekerlik(K, x, y) {
  const { ctx } = K;
  for (const [dx, dy, c] of [[-16, -40, '#F2C6D0'], [8, -44, '#F7EFE0'], [22, -36, '#9FC9C2'], [-4, -52, '#E9C46A']]) K.rect(x + dx - 11, y + dy - 9, 22, 18, c, 3, 5);
  ctx.beginPath(); ctx.moveTo(x - 44, y - 34); ctx.lineTo(x + 44, y - 34); ctx.quadraticCurveTo(x + 38, y, x, y); ctx.quadraticCurveTo(x - 38, y, x - 44, y - 34); ctx.closePath(); K.fs('#2F7F7A', LW * 0.55);
}

// ═══════════════════════════ Mekân: Saniye Babaanne'nin evi (hol + sofra) ═══════════════════════════
const EV = 'b129_ev';
const ISIK = { ...M.ISIK.gunduz, duvar: '#D9CBA8', bant: '#9E8A6A', trim: '#F1E8D4', zemin: '#9A7449', zeminCizgi: '#7E5E3A', k: 0 };
const PENC = [{ x: 90, y: 640, w: 250, h: 330 }, { x: 1770, y: 600, w: 300, h: 360 }];
function manzara(t) {
  return (K, x, y, w, h) => {
    const { ctx } = K;
    ctx.fillStyle = '#9CA97A'; ctx.strokeStyle = INK; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x, y + h * 0.66); ctx.quadraticCurveTo(x + w * 0.3, y + h * 0.48, x + w * 0.6, y + h * 0.64); ctx.quadraticCurveTo(x + w * 0.85, y + h * 0.56, x + w, y + h * 0.6);
    ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill(); ctx.stroke();
    for (const fx of [0.7, 0.8]) { K.line(x + w * fx, y + h * 0.62, x + w * fx, y + h * 0.34, 5, '#6A5440'); K.ell(x + w * fx, y + h * 0.4, 16, 44, '#7E9A5A', 3); }
    // kuş sürüsü (döngü, 7 sn)
    for (let i = 0; i < 3; i++) {
      const u = (((t + i * 0.6) / 7) % 1 + 1) % 1, bx = x - 30 + (w + 60) * u, by = y + h * (0.22 + 0.05 * i) + 6 * Math.sin(t * 2 + i);
      const f = 7 * Math.sin(t * 9 + i * 2);
      K.line(bx - 9, by - f * 0.5, bx, by, 3, INK); K.line(bx, by, bx + 9, by - f * 0.5, 3, INK);
    }
  };
}
function pencere(K, t, i) {
  const { x, y, w, h } = PENC[i];
  M.pencere(K, x, y, w, h, { isik: ISIK, t, manzara: manzara(t + i * 3), marti: false, gunes: 0.3, kayit: true });
  K.rect(x - 22, y + h + 10, w + 44, 20, '#8C6A44', LW * 0.7, 4);
  // dantel perde kenarları (hafif esinti: döngü)
  for (const s of [0, 1]) {
    const x0 = s ? x + w - 50 : x - 10, sw = 6 * Math.sin(t * 1.4 + s * 1.7 + i);
    K.poly([[x0, y - 8], [x0 + 60, y - 8], [x0 + 60 + (s ? sw : -sw) * 0.4, y + h * 0.66], [x0 + (s ? sw : -sw), y + h * 0.66]], '#FBF8F1', LW * 0.5);
    for (let k = 0; k < 4; k++) K.circ(x0 + 8 + k * 15 + (s ? sw : -sw) * 0.8, y + h * 0.66, 5, '#FBF8F1', 2);
  }
}
function sarkacliSaat(K, t, x, y) {   // sarkaçlı duvar saati (döngü, 1,6 sn)
  const a = 0.2 * Math.sin(TAU * t / 1.6);
  K.rect(x - 44, y - 70, 88, 230, '#7A4E2C', LW * 0.8, 10);
  K.circ(x, y - 20, 32, '#F3EAD6', LW * 0.6);
  K.line(x, y - 20, x + 3, y - 42, 4); K.line(x, y - 20, x + 17, y - 14, 4);
  K.rect(x - 30, y + 20, 60, 126, '#5E3C22', LW * 0.5, 6);
  const L = 92, px = x + Math.sin(a) * L, py = y + 26 + Math.cos(a) * L;
  K.line(x, y + 26, px, py, 4, '#C9A64A'); K.circ(px, py, 12, '#D8B45A', LW * 0.5);
}
function cerceveFoto(K, x, y, w, h) {   // duvarda eski aile fotoğrafı (sepya, yüzsüz silüet)
  K.rect(x, y, w, h, '#6B4A2E', LW * 0.7, 4); K.rect(x + 12, y + 12, w - 24, h - 24, '#D9C7A2', LW * 0.4, 2);
  K.circ(x + w / 2, y + h * 0.4, w * 0.14, '#A8906A', 0); K.poly([[x + w * 0.24, y + h - 14], [x + w * 0.3, y + h * 0.62], [x + w * 0.7, y + h * 0.62], [x + w * 0.76, y + h - 14]], '#A8906A', 0);
}
function komodin(K, cek = 1) {   // cek: çekmece açıklığı 0..1
  const { x0, x1, ust } = KOMO, w = x1 - x0;
  K.rect(x0, ust, w, 1500 - ust - 20, '#8C5C36', LW * 0.8, 6);
  K.line(x0 + 14, 1480, x0 + 14, 1500, 10, INK); K.line(x1 - 14, 1480, x1 - 14, 1500, 10, INK);
  K.rect(x0 - 8, ust - 14, w + 16, 22, '#7A4E2E', LW * 0.7, 6);
  K.rect(x0 + 14, ust + 110, w - 28, 80, '#9A693F', LW * 0.6, 5); K.rect(x0 + w / 2 - 16, ust + 144, 32, 10, '#C9A64A', LW * 0.4, 5);
  // üst çekmece (açık: içi boş, ön yüzü öne/aşağı çıkar)
  const o = 26 * cek;
  if (cek > 0.02) K.rect(x0 + 10, ust + 22 - o * 0.2, w - 20, 30, '#4A3020', LW * 0.5, 3);
  K.rect(x0 + 8 - o * 0.3, ust + 30 + o * 0.5, w - 16 + o * 0.6, 66, '#A87444', LW * 0.6, 5);
  K.rect(x0 + w / 2 - 16, ust + 58 + o * 0.5, 32, 10, '#C9A64A', LW * 0.4, 5);
  // üstünde dantel örtü ve gaz lambası biçimli abajur
  K.rect(x0 + 10, ust - 20, w - 20, 10, '#FBF8F1', LW * 0.4, 3);
  K.rect(x0 + w / 2 - 12, ust - 96, 24, 76, '#C9A64A', LW * 0.6, 6);
  K.poly([[x0 + w / 2 - 44, ust - 96], [x0 + w / 2 + 44, ust - 96], [x0 + w / 2 + 28, ust - 160], [x0 + w / 2 - 28, ust - 160]], '#E9D9B8', LW * 0.6);
}
function hali(K) {   // holün zemininde kilim: kırmızı zemin, hardal göz motifleri, krem saçak
  const y0 = 1490, y1 = 2150, x0 = 170, x1 = 1060, { ctx } = K;
  K.poly([[x0, y0], [x1, y0], [x1 + 120, y1], [x0 - 120, y1]], '#A33E33', LW * 0.7);
  K.poly([[x0 + 40, y0 + 30], [x1 - 40, y0 + 30], [x1 + 60, y1 - 50], [x0 - 60, y1 - 50]], '#7E2C26', 4);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) {
    const yy = y0 + 130 + r * 190, sp = (x1 - x0 + r * 80) / 5, cx = x0 - r * 40 + sp * (i + 0.5);
    K.poly([[cx, yy - 55], [cx + 48, yy], [cx, yy + 55], [cx - 48, yy]], '#E3B34A', 3); K.circ(cx, yy, 11, '#2F7F7A', 0);
  }
  for (let x = x0 + 10; x < x1; x += 22) K.line(x, y0 - 2, x, y0 - 18, 3, '#E9D9B8');
  void ctx;
}
function sedir(K) {   // kameraya yakın sedirin arkalığı: ceviz çerçeve, üstüne atılmış kilim
  const { x0, x1, ust, alt } = SEDIR, { ctx } = K;
  K.rect(x0, ust + 26, x1 - x0, alt - ust, '#6B4428', LW * 0.9, 8);
  for (let x = x0 + 40; x < x1 - 100; x += 160) K.rect(x, ust + 70, 120, 200, '#7A5032', LW * 0.5, 10);
  K.rect(x0 - 10, ust, x1 - x0 + 20, 34, '#5A3820', LW * 0.8, 10);
  // kilim: arkalığın üstünden sarkar (kapı aralığının önünden uzak)
  const k0 = 1390, k1 = 1740;
  K.poly([[k0, ust - 4], [k1, ust - 4], [k1 - 20, ust + 250], [k0 + 20, ust + 250]], '#A33E33', LW * 0.7);
  for (let i = 0; i < 3; i++) { const cx = k0 + 85 + i * 90; K.poly([[cx, ust + 60], [cx + 34, ust + 110], [cx, ust + 160], [cx - 34, ust + 110]], '#E3B34A', 3); K.circ(cx, ust + 110, 8, '#2F7F7A', 0); }
  for (let x = k0 + 26; x < k1 - 20; x += 18) K.line(x, ust + 250, x, ust + 272, 3, '#E9D9B8');
}
function meyve(K, x, y, k = 1) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  for (const [dx, dy, c] of [[-24, -34, '#E07A2E'], [4, -42, '#C0392B'], [28, -32, '#E07A2E'], [-6, -54, '#8DB04A']]) K.circ(dx, dy, 18, c, 3);
  ctx.beginPath(); ctx.moveTo(-50, -26); ctx.lineTo(50, -26); ctx.quadraticCurveTo(44, 0, 0, 0); ctx.quadraticCurveTo(-44, 0, -50, -26); ctx.closePath(); K.fs('#E9D9B8', LW * 0.55);
  ctx.restore();
}
function ekmek(K, x, y, k = 1) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  for (const dx of [-30, 0, 30]) K.circ(dx, -26, 20, '#D9A04E', 3);
  ctx.beginPath(); ctx.moveTo(-56, -24); ctx.lineTo(56, -24); ctx.lineTo(44, 0); ctx.lineTo(-44, 0); ctx.closePath(); K.fs('#B8864E', LW * 0.55);
  ctx.restore();
}
function sarma(K, x, y, k = 1) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.ellipse(0, -6, 64, 15, 0, 0, TAU); K.fs('#F7F3EA', LW * 0.45);
  for (let i = 0; i < 5; i++) K.rect(-46 + i * 19, -20 - (i % 2) * 5, 16, 20, '#6E8A3A', 3, 7);
  ctx.restore();
}
// Sofra: üstten bakılan masa yüzü (uzak kenar torunların göğsünde, yakın kenar kadraj dışında); yüzey yemekle dolu
function masa(K, t) {
  const { x0, x1, ust } = MASA, { ctx } = K;
  K.poly([[x0, ust], [x1, ust], [x1 + 300, 2500], [x0 - 300, 2500]], '#F6F0E2', LW * 0.8);
  for (let x = x0 + 4; x < x1; x += 34) { ctx.beginPath(); ctx.arc(x + 17, ust, 14, Math.PI, 0); K.fs('#FBF8F1', 2.5); }
  // nakışlı yolluk (bordo, sarı motif): tabakların altında, masa boyunca
  const yl = (y0, y1) => K.poly([[x0 - (y0 - ust) * 0.26, y0], [x1 + (y0 - ust) * 0.26, y0], [x1 + (y1 - ust) * 0.26, y1], [x0 - (y1 - ust) * 0.26, y1]], '#8E2F2A', LW * 0.6);
  yl(ust + 100, ust + 380); yl(ust + 560, ust + 900);
  for (const [yy, n] of [[ust + 240, 9], [ust + 730, 9]]) for (let i = 0; i < n; i++) { const cx = 1560 + i * 110; K.poly([[cx, yy - 34], [cx + 30, yy], [cx, yy + 34], [cx - 30, yy]], '#E3B34A', 2.5); }
  for (const k of COCUK) { const x = OTUR[k]; tabak(K, x - 26, ust + 50, 1.0, true); cayBardagi(K, x + 52, ust + 48, 0.95); }
  sekerlik(K, 1640, ust + 165); sarma(K, 1810, ust + 165, 1.2); tepsi(K, 1997, ust + 170, 1.2); ekmek(K, 2185, ust + 165, 1.2); meyve(K, 2355, ust + 170, 1.15);
  meyve(K, 1585, ust + 320, 1.3); cayBardagi(K, 1715, ust + 315, 1.2); cayBardagi(K, 1785, ust + 315, 1.2); tabak(K, 1905, ust + 320, 1.45, true); tabak(K, 2095, ust + 320, 1.45, true); cayBardagi(K, 2210, ust + 315, 1.2); cayBardagi(K, 2280, ust + 315, 1.2); sarma(K, 2400, ust + 320, 1.4);
  tabak(K, 1560, ust + 480, 1.7, true); ekmek(K, 1770, ust + 475, 1.5); tepsi(K, 1997, ust + 490, 1.5); meyve(K, 2225, ust + 480, 1.5); tabak(K, 2440, ust + 480, 1.7, true);
  meyve(K, 1620, ust + 650, 1.7); sarma(K, 1840, ust + 650, 1.7); tabak(K, 2030, ust + 655, 1.8, true); ekmek(K, 2230, ust + 650, 1.7); cayBardagi(K, 2400, ust + 650, 1.5); cayBardagi(K, 2480, ust + 650, 1.5);
  tabak(K, 1540, ust + 830, 2.0, true); tepsi(K, 1800, ust + 845, 1.8); meyve(K, 2080, ust + 830, 1.9); sarma(K, 2330, ust + 830, 2.0);
  for (const [x, o] of [[OTUR[EM] + 52, 0], [OTUR[EL] + 52, 0.9], [2037, 0.4]]) H.buhar(K, x, x === 2037 ? ust + 230 : ust - 16, t + o, { k: 0.5, n: 2, periyot: 2.3, renk: '#FFFFFF' });
}
M.mekanEkle(EV, {
  gen: [-500, 2900], dongu: ['sarkaçlı saat', 'perde esintisi ve kuşlar', 'çay buharı', 'küçük duvar saati'],
  arka(K, t, { durum }) {
    M.oda(K, { x0: -600, x1: 3000, isik: ISIK, duvar: 'cizgili', zemin: 'ahsap' });
    // kiler köşesi: loş, daha koyu boyalı girinti
    K.rect(1010, -400, 560, 1740, '#BFAE8A', 0, 0); K.line(1010, -400, 1010, 1340, 5, '#A8987A'); K.line(1570, -400, 1570, 1340, 5, '#A8987A');
    pencere(K, t, 0); pencere(K, t, 1);
    sarkacliSaat(K, t, 560, 760);
    sarkacliSaat(K, t + 0.4, 2560, 700);
    cerceveFoto(K, 380, 520, 110, 130); cerceveFoto(K, 2190, 560, 100, 120);
    M.duvarSaati(K, 1460, 880, 44, 11.2 + t / 3600, t);
    hali(K);
    komodin(K, durum?.cekmece ?? 1);
    const k = M.kapi(K, KAPI.x, KAPI.y, KAPI.w, KAPI.h, { acik: durum?.kapi || 0, yon: -1, ic: KDARK, renk: '#7A5638', isik: ISIK });
    durum && (durum.kol = k.kol);
  },
});

// ═══════════════════════════ Kadraj ═══════════════════════════
function kadraj(ks, z, cx, ka = 600) {
  let top = 1e9;
  for (const [key, x, y = 1500] of ks) { const p = H.kisi(key, { x, y, s: SC[key], ...POZ.dur }), h = H.eklem(key, p, 'head'); top = Math.min(top, h[1] - 0.72 * p.s); }
  return [z, cx, Math.round(top + (960 - ka) / z)];
}

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, sayac: cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    h1: T('h1'), kayboldu: T('h1:5'), h1s: T('h1>'),
    h2: T('h2'), h2s: T('h2>'),
    h3: T('h3'), odun: T('h3:1'), karanlik: T('h3:7'), indirdi: T('h3:10'), h3s: T('h3>'),
    s1: T('s1'), parayi: T('s1:2'), cay1: T('s1:6'), oter: T('s1:7'), s1s: T('s1>'),
    h4: T('h4'), h5: T('h5'), h5s: T('h5>'),
    h6: T('h6'), sofraya: T('h6:1'), soyle: T('h6:2'), h6s: T('h6>'),
    s2: T('s2'), emre: T('s2:2'), s2s: T('s2>'),
    h7: T('h7'), h7s: T('h7>'),
  };
  tm.torunKes = tm.h2 - 0.25; tm.kilerKes = tm.h3 - 0.3; tm.s1Kes = tm.s1 - 0.3; tm.montajKes = tm.h4 - 0.35; tm.sofraKes = tm.h6 - 0.35;
  // Kiler: kapıyı açar, içeri girer, çaydanlıkla çıkar
  tm.kolUz = tm.kilerKes + 0.25; tm.kapiAc = tm.kolUz + 0.32; tm.kapiSure = 0.6;
  tm.bakGeri = tm.odun - 0.1;                                   // torunlara döner
  tm.yur1 = tm.karanlik - 0.9; tm.gir1 = tm.yur1 + 0.62;         // kapıya yürür, içeri girer (0,25 sn)
  tm.cik1 = tm.gir1 + 0.25 + 0.6;                                // içeride 0,6 sn, çaydanlıkla çıkar
  tm.don1 = tm.cik1 + 0.25; tm.onden = tm.don1 + 0.62;           // geri yürür, önden döner
  // s1: kaldırır; sonra kilerin rafına geri koyar
  tm.koy = tm.oter + 0.25; tm.birak = tm.koy + 0.48; tm.cek = tm.birak + 0.1;   // (10 Ara, görüntü düzeltmesi) rafa koyma yavaşladı: çaydanlık karanlığa girerken görülür
  // Montaj: dört torun, tek fonksiyon, eşit süre
  tm.mBas = tm.montajKes + 0.22;
  const D = { yIn: 1.0, gir: 0.25, ic: 0.35, cik: 0.25, yOut: 1.0 };
  D.top = D.yIn + D.gir + D.ic + D.cik + D.yOut;
  tm.mAra = Math.max(1.35, Math.min(1.9, (tm.sofraKes - 0.1 - tm.mBas - D.top) / 3));
  tm.D = D;
  const K0 = {
    giris: kadraj([[SA, SAX.giris]], 1.34, 652, 490),
    torun: kadraj([[ZE, SIRA0[ZE]]], 1.5, 500, 640),
    kiler: kadraj([[SA, SAX.kiler]], 1.45, 1155, 560),
    montaj: [1.9, 1210, Math.round(1500 - (1700 - 960) / 1.9)],   // tam boy: zemin çizgisi ekranda y ≈ 1700   // dört torun: birebir aynı, bel üstü kadraj (eller sedirin arkasında)
    s1: kadraj([[SA, SAX.kiler]], 1.46, 1010, 540),
    sofra: kadraj([[SA, SAX.sofra]], 1.25, 1997, 600),
    arsiv: kadraj([[SA, SAX.sofra]], 1.42, 1997, 560),
  };
  tm.K0 = K0;
  const it = (k, f = 1.025, dx = 0, dy = 0) => [k[0] * f, k[1] + dx, k[2] + dy];
  const film = H.sahneler([
    { id: 'giris', t0: 0, cam: [[0, ...K0.giris], [tm.torunKes - 0.1, ...it(K0.giris, 1.04, 10)]] },
    { id: 'torun', t0: tm.torunKes, cam: [[0, ...K0.torun]] },   // (10 Ara, görüntü düzeltmesi) kaydırma kamera kancasında: anahtar yay hedefidir, plan bitmeden başlamıyordu
    { id: 'kiler', t0: tm.kilerKes, cam: [[0, ...K0.kiler], [tm.s1Kes - 0.1, ...it(K0.kiler, 1.03, -12)]] },
    { id: 's1', t0: tm.s1Kes, cam: [[0, ...K0.s1], [tm.montajKes - 0.1, ...it(K0.s1, 1.025, 6)]] },
    { id: 'montaj', t0: tm.montajKes, cam: [[0, ...K0.montaj]] },
    { id: 'sofra', t0: tm.sofraKes, cam: [[0, ...K0.sofra], [tm.h7 - 0.2, ...it(K0.sofra, 1.0)], [tm.sayac, ...it(K0.sofra, 1.0)]] },
    { id: 'arsiv', t0: tm.buldum - 0.05, cam: [[0, ...K0.arsiv], [tm.buldum + 4, ...it(K0.arsiv, 1.08, 20)], [tm.end - 0.2, ...it(K0.arsiv, 1.02, -30)]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef|sert kesme sayısı|zoom/.test(w)) console.error('sahne uyarısı: ' + w);
  const KIM = { s1: SA, s2: SA };
  const tlS = { ...tl, lines: tl.lines.map(l => KIM[l.id] ? { ...l, who: KIM[l.id] } : l) };
  return { tm, film, tlS, tlA: { ...tl, lines: [] } };
}

// ═══════════════════════════ draw ═══════════════════════════
const YA0 = 1240;
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.008,
  kamera(cam, t, B) {
    const { tm } = S, id = B.sc.id;
    if (id === 'torun') cam.cx = tm.K0.torun[1] + 300 * ease.state(seg(t, tm.torunKes + 0.35, Math.min(2.9, tm.kilerKes - tm.torunKes - 0.9)));   // dört torunun üstünden kaydırma: dördü de görünür
    if (id === 'montaj') { const k = tm.K0.montaj; Object.assign(cam, { zoom: k[0], cx: k[1], cy: k[2] }); }   // dört torun için birebir aynı kadraj
    if (id === 'sofra' && t >= tm.sayac) {   // sayaç: masanın ortasına doğrusal itme (Emre'ye değil)
      const k = tm.K0.sofra, u = clamp01((t - tm.sayac) / (tm.buldum - tm.sayac));
      const z = Math.exp(lerp(Math.log(k[0]), Math.log(k[0] * 1.06), u)), Py = 1120, Sy = 960 + (Py - k[2]) * k[0];   // grubun ortası ekranda yerinde kalır
      Object.assign(cam, { zoom: z, cx: k[1], cy: Py - (Sy - 960) / z });
    }
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S;
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (YA0 - 185 - 960) / B.cam.zoom]; }
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, { dur: ep.cdSure || 10 });
    if (t < tm.end && !(t >= tm.sayac + 0.05 && t < tm.buldum - 0.05) && !sonmede(S.tlS, t)) H.altyazi(K, S.tlS, t, B.cam, kb, { y: B.sc.id === 'montaj' ? 760 : YA0, split: SPLIT, kuyruksuz: t >= tm.s2 - 0.1 && t < tm.h7 });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

// Altyazı sert çıkar: motorun son 0,12 sn'lik yarı saydam sönmesi (bölünen satırın ilk parçasında da) hiç çizilmez
const SPLIT = { h3: 6, s1: 2, h4: 7 };
function sonmede(tl, t) {
  const cap = captionAt(tl, t); if (!cap) return false;
  if (cap.left < 0.12) return true;
  const c = SPLIT[cap.line.id], w = cap.line.words;
  if (c && w && w[c]) { const tc = w[c].t0 - 0.04; if (t < tc && tc - t < 0.12) return true; }
  return false;
}
// "SEN DE DÜŞÜN!" sayacı (115 ile aynı yerleşim)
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

// Cep: kolun bittiği yerde giysinin cebi (el cebin içinde, görünmez)
function cep(K, k, h, s) {
  const c = H.CARDS[k], w = 0.24 * s, hh = 0.17 * s;
  K.rect(h[0] - w / 2, h[1] - hh * 0.55, w, hh, c.torso.shade, LW * 0.6, 0.05 * s);
  K.line(h[0] - w / 2 + 4, h[1] - hh * 0.55 + 0.05 * s, h[0] + w / 2 - 4, h[1] - hh * 0.55 + 0.05 * s, 3, INK);
}
for (const k of [ZE, EM, KA, EL]) { const c = H.CARDS[k]; H.CARDS[k + '_cep'] = { ...c, key: k + '_cep', arm: { ...c.arm, hand: 0.0001 } }; }
const bak = (k, p, q) => { const h = H.eklem(k, p, 'head'); return [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / 420))]; };

// Kapı aralığında beden: u 0 (eşikte, tam görünür) → 1 (karanlıkta). Aralığa kırpılır, geriye doğru küçülür ve kararır.
function araliktaCiz(K, u, fn) {
  if (u <= 0.001) { fn(K); return; }
  if (u >= 0.999) return;
  const { ctx } = K;
  ctx.save(); ctx.beginPath(); ctx.rect(KAPI.x, KAPI.y, KAPI.w, KAPI.h); ctx.clip();
  const sc = 1 - 0.08 * u;
  ctx.translate(KX, 1500); ctx.scale(sc, sc); ctx.translate(-KX, -1500 - 14 * u);
  H.lekele(K, fn, KDARK, ease.state(u));
  ctx.restore();
}

// ═══════════════════════════ Sahne ═══════════════════════════
function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tlS = S.tlS;
  const kapi = id === 'giris' || id === 'torun' ? 0 : id === 'kiler' ? W(t, tm.kapiAc, tm.kapiSure) : 1;
  const durum = { kapi, cekmece: id === 'giris' || id === 'torun' ? 1 : 0.0 };
  M.mekanCiz(K, EV, 'arka', t, { isik: ISIK, durum });
  const kol = durum.kol;

  // ——— torunlar ———
  const arkada = [], onde = [];   // arkada: kapı aralığındakiler (masadan önce, kırpılı) · onde: masanın arkasında yürüyen/oturan ve açılıştakiler
  if (id === 'giris' || id === 'torun') {
    COCUK.forEach((k, i) => {
      const x = SIRA0[k], p = H.kisi(k, { x, y: 1500, s: SC[k], expr: IF.endise, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
      p.head.look = id === 'giris' ? bak(k, p, [SAX.giris + 130, 980]) : [0.35, 0.02];
      if (id === 'giris' && t < 0.9) p.head.look = kar([0.1, 0.05], bak(k, p, [SAX.giris + 130, 980]), W(t, 0.3 + i * 0.07, 0.3));
      if (id === 'torun') {   // birbirine kaçamak bakışlar (her çocuk bir kez; aynı süre)
        const g = pIn(t, tm.torunKes + 0.5 + i * 0.62, tm.torunKes + 1.25 + i * 0.62, 0.22);
        const yon = i < 2 ? 1 : -1; p.head.look = kar([0.32, 0.02], [0.5 * yon, 0.06], g);
        p.expr = IF.endise;
      }
      onde.push(() => oyna(K, t, tlS, k, p, { heads }));
    });
  }
  if (id === 'montaj') {
    const D = tm.D;
    MONTAJ.forEach((k, i) => {
      const s0 = tm.mBas + i * tm.mAra, lt = t - s0;
      if (lt < 0 || lt >= D.top) return;
      const xIn = 910, xOut = 1510, kc = k + '_cep';
      let p, u = 0;
      const KOL = { armL: { sh: 4, el: 6 }, armR: { sh: 4, el: 6 } };   // eller ceplerde: iki kol aynı açıda, tek cebin içinde biter
      if (lt < D.yIn) p = H.yuru(kc, t, { t0: s0, t1: s0 + D.yIn, x0: xIn, x1: KX, s: SC[k], poz: KOL });
      else if (lt < D.yIn + D.gir + D.ic + D.cik) {
        p = H.kisi(kc, { view: 'side', facing: 1, x: KX, y: 1500, s: SC[k], ...POZ.dur, ...KOL });
        const a = lt - D.yIn;
        u = a < D.gir ? ease.state(a / D.gir) : a < D.gir + D.ic ? 1 : 1 - ease.state((a - D.gir - D.ic) / D.cik);
      } else p = H.yuru(kc, t, { t0: s0 + D.yIn + D.gir + D.ic + D.cik, t1: s0 + D.top, x0: KX, x1: xOut, s: SC[k], poz: KOL });
      p.expr = IF.ciddi; p.head = { ...p.head, look: [0.2, 0] }; if (p.bob) p.bob *= 2.2;
      const ciz = K2 => { const c = oyna(K2, t, null, kc, p, { heads: K2 === K ? heads : {} }); cep(K2, k, c.handR, p.s); };
      if (u > 0) arkada.push(() => araliktaCiz(K, u, ciz)); else onde.push(() => ciz(K));
    });
  }
  if (id === 'sofra' || id === 'arsiv') {
    COCUK.forEach((k, i) => {
      const x = OTUR[k], p = H.kisi(k, { x, y: yOf[k], s: SC[k], expr: IF.notr, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
      const bas = [SAX.sofra, 940];
      p.head.look = bak(k, p, bas); p.expr = IF.notr;
      if (t >= tm.emre - 0.1 && t < tm.h7 + 1.2) p.expr = ifKar(IF.notr, IF.saskin, pIn(t, tm.emre - 0.1, tm.h7 + 0.8, 0.2, 0.4));   // dördü birden, aynı ifade
      if (t >= tm.h7 + 0.6) {   // soru ve sayaç: aynı fonksiyon, faz kaydırmalı bakışlar (yanındakine, tepsiye, babaanneye); geçişler yumuşak
        const L = 4.4, ph = ((t - tm.h7 - 0.6 + i * 1.1) % L + L) % L;
        const H3 = [bak(k, p, [OTUR[COCUK[(i + 1) % 4]], 1200]), bak(k, p, [1997, 1560]), bak(k, p, bas)];
        const j = Math.floor(ph / (L / 3)), f = ease.state(clamp01((ph - j * L / 3) / 0.35));
        const a0 = H3[(j + 2) % 3], a1 = H3[j];
        p.head.look = kar(bak(k, p, bas), kar(a0, a1, f), ease.state(clamp01((t - tm.h7 - 0.6) / 0.4)));
        p.expr = IF.dertli; p.head.tilt = egim(t - tm.h7 - 0.6 - i * 0.5);
      }
      // eller masanın altında (kucakta)
      const sh = H.eklem(k, p, 'pelvis');
      const o = { heads, L: [[x - 0.16 * SC[k], 1460], 1, 'A'], R: [[x + 0.16 * SC[k], 1460], 1, 'A'] };   // kollar düz aşağı: eller masa çizgisinin altında
      onde.push(() => oyna(K, t, tlS, k, p, o));
    });
  }

  // ——— Saniye Babaanne ———
  let saCiz = null, saAralik = null;
  if (id === 'giris' || id === 'torun') {
    if (id === 'giris') {
      const p = H.kisi(SA, { x: SAX.giris, y: 1500, s: SC[SA], expr: IF.dertli, ...POZ.dur, head: { tilt: 0, look: [-0.5, 0.02] } });
      const egil = W(t, 0.3, 0.35) * (1 - W(t, 1.6, 0.4)), salla = Math.sin(TAU * (t - 0.65) / 0.36) * pIn(t, 0.65, 1.4, 0.12);
      const zp = [SAX.giris + 140, 965 + 10 * egil], zr = -0.15 - 1.1 * egil - 0.12 * salla;   // boş zarf yüzünün yanında, çocukların başlarının üstünde
      p.head.look = t < 0.4 ? [0.0, 0.3] : t < 1.9 ? bak(SA, p, zp) : [0.0, 0.32];
      saCiz = () => { const c = oyna(K, t, tlS, SA, p, { heads, R: [[zp[0] - 6, zp[1] + 18], 1, 'A'] }); esarp(K, p); bayramZarfi(K, zp, zr); c.tut('R'); };
    }
  }
  if (id === 'kiler') {
    let p, u = 0, cayda = false;
    const onPoz = (x = SAX.kapi) => H.kisi(SA, { x, y: 1500, s: SC[SA], expr: IF.ciddi, ...POZ.dur, head: { tilt: 0, look: [0.5, 0] } });
    const o = { heads };
    if (t < tm.yur1) {
      p = onPoz();
      // kapının koluna uzanır, kapıyı açar; sonra torunlara (soldaki, kadraj dışı) döner
      const w = pIn(t, tm.kolUz, tm.kapiAc + tm.kapiSure * 0.7, 0.3);
      if (w > 0.01 && kol) o.R = [kol, w, 'A'];
      p.head.look = t < tm.bakGeri ? bak(SA, p, [KX, 1100]) : [-0.6, 0.0];
      p.expr = t < tm.bakGeri ? IF.ciddi : IF.bilge;
    } else if (t < tm.gir1) p = H.yuru(SA, t, { t0: tm.yur1, t1: tm.gir1, x0: SAX.kapi, x1: KX, s: SC[SA] });
    else if (t < tm.don1) {
      p = H.kisi(SA, { view: t < tm.cik1 ? 'side' : 'side', facing: t < tm.cik1 ? 1 : -1, x: KX, y: 1500, s: SC[SA], ...POZ.dur, armL: { sh: -4, el: 8 }, armR: { sh: 6, el: 10 } });
      u = t < tm.gir1 + 0.25 ? ease.state((t - tm.gir1) / 0.25) : t < tm.cik1 ? 1 : 1 - ease.state((t - tm.cik1) / 0.25);
      cayda = t >= tm.cik1;
    } else if (t < tm.onden) { p = H.yuru(SA, t, { t0: tm.don1, t1: tm.onden, x0: KX, x1: SAX.kiler, s: SC[SA] }); cayda = true; }
    else { p = onPoz(SAX.kiler); p.head.look = [-0.6, 0.02]; p.expr = IF.bilge; cayda = true; }
    if (p.view !== 'side') p.expr = p.expr || IF.ciddi; else p.expr = IF.ciddi;
    if (cayda && p.view === 'side') {   // yandan: yakın elde, bel hizasında
      const sh = H.eklem(SA, p, 'shR'), f = p.facing || 1;
      o.R = [[sh[0] + f * 0.32 * p.s, sh[1] + 0.5 * p.s], 1, 'A'];
    }
    if (cayda && p.view !== 'side') o.R = [[SAX.kiler + 0.5 * SC[SA], 1150], W(t, tm.onden - 0.05, 0.3), 'A'];
    const ciz = K2 => {
      const c = oyna(K2, t, tlS, SA, p, K2 === K ? o : { ...o, heads: {} }); esarp(K2, p);
      if (cayda) { const g = c.handR; caydanlik(K2, [g[0], g[1] - 4], 0.92); bez(K2, [g[0], g[1] - 2], 0.9); H.grip(K2, SA, g, p.s); }
      else if (o.R && o.R[1] > 0.5) c.tut('R');
    };
    if (u > 0) saAralik = () => araliktaCiz(K, u, ciz); else saCiz = () => ciz(K);
  }
  if (id === 's1') {
    const p = H.kisi(SA, { x: SAX.kiler, y: 1500, s: SC[SA], expr: IF.sert, ...POZ.dur, head: { tilt: 0, look: [-0.62, 0.0] } });
    H.yanAdim(p, t, { t0: tm.koy - 0.5, x0: SAX.kiler, x1: SAX.kiler + 70, adim: 1, sure: 0.4 });
    p.expr = t < tm.parayi ? IF.bilge : IF.sert;
    const kalk = 22 * H.nabiz(t, tm.cay1 - 0.05, 0.55);
    const elO = [SAX.kiler + 0.5 * SC[SA], 1150 - kalk];
    const raf = [KAPI.x + 105, 1150];                       // kilerin kapıya yakın rafı (aralıkta, masa çizgisinin üstünde)
    const koyU = W(t, tm.koy, 0.46), cekU = W(t, tm.cek, 0.3);
    let el = kar(elO, raf, koyU); if (t >= tm.cek) el = kar(raf, elO, cekU);
    const birakti = t >= tm.birak;
    if (t >= tm.koy - 0.1) p.head.look = bak(SA, p, raf);
    if (t >= tm.cek + 0.1) p.head.look = [-0.55, 0];
    const o = { heads, R: [el, 1, 'A'] };
    saCiz = () => {
      const c = oyna(K, t, tlS, SA, p, o); esarp(K, p);
      const g = c.handR;
      if (!birakti) {
        // çaydanlık: aralığa giren kısmı kararır (kilerin içi görünmez)
        caydanlik(K, [g[0], g[1] - 4], 0.92);
        const { ctx } = K; ctx.save(); ctx.beginPath(); ctx.rect(KAPI.x, KAPI.y, KAPI.w, KAPI.h); ctx.clip();
        H.lekele(K, K2 => caydanlik(K2, [g[0], g[1] - 4], 0.92), KDARK, 0.97); ctx.restore();
      }
      bez(K, [g[0], g[1] - 2], 0.9, birakti ? 0.6 : 1); H.grip(K, SA, g, p.s);
    };
  }
  if (id === 'sofra' || id === 'arsiv') {
    const p = H.kisi(SA, { x: SAX.sofra, y: 1500, s: SC[SA], expr: IF.ciddi, ...POZ.dur, head: { tilt: 0, look: [-0.5, 0.0] } });
    // "şöyle bir baktı": baş sofranın bir ucundan öbürüne gezer
    const gz = seg(t, tm.soyle - 0.2, 1.1);
    p.head.look = [lerp(0, -0.6, ease.state(Math.min(1, gz * 2))) + lerp(0, 1.2, ease.state(Math.max(0, gz * 2 - 1))), 0.42];
    if (t < tm.soyle - 0.2) p.head.look = [0, 0.4];
    if (t >= tm.s2 - 0.1) p.head.look = kar([0.6, 0.42], [0, 0.3], W(t, tm.s2 - 0.1, 0.4));
    if (t >= tm.h7) p.head.look = [0.3 * Math.sin(TAU * (t - tm.h7) / 5.2), 0.34];
    p.expr = t < tm.s2 - 0.2 ? IF.ciddi : IF.bilge;
    if (id === 'arsiv') { p.head.look = [0.35 * Math.sin(TAU * (t - tm.buldum) / 3.2), 0.3]; H.onayla(p, t, tm.buldum + 6, 2, 0.4); }
    const o = { heads };
    // bez omzunda; sayaçta sol eliyle omzundaki bezi düzeltir (eller masanın üstünde, avuç kameraya dönük değil)
    const om0 = H.eklem(SA, p, 'shL');
    const duz = 0; void om0;
    saCiz = () => {
      const c = oyna(K, t, tlS, SA, p, o); esarp(K, p);
      const om = H.eklem(SA, p, 'shL'); bez(K, [om[0] + 6, om[1] + 18], 0.85, 1.2);   // (10 Ara) sayaçta bez kıpırdamaz: ipucu göze sokulmasın
      if (duz > 0.5) c.tut('L');
    };
  }

  // ——— Çizim sırası ———
  for (const f of arkada) f();
  if (saAralik) saAralik();
  if (id === 'giris' || id === 'sofra' || id === 'arsiv') { if (saCiz) saCiz(); for (const f of onde) f(); }   // babaanne çocukların arkasında
  else { for (const f of onde) f(); if (saCiz) saCiz(); }
  if (id === 'sofra' || id === 'arsiv') masa(K, t);
  if (id === 'giris' || id === 'torun') { /* halı arka planda */ }
}
// Baş eğme döngüsü: 0 → +6° → 0 → −6°, her durak 1,6 sn, geçişler 400 ms (durum eğrisi)
function egim(x) {
  if (x <= 0) return 0;
  const SEQ = [0, 1, 0, -1], A = 6 * Math.PI / 180, P = 1.6, n = Math.floor(x / P), f = ease.state(clamp01((x - n * P) / 0.4));
  return A * lerp(n === 0 ? 0 : SEQ[(n - 1) % 4], SEQ[n % 4], f);
}
const ifKar = (a, b, u) => { const o = {}; for (const k of Object.keys(a)) o[k] = lerp(a[k], b[k], u); return o; };
