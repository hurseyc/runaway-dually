/* ---------- the goat family: the reason the truck went off the road ---------- */
M.fur=grain(glowPatch(new THREE.MeshStandardMaterial({vertexColors:true,metalness:0,roughness:.96,envMapIntensity:.75})),'.55','.74','1.14',1);
const GOATS=[{n:'Mama',k:1,c:'#f6efe0',d:'#cdbb9b'},{n:'Pip',k:.62,c:'#f2bf4e',d:'#fff3dc',kid:1},{n:'Clover',k:.66,c:'#fffaf0',d:'#8a5a3a',kid:1},{n:'Biscuit',k:.52,c:'#a8683c',d:'#ffe9c8',kid:1},{n:'Dusty',k:.98,c:'#c98f52',d:'#f3dfc0',cat:1}];
/* one job each, and never two of the same: that is what keeps the magnet and the boosters worth steering for */
const JOB={0:['Rams things to feed BURN','#e2332a'],1:['Fetches lug nuts you miss','#ffb31a'],3:['Saves you when you stall','#ff5d92'],4:['Catches boosters you miss','#1f8fff']},CREW=[1,4,0,3];
/* a lumpy ball reads as fleece once the light rakes across it */
const wool=(rx,ry,rz,amp=.07,fr=5)=>{const g=new THREE.SphereGeometry(1,22,16),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+amp*(sin(x*fr*1.7+y*3)*sin(y*fr*1.3+z*2)*sin(z*fr*1.6+x*2)*1.6+.5*sin(x*fr*3.1+1)*sin(y*fr*3.3)*sin(z*fr*2.9));p.setXYZ(i,x*k*rx,y*k*ry,z*k*rz)}g.computeVertexNormals();return g};
const catGeo=o=>{const F={surf:[.9,0]},G1={surf:[.5,0]},E={surf:[.06,.04]},und=(x,y,z,ny)=>.8+.2*clamp(ny*.7+.6),dk='#4a2e1c',s2=[-1,1],b=new Bake(),h=new Bake(),ey=new Bake(),cap=new Bake(),ear=new Bake(),lid=new Bake(),leg=new Bake(),tail=new Bake(),r=.088,ex=.142;
 b.add(wool(.31,.33,.72,.012),o.c,{y:.96,...F,shade:und}).add(wool(.3,.35,.34,.012),o.c,{y:1.02,z:-.46,...F,shade:und}).add(wool(.31,.36,.34,.012),o.c,{y:.98,z:.44,...F,shade:und}).add(wool(.19,.3,.24,.015),o.c,{y:1.28,z:-.6,rx:.5,...F,shade:und}).add(wool(.22,.27,.2,.03),o.d,{y:.98,z:-.64,...F}).add(wool(.24,.2,.55,.02),o.d,{y:.78,...F});
 h.add(wool(.285,.255,.26,.012),o.c,{y:.2,z:-.1,...F}).add(wool(.12,.09,.12,.01),o.d,{y:.02,z:-.27,...F});for(const s of s2){h.add(wool(.1,.085,.11,.01),o.d,{x:s*.07,y:.085,z:-.335,...F}).add(wool(.05,.075,.05,.01),dk,{x:s*.15,y:.12,z:-.3,...F}).add(wool(.06,.04,.03,.01),o.d,{x:s*.12,y:.345,z:-.3,...F}).add(new THREE.TorusGeometry(.036,.009,6,12,PI),dk,{x:s*.035,y:.082,z:-.442,rz:PI,...G1}).add(wool(.11,.12,.05,.02),dk,{x:s*.2,y:.43,z:-.055,rz:-s*.35,...F});for(let i=0;i<3;i++)h.add(new THREE.CylinderGeometry(.004,.002,.26,5),'#fffaf0',{x:s*.25,y:.09+i*.028,z:-.34,rz:PI/2+s*(i-1)*.16,ry:s*.25,...G1})}h.add(new THREE.SphereGeometry(.05,14,10),'#d98078',{y:.155,z:-.435,sx:1.2,sy:.75,sz:.6,surf:[.3,0]});
 for(const s of s2){const q={x:s*ex,ry:-s*.36,...E};ey.add(new THREE.SphereGeometry(r*1.13,20,14),'#fffdf6',{...q,z:.012,sz:.7}).add(new THREE.SphereGeometry(r,20,14),'#d98a1c',{...q,z:-.01,sz:.74}).add(new THREE.SphereGeometry(r*.8,20,14),'#1d1009',{...q,x:s*(ex-.004),z:-.031,sz:.74}).add(new THREE.SphereGeometry(r*.32,10,8),'#ffffff',{x:s*ex+.026,y:r*.4,z:-.082,glow:.9,...E}).add(new THREE.SphereGeometry(r*.16,8,6),'#ffffff',{x:s*ex-.026,y:-r*.35,z:-.088,glow:.7,...E});cap.add(new THREE.SphereGeometry(r*1.05,24,18),'#ffffff',{x:s*ex,z:-.022,sz:.8,ry:-s*.36});lid.add(new THREE.TorusGeometry(r*.85,.014,6,14,PI),dk,{x:s*ex,z:-.06,ry:-s*.36,...G1})}
 ear.add(wool(.1,.115,.045,.02),o.c,{x:-.02,y:.15,rz:-.35,...F}).add(wool(.06,.075,.03,.02),'#f0b9a4',{x:-.022,y:.145,z:-.026,rz:-.35,...F});
 leg.add(wool(.11,.22,.13,.012),o.c,{y:-.1,...F}).cyl(.07,.42,o.c,0,-.36,0,{r2:.085,seg:12,...F}).add(wool(.092,.06,.12,.01),o.d,{y:-.6,z:-.03,...F});
 for(let i=0;i<34;i++){const a=i/33;tail.add(new THREE.SphereGeometry(.058+(a>.8?.02:0),10,8),a>.78?dk:o.c,{y:-.1-.34*sin(a*2.6)+a*a*.62,z:.06+a*.78,...F})}
 return{b:b.done(),h:h.done(),ey:ey.done(),cap:cap.done(),ear:ear.done(),lid:lid.done(),leg:leg.done(),tail:tail.done(),big:1.14,ey_y:.232,ey_z:-.262}};
