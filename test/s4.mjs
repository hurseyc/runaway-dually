export default async({snap,at,ev})=>{let i=0;for(const[s,u]of [[150,-5],[60,2]]){await at(s,{u,clean:1,seed:1});await ev(()=>{for(let i=0;i<8;i++)__g.draw()});await snap('p'+i++)}
await at(560,{u:1,clean:1});await ev(()=>{const g=__g,s=g.townOf(0).at+15;g.W.s=s;g.stream(s,true);g.G.cam0=1;for(let i=0;i<6;i++){g.G.cam0=1;g.step(.02);g.draw()}});await snap('p2')}
