// Bölüm 103 · DURAN SAAT (v4 "hikâye" dili, hikâye bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_103_v5.md).
// Logline: Ofisin duvar saati haftalardır duruyor; Hikmet Bey "Hurdaya atalım" der, saati seven Necmi'nin yüzü düşer.
// Necmi her sabah kol saatini radyonun saat sinyaline göre ayarlar. Aynı sabah Hikmet Bey kendi kol saatine bakıp
// "Dokuz oldu" der; o anda Defne'nin masadaki telefonu 08.55 gösterir (vurgusuz yan olay, kimse yorum yapmaz).
// Ertesi sabah saat çalışıyor: pili yeni, camı parlak. Anahtar üçünde var, üçü de "Ben yapmadım" der.
// Duvar saati 09.20, Defne'nin telefonu 09.15 (iki ayrı yakın plan). Soru: saati kim onardı? (Cevap arşivde kalır, kesilir.)
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Ölçüler (dünya) ═══════════════════════════
const OFIS = 'b103_ofis';
const X = { necmi: 330, defne: 700, hikmet: 930 };
const Y = { necmi: 1500, defne: 1500, hikmet: 1470 };
const MASA = { arka: 1135, on: 1185, x0: 820, x1: 1360 };
const SAAT = [500, 735, 76];                               // duvar saati (kahraman nesne)
const DOLAP = { x0: 440, x1: 560, ust: 1190 };             // radyonun durduğu dolap (saatin altında)
const RADYO = [500, 1190];                                 // radyonun alt orta noktası
const TELS = [1150, 1112];                                 // Defne'nin telefonu: masadaki yatay sehpada (ekran merkezi)
const CAY = [1290, 1158];
const PEN = { x: 110, y: 650, w: 200, h: 400 };
// Kameralar [zoom, cx, cy]. Kart 300–497 px.
const KAM = {
  grup: [1.22, 630, 1005],
  hurda: [1.4, 520, 975],
  necmi: [1.45, 410, 968],
  dokuz: [1.3, 930, 1010],
  defne: [1.45, 705, 962],
  hikmet: [1.45, 950, 1035],
  buldum: [1.5, 705, 1015],
  ins: [1.0, 4000, 960],
};
const KAY = {
  necmi: { defne: 470, hikmet: 330 },
  necmi2: { defne: 470, hikmet: 330 },
  defne: { necmi: -380, hikmet: 330 },
  defne2: { necmi: -380, hikmet: 330 },
  defne3: { necmi: -380, hikmet: 330 },
  defne4: { necmi: -380, hikmet: 330 },
  buldum: { necmi: -380, hikmet: 330 },
  hikmet2: { defne: -330, necmi: -330 },
  dokuz: { necmi: -420, defne: -50 },
  hurda: { hikmet: -280, defne: 700 },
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
  okur: { brow: 0.0, browTilt: 0.08, eye: 0.82, pupil: 1, curve: 0.04, open: 0, w: 0.9 },
  sevgi: { brow: 0.07, browTilt: -0.16, eye: 0.9, pupil: 1, curve: 0.28, open: 0, w: 0.9 },
  uzgun: { brow: 0.08, browTilt: -0.3, eye: 0.95, pupil: 1, curve: -0.12, open: 0, w: 0.85 },
  sevinc: { brow: 0.1, browTilt: -0.08, eye: 1.12, pupil: 0.9, curve: 0.5, open: 0, w: 1.05 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.9, pupil: 1, curve: 0.46, open: 0, w: 1.0 },
};

