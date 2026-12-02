// Bölüm 102 · İKİ SAAT (v4 "hikâye" dili, hikâye bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_102_v5.md).
// Logline: Satış temsilcisi Tolga ofis grubuna "Grip oldum, bugün evdeyim." yazar, kanıt diye yatağından fotoğraf gönderir:
// komodinde ilaç kutusu, babasından kalma kurmalı kol saati (15.10) ve ekranı açık iş telefonu (14.10). Dün ofiste ikisi
// aynı saati gösteriyordu. Defne gruba yazar: "Tolga, telefonun bir saat geri." Tolga: "Bozuldu herhalde, sabahtan beri böyle."
// Defne odaya: "Hayır, bozuk değil." Necmi sorar: telefon neden bir saat geri, kol saati neden değil?
// Akılda kalacak tek şey: telefon saati kendisi ayarlar, kurmalı saat ayarlamaz. (Cevap arşivde kalır, kesilir.)
// Tolga hiç görünmez, sesi yok: yalnız sohbetteki mesajları ve fotoğrafı. Sohbet arayüzü genel yeşil-beyaz düzendir (logo yok).
// Fotoğrafta yurt dışını çağrıştıran hiçbir şey yok: sıradan yatak odası duvarı, komodin; telefon ekranında yalnız saat ve tarih.
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Ölçüler (dünya) ═══════════════════════════
const OFIS = 'b102_ofis';
const X = { necmi: 330, defne: 575, hikmet: 830 };
const Y = { necmi: 1500, defne: 1500, hikmet: 1470 };
const MASA = { arka: 1135, on: 1185, x0: 690, x1: 1260 };
const SAAT = [452, 742, 50];                               // duvar saati (Necmi'nin yakın planında görünür)
const CAY = [1150, 1158];
const PEN = { x: 20, y: 650, w: 270, h: 420 };
// Kameralar [zoom, cx, cy]. Kart 300–497 px: saç tepeleri ≥ 530 px.
const KAM = {
  grup: [1.25, 585, 1005],
  hikmet: [1.45, 878, 1035],
  necmi: [1.45, 405, 1010],
  defne: [1.45, 585, 1040],
  ikili: [1.38, 470, 1010],
  buldum: [1.5, 585, 1015],
  ins: [1.0, 4000, 960],
};
const KAY = {
  hikmet: { defne: -320, necmi: -320 },
  necmi: { defne: 470, hikmet: 330 },
  defne: { necmi: -330, hikmet: 330 },
  ikili: { hikmet: 380 },
  buldum: { necmi: -330, hikmet: 330 },
};
const IOX = 3460;   // insert dünyası: ekran x + IOX (kamera [1, 4000, 960])

