// Bölüm 120 · BİR KOYUN EKSİK (v4 "hikâye" dili, hikâye bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_120_v5.md).
// Logline: Rabia Nine'nin yüz seksen koyunu var, hiçbirinde çan yok, gözleri de iyi görmüyor. Baharda koyunlar sabah dağa
// çıkar, kuzular gün boyu ağılda kalır; o bahar her koyun kuzulamıştı. Bir akşam çoban sürüyü ağıla sokar; nine kapının
// önünde yün eğirir, tek bir koyuna bakmaz. Yarım saat sonra: "Oğlum, bir koyun eksik." Çoban sayar: 179. Nasıl anladı?
// Anlatıcı: Hikmet Bey'in sesi (ekranda yok, balon kuyruksuz). Konuşanlar yalnız nine (r1) ve çoban (c1).
// GÖSTERME (ses dahil): meleme yalnız akşam sürü girişinde genel ortam sesi (engine/b120_ses.mjs). Akşamdan sonra ağılın
// içi gösterilmez: alçak taş duvarın üstünden yalnız koyun sırtları, hepsi aynı. Kuzular yalnız sabah insertinde, iki sıra,
// eşit; hiçbir kuzu tek plan almaz. Nine kulağına el götürmez, "dinleme" pozu yok: eli çenesinde, gözleri kısık.
// Yan karakterler (nine, çoban) cast.js'e dokunulmadan bu dosyada türetilir. Her kare t'nin saf fonksiyonudur; Math.random
// yok (koyunların yeri, boyu, rengi sabit tohumlu tablodan); anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Yan karakterler (kadroya eklenmez) ═══════════════════════════
const NI = 'b120_nine', CO = 'b120_coban';
if (!H.CARDS[NI]) {
  const d = H.CARDS.defne, n = H.CARDS.necmi;
  // Karakter kartı (dondurulmuş) · Rabia Nine: yetmişlerinde, ince, hafif kambur. Baş = 1 U, boy ≈ 2,75 U.
  // Palet: koyu yeşil yazma #3F6B4F + beyaz puantiye, kahve örgü hırka #7A5236, kiremit şalvar #B5533A, ten #D9A07C,
  // kısık gözler (göz yüksekliği 0,15 U, kapak 0,42). Siluet: sivri uçlu yazma + kambur sırt + geniş şalvar.
  H.CARDS[NI] = {
    ...d, key: NI, name: 'Rabia Nine', role: 'koyunların sahibi (yan karakter)', seed: 1201,
    head: { w: 0.9, h: 1.0, ear: 0.12 }, neck: 0.03,
    torso: { ...d.torso, len: 0.74, shoulder: 0.56, hip: 0.66, depth: 0.46, belly: 0.06, color: '#7A5236', shade: '#634229' },
    arm: { ...d.arm, w: 0.15, color: '#7A5236', shade: '#634229' },
    leg: { ...d.leg, upper: 0.37, lower: 0.35, w: 0.24, color: '#B5533A', shade: '#97432E' },
    shoe: { ...d.shoe, color: '#2E2622' },
    skin: '#D9A07C', skinShade: '#BF8763', hair: '#D3CCC0',
    eyes: { gap: 0.32, w: 0.17, h: 0.15, y: 0.05, lid: 0.42 },
    features: ['cardigan', 'skirt'], stance: { knee: 6 },
  };
  // Çoban: otuzlarında, iri. Baş = 1 U, boy ≈ 3,0 U. Palet: kahve ceket #5C4431, açık haki gömlek yakası, koyu yeşil pantolon
  // #3D4A3F, kara çizme #2A1E17, gri kasket #5C5852, kalın siyah bıyık, ten #C98E64. Siluet: kasket + geniş omuz + değnek.
  H.CARDS[CO] = {
    ...n, key: CO, name: 'Çoban', role: 'çoban (yan karakter)', seed: 1203,
    head: { w: 0.9, h: 1.0, ear: 0.12 }, neck: 0.07,
    torso: { ...n.torso, len: 0.9, shoulder: 0.74, hip: 0.62, depth: 0.48, belly: 0.04, color: '#5C4431', shade: '#4A3626' },
    arm: { ...n.arm, upper: 0.42, lower: 0.4, w: 0.18, color: '#5C4431', shade: '#4A3626', hand: 0.13 },
    leg: { ...n.leg, upper: 0.43, lower: 0.41, w: 0.2, color: '#3D4A3F', shade: '#2F3A31' },
    shoe: { ...n.shoe, color: '#2A1E17', len: 0.32, h: 0.14 },
    skin: '#C98E64', skinShade: '#AE7650', hair: '#221A16',
    eyes: { gap: 0.33, w: 0.18, h: 0.21, y: 0.04 },
    features: ['jacket', 'mustacheThick', 'hairMessy'], stance: { knee: 4 },
  };
}
const SC = { [NI]: 214, [CO]: 236 };

