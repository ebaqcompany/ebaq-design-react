// Visits each provider site from the research sheet and saves the visible text of the home page
// plus up to 5 pricing/package/service pages, with every line that mentions a price.
import { chromium } from "playwright"; import { readFileSync, writeFileSync } from "node:fs";
const sites = readFileSync(process.env.LIST || "crawl/providers.txt", "utf8").trim().split("\n").map(l => l.split(" "));
const only = process.argv.slice(2);
const KEY = /pric|package|service|sprint|identity|brand|offer|plans|work-with|start|rates|invest|cost/i;
const MONEY = /([$€£]\s?\d[\d,.]*\s?[kK]?|\d[\d,.]*\s?(USD|EUR|GBP|usd|eur|gbp))/;
const b = await chromium.launch({ channel: "chrome" });
const out = {};
async function grab(ctx, url) {
  const p = await ctx.newPage();
  try {
    await p.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
    await p.waitForTimeout(2500);
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 900) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } });
    const text = await p.evaluate(() => document.body.innerText);
    const links = await p.evaluate(() => [...document.querySelectorAll("a[href]")].map(a => [a.href, a.innerText.trim().slice(0, 60)]));
    return { text, links };
  } catch (e) { return { text: "", links: [], err: e.message.slice(0, 80) }; } finally { await p.close(); }
}
async function site([dom, url]) {
  const ctx = await b.newContext({ userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36" });
  const pages = {};
  const home = new URL(url).origin + "/";
  for (const u of [...new Set([url, home])]) pages[u] = await grab(ctx, u);
  const cand = new Set();
  for (const { links } of Object.values(pages)) for (const [h, t] of links || []) {
    try { const U = new URL(h); if (U.hostname.replace("www.", "") === new URL(url).hostname.replace("www.", "") && (KEY.test(U.pathname) || KEY.test(t)) && !pages[U.origin + U.pathname]) cand.add(U.origin + U.pathname); } catch {}
  }
  for (const u of [...cand].slice(0, 5)) pages[u] = await grab(ctx, u);
  await ctx.close();
  const res = {};
  for (const [u, { text, err }] of Object.entries(pages)) {
    const lines = text.split("\n").map(s => s.trim()).filter(Boolean);
    const hits = []; lines.forEach((l, i) => { if (MONEY.test(l)) hits.push(lines.slice(Math.max(0, i - 3), i + 3).join(" ⏐ ").slice(0, 400)); });
    res[u] = { err, hits: [...new Set(hits)].slice(0, 25), weeks: lines.filter(l => /\b\d+\s?(-|to|–)?\s?\d*\s?(week|wk|day|month)s?\b/i.test(l)).slice(0, 8) };
  }
  out[dom] = res; console.log(dom, Object.keys(res).length, Object.values(res).reduce((a, r) => a + r.hits.length, 0));
}
const queue = sites.filter(s => !only.length || only.includes(s[0]));
await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) await site(queue.shift()); }));
writeFileSync(process.env.OUT || (only.length ? "crawl/extra.json" : "crawl/results.json"), JSON.stringify(out, null, 1));
await b.close();
