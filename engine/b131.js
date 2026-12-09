// Bölüm 131 · BAYRAM SOFRASI SÖZLERİ (v4 "hikâye" dili, koşullu ifade, cevapsız tasarım; storyboard: hikayeler/bolum_131_v5.md).
// Logline: Defne'nin annesi bayram yemeğine dört akraba çağırır; dördü de telefonda birer şartlı söz verir, hepsi sözünü
// tutar, sofra boş kalmaz. Sofraya kim geldi?
// Kurgu: ofiste Defne anlatır (Hikmet, Necmi dinler) → annesi bayramdan önce telefonda, boş sofranın başında → dört akraba,
// her biri kendi evinde, telefonda sözünü söyler → ofis: "Hepsi sözünü tuttu" / "O zaman kimse gelmemiştir!" / "Gelen oldu".
// GÖSTERME (belge):
//  · Sofra hiçbir karede dolu ya da kısmen dolu değil: yalnız yemekten önce, dört boş sandalye ve dört boş tabak. Yemek yok.
//  · Kapı, zil, gelen ayakkabı, asılan palto yok.
//  · Dört akrabanın planı eşit süre (2,5 sn, ses çizelgesi aralarla eşitlendi) ve eşit kadraj: aynı kamera, aynı baş noktası,
//    aynı poz ve aynı jest zamanlaması (tek fonksiyon `akrabaPlani`). Nurten'in planı ne uzun ne sıcak; ışık ve ifade aynı.
//  · Dört söz alttaki panoda birebir yazılı kalır; satırlar yalnız kesmede yer değiştirir, okunurken kıpırdamaz.
// Akrabalar yan karakterdir (`b131_` öneki, kartlar burada türetilir, cast.js'e dokunulmaz). Defne'nin annesi konuşmaz.
// Her kare t'nin saf fonksiyonudur; Math.random yok; anlar ses çizelgesindeki kelime çapalarından okunur.
import * as H from './hikaye.js';
import * as M from './mekan.js';
const { ease, seg, clamp01, lerp, PAL, INK, LW, oyna, POZ } = H;
const TAU = Math.PI * 2;
const W = (t, a, d = 0.28) => ease.state(seg(t, a, d));
const pIn = (t, a, b, d = 0.28, d2 = d) => W(t, a, d) * (1 - W(t, b, d2));
const kar = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];

// ═══════════════════════════ Karakter kartları (dondurulmuş; kadroya eklenmez) ═══════════════════════════
const NU = 'b131_nurten', HA = 'b131_hayri', CE = 'b131_cemile', RA = 'b131_rasim', AN = 'b131_anne';
if (!H.CARDS[NU]) {
  const d = H.CARDS.defne, g = H.CARDS.genc;
  const kadin = (key, name, role, seed, o) => ({
    ...d, key, name, role, seed,
    head: { w: o.bw || 0.9, h: 1.0, ear: 0.11 }, neck: 0.05,
    torso: { ...d.torso, len: 0.8, shoulder: 0.6, hip: 0.66, depth: 0.42, belly: o.gobek ?? 0.04, color: o.renk, shade: o.golge },
    arm: { ...d.arm, w: 0.16, color: o.kol || o.renk, shade: o.kolG || o.golge },
    leg: { ...d.leg, color: o.alt || '#3A3530', shade: o.altG || '#2C2824' },
    skin: o.ten, skinShade: o.tenG, hair: o.sac, top: o.ust || '#F1E6D2', scarf: o.fular || d.scarf, scarfDot: o.fularN || '#F4EAD2',
    eyes: { gap: 0.33, w: 0.18, h: 0.22, y: 0.05, lid: o.lid || 0 }, features: o.f,
  });
  const erkek = (key, name, role, seed, o) => ({
    ...g, key, name, role, seed,
    head: { w: o.bw || 0.9, h: 1.0, ear: 0.12 }, neck: 0.07,
    torso: { ...g.torso, len: 0.9, shoulder: 0.7, hip: 0.62, depth: 0.46, belly: o.gobek ?? 0.04, color: o.renk, shade: o.golge },
    arm: { ...g.arm, w: 0.18, color: o.kol || o.renk, shade: o.kolG || o.golge },
    leg: { ...g.leg, color: '#3A3F48', shade: '#2D3138' },
    shoe: { ...g.shoe, color: '#2A1E17' },
    skin: o.ten, skinShade: o.tenG, hair: o.sac, tie: o.kravat || '#8E2A2E',
    eyes: { gap: 0.33, w: 0.17, h: 0.21, y: 0.05, lid: o.lid || 0 }, features: o.f,
  });
  // Nurten Teyze (elli beş dolayı): kızıl kahve topuz, kiremit bluz + krem hırka, küpe, kedi gözlük.
  H.CARDS[NU] = kadin(NU, 'Nurten Teyze', 'teyze (yan karakter)', 1311, { renk: '#C4623F', golge: '#A44F32', kol: '#EFE3CC', kolG: '#D6C8AE', ten: '#EDC19C', tenG: '#D4A47E', sac: '#7A3E2A', f: ['bun', 'earrings', 'glassesCat', 'cardigan'] });
  // Hayri Enişte (altmış dolayı): yanları kır, tepesi açık; kalın kır bıyık; kahve yelek, açık mavi gömlek, dikdörtgen gözlük.
  H.CARDS[HA] = erkek(HA, 'Hayri Enişte', 'enişte (yan karakter)', 1313, { renk: '#7A5A3E', golge: '#634930', kol: '#C9D8D6', kolG: '#AFC0BE', ten: '#D9A47C', tenG: '#BF8A62', sac: '#A9A39A', bw: 0.94, gobek: 0.1, f: ['vest', 'baldSides', 'mustacheThick', 'glassesRect'] });
  // Cemile Hala (altmış dolayı): kısa ak saç, okuma gözlüğü, zeytin yeşili hırka. (115 Zeliha Nine ve 129 Saniye Babaanne'den ayrı: başörtüsü yok.)
  H.CARDS[CE] = kadin(CE, 'Cemile Hala', 'hala (yan karakter)', 1315, { renk: '#5E7F4E', golge: '#4B6640', ten: '#E6B896', tenG: '#CC9E7C', sac: '#D8D2C8', bw: 0.88, gobek: 0.07, lid: 0.15, f: ['hairMessy', 'glassesReading', 'cardigan'] });
  // Rasim (otuz yaşlarında, Cemile'nin oğlu): diken koyu saç, ince bıyık, petrol kapüşonlu.
  H.CARDS[RA] = erkek(RA, 'Rasim', 'halanın oğlu (yan karakter)', 1317, { renk: '#2F7F7A', golge: '#25655F', ten: '#E3B08A', tenG: '#C99670', sac: '#231C18', f: ['hoodie', 'hairSpiky', 'mustacheThin'] });
  // Defne'nin annesi (elli dolayı, konuşmaz): kısa kır kahve saç, okuma gözlüğü, petrol hırka (Nurten'e benzemesin: topuz ve küpe yok).
  H.CARDS[AN] = kadin(AN, 'Anne', 'Defne\'nin annesi (yan karakter)', 1319, { renk: '#2F7F7A', golge: '#25655F', ten: '#EBC09C', tenG: '#D2A47E', sac: '#6B5A4E', bw: 0.86, f: ['hairMessy', 'cardigan', 'glassesReading'] });
}
const AKRABA = [NU, HA, CE, RA];
const SOZ_ID = ['nr', 'hy', 'cm', 'rs'];
const AD = ['Nurten', 'Hayri', 'Cemile', 'Oğlu Rasim'];
const YAKIN = ['Teyzem', 'Eniştem', 'Halam', 'Halamın oğlu'];
const SOZ = ['Hayri gelirse ben gelmem.', 'Nurten gelmezse ben de gelmem.', 'Hayri gelmezse ben de gelmem.', 'Annem gelmezse ben de gelmem.'];
const HAP = [['#C4623F', '#FBF6EA'], ['#7A5A3E', '#FBF6EA'], ['#5E7F4E', '#FBF6EA'], ['#2F7F7A', '#FBF6EA']];
// telefon sağ kulakta: el kulağın hemen dışında (yüze binmez); baş sallarken el de başla gelir
const kulak = (key, p) => { const h = H.eklem(key, p, 'head'); return [h[0] + 0.5 * p.s, h[1] + 0.16 * p.s + 0.06 * p.s * (p.head.nod || 0)]; };
const SA = { [NU]: 236, [HA]: 246, [CE]: 232, [RA]: 248 };