const goatGeo=GOATS.map(o=>{if(o.cat)return catGeo(o);const F={surf:[.96,0]},G1={surf:[.5,0]},E={surf:[.06,.04]},kid=o.kid,und=(x,y,z,ny)=>.8+.2*clamp(ny*.7+.6),dk='#4a3a30',pink='#f09a94';
 const b=new Bake();b.add(wool(.37,.4,.62),o.c,{y:.98,...F,shade:und}).add(wool(.31,.36,.33),o.c,{y:1.08,z:-.42,...F,shade:und}).add(wool(.3,.34,.3),o.c,{y:1,z:.42,...F,shade:und}).add(wool(.2,.32,.22),o.c,{y:1.32,z:-.6,rx:.5,...F,shade:und});
 if(o.n=='Pip')b.add(wool(.2,.17,.26),o.d,{x:.24,y:1.12,z:.12,...F}).add(wool(.2,.17,.2),o.d,{x:-.23,y:1.08,z:.3,...F});if(o.n=='Clover')b.add(wool(.25,.2,.3),o.d,{x:-.18,y:1.16,z:.2,...F}).add(wool(.22,.2,.22),o.d,{x:.2,y:1.1,z:-.28,...F});if(o.n=='Biscuit')b.add(wool(.26,.24,.24),o.d,{y:.94,z:-.55,...F});
 const h=new Bake(),big=kid?1.28:1;/* kids carry a baby's proportions: huge head, short nose */
 h.add(wool(.27,.27,.27,.03),o.c,{y:.2,z:-.1,...F}).add(wool(.165,.135,kid?.17:.24,.02),o.n=='Clover'||o.n=='Biscuit'?o.d:C(o.c).lerp(C('#fff4e4'),.5).getStyle(),{y:.09,z:kid?-.33:-.38,...F});
 const nz=kid?-.485:-.6;h.add(new THREE.SphereGeometry(.058,14,10),pink,{y:.135,z:nz,sx:1.25,sy:.8,sz:.6,surf:[.3,0]});for(const s of [-1,1]){h.add(new THREE.SphereGeometry(.013,8,6),'#7a3b3a',{x:s*.03,y:.13,z:nz-.032,...G1});h.add(new THREE.TorusGeometry(.036,.008,6,12,PI),'#7a3b3a',{x:s*.036,y:.072,z:nz+.018,rz:PI,...G1});h.add(new THREE.SphereGeometry(.055,12,8),pink,{x:s*.19,y:.09,z:-.235,sz:.45,sy:.75,ry:-s*.7,...F});
  if(kid)h.add(new THREE.ConeGeometry(.045,.1,10),'#8b7a68',{x:s*.095,y:.48,z:-.1,rx:.2,rz:-s*.15,...G1});else for(let i=0;i<7;i++){const a=i/6;h.add(new THREE.CylinderGeometry(.045*(1-a*.75),.05*(1-a*.65),.12,10),i%2?'#6d5d50':'#85745f',{x:s*(.1+a*.09),y:.44+sin(a*2.1)*.3,z:-.08+a*a*.42,rx:a*1.5,...G1})}}
 for(const[x,y,z,r]of [[0,.47,-.14,.1],[.07,.45,-.2,.075],[-.07,.45,-.2,.075],[0,.42,-.28,.07]])h.add(wool(r,r*.9,r,.12,7),kid&&o.n!='Biscuit'?o.d:o.n=='Biscuit'?o.c:'#fffaf0',{x,y,z,...F});
 if(!kid)h.add(wool(.07,.19,.07,.1,7),o.d,{y:-.12,z:-.38,rx:-.15,...F});
 const ey=new Bake(),r=kid?.105:.082,ex=kid?.155:.165;for(const s of [-1,1]){ey.add(new THREE.SphereGeometry(r*1.1,20,14),'#fffdf6',{x:s*ex,z:.012,sz:.7,ry:-s*.42,...E}).add(new THREE.SphereGeometry(r,20,14),'#24130b',{x:s*ex,z:-.012,sz:.75,ry:-s*.42,...E}).add(new THREE.SphereGeometry(r*.34,10,8),'#ffffff',{x:s*ex+.03,y:r*.4,z:-.07,glow:.9,...E}).add(new THREE.SphereGeometry(r*.17,8,6),'#ffffff',{x:s*ex-.03,y:-r*.35,z:-.077,glow:.7,...E})}
 const cap=new Bake();for(const s of [-1,1])cap.add(new THREE.SphereGeometry(r*1.03,24,18),'#ffffff',{x:s*ex,z:-.016,sz:.76,ry:-s*.42});
 const ear=new Bake();ear.add(wool(.17,.035,.075,.04),o.c,{x:.15,...F}).add(wool(.125,.02,.045,.02),pink,{x:.15,y:-.01,z:-.03,...F});
 const lid=new Bake();for(const s of [-1,1])lid.add(new THREE.TorusGeometry(r*.8,.014,6,14,PI),dk,{x:s*ex,z:-.055,ry:-s*.42,...G1});
 const leg=new Bake();leg.add(wool(.095,.2,.11,.06),o.c,{y:-.1,...F}).cyl(.052,.42,o.c,0,-.36,0,{r2:.065,seg:10,...F}).cyl(.062,.11,dk,0,-.6,0,{r2:.052,seg:10,...G1});
 const tail=new Bake();tail.add(wool(.07,.075,.14,.1,7),o.n=='Biscuit'?o.d:'#fffaf0',{y:.05,z:.08,rx:-.6,...F});
 return{b:b.done(),h:h.done(),ey:ey.done(),cap:cap.done(),ear:ear.done(),lid:lid.done(),leg:leg.done(),tail:tail.done(),big,ey_y:.225,ey_z:kid?-.285:-.275}});
