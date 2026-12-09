# A: Rus ve Doğu Avrupa geleneği (8 Ara 2026)

**Taranan arşiv:** `stok_paneli/veri.json` (121 kayıt), `dunya_en_iyiler_1/2/3`, `dunya_en_iyiler_SECME.md`, `dunya_secme_bilmeceler.md`, `bilmece_derin_arastirma.md`. Adaylar ayrıca bütün `research/` klasöründe anahtar kelimeyle arandı (`buyuk_liste_2026-12-02`, `kapsamli_denetim_2026-12-06`, `derin_uretim_2026-12-05`, `aday_havuzu_*`). Arşivde mekanizması bulunan adaylar "Elenenler" bölümünde.

**Kaynak notu:** Rusça kaynaklar (tproger, Habr, MЦНМО, NRICH, Kvant aynası) arandı. Kvant aynası (brain-kvant.pages.dev) bağlantıyı reddetti. Kaynağı tam doğrulanamayan maddeler kendi yerinde belirtildi.

---

## 1. Halka tren · zorluk 9

- **Kaynak:** Rus mülakat ve olimpiyat folkloru ("бесконечный поезд" ya da "поезд, замкнутый в кольцо"). https://tproger.ru/problems/endless-train, ayrıca https://habr.com/en/posts/968662 ve https://qna.habr.com/q/18128.
- **Bulmaca (taslak):** Necmi uyandığında kendini halka hâlinde dönen bir lunapark treninde bulur. Trenin ucu yoktur; son vagon ilkine bağlıdır. Vagonlar tıpatıp aynıdır ve dışarısı görünmez. Necmi vagonlara iz bırakamaz, hiçbir şey koyamaz, bir şey de alamaz. Her vagonda bir lamba ve onun düğmesi var. Lambaların başta hangilerinin yanık olduğu bilinmez. Necmi vagonlar arasında istediği kadar yürüyebilir. Hikmet Bey'in sorusu: "Trende kaç vagon var? Kesin nasıl bulursun?"
- **Cevap:**
  1. Kendi vagonunun lambasını yak.
  2. Bir yöne yürü ve yanık bir lamba görene kadar vagonları say (k).
  3. O lambayı söndür, k vagon geri yürüyüp kendi vagonuna dön.
  4. Kendi lamban hâlâ yanıyorsa 2. adımdan tekrarla. Sönmüşse az önce söndürdüğün lamba seninkiydi, yani tam bir tur atmışsın: vagon sayısı k'dır.
- **Neden doğru:** Kendi lambandan önce yanık başka bir lamba varsa onu bulup söndürürsün ve senin lamban yanık kalır. Her turda yanık lamba sayısı bir azalır, yani iş sonlu sürede biter. Aradaki bütün lambalar söndüğünde ilk rastladığın yanık lamba seninkidir ve o an k tam olarak vagon sayısıdır.
- **Neden zor:** İlk akla gelen "lambayı yakıp yürü, yanık gördüğün yerde dur". Yolda başka bir yanık lamba çıkabileceği için bu tutmaz. Herkes "işaret koyalım" der ve işaretin kendisinin belirsiz olduğu anlaşılınca takılır. Aha anı iki tane: kendi lambanı "ev" yapmak ve her seferinde geri dönüp onu kontrol etmek.
- **Bilinirlik:** 1. Türkçede rastlanmadı; Rus IT mülakatlarında bilinir.
- **Arşiv kontrolü:** En yakın kayıt "Çay ocağının lambası" (100 mahkûm ve sayıcı ailesi). O soruda başlangıcı bilinmeyen tek bir lamba var ve sayım rastgele ziyaretlerle yapılıyor. Burada mekanizma farklı: yürüyerek sınama, söndürerek temizleme ve "ev"e dönüp bakma. Kullanıcının örnek gösterdiği "başlangıç durumu bilinmeyen lamba" zevkine tam oturuyor.
- **Zayıf yan:** "Neden bir şey bırakamıyor?" itirazı kurguyla kapatılmalı (ör. kondüktör her şeyi topluyor). "Vagonda koltuk numarası var" kapısı da kapatılmalı.

