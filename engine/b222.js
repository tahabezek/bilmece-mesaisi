// Bölüm 222 · TEK GİDİŞTE DOKUZ KABLO (v4 "hikâye" dili, şartlı bilmece, cevapsız tasarım; storyboard: hikayeler/bolum_222_v5.md).
// Logline: Dokuz aynı kablo iki binayı bağlar; teknisyen Necmi tek gidiş tek dönüşle hepsini eşleştireceğini söyler.
// Kurgu: A binasının bodrumu (duvar kutusundan sarkan dokuz kablo ucu, sandığın üstünde ölçü aleti), B binasının deposu
// (dokuz uç, başka dizilişte), ve iki binanın yer altı kesiti (kablolar tek bir boru içinde: hangi ucun nereye gittiği görünmez).
// GÖSTERME (belge, bağlayıcı):
//  · Uçların ikişer bağlanması, bir ucun boşta bırakılması, numaralı etiket, uçlar arasında zincir/çift gösteren çizgi YOK.
//  · Aletin "var" gösterdiği an YOK: lamba her karede sönük, ibre sıfırda. B binasında hiçbir bağlantı YOK.
//  · Etiketler boş. Necmi kabloya yalnız bulunduğu binada (A) dokunur.
//  · Ok, ✓/✗, hesap yok. Kesitteki kesik çizgi yalnız şarttır: bir gidiş, bir dönüş.
// 14 Ara revizyon: soruyu Hikmet Bey Defne'ye sorar (q1); tat: Hikmet Bey'in çay bardağı ve kalkan kaşı (sözsüz).
// Sessiz figüran yok. Necmi'nin iş yelekli hâli `b222_tek` (kart burada türetilir, cast.js'e dokunulmaz).
// Her kare t'nin saf fonksiyonudur; Math.random yok (tohum: mulberry32); anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Karakter kartları ═══════════════════════════
const HK = 'hikmet', DF = 'defne', NC = 'b222_tek';
if (!H.CARDS[NC]) {
  const nc = H.CARDS.necmi;
  // Necmi teknisyen: Necmi'nin kendisi (aynı oran, yüz, saç) + turuncu iş yeleği
  H.CARDS[NC] = { ...nc, key: NC, torso: { ...nc.torso, color: '#C9792F', shade: '#A86426' }, features: nc.features.filter(f => f !== 'cardigan') };
}
const SC = { [HK]: 250, [DF]: 245, [NC]: 225 };
const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  emin: { brow: 0.09, browTilt: -0.08, eye: 1.06, pupil: 0.9, curve: 0.34, open: 0, w: 0.95 },
  sinsi: { brow: 0.08, browTilt: 0.06, eye: 0.8, pupil: 1, curve: 0.42, open: 0, w: 1.0 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.9, pupil: 1, curve: 0.46, open: 0, w: 1.0 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  suphe: { brow: 0.02, browTilt: 0.3, eye: 0.75, pupil: 1, curve: -0.1, open: 0, w: 0.8 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  dusun2: { brow: 0.05, browTilt: 0.25, eye: 0.9, pupil: 1, curve: -0.06, open: 0, w: 0.8 },
  kas: { brow: 0.11, browTilt: 0.5, eye: 0.92, pupil: 1, curve: 0.12, open: 0, w: 0.9 },   // Hikmet Bey'in kaşı: tek kaş kalkık, hafif tebessüm
};

// ═══════════════════════════ Ölçüler: A bodrumu (dünya) ═══════════════════════════
const FL = 1500;
const X = { hik: 580, hik2: 695, nec: 1150, def: 1420, defGir: 1760 };   // hik2: Hikmet Bey çayını alıp döndüğü yer (q1, sayaç)
const KUTU = { x: 740, y: 880, w: 320, h: 80 };                                   // duvardaki bağlantı kutusu
const KAB = Array.from({ length: 9 }, (_, i) => ({ ust: [770 + i * 32.5, KUTU.y + KUTU.h], uc: [720 + i * 45, 1240] }));
const SANDIK = { x: 870, w: 170, h: 120 };                                         // ölçü aletinin durduğu sandık
const ALET = { x: 870, y: FL - SANDIK.h, w: 150, h: 96 };                          // alet: tabanın ortası
const LAMBA = [ALET.x - 34, ALET.y - ALET.h + 34];
const CANTA0 = [1010, FL];
const ISIK_A = { ...M.ISIK.gunduz, duvar: '#7F8D86', bant: '#68756F', trim: '#C9C2B0', zemin: '#A39C8C', zeminCizgi: '#8C8576' };
const ISIK_B = { ...M.ISIK.gunduz, duvar: '#9A5E44', bant: '#7E4B36', trim: '#D8C7A8', zemin: '#A39C8C', zeminCizgi: '#8C8576' };

// ═══════════════════════════ Nesneler ═══════════════════════════
const KABLO = '#3B4045', BAKIR = '#C8783A';
// Tek kablo: üst noktadan uca sarkan eğri; uçta 22 px soyulmuş bakır
function kabloCiz(K, ust, uc, { sark = 150, k = 1 } = {}) {
  const { ctx } = K, c = [ust[0] + (uc[0] - ust[0]) * 0.15, Math.max(ust[1], uc[1]) - sark * 0.25 + 40 * k];
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(ust[0], ust[1]); ctx.quadraticCurveTo(ust[0], c[1], uc[0], uc[1]);
  ctx.lineWidth = 15 * k; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 8 * k; ctx.strokeStyle = KABLO; ctx.stroke();
  K.line(uc[0], uc[1], uc[0], uc[1] + 24 * k, 12 * k, INK); K.line(uc[0], uc[1] + 2 * k, uc[0], uc[1] + 24 * k, 6 * k, BAKIR);
}
const kabloUcu = uc => [uc[0], uc[1] + 20];
// Duvar kutusu + boru (borunun ucu zemine iner: kablolar yerin altından gelir)
function kutuCiz(K) {
  const { x, y, w, h } = KUTU;
  K.rect(x + w - 6, y + 22, 66, 36, '#8E9692', LW * 0.8, 6); K.rect(x + w + 26, y + 22, 36, FL - y - 22, '#8E9692', LW * 0.8, 6);
  K.rect(x + w + 18, FL - 30, 52, 30, '#6E7672', LW * 0.7, 4);
  K.rect(x, y, w, h, '#A7AEA9', LW, 10); K.rect(x + 14, y + 12, w - 28, 14, '#8E9692', 0, 4);
  for (const px of [x + 20, x + w - 20]) K.circ(px, y + h - 18, 6, '#6E7672', 3);
}
// Ölçü aleti (süreklilik test cihazı): gövde, sönük lamba, sıfırda ibre, iki soket
function aletCiz(K, probEl = null, klips = null) {
  const { x, y, w, h } = ALET, { ctx } = K;
  K.rect(x - SANDIK.w / 2, FL - SANDIK.h, SANDIK.w, SANDIK.h, '#B07A45', LW, 6);
  K.line(x - SANDIK.w / 2 + 10, FL - SANDIK.h / 2, x + SANDIK.w / 2 - 10, FL - SANDIK.h / 2, 4, '#8C5C36');
  K.rect(x - w / 2, y - h, w, h, '#E0B23E', LW, 12);
  K.rect(x - w / 2 + 12, y - h + 12, w - 24, h - 34, '#2F3A36', LW * 0.6, 6);
  K.circ(LAMBA[0], LAMBA[1], 15, '#5A605B', LW * 0.6);                                   // lamba: sönük
  ctx.beginPath(); ctx.arc(x + 22, y - h + 52, 26, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = 3; ctx.strokeStyle = '#C9C2B0'; ctx.stroke();
  K.line(x + 22, y - h + 52, x + 22 + Math.cos(Math.PI * 1.12) * 24, y - h + 52 + Math.sin(Math.PI * 1.12) * 24, 4, '#E9E4D8');   // ibre sıfırda
  const sk = [[x - 30, y - 12], [x + 30, y - 12]];
  K.circ(sk[0][0], sk[0][1], 8, '#C2412F', LW * 0.5); K.circ(sk[1][0], sk[1][1], 8, '#2A2A2A', LW * 0.5);
  // kablo uçları (probun ve klipsin telleri)
  const tel = (a, b, renk) => { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2, Math.max(a[1], b[1]) + 70, b[0], b[1]); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = renk; ctx.stroke(); };
  const pr = probEl || [x - 40, y - h - 6], kl = klips || [x + 44, y - h - 4];
  tel(sk[0], pr, '#C2412F'); tel(sk[1], kl, '#3A3A3A');
  return { pr, kl };
}
// Prob: elde tutulan kalem (uç aşağı-sola doğru)
function probCiz(K, [x, y], aci = 0.5) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(aci);
  K.rect(-7, -34, 14, 46, '#C2412F', LW * 0.6, 5); K.line(0, 12, 0, 34, 6, INK); K.line(0, 12, 0, 32, 3, '#C9C2B0');
  ctx.restore();
}
// Timsah klips (kablonun bakır ucunda)
function klipsCiz(K, [x, y]) { K.poly([[x - 12, y - 8], [x + 12, y - 8], [x + 8, y + 18], [x - 8, y + 18]], '#2A2A2A', LW * 0.6); K.line(x - 6, y + 4, x + 6, y + 4, 3, '#8E9692'); }
// Pense
function penseCiz(K, [x, y], ac = 0) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.5); ctx.scale(1.45, 1.45);
  for (const s of [-1, 1]) { ctx.save(); ctx.rotate(s * (0.08 + 0.12 * ac)); K.rect(-6 + s * 4, 0, 12, 62, '#C2412F', LW * 0.6, 5); K.poly([[-5, 0], [5, 0], [s * 3, -40]], '#8E9692', LW * 0.6); ctx.restore(); }
  K.circ(0, 0, 6, '#6E7672', LW * 0.5); ctx.restore();
}
// Etiket demeti: halkada boş beyaz etiketler (üst üste, sayılmaz; üstlerinde yazı yok)
function etiketCiz(K, [x, y], sal = 0) {
  const { ctx } = K;
  ctx.beginPath(); ctx.arc(x, y, 14, 0, TAU); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = '#B9BDB6'; ctx.stroke();
  [[-0.55, '#F4EFE3'], [-0.2, '#ECE6D6'], [0.2, '#F4EFE3'], [0.55, '#ECE6D6']].forEach(([a, c]) => {
    ctx.save(); ctx.translate(x, y + 10); ctx.rotate(a + sal); K.rect(-17, 8, 34, 52, c, LW * 0.6, 5); K.circ(0, 16, 4, INK, 0); ctx.restore();
  });
}
// Alet çantası (p = tabanın ortası)
function cantaCiz(K, [x, y]) {
  const { ctx } = K;
  K.line(x - 24, y - 112, x - 30, y - 72, 9, '#5A6068'); K.rect(x - 32, y - 142, 16, 34, '#C2412F', LW * 0.5, 5);
  ctx.beginPath(); ctx.moveTo(x - 64, y - 80); ctx.lineTo(x + 64, y - 80); ctx.lineTo(x + 74, y); ctx.lineTo(x - 74, y); ctx.closePath(); K.fs('#3F5A50', LW * 0.8);
  K.rect(x - 70, y - 88, 140, 18, '#33493F', LW * 0.7, 6);
  ctx.beginPath(); ctx.moveTo(x - 40, y - 86); ctx.quadraticCurveTo(x, y - 142, x + 40, y - 86); ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = '#2A3A33'; ctx.stroke();
}
const cantaSap = ([x, y]) => [x, y - 116];
// İnce belli çay bardağı (Hikmet Bey'in elinde; tat vuruşu: bilmeceyle ilgisi yok). (x, y) tabanın ortası
function bardak(K, x, y, k = 1) {
  const { ctx } = K;   // elde tutulur: tabak yok
  ctx.beginPath(); ctx.moveTo(x - 17 * k, y - 66 * k); ctx.quadraticCurveTo(x - 19 * k, y - 46 * k, x - 10 * k, y - 32 * k); ctx.quadraticCurveTo(x - 19 * k, y - 14 * k, x - 14 * k, y - 2 * k);
  ctx.lineTo(x + 14 * k, y - 2 * k); ctx.quadraticCurveTo(x + 19 * k, y - 14 * k, x + 10 * k, y - 32 * k); ctx.quadraticCurveTo(x + 19 * k, y - 46 * k, x + 17 * k, y - 66 * k); ctx.closePath();
  K.fs('#B4521E', LW * 0.7);
  ctx.fillStyle = '#F2EBDD'; ctx.fillRect(x - 15 * k, y - 64 * k, 30 * k, 9 * k);
}
// Tabela (duvarda)
function tabela(K, x, y, metin, w = 330) { K.rect(x - w / 2 + 6, y - 40 + 7, w, 80, INK, 0, 12); K.rect(x - w / 2, y - 40, w, 80, PAL.paper, LW, 12); K.text(metin, x, y + 20, 54, INK, 900); }