/* what the goats see, mirrored in their eyes: a small camera at the eye films the sky, the truck and the flying wheel */
const eyeRT=new THREE.WebGLRenderTarget(256,256,{type:THREE.HalfFloatType}),eyeCam=new THREE.PerspectiveCamera(112,1,.1,1200);eyeCam.layers.set(3);
const eyeM=new THREE.ShaderMaterial({uniforms:{t:{value:eyeRT.texture},k:{value:1}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:'varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D t;uniform float k;varying vec3 n;void main(){vec3 q=normalize(n);vec2 u=.5+vec2(-q.x,q.y)*.49;vec3 c=min(texture2D(t,u).rgb,vec3(2.5));gl_FragColor=vec4(c*k*smoothstep(1.,.86,length(q.xy)),1.);}'});
function eyeShot(){const m=G.eye;for(const o of [W,truck,sky,sun,hemi])o.traverse(x=>x.layers.enable(3));m.updateMatrixWorld(true);m.H.localToWorld(eyeCam.position.set(0,.25,-.45));world(m.s-3,-1.35,m.o.k*1.5+2.7,tv2,Fc);eyeCam.up.copy(Fc.U);eyeCam.lookAt(tv2);const sh=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;const sp=sky.position.clone();sky.position.copy(eyeCam.position);R.setRenderTarget(eyeRT);R.clear();R.render(scene,eyeCam);R.setRenderTarget(null);sky.position.copy(sp);R.shadowMap.autoUpdate=sh}
/* pose fields: ph gait phase · run gait size · hy/hp head turn and nod · wide eyes · shut eyes · hop height */
function makeGoat(i){const o=GOATS[i],q=goatGeo[i],m=new THREE.Group(),B=new THREE.Group(),ms=(g,mat,p)=>{const x=new THREE.Mesh(g,mat);x.castShadow=true;p.add(x);return x};m.add(B);ms(q.b,M.fur,B);
 const H=new THREE.Group();H.position.set(0,1.42,-.66);H.rotation.order='YXZ';H.scale.setScalar(q.big);B.add(H);ms(q.h,M.fur,H);const ey=ms(q.ey,M.car,H);ey.position.set(0,q.ey_y,q.ey_z);ey.castShadow=false;const cap=ms(q.cap,eyeM,ey);cap.castShadow=false;cap.visible=false;const lid=ms(q.lid,M.fur,H);lid.position.copy(ey.position);lid.visible=false;
 const er=[1,-1].map(s=>{const e=ms(q.ear,M.fur,H);e.position.set(s*.22,.27,-.04);e.rotation.order='ZYX';e.userData.s=s;return e});
 const lg=[[-.2,-.42,0],[.2,-.42,PI],[-.2,.42,PI],[.2,.42,0]].map(([x,z,p])=>{const l=ms(q.leg,M.fur,B);l.position.set(x,.66,z);l.userData.p=p;return l});const tl=ms(q.tail,M.fur,B);tl.position.set(0,1.2,.62);
 m.scale.setScalar(o.k);return Object.assign(m,{o,i,B,H,ey,cap,lid,er,lg,tl,s:0,u:0,h:0,ry:0,ph:i*1.7,run:0,hy:0,hp:0,wide:0,shut:0,hop:0,jt:9,bl:1+i*.7,t:i*2.3})}
const goatJump=(m,v=5)=>{if(m.jt>8||m.hop<=0){m.jt=v;m.hop=.001}};
function stepGoat(m,dt){m.t+=dt;m.ph+=dt*(m.run>1?17:9)/sqrt(m.o.k)*(m.run>.02?1:0);if(m.hop>0){m.hop+=m.jt*dt;m.jt-=17*dt;if(m.hop<=0){m.hop=0;m.jt=9}}
 m.bl-=dt;if(m.bl<-.13)m.bl=rnd(1.2,3.4);const bk=m.bl<0?1:0,sh=max(m.shut,bk),r=min(1,m.run);for(const l of m.lg)l.rotation.x=m.hop>.05?(l.position.z<0?-.7:.7):sin(m.ph+(m.run>1?(l.position.z<0?0:2.4):l.userData.p))*(m.run>1?.85:.5)*r;
 const bob=abs(sin(m.ph))*.05*r;m.B.position.y=bob;m.B.rotation.x=m.hop>.05?clamp(m.jt*.05,-.25,.25)*-1:m.run>1?sin(m.ph)*.1:0;m.B.rotation.z=sin(m.ph)*.03*r;
 m.H.rotation.set(m.hp+sin(m.t*2.1)*.03+sin(m.ph*2)*.05*r,m.hy,sin(m.t*.9+m.i)*.07+(m.tilt||0));m.ey.scale.set(1+m.wide*.16,(1+m.wide*.24)*(sh>.5?.07:1),1);m.ey.visible=sh<.5;m.cap.visible=!!G.eye;m.lid.visible=sh>=.5;/* a blink curves up, a flinch curves down */m.lid.rotation.z=m.shut>.5?PI:0;
 if(m.o.cat)for(const e of m.er){const s=e.userData.s;e.scale.x=s;e.rotation.set(0,0,-s*(.05+(m.run>1?.5:0)-m.wide*.12+m.shut*.4+max(0,sin(m.t*2.7+s))**14*.3))}else for(const e of m.er){const s=e.userData.s,f=max(0,sin(m.t*3.1+m.i*2+s))**12;e.rotation.set(0,s>0?0:PI,0);e.rotation.z=(-.28+m.wide*.75+f*.35-m.shut*.5-sin(m.ph*2)*.12*r)*1}
 m.tl.rotation.y=sin(m.t*(m.run||m.wide?16:7))*.5;place(m,m.s,m.u,m.h+m.hop,_q.setFromEuler(eu.set(0,m.ry,0)))}
const voice=(m,v=1)=>m.o.cat?A.growl(v):A.bleat(v,m.o.kid?780:350,.35);
/* turn a goat's head toward a point on the road, as far as a neck allows */
const lookTo=(m,s,u,h,dt,k=9)=>{const ds=s-m.s,du=u-m.u,a=atan2(-du,ds);let y=a-m.ry;y=atan2(sin(y),cos(y));m.hy=damp(m.hy,clamp(y,-1.5,1.5),k,dt);m.hp=damp(m.hp,clamp(atan2(h-m.h-1.5*m.o.k,max(1,Math.hypot(ds,du))),-.5,.9),k,dt)};
const atan2=Math.atan2;
Object.assign(A,{bleat(v=1,f=520,d=.42){const c=this.ctx;if(!c)return;const t=c.currentTime,o=c.createOscillator(),g=c.createGain(),F=c.createBiquadFilter(),l=c.createOscillator(),lg=c.createGain(),tr=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f*.86,t);o.frequency.linearRampToValueAtTime(f,t+d*.25);o.frequency.linearRampToValueAtTime(f*.82,t+d);l.frequency.value=21;lg.gain.value=.4;l.connect(lg).connect(tr.gain);tr.gain.value=.6;F.type='bandpass';F.Q.value=1.7;F.frequency.setValueAtTime(900,t);F.frequency.linearRampToValueAtTime(1900,t+d*.3);F.frequency.linearRampToValueAtTime(1300,t+d);g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.32*v,t+.04);g.gain.setValueAtTime(.3*v,t+d*.7);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(F).connect(tr).connect(g).connect(this.out);o.start(t);l.start(t);o.stop(t+d);l.stop(t+d)},
 growl(v=1){const c=this.ctx;if(!c)return;const t=c.currentTime,o=c.createOscillator(),g=c.createGain(),F=c.createBiquadFilter(),l=c.createOscillator(),lg=c.createGain(),tr=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(150,t);o.frequency.linearRampToValueAtTime(230,t+.16);o.frequency.linearRampToValueAtTime(110,t+.6);l.frequency.value=27;lg.gain.value=.45;l.connect(lg).connect(tr.gain);tr.gain.value=.55;F.type='bandpass';F.Q.value=1.1;F.frequency.setValueAtTime(420,t);F.frequency.linearRampToValueAtTime(1000,t+.18);F.frequency.linearRampToValueAtTime(380,t+.6);g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.42*v,t+.06);g.gain.exponentialRampToValueAtTime(.001,t+.62);o.connect(F).connect(tr).connect(g).connect(this.out);o.start(t);l.start(t);o.stop(t+.65);l.stop(t+.65)},
 whoa(){const c=this.ctx;if(!c)return;const t=c.currentTime,g=c.createGain();g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.5,t+.05);g.gain.setValueAtTime(.42,t+.45);g.gain.exponentialRampToValueAtTime(.001,t+.75);const o=c.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(170,t);o.frequency.linearRampToValueAtTime(310,t+.2);o.frequency.linearRampToValueAtTime(190,t+.75);for(const[a,b,q]of [[420,760,5],[800,1150,7]]){const F=c.createBiquadFilter();F.type='bandpass';F.Q.value=q;F.frequency.setValueAtTime(a,t);F.frequency.linearRampToValueAtTime(b,t+.28);F.frequency.linearRampToValueAtTime(a,t+.75);o.connect(F).connect(g)}g.connect(this.out);o.start(t);o.stop(t+.8)},
 hum(){[196,247,294,247,330,294].forEach((f,i)=>this.tone(.07,.2,'triangle',f,f*.99,i*.19))}});

