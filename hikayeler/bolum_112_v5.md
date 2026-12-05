# 112 · Sade mi sütlü mü (v5 storyboard, cevapsız tasarım, mantık bilmecesi, 2026-12-03)

Kaynak: `hikayeler/bolum_104-112.md` § 112 (kitaptaki "Sade ya da Sütlü"nün düzeneği; metin, ad, çizim kullanılmadı). Sahne: `engine/b112.js`. Bölüm dosyası: `bolumler/112-sade-mi-sutlu-mu.json` (`sira: 85`, `cevapsizTasarim: true`, `countdown: "d3-0.3"`, n1, `cdShare`, `disabled`, `denetim` yok).

## Senaryo

Çay ocağı, kahve molası: fayans duvar, pencere (martı), duvar saati, rafta etiketsiz kavanozlar ve yandan görünen fincanlar; sağda tezgâh, ocakta buhar. İsmet tezgâhın arkasında (bacakları görünmez), sağ elinde cezve, sol elinde süt potu. Necmi (bir adım geride), Hikmet (bir adım önde) ve Defne birer fincanı tabağıyla sol ellerinde tutar. **Fincanlar hep yandan görünür, içleri hiçbir karede görünmez; üçü birbirinin aynısı.**

Kare 0: kart; dördü; İsmet 0,3 sn'de cezveyle potu kaldırmaya başlar. İsmet: "Her molada üç kahve: kimi sade ("sade"de cezveyi kaldırır), kimi sütlü ("sütlü"de potu). Karıştırmaktan bıktım!" (omuz silker) · Hikmet ile Necmi: "Üzülme İsmet; her birimiz sana bir kural söyleyelim."

Bundan sonra alt yarıda **kural panosu** (dört satır). Konuşan sağ elini açar.
- Necmi ile Hikmet · Necmi: "Ben sade içersem, Hikmet Bey'le Defne ikisi de aynı kahveyi içer."
- Hikmet ile Defne · Hikmet: "Ben sütlü içersem, Defne ile Necmi ikisi de aynı kahveyi içer."
- Defne ile İsmet · Defne: "Ben sade içersem, Necmi ile Hikmet Bey'den biri sade, öbürü sütlü içer."
- Defne ile İsmet · İsmet: "Bu üçünden biri her molada hep aynı kahveyi içiyor. Ama hangisi, neyi?" (panoda yalnız ilk cümle, mercan kural satırı; sayaç bu satırın sonunda.)

Sayaç: dördü + tam pano, doğrusal itme ×1,05. Üçü düşünür (bakışlar gezinir), Defne parmağı yanağında, İsmet tezgâhın arkasında gülümser. Necmi tek başına plan almaz. (Kesim.)

- **Logline:** Üç kişi, üç kural, iki çeşit kahve; çaycı İsmet "biri hep aynısını içiyor" der. Hangisi, ne içiyor?
- **Akılda kalacak tek şey:** Bir seçenek kurallarla çelişiyorsa o kişi hep öbürünü içer.
- **Kart:** `Biri hep aynı kahveyi içiyor.` (29) / `Kim, ve hangi kahveyi?` (22). Cevabı söylemez.
- **Referans cevap (arşiv, kesilir):** Necmi, hep sütlü.
- **Kendi çözümüm (belgeyle aynı):** Necmi sade içerse Hikmet ile Defne aynı içer. İkisi sütlüyse Hikmet'in kuralı Defne ile Necmi'nin aynı içmesini ister (sütlü ≠ sade): olmaz. İkisi sadeyse Defne'nin kuralı Necmi ile Hikmet'in farklı içmesini ister (ikisi de sade): olmaz. Demek Necmi hiç sade içemez. Sütlüde (sütlü, sade, sade), (sütlü, sade, sütlü), (sütlü, sütlü, sütlü) üçü de kurallara uyar: Necmi hep sütlü, öbürleri değişir.
- **İlk akla gelen (yanlış) tahmin:** Hikmet ya da Defne (kurallarda en çok onların adı geçiyor), ya da "kimse".
- **İsmet (`b112_ismet`):** 104/108/109'daki kartın birebir kopyası (kısa, yuvarlak baş, dik saç, bordo yelek); ses Ahmet +24 Hz, +4% (108/109 ile aynı). cast.js'e dokunulmadı.
- **Kadro:** Hikmet, Defne, Necmi, İsmet. Kerem yok. İsmet (`b112_ismet`) 4 Ara'da `b104_ismet`'e birebir eşlendi: düz yana taranmış saç, kalın bıyık, beyaz ceket, kırmızı papyon.
- **Ses (son işlem yok):** Defne d1 +4% (hız sınırı); Hikmet ve Necmi `voices.json` ayarında.
- **Döngüler:** ocaktan buhar, pencerede martı, duvar saati.
- **Sızıntı yasağı:** "Necmi hep", "hep sütlü". JSON `sizinti`: NECMİ HEP, HEP SÜTLÜ.