const IF = {
  notr: { brow: 0, browTilt: 0, eye: 1, pupil: 1, curve: 0.12, open: 0, w: 0.9 },
  emin: { brow: -0.02, browTilt: 0.14, eye: 0.95, pupil: 1, curve: 0.16, open: 0, w: 0.9 },
  sevimli: { brow: 0.05, browTilt: -0.1, eye: 1.0, pupil: 0.95, curve: 0.34, open: 0, w: 0.9 },
  gulus: { brow: 0.05, browTilt: -0.12, eye: 0.7, pupil: 1, curve: 0.7, open: 0, w: 1.1, smileEyes: true },
  merak: { brow: 0.08, browTilt: -0.05, eye: 1.1, pupil: 0.85, curve: 0.06, open: 0, w: 0.8 },
  sirit: { brow: 0.04, browTilt: -0.1, eye: 0.85, pupil: 1, curve: 0.55, open: 0, w: 1.0 },
  itiraz: { brow: 0.08, browTilt: -0.2, eye: 1.1, pupil: 0.85, curve: -0.08, open: 0, w: 0.85 },
  dusun: { brow: 0.07, browTilt: -0.04, eye: 1.0, pupil: 0.95, curve: 0.02, open: 0, w: 0.8 },
};

// ═══════════════════════════ Pano (ekran; 123 düzeni) ═══════════════════════════
// Her söz tek satır: [Ad] + söz (birebir). Pano alttan büyür; satırlar yalnız kesmede yer değiştirir.
const PANO = { x0: 62, x1: 1018, tx0: 96, tx1: 918, boy: 44, lh: 50, rp: 4, gap: 4, pad: 12, alt: 1418, hapPad: 12 };
function panoDuzen(ctx, rows) {
  const Wd = PANO.tx1 - PANO.tx0;
  ctx.font = `700 ${PANO.boy}px Rubik`; const sp = ctx.measureText(' ').width;
  const out = rows.map(r => {
    ctx.font = `900 ${PANO.boy - 4}px Rubik`; const hw = ctx.measureText(r.ad).width + 2 * PANO.hapPad;
    const tok = [{ s: r.ad, hap: true, w: Math.max(hw, 52) }, ...r.metin.split(' ').map(s => { ctx.font = `700 ${PANO.boy}px Rubik`; return { s, w: ctx.measureText(s).width }; })];
    const tamW = tok.reduce((a, k) => a + k.w, 0) + sp * (tok.length - 1), kir = tamW > Wd ? tok.findIndex(k => k.s === 'ben') : -1;
    const lines = []; let cur = [], x = 0;
    for (const [j, k] of tok.entries()) {
      if (cur.length && (j === kir || x + sp + k.w > Wd)) { lines.push(cur); cur = []; x = tok[0].w + sp; }
      const px = cur.length ? x + sp : x; cur.push({ ...k, x: px }); x = px + k.w;
    }
    lines.push(cur);
    return { ...r, lines, h: lines.length * PANO.lh + 2 * PANO.rp };
  });
  const top = PANO.alt - (2 * PANO.pad + out.reduce((a, r) => a + r.h, 0) + PANO.gap * (out.length - 1));
  let y = top + PANO.pad; for (const r of out) { r.y = y; y += r.h + PANO.gap; }
  return { rows: out, top };
}
function panoCiz(K, t, P) {
  const { ctx } = K;
  K.rect(PANO.x0 + 8, P.top + 10, PANO.x1 - PANO.x0, PANO.alt - P.top, INK, 0, 22);
  K.rect(PANO.x0, P.top, PANO.x1 - PANO.x0, PANO.alt - P.top, '#FBF6EA', LW, 22);
  for (const r of P.rows) {
    const a = ease.enter(seg(t, r.t0 - 0.16, 0.14));
    const base = i => r.y + PANO.rp + i * PANO.lh + PANO.lh * 0.74;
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
// Sayaç (sözsüz; "İpucu geliyor" yok): panonun üstünde tek satır, hap + rozet. Sahneyi karartmaz, yüzlere ve satırlara binmez.
function sayac(K, t, t1, y, dur = 10) {
  const t0 = t1 - dur;
  if (t < t0 - 0.05 || t >= t1) return;
  const { ctx } = K, inU = H.spring(t - (t0 - 0.05), H.UI[0], H.UI[1]), out = 1 - ease.exit(seg(t, t1 - 0.3, 0.3));
  const left = Math.max(0, t1 - t), n = Math.min(dur, Math.ceil(left - 1e-6)), since = 1 - (left % 1 || 1);
  const pulse = 1 + 0.16 * (1 - ease.enter(clamp01(since / 0.35))), hot = n <= 3, r = 42;
  ctx.font = '900 48px Rubik'; const bw = ctx.measureText('SEN DE DÜŞÜN!').width + 44, tw = bw + 2 * r + 24, x0 = 505 - tw / 2;
  ctx.save(); ctx.translate(505, y); ctx.scale(inU * out, inU * out); ctx.translate(-505, -y);
  K.rect(x0 + 6, y - 29 + 7, bw, 58, INK, 0, 29); K.rect(x0, y - 29, bw, 58, PAL.mustard, LW, 29);
  K.text('SEN DE DÜŞÜN!', x0 + bw / 2, y + 17, 48, INK, 900);
  const cx = x0 + bw + 24 + r;
  K.circ(cx + 5, y + 7, r, INK, 0); K.circ(cx, y, r, PAL.paper, LW);
  ctx.beginPath(); ctx.moveTo(cx, y); ctx.arc(cx, y, r - 9, -Math.PI / 2, -Math.PI / 2 + TAU * (left / dur)); ctx.closePath();
  ctx.fillStyle = hot ? PAL.coral : PAL.mustard; ctx.fill();
  K.circ(cx, y, r * 0.72, PAL.paper, LW * 0.8);
  ctx.save(); ctx.translate(cx, y); ctx.scale(pulse, pulse); K.text(String(Math.max(n, 0)), 0, 17, 46, hot ? PAL.red : INK, 900); ctx.restore();
  ctx.restore();
}

// ═══════════════════════════ Nesneler ═══════════════════════════
function cayBardagi(K, x, y, k = 1) {   // y: tabağın altı
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.ellipse(0, -4, 30, 8, 0, 0, TAU); K.fs('#E8E2D4', LW * 0.5);
  ctx.beginPath(); ctx.moveTo(-17, -66); ctx.quadraticCurveTo(-19, -44, -10, -36); ctx.quadraticCurveTo(-19, -18, -13, -8); ctx.lineTo(13, -8);
  ctx.quadraticCurveTo(19, -18, 10, -36); ctx.quadraticCurveTo(19, -44, 17, -66); ctx.closePath(); K.fs('#B4521E', LW * 0.5);
  K.rect(-16, -66, 32, 8, '#F2EBDD', 0, 2);
  ctx.restore();
}
const SEKER = ['#E9C46A', '#F2C6D0', '#9FC9C2', '#F7EFE0', '#E9C46A', '#F2C6D0'];
// Bayram şekeri kutusu (önden; [x, y] alt orta, kapak açık). alinan: Necmi'nin aldığı şekerin yeri boş kalır.
function sekerKutusu(K, [x, y], { alinan = 0 } = {}) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y);
  K.rect(-96, -112, 192, 30, '#C4473F', LW * 0.7, 6);                      // açık kapak (arkada)
  K.rect(-90, -60, 180, 60, '#A8322E', LW * 0.7, 8);
  for (let i = 0; i < 6; i++) { if (i === 4 && alinan) continue; const cx = -72 + i * 29; K.rect(cx - 13, -76, 26, 22, SEKER[i], 3, 6); K.line(cx - 13, -65, cx - 20, -70, 3, INK); K.line(cx + 13, -65, cx + 20, -70, 3, INK); }
  K.rect(-90, -60, 180, 14, '#C4473F', 0, 4);
  K.line(-90, -30, 90, -30, 4, '#E9C46A');
  ctx.restore();
}
function seker(K, [x, y], k = 1) { K.rect(x - 13 * k, y - 11 * k, 26 * k, 22 * k, SEKER[4], 3, 6); K.line(x - 13 * k, y, x - 20 * k, y - 5 * k, 3, INK); K.line(x + 13 * k, y, x + 20 * k, y - 5 * k, 3, INK); }
// Telefon: [x, y] elin tuttuğu nokta, ang dönüş; kulağa uzanan uç yukarıda
function telefon(K, [x, y], ang = 0, k = 1) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(k, k);
  K.rect(-17, -62, 34, 92, '#2C3236', LW * 0.7, 9);
  K.rect(-12, -54, 24, 72, '#4E6E6B', 0, 4);
  ctx.restore();
}
function tabak(K, x, y, k = 1) {   // boş tabak + çatal, kaşık, boş bardak (yemek yok)
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.beginPath(); ctx.ellipse(0, 0, 66, 19, 0, 0, TAU); K.fs('#FBF8F0', LW * 0.55);
  ctx.beginPath(); ctx.ellipse(0, 0, 44, 12, 0, 0, TAU); ctx.lineWidth = 3; ctx.strokeStyle = '#D9CDB4'; ctx.stroke();
  K.line(-84, -8, -84, 14, 5, '#9AA19A'); K.line(84, -8, 84, 14, 5, '#9AA19A');
  K.rect(-30, -58, 22, 34, '#DDEAE6', 3, 4);
  ctx.restore();
}
function vazo(K, x, y, k = 1) {
  const { ctx } = K; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  for (const [a, c] of [[-0.5, '#E2B13C'], [0, '#D9603F'], [0.5, '#E2B13C'], [-0.22, '#F4EFE4'], [0.25, '#D9603F']]) { K.line(0, -40, Math.sin(a) * 50, -40 - Math.cos(a) * 70, 4, '#4F8A63'); K.circ(Math.sin(a) * 50, -40 - Math.cos(a) * 70, 13, c, 3); }
  ctx.beginPath(); ctx.moveTo(-20, -44); ctx.lineTo(20, -44); ctx.quadraticCurveTo(30, -10, 16, 0); ctx.lineTo(-16, 0); ctx.quadraticCurveTo(-30, -10, -20, -44); ctx.closePath(); K.fs('#2F7F7A', LW * 0.6);
  ctx.restore();
}
function sandalyeOn(K, x, yUst, yAlt, k = 1, arka = false) {   // önden sandalye sırtı (arka: masanın ardında, yakın: masanın önünde)
  const w = 150 * k;
  K.rect(x - w / 2, yUst, 22 * k, yAlt - yUst, '#7A4E2E', LW * 0.7, 6);
  K.rect(x + w / 2 - 22 * k, yUst, 22 * k, yAlt - yUst, '#7A4E2E', LW * 0.7, 6);
  K.rect(x - w / 2 - 6 * k, yUst - 14 * k, w + 12 * k, 40 * k, '#8C5C36', LW * 0.7, 10);
  if (!arka) for (let i = 0; i < 2; i++) K.rect(x - w / 2 + 18 * k, yUst + (60 + i * 46) * k, w - 36 * k, 16 * k, '#8C5C36', LW * 0.6, 5);
}