/* ---------- the trucker, in a cut-away cab built for his close-ups ---------- */
const cabSet=(()=>{const T=new THREE.Group(),b=new Bake(),sk='#e2a37c',S={surf:[.62,0]},K={surf:[.85,0]};
 /* cab: seat, back wall, pillars, roof, dash. The windscreen is left out, because that is where the camera sits */
 b.box(1.9,1.5,.08,'#5b2a22',0,.55,.78,K).box(2.05,.1,1.7,'#e8dcc4',0,1.42,.05,K).box(2.05,.16,.12,'#b51d16',0,1.36,-.78);for(const s of [-1,1])b.box(.09,1.15,.1,'#b51d16',s*1,.86,-.74,{rx:-.16}).box(.09,1.6,.12,'#b51d16',s*1,.6,.7).box(.07,.72,1.5,'#7a3227',s*1.01,-.02,0,K);
 b.box(.78,1.05,.2,'#3a3f45',0,.34,.55,K).box(.46,.3,.16,'#3a3f45',0,.98,.55,K);b.box(2,.2,.4,'#2a2220',0,-.02,-.72,K);
 /* torso: plaid shirt and a work vest */
 b.add(new THREE.SphereGeometry(1,20,14),'#b3282a',{y:.2,z:.2,sx:.38,sy:.46,sz:.27,...K});for(let i=0;i<5;i++)b.add(new THREE.TorusGeometry(.375-abs(i-2)*.03,.012,5,26),i%2?'#1c2229':'#f0d9a8',{y:.02+i*.1,z:.2,rx:PI/2,sy:.74,...K});for(const s of [-1,1])b.add(new THREE.TorusGeometry(1,.075,6,30),'#2f4a6b',{x:s*.17,y:.2,z:.2,ry:PI/2,sx:.27,sy:.43,sz:.45,...K});b.cyl(.1,.16,sk,0,.64,.17,S);
 const ms=(g,p,m=M.matte)=>{const x=new THREE.Mesh(g,m);p.add(x);return x};ms(b.done(),T);
 const H=new THREE.Group();H.position.set(0,.72,.14);H.rotation.order='YXZ';T.add(H);const h=new Bake();
 h.add(new THREE.SphereGeometry(1,26,20),sk,{y:.17,sx:.215,sy:.25,sz:.22,...S}).add(new THREE.SphereGeometry(1,18,12),sk,{y:.05,z:-.05,sx:.175,sy:.13,sz:.17,...S}).add(new THREE.SphereGeometry(.062,16,12),'#e88f6c',{y:.13,z:-.235,sx:1.05,sz:1.05,...S});
 for(const s of [-1,1])h.add(new THREE.SphereGeometry(.06,12,10),sk,{x:s*.215,y:.15,sx:.5,...S}).add(new THREE.SphereGeometry(.055,12,8),'#ea8c70',{x:s*.125,y:.1,z:-.175,sz:.35,ry:-s*.6,...S}).add(new THREE.SphereGeometry(1,12,10),'#6b4326',{x:s*.17,y:.15,z:.06,sx:.06,sy:.1,sz:.14,...K});
 h.add(new THREE.SphereGeometry(1,16,10),'#6b4326',{y:.14,z:.1,sx:.2,sy:.16,sz:.15,...K});ms(h.done(),H);
 const mu=new Bake();for(const s of [-1,1])mu.add(new THREE.SphereGeometry(1,16,10),'#6b4326',{x:s*.062,y:0,z:0,sx:.085,sy:.036,sz:.04,rz:-s*.28,...K});const must=ms(mu.done(),H);must.position.set(0,.065,-.222);
 const cp=new Bake();cp.add(new THREE.SphereGeometry(1,24,12,0,TAU,0,PI/2),'#1f6fd0',{sx:.235,sy:.2,sz:.24,...K}).add(new THREE.CylinderGeometry(.19,.19,.018,24,1,false,PI/2,PI),'#174f96',{z:-.17,y:.012,sz:1.05,rx:.12,...K}).box(.2,.12,.02,'#fff4dc',0,.095,-.212,{rx:.42,...K}).box(.1,.03,.024,'#d3261b',0,.1,-.216,{rx:.42,...K});const cap=ms(cp.done(),H);cap.position.set(0,.27,.005);
 const eyes=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(s*.082,.185,-.185);H.add(e);const w=new Bake(),p=new Bake();w.add(new THREE.SphereGeometry(.05,18,14),'#fffef9',{sz:.6,surf:[.12,0]});p.add(new THREE.SphereGeometry(.022,14,10),'#2d6a8a',{sz:.5,surf:[.1,0]}).add(new THREE.SphereGeometry(.013,10,8),'#0b0d10',{z:-.009,sz:.5,surf:[.05,0]}).add(new THREE.SphereGeometry(.006,8,6),'#ffffff',{x:.009,y:.009,z:-.014,glow:.8});e.w=ms(w.done(),e,M.car);e.p=ms(p.done(),e,M.car);e.p.position.z=-.027;const l=new Bake();l.add(new THREE.SphereGeometry(.053,16,8,0,TAU,0,PI/2),sk,{sz:.66,...S});e.l=ms(l.done(),e);const r=new Bake();r.add(new THREE.SphereGeometry(1,12,8),'#6b4326',{sx:.052,sy:.014,sz:.018,...K});e.b=ms(r.done(),e);e.s=s;return e});
 const mo=new Bake();mo.add(new THREE.SphereGeometry(1,20,14),'#3c0f12',{sx:.06,sy:.06,sz:.03,...S}).add(new THREE.SphereGeometry(1,14,10),'#e06a6a',{y:-.03,z:-.008,sx:.038,sy:.022,sz:.026,...S}).box(.06,.013,.02,'#ffffff',0,.045,-.014,S);const mouth=ms(mo.done(),H);mouth.position.set(0,.01,-.2);
 /* wheel and arms turn together, so the hands never leave the rim */
 const sw=new THREE.Group();sw.position.set(0,.16,-.42);sw.rotation.x=-.45;T.add(sw);const w=new Bake();w.add(new THREE.TorusGeometry(.27,.022,10,36),'#17191b',{surf:[.45,0]}).cyl(.06,.04,'#c9ced1',0,0,0,{rx:PI/2});for(let i=0;i<3;i++)w.box(.24,.03,.014,'#9aa1a6',cos(i*TAU/3+PI/2)*.13,sin(i*TAU/3+PI/2)*.13,0,{rz:i*TAU/3+PI/2});for(const s of [-1,1])w.add(new THREE.SphereGeometry(.062,14,10),sk,{x:s*.25,y:.1,z:-.005,sy:1.1,...S});const rim=ms(w.done(),sw);
 const armG=(()=>{const a=new Bake();a.cyl(.075,1,'#b3282a',0,.5,0,{r2:.058,seg:12,...K});for(const y of [.2,.45,.7])a.cyl(.078-y*.012,.03,'#f0d9a8',0,y,0,{seg:12,...K});return a.done()})(),arms=[-1,1].map(s=>{const a=ms(armG,T);a.userData.s=s;return a});
 const fr=new Bake();fr.cyl(.004,.3,'#30363a',0,.22,0);for(let i=0;i<3;i++)fr.add(new THREE.ConeGeometry(.075-i*.016,.09,10),'#2f8a3a',{y:i*.045-.02,sz:.25,...K});const fresh=ms(fr.done(),T);fresh.position.set(.52,1.02,-.6);
 const P=V(),Q=V(),Y=V(0,1,0);
 /* fear 0 calm … 1 terrified; turn = steering angle; blink 0..1 */
 T.pose=(o)=>{const f=o.fear||0;H.rotation.set(o.nod||0,o.yaw||0,o.tilt||0);H.position.set((o.lean||0)*.14,.72+(o.up||0),.14-f*.03);cap.position.y=.27+(o.cap||0);cap.rotation.z=(o.cap||0)*1.5;
  for(const e of eyes){const k=1+f*.42;e.w.scale.setScalar(k);e.p.scale.setScalar(1-f*.22);e.p.position.set((o.lx||0)*.018,(o.ly||0)*.016,-.027*k-f*.004);e.l.scale.setScalar(k);e.l.rotation.x=lerp(.42,1.3,f)-(o.blink?1.5:0);e.b.position.set(0,.064+f*.045,-.02);e.b.rotation.z=e.s*lerp(.1,-.42,f)}
  mouth.scale.set(lerp(.75,1.12,o.mouth||0),max(.05,o.mouth||0)*1.35,1);mouth.position.y=.012-.05*(o.mouth||0);mouth.visible=(o.mouth||0)>.04;must.position.y=.065+(o.mouth||0)*.014;must.rotation.z=o.wig||0;rim.rotation.z=o.turn||0;fresh.rotation.z=o.sway||0;fresh.rotation.x=(o.sway||0)*.5;
  sw.updateMatrix();rim.updateMatrix();for(const a of arms){const s=a.userData.s;P.set(s*.34,.42,.14);Q.set(s*.25,.1,.02).applyMatrix4(rim.matrix).applyMatrix4(sw.matrix);a.position.copy(P);Q.sub(P);a.scale.set(1,Q.length(),1);a.quaternion.setFromUnitVectors(Y,Q.normalize())}};
 T.traverse(x=>{if(x.isMesh)x.castShadow=false});T.pose({});T.visible=false;scene.add(T);return T})();

