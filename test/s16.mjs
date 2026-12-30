export default async({ev,p,snap})=>{const D=process.argv[4];
await ev(()=>{const g=__g;document.getElementById('flash').style.display='none';g.G.rival={seed:5,ft:9e4,n:'a'};g.start('rival',true);while(g.G.mode!='run')g.step(.016);
window.go=(f,n=9999)=>{let k=0;while(k++<n&&!f()){g.W.v=Math.max(g.W.v,24);const q=g.herd().find(q=>q.st=='pal'&&q.m.s>g.W.s);g.W.tu=q&&q.m.s-g.W.s<45?Math.max(-6,Math.min(7.4,q.m.u*.92)):0;if(g.G.mode!='run')break;g.step(.016)}for(let i=0;i<8;i++)g.draw();return [k,g.W.s|0,g.G.gc,g.G.stm.toFixed(1),g.G.mode,g.herd().map(q=>q.st+q.m.s?.toFixed?.(0)).join()].join(' ')}});
const st=async(n,f,k)=>{console.log(n,await ev(`go(${f},${k||9999})`));await p.screenshot({path:`${D}/${n}.png`})};
await st('0','()=>__g.herd().some(q=>q.st=="pal"&&q.m.s-__g.W.s<38)');await st('1','()=>__g.G.gc>0');await st('2','()=>0',35);
await st('3','()=>__g.herd().some(q=>q.st=="deco"&&q.m.s-__g.W.s<16&&q.m.s-__g.W.s>9)');
await st("2b","()=>__g.herd().some(q=>q.st==\"sign\"&&q.s-__g.W.s<18)");await st('4','()=>__g.G.gc>1');await st('5','()=>__g.G.gc>2');await st('6','()=>__g.G.stm>0');await st('7','()=>0',50);await st('8','()=>0',120);await st('9','()=>__g.G.stm<=0');await st('99','()=>0',60)}
