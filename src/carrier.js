// Articulated plush. Axes are forward, up, near. Each paw has one world target
// on the coach, while the backbone, wings and tail can bank around the grip.
import {T,put,group,tex,spill,createPrng,small,glow} from './paper.js';
import {ease,flight} from './route.js';
const {sin,cos,PI}=Math;
const wool=['#ff5987','#ff9653','#ffdc5e','#5be2b5','#74bfff','#cf88ff','#ff90bc'];
const up=new T.Vector3(0,1,0),tmp=new T.Vector3();
const snow='#fffbf6',sky='#82dbf9',sea='#8aafff';
export function carrier(coach){
 const root=group(coach),body=group(root),rand=createPrng(7990);
 const speck=tex(256,256,(c,w,h)=>{
  c.fillStyle='#efefff';c.fillRect(0,0,w,h);
  for(let i=0;i<41000;i++){
   const x=rand()*w,y=rand()*h;
   c.strokeStyle=rand()>.59?'#46537555':'#ffffffaa';c.beginPath();c.moveTo(x,y);c.lineTo(x+rand()*2-1,y+rand()*3);c.stroke()
  }
 });
 speck.wrapS=speck.wrapT=T.RepeatWrapping;speck.repeat.set(2,1);
 const sphere=new T.SphereGeometry(1,32,24),thread=new Map();
 function soft(p,c,x,y,z,w,h,d,pile=0,shine=.31){
  const k=c+':'+shine;
  if(!thread.has(k))thread.set(k,new T.MeshStandardMaterial({map:speck,bumpMap:speck,bumpScale:.034,color:c,emissive:c,emissiveIntensity:shine,roughness:.96}));
  const o=put(p,new T.Mesh(sphere,thread.get(k)),x,y,z);o.scale.set(w,h,d);o.castShadow=true;
  if(pile){
   const v=[],colors=[],clr=new T.Color(c);
   for(let i=0;i<pile*(small?.45:1);i++){
    const a=2*PI*rand(),b=rand()*2-1,l=Math.sqrt(1-b*b),r=1+rand()*.038,s=rand()*.46+.74;
    v.push(l*r*cos(a),b*r,l*r*sin(a));colors.push(s*clr.r,s*clr.g,s*clr.b)
   }
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
   put(o,new T.Points(g,new T.PointsMaterial({vertexColors:true,size:.108,opacity:.355,transparent:true,depthWrite:false})))
  }
  return o
 }
 const trunk=soft(body,sky,-1.43,0,0,4.13,1.42,1.56,12500);
 const neck=soft(body,'#90e1fc',1.77,-.03,0,1.84,1.14,1.17,1800);
 const head=group(body,2.83,-.12,0);
 soft(head,'#92def7',.34,0,0,1.49,1.33,1.48,6500);
 soft(head,'#a1e1fc',1.42,-.38,0,1.49,.98,1.3,5100);
 const eyes=[],legs=[],fins=[],pearls=[];
 for(const s of [-1,1]){
  const eye=group(head,.99,.105,s*1.329);eyes.push(eye);
  soft(eye,'#15142c',0,0,0,.158,.175,.123,0,.06);
  soft(eye,'#ffffff',.071,.061,s*.095,.041,.044,.032,0,1.34);
  const nostril=soft(head,'#5189b0',2.69,.012,s*.441,.073,.148,.115);
  nostril.rotation.y=-s*.37;nostril.rotation.z=.45;
  const horn=group(head,.032,.88,s*1.02);
  horn.rotation.y=s*.52;horn.rotation.z=-.39;
  soft(horn,snow,-.55,0,0,1.03,.36,.367,1400);
  const wing=group(body,.37,.76,s*.98),tip=group(wing,-.74,0,s*1.8);
  soft(wing,snow,-.32,0,s*.85,1.36,.347,1.47,2300).rotation.y=-s*.54;
  for(let i=0;i<3;i++){
   const vane=soft(tip,i===2?'#e1f2ff':snow,.15-i*.76,0,s*(1.08-i*.449),.638,.282,2.04-i*.235,1700);
   vane.rotation.y=-s*(.41+i*.114)
  }
  fins.push({s,wing,tip});
  for(const x of [-4.67,1.01]){
   const arm=soft(root,x<0?'#87bffb':'#8ad6f1',0,0,0,.595,1.34,.634,2100);
   const paw=group(root);soft(paw,'#91dbfc',0,0,0,.671,.492,.49,1350);
   for(const i of [-1,0,1])soft(paw,'#b0eaff',i*.303,-.171,s*.246,.195,.231,.196);
   legs.push({s,x,arm,paw})
  }
 }
 // Continuous tube with animated cross-sections, all in body space.
 const tail=[],bands=20,words=[sky,'#75dcf0','#76d8e8','#83defc','#95c7ff','#a6adff','#bd9dee','#eeaaed','#ffadd8'];
 const skin=new T.BufferGeometry(),shade=[],ix=[],uv=[];
 const profile=new T.Float32BufferAttribute(new Float32Array(10*bands*3),3);
 for(let i=0;i<10;i++)for(let j=0;j<bands;j++){
  const k=i*bands+j,m=i*bands+(j+1)%bands;
  if(i)ix.push(k,m,k-bands,m,m-bands,k-bands);
  shade.push(...new T.Color(words[Math.min(8,i)]).toArray());uv.push(i/9,j/bands)
 }
 skin.setIndex(ix);skin.setAttribute('position',profile);skin.setAttribute('color',new T.Float32BufferAttribute(shade,3));skin.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 const tube=put(body,new T.Mesh(skin,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,map:speck,roughness:1,emissive:0x16305d})));tube.frustumCulled=false;
 const pose=new T.Matrix4();
 for(let i=0,p=body;i<9;i++){
  p=group(p,i?-.75:-4.61,0,0);tail.push(p);

  if(i===8){
   soft(p,snow,-1.18,0,0,.79,.367,.467,750);
   for(const s of [-1,1])soft(p,snow,-.984,s*.24,0,.59,.281,.45).rotation.z=s*.55
  }
 }
 for(let i=0;i<7;i++){
  const x=1.64-i*1.035,h=1.31*Math.sqrt(1-((x+1.41)/4.36)**2);
  soft(body,wool[i],x,h+.056,0,.49,.616,.47,530,.68).rotation.z=.43;
  pearls.push(spill(body,x,h+.35,.17,2.28,2.28,.31,wool[i]))
 }
 const stars=new T.BufferGeometry(),xyz=[],rgb=[];
 for(let i=0;i<226;i++){xyz.push(0,0,0);rgb.push(...new T.Color(wool[i%7]).multiplyScalar(2).toArray())}
 const pos=new T.Float32BufferAttribute(xyz,3);stars.setAttribute('position',pos);stars.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
 const trail=put(root,new T.Points(stars,new T.PointsMaterial({map:glow,vertexColors:true,size:1.12,transparent:true,blending:T.AdditiveBlending,depthWrite:false})));
 trail.frustumCulled=false;
 // Eight beats of the lemo lift sheet: skim, gather, extend, crest, pull,
 // downstroke, tuck, recover. Interpolate the wing, lag the outer scallops.
 const beats=[.12,.56,1,1.34,.61,-.54,-.92,-.42];
 function arc(f){
  const a=Math.floor(f),u=f-a;
  return beats[a&7]+(beats[(a+1)&7]-beats[a&7])*(u-.055*sin(2*PI*u))
 }
 // In from the side: far off and small beyond the left edge, a long glide round towards us, a
 // swoop, the wings thrown open to brake, a breath over the roof, then the weight comes down.
 // Seconds before the grip, then where: along the coach, up, towards the reader.
 const way=[[-3.8,-80,22,-97],[-3.1,-56,21.6,-88],[-2.45,-42,20,-76],[-1.85,-30.5,17.2,-60],[-1.28,-20,13.8,-39.5],[-.82,-11,9.7,-19],[-.43,-4.1,5.7,-5.4],[-.14,-.7,3.3,-.4],[.13,0,-.24,0],[.36,0,.1,0],[.62,0,0,0],[.9,0,0,0]];
 // Off again over the roofs once the train stands on its wheels.
 const away=[[0,0,0,0],[.35,.6,1.8,-.3],[.8,5,6.4,-2.4],[1.5,20,15,-11],[2.3,46,25,-28],[3.4,88,36,-58],[4,112,41,-74]];
 function along(p,q){
  if(q<=p[0][0])return [...p[0].slice(1),0,0,0];if(q>=p.at(-1)[0])return [...p.at(-1).slice(1),0,0,0];
  let i=1;while(p[i][0]<q)i++;const a=p[i-1],b=p[i],o=p[Math.max(0,i-2)],n=p[Math.min(p.length-1,i+1)],w=b[0]-a[0],u=(q-a[0])/w,r=[],d=[];
  for(const k of [1,2,3]){const m=(b[k]-o[k])/(b[0]-o[0])*w,l=(n[k]-a[k])/(n[0]-a[0])*w;
   r.push((2*u**3-3*u*u+1)*a[k]+(u**3-2*u*u+u)*m+(3*u*u-2*u**3)*b[k]+(u**3-u*u)*l);
   d.push(((6*u*u-6*u)*(a[k]-b[k])+(3*u*u-4*u+1)*m+(3*u*u-2*u)*l)/w)}
  return [...r,...d]
 }
 const run=(t,v)=>{
  root.visible=t>flight.call&&t<flight.gone;if(!root.visible)return;
  const {call,grip:hold,off,down}=flight;
  const dive=1-ease(hold-1.5,hold-.55,t),flare=ease(hold-.95,hold-.4,t)*(1-ease(hold-.2,hold+.2,t)),leave=ease(down+.14,down+1.1,t),grip=ease(hold-.13,hold+.71,t)-ease(down+.03,down+.62,t);
  const f=(t-off+3.43)/1.24*8+3.6,bank=v.air*.17*sin(1.09*t);
  const pull=ease(off-.54,off+.13,t)-ease(down-.54,down,t);
  const here=t<down?along(way,t-hold):along(away,t-down-.1),[px,py,pz,vx,vy,vz]=here,fast=ease(3,12,Math.hypot(vx,vz));
  root.position.set(px,py,pz);root.rotation.y=Math.atan2(-vz,Math.max(.01,vx))*fast*.82;
  body.position.y=7.53+.275*pull+.164*cos(f*PI/4);
  body.rotation.set(bank,.032*sin(t*1.7),-.15*dive+.36*flare+.24*leave-.054*sin(f*PI/4));
  trunk.scale.y=1.42+.057*cos(t*4);neck.rotation.z=body.rotation.z;
  head.rotation.set(.09*cos(3*t),-.52-.27*cos(1.21*t),-.14-.18*grip+.19*pull+.136*sin(t*2.68));
  for(const eye of eyes)eye.scale.y=1-.94*Math.pow(Math.max(0,cos(t*2.27)),96);
  for(const {wing,tip,s} of fins){
   wing.rotation.x=-s*(arc(f)*.68+.52+bank*s);tip.rotation.x=-s*.47*arc(f-.67)
  }
  for(const [i,p] of tail.entries()){
   p.rotation.z=(i?0:.11)+.085*sin(t*3.46-i*.49)-.057;
   p.rotation.y=.094*cos(t*2.31-i*.55)
  }
  body.updateMatrix();
  for(const {s,x,paw,arm} of legs){
   const hip=tmp.set(x+.29,-.22,s*.95).applyMatrix4(body.matrix);
   paw.position.set(x+(1-grip)*(-.62+.53*sin(t*3+x)),5.49+.55*(1-grip),s*(.546+(1-grip)*1.21));
   paw.rotation.z=(1-grip)*.47;
   arm.position.copy(hip).lerp(paw.position,.5);hip.sub(paw.position);arm.scale.y=hip.length()*.5+.26;
   arm.quaternion.setFromUnitVectors(up,hip.normalize())
  }
  pose.identity();
  for(let i=0;i<=tail.length;i++){
   if(i<tail.length){tail[i].updateMatrix();pose.multiply(tail[i].matrix)}
   for(let j=0;j<bands;j++){
    const a=2*PI*j/bands,r=.926-.074*i;
    tmp.set(i<9?0:-.71,r*cos(a),r*sin(a)).applyMatrix4(pose);
    profile.setXYZ(i*bands+j,tmp.x,tmp.y,tmp.z)
   }
  }
  profile.needsUpdate=true;skin.computeVertexNormals();
  pearls.forEach((m,i)=>m.material.opacity=.47+.29*sin(i*1.69-7*t));
  for(let i=0;i<pos.count;i++){
   const u=(i*.618+t*.68)%1,phase=i*17.4-t*2.34;
   pos.setXYZ(i,-2-14*u,8.94+1.4*sin(6*u+t*3)+u*(cos(phase)*3.21-2),sin(phase)*(1+u*4))
  }
  pos.needsUpdate=true
 };
 return run
}