/* ---------- the herd: goats in the opening, goats met on the road ---------- */
let herd=[];const goatSignT=mk(256,256,(g,w)=>{g.translate(w/2,w/2);g.rotate(PI/4);g.fillStyle='#15191b';g.beginPath();g.roundRect(-88,-88,176,176,16);g.fill();g.fillStyle='#ffc917';g.beginPath();g.roundRect(-81,-81,162,162,12);g.fill();g.rotate(-PI/4);g.fillStyle='#15191b';const e=(x,y,a,b,r=0)=>{g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()};
 for(const[x,y,k]of [[-14,4,1],[46,30,.55]]){g.save();g.translate(x,y);g.scale(k,k);e(6,0,38,22);e(-30,-26,13,22,-.5);e(-42,-44,18,12,-.25);e(-22,-46,12,4,.3);for(const q of [-22,-10,24,34])g.fillRect(q,10,7,38);g.lineWidth=7;g.strokeStyle='#15191b';g.beginPath();g.arc(-18,-54,17,PI,PI*1.75);g.stroke();e(44,-12,9,6,-.7);g.restore()}},{clamp:1});
const gSignM=new THREE.MeshLambertMaterial({map:goatSignT,alphaTest:.5,side:THREE.DoubleSide}),gSignP=new THREE.PlaneGeometry(2.1,2.1),gSignB=(()=>{const b=new Bake();b.box(.09,3.2,.07,'#9aa1a6',0,1.6,-.05);return b.done()})();
const badgeM={},badge=i=>badgeM[i]||(badgeM[i]=new THREE.SpriteMaterial({map:mk(128,144,g=>{g.lineJoin='round';g.fillStyle='#fff';g.beginPath();g.moveTo(44,108);g.lineTo(64,142);g.lineTo(84,108);g.fill();g.beginPath();g.arc(64,62,60,0,TAU);g.fill();g.fillStyle=JOB[i][1];g.beginPath();g.arc(64,62,51,0,TAU);g.fill();g.translate(64,62);g.fillStyle='#fff';g.strokeStyle='#fff';g.beginPath();
 if(i==1){for(let k=0;k<6;k++)g.lineTo(cos(k*TAU/6)*35,sin(k*TAU/6)*35);g.closePath();g.moveTo(15,0);g.arc(0,0,15,0,TAU,true)}
 else if(i==4){g.moveTo(9,-38);g.lineTo(-23,6);g.lineTo(-3,6);g.lineTo(-10,38);g.lineTo(23,-9);g.lineTo(3,-9);g.closePath()}
 else if(i==0){g.moveTo(2,-39);g.bezierCurveTo(6,-16,28,-10,26,14);g.bezierCurveTo(25,30,12,37,0,37);g.bezierCurveTo(-14,37,-27,28,-26,11);g.bezierCurveTo(-25,-2,-16,-8,-13,-19);g.bezierCurveTo(-8,-14,-5,-10,-4,-5);g.bezierCurveTo(2,-14,4,-26,2,-39)}
 else{g.moveTo(0,33);g.bezierCurveTo(-46,2,-34,-31,-15,-29);g.bezierCurveTo(-5,-28,0,-19,0,-14);g.bezierCurveTo(0,-19,5,-28,15,-29);g.bezierCurveTo(34,-31,46,2,0,33)}g.fill()},{clamp:1}),transparent:true,depthWrite:false,fog:false}));
/* a bandana in the job's colour, so you can tell who is running with you from behind */
const scarfG=(()=>{const b=new Bake(),c='#ffffff',F={surf:[.8,0]};b.add(new THREE.TorusGeometry(.245,.055,8,26),c,{y:1.24,z:-.58,rx:PI/2+.55,sy:1.12,...F}).add(new THREE.ConeGeometry(.17,.3,3),c,{y:1.02,z:-.8,rx:PI+.25,sz:.3,...F}).add(wool(.08,.06,.06,.1),c,{y:1.38,z:-.33,...F});for(const s of [-1,1])b.add(new THREE.ConeGeometry(.055,.24,6),c,{x:s*.1,y:1.38,z:-.22,rx:-PI/2-.2,ry:s*.5,sy:1,...F});return b.done()})(),scarfM={};
const scarf=i=>{if(!JOB[i])return new THREE.Group();if(!scarfM[i]){scarfM[i]=M.fur.clone();scarfM[i].onBeforeCompile=M.fur.onBeforeCompile;scarfM[i].customProgramCacheKey=M.fur.customProgramCacheKey;scarfM[i].color.set(JOB[i][1])}return new THREE.Mesh(scarfG,scarfM[i])};
const goatSign=()=>{const m=new THREE.Group(),p=new THREE.Mesh(gSignP,gSignM);p.position.y=2.9;m.add(new THREE.Mesh(gSignB,M.matte),p);return m};
function clearHerd(){for(const q of herd)scene.remove(q.m);herd=[];cabSet.visible=false;G.foc=null;G.shot9=-1;G.slo=0;G.eye=null}
const addGoat=(i,st,s,u,o={})=>{const m=makeGoat(i);Object.assign(m,{s,u,...o});scene.add(m);if(st=='deco')m.traverse(x=>x.castShadow=false);const q={m,st,t:0,...o.q};herd.push(q);return q};
const addSign=(s,u)=>{const m=goatSign();scene.add(m);place(m,s,u,floorAt(s,u));herd.push({m,st:'sign',s})};
const FAM=[[12.6,-2.3],[11.5,-.9],[12.4,.5],[11.3,2.2]];
function family(){for(let i=0;i<4;i++)addGoat(i,'cine',FAM[i][0],FAM[i][1]);addSign(5,9)}

/* The opening, before the skid (t<0): they amble across, the littlest stops to look, the trucker hums, everybody notices everybody.
   Returns true while it owns the camera. */
