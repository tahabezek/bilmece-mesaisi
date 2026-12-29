# 175 · Hatice Nine'nin kayığı (v6, yeni tarz, B grubu; 29 Ara 2026)

Onaylı değişiklik: `hikayeler/yeni_tarz_metinler_2026-12-28.md` → "B grubu taslakları" 175 satırı. Eski sürüm: `arsiv/175_eski_2026-12-29/`.
Sahne: `engine/b175.js`. Bölüm: `bolumler/175-hatice-ninenin-kayigi.json`.

- **Cevap ve şartlar değişmedi** (v5 ile aynı; doğrulama: `research/ozgun_uretim_2026-12-08/betikler/hatice_bagimsiz_dogrulama.mjs`: kayalıksız imkânsız, kayalıkla en az 16 sefer). Cevap videoda yok.
- **Mantık:** kayık 2 kişilik (Çakır dahil), kürek yalnız Hatice Nine ve Kerem'de, ortada 2 kişilik kayalık (yanaşan kayık dahil), Kerem yokken kaynana–gelin ve elti–elti kavgası (Elif varsa eltiler susar), Hatice Nine de Kerem de yokken Çakır gelinlere havlar, Elif büyüksüz kalamaz; her yerde geçerli.
- **Soru kimde:** Kerem. Kerem çocuk değil: Hatice Nine'nin yetişkin oğlu, kürek çeker, kanalın `genc` kartı. Eski sürümde sesi yoktu. Çocuk olan Elif'tir; görünür, seslendirilmez (YAYIN_KURALLARI [G]). Defne Hanım soru sormaz; tablodaki soru aynen Kerem'de.
- **Kerem'in sesi:** Ahmet, +8 Hz, +4% (son işlem yok). `voices.json`'daki `genc` girdisi formantlı olduğu için kullanılmadı; satır `who: "hikmet"` + satır içi `rate/pitch` ile üretildi.

## Tablo

| # | Plan | Replik | Olay (yaptırılarak) |
|---|---|---|---|
| 1 | Defne Hanım + Çakır + kayık (1,45x) | a1 Defne Hanım: Dur Çakır, kayık iki kişilik! | Kare 0: Çakır kayığa atılmış, şahlanıyor; Defne Hanım tasmasından tutuyor, parmak sallıyor. "iki", "kişilik"te oturaklarda 1, 2 |
| 2 | geniş (0,66x) | k1 Bugün karşı köyde düğün var, hepimiz gidiyoruz. | Köyü gösterir, herkes bakar; Elif el sallar |
| 3 | Kerem + Hatice Nine (1,7x) → Zehra, Elif, Çakır, Defne Hanım (1,5x), tek kayma | k2 Hatice Nine, oğlu Kerem, öbür gelini Zehra, Zehra'nın kızı Elif, Çakır ve ben. | Adı geçen selam verir (baş, kürek, el, kulak, el göğüste) |
| 4 | Zehra, Elif, Çakır, Defne Hanım (1,5x) | r1 Kimse yüzemez, Çakır da. | Dalga ayaklara gelir; Elif annesine sokulur, Çakır geri kaçar |
| 5 | Çakır + Defne Hanım + kayık (1,3x) | r2 Çakır da bir kişi sayılır. | Oturaklarda 1, 2; Çakır'ın başında "1 kişi" |
| 6 | Kerem + Hatice Nine (1,7x) | r3 Kürek çekmeyi yalnız Hatice Nine ile Kerem bilir. | Adı geçen küreğini kaldırır |
| 7 | kayık → kayalık (1,5x → 2x) | r4, r5 | Kamera bağlı kayıktan boş kayalığa kayar; "iki", "kişi"de kayalıkta 1, 2 |
| 8 | Hatice Nine, Zehra, Elif, Defne Hanım (Kerem kadraj dışı) | r6 | Hatice Nine iki geline ters bakar, küreği kuma vurur; gelinler de ters bakar, Zehra elini beline koyar |
| 9 | Zehra, Elif, Çakır, Defne Hanım | r7, r8 | Eltiler ters bakışır; Elif annesinin elini çeker, yumuşarlar. Çakır gelinlere dönüp hırlar; Defne Hanım geri çekilir, Zehra Elif'i kendine çeker; Çakır yine kayığa döner |
| 10 | Zehra + Elif (2,35x) | r9 | Elif suya doğru adım atar, Zehra elinden geri çeker, başını sallar |
| 11 | geniş | r10 | Üç halka: kıyı, kayalık, kayık |
| 12 | Kerem + Hatice Nine | q1 Kerem: E anne, hepimiz karşıya nasıl geçeceğiz? | Kerem annesine döner, avucu açık; karşıya bakar, omuz silker; Hatice Nine göle bakar |
| 13 | sayaç 10 sn: önce soldaki dörtlü, sonra sağdakiler ve kayık | (üst satır) Hepsi karşıya nasıl geçecek? | Kerem parmakla sayar, çenesini tutar; Hatice Nine küreği vurur; Elif el sallar; Çakır pati kaldırır; martı kayığa konar |
| 14 | takip kartı, aynı kıyı | d6 | Elif ve Defne Hanım el sallar |

## Metinden sapma
- r2 kısaldı: "Kayık en çok iki kişi alır;" yarısı onaylı tabloya göre açılışa taşındı ("kayık iki kişilik"); r2 = "Çakır da bir kişi sayılır." Tam hâli açıklama metninde duruyor.
- Sayaçtaki dokuz maddelik kural panosu kalktı (yeni tarz: tek üst satır). `kurallar` ve `denetim` alanları JSON'dan silindi.

