// Bölüm 125 · KAYBOLAN ŞEY · v6 (29 Ara 2026, yeni tarz; storyboard: hikayeler/bolum_125_v6.md). Eski sürüm: arsiv/125_eski_2026-12-29/.
// Mesai sonu ofis, batan güneş. Yalnız Necmi Bey ve Defne Hanım. Film Necmi Bey'in sorusuyla kapanır; sayaç aynı sahnede sürer.
// GÖSTERME: "şşş", dudağa ya da kulağa giden parmak/el, sus levhası, kütüphane, ani susma, tıkırdayan saat yok. Boş eller boyun hizasını aşmaz;
// tek istisna Necmi Bey'in çay yudumu: bardağın ağzı dudağa gelir, tutan el çenenin altında kalır. Saatin saniye kolu tıkırdamaz, kesintisiz döner.
// GÖRSEL MANTIK: ofiste başka kimse ve ses kaynağı yok (telefon, radyo, kalabalık çizilmez); cevap öğrenilince sahne tutarlı kalır.
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import { kisi, IF, mixE, pIn, W, bak, TAU } from './parca.js';
import { captionAt, wrap } from './sahne.js';
const { lerp, seg, ease, clamp01, INK, spring, iz } = H;
const NC = 'necmi', DF = 'defne';
for (const k of ['hikmet', 'defne', 'necmi']) H.CARDS[k].yeni = true;   // yeni karakter çizimi (kadro2.js)

// Üç ana renk: kayısı duvar · gün batımı turuncusu · koyu erik (mobilya, kontur altı). Krem yalnız yazı ve porselen.
const C = { duvar: '#F3C47E', bant: '#E6AC62', gok: '#E7683A', gunes: '#FFE3A1', erik: '#472A36', erikA: '#6B4252', erikK: '#34202A', krem: '#FFF1D2', cay: '#A63A1E', koyu: '#1E1722' };
const RENK = { defne: '#FFC4AA', necmi: '#E6EDB4' };
const NX = 330, DX = 760, NS = 240, DS = 255, YER = 1700, MY = 1400, MO = 1500;   // masa üstü: arka kenar MY, ön kenar MO
const NB = [472, 1452], DB = [898, 1452], BK = 1.75;                                // bardakların masadaki yeri (taban ortası)
const SAAT = [560, 900, 56];
const kam = (c, z, x, y) => { c.translate(540, 960); c.scale(z, z); c.translate(-x, -y); };

