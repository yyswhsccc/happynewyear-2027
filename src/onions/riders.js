// Registration on the three supplied lemo-animi cells. The two halves of each
// shell share a seam. Stems and faces bend about different joints on that mesh.
import {T,group,put,spill,small} from '../paper.js';
import {windSway} from '../../lib/paper-motion.js';
import {ease} from '../route.js';
import {cushion,texture} from '../plush.js';
const {sin,cos,max,min,abs}=Math;
const W=712,H=788,foot=715;
export const files=[0,1,2].map(i=>'./onions/'+i+'.webp');
// Across the rim: centre of the face, its seat, stem hinge, visible eyes.
const passengers=[
 [[316,236,264,318,209,300,235],[379,236,276,379,206,359,235,400,237],[530,277,309,548,246,515,269,548,287]],
 [[160,195,232,151,163,141,205,180,186],[292,161,198,293,129,269,164,313,155],
  [419,157,187,422,127,397,158,438,161],[543,169,206,553,138,518,162,549,171]],
 [[185,289,318,174,267,168,296,202,282],[292,263,291,290,239,276,267,309,260],
  [376,253,282,378,224,356,252,395,256],[464,275,302,478,249,446,267,481,281],[532,301,333,555,277,515,293,548,310]]
];
// Attach one face and one flexible stem to each seat. Weight goes to
// zero at the flower, and the different leaves can cross columns of pixels.
function bind(g,crew,id){
 const uv=g.attributes.uv,rig=[],eyes=[],seats=[],stems=[];
 for(let i=0;i<uv.count;i++){
  const x=uv.getX(i)*W,y=(1-uv.getY(i))*H;
  let j=0;
  if(id===0)j=x>469?2:x>(y<210?353:332)?1:0;
  if(id===1)j=x<min(226,156+.78*max(0,y-93))?0:x<344?1:x<497?2:3;
  if(id===2)j=x<232?0:x<337?1:x<425?2:x<500?3:4;
  const [cx,cy,base,bx,by,...pairs]=crew[j];
  const weight=ease(base+7,cy+10,y),stem=ease(by+5,by-36,y);
  const k=pairs.length>2&&Math.hypot(x-pairs[2],y-pairs[3])<Math.hypot(x-pairs[0],y-pairs[1])?2:0;
  const petal=ease(base-2,base+30,y)*ease([365,324,387][id]+12,[365,324,387][id]-14,y);
  rig.push(j,weight,stem,petal);eyes.push(pairs[k],pairs[k+1],k===0?1:0);
  seats.push(cx,base);stems.push(bx,by);
 }
 for(const [name,data,n] of [['rig',rig,4],['eyes',eyes,3],['seat',seats,2],['stem',stems,2]])g.setAttribute(name,new T.Float32BufferAttribute(data,n));
}
const vertexShader=`
 attribute vec4 rig;
 attribute vec3 eyes;
 attribute vec2 seat,stem;
 uniform vec4 move[5];
 uniform vec2 blink[5];
 uniform float t;
 varying vec2 vUv;
 varying vec3 n;
 flat varying vec3 lid;
 mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
 void main(){
   int j=int(rig.x+.5);
   vec4 m=move[j];
   vUv=uv;
   vec2 art=vec2(uv.x,1.-uv.y)*vec2(712.,788.);
   vec2 q=art;
   q=stem+turn(rig.z*m.z)*(q-stem);
   q=seat+turn(rig.y*m.x)*(q-seat);
   q.y-=m.y*rig.y;
   q.y+=rig.w*(2.6*sin(4.9*t+art.x*.018)+m.w);
   vec3 p=position;
   p.xy+=(q-art)*vec2(1.,-1.)/788.;
   p.z+=.014*rig.y*sin(3.1*t+rig.x)+.008*rig.w*cos(t*3.+art.x*.027);
   vec2 b=blink[j];lid=vec3(eyes.xy,mix(b.y,b.x,eyes.z));
   n=normalMatrix*normal;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`;
