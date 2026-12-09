# C: Bilgi ve ifade mantığı, özgün adaylar (8 Ara 2026)

**Tür:** Bir sorunun, bir kelimenin ya da bir kelimenin seçilmesinin kendisi bilgi taşır. Yalancı/doğrucu tablosu, "biri yalan söylüyor", Cheryl, çamurlu çocuklar, toplam-çarpım ve şapka tahmini aileleri kullanılmadı.

**Betikler:** `research/ozgun_uretim_2026-12-08/betikler/`
- `c1_koridor_arama.mjs`: C1 için tasarım taraması (6 kişi × 3 özellik, bütün çoklu kümeler).
- `c1_koridor_dogrula.mjs`: C1 ve C3'ün seçilen fotoğrafla doğrulaması.
- `c2_tek_kelime.mjs` (`node c2_tek_kelime.mjs ara 5`): C2 taraması, iki ayrı çözüm modeliyle (birebir eşleme ve yinelemeli en iyi tepki).
- `c2_tek_kelime_dogrula.mjs`: C2 doğrulaması. Ayrıca "sessizlik" sürümünün neden imkânsız olduğunu gösterir.

**Arşiv taraması:** `stok_paneli/veri.json` içindeki 129 kayıt ve `research/` altında anahtar kelime araması yapıldı. Kulak misafiri soruları, tek kelimelik işaret ya da uyarlamalı soru sızıntısı mekanizmasına rastlanmadı. En yakın kayıtlar şunlar:
- 058 Soru eki: sorunun biçimi sorana dair bilgi taşıyor, ama tek cümlelik dil bilgisi okuması.
- 171 Dondurma pusulası: eylem bilgi taşıyor, ama protokol tasarımı.
- 051 Kimin sayısı büyük: "bilmiyorum" zinciri.

Bu üçü de buradaki adaylardan ayrı mekanizmalar.

---

## C1. Koridordaki sorular · zorluk 8

**Şartlar (panel, 74 kelime):**
Hikmet Bey duvardaki köy fotoğrafından birini aklından tuttu: Necmi, Rıza Amca, Sevgi, Gülten Teyze, Elif, Efe. Kerem evet-hayır soruları soruyor, Hikmet Bey yalnız başıyla cevap veriyor. Defne kapının ardında: soruları duyuyor, cevapları göremiyor. Kerem iyi oyuncudur; cevabını zaten bildiği soruyu sormaz, bulduğu an "Buldum" der.
Kerem: "Gözlüklü mü?" … "Şapkalı mı?" … "Atkılı mı?" … "Buldum!"
Defne de buldu. Kimi?

**Fotoğraf (ekranda görünür):**

| Kişi | Gözlük | Şapka | Atkı |
|---|---|---|---|
| Necmi | var | kasket | var |
| Rıza Amca | var | yok | yok |
| Sevgi | yok | hasır şapka | yok |
| Gülten Teyze | yok | yok | var |
| Elif | yok | bere | var |
| Efe | yok | bere | var |

Kış fotoğrafı; çocuklar bereli ve atkılı.

**Cevap:** Sevgi. Gözlüğü yok, şapkası var, atkısı yok.

**Neden doğru:** Her sorunun sorulmuş olması bir önceki cevabı ele veriyor.
1. Cevap "gözlüklü" olsaydı geriye Necmi ile Rıza Amca kalırdı. "Şapkalı mı?" sorusu bu ikisini ayırır ve Kerem ikinci sorudan sonra "Buldum" derdi. Oysa üçüncü soruyu sordu. Demek ki gözlüğü yok.
2. Gözlüksüzler Sevgi, Gülten, Elif ve Efe. Şapkasız tek kişi Gülten. Cevap "hayır" olsaydı Kerem yine ikinci sorudan sonra bulmuş olurdu. Demek ki şapkası var: Sevgi, Elif ya da Efe.
3. "Atkılı mı?" sorusuna evet denseydi Elif ile Efe kalırdı ve Kerem "Buldum" diyemezdi. Demek ki atkısı yok: Sevgi.

**İlk akla gelen yanlış yol:** "Üçünü de sordu, demek ki üçü de var" deyip Necmi'yi seçmek. Kişi gözlüklü, şapkalı ve atkılı olan tek kişi olduğu için bu cevap insana güvenle seçtiriyor. Sonra "Kerem cevapları duydu, Defne duymadı, bilinemez" diye takılmak. Bakış değişikliği şu: soruların içeriğine değil, sorulmuş olmalarına bakmak. Bir sonraki soru, önceki cevabın izini taşır.

**Sade sürüm (ilk akla gelen sorulara uygun, zorluk 6):** 5 kişi, iki soru ("Gözlüklü mü? Şapkalı mı? Buldum").
- Necmi ve Rıza gözlüklü ve şapkalı.
- Sevgi ve Gülten yalnız şapkalı.
- Efe'de ikisi de yok.

