/* ---------- the picture: HDR scene -> half-size history -> volumes -> glow, god rays, streaks -> lens ---------- */
/* quality tiers. Phones start in the middle; the loop moves down if frames run long */
const TIERS=[{dpr:1,ms:0,ssr:0,fog:0,cld:0,vs:.25,sh:0,den:.35},{dpr:1.2,ms:0,ssr:0,fog:6,cld:5,vs:.2,sh:1,den:.55},{dpr:1.5,ms:2,ssr:12,fog:9,cld:8,vs:.25,sh:1,den:.8},{dpr:2,ms:4,ssr:18,fog:14,cld:13,vs:.34,sh:1,den:1.15}];
let Q=TIERS[QL];
const P1={w:0,h:0};{const HF=THREE.HalfFloatType,rt=o=>new THREE.WebGLRenderTarget(4,4,{type:HF,depthBuffer:false,...o});
 P1.mk=()=>{P1.sc?.dispose();P1.sc?.depthTexture?.dispose();P1.sc=rt({depthBuffer:true,samples:Q.ms});P1.sc.depthTexture=new THREE.DepthTexture(4,4,THREE.UnsignedIntType);P1.w=0};
 P1.hf=rt({minFilter:THREE.LinearFilter});P1.vo=rt();P1.vp=rt();P1.gr=rt();P1.b1=rt();P1.b2=rt();P1.s1=rt();P1.s2=rt();
 const v2=()=>({value:new THREE.Vector2()}),v3=()=>({value:V()}),fs=(u,f)=>new THREE.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,toneMapped:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 u;'+f});
 P1.q=new THREE.Mesh(new THREE.PlaneGeometry(2,2));P1.q.frustumCulled=false;P1.s=new THREE.Scene();P1.s.add(P1.q);P1.cam=new THREE.Camera();
 /* view rays, the road plane and the sky, shared by every pass that thinks in world space */
 const W3=P1.U={cf:v3(),cr:v3(),cu:v3(),ro:v3(),rp:v3(),ru:v3(),sd:v3(),sC:v3(),aC:v3(),fC:v3(),hC:v3(),V3:{value:V3},T:TU,cov:{value:.5},hT:{value:null},cw:{value:V()}};
 const NOI='uniform highp sampler3D V3;float ig(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}',RAY='uniform vec3 cf,cr,cu,ro,sd,cw;vec3 ray(vec2 u){return cf+cr*(u.x*2.-1.)+cu*(u.y*2.-1.);}',
  CLD='uniform float cov;float cl(vec3 p,float h){vec3 q=vec3(p.xz+cw.xz,p.y).xzy*.00125;float b=texture(V3,q*vec3(1.,1.4,1.)).r*.72+texture(V3,q*2.7+.3).g*.28;float sh=smoothstep(0.,.18,h)*smoothstep(1.,.35,h);return clamp((b-.33-(1.-cov)*.5)*6.,0.,1.)*sh;}';
 P1.half=fs({t:{value:null},d:{value:null},nf:v2(),p:v2()},'uniform sampler2D t;uniform highp sampler2D d;uniform vec2 nf,p;void main(){vec3 c=min(texture2D(t,u).rgb,vec3(24.));float z=texture2D(d,u).r;gl_FragColor=vec4(c,min(nf.x*nf.y/(nf.y-z*(nf.y-nf.x)),nf.y));}');
 P1.vol=fs({...W3,fN:{value:0},cN:{value:0},fD:{value:0},pn:{value:0},fr:{value:0},hv:{value:null},hm:{value:new THREE.Matrix4()},hk:{value:0},pp:{value:Array.from({length:PM},()=>new THREE.Vector4())},pc:{value:Array.from({length:PM},()=>new THREE.Vector4())}},`uniform sampler2D hT;${NOI+RAY+CLD}uniform vec3 rp,ru,sC,aC,fC,hC;uniform float T,fN,cN,fD,pn,fr,hk;uniform sampler2D hv;uniform mat4 hm;uniform vec4 pp[${PM}],pc[${PM}];
  float hg(float m,float g){float k=1.+g*g-2.*g*m;return (1.-g*g)/(k*sqrt(k))*.0796;}
  void main(){vec3 r0=ray(u);float il=length(r0);vec3 rd=r0/il;float z=textureLod(hT,u,0.).a,far=z*il,j=fract(ig(gl_FragCoord.xy)+fr*.618);bool sk=z>1000.;vec3 L=vec3(0.);float Tr=1.;float mu=dot(rd,sd);
   /* valley fog pooled on the road plane, in banks the wheel rolls through */
   if(fD>.001&&fN>0.){float e=min(far,120.),t=0.;vec3 sc=fC*.62+sC*(hg(mu,.6)*.75+.015);for(int i=0;i<16;i++){if(float(i)>=fN)break;float a=float(i)/fN,b=float(i+1)/fN,t0=1.+e*a*a,t1=1.+e*b*b;t=mix(t0,t1,j);vec3 p=ro+rd*t;float h=dot(p-rp,ru);vec3 q=p+cw*3.;float bank=smoothstep(.42,.66,texture(V3,vec3(p.x*.0062,.3,p.z*.0062)).r),n=texture(V3,q*vec3(.05,.09,.05)).r*.65+texture(V3,q*.17+vec3(0.,-T*.02,0.)).g*.35;
     float d=fD*(.25+1.6*bank)*exp(-max(h+1.5,0.)*.38)*smoothstep(.3,.72,n)*(1.-smoothstep(60.,118.,t));float a1=1.-exp(-d*(t1-t0));L+=sc*(.75+.5*n)*a1*Tr;Tr*=1.-a1;}}
   /* dust, steam and smoke bodies */
   for(int i=0;i<${PM};i++){if(float(i)>=pn)break;vec4 s=pp[i],c=pc[i];vec3 o=ro-s.xyz;float b=dot(o,rd),q=b*b-dot(o,o)+s.w*s.w;if(q<=0.)continue;q=sqrt(q);float t0=max(-b-q,.6),t1=min(-b+q,far);if(t1<=t0)continue;float dt=(t1-t0)/6.;vec3 Lp=vec3(0.);float Tp=1.;
     for(int k=0;k<6;k++){vec3 p=ro+rd*(t0+dt*(float(k)+j)),l=(p-s.xyz)/s.w;float rr=length(l),n=texture(V3,p*.085/max(1.,s.w*.3)+vec3(0.,-T*.05,float(i)*.37)).r*.6+texture(V3,p*.21+vec3(float(i)*.21,-T*.1,0.)).g*.4;float d=clamp((1.-rr)*1.5+(n-.62)*2.1,0.,1.)*c.w;float a=1.-exp(-d*dt*1.6/max(1.,s.w*.5));vec3 li=aC+sC*(.12+.3*clamp(.55+.6*dot(l,sd)+(n-.5),0.,1.)+hg(mu,.6)*1.2*(1.-d*.4));Lp+=c.rgb*li*a*Tp;Tp*=1.-a;}
     L+=Lp*Tr;Tr*=Tp;}
   /* cloud deck: a slab with lit tops, dark bellies and a bright rim toward the sun */
   if(sk&&cN>0.&&rd.y>.025){float a=230./rd.y,b=min(410./rd.y,a+1500.),st=(b-a)/cN,Tc=1.;vec3 Lc=vec3(0.);float g=hg(mu,.82)*1.5+hg(mu,.25)*1.4+.05;
    for(int i=0;i<16;i++){if(float(i)>=cN||Tc<.03)break;vec3 p=rd*(a+st*(float(i)+j));float h=(p.y-230.)/180.,d=cl(p,h);if(d>.01){float o=cl(p+sd*34.,h+sd.y*.19)+cl(p+sd*85.,h+sd.y*.47)*1.6;float li=exp(-o*1.5)*(1.-.55*exp(-d*3.));float al=1.-exp(-d*st*.022);Lc+=(sC*li*g*1.9+aC*(.34+.5*h))*al*Tc;Tc*=1.-al;}}
    float hz=exp(-a*.0003);Lc=mix(hC*(1.-Tc),Lc,hz);float k=smoothstep(.025,.11,rd.y);L+=Lc*k*Tr;Tr*=mix(1.,Tc,k);}
   /* sky pixels keep a running average with last frame, which melts the march noise away */
   if(sk&&hk>0.){vec4 q=hm*vec4(ro+rd*9e4,1.);vec2 v=q.xy/q.w*.5+.5;if(q.w>0.&&v.x>0.&&v.x<1.&&v.y>0.&&v.y<1.&&textureLod(hT,v,0.).a>1000.){vec4 o=textureLod(hv,v,0.);L=mix(L,o.rgb,hk);Tr=mix(Tr,o.a,hk);}}
   gl_FragColor=vec4(L,Tr);}`);
 P1.god=fs({hT:W3.hT,vT:{value:null},sp:v2(),k:{value:0},as:{value:1}},`uniform sampler2D hT,vT;uniform vec2 sp;uniform float k,as;void main(){vec2 d=(sp-u)/22.;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),w=1.,o=0.,n=0.;vec2 q=u+d*j;for(int i=0;i<22;i++){vec2 e=(q-sp)*vec2(as,1.);float in1=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);vec4 h=textureLod(hT,clamp(q,0.,1.),0.);float s=step(1000.,h.a)*textureLod(vT,clamp(q,0.,1.),0.).a*exp(-dot(e,e)*13.)*mix(.4,1.,in1);o+=s*w;n+=w;w*=.965;q+=d;}float g=o/n;gl_FragColor=vec4(vec3(max(0.,g-.1)*smoothstep(.05,.4,g)*k*1.15),1.);}`);
 P1.cut=fs({t:{value:null},p:v2(),vT:{value:null}},'uniform sampler2D t,vT;uniform vec2 p;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);vec3 q=texture2D(t,u+o*p).rgb;float m=max(q.r,max(q.g,q.b));c+=min(q*smoothstep(.95,2.1,m),vec3(9.));}gl_FragColor=vec4(c*.25*texture2D(vT,u).a,1.);}');
 P1.blur=fs({t:{value:null},p:v2()},'uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,u).rgb*.2;c+=(texture2D(t,u+p*1.4).rgb+texture2D(t,u-p*1.4).rgb)*.18;c+=(texture2D(t,u+p*3.3).rgb+texture2D(t,u-p*3.3).rgb)*.13;c+=(texture2D(t,u+p*5.6).rgb+texture2D(t,u-p*5.6).rgb)*.09;gl_FragColor=vec4(c,1.);}');
 /* anamorphic streak: only the hottest light, smeared sideways */
 P1.str=fs({t:{value:null},p:v2(),c0:{value:0}},'uniform sampler2D t;uniform vec2 p;uniform float c0;vec3 g(vec2 q){vec3 c=texture2D(t,q).rgb;return c*smoothstep(c0,c0*2.+.001,max(c.r,max(c.g,c.b)));}void main(){vec3 c=g(u)*.16;for(int i=1;i<7;i++){float w=.14*exp(-float(i*i)*.055);c+=(g(u+p*float(i))+g(u-p*float(i)))*w;}gl_FragColor=vec4(c,1.);}');
 P1.fin=fs({...W3,t:{value:null},vT:{value:null},gT:{value:null},bT:{value:null},sT:{value:null},vp:v2(),k:{value:0},ca:{value:0},ana:{value:1},cs:{value:0},gC:v3(),sp:{value:new THREE.Vector4()},ex:{value:1.02},as:{value:1},vq:{value:1}},`uniform sampler2D t,hT,vT,gT,bT,sT;${NOI+RAY+CLD}uniform vec3 gC,sC;uniform vec2 vp;uniform vec4 sp;uniform float k,ca,ana,cs,ex,as,T,vq;
  vec3 aces(vec3 c){c*=ex/.6;c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);}
  void main(){vec2 d=u-vec2(.5,.56);float r=length(d*vec2(.8,1.)),m=k*smoothstep(.2,.75,r);vec2 a=d*vec2(1.,.35)*ca*smoothstep(.16,.8,r);vec3 c;
   c.g=texture2D(t,u).g;c.r=texture2D(t,u-a).r;c.b=texture2D(t,u+a).b;if(m>.002){for(int i=1;i<6;i++){vec2 q=u-d*m*float(i)*.2;c+=vec3(texture2D(t,q-a).r,texture2D(t,q).g,texture2D(t,q+a).b);}c/=6.;}
   float z=textureLod(hT,u,0.).a;
   /* cloud shadows sliding over the valley */
   if(z<950.&&cs>.01){vec3 w=ray(u)*z;vec3 q=w+sd*((300.-w.y)/max(sd.y,.22));float s=smoothstep(.05,.6,cl(vec3(q.x,300.,q.z),.4));c*=mix(vec3(1.),vec3(.52,.58,.7),s*cs);}
   /* low-res volumes, joined to the nearest matching depth so nothing halos */
   vec4 vs=vec4(0.,0.,0.,1.);if(vq>0.){vs=vec4(0.);float ws=0.;vec2 px=u/vp-.5,f=fract(px),b=(floor(px)+.5)*vp;for(int i=0;i<4;i++){vec2 o=vec2(float(i&1),float(i>>1));vec2 q=b+o*vp;float zz=textureLod(hT,q,0.).a,w=(o.x>0.?f.x:1.-f.x)*(o.y>0.?f.y:1.-f.y)/(.02+abs(zz-z)/z)+1e-5;vs+=textureLod(vT,q,0.)*w;ws+=w;}vs/=ws;
   vec2 e4=vp*1.5;if(z>1000.)vs=(vs*2.+texture2D(vT,u+vec2(e4.x,e4.y))+texture2D(vT,u+vec2(-e4.x,e4.y))+texture2D(vT,u+vec2(e4.x,-e4.y))+texture2D(vT,u-e4))/6.;}
   c=c*vs.a+vs.rgb;c+=gC*texture2D(gT,u).r;c+=texture2D(bT,u).rgb*.55;c+=texture2D(sT,u).rgb*vec3(.3,.5,.95)*ana;
   /* sun flare: one long blue line and a chain of oval ghosts */
   if(sp.z>.001){float vz=0.;for(int i=0;i<5;i++){vec2 o=sp.xy+vec2(i==1?.008:i==2?-.008:0.,i==3?.006:i==4?-.006:0.);vz+=step(1000.,textureLod(hT,o,0.).a)*textureLod(vT,o,0.).a*.2;}float sz=sp.z*vz;vec2 e=(u-sp.xy)*vec2(as,1.);float l=exp(-abs(e.y)*150.)*exp(-abs(e.x)*1.7)+exp(-abs(e.y)*34.)*exp(-abs(e.x)*4.)*.3;c+=vec3(.3,.55,1.15)*l*sz*ana*1.15;vec2 g=vec2(.5)-sp.xy;for(int i=1;i<5;i++){float fi=float(i);vec2 o=(u-sp.xy-g*(fi*.52+.25))*vec2(as*.62,1.);float R=.022+.018*mod(fi*1.7,2.3),q=smoothstep(R,R*.72,length(o))*(.35+.65*smoothstep(R*.35,R,length(o)));c+=mix(vec3(.2,.5,1.),vec3(1.,.55,.25),mod(fi,2.))*q*sz*.05*ana;}}
   c=aces(c);c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.16);c=mix(c,c*c*(3.-2.*c),.42);c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+T)*43758.5)-.5)*.018;gl_FragColor=vec4(c,1.);}`);
 P1.mk()}
