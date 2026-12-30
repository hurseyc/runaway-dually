import re,os
H=os.path.dirname(os.path.abspath(__file__))+'/'
t=open(H+'orig.html').read()
rd=lambda f:open(H+f).read().rstrip('\n')
def rep(a,b,n=1):
    global t
    c=t.count(a)
    assert c==n,(c,a[:90])
    t=t.replace(a,b)
def line(start,new,after=None):
    """replace the single line that begins with start"""
    global t
    L=t.split('\n');k=[i for i,l in enumerate(L) if l.startswith(start)]
    assert len(k)==1,(len(k),start)
    L[k[0]]=new;t='\n'.join(L)
def span(a,b,new):
    """replace from the line starting a up to (not including) the line starting b"""
    global t
    L=t.split('\n');i=[k for k,l in enumerate(L) if l.startswith(a)];assert len(i)==1,(len(i),a)
    j=[k for k,l in enumerate(L) if k>i[0] and l.startswith(b)][0]
    L[i[0]:j]=new.split('\n');t='\n'.join(L)
# renderer
rep("antialias:true,powerPreference","antialias:false,powerPreference")
rep("R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.08;","R.toneMapping=THREE.NoToneMapping;/* tone mapping happens in the lens pass */")
rep("new THREE.PerspectiveCamera(64,1,.25,1100)","new THREE.PerspectiveCamera(64,1,.25,1200)")
rep("let dpr=min(window.devicePixelRatio||1,2);","""/* picture quality: 3 = everything, 0 = bare. Remembered per device; 'gq' is the player's own choice */
const COARSE=matchMedia('(pointer:coarse)').matches;let QL=S.gq=='high'?3:S.gq=='low'?1:S.q??(COARSE?2:3);const LOWQ=()=>QL<2;
let dpr=min(window.devicePixelRatio||1,[1,1.2,1.5,2][QL]);""")
# shared inputs + materials
line("const NU={value:noiseT}","const NU={value:noiseT},wetU={value:.7};")
span("const addTo=","const surfPatch=",[l for l in t.split('\n') if l.startswith('const addTo=')][0]+'\n'+rd('a_shared.js'))
span("const wetPatch=","const M={",rd('b_patches.js'))
rep("clearcoatRoughness:.03,envMapIntensity:1.35})))","clearcoatRoughness:.03,envMapIntensity:1.35}))),'step(.45,vSurf.y)*step(vSurf.x,.25)','c')")
rep(" car:surfPatch("," car:ssrPatch(surfPatch(")
rep(" road:wetPatch("," road:ssrPatch(wetPatch(")
rep("vertexColors:true,roughness:.85,metalness:0,envMapIntensity:1})),","vertexColors:true,roughness:.85,metalness:0,envMapIntensity:1})),'max(pud,.35*lineP*wet)','r'),")
rep(" conc:new THREE."," range:rangePatch(new THREE.MeshLambertMaterial({map:rockT,normalMap:rockN,normalScale:new THREE.Vector2(1.5,1.5),vertexColors:true})),\n steel:steelPatch(new THREE.MeshStandardMaterial({color:0xc6cbd0,vertexColors:true,metalness:1,roughness:.3,envMapIntensity:1.25,side:THREE.DoubleSide})),\n town:townPatch(new THREE.MeshStandardMaterial({vertexColors:true,envMapIntensity:.9})),\n conc:new THREE.")
rep(" leaf:grain(new THREE.MeshLambertMaterial({vertexColors:true}),'.62','.5','1.4',2),"," leaf:swayPatch(grain(new THREE.MeshLambertMaterial({vertexColors:true}),'.62','.5','1.4',2),'.02'),\n still:grain(new THREE.MeshLambertMaterial({vertexColors:true}),'.62','.5','1.4',2),")
rep(" tuft:new THREE.MeshLambertMaterial({map:tuftT,alphaTest:.45,side:THREE.DoubleSide}),"," tuft:null,")
rep("toneMapped:false}),\n shadow:","toneMapped:false}),\n shadow:")
rep("const M={","""/* far ranges: thinner haze than the road, tinted by the sun, and the far edge rises out of the horizon instead of popping in */
const hazeU={hz:{value:1},hc:{value:new THREE.Color()},hs:{value:new THREE.Color()},hd:{value:new THREE.Vector3(0,1,0)}};
const rangePatch=(m,card)=>addTo(m,'range'+(card?1:0),s=>{Object.assign(s.uniforms,hazeU);vwp(s);s.vertexShader=s.vertexShader.replace('#include <project_vertex>',`vec4 mvPosition=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 mvPosition=instanceMatrix*mvPosition;
 #endif
 mvPosition=modelMatrix*mvPosition;float hd0=length(mvPosition.xz-cameraPosition.xz);mvPosition.y-=smoothstep(540.,690.,hd0)*70.;vWp=mvPosition.xyz;mvPosition=viewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;`);
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\\nuniform float hz;uniform vec3 hc,hs,hd;').replace('#include <fog_fragment>','{vec3 v=vWp-cameraPosition;float l=length(v),f=1.-exp(-pow(l*.0021*hz,1.25)*exp(-max(v.y,0.)*.006));float g=pow(max(dot(v/l,hd),0.),6.);gl_FragColor.rgb=mix(gl_FragColor.rgb,hc+hs*g*.35,f);}');});
const M={""")
# rubber
rep("normalMap:tyreN,roughness:/donut|melon|cheese|gold/.test(id)?.22:.5,metalness:0,envMapIntensity:1.5,","normalMap:t.nm||tyreN,normalScale:new THREE.Vector2(t.nm?1.5:1,t.nm?1.5:1),roughness:/donut|melon|cheese|gold/.test(id)?.22:.5,metalness:0,envMapIntensity:t.nm?1:1.5,")
rep("m.userData.base=m.emissiveIntensity}","m.userData.base=m.emissiveIntensity;if(t.nm)rubber(m)}")
rep("function dressWheel(W,id){","""/* rubber: matte and dusty in the grooves, scuffed on the tread face, a little sheen on the sidewall */
const rubber=m=>addTo(m,'rub',s=>{s.uniforms.N=NU;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\\nuniform sampler2D N;').replace('#include <roughnessmap_fragment>','float rl=dot(diffuseColor.rgb,vec3(.33)),rn=texture2D(N,vMapUv*vec2(9.,3.)).b,tread=smoothstep(.24,.3,vMapUv.y)*smoothstep(.76,.7,vMapUv.y);float roughnessFactor=mix(.56+.2*rn,mix(.98,.7+.24*rn,smoothstep(.006,.03,rl)),tread);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.13,.1),(.1+.3*(1.-smoothstep(.006,.03,rl)))*smoothstep(.35,.7,rn)*tread);')});
function dressWheel(W,id){""")
rep("if(/neon|magma/.test(st||''))em=mk(1024,320,(g,w,h)=>draw(g,w,h,1));return{map,em}","if(/neon|magma/.test(st||''))em=mk(1024,320,(g,w,h)=>draw(g,w,h,1));let nm=null;if(!st||st=='ww'){/* carve the tread: painted grooves become real depth */const w=1024,h=320,a=map.image.getContext('2d').getImageData(0,0,w,h).data,H=(x,y)=>{const i=((clamp(y,0,h-1)|0)*w+((x+w)%w))*4;return y>h*.26&&y<h*.74?a[i]/70:min(1,a[i]/160)};nm=mk(w,h,g=>pix(g,w,h,(x,y)=>{const n=(h2(x,y)-.5)*.12,p=(H(x+1,y)-H(x-1,y))*1.1+n,q=(H(x,y+1)-H(x,y-1))*1.1+n,l=1/sqrt(p*p+q*q+1);return[(-p*l*.5+.5)*255,(q*l*.5+.5)*255,(l*.5+.5)*255]}),{data:1})}return{map,em,nm}")
# zones
MO={'Jungle Pass':"vap:.006,cov:.36,god:.42,flr:1,nt:.05,shd:.85",'Red Canyon':"vap:.0022,cov:.34,god:.6,flr:1.25,nt:.35,shd:.7",'Midnight Mile':"vap:.006,cov:.36,god:.2,flr:.5,nt:1,shd:.15",'Whiteout':"vap:.007,cov:.5,god:.35,flr:.6,nt:.2,shd:.6",'Lava Run':"vap:.006,cov:.5,god:.6,flr:.9,nt:.8,shd:.25"}
for k,v in MO.items(): rep("{name:'%s',"%k,"{name:'%s',%s,"%(k,v))
rep("wet:.75,az:2.3,el:.85","wet:.8,az:.3,el:.4")
rep("fd:.0042","fd:.0034")
rep("fd:.0043","fd:.0034")
rep("wet:.12,az:-.62,el:.27","wet:.5,az:-.24,el:.25")
rep("az:-.5,el:.4,hs:'#ffb090'","az:.26,el:.24,hs:'#ffb090'")
rep("top:'#2f7fc4',mid:'#8cc3e6',hor:'#e2ecdf',sun:'#ffe9bf',si:4.1","top:'#2a74bd',mid:'#86bbe0',hor:'#f3e3c0',sun:'#ffdfa6',si:4.4")
# the sky is drawn last, so only the pixels nothing else covers pay for it
rep("sky.renderOrder=-10;","sky.renderOrder=9;")
rep("d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}","d=position;gl_Position=(projectionMatrix*modelViewMatrix*vec4(position,1.)).xyww;}")
rep(" float a=atan(v.x,-v.z)/6.28318;"," if(y<.3){float a=atan(v.x,-v.z)/6.28318;")
rep(" c=mix(c,fogC,smoothstep(-.05,-.2,y));gl_FragColor"," c=mix(c,fogC,smoothstep(-.05,-.2,y));}gl_FragColor")
# sky: carved ranges, soft HDR sun
rep("float h1=.03+.17*texture2D(N,vec2(a*2.+.1,.13)).r+.03*texture2D(N,vec2(a*9.,.6)).g;float h2=-.03+.17*texture2D(N,vec2(a*3.+.4,.43)).r+.035*texture2D(N,vec2(a*13.,.2)).g;float h3=-.09+.17*texture2D(N,vec2(a*4.+.7,.77)).r+.03*texture2D(N,vec2(a*21.,.4)).b;",
 "float h1=rg(a*2.+.1,.13,.0)*.26-.02;float h2=rg(a*3.+.4,.43,.3)*.2-.045;float h3=rg(a*5.+.7,.77,.6)*.15-.07;vec2 l3=vec2(rg(a*2.+.106,.13+y*1.1,.0)-rg(a*2.+.094,.13+y*1.1,.0),rg(a*3.+.406,.43+y*1.3,.3)-rg(a*3.+.394,.43+y*1.3,.3));vec3 k1=r0*(1.+clamp(l3.x*5.,-.3,.5)),k2=r1*(1.+clamp(l3.y*5.,-.35,.5));")
