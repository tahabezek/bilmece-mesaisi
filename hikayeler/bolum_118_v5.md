# 118 · Akşam pratiği (v5 storyboard, cevapsız tasarım, hikâye bilmecesi, 2026-12-04)

Kaynak: `hikayeler/bolum_113-123.md` § 118 (panel M08). Sahne: `engine/b118.js`. Gitar sesi: `engine/b118_gitar.mjs`. Bölüm dosyası: `bolumler/118-aksam-pratigi.json` (`sira: 91`, rozet "BİLMECE #91", `cevapsizTasarim: true`, `countdown: "d3-0.3"`, `cdSure: 10`, n1 ve `cdShare` yok).

## Senaryo

**Bir akşam, apartman dairesi (koridor + salon).** Sıcak bej duvar; solda Nehir'in odasının kapısı (yıldız ve kalp çıkartmalı, yazısız), rafta kitaplar ve saksı, aile fotoğrafı, duvar saati, kırmızı kanepe, yan sehpada iki çay bardağı, ayaklı lamba, sağda akşam penceresi (martı). Kare 0: kart; Nehir kapısının önünde gitarını sapından tutmuş (gövdesi yerde), Ayşe elinde çay bardağıyla ona gülümsüyor. 0,3 sn'de Ayşe: "Hadi kızım, saat sekiz oldu!" (duvar saati 20.02); "kızım"da Nehir gitarı kaldırır, "sekiz"de başını sallar (ağzı kapalı) Odasına girer, kapı kapanır; kapının arkasından acemi gitar sesi başlar. Ayşe kapıya bakar, başı tıngırtıya eşlik eder: "Nehir her akşam odasına kapanıp tam bir saat gitar çalışırdı." "tam"da kesme: Ayşe kanepede çayıyla dinliyor, duvar saati bir saat ilerler, sonra 0,4 sn geri sarar.

**Altı ay önce, gündüz (geri dönüş, anlatıcı balonu kuyruksuz).** Hap "ALTI AY ÖNCE". Ayşe kırmızı kurdeleli gitarı iki eliyle uzatır, Nehir şaşkın ve sevinçli alır, göğsüne bastırır: "Gitarı ona annesi Ayşe altı ay önce almıştı." Yakın ikili: Nehir'in sırtında gitar çantası; Ayşe katlı ders parasını uzatır, Nehir alıp başını sallar: "Her ay ders parasını da o veriyordu."

**Bir akşam (bugün).** Ayşe çayıyla kapalı kapının önünde; kapıya eğilip dinler, vızıltılı akorda yüzünü buruşturup gülümser: "Bir akşam, kapının arkasından yine o acemi gitar sesi geliyordu." Insert: duvar saati 20.55'ten ilerler, "dolunca"da tek tıkla 21.00; gitar o an susar. Geniş plan: kapı açılır, Nehir soldan sağa yürüyüp annesinin yanına oturur: "Saat dolunca Nehir, annesinin yanına oturdu." Yakın ikili (kanepe): Ayşe kızının elini avucuna alır, öbür eliyle elinin üstünü sever (avuç ve bilek düzeyinde; parmak uçlarına yakın plan yok): "Annesi kızının elini tuttu, bir süre konuşmadı." Ayşe başını kaldırır, gülümser: "Bu sesler telefondan mı geliyor, kızım?" Nehir donakalır (ağzı kapalı), kapısına bakar, sonra mahcup annesine döner. Anlatıcı: "Ayşe, kızının çalmadığını nereden anladı?"

