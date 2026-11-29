// Contact sheet of <dir>/logos-up in list.txt order on white with a grey border, for checking.
import { chromium } from "playwright"; import { readFileSync, readdirSync } from "node:fs";
const [dir,out]=process.argv.slice(2); const files=readdirSync(dir+'/logos-up');
const cells=readFileSync(dir+'/list.txt','utf8').trim().split('\n').map(l=>l.split('|')).map(([s,n],i)=>{const f=files.find(x=>x===s+'.png'); return f?`<div class=c><b>${i+1} ${n}</b><img src="data:image/png;base64,${readFileSync(dir+'/logos-up/'+f).toString('base64')}"></div>`:`<div class=c><b>${i+1} ${n}</b><i>MISSING</i></div>`}).join('');
const b=await chromium.launch({channel:"chrome"}); const p=await b.newPage({viewport:{width:1500,height:900}});
await p.setContent(`<style>body{margin:0;display:grid;grid-template-columns:repeat(6,1fr);background:#fff}.c{height:140px;border:1px solid #ccc;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;font:12px sans-serif}img{max-width:210px;max-height:80px}</style>${cells}`);
await p.screenshot({path:out,fullPage:true}); await b.close();
