// Bölüm 120 · Bir koyun eksik: sürü ağıla girerken GENEL ORTAM MELEMESİ (ses.mjs'e dokunmadan, bölüme özel son miks).
// Önce tools/ses.mjs'i çalıştırır (replikler + müzik yatağı → mix.wav), sonra sürü girişine kalabalık bir meleme dokusu
// ekler ve miksi ses.mjs'in seviye zinciriyle yeniden −14 LUFS / true peak ≤ −1 dBTP'ye getirir. Her çalıştırmada baştan kurulur.
//   node engine/b120_ses.mjs   → assets/voice/120-bir-koyun-eksik/mix.wav, out/ses_120-bir-koyun-eksik.mp3
// GÖSTERME (ses dahil): meleme yalnız sürü girişinde (h5 kesmesi → h6 ortası) duyulur, kalabalık ve eşittir; yoğunluk
// sonuna kadar sabit kalır, yalnız seviye müziğin altına iner. Hiçbir an tek, ayrık bir meleme öne çıkmaz; yarım saat
// sonrası sahnede hiç meleme yok.
// Sentez: harmonikli kaynak + titreme (AM 18–28 Hz) + iki formant (biquad) + uzaklık (alçak geçiren, kısa yankı).
// Tohumlu gürültü (mulberry32) → deterministik. Telif ses yok.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import ffmpegPath from 'ffmpeg-static';
import { mulberry32 } from './core.js';
import { timeline, at } from './zaman.js';

const ID = '120-bir-koyun-eksik', SR = 48000;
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
const GL = new Float32Array(N), GR = new Float32Array(N);

const rnd = mulberry32(120 * 7919 + 11), noise = () => rnd() * 2 - 1;
// biquad bant geçiren (RBJ, sabit tepe kazancı 0 dB)
function bp(f, q) {
  const w = 2 * Math.PI * f / SR, al = Math.sin(w) / (2 * q), a0 = 1 + al;
  return { b0: al / a0, b2: -al / a0, a1: -2 * Math.cos(w) / a0, a2: (1 - al) / a0, x1: 0, x2: 0, y1: 0, y2: 0 };
}
const run = (f, x) => { const y = f.b0 * x + f.b2 * f.x2 - f.a1 * f.y1 - f.a2 * f.y2; f.x2 = f.x1; f.x1 = x; f.y2 = f.y1; f.y1 = y; return y; };

// tek meleme: f0 (Hz), süre (sn), kuzu mu; pan −1..1
function mele(t0, f0, dur, kuzu, amp, pan) {
  const n0 = Math.round(t0 * SR), L = Math.round(dur * SR);
  const F1 = bp(kuzu ? 900 : 700, 4), F2 = bp(kuzu ? 2300 : 1850, 6), F3 = bp(kuzu ? 3300 : 2800, 8);
  const am = 18 + rnd() * 10, amD = 0.45 + rnd() * 0.25, jit = 0.004 + rnd() * 0.006;
  let ph = 0, amPh = rnd() * 6.28;
  const H = Math.min(24, Math.floor(5000 / (f0 * 1.15)));
  const gL = Math.sqrt((1 - pan) / 2), gR = Math.sqrt((1 + pan) / 2);
  for (let n = 0; n < L; n++) {
    const u = n / L;
    // perde eğrisi: hızlı çıkış, hafif düşüş; küçük titreşim
    const f = f0 * (1 + 0.12 * Math.min(1, u / 0.12) - 0.16 * u) * (1 + jit * noise());
    ph += 2 * Math.PI * f / SR; if (ph > 1e4) ph -= 2 * Math.PI * 1000;
    let s = 0; for (let k = 1; k <= H; k++) s += Math.sin(k * ph) / k;
    amPh += 2 * Math.PI * am / SR;
    const trem = 1 - amD * (0.5 + 0.5 * Math.sin(amPh));
    // zarf: "m" girişi (ilk 70 ms kısık), yumuşak çıkış
    const env = Math.min(1, u / 0.09) * Math.min(1, (1 - u) / 0.25) * (0.35 + 0.65 * Math.min(1, u / 0.18));
    const v = (run(F1, s) * 1.0 + run(F2, s) * 0.55 + run(F3, s) * 0.2 + 0.02 * noise()) * trem * env * amp;
    const i = n0 + n; if (i >= 0 && i < N) { GL[i] += v * gL; GR[i] += v * gR; }
  }
}

