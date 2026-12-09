// Bölüm 106 · YİRMİ YILLIK YABANCI (v4 "hikâye" dili, hikâye bilmecesi, cevapsız tasarım; storyboard: hikayeler/bolum_106_v5.md).
// Logline: Hikmet Bey bir düğünde yan masadaki adamı tanıdığını sanır; yanına gidip yüzüne uzun uzun bakar, çıkaramaz. Adam da
// gözlerini kısar: "Bu gözleri bir yerden tanıyorum." O da çıkaramaz. Anlatıcı: ikisi yirmi yıldır, haftanın beş günü,
// günde en az bir saat, bir metre arayla duruyor. Düğün biterken adam masadan kalkıp sırtı onlara dönük yürür; Hikmet Bey
// arkasından bakar: "Hay Allah, tabii ya!" (10 Ara, kullanıcı: vestiyer planı, ense yakın çekimi ve sayaçtaki arkadan plan
// çıkarıldı; ipucunu göze sokuyordu. İlgili çizim işlevleri dosyada duruyor, sahne listesinde yok.) Defne: "Bu adamı nereden tanıyorsunuz?" (Cevap arşivde kalır, kesilir.)
// Video notu: adamın ensesinde ben, sağ kulağının arkasında beyaz tutam; her arka/yan görünüşte aynı yerde (arkaBas, yanDetay).
// Servis, otobüs, direksiyon, dikiz aynası hiçbir yerde yok.
// Yan karakterler (adam, vestiyerci, dans eden çift) cast.js'e dokunulmadan bu dosyada mevcut kartlardan türetilir.
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2, D2R = Math.PI / 180;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Yan karakterler (kadroya eklenmez) ═══════════════════════════
const AD = 'b106_adam', ADA = 'b106_adam_arka', VS = 'b106_vestiyer';
if (!H.CARDS[AD]) {
  const g = H.CARDS.genc, d = H.CARDS.defne;
  // Yan masadaki adam: ellilerinde, iri omuzlu; koyu kır saç geriye taranmış, kalın bıyık, kahve takım elbise, kırmızı kravat.
  // Tuhaflık (kilitli): sağ kulağının arkasında beyaz tutam, ensesinde (ortanın biraz solunda) koyu ben.
  H.CARDS[AD] = {
    ...g, key: AD, name: 'Adam', role: 'yan masadaki adam (tek seferlik)', seed: 1061,
    head: { w: 0.92, h: 1.0, ear: 0.13 },
    torso: { ...g.torso, shoulder: 0.74, hip: 0.66, belly: 0.12, color: '#6A5644', shade: '#564535' },
    arm: { ...g.arm, color: '#6A5644', shade: '#564535' },
    leg: { ...g.leg, color: '#4A3F36', shade: '#3B322B' },
    shoe: { ...g.shoe, color: '#2A1E17' },
    skin: '#C68A62', skinShade: '#AD7350', hair: '#3C3734',
    features: ['suit', 'tie', 'hairSlick', 'mustacheThick'],
  };
  // Arkadan görünüş: aynı iskelet ve palet, kıyafet ayrıntısı yok (baş arkaBas ile üstüne çizilir)
  H.CARDS[ADA] = { ...H.CARDS[AD], key: ADA, features: [] };
  // Vestiyerci: yirmilerinde, siyah yelek, beyaz gömlek, topuz
  H.CARDS[VS] = {
    ...d, key: VS, name: 'Vestiyerci', role: 'vestiyer görevlisi (sessiz)', seed: 1063,
    torso: { ...d.torso, color: '#2F3338', shade: '#24272B' }, arm: { ...d.arm, color: '#F1EDE2', shade: '#D6D0C2' },
    leg: { ...d.leg, color: '#2F3338', shade: '#24272B' }, skin: '#E2B08C', skinShade: '#C99872', hair: '#2A1E19',
    features: ['bun', 'vest'],
  };
}
const BOYS = { [AD]: 236, [ADA]: 236, [VS]: 240 };
const kisi = (key, o) => H.kisi(key, { s: BOYS[key] ?? H.BOY[key], ...o });
// Oturan (masanın arkasında): baş merkezi verilen yüksekliğe gelecek y
const otY = (key, basY) => { const p = kisi(key, { x: 0, y: 1500, ...POZ.dur }); return 1500 + basY - H.eklem(key, p, 'head')[1]; };
const otYs = (key, basY, o) => { const p = kisi(key, { x: 0, y: 1500, ...o }); return 1500 + basY - H.eklem(key, p, 'head')[1]; };   // yan görünüş

// ═══════════════════════════ Ölçüler (dünya) ═══════════════════════════
const SALON = 'b106_salon';
const ZEMIN_ARKA = 1310;
const T1 = { x: 505, w: 460, top: 1235 }, T2 = { x: 1010, w: 420, top: 1235 };
const T0 = { x: 760, w: 1500, top: 1665 };   // ön plandaki masa (kadrajın alt kenarı; boş zemini doldurur)
const X = { defne: 400, hikmet: 615, adam: 1010 };
const VES = { x0: 1700, x1: 2300, tezgah: 1185, adam: 2010, gorevli: 2235 };
// Kameralar [zoom, cx, cy]. Kart 300–497 px.
const KAM = {
  grup: [1.2, 705, 1150],
  ikili: [1.3, 508, 1110],
  yuz: [1.3, 1150, 1060],   // (4 Ara) Hikmet adamın sağında
  anl: [1.2, 1140, 1075],
  atla: [1.1, 705, 1150],   // adam kalkıp yürürken kamera onunla sağa açılır (build'deki ikinci anahtar)
  bos: [1.1, 720, 1150],   // sayacın sonu: iki masa, adamın yeri boş
  arka: [1.3, 2000, 1060],
  tabii: [1.45, 610, 1115],
  soru: [1.3, 508, 1110],
  arka2: [1.22, 2000, 1070],
  buldum: [1.45, 420, 1120],
  ins: [1.0, 4000, 960],
};
const IOX = 3460;   // insert dünyası: ekran x + IOX (kamera [1, 4000, 960])