// ——— A bodrumu ———
function bodrumA(K, t) {
  M.oda(K, { x0: -400, x1: 2300, isik: ISIK_A, duvar: 'duz', zemin: 'karo' });
  // tavan borusu
  K.rect(-400, 560, 2700, 36, '#8E9692', LW * 0.8, 0);
  for (const bx of [140, 700, 1260, 1820]) K.rect(bx, 548, 30, 60, '#6E7672', LW * 0.6, 4);
  // yüksek bodrum penceresi (döngü: bulut)
  const px = 200, py = 650, pw = 290, ph = 130;
  K.rect(px - 12, py - 12, pw + 24, ph + 24, '#C9C2B0', LW);
  const { ctx } = K; ctx.save(); ctx.beginPath(); ctx.rect(px, py, pw, ph); ctx.clip();
  ctx.fillStyle = '#E9C99C'; ctx.fillRect(px, py, pw, ph);
  M.bulut(K, px + ((t * 18) % (pw + 260)) - 130, py + 40, 0.6);
  K.rect(px - 10, py + ph - 42, pw + 20, 60, '#86A862', 0, 0); K.line(px, py + ph - 42, px + pw, py + ph - 42, 4);
  ctx.restore(); K.rect(px, py, pw, ph, null, LW); K.line(px + pw / 2, py, px + pw / 2, py + ph, 8, '#C9C2B0');
  M.duvarSaati(K, 1265, 730, 50, 14.6 + t / 60, t);                                 // döngü: saniye ibresi
  // sağda merdiven (bodruma iniş)
  for (let i = 0; i < 7; i++) K.rect(1640 + i * 70, 1500 - (7 - i) * 60, 520, 60, '#B3AC9C', LW * 0.7, 2);
  K.line(1620, 1050, 2100, 640, 10, '#5A6068');
  kutuCiz(K);
}

