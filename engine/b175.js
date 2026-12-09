// Bölüm 175 · HATİCE NİNE'NİN KAYIĞI (v4 "hikâye" dili, karşıya geçiş bulmacası, cevapsız tasarım; storyboard: hikayeler/bolum_175_v5.md).
// Logline: Hatice Nine'nin ailesi karşı köydeki düğüne iki kişilik kayıkla geçecek; ortada iki kişilik bir kayalık var. Kerem yoksa
// kaynana gelinlerle, eltiler birbiriyle kavga eder (Elif yanlarındaysa susarlar); Çakır gelinlere havlar; Elif büyüksüz kalamaz.
// Kurgu: tek mekân, göl kıyısı (öğle). Herkes kıyıda; kayık kıyının dibinde, halatla kazığa bağlı; ortada kayalık, karşıda düğünlü köy.
// Defne anlatır (ağzı oynar). Kerem kanalın `genc` kartıdır ve konuşmaz. Elif çocuktur, seslendirilmez.
// GÖSTERME (belge + görev):
//  · Sefer yok: kayık hiçbir karede kalkmaz, içine kimse binmez; kayalık her karede boştur; kimse suya girmez, karşıda kimse görünmez.
//  · Kayalığa kimse bakmaz ya da gitmez; kayalık yalnız r4–r5'teki ekte ve r10'un halkasında öne çıkar (bütün kurallar gibi).
//  · Defne ile Zehra eşit muamele görür (cevapta ikisi de bekleyebilir); Elif hep Zehra'nın elini tutar; Çakır hep Hatice Nine'nin önünde.
//  · Karartılmış şema ya da ikon tablosu yok; "1", "2" yalnız kayığın oturaklarında ve kayalığın üstünde.
// Yan karakterler `b175_` önekiyle burada türetilir (cast.js'e dokunulmaz). Defne ve Kerem kanal kartlarından.
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Karakter kartları (dondurulmuş; kadroya eklenmez) ═══════════════════════════
// Hatice Nine · yetmişlerinde balıkçı. Baş = 1 U. Beyaz oyalı yazma, zeytin örgü hırka #6B7A45, bordo etek #7A3B2E, ağır göz kapağı.
// Zehra · otuzlarında. Uzun kara saç, hardal hırka #C9902E, kahve etek #6A4A34, halka küpe.
// Elif · 7 yaşında. Baş = 1 U, boy ≈ 2,4 U. Uzun kestane saç, gül pembesi düğünlük elbise #D8667E, beyaz çorap, kırmızı ayakkabı.
// Çakır · kır-beyaz çoban köpeği (153'teki köpek çiziminin renk değişkeni), petrol tasma.
const DF = 'defne', KR = 'genc', HN = 'b175_hatice', ZE = 'b175_zehra', EL = 'b175_elif';
if (!H.CARDS[HN]) {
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
  H.CARDS[HN] = kadin(HN, 'Hatice Nine', 'balıkçı kaynana (yan karakter)', 1751, { renk: '#6B7A45', golge: '#556236', ten: '#D9A17E', tenG: '#C08866', sac: '#E6E1D8', alt: '#7A3B2E', altG: '#622F25', bw: 0.96, gobek: 0.12, govde: 0.76, omuz: 0.62, kalca: 0.72, bacak: 0.35, lid: 0.3, boyun: 0.03, f: ['cardigan', 'skirt'], durus: { knee: 5 } });
  H.CARDS[ZE] = kadin(ZE, 'Zehra', 'gelin (yan karakter)', 1753, { renk: '#C9902E', golge: '#A87624', ten: '#E2B08C', tenG: '#C9956F', sac: '#231A16', alt: '#6A4A34', altG: '#553B29', bw: 0.88, gobek: 0.03, f: ['hairLong', 'cardigan', 'earrings', 'skirt'] });
  H.CARDS[EL] = {
    ...d, key: EL, name: 'Elif', role: 'torun (yan karakter)', seed: 1755,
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
const SC = { [DF]: 216, [HN]: 204, [ZE]: 214, [EL]: 150, [KR]: 226 };
const X = { [DF]: 160, [HN]: 380, [ZE]: 620, [EL]: 745, [KR]: 950 };
const KOP = { x: 372, y: 1572, k: 0.9 };           // Çakır: Hatice Nine'nin önünde oturur
const SAN = { cx: 1290, wl: 1446, L: 420 };         // kayık: kıyının dibinde, suda
const KAZIK = [1075, 1508];
const KAYA = { x: 1180, y: 1110 };                  // ortadaki kayalık (üst yüzü bu noktada)
const KOY = { x: 980, y: 816 };                     // karşı köy (düğün)
const UFUK = 820, KIYI = 1466;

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
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * (1.08 + i * 0.084), x = w * 0.86 * Math.cos(a), y = h * 0.2 + h * 1.02 * Math.sin(a);
      ctx.beginPath(); ctx.arc(x, y, 0.032, 0, TAU); ctx.fillStyle = i % 2 ? PAL.coral : '#6B7A45'; ctx.fill();
      ctx.lineWidth = lw * 0.35; ctx.strokeStyle = INK; ctx.stroke();
    }
    ctx.beginPath(); ctx.ellipse(w * 0.32, h * 1.3, 0.07, 0.055, 0.3, 0, TAU); ctx.fillStyle = '#F4EFE3'; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
  });
}
function kirisik(K, p) {
  basta(K, HN, p, ctx => {
    ctx.lineWidth = 0.022; ctx.strokeStyle = '#B07E5E'; ctx.lineCap = 'round';
    ctx.beginPath();
    for (const sx of [-1, 1]) { ctx.moveTo(sx * 0.3, 0.2); ctx.quadraticCurveTo(sx * 0.22, 0.25, sx * 0.13, 0.21); ctx.moveTo(sx * 0.24, 0.36); ctx.quadraticCurveTo(sx * 0.27, 0.44, sx * 0.22, 0.5); }
    ctx.stroke();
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

// ═══════════════════════════ Nesneler ═══════════════════════════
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
  const { ctx } = K, { yon = 1, k = KOP.k, kuyruk = 0, kulak = 0.5, hirla = 0, dil = 0, geri = 0, pati = 0, bas = 0 } = o;
  ctx.save(); ctx.translate(x - 30 * geri * Math.sign(yon || 1), y); ctx.scale(k * (Math.abs(yon) < 0.12 ? 0.12 * Math.sign(yon || 1) : yon), k);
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
const kopekBas = (o = {}) => [KOP.x + (o.yon ?? 1) * 76 * KOP.k - 30 * (o.geri || 0), KOP.y - 236 * KOP.k];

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

// ═══════════════════════════ Mekân: göl kıyısı, düğün günü ═══════════════════════════
const GOK = '#C4DFD8', SU = '#5FA39A', KUM = '#E3C99A', KUM2 = '#D2B582';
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
  for (let i = 0; i < 4; i++) { const xx = -600 + ((i * 640 + t * (9 + i * 3)) % 2700); bulut(K, xx, 440 + (i % 2) * 120 + i * 18, 0.9 - (i % 3) * 0.15); }
  ctx.beginPath(); ctx.moveTo(-900, UFUK - 40); ctx.quadraticCurveTo(-400, UFUK - 200, 100, UFUK - 120); ctx.quadraticCurveTo(500, UFUK - 230, 1000, UFUK - 140); ctx.quadraticCurveTo(1500, UFUK - 90, 2300, UFUK - 160); ctx.lineTo(2300, UFUK); ctx.lineTo(-900, UFUK); ctx.closePath(); K.fs('#9DBDAE', LW * 0.5);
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
  for (let i = 0; i < 2; i++) { const xx = -300 + ((t * (34 + i * 10) + i * 900) % 2200); marti(K, xx, 560 + i * 90 + 14 * Math.sin(t * 0.8 + i), t, 0.9 - i * 0.2, i * 0.37); }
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
    const yU = KIYI + 6 + 170 * dalga, x0 = KOP.x - 200, x1 = KOP.x + 230;
    ctx.beginPath(); ctx.moveTo(x0, kenar(x0) + 2);
    ctx.bezierCurveTo(x0 + 40, yU, x1 - 40, yU + 6, x1, kenar(x1) + 2); ctx.closePath();
    ctx.fillStyle = SU; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x0 + 20, kenar(x0) + 8); ctx.bezierCurveTo(x0 + 50, yU + 2, x1 - 50, yU + 8, x1 - 20, kenar(x1) + 8);
    ctx.lineWidth = 7; ctx.strokeStyle = '#F4F7F2'; ctx.stroke();
  }
  const r = H.mulberry32(177);
  for (let i = 0; i < 40; i++) { const x = -500 + r() * 2400, y = KIYI + 60 + r() * 420; K.ell(x, y, 8 + r() * 10, 5 + r() * 5, r() < 0.5 ? KUM2 : '#C9AE84', 0); }
  for (const [x, y] of [[120, 1650], [760, 1690], [1100, 1620], [520, 1770]]) { K.ell(x, y, 22, 11, '#B8A888', LW * 0.5); }
  for (const [x, s] of [[-60, 1], [1580, -1]]) for (let i = 0; i < 6; i++) { const a = s * (0.25 - i * 0.1) + 0.04 * Math.sin(TAU * t / 2.6 + i); K.line(x + i * 18 * s, 1540, x + i * 18 * s + Math.sin(a) * 230, 1540 - Math.cos(a) * 230, 9, '#6F8A4A'); }
  K.rect(KAZIK[0] - 13, KAZIK[1] - 96, 26, 100, '#7A4E2E', LW * 0.7, 6);
  const by = 3.5 * Math.sin(TAU * t / 2.8);
  ctx.beginPath(); ctx.moveTo(KAZIK[0] + 6, KAZIK[1] - 78); ctx.quadraticCurveTo(KAZIK[0] + 30, KAZIK[1] - 50 + by, SAN.cx - SAN.L / 2 + 14, SAN.wl - 104 + by);
  ctx.lineWidth = 6; ctx.strokeStyle = '#D9C79E'; ctx.stroke();
}
function onPlan(K) {
  K.rect(-160, 1780, 1700, 60, '#C9AE84', 0, 10);
  for (let i = 0; i < 10; i++) K.ell(-80 + i * 170, 1800 + (i % 2) * 18, 46, 20, '#B8A888', LW * 0.5);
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
const BAS = {}; for (const k of [DF, HN, ZE, EL, KR]) BAS[k] = H.eklem(k, kisiP(k), 'head');
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    k1: T('k1'), karsi: T('k1:1'), dugun: T('k1:3'), k1s: T('k1>'),
    k2: T('k2'), hatice: T('k2:0'), kerem: T('k2:3'), zehra: T('k2:6'), elif: T('k2:9'), cakir: T('k2:10'), ben: T('k2:12'), k2s: T('k2>'),
    r1: T('r1'), r1Cakir: T('r1:2'), r1s: T('r1>'),
    r2: T('r2'), iki: T('r2:3'), kisi: T('r2:4'), r2Cakir: T('r2:6'), r2s: T('r2>'),
    r3: T('r3'), r3Hatice: T('r3:3'), r3Kerem: T('r3:6'), r3s: T('r3>'),
    r4: T('r4'), r4Kaya: T('r4:2'), r4Yanas: T('r4:4'), r4s: T('r4>'),
    r5: T('r5'), r5Iki: T('r5:7'), r5Kisi: T('r5:8'), r5s: T('r5>'),
    r6: T('r6'), r6Hangi: T('r6:4'), r6Kavga: T('r6:6'), r6s: T('r6>'),
    r7: T('r7'), r7Zehra: T('r7:2'), r7Kavga: T('r7:5'), r7Elif: T('r7:7'), r7Sus: T('r7:9'), r7s: T('r7>'),
    r8: T('r8'), r8Cakir: T('r8:6'), r8Bize: T('r8:7'), r8s: T('r8>'),
    r9: T('r9'), r9s: T('r9>'),
    r10: T('r10'), kiyi: T('r10:1'), kaya: T('r10:2'), kayik: T('r10:4'), r10s: T('r10>'),
    q1: T('q1'), qKarsi: T('q1:6'), qNasil: T('q1:7'), q1s: T('q1>'),
  };
  tm.kes = { kopek: tm.r1 - 0.3, kayik: tm.r2 - 0.3, kurek: tm.r3 - 0.3, kaya: tm.r4 - 0.3, hatice: tm.r6 - 0.35, eltiler: tm.r7 - 0.3, cakir: tm.r8 - 0.3, elif: tm.r9 - 0.3, genis: tm.r10 - 0.25, soru: tm.q1 - 0.3, sayac: cd0 };
  tm.isaret = 0.3;
  tm.dalga = tm.r1 + 0.3;
  tm.martiKon = cd0 + 4.4;
  const KAM = {
    kanca: kam([700, BAS[DF][1]], [540, 1010], 0.8),
    kopek: kam([420, KOP.y - 230], [540, 1020], 1.37),
    kayik: kam([1336, BAS[KR][1]], [540, 660], 1.05),
    kurek: kam([560, BAS[HN][1]], [540, 920], 1.0),
    kaya: kam([KAYA.x + 20, KAYA.y + 60], [540, 900], 2.1),
    hatice: kam([435, (BAS[DF][1] + BAS[HN][1]) / 2], [540, 860], 1.37),
    eltiler: kam([437, (BAS[DF][1] + BAS[ZE][1]) / 2 + 40], [540, 900], 1.37),
    cakir: kam([435, BAS[HN][1] + 150], [540, 960], 1.37),
    elif: kam([808, BAS[ZE][1] + 100], [540, 900], 1.7),
    genis: kam([700, BAS[DF][1]], [540, 1000], 0.81),
    soru: kam([440, (BAS[DF][1] + BAS[HN][1]) / 2], [540, 900], 1.32),
    sayac: kam([700, BAS[DF][1]], [540, 1450], 0.8),
    sayac2: kam([940, BAS[KR][1] + 60], [540, 900], 1.24),
  };
  const film = H.sahneler([
    { id: 'kanca', t0: 0, cam: [[0, ...KAM.kanca], [tm.k2, 0.82, KAM.kanca[1] + 4, KAM.kanca[2] - 6], [tm.kes.kopek - 0.1, 0.84, KAM.kanca[1] + 10, KAM.kanca[2] - 12]] },
    { id: 'kopek', t0: tm.kes.kopek, cam: [[0, ...KAM.kopek], [tm.kes.kayik - 0.1, 1.4, KAM.kopek[1], KAM.kopek[2]]] },
    { id: 'kayik', t0: tm.kes.kayik, cam: [[0, ...KAM.kayik], [tm.kes.kurek - 0.1, 1.08, KAM.kayik[1] + 4, KAM.kayik[2]]] },
    { id: 'kurek', t0: tm.kes.kurek, cam: [[0, ...KAM.kurek], [tm.kes.kaya - 0.1, 1.03, KAM.kurek[1], KAM.kurek[2] - 6]] },
    { id: 'kaya', t0: tm.kes.kaya, cam: [[0, ...KAM.kaya], [tm.kes.hatice - 0.1, 2.22, KAM.kaya[1], KAM.kaya[2] - 6]] },
    { id: 'hatice', t0: tm.kes.hatice, cam: [[0, ...KAM.hatice], [tm.kes.eltiler - 0.1, 1.39, KAM.hatice[1], KAM.hatice[2] - 4]] },
    { id: 'eltiler', t0: tm.kes.eltiler, cam: [[0, ...KAM.eltiler], [tm.kes.cakir - 0.1, 1.39, KAM.eltiler[1], KAM.eltiler[2] - 4]] },
    { id: 'cakir', t0: tm.kes.cakir, cam: [[0, ...KAM.cakir], [tm.kes.elif - 0.1, 1.39, KAM.cakir[1], KAM.cakir[2] + 6]] },
    { id: 'elif', t0: tm.kes.elif, cam: [[0, ...KAM.elif], [tm.kes.genis - 0.1, 1.71, KAM.elif[1] + 3, KAM.elif[2] + 4]] },
    { id: 'genis', t0: tm.kes.genis, cam: [[0, ...KAM.genis], [tm.kes.soru - 0.1, 0.83, KAM.genis[1] + 6, KAM.genis[2]]] },
    { id: 'soru', t0: tm.kes.soru, cam: [[0, ...KAM.soru]] },
    { id: 'sayac', t0: tm.kes.sayac, cam: [[0, ...KAM.sayac]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...KAM.soru]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/zoom|aynı hedef|sert kesme sayısı/.test(w)) console.error('sahne uyarısı: ' + w);
  const tlD = { ...tl, lines: tl.lines.map(l => ({ ...l, who: DF })) };
  const kesL = film.kesmeler, L = tl.lines;
  const cap = L.map((l, i) => {
    const nx = L[i + 1], dogal = Math.max(l.t1 + 0.3, l.t0 + 1.25), ns = nx ? nx.t0 - 0.04 : 1e9;
    const kesme = kesL.find(c => c > l.t0 + 0.1 && c < Math.min(ns, dogal) + 0.6);
    let son, tut = false;
    if (kesme !== undefined) son = Math.min(kesme, ns);
    else if (ns - dogal < 1.0) { son = ns; tut = true; }
    else son = Math.min(dogal, ns);
    return { line: { ...l, who: DF }, a: l.t0 - 0.04, son, tut };
  });
  cap.forEach((c, i) => { c.sert = i > 0 && cap[i - 1].tut; c.kesik = kesL.some(k => Math.abs(k - c.son) < 1e-6); });
  return { tm, film, tlD, cap, tlA: { ...tl, lines: [] }, KAM };
}

function altyazi(K, S, t, cam, heads, y) {
  const c = S.cap.find(q => t >= q.a && t < q.son); if (!c) return;
  const l = c.line, txt = l.text;
  const age = c.sert ? 9 : t - c.a, left = c.tut || c.kesik ? 9 : c.son - t;
  let hd = heads[l.who] && H.toScreen(cam, heads[l.who]);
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
    if (id === 'sayac') itme(cam, clamp01((t - tm.kes.sayac) / 10), 0.06, 540, 1450);
    if (id === 'soru') itme(cam, clamp01((t - tm.kes.soru) / 4.8), 0.03, 300, 900);
    if (id === 'buldum') itme(cam, clamp01((t - tm.buldum) / 10), 0.1, 600, 900);
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    if (id === 'kayik' && B.otur) {
      const [a, b] = B.otur.map(p => B.ekr([p[0], p[1] - 70]));
      H.tag(K, t, tm.iki - 0.04, tm.kes.kurek - 0.25, [Math.round(a[0]), Math.round(a[1])], '1', PAL.mustard, INK, 56);
      H.tag(K, t, tm.kisi - 0.04, tm.kes.kurek - 0.25, [Math.round(b[0]), Math.round(b[1])], '2', PAL.mustard, INK, 56);
    }
    if (id === 'kaya') {
      const a = B.ekr([KAYA.x - 62, KAYA.y - 62]), b = B.ekr([KAYA.x + 62, KAYA.y - 62]);
      H.tag(K, t, tm.r5Iki - 0.04, tm.kes.hatice - 0.25, [Math.round(a[0]), Math.round(a[1])], '1', PAL.mustard, INK, 56);
      H.tag(K, t, tm.r5Kisi - 0.04, tm.kes.hatice - 0.25, [Math.round(b[0]), Math.round(b[1])], '2', PAL.mustard, INK, 56);
    }
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    if (id === 'sayac') kurallar(K, t, tm, ep.kurallar || [], B.top + 96);
    if (t < tm.end) altyazi(K, S, t, B.cam, B.heads, 1330);
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
  kuyruksuz: () => false,
});

