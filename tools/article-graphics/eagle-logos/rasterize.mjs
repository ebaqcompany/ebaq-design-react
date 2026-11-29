// Rasterizes every logo SVG with its longest side at 2000px on transparent, then trim.py crops to the visible ink.
import { chromium } from "playwright"; import { readFileSync, readdirSync } from "node:fs";
const b=await chromium.launch({channel:"chrome"}); const p=await b.newPage({viewport:{width:2200,height:2200}});
for (const f of readdirSync("logos").filter(f=>f.endsWith(".svg"))) {
  const svg=readFileSync("logos/"+f,"utf8");
  await p.setContent(`<html><body style="margin:0;background:transparent"><img id=i src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}"></body></html>`);
  await p.waitForFunction(()=>document.getElementById('i').complete);
  await p.evaluate(()=>{const i=document.getElementById('i');const r=i.naturalWidth/i.naturalHeight; if(r>=1){i.style.width='2000px'}else{i.style.height='2000px'}});
  await p.waitForTimeout(150);
  await p.locator('#i').screenshot({path:"logos-up/"+f.replace('.svg','.png'),omitBackground:true});
}
await b.close();
