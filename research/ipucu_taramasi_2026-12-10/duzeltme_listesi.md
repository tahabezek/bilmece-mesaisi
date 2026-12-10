# Mühürlü stokta "göze sokulan ipucu" taraması (10 Aralık 2026)

Ölçüt (kullanıcı, bölüm 106 üzerinden): cevabı işaret eden fazla özel söz gevşetilir; ipucuna yakın çekim, yalnız onu göstermek
için atılmış plan ve sayaçta yeniden gösterme yapılmaz. İpucu doğal eylemin içinde, bir kez görünür.

Tarama: 20 mühürlü bölüm, dört bağımsız salt-okur inceleme (storyboard + bölüm dosyası + sahne kodu + 1 fps şerit). Bulgular
incelemecilerin; "karar" sütunu benim. Görüntü bulgularını düzeltirken karelerde kendim doğrulayacağım. Ses dinlenmedi.

**Durum (10 Ara, 03:10): hepsi yapıldı.** Kullanıcının "evet hepsini yap" onayıyla 13 bölüm düzeltildi, yeniden render edildi,
otomatik kapılardan geçti, şeritleri gözle denetlendi ve yeniden mühürlendi. 113 yalnız açıklama (mührü aynı).

| Bölüm | Yeni mühür | Yeniden seslendirilen (kulakla kontrol) |
|---|---|---|
| 107 | c9b6025a | yok |
| 114 | d33a6d25 | yok (yalnız replik sırası değişti) |
| 115 | 63341514 | a3 |
| 116 | 459eef95 | h2 |
| 118 | 2e2bf1e4 | h6 |
| 119 | cd071a62 | h3 |
| 121 | 0e8b2b15 | k4, h1 |
| 122 | b16a6592 | a1 |
| 125 | 3fd4bcd9 | yok |
| 129 | 3015489a | h4 |
| 130 | a3416f6d | h2 |
| 132 | 075fd964 | dla, dlb, dsb |
| 133 | be2b717a | h2 |

Listeden sapmalar: 114'te perde planı kalkınca bir saniye durgun kaldı; Hasan'a baş sallama eklendi. 132'de dsb de gevşetildi
("ortalık aydınlanmadan" kalktı). 133'te h2 boyunca dede ikili planda tuşlamayı sürdürüyor. Ses dinlenmedi; bağımsız göz denetimi yapılmadı.

## Düzeltilecekler (yayın sırasına göre)

