// The vocabulary of the magic valley: turned walls laid with cut-paper tiles, roofs that wave,
// arched openings, stairs that wind, rocks, crystals, trees and clouds. Everything is written
// into the card stock of landmarks/build.js, so a whole tower is one folded piece.
import {T,PI,snow} from '../paper.js';
const {sin,cos,abs,min,max,floor,round,hypot,sqrt,pow,sign}=Math;
export const cream='#fff3df',warm=['#ffc261','#ffd685','#ffb14d'],night='#2b3a63';
export const pal={
 pink:['#ff9db6','#ffb9c9','#f47f9f','#ffd3dc','#ec6a8b','#ffaabf'],mint:['#8fdcc0','#b4ecd6','#6cc7a4','#d0f4e6','#58b592','#9fe5cb'],white:['#fff6ee','#ffe9e6','#f3f0f7','#fffaf4','#fbe3e4'],
 red:['#ee4a5f','#f76a78','#d93650','#ff8a92','#e85568'],violet:['#8b5be0','#a273f0','#7446c8','#b98ff7','#6a3cba'],rose:['#ff7fae','#ff9cc0','#f0629a','#ffb7d2'],teal:['#3fa9b8','#57c0cc','#2f8fa0','#7cd3d8'],
 lime:['#a9d65a','#c2e67a','#8cc044','#d6f09a','#79ad3c'],leaf:['#5fae5c','#79c070','#4a9650','#93cf82'],stone:['#e9dfd6','#f4ece4','#d9cbc4','#cbbcc0','#efe2d8'],blush:['#f3c6c4','#f9dad3','#e9b0b4','#fbe7df','#dca2ac'],ochre:['#d9a437','#e6b64a','#c98f2c','#e0ab5c'],
 yellow:['#eab82c','#dfa722','#e2b43e','#d09a20'],cactus:['#2f9e63','#3bb273','#268552','#4cc483'],ketchup:['#e2442f','#f05a3c','#c93524','#f5714c'],orange:['#f59a4a','#ffb468','#e8823a','#ffc68a'],sky:['#7fb4f2','#9cc8fa','#6599e4','#bcdcff'],ice:['#a8e6f5','#c9f2fb','#86d3ea','#e4fbff','#74c2e2'],
 cloud:['#ffe3ee','#fff2f6','#e6dcff','#fff3d8','#d9ebff'],grass:['#7cc06a','#8fce78','#69ad5c','#a4da88'],wood:['#a8683f','#94572f','#bd7d50']};
