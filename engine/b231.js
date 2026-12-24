// Bölüm 231 · TUHAF ZARLAR (v4 "hikâye" dili, cevapsız tasarım; storyboard: hikayeler/bolum_231_v5.md).
// Logline: Necmi iki yeni zar yaptırır; ikisi de normal zardan farklıdır ama toplamların hepsi eskisiyle aynı ihtimalle gelir.
// Kurgu: kutu oyunu üreten şirketin oyun tasarım odası. Masanın arkasında ayakta üç kişi (önden): Hikmet Bey solda (elinde açık
// kurallar kitapçığı), Defne ortada, Necmi sağda (elinde bez kese). Masada açık bir kutu oyunu: yol, piyonlar, iki normal beyaz zar.
// GÖSTERME (görev): yeni zarların hiçbir yüzü görünmez (zarlar hep kesenin içinde; kese yalnız şişkinlikleriyle görünür, ağzı
// hiç açılmaz); 8 sayısı, tekrar eden yüz, toplam tablosu, dağılım, renkli zar yok. Kumar/bahis yok: para, fiş, bahis yok.
// Normal zarlar sıradan beyaz zardır (yüzleri 1–6, görünmeleri şartın kendisidir).
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const HK = 'hikmet', DF = 'defne', NC = 'necmi';

// İfadeler: hiçbirinde ağız açık değil (yalnız konuşanın ağzı oynar)
const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  rahat: { brow: 0.03, browTilt: -0.05, eye: 0.95, pupil: 1, curve: 0.3, open: 0, w: 1.0 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.9, pupil: 1, curve: 0.46, open: 0, w: 1.0 },
  merak: { brow: 0.07, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  hayret: { brow: 0.09, browTilt: -0.1, eye: 1.25, pupil: 0.75, curve: 0.02, open: 0, w: 0.7 },
  dusun: { brow: 0.06, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.02, open: 0, w: 0.8 },
  dusun2: { brow: 0.03, browTilt: 0.28, eye: 0.86, pupil: 1, curve: -0.08, open: 0, w: 0.8 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.7, open: 0, w: 1.14 },
  emin: { brow: 0.02, browTilt: 0.12, eye: 0.88, pupil: 1, curve: 0.38, open: 0, w: 1.0 },
  gurur: { brow: 0.05, browTilt: -0.08, eye: 0.9, pupil: 1, curve: 0.55, open: 0, w: 1.05 },
};

// ═══════════════════════════ Ölçüler ═══════════════════════════
const X = { [HK]: 200, [DF]: 470, [NC]: 820 };
const MASA = { y0: 1250, y1: 1306, x0: -90, x1: 1170, on: 30, panel: 1470 };
const AHSAP = '#8A5A33', AHSAP2 = '#A8743F', AHSAP3 = '#74491F';
// Oyun tahtası masanın üstünde (önden: yamuk). u: soldan sağa 0..1, v: arkadan öne 0..1
const TAHTA = { ax0: 250, ax1: 640, ay: 1256, ox0: 238, ox1: 652, oy: 1300 };
const tUV = (u, v) => [lerp(lerp(TAHTA.ax0, TAHTA.ox0, v), lerp(TAHTA.ax1, TAHTA.ox1, v), u), lerp(TAHTA.ay, TAHTA.oy, v)];
const HUCRE = ['#E9604A', '#F4D35E', '#5FA8A0', '#F7F2E6'];
// Piyonlar: arka sıra 8 hücre; kırmızı (Hikmet Bey'in) 1. hücreden 6. hücreye beş adım (2 + 3)
const arkaHucre = i => tUV((i + 0.5) / 8, 0.1);
const PIYON = [
  { renk: '#C8432F', yer: null },                       // kırmızı: hareket eder
  { renk: '#2F6E9A', yer: () => tUV(0.94, 0.5) },        // mavi: sağ kenar
  { renk: '#3E8A4F', yer: () => tUV((3 + 0.5) / 8, 0.9) }, // yeşil: ön sıra
];
const ZAR_YER = [tUV(0.33, 0.62), tUV(0.5, 0.7)];       // normal zarların düştüğü yer (üst yüzler 2 ve 3)
const ZAR_ON = [3, 1];                                   // önden görünen yüz (üst yüzle komşu)
const ZAR_UST = [2, 3];
const ZS = 42;                                           // zar kenarı (dünya)
const BARDAK = [[160, 1292], [930, 1292]];
const KESE_MASA = [712, 1280];                           // kese masada (taban orta)

