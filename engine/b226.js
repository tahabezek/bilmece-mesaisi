// Bölüm 226 · ON İKİ ÇEKMECE (v4 "hikâye" dili, şartlı bilmece, cevapsız tasarım; storyboard: hikayeler/bolum_226_v5.md).
// Logline: Herkes on iki çekmecenin yalnız altısını açabilir; kaptan Defne tek bir takasla herkesin kendi kartını bulacağını söyler.
// Kurgu: ofisin arşiv odası (1'den 12'ye numaralı on iki çekmeceli dosya dolabı, sağda koridora açılan kapı) ve
// koridordaki bekleme kürsüsü (on iki yarışmacı, numaralı yaka kartlarıyla iki sıra; Necmi 4 numara, Defne kaptan).
// GÖSTERME (belge, bağlayıcı):
//  · Çekmecelerin içindeki kartların numarası HİÇBİR karede görünmez (kartlar arkası dönük gelir, çekmece içi karanlık).
//  · Yarışmacının karttaki numaraya göre ilerlemesi, kendi numaralı çekmeceyi açması, ok, döngü, sayaç (açılan çekmece sayısı) YOK.
//  · Hangi iki kartın takas edildiği seçilmez: Defne takası yalnız elleriyle anlatır (çekmeceye dokunmaz).
//  · Figüran 9 numara h3'te 7, 8 ve 3 numaralı çekmeceleri açar (kendi numarasıyla başlamaz, içleri görünmez, zincir yok).
//  · Necmi'nin yaka kartı (4) okunur ama çekmece 4 ile aynı planda eşleşen bir an yoktur (Necmi arşive girmez).
// Sessiz figüranlar `b226_y1 … b226_y12` (kart burada türetilir, cast.js'e dokunulmaz).
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Karakter kartları (dondurulmuş) ═══════════════════════════
const HK = 'hikmet', DF = 'defne', NC = 'necmi';
const YK = n => 'b226_y' + n;
const YAR = [   // [no, taban, boy (arşiv ölçeği), değişiklik]
  [1, 'genc', 232, { torso: ['#2F7F7A', '#256763'], hair: '#1F1A17', features: ['hairSpiky', 'cardigan'] }],
  [2, 'defne', 238, { torso: ['#9CC0D2', '#80A6BA'], leg: ['#5A4A3A', '#463A2D'], skin: ['#E3B48E', '#C9966E'], hair: '#2B211C', features: ['bun', 'lashes', 'cardigan', 'glassesCat'] }],
  [3, 'hikmet', 240, { torso: ['#8E3B3B', '#742E2E'], belly: 0.1, skin: ['#D9A27A', '#C08760'], hair: '#5A4030', features: ['hairSlick', 'mustacheThick', 'cardigan'] }],
  [5, 'defne', 242, { torso: ['#5E8A4A', '#4B713A'], skin: ['#F1CDAE', '#D9B08E'], hair: '#C99A4A', features: ['hairLong', 'lashes', 'cardigan'] }],
  [6, 'genc', 228, { torso: ['#C9792F', '#A86426'], skin: ['#E8BC94', '#CFA078'], hair: '#6B4A2E', features: ['hoodie', 'hairMessy'] }],
  [7, 'hikmet', 244, { torso: ['#3E5A7A', '#30475F'], belly: 0, skin: ['#C68E66', '#AD7650'], hair: '#1F1A17', features: ['hairSlick', 'glassesRect', 'cardigan'] }],
  [8, 'defne', 236, { torso: ['#4E7A8C', '#3F6473'], skin: ['#D9A27A', '#C08760'], hair: '#8A3B22', features: ['bun', 'lashes', 'cardigan'] }],
  [9, 'genc', 232, { torso: ['#6A8E3A', '#56742F'], hair: '#2A211C', features: ['hoodie', 'hairMessy', 'glassesRect'] }],
  [10, 'hikmet', 246, { torso: ['#C9B89A', '#AE9F82'], hair: '#7A7570', features: ['hairSlick', 'mustacheThin', 'glassesReading', 'cardigan'] }],
  [11, 'defne', 238, { torso: ['#2F3E4C', '#23303B'], leg: ['#6E5A48', '#56463A'], skin: ['#C68E66', '#AD7650'], hair: '#1F1A17', features: ['hairLong', 'lashes', 'cardigan', 'glassesRect'] }],
  [12, 'genc', 230, { torso: ['#A33B3B', '#862F2F'], hair: '#C99A4A', features: ['hoodie', 'hairSpiky'] }],
];
const SC = { [HK]: 250, [DF]: 245, [NC]: 225 };
for (const [no, taban, s, o] of YAR) {
  const k = YK(no); SC[k] = s;
  if (H.CARDS[k]) continue;
  const b = H.CARDS[taban], [tc, ts] = o.torso;
  H.CARDS[k] = {
    ...b, key: k, name: `Yarışmacı ${no}`, role: 'yarışmacı (figüran)', seed: 2260 + no,
    torso: { ...b.torso, color: tc, shade: ts, ...(o.belly !== undefined ? { belly: o.belly } : {}) },
    arm: { ...b.arm, color: tc, shade: ts },
    leg: o.leg ? { ...b.leg, color: o.leg[0], shade: o.leg[1] } : b.leg,
    ...(o.skin ? { skin: o.skin[0], skinShade: o.skin[1] } : {}),
    hair: o.hair, features: o.features,
  };
}
const NO_KEY = n => n === 4 ? NC : YK(n);

