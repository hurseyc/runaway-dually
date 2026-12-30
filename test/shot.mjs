import {createRequire} from 'module';import fs from 'fs';const require=createRequire('/opt/node-tools/');
let pw;for(const p of ['/opt/node22/lib/node_modules/playwright','/opt/node-tools/node_modules/playwright'])try{pw=require(p);break}catch(e){}
const [,,file,script,out='out',size='390x844',gq='high']=process.argv;const [w,h]=size.split('x').map(Number);
const b=await pw.chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
p.on('console',m=>{const t=m.text();if(!/GPU stall|fallback|preload/.test(t))console.log('['+m.type()+']',t.slice(0,1800))});p.on('pageerror',e=>console.log('PAGEERR',e.stack?.slice(0,900)));
const root='/root/game/test/node_modules/three/build/';const R=fs.existsSync(root)?root:process.env.HOME+'/game/test/node_modules/three/build/';
await p.route('**/*',r=>{const u=r.request().url();if(u.startsWith('http://g/'))return r.fulfill({body:fs.readFileSync(file),contentType:'text/html'});const m=/three@[\d.]+\/build\/(.+)$/.exec(u);if(m)return r.fulfill({body:fs.readFileSync(R+m[1]),contentType:'text/javascript',headers:{'access-control-allow-origin':'*'}});return r.abort()});
await p.addInitScript(gq=>{window.__TEST=1;let s=1234;Math.random=()=>{s=Math.imul(s^s>>>15,s|1)+0x6D2B79F5|0;return((s^s>>>14)>>>0)/4294967296};localStorage.setItem('runaway-dually-1',JSON.stringify({how:1,runs:9,gq}))},gq);
await p.goto('http://g/');await p.waitForFunction(()=>window.__g,null,{timeout:240000});
fs.mkdirSync(out,{recursive:true});
const snap=async n=>{await p.evaluate(()=>{__g.draw();__g.draw()});await p.screenshot({path:`${out}/${n}.png`});};
const T={p,snap,ev:(f,a)=>p.evaluate(f,a),
 /* jump to a distance and drive there for a moment */
 async at(s,o={}){await p.evaluate(([s,o])=>{const g=__g;if(o.seed!==undefined||g.G.mode!='run'){g.start('free',true);for(let i=0;i<400&&g.G.mode!='run';i++)g.step(.02)}g.G.ns=Math.max(g.G.ns,s-10);g.W.s=s;g.W.u=o.u??0;g.W.tu=o.u??0;g.W.v=o.v??30;g.W.h=0;g.W.vh=0;g.G.dist=s;g.stream(s,true);g.G.cam0=1;g.G.shake=0;for(let i=0;i<(o.n??14);i++){if(i<9)g.G.cam0=1;g.W.v=o.v??30;g.step(.03)}g.G.fl=0;for(const i of ["call","tip","pops"])document.getElementById(i).style.display="none";if(o.clean)document.getElementById("hud").style.opacity=0},[s,o]);}};
await (await import(script)).default(T);await b.close();
