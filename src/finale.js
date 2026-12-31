// A cut-paper terminus and a finite display with air drag, gravity and ember trails.
import {T,PI,scene,put,createPrng,Cut,group,Garland,fold,snow,gold,red,dark,spill} from './paper.js';
import {wreath} from './express.js';
import {lastX} from './route.js';
const {sin,cos}=Math,cream='#ffe1aa',slate='#123857',holly='#0b5449',brick='#a33737';
function station(){
 const p=group(),c=new Cut(p),l=new Garland(p);
 c.block('#634351',0,.18,2,19,.46,4.4);
 c.block(snow,0,.453,2,19.2,.112,4.52);
 c.block(cream,0,.411,4.31,19.24,.16,.093);
 // Arched waiting-room windows and a deep glass platform canopy.
 for(let j=-4;j<=4;j++){
  const x=1.91*j;
  c.block(j%2?brick:'#922d34',x,2.51,-1,1.93,4.54,2);
  for(const [z,r,col] of [[.06,.83,cream],[.15,.71,slate],[.21,.63,'#ffb745']]){
   c.disk(col,x,3,z,r,.12);
   c.block(col,x,1.8,z,r*2,2.41,.12)
  }
  c.block(holly,x,2.17,.31,.067,3.092,.044);
  for(const y of [1.41,2.82,3])c.block(holly,x,y,.32,1.4,.069,.062);
  for(let i=0;i<7;i++)c.line(holly,x,3,x+.676*cos(i*PI/6),3+.676*sin(i*PI/6),.32,.036);
  spill(p,x,2.36,.44,1.93,2.96,.52);
  if(j%2===0){
   c.block(holly,x,2.47,3.09,.15,4,.15);
   for(let s of [-1,1])c.line(holly,x,3.2,x+s*.97,4.21,3.1,.103,.1);
   for(let y of [.65,1,3.21,4])c.block(cream,x,y,3.09,.21,.117,.21)
  }
 }
 for(const [y,w,d,col] of [[4.22,18.4,5.95,holly],[4.39,18.7,6.2,slate],[4.55,18.87,6.3,snow]])c.block(col,0,y,.74,w,.187,d);
 for(let s of [-1,1]){
  c.block(slate,0,5.43,-1+s*1.06,17.7,.23,2.96,s*.69);
  c.block(snow,0,5.61,-1+s*1.06,17.83,.13,3.06,s*.69)
 }
 for(let x=-9;x<9;x+=.25)c.disk(x%1===0?gold:cream,x,4.13,3.74,.182,.15,12);
 l.row(-9.16,9.16,4.19,3.9,84,.39,10,.075);
 // Clock at midnight. No lettering on this last platform.
 const x=3.86;
 c.block(brick,x,4.41,.2,3.66,8.82,4.27);
 for(let s of [-1,1]){
  c.block(cream,x+s*1.668,6.57,2.37,.197,4.16,.23);
  c.line(cream,x,10.23,x+2.14*s,8.38,2.48,.25,.32);
  c.line(snow,x,10.45,x+2.19*s,8.5,2.44,.16,.48);
  for(let j=0;j<16;j++)l.dot(x+s*j*.137,10.23-j*.118,2.75,.066,'#ffb548')
 }
 c.die(brick,x,8.43,.19,[[-2,0],[2,0],[0,1.85]],4.38);
 for(const [r,z,col] of [[1.51,2.38,slate],[1.39,2.5,gold],[1.3,2.57,dark],[1.22,2.64,cream]])c.disk(col,x,7.26,z,r,.148);
 for(let j=0;j<12;j++){
  const a=j*PI/6;
  c.line(brick,x+.957*sin(a),7.26+.957*cos(a),x+1.139*sin(a),7.26+1.139*cos(a),2.758,.077);
  l.dot(x+1.36*sin(a),7.26+1.36*cos(a),2.73,.049)
 }
 c.line(slate,x,7.26,x-.047,8.272,2.81,.097);c.line(slate,x,7.26,x+.064,8,2.82,.131);
 c.disk(brick,x,7.26,2.9,.116);c.star(gold,x,10.61,2.43,.44);l.dot(x,10.63,2.62,.18);
 wreath(c,x,5.046,2.71,.534);
 c.seal();l.seal(fold(p,lastX,-6.32,11,{at:lastX-24,y:-.18,kind:'town'}));
 const end=group(),d=new Cut(end),lights=new Garland(end);
 // The rails end against a striped buffer beam, beside the parcels.
 for(const s of [-1,1]){
  d.block(slate,0,.74,.755*s,.26,1.42,.26);
  d.block(red,.43,.59,s*.76,1.35,.19,.21,0,0,-.869);
  d.disk('#dc313d',0,1.52,s*.77,.16,.23);
  lights.dot(0,1.53,s*.83,.128,'#ff4331')
 }
 d.block(red,0,1,0,.34,.44,2.5);
 for(let j=0;j<5;j++)d.block(cream,-.19,1,j*.49-.98,.04,.447,.21,-.41);
 for(const [x,z,w,h,col] of [[1.14,.64,.88,.87,holly],[1.95,1,.73,.62,brick],[1.68,-.12,1.13,1.39,'#bb3443'],[2.66,.022,.66,.87,'#308d84']]){
  d.block(col,x,h/2,z,w,h,w);d.block(gold,x,h/2,z,w*.155,h+.04,w+.041);d.block(gold,x,h*.74,z,w+.02,.09,w+.02);
  for(const s of [-1,1])d.rim(cream,x+s*.113,h+.103,z,.134,.046)
 }
 d.seal();lights.seal(fold(end,lastX+6.28,0,2,{at:lastX-14,y:-.155,kind:'town'}))
}
export function finale(){
 station();
 const bursts=[[-7,9.4,0],[8.1,10.84,1],[-1.4,10.96,2],[-9,8.5,3],[8,9.6,0],[-4,10.9,1],[1.7,10.3,2]];
 const palette=[[5,2.7,.71],[4.8,.84,1.41],[1.08,3.48,4.73],[3.9,1.48,4.3]];
 const r=createPrng(20270101),tails=8,burstCount=bursts.length*156,particles=burstCount*tails;
 const g=new T.BufferGeometry();
 for(const name of ['position','color'])g.setAttribute(name,new T.BufferAttribute(new Float32Array(particles*3),3));
 const m=put(scene,new T.Points(g,new T.PointsMaterial({size:.19,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending})),lastX-.24,0,-2.83);
 m.frustumCulled=false;m.renderOrder=7;
 const sparks=Array.from({length:burstCount},(_,i)=>{
  const a=r()*PI*2,v=3.9+r()*4.2,z=r()*2-1,s=Math.sqrt(1-z*z);
  return {j:i%bursts.length,x:cos(a)*v*s,y:sin(a)*v*s,z:z*v,k:1.14+r()*.71,lag:r()*.073}
 });
 return t=>{
  m.visible=t>=0&&t<9.06;if(!m.visible)return;
  sparks.forEach(({j,x,y,z,k,lag},i)=>{
   const [X,Y,hue]=bursts[j],[red,green,blue]=palette[i%7?hue:0];
   for(let n=0;n<tails;n++){
    const id=i*tails+n,dt=Math.max(0,t-.15-j*1.09-lag-n*.029),disp=(1-Math.exp(-k*dt))/k;
    const power=5.8*(1-n/tails)**1.6*Math.max(0,1-dt/2.11)**1.47*(.8+.2*sin(19*t+6*x))*Math.min(1,dt*34);
    g.attributes.position.setXYZ(id,X+x*disp,Y+y*disp-3.8/k*(dt-disp),z*disp);
    g.attributes.color.setXYZ(id,power*red,power*green,power*blue)
   }
  });g.attributes.position.needsUpdate=g.attributes.color.needsUpdate=true
 }
}
