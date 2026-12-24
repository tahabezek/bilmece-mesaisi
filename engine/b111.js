// Bölüm 111 · HAFTADA BİR GÜN (v4 "hikâye" dili, mantık bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_111_v5.md).
// Kitaptaki "Pinokyo"nun düzeneğinden uyarlama (metin, ad, çizim alınmadı).
// Logline: Necmi'nin torunu Elif haftanın altı günü yalan, bir günü doğru söyler. Üç gün art arda ofise uğrar ve her gün bir
// söz söyler. Elif haftanın hangi günü doğruyu söylüyor?
// Ekranda HİÇBİR yerde gün adı ya da günü ele veren nesne yok (takvim, gazete, saat üstünde tarih yok). Günler sert kesme +
// pencerede zaman atlaması (akşam → gece → sabah) + "ERTESİ GÜN" hapıyla ayrılır; Elif'in elindeki oyuncak her gün başka
// (balon, fırıldak, lolipop), hiçbiri günle ilgili değil. Sözler söylendikçe alttaki panoya "1. gün / 2. gün / 3. gün" diye yazılır.
// (6 Ara) Elif SESLENDİRİLMEZ (YAYIN_KURALLARI §4, 117 dersi): her gün yanındaki büyüğün (Necmi, Hikmet, Defne) kulağına
// fısıldar, sözünü o büyük "Elif diyor ki: …" diye aktarır; Elif'in ağzı hiç oynamaz, panoda söz yine Elif'in kendi cümlesidir.
// Elif tek seferlik yan karakterdir: cast.js'e dokunulmadan Defne'nin kartından bu dosyada türetilir (küçük kız, iki örgü).
// Cevap (arşiv, kesilir): cuma. Her kare t'nin saf fonksiyonudur; Math.random yok.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Elif (kadroya eklenmez) ═══════════════════════════
// Karakter kartı (dondurulmuş): 7 yaşında; baş = 1 U, boy ≈ 2,3 U (yetişkinler ≈ 2,9 U); iri gözler; koyu kestane saç, iki yanda
// kırmızı kurdeleli örgü; mercan-pembe elbise, beyaz külotlu çorap, kırmızı ayakkabı. Siluet: büyük baş + iki örgü + kısa boy.
const EL = 'b111_elif';
if (!H.CARDS[EL]) {
  const d = H.CARDS.defne;
  H.CARDS[EL] = {
    ...d, key: EL, name: 'Elif', role: "Necmi'nin torunu (yan karakter)", seed: 1111,
    head: { w: 0.94, h: 1.0, ear: 0.11 }, neck: 0.03,
    torso: { ...d.torso, len: 0.6, shoulder: 0.5, hip: 0.54, depth: 0.36, belly: 0.04, color: '#E3707A', shade: '#C85A64' },
    arm: { ...d.arm, upper: 0.29, lower: 0.27, w: 0.13, color: '#E3707A', shade: '#C85A64', hand: 0.11 },
    leg: { ...d.leg, upper: 0.29, lower: 0.27, w: 0.15, color: '#F4F1EA', shade: '#DCD6CA' },
    shoe: { ...d.shoe, color: '#B5482A', len: 0.24, h: 0.1 },
    skin: '#F2CBA6', skinShade: '#DAB08A', hair: '#5E3422',
    eyes: { gap: 0.36, w: 0.25, h: 0.31, y: 0.08 },
    features: ['skirt', 'hairMessy'],
  };
}
const E_BOY = 168;
// İki örgü (kartın tuhaflığı): başın iki yanında, kurdeleli. drawChar'dan sonra, başın yerel çerçevesinde çizilir
function orgu(K, p) {
  const c = H.eklem(EL, p, 'head'), { ctx } = K, s = p.s;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate((p.head.tilt || 0) * Math.PI / 180);
  for (const sx of [-1, 1]) {
    const bx = sx * 0.6 * s, by = 0.05 * s;
    ctx.save(); ctx.translate(bx, by); ctx.rotate(sx * 0.35);
    K.ell(sx * 0.12 * s, 0.28 * s, 0.13 * s, 0.26 * s, '#5E3422', LW * 0.8);
    K.line(sx * 0.06 * s, 0.14 * s, sx * 0.16 * s, 0.2 * s, 3, '#3E2216'); K.line(sx * 0.07 * s, 0.3 * s, sx * 0.17 * s, 0.36 * s, 3, '#3E2216');
    ctx.restore();
    // kurdele
    const r = [bx + sx * 0.02 * s, by + 0.02 * s];
    K.poly([[r[0], r[1]], [r[0] - 0.12 * s, r[1] - 0.08 * s], [r[0] - 0.12 * s, r[1] + 0.08 * s]], '#D23B3B', LW * 0.6);
    K.poly([[r[0], r[1]], [r[0] + 0.12 * s, r[1] - 0.08 * s], [r[0] + 0.12 * s, r[1] + 0.08 * s]], '#D23B3B', LW * 0.6);
    K.circ(r[0], r[1], 0.035 * s, '#B12E2E', LW * 0.5);
  }
  ctx.restore();
}