const CUTS=[-7,-4.9,-3.3,-1.75,-.95,0];const gT=V();let bleatN=0;
function goatCine(dt,t,p,c,l){const wide=cam.aspect>1,fv=(a,b)=>wide?b:a,Q=herd.filter(q=>q.st=='cine').map(q=>q.m);if(Q.length<4)return 0;
 /* acting */
 const walk=t<-1.75,cr=t>1.4&&!G.rel,[ma,pi,cl,bi]=Q;Q.forEach((m,i)=>{const stop=i==3?-4.75:-1.75,k=max(0,stop-t),go=t<stop;m.u=FAM[i][1]+k*(i==3?1.5:1.05)+(cr||G.rel?0:0);if(cr||G.rel)m.u=damp(m.pu??m.u,lerp(FAM[i][1],FAM[0][1]+[0,.75,1.1,1.75][i],.9),5,dt);m.pu=m.u;
  m.run=go?.9:cr&&abs(m.u-(FAM[0][1]+[0,.75,1.1,1.75][i]))>.25?1:0;m.ry=go?PI/2:damp(m.ry||PI/2,i==3&&t<-1.75?PI*.62:PI*[.8,.9,1.05,.95][i],7,dt);
  m.wide=damp(m.wide,t>-1.6?1:0,16,dt);m.shut=t>2.2&&!G.rel?1:0;m.tilt=damp(m.tilt||0,i==3&&t>-4.5&&t<-2?.28*sin((t+4.5)*2.6):0,8,dt);
  if(G.rel){m.bl=1;m.wide=1;lookTo(m,W.s,W.u,W.h+1,dt/max(G.ts,.05),9);if(W.s>m.s+3.4+i*.5&&m.hop<=0){m.jt=4.6;m.hop=.001}}
  else if(go){lookTo(m,m.s-4,m.u-3+(i==0&&t<-5.6?8:0),m.o.k*1.3,dt,5)}else if(i==3&&t<-1.75)lookTo(m,m.s-1.6,m.u-1.5,1,dt,7);else if(t>2)lookTo(m,m.s-3,m.u,.3,dt,9);else lookTo(m,m.s-20,1,1.5,dt,12);stepGoat(m,dt)});
 const bl=(k,at,f,d)=>{if(bleatN==k&&t>at){bleatN++;A.bleat(.8,f,d)}};if(t<-6.9)bleatN=0;bl(0,-6.3,330,.5);bl(1,-4,760,.4);bl(2,-1.65,800,.3);bl(3,-1.5,340,.5);
 /* camera */
 if(G.rel)return flyCam(c,l,Q);
 const sh=t<0?CUTS.findIndex((x,i)=>t>=x&&t<CUTS[i+1]):t>2.2&&t<2.72?6:-1;if(sh!=G.shot9){G.shot9=sh;P1.age=0;if(sh==2)A.hum();if(sh==4)A.whoa();if(sh==3)A.horn()}
 const cab=sh==2||sh==4;cabSet.visible=cab;truck.visible=!cab;if(sh<0){G.foc=null;return 0}
 const x=sh==6?(t-2.2)/.52:(t-CUTS[sh])/(CUTS[sh+1]-CUTS[sh]);
 if(sh==0){world(3.6+x*1.6,-3.2+x*.6,.8+x*.1,c,Fc);world(12,lerp(3.7,1.7,x),.95,l,Fc);G.fov=fv(50,34);world(12,1,0,G.foc=gT,Fc)}
 else if(sh==1||sh==3){const m=bi,h=1.05*m.o.k*1.32;m.updateMatrixWorld(true);const hd=m.H.localToWorld(tv2.set(0,.13,-.15));if(sh==1){world(m.s-1.75+x*.3,m.u-1.35+x*.2,h+.02,c,Fc);l.copy(hd);G.fov=fv(lerp(46,38,x),lerp(30,25,x))}else{const z=1-(1-x)**4;world(lerp(3.6,9.1,z),lerp(.6,1.5,z),lerp(1.2,.86,z),c,Fc);world(12,.7,.85,l,Fc);l.lerp(hd,sm(0,.8,z));G.fov=fv(lerp(54,28,z),lerp(38,20,z))}world(m.s,m.u,0,G.foc=gT,Fc)}
 else if(cab){const s=-62+27*(t+3.3)*.8,sw=sin(t*2.3);place(cabSet,s,1.2,1.75+sin(t*17)*.006);const f=sh==4?1:sm(.62,.86,x),y=sh==4?sm(.18,.34,x):0;
  cabSet.pose({fear:sh==4?1:f*.75,mouth:sh==4?.35+.65*y+sin(t*40)*.05:f*.4+(f<.1?max(0,sin(t*16))*.16:0),nod:sh==4?-.05:sin(t*8.2)*.05*(1-f),yaw:sh==4?-y*.25:sw*.12*(1-f),tilt:sh==4?-y*.2:sin(t*4.1)*.08*(1-f),turn:sh==4?-y*1.9+sin(t*30)*.05:sin(t*2)*.12,cap:sh==4?.03+.16*sin(clamp((x-.15)/.7)*PI):0,lean:sh==4?-y*.7:sw*.1,up:sh==4?.03:f*.02,sway:sh==4?sin(t*9)*.7:sin(t*3)*.2,lx:sh==4?0:sw*.8*(1-f),ly:f*-.2,blink:sh==2&&x>.3&&x<.36,wig:f<.1?sin(t*16)*.05:0});
  const z=sh==4?sm(0,.3,x):sm(.6,.8,x);world(s+1.62-z*.22,1.2+.22,2.62,c,Fc);world(s,1.2,2.5+z*.05,l,Fc);G.fov=fv(sh==4?54-z*5:56-z*9,sh==4?40-z*4:42-z*7);if(sh==4&&!CALM){c.y+=sin(t*47)*.012;c.x+=sin(t*39)*.012}G.foc=cabSet.position}
 else{world(7.6+x*.5,-1.4,.8,c,Fc);world(12,-1.3,.78,l,Fc);G.fov=fv(44,28);if(!CALM)c.y+=sin(t*61)*.02;world(12,-1,0,G.foc=gT,Fc)}
 return 1}

/* The flight: one leap off the trailer and over the bonnet, one big bounce just short of the family, then clean over their heads */
const FT1=1.15,FB=6.2,FU=-1.35,FEND=1.95;
function flyStep(dt){const w=W,q=G.relT,v0=w.v;if(!G.f0)G.f0=[w.s,w.u];const vh1=(8.5*FT1*FT1-.7)/FT1;let s,h;if(q<FT1){const k=q/FT1;s=lerp(G.f0[0],FB,k);w.u=lerp(G.f0[1],FU,sm(0,1,k));h=.7+vh1*q-8.5*q*q;w.vh=vh1-17*q}else{const q2=q-FT1;s=FB+13*q2;w.u=FU;h=10.2*q2-8.5*q2*q2;w.vh=10.2-17*q2;if(!G.fb){G.fb=1;A.thud(1.6);A.noise(.4,.3,'lowpass',1200,200);shake(.45);puff(s,w.u,.1,14,{k:1.5});sparks(s,w.u,.2,14,8);buzz(40)}}
 w.v=(s-w.s)/max(dt,1e-4);if(!(w.v>0&&w.v<40))w.v=v0;w.s=s;w.h=max(0,h);w.vu=0;w.tu=w.ts=w.u;w.air=q;w.rot-=16/WR*dt}
