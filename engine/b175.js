// Bölüm 175 · HATİCE NİNE'NİN KAYIĞI · v6, yeni tarz (29 Ara 2026, hikayeler/bolum_175_v6.md). B grubu: kurallar eski hâliyle,
// açılış ve soru yeni. Film Çakır'ın kayığa atılmasıyla açılır (Defne Hanım tasmasından tutar), Kerem'in sorusuyla kapanır.
// KADRO: Defne Hanım (kanal kartı, anlatır), Kerem (kanalın `genc` kartı, YETİŞKİN: kürek çeker; yalnız soruyu sorar),
//   Hatice Nine, Zehra, Elif (çocuk: seslendirilmez), Çakır. Her karede 5 insan + 1 köpek, hepsi aynı kıyıda.
// GÖSTERİLMEZ (eski sürümden, doğrulanmış): sefer yok; kayık hiçbir karede kalkmaz, içine kimse binmez (Çakır da binemez: tutulur);
//   kayalık her karede boştur, kimse ona bakmaz/işaret etmez (yalnız r4–r5 ekinde ve r10 halkasında, bütün kurallar gibi);
//   kimse suya girmez, karşıda kimse görünmez; Defne Hanım ile Zehra eşit muamele görür; Elif hep Zehra'nın elinde.
// Kural oyunları (kavga, hırlama) kısa birer tepkidir; herkes aynı kıyıda olduğu için hiçbir kare şartı çiğnemez.
// Sade: düz renk, tek kontur; geçiş, parlama, ışın yok. Her kare t'nin saf fonksiyonudur; Math.random yok.
import * as H from './hikaye.js';
import { IF, mixE, pIn, W, kar } from './parca.js';
import { talkAt, captionAt, wrap } from './sahne.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, POZ, spring } = H;
const TAU = Math.PI * 2;

for (const k of ['defne', 'genc']) H.CARDS[k].yeni = true;   // yeni karakter çizimi (kadro2.js); türeyen kartlar da alır

// ═══════════ Karakter kartları (eski sürümden taşındı; dondurulmuş) ═══════════
// Hatice Nine · yetmişlerinde balıkçı. Beyaz yazma, zeytin örgü hırka #6B7A45, bordo etek #7A3B2E, ağır göz kapağı.
// Zehra · otuzlarında. Uzun kara saç, hardal hırka #C9902E, kahve etek #6A4A34, halka küpe.
// Elif · 7 yaşında. Boy ≈ 2,4 U. Uzun kestane saç, gül pembesi elbise #D8667E, beyaz çorap, kırmızı ayakkabı, fiyonk toka.
// Çakır · kır-beyaz çoban köpeği, petrol tasma.
const DF = 'defne', KR = 'genc', HN = 'b175_hatice', ZE = 'b175_zehra', EL = 'b175_elif';
if (!H.CARDS[HN]) {
  const d = H.CARDS.defne;
  const kadin = (key, name, role, seed, o) => ({
    ...d, key, name, role, seed,
    head: { w: o.bw || 0.9, h: 1.0, ear: 0.11 }, neck: o.boyun ?? 0.05,
    torso: { ...d.torso, len: o.govde || 0.8, shoulder: o.omuz || 0.6, hip: o.kalca || 0.66, depth: 0.44, belly: o.gobek ?? 0.06, color: o.renk, shade: o.golge },
    arm: { ...d.arm, w: 0.16, color: o.renk, shade: o.golge },
    leg: { ...d.leg, upper: o.bacak || d.leg.upper, lower: o.bacak || d.leg.lower, color: o.alt, shade: o.altG },
    shoe: { ...d.shoe, color: '#3A2A20' },
    skin: o.ten, skinShade: o.tenG, hair: o.sac, top: '#F1E6D2',
    eyes: { gap: 0.33, w: 0.18, h: 0.21, y: 0.05, lid: o.lid || 0 }, features: o.f, stance: o.durus || d.stance,
  });
  H.CARDS[HN] = kadin(HN, 'Hatice Nine', 'balıkçı kaynana (yan karakter)', 1751, { renk: '#6B7A45', golge: '#556236', ten: '#D9A17E', tenG: '#C08866', sac: '#E6E1D8', alt: '#7A3B2E', altG: '#622F25', bw: 0.96, gobek: 0.12, govde: 0.76, omuz: 0.62, kalca: 0.72, bacak: 0.35, lid: 0.3, boyun: 0.03, f: ['cardigan', 'skirt'], durus: { knee: 5 } });
  H.CARDS[ZE] = kadin(ZE, 'Zehra', 'gelin (yan karakter)', 1753, { renk: '#C9902E', golge: '#A87624', ten: '#E2B08C', tenG: '#C9956F', sac: '#231A16', alt: '#6A4A34', altG: '#553B29', bw: 0.88, gobek: 0.03, f: ['hairLong', 'cardigan', 'earrings', 'skirt'] });
  H.CARDS[EL] = {
    ...d, key: EL, name: 'Elif', role: 'torun (yan karakter, sessiz)', seed: 1755,
    head: { w: 0.94, h: 1.0, ear: 0.11 }, neck: 0.03,
    torso: { ...d.torso, len: 0.62, shoulder: 0.5, hip: 0.54, depth: 0.36, belly: 0.02, color: '#D8667E', shade: '#B9506A' },
    arm: { ...d.arm, upper: 0.3, lower: 0.28, w: 0.13, hand: 0.11, color: '#D8667E', shade: '#B9506A' },
    leg: { ...d.leg, upper: 0.31, lower: 0.29, w: 0.14, color: '#F2EDE2', shade: '#DAD3C4' },
    shoe: { ...d.shoe, color: '#B8322E', len: 0.24, h: 0.1 },
    skin: '#ECBE98', skinShade: '#D2A27C', hair: '#6B3A22',
    eyes: { gap: 0.36, w: 0.25, h: 0.31, y: 0.08 },
    features: ['skirt', 'hairLong'],
  };
}
// Dizilim (soldan sağa): Kerem (kürek), Hatice Nine (kürek), Zehra + Elif (el ele), Defne Hanım, Çakır (önde), kazık, kayık.
const SC = { [DF]: 216, [HN]: 204, [ZE]: 214, [EL]: 150, [KR]: 226 };
const X = { [KR]: 132, [HN]: 370, [ZE]: 640, [EL]: 750, [DF]: 1000 };
const KOP = { x: 1115, y: 1506, k: 0.9 };           // Çakır'ın yeri: Defne Hanım ile kayığın arasında, önde (gözü hep kayıkta)
const SAN = { cx: 1420, wl: 1446, L: 400 };         // kayık: kıyının dibinde, suda, halatla kazığa bağlı
const KAZIK = [1195, 1508];
const KAYA = { x: 1400, y: 1000 };                  // ortadaki kayalık
const KOY = { x: 700, y: 700 };                     // karşı köy (düğün)
const UFUK = 700, KIYI = 1466;
// Üç ana renk: göl yeşili, kum, kayık kiremidi
const GOK = '#D8EBE2', SU = '#5FA39A', KUM = '#E3C99A', KUM2 = '#D2B582', KOYU = '#15302C', KREM = '#FFF4DC', KIREMIT = '#C2412F', HARDAL = '#E9B44C';
const RENK = { defne: '#FFD9C2', hikmet: '#C6E6F2' };   // altyazı: konuşanın rengi (hikmet sesi = Kerem)
const kam = (c, z, x, y) => { c.translate(540, 960); c.scale(z, z); c.translate(-x, -y); };
const YF = 1264;                                    // ayak çizgisi ekranda: altyazı (1289–1430) kumun üstünde, figürlere binmez
const DKK = [1.34, 1253], SOL = [1.27, 425], SAG = [1.38, 908], GEN = [0.84, 638];   // sabit kadrajlar: Defne Hanım+Çakır+kayık+kayalık · soldaki dörtlü · sağdaki dörtlü · altısı
const CY = (z, yf) => 1500 - (yf - 960) / z;        // ayak çizgisi (dünya 1500) ekranda yf'ye düşsün
const bakF = (h, q, kx = 380, ky = 420) => [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / kx)), Math.max(-0.3, Math.min(0.4, (q[1] - h[1]) / ky))];

// ═══════════ Baş eklentileri (drawChar'dan SONRA) ═══════════
function basta(K, key, p, fn) {
  const c = H.eklem(key, p, 'head'), { ctx } = K;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate((p.head.tilt || 0) * Math.PI / 180); ctx.scale(p.s, p.s);
  fn(ctx); ctx.restore();
}
// Hatice Nine'nin yazması (beyaz, oyalı)
function yazma(K, p) {
  basta(K, HN, p, ctx => {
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
    ctx.beginPath(); ctx.ellipse(w * 0.32, h * 1.3, 0.07, 0.055, 0.3, 0, TAU); ctx.fillStyle = '#F4EFE3'; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
  });
}
// Elif'in saç tokası (pembe fiyonk)
function toka(K, p) {
  basta(K, EL, p, ctx => {
    ctx.save(); ctx.translate(0.34, -0.42);
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(s * 0.2, -0.16, s * 0.24, 0.02); ctx.quadraticCurveTo(s * 0.18, 0.14, 0, 0); ctx.fillStyle = '#F4EDE0'; ctx.fill(); ctx.lineWidth = 0.04; ctx.strokeStyle = INK; ctx.stroke(); }
    ctx.beginPath(); ctx.arc(0, 0, 0.05, 0, TAU); ctx.fillStyle = '#D8667E'; ctx.fill(); ctx.lineWidth = 0.035; ctx.stroke();
    ctx.restore();
  });
}

