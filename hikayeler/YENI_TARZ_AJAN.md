# Yeni tarz yeniden çekim brifi (29 Aralık 2026, ortak)

Proje: `C:\wamp64\www\bilmece` (Bilmece Mesaisi, Türkçe 2B çizgi animasyon, Instagram Reels 1080×1920). Görevin: mevcut bir bölümü **onaylanmış yeni metinle ve yeni tarzda** baştan çekmek. Bölüm numaran görev mesajında.

## Önce oku (sırayla)
1. `YENI_TARZ.md`: bağlayıcı yapı notu (iskelet, kanca, soru, karakter, sadelik, kontrol listesi).
2. `hikayeler/yeni_tarz_metinler_2026-12-28.md`: kendi bölümünün **onaylı** metni, cevabı, "gösterilmez" listesi.
3. Örnek film: `engine/b269.js`, `engine/kuyumcu.js`, `bolumler/269-hirsiz-hangi-kapidan-cikti.json`, `hikayeler/bolum_269_v6.md`. Yapıyı (build/draw, kart, altyazi, sayac, kapanis, JSON alanları, cevapsız düzeni) buradan al.
4. `engine/parca.js`, `engine/kadro2.js`, `ANIMATION_GUIDE.md` (Motor API bölümü), `hikayeler/AJAN_BRIEF.md` (ses hattı, kapılar, kadraj kuralları; YENI_TARZ.md ile çelişirse YENI_TARZ kazanır).
5. Bölümün eski sürümü: `engine/bNNN.js`, `bolumler/<id>.json`, `hikayeler/bolum_NNN_v5.md`. Yan karakter kartlarını (Derya, Elif, Emir, Rıfat Dede…), ses ayarlarını ve "gösterme/görsel-mantık" kurallarını buradan taşı.

