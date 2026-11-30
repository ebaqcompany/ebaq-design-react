// Screenshots each provider's published price (viewport centred on the price text) for the article.
import { chromium } from "playwright";
const S = [
 ["lander-studio-pricing","https://lander.studio/","$2000"],
 ["brand-purist-pricing","https://brandpurist.com/brand-sprints/","2,250"],
 ["demibold-pricing","https://demibold.framer.website/","$3,500"],
 ["spellbrand-pricing","https://spellbrand.com/startup-brand-package","$4,900"],
 ["jeroen-van-eerden-pricing","https://www.jeroenvaneerden.nl/","5.000"],
 ["jessica-jones-pricing","https://www.jessicajonesdesign.com/brand-identity-design/brand-identity-pricing/","$17,000"],
 ["uppermost-pricing","https://www.uppermostdesign.co/brand-design","15K"],
 ["outerbloc-pricing","https://www.outerbloc.com/","$15k"],
 ["contrast-pricing","https://www.contrast.studio/pricing","$10k"],
 ["the-branx-pricing","https://thebranx.com/services/brand-identity","$22.7k"],
 ["proof-of-work-pricing","https://proofofwork.studio/brand-sprint","$25,000"],
 ["off-menu-pricing","https://www.offmenu.design/pricing","$25,000"],
 ["brand-sprints-pricing","https://www.brand-sprints.com/","$25k"],
 ["focus-lab-pricing","https://www.focuslab.agency/services","$15,000/mo"],
];
const b = await chromium.launch({ channel: "chrome" });
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36" });
for (const [name, url, txt] of S) { const p = await ctx.newPage(); try {
  await p.goto(url, { waitUntil: "load", timeout: 45000 }); await p.waitForTimeout(3500);
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 150)); } window.scrollTo(0, 0); });
  const ok = await p.evaluate((t) => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { if (n.textContent.includes(t) && n.parentElement.offsetParent !== null) { n.parentElement.scrollIntoView({ block: "center" }); return true; } } return false; }, txt);
  await p.waitForTimeout(1500);
  // hide cookie banners and fixed overlays at the bottom
  await p.addStyleTag({ content: "[id*=cookie],[class*=cookie],[class*=Cookie],[id*=consent],[class*=consent]{display:none!important}" });
  await p.screenshot({ path: `shots/${name}.png` }); console.log(name, ok ? "ok" : "PRICE NOT FOUND");
} catch (e) { console.log(name, "ERR", e.message.slice(0, 60)); } finally { await p.close(); } }
await b.close();
