# 133 · Ezbersiz numara (v6, yeni tarz, 29 Ara 2026; metin onaylı: `hikayeler/yeni_tarz_metinler_2026-12-28.md` § 133)

Eski sürüm: `arsiv/133_eski_2026-12-29/`. Sahne: `engine/b133.js`. Bölüm dosyası: `bolumler/133-ezbersiz-numara.json`.

- **Cevap (değişmedi, videoda yok):** Emre her gün dedesini kendisi arıyor. Dede onun numarasını hiç tuşlamadı; ekrana bakmadığı için hiç görmedi.
- **İpucu (söylenmez):** telefon göğüs cebinde çalar; dede gözünü Hikmet Bey'den ayırmadan alır, kulağına götürür, "Alo… Emre'm!" der. Kendi aradığında ise başı eğik, tuşlara bakarak tek tek basar. İki davranış ikili planın içinde oynar; yakın plan, işaret, yazı yok; sayaçta tekrar edilmez.
- **Mantık:** insan tuşladığı numarayı ezberler. Dede on iki numarayı kendi çevirdiği için bilir. Emre'yi hiç aramadı (hep Emre arıyor), çalan telefonun ekranına da bakmadığı için numarayı görmedi. "Yıllardır aynı" numara değişikliğini, "On ikisi de" unutkanlığı, "Rehber mi?" kayıtlı numarayı kapatır.
- **Görsel-mantık:** çalan telefonun ekranı hiçbir karede görünmez (cepte üst ucu, elde sırtı). Tuşlarken telefon avuçta yatık, ekranı boş, tuşlarda rakam yok. Telefon açılırken dedenin bakışı Hikmet Bey'de, sonra yukarıda; telefona dönmez. Arayanın Emre olduğunu sesinden anlar ("Alo…" ile "Emre'm!" arasında yüzü güler).

| # | ≈ sn | Kadraj | Görüntü | Replik |
|---|---|---|---|---|
| 1 | 0–2,6 | ikili 1,3x | Kare 0'da dede tuşluyor: baş eğik, sol elde telefon, sağ işaret parmağı tuştan tuşa. "kafamda"da parmak şakağa, bakış Hikmet Bey'e | Rıfat Dede: Rehber mi? Hepsi kafamda! |
| 2 | 2,6–4,5 | Hikmet Bey 1,56x | eli dedeye açık, kaş kalkık (dede bu arada telefonu göğüs cebine koyar) | Hikmet Bey: On iki torunun da mı ezberinde? |
| 3 | 4,5–9,2 | ikili 1,24x | dede işaret parmağını kaldırır, başını sallar | Rıfat Dede: On ikisi de! |
| 4 | (aynı plan) | | telefon cepte iki kez çalar (buzz), dede bakmadan alır, kulağına götürür, yüzü güler (ipucu) | Rıfat Dede: Alo… Emre'm! |
| 5 | 9,2–12,3 | dede 1,46x, kafes | telefonu cebine koyar, eli göğsünde; iki kez baş sallar | Rıfat Dede: En sevdiğim torunum. Her gün konuşuruz. |
| 6 | 12,3–14,1 | Hikmet Bey 1,62x | eli açık, merakla | Hikmet Bey: Emre'nin numarası kaç? |
| 7 | 14,1–16,7 | dede 1,38x | havada iki tuşa basar, parmağı üçüncüde arar; omuz silker | Rıfat Dede: Sıfır beş… Ötesi gelmiyor! |
| 8 | 16,7–20,1 | ikili 1,32x | Hikmet Bey eliyle sorar; dede başını ve elini iki yana sallar | Hikmet Bey: Numarasını mı değiştirdi? / Rıfat Dede: Yıllardır aynı! |
| 9 | 20,1–23,5 | Hikmet Bey 1,5x | dedeyi gösterir, sonra iki avucunu açar, kameraya döner | Hikmet Bey: On ikisini bilen adam, Emre'ninkini neden bilmiyor? |
| 10 | 23,5–33,5 | ikili 1,2x, sayaç | dede 3,3 sn'de bir havada tuşlamayı dener, takılır, omuz silker; Hikmet Bey eli çenesinde izler | (üst satır) En sevdiği torununun numarasını neden bilmiyor? |
| — | kesim | takip kartı | aynı salon, Hikmet Bey masadan el sallar | |

