# A: Durum / plan bilmeceleri (8 Ara 2026)

Betikler: `research/ozgun_uretim_2026-12-08/betikler/a*.mjs` (hepsi `node` ile çalışır, çıktıları aşağıda).

## Dürüst özet (önce bunu oku)

Brief'teki 8/10 çıtasını geçen aday **çıkaramadım**. Gündelik düzenekten kural çıkarıp tam taradığım
yedi düzenekten ikisi ayakta kaldı. İkisini de **7/10** buluyorum: yeni, kafada canlanıyor, tuzakları
sağlam ama "saatlerce düşündürmez", ahaları tek adımlık. Üçüncüsü (buzlu avlu) doğru ve tek çözümlü,
ama labirent gibi çözülüyor; yalnız yedek diye yazdım (5/10). Kalanları gerekçesiyle eledim.
4–6 aday hedefinin altında kaldım. Sayıyı doldurmak için eşik altı aday koymadım.

Karşıya geçiş türünden aday **vermedim**. Denediğim iki geçiş düzeneği de bilinen iskelete çöktü
ya da çok uzun çıktı (aşağıda "Elenenler").

---

## Aday 1: İnatçı keçi (7/10)

**Şartlar (panel metni, 72 kelime):**
Necmi'nin keçisi inatçı: Necmi ne yöne bir adım atarsa keçi aynı anda tam tersi yöne bir adım atar.
Önü duvarsa keçi yerinde sayar. Keçiye dokunmak, ip takmak yok. Avlu 5'e 5 adım. Ahırın kapısı kuzey
duvarının tam ortasında. Keçi avlunun tam ortasında, Necmi onun bir adım güneybatısında. Keçi
kapının önüne gelirse kendiliğinden içeri girer. Necmi keçiyi ahıra nasıl sokar?

**Cevap:** Önce keçiyi ahırdan **uzaklaştırır**. Necmi üç adım kuzeye yürür: keçi iki adımda güney
duvarına dayanır, üçüncü adımda yerinde sayar. Sonra Necmi dört adım güneye yürür: keçi dört adım
kuzeye çıkıp kapının önüne varır. (K K K, G G G G: 7 adım.)

**Neden doğru:** Necmi kuzeye ya da güneye her adım attığında keçi ters yöne bir adım atar. Bu yüzden
ikisinin kuzey-güney konumlarının toplamı değişmez. Değişebildiği tek an, keçinin duvara dayanıp
yerinde saydığı adımdır. Keçiyi kapıya getirmek için Necmi'nin güneyde yer açması gerekir. Bu yer
ancak keçi güney duvarına dayanmışken Necmi kuzeye yürüyerek açılır. Keçi ile Necmi farklı
sütunlarda kaldığı için (sütun toplamı tek) hiç çarpışmazlar.

**İlk akla gelen yanlış yol:** "Keçiyi kuzeye itmek için Necmi güneye yürür." Necmi tek adımda
güney duvarına dayanır. Keçi kapıya bir adım kala kalır ve Necmi'nin atacak adımı kalmaz.
Doğu-batı adımları da işe yaramaz, çünkü keçiyi yalnız yana kaydırır. Videodaki tuzak buraya
kurulur: "bir adım kaldı!"

