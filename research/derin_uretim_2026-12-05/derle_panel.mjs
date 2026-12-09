import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const dir=path.dirname(fileURLToPath(import.meta.url));
const read=name=>JSON.parse(fs.readFileSync(path.join(dir,name),'utf8').replace(/^\uFEFF/,''));
const rows=value=>Array.isArray(value)?value:value.candidates||value.reviews||value.adaylar||value.results||[];
const strict=process.argv.includes('--require-reviewed');
const sources=['hikaye_adaylar.json','strateji_adaylar.json','yapi_adaylar.json','root_adaylar.json','hikaye_tur2_adaylar.json','strateji_tur2_adaylar.json'];
const candidates=sources.filter(f=>fs.existsSync(path.join(dir,f))).flatMap(f=>rows(read(f)).map(c=>({...c,sourceFile:f})));
const ids=new Set();for(const c of candidates){if(ids.has(c.id))throw new Error('Aday kimliği tekrarı: '+c.id);ids.add(c.id);}
const reviewFiles=['root_onceki_denetim.json','hikaye_capraz_denetim.json','strateji_capraz_denetim.json','yapi_capraz_denetim.json','hikaye_tur2_denetim.json','strateji_tur2_denetim.json','revizyon_denetim.json','revizyon_tur2_denetim.json'];
const reviews=new Map();
for(const file of reviewFiles.filter(f=>fs.existsSync(path.join(dir,f))))for(const r of rows(read(file))){
  if(!reviews.has(r.id))reviews.set(r.id,[]);
  reviews.get(r.id).push({...r,reviewFile:file});
}
const blindFiles=['strateji_kor_denetim.json'];
const blindReviews=new Map();
for(const file of blindFiles.filter(f=>fs.existsSync(path.join(dir,f))))for(const r of rows(read(file))){
  if(!blindReviews.has(r.id))blindReviews.set(r.id,[]);
  blindReviews.get(r.id).push({reviewer:r.reviewer,verdict:r.solvableFromQuestion?'Soru metninden çözüm bulundu':'Eksik koşul var',summary:r.proposedAnswer+'\n\n'+(r.notes||''),objections:[...safeArray(r.missingConditions),...safeArray(r.objections)],reviewType:'Cevap dosyası açılmadan model çözüm denemesi; insan deneyi değildir',reviewFile:file});
}
const editorial=fs.existsSync(path.join(dir,'editoryal_kararlar.json'))?read('editoryal_kararlar.json'):{};
const revisions=fs.existsSync(path.join(dir,'revizyonlar.json'))?rows(read('revizyonlar.json')):[];
const revised=new Map(revisions.map(r=>[r.id,r]));
const missing=[];
function safeArray(x){return Array.isArray(x)?x:[];}
const toReview=r=>({
  reviewer:r.reviewer||'Bağımsız ajan',verdict:r.verdict||'',summary:r.summary||'',
  objections:safeArray(r.objections),proposedFix:r.proposedFix||'',score:r.score??null,
  reasoningValid:r.reasoningValid??null,reviewType:r.reviewType||'Çözümü açık çapraz inceleme',
  duplicateNote:r.duplicateNote||r.mechanismDuplicate||'',reviewFile:r.reviewFile
});
function result(c,index){
  const rs=reviews.get(c.id)||[];
  if(!rs.length)missing.push(c.id);
  const ed=editorial[c.id]||{};
  const final=revised.get(c.id);
  if(final&&!rs.some(r=>r.reviewFile.startsWith('revizyon')))throw new Error('Revizyon henüz denetlenmedi: '+c.id);
  const value=final?{...c,...final}:c;
  let pick='gelistir';
  if(rs.length&&rs.every(r=>r.verdict==='ele'))pick='elenen';
  if(/(?:^|\s)elen(?:di|en)|kesin arşiv tekrarı/i.test(c.selfVerdict||''))pick='elenen';
  if(ed.secki)pick=ed.secki;
  return {
    id:'D5-'+c.id,no:index+1,ad:ed.ad||value.title,tur:ed.tur||(c.id.startsWith('H')?'hikaye':'meydan'),seri:'5-aralik',secki:pick,
    zorluk:value.difficulty?Math.min(10,Number(value.difficulty)*2):'',
    soru:value.question,cevap:value.answer+(value.reasoning&&!value.answer.includes(value.reasoning)?'\n\n'+value.reasoning:''),
    tuzak:value.misdirection||'',neden:ed.neden||value.reasoning||'',zayif:value.strongestObjection||'',
    yontem:value.mechanism||'',kaynak:value.sourceNote||'',
    arastirma:{
      id:c.id,koken:value.originality||'',kaynaklar:safeArray(value.sourceUrls),kaynakNotu:value.sourceNote||'',
      mekanizma:value.mechanism||'',alternatifler:safeArray(value.alternativeAnswers),
      denetimler:[...rs,...(blindReviews.get(c.id)||[])].map(toReview),sonNot:ed.not||value.selfVerdict||'',
      ilkSoru:final?c.question:null,ilkCevap:final?c.answer:null,
      gorselGerekiyor:Boolean(value.needsVisual||rs.some(r=>r.needsVisual)),
      kaynakDosyasi:c.sourceFile,revizyon:Boolean(final),editoryalSira:ed.sira??999
    }
  };
}
const fresh=candidates.map(result).sort((a,b)=>a.arastirma.editoryalSira-b.arastirma.editoryalSira||a.no-b.no);
fresh.forEach((c,i)=>c.no=i+1);
const old=JSON.parse(fs.readFileSync(path.join(dir,'../sozel_mantik_secim_2026-12-04.json'),'utf8'));
const previous=[...old.kullanici_begendi.map(x=>({id:'D4-00',ad:x.ad,soru:x.soru,cevap:x.cevap+'\n\n'+x.kanit,no:0,kaynak:'Kullanıcının beğendiği klasik referans.'})),...old.secimler.map(x=>({
  id:'D4-'+String(x.no).padStart(2,'0'),ad:x.ad,soru:x.soru,cevap:x.cevap+(x.kanit?'\n\n'+x.kanit:''),no:x.no,kaynak:x.koken||x.not||'',urls:x.kaynaklar||[x.kaynak].filter(Boolean)
}))].map(c=>{
  const rs=reviews.get(c.id)||[];if(!rs.length)missing.push(c.id);
  return {...c,tur:'mantik',seri:'4-aralik',secki:c.id==='D4-00'?'onerilen':'arsiv',arastirma:{
    koken:c.id==='D4-00'?'Kullanıcı beğendi · klasik referans':'Önceki öneri · yeni üretim değil',
    kaynaklar:c.urls||[],denetimler:rs.map(toReview),sonNot:c.id==='D4-01'?'Kullanıcı 5 Aralıkta bu örneği mekanizma tekrarı olduğu için reddetti. Yeni seçkiye alınmadı.':'Önceki konuşma kaydı olarak korunuyor; yeni üretim sayısına dahil değil.'
  }};
});
if(strict&&missing.length)throw new Error('Bağımsız denetimi eksik: '+missing.join(', '));
const all=[...fresh,...previous];
fs.writeFileSync(path.join(dir,'panel_adaylar.json'),JSON.stringify(all,null,2)+'\n');
const counts={};for(const c of fresh)counts[c.secki]=(counts[c.secki]||0)+1;
const summary={tarih:'2026-12-05',uretimKaydi:candidates.length,oncekiKayit:previous.length,paneleEklenen:all.length,denetlenen:candidates.length-missing.filter(id=>!id.startsWith('D4-')).length,eksikDenetim:missing,secim:counts,onerilenler:fresh.filter(c=>c.secki==='onerilen').map(c=>({id:c.id,ad:c.ad})),not:'Aday sayısı yeni/özgün/iyi bilmece sayısı değildir. Öneri etiketleri editöryel değerlendirmedir; kullanıcı kararı değildir.'};
fs.writeFileSync(path.join(dir,'sonuc_ozeti.json'),JSON.stringify(summary,null,2)+'\n');
console.log(JSON.stringify(summary,null,2));