// Sürü girişi: h5 kesmesinden (kamera akşama kesilir) h6'nın ortasına kadar. Yoğunluk sabit (saniyede ~7 meleme, üst üste);
// seviye zarfı: 0,3 sn giriş, h5 sonuna kadar dolu, sonra müziğin altına iner (≈ 2,6 sn).
const A = T('h5') - 0.45, Bdolu = T('h5>') - 0.2, B = T('h6') + 1.9;
const yogun = 7.2;
for (let tt = A - 0.6; tt < B; ) {
  const kuzu = rnd() < 0.45;
  const f0 = kuzu ? 380 + rnd() * 170 : 170 + rnd() * 110;
  const dur = kuzu ? 0.55 + rnd() * 0.45 : 0.7 + rnd() * 0.5;
  const amp = 0.55 + rnd() * 0.45 * (0.6);          // genlikler dar aralıkta: hiçbiri öne çıkmaz
  mele(tt, f0, dur, kuzu, amp, rnd() * 1.6 - 0.8);
  tt += (0.4 + rnd() * 1.2) / yogun;
}
const zarf = t => {
  if (t < A || t > B) return 0;
  const gir = Math.min(1, (t - A) / 0.3);
  const cik = t < Bdolu ? 1 : Math.pow(1 - (t - Bdolu) / (B - Bdolu), 2);
  return gir * cik;
};
// uzaklık: 3,2 kHz alçak geçiren + kısa açık hava yankısı (iki geri besleme gecikmesi)
const aL = 1 - Math.exp(-2 * Math.PI * 3200 / SR);
let lpL = 0, lpR = 0;
const D1 = Math.round(0.067 * SR), D2 = Math.round(0.113 * SR);
const YL = new Float32Array(N), YR = new Float32Array(N);
for (let n = 0; n < N; n++) {
  lpL += aL * (GL[n] - lpL); lpR += aL * (GR[n] - lpR);
  YL[n] = lpL + (n >= D1 ? 0.28 * YR[n - D1] : 0) + (n >= D2 ? 0.18 * YL[n - D2] : 0);
  YR[n] = lpR + (n >= D1 ? 0.28 * YL[n - D1] : 0) + (n >= D2 ? 0.18 * YR[n - D2] : 0);
}
// konuşma sırasında kısılır (×0,45 ≈ −7 dB), aralarda biraz öne çıkar
const kon = t => tl.lines.some(l => t >= l.t0 - 0.08 && t <= l.t1 + 0.05);
let sv = 0, nv = 0; for (const l of tl.lines) for (let n = Math.round(l.t0 * SR); n < Math.round(l.t1 * SR) && n < N; n++) { sv += X[2 * n] ** 2; nv++; }
let sg = 0, ng = 0; for (let n = Math.round(A * SR); n < Math.round(Bdolu * SR); n++) { sg += YL[n] ** 2; ng++; }
const kaz = Math.sqrt(sv / nv) / Math.sqrt(sg / ng) * Math.pow(10, -4 / 20);
let g = 1; const aG = 1 - Math.exp(-1 / (0.12 * SR));
for (let n = 0; n < N; n++) {
  const t = n / SR, hedef = kon(t) ? 0.45 : 1; g += aG * (hedef - g);
  const z = zarf(t) * kaz * g;
  X[2 * n] += YL[n] * z; X[2 * n + 1] += YR[n] * z;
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
console.log(`meleme: ${A.toFixed(2)}–${B.toFixed(2)} sn (dolu ${Bdolu.toFixed(2)}'e kadar) · son miks ${m1.I} LUFS, tepe ${m1.TP} dBFS`);
