export default async({snap,at,ev,p})=>{const D=process.argv[4];
const show=()=>ev(()=>{for(const i of ["call","tip","pops"])document.getElementById(i).style.display="";});
const scene=async(n,s,seed,f)=>{await at(s,{seed,v:34});await show();await ev(f);await ev(()=>{for(let i=0;i<14;i++)__g.step(.016)});await snap(n);
 console.log(n,await ev(()=>JSON.stringify(['call','tip','combo','pw','goal','burn','buy'].map(i=>{const e=document.getElementById(i),r=e.getBoundingClientRect();return[i,e.textContent.slice(0,30),r.left|0,r.top|0,r.right|0,r.bottom|0]}))))};
await scene('0',1100,5,()=>{const g=__g;g.G.air=1;g.W.h=.3;g.W.vh=-9;g.W.air=2.8;g.G.pts=28390;g.G.mon=7;g.G.mag=5});
await scene('1',500,3,()=>{const g=__g;let k=0;for(const o of g.objs())if(o.d&&o.d.car&&k++<3)g.smash(o,20);g.G.heat=.9});
await scene('2',2050,7,()=>{const g=__g;g.G.heat=1;document.getElementById('burn').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));document.getElementById('burn').click();});
await scene('3',0,1,()=>{});}
