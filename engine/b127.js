// Bölüm 127 · ESNAF LOKANTASI (v4 "hikâye" dili, bilgi mantığı, cevapsız tasarım; storyboard: hikayeler/bolum_127_v5.md).
// Logline: Öğle arası esnaf lokantası; Hikmet Bey altı menüden birini ısmarlar, gürültüde Necmi yalnız çorbayı, Defne yalnız
// yemeği duyar. Defne "bilmiyorum", Necmi "ben de bilmiyordum, şimdi biliyorum" der. Hikmet Bey ne ısmarladı?
// Gösterme (belge): garsonun sesi ve dudağı yok (eli ağzını örter), kazandan çorba rengi, tabağa konan yemek yok; kamera,
// parmak ya da bakış menü tahtasında hiçbir satırda durmaz (tahta yalnız bütün olarak, geniş planda okunur; itme tahtanın
// ortasına göre simetrik). Yakın planlar mutfaktan ters açıdır: tahta kameranın arkasında kalır, kadraja hiç girmez.
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Yan karakterler (kadroya eklenmez; kartlar dondurulmuş) ═══════════════════════════
// Garson: siyah yelek, beyaz gömlek, uzun beyaz önlük, ince bıyık, yana taralı saç (108'in İsmet'inden ayrı siluet: önlük + yelek).
// Müşteriler (arka planda, ters açıda): uzaktan, küçük; konuşmazlar.
const GA = 'b127_garson', M1 = 'b127_musteri1', M2 = 'b127_musteri2', M3 = 'b127_musteri3', M4 = 'b127_musteri4';
if (!H.CARDS[GA]) {
  const g = H.CARDS.genc, d = H.CARDS.defne;
  H.CARDS[GA] = {
    ...g, key: GA, name: 'Garson', role: 'garson (yan karakter)', seed: 1271,
    head: { w: 0.9, h: 1.0, ear: 0.12 }, neck: 0.07,
    torso: { ...g.torso, len: 0.9, shoulder: 0.64, hip: 0.58, depth: 0.42, belly: 0.02, color: '#2B2D31', shade: '#1F2124' },
    arm: { ...g.arm, w: 0.16, color: '#F4F2EC', shade: '#D9D6CC' },
    leg: { ...g.leg, color: '#2B2D31', shade: '#1F2124' },
    shoe: { ...g.shoe, color: '#1E1712' },
    skin: '#DCA37A', skinShade: '#C2895F', hair: '#231B16',
    eyes: { gap: 0.33, w: 0.18, h: 0.22, y: 0.04 },
    features: ['vest', 'hairSlick', 'mustacheThin'],
  };
  const musteri = (key, name, seed, base, o) => ({
    ...base, key, name, role: 'müşteri (figüran)', seed,
    torso: { ...base.torso, color: o.renk, shade: o.golge }, arm: { ...base.arm, color: o.renk, shade: o.golge },
    skin: o.ten, skinShade: o.tenG, hair: o.sac, features: o.f,
  });
  H.CARDS[M1] = musteri(M1, 'Müşteri', 1277, g, { renk: '#3D4F7A', golge: '#2F3F63', ten: '#D7A07A', tenG: '#BE865F', sac: '#2A211C', f: ['hairSpiky'] });   // genç, saçlı (Necmi'ye benzemesin)
  H.CARDS[M2] = musteri(M2, 'Müşteri', 1278, d, { renk: '#5E7F6E', golge: '#4B6858', ten: '#EDC19C', tenG: '#D4A47E', sac: '#8E8A86', f: ['bun', 'glassesReading'] });
  H.CARDS[M3] = musteri(M3, 'Müşteri', 1279, g, { renk: '#4E6A86', golge: '#3F576E', ten: '#E0AA82', tenG: '#C69068', sac: '#2A211C', f: ['tie', 'hairSlick'] });
  H.CARDS[M4] = musteri(M4, 'Müşteri', 1280, g, { renk: '#B5482A', golge: '#963B22', ten: '#C9946C', tenG: '#AE7A54', sac: '#1E1816', f: ['hoodie', 'hairMessy'] });   // genç, gözlüksüz (Necmi'ye benzemesin)
}

// ═══════════════════════════ Ölçüler ═══════════════════════════
// Ana mekân (müşteri tarafından tezgâha bakış). Tezgâh zemini 1500; ön sıra (Necmi, Hikmet, garson, Defne) kameraya yakın,
// büyük ölçekte (zemin 1760): yüzler tahtanın hemen altından başlar, kadrajı doldurur. Kazan solda, ocak sağda (kadraj kenarı).
const F = 1.15, ZEMIN = 1760;
const BOY = { hikmet: 250, defne: 245, necmi: 225, [GA]: 222 };
const X = { necmi: 246, hikmet: 560, garson: 874, defne: 1196 };
const TEZ = { ust: 1238, x0: -500, x1: 1950 };          // tezgâh üstü
const KAZAN = { x: 40, w: 190, ust: 1086 };            // çorba kazanı (tezgâh arkasında, Necmi'nin yanında)
const OCAK = [[1440, 104], [1545, 92]];                  // ocaktaki iki tava (x, genişlik)
const TAHTA = { cx: 710, w: 1180, ust: 341, boy: 80, ara: 88, pad: 26 };
TAHTA.alt = TAHTA.ust + 2 * TAHTA.pad + 6 * TAHTA.ara;  // ≈ 798
TAHTA.x0 = TAHTA.cx - TAHTA.w / 2; TAHTA.x1 = TAHTA.cx + TAHTA.w / 2;
const MENU = ['Mercimek + köfte', 'Mercimek + kuru fasulye', 'Ezogelin + tavuk', 'Ezogelin + kuru fasulye', 'Yayla + köfte', 'Yayla + kuru fasulye'];
const MASA_ON = 1590;                                   // öndeki müşteri masasının üst kenarı (bacakları örter)
// Ters açılar (mutfaktan bakış): ayrı dünya bölgeleri
const OXK = 4200, OXO = 6600;                           // kazan tarafı (Necmi), ocak tarafı (Defne)
const TT = 1480;                                        // ters açıda tezgâh üstü (kameraya yakın)

const KEY = { necmi: 'necmi', defne: 'defne', hikmet: 'hikmet', garson: GA };
const kisiA = (k, o = {}) => H.kisi(KEY[k], { x: X[k], y: ZEMIN, s: BOY[KEY[k]] * F, ...POZ.dur, ...o });
const kisiT = (k, x, o = {}) => H.kisi(KEY[k], { x, y: 1500, s: BOY[KEY[k]], ...POZ.dur, ...o });

const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.12, open: 0, w: 0.95 },
  sevimli: { brow: 0.06, browTilt: -0.12, eye: 1.05, pupil: 0.9, curve: 0.36, open: 0, w: 0.9 },
  emin: { brow: -0.02, browTilt: 0.16, eye: 0.95, pupil: 1, curve: 0.26, open: 0, w: 0.9 },
  dikkat: { brow: 0.1, browTilt: -0.08, eye: 1.12, pupil: 0.85, curve: 0.04, open: 0, w: 0.8 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  kararsiz: { brow: 0.08, browTilt: -0.24, eye: 1.0, pupil: 0.95, curve: -0.04, open: 0, w: 0.85 },
  tebessum: { brow: 0.04, browTilt: -0.08, eye: 0.9, pupil: 1, curve: 0.5, open: 0, w: 1.0 },
  seslen: { brow: 0.12, browTilt: -0.1, eye: 1.1, pupil: 0.9, curve: 0.1, open: 0, w: 0.8 },
  calis: { brow: 0.02, browTilt: 0.05, eye: 0.9, pupil: 1, curve: 0.1, open: 0, w: 0.9 },
};

