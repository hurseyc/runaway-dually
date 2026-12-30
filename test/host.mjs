/* checks the parts that depend on where the game is hosted: challenge link and picture download */
import {createRequire} from 'module';import fs from 'fs';const require=createRequire('/opt/node-tools/');const pw=require('playwright');
const b=await pw.chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const c=await b.newContext({viewport:{width:240,height:480},acceptDownloads:true,permissions:['clipboard-read','clipboard-write']});const p=await c.newPage();let err=0;p.on('pageerror',e=>{err++;console.log('PAGEERR',e.message)});
const H='https://hurseyc.github.io/runaway-dually/';
await p.route('**/*',r=>{const u=r.request().url();if(u.startsWith(H))return r.fulfill({body:fs.readFileSync('../index.html'),contentType:'text/html'});const m=/three@[\d.]+\/build\/(.+)$/.exec(u);if(m)return r.fulfill({body:fs.readFileSync('node_modules/three/build/'+m[1]),contentType:'text/javascript',headers:{'access-control-allow-origin':'*'}});return r.abort()});
await p.addInitScript(()=>{window.__TEST=1;localStorage.setItem('runaway-dually-1',JSON.stringify({how:1,runs:9,gq:'low'}))});
await p.goto(H);await p.waitForSelector('#title:not([hidden])',{timeout:50000});
await p.evaluate(()=>{const g=__g;g.start('free',true);for(let i=0;i<400&&g.G.mode!='run';i++)g.step(.02)});
await p.tap?.('#pause').catch(()=>{});await p.evaluate(()=>{document.getElementById('pause').click();document.getElementById('quit').click()});
await p.waitForSelector('#over:not([hidden])',{timeout:20000});await p.evaluate(()=>document.getElementById('shB').click());await p.waitForSelector('#share:not([hidden])');
await p.evaluate(()=>document.getElementById('copy').click());await p.waitForTimeout(800);console.log('link:',await p.evaluate(()=>navigator.clipboard.readText()));
const [d]=await Promise.all([p.waitForEvent('download',{timeout:15000}),p.evaluate(()=>document.getElementById('save').click())]);console.log('picture:',d.suggestedFilename(),fs.statSync(await d.path()).size,'bytes, errors',err);
await b.close();
