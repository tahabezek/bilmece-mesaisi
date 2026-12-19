// Bölüm 186 · TERS KAMPANYA (v4 "hikâye" dili, cevapsız tasarım; storyboard: hikayeler/bolum_186_v5.md).
// Logline: Fotoğrafçı Derya vitrin yazısını bile bile ters yazdırır (içeriden düz, sokaktan ters). Necmi "düzelt" der, Derya
// değiştirmez. İlk gün gelen dört müşteri (dördü de yeni tıraş) yazıyı içeri girmeden düz okumuştur.
// Kurgu: sokak (ters yazı, Derya içeriden cam siler, Necmi okumaya çalışır) → içerisi (yazı düz) → sokak (Necmi "ters olmuş";
// Derya kapıyı açar, "Öyle kalsın"; kamera kesmeden sağa kayar) → İLK GÜN (aynı kadraj, zaman atlaması): dört müşteri kaldırımdan gelip kapıdan girer → içerisi (dört müşteri kameraya karşı: "hayır", sonra "evet")
// → sokak: Necmi kameraya sorar; sayaç aynı planın devamıdır (kesme yok, doğrusal itme).
// GÖSTERME (belge):
//  · Karşı kaldırım, berber, direk, ayna, koltuk, makas, tarak YOK. Sokak planlarında kamera hep cepheye bakar; iç planlarda cam
//    düz parlak renk, karşı taraf seçilmez (dışarıda yalnız Necmi'nin düz silüeti).
//  · Müşterilerde kırpıntı, havlu, fiş yok; yalnız saçları taranmış, yüzleri bıyıksız. Kimse bir yeri göstermez.
//  · Hiçbir yansıma, hiçbir ayna: camlar düz tonlu, parlama çizgisi yok. Yazının aynadan düz göründüğü kare yok.
// TUTARLILIK: cam yazısı tek fonksiyon (camYazisi). Sokaktan bakılan her karede ctx.scale(-1, 1) ile GERÇEK ayna görüntüsü,
// içeriden bakılan her karede düz. İki mekân birbirinin aynası (sokak x ↔ iç AYNA − x): sokakta vitrin solda, kapı sağda;
// içeride kapı solda, vitrin sağda.
// Derya ve dört müşteri yan karakterdir (`b186_` öneki; kartlar burada türetilir, cast.js'e dokunulmaz).
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const kam = ([wx, wy], [sx, sy], z) => [z, Math.round(wx - (sx - 540) / z), Math.round(wy - (sy - 960) / z)];
const kol = (a, b, u) => ({ sh: lerp(a.sh, b.sh, u), el: lerp(a.el, b.el, u) });

// ═══════════════════════════ Karakter kartları (dondurulmuş) ═══════════════════════════
const NC = 'necmi', DR = 'b186_derya', MU = ['b186_m1', 'b186_m2', 'b186_m3', 'b186_m4'];
if (!H.CARDS[DR]) {
  const d = H.CARDS.defne, g = H.CARDS.genc, hk = H.CARDS.hikmet, nc = H.CARDS.necmi;
  // Derya · yirmilerinin sonunda fotoğrafçı. Baş = 1 U (0,88 × 0,98), boy ≈ 2,7 U. Palet: gömlek petrol #2F7F7A, pantolon
  // #3A3F48, ayakkabı krem #E9E4D8, ten #EBBE98, saç koyu #2B211C (topuz, sarı toka). Tuhaflık: boynunda fotoğraf makinesi
  // (boyunMakinesi). Defne'den (kızıl uzun saç, mercan ceket, fular) ayrı siluet: topuz + boyun askısı. Çizgi 0,05.
  H.CARDS[DR] = {
    ...d, key: DR, name: 'Derya', role: 'fotoğrafçı (yan karakter)', seed: 1860,
    head: { w: 0.88, h: 0.98, ear: 0.11 },
    torso: { ...d.torso, color: '#2F7F7A', shade: '#256763' },
    arm: { ...d.arm, color: '#2F7F7A', shade: '#256763' },
    leg: { ...d.leg, color: '#3A3F48', shade: '#2D3138' },
    shoe: { ...d.shoe, color: '#E9E4D8' },
    skin: '#EBBE98', skinShade: '#D2A27C', hair: '#2B211C',
    features: ['bun', 'lashes', 'cardigan'],
  };
  // Dört müşteri (sessiz figüran). Hepsi yana taranmış kısa saç (hairSlick), bıyıksız. Ayrım: boy, gövde, renk.
  // 1 · uzun, ince; lacivert takım + kravat, siyah saç
  H.CARDS[MU[0]] = {
    ...g, key: MU[0], name: 'Müşteri 1', role: 'müşteri (figüran)', seed: 1861,
    torso: { ...g.torso, color: '#34506B', shade: '#28405A' }, arm: { ...g.arm, color: '#34506B', shade: '#28405A' },
    leg: { ...g.leg, color: '#2E3A48', shade: '#232D38' }, shoe: { ...g.shoe, color: '#2A1E17' },
    hair: '#2A211C', features: ['suit', 'tie', 'hairSlick'],
  };
  // 2 · geniş gövdeli; açık mavi gömlek, kahve saç, kır şakak
  H.CARDS[MU[1]] = {
    ...hk, key: MU[1], name: 'Müşteri 2', role: 'müşteri (figüran)', seed: 1862,
    head: { w: 0.92, h: 1.0, ear: 0.12 },
    torso: { ...hk.torso, belly: 0.1, color: '#9CC0D2', shade: '#80A6BA' }, arm: { ...hk.arm, color: '#9CC0D2', shade: '#80A6BA' },
    leg: { ...hk.leg, color: '#5A4A3A', shade: '#463A2D' },
    hair: '#4A3A30', eyes: { gap: 0.33, w: 0.18, h: 0.21, y: 0.04 },
    features: ['hairSlick', 'greyTemples', 'cardigan'],
  };
  // 3 · orta boy; bordo kazak, açık kahve saç, dikdörtgen gözlük
  H.CARDS[MU[2]] = {
    ...g, key: MU[2], name: 'Müşteri 3', role: 'müşteri (figüran)', seed: 1863,
    head: { w: 0.88, h: 0.98, ear: 0.12 },
    torso: { ...g.torso, len: 0.88, color: '#8E3B3B', shade: '#742E2E' }, arm: { ...g.arm, color: '#8E3B3B', shade: '#742E2E' },
    leg: { ...g.leg, color: '#4A4F57', shade: '#383C42' }, shoe: { ...g.shoe, color: '#3A2A20' },
    skin: '#EFC4A0', skinShade: '#D7A882', hair: '#6B4A2E', features: ['hairSlick', 'glassesRect'],
  };
  // 4 · kısa, tıknaz; hardal tişört, siyah saç, esmer
  H.CARDS[MU[3]] = {
    ...nc, key: MU[3], name: 'Müşteri 4', role: 'müşteri (figüran)', seed: 1864,
    head: { w: 0.9, h: 1.0, ear: 0.12 }, neck: 0.07, stance: { knee: 0 },
    torso: { ...nc.torso, belly: 0.04, color: '#D9A13B', shade: '#B98528' }, arm: { ...nc.arm, color: '#D9A13B', shade: '#B98528' },
    leg: { ...nc.leg, color: '#2E4057', shade: '#243346' }, shoe: { ...nc.shoe, color: '#E9E4D8' },
    skin: '#C98F66', skinShade: '#AF774F', hair: '#1F1A17', eyes: { gap: 0.33, w: 0.18, h: 0.21, y: 0.04 },
    features: ['hairSlick', 'cardigan'],
  };
}
const SC = { [NC]: 225, [DR]: 234, [MU[0]]: 228, [MU[1]]: 222, [MU[2]]: 224, [MU[3]]: 232 };

