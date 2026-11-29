// Grabs American Eagle's header logo (the eagle mark) from ae.com, resolving computed fills.
import { chromium } from "playwright"; import { writeFileSync } from "node:fs";
const b = await chromium.launch({ channel: "chrome" });
const p = await (await b.newContext({ userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36", viewport:{width:1440,height:900} })).newPage();
await p.goto("https://www.ae.com/us/en", { waitUntil: "domcontentloaded", timeout: 45000 }); await p.waitForTimeout(5000);
const r = await p.evaluate(() => {
  const out = [];
  for (const el of document.querySelectorAll('header svg, [class*="logo" i] svg, a[href="/"] svg, a[href*="/us/en"] svg, img[alt*="american eagle" i], img[src*="logo" i]')) {
    const rc = el.getBoundingClientRect(); if (rc.width < 20 || rc.top > 300) continue;
    if (el.tagName.toLowerCase()==='svg') { const c = el.cloneNode(true); [el,...el.querySelectorAll('*')].forEach((n,i)=>{const d=[c,...c.querySelectorAll('*')][i]; const cs=getComputedStyle(n); if(n.tagName!=='svg'){ if(cs.fill&&cs.fill!=='none') d.setAttribute('fill',cs.fill);} });
      if(!c.getAttribute('viewBox')) c.setAttribute('viewBox',`0 0 ${rc.width} ${rc.height}`); c.setAttribute('xmlns','http://www.w3.org/2000/svg'); out.push({k:'svg',w:rc.width,h:rc.height,d:c.outerHTML}); }
    else out.push({k:'img',w:rc.width,h:rc.height,d:el.currentSrc||el.src});
  }
  return out;
});
r.forEach((x,i)=>{ console.log(i,x.k,Math.round(x.w)+'x'+Math.round(x.h), x.k==='img'?x.d:x.d.length); if(x.k==='svg') writeFileSync(`rejects/ae-${i}.svg`, x.d); });
await p.screenshot({path:"rejects/ae-header.png", clip:{x:0,y:0,width:1440,height:200}});
await b.close();
