# 215 · Altı ortağın anlaşması (v5 storyboard, cevapsız tasarım, şartlı bilmece, 2026-12-12)

**Kaynak:** `hikayeler/bolum_212-216.md` (set kuralları + 215 bölümü) ve `hikayeler/soru_kaliplari_212-216.md` (soru kalıbı,
bilgi denetimi). Kurgu bizim üçlüye yedirildi: A = Hikmet Bey (en kıdemli, ilk teklif onda), B = Necmi Bey, F = Defne Hanım (en yeni,
kuralları okuyan). C, D, E bu bölüme özgü sessiz figüranlardır (`b215_c`, `b215_d`, `b215_e` kartları `engine/b215.js` içinde).

**Logline:** Altı ortak 100 puanlık ödülü oylamayla bölüşecek; teklifi reddedilen eli boş gider; ilk teklif en kıdemlide.
**Akılda kalacak tek şey:** altı kişi, tek kupa ve herkesin yan gözle ötekine baktığı masa.

## Şartlar (videoda söylenen ve gösterilen hâliyle)

- Altı ortak, 100 puan; kıdem sırası A, B, C, D, E, F (yaka kartları, soldan sağa).
- En kıdemli bir paylaşım teklif eder; kendisi dahil herkes oylar.
- Evetler yarıdan FAZLAYSA (altı kişide en az dört evet) teklif geçer.
- Geçmezse teklif eden puan almadan ayrılır; teklif sırası bir sonrakine geçer. Tek kalan 100 puanın hepsini alır.
- Herkes yalnız kendi puanını düşünür; ötekilerin de öyle düşündüğünü bilir.
- Önerilen puan, retten sonra alacağından fazlaysa evet; az ya da EŞİTSE hayır.
- Puanlar bölünmez, eksiye düşmez; 100 puanın hepsi dağıtılır.

**Sorular (sayaç panosu):** 1. A, reddedilmeden kendine en çok kaç puan ayırabilir? 2. Ötekilere kaçar puan vermeli?

## Referans cevap (arşiv; videoda, açıklamada ve ekranda YOK)

Sondan geriye: F tek kalırsa 100. E ve F kalırsa E'nin teklifi geçmez (iki oyda iki evet gerekir, F hayır der), F 100 alır.
D, E, F: D → (D 99, E 1, F 0). C, D, E, F: C → (C 97, D 0, E 2, F 1). B…F: B → (B 97, C 0, D 1, E 0, F 2).
A…F: A, dört evet için kendisi dışında üç oy satın alır; B'nin turunda en az alanlar C (0), E (0) ve D (1):
**A 96, B 0, C 1, D 2, E 1, F 0.** Her aşamada en iyi teklif tektir.

## Senaryo (ses saattir; zamanlar `assets/voice/215-alti-ortagin-anlasmasi/timeline.json`)

| Sn | Plan | Replik | Ana eylem | Döngüler |
|---|---|---|---|---|
| 0,0–2,3 | geniş (altısı + kupa) | a1 "Altı ortak, yüz puanlık ödülü paylaşacak." | Defne Hanım kupayı gösterir; altısının gözü kupaya kayar | bayrak ipi, martı |
| 2,3–3,9 | sol yarı (A, B, C) | "En kıdemlimiz Hikmet Bey," | Hikmet Bey tomarıyla selam verir, başını sallar | bayrak, göz kırpma |
| 3,9–5,2 | sağ yarı (D, E, F) | "en yenisi benim." | Defne Hanım el sallar | bayrak, göz kırpma |
| 5,2–6,9 | sol yarı | a2 "En kıdemli bir paylaşım teklif eder;" | Hikmet Bey teklif tomarını kaldırır | aynı |
| 6,9–8,8 | geniş | "kendisi dahil herkes oylar." | altı "OY" levhası sırayla kalkar (hepsi aynı), sonra iner | aynı |
| 8,8–13,6 | sağ yarı | "Evetler yarıdan fazlaysa, yani altı kişide en az dört evetle, teklif geçer." | etiketler; Defne Hanım dört parmak gösterir | aynı |
| 13,6–15,5 | sol yarı | c1 "Geçmezse teklif eden puan almadan" | Necmi Bey Hikmet Bey'i dürter, sonra kapı yönünü gösterir | aynı |
| 15,5–16,8 | kapı (kişisiz) | "ayrılır;" | kapı açılır; etiket "REDDEDİLEN PUANSIZ AYRILIR" | yaprak |
| 16,8–22,1 | sol yarı | "teklif sırası bir sonrakine geçer. Tek kalan, yüz puanın hepsini alır." | tomar Hikmet Bey'den Necmi Bey'e geçer; etiket "TEK KALAN: 100 PUAN" | bayrak, göz kırpma |
| 22,1–26,0 | geniş | a3 "Herkes yalnız kendi puanını düşünür; ötekilerin de öyle düşündüğünü bilir." | altısı kupaya eğilir; sonra yan gözle birbirine bakar | aynı |
| 26,0–31,4 | sağ yarı | "Önerilen puan, retten sonra alacağından fazlaysa evet der; az ya da eşitse hayır der." | Defne Hanım iki eliyle tartar; baş evet/hayır; iki etiket | aynı |
| 31,4–33,6 | sol yarı | h0 "Puanlar bölünmez, eksiye düşmez;" | Hikmet Bey parmak kaldırır; etiket | aynı |
| 33,6–35,9 | geniş | "yüz puanın hepsi dağıtılır." | Hikmet Bey kupayı gösterir, herkes kupaya bakar | aynı |
| 35,9–40,7 | sol yarı | h1 "İlk teklif benim. Reddedilmeden kendime en çok kaç puan ayırabilirim?" | Hikmet Bey tomarı geri alır, kaldırır, göğsüne bastırır | aynı |
| 40,7–43,0 | geniş | q2 "Ötekilere kaçar puan vermeli?" | Necmi Bey açık eliyle ötekileri gösterir | aynı |
| 43,0–53,2 | geniş (hafif itme) | sayaç 10 sn + soru panosu | altısı yan gözle birbirini süzer; Necmi Bey ve Defne Hanım el çenede | bakış turları, bayrak |
| 53,2– | sağ yarı | d3 "Buldum!" | Defne Hanım sıçrar (cevap gösterilmez) | |

