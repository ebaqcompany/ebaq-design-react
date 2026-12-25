import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const code=html.match(/<!-- Google Analytics[\s\S]*?<script>([\s\S]*?)<\/script>/)?.[1];
const simulate=(url,referrer='',navigator={})=>{
 const scripts=[],window={};
 runInNewContext(code,{window,location:new URL(url),URL,navigator,document:{referrer,createElement:()=>({}),head:{appendChild:script=>scripts.push(script)}}});
 return {scripts,commands:(window.dataLayer||[]).map(x=>Array.from(x))};
};
test('restores exactly one async GA4 tag and initial configured view for historical .com stream',()=>{
 assert.ok(code);
 const {scripts,commands}=simulate('https://www.ebaqdesign.com/blog/example?brief=private#fragment','https://example.org/path?email=redacted');
 assert.equal(scripts.length,1);assert.equal(scripts[0].async,true);assert.equal(scripts[0].src,'https://www.googletagmanager.com/gtag/js?id=G-XHZN8PV43B');
 assert.equal(commands.length,2);assert.equal(commands[0][0],'js');
 assert.deepEqual(JSON.parse(JSON.stringify(commands[1])),['config','G-XHZN8PV43B',{page_location:'https://www.ebaqdesign.com/blog/example',page_referrer:'https://example.org'}]);
 assert.equal(html.includes('G-PP6620RJY1'),false);
 assert.equal(simulate('https://ebaqdesign.com/').scripts.length,1);
});
test('does not initialize analytics on preview/local hosts or browser privacy opt-out',()=>{
 for(const url of ['http://localhost:5173/','https://ebaq-design-react.vercel.app/','https://ebaq.design/','http://www.ebaqdesign.com/']){
  assert.deepEqual(simulate(url),{scripts:[],commands:[]});
 }
 assert.deepEqual(simulate('https://www.ebaqdesign.com/','',{globalPrivacyControl:true}),{scripts:[],commands:[]});
 assert.deepEqual(simulate('https://www.ebaqdesign.com/','',{doNotTrack:'1'}),{scripts:[],commands:[]});
});