// ——— nesneler ———
function bardak(K, [x, y], rot = 0, bos = false) {   // ince belli çay bardağı; (x, y) taban ortası
  const c = K.ctx; c.save(); c.translate(x, y); c.rotate(rot); c.scale(BK, BK);
  c.beginPath(); c.moveTo(-16, -60); c.quadraticCurveTo(-5, -36, -14, -3); c.lineTo(14, -3); c.quadraticCurveTo(5, -36, 16, -60); c.closePath(); K.fs(C.krem, 6 / BK);
  c.beginPath(); c.moveTo(-12.5, -46); c.quadraticCurveTo(-4, -34, -11, -7); c.lineTo(11, -7); c.quadraticCurveTo(4, -34, 12.5, -46); c.closePath(); if (!bos) { c.fillStyle = C.cay; c.fill(); } else { c.beginPath(); c.moveTo(-10.5, -9); c.lineTo(10.5, -9); c.lineWidth = 2.6; c.strokeStyle = C.cay; c.stroke(); } c.restore();
}
const tabak = (K, [x, y]) => K.ell(x, y + 2, 58, 12, C.krem, 5);
function ofis(K, t) {
  const c = K.ctx; c.fillStyle = C.duvar; c.fillRect(-900, -900, 2900, 3400); K.rect(-900, 1180, 2900, 500, C.bant, 6); K.rect(-900, 1680, 2900, 1400, C.erikA, 6); K.ell(550, 1830, 560, 84, C.gok, 6); for (const x of [NX, DX]) K.ell(x, YER + 6, 120, 16, C.erikK, 0);
  // pencere: batan güneş, şehir silueti, tek martı
  const [x, y, w, h] = [40, 560, 400, 500]; K.rect(x - 22, y - 22, w + 44, h + 44, C.erik, 6, 8);
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = C.gok; c.fillRect(x, y, w, h); K.circ(x + 118, y + 250 + t * 3.4, 66, C.gunes, 0);
  const mx = x - 40 + (t * 52 + 150) % 520, my = y + 96 + 14 * Math.sin(t * 1.1), kn = 13 * Math.sin(t * 7.5); c.beginPath(); c.moveTo(mx - 24, my - kn); c.quadraticCurveTo(mx - 10, my - 8, mx, my); c.quadraticCurveTo(mx + 10, my - 8, mx + 24, my - kn); c.lineWidth = 6; c.lineCap = 'round'; c.strokeStyle = C.erik; c.stroke();
  c.fillStyle = C.erik; c.beginPath(); c.moveTo(x, y + h); for (const [dx, dy] of [[0, 96], [58, 96], [58, 150], [112, 150], [112, 70], [150, 70], [150, 118], [214, 118], [236, 84], [258, 118], [300, 118], [300, 168], [352, 168], [352, 104], [400, 104], [400, 0]]) c.lineTo(x + dx, y + h - dy); c.closePath(); c.fill(); c.restore();
  K.rect(x, y, w, h, null, 6); K.line(x + w / 2, y, x + w / 2, y + h, 10, C.erik); K.line(x, y + 210, x + w, y + 210, 10, C.erik); K.rect(x - 40, y + h + 20, w + 80, 26, C.erikA, 6, 6);
  // duvar saati: 17.52; saniye kolu kesintisiz döner
  const [sx, sy, r] = SAAT, kol = (a, u, lw, col = INK) => K.line(sx, sy, sx + Math.sin(a) * r * u, sy - Math.cos(a) * r * u, lw, col); K.circ(sx, sy, r + 12, C.erik, 6); K.circ(sx, sy, r, C.krem, 5);
  for (let i = 0; i < 12; i++) { const a = TAU * i / 12; K.line(sx + Math.sin(a) * r * 0.8, sy - Math.cos(a) * r * 0.8, sx + Math.sin(a) * r * 0.9, sy - Math.cos(a) * r * 0.9, 5); }
  const dk = 52 + t / 60; kol(TAU * (17 + dk / 60) / 12, 0.5, 10); kol(TAU * dk / 60, 0.74, 7); kol(TAU * (t + 8) / 60, 0.82, 4, C.gok); K.circ(sx, sy, 7, INK, 0);
  // raf: dört klasör, bir saksı
  K.rect(690, 838, 360, 22, C.erikA, 6, 4); [[712, 150, C.erik], [768, 128, C.gok], [824, 150, C.krem], [880, 112, C.erik]].forEach(([bx, bh, f]) => K.rect(bx, 838 - bh, 48, bh, f, 6, 4));
  K.poly([[958, 838], [1022, 838], [1012, 778], [968, 778]], C.gok, 6); for (const [a, l] of [[-0.5, 78], [0, 96], [0.5, 78]]) { c.beginPath(); c.ellipse(990 + Math.sin(a) * l * 0.55, 778 - Math.cos(a) * l * 0.55, 15, l * 0.5, a, 0, TAU); K.fs(C.erikA, 6); }
}
function masa(K) { K.ell(550, 1800, 470, 22, C.erikK, 0); for (const x of [128, 936]) K.rect(x, MO + 40, 36, 262, C.erik, 6, 4); K.rect(110, MO, 880, 84, C.erik, 6, 6); K.poly([[136, MY], [964, MY], [1000, MO], [100, MO]], '#8A5568', 6); }