**Özgünlük kontrolü:** Aranan: "mirror movement puzzle opposite direction walls", "opposite
direction goat puzzle". Bulunan en yakın akrabalar dijital bulmaca oyunlarındaki aynalı karakter
düzenekleri: [Path of Reflection](https://pencilrowstudio.itch.io/path-of-reflection),
[Mirror Enemy Game](https://skinke3.itch.io/puzzlegame),
[Escape from Unreality yorumları](https://omiakk.itch.io/escape-from-unreality/comments).
Bunlarda da "duvara dayanınca boşa adım atarak hizayı değiştirmek" taktiği var. Yani **kaynak
akrabası** sayılır. Aynı soruyu (tek kahraman, tersine giden hayvan, kapı) bilmece biçiminde
bulamadım. Arşivde de yok. 166 (değirmen) bağlı hareketi kullanıyor ama orada ağırlık dengesi var.
Rusça ve Türkçe arama yapamadım; yayından önce yapılmalı.

**Doğrulama:** `a2_inatci_keci.mjs` tam BFS yapıyor (durum: keçi ve Necmi konumu). Sonuç:
"basit" kurulumda en kısa çözüm 7 adım ve **tek** (KKKGGGG). Sezgisel yol tek adımda takılıyor
(keçi 2,3; Necmi 1,0). `a2b_keci_kurulum_avi.mjs` 4 avlu boyutundaki bütün başlangıçları taradı.
Sezgisel yolun takıldığı 2274 kurulum çıktı; 6x6'da en kısa çözüm 16 adıma çıkıyor (aynı fikir,
daha uzun).

**5 soru:**
1. İlk akla gelen doğru mu? Hayır ("güneye yürü" bir adım kala takılıyor).
2. Cevap elemeyle sırıtıyor mu? Hayır. Sahnede tek nesne yok, cevap bir hareket dizisi.
3. Hangi cümle cevabı söylüyor? "Önü duvarsa yerinde sayar" cümlesi gerekli bir ipucu, ama cevabı
   söylemiyor. Bu kural ayrıca açıkça gösterilmeli.
4. "Ama niye?" Keçinin tersine gitmesi masal kuralı. "Keçi gibi inatçı" deyimi bunu taşıyor, yine
   de gerçekçi değil. Kural ilk 5 saniyede bir kez canlandırılmalı.
5. İpucu gösterilince cevap çıkıyor mu? Keçinin duvara dayanıp yerinde saydığı an gösterilirse cevap
   çok kolaylaşır. Bu an tanıtımda değil, ancak yanlış denemenin içinde görünmeli.

**Zorluk:** 5/10. Aha tek adımlık. Avlu ızgarası gösterilmezse uzunluk hesabı kafada zor tutulur.
**Not:** Taklitçi torun (Efe, Necmi ne yaparsa aynısını yapar) versiyonu da aynı fikre çıkıyor
("önce birlikte güneye"). Ayrı aday sayılmaz, ama daha doğal bir kılık olarak düşünülebilir.

---

## Aday 2: Kedinin damlası (7/10)

**Şartlar (panel metni, 88 kelime):**
Pamuk'a veteriner her gün tam bir kez göz damlası verilmesini söyledi; iki kez verilirse zararlı.
Evde Necmi, Sevgi ve Elif var. Her biri günde en fazla bir kez, belli olmayan bir saatte mutfağa
uğruyor. Bazı günler biri, bazı günler üçü birden uğruyor; ama her gün en az biri uğruyor.
Konuşmak, yazı yazmak, telefon yok. Mutfakta tek iz damla şişesi: ya ağzı yukarı ya ağzı aşağı
duruyor. Nasıl anlaşsınlar ki kedi her gün tam bir damla alsın?

**Cevap:** "Tek günlerde şişe ağzı aşağı, çift günlerde ağzı yukarı durmalı. Şişeyi bugünün yönünde
bulmayan kişi kediye damlayı verir ve şişeyi çevirir. Şişeyi bugünün yönünde bulan dokunmaz." Ayın
ilk günü başlıyorsa şişe başta ağzı yukarı bırakılır.

**Neden doğru:** Damla verilen her gün şişe tam bir kez çevrilir. Böylece şişe her gece "yarının
yanlış yönünde" kalır. Ertesi gün ilk uğrayan onu yanlış yönde bulur, damlayı verir ve çevirir.
Sonra uğrayanlar şişeyi doğru yönde bulur ve dokunmaz. Gece kimsenin şişeyi düzeltmesine gerek yok:
şişenin anlamı her gün kendiliğinden değişiyor.

**İlk akla gelen yanlış yollar:**
- "Damlayı veren şişeyi ters çevirsin." Ertesi gün şişe hâlâ ters, kedi bir daha damla alamaz.
- "Akşam en son giren düzeltsin" ya da "sabah ilk gelen düzeltsin." Kimse ilk ya da son olduğunu
  bilmiyor.
- "Herkesin bir günü olsun." O gün o kişi uğramayabilir.

**Özgünlük kontrolü:** Aranan: "pill bottle flip upside down remember dose", "every other day".
Tek kişilik halk ipucu biliniyor: ilacı içince şişeyi ters çevir, ertesi gün düzelt
([Lifehacker](https://www.lifehacker.com.au/2013/08/flip-pill-bottles-upside-down-to-avoid-missing-or-doubling-doses/),
[ThriftyFun](https://thriftyfun.com/tf91534341.tip.html)). Bu yüzden **kaynak akrabası** sayılır.
Benim sürümümde birden çok kişi var, ziyaret saatleri bilinmiyor ve sıfırlayacak bir "son kişi"
yok. Cevabın özü takvimin paritesiyle anlamı değiştirmek. Bu düzeneği bulmaca olarak bulamadım.
Arşivde 157 (lamba sayıcı) ve 171 (dondurma pusulası) aynı ailede: tek iz, anonim ziyaretler.
Yani biçim olarak üçüncü kez bu aileye giriyor; çeşitlilik kuralına dikkat.

**Doğrulama:** `a5_kedi_damlasi.mjs`, 8 gün ve gün başına 1–3 ziyaretin tüm düzenlerini tarıyor:
- Tarihe bakmayan 16 kuralın **hiçbiri** çalışmıyor.
- "Dün ben verdim mi" belleği olan 512 kural/başlangıç bileşiminin de **hiçbiri** çalışmıyor.
- Gün paritesine bakan 256 kuraldan **2'si** çalışıyor. İkisi aynı kuralın aynası (başlangıç yönü farklı).
- Sezgisel "veren çevirir" kuralında karşı örnek: 2. ve 3. gün 0 damla.

"Ama" turu:
- Şişenin dolu-boş seviyesi ya da sayılabilir hap çözümü açardı. Bu yüzden göz damlası seçildi:
  seviyesi gözle okunmuyor (metne "şişede çizgi yok" eklenebilir).
- Kedinin üstünde iz kalmıyor.
- Her gün en az birinin uğraması şart. Kimsenin uğramadığı bir gün olursa kural bir gün kayar.

**5 soru:**
1. İlk akla gelen doğru mu? Hayır ("veren çevirir").
2. Elemeyle sırıtıyor mu? Hayır.
3. Hangi cümle cevabı söylüyor? Hiçbiri. "Her gün en az biri uğruyor" gerekli şart, ama ipucu
   olarak fazla belirgin değil.
4. "Ama niye?" Bir aile not kâğıdı kullanırdı. Bu yüzden "yazı yok" şartı gerekçelendirilmeli
   (ör. Elif henüz okuma bilmiyor, Necmi gözlüksüz göremiyor). Şu an hafif zorlama.
5. İpucu gösterilince cevap çıkıyor mu? Takvim yaprağı sahnede görünürse çıkar. Gösterilmemeli.

**Zorluk:** 5/10.

---

## Yedek (eşik altı, önermiyorum): Buzlu avlu (5/10)

Ocak ayı, avlu buz tutmuş. Necmi tüpü itince tüp bir duvara, kuyuya ya da ağaca çarpana kadar
kayıyor. Tüp mutfak kapısının önünde durmalı. `a4_buzlu_avlu.mjs` çözümü buldu: 4 itişlik tek
çözüm (B, K, D, K). İlk itiş tüpü kapıdan uzaklaştırıyor. Ama bu Ricochet Robots kutu oyununun
kaydırma düzeneği. Çözüm bir fikirle değil, denemeyle bulunuyor. "Kâğıtla mekanikleşmemeli"
kuralını çiğniyor.

---

## Elenenler (birer cümle)

- **Gelin arabası ve sal:** Tek rampalı salla konvoy sırası değiştirme bir manevra bulmacası (Dudeney ve Loyd akrabası). En kısa çözüm 3 araba ve 2 kapasiteyle bile 9 geçiş sürüyor (`a1_gelin_sali.mjs`). Fazla uzun ve mekanik.
- **Bayram asansörü (boş çağrılabilir):** Asansör boş çağrılabildiği için her kural setinde 5 hamlede bitiyor, kolay (`a3_asansor_tarama.mjs`).
- **Bayram asansörü (boş gidemez):** Kurt-keçi-lahana bulmacasına birebir çöküyor (Necmi, Elif, Efe, köpek varyantı); ad değiştirmiş klasik (`a3b_asansor_bos_yok.mjs`).
- **Kahvede "kazanan kalır", bilerek kaybetmek:** 32 farklı çözümlü bir simülasyon. Fikir yok, sayma var (`a6_kahve_tavla.mjs`).
- **Askılı çay tepsisi (denge):** Ağırlık merkezi ve kütle hesabı gerektiriyor. Fizik ve matematik yasağına takılıyor.
- **Makaralı çamaşır ipi:** İlk sezgi ("alt kolu kullan") zaten doğru. Aha yok.
- **İçi bozuk asansör (yalnız kat çağrısı):** Ya imkânsız ya da üçüncü kişiyle önemsiz.
- **Tek-çift katlı asansörler:** "Çıkmak için önce zemine in" tek adımlık, kolay.
- **Kendini köşeye boyamak / ıslak zemin:** Bilinen deyim. Çözümü sezgisel.
- **Masada boş sandalyeye kayma:** Döngüsel sıra hiç değişmediği için soru "imkânsız" kalıbına dönüyor, plan değil.
- **Elif sağı solu karıştırıyor (sesli talimat):** Kat planına bağımlı. Koşullu talimat serbest bırakılınca önemsizleşiyor.

## Yayından önce eksik kalanlar

- Rusça ve Türkçe yapısal arama (yalnız İngilizce arama yaptım).
- Kör panel ve avukat turu (ayrı oturum).