// ═══════════════════════════ Kahraman nesne: duvar saati ═══════════════════════════
// saat: ondalık saat (9.333 = 09.20). sn: saniye kolunun konumu (0..60) ya da null (saniye kolu yok sayılmaz: durmuş saatte sabit 44).
// toz: 0..1 (ilk sabah: donuk, tozlu cam), parlak: 0..1 (ertesi sabah: temiz cam, iki düz parlaklık şeridi)
function duvarSaati(K, [cx, cy], r, saat, sn, { toz = 0, parlak = 0 } = {}) {
  const { ctx } = K, k = r / 100;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k);
  K.circ(6, 8, 104, 'rgba(20,30,28,0.25)', 0);                // duvara düşen gölge
  K.circ(0, 0, 100, '#8C5A33', LW / k * 0.9);                 // ahşap kasa
  K.circ(0, 0, 92, '#A86E3E', 0);
  K.circ(0, 0, 84, '#FBF5E6', LW / k * 0.5);                  // kadran
  for (let i = 0; i < 60; i++) {
    const a = i / 60 * TAU, big = i % 5 === 0, r0 = big ? 66 : 74;
    if (big && i % 15 === 0) continue;
    K.line(Math.sin(a) * r0, -Math.cos(a) * r0, Math.sin(a) * 80, -Math.cos(a) * 80, big ? 5.5 / k * 0.5 + 3 : 2.2, INK);
  }
  for (const [n, a] of [['12', 0], ['3', 0.25], ['6', 0.5], ['9', 0.75]]) K.text(n, Math.sin(a * TAU) * 60, -Math.cos(a * TAU) * 60 + 11, 30, INK, 800);
  const h = ((saat % 12) + 12) % 12, m = (saat - Math.floor(saat)) * 60;
  const el = (u, L, w, col) => { const a = u * TAU; K.line(-Math.sin(a) * 10, Math.cos(a) * 10, Math.sin(a) * L, -Math.cos(a) * L, w, col); };
  el(h / 12, 40, 10, INK);
  el(m / 60, 62, 6.5, INK);
  el((sn ?? 44) / 60, 70, 2.6, '#C2452D');
  K.circ(0, 0, 6, INK, 0);
  // cam: tozlu (gri tül + birkaç leke) ya da parlak (iki düz beyaz şerit; parlama/ışıma yok)
  if (toz > 0) {
    ctx.save(); ctx.globalAlpha = 0.34 * toz; K.circ(0, 0, 84, '#B9AE98', 0); ctx.restore();
    ctx.save(); ctx.globalAlpha = 0.5 * toz;
    for (const [x, y, rr] of [[-38, -44, 7], [28, -58, 5], [44, 22, 8], [-50, 30, 6], [10, 52, 5], [-12, -20, 4]]) K.circ(x, y, rr, '#A39882', 0);
    ctx.restore();
  }
  if (parlak > 0) {
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 84, 0, TAU); ctx.clip(); ctx.globalAlpha = 0.38 * parlak;
    K.poly([[-70, -20], [-20, -78], [4, -78], [-56, -6]], '#FFFFFF', 0);
    K.poly([[-46, 4], [12, -64], [24, -60], [-38, 14]], '#FFFFFF', 0);
    ctx.restore();
  }
  ctx.restore();
}
// Saatin gösterdiği an: ilk sabah 4.37'de durmuş; ertesi sabah 09.20 (yakın planın ortasında) ve işler
const saatAt = (t, tm) => t < tm.gun2 ? { saat: 4 + 37 / 60, sn: 44, toz: 1, parlak: 0 }
  : (() => { const s = t - tm.saatOrta; return { saat: 9 + 20 / 60 + s / 3600, sn: ((s % 60) + 60) % 60, toz: 0, parlak: 1 }; })();

