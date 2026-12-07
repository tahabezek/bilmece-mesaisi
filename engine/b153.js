// Bölüm 153 · BAYRAM SANDALI (v4 "hikâye" dili, karşıya geçiş bulmacası, cevapsız tasarım; storyboard: hikayeler/bolum_153_v5.md).
// Logline: Bayramda Necmi'nin ailesi göldeki adadaki yazlığa geçecek; kıyıda iki kişilik tek sandal var. Sevgi kaynanası ve
// görümcesiyle Necmi'siz kalırsa kavga çıkar, Karabaş anneyle Necmi'siz ve Sevgi'siz kalırsa havlar. Herkes nasıl geçer?
// Kurgu: tek mekân, göl kıyısı (sabah). Herkes kıyıda, sandalın yanında; ada ve yazlık karşıda. Kurallar karakterlerin hâlleriyle:
// sandalın iki oturağı, Sevgi'nin küreği, dalgadan kaçan Karabaş, Sevgi ile kaynanasının / görümcesinin ters bakışı, anneye hırlayan
// Karabaş (Sevgi'nin eli başında: havlamaz). Necmi anlatır (ağzı oynar), Sevgi bir replik söyler.
// GÖSTERME (belge + görev):
//  · Sefer yok: sandal hiçbir karede yerinden kalkmaz, içine kimse binmez, kimse suya girmez ya da adada görünmez.
//  · Kimin önce gideceğini ima eden yakınlık yok: Karabaş başından sonuna Sevgi ile annenin önünde oturur; Necmi sandalın yanında.
//  · Kavga ve hırlama yalnız kuralın kendisini oynar (ters bakış, hırlama); bir sefer planına ipucu vermez.
//  · Karartılmış şema ya da ikon tablosu yok; "1", "2" yalnız oturakların üstünde, üç yer halkası (kıyı, ada, sandal) yalnız r4'te.
// Yan karakterler `b153_` önekiyle burada türetilir (cast.js'e dokunulmaz). Necmi kanal kartından.
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Karakter kartları (dondurulmuş; kadroya eklenmez) ═══════════════════════════
const NE = 'necmi', SV = 'b153_sevgi', AN = 'b153_anne', AB = 'b153_abla';
if (!H.CARDS[SV]) {
  const d = H.CARDS.defne;
  const kadin = (key, name, role, seed, o) => ({
    ...d, key, name, role, seed,
    head: { w: o.bw || 0.9, h: 1.0, ear: 0.11 }, neck: o.boyun ?? 0.05,
    torso: { ...d.torso, len: o.govde || 0.8, shoulder: o.omuz || 0.6, hip: o.kalca || 0.66, depth: 0.44, belly: o.gobek ?? 0.06, color: o.renk, shade: o.golge },
    arm: { ...d.arm, w: 0.16, color: o.kol || o.renk, shade: o.kolG || o.golge },
    leg: { ...d.leg, upper: o.bacak || d.leg.upper, lower: o.bacak || d.leg.lower, color: o.alt || '#3A3530', shade: o.altG || '#2C2824' },
    shoe: { ...d.shoe, color: o.ayak || '#3A2A20' },
    skin: o.ten, skinShade: o.tenG, hair: o.sac, top: o.ust || '#F1E6D2', scarf: o.fular || d.scarf, scarfDot: o.fularN || '#F4EAD2',
    eyes: { gap: 0.33, w: 0.18, h: 0.21, y: 0.05, lid: o.lid || 0 }, features: o.f, stance: o.durus || d.stance,
  });
  // Sevgi (elli beş dolayı, Necmi'nin yaşıtı): kısa kıvırcık kestane saç (kır tutam yok), mercan hırka, krem bluz, haki etek, halka küpe.
  H.CARDS[SV] = kadin(SV, 'Sevgi', "Necmi'nin karısı (yan karakter)", 1531, { renk: '#D9603F', golge: '#B84E33', ten: '#E7B994', tenG: '#CD9C78', sac: '#6B3A26', alt: '#6E7350', altG: '#585C40', bw: 0.9, gobek: 0.07, f: ['hairMessy', 'cardigan', 'earrings', 'skirt'] });
  // Anne (seksenlerinde, Necmi'nin annesi): beyaz oyalı yazma, kahve örgü hırka, koyu yeşil etek, baston. Kısa ve tıknaz, göz kapakları ağır.
  H.CARDS[AN] = kadin(AN, 'Anne', "Necmi'nin annesi (yan karakter)", 1533, { renk: '#7A5A40', golge: '#5F4530', ten: '#DDA684', tenG: '#C48D6B', sac: '#E6E1D8', alt: '#3E4A3A', altG: '#323C2F', bw: 0.96, gobek: 0.14, govde: 0.74, omuz: 0.6, kalca: 0.74, bacak: 0.34, lid: 0.32, boyun: 0.03, f: ['cardigan', 'skirt'], durus: { knee: 6 } });
  // Abla (altmışlarında, Necmi'den büyük): kızıla boyalı topuz, kedi gözlük, petrol elbise, hardal fular.
  H.CARDS[AB] = kadin(AB, 'Abla', "Necmi'nin ablası (yan karakter)", 1535, { renk: '#2F7F7A', golge: '#25655F', ten: '#E6B896', tenG: '#CC9E7C', sac: '#8E3A22', alt: '#2F7F7A', altG: '#25655F', bw: 0.88, gobek: 0.06, fular: '#D19A2E', fularN: '#8E3A22', f: ['bun', 'glassesCat', 'scarf', 'skirt'] });
}
const SC = { [NE]: 225, [SV]: 218, [AN]: 204, [AB]: 222 };
const X = { [AN]: 250, [SV]: 440, [AB]: 630, [NE]: 820 };
const KOP = { x: 330, y: 1570, k: 1 };            // Karabaş: Sevgi ile annenin önünde oturur (paçaların önünde)
const SAN = { cx: 1168, wl: 1446, L: 420 };        // sandal: kıyının dibinde, suda
const KAZIK = [935, 1508];
const ADA = { x: 1150, y: 902 };
const UFUK = 902, KIYI = 1466;

const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.12, open: 0, w: 0.9 },
  sevimli: { brow: 0.05, browTilt: -0.1, eye: 1.0, pupil: 0.95, curve: 0.34, open: 0, w: 0.9 },
  gulus: { brow: 0.05, browTilt: -0.12, eye: 0.72, pupil: 1, curve: 0.66, open: 0, w: 1.05, smileEyes: true },
  emin: { brow: -0.02, browTilt: 0.14, eye: 0.95, pupil: 1, curve: 0.16, open: 0, w: 0.9 },
  ters: { brow: -0.03, browTilt: 0.48, eye: 0.78, pupil: 1, curve: -0.3, open: 0, w: 0.85 },
  burun: { brow: 0.06, browTilt: 0.2, eye: 0.6, pupil: 1, curve: -0.18, open: 0, w: 0.8 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.02, open: 0, w: 0.8 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.1, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
};

const mixE = (A, B, u) => { const o = {}; for (const k of Object.keys(IF.notr)) o[k] = lerp(A[k] ?? 0, B[k] ?? 0, u); o.smileEyes = u < 0.5 ? A.smileEyes : B.smileEyes; return o; };

