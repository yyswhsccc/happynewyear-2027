// Christmas trees for the campus, in card: pleated skirts of green one over another, each hem
// dipped in snow, wound with coloured lights and hung with candy canes, gingerbread people,
// stockings, glass balls and stars, presents at the foot. From a sapling to taller than the houses.
import {T,PI,group,Cut,Garland,fold,spill,createPrng,small} from './paper.js';
import {field} from './winter.js';
import {ride} from './route.js';
import {clearOf} from './ride.js';
const {sin,cos,max,min,round,floor,abs}=Math,TIERS=6,BULBS=['#ff4f45','#ffd257','#52e08a','#55b6ff','#ff86d2','#fff0b8','#ff9a3c'];
const greens=[['#17693f','#228050','#0f4a2d','#d5e4fa'],['#0f5a55','#187269','#0a403e','#cfe6f5'],['#25783a','#36924a','#195628','#dfe6f6'],['#1d6e58','#2a8a6c','#12503f','#d5e4fa'],['#9fbcdc','#bdd5ec','#7f9fc6','#eef5ff']];
/** Loose triangles of one colour, as a sheet the cutter can take. */
const sheet=(cut,colour,tris)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(tris.flat(2),3));g.computeVertexNormals();cut.add(g,colour,0,0,0)};
const hem=t=>3.75*(1-t/(TIERS+.42)),low=t=>1.15+t*1.4,tall=t=>2.75-t*.13;
/** Point on skirt t, u from its top (0) to its hem (1), turned by a, standing off the card by o. */
const on=(t,u,a,o=0)=>{const r=hem(t)*(.2+.8*u)+o;return [r*sin(a),low(t)+tall(t)*(1-u),r*cos(a)]};
export const ornaments={
 cane(c,p,a,s){const R=.26*s,q=[];for(let i=0;i<=5;i++)q.push([R,-.78*s+i*.2*s]);for(let i=1;i<=6;i++){const b=i/6*PI;q.push([R*cos(b),.22*s+R*sin(b)])}q.push([-R,.1*s]);
  for(let i=1;i<q.length;i++){const [x,y]=q[i-1],[X,Y]=q[i],l=Math.hypot(X-x,Y-y)+.04*s;part(c,new T.CylinderGeometry(.095*s,.095*s,l,7),i%2?'#f2303f':'#ffffff',(x+X)/2,(y+Y)/2,.1*s,p,a,Math.atan2(-(X-x),Y-y))}},
 ginger(c,p,a,s){const B='#b9733b',W='#fff7ea',d=(r,x,y,sx=1,sy=1,q=0,k=B,z=.06,h=.12)=>part(c,new T.CylinderGeometry(r*s,r*s,h*s,14).rotateX(PI/2).scale(sx,sy,1).rotateZ(q),k,x*s,y*s,z*s,p,a);
  d(.29,0,.5);d(.27,0,.02,1,1.35);d(.13,-.36,.14,2,1,.35);d(.13,.36,.14,2,1,-.35);d(.15,-.2,-.46,1,1.9,-.28);d(.15,.2,-.46,1,1.9,.28);
  for(const e of [-1,1]){d(.045,e*.1,.56,1,1,0,'#3a2016',.15,.05);d(.03,e*.52,.2,1.2,3.4,e*-.35,W,.14,.05);d(.03,e*.27,-.68,3.6,1.1,e*.28,W,.14,.05)}for(let i=-2;i<=2;i++)d(.026,i*.06,.4+.018*i*i,1,1,0,W,.15,.05);for(const [y,k] of [[.2,'#ff4f5e'],[.02,'#4fd08a'],[-.16,'#ff4f5e']])d(.055,0,y,1,1,0,k,.15,.06)},
 sock(c,p,a,s,k){const q=[[-.24,.62],[.24,.62],[.25,-.12],[.52,-.3],[.6,-.52],[.46,-.68],[-.06,-.66],[-.25,-.42]],[A,Bc]=[['#e23044','#2f9e63'],['#2f9e63','#ffd257'],['#3f7fd6','#ffffff']][k%3];
  shape(c,q,.16*s,A,0,0,.02*s,p,a,s);shape(c,[[.3,-.2],[.52,-.3],[.6,-.52],[.46,-.68],[.24,-.67]],.18*s,Bc,0,0,.03*s,p,a,s);part(c,new T.BoxGeometry(.66*s,.27*s,.26*s),'#ffffff',0,.68*s,.08*s,p,a);for(const y of [.28,.04])part(c,new T.BoxGeometry(.49*s,.07*s,.2*s),'#ffffff',0,y*s,.09*s,p,a)},
 ball(c,p,a,s,k){const q=['#ff5a5f','#ffc93f','#5ab8ff','#ff8fd0','#b48cff','#43d6a0'][k%6];part(c,new T.IcosahedronGeometry(.33*s,1),q,0,-.1*s,.2*s,p,a);part(c,new T.CylinderGeometry(.09*s,.11*s,.12*s,8),'#ffdf86',0,.25*s,.2*s,p,a);part(c,new T.TorusGeometry(.3*s,.035*s,5,14).rotateX(PI/2),'#fff4cf',0,-.1*s,.2*s,p,a)},
 star(c,p,a,s,k){const q=(R,r)=>Array.from({length:10},(_,i)=>[(i%2?r:R)*sin(i*PI/5),(i%2?r:R)*cos(i*PI/5)]);shape(c,q(.48,.22),.1*s,['#ffcf4d','#ffffff','#ff8fb8'][k%3],0,0,.05*s,p,a,s);shape(c,q(.27,.12),.14*s,['#fff3b8','#9fdcff','#ffffff'][k%3],0,0,.06*s,p,a,s)},
 bow(c,p,a,s){for(const e of [-1,1]){shape(c,[[0,0],[e*.5,.27],[e*.56,-.02],[e*.48,-.27]],.12*s,'#f0364a',0,0,.06*s,p,a,s);shape(c,[[0,0],[e*.13,-.02],[e*.38,-.68],[e*.2,-.6],[e*.12,-.72]],.08*s,'#c92238',0,0,.04*s,p,a,s)}part(c,new T.BoxGeometry(.2*s,.2*s,.2*s),'#ff7280',0,0,.1*s,p,a)}
};
function part(c,g,colour,x,y,z,p,a,roll=0){if(roll)g.rotateZ(roll);g.translate(x,y,z);g.rotateX(-.2);g.rotateY(a);c.add(g,colour,...p)}
function shape(c,pts,d,colour,x,y,z,p,a,s){const v=pts.map(([u,w])=>new T.Vector2(u*s,w*s));if(T.ShapeUtils.area(v)<0)v.reverse();part(c,new T.ExtrudeGeometry(new T.Shape(v),{depth:d,bevelEnabled:false}),colour,x,y,z,p,a)}
const KINDS=['cane','ball','ginger','star','sock','ball','cane','bow','ginger','ball','sock','star'],stand=[];
/** One of the five trees, ten units tall, cut once and printed as often as it is needed. */
function pattern(v){
 if(stand[v])return stand[v];const r=createPrng(410+v*29),holder=group(),c=new Cut(holder),[A,B,C,snow]=greens[v],bulbs=[];
 c.drum('#7c4a2c',0,.6,0,.5,1.3,.42,0,0,10);c.drum(snow,0,.06,0,2.5,.2,1.7,0,0,18);
 for(let t=0;t<TIERS;t++){
  const n=20-t*2,twist=t*.31+v,P=(i,u,o=0)=>{const a=(i/n)*2*PI+twist,f=i%2?1:.84,p=on(t,u,a,o);return [p[0]*(u>.2?f:1),p[1]-(i%2?.2:0)*u,p[2]*(u>.2?f:1)]},one=[],two=[],white=[],under=[];
  for(let i=0;i<n;i++){const L=i%2?two:one,a=P(i,0),b=P(i+1,0),q=P(i,.88),s=P(i+1,.88),e=P(i,1),h=P(i+1,1);L.push([a,q,s],[a,s,b]);white.push([q,e,h],[q,h,s]);under.push([[0,low(t)+.55,0],h,e])}
  sheet(c,A,one);sheet(c,B,two);sheet(c,snow,white);sheet(c,C,under);
  // Ornaments hang in rings, staggered from skirt to skirt so that no kind sits above itself.
  const m=max(3,round(hem(t)*2.7));for(let i=0;i<m;i++){const a=(i+.5*(t%2))/m*2*PI+twist*.4,kind=KINDS[(i*5+t*7+v*3)%KINDS.length];ornaments[kind](c,on(t,.62+.1*sin(i*2.3),a,.1),a,(1.22-t*.075)*(kind==='ball'?.8:1),i+t)}
  for(let i=0;i<n;i+=1)if(i%2){const p=P(i,1,.06);bulbs.push([p[0],p[1]-.06,p[2],BULBS[(i+t*3)%7],t/TIERS])}
 }
 // Lights wound round from foot to tip.
 const W=small?70:104;for(let i=0;i<W;i++){const u=i/W,a=u*2*PI*8.5,t=min(TIERS-1,floor(u*TIERS)),f=1-(u*TIERS-t),p=on(t,.18+.72*f,a,.16);bulbs.push([p[0],p[1],p[2],BULBS[i%7],u*.9])}
 const top=low(TIERS-1)+tall(TIERS-1);c.star('#ffb92e',0,top+.55,-.05,1.02);c.star('#fff0a6',0,top+.55,.06,.62);
 // Presents in the snow.
 for(let i=0;i<6;i++){const a=i/6*2*PI+.4+v,d=2.5+.5*r(),w=.75+.5*r(),h=.6+.6*r(),x=d*sin(a),z=d*cos(a),[k,b]=[['#e23a4e','#ffe08a'],['#3d8fe0','#ffffff'],['#35a56a','#ff5a68'],['#f3b53a','#c22b44'],['#a06be0','#ffe08a'],['#ff8fb8','#ffffff']][(i+v)%6];c.block(k,x,h/2+.05,z,w,h,w,0,a);c.block(b,x,h/2+.06,z,w*.2,h+.03,w*1.03,0,a);c.block(b,x,h/2+.06,z,w*1.03,h+.03,w*.2,0,a);c.block(b,x,h+.14,z,w*.42,.18,.16,0,a+.7);c.block(b,x,h+.14,z,w*.42,.18,.16,0,a-.7)}
 const mesh=c.seal();return stand[v]={mesh,bulbs,top:top+.55}
}
function plant(x,z,h,v,room=true){
 const {mesh,bulbs,top}=pattern(v),k=h/(top+1),node=group(),body=mesh.clone();node.add(body);node.scale.setScalar(k);node.visible=room;const out=group();out.add(node);
 const l=new Garland(node),step=h<6?2:1,q=k*.066+.014;bulbs.forEach(([a,b,c,colour,late],i)=>{if(i%step===0)l.dot(a,b,c,q,colour,late*.9)});l.dot(0,top,.2,q*2.4,'#ffcf5a',.95);
 l.seal(fold(out,x,z,h,{y:-.19,yaw:-.3+.5*sin(x),kind:'fir',pace:1.55,delay:.08*(abs(round(x))%4)})+.55)
}
/** One of them where somebody chose the place, with the light of its lamps on the snow. */
export function tree(x,z,h,v,y=-.19){
 const {mesh,bulbs,top}=pattern(v),k=h/(top+1),node=group(),out=group();node.add(mesh.clone());node.scale.setScalar(k);out.add(node);
 const l=new Garland(node),step=h<4||small?2:1,q=k*.07+.016;bulbs.forEach(([a,b,c,colour,late],i)=>{if(i%step===0)l.dot(a,b,c,q,colour,late*.9)});l.dot(0,top,.2,q*2.6,'#ffcf5a',.95);
 const pool=spill(out,0,.05,h*.1,h*1.15,h*.95,0,['#ffb25a','#ffb25a','#ffc06a','#ff9ac0','#9fd0ff'][v],true);out.userData.follow=u=>{pool.material.opacity=.34*(u>.9?1:0)*u};
 l.seal(fold(out,x,z,h,{y,yaw:-.3+.5*sin(x),kind:'fir',pace:1.5,stage:true})+.4)
}
const CAMPUS=[[3,18,21,14,44],[7,13,16.5,12,46],[13,8.5,12,10.5,42],[26,5.4,8,8,36],[24,3.2,4.8,6.8,28],[18,2.6,3.6,-9,-18]];
/**
 * Plants the open ground: the tallest first and at the back, never in front of a landmark or on the
 * line. sets: [how many, shortest, tallest, nearest, furthest from the rails]; minus is this side of them.
 */
export function grove(from,to,landmarks,sets=CAMPUS,seed=2412){
 const r=createPrng(seed),{round:room,off,rail}=field(from,to),done=[];let n=0;
 const hides=(x,z,h,w)=>landmarks.some(([,X,Z,,,a,b])=>Z<z&&z-Z<b+h*1.15+3&&abs(X-x)<a*.8+w);
 for(const [count,lo,hi,near,far] of sets){
  for(let i=0,c=0;i<3600&&c<count;i++){const x=from+(to-from)*r(),h=lo+(hi-lo)*r(),w=h*.36,z=rail(x).z-(near+(far-near)*r());
   if(off(x,z)<w+(near<0?6.2:4.4)||!room(x,z,w*.82)||h>5&&hides(x,z,h,w)||done.some(o=>Math.hypot(o.x-x,o.z-z)<(o.w+w)*.86))continue;
   plant(x,z,h,[0,2,1,3,0,2,3,1,0,2,4][n%11],clearOf(ride,x,z,w,h));done.push({x,z,w});n++;c++}
 }
 return n
}