// ═══════════════════════════ Pano (ekran; 123 düzeni: konuşulan cümle yazılır ve kalır) ═══════════════════════════
const PANO = { x0: 62, x1: 1018, tx0: 98, tx1: 916, boy: 44, lh: 48, rp: 3, gap: 4, pad: 10, alt: 1418, hapPad: 12 };
function panoDuzen(ctx, rows, sayacSatiri = false) {
  const Wd = PANO.tx1 - PANO.tx0;
  ctx.font = `700 ${PANO.boy}px Rubik`; const sp = ctx.measureText(' ').width;
  const out = rows.map(r => {
    ctx.font = `900 ${PANO.boy - 4}px Rubik`; const hw = ctx.measureText(r.ad).width + 2 * PANO.hapPad;
    const tok = [{ s: r.ad, hap: true, w: Math.max(hw, 52) }, ...r.metin.split(' ').map(s => { ctx.font = `700 ${PANO.boy}px Rubik`; return { s, w: ctx.measureText(s).width }; })];
    const lines = []; let cur = [], x = 0;
    for (const k of tok) {
      if (cur.length && x + sp + k.w > Wd) { lines.push(cur); cur = []; x = 0; }   // devam satırı sola yaslı (uzun ad etiketiyle sayaç hapına yer kalır)
      const px = cur.length ? x + sp : x; cur.push({ ...k, x: px }); x = px + k.w;
    }
    lines.push(cur);
    return { ...r, lines, h: lines.length * PANO.lh + 2 * PANO.rp + (r.sayac ? 12 : 0) };
  });
  const ek = sayacSatiri ? 60 : 0;   // sayaç kendi satırında (yazının üstüne binmez)
  const top = PANO.alt - (2 * PANO.pad + out.reduce((a, r) => a + r.h, 0) + PANO.gap * (out.length - 1) + ek);
  let y = top + PANO.pad; for (const r of out) { r.y = y; y += r.h + PANO.gap; }
  const kr = out[out.length - 1], ln = kr.lines[kr.lines.length - 1], son = ln[ln.length - 1];
  // sayaç: "SEN DE DÜŞÜN!" ilk satırın son (kısa) satır ucunda, sayı rozeti ikinci satırın son satır ucunda (pano alçak kalır)
  const ucY = r => r.y + PANO.rp + (r.lines.length - 1) * PANO.lh + PANO.lh * 0.5;
  const sayacYer = { hap: ucY(out[0]), rozet: ucY(out[out.length - 1]) };
  return { rows: out, top, sayacYer };
}
function panoCiz(K, t, P) {
  const { ctx } = K;
  if (t < P.rows[0].t0 - 0.16) return;   // ilk satır gelmeden boş pano çizilmez
  K.rect(PANO.x0 + 8, P.top + 10, PANO.x1 - PANO.x0, PANO.alt - P.top, INK, 0, 22);
  K.rect(PANO.x0, P.top, PANO.x1 - PANO.x0, PANO.alt - P.top, '#FBF6EA', LW, 22);
  for (const r of P.rows) {
    const a = ease.enter(seg(t, r.t0 - 0.16, 0.14));
    const base = i => r.y + PANO.rp + i * PANO.lh + PANO.lh * 0.76;
    if (a <= 0) continue;
    ctx.save(); ctx.globalAlpha = a;
    const akt = clamp01(Math.min(seg(t, r.t0 - 0.16, 0.14), 1 - seg(t, r.t1 + 0.3, 0.3)));
    if (akt > 0.01) K.rect(PANO.x0 + 12, r.y, PANO.x1 - PANO.x0 - 24, r.h, H.mixHex('#FBF6EA', '#F5DF9C', akt), 0, 14);
    r.lines.forEach((ln, i) => {
      for (const k of ln) {
        if (k.hap) { K.rect(PANO.tx0 + k.x, base(i) - 38, k.w, 48, r.dolgu, LW * 0.7, 12); K.text(r.ad, PANO.tx0 + k.x + k.w / 2, base(i) - 1, PANO.boy - 4, r.yazi, 900); }
        else K.text(k.s, PANO.tx0 + k.x, base(i), PANO.boy, INK, 700, 'left');
      }
    });
    ctx.restore();
  }
}
// Sayaç: panonun son satırının boş ucunda (yüzlere ve tahtaya binmez)
function sayac(K, t, t1, P, { dur = 10 } = {}) {
  const t0 = t1 - dur;
  if (t < t0 - 0.05 || t >= t1) return;
  const { ctx } = K, inU = H.spring(t - (t0 - 0.05), H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, t1 - 0.3, 0.3));
  const left = Math.max(0, t1 - t), n = Math.min(dur, Math.ceil(left - 1e-6)), since = 1 - (left % 1 || 1);
  const pulse = 1 + 0.16 * (1 - ease.enter(clamp01(since / 0.35)));
  ctx.font = '900 44px Rubik'; const bw = ctx.measureText('SEN DE DÜŞÜN!').width + 36;
  const hot = n <= 3, r = 34, px = 916 - bw / 2, x = 916 - r - 4;
  ctx.save(); ctx.translate(x, P.sayacYer.rozet); ctx.scale(inU * out, inU * out);
  K.circ(5, 7, r, INK, 0); K.circ(0, 0, r, PAL.paper, LW);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r - 8, -Math.PI / 2, -Math.PI / 2 + TAU * (left / dur)); ctx.closePath();
  ctx.fillStyle = hot ? PAL.coral : PAL.mustard; ctx.fill();
  K.circ(0, 0, r * 0.74, PAL.paper, LW * 0.8);
  ctx.save(); ctx.scale(pulse, pulse); K.text(String(Math.max(n, 0)), 0, 16, 44, hot ? PAL.red : INK, 900); ctx.restore();
  ctx.restore();
  ctx.save(); ctx.translate(px, P.sayacYer.hap); ctx.scale(inU * out, inU * out);
  K.rect(-bw / 2 + 5, -25 + 6, bw, 50, INK, 0, 25); K.rect(-bw / 2, -25, bw, 50, PAL.mustard, LW, 25);
  K.text('SEN DE DÜŞÜN!', 0, 16, 44, INK, 900);
  ctx.restore();
}

