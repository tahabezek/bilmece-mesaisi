# P — ifade mantığı

Kol: P, ifade mantığı (BRIEF5 yöntem 6) ve bilgi mantığı (yöntem 7). Bu kolda 44 fikir üretildi; 9'u kaldı.

Her adayın cevabı `dogrulama/P_<ad>.mjs` betiğiyle kaba kuvvetle doğrulandı; çözüm sayıları ZAYIF YAN'da. Düzenleri bulmak için arama betikleri de yazıldı. Örnekler: dört kişilik bütün ifade kümeleri, 4×4 menü alt kümeleri, iki kişilik gün kümeleri.

Yayımlanmış ve kuyruktaki mantık bölümleriyle çakışma ayrıca kontrol edildi:
- 020 Baklava ve 109 Kırık vazo: birbirinin tersi iki söz;
- 108 Kim âşık: "o doğruysa yalancı kalmaz";
- 036 ve 045: yalancı masası;
- 051 ve 060: ardışık sayılar ve tek soru;
- 076 Torunlar;
- 079 Küs yeminler;
- 089 Yüzük;
- 111 Haftada bir gün;
- 112 Sade mi sütlü mü.

Aşağıdaki adayların hiçbiri bu bölümlerin anahtar adımını kullanmıyor.

Bilinirlik aramaları (3 Ara 2026, İngilizce):
- "Yarışta birinci ve sonuncu yalan söylüyor" düzeni çıkmadı. Çıkan en yakın örnekler "yalnız kazanan doğru söylüyor" ve "herkesin bir sözü doğru" türündeki yarış bulmacaları.
- "Bir ikiz hafta içi, öbürü hafta sonu yalan söylüyor" düzeni çıkmadı. Tür, Smullyan'ın gün bulmacaları ailesinden (Tweedledee pazartesi, salı ve çarşamba yalan söyler).

---

### Mahalle yarışı
- tur: mantik
- yöntem: 6, ifade mantığı (sıraya bağlı yalan; kısa sıralama ipuçları)
- kaynak: özgün (çıkış noktası: birinciliği alçakgönüllülükten saklayan çocuk, sonunculuğu utancından saklayan çocuk)
- bilinirlik: az
- zorluk: 6
SORU: Mahallede dört çocuk bisiklet yarışı yaptı. Birinci gelen kibirli görünmemek için, sonuncu da utancından yalan söylüyor; ortadaki ikisi doğruyu söylüyor.
Kaan: "Birinci ben geldim."
Ece: "Mert benden önce geldi."
Mert: "Ben ikinci olmadım."
Zeynep: "Ece sonuncu değil."
Yarışı kim kazandı?
CEVAP: Ece kazandı. Sıra Ece, Zeynep, Mert, Kaan.
- Kaan birinciyse yalan söylemesi gerekir, ama "birinci ben geldim" o zaman doğru olur. Ortadaysa doğru söyler, o zaman da birinci olması gerekir. Demek ki Kaan sonuncu.
- Zeynep birinci olsaydı yalan söylerdi ve Ece sonuncu olurdu. Ama sonuncu Kaan. Demek ki Zeynep ortada.
- Mert birinci olsaydı "ikinci olmadım" yalan olur, yani ikinci olurdu. Bu çelişki. Demek ki Mert de ortada ve doğru söylüyor: Mert üçüncü, Zeynep ikinci.
- Birinci Ece. "Mert benden önce geldi" onun alçakgönüllü yalanı.
TUZAK: Kaan ("Birinci ben geldim" diyor); ya da Mert (Ece onu öne koyuyor).
NEDEN İYİ: Kendini öven çocuk sonuncu olmak zorunda; birinciliği başkasına veren çocuk ise kazanan. İki sahici çocuk hâli tek bir mantık adımıyla yer değiştiriyor.
ZAYIF YAN: İlk itiraz: "Birinci neden yalan söylesin?" Nedeni kurulumda açıkça veriliyor; çocuk oyununda bu kural zorlama durmuyor.
- Kapı 2: Ek bir şey gerekmiyor; yarışta eşitlik yok, dört sıra dolu.
- Elemeyle sırıtma: Kaan'ın yeri ilk adımda çıkıyor ama kazanan iki adım daha istiyor.
- Doğrulama: `dogrulama/P_yaris.mjs` 24 sıralamayı taradı. Çözüm sayısı 1: Ece, Zeynep, Mert, Kaan.