// (4 Ara) yuz/anl: Hikmet adamın karşısında, ekranda sağında ayakta, yan görünüş, adama dönük ve öne eğik
const HK_YUZ = 1330;
const hkYuz = (t, tm, id) => {
  const eg = id === 'anl' ? 1 : ease.state(seg(t, tm.egil, 0.45));
  return H.kisi('hikmet', { x: HK_YUZ, y: 1500, view: 'side', facing: -1, lean: 12 * eg, expr: IF.merak,
    armL: { sh: -4, el: 8 }, armR: { sh: 6, el: 10 }, head: { tilt: 7 * eg, look: [0, 0] } });
};
const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.1, open: 0, w: 0.95 },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.12, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  sasir: { brow: 0.11, browTilt: -0.07, eye: 1.24, pupil: 0.8, curve: 0.0, open: 0, w: 0.7 },
  sakin: { brow: 0.03, browTilt: -0.04, eye: 1.0, pupil: 1, curve: 0.16, open: 0, w: 0.9 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.04, open: 0, w: 0.8 },
  kisik: { brow: -0.02, browTilt: 0.22, eye: 0.5, pupil: 1, curve: 0.02, open: 0, w: 0.85 },
  sevinc: { brow: 0.1, browTilt: -0.08, eye: 1.12, pupil: 0.9, curve: 0.5, open: 0, w: 1.05 },
  tebessum: { brow: 0.04, browTilt: -0.06, eye: 0.9, pupil: 1, curve: 0.46, open: 0, w: 1.0 },
  bilmis: { brow: 0.1, browTilt: -0.06, eye: 1.0, pupil: 0.9, curve: 0.34, open: 0, w: 0.95 },
  gulus: { brow: 0.05, browTilt: -0.1, eye: 0.95, pupil: 1, curve: 0.66, open: 0, w: 1.12 },
};
const bak = (k, p, q) => { const h = H.eklem(k, p, 'head'); return [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.5, Math.min(0.55, (q[1] - h[1]) / 420))]; };