// ═══════════════════════════ Nesneler ═══════════════════════════
const CELIK = '#B9C3C0', CELIK2 = '#9AA6A3', CELIK3 = '#D7DEDB';
function tepsi(K, [x, y], w = 200, aci = 0) {   // kahverengi plastik lokanta tepsisi (üstten hafif bakış); y: tepsinin orta hattı
  const { ctx } = K, h = w * 0.3; ctx.save(); ctx.translate(x, y); ctx.rotate(aci);
  K.rect(-w / 2, -h / 2 + 8, w, h, '#6B3A22', LW * 0.7, 12);
  K.rect(-w / 2, -h / 2, w, h, '#9C5634', LW * 0.7, 12);
  K.rect(-w / 2 + 12, -h / 2 + 8, w - 24, h - 16, '#B5683F', 0, 8);
  K.rect(-w * 0.32, -h * 0.28, w * 0.26, h * 0.5, '#F4EFE4', 3, 4);                      // peçete
  K.line(-w * 0.27, -h * 0.12, -w * 0.11, -h * 0.12, 4, CELIK2);                         // kaşık
  K.line(w * 0.06, -h * 0.2, w * 0.36, h * 0.14, 5, CELIK2); K.circ(w * 0.06, -h * 0.2, 7, CELIK3, 3);
  ctx.restore();
}
function kazanCiz(K, cx, ust, w, t, kepce = 0, kb = 0.5) {   // çelik çorba kazanı, kapağı kapalı; kepçe sapı kapağın çentiğinden çıkar
  const { ctx } = K, h = w * 1.05;
  K.rect(cx - w / 2, ust, w, h, CELIK, LW, 10);
  K.rect(cx - w / 2 + 10, ust + 10, w * 0.16, h - 20, CELIK3, 0, 6);
  K.line(cx - w / 2, ust + h * 0.35, cx + w / 2, ust + h * 0.35, 4, CELIK2);
  for (const s of [-1, 1]) K.rect(cx + s * (w / 2 + 6) - 14, ust + 18, 28, 16, CELIK2, LW * 0.6, 6);   // kulplar
  ctx.beginPath(); ctx.ellipse(cx, ust, w / 2 + 8, w * 0.1, 0, Math.PI, 0); ctx.lineTo(cx + w / 2 + 8, ust + 4); ctx.lineTo(cx - w / 2 - 8, ust + 4); ctx.closePath(); K.fs(CELIK3, LW * 0.8);
  K.rect(cx - 16, ust - w * 0.1 - 18, 32, 18, '#2F3336', LW * 0.6, 6);                    // kapak tutamağı
  const a = -0.95 + 0.12 * Math.sin(kepce);                                              // kepçe sapı (karıştırırken döner)
  if (!kb) return null;
  const p0 = [cx + w * 0.32, ust - 2], p1 = [p0[0] + Math.cos(a) * w * kb, p0[1] + Math.sin(a) * w * kb];
  H.strokeLine(ctx, p0, p1, 16, INK); H.strokeLine(ctx, p0, p1, 8, CELIK3);
  return p1;
}
function tencere(K, cx, ust, w, t, { kapak = 0 } = {}) {   // kapaklı tencere; kapak: 0..1 aralanma (buhar puf eder)
  const { ctx } = K, h = w * 0.7;
  K.rect(cx - w / 2, ust, w, h, '#C9D0CD', LW, 8);
  K.rect(cx - w / 2 + 8, ust + 8, w * 0.14, h - 16, CELIK3, 0, 5);
  for (const s of [-1, 1]) K.rect(cx + s * (w / 2 + 4) - 10, ust + 12, 20, 12, CELIK2, LW * 0.5, 5);
  const ky = ust - 10 * kapak, ka = -0.18 * kapak;
  ctx.save(); ctx.translate(cx + w * 0.4 * kapak * 0.2, ky); ctx.rotate(ka);
  ctx.beginPath(); ctx.ellipse(0, 0, w / 2 + 6, w * 0.11, 0, Math.PI, 0); ctx.lineTo(w / 2 + 6, 4); ctx.lineTo(-w / 2 - 6, 4); ctx.closePath(); K.fs(CELIK3, LW * 0.7);
  K.circ(0, -w * 0.11 - 6, 9, '#2F3336', LW * 0.5);
  ctx.restore();
  return [cx, ky - w * 0.11 - 6];
}
function tava(K, cx, ust, w, t, { sap = 1 } = {}) {   // siyah döküm tava, içinde cızırdayan köfteler; sap sağa
  const { ctx } = K, h = w * 0.16;
  if (sap) { K.rect(cx + w / 2 - 6, ust + h * 0.25, w * 0.55, h * 0.42, '#2A2522', LW * 0.7, h * 0.2); }
  ctx.beginPath(); ctx.moveTo(cx - w / 2 - 8, ust); ctx.lineTo(cx + w / 2 + 8, ust); ctx.lineTo(cx + w / 2 - 10, ust + h); ctx.lineTo(cx - w / 2 + 10, ust + h); ctx.closePath(); K.fs('#2F2B28', LW);
  K.line(cx - w / 2 - 4, ust + 3, cx + w / 2 + 4, ust + 3, 5, '#5A534D');
  const n = 5, r = w * 0.075;
  for (let i = 0; i < n; i++) { const x = cx - w * 0.34 + i * w * 0.17, j = 1.5 * Math.sin(TAU * (t * 2.3 + i * 0.37)); K.ell(x, ust - r * 0.45 + j, r, r * 0.62, '#7A4A2E', LW * 0.6); K.ell(x - r * 0.25, ust - r * 0.6 + j, r * 0.35, r * 0.18, '#9B6646', 0); }
}
function onluk(K, p, key) {   // garsonun uzun beyaz önlüğü (belden dize)
  const pel = H.eklem(key, p, 'pelvis'), s = p.s;
  K.rect(pel[0] - 0.36 * s, pel[1] - 0.12 * s, 0.72 * s, 0.82 * s, '#F7F5EF', LW * 0.7, 10);
  K.line(pel[0] - 0.36 * s, pel[1] - 0.06 * s, pel[0] + 0.36 * s, pel[1] - 0.06 * s, 4, '#D9D6CC');
}
function defter(K, el, s) {   // garsonun sipariş defteri (arkası dönük; yazısı görünmez)
  K.rect(el[0] - 0.13 * s, el[1] - 0.2 * s, 0.26 * s, 0.32 * s, '#7A4E2E', LW * 0.6, 4);
  K.rect(el[0] - 0.13 * s, el[1] - 0.2 * s, 0.26 * s, 0.05 * s, '#5C3920', 0, 2);
}
function cayBardagi(K, x, y, k = 1) {   // y: tabağın altı
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.ellipse(0, -4, 30, 8, 0, 0, TAU); K.fs('#E8E2D4', LW * 0.5);
  ctx.beginPath(); ctx.moveTo(-17, -66); ctx.quadraticCurveTo(-19, -44, -10, -36); ctx.quadraticCurveTo(-19, -18, -13, -8); ctx.lineTo(13, -8);
  ctx.quadraticCurveTo(19, -18, 10, -36); ctx.quadraticCurveTo(19, -44, 17, -66); ctx.closePath(); K.fs('#B4521E', LW * 0.5);
  K.rect(-16, -66, 32, 8, '#F2EBDD', 0, 2);
  ctx.restore();
}
function surahi(K, x, y, k = 1) {   // su sürahisi (y: dibi)
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(-40, -90); ctx.quadraticCurveTo(-30, -120, -22, -128); ctx.lineTo(24, -128); ctx.lineTo(40, -140); ctx.lineTo(30, -118); ctx.quadraticCurveTo(40, -100, 40, -90); ctx.lineTo(34, 0); ctx.closePath(); K.fs('#DDEBEA', LW * 0.6);
  ctx.beginPath(); ctx.moveTo(-36, -60); ctx.lineTo(36, -60); ctx.lineTo(34, -4); ctx.lineTo(-34, -4); ctx.closePath(); K.fs('#A9D2D3', 0);
  ctx.restore();
}
function ekmekSepeti(K, x, y, k = 1) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  for (const [dx, dy, a] of [[-26, -40, -0.3], [8, -46, 0.1], [34, -36, 0.4]]) { ctx.save(); ctx.translate(dx, dy); ctx.rotate(a); K.rect(-16, -30, 32, 56, '#E3B26A', 4, 12); K.line(-8, -10, 8, -14, 3, '#B9853F'); ctx.restore(); }
  ctx.beginPath(); ctx.moveTo(-62, -34); ctx.lineTo(62, -34); ctx.lineTo(48, 0); ctx.lineTo(-48, 0); ctx.closePath(); K.fs('#B98A4E', LW * 0.6);
  for (let i = -2; i <= 2; i++) K.line(i * 22, -30, i * 18, -4, 3, '#8E6534');
  ctx.restore();
}
function tuzluk(K, x, y, k = 1, c = '#F4EFE4') { const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); K.rect(-13, -48, 26, 48, c, 4, 6); K.rect(-13, -58, 26, 14, CELIK, 4, 5); ctx.restore(); }
function pecetelik(K, x, y, k = 1) { const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); K.rect(-40, -56, 80, 56, '#F7F3EA', 4, 4); K.rect(-48, -26, 96, 26, '#C2412F', LW * 0.5, 4); ctx.restore(); }