// ——— zaman ———
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  return { T, tl, ep, cd, cd0, son: T('d6>') + 0.095, buldum: T('d3'), p2: T('n2') - 0.04, p3: T('n2>') + 0.3, p4: T('n4') - 0.04, p5: T('d2') - 0.04, p6: T('n3') - 0.04, p7: T('q1') - 0.9 };
}
const planOf = (t, S) => t < S.p2 ? ['kanca', 0] : t < S.p3 ? ['iki', S.p2] : t < S.p4 ? ['def1', S.p3] : t < S.p5 ? ['iki2', S.p4] : t < S.p6 ? ['def2', S.p5] : t < S.p7 ? ['nec', S.p6] : ['son', S.p7];
const KAM = { kanca: q => [1.42 + 0.022 * q, 412, 1335], iki: q => [1.2 + 0.012 * q, 548, 1245], def1: q => [1.55 + 0.02 * q, 750, 1300], iki2: q => [1.25 + 0.014 * q, 548, 1240], def2: q => [1.68 + 0.018 * q, 744, 1285], nec: q => [1.55 + 0.018 * q, 350, 1338], son: q => [1.2 + 0.003 * q, 548, 1210] };
const hayir = (p, t, t0, n = 2, d = 0.3) => { const u = (t - t0) / d; if (u > 0 && u < n) p.head.look[0] += 0.4 * Math.sin(TAU * u) * Math.sin(Math.PI * u / n); };

