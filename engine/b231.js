// Bölüm 231 · TUHAF ZARLAR · v6 (29 Ara 2026, yeni tarz; storyboard: hikayeler/bolum_231_v6.md). Eski sürüm: arsiv/231_eski_2026-12-29/.
// Oyun atölyesi. Masanın arkasında ayakta üç kişi (önden): Hikmet Bey solda (sol elinde kurallar kitapçığı, sağ elinde iki normal zar),
// Defne Hanım ortada, Necmi Bey sağda. Film Necmi Bey'in bez keseyi iki eliyle uzatmasıyla açılır; Hikmet Bey "Durun." deyip masadaki normal zarları alır; Hikmet Bey'in sorusuyla kapanır, sayaç aynı masada sürer.
// GÖSTERME: yeni zarların hiçbir yüzü (zarlar hiçbir karede keseden çıkmaz, kesenin ağzı açılmaz; kese yalnız şişkinlikleriyle görünür),
//   toplam tablosu, dağılım grafiği, renkli zar, rakam. Sayaç rakamsızdır. Kumar/bahis yok: para, fiş yok.
// GÖRSEL MANTIK: normal zarlar sıradan beyaz zardır (yüzler 1–6; görünmeleri şartın kendisidir). Atılan zarların üst yüzleri 2 ve 3, kırmızı piyon
//   beş hücre ilerler (yalnız toplam). Önden görünen yüzler 3 ve 1 (üst yüzlere komşu). Nesneler planlar arasında aynı yerde kalır.
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import { kisi, IF, mixE, pIn, W, bak, kar, TAU } from './parca.js';
import { captionAt, wrap } from './sahne.js';
const { lerp, seg, ease, clamp01, INK, spring, iz } = H;
const HK = 'hikmet', DF = 'defne', NC = 'necmi';
for (const k of [HK, DF, NC]) H.CARDS[k].yeni = true;   // yeni karakter çizimi (kadro2.js)

// Üç ana renk: nane duvar · bordo masa · güneş sarısı aksan. Krem yalnız tahta, zar ve yazı.
const C = { duvar: '#BFDCCB', duvarK: '#B0D1BE', bant: '#86B49E', masaUst: '#9A4150', masaOn: '#7B2D3B', masaK: '#5E2130', tahta: '#F6EBCF', tahtaK: '#D9C9A3',
  koyu: '#2A141C', krem: '#FFF4DA', sari: '#F2C14E', mercan: '#E0604A', cam: '#4E9E97', cimen: '#A9CF8A', bez: '#D8B98A', bezK: '#A98B5C', ip: '#B5482A', cay: '#A8401F', kitap: '#2F6E8A', kitapK: '#25586F', zar: '#FFFBEF', zarK: '#E4DCC8', golge: '#6A2532' };
const RENK = { defne: '#FFC4AA', necmi: '#E6EDB4', hikmet: '#FFD67A' };
const kam = (c, z, x, y) => { c.translate(540, 960); c.scale(z, z); c.translate(-x, -y); };

// ——— ölçüler ———
const X = { hikmet: 200, defne: 470, necmi: 840 };
const MY0 = 1250, MY1 = 1400;                                   // masa üst yüzünün arka ve ön kenarı
const TB = { ax0: 215, ax1: 565, ay: 1262, ox0: 193, ox1: 587, oy: 1376 };
const tUV = (u, v) => [lerp(lerp(TB.ax0, TB.ox0, v), lerp(TB.ax1, TB.ox1, v), u), lerp(TB.ay, TB.oy, v)];
const HUCRE = [C.mercan, C.sari, C.cam, C.krem];
const arkaHucre = i => tUV((i + 0.5) / 8, 0.1);
const PIYON = ['#C8432F', '#2F6E8A', '#3E8A4F'], PIYON_UV = [null, [0.94, 0.5], [0.6, 0.9]];
const ZAR_UV = [[0.52, 0.42], [0.78, 0.74]], ZAR_YER = ZAR_UV.map(q => tUV(...q)), ZAR_ILK = [tUV(0.09, 0.78), tUV(0.28, 0.82)], ILK_ON = [6, 4], DUR = [318, 1085], ZAR_ON = [3, 1], ZAR_UST = [2, 3], ZS = 80, PK = 1.5;   // zarlar bilmecenin nesnesi: ekranda ≥ 90 px
const BARDAK = [[704, 1374], [930, 1352]];
const KS = 1.35, KY = 1175, KX0 = 740, KX1 = 650;                           // kesenin masadaki ağız düğümü: önce KX0'a konur, "atın!"da KX1'e itilir
const KITAP_EL = [150, 1176], KITAP_YER = [124, 1296], DF_ZAR = [402, 1150], DF_KESE = [452, 1112], KULAK = [640, 1000];

