# 106 · Yirmi yıllık yabancı (v5 storyboard, cevapsız tasarım, hikâye bilmecesi, 2026-12-03)

Kaynak: `hikayeler/bolum_104-112.md` § 106. Sahne: `engine/b106.js`. Bölüm dosyası: `bolumler/106-yirmi-yillik-yabanci.json` (`cevapsizTasarim: true`, `cdShare` yok, `sira: 81`, rozet "BİLMECE #81"). Sayaç 10 sn, `countdown: "d3-0.3"`, sözlü ipucu yok.

## Senaryo

Düğün salonu (yeni mekân): krem kumaş pilili duvar, ahşap lambri, tavandan iki sıra bayrak süsü, arkada çiçekli kemer, beyaz örtülü yuvarlak masalar, kurdeleli giydirilmiş sandalyeler, ön planda kadrajın alt kenarını dolduran bir masa. Salonun sağ ucunda vestiyer (oyuk, askıda paltolar, tezgâh, "VESTİYER" tabelası, görevli kız).

**Düğün.** Kare 0: Hikmet Bey ile Defne bir masada; Hikmet Bey yan masadaki adama bakıyor, adam kaşığıyla çorbasını içiyor (0,3 sn'de hareket). Hikmet Bey eliyle yan masayı gösterir: "Defne, şu yan masadaki adamı ben tanıyorum." İkili plan: Defne: "Kim o, Hikmet Bey?" Hikmet: "İşte onu çıkaramıyorum. Gidip bir bakayım." ("Gidip"te masadan kalkar.) Sert kesme: Hikmet Bey adamın masasının yanında ayakta, eli masaya dayalı, öne eğilip yüzüne uzun uzun bakar: "Kusura bakmayın, biz sizinle tanışıyor muyuz?" Insert: adamın yüzü büyük, gözlerini kısar: "Bu gözleri bir yerden tanıyorum ama çıkaramadım." İkili plan (ikisi birbirine bakar), anlatıcı (Defne'nin sesi, kuyruksuz balon, kimsenin ağzı oynamaz): "İkisi yirmi yıldır, haftanın beş günü, sabah yarım saat, akşam yarım saat, birbirinden bir metre uzakta bulunuyor."

**Düğün biterken.** 48 px hap "DÜĞÜN BİTERKEN"; geniş plan: Hikmet Bey yine kendi masasında; adam kalkar, sağa yürüyüp kadrajdan çıkar (yan görünüş; kulağının arkasında beyaz tutam, ensede ben). Bakış kesmesi: vestiyer, adam arkadan; görevli raftan paltoyu alıp tezgâha koyar, adam uzanır. Insert: adamın başının arkası büyük: koyu saç, sağ kulağının arkasında beyaz tutam, ensede ben, ceket yakası. Sert kesme: Hikmet Bey avucuyla alnına vurur: "Hay Allah, tabii ya! Nasıl da çıkaramadım?" İkili plan: Defne: "Hikmet Bey, bu adamı nereden tanıyorsunuz?" Hikmet Bey bilmiş bilmiş gülümser.

Sayaç (10 sn): ikili plan, doğrusal itme 1,3 → 1,42 (Defne eli çenesinde düşünür, Hikmet Bey vestiyere bakar); son 4,4 sn vestiyer, adam arkadan, paltosu kolunda, doğrusal itme 1,22 → 1,34. (Kesim.)

