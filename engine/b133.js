// Bölüm 133 · EZBERSİZ NUMARA (v4 "hikâye" dili, davranışın gizli nedeni, cevapsız tasarım; storyboard: hikayeler/bolum_133_v5.md).
// Logline: Rıfat Dede on iki torununun numarasını ezbere bilir, rehber kullanmaz, tuşlayarak arar, çalan telefonu ekrana bakmadan
// açar; ama en sevdiği, her gün konuştuğu torunu Emre'nin numarasında "Sıfır beş…"ten öteye gidemez.
// Kurgu: park, taş masa (Hikmet + Dede; dede ezbere tuşlar) → dede yakın (tuşlama) → dedenin salonu (kanaryaya yem verirken telefon
// çalar, bakmadan açar) → park (Hikmet sorar, "Sıfır beş…") → dede tek (cüzdandan Emre'yle fotoğrafı gösterir) → Hikmet kameraya
// sorar → sayaç (park: tavla zarı / salon: kanarya).
// GÖSTERME (belge + görev):
//  · Emre'nin dedeyi aradığı hiçbir karede yok: Emre'nin elinde telefon yok; çalan telefonda kimin aradığı görünmez (telefonun sırtı
//    kameraya döner, ekran hiç görünmez) ve söylenmez; çalan telefon ile Emre'nin fotoğrafı yan yana kesilmez (arada park planı).
//  · Rehber defteri ve hızlı arama tuşu yok. Tuşlarda rakam yok; ekranda okunur rakam dizisi yok (ekran boş ışık).
//  · Anlatım balonları (Hikmet'in anlatıcı sesi) kuyruksuz; anlatımda kimsenin ağzı oynamaz.
//  · Aynı planda art arda gelen repliklerde balon sönmez: ya tutulur ya sert değişir (yarı saydam kalıntı yok).
// Rıfat Dede yan karakter (`b133_dede`, kart burada türetilir; cast.js'e dokunulmaz). Hikmet (koyu geriye taranmış saç, burgulu kara
// bıyık, kalın gözlük, hardal yelek), Necmi (yanları kır kel, ince bıyık, okuma gözlüğü, zeytin hırka), 053 Kaptan Rıza (kaptan
// şapkası, kır sakal), 086/119 (kasket) görünüşlerinden ayrı: kar beyazı gür kabarık saç, kalın beyaz pala bıyık, gür ak kaşlar,
// gözlüksüz, uzun ince, kahve tüvit ceket + krem gömlek + kiremit örgü yelek, göğüs cebinde mendil.
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Rıfat Dede kartı (dondurulmuş) ═══════════════════════════
const DD = 'b133_dede', HK = 'hikmet';
if (!H.CARDS[DD]) {
  const h = H.CARDS.hikmet;
  // Baş = 1 U (uzunca yüz 0,84 × 1,06), boy ≈ 3,0 U, ince (göbek 0,04). Palet: saç/bıyık/kaş #F4F1EA (gölge #D6D1C6), ceket #7A5A40
  // (gölge #5F4530), yelek kiremit #B5563A, gömlek krem #EFE6D2, pantolon #5B5650, ten #D9A27A. Çizgi 0,05.
  H.CARDS[DD] = {
    ...h, key: DD, name: 'Rıfat Dede', role: 'on iki torunlu dede (yan karakter)', seed: 1331,
    head: { w: 0.84, h: 1.06, ear: 0.13 }, neck: 0.08,
    torso: { ...h.torso, len: 0.94, shoulder: 0.68, hip: 0.6, depth: 0.46, belly: 0.04, color: '#7A5A40', shade: '#5F4530' },
    arm: { ...h.arm, w: 0.17, color: '#7A5A40', shade: '#5F4530' },
    leg: { ...h.leg, color: '#5B5650', shade: '#47433E' },
    shoe: { ...h.shoe, color: '#2A1E17' },
    skin: '#D9A27A', skinShade: '#BF875F', hair: '#F4F1EA',
    eyes: { gap: 0.32, w: 0.16, h: 0.19, y: 0.05, lid: 0.1 },
    features: [],
  };
}
const SC = { [HK]: 250, [DD]: 246 };
const SAC = '#F4F1EA', SACK = '#D6D1C6';

