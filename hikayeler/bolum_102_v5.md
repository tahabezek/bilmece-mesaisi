# 102 · İki saat (v5 storyboard, cevapsız tasarım, hikâye bilmecesi, 2026-12-03)

Kaynak: `hikayeler/bolum_098-103.md` § 102 (kart, şartlar, referans cevap, video notu, sızıntı, açıklama). Sahne: `engine/b102.js`. Bölüm dosyası: `bolumler/102-iki-saat.json` (`cevapsizTasarim: true`, `cdShare` yok, `sira: 76`). Sayaç 10 sn, `countdown: "d3-0.3"` (sözlü ipucu yok). Biçim: hikâye bilmecesi (kesilmiş film 40–55 sn, "Buldum!" ≤ 48 sn, "Buldum!" öncesi ≤ 80 kelime).

## Senaryo

Açık ofis, öğleden sonra. Düz çizgili petrol duvar; solda İstanbul manzaralı pencere (martı), ortada duvar saati (15.12), sağda pano; sağda Defne'nin masası (monitör, kalemlik, çay). Solda Necmi, ortada Defne (telefonu iki elinde), sağda masanın arkasında Hikmet Bey.

Kare 0: telefon titrer, ekranı yanar; Defne kaldırır, Necmi ve Hikmet ekrana eğilir. Defne: "Hikmet Bey, Tolga gruba yazmış. Grip olmuş, bugün evdeymiş." Insert, telefon ekranı (yeşil-beyaz sohbet, grup "Satış Ekibi"): Necmi'nin sabahki "Günaydın!"ı, altında Tolga: "Grip oldum, bugün evdeyim." Necmi (kadraj dışı, kuyruk solda): "Kanıt diye yatağından fotoğraf da göndermiş." ("fotoğraf"ta fotoğraf gelir, sohbet yukarı kayar). Defne'nin parmağı fotoğrafa dokunur, fotoğraf tam ekran açılır (kahraman an): yatak köşesi ve yastık, komodinde ilaç kutusu ve blister, duvara yaslı iş telefonu (ekranda yalnız 14.10 ve 03.12), önde kadranı açık, kurma kollu kol saati (15.10), su bardağı. İki saat ~1,6 sn hiçbir şey kıpırdamadan okunur. Hikmet (kadraj dışı, kuyruk sağda): "Babasından kalma kurmalı saati bu." ("kurmalı"da parmağı kurma kolunu gösterir, kadrana değmez). Hikmet'e yakın plan: "Dün ofiste ikisi de aynı saati gösteriyordu;" (iki parmak) "bizzat baktım." (el göğsünde). Necmi'ye yakın plan, duvar saati kadrajda: "Bakın, kol saati doğru gidiyor." (duvar saatini gösterir) "Bence telefonu bozulmuş." Insert, telefon: Defne yazar ("Yazıyorum: Tolga, telefonun bir saat geri."), yazı alanı kelime kelime dolar, gönderir; Tolga cevap verir: "Bozuldu herhalde, sabahtan beri böyle." Hikmet okur: "Cevap yazdı: bozuldu herhalde, sabahtan beri böyle." Defne'ye yakın plan, telefonu indirir, odaya: "Hayır, bozuk değil." İkili (Necmi, Defne), Necmi omuz silker: "Bozuk değilse telefon neden bir saat geri, kol saati neden değil?"

Sayaç (grup, doğrusal itme): Defne telefona bakar, parmağı yanağında; Hikmet eli çenede, sonra omuz silker; Necmi duvar saatine, sonra kendi kol saatine bakar. Son 4,8 sn: Defne'nin telefonunda fotoğraf, iki saatin arasına doğrusal itme. (Kesim.)