// ═══════════════════════════ Ana mekân: tezgâh ve menü tahtası ═══════════════════════════
const ODA = 'b127_lokanta';
function tahtaCiz(K) {   // altı satır, aynı boyda, aynı renkte; hiçbir satır öne çıkmaz
  const { x0, w, ust, alt, pad, ara, boy } = TAHTA;
  K.rect(x0 + 10, ust + 12, w, alt - ust, INK, 0, 14);
  K.rect(x0 - 16, ust - 16, w + 32, alt - ust + 32, '#8C5C36', LW, 14);
  K.rect(x0, ust, w, alt - ust, '#28463C', LW * 0.8, 6);
  for (let i = 0; i < 6; i++) K.text(MENU[i], x0 + 44, ust + pad + ara * i + ara * 0.74, boy, '#F4EFE4', 700, 'left');
  // tebeşir tozu (düz, sabit lekeler; yazıya değmez)
  for (const [dx, dy] of [[0.86, 0.12], [0.92, 0.55], [0.82, 0.9]]) K.circ(x0 + dx * w, ust + dy * (alt - ust), 6, '#3A5A50', 0);
}
M.mekanEkle(ODA, {
  gen: [-700, 2200], dongu: ['kazan buharı', 'tencere kapağı', 'duvar saati'],
  arka(K, t) {
    const { ctx } = K;
    K.rect(-900, -1400, 3200, 3000, '#E6D3A8', 0, 0);                   // boyalı duvar
    // fayans (tezgâh arkası, mutfak duvarı alt yarısı)
    K.rect(-900, 860, 3200, 700, '#EEF0EA', 0, 0);
    for (let y = 860; y < 1560; y += 56) K.line(-900, y, 2300, y, 2, '#CDD3CC');
    for (let x = -900; x < 2300; x += 56) K.line(x, 860, x, 1560, 2, '#CDD3CC');
    K.line(-900, 860, 2300, 860, LW, INK);
    // davlumbaz kenarları (tahtanın iki yanında, yukarıda)
    for (const [xa, xb] of [[-620, 120], [1300, 2040]]) { ctx.beginPath(); ctx.moveTo(xa, 120); ctx.lineTo(xb, 120); ctx.lineTo(xb + 70, 420); ctx.lineTo(xa - 70, 420); ctx.closePath(); K.fs(CELIK, LW); K.rect(xa - 70, 420, xb - xa + 140, 34, CELIK2, LW * 0.7, 4); }
    // raf: bakır sahan ve tabak yığını (davlumbazın altında, yan duvarda)
    K.rect(-560, 690, 520, 22, '#8C5C36', LW * 0.7, 4); for (let i = 0; i < 4; i++) K.ell(-500 + i * 120, 662, 48, 28, '#C27A3A', LW * 0.5);
    K.rect(1380, 690, 520, 22, '#8C5C36', LW * 0.7, 4); for (let i = 0; i < 5; i++) K.rect(1410 + i * 96, 600, 74, 90, '#F4EFE4', LW * 0.5, 8);
    // döngü 3: duvar saati (davlumbazın altında, sağda)
    M.duvarSaati(K, 1560, 560, 50, 12.5 + t / 3600, t);
    tahtaCiz(K);
  },
});
function tezgahCiz(K) {   // tezgâh (müşteri tarafı): çelik üst, fayanslı ön yüz
  const { ust, x0, x1 } = TEZ;
  K.rect(x0, ust + 30, x1 - x0, 1600 - ust, '#C9765A', LW, 0);
  for (let x = x0; x < x1; x += 110) K.rect(x + 8, ust + 52, 94, 94, '#D98A6C', 0, 6);
  for (let x = x0; x < x1; x += 110) K.rect(x + 8, ust + 158, 94, 94, '#D98A6C', 0, 6);
  K.rect(x0 - 10, ust, x1 - x0 + 20, 36, CELIK3, LW, 6);
}
function onMasa(K) {   // kameranın önündeki müşteri masası (bacakları örter; boş zemin kalmaz)
  const y = MASA_ON;
  K.rect(-900, y, 3200, 1400, '#F4EFE4', LW, 0);
  for (let x = -900; x < 2300; x += 120) K.rect(x, y, 60, 1400, '#E4D9C3', 0, 0);           // kareli örtü
  for (let yy = y + 60; yy < y + 1400; yy += 120) K.rect(-900, yy, 3200, 60, 'rgba(194,65,47,0.16)', 0, 0);
  K.line(-900, y, 2300, y, LW, INK);
  ekmekSepeti(K, 70, y + 150, 1.5); surahi(K, 1360, y + 190, 1.45); cayBardagi(K, 520, y + 150, 1.5); cayBardagi(K, 980, y + 160, 1.5);
  tuzluk(K, 740, y + 130, 1.4); tuzluk(K, 800, y + 130, 1.4, '#3A3530'); pecetelik(K, 230, y + 280, 1.5);
  for (const [x, yy] of [[480, 330], [1060, 340]]) { K.ell(x, y + yy, 150, 44, '#F7F3EA', LW * 0.7); K.ell(x, y + yy - 4, 104, 28, '#EDE6D6', 0); K.line(x + 150, y + yy - 30, x + 190, y + yy + 40, 8, CELIK2); }   // boş tabaklar, çatal
  cayBardagi(K, 770, y + 420, 1.9); ekmekSepeti(K, 1290, y + 470, 1.6); surahi(K, 120, y + 560, 1.7);
}

