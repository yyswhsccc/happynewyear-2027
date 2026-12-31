// When each piece of the page stands up, and how it lies down.
// Beside the line: flat on the page until the nose of the train draws level, then
// up once, and it stays up. Nothing folds down in view. The distant skyline beyond
// FAR never moves at all, so the page behind the train is always a full town.
// Times come from the actual rail and the actual camera, never from an x offset:
// the line doubles back, so world x says little about what the train is passing.
import {FlapSpring} from '../lib/paper-motion.js';
import {view,onLine,rail,legs,total,end,lastX,ease} from './route.js';
const {hypot,sin,cos,min,max,abs,PI}=Math;
const FAR=24,HZ=20,N=Math.ceil(end*HZ)+1,NOSE=5.7,TAIL=5.3;
const TAN=Math.tan(13.5*PI/180),ASPECT=4/3,HALF=TAN*ASPECT;
// The whole trip, sampled once: travel, camera frame, train and its screen span.
const trip=Array.from({length:N},(_,i)=>{
 const t=min(end,i/HZ),v=view(t),p=v.pitchDeg*PI/180;
 const b=hypot(v.pos[0]-v.target[0],v.pos[1]-v.target[1],v.pos[2]-v.target[2]);
 const f=v.pos.map((q,k)=>(v.target[k]-q)/b),r=[cos(v.yaw),0,-sin(v.yaw)];
 const u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]];
 const s={t,travel:v.travel,pos:v.pos,target:v.target,f,r,u,x:v.x,z:v.z,lift:v.lift||0,heading:v.heading};
 const head=onLine(v.travel+NOSE),tail=onLine(v.travel-TAIL);
 s.nose=screen(s,head.x,1+s.lift,head.z)[0];s.tail=screen(s,tail.x,1+s.lift,tail.z)[0];
 return s
});
function screen(s,x,y,z){
 const a=x-s.pos[0],b=y-s.pos[1],c=z-s.pos[2],{f,r,u}=s;
 const d=a*f[0]+b*f[1]+c*f[2],w=max(.1,d);
 return [(a*r[0]+b*r[1]+c*r[2])/(w*HALF),(a*u[0]+b*u[1]+c*u[2])/(w*TAN),d]
}
const clampIndex=t=>max(0,min(N-1,Math.round(t*HZ)));
function timeAt(s){
 if(s<=0)return -9;if(s>=total)return Infinity;
 let a=0,b=N-1;while(b-a>1){const m=(a+b)>>1;if(trip[m].travel<s)a=m;else b=m}
 const p=trip[a].travel,q=trip[b].travel;return (a+(q>p?(s-p)/(q-p):0))/HZ
}
const line=[];for(let s=-34;s<total+30;s++)line.push([s,onLine(s)]);
function nearest(x,z){
 let best=Infinity,at=0;
 for(const [s,p] of line){const d=hypot(p.x-x,p.z-z);if(d<best){best=d;at=s}}
 return [best,at]
}
// Distance from a point to the rail, only as far as it matters for a lying card.
function gap(x,z){
 let d=9;for(let k=-8;k<=8;k++){const X=x+k,p=X>-60&&X<lastX+20?rail(X).z:1e4;d=min(d,hypot(k,p-z))}
 return d
}
/**
 * x, z: centre of the base. e: half its width. pts, h: footprint and height, for a
 * building that must never stand between the camera and the train.
 * Returns {up, down} in travel seconds. Infinity: never.
 */
