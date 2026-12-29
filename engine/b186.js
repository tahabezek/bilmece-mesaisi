// Bölüm 186 · SOKAKTAN OKUNMAYAN KAMPANYA · v6, yeni tarz (29 Ara 2026, hikayeler/bolum_186_v6.md).
// İPUCU SÖYLENMEZ: akşam gelen dört müşterinin dördü de yeni tıraşlı (kısa ense, tıraş çizgisi, omuzda saç kırpığı; biri
// yakasını silkeler). Hiçbir replik, yazı, yakın plan ya da işaret bunu göstermez; plan geniştir, dördü tek tek geçer.
// GÖSTERİLMEZ: karşı kaldırım, berber, ayna, makas, berber direği, yansıma. Sokak planlarında kamera hep cepheye bakar;
// iç planda cam düz krem, dışarıda yalnız Necmi Bey'in düz silüeti.
// GÖRSEL MANTIK: cam yazısı tek fonksiyon (camYazisi). Sokaktan ctx.scale(-1, 1) ile gerçek ayna görüntüsü, içeriden düz.
// İki mekân birbirinin aynası (sokak x ↔ iç AYNA − x). Derya ve dört müşteri yan karakterdir (b186_ önekli kartlar).
// Sade: düz renk, tek kontur; geçiş, parlama, yansıma yok. Her kare t'nin saf fonksiyonudur.
import * as H from './hikaye.js';
import { kisi, IF, mixE, pIn, W } from './parca.js';
import { talkAt, captionAt, wrap } from './sahne.js';
const { lerp, seg, ease, clamp01, INK, LW, spring } = H, TAU = Math.PI * 2, D2R = Math.PI / 180;

for (const k of ['hikmet', 'defne', 'necmi', 'genc']) H.CARDS[k].yeni = true;   // yeni karakter çizimi (kadro2.js); türeyen kartlar da alır

// ═══════════ Kartlar (eski sürümden taşındı; dondurulmuş) ═══════════
const NC = 'necmi', DR = 'b186_derya', MU = ['b186_m1', 'b186_m2', 'b186_m3', 'b186_m4'];
if (!H.CARDS[DR]) {
  const d = H.CARDS.defne, g = H.CARDS.genc, hk = H.CARDS.hikmet, nc = H.CARDS.necmi;
  // Derya · genç fotoğrafçı: koyu topuz (sarı toka), petrol gömlek, boynunda fotoğraf makinesi. Baş 0,88 × 0,98.
  H.CARDS[DR] = { ...d, key: DR, name: 'Derya', role: 'fotoğrafçı (yan karakter)', seed: 1860, head: { w: 0.88, h: 0.98, ear: 0.11 },
    torso: { ...d.torso, color: '#2F7F7A', shade: '#256763' }, arm: { ...d.arm, color: '#2F7F7A', shade: '#256763' }, leg: { ...d.leg, color: '#3A3F48', shade: '#2D3138' },
    shoe: { ...d.shoe, color: '#E9E4D8' }, skin: '#EBBE98', skinShade: '#D2A27C', hair: '#2B211C', features: ['bun', 'lashes', 'cardigan'] };
  // Dört müşteri (sessiz): hepsi kısa, yana taranmış saç, bıyıksız. Ayrım: boy, gövde, renk.
  H.CARDS[MU[0]] = { ...g, key: MU[0], name: 'Müşteri 1', seed: 1861, torso: { ...g.torso, color: '#C9B89A', shade: '#B0A083' }, arm: { ...g.arm, color: '#C9B89A', shade: '#B0A083' },
    leg: { ...g.leg, color: '#2E3A48', shade: '#232D38' }, shoe: { ...g.shoe, color: '#2A1E17' }, hair: '#2A211C', features: ['suit', 'tie', 'hairSlick'] };
  H.CARDS[MU[1]] = { ...hk, key: MU[1], name: 'Müşteri 2', seed: 1862, head: { w: 0.92, h: 1.0, ear: 0.12 }, torso: { ...hk.torso, belly: 0.1, color: '#9CC0D2', shade: '#80A6BA' },
    arm: { ...hk.arm, color: '#9CC0D2', shade: '#80A6BA' }, leg: { ...hk.leg, color: '#5A4A3A', shade: '#463A2D' }, hair: '#4A3A30', eyes: { gap: 0.33, w: 0.18, h: 0.21, y: 0.04 }, features: ['hairSlick', 'cardigan'] };
  H.CARDS[MU[2]] = { ...g, key: MU[2], name: 'Müşteri 3', seed: 1863, head: { w: 0.88, h: 0.98, ear: 0.12 }, torso: { ...g.torso, len: 0.88, color: '#E6DCC6', shade: '#CFC4AC' },
    arm: { ...g.arm, color: '#E6DCC6', shade: '#CFC4AC' }, leg: { ...g.leg, color: '#4A4F57', shade: '#383C42' }, shoe: { ...g.shoe, color: '#3A2A20' }, skin: '#EFC4A0', skinShade: '#D7A882', hair: '#6B4A2E', features: ['hairSlick', 'glassesRect'] };
  H.CARDS[MU[3]] = { ...nc, key: MU[3], name: 'Müşteri 4', seed: 1864, head: { w: 0.9, h: 1.0, ear: 0.12 }, neck: 0.07, stance: { knee: 0 }, torso: { ...nc.torso, belly: 0.04, color: '#EDCB74', shade: '#D3B05A' },
    arm: { ...nc.arm, color: '#EDCB74', shade: '#D3B05A' }, leg: { ...nc.leg, color: '#2E4057', shade: '#243346' }, shoe: { ...nc.shoe, color: '#E9E4D8' }, skin: '#C98F66', skinShade: '#AF774F', hair: '#1F1A17',
    eyes: { gap: 0.33, w: 0.18, h: 0.21, y: 0.04 }, features: ['hairSlick', 'cardigan'] };
}
const SC = { [NC]: 235, [DR]: 240, [MU[0]]: 236, [MU[1]]: 230, [MU[2]]: 232, [MU[3]]: 238 };