// ═══════════ Nesneler ═══════════
// Kürek: G tutuş noktası, a açı (0 = dik, pala aşağıda)
function kurek(K, G, a = 0, k = 1) {
  const { ctx } = K; ctx.save(); ctx.translate(G[0], G[1]); ctx.rotate(-a); ctx.scale(k, k);
  K.rect(-9, -232, 18, 352, '#C48C52', LW * 0.7, 8);
  K.rect(-12, -240, 24, 40, '#86592E', LW * 0.6, 8);
  ctx.beginPath(); ctx.moveTo(-10, 100); ctx.quadraticCurveTo(-30, 140, -26, 190); ctx.quadraticCurveTo(0, 210, 26, 190); ctx.quadraticCurveTo(30, 140, 10, 100); ctx.closePath(); K.fs('#A8743F', LW * 0.7);
  K.line(0, 112, 0, 190, 4, '#86592E');
  ctx.restore();
}

// Çakır (kır-beyaz çoban köpeği): oturur, yandan. [x, y] ön patilerin yere bastığı nokta.
// o = { yon (±1), kuyruk, kulak (0..1), hirla (0..1), dil (0..1), geri (0..1), pati (0..1), bas }
const KB = { gov: '#E4DED2', golge: '#C3BBAD', maske: '#6E6258', tasma: '#2F7F7A' };
function kopek(K, [x, y], o = {}) {
  const { ctx } = K, { yon = 1, k = KOP.k, kuyruk = 0, kulak = 0.5, hirla = 0, dil = 0, geri = 0, pati = 0, bas = 0, egim = 0 } = o;
  ctx.save(); ctx.translate(x - 30 * geri * Math.sign(yon || 1), y); ctx.scale(k * (Math.abs(yon) < 0.12 ? 0.12 * Math.sign(yon || 1) : yon), k);
  ctx.translate(-62, -10); ctx.rotate(egim); ctx.translate(62, 10);
  const lw = LW * 0.8;
  ctx.save(); ctx.translate(-112, -112); ctx.rotate(kuyruk);
  ctx.beginPath(); ctx.moveTo(0, 18); ctx.bezierCurveTo(-30, -6, -26, -58, 10, -60); ctx.bezierCurveTo(36, -60, 40, -30, 22, -20);
  ctx.lineWidth = 30 + 2 * lw; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 30; ctx.strokeStyle = KB.gov; ctx.stroke();
  ctx.restore();
  K.ell(-66, -8, 46, 13, KB.golge, lw);
  K.ell(-62, -70, 66, 64, KB.gov, lw);
  ctx.beginPath(); ctx.moveTo(-110, -60); ctx.quadraticCurveTo(-118, -150, -40, -196); ctx.quadraticCurveTo(10, -222, 44, -186);
  ctx.quadraticCurveTo(66, -140, 46, -70); ctx.quadraticCurveTo(10, -30, -60, -20); ctx.closePath(); K.fs(KB.gov, lw);
  // sırtta kır leke
  ctx.save(); ctx.clip(); K.ell(-70, -130, 50, 40, '#B9B0A2', 0); ctx.restore();
  ctx.beginPath(); ctx.moveTo(30, -170); ctx.quadraticCurveTo(52, -130, 40, -84); ctx.lineWidth = 3; ctx.strokeStyle = KB.golge; ctx.stroke();
  const pk = 34 * pati;
  K.rect(-4, -120, 30, 116, KB.golge, lw, 12); K.ell(14, -6, 26, 12, KB.golge, lw);
  ctx.save(); ctx.translate(36, -120); ctx.rotate(-0.5 * pati); K.rect(-14, 0, 30, 116 - pk * 0.6, KB.gov, lw, 12); K.ell(8, 114 - pk * 0.6, 26, 12, KB.gov, lw); ctx.restore();
  K.rect(-10, -206, 70, 18, KB.tasma, LW * 0.6, 8); K.circ(30, -184, 7, PAL.mustard, 3);
  ctx.save(); ctx.translate(26, -214); ctx.rotate(bas);
  K.ell(26, -22, 52, 42, KB.gov, lw);
  ctx.beginPath(); ctx.moveTo(46, -10); ctx.quadraticCurveTo(104, -22, 122, -2); ctx.quadraticCurveTo(126, 26, 84, 30); ctx.quadraticCurveTo(46, 32, 38, 12); ctx.closePath(); K.fs('#D6CEC0', lw);
  K.circ(120, -4, 10, '#14100E', 0);
  if (hirla > 0.3) {
    ctx.beginPath(); ctx.moveTo(60, 22); ctx.lineTo(96, 18 - 8 * hirla); ctx.lineTo(96, 26); ctx.lineTo(60, 28); ctx.closePath(); ctx.fillStyle = '#F7F1E4'; ctx.fill();
    for (let i = 0; i < 4; i++) K.line(64 + i * 9, 21 - 2 * hirla, 64 + i * 9, 27, 2, '#B9B2A2');
    for (let i = 0; i < 3; i++) K.line(64 + i * 10, -10 - i * 2, 70 + i * 10, -16 - i * 2, 3 * hirla, '#5A4A40');
  }
  if (dil > 0.02) { K.ell(78, 34 + 10 * dil, 11, 16 * dil, '#E07A7A', 3); }
  K.ell(52, -30, 7, 7 * (1 - 0.5 * hirla), INK, 0); K.circ(54, -32, 2, '#FFFFFF', 0);
  K.line(42, -44 + 6 * hirla, 62, -42 - 4 * hirla, 4, KB.maske);
  const ka = lerp(0.35, -0.55, kulak) + 0.9 * hirla;
  ctx.save(); ctx.translate(8, -46); ctx.rotate(ka);
  ctx.beginPath(); ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-26, 34, -8, 62); ctx.quadraticCurveTo(10, 52, 14, 0); ctx.closePath(); K.fs(KB.maske, lw);
  ctx.restore();
  ctx.restore();
  ctx.restore();
}
const kopekBas = (o = {}) => [(o.x ?? KOP.x) + (o.yon ?? 1) * 76 * KOP.k - 30 * (o.geri || 0), (o.y ?? KOP.y) - 236 * KOP.k];

// Kayık (3/4, burnu solda): iki oturak. Dönen: oturakların dünya noktaları.
function sandal(K, t, { cx, wl, L } = SAN) {
  const { ctx } = K, by = 3.5 * Math.sin(TAU * t / 2.8), rl = 0.012 * Math.sin(TAU * t / 2.8 + 0.8);
  ctx.save(); ctx.translate(cx, wl + by); ctx.rotate(rl);
  const h = L / 2;
  ctx.beginPath(); ctx.moveTo(-h, -112); ctx.quadraticCurveTo(-h + 30, -40, -h + 120, 20); ctx.lineTo(h - 30, 20); ctx.quadraticCurveTo(h, 0, h, -96);
  ctx.quadraticCurveTo(0, -70, -h, -112); ctx.closePath(); K.fs('#2F7F7A', LW);
  ctx.save(); ctx.clip();
  ctx.fillStyle = '#F4EDE0'; ctx.beginPath(); ctx.moveTo(-h, -112); ctx.quadraticCurveTo(0, -70, h, -96); ctx.lineTo(h, -72); ctx.quadraticCurveTo(0, -46, -h, -86); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#C2412F'; ctx.beginPath(); ctx.moveTo(-h, -86); ctx.quadraticCurveTo(0, -46, h, -72); ctx.lineTo(h, -60); ctx.quadraticCurveTo(0, -34, -h, -72); ctx.closePath(); ctx.fill();
  for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-h + 40, -40 + i * 18); ctx.quadraticCurveTo(0, -24 + i * 18, h, -40 + i * 18); ctx.lineWidth = 3; ctx.strokeStyle = '#25655F'; ctx.stroke(); }
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(-h, -112); ctx.quadraticCurveTo(-h + 30, -40, -h + 120, 20); ctx.lineTo(h - 30, 20); ctx.quadraticCurveTo(h, 0, h, -96); ctx.quadraticCurveTo(0, -70, -h, -112); ctx.closePath(); K.fs(null, LW);
  ctx.beginPath(); ctx.moveTo(-h, -112); ctx.quadraticCurveTo(-h * 0.2, -176, h, -96); ctx.quadraticCurveTo(0, -70, -h, -112); ctx.closePath(); K.fs('#8A5A32', LW * 0.8);
  ctx.beginPath(); ctx.moveTo(-h + 12, -112); ctx.quadraticCurveTo(-h * 0.2, -168, h - 10, -98); ctx.lineWidth = 9; ctx.strokeStyle = '#C48C52'; ctx.stroke();
  const OT = [-0.3, 0.32].map(u => {
    const x = u * h * 2;
    const yArka = -112 + ((x + h) / (2 * h)) * 16 - 64 * Math.sin(Math.PI * (x + h) / (2 * h)) * 0.95, yOn = -112 + ((x + h) / (2 * h)) * 16 - 26 * Math.sin(Math.PI * (x + h) / (2 * h));
    ctx.beginPath(); ctx.moveTo(x - 22, yArka + 4); ctx.lineTo(x + 22, yArka); ctx.lineTo(x + 26, yOn + 2); ctx.lineTo(x - 18, yOn + 6); ctx.closePath(); K.fs('#E2B47A', LW * 0.7);
    K.line(x - 20, (yArka + yOn) / 2 + 4, x + 24, (yArka + yOn) / 2, 3, '#C48C52');
    return [x, (yArka + yOn) / 2];
  });
  for (const [x] of OT) { const yr = -112 + ((x + h) / (2 * h)) * 16 - 26 * Math.sin(Math.PI * (x + h) / (2 * h)); K.rect(x + 34, yr - 20, 10, 20, '#5A5F5A', 3, 3); }
  K.circ(-h + 14, -104, 9, null, 4);
  ctx.restore();
  const cos = Math.cos(rl), sin = Math.sin(rl);
  return OT.map(([x, y]) => [cx + x * cos - y * sin, wl + by + x * sin + y * cos]);
}