| Sıra | Bölüm | Bulgu | Düzeltme | İş |
|---|---|---|---|---|
| #83 | 107 Vesikalık | Sayacın son 4,4 sn'sinde vesikalığa ikinci tam ekran yakın çekim (itmeyle). | `fotoIns2` çıkar; sayaç üçlü planda biter. İlk kısa yakın çekim kalır. | render |
| #86 | 113 Küs ustalar | Açıklama: "Bahçede ilk hamleyi Hüsnü Usta'ya bırakıyor, içeride kendisi başlıyor." (düzeneğin anahtarı tek cümlede). | "…Hüsnü Usta'ya bırakıyor." | **yapıldı** (yalnız açıklama) |
| #87 | 114 Kapı deliği | Hikmet'in "Bileziği kimin aldığını şimdi anladım" repliği Hasan'ın ipucu cümlesinin hemen ardında; aynı cümlede kadraj perdeye açılıyor, Hasan perdeyi gösteriyor, Hikmet oraya bakıyor. | Sıra: Hasan → Tolga → "anladım" (yeni ses gerekmez). Perde planı, işaret ve bakış çıkar. Açıklamada "o an" kalkar, sıra aynı olur. | zamanlama + render |
| #88 | 115 Okuyamayan nine | Yastığın altındaki zarf destesine tam ekran yakın çekim; sayaçta zarf 10 sn kadrajın ortasında; üç replikte üç "zarf". | Yakın çekim çıkar, eylem ikili planda; sayaçta zarf kadraj dışı; a3 "…sonra yastığının altında saklardı." | ses + render |
| #89 | 116 Kahvede yemin | Hikmet: "Dur Cemil Bey, o gazeteyi bir aç." (cevabın durduğu nesneyi adıyla gösteriyor). Açıklamada gazete üç kez. Tek iki efekt gazetenin el değiştirmesinde. | h2 → "Dur Cemil Bey, daha bitmedi." Açıklama aynı; efektler çıkar ya da başka eyleme taşınır; sızıntı listesine "GAZETEYİ AÇ". | ses + render |
| #91 | 118 Akşam pratiği | El tutma 20 sn (sayacın tamamı dahil) kadrajın ortasında; h6 "elini avucuna aldı, bir süre sevdi". | El tutma bir kez, sorudan önce; sayaçta eller ayrı. h6 → "Annesi kızının elini tuttu, bir süre konuşmadı." Açıklama aynı. | ses + render |
| #92 | 119 Yarık değnek | h3 ve açıklama: "Ayrı ayrı çentik tutsalar…" (mekanizmanın yarısı). | "Ayrı ayrı hesap tutsalar iki sayı çıkacaktı…" | ses + render |
| #94 | 121 Kardeş ziyareti | "Aynı akşam" beş yerde (k4, h1, kart, açıklama ×2): minibüsün dönüş saatini söylüyor. | Hepsi "aynı gün". Akşam yalnız görüntüde kalır. | ses + render |
| #95 | 122 Solak kâtip | Sayacın son 4,6 sn'sinde 1920 mektebine, yazan çocuğa yakın dönüş (dönemin dördüncü gösterimi). | `mson` çıkar; sayaç dede + Ada planında biter. | render |
| #98 | 125 Kaybolan şey | Açıklama: "ofiste kimse kalmamış" (ortamın sessizliğini yazıyor). Sayacın sonunda insansız, durgun pencere + çaydanlık planı. | Açıklama **yapıldı**. `ins` çıkar; sayaç ikili planda biter. | render |
| #101 | 129 Ötmeyen çaydanlık | h4 "çaydanlığı avuçladı" (avucu işaret ediyor; ayrıca cevapla çelişiyor: Emre dokunmadı). Sayaçta omuzdaki bez sallanıyor. | "Dört torun tek tek kilere girip çıktı, sonra sofraya oturdu." Açıklama aynı. Bezin sallanması kalkar. | ses + render |
| #102 | 130 Karlı otopark | h2 "Öbür arabaların hizasına park ettim" (mekanizmayı söylüyor). | "Ocak ayıydı. Sabah geldim, arabamı park ettim." Hizalanma yalnız görüntüde. Açıklama aynı. | ses + çapalar + render |
| #104 | 132 Turp gibi kulaklar | Kart "Ninem karanlıkta duymuyor." 43 sn ekranda; lamba iki replikte adıyla; lambayı yakmaya ayrı plan; sayaçta lambalı bahçeye dönüş. | Kart "Ninem bazen duymuyor."; dla "Bir süre hep böyle sorar.", dlb "Az sonra yine her şeyi duyar."; lamba planı çıkar (geniş planda arka eylem); sayaç mutfakta kalır; açıklamada lamba bir kez. | ses + render |
| #105 | 133 Ezbersiz numara | Dedenin tuşlamasına 1,75× ayrı yakın plan (kancadaki aynı eylemin tekrarı); h2 "parmağıyla tek tek tuşlar". | `tus` planı çıkar; h2 "Aradığı her numarayı ezberden çevirir." | ses + render |

## Temiz bulunanlar (dokunulmayacak)