// Ağzı kapalı ifadeler (konuşmayanın ağzı oynamaz)
const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  ciddi: { brow: 0.02, browTilt: 0.12, eye: 1.0, pupil: 1, curve: 0.04, open: 0, w: 0.9 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  sasir: { brow: 0.11, browTilt: -0.07, eye: 1.24, pupil: 0.8, curve: 0.0, open: 0, w: 0.7 },
  emin: { brow: -0.02, browTilt: 0.18, eye: 0.95, pupil: 1, curve: 0.24, open: 0, w: 0.9 },
  sakin: { brow: 0.03, browTilt: -0.04, eye: 1.0, pupil: 1, curve: 0.16, open: 0, w: 0.9 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  supheli: { brow: -0.04, browTilt: 0.3, eye: 0.7, pupil: 1, curve: -0.02, open: 0, w: 0.85 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
};

// ═══════════════════════════ Kahraman nesne: Tolga'nın fotoğrafı ═══════════════════════════
// Fotoğraf yerel birim 728 × 655 (sol üst 0,0). Sıradan yatak odası: düz desenli duvar, yatak köşesi, komodin.
const FW = 728, FH = 655, FHT = 1100;   // FH: sohbetteki önizleme (kırpık), FHT: tam ekran
const SAAT_F = { c: [548, 436], rx: 126, ry: 114 };       // kol saati kadranı (fotoğrafta)
function kolSaati(K, [cx, cy], rx, ry) {
  const { ctx } = K;
  // kayış: arkaya (yukarı sağa) ve öne (aşağı) uzanan deri
  K.poly([[cx - 58, cy - ry + 14], [cx + 62, cy - ry + 14], [cx + 76, cy - ry - 80], [cx - 30, cy - ry - 86]], '#7A4A2A', LW * 0.8);
  K.line(cx - 4, cy - ry - 44, cx + 56, cy - ry - 42, 4, '#5E361D');
  K.poly([[cx - 62, cy + ry - 14], [cx + 62, cy + ry - 14], [cx + 44, cy + ry + 110], [cx - 80, cy + ry + 104]], '#7A4A2A', LW * 0.8);
  K.rect(cx - 30, cy + ry + 50, 46, 16, '#C9A24A', 3, 4);   // toka
  // kurma kolu (sağda)
  K.rect(cx + rx - 2, cy - 16, 26, 32, '#C9A24A', LW * 0.6, 5);
  for (let i = 0; i < 3; i++) K.line(cx + rx + 6 + i * 6, cy - 12, cx + rx + 6 + i * 6, cy + 12, 2, '#8E6E2A');
  // kasa ve kadran
  K.ell(cx, cy, rx, ry, '#C9A24A', LW);
  K.ell(cx, cy, rx - 14, ry - 13, '#FBF5E6', LW * 0.5);
  const sx = (rx - 14) / 100, sy = (ry - 13) / 100;
  ctx.save(); ctx.translate(cx, cy);
  for (let i = 0; i < 60; i++) {
    const a = i / 60 * TAU, big = i % 5 === 0, r0 = big ? 84 : 90;
    if (big && i % 15 === 0) continue;
    K.line(Math.sin(a) * r0 * sx, -Math.cos(a) * r0 * sy, Math.sin(a) * 96 * sx, -Math.cos(a) * 96 * sy, big ? 5 : 2, INK);
  }
  for (const [n, a] of [['12', 0], ['3', 0.25], ['6', 0.5], ['9', 0.75]]) K.text(n, Math.sin(a * TAU) * 72 * sx, -Math.cos(a * TAU) * 72 * sy + 17, 46, INK, 800);
  // ibreler: 15.10 (akrep 3'ü biraz geçmiş, yelkovan 2'de); saniye 40'ta
  const el = (u, L, w, col) => { const a = u * TAU; K.line(0, 0, Math.sin(a) * L * sx, -Math.cos(a) * L * sy, w, col); };
  el((3 + 10 / 60) / 12, 50, 11, INK);
  el(10 / 60, 76, 7, INK);
  el(40 / 60, 82, 3, '#C2452D');
  K.circ(0, 0, 8, INK, 0);
  ctx.restore();
}
function fotoCiz(K, yuk = FH) {
  const { ctx } = K;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, FW, yuk); ctx.clip();
  // duvar
  K.rect(0, 0, FW, 340, '#E4D5B8', 0, 0);
  for (let x = 26; x < FW; x += 52) K.line(x, 0, x, 340, 10, '#DCCBAA');
  K.rect(-10, 322, FW + 20, 22, '#CDB894', 0, 0);           // süpürgelik
  // yatak köşesi (solda): yorgan ve yastık
  K.rect(-20, 800, FW + 40, 400, '#B98A5A', 0, 0); for (let x = -260; x < FW; x += 90) K.line(x, 800, x + 160, 1200, 3, '#A97B4D');   // zemin
  // yatak (solda): yastık, yorganın üstü ve yana sarkan kenarı
  K.rect(-40, 330, 160, 600, '#7FA7BD', LW * 0.8, 10);
  for (let y = 380; y < 920; y += 70) K.line(-40, y, 118, y + 6, 6, '#93B8CC');
  K.poly([[-40, 290], [112, 286], [124, 336], [-40, 340]], '#9CC1D3', LW * 0.8);
  K.rect(-50, 196, 150, 104, '#F7F3EA', LW * 0.8, 34); K.line(-20, 250, 70, 246, 4, '#DDD6C8');
  // komodin: üst yüzey (perspektif) ve ön yüz
  K.poly([[150, 352], [FW + 10, 352], [FW + 10, 486], [118, 486]], '#C48E58', LW * 0.8);
  K.line(170, 372, FW, 372, 3, '#D6A672');
  K.rect(118, 486, FW, 324, '#A4703F', LW * 0.8, 0);
  K.rect(158, 520, 520, 110, '#B27C47', LW * 0.6, 6); K.line(380, 575, 450, 575, 9, INK);
  K.rect(158, 652, 520, 120, '#B27C47', LW * 0.6, 6); K.line(380, 712, 450, 712, 9, INK);
  // ilaç kutusu (ayakta) ve önünde blister
  K.rect(130, 226, 104, 172, '#F6F3EC', LW * 0.8, 4);
  K.rect(130, 272, 104, 40, '#D9603F', 0, 0); K.rect(130, 226, 104, 172, null, LW * 0.8, 4);
  K.line(148, 336, 214, 336, 5, '#B9B3A6'); K.line(148, 356, 196, 356, 5, '#B9B3A6');
  K.rect(140, 418, 140, 52, '#CBD2D4', LW * 0.6, 6);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) K.circ(160 + i * 33, 432 + j * 24, 8, '#E9EEEF', 2);
  // iş telefonu: duvara yaslı, ekranı açık (yalnız saat ve tarih)
  ctx.save(); ctx.translate(345, 246); ctx.rotate(-0.035);
  K.rect(-90, -168, 180, 330, '#23292B', LW, 22);
  K.rect(-77, -152, 154, 298, '#3E6A80', 0, 12);
  K.text('14.10', 0, -40, 58, '#FFFFFF', 800);
  K.text('03.12', 0, 22, 44, '#DDEBF0', 600);
  K.rect(-28, 124, 56, 7, '#9FC0CF', 0, 4);
  ctx.restore();
  // su bardağı (sağ arka)
  K.rect(648, 250, 62, 140, 'rgba(214,236,238,0.85)', LW * 0.6, 8);
  K.rect(652, 300, 54, 86, '#BFDDE2', 0, 6); K.rect(648, 250, 62, 140, null, LW * 0.6, 8);
  // kol saati (önde, sağda)
  kolSaati(K, SAAT_F.c, SAAT_F.rx, SAAT_F.ry);
  ctx.restore();
}

