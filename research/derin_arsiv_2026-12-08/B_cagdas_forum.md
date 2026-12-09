# B: Çağdaş çevrim içi arşivler (8 Ara 2026)

## Nasıl çalıştım (dürüstlük notu)

- **Puzzling Stack Exchange:** API ile `strategy` (ilk 200), `logical-deduction`, `lateral-thinking`, `knights-and-knaves` (ilk 100'er) etiketlerinin en çok oy alan soruları listelendi. Yaklaşık 35 sorunun metni ve en çok oy alan cevapları okundu. Bütün adaylar buradan çıktı.
- **Futility Closet, Wikipedia:** Yalnızca 1 numaralı adayın kaynağını doğrulamak için kullanıldı.
- **Riddler, Jane Street, IBM Ponder This, Khovanova, Bellos:** Bu oturumda yeniden taranmadı. Önceki çağdaş kol (`dunya_en_iyiler_2_cagdas.md`) bu kaynakları tarayıp şunları not etmişti: Riddler kapandı, Guardian erişime kapalı, Ponder This hesap istiyor, Khovanova'nın sayfası bayat. Khovanova için yaptığım tek arama da sonuç vermedi. Bu bölgeden aday koymadım; kaynağı uydurmamak için böyle bıraktım.
- **Arşiv kontrolü:** Briefteki altı dosya okundu. Ek olarak `stok_paneli/veri.json` (164'e kadar), `devam_2026-12-06/onceki_mekanizma_haritasi.json`, `derin_uretim_2026-12-05/strateji_adaylar.json` ve `buyuk_liste_2026-12-02` tarandı. Bu dosyalar, 5 Aralık turunda üretilen ama SEÇME listesinde görünmeyen mekanizmaları da kapsıyor.
- **Türkçe bilinirlik:** Yalnızca 1 numaralı aday için Türkçe arama yapıldı. Ötekiler tahmindir.

---

## Seçilen 6 aday

### 1. Fal tepsisi
- **Kaynak:** "Four glasses puzzle" (blind bartender's problem). Martin Gardner, *Scientific American*, Şubat 1979. Futility Closet, "Table and Tumblers": https://www.futilitycloset.com/2011/12/01/table-and-tumblers/ · PSE 20817 "Four cups on a table": https://puzzling.stackexchange.com/q/20817 · https://en.wikipedia.org/wiki/Four_glasses_puzzle
- **Bulmaca (taslak):** Sevgi kahveden sonra fal bakacak. Kare biçimli döner tepsinin dört köşesinde birer fincan var: bazıları ağzı yukarı, bazıları ters kapanmış. Torunlar Necmi'nin gözünü bağladı. Her turda Necmi istediği iki fincanı elleyip yoklayabiliyor; dilerse birini, ikisini çevirir ya da hiçbirini çevirmez. Sonra torun tepsiyi rastgele döndürüyor. Dört fincan aynı yöne bakar bakmaz Sevgi "Tamam!" diyor. Necmi, şansa kalmadan, belli bir tur sayısında bitireceğini garanti edebilir mi? Nasıl?
- **Cevap:** Evet, en fazla 5 turda. Necmi'nin elinde tek bir seçim var: yokladığı iki fincan çapraz mı, yan yana mı?
  1. Çapraz iki fincanı yokla, ikisini de ağzı yukarı yap.
  2. Yan yana iki fincanı yokla, ikisini de ağzı yukarı yap. "Tamam" gelmediyse artık yalnız bir fincan ters.
  3. Çapraz ikiliyi yokla. Biri tersse düzelt, biter. İkisi de düzse birini ters çevir. Artık iki ters fincan yan yana duruyor.
  4. Yan yana ikiliyi yokla, ikisini de çevir. Aynı yöndeyseler biter. Farklıysalar artık tersler çaprazda kalır.
  5. Çapraz ikiliyi yokla, ikisini de çevir. Biter.
- **Neden doğru:** Tepsi dönse de çapraz iki fincan hep çapraz, yan yana iki fincan hep yan yana kalır. Necmi hangi fincanları tuttuğunu bilmez, ama hangi "biçimde" tuttuğunu bilir. Her adımda durumlar daralır: "3 düz 1 ters", sonra "2'ye 2 yan yana" ya da biter, sonra "2'ye 2 çapraz" ya da biter, sonra kesin biter. Plan Necmi'nin dört el yoklamasıyla elle denendi ve tutuyor (Gardner'ın bilinen 5 adımlı çözümü).
- **Neden zor:** İlk akla gelen, "hepsini düz yap, tekrar yokla" planıdır. Ama tepsi döndüğü için aynı fincanları tekrar tekrar ellemek mümkün ve plan şansa kalıyor. Aha anı, sorunun konumda değil biçimde (çapraz ya da yan yana) çözüldüğünü görmek.
- **Bilinirlik:** 1. Türkçe aramada karşılığı çıkmadı. İngilizcede bilinir, Gardner klasiği.
- **Arşiv kontrolü:** 011 "Ters dosya": karanlıkta çevirme var, ama mekanizma grup ayırma. 047 "Kerem'in bardakları": bardaklar var, ama mekanizma işaretle haberleşme. Döner masa ve "biçim değişmezi" arşivde yok (`bartender`, `dönen tepsi`, `four glasses` aramaları boş). `dunya_secme` 22'deki döner tepsi olasılık sorusu, yalnız yüzeyde benziyor.
- **Zorluk:** 9.
- **Not:** Video için çözüm uzun, 5 adım. Ama her adım fincan elleme olarak tek bir kareyle gösterilir. Kare 0 güçlü: gözü bağlı dede, dönen tepsi.

### 2. Bekçinin lambası
- **Kaynak:** PSE 10130, "Turn off all lights in a ring-shaped palace": https://puzzling.stackexchange.com/q/10130 (zor kardeşi PSE 59781 "Amnesiac in a ring shaped palace").
- **Bulmaca (taslak):** Necmi eski bir kervansarayda gece bekçiliğine başladı. Odalar avlunun çevresinde halka gibi diziliyor; her oda iki yanındakine kapıyla açılıyor. Odaların hepsi tıpatıp aynı ve kaç oda olduğunu kimse bilmiyor. Her odada bir lamba var, bazıları yanıyor. Hikmet Bey telefonda şöyle diyor: "Bütün lambaları söndür. Hepsinin söndüğünden kesin emin olunca beni ara. Bir lamba bile yanıyorsa işin biter." Odalara işaret, eşya ya da tebeşir bırakmak yasak. Lambaları dilediği gibi açıp kapatabilir. Necmi nasıl emin olur?
- **Cevap:** Necmi işaret olarak lambanın kendisini kullanır.
  - Başladığı odanın lambasını yakar.
  - Bir yöne yürür ve yanan ilk lambaya kadar odaları sayar. O lambayı söndürür.
  - Aynı sayıda oda geri dönerek başladığı odaya gelir.
  - Lamba hâlâ yanıyorsa aynı işi tekrarlar. Sönmüşse az önce söndürdüğü lamba kendi başlangıç lambasıydı. Demek ki yolda yanan başka lamba yoktu ve bütün lambalar sönük. Hikmet Bey'i arar.
- **Neden doğru:** Her turda yanan lamba sayısı bir azalır, bu yüzden iş biter. Başlangıç lambası ancak bütün halka dolaşılıp başka yanan lambaya rastlanmadığında söner.
- **Neden zor:** İlk akla gelen, "bir tur atıp hepsini söndüreyim". Ama başladığın yere döndüğünü bilemezsin, odalar aynı. "Ama işaret bırakmak yasak" cümlesi, lambanın kendisinin işaret olabileceğini gizliyor.
- **Bilinirlik:** 1–2 (tahmin).
- **Arşiv kontrolü:** 157 "Çay ocağının lambası" sayıcı kurgusu; mekanizması sinyal sayma, burada iz bırakıp geri dönerek doğrulama var. 055 "İskele lambaları" eşlik sorusu. 159 "Saklambaç" odalarda arama, ama mekanizma eşlik. Lamba yüzeyi 157'ye yakın olduğundan ikisi aynı haftaya konmamalı.
- **Zorluk:** 8.

### 3. Dondurma pusulası
- **Kaynak:** PSE 22784, "Three voting prisoners": https://puzzling.stackexchange.com/q/22784 (kabul edilen cevap, 172 oy).
- **Bulmaca (taslak):** Yaz tatili, köy. Necmi dede her akşam üç torunundan yalnız birini, kendi bildiği bir sırayla, gizlice bakkala dondurmaya götürüyor. Kimin gittiğini öbür ikisi bilmiyor ve torunlar bu konuda hiç konuşamıyor. Her akşam dönüşten sonra üçü de kutuya gizli bir pusula atıyor: ya "Hepimiz en az bir kez gittik" ya "Daha bilmiyorum". En az ikisi "Hepimiz" yazarsa dede kontrol ediyor: doğruysa üçüne bisiklet alacak, yanlışsa oyun bitiyor. Pusulalar kimseye gösterilmiyor. Torunlar baştan nasıl anlaşmalı ki asla yanılmasınlar ve bisikleti mümkün olan ilk akşam alsınlar?
- **Cevap:** Kural şu: "Bu akşam dondurmaya giden 'Bilmiyorum' yazar. Gitmeyen, daha önce en az bir kez gittiyse 'Hepimiz' yazar, hiç gitmediyse 'Bilmiyorum' yazar."
- **Neden doğru:** Bu akşam giden hep "Bilmiyorum" yazdığına göre çoğunluk ancak öbür ikisi "Hepimiz" yazarsa oluşur. Bu da ikisinin de daha önce gittiği anlamına gelir. Üçüncüsü zaten bu akşam gitti; demek ki üçü de gitmiş. Tersine, üçünün de gittiği ilk akşamda, eksik kalan kişi o akşam gidendir ve öbür ikisi önceden gitmiştir; ikisi "Hepimiz" yazar. Sonuç ne bir akşam erken ne bir akşam geç çıkar.
- **Neden zor:** İlk akla gelen sayma ya da "üç kez gidince yaz" gibi kurallar. Bunlar ya yanıltır ya geç kalır. Aha anı, eksik halkayı tamamlayanın o akşam giden kişi olması ve onun tek görevinin susmak olması.
- **Bilinirlik:** 1 (tahmin). Yüz mahkûm–ampul ailesine benzese de bu üç kişilik oylama sürümü az biliniyor.
- **Arşiv kontrolü:** 157 de "herkes en az bir kez gitti mi" sorusunu soruyor, ama mekanizması tek sayıcı ve lamba. Burada sayıcı yok; çoğunluk oyu ve "bu geceki kişi" fikri var. Hedef cümle aynı olduğundan 157'den uzak yayınlanmalı ve çay ocağı yüzeyi kullanılmamalı.
- **Zorluk:** 8.

### 4. Halaydaki kurdele
- **Kaynak:** PSE 26251, "Red and Blue in the Chocolate Fountain Room": https://puzzling.stackexchange.com/q/26251 (kabul edilen cevaptaki sıralı çözüm).
- **Bulmaca (taslak):** Köy düğünü. Halaya giren herkesin sırtına kapıda kırmızı ya da beyaz bir kurdele iğneleniyor; kimse kendi kurdelesini göremiyor. Misafirler halaya birer birer giriyor ve konuşmak, işaret etmek, ayna kullanmak yasak. Yeni gelen, halay zincirinde istediği iki kişinin arasına ya da bir ucuna girebilir. Bir kez giren yerinden ayrılmaz. Son misafir de girdiğinde halayda bütün kırmızılar bir yanda, bütün beyazlar öbür yanda olmalı. Nasıl?
- **Cevap:** Her yeni gelen, renklerin değiştiği yere, yani son kırmızı ile ilk beyazın arasına girer. Halayda henüz tek renk varsa herhangi bir uca geçer.
- **Neden doğru:** Halay her adımda "bir yanda kırmızılar, öbür yanda beyazlar" düzenindedir. Yeni gelen iki grubun tam sınırına girer: kırmızıysa kırmızıların ucuna, beyazsa beyazların ucuna eklenmiş olur. Kendi rengini bilmesine gerek yoktur; düzen her durumda bozulmaz.
- **Neden zor:** İlk akla gelen "Kendi rengimi bilmeden doğru yere geçemem" ya da başkalarından ipucu toplamak. Aha anı, ayrımın tam sınırının iki rengi de kabul eden tek yer olması.
- **Bilinirlik:** 1–2 (tahmin).
- **Arşiv kontrolü:** `dunya_secme` 26 "Ya hepsi ya hiçbiri" eşlik hilesini kullanıyor. Aynı PSE sorusunun eşzamanlı çözümü de ("gördüğün mavi sayısı çiftse sola, tekse sağa") aynı mekanizma; o yüzden alınmadı. Sıralı "sınıra gir" çözümü arşivde yok. 015, 025 ve 044 başka mekanizmalar.
- **Zorluk:** 8. Biraz kolay kalabilir; kurgu "konuşmadan" şartını sert vurgulamalı.

### 5. Bayraklı robotlar
- **Kaynak:** "Parachuting robots" mülakat bulmacası. Wikibooks: https://en.wikibooks.org/wiki/Puzzles/Logic_puzzles/Parachuted_Robots · https://skepticsplay.blogspot.com/2010/09/parachuting-robots.html · https://www.david-peter.de/parachuting-robots (PSE'de karşılığı bulunamadı.)
- **Bulmaca (taslak):** Defne, Necmi'nin torununa iki tıpatıp aynı oyuncak robot aldı. Robotlar çok uzun, düz bir koridorda yürüyor; ikisi de koridorun hangi ucunun "sol" olduğunu biliyor. Uzağı görmüyorlar, yalnız bastıkları yerde bir şey olup olmadığını algılıyorlar. Defne robotları koridorun bilinmeyen iki yerine aynı anda bırakıyor ve her robot bırakıldığı yere bir bayrak düşürüyor. İkisine aynı kart takılıyor. Kartta yalnız şu komutlar var: "sola bir adım", "sağa bir adım", "burada bayrak var mı?" ve "başa dön". Robotların buluşmasını garanti eden kartı nasıl yazarsın?
- **Cevap:** "Sola bir adım, sağa bir adım, sola bir adım. Yani yavaş yavaş sola ilerle. Başka bir bayrak bulursan bundan sonra her adımda sola yürü."
- **Neden doğru:** Sağdaki robot, öbürünün bayrağına er geç varır, çünkü ikisi aynı hızda sola gidiyor. Soldaki robot hiç bayrak bulmaz, çünkü sağdaki bayraktan uzaklaşıyor. Bayrağı bulan robot artık üç kat hızlı gider ve yavaş olanı yakalar.
- **Neden zor:** İkinci kat tuzak burada: "zikzak çiz, gittikçe genişlet" gibi zamana bağlı her plan, iki robot aynı anda aynı şeyi yaptığı için aradaki mesafeyi sonsuza dek korur. Robotlar birbirinin aynası; simetriyi bozabilecek tek şey yerdeki bayrak. "Biri beklesin, öbürü arasın" da olmaz, çünkü kart aynı.
- **Bilinirlik:** 2. İngilizce mülakat sitelerinde bilinir, Türkçede az.
- **Arşiv kontrolü:** `buyuk_liste` Y_ikilem 19, 25 ve 40'ta "iletişimsiz buluşma, biri bekler biri arar" konusu var. Burada o çözüm yasak; mekanizma simetri bozan iz. 139 "Çarpışmalarla bitmeyen köprü"de raydaki robotlar yalnız yüzeyde ortak; mekanizma kimlik değiştirme.
- **Zorluk:** 9.
- **Risk:** Kart ve komut fikri bilgisayar gibi kokabilir. Hikâyeye torunun oyuncağı olarak oturtulmalı.

### 6. Halaydaki kurdelenin zor kardeşi: aynı anda dağılma (yedek, arşiv riski)
Bu aday bilerek ayrı yazıldı ve önerilmiyor. PSE 26251'in en çok oy alan cevabı şöyle: herkes aynı anda, gördüğü beyaz sayısı çiftse sola, tekse sağa gider; beyazlar bir yana, kırmızılar öbür yana ayrılır. Çok güzel bir aha, ama `dunya_secme` 26 ile mekanizma aynı (gördüğün sayının eşliği). Ancak 26 hiç üretilmediyse, 4 numara yerine bu kullanılabilir. Zorluk 9.

> Sayıyı 6'da bıraktım: 8+ seviyesinde gerçekten yeni olan 5 aday, artı bir koşullu yedek çıktı. Brief "sayıdan çok kalite" dediği için zayıf aday eklemedim.

---

## Elenenler

| Aday | Kaynak | Neden atıldı |
|---|---|---|
| Kral ile şövalyenin zehir düellosu ("güçlü zehir zayıfın panzehiri") | Khovanova "King's Poison"; PSE 5626 | `dunya_secme` 4 "Keloğlan'ın düellosu" ile birebir aynı. |
| Uçtan zarf alma (tek ve çift sıradaki paralar) | PSE 6462; Winkler | `strateji_adaylar` "Hediyelerin yalnız uçları" ile aynı mekanizma. |
| Lokantada hesabı kim ödedi (dining cryptographers) | PSE ve Chaum | `strateji_adaylar` "Gizli bağışçı" ile aynı. 150 ve 062 de gizlilik ailesinden. |
| Gözü bağlı üç kişi, 9 para, herkes 3 alsın | PSE 117141 | Çözüm "ikiden fazlasını ver" diye bir sayı kuralı; matematik problemi kuralına takılır. |
| 10 mahkûm, 10 anahtar, 7 yıl | PSE 7701 | Güzel ama çözüm "kaçıncı gün gelir" saymasına dayanıyor ve 45 saniyede anlatılamıyor. |
| Hangi teklif daha iyi ("doğruysa tam 10 lira") | PSE 26007 | Çay ocağı paradoks cümlesi ailesi (009). Önceki kol Smullyan'ın parasını da bu yüzden atmıştı. |
| 6 mahkûm, 2 renk, bir dilsiz | PSE 71408 | Şapka çıkarımı zinciri; tabloyla mekanikleşir. 044 ailesi. |
| Cücelerin sınavı (kırmızılar N. gün salona) | PSE 26248 | Kolay (zorluk 5). "Gördüğün + 1. gün" hemen bulunuyor, 044 ailesine yakın. |

## En iyi 3
1. **Fal tepsisi:** Gözü bağlı Necmi döner tepsideki dört fincanı, nerede olduklarını hiç bilmeden yalnızca "çapraz mı, yan yana mı?" seçimiyle 5 turda aynı yöne getirir.
2. **Bayraklı robotlar:** Aynı kartı taşıyan iki robot zamana bağlı her planda sonsuza dek aynı mesafede kalır; buluşmayı ancak yerde bıraktıkları bayrak sağlar.
3. **Dondurma pusulası:** O akşam dondurmaya giden susar, öbür ikisi önceden gittiyse "hepimiz" yazar; böylece eksik halkayı her zaman o akşamki kişi tamamlar.