## Değişmez kurallar
- **Replikler onaylı metindeki gibi, kelimesi kelimesine.** Yalnız TTS yanlış okursa `tts` alanını değiştir (kesmesiz yazım vb.); görünen `text` değişmez. Metinde gerçek bir mantık hatası görürsen düzeltme, raporla.
- Cevap, şartlar ve "gösterilmez" listesi değişmez. **İpucunu hiçbir karakter söylemez**, yakın plana alınmaz, sayaçta yazmaz; ama ipucu ekranda net ve tam görünür.
- Hitap: "Hikmet Bey, Necmi Bey, Defne Hanım" (yalın ad yok; TTS alanında kesmesiz). Kadro başka rol oynamaz; yan karakterler ayrı kartlardır. Soruyu Defne Hanım sormaz.
- "Cevap yorumlarda / yorumlara yaz" hiçbir yerde yazılmaz. Videoda cevap gösterilmez.
- **Sadelik (KATI):** düz renk, tek kalınlıkta kontur, yerde tek düz gölge. Yasak: renk geçişi (gradient), parlama, hale, ışık huzmesi, kenar ışığı, köşe karartması, saç/ten/kumaş parlaması, pırıltı, altın çerçeveli kutu, süs ayrıntı, zıplayan/elastik easing, boşta sallanma, rastgele parçacık.
- Karakterler `H.CARDS[k].yeni = true` ile (269'daki gibi) çizilir; yüz kimlikleri değişmez.
- Bölümün kendi mekânı ve 3 ana rengi olur (kuyumcu paletini kopyalama). En az 3 ayrı kadraj. İlk replik anında kare 0'da hareket başlamış olur; kare 0 boş değildir.
- Altyazı 269'daki gibi kutusuz, konturlu, konuşanın renginde, en çok 2 satır, yüzün üstüne binmez. Üst satır (kart) metindeki "(üst satır)" yazısıdır; cevaba yönlendirmez. Metin güvenli alanı: x 90–920, y 280–1420; yazı ≥ 44 px.
- Her kare t'nin saf fonksiyonudur; `Math.random` yok.
- Hedef kesilmiş film süresi 32–42 sn; 10 sn sayaç; sayaç boyunca karakter kararsızlığını oynar, her saniye hareket vardır.

## Dokunma
- Ortak dosyalar: `engine/cast.js, hikaye.js, parca.js, sahne.js, kadro2.js, kuyumcu.js, office.js, mekan.js, core.js`, `tools/*`, `config.json`, `state/*`. Yardımcı gerekiyorsa kendi `engine/bNNN.js` dosyana ya da yeni `engine/mNNN.js` dosyasına yaz.
- Başka bölümlerin dosyaları. Aynı anda dört ajan daha başka bölümleri çekiyor.
- **Yayın araçları ve Buffer: `tools/yayin.mjs`, `yeniden_kur.mjs`, `yt_kopya.mjs`, `analiz.mjs` çalıştırılmaz** (API kotası bitti). `denetim.mjs --onayla` (mühür) çalıştırılmaz. `git commit/push` yapılmaz.

## İş sırası
1. **Arşiv:** eski sürümü `arsiv/NNN_eski_2026-12-29/` altına kopyala (bölüm JSON, `engine/bNNN.js`, `hikayeler/bolum_NNN_v5.md`, `prebuilt/<id>.mp4`, `assets/voice/<id>/`).
2. **Storyboard:** `hikayeler/bolum_NNN_v6.md` (269 v6 biçiminde: ipucu, mantık, tablo, gösterilmez, kadro, ses, döngüler).
3. **JSON:** `bolumler/<id>.json`. `id, num, sira, slug, hashtags, caption, sizinti` korunur; `voice.lines` yeni metne göre yazılır (269'daki gibi sonda `d3` "Buldum!" ve `d6` paylaş cümlesi kalır, cevap satırı yok); `card` iki satır (≤ 40 harf); `sorular` tek soru; `countdown: "d3-0.3"`, `cdSure: 10`; eski `denetim` alanını **sil**; müzik ve sfx çapalarını yeni satır kimliklerine göre yeniden kur.
4. **Ses:** `py -3.14 tools/voice_tts.py bolumler/<id>.json` → `py -3.13 tools/voice_trim.py …` → `py -3.13 tools/voice_words.py …` → `node tools/ses.mjs …`. Her satırın whisper çıktısına bak. Ahmet sesli satırlarda `rate` en çok +4%; ses son işlemi (formant, pitch-shift) yok. "Aa," yazma (TTS "Anadolu Ajansı" okuyor).
5. **Sahne:** `engine/bNNN.js` baştan. Stil kareleri: `node tools/render.mjs <id> --sheet --at …`, Read ile açıp bak.
6. **Render:** `timeout 2400 node tools/render.mjs <id> --j 2` (başka ajanlar da render ediyor, `--j 2`'yi aşma) → `node tools/cevapsiz.mjs <id>` → `node tools/kapi.mjs <id>` → `cp out/bolum_<id>.mp4 prebuilt/<id>.mp4`.
7. **Kritik (en az bir tur):** temas kâğıdı kareleri çıkar ve kendin bak. YENI_TARZ.md madde 7 listesi; ayrıca: ipucu görünüyor mu, yasak nesne kadraja girmiş mi, kareler cevabın fiziğiyle tutarlı mı, altyazı yüze/karta biniyor mu, Türkçe büyük harf (i/İ), el nesneye değiyor mu. En kötü 3 sorunu düzelt, yeniden render et, yeniden bak.

## Rapor (son mesajın)
Kısa ve dürüst: kesilmiş film süresi, `kapi` çıktısının özeti (geçen/kalan), whisper'ın yanlış duyduğu satırlar, metinden sapma (varsa, nedeni), baktığın kare sayısı ve gördüğün kalan kusurlar, doğrulayamadığın şeyler. Dinleyemediğin sesi "kulakla kontrol" diye yaz. Yeniden render edip bakmadığın bir düzeltmeye "düzelttim" deme.

## İlk turdan dersler (29 Ara, A grubunun karelerinde görülen ortak hatalar)
- **Kadraj:** figürler karenin ortasında dar bir bantta kalmasın. Boş duvar üstte en çok %10, boş zemin/masa altta en çok %15. İkili/grup planı 1,25–1,35x, tekli plan 1,5–1,7x; sayaç planı da aynı ölçüde yakın.
- **Altyazı:** 269 ölçüsü (800 ağırlık, 62 px, 20 px kontur, taban y ≈ 1408). Figürün göğsüne, eline, nesneye binmez; kadrajı altyazıya yer kalacak biçimde kur.
- **Üst satır ve sayaç yazısı ≥ 44 px** (tercihen 45–54); pencere, saat, raf gibi ayrıntının üstüne binmez.
- **Çocuk karakter seslendirilmez** (YAYIN_KURALLARI.md [G]); çocuk görünür, sözünü yetişkin aktarır.
- Kenarda yarım kesilen tabela/yazı olmaz: ya tam ya hiç.
- İpucu telefonda okunacak büyüklükte olmalı; küçük ayrıntıya bırakma.
- Bitince film boyunca ~1 sn aralıklı güncel temas kâğıdını `out/temas_<id>.png` olarak bırak.

## B grubu (uzun kurallı bölümler: 175, 213, 226, 231, 229, 222, 230, 232)
Bu bölümlerde kurgu ve kurallar korunur; yenilenen görünüm, açılış ve sorudur. Onaylı değişiklikler `hikayeler/yeni_tarz_metinler_2026-12-28.md` içinde "B grubu taslakları" tablosunda (29 Ara'da onaylandı).
- **Kural replikleri mevcut JSON'daki hâlleriyle, kelimesi kelimesine kalır** (tabloda "aynen" denenler; tabloda yazan küçük çıkarmalar dışında). Yalnız yeni ilk replik eklenir, soru tabloda yazan tek soruyla değişir, ikinci soru (q2) videodan çıkar. `caption` ve `sorular` içindeki ikinci soru açıklamada kalabilir; videodaki pano/üst satır tek soruyu gösterir.
- **Mevcut sahnenin görsel mantığı doğrulanmıştır, bozma:** nesne durumları, sayılar, örnek tur, "gösterilmez" listesi (eski `engine/bNNN.js` ve `hikayeler/bolum_NNN_v5.md`). Sıfırdan yazmak yerine eski sahneyi yeni tarza çevirebilirsin: düz renk paleti (bölüme özgü 3 ana renk, eski ofis paletinin kopyası değil), `yeni: true` karakterler, kutusuz altyazı, üst satır, 269 tipi sayaç, takip kartı aynı mekânda; ışık/geçiş/parlama/karartma varsa sökülür.
- Açılış: yeni ilk replik kare 0'da başlamış bir eylemle oynanır (tabloda parantez içinde).
- Süre 45–55 sn kalabilir ("Buldum" sınırı 50 sn; aşarsa replik aralarını kıs, kelime atma). Arka arkaya ikiden fazla kural cümlesi bu grupta kaçınılmaz; her kural yine de yaptırılarak/gösterilerek oynanır.
- Sayaç ya da ekrandaki herhangi bir rakam cevabın sayılarını ele vermemeli.

## İlk kez izleyen gözü (29 Ara, kullanıcı eleştirisinden sonra ZORUNLU kapı)
Kullanıcı iki bariz hatayı kendisi yakaladı ve "ben söylemeden tespit etmelisin" dedi. Teknik kapılar (kapi, kadraj, piksel) bunları yakalamaz. Render'dan ÖNCE storyboard'u, render'dan SONRA filmi, bilmeceyi hiç bilmeyen biri gibi baştan sona izle ve şu soruları yazılı yanıtla (raporuna koy):
1. **Sıra:** her replik söylendiği anda anlaşılıyor mu? İzleyici "hangi sayılar, kim, ne oyunu" diye kalıyor mu? Kurulum, ona dayanan konuşmadan ÖNCE gelir (229'da konuşmayı öne almak yanlıştı).
2. **Oyun inandırıcı mı:** karakter söylediği şeyi yaşıyor mu? Hatırlayamayan adam önce dener, uğraşır, şaşırır (133'te "Sıfır beş… Ötesi gelmiyor!" çeyrek saniyede geçti; yanlış). Şaşkınlık, tereddüt, düşünme, fark etme anlarının her birine 0,8–2,5 sn oyun süresi ver; replikleri arka arkaya dizme.
3. **Çelişki:** bir karakterin sözü bir önceki sözüyle ya da hareketiyle çelişiyor mu ("hepsini biliyorum" deyip hemen pes etmek gibi)? Çelişki bilmecenin kendisiyse karakter de onu fark edip tepki verir.
4. **Tepki:** her önemli bilgiye karşıdaki karakter görünür tepki veriyor mu (kaş, geri çekilme, bakış), yoksa kuklalar sırayla mı konuşuyor?
5. **Soru:** soru geldiğinde izleyici cevaplamak için gereken her şeyi görmüş/duymuş mu, ve soru o ana kadar izlenen dertten doğal mı çıkıyor?
Bu beş sorudan birine "hayır" diyorsan düzelt, sonra rapor et; "kalan kusur" diye bırakma.

## Ek kurallar (29 Ara akşam)
- **Hitap her yerde "siz":** Hikmet Bey, Necmi Bey ve Defne Hanım birbirine "sen" demez. Eski JSON'dan gelen "hakkın var, yazacaksın, gideceksin, yardımcın" gibi ekler "hakkınız var, yazacaksınız…" olur ve satır yeniden seslendirilir. Replik, caption, sorular, üst satır hepsi taranır. (Yan karakterler ve çocuklar için doğal hitap serbest.)
- **Acele yok:** 50 sn "Buldum" sınırına sığmak için replik aralarını 0,2 sn'ye sıkıştırma, TTS hızını artırma. Uzun kurallı bölümde JSON'a `"buldumSinir": 54` (en çok 55) yazılabilir; kesilmiş süre ≤ 58 sn.
- **Bilmecenin nesnesi büyük olur:** lamba, çekmece, zar, kablo, şişe gibi bilmecenin üstünde oynandığı nesneler telefonda tek tek seçilecek boyda çizilir (nesne başına ≥ 90 px, üstündeki numara ≥ 56 px); nesneye dokunulan her an nesneyi tam gösteren yakın planda oynanır. Karakter büyük, nesne minik şerit olmaz (230'da oldu).
- **Sessizlik boşluğu yok:** düşünme/tepki araları müzik + küçük efektle doludur; hiçbir 0,5 sn tamamen sessiz kalmaz.