function basta(K, key, p, fn) {
  const c = H.eklem(key, p, 'head'), { ctx } = K;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate((p.head.tilt || 0) * Math.PI / 180); ctx.scale(p.s, p.s);
  fn(ctx, (p.head.nod || 0) * 0.05); ctx.restore();
}
const dolu = (ctx, renk, lw = 0.04) => { ctx.fillStyle = renk; ctx.fill(); if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke(); } };
// Dedenin saçı, kaşları ve bıyığı (drawChar'dan SONRA). ex: ifade (kaş yüksekliği için)
function dedeBas(K, p) {
  const ex = p.expr || {}, lk = p.head.look || [0, 0];
  basta(K, DD, p, (ctx, nod) => {
    const ox = lk[0] * 0.05;
    // kabarık beyaz saç: tepede geriye taranmış kütle + kulak üstünde gür yan tutamlar
    ctx.beginPath();
    ctx.moveTo(-0.45, 0.02);
    ctx.quadraticCurveTo(-0.58, -0.12, -0.5, -0.28);
    ctx.quadraticCurveTo(-0.56, -0.44, -0.4, -0.5);
    ctx.quadraticCurveTo(-0.36, -0.64, -0.18, -0.6);
    ctx.quadraticCurveTo(-0.06, -0.7, 0.08, -0.62);
    ctx.quadraticCurveTo(0.24, -0.68, 0.32, -0.54);
    ctx.quadraticCurveTo(0.52, -0.5, 0.5, -0.3);
    ctx.quadraticCurveTo(0.6, -0.12, 0.45, 0.02);
    ctx.quadraticCurveTo(0.42, -0.14, 0.38, -0.24);
    ctx.quadraticCurveTo(0.3, -0.36, 0.14, -0.4);
    ctx.quadraticCurveTo(0.0, -0.44, -0.14, -0.4);
    ctx.quadraticCurveTo(-0.3, -0.36, -0.38, -0.24);
    ctx.quadraticCurveTo(-0.42, -0.14, -0.45, 0.02);
    ctx.closePath(); dolu(ctx, SAC, 0.04);
    ctx.beginPath(); for (const [x0, y0, x1, y1] of [[-0.3, -0.5, -0.16, -0.44], [-0.06, -0.58, 0.04, -0.47], [0.18, -0.55, 0.26, -0.44], [-0.47, -0.3, -0.42, -0.14], [0.47, -0.3, 0.42, -0.14]]) { ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2 + 0.03, (y0 + y1) / 2 - 0.02, x1, y1); }
    ctx.lineWidth = 0.022; ctx.strokeStyle = SACK; ctx.stroke();
    // gür ak kaşlar (ifadeye göre; uçları dışa kalkık tutam)
    // (cast'in koyu kaşını tam örter: aynı yer, aynı eğim)
    const by = -0.21 - (ex.brow || 0) + nod * 0.4, bt = (ex.browTilt || 0) * 0.06;
    for (const sx of [-1, 1]) {
      const inner = sx * 0.01, outer = sx * 0.35, top = -0.06;
      ctx.beginPath(); ctx.moveTo(inner, by + bt - 0.035); ctx.quadraticCurveTo(sx * 0.17, by - 0.07, outer, by - bt * 0.4 - 0.025);
      ctx.lineTo(outer + sx * 0.05, by - bt * 0.4 + 0.06); ctx.lineTo(outer - sx * 0.02, by - bt * 0.4 + 0.035); ctx.quadraticCurveTo(sx * 0.17, by + 0.0, inner, by + bt + 0.02); ctx.closePath();
      dolu(ctx, SAC, 0.026);
      ctx.beginPath(); ctx.moveTo(sx * 0.1, by - 0.03); ctx.lineTo(sx * 0.16, by - 0.01); ctx.moveTo(sx * 0.22, by - 0.03); ctx.lineTo(sx * 0.29, by + 0.0); ctx.lineWidth = 0.014; ctx.strokeStyle = SACK; ctx.stroke();
      void top;
    }
    // kalın pala bıyık (üst dudakta, uçları aşağı); ağız altında açık kalır
    ctx.save(); ctx.translate(ox, nod);
    ctx.beginPath(); ctx.moveTo(0, 0.17);
    ctx.bezierCurveTo(0.12, 0.12, 0.25, 0.14, 0.29, 0.26); ctx.quadraticCurveTo(0.31, 0.34, 0.27, 0.39); ctx.quadraticCurveTo(0.2, 0.26, 0.1, 0.24); ctx.quadraticCurveTo(0.04, 0.23, 0, 0.245);
    ctx.quadraticCurveTo(-0.04, 0.23, -0.1, 0.24); ctx.quadraticCurveTo(-0.2, 0.26, -0.27, 0.39); ctx.quadraticCurveTo(-0.31, 0.34, -0.29, 0.26); ctx.bezierCurveTo(-0.25, 0.14, -0.12, 0.12, 0, 0.16);
    ctx.closePath(); dolu(ctx, SAC, 0.035);
    ctx.beginPath(); for (const sx of [-1, 1]) { ctx.moveTo(sx * 0.08, 0.18); ctx.lineTo(sx * 0.11, 0.22); ctx.moveTo(sx * 0.18, 0.19); ctx.lineTo(sx * 0.22, 0.27); } ctx.lineWidth = 0.018; ctx.strokeStyle = SACK; ctx.stroke();
    ctx.restore();
  });
}
// Ceket ayrıntısı (önden): krem gömlek V'si, kiremit örgü yelek, yakalar, göğüs cebi ve mendil
function dedeCeket(K, p) {
  if (p.view === 'side') return;
  const n = H.eklem(DD, p, 'neck'), pl = H.eklem(DD, p, 'pelvis'), s = p.s, { ctx } = K;
  const L = pl[1] - n[1], top = n[1] + 0.02 * s;
  ctx.save(); ctx.lineJoin = 'round';
  // yelek
  ctx.beginPath(); ctx.moveTo(n[0] - 0.2 * s, top); ctx.lineTo(n[0] + 0.2 * s, top); ctx.lineTo(n[0] + 0.17 * s, top + L * 0.8); ctx.lineTo(n[0] - 0.17 * s, top + L * 0.8); ctx.closePath();
  ctx.fillStyle = '#B5563A'; ctx.fill(); ctx.lineWidth = LW * 0.6; ctx.strokeStyle = INK; ctx.stroke();
  for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(n[0] - 0.17 * s, top + L * 0.14 * i); ctx.lineTo(n[0] + 0.17 * s, top + L * 0.14 * i); ctx.lineWidth = 2; ctx.strokeStyle = '#94432C'; ctx.stroke(); }
  // gömlek V
  ctx.beginPath(); ctx.moveTo(n[0] - 0.12 * s, top - 0.01 * s); ctx.lineTo(n[0], top + 0.26 * s); ctx.lineTo(n[0] + 0.12 * s, top - 0.01 * s); ctx.closePath();
  ctx.fillStyle = '#EFE6D2'; ctx.fill(); ctx.lineWidth = LW * 0.55; ctx.strokeStyle = INK; ctx.stroke();
  // ceket yakaları
  for (const sx of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(n[0] + sx * 0.14 * s, top - 0.02 * s); ctx.lineTo(n[0] + sx * 0.22 * s, top + 0.1 * s); ctx.lineTo(n[0] + sx * 0.16 * s, top + 0.16 * s); ctx.lineTo(n[0] + sx * 0.2 * s, top + L * 0.86); ctx.lineTo(n[0] + sx * 0.34 * s, top + L * 0.86); ctx.lineTo(n[0] + sx * 0.32 * s, top - 0.02 * s); ctx.closePath();
    ctx.fillStyle = '#7A5A40'; ctx.fill(); ctx.lineWidth = LW * 0.6; ctx.strokeStyle = INK; ctx.stroke();
  }
  // göğüs cebi (ekranın solu = dedenin sağı: mendil) ve öbür yanda cep (telefon burada durur)
  ctx.beginPath(); ctx.rect(n[0] - 0.33 * s, top + 0.28 * s, 0.12 * s, 0.02 * s); ctx.fillStyle = '#5F4530'; ctx.fill();
  ctx.restore();
}
const cepYeri = p => { const n = H.eklem(DD, p, 'neck'); return [n[0] + 0.26 * p.s, n[1] + 0.32 * p.s]; };   // telefonun durduğu cep (ekranın sağı)
function mendil(K, p) { const n = H.eklem(DD, p, 'neck'), s = p.s; K.poly([[n[0] - 0.33 * s, n[1] + 0.3 * s], [n[0] - 0.29 * s, n[1] + 0.22 * s], [n[0] - 0.25 * s, n[1] + 0.27 * s], [n[0] - 0.21 * s, n[1] + 0.3 * s]], '#E2B13C', LW * 0.4); }
function dedeCiz(K, t, tl, p, o) {
  const r = oyna(K, t, tl, DD, p, o);
  dedeCeket(K, p); mendil(K, p); dedeBas(K, p);
  return r;
}

const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.12, open: 0, w: 0.9 },
  sevimli: { brow: 0.05, browTilt: -0.1, eye: 1.0, pupil: 0.95, curve: 0.34, open: 0, w: 0.9 },
  gulus: { brow: 0.05, browTilt: -0.12, eye: 0.7, pupil: 1, curve: 0.7, open: 0, w: 1.1, smileEyes: true },
  hayran: { brow: 0.11, browTilt: -0.08, eye: 1.12, pupil: 0.9, curve: 0.16, open: 0, w: 0.8 },
  sirit: { brow: 0.04, browTilt: -0.1, eye: 0.85, pupil: 1, curve: 0.55, open: 0, w: 1.0 },
  emin: { brow: -0.02, browTilt: 0.16, eye: 0.95, pupil: 1, curve: 0.3, open: 0, w: 0.9 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.02, open: 0, w: 0.8 },
  zor: { brow: 0.12, browTilt: -0.16, eye: 0.92, pupil: 0.95, curve: -0.04, open: 0, w: 0.8 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.08, pupil: 0.9, curve: 0.06, open: 0, w: 0.8 },
};

// Sayaç (sözsüz; "İpucu geliyor" yok): kartın hemen altında tek satır, hap + rozet (132 ile aynı biçim).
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

