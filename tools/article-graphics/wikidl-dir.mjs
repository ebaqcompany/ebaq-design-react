// Downloads Wikipedia/Commons files through Special:FilePath with a real browser (avoids API rate limits).
// Usage: node wikidl-dir.mjs <dir>  — reads <dir>/chosen.txt ("slug File_name.ext"), skips slugs already in <dir>/logos.
import { chromium } from "playwright"; import { writeFileSync, readFileSync, readdirSync } from "node:fs";
const dir=process.argv[2]; const have=new Set(readdirSync(dir+'/logos').map(f=>f.replace(/\.[^.]+$/,'')));
const b=await chromium.launch({channel:"chrome"}); const p=await b.newPage();
for(const line of readFileSync(dir+'/chosen.txt','utf8').trim().split('\n')){ const [slug,...rest]=line.split(' '); const name=rest.join(' '); if(have.has(slug)) continue;
  try{ const r=await p.goto('https://en.wikipedia.org/wiki/Special:FilePath/'+encodeURIComponent(name)); const ct=r.headers()['content-type']||''; const ext=ct.includes('svg')?'svg':ct.includes('png')?'png':ct.includes('jpeg')?'jpg':'bin';
    if(r.status()===200 && ext!=='bin'){ writeFileSync(`${dir}/logos/${slug}.${ext}`,await r.body()); console.log('ok',slug,ext);} else console.log('FAIL',slug,r.status(),ct); }catch(e){console.log('ERR',slug,e.message.slice(0,80))}
  await p.waitForTimeout(2000); }
await b.close();
