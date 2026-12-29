// Bölüm 124 · BAYRAM KAPISI · v6 (29 Ara 2026, yeni tarz; storyboard: hikayeler/bolum_124_v6.md). Eski sürüm: arsiv/124_eski_2026-12-29/.
// Kapı açılır; Hikmet Bey'in elinde boş şeker tabağı, kapıda iki kardeş. Çocuklar seslendirilmez (YAYIN_KURALLARI [G]):
// Elif merdiveni gösterir, Emir kâğıt uzatır, iki cümleyi Hikmet Bey kâğıttan okur. Kâğıdın arka yüzü izleyiciye dönük.
// GÖSTERME: merdivendeki kardeşler hiçbir karede yok (gölge, ayak, ayakkabı, ses yok); merdiven boşluğu yarım duvarla kapalı,
// aşağısı kadraj dışında. Parmakla sayma yok. Şekerler kâsede yığın (sayılabilir sıra yok). Ekranda rakam yok: sayaç rakamsız
// dilimdir (7, 4, 3 görünmesin diye). Sayaçta tabağa en çok 2 şeker konur (2 koyma, 2 geri alma).
// Her kare t'nin saf fonksiyonudur; Math.random yok (şeker yığını tohumlu üreteçle).
import * as H from './hikaye.js';
import { IF, mixE, pIn, W, bak } from './parca.js';
import { talkAt, captionAt, wrap } from './sahne.js';
const { lerp, seg, ease, clamp01, INK, spring, LW } = H, TAU = Math.PI * 2;

// ═══════════ Kadro ═══════════
// Yan karakter kartları (dondurulmuş, eski sürümden aynen): Elif 10 yaş (uzun koyu saç, vişne elbise, beyaz yaka, hardal kese),
// Emir 8 yaş (yana taranmış kestane saç, petrol ceket, koyu gri pantolon). Baş = 1 U; ölçek Elif 215, Emir 196.
const HK = 'hikmet', EL = 'b124_elif', EM = 'b124_emir';
H.CARDS[HK].yeni = true;
if (!H.CARDS[EL]) {
  const d = H.CARDS.defne;
  H.CARDS[EL] = {
    ...d, key: EL, name: 'Elif', role: 'kardeş (yan karakter)', seed: 1241, yeni: true,
    head: { w: 0.92, h: 1.0, ear: 0.11 }, neck: 0.03,
    torso: { ...d.torso, len: 0.66, shoulder: 0.52, hip: 0.56, depth: 0.36, belly: 0.02, color: '#C4473A', shade: '#A3382E' },
    arm: { ...d.arm, upper: 0.32, lower: 0.3, w: 0.13, hand: 0.11, color: '#C4473A', shade: '#A3382E' },
    leg: { ...d.leg, upper: 0.33, lower: 0.31, w: 0.14, color: '#F2EDE2', shade: '#DAD3C4' },
    shoe: { ...d.shoe, color: '#8E2A2E', len: 0.25, h: 0.1 },
    skin: '#E9B993', skinShade: '#CF9E78', hair: '#3A2418',
    eyes: { gap: 0.36, w: 0.24, h: 0.3, y: 0.08 },
    features: ['skirt', 'hairLong'],
  };
  H.CARDS[EM] = {
    ...d, key: EM, name: 'Emir', role: 'kardeş (yan karakter)', seed: 1243, yeni: true,
    head: { w: 0.96, h: 1.0, ear: 0.13 }, neck: 0.03,
    torso: { ...d.torso, len: 0.6, shoulder: 0.5, hip: 0.5, depth: 0.36, belly: 0.04, color: '#2F6F6A', shade: '#255955' },
    arm: { ...d.arm, upper: 0.29, lower: 0.27, w: 0.14, hand: 0.11, color: '#2F6F6A', shade: '#255955' },
    leg: { ...d.leg, upper: 0.3, lower: 0.28, w: 0.16, color: '#3E4247', shade: '#30343A' },
    shoe: { ...d.shoe, color: '#1F1A17', len: 0.25, h: 0.1 },
    skin: '#DDA57C', skinShade: '#C48C64', hair: '#5A3424',
    eyes: { gap: 0.36, w: 0.25, h: 0.31, y: 0.08 },
    features: ['jacket', 'hairSlick'],
  };
}
const SC = { [HK]: 250, [EL]: 215, [EM]: 196 }, X = { [HK]: 780, [EL]: 270, [EM]: 470 };
const RENK = { [HK]: '#FFD67A' };   // altyazı: konuşanın rengi (yalnız Hikmet Bey konuşur)
const kisi = (k, o = {}) => H.kisi(k, { x: X[k], y: 1500, s: SC[k], ...H.POZ.dur, expr: IF.rahat, ...o, head: { tilt: 0, look: [0, 0.02], ...(o.head || {}) } });
const BAS = Object.fromEntries([HK, EL, EM].map(k => [k, H.eklem(k, kisi(k), 'head')]));

