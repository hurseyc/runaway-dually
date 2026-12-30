export default async({ev,p,snap})=>{const D=process.argv[4];
await ev(()=>{const g=__g;document.getElementById('flash').style.display='none';g.G.rival={seed:5,ft:9e4,n:'a'};g.start('rival',true);while(g.G.mode!='run')g.step(.016);
window.go=(f,n=9999)=>{let k=0;while(k++<n&&!f()){g.W.v=Math.max(g.W.v,24);const q=g.herd().find(q=>q.st=='pal'&&q.m.s>g.W.s);g.W.tu=q&&q.m.s-g.W.s<45?Math.max(-6,Math.min(7.4,q.m.u*.92)):0;if(g.G.mode!='run')break;g.step(.016)}for(let i=0;i<8;i++)g.draw();return [k,g.W.s|0,g.G.gc,g.G.stm.toFixed(1),g.G.mode,g.herd().map(q=>q.st+q.m.s?.toFixed?.(0)).join()].join(' ')}});
const X=0,st=async(n,f,k)=>{console.log(n,await ev(`go(${f},${k||9999})`));await p.screenshot({path:`${D}/${n}.png`})};
await ev(()=>{window.go2=(n)=>{const g=__g;const a=g.G.got;for(let i=0;i<n;i++){g.W.v=Math.max(g.W.v,24);g.W.tu=0;g.step(.016)}for(let i=0;i<8;i++)g.draw();return [g.W.s|0,'nuts '+(g.G.got-a),g.herd().map(q=>q.st+' '+(q.n||0)).join()].join(' ')}});
await st('0','()=>__g.G.gc>0');for(let k=1;k<6;k++){console.log(k,await ev('go2('+[30,50,70,60,60][k-1]+')'));await p.screenshot({path:`${D}/${k}.png`})}
await st('6','()=>__g.G.gc>2');for(let k=7;k<11;k++){console.log(k,await ev('go2(35)'));await p.screenshot({path:`${D}/${k}.png`})}
await ev(()=>{const g=__g;g.G.heat=1;g.step(.016);g.draw()});await p.waitForTimeout(500);await p.screenshot({path:`${D}/91.png`})}
