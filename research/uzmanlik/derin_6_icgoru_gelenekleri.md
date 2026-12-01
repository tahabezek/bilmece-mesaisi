# Derin 6: hesapsız içgörü bilmecesinin zanaatı, taranmamış gelenekler (1 Ara 2026)

**Dert:** Kanalın bilmeceleri "kılık değiştirmiş matematik problemi"ne kaydı (olasılık, kombinatorik, kanıt, hız-zaman). İstenen: hesapsız, okul bilgisi istemeyen, hikâyeli, tek bakış değişikliğiyle açılan, cevabı duyunca "vay" dedirten, duyulmamış bilmece.

**Bu dosyanın işi:** Bilmece toplamak değil; bu tür bilmeceyi **yazma zanaatını** en iyi bilen ve şimdiye kadar taranmamış geleneklerden ölçüt, mekanizma ve üretim tekniği çıkarmak.

**Taranan gelenekler:** Japonya (Tago Akira ve *Atama no Taisō*, Layton, ウミガメのスープ topluluğu, televizyon "hirameki" formatları), Çin (海龟汤), Kore (문제적 남자, 바다거북 수프, 넌센스), Rusya (смекалка, данетки, ЧГК'nın daha önce okunmamış yazarları), "bulmaca ile problem" ayrımını yapan yazarlar (Kim, Danesi, Khovanova, Zeitz), bar bahsi geleneği, kısa video formatları.

**Tekrar edilmeyenler:** Sloane, Puzzling SE, Columbo ve Queen ipucu türleri, Gardner, Dudeney, Smullyan'ın bulmacaları, Winkler'in bulmacaları, bilişsel aha araştırması, ЧГК'da Savçenkov, Peçeny, Merzlyakov (`mimar/1`, `mimar/2`, `derin_1`, `derin_2`, `derin_5`).

**Yöntem ve sınırlar:**
- WebSearch ve WebFetch kullanıldı. Sayfalar özetleyici bir araçla okundu; aktarılan her şey sayfanın özetidir, birebir çeviri değildir. Birebir alıntı yapılmadı; yalnız terimler özgün dilde bırakıldı.
- Açılamayan sayfalar: nicovideo sözlüğü, Zhihu, Tieba, Douban, Bilibili makalesi, namu.wiki, The Paper, TV Tropes, Atlas Obscura, Project MUSE (hepsi 403 ya da boş); casino.org (erişim engeli); Winkler'in kitap PDF'i (boyut sınırı); Scott Kim'in özgün yazısı (bağlantı hatası).
- **"doğrulanamadı"** = bu oturumda kaynağa ulaşılamadı ya da kaynakta yoktu. **"(çıkarım)"** = kaynağın değil benim yorumum. **"(arama özetinden)"** = sayfa açılmadı, yalnız arama sonucunun özeti okundu. **"(bellekten)"** = bu oturumda hiçbir kaynakta görülmedi.
- Mekanizmaların Türkçe bilinirliği bu oturumda **aranmadı**. C bölümündeki "yıpranma" sütunu tahmindir; her aday için `USTALIK_DEFTERI` § 3, adım 9 ayrıca uygulanır.

---

## A. "Bilmece" ile "matematik problemi" arasındaki sınır

### A1. Her gelenek aynı çizgiyi başka adla çiziyor

| Gelenek | "Bizim tür" | "Bizim tür olmayan" | Ayrımın ölçütü | Kaynak |
|---|---|---|---|---|
| Japonya, 謎解き | 謎解き (nazotoki) | クイズ (kuizu) | Matsumaru Ryōgo: özel bilgi olmadan, o andaki **ひらめき** (kıvılcım) ile çözülen şey nazotokidir; bilmeden çözülemeyen şey kuizudur. "Quiz" kelimesini hiç kullanmadığını, televizyon ekiplerinin ikisini karıştırdığını söylüyor. | https://kodomoe.net/serial/interview/41816/ · https://thetv.jp/news/detail/1063910/p2/ (ikincisi arama özetinden) |
| Japonya, Tago | 水平思考 (yanal düşünme) soruları | 垂直思考 (dikey düşünme) soruları | *Atama no Taisō*'nun önsözleri düşünme gücünü, özellikle yanal düşünmeyi öne çıkarır; birinci ciltte dikey düşünme soruları da vardır. Yayınevi tanıtımı: beyin **固定観念** (sabit fikir) ile katılaşır, yaratıcılık bu çerçeveyi kırmaktır. | https://ja.wikipedia.org/wiki/頭の体操 · https://books.kobunsha.com/book/b10125804.html |
| Japonya, ウミガメ | トリック (trick) taşıyan soru | "ただのクイズ" (düz quiz), 要知識問題 (bilgi isteyen soru) | らてらて: trick, bilginin tamamı verilse bile doğru fikir gelmeden cevaba varılamayan kısımdır. Metinden doğrudan çözülen soru düz quizdir. Yalnız bilgi isteyen soru "önerilmeyen" listesindedir. | https://late-late.jp/rule/guide_elements · https://late-late.jp/rule/guide_badexamples |
| Çin | 海龟汤 | 脑筋急转弯 | 海龟汤 çok turlu soruşturmayla bir olayı yeniden kurar; 汤面 (soru metni) "neden" ya da "ne oldu" diye sorulabilir olmalıdır. 脑筋急转弯 tek soru tek cevaptır, alışılmış düşünceyle cevaplanamayan soru diye tanımlanır. Ses benzerliği ve kavram kaydırma eleştirisi: **doğrulanamadı**. | https://zh.wikipedia.org/wiki/情境猜謎 · arama özetleri (NetEase, uygulama tanımı) |
| Kore | 추리 퀴즈, 바다거북 수프 | 넌센스 퀴즈 | 넌센스 퀴즈 kelimenin sesini ve yazısını büken söz oyunudur (arama özetinden). 바다거북 수프'ta namu.wiki "억지" (zorlama) soruya karşı uyarır. İkisini karşılaştıran bir kaynak: **doğrulanamadı**. | arama özetleri (yugacrew sözlüğü, namu.wiki) |
| Rusya, смекалка | задача на смекалку | учебная (okul) задача | Yöntem yazılarına göre okul problemi programın dar bir konusundaki bilgi ve beceriyle, **bilinen bir kuralla** çözülür; смекалка sorusu doğrudan hiçbir kuralla çözülemez. Kordemsky смекалка'yı kıvraklık, hazırcevaplık, sezgi ve akıl yürütme becerisi diye tarif eder; kitabının bir bölümünün adı "neredeyse hesapsız matematik"tir. | https://un-sci.com/ru/2021/06/17/matematik-boris-kordemskij-o-smekalke/ · infourok yöntem yazısı (arama özetinden) |
| Rusya, ЧГК | "вопрос ЧГК" | **ЧЗВЧГКНЯ** ("saf bilgi, ЧГК sorusu değildir") | Resmî öneri: soru bir olguyu bilmeye değil, mantık yürütmeye ve sezgiye dayanır. Uzmanlara göre ortalama bir soru için okul bilgisi ve genel kültür yeter; "Своя игра" ise bilgi genişliğini ölçer. | https://chgk.online/questions_rules.html · https://naked-science.ru/article/column/pobedit-v-chto-gde-kogda |
| İngilizce, Kim | puzzle | gündelik problem, oyun, oyuncak | "A puzzle is a problem that is fun to solve and has a right answer." Gündelik problem iyi tasarlanmamıştır (kuralları belirsiz, uzun); oyuncağın hedefi yoktur; oyunda rakip vardır. | https://rosetta.to/u/ted/talks-scott-kim-takes-apart-the-art-of-puzzles |
| İngilizce, Danesi | puzzle | ders kitabı problemi | Ders kitabı problemi belirli bir ilkenin **bilgisini** sınar. Bulmaca ise verdiği bilginin içine bir desen, bir dönemeç ya da bir tuzak saklayarak şaşkınlık üretir. Bulmaca çözmeyi "insight thinking" diye adlandırır. | *The Puzzle Instinct* (arama özetinden; kitap metni açılamadı) |
| İngilizce, Zeitz | problem | exercise | Alıştırma, zor olsa bile nasıl çözüleceğini **baştan bildiğin** sorudur. Problem, başta nasıl çözüleceğini bilmediğin, araştırma isteyen sorudur. Sınır çözücüye göre değişir. | https://jrmf.org/blog/a-life-changing-revelation-problems-vs-exercises/ (arama özetinden) |
| İngilizce, Khovanova | kutu dışı bulmaca | (paradoks, hesap) | Çözücü, bulmacanın söylemediği bir kısıtı kendisi ekler ve bu yüzden çözemez. Zorluk işlemde değil, **kendi koyduğu kısıtta**dır. | https://ar5iv.arxiv.org/html/1605.02232 |

**Dört katlı ayrım (çıkarım, yukarıdaki tanımlardan):**
- **Alıştırma:** yöntem belli, iş uygulamak.
- **Problem:** yöntem belli değil; bulununca geriye **iş** kalır (hesap, sayma, kanıt).
- **Bulmaca (içgörü bilmecesi):** engel, çözücünün kendi koyduğu yanlış varsayımdır; varsayım düşünce geriye iş kalmaz.
- **Söz bilmecesi ve şaka:** engel dilin kendisidir (eşseslilik, cinas). Japonca らてらて bunu "言葉遊び" diye ayırır: çevrilince anlamı kaybolan içerik.

Kanalın aradığı üçüncü kattır. Son dönemin kayması, ikinci kattaki problemlere hikâye giydirmekti.

### A2. Test listesi: "Bu aday matematik problemidir, eğer…"

İki ya da daha çok maddeye "evet" çıkan aday içgörü bilmecesi sayılmaz, matematik rafına gider.

| # | Bu aday matematik problemidir, eğer… | Dayanak |
|---|---|---|
| 1 | …cevaba giden yolun okulda bir **adı** varsa (denklem, oran, olasılık, sayma, hız-zaman, güvercin yuvası). | Danesi (ilkenin bilgisini sınar); Zeitz (yöntemi baştan bilinen); Rus yöntem yazıları (bilinen kuralla çözülür) |
| 2 | …doğru bakışı bulduktan **sonra** hâlâ iş kalıyorsa: hesap, sayım, deneme ya da adım adım kanıt. Ölçü: aha'dan sonra kalan iş bir cümleyi ve bir işlemi aşıyorsa "evet". | らてらて (trick: fikir gelince çözülür); Khovanova (engel kısıttır); Kordemsky ("neredeyse hesapsız") |
| 3 | …soru "kaç", "kaçta", "yüzde kaç", "en az kaç" diye bitiyor ve o **büyüklüğü bulmak işin kendisiyse**. İçgörü bilmecesinin cevabı bir kişi, bir nesne, bir neden ya da bir hamledir; sayı çıksa bile sayı sonuçtur, iş değildir. | Matsumaru (formül ve yıl ezberi gerekmez); Hino 2026 (hesap sorularını bilerek azalttı) |
| 4 | …zorluk **adım sayısından** geliyorsa. İçgörü bilmecesinde zorluk tek bir yanlış varsayımdan gelir; adım eklemek onu zorlaştırmaz, başka türe çevirir. | Druz (adım arttıkça soru zorlaşır: bu ЧГК'nın çok adımlı türü); しゅへ (çekirdek tek olmalı); らてらて (tuhaflık bir tane, bulunacak şey bir tane) |
| 5 | …hikâye silinince soru **hiç değişmiyorsa**. Problemde hikâye ambalajdır. İçgörü bilmecesinde yanlış varsayımı hikâyenin doğal okunuşu üretir; hikâye silinirse bilmece de silinir. | らてらて (gizleme değil, doğal yanlış okutma); しゅへ (意味誤誘導型); Danesi (tuzak verilen bilginin içindedir) |
| 6 | …çekici yanlış cevap bir **yanlış sayı** ise. İçgörü bilmecesinde çekici yanlış bir **yanlış sahne**dir: izleyici başka bir durumu gözünde canlandırmıştır. | 柞刈湯葉 ve しゅへ (dinleyici başka bir durum hayal eder); Tago örnekleri (cinsiyet, karşılıklılık varsayımı) |
| 7 | …cevabı açıklarken "çünkü formül böyle" ya da "çünkü kural böyle" demek gerekiyorsa. İçgörü bilmecesinin açıklaması herkesin bildiği bir gündelik olguya dayanır. Ölçü: on kişiden dokuzunun bildiği olgu. | しゅへ (on kişiden birinin bildiği bilgi yasak; ilk ve ortaokul bilgisi serbest); ЧЗВЧГКНЯ; らてらて "要知識" |
| 8 | …cevabı duyan kişi "tabii ya" yerine "ha, öyle hesaplanıyormuş" diyorsa. İçgörü bilmecesinde cevap duyulunca **bütün ayrıntılar yerine oturur**; doğrulamak için kalem gerekmez. | 納得感 (bütün Japon kaynakları); IQサプリ'nin スッキリ/モヤッと ayrımı; ЧГК'da "щелчок"un bir sağlama biçimi olması |
| 9 | …cevabın doğruluğu "her zaman", "garanti", "en kötü durumda" gibi bir **genelleme** taşıyorsa ve bu genelleme ispat istiyorsa. | (çıkarım; A1'deki "geriye iş kalır" ölçütünden) |
| 10 | …aile sofrasında **birlikte** çözülemiyorsa: biri kâğıda eğilip susuyorsa matematiktir; herkes aynı anda "dur, şöyle olmasın?" diyebiliyorsa bilmecedir. | Hino 2026 (tek başına uzun düşünülen hesap soruları azaltıldı, aile birlikte çözsün); 문제적 남자 (süreç ve tartışma cevaptan değerli) |

**Ters imza: "Bu aday içgörü bilmecesidir, eğer…" (çıkarım):**
1. Soruda tek bir tuhaflık, cevapta tek bir saklı öğe var.
2. İzleyici ilk dinleyişte **yanlış bir sahne** kuruyor ve bunu fark etmiyor.
3. Cevap bir cümle; cevaptan sonra soruya dönen kişi her kelimenin doğru olduğunu görüyor (yalan yok, sonradan eklenen şart yok).
4. Bilmece kafada tutularak başkasına anlatılabiliyor.
5. Cevap gündelik bir olguya dayanıyor.

---

## B. Geleneklerin iyi soru ve kötü soru ölçütleri

### B1. Japonya

#### Tago Akira (多湖輝) ve *Atama no Taisō*
- **Künye:** Kōbunsha, ilk cilt Aralık 1966. Birinci cilt 2,5 milyondan fazla, dizi toplam 12 milyondan fazla sattı. "頭の体操" Japoncada bulmaca ve düşünme alıştırmasının genel adı oldu. İlk ciltlerde Loyd ve Dudeney'den uyarlamalar vardı; sonraki ciltlere Ashigahara Nobuyuki ve Onodera Shin gibi bulmaca yazarlarının ve okurların soruları girdi. Dizi "あるなしクイズ" ve durum bulmacasının erken örneklerini içerir. Kaynak: https://ja.wikipedia.org/wiki/頭の体操
- **Zanaat özelliği, "教訓" (ders):** Bir okurun anlatımına göre ilk iki ciltte her cevabın yanında bir "ders" bulunur: neden çözemedin, neyi gözden kaçırdın, kafayı nasıl kullanmalıydın. Her sorunun süre sınırı vardır. Aynı okura göre sonraki ciltlerde bu açıklamalar azaldı ve kitaplar sıradan quiz kitabına yaklaştı. Kaynak: https://posfie.com/@blackstaragent/p/Gx0iVKo (okur anısı; ikincil)
- **Tago'ya atfedilen görüşler (ikincil kaynak):** Kötülüklerin kökü kafanın katılığıdır; tek doğru yol yoktur; yerleşik kavramı kırmak asıl iştir; herkesin okuyabileceği biçime sokmak da büyük iştir. Kaynak: https://note.com/hisatune/n/nb40ded69d1f4
- **Sorularının istismar ettiği kör noktalar (bir hayran blogundaki yedi sorudan çıkarıldı):** cinsiyet kalıbı; "aralarından biri" ifadesinin seçim dayatması; "iki baba, iki oğul"un ayrı kişiler sanılması; teklifi edenin kim olduğu; "ikiye bölme"nin ekseni; karşılıklı oynadıkları sanılan iki oyuncu; hesap gerektiği sanılan şekil. Blog bu noktaları "思考の盲点" (düşüncenin kör noktası) ve "常識の落とし穴" (sağduyunun çukuru) diye adlandırıyor. Kaynak: https://zutto-issyo0907.com/5681/ · https://zutto-issyo0907.com/2126/ (sorular Tago'nun başka bir dizisinden; ayrıntı C bölümünde)
- **Doğrulanamadı:** Tago'nun kendi "iyi bulmaca" tanımı; sabit fikir kırma türlerinin kendi sınıflandırması; önsözün metni. Kitap metnine ulaşılamadı. Bir blogda Osborn'un kontrol listesinden söz edildiği geçiyor; bağlamı okunamadı.

#### Professor Layton (Level-5)
- İlk oyun *Atama no Taisō* temelli bir bulmaca derlemesi olarak başladı; ilk oyundaki bulmacaların 30'u dışında hepsi Tago'nun kitaplarından alındı (arama özetinden; Nintendo Life).
- **"Puzzle Camp":** ekip Tago'nun yazlığında iki üç gün kalıp sabahtan akşama bulmacaların oyuna nasıl uyarlanacağını tartışır. Game Informer'a göre bir oyun için yaklaşık üç kez bulmaca kampına gidilir. Hino'ya göre yeni ve ilginç hissettiren bulmaca üretmek bitmeyen bir savaştır. Kaynak: https://www.gameinformer.com/b/news/archive/2010/09/24/figuring-out-professor-layton-s-tricks.aspx · arama özeti (Kotaku, Siliconera)
- **Denge ölçütü:** Tago ve ekip baştan beri türler arasında dengeyi gözetti; matematiğe, geometriye ya da düz hileye yığılmaktan kaçındı (arama özetinden; birincil röportaj açılmadı).
- **Kasım 2026, Hino:** yeni oyunda hesap soruları ve tek başına uzun düşünmeyi gerektiren sorular **bilerek azaltıldı**; hedef ailenin konuşarak birlikte çözmesi. Bulmaca üretimi QuizKnock'a verildi. Tago döneminde üretimi onun çevresindeki ekip yürütüyordu. Kaynak: https://www.gamebusiness.jp/article/2026/11/03/28534.html
- **Kanal için anlamı (çıkarım):** Bulmaca dünyasının en büyük ticari markası, 2026'da kanalın yaşadığı kaymanın tersine karar verdi.

#### ウミガメのスープ topluluğu (らてらて ve bireysel yazarlar)

**Dört öğe (らてらて):** https://late-late.jp/rule/guide_elements · https://late-late.jp/rule/glossary

| Öğe | Tanım | Bozulunca |
|---|---|---|
| **チャーム** (çekicilik) | İnsana soruyu çözme ve açıklamayı okuma isteği veren şey: ölüm, korku, açıklanamayan tuhaflık; ayrıca okunaklılık ve sahnenin göz önüne gelmesi. | Düşükse kimse girmez. |
| **ベール** (perde) | Soru metninden çıkarılan bilgi. | Kalınsa metin incelir, çekicilik düşer, bakılacak yer çoğalır; inceyse trick açığa çıkar. |
| **クルー** (ipucu) | Cevaba götüren yönlendirme. Perdeyi inceltmek ipucu yaratmaz. | Azsa soru tıkanır. |
| **トリック** (trick) | Yanal düşünme isteyen kısım; metindeki "takılma"nın gücü. | Metinden çözülürse **瞬殺** (anında çözüm): düz quiz. |

Teşhis: "büyümüyor" (çekicilik düşük ya da perde kalın), "tıkanıyor" (perde kalın, ipucu az), "anında çözülüyor" (metin trick'i ele veriyor).

**İyi soru ölçütleri:**

| Ölçüt | Kimden | Kaynak |
|---|---|---|
| Soru metni ile açıklama çelişmez; anlatıda yalan yoktur. Yanıltma, yalan söylemeden okuru doğal olarak başka yöne okutmaktır. | らてらて | https://late-late.jp/rule/guide_making · https://late-late.jp/rule/guide_improvement |
| **後出し yok:** açıklamadan sonra "bunu baştan yazsaydın" dedirten ayar olmaz. | らてらて, setuyaku | aynı · https://setuyaku-up.com/mystery-umigame-create/ |
| **納得感:** trick ne kadar tuhaf olursa olsun açıklama zorlamaysa doyum çıkmaz; hedef "beklenmedik ama tutarlı". | hepsi | aynı |
| Tuhaflık bir tane, bulunacak şey bir tane. Yazarın "kandıracağım" dediği nokta (**コア**) baştan bellidir; çözücü çekirdeği görünce doğru sayılır, ayrıntı yeniden kurdurulmaz. | らてらて, しゅへ | https://note.com/suekai0217/n/n35128e606a9b |
| **動線** (yol): metinde çözücünün tutunacağı bir "取っ掛かり" (özellikli bir kelime) ve cevaba giden en kısa soru yolu vardır. Çözemeyen bile "öyle düşünmeliydim" der. | しゅへ | aynı |
| Gerçek dışı değildir; çözücü "aklıma gelebilecek bir şeydi" diye hisseder. | しゅへ | aynı |
| Üç şart birden: zorluk belli bir düzeyin üstünde, 納得感 yüksek, var olan sorulara benzerlik zayıf. Biri eksikse iyi soru olmaz. | tinner | https://note.com/tinner/n/n29738309b4cd |
| Altta yatan hikâye **sıradan** olmalı: dinleyici ikna olsun. Gerekli koşullar olaydan önce hazırdır. Soru metninde cevabın anahtarı (bir cümle, bir söz) bulunur. | 柞刈湯葉 | https://note.com/yubais/n/n07425508aeb6 |
| Soru metni iki dört cümledir; dört W'den (kim, nerede, ne zaman, neden) bir ya da ikisi saklanır. | nazo-topia | https://nazo-topia.com/technique/umigame-no-soup-howto |
| İyi soruya çözen karar verir, yazan değil. Bilmece bir **gerilim ve boşalma** düzeneğidir; gerilimi boşalmaya çeviren şey 納得感'dir. | しゅへ | aynı |

**Kötü soru sayılanlar** (らてらて "önerilmeyen soru örnekleri", 19 madde; https://late-late.jp/rule/guide_badexamples; "nasıl kaçınılır" kısımları özetleyicinin çıkarımı olabilir):

| Kötü soru türü | Neden kötü |
|---|---|
| Soruda gizem yok (sıradan olay) | Sıradan olayın sayısız açıklaması olur; verilen cevap tek değildir. |
| Her şeye kadir cihaz ya da yetenek | "Her şey olur"a kapı açar; bulmaca anlamsızlaşır. |
| Yalan beyan; "aslında gösteriymiş, rüyaymış" dönüşü | Haksız ve bayat. |
| Anlamsız ayrıntı; gereksiz karmaşık ek kural | Katılımı düşürür, iyi fikri bozar. |
| Aşırı mecaz; anlaşılmaz duygu | Sahne göz önüne gelmez, güdüyle bağ kurulmaz. |
| Yazarın tam anlamadığı kavrama dayanan açıklama | Mantık tutmaz, okuru yanıltır. |
| Gereğinden rahatsız edici açıklama | Trick'e katkısı yok. |
| Cevaba götüren dayanak yetersiz (ör. akrostiş) | O okuma biçiminin neden geçerli olduğu söylenmemiş. |
| Önyargılı bir değeri gerektiren cevap | Herkes paylaşmaz, önyargıyı besler. |
| Gereksiz trick | Senaryonun mantığını ve duygusunu değiştirmiyor. |
| Öznesiz cümleyle "nesne tahmini" | Uyan çok şey var; **当てろ状態** (tahmin et durumu). |
| Yalnız bilgi yetiyor | Katılımcı bilgi yoklaması istemez. |
| Açıklama sağduyudan çok uzak davranışa dayanıyor | Sağduyulu kişi çözemez. |
| Zorlama özel ad hilesi | Metin onun özel ad olduğunu belli etmedikçe okur öyle okuyamaz. |
| Yazarın kendisinin de kötü bulduğu soru | Yayımlanmaz. |

Sözlükteki öbür kötü soru adları: **男は死んだ問題** ("adam öldü" sorusu: ipucu az, cevap çok); **風桶系** ("rüzgâr eser, fıçıcı kazanır" türü: ilgisiz iki olayı ara halkalarla bağlar; yazması kolaydır, fazla kullanılmamalıdır); **非現実要素** (bilimkurgu, okült, fantastik öğe); **言葉遊び** (çevrilince kaybolan söz oyunu). **先入観問題** (önyargı sorusu) iyi yapılınca övülür ama anında çözülme riski taşır.

**"Yapma" listeleri (bireysel yazarlar):**
- **Soru metnini önce yazma** (tinner, nazo-topia, setuyaku): metne sonradan cevap uydurmak zorlamaya gider.
- **Anahtar kelimeyi kazıma** (tinner): bilgi fazla kırpılırsa anlam bulanır, alternatif cevap çoğalır. Özgün kaplumbağa çorbası sorusundaki aşırı kırpma usta işidir.
- **Doğaüstü öğe** (tinner): topluluğun kalıp sorusu "エログロオカSFますか" (erotik, grotesk, okült, bilimkurgu var mı) bu öğelerin baştan paylaşılması gerektiğini gösterir.
- **Sonradan çıkan dört dönüş** (setuyaku): "aslında insan değildi", "rüyaydı", "uydurma hastalık ya da yasa", "sihirli nesne". Her biri ancak soru metninde önceden sezdirilirse kabul edilir.
- Uzun hikâyeyi üç satıra özetleyip mantığı atlatma; masal mantığıyla soru kurma (柞刈湯葉).

**本格 ve 変格:** Bu ayrımın Japon topluluğundaki tanımı **doğrulanamadı** (nicovideo sözlüğü 403). Japon kaynaklarında karşılığı "非現実要素" ve yukarıdaki kalıp sorudur. 本格/变格 ayrımı Çin kaynaklarında açıkça tanımlı (B2). "理不尽" kelimesi kaynaklarda "çözülemeyecek kadar zor ve dayanaksız" anlamında geçiyor; ayrı bir sözlük maddesi bulunamadı.

**İki tür (しゅへ):**
- **物語復元型** (hikâye onarma, gizleme): hikâyenin bir parçası, çoğunlukla son sahnesi kesilip verilir; çözücü gizlenen hikâyeyi onarır. Özgün kaplumbağa çorbası bu türdür. Metinde yanıltma yoktur.
- **意味誤誘導型** (anlam yanıltma, değiştirme): metin bir yanıltma taşır; çözücü yanlış okuduğunu düzeltince "o anlama geliyormuş" der. "意味怖" (anlayınca korkutan hikâye) yapısına yakındır. Bugünün ana akımı budur.
- **Kanal için (çıkarım):** Videoda soru sorulamaz. Hikâye onarma türü soru-cevap olmadan tek cevaba inmez; anlam yanıltma türü ise tek bir yanlış okumayı düzeltmekle çözülür. Kanalın türü ikincisidir.

#### Televizyon "hirameki" formatları
- **脳内エステ IQサプリ:** Oyuncu cevabı duyunca "スッキリ" (ferahladım) ya da "モヤッと" (içime sinmedi) der. Yanlış bilen bile mantığı kabul ederse "sukkiri" verebilir; doğru bilen itiraz olarak "moyatto" verebilir. Yani program **cevabın doğruluğundan bağımsız bir ikna ölçüsü** tutar. Eleştiri: birçok soru ağır bir "tuzak soru" çerçevesine yaslanır, bazıları fazla zorlamadır; bir karo sorusunda seyirci resmî cevaptan (5) başka cevabın da (4) çalıştığını gösterdi, program özür diledi ve kitapta iki cevabı da bastı. Kaynak: https://ja.wikipedia.org/wiki/脳内エステ_IQサプリ (ilk 100 bin karakter okundu; Tago'nun adı bu kısımda geçmiyor)
- Matsumaru, çocukken IQサプリ'de bilgiye değil kafa esnekliğine dayanan sorulara kapıldığını söylüyor. Kendi ölçütü: çözen kişi "öğretildiği için" değil "kendisi fark ettiği için" çözmeli. Kaynak: https://kodomoe.net/serial/interview/41816/
- **東大王 ve 謎解き etkinliklerinin mekanizma dökümü:** bu oturumda kaynak bulunamadı, **doğrulanamadı**. Bilinen kadarıyla bu formatların çoğu yazı ve şekil temellidir (harf, kanji, görsel); kanalın hikâyeli türüne doğrudan taşınmaz (çıkarım).
- **Kanal için (çıkarım):** "Moyatto" ölçüsü kör panele eklenebilir: çözücüye cevap söylendikten sonra "içine sindi mi?" diye ayrıca sorulur. Doğru bilip "sinmedi" diyen bir çözücü, bilemeyen üç çözücüden daha ciddi bir uyarıdır.

### B2. Çin: 海龟汤

- **Terimler:** 汤面 (soru metni), 汤底 (cevap), 盘汤 (çözme süreci). Kaynak: https://pd.qq.com/g/d1416907e3/post/B_3584ae644da80c001441152191299047590X60
- **本格:** gerçekte olabilecek, mantığa yaslanan çorba; doğaüstü, bilimkurgu, gerçeküstü ya da aşırı abartılı öğe yok. **变格:** tersi; hayalet, süper güç, zaman yolculuğu gibi öğeler. Kaynak: aynı gönderi; Zhihu ve 9game terim listeleri (arama özetinden)
- **Öbür sınıflar (tanımlar kaynaktan kaynağa değişiyor):** 清汤 (ölüm yok ya da komik), 红汤 (ölüm var, kanlı), 黑汤 (bir kaynağa göre ağır ve karmaşık, bir kaynağa göre fantastik öğeli, bir kaynağa göre ya vahşet ya güçlü mantık). 经典汤 "ne oldu"yu, 新式汤 "neden" ve "nasıl yaptı"yı sordurur. Tür adları: 故事汤, 逻辑汤, 脑洞汤.
- **İyi çorbanın beş boyutu** (QQ kanalı gönderisi): **流畅性** (akıcılık), **逻辑性** (cevap gerçek dünyanın ya da kendi ayarının mantığını bozmaz; soru metni ilk çıkarım için ipucu verir), **故事性** (olayın ötesinde bir tema), **趣味性** (soru metninin tasarımı: ses benzerliği, montaj biçimli metin, eğretileme), **创新性** (hikâyede, metinde ya da anlatım açısında yenilik).
- **TapTap yazısı:** mantık tutmazsa oyun yürümez; kalıp hikâyeden kaçın; çözücü tek bir **切入点** (giriş noktası) yakalayarak çözer, yazar bunu dolaylı gösterir; soru metni yalın, cevabın anlatım mantığı açık olmalı. Kaynak: https://www.taptap.cn/moment/165065283906569489
- **Arama özetlerinden (sayfalar açılamadı):** soru metni akla aykırı görünmeli ki soru sordursun; metindeki kelime seçimi ipucudur; fazla "normal" metnin cevabı da zayıf olur (Zhihu cevabı). Yazarı tıkanan kişi anlatı hilesinden (叙述性诡计) ve 剧本杀'tan ödünç alır (The Paper). Yayımlamadan önce deneyimli oyuncuyla iki üç kez "测汤" (çorba testi) yapılır (Bilibili rehberi). Sık yanıltma: kişilerin sayısını, cinsiyetini, yaşını, mesleğini, ilişkisini, hatta türünü belirsiz bırakmak (Zhihu terim yazısı).
- **Kötü sayılanlar:** kaynaklarda ayrı bir liste yok; beş boyutun tersi diye okunuyor. "强行" (zorlama) ve mantıksız çorba eleştirisinin metni: **doğrulanamadı** (Zhihu 403).
- **脑筋急转弯 ile fark:** A1 tablosunda.

### B3. Kore

- **문제적 남자 (tvN, 2015–2020, 224 bölüm):** Kaynak: https://ko.wikipedia.org/wiki/문제적_남자
  - 2016 röportajında yapımcı Lee Geun-chan: danışma kurulları (Kore Bulmaca ve Quiz Derneği, Kore Kutu Oyunu Derneği) soru yazar ya da denetler; ekip soruları **kendisi çözer**, çünkü iyi görünen soru çözülürken başka hissettirir; gerekenin **beş katı** soru çözülür; çekimde yaklaşık on soru çözülür, beş altısı yayımlanır; fazla kolay çözülen atılır. Yöntemin ayrıntısını "sır" diye vermiyor. Kaynak: https://edaily.co.kr/News/Read?mediaCodeNo=258&newsId=01115206612685328
  - 2017: ekip bütün hafta soru hazırlar, katı ölçütle eler, çözüm sırasında ipucu vermez; bir danışma kurulu sorunun iyi ya da kötü olduğunu değerlendirir; seyirci ihbarı da kabul edilir. Oyuncular cevaptan çok sürece değer verir. Kaynak: https://www.spotvnews.co.kr/news/articleView.html?idxno=112366
  - Soru türleri akıl yürütme, bellek, uzamsal algı ve yaratıcılık diye ayrılır; "발상의 전환" (bakış değişimi) anahtarlı soru çoktur (arama özetinden; hangi sayfadan geldiği belirsiz). Tür oranları ve ölçüt listesi: **doğrulanamadı**.
  - **Uyarı:** "Mensa quiz" diye sunulan yedi sorunun bir yazarın 2008 tarihli kitabından izinsiz alındığı ortaya çıktı; kanal özür diledi, ekip hakkında ceza süreci işledi (arama özetinden; pinpointnews). Kanalın "Fikir: …" satırı kuralının gerekçesi.
- **바다거북 수프:** namu.wiki'ye göre anlatı hilesi (서술 트릭) türün olmazsa olmazıdır; anlamsız ve eğlencesiz zorlama (억지) soru çıkaran tepki görür; oyun "bilemezlerse yazar kazanır" oyunu değildir (arama özetinden; sayfa 403).
  - DC Inside galerisinde bir yazarın üç adımı: konu bul (iki konu birleştirilebilir), o konuyla olacak bir durumu düşün, kısa ve yalın bir soruya çevir; ileri adım olarak çözücünün soracağı soruları önceden tahmin et. Kaynak: https://gall.dcinside.com/mgallery/board/view/?id=turtlesoup&no=1379
- **넌센스 퀴즈:** söz oyunu; A1'de. Hesapsız içgörü sorularının Korece tipolojisi: **doğrulanamadı**.

### B4. Rusya

- **Смекалка (Kordemsky):** kelimenin devrim öncesi kökü vardır (Ignatyev'in derlemesi). Kordemsky'nin önsözüne göre смекалка düzenli ve kademeli alıştırmayla geliştirilir; bu kısa sorular çoğu zaman araştırmanın yan ürünüdür ya da amatörlerce uydurulur ve bilmeceler, atasözleri gibi **yazarını kaybedip ortak mal olur**. Doktora tezi "ders dışı смекалка problemleri" üzerinedir. Kaynak: https://un-sci.com/ru/2021/06/17/matematik-boris-kordemskij-o-smekalke/
  - Perelman'ın смекалка tanımı ve okul problemiyle farkına dair kendi cümlesi: **doğrulanamadı** (önsöz metni açılamadı). Yayınevi tanıtımları kitaplarının "ders kitabındaki gibi kural ve örnek" içermediğini, soruların çoğunun küçük hikâyeler biçiminde verildiğini söylüyor (arama özetinden).
- **Данетки:** Kaynak: https://ru.wikipedia.org/wiki/Данетки · https://old.computerra.ru/193915/
  - Knop'un "Данетки-3" yazısı (Kompyuterra, 1998): bilmece diyalogla oynanır, sonunda durum **tamamen** aydınlanmalıdır; данетка gerçek bir duruma dayanabilir ya da baştan sona uydurulabilir. Yazıda 14 örnek var (C bölümünde kullanıldı).
  - Gözlem (çıkarım): Knop bir örnekte (kahvedeki küpe) **üç ayrı çözüm** veriyor, bir başkasında hikâyenin fantastik olduğunu not ediyor. Tür alternatif cevabı hoş görüyor; video bunu göremez.
  - İyi данетка'nın yazılı ölçütleri ve yazım kuralları: **doğrulanamadı** (Knop'un 1997 yazıları ve danetka.ru açılamadı). Bir eğitim malzemesi amacı "düşünülen, mantıkça ve hayatça inandırıcı tek cevabı bulmak" diye tarif ediyor (arama özetinden; Knop'un sözü değil).
- **ЧГК, `derin_2`'de olmayanlar:**
  - **Resmî öneriler (chgk.online):** soru bilgiye değil mantığa ve sezgiye dayanır; kısa ve kolay okunur; cevap çoğu insanın anlayacağı bir kelimedir, tercihen dört kelimeyi geçmez; kaynak gösterilir. Ret nedenleri: tekrar, öznel ya da güvenilmez bilgi, oyunun ruhuna (düşünme ve sezgi) aykırılık. Kaynak: https://chgk.online/questions_rules.html
  - **Druz'un dersi (Vancouver; bir dinleyicinin notu):** soru çözülmesi gereken bir "edebî dedektif hikâyesi"dir; kurgusu, zamanı ve yeri vardır. Her kelime anlam taşır, dolgu yoktur. Güçlü sorunun tek cevabı olur, "kabul edilen öbür cevaplar" alanı boş kalır. Arama alanını daraltan ek şart yalnız gerçekten gerekince eklenir. Kaynak: https://www.brainium.club/how_to_write_qs_by_adruz/
  - **Jarkov'un "Катехизис"i (hiciv):** фактоид (çıplak olgu değil, anlatılabilir olgu), **пуант** (sonda dönemeç), свечка (başkasının yazmış olduğu soru), гроб (kimsenin alamadığı soru), дуаль (iki cevaplı soru). Alaycı öğüt: yeğeninin "yanlış" düşünmesi bir kaynaktır. Kaynak: https://chgk-library.narod.ru/zharkov.html
  - **"Щелчок" (tık):** argo sözlüğünde bir cevabın doğru olduğuna dair, biçimsel dayanağı olmayan ani his. Bir uzmana göre "tıklayan" cevap sorunun bütün şartlarına ve ipuçlarına uyar, ayrıca genel kültür bağlamına güzel oturur; bu bir aydınlanma değil, cevabı **sınama yolu**dur. "Дабл-клик" (iki oyuncuda aynı anda tık) çoğu zaman yanıltır. Kaynak: https://naked-science.ru/article/column/pobedit-v-chto-gde-kogda · argo sözlüğü (arama özetinden)
  - "Вопрос должен щёлкать" cümlesinin bir editör ölçütü olarak yazılı kaynağı: **doğrulanamadı**.
  - Bir editör röportajının başlığı: iyi "basit" soru yazmak, iyi "zor" soru yazmaktan zordur (arama özetinden; metin açılamadı).

### B5. "Bulmaca ile problem" ayrımını yapan yazarlar

- **Scott Kim:** tanım A1'de. Üretim üstüne: gerçek bir problemin çekirdek yapısını bulur ("investigative puzzlemaker"), biçimi içerikten çıkarır, var olan bulmacayı yeniden icat eder. Bulmaca şaka, şiir ve sihir numarası gibi küçük bir sanat biçimidir. Kaynak: https://rosetta.to/u/ted/talks-scott-kim-takes-apart-the-art-of-puzzles (özgün "What is a Puzzle?" yazısı açılamadı; özeti `derin_2` § 1.12'de)
- **Marcel Danesi:** tanım A1'de. Örneği: çukurdaki toprağın hacmi hesap sorusu gibi görünür, tuzak dildedir (çukurda toprak yoktur). Bulmaca türleri: dil (bilmece, anagram), resim, mantık, sayı, oyun. "Riddle"ın biçimsel tanımı: **doğrulanamadı**. Kaynak: arama özeti (*The Puzzle Instinct*, Indiana University Press)
- **Tanya Khovanova, "Thinking Inside and Outside the Box":** Kaynak: https://ar5iv.arxiv.org/html/1605.02232 · https://blog.tanyakhovanova.com/2022/07/thinking-inside-and-outside-the-box/
  - Tez: çözücü söylenmemiş bir kısıtı kendisi koyar; herkesin kendi kutusu vardır.
  - Öğrencileri ünlü bulmacalara beklenmedik cevaplar veriyor: iki çocuk ve kayık sorusuna "köprü vardı", "yüzdüler", "karşıda biri kayığı geri getirdi", "nehir dondu"; sepet ve elma sorusuna "sepet de arkadaşındır", "iki sepetin var", "ağaçtan bir elma daha düştü".
  - **İki ders (çıkarım):** (1) Bu cevap listesi hazır bir avukat turudur: yazarın kapatması gereken kaçamakları gösterir. (2) Her kaçamak yeni bir bulmacanın tohumudur (D6).
- **Paul Zeitz:** alıştırma ve problem ayrımı A1'de.
- **Peter Winkler'in önsözleri:** metin açılamadı. İkincil kaynaklara göre ideal bulmacası kolay sorulur, eğlendirir, çözücüyü yakalar, "evrensel"dir (tek bir tuhaf durumu değil geniş bir soruyu yoklar) ve ileri araştırmaya götürür; çözüm ne çok kolay ne çok zor bulunur ve genel olarak işe yarar bir matematik fikrine dayanır (arama özetinden; MAA incelemesi ve Mathematical Reviews). Kendi cümleleri: **doğrulanamadı**. Not (çıkarım): Winkler'in ölçütü açıkça **matematik** bulmacası içindir; kanalın yeni yönü için doğru usta değildir.
- **Raymond Smullyan:** bulmaca ile hileli soru ayrımına dair kendi cümlesi: **doğrulanamadı**.
- **Sınıflandırmanın kendisi:** "riddle / puzzle / problem / exercise" dörtlüsünü tek metinde kuran bir yazar bulunamadı; A1'in altındaki dört katlı ayrım benim birleştirmemdir.

### B6. Bar bahsi geleneği ve kısa video formatları

#### Bar bahsi ("betcha", proposition bet)
- **Tanım:** barda iki kişi arasındaki bahis. Üç türü var: az bilinen bilgi üstüne bahis, beceri ya da güç gösterisi, **karşı tarafı kaybettirmek için kurulmuş hileli bahis**. Kaynak: https://en.wikipedia.org/wiki/Bar_bet
- **Düzeneğin üç kaynağı** (Art of Manliness'in *Esquire's Handbook for Hosts* 1949'dan derlediği on iki numaranın dökümü): bahsin **sözündeki boşluk**, **gizli bir fiziksel özellik**, **el çabukluğu ya da ön hazırlık**. On iki numaradan yalnız biri (17 bozuk para) gerçek bir sayma stratejisidir. Kaynak: https://www.artofmanliness.com/living/games-tricks/bar-tricks/
- **Titanic Thompson:** bahisleri önceden hazırlanırdı: kabuğu kurşunla ağırlaştırılmış ceviz, günler önce yeri değiştirilmiş mesafe tabelası, gizlenen solaklık. Bazısı gerçek beceri, bazısı düpedüz sahtekârlıktı. Runyon'ın Sky Masterson karakterinin ondan esinlendiği söylenir (arama özetinden; todayifoundout, cardplayer).
- Runyon'ın bir hikâyesindeki ünlü öğüt (mühürlü desteden fırlayıp kulağına elma şırası sıkacak maça valesi üstüne bahse girme): **(bellekten); doğrulanamadı.**
- **İyi bar bahsinin ölçütleri (çıkarım; kaynaklarda yazılı ölçüt bulunamadı):**
  1. İddia **imkânsız** görünür: "Yapamazsın."
  2. Çözüm bahsin kelimelerine **harfiyen** uyar; kaybeden "ama öyle demedin" diyemez.
  3. Malzeme herkesin cebindedir: bardak, kibrit, bozuk para, peçete.
  4. Çözüm gösterilince herkes kendisi de yapabilir ve başkasına yapar.
- **Kötü bar bahsi (çıkarım):** bilgi yoklaması; kaybedenin "kandırıldım" dediği belirsiz söz; sahte malzeme.
- **Kanal için (çıkarım):** Bar bahsi, hesapsız bilmecenin **iddia biçimi**dir ve kanalın "iddia, sofra, oyun" damarına oturur. İkinci ölçüt `USTALIK_DEFTERI`'ndeki gerçek konuşmacı testinin aynısıdır: söz boşluğu Türkçede gerçek bir konuşmacının kabul edeceği bir boşluk olmalıdır.

#### Kısa video (2024–2026)
- **Çin, Douyin, Xu Ermu (许二木):** Ekim 2024'te ilk 海龟汤 videosunu yayımladı; öncesinde komik kurgu içerikle bir milyon takipçisi vardı. Dokuz ayda 7,46 milyon takipçi kazandı (toplam 13,6 milyon); 海龟汤 içeriği 1,7 milyardan fazla izlendi. Üç sezonluk derlemelerin izlenmesi 250 milyon, 460 milyon, 1,06 milyar. Tek bir video ("双鱼") 2,79 milyon beğeni ve bir milyondan fazla gönderim aldı. Yorumlarda zihin haritaları ve el yazısı notlar, hayran çizgi romanları (biri 1,18 milyon beğeni) çıktı. Yazıya göre başarının nedeni: bilgi aktarmıyor, **izlenen değil oynanan** bir deneyim kuruyor; talep güçlü, aynı düzeyde üretebilen az. Kaynak: https://www.lanjinger.com/d/1753794716353416419 (konuk yazar; rakamlar bağımsız doğrulanmadı; videoların iç yapısı yazıda anlatılmıyor)
- **AI 海龟汤:** 2024'te bir geliştirici yapay zekâya hikâye yazdırmayı denedi, sonuçlar kötü çıkınca 500'den fazla çorbadan 32'sini **elle** seçti (arama özetinden; V2EX). Ders: bu türde seçki ve elleme hâlâ insan işi.
- **Dedektif kareleri ("kim yalan söylüyor", "katil kim"):** Bright Side'ın dedektif videoları her soruya 15–20 saniye verir. TV Tropes'a göre suç temalı soruların çoğunda suçlu **imkânsız bir durum** anlatarak yalanını ele verir. Bir izleyici yorumu: iki cevap da makul, bilmece haksız (arama özetinden; TV Tropes sayfası 403).
- **TikTok:** bilmece sitelerine göre "tahmin et, sonra göster" videoları yeniden yayıldı; izleyici gizli ipucunu yakalamak için videoyu yeniden oynatıyor; yanıltıcı söze dayanan yanal düşünme soruları en sevilen türler arasında (SEO siteleri; veri yok, zayıf kaynak).
- **"Garip davranışın nedeni" ve "imkânsız durum" formatlarının 2024–2026 paylaşım sıralaması, hesap bazında veri:** **doğrulanamadı.** Platform içi arama yapılamadı; bulunan kaynaklar veri vermiyor. Önceki bulgular `derin_4` § 1.7'de.
- **Japonya'da kısa videoda ウミガメ ve 意味怖 yayılımı:** **doğrulanamadı** (arama yalnız uygulama mağazası sayfaları döndürdü). 意味怖'nin tanımı: düz okununca korkutmayan, gizli anlamı anlaşılınca korkutan hikâye; bir kaynağa göre okur yazara soru sormadan gerçeği mantıkla anlayabilmelidir (arama özetinden; renote). Bu ikinci şart kanalın tek yönlü videosuna birebir uyar.

---

## C. Mekanizma aileleri: hesapsız içgörü bilmecesinin 33 soyut mekanizması

**Okuma kılavuzu:**
- **Örnek** yalnız bu oturumda bir kaynakta görülen sorulardan, kendi cümlelerimle özetlendi. Kaynak kısaltmaları: *Tago-blog* (zutto-issyo0907.com/5681 ve /2126), *Knop* (old.computerra.ru/193915), *らてらて* (late-late.jp), *柞刈* (note.com/yubais), *しゅへ* (note.com/suekai0217), *tinner* (note.com/tinner), *Khov.* (arXiv 1605.02232), *AoM* (artofmanliness.com bar tricks), *DC* (DC Inside galerisi).
- **Taşıyıcı** Türk gündelik hayatından bir tohumdur, bitmiş bilmece değildir; hepsi (çıkarım) ve denenmemiştir.
- **Yıpranma** tahmindir: *yüksek* = ailenin bilinen sorusu Türkçe internette çok dolaşır; *orta* = dedektif ya da yanal derlemelerinde aile tanıdık; *düşük* = bu oturumda Türkçe karşılığına rastlanmadı (ama aranmadı da).
- Parantez içindeki S kodu `USTALIK_DEFTERI`'ndeki kısıt sınıfıdır.

### Grup I. Kim? (kişi, rol, fail) → S1

**M1. Rol kalıbı.** Dinleyici bir role kendiliğinden cinsiyet, yaş ya da kimlik giydirir; metin bunu hiç söylememiştir.
- Örnek: Eski orkestra arkadaşının kızını gören adam annenin adını tahmin eder; arkadaş kadındır, kızın annesidir. Yokuşta el arabasını önden çeken kişi anne çıkar (*Tago-blog*).
- Taşıyıcı: usta, kaptan, şoför, hakem, muhtar, "hocam" hitabı. Yıpranma: **yüksek** (cerrah sorusu ailesi). Yalnız kalıbın kendisi şaşırtıcıysa kullanılır.

**M2. Rol çakışması.** Ayrı sayılan iki rol aynı kişide (ya da aynı nesnede) birleşir.
- Örnek: İki baba iki oğula harçlık verir, toplam artış beklenenden azdır: dede, baba, oğul (*Tago-blog*). Bar sürümü: köşedeki bozuk para iki kolun da parasıdır (*AoM*).
- Taşıyıcı: hem ev sahibi hem kiracı, hem müşteri hem satıcı, hem misafir hem akraba. Yıpranma: sayı biçimi **yüksek**; hikâye biçimi orta.

**M3. Fail kayması.** Eylemi yapan, dinleyicinin kendiliğinden atadığı kişi değildir.
- Örnek: Kadına kırk iki kez "evlen" denmiştir ama ne evli ne nişanlıdır: söyleyenler talipleri değil, anne babasıdır (*Tago-blog*).
- Taşıyıcı: "geçmiş olsun" diyen, hediyeyi getiren, kapıyı çalan, alkışlayan kişinin kim olduğu. Yıpranma: düşük.

**M4. Anlatılan, arananın kendisi.** Dışarıdan biri gibi anlatılan kişi olayın merkezindeki kişidir.
- Örnek: Adam mahalledeki cinayetin failini biliyordu ama polise söylemedi: fail kendisiydi (*tinner*).
- Taşıyıcı: "şikâyet edilen komşu", "aranan kayıp eşya sahibi", "beklenen misafir". Yıpranma: orta (anlatı hilesi olarak tanıdık).

**M5. Özne insan (ya da yetişkin) değil.** Anlatının öznesi hayvan, bebek, oyun taşı ya da cansız nesnedir.
- Örnek: Başlığı bir tatlının adı olan çorbada anlatıcı bir devdir (TapTap yazısı; gerçek dışı). Japon kaynakları "aslında insan değildi" dönüşünü, metinde önceden sezdirilmediyse sonradan söylenmiş şart sayar (setuyaku).
- Taşıyıcı: kedi, martı, tavla pulu, kardan adam. Yıpranma: **yüksek**. Uyarı: tek başına ucuz; ancak ikinci bir kilitle.

**M6. Karşılıklılık varsayımı.** İki kişinin birbirine karşı, birlikte ya da aynı yerde olduğu sanılır.
- Örnek: İki arkadaş yedişer oyun oynar, beraberlik yoktur, ikisi de aynı sayıda kazanır: birbirleriyle oynamamışlardır (*Tago-blog*). İki çocuk tek kişilik kayıkla karşıya geçer: karşı kıyılardadırlar (*Khov.*).
- Taşıyıcı: tavla, okey, telefonda konuşan iki kişi, aynı düğüne giden iki aile. Yıpranma: klasik hâli **yüksek**; yeni sahne açık.

### Grup II. Ne için? (amaç, işlev, değer) → S3

**M7. Nesnenin ikinci işlevi.** Nesne asıl işi için değil, üstünde taşıdığı yan bilgi ya da yan özellik için alınır.
- Örnek: Adam garda bilet alır, bilete bakar ve atar: bileti saati ve tarihi öğrenmek için almıştır (ru.wikipedia, Данетки).
- Taşıyıcı: otopark fişi, sıra numarası, kasa fişi, gazete, poşet. Yıpranma: düşük ile orta arası.

**M8. Mekânın ya da hizmetin amaç dışı kullanımı.** Kişi oraya herkesin geldiği iş için gelmemiştir.
- Örnek: Adam lokantaya girer ama karnına hiçbir şey sokmak istemez: tuvalet için girmiştir, sipariş vermesi istenir (*柞刈*, kendi başından geçen).
- Taşıyıcı: berber, eczane, cami avlusu, AVM, banka şubesi (klima, şarj, saat, yağmur). Yıpranma: düşük.

**M9. Değerin kaynağı başka.** Nesnenin kıymeti beklenen şeyden gelmez.
- Örnek: Postayla gelen cüzdanın içi boştur, kullanılmıştır; sahibi sevinir: cüzdan anne babasının yadigârıdır (*DC*).
- Taşıyıcı: boş kavanoz, eski bilet, kırık saat, bozuk para. Yıpranma: düşük ile orta arası.

**M10. Zararlı görünen eylem yardımdır.** Tehdit, kabalık ya da zarar aslında istenen şeyi sağlar.
- Örnek: Su isteyen adama barmen silah doğrultur, adam teşekkür edip çıkar: hıçkırığı geçmiştir (zh.wikipedia).
- Taşıyıcı: bağıran usta, kapıyı çarpan komşu, çayı döken garson. Yıpranma: bilinen soru **yüksek**; mekanizma yeni kılıkla açık.

**M11. Dolaylı müdahale.** Hedefe dokunulmaz; çevresi ya da öncesi değiştirilir.
- Örnek: Komşusunun horlamasından uyuyamayan adam komşunun odasını telefonla arar, uyandırır ve o yeniden dalmadan uyur (*Knop*). Şişeye dokunmadan altındaki banknot, banknot rulo yapılarak alınır (*AoM*).
- Taşıyıcı: apartman zili, otomatik ışık, komşunun kedisi, araba alarmı. Yıpranma: orta.

**M12. Hedefin kendisi başka.** Kişinin ulaşmak istediği sonuç, dinleyicinin sandığı sonuç değildir.
- Örnek: Hırsız üç sandıktan hangisinde mücevher olduğunu bulmak zorunda değildir; mücevheri eve götürmek ister ve üçünü de alır (*Tago-blog*).
- Taşıyıcı: çekiliş, pazarlık, kuyruk, sınav kâğıdı. Yıpranma: düşük ile orta arası. Not: S8 (hedef ve totoloji) arşivde dolu; bu ailenin "soruyu atla" biçimi oraya düşer.

### Grup III. Söz ve çerçeve → S2, S8

**M13. Yabancılaştıran doğru ad.** Sıradan bir olay, doğru ama alışılmadık bir adla anlatılınca dehşet verici ya da saçma görünür.
- Örnek: Adamın bir "kemiği" sökülür ve adam para öder: yirmilik diş çekimi. Öğretmen öğrencilerini "savaş alanına" götürür ve orada dövüşürler: tarihî savaş alanına okul gezisi ve yastık savaşı (*柞刈*). Yazar yöntemi "DHMO mantığı" diye adlandırıyor.
- Taşıyıcı: berber ("boğazına bıçak dayadı, bahşiş verdi"), sünnet, aşı, kurban, hamam. Yıpranma: Türkçede düşük (tahmin). Uyarı: söz bilmecesi sınırına yakın; gerçek konuşmacı testi şart.

**M14. Koşulun harfi.** Bahsin ya da kuralın bir edatı, zarfı ya da sayısı harfiyen okunur.
- Örnek: "Paltonu tek başına çıkaramazsın": karşısındaki de aynı anda kendi paltosunu çıkarır, artık "tek başına" değildir. "Su altında bir dakika kalırım": bardağı başının üstünde tutar (*AoM*).
- Taşıyıcı: "elini sürmeden", "yerinden kalkmadan", "tek kelime etmeden", "gözünü kırpmadan". Yıpranma: orta. Uyarı: `derin_2` § 4.2 dil testi.

**M15. Sahte seçim dayatması.** Soru bir seçim ister gibi durur; seçmek zorunlu değildir.
- Örnek: "Üç sandıktan birinde" ifadesi dinleyiciyi birini seçmeye iter (*Tago-blog*; M12 ile aynı soru, öbür yüzü).
- Taşıyıcı: iki kapı, iki yol, iki teklif, "hangisini alırsın". Yıpranma: düşük ile orta arası.

**M16. Bölme ekseni serbest.** "İkiye böl", "yarısı", "bir kısmı" denince dinleyici alışılmış ekseni seçer; başka eksen de vardır.
- Örnek: On dakikada bir sigara içen adam günü ikiye bölüp yalnız bir yarısında içmeye söz verir, sayı azalmaz: günü uyanık ve uykuda diye bölmüştür (*Tago-blog*).
- Taşıyıcı: "haftanın yarısı", "maaşın yarısı", "odanın yarısı", "yolun yarısı". Yıpranma: düşük.

**M17. Yön varsayımı.** "Oldu", "kaldı", "çıktı" gibi bir değişimin hangi yönden geldiği sanılır.
- Örnek: Çift evlendikten sonra milyoner olur: önceden milyarderdiler (*Knop*).
- Taşıyıcı: "birinci oldu", "zayıfladı", "erken geldi", "ucuza aldı". Yıpranma: orta (şaka olarak tanıdık).

**M18. Kuralın amacı ile harfi.** Kural bir şeyi ölçer; kişi ölçülen şeyi sabit tutup kendi durumunu değiştirir.
- Örnek: Atı sona kalan kazanacaktır; iki oğul atları değiştirir ve var gücüyle yarışır (*Tago-blog*; eski bir klasik).
- Taşıyıcı: "son kalkan öder", "en son gülen", sıra numarası. Yıpranma: bu soru **yüksek**; aile açık.

**M19. Kap da içeriktir.** Kabın, ambalajın ya da çerçevenin payın dışında kaldığı sanılır.
- Örnek: Beş elma beş arkadaşa verilir, sepette bir elma kalır: sonuncu sepetle birlikte verilmiştir (*Khov.*).
- Taşıyıcı: tepsi, poşet, tencere, zarf. Yıpranma: **yüksek**.

### Grup IV. İz, tanık, kanıt → yeni sınıf önerisi (S12)

Bu grup hesapsız dedektif damarıdır: cevap bir çıkarımdır ama çıkarım bir gözleme dayanır, bir işleme değil.

**M20. İşaret sanılan iz.** Anlamlı bir işaret gibi okunan şey fiziksel bir izdir (ya da tersi).
- Örnek: Yanlış cevabın yanında bir "○" vardır ama puan değişmez: yuvarlak, öğretmenin koyduğu çay fincanının izidir (*らてらて*, bir üyenin sorusu).
- Taşıyıcı: çay bardağı halkası, ütü izi, dudak izi, pas lekesi, kapıdaki çentik. Yıpranma: düşük.

**M21. Birikim saati (kırılgan tanık).** Yavaş biriken ya da kolay bozulan bir şey, arada ne olup ne olmadığını gösterir.
- Örnek: Saldırıyla suçlanan adamın purosunun külü çok uzundur; en ufak sarsıntıda düşerdi, demek boğuşma olmamıştır (*Knop*).
- Taşıyıcı: demlikteki çay, mum boyu, eriyen dondurma, ıslak şemsiye, tozun üstündeki iz, kar. Yıpranma: orta (dedektif karelerinde aile tanıdık); nesne yeniyse açık.

**M22. Hazırlığın izi.** Hile, kendisini mümkün kılan hazırlık yüzünden ele verir.
- Örnek: Delikanlı ucuza kırık bir vazo alır, hediye ederken "düşürüp kırmış" gibi yapar; dükkân her parçayı ayrı ayrı sarmıştır (*Knop*).
- Taşıyıcı: fiyat etiketi, kargo paketi, bayram şekeri kutusu, önceden yazılmış kart. Yıpranma: Rusçada tanıdık anekdot; Türkçede düşük (tahmin).

**M23. Üretim izi.** Nesne nasıl yapıldığını ya da nereden koptuğunu üstünde taşır.
- Örnek: Bir kâğıt üçe yırtılır; ortadaki parçanın iki kenarı da yırtıktır, elle tanınır. Kapalı kibrit kutusu bıçak sırtında dengelenince başların olduğu taraf ağır basar (*AoM*).
- Taşıyıcı: defter yaprağı, simidin kopan yeri, ekmeğin ucu, karpuz dilimi, makbuz koçanı. Yıpranma: düşük.

**M24. Ayarlı sistemde küçük değişiklik.** Yüzlerce kez tekrarlanan bir düzen, önemsiz görünen tek bir farkla bozulur.
- Örnek: Bıçak atıcının yardımcısı yeni, daha yüksek topuklu ayakkabı giymiştir (*Knop*). Aslan terbiyecisi başını aslanın ağzına koyar; bir seyircinin flaşı patlar (*Knop*).
- Taşıyıcı: berber koltuğu, minibüs durağı, düğün fotoğrafçısı, asansör. Yıpranma: orta. Uyarı: kaynaktaki örnekler ölümlü; kanala ölümsüz sürüm gerekir.

**M25. İki kanalın kesişmesi.** Birbirinden bağımsız iki akış rastlantıyla çakışır ve gizli bir bilgi açığa çıkar.
- Örnek: Radyo sunucusu rastgele numaralar arar; arabadaki adam radyoda kendi yatak odasının telefonunu arkadaşının açtığını duyar (*Knop*).
- Taşıyıcı: canlı yayın, konum paylaşımı, apartman WhatsApp grubu, arka planda duyulan ses. Yıpranma: düşük.

**M26. Ölçen şeyin kendisi oynamış.** Güvenilen ölçü, işaret ya da dayanak noktası önceden değiştirilmiştir.
- Örnek: Titanic Thompson yol kenarındaki mesafe tabelasının yerini günler önce değiştirir, sonra kasabaya kaç mil kaldığı üstüne bahse girer (arama özetinden).
- Taşıyıcı: duvar saati, boy çizgisi çizilmiş kapı pervazı, bakkal terazisi, kapı numarası. Yıpranma: düşük ile orta arası.

**M27. Gizli beden ya da duyu kısıtı.** Olay, kişinin bedeninin ya da tek bir duyusunun sınırından doğar.
- Örnek: Göz ameliyatından yeni çıkmış adam trende ansızın hiçbir şey görmez ve yeniden kör olduğunu sanar; tren tüneldedir, koridordaki bir sigaranın ucu onu kurtarır (*Knop*). Duvara yaslanan kişi dıştaki bacağını kaldıramaz (*AoM*).
- Taşıyıcı: elektrik kesintisi, kulaklık, gözlük, sol elini kullanma, alçı. Yıpranma: orta.

**M28. Eksik nitelik.** Sonucun gerçekleşmesi için gereken şey kişide ya da nesnede hiç yoktur.
- Örnek: Baba sırılsıklam gelir ama saçı ıslanmamıştır: keldir (*Knop*). Çukurdaki toprağın hacmi sorulur: çukurda toprak yoktur (Danesi; arama özetinden).
- Taşıyıcı: (bilinenleri tekrar etmeyen bir taşıyıcı bulunmalı). Yıpranma: **yüksek**.

**M29. Maddenin hâli.** Sıvı sanılan kuru, dolu sanılan boş, sıcak sanılan soğuktur.
- Örnek: Küpe dolu kahve fincanına düşer, kadın parmağını ıslatmadan alır: fincanda çekirdek ya da toz kahve vardır (*Knop*; yazar iki başka çözüm daha veriyor).
- Taşıyıcı: çay kavanozu, buzluk, kum saati. Yıpranma: **yüksek** ("kuru kahve" ailesi).

### Grup V. Zaman ve konum → S5, S9

**M30. Kesit: aradaki halka saklı.** Hikâyenin başı ve sonu verilir, ortası saklanır; baş ile son yan yana gelince saçma görünür.
- Örnek: しゅへ'nin üç bölümlü (A→B→C) hikâyeden A ve C'yi verip B'yi buldurma yöntemi; özgün kaplumbağa çorbası sorusu son sahneyi verir.
- Taşıyıcı: "sabah ağladı, akşam aynı şeye güldü", "önce kovdu, sonra davet etti". Yıpranma: biçim olarak orta. Uyarı: soru sorulamayan videoda tek cevaba inmesi zordur; çift kilit ister (`mimar/2` A4).

**M31. Gündelik düzeneğin görünmeyen kuralı.** Olayı bir aletin zamanlayıcısı, otomatik kapanması ya da tarifesi açıklar.
- Örnek: Sabah sıcak su akmaz: şofben gece kendiliğinden kapanmıştır (nazo-topia; yöntem örneği).
- Taşıyıcı: kombi, otomat, asansör, otopark bariyeri, turnike, çamaşır makinesi kilidi, apartman otomatiği. Yıpranma: düşük. Uyarı: cevap izleyicinin onda dokuzunun bildiği bir düzeneğe dayanmalı (A2, madde 7).

**M32. Anlatıcının ya da öznenin konumu varsayılanın dışında.** Kişi sanılan yerde, sanılan tarafta ya da sanılan yöne bakar durumda değildir.
- Örnek: İki çocuk karşı kıyılardadır (*Khov.*). Bilinen bir masalı devin gözünden yeniden anlatma önerisi (setuyaku). Dokuz nokta: çizgi karenin dışına taşar (*Khov.*).
- Taşıyıcı: vapurun öbür yakası, aynadaki görüntü, balkondan bakan, kuyruğun öbür ucu, sahnedeki kişi. Yıpranma: orta. Arşivde S5 açık.

**M33. Rüzgâr ve fıçı zinciri.** İlgisiz iki olay, her biri makul ara halkalarla birbirine bağlanır.
- Örnek: らてらて sözlüğündeki "風桶系" tanımı: yazması kolaydır, fazla kullanılmamalıdır.
- Taşıyıcı: "yağmur yağdı, bakkal zengin oldu". Yıpranma: düşük. Uyarı: zincir uzadıkça tek cevap zayıflar; en çok iki halka.

### C'nin özeti: kanal için öncelik (çıkarım)

| Öncelik | Mekanizmalar | Neden |
|---|---|---|
| **Önce bunlar** | M3, M7, M8, M9, M16, M20, M22, M23, M25, M26, M31 | Yıpranma düşük; cevap tek cümle; hiç hesap yok; Türk gündelik nesnesi bol; canlandırması kolay (iz, nesne, mekân görünür). |
| **Yeni kılıkla** | M6, M10, M11, M12, M13, M14, M21, M24, M27, M32 | Aile tanıdık ama yeni sahne mümkün; M13 ve M14'te dil testi şart. |
| **Kaçın** | M1, M2, M5, M19, M28, M29 | Aile Türkçe internette yıpranmış; ancak ikinci bir mekanizmayla birleşirse. |
| **Dikkatle** | M30, M33 | Tek cevabı kendiliğinden zorlamaz. |

**Sınıf önerisi:** `USTALIK_DEFTERI` § 2'deki tabloya **S12 "iz ve tanık"** (M20–M29) ve **S13 "amaç ve değer"** (M7–M12; S3'ten ayrı, çünkü burada sabitlenen nesnenin işlevi değil kişinin amacıdır) eklenebilir. Arşivde ikisi de boş görünüyor; doğrulamak için bölüm kartları taranmalı.

---

## D. Yeni bilmece icat etme yöntemleri

### D1. Gerçekten yola çık, geriye kur (真相先行)
Kaynak: らてらて, nazo-topia, setuyaku, tinner. Dört kaynak da aynı şeyi söylüyor: **soru metni önce yazılmaz.**
1. **Gerçeğin çekirdeğini yaz:** kim, nerede, ne yaptı ve bu neden dışarıdan öyle göründü. Çekirdek gündelik bir davranış ilkesine dayansın.
2. **Bulunacak tek şeyi seç:** eylemin amacı, kişinin kimliği, sözün anlamı ya da durumun arka planı.
3. **Yanlış okumanın yönünü seç:** kelimenin anlamını kaydır; amacı sakla, eylemi göster; konumu ya da ilişkiyi kaydır; zaman dizisini ya da görünen alanı daralt.
4. **Neyi atıp neyi bırakacağına karar ver:** eylem kalır amaç saklanır; sonuç kalır neden saklanır; söz kalır önkoşul saklanır. Başlangıçta **tek öğe** saklanır.
5. **İki dört cümleye sıkıştır.** Tuhaflığın çerçevesi görünsün, yalnız anlamı görünmesin.
6. **Çözücünün ilk iki üç hamlesini hayal et:** soru nereden çözülmeye başlıyor?
7. **Yedi noktalı öz denetim** (らてらて): çelişki, bilgi bağımlılığı, hedefin açıklığı, çekicilik, anında çözülme, alternatif cevap, açıklamanın içe sinmesi. Sıra: önce oyunu bozan kusur, sonra hedef ve çekicilik, sonra alternatif cevap, en son açıklama.

### D2. Kesit yöntemi (A→B→C)
Kaynak: しゅへ, 柞刈湯葉.
1. Üç bölümlü **sıradan** bir hikâye yaz. Hikâyenin tuhaf olması gerekmez; sıradan olması iknayı artırır.
2. Yalnız C'yi, B ile C'yi ya da **A ile C'yi** ver. En verimlisi A ile C: tuhaflık kendiliğinden doğar ve çözücü iki uçtan da yaklaşabilir.
3. Saklanan parçanın önkoşulları olaydan **önce** hazır olsun; açıklamaya sonradan yeni kişi ya da yeni olay eklenmesin.
4. Soru metnine cevabın anahtarını taşıyan tek bir söz ek (柞刈'nin lokanta sorusunda "karnıma bir şey girmesin" cümlesi).
5. Uyarılar: uzun hikâyeyi üç satıra özetleme (mantık atlar); masal ve deyim hikâyesi kullanma (mantığı zayıf, cevap "öyle de düşünülebilir" düzeyinde kalır).
6. しゅへ'nin notu: üretken yapay zekâ "biraz ilginç kısa hikâye" taslağı için kullanılabilir; kesit sonra elle yapılır.

### D3. Yabancılaştıran adlandırma (言い換え, "DHMO mantığı")
Kaynak: 柞刈湯葉 (seri üretime en uygun bulduğu yöntem); しゅへ'nin dört adımı.
1. **Motif seç:** herhangi bir kelime ya da gündelik olay (rastgele kelime de olur).
2. **Çağrışım listele:** o motifle yapılan sıradan eylemler.
3. **Adını değiştir:** somutlaştır ("el tutmak" → "bir ünlünün elini tutmak") ya da soyutlaştır ("avuç çizgisi" → "geometrik şekil"). Yeni ad doğru olmalı ama dinleyicide başka bir sahne kurmalı.
4. **Tuhaflaştır:** yanlış kurulan sahnenin "sağduyusunu" yaz ve **tersini** soru metnine ekle. Cevap bu tuhaflığı toplamalı.
5. Denetim: yeni adı gerçek bir konuşmacı o şey için kullanır mı? Kullanmazsa söz oyunudur (`derin_2` § 4.2, madde 4).

### D4. Deneyim defteri
Kaynak: tinner, setuyaku, 柞刈湯葉, らてらて, Jarkov.
Deftere yazılacak şeyler:
- Kendi yaşadığın ve **anlayınca rahatladığın** an (yazar ikna olduysa çözücü de olur).
- Yanlış görme, yanlış duyma, konuşmanın birbirini tutmaması (tinner'ın örneği: nedeni eşsesli bir kelimeydi).
- Gündelik eşyada **ne işe yaradığı belli olmayan** özellik.
- Bir mekânı amacı dışında kullandığın an.
- Önünü ve arkasını bilmeyene tuhaf görünen tek bir sahne.
- Tuhaf haber, tarihteki garip âdet, yasadaki boşluk.
- Bir çocuğun "yanlış" ama tutarlı açıklaması.

Bu, `USTALIK_DEFTERI` § 8'deki derleme defterinin yeni bir sütunudur: "anlayınca rahatladığım an".

### D5. Şart kırma ve kutu avı
Kaynak: Khovanova. `USTALIK_DEFTERI` § 7'deki reçetenin genişletilmiş hâli.
1. Bilinen bir bulmacayı al.
2. Çözücünün **söylenmeden koyduğu** bütün kısıtları listele: herkes aynı yerde başlar; nesneler ayrıdır; çizgi çerçevenin içinde kalır; noktanın kalınlığı yoktur; kişi sözünü tutar.
3. Klasiğin kırdığı kısıtı işaretle. **Kırılmamış** bir kısıt seç.
4. O kısıtın kırıldığı ve bunun gündelik hayatta doğal olduğu bir sahne kur.
5. Bulmacayı beş kişiye sor ve "yanlış" cevapları topla (Khovanova'nın öğrencileri gibi). Her cevap ya kapatılacak bir kaçamaktır ya da yeni bir bulmacanın tohumudur.

### D6. Bahis biçimi
Kaynak: bar bahsi geleneği (Art of Manliness dökümü; adımlar çıkarım).
1. Cepte ya da masada duran bir nesne seç.
2. O nesneyle **imkânsız görünen** bir iddia kur: "elini sürmeden", "yerinden kalkmadan", "kırmadan".
3. Düzeneğin kaynağını seç: (a) sözdeki boşluk, (b) nesnenin gizli fiziksel özelliği, (c) ön hazırlık.
4. Çözümün iddianın kelimelerine harfiyen uyduğunu denetle; kaybeden kişinin itirazını yaz ve cevapla.
5. Hikâyeye bağla: bahsi kim kime, neyine açıyor? Kanalın "iddia, sofra, oyun" sahnesi hazırdır.
6. Uyarı: (b) türünde cevap bir fizik olgusuna dayanır; `USTALIK_DEFTERI` § 3, adım 7 (bilgi iddiası yasağı) gereği olgu ya herkesçe bilinir olmalı ya da sahnede gösterilmelidir. Ev deneyi gerektiren bahis kanalın doğruluk kuralına takılır.

### D7. İki dünyayı çarpıştırma
Kaynak: DC Inside yazarı (iki konuyu birleştir); Knop'un radyo örneği (M25); Kim (biçim içerikten çıkar).
1. Birbirine değmeyen iki gündelik akış seç (canlı yayın ve ev; kargo ve hediye; düğün ve trafik).
2. İkisinin **tek bir noktada** kesiştiği anı bul.
3. Kesişmenin yalnız bir kişiye açtığı bilgiyi yaz.
4. O kişinin dışarıdan tuhaf görünen tepkisini soru metni yap.

### D8. Bakış açısını değiştirme
Kaynak: setuyaku (bilinen hikâyeyi başka karakterin gözünden anlat); Çin kaynakları (anlatım açısında yenilik; iki kişilik bakıştan cevap).
1. Herkesin bildiği bir sahne seç (masal, maç, düğün, sınav).
2. Sahnede hiç konuşmayan bir tanığı seç.
3. Olayı yalnız onun gördüğü kadarıyla anlat.
4. Uyarı: tanık insan değilse M5'in "sonradan söylenmiş şart" riski doğar; metinde önceden sezdir.

### D9. Dört öğeyle ayar
Kaynak: らてらて. Yöntem icat etmez, taslağı onarır.

| Belirti | Teşhis | Onarım |
|---|---|---|
| İlk dinleyişte çözülüyor | Metin trick'i ele veriyor | Çekirdek kelimeyi metinden çıkar; ince bir perde ekle. |
| Kimse yaklaşamıyor | Perde kalın, ipucu az | Perdeyi inceltme; **ipucu** ekle (tutunacak özellikli bir kelime). |
| Kimse merak etmiyor | Çekicilik düşük | Sahneyi göz önüne getir; tuhaflığı tek cümlede söyle. |
| Çok cevap çıkıyor | Alternatif cevap | "Şöyle de okunur ama o olasılık yok" diyen tek cümle ekle; gereksiz ayarı sil. |
| Cevap içe sinmiyor | Açıklama zorlama | Açıklamayı düzeltme; **gerçeği** değiştir. |

Not: nazo-topia'ya göre düzeltme açıklamayla değil, **soru metnine ekleyip çıkararak** yapılır.

### D10. Çok üret, çözerek ele
Kaynak: 문제적 남자 (beş kat; ekip kendisi çözer), Layton (bulmaca kampı, oyun başına üç kez), らてらて (bitirdikten sonra bir süre bırakıp yeniden oku), Çin (iki üç tur çorba testi). `derin_2`'deki "12 soru için 18–24 yaz" kuralının bağımsız üç doğrulaması.

### D11. Tek yönlü videoya uyarlama
Kaynak: setuyaku (kısa metne "ipucu" olarak beklenen soruların cevabını ekle; tek başına çözülebilir soru); 意味怖 tanımı (okur soru sormadan anlayabilmeli).
1. Soruyu beş kişiye sor; ilk üç soruyu not et.
2. En çok sorulan iki sorunun cevabını bir karakterin ağzından metne koy ("Zehir mi?" "Yok canım.").
3. Bu, `mimar/2` A4'teki "anlatıcı yerine tanık" tekniğinin üretim adımıdır.

---

## Kanal için sonuç (çıkarım)

1. **Yeni kapı, "hesap sayacı":** her aday A2'nin on sorusundan geçer. İki "evet" alan aday matematik rafına gider ve içgörü kotasından yayımlanmaz.
2. **Tür kararı:** kanalın türü 意味誤誘導型'dir (tek yanlış okuma, tek düzeltme). Hikâye onarma türü ancak çift kilitle.
3. **Üretim sırası:** D4 (defter) → D1 ya da D3 (kurma) → D9 (ayar) → D11 (videoya uyarlama) → var olan kör panel ve avukat turu.
4. **Panele iki yeni ölçü:** "içine sindi mi?" (IQサプリ'nin moyatto ölçüsü) ve "ilk dinleyişte gözünde hangi sahne canlandı?" (yanlış sahnenin tek ve ortak olup olmadığı).
5. **Mekanizma takvimi:** C'nin "önce bunlar" satırındaki on bir mekanizmadan başlanır; her biri için önce bilinirlik araması.

---

## E. Doğrulanamayanlar (toplu liste)

| Konu | Durum |
|---|---|
| Tago'nun kendi "iyi bulmaca" tanımı, sabit fikir kırma türlerinin sınıflandırması, önsöz metni | Kitap metnine ulaşılamadı. Yalnız yayınevi tanıtımı, Wikipedia özeti, okur anısı ve hayran blogundaki sorular var. |
| Tago'nun Layton bulmacaları için ölçütleri; "denge" sözünün birincil kaynağı | Yalnız arama özeti (Nintendo Life, Kotaku). |
| ウミガメ topluluğunda 本格/変格 ayrımı, "理不尽" ve "良問" sözlük tanımları | nicovideo sözlüğü 403; らてらて sözlüğünde bu maddeler yok. |
| らてらて "önerilmeyen sorular" sayfasındaki "nasıl kaçınılır" cümleleri | Özetleyici aracın çıkarımı olabilir; sayfanın kendi eleştirisi "neden kötü" kısmıdır. |
| 東大王, 謎解き etkinlikleri ve IQサプリ köşelerinin mekanizma dökümü | Kaynak bulunamadı ya da sayfa ayrıntı vermiyor. |
| Çin'de "强行" ve mantıksız çorba eleştirisi; 脑筋急转弯'ın ses benzerliği ve kavram kaydırma eleştirisi | Zhihu, Douban, Bilibili, The Paper açılamadı. |
| 清汤, 红汤, 黑汤 tanımları | Kaynaklar birbirini tutmuyor. |
| 문제적 남자'nın soru türü oranları ve yazılı seçim ölçütü; "발상의 전환" cümlesinin kaynağı | Yapımcı yöntemi açıklamıyor; cümle arama özetinden. |
| 문제적 남자 intihal olayının ayrıntısı | Arama özetinden; haber metni okunmadı. |
| Kore'de hesapsız içgörü sorularının tipolojisi; 넌센스 ile 추리 karşılaştırması | Kaynak bulunamadı. |
| Perelman'ın смекалка tanımı | Önsöz metni açılamadı. |
| Kordemsky'nin *Очерки о математических задачах на смекалку* kitabının içeriği | Sayfa bağlantıyı reddetti. |
| Knop'un ve danetka.ru'nun данетка yazım kuralları | 1997 yazıları ve site açılamadı. |
| "Вопрос должен щёлкать" editör ölçütü | Yazılı kaynak bulunamadı; "щелчок" yalnız argo sözlüğünde ve bir uzman yorumunda tanımlı. |
| Danesi'nin "riddle" tanımı ve puzzle/problem ayrımının tam metni | Yalnız arama özeti. |
| Winkler'in önsözlerindeki kendi cümleleri; Smullyan'ın bulmaca ve hileli soru ayrımı | Metin açılamadı ya da bulunamadı. |
| Scott Kim'in özgün "What is a Puzzle?" yazısı | Bağlantı hatası; TED dökümü ve `derin_2` özeti kullanıldı. |
| Runyon'daki "maça valesi ve elma şırası" öğüdü | Bellekten. |
| İyi bar bahsinin yazılı ölçütleri (Wiseman, Brushwood, R. Paul Wilson) | Kaynak açılamadı; B6'daki dört ölçüt çıkarım. |
| Titanic Thompson anekdotları | Arama özetinden; biyografi okunmadı. |
| 2024–2026 kısa video bilmece formatlarının paylaşım verisi ve sıralaması | Veri veren kaynak yok. |
| Xu Ermu rakamları | Tek kaynak (konuk yazar); bağımsız doğrulanmadı. |
| Japonya'da ウミガメ ve 意味怖'nin kısa video yayılımı | Kaynak bulunamadı. |
| C bölümündeki bütün "yıpranma" değerleri ve "taşıyıcı" önerileri | Tahmin ve çıkarım; Türkçe bilinirlik araması yapılmadı. |

---

## Kaynaklar

**Japonya**
- https://ja.wikipedia.org/wiki/頭の体操
- https://books.kobunsha.com/book/b10125804.html
- https://posfie.com/@blackstaragent/p/Gx0iVKo
- https://note.com/hisatune/n/nb40ded69d1f4
- https://zutto-issyo0907.com/5681/ · https://zutto-issyo0907.com/2126/
- https://www.gamebusiness.jp/article/2026/11/03/28534.html
- https://www.gameinformer.com/b/news/archive/2010/09/24/figuring-out-professor-layton-s-tricks.aspx
- https://www.nintendo.co.jp/3ds/interview/creators/vol23/index3.html
- https://late-late.jp/rule/guide_making · https://late-late.jp/rule/guide_elements · https://late-late.jp/rule/guide_badexamples · https://late-late.jp/rule/guide_improvement · https://late-late.jp/rule/glossary
- https://note.com/yubais/n/n07425508aeb6 (柞刈湯葉)
- https://note.com/tinner/n/n29738309b4cd
- https://note.com/suekai0217/n/n35128e606a9b (しゅへ)
- https://nazo-topia.com/technique/umigame-no-soup-howto
- https://setuyaku-up.com/mystery-umigame-create/
- https://ja.wikipedia.org/wiki/脳内エステ_IQサプリ
- https://kodomoe.net/serial/interview/41816/

**Çin**
- https://zh.wikipedia.org/wiki/情境猜謎
- https://pd.qq.com/g/d1416907e3/post/B_3584ae644da80c001441152191299047590X60
- https://www.taptap.cn/moment/165065283906569489
- https://www.lanjinger.com/d/1753794716353416419

**Kore**
- https://ko.wikipedia.org/wiki/문제적_남자
- https://edaily.co.kr/News/Read?mediaCodeNo=258&newsId=01115206612685328
- https://www.spotvnews.co.kr/news/articleView.html?idxno=112366
- https://gall.dcinside.com/mgallery/board/view/?id=turtlesoup&no=1379

**Rusya**
- https://un-sci.com/ru/2021/06/17/matematik-boris-kordemskij-o-smekalke/
- https://ru.wikipedia.org/wiki/Данетки
- https://old.computerra.ru/193915/ (Knop, "Данетки-3")
- https://chgk.online/questions_rules.html
- https://www.brainium.club/how_to_write_qs_by_adruz/
- https://chgk-library.narod.ru/zharkov.html
- https://naked-science.ru/article/column/pobedit-v-chto-gde-kogda

**İngilizce**
- https://rosetta.to/u/ted/talks-scott-kim-takes-apart-the-art-of-puzzles
- https://ar5iv.arxiv.org/html/1605.02232 · https://blog.tanyakhovanova.com/2022/07/thinking-inside-and-outside-the-box/
- https://en.wikipedia.org/wiki/Bar_bet
- https://www.artofmanliness.com/living/games-tricks/bar-tricks/

**Yalnız arama özetinden kullanılanlar (sayfa açılmadı):** Danesi, *The Puzzle Instinct* (iupress.org); Zeitz (jrmf.org); Winkler incelemeleri (old.maa.org); Nintendo Life, Kotaku, Siliconera (Layton); thetv.jp (Matsumaru); Zhihu, 9game, Bilibili, The Paper, V2EX (海龟汤); namu.wiki, pinpointnews, yugacrew (Kore); infourok, teenslang, vk.ru (Rusya); todayifoundout, cardplayer (Thompson); TV Tropes ve bilmece siteleri (kısa video).
