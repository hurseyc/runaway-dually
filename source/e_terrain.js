/* sharp-crested noise: folds in the field become ridgelines, and each octave only cuts where the last one stood proud */
const ridge=(x,y)=>{let a=.56,f=1,w=1,v=0;for(let i=0;i<5;i++){let r=1-abs(2*n2(x*f+i*17.3,y*f+i*9.1)-1);r=r*r*w;v+=r*a;w=clamp(r*1.8);a*=.5;f*=2.07}return v};
const mtn=(x,u,d,A)=>d<5?0:sm(8,45,d)*8*ridge(x*.027,u*.031+9)+sm(24,150,d)*A*ridge(x*.0083,u*.0099)+sm(110,300,d)*24;
/* everything that depends only on s is worked out once per row */
const SP={s:NaN};const sp=s=>{if(SP.s!==s){SP.s=s;SP.c=zmix(s-S0,'cliff');SP.g=glade(s);SP.r=river(s);const t=town(s);SP.R=max(t,lotFlat(s,1));SP.L=max(t,lotFlat(s,-1));SP.n=n2(s*.011+3+HO,1.5);SP.v=n2((s+HO)*.006+40,2.5)}return SP};
const reseed=k=>{SD=k|0;HO=(h2(SD,77)*9000)|0;SP.s=NaN;wide.s=NaN;siteC.clear();P1.age=0};
const hill=(s,u)=>{if(u>=0){const d=u-8.3;if(d<=0)return 0;const p=sp(s),c=p.c*(.35+.95*sm(.3,.7,p.n)),st=c*1.7+.16,cap=9+c*24,fl=p.R*(1-sm(32,60,d));
  const near=cap*(1-exp(-d*st/cap))+(n2(s*.09+HO,u*.14)-.5)*min(d*.75,5)+(n2(s*.3,u*.4)-.5)*min(d*.5,1.3)*c;
  return (1-.94*p.g*(1-sm(30,60,u)))*(near+mtn(s+HO,u,d,34+48*p.c))*(1-fl)+.12*fl}
 const d=-(u+16.2);if(d<=0)return 0;const p=sp(s),v=lerp(-30,15,p.v)*(1-p.r),fl=p.L*(1-sm(32,60,d)),far=mtn(s+HO,u-300,d,30+38*p.c);
 let h=v*(1-exp(-d*.62/max(8,abs(v))))*(1-sm(60,170,d))+(n2(s*.07+20+HO,u*.09)-.5)*min(d*.5,7)*(1-p.r)+far;h=h*(1-fl)+.1*fl;
 if(p.r>0){const w=(n2(s*.045+HO,9)-.5)*9,bed=lerp(.7,-3.8,sm(.2,.85,p.r)),q=lerp(lerp(-.2,bed+(n2(s*.12,u*.16)-.5)*1.3,sm(.6,4.5+(n2(s*.13,4)-.5)*3,d)),1.8+far,sm(29,43,d+w));h=lerp(h,q,sm(0,.35,p.r))}
 return h};
/* past 45 m the ground follows a smoothed heading, so tight bends never fold the mountains over themselves */
const hdg=s=>{let a=0;for(let i=-4;i<=4;i++){const q=max(-OFF+4,s+i*28);Path.need(q);a+=Path.a[floor((q+OFF)/DS)]}return a/9};
const wide=(s,u,h,o,fr)=>{const c=clamp(u,-45,45);world(s,c,h,o,fr);const e=u-c;if(e){if(wide.s!==s){wide.s=s;const a=hdg(s);wide.c=cos(a);wide.n=sin(a)}o.x+=wide.c*e;o.z+=wide.n*e}return o};
const RU=[8.2,8.9,9.8,11,12.6,15,18.5,23,28,34,41,49,58,68,79],LU=[-16.1,-16.9,-18,-19.6,-21.6,-25,-31,-38,-45,-51,-57,-64,-72,-81],XU=[-300,-268,-240,-216,-195,-176,-159,-144,-131,-119,-108,-98,-89,-81,-74,-66,-45,0,45,64,72,79,87,96,106,117,129,142,157,174,193,215,240,268,300];
const snowU=z=>z.tree=='pine'?-8:z.tree=='broad'?46:z.tree=='city'?52:999;
/* ground colour from height, slope and zone */
const TC={a:C(0),b:C(0),c:C(0),d:C(0),e:C(0),o:C(0)};
const terrRow=d=>{zmix(d,'ga',TC.a);zmix(d,'gb',TC.b);zmix(d,'ra',TC.c);zmix(d,'rb',TC.d);const z=zoneAt(d);TC.sn=lerp(min(snowU(z.a),90),min(snowU(z.b),90),sm(z.end-90,z.end,z.q));TC.sn=TC.sn>80?999:TC.sn};
const terrCol=(s,u,h,ny,wy)=>{const c=TC.o,n1=fbm(s*.06,u*.11+50),rk=sm(.2,.42,1-ny+(n1-.5)*.34),str=n2(wy*.55,s*.03);c.copy(TC.a).lerp(TC.b,sm(.3,.7,n1)).lerp(TC.e.copy(TC.c).lerp(TC.d,str),rk);const sn=sm(TC.sn,TC.sn+14,h+(n1-.5)*22)*sm(.35,.62,ny);if(sn>0)c.lerp(cW,sn*.9);const k=.8+n2(s*.4,u*.6)*.45;c.r*=k;c.g*=k;c.b*=k;return c};
const CL=60;
