# Bölüm 185 · YOLCULUK FOTOĞRAFLARI — storyboard (v5, cevapsız tasarım)

Kaynak: `hikayeler/bolum_176-190.md` § 185. Sahne dosyası: `engine/b185.js`. Bölüm: `bolumler/185-yolculuk-fotograflari.json` (sıra 116).

## Senaryo (şartlar belgeden, değişmedi)

- Defne her yolculuktan önce evinde aynı üç yerin fotoğrafını çeker.
- Fotoğrafları kimseye göstermez; yolda açıp bakar, rahatlar.
- Geçen sefer yanlışlıkla eski yolculuğun fotoğraflarını açtı. Eşyalar aynı, yerleri aynıydı; ama bu kez rahatlamadı.
- O günden beri her kareye o günün biletini de koyuyor.
- Soru: "Defne o fotoğraflarda neye bakıyor?"

**Logline:** Defne her yola çıkışta evinde aynı üç kareyi çeker, yolda bakıp rahatlar; bir gün eski kareleri açınca her şey yerli yerinde olduğu hâlde rahatlayamaz ve o günden sonra her kareye günün biletini koyar.

**Akılda kalacak tek şey:** Bir elinde bilet, öbür elinde telefon: bileti telefonun önüne tutup kadraj dışındaki bir şeyi çeken Defne.

**Kart:** `Her yolculukta aynı 3 fotoğraf.` / `Defne o karelerde neye bakıyor?` (31 ve 31 harf)

**Referans cevap (arşiv, kesilen bölümde):** Eşyalara değil, o çıkıştaki durumlarına bakıyor (ocak kapalı mı vb.). Eski fotoğraf bugünü göstermez; bilet, karenin o gün çekildiğini söyler.

**İlk akla gelen yanlış tahmin:** "Eşyaları yerinde mi diye bakıyor / hırsız girmiş mi" (şart kapatıyor: eşyalar da yerleri de aynıydı, yine de rahatlamadı; fotoğraf zaten çıkmadan önce çekiliyor).

## Gösterme (uygulandı)

- Ocak, ütü, priz, musluk, kombi, pencere, kapı, kapı kilidi, ışık düğmesi, anahtar, ayna hiçbir karede yok. Ev yalnız giriş holü: askılık (şapka, yağmurluk), ayakkabılık, sarkaçlı saat, kilim, bavul, duvar.
- Telefonun ekranı hiçbir karede görünmez: önden planlarda hep arkası (petrol kılıf + kamera adası), yandan planlarda dar arka yüzü ve koyu kenarı.
- Defne'nin çektiği yöne bakan plan yok; çekilen şey hep kadraj dışında.
- Düşünce balonu, alna vuran el, eve koşma yok. "Rahatlamadı" yalnız yüz ve duruşla: kaşlar, doğrulma, yarım kalkış.
- İpucu göze sokulmaz: bilete ve telefona yakın plan yok (bilet sahnesi hol planının aynısı, 1,35x boy planı); sayaçta bilet görünmez; ekranda bilet/tarih yazısı yok (biletteki satır okunmayan bir çizgi).

## Tutarlılık ve görsel-mantık (uygulandı)

- Üç çekim üç ayrı yöne: sola (yandan), kamera yönüne (önden; telefonun arkası bize dönük), sağa (yandan). Bilet sahnesinde ilk çekimin yönü (sol) yinelenir: "aynı yerler".
- Biletli çekimde bilet önde, telefon arkasında, ikisi de aynı kadraj dışı noktaya dönük: bilet karenin içine girer.
- İki eski yolculuk iki ayrı kıyafet ve iki ayrı koltuk: eski yolculuk hardal palto + bordo koltuk + gündüz; geçen sefer krem palto + kahve koltuk + akşamüstü ışığı. Bugün: Defne kendi kartındaki mercan ceketle, petrol koltuk, yanında Necmi. Hol sahneleri de buna uyar (n1'de hardal palto, n5'te mercan ceket). Bavul ve telefon hep aynı.
- "Kimseye göstermez" iki kez oynanır, ikisinde de telefon komşunun ters yanına çekilir: eski yolculukta meraklı komşu, sayaçta Necmi. Necmi karelerin içeriğini bilmez; soruyu soran odur.
- Araç: yan yana iki koltuk, arkada boydan boya cam, önde ön sıranın koltuk arkaları. Otobüs mü tren mi olduğu söylenmez (belge: fark etmez). JSON'daki sahne notları "otobüs" der; ekranda bunu söyleyen yazı yok.