// ═══════════ Mekân: göl kıyısı, düğün günü ═══════════
function marti(K, x, y, t, k = 1, ph = 0) {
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
// Karşı köy: kıyı şeridi, evler, düğün bayrakları (döngü: dalgalanır), küçük iskele
function koy(K, t) {
  const { ctx } = K, { x, y } = KOY;
  ctx.beginPath(); ctx.moveTo(-900, y + 6); ctx.quadraticCurveTo(-300, y - 60, 300, y - 30); ctx.quadraticCurveTo(800, y - 110, 1500, y - 40); ctx.quadraticCurveTo(1900, y - 20, 2300, y - 10); ctx.lineTo(2300, y + 6); ctx.closePath(); K.fs('#7FA65A', LW * 0.6);
  ctx.beginPath(); ctx.moveTo(-900, y + 8); ctx.lineTo(2300, y + 8); ctx.lineTo(2300, y - 4); ctx.quadraticCurveTo(700, y - 14, -900, y - 2); ctx.closePath(); K.fs(KUM, LW * 0.4);
  const ev = (ex, ey, w, h, cat, pen) => {
    K.rect(ex - w / 2, ey - h, w, h, '#F7F2E6', LW * 0.5, 2);
    K.poly([[ex - w / 2 - 10, ey - h + 2], [ex, ey - h - w * 0.42], [ex + w / 2 + 10, ey - h + 2]], cat, LW * 0.5);
    K.rect(ex - w * 0.28, ey - h * 0.7, w * 0.2, w * 0.2, pen, 2.5, 2); K.rect(ex + w * 0.08, ey - h * 0.7, w * 0.2, w * 0.2, pen, 2.5, 2);
  };
  ev(x - 210, y - 40, 80, 58, '#C2412F', '#4E8F86'); ev(x - 100, y - 62, 96, 70, '#B5532E', '#4E8F86'); ev(x + 150, y - 56, 88, 64, '#C2412F', '#8C5C36');
  ev(x + 270, y - 36, 72, 52, '#B5532E', '#4E8F86');
  for (const [dx, h] of [[-300, 96], [40, 120], [360, 90]]) { ctx.beginPath(); ctx.moveTo(x + dx, y - 30 - h); ctx.quadraticCurveTo(x + dx + 18, y - 50, x + dx, y - 26); ctx.quadraticCurveTo(x + dx - 18, y - 50, x + dx, y - 30 - h); ctx.closePath(); K.fs('#3F6E4A', LW * 0.45); }
  // düğün bayrakları: iki direk arasında
  const d0 = [x - 30, y - 10], d1 = [x + 100, y - 10], tep = 92;
  K.line(d0[0], d0[1], d0[0], d0[1] - tep, 5, '#5A3A22'); K.line(d1[0], d1[1], d1[0], d1[1] - tep, 5, '#5A3A22');
  const renk = [PAL.coral, PAL.mustard, '#2F7F7A', '#F4EDE0', '#C2412F'];
  for (let i = 0; i < 7; i++) {
    const u = (i + 0.5) / 7, px = lerp(d0[0], d1[0], u), py = d0[1] - tep + 22 * Math.sin(Math.PI * u), sw = 3 * Math.sin(TAU * (t / 1.4 + i * 0.15));
    K.poly([[px - 8, py], [px + 8, py], [px + sw, py + 20]], renk[i % 5], 2);
  }
  ctx.beginPath(); ctx.moveTo(d0[0], d0[1] - tep); ctx.quadraticCurveTo((d0[0] + d1[0]) / 2, d0[1] - tep + 44, d1[0], d1[1] - tep); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  K.rect(x + 190, y - 4, 80, 8, '#8C5C36', 2.5, 2);
  ctx.save(); ctx.globalAlpha = 0.3;
  for (let i = 0; i < 3; i++) { const w = 300 - i * 70, o = 10 * Math.sin(TAU * (t / 2.4 + i * 0.3)); K.line(x - w / 2 + o, y + 18 + i * 10, x + w / 2 + o, y + 18 + i * 10, 4, '#3F6E4A'); }
  ctx.restore();
}
// Ortadaki kayalık: yassı, gri; kıyıya bakan yüzünde demir bağlama halkası (kayık yanaşabilir). Her karede boş.
function kayalik(K, t) {
  const { ctx } = K, { x, y } = KAYA;
  const ko = 4 * Math.sin(TAU * t / 2.6);
  K.ell(x, y + 58, 190 + ko, 22, '#9FD0C6', 0);
  // arka iri kaya (sağda, yüksek)
  ctx.beginPath(); ctx.moveTo(x + 30, y + 54); ctx.lineTo(x + 46, y - 34); ctx.lineTo(x + 92, y - 66); ctx.lineTo(x + 146, y - 52); ctx.lineTo(x + 176, y - 4); ctx.lineTo(x + 180, y + 54); ctx.closePath(); K.fs('#7E7A72', LW * 0.8);
  ctx.beginPath(); ctx.moveTo(x + 92, y - 66); ctx.lineTo(x + 104, y - 10); ctx.lineTo(x + 150, y + 20); ctx.lineWidth = 3.5; ctx.strokeStyle = '#5E5A54'; ctx.stroke();
  // ana kaya: düz üst yüz (iki kişilik oturma yeri), kırık kenarlar
  ctx.beginPath(); ctx.moveTo(x - 176, y + 56); ctx.lineTo(x - 170, y + 18); ctx.lineTo(x - 140, y - 6); ctx.lineTo(x - 70, y - 16); ctx.lineTo(x + 20, y - 18); ctx.lineTo(x + 80, y - 8);
  ctx.lineTo(x + 112, y + 16); ctx.lineTo(x + 120, y + 56); ctx.closePath(); K.fs('#9A958B', LW * 0.8);
  ctx.beginPath(); ctx.moveTo(x - 140, y - 6); ctx.lineTo(x - 70, y - 16); ctx.lineTo(x + 20, y - 18); ctx.lineTo(x + 80, y - 8); ctx.lineTo(x + 60, y + 8); ctx.lineTo(x - 120, y + 10); ctx.closePath(); K.fs('#B4AFA4', LW * 0.5);
  for (const [a0, b0, a1, b1] of [[-150, 26, -120, 50], [-60, 20, -48, 52], [30, 18, 50, 46], [86, 22, 100, 50]]) K.line(x + a0, y + b0, x + a1, y + b1, 3.5, '#6E6A62');
  // önde küçük taş
  ctx.beginPath(); ctx.moveTo(x - 210, y + 60); ctx.quadraticCurveTo(x - 214, y + 34, x - 186, y + 30); ctx.quadraticCurveTo(x - 160, y + 32, x - 156, y + 60); ctx.closePath(); K.fs('#8E8A82', LW * 0.6);
  // yosun şeridi
  ctx.beginPath(); ctx.moveTo(x - 176, y + 50); ctx.lineTo(x + 180, y + 50); ctx.lineWidth = 7; ctx.strokeStyle = '#6F8A4A'; ctx.stroke();
  // demir bağlama halkası (kıyıya bakan yüzde)
  K.rect(x - 158, y + 22, 14, 10, '#5A5F5A', 2.5, 2);
  ctx.beginPath(); ctx.arc(x - 151, y + 42, 12, 0, TAU); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 4.5; ctx.strokeStyle = '#7A7F7A'; ctx.stroke();
  ctx.save(); ctx.globalAlpha = 0.7;
  for (let i = 0; i < 4; i++) { const o = 10 * Math.sin(TAU * (t / 2.1 + i * 0.33)); K.line(x - 170 + i * 100 + o, y + 70 + (i % 2) * 6, x - 120 + i * 100 + o, y + 70 + (i % 2) * 6, 4, '#9FD0C6'); }
  ctx.restore();
}
function gol(K, t) {
  const { ctx } = K;
  ctx.fillStyle = GOK; ctx.fillRect(-900, -1600, 3200, UFUK + 1600);
  for (let i = 0; i < 3; i++) { const xx = -500 + ((i * 760 + t * (9 + i * 3)) % 2500); bulut(K, xx, -470 + (i % 2) * 70, 1.1 - i * 0.15); }
  daglar(K);
  ctx.fillStyle = SU; ctx.fillRect(-900, UFUK, 3200, KIYI - UFUK + 60);
  koy(K, t);
  ctx.save(); ctx.globalAlpha = 0.55;
  for (let i = 0; i < 26; i++) {
    const r = H.mulberry32(700 + i), yy = UFUK + 30 + r() * (KIYI - UFUK - 70), w = 30 + 60 * ((yy - UFUK) / (KIYI - UFUK)), x0 = -700 + r() * 2600;
    if (Math.abs(yy - KAYA.y - 10) < 50 && Math.abs(x0 - KAYA.x) < 200) continue;
    const xx = x0 + 22 * Math.sin(TAU * (t / (3 + r() * 2) + r()));
    K.line(xx, yy, xx + w, yy, 4 + 3 * ((yy - UFUK) / (KIYI - UFUK)), '#9FD0C6');
  }
  ctx.restore();
  kayalik(K, t);
  for (let i = 0; i < 2; i++) { const xx = -300 + ((t * (34 + i * 10) + i * 900) % 2200); marti(K, xx, 470 + i * 110 + 14 * Math.sin(t * 0.8 + i), t, 0.9 - i * 0.2, i * 0.37); }
}
function kiyi(K, t, { dalga = 0 } = {}) {
  const { ctx } = K;
  ctx.fillStyle = SU; ctx.beginPath(); ctx.moveTo(SAN.cx - SAN.L / 2 - 40, SAN.wl + 2 + 3.5 * Math.sin(TAU * t / 2.8));
  for (let x = SAN.cx - SAN.L / 2 - 40; x <= SAN.cx + SAN.L / 2 + 60; x += 20) ctx.lineTo(x, SAN.wl + 2 + 3.5 * Math.sin(TAU * t / 2.8) + 4 * Math.sin(x / 40 + t * 2));
  ctx.lineTo(SAN.cx + SAN.L / 2 + 60, KIYI + 20); ctx.lineTo(SAN.cx - SAN.L / 2 - 40, KIYI + 20); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.globalAlpha = 0.6; for (let i = 0; i < 4; i++) { const xx = SAN.cx - 200 + i * 120 + 14 * Math.sin(t * 1.3 + i); K.line(xx, SAN.wl + 8, xx + 60, SAN.wl + 8, 4, '#9FD0C6'); } ctx.restore();
  const kenar = x => KIYI + 8 * Math.sin(x / 90) + 5 * Math.sin(x / 37 + 1.3);
  ctx.beginPath(); ctx.moveTo(-900, kenar(-900)); for (let x = -900; x <= 2300; x += 20) ctx.lineTo(x, kenar(x)); ctx.lineTo(2300, 2400); ctx.lineTo(-900, 2400); ctx.closePath(); K.fs(KUM, LW * 0.7);
  const ko = 6 + 6 * Math.sin(TAU * t / 3.1);
  ctx.beginPath(); for (let x = -900; x <= 2300; x += 20) { const y = kenar(x) + ko; x === -900 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
  ctx.lineWidth = 6; ctx.strokeStyle = '#F4F7F2'; ctx.stroke();
  if (dalga > 0.01) {
    const yU = KIYI + 6 + 170 * dalga, x0 = KOP.x - 230, x1 = KOP.x + 60;
    ctx.beginPath(); ctx.moveTo(x0, kenar(x0) + 2);
    ctx.bezierCurveTo(x0 + 40, yU, x1 - 40, yU + 6, x1, kenar(x1) + 2); ctx.closePath();
    ctx.fillStyle = SU; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x0 + 20, kenar(x0) + 8); ctx.bezierCurveTo(x0 + 50, yU + 2, x1 - 50, yU + 8, x1 - 20, kenar(x1) + 8);
    ctx.lineWidth = 7; ctx.strokeStyle = '#F4F7F2'; ctx.stroke();
  }
  const r = H.mulberry32(177);
  for (let i = 0; i < 40; i++) { const x = -500 + r() * 2400, y = KIYI + 60 + r() * 420; K.ell(x, y, 8 + r() * 10, 5 + r() * 5, r() < 0.5 ? KUM2 : '#C9AE84', 0); }
  for (const [x, y] of [[120, 1790], [760, 1830], [1100, 1760], [520, 1900]]) { K.ell(x, y, 22, 11, '#B8A888', LW * 0.5); }
  for (const [x, s] of [[-70, 1], [1800, -1]]) for (let i = 0; i < 6; i++) { const a = s * (0.25 - i * 0.1) + 0.04 * Math.sin(TAU * t / 2.6 + i); K.line(x + i * 18 * s, 1540, x + i * 18 * s + Math.sin(a) * 230, 1540 - Math.cos(a) * 230, 9, '#6F8A4A'); }
  K.rect(KAZIK[0] - 13, KAZIK[1] - 96, 26, 100, '#7A4E2E', LW * 0.7, 6);
  const by = 3.5 * Math.sin(TAU * t / 2.8);
  ctx.beginPath(); ctx.moveTo(KAZIK[0] + 6, KAZIK[1] - 78); ctx.quadraticCurveTo(KAZIK[0] + 30, KAZIK[1] - 50 + by, SAN.cx - SAN.L / 2 + 14, SAN.wl - 104 + by);
  ctx.lineWidth = 6; ctx.strokeStyle = '#D9C79E'; ctx.stroke();
}

function daglar(K) {   // karşı kıyının ardındaki dağlar: iki düz kat
  const { ctx } = K;
  K.poly([[-900, UFUK], [-900, 120], [-560, -120], [-250, 150], [60, -260], [420, 60], [700, -180], [1010, 110], [1330, -300], [1700, 40], [2000, -140], [2300, 100], [2300, UFUK]], '#9FC0B4', LW * 0.6);
  K.poly([[-900, UFUK], [-900, 420], [-520, 300], [-180, 470], [200, 250], [560, 440], [900, 280], [1240, 460], [1600, 300], [1960, 450], [2300, 330], [2300, UFUK]], '#7FA98F', LW * 0.6);
  ctx.lineWidth = 1;
}
function onPlan(K) { for (let i = 0; i < 14; i++) K.ell(-240 + i * 170, 1960 + (i % 2) * 18, 46, 20, '#B8A888', LW * 0.5); }
// Dünya uzayında hap etiket (kamera içinde çizilir): a anında yayla gelir; z kameranın zoom'u (yazı ekranda ≥ 50 px)
function etiket(K, t, a, [x, y], metin, z, b = 1e9) {
  if (t < a || t >= b) return; const c = K.ctx, u = spring(t - a, 320, 30), fs = 56 / z;
  c.save(); c.translate(x, y); c.scale(u, u); c.font = `900 ${fs}px Rubik`; const w = c.measureText(metin).width + fs * 1.1;
  c.beginPath(); c.roundRect(-w / 2, -fs * 0.75, w, fs * 1.5, fs * 0.75); c.fillStyle = HARDAL; c.fill(); c.lineWidth = LW / z; c.strokeStyle = INK; c.stroke();
  K.text(metin, 0, fs * 0.36, fs, INK, 900); c.restore();
}
function halka(K, t, a, [x, y, rx, ry]) {
  if (t < a) return; const v = spring(t - a, 320, 30), c = K.ctx;
  c.save(); c.beginPath(); c.ellipse(x, y, rx * v, ry * v, 0, 0, TAU); c.lineWidth = 18; c.strokeStyle = INK; c.stroke(); c.lineWidth = 10; c.strokeStyle = KIREMIT; c.stroke(); c.restore();
}
function martiKonmus(K, [x, y]) { K.ell(x, y - 22, 30, 18, '#FBF6EC', LW * 0.6); K.circ(x - 26, y - 42, 13, '#FBF6EC', LW * 0.6); K.poly([[x - 40, y - 44], [x - 56, y - 40], [x - 40, y - 37]], HARDAL, 3); K.circ(x - 29, y - 45, 3, INK, 0); K.line(x, y - 4, x, y + 4, 4, HARDAL); }
// Çakır'ın tasmasının dünya noktası (kopek() ile aynı dönüşüm)
function tasma([x, y], o) { const e = o.egim || 0, c = Math.cos(e), s = Math.sin(e), vx = 87, vy = -187, lx = -62 + vx * c - vy * s, ly = -10 + vx * s + vy * c; return [x + (o.yon ?? 1) * lx * KOP.k, y + ly * KOP.k]; }

// ═══════════ build ═══════════
const kisiP = (key, o = {}) => H.kisi(key, { x: X[key], y: 1500, s: SC[key], ...POZ.dur, expr: IF.rahat, ...o, head: { tilt: 0, look: [0, 0.02], ...(o.head || {}) } });
const BAS = {}; for (const k of [DF, HN, ZE, EL, KR]) BAS[k] = H.eklem(k, kisiP(k), 'head');
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const kes = { genis: T('k1') - 0.05, pan: T('k2') - 0.05, yuzme: T('r1') - 0.05, kisi: T('r2') - 0.05, kurek: T('r3') - 0.05, kaya: T('r4') - 0.05, hatice: T('r6') - 0.05, eltiler: T('r7') - 0.05, elif: T('r9') - 0.05, uc: T('r10') - 0.05, soru: T('q1') - 0.05, sayac: cd0 };
  const sira = ['kanca', 'genis', 'pan', 'yuzme', 'kisi', 'kurek', 'kaya', 'hatice', 'eltiler', 'elif', 'uc', 'soru', 'sayac'];
  const plan = t => { let id = 'kanca'; for (const k of sira.slice(1)) if (t >= kes[k]) id = k; return id; };
  return { T, tl, ep, kes, plan, cd, cd0, buldum: T('d3'), son: T('d6>') + 0.095 };
}
// Kamera: [zoom, cx, cy]; plan içinde yalnız yavaş itme ya da tek yumuşak kayma
function kamera(id, t, S) {
  const { T, kes } = S, q = t - (kes[id] ?? 0);
  const P = ([z0, x], hiz = 0.004, qq = q) => { const z = z0 * (1 + hiz * qq); return [z, x, CY(z, YF)]; };
  if (id === 'kanca') return P([1.33, 1274], 0.004, t);
  if (id === 'genis') return P(GEN, 0.004);
  if (id === 'pan') { const u = ease.state(seg(t, T('k2:10') - 0.55, 0.85)), z = Math.exp(lerp(Math.log(SOL[0]), Math.log(SAG[0]), u)); return [z, lerp(SOL[1], SAG[1], u), CY(z, YF)]; }
  if (id === 'yuzme') return P(SAG, 0);
  if (id === 'kisi') return P(DKK, 0.004);
  if (id === 'kurek') return P(SOL, 0.003);
  if (id === 'kaya') return P(DKK, 0.004);
  if (id === 'hatice') return P([1.06, 754], 0);
  if (id === 'eltiler' || id === 'elif') return P(SAG, 0.004, t - kes.eltiler);
  if (id === 'uc') return t < T('r10:2') - 0.05 ? P(GEN, 0.004) : P(DKK, 0.004, t - T('r10:2'));
  if (id === 'soru') return P(SOL, 0.003);
  const s = t - S.cd0; return s < 5 ? [1.2 + 0.006 * s, 420, CY(1.2, 1685)] : [0.95 + 0.006 * (s - 5), 1078, CY(0.95, 1560)];   // sayaç: iki plan (soldaki dörtlü, sonra sağdakiler ve kayık); altyazı yok, ayak çizgisi aşağıda
}

