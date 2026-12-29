// Bölüm 213 · YALAN SÖYLEYEN LABORATUVAR · v6 (29 Ara 2026, yeni tarz; storyboard: hikayeler/bolum_213_v6.md).
// Eski sürüm: arsiv/213_eski_2026-12-29/. Kurgu ve kurallar aynı; yenilenen açılış (Necmi Bey cihaza vurur), tek soru (Hikmet Bey) ve görünüm.
// Mekân: laboratuvar. Soldan sağa Necmi Bey (teknisyen, tornavida), Defne Hanım (görevli, önlük), Hikmet Bey (şef, pano); önde tezgâh,
// tezgâhta solda cihaz, sağda 16 şişelik raf. Üç plan dünyası: oda (dünya), tezgâh planı ve liste planı (ekran ölçüsünde).
// GÖSTERME (eski sahneden, doğrulanmış; bağlayıcı):
//  · Doldurulmuş test listesi, gruplanmış şişe, 0/1 dizisi, ok, vurgu YOK. Liste hep boştur; kalem kâğıda değmez; panonun elde görünen yüzü arkasıdır.
//  · Maddeli şişe hiçbir karede belli olmaz: 16 şişe aynı çizilir (aynı su, aynı seviye, aynı etiket), her karede 1–8 ve 9–16 sırasıyla rafta.
//    Örnek karışımlar: 2, 7, 11, 13 → POZİTİF; 5, 7, 16 → NEGATİF; a2b'de 7 ve 16'dan yeniden damla alınır (sonuç yine NEGATİF).
//    Cihazın yanılması bir kez oynanır (c1 "yanlış": ekran bir an ters döner). Açılışta ekran vuruşla değişir: "bana yalan söyledi".
//  · 17. şişe yok (ikinci soru videodan çıktı). Sayaç rakamsız; duvar saati rakamsız.
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import { IF, mixE, pIn, W, kar, TAU } from './parca.js';
import { captionAt, wrap } from './sahne.js';
const { ease, seg, clamp01, lerp, INK, LW, oyna, POZ, spring, iz } = H;
const HK = 'hikmet', DF = 'defne', NC = 'necmi';
for (const k of [HK, DF, NC]) H.CARDS[k].yeni = true;   // yeni karakter çizimi (kadro2.js)

// Üç ana renk: açık nane fayans duvar · koyu arduvaz tezgâh gövdesi · hardal (cihaz, kulplar). Krem: tezgâh üstü, kâğıt, yazı.
const C = { duvar: '#CFE5D8', duvarK: '#B4D2C2', bant: '#9DC3B0', tez: '#F4ECDB', tezK: '#D8CDB6', govde: '#37474F', govdeA: '#4A5D66', hardal: '#E8B13A', hardalK: '#B4821E',
  koyu: '#16242A', krem: '#FFF4DC', cam: '#F5F9F5', su: '#9FD3CF', suK: '#7FC2BD', raf: '#5D747C', poz: '#E4572E', neg: '#2E9E6B', ekran: '#1C2F36', ekranN: '#34525B', metal: '#C9D2CE', metalK: '#8B9A98', pano: '#B9824A', panoK: '#8F5F30', sicak: '#FF7A52' };
const RENK = { defne: '#FFC4AA', necmi: '#E6EDB4', hikmet: '#FFD67A' };
const SUPHE = { brow: 0.02, browTilt: 0.3, eye: 0.7, pupil: 1, curve: -0.08, open: 0, w: 0.8 };

// ═══════════════════════════ Ölçüler ═══════════════════════════
const X = { [NC]: 265, [DF]: 520, [HK]: 790 };
const YB = 1262, YF = 1420, TABAN = 1318;                 // tezgâh üstü arka/ön kenar; nesnelerin oturduğu çizgi
const GKC = 0.52, CX0 = 160, GKR = 0.28, RX0 = 676;        // geniş planda cihazın ve rafın ölçeği ve sol kenarı
// Tezgâh planı (ekran ölçüsünde): üstte iki sıra şişe (1–8, 9–16), altta cihaz
const SH = 128, RAF_A = 790, RAF_B = 960;
const sisePos = n => [136 + 104 * ((n - 1) % 8), n > 8 ? RAF_B : RAF_A];
const MIX1 = [2, 7, 11, 13], MIX2 = [5, 7, 16], MIX3 = [7, 16];
const HUNI = [300, 984], BEK = [708, 704], GIZ = [640, 430];
const CZ = { x: 190, y: 1068, w: 700, h: 190 };
const cihazG = ([x, y]) => [CX0 + (x - 190) * GKC, TABAN + (y - 1274) * GKC];
const rafG = ([x, y]) => [RX0 + (x - 60) * GKR, TABAN + (y - 978) * GKR];
const VUR = cihazG([600, 1068]);                           // Necmi Bey'in vurduğu yer: cihazın üst yüzü
const kam = (c, z, x, y) => { c.translate(540, 960); c.scale(z, z); c.translate(-x, -y); };
let lwK = 1;   // küçültülmüş çizimde kontur kalınlığını korur