Cevap Efe: sorulan iki özelliğin ikisi de onda yok. Betik bunu da tek çözüm olarak doğruluyor. Cevabı "ikisi de yok" olduğu için çarpıcı, ama Efe tek "boş" kişi olarak sırıtıyor. Ana sürüm bu yüzden üç sorulu.

**Özgünlük kontrolü:**
- Aranan sorgular: "overhear only the questions twenty questions puzzle", "guess who eavesdrop questions puzzle". Türkçede "yirmi soru oyunu kulak misafiri", Rusçada "услышал только вопросы загадка". Doğrudan eşleşme çıkmadı.
- Kaynak akrabası: Kim Kimdir? (Guess Who) oyunu ve ikili arama. Oralarda soru cevabı bulmak içindir. Burada soru, duyamadığın cevabın taşıyıcısı.
- Dudeney'in "Twenty Questions" bulmacası (Modern Puzzles 101) soru sayısıyla ilgilidir, farklı.

**Doğrulama:** `c1_koridor_dogrula.mjs` her hedef için şunu sınıyor: Kerem bu kurallarla bu soru dizisini sorar ve tam bu noktada durur mu? Sonuç: tutarlı tek hedef Sevgi. Necmi, Rıza, Gülten, Elif ve Efe eleniyor.

**"Ama" turu:**
- "Kerem kontrol için sormuş olamaz mı?" Kuralda kapalı: "cevabını bildiği soruyu sormaz".
- "Hikmet Bey başka bir şey söyledi mi?" Hayır, yalnız başını sallıyor.
- "Defne fotoğrafı biliyor mu?" Evet, duvarda asılı, ekranda da görünüyor.

**5 soru:**
1. İlk cevap doğru mu? Hayır, ilk cevap Necmi.
2. Cevap elemeyle sırıtıyor mu? Sevgi tek özellikli üç kişiden biri; öne çıkmıyor.
3. Hangi cümle cevabı söylüyor? Hiçbiri. Kuralın cümlesi gerekli, ama yön göstermiyor.
4. "Ama niye" kalıyor mu? Hayır; oyun kuralı Kerem'in oyun tarzı.
5. İpucu gösterilince cevap çıkıyor mu? Fotoğraf gösteriliyor; cevap ancak soruların sırasından çıkıyor.

---

## C2. Düğünde tek kelime · zorluk 8

**Şartlar (panel, 88 kelime):**
Düğünde müzik çok yüksek. Hikmet Bey, zarfı kime vereceğini salonun öbür ucundaki Kerem'e tek kelimeyle bağıracak. Önceden yalnız şunu konuştular: Hikmet Bey o misafirin üstünde gerçekten görünen tek bir şeyi söyleyecek (gözlük, şapka, atkı, bıyık ya da baston). Hangi misafiri seçerse seçsin Kerem kesin bulabilmeli; ikisi de çok akıllı. Misafirler:
- Sevgi (gözlük)
- Necmi (gözlük, şapka)
- Efe (şapka, atkı)
- İsmet (atkı, bıyık)
- Rıza Dede (bıyık, baston)

Hikmet Bey "Atkı!" diye bağırdı. Zarf kime?

**Cevap:** Efe.

**Neden doğru (soldan zincir):**
1. Sevgi'nin üstünde gözlükten başka bir şey yok. Hikmet Bey Sevgi'yi seçseydi "gözlük" demek zorunda kalırdı; bu yüzden "gözlük" Sevgi'ye ayrılmıştır.
2. Necmi için "gözlük" kullanılamaz; ona "şapka" kalır.
3. Efe için "şapka" kullanılamaz; ona "atkı" kalır.
4. Atkı Efe'nindir. İsmet için Hikmet Bey "bıyık" derdi, Rıza Dede için de "baston".

Sağdan da aynı sonuç çıkıyor: baston yalnız Rıza Dede'de, demek ki bıyık İsmet'in, demek ki atkı Efe'nin. Zincir iki uçtan da üç adım; kestirme yol yok.

**İlk akla gelen yanlış yol:** "Atkı iki kişide var (Efe ve İsmet), bilinemez." Ya da yarım bir dil sezgisi: "İsmet olsaydı bıyık derdi, demek ki Efe." Bıyık Rıza Dede'de de olduğu için bu gerekçe çöküyor. Ters yönden "Efe olsaydı şapka derdi, demek ki İsmet" gerekçesi de çöküyor, çünkü şapka Necmi'de de var. İki sezgi birbirini götürüyor. Bakış değişikliği şu: tek tek kişilere değil, beş kişilik bütün düzene bakmak. Kelimeler kişilere ancak tek bir biçimde dağıtılabilir.

