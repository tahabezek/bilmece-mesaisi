# Render listesi

Kullanıcı (3 Ara 2026): "renderleri şimdi yapma, renderlanacak listeye yaz, gece yapacağız, sana söyleyeceğim." Tam render, kapılar, cevapsız kesim, hazırla, denetim ve bağımsız göz yalnız kullanıcının işaretiyle başlar.

Her bölüm için gece sırası: tam render (`node tools/render.mjs <id> --j 3`, `timeout 2400`) → `node tools/kapi.mjs <id>` → `node tools/cevapsiz.mjs <id>` → kesilmiş filmde `kapi.mjs` → `node tools/yayin.mjs --hazirla` → `node tools/denetim.mjs <id>` → bağımsız göz (ilk cevap testi) → koordinatör göz denetimi ve mühür → `yayin.mjs --simdi <id> <yuva>`.

Aynı anda en çok iki render.

| Bölüm | Rozet | Durum | Not |
|---|---|---|---|
| 104-dilekce | #76 | hazırlıkta (render yok) | |
| 108-kim-asik | #78 | render bekliyor | "Aşk Mahkemesi" kurgusu |
| 105-gec-gulen | #79 | hazırlıkta (render yok) | |
| 109-kirik-vazo | #80 | render bekliyor | |
| 106-yirmi-yillik-yabanci | #81 | render bekliyor | düğün salonu + vestiyer |
| 110-bes-kapi | #82 | render bekliyor | kaçış odası, kapılar hiç görünmez |
| 107-vesikalik | #83 | render bekliyor | Hikmet yalnız önden (asimetri kilidi) |
| 111-haftada-bir-gun | #84 | render bekliyor | Elif (yan karakter), gün adı yazan nesne yok |
| 112-sade-mi-sutlu-mu | #85 | render bekliyor | çay ocağı, fincan içi görünmez |

Ajanların ayrıntılı satırları aşağıya eklenir.

### 104 ve 105: hazırlık bitti (3 Ara 2026, üretim ajanı)

