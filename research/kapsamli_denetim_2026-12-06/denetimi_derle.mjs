import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
const dir='research/kapsamli_denetim_2026-12-06/';
const read=n=>JSON.parse(fs.readFileSync(dir+n));
const inventory=read('envanter.json');
const first=[1,2,3].flatMap(n=>read(`grup${n}_ilk_cozum.json`));
const initialFinals=[1,2,3].flatMap(n=>read(`grup${n}_son_denetim.json`));
const main=read('ana_inceleme.json');
const finals=initialFinals.map(x=>{const a={...x,...main.sourceOverrides.find(y=>y.id===x.id)};return a.decision==='ele'?{...a,previousSolutionType:a.solutionType,solutionType:'desteksiz'}:a;});
const candidates=read('secki_adaylari_v2.json');
const crossHistory=[1,2,3].flatMap(n=>read(`secki_capraz${n}_sonuc.json`)).concat(read('secki_capraz1_v2_sonuc.json'),read('secki_capraz2_v2_sonuc.json'),read('secki_capraz3_v2_sonuc.json'));
const cross=candidates.map(x=>crossHistory.find(a=>a.id===x.id&&a.contentHash===x.contentHash)).filter(Boolean);
for(const [name,arr] of [['ilk çözüm',first],['son denetim',finals]]) {
 assert.equal(arr.length,inventory.length,name);
 assert.equal(new Set(arr.map(x=>x.id)).size,inventory.length,name+' tekil kimlik');
 for(const x of inventory)assert.equal(arr.find(a=>a.id===x.auditId)?.questionHash,x.questionHash,name+' '+x.auditId);
}
assert.equal(new Set(cross.map(x=>x.id)).size,candidates.length,'seçki çapraz kapsamı');
for(const x of candidates) {
 assert.equal(cross.find(a=>a.id===x.id)?.contentHash,x.contentHash,'nihai metin '+x.id);
 assert.equal(crypto.createHash('sha256').update(x.question+'\n'+x.answer).digest('hex'),x.contentHash,'metin özeti '+x.id);
}

const typeNames={'kesin-mantik':'Kesin çıkarım','kuralli-plan':'Kurallarla çalışan plan','mekanizmali-olasi':'İpuçlarını açıklayan olasılık','deney-olasilik':'Deney ve olasılık','kelime-kurali':'Dil veya kelime kuralı',desteksiz:'Cevap koşullardan çıkmıyor'};
const labels={kabul:'Metin geçerli',duzelt:'Düzeltme gerekli',ele:'Güvenilir listeden çıkarıldı','gorsel-gerekli':'Görsel kontrolü gerekli',dogrulanamadi:'Doğrulanamadı'};
const selected=candidates.filter(x=>!main.editorialExclusions.some(a=>a.id===x.id)&&cross.find(a=>a.id===x.id).decision==='kabul'&&cross.find(a=>a.id===x.id).confidence==='yuksek');
const selectedBySource=new Map(selected.map(x=>[x.sourceAuditId,x]));
const records=inventory.map(x=>{
 const a=finals.find(a=>a.id===x.auditId),f=first.find(a=>a.id===x.auditId),s=selectedBySource.get(x.auditId);
 const exclusion=main.editorialExclusions.find(y=>y.sourceAuditId===x.auditId);
 return {id:x.auditId,sourceId:x.sourceId,sourceKind:x.sourceKind,sourceFile:x.sourceFile,title:x.title,questionHash:x.questionHash,
  question:x.question,referenceAnswer:x.referenceAnswer,firstAttempt:f,audit:a,previousAudit:main.sourceOverrides.some(y=>y.id===x.auditId)?initialFinals.find(y=>y.id===x.auditId):undefined,selectedId:s?.id||null,
  editorialExclusion:exclusion||null,selectedRevision:s?.revision||false,selectionNote:s? (s.revision?'Bu kaynağın düzenlenmiş okuma sürümü seçkide.':'Bu metin seçkide.'):exclusion?exclusion.reason:a.decision==='kabul'?'Mantık denetiminde geçerli bulundu; editöryel seçkiye alınmadı.':a.decision==='ele'?'Kaynak metin güvenilir seçkiden çıkarıldı.':'Bu kaynak sürüm düzeltme veya ek kontrol olmadan güvenilir seçkiye alınmadı.'};
});
const countBy=(a,fn)=>Object.fromEntries([...new Set(a.map(fn))].map(k=>[k,a.filter(x=>fn(x)===k).length]));
const metadata={date:'2026-12-06',scope:{panel:156,latestFullDrafts:5,episodeTexts:123,totalVersions:284},
 method:'Üç alt ajana paylaştırılan 284 soru önce referans cevap dosyaları açılmadan çözdürüldü. Aynı ajanlar ikinci aşamada referans cevapları karşılaştırdı. Önceden bilinen klasikler ve kullanıcı örneğine maruziyet ilk denemelerde işaretlendi. Seçki adaylarının son soru-cevap metinlerini kaynak grubundan farklı bir ajan yeniden inceledi. Ana ajan mantık modelleri, karşıörnekler, açıklık ve seçki üzerinde ayrıca çalıştı.',
 limits:'Bölümler için açıklama ve çözümden önceki konuşma metni denetlendi. Videolar, ses kayıtları ve görsel ipuçları topluca izlenmiş sayılmaz. Zorluk, beğeni veya çözme süresi insanlarla ölçülmedi. Dünya çapında özgünlük iddiası yoktur. Kaynak dosyalar ve kullanıcının kararları korunur.',
 criteria:'Kesin çıkarım sorusunda cevap verilen koşullardan çıkmalı. Plan sorusunda adımlar kurallara uymalı. Olası açıklamada mekanizma önemli ipuçlarını birlikte açıklamalı; cevaba özel gizli geçmiş veya keyfî niyet eklemek yeterli değil. Başka mantıklı çözümler hata sayılmaz. Deneysel kanıt kesin ispat diye sunulmaz.',
 verdictCounts:countBy(finals,x=>x.decision),firstComparisonVerdictCounts:countBy(initialFinals,x=>x.decision),mainReviewChanges:main.sourceOverrides.length,selectedCount:selected.length,selectedTypes:countBy(selected,x=>x.solutionType),
 crossReviewCount:cross.length,crossReviewVersions:crossHistory.length,selectedRevisions:selected.filter(x=>x.revision).length,selectionPrinciples:main.selectionPrinciples,editorialExclusions:main.editorialExclusions,
 artifacts:['grup1_ilk_cozum.json','grup2_ilk_cozum.json','grup3_ilk_cozum.json','grup1_son_denetim.json','grup2_son_denetim.json','grup3_son_denetim.json','secki_capraz1_sonuc.json','secki_capraz2_sonuc.json','secki_capraz3_sonuc.json','kapali_modeller_sonuclari.json','S15_bagimsiz_kontrol.json']};
