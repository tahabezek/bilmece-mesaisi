// Bölüm 185 · YOLCULUK FOTOĞRAFLARI (v4 "hikâye" dili, alışkanlığın amacı, cevapsız tasarım; storyboard: hikayeler/bolum_185_v5.md).
// Logline: Defne her yolculuktan önce evinde aynı üç yerin fotoğrafını çeker, kimseye göstermez, yolda bakıp rahatlar. Geçen sefer
// yanlışlıkla eski yolculuğun karelerini açar: her şey yerli yerindedir ama bu kez rahatlayamaz. O günden beri her kareye o günün
// biletini de koyar.
// Kurgu: yolculuk (bugün; Necmi yan koltuktan kameraya anlatır, Defne telefonuna bakar) → giriş holü (üç çekim, üç ayrı yöne) →
// eski bir yolculuk (meraklı komşu bakmak ister, Defne telefonu çevirir; sonra bakar, rahatlar) → GEÇEN SEFER (başka kıyafet, başka
// koltuk: bakar, başını sallar, kaşları çatılır, doğrulur, kalkacak gibi olur) → giriş holü (bugün: bilet önde, telefon arkasında)
// → yolculuk (bugün): Necmi kameraya sorar; sayaç aynı planın devamıdır (kesme yok, doğrusal itme).
// GÖSTERME (belge):
//  · Ocak, ütü, priz, musluk, kombi, pencere, kapı, kapı kilidi, ışık düğmesi, anahtar, ayna hiçbir karede yok. Ev yalnız giriş
//    holüdür: askılık, ayakkabılık, sarkaçlı saat, bavul, duvar.
//  · Telefonun ekranı hiçbir karede görünmez: önden planlarda hep ARKASI (kılıf + kamera adası), yandan planlarda yalnız kenarı.
//  · Defne'nin çektiği yöne bakan plan yok; çekilen şey hep kadraj dışındadır (sol, kamera yönü, sağ).
//  · Düşünce balonu, alna vuran el, eve koşma yok. İpucu göze sokulmaz: bilete ve telefona yakın plan yok; sayaçta bilet görünmez.
// TUTARLILIK: üç çekim üç ayrı yöne; bilet sahnesinde ilk çekimin yönü (sol) yinelenir. İki eski yolculuk iki ayrı palto (hardal,
// krem), iki ayrı koltuk rengi; bugünkü yolculukta Defne kendi kartındaki ceketle. Bavul ve telefon her sahnede aynı.
// Araç: yan yana iki koltuk, arkada boydan boya cam (düz, önden görünüş; otobüs ya da tren olduğu söylenmez, fark etmez).
// Defne'nin paltolu hâlleri ve iki figüran burada türetilir (`b185_` öneki; cast.js'e dokunulmaz). Kimlik aynı: saç, yüz, fular, küpe.
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const mod = (a, n) => ((a % n) + n) % n;
const kam = ([wx, wy], [sx, sy], z) => [z, Math.round(wx - (sx - 540) / z), Math.round(wy - (sy - 960) / z)];

// ═══════════════════════════ Karakter kartları (dondurulmuş) ═══════════════════════════
const DF = 'defne', NC = 'necmi', DA = 'b185_defneA', DB = 'b185_defneB', TY = 'b185_teyze';
if (!H.CARDS[DA]) {
  const d = H.CARDS.defne;
  // Defne, paltolu (eski yolculuklar). Oran, yüz, saç, fular, küpe karttaki gibi; yalnız üst giysi: düz palto.
  // A · hardal palto #D9A13B (gölge #B98528) · B · krem palto #EADFC8 (gölge #CFC3A8)
  const palto = (key, renk, golge) => ({ ...d, key, torso: { ...d.torso, color: renk, shade: golge }, arm: { ...d.arm, color: renk, shade: golge }, features: ['hairLong', 'scarf', 'earrings', 'lashes'] });
  H.CARDS[DA] = palto(DA, '#D9A13B', '#B98528');
  H.CARDS[DB] = palto(DB, '#EADFC8', '#CFC3A8');
  // Meraklı komşu (sessiz figüran) · baş = 1 U (0,92 × 0,98), kır topuz, kedi gözlük, yosun yeşili hırka, tıknaz. Çizgi 0,05.
  H.CARDS[TY] = {
    ...d, key: TY, name: 'Yolcu', role: 'yan koltuktaki yolcu (figüran)', seed: 1851,
    head: { w: 0.92, h: 0.98, ear: 0.11 },
    torso: { ...d.torso, shoulder: 0.66, hip: 0.64, belly: 0.06, color: '#6E8B4E', shade: '#59723E' }, arm: { ...d.arm, w: 0.17, color: '#6E8B4E', shade: '#59723E' },
    leg: { ...d.leg, color: '#4A3F38', shade: '#3A312B' }, shoe: { ...d.shoe, color: '#3A2A20' },
    skin: '#E6B892', skinShade: '#CC9C76', hair: '#8F8982',
    features: ['cardigan', 'bun', 'glassesCat'],
  };
}
const SC = { [DF]: 245, [DA]: 245, [DB]: 245, [NC]: 225, [TY]: 236 };