| # | ≈ sn | Yer | Ana eylem | Kamera | Kesme |
|---|---|---|---|---|---|
| 1 Kanca | 0–5,21 | dördü, tezgâh | i1; cezve ve pot kalkar, omuz silker | 1,02 → 1,06x | — |
| 2 Kural | 5,21–8,97 | Hikmet, Necmi | h1 | 1,36 → 1,40x | sert |
| 3 Necmi | 8,97–14,50 | Necmi, Hikmet + pano | n1 (satır 1) | iskeletten | sert |
| 4 Hikmet | 14,50–19,77 | Hikmet, Defne + pano | h2 (satır 2) | iskeletten | sert |
| 5 Defne | 19,77–24,97 | Defne, İsmet + pano | d1 (satır 3) | iskeletten | sert |
| 6 İsmet | 24,97–29,96 | Defne, İsmet + pano | i2 (kural satırı) | iskeletten, 1,04 → 1,06 | sert |
| 7 Sayaç | 29,96–40,21 | dördü + tam pano | sessiz düşünme | ×1,05 itme | sert |
| — Kesim | ≈ 40,3 | | `cevapsiz.mjs` | | |

| id | Konuşan | Replik | Kelime | sn (ölçülen) |
|---|---|---|---|---|
| i1 | İsmet | Her molada üç kahve: kimi sade, kimi sütlü. Karıştırmaktan bıktım! | 10 | 0,35–4,88 |
| h1 | Hikmet | Üzülme İsmet; her birimiz sana bir kural söyleyelim. | 8 | 5,33–8,67 |
| n1 | Necmi | Ben sade içersem, Hikmet Bey'le Defne ikisi de aynı kahveyi içer. | 11 | 9,27–14,00 |
| h2 | Hikmet | Ben sütlü içersem, Defne ile Necmi ikisi de aynı kahveyi içer. | 11 | 14,80–19,27 |
| d1 | Defne | Ben sade içersem, Necmi ile Hikmet Bey'den biri sade, öbürü sütlü içer. | 12 | 20,07–24,47 |
| i2 | İsmet | Bu üçünden biri her molada hep aynı kahveyi içiyor. Ama hangisi, neyi? | 12 | 25,27–29,96 |
| d3 | Defne | Buldum! Necmi sade içseydi kurallar birbirini tutmazdı. (arşiv) | 7 | 40,26–43,58 |
| d4 | Defne | Demek Necmi her molada sütlü içiyor. (arşiv) | 6 | 43,92–45,88 |
| d6 | Defne | Bunu kahvesini hep aynı içen birine gönder. (arşiv) | 7 | 46,58–48,94 |

**Süre:** "Buldum!" öncesi 64 kelime (sınır 90). "Buldum!" 40,26 sn (sınır 48). Kesilmiş film ≈ 42,4 sn (tahmin).

**Açıklama metni:** JSON `caption` (üç kural ve İsmet'in sözü tam metin; soru "Hangisi, ve hangi kahveyi?").

**Taslağa göre değişen:** İsmet'in sözüne sözde "Ama hangisi, neyi?" eklendi (soruyu kurar); panodaki metin belgedekiyle aynı. Kurallar ve cevap aynı.

## Stil kareleri ve düzeltmeler (3 Ara)
Bakılan anlar: 0; 0,6; 3; 3,5; 6,5; 10,5; 16; 21,5; 27; 32; 38; 40,5 (son temas kâğıdı: `out/temas_112-sade-mi-sutlu-mu.png`). Determinizm: 21,2 sn iki kez alındı, bayt bayt aynı.
1. Sayaç İsmet satırının "kahveyi içiyor."unu örtüyordu → satır "…her molada / hep aynı kahveyi / içiyor." diye kırılıyor.
2. Fincanı tutan kol gövdenin önünden çaprazlama geçiyordu (kollar kavuşturulmuş gibi) → fincan sol elde, göğsün altında, dış yanda.
3. Açılış planında İsmet ve tezgâh sağ kenarda kırpılıyordu → kamera 772'ye kaydı, 1,02x. Pano planlarında yarım yüz kalmasın diye plan dışındakiler yana çekilir; Necmi bir adım geri, Hikmet bir adım öne (başlar aynı hizada).