// ═══════════════════════════ Nesneler ═══════════════════════════
// Radyo (küçük, krem; ses ızgarası, kadran penceresi, anten, sinyal ışığı). isik: 0..1 sinyal ışığı yanar
function radyo(K, [x, y], isik = 0) {
  K.line(x - 40, y - 84, x - 66, y - 168, 4, INK);
  K.rect(x - 68, y - 86, 136, 86, '#E9DCC2', LW, 14);
  for (let i = 0; i < 4; i++) K.line(x - 52, y - 68 + i * 14, x - 6, y - 68 + i * 14, 4, '#9C7146');
  K.rect(x + 6, y - 70, 46, 24, '#F7EFD9', 3, 5); K.line(x + 22, y - 68, x + 22, y - 48, 3, PAL.red);
  K.circ(x + 40, y - 24, 11, PAL.mustard, 3);
  K.circ(x + 14, y - 24, 7, isik > 0.05 ? H.mixHex('#7A3A2A', '#F0563A', isik) : '#7A3A2A', 2.5);
}
function dolap(K) {
  const { x0, x1, ust } = DOLAP;
  K.rect(x0, ust, x1 - x0, 1500 - ust, '#9C7146', LW, 6);
  K.rect(x0 + 14, ust + 30, x1 - x0 - 28, 120, '#B98A57', LW * 0.6, 6); K.line(x0 + 50, ust + 90, x1 - 50, ust + 90, 7, INK);
  K.rect(x0 + 14, ust + 166, x1 - x0 - 28, 120, '#B98A57', LW * 0.6, 6); K.line(x0 + 50, ust + 226, x1 - 50, ust + 226, 7, INK);
  K.rect(x0 - 8, ust - 4, x1 - x0 + 16, 20, '#B98A57', LW, 6);
}
// Defne'nin telefonu masada yatay sehpada (ekranda yalnız saat). metin: '08.55'
function sehpaTel(K, [x, y], metin) {
  K.poly([[x - 40, y + 48], [x + 40, y + 48], [x + 24, y + 70], [x - 24, y + 70]], '#5B6663', LW * 0.6);
  K.rect(x - 70, y - 44, 140, 88, '#D9603F', LW * 0.8, 15);            // turuncu kılıf
  K.rect(x - 61, y - 35, 122, 70, '#244A57', 0, 9);
  K.text(metin, x, y + 13, 36, '#FFFFFF', 800);
  const { ctx } = K; ctx.beginPath(); ctx.moveTo(x + 70, y + 20); ctx.bezierCurveTo(x + 110, y + 30, x + 96, y + 80, x + 150, y + 74); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();   // şarj kablosu
}
// Kol saati (elin bileğinde, küçük). yon: kadranın ekrandaki yeri
function bilekSaati(K, [x, y], { kayis = '#7A4A2A', r = 15 } = {}) {
  K.rect(x - 12, y - r - 12, 24, 2 * r + 24, kayis, 2.5, 5);
  K.circ(x, y, r, '#FBF5E6', 3); K.line(x, y, x, y - r * 0.6, 2.5, INK); K.line(x, y, x + r * 0.45, y + 1, 2.5, INK);
}
function cayBardak(K, [x, y], t, buhar = true) {
  const { ctx } = K;
  K.ell(x, y, 30, 6, '#E9E2D0', LW * 0.5);
  ctx.beginPath(); ctx.moveTo(x - 15, y - 58); ctx.quadraticCurveTo(x - 5, y - 35, x - 13, y - 5); ctx.lineTo(x + 13, y - 5); ctx.quadraticCurveTo(x + 5, y - 35, x + 15, y - 58); ctx.closePath();
  K.fs('rgba(240,246,244,0.9)', LW * 0.5);
  ctx.beginPath(); ctx.moveTo(x - 12, y - 46); ctx.quadraticCurveTo(x - 5, y - 33, x - 12, y - 7); ctx.lineTo(x + 12, y - 7); ctx.quadraticCurveTo(x + 5, y - 33, x + 12, y - 46); ctx.closePath();
  ctx.fillStyle = '#B5482A'; ctx.fill();
  if (buhar) H.buhar(K, x, y - 62, t, { k: 0.7, n: 2, periyot: 2.1, renk: '#FFFFFF' });
}
function anahtar(K, [x, y], rot = 0) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  K.circ(0, 0, 16, null, 5);
  K.circ(0, 34, 15, '#C9A24A', 3.5); K.circ(0, 34, 5, INK, 0);
  K.rect(-5, 48, 10, 52, '#C9A24A', 3, 2); K.rect(5, 78, 12, 7, '#C9A24A', 2.5, 1); K.rect(5, 90, 9, 7, '#C9A24A', 2.5, 1);
  ctx.restore();
}
function kagitEl(K, a, b) {
  // Hikmet'in iki elinde tuttuğu kâğıt (iki elin arasında)
  const x0 = Math.min(a[0], b[0]) - 14, x1 = Math.max(a[0], b[0]) + 14, y = (a[1] + b[1]) / 2;
  K.rect(x0, y - 120, x1 - x0, 150, '#FBF7EC', LW * 0.7, 4);
  for (let i = 0; i < 5; i++) K.line(x0 + 20, y - 96 + i * 22, x1 - 20 - (i % 2) * 30, y - 96 + i * 22, 4, '#B9B3A6');
}

