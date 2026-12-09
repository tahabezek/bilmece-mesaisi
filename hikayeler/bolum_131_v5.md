# 131 · Bayram sofrası sözleri (v5 storyboard, cevapsız tasarım, koşullu ifade, 2026-12-06)

Kaynak: `hikayeler/bolum_127-133.md` § 131 (panel P05). Şartlar, dört söz ve cevap belgeyle aynı. Sahne: `engine/b131.js`. Bölüm dosyası: `bolumler/131-bayram-sofrasi.json` (`sira: 103`, `cevapsizTasarim: true`, `countdown: "d3-0.3"`, `cdSure: 10`; sözlü ipucu, `cdShare`, `disabled`, `denetim` yok).

## Senaryo

Bayram sonrası ofis: Necmi (sol), Defne (orta), Hikmet (sağ) masanın ardında. Masada çay bardakları (buhar), dosya, kalemlik. Defne iki eliyle açık bir bayram şekeri kutusu tutuyor.

- Kare 0: kart + üçlü. 0,3 sn'de Defne kutuyu Necmi'ye uzatır, Necmi bir şeker alır. Defne: "Annem bayram yemeğine dört akraba davet etti."
- Saat rozeti geri sarar, sert kesme, hap: BAYRAMDAN ÖNCE. Annenin salonu: kurulu ama boş sofra (dört boş tabak, dört sandalye, ortada çiçek), büfede demlik (buhar). Anne masanın yanında telefonda dinler, iki kez başını sallar; konuşmaz. Defne (anlatım, balon kuyruksuz): "Dördü de telefonda anneme birer söz verdi."
- Dört akraba, her biri kendi evinde, telefon sağ kulakta. Dört plan **eşit: 2,5 sn, aynı kamera, aynı baş noktası, aynı poz, aynı jest zamanı** (söz biter bitmez tek baş sallama; söz sırasında sol el göğse gelir). Sol üstte yakınlık etiketi (Teyzem / Eniştem / Halam / Halamın oğlu), alttaki panoda söz birebir yazılır ve kalır. Her satır "pop" ile gelir.
  - Nurten: "Hayri gelirse ben gelmem."
  - Hayri: "Nurten gelmezse ben de gelmem."
  - Cemile: "Hayri gelmezse ben de gelmem."
  - Rasim: "Annem gelmezse ben de gelmem."
- Saat rozeti ileri sarar, sert kesme: ofis, tam pano. Defne: "Hepsi de verdiği sözü tuttu."
- Hikmet yakın plan (sol avuç açılır): "O zaman kimse gelmemiştir!" Necmi güler.
- Defne yakın plan, işaret parmağı kalkar: "Gelen oldu, sofra boş kalmadı." İki avucunu izleyiciye açar: "Sizce sofraya kim geldi?"
- Sayaç (10 sn; kartın altında tek satır "SEN DE DÜŞÜN!" + rozet, karartma yok). Plan 1: üçlü, doğrusal ×1,07 itme; Necmi ve Hikmet sırayla elini çenesine götürür. Plan 2 (ortada sert kesme): Defne + Hikmet ikilisi, ×1,07 itme. (Kesim.)

