// Bölüm 230 · SEKİZ LAMBANIN SIRRI · v6 (29 Ara 2026, yeni tarz; storyboard: hikayeler/bolum_230_v6.md). Eski sürüm: arsiv/230_eski_2026-12-29/.
// Gösteri odası: duvardan duvara uzun bir masa, üstünde 0–7 numaralı sekiz masa lambası. Üçü masanın ARKASINDA durur.
// LAMBA DURUMLARI (tek kaynak: lambalar(); her karede aynı tablo, doğrulanmış örnek tur):
//   gösteri öncesi (Hikmet Bey odada, kare 0)                  : 0, 2, 4, 5 yanık
//   Necmi Bey düzeni kurar (3'ü yakar, 4'ü söndürür) → BAŞLANGIÇ : 0, 2, 3, 5 yanık
//   Defne Hanım 2'yi söndürür                                    : 0, 3, 5 yanık
//   Necmi Bey sekizini tersine çevirir                           : 1, 2, 4, 6, 7 yanık (sayaçta böyle durur)
// GÖSTERME: lambalar eş aralıklı, aynı model; grup, renk kodu, ok, hesap, ikilik sayı yok. Belirli lambaya yakın plan yok.
// Gizli sayı kartı ("6") yalnız Necmi Bey Defne Hanım'a söylerken görünür; o sırada Hikmet Bey dışarıdadır.
// KADRAJ (v7): "masa planı" ana plandır: sekiz lamba güvenli alanın bütün genişliğini doldurur (x ≈ 104–906, lamba 96 px, numara 64 px),
// sıra karenin ortasının biraz altında (y 1100–1240), kadro masanın arkasında göğüsten yukarı. Geniş plan (0,88x) yalnız Hikmet Bey'in çıkışı ve dönüşünde.
// SADELİK: düz renk, tek kontur. Yanık lamba sarı dolu, sönük lamba koyu dolu; parlama, hale, ışık çokgeni yok.
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import { kisi as kisi0, IF, mixE, pIn, W, bak, TAU } from './parca.js';
import { captionAt, wrap } from './sahne.js';
const { lerp, seg, ease, clamp01, INK, spring, iz } = H;
const HK = 'hikmet', DF = 'defne', NC = 'necmi';
for (const k of [HK, DF, NC]) H.CARDS[k].yeni = true;   // yeni karakter çizimi (kadro2.js)

// Üç ana renk: çam yeşili duvar · kiremit masa örtüsü · lamba sarısı. Koyu: sönük lamba, yazı zemini. Krem: yazı, kart.
const C = { duvar: '#3F8275', duvarK: '#356F64', kapi: '#285750', ic: '#12201D', ortu: '#B9482F', ortuK: '#963824', masa: '#D9A05A', sari: '#F8CB45', koyu: '#182421', krem: '#FFF3D6', zemin: '#24443F' };
const RENK = { defne: '#FFC4AA', necmi: '#E6EDB4', hikmet: '#FFD67A' };
const KS = 1.34, YER = 1524, XD = 165, XD2 = 200, XN = 505, XH = 905, XHK = 935, XD3 = 150, DIS = -240;   // KS: kadro lambalara göre %16 büyük (figürler kareyi doldursun)   // XD2: Defne Hanım'ın Necmi Bey'e yaklaştığı ve 2'ye dokunduğu yer; XHK: Hikmet Bey'in kapı önü
const LB = 1240, LH = 140, LX = i => 505 + 101 * (i - 3.5);                // lamba tabanı, boyu, sekiz lamba eş aralıklı (295 … 785)
const MY = 1208, MO = 1274;                                               // masa üstü: arka ve ön kenar
const KAPI = { x0: 965, x1: 1120, y: 470 };
const BOY = k => H.BOY[k] * KS, kisi = (key, x, o = {}) => kisi0(key, x, { y: YER, s: BOY(key), ...o });
const G = (x0, dx, y) => [x0 + dx * KS, YER - (1640 - y) * KS];   // KS = 1, zemin 1640 için yazılmış el hedefini ölçekler
const ON0 = [1, 0, 1, 0, 1, 1, 0, 0];                                     // gösteri öncesi (kare 0): 0, 2, 4, 5

