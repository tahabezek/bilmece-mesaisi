# 111 · Haftada bir gün (v5 storyboard, cevapsız tasarım, mantık bilmecesi, 2026-12-03)

Kaynak: `hikayeler/bolum_104-112.md` § 111 (kitaptaki "Pinokyo"nun düzeneği; metin, ad, çizim kullanılmadı). Sahne: `engine/b111.js`. Bölüm dosyası: `bolumler/111-haftada-bir-gun.json` (`sira: 84`, `cevapsizTasarim: true`, `countdown: "d3-0.3"`, n1, `cdShare`, `disabled`, `denetim` yok).

## Senaryo

Ofisin köşesi: solda İstanbul manzaralı pencere, duvarda Elif'in pastel resmi (ev ve güneş; yazı yok), arkada Necmi Bey'in masası (çaydan buhar) ve dolap. Elif boyu büyüklere yetişsin diye sandalyenin üstünde ayakta durur. **Ekranda hiçbir yerde gün adı ya da günü ele veren nesne yok** (takvim, gazete, tarih yok; duvar saati yok).

Kare 0: kart; Hikmet Bey, Defne Hanım, Necmi Bey ve sandalyede Elif. Necmi Bey (gururla, eli torununun omzuna gider): "Benim torunum Elif haftanın altı günü yalan söyler, yalnız bir günü doğruyu." Elif "yalan"da yaramaz yüzle parmağını çenesine koyar. · Defne Hanım ile Hikmet Bey (Defne Hanım üç parmağını açar): "Elif üç gün art arda ofise uğradı ve her gün bize bir şey söyledi."

Bundan sonra alt yarıda **söz panosu**: en üstte oyunun kuralı (Necmi Bey: "Elif haftanın altı günü yalan söyler, yalnız bir günü doğruyu."), altında üç boş satır.
- 1. gün (Elif elinde balonla, yanında Necmi Bey): "Ben perşembe ve cuma günleri yalan söylerim."
- Zaman atlaması: yalnız pencere; ışık akşam → gece (ay) → sabah, "ERTESİ GÜN" hapı.
- 2. gün (elinde fırıldak, yanında Hikmet Bey): "Bugün günlerden salı, çarşamba ya da pazar."
- Zaman atlaması, "ERTESİ GÜN".
- 3. gün (elinde lolipop, yanında Defne Hanım): "Ben pazartesi ve cumartesi günleri yalan söylerim."
- Hikmet Bey ile Defne Hanım (pano yok): "Üç gün, üç söz. Elif haftanın hangi günü doğruyu söylüyor?"

Sayaç: dördü + tam pano, doğrusal itme ×1,05. Hikmet Bey çenesine parmak, Defne Hanım yanağına parmak, Necmi Bey torununa bakar, Elif lolipopunu yalar, bakışı gezinir. (Kesim.)