// ═══════════════════════════ Mekân: eski ofis köşesi ═══════════════════════════
const ISIK1 = { ...M.ISIK.sabah, duvar: '#C9AC74', bant: '#8C6A44', trim: '#EDE1C8', gok: '#F1DDB6' };
const ISIK2 = { ...ISIK1, gok: '#A9B2AC', sehir: '#7D8983', deniz: '#7D958F', gunes: '#C9CEC6' };
function masa(K) {
  const { arka, on, x0, x1 } = MASA;
  K.poly([[x0 + 14, arka], [x1 - 14, arka], [x1, on], [x0, on]], '#9C7146', LW * 0.8);
  K.line(x0 + 20, arka + 8, x1 - 20, arka + 8, 3, '#B5895A');
  K.rect(x0, on, x1 - x0, 1500 - on + 40, '#6E4B2E', LW * 0.8, 0);
  K.rect(x0 + 30, on + 40, 200, 230, '#86603E', LW * 0.6, 6); K.line(x0 + 105, on + 95, x0 + 155, on + 95, 8);
}
function masaUstu(K, t, gun, tm) {
  cayBardak(K, CAY, t);
  // kalemlik ve dosya yığını
  K.rect(870, 1080, 54, 64, '#3E6A80', LW * 0.6, 6); K.line(882, 1080, 874, 1040, 6, PAL.red); K.line(902, 1080, 910, 1036, 6, '#E7C46A');
  K.rect(1000, 1118, 120, 22, '#E9DCC2', LW * 0.5, 3); K.rect(1006, 1100, 112, 20, '#9FC9C2', LW * 0.5, 3);
  if (gun === 1) sehpaTel(K, TELS, '08.55');
  else K.poly([[TELS[0] - 40, TELS[1] + 48], [TELS[0] + 40, TELS[1] + 48], [TELS[0] + 24, TELS[1] + 70], [TELS[0] - 24, TELS[1] + 70]], '#5B6663', LW * 0.6);
}
function yagmur(K, p, t) {
  const { ctx } = K; ctx.save(); ctx.beginPath(); ctx.rect(p.x, p.y, p.w, p.h); ctx.clip();
  ctx.globalAlpha = 0.6;
  for (let i = 0; i < 26; i++) {
    const x = p.x + ((i * 61.7) % p.w), y = p.y + ((((i * 97.3) % p.h) + t * 900) % (p.h + 60)) - 60;
    K.line(x, y, x - 10, y + 44, 3, '#E7ECE8');
  }
  ctx.restore();
}
M.mekanEkle(OFIS, {
  gen: [-600, 2200], dongu: ['pencerede martı / yağmur', 'çaydan buhar', 'radyonun sinyal ışığı', 'ertesi sabah saniye kolu'],
  kadraj: { grup: KAM.grup },
  arka(K, t, { isik, durum }) {
    const { gun, tm } = durum;
    M.oda(K, { x0: -700, x1: 2300, isik, duvar: 'cizgili', zemin: 'ahsap' });
    // lambri (alt bant üstünde ahşap kaplama)
    K.rect(-700, 1500 - 380, 3000, 220, '#6B4F33', 0, 0);
    for (let x = -680; x < 2300; x += 120) K.line(x, 1500 - 380, x, 1500 - 172, 4, '#5A4129');
    K.rect(-700, 1500 - 392, 3000, 16, '#C9A877', 3, 0);
    const p = M.pencere(K, PEN.x, PEN.y, PEN.w, PEN.h, { isik, t, manzara: 'istanbul', marti: gun === 1, gunes: gun === 1 ? 0.3 : null });
    if (gun === 2) yagmur(K, p, t);
    // pano (sağda): yazısız notlar
    K.rect(1150, 690, 260, 200, '#C9A877', LW, 8);
    for (const [x, y, c, r] of [[1172, 712, '#FBF7EC', -0.05], [1262, 724, '#E7C46A', 0.06], [1196, 800, '#F2B8A2', 0.04], [1300, 806, '#9FC9C2', -0.06]]) {
      const { ctx } = K; ctx.save(); ctx.translate(x + 36, y + 32); ctx.rotate(r); K.rect(-36, -32, 72, 64, c, LW * 0.5, 4); K.circ(0, -24, 6, '#C2452D', 2); ctx.restore();
    }
    const s = saatAt(t, tm);
    duvarSaati(K, [SAAT[0], SAAT[1]], SAAT[2], s.saat, s.sn, s);
    dolap(K);
    const bip = Math.max(...tm.bip.map(b => H.nabiz(t, b, 0.3)));
    radyo(K, RADYO, gun === 1 ? bip : 0);
  },
});