rep("smoothstep(h1,-.02,y)","smoothstep(.2,0.,y)");rep("smoothstep(h2,-.06,y)","smoothstep(.13,-.03,y)");rep("smoothstep(h3,-.12,y)","smoothstep(.07,-.05,y)");rep("c=mix(c,mix(r0,hor,","c=mix(c,mix(k1,hor,");rep("c=mix(c,mix(r1,fogC,","c=mix(c,mix(k2,fogC,")
rep("uniform float cloud,star,T;uniform sampler2D N;\n","uniform float cloud,star,T;uniform sampler2D N;float rg(float x,float y,float o){float v=0.,w=1.,a=.56,f=1.;for(int i=0;i<4;i++){float r=1.-abs(2.*texture2D(N,vec2(x*f+o,y*f+o*2.)).r-1.);r*=r*w;v+=r*a;w=clamp(r*1.8,0.,1.);a*=.5;f*=2.;}return v;}\n")
rep("pow(s,900.)*7.+pow(s,60.)*.42+pow(s,7.)*.2","pow(s,2600.)*26.+pow(s,260.)*1.2+pow(s,40.)*.34+pow(s,7.)*.2")
rep("if(y>.015){vec2 q=","if(y>.015&&cloud>0.){vec2 q=")
rep("const refreshEnv=i=>{if(envFor==i)return;envFor=i;","const refreshEnv=(i,cl)=>{if(envFor==i)return;envFor=i;const cl0=skyU.cloud.value;skyU.cloud.value=cl;")
rep("envRT?.dispose();envRT=o};","envRT?.dispose();envRT=o;skyU.cloud.value=cl0};")
rep("refreshEnv(k>.5?(i+1)%Z.length:i)","""const cl=U.cloud.value;MOOD.cov=lerp(a.cov,b.cov,k);MOOD.fog=lerp(a.vap,b.vap,k);MOOD.god=lerp(a.god,b.god,k);MOOD.flare=lerp(a.flr,b.flr,k);MOOD.shade=lerp(a.shd,b.shd,k);nightU.value=lerp(a.nt,b.nt,k);hazeU.hz.value=lerp(a.fd,b.fd,k)/.0044;hazeU.hc.value.copy(U.fogC.value).lerp(U.mid.value,.38);hazeU.hs.value.copy(U.sunC.value);hazeU.hd.value.copy(sd);M.glowA.opacity=nightU.value;signM.emissiveIntensity=.1+.9*nightU.value;
 PU.LL.value.setRGB(hemi.color.r*hemi.intensity*.3+sun.color.r*sun.intensity*.12,hemi.color.g*hemi.intensity*.3+sun.color.g*sun.intensity*.12,hemi.color.b*hemi.intensity*.3+sun.color.b*sun.intensity*.12);PU.sv.value.copy(sd).transformDirection(cam.matrixWorldInverse);
 if(Q.cld)U.cloud.value=0;refreshEnv(k>.5?(i+1)%Z.length:i,cl)""")