## Gösterme (bağlayıcı)

- Puan dağılımı, 96/97/99, hesap, ok, renk vurgusu yok. Ekrandaki sayılar yalnız kupadaki 100 ve kuraldaki 6 ile 4.
- Kimin evet diyeceği görünmez: altı levha da aynıdır ("OY"); oylama sonucu sayılmaz.
- Kimseye 1–2 puan uzatılmaz; kupa hiç bölünmez.
- Kamera kişileri tek tek ve geriye doğru saymaz; planlar üçlü gruplardır.
- Gerçek ortaklardan hiçbiri masadan kalkmaz: "ayrılır" şartı boş kapıyla oynanır; tomar el değiştirir ve geri döner.

## Kart, açıklama

Kart: "Teklifi reddedilen eli boş gider." / "A kendine en çok kaç puan ayırır?" (33 + 33 karakter).
Açıklama: "Zeka sorusu: " + soru kalıbının aynısı.

## Bilgi denetimi (soru kalıbı tablosunun videodaki karşılığı)

| Bilgi | Replik | Saniye |
|---|---|---|
| Altı ortak, 100 puan, kıdem sırası A–F | a1 + yaka kartları (her karede) | 0,2–4,9 |
| En kıdemli teklif eder; kendisi dahil herkes oylar | a2 | 5,3–8,6 |
| Yarıdan FAZLA evet (altı kişide en az dört) | a2 + iki etiket | 8,9–13,3 |
| Ret: teklif sahibi puansız ayrılır, sıra bir sonrakine geçer | c1 + etiket | 13,7–18,9 |
| Tek kalan 100 puanı alır | c1 + etiket | 19,0–21,8 |
| Herkes yalnız kendi puanını büyütür, ötekilerin de öyle düşündüğünü bilir | a3 | 22,2–25,8 |
| Fazlaysa evet; az ya da EŞİTSE hayır | a3 + iki etiket | 26,1–31,1 |
| Teklif sahibi kendine evet der | a2 "kendisi dahil herkes oylar" (6,9–8,6) + h1 (36,0–40,5); ayrı bir cümleyle söylenmez, "yalnız kendi puanını düşünür" şartından çıkar | |
| Puanlar tam sayı, eksi olmaz, 100'ün hepsi dağıtılır | h0 + etiket | 31,5–35,6 |

## Kulakla kontrol

- a2: "herkes oylar", "Evetler", "evetle" (whisper sırasıyla "herkese", "Eletler", "evette" duydu).
- a3: "retten sonra" (whisper "redden"), "az ya da eşitse hayır der" (ilk sürümdeki "azsa" "asla" duyulduğu için değiştirildi).
- c1: "sonrakine", cümle başı "Tek kalan".
- q2: "puan" (Necmi Bey'in sesinde "poam" duyuldu).
- h0: cümle başı "Puanlar".