// ═══════════════════════════ Baş eklentileri (drawChar'dan SONRA) ═══════════════════════════
function basta(K, key, p, fn) {
  const c = H.eklem(key, p, 'head'), { ctx } = K;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate((p.head.tilt || 0) * Math.PI / 180); ctx.scale(p.s, p.s);
  fn(ctx); ctx.restore();
}
// Annenin yazması (beyaz, oyalı; 115'teki yazmanın aynısı, kahve-hardal oya)
function yazma(K, p) {
  basta(K, AN, p, ctx => {
    const w = 0.48, h = 0.5, lw = 0.05;
    ctx.beginPath();
    ctx.moveTo(0, -h * 1.2);
    ctx.bezierCurveTo(w * 1.05, -h * 1.24, w * 1.34, -h * 0.75, w * 1.3, -h * 0.1);
    ctx.quadraticCurveTo(w * 1.3, h * 0.6, w * 1.08, h * 1.0);
    ctx.quadraticCurveTo(w * 0.62, h * 1.32, 0, h * 1.34);
    ctx.quadraticCurveTo(-w * 0.62, h * 1.32, -w * 1.08, h * 1.0);
    ctx.quadraticCurveTo(-w * 1.3, h * 0.6, -w * 1.3, -h * 0.1);
    ctx.bezierCurveTo(-w * 1.34, -h * 0.75, -w * 1.05, -h * 1.24, 0, -h * 1.2);
    ctx.closePath();
    ctx.ellipse(0, h * 0.2, w * 0.8, h * 0.96, 0, 0, TAU, true);
    ctx.fillStyle = '#F4EFE3'; ctx.fill('evenodd'); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-w * 1.0, -h * 0.7); ctx.quadraticCurveTo(-w * 0.6, -h * 1.0, 0, -h * 1.05);
    ctx.lineWidth = lw * 0.45; ctx.strokeStyle = '#B9B2A2'; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, h * 0.2, w * 0.8, h * 0.96, 0, Math.PI * 1.17, Math.PI * 1.83);
    ctx.quadraticCurveTo(0, -h * 0.5, -w * 0.8 * Math.cos(Math.PI * 0.17), h * 0.2 - h * 0.96 * Math.sin(Math.PI * 0.17));
    ctx.fillStyle = '#E6E1D8'; ctx.fill(); ctx.lineWidth = lw * 0.5; ctx.strokeStyle = INK; ctx.stroke();
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * (1.08 + i * 0.084), x = w * 0.86 * Math.cos(a), y = h * 0.2 + h * 1.02 * Math.sin(a);
      ctx.beginPath(); ctx.arc(x, y, 0.032, 0, TAU); ctx.fillStyle = i % 2 ? PAL.mustard : '#8C5C36'; ctx.fill();
      ctx.lineWidth = lw * 0.35; ctx.strokeStyle = INK; ctx.stroke();
    }
    ctx.beginPath(); ctx.ellipse(w * 0.32, h * 1.3, 0.07, 0.055, 0.3, 0, TAU); ctx.fillStyle = '#F4EFE3'; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
  });
}
// Annenin yaşlılık çizgileri (göz altı ve ağız kenarı) — yalnız çizgi, ten değişmez
function kirisik(K, p) {
  basta(K, AN, p, ctx => {
    ctx.lineWidth = 0.022; ctx.strokeStyle = '#B07E5E'; ctx.lineCap = 'round';
    ctx.beginPath();
    for (const sx of [-1, 1]) { ctx.moveTo(sx * 0.3, 0.2); ctx.quadraticCurveTo(sx * 0.22, 0.25, sx * 0.13, 0.21); ctx.moveTo(sx * 0.24, 0.36); ctx.quadraticCurveTo(sx * 0.27, 0.44, sx * 0.22, 0.5); }
    ctx.stroke();
  });
}

// ═══════════════════════════ Nesneler ═══════════════════════════
// Kürek: G tutuş noktası, a açı (0 = dik, pala aşağıda). Pala ucu tutuşun 200 px altında, sap ucu 230 px üstünde.
function kurek(K, G, a = 0, k = 1) {
  const { ctx } = K; ctx.save(); ctx.translate(G[0], G[1]); ctx.rotate(-a); ctx.scale(k, k);
  K.rect(-9, -232, 18, 352, '#C48C52', LW * 0.7, 8);
  K.rect(-12, -240, 24, 40, '#86592E', LW * 0.6, 8);                     // sap ucu (tutamak)
  ctx.beginPath(); ctx.moveTo(-10, 100); ctx.quadraticCurveTo(-30, 140, -26, 190); ctx.quadraticCurveTo(0, 210, 26, 190); ctx.quadraticCurveTo(30, 140, 10, 100); ctx.closePath(); K.fs('#A8743F', LW * 0.7);
  K.line(0, 112, 0, 190, 4, '#86592E');
  ctx.restore();
}
// Baston (annenin sol elinde): üst kıvrım elde, uç kumda
function baston(K, el, uc) {
  const { ctx } = K;
  K.line(el[0], el[1], uc[0], uc[1], 16, INK); K.line(el[0], el[1], uc[0], uc[1], 9, '#7A4E2E');
  ctx.beginPath(); ctx.arc(el[0] + 18, el[1] - 4, 18, Math.PI, Math.PI * 1.9); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#7A4E2E'; ctx.stroke();
}
// Yelpaze (ablanın sağ elinde): el noktasından yukarı açılır; ac 0 kapalı, 1 açık; a açı
function yelpaze(K, el, ac = 1, a = 0) {
  const { ctx } = K; ctx.save(); ctx.translate(el[0], el[1]); ctx.rotate(a);
  const ya = 0.15 + 0.6 * ac;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 86, -Math.PI / 2 - ya, -Math.PI / 2 + ya); ctx.closePath(); K.fs('#D9603F', LW * 0.6);
  ctx.beginPath(); ctx.arc(0, 0, 86, -Math.PI / 2 - ya, -Math.PI / 2 + ya); ctx.arc(0, 0, 62, -Math.PI / 2 + ya, -Math.PI / 2 - ya, true); ctx.closePath(); K.fs('#F4EDE0', 0);
  for (let i = -3; i <= 3; i++) { const q = -Math.PI / 2 + ya * i / 3; K.line(0, 0, Math.cos(q) * 84, Math.sin(q) * 84, 2.5, '#8E3A22'); }
  ctx.restore();
}

// Karabaş (Kangal): oturur, yandan. [x, y] ön patilerin yere bastığı nokta. o = { yon (±1, −1..1 arası dönüş), kuyruk (açı),
// kulak (0 düşük, 1 dik), hirla (0..1), dil (0..1), geri (0..1: dalgadan kaçış), pati (0..1: ön pati kalkık), bak: [x, y] baş eğimi }
const KB = { gov: '#D8B482', golge: '#BF9A66', maske: '#2C2420', tasma: '#C2412F' };
function kopek(K, [x, y], o = {}) {
  const { ctx } = K, { yon = 1, k = 1, kuyruk = 0, kulak = 0.5, hirla = 0, dil = 0, geri = 0, pati = 0, bas = 0 } = o;
  ctx.save(); ctx.translate(x - 30 * geri * Math.sign(yon || 1), y); ctx.scale(k * (Math.abs(yon) < 0.12 ? 0.12 * Math.sign(yon || 1) : yon), k);
  const lw = LW * 0.8;
  // kuyruk: sırtın üstünde kıvrık (döngü: sallanır)
  ctx.save(); ctx.translate(-112, -112); ctx.rotate(kuyruk);
  ctx.beginPath(); ctx.moveTo(0, 18); ctx.bezierCurveTo(-30, -6, -26, -58, 10, -60); ctx.bezierCurveTo(36, -60, 40, -30, 22, -20);
  ctx.lineWidth = 30 + 2 * lw; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 30; ctx.strokeStyle = KB.gov; ctx.stroke();
  ctx.beginPath(); ctx.arc(22, -20, 8, 0, TAU); ctx.fillStyle = KB.maske; ctx.fill();
  ctx.restore();
  // arka kalça ve arka pati
  K.ell(-66, -8, 46, 13, KB.golge, lw);
  K.ell(-62, -70, 66, 64, KB.gov, lw);
  // gövde (göğüs yukarıda, arkaya yaslı)
  ctx.beginPath(); ctx.moveTo(-110, -60); ctx.quadraticCurveTo(-118, -150, -40, -196); ctx.quadraticCurveTo(10, -222, 44, -186);
  ctx.quadraticCurveTo(66, -140, 46, -70); ctx.quadraticCurveTo(10, -30, -60, -20); ctx.closePath(); K.fs(KB.gov, lw);
  ctx.beginPath(); ctx.moveTo(30, -170); ctx.quadraticCurveTo(52, -130, 40, -84); ctx.lineWidth = 3; ctx.strokeStyle = KB.golge; ctx.stroke();
  // ön bacaklar (pati kalkabilir)
  const pk = 34 * pati;
  K.rect(-4, -120, 30, 116, KB.golge, lw, 12); K.ell(14, -6, 26, 12, KB.golge, lw);
  ctx.save(); ctx.translate(36, -120); ctx.rotate(-0.5 * pati); K.rect(-14, 0, 30, 116 - pk * 0.6, KB.gov, lw, 12); K.ell(8, 114 - pk * 0.6, 26, 12, KB.gov, lw); ctx.restore();
  // tasma
  K.rect(-10, -206, 70, 18, KB.tasma, LW * 0.6, 8); K.circ(30, -184, 7, PAL.mustard, 3);
  // baş (boyun noktası etrafında eğilir)
  ctx.save(); ctx.translate(26, -214); ctx.rotate(bas);
  // kulak (arka)
  K.ell(26, -22, 52, 42, KB.gov, lw);                                // kafatası
  ctx.beginPath(); ctx.moveTo(46, -10); ctx.quadraticCurveTo(104, -22, 122, -2); ctx.quadraticCurveTo(126, 26, 84, 30); ctx.quadraticCurveTo(46, 32, 38, 12); ctx.closePath(); K.fs(KB.maske, lw);   // kara maske (uzun burun)
  K.circ(120, -4, 10, '#14100E', 0);
  // ağız: hırlama → üst dudak kalkar, dişler görünür, burun kırışır
  if (hirla > 0.3) {
    ctx.beginPath(); ctx.moveTo(60, 22); ctx.lineTo(96, 18 - 8 * hirla); ctx.lineTo(96, 26); ctx.lineTo(60, 28); ctx.closePath(); ctx.fillStyle = '#F7F1E4'; ctx.fill();
    for (let i = 0; i < 4; i++) K.line(64 + i * 9, 21 - 2 * hirla, 64 + i * 9, 27, 2, '#B9B2A2');
    for (let i = 0; i < 3; i++) K.line(64 + i * 10, -10 - i * 2, 70 + i * 10, -16 - i * 2, 3 * hirla, '#5A4A40');
  }
  if (dil > 0.02) { K.ell(78, 34 + 10 * dil, 11, 16 * dil, '#E07A7A', 3); }
  // göz (hırlarken kısılır), kaş
  K.ell(52, -30, 7, 7 * (1 - 0.5 * hirla), INK, 0); K.circ(54, -32, 2, '#FFFFFF', 0);
  K.line(42, -44 + 6 * hirla, 62, -42 - 4 * hirla, 4, KB.maske);
  // kulak (öne düşen, kara): kulak 1 → dik, hırlarken geriye yatar
  const ka = lerp(0.35, -0.55, kulak) + 0.9 * hirla;
  ctx.save(); ctx.translate(8, -46); ctx.rotate(ka);
  ctx.beginPath(); ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-26, 34, -8, 62); ctx.quadraticCurveTo(10, 52, 14, 0); ctx.closePath(); K.fs(KB.maske, lw);
  ctx.restore();
  ctx.restore();
  ctx.restore();
}
// Karabaş'ın baş noktası (dünya) — bakış ve altyazı için
const kopekBas = (o = {}) => [KOP.x + (o.yon ?? 1) * 76 * KOP.k - 30 * (o.geri || 0), KOP.y - 236 * KOP.k];