// Ağzı kapalı ifadeler (yalnız konuşanın ağzı oynar)
const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.12, open: 0, w: 0.9 },
  sevimli: { brow: 0.05, browTilt: -0.1, eye: 1.0, pupil: 0.95, curve: 0.34, open: 0, w: 0.9 },
  gulus: { brow: 0.05, browTilt: -0.12, eye: 0.7, pupil: 1, curve: 0.7, open: 0, w: 1.1, smileEyes: true },
  tatli: { brow: 0.05, browTilt: -0.12, eye: 1.0, pupil: 1, curve: 0.5, open: 0, w: 1.0 },
  sirit: { brow: 0.04, browTilt: -0.1, eye: 0.85, pupil: 1, curve: 0.55, open: 0, w: 1.0 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.08, pupil: 0.9, curve: 0.06, open: 0, w: 0.8 },
  kuskulu: { brow: 0.06, browTilt: 0.18, eye: 0.92, pupil: 1, curve: -0.04, open: 0, w: 0.85 },
  israr: { brow: 0.03, browTilt: 0.14, eye: 1.0, pupil: 1, curve: -0.1, open: 0, w: 0.9 },
  sasir: { brow: 0.11, browTilt: -0.07, eye: 1.2, pupil: 0.82, curve: 0.0, open: 0, w: 0.72 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.02, open: 0, w: 0.8 },
};

// Sayaç (sözsüz): kartın hemen altında tek satır, hap + rozet. Sahneyi karartmaz, yüzlere binmez.
function sayac(K, t, t1, y, dur = 10) {
  const t0 = t1 - dur;
  if (t < t0 - 0.05 || t >= t1) return;
  const { ctx } = K, inU = H.spring(t - (t0 - 0.05), H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, t1 - 0.3, 0.3));
  const left = Math.max(0, t1 - t), n = Math.min(dur, Math.ceil(left - 1e-6)), since = 1 - (left % 1 || 1);
  const pulse = 1 + 0.16 * (1 - ease.enter(clamp01(since / 0.35))), hot = n <= 3, r = 46;
  ctx.font = '900 50px Rubik'; const bw = ctx.measureText('SEN DE DÜŞÜN!').width + 44, tw = bw + 2 * r + 24, x0 = 540 - tw / 2;
  ctx.save(); ctx.translate(540, y); ctx.scale(inU * out, inU * out); ctx.translate(-540, -y);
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

// ═══════════════════════════ Ölçüler (dünya) ═══════════════════════════
// Sokak (ox 0): kamera sokaktan cepheye bakar. İçerisi (ox IX): kamera stüdyonun içinden aynı duvara bakar (ayna düzeni).
const FL = 1500, IX = 4000, AYNA = 1040;
const PEN = { x: 220, y: 590, w: 600, h: 710 };          // vitrin camı (alt kenar 1300); iki mekânda aynı (520'ye göre simetrik)
const KAPI = { x: 870, y: 700, w: 240, h: 800 };         // sokak: kapı sağda, menteşe sağda, kanat sokağa açılır
const KAPI_IC = { x: IX + AYNA - KAPI.x - KAPI.w, y: KAPI.y, w: KAPI.w, h: KAPI.h };   // içeride kapı solda, menteşe solda
const X = { necmi: 300, deryaCam: 700, deryaKapi: 985, deryaSel: 560, deryaSoru: 310, necmiSoru: 680 };
const IC2 = { m: [IX + 168, IX + 403, IX + 637, IX + 872] };   // 235 aralık: başlar birbirine binmez

// ═══════════════════════════ Cam yazısı (kahraman nesne) ═══════════════════════════
// Çıkartma camın iç yüzündedir. ters = true → sokaktan bakış: aynı yazı ctx.scale(-1, 1) ile ayna görüntüsü olarak çizilir
// (harfler ters dizilmez, glifler gerçekten döner). ters = false → içeriden bakış: düz. cx = camın ortası (dünya).
const YAZI = ['vesikalık', 'yarı fiyatına'];
const YZ = { renk: '#B8322A', y: [694, 770], boy: [92, 64], en: 520 };
function camYazisi(K, cx, ters) {
  const { ctx } = K;
  ctx.save(); ctx.translate(cx, 0); if (ters) ctx.scale(-1, 1);
  YAZI.forEach((s, i) => {
    const m = K.up(s);
    ctx.font = `900 ${YZ.boy[i]}px Rubik`;
    const boy = Math.min(YZ.boy[i], Math.floor(YZ.boy[i] * YZ.en / ctx.measureText(m).width));
    K.text(m, 0, YZ.y[i], boy, YZ.renk, 900);
  });
  ctx.restore();
}

