// Bölüm 123 · BACANAKLAR (v4 "hikâye" dili, kâğıt-kalem mantık bulmacası, cevapsız tasarım; storyboard: hikayeler/bolum_123_v5.md).
// Kitap bilmecesinden uyarlama (Kıvrak Zeka 1, s. 110): metin ve adlar alınmadı; adlar ve kurgu bizim, sayılar ve ilişkiler aynen.
// Logline: Hikmet Bey'in bayram sofrasında dört kız kardeş ve dört eş; yaşlar belli, kimin kiminle evli olduğu belli değil.
// Sofradakiler beş ipucunu şakalaşarak söyler; her ipucu alttaki panoda yazılı kalır, sayaçta beş ipucu tek panoda okunur.
// Oturma düzeni: kızlar solda (Gönül, Türkan, Sevim, Nermin), eşler sağda (Celal, Kemal, Ahmet, Tarık), ortada Hikmet Bey.
// Hiçbir çift yan yana ya da karşı karşıya değil (aynı sıra ve ayna sırası denetlendi); kimse eşine bakmaz, eşine şaka yapmaz.
// Herkes benzer yaşta görünür: beyaz saç, kırışık yok. Cevap (arşiv, kesilir): Gönül–Ahmet, Sevim–Tarık, Nermin–Kemal, Türkan–Celal.
// Her kare t'nin saf fonksiyonudur; Math.random yok.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Yan karakterler (kadroya eklenmez; karakter kartları dondurulmuş) ═══════════════════════════
// Hepsi otuz yaş dolayında: koyu saç, beyaz yok, kırışık yok. Kanal kadrosundan (Hikmet, Defne, Necmi, Kerem) ayrı siluet ve palet.
const K_ = { gonul: 'b123_gonul', turkan: 'b123_turkan', sevim: 'b123_sevim', nermin: 'b123_nermin', celal: 'b123_celal', kemal: 'b123_kemal', ahmet: 'b123_ahmet', tarik: 'b123_tarik' };
if (!H.CARDS[K_.gonul]) {
  const d = H.CARDS.defne, g = H.CARDS.genc;
  const kadin = (key, name, seed, o) => ({
    ...d, key, name, role: 'kız kardeş (yan karakter)', seed,
    head: { w: 0.9, h: 1.0, ear: 0.11 }, neck: 0.06,
    torso: { ...d.torso, len: 0.78, shoulder: 0.6, hip: 0.6, depth: 0.4, belly: 0, color: o.renk, shade: o.golge },
    arm: { ...d.arm, w: 0.16, color: o.kol || o.renk, shade: o.kolG || o.golge },
    leg: { ...d.leg, color: '#3A3530', shade: '#2C2824' },
    skin: o.ten, skinShade: o.tenG, hair: o.sac, top: o.ust || '#F1E6D2', scarf: o.fular || d.scarf, scarfDot: '#F4EAD2',
    eyes: { gap: 0.34, w: 0.2, h: 0.25, y: 0.04 }, features: o.f,
  });
  const erkek = (key, name, seed, o) => ({
    ...g, key, name, role: 'damat (yan karakter)', seed,
    head: { w: o.bw || 0.88, h: 1.0, ear: 0.12 }, neck: 0.07,
    torso: { ...g.torso, len: 0.9, shoulder: 0.68, hip: 0.6, depth: 0.44, belly: o.gobek || 0.03, color: o.renk, shade: o.golge },
    arm: { ...g.arm, w: 0.18, color: o.kol || o.renk, shade: o.kolG || o.golge },
    leg: { ...g.leg, color: '#34383E', shade: '#272A2F' },
    shoe: { ...g.shoe, color: '#2A1E17' },
    skin: o.ten, skinShade: o.tenG, hair: o.sac, tie: o.kravat || '#8E2A2E',
    eyes: { gap: 0.33, w: 0.18, h: 0.22, y: 0.04 }, features: o.f,
  });
  // Gönül: koyu kahve topuz, yeşil bluz, küpe. Türkan: uzun siyah saç, gül kurusu kazak, kedi gözlük.
  // Sevim: kısa kızıl kahve dağınık saç, çelik mavisi bluz, küpe. Nermin: geriye taralı kahve saç, deniz yeşili hırka, hardal fular.
  H.CARDS[K_.gonul] = kadin(K_.gonul, 'Gönül', 1231, { renk: '#4F8A63', golge: '#3F7050', ten: '#EDC19C', tenG: '#D4A47E', sac: '#3B2A22', f: ['bun', 'earrings', 'lashes'] });
  H.CARDS[K_.turkan] = kadin(K_.turkan, 'Türkan', 1233, { renk: '#B5527A', golge: '#964263', ten: '#E4B38E', tenG: '#CB9872', sac: '#1E1816', f: ['hairLong', 'glassesCat', 'lashes'] });
  H.CARDS[K_.sevim] = kadin(K_.sevim, 'Sevim', 1235, { renk: '#3F7F9C', golge: '#326781', ten: '#F0C8A6', tenG: '#D8AC88', sac: '#7A3E24', f: ['hairMessy', 'earrings', 'lashes'] });
  H.CARDS[K_.nermin] = kadin(K_.nermin, 'Nermin', 1237, { renk: '#5E8C8A', golge: '#4B7270', ten: '#DDA983', tenG: '#C48F69', sac: '#4A2E22', fular: '#E2B13C', f: ['hairSlick', 'scarf', 'cardigan', 'lashes'] });
  // Celal: dik saç, lacivert ceket, kiremit kravat. Kemal: dağınık saç, dikdörtgen gözlük, bej yelek.
  // Ahmet: geriye taralı saç, kalın bıyık, kahve takım. Tarık: dik saç, ince bıyık, bordo hırka.
  H.CARDS[K_.celal] = erkek(K_.celal, 'Celal', 1241, { renk: '#3D4F63', golge: '#303F50', ten: '#D9A47C', tenG: '#BF8A62', sac: '#231C18', kravat: '#B5482A', f: ['jacket', 'tie', 'hairSpiky'] });
  H.CARDS[K_.kemal] = erkek(K_.kemal, 'Kemal', 1243, { renk: '#C9B080', golge: '#AE9668', kol: '#EEF0EA', kolG: '#D2D4CC', ten: '#E6B48C', tenG: '#CC9A72', sac: '#3A2A20', bw: 0.86, f: ['vest', 'hairMessy', 'glassesRect'] });
  H.CARDS[K_.ahmet] = erkek(K_.ahmet, 'Ahmet', 1245, { renk: '#6A4E3A', golge: '#563F2F', ten: '#D7A07A', tenG: '#BD865F', sac: '#1F1A17', bw: 0.92, gobek: 0.06, f: ['suit', 'hairSlick', 'mustacheThick'] });
  H.CARDS[K_.tarik] = erkek(K_.tarik, 'Tarık', 1247, { renk: '#7A3B3B', golge: '#622F2F', ten: '#E0AA82', tenG: '#C69068', sac: '#2A211C', f: ['cardigan', 'hairMessy', 'mustacheThin'] });
}

