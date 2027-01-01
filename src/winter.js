import {hill,palette} from './lanterns.js';
import {inGarden,shores} from './neighbourhood.js';
import {T,PI,pieces,group,put,print,rect,Cut,Garland,spill,snow,blue,dark,gold,red,fir,rand,tex,scene,paper,P2,fold,zone,onPage,createPrng,dice} from './paper.js';
import {crossCard} from '../lib/paperkit-3d.js';
import {standard} from './lamps.js';
import {bank,wreath,plume} from './express.js';
import {taken} from './landmarks/landmarks.js';
import {clearOf,poseAt} from './ride.js';
import {rideIn,chosen,tieColour,railColour,BLEND} from './coaster.js';
import {bridge,ride,passTimeForX,ease,rail,railZ,mileage,onLine,ua,sq,gb,lastX,cut,fallX,fallZ,HOP} from './route.js';
const {sin,cos}=Math;
// Open snow in front of the campus gate and of the bridge: no tree stands between the eye and the train there.
const den=(x,z)=>x>153&&x<200&&z>1.5&&z<34&&z<x-140,course=(x,z)=>x>197&&x<213&&z>-3.5&&z<7.4;
function track(c,w,bridge){
 for(let s of [-1,1]){
  c.block('#372439',0,-.086,.754*s,w,.137,.148);
  c.block('#b2977f',0,-.012,.754*s,w,.024,.128);
  c.block('#b08761',0,-.13,.754*s,w,.036,.21);
  if(!bridge)c.block(blue,0,-.207,s*.97,w,.071,.2);
 }
 const n=Math.round(w/.411);
 for(let i=0;i<n;i++){
  let x=w*((i+.5)/n-.5);
  c.block(i%3?'#5b3940':'#54303b',x,-.205,0,.202,.113,2.44);
  for(let s of [-1,1]){c.block(snow,x,-.147,s*1.094,.21,.048,.272);
   c.block(brass,x,-.119,s*.913,.081,.065,.069)}
 }
}
const brass='#986135';
// Independent rail strips through the bends, with constant gauge and tie spacing.
function ground(){
 for(const [from,to] of [[HOP[0]-30,218],[314.2,ride.x0],[ride.x1,lastX+6.34]]){
  for(let x=from;x<to;x+=13){
   const g=zone(group(scene),x+6,41),c=new Cut(g),a=mileage(x),b=mileage(Math.min(to,x+13)),n=Math.ceil((b-a)/.42);
   for(let j=0;j<n;j++){
    const s=a+(b-a)*(j+.5)/n,{x,z,yaw}=onLine(s),w=(b-a)/n;
    // Behind the ride its colours linger: every other tie at first, then fewer, and the rails darken slowly.
    const e=s-ride.from-ride.length,q=e>0&&e<BLEND?rideIn(e):0,own=q>0&&!chosen(j+41,1-q),wide=own?2.44-.5*q:2.44;
    c.block(q?tieColour(ride.length,1-q,own):'#5a3941',x,-.201,z,.21,.12,wide,0,yaw);
    for(const side of [-1,1]){
     const dx=sin(yaw)*side,dz=cos(yaw)*side;
     const a=x+.754*dx,b=z+.754*dz;
     c.block(q?railColour(1-q,false):'#382935',a,-.083,b,w+.086,.136,.139,0,yaw);
     c.block(q?railColour(1-q,true):'#d4b794',a,-.013,b,w+.087,.025,.123,0,yaw);
     if(!own)c.block(snow,x+1.094*dx,-.147,z+1.094*dz,.205,.048,.274,0,yaw);
    }
   }c.rails()
  }
 }
 // The last of its lamps, further and further apart. They throw dice of their own, see quarter.js.
 {const g=zone(group(scene),ride.x1+6,41),l=new Garland(g),was=dice.roll;dice.roll=createPrng(58);[.7,2.1,3.7,5.6,7.8,10.4,13.4].forEach((e,i)=>{const {x,z,yaw}=onLine(ride.from+ride.length+e),o=i%2?1.06:-1.06;l.dot(x+sin(yaw)*o,-.06,z+cos(yaw)*o,.1-.006*i,['#b7a2ff','#8ef4e3','#ff8fc6','#ffe08a'][i%4])});l.seal(60);dice.roll=was}
 const base=new Cut(scene);
 for(const [a,b,front] of [[-105,219.6,101],[312.4,519-cut,101],[519-cut,589-cut,-8.1],[589-cut,lastX+90,101]]){
  base.block('#90aade',(a+b)*.5,-1.214,(front-145)*.5,b-a,2.03,145+front)
 }
 // The bay at Gold Bar is not a box cut out of the snow: in both corners the snow comes out to the heaps on the shore, and
 // it goes down below the water, so that nothing shows under it or behind them.
 for(const side of [-1,1]){
  const way=shore(side),X=u=>fallX+side*u,p=new T.Shape([[18,1.6],[18,2.1],...way,[way[way.length-1][0],69],[35.2,69],[35.2,1.6]].map(([u,z])=>new T.Vector2(X(u),-(fallZ+z))));
  const g=new T.ExtrudeGeometry(p,{depth:3.7,bevelEnabled:false}).rotateX(-PI/2);g.type='BufferGeometry';base.add(g,'#90aade',0,-3.9,0)
 }
 base.seal(false)
}
const samples=[];
function pineVariant(k){
 const rng=createPrng(103+k),tiers=5+(k%2),pts=[[-.118,0],[.118,0]],radii=[],side=[];
 for(let i=0;i<tiers;i++){
  let r=(1.28-i*.96/tiers)*(.89+rng()*.18),b=.45+i*(3.72/tiers);
  side.push([r*.29,b+.25],[r*.68,b+.08],[r,b+.024],[r*.81,b+.42],[r*.9,b+.38],[r*.53,b+3.5/tiers]);
  radii.push([r,b])
 }
 pts.push(...side,[0,4.54],...side.reverse().map(([x,y])=>[-x,y]),[-.118,0]);
 const art=P=>{
  P.gradient('#563448','#17344a');
  for(let i=0;i<tiers;i++){
   const [r,y]=radii[i];
   const tips=(s,off)=>{
    let path=[];for(let j=-10;j<=10;j++){let q=j/10;
    path.push([s*q*r,y+off+(1-Math.abs(q))*.263+(j%2===0?0:.081)+rng()*.048])}
    return [...path,[0,y+1.87]]
   };
   P.layer(tips(1.18,-.056),i%2?'#12394c':'#0a3d46',{depth:.47});
   P.layer(tips(.982,.195),i%2?'#295964':'#176055',{depth:.5});
   P.layer(tips(.924,.312),'#718fc3',{depth:.43});
   P.layer(tips(.914,.414),i%2?'#dfedff':'#bfd4f2',{depth:.43,rim:.1});
   for(let j=-3;j<=3;j++){P.g.fillStyle='#bfd3e7a3';P.g.fillRect(j*r*.21,y+.244-rng()*.111,.021,.077)}
  }
 };
 return {pts,art,materials:print(null,pts,art,0,0,0,{pxPerUnit:65}).material}
}
// The feet of the New Year gate (gate.js) and what lies round them.
const end=poseAt(ride,ride.gate),atGate=(x,z)=>Math.hypot(x-end.x,z-end.z)<7.4;
// Where the street line runs below the ride: the trees keep to the places they had beside it.
const beside=(x,z,r)=>{if(x<471||x>615||z<-90||z>20)return true;for(let a=501;a<=595;a++)if(Math.hypot(a-x,railZ(a)-z)<r+3)return false;return true};
export function pine(x,z,h,lit=false,base=-.19){
 if(base>-1&&(!beside(x,z,h*.25)||taken(x,z,h*.2)||x>388&&x<409&&z<-18.5&&z>-44))return;
 if(Math.hypot(x-173,z+1)<3.4)return;                 // it would stand before the North Campus sign
 const k=rand.int(0,4);const {pts,materials}=samples[k]??=pineVariant(k);
 const node=crossCard(pts,{paper,materials,thickness:.048,edgeWidth:.03}),trunk=group(),yaw=rand.range(-.55,-.15);
 trunk.add(node);node.scale.setScalar(h/4.54);trunk.userData.follow=node.userData.follow;
 if(inGarden(x,z)||!clearOf(ride,x,z,h*.25,h)||atGate(x,z)||course(x,z))trunk.visible=false;
 const start=fold(trunk,x,z,h,{y:base,yaw,kind:'fir',pace:1.34});
 if(lit){
  const l=new Garland(node),len=lit===2?104:55;
  for(let i=0;i<len;i++){
   const u=i/len,a=u*PI*10,y=.73+3.57*u,r=1.22*(1-u)+.09;
   l.dot(cos(a)*r,y-.04*sin(a),sin(a)*r,.053,rand.pick(['#ffcb54','#ff7454','#ffc262','#94dedb','#ffe79d']),u*.82)
  }
  if(lit===2){const c=new Cut(node);c.star(gold,0,4.605,.02,.303);c.star('#fff3a3',0,4.605,.06,.205);c.seal();l.dot(0,4.6,.1,.16,'#ffcc4e',.83)}
  l.seal(start)
 }
 return trunk
}
function grass(p,x,y,z,golden){const c=new Cut(p);reeds(c,rand,x,y,z,golden);c.seal(false)}
function reeds(c,rand,x,y,z,golden){
 for(let j=0;j<15;j++){
  const q=rand()-.5,a=x+q*.79,u=a+q*.64,b=y+.16+rand()*(golden?1.1:.57),s=rand.range(.015,.031);
  c.line(golden?'#c7934a':'#714449',a,y,u,b,z+j*.003,s,.017);
  c.die(golden?rand.pick(['#ffcd64','#e7943f','#ffeb9e']):rand.pick(['#24485c','#376560','#598577']),u,b,z+j*.003,[[0,-.18],[-.046,.027],[.033,.217],[.052,.026]],.018,0,0,-q);
  if(!golden&&j%3===0)c.disk(red,u,b+.018,z+.064,.063,.041,10)
 }
}
function drift(p,x,y,z,w,h,fg=false){
 const c=new Cut(p);
 if(h>=1.1&&w>6){
  const seed=Math.floor((p.position.x+x)*.434+z*.352+h*10);
  hill(c,x,y,z,w,h,seed,fg);c.seal(false);return
 }
 heap(c,rand,x,y,z,w,h,fg);c.seal(false)
}
/** lean: to which side the paler sheets in front are set off. */
function heap(c,rand,x,y,z,w,h,fg=false,lean=1){
 for(let i=0;i<3;i++)c.die((fg?['#385486','#7698c7','#bacdea']:['#50699f','#879fc9','#b3cbef'])[i],x+i*w*.085*lean,y,z+i*.19,P2.shape.mound(rand,{w:w*(1-.13*i),h:h*(1-i*.216),lobes:rand.int(3,5),depth:.073,n:24}),.066)
}
/** The shore of the bay at Gold Bar on one side of the outlet (-1 left, 1 right), from the straight bank round the corner
 *  and on towards the eye: [how far from the middle, how far before the line] of every heap of snow on it. The first
 *  fourteen stand in river.js. */
