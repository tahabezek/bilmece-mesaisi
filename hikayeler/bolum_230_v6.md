# 230 · Sekiz lambanın sırrı (v6, yeni tarz, 29 Ara 2026; B grubu: kurgu ve kurallar aynı, görünüm, açılış ve soru yeni)

Onaylı değişiklik: `hikayeler/yeni_tarz_metinler_2026-12-28.md` → "B grubu taslakları", 230 satırı. Eski sürüm: `arsiv/230_eski_2026-12-29/`.

- **Logline:** Defne Hanım tek lambaya dokunur, Necmi Bey sekizini tersine çevirir; Hikmet Bey yalnız lambalara bakıp gizli sayıyı söyler.
- **Akılda kalacak tek şey:** gözümüzün önünde oynanan tur: 2 söner, hepsi ters döner, cevap yine 6.
- **İpucu:** oynanan turun kendisi (lamba durumları her planda tam ve okunur). Yöntemi kimse söylemez; grup, ok, hesap, ikilik sayı, renk kodu yok.
- **Mantık (ekranda yok):** referans cevap `hikayeler/bolum_222-232.md` § 230. Örnek tur 24 Ara'da doğrulandı, aynen korundu.

## Lamba durumları (`engine/b230.js` → `lambalar()`, tek kaynak)

| Aşama | Yanık |
|---|---|
| Gösteri öncesi (Hikmet Bey odada; kare 0) | 0, 2, 4, 5 |
| Necmi Bey düzeni kurar: "yaktım"da 3'ü yakar, "söndürdüm"de 4'ü söndürür → **başlangıç** | 0, 2, 3, 5 |
| Defne Hanım 2'yi söndürür | 0, 3, 5 |
| Necmi Bey sekizini tersine çevirir (sayaçta ve takip kartında böyle durur) | 1, 2, 4, 6, 7 |

Gösteri öncesi düzen bilerek başlangıçtan farklı: Hikmet Bey başlangıcı görmemeli. Yanık lamba sarı dolu (koyu numara), sönük lamba koyu dolu (krem numara); parlama, hale, ışık çokgeni yok.

## Vuruş tablosu

| # | Plan (ölçek) | Replik | Ana eylem | Lambalar |
|---|---|---|---|---|
| 1 | Geniş 1,1x, kapı sağda | Hikmet Bey: Ben çıkıyorum, bakmıyorum! | Kare 0'da kapıya yürüyor; kapı önünde parmak sallar, çıkar, kapı kapanır | 0, 2, 4, 5 |
| 2 | Defne Hanım + Necmi Bey 1,24x | Necmi Bey: Masada sıfırdan yediye numaralı sekiz lamba var. | iki eli sıranın üstünde açılır | 0, 2, 4, 5 |
| 3 | aynı plan | Necmi Bey: Lambaları istediğim gibi yaktım, söndürdüm. | "yaktım"da 3'e, "söndürdüm"de 4'e parmakla dokunur | → 0, 2, 3, 5 |
| 4 | İkili 1,29x | Necmi Bey: Defne Hanım'a gizli bir sayı söylüyorum, sıfırla yedi arasında: altı. · Defne Hanım: Ben yalnızca bir lambaya dokunabilirim. | Defne Hanım yaklaşır; kart arkası dönük kalkar, "altı"da döner: 6; Defne Hanım tek parmak kaldırır; kart iner | 0, 2, 3, 5 |
| 5 | Defne Hanım + Necmi Bey 1,22x | Defne Hanım: İki numarayı söndürüyorum. · Necmi Bey: Benim de bozma hakkım var: | Defne Hanım 2'nin tepesine dokunur, soldan çıkar; Necmi Bey kumandayı çıkarır | → 0, 3, 5 |
| 6 | Necmi Bey tek 1,45x | Necmi Bey: istersem sekizini birden tersine çeviririm. | kumandayı gösterir | 0, 3, 5 |
| 7 | Geniş 1,1x, kapı sağda | Necmi Bey: Çeviriyorum. · Hikmet Bey: Başta lambalar nasıldı, | düğmeye basar, sekizi birden döner; kapı açılır, Hikmet Bey girer | → 1, 2, 4, 6, 7 |
| 8 | Necmi Bey + Hikmet Bey 1,1x (kesmesiz) | Hikmet Bey: Defne Hanım hangisine dokundu, Necmi Bey çevirdi mi, bilmiyorum. · Yalnızca lambalara bakıyorum. Gizli sayı altı. | omuz silker; bakışı sırayı baştan sona tarar; "altı"da kameraya döner, Necmi Bey şaşırır | 1, 2, 4, 6, 7 |
| 9 | Necmi Bey + Hikmet Bey 1,36x | Necmi Bey: Doğru! · Hikmet Bey dışarıdaydı: görmedi, duymadı. | baş sallar; eliyle kapıyı gösterir, başını iki yana sallar | 1, 2, 4, 6, 7 |
| 10 | Üçlü 1,1x | Necmi Bey: Kaç kere denesek biliyor. · Peki Hikmet Bey gizli sayıyı nasıl biliyor? | Defne Hanım soldan döner; Necmi Bey ikisine bakar, kameraya sorar, omuz silker | 1, 2, 4, 6, 7 |
| 11 | aynı plan, 10 sn sayaç, doğrusal itme | (üst satır) Bunu nasıl yapıyorlar? | Necmi Bey sıraya eğilir, ikisine döner, omuz silker; Hikmet Bey ve Defne Hanım sırrı tutar | 1, 2, 4, 6, 7 |