// ═══════════ Mekân: apartman sahanlığı, bayram sabahı. Üç ana renk: krem duvar, gök mavisi yağlı boya, kiremit ahşap ═══════════
const C = { duvar: '#F4E8CF', boya: '#86B5C4', boyaK: '#5E93A5', zemin: '#DCD0BA', zeminK: '#C6B89E', ahsap: '#9A5B3C', ahsapK: '#7A4329', kasa: '#FBF4E4', ic: '#F0C987', icZemin: '#C98F5A', bosluk: '#6F9FB0', gok: '#CFE6EA', koyu: '#22313A', hardal: '#E3B34A', krem: '#FFF3DC' };
const KX0 = 640, KX1 = 1010, KUST = 640, MERD = 150;
const kam = (c, z, x, y) => { c.translate(540, 960); c.scale(z, z); c.translate(-x, -y); };

function pencere(K, t) {   // döngüler: bulut kayar, kuş geçer
  const c = K.ctx, x = 400, y = 916, w = 180, h = 68;
  K.rect(x - 16, y - 16, w + 32, h + 32, C.kasa, LW);
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = C.gok; c.fillRect(x, y, w, h);
  const bx = x + ((t * 14 + 60) % (w + 150)) - 75; c.fillStyle = '#FFFFFF'; for (const [dx, dy, r] of [[0, 0, 16], [20, -7, 19], [42, 2, 15]]) { c.beginPath(); c.arc(bx + dx, y + 34 + dy, r, 0, TAU); c.fill(); }
  for (const [fx, fw, fh, r] of [[0, 84, 56, '#E2B98C'], [92, 70, 78, '#B9CDBB'], [168, 60, 44, '#E8CFA6']]) { c.fillStyle = r; c.fillRect(x + fx, y + h - fh, fw, fh); c.fillStyle = C.kasa; for (let j = 0; j < 2; j++) c.fillRect(x + fx + 10, y + h - fh + 10 + j * 22, fw - 20, 10); }
  const kx = x + ((t * 46) % (w + 120)) - 60, ky = y + 26 + 5 * Math.sin(t * 2.1), ka = 7 * Math.sin(t * 9); c.beginPath(); c.moveTo(kx - 15, ky - ka); c.quadraticCurveTo(kx - 7, ky - 8, kx, ky); c.quadraticCurveTo(kx + 7, ky - 8, kx + 15, ky - ka); c.lineWidth = 4; c.strokeStyle = INK; c.lineCap = 'round'; c.stroke();
  c.restore(); K.rect(x, y, w, h, null, LW * 0.8); K.line(x + w / 2, y, x + w / 2, y + h, 5); K.rect(x - 26, y + h + 14, w + 52, 18, C.kasa, LW * 0.8, 4);
}
function merdiven(K) {   // boşluk yarım duvarla kapalı; basamak ve aşağısı görünmez, içinde kimse yok
  const c = K.ctx, e = 0.62, L = 900 + MERD;
  K.rect(-900, 1110, L, 1400, C.bosluk, 0);
  c.beginPath(); c.moveTo(MERD, 1190); c.lineTo(-900, 1190 + e * L); c.lineTo(-900, 2600); c.lineTo(MERD, 2600); c.closePath(); K.fs(C.boyaK, LW);
  K.line(MERD + 4, 1178, -900, 1178 + e * L, 24, INK); K.line(MERD + 4, 1178, -900, 1178 + e * L, 14, C.ahsap);
  K.rect(MERD - 16, 1160, 36, 340, C.ahsap, LW, 4); K.circ(MERD + 2, 1152, 18, C.ahsap, LW);
}
function mekan(K, t) {
  const c = K.ctx;
  c.fillStyle = C.duvar; c.fillRect(-900, -900, 2900, 2010); c.fillStyle = C.boya; c.fillRect(-900, 1110, 2900, 390); K.line(-900, 1110, 2000, 1110, 6, C.boyaK);
  c.fillStyle = C.zemin; c.fillRect(-900, 1500, 2900, 1200);
  for (let x = -900; x < 2100; x += 120) K.line(x, 1500, x - 90, 2500, 3, C.zeminK); for (const y of [1585, 1700, 1850]) K.line(-900, y, 2000, y, 3, C.zeminK);
  K.line(-900, 1500, 2000, 1500, LW);
  pencere(K, t); merdiven(K);
  // kapı: kasa, iç koridor, konsol (üstünde şeker kâsesi), içe açılan kanat (menteşe solda)
  K.rect(KX0 - 28, KUST - 28, KX1 - KX0 + 56, 1500 - KUST + 28, C.kasa, LW);
  c.save(); c.beginPath(); c.rect(KX0, KUST, KX1 - KX0, 1500 - KUST); c.clip();
  c.fillStyle = C.ic; c.fillRect(KX0, KUST, 400, 900); c.fillStyle = C.icZemin; c.fillRect(KX0, 1340, 400, 200); K.line(KX0, 1340, KX1, 1340, 5);
  K.rect(884, 1214, 122, 300, C.ahsap, LW, 4); K.rect(902, 1250, 86, 70, C.ahsapK, 4, 4); K.rect(874, 1196, 142, 24, C.ahsapK, LW, 5);
  const ac = ease.enter(seg(t, -0.1, 0.6)), kw = lerp(260, 62, ac);
  K.rect(KX0, KUST - 10, kw, 880, C.ahsap, LW); if (kw > 110) K.rect(KX0 + 26, KUST + 40, kw - 52, 330, C.ahsapK, 4, 4); K.circ(KX0 + kw - 20, 1110, 10, C.hardal, 4);
  c.restore(); K.rect(KX0, KUST, KX1 - KX0, 1500 - KUST, null, LW);
  K.rect(1052, 1040, 40, 58, C.kasa, 4, 6); K.circ(1072, 1069, 10, C.hardal, 3);   // zil (yazısız)
  K.poly([[KX0 + 10, 1506], [KX1 - 10, 1506], [KX1 + 18, 1560], [KX0 - 18, 1560]], C.ahsap, LW * 0.8);   // paspas (ayakkabı yok)
}

