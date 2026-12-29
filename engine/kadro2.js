// Karakterlerin gelişmiş ama sade çizimi (28 Ara 2026). cast.js bunları yalnız kartta `yeni: true` varsa çağırır.
// Kimlik (oran, yüz, saç, kaş, bıyık, gözlük, renk) cast.js'ten gelir. Burada yalnız el, eklem ve yaka gelişir.
// Bilerek YOK: parlama, gölge bandı, saç ışığı, iris, kırışıklık, örgü/zincir gibi süsler (kullanıcı: "çok AI hissettiriyor").
const INK = '#1F2421', TAU = Math.PI * 2;
const koyu = (h, f = 0.8) => { const n = parseInt(h.slice(1), 16); return `rgb(${[n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(v * f)).join(',')})`; };
// yumuşak dirsek/diz: eklem köşesi yuvarlanır, uçlar aynı yerde kalır
function yol(ctx, p) { ctx.beginPath(); ctx.moveTo(...p[0]); if (p.length < 3) { ctx.lineTo(...p[1]); return; } const [a, b, c] = p, m = (u, v, k) => [u[0] + (v[0] - u[0]) * k, u[1] + (v[1] - u[1]) * k]; ctx.lineTo(...m(a, b, 0.62)); ctx.quadraticCurveTo(...b, ...m(b, c, 0.38)); ctx.lineTo(...c); }
export function uzuv(ctx, pts, w, color, lw) { ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; yol(ctx, pts); ctx.strokeStyle = INK; ctx.lineWidth = w + lw * 2; ctx.stroke(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.stroke(); ctx.restore(); }
// el: tek parça avuç, başparmak, tek parmak çizgisi; düz manşet
export function el(ctx, c, p, dirsek, lw, uzak, s) {
  const r = c.arm.hand, ten = uzak ? c.skinShade : c.skin; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(Math.atan2(p[1] - dirsek[1], p[0] - dirsek[0])); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = INK;
  ctx.beginPath(); ctx.moveTo(-r * 0.1, s * r * 0.5); ctx.quadraticCurveTo(r * 0.2, s * r * 1.1, r * 0.62, s * r * 1.02); ctx.lineWidth = r * 0.5 + lw * 1.7; ctx.stroke(); ctx.strokeStyle = ten; ctx.lineWidth = r * 0.5; ctx.stroke(); ctx.strokeStyle = INK;
  ctx.beginPath(); ctx.moveTo(-r * 0.85, -r * 0.74); ctx.bezierCurveTo(-r * 0.1, -r * 1.15, r * 1.3, -r * 1.05, r * 1.3, -r * 0.05); ctx.bezierCurveTo(r * 1.3, r * 0.95, -r * 0.1, r * 1.05, -r * 0.85, r * 0.74); ctx.closePath(); ctx.fillStyle = ten; ctx.fill(); ctx.lineWidth = lw; ctx.stroke();
  const w = c.arm.w / 2 + lw * 0.35; ctx.beginPath(); ctx.roundRect(-r * 1.2, -w, r * 0.55, w * 2, 0.02); ctx.fillStyle = c.key === 'defne' ? c.top : uzak ? c.arm.shade : c.key === 'necmi' ? c.arm.shade : c.arm.color; ctx.fill(); ctx.lineWidth = lw * 0.8; ctx.stroke();
  ctx.restore();
}
export function kumas(ctx, c, sk, tb, lw) {   // yalnız gömlek yakası ve hırka cepleri
  const n = sk.neck, p = sk.pelvis; ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = lw * 0.7;
  if (c.key === 'hikmet') for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(n[0] + s * 0.03, tb.top + 0.05); ctx.lineTo(n[0] + s * 0.18, tb.top); ctx.lineTo(n[0] + s * 0.14, tb.top + 0.16); ctx.closePath(); ctx.fillStyle = c.arm.color; ctx.fill(); ctx.stroke(); }
  if (c.key === 'necmi') for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(p[0] + s * 0.11, tb.bot - 0.24); ctx.lineTo(p[0] + s * 0.25, tb.bot - 0.24); ctx.stroke(); }
  ctx.restore();
}
