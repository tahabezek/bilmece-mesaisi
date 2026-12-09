import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const dir=path.dirname(fileURLToPath(import.meta.url));
const read=name=>JSON.parse(fs.readFileSync(path.join(dir,name),'utf8').replace(/^\uFEFF/,''));
const rows=x=>Array.isArray(x)?x:x.id?[x]:x.candidates||x.reviews||x.attempts||[];
const files=['hikaye_adaylar.json','strateji_adaylar.json','yapi_adaylar.json','root_adaylar.json'];
const reviewFiles=['hikaye_denetim.json','hikaye_ek_denetim.json','strateji_denetim.json','yapi_denetim.json','root_denetim.json','tum_mantik_denetim.json',...fs.readdirSync(dir).filter(f=>/^revizyon.*_denetim\.json$/.test(f))];
for(const f of files)if(!fs.existsSync(path.join(dir,f)))throw Error('Üretim dosyası eksik: '+f);
const candidates=files.flatMap(f=>fs.existsSync(path.join(dir,f))?rows(read(f)).map(c=>({...c,sourceFile:f})):[]);
if(!candidates.length)throw Error('Aday yok');
const ids=new Set();
for(const c of candidates){if(ids.has(c.id))throw Error('Tekrarlanan kimlik: '+c.id);ids.add(c.id);}
const reviews=new Map();
for(const f of reviewFiles)if(fs.existsSync(path.join(dir,f)))for(const r of rows(read(f))){
  if(!ids.has(r.id))throw Error('Bilinmeyen aday için denetim: '+r.id);
  if(!reviews.has(r.id))reviews.set(r.id,[]);
  reviews.get(r.id).push({...r,reviewFile:f});
}
const solveFiles=fs.readdirSync(dir).filter(f=>/soru_cozumu.*\.json$/.test(f));
const firstAttempts=new Map();
for(const f of solveFiles)for(const r of rows(read(f))){if(!firstAttempts.has(r.id))firstAttempts.set(r.id,[]);firstAttempts.get(r.id).push({reviewer:r.solver||r.reviewer||'Bağımsız çözüm denemesi',verdict:(r.foundSolution||r.solution)?'Çözüm önerisi bulundu':'Kısmi çözüm / açıklık notu',summary:(r.proposedAnswer||r.answer||r.solution||r.conclusion||'')+'\n\n'+(r.reasoning||(r.reasoningSteps||[]).join('\n'))+'\n\n'+(r.notes||r.reviewScope||''),objections:r.ambiguities||r.wordingNotes||[],reviewFile:f,reviewType:'Cevap dosyası açılmadan soru metniyle model çözüm denemesi; insan zorluk veya süre ölçümü değil.'});}
const revisions=fs.existsSync(path.join(dir,'revizyonlar.json'))?rows(read('revizyonlar.json')):[];
const revised=new Map(revisions.map(c=>[c.id,c]));
const editorial=fs.existsSync(path.join(dir,'editoryal_kararlar.json'))?read('editoryal_kararlar.json'):{};
const missing=[];
const all=candidates.map((original,i)=>{
  const c={...original,...revised.get(original.id)};
  const rs=reviews.get(c.id)||[];
  if(!rs.length)missing.push(c.id);
  if(revised.has(c.id)&&!rs.some(r=>(r.reviewFile.startsWith('revizyon')||r.reviewFile==='tum_mantik_denetim.json')))throw Error('Son revizyon denetlenmedi: '+c.id);
  if(!c.title||!c.question||!c.answer||!c.mechanism)throw Error('Eksik bilmece: '+c.id);
  const ed=editorial[c.id]||{};
  const attempts=firstAttempts.get(c.id)||[];
  const verdict=rs.at(-1)?.verdict;
  const pick=ed.secki||(verdict==='ele'?'elenen':'gelistir');
  if(!['onerilen','gelistir','elenen'].includes(pick))throw Error('Geçersiz seçki: '+c.id);
  if(pick==='onerilen'&&!attempts.length)throw Error('Soru-metni çözüm denemesi yok: '+c.id);
  if(pick==='onerilen'&&(!rs.length||rs.at(-1).reasoningValid!==true))throw Error('Mantık denetimi onaysız öneri: '+c.id);
  return {
    id:'Z6-'+c.id,no:i+1,ad:ed.ad||c.title,seri:'zor-kurgu-6-aralik',secki:pick,tur:ed.tur||c.type||'hikaye',
    zorluk:c.difficulty?Math.min(10,Number(c.difficulty)*2):'',soru:c.question,
    cevap:c.answer+(c.reasoning&&!c.answer.includes(c.reasoning)?'\n\n'+c.reasoning:''),
    tuzak:c.misdirection||'',neden:ed.neden||c.reasoning||'',zayif:c.strongestObjection||'',yontem:c.mechanism,kaynak:ed.kaynakNotu||c.sourceNote||'',
    arastirma:{
      id:c.id,koken:ed.koken||c.originality||'Bu çalışma için taslak; dünya çapında ilk olma iddiası yok.',kaynaklar:[...new Set([...(c.sourceUrls||[]),...(ed.kaynaklar||[])])],kaynakNotu:ed.kaynakNotu||c.sourceNote||'',
      mekanizma:c.mechanism,alternatifler:c.alternativeAnswers||[],sonNot:ed.not||c.selfVerdict||'',
      denetimler:[...attempts,...rs].map(r=>({...r,reviewType:(r.reviewFile.includes('soru_cozumu')?'Ön çözüm denemesi · ':(r.reviewFile.startsWith('revizyon')||r.reviewFile==='tum_mantik_denetim.json')?'Son metin incelemesi · ':'İlk taslak incelemesi · ')+(r.reviewType||'Çözümü açık bağımsız ajan incelemesi; gerçek izleyici deneyi değildir')})),
      ilkSoru:revised.has(c.id)?original.question:null,ilkCevap:revised.has(c.id)?original.answer:null,
      revizyon:revised.has(c.id),gorselGerekiyor:Boolean(c.needsVisual||rs.some(r=>r.needsVisual)),
      kaynakDosyasi:original.sourceFile,editoryalSira:ed.sira??999
    }
  };
}).sort((a,b)=>a.arastirma.editoryalSira-b.arastirma.editoryalSira||a.no-b.no);
if(missing.length)throw Error('Bağımsız denetimi eksik: '+missing.join(', '));
all.forEach((c,i)=>c.no=i+1);
const old=[...JSON.parse(fs.readFileSync(path.join(dir,'../ozgun_tur_2026-12-06/panel_adaylar.json'),'utf8')),...JSON.parse(fs.readFileSync(path.join(dir,'../devam_2026-12-06/panel_adaylar.json'),'utf8')),...JSON.parse(fs.readFileSync(path.join(dir,'../derin_uretim_2026-12-05/panel_adaylar.json'),'utf8'))];
const legacy=JSON.parse(fs.readFileSync(path.join(dir,'../buyuk_liste_2026-12-02/bilmeceler.json'),'utf8'));
const published=all.filter(c=>c.secki==='onerilen');
if(!published.length)throw Error('Yayımlanacak seçilmiş aday yok');
const combined=[...published,...old,...legacy];
if(new Set(combined.map(c=>c.id)).size!==combined.length)throw Error('Panelde kimlik çakışması');
const counts={};for(const c of all)counts[c.secki]=(counts[c.secki]||0)+1;
const summary={tarih:'2026-12-06',seri:'zor-kurgu-6-aralik',incelenenAday:all.length,paneleEklenen:published.length,bagimsizDenetlenen:all.filter(c=>c.arastirma.denetimler.length).length,revizeEdilen:revisions.length,secim:counts,oncekiKayit:old.length+legacy.length,panelToplam:combined.length,onerilenler:all.filter(c=>c.secki==='onerilen').map(c=>({id:c.id,ad:c.ad})),not:'Bu tur kendi kurgularında daha derin çıkarıma ayrıldı. Panele yalnız seçilenler alındı; diğer taslaklar araştırma dosyalarında saklanır. Dünya çapında ilk olma ve insan zorluğu ölçümü iddiası yok. Kullanıcı kararları bu editöryel sınıflandırmadan ayrıdır.'};
fs.writeFileSync(path.join(dir,'incelenen_adaylar.json'),JSON.stringify(all,null,2)+'\n');
fs.writeFileSync(path.join(dir,'panel_adaylar.json'),JSON.stringify(published.map((c,i)=>({...c,no:i+1})),null,2)+'\n');
fs.writeFileSync(path.join(dir,'sonuc_ozeti.json'),JSON.stringify(summary,null,2)+'\n');
console.log(JSON.stringify(summary,null,2));