// ═══════════ Ölçüler ve renk ═══════════
const FL = 1500, YK = 1560, IX = 4000, AYNA = 860;
const PEN = { x: 90, y: 540, w: 680, h: 750 }, KAPI = { x: 830, y: 700, w: 240, h: 800 };
const KOYU = '#17241E', KREM = '#FFF3D6', HARDAL = '#E9B44C', KIREMIT = '#B5533A', YESIL = '#2F5D4A';
const TATLI = { brow: 0.05, browTilt: -0.12, eye: 1.0, pupil: 1, curve: 0.5, open: 0, w: 1.0 };   // Derya: kirpikle kızgın okunmasın (eski sürümden)
const RENK = { necmi: '#DDE3A8', defne: '#A9E4DA' };   // altyazı: konuşanın rengi (defne sesi = Derya)
const GUN = { duvar: '#B7C6B5', bant: '#98AB98', cam: '#F6ECCB', kaldirim: '#D3CCBB', derz: '#B9B19E', yol: '#5D6A61', ic: '#7B6A50', dog: YESIL, tabela: KIREMIT, yazi: '#B8322A' };
const AKS = { duvar: '#5F7480', bant: '#4E626D', cam: '#FBE6A6', kaldirim: '#8F958F', derz: '#7B817B', yol: '#3F4B4A', ic: '#F1D58A', dog: '#234638', tabela: '#9C4631', yazi: '#B8322A' };
const kam = (c, z, x, y) => { c.translate(540, 960); c.scale(z, z); c.translate(-x, -y); };

// Cam yazısı: çıkartma camın iç yüzünde. ters → sokaktan bakış (glifler gerçekten aynalanır), düz → içeriden bakış.
const YAZI = [['vesikalık', 690, 112], ['yarı fiyatına', 792, 80]];
function camYazisi(K, cx, ters, renk) {
  const c = K.ctx; c.save(); c.translate(cx, 0); if (ters) c.scale(-1, 1);
  for (const [s, y, b] of YAZI) { const m = K.up(s); c.font = `900 ${b}px Rubik`; K.text(m, 0, y, Math.min(b, Math.floor(b * 600 / c.measureText(m).width)), renk, 900); }
  c.restore();
}
function kapiGeo(acik) { const { x, y, w, h } = KAPI, a = clamp01(acik) * 82 * D2R, lw = w * Math.cos(a), sk = Math.sin(a); return { x, y, w, h, lw, sk, xh: x, xf: x + lw }; }   // menteşe solda, kanat sokağa açılır
function kapiKanat(K, G, P) {
  const { y, h, xh, xf, lw, sk } = G, q = u => xh + lw * u;
  K.poly([[xh, y], [xf, y - 26 * sk], [xf, y + h + 20 * sk], [xh, y + h]], P.dog, LW);
  if (lw > 60) { K.poly([[q(0.14), y + h * 0.07], [q(0.86), y + h * 0.07], [q(0.86), y + h * 0.5], [q(0.14), y + h * 0.5]], P.cam, LW * 0.8); K.circ(q(0.84), y + h * 0.58, 14, HARDAL, LW * 0.8); }
}
function guvercinler(K, t, list) {
  for (const [x, y, ph, f] of list) { const g = Math.max(0, Math.sin(TAU * (t * 0.9 + ph))) ** 2, c = K.ctx; c.save(); c.translate(x, y); c.scale(f, 1);
    K.ell(0, -20, 30, 18, '#8C9599', LW * 0.6); K.poly([[-26, -22], [-46, -30], [-40, -14]], '#6E777B', 3); const hx = 26 + 6 * g, hy = -34 + 22 * g;
    K.line(14, -26, hx, hy, 10, '#8C9599'); K.circ(hx, hy, 11, '#7C8589', LW * 0.5); K.poly([[hx + 9, hy - 2], [hx + 18, hy + 2], [hx + 9, hy + 5]], '#D9A55A', 0); K.line(-4, -4, -6, 4, 3, '#C9603A'); K.line(6, -4, 8, 4, 3, '#C9603A'); c.restore(); }
}
function boyunMakinesi(K, p) {   // Derya'nın tuhaflığı (yalnız önden); mercek düz koyu
  const n = H.eklem(DR, p, 'neck'), s = p.s, cx = n[0], cy = n[1] + 0.52 * s;
  K.line(n[0] - 0.15 * s, n[1] + 0.05 * s, cx - 0.14 * s, cy - 0.08 * s, 5, '#3A2A20'); K.line(n[0] + 0.15 * s, n[1] + 0.05 * s, cx + 0.14 * s, cy - 0.08 * s, 5, '#3A2A20');
  K.rect(cx - 0.11 * s, cy - 0.15 * s, 0.12 * s, 0.07 * s, '#2B2F33', LW * 0.5, 3); K.rect(cx - 0.19 * s, cy - 0.1 * s, 0.38 * s, 0.23 * s, '#2B2F33', LW * 0.6, 6);
  K.circ(cx + 0.02 * s, cy + 0.015 * s, 0.075 * s, '#5A6068', LW * 0.5); K.circ(cx + 0.02 * s, cy + 0.015 * s, 0.032 * s, INK, 0);
}