## Kadro

- **Necmi** (anlatıcı ve sahnede): kart `necmi`, ses Ahmet −10% + vibrato (onaylı ayar). Açılışta ve soruda yan koltukta; n2–n5 anlatım (kuyruksuz balon, dudak oynamaz).
- **Defne**: kart `defne`; paltolu hâlleri `b185_defneA` (hardal), `b185_defneB` (krem): oran, yüz, saç, fular, küpe aynı; yalnız üst giysi. Soru sormaz; kesilen bölümde cevabı o söyler.
- **Yan koltuktaki yolcu** (`b185_teyze`, sessiz figüran): kır topuz, kedi gözlük, yosun yeşili hırka, elinde örgü.
- Hikmet Bey yok. Çocuk karakter yok.

## Ses

- Sıra: `voice_tts.py` → `voice_trim.py` → `voice_words.py` → `ses.mjs`. Replik metinleri JSON'daki gibi; `tts` düzeltmesi gerekmedi (n1–n6 whisper çıktısında eksik ya da yutulan kelime yok; n4'te "kez" → "kes" duyulmuş, aynı ses).
- Altyazı: n1 "evinde"de, n2 "Yolda"da, n3 "eski"de, n4 "Ama"da ikiye bölünür (ikinci parça kendi kelimesinin ölçülmüş anından 0,04 sn önce). Hepsi 48 px, en çok iki satır, kutu y 1255–1420.
- Müzik `yumusak`; düşünme katmanı n6 bitince; tek riser d3 − 3,5; tek vuruş d3. Efekt yok. Sessizlik boşluğu yok.

## Döngüler

- Araç: camın ardında akan yol (bulut, tepe, tarla çizgileri, ağaç, direk; soldan sağa) ve perde eteğinin salınımı; eski yolculukta ayrıca komşunun örgü şişleri.
- Hol: sarkaçlı saat (sarkaç + saniye ibresi), göz kırpma.
- Her planda doğrusal itme (%2–3,5; sayaçta %7 / 10 sn).

## Sahne tablosu (zamanlar ölçülmüş sesten)