// ——— B deposu ———
const KAB_B = (() => {
  const r = H.mulberry32(222), out = [];
  for (let i = 0; i < 9; i++) out.push({ ust: [700 + i * 30, 1020], uc: [600 + i * 62 + (r() - 0.5) * 30, 1150 + r() * 170], sark: 120 + r() * 90 });
  // dizilişi karıştır (A'dakiyle aynı değil)
  return out.map((q, i, a) => ({ ...q, ust: a[(i * 4) % 9].ust }));
})();
function depoB(K, t) {
  M.oda(K, { x0: 200, x1: 1700, isik: ISIK_B, duvar: 'duz', zemin: 'karo' });
  const { ctx } = K;
  ctx.globalAlpha = 0.22; for (let y = 600; y < 1340; y += 48) { K.line(200, y, 1700, y, 3, '#6E3E2C'); for (let x = 200 + ((y / 48) % 2) * 60; x < 1700; x += 120) K.line(x, y, x, y + 48, 3, '#6E3E2C'); } ctx.globalAlpha = 1;
  tabela(K, 960, 760, 'B BİNASI');
  // havalandırma pervanesi (döngü)
  const fx = 1230, fy = 800, fr = 70;
  K.circ(fx, fy, fr + 14, '#C9C2B0', LW); K.circ(fx, fy, fr, '#3F4A4E', LW * 0.6);
  for (let i = 0; i < 4; i++) { const a = t * 5.2 + i * TAU / 4; ctx.save(); ctx.translate(fx, fy); ctx.rotate(a); K.ell(0, -fr * 0.5, 16, fr * 0.42, '#9BA4A6', LW * 0.5); ctx.restore(); }
  K.circ(fx, fy, 12, '#6E7672', LW * 0.5);
  // raf ve koliler (solda)
  K.rect(300, 980, 260, 16, '#8C5C36', LW * 0.7, 3); K.rect(300, 1200, 260, 16, '#8C5C36', LW * 0.7, 3);
  K.line(310, 990, 310, 1500, 10, '#6E4A2E'); K.line(550, 990, 550, 1500, 10, '#6E4A2E');
  K.rect(320, 900, 110, 80, '#C9A46A', LW * 0.7, 4); K.rect(440, 920, 100, 60, '#B98F55', LW * 0.7, 4);
  K.rect(330, 1110, 200, 90, '#C9A46A', LW * 0.7, 4); K.rect(350, 1380, 180, 120, '#B98F55', LW * 0.7, 4);
  // kablo kutusu (duvarın alt yarısında) + yerden gelen boru
  K.rect(1000, 1000, 40, 500, '#8E9692', LW * 0.8, 6);
  K.rect(680, 960, 340, 70, '#A7AEA9', LW, 10);
  for (const q of KAB_B) kabloCiz(K, q.ust, q.uc, { sark: q.sark });
}