// ═══════════════════════════ Nesneler ═══════════════════════════
// Kapı: açıklık ve kanat ayrı çizilir (eşikte duran kişi kanadın ardında kalır). acik 0..1; kanat izleyiciye doğru açılır.
function kapiGeo(acik, yon = -1, { x, y, w, h } = KAPI) {
  const a = clamp01(acik) * 82 * Math.PI / 180, lw = w * Math.cos(a), sk = Math.sin(a), xh = yon > 0 ? x : x + w, xf = xh + yon * lw;
  return { x, y, w, h, yon, lw, sk, xh, xf, kol: [xh + yon * lw * 0.84, y + h * 0.56 + 6 * sk] };
}
function kapiKasa(K, G, ic) {
  K.rect(G.x - 18, G.y - 18, G.w + 36, G.h + 18, '#F4EAD4', LW, 4);
  K.rect(G.x, G.y, G.w, G.h, ic, LW * 0.8);
}
function kapiKanat(K, G, { renk = '#8C5C36', cam = '#C9D8D2' } = {}) {
  const { y, h, xh, xf, lw, sk, yon } = G, q = u => xh + yon * lw * u, koyu = H.mixHex(renk, INK, 0.14 * sk);
  K.poly([[xh, y], [xf, y - 26 * sk], [xf, y + h + 20 * sk], [xh, y + h]], koyu, LW);
  if (lw > 60) {   // üstte cam (düz ton; parlama yok), altta tabla
    K.poly([[q(0.14), y + h * 0.07], [q(0.86), y + h * 0.07 - 20 * sk], [q(0.86), y + h * 0.46 - 8 * sk], [q(0.14), y + h * 0.46]], cam, LW * 0.8);
    K.poly([[q(0.14), y + h * 0.58], [q(0.86), y + h * 0.58], [q(0.86), y + h * 0.92 + 12 * sk], [q(0.14), y + h * 0.92]], H.mixHex(renk, INK, 0.16), LW * 0.6);
  }
  K.circ(G.kol[0], G.kol[1], 15, PAL.mustard, LW * 0.8);
}
// Derya'nın boynundaki fotoğraf makinesi (tuhaflık; yalnız önden). Mercek düz koyu: parlama yok.
function boyunMakinesi(K, p) {
  const n = H.eklem(DR, p, 'neck'), s = p.s, cx = n[0], cy = n[1] + 0.52 * s;
  K.line(n[0] - 0.15 * s, n[1] + 0.05 * s, cx - 0.14 * s, cy - 0.08 * s, 5, '#3A2A20'); K.line(n[0] + 0.15 * s, n[1] + 0.05 * s, cx + 0.14 * s, cy - 0.08 * s, 5, '#3A2A20');
  K.rect(cx - 0.11 * s, cy - 0.15 * s, 0.12 * s, 0.07 * s, '#2B2F33', LW * 0.5, 3);
  K.rect(cx - 0.19 * s, cy - 0.1 * s, 0.38 * s, 0.23 * s, '#2B2F33', LW * 0.6, 6);
  K.circ(cx + 0.02 * s, cy + 0.015 * s, 0.075 * s, '#5A6068', LW * 0.5); K.circ(cx + 0.02 * s, cy + 0.015 * s, 0.032 * s, INK, 0);
}
// Cam bezi: sarı mikrofiber. Köşeli, bir kenarında iki şerit, bir köşesi katlı (oval değil: limon gibi okunmasın).
function bezCiz(K, [x, y], a = 0.16) {
  const { ctx } = K;
  ctx.save(); ctx.translate(x, y); ctx.rotate(a);
  ctx.beginPath(); ctx.moveTo(-50, -34); ctx.quadraticCurveTo(0, -42, 50, -36); ctx.quadraticCurveTo(57, 0, 52, 36);
  ctx.quadraticCurveTo(2, 43, -50, 38); ctx.quadraticCurveTo(-57, 2, -50, -34); ctx.closePath(); K.fs('#F2D14B', LW * 0.6);
  ctx.strokeStyle = '#C9A22E'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (const sx of [25, 38]) { ctx.beginPath(); ctx.moveTo(sx, -29); ctx.lineTo(sx + 3, 30); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-50, -34); ctx.lineTo(-18, -39); ctx.lineTo(-45, -6); ctx.closePath(); K.fs('#DDB733', LW * 0.45);
  ctx.restore();
}
function guvercinler(K, t, list) {   // gagalayan güvercinler (baş inip kalkar; döngü)
  for (const [x, y, ph, f] of list) {
    const g = Math.max(0, Math.sin(TAU * (t * 0.9 + ph))) ** 2, { ctx } = K;
    ctx.save(); ctx.translate(x, y); ctx.scale(f, 1);
    K.ell(0, -20, 30, 18, '#8C9599', LW * 0.6); K.poly([[-26, -22], [-46, -30], [-40, -14]], '#6E777B', 3);
    const hx = 26 + 6 * g, hy = -34 + 22 * g; K.line(14, -26, hx, hy, 10, '#8C9599'); K.circ(hx, hy, 11, '#7C8589', LW * 0.5); K.poly([[hx + 9, hy - 2], [hx + 18, hy + 2], [hx + 9, hy + 5]], '#D9A55A', 0);
    K.line(-4, -4, -6, 4, 3, '#C9603A'); K.line(6, -4, 8, 4, 3, '#C9603A');
    ctx.restore();
  }
}
function tente(K, x0, x1, y0, y1) {   // çizgili tente (vitrinin ve kapının üstünde)
  const { ctx } = K, n = Math.round((x1 - x0) / 53), dw = (x1 - x0) / n;
  ctx.beginPath(); ctx.moveTo(x0 + 26, y0); ctx.lineTo(x1 - 26, y0); ctx.lineTo(x1, y1); ctx.lineTo(x0, y1); ctx.closePath(); ctx.fillStyle = '#F6F1E4'; ctx.fill();
  ctx.save(); ctx.clip(); for (let i = 0; i < n; i += 2) { ctx.fillStyle = '#D9A13B'; ctx.fillRect(x0 + i * dw, y0 - 4, dw, y1 - y0 + 8); } ctx.restore();
  ctx.lineWidth = LW * 0.8; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.arc(x0 + (i + 0.5) * dw, y1, dw / 2, 0, Math.PI); ctx.closePath(); K.fs(i % 2 ? '#F6F1E4' : '#D9A13B', LW * 0.6); }
}
// Vitrin rafındaki örnek vesikalıklar (fotoğraf: baş + omuz; ayna değil). arkadan = içeriden bakış: kartonun arkası ve ayağı.
const ORN = [[265, '#2A211C', '#9CC0D2'], [350, '#6B4A2E', '#E3C9A0'], [435, '#A39C94', '#C9D3C4'], [605, '#5A2A22', '#E9C46A'], [690, '#1F1A17', '#BFD0C8'], [775, '#4A3A30', '#E3B8A0']];
function ornekler(K, ox, arkadan) {
  const { ctx } = K, y = PEN.y + PEN.h - 4;
  for (const [x0, sac, fon] of ORN) {
    const x = ox + (arkadan ? AYNA - x0 : x0);
    if (arkadan) { K.line(x, y - 62, x + 18, y, 6, '#8C6A44'); K.rect(x - 36, y - 104, 72, 96, '#B98A56', LW * 0.5, 3); continue; }
    K.rect(x - 38, y - 106, 76, 100, '#FBF8F0', LW * 0.5, 3);
    ctx.save(); ctx.beginPath(); ctx.rect(x - 31, y - 99, 62, 86); ctx.clip();
    ctx.fillStyle = fon; ctx.fillRect(x - 31, y - 99, 62, 86);
    K.ell(x, y - 14, 30, 22, '#5A6A72', 0); K.circ(x, y - 54, 17, '#E3B48E', 0);
    ctx.beginPath(); ctx.arc(x, y - 58, 18, Math.PI, 0); ctx.closePath(); ctx.fillStyle = sac; ctx.fill();
    ctx.restore();
  }
}