// ═══════════════════════════ Adamın başı: arkadan ve yandan (tuhaflık kilitli) ═══════════════════════════
const TUTAM = '#F3F0E8', BEN = '#4A2C20';
function basYolu(ctx, w, h) {
  ctx.beginPath(); ctx.moveTo(0, -h);
  ctx.bezierCurveTo(w * 1.12, -h, w * 1.04, h * 0.55, w * 0.55, h * 0.9);
  ctx.quadraticCurveTo(0, h * 1.1, -w * 0.55, h * 0.9);
  ctx.bezierCurveTo(-w * 1.04, h * 0.55, -w * 1.12, -h, 0, -h);
}
// Arkadan: yüzü örter; kulaklar, saç kütlesi, ense; ekranda sağ kulağın arkasında beyaz tutam, ensede ben; yaka.
function arkaBas(K, p) {
  const c = H.CARDS[AD], { ctx } = K, hd = H.eklem(ADA, p, 'head'), nk = H.eklem(ADA, p, 'neck'), lw = c.line;
  const w = c.head.w / 2, h = c.head.h / 2;
  // yaka (boynun dibinde, gövdenin üstünde): beyaz gömlek yakası + ceket yakası
  ctx.save(); ctx.translate(nk[0], nk[1]); ctx.scale(p.s, p.s);
  ctx.beginPath(); ctx.moveTo(-0.15, 0.03); ctx.quadraticCurveTo(0, -0.05, 0.15, 0.03); ctx.lineTo(0.13, 0.1); ctx.quadraticCurveTo(0, 0.04, -0.13, 0.1); ctx.closePath();
  ctx.fillStyle = '#F1EDE2'; ctx.fill(); ctx.lineWidth = lw * 0.7; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-0.24, 0.1); ctx.quadraticCurveTo(0, 0.0, 0.24, 0.1); ctx.lineTo(0.22, 0.17); ctx.quadraticCurveTo(0, 0.09, -0.22, 0.17); ctx.closePath();
  ctx.fillStyle = c.torso.shade; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 0.16); ctx.lineTo(0, 0.9); ctx.lineWidth = lw * 0.5; ctx.stroke();   // ceketin sırt dikişi
  ctx.restore();
  ctx.save(); ctx.translate(hd[0], hd[1]); ctx.scale(p.s, p.s); ctx.rotate(-(p.head.tilt || 0) * D2R);
  // boyun (ense): baş ile yaka arası
  ctx.beginPath(); ctx.roundRect(-0.12, h * 0.4, 0.24, 0.42, 0.06); ctx.fillStyle = c.skin; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * w * 0.98, 0.04, c.head.ear, c.head.ear * 1.2, 0, 0, TAU); ctx.fillStyle = c.skin; ctx.fill(); ctx.stroke(); }
  basYolu(ctx, w, h); ctx.fillStyle = c.skin; ctx.fill(); ctx.stroke();
  // saç: başın üst %70'i, altta hafif dalgalı ense çizgisi
  ctx.save(); basYolu(ctx, w, h); ctx.clip();
  // ense çizgisi kulak memesi hizasında; ortada hafif aşağı iner (başın arkası neredeyse tümüyle saç)
  const hy = h * 0.6;
  ctx.beginPath(); ctx.moveTo(-w * 1.3, -h * 1.3); ctx.lineTo(w * 1.3, -h * 1.3); ctx.lineTo(w * 1.3, hy - 0.1);
  ctx.quadraticCurveTo(w * 0.7, hy - 0.06, w * 0.35, hy + 0.02); ctx.quadraticCurveTo(w * 0.12, hy + 0.1, 0, hy + 0.07);
  ctx.quadraticCurveTo(-w * 0.12, hy + 0.1, -w * 0.35, hy + 0.02); ctx.quadraticCurveTo(-w * 0.7, hy - 0.06, -w * 1.3, hy - 0.1);
  ctx.closePath(); ctx.fillStyle = c.hair; ctx.fill(); ctx.lineWidth = lw * 0.8; ctx.strokeStyle = INK; ctx.stroke();
  ctx.lineWidth = lw * 0.45; ctx.strokeStyle = '#5E5753';
  for (const [a, b] of [[-0.16, -0.1], [0.12, 0.17]]) { ctx.beginPath(); ctx.moveTo(a, -h * 0.9); ctx.quadraticCurveTo(a + 0.02, -h * 0.2, b, hy - 0.08); ctx.stroke(); }
  ctx.restore();
  basYolu(ctx, w, h); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
  // beyaz tutam: ekranda sağ kulağın arkası (adamın sağ kulağı)
  ctx.beginPath(); ctx.moveTo(w * 0.62, -h * 0.12); ctx.quadraticCurveTo(w * 0.86, -h * 0.2, w * 0.98, -h * 0.02); ctx.quadraticCurveTo(w * 0.96, h * 0.22, w * 0.8, h * 0.36);
  ctx.quadraticCurveTo(w * 0.74, h * 0.12, w * 0.62, -h * 0.12); ctx.closePath(); ctx.fillStyle = TUTAM; ctx.fill(); ctx.lineWidth = lw * 0.6; ctx.strokeStyle = INK; ctx.stroke();
  // ben: ensede, ortanın biraz solunda
  ctx.beginPath(); ctx.arc(-0.06, h * 0.88, 0.028, 0, TAU); ctx.fillStyle = BEN; ctx.fill();
  ctx.restore();
}
// Önden: sağ kulağın (ekranda sol) arkasından beyaz tutamın ucu görünür
function onDetay(K, p) {
  const c = H.CARDS[AD], { ctx } = K, hd = H.eklem(AD, p, 'head'), w = c.head.w / 2, h = c.head.h / 2;
  ctx.save(); ctx.translate(hd[0], hd[1]); ctx.scale(p.s, p.s); ctx.rotate((p.head.tilt || 0) * D2R);
  ctx.beginPath(); ctx.moveTo(-w * 1.0, -h * 0.28); ctx.quadraticCurveTo(-w * 1.14, -h * 0.12, -w * 1.1, h * 0.06); ctx.quadraticCurveTo(-w * 1.02, -h * 0.06, -w * 0.97, -h * 0.12); ctx.closePath();
  ctx.fillStyle = TUTAM; ctx.fill(); ctx.lineWidth = c.line * 0.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
// Yandan (yürürken, sağa dönük): kulağın arkasında beyaz tutam, ensede ben
function yanDetay(K, p) {
  const c = H.CARDS[AD], { ctx } = K, hd = H.eklem(AD, p, 'head'), w = c.head.w / 2 * 1.05, h = c.head.h / 2, f = p.facing || 1;
  ctx.save(); ctx.translate(hd[0], hd[1]); ctx.scale(p.s * f, p.s); ctx.rotate((p.head.tilt || 0) * D2R);
  ctx.beginPath(); ctx.moveTo(-w * 0.42, -h * 0.2); ctx.quadraticCurveTo(-w * 0.66, -h * 0.16, -w * 0.72, h * 0.12); ctx.quadraticCurveTo(-w * 0.56, h * 0.06, -w * 0.4, h * 0.1); ctx.closePath();
  ctx.fillStyle = TUTAM; ctx.fill(); ctx.lineWidth = c.line * 0.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.arc(-w * 0.5, h * 0.86, 0.024, 0, TAU); ctx.fillStyle = BEN; ctx.fill();
  ctx.restore();
}

// ═══════════════════════════ Nesneler ═══════════════════════════
const ORTU = '#F7F2E8', ORTU2 = '#E4DACA', KURDELE = '#C9574A';
function sandalye(K, x, top) {   // giydirilmiş sandalyenin sırtı (karakterin arkasında)
  K.rect(x - 66, top - 205, 132, 230, ORTU, LW * 0.8, 18);
  K.rect(x - 66, top - 120, 132, 34, KURDELE, LW * 0.6, 4);
  K.ell(x, top - 103, 26, 20, KURDELE, LW * 0.6);
}
function masa(K, T, t, { tabak = 2, bardak = 2, cicek = true } = {}) {
  const { ctx } = K, r = T.w / 2, y = T.top;
  // örtü eteği
  ctx.beginPath(); ctx.moveTo(T.x - r, y); ctx.lineTo(T.x + r, y); ctx.lineTo(T.x + r + 16, 1500);
  for (let i = 0; i <= 8; i++) { const x = T.x + r + 16 - i * (T.w + 32) / 8; ctx.quadraticCurveTo(x + (T.w + 32) / 16, 1512, x, 1500); }
  ctx.closePath(); K.fs(ORTU, LW * 0.8);
  for (let i = 1; i < 6; i++) K.line(T.x - r + i * T.w / 6, y + 40, T.x - r - 8 + i * (T.w + 16) / 6, 1490, 3, ORTU2);
  K.ell(T.x, y, r, 30, ORTU, LW * 0.8);
  // masa üstü: tabaklar, bardaklar, ortada çiçek
  const xs = [T.x - r * 0.55, T.x + r * 0.55];
  for (let i = 0; i < tabak; i++) { K.ell(xs[i], y - 2, 54, 11, '#FFFFFF', LW * 0.5); K.ell(xs[i], y - 3, 32, 6, '#EDE6D8', 0); }
  for (let i = 0; i < bardak; i++) {
    const bx = xs[i] + (i ? -78 : 78);
    ctx.beginPath(); ctx.moveTo(bx - 14, y - 62); ctx.lineTo(bx + 14, y - 62); ctx.lineTo(bx + 11, y - 4); ctx.lineTo(bx - 11, y - 4); ctx.closePath(); K.fs('rgba(230,240,238,0.9)', LW * 0.5);
    ctx.beginPath(); ctx.moveTo(bx - 12, y - 40); ctx.lineTo(bx + 12, y - 40); ctx.lineTo(bx + 11, y - 6); ctx.lineTo(bx - 11, y - 6); ctx.closePath(); ctx.fillStyle = '#E8B25A'; ctx.fill();
  }
  if (cicek) {   // alçak orta süs: iki çiçek ve mum (döngü: alev); yüzlerin altında kalır
    const cx = T.x + (T.cx || 0);
    for (const [dx, col] of [[-34, PAL.coral], [34, '#F2E6C9']]) { H.yaprak(K, cx + dx, y - 4, 34, -Math.PI / 2 + (dx < 0 ? -0.5 : 0.5), PAL.green, 0.6); K.circ(cx + dx, y - 16, 15, col, LW * 0.5); }
    K.rect(cx - 9, y - 46, 18, 44, '#F4ECDD', LW * 0.5, 4);
    H.alev(K, cx, y - 48, 0.42, t, { i: Math.round(T.x) % 7 });
  }
}
// Ön plandaki masa: yalnız üst kenarı ve örtüsü kadrajın altında görünür (büyük ölçek: kameraya yakın)
function onMasa(K, t) {
  const { ctx } = K, r = T0.w / 2, y = T0.top;
  K.rect(T0.x - r, y, T0.w, 900, ORTU, LW, 0);
  for (let i = 1; i < 9; i++) K.line(T0.x - r + i * T0.w / 9, y + 60, T0.x - r + i * T0.w / 9 - 10, y + 900, 4, ORTU2);
  K.ell(T0.x, y, r, 46, ORTU, LW);
  for (const [dx, k] of [[-430, 1.35], [380, 1.35]]) { K.ell(T0.x + dx, y - 4, 74 * k, 15 * k, '#FFFFFF', LW * 0.7); K.ell(T0.x + dx, y - 5, 44 * k, 8 * k, '#EDE6D8', 0); }
  const cx = T0.x - 40;
  K.rect(cx - 14, y - 74, 28, 70, '#F4ECDD', LW * 0.7, 6);
  H.alev(K, cx, y - 76, 0.65, t, { i: 3 });
  for (const [dx, col] of [[-60, PAL.coral], [62, PAL.mustard]]) { H.yaprak(K, cx + dx, y - 6, 52, -Math.PI / 2 + (dx < 0 ? -0.5 : 0.5), PAL.green, 0.9); K.circ(cx + dx, y - 24, 24, col, LW * 0.7); }
  void ctx;
}
function palto(K, [x, y], k = 1, rot = 0) {   // askıda/elde palto (omuz askısı üstte)
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  ctx.beginPath(); ctx.moveTo(-14, -20); ctx.quadraticCurveTo(0, -42, 14, -20); ctx.lineWidth = 5; ctx.strokeStyle = '#8A8F8C'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-62, -12); ctx.lineTo(62, -12); ctx.lineTo(78, 230); ctx.lineTo(-78, 230); ctx.closePath(); K.fs('#4B4F55', LW * 0.7);
  ctx.beginPath(); ctx.moveTo(-20, -12); ctx.lineTo(0, 60); ctx.lineTo(20, -12); ctx.lineWidth = LW * 0.5; ctx.strokeStyle = INK; ctx.stroke();
  K.line(0, 60, 0, 226, LW * 0.5);
  ctx.restore();
}