// ——— Yer altı kesiti ———
const KS = { zemin: 820, a: [140, 420], b: [620, 900], dip: 1160, ust: 560, boruY: 1250 };
function kesit(K, t) {
  const { ctx } = K, { zemin, a, b, dip, ust } = KS;
  M.acikHava(K, { x0: -200, x1: 1300, floorY: zemin, zemin: 'asfalt', gunes: 0.3, siluet: false, t });
  // toprak
  K.rect(-200, zemin, 1500, 1200, '#9C7650', 0, 0);
  const r = H.mulberry32(2221);
  ctx.globalAlpha = 0.5; for (const y of [980, 1340, 1560, 1780]) K.line(-200, y, 1300, y + 10, 4, '#86623F'); ctx.globalAlpha = 1;
  for (let i = 0; i < 40; i++) { const x = -100 + r() * 1300, y = zemin + 40 + r() * 1000; if (x > a[0] - 20 && x < b[1] + 20 && y < dip + 30) continue; K.ell(x, y, 8 + r() * 10, 6 + r() * 6, '#B08A60', 3); }
  // yol (iki bina arası) ve kaldırım
  K.rect(-200, zemin - 18, 1500, 18, '#BDB4A2', LW * 0.7, 0);
  K.rect(a[1], zemin - 6, b[0] - a[1], 24, '#5D6A61', LW * 0.7, 0);
  for (let x = a[1] + 30; x < b[0] - 30; x += 60) K.line(x, zemin + 6, x + 30, zemin + 6, 5, '#E9E4D8');
  // boru (yerin altından; içindeki kablolar görünmez)
  ctx.beginPath(); ctx.moveTo(a[1], 1080); ctx.quadraticCurveTo(a[1] + 30, KS.boruY, a[1] + 100, KS.boruY); ctx.lineTo(b[0] - 100, KS.boruY); ctx.quadraticCurveTo(b[0] - 30, KS.boruY, b[0], 1080);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 40; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 28; ctx.strokeStyle = '#8E9692'; ctx.stroke();
  // binalar (yer üstü)
  const bina = ([x0, x1], renk, ad, h) => {
    K.rect(x0, ust + 260 - h, x1 - x0, h, renk, LW, 4);
    K.rect(x0 - 12, ust + 260 - h - 18, x1 - x0 + 24, 22, H.mixHex(renk, INK, 0.25), LW * 0.8, 4);
    for (let i = 0; i < 2; i++) K.rect(x0 + 30 + i * 90, ust + 260 - h + 110, 60, 56, '#E9C99C', LW * 0.6, 4);
    K.rect(x1 - 84, zemin - 110, 58, 110, '#8C6A44', LW * 0.7, 4);
    K.rect((x0 + x1) / 2 - 116, ust + 260 - h + 22, 232, 62, PAL.paper, LW * 0.8, 10); K.text(ad, (x0 + x1) / 2, ust + 260 - h + 69, 44, INK, 900);
  };
  bina(a, '#D9B48A', 'A BİNASI', 260); bina(b, '#B9C9A8', 'B BİNASI', 230);
  // bodrumlar (kesit)
  for (const [x0, x1] of [a, b]) { K.rect(x0, zemin, x1 - x0, dip - zemin, '#C9C2B0', LW, 0); K.rect(x0, dip - 30, x1 - x0, 30, '#A39C8C', LW * 0.7, 0); }
  // A: kutu sağ duvarda, uçlar sıralı sarkar · B: kutu sol duvarda, uçlar başka dizilişte
  K.rect(a[1] - 40, 1020, 34, 64, '#A7AEA9', LW * 0.7, 5);
  for (let i = 0; i < 9; i++) kabloCiz(K, [a[1] - 36 + i * 3.4, 1084], [a[1] - 104 + i * 9, 1118 + (i % 2) * 4], { sark: 40, k: 0.45 });
  K.rect(b[0] + 6, 1020, 34, 64, '#A7AEA9', LW * 0.7, 5);
  const rb = H.mulberry32(2223);
  for (let i = 0; i < 9; i++) kabloCiz(K, [b[0] + 10 + ((i * 4) % 9) * 3.4, 1084], [b[0] + 40 + i * 13 + (rb() - 0.5) * 8, 1060 + rb() * 50], { sark: 60, k: 0.45 });
}
// Kesik yol: bir gidiş (üst yay, hardal), bir dönüş (alt yay, mercan). u: çizilen oran
const YOL_GIT = [[300, 935], [300, 470], [740, 470], [760, 990]];
const YOL_DON = [[760, 1040], [740, 600], [310, 600], [318, 950]];
function bez(P, u) { const v = 1 - u; return [0, 1].map(k => v * v * v * P[0][k] + 3 * v * v * u * P[1][k] + 3 * v * u * u * P[2][k] + u * u * u * P[3][k]); }
function yolCiz(K, P, u, renk) {
  if (u <= 0.001) return;
  const { ctx } = K, n = 60, pts = [];
  for (let i = 0; i <= n * u; i++) pts.push(bez(P, i / n));
  pts.push(bez(P, u));
  for (const [lw, c] of [[17, INK], [9, renk]]) { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.setLineDash([26, 20]); ctx.lineDashOffset = 0; ctx.lineWidth = lw; ctx.strokeStyle = c; ctx.lineCap = 'butt'; ctx.stroke(); }
  ctx.setLineDash([]);
  if (u > 0.98) {   // yön başı (gidiş ve dönüş ayrı ayrı okunsun)
    const p = bez(P, 1), q = bez(P, 0.96), a = Math.atan2(p[1] - q[1], p[0] - q[0]);
    ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(a); K.poly([[8, 0], [-22, -17], [-22, 17]], renk, LW * 0.7); ctx.restore();
  }
}