| Bölüm | Durum | Komut sırası | Bilinen sorunlar |
|---|---|---|---|
| 104-dilekce (#76) | render bekliyor | `timeout 2400 node tools/render.mjs 104-dilekce --j 3` → `node tools/kapi.mjs 104-dilekce` → `node tools/cevapsiz.mjs 104-dilekce` → `node tools/kapi.mjs 104-dilekce` → `node tools/yayin.mjs --hazirla` → `node tools/denetim.mjs 104-dilekce` → bağımsız göz (ilk cevap) | Ses, sahne, stil kareleri hazır (`out/temas_104-dilekce.png`). Kesilmiş film tahmini ≈ 46,5 sn, "Buldum!" 44,40 sn. Kahkaha/insan sesi yok; insertler (deste 7,0–9,3 sn, sayaç insertı son 4,8 sn) az hareketli, YDIF kapısına bakılmalı. İsmet 108/109 sürümüne eşitlendi (3 Ara: kart 108/109'un kopyası, ölçek 222; ses Ahmet +24 Hz +4%, yalnız i1 yeniden üretildi; d1 arası 0,72 → 0,78, zaman çizelgesi i1 dışında aynı, efektler yerinde). Tepsi göğüs altında (altyazının üstünde), "TOPLANTI SÜRERKEN" hapı İsmet planına taşmıyor. Kulakla: i1 (whisper "İkmet Bey" duydu, önceki sürümde de öyleydi). |
| 105-gec-gulen (#79) | render bekliyor | `timeout 2400 node tools/render.mjs 105-gec-gulen --j 3` → `node tools/kapi.mjs 105-gec-gulen` → `node tools/cevapsiz.mjs 105-gec-gulen` → `node tools/kapi.mjs 105-gec-gulen` → `node tools/yayin.mjs --hazirla` → `node tools/denetim.mjs 105-gec-gulen` → bağımsız göz (ilk cevap) | Ses, sahne, stil kareleri hazır (`out/temas_105-gec-gulen.png`). Kesilmiş film tahmini ≈ 40,7 sn (40 alt sınırına yakın), "Buldum!" 38,53 sn. Salonun kahkahası sessiz (motorda gülme efekti yok, yalnız müzik). İkili planlarda kadraj kenarında üçüncü kişinin yüzünden bir şerit kalıyor; sıra planında alt %25 koltuk sırtı. |

### 108 ve 109: hazırlık bitti (3 Ara 2026, üretim ajanı)

| Bölüm | Durum | Komut sırası | Bilinen sorunlar |
|---|---|---|---|
| 108-kim-asik (#78) | render bekliyor | `timeout 2400 node tools/render.mjs 108-kim-asik --j 3` → `node tools/kapi.mjs 108-kim-asik` → `node tools/cevapsiz.mjs 108-kim-asik` → `node tools/kapi.mjs 108-kim-asik` → `node tools/yayin.mjs --hazirla` → `node tools/denetim.mjs 108-kim-asik` → bağımsız göz (ilk cevap + nihai cevap: Kerem ve Mecnun âşık) | "Aşk Mahkemesi" kurgusu (koordinatör, 3 Ara). Ses, sahne, stil kareleri hazır (`out/temas_108-kim-asik.png`, storyboard `hikayeler/bolum_108_v5.md`). Kesilmiş film tahmini ≈ 41,3 sn, "Buldum!" 39,14 sn. Sayaç plânı dört yüz + zabıt panosu; Necmi'nin çenesi panonun kenarında. Kulakla: h1 "Aranızda" (whisper "Aramızda" duydu), h2 "biri, yalan söylüyor" vurgusu, İsmet (+24 Hz) ile Sinan (+10 Hz) ayrışıyor mu. İsmet'in sesi 104'teki İsmet'ten farklı (104: +18 Hz +2%, 108/109: +24 Hz +4%); kart da ayrı çizildi, koordinatör birini seçmeli. |
| 109-kirik-vazo (#80) | render bekliyor | `timeout 2400 node tools/render.mjs 109-kirik-vazo --j 3` → `node tools/kapi.mjs 109-kirik-vazo` → `node tools/cevapsiz.mjs 109-kirik-vazo` → `node tools/kapi.mjs 109-kirik-vazo` → `node tools/yayin.mjs --hazirla` → `node tools/denetim.mjs 109-kirik-vazo` → bağımsız göz (ilk cevap + nihai cevap: İsmet) | Ses, sahne, stil kareleri hazır (`out/temas_109-kirik-vazo.png`, storyboard `hikayeler/bolum_109_v5.md`). Kesilmiş film tahmini ≈ 40,2 sn (40 alt sınırına çok yakın; kapı düşerse ifade aralarını 0,7 → 0,85 yap, ses ve kadraj kendiliğinden kayar). "Buldum!" 38,03 sn. Sayaç plânı yalnız Hikmet ile Defne (İsmet kadrajda yok, bilinçli). Kulakla: c1 "kıran Gülten" (whisper birleşik duydu), Gülten Abla (Emel −12 Hz) ve Cemal (Ahmet −22 Hz) sesleri doğal mı. |
### 106 ve 107: hazırlık bitti (3 Ara 2026, üretim ajanı)

| Bölüm | Durum | Komut sırası | Bilinen sorunlar |
|---|---|---|---|
| 106-yirmi-yillik-yabanci (#81) | render bekliyor | `timeout 2400 node tools/render.mjs 106-yirmi-yillik-yabanci --j 3` → `node tools/kapi.mjs 106-yirmi-yillik-yabanci` → `node tools/cevapsiz.mjs 106-yirmi-yillik-yabanci` → `node tools/kapi.mjs 106-yirmi-yillik-yabanci` → `node tools/yayin.mjs --hazirla` → `node tools/denetim.mjs 106-yirmi-yillik-yabanci` → bağımsız göz (ilk cevap) | Ses, sahne, stil kareleri hazır (`out/temas_106-yirmi-yillik-yabanci.png`, storyboard `hikayeler/bolum_106_v5.md`). Kesilmiş film tahmini ≈ 45 sn, "Buldum!" 43,05 sn. 11 sert kesme (rehber 3–8; 104 gibi kontrol uyarısı süzüldü). Ense insertı (25,4–26,6 sn) ve göz insertı az hareketli: YDIF'e bakılmalı. d1 anlatıcı: Defne'nin sesi, kuyruksuz balon. Kulakla: adam (Ahmet −22 Hz +2%; 109'daki Cemal de −22 Hz, sesler benzer olabilir), h4 "Hay Allah, tabii ya" (whisper "tabiya" duydu), d1'in uzunluğu (17 kelime, tek nefes). |
| 107-vesikalik (#83) | render bekliyor | `timeout 2400 node tools/render.mjs 107-vesikalik --j 3` → `node tools/kapi.mjs 107-vesikalik` → `node tools/cevapsiz.mjs 107-vesikalik` → `node tools/kapi.mjs 107-vesikalik` → `node tools/yayin.mjs --hazirla` → `node tools/denetim.mjs 107-vesikalik` → bağımsız göz (ilk cevap) | Ses, sahne, stil kareleri hazır (`out/temas_107-vesikalik.png`, storyboard `hikayeler/bolum_107_v5.md`). Kesilmiş film tahmini ≈ 42 sn, "Buldum!" 39,87 sn. Hikmet Bey yalnız önden çizilir (motor yan görünüşte `scale(facing)` ile çeviriyor); yüz asimetrileri `asim()` ile her çizimde ve vesikalıkta aynı tarafta. Fotoğraf yüzü yalnız insertte. Açılış planında zemin ≈ %25 (alt kısım IG arayüzünün altında). Kulakla: Cevdet Usta (Ahmet +16 Hz −2%), d1 "tıpatıp" (Defne +4%), h3 "Elli yıldır". |

### 110, 111, 112: hazırlık bitti (3 Ara 2026, üretim ajanı)

| Bölüm | Durum | Komut sırası | Bilinen sorunlar |
|---|---|---|---|
| 110-bes-kapi (#82) | render bekliyor | `timeout 2400 node tools/render.mjs 110-bes-kapi --j 3` → `node tools/kapi.mjs 110-bes-kapi` → `node tools/cevapsiz.mjs 110-bes-kapi` → `node tools/kapi.mjs 110-bes-kapi` → `node tools/yayin.mjs --hazirla` → `node tools/denetim.mjs 110-bes-kapi` → bağımsız göz (ilk cevap + nihai cevap: mavi) | Ses, sahne, stil kareleri hazır (`out/temas_110-bes-kapi.png`, storyboard `hikayeler/bolum_110_v5.md`). Kesilmiş film tahmini ≈ 41,9 sn, "Buldum!" 39,69 sn. 10 sert kesme (rehber 3–8; uyarı 108/109 gibi süzüldü). Kapılar hiçbir karede yok (kamera kapı duvarında); notlar elde renkli kartlar. Sayaç planında Necmi'nin çenesi panonun kenarına değiyor. "Hik" planında sehpanın ayağı Hikmet'in bacağının önüne çiziliyor (küçük). Kulakla: d1 "Notların" (whisper "motların" duydu), b1 "aramda" ("aranda"), Necmi'nin iki not satırı (titremeli ses) anlaşılıyor mu. |
| 111-haftada-bir-gun (#84) | render bekliyor | `timeout 2400 node tools/render.mjs 111-haftada-bir-gun --j 3` → `node tools/kapi.mjs 111-haftada-bir-gun` → `node tools/cevapsiz.mjs 111-haftada-bir-gun` → `node tools/kapi.mjs 111-haftada-bir-gun` → `node tools/yayin.mjs --hazirla` → `node tools/denetim.mjs 111-haftada-bir-gun` → bağımsız göz (ilk cevap + nihai cevap: cuma) | Ses, sahne, stil kareleri hazır (`out/temas_111-haftada-bir-gun.png`, storyboard `hikayeler/bolum_111_v5.md`). Kesilmiş film tahmini ≈ 41,6 sn, "Buldum!" 39,42 sn. Elif yan karakter (`b111_elif`, Defne'nin kartından; sandalyenin üstünde durur). İki zaman atlaması (pencere, 1,65 sn, "ERTESİ GÜN") az hareketli: YDIF'e bakılmalı. Oyunun kuralını Necmi söyler (Elif söyleseydi kural da yalan olabilirdi). 2. günün fırıldağı örgünün arkasında yarı gizli. Kulakla: Elif'in sesi (Emel +40 Hz) çocuk gibi mi, yapay mı; d1 "art arda" (whisper "artar da" duydu). |
| 112-sade-mi-sutlu-mu (#85) | render bekliyor | `timeout 2400 node tools/render.mjs 112-sade-mi-sutlu-mu --j 3` → `node tools/kapi.mjs 112-sade-mi-sutlu-mu` → `node tools/cevapsiz.mjs 112-sade-mi-sutlu-mu` → `node tools/kapi.mjs 112-sade-mi-sutlu-mu` → `node tools/yayin.mjs --hazirla` → `node tools/denetim.mjs 112-sade-mi-sutlu-mu` → bağımsız göz (ilk cevap + nihai cevap: Necmi, hep sütlü) | Ses, sahne, stil kareleri hazır (`out/temas_112-sade-mi-sutlu-mu.png`, storyboard `hikayeler/bolum_112_v5.md`). Kesilmiş film tahmini ≈ 42,4 sn, "Buldum!" 40,26 sn. İsmet 104/108/109 ile aynı kart ve ses. Fincanlar yalnız yandan. Açılış planında Necmi'nin fincanı sol kenara yakın. Kulakla: n1 "içersem" (whisper "içersen" duydu), İsmet'in iki satırı. |
