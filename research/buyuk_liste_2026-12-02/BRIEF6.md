# Altıncı tur: biçim çeşitliliği ve ustaların imzaları (4 Ara 2026)

## Kullanıcının sözü

- "24'ten sonrasına bakıyorum, hep aynı kalıp: dört kişi var, biri yalan ya da doğru söylüyor. Çok fazla yalan-doğru sorusu oldu."
- "Dünya bilmece üstatlarının bilmeceleri hep böyle mi? Renk körü gibi insanı ikileme sokan, zekâ ve mantık kokan bilmeceler yok mu?"
- "Sadece 'nasıl kanıtlarsın' değil. Bilmece üstatlarını usta yapan bilmeceleri de öğren. Onları revize edebilir, hikâye ve kurgu katabilirsin."
- "Bilmece kalitesi diye bir şey yaratmalıyız. Bilmece severlerin bayılacağı bir hesap olmalıyız."
- "En hassas konu, zorlama bilmece olmaması: bilmece yapmak için saçma, mantık dışı şeyler olmamalı."

## Kanalın verisi

- 061 Renk körü: 61 bin izlenme, 132 yorum.
- 060 Bilmiyorum: 29 bin.
- Yalancı tabloları ve uzun dedektif bölümleri 1,5–2,6 bin bandında kaldı.

En çok izlenenlerde izleyici iki şeyden birini yapıyor:
- bir **plan ya da hamle** kuruyor;
- **başkasının aklından geçeni** düşünüyor.

## Araştırma (önce oku)

`arastirma6/` klasöründeki dosyalar:
- **A_kanit_protokol.md:** kanıt, protokol ve bilgi tasarımı; 50 mekanizma, kısa liste §4.
- **B_strateji_hukum.md:** strateji, teşvik ve akıllı hüküm; 45 mekanizma, kısa liste §3.
- **C_bicim_haritasi.md:** 44 biçim. Hangisini fazla, hangisini az kullandığımız §3'te, kota §4'te.
- **D_ustalarin_imzalari.md:** ustaların imza bulmacaları ve Türk sahnesine uyarlamaları; ilk 12 §III.

## Değişmeyen kurallar

Bu kurallar `BRIEF5.md`'de ayrıntılı. Kısaca:
- **Bilgi değil düşünce.** Cevabın her parçası soruda verilmiş olmalı. Teknoloji davranışı, kurum kuralı, töre ya da uzmanlık bilgisi gerekmemeli.
- **Yasak:** hesap, olasılık, geometri, "en az kaç" soruları, kelime oyunu, halk bilmecesi.
- **Bilinen klasik:** ad değiştirmek yetmez. Yeni bir kıvrım ve yeni bir kurgu şart.
- İlk akla gelen cevap yanlış olmalı. Cevap, yeni bir "peki nasıl?" doğurmamalı.
- Soru en çok 6 kısa cümle. Avukat dili ve "başka türlü olamaz" cümlesi yok.
- **Video gösterimi:** ipucu ekranda gösterilince cevap bedavaya gitmemeli.

## Bu turun yeni kuralları

1. **Zorlama testi (en önemlisi).** Her adayda şu iki soruyu sor:
   - Kurgu, bilmece çalışsın diye uydurulmuş bir kural istiyor mu?
   - Kurgu, gerçek hayatta kimsenin yapmayacağı bir davranış istiyor mu?

   Cevaplardan biri evetse aday yazılmaz. Her adaya `ZORLAMA:` satırı ekle. Bu satırda kurgudaki en yapay noktayı açıkça yaz ve neden kabul edilebilir olduğunu gerekçelendir.
2. **Biçim alanı.** Her adaya `- biçim:` satırı ekle. Değeri, C_bicim_haritasi.md'deki biçim adı ve numarası.
3. **Yasak biçim.** "N kişiden biri yalan/doğru söylüyor" tablosu bu turda **yazılmaz**.
4. **Uzun dedektif yasak.** Şüpheli dizili dedektif hikâyesi yazılmaz.
5. **Usta uyarlaması.** Kaynak ustayı ve orijinali `- kaynak:` satırına yaz.
   - Hikâye, mantığı daha doğal kılmalı. Örnek: kural yerine karakterin huyu, keyfî koşul yerine gerçek bir ihtiyaç.
   - Orijinali bilen biri de yeni kıvrımla şaşırmalı.
6. **Kanalda kullanılmış mekanizmalar** tekrar yazılmaz. Liste: `ls C:/wamp64/www/bilmece/bolumler` ve A_kanit_protokol.md'nin girişi.

## Biçim

`BRIEF3.md`'deki blok biçimi geçerli:
- `### ad`
- meta satırları: `- tur:`, `- yöntem:`, `- biçim:`, `- kaynak:`, `- bilinirlik:`, `- zorluk:`
- `SORU:`, `CEVAP:`, `TUZAK:`, `NEDEN İYİ:`, `ZAYIF YAN:`, `ZORLAMA:`

Dosyanın sonuna `## Elenenler` bölümünü ekle.

Önce en az 25 fikir üret. Sonra sert ele ve en iyi 8–10 adayı yaz.