// ═══════════ Tek mekân: göl kıyısı ═══════════
function sahne(K, t, S, id, z) {
  const { T, tl } = S, u10 = t - S.cd0, sayacta = id === 'sayac';
  const KOY_N = [KOY.x, KOY.y - 60], KAMERA = [0, 0.02];
  gol(K, t);
  const otur = sandal(K, t);
  const dalgaT = T('r1:1') + 0.1, dalga = id === 'yuzme' ? pIn(t, dalgaT, dalgaT + 0.9, 0.42, 0.6) : 0;
  kiyi(K, t, { dalga });

  // ——— temel pozlar: herkes anlatan Defne Hanım'a bakar ———
  const dp = kisiP(DF, { head: { look: KAMERA } }), dO = {};
  const hp = kisiP(HN, { head: { look: bakF(BAS[HN], BAS[DF]) } }), hO = {};
  const zp = kisiP(ZE, { head: { look: bakF(BAS[ZE], BAS[DF]) } }), zO = {};
  const ep = kisiP(EL, { head: { look: bakF(BAS[EL], BAS[DF]) } }), eO = {};
  const kp = kisiP(KR, { head: { look: bakF(BAS[KR], BAS[DF]) } }), kO = {};
  dp.talk = talkAt(tl, 'defne', t); kp.talk = talkAt(tl, 'hikmet', t);
  // Çakır: r8'in sonundan sayaca kadar sola (aileye) dönük oturur
  const ko = { x: KOP.x, y: KOP.y, yon: 1, kuyruk: 0.18 * Math.sin(TAU * t / 0.9), kulak: 0.5, hirla: 0, dil: 0.7, geri: 0, pati: 0, bas: 0, egim: 0 };
  let hKurek = { G: [X[HN] + 72, 1322], a: 0 }, kKurek = { G: [X[KR] - 78, 1300], a: 0 };
  const ZEL = H.elYeri(ZE, zp, 'R', 'asagi'), EEL = H.elYeri(EL, ep, 'L', 'yan'), EL0 = [lerp(ZEL[0], EEL[0], 0.5), Math.max(ZEL[1], EEL[1]) - 6];
  let elTut = EL0, tut = 0, isaret = null, isaretR = null, kIsaret = null, halkalar = null, parmakK = 0;

  // ═══ 1 · Kanca: Çakır kayığa atılmış, Defne Hanım tasmasından tutuyor ("Dur Çakır, kayık iki kişilik!") ═══
  if (id === 'kanca') {
    const cek = ease.state(seg(t, 1.0, 0.7)), ger = (1 - cek) * Math.sin(TAU * t / 0.3);
    ko.x = lerp(KOP.x + 58 + 7 * ger, KOP.x, cek); ko.y = lerp(KOP.y - 25, KOP.y, cek); ko.egim = lerp(-0.6 - 0.05 * ger, 0, cek); ko.pati = (1 - cek) * (0.5 + 0.5 * Math.sin(TAU * t / 0.24)); ko.dil = 1; ko.kulak = lerp(1, 0.4, cek); ko.kuyruk = lerp(0.5 * Math.sin(TAU * t / 0.25), 0.18 * Math.sin(TAU * t / 0.9), cek);
    tut = 1 - W(t, T('a1>') + 0.02, 0.25);
    const ts = tasma([ko.x, ko.y], ko);
    dp.lean = 8 * tut; dp.expr = mixE(IF.kas, IF.dikkat, 0.5); dp.head = { tilt: 5 * tut, look: kar(bakF(BAS[DF], [ko.x, ko.y - 200], 260, 300), bakF(BAS[DF], otur[0], 300, 300), pIn(t, T('a1:2') - 0.1, T('a1>') + 0.1, 0.25)) };
    if (tut > 0.01) dO.R = [[ts[0] - 4, ts[1] - 4], tut, 'A'];
    const ikaz = pIn(t, -1, T('a1>') - 0.1, 0.25, 0.3); dp.armL = { sh: lerp(12, 168, ikaz), el: lerp(-10, -10 + 8 * Math.sin(TAU * t / 0.45), ikaz) };   // sol el: parmak sallar
    for (const [p, k] of [[zp, ZE], [ep, EL], [hp, HN], [kp, KR]]) p.head.look = bakF(BAS[k], [ko.x, ko.y - 150]);
  }
  // ═══ 2 · Geniş: karşı köyde düğün; Defne Hanım köyü gösterir, herkes oraya bakar ═══
  if (id === 'genis') {
    const g = pIn(t, T('k1:1') - 0.2, T('k1:5') - 0.1, 0.3);
    if (g > 0.01) { dO.L = [[X[DF] - 150, 1130], g, 'B']; dp.head.look = kar(KAMERA, bakF(BAS[DF], KOY_N), g); if (g > 0.6) isaret = KOY_N; }
    const hep = W(t, T('k1:5') - 0.1, 0.3);
    for (const [p, k] of [[zp, ZE], [ep, EL], [hp, HN], [kp, KR]]) p.head.look = kar(bakF(BAS[k], KOY_N), bakF(BAS[k], BAS[DF]), hep);
    ep.expr = IF.gulus; const sal = pIn(t, T('k1:3'), T('k1>') + 0.2, 0.3); ep.armR = { sh: lerp(16, 150, sal), el: lerp(-30, 10 + 16 * Math.sin(t * 9), sal) };
    if (hep > 0.5) { dp.expr = IF.tebessum; H.onayla(kp, t, T('k1:5'), 1, 0.4); }
    ko.kuyruk = 0.3 * Math.sin(TAU * t / 0.5);
  }
  // ═══ 3 · Kimler gidiyor: adı geçen selam verir (kamera Hatice Nine ile Kerem'den öbürlerine kayar) ═══
  if (id === 'pan') {
    hp.head.look = KAMERA; kp.head.look = KAMERA; zp.head.look = KAMERA; ep.head.look = KAMERA;
    hp.expr = IF.tebessum; H.onayla(hp, t, T('k2:0') + 0.05, 1, 0.42);
    const kk = pIn(t, T('k2:3') - 0.1, T('k2:4') + 0.3, 0.25); kKurek = { G: [kKurek.G[0], kKurek.G[1] - 40 * kk], a: 0 }; if (t > T('k2:3') - 0.1) kp.expr = IF.gulus;
    if (t > T('k2:6') - 0.1) zp.expr = IF.tebessum; H.onayla(zp, t, T('k2:6') + 0.05, 1, 0.4);
    const sal = pIn(t, T('k2:9') - 0.1, T('k2:10') + 0.3, 0.25); ep.armR = { sh: lerp(16, 150, sal), el: lerp(-30, 10 + 16 * Math.sin(t * 9), sal) }; if (sal > 0.1) ep.expr = IF.gulus;
    if (t >= T('k2:10') - 0.1) { ko.kulak = 0.5 + 0.5 * W(t, T('k2:10') - 0.1, 0.25); ko.kuyruk = 0.34 * Math.sin(TAU * t / 0.45); ko.bas = -0.12 * pIn(t, T('k2:10'), T('k2:12'), 0.2); }
    const sira = [[T('k2:6'), BAS[ZE]], [T('k2:9'), BAS[EL]], [T('k2:10'), kopekBas()]];
    dp.head.look = bakF(BAS[DF], [X[HN], 1000]); for (const [tt, h] of sira) if (t >= tt - 0.12) dp.head.look = bakF(BAS[DF], h);
    const ben = pIn(t, T('k2:12') - 0.12, T('k2>') + 0.5, 0.26);
    if (ben > 0.01) { dO.L = [H.elYeri(DF, dp, 'L', 'gogus'), ben, 'A']; dp.expr = IF.gulus; dp.head.look = KAMERA; }
  }
  // ═══ 4 · Kimse yüzemez, Çakır da: dalga ayaklara gelir; Elif annesine sokulur, Çakır geri kaçar ═══
  if (id === 'yuzme') {
    const kac = pIn(t, dalgaT + 0.3, dalgaT + 1.5, 0.24, 0.5);
    ko.geri = kac; ko.pati = pIn(t, dalgaT + 0.28, dalgaT + 0.95, 0.2, 0.3); ko.kulak = lerp(0.5, 0.1, kac); ko.dil = 1 - kac; ko.bas = 0.18 * kac; ko.kuyruk = lerp(ko.kuyruk, -0.5, kac);
    const asagi = W(t, dalgaT - 0.1, 0.3);
    zp.head.look = kar(zp.head.look, [0.2, 0.4], asagi); ep.head.look = kar(ep.head.look, [0.1, 0.4], asagi); ep.expr = mixE(IF.rahat, IF.kas, asagi); zp.expr = mixE(IF.rahat, IF.kas, asagi * 0.6);
    const sok = pIn(t, dalgaT + 0.2, dalgaT + 9, 0.3); ep.x = X[EL] - 26 * sok; elTut = [EL0[0] - 14 * sok, EL0[1] - 8 * sok];
    const hayir = Math.sin(TAU * (t - T('r1')) / 0.5) * pIn(t, T('r1'), T('r1:1') + 0.35, 0.15); dp.head.look = [0.3 * hayir, 0.02];
    if (t > T('r1:2') - 0.15) dp.head.look = bakF(BAS[DF], kopekBas(ko));
  }
  // ═══ 5 · Çakır da bir kişi sayılır: kayığın iki oturağı, Çakır'ın başında "1 kişi" ═══
  if (id === 'kisi') {
    const g = pIn(t, T('r2') - 0.02, T('r2>') + 0.4, 0.28);
    dp.head.look = bakF(BAS[DF], kopekBas(), 260, 300); dp.expr = IF.tebessum; dp.head.tilt = -4 * g; H.onayla(dp, t, T('r2:4'), 1, 0.4);
    ko.kulak = 0.5 + 0.5 * W(t, T('r2'), 0.25); ko.kuyruk = 0.34 * Math.sin(TAU * t / 0.45); ko.bas = -0.14 * pIn(t, T('r2:2'), T('r2>') + 0.5, 0.25);
  }
  // ═══ 6 · Kürek yalnız Hatice Nine ile Kerem'de: adı geçen küreğini kaldırır ═══
  if (id === 'kurek') {
    const hk = pIn(t, T('r3:3') - 0.12, T('r3>') + 0.6, 0.3, 0.35), kk = pIn(t, T('r3:6') - 0.12, T('r3>') + 0.6, 0.3, 0.35);
    hKurek = { G: [hKurek.G[0] + 8 * hk, hKurek.G[1] - 110 * hk], a: -0.05 * hk }; kKurek = { G: [kKurek.G[0] - 8 * kk, kKurek.G[1] - 110 * kk], a: 0.05 * kk };
    hp.head.look = KAMERA; kp.head.look = bakF(BAS[KR], BAS[HN]);
    if (hk > 0.01) hp.expr = IF.emin; if (kk > 0.01) { kp.expr = IF.gulus; kp.head.look = KAMERA; }
  }
  // ═══ 7 · Kayalık eki: kamera kayıktan ortadaki kayalığa kayar; kayalık boş, kimse görünmez ═══
  if (id === 'kaya') {   // Defne Hanım kayalığı gösterir (bütün kurallar gibi); kayalık boş
    const g = pIn(t, T('r4:1') - 0.1, T('r5:3'), 0.3);
    dp.head.look = kar(KAMERA, bakF(BAS[DF], [KAYA.x, KAYA.y], 300, 300), g);
    if (g > 0.01) { dO.R = [[X[DF] + 150, 1130], g, 'B']; if (g > 0.6) isaretR = [KAYA.x - 120, KAYA.y]; }
    ko.bas = -0.1 * g; ko.kulak = 0.5 + 0.3 * g;
  }
  // ═══ 8 · Kerem yokken (kadrajda yok) Hatice Nine gelinlere ters bakar, küreği kuma vurur; gelinler de ters bakar ═══
  if (id === 'hatice') {
    const sol = W(t, T('r6') + 0.02, 0.22), sag = W(t, T('r6:7') - 0.05, 0.25), ters = W(t, T('r6') + 0.02, 0.3), kavga = W(t, T('r6:9') - 0.08, 0.24);   // ters bakış replikle başlar: önce Zehra'ya, "benimle"de Defne Hanım'a
    hp.head.look = kar(kar([0.1, 0.03], bakF(BAS[HN], BAS[ZE], 300), sol), bakF(BAS[HN], BAS[DF], 520), sag); hp.expr = mixE(IF.notr, IF.kizgin, 0.75 * ters); hp.head.tilt = 5 * ters;
    zp.head.look = bakF(BAS[ZE], BAS[HN], 300); dp.head.look = kar(KAMERA, bakF(BAS[DF], BAS[HN], 560), ters);
    zp.expr = mixE(IF.notr, IF.kizgin, 0.7 * kavga); dp.expr = mixE(IF.notr, IF.kizgin, 0.7 * kavga); zp.head.tilt = -5 * kavga; zp.lean = 3 * kavga; dp.lean = 2 * kavga;
    if (kavga > 0.01) zp.armL = { sh: lerp(12, 38, kavga), el: lerp(-10, -118, kavga) };   // Zehra: el belde
    const vur = Math.sin(Math.PI * seg(t, T('r6:9') + 0.02, 0.3)) + Math.sin(Math.PI * seg(t, T('r6:10'), 0.3)); hKurek = { G: [hKurek.G[0], hKurek.G[1] - 30 * vur], a: 0 };
    ep.head.look = kar(bakF(BAS[EL], BAS[ZE]), bakF(BAS[EL], BAS[HN], 420), kavga); ep.expr = mixE(IF.rahat, IF.kas, kavga);
    ko.dil = 1 - kavga; ko.kulak = lerp(0.5, 0.1, kavga); ko.bas = 0.12 * kavga;
  }
  // ═══ 9 · Eltiler ters bakışır; Elif annesinin elini çeker, ikisi yumuşar. Sonra Çakır ikisine de hırlar ═══
  if (id === 'eltiler') {
    const A = T('r7:2') - 0.1, sus = W(t, T('r7:7') + 0.25, 0.35), ters = W(t, A + 0.25, 0.3) * (1 - sus), r8 = t >= T('r8') - 0.1;
    dp.head.look = kar(KAMERA, bakF(BAS[DF], BAS[ZE], 300), W(t, A, 0.25)); zp.head.look = bakF(BAS[ZE], BAS[DF], 300);
    dp.expr = mixE(IF.notr, IF.kizgin, 0.7 * ters); zp.expr = mixE(IF.notr, IF.kizgin, 0.7 * ters); dp.head.tilt = 4 * ters; zp.head.tilt = -5 * ters; dp.lean = -3 * ters; zp.lean = 3 * ters;
    const cek = Math.sin(Math.PI * seg(t, T('r7:7') - 0.05, 0.3)) + Math.sin(Math.PI * seg(t, T('r7:7') + 0.32, 0.3));
    elTut = [EL0[0] + 10 * cek, EL0[1] + 14 * cek]; ep.head.look = t >= T('r7:7') - 0.15 ? bakF(BAS[EL], BAS[ZE], 200, 260) : bakF(BAS[EL], BAS[DF]); ep.expr = t < T('r7:7') - 0.15 ? mixE(IF.rahat, IF.kas, ters) : IF.rahat;
    if (sus > 0.01) { dp.expr = mixE(dp.expr, IF.tebessum, sus); zp.expr = mixE(zp.expr, IF.tebessum, sus); zp.head.look = kar(zp.head.look, bakF(BAS[ZE], BAS[EL], 200, 260), sus); dp.head.look = kar(dp.head.look, bakF(BAS[DF], BAS[EL], 300, 300), sus); if (!r8) ep.expr = IF.gulus; }
    ko.dil = 1 - ters; ko.kulak = lerp(0.5, 0.2, ters);
    if (!r8) {   // sürekli oyun: Elif ikisine sırayla bakar, Çakır başını çevirir, eltiler söylenir gibi baş sallar
      const sw = Math.sin(TAU * (t - A) / 1.3), on = W(t, A, 0.3);
      if (t < T('r7:7') - 0.15) ep.head.look = kar(ep.head.look, [0.55 * sw, -0.12], on * 0.9);
      ko.bas = -0.16 * on * (0.5 + 0.5 * sw); ko.kuyruk = 0.34 * Math.sin(TAU * t / 0.45);
      dp.head.tilt += 3 * ters * Math.sin(TAU * (t - A) / 0.7); zp.head.tilt += 3 * ters * Math.sin(TAU * (t - A) / 0.7 + 2); dp.lean += 1.5 * sus * Math.sin(TAU * t / 1.1); zp.lean += 1.5 * sus * Math.sin(TAU * t / 1.1 + 1);
      const om = pIn(t, T('r7:7') + 0.5, T('r8') - 0.15, 0.3); if (om > 0.01) { ep.armR = { sh: lerp(16, 150, om), el: lerp(-30, 10 + 16 * Math.sin(t * 9), om) }; }   // Elif sevinip el sallar
    }
    if (r8) {   // Çakır gelinlere döner, hırlar; Defne Hanım geri çekilir, Zehra Elif'i kendine çeker; sonra yine kayığa döner
      const B = T('r8:6') - 0.12, don = W(t, B, 0.3) * (1 - W(t, T('r8>') + 0.2, 0.3)), h1 = pIn(t, B + 0.2, T('r8>') + 0.1, 0.18, 0.25);
      ko.yon = lerp(1, -1, don); ko.hirla = 0.9 * h1; ko.kulak = lerp(0.5, 0, h1); ko.dil = 1 - W(t, B, 0.2) + W(t, T('r8>') + 0.3, 0.3); ko.kuyruk = lerp(ko.kuyruk, -0.4, h1); ko.bas = -0.1 * h1 + 0.03 * h1 * Math.sin(TAU * t / 0.12);
      const bk = W(t, B, 0.25); dp.head.look = kar(dp.head.look, bakF(BAS[DF], kopekBas(ko), 260, 300), bk); zp.head.look = kar(zp.head.look, bakF(BAS[ZE], kopekBas(ko), 520, 300), bk); ep.head.look = kar(ep.head.look, [0.6, 0.25], bk);
      dp.expr = mixE(IF.tebessum, IF.kas, h1); zp.expr = mixE(IF.tebessum, IF.kas, h1); ep.expr = mixE(IF.rahat, IF.kas, h1);
      dp.lean = -5 * h1; dp.x = X[DF] - 18 * h1; zp.lean = -3 * h1; ep.x = X[EL] - 20 * h1; elTut = [EL0[0] - 12 * h1, EL0[1] - 6 * h1];
      if (h1 > 0.01) { dp.armL = { sh: lerp(12, 30, h1), el: lerp(-10, -100, h1) }; dp.armR = { sh: lerp(16, 30, h1), el: lerp(-30, -100, h1) }; }
    }
  }
  // ═══ 10 · Elif büyüksüz kalamaz: suya doğru bir adım atar, Zehra elinden geri çeker ═══
  if (id === 'elif') {
    const A = T('r9') + 0.05, B = T('r9:3') - 0.05, git = W(t, A, 0.35) * (1 - W(t, B, 0.3)), don = W(t, B, 0.35), ikaz = pIn(t, B + 0.3, T('r9>') + 0.75, 0.25, 0.3);
    const adim = Math.abs(Math.sin(Math.PI * seg(t, A, 0.35) * 2)) * (t < A + 0.35 ? 1 : 0);   // iki küçük adım
    ep.x = X[EL] + 70 * git; ep.y = 1500 - 8 * adim; ep.lean = 9 * git - 5 * don * (1 - W(t, B + 0.4, 0.3)); elTut = [EL0[0] + 44 * git, EL0[1] - 6 * git];
    ep.armR = { sh: lerp(16, 96, git), el: lerp(-30, -6, git) };   // boş eliyle suyu gösterir
    ep.head.look = kar(kar(bakF(BAS[EL], BAS[DF]), [0.7, 0.05], W(t, A, 0.2)), bakF(BAS[EL], BAS[ZE], 200, 260), don); ep.expr = don > 0.5 ? mixE(IF.kas, IF.gulus, W(t, T('r9>') + 0.3, 0.3)) : IF.merak;
    zp.head.look = bakF(BAS[ZE], [ep.x, BAS[EL][1]], 200, 260); zp.expr = mixE(mixE(IF.rahat, IF.kas, W(t, A + 0.2, 0.25)), IF.tebessum, W(t, T('r9>') + 0.5, 0.3)); zp.lean = 5 * git - 4 * don * (1 - W(t, B + 0.45, 0.3));
    const hayir = Math.sin(TAU * (t - B) / 0.42) * ikaz; zp.head.look = [zp.head.look[0] + 0.22 * hayir, zp.head.look[1]];
    if (ikaz > 0.01) zp.armL = { sh: lerp(12, 62, ikaz), el: lerp(-10, -112 + 16 * Math.sin(TAU * (t - B) / 0.36), ikaz) };   // Zehra parmak sallar
    dp.head.look = kar(KAMERA, bakF(BAS[DF], [ep.x, BAS[EL][1]], 300, 300), pIn(t, A + 0.2, T('r9>') + 0.2, 0.3)); ko.bas = 0.1 * git;
  }
  // ═══ 11 · Kıyı, kayalık, kayık: geniş plan, üç halka ═══
  if (id === 'uc') {
    const g = pIn(t, T('r10:1') - 0.25, T('r10>') + 0.2, 0.3);
    const B = t >= T('r10:2') - 0.05;
    if (!B) { dO.L = [[X[DF] - 130, 1200], g, 'B']; dp.head.look = bakF(BAS[DF], [600, 1500]); }
    else { dO.R = [[X[DF] + 150, 1150], g, 'B']; dp.head.look = t < T('r10:4') - 0.1 ? bakF(BAS[DF], [KAYA.x, KAYA.y], 300, 300) : bakF(BAS[DF], otur[0], 300, 300); if (g > 0.6) isaretR = t < T('r10:4') - 0.1 ? [KAYA.x - 120, KAYA.y] : [SAN.cx - 150, SAN.wl - 70]; }
    halkalar = [[1e9, [0, 0, 1, 1]], [T('r10:2') - 0.02, [KAYA.x, KAYA.y + 8, 240, 105]], [T('r10:4') - 0.04, [SAN.cx, SAN.wl - 62, 245, 100]]];
  }
  // ═══ 12 · Soru: Kerem annesine döner ("E anne, hepimiz karşıya nasıl geçeceğiz?") ═══
  if (id === 'soru') {
    const don = W(t, T('q1') - 0.05, 0.25), karsi = pIn(t, T('q1:3') - 0.2, T('q1:4') + 0.1, 0.25, 0.3), nasil = W(t, T('q1:4'), 0.3);
    kp.head.look = kar(KAMERA, bakF(BAS[KR], BAS[HN], 260), don); kp.expr = mixE(IF.merak, IF.kas, nasil); kp.head.tilt = 5 * nasil;
    kO.R = [[X[KR] + 112, 1205 + 8 * Math.sin(t * 6)], Math.max(0.01, don), 'B'];   // avuç annesine açık (yüzünü kapatmaz)
    kp.head.look = kar(kp.head.look, [0.55, -0.3], karsi);
    hp.head.look = kar(bakF(BAS[HN], BAS[KR], 260), [0.55, -0.05], W(t, T('q1:3'), 0.4)); hp.expr = mixE(IF.notr, IF.dusun2, nasil);
    H.omuzSilk(kp, t, T('q1>') + 0.1, 1.2);
  }
  // ═══ Sayaç: herkes düşünür; her saniye bir hareket ═══
  if (sayacta || t >= S.cd) {
    const u = Math.min(u10, 10.2);
    kp.expr = IF.dusun2; hp.expr = IF.dusun2; zp.expr = IF.dusun; dp.expr = IF.dusun; ep.expr = IF.merak;
    parmakK = pIn(t, S.cd0 + 0.5, S.cd0 + 3.6, 0.3) > 0.5 ? Math.min(6, 1 + Math.floor((u - 0.8) / 0.42)) : 0;   // Kerem parmakla sayar: altı yolcu
    const say = pIn(t, S.cd0 + 0.4, S.cd0 + 3.7, 0.3); kO.R = [[X[KR] + 96, 1130], Math.max(0.01, say), 'A'];
    kp.head.look = kar([0.5, 0.1], [0.2, 0.3], say); if (u > 3.8) { kp.armR = { sh: 18, el: lerp(-30, -168, W(t, S.cd0 + 3.8, 0.4)) }; kp.head.look = [0.5 + 0.2 * Math.sin(TAU * u / 3.3), -0.05]; }
    const vur = Math.sin(Math.PI * seg(t, S.cd0 + 1.9, 0.3)) + Math.sin(Math.PI * seg(t, S.cd0 + 2.4, 0.3)) + Math.sin(Math.PI * seg(t, S.cd0 + 4.6, 0.3));
    hKurek = { G: [hKurek.G[0], hKurek.G[1] - 22 * vur], a: 0 }; hp.head.look = [0.45 + 0.25 * Math.sin(TAU * u / 3.7), -0.03];
    zp.head.look = [0.4 * Math.sin(TAU * u / 5.2 + 2), 0.02]; ep.head.look = [0.5 * Math.sin(TAU * u / 3.3), 0.12]; elTut = [EL0[0] + 12 * Math.sin(TAU * u / 1.6), EL0[1]];
    const ce = W(t, S.cd0 + 0.6, 0.4); dp.armR = { sh: lerp(16, 18, ce), el: lerp(-30, -168, ce) }; dp.head.look = [0.4 * Math.sin(TAU * u / 4.6 + 0.6), -0.04 + 0.08 * Math.sin(TAU * u / 3.1)];
    ko.kuyruk = 0.3 * Math.sin(TAU * t / 0.5); ko.dil = 1; ko.bas = 0.1 * Math.sin(TAU * u / 2.7); ko.pati = pIn(t, S.cd0 + 6.3, S.cd0 + 7.2, 0.25); ko.kulak = 0.5 + 0.4 * pIn(t, S.cd0 + 6.1, S.cd0 + 9, 0.3);
    if (t >= S.buldum) { dp.expr = IF.gulus; dp.armR = { sh: lerp(18, 165, W(t, S.buldum, 0.25)), el: -10 }; }
  }

  // ——— çizim: arkadan öne; eldeki nesneler; Çakır en önde ———
  hO.R = [hKurek.G, 1, 'A']; kO.L = [kKurek.G, 1, 'A'];
  zO.R = [elTut, 1, 'A']; eO.L = [[elTut[0] + 4, elTut[1] + 2], 1, 'A'];
  if (halkalar) halka(K, t, ...halkalar[0]);
  if (id === 'kaya') {
    etiket(K, t, T('r5:7') - 0.04, [KAYA.x - 95, KAYA.y - 70], '1', z); etiket(K, t, T('r5:8') - 0.04, [KAYA.x + 15, KAYA.y - 70], '2', z);
  }
  const h = H.oyna(K, t, null, HN, hp, hO); yazma(K, hp); kurek(K, hKurek.G, hKurek.a, 0.95); h.tut('R');
  const k = H.oyna(K, t, null, KR, kp, kO); kurek(K, kKurek.G, kKurek.a, 1); k.tut('L');
  if (kIsaret) k.isaret('R', kIsaret); if (parmakK > 0) k.parmak('R', Math.min(parmakK, 5), { toplam: 5 });
  const zz = H.oyna(K, t, null, ZE, zp, zO), e = H.oyna(K, t, null, EL, ep, eO); toka(K, ep); zz.tut('R'); e.tut('L');
  const d = H.oyna(K, t, null, DF, dp, dO);
  kopek(K, [ko.x, ko.y], ko); if (tut > 0.5) d.tut('R');   // Çakır en önde; tasmayı tutan el onun üstünde
  if (isaret) d.isaret('L', isaret); if (isaretR) d.isaret('R', isaretR);
  if (id === 'uc' && t < T('r10:2') - 0.05 && pIn(t, T('r10:1') - 0.25, T('r10>') + 0.2, 0.3) > 0.6) d.isaret('L', [600, 1520]);
  // oturak etiketleri: açılışta "iki", "kişilik" kelimelerinde; r2'de baştan beri
  const O1 = [otur[0][0], otur[0][1] - 70], O2 = [otur[1][0], otur[1][1] - 70];
  if (id === 'kanca') { etiket(K, t, T('a1:3') - 0.04, O1, '1', z); etiket(K, t, T('a1:4') - 0.04, O2, '2', z); }
  if (id === 'kisi') { etiket(K, t, -1, O1, '1', z); etiket(K, t, -1, O2, '2', z); etiket(K, t, T('r2:2') - 0.04, [KOP.x + 85, 1150], '1 kişi', z); }
  if (sayacta || t >= S.cd) {   // martı kayığın burnuna konar
    const tk = S.cd0 + 6.6, u = ease.state(seg(t, tk - 1.4, 1.4)), kon = [SAN.cx - SAN.L / 2 + 70, SAN.wl - 138 + 3.5 * Math.sin(TAU * t / 2.8)];
    if (t > tk - 1.4 && u < 1) marti(K, lerp(kon[0] + 360, kon[0], u), lerp(kon[1] - 260, kon[1], u) - 40 * Math.sin(Math.PI * u), t, 1.1, 0.2); else if (u >= 1) martiKonmus(K, kon);
  }
  if (halkalar) for (const q of halkalar.slice(1)) halka(K, t, ...q);
  onPlan(K);
}