// ——— lambalar ———
function lambalar(t, S) {
  const on = ON0.slice();
  if (t >= S.p3) on[3] = 1;
  if (t >= S.p4) on[4] = 0;                                              // → başlangıç: 0, 2, 3, 5
  if (t >= S.dokun) on[2] = 0;                                           // Defne Hanım 2'yi söndürür → 0, 3, 5
  if (t >= S.ters) for (let i = 0; i < 8; i++) on[i] = 1 - on[i];        // → 1, 2, 4, 6, 7
  return on;
}
function lamba(K, x, on, n, k) {   // (x, LB) taban ortası; k: durum değişince kısa kabarma
  const c = K.ctx; c.save(); c.translate(x, LB);
  K.ell(0, -6, 35, 10, C.koyu, 6); K.rect(-6, -62, 12, 56, C.koyu, 0, 3);
  c.translate(0, -98); c.scale(k, k); c.translate(0, 98);
  K.poly([[-31, -LH], [31, -LH], [48, -56], [-48, -56]], on ? C.sari : C.koyu, 7);
  K.text(String(n), 0, -74, 64, on ? C.koyu : C.krem, 900);
  c.restore();
}
function masa(K, t, S) {
  const c = K.ctx, on = lambalar(t, S);
  K.rect(-900, MO, 2900, 260, C.ortu, 6); K.poly([[-900, MY], [2000, MY], [2000, MO], [-900, MO]], C.masa, 6);
  c.beginPath(); c.moveTo(-900, MO + 260); for (let x = -900; x < 2000; x += 90) { c.lineTo(x + 45, MO + 302); c.lineTo(x + 90, MO + 260); } c.closePath(); K.fs(C.ortu, 6);   // örtünün zikzak eteği
  K.rect(-900, MO + 198, 2900, 22, C.ortuK, 0);
  for (let i = 0; i < 8; i++) {
    const deg = [i === 3 ? S.p3 : -9, i === 4 ? S.p4 : -9, i === 2 ? S.dokun : -9, S.ters + 0.012 * i], k = 1 + 0.07 * Math.max(...deg.map(a => H.nabiz(t, a, 0.3)));
    lamba(K, LX(i), on[i], i, k);
  }
}
const tepe = i => [LX(i), LB - LH];          // abajurun tepesi (parmağın değdiği yer)
const elUst = (i, t, a) => [LX(i), LB - LH - 96 - 30 * (1 - pIn(t, a - 0.14, a + 0.18, 0.12, 0.14))];   // dokunan elin yeri: değişim anında parmak tepeye iner
const elBas = (i, t, a) => [LX(i), LB - LH - 38 - 30 * (1 - pIn(t, a - 0.14, a + 0.18, 0.12, 0.14))];   // parmaksız basış: el tepeye iner, çene hizasının altında kalır
const dokW = (t, a) => pIn(t, a - 0.5, a + 0.32, 0.3, 0.26);

// ——— mekân ———
function oda(K, t, acik) {
  const c = K.ctx; c.fillStyle = C.duvar; c.fillRect(-900, -900, 2900, 3400); K.rect(-900, 900, 2900, 700, C.duvarK, 6); K.rect(-900, 1420, 2900, 1400, C.zemin, 6);
  // bayrak ipi: hafif sallanır (sürekli döngü)
  const p0 = [-160, 56], pk = [470, 104], p1 = [1130, 50], renk = [C.sari, C.ortu, C.krem];
  c.beginPath(); c.moveTo(...p0); c.quadraticCurveTo(...pk, ...p1); c.lineWidth = 5; c.strokeStyle = INK; c.stroke();
  for (let i = 0; i < 14; i++) { const u = (i + 0.5) / 14, x = (1 - u) ** 2 * p0[0] + 2 * u * (1 - u) * pk[0] + u * u * p1[0], y = (1 - u) ** 2 * p0[1] + 2 * u * (1 - u) * pk[1] + u * u * p1[1], s = 8 * Math.sin(TAU * (t / 2.3 + i * 0.13)); K.poly([[x - 25, y - 2], [x + 25, y - 2], [x + s, y + 50]], renk[i % 3], 5); }
  // kapı: sağ duvarda; menteşe sağda, açılınca kanat sağda dar bir şerit kalır
  const { x0, x1, y } = KAPI, w = (x1 - x0) * Math.cos(clamp01(acik) * 80 * Math.PI / 180);
  K.rect(x0 - 12, y - 12, x1 - x0 + 24, 900, C.duvarK, 6, 4); K.rect(x0, y, x1 - x0, 900, C.ic, 5);
  K.rect(x1 - w, y, w, 900, C.kapi, 5); if (w > 90) { K.rect(x1 - w + 20, y + 26, w - 40, 250, C.duvarK, 4, 4); K.rect(x1 - w + 20, y + 306, w - 40, 300, C.duvarK, 4, 4); K.circ(x1 - w + 20, y + 350, 9, C.sari, 4); }
  return x1 - w;   // açıklığın sağ sınırı: içeri giren/çıkan buradan sonra görünmez
}
function kumanda(K, el, bas) {   // tek düğmeli kumanda (hepsini tersine çevirir); elde, dik
  const c = K.ctx; c.save(); c.translate(el[0], el[1] - 30);
  K.rect(-18, -42, 36, 82, C.koyu, 5, 8); K.circ(0, -18 + 3 * bas, 10, C.ortu, 4); K.rect(-9, 6, 18, 5, C.duvar, 0, 2); K.rect(-9, 17, 18, 5, C.duvar, 0, 2); c.restore();
}
function sayiKarti(K, el, u) {   // gizli sayı kartı; u: 0 arka yüz → 1 ön yüz (dikey eksende döner)
  const c = K.ctx, sx = Math.max(0.05, Math.abs(Math.cos(Math.PI * u)));
  c.save(); c.translate(el[0], el[1] - 100); c.scale(1.2 * sx, 1.2);
  K.rect(-58, -76, 116, 152, C.krem, 6, 12);
  if (u > 0.5) { K.text('6', 0, 34, 108, C.koyu, 900); K.rect(-24, 48, 48, 8, C.koyu, 0, 4); } else K.rect(-42, -60, 84, 120, C.ortu, 5, 8);
  c.restore();
}