export function passing(x,z,e=1.5,{pts=null,h=0,stage=false}={}){
 const [D,S]=nearest(x,z);
 const at=i=>{const [sx,,d]=screen(trip[i],x,.5,z);return [sx,d,e/(max(6,d)*HALF)]};
 // The moment the piece is nearest to the middle of the stage.
 let ref=-1,least=Infinity;
 for(let i=0;i<N;i+=2){
  const [sx,d,w]=at(i);if(d<6||abs(sx)-w>1)continue;
  const q=trip[i].target,m=hypot(q[0]-x,q[2]-z);if(m<least){least=m;ref=i}
 }
 if(ref<0)return {up:Infinity,down:Infinity,near:D,seen:false};
 const shown=i=>{const [sx,d,w]=at(i);return d>=6&&sx+w>-1.05&&sx-w<1.05};
 // Not limited to shown(): a tower beside the lens has its centre behind the camera.
 const hides=i=>pts&&blocks(trip[i],pts,h);
 if(D>=FAR){
  for(let i=0;i<N;i+=2)if(hides(i))return {up:Infinity,down:Infinity,near:D,seen:true};
  return {up:-9,down:Infinity,near:D,seen:true}
 }
 // Deep in the scene the eye reads "passing" on screen. Beside the line it is a
 // matter of rail distance. Blend, so a street rises as one travelling wave.
 const reached=i=>{const [sx,d]=at(i);return d>6&&sx<=trip[i].nose+.03};
 let i=ref;
 if(reached(i))while(i>0&&reached(i-1))i--;
 else while(i<N-1&&!reached(i))i++;
 const seen=reached(i)?(i?i/HZ:-9):Infinity;
 const beside=timeAt(S-min(e,9)-NOSE-.4),k=ease(11,25,D);
 let up=k===0?beside:k===1?seen:seen===Infinity?beside:beside*(1-k)+seen*k;
 // It has to happen in the frame, where it can be seen.
 if(up>0&&up<end){
  let j=clampIndex(up),guard=0;
  while(j<N-1&&guard++<160&&at(j)[0]>.84)j++;
  while(j>0&&guard++<160&&at(j)[0]<-.2&&at(j-1)[0]<.6)j--;
  if(abs(j/HZ-up)>.06)up=j/HZ
 }
 for(const {end:stop} of legs.slice(0,3)){
  // Anything in the picture at a station: all of it is up by the time the brakes let go, also the
  // part the engine has not drawn level with.
  const j=clampIndex(stop-.06),[sx,d,w]=at(j);
  if(up>stop-1.6&&up<stop+14&&d>6&&sx-w<1.02&&sx+w>-1.02)up=stop-3.5+1.5*max(0,min(1,(sx-trip[j].nose+.2)/1.1))+(stage?0:.25)
 }
 const last=at(N-1);
 // What the train never reaches opens with the terminus, from the engine outwards.
 if(up>end-1.2){
  if(last[1]<6||abs(last[0])-last[2]>1.08)return {up:Infinity,down:Infinity,near:D,seen:true};
  return {up:end-2.5+1.55*max(0,min(1,(last[0]-trip[N-1].nose)/(1-trip[N-1].nose))),down:Infinity,near:D,seen:true}
 }
 // The first stretch in the picture ends when it has been out of it for a while.
 let out=N;
 for(let j=clampIndex(max(0,up)),run=0;j<N;j++){
  run=shown(j)||hides(j)?0:run+1;if(run>24){out=j-run+1;break}
 }
 // And what would stand for no more than a moment before it is out of the picture is not laid out either.
 const kept=()=>{let n=0;for(let j=clampIndex(max(0,up)+.6);j<N;j++){const [sx,sy,d]=screen(trip[j],x,.5,z),w=e/(max(6,d)*HALF);if(d>=6&&abs(sx)-w*.6<1&&abs(sy)<1.12)if(++n>=HZ*.9)return true}return false};
 if(!stage&&up>0&&!kept())return {up:Infinity,down:Infinity,near:D,seen:true};
 if(!pts){for(const {end:stop} of legs.slice(0,3)){const j=clampIndex(stop-.06),[sx,sy,d]=screen(trip[j],x,.5,z);if(up>stop-.2&&up<stop+14&&d>6&&abs(sx)<1.02&&abs(sy)<1.05)up=stop-1.7}return {up,down:Infinity,near:D,seen:true}}
 // A building never crosses the train. Rise once the train is clear of it, and if a
 // later bend would bring it in front, lie down while it is out of the picture.
 let cover=-1;for(let j=clampIndex(max(0,up));j<out;j++)if(hides(j))cover=j;
 if(cover>=0){
  if((out-cover)/HZ<1.3)return {up:Infinity,down:Infinity,near:D,seen:true};
  up=cover/HZ+.1
 }
 // Nothing lies about in the picture while the train stands at a station: what cannot be up by then is left out.
 for(const {end:stop} of legs.slice(0,3)){const j=clampIndex(stop-.06),[sx,sy,d]=screen(trip[j],x,.5,z);if(up>stop-.2&&up<stop+14&&d>6&&abs(sx)<1.05&&abs(sy)<1.08)return {up:Infinity,down:Infinity,near:D,seen:true}}
 let down=Infinity;for(let j=out;j<N;j++)if(hides(j)){down=(out+4)/HZ;break}
 return {up,down,near:D,seen:true}
}
// Would the roof edge cover the wheels or the windows, seen from this camera?
function blocks(s,pts,h){
 let L=9,R=-9,B=9,d=0;
 for(const a of [-TAIL-.3,NOSE+.3]){
  const X=s.x+a*cos(s.heading),Z=s.z-a*sin(s.heading),p=screen(s,X,s.lift-.1,Z);
  L=min(L,p[0]);R=max(R,p[0]);B=min(B,p[1]);d+=p[2]*.5
 }
 for(let i=0;i<pts.length;i++){
  const [a,b]=pts[i],[u,q]=pts[(i+1)%pts.length],n=max(1,Math.ceil(hypot(a-u,b-q)/1.6));
  for(let j=0;j<n;j++){
   const p=screen(s,a+(u-a)*j/n,h,b+(q-b)*j/n);
   if(p[2]>1&&p[2]<d-1&&p[0]>L&&p[0]<R&&p[1]>B+.03)return true
  }
 }
 return false
}
/** Which way a piece lies down: the first direction that leaves the rails clear. */
export function liesToward(x,z,h,e,options){
 let best=options[0],most=-1;
 for(const n of options){
  let g=9;const m=max(2,Math.ceil(h/1.5));
  for(let i=0;i<=m;i++)for(const b of [-e,0,e])g=min(g,gap(x+n[0]*h*i/m-n[1]*b,z+n[1]*h*i/m+n[0]*b));
  if(g>1.9)return n;
  if(g>most+.05){most=g;best=n}
 }
 return best
}
export const awayFromRail=(x,z)=>{
 const [d,s]=nearest(x,z),p=onLine(s),a=(x-p.x)/(d||1),b=(z-p.z)/(d||1),q=Math.SQRT1_2;
 return [[a,b],[(a-b)*q,(a+b)*q],[(a+b)*q,(b-a)*q],[-b,a],[b,-a]]
};
// Papercraft's own flap: springs up, latches, quivers. Falls softer, with one slap.
const cache=new Map(),STEP=1/120;
function table(size,up){
 const k=(up?1:-1)*(Math.round(size*10)+1);
 if(!cache.has(k)){
  const s=new FlapSpring({p:up?0:1,size:abs(abs(k)-1)/10}),v=[up?0:1];s.set(up?1:0);
  for(let i=0;i<420&&!s.atRest;i++)v.push(s.step(STEP));
  v[v.length-1]=up?1:0;cache.set(k,v)
 }
 return cache.get(k)
}
const read=(v,age)=>{const b=age/STEP,i=Math.floor(b);return b<=0?v[0]:i>=v.length-1?v[v.length-1]:v[i]+(v[i+1]-v[i])*(b-i)};
/** 0 flat, 1 standing. A pure function of travel time, so seek and replay agree. */
export function standing(o,t){
 if(t<o.up)return 0;
 if(t>=o.down)return read(table(o.size,false),(t-o.down)/1.12);
 return read(table(o.size,true),(t-o.up)/o.pace)
}
const RELIEF=.075;
/**
 * Fold matrix in the piece's own frame. It turns about the crease at its foot and its
 * depth closes with it, like a glued box fold: a solid house ends as a printed card.
 * n: where it lies [x, z]; near, far: its extent along n; level: place in the stack.
 */