// Sandal (3/4, burnu solda): iki oturak açıkça görünür. Dönen: oturakların dünya üst orta noktaları.
function sandal(K, t, { cx, wl, L } = SAN) {
  const { ctx } = K, by = 3.5 * Math.sin(TAU * t / 2.8), rl = 0.012 * Math.sin(TAU * t / 2.8 + 0.8);
  ctx.save(); ctx.translate(cx, wl + by); ctx.rotate(rl);
  const h = L / 2;
  // gövde dış yüzü
  ctx.beginPath(); ctx.moveTo(-h, -112); ctx.quadraticCurveTo(-h + 30, -40, -h + 120, 20); ctx.lineTo(h - 30, 20); ctx.quadraticCurveTo(h, 0, h, -96);
  ctx.quadraticCurveTo(0, -70, -h, -112); ctx.closePath(); K.fs('#C2703A', LW);
  ctx.save(); ctx.clip();
  ctx.fillStyle = '#F4EDE0'; ctx.beginPath(); ctx.moveTo(-h, -112); ctx.quadraticCurveTo(0, -70, h, -96); ctx.lineTo(h, -72); ctx.quadraticCurveTo(0, -46, -h, -86); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2F7F7A'; ctx.beginPath(); ctx.moveTo(-h, -86); ctx.quadraticCurveTo(0, -46, h, -72); ctx.lineTo(h, -60); ctx.quadraticCurveTo(0, -34, -h, -72); ctx.closePath(); ctx.fill();
  for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-h + 40, -40 + i * 18); ctx.quadraticCurveTo(0, -24 + i * 18, h, -40 + i * 18); ctx.lineWidth = 3; ctx.strokeStyle = '#A45C2E'; ctx.stroke(); }
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(-h, -112); ctx.quadraticCurveTo(-h + 30, -40, -h + 120, 20); ctx.lineTo(h - 30, 20); ctx.quadraticCurveTo(h, 0, h, -96); ctx.quadraticCurveTo(0, -70, -h, -112); ctx.closePath(); K.fs(null, LW);
  // iç (üstten görünen ağız): arka kenar + iç taban
  ctx.beginPath(); ctx.moveTo(-h, -112); ctx.quadraticCurveTo(-h * 0.2, -176, h, -96); ctx.quadraticCurveTo(0, -70, -h, -112); ctx.closePath(); K.fs('#8A5A32', LW * 0.8);
  ctx.beginPath(); ctx.moveTo(-h + 12, -112); ctx.quadraticCurveTo(-h * 0.2, -168, h - 10, -98); ctx.lineWidth = 9; ctx.strokeStyle = '#C48C52'; ctx.stroke();
  // iki oturak (enine tahta) — biri burna yakın, biri kıça yakın
  const OT = [-0.3, 0.32].map(u => {
    const x = u * h * 2;
    const yArka = -112 + ((x + h) / (2 * h)) * 16 - 64 * Math.sin(Math.PI * (x + h) / (2 * h)) * 0.95, yOn = -112 + ((x + h) / (2 * h)) * 16 - 26 * Math.sin(Math.PI * (x + h) / (2 * h));
    ctx.beginPath(); ctx.moveTo(x - 22, yArka + 4); ctx.lineTo(x + 22, yArka); ctx.lineTo(x + 26, yOn + 2); ctx.lineTo(x - 18, yOn + 6); ctx.closePath(); K.fs('#E2B47A', LW * 0.7);
    K.line(x - 20, (yArka + yOn) / 2 + 4, x + 24, (yArka + yOn) / 2, 3, '#C48C52');
    return [x, (yArka + yOn) / 2];
  });
  // ıskarmozlar
  for (const [x] of OT) { const yr = -112 + ((x + h) / (2 * h)) * 16 - 26 * Math.sin(Math.PI * (x + h) / (2 * h)); K.rect(x + 34, yr - 20, 10, 20, '#5A5F5A', 3, 3); }
  // pruva halkası
  K.circ(-h + 14, -104, 9, null, 4);
  ctx.restore();
  const cos = Math.cos(rl), sin = Math.sin(rl);
  return OT.map(([x, y]) => [cx + x * cos - y * sin, wl + by + x * sin + y * cos]);
}

