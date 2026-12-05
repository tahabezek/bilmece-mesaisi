# 109 · Kırık vazo (v5 storyboard, cevapsız tasarım, mantık bilmecesi, 2026-12-03)

Kaynak: `hikayeler/bolum_104-112.md` § 109 (kitaptaki "Antik Heykeller"in düzeneği; metin, ad, çizim kullanılmadı). Sahne: `engine/b109.js`. Bölüm dosyası: `bolumler/109-kirik-vazo.json` (`sira: 80`, `cevapsizTasarim: true`, `countdown: "d3-0.3"`, n1 ve `cdShare` yok).

## Senaryo

Hikmet Bey'in odası, sabah: düz petrol duvar, karo zemin, solda kitaplık, ortada duvar saati, sağda İstanbul manzaralı pencere (martı). Solda ahşap kaide; üstünde vazonun tırtıklı kırık dibi, yerde mavi-beyaz çini parçaları.

Kare 0: kart; Hikmet Bey (üzgün, elinde büyük bir çini parça) ile Defne (şaşkın), yanlarında kaide ve yerdeki parçalar. Hikmet: "Dedemden kalan vazoyu kim kırdı?" ("Akşam"da yerdeki parçalara bakar) "Akşam sağlamdı, sabah paramparça!" Dördün sırasına kesme (soldan Rıfat anahtarlığıyla, Gülten Abla paspas ve kovayla, İsmet çay tepsisiyle, Cemal feneriyle); Defne (kadraj dışı): "Gece binada yalnız dört kişi vardı: İsmet, Gülten Abla, Rıfat ve Cemal." (İsmet adı geçince çekinerek başını eğer.) Hikmet ile Defne: "Hepsi burada. Teker teker anlatın bakalım, gece ne oldu?"