// ═══════════ Nesneler ═══════════
const SR = ['#D9603F', '#E3B34A', '#2F7F7A', '#F7F1E3', '#7FA65A', '#B5643C'];
const YIGIN = (() => { const r = H.mulberry32(12401), o = []; for (let i = 0; i < 46; i++) { const a = r() * Math.PI, q = Math.sqrt(r()); o.push([Math.cos(a) * 92 * q, -Math.sin(a) * 46 * q - 4, r() * TAU, SR[Math.floor(r() * SR.length)], 0.8 + 0.35 * r()]); } return o.sort((p, q) => q[1] - p[1]); })();
function seker(K, x, y, a, r, k = 1) { const c = K.ctx; c.save(); c.translate(x, y); c.rotate(a); c.scale(k, k); K.poly([[-15, 0], [-27, -10], [-27, 10]], r, 3); K.poly([[15, 0], [27, -10], [27, 10]], r, 3); K.ell(0, 0, 18, 12, r, 3); c.restore(); }
const KASE = [942, 1196], KK = 0.56, AL = [940, 1132];   // kâse konsolun üstünde; AL = elin yığına değdiği yer
function kase(K) {   // şekerler üst üste yığın: sayılabilir sıra yok
  const c = K.ctx; c.save(); c.translate(...KASE); c.scale(KK, KK);
  c.save(); c.beginPath(); c.ellipse(0, -96, 104, 70, 0, Math.PI, 0); c.lineTo(104, -40); c.lineTo(-104, -40); c.closePath(); c.clip(); for (const [x, y, a, r, k] of YIGIN) seker(K, x, -96 + y * 1.25, a, r, k); c.restore();
  c.beginPath(); c.moveTo(-112, -100); c.quadraticCurveTo(-104, -30, -30, -24); c.lineTo(30, -24); c.quadraticCurveTo(104, -30, 112, -100); c.closePath(); K.fs('#FBF4E4', LW / KK * 0.9);
  K.rect(-40, -26, 80, 26, '#FBF4E4', LW / KK * 0.8, 6); K.line(-98, -78, 98, -78, 9, C.boyaK); c.restore();
}
const TABAK = [722, 1234], YUVA = [[-8, -17, 0.25], [36, -19, -0.3]], TUT = [TABAK[0] - 74, TABAK[1] + 6];
function tabak(K, [x, y]) { K.ell(x, y, 90, 20, '#FBF4E4', LW); K.ell(x, y - 3, 58, 11, '#E9DFC8', 3); }
function kese(K, [x, y], k = 1) {   // Elif'in bayram keseciği
  const c = K.ctx; c.save(); c.translate(x, y); c.scale(k, k);
  c.beginPath(); c.moveTo(-10, 2); c.quadraticCurveTo(-2, 22, -26, 34); c.moveTo(10, 2); c.quadraticCurveTo(2, 22, 26, 34); c.lineWidth = 5; c.strokeStyle = INK; c.stroke();
  c.beginPath(); c.moveTo(-26, 34); c.quadraticCurveTo(-44, 70, -30, 96); c.quadraticCurveTo(0, 108, 30, 96); c.quadraticCurveTo(44, 70, 26, 34); c.closePath(); K.fs(C.hardal, LW);
  K.line(-27, 42, 27, 42, 6, '#C4473A'); c.restore();
}
function yaka(K, p) { const n = H.eklem(EL, p, 'neck'), s = p.s; for (const m of [-1, 1]) K.ell(n[0] + m * 0.08 * s, n[1] + 0.09 * s, 0.1 * s, 0.06 * s, '#F7F3EA', LW * 0.6, m * 0.25); }

