// Ajan dosyalarını (A_durum.md, B_kelime.md, C_sozel.md, D_hikaye.md) ve SECILEN.json
// listesini okuyup panelin okuduğu bilmeceler.json dosyasını üretir.
// Kullanım: node derle.mjs  -> elenmemiş bütün adaylar; SECILEN.json varsa sadece onlar ve o sırayla.
import fs from "node:fs";
import path from "node:path";
const dir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1"));
const KOL = { V: "V_yapistirilan.md", A: "A_durum.md", B: "B_kelime.md", C: "C_sozel.md", D: "D_hikaye.md", E: "E_ev.md", F: "F_dis.md", G: "G_neden.md", H: "H_meydan.md", I: "I_imkansiz.md", J: "J_gizem.md", K: "K_mantik.md", L: "L_durum.md", M: "M_gizem.md", N: "N_meydan.md", U: "U_begenilen.md", P: "P_mantik.md", R: "R_icgoru.md", S: "S_meydan.md", X: "X_yontem.md", Y: "Y_ikilem.md", Z: "Z_usta.md" };
const TUR = { durum: "durum", kelime: "kelime", hikaye: "hikaye", "sozel-mantik": "sozel", sozel: "sozel", meydan: "meydan", mantik: "mantik" };

function parse(kol, file) {
  const p = path.join(dir, file);
  if (!fs.existsSync(p)) return [];
  let txt = fs.readFileSync(p, "utf8").replace(/\r/g, "");
  const cut = txt.search(/^#{1,3}\s*Elenenler/im);
  if (cut > 0) txt = txt.slice(0, cut);
  const blocks = txt.split(/^### /m).slice(1);
  const out = [];
  blocks.forEach((b, i) => {
    const ad = b.split("\n")[0].trim();
    const meta = k => (b.match(new RegExp(`^-\\s*${k}:\\s*(.+)$`, "mi")) || [])[1]?.trim() || "";
    const sec = k => {
      const m = b.match(new RegExp(`^${k}:\\s*([\\s\\S]*?)(?=^(SORU|CEVAP|TUZAK|NEDEN İYİ|ZAYIF YAN|ZORLAMA):|^---|^#|$(?![\\s\\S]))`, "m"));
      return m ? m[1].trim() : "";
    };
    const soru = sec("SORU"), cevap = sec("CEVAP");
    if (!soru || !cevap) return;
    out.push({
      id: `${kol}${String(i + 1).padStart(2, "0")}`,
      ad: ad.replace(/^\d+[.)]\s*/, ""),
      tur: TUR[meta("tur").split(/[ |]/)[0]] || ({ A: "durum", B: "kelime", C: "sozel", D: "hikaye", E: "hikaye", F: "hikaye", G: "durum", H: "meydan", I: "durum", J: "hikaye", K: "mantik", L: "durum", M: "hikaye", N: "meydan", U: "hikaye", P: "mantik", R: "hikaye", S: "meydan", X: "meydan", Y: "meydan", Z: "hikaye" })[kol],
      zorluk: meta("zorluk").replace(/\/10/, ""),
      kaynak: meta("kaynak"), bilinirlik: meta("bilinirlik"), yontem: meta("yöntem"), bicim: meta("biçim"),
      soru, cevap, tuzak: sec("TUZAK"), neden: sec("NEDEN İYİ"), zayif: sec("ZAYIF YAN"), zorlama: sec("ZORLAMA"),
    });
  });
  return out;
}

let all = Object.entries(KOL).flatMap(([k, f]) => parse(k, f));
const secP = path.join(dir, "SECILEN.json");
if (fs.existsSync(secP)) {
  const sec = JSON.parse(fs.readFileSync(secP, "utf8")); // [{id, ...override}]
  const by = Object.fromEntries(all.map(x => [x.id, x]));
  all = sec.map(s => {
    const x = { ...by[s.id] };
    if (s.not_on) x.zayif = s.not_on + (x.zayif && x.zayif !== "yok" ? x.zayif : "");
    return x;
  }).filter(x => x.soru);
}
// Kör hakem özetleri (hakem/*_ozet.json): id → {n, haa, ilk5, cozdu, GUCLU, DUZELT, AT}
const hdir = path.join(dir, "hakem"), hk = {};
if (fs.existsSync(hdir)) for (const f of fs.readdirSync(hdir).filter(f => f.endsWith("_ozet.json")))
  for (const r of JSON.parse(fs.readFileSync(path.join(hdir, f), "utf8")))
    hk[r.id] = { n: r.n, haa: r.haa, ilk5: r.ilk5, cozdu: r.cozdu, G: r.GUCLU, D: r.DUZELT, A: r.AT };
all.forEach(x => { if (hk[x.id]) x.hakem = hk[x.id]; });
// Sıra SECIM.mjs'deki sıradır (önce kullanıcının beğendikleri).
all.forEach((x, i) => (x.no = i + 1));
fs.writeFileSync(path.join(dir, "bilmeceler.json"), "[\n" + all.map(x => JSON.stringify(x)).join(",\n") + "\n]\n");
const say = {};
all.forEach(x => (say[x.id[0]] = (say[x.id[0]] || 0) + 1));
console.log("toplam", all.length, say);