// Yazma (koyu yeşil, beyaz puantiyeli): drawChar'dan sonra, başın yerel çerçevesinde; yüz açıklığı evenodd ile boş kalır.
// Önden: açıklık ortada; yandan: açıklık yüzün döndüğü yana kayar, ense tarafında yazmanın ucu sarkar.
function yazma(K, p) {
  const c = H.eklem(NI, p, 'head'), { ctx } = K, s = p.s, yan = p.view === 'side', f = yan ? (p.facing || 1) : 0;
  const w = 0.5, h = 0.52, lw = 0.05;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate((p.head.tilt || 0) * Math.PI / 180); ctx.scale(s, s);
  if (yan) {   // ense ucu (arkada sarkan üçgen)
    ctx.beginPath(); ctx.moveTo(-f * w * 0.9, h * 0.3); ctx.lineTo(-f * w * 1.32, h * 1.5); ctx.lineTo(-f * w * 0.55, h * 1.12); ctx.closePath();
    ctx.fillStyle = '#3F6B4F'; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(0, -h * 1.22);
  ctx.bezierCurveTo(w * 1.08, -h * 1.24, w * 1.3, -h * 0.7, w * 1.24, -h * 0.05);
  ctx.quadraticCurveTo(w * 1.24, h * 0.62, w * 1.02, h * 1.02);
  ctx.quadraticCurveTo(w * 0.6, h * 1.3, 0, h * 1.32);
  ctx.quadraticCurveTo(-w * 0.6, h * 1.3, -w * 1.02, h * 1.02);
  ctx.quadraticCurveTo(-w * 1.24, h * 0.62, -w * 1.24, -h * 0.05);
  ctx.bezierCurveTo(-w * 1.3, -h * 0.7, -w * 1.08, -h * 1.24, 0, -h * 1.22);
  ctx.closePath();
  const ox = yan ? f * w * 0.42 : 0, rx = yan ? w * 0.78 : w * 0.8;   // yandan: açıklık yüzün döndüğü yana geniş (ağız içeride kalsın)
  ctx.ellipse(ox, h * 0.2, rx, h * 0.94, 0, 0, TAU, true);
  ctx.fillStyle = '#3F6B4F'; ctx.fill('evenodd'); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  // puantiye (sabit desen, yüz açıklığının dışında)
  ctx.save(); ctx.clip('evenodd');
  for (const [x, y] of [[-0.42, -0.62], [-0.1, -0.86], [0.24, -0.7], [0.5, -0.4], [-0.6, -0.2], [0.62, 0.12], [-0.64, 0.36], [0.56, 0.5], [-0.4, 0.88], [0.34, 0.92], [0.02, -0.46], [-0.26, -0.32]])
    { ctx.beginPath(); ctx.arc(x * w * 1.9, y * h, 0.03, 0, TAU); ctx.fillStyle = '#F2EEE4'; ctx.fill(); }
  ctx.restore();
  // alnın üstünde ak saç
  ctx.beginPath(); ctx.ellipse(ox, h * 0.2, rx, h * 0.94, 0, Math.PI * 1.2, Math.PI * 1.8);
  ctx.quadraticCurveTo(ox, -h * 0.46, ox - rx * Math.cos(Math.PI * 0.2), h * 0.2 - h * 0.94 * Math.sin(Math.PI * 0.2));
  ctx.fillStyle = '#D3CCC0'; ctx.fill(); ctx.lineWidth = lw * 0.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
// Çobanın kasketi (drawChar'dan sonra, başın yerel çerçevesinde)
function kasket(K, p) {
  const c = H.eklem(CO, p, 'head'), { ctx } = K, s = p.s, yan = p.view === 'side', f = yan ? (p.facing || 1) : 0;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate((p.head.tilt || 0) * Math.PI / 180); ctx.scale(s, s);
  const lw = 0.05;
  ctx.lineJoin = 'round';
  // tepe
  ctx.beginPath(); ctx.moveTo(-0.5, -0.2); ctx.quadraticCurveTo(-0.52, -0.62, 0, -0.66); ctx.quadraticCurveTo(0.54 + 0.06 * f, -0.62, 0.52 + 0.04 * f, -0.2); ctx.closePath();
  ctx.fillStyle = '#5C5852'; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
  // siper
  if (yan) { ctx.beginPath(); ctx.moveTo(f * 0.3, -0.24); ctx.quadraticCurveTo(f * 0.66, -0.26, f * 0.72, -0.16); ctx.lineTo(f * 0.36, -0.14); ctx.closePath(); }
  else { ctx.beginPath(); ctx.ellipse(0, -0.2, 0.5, 0.09, 0, 0, Math.PI); ctx.closePath(); }
  ctx.fillStyle = '#4A4742'; ctx.fill(); ctx.lineWidth = lw; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-0.3, -0.52); ctx.quadraticCurveTo(0, -0.58, 0.3, -0.52); ctx.lineWidth = lw * 0.5; ctx.strokeStyle = '#46433E'; ctx.stroke();
  ctx.restore();
}

// ═══════════════════════════ İfadeler ═══════════════════════════
const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  kisik: { brow: 0.03, browTilt: 0.1, eye: 0.55, pupil: 1, curve: 0.08, open: 0, w: 0.55 },        // nine: kısık gözler
  kisik2: { brow: 0.05, browTilt: 0.18, eye: 0.42, pupil: 1, curve: 0.0, open: 0, w: 0.52 },        // daha da kısar (uzağa)
  egir: { brow: 0.02, browTilt: 0.04, eye: 0.38, pupil: 1, curve: 0.22, open: 0, w: 0.55 },        // nine: gözü ipte, kısık, aşağı
  huzur: { brow: 0.03, browTilt: -0.04, eye: 0.6, pupil: 1, curve: 0.3, open: 0, w: 0.58 },       // iş elinde, sakin
  emin: { brow: 0.03, browTilt: 0.12, eye: 0.62, pupil: 1, curve: 0.06, open: 0, w: 0.55 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.6, pupil: 1, curve: 0.42, open: 0, w: 0.62 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  sasir: { brow: 0.12, browTilt: -0.06, eye: 1.26, pupil: 0.78, curve: -0.02, open: 0, w: 0.6 },
  saygi: { brow: 0.06, browTilt: -0.12, eye: 1.0, pupil: 1, curve: 0.28, open: 0, w: 0.9 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  nese: { brow: 0.07, browTilt: -0.08, eye: 1.0, pupil: 0.95, curve: 0.5, open: 0, w: 1.05 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.6, pupil: 1, curve: 0.66, open: 0, w: 0.7 },
};
const ifKar = (a, b, u) => { const o = {}; for (const k of Object.keys(a)) o[k] = lerp(a[k], b[k], u); return o; };

// ═══════════════════════════ Koyun ve kuzu ═══════════════════════════
// Yandan koyun: (x, y) ayakların bastığı yer, s gövde ölçeği (yetişkin ≈ 150), dir +1 sağa bakar. o: { ph yürüme fazı,
// yur 0..1 adım genliği, bas başın eğilmesi 0..1 (otlama / su), yun, yuz renkleri }. Çan, tasma, işaret yok.
const YUN = '#ECE4D3', YUN2 = '#D9CFBB', YUZ = ['#3B302A', '#EDE2CF', '#4A3B31', '#E6D7C0'];
function koyun(K, x, y, s, dir = 1, o = {}) {
  const { ctx } = K, { ph = 0, yur = 0, bas = 0, yun = YUN, yuz = YUZ[0], kuzu = false } = o;
  ctx.save(); ctx.translate(x, y); ctx.scale(dir * s / 100, s / 100);
  const bob = yur * 2.2 * Math.abs(Math.sin(ph));
  ctx.translate(0, -bob);
  // bacaklar (uzak çift önce, koyu)
  // kuzu (s ≈ yetişkinin 0,55'i): çizgi kalınlığı ölçekle incelmesin diye kontur katsayısı (yetişkinle aynı ekran kalınlığı)
  const kc = kuzu ? 1.7 : 1;
  const bacak = (bx, f, uzak) => {
    const a = yur * 0.42 * Math.sin(ph + f), L = kuzu ? 56 : 40, top = kuzu ? -54 : -44;   // kuzu: ince, uzun bacak
    const fx = bx + Math.sin(a) * L, fy = top + Math.cos(a) * L;
    ctx.lineCap = 'round';
    const w0 = kuzu ? 10.5 : 11, w1 = kuzu ? 5 : 6;
    K.line(bx, top, fx, Math.min(fy, 0) + bob, w0, INK); K.line(bx, top, fx, Math.min(fy, 0) + bob, w1, kuzu ? (uzak ? '#CDBFA6' : '#E2D6C0') : uzak ? '#2A221E' : '#3B302A');
  };
  if (kuzu) { bacak(-20, Math.PI, true); bacak(22, 0, true); } else { bacak(-26, Math.PI, true); bacak(30, 0, true); }
  // gövde: yün kümesi (önce kalın kontur, sonra dolgu: birleşik siluet). Kuzu: kısa yün, az ve düzgün kümeli, kısa gövde
  const kum = kuzu
    ? [[-18, -76, 17], [2, -80, 18], [20, -74, 15], [-24, -64, 13], [0, -64, 19], [20, -62, 14]]
    : [[-40, -72, 20], [-20, -84, 23], [4, -88, 24], [28, -82, 22], [44, -68, 18], [-46, -56, 18], [-14, -58, 28], [20, -58, 28], [42, -52, 16]];
  for (const [cx, cy, r] of kum) K.circ(cx, cy, r + 3.2 * kc, INK, 0);
  for (const [cx, cy, r] of kum) K.circ(cx, cy, r, yun, 0);
  if (!kuzu) { ctx.globalAlpha = 0.55; for (const [cx, cy, r] of kum.slice(0, 4)) K.circ(cx - r * 0.25, cy - r * 0.3, r * 0.42, '#FBF7EE', 0); ctx.globalAlpha = 1; }
  // yakın bacaklar
  if (kuzu) { bacak(-14, 0, false); bacak(28, Math.PI, false); } else { bacak(-18, 0, false); bacak(38, Math.PI, false); }
  // kuyruk
  K.circ(kuzu ? -36 : -58, kuzu ? -72 : -70, kuzu ? 8 : 10, yun, 3 * kc);
  // baş: boyun yünün önünden, bas ile otlamaya iner. Kuzu: gövdeye göre iri, yuvarlak baş
  const hx = kuzu ? 34 : 58, hy = kuzu ? -88 : -82, ang = lerp(-0.25, 0.95, bas);
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(ang);
  K.ell(kuzu ? 18 : 16, 4, kuzu ? 23 : 19, kuzu ? 19 : 12, yuz, 3.2 * kc, 0.2);
  K.ell(kuzu ? -1 : -2, -10, kuzu ? 13 : 11, kuzu ? 7 : 6, yuz, 2.6 * kc, -0.5);                 // kulak
  K.circ(kuzu ? 22 : 18, -1, kuzu ? 4.2 : 2.6, yuz === YUZ[0] || yuz === YUZ[2] ? '#F2EEE4' : INK, 0);   // göz
  if (!kuzu) K.ell(-4, -2, 12, 13, yun, 0);              // ense yünü (baş bağlantısı)
  ctx.restore();
  ctx.restore();
}
// Tohumlu koyun tablosu (renk, boy farkı): i → { yuz, k }
const KT = (() => { const r = H.mulberry32(1207), a = []; for (let i = 0; i < 64; i++) a.push({ yuz: YUZ[Math.floor(r() * 4)], k: 0.94 + r() * 0.12, faz: r() * TAU, by: r() }); return a; })();

// Sürü akışı: i. koyun ti = t0 + i·dt anında x0'dan çıkar, v px/sn ile dir yönünde yürür. Dönen: [{ x, ph, yur, i }]
function akis(t, { t0, dt, n, x0, v, dir, xMin = -1e9, xMax = 1e9 }) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const ti = t0 + i * dt, d = (t - ti) * v; if (d < 0) continue;
    const x = x0 + dir * d; if (x < xMin || x > xMax) continue;
    out.push({ x, ph: d / 30 + KT[i % 64].faz, yur: 1, i });
  }
  return out;
}

