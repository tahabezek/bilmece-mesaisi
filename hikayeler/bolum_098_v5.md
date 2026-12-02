# 098 · Tıpatıp (v5 storyboard, cevapsız tasarım, hikâye bilmecesi, 2026-12-03)

Kaynak: `hikayeler/bolum_098-103.md` § 098 (kart, şartlar, referans cevap, video notu, sızıntı, açıklama). Sahne: `engine/b098.js`. Bölüm dosyası: `bolumler/098-tipatip.json` (`cevapsizTasarim: true`, `cdShare` yok, `sira: 60.1`). Sayaç 10 sn, `countdown: "d3-0.3"` (sözlü ipucu yok). Biçim: hikâye bilmecesi (kesilmiş film 40–55 sn, "Buldum!" ≤ 48 sn, "Buldum!" öncesi ≤ 80 kelime).

## Senaryo

Hikmet Bey'in odası. Düz petrol duvar; solda İstanbul manzaralı pencere (martı), ortada duvar saati, sağda gri dosya dolabı. Ahşap masanın arkasında Hikmet Bey, sağ ucunda depo sorumlusu Sinan; masanın sol yanında, pencerenin önünde Defne. Masada bir çay bardağı (buhar), mavi tükenmez kalem ve iki izin kâğıdı; Sinan'ın eli kâğıtların üstünde.

Sinan kâğıtları Hikmet'in önüne iter: "Depodan iki izin kâğıdı getirdim, Hikmet Bey. İkisinde de sizin imzanız var." Hikmet'e yakın plân: "Bunu hatırlıyorum." (sol eli birinci kâğıda dokunur) "Bunu ise hiç hatırlamıyorum." (sağ eli ikinciye; başını sallar). Insert, masa üstten: iki kâğıt yan yana, ikisinde de aynı uzun kıvrımlı mavi imza ve kırmızı kaşe; birincide tarih mavi ("12.11"), ikincide siyah ("26.11"). Defne'nin parmağı ikinci tarihe gelir: "Bu kâğıtta tarih başka renk kalemle yazılmış." Hikmet: "Doğru, tarihleri hep sekreterim yazar." ("sekreterim"de kâğıtları alıp Defne'ye uzatır). Defne'ye yakın plân, iki kâğıt iki elinde yan yana: "Kâğıt aynı, kaşe de yerinde." Kâğıtları üst üste koyar, pencereye kaldırır. Insert, cam: arkadan ışık alan iki kâğıt; Defne'nin parmağı üstteki kâğıdı iter, iki imza kayıp tek çizgi olur (kahraman an). Hikmet (kadraj dışı): "Çizgisi çizgisine, kıvrımı kıvrımına aynı." Sinan'la Hikmet: "Gördünüz mü?" (avuçlar açık) "Bir tek kalem farkı vardı," (kaleme işaret) "o da açıklandı. İmzalar birebir aynı;" (iki işaret parmağı yan yana) "ikisi de sizin." (avuç Hikmet'e). İkili plân, Defne kâğıtları camda tutar: "Hayır Sinan, biri sahte." Hikmet: "Neden bu kadar eminsin?"

Sayaç (grup, doğrusal itme): Defne kâğıtlar camda, onlara bakar, parmağı yanağında düşünür; Hikmet eli çenesinde, sonra omuz silker; Sinan omuz silker, sonunda iki kez başını sallar. (Kesim.)