## 2. Kar topu meydanı · zorluk 8

- **Kaynak:** "Odd pie fight" (Carver, 1964). Rus kurs kitaplarında "15 gezegen ve astronomlar" sürümüyle geçiyor: https://old.mccme.ru/circles/mccme/2020/6/6-7_25.pdf. İngilizce: NRICH "Water Pistols", https://nrich.maths.org/2337.
- **Bulmaca (taslak):** Köy meydanında 7 çocuk kar topu oynuyor, herkes yerinde duruyor. Hiçbir iki çocuk arası mesafe bir başka iki çocuk arası mesafeyle aynı değil. Hikmet dedenin düdüğüyle her çocuk tek bir kar topunu kendine en yakın çocuğa atıyor ve hepsi isabet ediyor. Dede iddia ediyor: "Nasıl dizilirlerse dizilsinler, aralarından en az biri kupkuru kalır." Dede haklı mı? 8 çocuk olsaydı?
- **Cevap:** 7 çocukta dede haklı. 8 çocukta herkes ıslanabilir (dörder metre aralıklı, birbirinden çok uzak dört ikili gibi).
- **Kısa ispat:** Birbirine en yakın iki çocuk (A ve B) birbirine atar.
  - Başka biri de A'ya ya da B'ye atmışsa 7 topun en az 3'ü A ile B'ye gitmiştir. Kalan 5 çocuğa en fazla 4 top düşer, biri kuru kalır.
  - Kimse A'ya ya da B'ye atmıyorsa bu ikisini oyundan çıkar. Kalan 5 kişi için aynı akıl yürütme geçerli, sonra 3, sonra 1 kişi kalır ve o bir kişi kurudur.
  - Tek sayıyı yapan şey şu: ikililer birbirini "yer", en sonda eşi olmayan biri artar.
- **Neden zor:** Sezgi şunu söyler: "Dizilişi uygun kurarsam herkesi ıslatırım" ve izleyici kafasında halkalar, zincirler kurar. Asıl fikir "en yakın ikili birbirine kilitlenir" ve bu fikir saklı. 7 ile 8 arasındaki fark şaşırtıcı.
- **Bilinirlik:** 1.
- **Arşiv kontrolü:** "Son Vapur 2: Tanıdık sayısı" ve "Bayramlaşma" el sıkışma paritesine dayanıyor. Burada parite eşleşmeden geliyor, sayma yok. Arşivde benzer bir kayıt bulunamadı.
- **Not:** Çizgi animasyon için çok uygun: oklar, uçan toplar, kuru kalan tek çocuk.

## 3. Külahlı çocuklar sıraya giriyor · zorluk 8

