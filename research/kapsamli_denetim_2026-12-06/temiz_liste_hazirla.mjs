import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
const dir='research/kapsamli_denetim_2026-12-06/';
const read=n=>JSON.parse(fs.readFileSync(dir+n));
const inv=read('envanter.json'),main=read('ana_inceleme.json');
const quality=[1,2,3].flatMap(n=>read(`butun_arsiv_grup${n}_sonuc.json`));
assert.equal(quality.length,inv.length);assert.equal(new Set(quality.map(x=>x.id)).size,inv.length);
for(const x of inv)assert.equal(quality.find(y=>y.id===x.auditId)?.questionHash,x.questionHash,x.auditId);
const audits=[1,2,3].flatMap(n=>read(`grup${n}_son_denetim.json`));
const oldCandidates=read('secki_adaylari_v2.json');
const oldChecks=[1,2,3].flatMap(n=>read(`secki_capraz${n}_sonuc.json`)).concat([1,2,3].flatMap(n=>read(`secki_capraz${n}_v2_sonuc.json`)));
const readings=[1,2,3].flatMap(n=>read(`butun_arsiv_grup${n}_okuma.json`));
assert.equal(readings.length,inv.filter(x=>x.sourceKind==='bolum-metni').length,'Bütün bölüm okuma kararları tamamlanmalı');
assert.equal(new Set(readings.map(x=>x.id)).size,readings.length,'Bölüm okuma kimlikleri');
const changes=read('guncel_alti_bolum.json');
const groups=read('tekrar_kumeleri.json').clusters;
const assignedEpisodes=[2,3].flatMap(n=>fs.existsSync(dir+`bolum_son_capraz${n}.json`)?read(`bolum_son_capraz${n}.json`).map(x=>({...x,reviewerGroup:n})):[]);
const explicitExclusions=new Map([
 ['P-O6-T03','Kullanıcının açıkça yetersiz bulduğu palto-şemsiye açıklaması.'],
 ['P-D4-01','Kullanıcının açıkça beğenmediği önceki ölüm paradoksunun para varyantı.'],
 ['B-061','Kullanıcının daha önce okuduğunu belirttiği renk körü tekrarını yeni listeye taşımama.'],
 ['P-D6-A06','Bantta bulunma ile ilk yapıştırma zamanı ayrımı kapanmıyor.'],
 ['P-O6-P04','Ücretsiz işi ücretsiz rakibe aktarma cevabı olayda fazla açık biçimde hazırlanmış; keşif payı düşük.'],
 ['P-D6-C02','Boş kâğıt şeritlerini ayırmak sıradan bir eleme; güvenlik gözlemi tek başına yeterli bilmece gücü oluşturmuyor.'],
 ['P-D5-H18','Ulaşmayan mektuplar ve memleket gazetesinin özellikle verilmesi, haber iletme amacını fazla açık ediyor.'],
 ['P-D5-H06','Aynı cümleyi aynı bloknot üstünde yazan görevli açıkça verildiğinden baskı izinin kaynağı neredeyse doğrudan söylenmiş.'],
 ['P-U08','Ayna aşinalığı gündelik bir olası açıklama; mevcut biçimin keşif payı yeterli bulunmadı.'],
 ['P-D6-B03','Ceza bedelini fiyat gibi algılama, burada çözülmesi gereken bir plan yerine kısa davranış açıklaması olarak kalıyor.'],
 ['P-D5-H19','İki kişinin birbirinin kılığına girmesi, palto değişimi örneğindeki gibi doğrudan kimlik değiştirme açıklamasıyla bitiyor.'],
 ['P-D6-B07','Kontrol ve kaydın ayrı anlarda yapılmasının açıkça verilmesi, çift rezervasyonu neredeyse doğrudan anlatıyor.'],
 ['P-O6-Q05','İki rakibe birbirlerinin hatasını kontrol ettirmek genel bir çalışma yöntemi; mevcut anlatımda yeterince güçlü bir bilmece keşfi yok.'],
 ['P-D6-A04','Müşterinin hangi adres kaynağının izlendiğini sorması, kendi izini kontrol ettirme amacını çok açık veriyor.'],
 ['B-079','Yemin koşulunun hangi konuşmaları saydığı açık değil; tek zaman tanımı eklendiğinde çözüm fazla doğrudan kalıyor.']
]);
const countBy=(a,key)=>Object.fromEntries([...new Set(a.map(x=>x[key]))].map(k=>[k,a.filter(x=>x[key]===k).length]));
const sourceGroups=new Map([1,2,3].flatMap(n=>read(`grup${n}_sorular.json`).map(x=>[x.id,n])));
const rows=[];const decisions=[];
for(const x of inv){
 const q=quality.find(y=>y.id===x.auditId);
 const a={...audits.find(y=>y.id===x.auditId),...main.sourceOverrides.find(y=>y.id===x.auditId),...(q.logicCorrection||{})};
 const prev=oldCandidates.find(y=>y.sourceAuditId===x.auditId);
 const prevCheck=prev&&oldChecks.find(y=>y.id===prev.id&&y.contentHash===prev.contentHash&&y.decision==='kabul'&&y.confidence==='yuksek');
 const live=changes.find(y=>y.id===x.auditId);
 const reading=readings.find(y=>y.id===x.auditId);
 let question=x.question,answer=x.referenceAnswer,editNote='',reason='',logicDecision=a.decision;
 if(explicitExclusions.has(x.auditId))reason=explicitExclusions.get(x.auditId);
 else if(!['guclu','orta'].includes(q.merit))reason=q.meritReason;
 else if(q.publication==='onerilmez'||q.publication==='inceleme')reason=q.publicationReason;
 else if(prevCheck){question=prev.question;answer=prev.answer;editNote=prev.revisionNote;logicDecision='kabul';}
 else if(x.sourceKind==='bolum-metni'){
  if(reading?.question&&reading.answer){
   assert.ok([x.questionHash,live?.questionHash].includes(reading.sourceQuestionHash),'Okuma kaynak özeti '+x.auditId);
   question=reading.question;answer=reading.answer;editNote=reading.editNote||'';
   // Yalnız kaynak cevabı/yan replik düzeltildiyse aday son kontrole gidebilir.
   // Bu kabul hükmü değildir: son metni farklı ajan ayrıca denetler.
   if(a.decision==='duzelt'&&editNote)logicDecision='kabul';
  }else reason=reading?.editNote||'Temiz ve bütün koşulları korunmuş okuma sürümü tamamlanmadı.';
 }else if(a.decision!=='kabul'||q.publication!=='uygun')reason=q.publicationReason||a.reasoning;
 if(!reason&&logicDecision!=='kabul')reason='Kaynakta gerekli mantık düzeltmesi henüz onaylanmadı: '+a.reasoning;
 if(reason){decisions.push({id:x.auditId,selectedForFinalCheck:false,reason,quality:q,audit:a});continue;}
 // Kaynak cevabı kısaysa ve önceki gerekçe doğrudan çözüm kanıtıysa açıklamayı tamamla.
 if(!prevCheck&&x.sourceKind!=='bolum-metni'&&answer.length<220&&a.reasoning&&!/referans|ilk deneme|ilk çözüm|kaynak cev|dosya|ölçüm|bilmece cevabı/i.test(a.reasoning)&&!answer.includes(a.reasoning))answer+='\n\n'+a.reasoning;
 const id=prevCheck?prev.id:x.sourceKind==='bolum-metni'?x.auditId:x.sourceId;
 const group=groups.find(y=>y.members.includes(x.auditId));
 const contentHash=crypto.createHash('sha256').update(question+'\n'+answer).digest('hex');
 rows.push({id,sourceAuditId:x.auditId,sourceKind:x.sourceKind,sourceFile:x.sourceFile,sourceQuestionHash:live?.questionHash||x.questionHash,
  title:prevCheck?prev.title:x.title,question,answer,contentHash,solutionType:a.solutionType,editNote,merit:q.merit,meritReason:q.meritReason,originalQuestion:live?.question||x.question,originalAnswer:live?.referenceAnswer||x.referenceAnswer,originalAudit:a,
  sourceGroup:sourceGroups.get(x.auditId),clusterId:group.id,relatedSources:group.members,
  previousCheck:prevCheck&&prev.contentHash===contentHash&&!q.logicCorrection?prevCheck:null,
  externalCheck:assignedEpisodes.find(y=>y.sourceAuditId===x.auditId&&y.contentHash===contentHash)?.reviewerGroup||null,
  rank:(q.merit==='guclu'?20:10)+(prevCheck?4:0)+(x.sourceKind==='panel'?2:0)});
 decisions.push({id:x.auditId,selectedForFinalCheck:true,quality:q,audit:a});
}
const winners=[];
for(const g of groups){const choices=rows.filter(x=>x.clusterId===g.id).sort((a,b)=>b.rank-a.rank||a.sourceAuditId.localeCompare(b.sourceAuditId));if(choices.length)winners.push(choices[0]);}
const plan={metadata:{sourceVersions:inv.length,relatedGroups:groups.length,evaluated:quality.length,qualityCounts:countBy(quality,'merit'),publicationCounts:countBy(quality,'publication'),eligibleVersions:rows.length,finalCheckCandidates:winners.length,notes:'Bütün arşiv gözden geçirildi. Sayı hedefi yok; uygun bulunanlar arasından her tekrar kümesinin bir anlatımı seçilir. Bu dosya son kontrolden önceki iç çalışma kaydıdır.'},decisions,candidates:rows,winners};
fs.writeFileSync(dir+'tam_arsiv_secim_plani.json',JSON.stringify(plan,null,2)+'\n');
const packs={1:[],2:[],3:[]};
const loads={1:0,2:0,3:0};
for(const x of assignedEpisodes)loads[x.reviewerGroup]+=x.question.length+x.answer.length;
for(const x of winners.filter(x=>!x.previousCheck&&!x.externalCheck).sort((a,b)=>b.question.length+b.answer.length-a.question.length-a.answer.length)){
 const receiver=[1,2,3].filter(n=>n!==x.sourceGroup).sort((a,b)=>loads[a]-loads[b])[0];
 packs[receiver].push(x);loads[receiver]+=x.question.length+x.answer.length;
}
for(let n=1;n<=3;n++)fs.writeFileSync(dir+`tam_arsiv_capraz${n}.json`,JSON.stringify(packs[n],null,2)+'\n');
console.log(JSON.stringify(plan.metadata));