// ═══════════════════════════ Mekân 1: sokak (cephe) ═══════════════════════════
function sokakArka(K) {
  const { ctx } = K;
  ctx.fillStyle = '#C9D3C4'; ctx.fillRect(-1400, -700, 1460, 2200);      // sol komşu
  ctx.fillStyle = '#EAD9B5'; ctx.fillRect(60, -700, 1280, 2200);         // stüdyo cephesi
  ctx.fillStyle = '#D9B48A'; ctx.fillRect(1340, -700, 1600, 2200);       // sağ komşu
  // üst kat: korniş ve panjurlu iki pencere (çoğu kartın ardında kalır)
  K.rect(60, 404, 1280, 26, '#D8C39A', LW * 0.7, 0);
  for (const x of [250, 800]) {
    K.rect(x, 70, 240, 290, '#F4EAD4', LW * 0.8, 4); K.rect(x + 18, 88, 204, 254, '#9FB7B0', LW * 0.6, 0); K.line(x + 120, 88, x + 120, 342, LW * 0.7);
    for (const sx of [x - 64, x + 244]) { K.rect(sx, 70, 60, 290, '#5E8A83', LW * 0.7, 3); for (let yy = 100; yy < 350; yy += 36) K.line(sx + 8, yy, sx + 52, yy, 3, '#4A6E68'); }
  }
  // su basman bandı
  K.rect(60, 1340, 1280, 160, '#C9AE7E', 0); K.line(60, 1340, 1340, 1340, LW * 0.7);
  // sol komşu: pencere ve su basmanı; sağ komşu: kapalı kepenk
  K.rect(-1400, 1340, 1460, 160, '#A9B5A6', 0); K.line(-1400, 1340, 60, 1340, LW * 0.7);
  K.rect(-330, 760, 300, 420, '#F4EAD4', LW * 0.8, 4); K.rect(-312, 778, 264, 384, '#9FB7B0', LW * 0.6, 0); K.line(-180, 778, -180, 1162, LW * 0.7); K.line(-312, 970, -48, 970, LW * 0.7);
  K.rect(1400, 760, 520, 740, '#B9BDB6', LW * 0.8, 4); for (let yy = 800; yy < 1500; yy += 44) K.line(1408, yy, 1912, yy, 3, '#8A8F8C');
  K.rect(1340, 1340, 60, 160, '#BF9C72', 0);
  // yağmur boruları (cephe sınırı)
  for (const x of [60, 1340]) { K.rect(x - 13, -700, 26, 2200, '#8A8F8C', LW * 0.7, 0); for (const yy of [300, 900, 1400]) K.rect(x - 19, yy, 38, 16, '#6E7471', LW * 0.5, 3); }
  tente(K, 150, 1180, 466, 570);
  // duvar feneri (kapının sağında)
  K.line(1196, 800, 1236, 800, 8, '#4A4F57'); K.rect(1216, 800, 44, 66, '#F1E3B0', LW * 0.6, 6); K.rect(1210, 790, 56, 14, '#4A4F57', LW * 0.5, 4);
  // kaldırım, bordür, yolun yakın şeridi (karşı kaldırım kameranın arkasında: hiçbir karede yok)
  ctx.fillStyle = '#CFC6B4'; ctx.fillRect(-1400, FL, 4400, 172);
  for (let x = -1400; x < 3000; x += 150) K.line(x, FL, x - 50, FL + 172, 3, '#B5AC98');
  K.line(-1400, FL + 86, 3000, FL + 86, 3, '#B5AC98');
  K.rect(-1400, FL + 172, 4400, 34, '#E4DDCC', LW * 0.7, 0);
  ctx.fillStyle = '#5D6A61'; ctx.fillRect(-1400, FL + 206, 4400, 900);
  for (let x = -1300; x < 3000; x += 330) K.rect(x, FL + 330, 170, 16, '#D9D4C4', 0, 4);
  K.line(-1400, FL, 3000, FL, LW);
  K.rect(KAPI.x - 26, FL - 10, KAPI.w + 52, 20, '#D8D0BE', LW * 0.7, 4);   // eşik taşı
}
// Vitrin (sokaktan): camın ardında dükkânın dibi ve Derya; cam düz tonla örtülür (parlama, yansıma yok); en üstte TERS yazı.
function vitrin(K, iceride) {
  const { ctx } = K, { x, y, w, h } = PEN;
  K.rect(x - 18, y - 18, w + 36, h + 36, '#F4EAD4', LW, 4);
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.fillStyle = '#C9B796'; ctx.fillRect(x, y, w, h);
  // dipte: lambri ve duvar rafları (makineler, albümler). Ayna ya da parlak düz panel yok.
  ctx.fillStyle = '#B8A27C'; ctx.fillRect(x, 1180, w, FL - 1180); K.line(x, 1180, x + w, 1180, 4, '#9C8862');
  for (const ry of [900, 1060]) K.rect(x + 16, ry, 252, 16, '#8C5C36', LW * 0.6, 3);
  for (const cx of [x + 62, x + 152]) { K.rect(cx - 24, 842, 20, 12, '#2B2F33', LW * 0.4, 3); K.rect(cx - 32, 852, 64, 48, '#2B2F33', LW * 0.5, 6); K.circ(cx, 877, 15, '#5A6068', LW * 0.5); K.circ(cx, 877, 6, INK, 0); }
  H.yaprak(K, x + 228, 864, 46, -0.45, '#5E8A4A'); H.yaprak(K, x + 228, 864, 52, 0.3, '#5E8A4A'); K.rect(x + 208, 862, 40, 38, '#B8643A', LW * 0.5, 4);
  [['#C2412F', 26], ['#2F7F7A', 22], ['#E2B13C', 30], ['#5A4A3A', 24], ['#9CC0D2', 26], ['#D9603F', 22], ['#34506B', 28]].reduce((ax, [c, bw]) => { K.rect(ax, 972, bw, 88, c, LW * 0.5, 3); return ax + bw + 4; }, x + 30);
  iceride?.();
  ornekler(K, 0, false);
  ctx.globalAlpha = 0.28; ctx.fillStyle = '#DCEBE6'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.restore();
  camYazisi(K, x + w / 2, true);
  K.rect(x, y, w, h, null, LW);
  K.rect(x - 28, y + h + 12, w + 56, 22, '#F4EAD4', LW * 0.8, 4);
}