- **Kaynak:** "Sorting hats" bulmacası, https://sigh.github.io/puzzles/sorting-hats. Benzerleri Berkeley Math Circle'ın şapka derslerinde var. Rusça "мудрецы" kaynağı **doğrulanamadı**; MGU Malıy Mehmat'ın şapka setlerinde de yok.
- **Bulmaca (taslak):** Bayram şenliğinde 12 çocuk tek tek bahçeye çıkarılıyor. Kapıda her birinin başına kırmızı ya da mavi bir külah takılıyor. Kimse kendi külahını göremiyor, ayna yok, konuşmak ve işaretleşmek yasak. Bahçeye çıkan her çocuk duvar dibindeki sıranın istediği yerine girebiliyor, başka hiçbir şey yapamıyor. Fotoğrafçı Hikmet Bey'in şartı: en sonunda bütün kırmızılar bir yanda, bütün maviler öbür yanda olmalı. Çocuklar önceden bir plan yapabilir. Nasıl?
- **Cevap:** Her yeni çocuk sırada kırmızının bittiği, mavinin başladığı yere, yani iki rengin sınırına girer. Sıra tek renkse en uca geçer.
- **Neden doğru:** Sıra her an düzgün (önce kırmızılar, sonra maviler) kalır. Yeni gelen sınıra girdiğinde külahı hangi renk olursa olsun kendi grubunun ucuna eklenmiş olur. Kendi rengini bilmesine gerek kalmaz.
- **Neden zor:** İzleyici "kendi rengini öğrenmenin" yolunu arar: parite, sayma, ilk girenin işaretleşmesi gibi. Aha anı rengi hiç öğrenmeye gerek olmaması. Şapka ailesinin bütün klasik sorularında amaç rengi tahmin etmek olduğu için bu yön ters ve saklı.
- **Bilinirlik:** 1.
- **Arşiv kontrolü:** "Yaka kartları", "İki rozet", "Ya hepsi ya hiçbiri", "Üç bere", "Şerbetli yüzler" ve elenen "Şapka sırası (100 şapka)" kayıtlarının hepsi rengi tahmin etme sorusu. Burada tahmin yok; strateji, yer seçerek sıralamayı korumak. Mekanizma farklı.
- **Zayıf yan:** Bir izleyici "zaten kolay" diyebilir. Zorluk, plan yapılırken kimsenin kendi rengini bilmemesinden geliyor; kurguda bu açıkça söylenmeli.

## 4. Kaplumbağayı izleyen torunlar · zorluk 8

- **Kaynak:** Kvant Zadaçnik M117, N. N. Konstantinov ("улитка и наблюдатели"). Ayna adresi: https://brain-kvant.pages.dev/117/. Sayfa bu oturumda **açılamadı**; arama özetine göre aynı düzenek orada. Sayıların aslı bellekten: 6 dakikada en çok 10 m, en az 4 m. Aşağıdaki cevap kendi kurgumla ayrıca doğrulandı.
- **Bulmaca (taslak):** Necmi'nin kaplumbağası bahçede 6 dakika boyunca hiç geri gitmeden yürüdü; bazen durdu, bazen hızlandı. Torunlar nöbetleşe izledi. Her torun tam 1 dakika izledi ve her biri "Benim izlediğim dakikada tam 1 metre gitti" dedi. 6 dakika boyunca her an en az bir torun izliyordu. Necmi: "Demek ki tam 6 metre gitti." Defne: "Daha fazla da gitmiş olabilir." Kim haklı?
- **Cevap:** Defne. Kaplumbağa 6 metreden fazla, örneğin 8 metre gitmiş olabilir.
- **Kanıt (kurgu):** Her 1,5 dakikalık dilimde iki torun var: biri 0–1. dakikayı, öbürü 0,5–1,5. dakikayı izliyor. Kaplumbağa ilk yarım dakikada 1 m yürüyor (yalnız birinci torun izliyor). Ortadaki yarım dakikada duruyor (ikisi de izliyor). Son yarım dakikada 1 m daha yürüyor (yalnız ikinci torun izliyor). Her torun kendi dakikasında tam 1 m görür. Her dilim 2 m eder ve 4 dilim 6 dakikada 8 m yapar. Literatürdeki üst sınır 10 m; ama cevap için 6'yı aşmak yeterli.
- **Neden zor:** "Her an biri izliyor, her dakika 1 m, o hâlde 6 m" çıkarımı çok güçlü. Fikir şu: izleyiciler üst üste binince kaplumbağa durur, tek kişi izlerken yürür. Kâğıtla hesap yapılmaz; zaman çizelgesi kafada canlanmalı.
- **Bilinirlik:** 1.
- **Arşiv kontrolü:** Kordemsky'nin kuyudaki salyangozu (tüketildi) farklı. "Kerem'in iki günü" ve "Çevre yolunda benzin" süreklilik sorusu. Arşivde örtüşen izleme sorusu yok.
- **Zayıf yan:** "Kaç metre?" diye sorulursa matematik problemine kayar. Soru "6'dan fazla olabilir mi?" ya da "Necmi haklı mı?" diye sorulmalı. Sayı yalnız ispat için kullanılır.