// ——— sahne ———
function sahne(K, t, S, id) {
  const { T, tl } = S, s = t - S.cd0, say = s >= 0, bul = t >= S.buldum - 0.05;
  ofis(K, t);
  const n = kisi(NC, NX, { y: YER, s: NS, expr: IF.rahat }), d = kisi(DF, DX, { y: YER, s: DS, expr: IF.merak });
  const nh = H.eklem(NC, n, 'head'), dh = H.eklem(DF, d, 'head'), nD = bak(nh, dh), dN = bak(dh, nh), nO = {}, dO = {};
  n.head.look = [...nD]; d.head.look = [...dN];
  let nTut = 0, nIsr = null, nBar = [...NB], nRot = 0, dTut = 0, dBar = [...DB], dYel = 0, dRot = 0;

  // ——— Necmi Bey ———
  if (id === 'kanca') {   // kare 0: bardak inerken; 0,28'de masaya değer, el bırakır, parmak kalkar
    const u = ease.state(seg(t, -0.3, 0.58)), bir = W(t, 0.5, 0.3), par = ease.enter(seg(t, 0.62, 0.4));
    nBar = [NB[0], lerp(NB[1] - 150, NB[1], u)]; nTut = 1 - bir; n.expr = mixE(IF.rahat, IF.sinsi, par); n.head.look = [0.12 - 0.12 * par, lerp(0.3, 0.03, par)]; n.lean = 2.5 * par;
    const v = 12 * H.nabiz(t, T('n1:2') + 0.05, 0.4); nIsr = [par, [NX + 236, 1354 - v]];
    nO.R = [H.yay([nBar[0] + 14, nBar[1] - 52], nIsr[1], par, 30), 1, 'B'];
  }
  if (id === 'iki') {   // "Nedir?": avuç Defne Hanım'a açılır
    const a = pIn(t, T('n2:4') - 0.3, S.p3 + 1, 0.3); n.expr = mixE(IF.sinsi, IF.merak, a); n.lean = 3 + 3 * a; n.head.tilt = 4 * a; nO.R = [[NX + 214, 1352 - 22 * a], ease.enter(seg(t, T('n2') + 0.1, 0.4)), 'B'];
    const dd = W(t, T('n2>') + 0.02, 0.28); d.expr = mixE(mixE(IF.merak, IF.dikkat, W(t, T('n2:3'), 0.4)), IF.dusun, dd); d.head.tilt = -3 * W(t, T('n2:1'), 0.5) + 9 * dd; d.head.look = [lerp(dN[0], 0.34, dd), lerp(dN[1], -0.44, dd)];
  }
  if (id === 'iki2') {   // "Değil!": baş iki yana; Defne Hanım yeniden düşünür
    hayir(n, t, T('n4') - 0.06, 2, 0.3); n.expr = IF.sinsi; n.lean = 2;
    const g = W(t, T('n4') + 0.45, 0.35), bul2 = W(t, S.p5 - 0.22, 0.2); d.expr = mixE(mixE(IF.rahat, IF.dusun, g), IF.aydi, bul2); d.head.look = [lerp(dN[0], 0.22, g * (1 - bul2)), lerp(dN[1], -0.42, g * (1 - bul2))]; d.head.tilt = 5 * g * (1 - bul2);
  }
  if (id === 'nec') {   // "demedim": parmak iki yana; "dedim": parmak öne iner
    const q = t - S.p6, par = ease.enter(seg(q, 0.05, 0.35)), sal = pIn(t, T('n3:1') - 0.1, T('n3:2'), 0.12), vur = H.nabiz(t, T('n3:4') + 0.02, 0.4);
    n.expr = IF.emin; n.head.look = [0.42, 0.03]; hayir(n, t, T('n3:1') - 0.08, 2, 0.3); n.lean = 3 + 2 * vur;
    nIsr = [par, [NX + 238 + 26 * sal * Math.sin(TAU * (t - T('n3:1')) / 0.3), 1352 + 34 * vur]]; nO.R = [nIsr[1], par, 'B'];
  }
  if (id === 'son' && !say) {   // saate bakar, sırıtır; sonra sorar
    const q = t - S.p7, sb = pIn(t, S.p7 + 0.04, T('q1:2') - 0.12, 0.26, 0.3), sor = pIn(t, T('q1:4') - 0.25, S.cd0 + 0.5, 0.3);
    n.head.look = [lerp(nD[0], 0.85, sb), lerp(nD[1], -0.5, sb)]; n.expr = mixE(IF.sinsi, IF.merak, sor); n.lean = 5 * sor + 7 * sb; n.head.tilt = 5 * sor + 13 * sb;
    if (sb > sor) { nIsr = [sb, [NX + 168, 1346 - 6 * Math.sin(q * 6)], SAAT]; nO.R = [nIsr[1], sb, 'B']; }
    else for (const [sd, m] of [['R', 1], ['L', -1]]) nO[sd] = [[NX + m * 176 + 20, 1368 - 8 * Math.sin(q * 5) * sor], sor, 'B'];
    const ds = pIn(t, S.p7 + 0.45, T('q1:2') + 0.1, 0.3), dsh = bak(dh, SAAT), kz = 1 - W(t, S.p7 + 0.5, 0.4); d.head.look = [lerp(dN[0], dsh[0], ds), lerp(dN[1], dsh[1], ds)];
    d.expr = mixE(mixE(IF.rahat, IF.kas, kz), IF.dusun, W(t, T('q1:4'), 0.4)); d.head.tilt = -4 * W(t, T('q1:4'), 0.5);
  }
  if (say && !bul) {   // sayaç: iki yudum, arada saate ve Defne Hanım'a bakar
    const al = W(s, 0.45, 0.4) * (1 - W(s, 8.05, 0.3)), yud = pIn(s, 1.0, 2.5, 0.5, 0.45) + pIn(s, 5.6, 7.0, 0.5, 0.45), gog = al * (1 - yud) * W(s, 0.9, 0.5) * (1 - W(s, 7.4, 0.55));
    const el = [lerp(lerp(NB[0] + 14, NX + 118, gog), NX + 36, yud), lerp(lerp(NB[1] - 52, 1346, gog), 1318, yud)];
    nTut = al; nRot = -0.3 * yud; nO.R = [el, W(s, 0.25, 0.3) * (1 - W(s, 8.2, 0.4)), 'B'];
    const sh = bak(nh, SAAT), sb = pIn(s, 3.1, 4.5, 0.35), son = W(s, 8.4, 0.4); n.head.look = [lerp(nD[0], sh[0], sb) * (1 - 0.8 * yud), lerp(nD[1], sh[1], sb) - 0.14 * yud]; n.head.tilt = -4 * yud + 5 * son;
    n.expr = yud > 0.5 ? IF.rahat : mixE(IF.sinsi, IF.merak, son); n.lean = 4 * son; H.onayla(n, t, S.cd0 + 4.7, 1, 0.5); H.omuzSilk(n, t, S.cd0 + 8.6, 0.6);
  }
  // ——— Defne Hanım ———
  if (id === 'def1') {   // "Sır.": kesin; "Söyleyince…": sol avuç göğüs altında açılır
    const a = pIn(t, T('d1:1') - 0.2, T('d1>') + 0.25, 0.3); const dus = pIn(t, S.p3 - 0.2, T('d1') - 0.2, 0.25, 0.2); d.expr = mixE(mixE(IF.emin, IF.tebessum, W(t, T('d1>'), 0.3)), IF.dusun, dus); d.head.look = [lerp(-0.38, 0.34, dus), lerp(0.02, -0.44, dus)]; d.head.tilt = 6 * dus; H.onayla(d, t, T('d1') + 0.02, 1, 0.4);
    dO.L = [[DX - 160, 1376 - 22 * a], ease.enter(seg(t, T('d1') - 0.1, 0.3)), 'A']; d.head.tilt += -3 * a;
  }
  if (id === 'def2') {   // "uçar gider": göğüs altındaki el açılıp yana süzülür
    const a = pIn(t, T('d2:1') - 0.2, T('d2>') + 0.3, 0.3), uc = ease.enter(seg(t, T('d2:2') - 0.08, 0.7)); dYel = a * uc;
    d.expr = mixE(IF.aydi, IF.emin, W(t, T('d2:1'), 0.4)); d.head.look = [-0.36 - 0.12 * uc, 0.02 - 0.1 * uc]; d.head.tilt = -4 * uc;
    dO.L = [[DX - 150 - 64 * uc, 1378 - 14 * a - 30 * uc], ease.enter(seg(t, S.p5 + 0.05, 0.3)), 'A'];
  }
  if (say && !bul) {   // sayaç: bakış gezer, bardağını alıp bırakır, eli göğüs altında yarım kalkar
    d.head.look = iz([[0, dN], [S.cd0 + 0.5, [0.25, -0.42], 0.4], [S.cd0 + 2.1, [-0.3, -0.36], 0.45], [S.cd0 + 3.9, [0.3, 0.5], 0.4], [S.cd0 + 5.3, dN, 0.4], [S.cd0 + 6.7, [0.1, -0.44], 0.45], [S.cd0 + 8.2, [0.5, -0.08], 0.4], [S.cd0 + 9.2, [-0.2, -0.4], 0.4]], t);
    d.head.tilt = iz([[0, -4], [S.cd0 + 0.5, 5, 0.5], [S.cd0 + 2.1, -6, 0.5], [S.cd0 + 3.5, 0, 0.4], [S.cd0 + 5.3, -5, 0.4], [S.cd0 + 6.7, 6, 0.5], [S.cd0 + 8.2, -3, 0.4], [S.cd0 + 9.2, 5, 0.4]], t);
    const kis = pIn(s, 5.3, 6.6, 0.3); d.expr = mixE(mixE(IF.dusun, IF.dusun2, pIn(s, 2.1, 5.2, 0.4) + W(s, 8.2, 0.4)), IF.kas, kis);
    const al = W(s, 3.45, 0.35) * (1 - W(s, 7.75, 0.3)), kal = al * W(s, 3.8, 0.5) * (1 - W(s, 7.2, 0.5)); dTut = al; dRot = 0.5 * kal * pIn(s, 4.3, 6.6, 0.4);
    dO.R = [[lerp(DB[0] + 14, DX + 84, kal), lerp(DB[1] - 52, 1352, kal)], W(s, 3.2, 0.3) * (1 - W(s, 7.95, 0.4)), 'A'];
    const yar = pIn(s, 0.9, 2.3, 0.35) + pIn(s, 8.5, 9.7, 0.35); dO.L = [[DX - 160, 1380 - 12 * Math.sin(s * 5)], yar, 'A'];
  }
  if (bul) { d.expr = IF.gulus; d.head.look = [0, -0.05]; d.y -= H.buldumHop(t, S.buldum, 40); n.expr = IF.merak; }

  // ——— çizim: karakterler → masa → bardaklar → tutan eller ———
  const necVar = !/^def/.test(id), defVar = id !== 'kanca' && id !== 'nec';
  let nc, dc;
  if (necVar) { if (nIsr && nIsr[0] > 0.5) n.elYok = 'R'; nc = H.oyna(K, t, tl, NC, n, nO); }
  if (defVar) { if (dYel > 0.05) d.elYok = 'L'; dc = H.oyna(K, t, tl, DF, d, dO); }
  masa(K); tabak(K, NB); tabak(K, DB);
  if (nc && nTut > 0.5) nBar = [nc.handR[0] - 14 * Math.cos(nRot) + 52 * Math.sin(nRot), nc.handR[1] + 52 * Math.cos(nRot) + 14 * Math.sin(nRot)];
  if (dc && dTut > 0.5) dBar = [dc.handR[0] - 14 * Math.cos(dRot) + 52 * Math.sin(dRot), dc.handR[1] + 52 * Math.cos(dRot) + 14 * Math.sin(dRot)];
  const masada = (b, o) => Math.abs(b[0] - o[0]) < 2 && Math.abs(b[1] - o[1]) < 2;
  if (masada(dBar, DB) || dc) bardak(K, dBar, dRot, true);   // Defne Hanım'ın bardağı boş: "çaylar benden" iddiasının karşılığı
  if (dc && dTut > 0.5) dc.tut('R');
  bardak(K, nBar, nRot); if (masada(nBar, NB)) H.buhar(K, nBar[0], nBar[1] - 112, t + 0.7, { k: 0.55, n: 2, ara: 16, boy: 80, renk: C.krem });
  if (nc && nTut > 0.5) nc.tut('R');
  if (nc && nIsr && nIsr[0] > 0.5) nc.isaret('R', nIsr[2] || [nc.handR[0] - 4, nc.handR[1] - 200]);
  if (dc && dYel > 0.05) dc.parmak('L', 4 * dYel, { yon: -Math.PI / 2 - 0.75, ac: 0.4, toplam: 4 });
}