// ═══════════════════════════ Ters açı mekânları (mutfaktan salona bakış) ═══════════════════════════
function salonArka(K, ox, t, yan) {   // yan: 'kazan' | 'ocak' (farklı duvar parçası)
  const { ctx } = K;
  K.rect(ox - 1200, -200, 2400, 1700, '#EAD9B4', 0, 0);
  K.rect(ox - 1200, 1060, 2400, 500, '#A8743F', 0, 0); K.line(ox - 1200, 1060, ox + 1200, 1060, LW, INK);   // lambri
  for (let x = ox - 1200; x < ox + 1200; x += 90) K.line(x, 1066, x, 1500, 3, '#8C5C36');
  if (yan === 'kazan') {
    M.pencere(K, ox - 330, 690, 300, 250, { isik: M.ISIK.gunduz, t, manzara: 'istanbul', marti: true });   // döngü: martı
    M.duvarSaati(K, ox + 330, 760, 44, 12.5 + t / 3600, t);
    K.rect(ox + 170, 600, 120, 96, '#7A4E2E', LW * 0.7, 4); K.rect(ox + 182, 612, 96, 72, '#9FC9C2', 0, 2);
  } else {
    K.rect(ox - 460, 640, 210, 160, '#7A4E2E', LW * 0.7, 4); K.rect(ox - 446, 654, 182, 132, '#E7C46A', 0, 2);
    K.line(ox - 436, 760, ox - 355, 690, 5, '#3E6A80'); K.line(ox - 355, 690, ox - 274, 760, 5, '#3E6A80');
    // döngü: tavan vantilatörü (sürekli, doğrusal dönüş)
    const fx = ox + 230, fy = 560; K.line(fx, 300, fx, fy - 10, 6, INK);
    for (let i = 0; i < 3; i++) { const a = t * 3.2 + i * TAU / 3; ctx.beginPath(); ctx.ellipse(fx + Math.cos(a) * 80, fy + Math.sin(a) * 9, 82, 12, 0, 0, TAU); K.fs('#8C5C36', LW * 0.6); }
    K.circ(fx, fy, 18, '#5C3920', LW * 0.6);
  }
}
function musteriCiz(K, t, key, x, y, s, o = {}) {   // oturan müşteri (masanın arkasında; yalnız gövdenin üstü)
  if (o.B) { const e = o.B.ekr([x, y - 2.4 * s]); if (e[0] < 150 || e[0] > 880) return; }   // kenarda yarım yüz kalmasın
  const p = H.kisi(key, { x, y, s, ...POZ.rahat, expr: IF.notr, head: { tilt: 0, look: o.look || [0, 0.1] } });
  if (o.cay) { const u = o.cay(t); if (u > 0.01) p.armR = { sh: lerp(20, 40, u), el: lerp(-60, -150, u) }; }
  oyna(K, t, null, key, p, {});
}
function masaArka(K, x, y, w) { K.rect(x - w / 2, y, w, 40, '#F4EFE4', LW * 0.7, 6); K.rect(x - w / 2, y + 40, w, 260, '#E4D9C3', LW * 0.7, 0); }
function tersTezgah(K, ox) {   // kameraya yakın tezgâh: çelik üst + mutfak tarafı raf
  K.rect(ox - 1200, TT, 2400, 50, CELIK3, LW, 4);
  K.rect(ox - 1200, TT + 50, 2400, 900, '#9AA6A3', LW, 0);
  K.rect(ox - 1200, TT + 170, 2400, 18, '#7E8A87', 0, 0);
  for (let x = ox - 1150; x < ox + 1150; x += 70) K.ell(x, TT + 150, 30, 12, '#F4EFE4', 3);   // tabak yığını kenarları
  K.rect(ox - 1200, TT + 230, 2400, 14, '#5F6A68', 0, 0);   // kepçe askısı
  for (let x = ox - 1130; x < ox + 1150; x += 150) { K.line(x, TT + 236, x, TT + 380, 9, INK); K.line(x, TT + 236, x, TT + 380, 4, CELIK3); K.ell(x, TT + 400, 30, 22, CELIK, LW * 0.6); }
  for (let x = ox - 1080; x < ox + 1150; x += 300) K.rect(x, TT + 460, 120, 180, x % 600 ? '#E9C46A' : '#F4EFE4', LW * 0.5, 6);   // asılı bezler
}

