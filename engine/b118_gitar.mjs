// Bölüm 118 · Akşam pratiği: kapının arkasından gelen ACEMİ GİTAR sesi (ses.mjs'e dokunmadan, bölüme özel son miks).
// Önce tools/ses.mjs'i çalıştırır (replikler + müzik yatağı + efektler → mix.wav), sonra iki gitar bölümünü ekler ve
// miksi ses.mjs'in seviye zinciriyle yeniden −14 LUFS / true peak ≤ −1 dBTP'ye getirir. Her çalıştırmada baştan kurulur.
//   node engine/b118_gitar.mjs   → assets/voice/118-aksam-pratigi/mix.wav, out/ses_118-aksam-pratigi.mp3
// Gitar: Karplus-Strong tel sentezi, tohumlu gürültü (mulberry32) → deterministik. Telif müzik yok; akorlar kanalın
// Re majörüyle aynı tonalitede (G, D, Em, A). "Acemi" duygusu yalnız çalıştan gelir: düzensiz aralıklar, duraksama,
// cızırtılı (tam basılmamış) bir akor, baştan alma. Ses kalitesi oynanmaz (telefon süzgeci, bant daraltma yok).
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import ffmpegPath from 'ffmpeg-static';
import { mulberry32 } from './core.js';
import { timeline, at } from './zaman.js';

const ID = '118-aksam-pratigi', SR = 48000;
const r0 = spawnSync(process.execPath, ['tools/ses.mjs', `bolumler/${ID}.json`], { encoding: 'utf8' });
if (r0.status) { console.error(r0.stderr); process.exit(1); }
const ep = JSON.parse(fs.readFileSync(`bolumler/${ID}.json`, 'utf8'));
const vdir = path.join('assets', 'voice', ID);
const tl = timeline(ep, JSON.parse(fs.readFileSync(path.join(vdir, 'words.json'), 'utf8')));
const T = e => at(tl, e);

const wav = path.join(vdir, 'mix.wav');
const dec = spawnSync(ffmpegPath, ['-v', 'error', '-i', wav, '-f', 'f32le', '-ac', '2', '-ar', String(SR), '-'], { maxBuffer: 1 << 29 });
const X = new Float32Array(dec.stdout.buffer.slice(dec.stdout.byteOffset, dec.stdout.byteOffset + dec.stdout.length));
const N = X.length / 2;
const G = new Float32Array(N);   // gitar (mono, hafif sağa)

const rnd = mulberry32(118 * 7919 + 5), noise = () => rnd() * 2 - 1;
const NOTE = m => 440 * Math.pow(2, (m - 69) / 12);
// tek tel: Karplus-Strong; sus: tam basılmamış tel (kısa sönüm + vızıltı)
function tel(t0, midi, amp, len = 2.2, sus = false) {
  const f = NOTE(midi), P = Math.max(2, Math.round(SR / f)), buf = new Float32Array(P);
  let lp = 0; for (let i = 0; i < P; i++) { lp += 0.6 * (noise() - lp); buf[i] = lp; }
  const n0 = Math.round(t0 * SR), L = Math.round((sus ? 0.35 : len) * SR), k = sus ? 0.47 : 0.4994;
  for (let n = 0, i = 0; n < L; n++, i = (i + 1) % P) {
    const nx = buf[(i + 1) % P]; buf[i] = k * (buf[i] + nx);
    let v = buf[i] * amp * Math.min(1, (L - n) / (0.06 * SR));
    if (sus) v += noise() * 0.12 * amp * Math.exp(-n / SR * 18);
    if (n0 + n >= 0 && n0 + n < N) G[n0 + n] += v;
  }
}
const AKOR = {
  G: [43, 47, 50, 55, 59, 67], D: [50, 57, 62, 66], Em: [40, 47, 52, 55, 59, 64], A: [45, 52, 57, 61, 64],
};
// tıngırtı: aşağı vuruş, teller 22–30 ms arayla (acemi: yavaş ve eşit değil)
function vur(t0, ad, amp = 0.5, { sus = -1, yukari = false } = {}) {
  const ts = yukari ? [...AKOR[ad]].reverse() : AKOR[ad];
  ts.forEach((m, i) => tel(t0 + i * (0.022 + 0.008 * (i % 2)), m, amp * (yukari ? 0.6 : 1) * (1 - i * 0.04), 2.2, i === sus));
}
const tek = (t0, ad, i, amp = 0.55) => tel(t0, AKOR[ad][i], amp);

