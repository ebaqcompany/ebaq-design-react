// Screenshots a site's header logo element at 4x (for logos drawn with sprites, fonts or masks).
// Usage: node elshot.mjs <outdir> <slug> <url> <css selector> [...]
import { chromium } from "playwright";
const [outdir, ...rest] = process.argv.slice(2);
const b = await chromium.launch({ channel: "chrome" });
const ctx = await b.newContext({ deviceScaleFactor: 4, viewport: { width: 1440, height: 900 }, userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36" });
for (let i = 0; i < rest.length; i += 3) { const [slug, url, sel] = rest.slice(i, i+3); const p = await ctx.newPage();
  try { await p.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 }); await p.waitForTimeout(4000);
    const el = p.locator(sel).first(); const bb = await el.boundingBox(); console.log(slug, bb && Math.round(bb.width)+'x'+Math.round(bb.height));
    await el.screenshot({ path: `${outdir}/${slug}.png` }); } catch (e) { console.log('ERR', slug, e.message.slice(0,100)); }
  await p.close(); }
await b.close();