// Ağzı kapalı ifadeler (yalnız konuşanın ağzı oynar)
const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.12, open: 0, w: 0.9 },
  sevimli: { brow: 0.05, browTilt: -0.1, eye: 1.0, pupil: 0.95, curve: 0.34, open: 0, w: 0.9 },
  tebessum: { brow: 0.04, browTilt: -0.08, eye: 0.9, pupil: 1, curve: 0.5, open: 0, w: 1.0 },
  gulus: { brow: 0.05, browTilt: -0.12, eye: 0.74, pupil: 1, curve: 0.68, open: 0, w: 1.1, smileEyes: true },
  merak: { brow: 0.09, browTilt: -0.05, eye: 1.1, pupil: 0.88, curve: 0.06, open: 0, w: 0.8 },
  dikkat: { brow: 0.02, browTilt: 0.12, eye: 0.92, pupil: 1, curve: 0.04, open: 0, w: 0.75 },
  kararsiz: { brow: 0.1, browTilt: -0.26, eye: 1.02, pupil: 0.92, curve: -0.08, open: 0, w: 0.8 },
  endise: { brow: 0.11, browTilt: -0.46, eye: 1.14, pupil: 0.84, curve: -0.34, open: 0, w: 0.82 },
  mesafeli: { brow: 0.07, browTilt: 0.1, eye: 0.94, pupil: 1, curve: 0.26, open: 0, w: 0.8 },
  bozuk: { brow: -0.01, browTilt: 0.3, eye: 0.82, pupil: 1, curve: -0.22, open: 0, w: 0.8 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.02, open: 0, w: 0.8 },
  sirit: { brow: 0.04, browTilt: -0.1, eye: 0.85, pupil: 1, curve: 0.55, open: 0, w: 1.0 },
};
const mixE = (A, B, u) => { const o = {}; for (const k of Object.keys(IF.notr)) o[k] = lerp(A[k] ?? 0, B[k] ?? 0, u); o.smileEyes = u > 0.5 ? B.smileEyes : A.smileEyes; return o; };
const ifadeIz = (t, keys) => { let e = keys[0][1]; for (let i = 1; i < keys.length; i++) { const u = W(t, keys[i][0], 0.25); if (u > 0) e = mixE(e, keys[i][1], u); } return e; };
const bakIz = (t, keys, d = 0.3) => { let v = keys[0][1]; for (let i = 1; i < keys.length; i++) { const u = W(t, keys[i][0], d); if (u > 0) v = kar(v, keys[i][1], u); } return v; };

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
// Araç (ox 0): iki koltuk yan yana, arkada boydan boya cam. Ev (ox HX): giriş holü.
const XD = 450, XN = 745, KY = 1340;                       // Defne (cam tarafı) · yan koltuk · oturak (kalça) hizası
const PN = { x: -460, y: 772, w: 1960, h: 372 };            // cam (iç dikdörtgen)
const SIRT = 942;                                           // koltuk sırtının üst kenarı
const HX = 3000, HD = HX + 540, FL = 1500;                  // hol · Defne'nin durduğu yer · zemin
const NKD = KY - 0.78 * 245, NKN = KY - 0.82 * 225;         // oturan Defne'nin / Necmi'nin boyun hizası
// Telefonun önden planlardaki durakları (merkez): göğüs önü · yüze yakın · komşudan saklı · kucakta
const TEL = { on: [XD, NKD + 88], yakin: [XD - 4, NKD + 62], sakli: [XD - 74, NKD + 80], kucak: [XD - 6, NKD + 142] };

// ═══════════════════════════ Nesneler ═══════════════════════════
const KILIF = '#2F7F7A', KILIF2 = '#235F5B';
// Telefon, ARKADAN (ekran izleyiciye hiç dönmez): kılıf + kamera adası. c: merkez, a: dönüş
function telefonArka(K, c, a = 0) {
  const { ctx } = K; ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(a);
  K.rect(-32, -62, 64, 124, KILIF, LW * 0.75, 13);
  K.rect(-24, -54, 30, 30, KILIF2, 3.5, 8); K.circ(-15, -45, 5.5, INK, 0); K.circ(-3, -33, 5.5, INK, 0);
  ctx.restore();
}
// Telefon, YANDAN (yalnız kenarı): f çekim yönü (mercek çıkıntısı o yanda)
function telefonYan(K, c, f, a = 0) {
  const { ctx } = K; ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(a * f); ctx.scale(f, 1);
  K.rect(-17, -66, 34, 132, KILIF, LW * 0.75, 10);                       // arka yüz dar görünür (çekilen yöne dönük)
  K.rect(-17, -66, 9, 132, '#1F2A2C', 0, [10, 0, 0, 10]);                 // çekene bakan kenar: koyu, düz (ekran görünmez)
  K.rect(-2, -56, 15, 26, KILIF2, 3, 6); K.circ(5.5, -49, 4, INK, 0); K.circ(5.5, -38, 4, INK, 0);
  K.rect(-17, -66, 34, 132, null, LW * 0.75, 10);
  ctx.restore();
}
// Deklanşör işareti: çekim anında telefonun üstünde 0,2 sn duran üç kısa çizgi (parlama, flaş yok)
function cekim(K, [x, y], t, t0) {
  const u = seg(t, t0, 0.22); if (u <= 0 || u >= 1) return;
  const { ctx } = K, r0 = 12 + 10 * ease.enter(u), r1 = r0 + 20;
  ctx.save(); ctx.lineCap = 'round'; ctx.globalAlpha = 1 - ease.exit(clamp01((u - 0.5) * 2));
  for (const a of [-2.2, -Math.PI / 2, -0.94]) K.line(x + Math.cos(a) * r0, y + Math.sin(a) * r0, x + Math.cos(a) * r1, y + Math.sin(a) * r1, 7, INK);
  ctx.restore();
}
// Bilet: küçük kâğıt, üstünde hardal şerit ve tarih olduğu anlaşılan koyu bir satır (okunmaz). c: merkez; f: baktığı yön
function biletCiz(K, c, f) {
  const [x, y] = c, q = (dx, dy) => [x + f * dx, y + dy];
  K.poly([q(-19, -46), q(19, -40), q(19, 40), q(-19, 46)], '#FBF5E4', LW * 0.6);
  K.poly([q(-19, -46), q(19, -40), q(19, -26), q(-19, -31)], PAL.mustard, 0);
  K.line(...q(-11, -10), ...q(11, -9), 5, '#4A4640'); K.line(...q(-11, 5), ...q(6, 5), 3.5, '#9A948C');
  for (let i = 0; i < 4; i++) K.circ(...q(-11 + i * 7, 24), 2, '#9A948C', 0);
  K.poly([q(-19, -46), q(19, -40), q(19, 40), q(-19, 46)], null, LW * 0.6);
}
// Bavul (holde, her yolculukta aynı): bordo, krem kayışlı. (x, y): taban ortası
function bavul(K, x, y) {
  K.rect(x - 26, y - 292, 52, 34, null, 9, 12);
  K.rect(x - 88, y - 262, 176, 250, '#8E3B3B', LW, 22);
  for (const dx of [-46, 46]) K.rect(x + dx - 9, y - 262, 18, 250, '#EADFC8', LW * 0.5, 0);
  K.rect(x - 88, y - 150, 176, 12, '#742E2E', 0, 0);
  K.rect(x - 88, y - 262, 176, 250, null, LW, 22);
  for (const dx of [-58, 58]) K.circ(x + dx, y - 4, 12, '#3A3530', LW * 0.6);
}