// ═══════════════════════════ Sayaç ve soru panosu (206/212 düzeni) ═══════════════════════════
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
function sorular(K, t, tm, L, y0) {
  if (!L.length || t < tm.cd0 - 0.05 || t >= tm.cd) return;
  const { ctx } = K, x0 = 70, w = 940, pad = 26, fs = 50, lh = 58;
  ctx.font = `700 ${fs}px Rubik`;
  const sat = [];
  L.forEach((m, i) => { let cur = ''; const out = [];
    for (const k of m.split(' ')) { const dn = cur ? cur + ' ' + k : k; if (ctx.measureText(dn).width > w - 2 * pad) { out.push(cur); cur = k; } else cur = dn; }
    out.push(cur); out.forEach((o, j) => sat.push({ i, o, ilk: j === 0 })); });
  const h = pad * 2 + sat.length * lh;
  const inU = H.spring(t - tm.cd0, H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, tm.cd - 0.3, 0.3));
  ctx.save(); ctx.globalAlpha = clamp01(inU * 1.5) * out;
  ctx.translate(540, y0); ctx.scale(0.94 + 0.06 * inU, 0.94 + 0.06 * inU); ctx.translate(-540, -y0);
  K.rect(x0 + 8, y0 + 9, w, h, INK, 0, 26); K.rect(x0, y0, w, h, PAL.paper, LW, 26);
  let y = y0 + pad + lh * 0.78;
  sat.forEach(q => {
    const g = ease.enter(seg(t, tm.cd0 + 0.15, 0.3));
    ctx.save(); ctx.globalAlpha *= g; ctx.translate(0, 12 * (1 - g));
    ctx.font = `700 ${fs}px Rubik`; ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.fillText(q.o, 540, y); ctx.textAlign = 'left';
    ctx.restore(); y += lh;
  });
  ctx.restore();
}

// ═══════════════════════════ build ═══════════════════════════
const on = (key, x, o = {}) => H.kisi(key, { x, s: SC[key], ...POZ.dur, ...o, head: { tilt: 0, look: [0, 0.02], ...(o.head || {}) } });
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    h1: T('h1'), yerin: T('h1:5'), dokuz: T('h1:7'), hangi: T('h1:10'), karsida: T('h1:12'), h1s: T('h1>'),
    h2: T('h2'), tipatip: T('h2:1'), elektrik: T('h2:4'), h2yok: T('h2:6'), h2s: T('h2>'),
    c1: T('c1'), alet: T('c1:1'), iki: T('c1:4'), baglanti: T('c1:8'), onu: T('c1:11'), baska: T('c1:13'), c1s: T('c1>'),
    c2: T('c2'), bagla: T('c2:3'), etiket: T('c2:5'), ama: T('c2:6'), yalniz: T('c2:8'), binada: T('c2:10'), c2s: T('c2>'),
    h3: T('h3'), buradan: T('h3:2'), karsiya: T('h3:5'), geri: T('h3:9'), h3s: T('h3>'),
    c3: T('c3'), dokuzunu: T('c3:3'), c3s: T('c3>'),
    q1: T('q1'), q1sence: T('q1:2'), q1nasil: T('q1:5'), q1s: T('q1>'),
  };
  tm.k = { kesit: tm.yerin - 0.12, depo: tm.hangi - 0.1, h2: tm.h2 - 0.3, c1: tm.c1 - 0.3, kesit2: tm.h3 - 0.3, c3: tm.c3 - 0.3 };
  const KAM = {
    acilis: [1.05, 900, 860], acilis2: [1.1, 900, 880],
    kesit: [1.15, 530, 900], kesit2: [1.17, 530, 890],
    depo: [1.2, 900, 960], depo2: [1.28, 900, 985],
    h2: [1.3, 720, 970],
    c1: [1.3, 1010, 970], ins: [1.46, 900, 1035], c2: [1.3, 1060, 970],
    c3: [1.3, 1150, 970], q1: [1.24, 900, 965], q1b: [1.06, 1060, 950],
    sayac: [0.95, 1065, 770],
  };
  const film = H.sahneler([
    { id: 'acilis', t0: 0, cam: [[0, ...KAM.acilis], [tm.yerin - 0.2, ...KAM.acilis2]] },
    { id: 'kesit', t0: tm.k.kesit, cam: [[0, ...KAM.kesit], [tm.hangi - 0.2, 1.18, 530, 905]] },
    { id: 'depo', t0: tm.k.depo, cam: [[0, ...KAM.depo], [tm.h2 - 0.35, ...KAM.depo2]] },
    { id: 'h2', t0: tm.k.h2, cam: [[0, ...KAM.h2], [tm.h2s, 1.34, 720, 965]] },
    { id: 'c1', t0: tm.k.c1, cam: [[0, ...KAM.c1], [tm.onu - 0.1, ...KAM.ins], [tm.c1s + 0.05, ...KAM.c2], [tm.yalniz, 1.26, 1080, 975]] },
    { id: 'kesit2', t0: tm.k.kesit2, cam: [[0, ...KAM.kesit2], [tm.h3s, 1.15, 530, 900]] },
    { id: 'c3', t0: tm.k.c3, cam: [[0, ...KAM.c3], [tm.c3s, 1.33, 1230, 965]] },
    { id: 'q1', t0: tm.c3s + 0.08, cam: [[0, ...KAM.q1], [tm.q1 + 0.1, ...KAM.q1b]] },
    { id: 'sayac', t0: cd0, cam: [[0, ...KAM.sayac]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, 1.4, X.def, 935]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/zoom|aynı hedef|sert kesme sayısı/.test(w)) console.error('sahne uyarısı: ' + w);
  const tlD = { ...tl, lines: tl.lines.map(l => l.who === 'necmi' ? { ...l, who: NC } : l) };
  const tlS = { ...tl, lines: tl.lines.map(l => ({ ...l })) };
  for (const l of tlS.lines) { const k = film.kesmeler.find(c => c > l.t0 + 0.1 && c < l.t1 + 0.35); if (k && !['h1'].includes(l.id)) l.t1 = Math.min(l.t1, k - 0.32); }
  return { tm, film, tl, tlD, tlS, tlA: { ...tl, lines: [] }, KAM };
}

// ═══════════════════════════ draw ═══════════════════════════
function itme(cam, u, z, ax, ay) {
  const z0 = cam.zoom, z1 = z0 * (1 + (z - 1) * u), wx = cam.cx + (ax - 540) / z0, wy = cam.cy + (ay - 960) / z0;
  cam.zoom = z1; cam.cx = wx - (ax - 540) / z1; cam.cy = wy - (ay - 960) / z1;
}
const ALTY = { acilis: 1330, kesit: 1380, kesit2: 1380, depo: 1330, h2: 1340, c1: 1330, c3: 1340, q1: 1380 };
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.006,
  kamera(cam, t, B) {
    const { tm } = S;
    if (B.sc.id === 'sayac') itme(cam, clamp01((t - tm.cd0) / 10), 1.06, 540, 1150);
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    if (id === 'sayac') sorular(K, t, tm, ep.sorular || [], B.top + 116);
    if (t < tm.end && !(t >= tm.cd0 - 0.05 && t < tm.buldum - 0.05))
      H.altyazi(K, S.tlS, t, B.cam, B.heads, { y: id === 'c1' && t < tm.c2 - 0.1 ? 510 : ALTY[id] || 1330, kuyruksuz: id === 'depo' });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

const bakF = (h, q, kx = 380, ky = 420) => [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / kx)), Math.max(-0.3, Math.min(0.55, (q[1] - h[1]) / ky))];
const KAMERA = [0, 0.02];
const BAS = { [HK]: H.eklem(HK, on(HK, X.hik), 'head'), hk2: H.eklem(HK, on(HK, X.hik2), 'head'), [NC]: H.eklem(NC, on(NC, X.nec), 'head'), [DF]: H.eklem(DF, on(DF, X.def), 'head') };
const KABLO_ORTA = [900, 1180];