// ═══════════════════════════ Nesneler ═══════════════════════════
// Kirmen (yün eğirme iği): (x, y) ipin elden çıktığı nokta; iğ ipin ucunda asılı döner. a: dönüş açısı, yum: yumak 0..1
function kirmen(K, [x, y], a, yum = 0.5, { ip = 110, yat = 0 } = {}) {
  const { ctx } = K;
  ctx.save(); ctx.translate(x, y); ctx.rotate(yat);
  K.line(0, 0, 0, ip, 3, '#EDE4D3');                                   // ip
  const ty = ip, L = 120;
  K.line(0, ty, 0, ty + L, 9, INK); K.line(0, ty, 0, ty + L, 5, '#8C5A2E');   // şaft
  const cy = ty + L * 0.72, ca = Math.cos(a), sa = Math.sin(a);
  const kol = (q, sx) => { const ex = 46 * q; K.line(-ex, cy + 6 * sx, ex, cy - 6 * sx, 10, INK); K.line(-ex, cy + 6 * sx, ex, cy - 6 * sx, 6, '#A06A3A'); };
  kol(ca, 1); kol(sa, -1);                                             // çapraz kollar (dönerken boyu değişir)
  const r = 14 + 18 * yum;
  K.ell(0, cy - 6, r, r * 0.8, '#E9E0CE', 3.2);                         // yumak (kolların üstünde)
  for (let j = 0; j < 3; j++) { const u = ((a / TAU + j / 3) % 1 + 1) % 1; K.line(-r * 0.8, cy - 6 - r * 0.5 + u * r, r * 0.8, cy - 6 - r * 0.7 + u * r, 2, '#CFC3AC'); }
  ctx.restore();
}
// Bakır güğüm (su kabı): (x, y) gövde merkezi, rot eğim
function gugum(K, [x, y], rot = 0) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.moveTo(-34, -10); ctx.bezierCurveTo(-52, 20, -40, 54, 0, 56); ctx.bezierCurveTo(40, 54, 52, 20, 34, -10);
  ctx.quadraticCurveTo(20, -26, 16, -48); ctx.lineTo(-16, -48); ctx.quadraticCurveTo(-20, -26, -34, -10); ctx.closePath();
  K.fs('#C0703E', LW * 0.8);
  K.ell(0, 14, 30, 6, '#A65A2E', 0);
  K.poly([[16, -40], [54, -66], [58, -58], [22, -28]], '#C0703E', LW * 0.6);   // ağız (oluk)
  K.rect(-20, -54, 40, 10, '#A65A2E', LW * 0.5, 4);
  ctx.beginPath(); ctx.arc(0, -40, 30, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = '#A65A2E'; ctx.stroke();
  ctx.restore();
}
// Değnek (çoban değneği, üstü kıvrık): (x, y) tutulan nokta, rot eğim, boy
function degnek(K, [x, y], rot = 0, boy = 380) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, boy * 0.72); ctx.lineTo(0, -boy * 0.2); ctx.arc(-22, -boy * 0.2, 22, 0, Math.PI, true);
  ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 8; ctx.strokeStyle = '#8C5A2E'; ctx.stroke();
  ctx.restore();
}
function tabure(K, x, y) {   // alçak üç ayaklı tahta tabure (yandan); y oturak üstü
  K.line(x - 46, y + 10, x - 60, 1500, 10, INK); K.line(x + 46, y + 10, x + 60, 1500, 10, INK); K.line(x, y + 10, x, 1500, 10, INK);
  K.line(x - 46, y + 10, x - 60, 1500, 5, '#8E6A44'); K.line(x + 46, y + 10, x + 60, 1500, 5, '#8E6A44'); K.line(x, y + 10, x, 1500, 5, '#7A5638');
  K.rect(x - 62, y - 4, 124, 18, '#A47A4E', LW * 0.7, 6);
}