const KUTU = [[-70, 120, 250, '#E0604A'], [58, 84, 200, '#F2C14E'], [150, 130, 286, '#4E9E97'], [290, 96, 230, '#FFF4DA'], [394, 120, 270, '#F2C14E'], [524, 90, 210, '#E0604A'], [622, 132, 292, '#4E9E97'], [764, 104, 240, '#F2C14E'], [878, 120, 268, '#E0604A'], [1008, 96, 220, '#FFF4DA']];
// ——— mekân ve nesneler ———
function oda(K) {
  const c = K.ctx; c.fillStyle = C.duvar; c.fillRect(-900, -900, 2900, 2600); c.fillStyle = C.duvarK; for (let x = -870; x < 2000; x += 180) c.fillRect(x, -900, 80, 2000);
  K.rect(-900, 1085, 2900, 60, C.bant, 6);
}
function masa(K) {
  K.rect(-300, MY1 + 34, 1700, 900, C.masaOn, 6); K.rect(-260, 1596, 1620, 330, C.masaK, 6, 8);   // ön yüz: açık raf, oyun kutuları (yazısız)
  for (const [x, w, h, r] of KUTU) { K.rect(x, 1926 - h, w, h, r, 5, 6); K.rect(x + 12, 1926 - h + 22, w - 24, 20, C.krem, 0, 6); }
  K.rect(-300, 1926, 1700, 400, C.masaOn, 6);
  K.poly([[-120, MY0], [1200, MY0], [1260, MY1], [-180, MY1]], C.masaUst, 6); K.rect(-190, MY1, 1460, 36, C.masaOn, 6, 4);
}
function tahta(K) {
  const hc = (u0, u1, v0, v1, r) => K.poly([tUV(u0, v0), tUV(u1, v0), tUV(u1, v1), tUV(u0, v1)], r, 3);
  K.poly([[TB.ox0 - 4, TB.oy], [TB.ox1 + 4, TB.oy], [TB.ox1 + 4, TB.oy + 9], [TB.ox0 - 4, TB.oy + 9]], C.tahtaK, 4);
  K.poly([tUV(0, 0), tUV(1, 0), tUV(1, 1), tUV(0, 1)], C.tahta, 5);
  for (let i = 0; i < 8; i++) { hc(i / 8, (i + 1) / 8, 0.02, 0.2, HUCRE[i % 4]); hc(i / 8, (i + 1) / 8, 0.8, 0.98, HUCRE[(i + 2) % 4]); }
  for (const [u0, u1] of [[0, 0.125], [0.875, 1]]) for (let j = 0; j < 3; j++) hc(u0, u1, 0.2 + j * 0.2, 0.4 + j * 0.2, HUCRE[(j + 1) % 4]);
  K.poly([tUV(0.2, 0.3), tUV(0.8, 0.3), tUV(0.8, 0.7), tUV(0.2, 0.7)], C.cimen, 3);
}
function piyon(K, [x, y], renk, k = 1) {
  K.ell(x, y, 16 * k, 6 * k, renk, 3); K.poly([[x - 14 * k, y - 2 * k], [x + 14 * k, y - 2 * k], [x + 6 * k, y - 32 * k], [x - 6 * k, y - 32 * k]], renk, 3); K.circ(x, y - 40 * k, 11 * k, renk, 3);
}
const PIP = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
// Normal zar (önden): (x, y) taban ortası; sx: yatay sıkışma (elde çevrilirken)
function zar(K, [x, y], n, { rot = 0, k = 1, sx = 1, ust = true } = {}) {
  const c = K.ctx, s = ZS * k, h = s / 2; c.save(); c.translate(x, y - h); c.rotate(rot); c.scale(Math.max(0.08, sx), 1);
  if (ust && Math.abs(rot) < 1e-3 && sx > 0.99) K.poly([[-h + 5, -h], [-h + 20, -h - 18], [h + 15, -h - 18], [h, -h]], C.zarK, 5);
  K.rect(-h, -h, s, s, C.zar, 5, s * 0.17); for (const [px, py] of PIP[n]) K.circ(px * s * 0.26, py * s * 0.26, s * 0.095, INK, 0); c.restore();
}
// Bez kese: (x, y) ağız düğümü (tutulan nokta), taban y + 94. sars −1..1: sallanma. Ağzı hiç açılmaz; içindeki zarlar yalnız iki şişkinlik
function kese(K, [x, y], sars = 0) {
  const c = K.ctx, dx = 10 * sars; c.save(); c.translate(x, y); c.scale(KS, KS); c.lineCap = 'round'; c.lineJoin = 'round';
  K.poly([[-16, 0], [-24, -26], [-8, -14], [0, -30], [8, -14], [24, -26], [16, 0]], C.bez, 3.7);
  c.beginPath(); c.moveTo(-14, 4); c.bezierCurveTo(-40 + dx, 22, -58 + dx, 50, -52 + dx, 74); c.bezierCurveTo(-46 + dx, 96, 46 + dx, 96, 52 + dx, 74); c.bezierCurveTo(58 + dx, 50, 40 + dx, 22, 14, 4); c.closePath(); K.fs(C.bez, 3.7);
  c.lineWidth = 3.4; c.strokeStyle = C.bezK;
  for (const [bx, by] of [[-20 + dx * 1.6, 70 - 4 * sars], [18 + dx * 1.3, 74 + 4 * sars]]) { c.beginPath(); c.moveTo(bx - 14, by - 6); c.lineTo(bx, by - 14); c.lineTo(bx + 14, by - 6); c.stroke(); }
  K.rect(-18, -4, 36, 11, C.ip, 3.2, 4); K.line(14, 3, 26, 21, 5, C.ip); K.circ(27, 23, 4.5, C.ip, 0); c.restore();
}
// Kurallar kitapçığı (kapağı kameraya dönük): [cx, cy] alt kenarın ortası; ac 1 açık, 0 kapalı; yat 0..1 masaya yatırılır. Kapakta yazı yok.
function kitapcik(K, [cx, cy], ac = 1, yat = 0) {
  const w = 88, h = lerp(132, 16, yat), sirt = cx + w / 2 * (1 - ac), co = Math.cos(Math.PI * (1 - ac)), xr = sirt + w * co;
  if (ac > 0.02) K.poly([[sirt - w, cy - h + 6 * ac], [sirt, cy - h], [sirt, cy], [sirt - w, cy + 4 * ac]], C.kitapK, 4);
  K.poly([[sirt, cy - h], [xr, cy - h + 6 * Math.abs(co) * ac], [xr, cy + 4 * Math.abs(co) * ac], [sirt, cy]], co >= 0 ? C.kitapK : C.kitap, 4);
  if (ac > 0.6) for (const m of [-1, 1]) for (let j = 0; j < 3; j++) K.line(sirt + m * 18, cy - h + 30 + j * 26, sirt + m * (w - 16), cy - h + 32 + j * 26, 4, C.krem);
  if (ac < 0.02 && yat < 0.5) piyon(K, [sirt - w + 44, cy - 34], C.krem, 1.1);
}
function bardak(K, [x, y], t, i) {
  const c = K.ctx; K.ell(x, y, 34, 10, C.krem, 4);
  c.beginPath(); c.moveTo(x - 17, y - 66); c.quadraticCurveTo(x - 19, y - 46, x - 10, y - 32); c.quadraticCurveTo(x - 19, y - 14, x - 14, y - 2); c.lineTo(x + 14, y - 2); c.quadraticCurveTo(x + 19, y - 14, x + 10, y - 32); c.quadraticCurveTo(x + 19, y - 46, x + 17, y - 66); c.closePath(); K.fs(C.cay, 4);
  H.buhar(K, x, y - 72, t + i * 0.63, { k: 0.7, n: 2, ara: 20, boy: 70, renk: C.krem });
}

