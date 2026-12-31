import {hill,palette} from './lanterns.js';
import {inGarden,shores} from './neighbourhood.js';
import {T,PI,group,put,print,rect,Cut,Garland,spill,snow,blue,dark,gold,red,fir,rand,tex,scene,paper,P2,fold,zone,createPrng} from './paper.js';
import {crossCard} from '../lib/paperkit-3d.js';
import {bank,wreath,plume} from './express.js';
import {passTimeForX,ease,bridge,brook,rail,mileage,onLine,ua,sq,gb,lastX} from './route.js';
const {sin,cos}=Math;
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
 for(const [from,to] of [[-30,bridge],[bridge+32,lastX+6.34]]){
  for(let x=from;x<to;x+=13){
   const g=zone(group(scene),x+6,41),c=new Cut(g),a=mileage(x),b=mileage(Math.min(to,x+13)),n=Math.ceil((b-a)/.42);
   for(let j=0;j<n;j++){
    const s=a+(b-a)*(j+.5)/n,{x,z,yaw}=onLine(s),w=(b-a)/n;
    c.block('#5a3941',x,-.201,z,.21,.12,2.44,0,yaw);
    for(const side of [-1,1]){
     const dx=sin(yaw)*side,dz=cos(yaw)*side;
     const a=x+.754*dx,b=z+.754*dz;
     c.block('#382935',a,-.083,b,w+.086,.136,.139,0,yaw);
     c.block('#d4b794',a,-.013,b,w+.087,.025,.123,0,yaw);
     c.block(snow,x+1.094*dx,-.147,z+1.094*dz,.205,.048,.274,0,yaw);
    }
   }c.seal(false)
  }
 }
 const base=new Cut(scene);
 for(const [a,b,front] of [[-105,407,101],[407,477,-8.1],[477,bridge,101],[bridge+32,lastX+90,101]]){
  base.block('#90aade',(a+b)*.5,-1.214,(front-145)*.5,b-a,2.03,145+front)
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
export function pine(x,z,h,lit=false,base=-.19,fixed=false){
 const k=rand.int(0,4);const {pts,materials}=samples[k]??=pineVariant(k);
 const node=crossCard(pts,{paper,materials,thickness:.048,edgeWidth:.03}),trunk=group(),yaw=rand.range(-.55,-.15);
 trunk.add(node);node.scale.setScalar(h/4.54);trunk.userData.follow=node.userData.follow;
 let at=fixed||x<9?-1:x-(z<-9?21:16);
 if(inGarden(x,z))trunk.visible=false;
 const start=fold(trunk,x,z,h,{y:base,yaw,at,kind:'fir',pace:1.34});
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
function lamp(x,z){
 const p=group(),b=new Cut(p),l=new Garland(p);
 b.drum(dark,0,1.35,0,.084,2.72,.052);b.drum('#253453',0,.35,0,.161,.702,.11);
 for(let [y,r] of [[.073,.209],[.657,.15],[2.419,.104],[2.529,.26],[3.15,.33]])b.drum(gold,0,y,0,r,.083);
 b.drum('#ffb65f',0,2.839,0,.173,.566,.247);b.drum(dark,0,3.226,0,.379,.227,.152);b.drum(snow,0,3.28,0,.361,.226,.145);
 b.drum(gold,0,3.459,0,.064,.185,.039);
 for(let v of [-1,1])b.line(dark,.138*v,2.53,.202*v,3.14,.154,.049);
 wreath(b,0,2.116,.105,.264);b.seal();
 l.dot(0,2.851,.245,.17,'#ffbc4a');l.dot(0,2.928,.249,.128,'#ffc84e');
 const sw=spill(p,0,2.831,.25,2.36,2.65,.79);
 p.userData.follow=u=>sw.material.opacity=.68*ease(.56,1,u);
 let at=fold(p,x,z,3.56,{y:-.166,at:x-16,kind:'lamp'});l.seal(at);
 const glow=spill(scene,x,-.162,z,4.14,4,.32,'#ff9049',true);
 p.userData.follow=u=>{glow.material.opacity=.5*ease(.86,1,u);sw.material.opacity=.73*ease(.72,1,u)}
}
function grass(p,x,y,z,golden){
 const c=new Cut(p);
 for(let j=0;j<15;j++){
  const q=rand()-.5,a=x+q*.79,u=a+q*.64,b=y+.16+rand()*(golden?1.1:.57),s=rand.range(.015,.031);
  c.line(golden?'#c7934a':'#714449',a,y,u,b,z+j*.003,s,.017);
  c.die(golden?rand.pick(['#ffcd64','#e7943f','#ffeb9e']):rand.pick(['#24485c','#376560','#598577']),u,b,z+j*.003,[[0,-.18],[-.046,.027],[.033,.217],[.052,.026]],.018,0,0,-q);
  if(!golden&&j%3===0)c.disk(red,u,b+.018,z+.064,.063,.041,10)
 }c.seal(false)
}
function drift(p,x,y,z,w,h,fg=false){
 const c=new Cut(p);
 if(h>=1.1&&w>6){
  const seed=Math.floor((p.position.x+x)*.434+z*.352+h*10);
  hill(c,x,y,z,w,h,seed,fg);c.seal(false);return
 }
 for(let i=0;i<3;i++)c.die((fg?['#385486','#7698c7','#bacdea']:['#50699f','#879fc9','#b3cbef'])[i],x+i*w*.085,y,z+i*.19,P2.shape.mound(rand,{w:w*(1-.13*i),h:h*(1-i*.216),lobes:rand.int(3,5),depth:.073,n:24}),.066);
 c.seal(false)
}
// South-bank valley, travelling east. Section widths are compressed at the bends.
function valley(){
 const c=new Cut(scene),r=createPrng(741);
 // At each survey section retain the measured channel width. The train and
 // channel use different longitudinal and lateral scales between districts.
 function banks(x){
  const [near,far]=shores(x);
  return [near,near-far]
 }
 const bend=x=>banks(x)[0];
 // Extend both banks around the page turn so the channel runs out of frame.
 for(const side of [-1,1]){
  const edge=side===-1?202:406,[z,w]=banks(edge);
  const shore=Array.from({length:22},(_,i)=>[edge+side*(14*Math.sin(i*.074)+i*.23),z-i*i*.102]);
  const inside=shore.map(([x,y],i)=>[x-side*w*Math.sin(i*.058),y-w*Math.cos(i*.058)]);
  c.die('#194978',0,-.144,0,shore.concat(inside.reverse()).map(([x,z])=>[x,-z]),.024,-PI/2);
  for(let i=4;i<22;i+=3){
   const [x,y]=shore[i];
   const p=zone(group(scene,x,-.19,y),x,51);
   drift(p,side*3,0,0,7,rand.range(1.23,3.2));pine(x+side*2.6,y,rand.range(2.2,4.1),false)
  }
 }
 for(let x=202;x<406;x+=2){
  const [z,w]=banks(x),[next,W]=banks(x+2);
  const sheet=(colour,y,a,b)=>c.die(colour,0,y,0,[[x,a-z],[x+2,a-next],[x+2,W+b-next],[x,w+b-z]],.018,-PI/2);
  sheet('#b4cdf2',-.182,-.41,.62);
  sheet('#3885a4',-.161,0,0);
  sheet('#194978',-.14,.45,-.64);
  for(let j=0;j<7;j++){
   const u=r(),Z=z+(next-z)*u-r.range(.31,w-.6);
   c.block(j%2?'#568cb6':'#739bbd',x+u*2,-.118,Z,r.range(.26,1.31),.021,r.range(.05,.22),0,Math.atan((z-next)/2))
  }
  if(x%6===0){
   const g=zone(group(scene,x,-.198,z-w-4),x,56);
   drift(g,0,0,0,16,r.range(3,6.3));drift(g,0,0,-5,23,r.range(4.2,8.3));
   pine(x,z-w-1,r.range(3.5,6.21),r()>.66);
   if(x>257&&x<275||x<232||x>310)pine(x+2,z+1,r.range(2.45,4.47),r()>.75)
  }
 }
 // Through arches above the bend at Rossdale.
 for(const [x,length,arched] of [[225,29,false],[250,32,true],[323,29,false]]){
  const p=group(),a=new Cut(p),l=new Garland(p);p.rotation.y=0;
  a.block('#4e5c78',0,1.01,0,length,.37,2.5);
  for(const s of [-1,1]){
   for(let j=0;j<=32;j++){
    const u=j/32,k=length*(u-.5),rise=v=>1.27+(arched?6.3:1.38)*Math.sin(v*PI);
    if(j)a.line(arched?snow:'#375479',k-length/32,rise(u-1/32),k,rise(u),s,.22,.16);
    a.line('#ddb379',k,1.1,k,rise(u),s,.042,.032);l.dot(k,rise(u),s,.081);
    if(j%8===0)a.block('#46618a',k,.45,s,.5,1.17,.42)
   }
  }
  a.seal();l.seal(fold(p,x,bend(x)-5,7,{at:x-24,yaw:1.21,y:-.195,kind:'arch'}))
 }
 c.seal(false)
}
// Low tracking angles reveal the far edge. Layer cut ridges well beyond the
// mapped buildings, leaving the sight lines through the campus and river open.
function treeLine(){
 const rnd=createPrng(1772);
 for(const [left,right,z0] of [[-68,204,-43],[182,410,-66],[391,711,-93],[677,855,-49]]){
  for(let x=left;x<right;x+=29){
   const g=zone(group(scene,x,-.24,z0),x,119),c=new Cut(g);
   for(let j=0;j<3;j++){
    const z=-j*6.4,points=[[-.08,0]],shade=['#244d69','#605397','#bb82b1'][j];
    const H=t=>4.55+3.31*j+1.82*sin(.17*t+j)+2.03*cos(.096*t-2.2*j)+1.61*Math.abs(sin(.29*t));
    for(let k=0;k<=27;k++)points.push([k*29/27,H(x+k*29/27)]);
    points.push([29.02,0]);
    c.die(shade,0,0,z,points,.1);
    if(j===2)continue;
    hill(c,15,.08,z+.139,38,7+j*3+2*cos(x*.75),Math.floor(x*.223)+3*j,true);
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
 ground();valley();treeLine();
 for(let i=-19;i<20;i+=rand.range(1.4,3.3))pine(i,-rand.range(12,17),rand.range(3.7,7.7),rand()>.64,-.17,i<15);
 for(let [x,z,h] of [[-9.7,-6,7.5],[-8.04,-5.33,5.61],[-6.97,-3.95,3.29],[-3.8,-11.5,4.6],[2.5,-9.4,3.7],[5.9,-7.7,4.7],[7.66,-5,5.24],[9.44,-7.53,6.8],[13.8,-4,4.2],[19.2,-6,6.2]])pine(x,z,h,true,-.16,x<10);
 for(const [e,n] of [[199,350],[227,351],[368,359],[431,393],[478,482],[496,530],[518,569],[412,681],[437,677],[473,623],[608,564],[637,570],[648,620],[643,699],[679,789],[686,810],[738,791],[818,856],[857,872]])pine(...ua(e,n),rand.range(2.6,5.4),true);
 for(const [e,n] of [[7511,4742],[7550,4750],[7535,4778],[7713,4782],[7668,4789],[7888,4580],[8180,4480],[8230,4485]])pine(...gb(e,n),rand.range(2.2,4.7),true);
 for(const [e,n] of [[63,3490],[99,3470],[114,3491],[112,3457],[218,3512],[225,3486],[265,3459]])pine(...sq(e,n),rand.range(2.83,5.1),true);
 for(const [a,b] of [[205,407],[519,538],[575,622],[697,732],[766,834]]){
  for(let x=a;x<b;x+=rand.range(1.88,3.5)){
   const z=rail(x).z;
   if((x<791||x>824)&&!(x>289&&x<301))pine(x,z-rand.range(x<407?4:10,x<407?8:19),rand.range(2.12,6.51),rand()>.66);
   if(x<790)pine(x,z+rand.range(8,17),rand.range(1.5,4.2),rand()>.76);
   const p=zone(group(scene,x,-.196,z),x,43);
   if(x>205&&x<406)drift(p,0,0,rand.range(13,17),rand.range(8,11),rand.range(1.7,4.3),true);
   else if(x>575)drift(p,0,0,-18-rand()*7,rand.range(11,20),rand.range(1.7,5.4))
  }
 }
 for(const [a,b,z,h] of [[46,190,-2,3],[410,519,-59,5],[519,539,-61,5],[574,697,-61,6],[794,835,-26,6]]){
  for(let x=a;x<b;x+=rand.range(2.4,4.4)){
   const Z=a===46?rail(x).z-29-rand()*5:z-rand()*7;
   if(a===46&&x<158)continue;
   pine(x,Z,rand.range(2.1,h),rand()>.81);
   const g=zone(group(scene,x,-.19,Z-5),x,58);
   drift(g,0,0,0,13,rand.range(3.1,6.8))
  }
 }
 // A nearer belt of evergreens breaks up the fields at the campus edge.
 for(const [x,z] of [[17,-6],[22,-8],[26,-11],[31,-8],[34,-6],[42,-11],[50,-5],[56,-4],[67,-3],[99,-11],[106,-14],[125,-12],[135,-10],[698,-43],[709,-40],[734,-32],[749,-35]]){
  const edge=zone(group(scene,x,-.19,z),x,64);drift(edge,0,0,-2.35,11.7,rand.range(1.1,2.7));
  for(const offset of [-1.22,1.17])pine(x+offset,z+rand.range(-1,1),rand.range(2.64,5.87),rand()>.86,-.19,true)
 }
 for(let i of [-6.98,6.92,11,18,39,66,82,93,111,136,151,172,202,227,244,268,287,308,328,351,380,402,418,465,478,515,533,579,598,611,630,657,682,698,714,729,740,755,770,782,794,804,820]){
  const {z,yaw}=rail(i);lamp(i-2.66*sin(yaw),z-2.66*cos(yaw))
 }
 for(let x=-11;x<lastX+6;x+=rand.range(1.57,3.44)){
  if(x>bridge-1&&x<bridge+33)continue;
  const {z,yaw}=rail(x),a=zone(group(scene,x,-.19,z),x,33);a.rotation.y=yaw;
  // Keep the sightline above the outfall railing clear at the stop.
  const verge=[rand.range(1.96,2.98),rand.range(1.82,3.6),rand.range(.16,.47)];
  if(x<414||x>452)drift(a,0,0,...verge);
  drift(a,0,0,-rand.range(2.36,2.85),rand.range(1.9,4.48),rand.range(.26,.79));
  if(rand()>.56)grass(a,0,0,-2.52,x>410&&x<520);
 }
 for(let [x,z] of [[-4.72,5.22],[4.95,4.65],[-2.3,5.9],[.7,5.78],[2.5,6.46]]){const a=zone(group(scene,x,-.21,z),x);drift(a,0,0,0,4.96,.33,true);if(Math.abs(x)>4)grass(a,0,0,0,false)}
}
export {track,drift,grass}
