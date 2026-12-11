# 214 · Üç alın, üç sayı (v5 storyboard, cevapsız tasarım, şartlı mantık bilmecesi, 2026-12-12)

**Kaynak:** kullanıcının getirdiği bilmece (üç kişi, alınlarında sayı, "bilmiyorum" zinciri). Metin ve cevap kullanıcıdan;
kadro bizim üçlü: Hikmet Bey = Ali, Defne = Burak, Necmi = Can. Kullanıcının isteği: ipucu yok, soru sonda sorulur.
"Matematik problemi yasak" kuralının bilinçli istisnasıdır (kullanıcı kararı, 9 ve 12 Aralık 2026).

**Logline:** Üç kişi alnındaki sayıyı bilmiyor; altı kez "bilmiyorum" denir ve yedinci sözde Hikmet Bey sayısını bilir.
**Akılda kalacak tek şey:** kimse sayı söylemeden öğrenilen sayı.

## Şartlar (değişmez)

- Üçünün alnına birer pozitif tam sayı yazılı. Herkes öteki ikisinin sayısını görür, kendisininkini göremez. Sayılar aynı olabilir.
- Üçüne de sayılardan birinin öteki ikisinin toplamına eşit olduğu söylenmiştir.
- Üçü de kuralları bilir, kusursuz mantık yürütür, ötekilerin de öyle düşündüğünü bilir. Herkes doğru söyler ve kendinden
  önce söylenen her şeyi duyar.
- Sırayla: Hikmet "bilmiyorum", Defne "bilmiyorum", Necmi "bilmiyorum"; ikinci tur: Hikmet "hâlâ bilmiyorum", Defne "hâlâ
  bilmiyorum", Necmi "hâlâ bilmiyorum"; sonra Hikmet: "Şimdi kendi sayımı biliyorum."
- İzleyici Defne'nin alnında 3, Necmi'nin alnında 4 görür.

**Sorular (videonun sonunda, sayaç panosunda):**
1. Hikmet Bey'in alnında hangi sayı yazıyor?
2. Kimse sayı söylemeden bunu nasıl öğrendi?

## Referans cevap (arşiv; videoda, açıklamada ve ekranda YOK)

`hikayeler/bolum_212-216.md` § 214'te durur (sayı ve gerekçe). Doğrulama: `research/bes_zor_2026-12-12/dogrulama.mjs`
(konuşma yalnız referans dünyada yedinci sözde çözülüyor). Bu dosyada ve bölümün hiçbir çıktısında tekrarlanmaz.

## Sahne düzeni ve görsel-mantık

