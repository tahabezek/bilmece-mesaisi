import fs from 'node:fs';
const dir='research/kapsamli_denetim_2026-12-06/';
const path=dir+'ana_inceleme.json';
const main=JSON.parse(fs.readFileSync(path));
const candidates=JSON.parse(fs.readFileSync(dir+'secki_adaylari_v2.json'));
const reasons={
 'G6-001':'Altı olasılıklı kısa bilgi elemesi geçerli; bu daraltılmış seçki için yeterince derin bulunmadı.',
 'G6-002':'Temel ters çevirme ve döndürme takibi. Olayı uzatan işlemler, çözümde yeterince güçlü bir keşif oluşturmuyor.',
 'G6-016':'Daha önce bölümde de bulunan aynı şifre kapsamı problemi. Yeni bir bilmece gibi tekrar sunulmayacak.',
 'G6-017':'İçeri-dışarı geçişlerini sayma açıklaması geçerli; bu seçki için çözüm yolu fazla doğrudan.',
 'G6-028':'Üç önermeli küçük doğruluk tablosu. Mantığı geçerli olsa da güçlü bir buluş gerektiren seçkiye alınmadı.',
 'G6-029':'Kapıların ipuçlarını sırayla yerleştirme alıştırması. Bu seçkide daha güçlü çözüm fikirleri tercih edildi.',
 'G6-031':'Üç ikili seçimin kısa koşul elemesi. Önceki kabulü doğruluğa ilişkindi; yeterli bilmece gücü göstermiyor.',
 'G6-032':'Uzun eşleştirme tablosu çözülüyor; işlemlerin uzunluğu tek başına yaratıcı bir bilmece gücü sayılmadı.',
 'G6-033':'Kısa koşullu söz zincirinin cevabı birkaç doğrudan eleme adımında çıkıyor; seçki için hafif bulundu.',
 'G6-036':'Altyazı açıklaması tutarlı; tek gündelik durum açıklamasıyla bitiyor ve bu seçki için hafif bulundu.',
 'G6-037':'Tekrarlanan sesler kaydı neredeyse doğrudan söylüyor; sonuca götüren keşif payı yeterli bulunmadı.',
 'G6-038':'Katman sırası açıklaması geçerli, fakat ipucunun yorumlanması çok doğrudan; güçlü seçkiden çıkarıldı.',
 'G6-041':'Kullanıcının daha önce okuduğu renk körü bilmecesinin tekrar sürümü. Üstelik soru deneyin temel yöntemini zaten tarif ediyor; yeniden sunulmayacak.'
};
for(const [id,reason] of Object.entries(reasons)){
 const c=candidates.find(x=>x.id===id);
 const record={id,sourceAuditId:c.sourceAuditId,reason,round:'ikinci-ayiklama',category:id==='G6-016'||id==='G6-041'?'tekrar':'bilmece-gucu'};
 const previous=main.editorialExclusions.findIndex(x=>x.id===id);
 if(previous>=0)main.editorialExclusions[previous]=record;else main.editorialExclusions.push(record);
}
const coat={sourceAuditId:'P-O6-T03',reason:'Paltoları girişte ters giymiş olmaları şemsiye değişimini açıklayabilir. Fakat sıradan bir yer değiştirme açıklamasının ötesinde yeterli çıkarım veya çözüm buluşu yok. Kullanıcı bu örneği açıkça yetersiz buldu; aktif listeden çıkarıldı.',round:'ikinci-ayiklama',category:'bilmece-gucu'};
const prev=main.editorialExclusions.findIndex(x=>x.sourceAuditId===coat.sourceAuditId);
if(prev>=0)main.editorialExclusions[prev]=coat;else main.editorialExclusions.push(coat);
main.selectionPrinciples=main.selectionPrinciples.filter(x=>!x.startsWith('Şoför ve altyazı')&&!x.startsWith('Renk deneyinde'));
for(const p of [
 'Doğru veya mümkün bir açıklama olması, tek başına güçlü bilmece sayılması için yeterli değildir. Çözümde bulunabilir ve anlamlı bir keşif aranır.',
 'Kullanıcının önceki listede okuduğunu belirttiği renk körü sorusu yeniden sunulmaz. Palto-şemsiye sorusu bilmece gücü yetersiz bulunduğu için çıkarıldı.',
 'Aktif panelde yalnız son seçki bulunur; önceki serilerin kopyaları, elenenler ve doğrulanamayanlar aktif bilmece kartı olarak yüklenmez.',
 'Kullanıcının özellikle kabul ettiği şoför açıklaması ve saklanmasını istediği iki kapı sorusu birer kez korunur.'
])if(!main.selectionPrinciples.includes(p))main.selectionPrinciples.push(p);
fs.writeFileSync(path,JSON.stringify(main,null,2)+'\n');
fs.writeFileSync(dir+'ikinci_ayiklama.json',JSON.stringify({date:'2026-12-06',previousSelected:40,removedFromSelected:Object.keys(reasons).length,expectedSelected:27,exclusions:main.editorialExclusions.filter(x=>x.round==='ikinci-ayiklama'),note:'Bu tur yeniden üretim veya yeni ajan testi değildir; önceki çözümleri değiştirmeden yapılan tekrar ve editöryel güç elemesidir. Kullanıcı kararları ve kaynak dosyalar korunur.'},null,2)+'\n');
console.log(JSON.stringify({removedFromSelected:Object.keys(reasons).length,expectedSelected:27,coatRemovedFromActive:true}));
