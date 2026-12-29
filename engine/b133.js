// Bölüm 133 · EZBERSİZ NUMARA · v6, yeni tarz (29 Ara 2026; storyboard: hikayeler/bolum_133_v6.md; eski sürüm arsiv/133_eski_2026-12-29).
// Tek mekân: Rıfat Dede'nin salonu. Hikmet Bey misafir; ikisi kanepede, önlerinde örtülü masa.
// İPUCU SÖYLENMEZ: telefon göğüs cebinde çalar, dede gözünü Hikmet Bey'den ayırmadan alır ve kulağına götürür. Kendi aradığında
// ise başı eğik, tuşlara bakarak tek tek basar. İki davranış aynı ikili planın içinde oynar; yakın plan, işaret, yazı yok.
// GÖSTERME: çalan telefonun ekranı hiçbir karede görünmez (cepte üst ucu, elde sırtı). Tuşlarda ve ekranda rakam yok. Rehber defteri,
// hızlı arama tuşu, Emre, Emre'nin fotoğrafı, aile fotoğrafı yok.
// Rıfat Dede yan karakterdir (`b133_dede`; kart eski sürümden aynen taşındı, cast.js'e dokunulmaz). Kimliği: kar beyazı kabarık saç,
// beyaz pala bıyık, gür ak kaş, gözlüksüz, ince uzun; kahve ceket, kiremit yelek, krem gömlek, hardal mendil.
// Ses: JSON'da r ile başlayan satırlar dedenindir (Ahmet −18 Hz, −8%); sahnede konuşan satır kimliğinden okunur.
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar kelime çapalarından gelir.
import * as H from './hikaye.js';
import { skeleton } from './cast.js';
import { uzuv, el as elCiz } from './kadro2.js';
import { IF, mixE, pIn, W, kar, kam as kadraj, TAU } from './parca.js';
import { talkAt, captionAt, wrap } from './sahne.js';
const { lerp, seg, ease, clamp01, INK, LW, spring } = H;

const HK = 'hikmet', DD = 'b133_dede';
H.CARDS[HK].yeni = true;
if (!H.CARDS[DD]) {
  const h = H.CARDS.hikmet;
  // Baş = 1 U (0,84 × 1,06), ince (göbek 0,04). Palet: saç/bıyık/kaş #F4F1EA, ceket #7A5A40, yelek #B5563A, gömlek #EFE6D2, ten #D9A27A. Çizgi 0,05.
  H.CARDS[DD] = {
    ...h, key: DD, name: 'Rıfat Dede', role: 'çok torunlu dede (yan karakter)', seed: 1331, yeni: true,
    head: { w: 0.84, h: 1.06, ear: 0.13 }, neck: 0.08,
    torso: { ...h.torso, len: 0.94, shoulder: 0.68, hip: 0.6, depth: 0.46, belly: 0.04, color: '#7A5A40', shade: '#5F4530' },
    arm: { ...h.arm, w: 0.17, color: '#7A5A40', shade: '#5F4530' },
    leg: { ...h.leg, color: '#5B5650', shade: '#47433E' },
    shoe: { ...h.shoe, color: '#2A1E17' },
    skin: '#D9A27A', skinShade: '#BF875F', hair: '#F4F1EA',
    eyes: { gap: 0.32, w: 0.16, h: 0.19, y: 0.05, lid: 0.1 },
    features: [],
  };
}
const BOY = { [HK]: 250, [DD]: 246 }, SAC = '#F4F1EA';
// Mekânın üç rengi: adaçayı duvar, koyu petrol kanepe, krem örtü (+ ceviz ahşap, kanarya sarısı)
const R = { duvar: '#BCD2B4', kanepe: '#2C6E6A', kanepeK: '#235A57', krem: '#F3E7CC', kremK: '#E2D3B2', ahsap: '#6B4630', ahsapK: '#3F2A1D', sari: '#F2CF3B', koyu: '#14201E', yazi: '#FFF3DC' };
const RENK = { [HK]: '#FFD67A', [DD]: '#FFF3DC' };
const UST = 1238, ON = 1508, X = { [HK]: 330, [DD]: 700 }, KAF = [1010, 1000], TY = 1285, CK = 1.18;   // TY: masa üst kenarının ekrandaki yeri; CK: cepteki telefonun ölçeği
const sask = { brow: 0.17, browTilt: -0.14, eye: 1.26, pupil: 0.78, curve: -0.1, open: 0.22, w: 0.74 };   // kendi şaşkınlığı
const zor = { brow: 0.12, browTilt: -0.16, eye: 0.92, pupil: 0.95, curve: -0.04, open: 0, w: 0.8 };

// ——— oturan kişi (önden; belden aşağısı masanın arkasında) ———
function oturan(key, o = {}) {
  const p = H.kisi(key, { x: X[key], s: BOY[key], ...H.POZ.dur, expr: IF.rahat, ...o, head: { tilt: 0, look: [0, 0.02], ...(o.head || {}) } });
  const pel = H.eklem(key, p, 'pelvis'); p.y += UST + 0.1 * p.s - pel[1]; return p;
}
const HB = H.eklem(HK, oturan(HK), 'head'), DB = H.eklem(DD, oturan(DD), 'head'), DN = H.eklem(DD, oturan(DD), 'neck'), sd = BOY[DD];
const MASA = k => [[X[k] - 95, UST + 14], [X[k] + 95, UST + 14]];
// dedenin sabit noktaları
const TELG = [DN[0] - 0.05 * sd, DN[1] + 0.52 * sd], CEP = [DN[0] + 0.21 * sd, DN[1] + 0.36 * sd], KULAK = [DB[0] + 0.5 * sd, DB[1] + 0.05 * sd];
const HAVA = [[X[DD] + 78, DN[1] + 0.44 * sd], [X[DD] + 132, DN[1] + 0.55 * sd], [X[DD] + 100, DN[1] + 0.38 * sd]];

// ifade izi: [[an, ifade, süre = 0.3]…]
const ifade = (keys, t) => { let e = keys[0][1]; for (const [a, x, d = 0.3] of keys) { if (a > t) break; e = mixE(e, x, W(t, a, d)); } return e; };

