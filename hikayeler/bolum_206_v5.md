# 206 · Sihirbazın imkânsız gösterisi (v5 storyboard, cevapsız tasarım, gösteri bilmecesi, 2026-12-09)

**Kaynak:** kullanıcının getirdiği bilmece (sihirbaz–asistan kart gösterisi). Metin ve cevap kullanıcıdan; kurgu bizim
üçlüye yedirildi: Hikmet Bey sihirbaz, Defne Hanım asistan, Necmi Bey seyirci. Kullanıcının isteği: ipucu yok, iki soru sonda sorulur.
"Matematik problemi yasak" kuralının bilinçli istisnasıdır (kullanıcı kararı, 9 Aralık 2026).

**Logline:** Hikmet Bey odadan çıkar; Necmi Bey on beş karttan dördünü seçer; Defne Hanım birini kutuya kapatır, üçünü açık dizer ve o da
çıkar. Necmi Bey uçtaki iki kartın yerini değiştirir. Hikmet Bey girer, üç karta bakar ve kutudaki kartı söyler.
**Akılda kalacak tek şey:** üç açık kart, kapalı kutu ve hiç yanılmayan adam.

## Şartlar (soru metni, olduğu gibi)

- Masada 1'den 15'e numaralı 15 kart var. Sihirbaz odadan çıkar.
- Seyircilerden biri istediği dört kartı seçer.
- Asistan dört karttan birini kapalı bir kutuya koyar; kalan üçünü dilediği sırayla, açık hâlde masaya dizer. O da çıkar.
- Seyirci isterse en soldaki ve en sağdaki kartın yerini değiştirir.
- Sihirbaz girer, yalnız masadaki üç karta bakar ve kutudaki kartı söyler. Gösteri defalarca tekrarlanır; hiç yanılmaz.
- Yöntem önceden kararlaştırılmıştır; iletişim yok, gizli işaret yok. Sihirbaz yalnız üç kartın numarasını ve dizilişini görür;
  uçların değişip değişmediğini bilmez.

**Sorular (videonun sonunda):**
1. Sihirbaz ve asistanı bunu nasıl başarıyor?
2. Masada 15 yerine 16 kart olsaydı aynı koşullar altında bu gösteriyi gerçekleştirebilirler miydi? Neden?

## Referans cevap (arşiv; videoda, açıklamada ve ekranda YOK)

**1. Yöntem (15 kart).**
- Asistan dört kartı küçükten büyüğe sıralar (a < b < c < d) ve toplar. Toplamın 4'e bölümünden kalan 0 ise en küçük (1.)
  kartı, 1 ise 2.'yi, 2 ise 3.'yü, 3 ise en büyük (4.) kartı kutuya koyar.
- Sihirbaz açık üç kartın toplamını (T) bulur. Masada görmediği 12 kartı küçükten büyüğe 1–12 diye numaralar. "T + sıra
  numarası 4'e tam bölünür" şartını sağlayan sıra numaraları her zaman tam 3 tanedir (12 ardışık sayıda her kalandan üç
  tane); kutudaki kart bu üç adaydan biridir.
- Üçünden hangisi olduğunu ortadaki kart söyler: asistan açık üç kartın en küçüğünü ortaya koyarsa 1. aday, ortancasını
  koyarsa 2. aday, en büyüğünü koyarsa 3. aday. Uçların yer değiştirmesi ortadaki kartı değiştirmez; işaret bozulmaz.
- Neden tutar: kalan k ise kutuya giren kart dörtlünün (k+1). küçüğüdür; kendinden küçük tam k açık kart vardır, yani
  12 kartlık listedeki sırası "kendi değeri − k" olur. Öyleyse T + sıra = (dört kartın toplamı) − k; bu da 4'ün katıdır.
- Örnek: 3, 7, 12, 13 → toplam 35, kalan 3 → 4. kart (13) kutuya. Açık kartlar 3, 7, 12; T = 22. Kalan 12 kartta sırası
  2., 6. ve 10. olanlar aday: 2, 8, 13. Kutudaki kart 3. aday; asistan açık kartların en büyüğünü (12) ortaya koyar:
  masa 3 12 7 (ya da 7 12 3).
- Filmdeki turlar: 2, 6, 9, 14 → toplam 31, kalan 3 → 14 kutuda; T = 17; adaylar 4, 10, 14 → 3. aday → en büyük (9) ortada:
  2 9 6. · 4, 5, 11, 13 → toplam 33, kalan 1 → 5 kutuda; T = 28; adaylar 5, 9, 15 → 1. aday → en küçük (4) ortada: 11 4 13.

**2. 16 kart: yapılamaz.** Sihirbazın ayırt edebildiği durum sayısı sınırlıdır: açık üç kartın hangileri olduğu ve hangisinin
ortada durduğu (uçlar değişebildiği için soldaki/sağdaki ayrımı kullanılamaz). 16 kartta bu, C(16,3) × 3 = 560 × 3 = 1.680
farklı görüntü eder. Seyircinin seçebileceği dörtlü sayısı ise C(16,4) = 1.820. Her görüntü tek bir kutu kartına karşılık
gelmek zorunda olduğundan (yoksa sihirbaz yanılır) 1.680 görüntü en çok 1.680 dörtlüyü karşılar; en az 140 dörtlüde gösteri
çöker. 15 kartta sayılar tam eşittir: C(15,4) = 1.365 = C(15,3) × 3 = 455 × 3; yukarıdaki yöntem bu eşleşmeyi bire bir kurar.

