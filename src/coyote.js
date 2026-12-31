// The coyote: how the two of them met. Folded from card after the owner's photograph (photos/campus.jpg): sitting
// upright in the snow, big ears, pale chest, the full tail with its dark tip laid to one side. It waits at the
// University, leaps on to the track as the train leaves and runs behind it, always in the picture, past the arena and
// over the bridge, until the dragon carries the train away; and at the last station it has caught up. Nowhere else: it
// is the one thing to be noticed. Acted like a model under a stop-motion camera (lemo-animi): a small move the other
// way first, a little too far, then rest; the tail, the ears and the scarf always arrive last; twelve poses a second.
import {T,PI,scene,group,Cut,spill,createPrng,lampLit} from './paper.js';
import {onLine,mileage,railZ,view,ease,legs,end,total,distance,speed,gaze} from './route.js';
const {sin,cos,max,min,abs,floor,hypot,atan2}=Math,D=PI/180,K=1.62;                                      // sitting, it is about half as high as the carriage
const BACK=['#51483f','#40382f','#645a4f','#352f29'],SIDE=['#7f7060','#71634f','#8d7d69','#665a4a'],RUST=['#775843','#684b38','#85654c'],PALE=['#dcd2c0','#cfc3ae','#e6ddcd'],WHITE=['#f6f0e4','#ece3d3','#fbf7ee'],NOSE=['#70502f','#624528','#7e5c3a'],DARK=['#1d1917','#262120'],GREEN='#1c8a4d',GOLD='#ffcb2e';
const THIGH=.29,SHANK=.365,FOOT=.335;                                      // the three lengths of a hind leg
const lift=(m,k=1.22,q=.3)=>{const a=m.geometry.attributes.color;for(let i=0;i<a.array.length;i++)a.array[i]*=k;m.material=lampLit(q);return m};
/** Facets of one colour each, collected and cut in one go. */
class Folds{
 constructor(p,seed){this.c=new Cut(p);this.bins=new Map();this.r=createPrng(seed)}
 tri(col,...v){if(!this.bins.has(col))this.bins.set(col,[]);this.bins.get(col).push(...v.flat())}
 /** A skin over rings [x, y, half height, half width]; paint(u along, v: 1 top to -1 below) names a list of inks. */
 loft(rings,paint,n=10,z0=0){
  const P=(q,k)=>{const a=k/n*2*PI;return [q[0]+(q[4]||0)*cos(a),q[1]+q[2]*cos(a),z0+q[3]*sin(a)]},pick=(u,v)=>this.r.pick(paint(u,v));
  for(let i=0;i+1<rings.length;i++)for(let k=0;k<n;k++){const A=P(rings[i],k),B=P(rings[i],k+1),E=P(rings[i+1],k),F=P(rings[i+1],k+1),u=(i+.5)/(rings.length-1),v=cos((k+.5)/n*2*PI);this.tri(pick(u,v),A,B,F);this.tri(pick(u,v),A,F,E)}
  for(const [q,s,u] of [[rings[0],1,0],[rings[rings.length-1],-1,1]])for(let k=0;k<n;k++){const a=P(q,k),b=P(q,k+1),m=[q[0],q[1],z0];s>0?this.tri(pick(u,cos((k+.5)/n*2*PI)),m,b,a):this.tri(pick(u,cos((k+.5)/n*2*PI)),m,a,b)}
  return this
 }
 /** A lock of fur: a small pointed card lying along the coat. */
 tuft(col,[x,y,z],[a,b,c],w){const l=hypot(a,b,c)||1,s=[-c/l*w,0,a/l*w];if(hypot(...s)<w*.3)s[0]=w;this.tri(col,[x-s[0],y,z-s[2]],[x+a,y+b,z+c],[x+s[0],y,z+s[2]])}
 seal(k,q){for(const [col,v] of this.bins){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();this.c.add(g,col,0,0,0)}return lift(this.c.seal(),k,q)}
}
/** Builds the animal. x forward, y up. Every joint is a group; pose() sets them all. */
function model(){
 const root=group(scene),body=group(root),fore=group(body),rear=group(body);root.scale.setScalar(K);
 const coat=(u,v)=>v>.55?BACK:v>-.35?SIDE:PALE;
 {const f=new Folds(fore,11);f.loft([[-.14,.015,.165,.135],[.06,0,.2,.152],[.24,-.012,.228,.166],[.4,-.002,.232,.164],[.53,.025,.19,.142],[.62,.05,.115,.092]],(u,v)=>u>.62&&v<.35?PALE:coat(u,v));
  // The dark saddle over the shoulders and the pale bib, in loose locks.
  const r=f.r;for(let i=0;i<78;i++){const x=.46-.62*r(),z=(r()-.5)*.24;f.tuft(r.pick(i%5<2?BACK:DARK),[x,.185-.9*z*z,z],[-.15-.07*r(),.045+.035*r(),z*.25],.03)}for(let i=0;i<30;i++){const x=.42-.5*r(),e=r()<.5?-1:1;f.tuft(r.pick(i%2?BACK:DARK),[x,.05+.09*r(),e*(.135+.012*r())],[-.13,.012,e*.012],.02)}
  for(let i=0;i<44;i++){const a=(r()-.5)*2.2,y=.12-.3*r();f.tuft(r.pick(i%5?PALE:SIDE),[.58-.1*abs(a)-.22*max(0,-y),y,.15*sin(a)],[.05,-.15-.05*r(),.03*a],.034)}f.seal()}
 {const f=new Folds(rear,12);f.loft([[.12,.015,.168,.138],[-.08,.03,.152,.132],[-.28,.03,.168,.148],[-.44,.02,.182,.152],[-.57,.035,.13,.112],[-.65,.05,.06,.06]],(u,v)=>u>.75&&v<.2?RUST:coat(u,v));const r=f.r;for(let i=0;i<58;i++){const x=.1-.66*r(),z=(r()-.5)*.22;f.tuft(r.pick(i%5<2?BACK:DARK),[x,.175-.8*z*z,z],[-.15,.035,z*.2],.028)}f.seal()}
 const neck=group(fore,.46,.06,0);{const f=new Folds(neck,13);f.loft([[-.06,-.03,.2,.165],[.1,-.01,.185,.155],[.24,.01,.155,.135],[.37,.02,.12,.115]],(u,v)=>v>.3?BACK:v>-.2?SIDE:PALE);const r=f.r;for(let i=0;i<54;i++){const a=r()*2*PI,x=.02+.28*r(),q=.17-.12*x;f.tuft(r.pick(cos(a)>.1?(i%5<2?BACK:DARK):cos(a)>-.35?SIDE:PALE),[x,q*cos(a),q*.88*sin(a)],[-.14,.03*cos(a),.05*sin(a)],.036)}f.seal()}
 // The scarf in the University's colours, wound at the foot of the neck.
 const wrap=group(neck,.04,-.01,0);{const c=new Cut(wrap);for(const [x,q] of [[-.05,GREEN],[.015,GOLD],[.08,GREEN]])c.add(new T.TorusGeometry(.178,.05,7,20).scale(1,1,.9).rotateY(PI/2),q,x,0,0);c.add(new T.SphereGeometry(.075,9,7),GREEN,.03,-.06,.17);lift(c.seal(),1.2,.3)}
 const ends=[0,1].map(i=>{const a=group(wrap,.02,-.07,.19),b=group(a,-.24,0,0),mk=(p,k)=>{const c=new Cut(p);for(let j=0;j<3;j++)c.block((j+i+k)%2?GOLD:GREEN,-.04-.08*j,0,0,.082,.13-.012*i,.03);if(k)for(let j=-1;j<2;j++)c.block(GOLD,-.27,j*.04,0,.07,.02,.02);lift(c.seal(),1.2,.3)};mk(a,0);mk(b,1);return [a,b]});
 // The head, measured on photographs and a skull (183 mm long, 95 wide): from the eye to the tip of the nose it is less
 // than half of the head and no longer than an ear; brow and muzzle run down in nearly one line; the corner of the mouth
 // lies under the eye. One unit here is about 440 mm.
 const head=group(neck,.34,.03,0);
 {const f=new Folds(head,14),r=f.r,X=[-.15,-.11,-.04,.05,.13,.2,.24,.29,.35,.385],C=[.02,.03,.045,.052,.045,.027,-.004,-.029,-.05,-.054],H=[.06,.1,.135,.138,.12,.087,.066,.049,.033,.025],W=[.066,.11,.145,.148,.131,.103,.08,.06,.048,.04];
  f.loft(X.map((x,k)=>[x,C[k],H[k],W[k]]),(u,v)=>u>.6?(v>.22?NOSE:v>-.12?SIDE:WHITE):u>.5?(v>.35?NOSE:v>-.3?SIDE:WHITE):v>.42?BACK:v>-.2?SIDE:PALE,14);
  const at=(x,k,a)=>{let n=0;while(n<X.length-2&&X[n+1]<x)n++;const q=(x-X[n])/(X[n+1]-X[n]),m=A=>A[n]+(A[n+1]-A[n])*q;return [x,m(C)+m(H)*cos(a),k*m(W)*sin(a)]},out=(p,k,d)=>[p[0]+d*.3,p[1],p[2]+k*d];
  const c=f.c;c.add(new T.SphereGeometry(.031,12,9).scale(.74,.72,1),'#14111a',.39,-.043,0);
  for(const e of [-1,1]){
   // The dark line of the mouth, back to under the eye, between white lips.
   const L=[.178,.22,.265,.31,.355,.388].map((x,k)=>[out(at(x,e,1.98+.05*k),e,.004),out(at(x,e,2.1+.05*k),e,.004)]);for(let k=0;k+1<L.length;k++){const [a,b]=L[k],[p,q]=L[k+1];e>0?(f.tri(DARK[0],a,b,p),f.tri(DARK[0],b,q,p)):(f.tri(DARK[0],a,p,b),f.tri(DARK[0],b,p,q))}
   // The ruff of the cheeks, well behind the eye, and the pale fur round it.
   for(let k=0;k<20;k++){const a=1.5+.95*r(),x=.12-.16*r(),p=at(x,e,a);f.tuft(r.pick(a>1.95?WHITE:a>1.7?PALE:SIDE),p,[-.1,-.035-.03*r(),e*.045],.03)}
   for(let k=0;k<6;k++){const p=at(.06-.014*k,e,.95+.4*r());f.tuft(r.pick(SIDE),p,[-.08,.004,e*.02],.024)}
   for(const [x,a,col] of [[.15,1.3,PALE[0]],[.176,1.6,WHITE[1]],[.208,1.66,WHITE[0]]]){const p=out(at(x,e,a),e,.002);f.tuft(col,p,[-.034,-.012,e*.008],.016)}
   // Black-rimmed, amber, looking forward and out: seen from in front as well as from the side.
   const g=group(head,.2165,.0535,e*.069);g.rotation.set(0,-e*.74,.3,'YZX');const eye=new Cut(g),shell=(q,k)=>new T.SphereGeometry(q,18,12).scale(.34,k,1),slant=e*.24;
   eye.add(shell(.032,.66),'#17110f',0,0,0,slant);eye.add(shell(.0232,.82),'#f0a42c',.0036,-.0004,0,slant);eye.add(shell(.0112,1.08),'#0d0a0c',.0082,-.0002,0);eye.add(new T.SphereGeometry(.0052,8,6),'#ffffff',.0112,.0075,-e*.0062);
   // The lid cuts the round of the eye off above, as on every wild dog.
   {const a=new T.SphereGeometry(.0335,16,8,0,2*PI,0,1.02).scale(.44,.76,1.02);eye.add(a,BACK[1],.0012,.0012,0,slant+e*.06)}
   f.tri(DARK[0],...(e>0?[at(.232,e,1.02),at(.246,e,1.2),at(.222,e,1.12)]:[at(.232,e,1.02),at(.222,e,1.12),at(.246,e,1.2)]).map(p=>out(p,e,.003)));
   const m=eye.seal();m.castShadow=false;lift(m,1.12,.5);
   for(let j=0;j<3;j++)c.add(new T.SphereGeometry(.0033,5,4),'#4a3b31',...out(at(.345-.022*j,e,1.62+.12*(j%2)),e,.001))}
  f.seal(1.2,.32)}
 // Ears as long as the muzzle, broad, round at the tip, leaning a little outwards; dark rim, cream inside.
 const ears=[-1,1].map(e=>{const g=group(head,.03,.135,e*.088),f=new Folds(g,20+e),N=5,wide=[.88,1,.88,.56,.1],w=.079,H=.285,P=(k,q,d)=>{const y=k===N-1?1:k/(N-1)*.95,a=q*w*wide[k];return [.012*y-.04*(1-(q*q))*(1-.55*y)+d,y*H,a+e*.05*y]},Q=[-1,-.5,0,.5,1];
  for(let k=0;k+1<N;k++)for(let j=0;j<4;j++){const a=P(k,Q[j],0),b=P(k,Q[j+1],0),c=P(k+1,Q[j],0),d=P(k+1,Q[j+1],0),ink=k===N-2?DARK[1]:f.r.pick(j===0||j===3?BACK:RUST);f.tri(ink,a,c,b);f.tri(ink,b,c,d);
   const i=[a,b,c,d].map(p=>[p[0]+.006,p[1],p[2]]),pale=j===0||j===3?RUST[2]:k===0&&j===(e>0?1:2)?'#6d5a4c':f.r.pick(PALE);f.tri(pale,i[0],i[1],i[2]);f.tri(pale,i[1],i[3],i[2])}
  for(let k=0;k<5;k++)f.tuft(PALE[k%3],[-.012,.008+.01*k,(k%2?1:-1)*.03],[.012,.06,(k%2?-.008:.008)],.013);
  f.seal(1.2,.32).rotation.y=-e*.44;return g});
 const jaw=group(head,.12,-.066,0);{const f=new Folds(jaw,31);f.loft([[-.03,-.006,.032,.09],[.07,-.013,.027,.066],[.14,-.017,.021,.049],[.2,-.014,.012,.032]],()=>WHITE,10);f.c.add(new T.SphereGeometry(.03,10,6).scale(2.7,.3,1),'#f0707f',.105,.01,0);f.seal(1.2,.32)}
 // Tail in three lengths, thin at the root, full, and dark at the tip.
 const tail=[];let at=group(rear,-.6,.08,0);for(const [i,rings] of [[0,[[.03,0,.052,.05],[-.12,0,.098,.09],[-.25,0,.135,.122]]],[1,[[.03,0,.128,.116],[-.12,0,.152,.138],[-.26,0,.158,.144]]],[2,[[.03,0,.152,.138],[-.1,0,.146,.132],[-.22,0,.1,.092],[-.36,0,.01,.01]]]]){const f=new Folds(at,40+i),r=f.r;f.loft(rings,(u,v)=>i===2&&u>.34||i===0&&u<.5&&v>.3?DARK:v>.2?BACK:v>-.55?SIDE:PALE,9);for(let j=0;j<34;j++){const a=r()*2*PI,x=.02-.24*r(),q=[.092,.142,.124][i];f.tuft(r.pick(i===2&&x<-.05?DARK:cos(a)>.2?(j%3?BACK:DARK):cos(a)>-.5?SIDE:PALE),[x,q*cos(a),q*.92*sin(a)],[-.13,.035*cos(a),.045*sin(a)],.034)}f.seal();tail.push(at);if(i<2)at=group(at,-.25,0,0)}
 const limb=(p,seed,rings,ink)=>{const f=new Folds(p,seed);f.loft(rings.map(([y,rx,rz,x=0])=>[x,y,0,rz,rx]),ink,8);f.seal();return p};
 // Legs hang straight down when every angle is nought. A ring here lies flat: x and z radius at a height.
 const flat=(p,seed,rings,ink)=>{const f=new Folds(p,seed),n=8,P=([y,rx,rz,x=0],k)=>{const a=k/n*2*PI;return [x+rx*sin(a),y,rz*cos(a)]};for(let i=0;i+1<rings.length;i++)for(let k=0;k<n;k++){const A=P(rings[i],k),B=P(rings[i],k+1),E=P(rings[i+1],k),F=P(rings[i+1],k+1),q=()=>f.r.pick(ink((i+.5)/(rings.length-1),sin((k+.5)/n*2*PI)));f.tri(q(),A,F,B);f.tri(q(),A,E,F)}return f};
 const paw=(p,y,ink)=>{const c=new Cut(p);c.add(new T.SphereGeometry(.052,9,6).scale(1.35,.62,1),ink,.03,y,0);for(const z of [-.024,0,.024])c.add(new T.SphereGeometry(.02,6,5),ink,.092,y-.004,z);for(const z of [-.024,0,.024])c.block('#2a2422',.112,y-.004,z,.014,.012,.008);lift(c.seal())};
 const front=[-1,1].map(e=>{const a=group(fore,.39,-.07,e*.115),b=group(a,0,-.36,0);flat(a,50+e,[[.13,.1,.06],[.02,.105,.066],[-.16,.074,.052],[-.38,.046,.04]],(u,v)=>u<.4?SIDE:RUST).seal();flat(b,60+e,[[.03,.045,.04],[-.18,.036,.034],[-.33,.034,.034],[-.36,.04,.036]],(u,v)=>v>.5?PALE:v>.1?SIDE:RUST).seal();paw(b,-.365,RUST[2]);return [a,b]});
 // Behind, a dog walks on its toes: the short thigh is a broad haunch that keeps the knee against the belly, the shank
 // runs back from it, and the joint one sees is the heel, high up and pointing backwards, over a long upright foot.
 const back=[-1,1].map(e=>{const a=group(rear,-.46,-.01,e*.115),b=group(a,0,-THIGH,0),c=group(b,0,-SHANK,0);flat(a,70+e,[[.17,.13,.06,-.02],[.05,.18,.082,-.02],[-.09,.158,.08,-.015],[-.2,.108,.066,-.005],[-.31,.062,.05]],(u,v)=>u<.62?SIDE:RUST).seal();flat(b,80+e,[[.04,.066,.05],[-.08,.064,.047],[-.2,.044,.038,-.004],[-.31,.031,.031,-.01],[-.375,.034,.03,-.018]],()=>RUST).seal();flat(c,90+e,[[.05,.03,.026,-.022],[0,.04,.033,-.014],[-.07,.03,.029],[-.22,.026,.028],[-.335,.032,.033]],(u,v)=>v>.5?PALE:v>0?SIDE:RUST).seal();paw(c,-FOOT+.005,RUST[2]);return [a,b,c]});
 return {root,body,fore,rear,neck,head,ears,jaw,tail,front,back,wrap,ends}
}
// A pose: angles in degrees against the ground, so that the back can tilt without the legs going with it.
// p tilt of the back, bend of the spine, n neck, m muzzle, j jaw, e ears (0 up, 1 laid back), t tail (0 level, 90 hanging),
// u its curl, w its swing, f and h: upper and lower fore legs, thigh, shank and foot behind, s: how much it sits.
const SIT={p:46,b:0,n:66,m:-7,j:0,e:0,t:4,u:3,w:52,f:[0,-1,0,-1],h:[99,-61,87,99,-61,87],s:1};
const STAND={p:0,b:0,n:50,m:-6,j:0,e:0,t:70,u:-7,w:0,f:[5,-2,1,-4],h:[38,-54,3,29,-60,-5],s:0};
const CROUCH={p:-3,b:9,n:16,m:-3,j:0,e:.75,t:38,u:-8,w:0,f:[36,-34,28,-38],h:[70,-62,16,64,-66,10],s:0};
const BOW={p:-25,b:-7,n:38,m:4,j:13,e:.1,t:-38,u:-14,w:0,f:[58,66,54,64],h:[30,-50,3,23,-53,-2],s:0};
const BRAKE={p:15,b:8,n:44,m:-9,j:6,e:.55,t:26,u:-10,w:0,f:[42,30,34,24],h:[84,-50,34,78,-54,30],s:.15};
const HOWL={...SIT,p:48,n:84,m:60,j:23,e:.85,t:8,w:38};
const LEAP={p:9,b:-13,n:26,m:0,j:9,e:.5,t:24,u:-8,w:0,f:[66,52,58,40],h:[-16,-66,-44,-25,-74,-54],s:0};
const mix=(a,b,w)=>{if(w<=0)return a;if(w>=1)return b;const o={};for(const k in a)o[k]=Array.isArray(a[k])?a[k].map((v,i)=>v+(b[k][i]-v)*w):a[k]+(b[k]-a[k])*w;return o};
/** The gallop: gathered under itself at q = 0, stretched out over the snow at one half. */
function gallop(q){
 const C=u=>cos(2*PI*u),S=u=>sin(2*PI*u),F=u=>{const a=9-49*C(u);return [a,a-8-82*max(0,S(u))**1.15]},H=u=>{const x=max(0,-S(u))**1.1;return [26+34*C(u)+6*x,-36+15*C(u)-40*x,-1+33*C(u)+10*x]};                    // reaching under the belly, pushing off behind, folded on the way forward
 return {p:5.5*S(q+.08),b:2+10*C(q),n:27+6*S(q+.2),m:-3,j:15+3*S(q*2),e:.72,t:43+11*S(q-.22),u:13*S(q-.42)-5,w:7*S(q-.3),f:[...F(q),...F(q-.11)],h:[...H(q),...H(q-.1)],s:0,air:.05+.13*max(0,-C(q+.04))}
}
/** Sets every joint and puts the lowest paw, or the rump, on the ground. more: turn of the head, wind in the scarf. */
function pose(o,P,{turn=0,roll=0,wind=0,clock=0,shake=0,breath=0}={}){
 const p=P.p*D,b=P.b*D,F=p-b,R=p+b;o.body.rotation.z=p;o.fore.rotation.z=-b;o.rear.rotation.z=b;
 o.neck.rotation.set(0,turn*.45,P.n*D-F,'YZX');o.head.rotation.set(roll,turn*.75,(P.m-P.n)*D,'YZX');o.jaw.rotation.z=-P.j*D;
 o.ears.forEach((g,i)=>{const e=i?1:-1;g.rotation.set(e*(.16+.35*P.e),0,.05+1.05*P.e+(i?shake:0))});
 o.tail[0].rotation.set(0,P.w*D,P.t*D-R,'YZX');o.tail[1].rotation.set(0,P.w*D*.6,P.u*D);o.tail[2].rotation.set(0,P.w*D*.5,P.u*D*.8);
 o.front.forEach(([a,c],i)=>{a.rotation.z=P.f[2*i]*D-F;c.rotation.z=(P.f[2*i+1]-P.f[2*i])*D});
 o.back.forEach(([a,c,d],i)=>{const [x,y,z]=P.h.slice(3*i,3*i+3);a.rotation.z=x*D-R;c.rotation.z=(y-x)*D;d.rotation.z=(z-y)*D});
 let low=9;for(let i=0;i<2;i++){const f=.39*sin(F)-.07*cos(F)-.36*cos(P.f[2*i]*D)-.395*cos(P.f[2*i+1]*D),h=-.46*sin(R)-.01*cos(R)-THIGH*cos(P.h[3*i]*D)-SHANK*cos(P.h[3*i+1]*D)-(FOOT+.03)*cos(P.h[3*i+2]*D);low=min(low,f,h)}
 const rump=-.55*sin(R)-.13*cos(R),stand=-low+(P.air||0),sit=-rump;o.body.position.y=stand+(sit-stand)*P.s+.006*breath;
 o.fore.scale.setScalar(1+.012*breath);
 o.ends.forEach(([a,c],i)=>{const w=wind,k=clock*(9+2*i)+i*1.7;a.rotation.set(.1*i,.35*w*sin(k)*.5-.2*w,(1-w)*(1.45+.12*i)-P.n*D*(1-w)*.9+w*(-.95+.25*sin(k)),'ZYX');c.rotation.set(0,.3*w*sin(k-1),.45*w*sin(k-1.2)-.08*(1-w))})
}
// ---- the three scenes --------------------------------------------------------------------------------------------
const STEP=1/60,STRIDE=3.9,twos=t=>floor(t*12+1e-6)/12,near=(a,b)=>{let d=(b-a)%(2*PI);if(d>PI)d-=2*PI;if(d<-PI)d+=2*PI;return d};
/** How wide the mouth is, twelve times a second: the loudness of the recording itself (sounds/howl.mp3). */
const SONG=[0.13, 0.35, 0.29, 0.44, 0.71, 0.97, 0.7, 0.65, 0.47, 0.34, 0.46, 0.4, 0.44, 0.47, 0.68, 0.69, 1.0, 0.73, 0.48, 0.55, 0.66, 0.87, 0.52, 0.96, 0.94, 1.0, 1.0, 0.99, 0.83, 0.79, 0.54, 0.42, 0.25, 0.12, 0.06, 0.02],CALL=SONG.length/12;
/** A way over the snow: points joined, measured along their length. */
function trail(points){
 const L=[0];for(let i=1;i<points.length;i++)L.push(L[i-1]+hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]));const n=points.length;
 const at=s=>{let a=0,b=n-1;while(b-a>1){const m=(a+b)>>1;if(L[m]<s)a=m;else b=m}const u=(s-L[a])/(L[b]-L[a]);return [points[a][0]+(points[b][0]-points[a][0])*u,points[a][1]+(points[b][1]-points[a][1])*u]};
 return {length:L[n-1],at:s=>{const [x,z]=at(s),p=at(s-1.4),q=at(s+1.4);return {x,z,yaw:atan2(-(q[1]-p[1]),q[0]-p[0])}}}
}
const bend=(a,b,c,d,n=40)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return [0,1].map(k=>u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k])});
/** A run along a trail: pace(t, how far, how fast) says how fast it wants to go next. Kept as tables, so the slider finds the same picture. */
function sprint(way,from,to,pace){
 const n=floor((to-from)/STEP)+1,S=new Float64Array(n),V=new Float64Array(n),Q=new Float64Array(n);for(let i=1;i<n;i++){V[i]=max(0,pace(from+i*STEP,S[i-1],V[i-1]));S[i]=S[i-1]+V[i]*STEP;Q[i]=Q[i-1]+V[i]*STEP/STRIDE}
 let k=n-1;while(k>1&&V[k-1]<.05)k--;const at=(A,t)=>{const x=max(0,min(n-1.001,(t-from)/STEP)),i=floor(x);return A[i]+(A[i+1]-A[i])*(x-i)};
 return {from,stop:from+k*STEP,S:t=>at(S,t),V:t=>at(V,t),Q:t=>at(Q,t),at:t=>way.at(at(S,t)),on:s=>way.at(s)}
}
const brakes=(left,a=17)=>left<=.02?0:Math.sqrt(2*a*left),toward=(v,w,a)=>v+max(-a*STEP,min(a*STEP,w-v));
// 1. The University. It waits to the left of the train as the picture stands at the stop, well inside even a narrow
// window, exactly as on the photograph; asks the train to play, and is off across the foreground: it knows a short cut.
const T0=legs[0].end,GO=T0+2.05,SEAT=(()=>{const v=view(T0),s=sin(v.yaw),c=cos(v.yaw),l=-5.7,e=7.4;return [v.x+l*c+e*s,v.z-l*s+e*c]})();
// 2. The run, in one piece from the University to the middle of the bridge: across the snow, a leap over the rail, and
// then on the track itself, a carriage length behind the train, where nothing ever stands and nothing hides it. The
// crowd falls in behind it.
const LAG=8.6,REST=distance(gaze.from+1)-9.7,JOIN=SEAT[0]+17,Sj=mileage(JOIN);
const cut=(()=>{const a=bend(SEAT,[SEAT[0]+6,SEAT[1]+.3],[JOIN-7.5,railZ(JOIN-7.5)+.7],[JOIN,railZ(JOIN)]),n=a.length;for(let S=Sj+.5;S<REST+8;S+=.5){const p=onLine(S);a.push([p.x,p.z])}const b=trail(a.slice(0,n)).length;return {way:trail(a),b}})();
const chase=sprint(cut.way,GO,gaze.from+9,(t,s,v)=>{const slot=cut.b+distance(t)-LAG-Sj,want=max(4,speed(t)+1.15*(slot-s));return toward(v,min(12.6,want,brakes(cut.b+REST-Sj-s)),t<GO+1?26:20)});
const HOP=(()=>{let t=GO;while(t<chase.stop&&chase.S(t)<cut.b-6.4)t+=STEP;return t})();
// 3. The last station. It has caught up.
const LAST=total-9,IN=end-4.4,home=(()=>{const a=[];for(let S=LAST-54;S<LAST+6;S+=.6){const p=onLine(S);a.push([p.x,p.z])}return trail(a)})(),RUNUP=54;
const finish=sprint(home,IN,end+4,(t,s,v)=>toward(v,min(10.4,brakes(RUNUP-s,13)),24));
/** When it calls, in travel seconds on the bridge and in seconds after the end at the station. */
export const howls={bridge:chase.stop+.95,station:9.1};
/** Ground the animal needs for itself, for the trees to ask. */
export const den=(x,z)=>x>153&&x<200&&z>1.5&&z<34&&z<x-140;
export const course=(x,z)=>x>197&&x<213&&z>-3.5&&z<7.4;
/** The lens goes to it while it calls: slowly in, and slowly back to the whole picture. w: how far. */
export function regard(t,age){
 const b=howls.bridge,w=t<end?ease(b-4.2,b-.5,t)*(1-ease(b+1.2,b+4,t)):ease(howls.station-3.1,howls.station-.15,age)*(1-ease(howls.station+CALL+.1,howls.station+CALL+3.3,age));
 // A little closer, too, while it asks the train to play.
 if(t>T0&&t<T0+4.6){const q=.42*ease(T0+.05,T0+1.1,t)*(1-ease(T0+1.9,T0+4.5,t));return q>0?{w:q,x:SEAT[0]+1.6,y:2.2,z:SEAT[1]-2.4,dist:20,pitch:9*D,yaw:view(T0).yaw}:null}
 if(w<=0)return null;const p=t<end?chase.on(cut.b+REST-Sj):home.at(RUNUP);return {w,x:p.x+(t<end?1.2:.9),y:t<end?2.05:1.95,z:p.z,dist:t<end?17.5:15.5,pitch:(t<end?7:5)*D,yaw:t<end?.02:.1}
}
export function coyote(){
 const o=model(),pool=spill(scene,0,-.15,0,5.6,4.6,.4,'#ffc98a',true),r=createPrng(90),clods=new T.InstancedMesh(new T.IcosahedronGeometry(.085,0),new T.MeshBasicMaterial({color:'#f2f7ff'}),36),M=new T.Object3D(),seeds=Array.from({length:97},()=>[r(),r(),r()]);clods.frustumCulled=false;scene.add(clods);
 /** Snow thrown up behind each stride. */
 function spray(run,t,on,y){
  let k=0;if(on){const q=run.Q(t),v=run.V(t);for(let n=floor(q);n>q-3&&n>=0;n--){const age=(q-n)*STRIDE/max(3,v);if(age>.62)continue;const p=run.on(run.S(t)-age*v-.5);for(let j=0;j<6&&k<36;j++){const [a,b,c]=seeds[(n*6+j)%97],u=age*(1.2+c);M.position.set(p.x-cos(p.yaw)*u*(1.5+2*a)+(b-.5)*1.1,y+max(0,(2.6+2.8*b)*age-8.5*age*age)+.05,p.z+sin(p.yaw)*u*(1.5+2*a)+(c-.5)*1.3);M.scale.setScalar((.6+1.1*a)*(1-age/.62));M.rotation.set(age*9*a,age*7*b,0);M.updateMatrix();clods.setMatrixAt(k++,M.matrix)}}}
  clods.count=k;clods.visible=k>0;clods.instanceMatrix.needsUpdate=true
 }
 return (t,clock,age,view)=>{
  const z=t<end?t:end+age,scene1=t>T0-9&&t<GO,scene2=t>=GO&&t<gaze.to+9,scene3=z>IN;o.root.visible=pool.visible=scene1||scene2||scene3;if(!o.root.visible){clods.visible=false;return}
  const run=scene3?finish:chase,b=twos(z),c=twos(clock),v=run.V(z),p=run.at(z),tan=p.yaw,eye=atan2(-(view.pos[2]-p.z),view.pos[0]-p.x),train=onLine(view.travel+3),him=atan2(-(train.z-p.z),train.x-p.x),up3=view.lift||0;
  let P,yaw=tan,y=0,ground=scene3?-.03:-.17+.14*ease(cut.b-3,cut.b-1.4,run.S(z)),more={clock:c,breath:sin(c*2.3)};const wag=(k,s=9.5)=>k*sin(c*s),look=a=>max(-1.2,min(1.2,near(yaw,a))),flick=(c*.31%1)>.955?.5*sin(c*40):0;
  if(scene1&&z<GO){
   // The head follows the train in; while it stands, the eyes go from the train to the one who is watching.
   const up=ease(T0+.12,T0+.5,b),bow=ease(T0+.52,T0+.86,b)*(1-ease(T0+1.5,T0+1.78,b)),low=ease(T0+1.5,T0+1.86,b),line=onLine(view.travel),to=line.yaw,sitting=eye+near(eye,to)*.3;P=mix(mix(mix(SIT,STAND,up),BOW,bow),CROUCH,low);
   yaw=sitting+near(sitting,to)*up*(1-low);yaw+=near(yaw,tan)*low;const you=ease(T0-5.6,T0-4.2,b)*(.66+.34*Math.tanh(4*sin(c*.52+.9)))*(1-up);more.turn=(look(him)*(1-you)+look(eye)*you)*(1-low);more.roll=.16*you*sin(c*.7);
   P={...P,w:P.w+wag(9*(1-up)*ease(T0-5,T0-3,b),6.5)+wag(34*bow,17)+wag(12*up*(1-low),12)};more.shake=flick*(1-up)
  }else if(z<run.stop){
   P=mix(z<run.from+1?CROUCH:STAND,gallop(run.Q(b)),ease(.8,5.2,v));const slow=z>run.stop-1.2?1-ease(3,8.5,v):0;P=mix(P,BRAKE,.85*slow*ease(.4,2.5,v));more.wind=max(.12,min(1,v/8));more.turn=0;
   if(scene2){
    // Now and then a look at whoever is watching: come on!
    const you=ease(.45,.8,sin((b-GO)*1.55-1.1))*(1-slow);more.turn=look(him)*.35*(1-you)+look(eye)*.62*you;
    const j=(z-HOP)/.56;if(j>0&&j<1){const w=ease(0,.25,j)*(1-ease(.8,1,j));P=mix(P,LEAP,w);y=.78*4*j*(1-j)}
   }
  }else{
   // Still at last: the weight comes forward, it sits, gets its breath back, looks up; and then it calls.
   const s=b-run.stop,call=scene2?howls.bridge:end+howls.station,a=b-call,sit=ease(.12,.6,s),up=ease(-.12,.22,a)*(1-ease(CALL-.25,CALL+.35,a)),dip=ease(-.5,-.2,a)*(1-ease(-.14,.06,a)),puff=ease(.2,.6,s)*(1-ease(scene2?.5:2.4,scene2?.8:3.2,s)),sitting=tan+near(tan,eye)*.46,k=floor((z-call)*12),mouth=k>=0&&k<SONG.length?SONG[k]:0;
   P=mix(BRAKE,STAND,ease(0,.22,s));P=mix(P,SIT,sit);P=mix(P,{...HOWL,j:5},up);yaw=tan+near(tan,sitting)*ease(.05,.6,s);
   const after=ease(CALL+.7,CALL+1.5,a),before=ease(.9,1.6,s)*(1-ease(-1.4,-.7,a)),you=scene3?after*(.62+.38*Math.tanh(4*sin(c*.45-1))):0,sky=scene2?after*(1-ease(gaze.to-2,gaze.to-1,b)):before,off=scene2?ease(gaze.to-2,gaze.to-1,b):0;
   P={...P,n:P.n-12*dip+2.5*up*sin(c*5),m:P.m-15*dip+20*sky+off*min(38,14+2.2*up3)+(scene3?9*after*(1-you):0),j:P.j+puff*(12+5*sin(c*15))+up*21*mouth,w:P.w+wag((scene3?16:7)*after,8.5)};
   more.turn=((scene2&&after>0?look(PI*.42)*(1-off)+look(him)*off:look(him)*.4*(1-sky))*(1-you)+look(eye)*you)*(1-up)*sit;more.roll=.2*you*sin(c*.6);more.shake=flick*(1-up);more.breath=sin(c*(puff>.2?11:2.3))*(1+1.6*puff)+2*mouth
  }
  pose(o,P,more);o.root.position.set(p.x,ground+y,p.z);o.root.rotation.y=yaw;pool.position.set(p.x,max(ground,-.12)+.05,p.z);pool.material.opacity=.36*(1-.6*min(1,abs(y)));
  spray(run,z,z>run.from&&v>3&&!(y>.12)&&z<run.stop,ground)
 }
}
/** Half strides made so far, for the sound of the paws. */
export const paws=z=>z>GO&&z<chase.stop&&!(z>HOP&&z<HOP+.56)?floor(chase.Q(z)*2):z>IN&&z<finish.stop?floor(finish.Q(z)*2):0;
