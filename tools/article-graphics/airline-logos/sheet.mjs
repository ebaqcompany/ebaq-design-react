// Contact sheet of every airline logo on white, to spot white, partial or outdated logos.
import { chromium } from "playwright";
import { readFileSync, readdirSync } from "node:fs";
const dir = process.argv[2]||"logos", outp = process.argv[3];
const order = readFileSync("airlines.txt","utf8").trim().split("\n").map(l=>l.split("|"));
const files = readdirSync(dir);
const cells = order.map(([s,name],i)=>{ const f=files.find(x=>x.startsWith(s+".")); if(!f) return `<div class=c><b>${i+1} ${name}</b><i>MISSING</i></div>`;
  const mime=f.endsWith("svg")?"image/svg+xml":"image/png"; return `<div class=c><b>${i+1} ${name}</b><img src="data:${mime};base64,${readFileSync(dir+"/"+f).toString("base64")}"></div>`;}).join("");
const b = await chromium.launch({ channel: "chrome" }); const p = await b.newPage({viewport:{width:1500,height:900}});
await p.setContent(`<style>body{margin:0;display:grid;grid-template-columns:repeat(6,1fr);background:#fff}.c{height:140px;border:1px solid #ccc;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;font:12px sans-serif}img{max-width:210px;max-height:80px}</style>${cells}`);
await p.screenshot({path:outp,fullPage:true}); await b.close();
