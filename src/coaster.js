// The track over the islands. Its rails, spine, ties and trestles are the shapes of three.js' own RollerCoaster.js, made
// straight and then bent along our line: that module works out its lean for a closed ring and sets its posts on the
// ground, and ours is an open line whose lean the train shares (ride.js), standing on islands or carried by clouds.
// Cut from the same card as everything else, in the colours of the rainbow from one end to the other.
import {RollerCoasterGeometry,RollerCoasterLiftersGeometry} from '../three/RollerCoaster.js';
import {T,PI,group,scene,zone,Cut,Garland,createPrng} from './paper.js';
import {ride,timeAt} from './route.js';
import {build} from './landmarks/build.js';
import {cloud} from './magic/kit.js';
const {sin,cos,abs,min,max,hypot,floor,round}=Math;
// The module lays its rails .4 apart, the train wants 1.508.
const GAUGE=1.508/.4,DROP=.1,TIE=.84;
const bow=['#ff6f9f','#ff8d7a','#ffb84f','#ffd75e','#7fe6bd','#62d3ee','#7fa6ff','#b48dff','#ff8fd4'].map(c=>new T.Color(c)),rail=new T.Color('#fff3dc'),mix=new T.Color(),tint=new T.Color();
const hue=u=>{const v=max(0,min(.9999,u))*(bow.length-1),i=floor(v);return mix.copy(bow[i]).lerp(bow[i+1],v-i)};
/** A colour of the ride, from its first climb (0) to its landing (1). */
export const rainbow=u=>'#'+hue(u).getHexString();
/** Where on the line, how far to the right of it, how high above the rails. */
export function place(d,side=0,up=0){
 const n=ride.q.length-1,v=max(0,min(1,d/ride.length))*n,i=min(n-1,floor(v)),w=v-i,a=ride.q[i],b=ride.q[i+1],m=(k,c)=>a[k][c]+(b[k][c]-a[k][c])*w,f=[0,1,2].map(c=>m('f',c)),u=[0,1,2].map(c=>m('u',c)),s=[f[1]*u[2]-f[2]*u[1],f[2]*u[0]-f[0]*u[2],f[0]*u[1]-f[1]*u[0]];
 return [0,1,2].map(c=>m('p',c)+s[c]*side+u[c]*up)
}
// The street track and this one change into each other, tie by tie: how much of the street is in the ride at d (all of it at
// the platform of Gold Bar, half where the ride comes down), and how much of the ride is still in the street e further on.
export const BLEND=17;
const ease=u=>u<=0?0:u>=1?1:u*u*(3-2*u);
export const streetIn=d=>max(1-ease(d/BLEND),.5*(1-ease((ride.length-d)/BLEND))),rideIn=e=>e<0?0:.5*(1-ease(e/BLEND));
/** Which of the ties at place i is one of the kind that has the share w: spread evenly, never in lumps. */
export const chosen=(i,w)=>(i*.6180339887)%1<w;
const wood=new T.Color('#5a3941'),steel=new T.Color('#d4b794'),web=new T.Color('#382935');
/** The colours of a tie and of a rail at d along the ride, w of the street in them. */
export const tieColour=(d,w,own)=>'#'+(own?hue(d/ride.length).clone().lerp(wood,w*.45):wood.clone().lerp(hue(d/ride.length),(1-w)*.5)).getHexString();
export const railColour=(w,top)=>'#'+rail.clone().lerp(top?steel:web,ease(w)).getHexString();
/** A bar of card that follows the line: from side a to side b, from u to v above the rails, l long. */
function bar(c,colour,d,a,b,u,v,l){
 const q=[-1,1].flatMap(e=>[[a,u],[b,u],[b,v],[a,v]].map(([s,h])=>place(d+e*l/2,s,h))),pos=[];
 for(const [i,j,k,m] of [[0,3,2,1],[4,5,6,7],[3,7,6,2],[0,1,5,4],[0,4,7,3],[1,2,6,5]])pos.push(...q[i],...q[j],...q[k],...q[i],...q[k],...q[m]);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();c.add(g,colour,0,0,0)
}
/** One length of track, from a to b along the ride. The module draws it straight along z, every ring of points is then
 *  carried to its own place on the line. */