// ═══════════════════════════ Telefon ve sohbet (insert; ekran koordinatı) ═══════════════════════════
const TL = { x: 150, y: 520, w: 780, ekX: 176, ekY: 548, ekW: 728 };
const YESIL = '#2F7D66', ZEMIN = '#ECE4D6', GIDEN = '#D4F1C4';
const FOTO_TAM = { x: 176, y: 572, w: FW, h: FH };
// Sohbet balonu: sol üst (x, y); satırlar; ad (gelen); döner: yükseklik
function balon(K, x, y, w, satir, { ad = null, dolgu = '#FFFFFF', sag = false } = {}) {
  const h = (ad ? 56 : 0) + satir.length * 58 + 34;
  K.rect(x + 5, y + 6, w, h, 'rgba(30,40,38,0.12)', 0, 22);
  K.rect(x, y, w, h, dolgu, LW * 0.5, 22);
  // küçük çıkıntı
  const { ctx } = K; ctx.beginPath();
  if (sag) { ctx.moveTo(x + w - 2, y + 4); ctx.lineTo(x + w + 22, y + 2); ctx.lineTo(x + w - 2, y + 30); }
  else { ctx.moveTo(x + 2, y + 4); ctx.lineTo(x - 22, y + 2); ctx.lineTo(x + 2, y + 30); }
  ctx.closePath(); ctx.fillStyle = dolgu; ctx.fill();
  if (ad) K.text(ad, x + 26, y + 50, 44, '#C25A2E', 800, 'left');
  satir.forEach((s, i) => K.text(s, x + 26, y + (ad ? 56 : 0) + 62 + i * 58, 46, INK, 600, 'left'));
  return h;
}
function fotoBalon(K, x, y, k, a = 1) {
  const { ctx } = K, w = FW * k + 24, h = FH * k + 24;
  ctx.save(); ctx.globalAlpha = a;
  K.rect(x + 5, y + 6, w, h, 'rgba(30,40,38,0.12)', 0, 22);
  K.rect(x, y, w, h, '#FFFFFF', LW * 0.5, 22);
  ctx.save(); ctx.translate(x + 12, y + 12); ctx.scale(k, k);
  ctx.beginPath(); ctx.roundRect(0, 0, FW, FH, 14 / k); ctx.clip(); fotoCiz(K); ctx.restore();
  ctx.restore();
  return h;
}
function telGovde(K, ust) {
  const { ctx } = K;
  K.rect(TL.x + 10, TL.y + 14, TL.w, 1400, INK, 0, 64);
  K.rect(TL.x, TL.y, TL.w, 1400, '#262E30', LW, 64);
  ctx.save(); ctx.beginPath(); ctx.roundRect(TL.ekX, TL.ekY, TL.ekW, 1400, 40); ctx.clip();
  ust();
  ctx.restore();
}
function durumCubugu(K, koyu = false) {
  K.rect(TL.ekX, TL.ekY, TL.ekW, 56, koyu ? '#101414' : '#256A56', 0, 0);
  K.text('15.12', TL.ekX + 46, TL.ekY + 46, 44, '#FFFFFF', 700, 'left');
  // pil (yazısız)
  K.rect(TL.ekX + TL.ekW - 96, TL.ekY + 16, 54, 26, null, 3, 5); K.rect(TL.ekX + TL.ekW - 92, TL.ekY + 20, 36, 18, '#FFFFFF', 0, 3);
}
function baslik(K) {
  const y = TL.ekY + 56;
  K.rect(TL.ekX, y, TL.ekW, 104, YESIL, 0, 0);
  K.line(TL.ekX + 34, y + 52, TL.ekX + 58, y + 30, 6, '#FFFFFF'); K.line(TL.ekX + 34, y + 52, TL.ekX + 58, y + 74, 6, '#FFFFFF');
  K.circ(TL.ekX + 116, y + 52, 34, '#E7C46A', 4);
  K.circ(TL.ekX + 104, y + 46, 11, '#FFFFFF', 0); K.circ(TL.ekX + 128, y + 46, 11, '#FFFFFF', 0);
  K.text('Satış Ekibi', TL.ekX + 170, y + 68, 48, '#FFFFFF', 800, 'left');
}
// mod 'sohbet1': Tolga'nın mesajı + gelen fotoğraf; 'foto': tam ekran fotoğraf; 'sohbet2': Defne yazar, Tolga cevap verir
const MSJ1 = ['Grip oldum,', 'bugün evdeyim.'];
const GIDEN_S = ['Tolga, telefonun', 'bir saat geri.'];
const CEVAP_S = ['Bozuldu herhalde,', 'sabahtan beri böyle.'];
const FK = 0.38;                                             // fotoğraf balonunun ölçeği
function sohbet1(K, t, tm) {
  K.rect(TL.ekX, TL.ekY, TL.ekW, 1400, ZEMIN, 0, 0);
  // sohbet alttan dolar: fotoğraf gelince Tolga'nın mesajı yukarı kayar
  const u = ease.enter(seg(t, tm.fotoGel, 0.3));
  const ty = lerp(SB.y0, SB.y1, u);
  balon(K, TL.ekX + 40, ty - 16 - 148, 330, ['Günaydın!'], { ad: 'Necmi' });   // sabahki eski mesaj
  balon(K, TL.ekX + 40, ty, 470, MSJ1, { ad: 'Tolga' });
  if (u > 0) fotoBalon(K, TL.ekX + 40, SB.fy + 40 * (1 - u), FK, u);
  durumCubugu(K); baslik(K);
}
const SB = { y0: 1205 - 206, y1: 1205 - 206 - 16 - (FH * FK + 24), fy: 1205 - (FH * FK + 24) };
const fotoBalonRect = tm => ({ x: TL.ekX + 52, y: SB.fy + 12, w: FW * FK, h: FH * FK });
function fotoTam(K, t, tm, u = 1) {
  // u: küçük balondan tam ekrana (0 → 1)
  const { ctx } = K, r = fotoBalonRect(tm);
  K.rect(TL.ekX, TL.ekY, TL.ekW, 1400, '#101414', 0, 0);
  const x = lerp(r.x, FOTO_TAM.x, u), y = lerp(r.y, FOTO_TAM.y, u), k = lerp(FK, 1, u);
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); fotoCiz(K, lerp(FH, FHT, u)); ctx.restore();
  durumCubugu(K, true);
}
function sohbet2(K, t, tm) {
  const { ctx } = K;
  K.rect(TL.ekX, TL.ekY, TL.ekW, 1400, ZEMIN, 0, 0);
  const alt = TL.ekY + 572;                                    // sohbetin alt kenarı (ekran y 1120)
  const gon = ease.enter(seg(t, tm.gonder, 0.26)), cvp = ease.enter(seg(t, tm.cevap, 0.3));
  const hG = 58 * 2 + 34, hC = 56 + 58 * 2 + 34;
  const kay = gon * (hG + 18) + cvp * (hC + 18);
  ctx.save(); ctx.beginPath(); ctx.rect(TL.ekX, TL.ekY + 160, TL.ekW, alt - TL.ekY - 160); ctx.clip();
  // önceki mesajlar (yukarı kaymış)
  const fh = FH * FK + 24, fy = alt - 12 - fh - kay;
  balon(K, TL.ekX + 40, fy - 16 - 206, 470, MSJ1, { ad: 'Tolga' });
  fotoBalon(K, TL.ekX + 40, fy, FK);
  if (gon > 0) { ctx.save(); ctx.globalAlpha = gon; balon(K, TL.ekX + TL.ekW - 40 - 440, alt - 12 - hG - cvp * (hC + 18) + 30 * (1 - gon), 440, GIDEN_S, { dolgu: GIDEN, sag: true }); ctx.restore(); }
  if (cvp > 0) { ctx.save(); ctx.globalAlpha = cvp; balon(K, TL.ekX + 40, alt - 12 - hC + 30 * (1 - cvp), 520, CEVAP_S, { ad: 'Tolga' }); ctx.restore(); }
  ctx.restore();
  // yazma alanı ve klavye
  const fy0 = alt + 10;
  K.rect(TL.ekX + 20, fy0, TL.ekW - 130, 76, '#FFFFFF', LW * 0.5, 38);
  if (t < tm.gonder) {
    const kel = ['Tolga,', 'telefonun', 'bir', 'saat', 'geri.'], n = tm.yaz.filter(a => t >= a).length;
    if (n) {
      const s = kel.slice(0, n).join(' ');
      ctx.save(); ctx.beginPath(); ctx.rect(TL.ekX + 44, fy0, TL.ekW - 180, 76); ctx.clip();
      ctx.font = '600 46px Rubik'; const wS = ctx.measureText(s).width, wM = TL.ekW - 190;
      if (wS > wM) K.text(s, TL.ekX + 44 + wM, fy0 + 54, 46, INK, 600, 'right'); else K.text(s, TL.ekX + 44, fy0 + 54, 46, INK, 600, 'left');
      ctx.restore();
    }
  }
  K.circ(TL.ekX + TL.ekW - 62, fy0 + 38, 38, YESIL, LW * 0.5);
  K.poly([[TL.ekX + TL.ekW - 76, fy0 + 20], [TL.ekX + TL.ekW - 40, fy0 + 38], [TL.ekX + TL.ekW - 76, fy0 + 56]], '#FFFFFF', 0);
  const ky = fy0 + 96;
  K.rect(TL.ekX, ky, TL.ekW, 800, '#D3D8D6', 0, 0);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 10 - (r === 3 ? 6 : 0); c++) {
    const w = r === 3 ? 300 : 60, x = r === 3 ? TL.ekX + 214 : TL.ekX + 14 + c * 71 + (r === 1 ? 35 : 0);
    if (r === 3 && c > 0) break;
    K.rect(x, ky + 20 + r * 96, w, 78, '#FFFFFF', 2, 10);
  }
  durumCubugu(K); baslik(K);
}
// İşaret eden el (insert): kol 'den' noktasından gelir, parmağın ucu 'uc'a değer (renkler kişiden)
function isaretEl(K, kim, uc, den, a = 1, olcek = 1) {
  if (a <= 0.01) return;
  const c = H.CARDS[kim], DS = c.skin, DK = c.arm.color, DK2 = c.arm.shade;
  const { ctx } = K, s = olcek;
  const yon = H.unit(den, uc), tip = kar(den, uc, a);
  const avuc = [tip[0] - yon[0] * 92 * s, tip[1] - yon[1] * 92 * s], bilek = [avuc[0] - yon[0] * 46 * s, avuc[1] - yon[1] * 46 * s];
  const geri = [bilek[0] - yon[0] * 1600, bilek[1] - yon[1] * 1600];
  ctx.save(); ctx.lineCap = 'round';
  K.line(geri[0], geri[1], bilek[0], bilek[1], 112 * s, INK); K.line(geri[0], geri[1], bilek[0], bilek[1], 100 * s, DK);
  const m0 = [bilek[0] - yon[0] * 26 * s, bilek[1] - yon[1] * 26 * s];
  K.line(m0[0], m0[1], bilek[0], bilek[1], 116 * s, INK); K.line(m0[0], m0[1], bilek[0], bilek[1], 104 * s, DK2);
  const dik = [-yon[1], yon[0]];
  K.circ(avuc[0], avuc[1], 46 * s, DS, LW * 0.8);
  for (let i = 0; i < 3; i++) { const q = [avuc[0] + dik[0] * (18 - i * 16) * s + yon[0] * 26 * s, avuc[1] + dik[1] * (18 - i * 16) * s + yon[1] * 26 * s]; K.circ(q[0], q[1], 14 * s, DS, LW * 0.6); }
  const kok = [avuc[0] + yon[0] * 30 * s - dik[0] * 24 * s, avuc[1] + yon[1] * 30 * s - dik[1] * 24 * s];
  K.line(kok[0], kok[1], tip[0], tip[1], 34 * s, INK); K.line(kok[0], kok[1], tip[0], tip[1], 24 * s, DS);
  ctx.restore();
}
// Telefonu tutan sol el (alt solda; parmaklar gövdenin kenarını sarar)
function tutanEl(K) {
  const c = H.CARDS.defne, DS = c.skin;
  K.line(-200, 1900, TL.x + 30, 1330, 150, INK); K.line(-200, 1900, TL.x + 30, 1330, 136, c.arm.color);
  K.ell(TL.x + 18, 1290, 64, 92, DS, LW * 0.8, 0.15);
  for (let i = 0; i < 3; i++) K.ell(TL.x + 46, 1060 + i * 64, 30, 22, DS, LW * 0.6);
}