- **Logline:** Necmi Bey'in torunu altı gün yalan, bir gün doğru söyler; üç gün art arda üç söz söyler. Hangi gün doğruyu söylüyor?
- **Akılda kalacak tek şey:** Hiçbir gün doğru olmasaydı iki söz birbirini tutmazdı; doğru gün üçünün içinde.
- **Kart:** `Altı gün yalan, bir gün doğru.` (30) / `Elif hangi gün doğru söylüyor?` (30). Cevabı söylemez.
- **Referans cevap (arşiv, kesilir):** cuma (günler çarşamba, perşembe, cuma).
- **Kendi çözümüm (belgeyle aynı):** Üç gün de yalan olsaydı 1. söz yalan → doğru gün perşembe ya da cuma; 3. söz yalan → doğru gün pazartesi ya da cumartesi: çelişki. Demek üç günden biri doğru gün. 2. gün doğru olamaz (söz doğruysa gün salı/çarşamba/pazar, ama 1. söz yalan olunca doğru gün perşembe/cuma). 1. gün doğruysa 3. söz yalan → doğru gün pazartesi ya da cumartesi; o zaman 2. gün salı ya da pazar olur ve 2. söz doğru çıkar: çelişki. 3. gün doğru: 1. söz yalan → doğru gün perşembe ya da cuma; 2. söz yalan → 2. gün salı/çarşamba/pazar değil: perşembe doğru gün olsaydı 2. gün çarşamba olurdu; demek doğru gün cuma, 2. gün perşembe.
- **İlk akla gelen (yanlış) tahmin:** pazar (2. gündeki listenin sonu, "tatil günü doğru söyler"), ya da 2. söz doğru sanılıp salı/çarşamba.
- **Elif (yan karakter, `b111_elif`; cast.js'e dokunulmadı, Defne Hanım'ın kartından türetildi):** baş 1 U, boy ≈ 2,3 U (büyükler ≈ 2,9 U), ölçek 168; iri gözler; koyu kestane saç, iki yanda kırmızı kurdeleli örgü (dosyadaki `orgu` çizimi); mercan-pembe elbise, beyaz çorap, kırmızı ayakkabı. Kıyafeti üç gün aynı; günü değiştiren yalnız elindeki oyuncak (balon, fırıldak, lolipop: hiçbiri günle ilgili değil). Yaramaz, sevimli; yalan oyun olarak işlenir.
- **Ses (edge-tts pitch/rate, son işlem yok):** Elif = Emel +40 Hz, +0%. Necmi Bey ve Hikmet Bey `voices.json` ayarında. Defne Hanım d1 −2% (hız sınırı).
- **Döngüler:** pencerede martı, çaydan buhar, Elif'in oyuncağı (salınan balon, dönen fırıldak).
- **Sızıntı yasağı:** "cuma", "çarşamba ve perşembe" yan yana, gün yazan nesne. Ekranda gün adları yalnız Elif'in sözlerinde (ifadenin kendisi). JSON `sizinti`: CUMA GÜNÜ DOĞRU, DOĞRU GÜN CUMA, ÇARŞAMBA VE PERŞEMBE.

| # | ≈ sn | Yer | Ana eylem | Kamera | Kesme |
|---|---|---|---|---|---|
| 1 Kanca | 0–5,67 | dördü, sandalyede Elif | n1; Necmi Bey'in eli Elif'in omzunda | 1,12 → 1,16x | — |
| 2 Üç gün | 5,67–10,10 | Defne Hanım, Hikmet Bey | d1; üç parmak | 1,36 → 1,40x | sert |
| 3 1. gün | 10,10–13,94 | Elif (balon), Necmi Bey + pano | e1 (satır 2) | iskeletten | sert |
| 4 Atlama | 13,94–15,59 | pencere | ışık akşam → gece → sabah, "ERTESİ GÜN" | 1,3x sabit | sert |
| 5 2. gün | 15,59–19,13 | Elif (fırıldak), Hikmet Bey + pano | e2 (satır 3) | iskeletten | sert |
| 6 Atlama | 19,13–20,78 | pencere | aynı | 1,3x sabit | sert |
| 7 3. gün | 20,78–24,89 | Elif (lolipop), Defne Hanım + pano | e3 (satır 4) | iskeletten | sert |
| 8 Soru | 24,89–29,12 | Hikmet Bey, Defne Hanım | h2 | 1,36 → 1,40x | sert |
| 9 Sayaç | 29,12–39,37 | dördü + tam pano | sessiz düşünme | ×1,05 itme | sert |
| — Kesim | ≈ 39,4 | | `cevapsiz.mjs` | | |

| id | Konuşan | Replik | Kelime | sn (ölçülen) |
|---|---|---|---|---|
| n1 | Necmi Bey | Benim torunum Elif haftanın altı günü yalan söyler, yalnız bir günü doğruyu. | 13 | 0,35–5,34 |
| d1 | Defne Hanım | Elif üç gün art arda ofise uğradı ve her gün bize bir şey söyledi. | 14 | 5,79–9,80 |
| e1 | Elif | Ben perşembe ve cuma günleri yalan söylerim. | 7 | 11,00–13,64 |
| e2 | Elif | Bugün günlerden salı, çarşamba ya da pazar. | 7 | 16,04–18,83 |
| e3 | Elif | Ben pazartesi ve cumartesi günleri yalan söylerim. | 7 | 21,23–24,19 |
| h2 | Hikmet Bey | Üç gün, üç söz. Elif haftanın hangi günü doğruyu söylüyor? | 10 | 25,19–29,12 |
| d3 | Defne Hanım | Buldum! Hiçbirinde doğruyu söylemeseydi birinci ile üçüncü söz çelişirdi. (arşiv) | 10 | 39,42–43,38 |
| d4 | Defne Hanım | Günler çarşamba, perşembe ve cuma; doğru gün cuma. (arşiv) | 8 | 43,73–46,77 |
| d6 | Defne Hanım | Bunu yaramaz bir torunu olana gönder. (arşiv) | 6 | 47,47–49,35 |

