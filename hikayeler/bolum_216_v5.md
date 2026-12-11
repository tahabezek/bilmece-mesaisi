# 216 · Kaybetmeyi reddeden adam (v5 storyboard, cevapsız tasarım, şartlı oyun bilmecesi, 2026-12-12)

**Kaynak:** kullanıcının getirdiği bilmece (iki uçtan zarf alma oyunu). Metin ve cevap kullanıcıdan; kurgu bizim üçlüye yedirildi:
Hikmet Bey ilk oyuncu (iddia sahibi), Necmi rakip (zarfları yazar ve dizer), Defne izler ve soruları sorar. İpucu yok; iki soru
sonda birlikte sorulur. "Matematik problemi yasak" kuralının bilinçli istisnasıdır (kullanıcı kararı, 9 ve 12 Aralık 2026).

**Logline:** Rakip zarfları dilediği gibi yazıp dizecek, stratejiyi de önceden öğrenecek; Hikmet Bey yine de geride kalmayacağını söyler.
**Akılda kalacak tek şey:** stratejisini rakibe baştan söyleyen ve yine kaybetmeyen adam.

## Şartlar (değişmez; her biri videoda söylenir ya da gösterilir)

- Masada yan yana 20 zarf. Her zarfın üstünde içindeki para ya da borç yazılı (+500 TL, −200 TL …). İki oyuncu da bütün tutarları görür.
- Oyuncular sırayla birer zarf alır; her hamlede yalnız kalanların en sağındaki ya da en solundaki alınabilir.
- Zarflar bitince herkes aldıklarının toplamı kadar kazanır ya da borçlanır.
- Tutarları ve sırayı rakip seçer. İlk oyuncu başlar, stratejisini baştan açıklar; iddiası: toplamı rakibinkinden az olmaz (eşitlik sayılır).

**Sorular (videonun sonunda):**
1. Hikmet Bey geride kalmamayı nasıl garanti ediyor?
2. Zarf 20 yerine 21 olsaydı aynı sözü verebilir miydi?

## Referans cevap (arşiv; videoda, açıklamada ve ekranda YOK)

`hikayeler/bolum_212-216.md` → "216 · Referans cevap". Doğrulama: `research/bes_zor_2026-12-12/dogrulama.mjs`
(20 zarf, 20.000 rastgele dizi: en kötü fark 0; 21 zarf örneği: −1000).