// ═══════════════════════════ Mekân ═══════════════════════════
const ISIK = { ...M.ISIK.gunduz };
function oda(K, t) {
  M.oda(K, { x0: -900, x1: 2500, isik: ISIK, duvar: 'duz', zemin: 'ahsap' });
  // raf ve oyun kutuları (başların üstünde)
  K.rect(-120, 660, 700, 20, AHSAP, LW, 4);
  const KUTU = [[-90, 150, 70, '#E9604A'], [70, 130, 52, '#5FA8A0'], [70, 130, 46, '#F4D35E'], [215, 170, 64, '#2F6E9A'], [400, 140, 58, '#C8432F'], [400, 140, 50, '#3E8A4F']];
  const yig = {};
  for (const [x, w, h, r] of KUTU) { const y = 660 - (yig[x] || 0) - h; yig[x] = (yig[x] || 0) + h; K.rect(x, y, w, h, r, LW * 0.8, 6); K.rect(x + 12, y + h / 2 - 6, w - 24, 12, PAL.paper, 0, 6); }
  // mantar pano: tasarım eskizleri (yalnız yol ve piyon çizimleri; sayı, zar yok)
  K.rect(560, 720, 300, 170, '#C9A16B', LW, 10);
  K.rect(586, 742, 110, 80, PAL.paper, LW * 0.5, 4); K.circ(641, 746, 7, PAL.coral, 0);
  { const { ctx } = K; ctx.save(); ctx.lineWidth = 4; ctx.strokeStyle = '#7E8A83'; ctx.beginPath(); ctx.moveTo(600, 805); ctx.bezierCurveTo(625, 760, 650, 820, 682, 770); ctx.stroke(); ctx.restore(); }
  K.rect(716, 760, 120, 100, '#F7E7B0', LW * 0.5, 4); K.circ(776, 764, 7, PAL.teal || '#3F8E86', 0);
  K.circ(760, 815, 13, PAL.coral, 3); K.poly([[748, 845], [772, 845], [765, 820], [755, 820]], PAL.coral, 3);
  // duvar saati (döngü: saniye ibresi)
  M.duvarSaati(K, 1010, 560, 62, 10.35 + t / 3600, 14 + t);
  // pencere (döngü: martı) — Necmi'nin sağ arkasında
  M.pencere(K, 960, 700, 220, 300, { isik: ISIK, t, manzara: 'istanbul', marti: true });
}
function bardak(K, x, y, k = 1) {
  const { ctx } = K;
  K.ell(x, y, 34 * k, 9 * k, '#E8E2D4', LW * 0.6);
  ctx.beginPath(); ctx.moveTo(x - 17 * k, y - 66 * k); ctx.quadraticCurveTo(x - 19 * k, y - 46 * k, x - 10 * k, y - 32 * k); ctx.quadraticCurveTo(x - 19 * k, y - 14 * k, x - 14 * k, y - 2 * k);
  ctx.lineTo(x + 14 * k, y - 2 * k); ctx.quadraticCurveTo(x + 19 * k, y - 14 * k, x + 10 * k, y - 32 * k); ctx.quadraticCurveTo(x + 19 * k, y - 46 * k, x + 17 * k, y - 66 * k); ctx.closePath();
  K.fs('#B4521E', LW * 0.7);
  ctx.fillStyle = '#F2EBDD'; ctx.fillRect(x - 15 * k, y - 64 * k, 30 * k, 9 * k);
}
function masa(K, t) {
  const { y0, y1, x0, x1, on, panel } = MASA;
  K.rect(x0 + 10, y1 + on, x1 - x0 - 20, panel - y1 - on, AHSAP3, LW, 6);                     // ön panel (bacakları örter)
  { const { ctx } = K; ctx.save(); ctx.globalAlpha = 0.25; for (const x of [200, 520, 840]) K.line(x, y1 + on + 20, x, panel - 20, 4, '#4E3016'); ctx.restore(); }
  K.poly([[x0 + 20, y0], [x1 - 20, y0], [x1, y1], [x0, y1]], AHSAP2, LW);                         // üst yüz
  K.rect(x0, y1, x1 - x0, on, AHSAP, LW, 6);                                                     // kenar
  void t;
}
function tahtaCiz(K) {
  const { ctx } = K;
  K.poly([tUV(0, 0), tUV(1, 0), tUV(1, 1), tUV(0, 1)], '#F2E9D3', LW * 0.7);
  // arka ve ön sıra hücreleri + yan hücreler
  const hucre = (u0, u1, v0, v1, r) => { K.poly([tUV(u0, v0), tUV(u1, v0), tUV(u1, v1), tUV(u0, v1)], r, 2.5); };
  for (let i = 0; i < 8; i++) { hucre(i / 8, (i + 1) / 8, 0.02, 0.2, HUCRE[i % 4]); hucre(i / 8, (i + 1) / 8, 0.8, 0.98, HUCRE[(i + 2) % 4]); }
  for (const [u0, u1] of [[0, 0.125], [0.875, 1]]) for (let j = 0; j < 3; j++) hucre(u0, u1, 0.2 + j * 0.2, 0.4 + j * 0.2, HUCRE[(j + 1) % 4]);
  ctx.save(); ctx.globalAlpha = 0.9; K.poly([tUV(0.2, 0.3), tUV(0.8, 0.3), tUV(0.8, 0.7), tUV(0.2, 0.7)], '#A9CF8A', 0); ctx.restore();
  K.poly([tUV(0, 0), tUV(1, 0), tUV(1, 1), tUV(0, 1)], null, LW * 0.7);
  K.rect(TAHTA.ox0 - 4, TAHTA.oy, TAHTA.ox1 - TAHTA.ox0 + 8, 7, '#C9B48A', LW * 0.5, 2);       // tahtanın kalınlığı
}
// Piyon (önden): (x, y) taban ortası
function piyon(K, x, y, renk, k = 1) {
  K.ell(x, y, 15 * k, 5 * k, renk, 2.5);
  K.poly([[x - 13 * k, y - 2 * k], [x + 13 * k, y - 2 * k], [x + 6 * k, y - 30 * k], [x - 6 * k, y - 30 * k]], renk, 2.5);
  K.circ(x, y - 38 * k, 10 * k, renk, 2.5);
}
// Normal zar (önden): (x, y) taban ortası; ustYok: elde tutulurken (dönerken) üst pah çizilmez; sx: yatay sıkışma (döndürme)
const PIP = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
function zar(K, x, y, n, { rot = 0, k = 1, sx = 1, ust = true } = {}) {
  const { ctx } = K, s = ZS * k, h = s / 2;
  ctx.save(); ctx.translate(x, y - h); ctx.rotate(rot); ctx.scale(Math.max(0.08, sx), 1);
  if (ust && Math.abs(rot) < 1e-3 && sx > 0.99) K.poly([[-h + 3, -h], [-h + 12, -h - 10], [h + 9, -h - 10], [h, -h]], '#E4DED0', 2.5);
  K.rect(-h, -h, s, s, PAL.paper, 3, 8 * k);
  for (const [px, py] of PIP[n]) K.circ(px * s * 0.26, py * s * 0.26, 4.2 * k, INK, 0);
  ctx.restore();
}
// Bez kese: (x, y) ağız düğümü (tutulan nokta). yer = 1: masada durur (taban (x, y + 92)); sars −1..1: sallanma
function kese(K, [x, y], { sars = 0, k = 1 } = {}) {
  const { ctx } = K, BEZ = '#C9A877', BEZ2 = '#A98B5C', IP = '#B5482A';
  const dx = 10 * sars * k;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  // fırfır (ağzın üstü)
  K.poly([[-16, 0], [-24, -26], [-8, -14], [0, -30], [8, -14], [24, -26], [16, 0]], BEZ, 3);
  // gövde
  ctx.beginPath(); ctx.moveTo(-14, 4);
  ctx.bezierCurveTo(-40 + dx, 22, -58 + dx, 50, -52 + dx, 74);
  ctx.bezierCurveTo(-46 + dx, 96, 46 + dx, 96, 52 + dx, 74);
  ctx.bezierCurveTo(58 + dx, 50, 40 + dx, 22, 14, 4); ctx.closePath();
  K.fs(BEZ, 3.5);
  // içteki iki zarın şişkinliği (yüz yok, yalnız köşe çizgisi)
  ctx.save(); ctx.globalAlpha = 0.55; ctx.lineWidth = 3; ctx.strokeStyle = BEZ2; ctx.lineCap = 'round';
  const b1 = [-20 + dx * 1.6, 70 - 4 * sars], b2 = [18 + dx * 1.3, 74 + 4 * sars];
  for (const [bx, by] of [b1, b2]) { ctx.beginPath(); ctx.moveTo(bx - 14, by - 6); ctx.lineTo(bx, by - 14); ctx.lineTo(bx + 14, by - 6); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-6, 18); ctx.quadraticCurveTo(-14 + dx, 44, -10 + dx, 58); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8, 18); ctx.quadraticCurveTo(20 + dx, 40, 22 + dx, 54); ctx.stroke();
  ctx.restore();
  // ip
  K.rect(-18, -4, 36, 10, IP, 2.5, 4);
  K.line(14, 2, 26, 20, 5, IP); K.circ(27, 22, 4, IP, 0);
  ctx.restore();
}
// Kurallar kitapçığı (önden, kapağı kameraya dönük): c = alt kenarın ortası; ac 1: açık (iki yaprak), 0: kapalı;
// yat 0..1: masaya yatırılır (yükseklik incelir)
function kitapcik(K, [cx, cy], { ac = 1, yat = 0 } = {}) {
  const KAP = '#2F6E9A', KAP2 = '#25587C', w = 104, h = lerp(132, 14, yat);
  const sirt = cx + w / 2 * (1 - ac);              // açıkken sırt ortada; kapalıyken kapak cx çevresinde ortalı
  // sol yaprak (arka kapak)
  if (ac > 0.02) K.poly([[sirt - w, cy - h + 6 * ac], [sirt, cy - h], [sirt, cy], [sirt - w, cy + 4 * ac]], KAP2, LW * 0.6);
  // sağ yaprak: kapanırken sırt çevresinde döner (genişlik cos)
  const c = Math.cos(Math.PI * (1 - ac)), xr = sirt + w * (ac > 0.5 ? c : c);
  K.poly([[sirt, cy - h], [xr, cy - h + 6 * Math.abs(c) * ac], [xr, cy + 4 * Math.abs(c) * ac], [sirt, cy]], c >= 0 ? KAP2 : KAP, LW * 0.6);
  if (ac < 0.02 && yat < 0.5) {   // ön kapak: piyon ve yol simgesi (yazı yok)
    const x0 = sirt - w, { ctx } = K;
    ctx.save(); ctx.lineWidth = 5; ctx.strokeStyle = '#F4D35E'; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x0 + 18, cy - 24); ctx.bezierCurveTo(x0 + 40, cy - 70, x0 + 64, cy - 30, x0 + 86, cy - 84); ctx.stroke(); ctx.restore();
    piyon(K, x0 + 46, cy - 70, PAL.paper, 0.75);
  }
}