function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id;
  if (id === 'kesit' || id === 'kesit2') return sahneKesit(K, t, S, B);
  if (id === 'depo') { depoB(K, t); return; }
  bodrumA(K, t);
  const u10 = t - tm.cd0;

  // ——— kablo uçlarının yeri (Hikmet Bey h2'de bir ucu kaldırır) ———
  const uc = KAB.map(q => [...q.uc]);
  let hikTut = null;
  if (id === 'h2') {
    const yuk = [KAB[0].uc[0] - 8, 1150], kars = [KAB[1].uc[0] - 6, 1168];
    const p = H.iz([[0, KAB[0].uc], [tm.h2 + 0.25, KAB[0].uc], [tm.tipatip - 0.1, yuk, 0.45], [tm.elektrik - 0.2, kars, 0.4], [tm.h2yok + 0.1, KAB[0].uc, 0.35]], t);
    const tutar = t >= tm.h2 + 0.2 && t < tm.h2yok + 0.4;
    if (tutar) { uc[0] = p; hikTut = p; }
    const sal = 6 * H.sars(t, tm.h2yok + 0.45, 0.7, 2.2);
    uc[0] = [uc[0][0] + sal, uc[0][1]];
  }
  // c1: klips 7. uçta (Necmi takar), prob uçtan uca dokunur
  let klips = null, prob = null, probAci = 0.4;
  const PROB_YER = [ALET.x - 40, ALET.y - ALET.h - 8];
  if (id === 'c1') {
    const k7 = kabloUcu(KAB[7].uc), u4 = kabloUcu(KAB[4].uc), u8 = kabloUcu(KAB[6].uc);
    klips = t >= tm.c1 - 0.6 ? [k7[0], k7[1] - 4] : null;
    const el = H.iz([[0, [k7[0], k7[1] - 6]], [tm.alet, [k7[0] + 10, k7[1] + 30], 0.3], [tm.alet + 0.45, [PROB_YER[0] + 10, PROB_YER[1] - 20], 0.45],
      [tm.iki - 0.4, [u4[0] + 14, u4[1] - 40], 0.4], [tm.baglanti - 0.35, [u8[0] + 14, u8[1] - 40], 0.4], [tm.baska + 0.2, [PROB_YER[0] + 10, PROB_YER[1] - 20], 0.5]], t);
    prob = t >= tm.alet + 0.7 && t < tm.baska + 0.7 ? [el[0] - 12, el[1] + 18] : null;
    S._c1el = el;
  }

  // ——— kablolar (duvardan sarkar; karakterlerin arkasında) ———
  for (let i = 0; i < 9; i++) kabloCiz(K, KAB[i].ust, uc[i], { sark: 150 });
  if (klips) klipsCiz(K, klips);

  // ——— karakterler (arka → ön) ———
  // Hikmet Bey (solda)
  if (id === 'acilis' || id === 'h2' || id === 'q1' || id === 'sayac') {
    const hx = id === 'q1' || id === 'sayac' ? X.hik2 : X.hik, hp = on(HK, hx, { expr: IF.sinsi });
    const hO = { heads };
    if (id === 'acilis') {
      hp.head.look = t < 0.6 ? [0.5, 0.25] : [0.65, -0.05];
      const g = pIn(t, 0.06, 5, 0.32);                      // eliyle kablolara uzanır (gösterir)
      hO.R = [kar(H.elYeri(HK, hp, 'R', 'asagi'), [KAB[0].uc[0] - 40, 1180], g), g, 'A'];
    }
    if (id === 'h2') {
      hp.expr = IF.emin;
      hp.head.look = t < tm.elektrik ? bakF(BAS[HK], [740, 1180]) : t < tm.h2yok + 0.2 ? [0.5, 0.15] : [0.3, 0.02];
      if (hikTut) hO.R = [[hikTut[0] + 2, hikTut[1] + 14], W(t, tm.h2 + 0.0, 0.25), 'A'];
    }
    // çay: q1'de Necmi'nin "Dokuzunu da eşleştiririm"ine bardağın üstünden kaş kaldırarak bakar (tek vuruş, sözsüz), sonra Defne'ye sorar
    let yudum = 0;
    if (id === 'q1') {
      yudum = pIn(t, tm.c3s + 0.1, tm.q1 - 0.12, 0.3, 0.28);
      hp.expr = IF.kas; hp.head.look = t < tm.q1sence - 0.15 ? bakF(BAS.hk2, BAS[NC]) : bakF(BAS.hk2, BAS[DF]);
      if (t > tm.q1nasil) hp.expr = IF.emin;
    }
    if (id === 'sayac') {
      yudum = pIn(t, tm.cd0 + 2.2, tm.cd0 + 3.3, 0.35, 0.35);
      hp.expr = IF.sinsi; Object.assign(hp, POZ.belde);
      hp.head.look = [0.3 * Math.sin(TAU * u10 / 4.1 + 0.4), 0.05];
      if (u10 > 5.5) H.onayla(hp, t, tm.cd0 + 5.6, 1, 0.5);
    }
    const cay = id === 'q1' || id === 'sayac';
    if (cay) {
      const agiz = [BAS.hk2[0] + 22, BAS.hk2[1] + 86], gogus = [X.hik2 + 74, 1150];
      hO.R = [kar(gogus, agiz, yudum), 1, 'A'];
    }
    const h = oyna(K, t, S.tl, HK, hp, hO);
    if (cay) { bardak(K, h.handR[0] + 6, h.handR[1] + 58, 1.6); if (yudum < 0.3) H.buhar(K, h.handR[0] + 6, h.handR[1] - 52, t, { k: 0.7, n: 2, ara: 18, boy: 70 }); h.tut('R'); }
    S._h = h;
  }

  // Necmi (sağda)
  const np = on(NC, X.nec, { expr: IF.tebessum });
  const nO = { heads };
  let nObj = [];
  if (id === 'acilis') {
    np.expr = IF.merak; np.head.look = t < 0.9 ? [-0.55, 0.3] : [-0.7, 0.02];
    H.onayla(np, t, tm.h1s - 1.6, 1, 0.4);
  }
  if (id === 'h2') { np.expr = IF.merak; np.head.look = [-0.6, 0.2]; }
  if (id === 'c1') {
    const el = S._c1el;
    nO.L = [el, 1, 'B'];
    np.head.look = t < tm.onu ? bakF(BAS[NC], [el[0], el[1] + 30]) : t < tm.baska ? bakF(BAS[NC], LAMBA) : KAMERA;
    np.expr = t >= tm.baska ? IF.emin : IF.tebessum;
    // c2: pense (sağ el), etiket demeti (sol el), "yalnız bulunduğum binada": sol el yere işaret
    if (t >= tm.c2 - 0.3) {
      const gp = pIn(t, tm.c2 - 0.2, tm.etiket - 0.1, 0.35, 0.3), ge = pIn(t, tm.etiket - 0.15, tm.ama + 0.1, 0.35, 0.3), gy = W(t, tm.yalniz - 0.2, 0.35);
      nO.L = [kar(H.elYeri(NC, np, 'L', 'asagi'), [X.nec - 120, 1110], ge), Math.max(ge, 0.001), 'B'];
      nO.R = [[X.nec + 128, 1175], gp, 'B'];
      if (gy > 0.01) nO.L = [[X.nec - 140, 1190], gy, 'A'];
      np.head.look = t < tm.etiket ? bakF(BAS[NC], [X.nec + 128, 1150]) : t < tm.ama ? bakF(BAS[NC], [X.nec - 120, 1100]) : t < tm.yalniz ? KAMERA : [-0.15, 0.45];
      np.expr = IF.emin;
      nObj = [gp, ge, gy];
    }
  }
  if (id === 'c3') {
    np.expr = IF.emin;
    const al = W(t, tm.c3 + 0.05, 0.45);
    nO.L = [kar([CANTA0[0], CANTA0[1] - 116], [X.nec - 118, 1235], al), 1, 'B'];
    np.head.look = t < tm.c3 + 0.4 ? [-0.4, 0.4] : t < tm.q1 - 0.1 ? KAMERA : bakF(BAS[NC], BAS[DF]);
    H.onayla(np, t, tm.dokuzunu, 1, 0.42);
  }
  if (id === 'q1') {
    np.expr = IF.tebessum;
    nO.L = [[X.nec - 118, 1235], 1, 'B'];
    np.head.look = t < tm.q1nasil ? bakF(BAS[NC], BAS.hk2) : bakF(BAS[NC], BAS[DF]);
  }
  if (id === 'sayac' || id === 'buldum') {
    Object.assign(np, POZ.dusun); np.expr = u10 < 5 ? IF.dusun : IF.dusun2;
    np.head.look = id === 'buldum' ? [0.6, 0] : [-0.3 + 0.3 * Math.sin(TAU * u10 / 4.4 + 0.5), 0.12 + 0.12 * Math.sin(TAU * u10 / 3.1)];
    nO.L = [[X.nec - 118, 1235], 1, 'B'];
  }
  const nGor = id !== 'h2';
  let n = null;
  if (nGor) n = oyna(K, t, S.tlD, NC, np, nO);

  const tel = aletCiz(K, prob ? [prob[0], prob[1] - 26] : null, klips ? [klips[0], klips[1] - 6] : null);
  if (prob) probCiz(K, prob, probAci); else probCiz(K, [PROB_YER[0], PROB_YER[1] + 18], 1.35);
  if (id === 'c1' && n) {
    if (prob) n.tut('L');
    const [gp, ge, gy] = nObj;
    if (gp > 0.5) { penseCiz(K, [n.handR[0], n.handR[1] - 8], 0.5 + 0.5 * Math.sin(TAU * (t - tm.c2) / 0.7)); n.tut('R'); }
    if (ge > 0.5) { etiketCiz(K, [n.handL[0], n.handL[1] - 4], 0.12 * Math.sin(TAU * (t - tm.etiket) / 1.4)); n.tut('L'); }
    if (gy > 0.6) n.isaret('L', [X.nec - 230, 1500]);
  }
  if (S._h && hikTut && id === 'h2') S._h.tut('R');
  // çanta
  let cp = CANTA0;
  if (id === 'c3' && n) { const al = W(t, tm.c3 + 0.05, 0.45); cp = kar(CANTA0, [X.nec - 118, 1235 + 116], al); }
  if ((id === 'q1' || id === 'sayac' || id === 'buldum') && n) cp = [n.handL[0], n.handL[1] + 116];
  if (id === 'c1' || id === 'acilis' || id === 'h2' || id === 'c3' || id === 'q1' || id === 'sayac' || id === 'buldum') {
    cantaCiz(K, cp);
    if ((id === 'c3' || id === 'q1' || id === 'sayac' || id === 'buldum') && n) n.tut('L');
  }
  S._h = null;

  // Defne (c3'te merdivenden iner, sağda durur)
  if (id === 'c3' || id === 'q1' || id === 'sayac' || id === 'buldum') {
    const yw = { t0: tm.c3s - 0.2, x0: X.defGir, x1: X.def, hiz: 380, geri: false, s: SC[DF], poz: { expr: IF.merak } };
    const t1 = yw.t0 + (X.defGir - X.def) / 380;
    if (id === 'c3' && t < yw.t0) { /* Defne henüz gelmedi: Necmi konuşurken kadrajda başka kimse yok */ }
    else if ((id === 'c3' || id === 'q1') && t < t1) {
      const p = H.yuru(DF, t, { ...yw });
      p.facing = -1;
      oyna(K, t, null, DF, p, {});
    } else {
      const dp = on(DF, X.def, { expr: IF.merak, head: { look: KAMERA } }), dO = { heads };
      if (id === 'c3') dp.head.look = bakF(BAS[DF], BAS[NC]);
      if (id === 'q1') {   // Hikmet Bey adını söyleyince ona döner; soruda başı hafif yana eğilir (nötr merak)
        dp.head.look = t < tm.q1 + 0.15 ? bakF(BAS[DF], BAS[NC]) : bakF(BAS[DF], BAS.hk2);
        dp.head.tilt = 4 * W(t, tm.q1nasil, 0.3);
      }
      if (id === 'sayac') {
        Object.assign(dp, POZ.dusun);
        dp.expr = u10 < 5 ? IF.dusun : IF.dusun2;
        dp.head.look = [-0.3 + 0.3 * Math.sin(TAU * u10 / 5.1 + 2.2), 0.08 + 0.1 * Math.sin(TAU * u10 / 2.9)];
        dp.head.tilt = 3 * Math.sin(TAU * u10 / 4.2);
      }
      if (id === 'buldum') { dp.expr = IF.gulus; dp.y -= H.buldumHop(t, tm.buldum, 46); }
      const d = oyna(K, t, S.tl, DF, dp, dO);
      if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem(DF, dp, 'head'), { son: tm.proof, k: dp.s / 245 });
    }
  }
  if (heads[NC]) heads.necmi = heads[NC];
}