// ═══════════════════════════ Mekân 1: ofis (ox 0) ═══════════════════════════
const OF = { zemin: 1500, masaUst: 1236, masaOn: 1960 };
const OFK = { necmi: [270, 225], defne: [540, 245], hikmet: [810, 250] };   // x, ölçek
const ofisKisi = (k, o = {}) => H.kisi(k, { x: OFK[k][0], y: OF.zemin, s: OFK[k][1], ...POZ.dur, ...o });
const OFIS_ISIK = { ...M.ISIK.gunduz };
function ofisArka(K, t) {
  K.rect(-900, 1500, 3000, 1200, OFIS_ISIK.zemin || '#B98E5E', 0, 0);
  M.oda(K, { x0: -900, x1: 2100, isik: OFIS_ISIK, duvar: 'cizgili', zemin: 'ahsap' });
  M.pencere(K, -120, 520, 330, 420, { isik: OFIS_ISIK, t, manzara: 'istanbul', marti: true });     // döngü 1: martı
  M.duvarSaati(K, 1040, 640, 54, 10.25 + t / 3600, t);                                            // döngü 2: saat
  // dosya dolabı ve pano (yazısız kâğıtlar), saksı
  K.rect(1060, 820, 260, 520, '#7E8A86', LW, 8); for (let i = 0; i < 3; i++) { K.rect(1080, 840 + i * 165, 220, 145, '#8E9A96', LW * 0.6, 6); K.rect(1160, 900 + i * 165, 60, 16, '#4A4F57', 0, 5); }
  K.rect(250, 560, 300, 210, '#C98E52', LW * 0.8, 6); K.rect(266, 576, 268, 178, '#E9D9B8', 0, 3);
  for (const [x, y, w, h, c] of [[284, 594, 90, 70, '#F4EFE4'], [392, 600, 120, 54, '#F2C6D0'], [300, 680, 110, 60, '#9FC9C2'], [430, 672, 80, 66, '#F4EFE4']]) { K.rect(x, y, w, h, c, 3, 3); K.circ(x + w / 2, y + 6, 6, PAL.coral, 0); }
}
function ofisMasa(K, t, { kutuMasada = false } = {}) {
  const { ctx } = K, ust = OF.masaUst, on = OF.masaOn;
  ctx.beginPath(); ctx.moveTo(-60, ust); ctx.lineTo(1140, ust); ctx.lineTo(1300, on); ctx.lineTo(-220, on); ctx.closePath(); K.fs('#A87A4E', LW);
  K.line(-60, ust + 14, 1140, ust + 14, 5, '#C49466');
  // masa üstü: çay bardakları (döngü 3: buhar), dosya, kalemlik, saksı
  const yk = y => lerp(1, 1.5, (y - ust) / (on - ust));
  for (const [x, y] of [[180, 1300], [905, 1300]]) cayBardagi(K, x, y, yk(y));
  H.buhar(K, 180, 1300 - 80, t, { k: 0.6, n: 2, periyot: 2.4, renk: '#FFFFFF' });
  H.buhar(K, 905, 1300 - 80, t + 1.1, { k: 0.6, n: 2, periyot: 2.6, renk: '#FFFFFF' });
  K.rect(980, 1330, 210, 150, '#F4EFE4', LW * 0.7, 6); K.rect(1000, 1350, 210, 150, '#E9E1CF', LW * 0.7, 6);
  K.rect(30, 1250, 70, 90, '#2F7F7A', LW * 0.7, 8); for (const [dx, c] of [[-14, PAL.coral], [4, PAL.mustard], [18, '#4E6E6B']]) K.line(65 + dx, 1250, 65 + dx * 1.4, 1200, 7, c);
  K.rect(-30, 1420, 300, 190, '#E2B13C', LW * 0.7, 8); K.line(-10, 1470, 250, 1470, 5, '#B8862C'); K.line(-10, 1520, 200, 1520, 5, '#B8862C');
  K.rect(560, 1480, 360, 220, '#4E6E6B', LW * 0.8, 10); K.rect(580, 1500, 320, 180, '#6E9A94', 0, 6);
  if (kutuMasada) sekerKutusu(K, [540, 1318], { alinan: 1 });
}

