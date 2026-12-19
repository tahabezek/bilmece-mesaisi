// Bölüm 206 · SİHİRBAZIN GÖSTERİSİ (v4 "hikâye" dili, gösteri bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_206_v5.md).
// Logline: Hikmet Bey sihirbaz, Defne asistan, Necmi seyirci. Masada 1–15 numaralı kartlar. Hikmet Bey çıkar; Necmi dört kart seçer;
// Defne birini kapalı kutuya koyar, üçünü dilediği sırayla açık dizer ve o da çıkar; Necmi isterse iki uçtaki kartın yerini değiştirir.
// Hikmet Bey girer, üç karta bakar, kutudaki kartı bilir. İki tur oynanır: birinde Necmi uçları değiştirir, ötekinde dokunmaz.
// Kurgu: ofis, gösteri masası (geniş plan; masa üstü kameraya yatık) + tepeden masa planları (kartlar ellerde oynanır).
// GÖSTERME (görev):
//  · Hesap, toplam, sıra numarası, ok, vurgu YOK. Defne hangi kartı neden kutuya ya da ortaya koyduğunu belli etmez:
//    kutuya giden kartı duraksamadan alır; üç kartı soldan sağa sırayla, eşit sürede dizer. Ortadaki kart hiçbir karede
//    renk, halka, yakın plan ya da parmakla öne çıkmaz. "Bakış" planında üç kart kadrajda eşit durur.
//  · Seçilmeyen 11 kart kapatılıp deste yapılır (Hikmet Bey yalnız üç açık kartı görür); kutu kapalıyken içi görünmez.
//  · Turlar doğrulanmış yöntemle tutarlıdır (research/sihirbaz_2026-12-09/dogrulama.mjs): 2, 6, 9, 14 → kutuda 14, masa 2 9 6
//    (Necmi değiştirir: 6 9 2); 4, 5, 11, 13 → kutuda 5, masa 11 4 13 (dokunmaz).
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const HK = 'hikmet', DF = 'defne', NC = 'necmi';

