# Bölüm 186 · TERS KAMPANYA — storyboard (v5, cevapsız tasarım)

Kaynak: `hikayeler/bolum_176-190.md` § 186. Sahne dosyası: `engine/b186.js`. Bölüm: `bolumler/186-ters-kampanya.json` (sıra 112).

## Senaryo (şartlar belgeden, değişmedi)

- Derya, yeni açtığı fotoğraf stüdyosunun camına kampanya yazısını ters yazdırdı: içeriden düz, sokaktan ters okunuyor.
- Necmi Bey düzeltmesini söyledi; Derya değiştirmedi.
- İlk gün kampanyaya dört müşteri geldi; dördü de yeni tıraş olmuştu.
- Hiçbiri yazıyı okumak için içeri girmemişti; yine de hepsi yazıyı düz görmüştü.
- Soru: "Ters yazıyı nasıl düz okudular?"

**Logline:** Fotoğrafçı Derya vitrin yazısını bile bile ters yazdırır; Necmi Bey "düzelt" der, Derya güler. İlk gün gelen dört müşteri yazıyı içeri girmeden düz okumuştur.

**Akılda kalacak tek şey:** Camda kocaman, ayna görüntüsü bir yazı ve altında başını yana eğip okumaya çalışan Necmi Bey.

**Kart:** `Kampanya yazısı sokaktan ters.` / `Müşteriler nasıl düz okudu?` (30 ve 27 harf)

**Referans cevap (arşiv, kesilen bölümde):** Stüdyonun tam karşısında berber var; koltuktaki müşteri aynadan vitrini görür, ters yazı aynada düz okunur.

**İlk akla gelen yanlış tahmin:** "İçeriden baktılar" (şart kapatıyor: hiçbiri içeri girip okumamıştı) ya da "biri söyledi" (hepsi yazıyı kendi gözüyle düz görmüştü).

## Gösterme (uygulandı)