// ═══════════════════════════ Nesneler ═══════════════════════════
// Tuşlu cep telefonu. c: merkez (dünya); ang: açı; k: ölçek; yuz: 'on' (tuşlar, ekran boş ışık) | 'arka' (sırt: ekran görünmez).
// Tuşlarda rakam yok. Dönen: tuşların dünya konumları (3 × 4) — tuşlarken parmak hedefi.
const TUS = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) TUS.push([(c - 1) * 15, 10 + r * 12.5]);
function telefon(K, c, { ang = 0, k = 1.4, yuz = 'on', isik = 0 } = {}) {
  const { ctx } = K; ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(ang); ctx.scale(k, k);
  ctx.beginPath(); ctx.roundRect(-27, -62, 54, 124, 14); K.fs('#3A3F44', LW * 0.6 / k);
  if (yuz === 'on') {
    ctx.beginPath(); ctx.roundRect(-20, -52, 40, 40, 5); ctx.fillStyle = H.mixHex('#8FB59A', '#DDEFD8', isik); ctx.fill(); ctx.lineWidth = 2.4 / k * 1.4; ctx.strokeStyle = INK; ctx.stroke();
    for (let i = 0; i < 3; i++) { ctx.fillStyle = '#4E6A55'; ctx.fillRect(-16 + i * 4, -18 - i * 3, 2.6, 3 + i * 3); }   // çekim çubukları (rakam yok)
    for (const sx of [-1, 1]) { ctx.beginPath(); ctx.roundRect(sx * 13 - 8, -6, 16, 7, 3); ctx.fillStyle = '#6B7177'; ctx.fill(); }
    for (const [x, y] of TUS) { ctx.beginPath(); ctx.ellipse(x, y, 6, 4.6, 0, 0, TAU); ctx.fillStyle = '#C9CCC8'; ctx.fill(); ctx.lineWidth = 1.2; ctx.strokeStyle = INK; ctx.stroke(); }
  } else {
    ctx.beginPath(); ctx.roundRect(-20, -8, 40, 58, 8); ctx.lineWidth = 1.6; ctx.strokeStyle = '#2A2E33'; ctx.stroke();
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(-6 + i * 4, -44, 1.3, 0, TAU); ctx.fillStyle = '#1E2125'; ctx.fill(); }
  }
  ctx.restore();
  const co = Math.cos(ang), si = Math.sin(ang);
  return TUS.map(([x, y]) => [c[0] + (x * co - y * si) * k, c[1] + (x * si + y * co) * k]);
}
// Zil halkaları (cepte titreşen telefon): yay çizgileri, parlama yok
function zil(K, c, t, t0, t1, s) {
  if (t < t0 || t > t1) return;
  const ph = ((t - t0) / 0.7) % 1; if (ph > 0.55) return;
  const { ctx } = K, a = Math.sin(Math.PI * ph / 0.55);
  ctx.save(); ctx.globalAlpha = 1; ctx.lineCap = 'round';
  for (const sx of [-1, 1]) for (let i = 0; i < 2; i++) {
    const r = (0.15 + i * 0.09) * s * (0.9 + 0.1 * a);
    ctx.beginPath(); ctx.arc(c[0], c[1], r, sx > 0 ? -0.6 : Math.PI - 0.6 + 1.2 - 1.2, sx > 0 ? 0.6 : Math.PI + 0.6); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
  }
  ctx.restore();
}
// Eski usul basılı fotoğraf (dikey, tırtıklı beyaz kenar, sepya tonları): Emre ile dede yan yana gülümsüyor.
// Ekran ya da tablet gibi okunmasın diye: dikey, kâğıt ince, kenarı dişli, renkler soluk sepya, hafif eğik. c: merkez; w: genişlik (dünya)
function fotograf(K, c, w = 160, ang = -0.07) {
  const { ctx } = K, h = w * 1.3, k = w / 160;
  ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(ang);
  // tırtıklı kenar
  ctx.beginPath(); const n = 9, m = 12, r = w / n / 2;
  for (let i = 0; i < n; i++) ctx.arc(-w / 2 + r + i * 2 * r, -h / 2, r, Math.PI, 0);
  for (let i = 0; i < m; i++) ctx.arc(w / 2, -h / 2 + (h / m) / 2 + i * h / m, h / m / 2, -Math.PI / 2, Math.PI / 2);
  for (let i = n - 1; i >= 0; i--) ctx.arc(-w / 2 + r + i * 2 * r, h / 2, r, 0, Math.PI);
  for (let i = m - 1; i >= 0; i--) ctx.arc(-w / 2, -h / 2 + (h / m) / 2 + i * h / m, h / m / 2, Math.PI / 2, Math.PI * 1.5);
  ctx.closePath(); ctx.fillStyle = '#F6F0E2'; ctx.fill(); ctx.lineWidth = LW * 0.5; ctx.strokeStyle = INK; ctx.stroke();
  const ix = -w / 2 + 14 * k, iy = -h / 2 + 14 * k, iw = w - 28 * k, ih = h - 40 * k;
  ctx.save(); ctx.beginPath(); ctx.rect(ix, iy, iw, ih); ctx.clip();
  ctx.fillStyle = '#D8C29C'; ctx.fillRect(ix, iy, iw, ih); ctx.fillStyle = '#B9A07A'; ctx.fillRect(ix, iy + ih * 0.72, iw, ih);
  const fig = (fx, sac, gov, bik) => {
    const fy = iy + ih * 0.5;
    ctx.beginPath(); ctx.ellipse(fx, fy + 62 * k, 32 * k, 36 * k, 0, Math.PI, 0); ctx.fillStyle = gov; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#4A3A2C'; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(fx, fy, 19 * k, 24 * k, 0, 0, TAU); ctx.fillStyle = '#C9A27E'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(fx, fy - 15 * k, 20 * k, 12 * k, 0, Math.PI, 0); ctx.fillStyle = sac; ctx.fill(); ctx.stroke();
    for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(fx + sx * 7 * k, fy - 2 * k, 2.2 * k, 0, TAU); ctx.fillStyle = '#3A2C22'; ctx.fill(); }
    if (bik) { ctx.beginPath(); ctx.ellipse(fx, fy + 9 * k, 11 * k, 4.5 * k, 0, 0, TAU); ctx.fillStyle = '#F2EAD8'; ctx.fill(); ctx.lineWidth = 1.5; ctx.stroke(); }
    ctx.beginPath(); ctx.arc(fx, fy + (bik ? 12 : 9) * k, 6 * k, 0.15, Math.PI - 0.15); ctx.lineWidth = 2; ctx.strokeStyle = '#3A2C22'; ctx.stroke();
  };
  fig(-30 * k, '#F2EAD8', '#8C6E52', true);
  fig(30 * k, '#4A3A2C', '#7A8A7E', false);
  ctx.restore();
  ctx.lineWidth = 2; ctx.strokeStyle = '#8C7A62'; ctx.strokeRect(ix, iy, iw, ih);
  ctx.restore();
}
function bardak(K, x, y, k = 0.85, dolu = 0.8) {   // ince belli çay bardağı (tabaklı)
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.ellipse(0, -4, 30, 8, 0, 0, TAU); K.fs('#E8E2D4', LW * 0.5);
  const yol = () => { ctx.beginPath(); ctx.moveTo(-17, -66); ctx.quadraticCurveTo(-19, -44, -10, -36); ctx.quadraticCurveTo(-19, -18, -13, -8); ctx.lineTo(13, -8); ctx.quadraticCurveTo(19, -18, 10, -36); ctx.quadraticCurveTo(19, -44, 17, -66); ctx.closePath(); };
  yol(); ctx.fillStyle = '#E9EEEA'; ctx.fill();
  ctx.save(); yol(); ctx.clip(); ctx.fillStyle = '#B4521E'; ctx.fillRect(-25, -8 - 54 * dolu, 50, 54 * dolu); ctx.restore();
  yol(); ctx.lineWidth = LW * 0.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
// Tavla (masa üstünde düz, açık): ahşap kutu, üçgen haneler; birkaç pul
function tavla(K, cx, y0, y1, w) {
  const { ctx } = K, t = 0.1;
  const P = [[cx - w / 2, y0], [cx + w / 2, y0], [cx + w / 2 + w * t, y1], [cx - w / 2 - w * t, y1]];
  K.poly(P, '#9C6A3C', LW * 0.6);
  const ins = (u, v) => [lerp(lerp(P[0][0], P[1][0], u), lerp(P[3][0], P[2][0], u), v), lerp(y0, y1, v)];
  K.poly([ins(0.05, 0.12), ins(0.95, 0.12), ins(0.95, 0.88), ins(0.05, 0.88)], '#E9D3A6', LW * 0.4);
  for (let i = 0; i < 12; i++) {
    const u0 = 0.06 + i * 0.074, um = u0 + 0.037, u1 = u0 + 0.074, col = i % 2 ? '#B8473D' : '#3E5C4E';
    if (i === 6) continue;
    ctx.beginPath(); const a = ins(u0, 0.14), b = ins(u1, 0.14), m = ins(um, 0.48); ctx.moveTo(...a); ctx.lineTo(...b); ctx.lineTo(...m); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
    ctx.beginPath(); const a2 = ins(u0, 0.86), b2 = ins(u1, 0.86), m2 = ins(um, 0.52); ctx.moveTo(...a2); ctx.lineTo(...b2); ctx.lineTo(...m2); ctx.closePath(); ctx.fillStyle = i % 2 ? '#3E5C4E' : '#B8473D'; ctx.fill();
  }
  K.line(...ins(0.5, 0.1), ...ins(0.5, 0.9), 6, '#7A5030');
  for (const [u, v, c] of [[0.13, 0.74, '#F4EFE4'], [0.21, 0.74, '#F4EFE4'], [0.73, 0.26, '#2A2420'], [0.81, 0.26, '#2A2420'], [0.88, 0.74, '#2A2420']]) { const q = ins(u, v); K.ell(q[0], q[1], 13, 7, c, 3); }
}
function zar(K, x, y, n, a = 0, k = 1) {   // zar (önden, küçük); n: üstteki nokta sayısı
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(k, k);
  ctx.beginPath(); ctx.roundRect(-13, -13, 26, 26, 6); K.fs('#FBF8F0', 3);
  const D = { 1: [[0, 0]], 2: [[-6, -6], [6, 6]], 3: [[-6, -6], [0, 0], [6, 6]], 4: [[-6, -6], [6, -6], [-6, 6], [6, 6]], 5: [[-6, -6], [6, -6], [0, 0], [-6, 6], [6, 6]], 6: [[-6, -7], [6, -7], [-6, 0], [6, 0], [-6, 7], [6, 7]] }[n];
  for (const [dx, dy] of D) { ctx.beginPath(); ctx.arc(dx, dy, 2.6, 0, TAU); ctx.fillStyle = INK; ctx.fill(); }
  ctx.restore();
}
// Güvercin (yerde yem arar; baş kapalı formülle iner kalkar)
function guvercin(K, x, y, t, i, yon = 1) {
  const { ctx } = K, per = 1.6 + i * 0.37, u = ((t / per + i * 0.31) % 1 + 1) % 1, gaga = u < 0.22 ? Math.sin(Math.PI * u / 0.22) : 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(yon, 1);
  K.line(-6, 0, -8, 14, 4, '#C2412F'); K.line(8, 0, 6, 14, 4, '#C2412F');
  ctx.beginPath(); ctx.ellipse(0, -18, 38, 22, -0.1, 0, TAU); K.fs('#9AA3A8', 3.5);
  ctx.beginPath(); ctx.moveTo(-30, -20); ctx.lineTo(-60, -30); ctx.lineTo(-58, -12); ctx.closePath(); K.fs('#7C858B', 3.5);
  ctx.beginPath(); ctx.ellipse(-4, -22, 22, 10, -0.15, 0, TAU); ctx.fillStyle = '#B7BEC2'; ctx.fill();
  const hx = 32, hy = -34 + gaga * 30;
  K.line(22, -26, hx, hy, 14, '#6E8C86');
  K.circ(hx, hy - 4, 13, '#8A949A', 3.5); K.poly([[hx + 11, hy - 6], [hx + 22, hy - 2], [hx + 11, hy + 1]], '#E2B13C', 2);
  K.circ(hx + 4, hy - 7, 2.6, INK, 0);
  ctx.restore();
}
// Kanarya (kafeste; iki tünek arasında sıçrar: kapalı formül)
function kanarya(K, x, y, t) {
  const per = 2.4, u = ((t / per) % 1 + 1) % 1;
  const A = [x - 34, y], B = [x + 30, y - 40];
  let p, yon;
  if (u < 0.4) { p = A; yon = 1; } else if (u < 0.5) { const v = ease.state((u - 0.4) / 0.1); p = [lerp(A[0], B[0], v), lerp(A[1], B[1], v) - 26 * Math.sin(Math.PI * v)]; yon = 1; }
  else if (u < 0.9) { p = B; yon = -1; } else { const v = ease.state((u - 0.9) / 0.1); p = [lerp(B[0], A[0], v), lerp(B[1], A[1], v) - 26 * Math.sin(Math.PI * v)]; yon = -1; }
  const { ctx } = K; ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(yon, 1);
  ctx.beginPath(); ctx.moveTo(-14, -8); ctx.lineTo(-30, -2); ctx.lineTo(-26, 4); ctx.closePath(); K.fs('#D9A21E', 2.5);
  ctx.beginPath(); ctx.ellipse(0, -10, 17, 12, -0.2, 0, TAU); K.fs('#F2CF3B', 2.5);
  K.circ(12, -22, 9, '#F2CF3B', 2.5); K.poly([[19, -24], [27, -21], [19, -18]], '#E2763C', 1.5); K.circ(14, -24, 1.8, INK, 0);
  ctx.restore();
}
function kafes(K, x, y, t, { arka = true } = {}) {   // (x, y): kafesin tabanı ortası; ayaklı askı
  const { ctx } = K, w = 190, h = 230;
  if (arka) {
    K.rect(x - 8, y, 16, 1500 - y, '#5A4636', LW * 0.6, 3); K.ell(x, 1500, 70, 14, '#5A4636', LW * 0.6);
    K.rect(x - w / 2 - 10, y - 10, w + 20, 22, '#C9963A', LW * 0.7, 6);
    for (const [px, py] of [[x - 34, y - 70], [x + 30, y - 110]]) K.line(px - 40, py + 2, px + 40, py + 2, 5, '#8C5C36');
    K.rect(x + 60, y - 50, 30, 30, '#E9DCC2', LW * 0.5, 4);   // yemlik
    kanarya(K, x, y - 72, t);
  } else {
    ctx.save(); ctx.lineWidth = 3.5; ctx.strokeStyle = '#B08A3A';
    for (let i = 0; i <= 10; i++) { const u = i / 10, bx = x - w / 2 + u * w; ctx.beginPath(); ctx.moveTo(bx, y - 10); ctx.quadraticCurveTo(bx, y - h, x, y - h - 30); ctx.stroke(); }
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(x - w / 2, y - 10); ctx.quadraticCurveTo(x - w / 2, y - h, x, y - h - 30); ctx.quadraticCurveTo(x + w / 2, y - h, x + w / 2, y - 10); ctx.lineWidth = LW * 0.7; ctx.strokeStyle = INK; ctx.stroke();
    K.circ(x, y - h - 40, 12, null, LW * 0.6);
  }
}

// ═══════════════════════════ Mekân 1: park, taş masa (ox 0) ═══════════════════════════
const MS = { ust: 1238, on: 1296, x0: 130, x1: 950 };
const PX = { [HK]: 290, [DD]: 790 };
const PI_ = { ...M.ISIK.gunduz, gok: '#BFDCD6', zemin: '#B9A27E', zeminCizgi: '#9C8664' };
function parkArka(K, t) {
  const { ctx } = K;
  M.acikHava(K, { x0: -900, x1: 2000, floorY: 1500, isik: PI_, zemin: 'kaldirim', gunes: 0.35, siluet: false, bulutlar: true, t });
  // uzak apartmanlar
  for (const [x, w, h, c] of [[-500, 300, 520, '#E2CFA8'], [-180, 260, 640, '#D9B48E'], [120, 320, 560, '#E9DCC2'], [470, 280, 700, '#CDB58F'], [780, 300, 600, '#E2CFA8'], [1110, 280, 660, '#D9B48E']]) {
    K.rect(x, 1150 - h, w, h, H.mixHex(c, PI_.gok, 0.35), 4, 0);
    for (let yy = 1150 - h + 40; yy < 1100; yy += 90) for (let xx = x + 34; xx < x + w - 40; xx += 80) K.rect(xx, yy, 40, 50, H.mixHex('#9FC0C2', PI_.gok, 0.4), 3, 0);
  }
  // çit ve çalılık
  K.rect(-900, 1100, 2900, 400, '#7FA35E', LW * 0.6, 0);
  for (let x = -880; x < 2000; x += 110) K.circ(x, 1110, 70, '#6F9A55', 4);
  // çınar gövdesi (solda, arkada) ve yaprak kümeleri (döngü: hafif dönme)
  K.rect(-120, 300, 120, 900, '#8C6A4A', LW * 0.8, 20);
  for (let i = 0; i < 6; i++) K.ell(-90 + (i % 2) * 50, 420 + i * 130, 22, 12, '#B39A78', 0);
  const Y = [[-260, 230], [-120, 180], [20, 250], [160, 200], [300, 260], [440, 210], [580, 270], [720, 220], [860, 280], [1000, 230], [1140, 290], [-200, 340], [80, 360], [380, 360], [680, 380], [980, 380]];
  for (const [i, [x, y]] of Y.entries()) {
    const a = 0.07 * Math.sin(TAU * (t / 3.4 + i * 0.19));
    ctx.save(); ctx.translate(x, y); ctx.rotate(a + ((i % 3) - 1) * 0.35);
    ctx.beginPath(); ctx.ellipse(0, 20, 95, 62, 0, 0, TAU); ctx.fillStyle = i % 2 ? '#5E8A4A' : '#6F9A55'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
  }
  // park lambası (sağda)
  K.rect(1010, 560, 22, 940, '#3A4A46', LW * 0.6, 4); K.rect(980, 520, 82, 60, '#3A4A46', LW * 0.6, 10); K.rect(990, 580, 62, 40, '#E9E4D8', LW * 0.5, 4);
}
function masaOn(K, { ust, on, x0, x1 }) {   // çay bahçesi masası: örtü yere kadar iner (bacaklar görünmez)
  const { ctx } = K, acik = 26;
  ctx.beginPath(); ctx.moveTo(x0, ust); ctx.lineTo(x1, ust); ctx.lineTo(x1 + acik, on); ctx.lineTo(x0 - acik, on); ctx.closePath(); K.fs('#F4EAD2', LW);
  K.rect(x0 - acik, on, x1 - x0 + 2 * acik, 1500 - on + 12, '#F4EAD2', LW, 0);
  ctx.save(); ctx.beginPath(); ctx.rect(x0 - acik, on, x1 - x0 + 2 * acik, 1512 - on); ctx.clip();
  ctx.globalAlpha = 0.55; ctx.fillStyle = '#E2B13C'; for (let x = x0 - acik + 30; x < x1 + acik; x += 70) ctx.fillRect(x, on, 22, 1520 - on);
  ctx.globalAlpha = 1; ctx.restore();
  K.rect(x0 - acik, on, x1 - x0 + 2 * acik, 1500 - on + 12, null, LW, 0);
  for (let x = x0 - acik + 14; x < x1 + acik - 10; x += 36) K.poly([[x, 1512], [x + 18, 1512], [x + 9, 1530]], '#C9963A', 2.5);
}
function parkOn(K, t) {   // ön plan: güvercinler (döngü) ve kaldırım taşları üstünde yem
  for (const [x, y] of [[250, 1590], [330, 1620], [700, 1600], [780, 1640], [560, 1660]]) K.ell(x, y, 5, 3, '#E9D3A6', 0);
  guvercin(K, 200, 1640, t, 0, 1); guvercin(K, 640, 1690, t, 1, -1); guvercin(K, 920, 1630, t, 2, -1);
}

// ═══════════════════════════ Mekân 2: dedenin salonu (ox 4000) ═══════════════════════════
const SX = 4000;
const SAL = { dede: SX + 560, kafes: [SX + 760, 1090] };
const SI = { ...M.ISIK.gunduz, duvar: '#D9C9A3', bant: '#A88B5E', trim: '#EFE3C8', zemin: '#A47E56', zeminCizgi: '#8A6646', gok: '#CFE3DD' };
function salonArka(K, t) {
  M.oda(K, { x0: SX - 700, x1: SX + 1800, isik: SI, duvar: 'cizgili', zemin: 'ahsap' });
  // pencere ve tül perde (solda)
  M.pencere(K, SX - 120, 560, 330, 420, { isik: SI, t, manzara: null, marti: true, gunes: 0.6 });
  const { ctx } = K; ctx.save(); ctx.globalAlpha = 0.5; K.rect(SX - 150, 540, 160, 480, '#FBF8F0', 0, 6); K.rect(SX + 120, 540, 120, 480, '#FBF8F0', 0, 6); ctx.restore();
  K.rect(SX - 170, 528, 430, 18, '#8C5C36', LW * 0.6, 6);
  // sarkaçlı duvar saati (döngü 1: sarkaç; ikinci döngü kanarya)
  const sx = SX + 300, sy = 640;
  K.rect(sx - 56, sy - 70, 112, 330, '#7A4E2E', LW * 0.7, 10);
  M.duvarSaati(K, sx, sy, 44, 16.4 + t / 3600, t);
  const a = 0.26 * Math.sin(TAU * t / 1.6), L = 150;
  K.line(sx, sy + 60, sx + Math.sin(a) * L, sy + 60 + Math.cos(a) * L, 4, '#C9963A'); K.circ(sx + Math.sin(a) * L, sy + 60 + Math.cos(a) * L, 18, '#C9963A', LW * 0.5);
  // konsol üstünde radyo ve vazo (telefon ya da defter yok)
  K.rect(SX + 1000, 1150, 520, 350, '#8C5C36', LW * 0.8, 6); K.rect(SX + 990, 1130, 540, 28, '#A8754A', LW * 0.7, 6);
  K.rect(SX + 1040, 1040, 170, 90, '#B8473D', LW * 0.6, 10); K.circ(SX + 1090, 1085, 26, '#E9DCC2', LW * 0.5); K.rect(SX + 1130, 1065, 60, 8, INK, 0, 3); K.rect(SX + 1130, 1085, 60, 8, INK, 0, 3);
  K.rect(SX + 1300, 1020, 60, 110, '#2F7F7A', LW * 0.6, 20); for (const [dx, dy, c] of [[-10, -40, '#E2553F'], [20, -56, '#F2CF3B'], [0, -70, '#E2553F']]) K.circ(SX + 1330 + dx, 1020 + dy, 16, c, 3);
  // aile fotoğrafı çerçeveleri yok (Emre görüntüsü telefonla aynı planda olmasın); duvarda kilim
  K.rect(SX + 520, 600, 220, 300, '#A8322E', LW * 0.6, 4); K.rect(SX + 540, 620, 180, 260, '#C2412F', 3, 2);
  for (let i = 0; i < 3; i++) { const yy = 660 + i * 80; K.poly([[SX + 630, yy - 26], [SX + 660, yy], [SX + 630, yy + 26], [SX + 600, yy]], '#E2B13C', 3); }
}
function salonOn(K) {   // halı (boş zemini doldurur)
  const { ctx } = K, x0 = SX - 200, x1 = SX + 1300, y0 = 1530, y1 = 1780;
  K.rect(x0, y0, x1 - x0, y1 - y0, '#2F6F6A', LW * 0.7, 4); K.rect(x0 + 18, y0 + 18, x1 - x0 - 36, y1 - y0 - 36, '#3E8079', 3, 2);
  for (let x = x0 + 80; x < x1 - 40; x += 120) { ctx.beginPath(); ctx.moveTo(x, (y0 + y1) / 2 - 50); ctx.lineTo(x + 40, (y0 + y1) / 2); ctx.lineTo(x, (y0 + y1) / 2 + 50); ctx.lineTo(x - 40, (y0 + y1) / 2); ctx.closePath(); K.fs('#E9C46A', 3); }
}

// ═══════════════════════════ Oturan kişi (önden; belden yukarısı masanın üstünde) ═══════════════════════════
const oturan = (key, x, ust, o = {}) => {
  const p = H.kisi(key, { x, s: SC[key], ...POZ.dur, ...o });
  const pel = H.eklem(key, p, 'pelvis'); p.y += ust + 0.1 * p.s - pel[1];
  return p;
};
const bakF = (h, q) => [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.3, Math.min(0.4, (q[1] - h[1]) / 420))];

