import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const panel = path.resolve(dir, '../stok_paneli');
const read = name => JSON.parse(fs.readFileSync(path.join(dir, name), 'utf8'));
const groups = ['ilk_bes.json', 'son_bes.json', 'onceki_iki.json', 'arastirma_dort.json'];
const rows = groups.flatMap(read);
if (rows.length !== 16 || new Set(rows.map(x => x.id)).size !== 16) throw new Error('16 ayrı kayıt bekleniyor.');

const sources = {
  '03': [{baslik:'Adobe — Kare animasyonu ve kare sırasını ters çevirme',url:'https://www.adobe.com/cz/learn/photoshop/web/stop-motion-photo-animation',not:'Tek tek karelerin sıralanması ve ters çevrilmesi tekniğini destekler. Ağaç silen ressam sahnesi bu oturumda kurulmuştur; kaynakta aynı bilmece bulunduğu söylenmez.'}],
  '05': [{baslik:'Nikon — Setting White Balance',url:'https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/setting-white-balance?Sid=1',not:'Işık ve beyaz dengesi, beyaz nesneler dâhil fotoğraftaki renkleri etkileyebilir. Buketin kimliği veya siparişin yerine getirilmesi bu teknik yazıdan çıkarılmaz; düğün sahnesi kurgudur.'}],
  '06': [{baslik:'USPS — Window Envelope',url:'https://about.usps.com/publications/pub25/pub25_ch3_009.htm',not:'Zarf içindeki kâğıdın tüm hareket aralığında teslimat adresinin görünür kalmasını isteyen kılavuz, kaymanın gerçek bir tasarım konusu olduğunu doğrular. İki adresin sırayla aynı pencereye gelmesi, bu hikâyeye özel kâğıt/zarf yerleşimidir; standart zarfların hepsine atfedilmez. Türkiye için posta mevzuatı iddiası yapılmaz.'}],
  '07': [{baslik:'US20070204888A1 — Discarded flatware',url:'https://patents.google.com/patent/US20070204888A1/en',not:'Patent başvurusunun arka planı çatal-kaşıkların yiyecek atığıyla ve kirli masa tekstiliyle kaybolabilmesini anlatır. Bu bir kayıp oranı araştırması değildir; lokanta deneyi ve sonucu kurgudur. Bez peçete tek başına çözüm garantisi sayılmaz.'}],
  '09': [{baslik:'Miele — Çamaşır makinesi kullanım kılavuzu, s.20',url:'https://media.miele.com/downloads/51/59/01_C7F12828BF8E1EEF8D892054141B5159.pdf#page=20',not:'Küçük parçaların içeri sarılmasını önlemek için nevresim ve yastık kılıflarının kapatılmasını önerir. Kayıp çorapların temiz dolaba taşınması bu fiziksel olasılıktan kurulmuş hikâyedir; bütün evlerdeki kayıplar için genel açıklama değildir.'}]
};
const extra = rows.map((x, i) => {
  const no = 176 + i;
  const item = {...x, id:String(no), no, seri:'ayrintili-2026-12-09', dosyaKaynak:`../ayrintili_2026-12-09/${groups[i < 5 ? 0 : i < 10 ? 1 : i < 12 ? 2 : 3]}`};
  if (i < 10) {
    item.koken = 'Son konuşmadaki 10 bilmeceden genişletilen yeni kurgu. Temel gündelik yöntemlerin bilinen örnekleri olabilir; dünya çapında benzersizlik iddiası yok.';
    item.kaynaklar = sources[x.id] || [];
    item.detaylar['Kontrol kapsamı'] = 'Ana soru, referans açıklama, bağlı sorular ve alternatifler ayrı bir mantık editörü tarafından incelendi. Fiziksel çekim veya izleyiciyle süre/zorluk testi yapılmadı. Kaynaklar varsa yalnız belirtilen mekanizmayı destekler; kurgu olayın gerçekten yaşandığını belgelemez. Bu durum sorusunda en kısa sefer hesabı uygulanmaz; birden fazla tutarlı açıklama kabul edilebilir.';
  }
  if (x.id === '16') item.kaynaklar.push({baslik:'August Mau — Pompeii, Its Life and Art, bölüm XXXI',url:'https://www.gutenberg.org/files/42715/42715-h/42715-h.htm',not:'Basamak taşları, tekerlekler için bırakılan geçiş yerleri ve yağmurda kullanımına tarihî betimleme. Güncel araştırma yerine geçmez; birincil araştırma yukarıda ayrıca belirtilmiştir.'});
  return item;
});
for (const x of extra) {
  if (!x.ad || !x.soru || !x.cevap || !x.detaylar) throw new Error(`Eksik kayıt: ${x.id}`);
}
const dataPath = path.join(panel, 'veri.json');
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
const ids = new Set(extra.map(x => x.id));
for (const x of [...data.yayinlanan, ...data.siradaki]) if (ids.has(x.id) || extra.some(y => y.no === x.no)) throw new Error(`Bölüm numarası çakışıyor: ${x.id}`);
data.bekleyen = [...data.bekleyen.filter(x => !ids.has(x.id)), ...extra];
data.olusturma = new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Istanbul',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date());
// Kanonik ek liste, ana panel yeniden derlendiğinde de yüklenir.
fs.writeFileSync(path.join(panel,'ek_bilmeceler.json'), JSON.stringify(extra,null,2)+'\n');
fs.writeFileSync(dataPath,JSON.stringify(data));
const embedded = JSON.stringify(data).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
fs.writeFileSync(path.join(panel,'index.html'),fs.readFileSync(path.join(panel,'sablon.html'),'utf8').replace('/*VERI*/null',embedded));
console.log(`16 ayrıntılı dosya eklendi: 176–191. Üretim bekleyen toplam ${data.bekleyen.length}.`);
