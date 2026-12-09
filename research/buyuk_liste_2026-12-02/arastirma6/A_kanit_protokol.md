# A — Kanıt, protokol ve bilgi tasarımı ailesi

Araştırma: 4 Aralık 2026. Kapsam: çözümü bir **yöntem, düzenek ya da kural** olan bilmeceler (061 "Renk körü" ailesi).
Her maddede kaynak verildi. Kaynağını doğrulayamadığım yerlerde bunu açıkça yazdım.

Etiketler:
- **Bilinirlik:** çok / orta / az (Türk Instagram izleyicisi için tahminim).
- **Matematik riski:** yok / sınırda / var. "Sınırda": özü sayma ya da tek-çift ayrımı, ama cevap sayı söylemeden anlatılabilir.
- **İkilem gücü:** 1–5. İzleyiciyi "bu nasıl olur ki?" diye ne kadar sıkıştırdığı.
- **Kanal notu:** daha önce kullanılan bir mekanizmaya yakınsa belirtilir.

---

## 1. Bu aile neden işe yarıyor? (ustaların kendi sözleriyle, kısaltılmış)

1. **Gündelik hayat bu problemlerle dolu.** Fagin, Naor ve Winkler, sırrı sızdırmadan karşılaştırma ihtiyacının iş yerinde, dedikoduda, pazarlıkta ve "ilk teklif eden ben olmayayım" utangaçlığında ortaya çıktığını yazıyor. Yani kurgu zorlama değil, izleyici kendi hayatından tanır. ([Fagin–Naor–Winkler 1996, PDF](https://www.stat.berkeley.edu/~aldous/157/Papers/fagin.pdf))
2. **En iyi çözümler dünyada zaten var olan bir düzeneği ödünç alır.** Aynı makaledeki en sevimli çözümler, bilgisayar şifresi değiştirme ekranı, havayolu rezervasyonu ve kâğıt bardaklar gibi gündelik araçlarla kuruluyor. "Aha" anı burada: tanıdık bir nesne beklenmedik bir işe koşuluyor. ([Weizmann çözüm sayfası](https://www.wisdom.weizmann.ac.il/~naor/PUZZLES/compare_sol.html))
3. **Kendi kendini denetleyen kural.** Schneier'in tanımı: "a protocol designed so that neither party can cheat" (hiçbir tarafın hile yapamayacağı biçimde kurulmuş protokol). Kesip seçme, açık el kaldırma ve "değeri sen biç, ama o fiyattan satın alma hakkım var" kuralı örnekleri. Bilmecedeki cevap bir kişiyi dürüst olmaya **zorlar**, dürüst olmasını ummaz. ([Schneier, Self-Enforcing Protocols](https://www.schneier.com/blog/archives/2009/08/self-enforcing.html))
4. **Çocuğa anlatılabilirlik ölçüttür.** Naor, Naor ve Reingold "Where's Waldo" kanıtını bir karton ve makasla kuruyor. Kusurunu da dürüstçe yazıyorlar: pencere Waldo'nun yakın çevresini gösteriyor. Bizim için bu iki ders demek: (a) çözüm masadaki nesnelerle gösterilebilmeli, (b) yorumlarda gelecek "ama şu sızar" itirazı önceden düşünülmeli. ([Waldo düşük teknoloji](https://www.wisdom.weizmann.ac.il/~naor/PUZZLES/low_waldo.html), [kusurlar](https://www.wisdom.weizmann.ac.il/~naor/PUZZLES/waldo_sol.html))
5. **Önce hikâye, sonra kavram.** Quisquater ve arkadaşları sıfır bilgi ispatını bir mağara masalıyla anlatıyor (iki koridor, sihirli sözle açılan kapı). Kavram adı hiç geçmeden izleyici ikilemi yaşıyor. ([Ali Baba mağarası, Kenyon PDF](https://www2.kenyon.edu/Depts/Math/Aydin/Teach/Sp24/328/AliBabaCave.pdf))
6. **Kanıtın gücü, hile imkânını sıfırlamaktan gelir.** Clever Hans deneyinde at, soruyu soran kişi cevabı bilmediğinde başarısız oldu. Doğru düzenek, kimsenin bilerek ya da bilmeyerek ipucu veremeyeceği bir düzenektir. ([Clever Hans](https://en.wikipedia.org/wiki/Clever_Hans))
7. **Gizlilik dürüstlüğün ön şartıdır.** Rastgele yanıt tekniği (Warner 1965) ve kara top kutusu aynı fikre dayanıyor: kişi, cevabının kendisine bağlanamayacağından emin olursa doğruyu söyler. ([Randomized response](https://en.wikipedia.org/wiki/Randomized_response), [Blackballing](https://en.wikipedia.org/wiki/Blackballing))
8. **Kanal için çıkarım (benim sentezim):** 061'in tuttuğu kalıp üç parçalı. (a) Gerçek bir **güvensizlik** var. (b) Bir şey **gizli kalmak zorunda**. (c) Çözüm **masadaki nesnelerle** yapılan bir hamle. Bu üçünden biri eksikse bilmece "bilgi sorusu"na ya da "matematik problemi"ne kayıyor.

---

## 2. Katalog

### A. Göstermeden kanıtlamak (sıfır bilgi ailesi)

### 1. Karton pencere (Waldo kanıtı)
- **Çekirdek hile:** Resimden çok daha büyük bir kartona küçük bir delik açılır, delik yalnızca aranan şeyin üstüne getirilir. Karşı taraf bulduğunu görür, yerini göremez.
- **Kaynak:** Naor, Naor, Reingold, "Applied Kid Cryptography". [Düşük teknoloji çözüm](https://www.wisdom.weizmann.ac.il/~naor/PUZZLES/low_waldo.html), [makale özeti](https://www.wisdom.weizmann.ac.il/~naor/PAPERS/waldo_abs.html)
- **Bilinirlik:** az (kripto çevresinde orta) · **Matematik riski:** yok · **İkilem gücü:** 4
- **Tohum:** Necmi gazetedeki "7 farkı bul" ya da bulmacadaki gizli kelimeyi bulduğunu iddia ediyor; Defne "göster" diyor ama Necmi yerini söylerse Hikmet de bulmuş sayılacak. Necmi bulduğunu yerini ele vermeden nasıl kanıtlar? Masada büyük bir koli kartonu ve maket bıçağı var.
- **Kanal notu:** 061 ile aynı aile (sıfır bilgi), ama mekanizma farklı: tekrar yok, **maskeleme** var.

### 2. İki koridorlu mağara (Ali Baba)
- **Çekirdek hile:** Kanıtlayan halka biçimli bir yolun bir koluna girer. Doğrulayan dışarıdan "şu koldan çık" diye bağırır. Ortadaki kapının şifresini bilen her seferinde istenen koldan çıkar. Bilmeyen ancak şansla çıkar ve birkaç turda yakalanır.
- **Kaynak:** Quisquater ve diğerleri, "How to Explain Zero-Knowledge Protocols to Your Children" (CRYPTO '89). [PDF](https://www2.kenyon.edu/Depts/Math/Aydin/Teach/Sp24/328/AliBabaCave.pdf), [Springer](https://www.springerprofessional.de/en/how-to-explain-zero-knowledge-protocols-to-your-children/13464090)
- **Bilinirlik:** orta (kripto anlatımlarının klasiği; genel izleyicide az) · **Matematik riski:** yok · **İkilem gücü:** 4
- **Tohum:** Ofis katının iki ucunda birer merdiven var, ortada şifreli bir yangın kapısı. Necmi şifreyi bildiğini söylüyor; Defne şifreyi öğrenmek istemiyor, çünkü öğrenirse kapı açık kalınca suç ona da yazılır.
- **Kanal notu:** 061'e çok yakın (tekrarlanan meydan okuma). Ancak "aynı biçimden en çok 2" kuralıyla seyrek kullanılmalı.

### 3. Kilitli kutuya not (meydan okuma-yanıt)
- **Çekirdek hile:** Şüphe eden kişi kutuya kendi yazdığı, kimsenin göremediği bir not koyup kilitler. Şifreli asma kilit, şifre bilinmeden de kapanır. Açabilen kişi notu okur; böylece şifreyi söylemeden açabildiğini kanıtlamış olur.
- **Kaynak:** Sıfır bilgi ispatlarının genel meydan okuma-yanıt yapısı ([Wikipedia: Zero-knowledge proof](https://en.wikipedia.org/wiki/Zero-knowledge_proof)). Bu özel nesne kurgusu benim uyarlamam; doğrudan bir usta kaynağı bulamadım.
- **Bilinirlik:** az · **Matematik riski:** yok · **İkilem gücü:** 3
- **Tohum:** Hikmet'in eski çantasının şifreli kilidi var. Necmi şifreyi hatırladığını söylüyor ama söylemiyor, "duvarın kulağı var" diyor. Defne nasıl emin olur?
- **Kanal notu:** 061'in tek turluk akrabası.

### 4. Bantla örtülmüş harita (renk kanıtı)
- **Çekirdek hile:** Bölgeler renklendirilir, her bölge siyah bantla örtülür. Doğrulayıcı yalnızca **komşu iki bölgenin** bandını açtırır ve renklerin farklı olduğunu görür. Her turda renkler yeniden karıştırılır.
- **Kaynak:** [Quanta, 2024](https://www.quantamagazine.org/computer-scientists-combine-two-beautiful-proof-methods-20241004/)
- **Bilinirlik:** az · **Matematik riski:** sınırda (renklendirme kavramı ve "her tur renkleri değiştir" adımı izleyiciye ağır gelebilir) · **İkilem gücü:** 3
- **Tohum:** Düğün oturma planı: Defne, küs akrabaların hiçbirinin yan yana oturmadığını gelin annesine kanıtlamak istiyor, ama planı gösterirse kavga çıkacak. Masada isim kartları ters duruyor.
- **Uyarı:** Gerçek sıfır bilgi için her turda isimlerin yeniden dağıtılması gerekir, insanlarla bu yapılamaz. Bilmece "yalnızca iki komşu kartı aç" adımında kalırsa cevap eksik olur.

### 5. Kartlarla Sudoku kanıtı
- **Çekirdek hile:** Her hücreye çözümdeki rakam kadar ters kart konur. Doğrulayıcı satır, sütun ya da kutu seçer; seçilen kartlar karıştırılarak toplanır ve her grupta her rakamın birer kez bulunduğu gösterilir.
- **Kaynak:** Gradwohl, Naor, Pinkas, Rothblum. [Microsoft Research PDF](https://microsoft.com/en-us/research/wp-content/uploads/2009/01/GradwohlNPR09.pdf)
- **Bilinirlik:** az · **Matematik riski:** sınırda/var (Sudoku sayı bulmacası) · **İkilem gücü:** 2
- **Tohum:** 45 saniyeye sığmaz. Yalnızca "bu ailenin ne kadar geniş olduğunu" gösteren sınır örneği.

### 6. Son anda seçilen dedektör (nükleer başlık doğrulaması)
- **Çekirdek hile:** Ev sahibi, gerçek nesneyle test nesnesinin aynı olduğunu iç yapıyı göstermeden kanıtlar. Hileyi önlemek için hangi ölçüm aletinin hangi nesneye gideceğini müfettiş **son anda** seçer.
- **Kaynak:** Glaser, Barak, Goldston, Nature 2014. [Princeton yayın sayfası](https://collaborate.princeton.edu/en/publications/a-zero-knowledge-protocol-for-nuclear-warhead-verification/), [Princeton haber](https://blogs.princeton.edu/research/2014/06/25/a-farewell-to-arms-scientists-developing-a-novel-technique-that-could-facilitate-nuclear-disarmament-nature)
- **Bilinirlik:** az · **Matematik riski:** yok · **İkilem gücü:** 2 (gündelik karşılığı zayıf)
- **Tohum:** Baklavacı yarışmaya getirdiği tepsinin dükkânda satılanla aynı olduğunu tarif vermeden kanıtlayacak. Jüri iki tepsiden hangisinin tadılacağını son anda seçer. Bu, kesip seçmeye çok yakın.
- **Kanal notu:** Kesip seçme ailesi, kullanılmış sayılır.

### 7. Soran da bilmesin (Clever Hans kör testi)
- **Çekirdek hile:** Bir "yetenek" iddiası, soruyu soran kişi cevabı **bilmediğinde** de tutuyor mu? Bilinçsiz ipuçlarını kesmek için düzeneği cevabı bilmeyen biri kurar.
- **Kaynak:** Pfungst'un 1907 deneyleri. Soran cevabı bilmeyince Hans'ın başarısı neredeyse sıfıra düştü. [Wikipedia: Clever Hans](https://en.wikipedia.org/wiki/Clever_Hans), [Britannica](https://explore.britannica.com/explore/savingearth/what-clever-hans-teaches-us-about-being-human)
- **Bilinirlik:** az-orta (psikoloji öğrencilerinde bilinir) · **Matematik riski:** yok (Hans'ın "sayması" hikâyede geçebilir ama cevap sayı değil) · **İkilem gücü:** 5
- **Tohum:** Hikmet'in köpeği üç ters bardaktan hangisinin altında köfte olduğunu her seferinde buluyor. Hikmet dürüst, gerçekten inanıyor. Defne koku olmadığını gösterdi, hepsine köfte sürdü, köpek yine buluyor. Defne ne yapmalı? Cevap: bardakları Hikmet'in görmediği biri hazırlasın; köpek Hikmet'in yüzünü okuyordur.
- **Kanal notu:** 061'den farklı: orada iddia sahibi hile yapabilir; burada **dürüst iddia sahibi farkında olmadan** ipucu veriyor. Yeni bir ikilem türü.

### 8. Tazelik kanıtı (şimdi seçilen işaret)
- **Çekirdek hile:** Eski bir fotoğraf ya da kayıt yeniden gönderilebilir. Kanıtın taze olduğunu göstermek için doğrulayıcının **o an** seçtiği, önceden bilinemeyecek bir işaret istenir.
- **Kaynak:** Rehine fotoğraflarındaki "bugünün gazetesi" pratiği ve sıfır bilgi ispatlarındaki meydan okuma mantığı. Bu madde için belirli bir usta kaynağı bulamadım, genel pratik olarak not ediyorum.
- **Bilinirlik:** orta · **Matematik riski:** yok · **İkilem gücü:** 3
- **Tohum:** Necmi "hastayım, evdeyim" diye yatakta fotoğraf yolluyor; müdür fotoğrafın geçen yıldan olabileceğini düşünüyor. Neyi istemeli? Cevap: "Şimdi sol elinle üç parmak göster ve benim söylediğim kelimeyi kâğıda yaz."

### 9. İkiye bölünmüş jeton (symbolon)
- **Çekirdek hile:** Bir nesne düzensiz biçimde ikiye kırılır ya da yırtılır, yarısını iki taraf saklar. Yıllar sonra gelen kişinin yarısı ötekine tam oturursa gerçek kişidir. Kırık kenar taklit edilemez.
- **Kaynak:** Antik Yunan *symbolon* ve Roma *tessera hospitalis* gelenekleri. [Wikipedia: Hospitium](https://en.wikipedia.org/wiki/Hospitium), [Dodwell 1819](https://digi.ub.uni-heidelberg.de/diglit/dodwell1819bd1/0570). ("Sembol" kelimesinin kökeni de buradan geliyor.)
- **Bilinirlik:** orta (filmlerde yırtık banknot klişesi) · **Matematik riski:** yok · **İkilem gücü:** 3
- **Tohum:** Defne, kapıya gelecek kuryeyi tanıması için yaşlı komşusuna bir yol arıyor. Kurye yüzü bilinmeyen biri, kimlik de taklit edilebilir. Cevap: bir kartviziti zikzak yırt, yarısını kuryeye ver.

### 10. Bildiğin numaradan geri ara (kanal dışı doğrulama)
- **Çekirdek hile:** Sahte arayanın ses ve hikâyesi kusursuz olabilir. Doğrulama, dolandırıcının kontrol etmediği **ikinci bir kanaldan** yapılır: telefonu kapat, kayıtlı numarayı sen ara ya da önceden kararlaştırılmış aile parolasını sor.
- **Kaynak:** [FTC, Kasım 2026](https://www.consumer.ftc.gov/consumer-alerts/2026/11/grandpa-i-need-your-help-how-spot-and-avoid-grandkid-scams), [Memphis Üniversitesi, aile parolası](https://www.memphis.edu/its/security/emergency-code-word.php)
- **Bilinirlik:** çok (Türkiye'de "savcıyım, polisim" dolandırıcılığı kamu spotlarında sürekli anlatılıyor) · **Matematik riski:** yok · **İkilem gücü:** 2
- **Değerlendirme:** Cevabı herkes bilir, "aha" yok. Sınır örneği.

### B. Sırrı sızdırmadan karşılaştırmak, gizli oy

### 11. Bardaklar (eşitlik testi)
- **Çekirdek hile:** Her aday için bir bardak dizilir. İki kişi de kendi adayının bardağına "EVET", diğerlerine "HAYIR" yazılı katlanmış kâğıt atar. Etiketler sökülür, bardaklar karıştırılır, sonra içlerine bakılır. İki "EVET" aynı bardaktaysa sırlar aynıdır; kimin kimi seçtiği ise hiç ortaya çıkmaz.
- **Kaynak:** Miki Ajtai'nin önerisi; Fagin, Naor, Winkler, "Comparing Information Without Leaking It", CACM 1996. [Çözüm sayfası](https://www.wisdom.weizmann.ac.il/~naor/PUZZLES/compare_sol.html), [makale](https://www.wisdom.weizmann.ac.il/~naor/PAPERS/comp_abs.html). Alex Bellos aynı problemi Guardian'da ataş hırsızı şüphesi olarak sordu ([IAS yeniden yayını](https://www.ias.edu/news/2021/can-you-solve-it-crazy-maths-crypto)).
- **Bilinirlik:** az · **Matematik riski:** yok · **İkilem gücü:** 5
- **Tohum:** Defne ve Necmi'nin ikisinin de dolabından bir şey kaybolmuş. İkisi de bir iş arkadaşından şüpheleniyor ama yanlış kişiyi adıyla anmak iftira olur. Aynı kişiden mi şüpheleniyorlar? Masada çay bardakları ve post-it var.
- **Kanal notu:** 062 (ortalama) ve "ikisi de evet derse kapı" (VE işlemi) mekanizmalarından farklı: burada iş **eşitlik testi**. "Aynı biçimden en çok 2" kuralına dikkat: üçü de "gizli bilgi" ailesinden.

### 12. Şifreli asma kilit (şifre değiştirme hilesi)
- **Çekirdek hile:** Birinci kişi bir şifreli kilidi kendi sırrına karşılık gelen koda ayarlar. İkinci kişi kendi sırrının kodunu **bir kez** dener. Kilit açılırsa sırlar aynıdır, açılmazsa hiçbir şey öğrenilmez. (Makaledeki hâli: Ron bilgisayar şifresini şikâyetçinin adı yapar, Moshe o adla giriş yapmayı dener.)
- **Kaynak:** Lipton ve Pippenger'in "PASSWORD" çözümü ve Plagne'nin tek deneme varyantı. [Fagin–Naor–Winkler PDF](https://www.stat.berkeley.edu/~aldous/157/Papers/fagin.pdf). Asma kilit uyarlaması benim.
- **Bilinirlik:** az · **Matematik riski:** yok (adaylara önceden birer kod verilir, örneğin dolap numaraları; işlem yapılmaz) · **İkilem gücü:** 5
- **Tohum:** Her çalışanın numaralı bir dolabı var. Defne şifreli bavul kilidini şüphelendiği kişinin dolap numarasına ayarlayıp kilitler ve masaya bırakır. Necmi kendi şüphelisinin dolap numarasını bir kez çevirir. Klik.
- **Not:** Yorumda gelecek itiraz "Necmi bütün numaraları dener". Cevabı: tek deneme kuralı ya da Defne'nin izlemesi. Makaledeki Plagne varyantı tam bu itiraza karşı geliştirilmiş.

### 13. Kimin adına rezervasyon? (mesaj bırakma)
- **Çekirdek hile:** Birinci kişi, sırrındaki kişinin adına bir yerde rezervasyon yaptırır. İkinci kişi, kendi sırrındaki adla o rezervasyonu iptal etmeye çalışır. İptal olursa adlar aynıdır. Aracı (lokanta) neyin sorulduğunu bilmez.
- **Kaynak:** Impagliazzo'nun "MESSAGE FOR MOSHE" ve "AIRLINE RESERVATION" çözümleri, [Fagin–Naor–Winkler PDF](https://www.stat.berkeley.edu/~aldous/157/Papers/fagin.pdf)
- **Bilinirlik:** az · **Matematik riski:** yok · **İkilem gücü:** 4
- **Tohum:** Aile içi gizli aday: iki kardeş, annelerinin evlendirmek istediği kişinin aynı kişi olup olmadığını merak ediyor. Defne mahalle kebapçısını arayıp o kişi adına masa ayırtır; Necmi sonra arayıp kendi tahmin ettiği adla "rezervasyonumu iptal edeyim" der.
- **Kanal notu:** 11 ve 12 ile aynı problem. Üçünden en fazla birini seçmek gerekir; görsel en güçlüsü 12.

### 14. Kırmızı-siyah kart destesi (kartla karşılaştırma)
- **Çekirdek hile:** Harfler kartlarla kodlanır; kartlar çiftler hâlinde arka arkaya ters çevrilip karıştırılır. Yüzü açık kırmızı kart çıkarsa uyuşmazlık var demektir.
- **Kaynak:** "DECK OF CARDS" çözümü, [Fagin–Naor–Winkler PDF](https://www.stat.berkeley.edu/~aldous/157/Papers/fagin.pdf)
- **Bilinirlik:** az · **Matematik riski:** sınırda/var (kodlama) · **İkilem gücü:** 2
- **Değerlendirme:** Ekranda anlatılamayacak kadar adımlı. Sınır örneği.

### 15. Kim daha çok? (milyonerler problemi)
- **Çekirdek hile:** İki kişi, değerlerini söylemeden hangisinin büyük olduğunu öğrenir. Fiziksel versiyonu numaralı kilitli kutular ya da zarflarla yapılır.
- **Kaynak:** Yao'nun "iki milyoner" problemi, [Fagin–Naor–Winkler](https://www.stat.berkeley.edu/~aldous/157/Papers/fagin.pdf) içinde anılıyor (yaş, pazarlıkta taban ve tavan fiyat örnekleriyle).
- **Bilinirlik:** az · **Matematik riski:** sınırda (sıralama karşılaştırması) · **İkilem gücü:** 3
- **Tohum:** Ev sahibi ile kiracı: ev sahibinin en düşük kabul edeceği kira, kiracının en yüksek verebileceğinden fazla mı? Söyleyen pazarlığı kaybeder.
- **Kanal notu:** 062'ye (maaş) yakın. Dikkat.

### 16. Kara top kutusu (gizli veto)
- **Çekirdek hile:** Herkes kapalı bir torbaya elini sokar ve içeri beyaz ya da siyah bir taş bırakır. Herkesin bir taş attığı görülür, rengi görülmez. Tek bir siyah taş, kimin olduğu belli olmadan veto eder.
- **Kaynak:** [Blackballing](https://en.wikipedia.org/wiki/Blackballing). Düşük teknolojili kurul oylaması için: [Caltech/MIT Voting Project WP142](https://www.vote.caltech.edu/documents/205/WP142.pdf)
- **Bilinirlik:** orta (kulüp geleneği olarak) · **Matematik riski:** yok · **İkilem gücü:** 3
- **Tohum:** Patron, yeğenini ekibe almak istiyor ve "itirazı olan söylesin" diyor. Kimse ağzını açamaz. Defne herkesin gerçekten ne düşündüğünü nasıl öğrenir? Masada şeker kutusu, beyaz kesme şekerler ve kahve çekirdekleri var.

### 17. Yazı-tura ile utandırıcı soru (rastgele yanıt)
- **Çekirdek hile:** Herkes gizlice yazı-tura atar. Yazı gelirse ne olursa olsun "evet" der, tura gelirse doğruyu söyler. Tek bir "evet" kimseyi suçlamaz, ama "evet"lerin beklenenden çok olması grubun gerçeğini gösterir.
- **Kaynak:** Warner, JASA 1965. [Wikipedia](https://en.wikipedia.org/wiki/Randomized_response), [cut-the-knot](https://www.cut-the-knot.org/Probability/EmbarrassingQuestion.shtml). Zarflı fiziksel sürümü: [Moran & Naor, "Polling with Physical Envelopes"](https://www.wisdom.weizmann.ac.il/~naor/PAPERS/polling_abs.html)
- **Bilinirlik:** az · **Matematik riski:** sınırda (sonucu yorumlamak oran ister; ama "hiçbir cevap kimseyi ele vermez" fikri tek başına cevap olabilir) · **İkilem gücü:** 4
- **Tohum:** Ortak buzdolabından başkasının yoğurdunu kim yiyor? Hikmet anket yapıyor, kimse itiraf etmiyor. Defne herkesin dürüst cevap vereceği bir yöntem buluyor ve suçlu yine korunuyor.
- **Uyarı:** Hikâye "suçluyu bulmak" olursa yöntem işe yaramaz, çünkü yöntem kimseyi bulmaz. Soru "**kaç kişi** yapıyor" ya da "bu gerçekten oluyor mu" olmalı.

### 18. Hesabı kim ödedi? (yemek yiyen kriptograflar)
- **Çekirdek hile:** Yan yana oturan her iki kişi, menünün arkasında yalnızca ikisinin göreceği bir para atar. Herkes iki komşu parasının "aynı" mı "farklı" mı olduğunu söyler; ödeyen kişi cevabını ters söyler. Toplam tabloya göre "içimizden biri ödedi" anlaşılır, kim olduğu anlaşılmaz.
- **Kaynak:** Chaum 1988. [Wikipedia: Dining cryptographers problem](https://en.wikipedia.org/wiki/Dining_cryptographers_problem)
- **Bilinirlik:** az · **Matematik riski:** sınırda/var (tek-çift sayımı) · **İkilem gücü:** 3
- **Tohum:** Doğum günü yemeğinde hesap ödenmiş çıkıyor. İçlerinden biri mi ödedi (o zaman ona teşekkür etmeleri ama adını bilmemeleri gerekiyor), yoksa patron mu?
- **Değerlendirme:** Tek-çift mantığı izleyiciyi matematiğe iter. Kanal için zayıf.

### 19. Sadaka taşı (çift yönlü gizlilik)
- **Çekirdek hile:** Veren gece taşın oyuğuna bırakır, ihtiyacı olan gece gidip ihtiyacı kadarını alır. Veren alanı, alan vereni hiç görmez.
- **Kaynak:** Osmanlı geleneği olarak yaygın anlatı. Bu çalışmada akademik bir kaynağı doğrulayamadım. "Askıda ekmek" de akrabası.
- **Bilinirlik:** orta (Türkiye'de) · **Matematik riski:** yok · **İkilem gücü:** 3
- **Tohum:** Defne, ofiste zor durumdaki bir arkadaşa yardım etmek istiyor. O kişi utanır, kimin yardım ettiğini de bilmemeli. Ama ihtiyacı olmayan kimse de bundan almamalı.
- **Uyarı:** "Bilgi değil düşünce" açısından riskli: bilen izleyici bunu klasik olarak görür.

### 20. Sırayla eleme (veto ile seçim)
- **Çekirdek hile:** Seçenekler masaya konur, herkes sırayla birini çizer, kalan seçilir. Kimse tek başına dayatamaz; herkes en nefret ettiğini eleyebilir.
- **Kaynak:** Sosyal seçim kuramında bilinen bir prosedür. Bu çalışmada usta kaynaklı bir bulmaca sürümü bulamadım.
- **Bilinirlik:** orta · **Matematik riski:** yok · **İkilem gücü:** 2

### C. Güvensiz ortamda doğrulama; yalancıyı ve sahteyi yakalama

### 21. Ayrı sorgu, beklenmedik ayrıntı (Susanna)
- **Çekirdek hile:** Birlikte uydurulmuş bir hikâyenin ana çizgisi tutarlıdır, önceden düşünülmemiş ayrıntısı tutmaz. Tanıklar ayrılır ve ikisine de hiç hazırlanmadıkları küçük bir şey sorulur.
- **Kaynak:** Daniel kitabı 13 (Susanna): iki yaşlı ayrı ayrı sorgulanınca biri sakız ağacı, öbürü meşe der. [Wikipedia: Book of Susanna](https://en.wikipedia.org/wiki/Book_of_Susanna), [USCCB metni](https://bible.usccb.org/bible/daniel/13)
- **Bilinirlik:** az (hikâye olarak); yöntem polisiye filmlerden orta · **Matematik riski:** yok · **İkilem gücü:** 5
- **Tohum:** İki stajyer "dün öğleden sonra müşteriye gittik" diyor, aynı hikâyeyi kelimesi kelimesine anlatıyorlar. Defne yalan söylediklerini düşünüyor ama müşteriyi arayamıyor. Cevap: ayrı odalarda "Müşteri size çayı hangi bardakta verdi?" diye sormak.

### 22. Var olmayan madde (yem soru)
- **Çekirdek hile:** Bildiğini iddia eden kişiye gerçeklerin arasına karıştırılmış, aslında **var olmayan** bir şey sorulur. "Onu da bilirim" derse blöfü ortaya çıkar.
- **Kaynak:** Paulhus'un "Over-Claiming Technique" yöntemi. [Paulhus lab](https://paulhuslab.psych.ubc.ca/research/overclaiming/), [UBC açıklaması](https://www2.psych.ubc.ca/~dellab/research/oct.html)
- **Bilinirlik:** az · **Matematik riski:** yok · **İkilem gücü:** 4
- **Tohum:** Necmi, Hikmet'in önerdiği romanı okuduğunu iddia ediyor. Hikmet nasıl anlar? Kitabın sonunu sorarsa Necmi internetten bakmış olabilir. Cevap: "En sevdiğin karakter Rıza Bey miydi?" diye kitapta hiç olmayan birini sormak.
- **Kanal notu:** Kanarya tuzağından (kim sızdırdı) farklı. Burada amaç **blöfü** yakalamak.

### 23. Kefeleri değiştir (hileli terazi)
- **Çekirdek hile:** Kolları eşit olmayan bir terazi tek tartımda kandırır. Mal bir kez sol, bir kez sağ kefede tartılınca hile ortaya çıkar, çünkü iki sonuç farklı çıkar.
- **Kaynak:** "Gauss'un çift tartı yöntemi" olarak anılıyor. Bu çalışmada birincil kaynağı doğrulayamadım.
- **Bilinirlik:** az · **Matematik riski:** sınırda (doğru ağırlığı hesaplamak matematik; yalnızca "hileyi fark etmek" matematiksiz) · **İkilem gücü:** 3
- **Tohum:** Pazarda eski usul iki kefeli terazi var. Hikmet terazinin hileli olduğundan şüpheleniyor, ama başka tartı yok ve satıcının ağırlıkları "resmî".

### 24. Suçlunun korkusunu kullanmak (uzayan sopa)
- **Çekirdek hile:** Herkese aynı boyda bir nesne verilir ve "suçlununki gece bir parmak uzayacak" denir. Masum kimse bir şey yapmaz; suçlu korkup kendi sopasını kısaltır ve kendini ele verir.
- **Kaynak:** Akbar-Birbal halk hikâyesi. [Hindutone anlatımı](https://hindutone.com/stories/birbal-and-the-magic-sticks/)
- **Bilinirlik:** Hindistan'da çok, Türkiye'de az · **Matematik riski:** yok · **İkilem gücü:** 4
- **Tohum:** Ofiste kasa açığı var, beş şüpheli. Hikmet herkese aynı boyda bir kurşunkalem dağıtıyor.
- **Uyarı:** Halk hikâyesi. Kullanıcının "halk bilmecesi yok" kuralı açısından mekanizma alınabilir, hikâye kopyalanmamalı. Ayrıca "batıl inanca kanmak" zayıf bir varsayım; suçlunun inanmasa bile kendini güvenceye alma dürtüsü iyi yazılmalı.

### 25. Pasif iz (un, kakao, toz)
- **Çekirdek hile:** Kimin yaptığını sormak yerine, yapanın üstünde iz kalacak bir düzen kurulur.
- **Kaynak:** Genel pratik ve polisiye klişesi. Usta kaynağı yok.
- **Bilinirlik:** çok · **Matematik riski:** yok · **İkilem gücü:** 2
- **Değerlendirme:** Cevap fazla tahmin edilebilir. Sınır örneği.

### 26. Değeri sen biç, ben o fiyattan alabilirim
- **Çekirdek hile:** Bir şeyin değerini sahibi kendisi söyler. Karşı tarafın o fiyattan satın alma hakkı vardır. Düşük söylerse elinden gider, yüksek söylerse vergisi ya da payı artar; böylece doğru değeri söylemeye zorlanır.
- **Kaynak:** Antik Yunan'daki antika vergisi örneği ve şirket ortaklıklarındaki "shotgun" maddesi, [Schneier](https://www.schneier.com/blog/archives/2009/08/self-enforcing.html)
- **Bilinirlik:** az · **Matematik riski:** yok/sınırda · **İkilem gücü:** 4
- **Tohum:** İki kardeş mirastaki tek arabayı paylaşamıyor. Biri "bu araba eski, ucuz" diyor, öbürü "çok değerli". Ya da: kiracı, ev sahibinin hasar gördüğünü söylediği koltuğun değerini abarttığını düşünüyor.
- **Kanal notu:** 091'e (makine için teklif) yakın olabilir. Kullanmadan önce 091'in mekanizması kontrol edilmeli.

### 27. Söylenenler tutmazsa hiç kimse almaz (korsan altını)
- **Çekirdek hile:** Herkes kendi payını söyler. Toplam eldekine eşitse herkes söylediğini alır, eşit değilse kimse bir şey alamaz. Tek bir açgözlü herkesi yakar; bu yüzden herkes dürüst kalır ve birbirini denetler.
- **Kaynak:** [Schneier, Self-Enforcing Protocols](https://www.schneier.com/blog/archives/2009/08/self-enforcing.html)
- **Bilinirlik:** az · **Matematik riski:** sınırda (toplam alma) · **İkilem gücü:** 3
- **Tohum:** Ortak çekmecedeki çay parası karışmış. Herkes kendi koyduğu miktarı söyleyecek; abartan olursa kimse parasını geri alamayacak.

### 28. Paketler giderek küçülür (güvenilmez kurye)
- **Çekirdek hile:** Kuryenin dürüstlüğü, taşıdığı şeyin değerine bağlıdır. Önce büyük, sonra giderek küçülen paketler gönderilir; kurye kaçarsa yalnızca o paket kaybolur ve sonrası gelmez.
- **Kaynak:** Dennis Shasha, "The Smuggler and the Merchant", Scientific American. [Problem](https://www.scientificamerican.com/article/puzzling-adventures-the-s/), [çözüm](https://www.scientificamerican.com/article/august-2004-puzzle-soluti/)
- **Bilinirlik:** az · **Matematik riski:** var (paket boyutlarının hesabı) · **İkilem gücü:** 2

### 29. Tek kâsede havuz testi
- **Çekirdek hile:** Her kaptan bir kaşık alıp tek kâsede birleştirmek: kâse temizse hepsi temizdir. Tek tek denemek yerine bir kez denenir.
- **Kaynak:** Dorfman 1943, grup testi. [Wikipedia: Group testing](https://en.wikipedia.org/wiki/Group_testing)
- **Bilinirlik:** orta · **Matematik riski:** sınırda · **İkilem gücü:** 2
- **Kanal notu:** İkili kodlamalı türü ("1000 şarap, 10 fare") bilinen bir klasik, kullanılamaz.

### 30. Kurayı tutan en son çeker
- **Çekirdek hile:** Kura kâğıtlarını hazırlayan ya da çöpleri tutan kişi hile yapabilir. Bu yüzden en son o çeker ve elinde kalanı alır. Ardından açılmayan kâğıtlar da açılarak gösterilir.
- **Kaynak:** Kendi kendini denetleyen kural fikri ([Schneier](https://www.schneier.com/blog/archives/2009/08/self-enforcing.html)). Bu somut kural için usta kaynağı bulamadım.
- **Bilinirlik:** orta · **Matematik riski:** yok · **İkilem gücü:** 3
- **Tohum:** Nöbet kurası: Necmi kâğıtları yazdı ve katladı, herkes ondan şüpheli.
- **Kanal notu:** Kesip seçmenin akrabası. De Bono'nun çakıl taşı hikâyesi (bkz. bilinenler listesi) bu ailenin ünlü klasiği.

### D. Değiş-tokuş, taahhüt, kendini bağlamak

### 31. Yırtık banknot (yarısı peşin)
- **Çekirdek hile:** İki taraf da önce karşısındakinin adım atmasını bekler. Banknot ikiye yırtılır, yarısı şimdi verilir, iş bitince öbür yarısı. Yarım banknot tek başına işe yaramaz, ama bütün hâli işe yarar; bu yüzden iki taraf da işi tamamlamaya mecburdur.
- **Kaynak:** Film ve anlatı klişesi. Bu çalışmada usta kaynaklı bir bulmaca sürümünü doğrulayamadım. Yırtık notaların yarı değer kuralları merkez bankalarına göre değişir ([Bank of England](https://www.bankofengland.co.uk/banknotes/damaged-and-contaminated-banknotes)).
- **Bilinirlik:** orta · **Matematik riski:** yok · **İkilem gücü:** 4
- **Tohum:** Necmi, ustanın işi yarım bırakıp kaçmasından korkuyor; usta da işi bitirince paranın verilmeyeceğinden korkuyor.
- **Uyarı:** "Bilgi" riski: banknotun yarısının geçmediği bilgisi gerekir. Bu genel sağduyu sayılır, ama bir banka bilgisini çağrıştırabilir.

### 32. Direksiyonu camdan atmak (geri dönüşü kesmek)
- **Çekirdek hile:** İki taraf da geri adım atmıyorsa kazanmanın yolu, **kendi geri dönme imkânını** karşı tarafın gözü önünde yok etmektir. Böylece karşı tarafın tek akıllı seçeneği çekilmek olur.
- **Kaynak:** Herman Kahn'a atfedilen "tavuk oyunu" taktiği ([Psychology Today](https://psychologytoday.com/za/blog/peace-and-war/202304/games-of-chicken-were-all-in-one-car-or-another)). Schelling'in taahhüt kuramı ([Wikipedia: Chicken](https://en.wikipedia.org/wiki/Chicken_(game))). Atfın birincil kaynağını doğrulayamadım.
- **Bilinirlik:** az-orta · **Matematik riski:** yok · **İkilem gücü:** 5
- **Tohum:** Tek şeritli dar sokak; Hikmet'in arabası ile komşunun arabası burun buruna, ikisi de "sen geri git" diyor. Hikmet ne yapar? Cevap: kontağı kapatır, anahtarı çıkarıp komşunun gözü önünde arka koltuğa, uzanamayacağı yere atar.
- **Uyarı:** Komik ama ahlaki tonu iyi ayarlanmalı. "Kazanmak için kendini bağlamak" fikri izleyiciyi gerçekten şaşırtır.

### 33. Kendine bağlanmak (Ulysses sözleşmesi)
- **Çekirdek hile:** Gelecekteki zayıf ânına güvenmemek için bugün kendine bir ceza ya da kilit kurmak: parayı, sevmediğin bir yere gidecek şekilde emanete bırakmak.
- **Kaynak:** [Wikipedia: Ulysses pact](https://en.wikipedia.org/wiki/Ulysses_pact)
- **Bilinirlik:** orta · **Matematik riski:** yok · **İkilem gücü:** 3
- **Tohum:** Hikmet her pazartesi diyete başlıyor, salı bırakıyor. Defne'ye bir zarf veriyor: "Bir ayda 3 kilo vermezsem içindeki para rakip takımın derneğine gidecek."

### 34. Susarak haber vermek (kanarya beyanı)
- **Çekirdek hile:** "Söylemek yasak" bir şeyi duyurmak için önceden düzenli bir "her şey yolunda" sinyali kurulur. Yasak geldiğinde sinyal **kesilir**. Kimse yasağı çiğnemiş olmaz, ama karşı taraf anlar.
- **Kaynak:** [Wikipedia: Warrant canary](https://en.wikipedia.org/wiki/Warrant_canary), [EFF](https://www.eff.org/deeplinks/2015/01/eff-joins-coalition-launch-canarywatchorg)
- **Bilinirlik:** az · **Matematik riski:** yok · **İkilem gücü:** 5
- **Tohum:** Defne, yeni müdürün bir gün ona "işten çıkarmaları kimseye söyleme" diyeceğini seziyor. Arkadaşı Necmi'yi önceden uyarmak istiyor ama söz verdiğinde sözünü bozmayacak. Cevap: "Her sabah sana 'günaydın, çay demledim' yazacağım. Yazmadığım gün anla."
- **Kanal notu:** Adı benzese de kullanılmış "kanarya tuzağı" (sızdıranı bulmak) ile ilgisi yok. Başlıkta "kanarya" kelimesi kullanılmamalı. 051/060'taki "bilmiyorum da bilgi taşır" fikrine **akraba**, ama mekanizma (önceden kurulmuş sinyal) farklı.

### 35. Taahhüdün zamanlaması (havadayken söyle)
- **Çekirdek hile:** Yazı-turada tahmin para havadayken söylenir. Paranın düştüğünü gördükten sonra söylemek ya da atan kişinin tahmini duyduktan sonra atması hileye kapı açar.
- **Kaynak:** Gündelik gelenek. Usta kaynağı bulamadım.
- **Bilinirlik:** çok · **Matematik riski:** yok · **İkilem gücü:** 1
- **Değerlendirme:** Sınır örneği. Kullanılmış "kapalı zarfla taahhüt" mekanizmasının akrabası.

### 36. Herkes bir kez karıştırır (tek dürüst yeter)
- **Çekirdek hile:** Desteyi her oyuncu sırayla karıştırır. Aralarında yalnızca bir dürüst kişi bile olsa sonuç rastgeledir; hileci sıralamayı ancak en son kendisi karıştırırsa koruyabilir. Bu yüzden son kesme dağıtmayan kişiye verilir.
- **Kaynak:** "Mental poker" literatürü (Shamir, Rivest, Adleman 1979). [Wikipedia: Mental poker](https://en.wikipedia.org/wiki/Mental_poker)
- **Bilinirlik:** orta (kesme geleneği bilinir, nedeni pek düşünülmez) · **Matematik riski:** yok · **İkilem gücü:** 3
- **Tohum:** Bayram okeyi: Hikmet'in taşları dizdiği şüphesi. Kimse kimseye güvenmiyor, dışarıdan hakem de yok.
- **Kanal notu:** Kilitli kutuyla dağıtım kısmı 030'daki iki asma kilit mekanizmasına yakın. Burada yalnızca "sırayla karıştır" fikri alınmalı.

### 37. Zincirleme asma kilitler (herhangi biri açabilsin)
- **Çekirdek hile:** Her kişi kendi kilidini takar ve kilitler zincirin **halkası** olarak birbirine geçirilir. Kim kendi kilidini açarsa zincir kopar ve kapı açılır. Kimse anahtarını kimseye vermez.
- **Kaynak:** [Schneier, Shared Lock](https://www.schneier.com/blog/archives/2012/08/shared_lock.html), çiftlik kapısı pratiği ([DTN, Aralık 2020](https://www.dtnpf.com/agriculture/web/ag/news/article/2020/12/01/december-2020-handy-devices))
- **Bilinirlik:** az · **Matematik riski:** yok · **İkilem gücü:** 5
- **Tohum:** Dört komşunun ortak bahçe kapısı var. Herkesin kendi asma kilidi ve anahtarı var, kimse anahtarını çoğaltmaya razı değil. Tek bir zincir ve dört kilitle kapı öyle kilitlenmeli ki dördünden herhangi biri tek başına açabilsin.
- **Varyant (VE):** "Hepsi birlikteyken açılsın" isteniyorsa kilitler aynı halkaya yan yana takılır. Bu kolay. "Herhangi ikisi açabilsin" ise matematiğe kayar (kombinasyon sayımı); kullanma.
- **Kanal notu:** 030 (iki kilitle kutu takası) ile görsel olarak akraba, mekanizma farklı. Arka arkaya yayınlanmamalı.

### 38. Mühürlü yedek anahtar
- **Çekirdek hile:** Acil durumda ulaşılması gereken ama kullanılırsa haberin olması gereken bir şey, açılınca bozulan bir mühürle bırakılır. Örneğin kapağın üstüne, bandın ve kâğıdın üstünden geçen bir imza.
- **Kaynak:** Genel "camı kır" pratiği. Belirli bir usta kaynağı bulamadım.
- **Bilinirlik:** orta · **Matematik riski:** yok · **İkilem gücü:** 4
- **Tohum:** Defne tatile çıkıyor. Yedek anahtarı komşu Necmi'ye bırakmak zorunda (kombi bozulabilir), ama Necmi'nin meraklı olduğunu biliyor. Necmi'nin girip girmediğini dönünce nasıl anlar?

### E. Kısıtlı kanalda haberleşme ve eşgüdüm

### 39. İki kişilik şapka: biri "aynı", öbürü "farklı"
- **Çekirdek hile:** Her biri yalnızca ötekinin rengini görür ve ikisi aynı anda kendi rengini tahmin eder. Biri "benimki onunkiyle aynı", öbürü "benimki onunkinden farklı" der. Renkler ya aynıdır ya farklı; bu yüzden biri mutlaka bilir.
- **Kaynak:** Winkler'in iki renkli şapka sonucu (Feige'nin genellemesiyle birlikte anılıyor). [Cornell makalesi](https://www.cs.cornell.edu/%7Erdk/papers/Hats.pdf). Winkler'in kitabı ücretsiz: [Dartmouth](https://math.dartmouth.edu/news-resources/electronic/puzzlebook/)
- **Bilinirlik:** az (ünlü şapka bulmacası 36 milyon izlenmeli TED-Ed dizisi; bu iki kişilik sürümü pek bilinmiyor) · **Matematik riski:** sınırda (iki durumlu ayrım, sayı yok) · **İkilem gücü:** 4
- **Tohum:** Bayram sofrasında amca iki yeğene kapalı birer zarf veriyor, içinde kırmızı ya da yeşil kart var. Herkes yalnızca ötekinin kartını görüyor; konuşmak yasak, aynı anda kâğıda yazacaklar. En az biri bilirse harçlık ikisine de.

### 40. Biri bekler, biri arar (buluşma kuralı) ve odak noktası
- **Çekirdek hile:** Kaybolan iki kişi aynı anda birbirini ararsa sonsuza kadar ıskalayabilir. Önceden konmuş asimetrik bir kural ("çocuk olduğu yerde bekler") ya da herkesin aklına ilk gelen yer (Schelling'in odak noktası) sorunu çözer.
- **Kaynak:** Schelling, *The Strategy of Conflict* (1960); New York'ta Grand Central, öğlen deneyi. [Wikipedia: Focal point](https://en.wikipedia.org/wiki/Focal_point_(game_theory)), [Wikipedia: Rendezvous problem](https://en.wikipedia.org/wiki/Rendezvous_problem)
- **Bilinirlik:** orta (kaybolan çocuk kuralı bilinir) · **Matematik riski:** yok · **İkilem gücü:** 4
- **Tohum:** Hikmet ile karısı bayram kalabalığında AVM'de birbirini kaybetti, ikisinin de telefonu kapandı, önceden bir şey kararlaştırmadılar. Hikmet ne yapmalı?
- **Uyarı:** Odak noktası cevabı kültüre bağlıdır ("bilgi" riski). Kural kısmı ("ikimizden biri sabit durmalı") ise mantıkla çıkar.

### 41. Simetriyi kıran kural (kopan telefonu kim arar?)
- **Çekirdek hile:** İki kibar insan aynı anda aynı şeyi yaparsa kilitlenirler: ikisi de arar, hat meşgul; ikisi de kenara çekilir, yol yine tıkalı. Keyfî ama önceden kabul edilmiş bir kural kilidi açar: "ilk arayan tekrar arar".
- **Kaynak:** Dijkstra'nın yemek yiyen filozoflar problemi ([Wikipedia](https://en.wikipedia.org/wiki/Dining_philosophers_problem)); gündelik sürüm için usta kaynağı yok.
- **Bilinirlik:** orta · **Matematik riski:** yok · **İkilem gücü:** 3
- **Tohum:** Defne ile annesi telefonda konuşurken hat koptu. İkisi de hemen geri aradı: meşgul. Yine ikisi de: meşgul. Bir daha nasıl olmaz?

### 42. Sessizlik de bilgidir (gece havlamayan köpek)
- **Çekirdek hile:** Olması gereken bir şeyin olmaması bilgi taşır.
- **Kaynak:** Conan Doyle, "Silver Blaze". Herkesin bildiği ünlü bir sahne.
- **Bilinirlik:** orta-çok · **Matematik riski:** yok · **İkilem gücü:** 3
- **Kanal notu:** 051/060 ("bilmiyorum" bilgi taşır) ile aynı aile. Kullanılmış sayılmalı.

### 43. İki saydam yaprak (görsel şifre paylaşımı)
- **Çekirdek hile:** Bir mesaj, tek başına anlamsız noktalardan oluşan iki saydam yaprağa bölünür. Üst üste konunca mesaj belirir. Hiçbir taşıyıcı tek başına bir şey öğrenmez.
- **Kaynak:** Naor & Shamir 1994. [Wikipedia: Visual cryptography](https://en.wikipedia.org/wiki/Visual_cryptography)
- **Bilinirlik:** az · **Matematik riski:** sınırda (yöntemin nasıl kurulduğu izleyiciden beklenemez) · **İkilem gücü:** 3
- **Tohum:** Hikmet kasa şifresini iki çalışana bölmek istiyor; ikisi de tek başına hiçbir şey anlamamalı. Kâğıdı ikiye yırtmak yetmez, çünkü her biri şifrenin yarısını öğrenir.
- **Değerlendirme:** Soru çok iyi, cevap izleyicinin bulabileceği türden değil. Cevapsız formata (yorumda tartışma) uygun olabilir.

### 44. Boya karıştırma (herkesin önünde ortak sır)
- **Çekirdek hile:** Karıştırılmış boya geri ayrıştırılamaz. Herkes ortak bir renge kendi gizli rengini katar ve karışımı açıkça değiş tokuş eder. Sonra ikisi de aldığı karışıma kendi gizli rengini katar; ikisinde de aynı son renk çıkar, dinleyen ise bu rengi elde edemez.
- **Kaynak:** Diffie–Hellman anahtar değişiminin standart boya benzetmesi. [Wikipedia](https://en.wikipedia.org/wiki/Diffie%E2%80%93Hellman_key_exchange)
- **Bilinirlik:** az · **Matematik riski:** sınırda · **İkilem gücü:** 3
- **Tohum:** Defne ile Necmi, herkesin duyduğu bir toplantı odasında, başkalarının bilmeyeceği ortak bir parola üretmek zorunda. Masada çay, şeker ve süt var. (Karışımla benzetme kurmak zor; çay ve süt kötü bir örnek, çünkü renkten oran tahmin edilebilir.)

### 45. Kesin onay imkânsız (iki general)
- **Çekirdek hile:** Kaybolabilen ulaklarla "mesajını aldığımı aldığını aldım..." zinciri hiç bitmez. Kesin ortak onay sağlanamaz.
- **Kaynak:** [Wikipedia: Two Generals' Problem](https://en.wikipedia.org/wiki/Two_Generals%27_Problem)
- **Bilinirlik:** az · **Matematik riski:** yok · **İkilem gücü:** 3 (cevap "olmaz" olduğu için tatmin zayıf)
- **Tohum:** WhatsApp'ta mavi tik olmadan iki arkadaşın "yarın 8'de buluşuyoruz" kararından ikisinin de emin olması. (Teknoloji bilgisi riski var.)

### F. İz bırakan düzenekler: sormadan bilmek

### 46. Buzun üstündeki bozuk para (geri dönüşsüz kayıt)
- **Çekirdek hile:** Bir bardak suyu dondur ve üstüne bozuk para koy. Dönüşte para dipteyse buz bir ara erimiş ve yeniden donmuştur. Şimdiki hâl aynı görünse bile geçmiş, düzeneğe kaydolmuştur.
- **Kaynak:** Yaygın ev pratiği. [Snopes](https://snopes.com/putting-coin-top-cup-ice-accurately-tell-freezer-lost-power/), sınırları için [NC State Extension](https://brunswick.ces.ncsu.edu/2025/06/coin-in-the-cup-risky)
- **Bilinirlik:** orta (ABD'de viral; Türkiye'de az tahminim) · **Matematik riski:** yok · **İkilem gücü:** 5
- **Tohum:** Hikmet bir haftalığına köye gidiyor; mahallede sık elektrik kesiliyor. Döndüğünde dondurucudaki etler yine taş gibi donmuş olacak, ama arada çözülüp çözülmediğini bilmesi gerek. Masada bir bardak su ve cebinde bozuk para var.
- **Uyarı:** "Bilgi değil düşünce" testini geçer (buzun erimesi ve donması genel sağduyu). Ancak cevabı videodan önce görmüş izleyiciler olabilir.

### 47. Kırılgan işaret ve bilinçli düzen
- **Çekirdek hile:** Kapı aralığına sıkıştırılmış bir kibrit, çekmeceye yapıştırılmış bir saç teli ya da kitapların belli bir sırası: açan kişi işareti bozduğunu fark etmez.
- **Kaynak:** Casus anlatılarının klişesi. Usta kaynağı bulamadım.
- **Bilinirlik:** orta-çok · **Matematik riski:** yok · **İkilem gücü:** 2
- **Değerlendirme:** 38 (mühür) ile birleştirilebilir. Tek başına zayıf.

### 48. Sıfır eklenmesin (rakam ve yazı)
- **Çekirdek hile:** Rakamın yanına yazıyla da yazmak ve kalan boşluğu çizgiyle kapatmak, sonradan ekleme yapılmasını görünür kılar.
- **Kaynak:** Çek yazma geleneği. Usta kaynağı yok.
- **Bilinirlik:** çok · **Matematik riski:** yok · **İkilem gücü:** 2
- **Değerlendirme:** Kurum bilgisi kokuyor. Kullanma.

### G. Karşı tarafın çıkarını ve davranışını kullanmak

### 49. Kalabalıkta tek kişiyi seç
- **Çekirdek hile:** Kalabalıkta herkes "başkası yapar" diye bekler. Yardım isteği belirli bir kişiye yöneltilince sorumluluk dağılmaz.
- **Kaynak:** Seyirci etkisi. [Wikipedia: Bystander effect](https://en.wikipedia.org/wiki/Bystander_effect)
- **Bilinirlik:** orta · **Matematik riski:** yok · **İkilem gücü:** 3
- **Uyarı:** Psikoloji bilgisi gibi okunabilir. Ama "kimse kıpırdamıyorsa çünkü herkes ötekine bakıyor" çıkarımı düşünceyle yapılabilir.

### 50. Bahse girer misin? (inancı ortaya çıkarmak)
- **Çekirdek hile:** Kişinin söylediğine gerçekten inanıp inanmadığını, kaybedebileceği bir şeyi ortaya koymasını isteyerek anlamak.
- **Kaynak:** Genel düşünce. Usta kaynağı yok.
- **Bilinirlik:** çok · **Matematik riski:** yok · **İkilem gücü:** 2

---

## 3. Sınır listesi: bilinen, kullanılamaz klasikler

Bunlar bu ailenin ünlüleri. Sınırı bilmek için listelendi, **önerilmiyor**.

| Klasik | Neden kullanılamaz | Kaynak / görülme |
|---|---|---|
| Şapkalı mahkûmlar dizisi (tek-çift) | Çok bilinir, matematik | [TED-Ed, ~36 milyon](https://www.ted.com/talks/alex_gendler_can_you_solve_the_prisoner_hat_riddle/transcript) |
| Yeşil gözlü ada / çamurlu çocuklar | Çok bilinir; 051/060 ailesi | [TED-Ed, ~16,7 milyon](https://www.ted.com/talks/alex_gendler_can_you_solve_the_famously_difficult_green_eyed_logic_puzzle/transcript) |
| 100 mahkûm, 100 kutu | Çok bilinir, olasılık | [TED-Ed, ~11,3 milyon](https://www.ted.com/talks/yossi_elran_can_you_solve_the_prisoner_boxes_riddle/transcript) |
| Einstein'ın zebra bulmacası | Çok bilinir | [TED-Ed, ~13,5 milyon](https://www.ted.com/talks/dan_van_der_vieren_can_you_solve_einstein_s_riddle/transcript) |
| 100 mahkûm ve ampul/şalter | Çok bilinir, sayma | Winkler, Mathematical Puzzles |
| Monty Hall | Çok bilinir, olasılık | — |
| İki bekçi, biri yalancı (tek soru) | Çok bilinir; 089 ailesi | — |
| 12 madeni para / sahte para tartısı | Matematik | — |
| Shapovalov'un "gizli tartı"sı | Az bilinir ama tamamen matematik | [Khovanova](https://blog.tanyakhovanova.com/2009/08/unrevealing-coin-weighings/), [SciAm](https://www.scientificamerican.com/article/privacy-and-counterfeit-coins/) |
| 1000 şarap, 10 fare (ikili kodlama) | Bilinir, matematik | [PBS Infinite Series](https://www.pbs.org/video/can-you-solve-the-poison-wine-challenge-kzohvo) |
| Fitch Cheney 5 kart hilesi | Matematik | — |
| Rus kartları (Kirkman/van Ditmarsch) | Matematik | van Ditmarsch 2003 (URL doğrulanmadı) |
| Üç şalter, bir ampul (sıcaklık) | Çok bilinir | — |
| Atları değiştir (en yavaş at yarışı) | Çok bilinir, yanal düşünme | — |
| Devrilen yol tabelası | Çok bilinir | — |
| De Bono'nun çakıl taşları (iki siyah taş) | Bilinir | — |
| Süleyman hükmü / Kafkas tebeşir dairesi | Çok bilinir | — |
| Cheryl'in doğum günü | Bilinir (2015'te viral); 051 ailesi | — |
| Peru yazı-turası (telefonda adil para atma) | Az bilinir, ama kanalda kullanılan zarfla taahhüde yakın; mantık devresi gerekir | CS Unplugged, Etkinlik 17 (Bell, Witten, Fellows 1998) |

**Kanalda zaten kullanılmış (tekrar önerilmedi):** sıfır bilgi renk kanıtı (061), "bilmiyorum" zinciri (051, 060), geçişsiz zarlar (046), iki asma kilitle kutu takası (030), hileli paradan adil sonuç (042), gizli Noel Baba kurası (088), tek soruyla yüzük (089), makine için teklif (091), tek bardak çevirme (047), maaş ortalaması (062), kesip seçme, zarfla taahhüt (taş-kâğıt-makas), kanarya tuzağı, "ikisi de evet derse" kapısı, çerçeveli börek kesimi.

---

## 4. Kısa liste: kanal için en umut verici 12 mekanizma (sıralı)

| # | Mekanizma | Neden |
|---|---|---|
| 1 | **12. Şifreli asma kilit** | 061'in mantık kardeşi: güvensizlik, gizli sır, tek hamle. Bavul kilidi herkesin evinde var. Cevap tek cümle ("kilidi şüphelinin dolap numarasına kur, öbürü kendi tahminini bir kez çevirsin"). Klik sesi doruk vuruşu olur. Az bilinir, matematik yok. |
| 2 | **7. Soran da bilmesin (Clever Hans)** | Yeni bir ikilem türü: dürüst bir iddia sahibi farkında olmadan hile yapıyor. Köpek ve bardaklar, karakter komedisi için ideal. Cevap sağduyuyla bulunur. |
| 3 | **46. Buzdaki bozuk para** | "Şimdi her şey aynı görünüyor; geçmişte ne oldu?" Görsel olarak çok güçlü, matematik ve kurum bilgisi gerektirmiyor. Türkiye'de az biliniyor (tahmin). |
| 4 | **32. Direksiyonu camdan atmak** | En güçlü "insanı ikileme sokan" kurgu: kazanmak için kendi seçeneğini yok etmek. Dar sokak sahnesi herkesin yaşadığı bir an. |
| 5 | **37. Zincirleme asma kilitler** | Somut, görsel, tamamen mantık. "Dört kilit, bir zincir, herkes tek başına açabilsin" kısıtı çok net. 030 ile arka arkaya yayınlanmamalı. |
| 6 | **34. Susarak haber vermek** | Sözünü bozmadan uyarmak: ahlaki bir ikilem ve zarif bir yöntem. Ofis dramasına çok uygun. Başlıkta "kanarya" kelimesi geçmemeli. |
| 7 | **21. Ayrı sorgu, beklenmedik ayrıntı** | Yalancıyı yakalamanın en temiz yolu; çözümü izleyici "aa, tabii" diye bulur. Şövalye-yalancı kalıbından tamamen farklı: mantık tablosu yok, insan durumu var. |
| 8 | **1. Karton pencere (Waldo)** | 061 ailesinden ama maskeleme mekanizmasıyla. "Bulduğunu kanıtla, yerini söyleme" sorusu kısa ve çarpıcı, cevap tek nesne. |
| 9 | **22. Var olmayan madde** | Blöf yakalama. Ofis ya da aile sofrasında çok doğal; cevap komik. |
| 10 | **39. İki kişilik şapka: aynı/farklı** | Ünlü şapka bulmacasının az bilinen ve matematiksiz iki kişilik çekirdeği. "En az biri mutlaka bilir" iddiası imkânsız görünüyor. |
| 11 | **17. Yazı-tura ile utandırıcı soru** | "Kimse yalan söylemeden suçlu da korunsun" paradoksu güçlü. Hikâye "kim" değil "gerçekten oluyor mu" sorusuna kurulmalı (madde notuna bakın). |
| 12 | **31. Yırtık banknot** | Karşılıklı güvensizlikte adil değiş-tokuş. Gündelik ve tek hamle. Yarım banknotun geçmediği bilgisi genel sağduyu sayılır. |

**Yedekler:** 11 (bardaklar; 12 ile aynı problem, birini seçin), 13 (rezervasyon), 2 (Ali Baba; 061'e çok yakın), 3 (kilitli kutuya not), 24 (uzayan sopa; halk hikâyesi uyarısıyla), 26 (değeri sen biç; 091 kontrolü gerekir), 38 (mühürlü anahtar), 40 (biri bekler, biri arar).

**Çeşitlilik notu:** 12, 11 ve 13 aynı problemin üç çözümü. Kısa listede yalnızca 12 var. 1 ve 2 ile 061 aynı aileden (sıfır bilgi); "aynı biçimden en çok 2" kuralı gereği 061'den sonra bu aileden en fazla bir tane daha yayınlanmalı.

**Belirsizlikler:** 19, 23, 30, 31, 38 ve 41'in usta kaynağını doğrulayamadım. Gündelik pratik olarak not ettim. 32'deki Kahn atfı ikincil bir kaynağa dayanıyor. Bilinirlik değerleri benim tahminim, ölçüm değil.
