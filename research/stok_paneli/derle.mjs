// Stok paneli: yayınlanan bölümler + sıradaki (yayınlanmamış) bölümler + üretim bekleyenler.
// Kullanım: node research/stok_paneli/derle.mjs  →  research/stok_paneli/index.html
// Yerelde: http://localhost/bilmece/research/stok_paneli/
import fs from 'fs';
import path from 'path';
import { createHash } from 'crypto';
import { KURAL_SURUM } from '../../tools/kurallar.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), '../..');
const R = p => path.join(root, p);
const ledger = JSON.parse(fs.readFileSync(R('state/ledger.json'), 'utf8')).slots;
const eps = fs.readdirSync(R('bolumler')).filter(f => f.endsWith('.json'))
  .map(f => JSON.parse(fs.readFileSync(R('bolumler/' + f), 'utf8')));
const byId = Object.fromEntries(eps.map(e => [e.id, e]));

const trTarih = iso => new Date(new Date(iso).getTime() + 3 * 3600e3).toISOString().replace('T', ' ').slice(0, 16);
const sha = id => { const f = R(`prebuilt/${id}.mp4`); return fs.existsSync(f) ? createHash('sha1').update(fs.readFileSync(f)).digest('hex').slice(0, 8) : null; };
const soru = e => (e.caption || '').split(/\n\s*#/)[0].replace(/^Zeka sorusu:\s*/, '').trim();
const kart = e => Array.isArray(e.card) ? e.card.join(' ') : (e.card || '');
// ad: önce storyboard başlığı (hikayeler/bolum_NNN_v5.md, "# NNN · Ad (…)"), yoksa toplu belgelerdeki "## NNN · Ad", en son kimlik
const basliklar = {};
for (const f of fs.readdirSync(R('hikayeler')).filter(f => f.endsWith('.md'))) {
  for (const m of fs.readFileSync(R('hikayeler/' + f), 'utf8').matchAll(/^#{1,3} *(\d{3}f?) *[·:\-–] *([^(\n]+)/gm)) {
    const [no, ad] = [m[1].toLowerCase(), m[2].trim().replace(/[.:]$/, '')];
    if (/_v5\.md$/.test(f) || !basliklar[no]) basliklar[no] = ad;
  }
}
// ilk bölümlerin storyboard başlığı yok: 6 Ara temiz listesindeki adlar (B-NNN) ve elle birkaç ad
try {
  for (const x of JSON.parse(fs.readFileSync(R('research/kapsamli_denetim_2026-12-06/temiz_liste.json'), 'utf8')))
    if (/^B-\d{3}$/.test(x.id) && !basliklar[x.id.slice(2)]) basliklar[x.id.slice(2)] = x.ad;
} catch {}
Object.assign(basliklar, { ...{ '002': 'İŞKUR', '003': 'İstanbul', '004': 'Çanta', '009': 'Çay ocağı', '011': 'Ters dosya', '013': 'İzin kurası', '014': 'Klasörler', '016': 'Tuz', '017': 'Balık', '018': 'Kumbara', '028f': 'Çıta ve kargo' }, ...basliklar });
const ad = e => basliklar[e.id.split('-')[0]] || e.id.replace(/^\d+f?-/, '').replace(/-/g, ' ');

// yayınlananlar: en az bir yuvada Instagram 'sent'
const yayin = new Map();
for (const [k, s] of Object.entries(ledger)) {
  if (s.status !== 'sent') continue;
  const t = s.sentAt || s.dueAt || k.slice(0, 17);
  const prev = yayin.get(s.episode);
  if (!prev || t < prev.t) yayin.set(s.episode, { t, link: s.link || prev?.link, not: s.note || '' });
  else if (s.note) prev.not += ' ' + s.note;
}
const planli = new Map();
for (const [k, s] of Object.entries(ledger)) if (['scheduled', 'media', 'sending'].includes(s.status)) planli.set(s.episode, s.dueAt || k.slice(0, 17));

const yayinlanan = [...yayin.entries()].filter(([id]) => byId[id]).map(([id, y]) => {
  const e = byId[id];
  const kaldirildi = /kaldırdı|sildi|ÇİFT YAYIN/i.test(y.not);
  return { id, no: parseInt(id), ad: ad(e), kart: kart(e), soru: soru(e), tarih: trTarih(y.t), link: y.link || '', not: kaldirildi ? y.not.replace(/\s+/g, ' ').trim() : '' };
}).sort((a, b) => a.tarih < b.tarih ? -1 : 1);

const siradaki = eps.filter(e => !e.disabled && e.caption && !yayin.has(e.id)).map(e => {
  const v = fs.existsSync(R(`prebuilt/${e.id}.mp4`));
  const muhur = v && e.denetim?.surum === KURAL_SURUM && e.denetim.sha === sha(e.id);
  const durum = planli.has(e.id) ? 'planli' : muhur ? 'hazir' : v ? 'muhursuz' : 'yapimda';
  return { id: e.id, no: parseInt(e.id), sira: e.sira ?? null, ad: ad(e), kart: kart(e), soru: soru(e), durum, tarih: planli.has(e.id) ? trTarih(planli.get(e.id)) : '', video: v ? `../../prebuilt/${e.id}.mp4` : '' };
}).sort((a, b) => (a.durum === 'planli') - (b.durum === 'planli') || (a.sira ?? 999) - (b.sira ?? 999)).reverse();
// planlılar en üstte tarih sırasıyla, sonra sira
siradaki.sort((a, b) => {
  if ((a.durum === 'planli') !== (b.durum === 'planli')) return a.durum === 'planli' ? -1 : 1;
  if (a.durum === 'planli') return a.tarih < b.tarih ? -1 : 1;
  return (a.sira ?? 999) - (b.sira ?? 999);
});

// üretim bekleyenler: 134–152 belgesi
const bekleyen = [];
const md = fs.existsSync(R('hikayeler/bolum_134-152.md')) ? fs.readFileSync(R('hikayeler/bolum_134-152.md'), 'utf8') : '';
for (const blok of md.split(/\n## /).slice(1)) {
  const m = blok.match(/^(\d+) · (.+)\n/); if (!m || byId[Object.keys(byId).find(k => k.startsWith(m[1] + '-'))]) continue;
  const q = (blok.match(/\*\*Şartlar[^\n]*\n\n([\s\S]*?)\n\n\*\*Referans/) || [])[1] || '';
  const c = (blok.match(/\*\*Referans cevap[^\n]*\n\n([\s\S]*?)(?:\n\n\*\*|$)/) || [])[1] || '';
  const g = (blok.match(/\*\*Gösterme:\*\* ([^\n]+)/) || [])[1] || '';
  bekleyen.push({ id: m[1], no: +m[1], ad: m[2], soru: q.replace(/^> ?/gm, '').trim(), cevap: c.replace(/^> ?/gm, '').trim(), gosterme: g });
}

// Ayrıntılı araştırma dosyaları ayrı tutulur; yeniden derleme bunları kaybetmez.
const ekDosya = R('research/stok_paneli/ek_bilmeceler.json');
if (fs.existsSync(ekDosya)) {
  const ekler = JSON.parse(fs.readFileSync(ekDosya, 'utf8'));
  const mevcut = new Set(bekleyen.map(x => x.id));
  for (const x of ekler) {
    if (mevcut.has(x.id) || eps.some(e => parseInt(e.id) === x.no)) continue;
    bekleyen.push(x); mevcut.add(x.id);
  }
}
const data = { olusturma: trTarih(new Date().toISOString()), yayinlanan, siradaki, bekleyen };
const html = fs.readFileSync(R('research/stok_paneli/sablon.html'), 'utf8').replace('/*VERI*/null', JSON.stringify(data));
fs.writeFileSync(R('research/stok_paneli/index.html'), html);
fs.writeFileSync(R('research/stok_paneli/veri.json'), JSON.stringify(data));   // kararlar.php geçerli kimlikleri buradan okur
console.log(`yayınlanan ${yayinlanan.length}, sıradaki ${siradaki.length} (planlı ${siradaki.filter(x => x.durum === 'planli').length}, hazır ${siradaki.filter(x => x.durum === 'hazir').length}, mühürsüz ${siradaki.filter(x => x.durum === 'muhursuz').length}, yapımda ${siradaki.filter(x => x.durum === 'yapimda').length}), üretim bekleyen ${bekleyen.length}`);
