// Kurulu bir gönderiyi yeni videoyla değiştirmenin ilk yarısı: Buffer'daki IG + YT gönderisini siler, defterde yuvayı kapatır.
// Kullanım: node tools/yeniden_kur.mjs <yuva anahtarı> <bölüm kimliği> "<not>"   (ardından: yayin.mjs --simdi, yt_kopya.mjs)
import fs from 'node:fs';
import { gql } from './buffer.mjs';
const [k, ep, not = ''] = process.argv.slice(2);
const L = JSON.parse(fs.readFileSync('state/ledger.json', 'utf8')), s = L.slots[k];
if (!s || s.episode !== ep || s.status !== 'scheduled') throw new Error('beklenmeyen yuva ' + JSON.stringify(s));
if (new Date(s.dueAt || k).getTime() - Date.now() < 5 * 60e3) throw new Error('yayın saatine 5 dakikadan az kaldı');
const sil = async id => { const d = await gql(`mutation($in: DeletePostInput!) { deletePost(input: $in) { __typename ... on MutationError { message } } }`, { in: { id } }); if (d.deletePost?.__typename !== 'DeletePostSuccess') throw new Error(JSON.stringify(d)); console.log('silindi', id); };
await sil(s.postId); if (s.yt?.postId && s.yt.status === 'scheduled') { await sil(s.yt.postId); s.yt.status = 'skipped'; }
s.status = 'skipped'; s.note = not;
let n = 1; while (L.slots[`${k}#yenilendi${n}`] || (n === 1 && L.slots[`${k}#yenilendi`])) n++;
const y = {}; for (const [kk, v] of Object.entries(L.slots)) y[kk === k ? `${k}#yenilendi${n}` : kk] = v; L.slots = y;
fs.writeFileSync('state/ledger.json', JSON.stringify(L, null, 2) + '\n');
