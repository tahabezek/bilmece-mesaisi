# Y — İkilem, strateji, ЧГК tipi ve kural/akıl yürütme hatası

Yazım: 4 Ara 2026. Kaynaklar: `arastirma6/B_strateji_hukum.md`, `arastirma6/C_bicim_haritasi.md`. İsli çan, Ağaç tanık, Fazla isteyenin kesesi ve Emanetçinin tuzağı başka yazarda; dokunulmadı.

Önce 33 fikir üretildi; 9'u kaldı. Biçim dağılımı:
- 24 ayna stratejisi: 2;
- 17 ters teşvik: 1;
- 31 kimin işine yarar: 1;
- 32 beklenmedik sonuç zinciri: 1;
- 12 taahhüt/rehin: 1;
- 34 Wason: 1;
- 36 seçilim: 1;
- 37 çürük ispat: 1.

Türkçe bilinirlik aramaları (4 Ara):
- "İki ustaya karşı hamle taşıma" hilesinin Türkçe bir anlatımı bulunamadı. Yalnız simültane oyunu anlatan yazılar çıktı: [Aydınlık](https://www.aydinlik.com.tr/haber/bir-kisi-ayni-anda-kac-kisiye-karsi-satranc-oynayabilir-simultane-satranc-463626), [TÜBİTAK Bilim Çocuk](https://bilimcocuk.tubitak.gov.tr/wp-content/uploads/sites/157/2025/09/8bac18d8-d427-4732-b73d-3a4061693db7.pdf).
- Sürpriz sınav paradoksu Türkçede bilinir. [Webtekno](https://www.webtekno.com/beklenmedik-sinav-paradoksu-h140623.html) ve [Ekşi Sözlük](https://eksisozluk.com/entry/140641300) anlatıyor, sınavı da Çarşamba'ya koyuyorlar. Bu yüzden aday aşağıda Cuma kıvrımıyla yazıldı.

---

### Son maçın tahmini
- tur: meydan
- yöntem: 8. kanıt ve tasarım meydan okuması (hamle bulma)
- biçim: 24. Kim kazanır / ayna stratejisi
- kaynak: Dixit ve Nalebuff, *Thinking Strategically*, "To Lead or Not to Lead" bölümü. 1983 America's Cup'ta önde giden tekne arkadakinin rotasını kopyalamadı ve kaybetti (B §22). Uyarlama: yelken yarışı yerine ofisin skor tahmini ligi. Soru "neden kopyaladı?" değil, "nasıl garantiye alır?".
- bilinirlik: az. Oyun kuramı kitaplarında örnek olarak geçer; Türkçe bilmece olarak rastlanmadı (tahmin).
- zorluk: 5

SORU: Ofisin skor tahmini ligi son maça geldi. Şampiyonluk için yalnız Defne ile Necmi yarışıyor; Defne önde, ama Necmi son maçın skorunu tam bilirse onu geçer. Tahminler sırayla panoya yazılıyor, yazılan değişmiyor. Necmi ilk yazdı: "2-2. Sürpriz var, içime doğdu." Aynı skoru yazmak serbest. Defne futboldan hiç anlamaz. Şampiyonluğu nasıl garantiye alır?

CEVAP: Necmi'nin yazdığı skoru aynen yazar. Necmi bilirse Defne de bilir, bilemezse ikisi de bilemez; aradaki fark hiç kapanmaz. Öndeki için en güvenli hamle, arkadakini kopyalamaktır.

TUZAK: "En olası skoru yazar" ya da "Necmi'nin tersini yazar". İkisi de şansa bağlı. Necmi bilip Defne bilemezse şampiyonluk gider.

NEDEN İYİ: Kopya çekmek ayıp sayılır, burada önde olanın en akıllı hamlesi oluyor; üstelik futboldan anlamayan kazanıyor.

ZAYIF YAN:
- "Necmi bunu görüp tahminini değiştirir": "yazılan değişmiyor" kuralı bunu kapatıyor.
- "Puanlama farklıysa?": Aynı tahmin her puanlama sisteminde aynı puanı alır.
- Kapı 2: Cevap için Necmi'nin önce yazması yetiyor. Aceleci ve kendinden emin Necmi için bu doğal.

ZORLAMA: En yapay nokta "yazılan değişmiyor" kuralı. Ama tahmin liglerinde tahmin maçtan önce kesinleşir, sonradan oynanmaz; tahminlerin herkesin önünde panoya yazılması da ofis liglerinde olağan. Kopyayı yasaklayan bir kural yok. Yorumda "Bu ayıp mı, akıl mı?" tartışması çıkar; bu bir artı.

---

### Küs ustalar
- tur: meydan
- yöntem: 8. kanıt ve tasarım meydan okuması
- biçim: 24. Kim kazanır / ayna stratejisi
- kaynak: "İki ustaya karşı aynı anda satranç" hilesi: Stanford CS64 ders notu, Derren Brown'ın gösterisi (B §20).
  - Kıvrım: Ustalar küs. Ayrı yerlerde oturmalarının nedeni hile değil küslük.
  - Hilenin yan ürünü de şu: yıllardır birbiriyle oynamayan iki usta, haberleri olmadan birbiriyle oynamış oluyor.
- bilinirlik: orta-az. Bulmaca meraklıları satranç sürümünü bilir; Türkçe anlatımı bulunamadı (yukarıdaki arama).
- zorluk: 6

SORU: Mahallenin iki dama ustası Hüsnü ile Cemal yıllardır küs; aynı masaya oturmuyorlar. Dama bilmeyen kahveci Rıza ikisine aynı akşam meydan okudu: "İkinize birden yenilirsem bir ay çaylar benden." Hüsnü içeride, Cemal bahçede, birbirlerini görmeden oynadılar. Gece bitti, Rıza tek çay ısmarlamadı. Nasıl?

CEVAP: Rıza iki masada aynı oyunu oynadı. Bahçede Cemal'in yaptığı hamleyi içeride kendi hamlesi gibi Hüsnü'ye karşı oynadı, Hüsnü'nün cevabını da bahçeye taşıdı. Aslında küs ustalar birbirleriyle oynadı. Biri kazanırsa öbürü kaybeder, yani Rıza bir masayı mutlaka alır; oyun berabere biterse iki masada da berabere kalır.

TUZAK: "Gizlice birinden yardım aldı", "telefona baktı", "ustalardan biriyle anlaştı".

NEDEN İYİ: Dama bilmeyen adam iki ustayı birbirine yendiriyor; küslerin yıllardır oynamadığı maç, haberleri olmadan oynanıyor.

ZAYIF YAN:
- "Ustalar, Rıza'nın usta gibi oynadığını fark etmez mi?": Şüphelenebilirler, ama kanıtlayamazlar; birbirlerini görmüyorlar.
- "Kim başlar?": Bahçede ilk hamleyi Cemal yapar. Rıza o hamleyi içeride kendi ilk hamlesi olarak oynar.
- Bilinirlik: Satranç sürümünü bilen cevabı hemen bulur. Yeni olan yalnız küslük kurgusu ve dama sahnesi. Bunu bilerek seçin.
- Kapı 2: Cevap için iki masa arasında gidip gelmek yetiyor; simültane oyunda zaten böyle yapılır.

ZORLAMA: En yapay nokta, iki ustanın dama bilmeyen biriyle iddiaya girmesi. Ama kahvede bedava çay için acemiyle oynamak olağan. Ayrı yerlerde oturmalarını küslük açıklıyor; hile için uydurulmuş bir kural yok. Tavla zar yüzünden bu hileye uymaz, bu yüzden dama seçildi.

---

### Necmi'nin ispatı
- tur: mantik
- yöntem: 3. gizli varsayım
- biçim: 37. Çürük ispat
- kaynak: Beklenmedik idam / sürpriz sınav paradoksu (O'Connor 1948; Gardner, Scientific American, Mart 1963).
  - Bilinen Türkçe anlatımlarda sınav Çarşamba yapılıyor.
  - Kıvrım: Denetim, Necmi'nin ilk elediği gün olan **Cuma** geliyor. Paradoksu bilen de "Cuma olmaz, o gün bellidir" diye takılır.
- bilinirlik: orta (Türkçede "sürpriz sınav paradoksu" adıyla anlatılıyor). Cuma kıvrımı az bilinir.
- zorluk: 7

SORU: Hikmet Bey: "Gelecek hafta bir gün masaları denetleyeceğim; hangi gün olduğunu önceden bilemeyeceksiniz." Necmi hesapladı: Perşembe akşamına kadar gelmezse Cuma'yı bilirim, demek Cuma olamaz; Cuma olmayınca Perşembe de olamaz, Çarşamba da… "Bu denetim yapılamaz" deyip masasını hiç toplamadı. Cuma sabahı Hikmet Bey denetime geldi. Hikmet Bey sözünü tuttu mu, Necmi'nin hesabı nerede çöktü?

CEVAP: Tuttu: Necmi Cuma sabahı denetim beklemiyordu, çünkü kendi ispatına göre denetim hiç olamazdı. Hesap ilk adımda çöküyor. "Perşembe akşamı Cuma'yı bilirim" diyebilmek için Hikmet Bey'in sözüne güvenmek gerekir; Necmi'nin vardığı sonuç ise o sözün tutulamayacağı. Söze güvenmeyen biri Cuma'yı da bilemez; ispat kendi ilk basamağını kesiyor.

TUZAK: "Cuma olamaz, Perşembe akşamı belli olur; Hikmet Bey kuralı bozdu." Paradoksu bilen de "çarşamba gelir" kalıbına takılır.

NEDEN İYİ: Kusursuz görünen ispat, ispatı yapanı en savunmasız hâle getiriyor. Necmi'yi şaşırtan şey kendi mantığı; Cuma ise en "imkânsız" gün.

ZAYIF YAN:
- Paradoksun derin hâli, yani Necmi her şeyi bilen kusursuz bir mantıkçı olsaydı ne olacağı, felsefecilerce hâlâ tartışılıyor; kabul görmüş tek bir çözümü yok.
- Bu yüzden soru "hangi gün doğru?" diye değil, "Söz tutuldu mu, ispat nerede kendini yiyor?" diye kuruldu. Bu iki sorunun cevabı net.
- "Perşembe akşamı Necmi 'ya yarın ya hiç' demez mi?" itirazı: Der, ama ancak söze güvenirse. Necmi ispatına güvendiği için söze güvenmiyor; cevabın kalbi bu.
- Kapı 2: Yeni bir "peki nasıl?" doğmuyor; iş yerinde habersiz denetim olağan.

ZORLAMA: En yapay nokta Necmi'nin günleri geriye doğru elemesi. Ama tembel birinin "bu iş olmaz" diye kendine gerekçe araması gerçek bir huy. Hikmet Bey'in sözü sıradan bir habersiz denetim duyurusu; uydurma kural yok.

---

### Posta sepeti
- tur: mantik
- yöntem: 3. gizli varsayım (kuralı tersinden okumak)
- biçim: 34. Hangi kartı çevirmeli? (Wason)
- kaynak: Wason seçim görevi (1966). Zarflı sürümü Johnson-Laird, Legrenzi ve Legrenzi'nin (1972) kapalı zarf ve pul kuralı. Uyarlama:
  - pul yerine "KİŞİYE ÖZEL" yazısı ve yapıştırılmış kapak;
  - soru tersine çevrildi: "hangilerini çevir?" değil, "hangi ikisi boşuna?". Böylece Necmi'nin "dördüne de bakalım" önerisi doğal bir sahne oluyor.
- bilinirlik: az (psikoloji derslerinde harf-sayı kartlı hâliyle bilinir).
- zorluk: 6

SORU: Hikmet Bey'in kuralı: "Üstüne KİŞİYE ÖZEL yazılan zarfın kapağı yapıştırılır." Posta sepetinde dört zarf var. İkisinin önü görünüyor: birinde "KİŞİYE ÖZEL" yazıyor, öbüründe yalnız adres. İkisinin arkası görünüyor: birinin kapağı yapışık, öbürününki açık. Necmi: "Kural çiğnenmiş mi, dördünü de çevirip bakalım." Hangi ikisini çevirmek boşuna?

CEVAP: Yalnız adres yazanı ve kapağı yapışık olanı. Adres yazan zarfın kapağı açık olsa da kural çiğnenmez. Kapağı yapışık zarfın önünde ne yazarsa yazsın, kural yerine gelmiştir. Bakılması gerekenler: "KİŞİYE ÖZEL" yazanın kapağı ve kapağı açık olanın önü.

TUZAK: Çoğu kişi kapağı yapışık olanı çevirmek ister ("önünde KİŞİYE ÖZEL var mı?"), açık zarfı ise boşuna sayar.

NEDEN İYİ: İnsan kuralı doğrulayan zarfı arar. Oysa kuralı ancak onu bozabilecek zarf sınar: kapağı açık olan.

ZAYIF YAN:
- "Adres yazan zarfın içinde de özel bir şey olabilir": Kural zarfın üstündeki yazıya bakıyor; soru da kuralın çiğnenip çiğnenmediğini soruyor.
- Kapı 2: Yeni bir soru doğmuyor.
- Gösterim: Dört zarf ekranda durur, cevabı göstermez.

ZORLAMA: En yapay nokta, zarfların yarısının yüzü yukarıda, yarısının ters durması. Ama posta sepetine atılan zarflar zaten böyle karışık durur. Kural uydurma değil: kişiye özel yazışmanın kapalı gönderilmesi her ofiste uygulanır.

---

### İlk yardım dolabı
- tur: durum
- yöntem: 5. seçilim etkisi ve ters akıl yürütme (kayda giren ile olan farklı)
- biçim: 17. Ters teşvik
- kaynak: İş güvenliğinde bilinen "kazasız ay ikramiyesi" sorunu: ödül kazayı değil, kazanın bildirilmesini azaltır. ABD iş güvenliği kurumu OSHA, teşvik programları için bu konuda uyarıyor (bu oturumda kaynak sayfası açılmadı). ЧГК'nın "tersine tepen ödül" kalıbı (C §17). Olay örgüsü özgün.
- bilinirlik: az
- zorluk: 4

SORU: Hikmet Bey depoya yeni bir kural koydu: kazasız geçen her ay bütün ekibe ikramiye. Üç aydır deftere tek kaza yazılmadı, ikramiyeler dağıtıldı. Ama ilk yardım dolabındaki yara bandı ve sargı bezi eskisi gibi bitiyor. Necmi: "Biri evine götürüyor." Depoda gerçekte ne oluyor?

CEVAP: Kazalar eskisi gibi oluyor, ama kimse deftere yazdırmıyor. Kazayı bildiren bütün ekibin ikramiyesini yakar; yaralanan sessizce dolaptan bandını alıp işine dönüyor. Kural kazayı değil, kazayı söylemeyi cezalandırdı.

TUZAK: Necmi'nin dediği hırsızlık, ya da "kazalar azaldı, bant başka işe gidiyor".

NEDEN İYİ: Defter kusursuz görünüyor, ama kanıt dolapta: bant aynı hızla bitiyorsa yara da aynı hızla açılıyor.

ZAYIF YAN:
- "Neden hırsızlık olmasın?": Hırsız üç ay önce de olabilirdi. Bu üç ayda değişen tek şey ikramiye. Bant tüketimi aynı kaldı, değişen yalnız kayıt.
- Kapı 2: İnsanların ekip ikramiyesi için küçük bir yarayı gizlemesi gündelik ve gerçek bir davranış.

ZORLAMA: En yapay nokta, kazaların deftere yazıldığı bir düzen; ama depolarda kaza defteri ve ilk yardım dolabı olağan. Kimse tuhaf bir şey yapmıyor; herkes kendi çıkarına en makul olanı yapıyor.

---

### Rıfat Amca'nın yemlikleri
- tur: durum
- yöntem: 5. ters akıl yürütme (iyiliğin kime yaradığından kişiyi bulmak)
- biçim: 31. Kimin işine yarar?
- kaynak: ЧГК: Şirketinin 20. yılında mahalle çocuklarına sapan dağıtan adam camcıdır (C §31). Uyarlama:
  - Kötü niyetli sapan yerine kendi başına sevimli bir iyilik var: kuşlara yem.
  - Esnaf hiçbir şey uydurmuyor, var olan bir iyiliği sürdürüyor.
- bilinirlik: az
- zorluk: 5

SORU: Rıfat Amca sokaktaki çınarların dallarına kuş yemlikleri asmış, her sabah doldururdu. Çınarların altı sokağın park yeri. Rıfat Amca hastalanınca yemlikleri sokaktaki bir esnaf doldurmaya başladı; yemi de kendi cebinden alıyor. Bu esnaf ne iş yapıyor?

CEVAP: Oto yıkamacı. Yemlik doldukça kuşlar dallarda toplanıyor ve altındaki arabaları kirletiyor; her sabah yıkanacak yeni arabalar demek.

TUZAK: "Kuş yemi satıyor" (yemi kendi cebinden aldığına göre yemden kazanmıyor) ya da "hayvansever bakkal".

NEDEN İYİ: Masum bir iyilik, ağaçların altındaki arabalarla birleşince birinin kasasını dolduruyor.

ZAYIF YAN:
- "Belki yalnızca iyi bir insan": Olabilir, ama soru "ne iş yapıyor?" diye soruyor ve sahnede bu iyilikten kazanç sağlayan tek meslek bu.
- Kuşun ağaç altındaki arabayı kirletmesi bilgi değil, ağaç altına park eden herkesin bildiği bir şey.
- Gösterim: Yemlikler ve arabalar gösterilir, dükkânın tabelası gösterilmez.

ZORLAMA: En yapay nokta, esnafın bu kadar hesaplı olması. Ama esnaf yeni bir şey kurmuyor, mahallenin sevdiği bir iyiliği ucuza sürdürüyor. Mizahi ama gerçekçi bir kurnazlık; kimseye zarar vermiyor, en fazla arabaları kirletiyor.

---

### Boş sefer
- tur: mantik
- yöntem: 5. seçilim etkisi
- biçim: 36. Seçilim yanılgısı
- kaynak: Sınıf mevcudu paradoksu (Feld ve Grofman, 1977); "otobüs hep dolu" diye bilinen denetim paradoksu ailesi. Uyarlama: okul istatistiği yerine belediye anketi. Sayı yok.
  - Kıvrım: Aynı seferler hem şoföre hem yolcuya soruluyor. Böylece "Necmi hep sabah biniyor" kaçamağı kapanıyor.
- bilinirlik: az
- zorluk: 6

SORU: Belediye bir hafta boyunca her seferden sonra şoföre de, inen yolculara da sordu: "Otobüs dolu muydu?" Şoförlerin cevaplarının çoğu "boştu", yolcularınki "doluydu". Necmi: "Biri yalan söylüyor; şoförler işi hafif göstermek istiyor." Defne: "Herkes doğruyu söylüyor." Aynı seferler için ikisi nasıl doğru olabilir?

CEVAP: Her seferi bir şoför anlatıyor, ama o seferdeki yolcuların her biri ayrı ayrı anlatıyor. Boş seferi bir şoför ve bir avuç yolcu "boştu" diye anlatır. Dolu seferi yine bir şoför, ama kalabalık bir yolcu grubu "doluydu" diye anlatır. Seferlerin çoğu boş gitse de yolcuların çoğu az sayıdaki dolu seferdedir.

TUZAK: Necmi'nin dediği gibi şoförlerin yalan söylemesi ya da yolcuların abartması.

NEDEN İYİ: İki taraf aynı otobüslerden söz ediyor ama farklı şeyleri sayıyor; boş otobüsün şikâyetçisi olmaz.

ZAYIF YAN:
- Matematik riski sınırda: Arkasında bir ortalama fikri var. Ama soruda da cevapta da sayı, oran ya da hesap yok; tek cümleyle anlatılıyor.
- Anket kurgusu biraz resmî. Daha sıcak sürümü ("Belediye 'otobüslerin çoğu boş' diyor, Necmi 'hep tıklım tıklım' diyor") daha doğal, ama orada "işe gidiş saati" cevabı kolay bir kaçamak oluyor. Bu yüzden anket sürümü seçildi.

ZORLAMA: En yapay nokta, her seferden sonra yapılan anket. Belediyeler doluluk ölçer, yolcu anketi de yapar; uydurma kural yok, kimse tuhaf davranmıyor.

---

### Defne'nin itirafı
- tur: durum
- yöntem: 8. kanıt ve tasarım meydan okuması (güvence kurmak)
- biçim: 12. Taahhüt (karşılıklı rehin)
- kaynak: Schelling, *The Strategy of Conflict* (1960). Hatırladığım örnek şu: Fidyeci kurbanı salmak ister ama susacağına güvenemez. Kurban, fidyeciye kendi aleyhine kullanılabilecek bir sır verirse güven kurulur (B §29). Bu oturumda metin yine doğrulanamadı; arama sonuç vermedi. Uyarlama: fidye yerine ofiste silinen dosya; rehin bir iyilik olarak veriliyor.
- bilinirlik: az
- zorluk: 5

SORU: Defne, Necmi'nin büyük bir müşteri dosyasını yanlışlıkla sildiğini gördü. Necmi bembeyaz: "Hikmet Bey duyarsa biterim." Defne "Kimseye söylemem" dedi; Necmi inanmadı, araları hiç iyi değil. Defne ona bir şey daha anlattı: geçen ay kendi yaptığı, Hikmet Bey'in hâlâ bilmediği bir hata. Necmi o an rahatladı. Neden?

CEVAP: Artık Defne'nin susması bir söze değil, kendi çıkarına bağlı: Defne Necmi'yi ele verirse Necmi de Defne'nin hatasını söyler. İkisi birbirinin sırrını tutuyor; Defne kendi elini bağladı.

TUZAK: "Teselli etti: herkes hata yapar, yalnız değilsin."

NEDEN İYİ: Söze inanmayan adama Defne kendi aleyhine bir koz vererek güvence veriyor; zayıf görünen hamle en sağlam güvence oluyor.

ZAYIF YAN:
- Teselli cevabı tümden yanlış değil. Ama soru, Necmi'nin Defne'ye güvenmediğini açıkça söylüyor; teselli güven sorununu çözmez.
- Kapı 2: "Ben de şunu yaptım, aramızda kalsın" diye karşılıklı sır vermek gündelik bir davranış.
- Gösterim: Defne'nin anlattığı hata duyulmaz; fısıltı olarak verilir.

ZORLAMA: En yapay nokta, Defne'nin arası kötü olduğu birine kendi hatasını açması. Ama derdi Necmi'yi rahatlatmak ve bunun en ucuz yolu bu. "Sır ver, sır al" gerçek bir insan davranışı; uydurma kural yok.

---

### Annelerin ikinci dilekçesi
- tur: durum
- yöntem: 5. ters akıl yürütme (sonuçtan zincire)
- biçim: 32. Beklenmedik sonuç zinciri
- kaynak: özgün. Çıkış noktası: ЧГК'nın beklenmedik sonuç zinciri soruları (C §32) ve bozuk yolun arabaları yavaşlattığı gündelik gözlemi.
- bilinirlik: az
- zorluk: 4

SORU: Sokağın ortasında kocaman bir çukur vardı; bisikletli çocuklar sık sık içine düşüyordu. Mahallenin anneleri belediyeye dilekçe verdi ve çukur kapatıldı. Bir hafta sonra aynı anneler belediyeye ikinci bir dilekçe verdi. Bu kez ne istiyorlar?

CEVAP: Hız kesici (kasis). Çukur varken arabalar o sokakta mecburen yavaş gidiyordu; yol düzelince hızlanmaya başladılar. Çocukları çukurdan kurtaran düzeltme, onları arabalara açtı.

TUZAK: "Asfalt bozuldu", "çukur yeniden açıldı", "sokak lambası".

NEDEN İYİ: Herkesin şikâyet ettiği çukurun gizli bir işi varmış: arabaları yavaşlatıyormuş. Bu ancak çukur gidince fark ediliyor.

ZAYIF YAN:
- "Neden kasis; levha ya da ayna olmasın?": Hepsi aynı cevabın kardeşi, arabaları yavaşlatacak bir şey. Bu cevaplar doğru sayılır.
- "Çukuru geri istiyorlar" diye şakayla cevap veren de aslında doğru düşünmüştür.
- Gösterim: İkinci sahnede hızlanan arabalar gösterilmemeli, yoksa cevap ekranda kalır.
- Kapı 2: Yeni bir soru doğmuyor.

ZORLAMA: Yok denecek kadar az. En yapay nokta, annelerin ilk dilekçede hızı düşünmemesi. Ama çukurun yavaşlatma işini kimse fark etmez, ancak çukur gidince görülür. Belediyeye kasis dilekçesi gerçek ve sık.

---

## Elenenler

1. **Kaybederek kazanmak** (Hatch, B21): "Kazanan birini dışarıda bırakır" kuralı Türk ofisinde uydurma duruyor; doğal bir kurgu bulunamadı.
2. **Konuşmadan buluşma, AVM/bayram yeri** (Schelling, B25/C19): En iyi cevap tartışmalı (kaybolunan yer, araba, danışma); savunulabilir tek bir cevap yok.
3. **Konuşmadan buluşma, iki kişi İzmir otogarı**: Otogar cevabı savunulur, ama buluşmanın neden konuşulmadığını ve tek otogarı anlatmak avukat cümlesi istiyor.
4. **Beş aynı bardak, biri farklı** (Schelling odak noktası): İlk akla gelen cevap doğru; Hikmet Bey'in oyunu uydurma.
5. **Gitar satıcısıyla buluşma**: Yalnız bir taraf tanınabiliyor; ilk cevap doğru.
6. **Pencere: üçüncü yol** (B37): Çok sayıda geçerli çözüm var (yan oda, ağırlık, masa değişimi); tek en iyi cevap yok.
7. **Limonun kabuğu ve suyu** (B38): Ya kek bilgisi gerekiyor ya da soru cevabı söylüyor; müzakere eğitimlerinden de biliniyor.
8. **Bayramda önce hangi aile**: Töre bilgisi gerekiyor, birden çok çözüm var.
9. **Azalan ücretle bıktırmak** (B35): Çocukların "bedavaya oynamayız" deyip gitmesi gerçekçi durmuyor; kişisel gelişim paylaşımlarında dolaşıyor.
10. **Kreş cezası / geç kalana simit** (Gneezy): Freakonomics'ten biliniyor; İlk yardım dolabı ile aynı biçim.
11. **Rapor almayana ikramiye / tam devama bisiklet** (salgın zinciri): İlk akla gelen cevap doğru; İlk yardım dolabı'na çok benziyor.
12. **Hata başına ödül**: Dilbert'ten biliniyor, ilk cevap doğru.
13. **Odasını toplayana çikolata**: Kobra kalıbı; kolay.
14. **Rakip takıma bağış** (B28): "Koyu Galatasaraylı" ipucu cevabı sırıtıyor; ipucu olmadan da çözülemiyor.
15. **Pazarlıkta parayı arkadaşa vermek** (B27): Satıcı "yarın gel" diyebilir; taahhüt inandırıcı değil, kart itirazını kapatmak avukat dili istiyor.
16. **Dar yokuşta kontağı kapatmak** (B26): Tek cevap yok; kabalık tonu var.
17. **Sahte "çıkışta çanta kontrolü" ve arka merdiven** (ЧГК levha, C18): Arka merdiven söylenince cevap bedava, söylenmeyince çözülemez; ayrıca polisiye kokuyor.
18. **Çağrı merkezi memnuniyet anketi** (seçilim): "Herkes üşenip 'memnun' tuşuna basıyor" rakip cevabı da doğru; Boş sefer ile aynı biçim.
19. **Sürahinin dibinde kalan su**: Ofis şakası olarak biliniyor; ilk cevap doğru.
20. **Son teklif hakemliği** (B30): Hakemin ölçütü söylenince cevap bedavaya gidiyor.
21. **Üçlü düello, cam kenarı masası** (B23): Kuralı bilmece için uydurmak gerekiyor.
22. **Newcomb, anne tahmincisi** (C21): Savunulabilir tek bir en iyi cevap yok; anketlerde yarı yarıya bölünüyor.
23. **Tavla pulunda dokunma farkı** (C29, Paralimpik madalya kalıbı): "Görme engelli için" cevabı ilk 5 saniyede geliyor.
24. **Kim yapmak zorunda kaldı: iki belediyenin farklı çöp günü / asansör tek-çift kat** (C30): Çözüm ya bariz ya bilgiye dayanıyor.
25. **Kuş yemliği, niyetsiz sürüm** ("Hangi esnaf sevindi?"): Yemci rakip cevabı açık kalıyor. "Kendi cebinden" sürümüne dönüştü.
26. **Okul önündeki çukuru kapattırmayan muhtar**: "Okul" sözü cevabı sırıtıyor. Annelerin ikinci dilekçesi'ne dönüştü.
27. **Simitçiler neden yan yana** (B32): Hotelling bilgisine yaslanıyor; ikilem yok.
28. **Ayın elemanı olmamak için bilerek kötü çalışmak**: Cevap keyfî.
29. **Bulaşığı bilerek kötü yıkamak**: Bilinen bir kalıp.
30. **Uzayan değnek** (B1): İsli çan'ın ikizi ve çan başka yazarda.
31. **Nine'nin albümü** (Wason, fotoğraf sürümü): Eski siyah-beyaz fotoğrafın tırtıklı kenarı arkadan da görünür; ipucu sızıyor. Zarf sürümüne dönüştü.
32. **İki ustaya karşı dama, klasik sürüm** (B20): Kıvrımsız hâli bilinen bir hile. Küs ustalar'a dönüştü.
33. **"Pazar sahili çok kalabalık, kimse gitmiyor"** (C22, El Farol): Kelime oyununa kayıyor.