const fragmentShader=`
 uniform sampler2D art;
 uniform float power;
 varying vec2 vUv;
 varying vec3 n;
 flat varying vec3 lid;
 void main(){
   vec2 px=vec2(vUv.x,1.-vUv.y)*vec2(712.,788.);
   vec4 tex=texture2D(art,vUv);
   if(tex.a<.32) discard;
   vec3 c=tex.rgb;
   // An eyelid borrows its colour from the rider's own cheek.
   vec2 d=px-lid.xy;
   if(lid.z>.001 && dot(d,d)<144.){
     float shut=(1.-smoothstep(9.4,10.8,length(d)))*smoothstep(10.6-11.5*lid.z,11.9-11.5*lid.z,abs(d.y));
     vec3 cheek=texture2D(art,vec2(lid.x,788.-lid.y-12.)/vec2(712.,788.)).rgb;
     c=mix(c,cheek,shut);
     float arch=abs(d.y+2.-.045*d.x*d.x);
     c=mix(c,vec3(.027,.011,.018),(1.-smoothstep(.65,1.8,arch))*(1.-smoothstep(5.,7.4,abs(d.x)))*smoothstep(.68,.95,lid.z));
   }
   vec3 N=normalize(n);
   float diffuse=dot(N,normalize(vec3(-.58,.74,.44)));
   float rim=pow(1.-max(0.,N.z),3.);
   float lamp=smoothstep(625.,701.,px.y)*smoothstep(.12,.45,c.r);
   vec3 base=c*(.70+.16*diffuse)+vec3(.018,.026,.075)*rim;
   base+=lamp*power*(c*vec3(.58,.23,.12)+vec3(.14,.024,.004));
   gl_FragColor=vec4(base,1.);
 }`;
// The red passenger lifts a little arm out from behind the petals for the greeting.
// Every length is in pixels of the original. The wrist turns separately.
function greeting(parent,geo){
 const root=group(parent),arm=group(root),wrist=group(arm,0,39,0);
 const red=new T.MeshStandardMaterial({color:'#ff2516',emissive:'#8f0d05',roughness:.86}),ball=new T.SphereGeometry(1,12,8);
 const dot=(p,x,y,w,h,z=0)=>{const m=put(p,new T.Mesh(ball,red),x,y,z);m.scale.set(w,h,w);return m};
 const fore=put(arm,new T.Mesh(new T.CylinderGeometry(4.5,5.2,40,10),red),0,20);dot(wrist,0,3,8.2,8);
 for(const i of [-1,0,1])dot(wrist,i*6.8,i?10:14,3.45,i?7:8).rotation.z=-i*.48;
 root.position.set((311-356)/H,1-192/H,geo.userData.front(-45/H,1-192/H)-.006);
 root.scale.setScalar(1/H);
 return (t,up,hop)=>{
  root.visible=up>.005;
  arm.rotation.z=-2.69+up*(2.02+.21*sin(13*t));
  root.position.y=1-(192-hop)/H;
  root.rotation.y=.25;
  wrist.rotation.z=.42+.81*sin(15*t-.7);
 };
}
export function craft(id,height){
 const crew=passengers[id],map=texture(files[id]);
 const geo=cushion(files[id],[0,0,1,1],{n:id===1?(small?136:164):112,swell:.85,cap:.36});
 bind(geo,crew,id);
 const move=Array.from({length:5},()=>new T.Vector4()),blink=move.map(()=>new T.Vector2());
 const uniforms={art:{value:map},move:{value:move},blink:{value:blink},t:{value:0},power:{value:1}};
 const root=group(),body=put(root,new T.Mesh(geo,new T.ShaderMaterial({uniforms,vertexShader,fragmentShader})));
 const scale=height*H/[616,691,587][id];
 body.scale.setScalar(scale);
 body.position.y=-(1-foot/H)*scale;
 const greet=id===1?greeting(body,geo):null;
 const lights=[-1,1].map(s=>spill(body,s*.15,.116,.145,.22,.157,.29,'#ffac41'));
 const breath=1.27+id*.47;
 function act(t,hello,settle,bank){
  uniforms.t.value=t;
  const power=1+.16*sin(t*breath)+.32*hello+.28*settle;
  uniforms.power.value=power;
  for(const m of lights)m.material.opacity=.34*power;
  for(let i=0;i<crew.length;i++){
   const ph=1.72*i+id*1.7,w=windSway(t,i*1.45,id*4,{amp:13,hz:.69+i*.084,phase:ph});
   const pulse=sin(t*(3.26+i*.38)+ph),hi=hello*sin((t-i*.125)*8.35),nod=hello*(1+sin(t*7.8-i*.65));
   const tilt=.047*pulse+.078*hi-.25*bank+.08*settle*cos(ph);
   const hop=3.1*pulse+nod*4+settle*5*sin(ph+1);
   move[i].set(tilt,hop,w+.088*hi-.43*bank+.08*settle,settle*5);
   const cycle=2.48+i*.307+id*.51,eye=abs(((t+ph+50)%cycle)-cycle/2);
   const shut=1-ease(.025,.105,eye);
   blink[i].set(id===1&&i===1?max(shut,hello*(1-ease(.074,.153,abs(t-71.87)))):shut,shut);
   if(i===1&&greet)greet(t,hello,hop);
  }
 }
 return {root,act,height};
}