// ═══════════════════════════ Mekân 2: stüdyonun içi (ox IX) ═══════════════════════════
const IC_ISIK = { ...M.ISIK.gunduz, duvar: '#D8C39A', bant: '#B79163', trim: '#F4EAD4', zemin: '#B8925E', zeminCizgi: '#9C7A4C' };
// İçeriden vitrin: cam düz parlak krem (karşı taraf seçilmez), isteğe bağlı dışarıdaki silüet, DÜZ yazı; kapı solda, kapalı.
function icArka(K, t, disari, saat) {
  const { ctx } = K, x = IX + PEN.x, { y, w, h } = PEN;
  M.oda(K, { x0: IX - 900, x1: IX + 1900, isik: IC_ISIK, duvar: 'duz', zemin: 'ahsap' });
  K.rect(x - 18, y - 18, w + 36, h + 36, '#F4EAD4', LW, 4);
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.fillStyle = '#FBF3D8'; ctx.fillRect(x, y, w, h);
  disari?.();
  ctx.restore();
  camYazisi(K, x + w / 2, false);
  ornekler(K, IX, true);
  K.rect(x, y, w, h, null, LW);
  K.rect(x - 28, y + h + 12, w + 56, 22, '#F4EAD4', LW * 0.8, 4);
  const G = kapiGeo(0, 1, KAPI_IC);
  kapiKasa(K, G, '#8A7556'); kapiKanat(K, G, { cam: '#FBF3D8' });
  M.duvarSaati(K, IX + 905, 664, 40, saat + t / 3600, t);                 // döngü: saniye ibresi
  // köşede kauçuk (saksı), yerde halı
  const px = IX + 938;
  for (const [a, L] of [[-0.75, 150], [-0.3, 190], [0.2, 200], [0.68, 150], [-1.15, 110]]) H.yaprak(K, px, 1290, L, a, '#4F8A63');
  ctx.beginPath(); ctx.moveTo(px - 62, 1290); ctx.lineTo(px + 62, 1290); ctx.lineTo(px + 46, FL); ctx.lineTo(px - 46, FL); ctx.closePath(); K.fs('#E9E4D8', LW * 0.7);
  K.ell(IX + 500, 1648, 440, 88, '#C9603A', LW * 0.7); K.ell(IX + 500, 1648, 372, 64, null, 5); ctx.save(); ctx.globalAlpha = 0.55; K.ell(IX + 500, 1648, 372, 64, '#E9C46A', 0); ctx.restore(); K.ell(IX + 500, 1648, 300, 44, '#C9603A', 4);
}

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    n1: T('n1'), kampanya: T('n1:4'), ters: T('n1:6'), yazdirdi: T('n1:7'), n1s: T('n1>'),
    n2: T('n2'), sokaktan: T('n2:3'), ters2: T('n2:5'), n2s: T('n2>'),
    n3: T('n3'), bu: T('n3:1'), n3s: T('n3>'),
    dr1: T('dr1'), kalsin: T('dr1:1'), dr1s: T('dr1>'),
    n4: T('n4'), geldi: T('n4:5'), dordu: T('n4:6'), n4s: T('n4>'),
    n5: T('n5'), hicbiri: T('n5:0'), yine: T('n5:4'), hepsi: T('n5:6'), duz: T('n5:8'), n5s: T('n5>'),
    n6: T('n6'), n6s: T('n6>'), d4: T('d4'), d4s: T('d4>'),
  };
  // Kesmeler. 'sokak' kesmesi n2 altyazısının ikinci parçasıyla aynı anda (split: n2 → "sokaktan bakınca ters.")
  tm.kes = { ic: tm.n2 - 0.25, sokak: tm.sokaktan - 0.04, musteri: tm.n4 - 0.35, ic2: tm.n5 - 0.3, soru: tm.n6 - 0.3 };
  tm.dYuru = tm.bu + 0.3;                       // Derya camın ardında kapıya yürür
  tm.kapiAc = tm.dr1 - 0.5;                     // kapıyı açar, eşikte cevap verir
  tm.kay = tm.dr1 - 0.8;                        // kamera Derya'yı izleyip sağa kayar (yay 170/26)
  const NH = H.eklem(NC, H.kisi(NC, { x: X.necmiSoru, s: SC[NC] }), 'head');
  const KAM = {
    acilis: [1.1, 620, 930],                    // sokak: Necmi + vitrin + kapı; yazının üstü ekranda y ≈ 625
    genis: [1.0, 650, 870],                     // Necmi, vitrin, eşikte Derya: iki yüz de x 78–992 içinde
    ic: [1.12, IX + 520, 951],
    sokak: [1.2, 520, 930],
    ic2: [0.96, IX + 520, 951],                 // dört müşteri + üstlerinde düz yazı; iki yanda ≥ 45 px pay
    soru: [1.14, 520, 889],                     // yazının üstü ekranda y ≈ 665 (sayaç hapının altında kalır)
    buldum: kam(NH, [540, 880], 1.4),
  };
  const film = H.sahneler([
    { id: 'acilis', t0: 0, cam: [[0, ...KAM.acilis]] },
    { id: 'ic', t0: tm.kes.ic, yer: 'ic', cam: [[0, ...KAM.ic]] },
    { id: 'sokak', t0: tm.kes.sokak, cam: [[0, ...KAM.sokak], [tm.kay, ...KAM.genis]] },
    { id: 'musteri', t0: tm.kes.musteri, cam: [[0, KAM.genis[0] * Math.exp(DRIFT * (tm.kes.musteri - tm.kay)), KAM.genis[1], KAM.genis[2]]] },
    { id: 'ic2', t0: tm.kes.ic2, yer: 'ic', cam: [[0, ...KAM.ic2]] },
    { id: 'soru', t0: tm.kes.soru, cam: [[0, ...KAM.soru]] },                  // sayaç bu planın devamı: kesme yok
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...KAM.buldum]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/zoom|aynı hedef|sert kesme sayısı/.test(w)) console.error('sahne uyarısı: ' + w);
  // Konuşan eşlemesi (dudak): anlatım satırlarında (Necmi'nin sesi, sahne dışı) kimsenin dudağı oynamaz; Derya yan karakter
  const ANLATIM = new Set(['n1', 'n2', 'n4', 'n5']);
  const KIM = { dr1: DR };
  const tlD = { ...tl, lines: tl.lines.filter(l => !ANLATIM.has(l.id)).map(l => KIM[l.id] ? { ...l, who: KIM[l.id] } : l) };
  // Altyazı: balon kesmeden önce söner (n2 hariç: kesme parçanın değiştiği andadır); anlatım balonu kuyruksuz
  const kesL = film.kesmeler;
  const tlS = { ...tl, lines: tl.lines.map(l => { const k = l.id === 'n2' ? null : kesL.find(c => c > l.t0 + 0.1 && c < l.t1 + 0.35); const w = KIM[l.id] ? { ...l, who: KIM[l.id] } : ANLATIM.has(l.id) ? { ...l, who: 'anlatici' } : l; return k ? { ...w, t1: Math.min(l.t1, k - 0.32) } : w; }) };
  return { tm, film, tlD, tlS, tlA: { ...tl, lines: [] }, KAM };
}

