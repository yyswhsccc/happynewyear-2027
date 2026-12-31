// Raises a magic quarter: islands climb out of the shining water one after another as the train
// comes near, the houses on them unfold like the page of a pop-up book, bridges and stairs of
// stone join up, the water starts to pour and turns to dust half way, lanterns go up.
import {T,PI,group,scene,piece,put} from '../paper.js';
import {build} from '../landmarks/build.js';
import {passTimeForX,ease} from '../route.js';
import * as A from './towers.js';
import * as B from './houses.js';
import * as I from './isles.js';
import {terminal} from './terminal.js';
import {stationClock,edmonton} from './clock.js';
import {valley,terminus,rim} from './plan.js';
import {grain} from './kit.js';
import {falls,water,lanterns,fireflies,flow,pxl} from './falls.js';
const {sin,cos,max,min,hypot,abs,exp}=Math,make={...A,...B,...I,terminal},maker=n=>n.startsWith('cottage')&&n.length>7?B.cottage(+n.slice(7)):make[n];
const turned=new Map();
/** The same card in evening colours: pinks go to violet and blue, mints to aqua. */
function shade(c){if(turned.has(c))return turned.get(c);const q=new T.Color(c),h={};q.getHSL(h);let H=h.h;if(h.s>.18&&!(H>.075&&H<.15&&h.s>.8&&h.l>.55)){if(H>.86||H<.035)H=(H>.5?H:H+1)-.235;else if(H>.3&&H<.52)H+=.085;else if(H>.66&&H<=.86)H-=.1}const o='#'+new T.Color().setHSL((H+1)%1,h.s*(H!==h.h?.92:1),h.l).getHexString();turned.set(c,o);return o}
const cool=f=>k=>{const q={...k};for(const n of ['tri','quad','box','drum','die','gable','hip'])q[n]=(c,...a)=>k[n](typeof c==='string'?shade(c):c,...a);f(new Proxy(k,{get:(o,n)=>n in q&&n!=='r'?q[n]:o[n]}))};
function rise(node,x,z,h,poly,up,pace){
 let a=0;for(const [u,v] of poly)a=max(a,hypot(u-x,v-z));const run=poly.map(([,v])=>-(v-z)),near=min(...run),far=max(...run),base=node.position.clone();
 const o=piece({node,root:node,kind:'town',pace,h,e:a,reach:h+a,x,z,y:base.y,n:[0,-1],near,far,hinge:near,up,down:Infinity,box:[x-a,x+a,z-h-a,z+a]});
 node.matrixAutoUpdate=false;node.userData.piece=o;o.apply=m=>{node.matrix.copy(m).setPosition(base.x+m.elements[12],base.y+m.elements[13],base.z+m.elements[14]);node.matrixWorldNeedsUpdate=true};return o
}
const kit={keep:()=>false,bulbs:0,bright:1.25,glow:2.2},DEEP=9;
// Up out of the water, a little too far, and settled; the houses swing up on their creases after it.
const lift=u=>u<=0?0:u>=1?1:1-exp(-5.2*u)*cos(5.6*u)*(1-u);
const swing=a=>a<=0?-PI/2:a>1.7?0:-PI/2*exp(-4.6*a)*cos(7.2*a);
const sway=(x,clock)=>.62*sin(clock*.4+x*.045);
function raise(q,t0,id){
 const dress=q.shade?cool:f=>f,clocks=[];
 for(const [name,x,z,s,yaw] of q.ground){
  const {node,lights,height,outline}=build(id+name,{...kit,bright:1.12,extra:make[name]},s,s),p=group(scene,x,-.2,z);p.add(node);node.rotation.y=yaw;
  if(name==='terminal')clocks.push(stationClock(node,0,14.95*s,3.75*s,4.15*s),stationClock(node,0,28*s,.35*s,2.75*s));
  lights.seal(rise(p,x,z,height,outline.map(([a,b])=>[x+a*cos(yaw)+b*sin(yaw),z-a*sin(yaw)+b*cos(yaw)]),t0+max(0,x-q.from)*.026,1.9).up+.7)
 }
 const lakes=q.lakes.map((l,n)=>{const b=rim(l),g=group(scene),near=q.isles.filter(o=>o.falls.length&&((o.x-l.x)/l.rx)**2+((o.z-l.z)/l.rz)**2<1.05).sort((a,b)=>b.z-a.z).slice(0,8).map(o=>{const [d]=o.falls[0];return [o.x+d,o.z+9,1]});water(g,l.y+.04,b,near.length?near:[[l.x,l.z,.6]],{scale:l.rx>40?.8:1});
  const {node}=build(id+'bank'+n,{...kit,extra:k=>{const m=b.length;for(let i=0;i<m;i++){const [x,z]=b[i],P=([a,c],e,h)=>[l.x+(a-l.x)*(1+e),h,l.z+(c-l.z)*(1+e)],o=l.rx>40?.5:1,j=(i+1)%m;k.quad('#e8f0ff',P(b[i],.055*o,.05),P(b[j],.055*o,.05),P(b[j],-.02*o,.3),P(b[i],-.02*o,.3));k.quad('#cfdcf8',P(b[j],-.02*o,.3),P(b[j],-.03*o,-.1),P(b[i],-.03*o,-.1),P(b[i],-.02*o,.3));if(i%2)k.drum(['#dfe6fa','#c3cdea','#f4f7ff'][i%3],x+(x-l.x)*.03*o,-.1,z+(z-l.z)*.03*o,.5+.5*k.r(),.5+.5*k.r(),.3,7)}}},1,1);node.position.y=-.2;g.add(node);return g});
 // Each kind of house is folded once; the others are prints of the same sheet.
 const sheets=new Map(),SHEET=.42,copy=(name,k)=>{if(!sheets.has(name)){grain.v=name==='castle'?2.6:2;const {node,lights}=build(id+name,{...kit,bright:1.18,extra:dress(maker(name))},SHEET,SHEET),h=group();grain.v=1;h.add(node);lights.seal(-50);sheets.set(name,[h,false])}const e=sheets.get(name),h=e[1]?e[0].clone():e[0];e[1]=true;h.scale.setScalar(k/SHEET);return h};
 const isles=q.isles.map((o,i)=>{
  const s=o.s||1,g=group(scene,o.x,-90,o.z),plan=o.own?null:I.settle(o),{node,lights}=build(id+'isle'+i,{...kit,extra:dress(o.own?make[o.own]:I.island(o,plan.homes))},s,s);lights.seal(-50);g.add(node);
  const homes=[];for(const h of plan?plan.homes:[]){const p=group(g,h.x,h.y,h.z),n=copy(h.name,h.k);n.rotation.y=h.yaw;p.add(n);homes.push([p,h.wait+(h.level?.35:0)])}
  const rimOf=o.own?Array.from({length:28},(_,j)=>{const a=j/28*2*PI,R=({glasshouse:10.4,garden:10,meadow:9,cloudtown:10}[o.own])*s;return [R*sin(a),R*cos(a)]}):I.shore(o.decks[0].line,o.seed).rim.map(p=>[p.x,p.z]);
  // Where the water goes over: the point of the front shore nearest to the given place.
  const list=o.falls.map(([dx,w])=>{const b=rimOf.reduce((a,p)=>p[1]-abs(p[0]-dx)*3>a[1]-abs(a[0]-dx)*3?p:a);return {x:b[0],y:.12,z:b[1]-.25,yaw:.06*sin(i),w,drop:min(o.y-1.5,30),reach:2.8}}),f=list.length?falls(g,list,i*7+3):null;
  const pool={glasshouse:[-.4,6,1.9],garden:[-.9,6.4,1.5],meadow:[4.6,3,1.7]}[o.own];if(pool){const [a,b,r]=pool,w=water(g,.95*s,Array.from({length:22},(_,j)=>{const t=-j/22*2*PI;return [(a+r*cos(t))*s,(b+r*sin(t))*s]}),[[a*s,b*s,.7]],{scale:2.2})}
  // A brook from behind the houses to the edge, where one falls.
  for(const l of list)water(g,.5,[[-l.w*.5,.3],[-l.w*.42,-1.6],[-l.w*.3,-3.2],[0,-4],[l.w*.3,-3.2],[l.w*.42,-1.6],[l.w*.5,.3]].reverse().map(([a,b])=>[l.x+a,l.z+b]),[],{scale:2.4});
  let ride=null;if(o.own==='cloudtown'){const b=build(id+'round',{...kit,extra:dress(I.roundabout)},s,s);b.lights.seal(-50);ride=group(g,-1.4*s,1.3*s,3.2*s);ride.add(b.node)}
  const deep=o.own?16*s:max(...o.decks[0].line.map(p=>p[3]));
  return {...o,g,f,rimOf,ride,homes,at:t0+max(0,o.x-q.from)*.03+min(2.2,max(0,-o.z-50)*.02)+(i%3)*.16,low:-(deep+DEEP+10)}});
 const crumbs=q.pebbles.map(([x,y,z,r],i)=>{const g=group(scene,x,-60,z),{node,lights}=build(id+'crumb'+i,{...kit,extra:dress(I.crumb(r,i))},1,1);g.add(node);lights.seal(-50);return {g,x,y,at:t0+1.4+max(0,x-q.from)*.03+(i%4)*.14}});
 // A link waits for both its islands, then lies down between them.
 const links=[...q.bridges.map(p=>[...p,true]),...q.stones.map(p=>[...p,false])].map(([a,b,deck],n)=>{
  const A=isles[a],B=isles[b];let best=1e9,x,z,X,Z;for(const [u,v] of A.rimOf)for(const [U,V] of B.rimOf){const d=hypot(A.x+u-B.x-U,A.z+v-B.z-V);if(d<best){best=d;x=A.x+u;z=A.z+v;X=B.x+U;Z=B.z+V}}const len=max(3,best),dy=B.y-A.y,{node,lights}=build(id+'link'+n,{...kit,extra:dress(deck?I.footbridge(len,dy):I.airstair(X-x,dy,Z-z))},1,1),g=group(scene,x,A.y+.5,z);if(deck)node.rotation.y=Math.atan2(-(Z-z),X-x);g.add(node);lights.seal(-50);
  return {g,node,deck,mid:(x+X)/2,y:A.y+.5,at:max(A.at,B.at)+1.9}});
 const [lx,lz,ln,lt]=q.lanterns,go=lanterns(ln,lx,lz,lt,id==='v'?11:23),fly=fireflies(q.flies[2],q.flies[0],q.flies[1],id==='v'?5:17),mid=(q.from+q.to)/2,half=(q.to-q.from)/2+70;
 return (t,clock,far)=>{
  const near=abs(far-mid)<half,on=near?ease(t0+.8,t0+4.6,t):0;for(const l of lakes)l.visible=near;
  for(const o of isles){const u=(t-o.at)/2.6;o.g.visible=near&&u>0;if(!o.g.visible)continue;const v=lift(u);o.g.position.y=o.low+(o.y-o.low)*v+sway(o.x,clock)*v;o.g.rotation.z=.008*sin(clock*.37+o.x);
   for(const [p,w] of o.homes)p.rotation.x=swing(t-o.at-.75-w);o.f?.set(ease(o.at+1.5,o.at+3.2,t));if(o.ride)o.ride.rotation.y=clock*.5}
  for(const o of crumbs){const u=(t-o.at)/2.2;o.g.visible=near&&u>0;if(!o.g.visible)continue;const v=lift(u);o.g.position.y=-12+(o.y+12)*v+1.5*sway(o.x+20,clock)*v;o.g.rotation.y=clock*.05+o.x}
  for(const l of links){const a=t-l.at;l.g.visible=near&&a>0;if(!l.g.visible)continue;l.g.position.y=l.y+sway(l.mid,clock);if(l.deck)l.node.rotation.z=1.25*exp(-4.4*a)*cos(6.4*a);else l.g.position.y-=7*exp(-3.6*a)*cos(3*a)}
  go(clock,on);fly(on);if(clocks.length&&near){const now=edmonton();for(const c of clocks)c(now)}
 }
}
export function quarters(){
 const a=raise(valley,passTimeForX(valley.from-14),'v'),b=raise(terminus,passTimeForX(terminus.from-9),'e');
 return (t,clock,view,height)=>{flow.value=clock;pxl.value=height;a(t,clock,view.far);b(t,clock,view.far)}
}