Bundan sonra ekranın alt yarısında **ifade panosu** (beş soluk çizgili boş satır; her ifade söylenirken kendi satırına konuşanın adıyla yazılır, hardal zeminle vurgulanır, sonra yerinde kalır). Gülten Abla ile İsmet (İsmet konuşur, sevimli, başı yana eğik): "Vazoyu kıran ben değilim." · Gülten Abla tek (sol eliyle kadraj dışındaki Rıfat'ı gösterir): "Rıfat kırdı; gece onu gördüm." · İsmet ile Cemal (Cemal eli belinde, kaşları çatık): "Hayır, kıran Gülten Abla'nın kendisi." · Rıfat tek (anahtarlıklı eliyle sağı, Gülten Abla'yı gösterir): "Gülten Abla koca bir yalancı!" · Hikmet ile Defne (Hikmet Defne'ye): "Dördünden yalnız biri doğru söylüyor." (kural satırı, mercan zemin; sayaç bu satırın sağında).

Sayaç (aynı plân, Hikmet Bey ile Defne'ye doğrusal itme 1,24 → 1,32x): Hikmet Bey elindeki parçaya bakıp düşünür; Defne parmağı yanağında, bakışı gezinir. İsmet sayaçta kadrajda değil. (Kesim.)

- **Logline:** Hikmet Bey'in dedesinden kalan vazo sabah paramparça; gece binada dört kişi vardı, dördü birer söz söyler, Hikmet Bey "yalnız biri doğru söylüyor" der. Vazoyu kim kırdı?
- **Akılda kalacak tek şey:** Birbirini yalanlayan iki sözden biri mutlaka doğrudur.
- **Kart:** `Dededen kalma vazoyu kim kırdı?` (31) / `Dört ifadeden yalnız biri doğru.` (32).
- **Referans cevap (arşiv, kesilir):** İsmet. Gülten Abla ile Rıfat'ın sözleri birbirinin tersi; doğru söyleyen tek kişi bu ikisinden biri, demek İsmet de Cemal de yalan söylüyor; İsmet'in "ben kırmadım"ı yalansa kıran odur. (Doğru söyleyen Rıfat.)
- **İlk akla gelen (yanlış):** Rıfat (Gülten Abla "gördüm" diyor) ya da Gülten Abla (Cemal ve Rıfat ona yükleniyor).
- **Cevap olan İsmet:** hiçbir plânda tek değil (sıra dörtlüsü; Gülten Abla ile; Cemal ile), sayaçta kadrajda yok; en sevimli, en masum görünen kişi (iri gözler, gülümseme, çay tepsisi).
- **Kadro ve çizim (cast.js'e dokunulmadı, `b109.js` içinde türetildi; dört ayrı siluet):** İsmet (`b109_ismet`, 104/108'deki kartın aynısı: kısa, yuvarlak baş, düz yana taranmış saç, kalın bıyık, beyaz ceket, kırmızı papyon, tepsi; 4 Ara'da `b104_ismet`'e eşlendi, eski diken saç ve bordo yelek Kerem'e benziyordu; Rıfat ve Cemal'den boy ve beyaz ceketle ayrılır). Gülten Abla (`b109_gulten`, Defne'nin kartından: tıknaz, topuzlu kır kestane saç, mavi iş önlüğü, lacivert etek, paspas ve kova). Rıfat (`b109_rifat`, Kerem'in kartından: uzun ince, geriye taranmış saç, kalın bıyık, lacivert takım, bordo kravat, parmağında sallanan anahtarlık). Cemal (`b109_cemal`, Kerem'in kartından: iri, geniş omuzlu, tepesi açık, kalın bıyık, sarı şeritli lacivert yelek, açık mavi gömlek, el feneri). Kerem ve Necmi yok.
- **Ses (edge-tts pitch/rate, son işlem yok):** Hikmet (Ahmet −6 Hz −4%), Defne (Emel), İsmet (Ahmet +24 Hz +4%), Gülten Abla (Emel −12 Hz +0%), Cemal (Ahmet −22 Hz −2%), Rıfat (Ahmet +12 Hz +3%). Ahmet satırlarında hız ≤ +4%.
- **Döngüler:** pencerede martı, duvar saati, çaydan buhar, Rıfat'ın anahtarlığı.
- **Sızıntı yasağı:** "İsmet kırdı", "çaycı" (sözde, ekranda ve açıklamada yok; açıklamada İsmet'in görevi yazılmaz).

| # | ≈ sn | Yer | Ana eylem | Kamera | Kesme |
|---|---|---|---|---|---|
| 1 Kanca | 0–5,76 | Hikmet, Defne, kaide | h1; elinde parça, yere bakar | 1,24 → 1,29x | — |
| 2 Sıra | 5,76–10,32 | dört kişi | d1 (kadraj dışı); İsmet başını eğer | 1,00 → 1,03x | sert |
| 3 Hikmet | 10,32–14,64 | Hikmet, Defne | h2; açık avuç | 1,36 → 1,39x | sert |
| 4 İsmet | 14,64–16,81 | Gülten, İsmet + pano | i1 (satır 1) | iskeletten | sert |
| 5 Gülten | 16,81–19,53 | Gülten + pano | g1 (satır 2), Rıfat'ı gösterir | iskeletten | sert |
| 6 Cemal | 19,53–22,52 | İsmet, Cemal + pano | c1 (satır 3) | iskeletten | sert |
| 7 Rıfat | 22,52–25,13 | Rıfat + pano | r1 (satır 4), Gülten'i gösterir | iskeletten | sert |
| 8 Kural + sayaç | 25,13–37,73 | Hikmet, Defne + tam pano | h3 (satır 5); sayaç 27,73'ten | 1,24 → 1,32x | sert |
| — Kesim | 37,91 | | `cevapsiz.mjs` | | |

| id | Konuşan | Replik | Kelime | sn (ölçülen) |
|---|---|---|---|---|
| h1 | Hikmet | Dedemden kalan vazoyu kim kırdı? Akşam sağlamdı, sabah paramparça! | 9 | 0,45–5,48 |
| d1 | Defne | Gece binada yalnız dört kişi vardı: İsmet, Gülten Abla, Rıfat ve Cemal. | 12 | 5,88–10,04 |
| h2 | Hikmet | Hepsi burada. Teker teker anlatın bakalım, gece ne oldu? | 9 | 10,44–14,49 |
| i1 | İsmet | Vazoyu kıran ben değilim. | 4 | 14,94–16,41 |
| g1 | Gülten Abla | Rıfat kırdı; gece onu gördüm. | 5 | 17,11–19,13 |
| c1 | Cemal | Hayır, kıran Gülten Abla'nın kendisi. | 5 | 19,83–22,12 |
| r1 | Rıfat | Gülten Abla koca bir yalancı! | 5 | 22,82–24,73 |
| h3 | Hikmet | Dördünden yalnız biri doğru söylüyor. | 5 | 25,43–27,73 |
| d3 | Defne | Buldum! Gülten Abla ile Rıfat'tan biri mutlaka doğru söylüyor. (arşiv) | 10 | 38,03–41,61 |
| d4 | Defne | Demek İsmet de yalan söylüyor; vazoyu o kırmış. (arşiv) | 8 | 41,96–44,69 |
| d6 | Defne | Bunu masum yüzlü birine gönder. (arşiv) | 5 | 45,39–47,14 |

**Süre:** "Buldum!" öncesi 54 kelime (sınır 90). "Buldum!" 38,03 sn (sınır 48). Kesilmiş film ≈ 40,2 sn (alt sınıra yakın; render sonrası `kapi.mjs` ile doğrulanacak).

**Pano satırları (44 px; pano üstü ≈ 857 px, altı 1418 px):** `İsmet: Vazoyu kıran ben değilim.` · `Gülten Abla: Rıfat kırdı; gece onu gördüm.` · `Cemal: Hayır, kıran Gülten Abla'nın kendisi.` · `Rıfat: Gülten Abla koca bir yalancı!` · `Hikmet: Dördünden yalnız biri doğru söylüyor.` (kural).

**Açıklama metni:** JSON `caption` (ifadelerin tam metni; soru "Vazoyu kim kırdı?").

**Taslağa göre değişenler (ifadeler ve cevap aynı):** soru kancada (Hikmet'in ilk cümlesi) ve kartta; film kural satırı ve sayaçla biter. Kural Hikmet Bey'in ağzından Defne'ye. Kural satırının etiketi "Hikmet" (sayaç bu satıra sığsın diye "Hikmet Bey" kısaltıldı). Süre için "Teker teker" eklendi, ifade araları 0,7 sn.

## Stil kareleri ve düzeltmeler (3 Ara)
Bakılan anlar: 0; 3; 4,7; 7,8; 9,4; 12; 15,5; 17,4; 18; 21; 23,5; 26; 26,5; 31; 33; 37; 38,2; 43 (son temas kâğıdı: `out/temas_109-kirik-vazo.png`).
1. Pano plânlarında konuşanların ağzı panonun altında kalıyordu → pano plânlarının kadrajı iskeletten hesaplanır (`yuzKam`: saç tepesi ≥ 528 px, çene panonun 18 px üstünde); Rıfat+Gülten ikilisi 0,84x'e düşüyordu (sınır 0,94) → Gülten Abla tek plân; Gülten biraz uzatıldı.
2. Gülten Abla'nın işaret eden kolu kendi yüzünün önünden, Cemal'inki İsmet'in yüzünün önünden geçiyordu → Gülten paspası sağ elde, sol eliyle gösterir; Cemal yana işaret etmez, eli belinde.
3. Kenarlarda yarım figür (Cemal, Rıfat, Gülten'in kovası) kalıyordu → plân başına kaydırmalar; sayaç dairesi "söylüyor."un noktasına değiyordu → kural etiketi kısaldı, satır "söylüyor." ile bitiyor.
Ek: kahraman parça küçüktü → 1,75 ölçek, göğüs önünde; Hikmet "anlatın"da sanıkların ters yönünü gösteriyordu → açık avuç. Determinizm: 21,2 sn karesi iki kez alındı, bayt bayt aynı.
