// Grabs the header logo from a company homepage: inline <svg> (computed fills resolved) or the <img> source.
// Usage: node grab-site.mjs <outdir> <slug> <url> [<slug> <url> ...]
import { chromium } from "playwright"; import { writeFileSync } from "node:fs";
const [outdir, ...rest] = process.argv.slice(2);
const b = await chromium.launch({ channel: "chrome" });
const ctx = await b.newContext({ userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36", viewport: { width: 1440, height: 900 } });
for (let i = 0; i < rest.length; i += 2) {
  const [slug, url] = [rest[i], rest[i+1]]; const p = await ctx.newPage();
  try {
    await p.goto(url, { waitUntil: "domcontentloaded", timeout: 40000 }); await p.waitForTimeout(4000);
    const f = await p.evaluate(() => {
      const sels = ['header a[href="/"] svg','a[href="/"] svg','[class*="logo" i] svg','svg[class*="logo" i]','header svg','header a[href="/"] img','a[href="/"] img','img[alt*="logo" i]','img[src*="logo" i]','[class*="logo" i] img','header img'];
      const big = (el) => { const r = el.getBoundingClientRect(); return r.width >= 40 && r.height >= 10 && r.top < 260; };
      for (const s of sels) for (const el of document.querySelectorAll(s)) { if (!big(el)) continue;
        if (el.tagName.toLowerCase() === 'svg') { const c = el.cloneNode(true); const src=[el,...el.querySelectorAll('*')], dst=[c,...c.querySelectorAll('*')];
          src.forEach((n,k)=>{const cs=getComputedStyle(n); if(n.tagName!=='svg'){ if(cs.fill&&cs.fill!=='none') dst[k].setAttribute('fill',cs.fill); if(cs.stroke&&cs.stroke!=='none') dst[k].setAttribute('stroke',cs.stroke);} });
          const r = el.getBoundingClientRect(); if (!c.getAttribute('viewBox')) c.setAttribute('viewBox',`0 0 ${r.width} ${r.height}`); c.setAttribute('xmlns','http://www.w3.org/2000/svg');
          return { kind:'svg', data:c.outerHTML, w:r.width, h:r.height }; }
        return { kind:'img', data: el.currentSrc || el.src }; }
      return null; });
    if (!f) { console.log('NONE', slug); continue; }
    if (f.kind === 'svg') { writeFileSync(`${outdir}/${slug}.svg`, f.data); console.log('SVG', slug, Math.round(f.w)+'x'+Math.round(f.h)); }
    else { const res = await ctx.request.get(f.data); const ct = res.headers()['content-type']||''; const ext = ct.includes('svg')||f.data.endsWith('.svg') ? 'svg' : (ct.split('/')[1]||'png').split(';')[0];
      writeFileSync(`${outdir}/${slug}.${ext}`, await res.body()); console.log('IMG', slug, ext, f.data.slice(0,100)); }
  } catch (e) { console.log('ERR', slug, e.message.slice(0,80)); }
  await p.close();
}
await b.close();
