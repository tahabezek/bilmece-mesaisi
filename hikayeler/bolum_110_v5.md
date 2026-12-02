# 110 · Beş kapı (v5 storyboard, cevapsız tasarım, mantık bilmecesi, 2026-12-03)

Kaynak: `hikayeler/bolum_104-112.md` § 110 (kitaptaki "Özgürlük Kapısı"nın düzeneği; metin, ad, çizim kullanılmadı). Sahne: `engine/b110.js`. Bölüm dosyası: `bolumler/110-bes-kapi.json` (`sira: 82`, `cevapsizTasarim: true`, `countdown: "d3-0.3"`, n1, `cdShare`, `disabled`, `denetim` yok).

## Senaryo

Kaçış odası oyununun son odası. Kamera kapıların durduğu duvardadır: kapılar izleyicinin arkasında kalır, **hiçbir karede görünmez**. Karşı duvarda eski tuğla, sarkaçlı duvar saati, tavandan sarkan ampul, harita, kilitli sandık. Dördü yan yana (Necmi bir adım geride, Hikmet bir adım önde; başlar aynı hizada). Kapılardan sökülmüş notlar renkli kartlar olarak ellerde, sırasız dağılmış: Necmi kırmızı ve siyah, Hikmet mavi, Defne beyaz ve sarı; Kerem el feneri tutar. Hikmet ile Defne'nin arasındaki sehpada kum saati (süre azalıyor).

Kare 0: kart; dördü kameraya (kapılara) bakar; Hikmet'in eli kum saatinde, kum saati 0,3 sn'de sehpaya değer ve kum akmaya başlar. Hikmet: "Son oda! Beş kapıdan yalnız biri dışarı açılıyor." · Defne ile Kerem (Defne iki kartını kaldırır, "hepsi doğru"da indirir): "Kapılar yan yana; her kapının üstünde bir not var. Notların hepsi doğru." · Hikmet ile Necmi (Hikmet kum saatini gösterir): "Süre bitiyor! Okuyun bakalım, çıkış hangi renk kapıda?"

Bundan sonra alt yarıda **not panosu** (beş soluk çizgili satır). Her not okunurken kendi satırına kapının adıyla (kapı renginde hap) yazılır ve kalır; okuyan kartını göğsüne kaldırıp ona bakar. Okuyanlar sözde rengi söylemez (yalnız notu okur), "mavi" kelimesi sözde hiç geçmez.
- Defne ile Kerem · Beyaz: "Çıkış ile aramda yalnız bir kapı var."
- Necmi ile Hikmet · Kırmızı: "Çıkış ile aramda en az bir kapı var."
- Hikmet ile Defne · Mavi (Hikmet okur): "Beyaz ve sarı kapılarla aramda en az bir kapı var."
- Necmi ile Hikmet · Siyah: "Beyaz kapının solundayım."
- Defne tek · Sarı: "En sağdaki kapı benim; beyaz kapı ile aramda yalnız bir kapı var." (sayaç bu satırın son satırında.)

Sayaç: dörtlü + tam pano, ortaya doğrusal itme (×1,05). Necmi iki kartı arasında bakar, Hikmet kum saatine sonra kartına bakar, Defne iki kartı arasında gezinir, Kerem parmaklarıyla sayar. Hiç kimse ve hiçbir kart öne çıkmaz. (Kesim.)

- **Logline:** Kaçış odasının son odasında beş renkli kapıdan biri dışarı açılıyor; her kapının notu doğru. Çıkış hangi renk kapıda?
- **Akılda kalacak tek şey:** Doğru notlar kapıları tek bir sıraya dizer; sıra çıkınca çıkış da çıkar.
- **Kart:** `Beş kapı, beş not; notlar doğru.` (32) / `Çıkış hangi renk kapıda?` (24). Cevabı söylemez.
- **Referans cevap (arşiv, kesilir):** soldan sağa mavi, siyah, beyaz, kırmızı, sarı; çıkış mavi.
- **Kendi çözümüm (belgeyle aynı):** Sarı en sağda (5), beyaz ondan iki uzakta (3). Siyah beyazın solunda (1 ya da 2). Mavi beyazdan da sarıdan da en az bir kapı uzakta: 1. Demek siyah 2, kırmızı 4. Çıkış beyazdan iki uzakta: 1 ya da 5. Kırmızı (4) ile çıkış arasında en az bir kapı olmalı: 5 olmaz. Çıkış 1 = mavi.
- **İlk akla gelen (yanlış) tahmin:** sarı ("en sağdaki kapı benim" diyen, kendini öne çıkaran not; kaçış odasında çıkış hep uçta sanılır) ya da beyaz (iki notta adı geçiyor).
- **Kadro:** Hikmet, Defne, Necmi, Kerem (konuşmaz). Yan karakter yok.
- **Ses (edge-tts pitch/rate, son işlem yok):** Hikmet ve Necmi `voices.json` ayarında; Defne'nin iki not satırı +3% (hız 3,5 kelime/sn altına insin).
- **Döngüler:** sarkaçlı saat, sallanan ampul, akan kum.
- **Sızıntı yasağı:** "mavi" sözde yok; ekranda yalnız panodaki kapı adı. JSON `sizinti`: ÇIKIŞ MAVİ, MAVİ KAPIDA, EN SOLDA.