rep("const sd=V();","const sd=V(),MOOD={cov:.5,fog:0,god:1,flare:1,shade:.5};")
rep("/* ---------- scenery geometry ---------- */",rd('c_water.js')+"\n\n/* ---------- scenery geometry ---------- */")
rep("const FG={};for(const k in flora)FG[k]=flora[k]();","const FG={};for(const k in flora)FG[k]=flora[k]();FG.pine=pineGeo(0);FG.pineS=pineGeo(1);FG.tuft=grassGeo;\nconst CARD={pine:cardOf(FG.pine,2.2,8.1),pineS:cardOf(FG.pineS,2.2,8.1)};for(const k in CARD)CARD[k].m2=unblack(rangePatch(new THREE.MeshLambertMaterial({map:CARD[k].m.map,alphaTest:.42,side:THREE.DoubleSide}),1));")
rep("const FM={broad:M.leaf,bush:M.leaf,pine:M.leaf,cactus:M.leaf,char:M.leaf,rock:M.leaf,tuft:M.tuft,bld:M.bld};","M.tuft=unblack(swayPatch(new THREE.MeshLambertMaterial({map:grassT,alphaTest:.4,side:THREE.DoubleSide}),'.16'));\nconst FM={broad:M.leaf,bush:M.leaf,pine:M.leaf,pineS:M.leaf,cactus:M.still,char:M.still,rock:M.still,tuft:M.tuft,bld:M.bld};\nconst postG=(()=>{const g=new THREE.BoxGeometry(.12,.95,.16),n=g.attributes.position.count;g.translate(0,.3,0);g.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(n*3).fill(.8),3));return g})(),poolG=new THREE.PlaneGeometry(9,13);")
# terrain
rep("const hill=(s,u)=>{if(u>=0){","@@H@@");i=t.index("@@H@@");j=t.index("const CL=60;",i)
t=t[:i]+rd('d_town.js')+'\n'+rd('e_terrain.js')+t[j+len("const CL=60;"):]
i=t.index("class Chunk{constructor");j=t.index("/* gantries: zone names")
t=t[:i]+rd('f_chunk.js')+"\n\n"+t[j:]
rep("toneMapped:false,color:0xdddddd,fog:true","toneMapped:false,color:0xf4f4f4,fog:true")
# particles
i=t.index("/* ---------- particles: two instanced");j=t.index("const cS=C('#d8d4cc')")
t=t[:i]+rd('g_fx.js')+"\n"+t[j:]
i=t.index("const puff=(s,u,h,n,o={})");j=t.index("/* ---------- shards:")
t=t[:i]+rd('g2_fxfns.js')+"\n\n"+t[j:]
rep("if(d.juice){for(let i=0;i<16;i++){world(o.s,o.u,1,tp,fw);smoke.add(tp,vel(fw,vs*rnd(.2,.8),rnd(-6,6),rnd(1,6)),rnd(.4,1),1.6,rnd(.4,.8),cM,.75,9)}","if(d.juice){splat(o.s,o.u,vs);")
rep("A.near();pop('Close!","world(o.s,(o.u+w.u)/2,.7,tp,fw);vap(tp,vel(fw,2,0,.7),1.3,.8,2.4,zmix(g.dist,'gb',C(0)).lerp(cS,.5),.75);A.near();pop('Close!")
rep("color:{nitro:0x1f7dff,monster:0x22c04a,magnet:0xff2f3a}[k]","color:C({nitro:0x1f7dff,monster:0x22c04a,magnet:0xff2f3a}[k]).multiplyScalar(.45)")
# posts
i=t.index("/* glow pass: grab the finished frame");j=t.index("function draw(){")
t=t[:i]+"@@P@@"+t[j:]
rep("@@P@@","")
rep("/* ---------- loop ---------- */",rd('h_post.js')+"\n\n/* ---------- loop ---------- */")
rep("function draw(){R.render(scene,cam);if(Bl.on)bloom();","function draw(){render3();")
rep(" smoke.step(dt);fire.step(dt);visuals(dt);camera(dt);"," TU.value+=dt;PU.T.value+=dt;visuals(dt);smoke.step();fire.step();for(let i=vaps.length;i--;){const q=vaps[i];q.l-=dt;if(q.l<=0){vaps.splice(i,1);continue}q.p.addScaledVector(q.v,dt);q.v.multiplyScalar(exp(-.9*dt));q.r+=q.gr*dt}camera(dt);\n PU.U.value.copy(fw.U);{const c=PU.cv.value;if(camO.x||camO.z)c.copy(cam.position).sub(camO).divideScalar(max(dt,1e-3));if(c.lengthSq()>1e4)c.set(0,0,0);camO.copy(cam.position)}\n debU.o.value=CALM||g.mode!='run'?0:clamp((W.v-23)/22)*.75+(g.od>0?.25:0);debris.visible=debU.o.value>.02;debU.cp.value.copy(cam.position);debU.vel.value.copy(PU.cv.value).multiplyScalar(-1);debU.c.value.copy(PU.LL.value).multiplyScalar(.8);")
rep("function step(real){","const camO=V();function step(real){")
# continuous effects around the wheel
rep(" /* world objects */","""  if(w.visible&&(g.mode=='run'||g.rel)&&w.h<.06&&w.v>6){/* road dust trailing off the tread, thicker on the shoulder */const dry=1-wetU.value*.55,edge=w.u>6.2||w.u<-5.4?2.2:1;if(rnd()<dt*w.v*.95*edge){zmix(g.dist,'gb',_dc);_dc.lerp(cS,.55);world(w.s-.6,w.u+rnd(-.6,.6)*w.sc,.12,tp,fw);smoke.add(tp,vel(fw,w.v*rnd(.25,.5),rnd(-1.6,1.6),rnd(.3,1.7)),rnd(.25,.55)*w.sc,rnd(2,3.8),rnd(.5,1.1),_dc,(.1+.2*dry)*clamp(w.v/26,.3,1)*edge**.4,-.5,1.8)}
   if(wetU.value>.4&&rnd()<dt*w.v*wetU.value*.9){world(w.s-.7,w.u+rnd(-.6,.6),.1,tp,fw);smoke.add(tp,vel(fw,w.v*rnd(.4,.75),rnd(-2.4,2.4),rnd(1,4.4)),rnd(.02,.05),0,rnd(.3,.6),cW,.5,14,.5,1,.1)}}
  if(w.visible&&g.mode=='run'){/* leaning on the guardrail throws a steady fan of sparks */const e=(w.sc-1)*.7,sdr=w.u>RIGHT-e-.1?1:w.u<LEFT+e+.1?-1:0;if(sdr&&w.v>7&&w.h<1.2&&rnd()<dt*55)sparks(w.s-.2,w.u+sdr*.66,rnd(.4,.8),3+w.v*.12|0,w.v*.8);
   if(hot&&rnd()<dt*26){world(w.s-1,w.u+rnd(-.5,.5),w.h+1.2*w.sc,tp,fw);smoke.add(tp,vel(fw,w.v*rnd(.35,.6),rnd(-1.2,1.2),rnd(1,3)),rnd(.5,.9),rnd(3,5),rnd(.6,1.2),cD,.5,-2.5,1.4)}if(hot&&rnd()<dt*3){world(w.s-3,w.u,1.4,tp,fw);vap(tp,vel(fw,w.v*.35,0,1.6),1,2.2,1.6,cD,1)}}
 /* world objects */""")