// ═══════════ Ekran katmanı ═══════════
function kart(K, s, t, a, b = 50, y = 335) {
  const c = K.ctx, u = 0.8 + 0.2 * spring(t - a, 320, 30); c.save(); c.translate(505, y); c.scale(u, u); c.font = `800 ${b}px Rubik`; const w = c.measureText(s).width + 64;
  c.beginPath(); c.roundRect(-w / 2, -44, w, 88, 44); c.fillStyle = KOYU; c.fill(); K.text(s, 0, b * 0.35, b, KREM, 800); c.restore();
}
// Kurallar boyunca üst satır: o an anlatılan şartın kısa hatırlatması (cevabı ve geçiş sırasını ima etmez)
const IPUCU = [['a1:3', 'Kayık 2 kişilik'], ['r1', 'Kimse yüzemez'], ['r2', 'Çakır da 1 kişi sayılır'], ['r3', 'Kürek: Hatice Nine, Kerem'], ['r4', 'Kayık kayalığa da yanaşır'], ['r5:5', 'Kayalıkta toplam 2 kişi'],
  ['r6', 'Kerem yoksa nine–gelin kavga'], ['r7', 'Kerem yoksa eltiler kavga'], ['r7:7', 'Elif varsa eltiler susar'], ['r8', 'Nine, Kerem yoksa Çakır havlar'], ['r9', 'Elif büyüksüz kalamaz'], ['r10', 'Kıyıda, kayalıkta, kayıkta'], ['q1', 'Kayık 2 kişilik · 6 yolcu']];