// ——— zaman ———
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const S = { T, tl, ep, cd, cd0, son: T('d6>') + 0.095, buldum: T('d3') };
  S.p3 = T('c1:3') + 0.02; S.p4 = T('c1:4') + 0.04;            // Necmi Bey düzeni kurar
  S.dokun = T('d1:7') + 0.06;                                   // Defne Hanım 2'yi söndürür
  S.ters = T('c2:10') + 0.3;                                    // Necmi Bey sekizini tersine çevirir
  S.hDur = 0.3; S.hCik = T('h1>') - 0.12;                      // Hikmet Bey kapı önünde durur; "yok!"tan sonra çıkar
  S.hGir = S.ters + 0.3; S.hGirBit = S.hGir + (1280 - XH) / 640;
  S.dAdim = T('c1:5') - 0.02; S.dCik = T('d1>') + 0.1; S.dGir = T('c4:5') - 0.25;
  S.kartT0 = T('c1:7') - 0.1; S.kartT1 = T('d1:5') - 0.52; S.kartDon = T('c1:14') - 0.34;
  S.kum = T('c2:2') - 0.05;
  // planlar
  S.pMasa = T('c0:1') - 0.05; S.pIki = T('c1:5') - 0.1; S.pDokun = T('d1:5') - 0.1; S.pNec = T('c2:5') - 0.1; S.pCevir = T('c2:10') - 0.12;
  S.pHik = T('h2:3') - 0.1; S.pBak = T('h3') - 0.1; S.pNec3 = T('c3') - 0.1; S.pSoru = T('c4:5') - 0.1;
  return S;
}
const PLAN = [['kanca', () => 0], ['masa', S => S.pMasa], ['iki', S => S.pIki], ['dokun', S => S.pDokun], ['nec', S => S.pNec], ['cevir', S => S.pCevir], ['hik', S => S.pHik], ['bak', S => S.pBak], ['nec3', S => S.pNec3], ['soru', S => S.pSoru]];
const planOf = (t, S) => { let r = ['kanca', 0]; for (const [id, f] of PLAN) if (t >= f(S)) r = [id, f(S)]; return r; };
// kamera: [ölçek, lamba sırasının ekran merkezi x, lamba tabanının ekran y'si]. Sıra güvenli alanda kalsın diye |sx − 505| ≤ 415 − 275·ölçek.
const GENIS = { kanca: 1, hik: 1 };
const kam = (c, [z, sx, sy]) => { c.translate(sx, sy); c.scale(z, z); c.translate(-505, -LB); };