## Doğrulama (üretimden önce, betikle)

`research/sihirbaz_2026-12-09/dogrulama.mjs` · çıktı:

```
15 kart: 1365 dörtlü, 1365 doğru, 0 hata   (her dörtlü hem uçlar değişmeden hem değişerek denendi)
örnek 3,7,12,13 → gizli 13 masa 3 12 7 | adaylar 2,8,13 | sihirbaz 13 13
tur 2,6,9,14 → gizli 14 masa 2 9 6 | ters 6 9 2 | sihirbaz 14 14
tur 4,5,11,13 → gizli 5 masa 11 4 13 | ters 13 4 11 | sihirbaz 5 5
16 kart, aynı yöntem: 1820 dörtlünün 560 tanesinde tutmuyor
n=15: dörtlü 1365, işaret 1365 → sayıca yeter;  n=16: 1820 > 1680 → İMKÂNSIZ
n=15: en büyük eşleme 1365 → bir yöntem VAR;  n=16: en büyük eşleme 1680 → hiçbir yöntem YOK (140 dörtlü açıkta kalır)
```

Sonuç: kullanıcının verdiği cevap doğru; düzeltme gerekmedi. Arşiv metninde yalnız anlatım açıldı (hangi kalanda hangi kart, sıra numarasının nereden sayıldığı, yöntemin neden tuttuğu). 16 kart için "hiçbir yöntem yok" sonucu hem sayma ile hem de en büyük eşleme hesabıyla doğrulandı.

## Senaryo

| # | Zaman (çapa) | Plan | Ana eylem | Döngüler | Kamera | Efekt |
|---|---|---|---|---|---|---|
| 1 | 0 – a1:3 | Geniş: ofis, gösteri masası | Hikmet Bey değneği savurur, "bileceğim" der, sağdaki kapıdan çıkar | bayrak ipi, martı | geniş 0,9× + itme | kapı |
| 2 | a1:3 – a3 | Tepeden masa | Necmi Bey 9, 2, 14, 6'yı işaretler; Defne Hanım kalanları kapatıp toplar, 14'ü kutuya koyar (0,3 sn açık görünür), kapağı kapatır; 2, 9, 6'yı dizer | eller | 1× + itme | pop ×4, hışırtı, kapak, kart ×3 |
| 3 | a3 – a3> | Geniş | Defne Hanım "Ben de çıkıyorum" (el sallar), "İsterseniz…" (kartları gösterir), sola, kadraj dışına yürür (sihirbazla aynı yere çıkmaz); Necmi Bey ellerini ovuşturur | bayrak, saat | geniş | — |
| 4 | a3> – h2−0,43 | Tepeden, yakın (sessiz) | Necmi Bey iki elle uçları değiştirir: 2 9 6 → 6 9 2; iki kart da sıranın üstünden geçer, ortadaki kartın üstünden geçilmez | eller | 1,12× | hışırtı |
| 5 | h2−0,43 – h2:4 | Geniş | Hikmet Bey girer, yerine yürür | bayrak | geniş | — |
| 6 | h2:4 – h2:7 | Tepeden | Üç kart ve kapalı kutu (vurgu yok) | itme | 1,25× | — |
| 7 | h2:7 – h2> | Hikmet Bey yakın | "…on dört." | değnek | 1,42× | — |
| 8 | h2> – c1:2 | Tepeden | Necmi Bey kapağı kaldırır: 14; "Nasıl yaptınız?" (ses) | el | 1,2 → 1,36× | çın |
| 9 | c1:2 – c1> | Geniş | Necmi Bey "Bir daha yapın!" diye kapıyı gösterir; Hikmet Bey yeniden çıkar; Defne Hanım masanın başında | bayrak | geniş | kapı |
| 10 | c1> – c2> | Tepeden (2. tur) | Necmi Bey'in eli dördüncü karttan kalkar (4, 5, 11, 13 halkalı); Defne Hanım 5'i kutuya kapatır, 11, 4, 13'ü dizer; Necmi Bey uzanır, vazgeçer: "dokunmuyorum" | eller | 1× | kapak, kart ×3 |
| 11 | c2> – h3> | Geniş | Hikmet Bey girer (Defne Hanım yok), masaya bakar: "Kutudaki kart beş." | bayrak | geniş | — |
| 12 | h3> – c3 | Tepeden | Kapak açılır: 5 | el | 1,2 → 1,36× | çın |
| 13 | c3 – q1 | Necmi Bey yakın | alkış → şüphe → omuz silkme ("bulamıyorum") → Hikmet Bey'e dönüp sorar: "Nasıl başarıyorsunuz?" | — | 1,42 → 1,46× | — |
| 14 | q1 – q1:6 | İkili: Defne Hanım + Hikmet Bey | Hikmet Bey Necmi Bey'e bakıp gülümser, "yeteneğimiz"de değneği kaldırır; Defne Hanım ona bakıp başını sallar | değnek | 1,42× | — |
| 15 | q1:6 – q2 | İkili, biraz yakın | İkisi kameraya döner: "Peki sizce bunu nasıl başarıyoruz?" | değnek | 1,46× | — |
| 16 | (kaldırıldı) | — | Eski 15. ve 16. planlar ("iz yok" için kart arkasına bakma, ayrı kamera sorusu) 9 Ara kullanıcı düzeltmesiyle çıktı | — | — | — |
| 17 | q2 – q2> | Defne Hanım + Hikmet Bey | Defne Hanım "on altı"da 16 numaralı kartı kaldırır | — | 1,42× | pop |
| 18 | q2> – d3 | Geniş, alçak kadraj | 10 sn sayaç + iki soruluk pano (50 px); üçü düşünür, değnek döner | bayrak, değnek, bakışlar | 0,9× + itme | tik |

