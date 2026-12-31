import {T,PI,group,put,print,rect,Cut,Garland,spill,snow,blue,dark,gold,red,fir,rand,tex,scene,paper,fold,zone,createPrng,inDistrict} from './paper.js';
import {bank,wreath,plume} from './express.js';
import {pine,grass,drift,track} from './winter.js';
import {passTimeForX,ease,bridge,brook,fallX,fallZ,position} from './route.js';
const {sin,cos}=Math;
const waterClock={value:0},spans=[],ducks=[],ripples=[];
function water(x,y,z,w,d){
 const mat=new T.ShaderMaterial({uniforms:{clock:waterClock,fiber:{value:paper.map},modelX:{value:x},origin:{value:new T.Vector2(...(x<100?[bridge-58,brook]:[fallX-162,fallZ]))}},
 vertexShader:`varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
 fragmentShader:`
 varying vec3 wp;uniform vec2 origin;uniform float clock,modelX;uniform sampler2D fiber;
 float hash(vec2 p){return fract(sin(dot(p,vec2(43.807,24.661)))*4593.158);}
 float noise(vec2 p){vec2 u=fract(p);u=u*u*(3.-2.*u);p=floor(p);
 return mix(mix(hash(p),hash(p+vec2(1,0)),u.x),mix(hash(p+vec2(0,1)),hash(p+1.),u.x),u.y);}
 void main(){vec2 p=wp.xz-origin;
 float f=noise(vec2(p.x*1.6,p.y*13.+clock*.9)+sin(p.y+clock*.47));
 float g=noise(vec2(p.x*3.+clock*.4,p.y*21.+clock*.92));
 float n=noise(p*.56+vec2(clock*.11,clock*.37));
 vec3 c=mix(vec3(.002,.009,.036),vec3(.019,.077,.145),n*.55+f*.4+g*.18);
 c+=vec3(.079,.183,.249)*smoothstep(.78,.97,f*.42+g*.58);
 // Intersect the reflected view ray with the truss lamps and distant city.
 vec3 R=normalize(wp-cameraPosition);R.y=abs(R.y);
 vec2 dist=vec2(f-.5,g-.5)*vec2(.52,1.38);vec3 a=wp+R*(.18-wp.y)/R.y;
 float edge=abs(a.z-origin.y-1.22+dist.y);
 float beams=pow(max(0.,cos(7.854*(a.x+dist.x))),4.);
 if(modelX<100.){
  c+=vec3(1.,.37,.07)*(.15+beams)*exp(-edge*.64)*(.095+g*.488);
  vec3 b=wp+R*(2.6-wp.y)/R.y;
  c+=vec3(.4,.56,.83)*exp(-abs(b.z-origin.y+12.+dist.y)*.58)*g;
 }else{
  // White rafts of bubbles shear, turn and separate on the warm green outflow.
  vec2 q=p-vec2(161.9,5.65);q.x+=.78*sin(q.y*.69+.16*clock);
  float radial=length(q*vec2(.7,1.));
  float pool=1.-smoothstep(4.2,10.2,radial+.91*n);
  vec2 flow=vec2(q.x*.74-clock*.18,q.y-clock*.477);
  flow+=vec2(1.18*noise(flow*.59),1.4*noise(flow*.42+7.3))+vec2(.39*sin(q.y+clock*.5),.34*cos(q.x*1.92-clock*.7));
  float streak=.51*noise(flow*vec2(.92,1.56))+.26*noise(flow*vec2(2.5,3.23))+.15*noise(flow*6.9)+.08*g;
  float white=smoothstep(.548,.627,streak+.045*pow(abs(sin(radial*2.57-clock*1.26)),2.)+.021*f);
  vec3 water=mix(vec3(.006,.09,.072),vec3(.071,.327,.226),.16+.41*g+.27*n);
  c=mix(c,water,pool*.82);
  float froth=1.-smoothstep(.41,2.49,length((p-vec2(162.05,5.683))*vec2(.47,1.))+.56*f);
  c=mix(c,vec3(.64,.917,.87)*(.44+.62*g),pool*clamp(white*.84+froth*.79,0.,1.));
  c+=vec3(.74,.34,.094)*exp(-length((p-vec2(162.,5.75))*vec2(.5,1.))*.41)*g;
 }
 float high=pow(max(0.,cos(1.79*(wp.x+dist.x*3.))),14.);
 c+=vec3(.47,.25,.106)*high*g*(.28+.43*f)*(.5+.5*n);
 c*=texture2D(fiber,wp.xz*.42).rgb;gl_FragColor=vec4(c,1.);}`});
 return put(scene,new T.Mesh(new T.PlaneGeometry(w,d).rotateX(-PI/2),mat),x,y,z)
}
function ice(x,y,z,w,d,side=false){
 const obj=zone(group(scene,x,y,z),x,39),c=new Cut(obj);
 for(let i=0;i<2;i++){
  const pts=[];for(let j=0;j<26;j++){
   let a=j*2*PI/26,r=1+(rand()-.5)*.234;
   pts.push([w*.5*cos(a)*r*(1-.144*i),d*.5*sin(a)*r*(1-.141*i)])
  }
  c.die(i?'#b4d8ed':'#5c9dbd',0,i*.048,0,pts,.063,-PI/2)
 }c.seal(false)
}
function crossing(){
 water(74,-4.87,0,33,140);
 const black='#222943',iron='#364360',copper='#bc7d50';
 for(let k=0;k<5;k++){
  let x=58+6.4*k;
  const anchor=zone(group(scene,x+3.2,-4.86,0),x+3.2,40),deck=group(anchor),front=group(anchor,0,0,1.109),back=group(anchor,0,0,-1.109);
  const t=passTimeForX(bridge-58+x-14);
  const c=new Cut(deck),l=new Garland(deck);
  track(c,6.4,true);
  c.block('#30314d',0,-.31,0,6.4,.17,2.62);c.block(black,0,-2.055,0,6.4,.172,2.522);
  for(let side of [-1,1]){
   const z=1.288*side;
   for(let y of [-.29,-1.949]){
    c.block(copper,0,y,z,6.4,.233,.108);c.block(iron,0,y,z+.057,6.4,.142,.062);
    for(let j=0;j<24;j++)c.disk(gold,j*6.4/24-3.083,y,z+.088,.029,.028,7)
   }
   for(let j=0;j<6;j++){
    let a=-3.2+j*6.4/6,b=a+6.4/6;
    c.line(black,a,-.33,b,-1.95,z,.126,.112);c.line(iron,b,-.33,a,-1.95,z,.106,.109);
    c.block(iron,a,-1.093,z,.098,1.729,.14);
    c.disk(copper,a+.533,-1.142,z+.083,.113,.051,6)
   }
   c.block(snow,0,-.125,z,6.4,.087,.162);
   l.row(-3.2,3.2,-.249,z+.133,20,0,1,.056,['#ffcd74','#ff9f38','#aee7ff']);
   l.row(-3.2,3.2,-2.01,z+.14,22,.491,2,.051,['#ffbf57','#ffcc66','#ffbc78','#fa6447'])
  }
  c.seal();l.seal(t+.71);
  for(let panel of [front,back]){
   const b=new Cut(panel);
   b.die('#8793ad',-2.371,0,0,[[-.682,0],[.684,0],[.417,2.761],[-.401,2.761]],.36);
   b.block('#435474',-2.371,1.211,.206,.644,2.388,.062);
   for(let y of [.123,2.648])b.block(blue,-2.371,y,0,1.481,.278,.528);
   b.block(snow,-2.371,2.812,0,1.386,.096,.533);b.seal()
  }
  spans.push({anchor,deck,front,back,t,x});
 }
 // Only the railway truss crosses here. The arch bridge is upstream at Rossdale.
 for(let side of [-1,1]){
  for(let i=0;i<11;i++){
   const x=74+side*(14+rand()*2.1),z=-17+i*3.6;
   ice(x,-4.77,z,rand.range(4,9),rand.range(3.5,6.8));
   const g=zone(group(scene,x,-4.73,z),x,38);drift(g,0,0,0,4.6,rand.range(1.77,3.64));
   if(Math.abs(z)>3){
     pine(x+side*.49,z,rand.range(2.7,5.15),false,-3.767,true);
     const ridge=zone(group(scene,74+side*15.76,-4.83,z),x,36);
     drift(ridge,0,0,0,5.45,rand.range(4.62,5.47));drift(ridge,-side*.902,0,1.43,4.36,rand.range(3.63,4.9));
     pine(74+side*16.45,z,rand.range(1.63,3.28),false,-.173,true);
    }
  }
 }
 const land=new Cut(scene);
 for(const side of [-1,1]){
  for(let j=0;j<8;j++){
   const z=-18-3.7*j;
   const shelf=zone(group(scene,74+side*(16.1-2.7*sin(j*.88)),-4.81,z),74,52);
   drift(shelf,0,0,0,8,5.2);ice(74+side*(12-1.2*sin(j)),-4.78,z,3.87,4.7)
  }
 }
 for(let x of [57.6,90.4])land.block('#53678d',x,-2.526,0,.872,4.51,40);land.seal();
 for(let i=0;i<32;i++)ice(rand.range(61,87),-4.809,rand.range(-16,17),rand.range(.55,3.45),rand.range(.441,1.34))
}
// Bodies, heads and wakes have independent rigid transforms. Each colourway is instanced.
const channel=-3.66;
function flock(){
 const rnd=createPrng(29374),specs=[],parts=[],pivot=new T.Object3D(),head=new T.Object3D();
 for(let gender=0;gender<2;gender++){
  const green=gender===0,body=new Cut(group()),face=new Cut(group()),wake=new Cut(group());
  const neck=green?'#087a4c':'#ab7337',belly=green?'#dedcc9':'#bc853e';
  body.die(belly,0,0,0,[[-.549,.266],[-.342,.023],[.18,.011],[.426,.119],[.294,.307],[-.107,.291]],.274);
  body.disk(green?'#863720':'#ac6b38',.241,.184,0,.178,.31,12);
  for(let d of [-1,1]){
   body.die(green?'#7e817e':'#85572d',0,0,d*.148,[[-.484,.218],[-.196,.047],[.069,.055],[.191,.172],[.107,.258],[-.066,.292]],.058);
   body.line('#eff0de',-.331,.153,.05,.152,d*.178,.038,.026);
   body.line('#3450a1',-.265,.115,-.025,.141,d*.187,.043,.019)
  }
  body.die(dark,0,0,0,[[-.633,.29],[-.413,.109],[-.241,.175]],.242);
  face.block(neck,0,.095,0,.198,.242,.189);
  face.block(green?'#fff6c5':'#785632',0,.046,0,.22,.065,.219);
  face.disk(neck,.039,.239,0,.192,.24,16);
  face.die(green?'#ffc020':'#ec8821',.175,.239,0,[[0,.036],[.211,-.037],[.174,-.087],[.012,-.06]],.126);
  for(let d of [-1,1])face.disk(dark,.102,.265,d*.13,.035,.026,7);
  for(let n=0;n<2;n++){
   const pts=[];for(let i=0;i<13;i++){let a=i*PI/12;pts.push([-.092+cos(a)*(.65+n*.21),(.312+n*.116)*sin(a)])}
   for(let i=12;i>=0;i--){let a=i*PI/12;pts.push([-.09+cos(a)*(.673+n*.21),(.339+n*.116)*sin(a)])}
   wake.die('#94c9dd',0,.013,0,pts,.006,-PI/2)
  }
  parts.push([body,face,wake].map(c=>{let m=c.seal(false),mesh=new T.InstancedMesh(m.geometry,m.material,140);
   mesh.frustumCulled=false;zone(put(scene,mesh),161,29);return mesh}))
 }
 const groups=[[158.6,6.29,3.13,2.63],[165.74,6.851,3.17,2.54],[160.221,8.23,3.899,2.88],[164.768,9.221,3.359,2.41],[154.807,6.182,1.43,1.59],[161.91,10.24,5.45,2.747]];
 for(let i=0;i<3500&&specs.length<128;i++){
  const [a,b,w,d]=rnd.pick(i<140?groups.slice(0,2):groups);
  const x=a+(rnd()+rnd()-1)*w,z=b+(rnd()+rnd()-1)*d;
  if(z<4.77||(x>159.3&&x<164.6&&z<6.408)||specs.some(o=>(o.x-x)**2+(o.z-z)**2<.213))continue;
  specs.push({x,z,k:rnd.range(.274,.366),a:rnd()*6.28,u:rnd(),s:rnd.range(.187,.508),mode:rnd.int(0,5),gender:rnd()>.55?1:0})
 }
 return t=>{
  let counts=[0,0];for(let {x,z,k,a,u,s,gender,mode} of specs){
   const q=t*s+a,j=counts[gender]++, [body,face,wake]=parts[gender],dive=mode===2?Math.max(0,cos(q*1.767))**8:0;
   const turn=mode===0?sin(q*.596)*1.6:.374*cos(q*.83);
   const paddle=mode===5?.79:mode===1?.488:.132;
   pivot.position.set(x+paddle*cos(q*.56),channel+.027+.009*sin(t*1.71+a),z+paddle*.608*sin(q*.56));
   pivot.rotation.set(.032*sin(q),a+turn,.048*sin(q*2.918)-.59*dive);
   pivot.scale.setScalar(k);pivot.updateMatrix();body.setMatrixAt(j,pivot.matrix);
   head.position.set(.231,.229,0);head.rotation.set(0,mode===3?2.59+.17*sin(q):.341*cos(q),mode===3?.331:-1.4*dive+.09*sin(q*3));
   head.updateMatrix();head.matrix.premultiply(pivot.matrix);face.setMatrixAt(j,head.matrix);
   pivot.rotation.z=0;pivot.scale.setScalar(k*(.92+.294*sin(q*3)));pivot.updateMatrix();wake.setMatrixAt(j,pivot.matrix)
  }
  parts.forEach((pair,i)=>pair.forEach(m=>{m.count=counts[i];m.instanceMatrix.needsUpdate=true}))
 }
}
function cascade(p){
 const streams=[],r=createPrng(1739),dots=new T.BufferGeometry(),pos=new Float32Array(390*3);
 dots.setAttribute('position',new T.BufferAttribute(pos,3));
 const foam=new T.Points(dots,new T.PointsMaterial({size:.116,color:new T.Color(1.15,1.382,1.53),transparent:true,opacity:.68,depthWrite:false}));
 foam.frustumCulled=false;p.add(foam);
 for(let i=0;i<390;i++)streams.push([r(),r(),r(),r()*PI*2]);
 const geo=new T.PlaneGeometry(1,1,79,56),v=geo.attributes.position;
 for(let n=0;n<v.count;n++){
  const x=v.getX(n),a=.5-v.getY(n);
  v.setXYZ(n,x*(4.061+.58*a),2.653-2.685*a*a-.099*x*x,.049+2.68*a)
 }
 const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{t:waterClock},vertexShader:`
  varying vec2 v;uniform float t;void main(){v=uv;vec3 p=position;
  p.z+=(1.-v.y)*.236*sin(37.*uv.x+1.2*sin(t*2.6))+ .071*sin(uv.x*68.+uv.y*7.+2.*t)+.04*sin(uv.x*117.+t*6.);
  p.x+=.043*sin(31.*uv.y+7.*t+uv.x*17.);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
  fragmentShader:`uniform float t;varying vec2 v;
  void main(){float x=v.x;float y=v.y+t*.99;
  float w=132.*x+sin(17.*y+x*11.)+1.61*cos(t*2.+x*48.);
  float u=.5+.5*sin(w+sin(w*1.39)+.884*sin(t*2.56+x*48.));
  float j=.5+.5*sin(w*.76+sin(w*3.28+3.*sin(y*8.3))+3.*sin(y*31.+x*71.));
  float gleam=.34*pow(u,4.)+.67*pow(j,5.)+.072*sin(x*34.+t*1.5)+.32*(1.-v.y);
  gleam+=.15*sin(x*14.+sin(y*5.2+x*6.7))+.095*sin(34.*y+13.*x+2.*cos(6.*y+x*13.));
  vec3 c=mix(vec3(.053,.184,.215),vec3(.95,1.16,1.25),gleam);
  c+=vec3(.54,.236,.029)*(.53+u)*smoothstep(.16,.66,v.y)*(1.-.82*smoothstep(.78,.97,v.y));
  gl_FragColor=vec4(c,1.);}`});
 p.add(new T.Mesh(geo,mat));
 return t=>{
  streams.forEach(([phase,v,q,a],i)=>{
   const f=(phase+t*(1.467+v))%1;
   pos[i*3]=(q-.5)*4.579+cos(a)*f*.644;
   pos[i*3+1]=.054+f*(1-f)*v*2.363;pos[i*3+2]=2.79+sin(a)*.38+f*.987
  });dots.attributes.position.needsUpdate=true
 }
}
// Layered incandescent mist, curling at the lip and spreading out over the pool.
// Each sheet is depth-tested so birds cross the surface through gaps in the vapour.
function steam(p,x,y,z,width,h,seed,strength,wind){
 const m=new T.ShaderMaterial({uniforms:{clock:waterClock,seed:{value:seed},wind:{value:wind},amount:{value:strength}},
  depthWrite:false,transparent:true,
  vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 v;uniform float clock,seed,wind,amount;
  float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1047,.0973));a+=dot(a,a.yzx+19.19);return fract((a.x+a.y)*a.z);}
  float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
  float curl(vec2 p){
   mat2 m=mat2(1.67,1.23,-1.23,1.67);
   float f=.53*noise(p);p=m*p+seed;
   f+=.27*noise(p+clock*.29);p=m*p;
   f+=.143*noise(p);p=m*p;
   return f+.057*noise(p);}
  void main(){
    vec2 q=vec2(v.x-.5,v.y);
    float t=clock*(.64+.036*seed);
    q.x-=q.y*(.23*wind+.094*sin(t*.87+3.7*q.y+seed));
    vec2 a=vec2(q.x*4.,q.y*3.5-t)+seed;
    float c=curl(a+vec2(t*.26,0.));
    float f=curl(a*1.21+vec2(c*2.54,-c*1.87));
    float edge=1.-smoothstep(.23,1.,length(vec2(q.x*(3.1-1.14*q.y),q.y))+.64*(c-.5));
    float alpha=amount*edge*smoothstep(.0,.119,q.y)*(1.-smoothstep(.57,.97,q.y));
    alpha*=smoothstep(0.,.13,v.x)*smoothstep(0.,.13,1.-v.x);
    alpha*=smoothstep(.16,.83,f*.79+.21*c);
    vec3 col=mix(vec3(.51,.641,.928),vec3(1.45,1.03,.694),smoothstep(.01,.76,f)*(1.-q.y*.76));
    gl_FragColor=vec4(col,alpha);
  }`});
 const o=put(p,new T.Mesh(new T.PlaneGeometry(width,h),m),x,y+h*.5,z);
 o.renderOrder=2;
}
function outlet(){
 water(162,channel,35,73,68);
 const p=zone(group(scene,162.05,channel,2.842),162),c=new Cut(p),l=new Garland(p);
 // Stone headwall. A single broad rectangular spillway between recessed buttresses.
 c.block('#30293b',0,1.792,-.433,8.47,3.562,.591);
 c.block('#999095',0,3.545,.168,8.549,.527,1.966);
 c.block(snow,0,3.851,.153,8.65,.144,2.009);
 for(let s of [-1,1]){
  c.block('#79737b',s*3.46,1.807,.489,1.48,3.626,1.722);
  c.block('#b3a299',s*2.389,1.728,.511,.572,3.392,1.472);
  c.block('#bdab9b',s*3.827,1.908,1.038,.867,3.821,1.241);
  c.block(snow,s*3.827,3.879,1.051,.957,.133,1.363);
  for(let j=0;j<6;j++){
   c.block('#665f67',s*3.827,.287+j*.606,1.663,.859,.021,.016);
   c.disk('#453d4d',s*3.641,.422+j*.602,1.673,.043,.031,9)
  }
  c.block('#685664',s*2.392,3.171,1.236,.858,.18,.224);
  spill(p,s*2.07,2.783,1.374,3.53,4.25,.7,'#ffb050');
  l.dot(s*2.35,3.186,1.381,.096)
 }
 for(let i=-5;i<=5;i++)c.block(gold,i*.737,4.312,1.021,.064,.82,.081);
 for(let h of [4.051,4.372,4.701])c.block('#ffc14d',0,h,1.021,7.45,.062,.086);
 c.block(snow,0,4.76,1.02,7.482,.039,.094);
 c.seal();l.seal()
 for(let j=0;j<28;j++){
  let x=142+j*1.386;
  const p=zone(group(scene,x,channel,1.81),x);
  if(x<157.994||x>166.124){
   drift(p,0,0,0,3.74,rand.range(3.414,4.081));
   ice(x,channel+.097,rand.range(2.1,2.97),rand.range(1.52,3.241),1.259);
   grass(p,0,2.933,.814,true);grass(p,.478,1.395,1.15,true);drift(p,.36,.01,1.172,3.614,2.028)
  }
  if(j<6||j>21)ice(x,channel+.087,rand.range(4.2,7.68),rand.range(1.22,3.31),rand.range(.4,1.22))
 }
 for(let j=0;j<15;j++)ice(149+rand()*25,channel+.09,rand.range(11.84,19),rand.range(.581,2.95),rand.range(.234,.96));
 steam(p,-2.77,-.12,3.409,6.05,5.07,3,1.14,-1.);
 steam(p,2.46,-.24,3.511,6.36,5.27,6,1.086,.67);
 steam(p,-.29,-.16,3.149,7.7,2.55,8,.664,-.7);
 steam(p,.24,-.18,3.835,9.86,1.48,11,1.246,-.43);
 steam(p,-3.73,-.23,4.53,6.66,2.26,13,.62,-.86);
 steam(p,4.3,-.17,4.291,6.74,2.12,5,.68,.91);
 steam(p,-.55,-.108,3.655,7.7,.937,7,1.17,-.53);
 // Rounded ice shelves soften the corners where the shoreline turns back inland.
 for(const side of [-1,1])for(let j=0;j<14;j++){
  const x=162+side*(18.5+j*1.18),z=2.1+j*j*.054;
  const shelf=zone(group(scene,x,channel,z),x,42);
  drift(shelf,0,0,0,4.4,3.65+.34*cos(j*1.43));
  drift(shelf,0,0,1.15,4.73,2.38+.47*sin(j*1.15));
  if(j%2===0)grass(shelf,.18,2.9,.71,true);
  ice(x,channel+.089,z+1.9,2.37+j%3,1.61)
 }
 const haze=[plume(p,-1.167,.326,2.883,1.353,true),plume(p,2.382,.21,3.243,1.24,true),plume(p,-3.862,.137,3.464,.833,true),plume(p,1.895,.14,4.121,.538,true)],flow=cascade(p),birds=flock();
 return t=>{haze.forEach((v,i)=>v(t+i*1.481,.148,.094));flow(t);birds(t)}
}
export function river(){
 inDistrict(bridge-58,brook,crossing);const warm=inDistrict(fallX-162,fallZ,outlet);
 return (t,clock,dt,foley)=>{
  waterClock.value=clock;if(Math.abs(position(t)-fallX)<40)warm(clock);
  for(let span of spans){
   let {front,back,deck,x}=span,age=t-span.t;
   const q=ease(0,.95,age)+.025*Math.sin((age-.95)*15)*(age>.95&&age<1.43?1-ease(.95,1.43,age):0);
   const angle=(q-1)*PI*.5;
   front.rotation.x=back.rotation.x=angle;deck.position.set(0,4.86+2.813*(Math.cos(angle)-1),2.813*Math.sin(angle));
   if(foley&&age>=0&&age<dt)foley({kind:'bridge',f:{size:1},x:x+bridge-58,z:brook,time:span.t,pace:2})
  }
 }
}