// ═══════════════════════════ Mekân: göl kıyısı, bayram sabahı ═══════════════════════════
const GOK = '#BFDCD6', SU = '#5FA39A', SU2 = '#4E8F86', KUM = '#E3C99A', KUM2 = '#D2B582';
function martı(K, x, y, t, k = 1, ph = 0) {
  const { ctx } = K, a = 0.5 * Math.sin(TAU * (t * 1.6 + ph));
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.moveTo(-34, -10 * a - 4); ctx.quadraticCurveTo(-16, -18 - 8 * a, 0, 0); ctx.quadraticCurveTo(16, -18 - 8 * a, 34, -10 * a - 4);
  ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = '#FBF6EC'; ctx.stroke();
  ctx.restore();
}
function bulut(K, x, y, k) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.moveTo(-100, 26); ctx.bezierCurveTo(-136, 26, -132, -22, -86, -18); ctx.bezierCurveTo(-76, -64, -6, -68, 6, -30); ctx.bezierCurveTo(40, -58, 100, -34, 88, -2); ctx.bezierCurveTo(124, 2, 120, 26, 92, 26); ctx.closePath();
  ctx.fillStyle = '#F4F1E6'; ctx.fill(); ctx.restore();
}
function ada(K, t) {
  const { ctx } = K, { x, y } = ADA;
  // tepe ve kumsal
  ctx.beginPath(); ctx.moveTo(x - 220, y + 4); ctx.quadraticCurveTo(x - 150, y - 70, x - 30, y - 74); ctx.quadraticCurveTo(x + 110, y - 86, x + 200, y + 4); ctx.closePath(); K.fs('#6F9A55', LW * 0.7);
  ctx.beginPath(); ctx.moveTo(x - 220, y + 4); ctx.quadraticCurveTo(x, y - 18, x + 200, y + 4); ctx.closePath(); K.fs(KUM, LW * 0.5);
  // selviler
  for (const [dx, h] of [[-130, 120], [-104, 92], [130, 104]]) { ctx.beginPath(); ctx.moveTo(x + dx, y - 40 - h); ctx.quadraticCurveTo(x + dx + 20, y - 60, x + dx, y - 34); ctx.quadraticCurveTo(x + dx - 20, y - 60, x + dx, y - 40 - h); ctx.closePath(); K.fs('#3F6E4A', LW * 0.5); }
  // yazlık: beyaz duvar, kiremit çatı, mavi panjur, küçük iskele
  K.rect(x - 52, y - 102, 108, 66, '#F7F2E6', LW * 0.6, 3);
  K.poly([[x - 66, y - 100], [x + 2, y - 146], [x + 70, y - 100]], '#C2412F', LW * 0.6);
  K.rect(x - 36, y - 88, 24, 24, '#4E8F86', 3, 2); K.rect(x + 18, y - 88, 24, 24, '#4E8F86', 3, 2); K.rect(x - 6, y - 74, 20, 38, '#8C5C36', 3, 2);
  K.rect(x + 60, y - 10, 90, 10, '#8C5C36', 3, 2); for (const dx of [70, 100, 140]) K.line(x + dx, y, x + dx, y + 14, 4, '#5A3A22');
  // yansıma (döngü: kıpırdar)
  ctx.save(); ctx.globalAlpha = 0.35;
  for (let i = 0; i < 4; i++) { const w = 160 - i * 30, o = 8 * Math.sin(TAU * (t / 2.2 + i * 0.3)); K.line(x - w / 2 + o, y + 14 + i * 10, x + w / 2 + o, y + 14 + i * 10, 4, '#3F6E4A'); }
  ctx.restore();
}
function gol(K, t) {
  const { ctx } = K;
  ctx.fillStyle = GOK; ctx.fillRect(-900, -600, 3200, UFUK + 600);
  // bulutlar (döngü 1: kayar)
  for (let i = 0; i < 4; i++) { const xx = -600 + ((i * 640 + t * (9 + i * 3)) % 2700); bulut(K, xx, 520 + (i % 2) * 120 + i * 18, 0.9 - (i % 3) * 0.15); }
  // uzak tepeler
  ctx.beginPath(); ctx.moveTo(-900, UFUK); ctx.quadraticCurveTo(-500, UFUK - 120, -100, UFUK - 50); ctx.quadraticCurveTo(250, UFUK - 140, 640, UFUK - 60); ctx.quadraticCurveTo(900, UFUK - 30, 1000, UFUK - 26);
  ctx.quadraticCurveTo(1600, UFUK - 110, 2300, UFUK - 40); ctx.lineTo(2300, UFUK); ctx.closePath(); K.fs('#9DBDAE', LW * 0.5);
  // göl
  ctx.fillStyle = SU; ctx.fillRect(-900, UFUK, 3200, KIYI - UFUK + 60);
  ada(K, t);
  // su pırıltıları (döngü 2: akar)
  ctx.save(); ctx.globalAlpha = 0.55;
  for (let i = 0; i < 26; i++) {
    const r = H.mulberry32(500 + i), yy = UFUK + 30 + r() * (KIYI - UFUK - 70), w = 30 + 60 * ((yy - UFUK) / (KIYI - UFUK)), x0 = -700 + r() * 2600;
    const xx = x0 + 22 * Math.sin(TAU * (t / (3 + r() * 2) + r()));
    K.line(xx, yy, xx + w, yy, 4 + 3 * ((yy - UFUK) / (KIYI - UFUK)), '#9FD0C6');
  }
  ctx.restore();
  // martılar (döngü 3)
  for (let i = 0; i < 2; i++) { const xx = -300 + ((t * (34 + i * 10) + i * 900) % 2200); martı(K, xx, 640 + i * 90 + 14 * Math.sin(t * 0.8 + i), t, 0.9 - i * 0.2, i * 0.37); }
}
// kıyı şeridi ve kum (sandaldan sonra çizilir: sandalın suyun altındaki kısmını örter)
function kiyi(K, t, { dalga = 0 } = {}) {
  const { ctx } = K;
  // sandalın önündeki su (su çizgisi)
  ctx.fillStyle = SU; ctx.beginPath(); ctx.moveTo(SAN.cx - SAN.L / 2 - 40, SAN.wl + 2 + 3.5 * Math.sin(TAU * t / 2.8));
  for (let x = SAN.cx - SAN.L / 2 - 40; x <= SAN.cx + SAN.L / 2 + 60; x += 20) ctx.lineTo(x, SAN.wl + 2 + 3.5 * Math.sin(TAU * t / 2.8) + 4 * Math.sin(x / 40 + t * 2));
  ctx.lineTo(SAN.cx + SAN.L / 2 + 60, KIYI + 20); ctx.lineTo(SAN.cx - SAN.L / 2 - 40, KIYI + 20); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.globalAlpha = 0.6; for (let i = 0; i < 4; i++) { const xx = SAN.cx - 200 + i * 120 + 14 * Math.sin(t * 1.3 + i); K.line(xx, SAN.wl + 8, xx + 60, SAN.wl + 8, 4, '#9FD0C6'); } ctx.restore();
  // kum
  const kenar = x => KIYI + 8 * Math.sin(x / 90) + 5 * Math.sin(x / 37 + 1.3);
  ctx.beginPath(); ctx.moveTo(-900, kenar(-900)); for (let x = -900; x <= 2300; x += 20) ctx.lineTo(x, kenar(x)); ctx.lineTo(2300, 2400); ctx.lineTo(-900, 2400); ctx.closePath(); K.fs(KUM, LW * 0.7);
  // köpük (döngü: kıyıya vurup çekilir)
  const ko = 6 + 6 * Math.sin(TAU * t / 3.1);
  ctx.beginPath(); for (let x = -900; x <= 2300; x += 20) { const y = kenar(x) + ko; x === -900 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
  ctx.lineWidth = 6; ctx.strokeStyle = '#F4F7F2'; ctx.stroke();
  // dalga dili (r2: Karabaş'ın patilerine kadar gelir)
  if (dalga > 0.01) {
    const yU = KIYI + 6 + 170 * dalga, x0 = KOP.x - 200, x1 = KOP.x + 230;
    ctx.beginPath(); ctx.moveTo(x0, kenar(x0) + 2);
    ctx.bezierCurveTo(x0 + 40, yU, x1 - 40, yU + 6, x1, kenar(x1) + 2); ctx.closePath();
    ctx.fillStyle = SU; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x0 + 20, kenar(x0) + 8); ctx.bezierCurveTo(x0 + 50, yU + 2, x1 - 50, yU + 8, x1 - 20, kenar(x1) + 8);
    ctx.lineWidth = 7; ctx.strokeStyle = '#F4F7F2'; ctx.stroke();
  }
  // kum dokusu: çakıllar, deniz kabukları, sazlar (kenarlarda)
  const r = H.mulberry32(77);
  for (let i = 0; i < 40; i++) { const x = -500 + r() * 2400, y = KIYI + 60 + r() * 420; K.ell(x, y, 8 + r() * 10, 5 + r() * 5, r() < 0.5 ? KUM2 : '#C9AE84', 0); }
  for (const [x, y] of [[180, 1640], [700, 1680], [1040, 1610], [560, 1760]]) { K.ell(x, y, 22, 11, '#B8A888', LW * 0.5); }
  for (const [x, s] of [[-40, 1], [1420, -1]]) for (let i = 0; i < 6; i++) { const a = s * (0.25 - i * 0.1) + 0.04 * Math.sin(TAU * t / 2.6 + i); K.line(x + i * 18 * s, 1540, x + i * 18 * s + Math.sin(a) * 230, 1540 - Math.cos(a) * 230, 9, '#6F8A4A'); }
  // kazık ve halat
  K.rect(KAZIK[0] - 13, KAZIK[1] - 96, 26, 100, '#7A4E2E', LW * 0.7, 6);
  const by = 3.5 * Math.sin(TAU * t / 2.8);
  ctx.beginPath(); ctx.moveTo(KAZIK[0] + 6, KAZIK[1] - 78); ctx.quadraticCurveTo(KAZIK[0] + 30, KAZIK[1] - 50 + by, SAN.cx - SAN.L / 2 + 14, SAN.wl - 104 + by);
  ctx.lineWidth = 6; ctx.strokeStyle = '#D9C79E'; ctx.stroke();
}
// ön plan: çakıl sırası ve iskele başı tahtası (en altta, UI bölgesinde yalnız zemin)
function onPlan(K) {
  K.rect(-120, 1780, 1600, 60, '#C9AE84', 0, 10);
  for (let i = 0; i < 9; i++) K.ell(-40 + i * 170, 1800 + (i % 2) * 18, 46, 20, '#B8A888', LW * 0.5);
}

