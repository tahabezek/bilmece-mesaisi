# 108 · Kim âşık (v5 storyboard, cevapsız tasarım, mantık bilmecesi, 2026-12-03)

Kaynak: `hikayeler/bolum_104-112.md` § 108 (kitaptaki "Aşk Sorgusu"nun düzeneği) + koordinatörün 3 Ara değişikliği (kullanıcı isteği: klasik âşık adları). Çiçek/Defne kurgusu tamamen çıktı; yerine ofisin yılbaşı oyunu "Aşk Mahkemesi"nin provası. Kitabın metni, adları, çizimleri kullanılmadı. Sahne: `engine/b108.js`. Bölüm dosyası: `bolumler/108-kim-asik.json` (`sira: 78`, `cevapsizTasarim: true`, `countdown: "d3-0.3"`, n1 ve `cdShare` yok).

## Senaryo

Prova salonu (toplantı odası): hardal çizgili duvar, kâğıt bayrak dizisi (yılbaşı süsü), solda karlı pencere, sağda seyirci sandalyeleri ve duvar saati. Sağda hâkim kürsüsü (terazi amblemi, takoz); Hikmet Bey kürsüde oturur, elinde tokmak. Önde üç sanık, boyunlarında karton ad kartı: **MECNUN** (Sinan), **FERHAT** (Necmi), **KEREM** (çaycı İsmet, elinde iki çaylı tepsi). Solda kâtip masasında Defne (zabıt defteri, kalem). Bizim Kerem seyircide, konuşmaz.

Kare 0: kart; grup plânı; Hikmet Bey'in tokmağı havada. 0,3–0,4 sn'de tokmak takoza iner (knock @0,4). Hikmet: "Aşk Mahkemesi açılmıştır! Aranızda âşık olan var mı, varsa kim ya da kimler?" ("Aranızda"da sanıkları gösterir.) Defne'ye kesme (Mecnun ve Ferhat yanında): "Yılbaşı oyununun provası: Necmi Ferhat, Sinan Mecnun," (Defne gösterir; Necmi eli göğsünde gururla) "bizim İsmet de Kerem oldu." → İsmet, Hikmet Bey ve bizim Kerem: İsmet çekinerek başını eğer, Kerem gülerek kendini gösterir (adaşı). Hikmet ile Kerem: "Sanıklar, sırayla ifade verin. Kâtip Hanım, zabta geçin!"

Bundan sonra ekranın alt yarısında **zabıt panosu**: baştan dört soluk çizgili boş satır; her ifade söylenirken kendi satırına rol adıyla yazılır (o satırın altyazısıdır, hardal zeminle vurgulanır), sonra yerinde kalır. Ferhat ile Kerem (İsmet konuşur): "Ferhat ile Mecnun'dan yalnız biri âşık." · Mecnun, Ferhat, Kerem (Sinan konuşur, işaret parmağı havada): "Kerem ile Ferhat'tan yalnız biri âşık değil." · Ferhat bir adım öne atılır, eli göğsünde, "benim"de kolu açılır: "Ne Kerem ne Mecnun; âşık olan yalnız benim." · Hikmet Bey (yanında İsmet) tokmağı kaldırıp "yalan"da indirir: "Üç sanıktan yalnız biri yalan söylüyor." (kural satırı mercan zeminle yazılı kalır).

Sayaç (grup, dört yüz panonun üstünde; ortaya doğrusal itme 1,00 → 1,07x, kimsenin üstünde beklemez): sayaç dairesi ve "SEN DE DÜŞÜN!" kural satırının boş sağ yanında. Ferhat gururla eli göğsünde; Mecnun Ferhat'a, sonra Hâkim'e bakar, omuz silker; Kerem tepsisine bakar; Hikmet Bey düşünür. (Kesim.)