// ——— zaman ———
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const S = { T, tl, ep, cd, cd0, son: T('d6>') + 0.095, buldum: T('d3'), p1: T('h1:1') - 0.04, pT: T('h1:12') - 0.08, p2: T('c1') - 0.04, p3: T('c2') - 0.04, p4: T('d1') - 0.04, p5: T('c3') - 0.04, p6: T('h2') - 0.04, p7: T('q1') - 0.04 };
  S.push = T('c0:3') - 0.12; S.dur = T('h1') - 0.2; S.in = S.dur + 0.14; S.kap = Math.min(T('h1:1') + 0.5, T('h1:8') - 1.0);   // "Durun.": Hikmet Bey avucunu kaldırır, kese masaya iner; sonra masadaki normal zarları alır
  //                                         // "atın!": kese onlara doğru itilir
  S.ucus = 0.5; S.atis = Math.min(T('h1:11') - 0.15, S.pT - 0.66);      // "atılıyor": normal zarlar tahtaya atılır
  S.adim = [0, 1, 2, 3, 4].map(i => T('h1:12') + 0.45 + i * 0.36);     // piyonun beş adımı (2 + 3)
  S.zarAl = T('c1:10') - 0.05; S.zarBirak = T('c3>') + 0.12;           // Defne Hanım normal zarı alır; şaşkınlıktan sonra bırakır
  S.cevir = [S.zarAl + 0.5, T('d1:4')];
  S.c2L = T('c2') - 0.12; S.c2D = T('c2>') - 0.3;                      // c2: Necmi Bey keseyi kaldırır, bırakır
  S.c3L = T('c3:4') - 0.15; S.c3D = T('c3:11') - 0.3;                  // c3: kaldırır, sallar, bırakır
  S.al = T('q1') + 0.1;                                              // soru: keseyi Defne Hanım alır
  S.sallama = [T('c3:5') + 0.05, T('c3:9') + 0.1, cd0 + 1.5, cd0 + 2.3, cd0 + 3.9, cd0 + 4.5, cd0 + 6.7, cd0 + 7.4];
  S.pat = [T('c1:3') + 0.05, T('c5:1') + 0.02, T('c5:3') + 0.02];      // keseye övünerek vurur
  S.kapan = T('h2:2'); S.yatir = T('h2:5') - 0.05;
  return S;
}
const planOf = (t, S) => t < S.p1 ? ['genis', 0] : t < S.pT ? ['hd', S.p1] : t < S.p2 ? ['tahta', S.pT] : t < S.p4 ? ['nd', S.p2] : t < S.p5 ? ['genis2', S.p4] : t < S.p6 ? ['nd3', S.p5] : t < S.p7 ? ['hd2', S.p6] : t < S.buldum - 0.05 ? ['son', S.p7] : ['buldum', S.buldum - 0.05];
const KAM = {
  genis: q => [1.22 + 0.012 * q, 500, 1179], hd: q => [1.3 + 0.01 * q, 325, 1150], nd: q => { const z = 1.38 + 0.011 * q; return [z, 345 + 540 / z, 1212]; },   // itme sol kenarı sabit tutar: tahtadaki zar kadrajdan taşmaz
  nd3: q => { const z = 1.42 + 0.008 * q; return [z, 345 + 540 / z, 1204]; }, genis2: q => [1.22 + 0.008 * q, 500, 1179], hd2: q => [1.34 + 0.01 * q, 330, 1142], son: q => [1.15 + 0.0035 * q, 520, 1080], buldum: q => [1.45 + 0.01 * q, 470, 1200],
};
const konusan = (tl, t) => { for (const l of tl.lines) if (t >= l.t0 - 0.1 && t < l.t1 + 0.25) return l.who; return null; };
const hayir = (p, t, t0, n = 2, d = 0.3) => { const u = (t - t0) / d; if (u > 0 && u < n) p.head.look = [p.head.look[0] + 0.4 * Math.sin(TAU * u) * Math.sin(Math.PI * u / n), p.head.look[1]]; };

// ——— nesne durumları ———
function piyonAt(t, S) { let s = 1, lift = 0; for (const a of S.adim) { const u = seg(t, a, 0.28); s += ease.state(u); lift = Math.max(lift, Math.sin(Math.PI * u)); } return { s, lift }; }
const piyonYer = (pa, f) => { const i0 = Math.floor(pa.s); return kar(f(i0), f(Math.min(7, i0 + 1)), pa.s - i0); };
// Kese: { p: ağız düğümü, el: 'n' (Necmi Bey'in sol eli) | 'd' (Defne Hanım) | null, w: elin keseye ağırlığı, sars }
function keseAt(t, S) {
  const M1 = [KX1, KY], s = t - S.cd0; let p = M1, el = null, w = 0, sars = 0, iki = 0;
  for (const a of S.sallama) sars += H.sars(t, a, 0.6, 7);
  if (t < S.in + 1.0) {   // açılış: Necmi Bey keseyi iki eliyle kaldırıp uzatır; "Durun."da masaya indirir
    const a = ease.state(seg(t, -0.3, 0.7)), it = ease.state(seg(t, S.push, 0.3)), dn = ease.state(seg(t, S.in, 0.5)), e0 = kar([762, 1062], [676, 1012], a);
    p = H.yay([e0[0] - 22 * it, e0[1] - 6 * it], M1, dn, 10); el = 'n'; w = 1 - W(t, S.in + 0.55, 0.25); iki = 1 - W(t, S.in + 0.05, 0.25);
  }
  for (const [a, b, hp] of [[S.c2L, S.c2D, [700, 1112]], [S.c3L, S.c3D, [700, 1106]]]) if (t >= a - 0.32 && t < b + 0.7) {
    const up = ease.state(seg(t, a, 0.4)), dn = ease.state(seg(t, b, 0.4)); p = dn > 0 ? H.yay(hp, M1, dn, 16) : H.yay(M1, hp, up, 16); el = 'n'; w = W(t, a - 0.3, 0.28) * (1 - W(t, b + 0.42, 0.26));
  }
  if (t >= S.al - 0.35) {
    const u = ease.state(seg(t, S.al, 0.45)), kulak = pIn(s, 6.0, 8.3, 0.4), tart = Math.sin(s * 4.2) * 5 * pIn(s, -0.6, 1.4, 0.3);
    p = H.yay(M1, kar([DF_KESE[0], DF_KESE[1] + tart], KULAK, kulak), u, 36); el = 'd'; w = W(t, S.al - 0.33, 0.3);
  }
  return { p, el, w, sars, iki };
}
function zarAt(i, t, S, elH, elD) {
  const yer = ZAR_YER[i], eldeP = [elH[0] - 44 + 84 * i, elH[1] - 8];   // zarlar avucun üstünde durur, yüzleri açık
  if (t < S.kap) return { p: ZAR_ILK[i], n: ILK_ON[i] };
  if (t < S.kap + 0.3) return { p: H.yay(ZAR_ILK[i], eldeP, ease.state((t - S.kap) / 0.3), 20), n: ILK_ON[i], elde: 'h', k: 1 };
  if (t < S.atis) return { p: eldeP, n: ILK_ON[i], elde: 'h', k: 1 };
  if (t < S.atis + S.ucus) { const u = (t - S.atis) / S.ucus; return { p: H.yay(eldeP, yer, ease.state(u), 80 + 24 * i), n: [1, 5, 4, 6, 2][Math.floor(u * 5) % 5], rot: (1 - u) * (2.6 + i) * Math.PI, ust: false, k: 1 }; }
  if (i === 0 && t >= S.zarAl && t < S.zarBirak + 0.55) {
    const al = ease.enter(seg(t, S.zarAl, 0.4)), bir = ease.state(seg(t, S.zarBirak, 0.5)), tut = [elD[0], elD[1] - 8], elde = al >= 1 && bir <= 0;
    const tur = 4 * clamp01((t - S.cevir[0]) / (S.cevir[1] - S.cevir[0])), f = tur % 1, sira = [3, 1, 2, 4, 6];
    return { p: bir > 0 ? H.yay(tut, yer, bir, 40) : H.yay(yer, tut, al, 40), k: 1 + 0.15 * al * (1 - bir), n: elde ? sira[Math.min(4, Math.floor(tur + 0.5))] : ZAR_ON[0], sx: elde && tur < 4 ? Math.abs(Math.cos(Math.PI * f)) : 1, ust: !elde, elde: elde ? 'd' : null, yolda: true };
  }
  return { p: yer, n: ZAR_ON[i] };
}