// ═══════════════════════════ Mekân: köy avlusu ═══════════════════════════
const AVLU = 'b120_avlu';
const GATE = { x0: 770, x1: 910 };          // ağıl kapısının açıklığı
const DUVAR = { x0: 910, x1: 2200, ust: 1360 };
const EV = { x0: -620, x1: 560, ust: 880 };
const KAPI = { x: 120, w: 170, y: 1100 };
const PEN = { x: -170, y: 1060, w: 150, h: 160 };
const BACA = [-60, 800];
let OTURAK = 1290;
const ISIK_S = { ...M.ISIK.sabah, gok: '#EAD9B4' };
const ISIK_A = { ...M.ISIK.aksam, gok: '#E39A5E', k: 0.04 };
const ISIK_G = { ...M.ISIK.aksam, gok: '#A48F78', gunes: '#E9E0C8', k: 0.08 };   // alacakaranlık (lacivert/mor yok)
function tepeler(K, isik, x0, x1) {
  const { ctx } = K, g = isik.gok;
  const uz = H.mixHex('#AFC090', g, 0.35), ya = H.mixHex('#8FA673', g, 0.22);
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineWidth = 4; ctx.strokeStyle = INK;
  ctx.beginPath(); ctx.moveTo(x0, 1180);
  for (let x = x0; x <= x1; x += 40) ctx.lineTo(x, 1090 - 90 * Math.sin((x + 300) / 520) - 40 * Math.sin((x + 80) / 230));
  ctx.lineTo(x1, 1500); ctx.lineTo(x0, 1500); ctx.closePath(); ctx.fillStyle = uz; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x0, 1300);
  for (let x = x0; x <= x1; x += 40) ctx.lineTo(x, 1250 - 60 * Math.sin((x - 200) / 380));
  ctx.lineTo(x1, 1500); ctx.lineTo(x0, 1500); ctx.closePath(); ctx.fillStyle = ya; ctx.fill(); ctx.stroke();
  // patika (tepeden aşağı kıvrılan açık şerit)
  ctx.beginPath(); ctx.moveTo(-900, 1300); ctx.quadraticCurveTo(-700, 1220, -820, 1150); ctx.quadraticCurveTo(-920, 1090, -760, 1030);
  ctx.lineWidth = 16; ctx.strokeStyle = H.mixHex('#D8C79E', g, 0.25); ctx.lineCap = 'round'; ctx.stroke();
  ctx.restore();
}
function ev(K, t, isik, lamba) {
  const { x0, x1, ust } = EV;
  // çatı
  K.poly([[x0 - 50, ust + 10], [x1 + 50, ust + 10], [x1 - 40, ust - 90], [x0 + 40, ust - 90]], '#B5604A', LW);
  for (let x = x0; x < x1; x += 52) K.line(x + 10, ust - 80, x - 2, ust + 4, 3, '#8E4636');
  // baca + duman (döngü)
  K.rect(BACA[0] - 30, BACA[1], 60, ust - 80 - BACA[1] + 10, '#CFC2A6', LW * 0.8, 2);
  K.rect(BACA[0] - 38, BACA[1] - 14, 76, 20, '#B9AC90', LW * 0.6, 3);
  H.puf(K, BACA[0], BACA[1] - 24, t, { k: 1.1, n: 4, renk: H.mixHex('#E4DED2', isik.gok, 0.2), periyot: 2.6, yon: -Math.PI / 2 + 0.35, yol: 160, kalk: 10 });
  // badanalı duvar + taş etek
  K.rect(x0, ust + 10, x1 - x0, 1500 - ust - 10, H.mixHex('#EFE6D2', isik.gok, 0.12), LW, 0);
  K.rect(x0, 1380, x1 - x0, 120, '#BFB194', LW * 0.6, 0);
  for (let r = 0; r < 2; r++) for (let x = x0 + (r % 2) * 50; x < x1 - 30; x += 100) K.rect(x + 6, 1390 + r * 56, 88, 46, '#CDBF9F', 2.5, 10);
  // kapı (ahşap, kapalı) + eşik
  const { x, w, y } = KAPI;
  K.rect(x - 14, y - 14, w + 28, 1500 - y + 14, '#8E6A44', LW * 0.8, 4);
  K.rect(x, y, w, 1500 - y, '#9C6B3E', LW * 0.6, 2);
  for (let i = 1; i < 4; i++) K.line(x + i * w / 4, y + 8, x + i * w / 4, 1492, 3, '#7A5230');
  K.circ(x + w - 26, y + 210, 9, '#D19A2E', LW * 0.4);
  // pencere (akşamda lamba yanar: düz renkli sıcak dörtgen)
  K.rect(PEN.x - 12, PEN.y - 12, PEN.w + 24, PEN.h + 24, '#8E6A44', LW * 0.8, 4);
  K.rect(PEN.x, PEN.y, PEN.w, PEN.h, H.mixHex('#3E4C48', '#F2CC7A', lamba), LW * 0.5, 0);
  if (lamba > 0.05) { K.circ(PEN.x + PEN.w / 2, PEN.y + PEN.h * 0.62, 16 * lamba, '#FFE6A8', 0); }
  K.line(PEN.x + PEN.w / 2, PEN.y, PEN.x + PEN.w / 2, PEN.y + PEN.h, 6, '#8E6A44'); K.line(PEN.x, PEN.y + PEN.h / 2, PEN.x + PEN.w, PEN.y + PEN.h / 2, 6, '#8E6A44');
  // asma (duvarda, kapının sağında): sabit yapraklar
  for (const [ax, ay, a] of [[360, 960, 0.4], [420, 930, -0.3], [480, 970, 0.8], [520, 920, -0.6]]) H.yaprak(K, ax, ay, 70, Math.PI / 2 + a, PAL.green, 0.8);
  K.line(330, 940, 540, 930, 5, '#6A5440');
}
// Ağıl: arka duvar (içerideki sürünün arkasında) çizilmez; açıklık ve ön duvar
function agilOn(K, gateAcik) {
  const { x0, x1, ust } = DUVAR;
  K.rect(x0, ust, x1 - x0, 1500 - ust, '#C9B994', LW, 0);
  K.rect(x0 - 6, ust - 16, x1 - x0 + 12, 24, '#B3A27C', LW * 0.7, 6);
  for (let r = 0; r < 2; r++) for (let x = x0 + (r % 2) * 55; x < x1 - 30; x += 110) K.rect(x + 6, ust + 16 + r * 62, 96, 50, '#D3C4A0', 2.5, 10);
  // kapı direkleri
  K.rect(GATE.x0 - 22, ust - 70, 26, 1500 - ust + 70, '#7A5638', LW * 0.7, 4);
  K.rect(GATE.x1 - 4, ust - 70, 26, 1500 - ust + 70, '#7A5638', LW * 0.7, 4);
  // kapı kanadı (çıtalı ahşap): sağ direğe menteşeli, öne açılır (açıkken perspektifte daralır)
  const a = clamp01(gateAcik) * 80 * Math.PI / 180, W0 = GATE.x1 - GATE.x0 - 6, lw = W0 * Math.cos(a), sk = Math.sin(a);
  const xr = GATE.x1 - 2, xl = xr - lw, y0 = ust - 40, y1 = 1488;
  K.poly([[xl, y0 + 30 * sk], [xr, y0], [xr, y1], [xl, y1 + 24 * sk]], '#A47A4E', LW * 0.8);
  for (const fy of [0.15, 0.5, 0.85]) K.line(xl, lerp(y0 + 30 * sk, y1 + 24 * sk, fy), xr, lerp(y0, y1, fy), 6, '#7A5638');
  K.line(xl, y1 + 24 * sk - 10, xr, y0 + 10, 5, '#7A5638');
  return { mandal: [xl + 10, lerp(y0 + 30 * sk, y1 + 24 * sk, 0.45)] };
}
// İçerideki sürü: duvarın arkasında, yalnız sırtlar ve başlar görünür (hepsi aynı)
function agilSurusu(K, t) {
  for (let i = 0; i < 16; i++) {
    const k = KT[i + 20], x = 960 + i * 74 + (i % 2) * 22, y = 1452 + (i % 3) * 6, dir = i % 3 === 0 ? -1 : 1;
    const bas = 0.5 + 0.5 * Math.sin(TAU * t / (3.2 + k.by) + k.faz);
    koyun(K, x, y, 150 * k.k, dir, { bas: clamp01(bas) * 0.6, yuz: k.yuz });
  }
}
M.mekanEkle(AVLU, {
  gen: [-700, 2100], dongu: ['bacadan duman', 'bulutlar', 'içeride otlayan sırtlar', 'akşamda pencerede lamba'],
  arka(K, t, { isik, durum }) {
    M.acikHava(K, { x0: -1000, x1: 2200, floorY: 1500, isik, zemin: 'cim', gunes: null, ay: null, siluet: false, bulutlar: true, t });
    tepeler(K, isik, -1000, 2200);
    ev(K, t, isik, durum?.lamba || 0);
    agilSurusu(K, t);
  },
});