function telInsert(K, t, S, B) {
  const { tm } = S, { ctx } = K, id = B.sc.id;
  ctx.save(); ctx.translate(IOX, 0);
  K.rect(-200, -200, 1480, 2400, '#2E5A5C', 0, 0);   // arka: ofis duvarı, odak dışı düz renk
  for (let x = -160; x < 1300; x += 120) K.line(x, -200, x, 2300, 18, '#2A5355');
  // telefonun çok hafif titremesi: gelen fotoğraf
  const tit = id === 'tel1' ? 4 * H.sars(t, tm.fotoGel, 0.35, 14) : 0;
  ctx.save(); ctx.translate(tit, 0);
  telGovde(K, () => {
    if (id === 'tel1') {
      const uF = ease.state(seg(t, tm.ac, 0.36));
      if (uF <= 0) sohbet1(K, t, tm); else fotoTam(K, t, tm, uF);
    } else if (id === 'tel2') sohbet2(K, t, tm);
    else fotoTam(K, t, tm, 1);
  });
  ctx.restore();
  tutanEl(K);
  if (id === 'tel1') {
    // Defne'nin işaret parmağı fotoğrafa dokunur
    const r = fotoBalonRect(tm), hedef = [r.x + r.w * 0.55, r.y + r.h * 0.6];
    const a = ease.state(seg(t, tm.ac - 0.3, 0.28)) * (1 - ease.exit(seg(t, tm.ac + 0.12, 0.25)));
    const bas = 10 * H.nabiz(t, tm.ac - 0.04, 0.2);
    isaretEl(K, 'defne', [hedef[0], hedef[1] + bas], [hedef[0] + 120, 2400], a, 0.92);
    // "kurmalı": Hikmet'in parmağı kol saatinin kurma kolunu gösterir (kadrana değmez)
    const kk = [FOTO_TAM.x + SAAT_F.c[0] + SAAT_F.rx + 34, FOTO_TAM.y + SAAT_F.c[1] + 4];
    const h = ease.state(seg(t, tm.kurmali - 0.32, 0.3)) * (1 - ease.exit(seg(t, tm.h2s + 0.05, 0.25)));
    isaretEl(K, 'hikmet', [kk[0] + 6, kk[1] + 8 * H.nabiz(t, tm.kurmali + 0.05, 0.3)], [1250, 900], h, 0.86);
  }
  if (id === 'tel2') {
    // yazarken parmak klavyede, gönderirken yeşil düğmede
    const tus = [[TL.ekX + 520, 1290], [TL.ekX + 300, 1200 + 96], [TL.ekX + 610, 1290], [TL.ekX + 420, 1395], [TL.ekX + 200, 1290]];
    let hedef = tus[0];
    tm.yaz.forEach((a, i) => { if (t >= a - 0.12) hedef = tus[i % tus.length]; });
    const yazW = ease.state(seg(t, tm.yaz[0] - 0.4, 0.28)) * (1 - ease.exit(seg(t, tm.gonder + 0.25, 0.28)));
    const gond = [TL.ekX + TL.ekW - 62, TL.ekY + 572 + 10 + 38];
    const g = ease.state(seg(t, tm.gonder - 0.3, 0.24));
    let p = t < tm.gonder - 0.3 ? hedef : kar(tus[4], gond, g);
    let bas = 0; for (const a of tm.yaz) bas = Math.max(bas, 9 * H.nabiz(t, a, 0.18));
    bas = Math.max(bas, 10 * H.nabiz(t, tm.gonder - 0.03, 0.2));
    isaretEl(K, 'defne', [p[0], p[1] + bas], [p[0] + 140, 2400], yazW, 0.92);
  }
  ctx.restore();
}