// ═══════════════════════════ Ölçüler (dünya) ═══════════════════════════
const ODA = 'b123_salon';
const SIRA = ['gonul', 'turkan', 'sevim', 'nermin', 'celal', 'kemal', 'ahmet', 'tarik'];
// (4 Ara, koordinatör: açılış yakın olsun) Kalabalık sofra, iki sıra. Ön sıra (masada): Gönül, Sevim, Nermin, Kemal, Ahmet (ipucu söyleyenler; ağızları hiçbir başın arkasında kalmaz);
// arka sıra (araya çekilmiş yüksek sandalyeler): Türkan, Celal, Tarık. Hiçbir çift yan yana değil.
const X = { gonul: 190, turkan: 315, sevim: 440, nermin: 600, hikmet: 770, celal: 950, kemal: 1070, ahmet: 1230, tarik: 1345 };
const ARKA = { turkan: 1, celal: 1, tarik: 1 };
const SS = 200;                                   // oturanların ölçeği (1 U)
const HY = { gonul: 1004, turkan: 858, sevim: 1000, nermin: 1006, celal: 856, kemal: 1002, ahmet: 1006, tarik: 860 };   // baş merkezi
// (4 Ara, koordinatör) Masa derin: üstten bakılan uzun sofra, ön kenarı kameraya yakın; açılışta alt yarıyı yemek doldurur
const MASA = { x0: 60, x1: 1480, ust: 1232, on: 1900, etek: 2010, acik: 110 };
const HIK = { x: 770, y: 1500, s: 250 };          // Hikmet masanın arkasında, kızlarla eşlerin arasında ayakta
const yOf = {}; for (const k of SIRA) { const p = H.kisi(K_[k], { x: 0, y: 1500, s: SS, ...POZ.dur }); yOf[k] = 1500 + (HY[k] - H.eklem(K_[k], p, 'head')[1]); }
const kisiP = (k, o = {}) => k === 'hikmet' ? H.kisi('hikmet', { x: HIK.x, y: HIK.y, s: HIK.s, ...POZ.dur, ...o }) : H.kisi(K_[k], { x: X[k], y: yOf[k], s: SS, ...POZ.dur, ...o });
const KEY = k => k === 'hikmet' ? 'hikmet' : K_[k];

const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.14, open: 0, w: 0.95 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.1, pupil: 0.85, curve: 0.1, open: 0, w: 0.8 },
  emin: { brow: -0.02, browTilt: 0.16, eye: 0.95, pupil: 1, curve: 0.26, open: 0, w: 0.9 },
  sevimli: { brow: 0.06, browTilt: -0.12, eye: 1.05, pupil: 0.9, curve: 0.36, open: 0, w: 0.9 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.85, pupil: 1, curve: 0.62, open: 0, w: 1.1 },
  bozuk: { brow: 0.02, browTilt: 0.42, eye: 0.8, pupil: 1, curve: -0.3, open: 0, w: 0.8 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.06, open: 0, w: 0.8 },
};