**Özgünlük kontrolü:**
- Aranan sorgular: "one word hint identify person glasses hat puzzle", "reference game puzzle", "Hanabi hint convention puzzle". Bulmaca olarak doğrudan eşleşme çıkmadı.
- **Kaynak akrabası (dürüstçe):** Bilişsel bilimdeki "referans oyunları". Frank ve Goodman'ın 2012'deki deneyinde gözlüklü/şapkalı yüzler var ve "gözlük" kelimesi, şapkası olmayan gözlüklü yüze yorumlanıyor. Orada çıkarım tek adım. Burada beş kişilik zincir var ve tek adımlık sezgi iki yönde de çöküyor. Hanabi kart oyunundaki ipucu gelenekleri de aynı aileden.

**Doğrulama:** `c2_tek_kelime_dogrula.mjs`
- Birebir eşleme tek: Sevgi = gözlük, Necmi = şapka, Efe = atkı, İsmet = bıyık, Rıza = baston.
- Yinelemeli en iyi tepki modeli de aynı sabit noktaya varıyor. Hikmet Bey'in yalnız hedefi için düşünmesi ile bütün düzeni kurması aynı sonucu veriyor.

**Denenip atılan sürüm, "Hikmet Bey hiçbir şey söylemedi":** Sessizliği altıncı işaret yapınca betik şunu gösterdi: herkesin üstünde en az bir şey varsa tek çözümlü tasarım yok (0 tasarım). Sessizlik herkese uyduğu için, sessizliğin sahibi her zaman kendi kelimesini başka biriyle takas edebilir. Sessizlik ancak üstünde hiçbir şey olmayan kişiyi gösterebilir, bu da bilmeceyi önemsizleştirir.

**"Ama" turu:**
- "Hikmet Bey eliyle gösteremez mi?" Kalabalık salon; panele "Kerem onu görmüyor, yalnız sesini duyuyor" eklenebilir.
- "İki kelime bağıramaz mı?" Kural: tek kelime.
- "Neden yalnız beş kelime?" Önceden konuştular; misafirlerde göze çarpan şeyler bunlar.

**5 soru:**
1. İlk cevap doğru mu? Hayır; ilk cevap "bilinemez" ya da İsmet.
2. Cevap sırıtıyor mu? Hayır; Efe iki özellikli üç kişiden biri.
3. Hangi cümle cevabı söylüyor? Hiçbiri.
4. "Ama niye" kalıyor mu? Düğün gürültüsü tek kelimeyi doğal kılıyor.
5. İpucu gösterilince cevap çıkıyor mu? Hayır; misafir listesi zaten tam veriliyor, zorluk tamamen düzende.

---

## C3. Koridordaki sorular 2: Kerem'in kalkanı · zorluk 8 (C1'in devamı, dizi olarak)

**Şartlar (panel, 62 kelime):**
Ertesi gün aynı oyun, aynı fotoğraf. Kerem bu kez Defne'nin kapının ardında dinlediğini biliyor ve onun bulmasını istemiyor. Sorular yine yüksek sesle ve evet-hayır; Hikmet Bey yine başıyla cevap veriyor. Fısıldamak, yazmak, işaret etmek yok. Kerem kişiyi kesin bulmalı, Defne ise hiçbir ipucu yakalamamalı. Kerem nasıl sormalı?

**Cevap:** Soruları cevaplara göre değil, baştan belirlenmiş sabit bir sırayla sormalı ve cevap ne olursa olsun hepsini sormalı. "Buldum" da hep aynı yerde, en sonda denmeli.
- Örnek liste: "Gözlüklü mü? Şapkalı mı? Atkılı mı? Kız mı?" Altı kişinin cevap dizileri birbirinden farklı (1110, 1000, 0101, 0011, 0111, 0110), yani Kerem herkesi ayırabiliyor.
- Defne her durumda aynı dört soruyu aynı sırayla duyuyor, yani hiçbir şey öğrenemiyor.

**Neden doğru:** C1'de sızıntının kaynağı, bir sonraki sorunun önceki cevaba göre seçilmesiydi. Ayrıca "Buldum"un ne zaman dendiği de bilgi taşıyordu. İkisi de sabitlenince Defne'nin duyduğu metin cevaplardan bağımsız olur.

**İkinci geçerli cevap:** Defne'nin "Kerem boş soru sormaz" varsayımını bilerek bozmak, yani bile bile gereksiz soru sorup onu yanlış kişiye götürmek. Şartlara uyuyor (Defne bulamıyor). Ama Defne kuşkulanırsa işe yaramaz; sabit liste her durumda çalışıyor.