// ═══════════ Zaman ═══════════
// Sayaç olayları (sayaç başından sn): tabağa koy (+) / kâseye geri al (−). Tabakta en çok 2 şeker; 2 koyma, 2 geri alma.
const OLAY = [[1.0, 1, 0], [2.7, 1, 1], [5.6, -1, 1], [7.2, -1, 0]], BEK = [872, 1256];
// Kâğıt: Emir uzatır (UZ), Hikmet Bey sağ eliyle tutar (HM), okuma yerine kaldırır (OKU), soru öncesi konsola bırakır (KON).
const DUR = [12, 158];
const EX2 = 532, UZ = [644, 1200], HM = [700, 1192], OKU = [866, 1172], KON = [898, 1186];
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const S = { T, tl, tlS: tl, ep, cd, cd0, son: T('d6>') + 0.095, h1: T('h1'), hm: T('hm'), bek: T('hm:3'), hms: T('hm>'), hb: T('hb'), peki: T('hb:3'), hbs: T('hb>'), he: T('he'), hes: T('he>'), hr: T('hr'), hrs: T('hr>'), q1: T('q1'), kac: T('q1:4'), q1s: T('q1>') };
  S.p1 = S.hm - 0.14; S.p3 = S.hms + 0.05; S.p4 = S.hr - 0.2; S.p5 = S.q1 + 0.2; S.p6 = cd0;
  S.tV = S.p3 + 0.6; S.tB = S.tV + 0.18; S.tK = S.q1 + 0.1;   // iki el kâğıtta · Emir bırakır · konsola bırakma başlar
  // Hikmet Bey'in sağ eli sayaçta: kapalı formüllü iz (her hedef değişimi bir anahtar)
  const yv = i => [TABAK[0] + YUVA[i][0], TABAK[1] + YUVA[i][1] - 14], el = [[0, BEK]];
  for (const [a, yon, i] of OLAY) { const t = cd0 + a; if (yon > 0) el.push([t - 0.5, AL, 0.42], [t, yv(i), 0.5, ease.state, 34], [t + 0.68, BEK, 0.4]); else el.push([t - 0.5, yv(i), 0.42], [t, AL, 0.5, ease.state, 34], [t + 0.68, BEK, 0.4]); }
  el.push([cd0 + 8.7, [AL[0] - 6, AL[1] - 26], 0.5]);   // yine kâseye uzanır, üstünde bekler: karar veremez
  S.el = el;
  return S;
}
const tabaktaki = (S, t) => { const n = [0, 0]; for (const [a, yon, i] of OLAY) { const q = S.cd0 + a; if (yon > 0 && t >= q + 0.5) n[i] = 1; if (yon < 0 && t >= q) n[i] = 0; } return n; };
const eldeki = (S, t) => OLAY.find(([a]) => t >= S.cd0 + a && t < S.cd0 + a + 0.5);
// kâğıdın arka yüzü izleyiciye dönük (yazı görünmez); u: 0 katlı, 1 açık
function kagit(K, [x, y], u) { const w = lerp(74, 104, u), h = lerp(54, 126, u); K.rect(x - w / 2, y - h / 2, w, h, '#FBF6EA', LW * 0.8, 4); K.line(x - w / 2 + 6, y, x + w / 2 - 6, y, 3, '#D9CDB5'); if (u > 0.5) K.line(x, y - h / 2 + 6, x, y + h / 2 - 6, 3, '#D9CDB5'); }

