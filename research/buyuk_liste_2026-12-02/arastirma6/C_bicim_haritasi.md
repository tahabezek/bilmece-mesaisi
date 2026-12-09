# C. Bilmece biçimleri haritası ve neyin yayıldığı

Tarih: 4 Aralık 2026. Hazırlayan: araştırma alt ajanı (C kolu).
Soru: Dünyanın bilmece ustaları gerçekten hep "dört kişi, biri yalan söylüyor" mu yapıyor? Cevap: hayır. Bu biçim, ustaların elindeki kırktan fazla biçimden yalnızca biri. Bizim listede ise payı üçte bire yaklaşıyor.

---

## 0. Kısa sonuç

1. **Kanalın kendi verisi ve dünya verisi aynı şeyi söylüyor.** En çok izlenen bilmeceler bir yöntem kurduruyor (Renk körü: 61 bin, 132 yorum; TED-Ed şapka bilmecesi: 37,5 milyon) ya da "kim neyi biliyor" diye düşündürüyor (Bilmiyorum: 29,5 bin; Kimin sayısı: 15,8 bin; TED-Ed yeşil gözler: 16,7 milyon). Bir tablodan yalancı ayıklatan bilmeceler kanalda 1,5–2,6 bin izlenmede kalıyor. Uzun dedektif ve şüpheli dizisi hikâyeleri de 1–2 bin bandında.
2. **Seçili 40 bilmecenin dağılımı:** yaklaşık 14'ü söz mantığı tablosu (yalancı/doğrucu, gün yalancısı, sıralama, koşul ağı), yaklaşık 20'si "nereden anladı" türü iz okuma. Yöntem ya da tasarım bilmecesi 4 tane. İkilem, oyun ya da ЧГК tipi bilmece neredeyse yok.
3. **En az kullanılan güçlü biçimler:** iletişimsiz buluşma (Schelling), sosyal ikilem, ters teşvik, kendini ele verdiren tuzak, Wason kart denetimi, gizli kural bulma, ЧГК'nın "kimin işine yarar" ve "kim yapmak zorunda kaldı" soruları, blöf ya da rakibin aklını okuma, çürük ispat, taahhüt (mühürlü zarf).
4. **Kota önerisi:** 20 bilmecede aynı biçimden en çok 2. Söz mantığı ailesinden toplam en çok 3, iz okuma ve dedektif ailesinden toplam en çok 4. En az 6 bilmece yöntem, protokol ya da ikilem ailesinden; en az 2 bilmece ЧГК tipi. Ayrıntı 4. bölümde.

---

## 1. Kaynaklardan gelen veri

### 1.1 Kanalın kendi verisi (research/analiz_veri_2026-12-02.json, Buffer)

| Bölüm | İzlenme | Yorum | Paylaşım | Biçim |
|---|---|---|---|---|
| 061 Renk körü | 61.359 | 132 | 67 | sıfır bilgi kanıtı (yöntem) |
| 060 Bilmiyorum | 29.544 | 110 | 17 | soru tasarımı + bilgi taşıyan "bilmiyorum" |
| 003 İstanbul | 18.786 | 13 | 20 | kelime oyunu (artık yasak) |
| 051 Kimin sayısı | 15.778 | 18 | 16 | ortak bilgi zinciri |
| 046 Taş-kâğıt-zar | 10.888 | 5 | 16 | geçişsiz seçim (oyun) |
| 035 Kaşar | 10.480 | 0 | 0 | matematik |
| 077 Bekçi | 10.171 | 15 | 11 | zaman planlama |
| 045 Farklı sayılar | 7.173 | 1 | 4 | yalancı sayma |
| 076 Torunlar | 2.631 | 6 | 1 | "biri doğru" tablosu |
| 059 Tanık | 2.102 | 1 | 0 | dedektif / tanık |
| 058 Soru eki | 1.892 | 6 | 0 | dedektif |
| 036 Yalancılar | 1.696 | 0 | 0 | yalancı tablosu |
| 009 Çay ocağı | 1.517 | 0 | 0 | kendine gönderme |

Okuma: İlk iki sırada iki ortak özellik var. İkisinde de izleyici bir **plan kuruyor**, ikisinde de cevap **tek kelimeyle verilemiyor**, yorumda anlatılması gerekiyor. Yorum sayısı (132 ve 110) öbür bölümlerin on katı.

### 1.2 TED-Ed "Can you solve the riddle" serisi

Görüntülenme sayıları 4 Aralık 2026'da ed.ted.com koleksiyon ve arama sayfalarından okundu. Kaynaklar: https://ed.ted.com/ted_ed_collections/can-you-solve-this-riddle (1. ve 2. sayfa) ve https://ed.ted.com/search?filter=ted-ed-lessons&qs=can+you+solve+the+riddle. TED-Ed'in on yıl yazısına göre en çok izlenen bilmece şapka bilmecesi: https://ed.ted.com/blog/2022/03/09/10-years-of-ted-ed-the-most-popular-videos-from-our-first-decade

| Bilmece | Görüntülenme | Yapı | Sayısız mı? |
|---|---|---|---|
| Prisoner hat | 37.518.862 | önceden anlaşılan strateji, sınırlı iletişim (şapka) | hayır (çift/tek) |
| Bridge | 24.373.603 | zaman planlama (köprüden geçiş) | hayır |
| Green-eyed logic puzzle | 16.684.176 | ortak bilgi: herkesin bildiğini söylemek | sınırda |
| Virus | 14.715.030 | ızgarada rota (renkleme/parite); ayrıntı doğrulanmadı | hayır |
| Wizard standoff | 14.622.123 | üç taraflı düello; çözüm metni doğrulanmadı | büyük ölçüde |
| Three gods | 13.911.487 | soru tasarımı (doğru/yalan/rastgele) | evet |
| Einstein's riddle | 13.421.444 | eşleştirme ızgarası | evet |
| Pirate | 12.537.025 | geriye doğru oyun teorisi | hayır |
| Locker | 12.194.539 | bölen sayısı | hayır |
| Prisoner boxes | 11.276.603 | permütasyon döngüsü | hayır |
| Temple | 11.022.197 | fitille zaman ölçme | sınırda |
| Passcode | 10.248.872 | yapısı doğrulanmadı | bulunamadı |
| Unstoppable blob | 9.710.902 | bulunamadı | bulunamadı |
| Counterfeit coin | 9.314.468 | tartı | hayır |
| Egg drop | 9.192.689 | optimizasyon | hayır |
| Frog | 8.693.839 | koşullu olasılık | hayır |
| River crossing | 7.772.471 | geçiş planlama | evet |
| Airplane | 7.654.629 | yakıt hesabı | hayır |
| Penniless pilgrim | 7.314.379 | rota | hayır |
| Fish | 6.558.490 | eşleştirme ızgarası | evet |
| Control room | 5.920.786 | bulunamadı | bulunamadı |
| Ragnarok | 5.361.978 | bulunamadı | bulunamadı |
| Seven planets | 4.758.859 | bulunamadı | bulunamadı |
| Dark coin | 4.669.346 | bulunamadı | bulunamadı |
| Birthday cake | 2.337.592 | bulunamadı | bulunamadı |
| Death race | 2.091.863 | bulunamadı | bulunamadı |
| Computer virus | 1.510.390 | bulunamadı | bulunamadı |
| Billy Bonka | 1.125.500 | bulunamadı | bulunamadı |
| Alien pyramid | 1.121.843 | bulunamadı | bulunamadı |
| Pandora's box | 839.752 | bulunamadı | bulunamadı |

Okuma:
- Sayılar yaşla karışık. 2015–2017 bilmeceleri 10–37 milyonda; 2022 sonrası olanlar 1–2 milyonda. Bu yüzden sıralama "en iyi yapı" değil, "en eski ve en iyi yapı" diye okunmalı.
- Zirvedeki sayısız yapılar üç aileden: **önceden plan kurma** (şapka, üç tanrı), **ortak bilgi** (yeşil gözler) ve **eşleştirme ızgarası** (Einstein). Izgara bizde zaten fazla. Plan kurma ve ortak bilgi ise kanalın en iyi iki bölümüyle aynı aile.
- TED-Ed bilmecelerinin çoğu matematik içeriyor (çift/tek, bölen, döngü, olasılık). Bizim kuralımızla çoğu dışarıda kalıyor.