// ═══════════════════════════ Mekân 1: araç (iki koltuk, arkada cam) ═══════════════════════════
const TUR = {
  bugun: { koltuk: '#3F8F86', koltuk2: '#2F7069', gok: '#CDE9F0', tepe: '#9CC08A', tarla: '#D9D89A', agac: '#5E8A4A', ic: '#EFE7D4', hiz: 1 },
  eski: { koltuk: '#A24C43', koltuk2: '#853B34', gok: '#D6ECEC', tepe: '#B7C98A', tarla: '#E6D592', agac: '#6E9A52', ic: '#ECE6D6', hiz: 0.92 },
  gecen: { koltuk: '#8A6F4E', koltuk2: '#6E573B', gok: '#F3D9B4', tepe: '#A9A27A', tarla: '#D9B978', agac: '#7A7A46', ic: '#EEE4D0', hiz: 1.06 },
};
// Camın ardındaki yol (döngü 1): bulutlar, tepeler, tarlalar, ağaçlar, direkler soldan sağa akar (kapalı formül)
function manzara(K, t, V) {
  const { ctx } = K, x0 = PN.x, x1 = PN.x + PN.w, y0 = PN.y, y1 = PN.y + PN.h, h = V.hiz;
  ctx.fillStyle = V.gok; ctx.fillRect(x0, y0, PN.w, PN.h);
  for (let k = 0; k < 3; k++) M.bulut(K, mod(k * 760 + t * 34 * h, 2280) + x0, 856 + (k % 2) * 34, 0.62, '#FBF6EC');
  ctx.beginPath(); ctx.moveTo(x0, y1);
  for (let x = x0; x <= x1; x += 40) { const q = x - t * 74 * h; ctx.lineTo(x, 1030 - 30 * Math.sin(q / 210) - 16 * Math.sin(q / 97 + 1)); }
  ctx.lineTo(x1, y1); ctx.closePath(); ctx.fillStyle = V.tepe; ctx.fill();
  ctx.fillStyle = V.tarla; ctx.fillRect(x0, 1084, PN.w, y1 - 1084);
  for (let k = 0; k < 5; k++) { const x = mod(k * 470 + t * 210 * h, 2350) + x0 - 150; K.line(x, 1084, x + 150, y1, 4, H.mixHex(V.tarla, INK, 0.16)); }
  for (let k = 0; k < 4; k++) { const x = mod(k * 560 + 130 + t * 320 * h, 2240) + x0 - 100; K.rect(x - 7, 1020, 14, 70, '#7A5A40', 0, 0); K.circ(x, 1004, 40, V.agac, 0); K.circ(x + 26, 1026, 26, V.agac, 0); }
  K.line(x0, 812, x1, 812, 3, '#8A8F8C');
  for (let k = 0; k < 3; k++) { const x = mod(k * 780 + t * 660 * h, 2340) + x0 - 100; K.rect(x - 8, y0, 16, PN.h, '#8A8F8C', 0, 0); K.rect(x - 34, 800, 68, 10, '#8A8F8C', 0, 4); }
}
function aracArka(K, t, V) {
  const { ctx } = K;
  ctx.fillStyle = V.ic; ctx.fillRect(-2000, -1200, 5000, 4200);
  K.rect(-2000, 500, 5000, 62, H.mixHex(V.ic, INK, 0.16), LW * 0.7, 0);                     // bagaj rafı (çoğu kartın ardında)
  K.rect(PN.x - 18, PN.y - 18, PN.w + 36, PN.h + 36, '#F7F0DE', LW, 34);
  ctx.save(); ctx.beginPath(); ctx.roundRect(PN.x, PN.y, PN.w, PN.h, 22); ctx.clip(); manzara(K, t, V); ctx.restore();
  ctx.beginPath(); ctx.roundRect(PN.x, PN.y, PN.w, PN.h, 22); ctx.lineWidth = LW; ctx.strokeStyle = INK; ctx.stroke();
  // duvar paneli (camın altı) ve perde (döngü 2: etek ucu salınır)
  K.rect(-2000, PN.y + PN.h + 46, 5000, 14, H.mixHex(V.ic, INK, 0.12), 0, 0);
  for (const [x, f] of [[158, 1], [1004, -1]]) {
    const s = 7 * Math.sin(TAU * t / 1.7 + x);
    ctx.beginPath(); ctx.moveTo(x - 34, PN.y - 10); ctx.lineTo(x + 34, PN.y - 10); ctx.quadraticCurveTo(x + 10 * f, PN.y + 190, x + 30 + s, PN.y + PN.h + 26);
    ctx.lineTo(x - 30 + s, PN.y + PN.h + 26); ctx.quadraticCurveTo(x - 12 * f, PN.y + 190, x - 34, PN.y - 10); ctx.closePath(); K.fs(V.koltuk2, LW * 0.7);
    K.rect(x - 20, PN.y + 176, 40, 16, '#F7F0DE', LW * 0.5, 6);
  }
}
// Koltuk sırtları (kişilerin arkasında) ve minderin ön yüzü; koltuk başlığında beyaz örtü
function koltukSirt(K, V) {
  for (const x of [XD, XN]) {
    K.rect(x - 146, SIRT, 292, 560, V.koltuk, LW, 46);
    K.rect(x - 112, SIRT + 8, 224, 148, '#F9F5EC', LW * 0.7, 30); K.line(x - 96, SIRT + 136, x + 96, SIRT + 136, 5, V.koltuk2);
  }
  K.rect(XD - 172, KY - 10, XN - XD + 344, 96, V.koltuk2, LW, 30);                           // minder
  K.rect(XD - 160, KY + 74, XN - XD + 320, 330, '#4A4F57', LW, 0);                           // koltuk altı
  K.rect(-2000, KY + 396, 5000, 900, '#8A8676', 0, 0); K.line(-2000, KY + 396, 3000, KY + 396, LW);   // zemin
}
// Ön sıranın koltuk başlıkları (kameranın önünde): bacakları ve zemini örter, alt bant boş kalmaz
function onKoltuk(K, V) {
  for (const x of [XD - 34, XN + 34]) {
    K.rect(x - 172, KY + 118, 344, 900, V.koltuk2, LW, 56);                  // koltuğun arkası: örtü yok, tutamak ve dikiş
    K.rect(x - 150, KY + 196, 300, 900, V.koltuk, 0, 40); K.line(x - 150, KY + 236, x + 150, KY + 236, 4, V.koltuk2);
    K.rect(x - 64, KY + 144, 128, 30, '#D8D2C2', LW * 0.7, 15);
  }
}
// Oturan kişinin dizleri ve baldırları (önden): uyluk izleyiciye doğru kısalır
function bacaklar(K, key, x) {
  const c = H.CARDS[key], s = SC[key], w = c.leg.w * s;
  for (const sx of [-1, 1]) {
    const lx = x + sx * 0.155 * s;
    K.rect(lx - w / 2, KY + 60, w, 300, c.leg.color, LW, w / 2);
    K.ell(lx + sx * 5, KY + 372, w * 0.74, 26, c.shoe.color, LW);
    K.rect(lx - w / 2 - 4, KY - 16, w + 8, 100, c.leg.color, LW, w / 2);
  }
}
const oturan = (key, x, o = {}) => { const p = H.kisi(key, { x, s: SC[key], ...POZ.dur, ...o }); p.y += KY - H.eklem(key, p, 'pelvis')[1]; return p; };
const kirp = (K, yMax, fn) => { const { ctx } = K; ctx.save(); ctx.beginPath(); ctx.rect(-9000, -9000, 18000, 9000 + yMax); ctx.clip(); const r = fn(); ctx.restore(); return r; };
// Boş yan koltuktaki eşya (geçen sefer): fötr şapka ve katlı gazete (yazı yok)
function bosKoltuk(K) {
  K.rect(XN - 96, KY - 30, 150, 24, '#F4EFE4', LW * 0.6, 4); for (let i = 0; i < 4; i++) K.line(XN - 84 + i * 34, KY - 22, XN - 62 + i * 34, KY - 22, 3, '#9A948C');
  K.ell(XN + 40, KY - 34, 86, 16, '#5A4636', LW * 0.7); K.rect(XN - 6, KY - 92, 92, 60, '#6B5240', LW * 0.7, 22); K.rect(XN - 6, KY - 52, 92, 12, '#2B211C', 0, 0);
}
// Komşunun örgüsü (döngü: şişler karşılıklı oynar): eller arasında iki şiş, altında örülen parça, kucakta yumak
function orgu(K, a, b, t) {
  const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  K.poly([[m[0] - 40, m[1] + 6], [m[0] + 40, m[1] + 6], [m[0] + 34, m[1] + 74], [m[0] - 34, m[1] + 74]], '#D9603F', LW * 0.6);
  for (let i = 1; i < 4; i++) K.line(m[0] - 38 + i, m[1] + 6 + i * 17, m[0] + 38 - i, m[1] + 6 + i * 17, 3, '#B84D31');
  K.line(a[0] - 8, a[1] + 10, b[0] + 44, b[1] - 46, 6, '#C9C4B8'); K.line(b[0] + 8, b[1] + 10, a[0] - 44, a[1] - 46, 6, '#C9C4B8');
  K.circ(XN + 96, KY - 28, 30, '#D9603F', LW * 0.6); K.line(XN + 78, KY - 40, XN + 112, KY - 20, 3, '#B84D31'); K.line(XN + 82, KY - 22, XN + 108, KY - 42, 3, '#B84D31');
}