// ═══════════ Sokak: cephe ═══════════
// icerde(K): camın ardında çizilecekler (pencereye kırpılır); kapida(K): açık kapı boşluğunda duran kişi
function cephe(K, t, P, { acik = 0, icerde = null, kapida = null } = {}) {
  const c = K.ctx, { x, y, w, h } = PEN, G = kapiGeo(acik);
  c.fillStyle = P.duvar; c.fillRect(-1500, -900, 4200, 2400); K.rect(-1500, 1350, 4200, 150, P.bant, 0); K.line(-1500, 1350, 2700, 1350, LW * 0.7);
  K.rect(-1500, 380, 4200, 44, P.dog, LW * 0.8);                                         // saçak bandı
  // vitrin
  K.rect(x - 22, y - 22, w + 44, h + 44, P.dog, LW, 6); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = P.cam; c.fillRect(x, y, w, h);
  if (icerde) { icerde(K); c.globalAlpha = 0.3; c.fillStyle = P.cam; c.fillRect(x, y, w, h); c.globalAlpha = 1; } c.restore();
  camYazisi(K, x + w / 2, true, P.yazi); K.rect(x, y, w, h, null, LW); K.rect(x - 34, y + h + 16, w + 68, 26, P.dog, LW * 0.8, 5);
  // tabela ve kapı
  K.rect(850, 560, 240, 112, P.tabela, LW, 12); K.text('FOTO', 970, 641, 70, KREM, 900);
  K.rect(G.x - 20, G.y - 20, G.w + 40, G.h + 20, P.dog, LW, 4); K.rect(G.x, G.y, G.w, G.h, acik > 0.02 ? P.ic : P.dog, LW * 0.8);
  if (kapida) { c.save(); c.beginPath(); c.rect(G.x, G.y, G.w, G.h); c.clip(); kapida(K); c.restore(); }
  // kaldırım ve yol (karşı kaldırım kameranın arkasında: hiçbir karede yok)
  c.fillStyle = P.kaldirim; c.fillRect(-1500, FL, 4200, 230); for (let i = -6; i < 12; i++) K.line(i * 230, FL, i * 230 - 60, FL + 230, 3, P.derz);
  K.rect(-1500, FL + 230, 4200, 30, P.derz, LW * 0.6); c.fillStyle = P.yol; c.fillRect(-1500, FL + 260, 4200, 1200); K.line(-1500, FL, 2700, FL, LW);
  return G;
}
// ═══════════ İçerisi (ox IX): cam düz krem, karşı taraf seçilmez ═══════════
function icerisi(K, t, disari) {
  const c = K.ctx, x = IX + PEN.x, { y, w, h } = PEN;
  c.fillStyle = '#C8785A'; c.fillRect(IX - 1500, -900, 4200, 2400); K.rect(IX - 1500, 1350, 4200, 150, '#A85E44', 0); K.line(IX - 1500, 1350, IX + 2700, 1350, LW * 0.7);
  K.rect(x - 22, y - 22, w + 44, h + 44, YESIL, LW, 6); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = '#FBF3D8'; c.fillRect(x, y, w, h); disari?.(); c.restore();
  camYazisi(K, x + w / 2, false, GUN.yazi); K.rect(x, y, w, h, null, LW); K.rect(x - 34, y + h + 16, w + 68, 26, YESIL, LW * 0.8, 5);
  c.fillStyle = '#8C5C36'; c.fillRect(IX - 1500, FL, 4200, 1500); for (let i = -6; i < 12; i++) K.line(IX + i * 230, FL, IX + i * 230 - 120, FL + 600, 3, '#75492A'); K.line(IX - 1500, FL, IX + 2700, FL, LW);
}