**Süre:** "Buldum!" öncesi 58 kelime (sınır 90). "Buldum!" 39,42 sn (sınır 48). Kesilmiş film ≈ 41,6 sn (tahmin).

**Açıklama metni:** JSON `caption` (oyunun kuralı ve üç sözün tam metni; soru "Elif haftanın hangi günü doğruyu söylüyor?").

**Taslağa göre değişen:** oyunun kuralını ("altı gün yalan, bir gün doğru") Elif değil Necmi Bey söyler: Elif'in ağzından çıksaydı kuralın kendisi de yalan olabilirdi ("ama niye?"). Üç ifade ve cevap aynı.

## Stil kareleri ve düzeltmeler (3 Ara)
Bakılan anlar: 0; 0,5; 3,5; 7,5; 11,5; 14,6; 16,5; 19,8; 22; 26; 31; 36,5; 38; 39,8 (son temas kâğıdı: `out/temas_111-haftada-bir-gun.png`). Determinizm: 21,2 sn iki kez alındı, bayt bayt aynı.
1. Sayaç dairesi 3. günün son satırını ("söylerim.") örtüyordu → satır "…pazartesi ve / cumartesi günleri yalan / söylerim." diye kırılıyor.
2. Elif büyüklerin başlarının çok altında kalıyordu (pano planına sığmıyordu) → sandalyenin üstünde ayakta; her gün yanında başka biri.
3. Kural satırının Elif'in ağzından çıkması mantık açığı doğuruyordu → Necmi Bey söyler, panoda "Necmi Bey" etiketli kural satırı.
Ek: ilk satırın T ile başlaması (whisper "Forunum" duydu) → "Benim torunum…"; d1 hızlı çıkıyordu → −2%.

## 6 Ara revizyonu: Elif seslendirilmez (YAYIN_KURALLARI §4, 117 dersi)

Yukarıdaki "Ses: Elif = Emel +40 Hz" ve e1–e3'ün Elif'in ağzından çıkması **geçersiz**. Elif her gün yanındaki büyüğün kulağına fısıldar (kesmeden 0,12 sn sonra eğilir, sol elini ağzının yanına siper eder, ağzı kapalı; büyük başını ona eğip dinler), sonra o büyük öne dönüp sözü aktarır. Elif aktarılırken yaramazca bakar, satırın sonunda bir kez başını sallar. Panoda söz yine Elif'in kendi cümlesidir; satır sözün kendisiyle ("Ben…/Bugün…") açılır. Kesmeler satırdan 1,2 sn önce (fısıltı payı); zaman atlaması 1,5 sn.

| id | Konuşan | Replik | sn (ölçülen) |
|---|---|---|---|
| e1 | Necmi Bey (1. gün) | Elif diyor ki: Ben perşembe ve cuma günleri yalan söylerim. | 11,30–15,35 |
| e2 | Hikmet Bey (2. gün) | Elif diyor ki: Bugün günlerden salı, çarşamba ya da pazar. | 18,35–22,31 |
| e3 | Defne Hanım (3. gün, +2%) | Elif diyor ki: Ben pazartesi ve cumartesi günleri yalan söylerim. | 25,31–29,25 |
| h2 | Hikmet Bey | (aynı) | 30,25–34,18 |
| d3 | Defne Hanım | (aynı, arşiv; gap 10,3) | 44,48–48,44 |

**Süre:** "Buldum!" 44,48 sn; kesim ≈ 44,36; kesilmiş film ≈ 46,7 sn. "Buldum!" öncesi 66 kelime. Whisper üç satırı da doğru duydu.