| # | sn | Yer | Ana eylem | Kamera | Kesme |
|---|---|---|---|---|---|
| 1 `kanca` | 0,00–2,31 | Yolculuk (bugün) | Kare 0: Defne telefonuna bakıyor (arkası bize dönük), Necmi yan koltuktan kameraya anlatıyor; 2. karede eliyle Defne'yi gösterir, Defne ekrana dokunur | 1,40x iki kişilik plan, itme %2 | — |
| 2 `hol` | 2,31–5,50 | Giriş holü | Hardal paltolu Defne üç kez çeker: sola (2,94), kamera yönüne (3,82), sağa (4,74); her çekimde telefonun üstünde üç kısa çizgi; sonuncudan sonra telefona bakıp başını sallar | 1,35x boy planı | sert (altyazının ikinci parçasıyla aynı karede, "evinde") |
| 3 `eski` | 5,50–10,00 | Eski bir yolculuk | Komşu örgüyü bırakıp telefona eğilir; Defne telefonu öbür yanına çeker, komşuya bakar ("Kimseye göstermez"). Komşu örgüsüne döner. Defne telefonu açar, bakar; "rahatlar"da omuzları iner, gülümser, telefonu indirir | 1,40x | sert |
| 4 `gecen` | 10,00–19,50 | Geçen sefer | GEÇEN SEFER hapı (10,2–12,5). Krem paltolu Defne, yan koltuk boş (şapka, gazete). Telefonu kucağından kaldırır, dokunur; "Eşyalar aynı, yerleri aynı": iki kez başını sallar. "Ama" (16,66): kamera yaklaşır, kaşlar çatılır, telefonu yüzüne yaklaştırır; "hiç rahatlamadı": doğrulur, eli koltuğa dayanır, yarım kalkar, sağa sola bakar | 1,36x → 16,66'da kesmeden 1,46x Defne'ye (yay 170/26) | sert |
| 5 `bilet` | 19,50–23,15 | Giriş holü (bugün) | Mercan ceketli Defne sola nişan alır, durur; "o günün biletini": öbür eliyle bileti cebinden çıkarıp telefonun önüne uzatır (21,1); çeker (22,43), başını sallar | 1,35x boy planı (hol planının aynısı) | sert |
| 6 `soru` | 23,15–36,88 | Yolculuk (bugün) | Necmi kameraya sorar (avuçlar açık). Sayaç (26,63–36,63) aynı planın devamı: Necmi düşünür; 29,6'da telefona eğilir, Defne telefonu öbür yanına çevirir; Necmi omuz silker (31,6), yeniden düşünür; Defne bakar, 33,9'da rahatlar, telefonu indirir | 1,36x → doğrusal itme %7 / 10 sn | sert (sayaçta kesme yok) |
| 7 `buldum` | 36,88– | Yolculuk (bugün) | Defne cevabı söyler (arşiv; cevapsız kurguda kesilir) | 1,34x | sert |

## Replikler

| id | Konuşan | Replik | Kelime |
|---|---|---|---|
| n1 | Necmi (kameraya, sonra anlatım) | Defne Hanım her yolculuktan önce evinde aynı üç yerin fotoğrafını çeker. | 11 |
| n2 | Necmi (anlatım) | Kimseye göstermez. Yolda açıp bakar, rahatlar. | 6 |
| n3 | Necmi (anlatım) | Geçen sefer yanlışlıkla eski yolculuğun fotoğraflarını açtı. | 7 |
| n4 | Necmi (anlatım) | Eşyalar aynı, yerleri aynı. Ama bu kez hiç rahatlamadı. | 9 |
| n5 | Necmi (anlatım) | Artık her kareye o günün biletini de koyuyor. | 8 |
| n6 | Necmi (kameraya) | Sizce Defne Hanım o fotoğraflarda neye bakıyor? | 7 |
| d3 | Defne | Buldum! Ocağı kapattım mı diye bakıyorum. | 6 |
| d4 | Defne | Eski fotoğraf bugünü göstermez; bilet, karenin o gün çekildiğini söyler. | 10 |
| d6 | Defne | Bunu aklı hep evde kalan birine gönder. | 7 |

"Buldum!" öncesi 48 kelime. Replik metinleri değişmedi.

## Süre

- "Buldum!" 36,93 sn (sınır 50). Cevapsız kurgu: kesim 36,81 sn + takip kartı = 39,1 sn. Kısa format hedefinin (d3 ≤ 32 sn, film 30–38 sn) biraz üstünde: replikler belgedeki taslakla aynı, sayaç 10 sn.
- En hızlı replik n5: 8 kelime / 2,83 sn = 2,8 kelime/sn (≤ 3,5).

## Kritik

### İlk taslak (temas kâğıdı, 28 kare) → düzeltilenler

