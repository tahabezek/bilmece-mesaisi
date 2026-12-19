// Elle (--simdi) kurulan Reels'in YouTube Shorts kopyasını kurar ve deftere işler.
// Kullanım: node tools/yt_kopya.mjs <yuva-anahtarı, ör. 2026-12-21T17:00Z>
import fs from 'node:fs';
import { createShort, postsBetween } from './buffer.mjs';
const cfg = JSON.parse(fs.readFileSync('config.json', 'utf8')), L = JSON.parse(fs.readFileSync('state/ledger.json', 'utf8'));
for (const k of process.argv.slice(2)) {
  const slot = L.slots[k];
  if (!slot || slot.status !== 'scheduled' || slot.yt?.postId) { console.log('atlandı', k, slot ? slot.status : 'yuva yok'); continue; }
  const due = new Date(slot.dueAt).getTime();
  const yt = await postsBetween(cfg.organizationId, cfg.youtube.channelId, new Date(due - 2 * 3600e3).toISOString(), new Date(due + 2 * 3600e3).toISOString());
  const canli = yt.filter(p => ['scheduled', 'sending', 'sent'].includes(p.status));
  if (canli.length) { console.log('YouTube yuvası dolu', k); continue; }
  const ep = JSON.parse(fs.readFileSync(`bolumler/${slot.episode}.json`, 'utf8'));
  const title = (ep.card || []).join(' ').replace(/\s+/g, ' ').trim().slice(0, 80) + ' | Bilmece Mesaisi';
  const text = [ep.caption, (ep.hashtags || []).join(' ')].filter(Boolean).join('\n\n');
  const post = await createShort({ cfgYt: cfg.youtube, title, text, videoUrl: cfg.mediaBaseUrl + slot.media, dueAtISO: slot.dueAt });
  slot.yt = { postId: post.id, status: 'scheduled', dueAt: post.dueAt };
  fs.writeFileSync('state/ledger.json', JSON.stringify(L, null, 2) + '\n');
  console.log('youtube kuruldu', slot.episode, post.dueAt);
}