// ——— kesit sahnesi: küçük Hikmet ve Necmi A bodrumunda ———
function sahneKesit(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id;
  kesit(K, t);
  const s = 0.36, y = KS.dip - 30;
  const hp = H.kisi(HK, { x: 190, y, s: SC[HK] * s, ...POZ.dur, expr: IF.emin, head: { look: [0.6, 0.05] } });
  const np = H.kisi(NC, { x: 272, y, s: SC[NC] * s, ...POZ.dur, expr: IF.merak, head: { look: [0.6, 0.1] } });
  if (id === 'kesit2') {
    np.head.look = t < tm.karsiya ? [-0.6, 0.05] : t < tm.geri + 0.9 ? [0.6, -0.3] : [-0.5, 0.05];
    np.expr = t > tm.geri ? IF.emin : IF.merak;
    hp.head.look = [0.6, 0];
  }
  oyna(K, t, S.tl, HK, hp, { heads });
  oyna(K, t, S.tlD, NC, np, {});
  if (id === 'kesit2') {
    yolCiz(K, YOL_GIT, ease.state(seg(t, tm.karsiya - 0.05, 0.8)), PAL.mustard);
    yolCiz(K, YOL_DON, ease.state(seg(t, tm.geri - 0.2, 0.75)), PAL.coral);
  }
}
