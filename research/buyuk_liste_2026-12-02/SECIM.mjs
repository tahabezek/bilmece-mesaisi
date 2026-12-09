// Ajan adaylarından tutulacakları adlarıyla seçer, sırayı belirler ve SECILEN.json yazar.
// Elenenlerin gerekçesi ELEME_NOTLARI.md'de.
import fs from "node:fs";
import path from "node:path";
const dir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1"));
const TUT = {
  // 4 Ara akşam: kullanıcının sil dedikleri (12) listeden çıktı
  // 4 Ara: kullanıcının yapıştırdığı üç bilmece (124–126)
  V: ["Bayram kapısı", "Kaybolan şey"],
  // 3 Ara (6. düzen): kullanıcının ilk 27 kararı + açık kuralı ("bilgi değil düşünce"). Sıra = panel sırası.
  U: ["Tıpatıp", "Eski yıl", "Çok şekerli", "Duran saat", "Dilekçe", "Geç gülen", "Yirmi yıllık yabancı", "Vesikalık",
      "Kim âşık", "Kırık vazo", "Beş kapı", "Haftada bir gün", "Sade mi sütlü mü", "Bacanaklar"],
  // kullanıcının "tut" dedikleri
  C: ["Solak kâtip"], G: ["Okuyamayan nine", "Susmayan kuzu"], N: ["Yarık değnek"], M: ["Akşam pratiği"],
  D: ["Kapı deliği"], L: ["Kardeş ziyareti"],
  // "düzelt" notu işlendi
  H: ["Okul çıkışı ebesi"],
  // 28–41 arasından aynı ölçütü geçenler (kullanıcı henüz bakmadı)
  E: ["Ezbersiz numara", "Turp gibi kulaklar"], A: ["Karlı otopark"], D2: [],
  // 5. tur (BRIEF5, ustaların yöntemleri) hakemden sonra eklenecek
  // 4 Ara: kullanıcı "hep aynı kalıp, çok fazla yalan-doğru" dedi; biçimi farklı ikisi kaldı
  P: ["Bayram sofrası sözleri", "Esnaf lokantası"],
  R: [], S: ["Derbi iddiası"],
  // 6. tur (4 Ara): biçim çeşitliliği + ustaların imzaları, kör hakem + benim elemem
  X: ["Ötmeyen çaydanlık"], Y: ["Küs ustalar"],
  Z: ["Kahvede yemin"],
};
// Kullanıcıya görünecek ek uyarılar (zayıf yanın başına eklenir)
// Panel sırası (id listesi). Boşsa kol sırası.
const SIRA = ["V01","V02","V03","U07","Y02","U09","U05","U02","U10","U04","Z02","U08","X01","U01","U11","U03","U06","U12","D01","N02","C37","S03","G01","U13","G08","U14","L03","Y09","M08","X02","R05","P05","R01","R07","M01","Z06","H01","S04","Z05","Y08","E14","P07","E03","A03","D03"];
const NOT = {
  "Sinyal yok": "Televizyonların çoğu son kullanılan girişle açılır; bazı akıllı televizyonlar ise ayara göre ana ekranla ya da yayınla açılır. ",
  "Yarık değnek": "Yöntem tarihte gerçekten kullanıldı (İngiliz 'tally stick'i, Anadolu'da çetele); tarih meraklısı tanıyabilir. ",
  "Haftanın tek yağmuru": "Yağmur sensörlü yeni arabalarda işlemez; soruda araç bu yüzden on beş yıllık. ",
  "Cevapsız mektuplar": "PTT alındı bildirimini e-postayla da gönderebiliyor; o zaman oğul imzayı görmeyebilir. Kâğıt alındı kartı seçildiği varsayılıyor. ",
};
const FILES = { V: "V_yapistirilan.md", A: "A_durum.md", B: "B_kelime.md", C: "C_sozel.md", D: "D_hikaye.md", D2: "D_hikaye.md", E: "E_ev.md", F: "F_dis.md", G: "G_neden.md", H: "H_meydan.md", I: "I_imkansiz.md", J: "J_gizem.md", K: "K_mantik.md", L: "L_durum.md", M: "M_gizem.md", N: "N_meydan.md", U: "U_begenilen.md", P: "P_mantik.md", R: "R_icgoru.md", S: "S_meydan.md", X: "X_yontem.md", Y: "Y_ikilem.md", Z: "Z_usta.md" };
const out = [];
for (const kol of ["V", "U", "C", "G", "N", "M", "D", "L", "H", "P", "R", "S", "E", "A", "D2", "X", "Y", "Z"]) {
  if (!TUT[kol]?.length || !fs.existsSync(path.join(dir, FILES[kol]))) continue;
  const txt = fs.readFileSync(path.join(dir, FILES[kol]), "utf8").replace(/\r/g, "");
  const cut = txt.search(/^#{1,3}\s*Elenenler/im);
  const names = (cut > 0 ? txt.slice(0, cut) : txt).split(/^### /m).slice(1).map(b => b.split("\n")[0].trim());
  for (const n of TUT[kol]) {
    const i = names.indexOf(n);
    if (i < 0) { console.error("BULUNAMADI", kol, n); continue; }
    const e = { id: `${kol[0]}${String(i + 1).padStart(2, "0")}` };
    if (NOT[n]) e.not_on = NOT[n];
    out.push(e);
  }
}
// SIRA: panel sırası (biçimler art arda gelmesin); verilmeyenler sona
if (typeof SIRA !== "undefined" && SIRA.length) { const r = id => { const i = SIRA.indexOf(id); return i < 0 ? 1e9 : i; }; out.sort((a, b) => r(a.id) - r(b.id)); }
fs.writeFileSync(path.join(dir, "SECILEN.json"), JSON.stringify(out, null, 1));
console.log("secilen", out.length);