fs.writeFileSync(dir+'tum_denetimler.json',JSON.stringify({metadata,records},null,2)+'\n');
fs.writeFileSync(dir+'denetim_ozeti.json',JSON.stringify(metadata,null,2)+'\n');

const panel=selected.map((x,i)=>{
 const a=finals.find(a=>a.id===x.sourceAuditId),c=cross.find(a=>a.id===x.id),f=first.find(a=>a.id===x.sourceAuditId),o=inventory.find(a=>a.auditId===x.sourceAuditId);
 const alternatives=x.sourceAuditId==='P-D5-S15'?['Kaynak kaydındaki yedi satırlı eşleştirme tablosuna dayalı yöntem de bütün 336 farklı kesişen liste çiftinde ayrıca doğrulandı; tam anlatım revizyon geçmişinde korunur.']:x.sourceAuditId==='B-061'?['Başka bir deney düzeninde uygun renkli filtreyle iki mürekkep çizgisinin ayırt edilebilirliği doğrudan sınanabilir. Başarı ışığa ve malzemeye bağlıdır.','Uygun mürekkeplerin ayrı ve üst üste çizilmiş bölgelerini karşılaştırmak da bazı düzenlerde işe yarayabilir; evrensel garanti değildir.']:a.validAlternatives||[];
 return {id:x.id,no:i+1,ad:x.title,tur:x.solutionType==='mekanizmali-olasi'?'durum':'mantik',seri:'guvenilir-6-aralik',secki:'onerilen',soru:x.question,cevap:x.answer,
  denetim:{decision:'kabul',label:'Son metin çapraz denetimden geçti',solutionType:x.solutionType,sourceId:x.sourceAuditId,revision:x.revision,
   revisionNote:x.revisionNote,summary:c.reasoning,alternatives,counterexample:'',sourceFile:x.sourceFile},
  arastirma:{koken:'Arşivdeki köken notu: '+(o.original?.arastirma?.koken||o.original?.kaynak||'Mevcut arşivden seçildi. Bu çalışma mantık ve açıklama denetimidir; dünyada ilk olduğu iddia edilmiyor.'),
   kaynakNotu:'Kaynak kimliği: '+x.sourceAuditId+'. Kaynak sürümü ve önceki değerlendirmeler denetim raporunda korunur. '+(x.revision?(x.revisionNote||'Okunabilirlik için metin düzenlendi.'):'Soru ve cevap kaynakla aynıdır.'),
   mekanizma:typeNames[x.solutionType],alternatifler:alternatives,sonNot:'Çözüm, belirtilen türdeki kesinlik düzeyiyle okunmalı. Alternatif bir çözüm de kuralları ve ipuçlarını karşılıyorsa kabul edilir.',
   denetimler:[{reviewer:'İlk çözüm ve kaynak karşılaştırması',verdict:labels[a.decision],reviewType:'Referans dosyası açılmadan ilk deneme, ardından cevap karşılaştırması',summary:a.reasoning,objections:a.hiddenAssumptions||[]},
    {reviewer:'Farklı ajanla nihai metin denetimi',verdict:'Kabul',reviewType:'Soru ve cevabın son içerik özeti: '+x.contentHash.slice(0,12),summary:c.reasoning,objections:c.counterexample?[c.counterexample]:[]}],
   ilkSoru:x.revision?o.question:undefined,ilkCevap:x.revision?o.referenceAnswer:undefined,kaynaklar:a.sources||[]},
  denetimKaydi:{sourceAuditId:x.sourceAuditId,questionHash:x.sourceQuestionHash,contentHash:x.contentHash,firstAttemptFamiliarity:f.familiarity||null}};
});
fs.writeFileSync(dir+'panel_adaylar.json',JSON.stringify(panel,null,2)+'\n');
const overlays=Object.fromEntries(records.filter(x=>x.sourceKind==='panel').map(x=>[x.sourceId,{
 decision:x.audit.decision,label:labels[x.audit.decision],solutionType:x.audit.solutionType,
 summary:x.audit.reasoning,counterexample:x.audit.counterexample,hiddenAssumptions:x.audit.hiddenAssumptions||[],
 alternatives:x.audit.validAlternatives||[],questionEdit:x.audit.questionEdit,answerEdit:x.audit.answerEdit,
 sourceId:x.id,selectedId:x.selectedId,revision:x.selectedRevision,confidence:x.audit.correctnessConfidence,
 sourceFile:x.sourceFile
}]));
fs.writeFileSync(dir+'panel_denetimleri.json',JSON.stringify(overlays,null,2)+'\n');
console.log(JSON.stringify(metadata));
