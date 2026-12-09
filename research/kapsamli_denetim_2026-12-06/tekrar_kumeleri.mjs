import fs from 'node:fs';
const dir='research/kapsamli_denetim_2026-12-06/';
const inv=JSON.parse(fs.readFileSync(dir+'envanter.json'));
const links=[];
const versions={V01:124,V02:125,U01:98,U02:100,U03:101,U04:103,U05:104,U06:105,U07:106,U08:107,U09:108,U10:109,U11:110,U12:111,U13:112,Y02:113,D01:114,G01:115,Z02:116,H01:117,M08:118,N02:119,G08:120,L03:121,C37:122,U14:123};
for(const [id,n] of Object.entries(versions))links.push({members:['P-'+id,'B-'+String(n).padStart(3,'0')],reason:'Aynı bilmeceye ait panel ve bölüm anlatımı. Kaynak koşulları farklılaşabildiği için her sürüm ayrı denetlendi.'});
for(const [members,reason] of [
 [['B-028','B-128'],'Aynı1,5metrelik çıtanın1metrelik küpün uzay köşegenine yerleşmesi; iki ayrı video anlatımı.'],
 [['P-D4-02','B-011'],'Görülmeyen ters yüzleri eşitlemek için toplam ters sayısı kadar nesneyi ayırıp çevirme; sikke/dosya ve sayılar değişmiş.'],
 [['P-D4-03','B-032'],'İki farklı gündeki ters yönlü aynı yol yürüyüşlerini aynı anda yürüyen iki kişi gibi düşünme.'],
 [['P-D4-04','B-056'],'Eşit aralıklı iki ulaşım hattında faz farkının ilk geleni seçme olasılığını değiştirmesi.'],
 [['P-D5-Y04','B-094'],'Son iki tuşu okuyan üç tuşlu kilitte dokuz ikiliyi on basışta örtme.'],
 [['P-D5-H08','B-091'],'Ortak malda birinin fiyat, diğerinin alım/satım yönü seçmesi; aynı fiyatı iki yönde uygulama.'],
 [['P-D5-H07','P-D5-S04'],'İkinci en yüksek bedelin ödendiği aynı kapalı teklif mekanizması; gerçek değerin üstünde/altında teklif vermenin aynı iki yönlü riski.'],
 [['P-D5-H09','P-N02','B-119'],'Bir tahta/değneğin eşleşen iki yarısına birlikte çentik açarak tek taraflı eklemeyi fark etme.'],
 [['P-D5-S05','P-Y02','B-113'],'İki ustanın hamlelerini birbirine taşıma; satranç/dama ve puan/çay bahsi varyantı.'],
 [['B-017','B-048'],'İkisi hariç hepsi balık türü biçimindeki sayımın iki ve üç tür varyantı.'],
 [['B-044','B-052'],'Şerbetli yüzlerde ortak bilgi ve cevap turlarıyla kendini çıkarma; kişi sayısı ve soru farklılaşan varyantlar.']
])links.push({members,reason});
const parent=new Map(inv.map(x=>[x.auditId,x.auditId]));
function find(x){const p=parent.get(x);if(p!==x)parent.set(x,find(p));return parent.get(x)}
for(const {members} of links){for(const id of members)if(!parent.has(id))throw Error('Bilinmeyen tekrar kimliği '+id);for(const id of members.slice(1))parent.set(find(id),find(members[0]));}
const clusters=new Map();
for(const x of inv){const root=find(x.auditId);if(!clusters.has(root))clusters.set(root,[]);clusters.get(root).push(x.auditId)}
const groups=[...clusters].map(([id,members])=>({id,members,reasons:links.filter(x=>x.members.some(y=>members.includes(y))).map(x=>x.reason)}));
fs.writeFileSync(dir+'tekrar_kumeleri.json',JSON.stringify({sourceVersions:inv.length,groups:groups.length,linkedGroups:groups.filter(x=>x.members.length>1).length,notes:'Elle doğrulanan aynı bilmece ve yakın sayısal/oyun varyantları birlikte tutulur. Salt ortak konu veya genel mantık tekniği eşitliğiyle iki farklı soru birleştirilmez. Hiçbir kaynak metin silinmez.',clusters:groups},null,2)+'\n');
console.log(JSON.stringify({versions:inv.length,groups:groups.length,repeatGroups:groups.filter(x=>x.members.length>1).length}));
