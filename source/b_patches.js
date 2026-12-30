const vwp=s=>{if(s.vertexShader.includes('varying vec3 vWp;'))return;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;').replace('#include <project_vertex>','#include <project_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWp;')};
/* swap the sky reflection for the on-screen one wherever the ray finds something. k = GLSL strength */
const ssrPatch=(m,k,key)=>addTo(m,'ssr'+key,s=>{Object.assign(s.uniforms,SU);vwp(s);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+SSR).replace('#include <lights_fragment_maps>',`#include <lights_fragment_maps>
 {float sk=${k};if(sk>.03){vec3 wn=inverseTransformDirection(normal,viewMatrix),wr=reflect(normalize(vWp-cameraPosition),wn);vec4 q=ssr(vWp+wn*.03,wr);radiance=mix(radiance,q.rgb,q.a*sk);}}`)});
const wetPatch=m=>addTo(m,'wet3',s=>{vwp(s);s.uniforms.N=NU;s.uniforms.wet=wetU;s.uniforms.AG={value:aggT};s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D N,AG;uniform float wet;float pud,agN;vec4 agg;float lineP;')
 .replace('#include <map_fragment>',`#include <map_fragment>
 vec2 rm=vMapUv*vec2(15.,12.);float rd=length(vWp-cameraPosition);agN=1.-smoothstep(3.,16.,rd);agg=texture2D(AG,rm*1.7);
 lineP=smoothstep(.4,.58,sampledDiffuseColor.r);
 float track=texture2D(N,vec2(vMapUv.x*3.1,vMapUv.y*.21)).g;
 diffuseColor.rgb*=mix(1.,mix(.68+.5*agg.a,1.,lineP*.75)*mix(.66,1.05,agg.b),.35+.65*agN)*(.6+.3*track);
 float pn=texture2D(N,vec2(vMapUv.x*.8,vMapUv.y*.37)).r*.75+texture2D(N,vMapUv*vec2(3.,2.4)).r*.25-agg.b*.03*agN;
 pud=smoothstep(.655-wet*.145,.695-wet*.125,pn)*smoothstep(0.,.15,wet);float damp=smoothstep(.5-wet*.14,.69-wet*.12,pn)*wet;
 diffuseColor.rgb*=mix(1.,.62,damp)*mix(1.,.5,pud);`)
 .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(mix(.97-.22*agg.b*agN-.1*track,.36+.2*agg.a,lineP),.4,damp);roughnessFactor=mix(roughnessFactor,.035,pud);')
 .replace('#include <metalnessmap_fragment>','float metalnessFactor=.62*pud;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66),pud*.62);')
 .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+tbn*vec3((agg.xy*2.-1.)*.42*agN*(1.-.6*lineP),0.));normal=normalize(mix(normal,nonPerturbedNormal,max(pud*.985,damp*.55)));')});
/* galvanised steel: spangle, scuffs and rust creeping from the edges */
const steelPatch=m=>addTo(m,'steel',s=>{vwp(s);s.uniforms.N=NU;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D N;')
 .replace('#include <roughnessmap_fragment>','vec2 su=vec2(vWp.x+vWp.z,vWp.y*2.);float sg=texture2D(N,su*.9).b,sr=smoothstep(.62,.78,texture2D(N,su*.11).r*.7+texture2D(N,su*.7).g*.34);diffuseColor.rgb=mix(diffuseColor.rgb*(.75+.4*sg),vec3(.2,.075,.03),sr*.85);float roughnessFactor=mix(.2+.26*sg,.9,sr);')
 .replace('#include <metalnessmap_fragment>','float metalnessFactor=1.-sr*.9;')});
/* wind: bend whole plants by height, each with its own phase */
const swayPatch=(m,k)=>addTo(m,'sway'+k,s=>{s.uniforms.T=TU;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float T;').replace('#include <begin_vertex>',`#include <begin_vertex>
 #ifdef USE_INSTANCING
 {vec3 ip=instanceMatrix[3].xyz;float g=sin(T*.7+ip.x*.03+ip.z*.05)*.5+.8,w=sin(T*1.9+ip.x*.6+ip.z*.4)*.7+sin(T*4.3+ip.x*1.7+position.x*2.)*.3;transformed.xz+=vec2(.8,.6)*w*g*${k}*pow(max(position.y,0.),1.4);}
 #endif`)});
/* cut-out textures fade to black at their edges in the smaller mips: divide the coverage back out */
const unblack=m=>addTo(m,'ub',s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb/=max(diffuseColor.a,.2);')});
/* painted boards, brick, shingles, tin and lit windows for the roadside buildings. surf = (roughness, kind) */
const townPatch=m=>addTo(m,'town',s=>{vwp(s);s.uniforms.N=NU;s.uniforms.nt=nightU;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 surf;attribute float glow;varying vec2 vSurf;varying float vGlow;varying vec3 vO,vON;').replace('#include <begin_vertex>','#include <begin_vertex>\nvSurf=surf;vGlow=glow;vO=position;vON=normal;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D N;uniform float nt;varying vec2 vSurf;varying float vGlow;varying vec3 vO,vON;float kd,lit;float ln(float x,float w){float d=fwidth(x)+.0001;float f=abs(fract(x)-.5);return smoothstep(.5-w-d,.5-w+d,f)*clamp(1.4-d*2.,0.,1.);}')
 .replace('#include <color_fragment>',`#include <color_fragment>
 kd=floor(vSurf.y+.5);float hx=abs(vON.x)>.5?vO.z:vO.x;float gn=texture2D(N,vec2(hx,vO.y)*.23+vO.zx*.05).r*.6+texture2D(N,vec2(hx,vO.y)*.9).b*.4,dk=0.;lit=0.;
 if(kd==1.)dk=ln(vO.y*4.6,.05)*.5;else if(kd==2.){float r=vO.y*7.;dk=max(ln(r,.07),ln(hx*2.6+step(1.,mod(r,2.))*.5,.035))*.4;diffuseColor.rgb*=.8+.4*texture2D(N,floor(vec2(hx*2.6+step(1.,mod(r,2.))*.5,r))*.137).b;}
 else if(kd==3.)dk=ln(hx*3.2,.045)*.55;else if(kd==4.)dk=(.5+.5*sin(hx*24.))*.3;else if(kd==6.)dk=max(ln(vO.z*3.+vO.y*2.,.08),ln(vO.x*2.5,.05)*.6)*.45;
 diffuseColor.rgb*=(1.-dk)*mix(.62,1.16,gn)*mix(.7,1.,smoothstep(-.2,1.4,vO.y));if(kd==5.)lit=step(.42,fract(sin(dot(floor(vO.xz*.8+vO.y*.3),vec2(12.9,78.2))+vWp.x*0.)*4375.5));`)
 .replace('#include <roughnessmap_fragment>','float roughnessFactor=vSurf.x;').replace('#include <metalnessmap_fragment>','float metalnessFactor=kd==4.?.75:0.;')
 .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*vGlow*(.25+nt*1.4)+(kd==5.?vec3(1.,.62,.26)*lit*(nt*2.4+.05):vec3(0.));')});
