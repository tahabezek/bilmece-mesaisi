# 212–216 soru kalıpları (12 Ara 2026)

Her bilmece için üç şey var:
1. **Soru kalıbı:** videonun açıklamasında aynen duran tam metin. Çözmek için gereken her bilgi ve kaynaktaki örnekler içinde; ipucu ve cevap yok.
2. **Videoda söylenen/gösterilen:** aynı bilgilerin videodaki karşılığı. Çözüm için gereken hiçbir şart yalnız açıklamada kalmaz.
3. **Bilgi denetimi:** cevaba giden her adımın hangi şarta dayandığı (şart eksikse cevap tek olmaz; burada sınandı).

Cevaplar iki ayrı yöntemle doğrulandı: `research/bes_zor_2026-12-12/dogrulama.mjs` ve `dogrulama2.mjs`. Cevaplar `hikayeler/bolum_212-216.md` dosyasında "Referans cevap" başlıklarında; bu dosyada yazmaz.

Kullanıcının getirdiği metinlere göre yapılan değişiklikler her bölümün sonunda "Metin farkı" satırında.

---

## 212 · Açılması imkânsız kasa

**Soru kalıbı**

> Bir şirketin kasasından beş kişi sorumludur: bir müdür ve dört çalışan. Şirket sahibi kasanın güvenliği için dört şart belirliyor:
> • Müdür tek başına kasayı açamamalı.
> • Müdür, dört çalışandan herhangi biriyle birlikte kasayı açabilmeli.
> • Herhangi iki çalışan, müdür olmadan kasayı açamamalı.
> • Herhangi üç çalışan, müdür olmadan da kasayı açabilmeli.
> Bir çilingir kasaya istediği kadar farklı kilit takabiliyor ve her kilidin anahtarından istediği kadar kopya üretebiliyor. Her anahtar yalnızca ait olduğu kilidi açıyor. Kasanın açılabilmesi için bütün kilitlerin açılması gerekiyor. Kişiler birlikte hareket ederken yalnızca kendilerine verilen anahtarları kullanabiliyor.
>
> Çilingir bu dört şartın tamamını en az kaç kilitle sağlayabilir ve anahtarları nasıl dağıtmalıdır?

**Sayaç panosu:** "Çilingir bu dört şartı en az kaç kilitle sağlar?" · "Anahtarları kime, nasıl dağıtmalı?"
**Kart:** Müdür tek açamaz, üç çalışan açar. / En az kaç kilit gerekir?

**Bilgi denetimi**
| Çözüm için gereken bilgi | Kalıpta | Videoda |
|---|---|---|
| Beş kişi: bir müdür, dört çalışan | var | h2–h3 + sahne |
| Dört şart | var | h2, h3, h4, h5 (her biri oynanır) |
| Kilit ve kopya sayısı serbest | var | c1 |
| Her anahtar yalnız kendi kilidini açar | var | c1 |
| Kasa bütün kilitler açılınca açılır | var | c1 |
| Herkes yalnız kendisine verilen anahtarı kullanır | var | c1 |

Şartların hepsi gerekli: biri çıkarılırsa en az sayı değişir. Tam aramada 5 ve 6 kilitle tutan dağıtım yok, cevaptaki sayıda kilitle **tek** dağıtım var; yani iki soru da tek cevaplı.
**İpucu taraması:** kalıpta kilit ya da anahtar sayısı, eşleştirme sözü yok. Temiz.
**Metin farkı:** yok (yalnız noktalama).

---

## 213 · Yalan söyleyen laboratuvar

**Soru kalıbı**

