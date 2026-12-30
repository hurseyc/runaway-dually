export default async({snap,at,ev,p})=>{const d=n=>ev(n=>{for(let i=0;i<n;i++)__g.draw()},n);
const go=async(sd,s)=>{await at(500,{clean:1,seed:sd});await ev(s=>{const g=__g;for(const o of g.objs())g.scene.remove(o.m);g.objs().length=0;g.W.s=s;g.W.u=g.W.tu=0;g.stream(s,true);for(let i=0;i<4;i++){g.G.cam0=1;g.step(.01)}},s);await d(8)};
const find=k=>ev(k=>{for(let i=0;i<34;i++){const q=__g.lot(i);if(q&&q.k==k&&q.s<2900)return q.s-(k=='tower'?45:36)}return 0},k);
await d(6);await snap('0menu');await at(500,{seed:3,clean:1});for(const k of ['barn','farm','gas'])await go(3,await find(k)||700),await snap('1'+k);await go(3,await ev(()=>__g.townOf(0).at+8));await snap('2town');
await go(3,await ev(()=>__g.townOf(1).at+20));await snap('3town');for(const q of [2,1,0]){await ev(q=>__g.setQ(q),q);await d(8);await snap('4q'+(3-q))}}