function length(a,b){
 const n=round((b-a)/TIE)&~1,L=(b-a)/GAUGE,p=new T.Vector3(),z=new T.Vector3(0,0,1);
 const straight=new RollerCoasterGeometry({getPointAt:u=>p.set(0,0,u*L*(n+1)/n-L/n),getTangentAt:()=>z},n+1),P=straight.attributes.position.array,C=straight.attributes.color.array;
 // The first step of the module turns out of a sideways start: it is left away.
 const skip=30+36+36,N=P.length/3-skip,pos=new Float32Array(N*3),col=new Float32Array(N*3);
 for(let i=0;i<N;i++){
  const k=(i+skip)*3,d=a+P[k+2]*GAUGE,q=place(d,P[k]*GAUGE,P[k+1]*GAUGE-DROP);pos.set(q,i*3);
  const pale=C[k+2]>.5,w=streetIn(d),c=pale?tint.copy(rail).lerp(steel,ease(w)):hue(d/ride.length).lerp(wood,w*.8),shade=pale?1:P[k+1]*GAUGE<-.66?.72:1.04;col.set([c.r*shade,c.g*shade,c.b*shade],i*3)
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.computeVertexNormals();return [g,col]
}
/** A trestle from the module, h high, across the line at d, its feet on whatever is there. */
function trestle(d,h){
 // Over ten of its own units the module makes two legs and a beam, below that a single post.
 const k=h>1.6?h/10.4:h/9,wide=h>1.6?min(1.9,1.1/.7*1)/1:1,p=new T.Vector3(0,h/k,0),z=new T.Vector3(0,0,1),g=new RollerCoasterLiftersGeometry({getPointAt:()=>p,getTangentAt:()=>z},1),P=g.attributes.position.array,[x,y,w]=place(d),A=place(d-.3),B=place(d+.3),yaw=Math.atan2(B[0]-A[0],B[2]-A[2]),co=cos(yaw),si=sin(yaw),pos=new Float32Array(P.length);
 // Its bars are a tenth of a unit thick: thickness goes by the size of the train, height by the place.
 for(let i=0;i<P.length;i+=3){const side=h>1.6?Math.sign(P[i])*(.7*wide+(abs(P[i])-.7)*2.4):P[i]*3.2,along=P[i+2]*2.6,u=P[i+1]*k-h-.62*(P[i+1]*k/h);pos[i]=x+side*co+along*si;pos[i+1]=y+u;pos[i+2]=w-side*si+along*co}
 const o=new T.BufferGeometry();o.setAttribute('position',new T.BufferAttribute(pos,3));o.computeVertexNormals();return o
}
const LENGTHS=15;
/** decks: [{at(x,z) height of the turf or null, move(t, clock) how far it still has to rise}] of the islands the line lies on. */
export function coaster(decks){
 const r=createPrng(1987),out=[],floorAt=q=>{for(const k of decks){const y=k.at(q[0],q[2]);if(y!==null&&q[1]-y>-.4&&q[1]-y<7)return [y,k]}return null};
 // The line is cut where it comes to an island and where it leaves one, so that every length moves with one thing only.
 const holds=[];for(let d=0;d<=ride.length;d+=.5){const f=floorAt(place(d)),k=f?f[1]:null;if(!holds.length||holds.at(-1).k!==k)holds.push({k,a:d,b:d});holds.at(-1).b=min(ride.length,d+.5)}
 const parts=holds.flatMap(({k,a,b})=>{const n=max(1,round((b-a)/(ride.length/LENGTHS)));return Array.from({length:n},(_,i)=>({k,a:a+(b-a)*i/n,b:a+(b-a)*(i+1)/n}))}).filter(o=>o.b-o.a>1);
 for(const {k,a,b} of parts){
  const g=group(scene);g.userData.track=true;const c=new Cut(g),l=new Garland(g),[geo,col]=length(a,b);
  c.add(geo,'#ffffff',0,0,0);c.parts.at(-1).attributes.color.array.set(col);
  const post=(d,h)=>{c.add(trestle(d,h),'#ffffff',0,0,0);const q=c.parts.at(-1).attributes.color.array,e=hue(d/ride.length);for(let i=0;i<q.length;i+=3)q.set([.55+e.r*.45,.55+e.g*.45,.6+e.b*.4],i)};
  for(let d=a+1.2;d<b-.6;d+=k?3.4:2.2){
   const q=place(d),f=floorAt(q),h=f?q[1]-f[0]:q[1]+.2;
   if(k&&h>.5)post(d,h);else if(!k&&q[1]<9&&q[1]>.9&&round((d-a)/2.2)%2===0)post(d,h)
  }
  // Where it turns into the street: ties of wood and ties of coloured card in turn, the wooden ones wide and with their snow,
  // the coloured ones narrower the further up the line, and fewer and fewer of either to the common spacing of the ride.
  if(!k)for(let i=Math.ceil(a/.42);i*.42<b;i++){
   const d=i*.42,w=streetIn(d);if(w<.02)continue;const street=chosen(i,w),half=.9+.32*w;
   if(street){bar(c,tieColour(d,w,false),d,-half,half,-.26,-.14,.21);for(const e of [-1,1])bar(c,'#d1e2ff',d,e*half-e*.02,e*(half-.26),-.17,-.12,.2)}
   else if(i%2===0||w>.3)bar(c,tieColour(d,w,true),d,-half,half,-.24,-.13,.2);
   for(const e of [-1,1])if(w>.12)bar(c,railColour(w,false),d,e*.754-.07*w,e*.754+.07*w,-.15,-.03,.43)
  }
  // In the open a cloud lies under the line, with a short trestle in it.
  if(!k)for(let d=a+(b-a>14?4.5:(b-a)/2);d<b-3;d+=13){
   const q=place(d);if(q[1]<13)continue;const R=2.5+.6*r(),node=build('puff'+round(d),{extra:s=>{s.mark(-3,-2,3,2);cloud(s,0,0,0,R,[['#ffe3ee','#fff2f6'],['#e6dcff','#f4efff'],['#d9ebff','#ffffff'],['#fff3d8','#ffe9c4']][round(d)%4],6)},lights:'ice'},1,1).node;
   node.position.set(q[0],q[1]-1.35-R*.7,q[2]);g.add(node);for(const e of [-1.3,1.3])post(d+e,2.2)
  }
  // Coloured lamps on both edges of the ties. Every other one waits, and lights up just before the train is there.
  for(let i=Math.ceil(a/1.05);i*1.05<b;i++){const d=i*1.05,side=i%2?1:-1,q=place(d,side*1.02,-.12),j=(i>>1)%4;l.dot(...q,.105,['#ffe08a','#ff8fc6','#8ef4e3','#b7a2ff'][j],(i>>1)%2?max(0,timeAt(ride.from+d)-2.6-60):0)}
  c.seal();l.seal(60);
  if(k)out.push({g,k});else out.push({g,mid:(a+b)/2,next:null})
 }
 return {parts:out,place}
}