// ——— Rıfat Dede: saç, kaş, bıyık (drawChar'dan sonra), ceket ayrıntısı, öndeki kollar ———
function basta(K, p, fn) {
  const c = H.eklem(DD, p, 'head'), { ctx } = K;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate((p.head.tilt || 0) * Math.PI / 180); ctx.scale(p.s, p.s); fn(ctx, (p.head.nod || 0) * 0.055); ctx.restore();
}
const dolu = (ctx, renk, lw = 0.04) => { ctx.fillStyle = renk; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke(); };
function dedeBas(K, p) {
  const ex = p.expr || {}, lk = p.head.look || [0, 0];
  basta(K, p, (ctx, nod) => {
    ctx.beginPath(); ctx.moveTo(-0.45, 0.02);
    ctx.quadraticCurveTo(-0.58, -0.12, -0.5, -0.28); ctx.quadraticCurveTo(-0.56, -0.44, -0.4, -0.5); ctx.quadraticCurveTo(-0.36, -0.64, -0.18, -0.6);
    ctx.quadraticCurveTo(-0.06, -0.7, 0.08, -0.62); ctx.quadraticCurveTo(0.24, -0.68, 0.32, -0.54); ctx.quadraticCurveTo(0.52, -0.5, 0.5, -0.3);
    ctx.quadraticCurveTo(0.6, -0.12, 0.45, 0.02); ctx.quadraticCurveTo(0.42, -0.14, 0.38, -0.24); ctx.quadraticCurveTo(0.3, -0.36, 0.14, -0.4);
    ctx.quadraticCurveTo(0.0, -0.44, -0.14, -0.4); ctx.quadraticCurveTo(-0.3, -0.36, -0.38, -0.24); ctx.quadraticCurveTo(-0.42, -0.14, -0.45, 0.02);
    ctx.closePath(); dolu(ctx, SAC, 0.04);
    const by = -0.21 - (ex.brow || 0) + nod * 0.4, bt = (ex.browTilt || 0) * 0.06;   // ak kaş, cast'in koyu kaşını tam örter
    for (const sx of [-1, 1]) {
      const inner = sx * 0.01, outer = sx * 0.35;
      ctx.beginPath(); ctx.moveTo(inner, by + bt - 0.035); ctx.quadraticCurveTo(sx * 0.17, by - 0.07, outer, by - bt * 0.4 - 0.025);
      ctx.lineTo(outer + sx * 0.05, by - bt * 0.4 + 0.06); ctx.lineTo(outer - sx * 0.02, by - bt * 0.4 + 0.035); ctx.quadraticCurveTo(sx * 0.17, by + 0.0, inner, by + bt + 0.02); ctx.closePath();
      dolu(ctx, SAC, 0.026);
    }
    ctx.save(); ctx.translate(lk[0] * 0.05, nod);   // pala bıyık
    ctx.beginPath(); ctx.moveTo(0, 0.17);
    ctx.bezierCurveTo(0.12, 0.12, 0.25, 0.14, 0.29, 0.26); ctx.quadraticCurveTo(0.31, 0.34, 0.27, 0.39); ctx.quadraticCurveTo(0.2, 0.26, 0.1, 0.24); ctx.quadraticCurveTo(0.04, 0.23, 0, 0.245);
    ctx.quadraticCurveTo(-0.04, 0.23, -0.1, 0.24); ctx.quadraticCurveTo(-0.2, 0.26, -0.27, 0.39); ctx.quadraticCurveTo(-0.31, 0.34, -0.29, 0.26); ctx.bezierCurveTo(-0.25, 0.14, -0.12, 0.12, 0, 0.16);
    ctx.closePath(); dolu(ctx, SAC, 0.035); ctx.restore();
  });
}
function ceket(K, p) {
  const n = H.eklem(DD, p, 'neck'), pl = H.eklem(DD, p, 'pelvis'), s = p.s, { ctx } = K, L = pl[1] - n[1], top = n[1] + 0.02 * s;
  ctx.save(); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(n[0] - 0.2 * s, top); ctx.lineTo(n[0] + 0.2 * s, top); ctx.lineTo(n[0] + 0.17 * s, top + L * 0.8); ctx.lineTo(n[0] - 0.17 * s, top + L * 0.8); ctx.closePath();
  ctx.fillStyle = '#B5563A'; ctx.fill(); ctx.lineWidth = LW * 0.6; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(n[0] - 0.12 * s, top - 0.01 * s); ctx.lineTo(n[0], top + 0.26 * s); ctx.lineTo(n[0] + 0.12 * s, top - 0.01 * s); ctx.closePath();
  ctx.fillStyle = '#EFE6D2'; ctx.fill(); ctx.lineWidth = LW * 0.55; ctx.stroke();
  for (const sx of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(n[0] + sx * 0.14 * s, top - 0.02 * s); ctx.lineTo(n[0] + sx * 0.22 * s, top + 0.1 * s); ctx.lineTo(n[0] + sx * 0.16 * s, top + 0.16 * s); ctx.lineTo(n[0] + sx * 0.2 * s, top + L * 0.86); ctx.lineTo(n[0] + sx * 0.34 * s, top + L * 0.86); ctx.lineTo(n[0] + sx * 0.32 * s, top - 0.02 * s); ctx.closePath();
    ctx.fillStyle = '#7A5A40'; ctx.fill(); ctx.lineWidth = LW * 0.6; ctx.stroke();
  }
  ctx.restore();
  K.poly([[n[0] - 0.33 * s, n[1] + 0.3 * s], [n[0] - 0.29 * s, n[1] + 0.22 * s], [n[0] - 0.25 * s, n[1] + 0.27 * s], [n[0] - 0.21 * s, n[1] + 0.3 * s]], '#E2B13C', LW * 0.4);   // mendil
  K.rect(n[0] - 0.34 * s, n[1] + 0.295 * s, 0.14 * s, 0.022 * s, '#5F4530', LW * 0.4, 2);
}
function karakterUzayi(K, key, p, fn) { const c = H.CARDS[key], sk = skeleton(c, p), { ctx } = K; ctx.save(); ctx.translate(p.x, p.y); ctx.scale(p.s, p.s); fn(ctx, c, sk); ctx.restore(); }
function kollar(K, p, yok) {
  karakterUzayi(K, DD, p, (ctx, c, sk) => {
    uzuv(ctx, [sk.shL, sk.elL, sk.handL], c.arm.w, c.arm.color, c.line); uzuv(ctx, [sk.shR, sk.elR, sk.handR], c.arm.w, c.arm.color, c.line);
    if (!yok.includes('L')) elCiz(ctx, c, sk.handL, sk.elL, c.line, false, -1); if (!yok.includes('R')) elCiz(ctx, c, sk.handR, sk.elR, c.line, false, 1);
  });
}
const elUst = (K, key, p, side) => karakterUzayi(K, key, p, (ctx, c, sk) => elCiz(ctx, c, side === 'L' ? sk.handL : sk.handR, side === 'L' ? sk.elL : sk.elR, c.line, false, side === 'L' ? -1 : 1));
const elNok = (key, p, side) => H.eklem(key, p, side === 'L' ? 'handL' : 'handR');

