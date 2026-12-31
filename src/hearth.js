// The Heart Dragon on Butterdome. Local coordinates are fixed to the measured
// front edge of the roof. All time values are travel seconds, including seeks.
import {T,group,put,Cut,scene,spill,createPrng,pieceNamed,glow,small} from './paper.js';
import {ua,ease} from './route.js';
import {atlas} from './portraits.js';
import {plume} from './express.js';
import {plush,sheet} from './plush.js';
const {sin,cos,PI}=Math;
const flare=['#ff363e','#ffc433','#3affce','#6f88ff','#ff70c9','#ff9926'];
const knot=(a,b,c,d,t)=>ease(a,b,t)-ease(c,d,t);
const local=new T.Vector3();
function wings(k){
 const wing=group();
 for(const s of [-1,1]){
  const half=group(wing);
  const c=new Cut(half),col=flare[k%6],hot=flare[(k+1)%6];
  const border=[[0,.03],[.66,.53],[1,.57],[1.07,.49],[.94,.16],[.76,-.069],[.803,-.293],[.639,-.51],[.34,-.44],[.06,-.18]];
  c.die('#521544',0,0,0,border,.05);
  c.die(col,0,0,.032,border.map(([x,y])=>[x*.92,y*.89]),.042);
  for(const y of [-.26,.041,.29]){
   c.die(hot,.074,.015,.07,[[0,0],[.481,y-.091],[.635,y],[.471,y+.091]],.019)
  }
  for(const [x,y] of [[.953,.467],[.893,.326],[.639,-.349]])c.disk('#fff4c3',x,y,.047,.053,.032,8);
  c.seal(false);half.scale.x=s
 }
 const c=new Cut(wing);
 c.drum('#4a2239',0,-.028,.06,.045,.52,.068);
 for(const s of [-1,1])c.line('#5d2b4b',0,.221,s*.154,.393,.08,.032);
 c.seal(false);
 return wing
}
export function hearth(){
 const [x,z]=ua(301,342);
 const dome=pieceNamed('butterdome'),place=group(null,x,4.992,z);place.rotation.y=ua.yaw;
 // Ride the hinge of the roof, so the two rise and lie down as one piece.
 const seat=dome.f.group;seat.updateWorldMatrix(true,false);place.updateMatrix();
 place.matrix.premultiply(seat.matrixWorld.clone().invert());place.matrix.decompose(place.position,place.quaternion,place.scale);
 dome.f.pivot.add(place);
 const body=group(place,-1.31,0,-3.3);
 const breath=atlas('./breath.webp',4);
 // A stuffed body with real volume and a long pile. Its tail sweeps by itself.
 const drawing=plush(body,'./love.webp',8.057,{cells:sheet(4,2),n:66,tuck:3.4,swell:1.0,cap:.27,fur:.034,layers:small?8:18,density:19,self:.2,life:[1.25,.3,.33,.3]});
 drawing.position.y=-.985;
 const shade=put(body,new T.Mesh(new T.PlaneGeometry(11.5,4.16),new T.MeshBasicMaterial({map:glow,color:'#421536',opacity:.92,transparent:true,depthWrite:false})),0,.018,0);
 shade.rotation.x=-PI/2;
 const inner=spill(body,0,1.32,.18,4.38,3.62,.8,'#ff5b00');
 const core=spill(body,0,1.32,.2,2.43,1.83,.8,'#ffc335');
 const throat=put(body,new T.PointLight('#ff7823',0,9),2,2,1.35);
 const nose=group(body),smoke=plume(nose,0,0,0,.41);
 const tip=spill(body,-4.56,.9,.3,1.4,1.35,.3,'#ff2e63');
 const jet=Array.from({length:11},(_,i)=>{
  const f=breath(body,2.84,2.25,1.22);f.castShadow=false;
  f.userData.cell([0,1,1,2,1,3,1,2,0,1,3][i]);return f
 });
 const r=createPrng(712), swarm=group(scene),people=[];
 const designs=Array.from({length:6},(_,i)=>wings(i));
 for(let i=0;i<36;i++){
  const p=group(swarm),spark=breath(p,2.18,1.7,1.21);spark.castShadow=false;
  const flame=spill(p,0,0,0,2.57,2.4,.65,'#ffa125');
  const model=designs[i%6].clone();p.add(model);
  const target=new T.Vector3(),from=new T.Vector3(),u=r(),height=r.range(1.82,5.93),vx=r.range(-10.4,6.7),vz=r.range(-4,5);
  people.push({p,model,spark,flame,from,target,height,vx,vz,start:12.12+.46*u,size:r.range(.32,.684),phase:r()*6.28})
 }
 return (t,clock,engine,v)=>{
  place.visible=t<dome.down+2.5;swarm.visible=t>12.08&&t<23;
  if(!place.visible&&!swarm.visible)return;
  const beat=Math.floor(t*12)/12,idle=Math.floor(clock*12)/12;
  const cell=[9.58,10.13,10.92,11.42,11.98,12.91,13.33,14.32,14.76,15.12].filter(v=>beat>=v).length;
  const key=[0,1,2,3,4,5,4,6,2,1,7][cell];
  // Once the visitors have gone it naps lightly: a peek at the train, a look round,
  // a yawn, and down again. It keeps living for as long as the roof is in sight.
  const nap=[0,0,0,1,2,2,2,1,0,0,7,7,1,2,3,3,2,1,0,0,0,1,2,6,4,6,2,1,7,7];
  drawing.userData.cell(t<16.2?key:nap[Math.floor(clock/.62)%nap.length]);
  const sleep=1-knot(9.5,10.4,14,15.3,t);
  // Gentle expansion around the planted paws, with the little tail beating
  // time on a second, offset rhythm.
  const puff=.036*sin(idle*3.47)*sleep+.043*knot(10.1,11.73,11.8,12.23,t);
  body.scale.y=1+puff;
  // Turn the shoulders after the camera as the line bends away, never edge on.
  const away=Math.atan2(sin(v.yaw-ua.yaw),cos(v.yaw-ua.yaw));
  body.rotation.y=.096+.03*sin(idle*1.9)*sleep+1.15*Math.tanh(away*.86);
  tip.material.opacity=.25+.18*sin(beat*4.75);
  const heat=knot(10.49,11.54,12.71,13.42,t),rush=ease(11.3,12.16,t);
  const X=-.33+3.33*rush,Y=1.32+2.355*rush;
  for(const [lamp,f] of [[inner,1.39],[core,1.59]]){
   lamp.position.set(X,Y,.224);lamp.material.opacity=heat*f*(1+.22*sin(t*18))
  }
  for(const [i,f] of jet.entries()){
   const u=(i/11+(t-12.05)*1.42+11)%1;
   f.visible=t>12.03&&t<13.21&&u<(t-12.03)*1.67&&u>(t-12.88)*3;
   f.position.set(3.48+3.72*u,4.15+1.92*u+.37*u*sin(i*39+t*10),.55+i*.053);
   f.rotation.z=-.46+.17*sin(16*t+i)
  }
  throat.intensity=heat*16;throat.position.set(X,Y,1.31);
  nose.position.set(4.05,1.14+1.46*ease(9.8,11.16,t)-1.46*ease(13.54,15,t),.47);
  nose.visible=t<11.68||t>13.57;
  smoke(clock,-.52,.18,1.01);
  if(!swarm.visible)return;
  body.updateWorldMatrix(true,false);
  for(const [i,b] of people.entries()){
   const {p,spark,model,flame,phase,height,vx,vz,from,target,start,size}=b;
   const age=t-start,rider=i<2,follow=i<10,life=(rider?8.2:follow?5.38:3.03)+.106*phase;
   p.visible=age>=0&&age<life;if(!p.visible)continue;
   const f=ease(.34,1.52,age),w=ease(1.06,2.36,age),scatter=ease(.38,2.09,age);
   from.set(3.74,4.1,.31).applyMatrix4(body.matrixWorld);
   // All embers originate inside the open mouth. Keep the stream narrow
   // until the folded paper has opened out.
   const a=Math.min(1,age/.98);
   p.position.copy(from).add(local.set(2.91*a+vx*scatter,1.62*a+(height-3)*scatter+.37*sin(phase+age*5)*f,1.49*a+vz*scatter).applyAxisAngle(up,ua.yaw));
   if(follow){
    const seated=rider?knot(2.22,3.22,5.11+i*.54,6.21+i*.42,age):0;
    const perch=i===0?engine.coach:engine.loco;
    target.set(i===0?-4.11:.866,i===0?5.316:3.67,.41);
    perch.localToWorld(target);
    target.x+=(1-seated)*(vx+.63*sin(phase+age*2.91));
    target.y+=(1-seated)*(height+sin(phase+age*3.9))+.1;
    target.z+=(1-seated)*(vz+sin(age*3.4));
    p.position.lerp(target,w);
   }
   p.position.y+=10*ease(life-1.7,life,age);
   const step=Math.floor(8*ease(0,1.03,age));
   spark.visible=step<8;flame.visible=step<8;
   spark.userData.cell(Math.min(7,step));spark.rotation.z=-.54+phase*.143;
   flame.material.opacity=step<5?.45:.22;
   model.visible=!spark.visible;
   const flap=.79+.67*sin(beat*(15+phase)+phase);
   model.children[0].rotation.y=-flap;model.children[1].rotation.y=flap;
   model.rotation.set(-.14+.34*sin(phase+age*4),-.48+.37*sin(phase+age*2),.47*sin(beat*3+phase));
   model.scale.setScalar((rider?.54:size)*(1-ease(life-.51,life,age)));
  }
 }
}
const up=new T.Vector3(0,1,0);