// ═══════════════════════════ Mekân 2: giriş holü (ox HX) ═══════════════════════════
function holArka(K, t) {
  const { ctx } = K, x0 = HX - 700, x1 = HX + 1800;
  ctx.fillStyle = '#E9DCC2'; ctx.fillRect(x0, -900, x1 - x0, 2400);
  for (let x = x0; x < x1; x += 96) K.rect(x, -900, 14, 2400, '#DFD0B2', 0, 0);
  K.rect(x0, 1452, x1 - x0, 50, '#F7F0DE', LW * 0.7, 0);                                     // süpürgelik
  ctx.fillStyle = '#B8925E'; ctx.fillRect(x0, FL, x1 - x0, 900);
  for (let y = FL + 70; y < FL + 500; y += 96) K.line(x0, y, x1, y, 3, '#9C7A4C');
  for (let x = x0; x < x1; x += 260) K.line(x, FL, x - 60, FL + 500, 3, '#9C7A4C');
  K.line(x0, FL, x1, FL, LW);
  K.ell(HD, FL + 120, 380, 78, '#C9603A', LW * 0.7); K.ell(HD, FL + 120, 318, 56, '#E9C46A', 0); K.ell(HD, FL + 120, 256, 38, '#C9603A', 4);   // kilim
  // askılık: tahta, dört kanca; şapka, yağmurluk, şemsiye
  const ax = HX + 112, ay = 846;
  K.rect(ax, ay, 300, 30, '#8C5C36', LW * 0.8, 8);
  for (let i = 0; i < 4; i++) K.circ(ax + 38 + i * 75, ay + 30, 11, '#5A3A22', LW * 0.5);
  K.ell(ax + 38, ay + 36, 62, 13, '#5A4636', LW * 0.7); K.rect(ax + 4, ay - 16, 68, 50, '#6B5240', LW * 0.7, 20);
  ctx.beginPath(); ctx.moveTo(ax + 78, ay + 44); ctx.quadraticCurveTo(ax + 113, ay + 22, ax + 148, ay + 44); ctx.lineTo(ax + 172, ay + 410); ctx.lineTo(ax + 54, ay + 410); ctx.closePath(); K.fs('#5E8A83', LW * 0.8);
  K.line(ax + 113, ay + 60, ax + 113, ay + 404, 4, '#4A6E68'); for (let i = 0; i < 3; i++) K.circ(ax + 126, ay + 130 + i * 80, 6, '#F4EAD4', 2.5);
  // ayakkabılık (üstünde saksı)
  K.rect(HX + 96, 1300, 372, 202, '#A8754A', LW, 8); K.line(HX + 282, 1300, HX + 282, 1500, LW * 0.7);
  for (const dx of [250, 314]) K.circ(HX + dx, 1400, 8, '#5A3A22', 0);
  // sarkaçlı saat (döngü 1)
  const sx = HX + 846, sy = 884;
  K.rect(sx - 54, sy - 60, 108, 284, '#7A4E2E', LW * 0.7, 12);
  M.duvarSaati(K, sx, sy, 40, 8.6 + t / 3600, t);
  const a = 0.27 * Math.sin(TAU * t / 1.5), L = 128;
  K.line(sx, sy + 56, sx + Math.sin(a) * L, sy + 56 + Math.cos(a) * L, 4.5, '#C9963A'); K.circ(sx + Math.sin(a) * L, sy + 56 + Math.cos(a) * L, 18, '#C9963A', LW * 0.5);
  bavul(K, HX + 826, FL + 6);
}

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    n1: T('n1'), her: T('n1:2'), yolculuktan: T('n1:3'), evinde: T('n1:5'), ayni: T('n1:6'), uc: T('n1:7'), yerin: T('n1:8'), foto: T('n1:9'), ceker: T('n1:10'), n1s: T('n1>'),
    n2: T('n2'), gostermez: T('n2:1'), yolda: T('n2:2'), acip: T('n2:3'), bakar: T('n2:4'), rahatlar: T('n2:5'), n2s: T('n2>'),
    n3: T('n3'), yanlis: T('n3:2'), eskiK: T('n3:3'), fotolari: T('n3:5'), acti: T('n3:6'), n3s: T('n3>'),
    n4: T('n4'), yerleri: T('n4:2'), ama: T('n4:4'), kez: T('n4:6'), hic: T('n4:7'), rahatlamadi: T('n4:8'), n4s: T('n4>'),
    n5: T('n5'), kareye: T('n5:2'), oGun: T('n5:3'), biletini: T('n5:5'), koyuyor: T('n5:7'), n5s: T('n5>'),
    n6: T('n6'), neye: T('n6:5'), n6s: T('n6>'), d4: T('d4'), d4s: T('d4>'), d6: T('d6'),
  };
  // Kesmeler. 'hol' kesmesi n1 altyazısının ikinci parçasıyla aynı karede ("evinde")
  tm.kes = { hol: tm.evinde - 0.05, eski: tm.n2 - 0.32, gecen: tm.n3 - 0.34, bilet: tm.n5 - 0.39, soru: tm.n6 - 0.32 };
  // Hol, üç çekim: sola (c1) → kameraya (c2) → sağa (c3); dönüşler tek karede
  tm.don1 = tm.uc - 0.02; tm.don2 = tm.foto + 0.33;
  tm.c1 = tm.ayni + 0.06; tm.c2 = tm.yerin + 0.2; tm.c3 = tm.ceker + 0.2;
  tm.c4 = tm.koyuyor + 0.3;                                                   // biletli çekim
  tm.yaklas = tm.ama - 0.25;                                                  // "Ama": kamera kesmeden Defne'ye yaklaşır
  const sacD = NKD - (0.07 + 0.5 + 0.57) * 245;                               // oturan Defne'nin saçının tepesi ≈ baş merkezi − 0,57 U
  const KAM = {
    arac: kam([(XD + XN) / 2 - 24, sacD], [540, 648], 1.4),
    gecen: kam([XD + 150, sacD], [540, 648], 1.36),
    gecen2: kam([XD + 36, sacD], [540, 700], 1.46),
    soru: kam([(XD + XN) / 2 - 24, sacD], [540, 668], 1.36),
    hol: kam([HD, 846], [540, 604], 1.35),
    buldum: kam([(XD + XN) / 2 - 20, sacD], [540, 610], 1.34),
  };
  const film = H.sahneler([
    { id: 'kanca', t0: 0, tur: 'bugun', cam: [[0, ...KAM.arac]] },
    { id: 'hol', t0: tm.kes.hol, ev: 1, cam: [[0, ...KAM.hol]] },
    { id: 'eski', t0: tm.kes.eski, tur: 'eski', cam: [[0, ...KAM.arac]] },
    { id: 'gecen', t0: tm.kes.gecen, tur: 'gecen', cam: [[0, ...KAM.gecen], [tm.yaklas, ...KAM.gecen2]] },
    { id: 'bilet', t0: tm.kes.bilet, ev: 1, cam: [[0, ...KAM.hol]] },
    { id: 'soru', t0: tm.kes.soru, tur: 'bugun', cam: [[0, ...KAM.soru]] },               // sayaç bu planın devamı: kesme yok
    { id: 'buldum', t0: tm.buldum - 0.05, tur: 'bugun', kisa: true, cam: [[0, ...KAM.buldum]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/zoom|aynı hedef|sert kesme sayısı/.test(w)) console.error('sahne uyarısı: ' + w);
  // Doğrusal itme (plan başına): [başlangıç, süre, zoom artışı, çapa x, çapa y (ekran)]. Çapa saçların üst hizasında: yüzler karta kaymaz.
  const L = film.list, sn = id => L.find(q => q.id === id);
  const ITME = {};
  for (const [id, z, ay] of [['kanca', 0.02, 648], ['hol', 0.03, 604], ['eski', 0.035, 648], ['gecen', 0.03, 660], ['bilet', 0.03, 604]]) ITME[id] = [sn(id).t0, sn(id).t1 - sn(id).t0, z, 540, ay];
  ITME.soru = [cd0, 10, 0.07, 540, 668]; ITME.buldum = [tm.buldum, 10, 0.06, 540, 610];
  // Dudak: anlatım satırlarında (n2–n5, Necmi'nin sesi sahne dışı) kimsenin dudağı oynamaz. n1'in başı ve n6 sahnede söylenir.
  const ANLATIM = new Set(['n2', 'n3', 'n4', 'n5']);
  const tlD = { ...tl, lines: tl.lines.filter(l => !ANLATIM.has(l.id)) };
  // Altyazı: anlatım balonu kuyruksuz; balon kesmeden önce söner (n1 hariç: kesme, parçanın değiştiği karededir)
  const kesL = film.kesmeler;
  const tlS = { ...tl, lines: tl.lines.map(l => { const k = l.id === 'n1' ? null : kesL.find(c => c > l.t0 + 0.1 && c < l.t1 + 0.35); const w = ANLATIM.has(l.id) ? { ...l, who: 'anlatici' } : l; return k ? { ...w, t1: Math.min(l.t1, k - 0.32) } : w; }) };
  return { tm, film, tlD, tlS, tlA: { ...tl, lines: [] }, KAM, ITME };
}

// ═══════════════════════════ draw ═══════════════════════════
function itme(cam, u, z, ax, ay) {
  const z0 = cam.zoom, z1 = z0 * (1 + z * u), wx = cam.cx + (ax - 540) / z0, wy = cam.cy + (ay - 960) / z0;
  cam.zoom = z1; cam.cx = wx - (ax - 540) / z1; cam.cy = wy - (ay - 960) / z1;
}
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0,
  kamera(cam, t, B) { const it = S.ITME[B.sc.id]; if (it) itme(cam, clamp01((t - it[0]) / it[1]), it[2], it[3], it[4]); },
  dunya(K, t, B) { if (B.sc.ev) holSahne(K, t, S, B); else aracSahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    H.zamanHapi(K, t, tm.kes.gecen + 0.2, tm.kes.gecen + 2.5, 'GEÇEN SEFER', { x: 650, y: B.top + 66, saat: 17.5 });
    if (t < tm.end) H.altyazi(K, S.tlS, t, B.cam, B.heads, { y: 1255, split: { n1: 5, n2: 2, n3: 3, n4: 4 }, kuyruksuz: B.sc.id !== 'kanca' && B.sc.id !== 'soru' && B.sc.id !== 'buldum' });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
  kuyruksuz: () => false,
});

// ——— Araç: bugün (Necmi + Defne), eski yolculuk (meraklı komşu), geçen sefer (yan koltuk boş) ———
function aracSahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tlD, V = TUR[B.sc.tur];
  aracArka(K, t, V); koltukSirt(K, V);
  // Defne'nin durumu: telefon (merkez, açı), bakış, ifade, baş, gövde; dokun: başparmak dokunuşu (0..1)
  const D = { key: DF, c: TEL.on, a: 0, look: [0, 0.55], expr: IF.sevimli, tilt: 0, dy: 0, lean: 0, dokun: 0, konusur: false, sag: null, onay: [] };
  const dokunus = (...an) => an.reduce((m, a) => Math.max(m, H.nabiz(t, a, 0.3)), 0);
  let komsu = null;

  if (id === 'kanca') {
    // Kare 0: Defne telefonuna bakıyor (telefonun arkası bize dönük), Necmi yan koltuktan kameraya anlatıyor.
    D.expr = IF.tebessum; D.dokun = dokunus(0.75, 1.55); D.onay.push([1.1, 1, 0.4]);
    const np = oturan(NC, XN, { expr: IF.sevimli, head: { tilt: 0, look: bakIz(t, [[0, [0, 0.03]], [tm.her - 0.1, [-0.62, 0.14]], [tm.yolculuktan + 0.3, [0, 0.03]]]) } });
    const g = W(t, 0.06, 0.3);                                             // 2. karede hareket: Necmi eliyle Defne'yi gösterir
    komsu = { key: NC, p: np, tl, O: { heads, L: [kar([XN - 72, KY - 24], [XN - 112, NKN + 78], g), 1, 'B'], R: [[XN + 74, KY - 24], 1, 'B'] },
      sonra: n => { if (g > 0.5) n.parmak('L', 4, { yon: Math.PI * 0.97, ac: 0.26 }); } };
  }

  if (id === 'eski') {
    // "Kimseye göstermez": komşu örgüsünü bırakıp telefona eğilir, Defne telefonu öbür yanına çeker. "Yolda açıp bakar, rahatlar."
    D.key = DA;
    const bak = pIn(t, tm.kes.eski + 0.3, tm.gostermez + 0.75, 0.36, 0.34);          // komşunun eğilişi
    const sak = pIn(t, tm.gostermez - 0.3, tm.yolda - 0.22, 0.3, 0.36);              // Defne'nin saklayışı
    const rahat = W(t, tm.rahatlar - 0.05, 0.5), indir = W(t, tm.rahatlar + 0.42, 0.45);
    D.c = kar(kar(TEL.on, TEL.sakli, sak), TEL.kucak, indir * 0.55); D.a = -0.34 * sak + 0.12 * indir;
    D.look = bakIz(t, [[0, [0, 0.55]], [tm.gostermez - 0.34, [0.78, 0.06]], [tm.yolda - 0.2, [0, 0.55]], [tm.rahatlar + 0.4, [0.05, 0.1]]]);
    D.expr = ifadeIz(t, [[0, IF.merak], [tm.gostermez - 0.3, IF.mesafeli], [tm.yolda - 0.15, IF.dikkat], [tm.rahatlar - 0.08, IF.gulus]]);
    D.dokun = dokunus(tm.acip + 0.05, tm.bakar + 0.2); D.lean = -3 * sak; D.dy = 10 * rahat; D.tilt = -3 * sak + 5 * rahat;
    D.onay.push([tm.rahatlar + 0.1, 1, 0.5]);
    const kp = oturan(TY, XN - 30 * bak, { expr: ifadeIz(t, [[0, IF.merak], [tm.gostermez + 0.7, IF.bozuk], [tm.bakar, IF.notr]]),
      head: { tilt: -11 * bak, look: bakIz(t, [[0, [-0.2, 0.45]], [tm.kes.eski + 0.25, [-0.85, 0.42]], [tm.gostermez + 0.7, [0.1, 0.5]]]) } });
    kp.lean = -5 * bak;
    const or = 1 - W(t, tm.kes.eski + 0.2, 0.25) * (1 - W(t, tm.gostermez + 0.95, 0.3)), f = TAU * 2.3 * t;   // eğilirken örgü durur
    const ea = [kp.x - 36 + 7 * or * Math.sin(f), NKN + 118 + 9 * or * Math.cos(f)], eb = [kp.x + 36 - 7 * or * Math.sin(f), NKN + 118 - 9 * or * Math.cos(f)];
    komsu = { key: TY, p: kp, tl: null, O: { L: [ea, 1, 'B'], R: [eb, 1, 'B'] }, sonra: n => { orgu(K, n.handL, n.handR, t); n.tut('L'); n.tut('R'); } };
  }

  if (id === 'gecen') {
    // Telefonu kucağından kaldırır, açar; iki kez başını sallar (her şey yerinde); "Ama": kaşlar çatılır, doğrulur, kalkacak gibi olur.
    D.key = DB;
    const kaldir = W(t, tm.n3 + 0.25, 0.42), yakin = W(t, tm.ama - 0.05, 0.4), dogrul = W(t, tm.hic - 0.12, 0.3);
    const kalk = ease.state(seg(t, tm.rahatlamadi + 0.22, 0.46));
    D.c = kar(kar(TEL.kucak, TEL.on, kaldir), TEL.yakin, yakin); D.c = [D.c[0] - 14 * kalk, D.c[1] + 26 * kalk]; D.a = 0.1 * (1 - kaldir) - 0.16 * kalk;
    D.look = bakIz(t, [[0, [-0.25, 0.12]], [tm.n3 + 0.2, [0, 0.55]], [tm.hic - 0.1, [0.1, -0.08]], [tm.rahatlamadi + 0.2, [0.72, -0.04]], [tm.rahatlamadi + 0.95, [-0.5, -0.02]]], 0.26);
    D.expr = ifadeIz(t, [[0, IF.notr], [tm.n3 + 0.3, IF.dikkat], [tm.acti + 0.1, IF.sevimli], [tm.ama - 0.12, IF.kararsiz], [tm.kez - 0.1, IF.endise]]);
    D.dokun = dokunus(tm.yanlis + 0.15, tm.fotolari + 0.1, tm.acti, tm.n4 + 0.42, tm.yerleri - 0.08);
    D.onay.push([tm.n4 + 0.62, 1, 0.42], [tm.yerleri + 0.3, 1, 0.42]);
    D.dy = -12 * dogrul - 40 * kalk; D.tilt = -3 * yakin * (1 - dogrul);
    if (kalk > 0.01) D.sag = [kar([D.c[0] + 25, D.c[1] + 38], [XD + 128, KY - 6], kalk), 1, 'B'];   // sağ el koltuğa dayanır
  }

  if (id === 'soru') {
    // Necmi kameraya sorar. Sayaç (aynı plan): Defne bakar; Necmi eğilip bakmak ister, Defne telefonu çevirir; Necmi omuz silker.
    const u = t - tm.cd0;
    const bak = pIn(u, 3.0, 4.75, 0.4, 0.36), sak = pIn(u, 3.45, 5.5, 0.3, 0.4), rahat = W(u, 7.3, 0.5), indir = W(u, 8.1, 0.5);
    D.c = kar(kar(TEL.on, TEL.sakli, sak), TEL.kucak, indir * 0.55); D.a = -0.34 * sak + 0.12 * indir;
    D.look = bakIz(u, [[-9, [0, 0.55]], [3.4, [0.78, 0.06]], [5.45, [0, 0.55]], [8.0, [0.05, 0.1]], [9.1, [0.5, 0.05]]]);
    D.expr = ifadeIz(u, [[-9, IF.sevimli], [3.4, IF.mesafeli], [5.5, IF.dikkat], [7.25, IF.gulus]]);
    D.dokun = dokunus(tm.n6 + 0.8, tm.cd0 + 1.1, tm.cd0 + 2.1, tm.cd0 + 6.3, tm.cd0 + 6.9); D.lean = -3 * sak; D.dy = 9 * rahat; D.tilt = -3 * sak + 5 * rahat;
    D.onay.push([tm.cd0 + 1.4, 1, 0.42], [tm.cd0 + 7.45, 1, 0.5]);
    const np = oturan(NC, XN - 28 * bak, { expr: u < 0 ? IF.merak : ifadeIz(u, [[0, IF.dusun], [2.9, IF.merak], [4.8, IF.sirit], [6.2, IF.dusun]]),
      head: { tilt: -10 * bak, look: u < 0.2 ? [0, 0.03] : bakIz(u, [[0, [0, 0.03]], [0.5, [0.24, -0.16]], [2.0, [-0.3, 0.1]], [2.95, [-0.85, 0.42]], [4.8, [0, 0.03]], [6.3, [0.22, -0.14]], [7.8, [-0.18, -0.12]], [9.2, [0, 0.03]]], 0.34) } });
    np.lean = -5 * bak;
    const dus = pIn(u, 0.25, 2.75, 0.4, 0.3) + pIn(u, 6.1, 9.3, 0.4, 0.35);          // el çenede (düşünür)
    np.armR = { sh: lerp(POZ.dur.armR.sh, POZ.dusun.armR.sh, dus), el: lerp(-70, POZ.dusun.armR.el, dus) };
    const ac = pIn(t, tm.neye - 0.2, tm.n6s + 0.22, 0.3);                            // soruda avuçlar açık
    const nO = { heads, L: [[XN - 72, KY - 24], 1 - ac, 'B'] };                          // soru: dirsekler gövdede, avuçlar yana açık (POZ.omuz)
    if (dus < 0.02) nO.R = [[XN + 74, KY - 24], 1 - ac, 'B'];
    if (ac > 0) { np.armL = { sh: 2, el: 55 }; if (dus < 0.02) np.armR = { sh: 6, el: 72 }; }
    H.omuzSilk(np, t, tm.cd0 + 4.95, 0.5);
    komsu = { key: NC, p: np, tl, O: nO, sonra: n => { if (ac > 0.6) { n.parmak('L', 4, { yon: Math.PI * 1.12, ac: 0.28 }); n.parmak('R', 4, { yon: -Math.PI * 0.12, ac: 0.28 }); } } };
  }

  if (id === 'buldum') {
    // Arşiv (cevapsız kurguda kesilir): Defne kameraya söyler; telefon sol elinde göğsünde, sağ eli havada.
    D.konusur = true; D.expr = IF.gulus; D.look = [0, 0.04]; D.c = [XD - 34, NKD + 96]; D.a = -0.1;
    D.dy = -0.5 * H.buldumHop(t, tm.buldum); D.sag = 'yukari';
    const np = oturan(NC, XN, { expr: IF.gulus, head: { tilt: 0, look: [-0.6, 0.02] } });
    H.onayla(np, t, tm.d4 + 0.5, 2, 0.4);
    komsu = { key: NC, p: np, tl: null, O: { heads, L: [[XN - 72, KY - 24], 1, 'B'], R: [[XN + 74, KY - 24], 1, 'B'] }, sonra: () => {} };
  }

  // ═══ çizim: komşu → Defne → dizler → telefon → tutan eller ═══
  let nk = null;
  if (komsu) nk = kirp(K, KY + 34, () => oyna(K, t, komsu.tl, komsu.key, komsu.p, komsu.O));
  else bosKoltuk(K);
  const dp = oturan(D.key, XD, { expr: D.expr, head: { tilt: D.tilt, look: D.look } });
  dp.y += D.dy; dp.lean = D.lean;
  for (const o of D.onay) H.onayla(dp, t, ...o);
  const ca = Math.cos(D.a), sa = Math.sin(D.a), don = ([x, y]) => [D.c[0] + x * ca - y * sa, D.c[1] + x * sa + y * ca];
  const dO = { L: [don([-25, 42]), 1, 'B'] };
  if (D.key === DF) dO.heads = heads;
  if (D.sag === 'yukari') { const u = W(t, tm.buldum - 0.03, 0.3) * (1 - W(t, tm.d4 - 0.25, 0.4)); dO.R = [kar(don([25, 38]), H.elYeri(DF, dp, 'R', 'yukari'), u), 1, 'B']; }
  else dO.R = D.sag || [don([25, 38 - 10 * D.dokun]), 1, 'B'];
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem(DF, dp, 'head'), { son: tm.proof });
  const dd = kirp(K, KY + 34, () => oyna(K, t, D.konusur ? tl : null, D.key, dp, dO));
  if (komsu) bacaklar(K, komsu.key, XN);
  bacaklar(K, D.key, XD);
  onKoltuk(K, V);
  telefonArka(K, D.c, D.a); dd.tut('L');
  const sagTelde = D.sag === null || (D.sag === 'yukari' && (t < tm.buldum || t > tm.d4)) || (Array.isArray(D.sag) && Math.hypot(dd.handR[0] - don([25, 38])[0], dd.handR[1] - don([25, 38])[1]) < 30);
  if (sagTelde) dd.tut('R');
  if (nk) komsu.sonra(nk);
}