// ——— Tek mekân: göl kıyısı. Soldan sağa: Defne, Hatice Nine (önünde Çakır), Zehra, Elif (Zehra'nın elinde), Kerem, kazık, kayık ———
const bakF = (h, q, kx = 380, ky = 420) => [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / kx)), Math.max(-0.3, Math.min(0.4, (q[1] - h[1]) / ky))];
const EL_TUT = [682, 1352];   // Zehra ile Elif'in el ele tutuştuğu nokta
function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tlD;
  const sayacta = id === 'sayac';
  const KAMERA = [0, 0.02];
  gol(K, t);
  const otur = sandal(K, t);
  B.otur = otur; B.halka = null;
  const dalga = id === 'kopek' ? pIn(t, tm.dalga, tm.dalga + 0.9, 0.42, 0.6) : 0;
  kiyi(K, t, { dalga });
  const KB_BAS = kopekBas();
  const KOY_N = [KOY.x, KOY.y - 60];

  // ——— pozlar ———
  const dp = kisiP(DF, { expr: IF.sevimli, head: { tilt: 0, look: KAMERA } });
  const dO = { heads };
  const hp = kisiP(HN, { expr: IF.sevimli, head: { tilt: 0, look: bakF(BAS[HN], BAS[DF]) } });
  const hO = { heads, sessiz: true };
  const zp = kisiP(ZE, { expr: IF.sevimli, head: { tilt: 0, look: bakF(BAS[ZE], BAS[DF]) } });
  const zO = { heads, sessiz: true };
  const ep_ = kisiP(EL, { expr: IF.sevimli, head: { tilt: 0, look: bakF(BAS[EL], BAS[DF]) } });
  const eO = { heads, sessiz: true };
  const kp = kisiP(KR, { expr: IF.sevimli, head: { tilt: 0, look: bakF(BAS[KR], BAS[DF]) } });
  const kO = { heads, sessiz: true };
  const ko = { yon: 1, kuyruk: 0.18 * Math.sin(TAU * t / 0.9), kulak: 0.5, hirla: 0, dil: 0.7, geri: 0, pati: 0, bas: 0 };
  let hKurek = { G: [X[HN] + 72, 1322], a: 0 }, kKurek = { G: [X[KR] - 78, 1310], a: 0 };
  const ZEL = H.elYeri(ZE, zp, 'R', 'asagi'), EEL = H.elYeri(EL, ep_, 'L', 'yan');
  const EL0 = [lerp(ZEL[0], EEL[0], 0.5), Math.max(ZEL[1], EEL[1]) - 6];
  let elTut = EL0;

  // ═══ 1. Kanca: Defne karşı köyü gösterir, adları sayarken her kişiye bakar ═══
  if (id === 'kanca') {
    const g = pIn(t, tm.isaret, tm.k2 - 0.1, 0.3, 0.35);
    if (g > 0.01) { dO.R = [kar(H.elYeri(DF, dp, 'R', 'asagi'), [X[DF] + 150, 1120], g), g, 'B']; dp.head.look = kar(KAMERA, bakF(BAS[DF], KOY_N), g); }
    if (t > tm.k1s - 0.2) dp.head.look = KAMERA;
    const sira = [[tm.hatice, HN], [tm.kerem, KR], [tm.zehra, ZE], [tm.elif, EL], [tm.cakir, 'kopek']];
    let hedef = null; for (const [tt, k] of sira) if (t >= tt - 0.12 && t < tm.ben - 0.1) hedef = k;
    if (hedef) dp.head.look = bakF(BAS[DF], hedef === 'kopek' ? KB_BAS : BAS[hedef]);
    const ben = pIn(t, tm.ben - 0.12, tm.k2s + 0.35, 0.26);
    if (ben > 0.01) { dO.L = [kar(H.elYeri(DF, dp, 'L', 'asagi'), H.elYeri(DF, dp, 'L', 'gogus'), 0.9), ben, 'A']; dp.expr = IF.gulus; dp.head.look = KAMERA; }
    if (t >= tm.hatice - 0.05) { hp.expr = IF.gulus; H.onayla(hp, t, tm.hatice + 0.05, 1, 0.42); }
    if (t >= tm.kerem - 0.05) H.onayla(kp, t, tm.kerem + 0.05, 1, 0.4);
    if (t >= tm.zehra - 0.05) { zp.expr = IF.gulus; H.onayla(zp, t, tm.zehra + 0.05, 1, 0.4); }
    if (t >= tm.elif - 0.05) { ep_.expr = IF.gulus; H.onayla(ep_, t, tm.elif + 0.05, 1, 0.36); }
    if (t >= tm.cakir - 0.1) { ko.kulak = 0.5 + 0.5 * W(t, tm.cakir - 0.1, 0.25); ko.kuyruk = 0.3 * Math.sin(TAU * t / 0.5); }
    if (t < tm.k2) for (const [p, k] of [[hp, HN], [zp, ZE], [ep_, EL], [kp, KR]]) p.head.look = bakF(BAS[k], KOY_N);
  }
  // ═══ 2. Kimse yüzemez, Çakır da: dalga patilere gelir, geri kaçar ═══
  if (id === 'kopek') {
    const kac = pIn(t, tm.dalga + 0.32, tm.dalga + 1.6, 0.24, 0.5);
    ko.geri = kac; ko.pati = pIn(t, tm.dalga + 0.3, tm.dalga + 1.0, 0.2, 0.3); ko.kulak = lerp(0.5, 0.1, kac); ko.dil = 1 - kac; ko.bas = 0.18 * kac;
    ko.kuyruk = lerp(0.18 * Math.sin(TAU * t / 0.9), -0.5, kac);
    hp.head.look = [0.1, 0.4]; hp.expr = IF.notr;
  }
  // ═══ 3. Kayık iki kişilik: Kerem oturakları gösterir ═══
  if (id === 'kayik') {
    kp.head.look = bakF(BAS[KR], otur[0]);
    const g = pIn(t, tm.iki - 0.3, tm.r2Cakir - 0.1, 0.28, 0.3);
    const hedef = t < tm.kisi - 0.05 ? otur[0] : otur[1];
    if (g > 0.01) kO.R = [kar(H.elYeri(KR, kp, 'R', 'asagi'), [X[KR] + 150, 1250 + (t < tm.kisi - 0.05 ? 0 : -16)], g), g, 'B'];
    if (t > tm.kisi - 0.05) kp.head.look = bakF(BAS[KR], otur[1]);
    if (t > tm.r2Cakir - 0.15) { kp.head.look = [-0.2, 0.05]; kp.expr = IF.gulus; }
    kO._isaret = g > 0.6 ? hedef : null;
    ep_.head.look = bakF(BAS[EL], otur[0]); zp.head.look = bakF(BAS[ZE], otur[0]);
  }
  // ═══ 4. Kürek yalnız Hatice Nine ile Kerem'de: ikisi küreği kaldırır ═══
  if (id === 'kurek') {
    const hk = pIn(t, tm.r3Hatice - 0.12, tm.r3s + 0.5, 0.3, 0.35), kk = pIn(t, tm.r3Kerem - 0.12, tm.r3s + 0.5, 0.3, 0.35);
    hKurek = { G: [X[HN] + 72 + 8 * hk, 1322 - 110 * hk], a: -0.05 * hk };
    kKurek = { G: [X[KR] - 78 - 8 * kk, 1310 - 110 * kk], a: 0.05 * kk };
    if (hk > 0.01) { hp.expr = IF.emin; hp.head.look = KAMERA; }
    if (kk > 0.01) { kp.expr = IF.gulus; kp.head.look = KAMERA; }
    dp.head.look = bakF(BAS[DF], BAS[HN]); zp.head.look = t < tm.r3Kerem ? bakF(BAS[ZE], BAS[HN]) : bakF(BAS[ZE], BAS[KR]);
    ep_.head.look = t < tm.r3Kerem ? bakF(BAS[EL], BAS[HN]) : bakF(BAS[EL], BAS[KR]);
  }
  // ═══ 5. Kayalık (ek plan): boş kayalık, önünde kayık ═══
  // (çizim: sahne dünyası; etiketler ekran katmanında)
  // ═══ 6. Kerem yokken Hatice Nine gelinlerden biriyle: ters bakış (önce Defne'ye, sonra Zehra'ya) ═══
  if (id === 'hatice') {
    dp.expr = IF.notr; zp.expr = IF.notr; hp.expr = IF.notr;
    dp.head.look = [0.15, 0.04]; zp.head.look = [-0.15, 0.04]; hp.head.look = [0, 0.04];
    const sol = pIn(t, tm.r6Hangi - 0.1, tm.r6Hangi + 0.5, 0.22), sag = W(t, tm.r6Hangi + 0.45, 0.22);
    hp.head.look = kar(hp.head.look, bakF(BAS[HN], BAS[DF]), sol);
    if (sag > 0.01) hp.head.look = kar(hp.head.look, bakF(BAS[HN], BAS[ZE]), sag);
    const ters = W(t, tm.r6Kavga - 0.06, 0.24);
    if (ters > 0.01) {
      hp.expr = mixE(IF.notr, IF.ters, ters); dp.expr = mixE(IF.notr, IF.ters, ters); zp.expr = mixE(IF.notr, IF.ters, ters);
      dp.head.look = kar(dp.head.look, bakF(BAS[DF], BAS[HN]), ters); zp.head.look = kar(zp.head.look, bakF(BAS[ZE], BAS[HN]), ters);
      hp.head.look = kar(hp.head.look, [lerp(-0.4, 0.4, 0.5 + 0.5 * Math.sin(TAU * Math.max(0, t - tm.r6Kavga) / 1.4)), 0.04], ters);
      dO.L = [H.elYeri(DF, dp, 'L', 'gogus'), ters, 'A'];
    }
    const vur = Math.sin(Math.PI * seg(t, tm.r6Kavga + 0.05, 0.36));
    hKurek = { G: [hKurek.G[0], hKurek.G[1] - 26 * vur], a: 0 };
    ep_.head.look = bakF(BAS[EL], BAS[HN]); ko.dil = 0; ko.kulak = 0.3;
  }
  // ═══ 7. Eltiler: Defne ile Zehra ters bakar; Elif Zehra'nın elini çeker, ikisi susar ═══
  if (id === 'eltiler') {
    dp.expr = IF.notr; zp.expr = IF.notr;
    dp.head.look = [0.1, 0.04]; zp.head.look = [-0.1, 0.04];
    if (t >= tm.r7Zehra - 0.1) dp.head.look = bakF(BAS[DF], BAS[ZE]);
    const ters = W(t, tm.r7Kavga - 0.06, 0.24) * (1 - W(t, tm.r7Sus - 0.1, 0.3));
    if (ters > 0.01) {
      dp.expr = mixE(IF.notr, IF.ters, ters); zp.expr = mixE(IF.notr, IF.burun, ters);
      dp.head.look = kar(dp.head.look, bakF(BAS[DF], BAS[ZE]), ters); zp.head.look = kar(zp.head.look, bakF(BAS[ZE], BAS[DF]), ters);
      dp.head.tilt = 4 * ters; zp.head.tilt = -5 * ters;
    }
    // Hatice Nine aradan geri çekilir (başını eğer)
    hp.head.look = [0.3 * Math.sin(TAU * Math.max(0, t - tm.r7Kavga) / 1.2) * ters, 0.12 * ters]; hp.expr = mixE(IF.sevimli, IF.merak, ters);
    // Elif Zehra'nın elini iki kez çeker
    const cek = Math.sin(Math.PI * seg(t, tm.r7Elif - 0.05, 0.3)) + Math.sin(Math.PI * seg(t, tm.r7Elif + 0.3, 0.3));
    elTut = [EL0[0] + 10 * cek, EL0[1] + 14 * cek];
    ep_.head.look = t >= tm.r7Elif - 0.1 ? bakF(BAS[EL], BAS[ZE]) : bakF(BAS[EL], BAS[DF]);
    if (t >= tm.r7Sus - 0.1) { const s = W(t, tm.r7Sus - 0.1, 0.3); dp.expr = mixE(IF.notr, IF.sevimli, s); zp.expr = mixE(IF.notr, IF.sevimli, s); zp.head.look = kar(zp.head.look, bakF(BAS[ZE], BAS[EL]), s); dp.head.look = kar(dp.head.look, bakF(BAS[DF], BAS[EL]), s); ep_.expr = IF.gulus; }
  }
  // ═══ 8. Çakır gelinlere havlar (Hatice Nine ile Kerem yoksa): döner, hırlar; Hatice Nine'nin eli başında, susar ═══
  if (id === 'cakir') {
    const sag = pIn(t, tm.r8Cakir - 0.1, tm.r8Bize + 0.35, 0.25);
    const don = W(t, tm.r8Bize + 0.3, 0.35);
    ko.yon = lerp(1, -1, don);
    ko.hirla = 0.3 * (W(t, tm.r8Cakir, 0.25)) * (1 - W(t, tm.r8s + 0.25, 0.4));
    ko.kulak = lerp(0.5, 0, ko.hirla); ko.dil = 1 - W(t, tm.r8Cakir, 0.2); ko.kuyruk = lerp(0.18 * Math.sin(TAU * t / 0.9), -0.4, ko.hirla * 0.8);
    zp.head.look = bakF(BAS[ZE], kopekBas(), 300, 260); zp.expr = mixE(IF.notr, IF.ters, sag);
    dp.head.look = bakF(BAS[DF], kopekBas({ yon: -1 }), 300, 260); dp.expr = mixE(IF.notr, IF.ters, don);
    const el = pIn(t, tm.r8s - 0.1, tm.kes.elif + 1, 0.32);
    if (el > 0.01) { const kb = kopekBas({ yon: ko.yon }); hO.L = [[kb[0] - 10, kb[1] - 40], el, 'A']; hp.head.look = bakF(BAS[HN], kb, 300, 260); hp.expr = IF.emin; }
    else { hp.head.look = bakF(BAS[HN], kopekBas({ yon: ko.yon })); hp.expr = IF.merak; }
  }
  // ═══ 9. Elif büyüksüz kalamaz: Zehra'nın elini tutar, ona bakar ═══
  if (id === 'elif') {
    ep_.head.look = bakF(BAS[EL], BAS[ZE]); ep_.expr = IF.sevimli;
    zp.head.look = bakF(BAS[ZE], BAS[EL]); zp.expr = IF.gulus;
    kp.head.look = bakF(BAS[KR], BAS[EL]); kp.expr = IF.sevimli;
    const sall = Math.sin(TAU * Math.max(0, t - tm.r9) / 1.1) * W(t, tm.r9 + 0.2, 0.3);
    elTut = [EL0[0] + 14 * sall, EL0[1]];
    if (t > tm.r9 + 0.5) H.onayla(zp, t, tm.r9 + 0.6, 1, 0.4);
  }
  // ═══ 10. Kıyı, kayalık, kayık: geniş plan, üç halka ═══
  if (id === 'genis') {
    const g = pIn(t, tm.kiyi - 0.2, tm.r10s, 0.3);
    if (g > 0.01) dO.R = [kar(H.elYeri(DF, dp, 'R', 'asagi'), [X[DF] + 140, 1160], g), g, 'B'];
    dp.head.look = t < tm.kaya ? bakF(BAS[DF], [500, 1520]) : t < tm.kayik ? bakF(BAS[DF], [KAYA.x, KAYA.y]) : bakF(BAS[DF], otur[0]);
    for (const [p, k] of [[hp, HN], [zp, ZE], [ep_, EL], [kp, KR]]) { p.head.look = bakF(BAS[k], BAS[DF]); p.expr = IF.notr; }
    ko.dil = 0;
    B.halka = [[[540, 1512, 500, 52], tm.kiyi - 0.04], [[KAYA.x, KAYA.y + 4, 200, 90], tm.kaya - 0.04], [[SAN.cx, SAN.wl - 70, 250, 100], tm.kayik - 0.04]];
  }
  // ═══ 11. Soru: Defne yakın, karşı köyü gösterir ═══
  if (id === 'soru' || id === 'buldum') {
    dp.head.look = KAMERA;
    const g = pIn(t, tm.qKarsi - 0.3, tm.q1s + 0.3, 0.3, 0.35);
    if (id === 'soru' && g > 0.01) { dO.R = [kar(H.elYeri(DF, dp, 'R', 'asagi'), [X[DF] + 150, 1100], g), g, 'B']; dp.head.look = kar(KAMERA, [0.45, -0.1], 0.6 * pIn(t, tm.qKarsi - 0.3, tm.qNasil, 0.25)); }
    dp.expr = t < tm.qKarsi ? IF.emin : IF.merak;
    hp.head.look = bakF(BAS[HN], BAS[DF]);
    if (id === 'buldum') { dp.expr = IF.gulus; dp.y -= H.buldumHop(t, tm.buldum, 50); }
  }
  // ═══ Sayaç: herkes düşünür; sahne durmaz ═══
  if (sayacta) {
    const u = t - tm.cd0;
    dp.expr = IF.dusun; zp.expr = IF.dusun; hp.expr = IF.notr; kp.expr = IF.dusun; ep_.expr = IF.merak;
    const ce = pIn(t, tm.cd0 + 0.4, tm.cd + 1, 0.4);
    if (ce > 0.01) dp.armR = { sh: lerp(16, 18, ce), el: lerp(-30, -168, ce) };
    dp.head.look = [0.35 * Math.sin(TAU * u / 4.6 + 0.6), -0.05 + 0.08 * Math.sin(TAU * u / 3.1)];
    zp.head.look = [0.4 * Math.sin(TAU * u / 5.2 + 2), 0.0]; hp.head.look = [0.3 + 0.15 * Math.sin(TAU * u / 3.7), -0.05];
    kp.head.look = [0.25 * Math.sin(TAU * u / 4.1 + 1), 0.0]; ep_.head.look = [0.3 * Math.sin(TAU * u / 3.3), 0.1];
    ko.bas = 0.1 * Math.sin(TAU * u / 2.7); ko.dil = 1;
    const vur = Math.sin(Math.PI * seg(t, tm.cd0 + 2.2, 0.32)) + Math.sin(Math.PI * seg(t, tm.cd0 + 2.7, 0.32));
    kKurek = { G: [X[KR] - 78, 1310 - 16 * vur], a: 0 };
    elTut = [EL0[0] + 8 * Math.sin(TAU * u / 1.6), EL0[1]];
  }

  // ——— çizim: arkadan öne; ellerdeki nesneler; Çakır önde ———
  if (!hO.R) hO.R = [hKurek.G, 1, 'A'];
  if (!kO.L) kO.L = [kKurek.G, 1, 'A'];
  zO.R = [elTut, 1, 'A']; eO.L = [[elTut[0] + 4, elTut[1] + 2], 1, 'A'];
  if (id === 'genis' && B.halka) halkalar(K, t, B.halka.slice(0, 1));
  if (id === 'kaya') { onPlanKaya(K, t); return; }
  const d = oyna(K, t, tl, DF, dp, dO);
  if (dO.L && dO.L[1] > 0.5 && id !== 'kanca') d.tut('L');
  if (dO._isaret) d.isaret('R', dO._isaret);
  if (id === 'kanca' && t > tm.isaret + 0.25 && t < tm.k2 - 0.2) d.isaret('R', KOY_N);
  if (id === 'genis') { const g = pIn(t, tm.kiyi - 0.2, tm.r10s, 0.3); if (g > 0.6) d.isaret('R', t < tm.kaya ? [540, 1512] : t < tm.kayik ? [KAYA.x, KAYA.y] : [SAN.cx, SAN.wl - 70]); }
  if (id === 'soru' && t > tm.qKarsi - 0.05 && t < tm.qNasil + 0.1) d.isaret('R', KOY_N);
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem(DF, dp, 'head'), { son: tm.proof, k: dp.s / 245 });
  const h = oyna(K, t, null, HN, hp, hO);
  yazma(K, hp); kirisik(K, hp);
  kurek(K, hKurek.G, hKurek.a, 0.95); h.tut('R');
  const z = oyna(K, t, null, ZE, zp, zO);
  const e = oyna(K, t, null, EL, ep_, eO);
  toka(K, ep_);
  z.tut('R'); e.tut('L');
  const k = oyna(K, t, null, KR, kp, kO);
  kurek(K, kKurek.G, kKurek.a, 1); k.tut('L');
  if (kO._isaret) k.isaret('R', kO._isaret);
  kopek(K, [KOP.x, KOP.y], ko);
  if (hO.L && hO.L[1] > 0.5) h.tut('L');
  heads.kopek = kopekBas(ko);
  if (sayacta) {
    const u = ease.state(seg(t, tm.martiKon - 1.4, 1.4)), kon = [SAN.cx + SAN.L / 2 - 40, SAN.wl - 104 + 3.5 * Math.sin(TAU * t / 2.8)];
    const p = [lerp(kon[0] + 360, kon[0], u), lerp(kon[1] - 260, kon[1], u) - 40 * Math.sin(Math.PI * u)];
    if (u < 1) marti(K, p[0], p[1], t, 1.1, 0.2);
    else { K.ell(kon[0], kon[1] - 22, 30, 18, '#FBF6EC', LW * 0.6); K.circ(kon[0] - 26, kon[1] - 42, 13, '#FBF6EC', LW * 0.6); K.poly([[kon[0] - 40, kon[1] - 44], [kon[0] - 56, kon[1] - 40], [kon[0] - 40, kon[1] - 37]], PAL.mustard, 3); K.circ(kon[0] - 29, kon[1] - 45, 3, INK, 0); K.line(kon[0], kon[1] - 4, kon[0], kon[1] + 4, 4, PAL.mustard); }
  }
  if (id === 'genis' && B.halka) halkalar(K, t, B.halka.slice(1));
  onPlan(K);
}
// Kayalık eki: kamera su kenarında; ön planda yalnız sazlar ve köpük (insanlar kameranın arkasında)
function onPlanKaya(K, t) {
  for (let i = 0; i < 7; i++) { const a = -0.3 + i * 0.1 + 0.04 * Math.sin(TAU * t / 2.6 + i); K.line(1010 + i * 16, 1560, 1010 + i * 16 + Math.sin(a) * 260, 1560 - Math.cos(a) * 260, 9, '#6F8A4A'); }
}
// Düşünme süresinde kurallar (öncüller yazıyla): sayacın altında kâğıt pano, maddeler 55 ms arayla girer, okunurken kıpırdamaz
function kurallar(K, t, tm, L, y0) {
  if (!L.length || t < tm.cd0 - 0.05 || t >= tm.cd) return;
  const { ctx } = K, x0 = 70, w = 940, pad = 24, fs = 44, lh = 50, num = 48;
  ctx.font = `700 ${fs}px Rubik`;
  const sat = [];
  L.forEach((m, i) => { const kel = m.split(' '); let cur = ''; const out = [];
    for (const k of kel) { const dn = cur ? cur + ' ' + k : k; if (ctx.measureText(dn).width > w - 2 * pad - num) { out.push(cur); cur = k; } else cur = dn; }
    out.push(cur); out.forEach((o, j) => sat.push({ i, o, ilk: j === 0 })); });
  const h = pad * 2 + sat.length * lh + (L.length - 1) * 8;
  const inU = H.spring(t - tm.cd0, H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, tm.cd - 0.3, 0.3));
  ctx.save(); ctx.globalAlpha = clamp01(inU * 1.5) * out;
  ctx.translate(540, y0); ctx.scale(0.94 + 0.06 * inU, 0.94 + 0.06 * inU); ctx.translate(-540, -y0);
  K.rect(x0 + 8, y0 + 9, w, h, INK, 0, 26); K.rect(x0, y0, w, h, PAL.paper, LW, 26);
  let y = y0 + pad + lh * 0.78;
  sat.forEach((q, n) => {
    if (q.ilk && n > 0) y += 8;
    const g = ease.enter(seg(t, tm.cd0 + 0.15 + q.i * 0.055, 0.3));
    ctx.save(); ctx.globalAlpha *= g; ctx.translate(0, 12 * (1 - g));
    if (q.ilk) { K.circ(x0 + pad + 17, y - 14, 19, PAL.mustard, LW * 0.6); K.text(String(q.i + 1), x0 + pad + 17, y - 3, 26, INK, 900); }
    ctx.font = `700 ${fs}px Rubik`; ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.fillText(q.o, x0 + pad + num, y);
    ctx.restore(); y += lh;
  });
  ctx.restore();
}
function halkalar(K, t, L) {
  for (const [[x, y, rx, ry], a] of L) {
    if (t < a) continue;
    const v = H.spring(t - a, H.UI[0], H.UI[1]), { ctx } = K;
    ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, rx * v, ry * v, 0, 0, TAU); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = PAL.coral; ctx.stroke(); ctx.restore();
  }
}