// ═══════════════════════════ build ═══════════════════════════
const kam = ([wx, wy], [sx, sy], z) => [z, Math.round(wx - (sx - 540) / z), Math.round(wy - (sy - 960) / z)];
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    h1: T('h1'), h1s: T('h1>'), r1: T('r1'), burada: T('r1:4'), r1s: T('r1>'),
    h2: T('h2'), h2s: T('h2>'), h3: T('h3'), ekran: T('h3:3'), h3s: T('h3>'), r2: T('r2'), r2s: T('r2>'),
    h4: T('h4'), h4s: T('h4>'), k1: T('k1'), k1s: T('k1>'), r3: T('r3'), sb2: T('r3:2'), otesi: T('r3:4'), r3s: T('r3>'),
    h5: T('h5'), h5s: T('h5>'), h6: T('h6'), h6s: T('h6>'), k2: T('k2'), k2s: T('k2>'),
  };
  tm.kes = { tus: tm.h2 - 0.3, salon: tm.h3 - 0.45, park2: tm.h4 - 0.5, foto: tm.h5 - 0.3, soru: tm.k2 - 0.3, sayac: cd0, sayac2: cd0 + 5 };
  // Salon: zil çalar (kesmeden hemen sonra), dede bakmadan cebinden alır, kulağına götürür
  tm.zil = tm.kes.salon + 0.4; tm.cep = tm.ekran - 0.15; tm.kulak = tm.cep + 0.75; tm.acik = tm.r2 - 0.12;
  const hd = (key, x) => H.eklem(key, oturan(key, x, MS.ust), 'head');
  const HH = hd(HK, PX[HK]), DH = hd(DD, PX[DD]);
  const DS = H.eklem(DD, H.kisi(DD, { x: SAL.dede, s: SC[DD] }), 'head');
  const KAM = {
    park: kam([540, DH[1]], [540, 790], 1.32),
    tus: kam([PX[DD] - 20, DH[1]], [560, 770], 1.45),
    salon: kam([SX + 690, DS[1]], [540, 800], 1.3),
    park2: kam([540, DH[1]], [540, 790], 1.3),
    k1: kam([540, DH[1]], [540, 790], 1.35),
    foto: kam([PX[DD] + 10, DH[1]], [540, 740], 1.42),
    soru: kam([PX[HK] - 10, HH[1]], [540, 760], 1.45),
    sayac: kam([540, DH[1]], [540, 790], 1.3),
    sayac2: kam([SX + 690, DS[1]], [540, 820], 1.28),
  };
  const film = H.sahneler([
    // (10 Ara) ipucu göze sokulmasın: tuşlayan parmağın yakın planı ('tus') kaldırıldı; h2 açılış ikili planının üstünde oynar
    { id: 'park', t0: 0, park: true, cam: [[0, ...KAM.park], [tm.r1, ...KAM.park], [tm.kes.salon - 0.1, 1.36, KAM.park[1] + 30, KAM.park[2]]] },
    { id: 'salon', t0: tm.kes.salon, salon: true, cam: [[0, ...KAM.salon], [tm.kes.park2 - 0.1, 1.34, KAM.salon[1] - 20, KAM.salon[2]]] },
    { id: 'park2', t0: tm.kes.park2, park: true, cam: [[0, ...KAM.park2], [tm.k1 - 0.1, ...KAM.park2], [tm.k1 + 0.6, ...KAM.k1], [tm.kes.foto - 0.1, 1.37, KAM.k1[1] + 20, KAM.k1[2]]] },
    { id: 'foto', t0: tm.kes.foto, park: true, cam: [[0, ...KAM.foto], [tm.kes.soru - 0.1, 1.46, KAM.foto[1], KAM.foto[2] + 8]] },
    { id: 'soru', t0: tm.kes.soru, park: true, cam: [[0, ...KAM.soru]] },
    { id: 'sayac', t0: tm.kes.sayac, park: true, cam: [[0, ...KAM.sayac]] },
    // (10 Ara, bağımsız göz) sayaç eve dönmez: cepteki telefon ve ev planı sayaçta yeniden gösterilmez; parkta kalır
    { id: 'buldum', t0: tm.buldum - 0.05, park: true, kisa: true, cam: [[0, ...KAM.soru]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/zoom|aynı hedef|sert kesme sayısı/.test(w)) console.error('sahne uyarısı: ' + w);
  // Dudak: anlatım (h*) kimseyi oynatmaz; r* dede, k* ve d* Hikmet
  const ANLATIM = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']);
  const KIM = id => id[0] === 'r' ? DD : ANLATIM.has(id) ? 'anlatici' : HK;
  const tlD = { ...tl, lines: tl.lines.filter(l => !ANLATIM.has(l.id)).map(l => ({ ...l, who: KIM(l.id) })) };
  // Altyazı (bölüme özel): aynı planda ardışık replikler arasında balon tutulur ve sert değişir; kesmede balon kesmeyle biter.
  const kesL = film.kesmeler, L = tl.lines;
  const cap = L.map((l, i) => {
    const nx = L[i + 1], dogal = Math.max(l.t1 + 0.3, l.t0 + 1.25), ns = nx ? nx.t0 - 0.04 : 1e9;
    const kesme = kesL.find(c => c > l.t0 + 0.1 && c < Math.min(ns, dogal) + 0.6);
    let son, tut = false;
    if (kesme !== undefined) son = Math.min(kesme, ns);
    else if (ns - dogal < 1.0) { son = ns; tut = true; }
    else son = Math.min(dogal, ns);
    return { line: { ...l, who: KIM(l.id) }, a: l.t0 - 0.04, son, tut };
  });
  cap.forEach((c, i) => { c.sert = i > 0 && cap[i - 1].tut; c.kesik = kesL.some(k => Math.abs(k - c.son) < 1e-6); });
  return { tm, film, tlD, cap, tlA: { ...tl, lines: [] }, KAM };
}

// Altyazı: H.caption'ı kendi zamanlamamızla çağırır (yarı saydam sönme yok; tutulan balon sert değişir)
function altyazi(K, S, t, cam, heads, y) {
  const c = S.cap.find(q => t >= q.a && t < q.son); if (!c) return;
  const l = c.line, txt = l.text;
  const age = c.sert ? 9 : t - c.a, left = c.tut || c.kesik ? 9 : c.son - t;
  let hd = heads[l.who] && H.toScreen(cam, heads[l.who]);
  if (hd) hd = hd[1] < -200 || hd[1] > 1250 ? null : [Math.min(1300, Math.max(-220, hd[0])), hd[1]];
  H.caption(K, { line: l, text: txt, age, left }, { y, head: hd, ...(txt.length > 56 ? { size: 44, maxW: 860 } : {}) });
}

// ═══════════════════════════ draw ═══════════════════════════
function itme(cam, u, z, ax, ay) {
  const z0 = cam.zoom, z1 = z0 * (1 + z * u), wx = cam.cx + (ax - 540) / z0, wy = cam.cy + (ay - 960) / z0;
  cam.zoom = z1; cam.cx = wx - (ax - 540) / z1; cam.cy = wy - (ay - 960) / z1;
}
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.006,
  kamera(cam, t, B) {
    const { tm } = S, id = B.sc.id;
    if (id === 'sayac') itme(cam, clamp01((t - tm.kes.sayac) / 10), 0.07, 540, 1000);
    if (id === 'sayac2') itme(cam, clamp01((t - tm.kes.sayac2) / 5), 0.04, 540, 1000);
    if (id === 'soru') itme(cam, clamp01((t - tm.kes.soru) / 4), 0.03, 540, 900);
    if (id === 'buldum') itme(cam, clamp01((t - tm.buldum) / 10), 0.1, 540, 900);
  },
  dunya(K, t, B) { if (B.sc.salon) salonSahne(K, t, S, B); else parkSahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    sayac(K, t, tm.cd, B.top + 62, ep.cdSure || 10);
    if (t < tm.end) altyazi(K, S, t, B.cam, B.heads, 1330);
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
  kuyruksuz: () => false,
});

// ——— Park: taş masa, Hikmet (sol) ve Rıfat Dede (sağ) ———
function parkSahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tlD;
  parkArka(K, t);
  const HHd = H.eklem(HK, oturan(HK, PX[HK], MS.ust), 'head'), DHd = H.eklem(DD, oturan(DD, PX[DD], MS.ust), 'head');
  // ——— Hikmet ———
  const hp = oturan(HK, PX[HK], MS.ust, { expr: IF.hayran, head: { tilt: 0, look: bakF(HHd, DHd) } });
  const hO = { heads, L: [[PX[HK] - 110, MS.ust + 12], 1, 'B'], R: [[PX[HK] + 110, MS.ust + 12], 1, 'B'] };
  if (id === 'park') { hp.head.tilt = 5 * W(t, 0.3, 0.4); if (t > tm.burada + 0.3) hp.expr = IF.sirit; }
  if (id === 'park2') {
    hp.expr = t < tm.k1 - 0.2 ? IF.notr : t < tm.r3 ? IF.sirit : t < tm.otesi + 0.2 ? IF.merak : IF.gulus;
    hp.head.look = bakF(HHd, DHd);
  }
  if (id === 'soru' || id === 'buldum') {
    hp.expr = id === 'buldum' ? IF.gulus : IF.merak; hp.head.look = kar(bakF(HHd, DHd), [0, 0.04], W(t, tm.kes.soru + 0.1, 0.35));
    const g = pIn(t, tm.k2 + 0.4, tm.k2s + 0.6, 0.3); if (g > 0.01) { const y = hp.y - 1.3 * hp.s; hO.L = [[hp.x - 0.66 * hp.s, y], g, 'B']; hO.R = [[hp.x + 0.66 * hp.s, y], g, 'B']; }
    if (id === 'buldum') { Object.assign(hp, POZ.yukari); delete hO.R; hp.y -= H.buldumHop(t, tm.buldum); }
  }
  if (id === 'sayac') { hp.expr = IF.dusun; Object.assign(hp, POZ.dusun); delete hO.R; hp.head.look = [0.15 + 0.2 * Math.sin(TAU * (t - tm.cd0) / 3.8), 0.18]; }
  // ——— Rıfat Dede ———
  const dp = oturan(DD, PX[DD], MS.ust, { expr: IF.sevimli, head: { tilt: 0, look: [-0.05, 0.3] } });
  const dO = { heads, L: [[PX[DD] - 110, MS.ust + 12], 1, 'B'], R: [[PX[DD] + 110, MS.ust + 12], 1, 'B'] };
  const n = H.eklem(DD, dp, 'neck');
  let sayN = 0, tel = null, telAng = 0, tk = 1.4, foto = null, tusEl = null, isaretHedef = null, zarlar = null;
  if (id === 'park' || id === 'tus') {
    // telefon sol elde (göğüs önü, çenenin altında); sağ işaret parmağı tuşlara basar
    const kal = id === 'park' ? 1 - W(t, tm.burada - 0.25, 0.3) * (1 - W(t, tm.r1s + 0.2, 0.35)) : 1;
    tk = id === 'tus' ? 1.75 : 1.4;
    tel = [n[0] - 0.08 * dp.s, n[1] + (0.5 + 0.22 * (1 - kal)) * dp.s]; telAng = 0.08;
    dO.L = [[tel[0] - 0.13 * dp.s * tk / 1.4, tel[1] + 0.12 * dp.s], 1, 'A'];
    dp.head.look = bakF(DHd, tel); dp.head.look[1] = Math.max(dp.head.look[1], 0.32);
    dp.expr = IF.sevimli;
    const tuslar = TUS.map(([x, y]) => { const co = Math.cos(telAng), si = Math.sin(telAng), k = tk; return [tel[0] + (x * co - y * si) * k, tel[1] + (x * si + y * co) * k]; });
    const sira = [0, 4, 7, 2, 10, 5, 8, 1, 6, 3, 11, 9];
    const dur = []; const tA = id === 'park' ? 0.3 : tm.kes.tus + 0.15, tB = id === 'park' ? tm.burada - 0.4 : tm.kes.salon - 0.2;
    const N = Math.max(2, Math.floor((tB - tA) / 0.36));
    for (let i = 0; i < N; i++) dur.push([tA + i * ((tB - tA) / N), tuslar[sira[i % 12]]]);
    if (t < tB + 0.3 || id === 'tus') { const h = H.dokunYolu(t, dur, { yuksel: 26, sure: 0.16 }); isaretHedef = h; tusEl = [h[0] + 0.26 * dp.s, h[1] - 0.01 * dp.s]; dO.R = [tusEl, 1, 'A']; }
    if (id === 'park' && t >= tm.burada - 0.25) {
      // "Hepsi burada!": sağ el başın yanına kalkar, işaret parmağı şakağa
      const u = pIn(t, tm.burada - 0.25, tm.r1s + 0.25, 0.3, 0.35);
      // el yüzün yanında, önde; parmak şakağa iki kez dokunur (kaşıma değil)
      const tap = 0.035 * dp.s * (H.nabiz(t, tm.burada + 0.05, 0.26) + H.nabiz(t, tm.burada + 0.36, 0.26));
      const yan = [DHd[0] + 0.56 * dp.s + tap, DHd[1] + 0.16 * dp.s];
      isaretHedef = null;
      if (u > 0.02) { dO.R = [kar(tusEl || [PX[DD] + 110, MS.ust], yan, u), 1, 'B']; if (u > 0.85) isaretHedef = [DHd[0] + 0.4 * dp.s + tap * 0.3, DHd[1] - 0.08 * dp.s]; }
      dp.head.look = kar(dp.head.look, [-0.35, 0.05], W(t, tm.burada - 0.3, 0.3)); dp.expr = IF.emin;
    }
    if (id === 'park' && t > tm.r1s + 0.6) { dp.head.look = [-0.1, 0.32]; dp.expr = IF.sevimli; }
    if (id === 'park' && t > tm.h2 - 0.35) {
      // h2: ikili planda kaldığı yerden tuşlamayı sürdürür (yakın plan yok)
      const d2 = [], a = tm.h2 - 0.05, b = tm.kes.salon - 0.2, N2 = Math.max(2, Math.floor((b - a) / 0.36));
      for (let i = 0; i < N2; i++) d2.push([a + i * ((b - a) / N2), tuslar[sira[(i + 5) % 12]]]);
      const h2p = H.dokunYolu(t, d2, { yuksel: 26, sure: 0.16 }), g = W(t, tm.h2 - 0.35, 0.3);
      dO.R = [kar(dO.R[0], [h2p[0] + 0.26 * dp.s, h2p[1] - 0.01 * dp.s], g), 1, 'A'];
      isaretHedef = g > 0.9 ? h2p : null;
    }
  }
  if (id === 'park2') {
    dp.head.look = t < tm.k1 + 0.4 ? bakF(DHd, HHd) : t < tm.otesi ? [0.12, -0.28] : bakF(DHd, HHd);
    dp.expr = t < tm.r3 ? IF.sevimli : t < tm.otesi ? IF.zor : IF.gulus;
    // "Sıfır beş…": göğsünün önünde parmakla sayar (bir, iki) ve ikide takılır; "Ötesi gelmiyor": omuz silker
    // (düzeltme) iki parmak "zafer" işareti gibi okunuyordu: işaret parmağı çenesine vurur, her "Sıfır beş"te bir kez
    const vur = 0.03 * dp.s * (H.nabiz(t, tm.r3 + 0.05, 0.3) + H.nabiz(t, tm.sb2 + 0.05, 0.3));
    const say = [DHd[0] + 0.3 * dp.s, DHd[1] + 0.82 * dp.s + vur];
    const u = pIn(t, tm.r3 - 0.25, tm.otesi - 0.1, 0.3, 0.3);
    if (u > 0.02) { dO.R = [kar([PX[DD] + 110, MS.ust + 12], say, u), 1, 'A']; if (u > 0.85) isaretHedef = [DHd[0] + 0.1 * dp.s, DHd[1] + 0.56 * dp.s + vur * 0.5]; }
    if (t > tm.otesi - 0.1) H.omuzSilk(dp, t, tm.otesi - 0.05, 0.6);
  }
  if (id === 'foto') {
    // cüzdandan Emre'yle fotoğrafını çıkarır, iki eliyle göğüs önünde tutar (Hikmet'e ve kameraya)
    const cik = W(t, tm.kes.foto + 0.25, 0.5);
    const cep = [n[0] - 0.1 * dp.s, n[1] + 0.42 * dp.s], on = [n[0] - 0.02 * dp.s, n[1] + 0.74 * dp.s];
    foto = kar(cep, on, cik);
    const fw = lerp(80, 165, cik);
    dO.L = [[foto[0] - fw * 0.5, foto[1] + fw * 0.5], W(t, tm.kes.foto + 0.05, 0.25), 'A'];
    dO.R = [[foto[0] + fw * 0.48, foto[1] + fw * 0.46], W(t, tm.kes.foto + 0.6, 0.25), 'A'];
    foto.push(fw);
    dp.expr = t < tm.h5 + 1.2 ? IF.sevimli : IF.gulus;
    dp.head.look = t < tm.h6 ? bakF(DHd, [foto[0], foto[1]]) : [-0.45, 0.12];
    if (t > tm.h6 + 0.2) H.onayla(dp, t, tm.h6 + 0.3, 1, 0.45);
  }
  if (id === 'sayac') {
    // tavla: zarı avucunda sallar, atar (2,5 sn'lik döngü); pul oynamaz
    dp.head.look = [-0.1, 0.34]; dp.expr = IF.sevimli;
    const per = 2.5, lt = t - tm.kes.sayac, u = (lt % per) / per;
    const el0 = [PX[DD] + 40, MS.ust - 70], el1 = [PX[DD] - 40, MS.ust - 10];
    const sallU = u < 0.55 ? 0.5 + 0.5 * Math.sin(TAU * u * 5) : 0;
    const at = u < 0.55 ? 0 : W(u * per, 0.55 * per, 0.25);
    dO.R = [[lerp(el0[0], el1[0], at), lerp(el0[1], el1[1], at) - 14 * sallU], 1, 'A'];
    const k = Math.floor(lt / per), n1 = [3, 5, 6, 2][k % 4], n2 = [4, 1, 6, 5][k % 4];
    if (u >= 0.65) zarlar = [[PX[DD] - 120, MS.ust + 36, n1, 0.2], [PX[DD] - 80, MS.ust + 30, n2, -0.15]];
  }
  // çizim: kişiler → masa → masadakiler → tutan eller
  const cizH = id !== 'tus' && id !== 'foto';
  const cizD = id !== 'soru' && id !== 'buldum';
  const h = cizH ? oyna(K, t, tl, HK, hp, hO) : null;
  const d = cizD ? dedeCiz(K, t, tl, dp, dO) : null;
  masaOn(K, MS);
  parkOn(K, t);
  tavla(K, 540, MS.ust + 6, MS.ust + 50, 300);
  bardak(K, PX[HK] - 70, MS.ust + 36); bardak(K, PX[DD] + 80, MS.ust + 36, 0.85, 0.5);
  if (zarlar) for (const [x, y, nn, a] of zarlar) zar(K, x, y, nn, a, 1);
  if (h) { if (hO.L) h.tut('L'); if (hO.R) h.tut('R'); }
  if (d) {
    if (tel) { telefon(K, tel, { ang: telAng, k: tk, yuz: 'on', isik: 0.6 }); d.tut('L'); }
    else d.tut('L');
    if (foto) { fotograf(K, foto, foto[2]); d.tut('L'); d.tut('R'); }
    if (isaretHedef) d.isaret('R', isaretHedef); else if (sayN > 0) d.parmak('R', sayN, { toplam: 2 }); else d.tut('R');
  }
}

