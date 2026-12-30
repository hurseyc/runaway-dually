/* ---------- shared render inputs: 3D noise, last frame's colour + depth, clocks ---------- */
/* tileable 3D noise for fog, smoke and clouds: r = big soft shapes, g = finer billows */
const V3=(()=>{const n=48,a=new Uint8Array(n*n*n*2),lat={};const L=(p,k)=>{const id=p+'_'+k;if(lat[id])return lat[id];const r=rng(p*977+k*31),q=new Float32Array(p*p*p);for(let i=0;i<q.length;i++)q[i]=r();return lat[id]=q};
 const ax=(p)=>{const o=[];for(let i=0;i<n;i++){const x=i/n*p,f=x-floor(x);o.push([floor(x)%p,(floor(x)+1)%p,f*f*(3-2*f)])}return o};
 const oct=(p,k)=>{const q=L(p,k),A=ax(p);return(x,y,z)=>{const[a0,a1,f]=A[x],[b0,b1,g]=A[y],[c0,c1,h]=A[z],i=(a,b,c)=>q[(c*p+b)*p+a];return lerp(lerp(lerp(i(a0,b0,c0),i(a1,b0,c0),f),lerp(i(a0,b1,c0),i(a1,b1,c0),f),g),lerp(lerp(i(a0,b0,c1),i(a1,b0,c1),f),lerp(i(a0,b1,c1),i(a1,b1,c1),f),g),h)}};
 const o=[oct(4,1),oct(8,2),oct(16,3),oct(9,4),oct(18,5)];let i=0;for(let z=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++){a[i++]=(o[0](x,y,z)*.56+o[1](x,y,z)*.29+o[2](x,y,z)*.15)*255;a[i++]=((1-abs(2*o[3](x,y,z)-1))*.62+(1-abs(2*o[4](x,y,z)-1))*.38)*255}
 const t=new THREE.Data3DTexture(a,n,n,n);t.format=THREE.RGFormat;t.minFilter=t.magFilter=THREE.LinearFilter;t.wrapS=t.wrapT=t.wrapR=THREE.RepeatWrapping;t.unpackAlignment=1;t.needsUpdate=true;return t})();
/* crushed stone in asphalt: rg = normal, b = height, a = tint of each stone */
const aggT=(()=>{const n=256,c=30,H=new Float32Array(n*n),D=new Uint8Array(n*n*4),r=rng(41),P=[];for(let i=0;i<c*c;i++)P.push([r(),r(),r(),.55+r()*.45]);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n*c,v=y/n*c,a=floor(u),b=floor(v);let d1=9,d2=9,id=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const k=((b+j+c)%c)*c+(a+i+c)%c,p=P[k],d=Math.hypot(a+i+p[0]-u,b+j+p[1]-v)/p[3];if(d<d1){d2=d1;d1=d;id=k}else if(d<d2)d2=d}H[y*n+x]=sm(0,.34,d2-d1)*(.55+.45*P[id][2]);D[(y*n+x)*4+3]=P[id][2]*255}
 const q=n-1;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x,k=i*4;D[k]=clamp(.5-(H[y*n+(x+1&q)]-H[y*n+(x-1&q)])*.9)*255;D[k+1]=clamp(.5-(H[(y+1&q)*n+x]-H[(y-1&q)*n+x])*.9)*255;D[k+2]=H[i]*255}
 const t=new THREE.DataTexture(D,n,n);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t})();
const TU={value:0},nightU={value:0},SU={pT:{value:null},pVP:{value:new THREE.Matrix4()},sN:{value:0}};
/* screen-space reflections: march the mirrored ray through the previous frame (rgb = light, a = distance) */
const SSR=`uniform sampler2D pT;uniform mat4 pVP;uniform float sN;
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
vec4 ssr(vec3 P,vec3 D){if(sN<1.)return vec4(0.);float st=.4,t=.12+st*ign(gl_FragCoord.xy);vec2 uv=vec2(.5),lu=uv;bool far=false;
 for(int i=0;i<26;i++){if(float(i)>=sN)break;vec4 c=pVP*vec4(P+D*t,1.);if(c.w<.15)return vec4(0.);uv=c.xy/c.w*.5+.5;if(uv.x<0.||uv.x>1.||uv.y>1.||uv.y<0.)return vec4(0.);
  float z=textureLod(pT,uv,0.).a,dz=c.w-z;far=dz<0.;lu=uv;
  if(dz>0.&&dz<st*1.5+.5){float a=t-st,b=t;for(int k=0;k<4;k++){float m=(a+b)*.5;c=pVP*vec4(P+D*m,1.);uv=c.xy/c.w*.5+.5;if(c.w>textureLod(pT,uv,0.).a)b=m;else a=m;}lu=uv;far=true;break;}
  t+=st;st*=1.34;}
 if(!far)return vec4(0.);vec2 e=smoothstep(vec2(0.),vec2(.1,.08),lu)*smoothstep(vec2(0.),vec2(.1,.14),1.-lu);return vec4(min(textureLod(pT,lu,0.).rgb,vec3(2.6)),e.x*e.y);}`;