export const shore=side=>[...Array.from({length:14},(_,j)=>[18.5+j*1.18,2.1+j*j*.054]),[34.5,12.5],...Array.from({length:19},(_,k)=>[32.8+1.7*cos(k*1.2/(side<0?7.1:6.2)),13.8+k*1.2])];
/** The rest of that shore, both sides: snow, reeds and ice, each side one piece. Dice of its own, so that nothing else moves. */
export function shoreOn(y,at){
 for(const side of [-1,1]){
  const r=createPrng(side<0?417:481),c=new Cut(at(side));
  shore(side).slice(14).forEach(([u,z],k)=>{const x=162+side*u;
   // Set towards the water, and only now and then higher than the snow behind them: no row of points along the edge.
   heap(c,r,x-side*.75,y,z,3.9+.5*r(),k%4===2?3.8:3.46+.1*r(),false,-side);heap(c,r,x-side*1.25,y,z+.62,3.9+.5*r(),2.1+.75*r(),false,-side);
   if(k%3===1)reeds(c,r,x+side*.3,y+2.95,z+.1,true);
   const w=1.3+.9*r(),d=.7+.3*r();for(let i=0;i<2;i++)c.die(i?'#b4d8ed':'#5c9dbd',x-side*(2.1+.5*r()),y+.09+i*.048,z+1,Array.from({length:24},(_,j)=>{const a=j*PI/12,q=1+(r()-.5)*.2;return [w*cos(a)*q*(1-.144*i),d*sin(a)*q*(1-.141*i)]}),.063,-PI/2)});
  c.seal(false)
 }
}
// South-bank valley, travelling east. Section widths are compressed at the bends.
// There is one river, the North Saskatchewan, and the High Level Bridge crosses it (crossing.js).
// Past it lies the north bank: no second water here, only fields, drifts and spruce below downtown.
function valley(){
 const r=createPrng(741);
 for(let x=318;x<402;x+=6){
  const [near,far]=shores(Math.min(x,388)),g=zone(group(scene,x,-.198,far-4),x,56);
  if(!taken(x,far-4,3))drift(g,0,0,0,16,r.range(1.2,2.1));if(!taken(x,far-9,5))drift(g,0,0,-5,23,r.range(1.5,2.5));
  if(!taken(x,far-1,1.4))pine(x,far-1,r.range(3.5,6.21),r()>.66);if(!taken(x+2,near+1,1.4)&&x%12===0)pine(x+2,near+1,r.range(2.45,4.47),r()>.75)
 }
}
// Low tracking angles reveal the far edge. Layer cut ridges well beyond the
// mapped buildings, leaving the sight lines through the campus and river open.
function treeLine(){
 const rnd=createPrng(1772);
 for(const [left,right,z0] of [[-68,48,-43],[19,222,-82],[164,367,-122],[326,587-cut,-104],[587-cut,732-cut,-133],[713-cut,858-cut,-101]]){
  for(let x=left;x<right;x+=29){
   const g=zone(group(scene,x,-.24,z0),x,119),c=new Cut(g);
   // The range behind the first station comes along with it, and meets the one behind the arena a hand's breadth further back.
   if(left<20)g.userData.by=left<0?HOP:x<110?[HOP[0],-.3]:x<190?false:[0,0];else if(left===164)g.userData.by=[0,0];
   for(let j=0;j<3;j++){
    const z=-j*6.4,points=[[-.08,0]],shade=['#244d69','#605397','#bb82b1'][j];
    // The nearer range comes up out of the snow, it does not begin with a cut edge.
    const foot=t=>(left===-68?1:ease(left-1,left+27+4*j,t))*(right===858-cut?1:1-ease(right-27-4*j,right+1,t));
    const H=t=>foot(t)*(4.55+3.31*j+1.82*sin(.17*t+j)+2.03*cos(.096*t-2.2*j)+1.61*Math.abs(sin(.29*t)));
    for(let k=0;k<=27;k++)points.push([k*29/27,H(x+k*29/27)]);
    points.push([29.02,0]);
    c.die(shade,0,0,z,points,.1);
    if(j===2)continue;
    if(foot(x)>.9)hill(c,15,.08,z+.139,38,7+j*3+2*cos(x*.75),Math.floor(x*.223)+3*j,true);
    for(let i=0;i<16;i++){
     const u=(i+rnd())*29/16,h=rnd.range(1.45,4.4),bottom=H(x+u)-.5,w=h*rnd.range(.21,.34);
     const ink=rnd.pick(['#373272','#346176','#157979','#872653','#264568','#3e916f']);
     c.die(ink,u,bottom,z+.32,(i%3===0?
      [[-1,0],[-.52,.42],[-.73,.42],[-.35,.7],[-.47,.7],[0,1],[.47,.7],[.35,.7],[.73,.42],[.52,.42],[1,0]]:
      [[-1,0],[-.36,.57],[-.59,.57],[0,1],[.59,.57],[.36,.57],[1,0]]).map(([a,b])=>[a*w,b*h]),.066)
    }
   }c.seal(false)
  }
 }
}
export function landscape(){
 onPage(ground);valley();treeLine();
 for(let i=-19;i<20;i+=rand.range(1.4,3.3))pine(i,-rand.range(12,17),rand.range(3.7,7.7),rand()>.64,-.17);
 for(let [x,z,h] of [[-9.7,-6,7.5],[-8.04,-5.33,5.61],[-6.97,-3.95,3.29],[-3.8,-11.5,4.6],[2.5,-9.4,3.7],[5.9,-7.7,4.7],[7.66,-5,5.24],[9.44,-7.53,6.8],[13.8,-4,4.2],[19.2,-6,6.2]])pine(x,z,h,true,-.16);
 for(const [e,n] of [[199,350],[227,351],[368,359],[431,393],[478,482],[496,530],[518,569],[412,681],[437,677],[473,623],[608,564],[637,570],[648,620],[643,699],[679,789],[686,810],[738,791],[818,856],[857,872]])pine(...ua(e,n),rand.range(2.6,5.4),true);
 for(const [e,n] of [[7713,4782],[7668,4789],[7888,4580],[8180,4480],[8230,4485]])pine(...gb(e,n),rand.range(2.2,4.7),true);
 for(const [e,n] of [[63,3490],[99,3470],[114,3491],[112,3457],[218,3512],[225,3486],[265,3459]])pine(...sq(e,n),rand.range(2.83,5.1),true);
 for(const [a,b] of [[317,519-cut],[692-cut,714-cut],[748-cut,816-cut]]){
  for(let x=a;x<b;x+=rand.range(1.88,3.5)){
   const z=rail(x).z;
   if((x<773-cut||x>806-cut))pine(x,z-rand.range(x<519-cut?4:10,x<519-cut?8:19),rand.range(2.12,6.51),rand()>.66);
   if(x<772-cut)pine(x,z+rand.range(8,17),rand.range(1.5,4.2),rand()>.76);
   if(taken(x,z+15,3)||taken(x,z-20,5))continue;
   const p=zone(group(scene,x,-.196,z),x,43);
   if(x>317&&x<518-cut)drift(p,0,0,rand.range(13,17),rand.range(8,11),rand.range(1.7,4.3),true);
   else if(x>686-cut&&beside(x,z-20,9))drift(p,0,0,-18-rand()*7,rand.range(11,20),rand.range(1.7,5.4))
  }
 }
 for(const [a,b,z,h] of [[46,190,-2,3],[522-cut,632-cut,-59,5],[776-cut,817-cut,-26,6]]){
  for(let x=a;x<b;x+=rand.range(2.4,4.4)){
   const Z=a===46?rail(x).z-29-rand()*5:z-rand()*7;
   if(a===46&&x<158)continue;
   pine(x,Z,rand.range(2.1,h),rand()>.81);
   if(taken(x,Z-5,4))continue;
   const g=zone(group(scene,x,-.19,Z-5),x,58);
   drift(g,0,0,0,13,rand.range(3.1,6.8))
  }
 }
 // A nearer belt of evergreens breaks up the fields at the campus edge.
 for(const [x,z] of [[17,-6],[22,-8],[26,-11],[31,-8],[34,-6],[42,-11],[50,-5],[56,-4],[67,-3],[99,-11],[106,-14],[125,-12],[135,-10],[716-cut,-32],[731-cut,-35]]){
  const edge=zone(group(scene,x,-.19,z),x,64);drift(edge,0,0,-2.35,11.7,rand.range(1.1,2.7));
  for(const offset of [-1.22,1.17])pine(x+offset,z+rand.range(-1,1),rand.range(2.64,5.87),rand()>.86,-.19)
 }
 for(let i of [-6.98,6.92,11,18,39,66,82,93,111,136,151,323,339,356,380,398,...[514,530,577,590,610,696,711,722,737,752,764,776,786,802].map(x=>x-cut)]){
  if(i>664&&i<716)continue;const {z,yaw}=rail(i);standard(i-2.66*sin(yaw),z-2.66*cos(yaw))
 }
 for(let x=-11;x<lastX+6;x+=rand.range(1.57,3.44)){
  if(x>664.5&&x<715.5)continue;                       // the station has a platform
  if(x>217&&x<315)continue;
  const {z,yaw}=rail(x),a=zone(group(scene,x,-.19,z),x,33);a.rotation.y=yaw;if(!clearOf(ride,x,z,3.4,.8))scene.remove(a);
  // Keep the sightline above the outfall railing clear at the stop.
  const verge=[rand.range(1.96,2.98),rand.range(1.82,3.6),rand.range(.16,.47)];
  if(x<526-cut||x>564-cut)drift(a,0,0,...verge);
  drift(a,0,0,-rand.range(2.36,2.85),rand.range(1.9,4.48),rand.range(.26,.79));
  if(rand()>.56)grass(a,0,0,-2.52,x>522-cut&&x<632-cut);
 }
 for(let [x,z] of [[-4.72,5.22],[4.95,4.65],[-2.3,5.9],[.7,5.78],[2.5,6.46]]){const a=zone(group(scene,x,-.21,z),x);drift(a,0,0,0,4.96,.33,true);if(Math.abs(x)>4)grass(a,0,0,0,false)}
}
export {track,drift,grass}
/** What is still free on the ground between two places: asks the line, the landmarks, the gardens and every folded piece. */
export function field(from,to,open=false){
 const {abs,min,hypot,ceil}=Math,near=pieces.filter(o=>o.x>from-30&&o.x<to+32&&o.e<40),room=new T.Box3(),busy=near.map(o=>{
  if(o.far>o.near)return [o.x,o.z,o.e+.4,(o.far-o.near)/2+.6];if(o.e<2.4||!o.node)return [o.x,o.z,o.e+.4,.9];
  // A folded house or hall: its own walls, as it stands.
  room.setFromObject(o.node);return room.isEmpty()?[o.x,o.z,o.e+.4,.9]:[(room.min.x+room.max.x)/2,(room.min.z+room.max.z)/2,(room.max.x-room.min.x)/2+.3,(room.max.z-room.min.z)/2+.3]});
 const off=(x,z)=>{let d=1e18;for(let k=-26;k<=26;k+=1.5){const q=railZ(x+k)-z;d=min(d,k*k+q*q)}return Math.sqrt(d)};
 const wet=(x,z)=>x>400&&x<479&&z>-9||x>331&&x<371&&z<-24&&z>-62||x>190&&x<217&&z<-9&&z>-34||!open&&(den(x,z)||course(x,z)); // the water at Gold Bar, the ground round the skeleton, the crowd before the arena, the open snow's snow
 const wide=(x,z,w,gap)=>{const n=ceil(w/1.5);for(let i=0;i<=n;i++){const X=x+(i/n-.5)*w*.9;if(X>to||X<from-8)return false;for(const [a,b,e,d] of busy)if(abs(X-a)<e&&abs(z-b)<d)return false;if(taken(X,z,.6)||inGarden(X,z)||off(X,z)<gap)return false}return true};
 const round=(x,z,r)=>!wet(x,z-r)&&!wet(x,z+r)&&!taken(x,z,r)&&[[0,0],[r,0],[-r,0],[0,r],[0,-r]].every(([a,b])=>!inGarden(x+a,z+b))&&!busy.some(([a,b,e,d])=>abs(x-a)<e+r&&abs(z-b)<d+r);
 return {off,wide,round,rail}
}
/** Coloured hills on the fields, from the first station to the University and below downtown: two or three sails of card
 *  one behind the other, folding up with the houses as the train comes by. They take the room that is
 *  left, never the line, a house, a tree or one another. */
