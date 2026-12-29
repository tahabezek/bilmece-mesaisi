# Yeni tarz: yapı notu (sürüm 2, 28 Aralık 2026)

Örnek film: 269 (yeni sürüm). Bu not, `YAYIN_KURALLARI.md`'nin yerine geçmez; yayın kuralları aynen sürer. Burada bir bölümün nasıl kurulacağı yazar.

## 1. Veri ne diyor

Kaynak: 71 gönderinin 15 Aralık'a kadarki izlenme süresi (Buffer) ve 28 Aralık'ta kanal sayfasından okunan izlenmeler.

| Grup | Gönderi | İzlenme oranı (ortanca) | Ortalama izleme (ortanca) |
|---|---|---|---|
| 600'ün altında kalan | 7 | %39 | 13,8 sn |
| 600–4.000 | 50 | %40 | 19,2 sn |
| 6.500 ve üstü | 12 | %65 | 31,5 sn |

(4.000–6.500 arasındaki 2 gönderi tabloda yok.) İzlenme oranı = ortalama izleme ÷ film süresi.

**Güçlü bulgu**
- İzlenmeyle en çok birlikte giden şey izlenme oranı (sıra korelasyonu 0,73; cevapsız filmlerde 0,81). Patlayan üç gönderi: 051 %103, 060 %93, 061 %84.

**Zayıf ya da yok**
- Cevapsız filmlerde süre, kelime sayısı ve sorunun geldiği saniye oranla neredeyse hiç birlikte gitmiyor (−0,07 ile 0,18). Yalnız kısaltmak yetmez.
- İlk repliğin uzunluğu da tek başına açıklamıyor (0,13).

**En altta kalanlar ayrı bir soru**
- 600'ün altında kalanların oranı orta grupla aynı (%39 ve %40). Bu gönderiler daha kötü izlendiği için değil, az kişiye gösterildiği için düşük. Nedeni bu veriden görünmüyor; kancayı düzeltmenin bunu çözeceğine söz verilemez.
- Kesin ayrım yalnız Instagram uygulamasında: gönderi istatistiğindeki "atlama oranı" (kanca) ve "takipçi olmayanlar" (dağıtım).

**16 Aralık'tan sonraki 12 gönderi (küçük örnek, ipucu sayılır)**
- Uzun kural anlatıp strateji ya da en büyük/en küçük sayı soranlar: 206 (59), 224 (134), 216 (353), 223 (1.656), 212 (2.756). Ortanca 353.
- Geri kalanlar: 214 (33.200), 130 (7.105), 115 (2.946), 122 (2.429), 119 (2.188), 228 (1.524), 116 (579). Ortanca 2.429.
- 228 de strateji sorusudur; onu öbür gruba koymak farkı biraz azaltır, yönünü değiştirmez. 206 henüz bir günlük bile değildi.

**İçerik okuması (yorum, ölçüm değil)**
- Tutanlarda karakterler oyunu izleyicinin önünde oynuyor: "Bir, iki ya da üç. Birini tuttum.", "Bu iki kalem aynı.", "Bilmiyorum. / Ben de bilmiyorum. / Şimdi biliyorum."
- Kalanlarda karakterler kural okuyor: "Yirmi zarfa istediğiniz parayı ya da borcu yazın, istediğiniz sırayla…"

## 2. İskelet

| Süre | Ne olur | Ölçüt |
|---|---|---|
| 0–2 sn | Olayın ortasından girilir: biri koşar, durdurur, itiraz eder | İlk replik ≤ 6 kelime; hareket kare 0'da başlamış |
| 2–8 sn | Anlaşmazlık ya da tuhaflık görünür | İzleyici kimin ne istediğini anlar |
| 8–20 sn | Kurallar yaptırılarak gösterilir | Bir replikte tek kural; arka arkaya en çok 2 kural cümlesi |
| 20–23 sn | Soru, karar vermek zorunda olan kişiden çıkar | Tek soru; ≤ 12 kelime; ikinci soru yok |
| 10 sn | Sayaç | Karakter kararsızlığını oynar; ipucu işaret edilmez |
| ~2 sn | Takip kartı, aynı mekânda | Mekân kopmaz |

Hedef film süresi 32–42 sn. Kurallar bu süreye sığmıyorsa bilmece kısaltılmaz (cevabı bozulur), sırası sona atılır.

## 3. Kanca

- İlk cümle bir eylem, itiraz ya da oyun hamlesidir. Tanıtım, tarih, isim sayma ve "şöyle bir kural var" ile başlanmaz.
- Kare 0 tek bakışta okunur: bir kişi, bir hareket, bir yer.
- Üstteki tek satır izleyicinin kafasındaki soruyu sorar ve film ilerledikçe değişir (269: "Kayıtla nasıl oynamışlar?" → "Hırsız gerçekte hangi kapıdan kaçtı?"). Cevaba yönlendirmez.

## 4. Soru ve konuşma