// ——— Giriş holü: üç çekim (her yolculuktan önce) ve biletli çekim (bugün) ———
function holSahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, s = 245;
  holArka(K, t);
  if (id === 'hol') {
    // Üç çekim, üç ayrı yöne: sol (yandan) → kamera yönü (önden; telefonun arkası bize dönük) → sağ (yandan). Çekilen şey kadrajda yok.
    const k = t < tm.don1 ? 0 : t < tm.don2 ? 1 : 2, tS = [B.sc.t0, tm.don1, tm.don2][k], tC = [tm.c1, tm.c2, tm.c3][k];
    const bas = H.nabiz(t, tC, 0.24), kal = (k === 0 ? 0.55 + 0.45 * W(t, tS + 0.04, 0.3) : W(t, tS, 0.28)) * (1 - 0.6 * W(t, tC + 0.34, 0.3) * (k === 2 ? 1 : 0.35));
    const expr = ifadeIz(t, [[0, IF.dikkat], [tC + 0.12, IF.sevimli]]);
    if (k === 1) {
      const p = H.kisi(DA, { x: HD, s, ...POZ.dur, expr, head: { tilt: 0, look: [0.34, 0.5] } });
      const c = kar([HD + 74, 1250], [HD + 66, 1168 + 5 * bas], kal);
      const d = oyna(K, t, null, DA, p, { R: [[c[0] + 8, c[1] + 42], 1, 'B'] });
      telefonArka(K, c, 0.06); d.tut('R'); cekim(K, [c[0] + 52, c[1] - 58], t, tC);
    } else {
      const f = k === 0 ? -1 : 1;
      const p = H.kisi(DA, { view: 'side', facing: f, x: HD, s, expr, head: { tilt: 0, look: [0, 0] } });
      if (k === 2) H.onayla(p, t, tC + 0.42, 1, 0.42);
      const c = kar([HD + f * 96, 1190], [HD + f * 152, 1040 + 5 * bas], kal);
      const d = oyna(K, t, null, DA, p, { R: [[c[0] - f * 2, c[1] + 40], 1] });
      telefonYan(K, c, f, 0.05); d.tut('R'); cekim(K, [c[0] + f * 8, c[1] - 76], t, tC);
    }
    return;
  }
  // 'bilet': bugün. Sola (ilk çekimin yönü) nişan alır; "o günün biletini" → öbür eliyle bileti telefonun önüne uzatır; çeker.
  const f = -1, p = H.kisi(DF, { view: 'side', facing: f, x: HD + 20, s, expr: ifadeIz(t, [[0, IF.dikkat], [tm.c4 + 0.12, IF.sevimli]]), head: { tilt: 0, look: [0, 0] } });
  const x = p.x, bas = H.nabiz(t, tm.c4, 0.24);
  const al = W(t, B.sc.t0 + 0.1, 0.4) * (1 - 0.45 * pIn(t, tm.n5 + 0.42, tm.biletini - 0.05, 0.3, 0.34));   // nişan → durur, telefona bakar → yeniden nişan
  const c = kar([x + f * 100, 1150], [x + f * 126, 1036 + 5 * bas], al);
  const uz = ease.enter(seg(t, tm.oGun - 0.42, 0.5));                                                    // bilet cepten öne
  const bc = kar([x + f * 6, 1300], [x + f * 196, 1046], uz);
  H.onayla(p, t, tm.c4 + 0.4, 1, 0.42);
  const d = oyna(K, t, null, DF, p, { heads, R: [[c[0] - f * 2, c[1] + 40], 1], L: [[bc[0], bc[1] + 42], uz > 0.02 ? 1 : 0] });
  if (uz > 0.02) { biletCiz(K, bc, f); d.tut('L'); }
  telefonYan(K, c, f, 0.05); d.tut('R'); cekim(K, [c[0] + f * 8, c[1] - 76], t, tm.c4);
}