export function meadows(from=-46,to=203,most=128,seed=5150){
 const r=createPrng(seed),done=[],{max,abs}=Math,{wide}=field(from,to),clear=(x,z,w,gap)=>!done.some(o=>abs(o.x-x)<(o.w+w)*.4&&abs(o.z-z)<2.6)&&wide(x,z,w,gap);
 let n=0;for(let i=0;i<14000&&n<most;i++){
  const x=from+(to-from)*r(),front=r()<.55,d=front?8.3+11*r():6.6+50*r()**1.3,z=railZ(x)+(front?d:-d),w=front?7.5+8*r():8+7*r()+d*.22,h=front?1.15+1.05*r()+max(0,d-11)*.06:1.9+d*.07+1.9*r(),gap=front?7.6:6;
  if(x>330&&x<370&&z<-25||x>366&&x<397&&z<-19)continue; // the skeleton is seen from head to foot, and so are the pyramids
  if(!clear(x,z,w,gap))continue;const node=group(),c=new Cut(node),k=n*5+(n>>2);hill(c,0,0,0,w,h,k,h<1.8);done.push({x,z,w});let top=h;
  // The sails behind stand higher or lower and to the side, each in another colour.
  for(let j=1;j<=(front?1:2);j++){const u=(j%2?1:-1)*w*(.3+.18*r()),v=-1.15*j,W=w*(.72+.3*r()),H=h*(front?.85+.3*r():1.02+.34*r());if(clear(x+u,z+v-1.6,W,gap)||W<8){hill(c,u,0,v,W,H,k+j*2+1,true);top=max(top,H);done.push({x:x+u,z:z+v,w:W})}}
  c.seal();fold(node,x,z,top,{y:-.17-.004*(n%7),kind:'city',pace:1.7,delay:.1*(n%4)});n++
 }
 return n
}