// ═══════════════════════════ build ═══════════════════════════
const KART_ALT = 528;
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05, cevap: T('d3>') + 0.15,
    h1: T('h1'), alti: T('h1:2'), h1s: T('h1>'), h1b: T('h1b'), corba: T('h1b:1'), kazana: T('h1b:2'), yemek: T('h1b:3'), ocaga: T('h1b:4'), h1bs: T('h1b>'),
    h2a: T('h2a'), corbayi: T('h2a:4'), h2as: T('h2a>'), h2b: T('h2b'), yemegi: T('h2b:4'), h2bs: T('h2b>'),
    h3a: T('h3a'), h3as: T('h3a>'), h3b: T('h3b'), h3bs: T('h3b>'),
    d1: T('d1'), bilmem: T('d1:3'), d1s: T('d1>'), n2: T('n2'), simdi: T('n2:3'), n2s: T('n2>'), h4: T('h4'), h4s: T('h4>'),
  };
  tm.kes = { necmiT: tm.h2a - 0.3, defneT: tm.h2b - 0.3, genis2: tm.h3a - 0.3, defneY: tm.d1 - 0.3, necmiY: tm.n2 - 0.3, sayac: tm.h4 - 0.3 };
  const L = id => tl.lines.find(x => x.id === id);
  const satir = (id, ad, dolgu, yazi, metin, o = {}) => ({ id, ad, dolgu, yazi, metin, t0: L(id).t0, t1: L(id).t1, ...o });
  const R = {
    d1: satir('d1', 'Defne Hanım', PAL.coral, '#FBF6EA', 'Hangi menü olduğunu bilmiyorum.'),
    n2: satir('n2', 'Necmi Bey', PAL.teal, '#FBF6EA', 'Ben de bilmiyordum; şimdi biliyorum.'),
  };
  const ctx = document.createElement('canvas').getContext('2d');
  const P = { d1: panoDuzen(ctx, [R.d1]), iki: panoDuzen(ctx, [R.d1, R.n2]) };
  // Kameralar [zoom, cx, cy]. Ana mekân: tahta paneli kartın hemen altında (ekran y 548), yatayda güvenli alanın ortasında.
  const ana = z => [z, Math.round(TAHTA.cx + (540 - 505) / z), Math.round(TAHTA.ust + (960 - 548) / z)];
  const zA = 0.7, zS = 0.67, zS2 = 0.72;   // açılış, sayaç geniş, sayaç yakın grup (tahta yazısı ekranda 56 / 54 / 58 px); pano altta (alt 1418), yüzler panonun üstünde
  const nx = OXK + 130, dx = OXO - 130;
  const KAM = {
    acik: ana(zA), g2: ana(0.71), sayac: ana(zS), sayac2: ana(zS2),
    necmiT: [1.55, nx - 65, 1009],
    defneT: [1.55, dx + 71, 958],
    defneY: [1.62, dx + 68, 1008],
    necmiY: [1.62, nx - 62, 1046],
    buldum: [1.4, dx + 60, 990],
  };
  tm.kes.sayac2 = tm.cd0 + 5;
  const film = H.sahneler([
    { id: 'genis', t0: 0, ana: true, cam: [[0, ...KAM.acik], [tm.kes.necmiT - 0.1, zA * 1.02, KAM.acik[1], KAM.acik[2] + 4]] },
    { id: 'necmiT', t0: tm.kes.necmiT, ters: 'kazan', cam: [[0, ...KAM.necmiT], [tm.kes.defneT - 0.1, KAM.necmiT[0] * 1.04, KAM.necmiT[1] + 6, KAM.necmiT[2]]] },
    { id: 'defneT', t0: tm.kes.defneT, ters: 'ocak', cam: [[0, ...KAM.defneT], [tm.kes.genis2 - 0.1, KAM.defneT[0] * 1.04, KAM.defneT[1] - 6, KAM.defneT[2]]] },
    { id: 'genis2', t0: tm.kes.genis2, ana: true, cam: [[0, ...KAM.g2], [tm.h3b, KAM.g2[0] * 1.025, KAM.g2[1], KAM.g2[2] + 4], [tm.kes.defneY - 0.1, KAM.g2[0] * 1.05, KAM.g2[1], KAM.g2[2] + 8]] },
    { id: 'defneY', t0: tm.kes.defneY, ters: 'ocak', pano: 'd1', cam: [[0, ...KAM.defneY], [tm.kes.necmiY - 0.1, KAM.defneY[0] * 1.03, KAM.defneY[1], KAM.defneY[2]]] },
    { id: 'necmiY', t0: tm.kes.necmiY, ters: 'kazan', pano: 'iki', cam: [[0, ...KAM.necmiY], [tm.kes.sayac - 0.1, KAM.necmiY[0] * 1.03, KAM.necmiY[1], KAM.necmiY[2]]] },
    { id: 'sayac', t0: tm.kes.sayac, ana: true, pano: 'iki', cam: [[0, ...KAM.sayac], [tm.cd0, ...KAM.sayac]] },
    { id: 'sayac2', t0: tm.kes.sayac2, ana: true, pano: 'iki', cam: [[0, ...KAM.sayac2], [tm.cd - 1, ...KAM.sayac2]] },
    { id: 'buldum', t0: tm.buldum - 0.05, ters: 'ocak', kisa: true, cam: [[0, ...KAM.buldum]] },
    { id: 'cevap', t0: tm.cevap, ters: 'ocak', kesme: false, cam: [[0, ...KAM.buldum], [tm.end - 0.2, KAM.buldum[0] * 1.03, KAM.buldum[1], KAM.buldum[2]]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef|zoom/.test(w)) console.error('sahne uyarısı: ' + w);
  // Altyazı balonu: Hikmet'in anlatımı (h1–h3b). d1/n2 panoda yazılı; h4'ü kart taşır.
  const tlS = { ...tl, lines: tl.lines.filter(l => ['h1', 'h1b', 'h2a', 'h2b', 'h3a', 'h3b', 'd3', 'd4', 'd6'].includes(l.id)) };
  return { tm, film, tl, tlS, tlA: { ...tl, lines: [] }, P, KAM };
}

// ═══════════════════════════ draw ═══════════════════════════
// Bekleyişte doğrusal itme: zoom ×(1 + z u), çapa (ax, ay) ekranda sabit
function itme(cam, u, z, ax, ay) {
  const z0 = cam.zoom, z1 = z0 * (1 + z * u), wx = cam.cx + (ax - 540) / z0, wy = cam.cy + (ay - 960) / z0;
  cam.zoom = z1; cam.cx = wx - (ax - 540) / z1; cam.cy = wy - (ay - 960) / z1;
}
const YA0 = 1330;
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.006,
  kamera(cam, t, B) {
    if (B.sc.id === 'sayac' || B.sc.id === 'sayac2') {   // iki planda da doğrusal itme, tahtanın yatay ortasına çapalı: hiçbir satır öne çıkmaz
      // çapa yüz hizasında: yüzler panoya kaymaz, tahta simetrik büyür ve kartın altında kalır
      const a = [540 + (TAHTA.cx - cam.cx) * cam.zoom, 960 + (1150 - cam.cy) * cam.zoom];
      const t1 = B.sc.id === 'sayac' ? S.tm.kes.sayac2 : S.tm.buldum - 0.05;
      itme(cam, clamp01((t - B.sc.t0) / (t1 - B.sc.t0)), 0.025, a[0], a[1]);
    }
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S;
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    if (B.sc.pano) { const P = S.P[B.sc.pano]; panoCiz(K, t, P); if (B.sc.id === 'sayac' || B.sc.id === 'sayac2') sayac(K, t, tm.cd, P, { dur: ep.cdSure || 10 }); }
    if (t < tm.end) H.altyazi(K, S.tlS, t, B.cam, B.heads, { y: YA0, kuyruksuz: !B.sc.ana, split: { h3a: 5 } });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

// ═══════════════════════════ Dünya ═══════════════════════════
const bakA = (k, p, q) => { const h = H.eklem(KEY[k] || k, p, 'head'); return [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.2, Math.min(0.4, (q[1] - h[1]) / 420))]; };
function sahne(K, t, S, B) {
  const sc = B.sc;
  if (sc.ana) anaSahne(K, t, S, B);
  else if (sc.ters === 'kazan') kazanTers(K, t, S, B);
  else if (sc.ters === 'ocak') ocakTers(K, t, S, B);
}

// ——— Ana mekân: geniş plan ———
function anaSahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id;
  M.mekanCiz(K, ODA, 'arka', t);
  const sayacta = id === 'sayac' || id === 'sayac2';
  const HEADS = {}; for (const k of Object.keys(X)) HEADS[k] = H.eklem(KEY[k], kisiA(k), 'head');
  // tezgâh arkası: kazan (solda) ve ocak (sağda). Tencere kapağı kaynadıkça ara ara hoplar.
  const kepce = TAU * t / 2.6;
  const kapakU = (() => { const ph = ((t + 0.7) % 3.4) / 3.4; return ph < 0.16 ? Math.sin(Math.PI * ph / 0.16) * 0.5 : 0; })();
  kazanCiz(K, KAZAN.x, KAZAN.ust, KAZAN.w, t, kepce, 0.35);
  H.buhar(K, KAZAN.x - 20, KAZAN.ust - 30, t, { k: 0.75, n: 2, periyot: 2.4, renk: '#FFFFFF' });   // döngü 1: kazan buharı
  K.rect(OCAK[0][0] - 80, TEZ.ust - 64, 300, 70, '#3A3D42', LW, 6);   // ocak (tezgâhın üstünde görünür, Defne'nin yanında)
  for (const [i, [x, w]] of OCAK.entries()) { for (let j = -2; j <= 2; j++) H.alev(K, x + j * w * 0.17, TEZ.ust - 64, 0.45, t, { i: i * 5 + j + 2 }); tava(K, x, TEZ.ust - 80 - w * 0.16, w * 1.15, t, { sap: i === 1 }); }   // ocak: tava + alev (kazandan ayrışır)
  H.buhar(K, OCAK[0][0], TEZ.ust - 110, t + 1.1, { k: 0.5, n: 2, periyot: 1.9, renk: '#E9E4DA' });
  tezgahCiz(K);
  // ——— ön sıra ———
  // Hikmet: kare 0'da garsona eğilmiş, elini ağzına siper etmiş (siparişi alçak sesle söyledi; duyulmaz).
  // 0,3 sn'de doğrulur ve kameraya döner. "Altı"da sol avucu açılır (tahtaya uzanmaz, satır göstermez).
  const hp = kisiA('hikmet', { expr: IF.sevimli, head: { tilt: 0, look: [0, 0.05] } });
  const fis = 1 - W(t, 0.3, 0.4);
  hp.lean = -6 * fis; hp.head.tilt = 8 * fis; hp.head.look = kar([0, 0.05], [0.6, 0.1], fis);
  const konusH = [[tm.h1, tm.h1s], [tm.h1b, tm.h1bs], [tm.h3a, tm.h3as], [tm.h3b, tm.h3bs], [tm.h4, tm.h4s]].some(([a, b]) => t >= a - 0.1 && t < b + 0.2);
  if (konusH) hp.expr = IF.emin;
  // h1b'de Hikmet garsona bakar; h3a'da "İkisi"nde iki avucunu iki yana açar (Necmi ve Defne'ye)
  const gb = pIn(t, tm.h1b + 0.1, tm.h1bs, 0.3); if (gb > 0.01) hp.head.look = kar(hp.head.look, bakA('hikmet', hp, HEADS.garson), gb * 0.8);
  const ikisi = Math.max(pIn(t, tm.h3a + 0.05, tm.h3as - 0.3, 0.3), 0);
  const altiAc = pIn(t, tm.alti - 0.1, tm.h1s + 0.2, 0.3);
  const hO = { heads };
  const hAgiz = (() => { const h = H.eklem('hikmet', hp, 'head'); return [h[0] + 0.2 * hp.s, h[1] + 0.3 * hp.s]; })();
  if (fis > 0.01) hO.R = [hAgiz, fis, 'A'];   // siparişi fısıldarken eli ağzının yanında (ağız görünmez)
  const alcak = (sd, u) => { const q = kar(H.elYeri('hikmet', hp, sd, 'gogus'), H.elYeri('hikmet', hp, sd, 'yan'), u); return [q[0], q[1] + 0.42 * hp.s]; };   // avuç bel hizasında: komşunun yüzüne binmez
  if (altiAc > 0.01) hO.L = [alcak('L', 0.55), altiAc, 'B'];
  if (ikisi > 0.01) { hO.L = [alcak('L', 0.6), ikisi, 'B']; hO.R = [alcak('R', 0.6), ikisi, 'B']; }
  if (id === 'genis2') H.onayla(hp, t, tm.h3b + 0.5, 1, 0.36);
  if (sayacta) {   // sayaçta Hikmet keyifle bekler: kameraya bakar, ara ara Necmi'ye ve Defne'ye göz atar (tahtaya değil)
    hp.expr = IF.sevimli;
    const u = t - tm.cd0; hp.head.look = [0.28 * Math.sin(TAU * u / 6.4), 0.1];
    Object.assign(hp, POZ.rahat);
  }
  // Garson: önce defterine yazar; h1b'de sağ elini ağzına siper edip önce sola (kazana), sonra sağa (ocağa) seslenir.
  // Ağzı elinin arkasında kalır; sesi duyulmaz, sözü yazılmaz. Sayaçta tezgâhı siler.
  const gp = kisiA('garson', { expr: IF.notr, head: { tilt: 0, look: [-0.3, 0.12] } });
  const s1 = pIn(t, tm.corba - 0.25, tm.kazana + 0.35, 0.22), s2 = pIn(t, tm.yemek - 0.2, tm.h1bs + 0.25, 0.22);
  const sesU = Math.max(s1, s2);
  const yazU = sayacta ? 1 : 1 - W(t, tm.corba - 0.5, 0.3);   // sayaçta yine defterine yazar (yazı görünmez)
  const gO = {};
  const defterEl = [X.garson - 0.24 * gp.s, ZEMIN - 1.62 * gp.s];
  if (yazU > 0.01) {
    gp.head.look = [-0.15, 0.4]; gp.expr = IF.calis;
    gO.L = [defterEl, yazU, 'A'];
    gO.R = [[defterEl[0] + 26 + 10 * Math.sin(TAU * t * 2.2), defterEl[1] - 18 + 5 * Math.sin(TAU * t * 3.1)], yazU, 'A'];
  }
  let gAgiz = null;
  if (sesU > 0.01) {
    gp.expr = IF.seslen;
    const yon = s1 >= s2 ? -1 : 1;
    gp.head.look = [0.7 * yon * sesU, -0.05]; gp.head.tilt = 9 * yon * sesU;
    const h = H.eklem(GA, gp, 'head'); gAgiz = [h[0] + yon * 0.14 * gp.s, h[1] + 0.27 * gp.s];
    gO.R = [gAgiz, sesU, 'A'];   // eli ağzına siper: ağız elin arkasında kalır, söz görünmez
  }
  // Necmi ve Defne: tepsileriyle bekler. Çorba seslenirken Necmi garsona döner (duyar); yemek seslenirken Defne döner.
  const np = kisiA('necmi', { expr: IF.notr, head: { tilt: 0, look: [0.15, 0.2] } });
  const dp = kisiA('defne', { expr: IF.notr, head: { tilt: 0, look: [-0.15, 0.3] } });
  const nDuy = pIn(t, tm.corba - 0.15, tm.kazana + 0.6, 0.25), dDuy = pIn(t, tm.yemek - 0.15, tm.ocaga + 0.6, 0.25);
  if (nDuy > 0.01) { np.head.look = kar(np.head.look, bakA('necmi', np, HEADS.garson), nDuy); np.expr = IF.dikkat; np.head.tilt = -6 * nDuy; }
  if (dDuy > 0.01) { dp.head.look = kar(dp.head.look, bakA('defne', dp, HEADS.garson), dDuy); dp.expr = IF.dikkat; dp.head.tilt = 6 * dDuy; }
  if (konusH && !(t >= tm.h1b - 0.1 && t < tm.h1bs + 0.2)) { np.head.look = bakA('necmi', np, HEADS.hikmet); dp.head.look = bakA('defne', dp, HEADS.hikmet); }
  if (id === 'genis2') {   // "öbürünün hangi yarıyı" sırasında Necmi ile Defne birbirine bakar; "doğru düşünür"de ikisi de başını sallar
    const bak = pIn(t, tm.h3a + 1.2, tm.h3as + 0.4, 0.3);
    if (bak > 0.01) { np.head.look = kar(np.head.look, [0.62, 0.22], bak); dp.head.look = kar(dp.head.look, [-0.62, 0.22], bak); }
    H.onayla(np, t, tm.h3b + 0.75, 1, 0.34); H.onayla(dp, t, tm.h3b + 0.95, 1, 0.34);
  }
  if (sayacta) {   // Necmi bildiği için sakin gülümser, Defne'ye bakar; Defne düşünür, eli çenesinde (bakışlar tahtaya değil)
    const u = t - tm.cd0;
    np.expr = IF.tebessum; np.head.look = [0.5 + 0.08 * Math.sin(TAU * u / 4.3), 0.18];
    dp.expr = IF.dusun; dp.head.look = [-0.22 + 0.2 * Math.sin(TAU * u / 3.7), 0.3 + 0.05 * Math.sin(TAU * u / 5.1)];
  }
  const nT = [X.necmi + 10, ZEMIN - 0.82 * np.s];
  const dT = [X.defne - 6, ZEMIN - 0.84 * dp.s];
  const nw = 0.36 * np.s, dw = 0.36 * dp.s;
  const nO = { heads, L: [[nT[0] - nw, nT[1]], 1, 'A'], R: [[nT[0] + nw, nT[1]], 1, 'A'] };
  const dTek = sayacta ? W(t, tm.kes.sayac + 0.5, 0.4) : 0;   // sayaçta Defne tepsiyi tek elle tutar, sağ eli çenesine gider
  const dO = { heads, L: [[dT[0] - dw, dT[1]], 1, 'A'] };
  if (dTek < 0.5) dO.R = [[dT[0] + dw, dT[1]], 1, 'A'];
  else dp.armR = { sh: 18, el: -168 };
  // çizim: Necmi, Defne, Hikmet, garson (soldan sağa üst üste binmez)
  const n = oyna(K, t, S.tl, 'necmi', np, nO); tepsi(K, nT, 0.9 * np.s); n.tut('L'); n.tut('R');
  const hk = oyna(K, t, S.tl, 'hikmet', hp, hO);
  if (fis > 0.3) H.grip(K, 'hikmet', hk.handR, hp.s * 1.2);
  const ga = oyna(K, t, null, GA, gp, gO);
  onluk(K, gp, GA);
  if (yazU > 0.01) { defter(K, ga.handL, gp.s); ga.tut('L'); }
  if (gAgiz && sesU > 0.3) H.grip(K, GA, ga.handR, gp.s * 1.35);
  const d = oyna(K, t, S.tl, 'defne', dp, dO); tepsi(K, dT, 0.9 * dp.s, dTek * 0.05); d.tut('L'); if (dTek < 0.5) d.tut('R');
  heads.hikmet = hk.head; heads.necmi = n.head; heads.defne = d.head;
  onMasa(K);
}

// ——— Ters açı: kazan tarafı (Necmi) ———
// Mutfaktan bakış: önde kapaklı kazan (solda), arkada tezgâhın öbür yanında Necmi; uzakta iki müşteri ve pencere.
// Garson Necmi'nin solunda, kadraj dışında kalır; Necmi kulağını o yana verir.
function kazanTers(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, ox = OXK;
  salonArka(K, ox, t, 'kazan');
  // uzaktaki müşteriler (kazanın kapağının üstünde görünür)
  const nx = ox + 130;
  musteriCiz(K, t, M1, nx - 310, 1290, 118, { B, look: [0.4, 0.15], cay: tt => { const ph = ((tt + 0.4) % 4.2) / 4.2; return ph < 0.3 ? Math.sin(Math.PI * ph / 0.3) : 0; } });
  musteriCiz(K, t, M2, nx - 190, 1296, 116, { B, look: [-0.4, 0.15] });
  masaArka(K, nx - 250, 1150, 360);   // masa müşterilerin önünde: oturdukları belli
  const np = kisiT('necmi', nx, { expr: IF.dikkat, head: { tilt: 0, look: [-0.55, 0.05] } });
  const nO = { heads };
  const tep = [nx + 4, 1316];   // tepsi elde, bel hizasında (tezgâh daha aşağıda)
  if (id === 'necmiT') {
    // "Gürültüde" kulağına el siper eder, garsonun olduğu yana (sol) eğilir; "çorbayı"da baş sallar
    const kulak = pIn(t, tm.kes.necmiT + 0.05, tm.h2as - 0.2, 0.3);
    np.head.tilt = -7 * kulak; np.lean = -3 * kulak;
    if (kulak > 0.01) np.armL = { sh: lerp(12, 150, kulak), el: lerp(-10, -120, kulak) };
    else nO.L = [[tep[0] - 90, tep[1]], 1, 'A'];
    nO.R = [[tep[0] + 90, tep[1]], 1, 'A'];
    H.onayla(np, t, tm.corbayi + 0.1, 1, 0.36);
    if (t > tm.corbayi + 0.1) np.expr = IF.emin;
  } else {
    // n2: "Ben de bilmiyordum" Defne'ye bakar (sol), "şimdi biliyorum"da gülümser, baş sallar; tahtaya bakmaz
    np.head.look = [-0.5, 0.08]; np.expr = IF.dusun;
    if (t >= tm.simdi - 0.05) { np.expr = IF.tebessum; }
    H.onayla(np, t, tm.n2s - 0.1, 1, 0.38);
    nO.L = [[tep[0] - 90, tep[1]], 1, 'A']; nO.R = [[tep[0] + 90, tep[1]], 1, 'A'];
    const el = pIn(t, tm.simdi - 0.1, tm.n2s + 0.4, 0.3);   // "şimdi biliyorum"da sağ eli göğsüne gelir
    if (el > 0.01) nO.R = [kar([tep[0] + 90, tep[1]], H.elYeri('necmi', np, 'R', 'gogus'), el), 1, 'A'];
  }
  const n = oyna(K, t, S.tl, 'necmi', np, nO);
  if (id === 'necmiT' && np.armL && np.armL.sh > 100) { const h = H.eklem('necmi', np, 'head'); H.grip(K, 'necmi', [h[0] - 0.5 * np.s, h[1] + 0.06 * np.s], np.s * 1.15); }   // kulağa siper el
  tepsi(K, tep, 230); if (nO.L) n.tut('L'); if (nO.R && (id !== 'necmiY' || pIn(t, tm.simdi - 0.1, tm.n2s + 0.4, 0.3) < 0.5)) n.tut('R');
  heads.necmi = n.head;
  tersTezgah(K, ox);
  // önde kapaklı kazan (kameraya yakın, büyük); kepçe sapı döner
  kazanCiz(K, nx - 300, 1300, 300, t, 0, 0);
  H.buhar(K, nx - 330, 1240, t, { k: 1.1, n: 3, periyot: 2.4, renk: '#FFFFFF' });
}

// ——— Ters açı: ocak tarafı (Defne) ———
function ocakTers(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, ox = OXO;
  salonArka(K, ox, t, 'ocak');
  const dx = ox - 130;
  musteriCiz(K, t, M3, dx + 185, 1290, 118, { B, look: [0.35, 0.15] });
  musteriCiz(K, t, M4, dx + 300, 1296, 114, { B, look: [-0.35, 0.15], cay: tt => { const ph = ((tt + 1.9) % 4.6) / 4.6; return ph < 0.28 ? Math.sin(Math.PI * ph / 0.28) : 0; } });
  masaArka(K, dx + 240, 1150, 380);
  const dp = kisiT('defne', dx, { expr: IF.dikkat, head: { tilt: 0, look: [0.55, 0.05] } });
  const dO = { heads };
  const tep = [dx - 4, 1290];
  let tutL = true, tutR = true;
  if (id === 'defneT') {
    const kulak = pIn(t, tm.kes.defneT + 0.05, tm.h2bs - 0.15, 0.3);
    dp.head.tilt = 7 * kulak; dp.lean = 3 * kulak;
    if (kulak > 0.01) { dp.armR = { sh: lerp(16, 150, kulak), el: lerp(-30, -120, kulak) }; tutR = false; }
    else dO.R = [[tep[0] + 92, tep[1]], 1, 'A'];
    dO.L = [[tep[0] - 92, tep[1]], 1, 'A'];
    H.onayla(dp, t, tm.yemegi + 0.1, 1, 0.36);
    if (t > tm.yemegi + 0.1) dp.expr = IF.emin;
  } else if (id === 'defneY') {
    // d1: Necmi'ye (sağa) bakar; "bilmiyorum"da omuz silker, avuçlar açılır
    dp.head.look = [0.5, 0.08]; dp.expr = IF.kararsiz;
    const om = pIn(t, tm.bilmem - 0.15, tm.d1s + 0.5, 0.28);
    if (om > 0.01) { dp.armL = { sh: lerp(12, 24, om), el: lerp(-10, 92, om) }; dp.armR = { sh: lerp(16, 24, om), el: lerp(-30, 92, om) }; dp.head.tilt = 7 * om; tutL = tutR = false; }
    else { dO.L = [[tep[0] - 92, tep[1]], 1, 'A']; dO.R = [[tep[0] + 92, tep[1]], 1, 'A']; }
  } else {   // buldum / cevap (arşiv)
    dp.expr = { ...IF.tebessum, curve: 0.7 }; dp.head.look = [0, 0.05];
    dp.armR = { sh: 165, el: -10 }; tutR = false; dO.L = [[tep[0] - 92, tep[1]], 1, 'A'];
    dp.y -= H.buldumHop(t, tm.buldum);
  }
  const d = oyna(K, t, S.tl, 'defne', dp, dO);
  if (id === 'defneT' && dp.armR && dp.armR.sh > 100) { const h = H.eklem('defne', dp, 'head'); H.grip(K, 'defne', [h[0] + 0.5 * dp.s, h[1] + 0.06 * dp.s], dp.s * 1.15); }
  tepsi(K, tep, 230);
  if (tutL && dO.L) d.tut('L'); if (tutR && dO.R) d.tut('R');
  heads.defne = d.head;
  if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem('defne', dp, 'head'), { son: tm.proof });
  tersTezgah(K, ox);
  // önde ocak: iki kapaklı tencere, altlarında alev (döngü), birinin kapağı ara ara aralanır
  const oy = TT + 4;
  K.rect(dx + 20, oy - 10, 560, 40, '#3A3D42', LW, 6);
  // ocak tarafı kazandan ayrışsın: tencere yok; iki büyük tava, altlarında görünür alev, üstünde cızırtı dumanı
  for (const [i, [x, w]] of [[0, [dx + 170, 240]], [1, [dx + 400, 210]]]) {
    for (let j = -2; j <= 2; j++) H.alev(K, x + j * w * 0.17, oy - 8, 0.85, t, { i: i * 5 + j + 2 });
    tava(K, x, oy - 26 - w * 0.16, w, t, { sap: i === 1 });
    H.buhar(K, x, oy - 60 - w * 0.16, t, { k: 0.8, n: 2, periyot: 1.8, renk: '#E9E4DA' });
  }
}