// ═══════════════════════════ Mekân: düğün salonu + vestiyer ═══════════════════════════
const DUVAR = '#E7D3B6', DUVAR2 = '#D8C09C', LAMBR = '#9C6B45';
M.mekanEkle(SALON, {
  gen: [-600, 2600], dongu: ['arkada dans eden çift', 'tavandan sarkan bayrak süsleri', 'vestiyerde sallanan askılar'],
  kadraj: { grup: KAM.grup },
  arka(K, t, { tm }) {
    const { ctx } = K;
    ctx.fillStyle = DUVAR; ctx.fillRect(-700, -400, 3400, ZEMIN_ARKA + 400);
    // dikey kumaş pilileri
    for (let x = -680; x < 2700; x += 120) K.line(x, 560, x, ZEMIN_ARKA - 210, 4, DUVAR2);
    K.rect(-700, ZEMIN_ARKA - 200, 3400, 200, LAMBR, 0, 0);
    K.rect(-710, ZEMIN_ARKA - 212, 3420, 22, '#EFE3CC', LW * 0.8, 4);
    // zemin (karo, uzaklaşan)
    ctx.fillStyle = '#C9B08A'; ctx.fillRect(-700, ZEMIN_ARKA, 3400, 1000);
    for (let i = 0; i < 26; i++) K.line(-700 + i * 140, ZEMIN_ARKA, -700 + (i - 13) * 230 + 1600, 1900, 3, '#B59B76');
    for (const y of [1360, 1430, 1520, 1630]) K.line(-700, y, 2700, y, 3, '#B59B76');
    K.line(-700, ZEMIN_ARKA, 2700, ZEMIN_ARKA, LW);
    // çiçekli kemer (gelin masası, arkada ortada)
    const kx = 760, ky = 1200, kr = 140;
    ctx.beginPath(); ctx.arc(kx, ky, kr, Math.PI, 0); ctx.lineWidth = 30; ctx.strokeStyle = '#6E9A62'; ctx.stroke();
    for (let i = 0; i <= 8; i++) { const a = Math.PI + i * Math.PI / 8; K.circ(kx + Math.cos(a) * kr, ky + Math.sin(a) * kr, 17, i % 3 === 0 ? PAL.coral : i % 3 === 1 ? '#F4ECDD' : '#E79A86', LW * 0.5); }
    K.line(kx - kr, ky, kx - kr, ZEMIN_ARKA, 10, '#6E9A62'); K.line(kx + kr, ky, kx + kr, ZEMIN_ARKA, 10, '#6E9A62');
    // tavandan sarkan bayrak süsü (döngü: hafif salınım)
    for (let j = 0; j < 2; j++) {
      const y0 = 590 + j * 70, x0 = -600 + j * 70;
      for (let i = 0; i < 24; i++) {
        const x = x0 + i * 140, sal = 0.08 * Math.sin(TAU * t / 2.6 + i * 0.7 + j);
        ctx.save(); ctx.translate(x + 70, y0 + 18 * Math.sin(Math.PI * ((i % 2) * 0.5 + 0.25))); ctx.rotate(sal);
        K.poly([[-26, 0], [26, 0], [0, 46]], [PAL.coral, '#F4ECDD', PAL.mustard, PAL.teal][(i + j) % 4], 3.5);
        ctx.restore();
      }
      ctx.beginPath(); ctx.moveTo(x0, y0); for (let i = 0; i < 24; i++) ctx.quadraticCurveTo(x0 + i * 140 + 70, y0 + 26, x0 + (i + 1) * 140, y0); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    }
    // vestiyer: oyuk, askı rayı, paltolar (döngü: askılar sallanır), tabela
    const { x0, x1 } = VES;
    K.rect(x0, 880, x1 - x0, ZEMIN_ARKA - 880, '#5E4634', LW, 8);
    K.rect(x0 + 18, 898, x1 - x0 - 36, ZEMIN_ARKA - 916, '#7A5C44', 0, 6);
    K.line(x0 + 30, 950, x1 - 30, 950, 10, '#8A8F8C');
    const kac = tm && t >= tm.paltoAl ? 1 : 0;
    for (let i = 0; i < 7; i++) {
      if (i === 4 && kac) continue;
      const x = x0 + 70 + i * 78, a = 0.05 * Math.sin(TAU * t / 1.8 + i * 1.3);
      ctx.save(); ctx.translate(x, 950); ctx.rotate(a);
      palto(K, [0, 22], 0.62, 0);
      ctx.restore();
    }
    // tabela: kartın altında kalmasın diye oyuğun hemen üstünde (ekranda ≥ 44 px)
    K.rect(x0 - 45, 792, 250, 66, '#F4ECDD', LW * 0.8, 10);
    K.text(K.up('vestiyer'), x0 + 80, 842, 44, INK, 900);
  },
  on(K) {
    // vestiyer tezgâhı (görevlinin önünde, adamın arkasında)
    const { x0, x1, tezgah } = VES;
    K.rect(x0 - 20, tezgah, x1 - x0 + 40, 26, '#B07A48', LW * 0.8, 4);
    K.rect(x0 - 6, tezgah + 26, x1 - x0 + 12, 1500 - tezgah - 26, '#8A5A33', LW * 0.8, 0);
    for (let i = 0; i < 4; i++) K.rect(x0 + 20 + i * 150, tezgah + 70, 120, 200, '#9C6A3E', LW * 0.5, 6);
  },
});