// ——— telefon: tuşlu cep telefonu. yuz 'on' (tuşlar, ekran boş) | 'arka' (sırt). Tuşlarda rakam yok. ezik: avuçta yatık durma ———
const TUS = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) TUS.push([(c - 1) * 15, 10 + r * 12.5]);
const tusYeri = (c, i, k, ezik) => [c[0] + TUS[i][0] * k, c[1] + TUS[i][1] * k * ezik];
function telefon(K, c, { ang = 0, k = 1.4, yuz = 'on', ezik = 1 } = {}) {
  const { ctx } = K; ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(ang); ctx.scale(k, k * ezik);
  ctx.beginPath(); ctx.roundRect(-27, -62, 54, 124, 14); K.fs('#C4C9CC', LW * 0.7 / k);
  if (yuz === 'on') {
    ctx.beginPath(); ctx.roundRect(-20, -52, 40, 40, 5); ctx.fillStyle = '#C5DDBF'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    for (const sx of [-1, 1]) { ctx.beginPath(); ctx.roundRect(sx * 13 - 8, -6, 16, 7, 3); ctx.fillStyle = '#6B7177'; ctx.fill(); }
    for (const [x, y] of TUS) { ctx.beginPath(); ctx.ellipse(x, y, 6, 4.6, 0, 0, TAU); ctx.fillStyle = '#D6D8D2'; ctx.fill(); ctx.lineWidth = 1.4; ctx.strokeStyle = INK; ctx.stroke(); }
  } else { ctx.beginPath(); ctx.roundRect(-18, -6, 36, 54, 8); ctx.fillStyle = '#8D959B'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); }
  ctx.restore();
}
function zil(K, c, a) {   // çalma çizgileri: iki yanda ikişer yay (düz çizgi; parlama yok)
  if (a <= 0.02) return; const { ctx } = K; ctx.save(); ctx.lineCap = 'round';
  for (const [lw, renk] of [[18, INK], [9, R.yazi]]) for (const sx of [-1, 1]) for (let i = 0; i < 2; i++) { const r = (78 + i * 36) * (0.85 + 0.15 * a), m = sx > 0 ? 0 : Math.PI; ctx.beginPath(); ctx.arc(c[0], c[1], r, m - 0.5, m + 0.5); ctx.lineWidth = lw; ctx.strokeStyle = renk; ctx.stroke(); }
  ctx.restore();
}