// Ağzı kapalı ifadeler (yalnız konuşanın ağzı oynar)
const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  emin: { brow: 0.09, browTilt: -0.08, eye: 1.06, pupil: 0.9, curve: 0.34, open: 0, w: 0.95 },
  sinsi: { brow: 0.08, browTilt: 0.06, eye: 0.8, pupil: 1, curve: 0.42, open: 0, w: 1.0 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.9, pupil: 1, curve: 0.46, open: 0, w: 1.0 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  ciddi: { brow: -0.02, browTilt: 0.12, eye: 0.95, pupil: 1, curve: -0.04, open: 0, w: 0.85 },
  uzgun: { brow: -0.02, browTilt: -0.32, eye: 0.85, pupil: 1, curve: -0.3, open: 0, w: 0.85 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  dusun2: { brow: 0.05, browTilt: 0.25, eye: 0.9, pupil: 1, curve: -0.06, open: 0, w: 0.8 },
  supheli: { brow: -0.06, browTilt: 0.55, eye: 0.34, pupil: 1, curve: -0.28, open: 0, w: 0.7 },   // tat: Necmi'nin "hadi canım" bakışı (kısık göz)
  kas: { brow: 0.11, browTilt: 0.5, eye: 0.92, pupil: 1, curve: 0.12, open: 0, w: 0.9 },          // Hikmet Bey'in kaşı
};

// ═══════════════════════════ Arşiv odası (dünya) ═══════════════════════════
const FL = 1500;
const X = { def: 120, hik: 820, hik2: 990 };
const KAPI = { x: 1150, y: 770, w: 230, h: 730 };
const ISIK_A = { ...M.ISIK.gunduz, duvar: '#D9C9A3', bant: '#B9A47C', trim: '#EFE6D2', zemin: '#A88F6E', zeminCizgi: '#957D5E' };
const ISIK_K = { ...M.ISIK.gunduz, duvar: '#B8C4A6', bant: '#97A585', trim: '#E6DEC8', zemin: '#B9A88A', zeminCizgi: '#A39276' };
// Dosya dolabı: 4 sütun × 3 sıra; çekmece no = sıra * 4 + sütun + 1
const DL = { x0: 300, x1: 740, y0: 1030, cw: 105, rh: 143, ix: 310, iy: 1050 };
const cek = n => { const c = (n - 1) % 4, r = Math.floor((n - 1) / 4); return { x: DL.ix + c * DL.cw, y: DL.iy + r * DL.rh, w: DL.cw - 6, h: DL.rh - 8 }; };
const kol = n => { const d = cek(n); return [d.x + d.w / 2, d.y + 100]; };   // çekmece kulpu (el hedefi)
const KART_ARKA = '#2F7F7A';

function kartCiz(K, [x, y], a = 0, k = 1) {   // kartın ARKASI (numara görünmez)
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(k, k);
  K.rect(-27, -38, 54, 76, KART_ARKA, LW * 0.6, 6); K.rect(-19, -30, 38, 60, null, 3, 4);
  ctx.globalAlpha = 0.5; K.line(-14, -24, 14, 24, 3, '#E9E4D8'); K.line(14, -24, -14, 24, 3, '#E9E4D8'); ctx.globalAlpha = 1;
  ctx.restore();
}
// Çekmece: o = açıklık (0 kapalı, 1 açık). Açıkken ön yüz öne (aşağı) gelir, üstünde karanlık iç görünür (içindeki kart görünmez).
function cekmeceCiz(K, n, o) {
  const d = cek(n), dy = 12 * o, sk = 1 + 0.06 * o, cx = d.x + d.w / 2, w = d.w * sk;
  if (o > 0.01) {
    const ust = d.y + dy - 34 * o;
    K.poly([[cx - w / 2 + 4, d.y + dy + 2], [cx - w / 2 + 12, ust], [cx + w / 2 - 12, ust], [cx + w / 2 - 4, d.y + dy + 2]], '#3A2E24', LW * 0.6);
    K.poly([[cx - w / 2 + 12, ust], [cx + w / 2 - 12, ust], [cx + w / 2 - 16, ust + 8], [cx - w / 2 + 16, ust + 8]], '#8C7A5E', 0);
  }
  K.rect(cx - w / 2, d.y + dy, w, d.h, o > 0.01 ? '#9BAFAA' : '#93A7A2', LW * 0.8, 6);
  K.rect(cx - 39, d.y + dy + 12, 78, 54, PAL.paper, LW * 0.6, 6);
  K.text(String(n), cx, d.y + dy + 57, 46, INK, 900);
  K.rect(cx - 28, d.y + dy + 92, 56, 16, '#4A5652', LW * 0.5, 6);
}
function dolapCiz(K, acik, dusen) {
  K.rect(DL.x0 - 6 + 8, DL.y0 + 8, DL.x1 - DL.x0 + 12, FL - DL.y0 - 8, 'rgba(0,0,0,0.12)', 0, 8);
  K.rect(DL.x0 - 6, DL.y0, DL.x1 - DL.x0 + 12, FL - DL.y0, '#7C908B', LW, 8);
  K.rect(DL.x0 - 16, DL.y0 - 16, DL.x1 - DL.x0 + 32, 24, '#6A7D78', LW, 6);
  const sira = [...Array(12).keys()].map(i => i + 1).sort((a, b) => (acik[a] || 0) - (acik[b] || 0) || a - b);
  for (const n of sira) {
    // açılan çekmeceye düşen kart: çekmecenin ön yüzünün üstünde kırpılarak içine girer
    if (dusen && dusen.n === n) {
      const d = cek(n), { ctx } = K; ctx.save(); ctx.beginPath(); ctx.rect(d.x - 40, d.y - 400, d.w + 80, 400 + 12 * (acik[n] || 0) + 2); ctx.clip();
      kartCiz(K, dusen.p, dusen.a); ctx.restore();
    }
    cekmeceCiz(K, n, acik[n] || 0);
  }
}
// Kapı + sağındaki duvar parçası (giren/çıkan figüran bu parçanın arkasında kaybolur)
function kapiCiz(K, acik) { return M.kapi(K, KAPI.x, KAPI.y, KAPI.w, KAPI.h, { acik, yon: -1, ic: '#6F8A6B', renk: '#8C6A44', isik: ISIK_A }); }
function kapiOnu(K) { M.oda(K, { x0: KAPI.x + KAPI.w + 16, x1: 2000, isik: ISIK_A, duvar: 'duz', zemin: 'ahsap' }); }

function arsivArka(K, t) {
  M.oda(K, { x0: -500, x1: 2000, isik: ISIK_A, duvar: 'duz', zemin: 'ahsap' });
  // sol duvarda klasör rafı
  for (const y of [690, 850]) K.rect(-420, y, 560, 18, '#8C6A44', LW * 0.7, 3);
  const R = H.mulberry32(2261), renk = ['#C2412F', '#2F7F7A', '#D19A2E', '#5E8A4A', '#3E5A7A'];
  for (const y of [690, 850]) { let x = -400; while (x < 110) { const w = 30 + R() * 18, h = 110 + R() * 30; K.rect(x, y - h, w, h, renk[Math.floor(R() * 5)], LW * 0.6, 3); x += w + 4; } }
  // pencere (döngü: martı) ve duvar saati (döngü: saniye)
  M.pencere(K, 400, 620, 260, 220, { isik: ISIK_A, t, manzara: 'istanbul' });
  M.duvarSaati(K, 1265, 650, 44, 10.2 + t / 60, t);
}

// ═══════════════════════════ Koridor: bekleme kürsüsü ═══════════════════════════
const KK = 0.68;                                   // koridor ölçeği (arşivdekine göre)
const KUR = { x0: 400, x1: 1420, ust: 1340 };      // kürsü (arka sıra bunun üstünde durur)
const ON_SIRA = [[4, 380], [11, 550], [7, 720], [1, 890], [9, 1060], [6, 1230]];
const ARKA_SIRA = [[2, 465], [12, 635], [5, 805], [10, 975], [3, 1145], [8, 1315]];
const XD_K = 190;                                  // Defne (koridorda)
const XH_K = -260;                                 // Hikmet Bey (q2'de koridora gelmiş; q2 ve Buldum planında görünür, sayaç kadrajının dışında)
function koridorArka(K, t) {
  M.oda(K, { x0: -500, x1: 2000, isik: ISIK_K, duvar: 'cizgili', zemin: 'karo' });
  M.pencere(K, 560, 600, 300, 240, { isik: ISIK_K, t, manzara: 'istanbul' });
  M.duvarSaati(K, 1210, 720, 44, 10.2 + t / 60, t);
  // ilan panosu
  K.rect(-160, 640, 250, 190, '#B98F55', LW, 8);
  for (const [x, y, c, a] of [[-120, 670, '#F4EFE3', -0.05], [-40, 690, '#E9C99C', 0.06], [-110, 750, '#CFE3DD', 0.03]]) { const { ctx } = K; ctx.save(); ctx.translate(x + 40, y + 35); ctx.rotate(a); K.rect(-40, -35, 80, 70, c, LW * 0.5, 3); K.circ(0, -28, 5, PAL.coral, 2); ctx.restore(); }
  // kürsü
  K.rect(KUR.x0, KUR.ust, KUR.x1 - KUR.x0, FL - KUR.ust, '#A8794C', LW, 6);
  K.rect(KUR.x0 - 8, KUR.ust - 10, KUR.x1 - KUR.x0 + 16, 22, '#C08F5F', LW, 6);
  K.line(KUR.x0 + 10, KUR.ust + 80, KUR.x1 - 10, KUR.ust + 80, 4, '#8C6240');
}

// Yaka kartı (numara): göğsün üst kısmında, iple boyna asılı
function yakaKarti(K, key, p, no) {
  if (p.view === 'side') return;   // yandan görünüşte kart gövdenin önünde kalır (görünmez)
  const n = H.eklem(key, p, 'neck'), pv = H.eklem(key, p, 'pelvis'), s = p.s;
  const yan = p.view === 'side', f = p.facing || 1;
  const c = [lerp(n[0], pv[0], 0.24) + (yan ? f * 0.1 * s : 0), lerp(n[1], pv[1], 0.24)];
  const w = s * (yan ? 0.3 : 0.5), h = s * 0.4, fs = s * 0.33;
  K.line(n[0] - 0.12 * s * (yan ? 0.3 : 1), n[1] + 4, c[0] - w * 0.3, c[1] - h / 2, 3, '#C2412F');
  K.line(n[0] + 0.12 * s * (yan ? 0.3 : 1), n[1] + 4, c[0] + w * 0.3, c[1] - h / 2, 3, '#C2412F');
  K.rect(c[0] - w / 2, c[1] - h / 2, w, h, PAL.paper, Math.max(3, s * 0.022), 6);
  if (!yan) K.text(String(no), c[0], c[1] + fs * 0.36, fs, INK, 900);
}

// ═══════════════════════════ Sayaç ve soru panosu (206/212/222 düzeni) ═══════════════════════════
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
  const { ctx } = K, x0 = 70, w = 940, pad = 22, fs = 46, lh = 54;
  ctx.font = `700 ${fs}px Rubik`;
  const sat = [];
  L.forEach((m, i) => { let cur = ''; const out = [];
    for (const k of m.split(' ')) { const dn = cur ? cur + ' ' + k : k; if (ctx.measureText(dn).width > w - 2 * pad) { out.push(cur); cur = k; } else cur = dn; }
    out.push(cur); out.forEach((o, j) => sat.push({ i, o, ilk: j === 0 })); });
  const ara = 14, h = pad * 2 + sat.length * lh + ara * (L.length - 1);
  const inU = H.spring(t - tm.cd0, H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, tm.cd - 0.3, 0.3));
  ctx.save(); ctx.globalAlpha = clamp01(inU * 1.5) * out;
  ctx.translate(540, y0); ctx.scale(0.94 + 0.06 * inU, 0.94 + 0.06 * inU); ctx.translate(-540, -y0);
  K.rect(x0 + 8, y0 + 9, w, h, INK, 0, 26); K.rect(x0, y0, w, h, PAL.paper, LW, 26);
  let y = y0 + pad + lh * 0.78;
  sat.forEach((q, j) => {
    if (j && q.ilk) { y += ara; K.line(x0 + 60, y - lh * 0.78 - ara / 2 + 2, x0 + w - 60, y - lh * 0.78 - ara / 2 + 2, 3, '#C9C2B0'); }
    const g = ease.enter(seg(t, tm.cd0 + 0.15 + q.i * 0.08, 0.3));
    ctx.save(); ctx.globalAlpha *= g; ctx.translate(0, 12 * (1 - g));
    ctx.font = `700 ${fs}px Rubik`; ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.fillText(q.o, 540, y); ctx.textAlign = 'left';
    ctx.restore(); y += lh;
  });
  ctx.restore();
  return y0 + h;
}