const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  sinsi: { brow: 0.08, browTilt: 0.06, eye: 0.8, pupil: 1, curve: 0.42, open: 0, w: 1.0 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.9, pupil: 1, curve: 0.46, open: 0, w: 1.0 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  emin: { brow: 0.09, browTilt: -0.08, eye: 1.06, pupil: 0.9, curve: 0.34, open: 0, w: 0.95 },
  hayret: { brow: 0.13, browTilt: -0.1, eye: 1.28, pupil: 0.75, curve: 0.04, open: 0, w: 0.7 },
  suphe: { brow: 0.02, browTilt: 0.3, eye: 0.7, pupil: 1, curve: -0.08, open: 0, w: 0.8 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  dusun2: { brow: 0.05, browTilt: 0.25, eye: 0.9, pupil: 1, curve: -0.06, open: 0, w: 0.8 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
};
const mixE = (A, B, u) => { const o = {}; for (const k of Object.keys(IF.notr)) o[k] = lerp(A[k] ?? 0, B[k] ?? 0, u); return o; };

// ═══════════════════════════ Ölçüler ═══════════════════════════
// Geniş plan (dünya): soldan sağa Necmi, Defne, Hikmet; sağ duvarda kapı. Masa önde, üstü kameraya yatık.
const X = { [NC]: 190, [DF]: 520, [HK]: 790 };
const KAPI = { x: 965, y: 700, w: 215, h: 800, dis: 1300 };
const MASA = { fy: 1200, ny: 1800, fx0: 150, fx1: 880, nx0: 70, nx1: 960, etek: 72 };
// Tepeden masa planı (ekran ölçüsünde; dünya ofseti IOX): kartlar 5 × 3, altta dizi sırası ve kutu
const IOX = 4000;
const CW = 120, CH = 154;
const hucre = n => [241 + 132 * ((n - 1) % 5), 597 + 166 * Math.floor((n - 1) / 5)];
const DESTE = [505, 400], KUTU = [775, 1120], SL = [[250, 1120], [390, 1120], [530, 1120]];
const TUR1 = { tik: [9, 2, 14, 6], gizli: 14, diz: [2, 9, 6] };          // seçilen 2, 6, 9, 14
const TUR2 = { sec: [4, 5, 11, 13], gizli: 5, diz: [11, 4, 13] };
const SWD = 0.62, SWA = 330, SWB = 168;   // uç değiştirme: süre, soldaki ve sağdaki kartın yay yüksekliği
const KECE = '#3F7D68', KECE2 = '#356B59', AHSAP = '#8A5A33', AHSAP2 = '#A8743F';

// ═══════════════════════════ Nesneler ═══════════════════════════
// Kart (yerel merkez p): yuz 1 = açık, 0 = kapalı (dönüş yatay eksende daralır); sec = seçilme halkası; k ölçek
function kartCiz(K, p, n, { yuz = 1, k = 1, sec = 0, rot = 0 } = {}) {
  const { ctx } = K, sx = Math.max(0.05, Math.abs(Math.cos(Math.PI * (1 - yuz)))), on = yuz >= 0.5, kk = k * (1 + 0.07 * sec);
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot);
  if (sec > 0.02) { ctx.save(); ctx.globalAlpha = 0.28 * sec; K.rect(-CW / 2 * kk + 9, -CH / 2 * kk + 13, CW * kk, CH * kk, INK, 0, 14); ctx.restore(); }
  ctx.scale(kk * sx, kk);
  if (on) {
    K.rect(-CW / 2, -CH / 2, CW, CH, PAL.cream, LW * 0.8, 14);
    ctx.lineWidth = 3; ctx.strokeStyle = '#DCCFB2'; ctx.beginPath(); ctx.roundRect(-CW / 2 + 10, -CH / 2 + 10, CW - 20, CH - 20, 8); ctx.stroke();
    K.text(String(n), 0, n > 9 ? 27 : 30, n > 9 ? 74 : 86, INK, 900);
  } else {
    K.rect(-CW / 2, -CH / 2, CW, CH, PAL.teal, LW * 0.8, 14);
    ctx.lineWidth = 4; ctx.strokeStyle = PAL.cream; ctx.beginPath(); ctx.roundRect(-CW / 2 + 11, -CH / 2 + 11, CW - 22, CH - 22, 8); ctx.stroke();
    K.poly([[0, -34], [24, 0], [0, 34], [-24, 0]], PAL.cream, 0);
    K.poly([[0, -16], [11, 0], [0, 16], [-11, 0]], PAL.teal, 0);
  }
  if (sec > 0.02) { ctx.globalAlpha = Math.min(1, sec * 1.4); ctx.lineWidth = 9; ctx.strokeStyle = PAL.mustard; ctx.beginPath(); ctx.roundRect(-CW / 2 - 7, -CH / 2 - 7, CW + 14, CH + 14, 19); ctx.stroke(); }
  ctx.restore();
}
// Deste: kapalı kartlar üst üste
function desteCiz(K, p, n = 11) {
  for (let i = 0; i < 3; i++) kartCiz(K, [p[0] - 6 + i * 4, p[1] + 6 - i * 4], 0, { yuz: 0 });
  void n;
}
// Kutu (tepeden): gövde 150 × 170; kapak uzak kenardan menteşeli. kapak 0 = kapalı, 1 = açık; ic = içindeki kart
const KW = 150, KH = 170;
function kutuCiz(K, p, { kapak = 0, ic = null } = {}) {
  const { ctx } = K, a = clamp01(kapak) * 94 * Math.PI / 180, c = Math.cos(a);
  ctx.save(); ctx.translate(p[0], p[1]);
  ctx.save(); ctx.globalAlpha = 0.25; K.rect(-KW / 2 + 9, -KH / 2 + 13, KW, KH, INK, 0, 12); ctx.restore();
  K.rect(-KW / 2, -KH / 2, KW, KH, AHSAP, LW, 12);
  K.rect(-KW / 2 + 13, -KH / 2 + 13, KW - 26, KH - 26, '#7A2B2B', LW * 0.5, 6);
  if (ic) kartCiz(K, [0, 0], ic, { k: 0.8 });
  if (c > 0.02) {   // kapak kutunun üstünde (uzak kenardan aşağı doğru örter)
    const h = KH * c;
    K.rect(-KW / 2 - 4, -KH / 2 - 4, KW + 8, h + 8, AHSAP2, LW, 12);
    if (h > 60) { ctx.lineWidth = 4; ctx.strokeStyle = '#86592E'; ctx.beginPath(); ctx.roundRect(-KW / 2 + 12, -KH / 2 + 12, KW - 24, h - 24, 6); ctx.stroke(); }
    if (c > 0.6) K.rect(-16, -KH / 2 + h - 12, 32, 22, PAL.mustard, LW * 0.6, 5);
  } else {          // kapak dik açıyı geçti: menteşenin ötesinde, iç yüzü görünür
    const h = KH * -c;
    K.rect(-KW / 2 - 4, -KH / 2 - h, KW + 8, h + 6, '#6A2424', LW, 8);
  }
  ctx.restore();
}
// Sihirbaz değneği: el noktasından aci yönünde
function asa(K, el, aci, L = 190) {
  const { ctx } = K, d = [Math.cos(aci), Math.sin(aci)], a = [el[0] - d[0] * 34, el[1] - d[1] * 34], b = [el[0] + d[0] * L, el[1] + d[1] * L];
  ctx.save(); ctx.lineCap = 'round';
  H.strokeLine(ctx, a, b, 22, INK); H.strokeLine(ctx, a, b, 13, '#2A2A2A');
  ctx.lineCap = 'butt';
  H.strokeLine(ctx, [b[0] - d[0] * 30, b[1] - d[1] * 30], b, 13, PAL.cream); H.strokeLine(ctx, a, [a[0] + d[0] * 24, a[1] + d[1] * 24], 13, PAL.cream);
  ctx.restore();
}
// Tepeden el: omuz kadraj dışında (uzak kenar, yukarıda); kol yeni, bilek, el ve işaret parmağı. avuc 1 = açık avuç (dört parmak)
function elUst(K, who, p, omuz, { avuc = 0 } = {}) {
  const c = H.CARDS[who], { ctx } = K, d = H.unit(omuz, p), n = [-d[1], d[0]];
  const el = [p[0] - d[0] * 40, p[1] - d[1] * 40], bilek = [p[0] - d[0] * 88, p[1] - d[1] * 88];
  ctx.save(); ctx.lineCap = 'round';
  H.strokeLine(ctx, omuz, bilek, 96, INK); H.strokeLine(ctx, omuz, bilek, 84, c.arm.color);
  ctx.lineCap = 'butt';
  const m0 = [bilek[0] - d[0] * 30, bilek[1] - d[1] * 30], m1 = [bilek[0] + d[0] * 6, bilek[1] + d[1] * 6];
  H.strokeLine(ctx, m0, m1, 98, INK); H.strokeLine(ctx, [m0[0] + d[0] * 5, m0[1] + d[1] * 5], [m1[0] - d[0] * 5, m1[1] - d[1] * 5], 86, who === DF ? '#F3E9D6' : who === HK ? '#F1EDE2' : '#666B4C');
  ctx.lineCap = 'round';
  const parmak = (aci, boy, w = 21) => {
    const q = [Math.cos(aci) * d[0] - Math.sin(aci) * d[1], Math.sin(aci) * d[0] + Math.cos(aci) * d[1]];
    const u = [el[0] + q[0] * 22, el[1] + q[1] * 22], v = [el[0] + q[0] * boy, el[1] + q[1] * boy];
    H.strokeLine(ctx, u, v, w + 9, INK); H.strokeLine(ctx, u, v, w, c.skin);
  };
  if (avuc > 0.5) { for (const a of [-0.5, -0.17, 0.17, 0.5]) parmak(a, 78); parmak(1.25, 56, 20); }
  else { parmak(1.2, 50, 20); parmak(0, 86); }
  ctx.translate(el[0], el[1]); ctx.rotate(Math.atan2(d[1], d[0]));
  K.ell(0, 0, 40, 36, c.skin, LW * 0.8);
  ctx.restore(); void n;
}

// ═══════════════════════════ Zaman yolu yardımcıları ═══════════════════════════
// Durak listesi: [[t, [x, y], d?]…]; her durağa kendi anında varılır, yol d sn sürer (varsayılan en çok 0,3 sn)
function yolAt(t, pts) {
  let p = pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    const d = pts[i][2] ?? Math.min(0.3, pts[i][0] - pts[i - 1][0]);
    if (d <= 0) { if (t >= pts[i][0]) p = pts[i][1]; continue; }
    p = kar(p, pts[i][1], ease.state(seg(t, pts[i][0] - d, d)));
  }
  return p;
}