// ═══════════════════════════ Mekân: açık ofis ═══════════════════════════
function masa(K) {
  const { ctx } = K, { arka, on, x0, x1 } = MASA;
  K.poly([[x0 + 14, arka], [x1 - 14, arka], [x1, on], [x0, on]], '#B9C4BC', LW * 0.8);
  K.line(x0 + 20, arka + 8, x1 - 20, arka + 8, 3, '#CFD8D1');
  K.rect(x0, on, x1 - x0, 1500 - on + 40, '#8FA093', LW * 0.8, 0);
  K.rect(x0 + 30, on + 40, 200, 230, '#9EAEA2', LW * 0.6, 6); K.line(x0 + 105, on + 95, x0 + 155, on + 95, 8);
  ctx.save(); ctx.globalAlpha = 0.25; K.rect(x0, on, x1 - x0, 14, '#3F4A44', 0, 0); ctx.restore();
}
function masaUstu(K, t) {
  // monitör (arkası izleyiciye dönük değil; yandan) ve çay
  K.rect(1000, 1128, 70, 12, '#3A403C', LW * 0.5, 4); K.rect(1026, 1060, 18, 70, '#3A403C', LW * 0.5, 2);
  K.rect(930, 900, 210, 170, '#2F3A3A', LW, 10); K.rect(946, 916, 178, 138, '#6F9C9A', 0, 4);
  K.rect(962, 936, 110, 14, '#DDEBF0', 0, 6); K.rect(962, 962, 140, 14, '#B5D0D4', 0, 6); K.rect(962, 988, 90, 14, '#B5D0D4', 0, 6);
  // çay bardağı ve buhar
  const [x, y] = CAY, { ctx } = K;
  K.ell(x, y, 30, 6, '#E9E2D0', LW * 0.5);
  ctx.beginPath(); ctx.moveTo(x - 15, y - 58); ctx.quadraticCurveTo(x - 5, y - 35, x - 13, y - 5); ctx.lineTo(x + 13, y - 5); ctx.quadraticCurveTo(x + 5, y - 35, x + 15, y - 58); ctx.closePath();
  K.fs('rgba(240,246,244,0.9)', LW * 0.5);
  ctx.beginPath(); ctx.moveTo(x - 12, y - 46); ctx.quadraticCurveTo(x - 5, y - 33, x - 12, y - 7); ctx.lineTo(x + 12, y - 7); ctx.quadraticCurveTo(x + 5, y - 33, x + 12, y - 46); ctx.closePath();
  ctx.fillStyle = '#B5482A'; ctx.fill();
  H.buhar(K, x, y - 62, t, { k: 0.7, n: 2, periyot: 2.1, renk: '#FFFFFF' });
  // kalemlik
  K.rect(760, 1080, 54, 64, '#D9603F', LW * 0.6, 6); K.line(772, 1080, 764, 1040, 6, '#3D63B8'); K.line(792, 1080, 800, 1036, 6, '#E7C46A');
}
M.mekanEkle(OFIS, {
  gen: [-600, 2200], dongu: ['pencerede martı', 'duvar saati', 'çaydan buhar'],
  kadraj: { grup: KAM.grup },
  arka(K, t, { isik }) {
    M.oda(K, { x0: -700, x1: 2300, isik, duvar: 'cizgili', zemin: 'ahsap' });
    M.pencere(K, PEN.x, PEN.y, PEN.w, PEN.h, { isik, t, manzara: 'istanbul', marti: true });
    M.duvarSaati(K, SAAT[0], SAAT[1], SAAT[2], 15.2 + t / 3600, t);
    // pano (sağda, yazısız notlar)
    K.rect(1120, 700, 300, 220, '#C9A877', LW, 8);
    for (const [x, y, c, r] of [[1150, 726, '#FBF7EC', -0.05], [1250, 740, '#E7C46A', 0.06], [1330, 724, '#9FC9C2', -0.03], [1170, 820, '#F2B8A2', 0.04], [1290, 826, '#FBF7EC', -0.06]]) {
      const { ctx } = K; ctx.save(); ctx.translate(x + 40, y + 36); ctx.rotate(r); K.rect(-40, -36, 80, 72, c, LW * 0.5, 4); K.circ(0, -28, 6, '#C2452D', 2); ctx.restore();
    }
    // saksı (Necmi'nin solunda, pencerenin önünde)
    K.rect(90, 1330, 110, 130, '#C2683F', LW, 10);
    for (const [a, L] of [[-0.5, 150], [-0.15, 190], [0.2, 170], [0.55, 130]]) H.yaprak(K, 145, 1335, L, -Math.PI / 2 + a, PAL.green, 1);
  },
});

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05, cevap: T('d3>') + 0.15,
    d1: T('d1'), tolga: T('d1:2'), yazmis: T('d1:4'), grip: T('d1:5'), d1s: T('d1>'),
    n2: T('n2'), kanit: T('n2:0'), foto: T('n2:3'), gonderm: T('n2:5'), n2s: T('n2>'),
    h2: T('h2'), kurmali: T('h2:2'), h2s: T('h2>'),
    h3: T('h3'), dun: T('h3:0'), ikisi: T('h3:2'), ayni: T('h3:4'), bizzat: T('h3:7'), h3s: T('h3>'),
    n3: T('n3'), bakin: T('n3:0'), kol: T('n3:1'), dogru: T('n3:3'), bence: T('n3:5'), n3s: T('n3>'),
    d2: T('d2'), d2s: T('d2>'),
    h4: T('h4'), h4s: T('h4>'),
    d5: T('d5'), bozuk: T('d5:1'), d5s: T('d5>'),
    n4: T('n4'), neden: T('n4:3'), kolS: T('n4:7'), n4s: T('n4>'),
  };
  tm.yaz = [1, 2, 3, 4, 5].map(i => T('d2:' + i));
  tm.gonder = tm.d2s + 0.05;
  tm.cevap = T('h4') - 0.42;
  tm.fotoGel = tm.foto - 0.06;
  tm.ac = tm.n2s - 0.35;                                 // Defne fotoğrafa dokunur, açılır
  tm.telKes = tm.yazmis - 0.1;
  tm.hikKes = tm.h3 - 0.12;
  tm.necKes = tm.n3 - 0.12;
  tm.tel2Kes = tm.d2 - 0.12;
  tm.defKes = tm.d5 - 0.12;
  tm.ikiKes = tm.n4 - 0.12;
  tm.sayac = cd0 + 0.5;
  tm.sayIns = cd - 4.8;
  const film = H.sahneler([
    { id: 'grup', t0: 0, cam: [[0, ...KAM.grup], [tm.telKes - 0.1, 1.27, 586, 1004]] },
    { id: 'tel1', t0: tm.telKes, ins: true, cam: [[0, ...KAM.ins]] },
    { id: 'hikmet', t0: tm.hikKes, cam: [[0, ...KAM.hikmet], [tm.necKes - 0.1, 1.47, 848, 1034]] },
    { id: 'necmi', t0: tm.necKes, cam: [[0, ...KAM.necmi], [tm.tel2Kes - 0.1, 1.47, 407, 1009]] },
    { id: 'tel2', t0: tm.tel2Kes, ins: true, cam: [[0, ...KAM.ins]] },
    { id: 'defne', t0: tm.defKes, cam: [[0, ...KAM.defne]] },
    { id: 'ikili', t0: tm.ikiKes, cam: [[0, ...KAM.ikili], [tm.sayac - 0.1, 1.4, 472, 1009]] },
    { id: 'sayac', t0: tm.sayac, cam: [[0, ...KAM.grup]] },
    { id: 'foto', t0: tm.sayIns, ins: true, cam: [[0, ...KAM.ins]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...KAM.buldum]] },
    { id: 'cevap', t0: tm.cevap0 = T('d3>') + 0.15, cam: [[0, ...KAM.grup], [tm.end - 0.2, 1.27, 586, 1004]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef|sert kesme sayısı|zoom/.test(w)) console.error('sahne uyarısı: ' + w);
  // balonlar kesmeden 0,3 sn önce söner (sonraki plana taşmasın)
  const kis = { n4: tm.cd0 + 0.25 };
  const tlS = { ...tl, lines: tl.lines.map(l => kis[l.id] ? { ...l, t1: Math.min(l.t1, kis[l.id] - 0.3) } : l) };
  const tlA = { ...tl, lines: [] };
  return { tm, film, tlS, tlA, tlD: tl };
}

// ═══════════════════════════ draw ═══════════════════════════
const INS = id => id === 'tel1' || id === 'tel2' || id === 'foto';
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.008,
  kamera(cam, t, B) {
    const { tm } = S, id = B.sc.id;
    if (id === 'sayac') {
      const u = clamp01((t - tm.sayac) / (tm.sayIns - tm.sayac));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(1.25), Math.log(1.31), u)), cx: lerp(585, 583, u), cy: lerp(1005, 1003, u) });
    }
    if (id === 'foto') {   // sayacın sonu: fotoğrafa doğrusal itme (iki saatin arası)
      const u = clamp01((t - tm.sayIns) / (tm.buldum - tm.sayIns));
      Object.assign(cam, { zoom: Math.exp(lerp(0, Math.log(1.14), u)), cx: lerp(4000, 4012, u), cy: lerp(960, 900, u) });
    }
    if (id === 'tel2') {   // Tolga'nın cevabı gelince mesajlara doğrusal itme
      const u = clamp01((t - tm.cevap - 0.4) / (tm.defKes - tm.cevap - 0.4));
      Object.assign(cam, { zoom: Math.exp(lerp(0, Math.log(1.06), u)), cx: 4000, cy: lerp(960, 880, u) });
    }
    if (id === 'tel1') {   // fotoğraf açıldıktan 1,8 sn sonra (iki saat kıpırdamadan okunur) çok hafif itme
      const u = clamp01((t - tm.ac - 2.1) / (tm.hikKes - tm.ac - 2.1));
      Object.assign(cam, { zoom: Math.exp(lerp(0, Math.log(1.04), u)), cx: 4000, cy: lerp(960, 930, u) });
      if (t < tm.ac + 2.1) Object.assign(cam, { zoom: 1, cx: 4000, cy: 960 });
    }
  },
  dunya(K, t, B) {
    if (INS(B.sc.id)) telInsert(K, t, S, B);
    else sahne(K, t, S, B);
  },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (YA0 - 185 - 960) / B.cam.zoom]; }
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, { dur: ep.cdSure || 10 });
    if (INS(id)) {   // insertte konuşan kadraj dışında: kuyruk onun yanına (Hikmet sağda, Necmi solda; Defne telefonu tutuyor, kuyruksuz)
      const yb = B.cam.cy + (YA0 - 185 - 960) / B.cam.zoom;
      kb.hikmet = [B.cam.cx + (1300 - 540) / B.cam.zoom, yb]; kb.necmi = [B.cam.cx + (-220 - 540) / B.cam.zoom, yb]; kb.defne = [B.cam.cx, B.cam.cy + 800 / B.cam.zoom];
    }
    if (t < tm.end) H.altyazi(K, S.tlS, t, B.cam, kb, { y: YA0, split: { d1: 5, h3: 6, n3: 5, n4: 7, d4: 4 } });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});
