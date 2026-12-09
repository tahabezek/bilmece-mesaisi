import fs from 'node:fs';
import crypto from 'node:crypto';
const dir='research/kapsamli_denetim_2026-12-06/';
fs.mkdirSync(dir,{recursive:true});
const read=f=>JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''));
const panelFiles=[
 'research/zor_kurgu_2026-12-06/panel_adaylar.json',
 'research/ozgun_tur_2026-12-06/panel_adaylar.json',
 'research/devam_2026-12-06/panel_adaylar.json',
 'research/derin_uretim_2026-12-05/panel_adaylar.json',
 'research/buyuk_liste_2026-12-02/bilmeceler.json'
];
const rows=[];const seen=new Set();
for(const file of panelFiles)for(const c of read(file)){
 if(seen.has(c.id))throw Error('Panel kimliği tekrar: '+c.id);seen.add(c.id);
 rows.push({auditId:'P-'+c.id,sourceId:c.id,sourceKind:'panel',sourceFile:file,title:c.ad,question:c.soru,referenceAnswer:c.cevap,original:c});
}
const archive='research/zor_kurgu_2026-12-06/incelenen_adaylar.json';
for(const c of read(archive))if(!seen.has(c.id)){
 seen.add(c.id);rows.push({auditId:'P-'+c.id,sourceId:c.id,sourceKind:'son-taslak',sourceFile:archive,title:c.ad,question:c.soru,referenceAnswer:c.cevap,original:c});
}
const boundary=[];
for(const file of fs.readdirSync('bolumler').filter(f=>f.endsWith('.json')).sort()){
 const sourceFile='bolumler/'+file,c=read(sourceFile),lines=c.voice?.lines||[];
 const answerIndex=lines.findIndex(l=>/^\s*(buldum|cevap|çözüm)/iu.test(l.text||''));
 if(answerIndex<0)throw Error('Cevap sınırı bulunamadı: '+file);
 const spoken=lines.slice(0,answerIndex).map(l=>`${l.who||'Konuşan'}: ${l.text||''}`).join('\n');
 const answerLines=lines.slice(answerIndex).filter(l=>!/^\s*bunu\b/iu.test(l.text||''));
 const caption=(c.caption||'').replace(/^\s*zek[âa]\s*sorusu\s*:\s*/iu,'').trim();
 const card=(c.card||[]).join('\n');
 const question=`Açıklamadaki soru:\n${caption}\n\nSoru aşamasındaki konuşma (çözüm cümlesinden önce):\n${spoken}`;
 const id='B-'+String(c.num||parseInt(file)).padStart(3,'0');
 rows.push({auditId:id,sourceId:c.id||file.slice(0,-5),sourceKind:'bolum-metni',sourceFile,title:c.slug||file.slice(4,-5),question,captionQuestion:caption,spokenQuestion:spoken,cardQuestion:card,referenceAnswer:answerLines.map(l=>`${l.who||'Konuşan'}: ${l.text||''}`).join('\n'),answerBoundaryId:lines[answerIndex].id,original:c});
 boundary.push({auditId:id,sourceFile,answerBoundaryId:lines[answerIndex].id,beforeAnswerLines:answerIndex,afterAnswerLines:answerLines.length});
}
if(new Set(rows.map(c=>c.auditId)).size!==rows.length)throw Error('Denetim kimliği tekrar');
for(const c of rows){if(!c.question||!c.referenceAnswer)throw Error('Eksik metin: '+c.auditId);c.questionHash=crypto.createHash('sha256').update(c.question).digest('hex');}
// İki eski denetçi bu iki yeni soruyu gördü; üçüncü çözücüye ayır.
const groups=[[],[],[]],weights=[0,0,0];
const reserved=new Map([['P-Z6-R01',2],['P-Z6-Y01',2],['B-104',2],['P-U05',0]]);
for(const c of rows.filter(c=>reserved.has(c.auditId))){const g=reserved.get(c.auditId);groups[g].push(c);weights[g]+=c.question.length;}
for(const c of rows.filter(c=>!reserved.has(c.auditId)).sort((a,b)=>b.question.length-a.question.length)){
 const g=weights.indexOf(Math.min(...weights));groups[g].push(c);weights[g]+=c.question.length;
}
for(let i=0;i<groups.length;i++){
 groups[i].sort((a,b)=>a.auditId.localeCompare(b.auditId));
 fs.writeFileSync(dir+`grup${i+1}_sorular.json`,JSON.stringify(groups[i].map(c=>({id:c.auditId,question:c.question,questionHash:c.questionHash})),null,2)+'\n');
 fs.writeFileSync(dir+`grup${i+1}_cevaplar.json`,JSON.stringify(groups[i].map(c=>({id:c.auditId,question:c.question,referenceAnswer:c.referenceAnswer,questionHash:c.questionHash})),null,2)+'\n');
}
fs.writeFileSync(dir+'envanter.json',JSON.stringify(rows,null,2)+'\n');
fs.writeFileSync(dir+'bolum_soru_cevap_sinirlari.json',JSON.stringify(boundary,null,2)+'\n');
const summary={tarih:'2026-12-06',panel:rows.filter(c=>c.sourceKind==='panel').length,sonTaslak:rows.filter(c=>c.sourceKind==='son-taslak').length,bolumMetni:rows.filter(c=>c.sourceKind==='bolum-metni').length,toplamMetinSurumu:rows.length,gruplar:groups.map((g,i)=>({grup:i+1,adet:g.length,soruKarakteri:weights[i]})),kapsam:'Güncel panelin bütün kayıtları, son zor turda panele seçilmeyen5tam taslak ve bölüm klasöründeki123metin. Sürümler ayrı incelenir; nihai seçkide yinelenen mekanizmalar birleştirilir.',sinir:'Bölüm denetimi açıklama ve çözüm öncesi konuşma metinlerini kapsar; görsel veya ses dosyaları izlenmiş/ölçülmüş sayılmaz.'};
fs.writeFileSync(dir+'envanter_ozeti.json',JSON.stringify(summary,null,2)+'\n');
console.log(JSON.stringify(summary,null,2));