// ═══════════════════════════ Inserts (ekran koordinatı, dünya x + IOX) ═══════════════════════════
// Göz insertı (Hikmet'in bakış açısı): adamın yüzü büyük; Hikmet'in gözlerine bakar, gözlerini kısar ve konuşur
const GOZ = { x: 540, bas: 880, s: 620 };
function gozIns(K, t, S) {
  const { tm } = S;
  K.rect(-200, -200, 1480, 2400, DUVAR, 0, 0);
  for (let x = -180; x < 1300; x += 120) K.line(x, -200, x, 2200, 5, DUVAR2);
  const p0 = kisi(AD, { x: 0, y: 1500, s: GOZ.s, ...POZ.dur }), dy = GOZ.bas - H.eklem(AD, p0, 'head')[1];
  const p = kisi(AD, { x: GOZ.x, y: 1500 + dy, s: GOZ.s, ...POZ.dur, expr: t < tm.a1 + 0.15 ? IF.merak : IF.kisik, head: { tilt: 3, look: [0, -0.22] } });
  oyna(K, t, S.tlD, AD, p, {});
  // (4 Ara, görsel-mantık) Insert Hikmet'in bakış açısıdır: adam kameraya (Hikmet'in gözlerine), hafif yukarı bakar.
  // Hikmet adamın solunda durduğundan sağ kulağın arkasındaki tutam bu açıdan görünmez: onDetay burada çizilmez.
}
// Ense insertı: adamın başının arkası büyük (tutam ve ben), yaka
const ENSE = { x: 560, bas: 900, s: 640 };
function enseIns(K, t, S) {
  K.rect(-200, -200, 1480, 2400, '#7A5C44', 0, 0);
  for (let i = 0; i < 5; i++) { const a = 0.04 * Math.sin(TAU * t / 1.8 + i * 1.3); K.ctx.save(); K.ctx.translate(-40 + i * 300, 330); K.ctx.rotate(a); palto(K, [0, 40], 1.7, 0); K.ctx.restore(); }
  const p0 = kisi(ADA, { x: 0, y: 1500, s: ENSE.s, ...POZ.dur }), dy = ENSE.bas - H.eklem(ADA, p0, 'head')[1];
  const u = ease.state(seg(t, S.tm.enseKes, 1.3));
  const p = kisi(ADA, { x: ENSE.x - 14 * u, y: 1500 + dy - 10 * u, s: ENSE.s, ...POZ.dur, head: { tilt: -2 * u, look: [0, 0] } });
  H.drawChar(K.ctx, ADA, p, t);
  arkaBas(K, p);
}
function insert(K, t, S, B) {
  const { ctx } = K;
  ctx.save(); ctx.translate(IOX, 0);
  if (B.sc.id === 'goz') gozIns(K, t, S); else enseIns(K, t, S);
  ctx.restore();
}

// ═══════════════════════════ build ═══════════════════════════
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    h1: T('h1'), yan: T('h1:2'), h1s: T('h1>'),
    d0: T('d0'), d0s: T('d0>'),
    h2: T('h2'), gidip: T('h2:3'), h2s: T('h2>'),
    h3: T('h3'), tanis: T('h3:4'), h3s: T('h3>'),
    a1: T('a1'), gozleri: T('a1:1'), ama: T('a1:5'), a1s: T('a1>'),
    d1: T('d1'), d1s: T('d1>'),
    h4: T('h4'), tabii: T('h4:2'), nasil: T('h4:4'), h4s: T('h4>'),
    d2: T('d2'), d2s: T('d2>'),
  };
  tm.ikiKes = tm.d0 - 0.12;
  tm.kalk = tm.gidip - 0.05;                       // Hikmet masadan kalkar
  tm.yuzKes = tm.h2s + 0.12;                       // Hikmet adamın yanında, yüzüne bakar
  tm.egil = tm.yuzKes + 0.35;
  tm.gozKes = tm.a1 - 0.15;
  tm.anlKes = tm.a1s + 0.22;
  tm.atla = tm.d1s + 0.1;                          // zaman atlaması: düğün biterken
  tm.kalkA = tm.atla + 0.55;                       // adam kalkar
  tm.yuru0 = tm.kalkA + 0.5;   // (4 Ara) yürürken, kadrajdan taşmadan bakış kesmesi                      // sağa yürür, kadrajdan çıkar
  tm.arkaKes = tm.atla + 1.4;
  tm.paltoAl = tm.arkaKes + 0.2;                   // vestiyerci paltoyu raftan alır
  tm.paltoKon = tm.paltoAl + 0.75;                 // tezgâha koyar
  tm.enseKes = tm.arkaKes + 1.95;   // (4 Ara) ense insertı eski anında ve süresinde kalır
  tm.tabiiKes = tm.h4 - 0.3;
  tm.soruKes = tm.d2 - 0.14;
  tm.paltoAl = Infinity;                           // (10 Ara) vestiyer planları kaldırıldı; askıdaki palto yerinde kalır
  tm.arka2Kes = cd - 4.4;                          // sayacın son 4,4 sn'si: geniş plan, adamın yeri boş
  tm.cevap0 = T('d3>') + 0.15;
  const film = H.sahneler([
    { id: 'grup', t0: 0, cam: [[0, ...KAM.grup], [tm.ikiKes - 0.1, 1.22, 708, 1148]] },
    { id: 'ikili', t0: tm.ikiKes, cam: [[0, ...KAM.ikili], [tm.yuzKes - 0.1, 1.32, 512, 1106]] },
    { id: 'yuz', t0: tm.yuzKes, cam: [[0, ...KAM.yuz], [tm.gozKes - 0.1, 1.34, 1146, 1058]] },
    { id: 'goz', t0: tm.gozKes, ins: true, cam: [[0, ...KAM.ins]] },
    { id: 'anl', t0: tm.anlKes, cam: [[0, ...KAM.anl], [tm.atla - 0.1, 1.28, 1142, 1072]] },
    { id: 'atla', t0: tm.atla, cam: [[0, ...KAM.atla], [tm.yuru0, 1.0, 820, 1130]] },   // (10 Ara) kesmesiz: adam sırtı onlara dönük yürür, Hikmet arkasından bakar
    { id: 'tabii', t0: tm.tabiiKes, cam: [[0, ...KAM.tabii]] },
    { id: 'soru', t0: tm.soruKes, cam: [[0, ...KAM.soru], [cd0, 1.3, 508, 1110]] },
    { id: 'bos', t0: tm.arka2Kes, cam: [[0, ...KAM.bos]] },
    { id: 'buldum', t0: tm.buldum - 0.05, kisa: true, cam: [[0, ...KAM.buldum]] },
    { id: 'cevap', t0: tm.cevap0, cam: [[0, ...KAM.grup], [tm.end - 0.2, 1.22, 708, 1148]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/sert kesme sayısı|kalış/.test(w)) console.error('sahne uyarısı: ' + w);
  // Adamın satırı Ahmet sesiyle (perde ve hızla ayrışır): dudak ve balon kuyruğu adama bağlanır. d1 anlatıcıdır: ağız oynamaz.
  const kim = l => l.id === 'a1' ? { ...l, who: AD } : l;
  // (4 Ara, koordinatör) d1 anlatıcıdır: kuyruksuz anlatıcı kutusu (anl planında), ağız oynamaz (tlD'de yok); d2 sayaç girmeden kalkar
  const tlS = { ...tl, lines: tl.lines.map(kim).map(l => l.id === 'd2' ? { ...l, t1: Math.min(l.t1, cd0 - 0.35) } : l) };
  const d1 = tl.lines.find(l => l.id === 'd1');
  const tlA = { ...tl, lines: [] };
  const tlD = { ...tl, lines: tl.lines.map(kim).filter(l => l.id !== 'd1') };
  return { tm, film, tlS, tlA, tlD, d1 };
}

// ═══════════════════════════ draw ═══════════════════════════
const INS = id => id === 'goz' || id === 'ense';
const YA0 = 1250;
export const draw = (K, t, ep, tl, S) => H.cerceve(K, t, ep, S.tlA, S, {
  kartSon: -1,
  drift: 0.008,
  kamera(cam, t, B) {
    const { tm } = S, id = B.sc.id;
    if (id === 'soru' && t >= tm.cd0) {
      const u = clamp01((t - tm.cd0) / (tm.arka2Kes - tm.cd0));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(1.3), Math.log(1.42), u)), cx: lerp(508, 530, u), cy: lerp(1110, 1105, u) });
    }
    if (id === 'bos') {
      const u = clamp01((t - tm.arka2Kes) / (tm.buldum - tm.arka2Kes));
      Object.assign(cam, { zoom: Math.exp(lerp(Math.log(1.1), Math.log(1.16), u)), cx: lerp(720, 700, u), cy: lerp(1150, 1140, u) });
    }
    if (id === 'ense') {
      const u = clamp01((t - tm.enseKes) / (tm.tabiiKes - tm.enseKes));
      Object.assign(cam, { zoom: Math.exp(lerp(0, Math.log(1.06), u)), cx: 4000, cy: lerp(960, 990, u) });
    }
  },
  dunya(K, t, B) {
    if (INS(B.sc.id)) insert(K, t, S, B);
    else sahne(K, t, S, B);
  },
  ekran(K, t, B) {
    const { tm } = S, id = B.sc.id;
    const kb = {}; for (const [k, h] of Object.entries(B.heads)) { const e = B.ekr(h); kb[k] = [B.cam.cx + (e[0] - 540) / B.cam.zoom, B.cam.cy + (YA0 - 185 - 960) / B.cam.zoom]; }
    if (t < tm.proof) H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    if (id === 'atla') H.zamanHapi(K, t, tm.atla + 0.15, tm.atla + 2.0, 'DÜĞÜN BİTERKEN', { y: 562, saat: 23.75 });   // (4 Ara) kesmede aynı karede gider
    sayac(K, t, tm.cd, { dur: ep.cdSure || 10 });
    if (t < tm.end) H.altyazi(K, S.tlS, t, B.cam, kb, { y: id === 'goz' ? 1345 : YA0, split: { h1: 2, h2: 3, h3: 2, a1: 5, d1: 6, h4: 4, d4: 6 }, kuyruksuz: INS(id) || id === 'anl' || (id === 'atla' && t < S.tm.kalkA) });   // (4 Ara, koordinatör) d1: kanal standardı kuyruksuz anlatıcı kutusu (eski kutusuz yazı masa örtüsünde okunmuyordu)
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

// "SEN DE DÜŞÜN!" sayacı (104 ile aynı yerleşim)
function sayac(K, t, t1, { dur = 10 } = {}) {
  const t0 = t1 - dur;
  if (t < t0 - 0.05 || t >= t1) return;
  const { ctx } = K, inU = H.spring(t - (t0 - 0.05), H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, t1 - 0.3, 0.3));
  const left = Math.max(0, t1 - t), n = Math.min(dur, Math.ceil(left - 1e-6)), since = 1 - (left % 1 || 1);
  const pulse = 1 + 0.16 * (1 - ease.enter(clamp01(since / 0.35)));
  const hot = n <= 3, x = 190, y = 1330, r = 68;
  ctx.save(); ctx.translate(x, y); ctx.scale(inU * out, inU * out);
  K.circ(8, 10, r, INK, 0); K.circ(0, 0, r, PAL.paper, LW);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r - 11, -Math.PI / 2, -Math.PI / 2 + TAU * (left / dur)); ctx.closePath();
  ctx.fillStyle = hot ? PAL.coral : PAL.mustard; ctx.fill();
  K.circ(0, 0, r * 0.66, PAL.paper, LW * 0.8);
  ctx.save(); ctx.scale(pulse, pulse); K.text(String(Math.max(n, 0)), 0, 21, 58, hot ? PAL.red : INK, 900); ctx.restore();
  ctx.restore();
  ctx.save(); ctx.translate(600, 1330); ctx.scale(inU * out, inU * out);
  ctx.font = '900 50px Rubik'; const bw = ctx.measureText('SEN DE DÜŞÜN!').width + 60;
  K.rect(-bw / 2 + 8, -38 + 10, bw, 76, INK, 0, 38); K.rect(-bw / 2, -38, bw, 76, PAL.mustard, LW, 38);
  K.text('SEN DE DÜŞÜN!', 0, 18, 50, INK, 900);
  ctx.restore();
}