// ——— mekân: dedenin salonu ———
function kanarya(K, x, y, t) {   // iki tünek arasında sıçrar (kapalı formül)
  const per = 2.4, u = ((t / per) % 1 + 1) % 1, A = [x - 34, y], B = [x + 30, y - 40]; let p, yon;
  if (u < 0.4) { p = A; yon = 1; } else if (u < 0.5) { const v = ease.state((u - 0.4) / 0.1); p = [lerp(A[0], B[0], v), lerp(A[1], B[1], v) - 26 * Math.sin(Math.PI * v)]; yon = 1; }
  else if (u < 0.9) { p = B; yon = -1; } else { const v = ease.state((u - 0.9) / 0.1); p = [lerp(B[0], A[0], v), lerp(B[1], A[1], v) - 26 * Math.sin(Math.PI * v)]; yon = -1; }
  const { ctx } = K; ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(yon, 1);
  ctx.beginPath(); ctx.moveTo(-14, -8); ctx.lineTo(-30, -2); ctx.lineTo(-26, 4); ctx.closePath(); K.fs('#D9A21E', 3);
  ctx.beginPath(); ctx.ellipse(0, -10, 17, 12, -0.2, 0, TAU); K.fs(R.sari, 3);
  K.circ(12, -22, 9, R.sari, 3); K.poly([[19, -24], [27, -21], [19, -18]], '#E2763C', 2); K.circ(14, -24, 1.8, INK, 0); ctx.restore();
}
function kafes(K, t) {
  const [x, y] = KAF, { ctx } = K, w = 190, h = 230;
  K.rect(x - 8, y, 16, 700, R.ahsap, LW * 0.7, 3); K.rect(x - w / 2 - 10, y - 10, w + 20, 22, R.ahsap, LW * 0.7, 6);
  for (const [px, py] of [[x - 34, y - 70], [x + 30, y - 110]]) K.line(px - 40, py + 2, px + 40, py + 2, 5, R.ahsapK);
  kanarya(K, x, y - 72, t);
  ctx.save(); ctx.lineWidth = 4; ctx.strokeStyle = INK; for (let i = 1; i < 8; i++) { const bx = x - w / 2 + i / 8 * w; ctx.beginPath(); ctx.moveTo(bx, y - 10); ctx.quadraticCurveTo(bx, y - h, x, y - h - 30); ctx.stroke(); } ctx.restore();
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - 10); ctx.quadraticCurveTo(x - w / 2, y - h, x, y - h - 30); ctx.quadraticCurveTo(x + w / 2, y - h, x + w / 2, y - 10); ctx.lineWidth = LW * 0.8; ctx.strokeStyle = INK; ctx.stroke();
  K.circ(x, y - h - 40, 12, null, LW * 0.7);
}
function saat(K, x, y, t) {   // sarkaçlı duvar saati
  const { ctx } = K; K.rect(x - 62, y - 74, 124, 312, R.ahsap, LW, 14); K.circ(x, y, 44, R.krem, LW * 0.8);
  for (let i = 0; i < 4; i++) { const q = TAU * i / 4; K.line(x + Math.sin(q) * 31, y - Math.cos(q) * 31, x + Math.sin(q) * 38, y - Math.cos(q) * 38, 5); }
  K.line(x, y, x + 17, y - 14, 7); K.line(x, y, x - 6, y - 31, 5); K.circ(x, y, 5, INK, 0);
  K.rect(x - 38, y + 62, 76, 158, R.ahsapK, LW * 0.7, 8);
  ctx.save(); ctx.beginPath(); ctx.rect(x - 36, y + 64, 72, 154); ctx.clip(); const a = 0.3 * Math.sin(TAU * t / 1.6), L = 112;
  K.line(x, y + 66, x + Math.sin(a) * L, y + 66 + Math.cos(a) * L, 5, R.sari); K.circ(x + Math.sin(a) * L, y + 66 + Math.cos(a) * L, 17, R.sari, LW * 0.6); ctx.restore();
}
function bardak(K, x, y, dolu = 0.8) {   // ince belli çay bardağı, tabaklı
  const { ctx } = K; ctx.save(); ctx.translate(x, y); K.ell(0, -4, 32, 8, '#FBF6EA', LW * 0.6);
  const yol = () => { ctx.beginPath(); ctx.moveTo(-17, -66); ctx.quadraticCurveTo(-19, -44, -10, -36); ctx.quadraticCurveTo(-19, -18, -13, -8); ctx.lineTo(13, -8); ctx.quadraticCurveTo(19, -18, 10, -36); ctx.quadraticCurveTo(19, -44, 17, -66); ctx.closePath(); };
  yol(); ctx.fillStyle = '#EDF1EA'; ctx.fill(); ctx.save(); yol(); ctx.clip(); ctx.fillStyle = '#B4521E'; ctx.fillRect(-25, -8 - 54 * dolu, 50, 54 * dolu); ctx.restore();
  yol(); ctx.lineWidth = LW * 0.6; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
}
function salon(K, t, saatVar = true) {
  const c = K.ctx; c.fillStyle = R.duvar; c.fillRect(-1200, -1200, 3600, 3600);
  K.rect(-170, 470, 300, 480, R.ahsap, LW, 8); K.rect(-146, 494, 252, 432, '#E4EEDC', LW * 0.7, 2); K.line(-20, 494, -20, 926, LW * 0.7); K.line(-146, 700, 106, 700, LW * 0.7);   // pencere
  K.rect(40, 452, 118, 540, R.krem, LW, 8); K.rect(-210, 436, 372, 24, R.ahsap, LW, 10);   // perde, korniş
  if (saatVar) { const c2 = K.ctx; c2.save(); c2.translate(X[HK] + 173, 765); c2.scale(0.74, 0.74); saat(K, 0, 0, t); c2.restore(); } kafes(K, t);
  K.rect(60, 990, 970, 560, R.kanepe, LW, 76); K.line(545, 1000, 545, 1240, LW * 0.8, R.kanepeK);   // kanepe sırtı
}
function masa(K) {
  const x0 = 96, x1 = 994, ac = 64, c = K.ctx;
  K.poly([[x0, UST], [x1, UST], [x1 + ac, ON], [x0 - ac, ON]], R.krem, LW); K.rect(x0 - ac, ON, x1 - x0 + 2 * ac, 1400, R.krem, LW, 0);
  c.fillStyle = R.kremK; c.fillRect(x0 - ac + LW / 2, ON + 70, x1 - x0 + 2 * ac - LW, 22);   // örtüde tek düz şerit
  c.save(); c.translate(515, UST + 215); c.scale(1.5, 1.5); K.ell(0, -2, 196, 24, '#C7773C', LW * 0.6);   // bakır tepsi
  bardak(K, -108, 0); bardak(K, 108, 0, 0.45);
  K.ell(0, -6, 38, 13, '#FBF6EA', LW * 0.6); K.rect(-30, -40, 60, 34, '#FBF6EA', LW * 0.6, 10); for (const [dx, dy] of [[-12, 0], [8, -3], [-2, -9]]) K.rect(-6 + dx, -50 + dy, 14, 12, '#FFFFFF', 2.5, 2);   // şekerlik
  c.restore();
}

// ——— build ———
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  // konuşan, satır kimliğinden: r* Rıfat Dede, ötekiler Hikmet Bey (JSON'da ikisi de Ahmet sesi olduğu için who = hikmet)
  const tlD = { ...tl, lines: tl.lines.map(l => ({ ...l, who: l.id[0] === 'r' ? DD : HK })) };
  const k = {
    hepsi: T('r1:2'), kafa: T('r1:3'), r1s: T('r1>'), h1: T('h1'), h1s: T('h1>'), r2: T('r2'), r2s: T('r2>'), zil1: T('r3-1.45'), zil2: T('r3-0.85'), r3: T('r3'), emrem: T('r3:1'), r3s: T('r3>'),
    r4: T('r4'), hergun: T('r4:3'), r4s: T('r4>'), h2: T('h2'), h2s: T('h2>'), r5: T('r5a'), bes: T('r5a:1'), r5s: T('r5a>'), otesi: T('r5b'), gelm: T('r5b:1'), h3: T('h3'), h3s: T('h3>'), r6: T('r6'), r6s: T('r6>'),
    q1: T('q1'), emre: T('q1:4'), neden: T('q1:5'), q1s: T('q1>'),
  };
  k.cebe = k.r1s - 0.08; k.al = k.zil2 + 0.12; k.gogus = k.r4 - 0.15; k.kapat = k.h2 + 0.05;   // telefon: kulaktan göğse (araya giren söz), Hikmet Bey'in sorusu sırasında cebe
  const iki = (z, dx = 750, ty = TY) => kadraj([X[DD], UST], [dx, ty], z), tek = (key, z, sx, dx = 0) => kadraj([X[key] + dx, UST], [sx, TY], z);
  const P = [   // [id, t0, [zoom, cx, cy], saniyelik itme]
    ['iki', 0, iki(1.38, 742), 0.008], ['hik', k.h1 - 0.1, tek(HK, 1.62, 600), 0.01], ['iki2', k.r2 - 0.12, iki(1.4, 742), 0.004],
    ['ded', k.r4 - 0.12, tek(DD, 1.62, 480), 0.01], ['hik2', k.h2 - 0.12, tek(HK, 1.7, 610), 0.01],
    ['ded2', k.r5 - 0.14, tek(DD, 1.56, 470), 0.01], ['iki4', k.r5s + 0.85, iki(1.38, 742), 0.006], ['ded3', k.otesi - 0.12, tek(DD, 1.64, 480), 0.01], ['iki3', k.h3 - 0.14, iki(1.4, 742), 0.006], ['hik3', k.q1 - 0.16, tek(HK, 1.6, 590), 0.01],
    ['sayac', cd0, iki(1.4, 745, 1440), 0.003],
  ].map(([id, t0, cam, itme], i, a) => ({ id, t0, t1: a[i + 1]?.[1] ?? 1e9, cam, itme }));
  return { T, tl, tlD, ep, k, P, cd, cd0, son: T('d6>') + 0.095 };
}