// ——— sahne ———
function sahne(K, t, S, id) {
  const { T, tl } = S, c = K.ctx, s = t - S.cd0, say = s >= 0, bul = t >= S.buldum - 0.05;
  const acik = Math.max(1 - W(t, S.hCik + 0.62, 0.25), pIn(t, S.hGir - 0.15, S.hGir + 0.75, 0.25, 0.3));
  const kx = oda(K, t, acik);

  // ——— Hikmet Bey: kare 0'da kapıya yürüyor; "bakmak yok"ta parmak sallar; çıkar; çevirmeden sonra girer ———
  let h = kisi(HK, XH, { expr: IF.sinsi }), hYuru = false, hYok = false; const hO = {}; let hIsr = null;
  if (t < S.hDur) { h = H.yuru(HK, t, { t0: -0.42, t1: S.hDur, x0: 700, x1: XHK, y: YER, s: BOY(HK), poz: { expr: IF.sinsi } }); hYuru = true; }
  else if (t < S.hCik) {
    const par = ease.enter(seg(t, S.hDur + 0.05, 0.35)), sal = pIn(t, T('h1:2') - 0.08, S.hCik - 0.05, 0.12);
    h = kisi(HK, XHK, { expr: mixE(IF.sinsi, IF.kas, sal), head: { look: [-0.6, 0.04], tilt: -3 * par } });
    hIsr = ['R', G(XHK, 104 + 20 * sal * Math.sin(TAU * (t - T('h1:2')) / 0.36), 1085)]; hO.R = [hIsr[1], par, 'B'];
  } else if (t < S.hGir) { if (t < S.hCik + 0.75) { h = H.yuru(HK, t, { t0: S.hCik, x0: XHK, x1: 1300, hiz: 520, y: YER, s: BOY(HK), poz: { expr: IF.sinsi } }); hYuru = true; } else hYok = true; }
  else if (t < S.hGirBit) { h = H.yuru(HK, t, { t0: S.hGir, x0: 1280, x1: XH, hiz: 640, y: YER, s: BOY(HK), poz: { expr: IF.emin } }); hYuru = true; }
  if (!hYuru && !hYok && t >= S.hGirBit) H.yanAdim(h, t, { t0: T('h3') + 0.45, x0: XH, x1: XH - 34, adim: 2, sure: 0.4, ara: 0.3 });
  // ——— Defne Hanım: Necmi Bey'e yaklaşır, 2'ye dokunur, soldan çıkar; Hikmet Bey sayıyı söyledikten sonra döner ———
  let d = kisi(DF, t >= S.dGir ? XD3 : XD, { expr: IF.tebessum }), dYuru = false, dYok = false; const dO = {}; let dIsr = null;
  if (t >= S.dAdim && t < S.dCik) H.yanAdim(d, t, { t0: S.dAdim, x0: XD, x1: XD2, adim: 1, sure: 0.4 });
  if (t >= S.dCik && t < S.dGir) { if (t < S.dCik + (XD2 - DIS) / 640) { d = H.yuru(DF, t, { t0: S.dCik, x0: XD2, x1: DIS, hiz: 640, y: YER, s: BOY(DF), poz: { expr: IF.tebessum } }); dYuru = true; } else dYok = true; }
  else if (t >= S.dGir && t < S.dGir + (XD3 - DIS) / 620) { d = H.yuru(DF, t, { t0: S.dGir, x0: DIS, x1: XD3, hiz: 620, y: YER, s: BOY(DF), poz: { expr: IF.tebessum } }); dYuru = true; }
  // ——— Necmi Bey ———
  const sA = t - S.cd0, nx = sA > 0 && t < S.buldum - 0.05 ? iz([[0, XN], [S.cd0 + 0.35, XN - 62, 0.7], [S.cd0 + 1.75, XN - 8, 0.9], [S.cd0 + 4.3, XN, 0.6]], t) : XN;
  const n = kisi(NC, nx, { expr: IF.merak }), nO = {}; let nIsr = [];
  const hB = H.eklem(HK, kisi(HK, h.x, {}), 'head'), dB = H.eklem(DF, kisi(DF, d.x, {}), 'head'), nB = H.eklem(NC, n, 'head'), LAMB = [505, LB - 90], KAMERA = [0, 0.02];
  if (!hYuru) h.head.look = h.head.look[0] ? h.head.look : bak(hB, nB); if (!dYuru) d.head.look = bak(dB, nB); n.head.look = [...KAMERA];

  if (id === 'kanca') {   // Necmi Bey ve Defne Hanım, çıkan Hikmet Bey'i izler
    n.head.look = bak(nB, hB); n.expr = IF.rahat; d.head.look = bak(dB, hB, 520); d.expr = IF.tebessum;
    H.onayla(n, t, T('h1>') - 0.25, 1, 0.36);
  }
  if (id === 'masa') {   // "sıfırdan yediye": açık el sıranın üstünden geçer; sonra düzeni kurar: bir el 3'ü yakar, öbürü 4'ü söndürür
    const gez = pIn(t, S.pMasa + 0.02, T('c0>') + 0.1, 0.3), ac = ease.state(seg(t, T('c0:1') + 0.05, 2.1)); H.onayla(n, t, T('c0:6') - 0.05, 1, 0.36);
    const w3 = dokW(t, S.p3), w4 = dokW(t, S.p4);
    n.expr = IF.rahat; n.head.look = t < T('c1') - 0.1 ? [lerp(-0.4, 0.4, ac), 0.4] : t < S.p4 + 0.3 ? [0, 0.34] : [...KAMERA]; n.lean = 2 * gez;
    if (gez > 0.01) { nO.R = [[lerp(590, 760, ac), LB - LH - 50], gez, 'A']; nO.L = [[lerp(420, 250, ac), LB - LH - 50], gez, 'A']; }
    if (w3 > 0.01) nO.L = [elBas(3, t, S.p3), w3, 'B'];
    if (w4 > 0.01) nO.R = [elBas(4, t, S.p4), w4, 'B'];
    d.expr = IF.merak; d.head.look = bak(dB, [t < T('c1') ? lerp(300, 760, ac) : LX(3), LB - LH], 300);
  }
  const wK = pIn(t, S.kartT0, S.kartT1, 0.36, 0.3);   // gizli sayı kartı: yalnız 'iki' planında
  if (id === 'iki') {
    n.expr = IF.sinsi; n.head.look = bak(nB, dB); n.lean = -2;
    const kartYer = G(XN, 172, 1228);
    d.expr = t < T('d1') - 0.1 ? IF.merak : IF.emin; d.head.look = t < S.kartT0 + 0.1 ? bak(dB, nB) : t < T('d1') - 0.1 ? bak(dB, [kartYer[0], kartYer[1] - 90], 300) : [0.25, 0.02];
    H.onayla(d, t, T('c1:14') + 0.45, 1, 0.36);
    const bek = pIn(t, T('c1:10') - 0.1, S.kartDon, 0.35, 0.2), sal = bek * Math.sin(TAU * (t - T('c1:10')) / 0.9);   // "sıfırla yedi arasında": kartı oynatır, Defne Hanım uzanıp bakmaya çalışır
    d.lean = 3 * bek; d.head.tilt = 5 * bek + 3 * sal; n.head.tilt = -4 * bek;
    if (wK > 0.01) nO.R = [[lerp(XN + 90, kartYer[0] + 16 * sal, wK), lerp(1100, kartYer[1] - 22 * bek, wK)], wK, 'B'];
    const bir = pIn(t, T('d1:2') - 0.25, T('d1:4') + 0.55, 0.3);   // "bir lambaya": tek parmak
    if (bir > 0.01) { dO.L = [G(d.x, -128, 1235), bir, 'B']; if (bir > 0.5) dIsr = ['L', -1]; }
  }
  const wD = dokW(t, S.dokun);   // Defne Hanım 2 numaraya dokunur
  if (id === 'dokun') {
    n.expr = t < T('c2') ? IF.notr : IF.sinsi; n.head.look = t < T('d1>') ? bak(nB, tepe(2), 300) : [...KAMERA];
    if (!dYuru && !dYok) { d.expr = IF.dusun; d.head.look = t < S.dokun + 0.3 ? [0.25, 0.5] : [0.3, 0.05]; if (wD > 0.01) { dO.R = [elUst(2, t, S.dokun), wD, 'B']; if (wD > 0.8) dIsr = ['R', 1]; } }
  }
  let wU = W(t, S.kum, 0.35) * (1 - W(t, S.ters + 0.5, 0.4)); if (say && !bul) wU = pIn(s, 5.3, 7.7, 0.4); const bas = pIn(t, S.ters - 0.1, S.ters + 0.14, 0.08, 0.12);   // kumanda: "bozma"da çıkar, çevirdikten sonra iner
  if (wU > 0.01) nO.R = [[lerp(n.x + 90, G(n.x, 118, 0)[0], wU), lerp(1100, G(0, 0, 1250)[1], wU) + 8 * bas], wU, 'B'];
  if (id === 'nec') { n.expr = IF.sinsi; n.head.look = [...KAMERA]; n.head.tilt = 3 * Math.sin((t - S.pNec) * 2.2); H.onayla(n, t, T('c2:6'), 1, 0.4); }
  if (id === 'cevir') {
    n.expr = t < S.ters ? IF.sinsi : IF.gulus; n.head.look = t < S.ters - 0.15 ? [0.25, 0.3] : t < S.hGir + 0.1 ? bak(nB, LAMB, 300) : bak(nB, hB);
    if (!hYuru) { h.expr = IF.emin; h.head.look = bak(hB, nB); }
  }
  if (!hYuru && !hYok && t >= T('h2') && t < S.pBak) {   // "Başta lambalar nasıldı…": açık el sıranın üstünde gezer, sonra iner
    const w = pIn(t, T('h2') + 0.05, T('h2:7') + 0.3, 0.3, 0.35), g = Math.sin(TAU * (t - T('h2')) / 1.7);
    hO.L = [G(h.x, -165 - 34 * g, 1296 + 8 * g), w, 'A']; n.head.tilt = 3 * g;
  }
  if (id === 'hik') {   // "bilmiyorum": iki avuç açılır, omuz silker
    const bil = pIn(t, T('h2:10') - 0.15, S.pBak + 0.3, 0.3);
    h.expr = mixE(IF.emin, IF.sinsi, W(t, T('h2:7'), 0.4)); h.head.look = t > T('h2:7') - 0.1 && t < T('h2:10') ? bak(hB, nB) : [-0.12, 0.02]; h.head.tilt = 4 * bil;
    H.omuzSilk(h, t, T('h2:10') - 0.12, 0.7);
    H.onayla(h, t, T('h2:5'), 1, 0.36);
    n.expr = IF.merak; n.head.look = bak(nB, hB);
  }
  if (id === 'bak') {   // "Yalnızca lambalara bakıyorum": bakış sırayı baştan sona tarar; "Gizli sayı altı"da kameraya döner
    const u = ease.state(seg(t, T('h3') + 0.1, Math.max(0.6, T('h3:3') - T('h3') - 0.3))), son = W(t, T('h3:3') - 0.12, 0.25);
    h.expr = mixE(IF.dusun, IF.emin, son); h.head.look = [lerp(lerp(-0.8, -0.1, u), 0, son), lerp(0.5, 0.02, son)]; h.lean = -3 * (1 - son); H.onayla(h, t, T('h3:5') + 0.05, 1, 0.4);
    // şaşkınlık anı (≈ 1 sn, sözsüz): Necmi Bey lambalara bakar, geri çekilir, Hikmet Bey'e döner; Hikmet Bey gülümseyerek ona bakar
    const A = T('h3>') - 0.1, sas = W(t, A, 0.25), lam = pIn(t, A + 0.05, A + 0.85, 0.2), nh = bak(nB, hB);
    n.expr = mixE(IF.merak, IF.aydi, sas); n.head.look = [lerp(nh[0], -0.15, lam), lerp(nh[1], 0.5, lam)]; n.x = XN - 34 * sas; n.lean = -7 * sas + 9 * lam; n.head.tilt = -5 * W(t, A + 0.85, 0.25);
    for (const [sd, m] of [['R', 1], ['L', -1]]) nO[sd] = [G(n.x, m * 128, 1268 - 10 * lam), sas, 'A'];   // iki el göğüs hizasına kalkar
    if (t > A + 0.35) { h.expr = mixE(IF.emin, IF.sinsi, W(t, A + 0.35, 0.3)); h.head.look = [lerp(0, -0.55, W(t, A + 0.6, 0.3)), 0.03]; h.head.tilt = 4 * W(t, A + 0.6, 0.3); }
  }
  if (id === 'nec3') {   // "Doğru!": baş sallar; "dışarıdaydı: görmedi, duymadı": eliyle kapıyı gösterir, başını iki yana sallar
    n.expr = mixE(IF.aydi, IF.merak, W(t, T('c4'), 0.4)); n.head.look = [...KAMERA]; H.onayla(n, t, T('c3') + 0.04, 1, 0.34);
    h.expr = IF.sinsi; h.head.look = t < T('c4') + 0.6 ? bak(hB, nB) : [-0.1, 0.02];
    h.lean = -5 * pIn(t, T('c3') + 0.3, T('c3') + 1.0, 0.2, 0.25); H.onayla(h, t, T('c3') + 0.42, 1, 0.42);   // "Doğru!"ya küçük reverans
    const kp = pIn(t, T('c4') + 0.05, T('c4:4') + 0.45, 0.25, 0.3), sal = pIn(t, T('c4:3') - 0.08, T('c4:4') + 0.45, 0.12, 0.2);   // "dışarıdaydı": kapıyı gösterir; "görmedi, duymadı": baş iki yana
    if (kp > 0.01) { nO.R = [G(XN, 170, 1238), kp, 'B']; n.head.look = [0.55 * kp, 0.02]; }
    n.head.tilt = 6 * sal * Math.sin(TAU * (t - T('c4:3')) / 0.55); n.lean = 3 * kp - 2 * sal;
  }
  if (id === 'soru' && !say) {   // Defne Hanım döner; Necmi Bey ikisine bakar, sonra sorar: iki avuç açık
    const sor = pIn(t, T('q1:3') - 0.2, S.cd0 + 0.4, 0.3), bk = iz([[0, 0], [T('c4:7') - 0.1, 0.7, 0.3], [T('q1') - 0.15, -0.7, 0.3], [T('q1:3') - 0.15, 0, 0.3]], t);
    n.expr = mixE(IF.merak, IF.kas, sor); n.head.look = [bk, 0.02]; n.head.tilt = 4 * bk + 4 * sor; n.lean = 3 * sor;
    H.omuzSilk(n, t, T('q1:3') - 0.15, S.cd0 - T('q1:3') + 0.2);
    h.expr = IF.sinsi; h.head.look = [-0.15, 0.02]; if (!dYuru) { d.expr = IF.tebessum; d.head.look = [0.2, 0.02]; H.onayla(d, t, T('c4:8') + 0.25, 1, 0.4); }
    H.onayla(h, t, T('c4:7') + 0.1, 1, 0.4); h.head.tilt = 4 * pIn(t, T('c4:7'), T('q1') + 0.3, 0.3); n.lean += 4 * pIn(t, T('c4:5') + 0.1, T('c4>') + 0.2, 0.3);
    H.omuzSilk(n, t, T('c4:7') - 0.05, 0.8);
  }
  if (say && !bul) {   // sayaç: Necmi Bey sıraya bakar, ikisine döner, omuz silker; öbür ikisi sırrı tutar
    const A = S.cd0, lx = iz([[0, 0], [A + 0.3, -0.7, 0.5], [A + 1.6, 0.7, 0.9], [A + 2.9, 0.8, 0.3], [A + 4.3, -0.8, 0.5], [A + 5.6, -0.45, 0.4], [A + 6.6, 0.5, 0.8], [A + 8.1, 0, 0.4]], t);
    const ly = iz([[0, 0.02], [A + 0.3, 0.5, 0.5], [A + 2.9, 0.0, 0.3], [A + 5.6, 0.5, 0.4], [A + 8.1, 0.02, 0.4]], t);
    const egil = pIn(s, 0.3, 2.7, 0.5) + pIn(s, 5.5, 7.6, 0.5), ac = pIn(s, 2.9, 4.1, 0.3) + pIn(s, 8.2, 9.8, 0.3);
    const kb = pIn(s, 5.6, 7.5, 0.35); n.head.look = [lerp(lx, 0.4, kb), lerp(ly, 0.42, kb)]; n.lean = 7 * egil * (1 - kb); n.head.tilt = 5 * Math.sin(s * 1.9) * (1 - ac) + 6 * ac;
    n.expr = mixE(mixE(IF.dusun, IF.dusun2, pIn(s, 4.4, 8.0, 0.5)), IF.kas, ac);
    H.omuzSilk(n, t, A + 2.9, 0.9);
    H.omuzSilk(n, t, A + 8.5, 0.7);
    h.expr = IF.sinsi; h.head.look = iz([[0, [-0.15, 0.02]], [A + 1.0, [-0.5, 0.4], 0.5], [A + 2.9, [-0.7, 0.03], 0.4], [A + 4.6, [0, 0.02], 0.5], [A + 6.4, [-0.55, 0.3], 0.5], [A + 8.3, [-0.6, 0.03], 0.4]], t);
    h.head.tilt = 3 * Math.sin(s * 1.4 + 1); H.omuzSilk(h, t, A + 3.2, 0.5); H.onayla(h, t, A + 8.9, 1, 0.5);
    d.expr = IF.tebessum; d.head.look = iz([[0, [0.2, 0.02]], [A + 1.4, [0.55, 0.35], 0.5], [A + 3.3, [0.8, 0.02], 0.4], [A + 4.5, [0.55, 0.03], 0.4], [A + 6.2, [0, 0.02], 0.5], [A + 8.0, [0.6, 0.05], 0.5]], t);
    d.head.tilt = 3 * Math.sin(s * 1.2 + 2); H.onayla(d, t, A + 6.3, 1, 0.5);
  }
  if (bul) { d.expr = IF.gulus; d.head.look = [0, -0.05]; d.y -= H.buldumHop(t, S.buldum, 40); n.expr = IF.merak; n.head.look = bak(nB, dB); }

  // ——— çizim: kişiler (ellerindekilerle) → masa ve lambalar → lambaya değen parmaklar ———
  const yok = L => L.map(q => q[0]).join('');
  let hc = null, dc = null;
  if (!hYok) {
    if (hIsr && hO.R[1] > 0.5) h.elYok = 'R';
    const ciz = () => { hc = H.oyna(K, t, tl, HK, h, hO); if (h.elYok) hc.isaret('R', [hc.handR[0] - 4, hc.handR[1] - 200]); };
    if (hYuru || h.x > 900) { c.save(); c.beginPath(); c.rect(-6000, -4000, 6000 + (h.x > KAPI.x0 - 40 ? kx : 9000), 9000); c.clip(); ciz(); c.restore(); } else ciz();
  }
  if (!dYok) { if (dIsr) d.elYok = dIsr[0]; dc = H.oyna(K, t, tl, DF, d, dO); if (dIsr && dIsr[1] < 0) dc.isaret('L', [dc.handL[0], dc.handL[1] - 200]); }
  if (nIsr.length) n.elYok = yok(nIsr);
  const nc = H.oyna(K, t, tl, NC, n, nO);
  const nEl = sd => sd === 'L' ? nc.handL : nc.handR;
  for (const q of nIsr) if (q[1] < 0) nc.isaret(q[0], [nEl(q[0])[0], nEl(q[0])[1] - 200]);
  if (id === 'iki' && wK > 0.01) { sayiKarti(K, nc.handR, W(t, S.kartDon, 0.28)); nc.tut('R'); }
  if (wU > 0.01 && id !== 'iki') { kumanda(K, nc.handR, bas); nc.tut('R'); }
  masa(K, t, S);
  for (const q of nIsr) if (q[1] > 0) nc.isaret(q[0], [nEl(q[0])[0], nEl(q[0])[1] + 200]);
  if (dc && dIsr && dIsr[1] > 0) dc.isaret('R', [dc.handR[0], dc.handR[1] + 200]);
}