110 Beş kapı (#82, 11 Ara'ya kurulu), 112 Sade mi sütlü mü (#85), 120 Bir koyun eksik (#93), 123 Bacanaklar (#96),
127 Esnaf lokantası (#100), 131 Bayram sofrası (#103). 206 Sihirbazın gösterisi taranmadı: gizlenecek görsel ipucu yok.

## Kullanıcının kararına bıraktıklarım

- **114:** "kapı deliği" anahtar deliği diye de anlaşılabilir (oradan içerisi kısmen görülür). Cevap tutarlılığı sorusu; bu taramanın konusu değil.
- **121:** sayacın sonunda köy evine dönüş (Necmi yorganla, saatine bakıyor). Cevabı göstermiyor; bıraktım.
- **122:** el yakın çekimleri (temiz el / lacivert el) öncülü gösteriyor, yazı yönünü değil; bıraktım.
- **127:** Defne'nin ters açısında ocakta köfte tavaları var; cevap köfte değil (yanıltıcı ayrıntı).
- **119:** bölüm kimliği "yarik-degnek" cevabı içeriyor; medya adresinde görünür. Değiştirmek dosya adlarını değiştirir.

## Takvim notu

Bot 48 saat ilerisini kurar. 12 Aralık 20:00 yuvasına sıradaki mühürlü bölüm (107) 10 Aralık akşamı (≈20:13 TR koşusu) kurulur.
107 o saate kadar düzeltilmezse eski hâliyle kurulur; kurulduktan sonra değiştirmek Buffer'da silip yeniden kurmayı gerektirir.

## Bağımsız göz denetimi (10 Ara akşamı)

Yapıma katılmamış üç salt-okur denetçi 13 bölümün bitmiş videolarına baktı (şerit + yakın kareler; ses yok). Hiçbir bölümde cevabı
veren söz, kart ya da plan bulunmadı; sızıntı kelimesi yok. Bulguları karede doğrulayıp düzelttiklerim:

| Bölüm | Bulgu | Düzeltme | Yeni mühür |
|---|---|---|---|
| 132 | Açıklamada "Lamba yanınca yine her şeyi duyuyor" ve "ortalık daha aydınlanmadan" kalmıştı (videodan açık). | Açıklama videoyla hizalandı. | aynı (075fd964) |
| 133 | Sayacın ikinci yarısı ev planına dönüyor, telefon cepte görünüyordu. | Plan kalktı; sayaç parkta. | be2b717a |
| 121 | 27,55 sn: anne aynı kadrajda tek karede kayboluyordu (eskiden beri). | Necmi tek planı kalktı; cevap ikili planda. | 0e8b2b15 |
| 114 | 21,5 sn: Hasan'ın yerinde Tolga beliriyor, fatura kayboluyordu. | Tolga planı sıkılaştı, fatura elde kalıyor. | 801a1897 |

Doğrulayıp dokunmadıklarım (ipucuyla ilgisiz, eskiden beri; karar kullanıcının):
- 116: gazeteyi koltuk altında tutan kolda, bileğe yakın küçük bir parçada gazete kolun içinden görünüyor (katman hatası, film boyunca).
- 114: sayaç başlarken "şimdi anladım" balonu 0,2 sn sayaç etiketiyle üst üste biniyor; sayaçta komodin yakın planı (ipucu değil) duruyor.
- 122: dedenin mürekkebe uzanan eli 19,3–21,8'de sağ kenarda kesiliyor; soru altyazısının söz dizimi aksak ("hiç mürekkebe neden bulanmazdı").
- 129: "dört torun" sayılırken kaydırmalı planda dördüncü torun kenarda kalıyor; çaydanlık 17,9'da elden 0,2 sn'de kayboluyor.
- 107: Cevdet'in elindeki zarf 4,8→6,4 kesmesinde kayboluyor. 130: Hikmet'in tek planında Necmi'nin omzu kenarda yarım.
- Şablon: iki ve üç satırlı altyazıların son satırı y=1420 güvenli alan çizgisinin altına düşebiliyor (ortak motor).
- Çözülebilirlik notları: 115'te zarfın yazılı yüzü hiç görünmüyor (ipucu yalnız sözde); 130'da kara götüren tek söz "Ocak ayıydı", karelerde kar yok.

## Görüntü düzeltmeleri (10 Ara gece)

Kullanıcı "Evet, düzelt" dedi: yukarıdaki "doğrulayıp dokunmadıklarım" listesindeki eskiden kalma görüntü kusurları giderildi.
Her biri önce bitmiş videonun karesinde doğrulandı, düzeltmeden sonra yine bitmiş videodan bakıldı.

| Bölüm | Kusur | Düzeltme | Yeni mühür |
|---|---|---|---|
| 107 | Zarf, fotoğraf yakın planından sonraki kesmede kayboluyordu. | Usta zarfı karın hizasına indirir; zarf sonraki planlarda sağ elinde kalır, makineye sol el gider. | c9b6025a |
| 116 | Koltuk altındaki gazete dirsekte mercek biçiminde bir delikten görünüyordu. | Kol kırpma yolunun dolanma yönü düzeltildi, omuz başı eklendi. | 459eef95 |
| 122 | Şişeye uzanan el ve şişe sağ kenarda kesiliyordu; soru cümlesi aksaktı. | Kadraj genişletilip sağa alındı; "neden hiç mürekkebe bulanmazdı" (a1 yeniden seslendirildi). | b16a6592 |
| 129 | Torun planında kaydırma çalışmıyor, dördüncü torun kenarda kalıyordu; çaydanlık iki karede kayboluyordu. | Kaydırma kamera kancasına alındı (dört torun görünür); rafa koyma yavaşladı ve derinleşti. | 3015489a |
| 130 | Hikmet'in tek planında Necmi'nin omzu kenarda yarımdı. | Kadraj sola alındı. | a3416f6d |
| 114 | Sayaç başlarken sönmekte olan altyazı "SEN DE DÜŞÜN!" etiketiyle üst üste biniyordu. | Sayaç başlayınca altyazı sert çıkar. | d33a6d25 |

Kulakla kontrol: 122 a1 ("Ada, sence dedemin eli neden hiç mürekkebe bulanmazdı?") yeniden üretildi, dinlenmedi.
Dokunulmayanlar: altyazı son satırının y=1420 altına düşmesi (ortak motor); 114 sayacındaki komodin yakın planı (ipucu değil);
115 ve 130 çözülebilirlik notları (karar kullanıcının).
