// Rasterizes <dir>/logos/*.svg to <dir>/logos-up/*.png with the longest side at 2000px on transparent; copies rasters as-is.
import { chromium } from "playwright"; import { readFileSync, readdirSync, mkdirSync, copyFileSync } from "node:fs";
const dir=process.argv[2]; mkdirSync(dir+'/logos-up',{recursive:true});
const b=await chromium.launch({channel:"chrome"}); const p=await b.newPage({viewport:{width:2200,height:2200}});
for (const f of readdirSync(dir+"/logos")) { const slug=f.replace(/\.[^.]+$/,'');
  if (!f.endsWith('.svg')) { copyFileSync(`${dir}/logos/${f}`, `${dir}/logos-up/${slug}.src.${f.split('.').pop()}`); continue; }
  const svg=readFileSync(`${dir}/logos/${f}`,"utf8");
  await p.setContent(`<html><body style="margin:0;background:transparent"><img id=i src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}"></body></html>`);
  await p.waitForFunction(()=>document.getElementById('i').complete);
  await p.evaluate(()=>{const i=document.getElementById('i');const r=(i.naturalWidth||300)/(i.naturalHeight||100); if(r>=1){i.style.width='2000px'}else{i.style.height='2000px'}});
  await p.waitForTimeout(120); await p.locator('#i').screenshot({path:`${dir}/logos-up/${slug}.png`,omitBackground:true});
}
await b.close();