- **Logline:** Dört akraba, birbirine bağlı dört şartlı söz verir; hepsi sözünü tutar ve sofra boş kalmaz. Kim geldi?
- **Akılda kalacak tek şey:** Kendi şartıyla çelişen kişi gelemez.
- **Kart:** `Dört akraba, dört söz.` (22) / `Bayram sofrasına kim geldi?` (27).
- **Referans cevap (arşiv, kesilir):** Yalnız Nurten Teyze. Hayri gelseydi Nurten gelmezdi; Nurten gelmeyince Hayri'nin kendi sözü gereği Hayri de gelmezdi. Demek Hayri gelemez. Hayri gelmeyince Cemile, Cemile gelmeyince Rasim de gelmez. Sofra boş kalmadığına göre gelen Nurten.
- **Kendi doğrulamam:** 2⁴ = 16 durum tarandı; dört söz + "en az biri geldi" yalnız {Nurten} durumunda doğru.
- **İlk akla gelen (yanlış) tahmin:** "Kimse gelmedi" (dört söz boş sofrayla da tutar). Hikmet bunu söyler, Defne "sofra boş kalmadı" ile kapatır.
- **Gösterme (uygulandı):** Sofra hiçbir karede dolu ya da kısmen dolu değil; yalnız bayramdan önce, dört boş tabak ve dört sandalye. Kapı, zil, ayakkabı, palto yok. Dört akrabanın planı tek fonksiyonla (`akrabaPlani`) çizilir: eşit süre, eşit kadraj, aynı ifade (`emin`), aynı ışık. Nurten'in satırı en kısa olduğu için ses çizelgesinde aralar plan başlangıçları tam 2,5 sn arayla düşecek biçimde verildi.
- **Görsel-mantık:** Annenin salonundaki tabak ve sandalye sayısı davetli sayısıyla aynı (dört). Akrabalar telefonda annene konuşur; anne de telefonda. Ofiste kutu dönüşte masada.
- **Yan karakterler (`b131_` öneki, cast.js'e dokunulmadı):** Nurten Teyze (kızıl kahve topuz, kiremit bluz, krem hırka, kedi gözlük), Hayri Enişte (yanları kır, tepesi açık, kalın kır bıyık, kahve yelek), Cemile Hala (kısa ak saç, okuma gözlüğü, zeytin yeşili hırka; başörtüsü yok, 115 ve 129'daki yaşlılardan ayrı), Rasim (otuz yaşlarında, diken saç, ince bıyık, petrol kapüşonlu), Defne'nin annesi (koyu topuz, kır şakak, hardal hırka; konuşmaz).
- **Ses (son işlem yok):** Nurten Emel −8 Hz −4%, Hayri Ahmet −14 Hz +2%, Cemile Emel −18 Hz +0%, Rasim Ahmet +10 Hz +4%. Defne, Hikmet `voices.json`.
- **Döngüler:** martı (pencere), duvar saati, çay/demlik buharı (her mekânda üçü).
- **Sızıntı yasağı:** JSON `sizinti`.

| # | ≈ sn | Yer | Ana eylem | Kamera | Kesme |
|---|---|---|---|---|---|
| 1 Kanca | 0–2,86 | ofis, üçlü | d1; Necmi şeker alır | 1,12 → 1,15 | — |
| 2 Bayramdan önce | 2,86–5,80 | annenin salonu | d2; anne telefonda | 0,98, sola kayma | sert + rozet |
| 3 Nurten | 5,80–8,30 | Nurten'in evi | nr, pano 1 | 1,4 | sert |
| 4 Hayri | 8,30–10,80 | Hayri'nin evi | hy, pano 2 | 1,4 | sert |
| 5 Cemile | 10,80–13,30 | Cemile'nin evi | cm, pano 3 | 1,4 | sert |
| 6 Rasim | 13,30–15,80 | Rasim'in evi | rs, pano 4 | 1,4 | sert |
| 7 Ofis | 15,80–17,88 | ofis, üçlü | dt | 1,12, sağa kayma | sert + rozet |
| 8 Hikmet | 17,88–20,13 | Hikmet yakın | hk | 1,3 | sert |
| 9 Defne | 20,13–24,13 | Defne yakın | dn, dq | 1,3 → 1,33 | sert |
| 10 Sayaç 1 | 24,13–29,13 | üçlü | sessiz düşünme | ×1,07 itme | sert |
| 11 Sayaç 2 | 29,13–34,13 | Defne + Hikmet | sessiz düşünme | ×1,07 itme | sert |
| — Kesim | 34,31 | | `cevapsiz.mjs` | | |