// ═══════════════════════════ Nesneler ═══════════════════════════
const siseYol = c => { c.beginPath(); c.moveTo(-17, -128); c.lineTo(17, -128); c.lineTo(17, -104); c.quadraticCurveTo(42, -98, 42, -78); c.lineTo(42, -8); c.quadraticCurveTo(42, 0, 34, 0); c.lineTo(-34, 0); c.quadraticCurveTo(-42, 0, -42, -8); c.lineTo(-42, -78); c.quadraticCurveTo(-42, -98, -17, -104); c.closePath(); };
function sise(K, cx, base, n, u = 0) {   // u: çekilen şişe rafından kalkar ve büyür (numarası okunur)   // 16 şişe birbirinin aynıdır; yalnız etiket numarası değişir
  const { ctx } = K;
  ctx.save(); ctx.translate(cx, base - KALK * u); ctx.scale(1 + BUY * u, 1 + BUY * u);
  siseYol(ctx); ctx.fillStyle = C.cam; ctx.fill();
  ctx.save(); siseYol(ctx); ctx.clip(); ctx.fillStyle = C.su; ctx.fillRect(-50, -88, 100, 92); ctx.restore();
  siseYol(ctx); ctx.lineWidth = LW * 0.8 * lwK; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  K.rect(-21, -134, 42, 12, C.metal, LW * 0.6 * lwK, 4);
  K.rect(-34, -74, 68, 58, C.krem, LW * 0.5 * lwK, 8);
  K.text(String(n), 0, -29, n > 9 ? 44 : 48, INK, 900);
  ctx.restore();
}
const KALK = 40, BUY = 0.3;
function raf(K, kalk = {}) {
  const l = LW * 0.8 * lwK;
  K.rect(60, RAF_A - SH - 40, 20, RAF_B + 18 - (RAF_A - SH - 40), C.raf, l, 4);
  K.rect(920, RAF_A - SH - 40, 20, RAF_B + 18 - (RAF_A - SH - 40), C.raf, l, 4);
  K.rect(60, RAF_A, 880, 20, C.raf, l, 4);
  K.rect(60, RAF_B, 880, 18, C.raf, l, 4);
  for (let n = 1; n <= 16; n++) if (!(kalk[n] > 0.001)) { const [x, b] = sisePos(n); sise(K, x, b, n); }
  for (let n = 1; n <= 16; n++) if (kalk[n] > 0.001) { const [x, b] = sisePos(n); sise(K, x, b, n, kalk[n]); }   // kalkan şişe öndedir; sayı hep 16
}
// Cihaz: solda huni (numune buraya damlatılır), ortada ekran. st = { mod: 'bos' | 'analiz' | 'poz' | 'neg', seviye, sars, nab }
function cihaz(K, t, st) {
  const { ctx } = K, { x, y, w, h } = CZ, l = LW * lwK;
  K.rect(x, y, w, h, C.hardal, l, 22);
  K.rect(x, y + h - 34, w, 34, C.hardalK, l, 12);
  K.rect(x + 40, y + h - 4, 70, 16, INK, 0, 4); K.rect(x + w - 110, y + h - 4, 70, 16, INK, 0, 4);
  const hy = c => { c.beginPath(); c.moveTo(248, 992); c.lineTo(352, 992); c.lineTo(318, y + 4); c.lineTo(282, y + 4); c.closePath(); };
  hy(ctx); ctx.fillStyle = C.cam; ctx.fill();
  if (st.seviye > 0.01) { ctx.save(); hy(ctx); ctx.clip(); ctx.fillStyle = C.suK; const hh = 70 * clamp01(st.seviye); ctx.fillRect(240, y + 4 - hh, 120, hh + 4); ctx.restore(); }
  hy(ctx); ctx.lineWidth = l * 0.8; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  K.rect(268, y - 4, 64, 16, C.metalK, l * 0.7, 5);
  K.circ(300, y + 78, 17, (t % 1.2) < 0.6 ? C.krem : C.hardalK, l * 0.7);   // çalışma lambası (döngü): düz renk, yanıp söner
  for (let i = 0; i < 3; i++) K.rect(262 + i * 27, y + 116, 20, 10, C.hardalK, l * 0.5, 4);
  const dx = (st.sars || 0) * 9, ex = 410 + dx, ey = y + 30, ew = 440, eh = 114;
  const renk = st.mod === 'poz' ? C.poz : st.mod === 'neg' ? C.neg : C.ekran;
  K.rect(ex - 10, ey - 10, ew + 20, eh + 20, C.metal, l * 0.8, 18);
  K.rect(ex, ey, ew, eh, renk, l * 0.8, 12);
  if (st.mod === 'poz' || st.mod === 'neg') {
    const s = 1 + 0.07 * (st.nab || 0);
    ctx.save(); ctx.translate(ex + ew / 2, ey + eh / 2); ctx.scale(s, s);
    K.text(st.mod === 'poz' ? 'POZİTİF' : 'NEGATİF', 0, 22, 62, C.krem, 900);
    ctx.restore();
  } else for (let i = 0; i < 3; i++) {   // analiz: üç nokta sırayla büyür; boşta: sönük
    const on = st.mod === 'analiz' ? 0.5 + 0.5 * Math.sin(TAU * (t / 0.72 - i / 3)) : 0;
    K.circ(ex + ew / 2 + (i - 1) * 62, ey + eh / 2, 13 + 6 * Math.max(0, on), st.mod === 'analiz' ? H.mixHex('#4E7480', C.krem, clamp01(on)) : C.ekranN, 0);
  }
}
function pipet(K, [x, y], dolu = 0, rot = 0, k = 1) {   // uç noktası tip; cam boru aşağı sarkar, lastik başlık elde
  const { ctx } = K;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  K.poly([[-3, 0], [3, 0], [8, -26], [8, -128], [-8, -128], [-8, -26]], C.cam, LW * 0.6 / k);
  if (dolu > 0.5) K.poly([[-2, -5], [2, -5], [5, -26], [5, -78], [-5, -78], [-5, -26]], C.suK, 0);
  K.ell(0, -148, 18, 27, C.poz, LW * 0.7 / k);
  ctx.restore();
}
function tornavida(K, el, aci, k = 1) {   // el noktasından aci yönünde
  const { ctx } = K, d = [Math.cos(aci) * k, Math.sin(aci) * k], q = n => [el[0] + d[0] * n, el[1] + d[1] * n];
  ctx.save(); ctx.lineCap = 'round';
  H.strokeLine(ctx, q(30), q(118), 15 * k, INK); H.strokeLine(ctx, q(30), q(116), 7 * k, C.metal);
  H.strokeLine(ctx, q(-34), q(34), 32 * k, INK); H.strokeLine(ctx, q(-34), q(34), 21 * k, C.poz);
  ctx.restore();
}
function kalem(K, el, aci, L = 76, k = 1) {
  const { ctx } = K, d = [Math.cos(aci) * k, Math.sin(aci) * k], q = n => [el[0] + d[0] * n, el[1] + d[1] * n];
  ctx.save(); ctx.lineCap = 'round';
  H.strokeLine(ctx, q(-48), q(L), 21 * k, INK); H.strokeLine(ctx, q(-48), q(L - 4), 11 * k, C.neg);
  H.strokeLine(ctx, q(L - 2), q(L + 12), 8 * k, INK);
  ctx.restore();
}
function panoArka(K, [x, y], rot = 0) {   // pano arkadan: liste yüzü karakterde; yazı görünmez
  const { ctx } = K;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  K.rect(-58, -78, 116, 156, C.pano, LW, 10);
  K.rect(-26, -90, 52, 24, C.metal, LW * 0.7, 6);
  ctx.restore();
}
// Tezgâh ve liste planında tepeden / yandan giren kol: omuz kadraj dışında. p = elin merkezi
const MANSET = { [DF]: '#F3E9D6', [HK]: '#F1EDE2', [NC]: '#666B4C' };
function kol(K, who, p, omuz) {
  const c = H.CARDS[who], { ctx } = K, d = H.unit(omuz, p), bilek = [p[0] - d[0] * 50, p[1] - d[1] * 50];
  ctx.save(); ctx.lineCap = 'round';
  H.strokeLine(ctx, omuz, bilek, 96, INK); H.strokeLine(ctx, omuz, bilek, 84, c.arm.color);
  ctx.lineCap = 'butt';
  const m0 = [bilek[0] - d[0] * 30, bilek[1] - d[1] * 30], m1 = [bilek[0] + d[0] * 6, bilek[1] + d[1] * 6];
  H.strokeLine(ctx, m0, m1, 98, INK); H.strokeLine(ctx, [m0[0] + d[0] * 5, m0[1] + d[1] * 5], [m1[0] - d[0] * 5, m1[1] - d[1] * 5], 86, MANSET[who]);
  ctx.restore();
  return d;
}
function yumruk(K, who, p, d) {
  const c = H.CARDS[who], { ctx } = K;
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(Math.atan2(d[1], d[0]));
  K.ell(0, 0, 40, 36, c.skin, LW * 0.8);
  ctx.restore();
}
function parmakEl(K, who, p, omuz) {   // işaret parmağı p'ye değer
  const c = H.CARDS[who], { ctx } = K, d0 = H.unit(omuz, p), el = [p[0] - d0[0] * 84, p[1] - d0[1] * 84];
  const d = kol(K, who, el, omuz);
  ctx.save(); ctx.lineCap = 'round';
  const u = [el[0] + d[0] * 22, el[1] + d[1] * 22];
  H.strokeLine(ctx, u, p, 30, INK); H.strokeLine(ctx, u, [p[0] - d[0] * 3, p[1] - d[1] * 3], 21, c.skin);
  ctx.restore();
  yumruk(K, who, el, d);
}