// ═══════════ İpucu: yeni tıraş (yalnız yandan görünüşte, karakterin üstüne) ═══════════
function tiras(K, key, p) {
  const c = K.ctx, cd = H.CARDS[key], hd = H.eklem(key, p, 'head'), w = cd.head.w / 2 * 1.05, h = cd.head.h / 2, lw = cd.line;
  const kafa = () => { c.beginPath(); c.moveTo(w * 0.15, -h); c.bezierCurveTo(w * 0.85, -h, w * 1.02, -h * 0.4, w * 0.98, 0); c.quadraticCurveTo(w * 1.18, h * 0.12, w, h * 0.26); c.quadraticCurveTo(w * 0.98, h * 0.75, w * 0.4, h * 0.95); c.quadraticCurveTo(-w * 0.2, h * 1.05, -w * 0.55, h * 0.7); c.bezierCurveTo(-w * 1.15, h * 0.3, -w * 1.15, -h, w * 0.15, -h); };
  c.save(); c.translate(hd[0], hd[1]); c.scale(p.s * (p.facing || 1), p.s); c.rotate((p.head.tilt || 0) * D2R); c.lineCap = 'round'; c.lineJoin = 'round';
  c.save(); kafa(); c.clip(); K.path([[-w * 1.3, -h * 0.4], [w * 0.12, -h * 0.4], [w * 0.12, -h * 0.12], [-w * 0.5, -h * 0.12], [-w * 0.5, h * 0.5], [-w * 1.3, h * 0.66]]);
  c.fillStyle = H.mixHex(cd.skin, cd.hair, 0.36); c.fill(); c.restore();
  c.strokeStyle = INK; c.lineWidth = lw; c.beginPath(); c.moveTo(-w * 1.02, -h * 0.4); c.lineTo(w * 0.12, -h * 0.4); c.stroke();   // yeni saç çizgisi: yanlar ve ense kısa
  c.beginPath(); let ilk = true; for (let u = 0; u <= 1; u += 0.02) { const a = 1 - u, bx = a * a * a * -0.55 + 3 * a * a * u * -1.15 + 3 * a * u * u * -1.15 + u * u * u * 0.15, by = a * a * a * 0.7 + 3 * a * a * u * 0.3 + 3 * a * u * u * -1 + u * u * u * -1; if (by > 0.68 || by < -0.42) continue; ilk ? c.moveTo(bx * w, by * h) : c.lineTo(bx * w, by * h); ilk = false; } c.stroke();
  c.restore();
}
const KIRPIK = [[-0.13, 0.06, 0.5], [0.03, 0.09, 2.2], [-0.05, 0.17, 1.2], [0.11, 0.16, 2.9], [-0.16, 0.2, 0.2], [0.15, 0.25, 1.7], [0.0, 0.28, 0.9], [-0.1, 0.31, 2.5], [0.08, 0.36, 0.3]];   // omuz ve yakadaki kırpıklar: [dx, dy (boyna göre, U), açı]
const cizik = (K, x, y, a, r) => K.line(x - Math.cos(a) * 14, y - Math.sin(a) * 14, x + Math.cos(a) * 14, y + Math.sin(a) * 14, 9, r);
function kirpik(K, key, p, n = 9) { const b = H.eklem(key, p, 'neck'), s = p.s, f = p.facing || 1; KIRPIK.slice(0, n).forEach(([dx, dy, a]) => cizik(K, b[0] + f * dx * s, b[1] + dy * s, a, H.CARDS[key].hair)); }
function enseBandi(K, key, p) {   // yakada kalmış beyaz kâğıt şerit
  const b = H.eklem(key, p, 'neck'), s = p.s, f = p.facing || 1; K.poly([[b[0] - f * 0.13 * s, b[1] - 0.03 * s], [b[0] - f * 0.3 * s, b[1] + 0.07 * s], [b[0] - f * 0.24 * s, b[1] + 0.12 * s], [b[0] - f * 0.08 * s, b[1] + 0.03 * s]], '#FBF8F0', LW * 0.7);
  K.rect(b[0] - 0.18 * s, b[1] - 0.085 * s, 0.36 * s, 0.1 * s, '#FBF8F0', LW * 0.7, 7);
}

