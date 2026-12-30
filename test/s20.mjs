export default async({ev,p})=>{const D=process.argv[4];
await ev(()=>{const g=__g;document.getElementById('flash').style.display='none';window.boot=sd=>{g.G.rival={seed:sd,ft:9e4,n:'a'};g.start('rival',true);while(g.G.mode!='run')g.step(.016)};boot(5);
window.adv=(f,n)=>{let k=0;while(k++<n&&!f()){g.W.v=Math.max(g.W.v,24);g.W.tu=0;if(g.G.mode!='run')break;g.step(.016)}for(let i=0;i<8;i++)g.draw();return k+' s'+(g.W.s|0)+' '+document.getElementById('call').textContent+' | '+document.getElementById('pw').textContent+' | '+g.crew().map(q=>q.m.o.n+':'+(q.n||0))};
window.give=(...a)=>{for(const i of a){const q=g.addGoat(i,'join',g.W.s+3,g.W.u+2);q.m.B.add(g.scarf(i))}}});
let i=0;const st=async(f,n=9999)=>{console.log(i,await ev(`adv(${f},${n})`));await p.screenshot({path:`${D}/${String(i++).padStart(2,'0')}.png`})};
await st('()=>__g.herd().some(q=>q.st=="pal"&&q.m.s-__g.W.s<24)');
await ev(()=>{const g=__g;boot(7);give(1,4,0);g.W.vh=11;g.W.h=.5;g.addPick('nitro',g.W.s+18,0)});
await st('()=>__g.herd().some(q=>q.car)',300);await st('()=>/caught/.test(document.getElementById("call").textContent)',300);
await ev(()=>{const g=__g;g.G.heat=1;g.burn()});await st('()=>__g.herd().some(q=>q.ob&&q.ob.s-q.m.s<5)',900);await st('()=>__g.G.odx>0',900);await st('()=>0',12);
await ev(()=>{const g=__g;g.G.od=.01;g.G.mag=10;for(let i=0;i<10;i++)g.nuts().push({s:g.W.s+12+i*3,u:i%2?5:-5,h:.85});g.nuts().sort((a,b)=>a.s-b.s);g.addPick('monster',g.W.s+30,5)});await st('()=>0',22);await st('()=>0',40);
await ev(()=>{const g=__g;give(3);g.W.v=5;g.G.nitro=0;g.G.od=0;g.W.h=0;g.W.vh=0;for(let i=0;i<300&&!/Biscuit/.test(document.getElementById('call').textContent);i++){g.G.nitro=0;g.step(.016)}for(let i=0;i<8;i++)g.step(.016);for(let i=0;i<8;i++)g.draw()});console.log(await ev(()=>[__g.W.v.toFixed(1),document.getElementById('call').textContent].join()));await p.screenshot({path:`${D}/${i++}.png`});
await ev(()=>{const g=__g;boot(9);give(0,1,3);const q=g.addGoat(4,'pal',g.W.s+4,0);q.m.B.add(g.scarf(4));q.hrt=new g.THREE.Group();g.joinGoat(q)});await st('()=>0',60);await st('()=>0',160)}