// ═══════════════════════════ Ölçüler (dünya) ═══════════════════════════
const ODA = 'b111_ofis';
const Y = 1500;
const SANDALYE = { x: 960, oturak: 1255 };            // Elif sandalyenin üstünde ayakta durur (boyu büyüklere yetişsin)
const PEN = { x: -140, y: 640, w: 360, h: 470 };
// Kişilerin yeri plana göre (günler ayrı: her gün Elif'in yanında başka biri durur)
const YER = {
  temel: { hikmet: 280, defne: 520, necmi: 745, elif: SANDALYE.x },
  g1: { hikmet: -400, defne: -200, necmi: 745, elif: SANDALYE.x },
  g2: { hikmet: 735, defne: -300, necmi: 1700, elif: SANDALYE.x },
  g3: { hikmet: -400, defne: 735, necmi: 1700, elif: SANDALYE.x },
  defne: { hikmet: 280, defne: 520, necmi: 1700, elif: 1900 },
  soru: { hikmet: 520, defne: 280, necmi: 1700, elif: 1900 },
};
const KEY = { hikmet: 'hikmet', defne: 'defne', necmi: 'necmi', elif: EL };
const ZEM = k => k === 'elif' ? SANDALYE.oturak : Y;
const BOY = k => k === 'elif' ? E_BOY : undefined;

