import fs from 'node:fs';
const dir='research/kapsamli_denetim_2026-12-06/';
function* matchings(a){if(!a.length){yield [];return;}for(let j=1;j<a.length;j++){const pair=[a[0],a[j]];const rest=a.filter((_,i)=>i!==0&&i!==j);for(const tail of matchings(rest))yield [pair,...tail];}}
const partitions=[...matchings([0,1,2,3,4,5,6,7])];
const transcripts=new Map();let runs=0;
for(const part of partitions)for(let ai=0;ai<4;ai++)for(let bi=0;bi<4;bi++)if(bi!==ai){
 const unused=[0,1,2,3].filter(i=>i!==ai&&i!==bi);
 for(const culprit of part[ai])for(const other of part[bi])for(const f0 of part[unused[0]])for(const f1 of part[unused[1]])for(const ui of unused){
  const real=[culprit,other].sort(),fake=[f0,f1].sort();
  const announcedPairs=[real,fake].sort((a,b)=>a.join().localeCompare(b.join()));
  const announcedBlocks=[ai,ui].sort((a,b)=>a-b);
  const aList=part[ai];
  const picked=announcedPairs.filter(p=>p.some(x=>aList.includes(x)));
  if(picked.length!==1||picked[0].filter(x=>aList.includes(x)).join()!==String(culprit))throw Error('İlk kişinin bilgisi ayrılmıyor');
  const bBlocks=announcedBlocks.filter(i=>part[i].some(x=>real.includes(x)));
  if(bBlocks.length!==1||part[bBlocks[0]].filter(x=>real.includes(x)).join()!==String(culprit))throw Error('İkinci kişinin bilgisi ayrılmıyor');
  const key=JSON.stringify([part,announcedPairs,announcedBlocks]);
  if(!transcripts.has(key))transcripts.set(key,{culprits:new Set(),worlds:[]});
  const rec=transcripts.get(key);rec.culprits.add(culprit);rec.worlds.push({aList,bList:real,culprit});runs++;
 }
}
const bad=[...transcripts].filter(([,r])=>r.culprits.size<2);
if(bad.length)throw Error('Dinleyen tek suçlu öğrenebiliyor: '+bad.length);
const sizes={};for(const r of transcripts.values())sizes[r.culprits.size]=(sizes[r.culprits.size]||0)+1;
const example=[...transcripts].find(([,r])=>r.culprits.size===2);
const result={not:'Grup1 çözücüsünün cevap dosyasını açmadan önerdiği farklı protokolün sonlu model kontrolü. İnsan testi, özgünlük veya kusursuz olasılıksal gizlilik iddiası değil.',ilkBolumlemeSayisi:partitions.length,ayriListeDallarindakiTumIzinliYurutmeler:runs,farkliAcikKonusmaSayisi:transcripts.size,dinleyiciyeKalanSucluSayilari:sizes,hatalar:bad.length,ayniListeDali:'İkinci kişinin iki ismi aynı bloktaysa, gerçek suçlunun her iki listede bulunması öncülü ilk kişinin de o blok olması gerektiğini verir. İki kişi listelerinin aynı olduğunu anlar ve kişi belirlemeden durur. Blok kimliği ilan edilmez.',ornek:{konusma:JSON.parse(example[0]),uyumluDunyalar:example[1].worlds}};
fs.writeFileSync(dir+'S15_alternatif_dogrulama.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({bolumleme:partitions.length,yurutme:runs,konusma:transcripts.size,dinleyiciAdaySayilari:sizes,hata:bad.length}));