// ═══════════════════════════ Tezgâhın durumu (tek kaynak) ═══════════════════════════
function yolAt(t, pts) {
  let p = pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    const d = pts[i][2] ?? Math.min(0.3, pts[i][0] - pts[i - 1][0]);
    if (d <= 0) { if (t >= pts[i][0]) p = pts[i][1]; continue; }
    p = kar(p, pts[i][1], ease.state(seg(t, pts[i][0] - d, d)));
  }
  return p;
}
const dip = n => { const [x, b] = sisePos(n); return [x, b - KALK - (SH - 16) * (1 + BUY)]; };   // kalkmış şişenin ağzı
function tezgahAt(t, tm) {
  let seviye = 0;
  for (const r of tm.R1) seviye += 0.25 * W(t, r + 0.1, 0.1);
  seviye *= 1 - W(t, tm.an1 + 0.1, 1.2);
  let s2 = 0;
  for (const r of tm.R2) s2 += 0.3 * W(t, r + 0.1, 0.1);
  seviye += s2 * (1 - W(t, tm.an2, 0.5));
  let s3 = 0;
  for (const r of tm.R3) s3 += 0.3 * W(t, r + 0.1, 0.1);
  seviye += s3 * (1 - W(t, tm.an3, 0.5));
  let mod = t < tm.vur1 + 0.04 ? 'poz' : 'neg';             // açılış: Necmi Bey vurunca ekran değişir
  if (t >= tm.gen) mod = 'bos';
  if (t >= tm.an1) mod = 'analiz';
  if (t >= tm.poz) mod = 'poz';
  if (t >= tm.bos2) mod = 'bos';                           // yeni test başlamadan gösterge beklemeye döner
  if (t >= tm.an2) mod = 'analiz';
  if (t >= tm.neg) mod = 'neg';
  if (t >= tm.bos3) mod = 'bos';
  if (t >= tm.an3) mod = 'analiz';
  if (t >= tm.neg3) mod = 'neg';
  if (t >= tm.titre && t < tm.titre + 0.46) mod = 'poz';   // cihaz bir an ters söyler (bir kez)
  if (t >= tm.sifir) mod = 'bos';
  const nab = Math.max(H.nabiz(t, tm.vur1 + 0.04), H.nabiz(t, tm.poz), H.nabiz(t, tm.neg), H.nabiz(t, tm.neg3), H.nabiz(t, tm.titre), H.nabiz(t, tm.titre + 0.46));
  let sars = H.sars(t, tm.titre, 0.5, 9) + H.sars(t, tm.tak1, 0.3, 12) * 0.5 + H.sars(t, tm.vur1, 0.5, 10) + H.sars(t, tm.vur2, 0.4, 10) * 0.8;
  for (const s of tm.dok) sars += H.sars(t, s, 0.3, 12) * 0.4;
  const q = [[tm.ins1 - 0.3, GIZ], [tm.ins1 + 0.36, BEK, 0.4]];
  const ekle = (R, N) => R.forEach((r, i) => q.push([r - 0.39, dip(N[i]), 0.26], [r - 0.29, dip(N[i]), 0], [r - 0.02, HUNI, 0.27], [r + 0.1, HUNI, 0]));
  ekle(tm.R1, MIX1); q.push([tm.R1[3] + 0.52, BEK, 0.38]);
  ekle(tm.R2, MIX2); q.push([tm.R2[2] + 0.52, BEK, 0.38]);
  ekle(tm.R3, MIX3); q.push([tm.R3[1] + 0.52, BEK, 0.38]);
  const uc = yolAt(t, q);
  let dolu = 0; const damlalar = [], kalk = {};
  [[tm.R1, MIX1], [tm.R2, MIX2], [tm.R3, MIX3]].forEach(([R, N]) => R.forEach((r, i) => { kalk[N[i]] = Math.max(kalk[N[i]] || 0, pIn(t, r - 0.69, r - 0.12, 0.3, 0.22)); }));
  for (const r of [...tm.R1, ...tm.R2, ...tm.R3]) {
    dolu = Math.max(dolu, W(t, r - 0.37, 0.08) * (1 - W(t, r - 0.02, 0.08)));
    const u = seg(t, r, 0.14); if (u > 0 && u < 1) damlalar.push([HUNI[0], lerp(HUNI[1] + 8, CZ.y - 14, u * u)]);
  }
  return { cihaz: { mod, seviye, sars, nab }, uc, dolu, damlalar, kalk, pipetVar: t >= tm.ins1 - 0.3 };
}

// ═══════════════════════════ Tezgâh planı ═══════════════════════════
function fayans(K, x0, x1, y0, y1, ox = 0) {
  K.rect(x0, y0, x1 - x0, y1 - y0, C.duvar, 0, 0);
  for (let x = Math.floor(x0 / 124) * 124 + ox; x < x1; x += 124) K.line(x, y0, x, y1, 4, C.duvarK);
  for (let y = Math.floor(y0 / 124) * 124 + 110; y < y1; y += 124) K.line(x0, y, x1, y, 4, C.duvarK);
}
function tezgahZemin(K) {
  fayans(K, -600, 1700, -800, 978);
  K.rect(-600, 978, 2300, 2000, C.tez, 0, 0);
  K.line(-600, 978, 1700, 978, LW, INK);
  K.rect(-600, 1600, 2300, 40, C.tezK, LW, 0); K.rect(-600, 1640, 2300, 900, C.govde, LW, 0);
  for (const x of [60, 560]) { K.rect(x, 1700, 440, 300, C.govdeA, LW * 0.7, 8); K.rect(x + 170, 1734, 100, 20, C.hardal, LW * 0.5, 6); }
}
function insert(K, t, S, id) {
  const { ctx } = K, { tm } = S, m = tezgahAt(t, tm);
  tezgahZemin(K);
  raf(K, m.kalk);
  cihaz(K, t, m.cihaz);
  for (const d of m.damlalar) H.damla(K, d[0], d[1], 8, C.suK);
  if (m.pipetVar) {   // Defne Hanım'ın eli: lastik başlıktan tutar
    const el = [m.uc[0], m.uc[1] - 146], d = kol(K, DF, el, [560, -280]);
    yumruk(K, DF, el, d);
    pipet(K, m.uc, m.dolu);
    ctx.save(); ctx.lineCap = 'round'; H.strokeLine(ctx, [el[0] - 30, el[1] + 4], [el[0] + 6, el[1] + 14], 27, INK); H.strokeLine(ctx, [el[0] - 30, el[1] + 4], [el[0] + 5, el[1] + 14], 18, H.CARDS[DF].skin); ctx.restore();   // başparmak
  }
}