export function crease(m,p,{n,near,far,level=0,hinge=near}){
 const a=max(0,p)*PI*.5,s=sin(a),c=cos(a),[u,w]=n,q=s-1;
 const k=min(1,RELIEF/max(.001,far-near)),y=max(0,c)*(.034+.012*level);
 return m.set(
  1+u*u*q,u*c,u*w*q,-u*hinge*q,
  -k*c*u,s,-k*c*w,k*c*far+y,
  u*w*q,w*c,1+w*w*q,-w*hinge*q,
  0,0,0,1)
}
/** Cards that overlap on the page: the first to rise lies on top. */
export function stack(list){
 const cells=new Map(),size=8;
 for(const o of [...list].sort((a,b)=>b.up-a.up)){
  const {box}=o,near=new Set();let level=0;
  for(let i=Math.floor(box[0]/size);i<=Math.floor(box[1]/size);i++)for(let j=Math.floor(box[2]/size);j<=Math.floor(box[3]/size);j++){
   const id=i*4096+j;if(!cells.has(id))cells.set(id,[]);
   for(const q of cells.get(id))near.add(q);cells.get(id).push(o)
  }
  for(const q of near)if(q.box[0]<box[1]&&q.box[1]>box[0]&&q.box[2]<box[3]&&q.box[3]>box[2])level=max(level,q.level+1);
  o.level=level>7?level%8:level
 }
}