> Bir laboratuvarda 16 farklı su numunesi bulunuyor. Bunlardan yalnızca biri özel bir kimyasal madde içeriyor.
> Laboratuvardaki cihaz, birden fazla numuneden alınan örnekleri aynı anda test edebiliyor. Örneğin beş farklı numuneden alınan örnekler birlikte test edildiğinde, bunlardan herhangi biri aranan maddeyi içeriyorsa sonuç pozitif, hiçbiri içermiyorsa negatif çıkıyor.
> Ancak cihaz arızalı. Yapılacak testlerden en fazla birinin sonucu yanlış çıkabilir: pozitif olması gereken sonuç negatif, negatif olması gereken sonuç pozitif çıkabilir. Hiç hata olmaması da mümkün.
> Laboratuvar görevlisinin yalnızca yedi test yapma hakkı var. Aynı numuneden birden fazla test için örnek alabiliyor; fakat hangi numunelerin hangi testlere katılacağını, hiçbir test sonucunu görmeden belirlemek zorunda.
> Görevli, cihaz yanlış sonuç verse bile aranan numuneyi kesinlikle bulabileceğini söylüyor.
>
> 1) Bunu nasıl başarabilir?
> 2) Numune sayısı 16 yerine 17 olsaydı aynı şartlar altında bunu başarmak mümkün olur muydu?

**Sayaç panosu:** "Defne maddeli numuneyi nasıl kesin bulur?" · "Numune 16 yerine 17 olsaydı yine başarabilir miydi?"
**Kart:** Cihaz bir kez yalan söyleyebilir. / 16 şişe, 7 test: nasıl bulur?

**Bilgi denetimi**
| Çözüm için gereken bilgi | Kalıpta | Videoda |
|---|---|---|
| 16 numune, yalnız biri maddeli | var | a1 |
| Karışım testi: biri maddeliyse pozitif, hiçbiri değilse negatif (örnekli) | var | a2 + oynanır (iki örnek karışım) |
| Aynı numune birden çok teste girebilir | var | a2b (yeni satır) + oynanır |
| En fazla bir test yanlış; yönü iki türlü; hiç yanılmayabilir | var | c1 |
| 7 test hakkı | var | h1 |
| Liste sonuç görülmeden, baştan yazılır | var | h1 |
| Sonuç kesin olmalı | var | a3 |

"En fazla bir" sözü kritik: "tam bir" denseydi de "birden çok" denseydi de cevap değişirdi. "Sonuç görmeden" şartı da kritik (ek sorunun cevabı buna dayanıyor).
**İpucu taraması:** kalıpta kod, sıra, gruplama sözü yok. Temiz.
**Metin farkı:** yok.

---

## 214 · Üç alın, üç sayı

Kadroya uyarlama: Ali → Hikmet Bey, Burak → Defne, Can → Necmi Bey. Sıra ve sayılar aynı.

**Soru kalıbı**

> Hikmet Bey, Defne ve Necmi Bey'in alınlarına birer pozitif tam sayı yazılıyor. Herkes diğer iki kişinin sayısını görebiliyor ancak kendi sayısını göremiyor. Sayıların aynı olması yasak değil.
> Üçüne de bu sayılardan birinin diğer ikisinin toplamına eşit olduğu söyleniyor. Üçü de kuralları biliyor, kusursuz mantık yürütüyor ve birbirlerinin de aynı şekilde düşündüğünü biliyor. Herkes kendisinden önce söylenen bütün ifadeleri duyuyor ve herkes doğruyu söylüyor.
> Aralarında sırayla şu konuşma geçiyor:
> Hikmet Bey: Kendi sayımı bilmiyorum.
> Defne: Ben de bilmiyorum.
> Necmi Bey: Ben de bilmiyorum.
> Ardından aynı sırayla tekrar konuşuyorlar.
> Hikmet Bey: Hâlâ bilmiyorum.
> Defne: Ben de hâlâ bilmiyorum.
> Necmi Bey: Ben de hâlâ bilmiyorum.
> Bunun üzerine Hikmet Bey gülümseyerek şöyle diyor:
> Hikmet Bey: Şimdi kendi sayımı biliyorum.
> Sen ise dışarıdan Defne'nin alnında 3, Necmi Bey'in alnında 4 yazdığını görebiliyorsun.
>
> Hikmet Bey'in alnında hangi sayı yazıyor ve hiç kimse yeni bir sayı söylemediği hâlde Hikmet Bey bunu nasıl öğreniyor?