const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  ciddi: { brow: 0.02, browTilt: 0.12, eye: 1.0, pupil: 1, curve: 0.04, open: 0, w: 0.9 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  sakin: { brow: 0.03, browTilt: -0.04, eye: 1.0, pupil: 1, curve: 0.16, open: 0, w: 0.9 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  gurur: { brow: 0.06, browTilt: 0.06, eye: 0.85, pupil: 1, curve: 0.36, open: 0, w: 1.0 },
  sevimli: { brow: 0.06, browTilt: -0.12, eye: 1.1, pupil: 0.9, curve: 0.34, open: 0, w: 0.9 },
  yaramaz: { brow: 0.02, browTilt: 0.14, eye: 0.9, pupil: 1, curve: 0.46, open: 0, w: 0.95 },
  sasir: { brow: 0.11, browTilt: -0.07, eye: 1.24, pupil: 0.8, curve: 0.0, open: 0, w: 0.7 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
};

// ═══════════════════════════ Söz panosu (ekran; 110 ile aynı düzen) ═══════════════════════════
const PANO = { x0: 62, x1: 1018, tx0: 98, tx1: 916, boy: 44, lh: 49, rp: 4, gap: 5, pad: 10, alt: 1418, hapPad: 12 };
function panoDuzen(ctx, rows) {
  const Wd = PANO.tx1 - PANO.tx0;
  ctx.font = `700 ${PANO.boy}px Rubik`; const sp = ctx.measureText(' ').width;
  const out = rows.map(r => {
    ctx.font = `900 ${PANO.boy - 4}px Rubik`; const hw = ctx.measureText(r.ad).width + 2 * PANO.hapPad;
    const tok = [{ s: r.ad, hap: true, w: hw }, ...r.metin.split(' ').map((s, i) => { ctx.font = `700 ${PANO.boy}px Rubik`; return { s, w: ctx.measureText(s).width, kir: (r.kir || []).includes(i) }; })];
    const lines = []; let cur = [], x = 0;
    for (const k of tok) {
      if (cur.length && (k.kir || x + sp + k.w > Wd)) { lines.push(cur); cur = []; x = 0; }
      const px = cur.length ? x + sp : 0; cur.push({ ...k, x: px }); x = px + k.w;
    }
    lines.push(cur);
    return { ...r, lines, h: lines.length * PANO.lh + 2 * PANO.rp + (r.sayac ? 18 : 0) };
  });
  const top = PANO.alt - (2 * PANO.pad + out.reduce((a, r) => a + r.h, 0) + PANO.gap * (out.length - 1));
  let y = top + PANO.pad; for (const r of out) { r.y = y; y += r.h + PANO.gap; }
  const kr = out.find(r => r.sayac), ln = kr.lines[kr.lines.length - 1], son = ln[ln.length - 1];
  const sayacYer = [PANO.tx0 + son.x + son.w, kr.y + PANO.rp + (kr.lines.length - 1) * PANO.lh + PANO.lh * 0.76 - 2];
  return { rows: out, top, sayacYer };
}
function panoCiz(K, t, P) {
  const { ctx } = K;
  K.rect(PANO.x0 + 8, P.top + 10, PANO.x1 - PANO.x0, PANO.alt - P.top, INK, 0, 22);
  K.rect(PANO.x0, P.top, PANO.x1 - PANO.x0, PANO.alt - P.top, '#FBF6EA', LW, 22);
  for (const r of P.rows) {
    const a = r.kural ? 1 : ease.enter(seg(t, r.t0 - 0.16, 0.14));
    const base = i => r.y + PANO.rp + i * PANO.lh + PANO.lh * 0.76;
    if (a < 1) for (let i = 0; i < r.lines.length; i++) K.line(PANO.tx0, base(i) + 8, PANO.tx1, base(i) + 8, 3, '#E3D8C4');
    if (a <= 0) continue;
    ctx.save(); ctx.globalAlpha = a;
    const akt = r.kural ? 0 : clamp01(Math.min(seg(t, r.t0 - 0.16, 0.14), 1 - seg(t, r.t1 + 0.3, 0.3)));
    const zemin = r.kural ? '#F6D8CC' : H.mixHex('#FBF6EA', '#F5DF9C', akt);
    if (r.kural || akt > 0.01) K.rect(PANO.x0 + 12, r.y, PANO.x1 - PANO.x0 - 24, r.h, zemin, 0, 14);
    r.lines.forEach((ln, i) => {
      for (const k of ln) {
        if (k.hap) { K.rect(PANO.tx0 + k.x, base(i) - 37, k.w, 46, r.dolgu, LW * 0.7, 12); K.text(r.ad, PANO.tx0 + k.x + k.w / 2, base(i) - 1, PANO.boy - 4, r.yazi, 900); }
        else K.text(k.s, PANO.tx0 + k.x, base(i), PANO.boy, INK, 700, 'left');
      }
    });
    ctx.restore();
  }
}
function sayac(K, t, t1, [x0, y], { dur = 10 } = {}) {
  const t0 = t1 - dur;
  if (t < t0 - 0.05 || t >= t1) return;
  const { ctx } = K, inU = H.spring(t - (t0 - 0.05), H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, t1 - 0.3, 0.3));
  const left = Math.max(0, t1 - t), n = Math.min(dur, Math.ceil(left - 1e-6)), since = 1 - (left % 1 || 1);
  const pulse = 1 + 0.16 * (1 - ease.enter(clamp01(since / 0.35)));
  ctx.font = '900 44px Rubik'; const bw = ctx.measureText('SEN DE DÜŞÜN!').width + 44;
  const hot = n <= 3, r = 38, px = 916 - bw / 2, x = Math.min(x0 + 52 + r, px - bw / 2 - r - 8);
  ctx.save(); ctx.translate(x, y); ctx.scale(inU * out, inU * out);
  K.circ(6, 8, r, INK, 0); K.circ(0, 0, r, PAL.paper, LW);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r - 9, -Math.PI / 2, -Math.PI / 2 + TAU * (left / dur)); ctx.closePath();
  ctx.fillStyle = hot ? PAL.coral : PAL.mustard; ctx.fill();
  K.circ(0, 0, r * 0.72, PAL.paper, LW * 0.8);
  ctx.save(); ctx.scale(pulse, pulse); K.text(String(Math.max(n, 0)), 0, 16, 44, hot ? PAL.red : INK, 900); ctx.restore();
  ctx.restore();
  ctx.save(); ctx.translate(px, y); ctx.scale(inU * out, inU * out);
  K.rect(-bw / 2 + 5, -29 + 7, bw, 58, INK, 0, 29); K.rect(-bw / 2, -29, bw, 58, PAL.mustard, LW, 29);
  K.text('SEN DE DÜŞÜN!', 0, 16, 44, INK, 900);
  ctx.restore();
}

