# 107 · Vesikalık (v5 storyboard, cevapsız tasarım, hikâye bilmecesi, 2026-12-03)

Kaynak: `hikayeler/bolum_104-112.md` § 107. Sahne: `engine/b107.js`. Bölüm dosyası: `bolumler/107-vesikalik.json` (`cevapsizTasarim: true`, `cdShare` yok, `sira: 83`, rozet "BİLMECE #83"). Sayaç 10 sn, `countdown: "d3-0.3"`, sözlü ipucu yok.

## Senaryo

Ofisin giriş köşesi (104'ün odasından ve 106'nın salonundan ayrışır): kum rengi çizgili duvar, mantar pano ve notlar, duvar saati, sağ arkada kapı ve saksı, solda su sebili, sağda Defne'nin masası (kalemlik, kâğıt). Ayna, cam yansıması, ön kamera, pencere yok.

Kare 0: Cevdet Usta (bordo bere, boynunda eski makine, elinde kraft zarf), Hikmet Bey (elinde vesikalık; arka yüzü kameraya dönük) ve masasında Defne. Zarf 0,3 sn'de iner. Cevdet: "Buyurun Hikmet Bey, vesikalıklarınız hazır." Hikmet Bey fotoğrafa bakar, yüzünü buruşturur: "Usta, bu ben değilim!" Insert: vesikalık iki elin arasında, büyük (yüz yalnız burada görünür). Cevdet yakın: "Sizsiniz efendim. Elimi bile sürmedim." ("Elimi"de avucunu açar) "Kırk yıllık makinem; ne eksik ne fazla çeker." ("makinem"de makineye dokunur). Hikmet yakın, fotoğrafa bakıp başını eğer: "Bir tuhaflık var ama ne olduğunu söyleyemiyorum." İkili plan: Hikmet Bey fotoğrafı Defne'ye uzatır, iki el fotoğrafta, Defne alır: "Hikmet Bey, tıpatıp sizsiniz." Defne + Necmi: Necmi masanın arkasından eğilip parmağıyla fotoğrafı gösterir: "Aynen öyle. Tıpatıp siz, müdürüm." Hikmet yakın, eli göğsünde: "Elli yıldır bu yüzü taşıyorum. Bu o yüz değil!" Cevdet + Hikmet: "Fotoğraf doğruysa, siz kendinizi neden tanımıyorsunuz?"

Sayaç (10 sn): Hikmet, Defne (fotoğraf elinde, eli çenesinde), Necmi; doğrusal itme 1,15 → 1,27; son 4,4 sn insert: vesikalık Defne'nin ellerinde, itme 1,0 → 1,06. (Kesim.)