- Karşı kaldırım, berber dükkânı, berber direği, ayna, koltuk, makas, tarak hiçbir karede yok. Kamera sokak planlarında hep cepheye bakar (karşı taraf kameranın arkasında kalır); içeriden bakan planlarda cam düz parlak krem (#FBF3D8), dışarıda yalnız Necmi Bey'in düz renkli silüeti.
- Müşterilerde saç kırpıntısı, havlu, fiş yok; yalnız saçları taranmış, yüzleri bıyıksız.
- Hiçbir yansıma, hiçbir ayna: camlar düz tonlu, parlama çizgisi yok; stüdyonun içinde ayna ya da parlak düz panel yok (duvar rafları: iki fotoğraf makinesi, saksı, albümler; camın önünde örnek vesikalıklar).
- Yazının aynadan düz göründüğü kare yok (cevap bölümünde de çizilmedi).
- Müşteriler hiçbir karede bir yeri göstermez, içeride dönüp yazıya bakmaz; kapıya kaldırım boyunca soldan yürüyerek gelir.

## Tutarlılık (uygulandı)

- Cam yazısı tek fonksiyon (`camYazisi`): sokak planlarında `ctx.scale(-1, 1)` ile gerçek ayna görüntüsü, iç planlarda düz. Harfler ters dizilmez; metin `K.up()` ile tr-TR büyük harfe çevrilir (VESİKALIK / YARI FİYATINA).
- İki mekân birbirinin aynası: sokakta vitrin solda, kapı sağda (menteşe sağda); içeride kapı solda (menteşe solda), vitrin sağda. Derya ve Necmi Bey'in yerleri de aynalanır (sokak x ↔ iç 1040 − x).
- Yazı büyük: iki satır, 520 px genişliğe sığdırılır; ekrandaki boylar denetim raporunda (en geniş planda 1,00x). Vitrinin üst yarısında, başların üstünde (kimse yazıyı örtmez).

## Görsel-mantık

- Çıkartma camın iç yüzünde: Derya içeriden camı silerken eli harflerin ARDINDA kalır (sokaktan bakışta harfler elin üstünde). Bez cama basılıdır: sokaktan bakınca bez elin ÖNÜNDE görünür.
- Müşteriler yazının önünden durmadan geçip kapıya girer (yazıyı önceden okumuşlardır; sokakta okumaya çalışan yok).
- Kapı sokağa açılır; müşteri açık kanadın ardında kaybolur.

## Kadro

- **Necmi Bey** (anlatıcı ve sahnede): kart `necmi`, ses Ahmet −10% + vibrato (onaylı ayar). Sokak planlarında görünür; iki iç planda yok (birincide camın ardında silüeti var).
- **Derya** (`b186_derya`, yan karakter): genç fotoğrafçı; koyu topuz, petrol gömlek, boynunda fotoğraf makinesi. Ses Emel +9 Hz, +4% (Defne Hanım +2 Hz, +12%; Defne Hanım bu bölümde yok).
- **Dört müşteri** (`b186_m1…m4`, sessiz figüran): hepsi yana taranmış kısa saç, bıyıksız; lacivert takım + kravat / açık mavi gömlek + kır şakak / bordo kazak + gözlük / hardal tişört.
- Hikmet Bey ve Defne Hanım yok.

## Ses

- Anlatım (n1, n2, n4, n5): Necmi Bey'in sesi, kuyruksuz balon, dudak oynamaz. Sahne içi: n3 (Necmi Bey), dr1 (Derya), n6 (Necmi Bey, kameraya).
- Altyazı: n1 ve n2 ikişer parça (n1 "kampanya" kelimesinde, n2 "sokaktan" kelimesinde bölünür; ikinci parça kelimenin ölçülmüş anından 0,04 sn önce gelir). Bütün altyazılar 48 px, en çok iki satır.
- Müzik `yumusak`; düşünme katmanı n6 bitince; tek riser d3 − 3,5; tek vuruş d3. Efekt: n4 − 0,45'te swish (zaman atlaması).
- Sessizlik boşluğu yok; müzik kesilmez.

## Döngüler

- Sokak: güvercinler (gagalama), Derya'nın cam silişi.
- İçerisi: duvar saati (saniye ibresi), göz kırpma.
- Her planda: çok yavaş kamera yaklaşması (log zoom 0,006/sn).

## Sahne tablosu (zamanlar ölçülmüş sesten)

| # | sn | Yer | Ana eylem | Kamera | Kesme |
|---|---|---|---|---|---|
| 1 `acilis` | 0,00–4,99 | Sokak (cephe) | Kare 0: camda ters yazı; Derya içeriden camı siler; Necmi Bey başını bir sağa bir sola eğip okumaya çalışır, eli çenesine gider. "yazdırdı"da Derya bezi indirir, başını sallar | 1,10x, Necmi Bey + vitrin + kapı; sürekli çok yavaş yaklaşma | — |
| 2 `ic` | 4,99–6,72 | Stüdyonun içi | "İçeriden düz okunuyor": yazı düz; Derya yazıyı gösterir; camın ardında Necmi Bey'in silüeti | 1,12x | sert |
| 3 `sokak` | 6,72–12,88 | Sokak | "sokaktan bakınca ters": Necmi Bey yazının altında, başı eğik. n3: Derya'ya döner, yazıyı gösterir. Derya camın ardında kapıya yürür (9,80), kapıyı açar (10,89), eşikte eli kanatta: "Öyle kalsın Necmi Bey." (11,39), sol eliyle "boş ver"; Necmi Bey omuz silker | 1,20x; 10,59'da kesmeden 1,00x geniş plana kayar (yay 170/26): Necmi Bey, vitrin ve eşikteki Derya aynı karede | sert (altyazının ikinci parçasıyla aynı anda) |
| 4 `musteri` | 12,88–17,98 | Sokak | İLK GÜN hapı; dört müşteri soldan yürür (300 px/sn), yazının önünden durmadan geçer, tek tek kapıdan girer; Derya camın ardından el sallar | 1,00x; önceki planın bittiği kadrajın aynısı (zaman atlaması: arka plan oynamaz, kişiler değişir) | sert + swish |
| 5 `ic2` | 17,98–23,11 | Stüdyonun içi | Dört müşteri kameraya karşı yan yana, yazı arkalarında (düz). "okumamıştı": dördü başını iki yana sallar; "yine de": ikişer ikişer birbirine bakar; "hepsi … düz görmüştü": sırayla başını sallar, gülümser. Necmi Bey bu planda yok | 0,96x | sert |
| 6 `soru` | 23,11–36,26 | Sokak | Necmi Bey kameraya sorar (avuçlar açık). Sayaç (26,01–36,01) AYNI planın devamı: Necmi Bey düşünür, iki kez başını eğip yazıya bakar; Derya cam siler; güvercinler | 1,14x → doğrusal itme %7 / 10 sn | sert (sayaçta kesme yok) |
| 7 `buldum` | 36,26– | Sokak | Necmi Bey sıçrar (arşiv; cevapsız kurguda kesilir) | 1,40x | sert |

## Replikler

| id | Konuşan | Replik | Kelime |
|---|---|---|---|
| n1 | Necmi Bey (anlatım) | Derya, fotoğraf stüdyosunun camına kampanya yazısını ters yazdırdı. | 8 |
| n2 | Necmi Bey (anlatım) | İçeriden düz okunuyor, sokaktan bakınca ters. | 6 |
| n3 | Necmi Bey | Derya, bu yazı ters olmuş! | 5 |
| dr1 | Derya | Öyle kalsın Necmi Bey. | 3 |
| n4 | Necmi Bey (anlatım) | İlk gün kampanyaya dört müşteri geldi. Dördü de yeni tıraş olmuştu. | 11 |
| n5 | Necmi Bey (anlatım) | Hiçbiri içeri girip okumamıştı. Yine de hepsi yazıyı düz görmüştü. | 10 |
| n6 | Necmi Bey | Sizce ters yazıyı nasıl düz okudular? | 6 |
| d3 | Necmi Bey | Buldum! Karşıdaki berberin aynasından okudular. | 5 |
| d4 | Necmi Bey | Stüdyonun tam karşısı berber. Aynada ters yazı düz görünür. | 9 |
| d6 | Necmi Bey | Bunu yeni tıraş olmuş bir arkadaşına gönder. | 7 |

"Buldum!" öncesi 49 kelime (≤ 70). Replikler belgedeki taslakla aynı; ipucunu işaret eden söz eklenmedi.

## Süre

- "Buldum!" 36,31 sn (≤ 46). Cevapsız kurgu: kesim 36,19 sn + takip kartı.
- En hızlı replik n1: 8 kelime / 4,54 sn = 1,8 kelime/sn (≤ 3,5).

## Açıklama metni

Zeka sorusu: Derya, yeni açtığı fotoğraf stüdyosunun camına kampanya yazısını ters yazdırdı: içeriden düz, sokaktan ters okunuyor. Necmi Bey düzeltmesini söyledi, Derya değiştirmedi. İlk gün kampanyaya dört müşteri geldi; dördü de yeni tıraş olmuştu. Hiçbiri yazıyı okumak için içeri girmemişti, yine de hepsi yazıyı düz görmüştü.

Ters yazıyı nasıl düz okudular?

#bilmece #zekasorusu #mantık #fotoğrafçı #bulmaca

## Kritik

### Tam render öncesi (temas kâğıtlarından; 15 kâğıt, 90 kare)

- Vitrinin dibindeki şemsiyeli ışık Derya'nın topuzunun ardına denk gelip "tüy" gibi okunuyordu; fon kâğıdı da parlak düz bir panel olarak aynayı çağrıştırabilirdi. İkisi de kalktı; yerine duvar rafları (iki makine, saksı, albümler).
- Kapıdaki yakın plan (1,38x) kalktı: kadrajın sol kenarında ters yazının yarım ucu kalıyordu. Derya'nın cevabı 'sokak' planının devamında; kamera kesmeden 1,00x geniş plana kayar.
- İki saksı kare kenarında yarım kalıyordu; kaldırıldı.
- Derya'nın "sırıtış" ifadesi kirpiklerle birlikte kızgın okunuyordu; göz tam açık "tatlı" ifadeye çevrildi.
- Müşteri aralığı 190 → 230 px (başlar üst üste biniyordu), hız 300 px/sn.

### Kritik turu (ilk tam render, bitmiş kesilmiş filmden 28 kare + 2 şerit + 3 yakın kırpma)

En kötü üç sorun ve düzeltmeleri:

1. **17,98–23,11 (iç plan 2):** Necmi Bey + dört müşteri (beş baş) 1080 px'e sığmıyordu; Necmi Bey'in ve dördüncü müşterinin kulağı kare kenarına değiyor, başlar birbirinin gözünü örtüyor, Necmi Bey'in eli birinci müşterinin önüne biniyordu. → Necmi Bey plandan çıktı (replik zaten anlatım; Necmi Bey sokakta kalır, sonraki 'soru' planıyla süreklilik de düzeldi). Dört müşteri 235 px aralıkla, 0,96x; başlar ayrık, iki yanda ≥ 45 px. Eylem üç vuruş: baş iki yana → birbirine bakış → sırayla baş sallama.
2. **0–4,2 ve 23,1–36,2 (cam silme):** Derya'nın bezi sarı bir oval olarak yanağına yapışık duruyor, limon gibi okunuyordu. → Bez köşeli, iki şeritli, bir köşesi katlı; cama basılı olduğu için sokaktan bakışta elin önünde; silme hareketi aşağı yukarı 92 px'lik dar elips (1,15 sn'de bir tur).
3. **0,3–4,7 (n1 altyazısı) ve 10,6–17,98 (geniş plan):** n1 altyazısı üç satır, 44 px ve y ≈ 1532'ye kadar iniyordu; geniş planın alt kenarında yolun şerit çizgileri yarım görünüyordu. → n1 iki parçaya bölündü (ikişer satır, 48 px); geniş plan kamerası 30 px yukarı (cy 870), şerit çizgileri kare dışında.

İkinci ve üçüncü tam render'dan sonra bitmiş filmden yeniden kare çıkarılıp bakıldı (aşağıdaki puanlar son render içindir).

### Puanlar (son render; kendi gözüm, bağımsız göz koordinatörde)

| Ölçüt | Puan | Not |
|---|---|---|
| İlk 2 sn kancası | 8 | Kare 0: kocaman ters yazı, altında başını eğen Necmi Bey; ses 0,30 sn'de |
| Telefonda okunabilirlik | 8 | Cam yazısı ≥ 81 px, altyazı 48 px, kart 48 px |
| Hareket (ölü kare) | 8 | Kapı: her saniye ≥ 0,1; sayaçta bez, güvercin, Necmi Bey'in iki bakışı, doğrusal itme |
| Çeşitlilik | 8 | 2 mekân, 6 sert kesme, 1 kesmesiz kayma, 1 zaman atlaması |
| Kompozisyon | 8 | Geniş planda alt bantta 100 px kadar boş asfalt kalıyor |
| Marka doğruluğu | 8 | Kart, rozet, sayaç, takip kartı motorun ortak parçaları |
| Ses senkronu | — | Zamanlar kelime çapalarından; kulakla dinlenmedi |
| Dilin doğallığı | 8 | Replikler belgedeki taslakla aynı |

### Bilinen zayıflıklar

- Derya'nın "Öyle kalsın Necmi Bey." repliği geniş planda (1,00x) söylenir; yüzü 230 px, karenin sağ ucunda (x 758–992). Yakın plan kenarda yarım yazı bıraktığı için bilerek seçilmedi.
- Sayaç boyunca (10 sn) kadraj aynı; hareket bez, güvercinler, Necmi Bey'in iki bakışı ve %7 itme ile sınırlı (istenen de bu: ipucuna ayrı plan yok).
- Altyazı kutuları y 1330–1500 arasında (kanalın ortak ayarı `y: 1330`); iki satırlı kutuların altı 1420'yi geçer.
- Rozet "BİLMECE #112" 36 px, takip kartında "BİLMECE MESAİSİ" 38 px (ortak motor; denetim uyarısı, bu bölüme özgü değil).
- Müşterilerin saçında kartın kendi parlaklık çizgisi var (taranmış saç); kırpıntı, havlu, fiş yok.

### Kulakla kontrol edilecek

- dr1 "Öyle kalsın Necmi Bey." (Derya: Emel +9 Hz, +4%): ton, Defne Hanım'dan ayrışıyor mu.
- n1 "stüdyosunun", n4 "tıraş olmuştu", n5 "okumamıştı / görmüştü" telaffuzları (whisper doğru duydu; kulakla doğrulanmadı).