### Tahtadaki karikatür
- tur: mantik
- yöntem: 6, ifade mantığı (yalnız biri doğru söylüyor)
- kaynak: özgün (çıkış noktası: teneffüste sınıfta kalan dört öğrenci)
- bilinirlik: az
- zorluk: 6
SORU: Teneffüste tahtaya öğretmenin karikatürü çizilmiş. Sınıfta yalnız dört kişi vardı; çizen bunlardan biri ve tek başına çizmiş. Dördünden yalnız biri doğru söylüyor.
Arda: "Ben çizmedim."
Buse: "Çizen ya Cem ya Deniz."
Cem: "Deniz çizmedi."
Deniz: "Buse doğru söylüyor."
Karikatürü kim çizdi?
CEVAP: Arda çizdi.
- Deniz, Buse'nin sözünü onaylıyor. İkisi ya birlikte doğru ya birlikte yalan söylüyor.
- Yalnız bir kişi doğru söylediğine göre ikisi de yalan söylüyor. Çizen Cem de değil, Deniz de.
- O zaman Cem'in "Deniz çizmedi" sözü doğru; tek doğru söyleyen Cem.
- Arda'nın "Ben çizmedim" sözü yalan.
TUZAK: Cem ya da Deniz (Buse ikisini gösteriyor, Deniz de onu destekliyor). Yalnızca kendini savunan Arda akla en son gelir.
NEDEN İYİ: Birbirine destek veren iki kişi, "yalnız biri doğru" kuralında birlikte batıyor. Herkesin doğru bildiği "iki kişi aynı şeyi söylüyorsa doğrudur" sezgisi burada tersine dönüyor.
ZAYIF YAN: "Buse ile Deniz birlikte çizdiyse?" Kurulum, çizenin tek kişi olduğunu söylüyor.
- 109 Kırık vazo da "yalnız biri doğru" düzeninde. Oradaki anahtar, birbirinin tersi olan iki sözden birinin doğru olması. Burada anahtar bunun tersi: birbirini onaylayan iki söz birlikte yalan.
- Kapı 2: Ek bir şey gerekmiyor.
- Doğrulama: `dogrulama/P_karikatur.mjs` 4 durumu taradı. Çözüm sayısı 1: çizen Arda, doğru söyleyen Cem.

### Çatlak ekran
- tur: mantik
- yöntem: 6, ifade mantığı (tam ikisi yalan söylüyor)
- kaynak: özgün (çıkış noktası: küçük kardeşinin suçunu üstlenen abla)
- bilinirlik: az
- zorluk: 6
SORU: Babamın telefonunun ekranı çatlamış; dört kardeşten biri düşürmüş. Dördünden ikisi yalan söylüyor, ikisi doğru.
Zeynep (abla): "Ben düşürdüm."
Mert: "Ben düşürmedim."
Ece: "Ben düşürmedim."
Kaan: "Ece düşürmedi."
Telefonu kim düşürdü?
CEVAP: Mert düşürdü; yalan söyleyenler Zeynep ve Mert.
- Ece ile Kaan aynı şeyi söylüyor. İkisi ya birlikte doğru ya birlikte yalan söylüyor.
- Birlikte yalan söylüyorlarsa telefonu Ece düşürmüştür. O zaman Zeynep'in itirafı da yalan olur ve üç yalancı çıkar. Demek ki Ece ile Kaan doğru söylüyor.
- Geriye kalan iki yalancı Zeynep ve Mert. Zeynep düşürmedi, Mert düşürdü.
- Abla, kardeşinin suçunu üstlenmiş.
TUZAK: Zeynep (itiraf eden kişi).
NEDEN İYİ: "Ben yaptım" diyen tek kişi, yalan söyleyenlerden biri çıkıyor. İkinci yalancı da suçlunun kendisi. Hikâye, mantığın tam üstüne oturuyor: bir kardeş koruyor, öbürü saklanıyor.
ZAYIF YAN: "Babam ikisinin yalan söylediğini nereden biliyor?" Bu, bulmacanın verilen kuralı; kitaptaki "yalnız biri yalan" kurallarıyla aynı türden.
- 108 Kim âşık'tan farkı: Orada anahtar, "o doğruysa hiç yalancı kalmaz" adımı. Burada kural "tam iki yalancı" ve anahtar, aynı şeyi söyleyen ikilinin birlikte yalan söyleyemeyeceği.
- Kapı 2: Ek bir şey gerekmiyor. Ablanın kardeşini koruması sıradan bir aile anı.
- Doğrulama: `dogrulama/P_ekran.mjs` 4 durumu taradı. Her durumun yalancı sayısı: Zeynep 0, Mert 2, Ece 3, Kaan 1. Çözüm sayısı 1: Mert.