// ═══════════ build ═══════════
const ARA = 1.9, HIZ = 150, KX = 950;   // müşteri aralığı (sn), yürüyüş hızı, kapıdaki x
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), P0 = T('c2>') + 0.3;
  return { T, tl, ep, p2: T('dr1') - 0.04, p3: T('c2') - 0.04, P0, p5: T('q1') - 0.04, cd, cd0: cd - (ep.cdSure || 10), buldum: T('d3'), son: T('d6>') + 0.095, gir: [0, 1, 2, 3].map(i => P0 + 2.1 + ARA * i) };
}
function kart(K, s, t, a, b = 54) {
  const c = K.ctx, u = 0.8 + 0.2 * spring(t - a, 320, 30); c.save(); c.translate(505, 335); c.scale(u, u); c.font = `800 ${b}px Rubik`; const w = c.measureText(s).width + 70;
  c.beginPath(); c.roundRect(-w / 2, -48, w, 96, 48); c.fillStyle = KOYU; c.fill(); K.text(s, 0, b * 0.35, b, KREM, 800); c.restore();
}
const BOLUK = { dr2: [0, 3], q1: [0, 2] };   // altyazı parçaları: kelimenin ölçülmüş anında değişir
function parca(q, t) {
  const B = BOLUK[q.line.id]; if (!B) return q; const w = q.line.words, kel = q.line.text.split(' '); let k = 0; while (k + 1 < B.length && t >= w[B[k + 1]].t0 - 0.04) k++;
  const a = k ? w[B[k]].t0 - 0.04 : q.line.t0 - 0.04, b = B[k + 1] ? w[B[k + 1]].t0 - 0.04 : q.line.t1 + 0.3; return { ...q, text: kel.slice(B[k], B[k + 1]).join(' '), age: t - a, left: b - t };
}
function altyazi(K, S, t) {
  let q = captionAt(S.tl, t); if (!q || t >= S.cd0) return; q = parca(q, t); if (q.left <= 0) return; const c = K.ctx, L = wrap(c, q.text, 62, 800, 830), u = 0.9 + 0.1 * spring(q.age, 320, 30);
  c.save(); c.translate(505, 1408 - (L.length - 1) * 74); c.scale(u, u); c.globalAlpha = clamp01(q.left / 0.1); c.font = '800 62px Rubik'; c.textAlign = 'center'; c.lineJoin = 'round';
  L.forEach((r, i) => { c.lineWidth = 20; c.strokeStyle = KOYU; c.strokeText(r, 0, i * 74); c.fillStyle = RENK[q.line.who]; c.fillText(r, 0, i * 74); }); c.restore();
}
function sayac(K, t, S) {
  if (t < S.cd0 || t > S.cd) return; const c = K.ctx, dur = S.cd - S.cd0, left = S.cd - t, u = spring(t - S.cd0, 320, 30) * (1 - ease.exit(seg(t, S.cd - 0.25, 0.25))), son = left < 3, r = 44;
  c.save(); c.translate(505, 438); c.scale(u, u); const b = 1 + 0.1 * (1 - ease.enter(clamp01((1 - (left % 1)) / 0.35)));
  c.lineCap = 'butt'; K.circ(-222, 0, r + 6, KOYU, 0); c.beginPath(); c.arc(-222, 0, r - 5, -Math.PI / 2, -Math.PI / 2 + TAU * left / dur); c.lineWidth = 11; c.strokeStyle = son ? '#FF6B4A' : HARDAL; c.stroke(); K.text(String(Math.ceil(left)), -222, 18 * b, 50 * b, KREM, 900);
  c.font = '900 58px Rubik'; c.lineJoin = 'round'; c.lineWidth = 18; c.strokeStyle = KOYU; c.strokeText('SEN DE DÜŞÜN', -148, 21); K.text('SEN DE DÜŞÜN', -148, 21, 58, HARDAL, 900, 'left'); c.restore();
}
const deryaIc = (K, t, x, o = {}) => { const p = kisi(DR, x, { y: YK, s: SC[DR], expr: TATLI, ...o }); const r = H.oyna(K, t, null, DR, p); boyunMakinesi(K, p); return r; };