- **Logline:** Fotoğrafçının hiç dokunmadığı vesikalığa herkes "tıpatıp siz" der; Hikmet Bey ise kendi yüzünü tanımaz.
- **Akılda kalacak tek şey:** İnsanın en iyi bildiği yüz kendi yüzü değil, aynadaki yüzüdür.
- **Kart:** `Vesikalıkta rötuş yok, hata yok.` (32) / `Hikmet Bey kendini tanımıyor.` (29).
- **Referans cevap (arşiv, kesilir):** Hikmet Bey kendi yüzünü en çok aynada, yani ters görür; fotoğraf yüzü herkesin gördüğü gibi düz çeker, ona yabancı gelir.
- **Kadro:** Hikmet Bey, Defne, Necmi; yan karakter Cevdet Usta (`b107_cevdet`, Kerem'in kartından: dağınık beyaz saç, ince beyaz bıyık, dikdörtgen gözlük, kül rengi takım; bordo bere ve makine bölüm içinde çizilir). Kerem yok.
- **Kimlik kilidi (yalnız bu bölüm, `asim()`):** saç ayrımı ekranın solunda (açık ince çizgi, saç sağa taranır); ben ekranın sağındaki yanakta; ekranın solundaki kaş 0,045 birim yüksek. Her Hikmet çizimi `hikmet()` üzerinden geçer: çizim + `asim`. Vesikalıktaki yüz aynı `drawChar` + aynı `asim` ile, çevrilmeden çizilir (aynı ben aynı yanakta).
- **Çevirme denetimi:** motor yan görünüşte karakteri `ctx.scale(s * facing, s)` ile çeviriyor (cast.js `drawCharacter`); önden görünüşte çevirme yok. Bu bölümde Hikmet Bey yalnız önden (`view: 'front'`, `facing: 1` zorla) çizilir, yürümez, dönmez.
- **Fotoğraf kuralı:** Hikmet Bey kadrajdayken fotoğrafın arka yüzü kameraya döner; yüz yalnız iki insertte (5–6 sn ve sayacın son 4,4 sn'si) ve Hikmet Bey o planlarda yok. Ben ve saç ayrımı vurgulanmaz, gösterilmez, sözde geçmez.
- **Döngüler:** su sebilinde kabarcık, duvar saatinin saniye kolu.
- **Sızıntı yasağı:** "ayna", "ters", "yansıma", "sağ", "sol" kesimden önce sözde ve ekranda yok.

| # | ≈ sn | Yer | Ana eylem | Kamera | Kesme |
|---|---|---|---|---|---|
| 1 Kanca | 0–4,89 | Cevdet + Hikmet + Defne | Zarf iner; c0, h1 | 1,22 → 1,3x | — |
| 2 Insert | 4,89–6,34 | Vesikalık | Fotoğraf iki elde | 1,0 → 1,06x | sert |
| 3 Usta | 6,34–12,80 | Cevdet | c1 avuç, c2 makine | 1,45x | sert |
| 4 Tuhaflık | 12,80–15,90 | Hikmet | h2, baş eğer | 1,45x | sert |
| 5 Verme | 15,90–19,34 | Hikmet + Defne | Elden ele; d1 | 1,3x | sert |
| 6 Necmi | 19,34–22,58 | Defne + Necmi | n1, gösterir | 1,36x | sert |
| 7 Israr | 22,58–25,95 | Hikmet | h3, eli göğsünde | 1,45x | sert |
| 8 Soru | 25,95–29,67 | Cevdet + Hikmet | c3 | 1,3x | sert |
| 9 Sayaç | 29,67–35,17 | Hikmet + Defne + Necmi | Düşünür, itme | 1,15 → 1,27x | sert |
| 10 Sayaç insert | 35,17–39,8 | Vesikalık (Defne'nin elinde) | İtme | 1,0 → 1,06x | sert |
| — Kesim | ≈ 39,57 | | `cevapsiz.mjs` | | |

| id | Konuşan | Replik | Kelime | sn (ölçülen) |
|---|---|---|---|---|
| c0 | Cevdet (Ahmet −2% / +16 Hz) | Buyurun Hikmet Bey, vesikalıklarınız hazır. | 5 | 0,30–2,97 |
| h1 | Hikmet | Usta, bu ben değilim! | 4 | 3,42–4,79 |
| c1 | Cevdet | Sizsiniz efendim. Elimi bile sürmedim. | 5 | 6,49–9,23 |
| c2 | Cevdet | Kırk yıllık makinem; ne eksik ne fazla çeker. | 8 | 9,58–12,50 |
| h2 | Hikmet | Bir tuhaflık var ama ne olduğunu söyleyemiyorum. | 7 | 12,95–15,80 |
| d1 | Defne (+4%) | Hikmet Bey, tıpatıp sizsiniz. | 4 | 16,90–18,64 |
| n1 | Necmi | Aynen öyle. Tıpatıp siz, müdürüm. | 5 | 19,54–22,28 |
| h3 | Hikmet | Elli yıldır bu yüzü taşıyorum. Bu o yüz değil! | 9 | 22,73–25,60 |
| c3 | Cevdet | Fotoğraf doğruysa, siz kendinizi neden tanımıyorsunuz? | 6 | 26,10–29,57 |
| d3 | Defne | Buldum! Hikmet Bey kendini hep aynada görüyor. (arşiv) | 7 | 39,87–42,61 |
| d4 | Defne | Aynadaki yüz terstir; fotoğraf ise yüzü herkesin gördüğü gibi, düz çeker. (arşiv) | 11 | 42,96–47,09 |
| d6 | Defne | Bunu fotoğrafını hiç beğenmeyen birine gönder. (arşiv) | 6 | 47,79–50,08 |

**Süre (tahmini, render sonrası kapıyla doğrulanacak):** "Buldum!" öncesi 53 kelime (sınır 80); "Buldum!" 39,87 sn (sınır 48); kesilmiş film ≈ 39,57 + takip kartı ≈ 42 sn.

**Taslağa göre değişenler (şartlar ve cevap aynı)**
- Açılış satırı c0 (Cevdet) eklendi: kesilmiş film 40 sn'nin altında kalıyordu; vesikalığın getirildiğini de sözle kurar.
- Hikmet'in itirazı iki satıra bölündü: "Usta, bu ben değilim!" (kanca) ve belgedeki "Bir tuhaflık var ama ne olduğunu söyleyemiyorum."
- d1'de Defne'nin hızı +4% (varsayılan +12%): ilk sürümde whisper "tıpatıp"ı "tıplatıp" duydu.
- Soruyu Cevdet Usta sorar ("siz kendinizi neden tanımıyorsunuz?"): sahne içinde, dördüncü duvar yok.

## Beş test (kullanıcının ölçütü) ve ilk akla gelen cevap
- **İlk akla gelen cevap (tahminim):** "Fotoğrafta ışık/açı farklı" ya da "insan kendini yaşlı görmek istemez, yaşlandığını kabul etmiyor". İkisi de tutmaz: rötuş ve hata yok, başkaları "tıpatıp" diyor; sorun yüzün kendisinde değil, Hikmet Bey'in bildiği yüzün aynadaki ters yüz olması.
- Elemeyle sırıtmıyor: seçenek yok.
- Hiçbir replik cevabı söylemiyor ("ayna", "ters", "sağ", "sol" yok; "Elli yıldır bu yüzü taşıyorum" yalnız itirazdır).
- "Ama niye?": fotoğrafçı mahallenin ustası, vesikalığı ofise getirmesi olağan; Defne ile Necmi'nin onayı herkesin onu düz gördüğünü kurar.
- İpucu görülse de çıkarım gerekir: insertte fotoğraf düz yüzü gösterir; asimetri (ben, ayrım, kaş) kimsenin dikkatine sunulmaz, sunulsa bile "ayna ters gösterir"e çıkarımla varılır.

## Kritik (stil kareleri, 3 Ara; tam render gece)
Düzeltilenler: fotoğraf Hikmet'in ve Defne'nin elinde yüz hizasındaydı, ağızlarını örtüyordu → Hikmet'te karın, Defne'de göğüs altı hizası; masa lambası Necmi'nin başına biniyordu → alçak kalemlik; yakın planlarda komşu karakterler kadraj kenarında yarım yüz kalıyordu → konuşmayanlar dışarı kaydırılıyor (`KAY`); sayaçta ve "Buldum!"da Hikmet kenarda kesiliyordu → sayaç kadrajı genişledi, "Buldum!"da Hikmet dışarı kayar; "Buldum!"da Defne'nin kalkan sağ eli Necmi'nin yüzüne biniyordu → sol el kalkar, fotoğraf sağ elde; saç ayrımı çizgisi başın dış hattından taşıyordu → kısaltıldı. Asimetriler sahnedeki Hikmet ile vesikalıkta tam çözünürlükte yan yana kırpılıp karşılaştırıldı: üçü de aynı tarafta.
Bağımsız göz: gece, kesilmiş film üzerinde yapılacak.

**Görsel-mantık düzeltmesi (4 Ara, kullanıcı notu):** Kare 0'da fotoğraf zarftadır; Cevdet Usta zarfı uzatır, Hikmet Bey 1,0–2,5 sn arasında fotoğrafı zarftan çekip çıkarır. Vesikalık gerçek vesikalık oranında (78×100), beyaz kenarlı, çerçevesiz; baş büyük, kadraj omuz hizasında kesilir; `asim()` ve çevrilmeme kuralı aynı. Necmi planında Defne fotoğrafı göğüs hizasına kaldırır, Necmi'nin işaret parmağı fotoğrafa değer (kol Defne'nin önünde yeniden çizilir).

## Kullanıcı düzeltmesi (10 Ara 2026): ipucu göze sokulmasın

Sayacın son 4,4 saniyesindeki ikinci vesikalık yakın çekimi (`fotoIns2`) kaldırıldı. Sayaç on saniye boyunca Hikmet + Defne + Necmi planında kalır (itme sayacın sonuna uzar); fotoğraf Defne'nin elinde arka yüzüyle durur. İlk kısa yakın çekim (h1 sonrası) yerinde. Söz değişmedi.

## Görüntü düzeltmesi (10 Ara 2026)

Bağımsız göz bulgusu: Cevdet Usta'nın elindeki zarf, fotoğraf yakın planından sonraki kesmede kayboluyordu. Artık fotoğraf çıkınca usta zarfı karın hizasına indiriyor ve zarf sonraki bütün planlarda sağ elinde kalıyor; "makinem" derken makineye sol eli gidiyor, "siz" derken zarflı eliyle gösteriyor. Ses ve metin değişmedi.