### Kuzenlerin yaşı
- tur: mantik
- yöntem: 6, ifade mantığı (kısa sıralama ipuçları, biri yanlış)
- kaynak: özgün (çıkış noktası: bayram sofrasında teyzelerin "hangisi büyüktü" tartışması)
- bilinirlik: az
- zorluk: 6
SORU: Bayram sofrasında dört teyze, üç kuzenin yaş sırasını tartışıyor. Yalnız biri yanlış hatırlıyor.
Nurten: "Selin, Burak'tan büyük."
Hayriye: "Burak, Onur'dan büyük."
Gönül: "Onur, Selin'den büyük."
Saadet: "Selin ortanca."
Üç kuzenin en büyüğü kim?
CEVAP: Onur. Sıra Onur, Selin, Burak; yanlış hatırlayan Hayriye.
- İlk üç cümle bir döngü kuruyor: Selin Burak'tan, Burak Onur'dan, Onur Selin'den büyük. Üçü birden doğru olamaz, demek ki yanlış olan bunlardan biri.
- O zaman Saadet doğru söylüyor: Selin ortanca.
- Ortanca Selin'in ya önü Onur, arkası Burak olur ya da tersi. Tersinde (Burak, Selin, Onur) iki cümle yanlış çıkar. Demek ki sıra Onur, Selin, Burak; yanlış olan Hayriye'nin cümlesi.
TUZAK: Selin (ilk iki cümleyi art arda okuyan "Selin, Burak, Onur" sırasını kurar).
NEDEN İYİ: Üç teyzenin sözü kendi içinde bir daire çiziyor. Bunu gören, yanlışın o dairede olduğunu ve dördüncü teyzenin kesin haklı olduğunu anlıyor.
ZAYIF YAN: "İkiz varsa?" Yaşlar farklı; kurulumda "sıra" deniyor, ayrıca "ikiz yok" eklenebilir.
- Kapı 2: Teyzelerin kuzen yaşlarını karıştırması her bayram görülen bir şey.
- Doğrulama: `dogrulama/P_kuzenler.mjs` 6 sıralamayı taradı. Çözüm sayısı 1: Onur, Selin, Burak; yanlış hatırlayan Hayriye.

