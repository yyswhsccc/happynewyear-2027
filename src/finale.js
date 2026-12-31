// Quiet paper-gold fireworks, using the closed-form drag trajectory in 06-comet-ribbon-firework.
import {T,PI,scene,put,createPrng} from './paper.js';
export function finale(){
 const particles=400,positions=new Float32Array(particles*3),colours=new Float32Array(positions.length),r=createPrng(20270101);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(positions,3));g.setAttribute('color',new T.BufferAttribute(colours,3));
 const m=put(scene,new T.Points(g,new T.PointsMaterial({size:.085,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending})),187,6.1,-5.8);
 m.frustumCulled=false;
 const sparks=Array.from({length:particles},(_,i)=>{
  let a=r()*PI*2,v=2.2+r()*4.6,group=i%4;
  return {group,x:Math.cos(a)*v,y:Math.sin(a)*v,z:r()-.5,k:1.74+r(),lag:r()*.11}
 });
 return t=>{
  m.visible=t>=0;if(!m.visible)return;
  sparks.forEach(({group:j,x,y,z,k,lag},i)=>{
   const dt=Math.max(0,t-j*1.33-lag)%6.12,disp=(1-Math.exp(-k*dt))/k;
   const power=Math.max(0,1-dt/2.67)**1.6*(.68+.32*Math.sin(13*t+6*x))*Math.min(1,dt*31);
   g.attributes.position.setXYZ(i,[-5.83,5.71,-4.89,3.767][j]+x*disp,[.14,1.074,1.732,-.027][j]+y*disp-2.14/k*(dt-disp),z*disp);
   g.attributes.color.setXYZ(i,power*4.5,power*(i%3?2.26:.716),power*(i%2?.568:.296))
  });g.attributes.position.needsUpdate=g.attributes.color.needsUpdate=true
 }
}
