// Keep the ride on its own clock. Sampling a route twice gives the same
// bank, wake and performance, even across a seek or while scrubbing backwards.
import {T,group,put,scene,camera,spill,createPrng,lens} from '../paper.js';
import {windSway} from '../../lib/paper-motion.js';
import {ease} from '../route.js';
import {craft,files} from './riders.js';
import {epoch,purple,rose,festival,home,roof,touch} from './paths.js';
export {files};
const {sin,cos,exp,max,atan2}=Math;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const V=T.Vector3;
function dust(id,h){
 const rand=createPrng(532+id),count=id===1?58:32;
 const geometry=new T.BufferGeometry(),position=new T.BufferAttribute(new Float32Array(count*3),3),light=new T.BufferAttribute(new Float32Array(count),1);
 const tint=[],spec=[];
 for(let i=0;i<count;i++){
  spec.push([rand(),rand()-.5,rand()-.5,rand()-.5,rand()]);
  tint.push(...new T.Color(['#ffcb61','#ff7baa','#8aefff','#ffc983','#d395ff'][i%5]).toArray());
 }
 geometry.setAttribute('position',position);geometry.setAttribute('light',light);geometry.setAttribute('tint',new T.Float32BufferAttribute(tint,3));
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{px:{value:0}},vertexShader:`attribute float light;attribute vec3 tint;
  uniform float px;varying vec3 v;void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    v=tint*light;gl_Position=projectionMatrix*p;
    gl_PointSize=clamp(px*(.13+.21*light)*projectionMatrix[1][1]/max(-p.z,1.),1.,px*.018);
  }`,fragmentShader:`varying vec3 v;void main(){
   vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);
   gl_FragColor=vec4(v,(.28*exp(-4.*r)+1.1*exp(-21.*r))*(1.-smoothstep(.75,1.,r)));
  }`});
 const cloud=put(scene,new T.Points(geometry,mat)),p=new V();
 cloud.frustumCulled=false;cloud.renderOrder=5;cloud.visible=false;
 return (track,t,px)=>{
  cloud.visible=!!track&&!reduced&&t<track.stop+1.05;if(!cloud.visible)return;
  mat.uniforms.px.value=px;
  for(let i=0;i<count;i++){
   const [phase,x,y,z,r]=spec[i],age=(phase+t*(.89+.28*r))%1,then=t-age*1.15;
   track.at(then,p);
   position.setXYZ(i,p.x+h*((i%2?1:-1)*.16+x*(.08+.26*age)),p.y-(track===home?0:h*.5)+h*(.04-.23*age+y*.24*age),p.z+z*age*h*.28);
   const power=ease(track.start,track.start+.4,then)*(1-ease(track.stop-.83,track.stop,then));
   light.setX(i,power*(1-age)**1.5*(.65+1.5*r)*(.8+.24*sin(16*t+phase*38)));
  }
  position.needsUpdate=true;light.needsUpdate=true;
 };
}
function cast(id,track,h){
 const {root,act}=craft(id,h),pivot=group(scene),trail=dust(id,h);
 pivot.add(root);root.position.y=-h*.5;pivot.visible=false;
 const at=new V(),velocity=new V(),before=new V(),right=new V();
 const rate=[2.57,2.15,3.8][id],bob=[.42,.34,.55][id],roll=[.067,.11,.128][id];
 return (time,returning,px)=>{
  const landing=id===0&&returning>=0,curve=landing?home:track,t=landing?returning:time;
  pivot.visible=t>=curve.start&&(landing||t<curve.stop);
  trail(pivot.visible?curve:null,t,px);
  if(!pivot.visible)return;
  const air=landing?1-ease(touch-.81,touch,t):1;
  const u=landing?max(0,t-touch):0,contact=landing?sin(17*u)*exp(-5.8*u):0;
  const w=reduced?0:1,q=t*rate+.6*id,hello=id===1?ease(70.95,71.44,t)*(1-ease(72.46,72.91,t)):0;
  curve.at(t,at);curve.at(t+.075,velocity).sub(curve.at(t-.075,before)).divideScalar(.15);
  const sway=windSway(t,at.x,at.z,{amp:8,hz:.48+id*.1});
  const side=velocity.dot(right.setFromMatrixColumn(camera.matrixWorld,0));
  const lean=-.15*Math.tanh(side/16)+roll*sin(q)+sway;
  const bank=(air*lean+.059*contact)*w;
  const pitch=air*(.047*cos(q*.74)-.118*Math.tanh(velocity.y/12)+.11*hello*sin(7.9*t))-.047*contact;
  // Banking and the pitch of the body lag the turns of the stem tips.
  pivot.rotation.set(w*pitch,atan2(camera.position.x-at.x,camera.position.z-at.z)+air*.16*Math.tanh(side/12),bank,'YXZ');
  pivot.position.copy(at);
  pivot.position.y+=w*air*bob*(sin(q)+.33*cos(q*1.72));
  if(landing)pivot.position.y+=h*.5+.38*max(0,contact);
  act(reduced?0:t,hello,w*contact,bank);
 };
}
export function visitors(){
 const castList=[cast(0,purple,7.5),cast(2,rose,5.45),cast(1,festival,8.92)];
 // A soft contact on the right snow ridge. The warm pool and the
 // shadow both tighten over the last foot; the body stays without a halo.
 const warm=spill(scene,roof[0],roof[1]+.12,roof[2]+.48,10,2.25,.4,'#ffab44');
 const shadow=spill(scene,roof[0],roof[1]-.33,roof[2],8.3,3.4,.6,'#27204c',true);
 shadow.material.blending=T.NormalBlending;
 return (t,back,px)=>{
  const time=t-epoch;
  for(const perform of castList)perform(time,back,px);
  const down=ease(touch-1.5,touch,back);
  shadow.visible=warm.visible=down>.001;
  if(warm.visible){
   shadow.material.opacity=.86*down;warm.material.opacity=down*(.49+.041*cos(back*3.8));
   warm.scale.x=13-3.7*down;
  }
  const near=ease(69.95,71.37,time)*(1-ease(72.87,74.69,time));
  if(near>0){
   // Keep the entire crown sharp as it crosses, with the castle a little softer.
   lens.focus.lerp(camera.position,near*.58);
   lens.o.focusBand+=.06*near;lens.o.depthWeight+=.37*near;
  }
  return near;
 };
}