// ═══════════════════════════ Nesne durumları ═══════════════════════════
// Normal zarlar: Hikmet Bey'in elinde → atılır (0,3) → tahtada; zar 0'ı Defne c2'de alır, d1 sonunda bırakır; sayaçta yine alır
function zarAt(i, t, tm, el) {
  const yer = ZAR_YER[i];
  if (t < tm.atis) return { p: [el.hk[0] - 18 + 36 * i, el.hk[1] + 10 + ZS / 2], n: ZAR_ON[i], rot: 0, elde: 'hk' };
  if (t < tm.atis + tm.ucus) {
    const u = (t - tm.atis) / tm.ucus, a = [el.hk0[0] - 18 + 36 * i, el.hk0[1] + 10 + ZS / 2];
    const p = H.yay(a, yer, ease.state(u), 70 + 20 * i);
    return { p, n: [1, 5, 4, 6, 2][Math.floor(u * 5) % 5], rot: (1 - u) * (2.6 + i) * Math.PI, elde: null };
  }
  if (i === 0) for (const [a, b] of tm.defZar) {
    if (t >= a && t < b + 0.6) {
      const al = ease.enter(seg(t, a, 0.4)), bir = ease.state(seg(t, b, 0.55));
      const tut = [el.df[0], el.df[1] + ZS * 0.65];   // Defne'nin elindeki nokta (zarın tabanı)
      const p = bir > 0 ? H.yay(tut, yer, bir, 40) : H.yay(yer, tut, al, 40);
      // elde dönerken: yüz sırası 1→2→3→4→5→6 (normal zarın altı yüzü), yatay sıkışma = döndürme
      const dn = Math.max(0, t - a - 0.4) * (1 - (bir > 0 ? 1 : 0)), turU = dn / 0.62, f = Math.floor(turU) % 6;
      const sx = bir > 0 || al < 1 ? 1 : Math.abs(Math.cos(Math.PI * (turU % 1)));
      const sira = [3, 1, 2, 4, 6, 5];
      return { p, k: 1 + 0.3 * al * (1 - bir), n: bir > 0 || al < 1 ? ZAR_ON[i] : sira[(f + (turU % 1 > 0.5 ? 1 : 0)) % 6], rot: 0, sx, ust: al < 1 || bir > 0, elde: al >= 1 && bir <= 0 ? 'df' : null };
    }
  }
  return { p: yer, n: ZAR_ON[i], rot: 0, elde: null };
}
// Kırmızı piyon: arka sırada 1. hücre → 6. hücre (insert'te), adım başına 0,28 sn, 30 px yükselir
function piyonAt(t, tm) {
  let s = 1, lift = 0;
  for (const a of tm.adim) { const u = seg(t, a, 0.28); s += ease.state(u); lift = Math.max(lift, Math.sin(Math.PI * u)); }
  const i0 = Math.floor(s), f = s - i0, p = kar(arkaHucre(i0), arkaHucre(Math.min(7, i0 + 1)), f);
  return { s, lift, p };
}
// Kese: Necmi'nin sol elinde ya da masada. Dönen: { p: ağız düğümü, masada, sars }
function keseAt(t, tm, elNc) {
  const masaP = [KESE_MASA[0], KESE_MASA[1] - 94];
  let p = elNc, masada = false;
  for (const [a, b] of tm.keseMasa) {   // [bırakma başlangıcı, alma başlangıcı]
    if (t >= a && t < b + 0.5) {
      const bir = ease.state(seg(t, a, 0.5)), al = ease.state(seg(t, b, 0.45));
      p = al > 0 ? H.yay(masaP, elNc, al, 30) : H.yay(elNc, masaP, bir, 30);
      masada = bir >= 1 && al <= 0;
    }
  }
  let s = 0; for (const a of tm.sallama) s += H.sars(t, a, 0.6, 7);
  return { p, masada, sars: s };
}