// ═══════════════════════════ Mekân 2: annenin salonu, bayramdan önce (ox 3000) ═══════════════════════════
const SX = 3000;
const SAL = { ust: 1250, on: 1690, x0: SX + 200, x1: SX + 780, acik: 60, anneX: SX + 890 };
const YER = [SX + 350, SX + 630];          // dört yer: arkada iki, önde iki, aynı x
const SAL_ISIK = { ...M.ISIK.gunduz, duvar: '#D9A06A', bant: '#C48A56' };
function salonArka(K, t) {
  K.rect(SX - 900, 1500, 3000, 1200, '#B98E5E', 0, 0);
  M.oda(K, { x0: SX - 900, x1: SX + 2100, isik: SAL_ISIK, duvar: 'duz', zemin: 'ahsap' });
  M.pencere(K, SX + 40, 520, 360, 430, { isik: SAL_ISIK, t, manzara: 'istanbul', marti: true });   // döngü 1
  K.rect(SX + 10, 500, 70, 480, '#F4EFE4', LW * 0.6, 8); K.rect(SX + 360, 500, 70, 480, '#F4EFE4', LW * 0.6, 8);
  M.duvarSaati(K, SX + 640, 640, 56, 11.75 + t / 3600, t);                                         // döngü 2
  // büfe + demlik (döngü 3: buhar), bayram flaması
  K.rect(SX + 860, 1040, 420, 300, '#8C5C36', LW, 8); K.rect(SX + 880, 1070, 180, 240, '#7A4E2E', LW * 0.6, 6); K.rect(SX + 1080, 1070, 180, 240, '#7A4E2E', LW * 0.6, 6);
  const { ctx } = K; ctx.save(); ctx.translate(SX + 1160, 1040);
  ctx.beginPath(); ctx.moveTo(-46, 0); ctx.quadraticCurveTo(-56, -70, 0, -78); ctx.quadraticCurveTo(56, -70, 46, 0); ctx.closePath(); K.fs('#C2412F', LW * 0.7);
  K.line(40, -46, 78, -70, 9, INK); K.rect(-18, -92, 36, 16, '#C2412F', LW * 0.6, 5); ctx.restore();
  H.buhar(K, SX + 1238, 960, t, { k: 0.7, n: 2, periyot: 2.4, renk: '#FFFFFF' });
  for (const [xa, xb, y0] of [[SX - 300, SX + 1500, 300]]) {
    const n = Math.round((xb - xa) / 70);
    ctx.beginPath(); for (let i = 0; i <= n; i++) { const u = i / n, x = lerp(xa, xb, u), y = y0 + 60 * Math.sin(Math.PI * u); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
    for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = lerp(xa, xb, u), y = y0 + 60 * Math.sin(Math.PI * u); ctx.beginPath(); ctx.moveTo(x - 26, y); ctx.lineTo(x + 26, y); ctx.lineTo(x, y + 56); ctx.closePath(); K.fs(['#D9603F', '#E2B13C', '#4F8A63', '#F4EFE4'][i % 4], 3); }
  }
  // arkadaki iki sandalye (masanın ardında)
  for (const x of YER) sandalyeOn(K, x, 1060, SAL.ust + 10, 1, true);
}
function salonMasa(K, t, { tabakKay = 0 } = {}) {
  const { ctx } = K, { ust, on, x0, x1, acik } = SAL;
  ctx.beginPath(); ctx.moveTo(x0, ust); ctx.lineTo(x1, ust); ctx.lineTo(x1 + acik, on); ctx.lineTo(x0 - acik, on); ctx.closePath(); K.fs('#F4EFE4', LW);
  for (let i = 1; i < 5; i++) K.line(x0 + i * (x1 - x0) / 5, ust + 6, x0 - acik + i * (x1 - x0 + 2 * acik) / 5, on - 6, 3, '#E6DDCB');
  K.rect(x0 - acik, on, x1 - x0 + 2 * acik, 80, '#ECE4D2', LW, 0);
  ctx.beginPath(); ctx.moveTo(x0 - acik, on + 80); for (let x = x0 - acik; x < x1 + acik; x += 50) ctx.arc(x + 25, on + 80, 25, Math.PI, 0, true); ctx.lineTo(x1 + acik, on); ctx.lineTo(x0 - acik, on); ctx.closePath(); K.fs('#ECE4D2', LW * 0.7);
  // dört boş tabak (arkada iki, önde iki), ortada vazo; yemek yok
  for (const x of YER) tabak(K, x + (x === YER[1] ? tabakKay : 0), ust + 70, 0.95);
  for (const x of YER) tabak(K, x, on - 90, 1.2);
  vazo(K, (x0 + x1) / 2, ust + 150, 1);
}
function salonOn(K) { for (const x of YER) sandalyeOn(K, x, SAL.on + 40, SAL.on + 420, 1.35, false); }