## Gösterilmez (v5'ten, aynen)
- Sefer yok: kayık kalkmaz, içine kimse binmez (Çakır atılır ama tutulur). Kayalık her karede boş; kimse ona bakmaz/işaret etmez (yalnız r4–r5 eki ve r10 halkası).
- Kimse suya girmez; karşıda kimse görünmez. Defne Hanım ile Zehra eşit muamele görür. Elif hep Zehra'nın elinde.
- Her karede 5 insan + Çakır aynı kıyıdadır (kadraj dışında kalanlar dahil); kavga ve hırlama yalnız kuralın kısa oyunudur.
- v5'ten fark: dizilim değişti (Kerem, Hatice Nine, Zehra+Elif, Defne Hanım, Çakır, kazık, kayık). Çakır artık Hatice Nine'nin önünde değil, Defne Hanım ile kayığın arasında; şartı etkilemez (aynı kıyı).

## Mekân ve renk
Göl kıyısı, öğle. Üç ana renk: göl yeşili #5FA39A, kum #E3C99A, kayık kiremidi #C2412F. Düz renk, tek kontur; geçiş, parlama, ışın yok. Döngüler: su çizgileri, köyde bayraklar, martılar, kayığın salınımı.

## İlk kez izleyen gözü (render'dan önce, storyboard üstünde)
1. Sıra: evet. Önce olay ve kayığın kapasitesi, sonra nereye gidildiği, kimlerin gittiği, sonra kısıtlar; soru en sonda. Zayıf nokta: r2 ("Çakır da bir kişi sayılır") kapasite cümlesinden 10 sn sonra geliyor; bu yüzden o planda oturak etiketleri 1, 2 yeniden görünür ve Çakır'a "1 kişi" yazılır.
2. Oyun: Defne Hanım köpeği gerçekten tutuyor; her yasak bir olayla oynanıyor (dalga, kürek, ters bakış, el çekme, hırlama, geri çekme). Kural replikleri arka arkaya (B grubunda kaçınılmaz, "Buldum" sınırı 50 sn); tepkiler replik içinde oynanır.
3. Çelişki: yok. Çakır kayığa binemez, kimse binmez.
4. Tepki: her kuralda en az bir karşı tepki var (Elif sokulur, gelinler ters bakar/geri çekilir, Zehra baş sallar, Hatice Nine göle bakar).
5. Soru: bütün şartlar sorudan önce söylendi ve gösterildi; soru Kerem'in derdinden çıkıyor (küreği o çekecek).

## Süre ve ses (29 Ara akşam ek kuralları)
Replik araları 0,35–0,6 sn; `buldumSinir: 54`. "Buldum" 51,5 sn, kesilmiş film 53,6 sn. Karışımda 0,5 sn'lik sessizlik yok (silencedetect −45 dB).

## İlk kez izleyen gözü (render'dan sonra, kesilmiş film üstünde)
1. Sıra: evet; kapasite → nereye → kimler → kısıtlar → soru.
2. Oyun: evet; her kural bir olayla oynanıyor. Kural replikleri yine arka arkaya, tepkiler replik içinde ve 0,35–0,6 sn aralarda.
3. Çelişki: yok.
4. Tepki: evet.
5. Soru: evet; bütün şartlar sorudan önce söylendi ve gösterildi.

## Kompozisyon turu (29 Ara, 20:03 render)

- Ayak çizgisi ekranda y 1264; altyazı 800/62 px, 20 px kontur, taban 1420 (iki satırda ilk satır 1348): kumun üstünde, figüre binmez.
- Dizilim: Kerem 132, Hatice Nine 370, Zehra 640, Elif 750, Defne Hanım 1000, Çakır 1115 (ayak çizgisinde), kazık 1195, kayık 1420, kayalık 1400/1000.
- Sabit kadrajlar: DKK (Defne Hanım + Çakır + kayık + kayalık, 1,34x), SOL (Kerem, Hatice Nine, Zehra, Elif, 1,27x), SAĞ (Zehra, Elif, Defne Hanım, Çakır, 1,38x), GENİŞ (altısı, 0,84x), r6 (Kerem'siz beşli, 1,06x).
- Üst satır (50 px hap, y 322): kare 0 "Herkes karşıya nasıl geçer?", sonra anlatılan şartın kısa hatırlatması; soruda "Kayık 2 kişilik · 6 yolcu"; sayaçta "Hepsi karşıya nasıl geçecek?".
- r10: "kıyıda"da geniş plan, "kayalıkta / kayıkta"da DKK'ya kesme ve iki halka (kıyı halkası kalktı: altyazı bandına düşüyordu).

## Bağımsız göz turu (29 Ara, 20:18 render)

- r6 yeni metin: "Kerem yokken Hatice Nine, Zehra'yla ya da benimle kalsa kavga çıkar." ("hangimizle" Elif'i/Çakır'ı kapsar gibi okunuyordu.) Ters bakış replikle başlar: önce Zehra'ya, "benimle"de Defne Hanım'a; kürek "kavga" ve "çıkar"da vurur.
- r9: Elif suya doğru iki adım atar (70 birim), boş eliyle gösterir; Zehra elinden geri çeker, başını ve elini sallar.
- r7: Elif ikisine sırayla bakar, Çakır başını çevirir; yumuşayınca Elif el sallar (kapi durgunluk bulgusu için).
- Altyazı: q1 tek parça; k2 üç parça (ikişer ad); her son parça en az 1,25 sn kalır.
- Hız: a1, r2, r8 +%6 (kanal ayarı +%12 yerine): 3,05 / 3,5 / 3,3 kelime/sn. r1 arası 0,65 sn.
- Süre: kesilmiş 54,9 sn, Buldum 52,7 sn (sınır 54).