| id | Konuşan | Replik | Kelime |
|---|---|---|---|
| d1 | Defne | Annem bayram yemeğine dört akraba davet etti. | 7 |
| d2 | Defne | Dördü de telefonda anneme birer söz verdi. | 7 |
| nr | Nurten | Hayri gelirse ben gelmem. | 4 |
| hy | Hayri | Nurten gelmezse ben de gelmem. | 5 |
| cm | Cemile | Hayri gelmezse ben de gelmem. | 5 |
| rs | Rasim | Annem gelmezse ben de gelmem. | 5 |
| dt | Defne | Hepsi de verdiği sözü tuttu. | 5 |
| hk | Hikmet | O zaman kimse gelmemiştir! | 4 |
| dn | Defne | Gelen oldu, sofra boş kalmadı. | 5 |
| dq | Defne | Sizce sofraya kim geldi? | 4 |
| d3 | Hikmet | Buldum! Sofraya yalnız Nurten Teyze geldi. (arşiv) | 6 |
| d4 | Hikmet | Hayri gelseydi Nurten gelmezdi, o zaman Hayri de gelmezdi. (arşiv) | 9 |
| d6 | Hikmet | Bunu bayramda bir akrabana gönder. (arşiv) | 5 |

**Süre:** "Buldum!" öncesi 51 kelime (sınır 80). "Buldum!" 34,43 sn (sınır 48). Kesilmiş film ≈ 36,6 sn.

**Taslağa göre değişen:** d1'de "çağırdı" whisper'da "açardı" duyuldu → "davet etti". Belgedeki "Rasim (Cemile'nin oğlu)" bilgisi ekranda "Halamın oğlu" etiketiyle ve "Halam" etiketinin hemen ardından verilir; açıklama metninde "Cemile Hala'nın oğlu Rasim".

**Açıklama metni:** JSON `caption`.

## Kritik (6 Ara)
`kapi.mjs` tam ve kesilmiş filmde yeşil; `denetim.mjs` otomatik kapıları geçti (tek uyarı ortak kart rozetinin 36 px'i). Determinizm: 11,6 ve 26,2 sn iki kez alındı, bayt bayt aynı. Temas kâğıdı (kesik, 1 fps): `out/temas_131-bayram-sofrasi_kesik.png`. 16 durum betikle yeniden tarandı: tek çözüm.

Kendi turumda düzeltilenler: telefon göğüste duruyordu (ters kinematikle kulağa alındı); yakın planlarda balon çeneleri örtüyordu (balon kartın altına, yüzler 815'e); sayaç rozeti yüzlerin altına biniyordu (kartın altına tek satır); salon kadrajı masayı kırpıyordu; sayacın ikinci planı (ayaktaki anne panoya sığmıyordu) Defne + Hikmet ikilisine çevrildi; Hikmet ve Defne yakın planında ve arşiv bölümünde durgun saniyeler (19, 21, 23, 41, 43) → doğrusal itme; dönüş saati rozeti pano satırını örtüyordu → y 850.

### Bağımsız göz (yapıma katılmamış alt ajan, kesik film)
Puanlar: kanca 6 · telefon 7 · hareket 7 · çeşitlilik 7 · kompozisyon 7 · görsel mantık 7 · karakter 7 · dil 9. Sızıntı: geçti (dört plan eşit, sayaçta hiçbir satır öne çıkmıyor). Sofra hiç dolu görünmüyor: geçti.

Uygulanan üç bulgu:
1. Defne'nin annesi Nurten'e benziyordu (topuz, küpe, sıcak palet; Nurten'in planı annenin planının devamı gibi okunabiliyordu) → anne kısa kır kahve saç, okuma gözlüğü, petrol hırka; topuz ve küpe yok.
2. Rasim'in "Annem"inin Cemile olduğu yalnız 2 sn'lik etiketteydi → pano adı "Oğlu Rasim" (Cemile satırının hemen altında, sayaç boyunca okunur).
3. Pano satırları "gelmem."i tek başına alt satıra atıyordu → satır "ben"den önce dengeli bölünür ("Nurten gelmezse / ben de gelmem."). Ayrıca dört koltuğun doygunluğu eşitlendi (Nurten'in kırmızısı en sıcaktı).

Haksız ya da kapsam dışı: pano yazısını 38–40 px'e küçültme önerisi (44 px kuralı); kart ve takip kartı ortak bileşen; "#103" kanal sırasıdır.