function flyCam(c,l,Q){const q=G.relT,wide=cam.aspect>1,fv=(a,b)=>wide?b:a;if(!G.full){G.slo=0;G.foc=null;return 1}
 const n=q<.25?10:q<1.24?11:q<1.5?12:q<FEND?13:14;if(n!=G.shot9){G.shot9=n;P1.age=0;if(n==12){A.tone(.55,1.6,'sine',92,38);A.noise(.4,3,'bandpass',180,1000,1.3)}if(n==13){A.noise(.45,1.2,'bandpass',1400,260,1.4);A.bleat(.6,760,.6)}}
 G.slo=[.3,.5,.095,.23,0][n-10];G.eye=n==12?Q[3]:null;world(12,-1,0,G.foc=gT,Fc);
 if(n==11){const x=(q-.25)/.99;world(17.6-x*.9,-.1,2.55-x*.35,c,Fc);world(8,lerp(-1.9,-1.4,x),1+W.h*.3,l,Fc);G.fov=fv(50,34)}
 else if(n==12){const x=(q-1.24)/.26,z=sm(.3,.62,x),m=Q[3];m.updateMatrixWorld(true);const hd=m.H.localToWorld(gT2.set(0,.2,-.2));world(lerp(8.75-x*.2,m.s-1.5,z),lerp(.75,m.u-.12,z),lerp(1.55,1.3,z),c,Fc);world(11.9,-1.35,1.08,l,Fc);l.lerp(hd,z);G.fov=fv(lerp(60,40,z)-x*4,lerp(42,27,z)-x*3)}
 else if(n==13){const x=(q-1.5)/(FEND-1.5);world(10.4+x*1.2,5.2,.75,c,Fc);world(lerp(11.4,14,x),-1.2,wide?2.35:2.05,l,Fc);G.fov=fv(60,46)}
 return 1}
const gT2=V();

/* on the road: roll close to a goat and it joins with a headbutt; all four together start a stampede */
const STAM=[[4.5,-3.1],[8,-1.15],[8.6,1.15],[5,3],[11.5,0]];
function herdStep(dt){const g=G,w=W,run=g.mode=='run';
 if(run){while(g.gNext<w.s+150){let s=g.gNext;const n=g.gi++,sd=h1(n,71)<.62?1:-1,u=sd>0?6.5:-5.35;for(let k=0;k<6&&objs.some(o=>!o.dead&&abs(o.s-s)<6+o.l&&abs(o.u-u)<o.w+.9);k++)s+=7;{const free=CREW.filter(i=>!herd.some(q=>q.m.i==i&&(q.st=='join'||q.st=='pal'))&&!(i==3&&g.bis));const who=free[n<2?0:floor(h1(n,79)*free.length)]??1,q=addGoat(who,'pal',s,u,{ry:PI+sd*.35}),h=q.hrt=new THREE.Sprite(badge(who));h.scale.set(1.7/q.m.o.k,1.91/q.m.o.k,1);q.m.add(h);q.m.B.add(scarf(who))}addSign(s-30,9);g.gNext+=158+h1(n,72)*46}
  /* others just live here */
  while(g.dNext<w.s+140){const s=g.dNext,n=g.di++;g.dNext+=62+h1(n,75)*70;const sd=h1(n,73)<.7?1:-1,u=sd>0?10.6+h1(n,74)*3.4:-19-h1(n,74)*3;if(town(s,30)>.01||(sd<0&&river(s)>.02)||[-1,0,1].some(k=>{const q=lot(floor(s/LOT)+k);return q&&abs(q.s-s)<16}))continue;const f=1+floor(h1(n,76)*3);addGoat(h1(n,77)<.6?0:f,'deco',s,u,{h:hill(s,u)-.08,ry:PI+sd*(.4+h1(n,78))});if(h1(n,77)<.6)addGoat(f,'deco',s+1.5,u+sd*.9,{h:hill(s+1.5,u+sd*.9)-.05,ry:PI+sd*.9})}}
 if(g.stm>0){g.stm-=dt;for(const o of objs){const ds=o.s-w.s;if(!o.dead&&ds>-1&&ds<14&&abs(o.u-w.u)<4.4+o.w){smashObj(o,'ram',w.v+6);let b=null;for(const q of herd)if(q.st=='stam'&&(!b||abs(q.m.u-o.u)<abs(b.m.u-o.u)))b=q;if(b&&b.m.hop<=0){b.m.jt=4;b.m.hop=.001}}}if(g.stm<=0){call('Good herd',0,'See you down the road');for(const q of herd)if(q.st=='stam'){q.st='off';q.t=0}}}
 for(const q of herd){const m=q.m;if(q.st=='sign'||q.st=='cine'&&!run)continue;const ds=m.s-w.s;q.t+=dt;
  if(q.st=='cine'){m.wide=.6;m.shut=0;lookTo(m,w.s,w.u,w.h+.8,dt);if(m.hop<=0&&w.s>m.s+2){m.jt=4.4;m.hop=.001}}
  else if(q.st=='pal'){const near=ds<75;q.hrt.position.y=(2.35*q.m.o.k+.75+sin(g.t*4)*.12)/q.m.o.k;m.wide=damp(m.wide,near?.7:0,6,dt);lookTo(m,w.s,w.u,w.h+.8,dt);if(near&&ds>-14&&m.hop<=0){m.jt=3.9;m.hop=.001}if(!q.b&&ds<34&&ds>0){q.b=1;voice(m,.8)}
   if(run&&abs(ds)<2+w.v*dt&&abs(m.u-w.u)<2.6*w.sc&&w.h<2.8)joinGoat(q)}
  else if(q.st=='deco'){lookTo(m,w.s,w.u,1,dt,5);if(ds<26&&ds>-4&&m.i&&m.hop<=0){m.jt=3.6;m.hop=.001}}
  else if(q.st=='join')helper(q,m,dt,run);
  else if(q.st=='stam'){const k=STAM[m.i];m.run=2;m.ry=damp(m.ry,0,12,dt);m.hy=damp(m.hy,0,8,dt);m.hp=damp(m.hp,-.35,8,dt);m.s=damp(m.s,w.s+k[0]+sin(g.t*2+m.i*2)*.7,7,dt)+w.v*dt*.8;m.u=damp(m.u,clamp(w.u+k[1]*(.4+.6*w.sc),LEFT-.1,RIGHT+.1),7,dt);if(rnd()<dt*22)puff(m.s-.5,m.u,.05,1,{vs:w.v*.4,k:.6,a:.4});if(m.hop<=0&&rnd()<dt*1.1){m.jt=3.6;m.hop=.001}}
  else if(q.st=='off'){const sd=m.u>.7?1:-1;m.run=2;m.ry=damp(m.ry,-sd*.9,8,dt);m.s+=max(9,w.v*.8)*dt;m.u+=sd*9*dt;const f=floorAt(m.s,m.u);if(abs(m.u-.7)>5.5&&m.hop<=0&&q.t<1){m.jt=6.5;m.hop=.001}m.h=damp(m.h,f,9,dt);if(q.t>2.2)q.dead=1}
  stepGoat(m,dt)}
 herd=herd.filter(q=>{if(!q.dead&&(q.st=='cine'&&!run||(q.s??q.m.s)>w.s-24))return 1;scene.remove(q.m);return 0})}
/* The crew runs beside you, and each one minds its own job.
   Pip: one missed nut at a time, so a magnet still beats him · Dusty: any booster you jump over or steer past
   Mama: knocks things out of your lane, which charges BURN or keeps it burning · Biscuit: one big push when you are about to stop */