// ═══════════════════════════ Liste planı: yedi boş satır ═══════════════════════════
const SATIR = i => 752 + i * 70;
function liste(K, t, S) {
  const { tm } = S;
  K.rect(-600, -600, 2300, 3200, C.tez, 0, 0);
  for (let y = -500; y < 2500; y += 250) K.line(-600, y, 1700, y, 4, C.tezK);
  K.rect(-600, 1540, 2300, 40, C.tezK, LW, 0); K.rect(-600, 1580, 2300, 900, C.govde, LW, 0);
  K.rect(170, 540, 740, 716, C.pano, LW, 22);
  K.rect(196, 596, 688, 638, C.krem, LW * 0.7, 8);
  K.rect(430, 518, 220, 66, C.metal, LW, 12); K.rect(480, 534, 120, 22, C.metalK, LW * 0.5, 8);
  K.text('TEST PLANI', 540, 676, 52, INK, 900);
  for (let i = 0; i < 7; i++) { const y = SATIR(i); K.text(`${i + 1}. TEST`, 312, y, 46, INK, 800); K.line(440, y + 8, 846, y + 8, 5, '#C9BFA8'); }
  if (t < tm.kalemGir + 0.5) {   // Hikmet Bey'in parmağı: yedi satıra sırayla dokunur (sağdan girer)
    const q = [[tm.liste - 0.1, [1010, 560]], [tm.tik[0], [872, SATIR(0) - 8], 0.3]];
    for (let i = 1; i < 7; i++) q.push([tm.tik[i], [872, SATIR(i) - 8], 0.17]);
    q.push([tm.tik[6] + 0.25, [872, SATIR(6) - 8], 0], [tm.tik[6] + 0.7, [1130, 1010], 0.4]);
    const p = yolAt(t, q);
    let kalk = 0; for (const tt of tm.tik) kalk = Math.max(kalk, Math.sin(Math.PI * seg(t, tt - 0.17, 0.17)));
    parmakEl(K, HK, [p[0] + 16 * kalk, p[1] - 6 * kalk], [1500, 420]);
  }
  if (t >= tm.kalemGir - 0.05) {   // Defne Hanım'ın eli: kalemle ilk satırın başına gelir, yazmaz (liste hep boş)
    const g = W(t, tm.kalemGir, 0.42), tk = 0.5 + 0.5 * Math.sin(TAU * Math.max(0, t - tm.kalemGir - 0.5) / 0.9);
    const el = kar([-130, 770], [112 + 8 * tk * g, 772], g), d = kol(K, DF, el, [-520, 800]);
    kalem(K, el, -0.12, 84);
    yumruk(K, DF, el, d);
  }
}

// ═══════════════════════════ Mekân: laboratuvar ═══════════════════════════
function duvarSaati(K, x, y, r, t) {   // rakamsız; saniye kolu tik tik ilerler (döngü)
  K.circ(x, y, r + 10, C.govde, LW * 0.8); K.circ(x, y, r, C.krem, LW * 0.6);
  for (let i = 0; i < 12; i++) { const q = TAU * i / 12; K.line(x + Math.sin(q) * r * 0.74, y - Math.cos(q) * r * 0.74, x + Math.sin(q) * r * 0.9, y - Math.cos(q) * r * 0.9, 4, INK); }
  const tik = Math.floor(t) + ease.enter(seg(t % 1, 0, 0.25)), a = TAU * tik / 60;
  K.line(x, y, x + r * 0.42, y - r * 0.2, 7, INK); K.line(x, y, x - r * 0.1, y - r * 0.66, 5, INK);
  K.line(x, y, x + Math.sin(a) * r * 0.8, y - Math.cos(a) * r * 0.8, 4, C.poz); K.circ(x, y, 5, INK, 0);
}
function oda(K, t, saat = true) {
  fayans(K, -900, 2000, -900, 1500, 30);
  K.rect(-900, 1128, 2900, 26, C.bant, LW * 0.7, 0);
  if (saat) duvarSaati(K, 212, 850, 24, t);   // yakın ikili planda üst satırın altına girdiği için çizilmez
}
function tezgahGenis(K, t, S) {   // karakterlerden sonra çizilir: tezgâh, cihaz (solda), raf (sağda)
  const { ctx } = K, m = tezgahAt(t, S.tm);
  K.rect(-900, YF, 2900, 1200, C.govde, LW, 0);
  for (let x = -330; x < 1400; x += 300) { K.rect(x, YF + 180, 262, 640, C.govdeA, LW * 0.7, 8); K.rect(x + 216, YF + 220, 16, 90, C.hardal, LW * 0.5, 6); }
  K.rect(-900, YB, 2900, YF - YB, C.tez, LW, 0);
  K.rect(-900, YF, 2900, 20, C.tezK, LW, 0);
  ctx.save(); ctx.translate(RX0, TABAN); ctx.scale(GKR, GKR); ctx.translate(-60, -978); lwK = 0.75 / GKR; raf(K); ctx.restore();
  ctx.save(); ctx.translate(CX0, TABAN); ctx.scale(GKC, GKC); ctx.translate(-190, -1274); lwK = 0.8 / GKC; cihaz(K, t, m.cihaz); ctx.restore();
  lwK = 1;
}
function onluk(K, p) {   // Defne Hanım'ın önlüğü (sahneye özgü giysi; kimlik kartı değişmez)
  const n = H.eklem(DF, p, 'neck'), pl = H.eklem(DF, p, 'pelvis'), s = p.s;
  const x = lerp(n[0], pl[0], 0.5), top = n[1] + 0.2 * s, bel = pl[1] - 0.3 * s, alt = pl[1] + 0.42 * s;
  K.line(x - 0.15 * s, top + 4, n[0] - 0.09 * s, n[1] + 0.04 * s, 5, INK); K.line(x + 0.15 * s, top + 4, n[0] + 0.09 * s, n[1] + 0.04 * s, 5, INK);
  K.poly([[x - 0.17 * s, top], [x + 0.17 * s, top], [x + 0.19 * s, bel], [x + 0.26 * s, bel + 0.05 * s], [x + 0.27 * s, alt], [x - 0.27 * s, alt], [x - 0.26 * s, bel + 0.05 * s], [x - 0.19 * s, bel]], '#FBF8F0', LW * 0.8);
  K.rect(x + 0.03 * s, top + 0.1 * s, 0.11 * s, 0.1 * s, '#E9E3D4', LW * 0.5, 5);
}