- **Logline:** Hikmet Bey bir düğünde yan masadaki adamı tanıyor ama çıkaramıyor; adam da onun gözlerini tanıyor; adam vestiyere yürürken Hikmet Bey arkasından bakınca hatırlıyor.
- **Akılda kalacak tek şey:** Yirmi yıl bir metre arayla durup birbirinin yüzünü bilmemek: biri hep öbürünün arkasında.
- **Kart:** `İki adam birbirini tanıyor.` (27) / `Nereden tanıdıkları bilinmiyor.` (31; 4 Ara: eksiltili kart tam cümle oldu).
- **Referans cevap (arşiv, kesilir):** Adam, Hikmet Bey'in yirmi yıldır bindiği servisin şoförü; Hikmet Bey hep arkasında oturur, ensesini görür; şoför onu yalnız dikiz aynasından, bir çift göz olarak bilir.
- **Kadro:** Hikmet Bey, Defne (ve anlatıcı sesi); yan karakterler: yan masadaki adam (`b106_adam`, Kerem'in kartından: kahve takım, kırmızı kravat, koyu kır saç, kalın bıyık; arkadan görünüşü `b106_adam_arka` + `arkaBas`), vestiyer görevlisi (`b106_vestiyer`, Defne'nin kartından, sessiz). Kerem, Necmi yok.
- **Kimlik kilidi:** Adamın sağ kulağının arkasında beyaz tutam, ensesinde (ortanın biraz solunda) koyu ben. Önden: tutamın ucu sağ kulağının (ekranda sol) arkasından görünür; yandan (yürüyüş): tutam ve ben; arkadan: tutam ekranda sağ kulakta, ben ensede. Üç çizim fonksiyonu tek yerde: `onDetay`, `yanDetay`, `arkaBas`.
- **Yasak nesneler:** servis, otobüs, direksiyon, dikiz aynası hiçbir yerde yok (sahnede ayna yok).
- **Döngüler:** tavandaki bayrak süsü, masalardaki mum alevi, vestiyerde sallanan askılar.
- **Sızıntı yasağı:** "servis", "şoför", "otobüs", "ayna", "direksiyon", "ense" kesimden önce sözde ve ekranda yok.

| # | ≈ sn | Yer | Ana eylem | Kamera | Kesme |
|---|---|---|---|---|---|
| 1 Kanca | 0–3,17 | İki masa | Adam çorba içer; Hikmet gösterir; h1 | 1,2x | — |
| 2 İkili | 3,17–7,77 | Hikmet + Defne | d0, h2; Hikmet kalkar | 1,3x | sert |
| 3 Yüz yüze | 7,77–12,40 | Hikmet + adam | Eğilir, yüzüne bakar; h3 | 1,3x | sert |
| 4 Göz | 12,40–15,51 | Adamın yüzü (insert) | Gözlerini kısar; a1 | 1,0x | sert |
| 5 Anlatıcı | 15,51–22,04 | Hikmet + adam | d1 (ses dışarıdan) | 1,2 → 1,28x | sert |
| 6 Atlama | 22,04–24,14 | İki masa | Hap; adam kalkar, sağa çıkar | 1,2x | sert |
| 7 Vestiyer | (10 Ara: kaldırıldı) | | | | |
| 8 Ense | (10 Ara: kaldırıldı) | | | | |
| 9 Tabii ya | 26,64–30,42 | Hikmet + Defne | Alnına vurur; h4 | 1,45x | sert |
| 10 Soru | 30,42–38,35 | Hikmet + Defne | d2; sayaç başlar, itme | 1,3 → 1,42x | sert |
| 11 Sayaç insert | 38,35–43,0 | Vestiyer | Adam paltoyla, itme | 1,22 → 1,34x | sert |
| — Kesim | ≈ 42,75 | | `cevapsiz.mjs` | | |

