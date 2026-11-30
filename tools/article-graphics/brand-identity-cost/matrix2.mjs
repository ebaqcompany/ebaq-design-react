// Renders the "Brand identity design cost" XY grid for /blog/brand-identity-cost at 2400x2400 on white.
// Four quadrants around a centred cross, equal padding on all sides:
//   x: fast half 0–10 weeks (a line per week), slow half 10–40 weeks (a line per 5 weeks)
//   y: affordable half $0–$10k (a line per $1k), expensive half $10k–$100k (a line per $10k), plus a $100k+ band on top
// Solid dots = published prices, outlined dots = estimates. Every dot is labelled with its company name.
// Data: matrix-data.json (exported from packages.py). Run from this folder: node matrix2.mjs
import { chromium } from "playwright"; import { readFileSync } from "node:fs";
const D = JSON.parse(readFileSync("matrix-data.json", "utf8"));
const W = 2800, H = 2800, PAD = 120, CX = W / 2, CY = H / 2;
const L = PAD, R = W - PAD, T = PAD, B = H - PAD;
const X = (w) => L + (Math.min(w, 20) / 20) * (R - L); // equal cells: one week each, 0 to 20 weeks
const Y = (v) => v <= 10000 ? B - (v / 10000) * (B - CY) : CY - ((Math.min(v, 100000) - 10000) / 90000) * (CY - T); // equal cells: $1k each on the affordable half, $10k each on the expensive half
const fmt = (v) => v >= 1000 ? `$${v / 1000}k` : `$${v}`;
const k = (l) => l.replace(/ \(about .*\)/, "").replace(/ \(£.*\)/, "").replace(/(\d{1,3}),000/g, "$1k").replace(/(\d),(\d)(\d)0\b/g, (m, a, b, c) => `${a}.${b}${c === "0" ? "" : c}k`).replace(" minimum (Clutch)", " min.").replace(" a month", "/mo").replace("likely ", "est. ");
// points
const pts = [];
for (const p of D.P) if (p.w != null && p.usd <= 100000 && !(p.usd === 100000 && /\+/.test(p.label))) pts.push({ x: X(p.w), y: Y(p.usd), est: false, label: [p.name === "Ebaq Design (me)" ? "Ebaq Design" : p.name, k(p.label)] });
// the $100k+ band: published minimums and estimates, spread left to right by weeks and top to bottom by price
const top = [...D.P.filter((p) => p.w != null && (p.usd > 100000 || (p.usd === 100000 && /\+/.test(p.label)))).map((p) => ({ ...p, est: false })), ...D.EST.map((e) => ({ ...e, est: true }))];
// fixed two-column layout in the top row ($100k+), labels to the right of each dot
const SLOT = { "Landor": [11.9, 0], "Pentagram": [11.9, 1], "Chermayeff & Geismar & Haviv": [11.9, 2], "Ragged Edge": [11.9, 3], "Motto": [16.2, 0], "Wolff Olins": [16.2, 1], "COLLINS": [16.2, 2], "Red Antler": [16.2, 3], "Koto": [16.2, 4] };
const fixed = [];
for (const p of top) { const [w, r] = SLOT[p.name] || [p.w, 0]; fixed.push({ x: X(w), y: T + 30 + r * 40, est: p.est, label: [p.name, p.name === "Wolff Olins" ? "£400k, London 2012" : k(p.label)] }); }
if (fixed.find((f) => f.label[0] === "Koto")) fixed.find((f) => f.label[0] === "Koto").x = X(11.9), fixed.find((f) => f.label[0] === "Koto").y = T + 30 + 4 * 40;
// nudge dots that sit on top of each other (max 30px, so they stay on their grid values)
for (let it = 0; it < 200; it++) for (const a of pts) for (const b of pts) { if (a === b) continue; const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1; if (d < 34) { const f = (34 - d) / 2 / d; a.x -= dx * f + (dx === 0 ? 0.5 : 0); b.x += dx * f; a.y -= dy * f; b.y += dy * f; } }
// label placement
const boxes = [[L - 10, T - 10, L + 900, T + 80], [CX - 6, T, CX + 6, B], [L, CY - 6, R, CY + 6], [CX + 12, T - 6, CX + 230, T + 46], [CX + 12, B - 46, CX + 250, B + 6], [L, CY - 64, L + 110, CY - 12], [R - 110, CY - 64, R, CY - 12]];
for (const p of pts) boxes.push([p.x - 15, p.y - 15, p.x + 15, p.y + 15]);
const ftw = (s, px) => s.length * px * 0.53;
for (const f of fixed) boxes.push([f.x - 15, f.y - 18, f.x + 22 + ftw(f.label[0], 27) + ftw(f.label[1], 23) + 12, f.y + 18]);
const inside = (a) => a[0] >= L && a[2] <= R && a[1] >= T && a[3] <= B;
const tw = (s, px) => s.length * px * 0.53;
const labels = [];
function place(p) {
  const [n] = p.label, d = p.est ? p.label[1] : '', w = tw(n, 29) + (d ? tw(d, 25) + 14 : 0) + 6, h = 36, cand = [];
  for (const r of [0, 20, 45, 75, 110, 150, 200, 260, 330]) for (let dy = -240; dy <= 240; dy += 7) { cand.push([p.x + 20 + r, p.y - 18 + dy, r, dy, 0]); cand.push([p.x - 20 - w - r, p.y - 18 + dy, r, dy, 1]); }
  const cost = (c) => Math.abs(c[3]) * 1.2 + c[2] * 2.2 + c[4] * 90;
  cand.sort((a, b) => cost(a) - cost(b));
  const sameSide = (a) => (p.x < CX ? a[2] < CX - 4 : a[0] > CX + 4);
  for (const c of cand) { const box = [c[0], c[1], c[0] + w, c[1] + h]; if (inside(box) && sameSide(box) && !boxes.some((q) => box[0] < q[2] && box[2] > q[0] && box[1] < q[3] && box[3] > q[1])) { boxes.push(box); labels.push({ box, p, w }); return; } }
  console.log("no room for", n);
}
// grid tick labels live on the axes, keep them clear
const XT = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19], YT = [1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 20000, 30000, 40000, 50000, 60000, 70000, 80000, 90000];
for (const w of XT) boxes.push([X(w) - 30, CY + 6, X(w) + 30, CY + 40]);
for (const v of YT) boxes.push([CX + 6, Y(v) - 16, CX + 86, Y(v) + 16]);
boxes.push([CX + 6, CY + 6, CX + 100, CY + 40]);
for (const p of [...pts].sort((a, b) => a.y - b.y)) place(p);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/'/g, "&#39;");
let grid = "";
for (let w = 1; w <= 9; w++) grid += `<line x1="${X(w)}" y1="${T}" x2="${X(w)}" y2="${B}" class="g"/>`;
for (let w = 11; w <= 19; w++) grid += `<line x1="${X(w)}" y1="${T}" x2="${X(w)}" y2="${B}" class="g"/>`;
for (let v = 1000; v <= 9000; v += 1000) grid += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" class="g"/>`;
for (let v = 20000; v <= 90000; v += 10000) grid += `<line x1="${L}" y1="${Y(v)}" x2="${R}" y2="${Y(v)}" class="g"/>`;
let ticks = "";
for (const w of XT) ticks += `<text x="${X(w)}" y="${CY + 34}" text-anchor="middle" class="tk">${w}</text>`;
ticks += `<text x="${CX + 14}" y="${CY + 34}" class="tk">10 wks</text>`;
for (const v of YT) ticks += `<text x="${CX + 14}" y="${Y(v) + 8}" class="tk">${fmt(v)}</text>`;
ticks += `<text x="${CX + 14}" y="${T + 70}" class="tk">$100k+</text>`;
let g = "";
for (const { box, p } of labels) {
  const cx = Math.max(box[0], Math.min(p.x, box[2])), cy = Math.max(box[1], Math.min(p.y, box[3]));
  if (Math.hypot(cx - p.x, cy - p.y) > 34) g += `<line x1="${p.x}" y1="${p.y}" x2="${cx}" y2="${cy}" stroke="#0e0e0e" stroke-width="1.5"/>`;
}
for (const f of fixed) {
  g += f.est ? `<circle cx="${f.x}" cy="${f.y}" r="10" fill="#fff" stroke="#0e0e0e" stroke-width="4"/>` : `<circle cx="${f.x}" cy="${f.y}" r="11" fill="#0e0e0e"/>`;
  g += `<text x="${f.x + 22}" y="${f.y + 9}"><tspan class="n" style="font-size:27px">${esc(f.label[0])}</tspan><tspan class="d" style="font-size:23px" dx="9">${esc(f.label[1])}</tspan></text>`;
}
for (const p of pts) g += p.est ? `<circle cx="${p.x}" cy="${p.y}" r="10" fill="#fff" stroke="#0e0e0e" stroke-width="4"/>` : `<circle cx="${p.x}" cy="${p.y}" r="11" fill="#0e0e0e"/>`;
for (const { box, p, w } of labels) {
  const right = box[2] < p.x, tx = right ? box[2] : box[0], ta = right ? "end" : "start";
  g += `<text x="${tx}" y="${box[1] + 27}" text-anchor="${ta}"><tspan class="n">${esc(p.label[0])}</tspan>${p.est ? `<tspan class="d" dx="9">${esc(p.label[1])}</tspan>` : ""}</text>`;
}
const html = `<html><head><link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap" rel="stylesheet"><style>body{margin:0}text{font-family:Roboto,sans-serif}
.t{font-size:62px;font-weight:700;fill:#00afec}.n{font-size:29px;font-weight:700;fill:#0e0e0e}.d{font-size:25px;fill:#0e0e0e;fill-opacity:.62}.a{font-size:38px;font-weight:700;fill:#0e0e0e}.tk{font-size:23px;font-weight:700;fill:#00afec}.g{stroke:#00afec;stroke-opacity:.22;stroke-width:2}</style></head><body>
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#ffffff"/>
${grid}
<rect x="${L}" y="${T}" width="${R - L}" height="${B - T}" fill="none" stroke="#00afec" stroke-opacity=".22" stroke-width="2"/>
<text x="${L + 24}" y="${T + 66}" class="t">Brand identity design cost</text>
<line x1="${CX}" y1="${B}" x2="${CX}" y2="${T}" stroke="#0e0e0e" stroke-width="3"/>
<polyline points="${CX - 15},${T + 19} ${CX},${T} ${CX + 15},${T + 19}" fill="none" stroke="#0e0e0e" stroke-width="3"/>
<polyline points="${CX - 15},${B - 19} ${CX},${B} ${CX + 15},${B - 19}" fill="none" stroke="#0e0e0e" stroke-width="3"/>
<line x1="${L}" y1="${CY}" x2="${R}" y2="${CY}" stroke="#0e0e0e" stroke-width="3"/>
<polyline points="${L + 19},${CY - 15} ${L},${CY} ${L + 19},${CY + 15}" fill="none" stroke="#0e0e0e" stroke-width="3"/>
<polyline points="${R - 19},${CY - 15} ${R},${CY} ${R - 19},${CY + 15}" fill="none" stroke="#0e0e0e" stroke-width="3"/>
<text x="${CX + 24}" y="${T + 34}" class="a">Expensive</text>
<text x="${CX + 24}" y="${B - 10}" class="a">Affordable</text>
<text x="${L + 6}" y="${CY - 22}" class="a">Fast</text>
<text x="${R - 6}" y="${CY - 22}" text-anchor="end" class="a">Slow</text>
${ticks}
${g}
</svg></body></html>`;
const b = await chromium.launch({ channel: "chrome" });
const pg = await b.newPage({ viewport: { width: W, height: H } });
await pg.setContent(html, { waitUntil: "networkidle" }); await pg.waitForTimeout(500);
await pg.screenshot({ path: "price-vs-time-matrix.png" }); await b.close(); console.log("ok", pts.length);