// ═══════════════════════════ Zaman ve kadraj ═══════════════════════════
const ayakta = (key, o = {}) => H.kisi(key, { x: X[key], ...POZ.dur, expr: IF.rahat, ...o, head: { tilt: 0, look: [0, 0.02], ...(o.head || {}) } });
const BAS = {}; for (const k of [HK, DF, NC]) BAS[k] = H.eklem(k, ayakta(k), 'head');
const kd = ([wx, wy], [sx, sy], z, it = 0.012) => q => { const zz = z * (1 + it * q); return [zz, wx - (sx - 540) / zz, wy - (sy - 960) / zz]; };
const KAM = {
  nd: kd([365, 958], [540, 632], 1.75, 0.008),          // ikili: Necmi Bey + Defne Hanım
  genis: kd([540, 950], [540, 743], 1.39, 0.003),
  ins1: kd([540, 1067], [540, 960], 1.1, 0.0035),
  dh: kd([740, 885], [540, 610], 1.5, 0.004),           // ikili: Defne Hanım + Hikmet Bey
  liste: kd([540, 998], [540, 960], 1.1, 0.003),
  soru: kd([540, 950], [540, 743], 1.37, 0.002),
};
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = { cd, cd0, buldum: T('d3'), c0: T('c0'), a1: T('a1'), a2: T('a2'), a2b: T('a2b'), c1: T('c1'), c1s: T('c1>'), h1: T('h1'), h1s: T('h1>'), a3: T('a3'), a3kesin: T('a3:7'), q1: T('q1'), hic: T('c1:6'), degis: T('h1:18'), gece: T('h1:1'), yedi: T('h1:3') + 0.38 };   // "yedi": whisper bu kelimeyi geç bağladı; ölçülen durağa göre "yalnız"dan 0,38 sn sonra
  tm.vur1 = T('c0') + 0.02; tm.vur2 = T('c0:3') - 0.05;           // açılış: iki vuruş ("Bu cihaz…" ve "…yalan")
  tm.gen = tm.a1 - 0.15;
  tm.ins1 = T('a1:6') - 0.09;                                     // "…aradığımız madde var": tezgâh planı
  tm.R1 = [-0.45, 0.3, 1.05, 1.8].map(d => tm.a2 + d);            // 1. karışım: damlaların huniye düştüğü anlar
  tm.an1 = tm.R1[3] + 0.2;
  tm.poz = T('a2p:3') - 0.04;                                     // "pozitif"
  tm.R2 = [1.5, 2.15, 2.8].map(d => T('a2p:3') + d);            // 2. karışım
  tm.an2 = tm.R2[2] + 0.2;
  tm.neg = tm.an2 + 0.3;             // "negatif"
  tm.R3 = [0.55, 1.3].map(d => tm.a2b + d);                       // a2b: 7 ve 16'dan yeniden damla alınır
  tm.an3 = tm.R3[1] + 0.2; tm.neg3 = tm.an3 + 0.75;
  tm.bos2 = tm.R2[0] - 0.72; tm.bos3 = tm.R3[0] - 0.72;             // yeni karışımdan önce ekran "• • •"
  tm.ins3 = tm.c1 - 0.15;                                         // "Testlerin en fazla biri…": cihaz
  tm.tak1 = T('c1:0') + 0.3;
  tm.titre = T('c1:4') - 0.04;                                    // "yanlış": ekran bir kez ters döner
  tm.necK = tm.hic - 0.1;                                         // "hiç yanılmayabilir de."
  tm.hikK = tm.h1 - 0.16; tm.sifir = tm.hikK;
  tm.liste = T('h1:8') - 0.08;                                    // "Hangi teste…": yedi boş satır
  tm.tik = [0, 1, 2, 3, 4, 5, 6].map(i => T('h1:8') + 0.32 + i * (T('h1:12') + 0.35 - T('h1:8') - 0.32) / 6);
  tm.kalemGir = T('h1:14') - 0.3;                                 // "akşamdan": Defne Hanım'ın kalemi gelir
  tm.iki = T('h1:16') - 0.08;                                     // "sonuçlara bakıp değiştirmek yok"
  tm.soru = tm.q1 - 0.15;
  tm.dok = [cd0 + 2.3, cd0 + 2.75, cd0 + 6.9];                    // sayaçta Necmi Bey cihazı tornavidayla yoklar (ekran değişmez)
  const S = { T, tl, ep, tm, cd, cd0, son: T('d6>') + 0.095, buldum: tm.buldum };
  S.plan = [['ac', 0, 'nd'], ['genis', tm.gen, 'genis'], ['ins1', tm.ins1, 'ins1'], ['nec', tm.ins3, 'nd'], ['hik', tm.hikK, 'dh'],
    ['liste', tm.liste, 'liste'], ['iki', tm.iki, 'dh'], ['soru', tm.soru, 'soru'], ['buldum', tm.buldum - 0.05, 'dh']];
  return S;
}
const planOf = (t, S) => { let k = 0; while (k + 1 < S.plan.length && t >= S.plan[k + 1][1]) k++; return S.plan[k]; };

