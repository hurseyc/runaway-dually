export default async({ev,p})=>{const D=process.argv[4];let i=0;
await ev(()=>{const g=__g;document.getElementById('flash').style.display='none';g.G.rival={seed:5,ft:9e4,n:'a'};g.start('rival',false);while(!g.G.rel)g.step(.016)});
for(const q of (process.env.Q||".3,.7,1.0,1.2,1.3,1.4,1.45,1.49,1.55,1.8").split(",")){console.log(q,await ev(q=>{const g=__g;let n=0;while(g.G.relT<q&&n++<2000)g.step(.008);for(let i=0;i<8;i++)g.draw();return [g.W.s.toFixed(1),g.W.h.toFixed(1),g.G.ts.toFixed(2)].join()},+q));await p.screenshot({path:`${D}/${String(i++).padStart(2,'0')}.png`})}
for(const n of [6,40]){await ev(n=>{const g=__g;for(let i=0;i<n;i++)g.step(.016);for(let i=0;i<8;i++)g.draw()},n);await p.screenshot({path:`${D}/${i++}.png`})}}