// ——— sahne (önden) ———
function sahne(K, t, S, id) {
  const { T, tl } = S, s = t - S.cd0, say = id === 'son' && t >= S.cd0, bul = id === 'buldum';
  oda(K);
  const h = kisi(HK, X.hikmet, { expr: IF.rahat }), d = kisi(DF, X.defne, { expr: IF.tebessum }), n = kisi(NC, X.necmi + (id === 'hd' || id === 'hd2' ? 48 : 0), { expr: IF.rahat });   // Hikmet Bey planlarında Necmi Bey kadraj dışında: kenarda kulak şeridi kalmaz
  const hh = H.eklem(HK, h, 'head'), dh = H.eklem(DF, d, 'head'), nh = H.eklem(NC, n, 'head'), BAS = { hikmet: hh, defne: dh, necmi: nh };
  const kon = konusan(tl, t);
  for (const [k, p, b] of [[HK, h, hh], [DF, d, dh], [NC, n, nh]]) p.head.look = kon && kon !== k ? bak(b, BAS[kon]) : [0, 0.02];
  const ks = keseAt(t, S), kg = [ks.p[0], ks.p[1] + 50 * KS], pa = piyonAt(t, S);
  const hO = {}, dO = {}, nO = {};
  let hPar = null, nPar = 0, hIsr = null, nIsr = null, dTutL = false, dTutR = false, nTutL = false, nTutR = false, hTutR = false;

  // Hikmet Bey: sol elde kitapçık (h2'de kapanır, masaya yatar), sağ elde iki normal zar (h1'de atılır)
  const kapan = ease.state(seg(t, S.kapan, 0.4)), yat = ease.state(seg(t, S.yatir, 0.55)), kitapP = H.yay(KITAP_EL, KITAP_YER, yat, 26);
  const kitapW = 1 - W(t, S.yatir + 0.6, 0.3); if (kitapW > 0.01) hO.L = [kar(H.elYeri(HK, h, 'L', 'asagi'), [kitapP[0] + (yat > 0.5 ? 10 : -4), kitapP[1] - (yat > 0.5 ? 14 : 30)], kitapW), 1, 'B'];
  const goster = pIn(t, T('h1:8') - 0.25, S.atis - 0.1, 0.3, 0.14), durP = pIn(t, S.dur, S.kap - 0.5, 0.2, 0.28), atU = W(t, S.atis - 0.12, 0.16) * (1 - W(t, S.atis + 0.2, 0.4));
  const elH0 = iz([[-1, H.elYeri(HK, h, 'R', 'asagi')], [S.dur, DUR, 0.24], [S.kap - 0.42, [(ZAR_ILK[0][0] + ZAR_ILK[1][0]) / 2 + 6, ZAR_ILK[0][1] - 62], 0.4], [S.kap + 0.12, [285, 1180], 0.4]], t);
  const elH = kar(kar(elH0, [280, 1132], goster), [340, 1215], atU);
  const zd = [0, 1].map(i => zarAt(i, t, S, elH, DF_ZAR));
  if (t < S.atis + 0.6) { hO.R = [elH, 1, t < S.kap - 0.02 ? 'A' : 'B']; hTutR = t >= S.kap + 0.28 && t < S.atis; if (durP > 0.25 && t < S.kap - 0.4) hPar = 5 * clamp01((durP - 0.25) / 0.5); }
  else if (t < S.p2) { const g = W(t, S.pT - 0.45, 0.3); hO.R = [kar(H.elYeri(HK, h, 'R', 'asagi'), [arkaHucre(1)[0], arkaHucre(1)[1] - 80], g), Math.max(0.01, g), 'B']; }
  // Defne Hanım: sol elde normal zar (c1 sonu → c3 sonu)
  if (zd[0].yolda) dO.L = [[zd[0].p[0] - 2, zd[0].p[1] + 30], 1, 'A'];   // zar parmak uçlarının üstünde durur: el yüzü örtmez
  // Necmi Bey: sol el kesede (koyma, itme, kaldırma, vurma)
  const rN = H.elYeri(NC, n, 'L', 'asagi'); let patV = 0, patW = 0;
  for (const a of S.pat) { patV += Math.sin(Math.PI * clamp01((t - a) / 0.3)); patW = Math.max(patW, pIn(t, a - 0.32, a + 0.38, 0.26, 0.3)); }
  if (ks.el === 'n' && ks.w > 0.01) {
    nO.L = [kar(rN, kar([ks.p[0] + 2, ks.p[1] + 4], [ks.p[0] - 36, ks.p[1] + 128], ks.iki), ks.w), 1, 'B']; nTutL = ks.w > 0.6;
    if (ks.iki > 0.01) { nO.R = [kar(H.elYeri(NC, n, 'R', 'asagi'), [ks.p[0] + 36, ks.p[1] + 128], ks.iki), 1, 'A']; nTutR = ks.iki > 0.6; }
  }
  else if (patW > 0.01 && ks.el !== 'd') { nO.L = [kar(rN, [ks.p[0] + 4, ks.p[1] + 24 - 18 * patV], patW), 1, 'B']; nTutL = patW > 0.4; }

  if (id === 'genis') {   // c0: Necmi Bey keseyi iki eliyle uzatır, "atın!"da biraz daha iter; "Durun."da Hikmet Bey avucunu kaldırır, kese masaya iner
    const it = W(t, S.push, 0.35), dr = W(t, S.dur, 0.25);
    n.expr = mixE(mixE(IF.emin, IF.gulus, it), IF.merak, dr); n.lean = (-4 - 3 * it) * (1 - dr); n.head.look = iz([[0, bak(nh, kg)], [0.5, bak(nh, hh), 0.3], [S.dur + 0.3, bak(nh, kg), 0.3]], t);
    h.expr = mixE(mixE(IF.merak, IF.kas, it), IF.emin, dr); h.head.look = iz([[0, bak(hh, kg)], [S.dur - 0.05, bak(hh, nh), 0.25]], t); h.head.tilt = 4 * it * (1 - dr);
    d.expr = mixE(IF.merak, IF.aydi, it); d.head.look = iz([[0, bak(dh, kg)], [S.dur + 0.1, bak(dh, hh), 0.25]], t); d.lean = 2 * it * (1 - dr);
  }
  if (id === 'hd') {      // h1: masadaki normal zarları alır, "iki normal zar"da avucunda gösterir, "atılıyor"da tahtaya atar
    h.expr = mixE(mixE(IF.emin, IF.rahat, W(t, S.kap - 0.4, 0.3)), IF.emin, goster);
    h.head.look = iz([[0, bak(hh, nh)], [S.kap - 0.5, bak(hh, ZAR_ILK[1]), 0.3], [T('h1:8') - 0.3, bak(hh, elH), 0.3], [T('h1:10'), [0.12, 0.02], 0.3], [S.atis - 0.1, bak(hh, ZAR_YER[0]), 0.25]], t);
    d.expr = IF.dikkat; d.head.look = iz([[0, bak(dh, hh)], [S.kap - 0.3, bak(dh, ZAR_ILK[1]), 0.3], [T('h1:8') - 0.2, bak(dh, [280, 1110]), 0.3], [S.atis, bak(dh, ZAR_YER[0]), 0.3]], t);
  }
  if (id === 'nd' && t < S.p3) {      // c1: "İki": iki parmak; "yaptırdım": keseye vurur; "normal zardan farklı": Defne Hanım'ın kaşı kalkar, normal zarı eline alır
    const iki = pIn(t, T('c1:0') - 0.15, T('c1:3') - 0.1, 0.25, 0.25), fark = W(t, T('c1:9') - 0.1, 0.35);
    if (iki > 0.01) { nO.R = [kar(H.elYeri(NC, n, 'R', 'asagi'), [n.x + 110, 1108], iki), 1, 'A']; if (iki > 0.5) nPar = 2; }
    n.expr = mixE(IF.emin, IF.sinsi, fark); n.head.look = iz([[0, [-0.15, 0.02]], [T('c1:3') - 0.1, bak(nh, kg), 0.25], [T('c1:4'), bak(nh, dh), 0.3]], t); H.onayla(n, t, T('c1:12'), 1, 0.4);
    d.expr = mixE(IF.dikkat, IF.kas, fark); d.head.tilt = -4 * fark; d.head.look = iz([[0, bak(dh, nh)], [T('c1:3'), bak(dh, kg), 0.3], [T('c1:9') + 0.1, bak(dh, nh), 0.25], [S.zarAl - 0.05, bak(dh, ZAR_YER[0]), 0.25], [S.zarAl + 0.5, bak(dh, DF_ZAR), 0.3]], t);
  }
  if (id === 'nd' && t >= S.p3) {     // c2: keseyi kaldırır; "pozitif tam sayılar"da parmağıyla vurur; "aynı sayı … olabilir"de kaşını kaldırıp avucunu açar
    const vur = pIn(t, T('c2:2') - 0.25, T('c2:5') + 0.3, 0.25, 0.3), v = H.nabiz(t, T('c2:2') + 0.02, 0.3) + H.nabiz(t, T('c2:4') + 0.02, 0.3), ac = pIn(t, T('c2:6') - 0.15, S.p4 + 1, 0.3);
    if (vur > 0.01) { nO.R = [kar(H.elYeri(NC, n, 'R', 'asagi'), [ks.p[0] + 122 - 14 * v, ks.p[1] + 62], vur), 1, 'A']; if (vur > 0.6) nIsr = [ks.p[0] + 40, ks.p[1] + 70]; }
    else if (ac > 0.01) nO.R = [kar(H.elYeri(NC, n, 'R', 'asagi'), [n.x + 150, 1118 - 8 * Math.sin((t - T('c2:6')) * 6) * ac], ac), 1, 'B'];
    n.expr = mixE(IF.emin, IF.sinsi, ac); n.head.tilt = 5 * ac; n.head.look = iz([[0, bak(nh, kg)], [T('c2:5'), [-0.1, 0.02], 0.3]], t);
  }
  if (id === 'genis2') {     // d1: Defne Hanım elindeki normal zarı çevirir, keseyi gösterip sorar; Necmi Bey başını sallar. c5: keseye iki kez vurur
    if (t < T('c5') - 0.1) {
      const gos = pIn(t, T('d1:0') - 0.1, T('d1:7'), 0.3), sor = W(t, T('d1:11') - 0.15, 0.3);
      dO.R = [kar(H.elYeri(DF, d, 'R', 'asagi'), [d.x + 128, 1168 - 6 * Math.sin((t - T('d1')) * 6) * gos], gos), Math.max(0.01, gos), 'B'];
      d.expr = mixE(IF.dikkat, IF.merak, sor); d.head.tilt = 5 * sor; d.head.look = iz([[0, bak(dh, DF_ZAR)], [T('d1:0'), bak(dh, kg), 0.3], [T('d1:4') - 0.1, bak(dh, DF_ZAR), 0.3], [T('d1:8') - 0.1, bak(dh, kg), 0.3], [T('d1:11') - 0.15, bak(dh, nh), 0.25]], t);
      n.expr = IF.emin; n.head.look = iz([[0, bak(nh, DF_ZAR)], [T('d1:4'), bak(nh, dh), 0.3]], t); H.onayla(n, t, T('d1>') - 0.25, 1, 0.36);
    } else {
      n.expr = IF.gulus; n.head.look = iz([[0, bak(nh, dh)], [T('c5:1') - 0.1, bak(nh, kg), 0.2], [T('c5:3') + 0.35, bak(nh, dh), 0.3]], t); H.onayla(n, t, T('c5'), 1, 0.36);
      d.expr = mixE(IF.merak, IF.tebessum, W(t, T('c5:1'), 0.3)); d.head.look = iz([[0, bak(dh, nh)], [T('c5:1'), bak(dh, kg), 0.3]], t);
    }
  }
  if (id === 'nd3') {  // c3: keseyi kaldırıp sallar, "eskisiyle tıpatıp aynı"da tahtayı gösterir; Hikmet Bey ile Defne Hanım şaşırır, birbirine bakar
    const sas = W(t, T('c3:9') + 0.15, 0.3), gos = pIn(t, T('c3:8') - 0.2, T('c3:11') - 0.2, 0.3), bit = W(t, T('c3>') + 0.05, 0.3);
    if (gos > 0.01) { nO.R = [kar(H.elYeri(NC, n, 'R', 'asagi'), [n.x - 40, 1150], gos), 1, 'A']; }
    n.expr = mixE(IF.emin, IF.gulus, sas); n.head.look = iz([[0, [-0.2, 0.02]], [S.c3L, bak(nh, kg), 0.3], [T('c3:8') - 0.2, bak(nh, ZAR_YER[1]), 0.3], [T('c3:11') - 0.2, bak(nh, hh), 0.3]], t); if (t > T('c3:11')) hayir(n, t, T('c3:13'), 2, 0.34);
    h.expr = mixE(mixE(IF.dikkat, IF.aydi, sas), IF.dusun, bit); h.lean = -3 * sas * (1 - bit); h.head.tilt = -4 * sas * (1 - bit);
    h.head.look = iz([[0, bak(hh, nh)], [S.c3L + 0.2, bak(hh, kg), 0.3], [T('c3:9') + 0.3, bak(hh, dh), 0.25], [T('c3:11') + 0.2, bak(hh, kg), 0.3], [T('c3>') + 0.1, bak(hh, KITAP_EL), 0.3]], t);
    d.expr = mixE(mixE(IF.dikkat, IF.aydi, sas), IF.dusun, bit); d.lean = -2 * sas * (1 - bit);
    d.head.look = iz([[0, bak(dh, nh)], [S.c3L + 0.2, bak(dh, kg), 0.3], [T('c3:9') + 0.3, bak(dh, hh), 0.25], [T('c3:11') + 0.2, bak(dh, kg), 0.3], [S.zarBirak, bak(dh, ZAR_YER[0]), 0.3]], t);
  }
  if (id === 'hd2') {     // h2: kitapçığa bakar, "hiçbir"de kapatır, "gerekmiyor"da masaya bırakır; Defne Hanım keseye bakar
    const k2 = pIn(t, S.kapan - 0.3, S.kapan + 0.55, 0.25, 0.3); if (k2 > 0.01) hO.R = [kar(H.elYeri(HK, h, 'R', 'asagi'), [KITAP_EL[0] + 54, KITAP_EL[1] - 70], k2), 1, 'B'];
    h.expr = mixE(IF.dusun, IF.aydi, W(t, S.kapan, 0.35)); h.head.look = iz([[0, bak(hh, [KITAP_EL[0], KITAP_EL[1] - 60])], [S.kapan + 0.35, bak(hh, dh), 0.3], [S.yatir, bak(hh, KITAP_YER), 0.3], [S.yatir + 0.6, bak(hh, [KX1, KY + 50]), 0.3]], t); hayir(h, t, T('h2:2') + 0.1, 2, 0.34);
    d.expr = IF.dusun; d.head.look = iz([[0, bak(dh, hh)], [T('h2:3'), bak(dh, [KX1, KY + 50]), 0.35]], t);
  }
  if (id === 'son' || bul) {   // soru: keseyi Defne Hanım alır, Hikmet Bey parmağıyla gösterip sorar; sayaç: açmadan tahmin etmeye uğraşırlar
    const tut = W(t, S.al + 0.3, 0.3);
    dO.R = [kar(H.elYeri(DF, d, 'R', 'asagi'), [ks.p[0] + 2, ks.p[1] + 4], ks.w), 1, 'A']; dTutR = ks.w > 0.6;
    let alt = [ks.p[0] - 6, ks.p[1] + 94 * KS + 2];
    if (!say && !bul) {
      const gos = pIn(t, T('q1:1') - 0.25, S.cd0 + 0.3, 0.3);
      hO.R = [kar(H.elYeri(HK, h, 'R', 'asagi'), [338, 1140 - 6 * Math.sin((t - T('q1:1')) * 6) * gos], gos), Math.max(0.01, gos), 'A']; if (gos > 0.6) hIsr = [ks.p[0] - 40, ks.p[1] + 68];
      h.expr = mixE(IF.merak, IF.kas, W(t, T('q1:4'), 0.3)); h.head.tilt = 4 * gos; h.head.look = iz([[0, bak(hh, kg)], [T('q1:4') - 0.1, bak(hh, nh), 0.3], [T('q1:6'), bak(hh, kg), 0.3]], t);
      d.expr = IF.merak; d.head.look = bak(dh, kg);
      n.expr = IF.gulus; n.head.look = iz([[0, bak(nh, kg)], [T('q1:4'), bak(nh, hh), 0.3]], t); H.onayla(n, t, T('q1>') + 0.1, 1, 0.4);
    }
    if (say) {
      const c0 = S.cd0, coz = pIn(s, 3.5, 5.1, 0.35), kulak = pIn(s, 6.0, 8.3, 0.4), cene = pIn(s, 0.5, 6.6, 0.4), isr = pIn(s, 7.0, 8.7, 0.35);
      if (coz > 0.01) alt = kar(alt, [ks.p[0] + 36 + 5 * Math.sin(s * 14) * coz, ks.p[1] + 28], coz); if (kulak > 0.01) alt = kar(alt, [ks.p[0] - 58, ks.p[1] + 96], kulak);
      d.expr = mixE(mixE(IF.dusun, IF.dusun2, pIn(s, 1.3, 3.3, 0.4)), IF.dikkat, kulak); d.head.tilt = iz([[0, 0], [c0 + 1.3, -5, 0.5], [c0 + 3.4, 0, 0.4], [c0 + 6.0, 7, 0.4], [c0 + 8.4, 0, 0.4]], t);
      d.head.look = iz([[0, bak(dh, kg)], [c0 + 1.3, [-0.3, -0.4], 0.4], [c0 + 3.3, bak(dh, kg), 0.35], [c0 + 6.0, [0.35, -0.15], 0.4], [c0 + 8.5, [0, 0.02], 0.4]], t); if (s > 5.1 && s < 6) hayir(d, t, c0 + 5.15, 2, 0.34);
      h.armR = { sh: lerp(h.armR.sh, H.POZ.dusun.armR.sh, cene), el: lerp(h.armR.el, H.POZ.dusun.armR.el, cene) };
      if (isr > 0.01) { hO.R = [kar(H.elYeri(HK, h, 'R', 'asagi'), [330, 1180], isr), 1, 'A']; if (isr > 0.6) hIsr = [ZAR_YER[1][0], ZAR_YER[1][1] - 40]; }
      h.expr = mixE(IF.dusun2, IF.merak, Math.max(coz, isr)); h.lean = 3 * coz;
      h.head.look = iz([[0, bak(hh, kg)], [c0 + 1.6, [0.1, -0.35], 0.4], [c0 + 3.4, bak(hh, kg), 0.35], [c0 + 5.4, bak(hh, dh), 0.35], [c0 + 6.9, bak(hh, ZAR_YER[1]), 0.35], [c0 + 8.6, bak(hh, kg), 0.35]], t);
      n.expr = mixE(IF.gulus, IF.sinsi, coz); n.lean = -4 * coz; n.head.tilt = 4 * Math.sin(s * 0.9) * (1 - coz);
      n.head.look = iz([[0, bak(nh, kg)], [c0 + 1.8, bak(nh, hh), 0.4], [c0 + 3.4, bak(nh, kg), 0.3], [c0 + 5.3, bak(nh, dh), 0.35], [c0 + 6.2, bak(nh, kg), 0.4], [c0 + 8.8, [-0.1, 0.02], 0.4]], t); H.onayla(n, t, c0 + 9.0, 1, 0.45); H.onayla(n, t, c0 + 2.4, 1, 0.45);
    }
    if (bul) { d.expr = IF.gulus; d.head.look = [0, -0.02]; d.y -= H.buldumHop(t, S.buldum, 40); for (const [p, b] of [[h, hh], [n, nh]]) { p.head.look = bak(b, dh); p.expr = IF.merak; } }
    if (tut > 0.01) { dO.L = [kar(H.elYeri(DF, d, 'L', 'asagi'), alt, tut), 1, 'A']; dTutL = tut > 0.6; }
  }

  // ——— çizim: kadro → masa ve masadakiler → eldeki nesneler ve tutan eller ———
  if (nPar || nIsr) n.elYok = 'R'; if (hIsr || hPar) h.elYok = 'R';
  const hc = H.oyna(K, t, tl, HK, h, hO), dc = H.oyna(K, t, tl, DF, d, dO), nc = H.oyna(K, t, tl, NC, n, nO);
  masa(K); tahta(K);
  for (const i of [1, 2]) piyon(K, tUV(...PIYON_UV[i]), PIYON[i], PK);
  { const q = piyonYer(pa, arkaHucre); piyon(K, [q[0], q[1] - 26 * pa.lift], PIYON[0], PK); }
  BARDAK.forEach((b, i) => bardak(K, b, t, i));
  for (const z of zd) if (!z.elde && !z.yolda && z.rot === undefined) zar(K, z.p, z.n);
  if (yat >= 0.5) kitapcik(K, kitapP, 0, yat);
  if (ks.el !== 'd' && ks.p[1] >= KY - 1) { kese(K, ks.p, ks.sars); if (nTutL) nc.tut('L'); }
  if (yat < 0.5) { kitapcik(K, kitapP, 1 - kapan, yat); hc.tut('L'); } else if (kitapW > 0.5) hc.tut('L');
  for (const z of zd) if (z.elde === 'h') zar(K, z.p, z.n, { k: z.k });
  if (hTutR) hc.tut('R');
  for (const z of zd) if (z.rot !== undefined) zar(K, z.p, z.n, { rot: z.rot, ust: false, k: z.k });
  if (zd[0].yolda) { zar(K, zd[0].p, zd[0].n, { k: zd[0].k, sx: zd[0].sx, ust: zd[0].ust }); if (dTutL) dc.tut('L'); }
  if (ks.el === 'd' || ks.p[1] < KY - 1) { kese(K, ks.p, ks.sars); if (ks.el === 'n' && nTutL) nc.tut('L'); if (ks.el === 'n' && nTutR) nc.tut('R'); if (ks.el === 'd') { if (dTutR) dc.tut('R'); if (dTutL) dc.tut('L'); } }
  if (nPar) nc.parmak('R', nPar, { toplam: 2 }); if (nIsr) nc.isaret('R', nIsr); if (hIsr) hc.isaret('R', hIsr); if (hPar) hc.parmak('R', hPar, { toplam: 5, ac: 0.3 });
}