### 1.3 Alex Bellos, Guardian pazartesi bilmecesi

- Köşe Mayıs 2015'te başladı, iki haftada bir yayınlanıyor; on yılda 260 köşeye ulaştı. Kaynak: https://www.inkl.com/news/can-you-solve-it-the-deductive-decade-ten-years-of-monday-puzzles (Guardian'ın aynası; Guardian sayfasının kendisine erişilemedi).
- **Jack, Anne, George bilmecesi** ("Evli biri bekâr birine bakıyor mu?"): Vice Almanya'ya göre 140 binden fazla katılımcının yaklaşık %75'i yanlış cevap verdi; Bellos'un aktarımıyla oran %80'e yakın. Kaynaklar: https://www.vice.com/de/article/warum-die-meisten-menschen-an-diesem-enorm-einfachen-logikraetsel-scheitern-555/ ve https://www.inkl.com/news/can-you-solve-it-the-logic-question-almost-everyone-gets-wrong. Kanalda 010 Bakış adıyla yayınlandı (1.574 izlenme; kart çok şey ele veriyordu).
- **Newcomb anketi (30 Kasım 2016):** 31.854 oy; %53,5 tek kutu, %46,5 iki kutu. İkiye bölünmüş bir ikilem bu kadar oy topladı. Kaynaklar: https://www.inkl.com/news/newcomb-s-problem-which-side-won-the-guardian-s-philosophy-poll ve https://www.lesswrong.com/posts/7aXbpdYqhWqzyyx8Y/a-survey-of-polls-on-newcomb-s-problem
- Sayısız köşelerden başlıklar: "Is yes the answer to this question" (kendine gönderme), "Logicians in a line", "A head for hats", "Lewis Carroll brainteaser" (koşul mantığı). Kaynaklar: https://www.inkl.com/news/did-you-solve-it-is-yes-the-answer-to-this-question, https://inkl.com/news/can-you-solve-it-logicians-in-a-line
- *Think Twice* (2024) kitabındaki 70 bilmece, ilk bakışta basit görünüp sezgiyi yanıltan türden. Penguin'in yayımladığı örnek bir Venn şeması sorusu, yani matematik. Kaynak: https://penguin.co.uk/articles/2024/12/alex-bellos-book-themed-fun-brainteaser-puzzle

### 1.4 Что? Где? Когда? (ЧГК)

- TV sürümünde izleyicinin gönderdiği sorular için ana ilke şu: doğru cevap, belli bir olguyu bilmeden de mantıkla bulunabilmeli. Kaynak: https://t-j.ru/chgk-igra-stat/
- Mihail Savçenkov soruyu "alma" yollarını altıya ayırıyor: bilgi, mantık, mantıksal varsayım, "ЧГК varsayımı" (ima, ters köşe, sezgi), tarama ve seçim. Ona göre iyi soru mantık ve mantıksal varsayımla alınır; yalnız ЧГК varsayımıyla alınan soru daha zayıftır. Kaynak: https://teletype.in/@chgknews/how-to-answer-questions-sauchankou
- Soru yazma yarışmalarının birincileri: https://teletype.in/@makingchgk/all-questions-winners. 38 birincinin çoğu sanat, tarih ya da dil bilgisi istiyor. Akılla alınabilenler şunlar: Stüardesler (2022), Hayvanat bahçesi (2024), Alibi (2016), Paralimpik madalyalar (2017), Fotoğraf makinesi deklanşörü (2019).
- Akılla alınan sorulardan derlemeler: https://lifehacker.ru/znatok-chto-gde-kogda/amp/ ve https://www.vokrugsveta.ru/articles/10-voprosov-iz-chto-gde-kogda-na-kotorye-znatoki-otvetili-dosrochno-id5811365/
- db.chgk.info bu oturumda erişilemedi (bağlantı reddedildi); soru numaraları oradan doğrulanamadı.

ЧГК sorularından çıkan **yapılar** aşağıda 29–33 numaralı biçimlerde. Kısa Türkçe özetler aynı yerde.

### 1.5 Japon 謎解き (nazotoki) ve Nob Yoshigahara