// ═══════════════════════════ Inserts (ekran koordinatı, dünya x + IOX) ═══════════════════════════
const TL = { x: 230, y: 560, w: 620, h: 1180 };
function telefonIns(K, t, tm) {
  const { ctx } = K;
  const kalk = ease.enter(seg(t, tm.telIns, 0.4)), dy = 140 * (1 - kalk);
  ctx.save(); ctx.translate(0, dy);
  K.rect(TL.x - 10, TL.y - 10, TL.w + 20, TL.h + 20, '#D9603F', LW, 74);     // turuncu kılıf (masadaki telefonla aynı)
  K.rect(TL.x + 6, TL.y + 6, TL.w - 12, TL.h - 12, '#262E30', 0, 64);
  ctx.save(); ctx.beginPath(); ctx.roundRect(TL.x + 24, TL.y + 24, TL.w - 48, TL.h - 48, 46); ctx.clip();
  K.rect(TL.x, TL.y, TL.w, TL.h, '#244A57', 0, 0);
  // duvar kâğıdı: iki düz tepe
  K.poly([[TL.x, TL.y + 980], [TL.x + 260, TL.y + 820], [TL.x + 460, TL.y + 930], [TL.x + TL.w, TL.y + 860], [TL.x + TL.w, TL.y + TL.h], [TL.x, TL.y + TL.h]], '#2F6070', 0);
  K.poly([[TL.x, TL.y + 1060], [TL.x + 340, TL.y + 960], [TL.x + TL.w, TL.y + 1040], [TL.x + TL.w, TL.y + TL.h], [TL.x, TL.y + TL.h]], '#3B7584', 0);
  // kilit simgesi
  const lx = TL.x + TL.w / 2, ly = TL.y + 150;
  K.rect(lx - 22, ly - 4, 44, 36, '#FFFFFF', 0, 6); ctx.beginPath(); ctx.arc(lx, ly - 4, 14, Math.PI, 0); ctx.lineWidth = 6; ctx.strokeStyle = '#FFFFFF'; ctx.stroke();
  K.text('09.15', lx, TL.y + 470, 196, '#FFFFFF', 700);
  ctx.restore();
  ctx.restore();
  // tutan el (Defne): alttan, sağ yandan; başparmak kenarda
  const c = H.CARDS.defne, DS = c.skin;
  K.line(900, 2200, TL.x + TL.w - 40, 1510 + dy, 150, INK); K.line(900, 2200, TL.x + TL.w - 40, 1510 + dy, 136, c.arm.color);
  K.ell(TL.x + TL.w - 20, 1470 + dy, 66, 96, DS, LW * 0.8, -0.15);
  for (let i = 0; i < 3; i++) K.ell(TL.x + TL.w - 50, 1220 + i * 66 + dy, 32, 22, DS, LW * 0.6);
  K.ell(TL.x + 30, 1390 + dy, 26, 46, DS, LW * 0.6, 0.3);   // öbür elin başparmağı (soldan)
}
function saatIns(K, t, tm) {
  const s = saatAt(t, tm);
  duvarSaati(K, [540, 900], 340, s.saat, s.sn, s);
}
function insert(K, t, S, B) {
  const { tm } = S, { ctx } = K, id = B.sc.id;
  ctx.save(); ctx.translate(IOX, 0);
  K.rect(-200, -200, 1480, 2400, ISIK1.duvar, 0, 0);
  ctx.save(); ctx.globalAlpha = 0.18; for (let x = -160; x < 1300; x += 92) K.line(x, -200, x, 2300, 6, ISIK1.bant); ctx.restore();
  if (id === 'telIns') telefonIns(K, t, tm); else saatIns(K, t, tm);
  ctx.restore();
}

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    n0: T('n0'), ayarla: T('n0:2'), n0s: T('n0>'),
    h1: T('h1'), hurda: T('h1:2'), yeni: T('h1:4'), h1s: T('h1>'),
    n2: T('n2'), geldigim: T('n2:3'), n2s: T('n2>'),
    h2: T('h2'), dokuz: T('h2:2'), basla: T('h2:4'), h2s: T('h2>'),
    n3: T('n3'), pil: T('n3:3'), cam: T('n3:5'), n3s: T('n3>'),
    d1: T('d1'), anahtar: T('d1:1'), d1s: T('d1>'),
    n4: T('n4'), n4s: T('n4>'),
    d2: T('d2'), d2s: T('d2>'),
    h3: T('h3'), h3s: T('h3>'),
    n5: T('n5'), n5s: T('n5>'),
  };
  tm.bip = [0.36, 0.86, 1.36];
  tm.hurdaKes = tm.h1 - 0.12;
  tm.necKes = tm.n2 - 0.12;
  tm.dokKes = tm.h2 - 0.12;
  tm.gun2 = tm.h2s + 0.28;                       // ertesi sabah: sert kesme
  tm.nec2Kes = tm.n4 - 0.12;
  tm.def2Kes = tm.d2 - 0.12;
  tm.hik2Kes = tm.h3 - 0.12;
  tm.def3Kes = tm.h3s + 0.12;                    // Defne başını kaldırır, duvar saatine bakar
  tm.defBak = tm.def3Kes + 0.3;
  tm.saatIns = tm.defBak + 0.17 + 0.8;           // bakış kesmesi (≈ 5 kare sonra) + bakışın oturması
  tm.saatOrta = tm.saatIns + 0.7;
  tm.telIns = tm.saatIns + 1.45;
  tm.def4Kes = tm.n5 - 0.12;
  tm.sayac = cd0 + 0.5;
  tm.sayIns = cd - 4.8;
  tm.cevap0 = T('d3>') + 0.15;
  const film = H.sahneler([
    { id: 'grup', t0: 0, cam: [[0, ...KAM.grup], [tm.hurdaKes - 0.1, 1.24, 626, 1003]] },
    { id: 'hurda', t0: tm.hurdaKes, cam: [[0, ...KAM.hurda], [tm.necKes - 0.1, 1.42, 518, 973]] },
    { id: 'necmi', t0: tm.necKes, cam: [[0, ...KAM.necmi], [tm.dokKes - 0.1, 1.47, 412, 966]] },
    { id: 'dokuz', t0: tm.dokKes, cam: [[0, ...KAM.dokuz], [tm.gun2 - 0.1, 1.31, 928, 1009]] },
    { id: 'grup2', t0: tm.gun2, cam: [[0, ...KAM.grup], [tm.nec2Kes - 0.1, 1.25, 622, 1002]] },
    { id: 'necmi2', t0: tm.nec2Kes, cam: [[0, ...KAM.necmi]] },
    { id: 'defne2', t0: tm.def2Kes, cam: [[0, ...KAM.defne]] },
    { id: 'hikmet2', t0: tm.hik2Kes, cam: [[0, ...KAM.hikmet]] },
    { id: 'defne3', t0: tm.def3Kes, cam: [[0, ...KAM.defne]] },
    { id: 'saatIns', t0: tm.saatIns, ins: true, cam: [[0, ...KAM.ins]] },
    { id: 'telIns', t0: tm.telIns, ins: true, cam: [[0, ...KAM.ins]] },
    { id: 'defne4', t0: tm.def4Kes, cam: [[0, ...KAM.defne]] },
    { id: 'sayac', t0: tm.sayac, cam: [[0, ...KAM.grup]] },
    { id: 'saatSay', t0: tm.sayIns, ins: true, cam: [[0, ...KAM.ins]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...KAM.buldum]] },
    { id: 'cevap', t0: tm.cevap0, cam: [[0, ...KAM.grup], [tm.end - 0.2, 1.24, 626, 1003]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef|sert kesme sayısı|zoom|kalış/.test(w)) console.error('sahne uyarısı: ' + w);
  const kis = { n5: tm.cd0 + 0.25 };
  const tlS = { ...tl, lines: tl.lines.map(l => kis[l.id] ? { ...l, t1: Math.min(l.t1, kis[l.id] - 0.3) } : l) };
  const tlA = { ...tl, lines: [] };
  return { tm, film, tlS, tlA, tlD: tl };
}

// ═══════════════════════════ draw ═══════════════════════════
const INS = id => id === 'saatIns' || id === 'telIns' || id === 'saatSay';
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.008,
  kamera(cam, t, B) {
    const { tm } = S, id = B.sc.id;
    if (id === 'sayac') {   // sayaç: Necmi ve duvar saatine doğru doğrusal itme
      const u = clamp01((t - tm.sayac) / (tm.sayIns - tm.sayac));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(1.22), Math.log(1.3), u)), cx: lerp(630, 624, u), cy: lerp(1005, 998, u) });
    }
    if (id === 'saatSay') {
      const u = clamp01((t - tm.sayIns) / (tm.buldum - tm.sayIns));
      Object.assign(cam, { zoom: Math.exp(lerp(0, Math.log(1.12), u)), cx: 4000, cy: lerp(960, 930, u) });
    }
    if (id === 'saatIns') {
      const u = clamp01((t - tm.saatIns) / (tm.telIns - tm.saatIns));
      Object.assign(cam, { zoom: Math.exp(lerp(0, Math.log(1.04), u)), cx: 4000, cy: 960 });
    }
  },
  dunya(K, t, B) {
    if (INS(B.sc.id)) insert(K, t, S, B);
    else sahne(K, t, S, B);
  },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (YA0 - 185 - 960) / B.cam.zoom]; }
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    H.zamanHapi(K, t, tm.gun2 + 0.2, tm.gun2 + 1.75, 'ERTESİ SABAH', { y: 1110, saat: 9.3 });
    sayac(K, t, tm.cd, { dur: ep.cdSure || 10 });
    if (t < tm.end) H.altyazi(K, S.tlS, t, B.cam, kb, { y: YA0, split: { h1: 2, n3: 2, d4: 5 } });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});