// ═══════════════════════════ Pano (ekran; 112 düzeni, satırlar konuşuldukça yazılır ve kalır) ═══════════════════════════
// Pano alttan büyür: her yeni planda o planın ipuçlarına yer açılır (satırlar yalnız kesmede yer değiştirir, okunurken kıpırdamaz).
const PANO = { x0: 62, x1: 1018, tx0: 98, tx1: 916, boy: 44, lh: 47, rp: 3, gap: 4, pad: 10, alt: 1418, hapPad: 12 };
function panoDuzen(ctx, rows) {
  const Wd = PANO.tx1 - PANO.tx0;
  ctx.font = `700 ${PANO.boy}px Rubik`; const sp = ctx.measureText(' ').width;
  const out = rows.map(r => {
    ctx.font = `900 ${PANO.boy - 4}px Rubik`; const hw = ctx.measureText(r.ad).width + 2 * PANO.hapPad;
    const tok = [{ s: r.ad, hap: true, w: Math.max(hw, 52) }, ...r.metin.split(' ').map((s, i) => { ctx.font = `700 ${PANO.boy}px Rubik`; return { s, w: ctx.measureText(s).width, kir: (r.kir || []).includes(i) }; })];
    const lines = []; let cur = [], x = 0;
    for (const k of tok) {
      if (cur.length && (k.kir || x + sp + k.w > Wd)) { lines.push(cur); cur = []; x = r.girinti ? tok[0].w + sp : 0; }
      const px = cur.length ? x + sp : x; cur.push({ ...k, x: px }); x = px + k.w;
    }
    lines.push(cur);
    return { ...r, lines, h: lines.length * PANO.lh + 2 * PANO.rp + (r.sayac ? 12 : 0) };
  });
  const top = PANO.alt - (2 * PANO.pad + out.reduce((a, r) => a + r.h, 0) + PANO.gap * (out.length - 1));
  let y = top + PANO.pad; for (const r of out) { r.y = y; y += r.h + PANO.gap; }
  const kr = out[out.length - 1], ln = kr.lines[kr.lines.length - 1], son = ln[ln.length - 1];
  const sayacYer = [PANO.tx0 + son.x + son.w, kr.y + PANO.rp + (kr.lines.length - 1) * PANO.lh + PANO.lh * 0.5 + (kr.sayac ? 8 : 0)];
  return { rows: out, top, sayacYer };
}
function panoCiz(K, t, P) {
  const { ctx } = K;
  K.rect(PANO.x0 + 8, P.top + 10, PANO.x1 - PANO.x0, PANO.alt - P.top, INK, 0, 22);
  K.rect(PANO.x0, P.top, PANO.x1 - PANO.x0, PANO.alt - P.top, '#FBF6EA', LW, 22);
  for (const r of P.rows) {
    const a = ease.enter(seg(t, r.t0 - 0.16, 0.14));
    const base = i => r.y + PANO.rp + i * PANO.lh + PANO.lh * 0.76;
    if (a < 1) for (let i = 0; i < r.lines.length; i++) K.line(PANO.tx0, base(i) + 8, PANO.tx1, base(i) + 8, 3, '#E3D8C4');
    if (a <= 0) continue;
    ctx.save(); ctx.globalAlpha = a;
    const akt = clamp01(Math.min(seg(t, r.t0 - 0.16, 0.14), 1 - seg(t, r.t1 + 0.3, 0.3)));
    if (akt > 0.01) K.rect(PANO.x0 + 12, r.y, PANO.x1 - PANO.x0 - 24, r.h, H.mixHex('#FBF6EA', '#F5DF9C', akt), 0, 14);
    r.lines.forEach((ln, i) => {
      for (const k of ln) {
        if (k.hap) { K.rect(PANO.tx0 + k.x, base(i) - 37, k.w, 46, r.dolgu, LW * 0.7, 12); K.text(r.ad, PANO.tx0 + k.x + k.w / 2, base(i) - 1, PANO.boy - 4, r.yazi, 900); }
        else K.text(k.s, PANO.tx0 + k.x, base(i), PANO.boy, INK, 700, 'left');
      }
    });
    ctx.restore();
  }
}
// Sayaç: panonun üst kenarına oturan rozet (yüz şeridine girmez; okunacak satırın üstüne binmez)
function sayac(K, t, t1, [x0, y], { dur = 10 } = {}) {
  const t0 = t1 - dur;
  if (t < t0 - 0.05 || t >= t1) return;
  const { ctx } = K, inU = H.spring(t - (t0 - 0.05), H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, t1 - 0.3, 0.3));
  const left = Math.max(0, t1 - t), n = Math.min(dur, Math.ceil(left - 1e-6)), since = 1 - (left % 1 || 1);
  const pulse = 1 + 0.16 * (1 - ease.enter(clamp01(since / 0.35)));
  ctx.font = '900 44px Rubik'; const bw = ctx.measureText('SEN DE DÜŞÜN!').width + 44;
  const hot = n <= 3, r = 34, px = 916 - bw / 2, x = Math.max(x0 + 30 + r, px - bw / 2 - r - 14);
  ctx.save(); ctx.translate(x, y); ctx.scale(inU * out, inU * out);
  K.circ(6, 8, r, INK, 0); K.circ(0, 0, r, PAL.paper, LW);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r - 9, -Math.PI / 2, -Math.PI / 2 + TAU * (left / dur)); ctx.closePath();
  ctx.fillStyle = hot ? PAL.coral : PAL.mustard; ctx.fill();
  K.circ(0, 0, r * 0.72, PAL.paper, LW * 0.8);
  ctx.save(); ctx.scale(pulse, pulse); K.text(String(Math.max(n, 0)), 0, 16, 44, hot ? PAL.red : INK, 900); ctx.restore();
  ctx.restore();
  ctx.save(); ctx.translate(px, y); ctx.scale(inU * out, inU * out);
  K.rect(-bw / 2 + 5, -26 + 6, bw, 52, INK, 0, 26); K.rect(-bw / 2, -26, bw, 52, PAL.mustard, LW, 26);
  K.text('SEN DE DÜŞÜN!', 0, 16, 44, INK, 900);
  ctx.restore();
}

