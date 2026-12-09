// Kör hakem dosyalarını hazırlar: node hakem/hazirla.mjs <onek> <harf> <kol dosyası...>
// Ör.: node hakem/hazirla.mjs dort Z L_durum.md M_gizem.md N_meydan.md
// Çıktı: <onek>_sorular.md, <onek>_cevaplar.md, <onek>_map.json (kod → bilmece id). Sıra tohumlu karıştırılır.
import fs from "node:fs";
import path from "node:path";
const dir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1"));
const [on, harf, ...files] = process.argv.slice(2);
const ATLA = (process.env.ATLA || "").split(",").filter(Boolean);
const rows = [];
for (const f of files) {
  const kol = path.basename(f)[0];
  let txt = fs.readFileSync(path.join(dir, "..", f), "utf8").replace(/\r/g, "");
  const cut = txt.search(/^#{1,3}\s*Elenenler/im);
  if (cut > 0) txt = txt.slice(0, cut);
  txt.split(/^### /m).slice(1).forEach((b, i) => {
    const sec = k => (b.match(new RegExp(`^${k}:\\s*([\\s\\S]*?)(?=^(SORU|CEVAP|TUZAK|NEDEN İYİ|ZAYIF YAN):|^---|^#|$(?![\\s\\S]))`, "m")) || [])[1]?.trim() || "";
    const soru = sec("SORU"), cevap = sec("CEVAP");
    if (soru && cevap && !ATLA.includes(`${kol}${String(i + 1).padStart(2, "0")}`)) rows.push({ id: `${kol}${String(i + 1).padStart(2, "0")}`, soru, cevap });
  });
}
let s = 20261203; const rnd = () => ((s = (s * 1103515245 + 12345) >>> 0) / 2 ** 32);
for (let i = rows.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [rows[i], rows[j]] = [rows[j], rows[i]]; }
const map = {}, so = [], ce = [];
rows.forEach((r, i) => {
  const kod = harf + String(i + 1).padStart(3, "0");
  map[kod] = r.id;
  so.push(`## ${kod}\n${r.soru}\n`);
  ce.push(`## ${kod}\nSORU: ${r.soru}\nCEVAP: ${r.cevap}\n`);
});
fs.writeFileSync(path.join(dir, `${on}_sorular.md`), so.join("\n"));
fs.writeFileSync(path.join(dir, `${on}_cevaplar.md`), ce.join("\n"));
fs.writeFileSync(path.join(dir, `${on}_map.json`), JSON.stringify(map, null, 1));
console.log(on, rows.length, "bilmece", map);