- **Logline:** İki izin kâğıdında Hikmet Bey'in imzası var; birini hatırlıyor, öbürünü hatırlamıyor. Tarih farkı açıklanır, kâğıt ve kaşe aynı, cama tutulunca imzalar tek çizgi olur. Sinan "ikisi de sizin" der, Defne "biri sahte" der ama nedenini söylemez.
- **Akılda kalacak tek şey:** Aynı imza iki kez aynı atılmaz.
- **Kart:** `İki imza çizgisi çizgisine aynı.` (32) / `Defne: "Biri sahte." Neden emin?` (32).
- **Referans cevap (arşiv, kesilir):** Kimse aynı imzayı iki kez çizgisi çizgisine aynı atamaz; elle atılan imzalar hep biraz ayrışır. Tam örtüşme biri öbürünün üstünden, cama tutularak çizildiğini gösterir. İlk akla gelen "tarih başka kalemle" yanlış; o açıklandı.
- **Kadro:** Hikmet Bey, Defne, Sinan. Necmi ve Kerem yok.
- **Sinan'ın çizimi:** cast.js'e dokunulmadı. `b098.js` içinde Kerem'in (`genc`) kartından türetilen `b098_sinan`: aynı `drawCharacter`, oran ve iskelet; dağınık kısa siyah saç, kalın bıyık, gözlüksüz, gri-mavi düğmeli iş önlüğü (Kerem'in kapüşonu ve kotu yok). Yüz ifadesi hafif gülümseyen, kaşları yumuşak (kötü adam çizilmedi).
- **Sinan'ın sesi:** Ahmet, `pitch +10Hz`, `rate +3%` (Hikmet: −6 Hz, −4%). Formant ve son işlem yok. Satırlar JSON'da `who: "hikmet"` (voices.json'a dokunmamak için); dudak ve balon kuyruğu `build`'de Sinan'a bağlanır.
- **İmza:** tek yol fonksiyonu (`imzaYolu`), iki kâğıtta birebir aynı; yalnız kâğıt üstündeki yeri (ve kaşenin yeri) iki kâğıtta birkaç milimetre farklı. Cama tutulunca üstteki kâğıt kayar, imzalar tek çizgi gibi oturur; kâğıt kenarları ve kaşeler hafif kaymış kalır (iki ayrı kâğıt olduğu görünür). Titreme, baskı farkı, "sahte" damgası yok; hangisinin sahte olduğu hiçbir karede belli değil.
- **Mekân:** `b098_oda`. Döngüler: pencerede martı, duvar saati, çaydan buhar.
- **Nesneler:** iki izin kâğıdı (kahraman: masa insertinde ekranın 770 px'i, cam insertinde imza ≈ 520 px), tükenmez kalem, çay bardağı.
- **Sızıntı yasağı:** "kopya", "üstünden", "iki kez", "taklit", "örtüş" kesimden önce sözde ve ekranda yok. Defne'nin cama tutmasının sahtecinin yöntemi olduğuna değinilmez.
- **Kare 0:** Kart; grup plânı 1,20x; masada iki kâğıt, Sinan'ın eli üstlerinde; üç yüz görünür. 0,3 sn'de kâğıtlar Hikmet'e doğru kayar; ses 0,30 sn'de.

| # | ≈ sn | Yer | Ana eylem (nesneyle) | Döngüler | Kamera | Kesme |
|---|---|---|---|---|---|---|
| 1 Kanca | 0–4,94 | Grup | s1: Sinan kâğıtları iter, eli çekilir; Hikmet "imzanız"da kâğıtlara eğilir. | martı, saat, buhar | 1,22 → 1,25x | (yok) |
| 2 Hikmet | 4,94–8,24 | Hikmet, Sinan, kâğıtlar | h1: sol el birinci, sağ el ikinci kâğıda dokunur; "hiç"te baş sallar. | saat, buhar | 1,40x | sert kesme |
| 3 Masa insert | 8,24–10,84 | iki kâğıt üstten | d1: parmak ikinci tarihe gelir, "renk"te dokunur. | buhar | 1,0 → 1,04x | sert kesme |
| 4 Hikmet | 10,84–13,89 | Hikmet, Sinan | h2: baş sallar; "sekreterim"de kâğıtları alıp Defne'ye uzatır. | saat, buhar | 1,40x | sert kesme |
| 5 Defne | 13,89–16,49 | Defne, pencere | d2: iki kâğıt yan yana; "kaşe"de baş sallar; üst üste koyar, cama kaldırır. | martı | 1,45x | sert kesme |
| 6 Cam insert (kahraman) | 16,49–19,98 | cam, iki kâğıt | Parmak üstteki kâğıdı iter (16,65–17,35), imzalar tek çizgi; h3. Sonra imzaya doğrusal itme. | martı | 1,0 → 1,12x | sert kesme |
| 7 Sinan | 19,98–27,02 | Sinan, Hikmet | s2: avuçlar, kaleme işaret, iki parmak yan yana, avuç Hikmet'e. | buhar, saat | 1,45 → 1,50x | sert kesme |
| 8 İkili | 27,02–30,56 | Defne (kâğıtlar camda), Hikmet | d5: baş sallar; h4: Hikmet avucu açık. | martı, saat | 1,36 → 1,38x | sert kesme |
| 9 Sayaç (10 sn) | 30,56–40,56 | Grup | Defne düşünür; Hikmet eli çenede, omuz silker; Sinan omuz silker, başını sallar. | martı, saat, buhar, doğrusal itme | 1,20 → 1,27x | sert kesme |
| — Kesim | 40,74 | | `cevapsiz.mjs` | | | |
| 10 Buldum (arşiv) | 40,86 | Defne | sıçrama, ışınlar | | 1,50x | |
| 11 Cevap (arşiv) | 44,4–52,3 | Grup | Defne anlatır; çağrı. | | 1,22x | |

| id | Konuşan | Replik | Kelime | sn (ölçülen) |
|---|---|---|---|---|
| s1 | Sinan | Depodan iki izin kâğıdı getirdim, Hikmet Bey. İkisinde de sizin imzanız var. | 12 | 0,30–4,71 |
| h1 | Hikmet | Bunu hatırlıyorum. Bunu ise hiç hatırlamıyorum. | 6 | 5,06–8,01 |
| d1 | Defne | Bu kâğıtta tarih başka renk kalemle yazılmış. | 7 | 8,36–10,66 |
| h2 | Hikmet | Doğru, tarihleri hep sekreterim yazar. | 5 | 10,96–13,66 |
| d2 | Defne | Kâğıt aynı, kaşe de yerinde. | 5 | 14,01–15,67 |
| h3 | Hikmet | Çizgisi çizgisine, kıvrımı kıvrımına aynı. | 5 | 16,97–19,75 |
| s2 | Sinan | Gördünüz mü? Bir tek kalem farkı vardı, o da açıklandı. İmzalar birebir aynı; ikisi de sizin. | 16 | 20,10–26,69 |
| d5 | Defne | Hayır Sinan, biri sahte. | 4 | 27,14–28,66 |
| h4 | Hikmet | Neden bu kadar eminsin? | 4 | 29,01–30,56 |
| d3 | Defne | Buldum! Kimse aynı imzayı çizgisi çizgisine aynı atamaz. (arşiv) | 8 | 40,86–44,40 |
| d4 | Defne | Elle atılan imza hep biraz ayrışır. Biri öbürünün altına konup cama tutularak çizilmiş. (arşiv) | 13 | 44,75–49,66 |
| d6 | Defne | Bunu imzasına güvenen birine gönder. (arşiv) | 5 | 50,36–52,34 |

**Süre:** "Buldum!" öncesi 64 kelime (sınır 80). "Buldum!" 40,86 sn (sınır 48). Kesilmiş film ≈ 43,0 sn.

**Şartların filmdeki yeri (kesilmiş sürüm)**
- Sinan iki izin kâğıdı getirir, ikisinde Hikmet'in imzası: kare 0, s1, masa insertinde iki imza.
- Tükenmez kalem: imzalar ince, düz mavi tükenmez çizgisi; masada mavi tükenmez kalem (açıklamada yazılı).
- Biri hatırlanıyor, öbürü hatırlanmıyor: h1, iki dokunuş.
- Tarih başka renk, sekreter yazar: masa insertinde mavi/siyah tarih, d1, h2.
- Kâğıt aynı, kaşe yerinde: d2, iki elde yan yana iki kâğıt.
- Cama tutma, çizgisi çizgisine: cam insertinde kayıp oturan imzalar, h3, kart.
- Yanlış kuram ve "Biri sahte": s2, d5 (gerekçe yok); soru h4 ve kart.

**Taslağa göre değişenler (şartlar ve cevap aynı)**
- Hikmet'in "Tarihleri hep sekreterim yazar." repliği "Doğru, …" ile başlar (TTS'te satır başı T kırpılıyor).
- Sinan'ın kuramı "Bir tek kalem farkı vardı, o da açıklandı." (satır içi cümle T ile başlamasın).
- Defne'nin "Biri sahte." repliği "Hayır Sinan, biri sahte." (3 kelimeden kısa satır yutulabiliyor).
- Soru Hikmet'in ağzından: "Neden bu kadar eminsin?" (film soruda biter; Defne cevap vermez).
- Hızlar: Hikmet temel (−4%), Sinan +3%, Defne temel (+12%). Formant yok.

**Kritik ve bağımsız göz (3 Ara)**
- Kendi turum (kesilmiş film, 1 fps): (1) kare 0 ve sayaçta Sinan'ın yüzü sağ kenarda yarım kalıyordu, camdaki kâğıt sol kenara yapışıktı → kadro sıkıştırıldı (Defne 560, Hikmet 835, Sinan 1050), grup 1,20x, sayaç itmesi 1,20 → 1,27x; (2) masa insertinin yarısı boş masaydı → kâğıtlar 0,96 ölçek, aşağı alındı; (3) Hikmet'in yakın plânında balon dokunduğu kâğıtların üstündeydi → 1,40x, kadraj 45 px aşağı.
- Bağımsız göz (yapıma katılmamış alt ajan, 1 fps kare). Uygulananlar: "Kâğıt aynı, kaşe de yerinde"de balon kâğıtların kaşesini örtüyordu → Defne plânı 1,45x, kâğıtlar balonun üstünde; masa insertinde Defne'nin kolu ikinci imzayı örtüyordu → parmak sağ üstten gelir, tarihin yanına değer; h4 balonu sayaç rozetine biniyordu → balon sayaçtan önce söner (1,25 sn); açılış durağandı → Sinan kâğıtları 120 px iter (0,3–0,9 sn), Hikmet 0,75 sn'de kâğıtlara eğilir.
- Uygulanmayanlar: "aynı" kartta ve iki replikte geçiyor, kolaylaştırıyor dedi; kart ve Sinan'ın kuramı belgede şart olarak verildiği için değişmedi. Sinan'ın masanın arkasında durması; sayaç hapının Defne'nin elinin altına düşmesi (093 ile aynı yerleşim); "BİLMECE #60.1" rozeti (sıra koordinatörün, rozet ortak kart).