// ═══════════════════════════ Kadraj ═══════════════════════════
function kadraj(pozlar, z, cx, ka = 600) {
  let top = 1e9;
  for (const [key, p] of pozlar) { const h = H.eklem(key, p, 'head'); top = Math.min(top, h[1] - 0.66 * p.s); }
  return [z, cx, Math.round(top + (960 - ka) / z)];
}
const ayakta = (key, x, o = {}) => H.kisi(key, { x, y: 1500, s: SC[key], ...POZ.dur, head: { tilt: 0, look: [0, 0] }, ...o });
function oturan(key, x, facing, o = {}) {
  const p = H.otur(key, { x, y: 1500, s: SC[key], facing, lean: 8, kalca: 80, diz: 84, el: false });
  p.y += OTURAK - H.oturak(key, p).y;
  return Object.assign(p, o, { head: { nod: 0, tilt: 0, look: [0, 0], ...(o.head || {}) } });
}
const X = { nine: 400, coban: 690, cobanSay: 980, soru: 790, ins: 9000 };
const bak = (k, p, q) => { const h = H.eklem(k, p, 'head'); return [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / 420))]; };

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  { const p = H.otur(NI, { x: 0, y: 1500, s: SC[NI], facing: 1, lean: 8, kalca: 80, diz: 84, el: false }); OTURAK = Math.round(H.oturak(NI, p).y); }
  const tm = {
    cd, cd0, sayac: cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05, cevap: T('d3>') + 0.15,
    h1: T('h1'), can: T('h1:7'), h1s: T('h1>'),
    h2: T('h2'), h2s: T('h2>'),
    h3: T('h3'), daglara: T('h3:3'), kuzular: T('h3:5'), h3s: T('h3>'),
    h4: T('h4'), kuzu4: T('h4:4'), h4s: T('h4>'),
    h5: T('h5'), getirip: T('h5:5'), h5s: T('h5>'),
    h6: T('h6'), bakmadi: T('h6:7'), h6s: T('h6>'),
    r1: T('r1'), eksik: T('r1:3'), r1s: T('r1>'),
    c1: T('c1'), dokuz: T('c1:2'), hakli: T('c1:3'), c1s: T('c1>'),
    h7: T('h7'), h7s: T('h7>'),
  };
  tm.kapiAc = 0.3;
  tm.nineKes = tm.h2 - 0.25; tm.dagKes = tm.h3 - 0.3; tm.agilKes = tm.kuzular - 0.15; tm.aksamKes = tm.h5 - 0.45;
  tm.kapiKes = tm.h6 - 0.3; tm.atla = tm.h6s + 0.2; tm.atlaD = 1.2; tm.nineYKes = tm.r1 - 0.25; tm.sayKes = tm.r1s + 0.3;
  tm.soruKes = tm.h7 - 0.3;
  tm.dok = tm.h4 - 0.2;                                  // nine güğümle yalağa su döker
  // sabah akışı: kapı açılınca koyunlar duvarın arkasından çıkıp sola yürür
  tm.S = { t0: tm.kapiAc + 0.2, dt: 0.34, n: 40, x0: 1000, v: 260, dir: -1 };
  // akşam akışı: soldan gelir, ağıl kapısından içeri girer; çoban en arkada
  // son koyun kapı sahnesinin 1,4 sn'sinde kapıdan girer; çoban sürünün sonunda, son koyunun ~170 px arkasından aynı hızla
  // gelir: akşam sahnesinin ortasında soldan kadraja girer, kapının yanına (ninenin yanına) ancak kapı sahnesinde varır.
  tm.A = { dt: 0.27, n: 30, x0: -760, v: 300, dir: 1 }; tm.A.t0 = tm.kapiKes + 1.4 - (GATE.x1 + 60 - tm.A.x0) / tm.A.v - (tm.A.n - 1) * tm.A.dt;
  tm.sonKoyun = tm.A.t0 + (tm.A.n - 1) * tm.A.dt;
  tm.cobanA = { t0: tm.sonKoyun, x0: tm.A.x0 - 170, x1: GATE.x0 - 50 };
  tm.cobanA.t1 = tm.cobanA.t0 + (tm.cobanA.x1 - tm.cobanA.x0) / tm.A.v + 0.3;

  const nO = oturan(NI, X.nine, 1), cA = ayakta(CO, X.coban), cS = ayakta(CO, X.cobanSay);
  const K0 = {
    sabah: kadraj([[NI, nO], [CO, cA]], 1.2, 620, 560),
    nine: kadraj([[NI, nO]], 1.45, X.nine + 90, 720),
    aksam: [0.98, 520, 1090],
    kapi: kadraj([[NI, nO], [CO, ayakta(CO, GATE.x0 - 50)]], 1.3, 575, 640),
    nineY: kadraj([[NI, nO]], 1.45, X.nine + 110, 760),
    say: kadraj([[CO, cS]], 1.36, X.cobanSay + 140, 620),
    soru: kadraj([[NI, nO], [CO, ayakta(CO, X.soru)]], 1.3, 590, 570),
    buldum: kadraj([[NI, nO]], 1.45, X.nine + 100, 720),
  };
  tm.K0 = K0;
  const it = (k, f = 1.025, dx = 0, dy = 0) => [k[0] * f, k[1] + dx, k[2] + dy];
  const film = H.sahneler([
    { id: 'sabah', t0: 0, cam: [[0, ...K0.sabah], [tm.nineKes - 0.1, ...it(K0.sabah, 1.04, -30, 6)]] },
    { id: 'nine', t0: tm.nineKes, cam: [[0, ...K0.nine], [tm.dagKes - 0.1, ...it(K0.nine, 1.0, 16)]] },
    { id: 'dag', t0: tm.dagKes, dunya: 'dag', cam: [[0, 1.0, 5500, 1220], [tm.agilKes - 0.05, 1.05, 5600, 1200]] },
    { id: 'agil', t0: tm.agilKes, dunya: 'agil', cam: [[0, 1.22, X.ins + 570, 1060], [tm.aksamKes - 0.1, 1.26, X.ins + 590, 1062]] },
    { id: 'aksam', t0: tm.aksamKes, cam: [[0, ...K0.aksam], [tm.kapiKes - 0.1, ...it(K0.aksam, 1.05, 60, 0)]] },
    { id: 'kapi', t0: tm.kapiKes, cam: [[0, ...K0.kapi], [tm.atla, ...it(K0.kapi, 1.03, 10)], [tm.nineYKes - 0.1, ...it(K0.kapi, 1.04, 14)]] },
    { id: 'nineY', t0: tm.nineYKes, cam: [[0, ...K0.nineY], [tm.sayKes - 0.1, ...it(K0.nineY, 1.0, 12)]] },
    { id: 'say', t0: tm.sayKes, cam: [[0, ...K0.say], [tm.soruKes - 0.1, ...it(K0.say, 1.03, 20)]] },
    { id: 'soru', t0: tm.soruKes, cam: [[0, ...K0.soru], [tm.sayac, ...it(K0.soru, 1.01)]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...K0.buldum]] },
    { id: 'cevap', t0: tm.cevap, cam: [[0, ...K0.soru], [tm.end - 0.2, ...it(K0.soru, 1.03)]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef|sert kesme sayısı|zoom/.test(w)) console.error('sahne uyarısı: ' + w);
  const KIM = { r1: NI, c1: CO };
  const tlS = { ...tl, lines: tl.lines.map(l => KIM[l.id] ? { ...l, who: KIM[l.id] } : l) };
  return { tm, film, tlS, tlA: { ...tl, lines: [] }, tlD: tlS };
}

// ═══════════════════════════ draw ═══════════════════════════
const YA0 = 1240;
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.008,
  kamera(cam, t, B) {
    const { tm } = S, id = B.sc.id;
    if (id === 'soru' && t >= tm.sayac) {   // sayaç: iki yüze doğrusal itme
      const k = tm.K0.soru, u = clamp01((t - tm.sayac) / (tm.buldum - 0.05 - tm.sayac));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(k[0] * 1.01), Math.log(1.45), u)), cx: lerp(k[1], k[1] + 10, u), cy: lerp(k[2], k[2] - 22, u) });
    }
    if (id === 'aksam') {   // sürüyle birlikte soldan sağa doğrusal kayma
      const k = tm.K0.aksam, u = clamp01((t - tm.aksamKes) / (tm.kapiKes - tm.aksamKes));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(k[0]), Math.log(k[0] * 1.06), u)), cx: lerp(k[1] - 30, k[1] + 70, u), cy: k[2] });
    }
  },
  dunya(K, t, B) {
    const d = B.sc.dunya;
    if (d === 'dag') dagSahne(K, t, S);
    else if (d === 'agil') agilInsert(K, t, S, B);
    else avluSahne(K, t, S, B);
  },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (YA0 - 185 - 960) / B.cam.zoom]; }
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    if (id === 'kapi') H.zamanHapi(K, t, tm.atla + 0.1, tm.nineYKes - 0.05, 'YARIM SAAT SONRA', { x: 540, y: 560, saat: 19.5 });
    if (id === 'say') {   // sayım: sabit yerde tek etiket, "dokuz"da 179
      const c = tm.c1, adim = [[c - 0.85, '176'], [c - 0.55, '177'], [c - 0.27, '178'], [c - 0.04, '179', PAL.coral, PAL.paper]];
      H.adimEtiket(K, t, adim, tm.soruKes - 0.25, [760, 610], 60);
    }
    sayac(K, t, tm.cd, { dur: ep.cdSure || 10 });
    const cap = S.tlS.lines.find(l => t >= l.t0 - 0.05 && t < l.t1 + 0.6);
    const anlatici = !cap || cap.who === 'hikmet';
    if (t < tm.end && !(t >= tm.sayac + 0.05 && t < tm.buldum - 0.05)) H.altyazi(K, S.tlS, t, B.cam, kb, { y: YA0, split: { h3: 5, d4: 5 }, kuyruksuz: anlatici });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