// ═══════════════════════════ Dünya (salon) ═══════════════════════════
function sahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tlD = S.tlD;
  M.mekanCiz(K, SALON, 'arka', t, { durum: { tm } });
  const sayacta = t >= tm.cd0 && t < tm.buldum - 0.05;
  const vesSahne = id === 'arka' || id === 'arka2';
  const ADAM_MASADA = !vesSahne && id !== 'bos' && (t < tm.yuru0 || id !== 'atla') && !(id === 'tabii' || id === 'soru' || id === 'buldum' || id === 'cevap');
  const ADAM_KAYIP = id === 'tabii' || id === 'soru' || id === 'buldum' || id === 'cevap';

  // ——— T1 sandalyeleri ve oturanlar (Defne, Hikmet) ———
  if (!vesSahne) {
    // (4 Ara) Kadraj hilesi: yuz/anl planlarında Defne kadrajın tamamen dışında (anlatıcı satırı ona ait görünmesin, yarım yüz kalmasın)
    const dX = X.defne + (id === 'yuz' || id === 'anl' ? -170 : 0);
    sandalye(K, dX, T1.top); sandalye(K, X.hikmet, T1.top);
    // Defne
    const dp = kisi('defne', { x: dX, y: otY('defne', 1052), expr: IF.sakin, ...POZ.dur, head: { tilt: 0, look: [0.35, 0] } });
    const dO = { heads };
    const hkBas = [X.hikmet, 1030];
    if (id === 'grup') { dp.expr = IF.merak; dp.head.look = t < tm.h1s ? bak('defne', dp, hkBas) : bak('defne', dp, [X.adam, 1040]); }
    if (id === 'ikili') { dp.expr = t < tm.d0s ? IF.merak : IF.sakin; dp.head.look = t < tm.kalk + 0.2 ? bak('defne', dp, hkBas) : bak('defne', dp, [X.hikmet, 900]); }
    if (id === 'anl' || id === 'yuz') { dp.head.look = [0.6, 0]; }
    if (id === 'atla') { dp.expr = IF.sakin; dp.head.look = bak('defne', dp, [X.adam + 300 * W(t, tm.yuru0, 0.6), 1000]); }
    if (id === 'tabii' || id === 'soru') { dp.expr = t < tm.d2 ? IF.merak : IF.dusun; dp.head.look = bak('defne', dp, hkBas); }
    if (sayacta) {
      dp.expr = IF.dusun; dp.head.look = t < tm.cd0 + 2.5 ? bak('defne', dp, hkBas) : t < tm.cd0 + 4.4 ? [0.6, -0.1] : [-0.2, 0.2];
      const ch = pIn(t, tm.cd0 + 1.0, tm.cd0 + 9.0, 0.35);
      if (ch > 0.01) dO.R = [H.elYeri('defne', dp, 'R', 'gogus'), ch, 'A'];
    }
    if (id === 'buldum') { dp.expr = IF.gulus; dp.head.look = [0, -0.1]; dO.L = [H.elYeri('defne', dp, 'L', 'yukari'), W(t, tm.buldum - 0.05, 0.25), 'B']; }
    if (id === 'cevap') dp.head.look = bak('defne', dp, [X.hikmet, 1030]);
    dp.y -= H.buldumHop(t, tm.buldum, 46);
    altKes(K, () => oyna(K, t, tlD, 'defne', dp, dO));
    if (id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem('defne', dp, 'head'), { son: tm.proof, k: dp.s / 245 });

    // Hikmet (T1'de; ikili sahnesinde kalkar; yuz/anl sahnelerinde adamın yanında ayakta)
    if (id !== 'yuz' && id !== 'anl') {
      const yOt = otY('hikmet', 1030);
      const kalk = id === 'ikili' ? W(t, tm.kalk, 0.5) : 0;
      const hp = H.kisi('hikmet', { x: X.hikmet, y: lerp(yOt, 1500, kalk), expr: IF.merak, ...POZ.dur, head: { tilt: 0, look: [0.5, 0] } });
      const hO = { heads };
      if (id === 'grup') {
        hp.expr = IF.merak; hp.head.look = bak('hikmet', hp, [X.adam, 1040]);
        const g = pIn(t, 0.3, tm.h1s + 0.15, 0.3);   // eliyle yan masayı gösterir
        if (g > 0.01) hO.R = [[hp.x + 190, 1150], g, 'A'];
      }
      if (id === 'ikili') {
        hp.expr = t < tm.h2 ? IF.merak : IF.dusun;
        hp.head.look = t < tm.d0s ? bak('hikmet', hp, [X.defne, 1052]) : t < tm.gidip ? [0.1, 0.05] : [0.7, 0.1];
        if (t > tm.h2 && t < tm.gidip) hp.head.tilt = 6 * Math.sin(Math.PI * seg(t, tm.h2, tm.gidip - tm.h2));
      }
      if (id === 'atla') { hp.expr = IF.dusun; hp.head.look = bak('hikmet', hp, [X.adam + 420 * W(t, tm.yuru0, 0.7), 1000]); }
      if (id === 'tabii') {
        hp.expr = t < tm.tabii - 0.1 ? IF.dusun : IF.sevinc;
        hp.head.look = t < tm.tabii ? [0.6, -0.05] : t < tm.nasil ? [0.1, 0] : [0.55, 0.05];
        const sl = pIn(t, tm.tabii - 0.32, tm.tabii + 0.55, 0.22, 0.35);   // avucu alnına vurur
        if (sl > 0.01) { hp.armR = { sh: lerp(16, 172, sl), el: lerp(-30, -312, sl) }; hp.head.tilt = -4 * sl; }
      }
      if (id === 'soru' || sayacta) {
        hp.expr = IF.bilmis; hp.head.look = t < tm.d2s ? bak('hikmet', hp, [X.defne, 1052]) : t < tm.cd0 + 3 ? [0.6, -0.05] : bak('hikmet', hp, [X.defne, 1052]);
        if (sayacta) { const s = W(t, tm.cd0 + 3.2, 0.3) * (1 - W(t, tm.cd0 + 4.4, 0.3)); hp.head.tilt = 5 * s; }
      }
      if (id === 'buldum' || id === 'cevap') { hp.expr = IF.sasir; hp.head.look = bak('hikmet', hp, [X.defne, 1052]); }
      // (4 Ara, görsel-mantık) Bakış kesmeleri: önden görünüşte kalın gözlük yüzünden bakış seçilmiyordu (kameraya bakıyor
      // gibiydi). Adam kalkınca ve sayaçta Hikmet başını sağa, vestiyere çevirir: yan görünüş, sağa dönük; masa altını örter.
      const yanBak = (id === 'atla' && t >= tm.kalkA + 0.1) || (sayacta && t >= tm.cd0 + 0.3);
      if (yanBak) {
        const o = { view: 'side', facing: 1, lean: 2, armL: { sh: -4, el: 40 }, armR: { sh: 10, el: 50 } };
        const ys = otYs('hikmet', 1030, o);
        const yp = H.kisi('hikmet', { x: X.hikmet, y: ys, ...o, expr: id === 'atla' ? IF.dusun : IF.bilmis, head: { tilt: id === 'atla' ? -3 : 0, look: [0, 0] } });
        if (sayacta) yp.head.tilt = 5 * W(t, tm.cd0 + 3.2, 0.3) * (1 - W(t, tm.cd0 + 4.4, 0.3)) - 3 * W(t, tm.cd0 + 6.0, 0.5);   // hafif başını sallar, sonra çenesini kaldırır
        Object.assign(hp, yp); for (const k of Object.keys(hO)) if (k !== 'heads') delete hO[k];
      }
      let hc = null; altKes(K, () => { hc = oyna(K, t, tlD, 'hikmet', hp, hO); });
      if (id === 'tabii' && hp.armR.sh > 20) alnaVur(K, hp, clamp01((hp.armR.sh - 16) / 156));   // kol ve avuç başın önünde
    }
    masa(K, T1, t);
  }

  // ——— T2: adam (oturur, kalkar, yürür) ———
  if (!vesSahne) {
    const aX = X.adam + (id === 'ikili' ? 110 : 0);   // (4 Ara) ikili planda adam sağda kadrajın tamamen dışında
    if (!ADAM_KAYIP && (id !== 'atla' || t < tm.yuru0)) sandalye(K, aX, T2.top);
    if (ADAM_MASADA || (id === 'atla' && t < tm.yuru0)) {
      const yOt = otY(AD, 1040), kalk = id === 'atla' ? W(t, tm.kalkA, 0.45) : 0;
      const ap = kisi(AD, { x: aX, y: lerp(yOt, 1500, kalk), expr: IF.notr, ...POZ.dur, head: { tilt: 0, look: [0, 0.1] } });
      const aO = { heads };
      if (id === 'grup' || id === 'ikili') {   // çorbasını içer (döngü değil, eylem): kaşık tabaktan ağza
        const k = 0.5 - 0.5 * Math.cos(TAU * Math.max(0, t - 0.3) / 2.2);
        aO.R = [[ap.x + 40, lerp(T2.top - 30, 1080, k)], 1, 'A'];
        // (4 Ara) başı Hikmet'in masası tarafına, aşağı (kaşığa) dönük: sağ kulağının arkası (tutam) geriye döner, Hikmet'e dönük değil
        ap.head.look = [-0.4, 0.3]; ap.head.tilt = -4;
      }
      if (id === 'yuz' || id === 'anl') {
        ap.expr = t < tm.h3s ? IF.merak : IF.kisik;
        // başı ve gözleri Hikmet'e döner (yukarı-sağa); bakışlar buluşur
        const hk = H.eklem('hikmet', hkYuz(t, tm, id), 'head');
        ap.head.look = bak(AD, ap, hk); ap.head.tilt = 5 * W(t, tm.yuzKes + 0.2, 0.4);
      }
      if (id === 'atla') { ap.expr = IF.tebessum; ap.head.look = [0.4, 0]; }
      altKes(K, () => oyna(K, t, tlD, AD, ap, aO));
      if (id !== 'grup' && id !== 'ikili') onDetay(K, ap);   // (4 Ara) açılışta baş Hikmet'e doğru dönük: tutam başın arkasında kalır
      if (aO.R) { const h = H.eklem(AD, ap, 'handR'); K.line(h[0] - 8, h[1] + 10, h[0] + 26, h[1] - 18, 6, '#9AA3A0'); }
    }
    if (id === 'atla' && t >= tm.yuru0) {
      const ap = H.yuru(AD, t, { t0: tm.yuru0, x0: X.adam, x1: 1640, hiz: 165, s: BOYS[AD] });   // sağa: sırtı Hikmet'in masasına dönük
      ap.expr = IF.tebessum;
      oyna(K, t, null, AD, ap, {});
      yanDetay(K, ap);
    }
    // Hikmet adamın yanında (yuz / anl): ayakta, öne eğilir, yüzüne bakar
    // (4 Ara, görsel-mantık) Hikmet adamın karşısında, tutamın ÖBÜR tarafında (ekranda adamın sağı = adamın solu): yan görünüş,
    // adama dönük, öne eğik. Adamın başı ona döner, bakışlar buluşur. Tutam (adamın sağ kulağının arkası) Hikmet'in göremeyeceği yanda kalır.
    if (id === 'yuz' || id === 'anl') {
      const hp = hkYuz(t, tm, id);
      hp.expr = t < tm.a1 ? IF.merak : t < tm.a1s ? IF.sasir : IF.dusun;
      if (id === 'anl') hp.expr = IF.dusun;
      const hO = { heads };
      const el = id === 'anl' ? 1 : W(t, tm.egil + 0.2, 0.3);
      if (el > 0.01) hO.R = [[T2.x + 165, T2.top - 6], el, 'A'];   // eli adamın masasına dayanır (adama yakın kol)
      masa(K, T2, t, { tabak: 1, bardak: 1 });
      oyna(K, t, tlD, 'hikmet', hp, hO);
    } else masa(K, T2, t, { tabak: ADAM_KAYIP ? 0 : 1, bardak: 1 });
    onMasa(K, t);
  }

  // ——— Vestiyer (arka / arka2) ———
  if (vesSahne) {
    // görevli tezgâhın arkasında
    const vp = kisi(VS, { x: VES.gorevli, y: 1500, expr: IF.tebessum, ...POZ.dur, head: { tilt: 0, look: [-0.4, 0.1] } });
    const vO = {};
    let pal = null;
    if (id === 'arka') {
      const u = ease.state(seg(t, tm.paltoAl, tm.paltoKon - tm.paltoAl));
      const P0 = [VES.x0 + 70 + 4 * 78, 972], P1 = [VES.gorevli - 150, VES.tezgah - 225];
      pal = H.yay(P0, P1, u, 50);
      vO.R = [[pal[0] + 10, pal[1] - 10], W(t, tm.paltoAl - 0.25, 0.25) * (1 - W(t, tm.paltoKon + 0.1, 0.3)), 'B'];
      vO.L = [[pal[0] - 10, pal[1] - 6], W(t, tm.paltoAl - 0.25, 0.25) * (1 - W(t, tm.paltoKon + 0.1, 0.3)), 'B'];
    }
    oyna(K, t, null, VS, vp, vO);
    M.mekanCiz(K, SALON, 'on', t);
    if (pal && t < tm.paltoKon) palto(K, pal, 0.75);
    if (id === 'arka' && t >= tm.paltoKon) palto(K, [VES.gorevli - 150, VES.tezgah - 225], 0.75);
    // adam (arkadan): tezgâhın önünde
    const ap = kisi(ADA, { x: VES.adam, y: 1555, ...POZ.dur, head: { tilt: 0, look: [0, 0] } });
    const aO = {};
    if (id === 'arka') { const w = W(t, tm.paltoKon + 0.15, 0.3); if (w > 0.01) aO.L = [[VES.adam + 130, VES.tezgah - 20], w, 'B']; }
    if (id === 'arka2') { aO.R = [[VES.adam - 120, 1260], 1, 'A']; ap.head.tilt = 3 * Math.sin(Math.PI * seg(t, tm.arka2Kes + 1.2, 1.6)); }
    oyna(K, t, null, ADA, ap, aO);
    arkaBas(K, ap);
    if (id === 'arka2') { const h = H.eklem(ADA, ap, 'handR'); palto(K, [h[0], h[1] + 10], 0.62, 0.12); }
  }
}
// Alna vurma: baş kollardan sonra çizildiği için kol ve avuç başın üstüne yeniden çizilir (omuz → dirsek dışarıda → alın)
function alnaVur(K, p, u) {
  const c = H.CARDS.hikmet, s = p.s, hd = H.eklem('hikmet', p, 'head'), sh = H.eklem('hikmet', p, 'shR');
  const alin = [hd[0] + 0.06 * s, hd[1] - 0.3 * s], dirsek = [sh[0] + 0.5 * s, lerp(sh[1] + 0.3 * s, hd[1] - 0.05 * s, u)];
  const el = kar([sh[0] + 0.25 * s, sh[1] + 0.6 * s], alin, u);
  el[0] += 0.75 * s * 4 * u * (1 - u);   // yol dışarıdan yay çizer: el yüzün önünden geçmez
  const w = c.arm.w * s, lw = c.line * s;
  for (const [a, b] of [[sh, dirsek], [dirsek, el]]) { K.line(a[0], a[1], b[0], b[1], w + lw * 2, INK); }
  for (const [a, b] of [[sh, dirsek], [dirsek, el]]) { K.line(a[0], a[1], b[0], b[1], w, c.arm.color); }
  K.ell(el[0], el[1], c.arm.hand * s * 1.25, c.arm.hand * s, c.skin, lw, -0.3);
}
// Masanın arkasındaki kişi: örtünün alt kenarının (zemin 1500) altı çizilmez
function altKes(K, fn) { const { ctx } = K; ctx.save(); ctx.beginPath(); ctx.rect(-6000, -4000, 12000, 5500); ctx.clip(); fn(); ctx.restore(); }