const drawSize=new THREE.Vector2();
function prepTargets(){const w=cv.width,h=cv.height;if(P1.w==w&&P1.h==h)return;P1.w=w;P1.h=h;P1.sc.setSize(w,h);P1.hf.setSize(w>>1,h>>1);const v=Q.vs;P1.vo.setSize(w*v|0,h*v|0);P1.vp.setSize(w*v|0,h*v|0);P1.age=0;P1.gr.setSize(w>>2,h>>2);P1.b1.setSize(w>>2,h>>2);P1.b2.setSize(w>>2,h>>2);P1.s1.setSize(w>>3,h>>2);P1.s2.setSize(w>>3,h>>2);PU.rs.value.set(w,h)}
const sunP=V();let flareA=0;
function pass(m,to,set){const u=m.uniforms;for(const k in set){const v=set[k];if(Array.isArray(v))u[k].value.set(...v);else u[k].value=v}P1.q.material=m;R.setRenderTarget(to);R.render(P1.s,P1.cam)}
function render3(){prepTargets();const U=P1.U,w=P1.w,h=P1.h,ac=R.autoClear;SU.sN.value=P1.hot?Q.ssr:0;SU.pT.value=P1.hf.texture;
 if((QL>1||(P1.fc=(P1.fc||0)+1)&1)&&[...chunks.values()].some(c=>c.wet)){Sea.step(TU.value);pass(Sea.m,Sea.rt,{})}
 R.setRenderTarget(P1.sc);R.clear();R.render(scene,cam);const sh=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;R.autoClear=false;
 P1.vol.uniforms.hm.value.copy(SU.pVP.value);pass(P1.half,P1.hf,{t:P1.sc.texture,d:P1.sc.depthTexture,nf:[cam.near,cam.far]});P1.hot=1;SU.pVP.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
 const e=cam.matrixWorld.elements,tn2=Math.tan(cam.fov*PI/360);U.cr.value.set(e[0],e[1],e[2]).multiplyScalar(tn2*cam.aspect);U.cu.value.set(e[4],e[5],e[6]).multiplyScalar(tn2);U.cf.value.set(-e[8],-e[9],-e[10]);U.ro.value.copy(cam.position);U.hT.value=P1.hf.texture;
 /* clouds drift with the wind and slide past as the road covers ground */const t=TU.value;U.cw.value.set(cam.position.x+t*7,0,cam.position.z+t*3);
 Path.at(W.s+18,fw);U.rp.value.copy(fw.P);U.ru.value.copy(fw.U);U.sd.value.copy(sd);const si=sun.intensity;U.sC.value.set(sun.color.r,sun.color.g,sun.color.b).multiplyScalar(si);U.cov.value=MOOD.cov;
 const S0c=skyU;U.aC.value.set(lerp(S0c.mid.value.r,S0c.top.value.r,.35),lerp(S0c.mid.value.g,S0c.top.value.g,.35),lerp(S0c.mid.value.b,S0c.top.value.b,.35)).multiplyScalar(.85);U.fC.value.set(S0c.fogC.value.r,S0c.fogC.value.g,S0c.fogC.value.b);U.hC.value.set(S0c.hor.value.r,S0c.hor.value.g,S0c.hor.value.b);
 /* nearest volumes win the slots */const list=[];for(const q of vaps)list.push([q.p,q.r,q.c,q.a*min(1,(q.L-q.l)*5)*clamp(q.l/q.L*1.6),q.p.distanceTo(cam.position)]);if(Q.fog)for(const c of chunks.values())for(const v of c.vents){const D=v.distanceTo(cam.position);if(D<170)for(let i=0;i<3;i++){const f=(t*.11+i/3+v.x*.013)%1;list.push([V(v.x+f*5+sin(t*.5+i)*.4,v.y+f*12,v.z+f*2),.8+f*3.4,cSteam,1.1*(1-f)*min(1,f*8),D+20])}}
 list.sort((a,b)=>a[4]-b[4]);const pn=min(PM,Q.fog?list.length:0),vu=P1.vol.uniforms;for(let i=0;i<pn;i++){const q=list[i];vu.pp.value[i].set(q[0].x,q[0].y,q[0].z,q[1]);vu.pc.value[i].set(q[2].r,q[2].g,q[2].b,q[3])}
 {const q=P1.vo;P1.vo=P1.vp;P1.vp=q}pass(P1.vol,P1.vo,{hv:P1.vp.texture,hk:P1.age++?.86:0,fr:P1.age%64,fN:Q.fog,cN:Q.cld,fD:MOOD.fog,pn});
 sunP.copy(sd).multiplyScalar(500).add(cam.position).project(cam);const ahead=sd.dot(U.cf.value),sx=sunP.x*.5+.5,sy=sunP.y*.5+.5,off=Math.hypot(max(0,abs(sunP.x)-1),max(0,abs(sunP.y)-1));const gk=ahead>.05?sm(1.6,.15,off)*clamp(ahead*1.6):0;
 if(gk>0)pass(P1.god,P1.gr,{vT:P1.vo.texture,sp:[sx,sy],k:gk,as:cam.aspect});
 const x=1/P1.b1.width,y=1/P1.b1.height;pass(P1.cut,P1.b1,{t:P1.hf.texture,vT:P1.vo.texture,p:[x*.5,y*.5]});
 pass(P1.str,P1.s1,{t:P1.b1.texture,p:[x*2.2,0],c0:1.5});pass(P1.str,P1.s2,{t:P1.s1.texture,p:[x*13,0],c0:0});
 const b=(a,o,px,py)=>pass(P1.blur,o,{t:a.texture,p:[px,py]});b(P1.b1,P1.b2,x,0);b(P1.b2,P1.b1,0,y);b(P1.b1,P1.b2,x*2.4,0);b(P1.b2,P1.b1,0,y*2.4);
 const hot=CALM?0:G.co||0,sp=CALM||G.mode!='run'?0:clamp((W.v-24)/40);
 /* the sun only flares when nothing solid is in front of it */
 let vis=0;if(ahead>0&&off==0){vis=MOOD.flare*(1-MOOD.cov*.25)}flareA=damp(flareA,vis,7,.016);
 pass(P1.fin,null,{vq:Q.fog,t:P1.sc.texture,vT:P1.vo.texture,gT:P1.gr.texture,bT:P1.b1.texture,sT:P1.s2.texture,vp:[1/P1.vo.width,1/P1.vo.height],k:sp*.13+(G.od>0||G.nitro>0?.05:0),ca:CALM?.002:.0045+sp*.004+hot*.012,ana:.75+hot*.7,cs:Q.cld?MOOD.shade:0,gC:gk>0?[sun.color.r*MOOD.god,sun.color.g*MOOD.god,sun.color.b*MOOD.god]:[0,0,0],sp:[sx,sy,flareA,0],as:cam.aspect});
 R.autoClear=ac;R.shadowMap.autoUpdate=sh}
const cSteam=C('#e9e6e0');