// ═══════════════════════════ Masanın durumu (tek kaynak: tepeden plan ve geniş plan buradan çizer) ═══════════════════════════
// Dönen: { deste, kartlar: [{ n, p, yuz, sec, k, z }], kutu: { kapak, ic }, eller: [{ who, p, omuz, avuc }] } (tepeden plan ölçüsünde)
const OM = { nSol: [90, 60], nSag: [330, 60], dSag: [620, 40] };
const EV = { n: [170, 340], n2: [400, 340], d: [620, 350] };
const tut = p => [p[0], p[1] - 64];   // kart taşıyan el kartın üst kenarından tutar: numara açık kalır
function masaAt(t, tm) {
  const kartlar = [], eller = [];
  const kutu = { kapak: 1, ic: null };
  let deste = false;
  if (t < tm.r2) {
    // ——— 1. tur ———
    deste = t >= tm.topla + 0.55;
    for (let n = 1; n <= 15; n++) {
      const h = hucre(n), ti = TUR1.tik.indexOf(n);
      if (ti < 0) {   // seçilmeyen: Defne'nin eli üstünden geçerken kapanır, desteye kayar
        const tf = tm.topla + 0.02 + 0.3 * (1 - (h[0] - 241) / 528);
        const u = W(t, tf + 0.3, 0.36);
        if (u >= 1) continue;
        kartlar.push({ n, p: kar(h, DESTE, u), yuz: 1 - W(t, tf, 0.2), sec: 0, k: 1, z: 1 });
        continue;
      }
      let p = h, sec = W(t, tm.tik[ti], 0.16), k = 1, z = 2;
      if (n === TUR1.gizli) {
        const u = ease.state(seg(t, tm.al14, 0.5));
        if (u >= 1) { kutu.ic = n; continue; }
        p = kar(h, KUTU, u); k = lerp(1, 0.8, u); sec *= 1 - W(t, tm.al14 + 0.2, 0.25); z = 5;
      } else {
        const i = TUR1.diz.indexOf(n), u = ease.state(seg(t, tm.diz1[i], 0.38));
        p = kar(h, SL[i], u); sec *= 1 - W(t, tm.diz1[i] + 0.15, 0.22); z = u > 0 && u < 1 ? 5 : 2;
        const sw = ease.state(seg(t, tm.degis, SWD));   // Necmi iki ucu değiştirir
        if (sw > 0 && i === 0) { p = H.yay(SL[0], SL[2], sw, SWA); z = 6; }
        if (sw > 0 && i === 2) { p = H.yay(SL[2], SL[0], sw, SWB); z = 6; }
      }
      kartlar.push({ n, p, yuz: 1, sec, k, z });
    }
    kutu.kapak = (1 - W(t, tm.kapat1, 0.25)) + W(t, tm.ac1 + 0.12, 0.3);
    // eller
    if (t >= tm.ins1 && t < tm.tik[3] + 0.7) {   // Necmi dört kartı işaretler
      const P = TUR1.tik.map(hucre);
      eller.push({ who: NC, omuz: OM.nSol, p: yolAt(t, [[tm.ins1 + 0.25, EV.n], [tm.tik[0], P[0], 0.34], [tm.tik[1], P[1]], [tm.tik[2], P[2]], [tm.tik[3], P[3]], [tm.tik[3] + 0.2, P[3], 0], [tm.tik[3] + 0.62, EV.n, 0.4]]) });
    }
    if (t >= tm.topla - 0.3 && t < tm.gen2 + 0.2) {   // Defne: kalanları toplar, birini kutuya koyar, kapağı kapatır, üçünü dizer
      const q = [[tm.topla - 0.27, EV.d], [tm.topla, [800, 763], 0.26], [tm.topla + 0.32, [215, 763], 0.32], [tm.topla + 0.7, [505, 470], 0.34],
        [tm.al14, tut(hucre(TUR1.gizli)), 0.28], [tm.al14 + 0.5, tut(KUTU), 0.5], [tm.kapat1, [775, 1003], 0.05], [tm.kapat1 + 0.25, [775, 1065], 0.25]];
      TUR1.diz.forEach((n, i) => { q.push([tm.diz1[i], tut(hucre(n)), 0.22], [tm.diz1[i] + 0.38, tut(SL[i]), 0.38]); });
      q.push([tm.diz1[2] + 0.8, EV.d, 0.38]);
      eller.push({ who: DF, omuz: OM.dSag, p: yolAt(t, q) });
    }
    if (t >= tm.degis - 0.5 && t < tm.degis + 1.2) {   // Necmi: iki elle iki ucu değiştirir (kollar çaprazlanır)
      const inU = W(t, tm.degis - 0.44, 0.36), cik = W(t, tm.degis + SWD + 0.06, 0.36), sw = ease.state(seg(t, tm.degis, SWD));
      const a = t < tm.degis ? kar(EV.n, SL[0], inU) : t < tm.degis + SWD + 0.03 ? H.yay(SL[0], SL[2], sw, SWA) : kar(SL[2], EV.n2, cik);
      const b = t < tm.degis ? kar(EV.n2, SL[2], inU) : t < tm.degis + SWD + 0.03 ? H.yay(SL[2], SL[0], sw, SWB) : kar(SL[0], EV.n, cik);
      eller.push({ who: NC, omuz: OM.nSag, p: [b[0], b[1] - 84] }, { who: NC, omuz: OM.nSol, p: [a[0], a[1] - 84] });
    }
    if (t >= tm.ac1 - 0.05) {   // Necmi kutunun kapağını kaldırır
      eller.push({ who: NC, omuz: [360, 40], p: yolAt(t, [[tm.ac1, [690, 1225]], [tm.ac1 + 0.12, [760, 1211], 0.12], [tm.ac1 + 0.42, [742, 1013], 0.3], [tm.ac1 + 0.8, [700, 975], 0.3]]) });
    }
  } else {
    // ——— 2. tur (kesmeyle başlar: dört kart seçilmiş, deste kapalı) ———
    deste = true;
    for (const n of TUR2.sec) {
      const h = hucre(n);
      if (n === TUR2.gizli) {
        const u = ease.state(seg(t, tm.al5, 0.4));
        if (u >= 1) { kutu.ic = n; continue; }
        kartlar.push({ n, p: kar(h, KUTU, u), yuz: 1, sec: 1 - W(t, tm.al5 + 0.08, 0.2), k: lerp(1, 0.8, u), z: 5 });
        continue;
      }
      const i = TUR2.diz.indexOf(n), u = ease.state(seg(t, tm.diz2[i], 0.3));
      kartlar.push({ n, p: kar(h, SL[i], u), yuz: 1, sec: t < tm.diz2[i] ? 1 - W(t, tm.diz2[i] - 0.1, 0.2) : 0, k: 1, z: u > 0 && u < 1 ? 5 : 2 });
    }
    kutu.kapak = (1 - W(t, tm.kapat2, 0.22)) + W(t, tm.ac2 + 0.12, 0.3);
    if (t < tm.r2 + 0.5) eller.push({ who: NC, omuz: OM.nSol, p: yolAt(t, [[tm.r2 - 0.2, hucre(13)], [tm.r2 + 0.42, EV.n, 0.4]]) });   // Necmi'nin eli dördüncü karttan kalkar
    if (t < tm.diz2[2] + 0.9) {   // Defne: kartı kutuya koyar, kapağı kapatır, üçünü dizer
      const q = [[tm.r2 + 0.02, EV.d], [tm.al5, tut(hucre(TUR2.gizli)), 0.24], [tm.al5 + 0.4, tut(KUTU), 0.4], [tm.kapat2, [775, 1003], 0.05], [tm.kapat2 + 0.22, [775, 1065], 0.22]];
      TUR2.diz.forEach((n, i) => { q.push([tm.diz2[i], tut(hucre(n)), 0.2], [tm.diz2[i] + 0.3, tut(SL[i]), 0.3]); });
      q.push([tm.diz2[2] + 0.7, EV.d, 0.36]);
      eller.push({ who: DF, omuz: OM.dSag, p: yolAt(t, q) });
    }
    if (t >= tm.c2 - 0.15 && t < tm.gen5 + 0.1) {   // Necmi uzanır, vazgeçer: açık avuçla "dokunmuyorum"
      const p = yolAt(t, [[tm.c2 - 0.1, EV.n], [tm.c2 + 0.34, [262, 925], 0.42], [tm.dokunma + 0.05, [262, 925], 0], [tm.dokunma + 0.4, [300, 760], 0.32]]);
      const sal = W(t, tm.dokunma + 0.4, 0.15) * 30 * Math.sin(TAU * Math.max(0, t - tm.dokunma - 0.4) / 0.4);
      eller.push({ who: NC, omuz: OM.nSol, p: [p[0] + sal, p[1]], avuc: t > tm.dokunma + 0.08 ? 1 : 0 });
    }
    if (t >= tm.ac2 - 0.05 && t < tm.necK2 + 0.1) {
      eller.push({ who: NC, omuz: [360, 40], p: yolAt(t, [[tm.ac2, [690, 1225]], [tm.ac2 + 0.12, [760, 1211], 0.12], [tm.ac2 + 0.42, [742, 1013], 0.3], [tm.ac2 + 0.8, [700, 975], 0.3]]) });
    }
  }
  kartlar.sort((a, b) => a.z - b.z);
  return { deste, kartlar, kutu, eller };
}

