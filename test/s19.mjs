export default async({snap,at,ev,p})=>{await at(500,{clean:1,seed:3});
await ev(()=>{const g=__g;for(const o of g.objs())g.scene.remove(o.m);g.objs().length=0;g.nuts().length=0;g.W.visible=false;g.G.gNext=1e9;window.gs=[0,1,3,4].map((i,k)=>{const m=g.makeGoat(i);g.scene.add(m);m.B.add(g.scarf(i));m.s=g.W.s+12;m.u=[-2.6,-1,.3,2.1][k];m.ry=Math.PI+[-.5,.2,.1,.35][k];m.bl=9;g.stepGoat(m,.01);return m});
 window.view=(s,u,h,s2,u2,h2,fov)=>{const f={P:g.V(),F:g.V(),R:g.V(),U:g.V()},w=(s,u,h,o)=>{g.Path.at(s,f);return o.copy(f.P).addScaledVector(f.R,u).addScaledVector(f.U,h)};w(s,u,h,g.cam.position);g.cam.up.copy(f.U);const l=w(s2,u2,h2,g.V());g.cam.fov=fov;g.cam.updateProjectionMatrix();g.cam.lookAt(l);for(let i=0;i<8;i++)g.draw()}});
const show=async(n,f)=>{await ev(f);await snap(n)};
await show('0',()=>{const s=__g.W.s;__g.nuts().length=0;__g.step(.001);view(s+5,-.2,1.6,s+12,-.2,1,38)});
await show('1',()=>{const s=__g.W.s;__g.nuts().length=0;__g.step(.001);view(s+8.4,1.5,1.7,s+11.3,1.95,1.45,34)});
await show('2',()=>{const s=__g.W.s;gs.forEach((m,i)=>{m.ry=.25;m.run=2;m.bl=9;__g.stepGoat(m,.1)});view(s+5.5,-.2,2.2,s+12,-.2,1,40)});
await show('3',()=>{const s=__g.W.s;gs.forEach((m,i)=>{m.ry=1.4;m.bl=9;__g.stepGoat(m,.05)});view(s+7,1.5,1.2,s+12,1.7,.9,34)})}