// "SEN DE DÜŞÜN!" sayacı (104/114/115/118 ile aynı yerleşim)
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

// ═══════════════════════════ Avlu ═══════════════════════════
function isikAt(t, S, id) {
  const { tm } = S;
  if (id === 'sabah' || id === 'nine') return { isik: ISIK_S, lamba: 0 };
  if (id === 'aksam') return { isik: ISIK_A, lamba: 0 };
  if (id === 'kapi') { const u = H.atlama(t, tm.atla, tm.atlaD); return { isik: M.isikKaris(ISIK_A, ISIK_G, u), lamba: ease.state(seg(u, 0.4, 0.4)) }; }
  return { isik: ISIK_G, lamba: 1 };
}
// Ninenin eğirme hâli: el ipi tutar, iğ döner. Dönen { el (yakın el hedefi), ip (ipin elden çıktığı nokta), a, yum }
function egir(np, t, hiz = 1, yum = 0.4) {
  const pv = H.eklem(NI, np, 'pelvis'), f = np.facing || 1, s = np.s;
  const el = [pv[0] + f * 0.72 * s, pv[1] - 0.72 * s];
  return { el, ip: [el[0] + f * 6, el[1] + 18], a: TAU * 0.9 * t * hiz, yum };
}
function avluSahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tlD = S.tlD;
  const { isik, lamba } = isikAt(t, S, id);
  M.mekanCiz(K, AVLU, 'arka', t, { isik, durum: { lamba } });
  const sabah = id === 'sabah' || id === 'nine';

  // ——— koyun akışı (duvarın önünde; kapı açıklığından girer/çıkar; karakterlerin arkasında) ———
  let gateAcik = 1;
  if (sabah) gateAcik = W(t, tm.kapiAc, 0.5);
  if (id === 'kapi') gateAcik = 1 - W(t, tm.atla + 0.5, 0.5);
  if (id === 'nineY' || id === 'say' || id === 'soru' || id === 'buldum' || id === 'cevap') gateAcik = 0;
  const surü = sabah ? akis(t, { ...tm.S, xMin: -900, xMax: 2000 }) : (id === 'aksam' || id === 'kapi') ? akis(t, { ...tm.A, xMin: -900, xMax: 2100 }) : [];
  for (const k of surü) {
    const q = KT[k.i % 64], dir = sabah ? -1 : 1;
    koyun(K, k.x, 1500, 150 * q.k, dir, { ph: k.ph, yur: 1, yuz: q.yuz, bas: 0.1 });
  }
  const kp = agilOn(K, gateAcik);

  // ——— nine (taburede, yandan, sağa dönük) ———
  const np = oturan(NI, X.nine, 1, { expr: IF.huzur });
  const nOp = { heads };
  let e = egir(np, t, 1, 0.35), egiriyor = true, ceneW = 0;
  if (id === 'sabah') { np.expr = IF.huzur; np.head.look = t < tm.h1s - 0.6 ? [0.2, 0.45] : [0.6, 0.05]; }
  if (id === 'nine') {
    // gözlerini kısıp avluya bakar (uzağı seçemez), sonra yine işine döner
    const k = pIn(t, tm.nineKes + 0.35, tm.h2s - 0.15, 0.4, 0.4);
    np.expr = ifKar(IF.kisik, IF.kisik2, k); np.head.look = [lerp(0.2, 0.75, k), lerp(0.4, -0.05, k)]; np.lean = 8 + 6 * k;
  }
  if (id === 'aksam' || id === 'kapi') { np.expr = IF.egir; np.head.look = [0.1, 0.55]; np.head.tilt = 6; e.yum = 0.45; }
  if (id === 'kapi') {
    const u = H.atlama(t, tm.atla, tm.atlaD); e.yum = lerp(0.45, 0.85, u);
    // atlamadan sonra iği kucağına bırakır, eli çenesine gider, gözleri kısık; bir an durur
    const dur = tm.atla + tm.atlaD + 0.05;
    if (t >= dur) { egiriyor = false; ceneW = W(t, dur, 0.4); np.expr = ifKar(IF.huzur, IF.emin, ceneW); np.head.look = [lerp(0.25, 0.1, ceneW), lerp(0.5, 0.0, ceneW)]; }
  }
  if (id === 'nineY') {
    egiriyor = false; ceneW = 1 - W(t, tm.eksik - 0.3, 0.35); np.expr = IF.emin; e.yum = 0.85;
    np.head.look = t < tm.r1 - 0.15 ? [0.1, 0.0] : [0.6, -0.1];
  }
  if (id === 'say') { egiriyor = false; e.yum = 0.85; }
  if (id === 'soru' || id === 'buldum' || id === 'cevap') {
    e.yum = 0.85; np.expr = IF.emin; np.head.look = [0.6, -0.05]; egiriyor = false;
    if (t >= tm.sayac) {
      const c = t - tm.sayac;
      // sayaç: çobana bakar, sonra iğini yeniden çevirmeye başlar; hafif tebessüm, sonda yavaşça başını sallar
      egiriyor = c > 2.4; np.expr = c < 2.4 ? IF.emin : c < 6.5 ? IF.huzur : IF.tebessum;
      np.head.look = c < 2.4 ? [0.6, -0.05] : c < 6.5 ? [0.25, 0.5] : [0.6, -0.02];
      if (c > 7.0 && c < 8.0) H.onayla(np, t, tm.sayac + 7.05, 1, 0.5);
    }
    if (id === 'buldum') { np.expr = IF.gulus; np.head.look = [0.4, -0.1]; }
  }
  // yakın el: eğirirken ipi tutar; durunca çeneye (yüzün altında), iğ dizinde yatar
  const hd = H.eklem(NI, np, 'head'), cene = [hd[0] + 0.24 * np.s, hd[1] + 0.62 * np.s];
  const dizUst = (() => { const k = H.eklem(NI, np, 'kneeR'); return [k[0] - 40, k[1] - 0.12 * np.s]; })();
  if (ceneW > 0.01) nOp.R = [kar(e.el, cene, ceneW), 1, 'A'];
  else nOp.R = [egiriyor ? e.el : dizUst, 1, 'A'];
  nOp.L = [[dizUst[0] - 30, dizUst[1] + 6], 1, 'A'];
  tabure(K, H.oturak(NI, np).x - 10, OTURAK);

  // ——— çoban ———
  let cp = null; const cOp = { heads }; let deg = null, isaretEt = null;
  if (id === 'sabah') {
    cp = ayakta(CO, X.coban, { expr: IF.saygi });
    const cek = W(t, tm.kapiAc - 0.05, 0.45);
    cOp.R = [kp.mandal, 1, 'A'];
    cp.head.look = t < tm.kapiAc + 0.6 ? bak(CO, cp, kp.mandal) : bak(CO, cp, [900, 1380]);
    if (t > tm.h1s - 0.4) cp.head.look = bak(CO, cp, H.eklem(NI, np, 'head'));
    void cek;
    deg = { el: 'L', rot: -0.08 };
    cOp.L = [[X.coban - 80, 1250], 1, 'B'];
  }
  const yurur = (id === 'aksam' || id === 'kapi') && t < tm.cobanA.t1;
  if (yurur) {
    // sürünün sonunda soldan yürür (yandan, sağa dönük), değneği sağ elinde önde; kapıya varınca kanadı tutar
    cp = H.yuru(CO, t, { ...tm.cobanA, s: SC[CO] });
    cp.expr = IF.notr; cp.head = { ...(cp.head || {}), nod: 0, tilt: 0, look: [0.3, 0.1] };
    const sh = H.eklem(CO, cp, 'shR');
    cOp.R = [[sh[0] + 0.3 * cp.s, sh[1] + 0.62 * cp.s], 1, 'A'];
    deg = { el: 'R', rot: 0.12 + 0.05 * Math.sin(TAU * t / 1.1) };
  } else if (id === 'aksam' || id === 'kapi') {
    // kapıda: kanadı açık tutar, değneğiyle sürüyü içeri yönlendirir; sürü girince kanadı kapatıp mandallar
    cp = ayakta(CO, GATE.x0 - 50, { expr: IF.notr });
    cOp.R = [kp.mandal, 1, 'A'];
    const kapat = id === 'kapi' && t >= tm.atla + 0.3;
    cp.head.look = kapat ? bak(CO, cp, kp.mandal) : [-0.55, 0.1];
    const yon = kapat ? 0 : 0.5 + 0.5 * Math.sin(TAU * t / 1.6);   // değnek sürüye doğru sallanır (sürekli döngü)
    deg = { el: 'L', rot: -0.25 - 0.18 * yon }; cOp.L = [[GATE.x0 - 150 - 20 * yon, 1240], 1, 'B'];
  }
  if (id === 'say') {
    // duvarın önünde (önden, aynı kart) sırtları sayar: sağ elin parmağı bir sırttan ötekine; "179" etiketiyle durur,
    // "Haklısın"da kolunu indirip başını nineye (kadraj solu) çevirir. Sol elde değnek.
    const c = tm.c1;
    const dur = [[c - 0.85, [1110, 1300]], [c - 0.55, [1190, 1296]], [c - 0.27, [1270, 1300]], [c - 0.04, [1350, 1296]]];
    const hedef = H.dokunYolu(t, dur, { yuksel: 30, sure: 0.18 });
    const don = W(t, tm.hakli - 0.25, 0.35);
    cp = ayakta(CO, X.cobanSay);
    cp.expr = t < tm.dokuz + 0.1 ? IF.dusun : IF.sasir;
    deg = { el: 'L', rot: -0.08 }; cOp.L = [[X.cobanSay - 90, 1250], 1, 'B'];
    const sh = H.eklem(CO, cp, 'shR'), u = H.unit(sh, hedef), L = 0.72 * (0.42 + 0.4) * cp.s;
    cOp.R = [[sh[0] + u[0] * L, sh[1] + u[1] * L], W(t, tm.sayKes, 0.3) * (1 - don), 'B'];
    if (don < 0.5) { cp.head.look = bak(CO, cp, hedef); isaretEt = hedef; }
    else cp.head.look = [-0.7, -0.05];
  }
  if (id === 'soru' || id === 'cevap' || id === 'buldum') {
    cp = ayakta(CO, X.soru, { expr: IF.sasir });
    cp.head.look = bak(CO, cp, H.eklem(NI, np, 'head'));
    deg = { el: 'R', rot: 0.05 }; cOp.R = [[X.soru + 92, 1250], 1, 'B'];
    if (t >= tm.sayac) {
      const c = t - tm.sayac;
      // sayaç: nineye şaşkın bakar → karanlık tepeye döner (eksik koyun orada) → nineye döner, omuz silker → değneğine yaslanır
      cp.expr = c < 3.0 ? IF.sasir : c < 5.6 ? IF.dusun : c < 7.4 ? IF.merak : IF.saygi;
      cp.head.look = c < 3.0 ? bak(CO, cp, H.eklem(NI, np, 'head')) : c < 5.6 ? [-0.7, -0.35] : bak(CO, cp, H.eklem(NI, np, 'head'));
      if (c > 5.8 && c < 7.4) { cp.head.tilt = -9 * pIn(t, tm.sayac + 5.8, tm.sayac + 7.1, 0.35, 0.3); cp.expr = IF.dusun; }   // başını yana eğer (kolsuz; kol nineye uzanmaz)
      if (c >= 7.4) { const y = W(t, tm.sayac + 7.4, 0.5); cp.lean = 5 * y; cOp.R = [[X.soru + 92 - 14 * y, 1250 - 40 * y], 1, 'B']; }
    }
    if (id === 'buldum') cp.expr = IF.sasir;
  }

  // ——— çizim: çoban (arka), nine (ön) ———
  if (cp) {
    if (deg && cOp[deg.el] === null) delete cOp[deg.el];
    for (const k of ['L', 'R']) if (cOp[k] === null) delete cOp[k];
    const cc = oyna(K, t, tlD, CO, cp, cOp); kasket(K, cp);
    if (deg) {
      const el = deg.el === 'L' ? cc.handL : cc.handR;
      degnek(K, [el[0], el[1]], deg.rot, 360); deg.el === 'L' ? cc.tut('L') : cc.tut('R');
    }
    if (id === 'sabah') cc.tut('R');
    if (id === 'kapi' && t >= tm.cobanA.t1 + 0.05) cc.tut('R');
    if (isaretEt) cc.isaret('R', isaretEt);
  }
  // nine ağzı dar: ağız çizgisi yazma açıklığının içinde kalsın
  if (np.expr) np.expr = { ...np.expr, w: (np.expr.w || 0.55) * 0.8 };
  const nc = oyna(K, t, tlD, NI, np, nOp); yazma(K, np);
  // kirmen: eğirirken elden asılı döner; durunca dizde yatar
  if (egiriyor && ceneW < 0.01) { kirmen(K, [nc.handR[0] + 2, nc.handR[1] + 4], e.a, e.yum, { ip: 0 }); nc.tut('R'); }   // şaftın tepesi elde
  else {   // kucakta: uyluğun üstünde, kalçadan dize doğru yatar
    const pv = H.eklem(NI, np, 'pelvis'), kn = H.eklem(NI, np, 'kneeR'), dx = kn[0] - pv[0], dy = kn[1] - pv[1];
    kirmen(K, [pv[0] + dx * 0.05, pv[1] + dy * 0.05 - 0.1 * np.s], 0.4, e.yum, { ip: 0, yat: Math.atan2(-dx, dy) });
    if (ceneW < 0.5) nc.tut('R');
  }
  nc.tut('L');
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem(NI, np, 'head'), { son: tm.proof, k: np.s / 245 });
}