// ═══════════════════════════ Sayaç (sözsüz) ═══════════════════════════
function sayac(K, t, t1, y, dur = 10) {
  const t0 = t1 - dur;
  if (t < t0 - 0.05 || t >= t1) return;
  const { ctx } = K, inU = H.spring(t - (t0 - 0.05), H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, t1 - 0.3, 0.3));
  const left = Math.max(0, t1 - t), n = Math.min(dur, Math.ceil(left - 1e-6)), since = 1 - (left % 1 || 1);
  const pulse = 1 + 0.16 * (1 - ease.enter(clamp01(since / 0.35))), hot = n <= 3, r = 46;
  ctx.font = '900 50px Rubik'; const bw = ctx.measureText('SEN DE DÜŞÜN!').width + 44, tw = bw + 2 * r + 24, x0 = 505 - tw / 2;
  ctx.save(); ctx.translate(505, y); ctx.scale(inU * out, inU * out); ctx.translate(-505, -y);
  K.rect(x0 + 6, y - 30 + 7, bw, 60, INK, 0, 30); K.rect(x0, y - 30, bw, 60, PAL.mustard, LW, 30);
  K.text('SEN DE DÜŞÜN!', x0 + bw / 2, y + 18, 50, INK, 900);
  const cx = x0 + bw + 24 + r;
  K.circ(cx + 5, y + 7, r, INK, 0); K.circ(cx, y, r, PAL.paper, LW);
  ctx.beginPath(); ctx.moveTo(cx, y); ctx.arc(cx, y, r - 9, -Math.PI / 2, -Math.PI / 2 + TAU * (left / dur)); ctx.closePath();
  ctx.fillStyle = hot ? PAL.coral : PAL.mustard; ctx.fill();
  K.circ(cx, y, r * 0.72, PAL.paper, LW * 0.8);
  ctx.save(); ctx.translate(cx, y); ctx.scale(pulse, pulse); K.text(String(Math.max(n, 0)), 0, 18, 50, hot ? PAL.red : INK, 900); ctx.restore();
  ctx.restore();
}

// ═══════════════════════════ build ═══════════════════════════
const kam = ([wx, wy], [sx, sy], z) => [z, Math.round(wx - (sx - 540) / z), Math.round(wy - (sy - 960) / z)];
const kisiP = (key, o = {}) => H.kisi(key, { x: X[key], y: 1500, s: SC[key], ...POZ.dur, ...o });
const BAS = {}; for (const k of [NE, SV, AN, AB]) BAS[k] = H.eklem(k, kisiP(k), 'head');
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    k1: T('k1'), adadaki: T('k1:3'), k1s: T('k1>'),
    k2: T('k2'), ben: T('k2:0'), sevgi: T('k2:2'), annem: T('k2:3'), ablam: T('k2:4'), karabas: T('k2:6'), k2s: T('k2>'),
    r1: T('r1'), iki: T('r1:3'), kisi: T('r1:4'), kopek: T('r1:6'), r1s: T('r1>'),
    s1: T('s1'), kurek: T('s1:0'), sNecmi: T('s1:3'), sBen: T('s1:5'), s1s: T('s1>'),
    r2: T('r2'), r2s: T('r2>'),
    r3: T('r3'), r3Sevgi: T('r3:2'), r3Anne: T('r3:3'), r3Kavga: T('r3:7'), r3s: T('r3>'),
    r4: T('r4'), kiyi: T('r4:0'), ada: T('r4:1'), sandal: T('r4:4'), r4s: T('r4>'),
    r5: T('r5'), r5Abla: T('r5:3'), r5Kavga: T('r5:6'), r5s: T('r5>'),
    r6: T('r6'), r6Anne: T('r6:1'), r6s: T('r6>'),
    r7: T('r7'), r7Sevgi: T('r7:0'), r7Havla: T('r7:7'), r7s: T('r7>'),
    q1: T('q1'), qKopek: T('q1:3'), qAdaya: T('q1:6'), qNasil: T('q1:7'), q1s: T('q1>'),
  };
  tm.kes = { sandal: tm.r1 - 0.3, sevgi: tm.kopek - 0.14, kopek: tm.r2 - 0.3, anne: tm.r3 - 0.35, genis: tm.r4 - 0.25, abla: tm.r5 - 0.3, hirla: tm.r6 - 0.3, soru: tm.q1 - 0.3, sayac: cd0, sayac2: cd0 + 5 };
  tm.isaret = 0.3;                                       // kare 0'dan sonra Necmi adayı gösterir
  tm.dalga = tm.r2 + 0.35;                                // dalga Karabaş'ın patilerine gelir
  tm.martiKon = tm.kes.sayac2 + 1.4;                      // sayaç 2: martı sandalın kıçına konar
  const KAM = {
    kanca: kam([765, BAS[NE][1]], [540, 1000], 0.84),
    sandal: kam([1000, BAS[NE][1]], [540, 870], 1.24),
    sevgi: kam([X[SV] - 40, BAS[SV][1]], [600, 780], 1.22),
    kopek: kam([KOP.x + 60, KOP.y - 236], [540, 1015], 1.1),
    anne: kam([(X[AN] + X[SV]) / 2, (BAS[AN][1] + BAS[SV][1]) / 2], [540, 850], 1.42),
    genis: kam([765, BAS[NE][1]], [540, 985], 0.86),
    abla: kam([(X[SV] + X[AB]) / 2, (BAS[SV][1] + BAS[AB][1]) / 2], [540, 850], 1.42),
    hirla: kam([(X[AN] + X[SV]) / 2 - 20, BAS[AN][1]], [540, 745], 1.22),
    soru: kam([X[NE], BAS[NE][1]], [430, 880], 1.4),
    sayac: kam([765, BAS[NE][1]], [540, 1000], 0.84),
    sayac2: kam([1085, BAS[NE][1]], [540, 870], 1.26),
  };
  const film = H.sahneler([
    { id: 'kanca', t0: 0, cam: [[0, ...KAM.kanca], [tm.k2, 0.86, KAM.kanca[1] + 4, KAM.kanca[2] - 6], [tm.kes.sandal - 0.1, 0.89, KAM.kanca[1] + 10, KAM.kanca[2] - 12]] },
    { id: 'sandal', t0: tm.kes.sandal, cam: [[0, ...KAM.sandal], [tm.kes.sevgi - 0.1, 1.29, KAM.sandal[1] + 10, KAM.sandal[2]]] },
    { id: 'sevgi', t0: tm.kes.sevgi, cam: [[0, ...KAM.sevgi], [tm.kes.kopek - 0.1, 1.26, KAM.sevgi[1] + 4, KAM.sevgi[2] - 4]] },
    { id: 'kopek', t0: tm.kes.kopek, cam: [[0, ...KAM.kopek], [tm.kes.anne - 0.1, 1.12, KAM.kopek[1], KAM.kopek[2]]] },
    { id: 'anne', t0: tm.kes.anne, cam: [[0, ...KAM.anne], [tm.kes.genis - 0.1, 1.45, KAM.anne[1], KAM.anne[2] - 4]] },
    { id: 'genis', t0: tm.kes.genis, cam: [[0, ...KAM.genis], [tm.kes.abla - 0.1, 0.88, KAM.genis[1] + 6, KAM.genis[2]]] },
    { id: 'abla', t0: tm.kes.abla, cam: [[0, ...KAM.abla], [tm.kes.hirla - 0.1, 1.45, KAM.abla[1], KAM.abla[2] - 4]] },
    { id: 'hirla', t0: tm.kes.hirla, cam: [[0, ...KAM.hirla], [tm.r7, 1.33, KAM.hirla[1] + 6, KAM.hirla[2] + 10], [tm.kes.soru - 0.1, 1.36, KAM.hirla[1] + 10, KAM.hirla[2] + 16]] },
    { id: 'soru', t0: tm.kes.soru, cam: [[0, ...KAM.soru]] },
    { id: 'sayac', t0: tm.kes.sayac, cam: [[0, ...KAM.sayac]] },
    { id: 'sayac2', t0: tm.kes.sayac2, cam: [[0, ...KAM.sayac2]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...KAM.soru]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/zoom|aynı hedef|sert kesme sayısı/.test(w)) console.error('sahne uyarısı: ' + w);
  // Dudak: s1 Sevgi, geri kalan her şey Necmi (anlatıcı ve sahnede)
  const KIM = id => id === 's1' ? SV : NE;
  const tlD = { ...tl, lines: tl.lines.map(l => ({ ...l, who: KIM(l.id) })) };
  // Altyazı: aynı planda ardışık repliklerde balon tutulur ve sert değişir; kesmede balon kesmeyle biter (133 düzeni)
  const kesL = film.kesmeler, L = tl.lines;
  const cap = L.map((l, i) => {
    const nx = L[i + 1], dogal = Math.max(l.t1 + 0.3, l.t0 + 1.25), ns = nx ? nx.t0 - 0.04 : 1e9;
    const kesme = kesL.find(c => c > l.t0 + 0.1 && c < Math.min(ns, dogal) + 0.6);
    let son, tut = false;
    if (kesme !== undefined) son = Math.min(kesme, ns);
    else if (ns - dogal < 1.0) { son = ns; tut = true; }
    else son = Math.min(dogal, ns);
    return { line: { ...l, who: KIM(l.id) }, a: l.t0 - 0.04, son, tut };
  });
  cap.forEach((c, i) => { c.sert = i > 0 && cap[i - 1].tut; c.kesik = kesL.some(k => Math.abs(k - c.son) < 1e-6); });
  return { tm, film, tlD, cap, tlA: { ...tl, lines: [] }, KAM };
}

function altyazi(K, S, t, cam, heads, y) {
  const c = S.cap.find(q => t >= q.a && t < q.son); if (!c) return;
  const l = c.line, txt = l.text;
  const age = c.sert ? 9 : t - c.a, left = c.tut || c.kesik ? 9 : c.son - t;
  let hd = heads[l.who] && H.toScreen(cam, heads[l.who]);
  // konuşan kadraj dışındaysa (Necmi anlatır) balon kuyruksuz: kuyruk kadrajdaki birini konuşuyor gibi göstermesin
  if (hd) hd = hd[1] < 0 || hd[1] > 1250 || hd[0] < 60 || hd[0] > 1020 ? null : hd;
  H.caption(K, { line: l, text: txt, age, left }, { y, head: hd, ...(txt.length > 56 ? { size: 44, maxW: 860 } : {}) });
}

// ═══════════════════════════ draw ═══════════════════════════
function itme(cam, u, z, ax, ay) {
  const z0 = cam.zoom, z1 = z0 * (1 + z * u), wx = cam.cx + (ax - 540) / z0, wy = cam.cy + (ay - 960) / z0;
  cam.zoom = z1; cam.cx = wx - (ax - 540) / z1; cam.cy = wy - (ay - 960) / z1;
}
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.006,
  kamera(cam, t, B) {
    const { tm } = S, id = B.sc.id;
    if (id === 'sayac') itme(cam, clamp01((t - tm.kes.sayac) / 5), 0.05, 540, 1000);
    if (id === 'sayac2') itme(cam, clamp01((t - tm.kes.sayac2) / 5), 0.05, 560, 980);
    if (id === 'soru') itme(cam, clamp01((t - tm.kes.soru) / 4.8), 0.04, 420, 900);
    if (id === 'buldum') itme(cam, clamp01((t - tm.buldum) / 10), 0.1, 420, 900);
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    // iki oturak: "iki" ve "kişi"de 1 ve 2 (yalnız sandal planında; yeri sabit)
    if (id === 'sandal' && B.otur) {
      const [a, b] = B.otur.map(p => B.ekr([p[0], p[1] - 70]));
      H.tag(K, t, tm.iki - 0.04, tm.kes.sevgi - 0.25, [Math.round(a[0]), Math.round(a[1])], '1', PAL.mustard, INK, 56);
      H.tag(K, t, tm.kisi - 0.04, tm.kes.sevgi - 0.25, [Math.round(b[0]), Math.round(b[1])], '2', PAL.mustard, INK, 56);
    }
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    if (t < tm.end) altyazi(K, S, t, B.cam, B.heads, 1330);
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
  kuyruksuz: () => false,
});