// ═══════════════════════════ Nesneler ═══════════════════════════
function cayBardagi(K, x, y, k = 1) {   // y: tabağın altı (ince belli bardak, tabaklı)
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.ellipse(0, -4, 30, 8, 0, 0, TAU); K.fs('#E8E2D4', LW * 0.5);
  ctx.beginPath(); ctx.moveTo(-17, -66); ctx.quadraticCurveTo(-19, -44, -10, -36); ctx.quadraticCurveTo(-19, -18, -13, -8); ctx.lineTo(13, -8);
  ctx.quadraticCurveTo(19, -18, 10, -36); ctx.quadraticCurveTo(19, -44, 17, -66); ctx.closePath(); K.fs('#B4521E', LW * 0.5);
  K.rect(-16, -66, 32, 8, '#F2EBDD', 0, 2);
  ctx.restore();
}
function tepsi(K, x, y, k = 1) {   // bakır tepsi, baklava dilimleri (yandan basık elips)
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.ellipse(0, 0, 120, 26, 0, 0, TAU); K.fs('#C27A3A', LW * 0.6);
  ctx.beginPath(); ctx.ellipse(0, -3, 104, 20, 0, 0, TAU); K.fs('#D99A55', LW * 0.4);
  for (let i = -3; i <= 3; i++) for (let j = 0; j < 2; j++) {
    const bx = i * 28 + (j ? 14 : 0), by = -10 + j * 12; if (Math.abs(bx) > 90 - j * 10) continue;
    ctx.beginPath(); ctx.moveTo(bx, by - 9); ctx.lineTo(bx + 13, by); ctx.lineTo(bx, by + 5); ctx.lineTo(bx - 13, by); ctx.closePath(); K.fs(j ? '#C98B3C' : '#E2B45E', 3);
    K.circ(bx, by - 2, 2.6, '#6E9A4A', 0);
  }
  ctx.restore();
}
function lokumKasesi(K, x, y, k = 1) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  for (const [dx, dy, c] of [[-22, -34, '#F2C6D0'], [6, -38, '#F7EFE0'], [26, -32, '#F2C6D0'], [-6, -46, '#F7EFE0']]) K.rect(dx - 13, dy - 11, 26, 22, c, 3, 5);
  ctx.beginPath(); ctx.moveTo(-52, -30); ctx.lineTo(52, -30); ctx.quadraticCurveTo(46, 0, 0, 0); ctx.quadraticCurveTo(-46, 0, -52, -30); ctx.closePath(); K.fs('#2F7F7A', LW * 0.6);
  K.line(-44, -20, 44, -20, 4, '#E9D9B8');
  ctx.restore();
}
function sekerKutusu(K, [x, y], aci = 0) {   // bayram şekeri kutusu (Hikmet'in sol elinde; y: kutunun alt orta noktası)
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(aci);
  K.rect(-82, -52, 164, 52, '#A8322E', LW * 0.7, 8);
  for (let i = 0; i < 5; i++) { const cx = -60 + i * 30; K.circ(cx, -56, 13, ['#E9C46A', '#F2C6D0', '#9FC9C2', '#E9C46A', '#F7EFE0'][i], 3); }
  K.rect(-82, -52, 164, 14, '#C4473F', 0, 4);
  K.line(-82, -26, 82, -26, 4, '#E9C46A');
  ctx.restore();
}
function sandalyeSirti(K, x, hy) {   // oturanın arkasındaki ahşap sandalye sırtı (önden)
  const ust = hy + 0.5 * SS, alt = MASA.ust;
  K.rect(x - 0.5 * SS, ust, 0.14 * SS, alt - ust, '#7A4E2E', LW * 0.7, 6);
  K.rect(x + 0.36 * SS, ust, 0.14 * SS, alt - ust, '#7A4E2E', LW * 0.7, 6);
  K.rect(x - 0.54 * SS, ust - 14, 1.08 * SS, 34, '#8C5C36', LW * 0.7, 10);
}