// ═══════════ Oyun: üç kişi, tek mekân; plan yalnız kimin çizileceğini ve kamerayı seçer. Çocuklar hiç konuşmaz ═══════════
function oyun(K, t, S, { hik = true, cocuk = true, elif = true } = {}) {
  const tl = S.tl, sy = t - S.cd0, say = sy >= 0;
  mekan(K, t); kase(K);
  if (t >= S.tK + 0.4) K.poly([[862, 1190], [924, 1190], [916, 1204], [852, 1204]], '#FBF6EA', 4);   // konsola bırakılmış kâğıt
  const HH = [X[HK], 900], ELH = BAS[EL], MR = [60, 1330], hop = (a, d = 1.0) => 6 * Math.abs(Math.sin(TAU * 2.4 * (t - a))) * pIn(t, a, a + d, 0.15);

  // ——— Emir: kâğıdı vermek için iki yan adımla yaklaşır, soruya kadar orada kalır ———
  const m = kisi(EM, { expr: IF.tebessum }), yakin = t >= S.p3 && t < S.p5;
  if (yakin) H.yanAdim(m, t, { t0: S.p3, x0: X[EM], x1: EX2, adim: 1 }); else if (t >= S.p5) H.yanAdim(m, t, { t0: S.p5 + 0.1, x0: EX2, x1: X[EM], adim: 2 });
  const EMH = [m.x, BAS[EM][1]], uzan = 1 - W(t, 0.3, 0.45);   // kare 0: eli tabağa uzanmış; "Durun" ile geri çeker
  m.head.look = bak(EMH, HH); if (uzan > 0.4) m.head.look = bak(EMH, TABAK);
  // ——— Elif ———
  const gos = pIn(t, S.hm - 0.3, S.hms + 0.1, 0.3, 0.4);   // sözsüz: merdiveni gösterir
  const e = kisi(EL, { expr: IF.tebessum }); e.head.look = bak(ELH, HH); e.lean = -2 * gos;
  if (t >= S.p1 && t < S.p3) { if (t < S.bek) m.head.look = bak(EMH, MR); H.onayla(e, t, S.bek + 0.25, 2, 0.34); H.onayla(m, t, S.bek + 0.35, 2, 0.34); }
  if (t >= S.p3 && t < S.p4) {   // "Elif yazmış": Elif kıkırdar, sonunda başını sallar
    e.head.look = t < S.he ? bak(ELH, [EX2 + 100, 1200]) : bak(ELH, HH); e.expr = mixE(IF.tebessum, IF.sinsi, pIn(t, S.he, S.hes - 0.9, 0.3)); e.y -= hop(S.he + 0.15); H.onayla(e, t, S.hes - 0.75, 2, 0.34);
    m.head.look = t < S.tB + 0.3 ? bak(EMH, UZ) : bak(EMH, HH);
    // "Bilmeceyle mi söylüyorsunuz? Peki.": iki çocuk sırıtır, "Peki"de başını sallar
    const sir = pIn(t, S.hb + 0.35, S.he - 0.1, 0.25, 0.25); if (sir > 0) { e.expr = mixE(e.expr, IF.gulus, sir); m.expr = mixE(IF.tebessum, IF.gulus, sir); if (t < S.he) e.head.look = [lerp(e.head.look[0], bak(ELH, HH)[0], sir), lerp(e.head.look[1], bak(ELH, HH)[1], sir)]; }
    e.y -= hop(S.hb + 0.5, 0.8); H.onayla(e, t, S.peki - 0.05, 2, 0.3); H.onayla(m, t, S.peki + 0.05, 2, 0.3);
  }
  // "Emir yazmış": Emir utanır, yere bakar; sonra kâğıdı parmağıyla gösterir, sonunda başını sallar. Ablası ona bakıp güler
  const utan = pIn(t, S.hr + 0.05, S.hr + 1.25, 0.25, 0.3), goster = pIn(t, S.hr + 1.45, S.hrs - 0.55, 0.3, 0.3);
  if (t >= S.p4 && t < S.p5) {
    const lh = bak(EMH, [OKU[0], OKU[1] - 40]); m.head.look = [lerp(lerp(m.head.look[0], lh[0], goster), -0.15, utan), lerp(lerp(m.head.look[1], lh[1], goster), 0.55, utan)];
    m.head.tilt = 9 * utan; m.lean = -3 * utan; m.expr = mixE(mixE(IF.tebessum, IF.gulus, goster), IF.kapali, 0.55 * utan); H.onayla(m, t, S.hrs - 0.5, 2, 0.34);
    const bk = pIn(t, S.hr + 0.1, S.hrs - 0.2, 0.3, 0.3), le = bak(ELH, EMH); e.head.look = [lerp(e.head.look[0], le[0], bk), lerp(e.head.look[1], le[1], bk)]; e.expr = mixE(IF.tebessum, IF.sinsi, bk); e.y -= hop(S.hr + 0.3, 0.9);
  }
  // ——— Hikmet Bey: bütün sözler onun ———
  const h = kisi(HK, { expr: IF.merak, talk: talkAt(tl, HK, t) }), dur = pIn(t, -0.5, 1.75, 0.3, 0.45);
  h.head.look = bak(BAS[HK], EMH); h.head.tilt = -4 * dur;
  if (t > S.hm - 0.1 && t < S.p3) h.head.look = [-0.8, 0.3];
  // sağ el ve kâğıt
  const al = W(t, S.tV - 0.38, 0.34), kal = ease.state(seg(t, S.tB, 0.45)), birak = ease.state(seg(t, S.tK, 0.4)), don = W(t, S.tK + 0.45, 0.35);
  let elR = null, elW = 0;
  if (t >= S.tV - 0.4 && !say) { const p = t < S.tK ? [lerp(HM[0], OKU[0], kal), lerp(HM[1], OKU[1], kal) - 30 * Math.sin(Math.PI * kal)] : [lerp(OKU[0], KON[0], birak), lerp(OKU[1], KON[1], birak)]; elR = p; elW = al * (1 - don); }
  const okur = t >= S.tB + 0.3 && t < S.tK;
  if (t >= S.p3 && t < S.tB + 0.3) { h.head.look = bak(BAS[HK], UZ, 300, 330); h.expr = IF.merak; }
  if (okur) {   // okur; ilk cümleden sonra Elif'e bakar; ikinci cümlede kaşı kalkar; soru öncesi kâğıttan çocuklara bakıp düşünür
    const b = pIn(t, S.hes - 0.45, S.hr - 0.25, 0.25), d1 = W(t, S.hrs + 0.02, 0.25), d2 = W(t, S.hrs + 0.4, 0.25), lk = bak(BAS[HK], [OKU[0] - 20, OKU[1] - 50], 300, 330), ce = bak(BAS[HK], ELH), cm = bak(BAS[HK], EMH), w = Math.max(b, d1), g = pIn(t, S.peki - 0.3, S.he - 0.3, 0.22, 0.22), d3 = Math.max(d2, g);   // g: "Peki"de kâğıttan çocuklara bakar
    h.head.look = [lerp(lerp(lk[0], ce[0], w), cm[0], d3), lerp(lerp(lk[1], ce[1], w), cm[1], d3)];
    h.expr = t < S.he - 0.2 ? mixE(IF.tebessum, IF.gulus, g) : t < S.hr - 0.25 ? mixE(IF.tebessum, IF.sinsi, b) : mixE(mixE(IF.tebessum, IF.kas, pIn(t, S.hr + 1.2, S.hrs + 0.3, 0.3, 0.2)), IF.dusun2, d1); h.head.tilt = lerp(4, -6, d1); }
  if (t >= S.tK && !say) { const k = W(t, S.kac - 0.25, 0.35); h.head.look = [lerp(lerp(0.5, -0.42, don), -0.78, k), lerp(0.5, 0.3, k)]; h.expr = mixE(IF.dusun, IF.merak, k); h.head.tilt = lerp(3, -5, k); }
  if (say) {
    elR = H.iz(S.el, t); elW = 1;
    const bek = [[S.cd0, 0], [S.cd0 + 3.55, 1, 0.3], [S.cd0 + 4.9, 0, 0.3], [S.cd0 + 9.2, 1, 0.35]], k = H.iz(bek, t), lk = bak(BAS[HK], elR, 300, 330), lc = bak(BAS[HK], sy > 9 ? EMH : ELH);
    h.head.look = [lerp(lk[0], lc[0], k), lerp(lk[1], lc[1], k)]; h.expr = mixE(IF.dusun, IF.dusun2, pIn(t, S.cd0 + 4.9, S.cd0 + 8.6, 0.4)); h.head.tilt = lerp(3, -5, k);
    // çocuklar: ele bakar, birbirine bakar, kıkırdar
    const bb = pIn(t, S.cd0 + 3.5, S.cd0 + 5.0, 0.25) + pIn(t, S.cd0 + 8.9, S.cd0 + 12, 0.25);
    const le = bak(ELH, elR, 520, 420), lm = bak(EMH, elR, 420, 420), ee = bak(ELH, EMH), mm = bak(EMH, ELH);
    e.head.look = [lerp(le[0], ee[0], bb), lerp(le[1], ee[1], bb)]; m.head.look = [lerp(lm[0], mm[0], bb), lerp(lm[1], mm[1], bb)];
    e.expr = mixE(IF.merak, IF.sinsi, bb); m.expr = mixE(IF.merak, IF.sinsi, bb); e.y -= hop(S.cd0 + 3.7, 1.1) + hop(S.cd0 + 9.1, 1.1); m.y -= hop(S.cd0 + 3.85, 1.1) + hop(S.cd0 + 9.0, 1.1);
  }
  if (t >= S.cd) { h.expr = IF.gulus; h.head.look = [-0.3, 0.1]; h.y -= H.buldumHop(t, S.cd + 0.3, 46); H.onayla(h, t, S.cd + 1.6, 3, 0.4); H.onayla(e, t, S.cd + 1.0, 4, 0.45); H.onayla(m, t, S.cd + 1.2, 4, 0.45); }

  // ——— çizim: çocuklar → Hikmet Bey → tabak, şekerler, kâğıt → tutan eller ———
  const emirde = t >= S.p3 && t < S.tB;
  let mc = null;
  if (cocuk) {
    if (gos > 0) H.reach(EL, e, 'L', [X[EL] - 190, 1296], gos, 'B');
    const kr = H.elYeri(EL, e, 'R', 'asagi'); H.reach(EL, e, 'R', [kr[0] + 4, kr[1] - 6], 1, 'A');
    if (gos > 0.5) e.elYok = 'L';
    if (elif) { const a = H.oyna(K, t, null, EL, e); yaka(K, e); kese(K, [a.handR[0], a.handR[1] - 4], 0.9); a.tut('R'); if (gos > 0.5) a.isaret('L', [X[EL] - 520, 1420]); }
    if (uzan > 0) H.reach(EM, m, 'R', [TABAK[0] - 40, TABAK[1] - 20], uzan, 'A');
    if (yakin) H.reach(EM, m, 'R', UZ, W(t, S.p3 + 0.12, 0.36) * (1 - W(t, S.tB, 0.3)), 'A');
    if (goster > 0 && t >= S.p4) { H.reach(EM, m, 'R', [m.x + 96, 1268], goster, 'A'); if (goster > 0.5) m.elYok = 'R'; }
    mc = H.oyna(K, t, null, EM, m); if (goster > 0.5 && t >= S.p4) mc.isaret('R', [OKU[0], OKU[1] - 30]);
  }
  if (hik) {
    H.reach(HK, h, 'L', TUT, 1);
    if (elR && elW > 0) H.reach(HK, h, 'R', elR, elW, 'A'); else if (dur > 0) h.armR = { sh: lerp(h.armR.sh, DUR[0], dur), el: lerp(h.armR.el, DUR[1], dur) };
    const a = H.oyna(K, t, null, HK, h); tabak(K, TABAK);
    const n = tabaktaki(S, t); n.forEach((v, i) => { if (v) seker(K, TABAK[0] + YUVA[i][0], TABAK[1] + YUVA[i][1], YUVA[i][2], SR[i ? 2 : 0]); });
    a.tut('L');
    if (emirde && mc) { kagit(K, [mc.handR[0] + 26, mc.handR[1] - 6], 0); H.grip(K, EM, mc.handR, m.s); if (t >= S.tV) a.tut('R'); }
    else if (t >= S.tB && t < S.tK + 0.4) { kagit(K, [a.handR[0] - 26 + 8 * kal, a.handR[1] - 6 - 46 * kal * (1 - birak)], kal * (1 - birak)); a.tut('R'); }
    const o = say && eldeki(S, t); if (o) { a.tut('R'); seker(K, a.handR[0] - 4, a.handR[1] + 22, 0.2, SR[o[2] ? 2 : 0]); }
  } else if (emirde && mc) { kagit(K, [mc.handR[0] + 26, mc.handR[1] - 6], 0); H.grip(K, EM, mc.handR, m.s); }
}