**Sayaç panosu:** "Hikmet Bey'in alnında hangi sayı yazıyor?" · "Kimse sayı söylemeden bunu nasıl öğrendi?"
**Kart:** Altı kez “bilmiyorum” dendi. / Hikmet Bey'in alnında ne yazıyor?

**Bilgi denetimi**
| Çözüm için gereken bilgi | Kalıpta | Videoda |
|---|---|---|
| Pozitif tam sayılar; herkes ötekileri görür, kendini görmez | var | a1 + sahne |
| Sayılar aynı olabilir | var | a2b (yeni satır) |
| Biri öteki ikisinin toplamı; üçü de bunu biliyor | var | a2 |
| Kusursuz mantık, herkes doğru söyler, herkes duyar | var | a2b (yeni satır) |
| Konuşma sırası ve yedi söz | var | h1, a3, c1, h2, a4, c2, h3 |
| Dışarıdan görülen 3 ve 4 | var | sahne (baştan sona okunur) + q1 |

"Sayılar aynı olabilir" şartı süs değil: cevabın gerekçesi, iki sayının aynı olduğu bir durumun düşünülmesinden geçiyor; bu yüzden videoda da söyleniyor. Konuşmanın tam altı "bilmiyorum" içermesi de şart: benzetimde, öteki aday sayı için altıncı söz "biliyorum" çıkıyor; bir tur eksik olsaydı cevap belirlenemezdi.
**İpucu taraması:** kalıpta iki aday sayı, toplama/çıkarma sonucu yok. Temiz.
**Metin farkı:** yalnız adlar.

---

## 215 · Altı ortağın anlaşması

**Soru kalıbı**

> Altı ortak, kazandıkları 100 puanı kendi aralarında paylaşacak. Ortakların kıdem sırası A, B, C, D, E ve F şeklinde.
> En kıdemli ortak, puanların nasıl dağıtılacağına dair bir teklif sunuyor. Ardından kendisi dâhil bütün kalan ortaklar oy kullanıyor.
> Teklifin kabul edilmesi için oyların yarısından fazlasının evet olması gerekiyor. Örneğin altı kişi varsa en az dört evet gerekiyor.
> Teklif reddedilirse teklifi sunan ortak hiçbir şey alamadan ayrılıyor ve sıradaki ortak yeni bir teklif sunuyor. Son kişi tek başına kalırsa 100 puanın tamamını alıyor.
> Herkes kendi kazanacağı puanı en yüksek seviyeye çıkarmaya çalışıyor ve diğerlerinin de aynı şekilde düşündüğünü biliyor.
> Bir ortak, teklif kabul edildiğinde kazanacağı puan, teklif reddedildiğinde kazanacağı puandan daha fazlaysa evet oyu veriyor. Daha az veya eşitse hayır diyor. Teklif sahibi kendi teklifine evet diyor.
> Puanlar negatif olamıyor, bölünemiyor ve 100 puanın tamamının dağıtılması gerekiyor.
>
> İlk teklifi sunacak olan A, teklifinin kabul edilmesini garanti ederek kendisine en fazla kaç puan ayırabilir? Diğer ortaklara kaçar puan vermelidir?

**Sayaç panosu:** "A, reddedilmeden kendine en çok kaç puan ayırabilir?" · "Ötekilere kaçar puan vermeli?"
**Kart:** Teklifi reddedilen eli boş gider. / A kendine en çok kaç puan ayırır?

