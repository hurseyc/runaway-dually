class Chunk{constructor(s0){this.s0=s0;this.own=[];this.vents=[];const G=this.g=new THREE.Group(),o=frame();Path.at(s0,o);G.position.copy(o.P);this.o=o.P;scene.add(G);const r=rng((s0*7919+5)^Math.imul(SD,2654435)),fr=frame(),v=V(),d0=s0-S0;
  const loc=(s,u,h)=>wide(s,u,h,v,fr).sub(this.o);const tw=town(s0+30)>.5;
  /* road strips: ours, then the oncoming carriageway */
  {const p=[],c=[],t=[],ix=[],col=C(0);for(const[a,b,flip]of [[-6.7,8.3,0],[-16.3,-6.7,1]]){const base=p.length/3;for(let i=0;i<=20;i++){const s=s0+i*3;zmix(s-S0,'road',col);for(let j=0;j<=3;j++){const f=j/3,u=lerp(a,b,f);loc(s,u,.0);p.push(v.x,v.y,v.z);c.push(col.r,col.g,col.b);t.push(flip?lerp(.985,.35,f):f,s/12);if(i<20&&j<3){const k=base+i*4+j;ix.push(k,k+1,k+4,k+1,k+5,k+4)}}}}G.add(this.keep(mesh(p,c,t,ix,M.road)))}
  this.loft([[-7.12,0],[-7.1,.14],[-6.95,.4],[-6.88,1.02],[-6.72,1.02],[-6.65,.4],[-6.5,.14],[-6.48,0]],M.conc,loc,4,1);
  this.loft([[8.1,0],[8.1,.18],[8.5,.2],[8.7,.02]],M.conc,loc,6,.0);
  if(tw){this.loft([[8.45,.19],[13.6,.21],[13.7,0]],M.conc,loc,5,2);this.loft([[-20.9,0],[-20.8,.2],[-16.5,.19],[-16.3,.0]],M.conc,loc,5,2)}
  else{/* W-beam guardrails on both shoulders */
   const rail=(u,d)=>this.loft([[u+.14*d,.4],[u,.45],[u-.01*d,.51],[u+.11*d,.565],[u+.11*d,.6],[u-.01*d,.655],[u,.71],[u+.14*d,.76]],M.steel,loc,2,0);rail(8.22,1);rail(-16.42,-1);
   const n=30,m=new THREE.InstancedMesh(postG,M.steel,n),q=new THREE.Quaternion(),mm=new THREE.Matrix4(),one=V(1,1,1);for(let i=0;i<n;i++){const s=s0+(i>>1)*4+1,u=i%2?8.44:-16.64;loc(s,u,0);basis(fr,q);m.setMatrixAt(i,mm.compose(v,q,one))}m.computeBoundingSphere();m.castShadow=true;G.add(m);this.own.push(m)}
  this.land(loc,RU);this.land(loc,LU);this.water(loc);
  /* planting */
  const zi=zoneAt(d0+30),z=zi.q>zi.end-45?zi.b:zi.a;this.z=z;
  /* Sheila's signs own a clear sight line: nothing tall is planted between them and the road */
  const slot=s0/CL/2|0,hs=(s0/CL|0)%2==0&&((slot%3)+3)%3==1,bs=s0+30,HB=[0,1].map(i=>s0+i*CL).filter(q=>(q/CL|0)%2==0&&(((q/CL/2|0)%3)+3)%3==1).map(q=>q+30);
  /* keep the road, the river, the yards and the sign sight lines clear, and thin out with height and slope */
  const ok=(k,a)=>{const u=a.u,p=sp(a.s),wd=k=='pine'||k=='broad'?2.2:k=='bush'?1.1:.4;if(u>0?u<8.9+wd:u>-16.9-wd)return 0;if((u>0?p.R:p.L)>.12&&(u>0?u<46:u>-54))return k=='tuft'&&(u>0?u>13.8:u<-21)&&!tw;const h=hill(a.s,u);a.h=h;if(u<0&&p.r>.3&&h<WL+.35)return 0;if(k=='pine'||k=='broad'){const dh=abs(hill(a.s,u+1.5)-h)/1.5;if(dh>1.5||r()<sm(16,64,h)*.85)return 0}return 1};
  const ad=(s0/CL|0)%2==0&&!hs&&!tw?{s:s0+18+r()*20,u:13.5+r()*3}:null;
  const inst=(k,list)=>{list=list.filter(a=>ok(k,a)&&!(ad&&k!='tuft'&&a.u>8.5&&a.u<ad.u+5&&a.s>ad.s-34&&a.s<ad.s+4));if(k!='tuft')list=list.filter(a=>!(a.u>8&&a.u<34&&HB.some(q=>a.s>q-58&&a.s<q+(k=='bld'?14:5)&&(k!='bush'||a.s>q-20))));if(!list.length)return;const m=new THREE.InstancedMesh(FG[k],FM[k],list.length),q=new THREE.Quaternion(),e=new THREE.Euler(),mm=new THREE.Matrix4(),sc=V(),cc=C(0);list.forEach((a,i)=>{loc(a.s,a.u,(a.h??hill(a.s,a.u))-(a.sink??.15));q.setFromEuler(e.set(0,a.r??r()*TAU,0));m.setMatrixAt(i,mm.compose(v,q,sc.set(a.x,a.y??a.x,a.z??a.x)));if(a.c1)m.setColorAt(i,cc.copy(a.c1).lerp(a.c2||a.c1,r()))});m.computeBoundingSphere();m.castShadow=k!='tuft'&&k!='bld'&&k!='bush';m.receiveShadow=k=='tuft';G.add(m);this.own.push(m);
   if(CARD[k]){/* far away this same planting is drawn as cards */const f=new THREE.InstancedMesh(CARD[k].g,CARD[k].m,list.length);f.instanceMatrix=m.instanceMatrix;f.instanceColor=m.instanceColor;f.boundingSphere=m.boundingSphere;f.visible=false;G.add(f);(this.lod||(this.lod=[])).push([m,f])}};
  const sp2=(n,f)=>Array.from({length:Math.round(n*DENS)},()=>f(s0+r()*CL));const side=(a,b,L,e=1.7)=>r()<L?-(16.6+a-8.3+r()**e*b):a+r()**e*b;
  const T=z.tree,pn=T=='pine',tall=(n,k,a,b)=>inst(k,sp2(n,s=>({s,u:side(10.6,62,.45,1.35),x:.7+r()**2*.95,c1:a,c2:b})));
  if(T=='broad'){tall(34,'pine',C('#3f6b35'),C('#6f9a48'));tall(12,'broad',z.l1,z.l2)}if(pn)tall(58,'pineS',C('#5f8f7c'),C('#dbe9ee'));if(T=='cactus')inst('pine',sp2(12,s=>({s,u:side(24,46,.45,1),x:.5+r()*.5,c1:C('#5d6b35'),c2:C('#8a8a48')})));
  if(T=='city')tall(20,'pine',C('#1f4a4c'),C('#2f6f68'));if(T=='char')inst('pine',sp2(12,s=>({s,u:side(13,55,.45,1.2),x:.6+r()*.7,c1:C('#2a1c18'),c2:C('#54352a')})));
  if(T=='broad'||pn)inst('bush',sp2(42,s=>({s,u:side(9.6,24,.42),x:.4+r()*.85,c1:z.l1,c2:pn?C('#fff'):z.l2})));
  if(T=='cactus'){inst('cactus',sp2(9,s=>({s,u:side(9.9,26,.45),x:.6+r()*.7,c1:z.l1,c2:z.l2})));inst('rock',sp2(14,s=>({s,u:side(9.6,30,.4),x:.4+r()*1.7,c1:z.ra,c2:z.gb})));inst('bush',sp2(16,s=>({s,u:side(9.6,16,.4),x:.3+r()*.4,c1:z.l2,c2:z.gb})))}
  if(T=='char'){inst('char',sp2(9,s=>({s,u:side(9.9,26,.4),x:.7+r()*.8,c1:z.l1,c2:z.l2})));inst('rock',sp2(18,s=>({s,u:side(9.4,30,.4),x:.5+r()*1.9,c1:z.ra,c2:z.gb})))}
  if(T=='city'){if(!tw)inst('bld',sp2(15,s=>({s,u:side(19,40,.5),x:7+r()*6,y:12+r()**2*46,z:7+r()*6,r:0,sink:5})));inst('bush',sp2(16,s=>({s,u:side(9.6,6,.3),x:.5+r()*.4,c1:z.l1,c2:z.l2})))}
  if(T=='broad'||T=='cactus'||pn||T=='city')inst('tuft',sp2(T=='broad'?300:T=='cactus'?120:90,s=>({s,u:side(8.95,15,.36,2.1),x:.7+r()*.8,y:.5+r()*1.05,c1:TC2.copy(z.ga).lerp(z.l1,.35).clone(),c2:z.gb,sink:.05})));
  /* poles, wires, lamps, chevrons, billboards */
  const add=(geo,mat,s,u,h,ry=0,sh=1)=>{const m=new THREE.Mesh(geo,mat);loc(s,u,h);m.position.copy(v);basis(fr,m.quaternion).multiply(_q.setFromEuler(new THREE.Euler(0,ry,0)));m.castShadow=!!sh;G.add(m);return m};
  if(T=='city'||tw){for(const s of [s0+10,s0+40]){add(lampG,M.matte,s,8.95,0);const gl=add(poolG,M.glowA,s,5.6,.06,0,0);gl.quaternion.multiply(_q.setFromEuler(new THREE.Euler(-PI/2,0,0)));gl.userData.night=1}}
  else{const pts=[];for(let i=0;i<=(hs?0:1);i++){const s=s0+i*30;add(poleG,M.matte,s,9.6,hill(s,9.6)-.2);if(!hs)for(const x of [-.85,0,.85]){let L=null;for(let k=0;k<=8;k++){const ss=s+k*3.75,h=lerp(hill(s,9.6),hill(s+30,9.6),k/8)+7.75-1.5*sin(k/8*PI);loc(ss,9.6+x,h);if(L)pts.push(...L,v.x,v.y,v.z);L=[v.x,v.y,v.z]}}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));G.add(new THREE.LineSegments(g,M.line));this.own.push(g)}
  Path.at(s0+30,fr);const k=fr.k;if(abs(k)>.0026)for(let i=0;i<4;i++){const s=s0+4+i*15;add(k>0?chevP2:chevP,M.chev,s,k<0?8.95:-7.6,1.55,0,0)}
  if((s0/CL|0)%2==0){const s=hs?bs:ad?ad.s:0,u=hs?11.9:ad?ad.u:0,pickAd=r()*boardM.length|0;if(hs||(ad&&sp(s).R<.05)){const b=add(boardG,M.matte,s,u,hill(s,u)-(hs?1.5:1.2),hs?-.16:-.28);if(hs)b.scale.setScalar(1.45);const a=new THREE.Mesh(boardP,hs?sheilaM[((slot/3|0)%3+3)%3]:boardM[pickAd]);a.position.set(0,5.4,0);b.add(a)}}
  /* roadside America */
  const put=(k,vr,s,u,ry=0,sc=1)=>{const b=bld(k,vr),m=add(b.g,M.town,s,u,k=='bridge'?0:hill(s,u)-.04,(u<0?PI:0)+ry);m.scale.setScalar(sc);m.receiveShadow=true;if(b.signs){const q=new THREE.Mesh(b.signs,signM);m.add(q)}if(b.vent)this.vents.push(V(...b.vent).multiplyScalar(sc).applyQuaternion(m.quaternion).add(m.position).add(this.o))};
  for(let i=floor(s0/LOT)-1;i<=floor((s0+CL)/LOT)+1;i++){const q=lot(i);if(!q||q.s<s0||q.s>=s0+CL)continue;const u=d=>q.side>0?8.3+d:-16.2-d;if(q.k=='gas')put('gas',q.v%3,q.s,u(14));if(q.k=='tower')put('tower',q.v%4,q.s,u(11));if(q.k=='farm')put('farm',q.v%8,q.s,u(13),(h1(i,2)-.5)*.3);if(q.k=='barn'){put('barn',q.v%6,q.s+3*q.side,u(18),(h1(i,2)-.5)*.35);put('farm',(q.v+3)%8,q.s-17,u(21),.1)}}
  if(s0+CL>0){const b=floor(s0/TBL),t=b>=0&&townOf(b);if(t)for(const sd of [1,-1])for(let i=0;i<13;i++){const s=t.at+8+i*14.2;if(s<s0||s>=s0+CL||s>t.end||(sd>0&&sheilaNear(s,72,20)))continue;const p=h1(b*40+i*2+(sd>0?1:0),31);if(p<.08){put('church',0,s,sd>0?19:-27,0,.9)}else if(p<.94)put('shop',h1(i+b*17,sd+40)*24|0,s,sd>0?14:-21.2)}}
  for(let i=floor(s0/520)-1;i<=floor(s0/520)+1;i++){const q=overAt(i);if(q&&q.s>=s0&&q.s<s0+CL)put('bridge',q.v,q.s,0)}
 }
 keep(m){this.own.push(m.geometry);return m}
 loft(pr,mat,loc,uvL,yel){const p=[],t=[],c=[],ix=[],q=C(0),v=V();let L=0;for(let j=0;j<pr.length-1;j++){const a=pr[j],b=pr[j+1],dl=Math.hypot(a[0]-b[0],a[1]-b[1]),base=p.length/3;for(let i=0;i<=20;i++){const s=this.s0+i*3;zmix(s-S0,'road',q);for(const[w,l]of [[a,L],[b,L+dl]]){const x=loc(s,w[0],w[1]);p.push(x.x,x.y,x.z);t.push(s/uvL,yel==2?.06:yel?.1+l*.42:.9);c.push(q.r,q.g,q.b)}if(i<20){const k=base+i*2;ix.push(k,k+1,k+2,k+1,k+3,k+2)}}L+=dl}const m=mesh(p,c,t,ix,mat);m.castShadow=mat==M.steel;this.g.add(this.keep(m))}
 land(loc,U){this.g.add(this.keep(terrain(this,loc,U,20,3,M.land,0)))}
 water(loc){let mx=0;const s0=this.s0;for(let i=0;i<=20;i+=2)mx=max(mx,river(s0+i*3));if(mx<.42)return;const U=[-16.8,-18,-20,-23,-27,-32,-38,-44,-50,-57,-65],p=[],n=[],d=[],t=[],w=[],ix=[],f=frame(),K=U.length;for(let i=0;i<=20;i++){const s=s0+i*3;for(let j=0;j<K;j++){const u=U[j],h=hill(s,u),x=loc(s,u,WL);p.push(x.x,x.y,x.z);d.push(WL-h);w.push(s,u);Path.at(s,f);n.push(f.U.x,f.U.y,f.U.z);t.push(f.F.x,f.F.y,f.F.z);if(i<20&&j<K-1){const q=i*K+j;ix.push(q,q+1,q+K,q+1,q+K+1,q+K)}}}
  const m=mesh(p,null,null,ix.reverse(),waterMat,{n}),g=m.geometry;g.setAttribute('dep',new THREE.Float32BufferAttribute(d,1));g.setAttribute('tg',new THREE.Float32BufferAttribute(t,3));g.setAttribute('wuv',new THREE.Float32BufferAttribute(w,2));this.g.add(this.keep(m));this.wet=1}
 lavaAt(d){const q=max(0,d)%LOOP;return sm(3080,3200,q)*(1-sm(LOOP-90,LOOP,q))}
 kill(){scene.remove(this.g);for(const o of this.own)o.dispose?.()}
}
const TC2=C(0);
/* one grid of ground: near land in fine rows, or a far range in wide ones */
function terrain(ch,loc,U,rows,st,mat,far){const n=U.length,P=[];for(let i=-1;i<=rows+1;i++){const row=[];for(let j=0;j<n;j++){const s=ch.s0+i*st,u=U[j],h=hill(s,u),sink=far?(abs(u)<62?-7:u==64||u==-66?-3:abs(u)<75?-1:0):j?0:-.12;const x=loc(s,u,h+sink).clone();x.h=h;row.push(x)}P.push(row)}ch.P=P;
  const p=[],col=[],uv=[],nn=[],ix=[],gl=[],a=V(),b=V(),flip=U[0]<0&&!far;
  for(let i=1;i<=rows+1;i++){const s=ch.s0+(i-1)*st,d=s-S0;terrRow(d);const lava=far?0:ch.lavaAt(d);let L=0;for(let j=0;j<n;j++){const x=P[i][j];if(j)L+=x.distanceTo(P[i][j-1]);a.copy(P[i+1][j]).sub(P[i-1][j]);b.copy(P[i][min(n-1,j+1)]).sub(P[i][max(0,j-1)]);if(flip)b.negate();b.cross(a).normalize();if(b.y<0)b.negate();nn.push(b.x,b.y,b.z);p.push(x.x,x.y,x.z);uv.push(s/(far?26:7.5),L/(far?26:7.5));
    const c=terrCol(s,U[j],x.h,b.y,x.y+ch.o.y);/* wet sand and silt at the waterline */if(!far&&U[j]<0&&sp(s).r>.4&&x.h<WL+.9){const q=sm(WL+.9,WL+.1,x.h);c.r=lerp(c.r,.2,q);c.g=lerp(c.g,.16,q);c.b=lerp(c.b,.1,q)}col.push(c.r,c.g,c.b);gl.push(lava*sm(.45,.7,n2(s*.05+8,U[j]*.08))*(j?1:0));
    if(i<=rows&&j<n-1){const q=(i-1)*n+j;!flip?ix.push(q,q+1,q+n,q+1,q+n+1,q+n):ix.push(q,q+n,q+1,q+1,q+n,q+n+1)}}}
  const m=mesh(p,col,uv,ix,mat,{n:nn,g:gl});if(far)m.receiveShadow=false;return m}