// ═══════════════════════════ Mekân 3: akrabaların evleri (aynı yerleşim, ayrı palet) ═══════════════════════════
const AX = i => 6000 + i * 2400;
const BAS = { x: 540, y: 880 };   // akrabanın baş merkezi (odanın yerel koordinatı) — dört planda aynı
const EV = [
  { duvar: '#E6C79A', bant: '#CFAE7E', koltuk: '#A8604E', cerceve: '#9FC9C2', manzara: 'istanbul' },
  { duvar: '#B9CFC4', bant: '#9DB7AA', koltuk: '#7A5E48', cerceve: '#E7C46A', manzara: 'istanbul' },
  { duvar: '#E8D3C0', bant: '#D2B9A2', koltuk: '#5E8A6A', cerceve: '#C98E52', manzara: 'istanbul' },
  { duvar: '#D7DCCB', bant: '#BEC4AF', koltuk: '#4E6A7A', cerceve: '#D9603F', manzara: 'istanbul' },
];
function evArka(K, i, t) {
  const ox = AX(i), e = EV[i], isik = { ...M.ISIK.gunduz, duvar: e.duvar, bant: e.bant };
  K.rect(ox - 900, 1500, 3000, 1200, '#B98E5E', 0, 0);
  M.oda(K, { x0: ox - 900, x1: ox + 2100, isik, duvar: 'duz', zemin: 'ahsap' });
  M.pencere(K, ox + 70, 600, 280, 380, { isik, t: t + i * 3.1, manzara: e.manzara, marti: true });   // döngü 1: martı
  M.duvarSaati(K, ox + 860, 640, 46, 15.5 + i * 0.75 + t / 3600, t);                                 // döngü 2: saat
  K.rect(ox + 760, 780, 200, 150, '#7A4E2E', LW * 0.7, 4); K.rect(ox + 774, 794, 172, 122, e.cerceve, 0, 2);
  K.line(ox + 790, 900, ox + 860, 820, 5, '#3E6A80'); K.line(ox + 860, 820, ox + 930, 900, 5, '#3E6A80');
  // raf + çay bardağı (döngü 3: buhar)
  K.rect(ox + 740, 1010, 260, 22, '#8C5C36', LW * 0.7, 4);
  cayBardagi(K, ox + 800, 1010, 0.9); H.buhar(K, ox + 800, 932, t + i * 0.6, { k: 0.5, n: 2, periyot: 2.4, renk: '#FFFFFF' });
  K.rect(ox + 880, 958, 70, 52, '#E2B13C', LW * 0.6, 6);
  // koltuk sırtı (karakterin arkasında)
  K.rect(ox + 180, 1170, 720, 330, e.koltuk, LW, 40); K.rect(ox + 200, 1190, 680, 60, H.mixHex(e.koltuk, '#FFFFFF', 0.15), 0, 24);
}
// Akrabanın kendi planı: aynı poz (telefon sağ kulakta), aynı jest zamanlaması. Konuşan yalnız o; ağız ses çizelgesinden.
function akrabaPlani(K, t, S, B, i) {
  const { tm } = S, key = AKRABA[i], ox = AX(i), id = SOZ_ID[i];
  evArka(K, i, t);
  const p = H.kisi(key, { x: 0, y: 1500, s: SA[key], expr: IF.emin, head: { tilt: 0, look: [0.05, 0.05] }, armL: { sh: 12, el: -14 }, armR: { sh: 16, el: -30 } });
  const h0 = H.eklem(key, p, 'head'); p.x += ox + BAS.x - h0[0]; p.y += BAS.y - h0[1];
  const a = tm.soz[i], b = tm.sozS[i];
  // söz biter bitmez kısa baş sallama (dördünde aynı), sol el göğse gelir ("ben")
  H.onayla(p, t, b + 0.12, 1, 0.42);
  const ben = pIn(t, a + 0.35, b + 0.15, 0.28);
  const O = { heads: B.heads, R: [kulak(key, p), 1, 'B'] };
  if (ben > 0.01) O.L = [kar(H.elYeri(key, p, 'L', 'asagi'), H.elYeri(key, p, 'L', 'gogus'), 0.85), ben, 'A'];
  const c = oyna(K, t, S.tlD, key, p, O);
  // telefon sağ elde, kulağa yaslı
  const hd = c.head, hR = c.handR, ang = Math.atan2(hd[0] + 0.42 * p.s - hR[0], -(hd[1] - hR[1])) * 0.6;
  telefon(K, [hR[0] + 2, hR[1] - 6], ang, p.s / 240);
  c.tut('R');
  if (ben > 0.3) c.tut('L');
  void id;
}