const YA0 = 1240;

// "SEN DE DÜŞÜN!" sayacı (098, 102 ile aynı yerleşim)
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
const uzan = (key, p, side, hedef, oran = 0.92) => {   // kolu hedef yönüne düz uzatır (işaret)
  const sh = H.shoulder(key, p, side), c = H.CARDS[key], L = (c.arm.upper + c.arm.lower) * p.s * oran, u = H.unit(sh, hedef);
  return [sh[0] + u[0] * L, sh[1] + u[1] * L];
};

function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id;
  const gun = t < tm.gun2 ? 1 : 2;
  M.mekanCiz(K, OFIS, 'arka', t, { isik: gun === 1 ? ISIK1 : ISIK2, durum: { gun, tm } });
  const kay = KAY[id] || {};
  const yer = k => X[k] + (kay[k] || 0);
  const sayacta = t >= tm.sayac && t < tm.buldum - 0.05;
  const HEAD = k => [yer(k), Y[k] - 620];
  const tlD = S.tlD;
  const SA = [SAAT[0], SAAT[1]];

  // ——— Necmi (solda, radyonun yanında) ———
  const np = H.kisi('necmi', { x: yer('necmi'), y: Y.necmi, expr: IF.merak, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const nO = { heads };
  let nSaat = 0, nGos = 0, nGogus = 0, nTeslim = 0;
  if (gun === 1) {
    // kare 0: sol bilek göğüs önünde, sağ el kurma kolunda; sinyal (0,36 / 0,86 / 1,36) ve son "bip"te basar
    nSaat = 1 - W(t, tm.n0s - 0.2, 0.35);
    np.expr = t < 1.5 ? IF.dusun : IF.sevinc;
    np.head.look = nSaat > 0.5 ? [0.12, 0.45] : bak('necmi', np, HEAD('hikmet'));
    if (t >= tm.h1) np.head.look = bak('necmi', np, SA);
    if (id === 'hurda' && t > tm.hurda) np.expr = IF.uzgun;
    if (id === 'necmi') {
      np.expr = t < tm.geldigim ? IF.uzgun : IF.sevgi; np.head.look = bak('necmi', np, SA); np.head.tilt = -5;
      nGogus = pIn(t, tm.n2 + 0.1, tm.n2s + 0.4, 0.3);
    }
    if (id === 'dokuz') { np.head.look = bak('necmi', np, HEAD('hikmet')); }
  } else {
    np.expr = IF.sevinc; np.head.look = bak('necmi', np, SA);
    nGos = pIn(t, tm.gun2 + 0.4, tm.n3s + 0.1, 0.3);
    if (t > tm.n3s) np.head.look = bak('necmi', np, HEAD('defne'));
    if (id === 'necmi2') { np.expr = IF.emin; np.head.look = [0.32, 0.05]; nTeslim = pIn(t, tm.n4 - 0.1, tm.n4s + 0.3, 0.3); if (nTeslim > 0.01) H.omuzSilk(np, t, tm.n4 - 0.1, Math.max(0.1, tm.n4s - tm.n4)); }
    if (sayacta) { np.expr = IF.sevgi; np.head.look = bak('necmi', np, SA); nGogus = pIn(t, tm.cd0 + 1.2, tm.cd0 + 5.6, 0.35); }
    if (id === 'cevap' || id === 'buldum') np.head.look = bak('necmi', np, HEAD('defne'));
  }
  if (nSaat > 0.01) {
    nO.L = [[np.x + 18, np.y - 372], nSaat, 'A'];
    const bas = 5 * Math.max(H.nabiz(t, tm.bip[2], 0.25), 0);
    nO.R = [[np.x + 56 - bas, np.y - 366], nSaat, 'A'];
  }
  if (nGos > 0.01) nO.R = [uzan('necmi', np, 'R', SA, 0.95), nGos, 'B'];
  if (nGogus > 0.01) nO.L = [H.elYeri('necmi', np, 'L', 'gogus'), nGogus, 'A'];
  

  // ——— Defne (ortada) ———
  const dp = H.kisi('defne', { x: yer('defne'), y: Y.defne, expr: IF.sakin, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const dO = { heads };
  let dCay = 0, dAnah = 0, dGogus = 0, dTel = 0, dParmak = false;
  if (gun === 1) {
    dCay = 1; dp.head.look = bak('defne', dp, t < tm.h1 ? HEAD('necmi') : t < tm.h2 ? SA : HEAD('hikmet'));
    if (id === 'hurda') dp.head.look = bak('defne', dp, HEAD('hikmet'));
    if (id === 'necmi' || (id === 'hurda' && t > tm.yeni)) dp.expr = IF.dusun;
    if (id === 'dokuz') { dp.expr = IF.sakin; dp.head.look = bak('defne', dp, HEAD('hikmet')); if (t > tm.basla) H.onayla(dp, t, tm.basla + 0.1, 1, 0.36); }
  } else {
    dTel = 1; dp.expr = IF.merak; dp.head.look = bak('defne', dp, t < tm.n3s ? SA : HEAD('necmi'));
    dAnah = pIn(t, tm.anahtar - 0.35, tm.d1s + 0.35, 0.3);
    if (dAnah > 0.3) dp.head.look = [0.0, 0.05];
    if (id === 'defne2') { dp.expr = IF.emin; dp.head.look = [-0.2, 0.0]; dGogus = pIn(t, tm.d2 - 0.1, tm.d2s + 0.4, 0.28); }
    if (id === 'hikmet2') dp.head.look = bak('defne', dp, HEAD('hikmet'));
    if (id === 'defne3') { dp.expr = IF.merak; { const u = W(t, tm.defBak - 0.2, 0.3); dp.head.look = [lerp(0.1, -0.75, u), lerp(0, -0.5, u)]; dp.head.tilt = -9 * u; dp.head.nod = -0.25 * u; } }
    if (id === 'defne4') { dp.expr = IF.tebessum; dp.head.look = [lerp(0.1, -0.12, W(t, tm.n5 + 0.2, 0.4)), 0.12]; dTel = 1; }
    if (sayacta) {
      dp.expr = IF.tebessum; dp.head.look = [-0.45 - 0.08 * Math.sin(TAU * (t - tm.cd0) / 2.6), -0.35]; dp.head.tilt = -5;
      const th = pIn(t, tm.cd0 + 2.0, tm.cd0 + 5.0, 0.35);
      
    }
    if (id === 'buldum') { dp.expr = IF.gulus; dp.head.look = [0, -0.1]; dO.R = [H.elYeri('defne', dp, 'R', 'yukari'), W(t, tm.buldum - 0.05, 0.25), 'B']; }
    if (id === 'cevap') { dp.expr = IF.sakin; dp.head.look = [0, 0]; }
  }
  if (dCay) dO.R = [[dp.x + 84, dp.y - 340], 1, 'A'];
  if (dTel && !dO.R) dO.L = [[dp.x - 92, dp.y - 400], 1, 'A'];
  if (dTel) dO.L = [[dp.x - 92, dp.y - 400], 1, 'A'];
  if (dAnah > 0.01) dO.R = [kar([dp.x + 92, dp.y - 420], H.elYeri('defne', dp, 'R', 'yukari'), dAnah), 1, 'B'];
  if (dGogus > 0.01) dO.R = [H.elYeri('defne', dp, 'R', 'gogus'), dGogus, 'A'];
  dp.y -= H.buldumHop(t, tm.buldum, 50);

  // ——— Hikmet (sağda, masanın arkasında) ———
  const hp = H.kisi('hikmet', { x: yer('hikmet'), y: id === 'hurda' ? 1500 : Y.hikmet, expr: IF.ciddi, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
  const hO = { heads };
  let hGos = 0, hSaat = 0, hAcik = 0, hOku = 0;
  if (gun === 1) {
    hp.head.look = bak('hikmet', hp, SA);
    if (id === 'grup') { hp.head.look = bak('hikmet', hp, HEAD('necmi')); hp.expr = IF.ciddi; }
    hGos = pIn(t, tm.hurdaKes - 0.05, tm.h1s + 0.2, 0.3);
    if (id === 'hurda') hp.expr = IF.emin;
    if (id === 'necmi') hp.head.look = bak('hikmet', hp, HEAD('necmi'));
    if (id === 'dokuz') {
      hp.expr = IF.emin;
      hSaat = pIn(t, tm.dokKes + 0.05, tm.dokuz + 0.25, 0.3);
      hAcik = pIn(t, tm.basla - 0.25, tm.h2s + 0.4, 0.3);
      hp.head.look = hSaat > 0.5 ? [0.2, 0.5] : bak('hikmet', hp, HEAD('defne'));
    }
  } else {
    hOku = 1; hp.expr = IF.okur; hp.head.look = [-0.05, 0.55]; hp.head.tilt = 3; hp.head.nod = 0.3;
    if (id === 'cevap' || id === 'buldum') { hOku = 1; }
  }
  if (hGos > 0.01) hO.L = [[hp.x - 185, hp.y - 610], hGos, 'B'];
  if (hSaat > 0.01) hO.R = [[hp.x + 46, hp.y - 456], hSaat, 'A'];
  if (hAcik > 0.01) { hO.L = [H.elYeri('hikmet', hp, 'L', 'yan'), hAcik, 'B']; }
  if (hOku) { hO.L = [[hp.x - 70, hp.y - 318], 1, 'A']; hO.R = [[hp.x + 70, hp.y - 318], 1, 'A']; }

  // ——— Çizim: Hikmet → masa → masa üstü → Necmi → Defne → eldeki nesneler ———
  const hc = oyna(K, t, tlD, 'hikmet', hp, hO);
  if (hOku) { kagitEl(K, hc.handL, hc.handR); hc.tut('L'); hc.tut('R'); }
  if (hSaat > 0.3) bilekSaati(K, [hc.handR[0] - 4, hc.handR[1] + 30], { kayis: '#3A3A3A' });
  if (hGos > 0.6) hc.isaret('L', [SA[0] + 60, SA[1] + 20]);
  masa(K); masaUstu(K, t, gun, tm);
  const nc = oyna(K, t, tlD, 'necmi', np, nO);
  if (nSaat > 0.3) { bilekSaati(K, [nc.handL[0] + 6, nc.handL[1] - 6], {}); nc.tut('R'); }
  if (nGos > 0.6) nc.isaret('R', [SA[0] - 40, SA[1] + 50]);
  const dc = oyna(K, t, tlD, 'defne', dp, dO);
  if (dCay) { cayBardak(K, [dc.handR[0], dc.handR[1] + 40], t, false); dc.tut('R'); }
  if (dTel) { const e = dc.handL; K.rect(e[0] - 26, e[1] - 50, 52, 96, '#D9603F', LW * 0.7, 10); dc.tut('L'); }
  if (dAnah > 0.3) { anahtar(K, [dc.handR[0], dc.handR[1] - 6], 0.15); dc.tut('R'); }
  if (dParmak) dc.parmak('R', 1, { toplam: 1, yon: -Math.PI / 2 - 0.25, boy: 0.95 });
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem('defne', dp, 'head'), { son: tm.proof, k: dp.s / 245 });
}
