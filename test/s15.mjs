export default async({ev,p})=>{const D=process.argv[4];let i=0;
await ev(()=>{const g=__g;document.getElementById('flash').style.display='none';g.G.rival={seed:5,ft:9e4,n:'a'};g.start('rival',false)});
for(const q of (process.env.Q||"-6.6,-5.1,-4.2,-3.1,-1.6,-1.45,-1.0,2.25,2.6,2.8").split(",")){await ev(q=>{const g=__g;let n=0;while(g.G.q<q&&n++<2000)g.step(.016);for(let i=0;i<8;i++)g.draw()},+q);await p.screenshot({path:`${D}/${String(i++).padStart(2,'0')}.png`})}
await ev(()=>{const g=__g;for(let i=0;i<14;i++)g.step(.016);for(let i=0;i<8;i++)g.draw()});await p.screenshot({path:`${D}/${i++}.png`});
await ev(()=>{const g=__g;for(let i=0;i<20;i++)g.step(.016);for(let i=0;i<8;i++)g.draw()});await p.screenshot({path:`${D}/${i++}.png`})}