// ═══════════════════════════ Sayaç ve soru panosu (206/223 düzeni) ═══════════════════════════
// Sayaç rakamsız (dilim + saniye nabzı): cevap sayılardan oluştuğu için ekranda dolaşan rakam olmasın.
function sayac(K, t, t1, y, dur = 10) {
  const t0 = t1 - dur;
  if (t < t0 - 0.05 || t >= t1) return;
  const { ctx } = K, inU = H.spring(t - (t0 - 0.05), H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, t1 - 0.3, 0.3));
  const left = Math.max(0, t1 - t), since = 1 - (left % 1 || 1), n = Math.min(dur, Math.ceil(left - 1e-6));
  const pulse = 1 + 0.16 * (1 - ease.enter(clamp01(since / 0.35))), hot = n <= 3, r = 46;
  ctx.font = '900 50px Rubik'; const bw = ctx.measureText('SEN DE DÜŞÜN!').width + 44, tw = bw + 2 * r + 24, x0 = 505 - tw / 2;
  ctx.save(); ctx.translate(505, y); ctx.scale(inU * out, inU * out); ctx.translate(-505, -y);
  K.rect(x0 + 6, y - 30 + 7, bw, 60, INK, 0, 30); K.rect(x0, y - 30, bw, 60, PAL.mustard, LW, 30);
  K.text('SEN DE DÜŞÜN!', x0 + bw / 2, y + 18, 50, INK, 900);
  const cx = x0 + bw + 24 + r;
  K.circ(cx + 5, y + 7, r, INK, 0); K.circ(cx, y, r, PAL.paper, LW);
  ctx.beginPath(); ctx.moveTo(cx, y); ctx.arc(cx, y, r - 9, -Math.PI / 2, -Math.PI / 2 + TAU * (left / dur)); ctx.closePath();
  ctx.fillStyle = hot ? PAL.coral : PAL.mustard; ctx.fill();
  K.circ(cx, y, r * 0.3 * pulse, hot ? PAL.red : INK, 0);
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + TAU * i / 10; K.line(cx + Math.cos(a) * (r - 9), y + Math.sin(a) * (r - 9), cx + Math.cos(a) * (r - 1), y + Math.sin(a) * (r - 1), 4); }
  ctx.restore();
}
function sorular(K, t, tm, L, y0) {
  if (!L.length || t < tm.cd0 - 0.05 || t >= tm.cd) return;
  const { ctx } = K, x0 = 70, w = 940, pad = 26, fs = 50, lh = 58, num = 58;
  ctx.font = `700 ${fs}px Rubik`;
  const sat = [];
  L.forEach((m, i) => { let cur = ''; const out = [];
    for (const k of m.split(' ')) { const dn = cur ? cur + ' ' + k : k; if (ctx.measureText(dn).width > w - 2 * pad - num - 20) { out.push(cur); cur = k; } else cur = dn; }
    out.push(cur); out.forEach((o, j) => sat.push({ i, o, ilk: j === 0 })); });
  const h = pad * 2 + sat.length * lh + (L.length - 1) * 16;
  const inU = H.spring(t - tm.cd0, H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, tm.cd - 0.3, 0.3));
  ctx.save(); ctx.globalAlpha = clamp01(inU * 1.5) * out;
  ctx.translate(540, y0); ctx.scale(0.94 + 0.06 * inU, 0.94 + 0.06 * inU); ctx.translate(-540, -y0);
  K.rect(x0 + 8, y0 + 9, w, h, INK, 0, 26); K.rect(x0, y0, w, h, PAL.paper, LW, 26);
  let y = y0 + pad + lh * 0.78;
  sat.forEach((q, n) => {
    if (q.ilk && n > 0) y += 16;
    const g = ease.enter(seg(t, tm.cd0 + 0.15 + q.i * 0.3, 0.3));
    ctx.save(); ctx.globalAlpha *= g; ctx.translate(0, 12 * (1 - g));
    if (q.ilk) K.circ(x0 + pad + 22, y - 16, 15, PAL.mustard, LW * 0.6);
    ctx.font = `700 ${fs}px Rubik`; ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.fillText(q.o, x0 + pad + num, y);
    ctx.restore(); y += lh;
  });
  ctx.restore();
  return y0 + h;
}