// ═══════════════════════════ draw ═══════════════════════════
const DRIFT = 0.006;
function itme(cam, u, z, ax, ay) {
  const z0 = cam.zoom, z1 = z0 * (1 + z * u), wx = cam.cx + (ax - 540) / z0, wy = cam.cy + (ay - 960) / z0;
  cam.zoom = z1; cam.cx = wx - (ax - 540) / z1; cam.cy = wy - (ay - 960) / z1;
}
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: DRIFT,
  kamera(cam, t, B) {
    const { tm } = S;
    if (B.sc.id === 'soru') itme(cam, clamp01((t - tm.cd0) / 10), 0.07, 540, 900);       // sayaç: son planın devamı, doğrusal itme
    if (B.sc.id === 'buldum') itme(cam, clamp01((t - tm.buldum) / 10), 0.1, 540, 900);
  },
  dunya(K, t, B) { if (B.sc.yer === 'ic') icSahne(K, t, S, B); else sokakSahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    H.zamanHapi(K, t, tm.kes.musteri + 0.2, tm.kes.musteri + 2.3, 'İLK GÜN', { y: B.top + 64, saat: 9.5 });
    if (t < tm.end) H.altyazi(K, S.tlS, t, B.cam, B.heads, { y: 1330, split: { n1: 4, n2: 3 } });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
  kuyruksuz: () => false,
});