// ═══════════════════════════ Nesneler (Elif'in günlük oyuncakları; hiçbiri günü ele vermez) ═══════════════════════════
function sandalye(K) {   // önden sandalye: Elif'in ayakları oturakta
  const { x, oturak } = SANDALYE;
  K.rect(x - 92, oturak - 250, 184, 170, '#4F7F94', LW, 12);           // sırt (Elif'in arkasında)
  K.rect(x - 104, oturak - 8, 208, 26, '#3E6A80', LW, 6);
  for (const sx of [-1, 1]) { K.line(x + sx * 86, oturak + 18, x + sx * 92, 1500, 12, INK); K.line(x + sx * 86, oturak + 18, x + sx * 92, 1500, 6, '#2F5568'); }
}
function balon(K, el, t) {   // ipi elde; balon başın yanında, hafif salınır (döngü)
  const a = 0.08 * Math.sin(TAU * t / 2.6), L = 230, b = [el[0] + 70 + Math.sin(a) * L * 0.3, el[1] - L];
  const { ctx } = K;
  ctx.beginPath(); ctx.moveTo(el[0], el[1]); ctx.quadraticCurveTo(el[0] + 50, el[1] - L * 0.5, b[0], b[1] + 62); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  K.ell(b[0], b[1], 52, 64, '#E7C46A', LW * 0.8);
  K.poly([[b[0] - 8, b[1] + 66], [b[0] + 8, b[1] + 66], [b[0], b[1] + 56]], '#C9A24A', LW * 0.5);
  K.ell(b[0] - 18, b[1] - 24, 9, 16, '#F6E3A8', 0, -0.4);
}
function firildak(K, el, t) {   // fırıldak: sapın ucunda dönen dört kanat (döngü)
  const u = [el[0] + 8, el[1] - 120];
  K.line(el[0], el[1] + 10, u[0], u[1], 9, INK); K.line(el[0], el[1] + 10, u[0], u[1], 5, '#9C6A3C');
  const a0 = TAU * t / 0.9, R = ['#2F7F7A', '#E7C46A', '#D9603F', '#9FC9C2'];
  for (let i = 0; i < 4; i++) { const a = a0 + i * TAU / 4; K.poly([u, [u[0] + Math.cos(a) * 56, u[1] + Math.sin(a) * 56], [u[0] + Math.cos(a + 0.7) * 40, u[1] + Math.sin(a + 0.7) * 40]], R[i], LW * 0.6); }
  K.circ(u[0], u[1], 7, PAL.paper, LW * 0.5);
}
function lolipop(K, el, t) {
  const u = [el[0] + 4, el[1] - 70];
  K.line(el[0], el[1] + 8, u[0], u[1], 7, INK); K.line(el[0], el[1] + 8, u[0], u[1], 4, '#F4F1EA');
  K.circ(u[0], u[1], 30, '#F2B8A2', LW * 0.7);
  const { ctx } = K; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU * 2.2 + t * 0.6, r = 26 * i / 40; i ? ctx.lineTo(u[0] + Math.cos(a) * r, u[1] + Math.sin(a) * r) : ctx.moveTo(u[0], u[1]); }
  ctx.lineWidth = 5; ctx.strokeStyle = '#D9603F'; ctx.stroke();
}

// ═══════════════════════════ Mekân: ofis köşesi (Necmi'nin masası, pencere) ═══════════════════════════
const ISIK = { ...M.ISIK.gunduz };
M.mekanEkle(ODA, {
  gen: [-700, 2200], dongu: ['pencerede martı', 'çaydan buhar', 'Elif\'in oyuncağı'],
  arka(K, t, { saat }) {
    const g = M.isikSaat(saat);
    M.oda(K, { x0: -800, x1: 2400, isik: ISIK, duvar: 'cizgili', zemin: 'ahsap' });
    M.pencere(K, PEN.x, PEN.y, PEN.w, PEN.h, { isik: g.isik, t, manzara: 'istanbul', marti: g.gunes !== null, gunes: g.gunes, ay: g.ay });
    // Necmi'nin masası (arkada sağda) ve dolap
    K.rect(1150, 1150, 420, 26, '#B07A48', LW, 6); K.rect(1170, 1176, 380, 324, '#8A5A33', LW, 0);
    K.rect(1190, 1210, 160, 90, '#9C6A3E', LW * 0.6, 6); K.line(1250, 1255, 1290, 1255, 7);
    K.rect(1420, 1090, 70, 60, '#F4F1EA', LW * 0.7, 6); H.buhar(K, 1455, 1080, t, { k: 0.6, n: 2, periyot: 2.2, renk: '#FFFFFF' });
    K.rect(1650, 760, 300, 740, '#7A5636', LW, 6);
    for (let i = 0; i < 3; i++) { K.line(1650, 960 + i * 170, 1950, 960 + i * 170, 6, INK); for (let j = 0; j < 6; j++) K.rect(1668 + j * 44, 880 + i * 170 + (j % 2) * 8, 34, 72 - (j % 2) * 8, ['#D9603F', '#3E6A80', '#E7C46A', '#7E8460'][(i + j) % 4], 3, 3); }
    K.rect(420, 760, 230, 160, '#E9DCC0', LW, 4);   // duvarda Elif'in pastel resmi (ev ve güneş; yazı yok)
    K.poly([[470, 880], [470, 840], [510, 810], [550, 840], [550, 880]], '#D9603F', 3); K.circ(605, 800, 22, '#E7C46A', 3);
  },
});

