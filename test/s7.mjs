export default async({snap,at,ev,p})=>{
const d=n=>ev(n=>{for(let i=0;i<n;i++)__g.draw()},n);
await at(170,{u:-5.2,clean:1,seed:1});await ev(()=>{const g=__g;g.objs().length=0;g.cam.position.y+=1;const V=g.V;g.cam.lookAt(g.cam.position.clone().add(V(-1.1,-.22,-1)));for(let i=0;i<8;i++){g.draw()}});await snap('a_river');
await at(300,{u:0,clean:1});await ev(()=>{const g=__g;g.G.heat=1;g.burn();for(let i=0;i<30;i++){g.W.v=48;g.step(.025);g.draw()}g.G.fl=0});await snap('b_burn');
await at(300,{u:0,clean:1,seed:1});await ev(()=>{const g=__g;const o=g.addObj('melons',g.W.s+7,.4);for(let i=0;i<13;i++){g.W.v=26;g.step(.03);g.draw()}});await snap('c_melon');
await at(420,{u:7.4,clean:1,seed:1});await ev(()=>{const g=__g;for(let i=0;i<20;i++){g.W.tu=9;g.W.u=7.5;g.W.v=34;g.step(.025);g.draw()}});await snap('d_sparks');
await at(760,{u:0,clean:1,seed:1});await ev(()=>{const g=__g;const o=g.addObj('sedan',g.W.s+16,2.2);for(let i=0;i<22;i++){g.W.v=30;g.step(.03);g.draw()}});await snap('e_near');
await ev(()=>{const g=__g;g.start('free',false);for(let i=0;i<30;i++)g.step(.03);g.draw()});await d(4);await snap('f_cine1');await ev(()=>{const g=__g;for(let i=0;i<62;i++)g.step(.03)});await d(4);await snap('g_cine2');
await ev(()=>{const g=__g;const s=(()=>{for(let i=0;i<30;i++){const q=g.lot(i);if(q&&(q.k=='barn'||q.k=='gas'))return q}})();window.q=s;g.start('free',true);for(let i=0;i<200&&g.G.mode!='run';i++)g.step(.02)});await at(500,{u:0,clean:1});await ev(()=>{const g=__g;for(let i=0;i<30;i++){const q=g.lot(i);if(q&&q.k=='barn'){g.W.s=q.s-34;g.stream(g.W.s,true);for(let i=0;i<4;i++){g.G.cam0=1;g.step(.01)}break}}});await d(8);await snap('h_barn')}