## 5. Sisteki ikizler · zorluk 8

- **Kaynak:** Klasik programcı mülakat sorusu "two robots with parachutes on a line". Rusça tartışması: https://qna.habr.com/q/728475 (yorumlarda İngilizce adıyla anılıyor). Asteroit ve kara taş sürümü: https://thecode.media/stark/. Paraşüt izinin olduğu sürüm Rus kaynağında tam metin olarak **doğrulanamadı**.
- **Bulmaca (taslak):** Kerem ile ikizi Kaan yoğun siste upuzun, dümdüz bir sahil yolunun bilinmeyen iki noktasında bırakılıyor. Birbirlerini göremiyor, duyamıyorlar ve kimin solda, kimin sağda olduğunu bilmiyorlar. İkisi de denize dönük duruyor. Saatleri yok; ancak adım sayabiliyorlar. Bırakıldıkları yere ikisi de sırt çantasını koyuyor. Babaları ikisine harfiyen aynı talimatı vermiş ve ikizler talimatı birebir uyguluyor; kimse "sen sola, o sağa" diye ayrı rol alamıyor. Talimat ne olmalı ki kesin buluşsunlar?
- **Cevap:** "Sola doğru ağır ağır yürü (bir adım at, bir adım bekle). Yolda kendi çantan olmayan bir çanta görürsen beklemeyi bırak, durmadan yürü."
- **Neden doğru:** İkisi de aynı yöne aynı hızla gidiyor, yani aradaki mesafe sabit. Sağdaki ikiz bir gün soldakinin çantasına ulaşır, çünkü soldaki oradan ayrılırken arkada bıraktı. O andan sonra sağdaki iki kat hızla yürür ve önündekine yetişir. Soldaki ikiz hiçbir zaman yabancı çanta görmez, ağır yürümeye devam eder.
- **Neden zor:** Akla gelen ilk iki yol çöker. "Birbirinize doğru yürüyün" olmaz, çünkü kimse yönü bilmiyor. "Aynı yöne yürüyün" de olmaz, çünkü mesafe hiç kapanmaz. Aynı talimatın simetrisini bozan tek şey yerdeki çanta. Aha anı "yavaş başla, iz görünce hızlan".
- **Bilinirlik:** 1–2. Yazılımcılar arasında bilinir.
- **Arşiv kontrolü:** `B_strateji_hukum.md` #25 "Konuşmadan buluşmak (odak noktası)" ortak bir buluşma noktası seçmeye dayanıyor. Buradaki mekanizma farklı: aynı plan, simetri kırma ve hız farkı.
- **Zayıf yan:** İnsan kurgusunda "bağırırlar" ve "telefon" kapıları kapatılmalı (sis, uğultu, telefon yok). Ayrıca "denize dönük" şartı söylenmezse "sol" iki ikiz için aynı yön olmaz.

## 6. Sonsuz sahildeki kaçak (sınırda) · zorluk 10

- **Kaynak:** Rus olimpiyat ve kurs klasiği "поймать шпиона на прямой", İngilizcede "catching a spy". Kaynak **doğrulanamadı** (bellekten).
- **Bulmaca (taslak):** Sahil boyunca iki yöne sonsuza giden, numaralı şemsiyeler var. Kerem bir şemsiyenin altında saklanıyor, hangisi olduğu bilinmiyor. Her dakika hep aynı sayıda şemsiye kayıyor: sağa ya da sola, 0, 3, 17, kaç olduğu bilinmiyor. Defne her dakika tek bir şemsiyenin altına bakabiliyor. Defne Kerem'i kesin bulabilir mi?
- **Cevap:** Evet. Olası her "(başlangıç şemsiyesi, adım sayısı)" ikilisi tek bir uzun listeye dizilir: (0,0), (1,0), (0,1), (−1,0) ve benzerleri, sarmal gibi sayılarak. Defne t. dakikada listenin t. ikilisini doğru varsayar ve o ikilinin göstereceği şemsiyeye bakar. Gerçek ikili listenin bir yerindedir, o dakika gelince Defne tam Kerem'in altında olduğu şemsiyeye bakar.
- **Neden zor:** "Sonsuz ve hızı bilinmiyor, imkânsız" sezgisi çok güçlü. Aha anı Kerem'i değil, hipotezleri kovalamak.
- **Bilinirlik:** 1.
- **Arşiv kontrolü:** "Saklambaç" (5 oda, parite) ve "Şalter" ailesi ile ilgisi yok. Mekanizma hipotez numaralama.
- **Neden sınırda:** "Sonsuz sahil" gündelik değil ve cevap 45 saniyede anlatılması zor bir soyutlama. Kanıt doğru, ama izleyici tatmini riskli. Yedek olarak düşünülmeli.