// Akşam 1 (kapı kapandıktan sonra, geri dönüşe kadar): G – G – D … duraksama … D – Em (cızırtılı) – baştan
function aksam1(a) {
  vur(a, 'G'); vur(a + 0.66, 'G', 0.42); vur(a + 1.42, 'D');
  vur(a + 2.55, 'D', 0.45); vur(a + 3.2, 'Em', 0.5, { sus: 2 });
  vur(a + 4.3, 'G'); vur(a + 4.95, 'G', 0.4, { yukari: true }); vur(a + 5.6, 'D', 0.5);
}
// Akşam 2 (başka bir parça denemesi): Em tek tek → A (bir tel vızıltılı) → Em … G – D
function aksam2(a) {
  [0, 1, 2, 3, 4].forEach((i, k) => tek(a + k * 0.34, 'Em', i + 1, 0.5));
  vur(a + 1.95, 'A', 0.5, { sus: 3 }); vur(a + 2.9, 'A', 0.45);
  vur(a + 3.9, 'Em'); vur(a + 4.55, 'Em', 0.4, { yukari: true });
  vur(a + 5.5, 'G'); vur(a + 6.3, 'D', 0.48); vur(a + 7.2, 'D', 0.42);
}
const B1 = [T('e1>') + 0.55, T('h2') - 0.2], B2 = [T('h4') - 0.95, T('h5:1') - 0.02];
aksam1(B1[0]); aksam2(B2[0]);

// bölümlerin dışında susar (kapı açılınca / geri dönüş kesmesinde 0,12 sn'de)
const kapi = t => { for (const [a, b] of [B1, B2]) if (t >= a - 0.01 && t <= b) return Math.min(1, (b - t) / 0.12); return 0; };
// konuşma sırasında gitar kısılır (×0,4 ≈ −8 dB), aralarda öne çıkar
const kon = t => tl.lines.some(l => t >= l.t0 - 0.08 && t <= l.t1 + 0.05);
let g = 1, lp = 0; const aG = 1 - Math.exp(-1 / (0.12 * SR)), aL = 1 - Math.exp(-2 * Math.PI * 3800 / SR);
// seviye: miksin konuşma RMS'ine göre (aralarda konuşmanın −4 dB'i; altında yaklaşık −12 dB)
let sv = 0, nv = 0; for (const l of tl.lines) for (let n = Math.round(l.t0 * SR); n < Math.round(l.t1 * SR) && n < N; n++) { sv += X[2 * n] ** 2; nv++; }
let sg = 0, ng = 0; for (let n = 0; n < N; n++) if (G[n]) { sg += G[n] ** 2; ng++; }
const kaz = Math.sqrt(sv / nv) / Math.sqrt(sg / ng) * Math.pow(10, -4 / 20);
for (let n = 0; n < N; n++) {
  const t = n / SR, hedef = kon(t) ? 0.4 : 1; g += aG * (hedef - g);
  lp += aL * (G[n] - lp);   // kapının arkası: 3,8 kHz'in üstü yumuşar (oda sesi; bant daraltma değil)
  const v = lp * kaz * g * kapi(t);
  X[2 * n] += v * 0.9; X[2 * n + 1] += v;
}

// seviye zinciri (ses.mjs ile aynı): ölç → sabit kazanç → iki aşamalı sınırlayıcı → bitmiş dosyada yeniden ölç
const raw = Buffer.from(X.buffer);
const loud = (args, input) => {
  const r = spawnSync(ffmpegPath, [...args, '-af', 'ebur128=peak=true', '-f', 'null', '-'], { input, maxBuffer: 1 << 29 });
  const s = r.stderr.toString(), S = s.slice(s.lastIndexOf('Summary'));
  return { I: Number(/I:\s+(-?[\d.]+) LUFS/.exec(S)[1]), TP: Number(/Peak:\s+(-?[\d.]+) dBFS/.exec(S)[1]) };
};
const IN = ['-v', 'info', '-f', 'f32le', '-ar', String(SR), '-ac', '2', '-i', '-'];
const m0 = loud(IN, raw), gain = -14 - m0.I;
const chain = `volume=${gain.toFixed(2)}dB,alimiter=limit=0.82:attack=2:release=60:level=false,alimiter=limit=0.84:attack=1:release=40:level=false`;
let r = spawnSync(ffmpegPath, ['-v', 'error', '-f', 'f32le', '-ar', String(SR), '-ac', '2', '-i', '-', '-af', chain, '-y', wav], { input: raw, maxBuffer: 1 << 29 });
if (r.status) throw new Error(r.stderr.toString());
const mp3 = path.join('out', `ses_${ID}.mp3`);
r = spawnSync(ffmpegPath, ['-v', 'error', '-i', wav, '-c:a', 'libmp3lame', '-b:a', '256k', '-y', mp3]);
if (r.status) throw new Error(r.stderr.toString());
const m1 = loud(['-v', 'info', '-i', mp3]);
console.log(r0.stdout.split('\n')[0]);
console.log(`gitar: akşam 1 ${B1.map(v => v.toFixed(2)).join('–')} sn, akşam 2 ${B2.map(v => v.toFixed(2)).join('–')} sn · son miks ${m1.I} LUFS, tepe ${m1.TP} dBFS`);