// ——— ekran katmanı ———
function kart(K, s, t, a) {
  const c = K.ctx, u = 0.8 + 0.2 * spring(t - a, 320, 30); let b = 54; c.font = `800 ${b}px Rubik`; const w0 = c.measureText(s).width; if (w0 > 760) b = Math.max(44, Math.floor(b * 760 / w0));
  c.save(); c.translate(505, 335); c.scale(u, u); c.font = `800 ${b}px Rubik`; const w = c.measureText(s).width + 56;
  c.beginPath(); c.roundRect(-w / 2, -48, w, 96, 48); c.fillStyle = C.koyu; c.fill(); K.text(s, 0, b * 0.35, b, C.krem, 800); c.restore();
}
const BOLUK = { c0: [0, 3], c1: [0, 5, 10], d1: [0, 5], c2: [0, 5, 8, 10], h2: [0, 3, 7], h3: [0, 3], c4: [0, 5], q1: [0, 3] };   // altyazı parçaları: kelimenin anında değişir
function parca(q, t) {
  const BOL = BOLUK[q.line.id]; if (!BOL) return q; const w = q.line.words, kel = q.line.text.split(' '); let k = 0; while (k + 1 < BOL.length && t >= w[BOL[k + 1]].t0 - 0.04) k++;
  const a = k ? w[BOL[k]].t0 - 0.04 : q.line.t0 - 0.04, b = BOL[k + 1] ? w[BOL[k + 1]].t0 - 0.04 : Math.max(q.line.t1 + 0.3, a + 1.3); return { ...q, text: kel.slice(BOL[k], BOL[k + 1]).join(' '), age: t - a, left: b - t };
}
function tut(S, t) {   // "Çeviriyorum.": satırın son parçası kısa; ekranda en az 1,25 sn kalsın diye satır bittikten sonra da tutulur
  const L = S.tl.lines.find(l => l.id === 'c2'), a = L.words[10].t0 - 0.04; return t >= L.t1 && t < a + 1.3 ? { line: L, text: '', age: t - a, left: a + 1.3 - t } : null;
}
function altyazi(K, S, t) {
  let q = captionAt(S.tl, t) || tut(S, t); if (!q || t >= S.cd0) return; q = parca(q, t); const c = K.ctx, L = wrap(c, q.text, 62, 800, 800), u = 0.9 + 0.1 * spring(q.age, 320, 30);
  if (L.length > 2) console.error('altyazı 3 satır: ' + q.text);
  c.save(); c.translate(505, 1408 - (L.length - 1) * 74); c.scale(u, u); c.globalAlpha = clamp01(q.left / 0.1); c.font = '800 62px Rubik'; c.textAlign = 'center'; c.lineJoin = 'round';
  L.forEach((r, i) => { c.lineWidth = 20; c.strokeStyle = C.koyu; c.strokeText(r, 0, i * 74); c.fillStyle = RENK[q.line.who]; c.fillText(r, 0, i * 74); }); c.restore();
}
function sayac(K, t, S) {
  if (t < S.cd0 || t > S.cd) return; const c = K.ctx, dur = S.cd - S.cd0, left = S.cd - t, u = spring(t - S.cd0, 320, 30) * (1 - ease.exit(seg(t, S.cd - 0.25, 0.25))), son = left < 3, r = 44;
  c.save(); c.translate(505, 438); c.scale(u, u); const b = 1 + 0.1 * (1 - ease.enter(clamp01((1 - (left % 1)) / 0.35)));
  c.lineCap = 'butt'; K.circ(-222, 0, r + 6, C.koyu, 0); c.beginPath(); c.arc(-222, 0, r - 5, -Math.PI / 2, -Math.PI / 2 + TAU * left / dur); c.lineWidth = 11; c.strokeStyle = son ? '#FF7A52' : C.sari; c.stroke(); K.text(String(Math.ceil(left)), -222, 18 * b, 50 * b, C.krem, 900);
  c.font = '900 58px Rubik'; c.lineJoin = 'round'; c.lineWidth = 18; c.strokeStyle = C.koyu; c.strokeText('SEN DE DÜŞÜN', -148, 21); K.text('SEN DE DÜŞÜN', -148, 21, 58, C.sari, 900, 'left'); c.restore();
}
function kapanis(K, t, u, S) {   // takip kartı: aynı oda, lambalar son hâlinde; Hikmet Bey el sallar
  const c = K.ctx; c.save(); kam(c, [1 + 0.003 * u, 505, 1570]); oda(K, t, 0);
  const e = ease.enter(seg(u, 0.2, 0.5)), h = kisi(HK, XH, { expr: IF.gulus, head: { tilt: 4 * e, look: [-0.1, 0] } }), n = kisi(NC, XN, { expr: IF.tebessum, head: { look: [0, 0.02], tilt: -3 * e } }), d = kisi(DF, XD, { expr: IF.gulus, head: { look: [0.1, 0], tilt: 3 * e } });
  H.oyna(K, t, null, DF, d); H.oyna(K, t, null, NC, n); H.oyna(K, t, null, HK, h, { R: [G(XH, 108 + 12 * Math.sin(u * 7), lerp(1330, 1165, e)), 1, 'B'] });
  masa(K, t, S); c.restore();
  const a = 0.85 + 0.15 * spring(u + 0.12, 120, 24); c.save(); c.translate(505, 500); c.scale(a, a); c.beginPath(); c.roundRect(-385, -205, 770, 400, 40); c.fillStyle = C.koyu; c.fill(); K.text(K.up('Bilmece Mesaisi'), 0, -128, 44, C.sari, 900); K.text('Her gün', 0, -34, 88, C.krem, 900); K.text('yeni bilmece', 0, 56, 88, C.krem, 900); c.beginPath(); c.roundRect(-150, 92, 300, 78, 39); c.fillStyle = C.ortu; c.fill(); K.text('Takip et', 0, 148, 50, C.krem, 800); c.restore();
}
export function draw(K, t, ep, tl, S) {
  const c = K.ctx; if (t >= S.son) return kapanis(K, t, t - S.son, S);
  const [id, t0] = planOf(t, S);
  // geniş plan (0,88x): yalnız çıkış ve dönüş. Masa planı: sıra güvenli alanı doldurur; bütün film boyunca tek, çok yavaş doğrusal itme (1,00 → 1,03).
  const k = GENIS[id] ? [0.88 + 0.006 * (t - t0), 550, LB] : [1 + 0.03 * clamp01((t - S.pMasa) / (S.cd - S.pMasa)), 505, LB];
  c.save(); kam(c, k); sahne(K, t, S, id); c.restore();
  if (t >= S.cd0) { if (t < S.cd) kart(K, 'Gizli sayıyı nasıl biliyor?', t, S.cd0); }
  else if (t >= S.T('q1') - 0.04) kart(K, 'Gizli sayıyı nasıl biliyor?', t, S.T('q1') - 0.04);
  else if (t >= S.pNec3) kart(K, 'Hikmet Bey sayıyı bildi!', t, S.pNec3);
  else if (t >= S.pCevir && t < S.pNec3) kart(K, 'Hikmet Bey sayıyı bilecek mi?', t, S.pCevir);
  else if (t >= S.pIki && t < S.pCevir) kart(K, 'Dışarıda: görmüyor, duymuyor', t, S.pIki);
  else if (t < S.pIki) kart(K, 'Sekiz lamba, bir gizli sayı', t, -1);
  altyazi(K, S, t); sayac(K, t, S);
  if (globalThis.__dbg) H.guvenliAlan(K);
}
