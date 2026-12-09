# Kör hakem talimatı, 2. sürüm (3 Ara 2026)

`HAKEM.md` aynen geçerli: önce cevapsız çöz, sonra puanla, JSONL yaz. Bu sürüm, kullanıcının kendi kararlarından çıkan ölçütü ekler.

## Kullanıcının ölçütü

Kullanıcı 27 bilmeceyi elle ayıkladı.

**Tuttukları** cevabı **düşünceyle** bulunanlar:
- Suçlu kendi sözüyle ele veriyor: kapı deliğinden "salon bomboştu" diyen kapıcı.
- Aynı zarfların arasından dilekçeyi ancak onu koyan çekebilir.
- Yirmi yıldır servis şoförünün yalnız ensesini gören adam.
- Yılbaşından sonra eski yılı yazma alışkanlığı.
- Kitap tipi ifade mantığı bulmacaları: "üçünden yalnız biri yalan söylüyor", günlere göre yalan söyleyen, koşullu ifadeler.

**Sildikleri** cevabı bir **bilgiye** dayananlar:
- WhatsApp'ın "son görülme"si;
- televizyonun açılışta son kaynağa dönmesi;
- PTT kuralı;
- ezan vakti farkı;
- bir töre;
- pastane kartonu.

Ayrıca elemeyle cevabı sırıtanları, avukat diliyle şişmiş metinleri ve şüpheli dizili polis hikâyelerini de sildi.

## Ek alanlar (JSONL)

- `bilgi`: Cevabı bulmak için okurun bilmesi gereken, soruda verilmemiş bir bilgi var mı? Varsa yaz: teknoloji, kurum, töre ya da uzmanlık. Herkesin bildiği ve sorunun açıkça ortaya koyduğu şeyler sayılmaz. Yoksa "".
- `tek_cozum`: Yalnız mantık bulmacalarında. Kendin kontrol et: çözüm tek mi (true/false)? İstersen küçük bir betikle kaba kuvvet yap. İçgörü bilmecelerinde null.
- `zarafet`: 1–10. Kurgu ne kadar sade? Her cümle iş görüyor mu? Usta işi mi duruyor?

## Hüküm

- `bilgi` doluysa hüküm en iyi DUZELT olabilir. Bilgi cevabın kendisiyse AT ver.
- Mantık bulmacasında `tek_cozum` false ise AT ver.
- İfade mantığı bulmacalarını "kombinatorik" diye cezalandırma. Kullanıcı bu türü seviyor. Onları kurgunun zarafetine, ilk akla gelenin yanlış olmasına ve 1–3 dakikada kafada çözülebilirliğine göre puanla.
- Hesap, olasılık, geometri ve "en az kaç" soruları yine AT alır.