// ═══════════════════════════ build ═══════════════════════════
const on = (key, x, o = {}) => H.kisi(key, { x, s: SC[key], ...POZ.dur, ...o, head: { tilt: 0, look: [0, 0.02], ...(o.head || {}) } });
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    h1: T('h1'), numara: T('h1:2'), birden: T('h1:4'), h1s: T('h1>'),
    h2: T('h2'), rastgele: T('h2:2'), kart: T('h2:4'), her2: T('h2:6'), yalniz: T('h2:8'), h2s: T('h2>'),
    h3: T('h3'), en: T('h3:4'), alti: T('h3:6'), cekmece3: T('h3:7'), acacak: T('h3:8'), biriniz: T('h3:9'), bulamaz: T('h3:11'), takim: T('h3:12'), h3s: T('h3>'),
    h4: T('h4'), sonra4: T('h4:2'), cekmeceler: T('h4:3'), kapanir: T('h4:4'), konusmak: T('h4:5'), isaret: T('h4:6'), kart4: T('h4:8'), yasak: T('h4:10'), h4s: T('h4>'),
    d1: T('d1'), once: T('d1:2'), butun: T('d1:3'), bakarim: T('d1:5'), istersem: T('d1:6'), iki: T('d1:7'), takas: T('d1:12'), d1s: T('d1>'),
    h5: T('h5'), kimse: T('h5:2'), baktiktan: T('h5:4'), konusamaz: T('h5:7'), h5s: T('h5>'),
    c1: T('c1'), konmadan: T('c1:1'), c1s: T('c1>'),
    d2: T('d2'), hepiniz: T('d2:4'), d2s: T('d2>'),
    q1: T('q1'), q1s: T('q1>'), q2: T('q2'), dort: T('q2') + 0.32, iki2: T('q2') + 1.04, q2s: T('q2>'),   // 'dört'/'iki' medium ile ölçüldü (small hizası 0,1–0,3 sn erken)
  };
  // Hikmet Bey'in kart bırakışları (kare 0'da 3 numaralı çekmece açık, kart elde): [çekmece, bırakış anı]
  tm.birak = [[3, 0.3, true], [8, tm.kart + 0.1], [4, tm.yalniz + 0.05]];
  // Figüran 9'un açtığı çekmeceler (h3) ve kapattığı anlar (h4)
  tm.fAc = [[7, tm.alti - 0.05], [8, tm.cekmece3 + 0.3], [3, tm.acacak + 0.45]];
  tm.fKap = [[3, tm.cekmeceler - 0.1], [8, tm.cekmeceler + 0.25], [7, tm.cekmeceler + 0.6]];
  tm.fGir = tm.h3 - 0.05; tm.fVar = tm.fGir + (1500 - 720) / 420 + 0.05;
  tm.fCik = tm.kapanir + 0.25;
  tm.k = { kor1: tm.numara + 0.25, ars2: tm.h2 - 0.25, ars3: tm.h3 - 0.3, hik: tm.konusmak - 0.15, def: tm.d1 - 0.12, iki: tm.h5 - 0.25,
    nec: tm.c1 - 0.25, tak: tm.d2 - 0.25, q: tm.q1 - 0.25, q2: tm.q2 - 0.25 };
  const KAM = {
    acilis: [1.15, 470, 1074], acilis2: [1.18, 490, 1080],
    kor1: [0.92, 850, 985], kor1b: [0.94, 852, 980],
    ars2: [1.2, 745, 1083], ars2b: [1.24, 745, 1095],
    ars3: [0.94, 830, 985], ars3b: [0.97, 830, 1000],
    hik: [1.3, 960, 1080], def: [1.38, 250, 1060],
    iki: [0.96, 560, 990], iki2: [0.98, 560, 1000],
    nec: [1.4, 430, 1122], tak: [1.12, 560, 1060], q: [1.42, 290, 1122], q2: [1.3, 45, 1110], q2b: [1.33, 40, 1112],
    sayac: [0.8, 745, 960],
  };
  const film = H.sahneler([
    { id: 'acilis', t0: 0, cam: [[0, ...KAM.acilis], [tm.numara, ...KAM.acilis2]] },
    { id: 'kor1', t0: tm.k.kor1, cam: [[0, ...KAM.kor1], [tm.h1s, ...KAM.kor1b]] },
    { id: 'ars2', t0: tm.k.ars2, cam: [[0, ...KAM.ars2], [tm.h2s, ...KAM.ars2b]] },
    { id: 'ars3', t0: tm.k.ars3, cam: [[0, ...KAM.ars3], [tm.biriniz, 1.0, 830, 1005], [tm.h3s + 0.2, ...KAM.ars3b]] },
    { id: 'hik', t0: tm.k.hik, cam: [[0, ...KAM.hik], [tm.h4s, 1.32, 960, 1082]] },
    { id: 'def', t0: tm.k.def, cam: [[0, ...KAM.def], [tm.d1s, 1.4, 255, 1062]] },
    { id: 'iki', t0: tm.k.iki, cam: [[0, ...KAM.iki], [tm.h5s, ...KAM.iki2]] },
    { id: 'nec', t0: tm.k.nec, cam: [[0, ...KAM.nec], [tm.c1s, 1.42, 440, 1122]] },
    { id: 'tak', t0: tm.k.tak, cam: [[0, ...KAM.tak], [tm.d2s, 1.14, 560, 1065]] },
    { id: 'q', t0: tm.k.q, cam: [[0, ...KAM.q], [tm.q1s, 1.44, 285, 1123]] },
    { id: 'q2', t0: tm.k.q2, cam: [[0, ...KAM.q2], [tm.q2s, ...KAM.q2b]] },
    { id: 'sayac', t0: cd0, cam: [[0, ...KAM.sayac]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, 1.45, XD_K + 40, 1150]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/zoom|aynı hedef|sert kesme sayısı/.test(w)) console.error('sahne uyarısı: ' + w);
  const tlS = { ...tl, lines: tl.lines.map(l => ({ ...l })) };
  for (const l of tlS.lines) { const k = film.kesmeler.find(c => c > l.t0 + 0.1 && c < l.t1 + 0.35); if (k && !['h1', 'h4'].includes(l.id)) l.t1 = Math.min(l.t1, k - 0.32); }
  return { tm, film, tl, tlS, tlA: { ...tl, lines: [] }, KAM };
}

// ═══════════════════════════ draw ═══════════════════════════
function itme(cam, u, z, ax, ay) {
  const z0 = cam.zoom, z1 = z0 * (1 + (z - 1) * u), wx = cam.cx + (ax - 540) / z0, wy = cam.cy + (ay - 960) / z0;
  cam.zoom = z1; cam.cx = wx - (ax - 540) / z1; cam.cy = wy - (ay - 960) / z1;
}
const ALTY = { acilis: 1340, kor1: 1360, ars2: 1340, ars3: 1360, hik: 1340, def: 1340, iki: 1360, nec: 1360, tak: 1360, q: 1360, q2: 1360 };
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.006,
  kamera(cam, t, B) {
    const { tm } = S;
    if (B.sc.id === 'sayac') itme(cam, clamp01((t - tm.cd0) / 10), 1.04, 540, 1150);
  },
  dunya(K, t, B) { const id = B.sc.id; if (id === 'kor1' || id === 'nec' || id === 'tak' || id === 'q' || id === 'q2' || id === 'sayac' || id === 'buldum') koridor(K, t, S, B); else arsiv(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    if (id === 'sayac') sorular(K, t, tm, ep.sorular || [], B.top + 116);
    if (t < tm.end && !(t >= tm.cd0 - 0.05 && t < tm.buldum - 0.05))
      H.altyazi(K, S.tlS, t, B.cam, B.heads, { y: ALTY[id] || 1340, kuyruksuz: id === 'kor1' });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

const bakF = (h, q, kx = 380, ky = 420) => [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / kx)), Math.max(-0.3, Math.min(0.55, (q[1] - h[1]) / ky))];
const KAMERA = [0, 0.02];

// ——— Hikmet Bey'in el yolu: kulpu çek, desteden kart al, çekmeceye bırak, kapat ———
function hikmetEl(t, tm, rest, deste) {
  let el = rest, w = 0.0001, tutulan = null, dusen = null;
  const acik = {};
  let kalan = 3;
  for (const [n, tD, hazir] of tm.birak) {
    const u = t - tD, k = kol(n), d = cek(n), agiz = [d.x + d.w / 2, d.y - 40];
    let o = 0;
    if (hazir) o = u < 0.35 ? 1 : 1 - W(t, tD + 0.35, 0.25);
    else o = u < -0.75 ? 0 : u < 0.35 ? W(t, tD - 0.75, 0.25) : 1 - W(t, tD + 0.35, 0.25);
    acik[n] = Math.max(acik[n] || 0, o);
    if (u >= 0) kalan--;
    if (u < -1.0 && !hazir) continue;
    if (u > 0.85) continue;
    const kulp = [k[0], k[1] + 12 * o];
    if (hazir && u < 0) { el = [agiz[0] + 10, agiz[1] - 40]; w = 1; tutulan = [agiz[0], agiz[1] - 30]; }
    else if (u < -0.75) { const g = W(t, tD - 1.0, 0.25); el = kar(rest, kulp, g); w = g; }
    else if (u < -0.5) { el = kulp; w = 1; }
    else if (u < -0.3) { const g = W(t, tD - 0.5, 0.2); el = kar(kulp, deste, g); w = 1; }
    else if (u < 0) { const g = ease.state(seg(t, tD - 0.3, 0.3)); const p = H.yay(deste, [agiz[0], agiz[1] - 30], g, 60); el = [p[0] + 10, p[1] - 10]; w = 1; tutulan = p; }
    else if (u < 0.15) { el = [agiz[0] + 10, agiz[1] - 40]; w = 1; }
    else if (u < 0.35) { const g = W(t, tD + 0.15, 0.2); el = kar([agiz[0] + 10, agiz[1] - 40], [kulp[0], kulp[1] - 30], g); w = 1; }
    else if (u < 0.6) { el = [kulp[0], kulp[1] - 30]; w = 1; }
    else { const g = W(t, tD + 0.6, 0.25); el = kar([kulp[0], kulp[1] - 30], rest, g); w = 1 - g; }
    if (u >= 0 && u < 0.2) dusen = { n, p: [agiz[0], agiz[1] - 30 + 160 * seg(t, tD, 0.18) ** 2], a: 0 };
  }
  return { el, w: Math.max(w, 0.0001), tutulan, dusen, acik, kalan: Math.max(0, kalan) };
}

// ——— Figüran 9 (arşivde): kapıdan girer, üç çekmece açar, omuz silker; h4'te kapatır, çıkar ———
function fig9(t, tm) {
  const key = YK(9), s = SC[key];
  const acik = {};
  for (const [n, ta] of tm.fAc) acik[n] = W(t, ta, 0.25);
  for (const [n, tk] of tm.fKap) if (acik[n] !== undefined) acik[n] = Math.min(acik[n], 1 - W(t, tk, 0.25));
  if (t < tm.fGir - 0.01 || t > tm.fCik + 2.2) return { p: null, acik };
  let p, R = null, expr = IF.notr, onden = false;
  const ON = (o = {}) => on(key, 720, { expr, ...o });
  if (t < tm.biriniz - 0.15) {
    p = H.yuru(key, t, { t0: tm.fGir, x0: 1500, x1: 720, hiz: 420, s, poz: { expr: IF.merak } });
    // çekmece aç: el kulpa gider (0,25 sn), çeker (0,25 sn), içine bakar
    for (const [n, ta] of tm.fAc) {
      const k = kol(n), g = pIn(t, ta - 0.28, ta + 0.5, 0.25, 0.25);
      if (g > 0.001) R = [[k[0], k[1] + 12 * W(t, ta, 0.25)], g, 'oto'];
    }
    const bak = tm.fAc.find(([, ta]) => t > ta && t < ta + 0.6);
    p.head = { ...p.head, tilt: bak ? 10 : 0 };
    p.expr = IF.merak;
  } else if (t < tm.sonra4 - 0.05) {
    onden = true; expr = IF.uzgun;
    p = ON({ expr: IF.uzgun, head: { look: [0.55, 0.05] } });
    H.omuzSilk(p, t, tm.bulamaz, 0.6);
  } else if (t < tm.fCik) {
    p = H.kisi(key, { x: 720, s, view: 'side', facing: -1, ...POZ.dur, expr: IF.notr });
    for (const [n, tk] of tm.fKap) {
      const k = kol(n), o = 1 - W(t, tk, 0.25), g = pIn(t, tk - 0.25, tk + 0.3, 0.22, 0.2);
      if (g > 0.001) R = [[k[0] + 4, k[1] - 20 + 12 * o], g, 'oto'];
    }
  } else {
    p = H.yuru(key, t, { t0: tm.fCik, x0: 720, x1: 1560, hiz: 680, s, poz: { expr: IF.notr } });
  }
  return { p, R, acik, onden };
}

function arsiv(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id;
  arsivArka(K, t);
  // kapı: figüran 9 girerken açılır, çıktıktan sonra kapanır
  const kAcik = W(t, tm.fGir - 0.35, 0.35) * (1 - W(t, tm.fCik + 2.05, 0.4));
  kapiCiz(K, kAcik);

  // Hikmet Bey: kare 0 ve h2'de dolabın sağında (820), h3'te kapıya doğru yan adımla 990'a geçer
  const hx = t < tm.h3 ? X.hik : X.hik2;
  const hp = on(HK, hx, { expr: IF.emin });
  if (t >= tm.h3 && t < tm.h3 + 1.4) H.yanAdim(hp, t, { t0: tm.h3 + 0.05, x0: X.hik, x1: X.hik2, adim: 3 });
  const deste = [hp.x + 40, 1190];
  const hE = t < tm.h3 ? hikmetEl(t, tm, H.elYeri(HK, hp, 'L', 'gogus'), [deste[0] - 6, deste[1] - 26]) : { el: null, w: 0, acik: {}, kalan: 0 };
  const f = fig9(t, tm);
  const acik = { ...hE.acik };
  for (const n in f.acik) acik[n] = Math.max(acik[n] || 0, f.acik[n]);

  // Defne (solda; kare 0, d1, h5)
  const dp = on(DF, X.def, { expr: IF.merak });
  const dO = { heads };
  let dIsaret = null, dParmak = null;
  if (t < tm.h3) dp.head.look = bakF(H.eklem(DF, dp, 'head'), hE.tutulan || deste);
  if (id === 'def') {
    dp.expr = IF.emin;
    const gK = pIn(t, tm.d1 + 0.05, tm.once - 0.1, 0.3, 0.3);            // "Ben kaptanım": el göğüste
    if (gK > 0.001) dO.L = [H.elYeri(DF, dp, 'L', 'gogus'), gK, 'A'];
    const gS = pIn(t, tm.butun - 0.2, tm.istersem - 0.1, 0.3, 0.3);      // "bütün çekmecelere": el dolabın üstünden geçer
    if (gS > 0.001) { const x = lerp(340, 700, ease.state(seg(t, tm.butun, tm.bakarim + 0.3 - tm.butun))); dO.R = [[x, 1080], gS, 'B']; dIsaret = [x + 60, 1110]; }
    const g2 = pIn(t, tm.iki - 0.2, tm.takas - 0.15, 0.25, 0.25);       // "iki": iki parmak
    if (g2 > 0.001) { dO.R = [H.elYeri(DF, dp, 'R', 'yukari'), g2, 'B']; if (g2 > 0.6) dParmak = 2; }
    const gT = pIn(t, tm.takas - 0.15, tm.d1s + 0.2, 0.25, 0.3);        // "takas": iki el göğüs önünde yer değiştirir
    if (gT > 0.001) {
      const u = ease.state(seg(t, tm.takas + 0.05, 0.45)), c = H.eklem(DF, dp, 'neck'), y = c[1] + 150;
      dO.L = [[lerp(c[0] - 70, c[0] + 60, u), y - 20 * Math.sin(Math.PI * u)], gT, 'A'];
      dO.R = [[lerp(c[0] + 70, c[0] - 60, u), y + 20 * Math.sin(Math.PI * u)], gT, 'A'];
    }
    dp.head.look = t < tm.butun - 0.1 ? KAMERA : t < tm.istersem ? [0.6, 0.25] : KAMERA;
  }
  if (id === 'iki') {
    dp.expr = IF.dusun; dp.head.look = bakF(H.eklem(DF, dp, 'head'), H.eklem(HK, hp, 'head'));
    H.onayla(dp, t, tm.konusamaz + 0.5, 1, 0.45);
  }
  const d = oyna(K, t, S.tl, DF, dp, dO);
  if (dIsaret) d.isaret('R', dIsaret);
  if (dParmak) d.parmak('R', dParmak, { yon: -Math.PI / 2 - 0.15, ac: 0.4 });

  // dolap (açık çekmeceler, düşen kart)
  dolapCiz(K, acik, hE.dusen);

  // figüran 9 (Hikmet'in arkasında kalır)
  if (f.p) {
    const fp = f.p, fO = {};
    if (f.R) fO.R = f.R;
    if (!f.onden) fp.head = { ...fp.head };
    oyna(K, t, null, YK(9), fp, fO);
    yakaKarti(K, YK(9), fp, 9);
  }

  // Hikmet Bey
  const hO = { heads };
  if (t < tm.h3) {
    hO.R = [deste, 1, 'A'];
    hO.L = [hE.el, hE.w, 'A'];
    hp.head.look = hE.w > 0.3 ? bakF(H.eklem(HK, hp, 'head'), hE.el) : id === 'acilis' ? [-0.5, 0.15] : [-0.3, 0.2];
    if (id === 'acilis' && t > 1.0) hp.head.look = KAMERA;
  } else if (id === 'ars3') {
    hp.expr = t < tm.biriniz ? IF.emin : IF.ciddi;
    hp.head.look = f.p ? bakF(H.eklem(HK, hp, 'head'), H.eklem(YK(9), f.p, 'head')) : [-0.4, 0.05];
    if (t > tm.h3s + 0.1) hp.head.look = [-0.5, 0.25];
    Object.assign(hp, POZ.belde);
  } else if (id === 'hik') {
    hp.expr = IF.ciddi; hp.head.look = KAMERA;
    const g = pIn(t, tm.konusmak - 0.1, tm.h4s + 0.1, 0.3, 0.3);
    if (g > 0.001) { hp.armL = { sh: lerp(POZ.dur.armL.sh, POZ.ikaz.armR.sh, g), el: lerp(POZ.dur.armL.el, POZ.ikaz.armR.el, g) + 9 * g * Math.sin(TAU * 2.2 * (t - tm.konusmak)) * W(t, tm.isaret - 0.2, 0.2) * (1 - W(t, tm.kart4, 0.2)) }; }
  } else if (id === 'def' || id === 'iki') {
    hp.expr = IF.emin;
    hp.head.look = bakF(H.eklem(HK, hp, 'head'), H.eklem(DF, dp, 'head'));
    if (id === 'iki') {
      const g = pIn(t, tm.h5 + 0.1, tm.baktiktan - 0.1, 0.3, 0.3);    // avuç Defne'ye açık
      if (g > 0.001) hO.L = [[hp.x - 230, 1150], g, 'A'];
      const g2 = pIn(t, tm.baktiktan, tm.h5s + 0.2, 0.3, 0.3);         // parmak sallar
      if (g2 > 0.001) hp.armR = { sh: lerp(POZ.dur.armR.sh, POZ.ikaz.armR.sh, g2), el: lerp(POZ.dur.armR.el, POZ.ikaz.armR.el, g2) };
    }
  }
  const h = oyna(K, t, S.tl, HK, hp, hO);
  if (t < tm.h3) {
    // deste (sağ elde) ve elde taşınan kart
    for (let i = 0; i < hE.kalan; i++) kartCiz(K, [h.handR[0] - 4 + i * 2, h.handR[1] - 22 - i * 4], 0.08);
    h.tut('R');
    if (hE.tutulan) { kartCiz(K, hE.tutulan, -0.1); h.tut('L'); }
  }
  // kapının sağındaki duvar (giren/çıkan figüran arkasında kaybolur)
  kapiOnu(K);
}

// ——— koridor: kürsüde iki sıra yarışmacı, Necmi (4) ön sıranın solunda, Defne en solda ———
function koridor(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id;
  koridorArka(K, t);
  const u10 = t - tm.cd0;
  const dHead = [XD_K, FL - 2.3 * SC[DF] * KK], nHead = [380, FL - 2.3 * SC[NC] * KK], hHead = [XH_K, FL - 2.3 * SC[HK] * KK];
  const yarisan = (no, x, y, i) => {
    const key = NO_KEY(no), p = H.kisi(key, { x, y, s: SC[key] * KK, ...POZ.dur, expr: IF.notr, head: { tilt: 0, look: [0, 0.02] } });
    const hd = [x, y - 2.3 * p.s];
    if (id === 'kor1') { p.head.look = [-0.35 + 0.05 * (i % 3), 0.05]; p.expr = i % 2 ? IF.merak : IF.notr; if (i % 4 === 1) H.onayla(p, t, tm.birden + 0.06 * i, 1, 0.4); }
    if (id === 'nec' || id === 'q') { p.head.look = no === 4 ? p.head.look : bakF(hd, nHead); p.expr = IF.merak; }
    if (id === 'q2') { p.head.look = bakF(hd, hHead, 520); p.expr = IF.merak; }
    if (id === 'tak') { p.head.look = no === 4 ? p.head.look : bakF(hd, dHead); p.expr = i % 3 === 0 ? IF.tebessum : IF.merak; H.onayla(p, t, tm.hepiniz + 0.06 * (i % 6), 2, 0.36); }   // herkes iki kez başını sallar (Necmi'nin şüphesiyle karşıtlık)
    if (id === 'sayac' || id === 'buldum') {
      // düşünme hareketi: her yarışmacı kendi anında eli çeneye götürür / indirir (0,4 sn, durum değişimi)
      const per = 2.4 + (i % 4) * 0.35, ph = (u10 + i * 0.83) / per, fr = (ph % 1) * per, acik = Math.floor(ph) % 2 === (i % 2);
      const g = acik ? ease.state(clamp01(fr / 0.4)) : 1 - ease.state(clamp01(fr / 0.4)), Z = i % 2 === 0 ? POZ.dusun.armR : { sh: 60, el: -150 };
      p.armR = { sh: lerp(POZ.dur.armR.sh, Z.sh, g), el: lerp(POZ.dur.armR.el, Z.el, g) };
      if (i % 2) Object.assign(p, POZ.belde);
      p.expr = (u10 + i) % 7 < 3.5 ? IF.dusun : IF.dusun2;
      p.head.look = [0.32 * Math.sin(TAU * u10 / (4 + i * 0.37) + i), 0.08 + 0.08 * Math.sin(TAU * u10 / (3.1 + i * 0.21) + i * 1.7)];
    }
    return { key, p };
  };
  // arka sıra (kürsüde)
  ARKA_SIRA.forEach(([no, x], i) => { const { key, p } = yarisan(no, x, KUR.ust, i + 6); oyna(K, t, null, key, p, {}); yakaKarti(K, key, p, no); });
  // ön sıra (Necmi hariç)
  ON_SIRA.forEach(([no, x], i) => {
    if (no === 4) return;
    const { key, p } = yarisan(no, x, FL, i); oyna(K, t, null, key, p, {}); yakaKarti(K, key, p, no);
  });
  // Necmi (4)
  const np = H.kisi(NC, { x: 380, s: SC[NC] * KK, ...POZ.dur, expr: IF.tebessum, head: { tilt: 0, look: [0, 0.02] } });
  const nO = { heads };
  if (id === 'kor1') { np.head.look = [-0.35, 0.05]; np.expr = IF.merak; }
  if (id === 'nec') {
    np.expr = IF.emin;
    np.head.look = t < tm.konmadan ? [0.6, 0.05] : t < tm.c1s - 0.3 ? KAMERA : [0.5, 0.05];
    const g = pIn(t, tm.c1 + 0.1, tm.c1s + 0.2, 0.3, 0.3);
    if (g > 0.001) nO.R = [[np.x + 120, FL - 1.35 * np.s], g, 'B'];
  }
  if (id === 'tak') {
    // tat (yalnız görüntü): herkes Defne'ye inanıp başını sallarken Necmi "hepiniz"de kameraya döner, gözlerini kısar, eli belinde
    const sp = W(t, tm.hepiniz + 0.15, 0.3);
    np.expr = sp > 0.5 ? IF.supheli : IF.tebessum; np.head.look = sp > 0.5 ? KAMERA : bakF(nHead, dHead);
    if (sp > 0.001) { np.armL = { sh: lerp(POZ.dur.armL.sh, POZ.belde.armL.sh, sp), el: lerp(POZ.dur.armL.el, POZ.belde.armL.el, sp) }; np.head.tilt = 11 * sp; }
  }
  if (id === 'q2') { np.expr = IF.dusun; np.head.look = bakF(nHead, hHead, 520); }
  if (id === 'q') {
    np.expr = t < tm.q1s ? IF.merak : IF.dusun; np.head.look = bakF(nHead, dHead);
    const g = pIn(t, tm.q1 + 0.05, tm.q1s + 0.2, 0.3, 0.3);
    if (g > 0.001) nO.R = [[np.x + 90, FL - 1.5 * np.s], g, 'B'];
  }
  if (id === 'sayac' || id === 'buldum') {
    Object.assign(np, POZ.dusun); np.expr = u10 < 5 ? IF.dusun : IF.dusun2;
    np.head.look = id === 'buldum' ? bakF(nHead, dHead) : [-0.25 + 0.3 * Math.sin(TAU * u10 / 4.4 + 0.5), 0.1 + 0.1 * Math.sin(TAU * u10 / 3.1)];
  }
  const n = oyna(K, t, S.tl, NC, np, nO);
  if (id === 'nec' && nO.R && nO.R[1] > 0.6) n.parmak('R', 5, { yon: -0.2, ac: 0.6 });
  yakaKarti(K, NC, np, 4);

  // Defne (kaptan; en solda)
  const dp = H.kisi(DF, { x: XD_K, s: SC[DF] * KK, ...POZ.dur, expr: IF.merak, head: { tilt: 0, look: [0, 0.02] } });
  const dO = { heads };
  let dParmak = null;
  if (id === 'kor1') dp.head.look = [0.4, 0.05];
  if (id === 'nec') { dp.head.look = bakF(dHead, nHead); dp.expr = IF.merak; }
  if (id === 'tak') {
    dp.expr = IF.emin; dp.head.look = t < tm.hepiniz ? [0.55, 0.05] : KAMERA;
    const g = pIn(t, tm.d2 + 0.05, tm.d2s + 0.2, 0.3, 0.3);
    if (g > 0.001) dO.R = [[XD_K + 105, FL - 1.5 * dp.s], g, 'B'];   // takımı gösterir: el Necmi'nin başına değil, omuz altındaki boşluğa
    Object.assign(dp, POZ.belde);
  }
  if (id === 'q') { dp.expr = IF.merak; dp.head.look = bakF(dHead, nHead); }
  if (id === 'q2') { dp.expr = IF.dusun; dp.head.look = bakF(dHead, hHead, 520); }
  if (id === 'sayac') {
    Object.assign(dp, POZ.dusun); dp.expr = u10 < 5 ? IF.dusun : IF.dusun2;
    dp.head.look = [0.25 + 0.3 * Math.sin(TAU * u10 / 5.1 + 2.2), 0.08 + 0.1 * Math.sin(TAU * u10 / 2.9)];
    dp.head.tilt = 3 * Math.sin(TAU * u10 / 4.2);
  }
  if (id === 'buldum') { dp.expr = IF.gulus; dp.y -= H.buldumHop(t, tm.buldum, 40); }
  const d = oyna(K, t, S.tl, DF, dp, dO);
  if (dParmak) d.parmak(dParmak[0], dParmak[1], { yon: -Math.PI / 2 + (dParmak[0] === 'R' ? 0.2 : -0.2), ac: 0.45 });
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem(DF, dp, 'head'), { son: tm.proof, k: dp.s / 245 });

  // Hikmet Bey (q2: "Peki ya…" sorusu; "Peki"de tek kaş kalkık, "dört"te dört, "iki"de iki parmak)
  if (id === 'q2' || id === 'buldum') {
    const hp = H.kisi(HK, { x: XH_K, s: SC[HK] * KK, ...POZ.dur, expr: IF.kas, head: { tilt: 0, look: bakF(hHead, dHead, 520) } });
    if (t > tm.dort + 0.3) hp.expr = IF.emin;
    if (id === 'buldum') hp.expr = IF.tebessum;
    const hO = { heads };
    let hParmak = null;
    const g4 = pIn(t, tm.dort - 0.2, tm.iki2 - 0.1, 0.25, 0.25), g2 = pIn(t, tm.iki2 - 0.15, tm.q2s + 0.3, 0.25, 0.3);
    if (g4 > 0.001) { hO.R = [H.elYeri(HK, hp, 'R', 'yukari'), g4, 'B']; if (g4 > 0.6) hParmak = ['R', 4]; }
    if (g2 > 0.001) { hO.L = [H.elYeri(HK, hp, 'L', 'yukari'), g2, 'B']; if (g2 > 0.6) hParmak = ['L', 2]; }
    const h = oyna(K, t, S.tl, HK, hp, hO);
    if (hParmak) h.parmak(hParmak[0], hParmak[1], { yon: -Math.PI / 2 + (hParmak[0] === 'R' ? 0.2 : -0.2), ac: 0.45 });
  }
}