// ═══════════════════════════ Tepeden masa planı ═══════════════════════════
function insert(K, t, S) {
  const { ctx } = K, m = masaAt(t, S.tm);
  ctx.save(); ctx.translate(IOX, 0);
  K.rect(-400, -400, 1880, 2800, KECE, 0, 0);
  // keçe dokusu: sabit, seyrek kısa çizgiler (tohumlu)
  const r = H.mulberry32(206);
  ctx.save(); ctx.globalAlpha = 0.5;
  for (let i = 0; i < 70; i++) { const x = -40 + r() * 1160, y = 230 + r() * 1700; K.line(x, y, x + 14, y + 5, 3, KECE2); }
  ctx.restore();
  K.rect(-400, 150, 1880, 96, AHSAP, LW, 0); K.rect(-400, 150, 1880, 30, AHSAP2, LW * 0.6, 0);   // masanın uzak kenarı (kartın arkasında)
  K.rect(-400, 150, 372, 2600, AHSAP, LW, 0); K.rect(1052, 150, 400, 2600, AHSAP, LW, 0);         // yan kenarlar
  if (m.deste) desteCiz(K, DESTE);
  kutuCiz(K, KUTU, m.kutu);
  for (const k of m.kartlar) kartCiz(K, k.p, k.n, k);
  for (const e of m.eller) elUst(K, e.who, e.p, e.omuz, e);
  ctx.restore();
}

// ═══════════════════════════ Geniş plan: masa (üstü kameraya yatık) ═══════════════════════════
function masaNokta([ix, iy]) {
  const u = (ix - 40) / 1000, v = Math.max(0.085, clamp01((iy - 380) / 1400));
  const x0 = lerp(MASA.fx0, MASA.nx0, v), x1 = lerp(MASA.fx1, MASA.nx1, v);
  return { p: [lerp(x0, x1, u), lerp(MASA.fy, MASA.ny, v)], sx: (x1 - x0) / 1000, sy: (MASA.ny - MASA.fy) / 1400 };
}
function masaGenis(K, t, S) {
  const { ctx } = K, { fy, ny, fx0, fx1, nx0, nx1, etek } = MASA, m = masaAt(t, S.tm);
  // ayaklar ve etek
  K.rect(nx0 + 40, ny + etek - 6, 44, 420, '#6E4726', LW, 6); K.rect(nx1 - 84, ny + etek - 6, 44, 420, '#6E4726', LW, 6);
  K.poly([[fx0 - 16, fy - 10], [fx1 + 16, fy - 10], [nx1 + 18, ny + 8], [nx0 - 18, ny + 8]], AHSAP2, LW);
  K.poly([[fx0 + 8, fy + 8], [fx1 - 8, fy + 8], [nx1 - 10, ny - 12], [nx0 + 10, ny - 12]], KECE, LW * 0.7);
  K.rect(nx0 - 18, ny + 8, nx1 - nx0 + 36, etek, AHSAP, LW, 6);
  const koy = (pt, fn) => { const q = masaNokta(pt); ctx.save(); ctx.translate(q.p[0], q.p[1]); ctx.scale(q.sx, q.sy); fn(); ctx.restore(); };
  if (m.deste) koy(DESTE, () => desteCiz(K, [0, 0]));
  koy(KUTU, () => kutuCiz(K, [0, 0], m.kutu));
  for (const k of m.kartlar) koy(k.p, () => kartCiz(K, [0, 0], k.n, k));
}