// ——— Rıfat Dede'nin t anındaki durumu ———
function dedeAt(t, S) {
  const { k, cd0, cd } = S, q = t - cd0, say = t >= cd0 && t < cd, PER = 3.3, u = say ? q % PER : -1, [mL, mR] = MASA(DD), E = k.r5s;   // E: "Sıfır beş…" biter, hatırlama oyunu başlar
  // bakış: tuşlarken telefonda; çalarken ve açarken Hikmet Bey'de (telefona hiç dönmez)
  let look = H.iz([[0, [-0.03, 0.52]], [k.kafa - 0.22, [-0.6, 0.05], 0.3], [k.r2s, [-0.95, 0.04], 0.3], [k.emrem - 0.12, [-0.8, 0.0], 0.3], [k.r4 - 0.1, [-0.6, 0.02], 0.3],
    [k.r5 - 0.2, [-0.5, 0.03], 0.25], [E + 0.1, [0.15, -0.5], 0.3], [E + 1.0, [0.32, 0.36], 0.25], [E + 1.8, [0.12, 0], 0.2], [k.otesi - 0.1, [0.3, 0.3], 0.25], [k.gelm - 0.05, [-0.6, 0.04], 0.25],
    [k.h3s + 0.05, [0.2, -0.42], 0.25], [k.r6 - 0.1, [-0.5, 0.03], 0.2]], t);
  look = [look[0] + 0.3 * Math.sin(TAU * (t - k.r6) / 0.42) * pIn(t, k.r6, k.r6 + 0.84, 0.08), look[1]];   // "Yıllardır aynı!": başını iki yana sallar
  let expr = ifade([[0, IF.tebessum], [k.kafa - 0.2, IF.emin], [k.zil1 + 0.12, IF.merak, 0.22], [k.emrem - 0.1, IF.gulus, 0.25], [k.r4s + 0.1, IF.tebessum],
    [k.r5 - 0.15, IF.emin], [E + 0.15, IF.dusun], [E + 0.95, zor], [E + 1.8, sask, 0.2], [k.h3s + 0.05, mixE(sask, zor, 0.5)], [k.r6 - 0.12, sask, 0.2], [k.r6s + 0.4, mixE(sask, IF.uzgun, 0.4)]], t);
  let nod = 1 - W(t, k.kafa - 0.25, 0.3), tilt = -4 * pIn(t, k.kafa - 0.2, k.r1s + 0.3) + 3 * pIn(t, k.r2 - 0.1, k.r2s + 0.2) + 5 * pIn(t, E + 0.1, E + 1.0, 0.3, 0.25) - 3 * pIn(t, k.h3s + 0.05, k.r6, 0.25, 0.2), lean = 0;
  if (say) {
    look = H.iz([[0, [-0.5, 0.05]], [0.05, [0.3, 0.36], 0.3], [1.15, [0.1, -0.45], 0.3], [2.15, [-0.5, 0.04], 0.35]], u);
    expr = ifade([[0, IF.dusun], [1.1, zor], [2.2, mixE(zor, IF.uzgun, 0.4)]], u); tilt = 4 * pIn(u, 1.15, 2.1, 0.3);
  }
  const p = oturan(DD, { expr, lean, head: { tilt, look, nod } });
  H.onayla(p, t, k.r2 + 0.15, 1, 0.4); H.onayla(p, t, k.hergun, 2, 0.36);
  p.talk = Math.max(talkAt(S.tlD, DD, t), 0.34 * Math.abs(Math.sin(TAU * (t - E) * 2.1)) * pIn(t, E + 0.3, E + 1.05, 0.1, 0.1));   // sessizce sayar: dudak kıpırdar
  // telefon: elde (tuşlama) → cebe → çalar → kulağa → cebe
  const cebe = ease.state(seg(t, k.cebe, 0.55)), al = ease.enter(seg(t, k.al, 0.5)), gog = ease.state(seg(t, k.gogus, 0.4)), kap = ease.state(seg(t, k.kapat, 0.45)), GOG = [DN[0] + 0.03 * sd, DN[1] + 0.44 * sd];
  const cepte = (cebe >= 1 && t < k.al) || kap >= 1, tel = cepte ? null : t < k.al ? { c: kar(TELG, CEP, cebe), k: lerp(1.5, CK, cebe), yuz: cebe > 0.3 ? 'arka' : 'on', ezik: lerp(0.74, 1, cebe), ang: 0.05 * cebe }
    : { c: kar(kar(kar(CEP, KULAK, al), GOG, gog), CEP, kap), k: lerp(CK, 1.08, al * (1 - kap)), yuz: 'arka', ezik: 1, ang: lerp(0.05, 0.16, al * (1 - gog)) };
  const zilA = Math.max(pIn(t, k.zil1, k.zil1 + 0.34, 0.06, 0.1), pIn(t, k.zil2, Math.min(k.zil2 + 0.34, k.al), 0.06, 0.08)), titre = zilA * Math.sin(TAU * t * 22) * 3;
  // sol el (ekranın solu): telefonu tutar, cebe koyar, masaya döner
  let l = kar(kar([TELG[0] - 0.17 * sd, TELG[1] + 0.1 * sd], [CEP[0] - 0.06 * sd, CEP[1] + 0.12 * sd], cebe), mL, W(t, k.cebe + 0.6, 0.4)), parmakL = null;
  const wP = pIn(t, k.r2 - 0.28, k.r2s + 0.55, 0.3, 0.45), LP = [DB[0] - 0.6 * sd, DB[1] + 0.06 * sd - 10 * H.nabiz(t, k.r2 + 0.2, 0.3)]; if (wP > 0.85) parmakL = [LP[0], DB[1] - 300];
  if (wP > 0) { const ara = [X[DD] - 0.5 * sd, UST - 0.42 * sd], a = kar(l, ara, wP), b = kar(ara, LP, wP); l = kar(a, b, wP); }   // el gövdeye yakın bir yaydan iner/kalkar
  const L = [l, 1, t < k.h1 + 0.6 ? 'A' : 'oto'];
  // sağ el (ekranın sağı): tuşlar, şakak, parmak, cep → kulak → cep → göğüs, havada tuşlama, el sallama
  const N = 6, a0 = -0.24, ad = 0.31, sira = [0, 4, 8, 1, 10, 5, 2], dur = []; for (let i = 0; i <= N; i++) dur.push([a0 + i * ad, tusYeri(TELG, sira[i], 1.5, 0.74)]);
  const bas = H.dokunYolu(t, dur, { yuksel: 22, sure: 0.15 }), basEl = [bas[0] + 50, bas[1] - 34];
  let parmak = null, r = mR;
  const g = (w, nokta) => { r = kar(r, nokta, w); return w; };
  const wT = g(1 - W(t, k.kafa - 0.3, 0.3), basEl); if (wT > 0.85) parmak = bas;
  const tap = 9 * (H.nabiz(t, k.kafa + 0.05, 0.24) + H.nabiz(t, k.kafa + 0.34, 0.24)), wS = g(pIn(t, k.kafa - 0.3, k.cebe + 0.1, 0.3, 0.3), [DB[0] + 0.64 * sd + tap, DB[1] + 0.16 * sd]);
  if (wS > 0.85) parmak = [DB[0] + 0.42 * sd + tap * 0.4, DB[1] - 0.08 * sd];
  g(pIn(t, k.al - 0.38, k.al + 0.02, 0.32, 0.1), [CEP[0] + 0.03 * sd, CEP[1] + 0.08 * sd]);
  if (t >= k.al) { const c = tel ? tel.c : CEP; g(1 - W(t, k.kapat + 0.45, 0.35), [c[0] + 0.03 * sd, c[1] + 0.14 * sd]); }   // el telefonla gider; "En sevdiğim torunum"da telefon göğsünde
  // havada tuşlama: iki dokunuş, sonra takılır (parmak yerinde arar)
  const hava = (a, w) => { const d = [[a - 0.3, HAVA[0]], [a + 0.03, HAVA[0]], [a + 0.52, HAVA[1]], [a + 1.15, HAVA[2]]], h = H.dokunYolu(t, d, { yuksel: 30, sure: 0.17 }), ara = pIn(t, a + 0.75, a + 9, 0.3) * 7;
    const hh = [h[0] + ara * Math.sin(TAU * (t - a) * 1.6), h[1] + ara * Math.cos(TAU * (t - a) * 1.6)]; if (g(w, [hh[0] + 48, hh[1] - 36]) > 0.85) parmak = hh; };
  {   // "Sıfır beş…": iki emin dokunuş; durur; üçüncüyü arar (E+0,5), baştan dener (E+1,15 ve E+1,42), parmak havada kalır
    const w = pIn(t, k.r5 - 0.3, k.gelm - 0.1, 0.28, 0.25), Y = HAVA.map(q => [q[0] - 34, q[1] - 0.2 * sd]), kal = [Y[1][0] + 8, Y[1][1] - 44];   // göğüs hizasının üstünde: ikili planda da okunur, kadrajda kalır
    const h = H.dokunYolu(t, [[k.r5 - 0.3, Y[0]], [k.r5 + 0.05, Y[0]], [k.bes + 0.02, Y[1]], [E + 0.55, Y[2]], [E + 1.15, Y[0]], [E + 1.42, Y[1]], [E + 1.85, kal]], { yuksel: 46, sure: 0.17 });
    const ara = pIn(t, E + 0.6, E + 1.0, 0.15, 0.1) * 6, hh = [h[0] + ara * Math.sin(TAU * (t - E) * 1.8), h[1] + ara * Math.cos(TAU * (t - E) * 1.8)];
    if (g(w, [hh[0] + 48, hh[1] - 36]) > 0.85) parmak = hh;
  }
  const wv = g(pIn(t, k.r6 - 0.2, k.r6s + 0.1, 0.28, 0.35), [X[DD] + 96 + 28 * Math.sin(TAU * (t - k.r6) / 0.42), DN[1] + 0.3 * sd]); void wv;
  if (say) { const a = cd0 + Math.floor(q / PER) * PER + 0.5; hava(a, pIn(t, a - 0.4, a + 1.55, 0.3, 0.3)); }
  H.omuzSilk(p, t, k.gelm - 0.1, 0.75); if (say) H.omuzSilk(p, t, cd0 + Math.floor(q / PER) * PER + 2.25, 0.4);
  const silk = pIn(t, k.gelm - 0.1, k.gelm + 0.9, 0.25, 0.3) + 0;
  return { p, L, LP, wP, Rr: [r, 1, 'B'], tel, cepte, titre, zilA, parmak, parmakL, silk };
}
function dedeCiz(K, t, S) {
  const d = dedeAt(t, S), { p } = d;
  if (d.silk < 0.02) {
    H.reach(DD, p, 'L', ...d.L); H.reach(DD, p, 'R', ...d.Rr);
  }
  else {   // omuz silkerken kollar hazır pozda; masadaki elle karışır
    const q = { ...p, armL: { ...H.POZ.dur.armL }, armR: { ...H.POZ.dur.armR } }; H.reach(DD, q, 'L', ...d.L); H.reach(DD, q, 'R', ...d.Rr);
    const w = clamp01(d.silk); for (const a of ['armL', 'armR']) p[a] = { sh: lerp(q[a].sh, H.POZ.omuz[a].sh, w), el: lerp(q[a].el, H.POZ.omuz[a].el, w), k: lerp(q[a].k ?? 1, 1, w) };
  }
  const yok = (d.parmak ? 'R' : '') + (d.parmakL ? 'L' : ''); p.elYok = 'LR'; H.drawChar(K.ctx, DD, p, t); ceket(K, p);
  const cepCiz = () => {   // cepte: yalnız üst ucu (sırtı) görünür; çalarken titrer
    const { ctx } = K; ctx.save(); ctx.beginPath(); ctx.rect(CEP[0] - 70, CEP[1] - 150, 140, 150); ctx.clip(); telefon(K, [CEP[0] + d.titre, CEP[1] - 0.02 * sd], { k: CK, yuz: 'arka', ang: 0.05 }); ctx.restore();
    K.rect(CEP[0] - 0.1 * sd, CEP[1] - 0.012 * sd, 0.2 * sd, 0.026 * sd, '#5F4530', LW * 0.4, 2);
  };
  const once = t < S.k.al;   // ilk cep dönemi (zil): kol yanda durur, cep kolun önünde çizilir
  if (d.cepte && !once) cepCiz(); kollar(K, p, yok); if (d.cepte && once) cepCiz(); dedeBas(K, p);
  if (d.tel) { telefon(K, d.tel.c, d.tel); elUst(K, DD, p, d.tel.yuz === 'on' || t < S.k.al ? 'L' : 'R'); }
  if (d.parmak) H.isaret(K, DD, elNok(DD, p, 'R'), p.s, d.parmak); if (d.parmakL) H.isaret(K, DD, elNok(DD, p, 'L'), p.s, d.parmakL);
  if (d.cepte) zil(K, [CEP[0], CEP[1] - 0.2 * sd], d.zilA);
  return p;
}

