// Cevapsız sürüm (20 Kas 2026, kullanıcı: "artık cevapları verme"): bitmiş videoyu "Buldum!"dan hemen önce keser,
// sona aynı videonun takip kartını ekler. Yeniden render gerekmez. Asıl dosya out/bolum_<id>_cevapli.mp4 olarak saklanır.
//   node tools/cevapsiz.mjs 047-bardaklar [051-kimin-sayisi …]
//   --ipucusuz (1 Ara 2026, kullanıcı: "sondaki ipuçları çok şey ele veriyor"): sözlü ipucu (n1) "Buldum!"dan önceyse
//   film ipucu satırından hemen önce kesilir; video sayaç biter bitmez takip kartına geçer. İpucu yorumda verilir.
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import ff from 'ffmpeg-static';

const IPUCUSUZ = process.argv.includes('--ipucusuz');
for (const id of process.argv.slice(2).filter(a => !a.startsWith('--'))) {
  const tl = JSON.parse(fs.readFileSync(`assets/voice/${id}/timeline.json`, 'utf8'));
  const ep = JSON.parse(fs.readFileSync(`bolumler/${id}.json`, 'utf8'));
  const d3 = tl.lines.find(l => l.id === 'd3');
  const son = tl.lines[tl.lines.length - 1];
  const n1 = tl.lines.find(l => l.id === 'n1');
  const ipucuKes = IPUCUSUZ && n1 && n1.t0 < d3.t0;
  const tc = +((ipucuKes ? n1.t0 : d3.t0) - 0.12).toFixed(3);   // "Buldum!" (ya da ipucu) sesinden hemen önce
  const te = +(son.t1 + 0.1).toFixed(3);            // takip kartının başladığı an (son repliğin bitişi + 0,1)
  const src = `out/bolum_${id}_cevapli.mp4`, dst = `out/bolum_${id}.mp4`;
  // (26 Kas) out/bolum_<id>.mp4 kesilmemiş tam render ise (süresi zaman çizelgesiyle aynı) o yeni render'dır:
  // eski _cevapli dosyasının yerine geçer. Eskiden _cevapli varsa yeni render yok sayılıp eski film kesiliyordu.
  const sureOf = p => { const m = /Duration: (\d+):(\d+):([\d.]+)/.exec(spawnSync(ff, ['-hide_banner', '-i', p], { encoding: 'utf8' }).stderr); return m ? +m[1] * 3600 + +m[2] * 60 + +m[3] : NaN; };
  if (!fs.existsSync(src) || Math.abs(sureOf(dst) - tl.duration) < 0.3) fs.copyFileSync(dst, src);
  else if (fs.statSync(dst).mtimeMs > fs.statSync(src).mtimeMs + 1000 && Math.abs(sureOf(dst) - tl.duration) >= 0.3) console.log(`${id}: out/bolum dosyası zaten kesilmiş görünüyor; _cevapli kullanılıyor`);
  const f = `[0:v]trim=0:${tc},setpts=PTS-STARTPTS[v0];[0:v]trim=start=${te},setpts=PTS-STARTPTS[v1];` +
    `[0:a]atrim=0:${tc},asetpts=PTS-STARTPTS,afade=t=out:st=${(tc - 0.3).toFixed(3)}:d=0.3[a0];` +
    `[0:a]atrim=start=${te},asetpts=PTS-STARTPTS,afade=t=in:d=0.2[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]`;
  const r = spawnSync(ff, ['-v', 'error', '-y', '-i', src, '-filter_complex', f, '-map', '[v]', '-map', '[a]',
    '-c:v', 'libx264', '-crf', '18', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', dst], { encoding: 'utf8' });
  if (r.status !== 0) { console.error(id, r.stderr); process.exitCode = 1; continue; }
  // açıklama: "cevap videonun sonunda" türü cümleler çıkar
  ep.caption = ep.caption.replace(/\s*(Cevap|Cevabı) videonun sonunda\.?/g, '').replace(/\n{3,}/g, '\n\n').trim();
  ep.cevapsiz = { kesim: tc, kart: te, tarih: '2026-11-20', ...(ipucuKes ? { ipucusuz: true } : {}) };
  fs.writeFileSync(`bolumler/${id}.json`, JSON.stringify(ep, null, 1) + '\n');
  console.log(`${id}: ${tc} sn'de kesildi${ipucuKes ? ' (ipucundan önce)' : ''}, takip kartı ${te} sn'den; yeni süre ≈ ${(tc + (tl.duration - te)).toFixed(1)} sn`);
}