- **Logline:** Tolga "grip oldum, evdeyim" yazıp kanıt diye fotoğraf gönderir; fotoğrafta babasından kalma kurmalı kol saati 15.10, iş telefonu 14.10. Dün ikisi aynıydı; Tolga "telefon bozuldu" der, Defne "bozuk değil" der.
- **Akılda kalacak tek şey:** Telefon saati kendi ayarlar, kurmalı saat ayarlamaz.
- **Kart:** `Telefon bir saat geri,` (22) / `kol saati değil. Neden?` (23).
- **Referans cevap (arşiv, kesilir):** Telefon bulunduğu yerin saatine kendisi geçer; kurmalı saat evdeki saatte kalır. Türkiye'nin her yerinde saat aynıdır. Telefon bir saat geriyse Tolga Türkiye'den bir saat geri bir ülkede: evde değil.
- **Kadro:** Hikmet Bey, Defne, Necmi. Tolga görünmez, sesi yok (yalnız mesajları ve fotoğrafı). Kerem yok.
- **Mekân:** `b102_ofis`. Döngüler: pencerede martı, duvar saati (saniye), çaydan buhar.
- **Kahraman nesne:** Tolga'nın fotoğrafı (`fotoCiz`, tek fonksiyon; sohbette kırpık önizleme, tam ekranda 728 × 1100). Kol saati kadranı ≈ 250 px, telefon rakamları 58 px. Yurt dışı çağrışımı yok: düz desenli duvar, yatak, komodin; telefon ekranında operatör, dil, konum simgesi yok.
- **Sohbet arayüzü:** genel yeşil başlık, bej zemin, beyaz gelen ve açık yeşil giden balonlar; logo ve birebir arayüz yok. Defne'nin telefonunun durum çubuğunda 15.12 (Türkiye saati; kol saatini ve duvar saatini doğrular).
- **Sızıntı yasağı:** "yurt dışı", "yurtdışı", "ülke", "saat dilimi", "otomatik", "kendiliğinden" kesimden önce sözde ve ekranda yok (`denetim.mjs`: 55 yazı tarandı, temiz).
- **Kare 0:** kart; grup 1,25x; Defne'nin elinde telefon, iki yüz ona dönük, üç yüz görünür. 0,28 sn'de telefon titrer ve yanar ("pop"), 0,3 sn'de ses.

| # | ≈ sn | Yer | Ana eylem (nesneyle) | Döngüler | Kamera | Kesme |
|---|---|---|---|---|---|---|
| 1 Kanca | 0–1,38 | Grup | Telefon titrer, yanar; Defne kaldırır, ikisi eğilir. | martı, saat, buhar | 1,25x | (yok) |
| 2 Sohbet + foto (kahraman) | 1,38–10,09 | telefon | Mesajlar; "fotoğraf"ta fotoğraf gelir; 6,4'te dokunuş, tam ekran; 6,8–8,4 iki saat kıpırdamaz; "kurmalı"da parmak kurma kolunda. | (sohbet kayması) | 1,0 → 1,04x | sert kesme |
| 3 Hikmet | 10,09–14,47 | Hikmet, monitör | h3: iki parmak, el göğüste. | buhar, saat | 1,45x | sert kesme |
| 4 Necmi | 14,47–19,01 | Necmi, duvar saati | n3: duvar saatini gösterir, baş sallar. | saat, martı | 1,45x | sert kesme |
| 5 Sohbet 2 | 19,01–26,28 | telefon | d2: yazı alanı dolar, gönder; cevap gelir; h4; doğrusal itme. | — | 1,0 → 1,06x | sert kesme |
| 6 Defne | 26,28–27,81 | Defne | d5: telefonu indirir, odaya bakar, baş sallar. | saat | 1,45x | sert kesme |
| 7 İkili | 27,81–32,90 | Necmi, Defne | n4: Necmi omuz silker (soru). | martı, saat | 1,38 → 1,40x | sert kesme |
| 8 Sayaç | 32,90–37,60 | Grup | Defne düşünür; Hikmet eli çenede, omuz silker; Necmi duvar saatine, kendi saatine bakar. | martı, saat, buhar, itme | 1,25 → 1,31x | sert kesme |
| 9 Sayaç foto | 37,60–42,40 | telefon, fotoğraf | İki saatin arasına doğrusal itme. | — | 1,0 → 1,14x | sert kesme |
| — Kesim | 42,58 | | `cevapsiz.mjs` | | | |
| 10 Buldum (arşiv) | 42,70 | Defne | sıçrama, ışınlar | | 1,50x | |
| 11 Cevap (arşiv) | 46,4–52,1 | Grup | Defne anlatır; çağrı. | | 1,25x | |

