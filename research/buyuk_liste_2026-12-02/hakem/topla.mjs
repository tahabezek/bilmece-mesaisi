// Hakem JSONL çıktılarını birleştirir: node hakem/topla.mjs <onek> (ör. eski → eski_h1.jsonl, eski_h2.jsonl…, eski_map.json)
// Her bilmece için: kaç hakem ilk 5 sn'de çözdü, haa ortalaması, hüküm dağılımı, zorlama/yeni_nasil/acik notları.
import fs from "node:fs";
import path from "node:path";
const dir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1"));
const on = process.argv[2] || "eski";
const map = JSON.parse(fs.readFileSync(path.join(dir, `${on}_map.json`), "utf8"));
const files = fs.readdirSync(dir).filter(f => new RegExp(`^${on}_h\\d+\\.jsonl$`).test(f)).sort();
const by = {};
for (const f of files) for (const line of fs.readFileSync(path.join(dir, f), "utf8").split(/\r?\n/)) {
  if (!line.trim().startsWith("{")) continue;
  let r; try { r = JSON.parse(line); } catch { continue; }
  (by[r.kod] ||= []).push({ h: f.match(/_h(\d+)/)[1], ...r });
}
const rows = Object.entries(map).map(([kod, id]) => {
  const rs = by[kod] || [];
  const n = rs.length, say = k => rs.filter(r => r[k] === true).length;
  const hk = { GUCLU: 0, DUZELT: 0, AT: 0 }; rs.forEach(r => (hk[r.hukum] = (hk[r.hukum] || 0) + 1));
  const haa = n ? +(rs.reduce((s, r) => s + (+r.haa || 0), 0) / n).toFixed(1) : 0;
  return { kod, id, n, ilk5: say("ilk5_dogru"), cozdu: say("cozdu"), haa, zorlama: say("zorlama"),
    nasil: rs.filter(r => r.yeni_nasil).length, ...hk,
    notlar: rs.map(r => `[h${r.h} ${r.hukum} haa${r.haa}] ${[r.yeni_nasil && "NASIL: " + r.yeni_nasil, r.acik && "AÇIK: " + r.acik, r.ele_veren && "ELE: " + r.ele_veren, r.bilinir && "BİLİNİR: " + r.bilinir, r.bilgi && "BİLGİ: " + r.bilgi, r.tek_cozum === false && "TEK ÇÖZÜM YOK", r.zarafet && "zarafet " + r.zarafet, r.duzeltme && "DÜZ: " + r.duzeltme].filter(Boolean).join(" | ")}`) };
});
fs.writeFileSync(path.join(dir, `${on}_ozet.json`), JSON.stringify(rows, null, 1));
console.log("hakem dosyaları:", files.join(", "));
for (const r of rows.sort((a, b) => b.haa - a.haa)) console.log(`${r.kod} ${r.id.padEnd(4)} n${r.n} haa${r.haa} ilk5:${r.ilk5} G${r.GUCLU} D${r.DUZELT} A${r.AT} zor${r.zorlama} nasıl${r.nasil}`);