// ═══════════════════════════ Mekân: ofis, gösteri günü ═══════════════════════════
const ISIK = { ...M.ISIK.gunduz };
function oda(K, t, acik) {
  const { ctx } = K;
  M.oda(K, { x0: -900, x1: 2500, isik: ISIK, duvar: 'cizgili', zemin: 'ahsap' });
  M.pencere(K, -330, 640, 330, 420, { isik: ISIK, t, manzara: 'istanbul', marti: true });
  // bayrak ipi (döngü: hafifçe sallanır)
  const p0 = [20, 770], p1 = [960, 760], n = 13, renk = [PAL.coral, PAL.mustard, PAL.cream, '#7E8460'];
  ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.quadraticCurveTo(490, 900, p1[0], p1[1]); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n, x = (1 - u) * (1 - u) * p0[0] + 2 * u * (1 - u) * 490 + u * u * p1[0], y = (1 - u) * (1 - u) * p0[1] + 2 * u * (1 - u) * 900 + u * u * p1[1];
    const s = 7 * Math.sin(TAU * (t / 2.3 + i * 0.13));
    K.poly([[x - 26, y - 2], [x + 26, y - 2], [x + s, y + 62]], renk[i % 4], LW * 0.7);
  }
  M.duvarSaati(K, 655, 1010, 46, 14.2 + t / 60, t);
  M.kapi(K, KAPI.x, KAPI.y, KAPI.w, KAPI.h, { acik, yon: -1, ic: '#1C3638', renk: '#8C6A44', isik: ISIK });
  // saksı (kapının sağında)
  K.rect(1280, 1340, 110, 160, '#B5482A', LW, 8);
  for (const [a, L] of [[-0.5, 170], [-0.15, 220], [0.25, 190], [0.6, 150]]) H.yaprak(K, 1335, 1345, L, -Math.PI / 2 + a + 0.03 * Math.sin(TAU * t / 3.1 + a * 5), PAL.green, 1);
}
const kapiXf = acik => KAPI.x + KAPI.w - KAPI.w * Math.cos(clamp01(acik) * 82 * Math.PI / 180);

// ═══════════════════════════ Sayaç ve soru panosu ═══════════════════════════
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
// Düşünme süresinde iki soru yazıyla: sayacın altında kâğıt pano; maddeler 0,3 sn arayla girer, okunurken kıpırdamaz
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
    if (q.ilk) { K.circ(x0 + pad + 22, y - 16, 24, PAL.mustard, LW * 0.6); K.text(String(q.i + 1), x0 + pad + 22, y - 4, 32, INK, 900); }
    ctx.font = `700 ${fs}px Rubik`; ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.fillText(q.o, x0 + pad + num, y);
    ctx.restore(); y += lh;
  });
  ctx.restore();
}