// ═══════════════════════════ build ═══════════════════════════
const kam = ([wx, wy], [sx, sy], z) => [z, Math.round(wx - (sx - 540) / z), Math.round(wy - (sy - 960) / z)];
export function build(ep, tl) {
  const T = e => H.at(tl, e), cd = T(ep.countdown), cd0 = cd - (ep.cdSure || 10);
  const tm = {
    cd, cd0, end: T('d6>') + 0.095, buldum: T('d3'), proof: T('d3>') + 0.05,
    d1: T('d1'), d1s: T('d1>'), d2: T('d2'), d2s: T('d2>'),
    soz: SOZ_ID.map(s => T(s)), sozS: SOZ_ID.map(s => T(s + '>')),
    dt: T('dt'), dts: T('dt>'), hk: T('hk'), kimse: T('hk:2'), hks: T('hk>'), dn: T('dn'), sofra: T('dn:2'), dns: T('dn>'), dq: T('dq'), dqs: T('dq>'),
  };
  const PLAN = 2.5;
  tm.kes = { salon: tm.d2 - 0.35, ev: tm.soz.map(x => x - 0.35), ofis: tm.soz[0] - 0.35 + 4 * PLAN, hik: tm.hk - 0.25, def: tm.dn - 0.3, sayac: cd0, sayac2: cd0 + 5 };
  tm.al = 0.3;                                     // kare 0'dan sonra Necmi kutudan şeker alır
  // Pano satırları
  const L = id => tl.lines.find(x => x.id === id);
  const R = SOZ_ID.map((id, i) => ({ id, ad: AD[i], dolgu: HAP[i][0], yazi: HAP[i][1], metin: SOZ[i], t0: L(id).t0, t1: L(id).t1 }));
  const ctx = document.createElement('canvas').getContext('2d');
  const P = [1, 2, 3, 4].map(n => panoDuzen(ctx, R.slice(0, n)));
  for (const p of P) for (const r of p.rows) if (r.lines.length > 1) console.error('pano satırı iki satıra taştı: ' + r.ad);
  // Kameralar
  const hd = (k, o) => H.eklem(k, ofisKisi(k, o), 'head');
  const DH = hd('defne'), HH = hd('hikmet');
  const KAM = {
    ofis: kam(DH, [505, 760], 1.12),
    ofis2: kam(DH, [505, 805], 1.12),
    hik: kam(HH, [520, 815], 1.3),
    def: kam(DH, [520, 815], 1.3),
    sayac: kam(DH, [505, 800], 1.12),
    ikili: kam([(DH[0] + HH[0]) / 2, (DH[1] + HH[1]) / 2], [505, 815], 1.24),
    salon: kam([SAL.x0 + 400, 1040], [505, 930], 0.98),
    ev: i => kam([AX(i) + BAS.x, BAS.y], [540, 770], 1.4),
  };
  const film = H.sahneler([
    { id: 'ofis0', t0: 0, ofis: true, cam: [[0, ...KAM.ofis], [tm.kes.salon - 0.1, KAM.ofis[0] * 1.03, KAM.ofis[1], KAM.ofis[2] - 6]] },
    { id: 'salon', t0: tm.kes.salon, kay: [-40, 0], cam: [[0, ...KAM.salon]] },
    ...[0, 1, 2, 3].map(i => ({ id: 'ev' + i, ev: i, pano: i, t0: tm.kes.ev[i], cam: [[0, ...KAM.ev(i)]] })),
    { id: 'ofis1', t0: tm.kes.ofis, ofis: true, pano: 3, kay: [40, 0], cam: [[0, ...KAM.ofis2]] },
    { id: 'hik', t0: tm.kes.hik, ofis: true, pano: 3, yakin: 'hikmet', cam: [[0, ...KAM.hik]] },
    { id: 'def', t0: tm.kes.def, ofis: true, pano: 3, yakin: 'defne', cam: [[0, ...KAM.def], [tm.dq - 0.1, KAM.def[0] * 1.02, KAM.def[1], KAM.def[2]]] },
    { id: 'sayac', t0: tm.kes.sayac, ofis: true, pano: 3, cam: [[0, ...KAM.sayac]] },
    { id: 'sayac2', t0: tm.kes.sayac2, ofis: true, pano: 3, goster: ['defne', 'hikmet'], cam: [[0, ...KAM.ikili]] },
    { id: 'buldum', t0: tm.buldum - 0.05, ofis: true, kisa: true, cam: [[0, ...KAM.hik]] },
    { id: 'son', t0: tm.end, cam: [[0, 1, 540, 960]] },
  ]);
  for (const w of film.kontrol()) if (!/zoom|aynı hedef|sert kesme sayısı/.test(w)) console.error('sahne uyarısı: ' + w);
  // Konuşan eşlemesi: ses Ahmet/Emel'den, sahnede yan karakter
  const KIM = { nr: NU, hy: HA, cm: CE, rs: RA };
  const tlD = { ...tl, lines: tl.lines.map(l => KIM[l.id] ? { ...l, who: KIM[l.id] } : l) };
  // Altyazı: sözler panoda yazılı (balon yok); öbür replikler balonda, kesmeden önce söner
  const kesL = film.kesmeler;
  const tlS = { ...tl, lines: tl.lines.filter(l => !KIM[l.id]).map(l => { const k = kesL.find(c => c > l.t0 + 0.1 && c < l.t1 + 0.35); return k ? { ...l, t1: Math.min(l.t1, k - 0.32) } : l; }) };
  return { tm, film, tlD, tlS, tlA: { ...tl, lines: [] }, P, KAM };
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
    if (id === 'sayac') itme(cam, clamp01((t - tm.kes.sayac) / 5), 0.07, 505, 800);
    if (id === 'hik' || id === 'def' || id === 'ofis1') itme(cam, clamp01(B.sc.lt / Math.max(1, B.sc.t1 - B.sc.t0)), 0.06, 505, 800);
    if (id === 'buldum') itme(cam, clamp01(B.sc.lt / 10), 0.12, 505, 800);
    if (id === 'sayac2') itme(cam, clamp01((t - tm.kes.sayac2) / 5), 0.07, 505, 800);
  },
  dunya(K, t, B) { sahne(K, t, S, B); },
  ekran(K, t, B) {
    const { tm } = S, sc = B.sc, id = sc.id;
    if (t < tm.proof) B.top = 300 + H.riddleCard(K, 70, 300, 940, ep.card, ep.num, { size: 54 });
    const P = sc.pano != null ? S.P[sc.pano] : null;
    if (P && t < tm.buldum - 0.05) panoCiz(K, t, P);
    // geri dönüş: saat rozeti geri sarar, hap; dönüşte ileri sarar
    H.saatRozet(K, t, tm.kes.salon, { x: 880, y: 1150, saat: 10.25, yon: -1 });
    H.zamanHapi(K, t, tm.kes.salon + 0.2, tm.kes.ev[0] - 0.25, 'BAYRAMDAN ÖNCE', { y: B.top + 66, saat: 11.75 });
    H.saatRozet(K, t, tm.kes.ofis, { x: 860, y: 850, saat: 15.5, yon: 1 });
    // akrabanın kim olduğu: dört planda aynı yer, aynı süre
    if (sc.ev != null) H.tag(K, t, sc.t0 + 0.22, sc.t1 - 0.22, [250, B.top + 72], YAKIN[sc.ev], HAP[sc.ev][0], PAL.paper, 46);
    sayac(K, t, tm.cd, B.top + 64, ep.cdSure || 10);
    if (t < tm.end) {
      const y = P ? B.top + 18 : 1300;
      H.altyazi(K, S.tlS, t, B.cam, B.heads, { y, kuyruksuz: id === 'salon' });
    }
    if (globalThis.__dbg) H.guvenliAlan(K);
  },
});

