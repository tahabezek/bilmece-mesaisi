import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
const dir='research/kapsamli_denetim_2026-12-06/';
const read=n=>JSON.parse(fs.readFileSync(dir+n));
const plan=read('tam_arsiv_secim_plani.json'),inv=read('envanter.json');
const checks=[1,2,3].flatMap(n=>read(`tam_arsiv_capraz${n}_sonuc.json`)).concat([2,3].flatMap(n=>read(`bolum_son_capraz${n}_sonuc.json`)));
let revisions=[];
if(fs.existsSync(dir+'tam_arsiv_son_revizyonlar.json'))revisions=read('tam_arsiv_son_revizyonlar.json');
const revisionCheckFiles=['tam_arsiv_revizyon_kontrolleri.json',...fs.readdirSync(dir).filter(x=>/^tam_arsiv_ek_revizyon_kontrol.*\.json$/.test(x))];
const revisionChecks=revisionCheckFiles.filter(x=>fs.existsSync(dir+x)).flatMap(x=>read(x));
const editorialExclusions=read('son_editor_elemesi.json');
const hash=x=>crypto.createHash('sha256').update(x.question+'\n'+x.answer).digest('hex');
const verified=[];const rejected=[];
for(const base of plan.winners){
 const r=revisions.find(x=>x.sourceAuditId===base.sourceAuditId);
 const x=r?{...base,...r}:base;
 assert.equal(x.contentHash,hash(x),'Son metin özeti '+x.sourceAuditId);
 const c=r?revisionChecks.find(y=>y.sourceAuditId===x.sourceAuditId&&y.contentHash===x.contentHash):x.previousCheck||checks.find(y=>y.sourceAuditId===x.sourceAuditId&&y.contentHash===x.contentHash);
 assert.ok(c,'Son kontrol eksik '+x.sourceAuditId);
 const excluded=editorialExclusions.find(y=>y.sourceAuditId===x.sourceAuditId);
 if(excluded)rejected.push({id:x.sourceAuditId,reason:excluded.reason,check:c});
 else if(c.decision==='kabul'&&(c.confidence==='yuksek'||c.confidence===undefined)){verified.push({...x,finalCheck:c});}
 else rejected.push({id:x.sourceAuditId,reason:c.reasoning||c.requiredEdit,check:c});
}
assert.equal(new Set(verified.map(x=>x.clusterId)).size,verified.length,'Bir tekrar kümesinden bir soru');
const titles={
 1:'Badana',2:'İŞKUR',3:'İki ülkenin arasında',4:'Çantanın kârı',5:'A harfi',6:'İsimlerden yaş bulmak',7:'Şalter',8:'Tütsü',9:'Çay ocağı',10:'Kim kime bakıyor?',11:'Karanlıkta ters dosyalar',12:'Kuruyan salatalık',13:'İzin kurası',14:'Havada duran klasör',15:'Yaka kartları',16:'On iki avuç tuz',17:'Kaç balık?',18:'On iki yılda üç lira',19:'Son gelen kazanır',20:'Kayıp baklava',21:'Cuma salıdan önce',22:'Buzlu limonata',23:'Doğum günü mumları',24:'Art arda üç gün',25:'Kayıp on lira',26:'Şişedeki armut',27:'Evvelsi gün yirmi beş yaşındaydım',28:'Çıta ve kargo',128:'Çıta ve kargo',29:'İki bir lira',30:'Kilitli kutu',31:'Kitap kurdu',32:'İki gün aynı yol',33:'Altlık oyunu',34:'Çay ile süt',35:'Kaşar kalıbı',36:'Yemekteki yalancılar',37:'Kaç?',38:'Kâğıt top',39:'Kolonlu oda',40:'Tavla turnuvası',41:'Sahte şeker çuvalı',42:'Hileli para',43:'Lokum kutusu',44:'Şerbetli yüzler',45:'Farklı sayılar',46:'Taş, kâğıt, zar',47:'Kerem’in bardakları',48:'Bildiğini sanan balıkçı',49:'Yüz çay',50:'Bayramlaşma',51:'Kimin sayısı büyük?',52:'Şerbetli yüzler: üçüncü kişi',53:'Son vapurdaki uykucu yolcu',54:'Vapurdaki tanıdıklar',55:'İskele lambaları',56:'Necmi’nin iki annesi',57:'Hikmet birim değiştirdi',58:'Üç not',59:'Baklavayı kim yedi?',60:'Tek soruyla üç sayı',61:'Renk körü',62:'Maaş ortalaması',63:'Simit vergisi',64:'Islak nottaki şifre',65:'Necmi’nin zarfları',66:'Duvarın öbür yanı',67:'Beş misafir',68:'Hikmet Bey’in bardağı',69:'Adım yarışması',70:'Necmi’nin oyunu',71:'Erken gelen yolcu',72:'Dama sırası',73:'Ayseller',74:'Bilek güreşi',75:'Köprüdeki tren',76:'Necmi’nin torunları',77:'Asma köprü bekçisi',78:'Karanlıkta okuyan',79:'Küslerin yeminleri',80:'Sarkan ip',81:'Tavla karnesi',82:'Ak, Kara ve Sarı hoca',83:'Taş, kâğıt, makas çetelesi',84:'Çay ocağının yeri',85:'Eğri terazi',86:'Servis defteri',87:'Yarım bardak',88:'Gizli çekiliş',89:'Yüzük',90:'Pideyi bölüşmek',91:'Makineyi paylaşmak',92:'Tavlada zar seçmek',93:'Amca ve dayı',94:'Üç tuşlu kilit',95:'Revani',98:'Tıpatıp',100:'Eski yıl',101:'Çok şekerli',103:'Duran saat',104:'Dilekçe',105:'Geç gülen',106:'Yirmi yıllık yabancı',107:'Vesikalık',108:'Kim âşık?',109:'Kırık vazo',110:'Beş kapı',111:'Haftada bir gün',112:'Sade mi sütlü mü?',113:'Küs ustalar',114:'Kapı deliği',115:'Okuyamayan nine',116:'Kahvede yemin',117:'Okul çıkışı ebesi',118:'Akşam pratiği',119:'Yarık değnek',120:'Bir koyun eksik',121:'Kardeş ziyareti',122:'Solak kâtip',123:'Bacanaklar',124:'Bayram kapısı',125:'Kaybolan şey',126:'Dokuzun yarısı'
};
const panel=verified.map((x,i)=>{
 const source=inv.find(y=>y.auditId===x.sourceAuditId);
 const type=x.solutionType==='mekanizmali-olasi'?'durum':x.solutionType==='kelime-kurali'?'kelime':'mantik';
 return {id:x.id,no:i+1,ad:x.sourceKind==='bolum-metni'?(titles[Number(x.sourceAuditId.slice(2))]||x.title):x.title,tur:source.original?.tur||type,
  seri:'tam-arsiv-6-aralik',secki:'onerilen',temizListe:true,soru:x.question,cevap:x.answer,
  denetim:{decision:'kabul',solutionType:x.solutionType},
  denetimKaydi:{sourceAuditId:x.sourceAuditId,relatedSources:x.relatedSources,sourceQuestionHash:x.sourceQuestionHash,contentHash:x.contentHash,finalReviewer:x.finalCheck.reviewer||'Farklı ajanla kontrol'}};
});
const count=a=>Object.fromEntries([...new Set(a.map(x=>x.sourceKind))].map(k=>[k,a.filter(x=>x.sourceKind===k).length]));
const metadata={date:'2026-12-06',reviewedSourceVersions:inv.length,reviewedGroups:plan.metadata.relatedGroups,reviewedByMerit:plan.metadata.qualityCounts,
 eligibleVersions:plan.metadata.eligibleVersions,checkedCandidates:plan.winners.length,reusedExactChecks:plan.winners.filter(x=>x.previousCheck).length,
 cleanCount:panel.length,selectedSources:count(verified),excludedAfterFinalCheck:rejected.length,
 notes:'Bütün284kaynak sürümü yeniden editöryel değerlendirildi. Son listede bir tekrar kümesinden yalnız bir anlatım var; soru ve gerekçeli cevap son kontrolle eşleşiyor. Kalite sınıfları ve elenenler okuyucu paneline taşınmaz. Bu çalışma zorluk veya beğeniye ilişkin insan deneyi değildir. Sayı hedefi uygulanmadı.'};
fs.writeFileSync(dir+'temiz_liste.json',JSON.stringify(panel,null,2)+'\n');
fs.writeFileSync(dir+'temiz_liste_ozeti.json',JSON.stringify(metadata,null,2)+'\n');
fs.writeFileSync(dir+'tam_arsiv_son_kararlar.json',JSON.stringify({metadata,decisions:plan.decisions,finalChecks:checks,verified:verified.map(x=>({sourceAuditId:x.sourceAuditId,id:x.id,contentHash:x.contentHash,check:x.finalCheck})),rejected},null,2)+'\n');
console.log(JSON.stringify(metadata));