// ——— Sokak: açılış, "ters olmuş", kapıda Derya, müşteriler, soru + sayaç, buldum ———
function sokakSahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tlD, { ctx } = K, sD = SC[DR];
  sokakArka(K);
  const daire = (cx, cy) => { const a = TAU * t / 1.15; return [cx + 14 * Math.cos(a), cy + 46 * Math.sin(a)]; };   // cam silme döngüsü: aşağı yukarı, dar elips
  // ——— Derya (camın ardında ya da eşikte) ———
  let dp = null, bez = null, bezEl = 'L', kapida = false, yuruyor = false, camda = false;   // camda: bez cama basılı (elin önünde çizilir)
  const dO = { heads };
  if (id === 'acilis') {
    dp = H.kisi(DR, { x: X.deryaCam, s: sD, ...POZ.dur, expr: IF.sevimli, head: { tilt: 0, look: [-0.5, 0.08] } });
    const sil = 1 - W(t, tm.yazdirdi + 0.1, 0.4);
    bez = kar(H.elYeri(DR, dp, 'L', 'asagi'), daire(545, 1045), sil); dO.L = [bez, 1, 'B']; camda = sil > 0.5;
    if (sil < 0.5) { dp.expr = IF.tatli; dp.head.look = [-0.35, 0.02]; H.onayla(dp, t, tm.yazdirdi + 0.45, 1, 0.4); }
  }
  const acik = id === 'sokak' ? ease.enter(seg(t, tm.kapiAc, 0.38)) : id === 'musteri' ? 1 : 0;
  const G = kapiGeo(acik);
  if (id === 'sokak') {
    if (t < tm.dYuru) {
      dp = H.kisi(DR, { x: X.deryaCam, s: sD, ...POZ.dur, expr: t > tm.n3 + 0.3 ? IF.merak : IF.sevimli, head: { tilt: 0, look: [-0.65, 0.02] } });
      bez = H.elYeri(DR, dp, 'L', 'asagi'); dO.L = [bez, 1, 'B'];
    } else if (t < tm.kapiAc) { dp = H.yuru(DR, t, { t0: tm.dYuru, x0: X.deryaCam, x1: X.deryaKapi, hiz: 340, s: sD, poz: { expr: IF.sevimli } }); yuruyor = true; }
    else {   // eşikte: sağ eli kanadın kenarında, "kalsın"da sol eliyle küçük bir boş ver
      kapida = true;
      dp = H.kisi(DR, { x: X.deryaKapi, s: sD, ...POZ.dur, expr: IF.tatli, head: { tilt: -4 * pIn(t, tm.dr1, tm.dr1s + 0.3), look: [-0.7, 0.02] } });
      dO.R = [[G.xf - 2, 1215], clamp01((acik - 0.3) / 0.5), 'B'];
      const sav = pIn(t, tm.kalsin - 0.1, tm.dr1s + 0.15, 0.24);
      if (sav > 0.01) dO.L = [[dp.x - 0.36 * sD + 9 * Math.sin(TAU * (t - tm.kalsin) / 0.5), dp.y - 1.42 * sD], sav, 'B'];
      if (t > tm.dr1s + 0.1) H.onayla(dp, t, tm.dr1s + 0.12, 1, 0.36);
    }
  }
  if (id === 'musteri') {
    dp = H.kisi(DR, { x: X.deryaSel, s: sD, ...POZ.dur, expr: IF.tatli, head: { tilt: 0, look: kar([-0.5, 0.02], [0.6, 0.02], W(t, tm.geldi + 0.2, 0.5)) } });
    const sal = pIn(t, tm.kes.musteri + 0.5, tm.geldi + 0.4, 0.3);        // gelenlere el sallar
    if (sal > 0.01) { const a = H.elYeri(DR, dp, 'R', 'yukari'); dO.R = [[a[0] + 16 * Math.sin(TAU * t / 0.62), a[1]], sal, 'B']; }
  }
  if (id === 'soru' || id === 'buldum') {
    dp = H.kisi(DR, { x: X.deryaSoru, s: sD, ...POZ.dur, expr: IF.sevimli, head: { tilt: 0, look: [0.5, 0.08] } });
    bezEl = 'R'; camda = id === 'soru'; bez = camda ? daire(455, 1045) : H.elYeri(DR, dp, 'R', 'asagi'); dO.R = [bez, 1, 'B'];
    if (id === 'buldum') { dp.expr = IF.tatli; dp.head.look = [0.7, 0]; }
  }
  const deryaCiz = () => {
    const d = oyna(K, t, tl, DR, dp, dO);
    if (yuruyor) { bezCiz(K, d.handR); d.tut('R'); return d; }
    boyunMakinesi(K, dp);
    if (bez) { bezCiz(K, bez); if (!camda) d.tut(bezEl); }
    return d;
  };
  vitrin(K, dp && !kapida ? deryaCiz : null);
  // ——— kapı ———
  kapiKasa(K, G, '#8A7556');
  const dK = kapida ? deryaCiz() : null;
  kapiKanat(K, G);
  if (dK) { if (acik > 0.75) dK.tut('R'); if (dO.L && dO.L[1] > 0.5) dK.parmak('L', 4, { yon: -Math.PI / 2 - 0.25, ac: 0.3 }); }

  // ——— Necmi ———
  let np = null, isr = null; const nO = { heads };
  if (id === 'acilis') {   // yazıyı okumaya çalışır: baş bir sağa, bir sola, "ters"te yine sağa; el çeneye
    const tilt = 13 * W(t, 0.15, 0.42) - 26 * W(t, 1.95, 0.45) + 29 * W(t, tm.ters - 0.12, 0.4);
    np = H.kisi(NC, { x: X.necmi, s: SC[NC], ...POZ.dur, expr: t < tm.ters - 0.1 ? IF.merak : IF.kuskulu, head: { tilt, look: [0.3, -0.5] } });
    np.armR = kol(POZ.dur.armR, POZ.dusun.armR, W(t, tm.kampanya - 0.1, 0.36));
  }
  if (id === 'sokak') {
    const don = W(t, tm.n3 - 0.18, 0.3);                                  // yazıdan Derya'ya döner
    np = H.kisi(NC, { x: X.necmi, s: SC[NC], ...POZ.dur, expr: t < tm.n3 - 0.1 ? IF.kuskulu : IF.israr, head: { tilt: (16 - 30 * W(t, tm.ters2 - 0.1, 0.4)) * (1 - don), look: kar([0.3, -0.5], [0.7, -0.04], don) } });
    np.armR = kol(POZ.dusun.armR, POZ.dur.armR, W(t, tm.n3 - 0.3, 0.3));
    const g = pIn(t, tm.bu - 0.12, tm.n3s + 0.45, 0.28, 0.35);            // "bu yazı": yazıyı gösterir
    if (g > 0.01) { nO.R = [H.elYeri(NC, np, 'R', 'yukari'), g, 'B']; if (g > 0.6) isr = [430, 770]; }
    if (t > tm.dYuru + 0.2) np.head.look = kar([0.7, -0.04], [0.85, 0], W(t, tm.dYuru + 0.2, 0.5));
    H.omuzSilk(np, t, tm.dr1s - 0.05, 0.45);
  }
  if (id === 'soru') {
    const u = t - tm.cd0;
    np = H.kisi(NC, { x: X.necmiSoru, s: SC[NC], ...POZ.dur, expr: t < tm.cd0 ? IF.merak : IF.dusun, head: { tilt: 0, look: [0, 0.03] } });
    np.armR = kol(POZ.dur.armR, POZ.dusun.armR, W(t, tm.cd0 - 0.05, 0.4));
    const g = pIn(t, tm.n6 + 0.05, tm.n6s + 0.2, 0.3);                    // kameraya sorar: avuçlar açık
    if (g > 0.01) { const y = np.y - 1.3 * np.s; nO.L = [[np.x - 0.62 * np.s, y], g, 'B']; nO.R = [[np.x + 0.62 * np.s, y], g, 'B']; }
    if (u > 0) {   // sayaç: düşünür; iki kez başını eğip yazıya bakar (bir sağa, bir sola)
      const up1 = pIn(t, tm.cd0 + 3.0, tm.cd0 + 4.5, 0.4), up2 = pIn(t, tm.cd0 + 6.7, tm.cd0 + 8.2, 0.4);
      np.head.look = kar([0.22 * Math.sin(TAU * u / 3.9), 0.1], [up1 > up2 ? -0.25 : 0.2, -0.5], Math.max(up1, up2));
      np.head.tilt = 12 * up1 - 12 * up2;
    }
  }
  if (id === 'buldum') {
    np = H.kisi(NC, { x: X.necmiSoru, s: SC[NC], ...POZ.dur, expr: IF.gulus, head: { tilt: 0, look: [0, 0.02] } });
    np.armR = kol(POZ.yukari.armR, POZ.dur.armR, W(t, tm.d4 - 0.3, 0.4));
    np.y -= H.buldumHop(t, tm.buldum);
  }
  // ——— müşteriler: kaldırım boyunca soldan gelir, yazının önünden durmadan geçer, açık kanadın ardında kaybolur ———
  if (id === 'musteri') {
    const v = 300;
    for (let i = 3; i >= 0; i--) {
      const k = MU[i], geri = 3 + [0, 0.17, 0.33, 0.09][i];              // adım fazları ayrışsın (aynı anda aynı ayak değil)
      const p = H.yuru(k, t, { t0: tm.kes.musteri - geri, x0: 250 - i * 230 - v * geri, x1: 1700, hiz: v, s: SC[k], poz: { expr: IF.sevimli } });
      if (p.x > G.xf + 110) continue;
      ctx.save(); ctx.beginPath(); ctx.rect(-6000, -4000, 6000 + G.xf, 9000); ctx.clip();
      oyna(K, t, null, k, p, {});
      ctx.restore();
    }
  }
  if (np) {
    const n = oyna(K, t, tl, NC, np, nO);
    if (isr) n.isaret('R', isr);
    if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem(NC, np, 'head'), { son: tm.proof, k: np.s / 245 });
  }
  guvercinler(K, t, [[250, 1612, 0, 1], [800, 1640, 0.37, -1], [905, 1606, 0.71, 1]]);   // döngü
}