| id | Konuşan | Replik | Kelime | sn (ölçülen) |
|---|---|---|---|---|
| d1 | Defne | Hikmet Bey, Tolga gruba yazmış. Grip olmuş, bugün evdeymiş. | 9 | 0,30–3,59 |
| n2 | Necmi | Kanıt diye yatağından fotoğraf da göndermiş. | 6 | 3,94–6,72 |
| h2 | Hikmet | Babasından kalma kurmalı saati bu. | 5 | 7,62–9,86 |
| h3 | Hikmet | Dün ofiste ikisi de aynı saati gösteriyordu; bizzat baktım. | 9 | 10,21–14,24 |
| n3 | Necmi | Bakın, kol saati doğru gidiyor. Bence telefonu bozulmuş. | 8 | 14,59–18,78 |
| d2 | Defne | Yazıyorum: Tolga, telefonun bir saat geri. | 6 | 19,13–21,53 |
| h4 | Hikmet | Cevap yazdı: bozuldu herhalde, sabahtan beri böyle. | 7 | 22,23–25,95 |
| d5 | Defne | Hayır, bozuk değil. | 3 | 26,40–27,53 |
| n4 | Necmi | Bozuk değilse telefon neden bir saat geri, kol saati neden değil? | 11 | 27,93–32,40 |
| d3 | Defne | Buldum! Telefon saati kendi ayarlar, kurmalı saat ayarlamaz. (arşiv) | 8 | 42,70–46,27 |
| d4 | Defne | Tolga evde değil; saati bir saat geri olan bir ülkede. (arşiv) | 10 | 46,62–49,37 |
| d6 | Defne | Bunu hasta izni alan birine gönder. (arşiv) | 6 | 50,07–52,10 |

**Süre:** "Buldum!" öncesi 64 kelime (sınır 80). "Buldum!" 42,70 sn (sınır 48). Kesilmiş film 44,9 sn.

**Şartların filmdeki yeri (kesilmiş sürüm)**
- Tolga gruba "Grip oldum, bugün evdeyim." yazar: sohbet insertı, d1.
- Kanıt diye yataktan fotoğraf: n2, fotoğraf (yatak köşesi, komodin, ilaç kutusu, kol saati, ekranı açık iş telefonu).
- Kurmalı, babadan kalma: h2, kurma kolu çizili ve parmakla gösterilir.
- Kol saati 15.10, telefon 14.10, ikisi de çalışıyor: fotoğraf (iki saat aynı karede); "kol saati doğru gidiyor" (n3, duvar saati 15.12 ile); Tolga'nın "sabahtan beri böyle" cevabı telefonun işlediğini söyler. Açıklamada "ikisi de çalışıyor".
- Dün ikisi aynıydı: h3.
- Saat farkı Defne'nin mesajında: sohbet 2 (giden balon "Tolga, telefonun bir saat geri.").
- Tolga: "Bozuldu herhalde, sabahtan beri böyle.": gelen balon, h4.
- Defne odaya, sesli: "Hayır, bozuk değil." (d5). Soru: n4 + kart.