Filmdeki dizi (soldan sağa, sabit liste `TUTAR`; 20 farklı değer, 8'i eksi):
`+500 −200 +750 +50 −800 +400 −300 −100 +950 +350 +900 −250 −120 +850 +450 +700 −550 −650 +150 +600`
Dizi düzen sezdirmesin diye rastgele aramayla seçildi: eksiler iki konum türüne eşit dağılır (4 + 4), iki toplam birbirine yakındır
(1930 ve 1750), üçten uzun aynı işaretli dizi yoktur. Referans yöntem bu diziyle de tutar (Hikmet Bey 1930'luk tarafı toplar).

## Senaryo

| # | Zaman (çapa) | Plan | Ana eylem | Döngüler | Kamera | Efekt |
|---|---|---|---|---|---|---|
| 1 | 0 – h1:2+0,25 | Geniş: toplantı odası, uzun masa | Kare 0: masada tek sıra 20 zarf (sonuncusu boş ve yamuk), Hikmet Bey kollarını kavuşturmuş. 0,12 sn'de Necmi kalemi masaya indirir, Hikmet Bey ona döner | martı, duvar saati | 0,9× + itme | — |
| 2 | h1:2+0,25 – c1−0,2 | Tepeden masa, sol uçtan sağ uca kaydırma | 20 zarfın tutarları sırayla geçer ("…yan yana dizin. Tutarları ikimiz de göreceğiz.") | kaydırma | 0,97×, sabit hız (≈ 420 px/sn), uçlarda 0,55 sn yumuşama | hışırtı |
| 3 | c1−0,2 – c1:7 | Tepeden, sağ uç (5 zarf + masa ucu) | Necmi son zarfa "+600 TL" yazar, zarfı hizaya iter ("Sırayla birer zarf alacağız."); "en sağdaki"nde parmağıyla son zarfa dokunur | eller | sabit | düşme, pop |
| 4 | c1:7 – c1:12−0,15 | Tepeden, sol uç | Defne'nin eli "en soldaki"nde ilk zarfa dokunur (almaz) | el | sabit | pop |
| 5 | c1:12−0,15 – a1−0,12 | Tepeden, orta (6 zarf) | Hikmet Bey ortadaki bir zarfa uzanır; Necmi'nin açık avcu araya girer, sallanır: "Ortadakilere dokunmak yok." Hikmet Bey elini çeker | eller | sabit | vız |
| 6 | a1−0,12 – h2−0,1 | Geniş | Defne iki oyuncuyu gösterir, sonra iki elini birleştirir: "…aldıkları toplanır." | martı, saat | 0,9× + itme | — |
| 7 | h2−0,1 – h2:8−0,1 | Hikmet yakın | "İlk ben başlarım." (işaret parmağı havada) · "Kullanacağım stratejiyi de size baştan söylerim." (Necmi'ye döner, eli açılır) | saat | 1,42× + itme | — |
| 8 | h2:8−0,1 – c2−0,1 | İkili: Hikmet + Necmi | "Yine de toplamım sizinkinden az olmaz." (kollar kavuşur, kameraya; baş onayı). Necmi kuşkuyla bakar | saat | 1,42× | — |
| 9 | c2−0,1 – q1−0,12 | Necmi yakın | "Bütün zarfları ben dizeceğim," (kalemle masayı gösterir) "yine mi kaybetmeyeceksiniz?" (Hikmet Bey'e döner) | yaprak, saat | 1,42× | — |
| 10 | q1−0,12 – q2−0,1 | İkili: Defne + Hikmet | Defne kameraya sorar, eliyle Hikmet Bey'i gösterir; Hikmet Bey başını sallar | saat | 1,42× | — |
| 11 | q2−0,1 – q2> | Defne yakın | "yirmi bir"de boş bir zarf kaldırır | — | 1,42× | pop |
| 12 | q2> – d3 | Geniş, alçak kadraj | 10 sn sayaç + iki soruluk pano (50 px). Necmi kalemi çenesinde zarfları gözden geçirir, Defne elindeki boş zarfı çevirip bakar, Hikmet Bey kolları kavuşuk bekler | martı, saat, kalem | 0,8× + doğrusal itme | tik |
| 13 | d3 – son | Defne yakın (arşiv; cevapsız kesimde atılır) | "Buldum!" sıçrama; cevap gösterilmez | — | 1,42× | vuruş |

Tepeden planlarda altyazı kartın hemen altında durur (y = 525): zarf sırası kadrajın ortasında, alt yarıda sandalyeler ve halı kalır.

## Gösterme

- Zarflar numaralanmaz; birer atlayarak renklenmez, işaretlenmez; iki gruba ayrılmaz. Mürekkep tek renk (artı da eksi de).
- Toplam, hesap, ok, halka, vurgu yok. Hikmet Bey zarf saymaz; hiçbir zarfa dokunmaz (ortadakine uzanır, değmeden döner).
- Kimse zarf almaz: oyun başlamaz. Uçlara yalnız dokunulur (zarf yerinden oynamaz).
- 21. zarf yalnız q2'de ve sayaçta Defne'nin elinde, boş; masaya konmaz. Masadaki zarf sayısı her karede 20.
- Tutarlar her planda aynı sırada (`TUTAR` tek kaynaktır; geniş plan ve tepeden plan aynı `zarfAt` durumundan çizer).
- Altyazıda, kartta ve açıklamada cevap kelimeleri yok (bölüm JSON'undaki `sizinti` listesi).

## Görsel-mantık

- "İki oyuncu da görür": zarflar açık yüzleri yukarı, tek sıra; Hikmet Bey ve Necmi masanın aynı kenarında yan yana durur.
- Soldan sağa Defne, Hikmet Bey, Necmi. Tepeden planda eller buna göre girer: sağ uca Necmi (yeşil kol), sol uca Defne (mercan kol),
  ortaya Hikmet Bey (beyaz kol). Sağ ve sol her planda ekranın sağı ve soludur.
- Kare 0'da yalnız son zarf boştur; Necmi onu c1 başında yazar. Öteki 19 zarfın tutarı baştan yazılıdır.

## Kart

Zarfları rakibi yazıp dizer. / Nasıl hiç geride kalmaz?

(Belgedeki ilk satır "Zarfları rakibi dizer, ilk o başlar." 36 harf; set kuralı ≤ 33 ve `denetim.mjs` 34'ü aşınca uyarıyor. 28 harfe indirildi;
"ilk o başlar" bilgisi h2'de söyleniyor.)

## Replikler (75 kelime "Buldum!" öncesi)

| id | kim | metin |
|---|---|---|
| h1 | Hikmet | Necmi Bey, yirmi zarfa istediğiniz parayı ya da borcu yazın, istediğiniz sırayla yan yana dizin. Tutarları ikimiz de göreceğiz. |
| c1 | Necmi | Sırayla birer zarf alacağız. Yalnız en sağdaki ya da en soldaki alınabilir. Ortadakilere dokunmak yok. (ses "alacağız;" ile okundu; altyazı cümle cümle bölünsün diye nokta) |
| a1 | Defne | Zarflar bitince herkesin aldıkları toplanır. |
| h2 | Hikmet | İlk ben başlarım. Kullanacağım stratejiyi de size baştan söylerim. Yine de toplamım sizinkinden az olmaz. |
| c2 | Necmi | Bütün zarfları ben dizeceğim, yine mi kaybetmeyeceksiniz? ("Zarfları" satır başında "Sarfları" duyuluyordu; başa "Bütün" eklendi) |
| q1 | Defne | Hikmet Bey bunu nasıl garanti ediyor? |
| q2 | Defne | Zarf sayısı yirmi bir olsaydı aynı sözü verebilir miydi? |
| d3 | Defne | Buldum! (cevapsız kesimde atılır) |
| d6 | Defne | Bunu kaybetmeyi sevmeyen birine gönder. (cevapsız kesimde atılır) |

## Bilgi denetimi (hikayeler/soru_kaliplari_212-216.md)

| Çözüm için gereken bilgi | Videoda |
|---|---|
| 20 zarf, yan yana tek sıra | h1 "yirmi zarfa … yan yana dizin" + kare 0 ve tepeden kaydırma |
| Her zarfta para ya da borç; tutarlar açık, ikisi de görür | h1 "parayı ya da borcu yazın … Tutarları ikimiz de göreceğiz." + etiketler |
| Sırayla birer zarf; yalnız en sağ ya da en sol | c1 (üç planda oynanır) |
| Sonuç: alınanların toplamı | a1 |
| Tutarları ve sırayı rakip seçer | h1 "istediğiniz … istediğiniz sırayla", c2 |
| İlk oyuncu başlar; stratejisini baştan açıklar | h2 |
| İddia: toplamı rakibinkinden az olmaz | h2 |

## Kulakla kontrol

- h1 "yirmi zarfa" (whisper "20 Arfa" duydu; z'nin yutulup yutulmadığı) ve "Tutarları" (cümle başında T).
- h2 "Stratejimi" (whisper "Strate kimi") ve "toplamım" (whisper "toplamın"; m/n ayrımı anlamı değiştirir).
- c1 Necmi'nin titrek sesiyle üç cümle: "en sağdaki ya da en soldaki" anlaşılırlığı.
- c2 "Bütün zarfları" başlangıcı; q2 "yirmi bir" vurgusu.
- Efekt dengesi: iki "pop" (uçlara dokunma), "vız" (dokunmak yok), kaydırmadaki hışırtı.