- **Logline:** Yılbaşı oyununun provasında üç efsane âşık sanık sandalyesinde; her biri öbürleri hakkında bir söz söyler, Ferhat "âşık olan yalnız benim" der; hâkim "biriniz yalan söylüyor" der. Âşık olan var mı?
- **Akılda kalacak tek şey:** En gür sesle "benim" diyen, sözü doğruysa kendini de yalanlar.
- **Kart:** `Aşk Mahkemesi'nde üç sanık var.` (31) / `Biri yalan söylüyor. Kim âşık?` (30).
- **Referans cevap (arşiv, kesilir):** Ferhat yalan söylüyor; Kerem ve Mecnun âşık, Ferhat değil. (Ferhat doğru söyleseydi üç söz de doğru olurdu.)
- **İlk akla gelen (yanlış):** Ferhat (en gür iddia onun) ya da "hiç kimse".
- **Cevap olanlar:** İsmet ve Sinan hiçbir plânda tek değil (İsmet: grup / İsmet+Hikmet+Kerem / Ferhat+Kerem / Hikmet+İsmet; Sinan: grup / Defne+Ferhat / üçlü). Sayaçta kamera ortaya iter.
- **Kadro ve çizim:** Hikmet, Defne, Necmi, Kerem (`genc`, konuşmaz) cast.js'ten. Sinan: `b098.js`'teki kartın aynısı (`b108_sinan`). İsmet (`b108_ismet`, 104/109'daki ile birebir aynı): Kerem'in kartından; kısa, yuvarlak yüzlü, iri gözlü, düz yana taranmış saç, kalın bıyık, beyaz ceket, kırmızı papyon, elinde çay tepsisi; masum ve sevimli. (4 Ara: `b104_ismet`'e eşlendi; eski diken saç ve bordo yelek kadrajdaki Kerem'e benziyordu.)
- **Ses:** Hikmet (Ahmet −6 Hz −4%), Defne (Emel), Necmi (onaylı titreme), Sinan (Ahmet +10 Hz +3%, 098 ile aynı), İsmet (Ahmet +24 Hz +4%). Formant ve son işlem yok.
- **Döngüler:** pencerede kar, çaydan buhar, duvar saati; tokmak iki vuruş; Defne'nin kalemi zabıtta yazar.
- **Sızıntı yasağı:** "Ferhat yalan", "Kerem ve Mecnun" (kesimden önce sözde, ekranda ve açıklamada yok).

| # | ≈ sn | Yer | Ana eylem | Kamera | Kesme |
|---|---|---|---|---|---|
| 1 Kanca | 0–6,22 | Grup | Tokmak iner; h1, sanıkları gösterir | 1,06 → 1,09x | — |
| 2 Defne | 6,22–9,52 | Defne, Mecnun, Ferhat | d1; Defne gösterir, Ferhat gururlanır | 1,38 → 1,42x | sert |
| 3 Adaşlar | 9,52–11,20 | İsmet, Hikmet, Kerem | Kerem kendini gösterip güler | 1,26 → 1,28x | sert |
| 4 Hâkim | 11,20–15,76 | Hikmet, Kerem | h3; sanıklara, sonra kâtibe döner | 1,42 → 1,44x | sert |
| 5 Kerem'in ifadesi | 15,76–18,70 | Ferhat, Kerem + pano | k1 (pano satırı 1) | 1,42 → 1,44x | sert |
| 6 Mecnun'un ifadesi | 18,70–21,92 | üç sanık + pano | m1 (satır 2) | 1,04 → 1,06x | sert |
| 7 Ferhat'ın ifadesi | 21,92–25,87 | Ferhat öne çıkar + pano | f1 (satır 3) | 1,25 → 1,27x | sert |
| 8 Kural | 25,87–28,84 | Hikmet, İsmet + pano | h2, "yalan"da tokmak | 1,12 → 1,14x | sert |
| 9 Sayaç (10 sn) | 28,84–38,84 | dört yüz + tam pano | doğrusal itme | 1,00 → 1,07x | sert |
| — Kesim | 39,02 | | `cevapsiz.mjs` | | |

| id | Konuşan | Replik | Kelime | sn (ölçülen) |
|---|---|---|---|---|
| h1 | Hikmet | Aşk Mahkemesi açılmıştır! Aranızda âşık olan var mı, varsa kim ya da kimler? | 13 | 0,55–5,94 |
| d1 | Defne | Yılbaşı oyununun provası: Necmi Ferhat, Sinan Mecnun, bizim İsmet de Kerem oldu. | 12 | 6,34–10,92 |
| h3 | Hikmet | Sanıklar, sırayla ifade verin. Kâtip Hanım, zabta geçin! | 8 | 11,32–15,61 |
| k1 | İsmet (Kerem) | Ferhat ile Mecnun'dan yalnız biri âşık. | 6 | 16,06–18,30 |
| m1 | Sinan (Mecnun) | Kerem ile Ferhat'tan yalnız biri âşık değil. | 7 | 19,00–21,52 |
| f1 | Necmi (Ferhat) | Ne Kerem ne Mecnun; âşık olan yalnız benim. | 8 | 22,22–25,47 |
| h2 | Hikmet (Hâkim) | Üç sanıktan yalnız biri yalan söylüyor. | 6 | 26,17–28,84 |
| d3 | Defne | Buldum! Ferhat doğru söyleseydi üçü de doğru olurdu. (arşiv) | 8 | 39,14–42,18 |
| d4 | Defne | Yalancı Ferhat; Kerem de Mecnun da âşık. (arşiv) | 7 | 42,53–44,74 |
| d6 | Defne | Bunu aşkını saklayan birine gönder. (arşiv) | 5 | 45,44–47,36 |

**Süre:** "Buldum!" öncesi 60 kelime (sınır 90). "Buldum!" 39,14 sn (sınır 48). Kesilmiş film ≈ 41,3 sn (zaman çizelgesinden hesap; render sonrası `kapi.mjs` ile doğrulanacak).

**Pano satırları (44 px, iki satır, ekranda sabit; pano üstü ≈ 885 px, altı 1418 px):** `Kerem: Ferhat ile Mecnun'dan yalnız biri âşık.` · `Mecnun: Kerem ile Ferhat'tan yalnız biri âşık değil.` · `Ferhat: Ne Kerem ne Mecnun; âşık olan yalnız benim.` · `Hâkim: Üç sanıktan yalnız biri yalan söylüyor.` (kural, mercan zemin; sayaç bu satırın sağında).

**Açıklama metni:** JSON `caption` (ifadelerin tam metni, soru: "Aralarında âşık olan var mı; varsa kim ya da kimler?").

**Taslağa göre değişenler (ifadeler ve cevap aynı):** soru kancaya alındı (hâkimin açılış sözü), film kural satırında ve kartta biter; pano satırları ifadelerin altyazısıdır (aynı yazı iki kez görünmesin, balon panoya binmesin). h2'nin seslendirmesi `tts`'te "biri"nden sonra virgülle (whisper iki denemede "bir yalan" duydu; üçüncüde doğru). Hâkimin satır etiketi "Hâkim" (sayacın kural satırına sığması için "Hâkim Hikmet Bey" kısaltıldı).

## Stil kareleri ve düzeltmeler (3 Ara)
Bakılan anlar: 0; 0,4; 7,5; 10,35; 12,5; 17,5; 20,5; 23; 24,5; 27,5; 31; 33; 39,3; 43 (son temas kâğıdı: `out/temas_108-kim-asik.png`).
1. Grup plânında ad kartları üst üste biniyordu, "FERHA" kırpıktı → sanık aralığı 220 px, kart 214 px, Defne grup dışında solda.
2. Pano plânlarında konuşan İsmet'in ve Necmi'nin ağzı panonun altında kalıyordu → kadrajlar yüz yüksekliğine göre yeniden kuruldu (Mecnun plânı üçlü, kural için Hikmet+İsmet plânı eklendi), İsmet biraz uzatıldı (bacak 0,44/0,42, ölçek 222).
3. Sayaç hapı İsmet'in çenesine binecekti, sonra kural satırının ilk satırına değiyordu → sayaç kural satırının boş sağ yanında, kural satırı aralığı 76 px.
Ek: İsmet'in tepsisi KEREM kartını örtüyordu → tepsi bele indi; "yalan"da kalkan tokmak yüzün yanındaydı → baş hizasının üstüne ve dışına alındı. Determinizm: 33,4 sn karesi iki kez alındı, bayt bayt aynı.