// ═══════════════════════════ Kamera ═══════════════════════════
const KART_ALT = 528;
function kisiP(k, yer, o = {}) { return H.kisi(KEY[k], { x: yer[k], y: ZEM(k), ...(BOY(k) ? { s: BOY(k) } : {}), ...POZ.dur, ...o }); }
function yuzKam(ks, yer, panoUst, zmax, dx = 0) {
  let top = 1e9, chin = -1e9, x0 = 1e9, x1 = -1e9;
  for (const k of ks) {
    const p = kisiP(k, yer), h = H.eklem(KEY[k], p, 'head');
    top = Math.min(top, h[1] - 0.66 * p.s); chin = Math.max(chin, h[1] + 0.56 * p.s); x0 = Math.min(x0, h[0]); x1 = Math.max(x1, h[0]);
  }
  const z = Math.max(0.94, Math.min(zmax, (panoUst - 24 - KART_ALT) / (chin - top)));
  return [+z.toFixed(3), (x0 + x1) / 2 + dx, Math.round(top + (960 - KART_ALT) / z)];
}

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05, cevap: T('d3>') + 0.15,
    n1: T('n1'), elif: T('n1:2'), yalan: T('n1:5'), yalniz: T('n1:7'), n1s: T('n1>'),
    d1: T('d1'), uc: T('d1:1'), her: T('d1:8'), d1s: T('d1>'),
    e1: T('e1'), e1s: T('e1>'), e2: T('e2'), e2s: T('e2>'), e3: T('e3'), e3s: T('e3>'),
    e1q: T('e1:3'), e2q: T('e2:3'), e3q: T('e3:3'),   // "Elif diyor ki:" bitti, sözün kendisi başlıyor
    h2: T('h2'), elif2: T('h2:4'), h2s: T('h2>'),
  };
  tm.defKes = tm.d1 - 0.12;
  // (6 Ara) Elif seslendirilmez (YAYIN_KURALLARI §4): her gün yanındaki büyüğün kulağına fısıldar (kesmeden ~1 sn), o büyük
  // "Elif diyor ki: …" diye aktarır. Fısıltı payı için kesme satırdan 1,2 sn önce.
  tm.g1Kes = tm.e1 - 1.2;                      // 1. gün: Elif balonla, yanında Necmi
  tm.a1 = tm.e1s + 0.3; tm.g2Kes = tm.e2 - 1.2;    // zaman atlaması (pencere), 2. gün: yanında Hikmet
  tm.a2 = tm.e2s + 0.3; tm.g3Kes = tm.e3 - 1.2;    // zaman atlaması, 3. gün: yanında Defne
  tm.soruKes = tm.h2 - 0.3; tm.sayac = cd0;
  const rows = [
    { id: 'n1', ad: 'Necmi Bey', dolgu: '#7E8460', yazi: '#FBF6EA', metin: 'Elif haftanın altı günü yalan söyler, yalnız bir günü doğruyu.', kural: true },
    { id: 'e1', ad: '1. gün', dolgu: '#F2B8A2', yazi: INK, metin: 'Ben perşembe ve cuma günleri yalan söylerim.' },
    { id: 'e2', ad: '2. gün', dolgu: '#F2B8A2', yazi: INK, metin: 'Bugün günlerden salı, çarşamba ya da pazar.' },
    { id: 'e3', ad: '3. gün', dolgu: '#F2B8A2', yazi: INK, metin: 'Ben pazartesi ve cumartesi günleri yalan söylerim.', kir: [3, 6], sayac: true },
  ].map(r => { const l = tl.lines.find(x => x.id === r.id); return { ...r, t0: r.kural ? l.t0 : H.at(tl, r.id + ':3'), t1: l.t1 }; });   // söz satırı, sözün kendisiyle açılır
  const P = panoDuzen(document.createElement('canvas').getContext('2d'), rows);
  const KAMp = {
    g1: yuzKam(['elif', 'necmi'], YER.g1, P.top, 1.4),
    g2: yuzKam(['elif', 'hikmet'], YER.g2, P.top, 1.4),
    g3: yuzKam(['elif', 'defne'], YER.g3, P.top, 1.4),
    sayac: yuzKam(['hikmet', 'defne', 'necmi', 'elif'], YER.temel, P.top, 1.3),
  };
  const ile = (k, f = 1.02) => [k[0] * f, k[1], k[2]];
  const PENK = [1.3, PEN.x + PEN.w / 2 + 40, PEN.y + PEN.h / 2 + 60];
  const film = H.sahneler([
    { id: 'temel', t0: 0, cam: [[0, 1.12, 640, 1060], [tm.defKes - 0.1, 1.16, 650, 1056]] },
    { id: 'defne', t0: tm.defKes, cam: [[0, 1.36, 400, 1070], [tm.g1Kes - 0.1, 1.4, 404, 1066]] },
    { id: 'g1', t0: tm.g1Kes, pano: true, cam: [[0, ...KAMp.g1], [tm.a1 - 0.1, ...ile(KAMp.g1)]] },
    { id: 'a1', t0: tm.a1, atla: true, cam: [[0, ...PENK]] },
    { id: 'g2', t0: tm.g2Kes, pano: true, cam: [[0, ...KAMp.g2], [tm.a2 - 0.1, ...ile(KAMp.g2)]] },
    { id: 'a2', t0: tm.a2, atla: true, cam: [[0, ...PENK]] },
    { id: 'g3', t0: tm.g3Kes, pano: true, cam: [[0, ...KAMp.g3], [tm.soruKes - 0.1, ...ile(KAMp.g3)]] },
    { id: 'soru', t0: tm.soruKes, cam: [[0, 1.36, 420, 1070], [tm.sayac - 0.1, 1.4, 424, 1066]] },
    { id: 'sayac', t0: tm.sayac, pano: true, cam: [[0, ...KAMp.sayac]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, 1.5, YER.temel.defne, 1090]] },
    { id: 'cevap', t0: tm.cevap, cam: [[0, 1.12, 640, 1060], [tm.end - 0.2, 1.15, 640, 1056]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef|sert kesme sayısı/.test(w)) console.error('sahne uyarısı: ' + w);
  // Elif'in sözleri (aktaran büyüğün ağzından) balonda değil panoda okunur; dudak her satırda kendi sahibinde (tl'deki who)
  const SOZ = ['e1', 'e2', 'e3'];
  const kis = { n1: tm.defKes, d1: tm.g1Kes };
  const tlS = { ...tl, lines: tl.lines.filter(l => !SOZ.includes(l.id)).map(l => kis[l.id] ? { ...l, t1: Math.min(l.t1, kis[l.id] + 2) } : l) };
  return { tm, film, tlS, tlA: { ...tl, lines: [] }, tlD: tl, P, KAMp };
}

// ═══════════════════════════ draw ═══════════════════════════
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.008,
  kamera(cam, t, B) {
    const { tm } = S;
    if (B.sc.id === 'sayac') {
      const k = S.KAMp.sayac, u = clamp01((t - tm.sayac) / (tm.buldum - tm.sayac));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(k[0]), Math.log(k[0] * 1.05), u)), cx: k[1], cy: lerp(k[2], k[2] - 12, u) });
    }
    // (4 Ara, hareket kapısı) pano planlarında yüz şeridi panonun üstünde dar kalır: bekleyiş boyunca doğrusal itme
    if (B.sc.pano && ITME[B.sc.id]) { const [z, dx, o] = ITME[B.sc.id]; itme(cam, clamp01(B.sc.lt / (B.sc.t1 - B.sc.t0)), z, dx, o); }
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, P = S.P, id = B.sc.id;
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (YA0 - 185 - 960) / B.cam.zoom]; }
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    if (id === 'a1') H.zamanHapi(K, t, tm.a1 + 0.2, tm.g2Kes - 0.02, 'ERTESİ GÜN', { y: 1300 });
    if (id === 'a2') H.zamanHapi(K, t, tm.a2 + 0.2, tm.g3Kes - 0.02, 'ERTESİ GÜN', { y: 1300 });
    if (B.sc.pano) { panoCiz(K, t, P); sayac(K, t, tm.cd, P.sayacYer, { dur: ep.cdSure || 10 }); }
    // (6 Ara, bağımsız göz) h2'nin en az 1,25 sn kuralı altyazıyı sayaç kesmesinden sonra panonun üstünde tutuyordu: sayaçta altyazı yok
    if (t < tm.end && !(t >= tm.sayac && t < tm.buldum - 0.05)) H.altyazi(K, S.tlS, t, B.cam, kb, { y: YA0, split: { n1: 7, d1: 7, h2: 4, d3: 5, d4: 4 } });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});