1. **Bütün araç planları:** kamera hesabında saç tepesi 121 px yanlıştı; başlar kartın alt kenarına değiyor, geçen seferdeki yarım kalkışta saç kartın altına giriyordu. → Saç tepesi doğru hesaplandı (ekranda y ≈ 648; sayaç planında 668; yaklaşmada 700 → kalkışta ≈ 624, kartın altı 509).
2. **Bütün araç planları:** karenin alt %35'i sarkan bacaklar, koyu bir kutu ve boş zemindi; kişiler küçüktü (1,28x). → Ön sıranın koltuk arkaları eklendi (bacak ve zemin örtülür), iki kişilik plan 1,40x (sayaçta 1,36x + %7 itme).
3. **Hol, 2,3–5,5 ve 19,5–23,2:** yandan telefon ince bir çubuk gibi okunuyordu; bilet sahnesinde bilet askılıktaki kırmızı şemsiyenin üstüne biniyor, telefon gözü örtüyordu. → Telefon yandan 3/4 (dar arka yüz + kamera adası), şemsiye kalktı, askılık sola alındı, telefon yüzden uzaklaştı, bilet %25 büyüdü ve kol boyu öne çıktı.

Ayrıca: n6'da Necmi'nin kolları T biçiminde açılıp Defne'ye değiyordu → dirsekler gövdede, avuçlar açık; önden çekimde deklanşör çizgileri yanağın üstündeydi → telefonun dış yanına; GEÇEN SEFER hapı Defne'nin saçına yakındı → x 650 (boş koltuğun üstü); bavul ve saat kare kenarında kırpılıyordu → sola alındı.

### Son render (bitmiş kesilmiş filmden 1 fps 39 kare + 12 karelik şerit + 4 yakın kare)

| Ölçüt | Puan | Not |
|---|---|---|
| İlk 2 sn kancası | 7 | Kare 0: iki yüz + telefon; ses 0,30 sn'de; hareket 2. karede. Kanca cümlesi bir iddia değil, alışkanlık anlatımı |
| Telefonda okunabilirlik | 8 | Kart 54 px, altyazı 48 px, hap 48 px; bilet küçük ama replikle aynı anda öne çıkıyor |
| Hareket (ölü kare) | 8 | Kapı: her saniye ≥ 0,1; camda sürekli akış |
| Çeşitlilik | 8 | 2 mekân, 3 ayrı yolculuk (renk, ışık, kıyafet), 6 sert kesme, 1 kesmesiz yaklaşma |
| Kompozisyon | 7 | Araç planlarında alt %23 ön koltuk arkası (Instagram arayüzünün altında kalan bölge) |
| Marka doğruluğu | 8 | Kart, rozet, sayaç, takip kartı motorun ortak parçaları |
| Ses senkronu | — | Zamanlar kelime çapalarından; kulakla dinlenmedi |
| Dilin doğallığı | 8 | Replikler belgedeki taslakla aynı |

Görsel-mantık: temiz (yukarıdaki "Tutarlılık" maddeleri karelerde doğrulandı). Sızıntı: ekranda yalnız kart, sayaç, "GEÇEN SEFER" ve altyazılar var; listedeki sözlerin hiçbiri yok.

### Bilinen zayıflıklar

- Araç düz, önden çizildi (cam arkada, koltuklar kameraya dönük); gerçek bir otobüs yerleşimi değil, çizgi film kısaltması.
- Kanca planında Necmi'nin açık eli Defne'nin koluna çok yakın duruyor.
- "Rahatlar" yalnız omuz inişi + gülümseme + telefonu indirme ile veriliyor; küçük ekranda ince kalabilir.
- Sayaç boyunca kadraj aynı (istenen: ipucuna ayrı plan yok); hareket camdaki akış, Necmi'nin eğilişi, Defne'nin telefonu çevirmesi ve %7 itme.
- Altyazı kutusu oturanların kucağını örter (y 1255–1420).
- Rozet "BİLMECE #116" 36 px (ortak motor).

### Kulakla kontrol edilecek

- n4 "bu kez" (whisper "bu kes" duydu), "rahatlamadı".
- n1 "yolculuktan", "fotoğrafını"; n3 "yolculuğun fotoğraflarını" (ğ'li uzun kelimeler).
- n2 "göstermez" ile "Yolda" arasındaki durak (0,24 sn) doğal mı.
- Kesilen bölüm: d3 "Ocağı kapattım mı" (whisper "ocağa kapattın mı" duydu), d4 "karenin" (whisper "Karen'in" duydu).
