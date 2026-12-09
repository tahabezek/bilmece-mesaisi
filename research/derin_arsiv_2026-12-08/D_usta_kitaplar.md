# D: usta bulmaca kitapları ve tasarımcılar (8 Ara 2026)

**Bölge:** Winkler (Connoisseur's, Mind-Benders, 2021 baskısı ve "Seven Puzzles" yazısı), Gardner'ın az bilinen köşeleri, Shasha, Sloane ve MacHale, Stewart, Summers, Phillips, Hamilton, Berloquin, Spektrum, Le Monde.

**Arşiv taraması:** Brief'teki altı dosyanın hepsi tarandı: `veri.json` (1–164), `dunya_en_iyiler_1/2/3`, `dunya_secme_bilmeceler.md` ve `bilmece_derin_arastirma.md`. Ek olarak `kapsamli_denetim_2026-12-06/envanter.json` ve `derin_uretim`, `buyuk_liste`, `ozgun` klasörlerinde anahtar sözcük araması yapıldı. Aşağıdaki adayların mekanizması bu kayıtların hiçbirinde yok. Yakın düşen kayıtlar her adayın "Arşiv kontrolü" satırında yazıyor.

**Genel gözlem:** Winkler'in en güzel soruları kanalda zaten tükenmiş. Lamba–sayıcı (157), kilitli kutu (30, 155), saklambaç paritesi (159), karıncalar (139), bulaşıcı tahta ("Esneyen toplantı"), hileli para (42), aslanlar (137) ve Fitch Cheney kart hilesi (`derin_uretim` strateji adayları) arşivde. Kalan iyi malzeme Winkler'in çizgisindeki "bilinmeyen başlangıç / iletişimsiz koordinasyon" sorularında. Bunlar Gardner'ın 1979 köşesinde, bulmaca dergilerinde ve mülakat geleneğinde dağınık duruyor.

---

## 1. Rozetli sıra

- **Kaynak:** Şapka ailesinin az bilinen "sıraya diz" üyesi. Make dergisinin "Aha! Puzzle This" dizisinde "Point of Gnome Return" adıyla geçiyor (https://makezine.com/aha/). Büyücü ve cüceler sürümü: https://planetroast-com.pages.dev/uncle-grahams-wizard-dwarf-hat-riddle . Winkler'in hat derlemesine de atfediliyor, ama kitapta geçtiği **doğrulanamadı**.
- **Bulmaca:** Bayram sabahı Hikmet Bey bir oyun kurar. Çalışanlar koridora tek tek alınır. Kerem her gelenin başına kırmızı ya da beyaz bir kâğıt külah takar. Kimse kendi külahını göremez. Ayna yok; konuşmak, işaret etmek ve dokunmak yasak. İçeri giren kişi sıradakilerin külahlarını görür ve sıranın istediği yerine girer: başa, sona ya da herhangi iki kişinin arasına. Son kişi de girdiğinde kırmızılar bir uçta, beyazlar öbür uçta toplanmış olmalı; arada tek bir karışıklık bile olmamalı. Önceden bir kez plan yapabiliyorlar. Plan ne?
- **Cevap:** Sırada iki renk de varsa, gelen kişi kırmızıyla beyazın birleştiği yere, son kırmızı ile ilk beyazın arasına girer. Sırada tek renk varsa (ya da sıra boşsa) sıranın sonuna geçer.
- **İspat:** Kural sıranın "bir blok kırmızı, bir blok beyaz" düzenini hiç bozmaz. Sınıra giren kişi kırmızıysa kırmızı bloğun ucuna, beyazsa beyaz bloğun başına eklenmiş olur; iki durumda da düzen korunur. Sıra tek renkliyken sona giren kişi ya o rengin bloğunu uzatır ya da yeni rengin ilk bloğunu açar. Kimse kendi rengini hiçbir zaman öğrenmez, öğrenmesi de gerekmez.
- **Neden zor:** Akıl hemen "kendi rengimi nasıl öğrenirim" sorusuna kayıyor: parite, sayma, ilk gelenin feda edilmesi (şapka klasiklerinin alışkanlığı). Aha, rengi bilmenin gereksiz olduğunu görmekte: sınıra duran kişi hangi renk olursa olsun doğru taraftadır.
- **Bilinirlik:** 1/5. Türkçe aramada karşılığı çıkmadı.
- **Arşiv kontrolü:** Şapka ailesinin arşivdeki üyeleri (15 Yaka kartları, 44 Şerbetli yüzler, D25 İki rozet, D26 Ya hepsi ya hiçbiri, D27 Üç bere) hep "kendi rengini tahmin et" sorusu. Burada tahmin yok; bir değişmez korunuyor. Mekanizma farklı.
- **Zorluk:** 8. Görselliği çok güçlü: sıra her girişte büyüyor, sınır hep tek yerde kalıyor.

## 2. Döner tepsideki dört bardak

- **Kaynak:** Martin Gardner, *Scientific American*, "Mathematical Games", Şubat 1979: "kör barmen" problemi. Özet: https://en.wikipedia.org/wiki/Four_glasses_puzzle . IBM Ponder This, Temmuz 2004: https://research.ibm.com/haifa/ponderthis/challenges/July2004.html
- **Bulmaca:** Kerem, Necmi'nin gözlerini bağladı. Döner servis tepsisinin dört köşesinde dört çay bardağı var; bazıları ağzı yukarı, bazıları ağzı aşağı. Necmi her turda iki bardağı seçip yoklayabilir ve istediğini çevirebilir. Seçtiği bardaklar yan yana da olabilir, çapraz da. Tur bitince Kerem tepsiyi rastgele döndürür, Necmi hangi köşenin hangisi olduğunu kaybeder. Dört bardak aynı yöne baktığı anda Defne zili çalar. Necmi zili en geç kaçıncı turda kesin çaldırır, nasıl?
- **Cevap:** En geç 5. turda:
  1. Çapraz iki bardağı ağzı yukarı yap.
  2. Yan yana iki bardağı ağzı yukarı yap. Zil çalmadıysa artık yalnız bir bardak ters.
  3. Çapraz iki bardağı yokla. Biri tersse düzelt; zil çalar. İkisi de düzse birini ters çevir. Şimdi iki bardak ters ve bunlar yan yana, çünkü ilk ters bardak bu çaprazın dışındaydı.
  4. Yan yana iki bardağı ikisini birden çevir. Seçtiğin ikili aynı yöndeyse zil çalar. Değilse ters bardaklar artık çapraz durur.
  5. Çapraz iki bardağı çevir. Zil çalar.
- **Neden zor:** İlk akla gelen "yokla, ters olanı düzelt" yaklaşımı tepsi döndüğü için sonsuza kadar sürebilir. Aha şu: Necmi bardakları değil, **düzenin biçimini** (kaç tane ters, yan yana mı çapraz mı) adım adım daraltıyor. Döndürme bu biçimi değiştiremiyor.
- **Bilinirlik:** 1/5. İngilizcede biliniyor (Wikipedia, GeeksforGeeks, Gizmodo); Türkçe aramada çıkmadı.
- **Arşiv kontrolü:** 47 "Kerem'in bardakları" da dört bardaklı bir tepsi, ama orada mesele bir bardağı çevirerek bilgi şifrelemek (şeytanın satranç tahtası). Burada bilinmeyen başlangıç, düşman döndürme ve biçim indirgeme var. Yüzey benzerliği yüzünden iki bölüm aynı ay yayınlanmamalı. Hatta tepsi yerine döner pasta standı ya da lokum tabağı kullanılabilir.
- **Zorluk:** 9. Cevap beş adım; anlatımı 45 sn'ye sığdırmak zor, cevapsız formata uygun.

## 3. Halka handaki odalar

- **Kaynak:** "Dairesel tren" bulmacası. Rus mülakat geleneğinde biliniyor ("поезд с лампочками"). FiveThirtyEight Riddler: https://fivethirtyeight.com/features/how-many-cars-are-on-this-circular-train ve çözüm https://fivethirtyeight.com/features/organize-some-debates-maximize-the-shade . Analiz: https://math.uchicago.edu/~timblack/blog/train.html . Usta kitabı kaynağı **doğrulanamadı**.
- **Bulmaca:** Necmi, avlusunu bir halka gibi çevreleyen eski bir hana kapatıldı. Odalar tıpatıp aynı. Her oda yalnızca iki yanındaki odaya açılıyor; kapı kapı yürüyen başladığı odaya geri döner. Avluya çıkılmıyor, pencere yok. Her odada bir lamba ve anahtarı var. Lambaların kimi açık, kimi kapalı; hangisinin nasıl olduğunu bilmiyor. Necmi'nin üstünde hiçbir şey yok: tebeşir yok, iz bırakamıyor, eşya taşıyamıyor. Tek yapabildiği yürümek ve lamba yakıp söndürmek. Handa kaç oda olduğunu kesin nasıl öğrenir?
- **Cevap:** Necmi kendi odasının lambasını yakar ve hep aynı yöne yürür. Yanan bir lamba görünce onu söndürür, kaç oda yürüdüyse o kadar geri döner ve başladığı odaya bakar. Oradaki lamba hâlâ yanıyorsa yeniden ileri yürür ve bir sonraki yanan lambayı arar. Geri döndüğünde kendi lambasını sönük bulursa, son söndürdüğü lamba kendi lambasıdır; oda sayısı da o seferki adım sayısıdır.
- **İspat:** Lambaları yalnızca Necmi değiştiriyor ve başlangıç odasının lambasını kendisi yaktı. Bu lamba, Necmi onu turu tamamlayıp ileriden gelerek söndürene kadar yanık kalır. Geri dönüp sönük bulması ancak az önce söndürdüğü odanın başlangıç odası olmasıyla mümkün. Ondan önceki her "hâlâ yanıyor" kontrolü, söndürülen odanın başka bir oda olduğunu kanıtlar.
- **Neden zor:** İlk akla gelen "bir lambayı işaret yap, dönünce tanırım" düşüncesi çöküyor: yolda karşılaşılan yanık bir lamba onun mu, başka bir oda mı, bilinemez. Aha, işareti **sınamak** için onu uzaktan değiştirmek: "Söndürdüğüm şey benim işaretim miydi?" sorusunu geri dönüp sormak.
- **Bilinirlik:** 1/5.
- **Arşiv kontrolü:** 157 Çay ocağının lambası (sayıcı ile sinyal biriktirme) ve 55 İskele lambaları (parite) lamba kullanıyor, ama mekanizmaları farklı. Burada tek kişi var, mekân kendine dönüyor ve işaret uzaktan değiştirilerek sınanıyor. Odalar arası yürüyüş 159 Saklambaç'ı andırıyor, mekanizma yine ayrı.
- **Zorluk:** 8–9. Risk: "duvara tırnakla çizerim" türü itirazlar. Kurguda "taş duvar, üstünde bir şey yok" denerek kapatılmalı.

## 4. Kâğıtsız sayım

- **Kaynak:** Boyer ve Moore, "MJRTY: A Fast Majority Vote Algorithm" (1981; yazarın sayfası: https://www.cs.utexas.edu/~moore/best-ideas/mjrty/). Usta bulmaca kitaplarında bulmaca olarak geçtiği **doğrulanamadı**.
- **Bulmaca:** Mahallede muhtar seçimi var. Oy pusulaları sandıktan tek tek çıkarılıp bir kez yüksek sesle okunuyor; geri dönmek yok. Necmi'nin elinde kâğıt kalem yok. Aklında aynı anda yalnızca **bir isim ve bir sayı** tutabiliyor. Adaylardan birinin oyların yarısından fazlasını aldığı kesin, ama kim olduğu bilinmiyor; aday sayısı da belli değil. Sayım bittiğinde Necmi kazananı kesin nasıl söyler?
- **Cevap:** Aklında bir "aday" ve bir "puan" tutar. Puan sıfırken okunan ismi aday yapar, puanı 1'e çıkarır. Okunan isim aday ise puanı bir artırır, başka bir isimse bir azaltır. Sayım bitince aklındaki isim kazanandır.
- **İspat:** Her azaltma, adayın bir oyunu farklı bir isme verilmiş bir oyla "eşleyip birlikte siler". Her silinen çiftte iki farklı isim olduğu için kazananın oyu her çiftte en fazla bir tane olabilir. Kazananın oyları toplamın yarısından fazla olduğundan hepsi çiftlerle silinemez. Sonda ayakta kalan isim ondan başkası olamaz.
- **Neden zor:** Herkes her adayı ayrı saymak zorunda olduğunu düşünüyor ("bir isim, bir sayı yetmez"). Aha, saymak yerine **farklı iki oyu birbirine götürtmek**. Bunun doğru çalıştığını görmek de ikinci bir sıçrama istiyor.
- **Bilinirlik:** 1/5. Yazılımcılar bilir, bilmece olarak Türkçede yok.
- **Arşiv kontrolü:** 40 Tavla turnuvası ("her maç bir kişi eler") bir eleme sayma sorusu; bu ise algoritma tasarımı. Arşivdeki "salt çoğunluk" geçen kayıtlar başka konular. Mekanizma yok.
- **Zorluk:** 8. Not: "bir sayı" tutmak hesap değil, bir çetele. Yine de kural 3 açısından sınırda sayılabilir; editör kararı.

## 5. İki robot süpürge

- **Kaynak:** "Paraşütle inen iki robot" mülakat klasiği (Wu's Riddles, Puzzling SE ve mülakat derlemeleri). Bir usta kitabındaki ilk kaynağı **doğrulanamadı**.
- **Bulmaca:** Otelin çok uzun, düz bir koridorunda iki aynı model robot süpürge var. Aralarındaki uzaklık bilinmiyor ve birbirlerini göremiyorlar. Hangisinin solda olduğunu da kimse bilmiyor. Her robot şarj istasyonunu başladığı yere bırakıyor. Robotlar yalnızca dört komut anlıyor: bir adım sağa, bir adım sola, bekle, "bir istasyonun üstündeysen şu satıra atla". İkisine **aynı** program yüklenecek ve aynı anda başlayacaklar. Birbirlerine kesin çarpmalarını sağlayan program ne?
- **Cevap:** İkisi de yavaş yavaş sağa ilerler: sağ, sol, sağ; her üç adımda net bir adım. Bunu bir istasyona rastlayana kadar sürdürürler. Başka bir istasyon bulan robot hızlı moda geçer ve her adımda sağa gider.
- **İspat:** Soldaki robot sağa giderken eninde sonunda öbürünün istasyonuna basar ve hızlanır. Sağdaki robot hiçbir istasyon bulamaz, çünkü öbür istasyon arkasında kalıyor; hep yavaş kalır. Hızlı olan, yavaş olanı kesin yakalar.
- **Neden zor:** Simetri imkânsızlık gibi görünüyor: "Aynı programla iki robot hep aynı şeyi yapar, aradaki mesafe hiç değişmez." Aha, simetriyi bozan tek şeyin dünyada bırakılan iz (istasyon) olduğunu görmek ve onu bir hız farkına çevirmek.
- **Bilinirlik:** 1–2/5. Yazılım mülakatı bilen azınlık tanır.
- **Arşiv kontrolü:** 139 karıncalar ve 75 köprüdeki tren hareket soruları, ama mekanizmaları farklı. Arşivde simetri bozan iz mekanizması yok.
- **Zorluk:** 9. Risk: komut listesi bir programlama dili gibi duruyor. İnsan durumu değil; 80 kelimeye sığması zor. Listede 5. sırada.

---

## Elendi

| Aday | Kaynak | Neden atıldı |
|---|---|---|
| Sallanan masa (dört ayaklı masayı yerinde döndür, mutlaka oturur) | Gardner; Winkler'in çizgisi | Ara değer mekanizması arşivde: Kerem'in iki günü (32), Dedenin tespihi, İki lahmacun. Ayrıca `aday_havuzu_acik2` içinde zaten var. |
| Peynir küpünü yiyen fare (3×3×3, köşeden merkeze) | Gardner | Satranç tahtası boyaması; 39 Kolonlu oda ile aynı mekanizma. |
| Bukalemunlar (renk karşılaşmaları, hepsi aynı renk olabilir mi) | Winkler, Connoisseur's | Mod 3 sayımı gerekiyor (kural 3). Değişmez ailesi 43 Lokum kutusu ve 55 İskele lambaları ile dolu. |
| "On beş" oyunu = XOX (sihirli kare) | Gardner | Toplam hesabına dayanıyor. Ayrıca envanterde "sihirli kare/XOX" kayıtları var. |
| Ünlü misafir (herkesin tanıdığı, kimseyi tanımayan; her soru bir kişiyi eler) | Bilgisayar bilimi klasiği; bulmaca derlemeleri | Aha "her soru tam bir kişiyi eler", 40 Tavla turnuvasının mekanizmasıyla aynı. Zorluk 6–7. |
| Winkler, "Seven Puzzles You Think You Must Not Have Heard Correctly" (2006) | https://math.dartmouth.edu/~pw/solutions.pdf | Names in Boxes olasılık hesabı (kural 3). Love in Kleptopia arşivde (30). Wimbledon sorusu tenis sayım bilgisi istiyor (kural 2). Random Native, yol ayrımı/yalancı ailesine giriyor (152, 162). |
| Sloane ve MacHale yanal düşünme | *Lateral Thinking Puzzlers* dizisi | Şartları sıkı olanların hepsi Türkçede bayat (asansör, hıçkırık, Monopoly, kör adamın hapları; `usta_seti.md` ve `derin_8` listelerinde). Kalanlar keyfî cevaplı. |
| Phillips (Caliban), Summers, Le Monde "Affaire de logique", Spektrum "Rätsel" | — | Izgaralı öncül mantığı ya da sayısal sorular; kâğıtla mekanikleşiyor (kural 1). Önceki kolların bulgusunu doğruluyor. |

## Sıralama

1. **Rozetli sıra**: en temiz aha, en kolay anlatım, sıfır hesap.
2. **Döner tepsideki dört bardak**: en derin ve en "kafanın etini yiyen" soru, ama cevabı uzun.
3. **Halka handaki odalar**: bilinmeyen başlangıç ve tek kişilik strateji; Necmi'ye çok uygun bir sahne.
4. **Kâğıtsız sayım**: Türk gündelik hayatına en doğal oturan soru (muhtar seçimi), ama kural 3 açısından sınırda.
5. **İki robot süpürge**: zor ve güzel, ama anlatım riski var.