// ——— Hikmet Bey ———
function hikmetCiz(K, t, S) {
  const { k, cd0, cd } = S, q = t - cd0, say = t >= cd0 && t < cd, [mL, mR] = MASA(HK);
  let look = H.iz([[0, [0.6, 0.2]], [k.kafa - 0.1, [0.62, 0.03], 0.3], [k.zil1 + 0.12, [0.66, 0.42], 0.2], [k.al + 0.35, [0.62, 0.04], 0.3], [k.emre - 0.18, [0.02, 0.02], 0.3]], t);
  let expr = ifade([[0, IF.merak], [k.h1 - 0.1, IF.kas], [k.r2 + 0.1, IF.tebessum], [k.zil1 + 0.15, IF.merak, 0.25], [k.emrem + 0.1, IF.tebessum], [k.h2 - 0.1, IF.merak], [k.r5 + 0.3, IF.dikkat], [k.r5s + 0.5, IF.merak], [k.r5s + 1.9, IF.kas],
    [k.h3 - 0.1, IF.kas], [k.r6 + 0.3, IF.dusun], [k.q1 - 0.1, IF.kas]], t);
  const gst = Math.max(pIn(t, k.h1 - 0.06, k.h1s + 0.2, 0.3, 0.35), pIn(t, k.h2 - 0.06, k.h2s + 0.3, 0.3, 0.35), pIn(t, k.h3 - 0.06, k.h3s + 0.05, 0.3, 0.35));
  const isr = pIn(t, k.q1 - 0.06, k.emre - 0.2, 0.3, 0.25), ac = pIn(t, k.emre - 0.12, cd0 + 0.2, 0.3, 0.2), vur = 8 * (H.nabiz(t, k.h1 + 0.3, 0.3) + H.nabiz(t, k.h2 + 0.55, 0.3) + H.nabiz(t, k.h3 + 0.85, 0.3) + H.nabiz(t, k.neden, 0.3));
  let tilt = 5 * gst + 4 * isr - 5 * ac, dsn = 0;
  if (say) { const u = q % 5, a = pIn(u, 2.9, 4.6, 0.35); look = kar([0.6, 0.1], [0.08, -0.42], a); expr = mixE(IF.dusun, IF.dusun2, a); tilt = 6 * a - 3 * (1 - a) * W(u, 0.2, 0.5); dsn = W(t, cd0 + 0.05, 0.4); }
  if (t >= cd) { expr = IF.gulus; look = [0, 0]; }
  const egil = 10 * pIn(t, k.r5s + 0.45, k.h3s + 0.1, 0.5, 0.4);   // dede takılınca öne eğilir, bekler
  const p = oturan(HK, { expr, lean: egil, head: { tilt: tilt + 0.6 * egil, look } }); p.talk = talkAt(S.tlD, HK, t);
  H.onayla(p, t, k.r2s + 0.05, 1, 0.4); H.onayla(p, t, k.r4s - 0.5, 1, 0.4);
  let r = mR, l = mL; r = kar(r, [X[HK] + 178, UST - 104 - vur], gst); r = kar(r, [X[HK] + 196, UST - 150], isr); r = kar(r, [X[HK] + 186, UST - 84 - vur], ac); l = kar(l, [X[HK] - 186, UST - 84 - vur], ac); l = kar(l, [X[HK] - 70, UST + 70], pIn(t, k.h1 - 0.35, k.h1s + 0.45, 0.25, 0.3));   // h1: sol el kucağa iner, iki satırlık altyazıya masa boş kalır
  H.reach(HK, p, 'L', l, 1, 'B'); H.reach(HK, p, 'R', r, 1, 'B');
  if (dsn > 0) p.armR = { sh: lerp(p.armR.sh, H.POZ.dusun.armR.sh, dsn), el: lerp(p.armR.el, H.POZ.dusun.armR.el, dsn), k: lerp(p.armR.k ?? 1, 1, dsn) };
  if (t >= cd) { const e = ease.enter(seg(t, cd + 0.25, 0.3)); p.armR = { sh: lerp(p.armR.sh, 165, e), el: lerp(p.armR.el, -10, e), k: 1 }; }
  if (isr > 0.85) p.elYok = 'R';
  const a = H.oyna(K, t, null, HK, p); if (isr > 0.85) a.isaret('R', [DB[0] - 60, DB[1] + 150]);
  return p;
}