Bağımsız göz düzeltmeleri (9 Ara): ikinci turda sihirbazın çıkışı ve dönüşü eklendi (önce yoktu: "zaten odadaydı" okunuyordu);
asistan sihirbazla aynı kapıdan değil soldan çıkar; uç değiştirme asistanın sözü bitip o çıktıktan sonra, sessiz planda yapılır;
taşınan kartlar üst kenarından tutulur (numara açık kalır).

Kullanıcı düzeltmesi (9 Ara): Hikmet Bey şartları sesli saymaz ("Önceden anlaştık; ama işaretleşmek yok, kartlarda iz yok" çıktı).
Necmi Bey "Nasıl başarıyorsunuz?" diye sorar, Hikmet Bey "O da bizim yeteneğimiz" der ve soruyu izleyiciye çevirir. Şartlar yalnız açıklama metninde durur.

## Gösterme

- Hesap, toplam, sıra numarası, ok, renk vurgusu yok. Ortadaki kart hiçbir karede öne çıkmaz; üç kart eşit sürede, soldan
  sağa dizilir. Kutuya giden kartın seçimi duraksamasızdır.
- Seçilmeyen 11 kart kapatılıp deste yapılır (Hikmet Bey yalnız üç açık kartı görür).
- İki turda da Hikmet Bey kartlar seçilip dizilirken odada değildir (çıkışı ve girişi gösterilir); Defne Hanım o dönmeden çıkar.
- Kutu kapalıyken içi görünmez; kapak yalnız Hikmet Bey söyledikten sonra açılır.
- Altyazıda ve açıklamada cevap kelimeleri yok (bölüm JSON'undaki `sizinti` listesi).

## Kart

Üç karta bakıp kutudakini bilir. / Bunu nasıl başarıyorlar?

## Replikler

| id | kim | metin |
|---|---|---|
| h1 | Hikmet Bey | Kutudaki kartı görmeden bileceğim. |
| a1 | Defne Hanım | Necmi Bey, bu on beş karttan dördünü seçin. |
| a2 | Defne Hanım | Birini kutuya koyuyorum; üçünü dilediğim sırayla açık diziyorum. |
| a3 | Defne Hanım | Ben de çıkıyorum. İsterseniz iki uçtaki kartın yerini değiştirin. |
| h2 | Hikmet Bey | Yerleri değişti mi, bilmiyorum; ama kutudaki kart on dört. |
| c1 | Necmi Bey | Nasıl yaptınız? Bir daha yapın! |
| c2 | Necmi Bey | Bu sefer dokunmuyorum. |
| h3 | Hikmet Bey | Kutudaki kart beş. |
| c3 | Necmi Bey | Helal olsun, hiç yanılmıyorsunuz! Bir şey yapıyorsunuz ama ne, bulamıyorum. Nasıl başarıyorsunuz? |
| q1 | Hikmet Bey | O da bizim yeteneğimiz, Necmi Bey. Peki sizce bunu nasıl başarıyoruz? |
| q2 | Defne Hanım | Masada on beş yerine on altı kart olsaydı yine başarabilir miydik? Neden? |
| d3 | Defne Hanım | Buldum! (cevapsız kesimde atılır) |
| d6 | Defne Hanım | Bunu kart numarası seven birine gönder. (cevapsız kesimde atılır) |

## Kulakla kontrol

- h2 "on dört" ve h3 "beş": sayıların net çıkması (whisper doğru duydu).
- q1 "O da bizim yeteneğimiz, Necmi Bey." tonu (övünen, gülümseyen mi) ve "Peki sizce" geçişi; q2 "on beş yerine on altı" vurgusu.
- Necmi Bey'in titrek sesi: c3 (7,2 sn, üç cümle) anlaşılırlığı; "ama ne, bulamıyorum" ile "Nasıl başarıyorsunuz?" arasındaki nefes.
- Efekt dengesi: kapı tıkları (a1 ve a3 altında), kapak sesi, iki "çın".