rep("const camS=()=>W.s-9;","const camS=()=>W.s-9,_dc=C(0);")
# seeds
rep("S0=0;Path.reset(seed);G.r=","S0=0;reseed(seed);Path.reset(seed);G.r=")
rep("S0=0;Path.reset(77);","S0=0;reseed(77);Path.reset(77);")
rep("const ms=t-last;last=t;","const ms=t-last;last=t;ema=lerp(ema,min(ms,120),.05);")
# quality control in the loop
rep("if(Bl.on)Bl.on=false;else if(dpr>1){dpr=max(1,dpr-.35);size()}else if(sun.castShadow)sun.castShadow=false}}","if(!S.gq&&QL>0&&!capped){/* a phone held at 30 fps (low power mode) gains nothing from a plainer picture, so put it back */if(wasMs&&abs(ema-wasMs)<1.6&&ema>31&&ema<36){capped=1;S.q=QL+1;save();setQ(QL+1)}else{wasMs=ema;S.q=QL-1;save();setQ(QL-1)}}}}")
rep("let last=0,slowN=0,okT=0;","/* change tier: resolution, samples and march lengths all move together */\nfunction setQ(n){const ms=Q.ms;QL=n;Q=TIERS[n];dpr=min(window.devicePixelRatio||1,Q.dpr);DENS=Q.den;sun.castShadow=!!Q.sh;if(Q.ms!=ms)P1.mk();P1.w=0;size()}\nDENS=Q.den;let ema=16,wasMs=0,capped=0,last=0,slowN=0,okT=0;")
rep("/* drop the glow pass, then resolution, then shadows, if the phone cannot keep up */","/* step the picture quality down a tier if the phone cannot keep up */")
rep("scene.add(w);sun.castShadow=true;R.compile(scene,cam);draw();scene.remove(w)}","for(const[k,n]of [['barn',2],['farm',3],['tower',2],['gas',1],['shop',4]])for(let v=0;v<n;v++){w.add(new THREE.Mesh(bld(k,v).g,M.town));if(!v)await new Promise(r=>setTimeout(r,0))}scene.add(w);sun.castShadow=!!Q.sh;draw();draw();scene.remove(w)}")
rep('<button id="snd2" class="btn">Sound: on</button>','<button id="snd2" class="btn">Sound: on</button><button id="gfx" class="btn">Graphics: auto</button>')
rep("for(const k of ['touchend','pointerup','click','keydown'])addEventListener(k,()=>A.unlock()","const gfxTxt=()=>$('gfx').textContent='Graphics: '+(S.gq||'auto');gfxTxt();$('gfx').onclick=()=>{S.gq={'':'high',high:'low',low:''}[S.gq||''];if(!S.gq)delete S.q;save();setQ(S.gq=='high'?3:S.gq=='low'?1:COARSE?2:3);gfxTxt()};\nfor(const k of ['touchend','pointerup','click','keydown'])addEventListener(k,()=>A.unlock()")
rep("window.__g={truck,","window.__g={setQ,TIERS,P1,MOOD,vaps,hill,river,town,townOf,lot,overAt,vap,Path,ranges,getQ:()=>QL,smash:smashObj,truck,")
rep("It has power-ups, garage upgrades","The road passes procedural mountains, forests, rivers, farms and small towns under drifting clouds and fog. It has power-ups, garage upgrades")
# in-run messages live at the edges, never over the road
rep('<div id="pops"></div><div id="call" class="big"></div>','<div id="pops"></div>')
rep(' <div id="combo" class="big num">',' <div id="msgs"><div id="call" class="big"></div><div id="tip"></div></div>\n <div id="combo" class="big num">')
rep('\n <div id="tip"></div>\n','\n')
rep('<div id="pw"></div>','')
i=t.index('id="nuts"');j=t.index('\n',i);ln=t[i:j];assert ln.endswith('</div></div>') or ln.endswith('</div></div></div>'),ln
t=t[:i]+ln[:ln.index('</div></div>')]+'</div><div id="pw"></div></div>'+ln[ln.index('</div></div>')+12:]+t[j:]
rep("#call{position:absolute;left:0;right:0;top:27%;text-align:center;font-size:clamp(34px,11vw,62px);-webkit-text-stroke:8px var(--ink);paint-order:stroke fill;pointer-events:none;opacity:0}","#call{font-size:clamp(20px,6vw,28px);line-height:1.05;-webkit-text-stroke:5px var(--ink);paint-order:stroke fill;transform-origin:0 50%;opacity:0}")
rep("#call small{display:block;font-size:.4em;letter-spacing:0;margin-top:.35em;color:#fff}","#call small{display:block;font-size:14px;line-height:1.15;letter-spacing:0;margin-top:.3em;color:#fff;-webkit-text-stroke:3.5px var(--ink)}")
rep("#combo{justify-self:end;","#msgs{grid-area:2/1;justify-self:start;align-self:start;width:min(46vw,250px);margin-top:12px;text-align:left}\n#combo{grid-area:2/1;justify-self:end;")
rep("#pw{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-bottom:8px;min-height:26px}","#pw{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px;min-height:26px;max-width:46vw}")
rep("#tip{position:absolute;left:16px;right:16px;bottom:calc(150px + var(--b));text-align:center;font-size:20px;","#hud .bot{grid-row:3}\n#tip{margin-top:8px;font-size:15px;line-height:1.25;")
rep("#tip{bottom:20px}#call{top:16%}","#msgs{width:32vw;margin-top:8px}#dist{font-size:52px}#combo b{font-size:34px}")
rep("e.style.fontSize=big?'':'clamp(26px,8vw,44px)'}","e.style.fontSize=big?'':'clamp(18px,5.2vw,24px)'}")
rep("rotate(-3deg) scale(${(t<.12?1.7-t*5.8:1)","scale(${(t<.12?1.3-t*2.5:1)")
rep("q.e.style.fontSize=size+'px'","q.e.style.fontSize=Math.round(size*.72)+'px'")
rep("q.t=0;q.dx=rnd(-30,30)}","q.t=0;q.sd=0;q.row=pi%(vh<520?2:3)}")
i=t.index("const x=clamp((tv.x*.5+.5)*vw+q.dx*q.t");j=t.index(",k=q.t<.16?",i)
t=t[:i]+"if(!q.sd)q.sd=tv.x<0?-1:1;const x=q.sd<0?max(62,vw*.17):min(vw-62,vw*.83),y=vh*.64-q.row*22-q.t*vh*.08"+t[j:]
# BURN: locked with a percentage while it charges, lit only when it can be used, seconds left while it burns
rep('stroke="#ff7a1f" stroke-dasharray="245" stroke-dashoffset="245"/></svg><span>BURN</span></button>','stroke-dasharray="245" stroke-dashoffset="245"/></svg><div><svg class="lk" viewBox="0 0 14 16"><path d="M3.6 7V4.8a3.4 3.4 0 0 1 6.8 0V7" fill="none" stroke="currentColor" stroke-width="2.2"/><rect x="1" y="7" width="12" height="8.4" rx="2" fill="currentColor"/></svg><span>BURN</span><b id="bpc" class="num">0%</b></div></button>')
rep('aria-label="Overdrive"','aria-label="BURN, charging" aria-disabled="true"')
rep("#burn svg{position:absolute;inset:0;transform:rotate(-90deg)}#burn circle{fill:none;stroke-width:8}","""#burn>svg{position:absolute;inset:0;transform:rotate(-90deg)}#burn circle{fill:none;stroke-width:4}#burn #ring{stroke:#c3cacc}
#burn>div{display:grid;justify-items:center;gap:3px;line-height:1}#burn .lk{width:13px;height:15px}#burn span{font-size:14px}#burn b{font-size:17px;font-style:normal;color:#fff}
#burn.on .lk,#burn.hot .lk{display:none}#burn.on span,#burn.hot span{font-size:16px}#burn.on b{font-size:12px}#burn.on circle,#burn.hot circle{stroke-width:8}#burn.on #ring{stroke:var(--yel)}#burn.hot{background:#5a1408d9;color:#fff}#burn.hot #ring{stroke:#ff7a1f}
#burn.no>div{animation:nope .3s}@keyframes nope{25%{transform:translateX(-5px)}50%{transform:translateX(5px)}75%{transform:translateX(-3px)}}""")
rep("function burn(){if(G.mode!='run'||G.heat<1||G.od>0)return;","""/* a press while it is still charging says so, instead of doing nothing */
function burnNo(){const b=$('burn');if(G.t-(G.noT||-9)<.5)return;G.noT=G.t;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');A.thud(.4);callQ.t=9;call('BURN '+min(99,floor(G.heat*100))+'%',0,'Unlocks at 100%. Smash things to fill it')}
function burn(){if(G.mode!='run'||G.od>0)return;if(G.heat<1){burnNo();return}""")
rep("put('b',g.heat>=1&&g.od<=0?1:0,v=>$('burn').classList.toggle('on',!!v));","const bs=g.od>0?2:g.heat>=1?1:0;put('b',bs,v=>{const b=$('burn');b.classList.toggle('on',v==1);b.classList.toggle('hot',v==2);b.setAttribute('aria-disabled',v!=1);b.setAttribute('aria-label',['BURN, charging','BURN, ready','BURN, active'][v])});put('bp',bs==2?Math.ceil(g.od)+'s':bs?'READY':min(99,floor(g.heat*100))+'%',v=>$('bpc').textContent=v);")
rep("Hit BURN when it lights up.","BURN stays locked until it reaches 100%, then it lights up.")
rep("tip('Hits cost speed but fill BURN')","tip('Hits cost speed but charge BURN. It unlocks at 100%')")
rep("tip('BURN is full. Hit it!')","tip('BURN is ready. Hit it!')")
# goat family: models, opening scene, and their part in the run
rep("/* ---------- starting a run ---------- */",rd('i_goats.js')+"\n\n/* ---------- starting a run ---------- */")
rep("window.__g={setQ,","window.__g={makeGoat,stepGoat,cabSet,place,setQ,")
rep("for(const g of gantries)g.kill();gantries.length=0;","clearHerd();for(const g of gantries)g.kill();gantries.length=0;")
rep("snap:0,fall:0});","snap:0,fall:0,gc:0,rn:0,bis:0,gi:0,di:0,stm:0,gNext:118,dNext:70});")
rep("G.q=quick?2.72:0;","G.q=quick?2.72:-7;family();")
rep("const t=G.q,p=setTruck(t);truck.roll(","if(t0<0&&G.q>=0)G.q=.62;const t=G.q,p=setTruck(t<0?t*.2:t);truck.roll(")
rep("if(!G.horn&&t>.55){","if(!G.horn&&t>.66){")
rep(" if(G.rel){world(W.s,W.u,W.h+WR,tv2,Fc);"," goatCine(dt,t,p,c,l);\n if(G.rel){world(W.s,W.u,W.h+WR,tv2,Fc);")
rep("(g.mode=='cine'&&!g.rel)?truck.position:","(g.mode=='cine'&&!g.rel)?(g.foc||truck.position):")
rep("stepBodies(dt);stepShards(dt)}","stepBodies(dt);stepShards(dt);if(g.mode!='cine')herdStep(dt)}")
rep("const pw=[];","const pw=[];if(g.stm>0)pw.push('Stampede '+Math.ceil(g.stm));else{const c=crew();if(c.length)pw.push('Crew: '+c.map(q=>q.m.o.n).join(', '))}")
rep(' <div class="item"><b>Police</b>',' <div class="item"><b>Your crew</b><small style="grid-column:1/-1">Roll close to an animal at the roadside and it runs with you. Each has one job. <b style="color:#ffb31a">Pip</b> fetches lug nuts you miss, one at a time. <b style="color:#4aa8ff">Dusty</b> the mountain lion catches boosters you jump over or steer past. <b style="color:#ff6a5e">Mama</b> rams things ahead, which charges BURN or keeps it burning. <b style="color:#ff8fb3">Biscuit</b> gives you one big push when you stall, once a run. Get the whole crew together and they stampede.</small></div>\n <div class="item"><b>Magnet</b><small style="grid-column:1/-1">For 10 seconds it pulls in every lug nut and booster nearby, even while you jump, and nuts count double.</small></div>\n <div class="item"><b>Police</b>')
rep("w.add(new THREE.Mesh(bld(k,v).g,M.town));if(!v)","w.add(new THREE.Mesh(bld(k,v).g,M.town));if(k=='gas'){w.add(makeGoat(0),goatSign(),...CREW.map(i=>new THREE.Sprite(badge(i))),scarf(1),makeGoat(4))}if(!v)")
rep("window.__g={makeGoat,","window.__g={herd:()=>herd,joinGoat,makeGoat,")
rep("G.mode='run';if(S.runs<3)","G.mode='run';if(G.intro)call('Goats saved',1,'The truck, not so much');if(S.runs<3)")
rep("G.q=quick?2.72:-7;","G.q=quick?2.72:-7;G.full=G.intro=!quick;G.f0=null;G.fb=0;")
# slow-motion flight over the goats
rep("$('skip').hidden=true}\n if(G.rel){G.relT+=dt;wheelStep(dt);if(G.relT>.75){","$('skip').hidden=!G.full}\n if(G.rel){G.relT+=dt;flyStep(dt);const fe=G.full?FEND:1.35;if(G.relT>(G.full?FEND:.75)){")
rep("if(G.relT>1.35){G.mode='run';","if(G.relT>fe){G.mode='run';G.slo=0;G.eye=null;if(G.full)G.cam0=1;$('skip').hidden=true;W.v=21+up('launch')*1.6;W.tu=0;")
rep(" if(G.rel){world(W.s,W.u,W.h+WR,tv2,Fc);"," if(G.rel&&G.full&&G.relT<.25){world(W.s,W.u,W.h+WR,tv2,Fc);l.lerp(tv2,sm(0,.2,G.relT)*.7)}else if(G.rel&&!G.full){world(W.s,W.u,W.h+WR,tv2,Fc);")
rep("if(!CALM)G.slow=G.kind&&t0>0?.42:.2;","if(!CALM&&!G.full)G.slow=G.kind&&t0>0?.42:.2;")
rep("G.q=HIT-.1;document.body.classList.remove('cine')}","G.q=HIT-.1;G.full=0;document.body.classList.remove('cine')}else if(G.mode=='cine'&&G.rel&&G.full)G.relT=FEND-.001")
rep("damp(g.ts,g.slow>0?.18:1,g.slow>0?40:9,real)","damp(g.ts,g.slo||(g.slow>0?.18:1),g.slo||g.slow>0?40:9,real)")
rep("function draw(){render3();","function draw(){if(G.eye)eyeShot();render3();")
rep("rollMelon(rs+rnd(-1,5),ru+rnd(0,2),20)","rollMelon(rs+rnd(-1,5),ru+rnd(0,2),G.full?8:20)")
# magnet: longer reach, takes boosters too, nuts count double
rep("if(g.mag>0&&ds<16&&ds>-3){const q=1-exp(-9*dt);n.s-=","if(g.mag>0&&ds<30&&ds>-3){const q=1-exp(-9*dt);n.s-=")
rep("n.dead=1;g.got++;","n.dead=1;if(!n.gt)g.rn=(g.rn||0)+1;g.got+=g.mag>0?2:1;")
rep("if(g.got%10==0){","if(!n.gt&&g.rn%10==0){")
rep("for(const p of picks){if(p.dead)continue;const ds=abs(p.s-w.s)","for(const p of picks){if(p.dead)continue;if(g.mag>0&&p.k!='pad'){const d=p.s-w.s;if(d<30&&d>-4){const q=1-exp(-8*dt);p.s-=d*q*.7;p.u-=(p.u-w.u)*q;p.h-=(p.h-w.h-r)*q}}const ds=abs(p.s-w.s)")
rep("ds<1.5+r*.5&&du<1.1+hw&&w.h<2.6)","ds<1.5+r*.5&&du<1.1+hw&&w.h<(g.mag>0?12:2.9))")
rep("call('Magnet',1)","call('Magnet',1,'Pulls in nuts and boosters')")
rep("G.odN++;","G.odN++;G.odx=0;")
rep("window.__g={","window.__g={crew,JOB,addGoat,willMiss,scarf,")
# hosting: links point at whatever address the game is played from, and the picture saves without the Claude app
rep("const link=()=>`${GAME_URL}#beat-","const link=()=>`${window.claude?GAME_URL:location.origin+location.pathname}#beat-")
rep("let dl=null;try{window.claude","let dl=null;if(!window.claude){dl={save:async({filename,data})=>{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3)}};$('save').hidden=false}\ntry{window.claude")
D='Steer a runaway truck wheel down a mountain highway and smash everything on the way.'
rep('<meta name="viewport"',f'<meta name="description" content="{D}">\n<meta property="og:title" content="Runaway Dually">\n<meta property="og:description" content="{D}">\n<meta property="og:type" content="website">\n<meta name="viewport"')
assert '@@' not in t
open(H+'../index.html','w').write(t)
print('built',len(t))