- **Üst satır:** 0–5,7 sn "Rehber yok, hepsi ezberinde"; sayaçta "En sevdiği torununun / numarasını neden bilmiyor?". Arada yok.
- **Gösterilmez:** "Emre arıyor" yazısı ya da okunur ekran; Emre, Emre'nin fotoğrafı, aile fotoğrafı; rehber defteri, hızlı arama tuşu; "Sıfır beş"ten başka rakam (yazıyla da yok); çalan telefona yakın plan.
- **Mekân ve renk:** Rıfat Dede'nin salonu, tek mekân. Adaçayı duvar, koyu petrol kanepe, krem masa örtüsü (+ ceviz ahşap, kanarya sarısı). Düz renk, tek kontur; ışık, geçiş, parlama yok.
- **Kadro:** Hikmet Bey (`yeni: true`). Rıfat Dede yan karakter, `b133_dede` kartı eski sürümden aynen (kar beyazı kabarık saç, pala bıyık, ak kaş, gözlüksüz; kahve ceket, kiremit yelek, krem gömlek, hardal mendil); sadelik için saç/bıyık tel çizgileri ve yelek örgü çizgileri kaldırıldı. Eller yeni çizimle (`kadro2.js`).
- **Ses:** Rıfat Dede Ahmet −18 Hz, −8% (JSON'da `r1…r6`, `who: hikmet` + satır `rate/pitch`; `voices.json`'da dede olmadığı için). Hikmet Bey `voices.json`. Sahnede konuşan satır kimliğinden okunur (`r*` dede). Son işlem yok. Efekt: iki "buzz" (zil), üç "swish" (kesme).
- **TTS alanı:** `r3` "Alo... Emrem!", `h2` "Emrenin numarası kaç?", `q1` "…Emreninkini neden bilmiyor?", `r5` üç nokta ASCII.
- **Döngüler:** sarkaç, kanarya (kafeste iki tünek arası); her planda yavaş doğrusal itme.
- **Metne dair not (düzeltilmedi):** "On iki torunun da mı ezberinde? / On ikisi de!" dedenin on iki torunu olduğunu söylüyor; Emre de torunu olduğuna göre ya on üç torun var ya da "on ikisi de" abartı. Soru repliği ("On ikisini bilen adam, Emre'ninkini…") Emre'yi on ikinin dışında sayıyor. Açıklama metni de aynı biçimde.

## 2. kritik turu (29 Ara) — kadraj güncellendi; yukarıdaki plan tablosundaki zoom/konum sayıları eskidir

- Figürler yakınlaştı: X = Hikmet Bey 330, Rıfat Dede 700. Bütün planlar masanın üst kenarını ekranda y = 1285'e sabitler (sayaçta 1440).
- İkili planlar 1,38–1,40x (dede x = 742); tekli planlar 1,56–1,70x (Hikmet Bey x ≈ 600, dede x ≈ 475); sayaç 1,40x.
- Altyazı 800 / 62 px / taban 1408 / kontur 20, tek satır (r1, h1, r4, r5, q1 kelime anında bölünür); masa bandında, ellerin altında.
- Masa: bakır tepsi, iki bardak, şekerlik. Saat daraltılıp iki başın arasına alındı; kafes x = 1010 (yalnız dede tek planlarında).
- Zil: cepteki telefon ucu büyüdü (ölçek 1,18, cep kolun önünde), yaylar 78/114 yarıçap. Dedenin bakışı zilden "Emre'm"e kadar Hikmet Bey'de.
- "On ikisi de!" parmağı gövdeye yakın bir yaydan iner. Sayaçta dedenin kol açarak omuz silkmesi kaldırıldı (yalnız omuz).

## 3. tur (29 Ara) — hatırlayamama oyunu, "ilk kez izleyen gözü"

- r5 iki ses satırı: r5a "Sıfır beş…" (emin, Hikmet Bey'e bakarak, havada iki dokunuş), 2,6 sn oyun, r5b "Ötesi gelmiyor!" (şaşkın). Kelimeler aynı.
- Oyun (E = r5a sonu): E+0,1 gözler yukarı, dudak sessiz kıpırdar · E+0,55 üçüncü tuşu arar · E+1,0 kaş çatık, parmağına bakar, baştan iki dokunuş · E+1,8 gözler büyür, parmak havada kalır.
- Planlar: dede tek (r5a) → ikili (E+0,85; Hikmet Bey öne eğilir, kaşı kalkar) → dede tek yakın (r5b) → ikili (h3, r6).
- h3 → r6 arası 0,6 sn: dede yukarı bakıp düşünür, "Yıllardır aynı!"yı şaşkın söyler. r6 → q1 arası 0,7 sn.
- Telefon: "Alo… Emre'm!"den sonra kapatıp cebe koymaz; göğsüne bastırıp Hikmet Bey'e araya girer ("En sevdiğim torunum…"), cebe Hikmet Bey'in sorusu sırasında (kadraj dışında) girer.
- Zil sırasında Hikmet Bey'in bakışı dedenin cebine iner.

## 4. tur (29 Ara) — sayım çelişkisi kaldırıldı, hitap "siz"

- h1 "Bütün torunlarınız ezberinizde mi?" · r2 "Hepsi!" · q1 "Hepsini ezbere bilen dede, Emre'ninkini neden bilmiyor?". Yukarıdaki tablolarda geçen "on iki"li replikler eskidir.
- Kart: "Bütün numaralar ezberinde. / En sevdiğininkini neden bilmiyor?"; açıklamada sayı yok.
- Aralar: r1→h1 0,40 sn, h1→r2 0,40 sn. Altyazı: r1 tek satır (60 px), h1 iki satır (Hikmet Bey'in sol eli kucağa iner), q1 iki parça.
- Ses: hatırlama aralığında dört parmak basışına `pop`, iki kesmeye `swish`.