const YA0 = 1240;

// "SEN DE DÜŞÜN!" sayacı (098 ile aynı yerleşim)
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

// ═══════════════════════════ Dünya (ofis) ═══════════════════════════
const bak = (k, p, q) => { const h = H.eklem(k, p, 'head'); return [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / 420))]; };
const cene = (key, p, m) => { const h = H.eklem(key, p, 'head'); return [h[0] + m * 0.43 * p.s, h[1] + 0.4 * p.s]; };
// Küçük telefon (Defne'nin elinde; ekranı Defne'ye dönük, izleyici arkasını değil yan kenarını görür → ekran yüzü hafif görünür)
function kucukTel(K, [x, y], rot, isik) {
  const { ctx } = K;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  K.rect(-34, -60, 68, 120, '#262E30', LW * 0.7, 12);
  K.rect(-27, -51, 54, 102, isik > 0.5 ? '#ECE4D6' : '#3E6A80', 0, 6);
  if (isik > 0.5) { K.rect(-27, -51, 54, 16, YESIL, 0, 0); K.rect(-21, -28, 34, 14, '#FFFFFF', 0, 4); K.rect(-21, -8, 30, 24, '#FFFFFF', 0, 4); }
  ctx.restore();
}

function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id;
  M.mekanCiz(K, OFIS, 'arka', t, { isik: M.ISIK.gunduz });
  const kay = KAY[id] || {};
  const yer = k => X[k] + (kay[k] || 0);
  const sayacta = t >= tm.sayac && t < tm.buldum - 0.05;
  const HEAD = k => [yer(k), Y[k] - 620];
  const tlD = S.tlD;

  // ——— Defne (ortada): telefon iki elinde, göğüs önünde ———
  const dp = H.kisi('defne', { x: yer('defne'), y: Y.defne, expr: IF.dusun, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const dO = { heads };
  const dh = H.eklem('defne', dp, 'head');
  const dCene = dh[1] + 0.5 * dp.s;
  // kare 0: telefon titrer (0,28 sn), Defne kaldırır
  const kalk = ease.enter(seg(t, 0.3, 0.4));
  let TEL = [dh[0] + 4, dCene + 140 - 24 * kalk + 3 * H.sars(t, 0.28, 0.4, 16)], telRot = -0.06;
  const telBak = () => { dp.head.look = bak('defne', dp, TEL); dp.head.tilt = 4; };
  telBak();
  if (id === 'defne') {   // "Hayır, bozuk değil.": telefonu indirir, odaya (Necmi'ye ve Hikmet'e) bakar, baş sallar
    const in_ = W(t, tm.defKes + 0.05, 0.3);
    TEL = [TEL[0], TEL[1] + 40 * in_];
    dp.expr = IF.emin; dp.head.tilt = 0; dp.head.look = [lerp(0.1, -0.35, in_), -0.02];
    H.onayla(dp, t, tm.bozuk, 1, 0.36);
  }
  if (id === 'ikili') { dp.expr = IF.sakin; dp.head.look = t < tm.n4s ? bak('defne', dp, HEAD('necmi')) : bak('defne', dp, TEL); dp.head.tilt = 0; }
  if (id === 'grup' && t > 0.9) dp.expr = IF.merak;
  // telefonu tutan eller
  const telEl = () => { dO.L = [[TEL[0] - 30, TEL[1] + 30], 1, 'A']; dO.R = [[TEL[0] + 30, TEL[1] + 30], 1, 'A']; };
  telEl();
  let dParmak = false;
  if (sayacta) {
    const c0 = tm.cd0; dp.expr = IF.dusun; telBak();
    const dThink = pIn(t, c0 + 1.9, c0 + 4.6, 0.35);
    if (dThink > 0.01) { dO.R = [[dh[0] + 0.43 * dp.s, dh[1] + 0.4 * dp.s], dThink, 'B']; dParmak = dThink > 0.6; dp.head.look = [0.18 + 0.08 * Math.sin(TAU * (t - c0) / 2.3), -0.2]; dp.head.tilt = -5; }
  }
  if (id === 'buldum') { dp.expr = IF.gulus; dp.head.look = [0, -0.1]; dO.R = [H.elYeri('defne', dp, 'R', 'yukari'), W(t, tm.buldum - 0.05, 0.25), 'B']; }
  if (id === 'cevap') { dp.expr = IF.sakin; dp.head.look = [0, 0]; }
  dp.y -= H.buldumHop(t, tm.buldum, 50);

  // ——— Hikmet (sağda, masanın arkasında) ———
  const hp = H.kisi('hikmet', { x: yer('hikmet'), y: Y.hikmet, expr: IF.merak, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const hO = { heads };
  hp.head.look = bak('hikmet', hp, t < 0.5 ? HEAD('defne') : TEL);
  if (id === 'grup') hp.head.tilt = -6 * W(t, 0.5, 0.35);
  // h3: "ikisi" iki parmak; "bizzat" el göğsünde
  let hIki = 0, hGog = 0;
  if (id === 'hikmet') {
    hp.expr = IF.emin; hp.head.look = t < tm.bizzat ? [-0.28, 0.02] : [-0.18, 0];
    hIki = pIn(t, tm.ikisi - 0.3, tm.bizzat - 0.25, 0.28, 0.28);
    hGog = pIn(t, tm.bizzat - 0.2, tm.h3s + 0.5, 0.28, 0.3);
    if (hIki > 0.01) hO.R = [H.elYeri('hikmet', hp, 'R', 'yukari'), hIki, 'B'];
    if (hGog > 0.01) hO.L = [H.elYeri('hikmet', hp, 'L', 'gogus'), hGog, 'A'];
    if (t > tm.h3s) hp.expr = IF.ciddi;
  }
  if (id === 'necmi') { hp.head.look = bak('hikmet', hp, HEAD('necmi')); }
  if (sayacta) {
    const c0 = tm.cd0; hp.expr = IF.dusun;
    const hC = pIn(t, c0 + 0.7, c0 + 3.9, 0.35);
    if (hC > 0.01) hO.R = [cene('hikmet', hp, 1), hC, 'B'];
    hp.head.look = bak('hikmet', hp, t < c0 + 3.4 ? TEL : HEAD('necmi'));
    if (t >= c0 + 4.1 && t < c0 + 5.2) H.omuzSilk(hp, t, c0 + 4.1, 0.4);
  }
  if (id === 'cevap' || id === 'buldum') hp.head.look = bak('hikmet', hp, HEAD('defne'));

  // ——— Necmi (solda) ———
  const np = H.kisi('necmi', { x: yer('necmi'), y: Y.necmi, expr: IF.merak, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const nO = { heads };
  np.head.look = bak('necmi', np, t < 0.45 ? HEAD('defne') : TEL);
  if (id === 'grup') np.head.tilt = 7 * W(t, 0.45, 0.35);
  // n3: "Bakın" duvar saatini gösterir; "Bence" telefona döner
  let nGos = 0;
  if (id === 'necmi') {
    np.expr = IF.emin;
    nGos = pIn(t, tm.bakin - 0.15, tm.bence - 0.1, 0.28, 0.3);
    np.head.look = t < tm.bence ? bak('necmi', np, [SAAT[0], SAAT[1]]) : [0.3, 0.05];
    if (nGos > 0.01) nO.R = [[np.x + 150, np.y - 640], nGos, 'B'];
    if (t >= tm.bence) H.onayla(np, t, tm.bence + 0.3, 1, 0.4);
  }
  // n4: iki avuç açık (soru)
  let nAvuc = 0;
  if (id === 'ikili') {
    np.expr = IF.sasir; np.head.look = bak('necmi', np, HEAD('defne'));
    nAvuc = pIn(t, tm.neden - 0.3, tm.n4s + 0.3, 0.3, 0.35);
    if (nAvuc > 0.01) H.omuzSilk(np, t, tm.neden - 0.3, Math.max(0.1, tm.n4s - tm.neden + 0.2));
  }
  if (sayacta) {
    const c0 = tm.cd0; np.expr = IF.dusun;
    np.head.look = t < c0 + 2.2 ? bak('necmi', np, [SAAT[0], SAAT[1]]) : t < c0 + 4.2 ? [0.1, 0.4] : bak('necmi', np, TEL);
    // kendi kol saatine bakar
    const nS = pIn(t, c0 + 2.2, c0 + 4.3, 0.32);
    if (nS > 0.01) nO.L = [[np.x + 40, 1180], nS, 'A'];
  }
  if (id === 'cevap' || id === 'buldum') np.head.look = bak('necmi', np, HEAD('defne'));

  // ——— Çizim: Hikmet → masa → masa üstü → Necmi → Defne → telefon → tutan eller ———
  const hc = oyna(K, t, tlD, 'hikmet', hp, hO);
  masa(K); masaUstu(K, t);
  if (hIki > 0.6) hc.parmak('R', 2, { toplam: 2, yon: -Math.PI / 2, boy: 1 });
  const nc = oyna(K, t, tlD, 'necmi', np, nO);
  if (nGos > 0.6) nc.isaret('R', [SAAT[0] - 20, SAAT[1] + 40]);
  if (sayacta && nO.L && nO.L[1] > 0.5) { const e = nc.handL; K.rect(e[0] - 26, e[1] - 34, 52, 24, '#7A4A2A', 3, 6); K.circ(e[0], e[1] - 22, 15, '#FBF5E6', 3); }
  const dc = oyna(K, t, tlD, 'defne', dp, dO);
  kucukTel(K, TEL, telRot, t >= 0.28 ? 1 : 0);
  dc.tut('L'); if (!dParmak && (!dO.R || dO.R[1] > 0.5) && id !== 'buldum') dc.tut('R');
  if (dParmak) dc.parmak('R', 1, { toplam: 1, yon: -Math.PI / 2 - 0.25, boy: 0.95 });
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem('defne', dp, 'head'), { son: tm.proof, k: dp.s / 245 });
}