// ═══════════ Ekran: üst satır, altyazı, sayaç, takip kartı ═══════════
function kart(K, s, t, a, b = 54, sol = false) {   // sol: hap kapının solundaki boş duvara yaslanır
  const c = K.ctx, u = 0.8 + 0.2 * spring(t - a, 320, 30); c.save(); c.font = `800 ${b}px Rubik`; const w = c.measureText(s).width + 70; c.translate(sol ? 96 + w / 2 : 505, 335); c.scale(u, u); c.font = `800 ${b}px Rubik`;
  c.beginPath(); c.roundRect(-w / 2, -48, w, 96, 48); c.fillStyle = C.koyu; c.fill(); K.text(s, 0, b * 0.35, b, C.krem, 800); c.restore();
}
const BOLUK = { he: [0, 7], hr: [0, 5], q1: [0, 4] };   // altyazı parçaları kelimenin ölçülmüş anında değişir
function parca(q, t) {
  const B = BOLUK[q.line.id]; if (!B) return q; const w = q.line.words, kel = q.line.text.split(' '); let k = 0; while (k + 1 < B.length && t >= w[B[k + 1]].t0 - 0.04) k++;
  const a = k ? w[B[k]].t0 - 0.04 : q.line.t0 - 0.04, b = B[k + 1] ? w[B[k + 1]].t0 - 0.04 : q.line.t1 + 0.3; return { ...q, text: kel.slice(B[k], B[k + 1]).join(' '), age: t - a, left: b - t };
}
function altyazi(K, S, t) {
  let q = captionAt(S.tl, t); if (!q || t >= S.cd0) return; q = parca(q, t); const c = K.ctx, L = wrap(c, q.text, 62, 800, 810), u = 0.9 + 0.1 * spring(q.age, 320, 30);
  c.save(); c.translate(505, 1408 - (L.length - 1) * 74); c.scale(u, u); c.globalAlpha = clamp01(q.left / 0.1); c.font = '800 62px Rubik'; c.textAlign = 'center'; c.lineJoin = 'round';
  L.forEach((r, i) => { c.lineWidth = 20; c.strokeStyle = C.koyu; c.strokeText(r, 0, i * 74); c.fillStyle = RENK[q.line.who] || C.krem; c.fillText(r, 0, i * 74); }); c.restore();
}
function sayac(K, t, S) {   // rakamsız: dilim küçülür
  if (t < S.cd0 || t > S.cd) return; const c = K.ctx, dur = S.cd - S.cd0, left = S.cd - t, u = spring(t - S.cd0, 320, 30) * (1 - ease.exit(seg(t, S.cd - 0.25, 0.25))), r = 44;
  c.save(); c.translate(505, 438); c.scale(u, u); K.circ(-222, 0, r + 6, C.koyu, 0); K.circ(-222, 0, r - 4, C.krem, 0);
  c.beginPath(); c.moveTo(-222, 0); c.arc(-222, 0, r - 4, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - left / dur)); c.closePath(); c.fillStyle = left < 3 ? '#D9603F' : C.koyu; c.fill();
  c.font = '900 58px Rubik'; c.lineJoin = 'round'; c.lineWidth = 18; c.strokeStyle = C.koyu; c.strokeText('SEN DE DÜŞÜN', -148, 21); K.text('SEN DE DÜŞÜN', -148, 21, 58, C.hardal, 900, 'left'); c.restore();
}
function kapanis(K, t, u) {   // takip kartı: aynı sahanlık; Hikmet Bey el sallar
  const c = K.ctx; c.save(); kam(c, 1.15 + 0.012 * u, 565, 915); mekan(K, t); kase(K);
  const e = ease.enter(seg(u, 0.25, 0.5));
  for (const k of [EL, EM]) { const p = kisi(k, { expr: IF.gulus, head: { look: [0, 0], tilt: (k === EL ? 4 : -4) * e } }); if (k === EL) { const kr = H.elYeri(EL, p, 'R', 'asagi'); H.reach(EL, p, 'R', [kr[0] + 4, kr[1] - 6], 1, 'A'); } const a = H.oyna(K, t, null, k, p); if (k === EL) { yaka(K, p); kese(K, [a.handR[0], a.handR[1] - 4], 0.9); a.tut('R'); } }
  const h = kisi(HK, { expr: IF.gulus, head: { tilt: 5 * Math.sin(u * 2.2), look: [0, 0] }, armR: { sh: lerp(16, 150, e), el: lerp(-30, 14 + 16 * Math.sin(u * 9), e) } }); H.reach(HK, h, 'L', TUT, 1);
  const a = H.oyna(K, t, null, HK, h); tabak(K, TABAK); a.tut('L'); c.restore();
  const s = 0.85 + 0.15 * spring(u + 0.12, 120, 24); c.save(); c.translate(505, 500); c.scale(s, s); c.beginPath(); c.roundRect(-385, -205, 770, 400, 40); c.fillStyle = C.koyu; c.fill();
  K.text(K.up('Bilmece Mesaisi'), 0, -128, 44, C.hardal, 900); K.text('Her gün', 0, -34, 88, C.krem, 900); K.text('yeni bilmece', 0, 56, 88, C.krem, 900); c.beginPath(); c.roundRect(-150, 92, 300, 78, 39); c.fillStyle = '#D9603F'; c.fill(); K.text('Takip et', 0, 148, 50, '#FFF6E4', 800); c.restore();
}
const grup = (S, t) => { const k = ease.state(seg(t, S.hr - 0.1, 0.6)) - ease.state(seg(t, S.q1 - 0.15, 0.6)); return [1.24 + 0.0035 * (t - S.p3) + 0.19 * k, 552 + 10 * k]; };
export function draw(K, t, ep, tl, S) {
  const c = K.ctx;
  if (t >= S.son) return kapanis(K, t, t - S.son);
  c.save();
  // Kadraj: zemin çizgisi ekranda sabit (gy); konuşmalı planlarda 1268 (altyazı figürlerin altındaki zemine düşer), sayaçta 525 + 770z
  const G = (z, cx, gy = 1268) => kam(c, z, cx, 1500 - (gy - 960) / z);
  if (t < S.p1) { G(1.26 + 0.006 * t, 560); oyun(K, t, S); }                                              // 1 grup planı: kapı açılır
  else if (t < S.p3) { const q = t - S.p1; G(1.45 + 0.008 * q, 200 - 2 * q); oyun(K, t, S, { hik: false }); }   // 2 iki çocuk ve merdiven tarafı
  else if (t < S.p6) { const [z, cx] = grup(S, t); G(z, cx); oyun(K, t, S); }                             // 3–5 grup planı; "Emir yazmış"ta 600 ms'de 1,15x yaklaşır, soruda geri açılır
  else { const q = Math.min(t - S.p6, 10.5), k = spring(t - S.p6, 170, 26), z1 = 1.27 + 0.003 * q, [z0, x0] = grup(S, S.p6); G(lerp(z0, z1, k), lerp(x0, 566, k), lerp(1268, 525 + 770 * z1, k)); oyun(K, t, S); }   // 6 sayaç: kamera yayla aşağı iner, doğrusal itme
  c.restore();
  if (t < S.cd0) kart(K, 'Kaç kardeşler?', t, -1, 54, true); else if (t < S.cd) kart(K, 'Kaç kız, kaç erkek kardeşler?', t, S.cd0, 50);
  altyazi(K, S, t); sayac(K, t, S);
  if (globalThis.__dbg) H.guvenliAlan(K);
}