const HSL=[[2.6,-2.7],[2.2,2.6],[5,0],[5.6,-1.8],[5,2.5]];
const crew=()=>herd.filter(q=>q.st=='join');
const hand=T=>{T.gt=1;T.s=W.s+W.v*.03;T.u=W.u;T.h=W.h+WR*W.sc};
/* will the wheel miss this booster on its present line and arc? */
const willMiss=p=>{const w=W,ds=p.s-w.s,k=ds/max(w.v,4),h=w.h>.05||w.vh>0?max(0,w.h+w.vh*k-8.5*k*k):0;return ds<-1.6||(ds<w.v*.32&&(h>2.9||min(abs(p.u-w.u),abs(p.u-w.tu))>1.15+.62*w.sc))};
function helper(q,m,dt,run){const g=G,w=W,i=m.i,sl=HSL[i];q.cd=(q.cd||0)-dt;
 if(i==3&&run&&w.v<6.5&&!g.od&&g.nitro<=0&&w.h<.3){m.s=w.s-1.7;m.u=w.u;m.ry=0;m.run=2;m.jt=4;m.hop=.001;w.v+=8;g.nitro=.5;g.lowT=g.t;voice(m);A.boost();shake(.3);buzz(30);puff(w.s-1,w.u,.2,10,{vs:4});call('Biscuit saves you',1,'One big push');q.st='off';q.t=0;g.bis=w.s;return}
 const go=run&&w.v>2.5;m.run=go?2:0;if(!go){lookTo(m,w.s,w.u,1,dt);m.ry=damp(m.ry,atan2(m.u-w.u,w.s-m.s),5,dt);return}
 let T=q.tg,os=sl[0],ou=clamp(w.u+sl[1]*(.5+.5*w.sc),LEFT+.3,RIGHT-.3),fast=5,skip=null;
 if(i==1){if(T&&(T.dead||T.s<m.s-1.6||T.s-w.s>26||g.mag>0))T=q.tg=null;
  if(!T&&q.cd<=0&&!(g.mag>0)){let b=1e9;for(const n of nuts){const ds=n.s-w.s;if(ds>28)break;if(n.dead||ds<4||abs(n.u-w.u)<1.5)continue;const k=abs(n.s-m.s)*.4+abs(n.u-m.u);if(k<b){b=k;T=n}}q.tg=T}
  if(T){os=clamp(T.s-w.s,1.5,13);ou=T.u;fast=8;if(T.h>1.6&&T.s-m.s<4&&m.hop<=0){m.jt=6.4;m.hop=.001}
   if(abs(T.s-m.s)<1.4+w.v*dt&&abs(T.u-m.u)<1.1&&abs(T.h-m.hop-.7)<1.7){burst(T.s,T.u,T.h,5,w.v,['#ffc917','#fff4c0'],{cube:1});hand(T);q.tg=null;q.cd=.8;q.n=(q.n||0)+1}}}
 else if(i==4){if(T&&T.dead)T=q.tg=null;
  if(!T&&q.cd<=0)for(const p of picks)if(!p.dead&&p.k!='pad'&&!p.by&&willMiss(p)){p.by=1;T=q.tg=p;q.gt=0;q.car=0;m.jt=5;m.hop=.001;break}
  if(T){q.gt+=dt;fast=14;if(!q.car){os=clamp(T.s-w.s,-1,14);ou=T.u;if((abs(T.s-m.s)<1.8+w.v*dt&&abs(T.u-m.u)<1.2)||q.gt>.4){q.car=1;q.gt=0;voice(m,.8);burst(m.s,m.u,1.2,10,w.v,['#1f8fff','#bfe4ff'],{cube:1})}}
   if(q.car){os=2.2;ou=w.u+(m.u>w.u?1.5:-1.5);T.s=m.s+.8;T.u=m.u;T.h=1.25+m.hop;if(q.gt>.4&&w.h<2.4){const n={nitro:'Nitro',monster:'Monster',magnet:'Magnet'}[T.k];hand(T);q.tg=null;q.car=0;q.cd=9;q.n=(q.n||0)+1;setTimeout2(.05,()=>{callQ.t=9;call('Dusty caught it',1,n+' delivered')})}}}}
 else if(i==0){let o=q.ob;if(o&&(o.dead||o.s<w.s+.5))o=q.ob=null;
  if(!o&&q.cd<=0){let b=1e9;for(const x of objs){const ds=x.s-w.s;if(x.dead||x.k=='cop'||x.k=='tanker'||x.k=='cone'||ds<6||ds>13+w.v*.3||abs(x.u-w.u)>3)continue;const k=ds-(x.d.car?6:0);if(k<b){b=k;o=x}}q.ob=o}
  if(o){skip=o;os=o.s-w.s;ou=o.u;fast=9;m.hp=damp(m.hp,-.55,12,dt);if(o.s-m.s<o.l+1.5+w.v*dt&&abs(o.u-m.u)<o.w+.9){smashObj(o,'ram',w.v+5);voice(m,.8);shake(.12);m.jt=4.4;m.hop=.001;q.ob=null;q.cd=5.5;q.n=(q.n||0)+1;if(g.od>0&&(g.odx||0)<2){g.od+=.5;g.odx=(g.odx||0)+.5;pop('BURN +',m.s,m.u,2,28,'#ff9a3d')}else if(!g.od)g.heat=min(1,g.heat+.05)}}}
 for(const o of objs){const ds=o.s-m.s;if(o===skip||o.dead||ds<-2||ds>9+o.l||abs(o.u-ou)>o.w+.55)continue;const a=o.u-o.w-.8,b=o.u+o.w+.8;ou=(abs(a-m.u)<abs(b-m.u)&&a>LEFT)||b>RIGHT?a:b;if(ds<3.5+o.l&&abs(o.u-m.u)<o.w+.4&&m.hop<=0){m.jt=7.6;m.hop=.001}break}
 const u0=m.u;m.s=damp(m.s,w.s+os,max(6,fast*.8),dt)+w.v*dt*.8;m.u=damp(m.u,ou,fast,dt);m.ry=damp(m.ry,clamp((u0-m.u)/max(dt,1e-3)*.06,-.7,.7),10,dt);m.hy=damp(m.hy,0,8,dt);if(!skip)m.hp=damp(m.hp,-.1,8,dt);m.wide=damp(m.wide,.3,4,dt);
 if(m.hop<=0&&rnd()<dt*.7){m.jt=3.8;m.hop=.001}}
function joinGoat(q){const g=G,w=W,m=q.m;g.gc++;q.st='join';m.remove(q.hrt);q.t=0;m.jt=6;m.hop=.001;m.wide=.5;g.nitro=max(g.nitro,.3);w.v=min(62,w.v+1.5);g.lowT=g.t;if(!g.od)g.heat=min(1,g.heat+.12);g.pts+=500*g.mult;g.got+=3;
 voice(m);A.power();A.boost();buzz(20);burst(m.s,m.u,1,16,w.v,[JOB[m.i][1],'#ffffff','#fff4dc'],{cube:1});pop('+'+fmt(500*g.mult),m.s,m.u,1.6,26,'#ffb3c8');
 const all=CREW.every(i=>i==3&&g.bis||herd.some(q=>q.st=='join'&&q.m.i==i));if(!all)call(m.o.n+' joined',1,JOB[m.i][0]);else{g.stm=9;g.gNext=max(g.gNext,w.s+420);for(const o of herd)if(o.st=='join'||o.st=='off')o.dead=1;for(let i=0;i<5;i++)addGoat(i,'stam',w.s+STAM[i][0]-3,w.u+STAM[i][1]*1.4,{ry:0,run:2}).m.B.add(scarf(i));flash(.3);A.horn();call('Stampede',1,'The herd clears your road')}}