Üst satır: "Sekiz lamba, bir gizli sayı" → "Hikmet Bey dışarıda, görmüyor" → "Hikmet Bey sayıyı bilecek mi?" → "Bunu nasıl yapıyorlar?". Hiçbiri yönteme yönlendirmez.

## Gösterilmez
- Yöntemi çağrıştıran yazı, işaret, ok, grup, renk kodu, ikilik sayı, hesap.
- Belirli bir lambaya yakın plan. Lambalar eş aralıklı ve aynı model.
- Gizli sayı kartı Hikmet Bey odadayken görünmez (yalnız 4. planda).
- Videoda cevap ve ikinci soru (dokuz lamba) yok; ikinci soru açıklama metninde kalır.

## Kadro, mekân, ses
- Kadro: Hikmet Bey (sihirbaz), Defne Hanım (asistan), Necmi Bey (organizatör); `yeni: true`. Yan karakter yok. Hikmet Bey'in değneği kalktı.
- Mekân: gösteri odası. Üç ana renk: çam yeşili duvar, kiremit masa örtüsü, lamba sarısı. Duvardan duvara masa; üçü masanın arkasında.
- Kadraj kısıtı: lamba sırası her planda tam ve güvenli alanda (x 90–920) kalsın diye ölçek en çok 1,46x; numara ekranda ≥ 44 px.
- Ses: h1 (yeni) ve c0 (eski h1'in ilk cümlesi, Necmi Bey'e geçti), q1 (yeni) üretildi; c1, d1, c2, h2, h3, c3, d3, d6 eski kayıtlar. Ahmet sesli satırlar `rate +0%`.
- Döngüler: bayrak ipi, kamera itmesi. Efektler: kapı (çıkış, giriş), tık ×2 (Necmi Bey), tık (Defne Hanım), pop (kart), pop + hışırtı (çevirme).

## Replikler
| id | kim | metin |
|---|---|---|
| h1 | Hikmet Bey | Ben çıkıyorum, bakmıyorum! |
| c0 | Necmi Bey | Masada sıfırdan yediye numaralı sekiz lamba var. |
| c1 | Necmi Bey | Lambaları istediğim gibi yaktım, söndürdüm. Defne Hanım'a gizli bir sayı söylüyorum, sıfırla yedi arasında: altı. |
| d1 | Defne Hanım | Ben yalnızca bir lambaya dokunabilirim. İki numarayı söndürüyorum. |
| c2 | Necmi Bey | Benim de bozma hakkım var: istersem sekizini birden tersine çeviririm. Çeviriyorum. |
| h2 | Hikmet Bey | Başta lambalar nasıldı, Defne Hanım hangisine dokundu, Necmi Bey çevirdi mi, bilmiyorum. |
| h3 | Hikmet Bey | Yalnızca lambalara bakıyorum. Gizli sayı altı. |
| c3 | Necmi Bey | Doğru! |
| c4 | Necmi Bey | Hikmet Bey dışarıdaydı: görmedi, duymadı. Kaç kere denesek biliyor. |
| q1 | Necmi Bey | Peki Hikmet Bey gizli sayıyı nasıl biliyor? |
| d3, d6 | Defne Hanım | aynen (cevapsız kesimde atılır) |

## Kulakla kontrol
- h1 "bakmıyorum!" vurgusu; c0 "sekiz lamba" (whisper yine "damba" duydu); q1 soru tonu.
- Kapı, tık ve pop efektlerinin dengesi.

## v7 notu (29 Ara akşam)
- Kadraj yeniden kuruldu: ana plan "masa planı" (lamba sırası x 104–906, lamba 96 px, numara 64 px, sıra y 1100–1240; kadro masanın arkasında göğüsten yukarı, KS 1,34). Geniş plan (0,88x) yalnız çıkışta (0–2,3 sn) ve dönüşte (h2).
- Ses: h1, c0, q1 hızı +%0; satır araları 0,4–0,45 sn; "Gizli sayı altı" ile "Doğru!" arası 1,5 sn sözsüz şaşkınlık anı (küçük efektle). `buldumSinir` 54; Buldum 51,7 sn, kesilmiş süre 53,9 sn.
- Bağımsız göz turu: h1 "Ben çıkıyorum, bakmıyorum!"; c3 "Doğru!" ayrı satır, c4 "Hikmet Bey dışarıdaydı: görmedi, duymadı. Kaç kere denesek biliyor."; q1 "Peki Hikmet Bey gizli sayıyı nasıl biliyor?"; üst satır "Hikmet Bey dışarıda: görmüyor, duymuyor". Buldum 52,9 sn, kesilmiş süre 55,0 sn.