// ═══════════════════════════ build ═══════════════════════════
const kam = ([wx, wy], [sx, sy], z) => [z, Math.round(wx - (sx - 540) / z), Math.round(wy - (sy - 960) / z)];
const onden = (key, o = {}) => H.kisi(key, { x: X[key], ...POZ.dur, expr: IF.notr, ...o, head: { tilt: 0, look: [0, 0.02], ...(o.head || {}) } });
const BAS = { [HK]: H.eklem(HK, onden(HK), 'head'), [DF]: H.eklem(DF, onden(DF), 'head'), [NC]: H.eklem(NC, onden(NC), 'head') };
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    h1: T('h1'), ne: T('h1:10'), toplam: T('h1:15'), h1s: T('h1>'),
    c1: T('c1'), iki: T('c1:1'), yaptirdim: T('c1:4'), ikisi: T('c1:5'), farkli: T('c1:13'), c1s: T('c1>'),
    c2: T('c2'), pozitif: T('c2:2'), ayni: T('c2:6'), c2s: T('c2>'),
    d1: T('d1'), esit: T('d1:4'), bagimsiz: T('d1:9'), degil: T('d1:10'), d1s: T('d1>'),
    c5: T('c5'), c5s: T('c5>'),
    c3: T('c3'), toplamin: T('c3:5'), tipatip: T('c3:9'), baska: T('c3:11'), c3s: T('c3>'),
    h2: T('h2'), hicbir: T('h2:2'), kurali: T('h2:3'), gerek: T('h2:5'), h2s: T('h2>'),
    q1: T('q1'), zarlar: T('q1:4'), hangi: T('q1:5'), q1s: T('q1>'),
  };
  tm.atis = 0.32; tm.ucus = 0.55;
  tm.tahta = tm.ne - 0.1; tm.nec = tm.c1 - 0.15; tm.dn = tm.c2 - 0.15; tm.def = tm.d1 - 0.12;
  tm.nec2 = tm.c3 - 0.15; tm.hik = tm.h2 - 0.15; tm.hik2 = tm.q1 - 0.15;
  // piyonun beş adımı: "Ne olacağı yalnız iki zarın toplamına bağlı." boyunca
  tm.adim = [0, 1, 2, 3, 4].map(i => tm.ne + 0.45 + i * 0.36);
  // Defne normal zarı alıp parmaklarında çevirir: c2–d1 ve sayaçta
  tm.defZar = [[tm.c2 + 0.5, tm.d1 - 0.2], [cd0 + 0.7, cd0 + 8.6]];
  // kese: c1 sonunda masaya, c3'te elde (sallanır), c3 sonunda masaya; q1'de "bu zarların"da Necmi yeniden alır,
  // sayaç boyunca elde (sallanır), sonra masaya
  tm.keseMasa = [[tm.c1s - 0.1, tm.c3 + 0.05], [tm.c3s - 0.05, tm.zarlar - 0.25], [cd0 + 8.3, 1e9]];
  tm.sallama = [tm.yaptirdim + 0.05, tm.toplamin, tm.tipatip + 0.1, tm.zarlar + 0.35, cd0 + 2.2, cd0 + 5.6];
  // tat (c5 "Hem de hilesiz!"): Necmi masadaki keseye sol eliyle iki kez övünerek hafifçe vurur
  tm.pat = [tm.c5 + 0.8, tm.c5 + 1.18];   // "hem" ve "hilesiz" (medium: 0,80 ve 1,16 sn)
  tm.kapan = tm.hicbir; tm.yatir = tm.gerek - 0.05;
  const KAM = {
    genis: kam([510, 1280], [540, 1150], 1.04),
    nec: kam([720, BAS[NC][1]], [540, 860], 1.38),
    dn: kam([650, BAS[DF][1]], [540, 850], 1.3),
    dn2: kam([640, BAS[DF][1]], [540, 820], 1.4),
    def: kam([470, BAS[DF][1]], [540, 840], 1.42),
    nec2a: kam([700, BAS[NC][1]], [540, 860], 1.38),
    nec2b: kam([680, BAS[NC][1]], [540, 880], 1.34),
    hik: kam([220, BAS[HK][1]], [540, 760], 1.42),
    hik2: kam([505, BAS[HK][1]], [540, 820], 1.18),
    sayac: kam([520, BAS[HK][1]], [540, 1080], 0.97),
  };
  tm.KAM = KAM;
  const film = H.sahneler([
    { id: 'genis', t0: 0, cam: [[0, ...KAM.genis]], itme: [1.03, 540, 1000] },
    { id: 'tahta', t0: tm.tahta, cam: [[0, 1, 540, 960]] },
    { id: 'nec', t0: tm.nec, cam: [[0, ...KAM.nec]], itme: [1.035, 480, 900] },
    { id: 'dn', t0: tm.dn, cam: [[0, ...KAM.dn], [tm.d1 - 0.1, ...KAM.dn2]] },
    { id: 'nec2', t0: tm.nec2, cam: [[0, ...KAM.nec2a], [tm.baska - 0.2, ...KAM.nec2b]] },
    { id: 'hik', t0: tm.hik, cam: [[0, ...KAM.hik]], itme: [1.035, 520, 820] },
    { id: 'hik2', t0: tm.hik2, cam: [[0, ...KAM.hik2]], itme: [1.03, 540, 900] },
    { id: 'sayac', t0: cd0, cam: [[0, ...KAM.sayac]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...KAM.def]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/zoom|aynı hedef|sert kesme sayısı/.test(w)) console.error('sahne uyarısı: ' + w);
  return { tm, film, tl, tlA: { ...tl, lines: [] } };
}

// ═══════════════════════════ draw ═══════════════════════════
function itme(cam, u, z, ax, ay) {
  const z0 = cam.zoom, z1 = z0 * (1 + (z - 1) * u), wx = cam.cx + (ax - 540) / z0, wy = cam.cy + (ay - 960) / z0;
  cam.zoom = z1; cam.cx = wx - (ax - 540) / z1; cam.cy = wy - (ay - 960) / z1;
}
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.006,
  kamera(cam, t, B) {
    const { tm } = S, sc = B.sc;
    if (sc.id === 'tahta') { cam.zoom = 1; cam.cx = 540; cam.cy = 960; return; }
    if (sc.itme) itme(cam, clamp01((t - sc.t0) / Math.min(8, (sc.t1 ?? tm.end) - sc.t0)), sc.itme[0], sc.itme[1], sc.itme[2]);
    if (sc.id === 'sayac') itme(cam, clamp01((t - tm.cd0) / 10), 1.04, 540, 1200);
    if (sc.id === 'buldum') itme(cam, clamp01((t - tm.buldum) / 6), 1.06, 540, 880);
  },
  dunya(K, t, B) { if (B.sc.id === 'tahta') ustten(K, t, S, B); else sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    if (id === 'sayac') sorular(K, t, tm, ep.sorular || [], B.top + 106);
    if (t < tm.end && !(t >= tm.cd0 - 0.05 && t < tm.buldum - 0.05))
      H.altyazi(K, S.tl, t, B.cam, B.heads, { y: id === 'genis' ? 1310 : id === 'tahta' ? 1330 : 1300, split: { h1: 10, c1: 5, c2: 6, c3: 11 } });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

// ——— Üstten insert: oyun tahtası, Hikmet Bey'in eli kırmızı piyonu beş hücre ilerletir (zarların üst yüzü 2 ve 3) ———
const UB = { x0: 190, y0: 580, n: 8, c: 87.5 };
const uHucre = i => [UB.x0 + (i + 0.5) * UB.c, UB.y0 + 0.5 * UB.c];
function ustten(K, t, S, B) {
  const { tm } = S, { ctx } = K;
  // masa yüzü
  K.rect(-40, -40, 1160, 2000, AHSAP2, 0);
  ctx.save(); ctx.globalAlpha = 0.3; for (let y = 120; y < 1900; y += 70) K.line(-40, y + 8 * Math.sin(y), 1120, y + 14, 5, '#86592E'); ctx.restore();
  // çay bardağı (üstten): döngü 1 = buhar, döngü 2 = çay yüzeyinde halka
  const bx = 960, by = 1290;
  K.circ(bx, by, 74, '#E8E2D4', LW * 0.6); K.circ(bx, by, 44, '#B4521E', LW * 0.7);
  { const r = 10 + 30 * ((t / 1.6) % 1); ctx.save(); ctx.globalAlpha = 0.6 * (1 - (t / 1.6) % 1); K.circ(bx, by, r, null, 3); ctx.restore(); }
  H.buhar(K, bx, by - 30, t, { k: 0.8, n: 2, ara: 26, boy: 90 });
  // tahta
  const S8 = UB.n * UB.c, x1 = UB.x0 + S8, y1 = UB.y0 + S8;
  K.rect(UB.x0 + 10, UB.y0 + 12, S8, S8, '#5E3A1E', 0, 10);
  K.rect(UB.x0, UB.y0, S8, S8, '#F2E9D3', LW, 8);
  const hucre = (x, y, r) => K.rect(x + 3, y + 3, UB.c - 6, UB.c - 6, r, 2.5, 6);
  for (let i = 0; i < 8; i++) { hucre(UB.x0 + i * UB.c, UB.y0, HUCRE[i % 4]); hucre(UB.x0 + i * UB.c, y1 - UB.c, HUCRE[(i + 2) % 4]); }
  for (let j = 1; j < 7; j++) { hucre(UB.x0, UB.y0 + j * UB.c, HUCRE[(j + 1) % 4]); hucre(x1 - UB.c, UB.y0 + j * UB.c, HUCRE[(j + 3) % 4]); }
  K.rect(UB.x0 + UB.c * 1.6, UB.y0 + UB.c * 2.4, UB.c * 4.8, UB.c * 3.2, '#A9CF8A', 3, 30);
  K.circ(UB.x0 + UB.c * 5.3, UB.y0 + UB.c * 3.2, 46, '#8FC1D9', 3);
  for (const [dx, dy] of [[2.4, 3.3], [3.1, 4.6], [4.4, 4.9]]) { K.circ(UB.x0 + UB.c * dx, UB.y0 + UB.c * dy, 26, '#5E9C55', 3); }
  // zarlar (üst yüzler 2 ve 3) ve sabit piyonlar
  const uz = (x, y, n, a) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); K.rect(-36, -36, 72, 72, PAL.paper, 3.5, 12); for (const [px, py] of PIP[n]) K.circ(px * 19, py * 19, 7, INK, 0); ctx.restore(); };
  uz(UB.x0 + UB.c * 2.9, UB.y0 + UB.c * 5.3, ZAR_UST[0], 0.2); uz(UB.x0 + UB.c * 4.2, UB.y0 + UB.c * 5.9, ZAR_UST[1], -0.15);
  const piyonU = (x, y, r, k = 1) => { ctx.save(); ctx.globalAlpha = 0.25; K.circ(x + 8 * k, y + 10 * k, 30 * k, INK, 0); ctx.restore(); K.circ(x, y, 30 * k, r, 3); K.circ(x, y, 17 * k, r, 3); K.circ(x - 5 * k, y - 5 * k, 5 * k, '#FFFFFF66', 0); };
  piyonU(x1 - UB.c * 0.5, UB.y0 + UB.c * 4.5, PIYON[1].renk);
  piyonU(UB.x0 + UB.c * 3.5, y1 - UB.c * 0.5, PIYON[2].renk);
  // kırmızı piyon (adım adım) ve Hikmet Bey'in kolu (sol üstten girer)
  const pa = piyonAt(t, tm), i0 = Math.floor(pa.s), f = pa.s - i0;
  const pp = kar(uHucre(i0), uHucre(Math.min(7, i0 + 1)), f), k = 1 + 0.18 * pa.lift;
  const elW = pIn(t, tm.adim[0] - 0.35, tm.adim[4] + 0.4, 0.3, 0.35);
  piyonU(pp[0], pp[1] - 0 * pa.lift, PIYON[0].renk, k);
  if (elW > 0.001) {
    const cs = H.CARDS.hikmet, el = kar([-120, 700], [pp[0] - 6, pp[1] - 14], elW), omuz = [el[0] - 430, el[1] - 30];
    ctx.save(); ctx.lineCap = 'round';
    H.strokeLine(ctx, omuz, el, 96, INK); H.strokeLine(ctx, omuz, el, 84, cs.arm.color);
    K.circ(el[0] - 70 * 0.78, el[1] - 55 * 0.78, 42, cs.arm.shade, 3);   // manşet
    ctx.restore();
    K.circ(el[0], el[1], 40, cs.skin, LW);
    for (const a of [0.5, 0.95, 1.4]) { const p0 = [el[0] + Math.cos(a) * 26, el[1] + Math.sin(a) * 26]; K.line(el[0], el[1], p0[0] + Math.cos(a) * 14, p0[1] + Math.sin(a) * 14, 15, INK); K.line(el[0], el[1], p0[0] + Math.cos(a) * 14, p0[1] + Math.sin(a) * 14, 8, cs.skin); }
  }
  void B;
}