function sahne(K, t, S, B) {
  const id = B.sc.id;
  if (B.sc.ofis) ofisSahne(K, t, S, B);
  else if (id === 'salon') salonSahne(K, t, S, B);
  else if (B.sc.ev != null) akrabaPlani(K, t, S, B, B.sc.ev);
}

// ——— Ofis: Necmi (sol), Defne (orta), Hikmet (sağ) ———
function ofisSahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id, tl = S.tlD;
  ofisArka(K, t);
  const ilk = id === 'ofis0';
  const sayacta = id === 'sayac' || id === 'sayac2';
  const goster = k => B.sc.goster ? B.sc.goster.includes(k) : (!B.sc.yakin || B.sc.yakin === k);
  const HD = { necmi: H.eklem('necmi', ofisKisi('necmi'), 'head'), defne: H.eklem('defne', ofisKisi('defne'), 'head'), hikmet: H.eklem('hikmet', ofisKisi('hikmet'), 'head') };
  const bak = (k, q) => { const h = HD[k]; return [Math.max(-0.75, Math.min(0.75, (q[0] - h[0]) / 380)), Math.max(-0.3, Math.min(0.4, (q[1] - h[1]) / 420))]; };
  const konusan = [['defne', tm.d1, tm.d1s], ['defne', tm.dt, tm.dts], ['hikmet', tm.hk, tm.hks], ['defne', tm.dn, tm.dns], ['defne', tm.dq, tm.dqs]].find(([, a, b]) => t >= a - 0.15 && t < b + 0.35);
  const kim = konusan ? konusan[0] : 'defne';
  // ——— Defne: kare 0'da şeker kutusunu iki eliyle tutar (Necmi'ye uzatır); dönüşte kutu masada ———
  const dp = ofisKisi('defne', { expr: IF.sevimli, head: { tilt: 0, look: [0, 0.06] } });
  const dO = { heads };
  const kutu = [540 - 70 * W(t, tm.al - 0.1, 0.3) * (1 - W(t, tm.al + 1.3, 0.35)), 1250];
  if (ilk) { dO.L = [[kutu[0] - 82, kutu[1] - 40], 1, 'A']; dO.R = [[kutu[0] + 82, kutu[1] - 40], 1, 'A']; dp.head.look = t < tm.al + 1.2 ? bak('defne', HD.necmi) : [0.02, 0.06]; }
  if (konusan && konusan[0] !== 'defne') { dp.head.look = bak('defne', HD[konusan[0]]); dp.expr = IF.notr; }
  if (konusan && konusan[0] === 'defne' && !ilk) {
    dp.expr = IF.emin;
    const g = pIn(t, konusan[1] - 0.05, konusan[2] + 0.25, 0.3);
    if (konusan[1] === tm.dn) {   // "Gelen oldu": işaret parmağı kalkar
      if (g > 0.01) dO.R = [H.elYeri('defne', dp, 'R', 'yukari'), g, 'B'];
    } else if (konusan[1] === tm.dq) {   // "Sizce": iki avuç izleyiciye açılır
      dp.head.look = [0.0, 0.08];
      if (g > 0.01) { const y = dp.y - 1.25 * dp.s; dO.L = [[dp.x - 0.62 * dp.s, y], g, 'B']; dO.R = [[dp.x + 0.62 * dp.s, y], g, 'B']; }
    } else if (g > 0.01) dO.R = [kar(H.elYeri('defne', dp, 'R', 'gogus'), H.elYeri('defne', dp, 'R', 'yan'), 0.6), g, 'B'];
  }
  if (id === 'hik' || (konusan && konusan[0] === 'hikmet')) dp.expr = t > tm.hks - 0.1 ? IF.itiraz : IF.notr;
  if (sayacta) { const u = t - tm.cd0; dp.expr = IF.dusun; dp.head.look = [-0.2 + 0.2 * Math.sin(TAU * u / 3.9), 0.12]; }
  if (id === 'buldum') { dp.head.look = bak('defne', HD.hikmet); dp.expr = IF.merak; }
  // ——— Necmi: 0,3 sn'de kutudan şeker alır, ağzına götürür; dinler ———
  const np = ofisKisi('necmi', { expr: IF.sirit, head: { tilt: 0, look: bak('necmi', HD.defne) } });
  const nO = { heads };
  let sekerYer = null;
  if (ilk) {
    const uz = pIn(t, tm.al, tm.al + 0.9, 0.3, 0.4);
    const al = [kutu[0] - 18 + 70 * 0, kutu[1] - 66];
    const geri = H.elYeri('necmi', np, 'R', 'gogus');
    if (t < tm.al + 0.6) { nO.R = [[kutu[0] + 44 - 72 - 18, kutu[1] - 70], W(t, tm.al, 0.28), 'A']; if (t > tm.al + 0.28) sekerYer = 'el'; }
    else { nO.R = [kar([kutu[0] + 44 - 72 - 18, kutu[1] - 70], geri, W(t, tm.al + 0.6, 0.4)), 1, 'A']; sekerYer = t < tm.d1s ? 'el' : null; }
    void uz; void al;
    if (t > tm.al + 1.0) np.head.look = bak('necmi', HD.defne);
  }
  if (konusan && konusan[0] === 'hikmet') np.head.look = bak('necmi', HD.hikmet);
  if (t > tm.hks - 0.2 && t < tm.dn + 0.6) np.expr = IF.gulus;   // Hikmet'in şakasına güler (ağız kapalı)
  if (sayacta) { const u = t - tm.cd0; np.expr = IF.dusun; np.head.look = [0.25 * Math.sin(TAU * u / 4.4 + 1), 0.1]; const ce = pIn(t, tm.cd0 + 0.6, tm.cd0 + 4.2, 0.4); if (ce > 0) np.armR = { sh: lerp(16, 18, ce), el: lerp(-30, -168, ce) }; }
  // ——— Hikmet: çay bardağı elinde; "kimse"de sol avuç yukarı açılır ———
  const hp = ofisKisi('hikmet', { expr: IF.sevimli, head: { tilt: 0, look: bak('hikmet', HD.defne) } });
  const hO = { heads };
  if (konusan && konusan[0] === 'hikmet') {
    hp.expr = IF.sirit; hp.head.look = bak('hikmet', HD.defne);
    const g = pIn(t, tm.hk - 0.05, tm.hks + 0.25, 0.3);
    if (g > 0.01) hO.L = [kar(H.elYeri('hikmet', hp, 'L', 'gogus'), H.elYeri('hikmet', hp, 'L', 'yan'), 0.7), g, 'B'];
  }
  if (t > tm.hks && t < tm.dns + 0.3) hp.expr = IF.merak;
  if (sayacta) { const u = t - tm.cd0; hp.expr = IF.dusun; hp.head.look = [0.18 * Math.sin(TAU * u / 5 + 2), 0.14]; const ce = pIn(t, tm.cd0 + 2.6, tm.cd0 + 6.8, 0.4); if (ce > 0) hp.armL = { sh: lerp(12, 22, ce), el: lerp(-10, -150, ce) }; }
  if (id === 'buldum') { hp.expr = IF.gulus; hp.y -= H.buldumHop(t, tm.buldum, 50); }
  // çizim: karakterler → masa → eller (masada tutulan şeyler)
  let d = null, n = null, h = null;
  if (goster('necmi')) n = oyna(K, t, tl, 'necmi', np, nO);
  if (goster('hikmet')) h = oyna(K, t, tl, 'hikmet', hp, hO);
  if (goster('defne')) d = oyna(K, t, tl, 'defne', dp, dO);
  ofisMasa(K, t, { kutuMasada: !ilk });
  if (ilk) { sekerKutusu(K, [kutu[0], kutu[1] + 50], { alinan: t > tm.al + 0.28 ? 1 : 0 }); if (d) { d.tut('L'); d.tut('R'); } }
  if (n && sekerYer === 'el') { seker(K, [n.handR[0], n.handR[1] - 8], 1); n.tut('R'); }
  if (d && dO.R && konusan && konusan[1] === tm.dn) d.isaret('R', [d.handR[0] + 2, d.handR[1] - 60]);
  if (h && id === 'buldum') H.buldumIsin(K, t, tm.buldum, H.eklem('hikmet', hp, 'head'), { son: tm.proof, k: hp.s / 245 });
  void kim;
}