// ═══════════════════════════ Mekân: Hikmet Bey'in salonu, bayram sofrası ═══════════════════════════
const ISIK = { ...M.ISIK.gunduz, duvar: '#2F6260', bant: '#27504E' };
function sarmaTabagi(K, x, y, k = 1) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.ellipse(0, 0, 78, 20, 0, 0, TAU); K.fs('#F7F3EA', LW * 0.5);
  for (let i = 0; i < 6; i++) K.rect(-56 + i * 19, -16 - (i % 2) * 6, 16, 22, '#6E8A3A', 3, 7);
  K.circ(40, -4, 9, '#F2D24A', 3);
  ctx.restore();
}
function meyveKasesi(K, x, y, k = 1) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  for (const [dx, dy, c] of [[-26, -40, '#E07A2E'], [4, -48, '#C0392B'], [30, -38, '#E07A2E'], [-8, -60, '#8DB04A']]) K.circ(dx, dy, 20, c, 3);
  ctx.beginPath(); ctx.moveTo(-60, -34); ctx.lineTo(60, -34); ctx.quadraticCurveTo(52, 0, 0, 0); ctx.quadraticCurveTo(-52, 0, -60, -34); ctx.closePath(); K.fs('#E9D9B8', LW * 0.6);
  K.line(-50, -22, 50, -22, 4, '#2F7F7A');
  ctx.restore();
}
function masa(K, t) {
  const { x0, x1, ust, on, etek, acik } = MASA, { ctx } = K;
  const yk = y => lerp(0.9, 1.7, (y - ust) / (on - ust));          // derinlikte ölçek (önde büyük)
  // üst yüz (beyaz örtü, perspektif) ve önden sarkan dantel kenarlı örtü
  ctx.beginPath(); ctx.moveTo(x0 + 18, ust); ctx.lineTo(x1 - 18, ust); ctx.lineTo(x1 + acik, on); ctx.lineTo(x0 - acik, on); ctx.closePath(); K.fs('#F4EFE4', LW);
  for (let i = 1; i < 6; i++) K.line(x0 + 18 + i * (x1 - x0 - 36) / 6, ust + 6, x0 - acik + i * (x1 - x0 + 2 * acik) / 6, on - 6, 3, '#E6DDCB');
  K.rect(x0 - acik, on, x1 - x0 + 2 * acik, etek - on, '#ECE4D2', LW, 0);
  ctx.beginPath(); ctx.moveTo(x0 - acik, etek);
  for (let x = x0 - acik; x < x1 + acik; x += 50) ctx.arc(x + 25, etek, 25, Math.PI, 0, true);
  ctx.lineTo(x1 + acik, on); ctx.lineTo(x0 - acik, on); ctx.closePath(); K.fs('#ECE4D2', LW * 0.7);
  for (let x = x0 - acik + 50; x < x1 + acik; x += 100) K.circ(x, on + 75, 11, '#D8CDB6', 0);
  // sofra: arka sırada herkesin çayı; ortada tepsiler, sarma, meyve; önde büyük baklava tepsisi ve lokum (önde büyük)
  for (const k of SIRA) if (!ARKA[k]) cayBardagi(K, X[k] + 52, 1268, 0.9);
  for (const [f, x, y] of [[lokumKasesi, X.hikmet, 1300], [cayBardagi, 250, 1290], [cayBardagi, 1300, 1290],
    [tepsi, 330, 1370], [meyveKasesi, 770, 1400], [tepsi, 1180, 1370],
    [sarmaTabagi, 140, 1500], [cayBardagi, 470, 1480], [sarmaTabagi, 960, 1500], [cayBardagi, 1290, 1490],
    [meyveKasesi, 260, 1630], [tepsi, 770, 1610], [lokumKasesi, 1260, 1630],
    [sarmaTabagi, 120, 1810], [cayBardagi, 520, 1790], [meyveKasesi, 1010, 1820], [sarmaTabagi, 1400, 1800]]) f(K, x, y, yk(y));
  // döngü 1: çay buharı (dört bardaktan, farklı evrede)
  for (const [i, k] of [[0, 'turkan'], [1, 'celal'], [2, 'ahmet']]) H.buhar(K, X[k] + 52, 1198, t + i * 0.7, { k: 0.5, n: 2, periyot: 2.4, renk: '#FFFFFF' });
  H.buhar(K, 470, 1480 - 90, t + 1.1, { k: 0.7, n: 2, periyot: 2.6, renk: '#FFFFFF' });
}
M.mekanEkle(ODA, {
  gen: [-700, 2400], dongu: ['çay buharı', 'pencerede martı', 'duvar saati'],
  arka(K, t) {
    K.rect(-900, 1900, 3500, 2600, ISIK.zemin, 0, 0);   // geniş planda zeminin altı boş kalmasın
    M.oda(K, { x0: -900, x1: 2600, isik: ISIK, duvar: 'cizgili', zemin: 'ahsap' });
    // döngü 2: pencere (martı), tül perde; döngü 3: duvar saati
    M.pencere(K, 300, 470, 420, 330, { isik: ISIK, t, manzara: 'istanbul', marti: true });
    K.rect(268, 450, 70, 380, '#EFE6D2', LW * 0.6, 8); K.rect(682, 450, 70, 380, '#EFE6D2', LW * 0.6, 8);
    M.duvarSaati(K, 1050, 640, 52, 14.25 + t / 3600, t);
    // bayram süsü: iki flama dizisi (sarkan ip, üçgen bayraklar)
    for (const [xa, xb, y0] of [[-200, 820, 250], [860, 1900, 250]]) {
      const n = Math.round((xb - xa) / 70), { ctx } = K;
      ctx.beginPath(); for (let i = 0; i <= n; i++) { const u = i / n, x = lerp(xa, xb, u), y = y0 + 60 * Math.sin(Math.PI * u); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
      for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = lerp(xa, xb, u), y = y0 + 60 * Math.sin(Math.PI * u); ctx.beginPath(); ctx.moveTo(x - 26, y); ctx.lineTo(x + 26, y); ctx.lineTo(x, y + 56); ctx.closePath(); K.fs(['#D9603F', '#E2B13C', '#4F8A63', '#F4EFE4'][i % 4], 3); }
    }
    // çerçeveli resimler (yüzü olmayan manzara)
    for (const [x, y, w, h, c] of [[1260, 560, 150, 120, '#9FC9C2'], [1450, 600, 120, 150, '#E7C46A'], [40, 590, 140, 110, '#C98E52']]) {
      K.rect(x, y, w, h, '#7A4E2E', LW * 0.7, 4); K.rect(x + 14, y + 14, w - 28, h - 28, c, 0, 2);
      K.line(x + 20, y + h - 30, x + w / 2, y + 34, 5, '#3E6A80'); K.line(x + w / 2, y + 34, x + w - 20, y + h - 30, 5, '#3E6A80');
    }
    // halı (zeminin masa önü)
    K.rect(-900, 1990, 3500, 2000, '#9E3B2E', LW, 10); K.rect(-870, 2015, 3440, 1950, '#B8503A', 0, 6);   // masa önü kilim (sayaçta pano altı boş zemin kalmasın)
    for (let y = 2300; y < 3900; y += 260) K.rect(-870, y, 3440, 18, '#7E2C22', 0, 0);
    for (let y = 2430; y < 3800; y += 260) for (let x = -740; x < 2500; x += 180) { const { ctx } = K; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 60, y - 70); ctx.lineTo(x + 120, y); ctx.lineTo(x + 60, y + 70); ctx.closePath(); K.fs(['#E2B13C', '#F4EFE4', '#2F7F7A'][((x + 740) / 180 + (y - 2430) / 260) % 3], 4); }
    for (let x = -840; x < 2500; x += 120) { const { ctx } = K; ctx.beginPath(); ctx.moveTo(x, 2120); ctx.lineTo(x + 40, 2080); ctx.lineTo(x + 80, 2120); ctx.lineTo(x + 40, 2160); ctx.closePath(); K.fs('#E2B13C', 4); }
  },
});