const bakF = (h, q, kx = 380, ky = 420) => [Math.max(-0.8, Math.min(0.8, (q[0] - h[0]) / kx)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / ky))];
const KAMERA = [0, 0.02];
function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tl;
  oda(K, t);

  const hp = onden(HK, { expr: IF.rahat }), hO = { heads };
  const dp = onden(DF, { expr: IF.tebessum }), dO = { heads };
  const np = onden(NC, { expr: IF.merak }), nO = { heads };

  // ——— el noktaları ———
  // Hikmet: sağ el zarlar (kare 0) → atış → dinlenme / piyona uzanma; sol el kitapçık
  const hkTut = [272, 1175], hkAt = [318, 1222], hkDin = [276, 1236];
  const atU = W(t, tm.atis - 0.12, 0.16) * (1 - W(t, tm.atis + 0.18, 0.4));
  const hkR = t < tm.atis + 0.5 ? kar(t < tm.atis ? hkTut : hkDin, hkAt, atU) : hkDin;
  const hkRpiyon = pIn(t, tm.tahta - 0.45, tm.adim[4] + 0.6, 0.3, 0.35);
  const hkRgo = kar(hkR, [arkaHucre(1)[0], arkaHucre(1)[1] - 52], hkRpiyon);
  const kitapEl = [112, 1176];
  const kapan = ease.state(seg(t, tm.kapan, 0.4)), yat = ease.state(seg(t, tm.yatir, 0.6));
  const kitapYer = H.yay(kitapEl, [70, 1282], yat, 26);
  // Defne: sol el zarı göğüs önünde tutar
  const dfTut = [412, 1135];
  // Necmi: sol el kese (dinlenme / kaldırılmış)
  const ncDin = [726, 1160], ncKalk = [704, 1078];
  const kalk = pIn(t, tm.iki - 0.3, tm.c1s - 0.35, 0.35, 0.3) + pIn(t, tm.c3 + 0.5, tm.c3s - 0.4, 0.35, 0.3)
    + 0.6 * pIn(t, tm.zarlar - 0.05, tm.q1s + 0.2, 0.35, 0.35) + pIn(t, tm.cd0 + 1.4, tm.cd0 + 7.4, 0.35, 0.35);
  const ncEl = kar(ncDin, ncKalk, clamp01(kalk));
  const ks = keseAt(t, tm, ncEl);

  const el = { hk: hkTut, hk0: hkAt, df: dfTut };
  const zd = [zarAt(0, t, tm, el), zarAt(1, t, tm, el)];

  // varsayılan bakışlar: dinleyen konuşana bakar
  const bas = { [HK]: BAS[HK], [DF]: BAS[DF], [NC]: BAS[NC] };
  const konusan = (() => { for (const l of tl.lines) if (t >= l.t0 - 0.1 && t < l.t1 + 0.25) return l.who; return null; })();
  const bak = (k, hedef) => bakF(bas[k], hedef, 380, 420);
  for (const [k, p] of [[HK, hp], [DF, dp], [NC, np]]) {
    if (konusan && konusan !== k) p.head.look = bak(k, bas[konusan]);
    else p.head.look = KAMERA;
  }
  const keseG = [ks.p[0], ks.p[1] + 50];

  // ——— sahneye göre eylem ———
  if (id === 'genis') {
    hp.expr = IF.gurur; dp.expr = IF.merak; np.expr = IF.rahat;
    const havada = t >= tm.atis && t < tm.atis + tm.ucus + 0.3;
    if (havada) { hp.head.look = bak(HK, ZAR_YER[0]); dp.head.look = bak(DF, ZAR_YER[0]); np.head.look = bak(NC, ZAR_YER[1]); }
    else if (t < tm.atis) { hp.head.look = bak(HK, hkTut); dp.head.look = bak(DF, hkTut); }
    else { dp.head.look = bak(DF, BAS[HK]); np.head.look = bak(NC, BAS[HK]); if (t > tm.ne - 0.6) hp.head.look = bak(HK, arkaHucre(1)); }
  }
  if (id === 'nec') {   // "Ben iki yeni zar yaptırdım. İkisi de altı yüzlü, ikisi de normal zardan farklı."
    np.expr = IF.gurur; np.head.look = t > tm.iki + 0.2 && t < tm.ikisi ? bak(NC, keseG) : KAMERA;
    dp.expr = IF.merak; dp.head.look = bak(DF, keseG);
  }
  if (id === 'dn') {    // c2 Necmi konuşur; Defne normal zarı alır, parmaklarında çevirir
    np.expr = IF.rahat; dp.expr = IF.dusun;
    dp.head.look = t > tm.c2 + 0.3 ? bak(DF, [dfTut[0], dfTut[1] - 10]) : bak(DF, BAS[NC]);
    if (t > tm.ayni) dp.head.look = bak(DF, BAS[NC]);
    np.head.look = H.iz([[0, KAMERA], [tm.c2 + 0.4, bak(NC, BAS[DF]), 0.3], [tm.ayni + 0.6, KAMERA, 0.3]], t);
  }
  if (id === 'dn' && t >= tm.d1 - 0.3) {   // "Yeni zarların her yüzü … değil mi?": Defne zarı bırakmış, Necmi'ye sorar; Necmi başını sallar
    dp.expr = IF.merak; dp.head.look = H.iz([[0, bak(DF, keseG)], [tm.esit, bak(DF, BAS[NC]), 0.3]], t);
    np.expr = IF.gurur; np.head.look = bak(NC, BAS[DF]);
    H.onayla(np, t, tm.d1s + 0.05, 2, 0.34);
  }
  if (id === 'nec2') {  // "Ama ikiden on ikiye her toplamın gelme ihtimali eskisiyle tıpatıp aynı. Başka bir toplam da çıkmıyor."
    np.expr = IF.gurur; np.head.look = H.iz([[0, KAMERA], [tm.toplamin - 0.1, bak(NC, keseG), 0.3], [tm.tipatip + 0.6, KAMERA, 0.3]], t);
    dp.expr = IF.hayret; dp.head.look = bak(DF, keseG);
    H.onayla(np, t, tm.baska + 0.2, 1, 0.42);
  }
  if (id === 'hik') {   // "Yani oyunun hiçbir kuralını değiştirmemiz gerekmiyor."
    hp.expr = IF.gurur; hp.head.look = H.iz([[0, bak(HK, kitapEl)], [tm.kurali + 0.3, KAMERA, 0.3], [tm.gerek, bak(HK, [70, 1282]), 0.3]], t);
    dp.expr = IF.merak;
  }
  if (id === 'dn' && t >= tm.c5 - 0.1) {   // tat: Necmi "Hem de hilesiz!" der, masadaki keseye övünerek iki kez vurur
    np.head.look = H.iz([[0, bak(NC, keseG)], [tm.c5 + 1.5, bak(NC, BAS[DF]), 0.3]], t);
    dp.head.look = bak(DF, keseG);
  }
  if (id === 'hik2') {  // Hikmet: "Peki Defne, bu zarların yüzlerinde hangi sayılar yazıyor olabilir?" (Necmi keseyi kaldırır)
    hp.expr = IF.merak;
    hp.head.look = H.iz([[0, bak(HK, BAS[DF])], [tm.zarlar - 0.1, bak(HK, keseG), 0.3], [tm.hangi, bak(HK, BAS[DF]), 0.3]], t);
    dp.expr = IF.merak;
    dp.head.look = H.iz([[0, bak(DF, BAS[HK])], [tm.zarlar, bak(DF, keseG), 0.3], [tm.q1s - 0.3, bak(DF, BAS[HK]), 0.3]], t);
    np.expr = IF.gurur;
    np.head.look = H.iz([[0, bak(NC, BAS[HK])], [tm.zarlar - 0.1, bak(NC, keseG), 0.3], [tm.zarlar + 1.1, bak(NC, BAS[HK]), 0.3]], t);
  }
  if (id === 'sayac') {
    const u = t - tm.cd0, c0 = tm.cd0;
    hp.expr = u < 5 ? IF.dusun2 : IF.dusun;
    hp.head.look = H.iz([[c0, bak(HK, keseG)], [c0 + 3.4, bak(HK, BAS[DF]), 0.3], [c0 + 6.2, bak(HK, ZAR_YER[1]), 0.3], [c0 + 8.4, bak(HK, keseG), 0.3]], t);
    dp.expr = IF.dusun;
    dp.head.look = H.iz([[c0, bak(DF, keseG)], [c0 + 1.2, bak(DF, [dfTut[0], dfTut[1] - 10]), 0.3], [c0 + 4.6, bak(DF, keseG), 0.3], [c0 + 6.4, bak(DF, [dfTut[0], dfTut[1] - 10]), 0.3]], t);
    np.expr = IF.gurur; np.head.look = H.iz([[c0, KAMERA], [c0 + 2.0, bak(NC, keseG), 0.3], [c0 + 4.2, bak(NC, BAS[HK]), 0.3], [c0 + 7.8, KAMERA, 0.3]], t);
    // Hikmet Bey'in sağ eli çenede (hazır poz)
    const g = W(t, c0 + 0.4, 0.4) * (1 - W(t, c0 + 9.2, 0.4));
    hp.armR = { sh: lerp(hp.armR.sh, POZ.dusun.armR.sh, g), el: lerp(hp.armR.el, POZ.dusun.armR.el, g) };
  }
  if (id === 'buldum') { dp.expr = IF.gulus; dp.head.look = KAMERA; dp.y -= H.buldumHop(t, tm.buldum, 46); }

  // ——— el hedefleri ———
  if (id !== 'sayac') hO.R = [hkRgo, 1, 'B'];
  hO.L = [[kitapYer[0] + (yat > 0.5 ? 10 : -4), kitapYer[1] - (yat > 0.5 ? 12 : 30)], 1, 'B'];
  // Defne: zar elde iken sol el zarın altında
  const dfZar = zd[0].elde === 'df' || (zd[0].p !== ZAR_YER[0] && zd[0].elde !== 'hk' && t > tm.c2);
  if (dfZar) dO.L = [[zd[0].p[0] - 4, zd[0].p[1] + 16], 1, 'A'];
  // Necmi: sol el kese (masadaysa yanda); c1'de sağ el iki parmak
  if (!ks.masada) nO.L = [[ks.p[0] + 2, ks.p[1] + 4], 1, 'B'];
  // tat (c5): sol el masadaki kesenin üstüne iner, iki kez hafifçe vurur
  const patW = id === 'dn' && ks.masada ? pIn(t, tm.c5 - 0.3, tm.c5s + 0.2, 0.28, 0.3) : 0;
  if (patW > 0.01) {
    let v = 0; for (const a of tm.pat) v += Math.sin(Math.PI * clamp01((t - a) / 0.3));
    nO.L = [kar(H.elYeri(NC, np, 'L', 'asagi'), [ks.p[0] + 4, ks.p[1] + 30 - 16 * v], patW), patW, 'B'];
  }
  const ikiP = id === 'nec' ? pIn(t, tm.iki - 0.2, tm.ikisi + 0.1, 0.28, 0.3) : 0;
  if (ikiP > 0.01) nO.R = [kar(H.elYeri(NC, np, 'R', 'asagi'), [X[NC] + 96, 1120], ikiP), ikiP, 'A'];

  // ——— çizim: karakterler (kese ve zar elde iken onlarla) → masa → masadaki nesneler → tutan eller ———
  const n = oyna(K, t, tl, NC, np, nO);
  const kesePiyon = () => kese(K, ks.p, { sars: ks.sars });
  if (!ks.masada) { kesePiyon(); n.tut('L'); }
  const d = oyna(K, t, tl, DF, dp, dO);
  const h = oyna(K, t, tl, HK, hp, hO);
  if (yat < 0.5) { kitapcik(K, kitapYer, { ac: 1 - kapan, yat }); h.tut('L'); }
  // Hikmet Bey'in elindeki zarlar (kare 0)
  for (const z of zd) if (z.elde === 'hk') zar(K, z.p[0], z.p[1], z.n, { ust: true, k: 1.15 });
  if (zd.some(z => z.elde === 'hk')) h.tut('R');
  masa(K, t);
  tahtaCiz(K);
  for (const pz of PIYON.slice(1)) { const q = pz.yer(); piyon(K, q[0], q[1], pz.renk); }
  const pa = piyonAt(t, tm), pp = [pa.p[0], pa.p[1] - 26 * pa.lift];
  piyon(K, pp[0], pp[1], PIYON[0].renk);
  for (const [i, b] of BARDAK.entries()) { bardak(K, b[0], b[1], 1.0); H.buhar(K, b[0], b[1] - 72, t + i * 0.63, { k: 0.7, n: 2, ara: 20, boy: 70 }); }
  if (yat >= 0.5) { kitapcik(K, kitapYer, { ac: 0, yat }); if (yat < 1) h.tut('L'); }
  if (ks.masada) { kese(K, ks.p, { sars: ks.sars }); if (patW > 0.3) n.tut('L'); }
  else if (ks.p[1] > 1150) { kesePiyon(); n.tut('L'); }   // masaya inerken önde kalsın
  // zarlar: havada ya da tahtada; Defne'nin elindeyken onun önünde
  for (const z of zd) if (z.elde !== 'hk') zar(K, z.p[0], z.p[1], z.n, { rot: z.rot, sx: z.sx ?? 1, ust: z.ust ?? true, k: z.k ?? 1 });
  if (dfZar && zd[0].p[1] < 1240) d.tut('L');
  if (hkRpiyon > 0.5) h.tut('R');
  if (ikiP > 0.3) n.parmak('R', 2 * clamp01((ikiP - 0.3) / 0.6), { toplam: 2 });
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem(DF, dp, 'head'), { son: tm.proof, k: dp.s / 245 });
}
