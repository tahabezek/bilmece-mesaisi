import fs from 'node:fs';
const d='research/zor_kurgu_2026-12-06/';
const read=f=>JSON.parse(fs.readFileSync(d+f,'utf8'));
const y=structuredClone(read('yapi_adaylar.json').find(c=>c.id==='Y01'));
y.title='Perde arkasındaki iki liste';
y.question='Bir tiyatro sahnesinde soldan sağa 1, 2, 3, 4 diye işaretlenmiş dört yerde sırasıyla tahta kuş, kâğıt gül, bakır kupa ve maske duruyor. Perde kapanınca iki görevli şu işleri yapıyor:\n\nAylin önce 1 ile 2 numaralı yerlerdeki eşyaları, sonra 2 ile 3’tekileri, en son 3 ile 4’tekileri değiştirecek.\n\nBora ise önce kuşla gülün, sonra gülle kupanın, en son kupayla maskenin yerini değiştirecek; bu eşyaları o anda nerede bulursa bulsun.\n\nİkisi de kendi listesinin sırasını koruyor, ama birinin iki hareketi arasına ötekinin hareketleri girebiliyor. Aynı anda hareket yapılmıyor ve altı değişimin hepsi tam bir kez tamamlanıyor. Sahne amiri hareketlerin hangi sırayla iç içe geçtiğini kaybetmiş. Perde açılınca ne göreceğimizi yine de kesin söyleyebilir miyiz?';
y.answer='Evet: eşyalar yine kuş, gül, kupa, maske sırasında olur. Aylin’in herhangi bir hareketiyle Bora’nın herhangi bir hareketi, hangi sırada yapılırsa yapılsın aynı sonucu verir: biri belirli iki yeri, öteki belirli iki eşyayı değiştirir. Bu nedenle iki kişinin kendi iç sırasını bozmadan Aylin’in bütün hareketlerini önce, Bora’nınkileri sonra yapılmış gibi düşünebiliriz. Aylin tek başına bitirince sıra gül, kupa, maske, kuş olur. Bora’nın üç değişimi bunu kuş, gül, kupa, maske sırasına geri getirir. Araya girmelerin sayısı bu sonucu değiştirmez.';
y.reasoning='Kritik fark, yer numarasıyla eşya adının farklı türden adresler olmasıdır. Aylin’in iki yere uyguladığı değişim, Bora eşyaları önce değiştirse de sonra değiştirse de aynı son düzene varır. Her komşu Aylin/Bora hareketini bu nedenle sırada yer değiştirebiliriz. Tek tek bu değişikliklerle bütün Aylin hareketleri sola, bütün Bora hareketleri sağa toplanır; hiç kimsenin kendi listesindeki sıra ters dönmez. Bundan sonra yalnız iki kısa diziyi izlemek yeterlidir. Yalnız birkaç örnek hareket sırası denemek bütün izinli iç içe geçişler için kanıt olmaz.';
y.mechanism='Sabit yerleri değiştiren işlemlerle adı belli nesneleri değiştiren işlemlerin birbirinden bağımsız sıraya alınabilmesi; iki görev listesinin toplu etkisinin birbirini geri alması.';
y.misdirection='Hareketlerin birbirine karışmasının sonucun da belirsiz olması anlamına geldiğini sanmak; bir yerin numarasıyla o an orada duran eşyanın kimliğini özdeş görmek.';
y.strongestObjection='İlk Y01 yalnız iki sırayı izleyerek çözülebiliyordu. Bu revizyon, iki ayrı listenin sırası korunurken altı hareketin bütün iç içe geçişlerini soruyor; kritik adım birkaç durumu denemekten işlemleri neden yan yana getirebildiğini anlamaya geçmek. Yer ve eşya ayrımı soruda açık olmalı. Yeni matematik teoremi değil, bu tur için kurulan sahne ve işlem birleşimi. Somut bir dört eşya gösterimi anlatımı kolaylaştırabilir.';
y.sourceUrls=[];
y.sourceNote='Bu turdaki iki hareketli Y01 modelini ana ajan iki üç-hareketli listeye dönüştürdü. İki görevlinin kendi listeleri korunurken global sıra bilinmiyor; yer işlemi/nesne işlemi ayrımı ile geri alma birlikte kullanılıyor. Hazır bir hikâye uyarlanmadı; yer ve kimlik dönüşümlerinin genel ilkesi bilinen bir ilke, dünya çapında ilk olma iddiası yok.';
y.originality='Bu çalışma için ortak geliştirilmiş olay ve işlem modeli; genel sıralama ilkeleri yeni teorem olarak sunulmuyor.';
y.difficulty=4;y.quality=4;y.selfVerdict='Son bağımsız denetim bekleyen zorlaştırılmış kurgu; bütün yirmi iç içe geçişte aynı sonucun garantisi isteniyor.';y.needsVisual=false;
const r=structuredClone(read('root_adaylar.json')[0]);
r.question=r.question.replace('En fazla iki editör kitabı birlikte sızdırabilir.','Kitabı ya tek bir editör ya da birlikte hareket eden iki editör sızdırıyor.').replace('Romancı bütün işaretleri ve hangi nüshaya ne yazdığını biliyor.','Romancı bütün işaretleri ve hangi nüshaya ne yazdığını biliyor; elindeki tek kanıt korsan metin.');
r.selfVerdict='Son metin: yalnız metinden, her izinli karışıma karşı tek fail adı garanti edilmesi soruluyor. Tek noktanın çoğunluğunu bütün metne ve üç ayrı fail dünyasına taşıma gerekiyor.';
fs.writeFileSync(d+'revizyonlar.json',JSON.stringify([y,r],null,2)+'\n');
const raw=['hikaye_adaylar.json','strateji_adaylar.json','yapi_adaylar.json','root_adaylar.json'].flatMap(read);
const rev=new Map([[y.id,y],[r.id,r]]);
fs.writeFileSync(d+'denetim_sorulari.json',JSON.stringify(raw.map(c=>rev.get(c.id)||c).map(c=>({id:c.id,title:c.title,question:c.question})),null,2)+'\n');
const swaps=[[0,1],[1,2],[2,3]],results=[];
function walk(a,b,state,path){
  if(a===3&&b===3){results.push({path,result:state});return;}
  if(a<3){const s=[...state],[i,j]=swaps[a];[s[i],s[j]]=[s[j],s[i]];walk(a+1,b,s,path+'A');}
  if(b<3){const s=[...state],[x,z]=swaps[b],i=s.indexOf(x),j=s.indexOf(z);[s[i],s[j]]=[s[j],s[i]];walk(a,b+1,s,path+'B');}
}
walk(0,0,[0,1,2,3],'');
if(results.length!==20||results.some(c=>c.result.join()!=='0,1,2,3'))throw Error('İşlem modeli yanlış');
fs.writeFileSync(d+'Y01_dogrulama.json',JSON.stringify({not:'Genel gerekçe ayrıca cevapta; sonlu model denetimi insan zorluk testi değil.',incelenenTumSiralar:20,farkliSonDizilimler:[...new Set(results.map(c=>c.result.join()))],results},null,2)+'\n');
console.log(JSON.stringify({tamTaslak:raw.length,Y01izinliSira:results.length}));
