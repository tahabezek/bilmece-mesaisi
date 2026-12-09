# S — kanıt ve tasarım meydan okumaları

Kol: bilgi vermeden kanıtlama, hile yapılamaz düzen, adil paylaşım, karşı tarafın bilgisiyle oynanan oyun. Yöntem 7 ve 8 (BRIEF5). Yaklaşık 45 fikir üretildi; altısı kaldı. İlk dördü güçlü, son ikisi kolay tarafta ve ayrıca işaretlendi.

Kanalda yayımlanan bu sınıftaki mekanizmalar tekrarlanmadı: renk körüne kanıt (061), evet/hayır/bilmiyorum (060), "bilmiyorum" zinciri (051), geçişsiz zarlar (046), iki asma kilitli kutu (030), hileli parayla adil kura (042), gizli Noel Baba (088), yüzükte tek soru (089), makine için teklif (091), tek bardak çevirme (047), maaş ortalaması (062).

Doğrulama betikleri: `dogrulama/S_ayni_suphe.mjs`, `dogrulama/S_ara_kapi.mjs`, `dogrulama/S_derbi.mjs`.

---

### Aynı şüphe
- yöntem: 8, kanıt ve tasarım meydan okuması (bilgi sızdırmadan karşılaştırma)
- tur: meydan
- kaynak: özgün (çıkış noktası: Fagin, Naor ve Winkler'in "Comparing Information Without Leaking It" problemi, 1996. Onların çözümü sayı ve zarf takasına dayanıyor. Buradaki iskambil, zarf ve poşet düzeneği ile baklava senaryosu benim.)
- bilinirlik: az (problem kriptografi literatüründe bilinir; bilmece olarak Türkçe ya da İngilizce dolaşmıyor)
- zorluk: 7
SORU: Ofiste biri Defne'nin baklavasını yemiş. Defne de Necmi de Kerem, Rıza ya da Selin'den birinden şüpheleniyor. Aynı kişiden şüphelenip şüphelenmediklerini öğrenmek istiyorlar. Ama farklı kişilerse, kimse öbürünün kimden şüphelendiğini öğrenmeyecek; başka kimseye de söylemeyecekler. Masada bir deste iskambil ve birkaç zarf var. Nasıl yaparlar?
CEVAP: Masaya alt alta üç kâğıt konur, üstlerinde Kerem, Rıza ve Selin yazar. Defne de Necmi de desteden birer kırmızı ve ikişer siyah kart alır, kimseye göstermez. Defne her adın yanına bir kartını ters koyar; kırmızıyı şüphelendiği adın yanına. Necmi de kendi üç kartını aynı biçimde ters koyar. Her adın yanında iki ters kart birikir. Bu iki kart çevrilmeden bir zarfa konur, üç zarf kapatılır. Ad kâğıtları kaldırılır. Zarflar bir poşete atılır, sallanır, çıkarılıp açılır.
- Bir zarfta iki kırmızı varsa ikisi aynı kişiden şüpheleniyor.
- İki ayrı zarfta birer kırmızı varsa farklı kişilerden şüpheleniyorlar. Poşetten sonra hangi zarfın hangi ada ait olduğunu kimse bilmiyor. Defne yalnız Necmi'nin şüphelisinin kendi şüphelisi olmadığını öğrenir; bu da zaten "farklı" cevabının kendisidir.

Betik, 9 seçim çiftini ve poşetin 6 sıralamasını tek tek dener. Sonuç 54 durumun 54'ünde doğru çıkıyor. "Farklı"nın ötesinde sızan bilgi hiçbir durumda yok. Poşet adımı atlanırsa, farklı şüphelerin 6 durumunun 6'sında öbürünün şüphelisi açığa çıkıyor.
TUZAK: Akla ilk gelen yollar şunlar:
- Defne adı söyler, Necmi "aynı" ya da "değil" der. Bu durumda Defne'nin şüphelisi açığa çıkar.
- Sırayla "Kerem mi?", "Rıza mı?" diye sorarlar. Farklıysa sorular adları ele verir.
- Kâğıda yazıp aynı anda gösterirler. İki ad da açığa çıkar.
- Çaycıya fısıldarlar. Bu, soruda kapatıldı.

İzleyicinin büyük kısmı kartı adların yanına koymayı bulur, poşeti bulmaz. Kartlar adların yanına konduğu sürece sonuç ad taşır.
NEDEN İYİ: Kartlar adlarla birlikte konuyor ama adsız açılıyor. Sonucu kimin hangi adı seçtiğinden koparan tek hareket, poşeti sallamak.
ZAYIF YAN:
- "Zarfa koyarken karta bakılmaz mı?" Kartlar baştan sona ters duruyor ve her şey iki kişinin gözü önünde oluyor. Bakan hemen görülür.
- "Kırmızı kart seçerken öbürü görmez mi?" Herkes kartlarını elinde, kapalı tutarak koyuyor. Ters kartların sırtı aynı.
- "Üçüncü bir kişi daha kolay değil mi?" Kolay, ama soru bunu kapatıyor: iftira korkusu yüzünden adı kimseye söylemiyorlar.
- Kapı 2 (cevabın gerektirdiği başka ne var?): bir deste kart, üç zarf ve bir poşet. Ofiste hepsi bulunur. Baklava için bu kadar tören biraz abartılı ama komik bir abartı; motivasyon (yanlış kişiye iftira atmamak) gerçek.
- Kapı 4: zorluk yüksek. Kör hakemle "1–3 dakikada çözülüyor mu?" diye sınanmalı.
- Gösterim: soru kartında deste ve zarflar görünür, poşet görünmez. Poşet cevabın kendisi.

### Ara kapı
- yöntem: 8, kanıt ve tasarım meydan okuması (yalnız "ikisi de evet" derse ortaya çıkan karar)
- tur: meydan
- kaynak: özgün (çıkış noktası: kriptografideki "ikisi de isterse öğrensinler" problemi; reddedilme korkusunu azaltan "karşılıklı evet" düzenekleri. Kapı ve sürgü biçimi bulunamadı.)
- bilinirlik: az
- zorluk: 5
SORU: Hikmet ile Rıza kardeş. Babadan kalan evi ikiye bölmüşler, yıllardır küs yaşıyorlar. Aradaki kapıyı da ikisi de kendi tarafından sürgülemiş. İkisi de içten içe barışmak istiyor ama gururlu: "istiyorum" sözünü kimseye, teyzelerine bile söylemez, önce isteyip geri çevrilmekten de korkar. Teyzeleri ikisine ayrı ayrı aynı cümleyi söylüyor; artık istemeyen, öbürünün istediğini asla öğrenmeyecek. Teyze ne dedi?
CEVAP: Teyze şunu dedi: "Barışmak istiyorsan cuma sabahı kendi sürgünü aç, istemiyorsan kapalı bırak. Öğle ezanı okununca, ne karar verdiysen ver, kapının koluna bas."

Kapı ancak iki sürgü de açıksa açılır.
- Kapı açılırsa ikisi de istemiş demektir; karşı karşıya gelirler.
- Kapı açılmazsa, sürgüsünü kapalı tutan hiçbir şey öğrenmez, çünkü kapının açılmamasını kendi sürgüsü zaten açıklıyor. İsteyen, öbürünün istemediğini öğrenir. Ama bunu kimse bilmez; sürgüsünü sessizce geri çeker.

Kola ikisinin de basması şart. Yalnız isteyen basarsa, kolun sesi onu öbürüne ele verir.

Betik, iki kural için dört durumu dener. Herkesin kola bastığı kuralda istemeyen hiçbir durumda bir şey öğrenmiyor. Yalnız isteyenin bastığı kuralda istemeyen, öbürünün istediğini kol sesinden öğreniyor.
TUZAK: Akla ilk gelen yollar şunlar:
- Teyze ikisine sorar. Soru bunu kapattı: kimseye söylemiyorlar.
- İsteyen torbaya taş atar. Torbada tek taş çıkarsa, istemeyen öbürünün istediğini öğrenir.
- Kâğıda yazarlar. Kâğıtlar açılınca ikisinin kararı da görünür.
- Yalnız isteyen kola basar. Kol sesi onu ele verir.

İlk yarıyı (kendi sürgünü aç) izleyicinin çoğu bulur. "İstemeyen de kola bassın" kısmı ikinci, daha derin "haaa"yı verir.
NEDEN İYİ: Küslüğün kendisi (iki yandan sürgülenmiş kapı) barışın düzeneği oluyor. Kapalı bir sürgü reddi kimseye göstermeden saklıyor.
ZAYIF YAN:
- "Sürgü açılırken sesi duyulmaz mı?" Ara kapı iki ayrı dairenin arasında; sabah açılan bir sürgünün sesini öbür dairenin içinden duymak pek olası değil. Yine de en güçlü itiraz bu. Gerekirse teyzenin cümlesine "sabah kalkınca" eklenir.
- "Kapı açılmazsa, istemeyen sonradan kendi sürgüsünü açıp yoklarsa?" Bu bir hile. İsteyen sürgüsünü hemen geri çektiği için bu yolla da bir şey öğrenemez.
- "Kardeşler bunu teyzeden duyunca, teyze kapının açılıp açılmadığını öğrenmez mi?" Açılırsa öğrenir, ama zaten barışmışlardır. Açılmazsa kimin istemediğini bilemez.
- Kapı 2: babadan kalan evin ikiye bölünmesi ve aradaki kapının sürgülenmesi Türkiye'de sık görülen bir miras hâli. Başka bir şey gerekmiyor.
- Gösterim: sürgüler soru karesinde görünür. Kolu çeviren iki el cevapta görünür.

### Derbi iddiası
- yöntem: 8, karşı tarafın inancıyla oynanan oyun
- tur: meydan
- kaynak: özgün (çıkış noktası: farklı inançlara karşı risksiz bahis fikri; bilmece hâli bulunamadı)
- bilinirlik: az (bahis dünyasında "arbitraj" kavramı bilinir; derbi ve beraberlik kurgusuyla bilmece olarak dolaşmıyor)
- zorluk: 5
SORU: Necmi derbiden önce Galatasaraylı Defne'yle de Fenerbahçeli Kerem'le de birer çay iddiasına giriyor. İkisi de kendi takımına güveniyor ve Necmi'nin teklifini gülerek kabul ediyor. Maç nasıl biterse bitsin Necmi zarar etmiyor, bazen de iki çayı bedavaya içiyor. Necmi iddiaları nasıl kurdu?
CEVAP: Necmi Defne'ye şöyle dedi: "Galatasaray kazanırsa ben sana bir çay ısmarlarım; kazanamazsa sen bana." Kerem'e de aynı cümleyi Fenerbahçe için söyledi.
- Galatasaray kazanırsa Necmi Defne'ye bir çay borçlu, Kerem de Necmi'ye. Ödeşirler.
- Fenerbahçe kazanırsa tersi olur. Yine ödeşirler.
- Maç berabere biterse iki takım da kazanamamış olur. Defne de Kerem de Necmi'ye birer çay ısmarlar.

İki taraftar da takımının kazanacağına inandığı için beraberliği hesaba katmıyor. Necmi ikisine de beraberliği sattı.
TUZAK: Akla ilk gelen cevaplar şunlar:
- "İmkânsız, biri kazanınca öbürüne kaybeder." Ödeşir; kaybetmez.
- "Defne'yle Fenerbahçe, Kerem'le Galatasaray kazanır diye iddiaya girer." Beraberlikte iki iddia da bozulur. Necmi zarar etmez ama hiç kazanmaz. "Bazen iki çay" cümlesi bu cevabı eler.
NEDEN İYİ: Maçın üç sonucu var, iki taraftarın kafasında ise iki. Üçüncü sonuç Necmi'nin.
ZAYIF YAN:
- "Hesap sorusu mu?" Sayı yok. Üç satırlık bir tabloyu kafada kurmak yetiyor. "Haaa", beraberliğin fark edilmesinden geliyor. Yine de BRIEF'in "hesap" sınırına en yakın aday bu.
- "Taraftar, beraberliğin kendi aleyhine sayıldığı bir iddiayı kabul eder mi?" "Kazanırız!" diyen taraftara en doğal teklif tam olarak "kazanamazsanız sen ısmarlarsın"dır. Taraftar kazanmaktan başka sonucu hesaba katmaz.
- "Birbirlerinin iddiasını duyarlarsa?" Soru "birer iddia" diyor; iddialar ayrı ayrı kuruluyor.
- Kapı 2: kahvehanede derbi öncesi çay iddiası sıradan bir sahne. Başka bir şey gerekmiyor.
- Gösterim: bitiş karesinde 0-0 skor tabelası görünmemeli.

### Börek tepsisi
- yöntem: 8, adil paylaşımın kırılması (karşı tarafın zevkini bilmek)
- tur: meydan
- kaynak: özgün (çıkış noktası: "biri keser, öbürü seçer" kuralı yalnızca herkesin kendi gözünde yarıyı garanti eder; bu bölüşme kuramında bilinen bir sonuç. Çerçeve kesimi ve baklava kurgusu bulunamadı.)
- bilinirlik: az
- zorluk: 4
SORU: Annem fırından çıkan bir tepsi böreği kesmeden Necmi ile Defne'ye bıraktı: "Kavga etmeyin; Necmi kessin, Defne seçsin." Defne böreğin yalnız çıtır kenarlarını sever, ortasını yemez. Her seferinde istediği parçayı seçip seviniyor, ama tepsinin çoğunu yine Necmi yiyor. Necmi hile yapmıyor. Nasıl kesiyor?
CEVAP: Necmi tepsiyi ortadan ikiye bölmüyor. Bıçağı dört kenara paralel, birkaç parmak içeriden bir tur dolaştırıyor. Bir yanda dört kenarın hepsini taşıyan ince bir çerçeve kalıyor, öbür yanda ortadaki büyük blok.

Defne çerçeveyi seçer, çünkü sevdiği her şey orada. Düz bir kesimde her yarıda kenarların ancak yarısı olurdu. Necmi kalan büyük ortayı yer.

"Biri keser, öbürü seçer" kuralı herkese kendi gözünde yarıyı garanti eder, terazide yarıyı garanti etmez. Kesen, seçenin neyi sevdiğini biliyorsa ikisinin de memnun kaldığı ama miktarın eşit olmadığı bir bölüş kurabilir.
TUZAK: Akla ilk gelen cevaplar şunlar:
- "Düz keser, bir yarıyı biraz büyük tutar." Defne büyüğünü seçerdi.
- "Kural adil, imkânsız."
- "Defne iyi seçemiyor."
NEDEN İYİ: İki varsayım aynı anda çöküyor: kesimin düz bir çizgi olduğu ve adilin eşit demek olduğu.
ZAYIF YAN:
- "Ele veren cümle var mı?" "Yalnız kenarlarını sever" cümlesi yönü gösteriyor. Ama çerçeve kesimine sıçramak yine gerekiyor; bu cümle olmadan cevap soruda olmayan bir parçaya dayanırdı (BRIEF4, ders 2). Bilinçli olarak tek ipucu bu.
- "Defne fark etmez mi?" Fark etse de memnun, çünkü istediği her şeyi alıyor. Soru da "seviniyor" diyor.
- Kapı 2: tepsi böreği fırından sonra kesilir (hakem notu: baklava pişmeden dilimlendiği için börekle değiştirildi); çerçeveyi ayırmak tek bir bıçak turu. Kenar dilimlerinin çıtır olduğunu herkes bilir. Başka bir şey gerekmiyor.
- Gösterim: tepsi yukarıdan çekilir. Cevapta bıçak çerçeveyi çizer.

### Dolu depo
- yöntem: 8, hile yapılamaz düzen (kayıt yerine sıfırlanan durum)
- tur: meydan
- kaynak: özgün (çıkış noktası: araba kiralamadaki "dolu al, dolu bırak" kuralı, ortak kullanılan bir aile arabasına taşındı)
- bilinirlik: orta (kural araba kiralayanlarca bilinir; bilmece olarak dolaşmıyor)
- zorluk: 3
SORU: Kerem ile Ayla babalarının arabasını sırayla kullanıyor. Her ay "Benzini sen bitirdin" kavgası çıkıyor. Kilometre yazmaya, fiş saklamaya üşeniyorlar; yazsalar da birbirine inanmazlar. Babaları tek bir kural koyuyor. Kimse hiçbir şey yazmadığı hâlde kavga bitiyor. Kural ne?
CEVAP: Kural şu: "Arabayı kim aldıysa, deposu ağzına kadar dolu teslim eder." Her devirde depo aynı duruma döner. Herkes kendi yaktığını kendi cebinden doldurmuş olur; ne eksik ne fazla. Kayda gerek kalmıyor, çünkü depo her teslimde sıfırlanan bir sayaç. Kontrol tek bakış: gösterge "dolu"da mı?
TUZAK: Akla ilk gelen cevaplar şunlar:
- "Masrafı yarı yarıya bölsünler." Az kullanan haksızlığa uğrar; kavga sürer.
- "Sırayla depo doldursunlar." Çok yakan kazançlı çıkar.
- "Kilometre yazsınlar." Soruda kapatıldı.
NEDEN İYİ: Değnekteki gibi kaydı nesnenin kendisi tutuyor. Buradaki fark, kaydın her seferinde sıfırlanması.
ZAYIF YAN:
- "Kolay değil mi?" Kolay. Kiralama yapmış biri ilk 30 saniyede bulabilir; Kapı 4 riski taşıyor. Bu yüzden zorluk 3 ve listenin altında.
- "Gösterge dolu ile dolunun biraz altını ayırmaz." Pompa "tık" diye kesilene kadar doldurmak her seferinde aynı noktaya getirir.
- Kapı 2: her kullanımdan sonra benzinciye uğramak biraz zahmetli ama kavgadan ucuz. Başka bir şey gerekmiyor.

### Sızan ayrıntı
- yöntem: 8, bilgi tasarımı (sızan bilgi sızdıranın imzasını taşır)
- tur: meydan
- kaynak: özgün kurgu (çıkış noktası: casus romanlarındaki "kanarya tuzağı")
- bilinirlik: orta (yöntem İngilizcede "canary trap" adıyla bilinir; Türkçe bilmece olarak dolaşmıyor)
- zorluk: 3
SORU: Defne sırlarını üç yakın arkadaşına anlatır: Ayla, Can ve Zeynep. Biri hep ağzından kaçırıyor; sır bir hafta içinde bütün ofise yayılıyor ama kim olduğu hiç anlaşılmıyor. Defne yeni sırrını üçüne de aynı akşam, ayrı ayrı anlatacak ve sırrın yine yayılacağını biliyor. Bu sefer kimin yaydığını öğrenecek. Nasıl?
CEVAP: Defne sırrı üçüne birer ayrıntısı farklı anlatır. Sır "Kerem bana evlenme teklif etti" olsun. Ayla'ya "Moda sahilinde", Can'a "vapurda", Zeynep'e "Galata Kulesi'nde" der. Bir hafta sonra ofisten kulağına gelen hikâyede hangi yer varsa, sızdıran o kişidir. Sır yayılırken ayrıntısını da taşır; ayrıntı, sızdıranın imzası olur.
TUZAK: Akla ilk gelen cevaplar şunlar:
- "Sırrı yalnız birine anlatıp bekler." Soru bunu kapatıyor: üçüne aynı akşam anlatacak.
- "Üçünü yüzleştirir." Daha önce de anlaşılmamıştı.
NEDEN İYİ: Sızıntı, sızdıranı yakalamanın aracına dönüşüyor.
ZAYIF YAN:
- Kapı 4 ve 8 riski en yüksek aday bu. Birçok izleyicinin ilk cevabı doğrudan "herkese farklı bir şey söyler" olabilir. Yöntem dizilerde ve romanlarda da görülüyor. Kör hakem "bilinen taktik" derse elenmeli.
- "Dedikodu yolda ayrıntıyı değiştirmez mi?" Değiştirebilir. Bu yüzden ayrıntı, akılda kalan tek kelimelik bir yer ya da gün olarak seçiliyor.
- "Defne yalan söylemiş olmuyor mu?" Özü doğru, yalnız bir ayrıntı farklı. Arkadaşları karşılaştırırsa Defne yakalanır; ama sırrı zaten bir kişi yayıyor.
- Kapı 2: başka bir şey gerekmiyor.

---

## Elenenler

**Bilinen klasik ya da yayımlanmış mekanizma:**
- **İki ustaya karşı dama (hamle aktarma):** "satranç bilmeyen adam" klasiği; C'deki "Satranç ustaları" bu gerekçeyle elenmişti.
- **Ali Baba mağarası / kestirme yolu göstermeden kanıtlama:** sıfır bilgi kanıtlarının ders kitabı örneği. Üstelik tekrar ve olasılık istiyor.
- **Resimdeki gizli kediyi yerini göstermeden kanıtlama (delikli karton ya da ekranı yakınlaştırma):** "Where's Waldo" sıfır bilgi örneği. Doğrulayıcı, gösterilen kedinin aynı resimden geldiğini denetleyemiyor.
- **Odayı ikiye bölme, takım seçme, ev işlerini bölme (biri böler öbürü seçer):** pasta klasiğinin olduğu gibi aktarılması.
- **Tek bisiklet, iki kardeş (bisikleti yol kenarına bırakmak):** Kordemsky ve Perelman çizgisinde bilinen bir problem.
- **Taş-kâğıt-makas'ı yazışarak oynamak, zar hilesine karşı çağrıyı gizli yazmak, kimliği eşzamanlı yazarak doğrulamak:** üçü de zarfla taahhüt ailesinden ("Söylersem tutmaz"). Kura ve zar ayrıca BRIEF4'te yasak.
- **Hesabı gizlice kimin ödediğini torba ile bulmak, anonim veto, çalınan kalemi herkes elini çantaya sokarak iade:** gizli oy ve torba ailesi (K'deki "Pide mi kebap mı"). Öğretmenlerce bilinen bir taktik.
- **Dört kişilik pizza sırası, ABBA seçim sırası, kavanozda son tahmin edenin avantajı:** hesap ya da olasılık.
- **Ortalamanın üçte ikisi, Penney oyunu, iki kız arkadaş ve metro:** olasılık ya da bilinen klasik.
- **Gündem kontrolü (üç arkadaş, ikili oylama sırası):** 046'nın geçişsizlik ailesi; tercih tablosu kurulumu uzun.
- **"Yazı gelirse ben kazanırım, tura gelirse sen kaybedersin" ve Smullyan'ın "ne bakır ne gümüş" cümlesi:** kelime oyunu ya da bilinen klasik.

**Cevap tek değil, aha zayıf:**
- **Dar sokak:** Necmi arabayı kilitleyip kahveye girer, öbürü geri gitmek zorunda kalır. Kendini bağlayan kazanır fikri doğru, ama cevap espri ve kabalık gibi okunuyor; "daha inatçı" cevabından ayrılmıyor.
- **Pazarlıkta cüzdanda tam para:** bilinen bir hayat ipucu (BRIEF4, ders 5).
- **Su sırası için delikli tas:** mum, kum saati ya da ezan da işliyor; tek cevap yok.
- **Nöbette sönmeyen ateş:** "Uyuyan nöbetçi" için zil, köpek gibi birçok tasarım da işliyor.
- **Yalnız Necmi'nin bildiği kestirme yol (kronometreyle kanıt):** koşarak ya da bisikletle gelmekten ayrılmıyor.
- **Satın alırken telefonu denemek (kimlik rehin):** bilinen gündelik uygulama, aha yok.
- **İkinci el arabada dürüst satıcıyı tek şartla ayırmak:** ekspertiz bilgisi, birden çok cevap.
- **Parti saatini kimin kaçırdığını bulmak için farklı hediye söylemek:** "Sızan ayrıntı"nın kötü ikizi. Necmi'nin ayrıntıyı ağzından kaçırması garanti değil.

**Gerçek dünyada şüpheli ya da zorlama:**
- **Yırtık banknot (yarısı şimdi, yarısı iş bitince):** "parayı hem verdi hem vermedi" güzel bir fikir. Ama TCMB'nin iki parçalı banknotu tam değerle değiştirip değiştirmediği doğrulanamadı (yönetmelik "tek parça" diyor). Para yırtmak kültürel olarak da itiraz doğurur. Ayrıca kapora da makul bir cevap.
- **Kim kırdı (herkes kırmadığından emin olduğu birini göstersin, kimsenin göstermediği suçlu):** "Suçlu yalan söyler, öbürleri ispiyonlamaz ama yalan da söylemez" kuralı cevap için uydurulmuş gibi duruyor. "Kardeşler bunun suçluyu ele vereceğini anlamaz mı?" itirazı kapanmıyor.
- **Küçük kardeşe uzun ince bardak (Piaget):** çocuğu kandırmak; tatsız ve psikoloji bilgisi.
- **Okuyamayan annenin mektubu (iki ayrı komşuya okutmak):** cevap fazla açık.
- **Kumbaraları askıyla tartmak (miktarı söylemeden hangisinde çok para var):** fizik kurulumu kırılgan (kumbaralar aynı model mi, askı dengeli mi). Aha zayıf.
- **Dört haneli ortak şifre (iki kilit seri):** herkesin bildiği "iki anahtar" kuralı.
- **İkisi de yaşını söylemeden kim büyük (milyonerler problemi):** fiziksel çözümü 4–5 adım ve güven istiyor. Tek nefeste anlatılmıyor.
- **Kesme ve seçme dışında "ikisi de yarıdan fazlasını aldı" paradoksu:** "Baklava tepsisi" ile aynı fikir, daha zayıf hâli.
- **Ortak çikolatayı herkesin kendi ucundan yemesi:** fazla kolay. Hileyi önlemiyor, yalnız gösteriyor.
- **İki kardeş, bilgisayar sırası için iki mum:** çocuk ve mum güvenliği; satranç saati bilgisi.
- **Telefonda AND (iki kart dizilişiyle "ikisi de evet"):** beş kart düzeneği izleyicinin 3 dakikada bulacağı bir şey değil. Aynı ihtiyacı "Ara kapı" karşılıyor.