const YA0 = 1240;
// (4 Ara) Bekleyişte doğrusal itme: plan boyunca zoom ×(1 + z (u − o)); başların üst hizası (ekran y = ay) sabit kalır,
// yüzler panoya doğru büyür, kartın altına girmez. dx: plan boyunca dünya px yana kayma. o = 0: plan asıl kadrajla başlar;
// o = 0,5: asıl kadraj planın ortasında; o = 1: plan biraz genişten başlar, asıl kadrajda biter (kenardaki yüz kesilmez).
// Pano ve sayaç ekran uzayında, kıpırdamaz.
const ITME = { g1: [0.08, 40], g2: [0.08, 40], g3: [0.08, 40], sayac: [0.1, 0, 1] };
function itme(cam, u, z, dx = 0, o = 0, ax = 540, ay = 540) {
  const z0 = cam.zoom, z1 = z0 * (1 + z * (u - o)), wx = cam.cx + (ax - 540) / z0, wy = cam.cy + (ay - 960) / z0;
  cam.zoom = z1; cam.cx = wx - (ax - 540) / z1 + dx * (u - o); cam.cy = wy - (ay - 960) / z1;
}

// ═══════════════════════════ Dünya ═══════════════════════════
const bak = (k, p, q) => { const h = H.eklem(k, p, 'head'); return [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / 420))]; };

function saatAt(t, tm) {   // pencere ışığı: gündüz; atlamada akşam → gece → sabah (yalnız ışık, tarih yok)
  const at = (a, b) => 15 + 18 * ease.state(seg(t, a + 0.1, b - a - 0.2));
  if (t >= tm.a1 && t < tm.g2Kes) return at(tm.a1, tm.g2Kes);
  if (t >= tm.a2 && t < tm.g3Kes) return at(tm.a2, tm.g3Kes);
  return 11 + (t % 60) / 600;
}

