import {T,PI,group,put,print,rect,Cut,Garland,spill,snow,blue,dark,gold,red,fir,rand,tex,scene,paper,P2,fold,zone,createPrng} from './paper.js';
import {crossCard} from '../lib/paperkit-3d.js';
import {bank,wreath,plume} from './express.js';
import {passTimeForX,ease} from './route.js';
const {sin,cos}=Math;
function skyline(){
 const sky=tex(768,768,(g,w,h)=>{
  const grad=g.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#091633');grad.addColorStop(.34,'#122551');grad.addColorStop(.62,'#344883');grad.addColorStop(1,'#ae96b0');g.fillStyle=grad;g.fillRect(0,0,w,h);
  g.globalAlpha=.17;g.drawImage(paper.sheet,0,0,w,h)
 });scene.background=sky;
 // Each block has its own fold line, two glazed elevations, a scored roof, and a setback.
 // Three different setbacks expose side streets and moving roof silhouettes between the nearer buildings.
 const r=createPrng(6571);
 for(let n=0;n<3;n++){
  const count=[39,31,26][n],spacing=[6.62,8.545,10.278][n];
  for(let j=0;j<count;j++){
   const x=-39+spacing*j+n*3.42+r.range(-.51,.51),z=-19.35-n*9-r.range(0,2.9);
   const p=group(),c=new Cut(p),l=new Garland(p);
   const gap=(x>51&&x<90||x>143&&x<177),H=gap?[.33,.59,1][n]:1;
   const h=(r.range(3.8,7.67)+n*3.645)*H*((x>8&&x<133)?1.11:.85),w=(spacing-r.range(1.113,2.29)),d=r.range(3.137,5.396);
   const ink=r.pick(['#684652','#69414c','#7c514b','#485776','#4c5868','#4c3b5c','#38405a','#704b4e']);
   if(gap&&n===0)continue;
   c.block(ink,0,h/2,-d*.5,w,h,d);
   const bands=r.int(0,3),floor=Math.max(2,Math.round(h/1.218));
   for(const dir of [0,1]){
    const side=group(p,dir*w*.5,0,-dir*d*.5);side.rotation.y=dir*PI*.5;
    const b=new Cut(side),a=dir?d:w,cols=Math.max(2,Math.round(a/.898));
    const glow=new Garland(side);
    for(let k=0;k<floor;k++){
     const y=(k+.51)*h/floor;
     if(k%2===0||bands===1)b.block('#938389',0,k*h/floor+.02,.046,a+.094,.086,.139);
     b.block('#182841',0,y,.058,a*.9,h/floor*.512,.101);
     for(let i=0;i<cols;i++){
      const u=(i-(cols-1)/2)*a*.9/cols,lit=r();
      if(lit>.498){
       const colour=lit>.67?'#ffac55':'#aecbe7';
       b.block(colour,u,y,.117,a*.585/cols,h/floor*.399,.044);
       if(lit>.718)glow.dot(u,y,.168,.077,colour)
      }
     }
    }
    for(let k=0;k<=cols;k++){
     const u=(k-cols*.5)*a*.9/cols;
     b.block(bands===2?'#918381':ink,u,h/2,.127,.138,h,.163);
     if(bands===3)b.block(snow,u,h+.086,.121,.165,.182,.198)
    }
    b.seal(false);glow.seal(x>16?passTimeForX(x-18-n*3)+.68:-2)
   }
   const v=r.range(.39,1.192);
   c.block('#b7c8e4',0,h+.041,-d*.5,w+.237,.207,d+.273);
   c.block('#405074',w*.061,h+.134+v*.5,-d*.5,w*.623,v,d*.674);
   c.block(snow,w*.061,h+.174+v,-d*.5,w*.661,.147,d*.726);
   if(bands===1||bands===2){
    for(let i=0;i<3;i++){c.block(ink,w*.188-i*.57,h+v+.458,-d*.58,.353,.774,.439);c.block(snow,w*.188-i*.57,h+v+.89,-d*.58,.418,.162,.51)}
   }else if(h>13){
    c.drum('#82859f',0,h+v+1.69,-d/2,.203,3.14,.016,0,0,7);l.dot(0,h+v+3.28,-d/2,.079,'#ff623b')
   }
   c.seal(false);
   const start=fold(p,x,z,h,{at:x>16?x-18-n*3:-1,y:-.184,yaw:r.range(-.387,.371),pace:2.45,kind:'city'});
   l.seal(start); 
  }
 }
}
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
function ground(){
 for(let x=-22;x<220;x+=8){
  if(x>=58&&x<90)continue;
  const base=zone(group(scene,x+4,0,0),x+4,37),c=new Cut(base);
  track(c,8,false);c.block('#746374',0,-.337,0,8,.18,2.18);

  const plant=x>=146&&x<178;
  if(plant)c.block('#87a4d6',0,-.39,.623,8,.38,3.267);
  else c.block('#87a4d6',0,-.391,9,8,.38,20);
  c.block('#94acda',0,-.35,-1.886,8,.304,1.785);
  c.block('#869bcf',0,-.358,-21.35,8,.318,37.22);
  for(let side of [-1,1]){
   for(let i=0;i<9;i++){
    const a=i-4,r=.41+rand()*.67;
    c.drum(i%2?snow:'#adcbf1',a,-.169,side*(1.34+rand()*.5),r,.092,r*.79,0,0,9)
   }
  }
  c.seal(false);
 }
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
 let at=fixed||x<9?-1:x-(z<-9?10:8.2);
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
 let at=fold(p,x,z,3.56,{y:-.166,at:x-8,kind:'lamp'});l.seal(at);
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
 for(let i=0;i<3;i++)c.die((fg?['#385486','#7698c7','#bacdea']:['#50699f','#879fc9','#b3cbef'])[i],x+i*w*.085,y,z+i*.19,P2.shape.mound(rand,{w:w*(1-.13*i),h:h*(1-i*.216),lobes:rand.int(3,5),depth:.073,n:24}),.066);
 c.seal(false)
}
export function landscape(){
 skyline();ground();
 for(let x=-21;x<218;x+=11){
  const g=zone(group(scene,x,0,-17.772),x,42);
  for(let i=0;i<3;i++)drift(g,i*3.9,-.21,-rand()*6,rand.range(10,19),rand.range(.986,2.628));
 }
 for(let i=-10;i<209;i+=rand.range(1.4,3.3)){
  if(i>55&&i<91)continue;
  pine(i,-rand.range(12.7,16.3)-(i>88&&i<115?5.45:i>19&&i<42?2.91:0),rand.range(3.7,7.7),rand()>.74,-.17,i<15)
 }
 for(let [x,z,h] of [[-9.7,-6,7.5],[-8.04,-5.33,5.61],[-6.97,-3.95,3.29],[-3.8,-11.5,4.6],[2.5,-9.4,3.7],[5.9,-7.7,4.7],[7.66,-5,5.24],[9.44,-7.53,6.8],[13.8,-4,4.2],[19.2,-6,6.2],[21,-4,3.61],[39.4,-4.65,3.996],[40,-6,4.95],[51.9,-4.23,4.6],[55.8,-5.62,7.2],[54.13,-8.83,6.2],[92.2,-4.57,6.9],[94.1,-6.81,3.2],[97.4,-5.97,2.9],[112.7,-5.51,4.21],[115.4,-6.4,3.91],[118,-6.7,6.77],[122.16,-4.5,3.98],[135,-5.2,4.1],[139,-6.01,6.2],[143.3,-7.8,4.3],[178.8,-5,5.89],[181.2,-6.3,4.7],[195,-3.7,5.7],[198,-6.6,7.8]])pine(x,z,h,true,-.16,x<10);
 for(let i of [-6.98,6.92,11,16.78,23.81,30.53,36.5,41.7,49.5,55,93.5,100,109.87,116,125,137.44,144,149,165,174,180.6,194.1])lamp(i,-2.37);
 for(let x=-11;x<210;x+=rand.range(1.19,3.04)){
  if(x>57&&x<91)continue;
  const a=zone(group(scene,x,-.19,0),x);
  const goldBar=x>145&&x<177;
  drift(a,0,0,goldBar?1.823:rand.range(1.73,3.32),rand.range(1.82,4.6),rand.range(.17,.46));
  drift(a,0,0,-rand.range(2.14,2.89),rand.range(1.9,4.48),rand.range(.51,1.05));
  if(goldBar||rand()>.48)grass(a,0,0,-2.52,goldBar);
  if(Math.abs(x)>7&&!goldBar){
   drift(a,0,0,rand.range(5.02,7),rand.range(3.15,6.1),rand.range(.6,1.36),true);
   if(rand()>.46)grass(a,0,0,4.28,goldBar)
  }
 }
 for(let [x,z] of [[-4.72,5.22],[4.95,4.65],[-2.3,5.9],[.7,5.78],[2.5,6.46]]){const a=zone(group(scene,x,-.21,z),x);drift(a,0,0,0,4.96,.33,true);if(Math.abs(x)>4)grass(a,0,0,0,false)}
 for(let i=12;i<201;i+=rand.range(3.7,6.57))if(i<54||i>92&&(i<144||i>179))pine(i,rand.range(8.91,11.74),rand.range(1.32,3.92),rand()>.59,-.18,true);
}
export {track,drift,grass}