---

## Elenenler

| Aday | Kaynak | Neden elendi |
|---|---|---|
| Acı köşeli çikolata (Chomp) ve çift hamleli satranç | problems.ru, Gale | Strateji çalma; arşivde "ilk oynayan kazanır mı" ailesi (033) gerekçesiyle iki kez elendi. |
| Kaşey'in on pınarı (zehir ve "panzehir") | MGU kurs setleri, Evdokimov | Çok Rus ve güzel, ama "kendi kuralıyla yenmek" ailesi (Uğursuz yüz, Kuyunun suyu) ve ölüm teması. Kurallar yapay, cevap "su ver" ile çabuk bulunuyor. |
| Altı kişilik dedikodu (8 telefon) | Macar: Hajnal–Milner–Szemerédi | Dört kişilik hâli "Bayram telefonları" olarak elenmiş. Mekanizma (2x2 kare çekirdeği) aynı ve aile WhatsApp grubu kapısı kapanmıyor. |
| Kolye ya da tespih bölüşme (iki kesik) | Rus olimpiyatları, Alon–West | Arşivde "Dedenin tespihi". |
| Turnuvada "herkesi listeleyen" kral | Landau, Kürschák türü | Arşivde B-074 olarak denetlenmiş. |
| Bukalemunlar (13-15-17) | Tüm-Rusya klasiği | Mod 3 hesabı; "Lokum kutusu" ve "Kalem kutusu" değişmez ailesi. |
| Beş muhtar, kilitli sandık (3'ü açsın, 2'si açamasın) | Rus kurs klasiği | Cevap C(5,2)=10 kombinasyon hesabına dayanıyor. |
| Askerler ve iki çocuğun kayığı | Kordemsky ve Perelman | Zorluk 6. Dört seferlik döngü çabuk görülüyor; kısıtlı geçiş ailesi zaten "Bayram sandalı". |
| 100 mahkûm ve 100 kutu (döngü stratejisi) | Rus mülakat folkloru, Veritasium | Cevap olasılık hesabı (~%31) ve Türkçede de dolaşıyor. |
| Fitch Cheney beş kart numarası | Kvant'ta da yayınlanmış | Saat yönü uzaklığı ve permütasyon kodlaması hesap istiyor; 45 saniyeye sığmıyor. |
| Döner tepside dört bardak | Gardner, Rusça sürümü de var | Arşivde `derin_uretim_2026-12-05` içinde. |

## Kısa sıralama

1. **Halka tren:** Başlangıç durumu bilinmeyen lambalarla kesin sayım. Kullanıcının sevdiği ailenin taze bir üyesi.
2. **Kar topu meydanı:** Tek sayıda çocukta biri mutlaka kuru kalır, çift sayıda kalmayabilir. Görsel ve tartışma çıkaran bir soru.
3. **Sisteki ikizler:** Aynı talimatla buluşmak. Sezginin iki kez çöktüğü güçlü bir aha anı var.
4. **Kaplumbağayı izleyen torunlar:** Ardından **Külahlı çocuklar**. "Kesin kaçak" bölümü yedekte.