// ═══════════════════════════ Kamera yardımcıları ═══════════════════════════
const KART_ALT = 528;
const basUst = k => HY[k] - (k === 'hikmet' ? 0 : 0.62 * SS);
// Verilen kişiler: yüzleri yatayda x 100–910 içinde, başlar kartın altıyla panonun üstü arasında
function cerceveKam(ks, panoUst, { zmax = 1.42, alt = null } = {}) {
  let x0 = 1e9, x1 = -1e9, top = 1e9, bot = -1e9;
  for (const k of ks) {
    const p = kisiP(k), h = H.eklem(KEY(k), p, 'head'), s = p.s;
    x0 = Math.min(x0, h[0] - 0.5 * s); x1 = Math.max(x1, h[0] + 0.5 * s); top = Math.min(top, h[1] - 0.66 * s); bot = Math.max(bot, h[1] + 0.6 * s);
  }
  if (alt) bot = Math.max(bot, alt);
  const band = panoUst - 30 - (KART_ALT + 16);
  const z = Math.min(zmax, 730 / (x1 - x0), band / (bot - top));
  const cx = (x0 + x1) / 2 + (540 - 505) / z;                      // güvenli alanın ortası (ekran 505)
  const cy = top + (960 - (KART_ALT + 16)) / z;
  return [+z.toFixed(3), Math.round(cx), Math.round(cy)];
}
// Bekleyişte doğrusal itme (112 yöntemi): zoom ×(1 + z u), başların üst hizası (ekran ay) sabit, pano kıpırdamaz
function itme(cam, u, z, dx = 0, o = 0, ax = 505, ay = 560) {
  u -= o;
  const z0 = cam.zoom, z1 = z0 * (1 + z * u), wx = cam.cx + (ax - 540) / z0, wy = cam.cy + (ay - 960) / z0;
  cam.zoom = z1; cam.cx = wx - (ax - 540) / z1 + dx * u; cam.cy = wy - (ay - 960) / z1;
}

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05, cevap: T('d3>') + 0.15,
    h1: T('h1'), kim: T('h1:5'), h1s: T('h1>'), h2: T('h2'), h2s: T('h2>'), h3: T('h3'), h3s: T('h3>'),
    k1: T('k1'), yasli: T('k1:5'), k1s: T('k1>'), g1: T('g1'), g1s: T('g1>'), s1: T('s1'), s1s: T('s1>'),
    r1: T('r1'), r1s: T('r1>'), a1: T('a1'), a1s: T('a1>'), h4: T('h4'), h4s: T('h4>'),
  };
  tm.kalk = 0.3;
  tm.yKes = tm.h2 - 0.3; tm.kKes = tm.k1 - 0.3; tm.wKes = tm.g1 - 0.3; tm.aKes = tm.a1 - 0.3; tm.sKes = tm.h4 - 0.3;
  const L = id => tl.lines.find(x => x.id === id);
  const satir = (id, ad, dolgu, yazi, metin, o = {}) => ({ id, ad, dolgu, yazi, metin, t0: L(id).t0, t1: L(id).t1, ...o });
  const R = {
    kiz: satir('h2', 'Kızlar', '#4F8A63', '#FBF6EA', 'Gönül, Nermin, Sevim, Türkan Yaşlar karışık: 25, 26, 29, 31', { kir: [4], girinti: false }),
    es: satir('h3', 'Eşler', '#3D4F63', '#FBF6EA', 'Ahmet, Celal, Kemal, Tarık Yaşlar karışık: 27, 29, 30, 33', { kir: [4] }),
    i1: satir('k1', '1', PAL.mustard, INK, "Tarık, Türkan'dan yaşlı."),
    i2: satir('g1', '2', PAL.mustard, INK, "Kemal'in eşi, Tarık'ın eşinden genç."),
    i3: satir('s1', '3', PAL.mustard, INK, "Ahmet, Celal'den genç ama Nermin'in eşinden yaşlı."),
    i4: satir('r1', '4', PAL.mustard, INK, "Gönül'ün eşi, Türkan'dan iki yaş küçük."),
    i5: satir('a1', '5', PAL.mustard, INK, "Tarık'ın eşi ile Celal arasında dört yaş fark var.", { sayac: true }),
  };
  const ctx = document.createElement('canvas').getContext('2d');
  const P = {
    yaslar: panoDuzen(ctx, [R.kiz, R.es]),
    kemal: panoDuzen(ctx, [R.kiz, R.es, R.i1]),
    kadin: panoDuzen(ctx, [R.kiz, R.es, R.i1, R.i2, R.i3, R.i4]),
    tam: panoDuzen(ctx, [R.kiz, R.es, R.i1, R.i2, R.i3, R.i4, R.i5]),
  };
  const KAM = {
    genis: (() => { const z = 740 / (X.tarik - X.gonul); return [+z.toFixed(3), Math.round((X.gonul + X.tarik) / 2 + 25 / z), Math.round(MASA.etek - 740 / z)]; })(),   // yüz merkezleri x≈145–885; masa eteği y≈1700 (boş zemin ≤%12)
    kizlar: cerceveKam(['gonul', 'turkan', 'sevim', 'nermin', 'hikmet'], P.yaslar.top, { alt: MASA.ust + 40 }),
    esler: cerceveKam(['hikmet', 'celal', 'kemal', 'ahmet', 'tarik'], P.yaslar.top, { alt: MASA.ust + 40 }),
    kemal: cerceveKam(['kemal', 'ahmet', 'tarik'], P.kemal.top),
    kadin: cerceveKam(['gonul', 'turkan', 'sevim', 'nermin'], P.kadin.top),
    ahmet: cerceveKam(['celal', 'kemal', 'ahmet', 'tarik'], P.tam.top),
    son: cerceveKam(['gonul', 'tarik', 'hikmet'], P.tam.top, { zmax: 0.62 }),
  };
  const film = H.sahneler([
    { id: 'genis', t0: 0, cam: [[0, ...KAM.genis], [tm.yKes - 0.1, KAM.genis[0] * 1.04, KAM.genis[1], KAM.genis[2] - 20]] },
    { id: 'yaslar', t0: tm.yKes, pano: 'yaslar', cam: [[0, ...KAM.kizlar]] },
    { id: 'esler', t0: tm.h3 - 0.3, pano: 'yaslar', cam: [[0, ...KAM.esler]] },
    { id: 'kemal', t0: tm.kKes, pano: 'kemal', cam: [[0, ...KAM.kemal]] },
    { id: 'kadin', t0: tm.wKes, pano: 'kadin', cam: [[0, KAM.kadin[0], KAM.kadin[1] - 12, KAM.kadin[2]], [tm.s1 - 0.35, ...KAM.kadin], [tm.r1 - 0.3, KAM.kadin[0], KAM.kadin[1] + 12, KAM.kadin[2]]] },
    { id: 'ahmet', t0: tm.aKes, pano: 'tam', cam: [[0, ...KAM.ahmet]] },
    { id: 'son', t0: tm.sKes, pano: 'tam', cam: [[0, ...KAM.son]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, 1.3, HIK.x + 20, 1000]] },
    { id: 'cevap', t0: tm.cevap, kesme: false, cam: [[0, ...KAM.genis], [tm.end - 0.2, KAM.genis[0] * 1.03, KAM.genis[1], KAM.genis[2]]] },
    { id: 'son2', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/aynı hedef|zoom/.test(w)) console.error('sahne uyarısı: ' + w);
  // Konuşan eşlemesi: ses Ahmet/Emel'den, sahnede yan karakter
  const KIM = { k1: K_.kemal, g1: K_.gonul, s1: K_.sevim, r1: K_.nermin, a1: K_.ahmet };
  const tlD = { ...tl, lines: tl.lines.map(l => KIM[l.id] ? { ...l, who: KIM[l.id] } : l) };
  // Altyazı balonu yalnız h1'de ve arşiv bölümünde; öbür sözler panoda yazılı
  const tlS = { ...tl, lines: tl.lines.filter(l => ['d3', 'd4', 'd6'].includes(l.id)) };   // h1 kartla aynı sözü söyler: balon yok
  return { tm, film, tlS, tlA: { ...tl, lines: [] }, tlD, P, KAM };
}