### Bayram sofrası sözleri
- tur: mantik
- yöntem: 6, ifade mantığı (koşullu ifadeler, hepsi tutuldu)
- kaynak: özgün (çıkış noktası: küs akrabaların "o gelirse ben gelmem" pazarlığı)
- bilinirlik: az
- zorluk: 7
SORU: Annem bayram yemeğine dört akraba çağırdı. Hepsi bir söz verdi ve hepsi sözünü tuttu; sofra boş kalmadı.
Nurten Teyze: "Hayri gelirse ben gelmem."
Hayri Enişte: "Nurten gelmezse ben de gelmem."
Cemile Hala: "Hayri gelmezse ben de gelmem."
Rasim (Cemile'nin oğlu): "Annem gelmezse ben de gelmem."
Sofraya kim geldi?
CEVAP: Sofraya yalnız Nurten Teyze geldi.
- Hayri gelseydi Nurten gelmezdi. Nurten gelmeyince Hayri'nin kendi sözü gereği Hayri de gelmemiş olurdu. Hayri'nin gelebileceği hiçbir durum yok.
- Hayri gelmeyince Cemile gelmedi, Cemile gelmeyince Rasim de gelmedi.
- Sofra boş kalmadığına göre gelen Nurten.
TUZAK: "Nurten hariç hepsi" (küs olan gelmez sanılır) ya da "hiç kimse".
NEDEN İYİ: Barışmak için Nurten'in olduğu sofrayı bekleyen Hayri, kendi sözüyle sofraya hiç gelemiyor. "Gelmem" diyen küs teyze ise tek misafir oluyor.
ZAYIF YAN: En güçlü itiraz: "Hayri'nin sözü, 'Nurten gelirse ben de gelirim' anlamına da gelmez mi?" Söylenen yalnız "gelmezse gelmem"; Nurten gelince Hayri'yi gelmeye zorlayan bir söz yok. Kaldı ki Hayri gelse Nurten gelmezdi. Cevap metninde bu, "Hayri hiçbir durumda gelemez" diye açıkça kurulmalı.
- 079 Küs yeminler de küslük sözü üstüne kurulu. Ama oradaki mekanizma kendine gönderme; burada bir koşul zinciri ve çelişki var.
- "Sofra boş kalmadı" cümlesi zorunlu. Bu cümle olmadan "kimse gelmedi" de tutarlı bir çözüm oluyor.
- Doğrulama: `dogrulama/P_sofra.mjs` 16 durumu taradı. Çözüm sayısı 1: yalnız Nurten.

### Köyden dönen dede
- tur: mantik
- yöntem: 6, ifade mantığı (günlere göre yalan söyleyen iki kişi)
- kaynak: özgün (çıkış noktası: tatilden dönüp günü şaşıran büyükbaba)
- bilinirlik: az (tür Smullyan'ın gün bulmacalarından; bu düzen aramada çıkmadı)
- zorluk: 7
SORU: Dede köyden döndü, hangi gün olduğunu şaşırdı. İkiz torunları onunla oyun oynuyor: Ece hafta içi, Kaan hafta sonu hep yalan söylüyor; öbür günler ikisi de doğruyu söylüyor.
Ece: "Yarın pazar."
Kaan: "Yarın hafta sonu."
Bugün günlerden ne?
CEVAP: Cuma.
- İki cümle de ilk bakışta "bugün cumartesi" diyor. Ama cumartesi Kaan yalan söyler, oysa "yarın hafta sonu" cumartesi doğru bir söz. Demek ki bugün cumartesi değil.
- Kaan'ın bu sözü yalnız iki günde kurallara uyar. Cuma doğru söylüyordur ve söz doğrudur. Pazar yalan söylüyordur ve söz yanlıştır.
- Pazar Ece doğru söyler, ama "yarın pazar" pazar günü yanlış bir söz. Geriye cuma kalıyor.
- Cuma Ece yalan söylüyor (yarın cumartesi), Kaan doğru söylüyor.
TUZAK: Cumartesi (iki cümle de onu gösteriyor).
NEDEN İYİ: İki torun aynı günü işaret ediyor ve tam bu yüzden o gün olamıyor. Doğru gün, yalanın tam sınırında kalan gün.
ZAYIF YAN: "Hafta sonu" Türkiye'de cumartesi ve pazar; kurulumda bu, "hafta içi / hafta sonu" diye açık. 111 Haftada bir gün tek kişili ve tek doğru günlü; burada iki kişi var ve kümeler birbirini tamamlıyor, mekanizma farklı.
- Kapı 2: Ek bir şey gerekmiyor. Dedenin günü şaşırması, oyunun nedeni olarak doğal.
- Doğrulama: `dogrulama/P_ikizler.mjs` 7 günü taradı. Çözüm sayısı 1: cuma.

### Esnaf lokantası
- tur: mantik
- yöntem: 7, bilgi mantığı ("bilmiyorum" bilgi taşır)
- kaynak: özgün (çıkış noktası: esnaf lokantasının duvardaki menü tahtası; sipariş verilirken yanlış yerde duran iki kişi)
- bilinirlik: az (tür "Cheryl'in doğum günü" ailesinden; sayılar ve dizilim özgün, iki adımlı)
- zorluk: 6
SORU: Hikmet Bey, duvardaki altı menüden birini ısmarladı. Necmi gürültüde yalnız çorbayı, Defne yalnız yemeği duydu.
Menüler:
- Mercimek + köfte
- Mercimek + kuru fasulye
- Ezogelin + tavuk
- Ezogelin + kuru fasulye
- Yayla + köfte
- Yayla + kuru fasulye

Konuşma:
- Defne: "Hangi menü olduğunu bilmiyorum."
- Necmi: "Ben de bilmiyordum; şimdi biliyorum."

Hikmet Bey hangi menüyü ısmarladı?
CEVAP: Ezogelin ile kuru fasulye.
- Tavuk tahtada bir kez geçiyor. Defne "tavuk" duysaydı menüyü bilirdi; bilmediğine göre yemek tavuk değil, "ezogelin + tavuk" düşüyor.
- Her çorba iki kez geçtiği için Necmi başta bilemezdi.
- "Ezogelin + tavuk" düşünce ezogelinin tek menüsü kalıyor. Necmi'nin şimdi bilebilmesi ancak böyle olur. Mercimek ya da yayla duysaydı hâlâ iki seçeneği olurdu.
TUZAK: "Ezogelin + tavuk" (tahtada tek kalan, göze batan menü).
NEDEN İYİ: Kimse menüyü söylemiyor ama Defne'nin "bilmiyorum" demesi, Necmi'nin elindeki yarım bilgiyi tamamlıyor. İzleyici, Necmi'nin yaşadığı "şimdi anladım" anını kendisi yaşıyor.
ZAYIF YAN: "Neden biri yalnız çorbayı, öbürü yalnız yemeği duysun?" Lokanta gürültüsü ve garsonun ocağa bağırması bunu doğal kılıyor. Yine de kurulumun en zorlama yeri burası.
- 051 ve 060 ile karşılaştırma: Bunlar sayı ve tek soru düzenleri; burada bilginin iki kişiye bölündüğü bir tablo var.
- Doğrulama: `dogrulama/P_menu.mjs` çalıştı. Defne konuştuktan sonra 6 menüden 5'i kaldı. Çözüm sayısı 1: ezogelin + kuru fasulye.

### Kırılan cam
- tur: mantik
- yöntem: 6, ifade mantığı (her biri bir doğru, bir yalan söylüyor)
- kaynak: özgün (çıkış noktası: mahalle maçında kırılan cam)
- bilinirlik: az
- zorluk: 6
SORU: Mahalle maçında top bir camı kırdı. Ayten Teyze bu üç veleti bilir: sıkıştıklarında her biri bir doğru, bir yalan söyler.
Emre: "Ben atmadım. Bakkalın camı kırıldı."
Burak: "Emre atmadı. Eczanenin camı kırıldı."
Cem: "Ben atmadım. Muhtarın camı kırıldı."
Topu kim attı, hangi cam kırıldı?
CEVAP: Topu Cem attı; muhtarın camı kırıldı.
- Emre ile Burak, Emre için aynı şeyi söylüyor: "Emre atmadı."
- Emre atmış olsaydı bu söz ikisinde de yalan olurdu. Öbür cümleleri doğru olurdu ve hem bakkalın hem eczanenin camı kırılmış olurdu. Bu olamaz.
- Demek ki Emre atmadı. İkisinin cam sözü yalan: kırılan cam muhtarınki.
- Cem'in "muhtarın camı" sözü doğru, "Ben atmadım" sözü yalan. Topu Cem attı.
TUZAK: Emre (ilk konuşan ve topu en çok onun attığı sanılır) ya da bakkalın camı (ilk söylenen cam).
NEDEN İYİ: Emre'yi savunan Burak, aslında Emre'nin suçsuzluğunu kanıtlıyor. Kim olduğunu bulduran şey, kimin camının kırıldığı oluyor.
ZAYIF YAN: "Her biri bir doğru bir yalan söylüyor" kuralı biraz oyun kuralı gibi. Ayten Teyze'nin çocukları tanıması kuralı yumuşatıyor, ama yine de verilmiş bir kural.
- Kapı 2: Ek bir şey gerekmiyor. Tek top, tek cam.
- Doğrulama: `dogrulama/P_cam.mjs` 9 durumu taradı (atan × cam). Çözüm sayısı 1: Cem, muhtarın camı.

### Bir Nisan çiçeği
- tur: mantik
- yöntem: 6, ifade mantığı (koşullu cümlenin yalanı)
- kaynak: özgün (çıkış noktası: 1 Nisan'da her sözü yalan olan iş arkadaşı)
- bilinirlik: az
- zorluk: 6
SORU: 1 Nisan sabahı Hikmet Bey masasında bir demet çiçek buldu. Necmi o gün ağzını her açtığında yalan söylüyor. Çiçeği Defne, Sinan, İsmet ve Necmi'den biri ya da birkaçı getirmiş.
Necmi: "Defne getirmediyse Sinan getirdi."
Necmi: "İsmet'le ikimiz birden getirmedik."
Çiçeği kim getirdi?
CEVAP: Necmi ile İsmet birlikte getirdi; Defne ile Sinan getirmedi.
- "Defne getirmediyse Sinan getirdi" cümlesi yalnız tek bir durumda yalan olur: Defne getirmemiş, Sinan da getirmemiş olmalı.
- "İkimiz birden getirmedik" cümlesinin yalan olması için ikisinin birden getirmiş olması gerekir.
- Necmi, kendi sürprizini gizlemek için yalan söylüyor.
TUZAK: Sinan (ilk cümleyi düz okuyan) ya da Defne ("tersini al" diyen, "Defne getirmediyse"nin tersini "Defne getirdi" sanar).
NEDEN İYİ: "Eğer"li bir cümle yalnız tek bir durumda yalan olur: "eğer" kısmı gerçekleşmiş, sonucu gerçekleşmemiştir. Bu fark edilince yalancının iki cümlesi bütün resmi veriyor; şakacı Necmi de sürprizin sahibi çıkıyor.
ZAYIF YAN: "Bu bir mantık dersi değil mi?" Hesap ve sayı yok; 112 Sade mi sütlü mü ile aynı aileden, kullanıcının seçtiği türde. 1 Nisan, herkesin bildiği ve "her şeyi yalan" kuralını doğal kılan bir gün.
- Kapı 2: Ek bir şey gerekmiyor.
- Doğrulama: `dogrulama/P_bir_nisan.mjs` 15 boş olmayan alt kümeyi taradı. Çözüm sayısı 1: Necmi ve İsmet.

---

## Elenenler

- **Ayın tek günü doğru, çift günü yalan ("Dün de doğru söyledim" → ayın biri, 31'den sonra):** ELEME_NOTLARI'nda kullanıcı bu takvim hilesi türünü reddetmiş.
- **"İtiraf doğru olsaydı hiç yalancı kalmazdı" (yalnız biri yalan, Zeynep itiraf ediyor):** Anahtar adım 108 Kim âşık'ın aynısı. Çatlak ekran'ın ilk hâliydi; "tam iki yalancı" düzenine çevrildi.
- **Birbirinin tersi iki söz, "yalnız biri yalan/doğru":** 020 Baklava, 108 ve 109'un mekanizması.
- **Üç kutu, yüzük hangisinde (Portia kutuları, yalnız biri doğru):** Smullyan'ın klasiği; düzeni 020 ile aynı.
- **"Burada tam bir/iki/üç kişi yalan söylüyor" diyen dört kişi:** 045 Farklı sayılar ile aynı mekanizma.
- **Klasik doğrucu/yalancı ikilisi ("ikimizden en az biri yalancı"):** Bilinen klasik; kanalda yalancı masası (036, 045) var.
- **"Ben doğruysam X yaptı" (Curry cümlesi):** Her şeyi "kanıtlıyor"; izleyici hile diye itiraz eder.
- **Öğleden sonra yalan söyleyen Necmi'nin asla diyemeyeceği "Yemeğimi yedim":** 009'un kendine gönderme ailesi; paradoks, bulmaca değil.
- **Günaşırı yalan söyleyen kapıcı:** Kurulan bütün sözlerde iki çözüm çıktı.
- **Salı ve cuma yalan söyleyen pazarcı:** Aslan ve tek boynuzlu at kalıbının ad değiştirmiş hâli; tek kişiyle iki çözüm.
- **İki kişi, farklı üçer yalan günü:** Smullyan'ın aslan ve tek boynuzlu at bulmacasının sayı değiştirmiş hâli.
- **Kaan'ın "Yarın pazar" sözü tek başına (hafta sonu yalancısı):** Tek söz yetiyor, ikinci torun boşa kalıyordu. Yerine "Köyden dönen dede" düzeni kuruldu.
- **Bayram harçlığı (20/50/100/200 TL), "en çok kimin aldığını bilmiyorum" zinciri:** Cevap üçüncü konuşan ("ben biliyorum" diyen); ilk akla gelen doğru. Para tutarı hesap kokuyor.
- **Harçlıkta "benimki seninkinden çok, eminim" zinciri:** Her adım aynı ("en büyüğü bende"); ikinci adımdan sonra mekanik.
- **Üç kişi, üç özellik (çorba, yemek, tatlı), "bilmiyorum, bilmiyorum, biliyorum":** 6×3 tablo; kafada tutulmuyor, büyük ızgara kapısı.
- **İki kişilik menüde "Bilmiyorum ama onun da bilmediğini biliyorum":** "Cheryl'in doğum günü" bulmacasının birebir diyaloğu.
- **Yırtık kargo etiketi (kurye sokağı, bakkal kapı numarasını biliyor):** Lokanta ile aynı mekanizma; etiketin nasıl ikiye bölündüğü yeni bir "peki nasıl?" doğuruyor.
- **Doğum günü ayını biri, gününü öbürü biliyor:** Cheryl'in kendisi.
- **Üç çocuğun yaşları çarpımı (nüfus memuru):** Bilinen klasik ve hesap.
- **Ardışık iki sayı, "bilmiyorum" zinciri:** 051'in kendisi.
- **Çamurlu çocuklar ("en az birinizin yüzü kirli"):** Bilinen klasik; 015 sırttaki renk ailesi.
- **Kuyrukta önündekileri gören çocuklar:** Şapka bulmacası; 015 ailesi.
- **Sabah ofise geliş sırası ("geldiğimde içeride iki kişi vardı"), ilk gelen yalan söylüyor:** "Mahalle yarışı" ile aynı mekanizma (sıraya bağlı yalan).
- **Biri sözünü tutmadı (üç koşullu söz, biri bozuldu):** "Bayram sofrası sözleri"nin ikizi. Ayrıca "söz verdiler" ile "geldikten sonra konuştular" karışıyor.
- **Üç koşullu söz, yalnız biri yanlış ("X geldiyse ben de geldim"):** Olaydan sonra herkes kimin geldiğini bilirken bu cümleler doğal değil.
- **Kuzenlerin yaşı, döngü olmadan (birbirinin tersi iki iddia):** Anahtar yine "çelişen ikili"; 020/109 tekrarı.
- **Döngü ve "En büyük X" cümlesi:** Dördüncü teyze cevabı doğrudan söylüyor.
- **Düğün masası, beş kişi yuvarlak:** Sağ ve sol tarifi uzun açıklama istiyor; avukat dili.
- **Düğün fotoğrafında beş kişi yan yana:** 110 Beş kapı'nın düzeni.
- **Kim kiminle evli (üç çift eşleştirme):** Izgara; "haaa" yok.
- **Eczane nöbet takvimi (üç eczane, üç gün):** Izgara ve okul sorusu havası.
- **Herkesin bir sözü doğru, üç cam ve hepsi "Ben atmadım":** Simetrik; üç çözüm çıktı.
- **Kırılan camda tek muhalif:** İki çocuk aynı camı söylüyor, üçüncüsü farklı cam diyor. Farklı konuşan zaten ilk şüpheli; ilk akla gelen cevap doğru.
- **Yalnız biri yalan, dört kardeş, "Mutfağa Mert'le Ece'den başkası girmedi":** Çelişen ikili anahtarı (020); ayrıca "kimse girmedi" avukat cümlesi.
- **1 Nisan'da tek suçlu:** Koşullu cümlenin yalanı suçluyu tek adımda veriyor; zorluk 3.
- **1 Nisan, dört cümleli "ve / ya da" karışımı:** Okul mantık dersi havası; matematik testinde iki "evet".
- **"Kimin sayısı"na benzer zarf: "benimki seninkinin iki katı":** İki zarf paradoksu; hesap ve olasılık.