/* the ranges: mountains to 300 m either side and 700 m ahead, forested by altitude */
const RL=120;
class Range{constructor(s0){this.s0=s0;this.own=[];const G=this.g=new THREE.Group(),o=frame(),fr=frame(),v=V();Path.at(s0,o);G.position.copy(o.P);this.o=o.P;scene.add(G);const loc=(s,u,h)=>wide(s,u,h,v,fr).sub(this.o),r=rng((s0*131+9)^Math.imul(SD,7919));
  const m=terrain(this,loc,XU,20,6,M.range,1);this.own.push(m.geometry);G.add(m);
  const zi=zoneAt(s0+60),z=zi.q>zi.end-60?zi.b:zi.a,T=z.tree,k=T=='pine'?'pineS':'pine',N=Math.round(({broad:420,pine:460,cactus:70,city:240,char:90})[T]*DENS),A=[];const[c1,c2]=({broad:['#355c30','#5f8a42'],pine:['#4f7f70','#cfe0e8'],cactus:['#5d6b35','#8a8a48'],city:['#1d4346','#2b625e'],char:['#2a1c18','#4a2e26']})[T].map(C);
  /* stand each tree on the drawn mesh, not the finer height field, so none hang over a ridge */const on=(s,u)=>{const q=(s-s0)/6+1,i=floor(q),f=q-i;let j=0;while(XU[j+1]<u)j++;const g=(u-XU[j])/(XU[j+1]-XU[j]),P=this.P,A=P[i],B=P[i+1];return lerp(lerp(A[j].h,A[j+1].h,g),lerp(B[j].h,B[j+1].h,g),f)};
  for(let i=0;i<N;i++){const s=s0+r()*RL*.999,u=(r()<.5?-1:1)*(80+r()**1.5*175),h=min(hill(s,u),on(s,u));if(r()<sm(14,T=='broad'?62:75,h)||abs(hill(s,u+3)-h)>5.4)continue;A.push([s,u,h,.85+r()*.9])}
  if(A.length){const f=new THREE.InstancedMesh(CARD[k].g,CARD[k].m2,A.length),q=new THREE.Quaternion(),e=new THREE.Euler(),mm=new THREE.Matrix4(),sc=V(),cc=C(0);A.forEach((a,i)=>{loc(a[0],a[1],a[2]-.4);f.setMatrixAt(i,mm.compose(v,q.setFromEuler(e.set(0,r()*TAU,0)),sc.set(a[3],a[3]*(.9+r()*.35),a[3])));f.setColorAt(i,cc.copy(c1).lerp(c2,r()))});f.computeBoundingSphere();G.add(f);this.own.push(f)}this.P=null}
 kill(){scene.remove(this.g);for(const o of this.own)o.dispose?.()}}
const chunks=new Map(),ranges=new Map();const VIEW=330;let DENS=1;
function stream(s,all,back=34){const a=floor((s-back)/CL),b=floor((s+VIEW)/CL);let made=0;for(const[k,c]of chunks)if(k<a||k>b){c.kill();chunks.delete(k)}for(let k=a;k<=b;k++)if(!chunks.has(k)&&k*CL>-OFF+4){chunks.set(k,new Chunk(k*CL));made=1;if(!all)break}
 const ra=max(-1,floor((s-back-60)/RL)),rb=floor((s+(LOWQ()?420:690))/RL);for(const[k,c]of ranges)if(k<ra||k>rb){c.kill();ranges.delete(k)}if(!made||all)for(let k=ra;k<=rb;k++)if(!ranges.has(k)){ranges.set(k,new Range(k*RL));if(!all)break}
 for(const[k,c]of chunks)if(c.lod){const near=(k*CL-s)<(LOWQ()?20:75);if(c.near!==near){c.near=near;for(const[m,f]of c.lod){m.visible=near;f.visible=!near}}}}
function clearWorld(){for(const c of chunks.values())c.kill();chunks.clear();for(const c of ranges.values())c.kill();ranges.clear()}