- Japonca kaynaklar nazotokiyi bilgiden çok **hirameki** (anlık kavrayış) isteyen bir tür olarak tanımlıyor. Bir matematikçiye göre çoğu, derin düşünmekle değil bakış açısını biraz değiştirmekle çözülüyor, ama arka planında matematik olanlar da çok. Biçim olarak tek sayfalık 小謎 (küçük bilmece) ile birkaç küçük bilmecenin cevabını birleştiren 大謎 (büyük bilmece) ayrılıyor. Kaynaklar: https://www.walkerplus.com/article/1278622/ ve https://zenn.dev/kosyamada/articles/97de6ec681d4f5
- Japon küçük bilmecelerinin büyük çoğunluğu hece ve kana oyunu; bu yüzden kuralımızla dışarıda kalıyor. Bu yargı derlemelere dayanıyor, sayıyla doğrulanmadı. Bizim alabileceğimiz iki yapı var: **ウミガメのスープ** (deniz kaplumbağası çorbası, evet/hayır sorularıyla oynanan durum bilmecesi; Japonya'da çok sayıda uygulaması var, örnek: https://apps.apple.com/jp/app/id1326157850) ve **büyük bilmece / meta** yapısı.
- Nob Yoshigahara: 80'den fazla bulmaca kitabı var, mekanik bulmacalar icat etti, Rush Hour kayan blok oyunu onun. https://en.wikipedia.org/wiki/Nob_Yoshigahara. Kitapları (*Puzzles 101*) çoğunlukla görsel, mekanik ve sayısal. Sayısız örneklerin listesi bulunamadı.
- "Iwasawa" adında tanınmış bir bilmece ustası **bulunamadı**. Bu ad doğrulanmadı.

### 1.6 The Riddler / Fiddler, Brilliant, Puzzling Stack Exchange

- The Riddler'ın devamı olan Fiddler on the Proof neredeyse tamamen sayısal. Sayısız konuk bölümleri MIT Mystery Hunt tarzı kelime bulmacaları. Kaynak: https://thefiddler.substack.com/about. Bizim için tek aktarılabilir fikir okur yarışması ve oyun teorisi, ama onlar da sayılı.
- Brilliant'ın mantık kursu konuları: koşullu akıl yürütme, çıkarım ve parite, **yetersiz bilgiden akıl yürütme**. Kaynaklar: https://brilliant.org/courses/grid-logic ve https://brilliant.org/wiki/truth-tellers-and-liars/. "Yetersiz bilgiden akıl yürütme" ayrı bir biçim olarak 37 numarada.
- Puzzling SE'nin en çok görüntülenen soruları (ayna liste: https://tinmarino.com/wiki_html/So/Puzzling_top_100_se.html) klasiklerle dolu: iki kapı iki bekçi (925 bin), Brooklyn 99 tartı bilmecesi (1 milyon), Cheryl'in doğum günü (113 bin), mavi gözler, otobüs ne yöne gidiyor, park yeri numarası. Ayrıca "Three Logicians Walk Into a Bar" (37,8 bin) var: kanalın "Bilmiyorum" bölümünün yakın akrabası. Site doğrudan çekilemedi.

### 1.7 Kısa videoda ve sosyal medyada yayılanlar (2024–2026)

- **Bardaktaki portakal (@ogretmenyakup, Yakup Akkaya):** ağzına kadar dolu bardaktan portakalı su dökmeden çıkarma meydan okuması; yaklaşık 96,2 milyon izlenme, 1,4 milyon beğeni. Bu bir Türk öğretmen hesabı. Çocukların denemeleri izleniyor; biçim "yöntem bul, kısıtı çiğneme". Kaynak: https://www.tribuneindia.com/news/trending/think-you-are-smarter-than-these-kids-take-the-orange-challenge-find-out (31 Ekim 2025).
- **"6 yumurtam var" bilmecesi:** çift anlamlı ifade yüzünden iki cevap kampı oluştu; görüntülenme sayısı bulunamadı. Kaynak: https://www.aol.com/lifestyle/viral-6-eggs-riddle-trickier-124000225.html. Benzerleri: "If tomorrow is Saturday" (https://www.aol.com/articles/solve-viral-tomorrow-saturday-riddle-111000643.html) ve işlem önceliği tartışmaları (https://www.nzherald.co.nz/lifestyle/simple-maths-equation-dividing-the-internet/4YNTS2KYOPSDT5HXUUNF5TLRSQ). Bunları yayan şey iyi bir bilmece değil, **muğlaklık**.
- **7-Second Riddles (YouTube):** 3,87 milyon abone, toplam 1,385 milyar izlenme (vidIQ, 3 Aralık 2026). En çok izlenen videoları gizem ve suç bilmecesi derlemeleri (6,48 milyon) ile "Gerçek mi sahte mi, gizli ayrıntıyı gör" (5,17 milyon). Biçim gözlem ve dedektiflik, ama uzun derleme olarak. Kaynak: https://vidiq.com/youtube-stats/channel/UCttFk8-Nysnyw59aNlWOWzw
- **Neden yayılıyor (Jonathan Borwein, The Conversation):** bilmece basit görünmeli, cevap sezgiye ters düşmeli ama okuru aptal yerine koymamalı, olumlu bir duygu uyandırmalı. Cheryl ve Monty Hall bu yüzden yayıldı. Kaynak: https://theconversation.com/its-often-the-puzzles-that-baffle-that-go-viral-40216
- **Wason seçim görevi:** özgün sürümünde çözenler %10'u bulmuyor. Aynı mantık sosyal bir kurala (yaş sınırı) giydirilince çoğu kişi çözüyor. Kaynak: https://en.wikipedia.org/wiki/Wason_selection_task. Bizim için ders şu: aynı mantık iskeleti insan durumuna giydirilince hem anlaşılır hem tartışılır oluyor.
- Instagram'da tek tek bilmece reel'leri için doğrulanmış izlenme sayısı **bulunamadı** (pazarlama bloglarındaki sayılar güvenilir değil).

Çıkarım: Kısa videoda yayılan üç kalıp var: (a) **iki kampa bölen** soru (Newcomb, 6 yumurta, Jack-Anne-George), (b) **yöntem bul** meydan okuması (portakal, Renk körü), (c) **"%80 yanılıyor"** sezgi tuzağı. Bizim kuralımızla (a) ancak muğlaklıktan değil gerçek bir ikilemden doğarsa kabul edilebilir.

---

## 2. Biçim haritası

Her biçimde şu alanlar var: yapı, örnek, bilinirlik, matematik riski, video uygunluğu, ikilem/tartışma gücü (1–5).

**Video uygunluğu**, ipucu ekranda gösterildiğinde cevabın da görünüp görünmediğine bakar.

**Kanal** satırı, biçimin kanalda ya da seçili 40'ta ne kadar kullanıldığını gösterir.

### A. Söz mantığı ailesi (kanalda aşırı)

### 1. Doğrucu-yalancı tablosu
- **Yapı:** Herkes bir cümle söyler; kimin yalancı olduğu çelişkiler elenerek bulunur.
- **Örnek:** Smullyan'ın şövalye ve düzenbaz adası (https://en.wikipedia.org/wiki/Knights_and_Knaves); Brilliant wiki (https://brilliant.org/wiki/truth-tellers-and-liars/).
- **Bilinirlik:** çok yüksek.
- **Matematik riski:** yok (ama hesap tablosu hissi veriyor).
- **Video uygunluğu:** orta. Dört konuşma balonu ekrana sığar, ama izleyici durdurup tabloyu kendi kurmak zorunda kalır.
- **İkilem gücü:** 1. Tek doğru cevabı var, tartışma çıkmıyor.
- **Kanal:** aşırı. U09, U10, P01, P03, P08, P09, 036, 076 ve benzerleri.

### 2. Takvimli yalancı (belli günlerde yalan söyleyen)
- **Yapı:** Yalan söyleme bir takvime bağlıdır; günü cümlelerden çıkarırsın.
- **Örnek:** "Aslan ve tek boynuzlu at" (Smullyan, *What Is the Name of This Book?*); kitaptaki "Pinokyo".
- **Bilinirlik:** yüksek.
- **Matematik riski:** sınırda (gün aritmetiği).
- **Video uygunluğu:** zayıf.
- **İkilem gücü:** 1.
- **Kanal:** U12, P06. İkisi birden fazla.

### 3. Eşleştirme ızgarası (Einstein / zebra)
- **Yapı:** Beş ev, beş renk gibi bir ızgarayı ipuçlarıyla doldurursun.
- **Örnek:** https://en.wikipedia.org/wiki/Zebra_Puzzle; TED-Ed Einstein (13,4 milyon).
- **Bilinirlik:** çok yüksek.
- **Matematik riski:** yok.
- **Video uygunluğu:** kötü. 45 saniyede ızgara okunmuyor.
- **İkilem gücü:** 1.
- **Kanal:** U11, U14.

### 4. Koşul ağı ("A olursa B olur")
- **Yapı:** Birbirine bağlı eğer-öyleyse cümlelerinden tek tutarlı dünyayı bulursun.
- **Örnek:** Lewis Carroll, *Symbolic Logic* (Bellos uyarlaması: https://www.inkl.com/news/can-you-solve-it-a-lewis-carroll-brainteaser-updated-for-today-s-logic-lovers).
- **Bilinirlik:** orta.
- **Matematik riski:** yok.
- **Video uygunluğu:** zayıf.
- **İkilem gücü:** 1.
- **Kanal:** U13, P05.

### 5. Tek soru tasarımı
- **Yapı:** Kimin yalancı olduğunu bilmeden, tek soruyla doğru bilgiyi alacak soruyu kurarsın.
- **Örnek:** İki kapı iki bekçi (Puzzling SE, 925 bin görüntülenme); TED-Ed üç tanrı (13,9 milyon; https://en.wikipedia.org/wiki/The_Hardest_Logic_Puzzle_Ever).
- **Bilinirlik:** iki kapı versiyonu çok yüksek, klasik.
- **Matematik riski:** yok.
- **Video uygunluğu:** iyi. Soruyu kurmak izleyicinin işi.
- **İkilem gücü:** 3.
- **Kanal:** 009 Çay ocağı, 060 Bilmiyorum (en iyi ikinci bölüm). İki kapı klasiği yasak; yeni kıvrım şart.

### 6. Kendine gönderme cümlesi
- **Yapı:** Cümle kendinden söz eder; doğru da yanlış da olamayınca sonuç çıkar.
- **Örnek:** Bellos, "Is yes the answer to this question?" (https://www.inkl.com/news/did-you-solve-it-is-yes-the-answer-to-this-question); Puzzling SE "If you choose an answer to this question at random…" (37 bin).
- **Bilinirlik:** orta.
- **Matematik riski:** sınırda (olasılık versiyonu var).
- **Video uygunluğu:** iyi.
- **İkilem gücü:** 4. İnsanları ikiye böler.
- **Kanal:** 009 (bir kez).

### B. Bilgi ve bilmek ailesi (kanalın en iyi ikinci ailesi)

### 7. Bilgi taşıyan "bilmiyorum" zinciri
- **Yapı:** Birinin "bilmiyorum" demesi öbürüne bilgi verir; zincir sonunda biri bilir.
- **Örnek:** Cheryl'in doğum günü (https://en.wikipedia.org/wiki/Cheryl%27s_Birthday); "Three Logicians Walk Into a Bar" (Puzzling SE).
- **Bilinirlik:** Cheryl biliniyor; barda üç mantıkçı daha az biliniyor.
- **Matematik riski:** sınırda (sayılar kullanılırsa).
- **Video uygunluğu:** çok iyi. Diyalog kendiliğinden sahne oluyor.
- **İkilem gücü:** 3.
- **Kanal:** 051 (15,8 bin), 060 (29,5 bin), P07. Kullanıldı ve tuttu.

### 8. Herkesin bildiğini söylemek
- **Yapı:** Herkesin zaten bildiği bir şey yüksek sesle söylenince neden her şey değişir?
- **Örnek:** Yeşil gözler (TED-Ed, 16,7 milyon); https://en.wikipedia.org/wiki/Common_knowledge_(logic)
- **Bilinirlik:** meraklılar arasında yüksek.
- **Matematik riski:** sınırda (gün sayma, tümevarım).
- **Video uygunluğu:** orta.
- **İkilem gücü:** 5. Çözümü bilenler bile "duyuru gereksiz" diye tartışır.
- **Kanal:** yok. İki kişiyle sayısız bir uyarlama mümkün olabilir; mantığı titizlikle doğrulanmalı.

### 9. Şapka / sırtındaki renk stratejisi
- **Yapı:** Kendi rengini göremeyenler, önceden anlaştıkları bir planla doğru tahmin eder.
- **Örnek:** TED-Ed prisoner hat (37,5 milyon, serinin zirvesi).
- **Bilinirlik:** yüksek.
- **Matematik riski:** var (çift/tek).
- **Video uygunluğu:** iyi.
- **İkilem gücü:** 3.
- **Kanal:** 015 Yaka kartları (1,7 bin).

### 10. Yetersiz bilgiyle karar ("belirlenemez" tuzağı)
- **Yapı:** Bilgi eksik görünür; durumları tek tek düşününce cevap yine de bellidir.
- **Örnek:** Jack-Anne-George (%75–80 yanlış; kaynaklar 1.3'te); Brilliant "reasoning from insufficient information".
- **Bilinirlik:** düşük-orta.
- **Matematik riski:** yok.
- **Video uygunluğu:** iyi. "Belirlenemez" şıkkı tuzak olarak ekranda durur.
- **İkilem gücü:** 4. Oylamada üçe bölünür.
- **Kanal:** 010 Bakış. Yeni kurgularla tekrar denenebilir.

### C. Yöntem, protokol ve ikilem ailesi (kanalın en iyi ailesi, listede az)

### 11. Sıfır bilgi kanıtı / ikna
- **Yapı:** Sırrı açık etmeden, şüpheci birine bildiğini ya da farkı kanıtlarsın.
- **Örnek:** Renk körü (kanal 061, 61 bin); Ali Baba mağarası, Waldo kartonu (https://en.wikipedia.org/wiki/Zero-knowledge_proof).
- **Bilinirlik:** halk arasında düşük.
- **Matematik riski:** sınırda. Tekrarla güven artar, ama sayı söylemek gerekmez.
- **Video uygunluğu:** çok iyi.
- **İkilem gücü:** 4.
- **Kanal:** bir kez, en büyük başarı. Kardeşleri az.

### 12. Taahhüt: şimdi söylemeden, sonra kanıtla
- **Yapı:** Kararını ya da tahminini şimdi gizli tutup sonradan değiştirmediğini kanıtlarsın. Mühürlü zarf, telefonda yazı-tura.
- **Örnek:** https://en.wikipedia.org/wiki/Commitment_scheme (telefonda yazı-tura, Blum).
- **Bilinirlik:** düşük.
- **Matematik riski:** sınırda. Telefon versiyonu tek/çift ister; zarf versiyonu sayısız.
- **Video uygunluğu:** iyi.
- **İkilem gücü:** 4.
- **Kanal:** 030 Kilitli kutu ve 065 Zarflar akraba. Tam taahhüt bilmecesi yok.
- **Kanal fikri:** Necmi derbi skorunu "maçtan önce bildim" diyor; Defne nasıl inansın, Necmi tahmini maçtan önce nasıl kanıtlamalıydı? Ucuz zarf hilesi kapatılmalı.

### 13. Gizlilik protokolü
- **Yapı:** Kimse kendi sırrını açmadan, grup ortak bir sonucu öğrenir.
- **Örnek:** Yemek yiyen kriptograflar (https://en.wikipedia.org/wiki/Dining_cryptographers_problem); maaş ortalaması.
- **Bilinirlik:** düşük.
- **Matematik riski:** sınırda (toplama).
- **Video uygunluğu:** iyi.
- **İkilem gücü:** 3.
- **Kanal:** 062 Maaş, 088 Çekiliş, gizli Noel Baba. Kullanıldı.

### 14. Adil bölüşüm ve teşvik tasarımı
- **Yapı:** Kuralı öyle koyarsın ki herkesin kendi çıkarı onu dürüst davranmaya iter.
- **Örnek:** Biri keser, öbürü seçer (https://en.wikipedia.org/wiki/Divide_and_choose).
- **Bilinirlik:** "biri keser öbürü seçer" yüksek, çok kişili hâli düşük.
- **Matematik riski:** yok.
- **Video uygunluğu:** iyi.
- **İkilem gücü:** 3.
- **Kanal:** S03, S04. Yeterli.

### 15. Hileye kapalı kayıt
- **Yapı:** Okuması yazması olmayan, birbirine güvenmeyen iki kişi için kimsenin oynayamayacağı bir kayıt tasarlarsın.
- **Örnek:** Çentik çubuğu (https://en.wikipedia.org/wiki/Tally_stick).
- **Bilinirlik:** düşük (tarih meraklısı tanır).
- **Matematik riski:** yok.
- **Video uygunluğu:** çok iyi.
- **İkilem gücü:** 3.
- **Kanal:** N02 Yarık değnek (kullanıcı tuttu).

### 16. Tek denemeyle ayırt etme
- **Yapı:** Bir ölçüm ya da bir giriş hakkıyla birden çok olasılığı ayırırsın.
- **Örnek:** Üç şalter bir ampul (klasik).
- **Bilinirlik:** çok yüksek. Ampul versiyonu yasak.
- **Matematik riski:** yok.
- **Video uygunluğu:** iyi.
- **İkilem gücü:** 2.
- **Kanal:** 007 Şalter (1,4 bin).

### 17. Ters teşvik
- **Yapı:** İstenmeyen bir davranışı yasaklayarak değil, onu ödüllendirip sonra ödülü keserek bitirirsin. Ya da iyi niyetli bir ödülün tersine teptiğini görürsün.
- **Örnek:** ЧГК: Bir Amerikalının çimenine her gün çocuklar dolar. Adam çocuklara oynasınlar diye günde 25 sent vermeye başlar, sonra parayı keser; çocuklar "bedavaya oynamayız" deyip gelmez olur (https://lifehacker.ru/znatok-chto-gde-kogda/amp/). Kavram: https://en.wikipedia.org/wiki/Overjustification_effect. Tersine tepen ödül: kobra etkisi.
- **Bilinirlik:** düşük. Kobra etkisi daha önce "bilinen" diye elendi; çimen hikâyesi Türkiye'de az bilinir.
- **Matematik riski:** yok.
- **Video uygunluğu:** çok iyi. Sorun gösterilir, çözüm gösterilmez.
- **İkilem gücü:** 4. "Ben olsam bağırırdım" diye tartışılır.
- **Kanal:** yok.

### 18. Kendini ele verdiren tuzak
- **Yapı:** Suçluyu sorgulamazsın; yalnız suçlunun farklı davranacağı bir durum kurarsın.
- **Örnek:** ЧГК: Bir şerif yola "İleride uyuşturucu kontrolü" levhası diker. Kontrol yoktur. Levhayı görüp geri dönenler kameraya yakalanır (https://lifehacker.ru/znatok-chto-gde-kogda/amp/). Halk anlatısı: şüphelilere eşit boyda değnekler verilir, "suçlununki gece bir parmak uzayacak" denir, suçlu değneğini kısaltır (Birbal ve kadı hikâyelerinde geçen motif; URL doğrulanmadı).
- **Bilinirlik:** değnek motifi orta, levha hikâyesi düşük.
- **Matematik riski:** yok.
- **Video uygunluğu:** çok iyi.
- **İkilem gücü:** 4.
- **Kanal:** yok. "Dilekçe" bölümü akraba, ama o tuzak değil, ayırt etme.

### 19. İletişimsiz buluşma (odak noktası)
- **Yapı:** Konuşamayan iki kişi aynı yeri ya da aynı seçimi bulmak zorundadır; "o ne düşünür ki ben de onu seçeyim?" diye düşünürsün.
- **Örnek:** Schelling'in New York deneyi: öğrencilerin çoğu "öğlen 12'de Grand Central'daki danışma" dedi (https://en.wikipedia.org/wiki/Focal_point_(game_theory)).
- **Bilinirlik:** halk arasında düşük.
- **Matematik riski:** yok.
- **Video uygunluğu:** çok iyi.
- **İkilem gücü:** 5. Tek doğru cevap yok, en iyi gerekçe kazanır; yorumda tartışma garanti. Cevapsız formatla birebir uyumlu.
- **Kanal:** yok.
- **Kanal fikri:** Kalabalık bir bayram yerinde ya da fuarda telefonsuz kayboldunuz, önceden hiç konuşmadınız: nereye gidersin? Türk izleyici için doğal bir odak noktası olabilir. Tek cevaba bağlanmamalı.

### 20. Sosyal ikilem
- **Yapı:** Herkes kendi çıkarına en iyi olanı seçince herkes kaybeder; en akıllı hamleyi bulursun.
- **Örnek:** https://en.wikipedia.org/wiki/Prisoner%27s_dilemma
- **Bilinirlik:** kavram adıyla orta; somut hikâyede düşük.
- **Matematik riski:** yok (puan tablosu kullanılmazsa).
- **Video uygunluğu:** iyi.
- **İkilem gücü:** 5.
- **Kanal:** yok.
- **Kanal fikri:** Aynı sokaktaki iki simitçi; ya da ofiste herkesin bir tabak getirmesi gereken bir potluck.

### 21. Öngörü ikilemi (Newcomb)
- **Yapı:** Seçimini önceden bilen biri varsa, iki seçenekten hangisi akıllıca?
- **Örnek:** Guardian anketi: 31.854 oy, %53,5'e %46,5 (kaynaklar 1.3'te); https://en.wikipedia.org/wiki/Newcomb%27s_paradox
- **Bilinirlik:** felsefe çevresinde yüksek, halk arasında düşük.
- **Matematik riski:** yok.
- **Video uygunluğu:** iyi.
- **İkilem gücü:** 5. En iyi belgelenmiş "ikiye bölen" soru.
- **Uyarı:** "Hiç yanılmayan tahminci" kullanıcıya zorlama gelebilir. Gerçekçi bir tahminci gerekir; örneğin seni çok iyi tanıyan bir anne.
- **Kanal:** yok.

### 22. Kendini doğrulayan ve bozan kehanet
- **Yapı:** Herkes aynı tahmini yaparsa tahmin tutmaz; sen ne yaparsın?
- **Örnek:** El Farol bar problemi (https://en.wikipedia.org/wiki/El_Farol_Bar_problem).
- **Bilinirlik:** düşük.
- **Matematik riski:** sınırda (eşik oranı).
- **Video uygunluğu:** iyi.
- **İkilem gücü:** 4.
- **Kanal:** yok.
- **Kanal fikri:** "Pazar sahili kalabalık olur, kimse gitmez" diyen bir mahalle.

### 23. Rakibin aklını okuma / blöf
- **Yapı:** "O benim bunu bildiğimi bilir" düzeyleriyle rakibin hamlesini tahmin edersin.
- **Örnek:** von Neumann ve Morgenstern'in Holmes-Moriarty tren örneği (*Theory of Games*, 1944; URL doğrulanmadı). Üç taraflı düello (https://en.wikipedia.org/wiki/Truel); TED-Ed wizard standoff (14,6 milyon; çözüm metni doğrulanmadı). Sınır: *Prenses Gelin*'deki zehir sahnesi çok bilinir.
- **Bilinirlik:** düello versiyonu düşük.
- **Matematik riski:** sınırda (olasılık versiyonları).
- **Video uygunluğu:** iyi.
- **İkilem gücü:** 5.
- **Kanal:** yok.

### 24. Kim kazanır / ayna stratejisi
- **Yapı:** İki kişilik oyunda ilk oyuncunun hep kazanmasını sağlayan hamleyi bulursun.
- **Örnek:** Yuvarlak masaya bozuk para koyma oyunu (klasik).
- **Bilinirlik:** orta.
- **Matematik riski:** sınırda (simetri).
- **Video uygunluğu:** iyi.
- **İkilem gücü:** 2.
- **Kanal:** 033 Altlık (6,6 bin).

### 25. Geçişsiz seçim
- **Yapı:** A B'yi, B C'yi, C de A'yı yener; önce seçen kaybeder.
- **Örnek:** Efron zarları.
- **Bilinirlik:** düşük.
- **Matematik riski:** var (olasılık).
- **Video uygunluğu:** iyi.
- **İkilem gücü:** 3.
- **Kanal:** 046 (10,9 bin).

### D. Gözlem ve çıkarım ailesi (kanalda aşırı)

### 26. Alışkanlık izi ("nereden anladı")
- **Yapı:** Bir alışkanlığın bıraktığı iz, kimin ya da neyin olduğunu ele verir.
- **Örnek:** Kanal: eski yıl, vesikalık, duran saat, susmayan kuzu, gitar çalan kızın parmakları.
- **Bilinirlik:** tek tek düşük.
- **Matematik riski:** yok.
- **Video uygunluğu:** riskli. İz gösterilirse cevap ortaya çıkıyor; bunu "gösterim ikilemi" kuralı söylüyor.
- **İkilem gücü:** 2.
- **Kanal:** aşırı; seçili 40'ın yaklaşık yarısı bu aileden.

### 27. Tanıklıkta imkânsız ayrıntı
- **Yapı:** Şüphelinin sözündeki bir ayrıntı, onun orada olduğunu ya da yalan söylediğini gösterir.
- **Örnek:** Kapı deliği (kullanıcı tuttu); Encyclopedia Brown ve "iki dakikalık gizem" geleneği (https://en.wikipedia.org/wiki/Encyclopedia_Brown).
- **Bilinirlik:** orta.
- **Matematik riski:** yok.
- **Video uygunluğu:** orta.
- **İkilem gücü:** 2.
- **Bilgi riski:** yüksek. Çoğu "bunu bilmem gerekiyormuş" duygusu bırakıyor (buzun erimesi, güneşin yönü gibi).
- **Kanal:** D01, D03, A03 ve benzerleri.

### 28. Şüpheli dizisi / uzun dedektif hikâyesi
- **Yapı:** Üç-dört şüpheli, her birinin ifadesi; çelişkiden suçlu bulunur.
- **Örnek:** 7-Second Riddles suç bilmecesi derlemeleri (1,8 milyon; kaynak 1.7).
- **Bilinirlik:** biçim olarak çok yüksek.
- **Matematik riski:** yok.
- **Video uygunluğu:** kötü. 45 saniyeye sığmıyor; kanalda 1–3 bin izlenme.
- **İkilem gücü:** 1.
- **Kanal:** 058, 059, kırık vazo. Kısa videoda bırakılmalı ya da tek sahneye indirilmeli.

### E. ЧГК tipi biçimler (kanalda hiç yok)

Not: ЧГК soruları çoğunlukla bir bilgiyle biter. Aşağıdaki örneklerden yalnız **soru içindeki ipucu + sağduyu** ile alınanlar seçildi. Uyarlamada bilgi kısmı soruya yazılmalı.

### 29. İşlevden nesneye ("kimin için bu tasarım?")
- **Yapı:** Tuhaf bir tasarım özelliği anlatılır; kimin için ve neden yapıldığını bulursun.
- **Örnek:** ЧГК 2017 yılın sorusu (V. Ostrovski): Bir etkinlik için yapılan bazı nesnelerin içine farklı yükseklikte ses çıkaran çıngıraklar konmuş. Bunlar nedir? Cevap: Paralimpik oyunların madalyaları. Altın en yüksek sesi çıkarır; görme engelli sporcu madalyasının değerini duyar (https://teletype.in/@makingchgk/all-questions-winners).
- **Bilinirlik:** düşük.
- **Matematik riski:** yok.
- **Video uygunluğu:** çok iyi. Nesne gösterilir, kullanıcısı gösterilmez.
- **İkilem gücü:** 2. "Aha" etkisi ise 5.
- **Kanal:** yok.

### 30. Kim yapmak zorunda kaldı?
- **Yapı:** Bir kural çatışması anlatılır; bu çatışmanın yükünü sırtlanan kişiyi bulursun.
- **Örnek:** ЧГК 2022 yılın sorusu (A. Faynburd): 1950'lerde ABD'de eyaletlerin içki satış yasaları farklıydı; bu yüzden bazı insanlar harita ve saatle çalışmak zorunda kaldı. Cevap: stüardesler. Uçak hangi eyaletin üstündeyse onun yasası geçerliydi (aynı kaynak).
- **Bilinirlik:** düşük.
- **Matematik riski:** yok.
- **Video uygunluğu:** iyi.
- **İkilem gücü:** 3.
- **Kanal:** yok.

### 31. Kimin işine yarar?
- **Yapı:** Anlamsız görünen bir cömertliğin arkasındaki çıkarı bulursun.
- **Örnek:** ЧГК: Bir şirket sahibi, şirketinin 20. yılında mahalledeki bütün oğlan çocuklarına birer sapan hediye eder. Şirket ne iş yapıyordur? Cevap: cam takıyordur (https://lifehacker.ru/znatok-chto-gde-kogda/amp/).
- **Bilinirlik:** düşük (Bastiat'ın kırık cam fikrine akraba).
- **Matematik riski:** yok.
- **Video uygunluğu:** çok iyi.
- **İkilem gücü:** 3.
- **Kanal:** yok.

### 32. Beklenmedik sonuç zinciri
- **Yapı:** Bir icat ya da kural, hiç ilgisiz görünen bir şeyi değiştirmiştir; aradaki zinciri kurarsın.
- **Örnek:** ЧГК: 19. yüzyıl sonunda İngiliz köylerinde doğuştan hastalıkları azaltan icat bisiklettir. Gençler uzak köylerden eş bulabildi, akraba evliliği azaldı (lifehacker, aynı kaynak).
- **Bilinirlik:** düşük.
- **Matematik riski:** yok.
- **Video uygunluğu:** iyi.
- **İkilem gücü:** 3.
- **Bilgi riski:** orta. Zincirin her halkası sağduyuyla kurulabilmeli.
- **Kanal:** yok. G kolunun "neden" bilmeceleri buna yakın, ama hep kişisel ölçekte kalıyor.

### 33. Tuhaf davranışın gizli amacı
- **Yapı:** Biri zahmetli ve anlamsız görünen bir şey yapar; asıl amacı başka bir şeydir.
- **Örnek:** ЧГК 2016 yılın sorusu (M. İvanov): 1676'da bir adam 230 milden fazla yolu 15 saatte at sırtında aldı. Sonunda ne kazandı? Cevap: alibi. Sabah işlediği suçtan aynı akşam başka bir şehirde görülerek kurtuldu (teletype kaynağı). Yine ЧГК: meyve vermeyen elma ağacının dibine balta gömülür (tehdit) (lifehacker).
- **Bilinirlik:** düşük.
- **Matematik riski:** yok.
- **Video uygunluğu:** iyi.
- **İkilem gücü:** 3.
- **Kanal:** yok.

### F. Kural, test ve akıl yürütme hatası ailesi

### 34. Hangi kartı çevirmeli? (kuralı denetleme)
- **Yapı:** "Eğer A ise B" kuralının çiğnenip çiğnenmediğini görmek için hangi kayıtlara bakman gerektiğini seçersin.
- **Örnek:** Wason seçim görevi; özgününde çözenler %10'un altında (https://en.wikipedia.org/wiki/Wason_selection_task).
- **Bilinirlik:** psikolojide yüksek, halk arasında düşük.
- **Matematik riski:** yok (sayısız sürüm yazılabilir).
- **Video uygunluğu:** çok iyi. Dört kart ekranda durur ve cevabı göstermez.
- **İkilem gücü:** 4. Çoğu kişi yanlış ama emin.
- **Kanal:** yok.
- **Kanal fikri:** Annenin kuralı: "Tatlı yiyen önce yemeğini bitirir." Dört tabak var; hangilerine bakarsın?

### 35. Gizli kural bulma (tümevarım)
- **Yapı:** Birinin "evet" ve "hayır" dediği örneklerden gizli kuralı çıkarırsın.
- **Örnek:** Zendo oyunu (https://en.wikipedia.org/wiki/Zendo_(game)); Wason'ın 2-4-6 deneyi (sayılı).
- **Bilinirlik:** düşük.
- **Matematik riski:** sınırda. Nesneyle kurulursa yok.
- **Video uygunluğu:** çok iyi.
- **İkilem gücü:** 3.
- **Uyarı:** Kelime harfine dayanan sürümler (çift harf, "yeşil cam kapı") **yasak**.
- **Kanal:** yok.

### 36. Seçilim yanılgısı (veri tuzağı)
- **Yapı:** Yalnız hayatta kalanlara ya da gelenlere bakılınca yanlış sonuç çıkar; neyin görülmediğini bulursun.
- **Örnek:** Hayatta kalan yanılgısı (https://en.wikipedia.org/wiki/Survivorship_bias); Berkson paradoksu (https://en.wikipedia.org/wiki/Berkson%27s_paradox).
- **Bilinirlik:** Wald'ın uçak örneği yüksek; bu yüzden "Eski evler" elendi.
- **Matematik riski:** sınırda.
- **Video uygunluğu:** iyi.
- **İkilem gücü:** 4.
- **Kanal:** 057 Birim (Will Rogers olgusu; 2,4 bin). Yeni ve sayısız örnekler gerekir.

### 37. Çürük ispat: hata nerede?
- **Yapı:** İkna edici bir akıl yürütme verilir, sonuç saçmadır; hatalı adımı bulursun.
- **Örnek:** Beklenmedik idam paradoksu (https://en.wikipedia.org/wiki/Unexpected_hanging_paradox). Kayıp lira bilmecesi de bu biçimde, ama aritmetik.
- **Bilinirlik:** idam paradoksu düşük, kayıp lira çok yüksek.
- **Matematik riski:** biçime göre. İdam paradoksu sayısız.
- **Video uygunluğu:** iyi.
- **İkilem gücü:** 5.
- **Kanal:** yok.
- **Kanal fikri:** "Hikmet Bey bu hafta habersiz denetim yapacak" deyince Necmi Cuma'dan geriye doğru akıl yürütüp "Denetim olamaz" diye rahatlar. Çarşamba denetim gelir.

### 38. Sessiz varsayım
- **Yapı:** Hikâye bir varsayımı sezdirmeden kurar; varsayım düşünce çözüm görünür.
- **Örnek:** Cerrahın annesi (klasik).
- **Bilinirlik:** çok yüksek.
- **Matematik riski:** yok.
- **Video uygunluğu:** iyi.
- **İkilem gücü:** 2.
- **Kanal:** C ve L kollarında çok. Klasik sürümleri yasak.

### G. Bakış açısı, durum ve meta ailesi

### 39. Durum bilmecesi (ウミガメのスープ)
- **Yapı:** Tuhaf bir son anlatılır ("adam garsona teşekkür edip çıktı"); bunun nasıl olabildiğini kurarsın.
- **Örnek:** https://en.wikipedia.org/wiki/Situation_puzzle; Japon uygulamaları (1.5).
- **Bilinirlik:** biçim yüksek. Klasik örnekler (asansördeki adam, hıçkırık) yasak.
- **Matematik riski:** yok.
- **Video uygunluğu:** iyi.
- **İkilem gücü:** 3.
- **Risk:** Cevap çoğu zaman tek değil, "uydurma" kokabilir. Kullanıcı mantık dışı kurguyu sevmiyor.
- **Kanal:** R_icgoru kolu yakın.

### 40. Bakış açısı ya da yön değişimi
- **Yapı:** Sahneye öbür taraftan, tersten ya da başkasının yerinden bakınca cevap çıkar.
- **Örnek:** Park yeri numarası, otobüs ne yöne gidiyor (Puzzling SE, ikisi de klasik).
- **Bilinirlik:** klasikleri çok yüksek.
- **Matematik riski:** yok.
- **Video uygunluğu:** çok iyi, ama yalnız görsel olarak.
- **İkilem gücü:** 2.
- **Kanal:** U07 Yirmi yıllık yabancı, U08 Vesikalık.

### 41. Meta / geri sarma bilmecesi
- **Yapı:** Cevabın ipucu videonun kendisinde, daha önceki bir karede durur; izleyici geri sarar.
- **Örnek:** Japon büyük bilmece (大謎) yapısı: önceki küçük cevaplar birleşir (walkerplus kaynağı). 7-Second Riddles "Gizli ayrıntıyı gör" (5,17 milyon).
- **Bilinirlik:** düşük.
- **Matematik riski:** yok.
- **Video uygunluğu:** biçimin kendisi video.
- **İkilem gücü:** 2.
- **Risk:** "Düşünce değil dikkat" olabilir. İpucu dikkat, çıkarım ise akıl yürütme olmalı.
- **Kanal:** yok. İzlenme süresini artırabilir; denenmeye değer.

### 42. Fiziksel yöntem meydan okuması
- **Yapı:** Basit eşyalarla, bir kısıtı çiğnemeden bir işi yaparsın.
- **Örnek:** @ogretmenyakup'un bardaktaki portakal videosu (96,2 milyon; 1.7); kanal 028 Çıta, 087 Yarım bardak.
- **Bilinirlik:** biçim yüksek, tek tek örneklerde değişir.
- **Matematik riski:** sınırda (geometri).
- **Video uygunluğu:** çok iyi. Başkalarının başarısız denemeleri gösterilebilir.
- **İkilem gücü:** 3.
- **Bilgi riski:** fizik bilgisi gerekebilir.
- **Kanal:** var; izlenmesi düşük (1,7 bin), çünkü örnekler ders kitabı gibiydi. Portakal videosunun gücü canlı denemeden ve kimin yapacağı merakından geliyor.

### H. Viral ama bizim kurala uymayan biçimler (sınır olarak)

### 43. Bilinçli muğlaklık ("iki cevap da savunulur")
- **Yapı:** İfade iki türlü okunabilir; iki kamp kavga eder.
- **Örnek:** "6 yumurtam var", işlem önceliği (1.7).
- **Bilinirlik:** yüksek.
- **Matematik riski:** çoğunda var.
- **Video uygunluğu:** iyi.
- **İkilem gücü:** 5, ama ucuz.
- **Karar:** Kullanmıyoruz. Tartışma akıldan değil ifade hilesinden doğuyor; kullanıcının "zorlama" testinden geçmez. Ders: tartışma çıkaran güç, gerçek bir ikilemden (19–23. biçimler) alınmalı.

### 44. Halk bilmecesi, "ben neyim", kelime ve harf oyunu
- **Yapı:** Mecaz ya da harf hilesi.
- **Örnek:** Puzzling SE'deki "I am the first in Earth" (97 bin); Japon kana nazotokisi.
- **Karar:** Yasak.

---

## 3. Teşhis: kanal neyi fazla, neyi az kullanıyor

### 3.1 Seçili 40'ın (SECILEN.json) biçim dağılımı

| Aile | Bilmeceler | Sayı | Pay |
|---|---|---|---|
| Söz mantığı (1–4) | U09, U10, U11, U12, U13, U14, P01, P03, P04, P05, P06, P08, P09 | 13 | %33 |
| Bilmek zinciri (7) | P07 | 1 | %2 |
| İz okuma, tanık, durum (26, 27, 38, 39) | U01–U08, C37, G01, G08, M01, M08, D01, D03, A03, R01, R05, R07, E03, E14, L03 | ~22 | %55 |
| Yöntem ve tasarım (14, 15, 24) | N02, S03, S04, H01 | 4 | %10 |
| İkilem, oyun, ЧГК, kural denetimi (17–23, 29–37) | yok | 0 | %0 |

Not: Sınıflama, başlıklara ve soruların ilk cümlelerine bakılarak yapıldı. Birkaç bilmece iki aileye girebilir.

### 3.2 Fazla kullanılanlar
1. **Doğrucu-yalancı ve türevleri** (1, 2, 3, 4): 13 bilmece. Kullanıcı tam bunu şikâyet etti. Kanalda bu ailenin izlenmesi 1,5–2,6 bin; tek istisna 045 (7,2 bin). Bu ailede ikilem gücü 1, çünkü tek doğru cevabı olan bir tablo var ve yorumda tartışılacak bir şey kalmıyor.
2. **"Nereden anladı" iz okuma** (26, 27): yaklaşık 20 bilmece. Kullanıcının tuttuğu bilmecelerin çoğu bu aileden (susmayan kuzu, kapı deliği, okuyamayan nine, solak kâtip); yani aile kötü değil. Ama yarısını kaplaması çeşitliliği öldürüyor. Bilgi riski de yüksek: elenen bilmecelerin çoğu bu ailedendi (WhatsApp, PTT, ezan…).
3. **Şüpheli dizisi / uzun dedektif** (28): kanal verisinde en düşük bant, 45 saniyeye sığmıyor.

### 3.3 En az kullanılan güçlü biçimler (öncelik sırasıyla)
1. **İletişimsiz buluşma** (19). İkilem 5, sayısız, cevapsız formata uygun.
2. **Sosyal ikilem** (20) ve **öngörü ikilemi** (21). Belgelenmiş en iyi "ikiye bölen" sorular.
3. **Kendini ele verdiren tuzak** (18) ve **ters teşvik** (17). Renk körü gibi yöntem bulduruyorlar, ama kanıt yerine insan davranışını kullanıyorlar.
4. **Wason kart denetimi** (34). "%90 yanılıyor" kancası belgeli.
5. **ЧГК: kimin işine yarar, kim yapmak zorunda kaldı, işlevden nesne, tuhaf davranışın amacı** (29–33). Kullanıcının "haaa, böyleymiş" dediği tür bu.
6. **Taahhüt / mühürlü zarf** (12). Renk körünün en yakın kardeşi, henüz yapılmadı.
7. **Çürük ispat** (37). Habersiz denetim paradoksu, ofis karakterlerine çok uygun.
8. **Blöf / rakibin aklını okuma** (23).
9. **Herkesin bildiğini söylemek** (8). Zor, ama TED-Ed'in üçüncü büyük başarısı.
10. **Gizli kural bulma** (35) ve **meta geri sarma** (41). Video biçimine özgü.

### 3.4 Neden bu biçimler bizde tutar?
- Kanalın iki büyük başarısında izleyici **plan kuruyor** ya da **başkasının aklından geçeni** düşünüyor. 3.3'teki biçimlerin hepsi bu iki eylemden birini istiyor.
- Bu biçimlerde ipucu ekranda gösterildiğinde cevap görünmüyor, çünkü cevap bir nesne değil bir **hamle**. Gösterim ikilemi kuralına (ipucu gösterilince cevap çıkmamalı) doğal olarak uyuyorlar.
- Çoğu ya tek doğru cevaplı ama tartışmalı (Wason, çürük ispat, 10) ya da en iyi gerekçeye dayalı (Schelling, ikilem). İkinci grup cevapsız format ve yorum kontrolü düzeniyle birebir uyumlu.
- Riskler:
  - 21 ve 22'de "kusursuz tahminci", "herkes aynı düşünür" gibi kurgu zorlamaları;
  - 29–33'te bilgi sızıntısı;
  - 35 ve 41'de "dikkat ya da harf oyunu"na kayma.
  Her biri bilgi değil düşünce testinden ve zorlama testinden geçirilmeli.

---

## 4. 20 bilmecelik liste için çeşitlilik kotası

**Kurallar**
1. Aynı biçimden (2. bölümdeki numara) en çok **2** bilmece.
2. Aile tavanları:
   - söz mantığı (1–6): en çok **3**;
   - iz okuma, tanık ve dedektif (26–28): en çok **4**;
   - durum bilmecesi ve sessiz varsayım (38–39): en çok **2**.
3. Aile tabanları:
   - yöntem, protokol ve ikilem (11–25): en az **7**;
   - ЧГК tipi (29–33): en az **2**;
   - bilmek ve bilgi ailesi (7–10): en az **1**;
   - kural ve akıl yürütme hatası (34–37): en az **2**.
4. "Tartışma gücü 4–5" olan en az **5** bilmece. Bunlar listeye yayılmalı (her 4 bölümde bir).
5. Matematik riski "sınırda" olan en çok **2** bilmece; "var" olan hiç yok.
6. Aynı aileden iki bilmece art arda yayınlanmaz.
7. Uzun dedektif hikâyesi ve şüpheli dizisi (28): **0**.

**Örnek iskelet (20)**

| # | Biçim | Aile |
|---|---|---|
| 1 | Sıfır bilgi kanıtı ya da taahhüt (11/12) | yöntem |
| 2 | Kendini ele verdiren tuzak (18) | yöntem |
| 3 | Ters teşvik (17) | yöntem |
| 4 | İletişimsiz buluşma (19) | ikilem |
| 5 | Sosyal ikilem (20) | ikilem |
| 6 | Öngörü ikilemi ya da kehanet (21/22) | ikilem |
| 7 | Blöf / rakibin aklı (23) | ikilem |
| 8 | Adil bölüşüm ya da hileye kapalı kayıt (14/15) | yöntem |
| 9 | Bilgi taşıyan "bilmiyorum" ya da yetersiz bilgi (7/10) | bilmek |
| 10 | Wason kart denetimi (34) | kural |
| 11 | Çürük ispat (37) | kural |
| 12 | Gizli kural (35) ya da seçilim yanılgısı (36) | kural |
| 13 | Kimin işine yarar / tuhaf davranışın amacı (31/33) | ЧГК |
| 14 | Kim yapmak zorunda kaldı / işlevden nesne (29/30) | ЧГК |
| 15 | İz okuma, en iyi aday (26) | gözlem |
| 16 | İz okuma, ikinci aday (26) | gözlem |
| 17 | Tanıklıkta imkânsız ayrıntı (27) | gözlem |
| 18 | Söz mantığı, en iyi tek aday (1–6) | söz |
| 19 | Fiziksel yöntem ya da meta (42/41) | gözlem/yöntem |
| 20 | Durum bilmecesi ya da bakış açısı (39/40) | durum |

Bu iskelette yöntem, ikilem ve kural ailesi toplam 12 bilmece (%60), gözlem ailesi 4–5, söz mantığı 1. Bugünkü listede bu oran tersine.

---

## 5. Sınır listesi: herkesin bildiği klasikler (yeni kıvrım olmadan kullanılmaz)

- İki kapı iki bekçi; üç tanrı.
- Kurt-kuzu-lahana ve köprüden geçiş.
- Einstein / zebra.
- Monty Hall; sopa ve top (CRT).
- Cerrahın annesi; asansördeki adam; albatros çorbası.
- Otobüs ne yöne gidiyor; park yeri numarası.
- Üç şalter bir ampul.
- 12 top tek terazi; yanan fitiller.
- Cheryl'in doğum günü; mavi/yeşil gözler; mahkûm şapkaları; 100 mahkûm ve ampul.
- Kayıp lira.
- *Prenses Gelin* zehir sahnesi.
- Wald'ın uçakları; kırık cam; kobra etkisi.
- Jack-Anne-George (kanalda yapıldı).
- Mahkûm ikilemi, adıyla anlatılırsa.

---

## Kaynaklar

**Kanal**
- research/analiz_veri_2026-12-02.json
- research/buyuk_liste_2026-12-02/SECILEN.json, bilmeceler.json

**TED-Ed**
- https://ed.ted.com/ted_ed_collections/can-you-solve-this-riddle
- https://ed.ted.com/search?filter=ted-ed-lessons&qs=can+you+solve+the+riddle
- https://ed.ted.com/blog/2022/03/09/10-years-of-ted-ed-the-most-popular-videos-from-our-first-decade
- https://www.ted.com/talks/alex_gendler_can_you_solve_the_prisoner_hat_riddle/transcript
- https://www.ted.com/talks/alex_gendler_can_you_solve_the_bridge_riddle
- https://www.ted.com/talks/alex_gendler_can_you_solve_the_three_gods_riddle

**Bellos ve Guardian**
- https://www.inkl.com/news/can-you-solve-it-the-deductive-decade-ten-years-of-monday-puzzles
- https://www.inkl.com/news/can-you-solve-it-the-logic-question-almost-everyone-gets-wrong
- https://www.vice.com/de/article/warum-die-meisten-menschen-an-diesem-enorm-einfachen-logikraetsel-scheitern-555/
- https://www.inkl.com/news/newcomb-s-problem-which-side-won-the-guardian-s-philosophy-poll
- https://www.lesswrong.com/posts/7aXbpdYqhWqzyyx8Y/a-survey-of-polls-on-newcomb-s-problem
- https://www.inkl.com/news/did-you-solve-it-is-yes-the-answer-to-this-question
- https://penguin.co.uk/articles/2024/12/alex-bellos-book-themed-fun-brainteaser-puzzle

**ЧГК**
- https://teletype.in/@makingchgk/all-questions-winners
- https://teletype.in/@chgknews/how-to-answer-questions-sauchankou
- https://t-j.ru/chgk-igra-stat/
- https://lifehacker.ru/znatok-chto-gde-kogda/amp/
- https://www.vokrugsveta.ru/articles/10-voprosov-iz-chto-gde-kogda-na-kotorye-znatoki-otvetili-dosrochno-id5811365/

**Japonya**
- https://www.walkerplus.com/article/1278622/
- https://zenn.dev/kosyamada/articles/97de6ec681d4f5
- https://apps.apple.com/jp/app/id1326157850
- https://en.wikipedia.org/wiki/Nob_Yoshigahara

**Diğer bulmaca kaynakları**
- https://thefiddler.substack.com/about
- https://brilliant.org/courses/grid-logic
- https://brilliant.org/wiki/truth-tellers-and-liars/
- https://tinmarino.com/wiki_html/So/Puzzling_top_100_se.html

**Yayılma**
- https://www.tribuneindia.com/news/trending/think-you-are-smarter-than-these-kids-take-the-orange-challenge-find-out
- https://www.aol.com/lifestyle/viral-6-eggs-riddle-trickier-124000225.html
- https://vidiq.com/youtube-stats/channel/UCttFk8-Nysnyw59aNlWOWzw
- https://theconversation.com/its-often-the-puzzles-that-baffle-that-go-viral-40216

**Kavramlar (Wikipedia)**
- Wason seçim görevi, odak noktası, mahkûm ikilemi, Newcomb, El Farol, üç taraflı düello, beklenmedik idam, durum bilmecesi, Zendo, hayatta kalan yanılgısı, Berkson, taahhüt şeması, sıfır bilgi kanıtı, yemek yiyen kriptograflar, biri keser öbürü seçer, çentik çubuğu, aşırı gerekçelendirme etkisi, ortak bilgi, Cheryl, en zor mantık bilmecesi, şövalyeler ve düzenbazlar, zebra bilmecesi, Encyclopedia Brown. Bağlantılar metnin içinde.

**Erişilemeyen ya da doğrulanamayanlar**
- db.chgk.info: bağlantı reddedildi.
- puzzling.stackexchange.com: doğrudan çekilemedi.
- Guardian'ın özgün sayfaları: inkl aynaları kullanıldı.
- "Iwasawa" adlı usta bulunamadı.
- TED-Ed wizard standoff ve passcode bilmecelerinin çözüm yapısı doğrulanmadı.
- Instagram'da tek bilmece reel'i için doğrulanmış izlenme sayısı bulunamadı (portakal videosu dışında).