// ═══════════════════════════ Oda sahneleri ═══════════════════════════
const bakF = (h, q, kx = 380, ky = 420) => [Math.max(-0.8, Math.min(0.8, (q[0] - h[0]) / kx)), Math.max(-0.3, Math.min(0.55, (q[1] - h[1]) / ky))];
const KAMERA = [0, 0.02], CIHAZ = cihazG([640, 1125]), RAF = rafG([500, 800]);
const vurus = (t, tv, a, b) => kar(a, b, t < tv ? seg(t, tv - 0.2, 0.2) ** 2 : 1 - ease.state(seg(t, tv + 0.05, 0.3)));
function sahne(K, t, S, id) {
  const { tm, tl } = S, u = t - S.cd0, sayacta = id === 'soru' && u >= 0, son = id === 'buldum';
  oda(K, t, id === 'genis' || id === 'soru');
  const np = ayakta(NC), dp = ayakta(DF), hp = ayakta(HK), nO = {}, dO = {}, hO = {};
  const asagi = (k, p, sd) => H.elYeri(k, p, sd, 'asagi');
  let torn = -1.25, pip = null, dPano = null, dKalem = null, hPano = null, hParmak = false, hIsaret = null;
  const TUT = [X[NC] + 122, 1150];                                  // Necmi Bey'in tornavidalı eli: göğüs hizasında
  nO.R = [TUT, 1, 'B'];

  if (id === 'ac') {
    // kanca: Necmi Bey tornavidanın sapıyla cihaza vurur (kare 0'da el inerken); ekran POZİTİF'ten NEGATİF'e döner. "Bu cihaz bana yalan söyledi!"
    const UST = [VUR[0] + 44, VUR[1] - 200], ALT = [VUR[0] + 4, VUR[1] - 30];
    const el = t < tm.vur2 - 0.2 ? vurus(t, tm.vur1, UST, ALT) : vurus(t, tm.vur2, UST, ALT), bit = W(t, tm.vur2 + 0.4, 0.35);
    nO.R = [kar(el, TUT, bit), 1, 'B']; torn = lerp(-1.75, -1.25, bit);
    const gos = pIn(t, tm.vur2 + 0.3, tm.gen + 0.5, 0.3);            // "…söyledi!": öbür eliyle cihazı gösterir, Defne Hanım'a döner
    if (gos > 0.01) nO.L = [kar(asagi(NC, np, 'L'), [X[NC] - 96, 1165], gos), 1, 'B'];
    np.y += 12 * (H.nabiz(t, tm.vur1 - 0.04, 0.24) + H.nabiz(t, tm.vur2 - 0.04, 0.24));
    np.expr = mixE(IF.kizgin, IF.kas, 0.25);
    np.head.look = iz([[0, bakF(BAS[NC], CIHAZ)], [tm.vur2 + 0.3, bakF(BAS[NC], BAS[DF]), 0.3]], t); np.head.tilt = iz([[0, 5], [tm.vur2 + 0.3, -4, 0.3]], t);
    dO.R = [[X[DF] + 96, 1175], 1, 'B']; pip = -0.12;
    dp.expr = mixE(IF.merak, IF.tebessum, W(t, tm.vur2 + 0.5, 0.4));
    dp.head.look = iz([[0, bakF(BAS[DF], CIHAZ)], [tm.vur2 + 0.45, bakF(BAS[DF], BAS[NC]), 0.3]], t); dp.head.tilt = -4;
  }
  if (id === 'genis') {
    // "On altı su numunesinden…": Defne Hanım eliyle rafı gösterir; Necmi Bey cihaza kuşkuyla bakar; pano Hikmet Bey'de
    const s = ease.state(seg(t, tm.a1 - 0.1, 1.3));
    dO.R = [[lerp(X[DF] + 96, X[DF] + 150, s), 1175 - 60 * s - 10 * Math.sin(Math.PI * s)], 1, 'B']; pip = lerp(-0.12, -0.5, s);
    dp.expr = IF.tebessum; dp.head.look = t < tm.a1 + 0.2 ? KAMERA : bakF(BAS[DF], RAF, 300, 380);
    np.expr = SUPHE; np.head.look = bakF(BAS[NC], CIHAZ); np.head.tilt = 4;
    hO.R = [[X[HK] + 44, 1165], 1, 'B']; hPano = 0.04;
    hp.expr = IF.dikkat; hp.head.look = iz([[0, bakF(BAS[HK], BAS[DF])], [tm.a1 + 0.9, bakF(BAS[HK], RAF, 300, 300), 0.35]], t);
  }
  if (id === 'nec') {
    // "…hiç yanılmayabilir de.": Necmi Bey omuz silker; Defne Hanım dinler
    // "Testlerin en fazla biri yanlış çıkabilir;": Necmi Bey tornavidayla cihaza iki kez vurur, "yanlış"ta ekran bir kez ters döner
    const on = 1 - W(t, tm.hic - 0.3, 0.3), UST = [VUR[0] + 34, VUR[1] - 130], ALT = [VUR[0] + 4, VUR[1] - 30], v2 = tm.titre - 0.06;
    const el = t < v2 - 0.25 ? vurus(t, tm.tak1, UST, ALT) : vurus(t, v2, UST, ALT);
    nO.R = [kar(TUT, el, on), 1, 'B']; torn = lerp(-1.25, -1.75, on);
    np.y += 10 * (H.nabiz(t, tm.tak1 - 0.04, 0.24) + H.nabiz(t, v2 - 0.04, 0.24));
    np.expr = mixE(mixE(SUPHE, IF.kizgin, W(t, tm.titre, 0.2)), mixE(IF.merak, IF.tebessum, W(t, tm.hic + 0.7, 0.4)), 1 - on);
    np.head.look = iz([[0, bakF(BAS[NC], CIHAZ)], [tm.hic + 0.05, bakF(BAS[NC], BAS[DF]), 0.3], [tm.hic + 0.9, KAMERA, 0.3]], t); np.head.tilt = 5 * on;
    H.omuzSilk(np, t, tm.hic + 0.1, 0.9);
    dO.R = [[X[DF] + 96, 1175], 1, 'B']; pip = -0.12;
    dp.expr = mixE(IF.dikkat, IF.tebessum, 1 - on); dp.head.look = iz([[0, bakF(BAS[DF], CIHAZ)], [tm.hic + 0.15, bakF(BAS[DF], BAS[NC]), 0.3]], t); dp.head.tilt = -3;
    H.onayla(dp, t, tm.c1s - 0.5, 1, 0.45);
  }
  if (id === 'hik') {
    // "Cihaz gece çalışıyor,": Hikmet Bey sol eliyle cihazı gösterir; "yalnız yedi testlik yeri var.": yedi satırlık panoyu kaldırır (arkası kameraya)
    const g = pIn(t, tm.gece - 0.25, tm.yedi - 0.45, 0.3), k = W(t, tm.yedi - 0.2, 0.34);
    if (g > 0.01) { hO.L = [kar(asagi(HK, hp, 'L'), [X[HK] - 150, 1120], g), 1, 'B']; if (g > 0.6) hIsaret = CIHAZ; }
    hO.R = [kar([X[HK] + 44, 1165], [X[HK] + 150, 1085], k), 1, 'B']; hPano = lerp(0.08, -0.05, k);
    hp.expr = IF.dikkat; H.onayla(hp, t, tm.yedi + 0.5, 1, 0.4);
    hp.head.look = iz([[0, bakF(BAS[HK], BAS[DF])], [tm.gece - 0.2, bakF(BAS[HK], CIHAZ, 700, 500), 0.3], [tm.yedi - 0.4, bakF(BAS[HK], BAS[DF]), 0.3]], t);
    dp.expr = IF.dikkat; dp.head.look = iz([[0, bakF(BAS[DF], BAS[HK])], [tm.gece, bakF(BAS[DF], CIHAZ), 0.3], [tm.yedi - 0.3, bakF(BAS[DF], BAS[HK]), 0.3]], t); dp.head.tilt = 3;
  }
  if (id === 'iki' || son) {
    // "sonuçlara bakıp değiştirmek yok.": Hikmet Bey parmak sallar; pano ve kalem Defne Hanım'da
    // "Olsun. Cihaz yanlış söylese de maddeli numuneyi kesin bulurum.": Defne Hanım kameraya, "kesin"de kalemi kaldırır
    const sal = pIn(t, tm.iki + 0.02, tm.h1s + 0.15, 0.25, 0.3), a3 = son ? 1 : W(t, tm.a3 - 0.2, 0.3), k = son ? 1 : W(t, tm.a3kesin - 0.2, 0.3);
    if (sal > 0.01) { hp.armR = { sh: lerp(hp.armR.sh, 150 + 9 * Math.sin(TAU * (t - tm.degis) / 0.44), sal), el: lerp(hp.armR.el, -8, sal) }; hParmak = sal > 0.7; }
    const sas = son ? 0 : W(t, tm.a3kesin + 0.15, 0.3);   // "kesin bulurum": Hikmet Bey'in kaşları kalkar, başı geri gider
    hp.expr = mixE(mixE(IF.dikkat, IF.sinsi, a3), IF.kas, sas); hp.head.look = bakF(BAS[HK], BAS[DF]); hp.head.tilt = 5 * sas; hp.y -= 6 * sas;
    dO.L = [[X[DF] - 84, 1168], 1, 'B']; dPano = -0.08;
    dO.R = [kar([X[DF] + 92, 1172], [X[DF] + 128, 1098], k), 1, 'B']; dKalem = lerp(-1.1, -1.5, k);
    dp.expr = son ? IF.gulus : mixE(IF.tebessum, IF.emin, a3); dp.head.look = kar(bakF(BAS[DF], BAS[HK]), KAMERA, a3); dp.head.tilt = 3 * (1 - a3);
    if (!son) { H.onayla(dp, t, tm.h1s - 0.3, 1, 0.42); H.onayla(dp, t, tm.a3kesin + 0.25, 1, 0.4); }
    if (son) dp.y -= H.buldumHop(t, tm.buldum, 40);
  }
  if (id === 'soru') {
    // "Yalan söyleyen cihazla nasıl kesin bulacaksınız, Defne Hanım?": Hikmet Bey "cihazla"da cihazı gösterir, sonra Defne Hanım'a döner
    const g = pIn(t, S.T('q1:1') + 0.15, S.T('q1:5') + 0.1, 0.3), dn = W(t, S.T('q1:5') + 0.2, 0.35);
    if (g > 0.01) { hO.L = [kar(asagi(HK, hp, 'L'), [X[HK] - 150, 1120], g), 1, 'B']; if (g > 0.6) hIsaret = CIHAZ; }
    hp.expr = sayacta ? (u < 5.4 ? IF.dusun : IF.dusun2) : mixE(IF.kas, IF.merak, dn);
    hp.head.look = sayacta ? [-0.3 + 0.28 * Math.sin(TAU * u / 3.8 + 1.1), 0.06 + 0.1 * Math.sin(TAU * u / 2.7)] : iz([[0, KAMERA], [S.T('q1:1') + 0.1, bakF(BAS[HK], CIHAZ, 700, 500), 0.3], [S.T('q1:5') + 0.2, bakF(BAS[HK], BAS[DF]), 0.3]], t);
    hp.head.tilt = -4 * dn * (sayacta ? 1 - W(u, 0.3, 0.4) : 1);
    dO.L = [[X[DF] - 84, 1168], 1, 'B']; dPano = -0.08; dO.R = [[X[DF] + 92, 1172], 1, 'B']; dKalem = -1.1;
    dp.expr = IF.emin; dp.head.look = iz([[0, bakF(BAS[DF], BAS[HK])], [S.T('q1:1') + 0.2, bakF(BAS[DF], CIHAZ), 0.3], [S.T('q1:5') + 0.3, bakF(BAS[DF], BAS[HK]), 0.3]], t);
    np.expr = mixE(IF.kas, SUPHE, W(t, S.T('q1:1') + 0.1, 0.4)); np.head.look = iz([[0, bakF(BAS[NC], BAS[DF])], [S.T('q1:1') + 0.1, bakF(BAS[NC], CIHAZ), 0.35]], t); np.head.tilt = 4;
    if (sayacta) {   // düşünme süresi: sahne durmaz; kimse şişeye, listeye ya da ekrana işaret etmez
      const tk = Math.sin(Math.PI * seg((u + 0.4) % 1.3, 0, 0.3));
      dO.R = [[X[DF] + 96, 1160 + 14 * tk], 1, 'B']; dKalem = lerp(-1.1, 2.6, W(u, 0.2, 0.4));
      dp.expr = u < 4.6 ? IF.dusun : mixE(IF.dusun, IF.tebessum, W(u, 4.6, 0.5));
      dp.head.look = iz([[S.cd0, bakF(BAS[DF], BAS[HK])], [S.cd0 + 0.5, [0.45, 0.3], 0.4], [S.cd0 + 2.6, [-0.5, 0.3], 0.4], [S.cd0 + 4.4, [0.1, -0.12], 0.4], [S.cd0 + 6.3, [0.45, 0.3], 0.4], [S.cd0 + 8.2, [-0.1, 0.38], 0.4]], t);
      dp.head.tilt = iz([[S.cd0, 0], [S.cd0 + 2.6, -4, 0.4], [S.cd0 + 4.4, 4, 0.4], [S.cd0 + 8.2, -3, 0.4]], t);
      const ce = W(u, 0.5, 0.4) * (1 - W(u, 8.6, 0.4));
      hp.armR = { sh: lerp(hp.armR.sh, 18, ce), el: lerp(hp.armR.el, -168, ce) };
      if (u > 6.2) H.onayla(hp, t, S.cd0 + 6.3, 1, 0.5);
      const UST = [VUR[0] + 26, VUR[1] - 96], ALT = [VUR[0] + 4, VUR[1] - 30];
      let el = TUT, w = 0; for (const s of tm.dok) { const ww = pIn(t, s - 0.45, s + 0.3, 0.3); if (ww > w) { w = ww; el = vurus(t, s, UST, ALT); } }
      nO.R = [kar(TUT, el, w), 1, 'B']; torn = lerp(-1.25, -1.75, w);
      np.expr = u < 4 ? SUPHE : IF.dusun2;
      np.head.look = iz([[S.cd0, bakF(BAS[NC], CIHAZ)], [S.cd0 + 4.0, bakF(BAS[NC], BAS[DF]), 0.4], [S.cd0 + 5.8, bakF(BAS[NC], CIHAZ), 0.4], [S.cd0 + 8.3, [0.5, -0.05], 0.4]], t);
      np.head.tilt = iz([[S.cd0, 4], [S.cd0 + 4.0, -4, 0.4], [S.cd0 + 5.8, 5, 0.4], [S.cd0 + 8.3, -3, 0.4]], t);
      if (u > 8.4) H.omuzSilk(np, t, S.cd0 + 8.5, 0.7);
    }
  }

  // ——— çizim: karakterler (tezgâhın arkasında) → tezgâh, cihaz, raf ———
  const ND = id === 'ac' || id === 'nec', DH = id === 'hik' || id === 'iki' || son;
  { const d = oyna(K, t, tl, DF, dp, dO);
    onluk(K, dp);
    if (dPano != null) { panoArka(K, [d.handL[0] + 30, d.handL[1] - 30], dPano); d.tut('L'); }
    if (pip != null) { pipet(K, [d.handR[0] - 96 * Math.sin(pip), d.handR[1] + 96 * Math.cos(pip)], 0, pip, 0.66); d.tut('R'); }
    if (dKalem != null) { kalem(K, d.handR, dKalem, 76, 0.8); d.tut('R'); } }
  if (!DH) { const n = oyna(K, t, tl, NC, np, nO); tornavida(K, n.handR, torn, 0.82); n.tut('R'); }
  if (!ND) { const h = oyna(K, t, tl, HK, hp, hO);
    if (hPano != null) { panoArka(K, [h.handR[0] + 8, h.handR[1] - 40], hPano); h.tut('R'); }
    if (hParmak) h.parmak('R', 1, { yon: -Math.PI / 2 });
    if (hIsaret) h.isaret('L', hIsaret); }
  tezgahGenis(K, t, S);
}