// ——— ekran katmanı ———
function kart(K, s, t, a) {
  const c = K.ctx, u = 0.8 + 0.2 * spring(t - a, 320, 30); let b = 54; c.font = `800 ${b}px Rubik`; const w0 = c.measureText(s).width; if (w0 > 770) b = Math.max(44, Math.floor(b * 770 / w0));
  c.save(); c.translate(505, 335); c.scale(u, u); c.font = `800 ${b}px Rubik`; const w = c.measureText(s).width + 56;
  c.beginPath(); c.roundRect(-w / 2, -48, w, 96, 48); c.fillStyle = C.koyu; c.fill(); K.text(s, 0, b * 0.35, b, C.krem, 800); c.restore();
}
const BOLUK = { n2: [0, 4], n3: [0, 2], q1: [0, 4] };   // altyazı parçaları: kelimenin anında değişir
function parca(q, t) {
  const BOL = BOLUK[q.line.id]; if (!BOL) return q; const w = q.line.words, kel = q.line.text.split(' '); let k = 0; while (k + 1 < BOL.length && t >= w[BOL[k + 1]].t0 - 0.04) k++;
  const a = k ? w[BOL[k]].t0 - 0.04 : q.line.t0 - 0.04, b = BOL[k + 1] ? w[BOL[k + 1]].t0 - 0.04 : q.line.t1 + 0.3; return { ...q, text: kel.slice(BOL[k], BOL[k + 1]).join(' '), age: t - a, left: b - t };
}
function altyazi(K, S, t) {
  let q = captionAt(S.tl, t); if (!q || t >= S.cd0) return; q = parca(q, t); const c = K.ctx, L = wrap(c, q.text, 62, 800, 800), u = 0.9 + 0.1 * spring(q.age, 320, 30);
  c.save(); c.translate(505, 1408 - (L.length - 1) * 74); c.scale(u, u); c.globalAlpha = clamp01(q.left / 0.1); c.font = '800 62px Rubik'; c.textAlign = 'center'; c.lineJoin = 'round';
  L.forEach((r, i) => { c.lineWidth = 20; c.strokeStyle = C.koyu; c.strokeText(r, 0, i * 74); c.fillStyle = RENK[q.line.who]; c.fillText(r, 0, i * 74); }); c.restore();
}
function sayac(K, t, S) {
  if (t < S.cd0 || t > S.cd) return; const c = K.ctx, dur = S.cd - S.cd0, left = S.cd - t, u = spring(t - S.cd0, 320, 30) * (1 - ease.exit(seg(t, S.cd - 0.25, 0.25))), son = left < 3, r = 44;
  c.save(); c.translate(505, 438); c.scale(u, u); const b = 1 + 0.1 * (1 - ease.enter(clamp01((1 - (left % 1)) / 0.35)));
  c.lineCap = 'butt'; K.circ(-222, 0, r + 6, C.koyu, 0); c.beginPath(); c.arc(-222, 0, r - 5, -Math.PI / 2, -Math.PI / 2 + TAU * left / dur); c.lineWidth = 11; c.strokeStyle = son ? '#FF7A52' : C.gunes; c.stroke(); K.text(String(Math.ceil(left)), -222, 18 * b, 50 * b, C.krem, 900);
  c.font = '900 58px Rubik'; c.lineJoin = 'round'; c.lineWidth = 18; c.strokeStyle = C.koyu; c.strokeText('SEN DE DÜŞÜN', -148, 21); K.text('SEN DE DÜŞÜN', -148, 21, 58, C.gunes, 900, 'left'); c.restore();
}
function kapanis(K, t, u) {   // takip kartı: aynı ofis; Necmi Bey bardağını kaldırır
  const c = K.ctx; c.save(); kam(c, 1.1 + 0.012 * u, 548, 1040); ofis(K, t);
  const e = ease.enter(seg(u, 0.2, 0.5)), n = kisi(NC, NX, { y: YER, s: NS, expr: IF.gulus, head: { tilt: 4 * e, look: [0.1, 0] } }), d = kisi(DF, DX, { y: YER, s: DS, expr: IF.tebessum, head: { tilt: -3 * e, look: [-0.25, 0.02] } });
  const nc = H.oyna(K, t, null, NC, n, { R: [[NX + 150, lerp(1400, 1336, e) - 6 * Math.sin(u * 5)], 1, 'B'] }); H.oyna(K, t, null, DF, d);
  masa(K); tabak(K, NB); tabak(K, DB); bardak(K, DB, 0, true); bardak(K, [nc.handR[0] - 14, nc.handR[1] + 52]); nc.tut('R'); c.restore();
  const a = 0.85 + 0.15 * spring(u + 0.12, 120, 24); c.save(); c.translate(505, 500); c.scale(a, a); c.beginPath(); c.roundRect(-385, -205, 770, 400, 40); c.fillStyle = C.koyu; c.fill(); K.text(K.up('Bilmece Mesaisi'), 0, -128, 44, C.gunes, 900); K.text('Her gün', 0, -34, 88, C.krem, 900); K.text('yeni bilmece', 0, 56, 88, C.krem, 900); c.beginPath(); c.roundRect(-150, 92, 300, 78, 39); c.fillStyle = C.gok; c.fill(); K.text('Takip et', 0, 148, 50, C.krem, 800); c.restore();
}
export function draw(K, t, ep, tl, S) {
  const c = K.ctx; if (t >= S.son) return kapanis(K, t, t - S.son);
  const [id, t0] = planOf(t, S); c.save(); kam(c, ...KAM[id](t - t0)); sahne(K, t, S, id); c.restore();
  const k1 = S.T('n4>') + 0.2;
  if (t >= S.cd0) { if (t < S.cd) kart(K, 'Adını söyleyince kaybolan şey ne?', t, S.cd0); } else if (t >= S.p7) kart(K, 'Sır değil. Rüya değil.', t, S.p7); else if (t >= k1 && t < S.p6) kart(K, 'Sır değil.', t, k1);
  altyazi(K, S, t); sayac(K, t, S);
}