// ——— üstten insert: tahta; Hikmet Bey'in eli kırmızı piyonu beş hücre ilerletir (zarların üst yüzü 2 ve 3). Ekran uzayında çizilir ———
const UB = { x0: 105, y0: 500, w: 680 }, UC = UB.w / 8, uUV = (u, v) => [UB.x0 + u * UB.w, UB.y0 + v * UB.w];
function ustten(K, t, S) {
  const c = K.ctx, q = t - S.pT, z = 1 + 0.006 * q; c.save(); c.translate(540, 810); c.scale(z, z); c.translate(-540, -810);
  c.fillStyle = C.masaUst; c.fillRect(-100, -100, 1300, 2200);
  K.rect(UB.x0 + 10, UB.y0 + 12, UB.w, UB.w, C.golge, 0, 10); K.rect(UB.x0, UB.y0, UB.w, UB.w, C.tahta, 6, 8);
  const hc = (i, j, r) => K.rect(UB.x0 + i * UC + 3, UB.y0 + j * UC + 3, UC - 6, UC - 6, r, 3, 6);
  for (let i = 0; i < 8; i++) { hc(i, 0, HUCRE[i % 4]); hc(i, 7, HUCRE[(i + 2) % 4]); }
  for (let j = 1; j < 7; j++) { hc(0, j, HUCRE[(j + 1) % 4]); hc(7, j, HUCRE[(j + 3) % 4]); }
  K.rect(UB.x0 + UC * 1.6, UB.y0 + UC * 2.4, UC * 4.8, UC * 3.2, C.cimen, 4, 26);
  // çay bardağı (üstten; döngü: buhar) ve kese (ağzı bağlı; döngü yok)
  const bx = 935, by = UB.y0 + UB.w * 0.9; K.circ(bx + 6, by + 8, 58, C.golge, 0); K.circ(bx, by, 58, C.krem, 5); K.circ(bx, by, 34, C.cay, 4); H.buhar(K, bx, by - 20, t, { k: 0.8, n: 2, ara: 26, boy: 90, renk: C.krem });
  { const kx = 928, ky = UB.y0 + UC * 2.4; K.ell(kx + 8, ky + 10, 112, 104, C.golge, 0); K.ell(kx, ky, 112, 104, C.bez, 6); c.lineWidth = 5; c.strokeStyle = C.bezK; c.lineCap = 'round';
    for (let i = 0; i < 8; i++) { const a = TAU * i / 8 + 0.2; c.beginPath(); c.moveTo(kx + Math.cos(a) * 30, ky + Math.sin(a) * 28); c.lineTo(kx + Math.cos(a) * 78, ky + Math.sin(a) * 72); c.stroke(); }
    K.circ(kx, ky, 26, C.bez, 5); K.circ(kx, ky, 17, C.ip, 4); K.line(kx + 12, ky + 12, kx + 44, ky + 40, 7, C.ip); }
  // zarlar (üst yüzler 2 ve 3), sabit piyonlar
  const uz = ([x, y], nn, a) => { c.save(); c.translate(x, y); c.rotate(a); K.rect(-47, -41, 110, 110, C.golge, 0, 18); K.rect(-55, -55, 110, 110, C.zar, 6, 18); for (const [px, py] of PIP[nn]) K.circ(px * 29, py * 29, 11, INK, 0); c.restore(); };
  uz(uUV(...ZAR_UV[0]), ZAR_UST[0], 0.2); uz(uUV(...ZAR_UV[1]), ZAR_UST[1], -0.15);
  const pU = ([x, y], r, k = 1) => { K.circ(x + 7 * k, y + 9 * k, 34 * k, C.golge, 0); K.circ(x, y, 34 * k, r, 5.5); K.circ(x, y, 18 * k, r, 5); };
  pU(uUV(...PIYON_UV[1]), PIYON[1]); pU(uUV(...PIYON_UV[2]), PIYON[2]);
  // kırmızı piyon ve Hikmet Bey'in kolu (sol üstten, onun durduğu yerden girer)
  const pa = piyonAt(t, S), pp = piyonYer(pa, i => [UB.x0 + (i + 0.5) * UC, UB.y0 + 0.5 * UC]), elW = pIn(t, S.adim[0] - 0.4, S.adim[4] + 0.45, 0.3, 0.35);
  pU(pp, PIYON[0], 1 + 0.18 * pa.lift);
  const cs = H.CARDS.hikmet, el = kar([60, 250], [pp[0] - 30, pp[1] - 52], Math.max(elW, 0.35 * W(t, S.pT, 0.2))), om = [el[0] - 330, el[1] - 620], yn = H.unit(om, el);
  c.lineCap = 'round'; const bl = [el[0] - yn[0] * 66, el[1] - yn[1] * 66]; H.strokeLine(c, om, bl, 142, INK); H.strokeLine(c, om, bl, 130, cs.arm.color);
  c.lineCap = 'butt'; H.strokeLine(c, [bl[0] - yn[0] * 30, bl[1] - yn[1] * 30], bl, 142, INK); H.strokeLine(c, [bl[0] - yn[0] * 30, bl[1] - yn[1] * 30], [bl[0] - yn[0] * 6, bl[1] - yn[1] * 6], 130, cs.arm.shade); c.lineCap = 'round';
  K.circ(el[0], el[1], 56, cs.skin, 6);
  for (const a of [0.7, 1.15, 1.6]) { const e = [el[0] + Math.cos(a) * 66, el[1] + Math.sin(a) * 66]; H.strokeLine(c, el, e, 34, INK); H.strokeLine(c, el, e, 22, cs.skin); }
  K.circ(el[0], el[1], 50, cs.skin, 0);
  c.restore();
}