// ═══════════════════════════ draw ═══════════════════════════
const ITME = { yaslar: [0.05, 0], esler: [0.05, 0], kemal: [0.08, 0], kadin: [0.06, 0], ahmet: [0.15, 0], son: [0.25, 0, 0.4], cevap: [0.06, 0] };
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.008,
  kamera(cam, t, B) {
    const it = ITME[B.sc.id];
    if (it) { const t1 = B.sc.id === 'son' ? S.tm.buldum - 0.05 : B.sc.t1; itme(cam, clamp01(B.sc.lt / (t1 - B.sc.t0)), it[0], it[1], it[2] || 0); }
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S;
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    if (B.sc.pano) { const P = S.P[B.sc.pano]; panoCiz(K, t, P); if (B.sc.id === 'son') sayac(K, t, tm.cd, P.sayacYer, { dur: ep.cdSure || 10 }); }
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (YA0 - 185 - 960) / B.cam.zoom]; }
    if (t < tm.end) H.altyazi(K, S.tlS, t, B.cam, kb, { y: YA0, split: { d4: 6 } });
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});
const YA0 = 1290;

// ═══════════════════════════ Dünya ═══════════════════════════
const bak = (k, p, q) => { const h = H.eklem(k, p, 'head'); return [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.4, Math.min(0.45, (q[1] - h[1]) / 420))]; };
// Planda kimler çizilir (kenarda yarım yüz kalmasın)
const PLAN = {
  genis: ['gonul', 'turkan', 'sevim', 'nermin', 'celal', 'kemal', 'ahmet', 'tarik', 'hikmet'],
  yaslar: ['gonul', 'turkan', 'sevim', 'nermin', 'hikmet'],
  esler: ['hikmet', 'celal', 'kemal', 'ahmet', 'tarik'],
  kemal: ['kemal', 'ahmet', 'tarik'],
  kadin: ['gonul', 'turkan', 'sevim', 'nermin'],
  ahmet: ['celal', 'kemal', 'ahmet', 'tarik'],
  buldum: ['nermin', 'celal', 'hikmet'],
};