// ——— Tek mekân: göl kıyısı. Soldan sağa: anne, (önde Karabaş), Sevgi, abla, Necmi, kazık, sandal ———
const bakF = (h, q, kx = 380, ky = 420) => [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / kx)), Math.max(-0.3, Math.min(0.4, (q[1] - h[1]) / ky))];
function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tlD;
  const sayacta = id === 'sayac' || id === 'sayac2';
  const KAMERA = [0, 0.02];
  gol(K, t);
  const otur = sandal(K, t);
  B.otur = otur; B.halka = null;
  const dalga = id === 'kopek' ? pIn(t, tm.dalga, tm.dalga + 0.9, 0.42, 0.6) : 0;
  kiyi(K, t, { dalga });

  // ——— konuşma bakışı: dinleyenler konuşana bakar ———
  const konusan = t >= tm.s1 - 0.1 && t < tm.s1s + 0.2 ? SV : NE;
  const KB_BAS = kopekBas();

  // ——— Anne: sol elinde baston ———
  const ap = kisiP(AN, { expr: IF.sevimli, head: { tilt: 0, look: bakF(BAS[AN], BAS[NE]) } });
  const aO = { heads, sessiz: true };
  // ——— Sevgi: sağ elinde kürek ———
  const sp = kisiP(SV, { expr: IF.sevimli, head: { tilt: 0, look: bakF(BAS[SV], BAS[NE]) } });
  const sO = { heads };
  // ——— Abla: sol elinde yelpaze (kapalı) ———
  const bp = kisiP(AB, { expr: IF.sevimli, head: { tilt: 0, look: bakF(BAS[AB], BAS[NE]) } });
  const bO = { heads, sessiz: true };
  // ——— Necmi: sol elinde kürek; sağ eliyle gösterir ———
  const np = kisiP(NE, { expr: IF.sevimli, head: { tilt: 0, look: KAMERA } });
  const nO = { heads };
  // ——— Karabaş ———
  const ko = { yon: 1, kuyruk: 0.18 * Math.sin(TAU * t / 0.9), kulak: 0.5, hirla: 0, dil: 0.7, geri: 0, pati: 0, bas: 0 };

  // Kürek tutuşları (dinlenme): Sevgi sağda, Necmi solda; pala kumda
  let sKurek = { G: [X[SV] + 74, 1318], a: 0 }, nKurek = { G: [X[NE] - 76, 1314], a: 0 };
  let ablaFan = { ac: 0, a: 0.15 }, bastonUc = [X[AN] - 96, 1506];

  // ═══ 1. Kanca: Necmi adayı gösterir, adları sayarken her kişiye bakar ═══
  if (id === 'kanca') {
    const g = pIn(t, tm.isaret, tm.k2 - 0.1, 0.3, 0.35);
    if (g > 0.01) { nO.R = [kar(H.elYeri(NE, np, 'R', 'asagi'), [X[NE] + 150, 1090], g), g, 'B']; np.head.look = kar(KAMERA, bakF(BAS[NE], [ADA.x, ADA.y - 60]), g); }
    if (t > tm.k1s - 0.2) np.head.look = KAMERA;
    // "Ben": sol el göğse (kürek sol kolun dibinde kalır)
    const ben = pIn(t, tm.ben - 0.1, tm.sevgi + 0.1, 0.26);
    if (ben > 0.01) np.expr = IF.gulus;
    // adlar: Necmi o kişiye bakar, kişi tepki verir
    const sira = [[tm.sevgi, SV], [tm.annem, AN], [tm.ablam, AB], [tm.karabas, 'kopek']];
    let hedef = null; for (const [tt, k] of sira) if (t >= tt - 0.12 && t < tm.k2s + 0.4) hedef = k;
    if (hedef) np.head.look = bakF(BAS[NE], hedef === 'kopek' ? KB_BAS : BAS[hedef]);
    if (t >= tm.sevgi - 0.05) { sp.expr = IF.gulus; H.onayla(sp, t, tm.sevgi + 0.05, 1, 0.4); }
    if (t >= tm.annem - 0.05) H.onayla(ap, t, tm.annem + 0.05, 1, 0.45);
    if (t >= tm.ablam - 0.05) { bp.expr = IF.gulus; H.onayla(bp, t, tm.ablam + 0.05, 1, 0.4); }
    if (t >= tm.karabas - 0.1) { ko.kulak = 0.5 + 0.5 * W(t, tm.karabas - 0.1, 0.25); ko.kuyruk = 0.3 * Math.sin(TAU * t / 0.5); }
    sp.head.look = bakF(BAS[SV], BAS[NE]); bp.head.look = bakF(BAS[AB], BAS[NE]);
    if (t < tm.k2) { ap.head.look = bakF(BAS[AN], [ADA.x, ADA.y]); sp.head.look = bakF(BAS[SV], [ADA.x, ADA.y]); bp.head.look = bakF(BAS[AB], [ADA.x, ADA.y]); }
  }
  // ═══ 2. Sandal: Necmi oturakları gösterir ═══
  if (id === 'sandal') {
    np.head.look = bakF(BAS[NE], otur[0]);
    const g = pIn(t, tm.iki - 0.3, tm.kopek - 0.25, 0.28, 0.3);
    const hedef = t < tm.kisi - 0.05 ? otur[0] : otur[1];
    if (g > 0.01) nO.R = [kar(H.elYeri(NE, np, 'R', 'asagi'), [X[NE] + 150, 1240 + (t < tm.kisi - 0.05 ? 0 : -16)], g), g, 'B'];
    if (t > tm.kisi - 0.05) np.head.look = bakF(BAS[NE], otur[1]);
    if (t > tm.kopek - 0.3) np.head.look = KAMERA;
    nO._isaret = g > 0.6 ? hedef : null;
    bp.head.look = bakF(BAS[AB], otur[0]);
  }
  // ═══ 3. Sevgi (köpek de bir kişi sayılır + s1): Karabaş dikilir; Sevgi küreği kaldırır ═══
  if (id === 'sevgi') {
    ko.kulak = 1; ko.dil = t < tm.s1 - 0.2 ? 1 : 0; ko.kuyruk = 0.32 * Math.sin(TAU * t / 0.45); ko.bas = t < tm.s1 - 0.2 ? -0.12 : -0.32;
    sp.head.look = t < tm.s1 - 0.1 ? bakF(BAS[SV], KB_BAS) : KAMERA;
    sp.expr = t < tm.s1 - 0.1 ? IF.gulus : IF.emin;
    const kal = pIn(t, tm.kurek - 0.12, tm.s1s + 0.4, 0.3, 0.35);
    sKurek = { G: [X[SV] + 74 + 10 * kal, 1318 - 120 * kal], a: -0.06 * kal };
    if (t >= tm.sNecmi - 0.08 && t < tm.sBen - 0.05) sp.head.look = [0.6, 0.04];
    const ben = pIn(t, tm.sBen - 0.12, tm.s1s + 0.3, 0.25);
    if (ben > 0.01) sO.L = [kar(H.elYeri(SV, sp, 'L', 'asagi'), H.elYeri(SV, sp, 'L', 'gogus'), 0.9), ben, 'A'];
    ap.head.look = bakF(BAS[AN], BAS[SV]); bp.head.look = bakF(BAS[AB], BAS[SV]);
    ap.expr = IF.notr; bp.expr = IF.notr;
  }
  // ═══ 4. Karabaş suya girmez: dalga patilere gelir, geri kaçar ═══
  if (id === 'kopek') {
    const kac = pIn(t, tm.dalga + 0.32, tm.dalga + 1.6, 0.24, 0.5);
    ko.geri = kac; ko.pati = pIn(t, tm.dalga + 0.3, tm.dalga + 1.0, 0.2, 0.3); ko.kulak = lerp(0.5, 0.1, kac); ko.dil = 1 - kac; ko.bas = 0.18 * kac;
    ko.kuyruk = lerp(0.18 * Math.sin(TAU * t / 0.9), -0.5, kac);
    sp.head.look = [-0.35, 0.4];
  }
  // ═══ 5. Sevgi ile anne: Necmi yokken kavga — ters bakış ═══
  if (id === 'anne') {
    sp.head.look = [0.2, 0.05]; ap.head.look = [-0.25, 0.05]; sp.expr = IF.notr; ap.expr = IF.notr;
    if (t >= tm.r3Sevgi - 0.1) sp.head.look = [-0.1, 0.02];
    const ters = W(t, tm.r3Kavga - 0.06, 0.24);
    if (ters > 0.01) {
      sp.head.look = kar(sp.head.look, bakF(BAS[SV], BAS[AN]), ters); ap.head.look = kar(ap.head.look, bakF(BAS[AN], BAS[SV]), ters);
      sp.expr = mixE(IF.notr, IF.ters, ters); ap.expr = mixE(IF.notr, IF.ters, ters);
      sO.L = [H.elYeri(SV, sp, 'L', 'gogus'), ters, 'A'];
      sp.head.tilt = -5 * ters; ap.head.tilt = 5 * ters;
    }
    // baston bir kez kuma vurur
    const vur = Math.sin(Math.PI * seg(t, tm.r3Kavga + 0.05, 0.36));
    bastonUc = [bastonUc[0], bastonUc[1] - 26 * vur];
    ko.head = 0; ko.kulak = 0.3; ko.dil = 0;
  }
  // ═══ 6. Kıyı, ada ya da sandal: geniş plan, üç halka ═══
  if (id === 'genis') {
    const g = pIn(t, tm.kiyi - 0.2, tm.r4s, 0.3);
    if (g > 0.01) nO.R = [kar(H.elYeri(NE, np, 'R', 'asagi'), [X[NE] + 140, 1160], g), g, 'B'];
    np.head.look = t < tm.ada ? bakF(BAS[NE], [600, 1520]) : t < tm.sandal ? bakF(BAS[NE], [ADA.x, ADA.y]) : bakF(BAS[NE], otur[0]);
    sp.head.look = bakF(BAS[SV], BAS[NE]); ap.head.look = bakF(BAS[AN], [ADA.x, ADA.y]); bp.head.look = bakF(BAS[AB], BAS[NE]);
    sp.expr = IF.notr; ap.expr = IF.notr; bp.expr = IF.notr; ko.dil = 0;
    B.halka = [[[530, 1512, 430, 52], tm.kiyi - 0.04], [[ADA.x - 10, ADA.y - 60, 230, 110], tm.ada - 0.04], [[SAN.cx, SAN.wl - 70, 250, 100], tm.sandal - 0.04]];
  }
  // ═══ 7. Sevgi ile abla: ters bakış ═══
  if (id === 'abla') {
    sp.head.look = [0.05, 0.05]; bp.head.look = [0.1, 0.05]; sp.expr = IF.notr; bp.expr = IF.notr;
    if (t >= tm.r5Abla - 0.1) bp.head.look = [-0.1, 0.02];
    const ters = W(t, tm.r5Kavga - 0.06, 0.24);
    if (ters > 0.01) {
      sp.head.look = kar(sp.head.look, bakF(BAS[SV], BAS[AB]), ters); bp.head.look = kar(bp.head.look, bakF(BAS[AB], BAS[SV]), ters);
      sp.expr = mixE(IF.notr, IF.ters, ters); bp.expr = mixE(IF.notr, IF.burun, ters);
      sp.head.tilt = 5 * ters; bp.head.tilt = -6 * ters;
    }
    // abla yelpazesini "kavga"da açar
    ablaFan = { ac: W(t, tm.r5Kavga + 0.05, 0.3), a: lerp(0.15, -0.2, W(t, tm.r5Kavga + 0.05, 0.3)) + 0.12 * Math.sin(TAU * Math.max(0, t - tm.r5Kavga - 0.4) / 0.5) * W(t, tm.r5Kavga + 0.4, 0.2) };
    ap.head.look = bakF(BAS[AN], BAS[SV]);
  }
  // ═══ 8. Karabaş anneyi sevmez: döner, hırlar; Sevgi'nin eli başında, havlamaz ═══
  if (id === 'hirla') {
    const don = W(t, tm.r6Anne - 0.3, 0.4);
    ko.yon = lerp(1, -1, don); ko.dil = 1 - don;
    ko.hirla = 0.26 * W(t, tm.r6Anne, 0.3) * (1 - W(t, tm.r7Sevgi + 0.55, 0.4));
    ko.kulak = lerp(0.5, 0, ko.hirla); ko.kuyruk = lerp(0.18 * Math.sin(TAU * t / 0.9), -0.4, ko.hirla * 0.8);
    ap.head.look = bakF(BAS[AN], kopekBas({ yon: -1 }), 300, 260); ap.expr = mixE(IF.notr, IF.ters, W(t, tm.r6Anne + 0.2, 0.3));
    // anne bastonu kendine çeker
    bastonUc = [lerp(bastonUc[0], X[AN] - 60, W(t, tm.r6Anne + 0.25, 0.35)), bastonUc[1]];
    // Sevgi eğilir, sol eli Karabaş'ın başına
    const el = pIn(t, tm.r7Sevgi - 0.05, tm.kes.soru + 1, 0.32);
    if (el > 0.01) { const kb = kopekBas({ yon: -1 }); sO.L = [[kb[0] + 26, kb[1] - 44], el, 'A']; sp.head.look = bakF(BAS[SV], kb, 300, 260); sp.expr = IF.emin; }
    else { sp.head.look = bakF(BAS[SV], kopekBas({ yon: ko.yon })); sp.expr = IF.merak; }
  }
  // ═══ 9. Soru: Necmi yakın, adayı gösterir ═══
  if (id === 'soru' || id === 'buldum') {
    np.head.look = KAMERA;
    const g = pIn(t, tm.qAdaya - 0.3, tm.q1s + 0.3, 0.3, 0.35);
    if (id === 'soru' && g > 0.01) { nO.R = [kar(H.elYeri(NE, np, 'R', 'asagi'), [X[NE] + 150, 1080], g), g, 'B']; np.head.look = kar(KAMERA, [0.45, -0.1], 0.6 * pIn(t, tm.qAdaya - 0.3, tm.qNasil, 0.25)); }
    np.expr = t < tm.qAdaya ? IF.emin : IF.merak;
    if (id === 'buldum') { np.expr = IF.gulus; np.y -= H.buldumHop(t, tm.buldum, 50); }
  }
  // ═══ Sayaç: herkes düşünür; sahne durmaz ═══
  if (sayacta) {
    const u = t - tm.cd0;
    np.expr = IF.dusun; sp.expr = IF.dusun; ap.expr = IF.notr; bp.expr = IF.dusun;
    // Necmi: sağ el çenede, adaya ve sandala bakar
    const ce = pIn(t, tm.cd0 + 0.4, tm.cd + 1, 0.4);
    if (ce > 0.01) np.armR = { sh: lerp(16, 18, ce), el: lerp(-30, -168, ce) };
    np.head.look = [0.35 * Math.sin(TAU * u / 4.6 + 0.6), -0.05 + 0.08 * Math.sin(TAU * u / 3.1)];
    sp.head.look = [0.4 * Math.sin(TAU * u / 5.2 + 2), 0.0]; ap.head.look = [0.3 + 0.15 * Math.sin(TAU * u / 3.7), -0.05];
    bp.head.look = [0.2 * Math.sin(TAU * u / 4.1 + 1), 0.0];
    ablaFan = { ac: W(t, tm.cd0 + 1.2, 0.3), a: -0.2 + 0.14 * Math.sin(TAU * Math.max(0, u - 1.5) / 0.55) * W(t, tm.cd0 + 1.5, 0.2) };
    ko.bas = 0.1 * Math.sin(TAU * u / 2.7); ko.dil = 1;
    // Sevgi küreği kuma iki kez vurur (sabırsız)
    const vur = Math.sin(Math.PI * seg(t, tm.cd0 + 2.2, 0.32)) + Math.sin(Math.PI * seg(t, tm.cd0 + 2.7, 0.32));
    sKurek = { G: [X[SV] + 74, 1318 - 16 * vur], a: 0 };
  }

  // ——— çizim: karakterler arkadan öne (hepsi aynı zemin çizgisinde); ellerdeki nesneler; Karabaş önde ———
  // Elle tutulan şeylerin el hedefleri
  aO.L = [[bastonUc[0] + 6, 1300], 1, 'A'];
  if (!sO.R) sO.R = [sKurek.G, 1, 'A'];
  if (!nO.L) nO.L = [nKurek.G, 1, 'A'];
  if (!bO.R) bO.R = [kar(H.elYeri(AB, bp, 'R', 'asagi'), H.elYeri(AB, bp, 'R', 'gogus'), 0.55 + 0.25 * ablaFan.ac), 1, 'A'];
  if (id === 'genis' && B.halka) halkalar(K, t, B.halka.slice(0, 1));
  const a = oyna(K, t, null, AN, ap, aO);
  yazma(K, ap); kirisik(K, ap);
  baston(K, a.handL, bastonUc); a.tut('L');
  const s = oyna(K, t, tl, SV, sp, sO);
  kurek(K, sKurek.G, sKurek.a, 0.95); s.tut('R');
  if (sO.L && sO.L[1] > 0.5) s.tut('L');
  const b = oyna(K, t, null, AB, bp, bO);
  yelpaze(K, b.handR, ablaFan.ac, ablaFan.a); b.tut('R');
  const n = oyna(K, t, tl, NE, np, nO);
  kurek(K, nKurek.G, nKurek.a, 1); n.tut('L');
  if (nO._isaret) n.isaret('R', nO._isaret);
  if (id === 'soru' && t > tm.qAdaya - 0.05 && t < tm.qNasil + 0.1) n.isaret('R', [ADA.x, ADA.y - 60]);
  if (id === 'kanca' && t > tm.isaret + 0.25 && t < tm.k2 - 0.2) n.isaret('R', [ADA.x, ADA.y - 60]);
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem(NE, np, 'head'), { son: tm.proof, k: np.s / 245 });
  // Karabaş (önde): annenin ve Sevgi'nin paçalarının önünde oturur
  kopek(K, [KOP.x, KOP.y], ko);
  if (id === 'hirla' && sO.L && sO.L[1] > 0.5) s.tut('L');   // el köpeğin başının üstünde
  heads.kopek = kopekBas(ko);
  // sayaç 2: martı sandalın kıçına konar
  if (id === 'sayac2') {
    const u = ease.state(seg(t, tm.martiKon - 1.4, 1.4)), kon = [SAN.cx + SAN.L / 2 - 40, SAN.wl - 104 + 3.5 * Math.sin(TAU * t / 2.8)];
    const p = [lerp(kon[0] + 360, kon[0], u), lerp(kon[1] - 260, kon[1], u) - 40 * Math.sin(Math.PI * u)];
    if (u < 1) martı(K, p[0], p[1], t, 1.1, 0.2);
    else { K.ell(kon[0], kon[1] - 22, 30, 18, '#FBF6EC', LW * 0.6); K.circ(kon[0] - 26, kon[1] - 42, 13, '#FBF6EC', LW * 0.6); K.poly([[kon[0] - 40, kon[1] - 44], [kon[0] - 56, kon[1] - 40], [kon[0] - 40, kon[1] - 37]], PAL.mustard, 3); K.circ(kon[0] - 29, kon[1] - 45, 3, INK, 0); K.line(kon[0], kon[1] - 4, kon[0], kon[1] + 4, 4, PAL.mustard); }
  }
  if (id === 'genis' && B.halka) halkalar(K, t, B.halka.slice(1));
  onPlan(K);
}
function halkalar(K, t, L) {
  for (const [[x, y, rx, ry], a] of L) {
    if (t < a) continue;
    const v = H.spring(t - a, H.UI[0], H.UI[1]), { ctx } = K;
    ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, rx * v, ry * v, 0, 0, TAU); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = PAL.coral; ctx.stroke(); ctx.restore();
  }
}
