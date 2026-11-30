// Lays out the interactive "Brand identity design cost" chart for /blog/brand-identity-cost.
// Reads chart-points.json (one point per company, from packages.py) and writes src/data/brandIdentityCostChart.json
// with every dot's position and a label position for each name that fits without overlapping.
// Run from this folder: node gen-chart.mjs
import { readFileSync, writeFileSync } from "node:fs";
const P = JSON.parse(readFileSync("chart-points.json", "utf8"));
const W = 960, H = 1300;
const PL = 96, PR = 930, PT = 250, PB = 1200; // plot area
const BAND = 168; // $100k+ band above the $100k line
const X = (w) => PL + (Math.min(w, 20) / 20) * (PR - PL);
const MID = PT + BAND + (PB - PT - BAND) / 2; // $10k line
const Y = (v) => v <= 10000 ? PB - (v / 10000) * (PB - MID) : MID - ((Math.min(v, 100000) - 10000) / 90000) * (MID - PT - BAND);
const pts = [];
const inBand = (p) => p.est || p.usd > 100000 || (p.usd === 100000 && /\+/.test(p.price));
// $100k+ band: two columns; the long Chermayeff & Geismar & Haviv name goes in the left column
const ORDER = ["Motto", "Koto", "Chermayeff & Geismar & Haviv", "Ragged Edge", "Pentagram", "Red Antler", "Landor", "COLLINS", "Wolff Olins"];
const band = P.filter(inBand).sort((a, b) => ORDER.indexOf(a.name) - ORDER.indexOf(b.name));
band.forEach((p, i) => { const x = X(10.6 + (i % 2) * 5.2), y = PT + 20 + Math.floor(i / 2) * 30; pts.push({ ...p, x, y, fixed: true, label: { x: x + 11, y: y + 4.5, anchor: "start" } }); });
for (const p of P) if (!inBand(p)) pts.push({ ...p, x: X(p.weeks), y: Y(p.usd) });
// nudge dots that would sit on top of each other
for (let it = 0; it < 200; it++) for (const a of pts) for (const b of pts) { if (a === b || a.fixed || b.fixed) continue; const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1; if (d < 16) { const f = (16 - d) / 2 / d; a.x -= dx * f + (dx === 0 ? 0.3 : 0); b.x += dx * f; a.y -= dy * f; b.y += dy * f; } }
const FS = 13, tw = (s) => s.length * FS * 0.56 + 4;
const boxes = [[X(10) - 2, PT, X(10) + 2, PB], [PL, MID - 2, PR, MID + 2], [PL + 8, PB - 30, PL + 170, PB - 6]];
for (const p of pts) boxes.push([p.x - 8, p.y - 8, p.x + 8, p.y + 8]);
const inside = (b) => b[0] >= PL + 4 && b[2] <= PR - 4 && b[1] >= PT + 2 && b[3] <= PB - 2;
const free = (b) => !boxes.some((q) => b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1]);
for (const p of pts) if (p.fixed) boxes.push([p.label.x, p.y - 8, p.label.x + tw(p.name), p.y + 8]);
for (const p of [...pts].filter((q) => !q.fixed).sort((a, b) => a.y - b.y)) {
  const w = tw(p.name), h = 16, cand = [];
  for (const r of [0, 6, 14, 26, 40, 60, 85, 110, 140, 170]) for (const dy of [0, -9, 9, -18, 18, -28, 28, -40, 40, -54, 54, -70, 70, -90, 90]) { cand.push([p.x + 11 + r, p.y - 8 + dy, "start"]); cand.push([p.x - 11 - r - w, p.y - 8 + dy, "end"]); }
  for (const [bx, by, a] of cand) { const b = [bx, by, bx + w, by + h]; if (inside(b) && free(b)) { boxes.push(b); p.label = { x: a === "start" ? bx : bx + w, y: by + 12, anchor: a, lx: a === "start" ? bx - 2 : bx + w + 2, ly: by + 8, leader: Math.hypot((a === "start" ? bx : bx + w) - p.x, by + 8 - p.y) > 22 }; break; } }
}
const out = { width: W, height: H, plot: { left: PL, right: PR, top: PT, bottom: PB, mid: MID, band: PT + BAND, x10: X(10) },
  xTicks: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20].map((w) => ({ x: X(w), label: String(w) })),
  yTicks: [0, 2000, 4000, 6000, 8000, 10000, 30000, 50000, 70000, 100000].map((v) => ({ y: Y(v), label: v === 0 ? "$0" : `$${v / 1000}k` })),
  yGrid: [1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 20000, 30000, 40000, 50000, 60000, 70000, 80000, 90000].map(Y), xGrid: Array.from({ length: 19 }, (_, i) => X(i + 1)),
  points: pts.map((p) => ({ name: p.name, package: p.package, price: p.price, time: p.time, group: p.group, est: p.est, url: p.url, basis: p.basis, x: +p.x.toFixed(1), y: +p.y.toFixed(1), label: p.label ? { x: +p.label.x.toFixed(1), y: +p.label.y.toFixed(1), anchor: p.label.anchor, leader: p.label.leader ? [+p.label.lx.toFixed(1), +p.label.ly.toFixed(1)] : null } : null })) };
writeFileSync("../../../src/data/brandIdentityCostChart.json", JSON.stringify(out));
console.log("points", pts.length, "labelled", pts.filter((p) => p.label).length, "unlabelled", pts.filter((p) => !p.label).map((p) => p.name).join(", "));