const pick=(p,i,j)=>p[abs(floor(sin(i*12.9898+j*78.233)*43758.5453))%p.length];
export const tiles=(p,every=0,accent='#fff')=>(i,j)=>every&&(i*7+j*3)%every===0?accent:pick(p,i,j);
/** Houses that are only ever seen small and far off are cut from larger pieces. */
export const grain={v:1};
/** A profile of [radius, height], cut finer so that every tile is about `size` tall. */
export function fine(prof,size=1){size*=grain.v;const o=[prof[0]];for(let i=1;i<prof.length;i++){const [a,b]=prof[i-1],[c,d]=prof[i],n=max(1,round(hypot(c-a,d-b)/size));for(let j=1;j<=n;j++)o.push([a+(c-a)*j/n,b+(d-b)*j/n])}return o}
/** Smooth curve through the given points, for rounded walls and hats. */
export function curve(p,n=5){const o=[],g=i=>p[max(0,min(p.length-1,i))];for(let i=0;i<p.length-1;i++)for(let j=0;j<n;j++){const u=j/n,[a,b,c,d]=[g(i-1),g(i),g(i+1),g(i+2)];o.push([0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u*u+(3*b[k]-a[k]-3*c[k]+d[k])*u**3)))}o.push(p[p.length-1]);return o.map(([r,y])=>[max(0,r),y])}
const flatten=(a,q)=>q?1/pow(pow(abs(cos(a)),q)+pow(abs(sin(a)),q),1/q):1;
/** A wall turned round an axis. Returns a surface that windows and doors can be set in. */
export function turn(k,col,[x,y,z],prof,{n=0,sx=1,sz=1,sq=0,wob=null,a0=0,a1=2*PI,cap=null}={}){
 const big=max(...prof.map(p=>p[0]));n||=max(10,min(40,round(big*6.6)));if(grain.v>1&&n>12)n=max(12,round(n/(1+(grain.v-1)*.5)));const m=max(3,round(n*(a1-a0)/(2*PI)));
 const R=(a,r,h)=>r*flatten(a,sq)*(wob?wob(a,h):1),P=(a,[r,h])=>{const q=R(a,r,h);return [x+q*sin(a)*sx,y+h,z+q*cos(a)*sz]};
 for(let j=1;j<prof.length;j++)for(let i=0;i<m;i++){const a=a0+(a1-a0)*i/m,b=a0+(a1-a0)*(i+1)/m,c=typeof col==='function'?col(i,j,m,prof[j][1]):col;if(!c)continue;const [p,q,s,t]=[P(a,prof[j-1]),P(b,prof[j-1]),P(b,prof[j]),P(a,prof[j])];prof[j][0]<.02?k.tri(c,p,q,s):prof[j-1][0]<.02?k.tri(c,p,s,t):k.quad(c,p,q,s,t)}
 if(cap)for(let i=0;i<m;i++){const e=prof[prof.length-1],a=a0+(a1-a0)*i/m,b=a0+(a1-a0)*(i+1)/m;k.tri(cap,[x,y+e[1],z],P(a,e),P(b,e))}
 const rad=h=>{for(let j=1;j<prof.length;j++){const [a,b]=prof[j-1],[c,d]=prof[j];if((h>=b&&h<=d)||(h<=b&&h>=d))return a+(c-a)*(d===b?0:(h-b)/(d-b))}return prof[prof.length-1][0]};
 return {at:(a,h,out=0)=>{const q=R(a,rad(h),h)+out;return [x+q*sin(a)*sx,y+h,z+q*cos(a)*sz]},rad,P,x,y,z}
}
const shapeOf={arch:(w,h,m=9)=>[[-w/2,0],[w/2,0],...Array.from({length:m},(_,i)=>[w/2*cos(i/(m-1)*PI),h-w/2+w/2*sin(i/(m-1)*PI)])],round:(w,h,m=14)=>Array.from({length:m},(_,i)=>[w/2*cos(i/m*2*PI),h/2+h/2*sin(i/m*2*PI)]),dia:(w,h)=>[[0,0],[w/2,h/2],[0,h],[-w/2,h/2]],drop:(w,h,m=9)=>[[-w/2,0],[w/2,0],...Array.from({length:m},(_,i)=>{const t=i/(m-1);return [w/2*(1-2*t),h*.55+h*.45*pow(1-abs(1-2*t),.7)]})]};
/** An opening in a turned wall: a pale frame standing proud, a deep reveal and a lit pane with its bars. */
export function hole(k,s,a,h,w,t,{kind='arch',lit=null,frame=cream,bars=true,sill=true,glass=null}={}){
 const o=s.at(a,h+t/2),e=.02,b=s.at(a+e,h+t/2),c=s.at(a-e,h+t/2),up=s.at(a,h+t*.8),dn=s.at(a,h+t*.2);let U=b.map((v,i)=>v-c[i]);const l=hypot(...U)||1;U=U.map(v=>v/l);let V=up.map((v,i)=>v-dn[i]);const lv=hypot(...V)||1;V=V.map(v=>v/lv);const N=[U[1]*V[2]-U[2]*V[1],U[2]*V[0]-U[0]*V[2],U[0]*V[1]-U[1]*V[0]],ln=hypot(...N)||1;
 const P=(u,v,d)=>o.map((q,i)=>q+U[i]*u+V[i]*(v-t/2)+N[i]/ln*d),pts=shapeOf[kind](w,t),g=.13+w*.045,cx=0,cy=t*.45,grow=([u,v])=>[u+(u-cx)/(w/2)*g,v+(v-cy)/(t*.55)*g],c1=lit||(k.r()<.88?k.r.pick(warm):glass||night);
 for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[(i+1)%pts.length],P1=grow(p),Q1=grow(q);k.quad(frame,P(...P1,.2),P(...Q1,.2),P(...q,.2),P(...p,.2));k.quad(frame,P(...P1,-.06),P(...Q1,-.06),P(...Q1,.2),P(...P1,.2));k.tri(c1,P(cx,cy,.1),P(...p,.1),P(...q,.1))}
 if(bars&&w>.55){const y1=kind==='round'?t:t-.06;for(const [a0,b0,a1,b1] of [[-.045,.05,.045,y1],[-w/2,t*.42,w/2,t*.42+.09]])k.quad(frame,P(a0,b0,.14),P(a1,b0,.14),P(a1,b1,.14),P(a0,b1,.14))}
 if(sill&&kind==='arch'){k.quad(snow,P(-w/2-g*1.4,-.12,.46),P(w/2+g*1.4,-.12,.46),P(w/2+g*1.4,.02,.1),P(-w/2-g*1.4,.02,.1));k.quad(frame,P(-w/2-g*1.4,-.26,.44),P(w/2+g*1.4,-.26,.44),P(w/2+g*1.4,-.12,.46),P(-w/2-g*1.4,-.12,.46))}
}
export const door=(k,s,a,h,w,t,c='#e23b52',o={})=>{hole(k,s,a,h,w*1.22,t*1.1,{lit:cream,bars:false,sill:false,frame:o.frame||'#ffffff',...o});hole(k,{at:(b,y,d=0)=>s.at(b,y,d+.12)},a,h,w,t,{lit:c,bars:false,sill:false,frame:o.trim||'#ffd9a0',...o});k.dot(...s.at(a+.12*w/s.rad(h+t*.45),h+t*.45,.5),.07,'#ffe8ad')};
/** A moulded band round a wall. */
export const band=(k,c,s,h,r,t=.45,o=.35,opt={})=>turn(k,c,[s.x,s.y,s.z],[[r,h],[r+o,h+.05],[r+o,h+t],[r-.05,h+t+.05]],opt);
/** Little lamps round a rim. */
export const lamps=(k,x,y,z,r,n,c=['#ffe8ad','#ff8fc6','#8ef4e3'],q=.09)=>{for(let i=0;i<n;i++)k.dot(x+r*sin(i/n*2*PI),y,z+r*cos(i/n*2*PI),q,c[i%c.length],i/n*.4)};
export const finial=(k,x,y,z,h=2,c='#f7d071')=>{turn(k,c,[x,y,z],[[.12,0],[.34,h*.18],[.12,h*.34],[.24,h*.5],[.08,h*.62],[.02,h]],{n:8});k.dot(x,y+h,z,.17,'#fff0c4')};
const hats={cone:(r,h)=>curve([[r*1.16,-.2],[r*.98,h*.09],[r*.62,h*.32],[r*.3,h*.66],[.04,h]],5),bell:(r,h)=>curve([[r*1.5,-h*.05],[r*1.24,h*.05],[r*.86,h*.2],[r*.78,h*.42],[r*.6,h*.66],[r*.26,h*.84],[.05,h]],5),dome:(r,h)=>curve([[r*1.05,0],[r*1.16,h*.18],[r*1.02,h*.44],[r*.62,h*.72],[r*.2,h*.88],[.04,h]],5),mush:(r,h)=>curve([[r*1.55,-h*.12],[r*1.62,h*.06],[r*1.34,h*.4],[r*.8,h*.76],[r*.3,h*.95],[.03,h]],5)};
/** A pointed, bell-shaped, domed or mushroom hat with a snowy tip and lamps along the eave. */
export function hat(k,kind,[x,y,z],r,h,p,{wave=0,stripe=0,tip=true,frost=.5,n=0}={}){
 const f=hats[kind](r,h),w=wave?(a,t)=>1+wave*cos(a*6)*max(0,1-t/(h*.35)):null;const s=turn(k,stripe?(i,j)=>(j%2?p[0]:stripe):tiles(p),[x,y,z],fine(f,.85),{wob:w,n});
 turn(k,cream,[x,y,z],[[f[0][0]*.55,f[0][1]+.35],[f[0][0],f[0][1]]],{wob:w,n});lamps(k,x,y+f[0][1]-.05,z,f[0][0]*1.01,max(8,round(f[0][0]*4)));
 if(frost){const m=f.filter(q=>q[1]>h*frost).map(([a,b])=>[a*1.03+.05,b+.05]);if(m.length>2)turn(k,snow,[x,y,z],m,{n:n||18,wob:(a,t)=>1+(t<h*(frost+.14)?.12*sin(a*5+x):0)})}
 if(tip)finial(k,x,y+h-.1,z,max(1.6,h*.2));return s
}
/** A roof that waves from side to side over a hall: tiles above, plaster below, a thick pale lip. */
export function wave(k,[x,y,z],w,d,f,p,{over=.9,lip=cream,nu=20,nv=0,ry=0,curl=.5,frost=true}={}){
 nv||=max(4,round(d*.9));const co=cos(ry),si=sin(ry),W=w/2+over,D=d/2+over,Q=(u,v,o=0)=>{const a=(u*2-1)*W,b=(v*2-1)*D,h=f(u*2-1)+curl*pow(abs(v*2-1),4)+o;return [x+a*co+b*si,y+h,z-a*si+b*co]};
 for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i/nu,b=(i+1)/nu,c=j/nv,e=(j+1)/nv;k.quad(typeof p==='function'?p(i,j):pick(p,i+x,j),Q(a,e,.2),Q(b,e,.2),Q(b,c,.2),Q(a,c,.2));k.quad(lip,Q(a,c,-.22),Q(b,c,-.22),Q(b,e,-.22),Q(a,e,-.22))}
 for(const v of [0,1])for(let i=0;i<nu;i++){const a=i/nu,b=(i+1)/nu,s=v?1:-1,q=[Q(a,v,-.24),Q(b,v,-.24),Q(b,v,.3),Q(a,v,.3)];s>0?k.quad(lip,...q):k.quad(lip,q[1],q[0],q[3],q[2]);if(i%2===0){const e=Q(a,v,.1);k.dot(e[0]+si*s*.14,e[1],e[2]+co*s*.14,.085,['#ffe8ad','#ff8fc6','#8ef4e3'][(i>>1)%3])}}
 for(const u of [0,1])for(let j=0;j<nv;j++){const c=j/nv,e=(j+1)/nv,q=[Q(u,c,-.24),Q(u,e,-.24),Q(u,e,.3),Q(u,c,.3)];u?k.quad(lip,q[1],q[0],q[3],q[2]):k.quad(lip,...q)}
 if(frost){let best=-9,at=0;for(let i=0;i<=nu;i++){const h=f(i/nu*2-1);if(h>best){best=h;at=i/nu}}for(let j=0;j<nv;j++){const c=j/nv,e=(j+1)/nv,r=.13+.05*sin(j*2.3);k.quad(snow,Q(max(0,at-r),e,.32),Q(at,e,.36),Q(at,c,.36),Q(max(0,at-r),c,.32));k.quad(snow,Q(at,e,.36),Q(min(1,at+r),e,.32),Q(min(1,at+r),c,.32),Q(at,c,.36))}}
 return Q
}
/** Half a ball, or a flatter one, of tiles. */
export const blob=(k,[x,y,z],r,h,p,o={})=>turn(k,typeof p==='function'?p:tiles(p),[x,y,z],fine(Array.from({length:9},(_,i)=>[r*cos(i/8*PI/2),h*sin(i/8*PI/2)]),.95),o);
/** Steps that wind round a tower between two parapets. */
export function winding(k,x,z,R,y0,y1,a0,turns,p,{w=1.5,wall=.95,step='#fff3ea',solid=false}={}){
 const n=max(8,round(abs(y1-y0)/.36)),D=turns*2*PI,P=(a,r,h)=>[x+r*sin(a),h,z+r*cos(a)];
 for(let i=0;i<n;i++){const a=a0+D*i/n,b=a0+D*(i+1)/n,h=y0+(y1-y0)*(i+1)/n,g=h-(y1-y0)/n,low=solid?0:h-.95;k.quad(step,P(a,R+w,h),P(b,R+w,h),P(b,R,h),P(a,R,h));k.quad('#f3d5d3',P(a,R,g),P(a,R+w,g),P(a,R+w,h),P(a,R,h));k.quad(pick(p,i,1),P(a,R+w,low),P(b,R+w,low),P(b,R+w,h+.1),P(a,R+w,h+.1));k.quad(pick(p,i,2),P(a,R+w,h),P(b,R+w,h),P(b,R+w+.12,h+wall),P(a,R+w+.12,h+wall));k.quad(cream,P(b,R+w-.18,h),P(a,R+w-.18,h),P(a,R+w-.05,h+wall),P(b,R+w-.05,h+wall));k.quad(snow,P(a,R+w+.16,h+wall),P(b,R+w+.16,h+wall),P(b,R+w-.1,h+wall),P(a,R+w-.1,h+wall));if(!solid)k.quad('#f3c9cf',P(b,R+w,low),P(a,R+w,low),P(a,R,low),P(b,R,low));if(i%4===0)k.dot(...P(a,R+w+.05,h+wall+.16),.075,['#ffe8ad','#8ef4e3'][(i>>2)&1])}
}
/** A straight flight between two points, on a sloping carriage. */
export function flight(k,a,b,w,c=cream,side='#f7b3c2'){const n=max(3,round(abs(b[1]-a[1])/.42)),dx=b[0]-a[0],dz=b[2]-a[2],L=hypot(dx,dz)||1,yaw=Math.atan2(dx,dz);for(let i=0;i<n;i++){const u=(i+.5)/n,y=a[1]+(b[1]-a[1])*(i+1)/n;k.box(i%2?c:'#fbdcd8',a[0]+dx*u,y-.42,a[2]+dz*u,w,.42,L/n*1.05,yaw)}for(const e of [-1,1]){const ox=cos(yaw)*w/2*e,oz=-sin(yaw)*w/2*e,p=(q,h)=>[q[0]+ox,q[1]+h,q[2]+oz];k.quad(side,p(a,-.5),p(b,-.5),p(b,.75),p(a,.75));k.quad(side,p(b,-.5),p(a,-.5),p(a,.75),p(b,.75))}}
export const jag=(seed,amp=.16)=>(a,h)=>1+amp*(sin(a*3+h*.7+seed)*.5+sin(a*7-h*1.3+seed*2)*.32+sin(a*13+h*2.1)*.18);
export function tree(k,x,y,z,h,r,p,trunk='#8a5a44',lumps=5){k.drum(trunk,x,y,z,r*.17,h*.5,r*.1,7);const s=k.r()*6;for(let i=0;i<=lumps;i++){const a=i/lumps*2*PI+s,q=i===lumps?0:r*.5,R=i===lumps?r*.78:r*.56,c=y+h*.42+(i===lumps?h*.2:h*.1*sin(i*2.1));const X=x+q*sin(a),Z=z+q*cos(a),n=9,m=5;for(let j=0;j<m;j++)for(let e=0;e<n;e++){const u=(j/m-.42)*PI/1.42*1.0,v=((j+1)/m-.42)*PI/1.42,t=e/n*2*PI,w=(e+1)/n*2*PI,P=(b,g)=>[X+R*cos(g)*sin(b),c+R*.92*sin(g),Z+R*cos(g)*cos(b)];k.quad(j===m-1&&(e+i)%3?snow:pick(p,e+i,j),P(t,u),P(w,u),P(w,v),P(t,v))}}}
export const cypress=(k,x,y,z,h,r,p=pal.leaf)=>turn(k,tiles(p),[x,y,z],fine([[r*.5,0],[r,h*.22],[r*.86,h*.5],[r*.42,h*.82],[.03,h]],1.1),{n:9,wob:jag(x,.12)});
/** A six-sided crystal with a slanted point. */
export function crystal(k,x,y,z,r,h,p=pal.ice,lean=[0,0]){const n=6,P=(i,q,t)=>{const a=i/n*2*PI+x;return [x+q*sin(a)+lean[0]*t,y+h*t,z+q*cos(a)+lean[1]*t]};for(let i=0;i<n;i++){const c=p[(i*2+1)%p.length],d=p[(i*3)%p.length];k.quad(c,P(i,r*.82,0),P(i+1,r*.82,0),P(i+1,r,.62),P(i,r,.62));k.tri(d,P(i,r,.62),P(i+1,r,.62),[x+lean[0]+r*.14,y+h,z+lean[1]])}k.dot(x+lean[0]*.7,y+h*.74,z+lean[1]*.7+r,.13,'#d8fbff')}
export function cloud(k,x,y,z,r,p=pal.cloud,n=7){for(let i=0;i<n;i++){const a=i/n*2*PI+x,q=i?r*.62:0,R=r*(i?.44+.13*sin(i*2.7):.62),X=x+q*sin(a)*1.25,Z=z+q*cos(a)*.8,Y=y+(i?.12*r*sin(i*1.9):r*.14);turn(k,tiles([p[i%p.length],p[(i+1)%p.length],'#ffffff']),[X,Y,Z],Array.from({length:8},(_,j)=>{const t=-PI/2+j/7*PI;return [R*cos(t)+.001,R*.8*sin(t)]}),{n:12})}}
export const star=(k,x,y,z,r,c='#ffd65c')=>{k.die(c,x,y,z,Array.from({length:10},(_,i)=>[sin(i*PI/5)*r*(i%2?.46:1),cos(i*PI/5)*r*(i%2?.46:1)]),r*.34);k.dot(x,y,z+r*.4,r*.16,'#fff0b0')};
export function planet(k,x,y,z,r,p,ring){turn(k,(i,j)=>p[j%p.length],[x,y,z],Array.from({length:11},(_,j)=>{const t=-PI/2+j/10*PI;return [r*cos(t)+.001,r*sin(t)]}),{n:20});for(let i=0;i<30;i++){const a=i/30*2*PI,b=(i+1)/30*2*PI,P=(t,q)=>[x+q*sin(t),y+q*.34*sin(t)+q*.12*cos(t),z+q*cos(t)];k.quad(i%2?ring[0]:ring[1],P(a,r*1.4),P(a,r*1.85),P(b,r*1.85),P(b,r*1.4));k.quad(ring[1],P(b,r*1.4),P(b,r*1.85),P(a,r*1.85),P(a,r*1.4))}k.dot(x,y+r,z,.16,'#e6dcff')}
export const flower=(k,x,y,z,h,r,c,c2='#ffd65c')=>{k.drum('#4a9650',x,y,z,.09,h,.07,5);for(let i=0;i<7;i++){const a=i/7*2*PI,b=a+.36,d=a-.36,P=(t,q,v)=>[x+q*sin(t),y+h+v,z+q*cos(t)*.9+.1];k.tri(c,P(d,r*.5,.1),P(b,r*.5,.1),P(a,r,.32*r));k.tri(c,P(b,r*.5,.1),P(d,r*.5,.1),P(a,r,.32*r));k.tri(c,[x,y+h,z],P(d,r*.5,.1),P(b,r*.5,.1))}k.dot(x,y+h+.15,z,.1,c2)};
/** Roof corner by corner, after the hip-roof profile: flat at the ridge, steep, then lifting at the hips. */
export function eaves(k,[x,y,z],w,d,h,p,{ridge=.4,lift=1.1,flare=.12,sag=1.7,over=1.1,ry=0}={}){
 const co=cos(ry),si=sin(ry),W=w/2+over,D=d/2+over,rx=w/2*ridge,m=7,n=6,G=(a,b)=>[x+a*co+b*si,z-a*si+b*co],P=(q,u,t)=>{const tc=min(1,t),g=1-pow(1-tc,sag),c=u*u,f=1+flare*c*pow(tc,3.2),yy=y+h*(1-g)+lift*c*pow(tc,2.6),A=q%2?[(q===1?1:-1)*(rx+(W-rx)*tc)*f,(q===1?-1:1)*u*D*tc*f]:[(q===0?1:-1)*u*(rx+(W-rx)*tc)*f,(q===0?1:-1)*D*tc*f];const [X,Z]=G(...A);return [X,yy,Z]};
 for(let q=0;q<4;q++)for(let i=0;i<m;i++)for(let j=0;j<n;j++){const u=i/m*2-1,v=(i+1)/m*2-1,a=j/n,b=(j+1)/n;k.quad(j===0?snow:pick(p,i+q*3,j),P(q,u,b),P(q,v,b),P(q,v,a),P(q,u,a));if(j===n-1){const l=s=>s.map((c,e)=>e===1?c-.34:c);k.quad(cream,l(P(q,u,b)),l(P(q,v,b)),P(q,v,b),P(q,u,b));if(i%2===0)k.dot(...P(q,u,b),.08,'#ffe8ad')}}
}