| id | Konuşan | Replik | Kelime | sn (ölçülen) |
|---|---|---|---|---|
| h1 | Hikmet | Defne, şu yan masadaki adamı ben tanıyorum. | 7 | 0,30–2,94 |
| d0 | Defne | Kim o, Hikmet Bey? | 4 | 3,29–4,48 |
| h2 | Hikmet | İşte onu çıkaramıyorum. Gidip bir bakayım. | 6 | 4,83–7,65 |
| h3 | Hikmet | Kusura bakmayın, biz sizinle tanışıyor muyuz? | 6 | 9,15–12,10 |
| a1 | Adam (Ahmet +2% / −22 Hz) | Bu gözleri bir yerden tanıyorum ama çıkaramadım. | 7 | 12,55–15,29 |
| d1 | Anlatıcı (Defne'nin sesi) | İkisi yirmi yıldır, haftanın beş günü, günde en az bir saat, birbirinden bir metre uzakta bulunuyor. | 16 | 15,89–21,16 |
| h4 | Hikmet | Hay Allah, tabii ya! Nasıl da çıkaramadım? | 7 | 24,46–27,58 |
| d2 | Defne | Hikmet Bey, bu adamı nereden tanıyorsunuz? | 6 | 28,08–30,27 |
| d3 | Defne | Buldum! Adam, Hikmet Bey'in servis şoförü. (arşiv) | 6 | 43,05–45,67 |
| d4 | Defne | Hikmet Bey yirmi yıldır onu arkadan görüyor; adam da onu yalnız dikiz aynasından. (arşiv) | 13 | 46,02–50,20 |
| d6 | Defne | Bunu her sabah serviste uyuyan birine gönder. (arşiv) | 7 | 50,91–53,38 |

**Süre (tahmini, render sonrası kapıyla doğrulanacak):** "Buldum!" öncesi 60 kelime (sınır 80); "Buldum!" 43,05 sn (sınır 48); kesilmiş film ≈ 42,75 + takip kartı ≈ 45 sn.

**Taslağa göre değişenler (şartlar ve cevap aynı)**
- "sabah akşam yarımşar saat" → "sabah yarım saat, akşam yarım saat": whisper "yarımşar"ı "yarım şarj" duydu. Anlam aynı.
- "Tabii ya!" → "Hay Allah, tabii ya! Nasıl da çıkaramadım?": "Ah," ile başlayan sürümde "Ah" yutuldu; T ile başlayan satır tuzağından da kaçınıldı.
- Anlatıcı satırı Defne'nin sesiyle, ekranda kimsenin ağzı oynamadan (Defne o planda yok); soru ise Defne'nin sahnedeki sözü. (4 Ara, bağımsız göz: satır artık balonsuz anlatıcı yazısı, açık yazı + koyu kontur; yuz/anl planlarında Defne kadrajın tamamen dışında.)

## Beş test (kullanıcının ölçütü) ve ilk akla gelen cevap
- **İlk akla gelen cevap (tahminim):** "Aynı serviste / otobüste her gün yan yana oturan iki yolcu" (ya da "aynı asansör"). Bu yanlış: yan yana oturan yolcular birbirinin yüzünü tanır. Doğrusu için biri hep öbürünün arkasında, öbürü onu yalnız gözlerinden (aynadan) görüyor olmalı. "Sabah akşam yarım saat" işe gidiş gelişi düşündürür ama şoför–yolcu ve "yüzü değil enseyi, göz değil yüzü" çıkarımı ayrıca gerekir.
- Elemeyle sırıtmıyor: seçenek dizisi yok.
- Hiçbir replik cevabı söylemiyor ("arkadan", "ense", "ayna" sözde yok).
- "Ama niye?": anlatıcı Defne'nin sesi, sahnede söylemiyor; adamın düğünde olması olağan.
- İpucu görülse de çıkarım gerekir: ense insertı "arkadan tanıyor" der, "nereden"i söylemez; gözler insertı tek başına bir şey anlatmaz.

## Kritik (stil kareleri, 3 Ara; tam render gece)
Düzeltilenler: oturanların bacakları örtünün altından görünüyordu → masanın arkasındakiler zemin çizgisinde kırpılıyor (`altKes`); masa ortasındaki uzun çiçek adamın yüzünü örtüyordu → alçak çiçek + mum (alev döngüsü); arkadaki dans eden çift yüzlerin yanında kalabalık yapıyordu → kaldırıldı, kemer küçüldü; arkadan baş "yüzsüz yüz" gibi okunuyordu → saç kulak memesine kadar iner, ensede dar deri bandı ve ben; alna vurma görünmüyordu (baş kollardan sonra çiziliyor) → kol ve avuç başın üstüne yeniden çiziliyor, yol dışarıdan yay çizer; geniş ve ikili planlarda zemin %30'u aşıyordu → masalar yaklaştı, kadraj aşağı indi, ön plana masa eklendi; "VESTİYER" tabelası kartın ve adamın başının altında kalıyordu → sola ve aşağı alındı; zaman hapı Hikmet'in saçına değiyordu → y 562.
Bağımsız göz: gece, kesilmiş film üzerinde yapılacak.

**Görsel-mantık düzeltmesi (4 Ara, kullanıcı notu):** Yüz yüze planda Hikmet Bey adamın solundaydı ve kameraya bakıyordu; tutamın olduğu taraftaydı. Artık adamın karşısında, tutamın öbür tarafında (ekranda adamın sağı) ayakta duruyor: yan görünüş, adama dönük, öne eğik, eli adamın masasında. Adamın başı ve gözleri ona dönüyor. Göz insertı Hikmet Bey'in bakış açısı: adam kameraya, hafif yukarı bakıyor; tutam bu açıdan görünmediği için insertte çizilmiyor. Düğün biterken adam kalkınca ve sayaç boyunca Hikmet Bey yan görünüşte başını sağa, vestiyere çeviriyor (önden görünüşte kalın gözlük yüzünden bakış seçilmiyordu).
Koordinatör notu (4 Ara): anlatıcı satırı d1 kutusuz yazıdan kanal standardı kuyruksuz anlatıcı kutusuna döndü (altyazı kutusu, sol şerit; ağız oynamaz). Açılışta (grup/ikili) adamın başı Hikmet Bey'in masası tarafına, aşağı kaşığa dönük; tutam başın arkasına döndüğü için bu planlarda önden ucu çizilmiyor.

## Kullanıcı düzeltmesi (10 Ara 2026): ipucu göze sokulmasın

Kullanıcının notu: "sabah yarım saat akşam yarım saat" ayrıntısı ve adamın arkasına yaklaşan planlar cevabı fazla gösteriyor.

- **Replik (d1) ve açıklama:** "sabah yarım saat, akşam yarım saat" → "günde en az bir saat". "Birbirinden bir metre uzakta bulunuyor" kaldı
  (kullanıcının önerdiği "karşılaşıyorlar" yerine: ikisi hiç yüz yüze gelmiyor, bilmecenin özü bu). Açıklamada "adam vestiyere yürürken"
  → "adam masadan kalkıp giderken".
- **Çıkan planlar:** vestiyer (7), ense yakın çekimi (8) ve sayacın son 4,4 saniyesindeki vestiyer planı (11).
- **Yeni 6. plan (21,26–24,16, kesmesiz):** "DÜĞÜN BİTERKEN" hapı; adam yan masadan kalkar, sırtı Hikmet Bey'in masasına dönük sağa yürür;
  kamera onunla açılır (1,1 → 1,0x, 705 → 820). Hikmet Bey yandan, arkasından bakar. Adam kadrajdan çıkarken sert kesme: "Hay Allah, tabii ya!"
  Tutam ve ben yalnız bu yürüyüşte, küçük ölçekte görünür.
- **Sayaç:** ilk 5,6 sn ikili plan (aynı); son 4,4 sn geniş plan: iki masa, adamın sandalyesi boş; Hikmet Bey o yöne bakar (1,1 → 1,16x).
- **Süre:** h4 aralığı 5 → 3,3 sn. "Buldum!" 40,57 sn; kesilmiş film 42,7 sn (önce 45,0).
- **Kulakla kontrol:** d1'in yeni okunuşu ("günde en az bir saat" vurgusu; whisper 16 kelimenin hepsini doğru duydu).
- Vestiyer, vestiyerci ve ense çizim işlevleri `engine/b106.js` içinde duruyor ama sahne listesinde yok.
