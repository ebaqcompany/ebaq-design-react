// Renders the "Brand design - cost" XY matrix for /blog/brand-identity-cost at 2400x2000 on white.
// Symmetrical grid: the axes cross in the exact centre and the padding is equal on all four sides.
// Only published prices (no estimates). Every dot is labelled with its company name.
// Data: matrix-data.json (exported from packages.py). Run from this folder: node matrix.mjs
import { chromium } from "playwright"; import { readFileSync } from "node:fs";
const D = JSON.parse(readFileSync("matrix-data.json", "utf8"));
const W = 2400, H = 2000, PAD = 110, CX = W / 2, CY = H / 2, IN = 90; // IN = inner margin between the arrow tips and the outermost data
const lg = Math.log10;
// weeks: evenly spaced columns, 1 to 3 weeks on the fast half, 4 to 16 weeks on the slow half
const XL = (w) => w < 3.5 ? PAD + IN + (lg(w) - lg(0.85)) / (lg(3.5) - lg(0.85)) * (CX - PAD - IN - 80) : CX + 80 + (lg(w) - lg(3.5)) / (lg(17) - lg(3.5)) * (W - PAD - IN - CX - 80);
const X = XL;
// price: log scale, crossing at $12,000, the same height above and below the axis
const LO = 1400, MID = 12000, HI = MID * MID / LO; // symmetric in log space ($96,000)
const Y = (v) => CY - (lg(v) - lg(MID)) / (lg(HI) - lg(MID)) * (CY - PAD - IN);
const TICKS = [];
const k = (l) => l.replace(/ \(about .*\)/, "").replace(/ \(£.*\)/, "").replace(/(\d{1,3}),000/g, "$1k").replace(/(\d),(\d)(\d)0\b/g, (m, a, b, c) => `${a}.${b}${c === "0" ? "" : c}k`).replace(" minimum (Clutch)", " min.").replace(" a month", "/mo");
const NAMES = { "ebaq": "Ebaq Design" };
const pts = D.P.filter((p) => p.w != null).map((p) => ({ x: X(p.w), y: Y(Math.min(p.usd, HI)), kind: "pub", w: p.w, label: [NAMES[p.slug] || p.name, k(p.label)] }));
for (const p of pts) p.y0 = p.y;
for (let it = 0; it < 400; it++) for (const a of pts) for (const b of pts) {
  if (a === b) continue; const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, MIN = 135;
  if (d < MIN) { const f = (MIN - d) / 2 / d; a.x -= dx * f + (dx === 0 ? 1 : 0); b.x += dx * f; a.y -= dy * f * 0.6; b.y += dy * f * 0.6; }
}
for (const p of pts) { p.y = Math.min(Math.max(p.y, p.y0 - 45), p.y0 + 45, H - PAD - IN); const left = p.w < 3.5; p.x = left ? Math.min(Math.max(p.x, PAD + IN), CX - 60) : Math.min(Math.max(p.x, CX + 60), W - PAD - IN); }
// keep labels clear of the title, axes, arrow words, ticks and dots
const boxes = [[PAD - 10, PAD - 10, PAD + 840, PAD + 70], [CX - 6, PAD, CX + 6, H - PAD], [PAD, CY - 6, W - PAD, CY + 6],
  [CX + 14, PAD - 10, CX + 230, PAD + 44], [CX + 14, H - PAD - 44, CX + 250, H - PAD + 10], [PAD, CY - 66, PAD + 110, CY - 14], [W - PAD - 110, CY - 66, W - PAD, CY - 14]];