- Ofis, ayakta üçgen: Hikmet Bey solda, **tam profilden** (yüzü sağa, ötekilere dönük); Defne ortada, Necmi sağda, ikisi
  kameraya (ve Hikmet Bey'e) dönük. Önde toplantı masası: not bloku, kalem, üç çay bardağı.
- Alınlarda sarı yapışkan not. Defne'nin **3**'ü ve Necmi'nin **4**'ü her planda açıkça okunur. Hikmet Bey'in notu profilden
  yalnız **ince bir kâğıt kenarıdır** (yüzü ötekilere bakar, kameraya değil): hiçbir karede okunmaz; boş kâğıt ya da "?" yok.
- Hikmet Bey'in önden planı yok; "Buldum!" planında kadrajda değil.
- Bakışlar gerçek: Hikmet Bey öteki ikisine bakar; Defne ve Necmi birbirinin alnına ve Hikmet Bey'in alnına bakar; kendi notuna
  bakmayı dener (gözler yukarı), göremez. Mekânda ayna, yansıtan cam, saat, takvim, rakam taşıyan nesne yok.
- Her replikte yalnız konuşanın ağzı oynar; her konuşana kendi yakın planı.

## Senaryo

| # | Zaman (çapa) | Plan | Ana eylem | Döngüler | Kamera | Efekt |
|---|---|---|---|---|---|---|
| 1 | 0 – a1:6 | Geniş üçlü | 0,3 sn'de Necmi gözünü yukarı, kendi notuna diker; Defne iki elini açıp üçünü gösterir ("Alnımıza… yapıştırdık") | çay buharı, yaprak | 1,06× + itme | — |
| 2 | a1:6 – a2 | İkili: Defne + Necmi | "Herkes ötekilerin sayısını görüyor": birbirlerinin alnına bakarlar; "kendisininkini göremiyor": ikisi de gözünü yukarı, kendi notuna diker | buhar | 1,3× | — |
| 3 | a2 – a2b | Geniş üçlü | Defne önce sol, sonra sağ elini açar (kalkık parmak yok); Hikmet Bey profilden başını sallar | buhar, yaprak | 1,06× + itme | — |
| 3b | a2b – a2b:4 | Defne yakın | "Sayılar aynı da olabilir." Necmi'nin, sonra Hikmet Bey'in alnına bakar, omuz silker | — | 1,42× | — |
| 3c | a2b:4 – h1 | Geniş üçlü | "Üçümüz de kusursuz düşünür, hep doğruyu söyleriz." Defne ötekileri gösterir; Hikmet Bey "kusursuz"da, Necmi "doğruyu"da başını sallar | buhar, yaprak | 1,06× + itme | — |
| 4 | h1 | Hikmet yakın (profil) | "Kendi sayımı bilmiyorum." rahat, avucunu açar | — | 1,4× | — |
| 5 | a3 | Defne yakın | "Ben de bilmiyorum." omuz silker | — | 1,42× | — |
| 6 | c1 | Necmi yakın | "Ben de bilmiyorum." omuz silker | — | 1,42× | — |
| 7 | c1> – h2 | Geniş üçlü (kısa) | bakışlar birbirinin alnına gider; tempo ağırlaşır | buhar, martı | 1,0× | — |
| 8 | h2 | Hikmet yakın (profil) | eli çenede, kaş çatık: "Hâlâ bilmiyorum." | — | 1,4× | — |
| 9 | a4 | Defne yakın | önce sola (Hikmet Bey'in alnına), sonra sağa (Necmi'nin alnına) bakar: "Ben de hâlâ bilmiyorum." | — | 1,42× | — |
| 10 | c2 | Necmi yakın | ensesini kaşır, bakışı ikisi arasında gider: "Ben de hâlâ bilmiyorum." | — | 1,42× | — |
| 11 | c2> – h3> | Hikmet yakın (profil) | durur, eli çenesinden iner, kaşı kalkar, **gülümser** (gülen göz, yanak): "Şimdi kendi sayımı biliyorum." | — | 1,4 → 1,46× | çın |
| 12 | c3 | Necmi yakın | hayret, iki elini açar: "Kimse yeni bir sayı söylemedi ki!" | — | 1,42× | — |
| 13 | q1 – q1:8 | Geniş üçlü | Hikmet Bey (profil) konuşur; "üç"te Defne, "dört"te Necmi başını sallar; notlar kadrajda | buhar, martı | 1,0× + itme | — |
| 14 | q1:8 – q1> | Hikmet yakın (profil) | "Benim alnımda hangi sayı var, bunu nasıl öğrendim?" gülümser, eli göğsünde, sonra avucunu açar | — | 1,4× | — |
| 15 | q1> – d3 | Geniş, alçak kadraj | 10 sn sayaç + iki soruluk pano; Defne ve Necmi birbirinin ve Hikmet Bey'in alnına bakıp düşünür, Necmi ensesini kaşır, Hikmet Bey gülümseyip başını sallar; geri sayım **rakamsız** (dilim + saniye nabzı) | buhar, martı, bakışlar | 0,9× + itme | — |
| 16 | d3 – d6> | Defne yakın (arşiv; kesimde atılır) | "Buldum!" sıçrama ve ışınlar; cevap gösterilmez | — | 1,42× | vuruş |

## Gösterme

- Cevap sayısı ve öteki aday sayı: hiçbir yerde (saat, takvim, dosya sırtı, nesne sayısı dahil). Mekânda rakam yalnız iki nottadır.
- Toplama ya da çıkarma işareti, hesap, düşünce balonunda sayı, ok, renk vurgusu yok.
- Hikmet Bey'in notunun yüzü; boş ya da "?" yazılı not.
- Kimse parmakla sayı göstermez; kimse hesap yazmaz.
- Altyazıda ve açıklamada cevap kelimeleri yok (bölüm JSON'undaki `sizinti` listesi).

## Kart

Altı kez “bilmiyorum” dendi. / Hikmet Bey'in alnında ne yazıyor?

## Replikler (78 kelime; "Buldum!" öncesi 78)

| id | kim | metin |
|---|---|---|
| a1 | Defne | Alnımıza birer pozitif tam sayı yapıştırdık. Herkes ötekilerin sayısını görüyor, kendisininkini göremiyor. |
| a2 | Defne | Bildiğimiz tek şey şu: sayılardan biri, öteki ikisinin toplamı. |
| a2b | Defne | Sayılar aynı da olabilir. Üçümüz de kusursuz düşünür, hep doğruyu söyleriz. |
| h1 | Hikmet | Kendi sayımı bilmiyorum. |
| a3 | Defne | Ben de bilmiyorum. |
| c1 | Necmi | Ben de bilmiyorum. |
| h2 | Hikmet | Hâlâ bilmiyorum. |
| a4 | Defne | Ben de hâlâ bilmiyorum. |
| c2 | Necmi | Ben de hâlâ bilmiyorum. |
| h3 | Hikmet | Şimdi kendi sayımı biliyorum. |
| c3 | Necmi | Kimse yeni bir sayı söylemedi ki! |
| q1 | Hikmet | Defne'nin alnında üç, Necmi Bey'in alnında dört yazıyor. Benim alnımda hangi sayı var, bunu nasıl öğrendim? |
| d3 | Defne | Buldum! (cevapsız kesimde atılır) |
| d6 | Defne | Bunu kendine güvenen birine gönder. (cevapsız kesimde atılır) |

Taslaktaki replikler değiştirilmedi; a2b koordinatörün 12 Ara eklemesidir ("eksiksiz bilgi": hiçbir şart yalnız açıklamada kalmaz). Ölçülen süre: q1 39,0 sn'de biter, "Buldum!" 49,3 sn, kesilmiş film 51,5 sn.

## Bilgi denetimi (videoda nerede)

| Çözüm için gereken bilgi | Videoda | Saniye |
|---|---|---|
| Pozitif tam sayılar; herkes ötekileri görür, kendini görmez | a1 + sahne (bakışlar, yukarı dikilen gözler) | 0,3–5,9 |
| Sayılar aynı olabilir | a2b, 1. cümle | 10,4–11,7 |
| Biri öteki ikisinin toplamı; üçü de bunu biliyor | a2 | 6,4–10,0 |
| Kusursuz mantık, herkes doğru söyler, herkes duyar | a2b, 2. cümle (duyma: üçü aynı masada, her söz ötekilerin yanında söylenir) | 12,0–14,7 |
| Konuşma sırası ve yedi söz | h1, a3, c1, h2, a4, c2, h3 | 15,2 · 17,0 · 18,4 · 20,4 · 22,3 · 24,4 · 27,2 |
| Dışarıdan görülen 3 ve 4 | notlar (0–49,2, Defne ve Necmi'nin her planında) + q1 | 32,2–35,2 |

## Kulakla kontrol

- a1 "Alnımıza": whisper "Anımıza" duydu (l yutulmuş olabilir).
- q1 "Benim alnımda": whisper "alnında" duydu; "üç" ve "dört" net mi.
- h2 "Hâlâ bilmiyorum." iki kelimelik satır: baştaki "Hâ" yutulmuş mu.
- Necmi'nin titrek sesiyle c1, c2 ve c3'ün anlaşılırlığı; ilk tur (çabuk) ile ikinci tur (ağır) arasındaki tempo farkı.
- h3 öncesindeki "çın" ile konuşmanın dengesi.
- a2b "Üçümüz de kusursuz düşünür, hep doğruyu söyleriz." vurgusu ve iki cümle arasındaki nefes.