- Soruyu Necmi Bey ya da Hikmet Bey sorar; Defne Hanım sormaz.
- Soru bir dertten çıkar: "E ben şimdi iskeleye mi koşayım, çarşıya mı?" "Sizce…", "bulun bakalım" kalıbı yok.
- Hitap: Hikmet Bey, Defne Hanım, Necmi Bey. Espri olayın içinden gelir.

- **İpucunu karakter söylemez, izleyici fark eder** (kullanıcı, 28 Ara). İpucu ekranda açıkça görünür ama adı anılmaz, yakın plana alınmaz, sayaçta yazmaz.
- İpucunun bulunduğu görüntü tam ekran ve aydınlık gösterilir; bir karakter "bir daha izleyin" dediği anda baştan sona yeniden oynar. Film karakterin sorusuyla kapanır; sayaçta kayıt dönmez, sorunun sahnesi sürer (kullanıcı, 28 Ara).
- Son soru seçenekleriyle birlikte, tek başına anlaşılır.

## 5. Karakterler

**Değişmez (kimlik):** yüz çizgileri, baş ve gövde oranları, saç biçimi, kaş, bıyık, gözlük, küpe, fular, yelek, hırka, kulaktaki kalem ve ana renkler. Kaynak: `engine/cast.js` kartları.

**Gelişir (`engine/kadro2.js`, kartta `yeni: true`):** yalnız el (avuç, başparmak, manşet), yumuşak dirsek ve diz, gömlek yakası, hırka cebi. Asıl gelişme çizimde değil oyundadır: duruş, bakış, tepki.

**Oyun:** Necmi Bey aceleci, bedeniyle oynar. Defne Hanım fark eden kişi, az ve kesin hareket eder. Hikmet Bey sakin, eliyle gösterir. Konuşmayan karakter dinlediğini belli eder (bakış, baş).

## 6. Renk, mekân, sadelik

Kullanıcı (28 Ara): "Yeni format çok AI hissettiriyor, özellikle karakterler ve bazı anlar ışıklar." İlk sürümdeki ışık ve parlama katmanı bu yüzden kaldırıldı.

**Yasak:** karakterin çevresinde parlak kenar, ışık huzmesi, hale, köşe karartması, renk geçişi, alın/saç/kumaş parlaması, yanıp sönen pırıltı, altın çerçeveli kutu, iris ve kırışıklık gibi süs ayrıntı.

**Yerine:** düz renk, tek kalınlıkta kontur, yerde tek düz gölge. Gece hissi parlamayla değil renk seçimiyle verilir. Karakter arkadan renk farkıyla ayrılır. Test: "Bu ayrıntıyı silince sahne bir şey kaybediyor mu?" Hayırsa silinir. Şıklık eklenerek değil, çıkarılarak aranır.

- Her bölümün kendi yeri ve 3 ana rengi olur. Arka arkaya iki bölüm aynı mekânı ya da aynı baskın rengi kullanmaz.
- En az 3 ayrı kadraj: geniş, yakın, ikinci mekân ya da ters açı.
- Altyazı kutusuz, konturlu; konuşanın renginde; yüzün üstüne binmez; en çok 2 satır.

## 7. Bölüm başına kontrol

1. Metin onayı alındı mı (render'dan önce)?
2. İlk replik ≤ 6 kelime ve bir eylem mi?
3. Tek soru mu, bir dertten mi çıkıyor?
4. Arka arkaya ikiden fazla kural cümlesi var mı?
5. Ses kapalıyken ilk 8 saniye anlaşılıyor mu?
6. Bölüm 6'daki yasaklardan biri sahneye girmiş mi?
7. Karakter kimliği ve bilmecenin mantığı korunuyor mu?
8. Otomatik kapılar, bağımsız göz, sonra mühür.

## 8. Tarzı nasıl ölçeceğiz

İlk 5 yeni bölüm, yayından 48 saat sonra okunur. Karşılaştırma: izlenme oranı (eski ortanca %40). Hedef: 5 bölümün ortancası ≥ %55. Tutmazsa görünüm kalır, kurgu yeniden ele alınır. Tek bölümün izlenmesine bakıp karar verilmez.

## 9. Yeniden çekim sırası (öneri)

| Sıra | Bölüm | Neden | Açılış fikri (metin onayı ayrıca alınır) |
|---|---|---|---|
| 1 | 298 Son zarf | "Bilmiyorum" zinciri, 214 ve 051 ile aynı damar | Necmi Bey kutuya uzanır, durdurulur |
| 2 | 283 Üç kez bilmiyorum | Aynı damar; araya başka bölüm girer | Doğrudan ilk "Bilmiyorum" ile girilir |
| 3 | 186 Ters kampanya | Kısa, görsel, gündelik | "Derya, bu yazı ters olmuş!" |
| 4 | 121 Kardeş ziyareti | Gündelik terslik, kural az | "Kal oğlum, yarın gidersin." |
| 5 | 297 Ya birimiz unutulduysa | Duygusu var, kuralı fazla | Necmi Bey boş kutusuna bakar |

Yayında 298 ile 283 arka arkaya konmaz. Uzun kurallı 215, 226, 231, 229, 222, 230, 232 sona kalır.
