# 125 · Kaybolan şey (v6, yeni tarz, 29 Ara 2026; metin onaylı: `hikayeler/yeni_tarz_metinler_2026-12-28.md` § 125)

Sahne: `engine/b125.js`. Bölüm: `bolumler/125-kaybolan-sey.json`. Eski sürüm: `arsiv/125_eski_2026-12-29/`.

- **Cevap (değişmedi, videoda yok):** sessizlik.
- **İpucu:** bu bilmecede görsel ipucu yok; çözüm sözün kendisinde ("adını söyleyince"). Ekranda cevabı çağrıştıran hiçbir şey bulunmaz.
- **Mantık:** "Sır" ve "rüya" anlatılınca biter; bilmece yalnız adı söylenince biteni soruyor. Necmi Bey'in "Anlatınca demedim, adını söyleyince dedim" ayrımı tek şarttır.

| # | ≈ sn | Kadraj | Görüntü | Replik |
|---|---|---|---|---|
| 1 | 0–2,5 | Necmi Bey orta plan (1,42x) | Kare 0'da bardak inmektedir, 0,28'de masaya değer; el bardağı bırakır, işaret parmağı omuz hizasında kalkar | Necmi Bey: Bilirseniz çaylar benden! |
| 2 | 2,5–5,7 | İkili (1,2x) | Necmi Bey Defne Hanım'a döner, avucu açılır | Necmi Bey: Adını söylediğiniz an kaybolur. Nedir? |
| 3 | 5,7–8,0 | Defne Hanım yakın (1,55x) | Kesin bir baş hareketi, sol avuç göğüs altında açılır | Defne Hanım: Sır. Söyleyince sır kalmaz. |
| 4 | 8,0–9,5 | İkili (1,25x) | Necmi Bey başını iki yana sallar; Defne Hanım yukarı bakıp düşünür | Necmi Bey: Değil! |
| 5 | 9,5–12,0 | Defne Hanım yakın (1,68x) | "uçar"da göğüs altındaki el açılıp yana süzülür | Defne Hanım: Rüya. Anlatınca uçar gider. |
| 6 | 12,0–15,4 | Necmi Bey yakın (1,55x) | "demedim"de parmak iki yana, "dedim"de öne iner | Necmi Bey: Anlatınca demedim, adını söyleyince dedim. |
| 7 | 15,4–20,1 | Geniş (1,2x) | Necmi Bey duvar saatine bakar, sırıtır; sonra iki avcu açık Defne Hanım'a eğilir | Necmi Bey: Mesai bitiyor Defne Hanım. Adını söyleyince ne kaybolur? |
| 8 | 20,1–30,1 | Aynı plan, doğrusal itme | 10 sn sayaç: Defne Hanım düşünür (bakış gezer, bardağını alıp bırakır, eli yarım kalkar); Necmi Bey çayını iki kez yudumlar, saate ve Defne Hanım'a bakar, omuz silker | (üst satır) Adını söyleyince kaybolan şey ne? |
| — | ≈ 30,3 | | Kesim (`cevapsiz.mjs`), ardından aynı ofiste takip kartı | |

**Üst satır:** 8,9 sn'den itibaren "Sır değil.", 15,4 sn'den itibaren "Sır değil. Rüya değil.", sayaçta "Adını söyleyince kaybolan şey ne?". İlk iki satır onaylı metinde yoktur; yalnız çürütülen tahminleri yazar, cevaba yönlendirmez.

**Gösterilmez:** "şşş", dudağa ya da kulağa giden parmak/el, sus/sessiz levhası, kütüphane, ani susma, tıkırdayan saat. Boş eller boyun hizasını aşmaz. Tek istisna Necmi Bey'in çay yudumu (görevde istendi): bardağın ağzı dudağa gelir, tutan el çenenin altında kalır. Saatin saniye kolu tıkırdamaz, kesintisiz döner. Ofiste ses kaynağı (telefon, radyo, kalabalık) çizilmez.

**Kadro:** Necmi Bey, Defne Hanım. Hikmet Bey yok. Defne Hanım soru sormaz; "Sır." ve "Rüya." nokta ile, düz cümledir.

**Mekân ve renk:** mesai sonu ofis, düz renk. Üç ana renk: kayısı duvar (`#F3C47E`), gün batımı turuncusu (`#E7683A`: pencere göğü, halı, klasör, saksı), koyu erik (`#472A36`: masa, pencere çerçevesi, siluet, zemin tonu). Pencere (batan güneş, şehir silueti, tek martı), duvar saati, klasörlü raf, ortada ayaklı masa, iki çay bardağı.

**Döngüler:** güneş kesintisiz alçalır ve martı geçer; saatin saniye kolu döner; masadaki bardaklardan buhar.

**Ses:** edge-tts, `engine/voices.json` ayarları (Necmi Bey Ahmet −10%, Defne Hanım Emel +12%); satır başına hız/perde değişikliği ve son işlem yok. Müzik `yumusak`, kesilmez. Efekt: bardağın masaya değişinde `knock` (`n1+0.1`), iki kesmede `swish`. Sayaç tıkırtısı kanalın standart sayaç sesidir.

| id | Konuşan | Replik | sn (ölçülen) |
|---|---|---|---|
| n1 | Necmi Bey | Bilirseniz çaylar benden! | 0,12–2,05 |
| n2 | Necmi Bey | Adını söylediğiniz an kaybolur. Nedir? | 2,50–5,43 |
| d1 | Defne Hanım | Sır. Söyleyince sır kalmaz. | 5,78–7,77 |
| n4 | Necmi Bey | Değil! | 8,07–8,69 |
| d2 | Defne Hanım | Rüya. Anlatınca uçar gider. | 9,59–11,68 |
| n3 | Necmi Bey | Anlatınca demedim, adını söyleyince dedim. | 12,08–15,01 |
| q1 | Necmi Bey | Mesai bitiyor Defne Hanım. Adını söyleyince ne kaybolur? | 16,01–20,12 |
| d3 | Defne Hanım | Buldum! (arşiv, kesilir) | 30,42–30,95 |
| d6 | Defne Hanım | Bunu çok konuşan bir arkadaşına gönder. (arşiv, kesilir) | 31,65–33,70 |

Kesilmiş film ≈ 32,6 sn (kesim 30,30 + takip kartı 2,3).

## Düzeltme turu (29 Ara, bağımsız göz)

Replik ve ses dosyaları aynı; yalnız iki ara ve oyun değişti. Yukarıdaki tablonun saniyeleri bu tura göre kayar: d1 6,43 · n4 8,72 · d2 10,24 · n3 12,73 · q1 16,96 · sayaç 21,07–31,07 · kesim 31,25. Kesilmiş film 33,6 sn.

1. **"Sır"dan önce düşünme:** d1 arası 0,35 → 1,0 sn. Defne Hanım "Nedir?" biter bitmez bakışını yana-yukarı kaçırır; 5,73'te kendi yakın planına kesilir, 0,7 sn düşünür, sonra söyler.
2. **Saate bakış:** q1 arası 1,0 → 1,3 sn. Necmi Bey başını eğip saate döner ve işaret parmağıyla (göğüs hizasında) saati gösterir; Defne Hanım da saate bakar. "Defne Hanım" derken Necmi Bey ona döner.
3. **Çay iddiası:** Defne Hanım'ın bardağı boş (çaysız, buharsız). Necmi Bey kare 0'da kendi dolu bardağını koyar; "çaylar benden" Defne Hanım'ın boş bardağına karşılık gelir. Sayaçta Defne Hanım boş bardağını alıp içine bakar, bırakır; Necmi Bey kendi çayını yudumlar.