// ═══════════════════════════ build ═══════════════════════════
const kam = ([wx, wy], [sx, sy], z) => [z, Math.round(wx - (sx - 540) / z), Math.round(wy - (sy - 960) / z)];
const ayakta = (key, o = {}) => H.kisi(key, { x: X[key], ...POZ.dur, ...o, head: { tilt: 0, look: [0, 0.02], ...(o.head || {}) } });
const BAS = {}; for (const k of [HK, DF, NC]) BAS[k] = H.eklem(k, ayakta(k), 'head');
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    h1: T('h1'), h1s: T('h1>'), a1: T('a1'), a1s: T('a1>'), a2: T('a2'), a2s: T('a2>'), a3: T('a3'), a3s: T('a3>'),
    h2: T('h2'), h2bak: T('h2:3'), h2s: T('h2>'), ondort: T('h2:7'),
    c1: T('c1'), birDaha: T('c1:2'), c1s: T('c1>'), c2: T('c2'), dokunma: T('c2:2'), c2s: T('c2>'),
    h3: T('h3'), bes: T('h3:2'), h3s: T('h3>'),
    c3: T('c3'), c3hic: T('c3:2'), c3bir: T('c3:4'), c3ne: T('c3:8'), c3bul: T('c3:9'), c3nas: T('c3:10'), c3s: T('c3>'),
    q1: T('q1'), q1yet: T('q1:3'), q1necmi: T('q1:4'), q1peki: T('q1:6'), q1bunu: T('q1:8'), q1s: T('q1>'),
    q2: T('q2'), q2onalti: T('q2:4'), q2yine: T('q2:8'), q2neden: T('q2:11'), q2s: T('q2>'),
  };
  // geniş plan olayları
  tm.cik1 = tm.h1s - 0.25;                    // Hikmet kapıya yürür
  tm.a3ist = T('a3:3');                       // "İsterseniz…"
  tm.cik2 = T('a3:6');                        // Defne sola, kadraj dışına yürür (sihirbazla aynı yere çıkmaz)
  tm.gir = tm.h2 - 0.43;                      // Hikmet içeri girer
  // tepeden planlar
  tm.ins1 = T('a1:3') - 0.1;
  tm.tik = [0, 1, 2, 3].map(i => T('a1:6') + 0.3 * i);
  tm.topla = tm.tik[3] + 0.17;
  tm.al14 = Math.max(tm.a2 + 0.44, tm.topla + 1.0);
  tm.kapat1 = tm.al14 + 0.8;                  // kart kutuda 0,3 sn açık görünür, sonra kapak
  tm.diz1 = [0, 1, 2].map(i => Math.max(T('a2:3') + 0.09, tm.kapat1 + 0.5) + 0.6 * i);
  tm.gen2 = tm.a3 - 0.11;
  tm.ins2 = tm.a3s + 0.05;                    // uç değiştirme Defne'nin sözü bitip o çıktıktan sonra
  tm.degis = tm.ins2 + 0.42;
  tm.bak = T('h2:4') - 0.1;
  tm.hikK = T('h2:7') - 0.12;
  tm.ac1 = tm.h2s + 0.05;
  tm.gen4 = tm.birDaha - 0.1;                  // "Bir daha yapın!": geniş plan, Hikmet yeniden çıkar
  tm.cik3 = tm.birDaha + 0.05;
  tm.r2 = tm.c1s + 0.07;
  tm.al5 = tm.r2 + 0.25; tm.kapat2 = tm.r2 + 0.85;
  tm.diz2 = [0, 1, 2].map(i => tm.r2 + 1.25 + 0.42 * i);
  tm.gen5 = tm.c2s + 0.05; tm.gir2 = tm.gen5;   // 2. tur: Hikmet yeniden girer
  tm.ac2 = tm.h3s + 0.05;
  tm.necK2 = tm.c3 - 0.1;
  tm.iki = tm.q1 - 0.2;
  tm.iki2 = tm.q1peki - 0.1;
  tm.defK = tm.q2 - 0.2;
  const INS = [1, IOX + 540, 960];
  const KAM = {
    genis: kam([600, BAS[HK][1]], [540, 668], 0.9),
    hik: kam([X[HK] + 10, BAS[HK][1]], [505, 805], 1.42),
    nec: kam([X[NC] + 20, BAS[NC][1]], [505, 800], 1.42),
    iki: kam([(X[DF] + X[HK]) / 2 + 22, BAS[HK][1]], [505, 805], 1.42),
    def: kam([X[DF] + 50, BAS[DF][1]], [505, 876], 1.42),
    sayac: kam([540, BAS[HK][1]], [520, 1150], 0.9),
  };
  tm.KAM = KAM;
  const film = H.sahneler([
    { id: 'genis', t0: 0, cam: [[0, ...KAM.genis]], itme: [1.035, 505, 900] },
    { id: 'ins1', ins: true, t0: tm.ins1, cam: [[0, ...INS]], itme: [1.04, 505, 500] },
    { id: 'genis2', t0: tm.gen2, cam: [[0, ...KAM.genis]], itme: [1.03, 620, 900] },
    { id: 'ins2', ins: true, t0: tm.ins2, cam: [[0, 1.12, IOX + 420, 990]], itme: [1.04, 420, 1120] },
    { id: 'genis3', t0: tm.gir, cam: [[0, ...KAM.genis]], itme: [1.04, 700, 800] },
    { id: 'bak', ins: true, t0: tm.bak, cam: [[0, 1.25, IOX + 520, 1088]], itme: [1.04, 520, 1000] },
    { id: 'hik', t0: tm.hikK, kisa: true, cam: [[0, ...KAM.hik]], itme: [1.03, 505, 805] },
    { id: 'ac1', ins: true, t0: tm.ac1, cam: [[0, 1.2, IOX + 560, 1078], [tm.ac1 + 0.12, 1.3, IOX + 550, 1066]] },
    { id: 'genis4', t0: tm.gen4, cam: [[0, ...KAM.genis]], itme: [1.03, 700, 800] },
    { id: 'ins3', ins: true, t0: tm.r2, cam: [[0, ...INS]], itme: [1.04, 505, 500] },
    { id: 'genis5', t0: tm.gen5, cam: [[0, ...KAM.genis]], itme: [1.04, 700, 800] },
    { id: 'ac2', ins: true, t0: tm.ac2, kisa: true, cam: [[0, 1.2, IOX + 560, 1078], [tm.ac2 + 0.12, 1.3, IOX + 550, 1066]] },
    { id: 'nec2', t0: tm.necK2, cam: [[0, ...KAM.nec], [tm.c3bir - 0.15, 1.46, KAM.nec[1] + 14, KAM.nec[2] - 6]] },
    { id: 'iki', t0: tm.iki, cam: [[0, ...KAM.iki]], itme: [1.04, 505, 805] },
    { id: 'iki2', t0: tm.iki2, cam: [[0, KAM.iki[0] * 1.03, KAM.iki[1] + 40, KAM.iki[2]]], itme: [1.03, 600, 805] },
    { id: 'def', t0: tm.defK, cam: [[0, ...KAM.def]], itme: [1.04, 505, 876] },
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
    if (sc.itme) itme(cam, clamp01((t - sc.t0) / Math.min(8, (sc.t1 ?? tm.end) - sc.t0)), sc.itme[0], sc.itme[1], sc.itme[2]);
    if (sc.id === 'sayac') itme(cam, clamp01((t - tm.cd0) / 10), 1.07, 520, 1210);
    if (sc.id === 'buldum') itme(cam, clamp01((t - tm.buldum) / 6), 1.06, 505, 876);
  },
  dunya(K, t, B) { if (B.sc.ins) insert(K, t, S); else sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, ins = !!B.sc.ins;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    if (B.sc.id === 'sayac') sorular(K, t, tm, ep.sorular || [], B.top + 106);
    if (t < tm.end && !(t >= tm.cd0 - 0.05 && t < tm.buldum - 0.05))
      H.altyazi(K, S.tl, t, B.cam, ins ? {} : B.heads, { y: ins ? 1280 : /^nec/.test(B.sc.id) ? 1266 : /^genis/.test(B.sc.id) ? 1300 : 1290, split: { a2: 3, h2: 4, q1: 6, q2: 8 }, kuyruksuz: ins || /^genis[2-5]/.test(B.sc.id) });   // geniş planda kuyruk dizili kartların üstüne düşüyordu
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

// ——— Geniş plan ve yakın planlar: ofis. Soldan sağa Necmi, Defne, Hikmet; sağda kapı; önde masa ———
const bakF = (h, q, kx = 380, ky = 420) => [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / kx)), Math.max(-0.3, Math.min(0.55, (q[1] - h[1]) / ky))];
const MASA_ORTA = [520, 1330], KAMERA = [0, 0.02];
function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tl, { ctx } = K;
  // kapı: Hikmet çıkar, Defne çıkar, Hikmet girer
  const acik = Math.max(pIn(t, tm.cik1 + 0.2, tm.cik1 + 0.95, 0.3, 0.28), pIn(t, tm.cik3 + 0.2, tm.cik3 + 0.95, 0.3, 0.28), pIn(t, tm.gir - 0.12, tm.gir + 1.0, 0.25, 0.3), pIn(t, tm.gir2 - 0.12, tm.gir2 + 1.0, 0.25, 0.3));
  oda(K, t, acik);
  const xf = kapiXf(acik);

  // ——— kim sahnede ———
  const hikYok = (t >= tm.cik1 + 1.1 && t < tm.gir + 0.08) || (t >= tm.cik3 + 1.1 && t < tm.gir2 + 0.08);
  const defYok = (t >= tm.cik2 + 1.45 && t < tm.gen4) || (t >= tm.r2 && t < tm.iki);   // iki turda da dizdikten sonra çıkar
  const necVar = !/^iki|^def|^hik/.test(id);
  const sayacta = id === 'sayac';

  // ——— Necmi ———
  const np = ayakta(NC, { expr: IF.merak }), nO = { heads };
  np.head.look = bakF(BAS[NC], MASA_ORTA);
  // ——— Defne ———
  let dp = ayakta(DF, { expr: IF.tebessum }), dYuru = false; const dO = { heads };
  // ——— Hikmet ———
  let hp = ayakta(HK, { expr: IF.sinsi }), hYuru = false; const hO = { heads };
  let asaAci = -1.2, asaVar = true, asaEl = [X[HK] + 150, 1150];

  if (id === 'genis') {
    // kanca: Hikmet değneğini kaldırmış; 0,3 sn'de değnek kutuyu gösterir; "bileceğim"de kapıya yürür
    const g = 1 - W(t, tm.cik1 - 0.2, 0.25);
    asaEl = kar([X[HK] + 150, 1150], [X[HK] + 172, 1085], g);
    asaAci = lerp(-1.2, lerp(-1.45, -0.7, pIn(t, 0.3, 1.45, 0.3, 0.3)), g);
    hp.expr = IF.sinsi; hp.head.look = t < 0.25 ? KAMERA : t < 1.35 ? bakF(BAS[HK], [700, 1500]) : KAMERA;
    if (t >= tm.cik1) { hp = H.yuru(HK, t, { t0: tm.cik1, x0: X[HK], x1: KAPI.dis, hiz: 520, poz: { expr: IF.sinsi } }); hYuru = true; }
    const hx = hYuru ? hp.x : X[HK];
    np.head.look = t < tm.a1 - 0.05 ? bakF(BAS[NC], [hx, BAS[HK][1]]) : bakF(BAS[NC], BAS[DF]);
    np.expr = IF.merak;
    // Defne: önce Hikmet'e bakar, a1'de Necmi'ye döner ve masayı gösterir
    dp.head.look = t < tm.a1 - 0.12 ? bakF(BAS[DF], [hx, BAS[HK][1]]) : bakF(BAS[DF], BAS[NC]);
    const g2 = W(t, tm.a1 + 0.05, 0.3);
    if (g2 > 0.01) dO.L = [kar(H.elYeri(DF, dp, 'L', 'asagi'), [X[DF] - 150, 1160], g2), g2, 'B'];
  }
  if (id === 'genis2') {
    // Defne: "Ben de çıkıyorum." (el sallar) · "İsterseniz iki uçtaki…" (dizili kartları gösterir) · sola, kadraj dışına yürür
    dp.expr = IF.tebessum; dp.head.look = bakF(BAS[DF], BAS[NC]);
    const s = pIn(t, tm.gen2 + 0.05, tm.a3ist - 0.12, 0.22, 0.2);
    if (s > 0.01) dO.R = [kar(H.elYeri(DF, dp, 'R', 'asagi'), H.elYeri(DF, dp, 'R', 'yukari'), s), s, 'B'];
    const g = pIn(t, tm.a3ist, tm.cik2 - 0.1, 0.25, 0.2);
    if (g > 0.01) dO.L = [kar(H.elYeri(DF, dp, 'L', 'asagi'), [X[DF] - 150, 1160], g), g, 'B'];
    if (t >= tm.cik2) { dp = H.yuru(DF, t, { t0: tm.cik2, x0: X[DF], x1: -300, hiz: 600, poz: { expr: IF.tebessum } }); dYuru = true; }
    const dx = dYuru ? dp.x : X[DF];
    np.expr = IF.sinsi; np.head.look = dx > -120 ? bakF(BAS[NC], [dx, BAS[DF][1]]) : bakF(BAS[NC], MASA_ORTA);
    const ov = W(t, tm.cik2 + 1.0, 0.3);   // ellerini ovuşturur (bozmaya hazırlanır)
    if (ov > 0.01) { const o = 9 * Math.sin(TAU * t / 0.5) * ov; nO.L = [[X[NC] - 14 + o, 1178], ov, 'A']; nO.R = [[X[NC] + 14 - o, 1178], ov, 'A']; }
  }
  if (id === 'genis4') {
    // Necmi: "Bir daha yapın!" (kapıyı gösterir); Hikmet yeniden çıkar; Defne masanın başında
    if (t >= tm.cik3) { hp = H.yuru(HK, t, { t0: tm.cik3, x0: X[HK], x1: KAPI.dis, hiz: 520, poz: { expr: IF.sinsi } }); hYuru = true; }
    const hx = hYuru ? hp.x : X[HK];
    np.expr = IF.hayret; np.head.look = bakF(BAS[NC], [hx, BAS[HK][1]]);
    const g = W(t, tm.gen4 + 0.02, 0.22);
    nO.R = [kar(H.elYeri(NC, np, 'R', 'asagi'), [X[NC] + 150, 1090], g), g, 'B']; nO._isaret = g > 0.6; nO._hedef = [KAPI.x + 60, 1040];
    dp.expr = IF.tebessum; dp.head.look = bakF(BAS[DF], [hx, BAS[HK][1]]);
  }
  if (id === 'genis5') {
    // 2. tur: Hikmet girer, masaya bakar: "Kutudaki kart beş." (değnek kutuyu gösterir)
    const t1 = tm.gir2 + 0.1 + (KAPI.dis - X[HK]) / 560;
    if (t < t1) { hp = H.yuru(HK, t, { t0: tm.gir2 + 0.1, x0: KAPI.dis, x1: X[HK], hiz: 560, poz: { expr: IF.emin } }); hYuru = true; }
    else {
      const g = W(t, tm.bes - 0.1, 0.22);
      hp.expr = g > 0.5 ? IF.tebessum : IF.emin; hp.head.look = t < tm.bes + 0.25 ? bakF(BAS[HK], [430, 1520]) : KAMERA;
      asaEl = kar(asaEl, [X[HK] + 168, 1100], g); asaAci = lerp(-1.2, -0.8, g);   // değnek sağ yukarıda kalır (gövdeyi kesmez)
    }
    const hx = hYuru ? hp.x : X[HK];
    np.expr = IF.merak; np.head.look = bakF(BAS[NC], [hx, BAS[HK][1]]);
    np.armL = { ...POZ.belde.armL };
  }
  if (id === 'genis3') {
    // Hikmet girer, yerine yürür; "bilmiyorum"da masaya bakar. Necmi sinsi, elleri belinde
    const t1 = tm.gir + 0.1 + (KAPI.dis - X[HK]) / 560;
    if (t < t1) { hp = H.yuru(HK, t, { t0: tm.gir + 0.1, x0: KAPI.dis, x1: X[HK], hiz: 560, poz: { expr: IF.emin } }); hYuru = true; }
    else { hp.expr = IF.emin; hp.head.look = t < tm.h2bak - 0.1 ? bakF(BAS[HK], BAS[NC]) : bakF(BAS[HK], [430, 1520]); asaAci = lerp(-1.2, -0.85, W(t, tm.h2bak, 0.3)); asaEl = kar(asaEl, [X[HK] + 165, 1110], W(t, tm.h2bak, 0.3)); }
    const hx = hYuru ? hp.x : X[HK];
    np.expr = IF.sinsi; np.head.look = bakF(BAS[NC], [hx, BAS[HK][1]]);
    np.armL = { ...POZ.belde.armL };
  }
  if (id === 'hik') {   // "…on dört."
    hp.expr = IF.emin; hp.head.look = KAMERA;
    asaEl = [X[HK] + 172, 1085]; asaAci = lerp(-0.8, -1.4, W(t, tm.ondort - 0.05, 0.2));
    H.onayla(hp, t, tm.ondort + 0.2, 1, 0.4);
  }
  if (id === 'nec2') {  // "Helal olsun, hiç yanılmıyorsunuz!" · "Bir şey yapıyorsunuz ama ne?" · "Bulamıyorum."
    const a = 1 - W(t, tm.c3bir - 0.3, 0.3), b = pIn(t, tm.c3bir - 0.25, tm.c3bul - 0.12, 0.3, 0.2);
    np.expr = t < tm.c3bir - 0.2 ? IF.gulus : t < tm.c3bul - 0.1 ? IF.suphe : t < tm.c3nas - 0.15 ? IF.hayret : IF.merak;
    np.head.look = t < tm.c3bir - 0.2 ? [0.42, -0.02] : t < tm.c3bul - 0.1 ? [0.5 * Math.sin(TAU * (t - tm.c3bir) / 2.4 + 0.9), 0.04] : t < tm.c3nas - 0.15 ? KAMERA : bakF(BAS[NC], BAS[HK]);   // "Nasıl başarıyorsunuz?": Hikmet Bey'e döner
    if (a > 0.01) {   // alkış: iki el göğüs önünde açılıp kapanır
      const o = 26 * (0.5 + 0.5 * Math.sin(TAU * t / 0.36)) * a;
      nO.L = [[X[NC] - 18 - o, 1168], a, 'A']; nO.R = [[X[NC] + 18 + o, 1168], a, 'A'];
    }
    if (b > 0.01) np.armR = { sh: lerp(np.armR.sh, 18, b), el: lerp(np.armR.el, -168, b) };
    H.omuzSilk(np, t, tm.c3bul - 0.05, 0.75);
  }
  if (id === 'iki' || id === 'iki2') {
    // "O da bizim yeteneğimiz, Necmi Bey." (Necmi'ye, gülümser; değnek kalkar) · "Peki sizce bunu nasıl başarıyoruz?" (kameraya)
    const son = id === 'iki2';
    hp.expr = son ? IF.sinsi : IF.gulus; dp.expr = IF.tebessum;
    hp.head.look = son ? KAMERA : bakF(BAS[HK], BAS[NC]);
    dp.head.look = son ? KAMERA : bakF(BAS[DF], BAS[HK]);
    if (!son) H.onayla(dp, t, tm.q1necmi - 0.1, 1, 0.42);
    const yet = son ? 0 : pIn(t, tm.q1yet - 0.12, tm.iki2 + 0.3, 0.26);   // "yeteneğimiz": değnek havaya
    asaEl = son ? [X[HK] + 172, 1085] : kar([X[HK] + 150, 1140], [X[HK] + 176, 1040], yet);
    asaAci = son ? lerp(-0.8, -1.4, W(t, tm.q1bunu + 0.25, 0.25)) : lerp(-1.2, -1.5, yet);
  }
  const kart16 = t >= tm.q2onalti - 0.32;   // Defne "on altı"da 16 numaralı kartı kaldırır
  let k16 = null;
  if (id === 'def' || sayacta || id === 'buldum') {
    dp.expr = id === 'def' ? (t < tm.q2neden - 0.1 ? IF.emin : IF.merak) : IF.dusun; dp.head.look = KAMERA;
    hp.expr = IF.sinsi; hp.head.look = id === 'def' ? bakF(BAS[HK], BAS[DF]) : KAMERA;
    asaEl = [X[HK] + 150, 1140]; asaAci = -1.2;
    if (kart16) {
      const g = W(t, tm.q2onalti - 0.32, 0.3), in2 = sayacta ? W(t, tm.cd0 + 0.3, 0.5) : id === 'buldum' ? 1 : 0;
      const el = kar(kar(H.elYeri(DF, dp, 'L', 'asagi'), [X[DF] - 132, 1020], g), [X[DF] - 118, 1120], in2);
      dO.L = [el, 1, 'B']; k16 = [el[0] - 24, el[1] - 78];
    }
  }
  if (sayacta) {   // düşünme süresi: sahne durmaz
    const u = t - tm.cd0;
    np.expr = u < 4.8 ? IF.dusun : IF.dusun2;
    np.head.look = [0.38 * Math.sin(TAU * u / 4.4 + 0.5), 0.3 + 0.16 * Math.sin(TAU * u / 3.1)];
    const ce = W(t, tm.cd0 + 0.5, 0.4);
    np.armR = { sh: lerp(np.armR.sh, 18, ce), el: lerp(np.armR.el, -168, ce) };
    dp.head.look = [0.3 * Math.sin(TAU * u / 5.1 + 2.2), -0.02 + 0.06 * Math.sin(TAU * u / 2.9)]; dp.expr = IF.tebessum;
    hp.head.look = [0.26 * Math.sin(TAU * u / 3.8 + 1.1), 0.02];
    asaEl = [X[HK] + 160, 1110]; asaAci = -1.2 + 0.45 * Math.sin(TAU * u / 1.9);   // değneği çevirir
    if (u > 6.2) H.onayla(hp, t, tm.cd0 + 6.3, 1, 0.5);
  }
  if (id === 'buldum') { dp.expr = IF.gulus; dp.y -= H.buldumHop(t, tm.buldum, 46); }

  // ——— çizim: karakterler (masanın arkasında) → masa → masadakiler ———
  const klipli = (p, fn) => {   // kapıdan geçen: açık kanadın arkasında kaybolur
    if (p.x < KAPI.x - 110) return fn();
    ctx.save(); ctx.beginPath(); ctx.rect(-6000, -4000, 6000 + xf, 9000); ctx.clip(); fn(); ctx.restore();
  };
  const cizNec = () => {
    if (!necVar) return;
    const n = oyna(K, t, tl, NC, np, nO);
    if (nO.L && nO.L[1] > 0.5) n.tut('L');
    if (nO._isaret) n.isaret('R', nO._hedef || [n.handR[0] + 20, n.handR[1] - 200]);
  };
  const arkadan = id === 'genis2' && dYuru;   // Defne çıkarken Necmi'nin arkasından geçer
  if (!arkadan) cizNec();
  if (!defYok && !/^nec|^hik/.test(id)) {
    const ciz = () => {
      const d = oyna(K, t, tl, DF, dp, dO);
      if (dO._avuc) { d.parmak('L', 4, { yon: -Math.PI / 2 - 0.2, ac: 0.3 }); d.parmak('R', 4, { yon: -Math.PI / 2 + 0.2, ac: 0.3 }); }
      if (k16) { kartCiz(K, k16, 16, { rot: -0.1 }); d.tut('L'); }
      if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem(DF, dp, 'head'), { son: tm.proof, k: dp.s / 245 });
    };
    if (dYuru) klipli(dp, ciz); else ciz();
  }
  if (arkadan) cizNec();
  if (!hikYok && !/^nec/.test(id)) {
    const ciz = () => {
      if (!hYuru) hO.R = [asaEl, 1, 'B'];
      const h = oyna(K, t, tl, HK, hp, hO);
      if (hO._avuc) h.parmak('L', 4, { yon: -Math.PI / 2 - 0.2, ac: 0.3 });
      if (asaVar) { asa(K, h.handR, hYuru ? (hp.facing > 0 ? -1.1 : -2.05) : asaAci); h.tut('R'); }
    };
    if (hYuru) klipli(hp, ciz); else ciz();
  }
  masaGenis(K, t, S);
}