| # | ≈ sn | Yer | Ana eylem | Kamera | Kesme |
|---|---|---|---|---|---|
| 1 Kanca | 0–4,08 | dörtlü, kum saati | h1; kum saati sehpaya değer | 1,06 → 1,10x | — |
| 2 Kural | 4,08–8,62 | Defne, Kerem | d1; iki kart kalkar | 1,36 → 1,40x | sert |
| 3 Süre | 8,62–12,90 | Hikmet, Necmi | h2; kum saatini gösterir | 1,38 → 1,42x | sert |
| 4 Beyaz | 12,90–15,82 | Defne, Kerem + pano | b1 (satır 1) | iskeletten | sert |
| 5 Kırmızı | 15,82–19,06 | Necmi, Hikmet + pano | k1 (satır 2) | iskeletten | sert |
| 6 Mavi | 19,06–23,05 | Hikmet, Defne + pano | m1 (satır 3) | iskeletten | sert |
| 7 Siyah | 23,05–25,53 | Necmi, Hikmet + pano | s1 (satır 4) | iskeletten | sert |
| 8 Sarı | 25,53–29,39 | Defne + pano | y1 (satır 5) | iskeletten | sert |
| 9 Sayaç | 29,39–39,64 | dörtlü + tam pano | sessiz düşünme | ×1,05 itme | sert |
| — Kesim | ≈ 39,7 | | `cevapsiz.mjs` | | |

| id | Konuşan | Replik | Kelime | sn (ölçülen) |
|---|---|---|---|---|
| h1 | Hikmet | Son oda! Beş kapıdan yalnız biri dışarı açılıyor. | 8 | 0,35–3,80 |
| d1 | Defne | Kapılar yan yana; her kapının üstünde bir not var. Notların hepsi doğru. | 13 | 4,20–8,34 |
| h2 | Hikmet | Süre bitiyor! Okuyun bakalım, çıkış hangi renk kapıda? | 8 | 8,74–12,50 |
| b1 | Defne (beyaz not) | Çıkış ile aramda yalnız bir kapı var. | 7 | 13,20–15,27 |
| k1 | Necmi (kırmızı not) | Çıkış ile aramda en az bir kapı var. | 8 | 16,12–18,51 |
| m1 | Hikmet (mavi not) | Beyaz ve sarı kapılarla aramda en az bir kapı var. | 10 | 19,36–22,50 |
| s1 | Necmi (siyah not) | Beyaz kapının solundayım. | 3 | 23,35–24,98 |
| y1 | Defne (sarı not) | En sağdaki kapı benim; beyaz kapı ile aramda yalnız bir kapı var. | 12 | 25,83–29,39 |
| d3 | Defne | Buldum! Sarı en sağda, beyaz ortada; mavi ancak en solda durur. (arşiv) | 11 | 39,69–43,80 |
| d4 | Defne | Beyazdan iki kapı uzakta, kırmızıdan da uzak: çıkış mavi kapı. (arşiv) | 10 | 44,15–47,60 |
| d6 | Defne | Bunu kaçış odası seven birine gönder. (arşiv) | 6 | 48,30–50,28 |

**Süre:** "Buldum!" öncesi 69 kelime (sınır 90). "Buldum!" 39,69 sn (sınır 48). Kesilmiş film ≈ 41,9 sn (tahmin; render sonrası `kapi.mjs`).

**Açıklama metni:** JSON `caption` (beş notun tam metni, "notların hepsi doğru", soru "Çıkış hangi renk kapıda?").

**Taslağa göre eklenen:** "Notların hepsi doğru" (belgede örtük; "ama niye?" kalmasın diye sözde ve kartta). Notlar ve cevap aynı.

## Stil kareleri ve düzeltmeler (3 Ara)
Bakılan anlar: 0; 0,5; 1; 2; 5,5; 7,5; 10,5; 11; 14; 17; 20,5; 24; 27; 31; 37; 40 (son temas kâğıdı: `out/temas_110-bes-kapi.png`). Determinizm: 21,2 sn iki kez alındı, bayt bayt aynı.
1. Sayaç dairesi sarı notun son satırını örtüyordu → sarı not "…benim; / beyaz kapı … bir / kapı var." diye kırılıyor, sayaç satırına 18 px pay.
2. Pano planlarında konuşanın çenesi panonun altında, kenarlarda yarım yüzler → Necmi bir adım geri, Hikmet bir adım öne (başlar aynı hizada), plan başına yana çekmeler.
3. Kum saati kartların ve Hikmet'in kolunun arkasında görünmüyordu → büyütüldü, sehpa ile birlikte öne çizilir; Hikmet kum saatini sağ eliyle bırakır, mavi kartı sol elde tutar. Buldum'da Defne kart kaldırmaz (hiçbir renk öne çıkmasın).