**Bilgi denetimi**
| Çözüm için gereken bilgi | Kalıpta | Videoda |
|---|---|---|
| Altı ortak, 100 puan, kıdem sırası A–F | var | a1 + harf levhaları |
| En kıdemli teklif eder; kendisi dahil herkes oylar | var | a2 |
| Yarıdan FAZLA evet (altı kişide en az dört) | var | a2 |
| Ret: teklif sahibi puansız ayrılır, sıra bir sonrakine geçer | var | c1 |
| Tek kalan 100 puanı alır | var | c1 (eklendi) |
| Herkes yalnız kendi puanını büyütür, ötekilerin de öyle düşündüğünü bilir | var | a3 |
| Fazlaysa evet; az ya da EŞİTSE hayır | var | a3 |
| Teklif sahibi kendine evet der | var | a2 ("kendisi dahil") + h1 |
| Puanlar tam sayı, eksi olmaz, 100'ün hepsi dağıtılır | var | h0 (yeni satır) |

Bu bilmecenin cevabı kurala çok duyarlı: "yarıdan fazla" yerine "en az yarısı" ya da "eşitse evet" denseydi sonuç başka olurdu. Verilen kurallarla her aşamada en iyi teklif **tek** (bütün teklifler tarandı), dolayısıyla iki sorunun da tek cevabı var.
**İpucu taraması:** kalıpta "sondan başla" türü yönlendirme, ara dağılım yok. Temiz.
**Metin farkı:** "100 puanlık ödülü" yerine "100 puanı" (yayın denetimi açıklamada "ödül" kelimesini yarışma dili sayıp geçirmiyor; anlam aynı).

---

## 216 · Kaybetmeyi reddeden adam

**Soru kalıbı**

> İki arkadaş bir masaya yan yana 20 zarf diziyor. Her zarfın üzerinde içindeki para veya borç miktarı yazıyor. Örneğin bir zarfın üzerinde +500 TL, diğerinde −200 TL yazabiliyor. İki oyuncu da bütün zarfların üzerindeki miktarları görebiliyor.
> Oyuncular sırayla birer zarf alıyor. Ancak her hamlede yalnızca kalan zarfların en sağındaki veya en solundaki zarfı seçebiliyorlar. Aradaki zarfları alamıyorlar.
> Bütün zarflar bittiğinde herkes aldığı zarflardaki para ve borçların toplamı kadar kazanıyor veya borçlanıyor.
> İlk oyuncu arkadaşına şöyle diyor: “Zarflara istediğin miktarları yaz ve istediğin sırayla diz. Hatta kullanacağım stratejiyi oyun başlamadan önce sana açıklayayım. Yine de toplam kazancımın seninkinden düşük olmayacağını garanti edebilirim.”
>
> 1) İlk oyuncu bunu nasıl başarabilir?
> 2) Zarf sayısı 20 yerine 21 olsaydı yine aynı garantiyi verebilir miydi?

**Sayaç panosu:** "Hikmet Bey geride kalmamayı nasıl garanti ediyor?" · "Zarf 20 yerine 21 olsaydı aynı sözü verebilir miydi?"
**Kart:** Zarfları rakibi dizer, ilk o başlar. / Nasıl hiç geride kalmaz?

**Bilgi denetimi**
| Çözüm için gereken bilgi | Kalıpta | Videoda |
|---|---|---|
| 20 zarf, yan yana tek sıra | var | h1 + sahne |
| Her zarfta para ya da borç (örnekli); tutarlar açık, ikisi de görür | var | h1 (eklendi) + sahne |
| Sırayla birer zarf; yalnız en sağ ya da en sol | var | c1 (oynanır) |
| Sonuç: alınanların toplamı | var | a1 |
| Tutarları ve sırayı rakip seçer | var | h1 |
| İlk oyuncu başlar; stratejisini baştan açıklar | var | h2 |
| İddia: toplamı rakibinkinden düşük olmaz (eşitlik sayılır) | var | h2 |

İddia "kazanırım" değil, "geride kalmam"dır; kalıpta ve replikte böyle (eşit tutarlarda beraberlik çıkar, "kazanırım" yanlış olurdu).
**İpucu taraması:** kalıpta sıra numarası, tek/çift, takım sözü yok. Temiz.
**Metin farkı:** yok.
