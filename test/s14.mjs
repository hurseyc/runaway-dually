export default async({snap,at,ev,p})=>{await at(500,{clean:1,seed:3});
const show=async(n,f)=>{await ev(f);await snap(n)};
await ev(()=>{const g=__g;for(const o of g.objs())g.scene.remove(o.m);g.objs().length=0;g.W.visible=false;window.gs=[0,1,2,3].map(i=>{const m=g.makeGoat(i);g.scene.add(m);m.s=g.W.s+12;m.u=[-2.2,-.6,.9,2.1][i];m.ry=Math.PI+[-.5,.2,0,.3][i];m.bl=9;g.stepGoat(m,.01);return m});
 window.view=(s,u,h,s2,u2,h2,fov)=>{const f={P:g.V(),F:g.V(),R:g.V(),U:g.V()},w=(s,u,h,o)=>{g.Path.at(s,f);return o.copy(f.P).addScaledVector(f.R,u).addScaledVector(f.U,h)};w(s,u,h,g.cam.position);g.cam.up.copy(f.U);const l=w(s2,u2,h2,g.V());g.cam.fov=fov;g.cam.updateProjectionMatrix();g.cam.lookAt(l);for(let i=0;i<8;i++)g.draw()}});
await show('0',()=>{const s=__g.W.s;view(s+5.5,-.4,1.3,s+12,-.2,.9,45)});
await show('1',()=>{const s=__g.W.s;const b=gs[3];view(s+10.2,2.3,.85,s+12,2.1,.86,42)});
await show('2',()=>{const s=__g.W.s;gs.forEach(m=>{m.wide=1;m.bl=9;__g.stepGoat(m,.01)});view(s+9.9,-.4,1.15,s+12,-.3,.95,42)});
const cab=(n,o)=>ev(o=>{const g=__g,s=g.W.s;gs.forEach(m=>m.visible=false);g.cabSet.visible=true;g.place(g.cabSet,s+12,0,1.6);g.cabSet.pose(o);view(s+13.25,.12,2.5,s+12,0,2.42,46)},o).then(()=>snap(n));
await cab('3',{nod:.02,ly:0});await cab('4',{fear:.5,mouth:.25});await cab('5',{fear:1,mouth:1,turn:1.2,cap:.1,lean:.6,tilt:.2,sway:.6});}