function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tlD = S.tlD;
  M.mekanCiz(K, ODA, 'arka', t, { saat: saatAt(t, tm) });
  if (B.sc.atla) return;   // zaman atlaması: yalnız pencere (oda boş görünür)
  const yer = YER[id] || YER.temel;
  const sayacta = t >= tm.sayac && t < tm.buldum - 0.05;
  const gun = t < tm.a1 ? 1 : t < tm.a2 ? 2 : 3;
  const HEAD = k => H.eklem(KEY[k], kisiP(k, yer), 'head');
  const konusan = [['necmi', tm.n1, tm.n1s], ['defne', tm.d1, tm.d1s], ['necmi', tm.e1, tm.e1s], ['hikmet', tm.e2, tm.e2s], ['defne', tm.e3, tm.e3s], ['hikmet', tm.h2, tm.h2s]]
    .find(([, a, b]) => t >= a - 0.2 && t < b + 0.4);
  const dinle = (k, p) => { if (konusan && konusan[0] !== k && yer[konusan[0]] < 1600 && yer[konusan[0]] > -300) p.head.look = bak(KEY[k], p, HEAD(konusan[0])); };
  // (6 Ara) Fısıltı: kesmeden 0,12 sn sonra Elif yanındaki büyüğe eğilir, elini ağzının yanına siper eder (ağzı kapalı);
  // büyük başını ona eğip dinler, sonra öne dönüp "Elif diyor ki: …" diye aktarır. Elif aktarılırken yaramazca bakar, sonunda başını sallar.
  const GUN = { g1: ['necmi', tm.g1Kes, tm.e1, tm.e1s], g2: ['hikmet', tm.g2Kes, tm.e2, tm.e2s], g3: ['defne', tm.g3Kes, tm.e3, tm.e3s] }[id];
  const fis = GUN ? pIn(t, GUN[1] + 0.12, GUN[2] - 0.1, 0.3, 0.28) : 0;
  const aktaran = (k, p) => {
    if (!GUN || GUN[0] !== k) return;
    p.lean = (k === 'necmi' ? 2 : 6) * fis; p.head.tilt = (k === 'necmi' ? 7 : 11) * fis; p.head.look = [lerp(-0.12, 0.62, fis), lerp(0.04, 0.1, fis)];
    if (fis > 0.05) p.expr = IF.merak;
  };

  // ——— Hikmet ———
  const hp = kisiP('hikmet', yer, { expr: IF.merak, head: { tilt: 0, look: [0.3, 0.1] } });
  dinle('hikmet', hp); aktaran('hikmet', hp);
  const hO = { heads };
  if (id === 'soru') { hp.expr = IF.dusun; const u = pIn(t, tm.h2 + 0.1, tm.h2s + 0.4, 0.3); if (u > 0.01) hO.L = [H.elYeri('hikmet', hp, 'L', 'gogus'), u, 'A']; hp.head.look = [0.2, 0.05]; }
  if (sayacta) { hp.expr = IF.dusun; hp.head.look = [0.1 + 0.2 * Math.sin(TAU * (t - tm.sayac) / 5), 0.15]; const u = pIn(t, tm.sayac + 4, tm.sayac + 9, 0.35); if (u > 0.01) hO.R = [[hp.x + 0.42 * hp.s, H.eklem('hikmet', hp, 'head')[1] + 0.45 * hp.s], u, 'B']; }
  // ——— Defne ———
  const dp = kisiP('defne', yer, { expr: IF.merak, head: { tilt: 0, look: [0.3, 0.1] } });
  dinle('defne', dp); aktaran('defne', dp);
  const dO = { heads };
  let dSay = 0;
  if (id === 'defne') { dp.expr = IF.sakin; dSay = pIn(t, tm.uc - 0.3, tm.d1s + 0.2, 0.3); if (dSay > 0.01) dO.R = [H.elYeri('defne', dp, 'R', 'yukari'), dSay, 'B']; dp.head.look = [-0.15, 0.05]; }
  if (sayacta) { dp.expr = IF.dusun; dp.head.look = [-0.1 + 0.25 * Math.sin(TAU * (t - tm.sayac) / 4.2), 0.1]; const ch = pIn(t, tm.sayac + 1.0, tm.sayac + 7.5, 0.35); if (ch > 0.01) dO.R = [[dp.x + 0.43 * dp.s, H.eklem('defne', dp, 'head')[1] + 0.42 * dp.s], ch, 'B']; }
  if (id === 'buldum') { dp.expr = IF.gulus; dp.head.look = [0, -0.1]; dO.R = [H.elYeri('defne', dp, 'R', 'yukari'), W(t, tm.buldum - 0.05, 0.25), 'B']; }
  dp.y -= H.buldumHop(t, tm.buldum, 50);
  // ——— Necmi (torununa gururla bakar) ———
  const np = kisiP('necmi', yer, { expr: IF.gurur, head: { tilt: 0, look: [0.4, 0.1] } });
  dinle('necmi', np); aktaran('necmi', np);
  const nO = { heads };
  if (id === 'temel') { np.head.look = t < tm.yalan ? [-0.4, 0.05] : bak('necmi', np, HEAD('elif')); const u = pIn(t, tm.elif - 0.3, tm.n1s + 0.3, 0.3); if (u > 0.01) nO.R = [kar(H.elYeri('necmi', np, 'R', 'asagi'), [yer.elif - 70, H.eklem(EL, kisiP('elif', yer), 'shR')[1] + 10], u), 1, 'A']; }
  if (sayacta) { np.head.look = bak('necmi', np, HEAD('elif')); }
  // ——— Elif (sandalyenin üstünde) ———
  const ep_ = kisiP('elif', yer, { expr: IF.yaramaz, head: { tilt: -4, look: [-0.3, 0.1] } });
  dinle('elif', ep_);
  const eO = { heads };
  if (GUN) {   // fısıltı (ağız kapalı) ve aktarılırken tepki; Elif hiç konuşmaz
    ep_.lean = -7 * fis; ep_.head.tilt = -11 * fis;
    ep_.head.look = fis > 0.05 ? [-0.7, 0.12] : t < GUN[2] + 0.4 ? [-0.45, 0.1] : [-0.12, 0.04];
    ep_.expr = fis > 0.05 ? IF.sevimli : IF.yaramaz;
    H.onayla(ep_, t, GUN[3] - 0.35, 1, 0.42);
    if (fis > 0.01) { const hc = H.eklem(EL, ep_, 'head'); eO.L = [[hc[0] - 0.42 * ep_.s, hc[1] + 0.2 * ep_.s], fis, 'A']; }
  }
  if (id === 'temel') { ep_.expr = t < tm.yalan ? IF.sevimli : IF.yaramaz; ep_.head.look = t < tm.yalan ? [-0.4, 0.1] : [0, 0.0]; }
  if (sayacta) { ep_.expr = IF.sevimli; ep_.head.look = [-0.35 + 0.3 * Math.sin(TAU * (t - tm.sayac) / 3.6), 0.05]; }
  const elTut = H.elYeri(EL, ep_, 'R', 'gogus');
  const oyuncak = id === 'g1' ? 'balon' : id === 'g2' ? 'firildak' : (id === 'g3' || id === 'soru' || sayacta) ? 'lolipop' : null;
  if (oyuncak) eO.R = [[elTut[0] + 22, elTut[1] + (oyuncak === 'balon' ? 20 : -10)], 1, 'A'];
  if (oyuncak === 'lolipop' && sayacta) { const u = pIn(t, tm.sayac + 3, tm.sayac + 5.5, 0.35) + pIn(t, tm.sayac + 7, tm.sayac + 9, 0.35); if (u > 0.01) eO.R = [kar(eO.R[0], [ep_.x + 0.36 * ep_.s, H.eklem(EL, ep_, 'head')[1] + 0.72 * ep_.s], u), 1, 'A']; }
  if (id === 'temel') { const u = pIn(t, tm.yalan - 0.2, tm.n1s + 0.3, 0.3); if (u > 0.01) eO.L = [[ep_.x - 0.1 * ep_.s, H.eklem(EL, ep_, 'head')[1] + 0.55 * ep_.s], u, 'A']; }   // "şşş": parmak çeneye

  // ——— Çizim ———
  const hc = oyna(K, t, tlD, 'hikmet', hp, hO);
  if (hO.R && hO.R[1] > 0.6) hc.parmak('R', 1, { toplam: 1, yon: -Math.PI / 2 - 0.25, boy: 0.9 });
  const dc = oyna(K, t, tlD, 'defne', dp, dO);
  if (dSay > 0.6) dc.parmak('R', clamp01((t - tm.uc + 0.05) / 0.5) * 3, { toplam: 3 });
  if (sayacta && dO.R && dO.R[1] > 0.6) dc.parmak('R', 1, { toplam: 1, yon: -Math.PI / 2 - 0.25, boy: 0.95 });
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem('defne', dp, 'head'), { son: tm.proof, k: dp.s / 245 });
  sandalye(K);
  const ec = oyna(K, t, tlD, EL, ep_, eO);
  orgu(K, ep_);
  if (GUN && fis > 0.5) ec.tut('L');   // siper eden el örgünün üstünde görünsün
  if (oyuncak === 'balon') { balon(K, ec.handR, t); ec.tut('R'); }
  if (oyuncak === 'firildak') { firildak(K, ec.handR, t); ec.tut('R'); }
  if (oyuncak === 'lolipop') { lolipop(K, ec.handR, t); ec.tut('R'); }
  if (id === 'temel' && eO.L && eO.L[1] > 0.6) ec.isaret('L', [ep_.x - 0.05 * ep_.s, H.eklem(EL, ep_, 'head')[1] + 0.3 * ep_.s]);
  const nc = oyna(K, t, tlD, 'necmi', np, nO);
  void nc; void gun;
}