// ——— İçerisi: "içeriden düz okunuyor" (Derya) ve müşterilerle Necmi ———
function icSahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tlD;
  if (id === 'ic') {
    // dışarıda yalnız Necmi'nin düz silüeti (sokaktaki yerinin aynası; başı eğik, eli çenesinde)
    const sp = H.kisi(NC, { x: IX + AYNA - X.necmi, s: SC[NC], ...POZ.dur, head: { tilt: -16, look: [-0.3, -0.5] } });
    sp.armL = { ...POZ.dusun.armR }; sp.blink = 0;
    icArka(K, t, () => H.lekele(K, K2 => H.drawChar(K2.ctx, NC, sp, t), '#DCCFA8', 1), 16.2);
    const dp = H.kisi(DR, { x: IX + AYNA - X.deryaCam, s: SC[DR], ...POZ.dur, expr: IF.tatli, head: { tilt: 3, look: [0.12, 0.02] } });
    const g = W(t, tm.kes.ic + 0.08, 0.3), bez = H.elYeri(DR, dp, 'L', 'asagi');
    H.onayla(dp, t, tm.kes.ic + 0.75, 1, 0.4);
    const d = oyna(K, t, tl, DR, dp, { heads, R: [H.elYeri(DR, dp, 'R', 'yukari'), g, 'B'], L: [bez, 1, 'B'] });
    boyunMakinesi(K, dp); bezCiz(K, bez); d.tut('L');
    if (g > 0.6) d.isaret('R', [IX + 520, 780]);
    return;
  }
  icArka(K, t, null, 10.2);
  // ——— dört müşteri kameraya karşı, yazı arkalarında (düz). "okumamıştı" → baş iki yana; "yine de" → ikişer ikişer birbirine
  //     bakar; "hepsi … düz görmüştü" → sırayla baş sallar. Kimse bir yeri göstermez, kimse dönüp yazıya bakmaz. ———
  const gir = W(t, tm.kes.ic2 + 0.12, 0.4);
  MU.forEach((k, i) => {
    const p = H.kisi(k, { x: IC2.m[i], s: SC[k], ...POZ.dur, expr: IF.notr, head: { tilt: 0, look: [-0.5 * (1 - gir), 0.02] } });
    const a = tm.hicbiri + 0.25 + i * 0.07, sal = pIn(t, a, a + 1.1, 0.12, 0.2), sn = Math.sin(TAU * (t - a) / 0.5) * sal;
    p.lean = 2.6 * sn; p.head.tilt = -4 * sn; p.head.look[0] += 0.6 * sn;
    p.head.look[0] += (i % 2 ? -0.7 : 0.7) * pIn(t, tm.yine - 0.12, tm.hepsi - 0.02, 0.24, 0.2);
    const b = tm.hepsi + i * 0.16;
    if (t > b - 0.05) { p.expr = IF.gulus; H.onayla(p, t, b, 2, 0.34); }
    oyna(K, t, null, k, p, {});
  });
}