// ——— Annenin salonu: bayramdan önce, telefonda (salon) · sayaçta tabakları düzeltir (sayac2) ———
function salonSahne(K, t, S, B) {
  const { tm } = S, { heads } = B, id = B.sc.id;
  salonArka(K, t);
  const ap = H.kisi(AN, { x: SAL.anneX, y: 1500, s: 238, expr: IF.sevimli, head: { tilt: 0, look: [-0.1, 0.05] }, armL: { sh: 12, el: -14 }, armR: { sh: 16, el: -30 } });
  const aO = { heads, sessiz: true };
  let tel = false, kay = 0;
  if (id === 'salon') {
    aO.R = [kulak(AN, ap), 1, 'B']; tel = true;
    H.onayla(ap, t, tm.d2 + 0.5, 1, 0.42); H.onayla(ap, t, tm.d2 + 1.7, 1, 0.42);
    ap.head.look = [-0.35, 0.18];            // sofraya bakar
  } else {
    // sayaç: önce saate bakar, sonra arka sağdaki tabağı düzeltir (dört tabak da aynı; hiçbirine işaret yok)
    const u = t - tm.kes.sayac2;
    ap.head.look = u < 1.6 ? [-0.55, -0.32] : [-0.45, 0.3];
    const uz = pIn(t, tm.kes.sayac2 + 1.8, tm.kes.sayac2 + 3.6, 0.3, 0.35);
    if (uz > 0.01) aO.R = [[YER[1] + 66, SAL.ust + 60], uz, 'A'];
    kay = -14 * W(t, tm.kes.sayac2 + 2.3, 0.4);
    if (u > 3.8) ap.head.look = [-0.2 + 0.15 * Math.sin(TAU * (u - 3.8) / 2.6), 0.1];
  }
  // anne masanın ardında (sağ uçta): önce anne, sonra masa
  const a = oyna(K, t, null, AN, ap, aO);
  if (tel) { const hd = a.head, hR = a.handR, ang = Math.atan2(hd[0] + 0.42 * ap.s - hR[0], -(hd[1] - hR[1])) * 0.6; telefon(K, [hR[0] + 2, hR[1] - 6], ang, ap.s / 240); a.tut('R'); }
  salonMasa(K, t, { tabakKay: kay });
  if (aO.R && aO.R[1] > 0.3) a.tut('R');
  salonOn(K);
}