**Taslağa göre değişenler (şartlar ve cevap aynı)**
- Mesajları ofistekiler okur: Defne Tolga'nın mesajını aktarır (d1), Necmi fotoğrafı (n2), Hikmet cevabı (h4).
- Hikmet'in belgedeki repliği ikiye bölündü: "Babasından kalma kurmalı saati bu." (fotoğrafın üstünde) ve "Dün ofiste ikisi de aynı saati gösteriyordu; bizzat baktım."
- Necmi'nin "Telefonu bozulmuştur." repliği "Bakın, kol saati doğru gidiyor. Bence telefonu bozulmuş." oldu: whisper ilk denemede satır başındaki "Kol"u "Hol" duydu (satır "Bakın" ile başlar); "kol saati doğru" "kol saati ileri" yanlış yolunu kapatır.
- Defne'nin mesajı sözle "Yazıyorum: Tolga, …" (satır T ile başlamasın). "Bozuk değil." → "Hayır, bozuk değil." (3 kelimeden kısa satır yutulabilir).
- Soru Necmi'nin ağzından: "Bozuk değilse telefon neden bir saat geri, kol saati neden değil?"
- Hızlar ses dosyasındaki karakter ayarları (Hikmet −4%, Necmi −10% + onaylı titreme, Defne +12%). Formant ve son işlem yok.

## Kritik (3 Ara)

**Kendi turum (1 fps, kesilmiş film; en kötü 3, düzeltildi, yeniden render edilip bakıldı):**
1. 1,4–5,0 sn: sohbet insertında ekranın yarısı boş bej, 4 sn neredeyse durağan → sohbet alttan dolar, üstte Necmi'nin sabahki "Günaydın!"ı; fotoğraf gelince mesajlar yukarı kayar.
2. 6,4–7,0 sn ve 19–22 sn: dokunan kol telefonu tutan kolla sahnenin altında V çiziyordu → dokunan kol aşağıdan dik gelir.
3. 6,8–10,1 ve 37,6–42,4 sn: tam ekran fotoğrafın altı kadrajın ~%30'u siyahtı → fotoğraf dikeyde 655'ten 1100'e uzadı (komodin ön yüzü, ikinci çekmece, zemin).

Ek: 15,0 sn'de Necmi'nin gösteren eli alnındaydı → başının yanında, duvar saatine işaret eder; telefon fotoğrafında kol saatinin kayışı telefona biniyordu ve "14.10" telefon kenarından taşıyordu → yerleşim ve punto düzeltildi; Hikmet'in "Cevap yazdı:" balon parçası 1,2 sn'de değişiyordu → bölünmez.

**Bağımsız göz (yapıma katılmamış alt ajan, 1 fps kare, kesilmiş film).** Puanlar: kanca 7, okunabilirlik 8, hareket 6, çeşitlilik 7, kompozisyon 5, anlaşılırlık 6, ipucu dengesi 6. İlk cevabı doğru cevaptı (birkaç saniyede). Uygulananlar: fotoğrafın altındaki siyah boşluk (yukarıda 3); insertta konuşan belli değil → balon kuyruğu kadraj dışındaki konuşana yatar (Hikmet sağ, Necmi sol; telefonu tutan Defne kuyruksuz); kare 33'te Necmi'nin balonu sayaçla üst üste → balon sayaç girmeden söner; 23–26 sn durağan → cevap gelince mesajlara doğrusal itme; fotoğrafta yatak okunmuyordu → yastık, yorgan üstü ve sarkan kenar çizildi; Hikmet'in yakın planında duvar saati sol kenarda yarımdı → kadraj 28 px sağa. Uygulanmayanlar: "Defne'nin 'bozuk değil' gerekçesi yok" (bilmecenin kendisi; gerekçe cevaptır); "kurma koluna dokunan el 'kurmalı'yı fazla vurguluyor" (kurmalılık şart, sözle zaten söyleniyor; el fotoğraftaki iki saatin 1,6 sn'lik durağanlığından sonra gelir ve yalnız hareket sağlar; koordinatörün kararına bırakıldı); sayaç dairesinin karakterlerin elinin üstüne düşmesi (098 ile aynı yerleşim); son kartın boşluğu (ortak takip kartı).