// ═══════════════════════════ Uzak plan: sürü tepeye çıkar (sabah) ═══════════════════════════
function dagSahne(K, t, S) {
  const { tm } = S, { ctx } = K, ox = 5000, isik = ISIK_S;
  ctx.save(); ctx.translate(ox, 0);
  M.gok(K, -200, -200, 1480, 1800, { isik, gunes: null, r: 60 });
  for (let i = 0; i < 3; i++) M.bulut(K, ((i * 430 + t * (10 + i * 4)) % 1500) - 200, 380 + i * 120, 1 - i * 0.2, '#FBF6EC');
  // uzak dağ, yakın tepe
  ctx.lineJoin = 'round'; ctx.lineWidth = 4; ctx.strokeStyle = INK;
  ctx.beginPath(); ctx.moveTo(-200, 1100); ctx.lineTo(120, 760); ctx.lineTo(360, 900); ctx.lineTo(640, 640); ctx.lineTo(980, 930); ctx.lineTo(1280, 820); ctx.lineTo(1280, 1700); ctx.lineTo(-200, 1700); ctx.closePath();
  ctx.fillStyle = '#A9B795'; ctx.fill(); ctx.stroke();
  K.poly([[580, 700], [640, 640], [700, 690], [668, 712], [640, 694], [612, 716]], '#F2EEE4', 3);
  ctx.beginPath(); ctx.moveTo(-200, 1480); ctx.quadraticCurveTo(300, 1060, 1280, 1000); ctx.lineTo(1280, 1900); ctx.lineTo(-200, 1900); ctx.closePath();
  ctx.fillStyle = '#8FA673'; ctx.fill(); ctx.stroke();
  // patika: sol alttan sağ üste
  const yol = u => [lerp(-120, 1180, u), lerp(1560, 1060, u) - 60 * Math.sin(Math.PI * u)];
  ctx.beginPath(); for (let i = 0; i <= 30; i++) { const p = yol(i / 30); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
  ctx.lineWidth = 34; ctx.strokeStyle = '#D8C79E'; ctx.lineCap = 'round'; ctx.stroke();
  // çiçekler (sabit)
  for (const [fx, fy] of [[120, 1700], [300, 1640], [820, 1420], [980, 1380], [60, 1820], [520, 1760]]) K.circ(fx, fy, 9, '#F2EEE4', 2.5);
  // sürü patikada (uzakta küçülür): sırayla yürür
  const n = 22, hiz = 0.075, u0 = (t - tm.dagKes) * hiz;
  for (let i = n - 1; i >= 0; i--) {
    const u = 0.22 + u0 + i * 0.034; if (u > 1.02) continue;
    const p = yol(u), k = lerp(1.0, 0.42, u), q = KT[i];
    koyun(K, p[0], p[1] + 8, 120 * k * q.k, 1, { ph: t * 7 + q.faz, yur: 1, yuz: q.yuz });
  }
  // çoban en arkada (uzak, küçük; yüzü seçilmez)
  const pc = yol(0.16 + u0), kc = lerp(1.0, 0.42, 0.16 + u0);
  const cp = H.yuru(CO, t, { t0: tm.dagKes - 1, x0: pc[0] - 400, x1: pc[0] + 2000, t1: tm.dagKes + 20, y: pc[1] + 8, s: SC[CO] * kc * 0.5 });
  cp.x = pc[0]; cp.expr = IF.notr; cp.head = { ...(cp.head || {}), nod: 0, tilt: 0, look: [0.3, 0] };
  const sh = H.eklem(CO, cp, 'shR'); H.reach(CO, cp, 'R', [sh[0] + 0.2 * cp.s, sh[1] + 0.6 * cp.s], 1, 'A');
  const r = H.drawChar(K.ctx, CO, cp, t); kasket(K, cp);
  degnek(K, r.handR, 0.1, 360 * cp.s / SC[CO]); H.grip(K, CO, r.handR, cp.s);
  ctx.restore();
}

// Insert: ağılın içi, sabah. Kuzular iki sıra, hepsi aynı boy ve renk (kalabalık ve eşit), yetişkinin ~0,55'i (150 → 82);
// nine güğümle yalağa su döker. Ağıl duvarı dışarıdaki gibi alçak: üstü ninenin bel–göğüs arasında, üstünde gök ve tepe.
// Kendi zemini (F = 1300): kuzular altyazının üstünde kalsın diye.
const KUZU_S = 82;
function agilInsert(K, t, S, B) {
  const { tm } = S, { ctx } = K, ox = X.ins, F = 1300, Z = F - 150, DU = 990;
  // gök + uzak tepeler (duvarın üstünden görünür) + bulutlar (sürekli döngü)
  K.rect(ox - 400, -200, 1900, DU + 10 + 200, ISIK_S.gok, 0, 0);
  for (let i = 0; i < 3; i++) M.bulut(K, ox - 300 + ((i * 520 + t * (9 + i * 4)) % 1700), 360 + i * 110, 0.9 - i * 0.15, '#FBF6EC');
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineWidth = 4; ctx.strokeStyle = INK;
  ctx.beginPath(); ctx.moveTo(ox - 400, DU);
  for (let x = ox - 400; x <= ox + 1500; x += 40) ctx.lineTo(x, 880 - 70 * Math.sin((x - ox + 200) / 360) - 30 * Math.sin((x - ox) / 170));
  ctx.lineTo(ox + 1500, DU + 20); ctx.lineTo(ox - 400, DU + 20); ctx.closePath(); ctx.fillStyle = H.mixHex('#AFC090', ISIK_S.gok, 0.3); ctx.fill(); ctx.stroke();
  ctx.restore();
  // arka duvar (alçak taş duvar, dışarıdakiyle aynı renk ve taş dizisi)
  K.rect(ox - 400, DU, 1900, Z - DU, '#C9B994', LW, 0);
  K.rect(ox - 406, DU - 16, 1912, 24, '#B3A27C', LW * 0.7, 6);
  for (let r = 0; r < 2; r++) for (let x = ox - 400 + (r % 2) * 55; x < ox + 1470; x += 110) K.rect(x + 6, DU + 16 + r * 62, 96, 50, '#D3C4A0', 2.5, 10);
  K.line(ox - 400, Z, ox + 1500, Z, LW);
  K.rect(ox - 400, Z, 1900, 900, '#C9A85E', 0, 0);
  for (let i = 0; i < 46; i++) { const q = KT[i % 64], x = ox - 380 + i * 40, y = Z + 30 + (i % 6) * 60; K.line(x, y, x + 26 * (q.by - 0.5) * 2, y - 14, 4, '#B08E48'); }
  const YAL = { x0: ox + 430, x1: ox + 910 };
  const su = clamp01((t - tm.dok - 0.35) / 1.0);
  const kuzu = (x, y, s, dir, j) => {
    const q = KT[j], ic = su > 0.15;
    const bas = ic ? 0.8 + 0.12 * Math.sin(TAU * t / 1.4 + q.faz) : 0.2 + 0.3 * Math.max(0, Math.sin(TAU * t / (2.6 + q.by) + q.faz));
    koyun(K, x, y, s, dir, { kuzu: true, yun: '#F4EFE4', yuz: '#EDE2CF', bas });
  };
  // iki sıra, yalağın arkasında, eşit aralık ve eşit boy (hiçbiri öne çıkmaz)
  for (let j = 0; j < 7; j++) kuzu(ox + 470 + j * 66, F - 118, KUZU_S, j % 2 ? -1 : 1, j);
  for (let j = 0; j < 7; j++) kuzu(ox + 500 + j * 66, F - 74, KUZU_S, j % 2 ? 1 : -1, j + 7);
  // yalak (ahşap, önde)
  K.poly([[YAL.x0, F - 70], [YAL.x1, F - 70], [YAL.x1 - 22, F + 12], [YAL.x0 + 22, F + 12]], '#8E6A44', LW);
  K.rect(YAL.x0 + 14, F - 64, YAL.x1 - YAL.x0 - 28, 6 + 12 * su, '#9CC6CC', 0, 4);
  K.line(YAL.x0 + 30, F - 20, YAL.x1 - 30, F - 20, 4, '#7A5638');
  // nine: solda ayakta, yandan sağa dönük; iki eliyle güğümü tutar, h4'te yalağa eğip döker
  const np = H.kisi(NI, { view: 'side', facing: 1, x: ox + 290, y: F, s: SC[NI], lean: 10, head: { tilt: 0, look: [0.3, 0.4] } });
  np.expr = IF.tebessum;
  const ek = W(t, tm.dok, 0.45) * (1 - W(t, tm.aksamKes - 0.6, 0.4));
  np.lean = 10 + 14 * ek;
  const sh = H.eklem(NI, np, 'shR');
  const G = [sh[0] + 0.62 * np.s + 24 * ek, sh[1] + 0.6 * np.s + 6 * ek], rot = 0.95 * ek;
  const nc = oyna(K, t, S.tlD, NI, np, { heads: B.heads, R: [[G[0] - 26, G[1] - 44], 1, 'A'], L: [[G[0] + 4, G[1] + 42], 1, 'A'] });
  yazma(K, np);
  gugum(K, G, rot);
  if (ek > 0.6) {
    const c = Math.cos(rot), s = Math.sin(rot), ag = [G[0] + c * 56 + s * 62, G[1] + s * 56 - c * 62];
    H.akis(K, ag, [YAL.x0 + 90, F - 62], 9, '#9CC6CC', 0, clamp01((ek - 0.6) / 0.3));
  }
  nc.tut('R'); nc.tut('L');
}