// ——— ekran katmanı: üst satır, altyazı, sayaç, takip kartı ———
function kart(K, L, t, a, b = 54) {
  const c = K.ctx, u = 0.8 + 0.2 * spring(t - a, 320, 30), lh = b * 1.2, h = L.length * lh + 34; c.font = `800 ${b}px Rubik`; const w = Math.max(...L.map(s => c.measureText(s).width)) + 72;
  c.save(); c.translate(505, 290 + h / 2); c.scale(u, u); c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, Math.min(48, h / 2)); c.fillStyle = R.koyu; c.fill();
  L.forEach((s, i) => K.text(s, 0, -h / 2 + 17 + b * 0.84 + i * lh, b, R.yazi, 800)); c.restore(); return 290 + h;
}
const BOLUK = { r4: [0, 3], q1: [0, 4] };   // altyazı parçaları: kelimenin ölçülmüş anında değişir
function parca(q, t) {
  const B = BOLUK[q.line.id]; if (!B) return q; const w = q.line.words, kel = q.line.text.split(' '); let i = 0; while (i + 1 < B.length && t >= w[B[i + 1]].t0 - 0.04) i++;
  const a = i ? w[B[i]].t0 - 0.04 : q.line.t0 - 0.04, b = B[i + 1] ? w[B[i + 1]].t0 - 0.04 : q.line.t1 + 0.3; return { ...q, text: kel.slice(B[i], B[i + 1]).join(' '), age: t - a, left: b - t };
}
function altyazi(K, S, t) {
  let q = captionAt(S.tlD, t); if (!q || t >= S.cd0) return; q = parca(q, t); const c = K.ctx; c.font = '800 62px Rubik'; const gen = c.measureText(q.text).width, px = gen > 830 && gen <= 870 ? Math.floor(62 * 830 / gen) : 62, L = px < 62 ? [q.text] : wrap(c, q.text, 62, 800, 830), u = 0.9 + 0.1 * spring(q.age, 320, 30);   // 830'u az aşan satır tek satırda kalır (en çok 2 px küçülür)
  c.save(); c.translate(505, 1408 - (L.length - 1) * 74); c.scale(u, u); c.globalAlpha = clamp01(q.left / 0.1); c.font = '800 ' + px + 'px Rubik'; c.textAlign = 'center'; c.lineJoin = 'round';
  L.forEach((s, i) => { c.lineWidth = 20; c.strokeStyle = R.koyu; c.strokeText(s, 0, i * 74); c.fillStyle = RENK[q.line.who]; c.fillText(s, 0, i * 74); }); c.restore();
}
function sayac(K, t, S, y) {
  if (t < S.cd0 || t > S.cd) return; const c = K.ctx, dur = S.cd - S.cd0, left = S.cd - t, u = spring(t - S.cd0, 320, 30) * (1 - ease.exit(seg(t, S.cd - 0.25, 0.25))), son = left < 3, r = 44;
  c.save(); c.translate(505, y); c.scale(u, u); const b = 1 + 0.1 * (1 - ease.enter(clamp01((1 - (left % 1)) / 0.35)));
  c.lineCap = 'butt'; K.circ(-222, 0, r + 6, R.koyu, 0); c.beginPath(); c.arc(-222, 0, r - 5, -Math.PI / 2, -Math.PI / 2 + TAU * left / dur); c.lineWidth = 11; c.strokeStyle = son ? '#FF6B4A' : R.sari; c.stroke(); K.text(String(Math.ceil(left)), -222, 18 * b, 50 * b, R.yazi, 900);
  c.font = '900 58px Rubik'; c.lineJoin = 'round'; c.lineWidth = 18; c.strokeStyle = R.koyu; c.strokeText('SEN DE DÜŞÜN', -148, 21); K.text('SEN DE DÜŞÜN', -148, 21, 58, R.sari, 900, 'left'); c.restore();
}
const kamUygula = (c, [z, x, y], k = 1) => { c.translate(540, 960); c.scale(z * k, z * k); c.translate(-x, -y); };
function kapanis(K, t, u, S) {   // takip kartı: aynı salon, Hikmet Bey masadan el sallar
  const c = K.ctx; c.save(); kamUygula(c, kadraj([X[HK] + 10, HB[1]], [540, 1135], 1.4), 1 + 0.012 * u); salon(K, t, false);
  const e = ease.enter(seg(u, 0.2, 0.5)), p = oturan(HK, { expr: IF.gulus, head: { tilt: 5 * Math.sin(u * 2.2), look: [0, 0] } }); H.reach(HK, p, 'L', MASA(HK)[0], 1, 'B');
  p.armR = { sh: lerp(16, 150, e), el: lerp(-30, 14 + 16 * Math.sin(u * 9), e) }; H.oyna(K, t, null, HK, p); masa(K); elUst(K, HK, p, 'L'); c.restore();
  const a = 0.85 + 0.15 * spring(u + 0.12, 120, 24); c.save(); c.translate(505, 520); c.scale(a, a); c.beginPath(); c.roundRect(-385, -205, 770, 400, 40); c.fillStyle = R.koyu; c.fill();
  K.text(K.up('Bilmece Mesaisi'), 0, -128, 44, R.sari, 900); K.text('Her gün', 0, -34, 88, R.yazi, 900); K.text('yeni bilmece', 0, 56, 88, R.yazi, 900);
  c.beginPath(); c.roundRect(-150, 92, 300, 78, 39); c.fillStyle = '#D9603F'; c.fill(); K.text('Takip et', 0, 148, 50, '#FFF6E4', 800); c.restore();
}
export function draw(K, t, ep, tl, S) {
  if (t >= S.son) return kapanis(K, t, t - S.son, S);
  const c = K.ctx, sc = S.P.findLast(p => t >= p.t0) || S.P[0];
  c.save(); kamUygula(c, sc.cam, 1 + sc.itme * Math.min(t - sc.t0, 11)); salon(K, t); const hp = hikmetCiz(K, t, S), dp = dedeCiz(K, t, S); masa(K);
  for (const [key, p] of [[HK, hp], [DD, dp]]) for (const yan of ['L', 'R']) { const y = elNok(key, p, yan)[1]; if (y > UST - 4 && y < UST + 34) elUst(K, key, p, yan); }   // masada duran eller masanın üstünde
  c.restore();
  if (t < S.k.r2s + 0.15) kart(K, ['Rehber yok, hepsi ezberinde'], t, -1);
  else if (t >= S.cd0 && t < S.cd) sayac(K, t, S, kart(K, ['En sevdiği torununun', 'numarasını neden bilmiyor?'], t, S.cd0, 52) + 66);
  altyazi(K, S, t);
}