// ——— 1 · sokak: Necmi Bey cama parmağıyla vurur ———
function p1(K, t, S) {
  const c = K.ctx, k1 = S.T('c1') - 0.1, k2 = S.T('c1') + 0.2, gos = W(t, S.T('c1:1') - 0.12, 0.3), geri = 26 * Math.min(1, Math.abs(t - k1) / 0.13, Math.abs(t - k2) / 0.13) * (1 - gos);
  c.save(); kam(c, 1.28 + 0.008 * t, 425, 1094);
  cephe(K, t, GUN, { icerde: k => deryaIc(k, t, 630, { head: { look: [-0.8 * ease.enter(seg(t, 0.05, 0.35)), 0], tilt: -4 * W(t, 1.2, 0.4) } }) });
  guvercinler(K, t, [[560, 1650, 0, 1], [700, 1690, 0.4, -1]]);
  const n = H.kisi(NC, { view: 'side', facing: 1, x: 215, y: YK, s: SC[NC], lean: 6 - 3 * gos, expr: mixE(IF.dikkat, IF.kizgin, 0.55), talk: talkAt(S.tl, NC, t), head: { tilt: -5 - 9 * gos } });
  H.reach(NC, n, 'R', [lerp(395 - geri, 432, gos), lerp(1215, 985, gos)], 1, 'A'); n.elYok = 'R'; const r = H.oyna(K, t, null, NC, n); r.isaret('R', gos > 0.5 ? [450, 800] : [600, 1208]);
  c.restore();
}
// ——— 2 · içerisi: Derya omuz silker; yazı içeriden düz ———
function p2(K, t, S) {
  const c = K.ctx, q = t - S.p2; c.save(); kam(c, 1.25 + 0.012 * q, IX + 430, 1100);
  const sil = H.kisi(NC, { view: 'side', facing: -1, x: IX + AYNA - 215, y: YK, s: SC[NC], lean: 4, blink: 0, head: { tilt: -12 } }); H.reach(NC, sil, 'R', [IX + AYNA - 432, 985 + 230 * W(t, S.p2 + 0.9, 0.5)], 1, 'A');
  icerisi(K, t, () => H.lekele(K, K2 => H.drawChar(K2.ctx, NC, sil, t), '#DCCB9C', 1));
  const ts = S.T('dr1') + 0.78, dx = IX + AYNA - 630, tA = S.p2 + 0.1, DON = 0.24;
  const k = ease.state(seg(t, tA, DON)) * (1 - ease.state(seg(t, ts, DON)));   // 0 önden · 1 yandan (cama dönük); ara poz: baş önce döner, gövde daralarak izler
  c.save(); c.translate(dx, 0); c.scale(k < 0.5 ? lerp(1, 0.64, k * 2) : lerp(0.8, 1, k * 2 - 1), 1); c.translate(-dx, 0);
  if (k >= 0.5) {
    const g = k * 2 - 1, d = H.kisi(DR, { view: 'side', facing: 1, x: dx + 14 * g, y: YK, s: SC[DR], lean: 3 * g, expr: TATLI, talk: talkAt(S.tl, 'defne', t), head: { tilt: -4 * g } });
    H.reach(DR, d, 'R', [dx + 160, 1300 - 26 * ease.enter(seg(q, 0.3, 0.4))], g * ease.enter(seg(q, 0.25, 0.35)), 'A'); H.oyna(K, t, null, DR, d);
    const n = H.eklem(DR, d, 'neck'), z = d.s, bx = n[0] + 0.13 * z, by = n[1] + 0.44 * z;   // makine yandan: gövdenin önünde dar kutu + askı
    K.line(n[0] - 0.02 * z, n[1] + 0.04 * z, bx + 0.05 * z, by + 0.02 * z, 5, '#3A2A20'); K.rect(bx, by, 0.11 * z, 0.23 * z, '#2B2F33', LW * 0.6, 5); K.rect(bx + 0.11 * z, by + 0.065 * z, 0.06 * z, 0.1 * z, '#5A6068', LW * 0.5, 3);
  } else {
    const d = kisi(DR, dx, { y: YK, s: SC[DR], expr: TATLI, talk: talkAt(S.tl, 'defne', t), head: { look: [Math.max(0.9 * Math.min(1, k * 4), t >= ts ? 0.5 : 0), 0], tilt: 3 } });
    H.omuzSilk(d, t, ts + DON - 0.04, 0.5); H.oyna(K, t, null, DR, d); boyunMakinesi(K, d);
  }
  c.restore();
  c.restore();
}
// ——— 3 · sokak, yakın: Necmi Bey başını eğip okumaya çalışır ———
function p3(K, t, S) {
  const c = K.ctx, q = t - S.p3; c.save(); kam(c, 1.28 + 0.008 * q, 425, 1094);
  cephe(K, t, GUN, { icerde: k => deryaIc(k, t, 690, { head: { look: [-0.7, 0.02], tilt: 3 * Math.sin(q * 2) } }) });
  const tilt = H.iz([[0, 0], [S.p3 + 0.02, -22, 0.4], [S.T('c2:1') - 0.1, 22, 0.42], [S.T('c2:3') - 0.05, -6, 0.3]], t), ac = pIn(t, S.T('c2:1') - 0.05, S.T('c2>') + 0.4, 0.3);
  const n = kisi(NC, 370, { y: YK, s: SC[NC], lean: 0.25 * tilt, expr: mixE(IF.kas, IF.kizgin, 0.4 + 0.3 * ac), talk: talkAt(S.tl, NC, t), head: { tilt, look: [0.1, -0.5 * (1 - 0.6 * W(t, S.T('c2:3'), 0.3))] } });
  for (const [sd, m] of [['R', 1], ['L', -1]]) H.reach(NC, n, sd, [370 + m * 0.85 * n.s, YK - 1.22 * n.s + 8 * Math.sin(q * 6)], ac, 'B'); H.oyna(K, t, null, NC, n); c.restore();
}
// ——— 4 · akşam: dört müşteri tek tek kapıdan girer (ipucu burada; geniş plan, işaret yok) ———
const DOKUL = [2.75, 2.2, 1.65, 1.1];   // her müşteriden yürürken dökülen kırpıklar: kapıya varıştan kaç sn önce (sabit liste)
function musteri(K, t, S, i, G) {
  const c = K.ctx, k = MU[i], te = S.gir[i], Y = { t0: te - 5, x0: KX + HIZ * 5, x1: KX - HIZ * 2, hiz: HIZ, y: YK, s: SC[k] }, p = H.yuru(k, t, { ...Y, poz: { expr: IF.rahat } }); if (p.x < G.xf - 130 || p.x > 1700) return;
  const d = clamp01((1085 - p.x) / 170), s = p.s = SC[k] * (1 - 0.06 * d), f = -1; p.y = YK - 24 * d;   // eşikten içeri: biraz küçülür, yükselir
  let dok = 0, a = te - 2.6;
  if (i === 1) { const w = pIn(t, a, a + 1.75, 0.25), b = H.eklem(k, p, 'neck'); H.reach(k, p, 'R', [b[0] + f * (-0.03 + 0.07 * Math.sin(TAU * (t - a) / 0.4)) * s, b[1] + 0.04 * Math.cos(TAU * (t - a) / 0.4) * s], w, 'B'); p.head = { ...p.head, tilt: 7 * w }; dok = clamp01((t - a - 0.3) / 1.3); }
  if (i === 0) { const a0 = te - 2.0, w = pIn(t, a0, a0 + 1.0, 0.22), u = ease.state(seg(t, a0 + 0.25, 0.5)), b = H.eklem(k, p, 'neck'); H.reach(k, p, 'R', [b[0] - f * lerp(-0.04, 0.2, u) * s, b[1] + lerp(0.03, 0.12, u) * s], w, 'B'); p.head = { ...p.head, tilt: 6 * w }; dok = 0.6 * u; }
  if (i === 3) { const w = pIn(t, a, a + 1.4, 0.25), b = H.eklem(k, p, 'head'); H.reach(k, p, 'R', [b[0] - f * 0.4 * s, b[1] + (0.22 + 0.06 * Math.sin(TAU * (t - a) / 0.55)) * s], w, 'B'); }
  c.save(); c.beginPath(); c.rect(G.xf, -3000, 6000, 9000); c.clip();
  H.oyna(K, t, null, k, p); tiras(K, k, p); if (i === 2) enseBandi(K, k, p); kirpik(K, k, p, Math.round(9 - 5 * dok));
  const dusen = DOKUL.map((q, j) => [te - q + 0.13 * i, j]); if (i === 1) for (let j = 0; j < 7; j++) dusen.push([a + 0.3 + j * 0.2, j + 4]); if (i === 0) for (let j = 0; j < 3; j++) dusen.push([te - 1.7 + j * 0.14, j + 4]);
  for (const [tj, j] of dusen) { const v = t - tj; if (v < 0 || v > 0.95) continue; const b = H.eklem(k, H.yuru(k, tj, Y), 'neck'), g = 1.3 + j + 3 * v; cizik(K, b[0] + (0.08 + 0.05 * (j % 3)) * SC[k] + 45 * v, b[1] + 0.12 * SC[k] + 620 * v * v, g, H.CARDS[k].hair); }
  c.restore();
}
function p4(K, t, S) {
  const c = K.ctx, q = t - S.P0; c.save(); kam(c, 1.7 + 0.004 * q, 1075, 1240); const G = cephe(K, t, AKS, { acik: 1 });
  for (let i = 3; i >= 0; i--) musteri(K, t, S, i, G); kapiKanat(K, G, AKS); c.restore();
}
// ——— 5 · akşam: soru ve sayaç (tek sahne, kesmesiz) ———
function p5(K, t, S) {
  const c = K.ctx, q = t - S.p5, s = t - S.cd0, bul = t >= S.buldum; c.save(); const yk = ease.state(seg(t, S.cd0 - 0.35, 0.8)); kam(c, 1.28 + 0.003 * Math.max(0, Math.min(10, s)), 425, lerp(1094, 930, yk));
  const nx = 330 + 170 * 0, n = kisi(NC, nx, { y: YK, s: SC[NC], talk: talkAt(S.tl, NC, t) });
  if (s > 0) H.yanAdim(n, t, { t0: S.cd0 + 2.9, x0: 330, x1: 430 });
  const tilt = s <= 0 ? H.iz([[0, 0], [S.T('q1:2') - 0.1, 8, 0.3], [S.T('q1:5') - 0.1, -6, 0.3]], t) : H.iz([[0, -6], [S.cd0 + 0.1, 22, 0.45], [S.cd0 + 1.5, -22, 0.5], [S.cd0 + 2.8, 0, 0.35], [S.cd0 + 4.3, 26, 0.5], [S.cd0 + 5.6, -26, 0.55], [S.cd0 + 6.9, 0, 0.4], [S.cd0 + 8.9, 14, 0.5]], t);
  const lean = s <= 0 ? 0 : H.iz([[0, 0], [S.cd0 + 4.3, 13, 0.5], [S.cd0 + 5.6, -13, 0.55], [S.cd0 + 6.9, 0, 0.4]], t), kam2 = s > 0 ? pIn(t, S.cd0 + 8.2, S.cd0 + 9.3, 0.3) : W(t, S.T('q1:5') - 0.1, 0.3) * (1 - W(t, S.cd0 - 0.1, 0.3));
  n.lean = lean; n.head = { ...n.head, tilt, look: [0.1 * Math.sin(t * 1.7), -0.5 * (1 - kam2)] }; n.expr = bul ? IF.gulus : s > 0 ? mixE(IF.dusun2, IF.kas, 0.5 + 0.5 * Math.sin(s * 0.9)) : mixE(IF.kas, IF.uzgun, 0.4);
  const G = cephe(K, t, AKS, { acik: 1, icerde: k => { const d = deryaIc(k, t, 690, { head: { look: [Math.max(-0.85, (n.x - 690) / 380), 0.02], tilt: 3 * Math.sin(t * 1.3) } }); return d; } });
  kapiKanat(K, G, AKS); guvercinler(K, t, [[650, 1655, 0.2, -1]]);
  // eller: "Ben okuyamadım" göğüs → "Onlar" kapıyı gösterir → "nasıl" iki avuç açık; sayaçta düşünür, omuz silker
  const ben = pIn(t, S.T('q1') - 0.02, S.T('q1:2') - 0.15, 0.25), onlar = pIn(t, S.T('q1:2') - 0.12, S.T('q1:5') - 0.15, 0.28), nasil = pIn(t, S.T('q1:5') - 0.1, S.cd0 + 0.1, 0.3);
  for (const [sd, m] of [['R', 1], ['L', -1]]) { H.reach(NC, n, sd, [n.x + m * (0.24 + 0.05 * Math.sin(q * 9)) * n.s, YK - 1.42 * n.s + 12 * Math.sin(q * 9)], ben, 'B'); H.reach(NC, n, sd, [n.x + m * 0.8 * n.s, YK - 1.25 * n.s + 8 * Math.sin(q * 6)], nasil, 'B'); }
  H.reach(NC, n, 'R', [n.x + 0.95 * n.s, YK - 1.55 * n.s], onlar, 'B'); if (onlar > 0) n.head.look = [lerp(n.head.look[0], 0.8, onlar), lerp(n.head.look[1], 0, onlar)];
  if (s > 0) { const du = pIn(t, S.cd0 + 6.8, S.cd0 + 8.0, 0.35); n.armR = { sh: lerp(n.armR.sh, 18, du), el: lerp(n.armR.el, -168, du) }; H.omuzSilk(n, t, S.cd0 + 8.3, 0.6); }
  if (bul) n.armR = { sh: lerp(n.armR.sh, 165, W(t, S.buldum, 0.25)), el: -10 };
  if (onlar > 0.6) n.elYok = 'R'; const r = H.oyna(K, t, null, NC, n); if (onlar > 0.6) r.isaret('R', [1000, 1150]);
  c.restore();
}
function kapanis(K, t, u) {   // takip kartı: aynı cephe, Derya kapıda el sallar
  const c = K.ctx; c.save(); kam(c, 1.5 + 0.01 * u, 1100, 945); const e = ease.enter(seg(u, 0.2, 0.5));
  const G = cephe(K, t, AKS, { acik: 1, kapida: k => { const d = kisi(DR, 968, { y: YK - 30, s: 225, expr: TATLI, head: { tilt: 4 * Math.sin(u * 2.2) }, armR: { sh: lerp(16, 150, e), el: lerp(-30, 14 + 16 * Math.sin(u * 9), e) } }); H.oyna(k, t, null, DR, d); boyunMakinesi(k, d); } });
  kapiKanat(K, G, AKS); c.restore();
  const a = 0.85 + 0.15 * spring(u + 0.12, 120, 24); c.save(); c.translate(505, 500); c.scale(a, a); c.beginPath(); c.roundRect(-385, -205, 770, 400, 40); c.fillStyle = KOYU; c.fill();
  K.text(K.up('Bilmece Mesaisi'), 0, -128, 44, HARDAL, 900); K.text('Her gün', 0, -34, 88, KREM, 900); K.text('yeni bilmece', 0, 56, 88, KREM, 900); c.beginPath(); c.roundRect(-150, 92, 300, 78, 39); c.fillStyle = KIREMIT; c.fill(); K.text('Takip et', 0, 148, 50, KREM, 800); c.restore();
}
export function draw(K, t, ep, tl, S) {
  if (t >= S.son) return kapanis(K, t, t - S.son);
  if (t < S.p2) p1(K, t, S); else if (t < S.p3) p2(K, t, S); else if (t < S.P0) p3(K, t, S); else if (t < S.p5) p4(K, t, S); else p5(K, t, S);
  if (t >= S.cd0 && t < S.cd) kart(K, 'Dördü de yazıyı nasıl düz okudu?', t, S.cd0, 48);
  altyazi(K, S, t); sayac(K, t, S);
}