function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tlD = S.tlD;
  M.mekanCiz(K, ODA, 'arka', t);
  const plan = PLAN[id] || PLAN.genis;
  const sayacta = t >= tm.cd0 && t < tm.buldum - 0.05;
  const konusan = [['hikmet', tm.h1, tm.h1s], ['hikmet', tm.h2, tm.h2s], ['hikmet', tm.h3, tm.h3s], ['kemal', tm.k1, tm.k1s], ['gonul', tm.g1, tm.g1s],
    ['sevim', tm.s1, tm.s1s], ['nermin', tm.r1, tm.r1s], ['ahmet', tm.a1, tm.a1s], ['hikmet', tm.h4, tm.h4s]].find(([, a, b]) => t >= a - 0.2 && t < b + 0.4);
  const HEAD = k => H.eklem(KEY(k), kisiP(k), 'head');
  const gulme = pIn(t, tm.yasli + 0.25, tm.k1s + 1.0, 0.3);      // "yaşlı"ya sofrada gülüşme; Tarık'ın yüzü düşer
  // ——— oturanlar ———
  const otur = k => {
    const key = KEY(k), p = kisiP(k, { expr: IF.notr, head: { tilt: 0, look: [0, 0.1] } });
    if (konusan && konusan[0] !== k) p.head.look = bak(key, p, HEAD(konusan[0]));
    else if (!konusan) p.head.look = bak(key, p, HEAD('hikmet'));
    const O = { heads }, kon = konusan && konusan[0] === k;
    if (kon) {
      p.expr = k === 'kemal' ? IF.sevimli : IF.emin; p.head.look = [0.08 * (X[k] < 840 ? 1 : -1), 0.08];
      const ac = pIn(t, konusan[1] + 0.05, konusan[2] + 0.2, 0.3);
      if (ac > 0.01) O.R = [kar(H.elYeri(key, p, 'R', 'gogus'), H.elYeri(key, p, 'R', 'yan'), 0.55), ac, 'B'];
    }
    if (gulme > 0.01 && id === 'kemal' && k !== 'kemal') p.expr = IF.gulus;
    if (k === 'tarik' && t > tm.yasli && t < tm.k1s + 1.2) { p.expr = IF.bozuk; p.head.look = bak(key, p, HEAD('kemal')); p.head.tilt = -6 * gulme; }
    if (sayacta) {
      const i = SIRA.indexOf(k);
      p.expr = IF.dusun;
      // sayaçta düşünme: dördü sırayla elini çenesine götürür (sırayla, birbirinden bağımsız; eşleşmeyle ilgisiz)
      const ce = [1, 2, 5, 7].indexOf(i);
      if (ce >= 0) { const a0 = tm.cd0 + 0.7 + ce * 1.1, w = pIn(t, a0, a0 + 4.8, 0.4); if (w > 0) p.armR = { sh: lerp(16, 18, w), el: lerp(-30, -168, w) }; }
      p.head.look = [0.22 * Math.sin(TAU * (t - tm.cd0) / (3.6 + 0.37 * i) + i * 1.3), 0.12 + 0.06 * Math.sin(TAU * (t - tm.cd0) / 4.1 + i)];
    }
    return { k, key, p, O };
  };
  const oturan = SIRA.filter(k => plan.includes(k)).map(otur);
  // ——— Hikmet: sağ elde bayram şekeri kutusu; "Kim"de sol eli açılır; kızları sol eliyle gösterir, eşlere kutuyu uzatır ———
  let hp = null, hO = null;
  if (plan.includes('hikmet')) {
    hp = kisiP('hikmet', { expr: IF.sevimli, head: { tilt: 0, look: [0, 0.05] } });
    if (konusan && konusan[0] !== 'hikmet') hp.head.look = bak('hikmet', hp, HEAD(konusan[0]));
    if (konusan && konusan[0] === 'hikmet') hp.expr = IF.emin;
    if (sayacta) { hp.expr = IF.sevimli; hp.head.look = [0.15 * Math.sin(TAU * (t - tm.cd0) / 5), 0.05]; }
    hO = { heads };
    const g = H.elYeri('hikmet', hp, 'R', 'gogus'), kalk = W(t, tm.kalk, 0.4) * 16;
    const es = pIn(t, tm.h3 - 0.1, tm.h3s + 0.2, 0.35);
    hO.R = [kar([g[0] - 10, g[1] + 40 - kalk], [hp.x + 0.62 * hp.s, g[1] - 30], es), 1, 'A'];
    const soru = pIn(t, tm.kim - 0.1, tm.h1s + 0.3, 0.3), son = pIn(t, tm.h4, tm.h4s + 0.3, 0.3);
    const kiz = pIn(t, tm.h2 + 0.1, tm.h3 - 0.45, 0.3);
    const yanL = H.elYeri('hikmet', hp, 'L', 'yan'), gL = H.elYeri('hikmet', hp, 'L', 'gogus');
    const acL = Math.max(soru, son);
    if (acL > 0.01) hO.L = [kar(gL, yanL, 0.6), acL, 'B'];
    if (kiz > 0.01) hO.L = [[hp.x - 0.62 * hp.s, hp.y - 1.95 * hp.s], kiz, 'B'];
    if (id === 'buldum') { hp.expr = IF.gulus; hO.L = [H.elYeri('hikmet', hp, 'L', 'yukari'), W(t, tm.buldum - 0.05, 0.25), 'B']; }
    hp.y -= H.buldumHop(t, tm.buldum, 50);
  }
  // ——— Çizim: sandalye sırtları → oturanlar → masa → Hikmet (önde) ———
  // sıra: arka sıra → Hikmet (arka sıranın hizasında ayakta) → ön sıra → masa
  const eller = []; let hc = null;
  for (const arka of [1, 0]) {
    for (const o of oturan) {
      if (!!ARKA[o.k] !== !!arka) continue;
      sandalyeSirti(K, X[o.k], HY[o.k]);
      const c = oyna(K, t, tlD, o.key, o.p, o.O); if (o.O.R && !arka) eller.push(() => c.tut('R'));
    }
    if (arka && hp) { hc = oyna(K, t, tlD, 'hikmet', hp, hO); sekerKutusu(K, [hc.handR[0] - 4, hc.handR[1] + 26]); hc.tut('R'); if (hO.L && hO.L[1] > 0.3) hc.tut('L'); }
  }
  masa(K, t);
  for (const f of eller) f();
  if (hp) {
    if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem('hikmet', hp, 'head'), { son: tm.proof, k: hp.s / 245 });
  }
}