// ——— Salon: dede kanaryaya yem verir; telefon cebinde çalar, bakmadan açar ———
function salonSahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tlD;
  salonArka(K, t);
  kafes(K, SAL.kafes[0], SAL.kafes[1], t, { arka: true });
  const dp = H.kisi(DD, { x: SAL.dede, s: SC[DD], ...POZ.dur, expr: IF.sevimli, head: { tilt: 0, look: [0.6, 0.12] } });
  const DHd = H.eklem(DD, dp, 'head');
  dp.head.look = bakF(DHd, [SAL.kafes[0], SAL.kafes[1] - 90]);
  const yemlik = [SAL.kafes[0] + 62, SAL.kafes[1] - 40];
  // yem kesesi sağ elde, yemliğin üstünde: 2,2 sn'de bir eğilir, tohumlar yemliğe düşer (döngü); el keseyi tutar
  const per = 2.2, uu = (((t - 0.3) / per) % 1 + 1) % 1, dok = Math.sin(Math.PI * clamp01((uu - 0.1) / 0.5)) ** 2;
  const keseEl = [yemlik[0] - 4, yemlik[1] - 62 - 12 * dok];
  const dO = { heads, R: [[keseEl[0] + 10, keseEl[1] - 40], 1, 'B'] };
  dp.head.tilt = 7; dp.head.look = [0.75, 0.2];
  let tel = null, telYuz = 'arka', titre = 0, cepTel = cepYeri(dp);
  if (id === 'salon') {
    const al = W(t, tm.cep, 0.3), kalk = W(t, tm.cep + 0.35, 0.45);
    const kulak = H.elYeri(DD, dp, 'L', 'yukari');
    const kulakTel = [DHd[0] - 0.5 * dp.s, DHd[1] + 0.02 * dp.s];
    if (t >= tm.cep - 0.3) {
      const elHedef = t < tm.cep + 0.35 ? kar(H.elYeri(DD, dp, 'L', 'asagi'), [cepTel[0] - 0.02 * dp.s, cepTel[1] + 0.04 * dp.s], W(t, tm.cep - 0.3, 0.3)) : kar([cepTel[0], cepTel[1] + 0.04 * dp.s], [kulakTel[0] + 0.02 * dp.s, kulakTel[1] + 0.12 * dp.s], kalk);
      dO.L = [elHedef, 1, 'B'];
      if (t >= tm.cep + 0.05) tel = kar(cepTel, kulakTel, kalk);
    }
    void al; void kulak;
    if (t < tm.cep + 0.05) titre = t > tm.zil ? Math.sin(TAU * t * 22) * (((t - tm.zil) % 0.7) < 0.55 ? 1 : 0) : 0;
    // bakış hep kanaryada (ekrana bakmaz); açınca gülümser
    dp.expr = t > tm.acik ? IF.gulus : IF.sevimli;
    if (t > tm.r2s + 0.2) dp.expr = IF.sevimli;
  }
  // çizim
  const d = dedeCiz(K, t, tl, dp, dO);
  if (!tel) {   // cepte: yalnız üst ucu görünür, zil çalarken titrer
    const { ctx } = K; ctx.save(); ctx.beginPath(); ctx.rect(cepTel[0] - 60, cepTel[1] - 100, 120, 92); ctx.clip();
    telefon(K, [cepTel[0] + titre * 2.5, cepTel[1] + 0.04 * dp.s], { k: 0.9, yuz: 'arka', ang: 0.05 });
    ctx.restore();
    K.rect(cepTel[0] - 0.09 * dp.s, cepTel[1] - 0.02 * dp.s, 0.18 * dp.s, 0.03 * dp.s, '#5F4530', LW * 0.4, 2);
    if (id === 'salon') zil(K, [cepTel[0], cepTel[1] - 0.08 * dp.s], t, tm.zil, tm.cep, dp.s);
  } else {
    telefon(K, tel, { k: 1.0, yuz: telYuz, ang: -0.15 });
    d.tut('L');
  }
  kafes(K, SAL.kafes[0], SAL.kafes[1], t, { arka: false });
  // tohumlar (keseden yemliğe), kese, tutan el
  const agiz = [keseEl[0] - 20 - 18 * dok, keseEl[1] + 30 + 4 * dok];
  if (dok > 0.3) for (let i = 0; i < 4; i++) { const f = ((t * 2.6 + i / 4) % 1); K.ell(agiz[0] + 4 * Math.sin(i * 2.1), lerp(agiz[1], yemlik[1] - 14, f), 3.5, 2.6, '#C9963A', 0); }
  { const { ctx } = K; ctx.save(); ctx.translate(keseEl[0], keseEl[1]); ctx.rotate(-0.25 - 0.7 * dok);
    ctx.scale(1.4, 1.4); ctx.beginPath(); ctx.moveTo(-16, -30); ctx.lineTo(16, -30); ctx.lineTo(20, 26); ctx.lineTo(-20, 26); ctx.closePath(); K.fs('#D9B98A', LW * 0.4); K.line(-16, -22, 16, -22, 2.5, '#A8875A'); K.line(-8, 0, 8, 0, 2.5, '#A8875A'); ctx.restore(); }
  d.tut('R');
  salonOn(K);
}