// ——— ekran katmanı ———
function kart(K, L, t, a) {   // üst satır: bir ya da iki satır, ≥ 44 px
  const c = K.ctx, u = 0.8 + 0.2 * spring(t - a, 320, 30), iki = L.length > 1; let b = iki ? 50 : 54, w0 = 0;
  c.font = `800 ${b}px Rubik`; for (const s of L) w0 = Math.max(w0, c.measureText(s).width); if (w0 > 760) { b = Math.max(44, Math.floor(b * 760 / w0)); c.font = `800 ${b}px Rubik`; w0 = 0; for (const s of L) w0 = Math.max(w0, c.measureText(s).width); }
  const w = w0 + 64, hh = iki ? 160 : 96, y = iki ? 366 : 335;
  c.save(); c.translate(505, y); c.scale(u, u); c.beginPath(); c.roundRect(-w / 2, -hh / 2, w, hh, 48); c.fillStyle = C.koyu; c.fill();
  if (iki) { K.text(L[0], 0, -14, b, C.krem, 800); K.text(L[1], 0, 48, b, C.krem, 800); } else K.text(L[0], 0, b * 0.35, b, C.krem, 800); c.restore();
}
const BOLUK = { h1: [0, 3, 8, 12, 15], c1: [0, 4, 8], c2: [0, 6], d1: [0, 4, 7], c3: [0, 4, 8, 11], h2: [0, 4], q1: [0, 4] };   // altyazı parçaları: kelimenin anında değişir
function parca(q, t) {
  const BOL = BOLUK[q.line.id]; if (!BOL) return q; const w = q.line.words, kel = q.line.text.split(' '); let k = 0; while (k + 1 < BOL.length && t >= w[BOL[k + 1]].t0 - 0.04) k++;
  const a = k ? w[BOL[k]].t0 - 0.04 : q.line.t0 - 0.04, b = BOL[k + 1] ? w[BOL[k + 1]].t0 - 0.04 : q.line.t1 + 0.3; return { ...q, text: kel.slice(BOL[k], BOL[k + 1]).join(' '), age: t - a, left: b - t };
}
function altyazi(K, S, t) {
  let q = captionAt(S.tl, t); if (!q || (t >= S.cd0 && t < S.buldum - 0.05)) return; q = parca(q, t); const c = K.ctx, L = wrap(c, q.text, 62, 800, 800), u = 0.9 + 0.1 * spring(q.age, 320, 30);
  c.save(); c.translate(505, 1408 - (L.length - 1) * 74); c.scale(u, u); c.globalAlpha = clamp01(q.left / 0.1); c.font = '800 62px Rubik'; c.textAlign = 'center'; c.lineJoin = 'round';
  L.forEach((r, i) => { c.lineWidth = 20; c.strokeStyle = C.koyu; c.strokeText(r, 0, i * 74); c.fillStyle = RENK[q.line.who]; c.fillText(r, 0, i * 74); }); c.restore();
}
function sayac(K, t, S) {   // rakamsız (cevap sayılardan oluşuyor): halka boşalır, ortadaki nokta saniyede bir atar
  if (t < S.cd0 || t > S.cd) return; const c = K.ctx, dur = S.cd - S.cd0, left = S.cd - t, u = spring(t - S.cd0, 320, 30) * (1 - ease.exit(seg(t, S.cd - 0.25, 0.25))), son = left < 3, r = 44;
  c.save(); c.translate(505, 512); c.scale(u, u); const b = 1 + 0.35 * (1 - ease.enter(clamp01((1 - (left % 1)) / 0.35)));
  c.lineCap = 'butt'; K.circ(-222, 0, r + 6, C.koyu, 0); c.beginPath(); c.arc(-222, 0, r - 5, -Math.PI / 2, -Math.PI / 2 + TAU * left / dur); c.lineWidth = 11; c.strokeStyle = son ? '#FF7A52' : C.sari; c.stroke(); K.circ(-222, 0, 11 * b, son ? '#FF7A52' : C.krem, 0);
  c.font = '900 58px Rubik'; c.lineJoin = 'round'; c.lineWidth = 18; c.strokeStyle = C.koyu; c.strokeText('SEN DE DÜŞÜN', -148, 21); K.text('SEN DE DÜŞÜN', -148, 21, 58, C.sari, 900, 'left'); c.restore();
}
function kapanis(K, t, u) {   // takip kartı: aynı atölye, aynı masa; Necmi Bey el sallar, kese Defne Hanım'ın elinde kapalı durur
  const c = K.ctx; c.save(); kam(c, 1.15 + 0.008 * u, 520, 930); oda(K);
  const e = ease.enter(seg(u, 0.2, 0.5));
  const h = kisi(HK, X.hikmet, { expr: IF.tebessum, head: { look: [0.1, 0.02] } }), d = kisi(DF, X.defne, { expr: IF.gulus, head: { tilt: -3 * e } }), n = kisi(NC, X.necmi, { expr: IF.gulus, head: { tilt: 4 * e } });
  const ny = H.elYeri(NC, n, 'R', 'yukari');
  H.oyna(K, t, null, HK, h); const dc = H.oyna(K, t, null, DF, d, { R: [[DF_KESE[0] + 2, DF_KESE[1] + 4], 1, 'A'], L: [[DF_KESE[0] - 6, DF_KESE[1] + 94 * KS + 2], 1, 'A'] });
  H.oyna(K, t, null, NC, n, { R: [kar(H.elYeri(NC, n, 'R', 'asagi'), [ny[0] + 16 * Math.sin(u * 9) * e, ny[1]], e), Math.max(0.01, e), 'B'] });
  masa(K); tahta(K); for (const i of [1, 2]) piyon(K, tUV(...PIYON_UV[i]), PIYON[i], PK); piyon(K, arkaHucre(6), PIYON[0], PK); BARDAK.forEach((b, i) => bardak(K, b, t, i));
  for (const i of [0, 1]) zar(K, ZAR_YER[i], ZAR_ON[i]); kitapcik(K, KITAP_YER, 0, 1); kese(K, DF_KESE, 0); dc.tut('R'); dc.tut('L'); c.restore();
  const a = 0.85 + 0.15 * spring(u + 0.12, 120, 24); c.save(); c.translate(505, 520); c.scale(a, a); c.beginPath(); c.roundRect(-385, -205, 770, 400, 40); c.fillStyle = C.koyu; c.fill(); K.text(K.up('Bilmece Mesaisi'), 0, -128, 44, C.sari, 900); K.text('Her gün', 0, -34, 88, C.krem, 900); K.text('yeni bilmece', 0, 56, 88, C.krem, 900); c.beginPath(); c.roundRect(-150, 92, 300, 78, 39); c.fillStyle = C.mercan; c.fill(); K.text('Takip et', 0, 148, 50, C.krem, 800); c.restore();
}
export function draw(K, t, ep, tl, S) {
  const c = K.ctx; if (t >= S.son) return kapanis(K, t, t - S.son);
  const [id, t0] = planOf(t, S);
  if (id === 'tahta') ustten(K, t, S); else { c.save(); kam(c, ...KAM[id](t - t0)); sahne(K, t, S, id); c.restore(); }
  const tA = S.T('c3:8') - 0.04;
  if (t >= S.cd0) { if (t < S.cd) kart(K, ['Yeni zarların yüzlerinde', 'hangi sayılar yazıyor?'], t, S.cd0); } else if (t >= tA) kart(K, ['Zarlar farklı, toplamlar aynı'], t, tA); else kart(K, ['Kesede nasıl zarlar var?'], t, -1);
  altyazi(K, S, t); sayac(K, t, S);
}