for (const [w] of TICKS) boxes.push([X(w) - 44, CY + 8, X(w) + 44, CY + 50]);
for (const p of pts) boxes.push([p.x - 16, p.y - 16, p.x + 16, p.y + 16]);
const inside = (a) => a[0] >= PAD && a[2] <= W - PAD && a[1] >= PAD && a[3] <= H - PAD;
const hit = (a, x) => !inside(a) || (x !== undefined && ((x < CX) !== (a[2] < CX + 1) || (x > CX) !== (a[0] > CX - 1))) || boxes.some((b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1]);
const tw = (s, px) => s.length * px * 0.53;
const labels = [];
function place(x, y, lines, cls) {
  const w = tw(lines[0], 31) + tw(lines[1], 27) + 18, h = 40, cand = [];
  for (const r of [0, 30, 60, 100, 150, 210, 280, 360]) for (const dy of [-20, -52, 12, -84, 44, -116, 76, -148, 108, -180, 140]) { cand.push([x + 26 + r, y + dy]); cand.push([x - 26 - w - r, y + dy]); }
  cand.sort((a, b) => Math.hypot(a[0] + (a[0] > x ? 0 : w) - x, a[1] + 20 - y) - Math.hypot(b[0] + (b[0] > x ? 0 : w) - x, b[1] + 20 - y));
  for (const [bx, by] of cand) { const box = [bx, by, bx + w, by + h]; if (!hit(box, x)) { boxes.push(box); labels.push({ bx, by, lines, cls, px: x, py: y, w }); return; } }
  console.log("no room for", lines[0]); const [bx, by] = cand[0]; labels.push({ bx, by, lines, cls, px: x, py: y, w });
}
for (const p of pts) place(p.x, p.y, p.label, p.kind);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/'/g, "&#39;");
let g = "";
for (const l of labels) {
  const cx = Math.max(l.bx, Math.min(l.px, l.bx + l.w)), cy = Math.max(l.by, Math.min(l.py, l.by + 40));
  if (Math.hypot(cx - l.px, cy - l.py) > 40) g += `<line x1="${l.px}" y1="${l.py}" x2="${cx}" y2="${cy}" stroke="#c8c8c8" stroke-width="2"/>`;
}
for (const p of pts) g += `<circle cx="${p.x}" cy="${p.y}" r="${p.kind === "me" ? 15 : 11}" fill="${p.kind === "me" ? "#00afec" : "#0e0e0e"}"/>`;
for (const l of labels) {
  const right = l.bx + l.w < l.px, tx = right ? l.bx + l.w : l.bx, ta = right ? "end" : "start", c1 = l.cls === "me" ? "#00afec" : "#0e0e0e";
  g += `<text x="${tx}" y="${l.by + 30}" text-anchor="${ta}"><tspan class="n" fill="${c1}">${esc(l.lines[0])}</tspan><tspan class="d" dx="10">${esc(l.lines[1])}</tspan></text>`;
}
const T = PAD, B = H - PAD, L = PAD, R = W - PAD;
const html = `<html><head><link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap" rel="stylesheet"><style>body{margin:0}text{font-family:Roboto,sans-serif}
.t{font-size:60px;font-weight:700}.n{font-size:31px;font-weight:700}.d{font-size:27px;fill:#666}.a{font-size:38px;font-weight:700;fill:#0e0e0e}.tk{font-size:24px;fill:#666}</style></head><body>
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#ffffff"/>
<text x="${L}" y="${T + 50}" class="t" fill="#00afec">Brand identity design cost</text>
<line x1="${CX}" y1="${B}" x2="${CX}" y2="${T}" stroke="#0e0e0e" stroke-width="3"/>
<polyline points="${CX - 15},${T + 19} ${CX},${T} ${CX + 15},${T + 19}" fill="none" stroke="#0e0e0e" stroke-width="3"/>
<polyline points="${CX - 15},${B - 19} ${CX},${B} ${CX + 15},${B - 19}" fill="none" stroke="#0e0e0e" stroke-width="3"/>
<text x="${CX + 24}" y="${T + 32}" class="a">Expensive</text>
<text x="${CX + 24}" y="${B - 6}" class="a">Affordable</text>
<line x1="${L}" y1="${CY}" x2="${R}" y2="${CY}" stroke="#0e0e0e" stroke-width="3"/>
<polyline points="${L + 19},${CY - 15} ${L},${CY} ${L + 19},${CY + 15}" fill="none" stroke="#0e0e0e" stroke-width="3"/>
<polyline points="${R - 19},${CY - 15} ${R},${CY} ${R - 19},${CY + 15}" fill="none" stroke="#0e0e0e" stroke-width="3"/>
<text x="${L}" y="${CY - 26}" class="a">Fast</text>
<text x="${R}" y="${CY - 26}" text-anchor="end" class="a">Slow</text>
${g}
</svg></body></html>`;
const b = await chromium.launch({ channel: "chrome" });
const pg = await b.newPage({ viewport: { width: W, height: H } });
await pg.setContent(html, { waitUntil: "networkidle" }); await pg.waitForTimeout(500);
await pg.screenshot({ path: "price-vs-time-matrix.png" }); await b.close(); console.log("ok", pts.length);