**İlk akla gelen yanlış yollar:**
- "Hiç soru sormasın": o zaman Kerem de bulamaz.
- "Kafa karıştıran sorular sorsun": cevaplara göre seçilen her soru yine iz bırakır.
- "Çok soru sorsun": soru sayısı cevaba bağlıysa yine iz bırakır.

Bakış değişikliği şu: ustalık sızıntıdır. Akıllı oyuncu olmaktan bilerek vazgeçmek, yani "aptalca" sabit sorular sormak, sırrı korur.

**Özgünlük kontrolü:** Bulmaca olarak eşleşme bulunmadı. Kaynak akrabası, bilgisayar bilimindeki "uyarlamalı olmayan sorgu" (non-adaptive group testing) ve yan kanal sızıntısı fikri. Bunlar teknik bilgi olarak gerekmiyor; sağduyuyla bulunuyor.

**Doğrulama:** `c1_koridor_dogrula.mjs`
- Sabit listeyle altı cevap dizisinin altısı da farklı.
- Akıllı (uyarlamalı) Kerem'in transkriptleri 4 farklı biçim alıyor, yani Defne'ye bilgi sızıyor (ör. Gülten'de "Buldum" erken geliyor).
- Sabit listede transkript tek biçim.

**5 soru:**
1. İlk cevap doğru mu? Hayır.
2. Sırıtma var mı? Yok; cevap kişi değil, yöntem.
3. Hangi cümle cevabı söylüyor? Hiçbiri.
4. "Ama niye" kalıyor mu? Yasaklar (fısıltı, yazı) oyunu tanımlıyor; sağduyulu.
5. İpucu gösterilince cevap çıkıyor mu? Hayır.

**Not:** C1 izlenmeden C3'ün kurulumu uzun kalır. İkisi "Koridor 1/2" olarak art arda yayınlanırsa en güçlü hâline gelir (arşivdeki "Son Vapur 1/2/3" dizisi gibi).

---

## Elenenler (bir cümleyle)

- **"Hikmet Bey sustu"** (sessizlik de bir işaret): Betik, herkesin bir özelliği varken tek çözümün imkânsız olduğunu gösterdi; ancak "hiçbir şeyi olmayan kişi" olur, o da önemsiz.
- **Asansöre basan şüpheli** (kapıcı herkese "bozuk" dedi; düğmeye basan evde değildi): Tek adımlık. Ayrıca "alışkanlıkla bastı" ve "uyuyordu, kapıyı açmadı" açıkları kapatılamıyor.
- **Üç kişilik yılbaşı kurası** (kendini çekme yasağı sürprizi bozar): İnternette bilinen bir gözlem ve permütasyon kokuyor.
- **Sürprizi bozmayan dede** (yalnız ele verecek soruya susmak susmayı ele verir): Tek adımlık; doğru "kural" sorusu da açık uçlu.
- **"Kimse hafta sonumu sormadı"** (sürpriz partinin sessizlikten anlaşılması): Psikolojiye dayanıyor; birden çok açıklama şartlara uyuyor.
- **Bekleme salonunda "Son kim?"** (son kişi dışarı çıkınca kimse el kaldırmıyor): Kolay, derinliği yok.
- **"Bindim de, sessizlik gel demek olsun"** (arıza durumunda güvenli sessizlik): Mühendislik sağduyusu, kısa sürede bulunuyor.
- **Barda üç mantıkçı / "Hepiniz çay mı?" "Bilmiyorum"**: Bilinen şaka, aynı mekanizma.
- **Karne gösterme** (gösterilmeyen karnenin kötü sanılması herkesi göstermeye iter): İktisat kavramı; kural kurgusu zorlama.
- **Hiç şaşırmayan çalışan sızıntıyı yaptı**: Klasik dedektif kalıbı; cevap sırıtıyor.
- **Boş doğruluk** ("bu hafta bütün notlarım 100"; sınav yok): Bilinen kalıp, arşivdeki "Kahvede yemin" ile aynı aile.
- **"Moore cümlesi"** (söylenince yanlışlanan doğru cümle): Felsefi, Reels için soyut; birçok cevap var.

## Genel not

Bu türde 8+ seviyesine çıkan, birbirinden gerçekten farklı dört mekanizma bulamadım. Ayıklamadan geçenler üç aday, ve üçü aynı çekirdekte birleşiyor: **seçim bilgi taşır.**
- C1'de seçilen soru bilgi taşıyor.
- C2'de seçilen kelime bilgi taşıyor.
- C3'te bu sızıntıyı kapatmak isteniyor.

Brief "sayıdan çok kalite" dediği için 7 puanlık adaylarla sayıyı tamamlamadım.

Üçü de görsel olarak fotoğraf ya da kişi dizisine dayanıyor. Aynı haftaya en çok ikisi konmalı (çeşitlilik kuralı). En iyi ikili C1 + C2.