// ═══════════════════════════ Ekran katmanı ═══════════════════════════
function kart(K, s, t, a) {
  const c = K.ctx, u = 0.8 + 0.2 * spring(t - a, 320, 30); let b = 54; c.font = `800 ${b}px Rubik`; const w0 = c.measureText(s).width; if (w0 > 770) b = Math.max(44, Math.floor(b * 770 / w0));
  c.save(); c.translate(505, 335); c.scale(u, u); c.font = `800 ${b}px Rubik`; const w = c.measureText(s).width + 56;
  c.beginPath(); c.roundRect(-w / 2, -48, w, 96, 48); c.fillStyle = C.koyu; c.fill(); K.text(s, 0, b * 0.35, b, C.krem, 800); c.restore();
}
const BOLUK = { a1: [0, 4], c1: [0, 6], h1: [0, 3, 8, 13, 16], a3: [0, 5], q1: [0, 3] };   // altyazı parçaları: kelimenin anında değişir
function parca(q, t) {
  const BOL = BOLUK[q.line.id]; if (!BOL) return q; const w = q.line.words, kel = q.line.text.split(' '); let k = 0; while (k + 1 < BOL.length && t >= w[BOL[k + 1]].t0 - 0.04) k++;
  const a = k ? w[BOL[k]].t0 - 0.04 : q.line.t0 - 0.04, b = BOL[k + 1] ? w[BOL[k + 1]].t0 - 0.04 : q.line.t1 + 0.3; return { ...q, text: kel.slice(BOL[k], BOL[k + 1]).join(' '), age: t - a, left: b - t };
}
function altyazi(K, S, t) {
  let q = captionAt(S.tl, t); if (!q || (t >= S.cd0 && t < S.buldum - 0.05)) return; q = parca(q, t);
  const c = K.ctx; let fs = 62, L = wrap(c, q.text, fs, 800, 800); while (L.length > 2 && fs > 50) { fs -= 2; L = wrap(c, q.text, fs, 800, 800); }
  const u = 0.9 + 0.1 * spring(q.age, 320, 30), lh = fs * 1.19;
  c.save(); c.translate(505, 1408 - (L.length - 1) * lh); c.scale(u, u); c.globalAlpha = clamp01(q.left / 0.1); c.font = `800 ${fs}px Rubik`; c.textAlign = 'center'; c.lineJoin = 'round';
  L.forEach((r, i) => { c.lineWidth = 20; c.strokeStyle = C.koyu; c.strokeText(r, 0, i * lh); c.fillStyle = RENK[q.line.who]; c.fillText(r, 0, i * lh); }); c.restore();
}
function sayac(K, t, S) {   // RAKAMSIZ: azalan halka + saniyede bir nabız atan nokta
  if (t < S.cd0 || t > S.cd) return; const c = K.ctx, dur = S.cd - S.cd0, left = S.cd - t, u = spring(t - S.cd0, 320, 30) * (1 - ease.exit(seg(t, S.cd - 0.25, 0.25))), son = left < 3, r = 44;
  c.save(); c.translate(505, 438); c.scale(u, u); const b = 1 + 0.45 * (1 - ease.enter(clamp01((1 - (left % 1)) / 0.35)));
  c.lineCap = 'butt'; K.circ(-222, 0, r + 6, C.koyu, 0); c.beginPath(); c.arc(-222, 0, r - 5, -Math.PI / 2, -Math.PI / 2 + TAU * left / dur); c.lineWidth = 11; c.strokeStyle = son ? C.sicak : C.hardal; c.stroke(); K.circ(-222, 0, 12 * b, son ? C.sicak : C.krem, 0);
  c.font = '900 58px Rubik'; c.lineJoin = 'round'; c.lineWidth = 18; c.strokeStyle = C.koyu; c.strokeText('SEN DE DÜŞÜN', -148, 21); K.text('SEN DE DÜŞÜN', -148, 21, 58, C.hardal, 900, 'left'); c.restore();
}
function kapanis(K, t, u, S) {   // takip kartı: aynı laboratuvar; Hikmet Bey el sallar
  const c = K.ctx; c.save(); kam(c, 1.3 + 0.01 * u, 540, 950 - (1010 - 960) / 1.3); oda(K, t);
  const e = ease.enter(seg(u, 0.2, 0.5)), np = ayakta(NC, { expr: IF.tebessum }), dp = ayakta(DF, { expr: IF.gulus }), hp = ayakta(HK, { expr: IF.gulus, head: { tilt: 4 * Math.sin(u * 2.2), look: [0, 0.02] } });
  const n = oyna(K, t, null, NC, np, { R: [[X[NC] + 122, 1150], 1, 'B'] }); tornavida(K, n.handR, -1.25, 0.82); n.tut('R');
  oyna(K, t, null, DF, dp, {}); onluk(K, dp);
  oyna(K, t, null, HK, hp, { R: [kar(H.elYeri(HK, hp, 'R', 'asagi'), [X[HK] + 130 + 14 * Math.sin(u * 8), 960], e), 1, 'B'] });
  tezgahGenis(K, 1e6, S); c.restore();
  const a = 0.85 + 0.15 * spring(u + 0.12, 120, 24); c.save(); c.translate(505, 500); c.scale(a, a); c.beginPath(); c.roundRect(-385, -205, 770, 400, 40); c.fillStyle = C.koyu; c.fill(); K.text(K.up('Bilmece Mesaisi'), 0, -128, 44, C.hardal, 900); K.text('Her gün', 0, -34, 88, C.krem, 900); K.text('yeni bilmece', 0, 56, 88, C.krem, 900); c.beginPath(); c.roundRect(-150, 92, 300, 78, 39); c.fillStyle = C.poz; c.fill(); K.text('Takip et', 0, 148, 50, C.krem, 800); c.restore();
}
export function draw(K, t, ep, tl, S) {
  const c = K.ctx; if (t >= S.son) return kapanis(K, t, t - S.son, S);
  const [id, t0, k] = planOf(t, S); c.save(); kam(c, ...KAM[k](t - t0));
  if (id === 'ins1') insert(K, t, S, id); else if (id === 'liste') liste(K, t, S); else sahne(K, t, S, id);
  c.restore();
  // üst satır: film ilerledikçe değişir; her biri o anda söylenen şartın kısa hâlidir (cevaba yönlendirmez)
  const U = [[-1, 'Bu cihaza güvenilir mi?'], [S.tm.gen, '16 şişeden yalnız biri maddeli.'], [S.tm.ins3, ep.card[0]], [S.tm.hikK, '7 test, liste baştan yazılacak.']];
  if (t >= S.cd0 && t < S.buldum - 0.05) { if (t < S.cd) kart(K, ep.sorular[0], t, S.cd0); } else { let k = 0; while (k + 1 < U.length && t >= U[k + 1][0]) k++; kart(K, U[k][1], t, U[k][0]); }
  altyazi(K, S, t); sayac(K, t, S);
}