function ipucu(K, S, t) {
  if (t >= S.cd0) return; let m = 'Herkes karşıya nasıl geçer?', a = -1; for (const [e, s] of IPUCU) { const tt = S.T(e) - 0.05; if (t >= tt) { m = s; a = tt; } }
  if (m) kart(K, m, t, a, 50, 322);
}
const BOLUK = { k1: [0, 5], k2: [0, 4, 10], r5: [0, 4], r6: [0, 4], r7: [0, 7], r8: [0, 6], r10: [0, 3] };   // altyazı parçaları: kelimenin ölçülmüş anında değişir
function parca(q, t, tl) {   // her parça en az 1,25 sn kalır (sonraki replik başlamadıkça)
  const B = BOLUK[q.line.id]; if (!B) return q; const w = q.line.words, kel = q.line.text.split(' '); let k = 0; while (k + 1 < B.length && t >= w[B[k + 1]].t0 - 0.04) k++;
  const a = k ? w[B[k]].t0 - 0.04 : q.line.t0 - 0.04, i = tl.lines.indexOf(q.line), sonra = (tl.lines[i + 1]?.t0 ?? 1e9) - 0.04;
  const b = B[k + 1] ? w[B[k + 1]].t0 - 0.04 : Math.min(Math.max(q.line.t1 + 0.3, a + 1.29), sonra);
  return { ...q, text: kel.slice(B[k], B[k + 1]).join(' '), age: t - a, left: b - t };
}
function altyazi(K, S, t) {
  let q = captionAt(S.tl, t);
  if (!q) { const L = S.tl.lines; for (let i = L.length - 1; i >= 0; i--) if (BOLUK[L[i].id] && t >= L[i].t1 && t < (L[i + 1]?.t0 ?? 1e9) - 0.04) { q = { line: L[i], text: '', age: 0, left: 0 }; break; } }
  if (!q || t >= S.cd0) return; q = parca(q, t, S.tl); if (q.left <= 0) return; const c = K.ctx, L = wrap(c, q.text, 62, 800, 830), u = 0.9 + 0.1 * spring(q.age, 320, 30);
  c.save(); c.translate(505, 1420 - (L.length - 1) * 72); c.scale(u, u); c.globalAlpha = clamp01(q.left / 0.1); c.font = '800 62px Rubik'; c.textAlign = 'center'; c.lineJoin = 'round';
  L.forEach((r, i) => { c.lineWidth = 20; c.strokeStyle = KOYU; c.strokeText(r, 0, i * 72); c.fillStyle = RENK[q.line.who]; c.fillText(r, 0, i * 72); }); c.restore();
}
function sayac(K, t, S) {
  if (t < S.cd0 || t > S.cd) return; const c = K.ctx, dur = S.cd - S.cd0, left = S.cd - t, u = spring(t - S.cd0, 320, 30) * (1 - ease.exit(seg(t, S.cd - 0.25, 0.25))), son = left < 3, r = 44;
  c.save(); c.translate(505, 438); c.scale(u, u); const b = 1 + 0.1 * (1 - ease.enter(clamp01((1 - (left % 1)) / 0.35)));
  c.lineCap = 'butt'; K.circ(-222, 0, r + 6, KOYU, 0); c.beginPath(); c.arc(-222, 0, r - 5, -Math.PI / 2, -Math.PI / 2 + TAU * left / dur); c.lineWidth = 11; c.strokeStyle = son ? '#FF6B4A' : HARDAL; c.stroke(); K.text(String(Math.ceil(left)), -222, 18 * b, 50 * b, KREM, 900);
  c.font = '900 58px Rubik'; c.lineJoin = 'round'; c.lineWidth = 18; c.strokeStyle = KOYU; c.strokeText('SEN DE DÜŞÜN', -148, 21); K.text('SEN DE DÜŞÜN', -148, 21, 58, HARDAL, 900, 'left'); c.restore();
}
function kapanis(K, t, u, S) {   // takip kartı: aynı kıyı; Elif el sallar, Çakır kuyruk sallar
  const c = K.ctx, z = 1.25 + 0.01 * u; c.save(); kam(c, z, 905, CY(1.25, 1560));
  gol(K, t); sandal(K, t); kiyi(K, t, {});
  const e = ease.enter(seg(u, 0.2, 0.5)), sal = { sh: lerp(16, 150, e), el: lerp(-30, 12 + 16 * Math.sin(u * 9), e) };
  const zp = kisiP(ZE, { expr: IF.tebessum }), ep = kisiP(EL, { expr: IF.gulus, armR: sal }), dp = kisiP(DF, { expr: IF.gulus, armR: sal, head: { tilt: 4 * Math.sin(u * 2.2) } });
  const ZEL = H.elYeri(ZE, zp, 'R', 'asagi'), EEL = H.elYeri(EL, ep, 'L', 'yan'), G = [lerp(ZEL[0], EEL[0], 0.5), Math.max(ZEL[1], EEL[1]) - 6];
  const zz = H.oyna(K, t, null, ZE, zp, { R: [G, 1, 'A'] }), el = H.oyna(K, t, null, EL, ep, { L: [[G[0] + 4, G[1] + 2], 1, 'A'] }); toka(K, ep); zz.tut('R'); el.tut('L');
  kopek(K, [KOP.x, KOP.y], { yon: 1, kuyruk: 0.34 * Math.sin(TAU * t / 0.45), kulak: 0.8, dil: 1 }); H.oyna(K, t, null, DF, dp); onPlan(K); c.restore();
  const a = 0.85 + 0.15 * spring(u + 0.12, 120, 24); c.save(); c.translate(505, 520); c.scale(a, a); c.beginPath(); c.roundRect(-385, -205, 770, 400, 40); c.fillStyle = KOYU; c.fill();
  K.text(K.up('Bilmece Mesaisi'), 0, -128, 44, HARDAL, 900); K.text('Her gün', 0, -34, 88, KREM, 900); K.text('yeni bilmece', 0, 56, 88, KREM, 900); c.beginPath(); c.roundRect(-150, 92, 300, 78, 39); c.fillStyle = KIREMIT; c.fill(); K.text('Takip et', 0, 148, 50, KREM, 800); c.restore();
}
export function draw(K, t, ep, tl, S) {
  if (t >= S.son) return kapanis(K, t, t - S.son, S);
  const id = S.plan(t), [z, cx, cy] = kamera(id, Math.min(t, S.cd), S), c = K.ctx;
  c.save(); kam(c, z, cx, cy); sahne(K, t, S, id, z); c.restore();
  if (t >= S.cd0 && t < S.cd) kart(K, ep.sorular[0], t, S.cd0, 50);
  ipucu(K, S, t); altyazi(K, S, t); sayac(K, t, S);
}
