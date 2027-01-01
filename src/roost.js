// Small dragons are attached to actual folded roof ridges. Give each its
// own phase and palette, from the first terrace to the terminus.
import {scene,group,zone,spill} from './paper.js';
import {rooftops} from './neighbourhood.js';
import {plush,sheet} from './plush.js';
import {ease,cut,moved} from './route.js';
const {sin,cos}=Math;
export function roosts(){
 const cast=[];
 for(const [j,x] of [16.5,183.5,330,356,392,706-cut,638-cut,660-cut,767.5-cut,833.5-cut].entries()){
  const roof=rooftops.find(h=>h.x===x);if(!roof)continue;
  const {yaw,z,ground,type:k,piece}=roof;
  const high=(k%4===3||k===5?5.25:3.49)+[1.9,2.6,1.36,1.82][k%4];
  const root=zone(group(scene,x-1.665*sin(yaw),ground+high+.16,z-1.665*cos(yaw)),x,60,true);
  const peek=j%2===0,actor=peek?
   plush(root,'./face.webp',3.06,{cells:sheet(2,2),n:40,tuck:1.2,swell:.86,cap:.25,fur:.014,layers:5,density:13,self:.3}):
   plush(root,'./nap.webp',4.28,{cells:sheet(4,2),n:44,tuck:1.4,swell:.95,cap:.26,fur:.016,layers:6,density:13,self:.3,life:[1.1,.3,.3,.3]});
  actor.userData.tint(['#cffffc','#fff9df','#ffbbe3','#b2e3ff','#ffec96'][j%5]);
  actor.scale.x*=j%3?-1:1;
  const spark=spill(root,j%3?-1.65:1.65,1.67,.17,1.53,1.53,.5,['#48fffa','#ffae28','#ed559c'][j%3]);
  root.rotation.y=yaw;
  cast.push({root,actor,x:moved(x,z)?.[0]??x,peek,j,spark,land:piece.up,leave:Math.min(9999,piece.down)})
 }
 return (v,t,clock)=>{
  for(const {root,actor,x,peek,j,spark,land,leave} of cast){
   if(!root.visible)continue;
   const age=t-land,r=ease(.77,1.41,age)*(1-ease(leave-.34,leave+.04,t)),q=clock*(1+.063*j)+j*2;
   const see=1-ease(3,12,Math.abs(v.x-x));
   root.scale.setScalar(Math.max(.001,r));root.visible=r>0;
   const k=peek?(sin(q*3.3)>.93?3:see>.4?1:sin(q)>.22?0:2):Math.round(7*see);
   actor.userData.cell(k);
   actor.position.y=(peek?-1.53:-2.14)+(peek?.62+.6*see+.17*cos(q*2):1.79+.059*sin(q*3));
   actor.rotation.z=peek?.19*sin(q*2.32):.024*cos(q);
   spark.position.y=actor.position.y+.24+.27*cos(3*q);spark.material.opacity=see*(.53+.44*sin(q*5))
  }
 }
}