Sayaç (31,89'dan): aynı plan, iki yüze doğrusal itme 1,38 → 1,45x; eller sayaç bandının altında kalır. Nehir annesine, kapıya bakar, başını yana eğip dudak büker; Ayşe bilmiş tebessümle başını sallar; Nehir mahcup gülümseyip başını annesinin omzuna yaslar, Ayşe güler. (Kesim.)

- **Logline:** Kızı her akşam odasında bir saat gitar çalışıyor; anne bir akşam elini tutup gülümser: "Bu sesler telefondan mı geliyor?"
- **Akılda kalacak tek şey:** Emeğin izi elde kalır.
- **Kart:** `Kızı her akşam gitar çalışıyor.` (31) / `Annesi yalanı nereden anladı?` (29). Cevabı söylemez.
- **Referans cevap (arşiv, kesilir):** Nehir'in parmak uçları yumuşacıktı. Düzenli gitar çalanın sol el parmak uçları birkaç haftada sertleşir, nasır bağlar; altı ay her akşam çalan birinin parmakları yumuşak kalmaz.
- **İlk akla gelen (yanlış):** sesler her akşam aynı (değil: iki akşam iki ayrı acemi parça çalınıyor), kapıdan baktı (kapı hep kapalı, Ayşe kapıya hiç dokunmaz), ders hocası söyledi.
- **Gösterme maddeleri (uyuldu):** parmak uçlarına yakın plan yok; el tutma 1,3x ikili planda, Ayşe'nin eli Nehir'in elinin üstünü örter. Gitar temiz, tam telli; odada görünmez (oda içi pratik sırasında hiç gösterilmez). Gitar sesi sıradan bir gitar (Karplus-Strong tel sentezi; bant daraltma, telefon süzgeci yok); yalnız kapı arkası için 3,8 kHz üstü hafifçe yumuşar. Telefon hiçbir karede yok.
- **Kadro (cast.js'e dokunulmadı, `b118.js` içinde türetildi):** Ayşe (`b118_ayse`, Defne'nin kartından: kırklarında, topuz, adaçayı yeşili hırka, kahve etek); Nehir (`b118_nehir`, 13 yaşında: siyah düz saç + hardal saç bandı, turuncu kapüşonlu, kot, beyaz ayakkabı; 111'deki Elif'in pembe elbise + iki örgü + kısa boyundan ve Defne'den ayrı). Anlatıcı Hikmet Bey'in sesi (ekranda yok). Nehir konuşmaz (6 Ara: çocuk seslendirilmez).
- **Ses (edge-tts pitch/rate, son işlem yok):** Hikmet (`voices.json`, anlatıcı), Ayşe (Emel −14 Hz +0%; e1 ve a1).
- **Gitar:** `node engine/b118_gitar.mjs` önce `tools/ses.mjs`'i çalıştırır, sonra iki acemi gitar bölümünü (akşam 1: e1 sonu + 0,55 → h2 − 0,2; akşam 2: h4 − 0,95 → "dolunca") miksin içine koyar ve −14 LUFS'e yeniden getirir. Tohumlu (mulberry32), deterministik; G, D, Em, A akorları (kanalın Re majörü); düzensiz aralıklar, bir cızırtılı akor, duraksama. Konuşma altında yaklaşık −9 dB kısılır. **ses.mjs yeniden çalıştırılırsa gitar kaybolur: her zaman bu betik çalıştırılır.**
- **Döngüler:** saniye kolu, çay buharı, pencerede martı; geçmişte aynı oda gündüz.
- **Sızıntı yasağı:** PARMAK, NASIR, SERT, YUMUŞAK, UÇLARI, PARMAK UCU, ELLERİ YUMUŞAK, TEL İZİ.

| # | ≈ sn | Yer | Ana eylem | Kamera | Kesme |
|---|---|---|---|---|---|
| 1 Kanca | 0–4,93 | Koridor: Nehir + Ayşe | e1 (Ayşe); gitar kalkar, Nehir girer, kapı kapanır, gitar başlar | 1,3x → 1,38x | — |
| 2 Salon | 4,93–7,24 | Ayşe kanepede | h1 sonu; saat ilerler, geri sarar | 1,3x | sert |
| 3 Hediye | 7,24–10,59 | Geçmiş, salon | h2; kurdeleli gitar elden ele | 1,28x | sert (geri dönüş) |
| 4 Ders parası | 10,59–13,14 | Geçmiş, yakın ikili | h3; para elden ele | 1,42x | sert |
| 5 Bir akşam | 13,14–18,72 | Koridor: Ayşe kapıda | h4; eğilir, dinler | 1,3 → 1,39x doğrusal | sert |
| 6 Saat | 18,72–19,80 | Insert | 20.55 → 21.00, gitar susar | 1,0 → 1,04x | sert |
| 7 Oturma | 19,80–22,09 | Geniş salon | h5; kapı açılır, Nehir yürür, oturur | 0,98x | sert |
| 8 El + sayaç | 22,09–42,10 | Kanepe ikili | h6, a1, h7; sayaç 31,85'ten | 1,3 → 1,38 → 1,45x | sert |
| — Kesim | ≈ 42,03 | | `cevapsiz.mjs` | | |

| id | Konuşan | Replik | Kelime | sn (ölçülen) |
|---|---|---|---|---|
| e1 | Ayşe | Hadi kızım, saat sekiz oldu! | 5 | 0,30–2,18 |
| h1 | Anlatıcı | Nehir her akşam odasına kapanıp tam bir saat gitar çalışırdı. | 10 | 3,05–6,77 |
| h2 | Anlatıcı | Gitarı ona annesi Ayşe altı ay önce almıştı. | 8 | 7,37–10,27 |
| h3 | Anlatıcı | Her ay ders parasını da o veriyordu. | 7 | 10,72–12,87 |
| h4 | Anlatıcı | Bir akşam, kapının arkasından yine o acemi gitar sesi geliyordu. | 10 | 13,97–18,15 |
| h5 | Anlatıcı | Saat dolunca Nehir, annesinin yanına oturdu. | 6 | 18,90–21,82 |
| h6 | Anlatıcı | Annesi kızının elini tuttu, bir süre konuşmadı. | 8 | 22,22–25,62 |
| a1 | Ayşe | Bu sesler telefondan mı geliyor, kızım? | 6 | 26,22–28,67 |
| h7 | Anlatıcı | Ayşe, kızının çalmadığını nereden anladı? | 5 | 29,37–31,89 |
| d3 | Anlatıcı | Buldum! Nehir'in parmak uçları yumuşacıktı. (arşiv) | 5 | 42,19–45,22 |
| d4 | Anlatıcı | Her akşam gitar çalanın parmak uçları birkaç haftada sertleşir. (arşiv) | 9 | 45,57–49,48 |
| d6 | Anlatıcı | Bunu gitar kursuna giden birine gönder. (arşiv) | 6 | 50,18–52,57 |

**Süre:** "Buldum!" öncesi 64 kelime (sınır 80). "Buldum!" 42,19 sn (sınır 48). Kesim 42,07 sn; kesilmiş film 44,4 sn.

**6 Ara (YAYIN_KURALLARI §4, çocuk seslendirilmez):** Açılış repliği Nehir'den Ayşe'ye geçti ("Hadi kızım, saat sekiz oldu!"); Nehir gitarıyla karşılık verir, konuşmaz. Sonraki zamanlar 0,13 sn kaydı; "Buldum!" 42,32.

**Belgeye göre değişenler (şartlar ve cevap aynı):** Anlatıcı Hikmet Bey'in sesi (kısa çerçeve yerine yalnız ses). Soru anlatıcıya sordurulur ("Ayşe, kızının çalmadığını nereden anladı?"); belgedeki "Ayşe nereden anladı?" sorusunu açar, cevabı söylemez.

## Kullanıcı düzeltmesi (10 Ara 2026): ipucu göze sokulmasın

h6 'Annesi kızının elini tuttu, bir süre konuşmadı.' oldu (parmak uçlarına dair söz kalktı). Açıklamada da aynı gevşetme. Anne kızının elini yalnız h6 boyunca tutuyor; soru sorulurken ve sayaç boyunca eller dizlerde, el ele plan yeniden gösterilmiyor. Kulakla kontrol: h6.
