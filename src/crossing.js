// The North Saskatchewan at Edmonton. In front the High Level Bridge: a long black deck truss
// on a few tall, slender concrete piers, the rails on top and the road inside, strung with its
// coloured lights. Just beyond it the Walterdale Bridge, one white leap with nothing standing
// in the water. Drawn from photographs of both.
import {T,PI,group,put,scene,paper,Cut,Garland,snow,zone,rand,spill} from './paper.js';
import {ice} from './river.js';
import {hill} from './lanterns.js';
import {pine,track} from './winter.js';
import {bridge,passTimeForX,ease} from './route.js';
import {glare} from './firework.js';
import {mergeGeometries} from '../three/BufferGeometryUtils.js';
const {sin,cos,abs,max}=Math,level=-13.6,west=219.6,east=312.4,mid=bridge.mid,Z=-7;
const arch={x0:236,x1:296,z:-47,deck:-8.6,rise:20.5};                     // Walterdale, from bank to bank
const clock={value:0};
function water(){
 const mat=new T.ShaderMaterial({uniforms:{clock,fiber:{value:paper.map},glare:glare.spots,tint:glare.tint,leap:{value:new T.Vector4(arch.x0,arch.x1,arch.z,arch.rise)}},
 vertexShader:`varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
 fragmentShader:`varying vec3 wp;uniform float clock;uniform sampler2D fiber;uniform vec4 glare[10],leap;uniform vec3 tint[10];
 float hash(vec2 p){return fract(sin(dot(p,vec2(43.807,24.661)))*4593.158);}
 float noise(vec2 p){vec2 u=fract(p);u=u*u*(3.-2.*u);p=floor(p);return mix(mix(hash(p),hash(p+vec2(1,0)),u.x),mix(hash(p+vec2(0,1)),hash(p+1.),u.x),u.y);}
 void main(){vec2 p=wp.xz;
  float f=noise(vec2(p.x*.9+clock*.5,p.y*4.2+clock*1.1)+sin(p.y*.6+clock*.47)),g=noise(vec2(p.x*2.2-clock*.7,p.y*9.+clock*.6)),n=noise(p*.18+vec2(clock*.07,clock*.16));
  vec3 c=mix(vec3(.004,.014,.05),vec3(.024,.085,.17),n*.6+f*.34+g*.2);
  c+=vec3(.07,.16,.25)*smoothstep(.79,.98,f*.45+g*.55);
  vec3 R=reflect(normalize(wp-cameraPosition),normalize(vec3((f-.5)*.16,1.,(g-.5)*.4)));
  // What burns in the sky, drawn out over the ripples.
  for(int i=0;i<10;i++){if(glare[i].w<.004)continue;vec3 d=glare[i].xyz-wp;float along=max(0.,dot(d,R)),miss=length((d-R*along)*vec3(1.,.36,.6));c+=tint[i]*glare[i].w*(exp(-miss*miss*.016)*.85+exp(-miss*.11)*.09)*(.5+f*.9);}
  // The white arch, upside down.
  if(wp.z>leap.z){vec3 a=wp+R*(leap.z-wp.z)/min(-.02,R.z);float u=(a.x-leap.x)/(leap.y-leap.x)*2.-1.,h=(${level.toFixed(1)})+leap.w*(1.-u*u);if(abs(u)<1.05){c+=vec3(.95,.93,1.)*exp(-abs(a.y-h)*.75)*(.25+.75*f)*.62;c+=vec3(.42,.3,.9)*exp(-abs(a.y-(${arch.deck.toFixed(1)}))*.8)*(.2+f*.8)*.5;}}
  // And the strings of the long bridge.
  float under=exp(-abs(p.y+7.-(g-.5)*3.4)*.17),lamps=pow(max(0.,cos(p.x*1.3+(f-.5)*1.6)),4.);
  c+=mix(vec3(1.,.32,.3),vec3(.3,.5,1.),.5+.5*sin(p.x*.17-clock*.6))*under*(.1+lamps)*(.2+f*.8)*.8;
  c*=texture2D(fiber,p*.2).rgb;gl_FragColor=vec4(c,1.);}`});
 const m=put(scene,new T.Mesh(new T.PlaneGeometry(east-west,260).rotateX(-PI/2),mat),(east+west)/2,level,-26);zone(m,mid,130)
}
const hues=['#ff4f6d','#ffb03a','#fff0b0','#58e08a','#4fb4ff','#b07cff'],hue=(u,o=0)=>hues[(Math.floor(u*16)+o)%6];
export function crossing(){
 water();const steel='#1d2338',iron='#3c4868',rust='#8f5d45',stone='#b9ad99',shade='#9a8f7d',spans=[],x0=west-2.4,x1=east+2.4,H=3.7;
 // Four tall piers. Three long spans over the water, trestles on the slopes.
 const piers=[231.2,254.4,277.6,300.8],foot=new Cut(group(scene,0,0,Z)),lamps=new Garland(group(scene,0,0,Z));
 for(const [i,x] of piers.entries()){
  const top=-H-.55,h=top-level+.8;foot.die(stone,x,0,0,[[-1.75,level-.8],[1.75,level-.8],[1.05,top-.5],[-1.05,top-.5]],4.4);foot.die(shade,x,0,2.22,[[-1.2,level-.8],[1.2,level-.8],[.66,top-1],[-.66,top-1]],.12);
  foot.block('#cfc4b1',x,top-.25,0,2.9,.55,5.2);foot.block(snow,x,top+.06,0,3,.12,5.3);for(let j=1;j<6;j++)foot.block(shade,x,level+h*j/6.4,2.3,2.9-j*.24,.05,.1);
  foot.die('#cfe0fa',x,level+.05,0,Array.from({length:11},(_,k)=>[(2.9+.7*sin(k*2.3))*cos(k/11*2*PI),(4.2+.8*cos(k*1.7))*sin(k/11*2*PI)]),.24,-PI/2);
  const tone=['#c15cff','#4fa8ff','#4fa8ff','#ff5f9e'][i];spill(foot.p,x,level+3.4,2.9,6,11,.5,tone);for(const s of [-1,1])lamps.dot(x+s*1.5,level+.8,2.6,.13,tone)
 }
 const legs=(x,h)=>{for(const s of [-1,1]){for(const q of [-1,1])foot.line(steel,x+q*.7,-H-.5,x+q*1.35,-H-.5-h,s*1.5,.26,.26);for(let j=0;j<Math.ceil(h/2.4);j++){const y=-H-.6-j*2.4,w=.75+j*.24;foot.line(iron,x-w,y,x+w+.2,y-2.3,s*1.5,.12,.1);foot.line(iron,x+w,y,x-w-.2,y-2.3,s*1.5,.12,.1)}}foot.block(stone,x,-H-.6-h,0,4,.5,4.6)};
 for(const [x,h] of [[223,2.6],[226.8,6],[305.2,6],[309,2.6]])legs(x,h);
 for(const x of [x0,x1]){foot.block(stone,x,-2.6,0,2.6,5,5);foot.block(snow,x,-.04,0,2.8,.14,5.2)}foot.seal();lamps.seal(passTimeForX(west-24)+1);
 const cuts=[x0,...piers,x1];
 for(let i=0;i<cuts.length-1;i++){
  const a=cuts[i],b=cuts[i+1],L=b-a,node=group(scene,(a+b)/2,0,Z),c=new Cut(node),l=new Garland(node),m=Math.max(4,2*Math.round(L/4.6)),w=L/m,road=new Cut(node);track(road,L,true);road.rails();
  c.block('#2a2f49',0,-.34,0,L,.18,3.1);c.block('#262b44',0,-H,0,L,.24,3.1);c.block('#6b7698',0,-H+.14,0,L,.03,2.3);
  for(const s of [-1,1]){
   const z=1.55*s;for(const y of [-.42,-H]){c.block(steel,0,y,z,L,.42,.22);c.block(iron,0,y,z+.12*s,L,.2,.06)}
   for(let j=0;j<=m;j++){const x=-L/2+j*w;c.block(steel,x,-H/2-.2,z,.2,H-.3,.2);c.disk(rust,x,-.42,z+.13*s,.17,.06,8);c.disk(rust,x,-H,z+.13*s,.17,.06,8);if(j<m){const up=j%2;c.line(iron,x,up?-.5:-H+.1,x+w,up?-H+.1:-.5,z,.24,.16)}}
   c.block(snow,0,-.16,z,L,.07,.3);const posts=Math.round(L/.7);for(let j=0;j<posts;j++)c.block(steel,-L/2+(j+.5)*L/posts,.16,z,.045,.56,.045);for(const y of [.24,.43])c.block(steel,0,y,z,L,.045,.05);
   const n=Math.round(L/.36);for(let j=0;j<n;j++){const x=-L/2+L*(j+.5)/n,u=(x+(a+b)/2-x0)/(x1-x0);l.dot(x,-.44,z+.2*s,.08,hue(u),u*.9);if(j%2===0)l.dot(x,-H-.04,z+.2*s,.075,hue(u,3),u*.9)}
   for(let j=0;j<m;j++)l.dot(-L/2+(j+.5)*w,-H/2-.2,z+.18*s,.06,'#ffe9b0',.4)
  }
  // Trolley poles on the far side, and headlights on the road below.
  for(let j=0;j<Math.round(L/5.8);j++){const x=-L/2+(j+.5)*L/Math.round(L/5.8);c.block(steel,x,1.7,-1.85,.09,3.9,.09);c.line(steel,x,3.4,x+.02,3.62,-1.5,.06,.9)}
  for(let j=0;j<Math.round(L/6);j++){const x=-L/2+(j+rand())*6;l.dot(x,-H+.42,.5,.1,'#fff3cf',.6);l.dot(x-1.1,-H+.42,.5,.09,'#ff5a4a',.6)}
  c.seal();const up=passTimeForX(west-25)+i*.16;l.seal(up+.8);spans.push({node,up})
 }
 walterdale();
 // The valley sides: snow and spruce all the way down to the water, nothing that juts out of the slope.
 for(const [x,side] of [[west,1],[east,-1]]){
  const land=new Cut(scene),q=[[-.5,-.2],[1.4,-.5],[3.2,-3],[5.4,-5.2],[8.6,-9.6],[12.4,level-.4],[-.5,level-.4]].map(([a,b])=>[a*side,b]);land.die('#8fa9da',x,0,-26,side>0?q:q.reverse(),260);land.die('#c3d3f2',x+side*.1,.12,-26,(side>0?q:[...q].reverse()).map(([a,b])=>[a*.99,b]),258);land.seal(false);
  for(let j=0;j<44;j++){
   const z=78-j*4.6-rand()*2;if(abs(z-Z)<5.4)continue;
   for(const [o,y,h] of [[2.6,-2.4,3.6],[7,-7.6,4],[11.4,-12.6,2.6]])if(rand()<.34)pine(x+side*(o+rand.range(-.8,.8)),z,rand.range(1.5,h*.8),false,y-.3)
   if(j%2)pine(x+side*rand.range(3,5),z,rand.range(2.4,4.6),false,-4.6);if(j%3)pine(x+side*rand.range(7,9.4),z+1.4,rand.range(2.6,5),j%5===1,-9.2)
  }
 }
 // Upstream the river bends away behind its own high bank.
 {const p=zone(group(scene,0,0,0),mid,140),c=new Cut(p);for(let i=0;i<9;i++)hill(c,212+i*14+rand.range(-3,3),level-.5,-116+(i%3)*4.6,rand.range(34,48),rand.range(15,19.5),i*3+1,true);for(let i=0;i<7;i++)hill(c,226+i*14,level-.5,-100+(i%2)*3,rand.range(20,30),rand.range(4.5,8),i*5+2);c.seal(false);for(let i=0;i<26;i++)pine(214+i*4.2,-101+rand()*5,rand.range(3,6),i%6===0,level+rand.range(.6,3))}
 for(let i=0;i<54;i++){const z=64-i*3-rand()*2;if(abs(z-Z)<5.6)continue;ice(mid+(i%2?1:-1)*rand.range(3,32),level+.02,z,rand.range(1.6,7),rand.range(1,3.4))}
 return (t,now)=>{
  clock.value=now;
  // Each span swings up level on its near bearing before the engine comes to the water.
  for(const {node,up} of spans){const a=t-up,q=ease(0,1,a)+.03*sin((a-1)*14)*(a>1?Math.exp(-(a-1)*4):0);node.rotation.x=(1-q)*1.35;node.position.y=-(1-q)*3;node.visible=q>.002}
 }
}
// Twin ribs leaning together, fine hangers, a slim curved deck, lit white and violet.
function walterdale(){
 const p=group(scene,0,0,arch.z),c=new Cut(p),l=new Garland(p),{x0,x1,deck,rise}=arch,L=x1-x0,y=u=>level-.3+rise*(1-(2*u-1)**2),lean=u=>4.6-3.1*(1-(2*u-1)**2),n=44,white='#f4f6ff',ribs=[];
 for(const s of [-1,1]){
  for(let j=0;j<n;j++){const u=j/n,v=(j+1)/n,A=[x0+L*u,y(u),s*lean(u)],B=[x0+L*v,y(v),s*lean(v)];const g=new T.CylinderGeometry(.46,.46,Math.hypot(...A.map((q,k)=>B[k]-q))+.05,8),d=new T.Vector3(...B.map((q,k)=>q-A[k])).normalize();g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d));g.translate((A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2);{const e=max(0,1-Math.min(u,1-u)*5),q=new T.Color().setRGB(1.05-.45*e,1.02-.62*e,1.18+.3*e),v=g.attributes.position.count,a=new Float32Array(v*3);for(let i=0;i<v;i++){const lit=.62+.38*Math.max(0,g.attributes.normal.getZ(i))+.2*Math.max(0,g.attributes.normal.getY(i));a.set([q.r*lit,q.g*lit,q.b*lit],3*i)}g.setAttribute('color',new T.BufferAttribute(a,3));g.deleteAttribute('uv');g.deleteAttribute('normal');ribs.push(g)}l.dot(A[0],A[1]+.1,A[2]+s*.45,.11,j<7||j>36?'#9a6bff':'#fff6e6',u*.8)}
  for(let j=1;j<30;j++){const u=j/30;if(y(u)<deck+.7)continue;const top=y(u),x=x0+L*u,z=s*lean(u);c.block('#dfe6fb',x,(top+deck)/2,(z+s*3.5)/2,.06,top-deck,.06,Math.atan2(s*3.5-z,top-deck)*1)}
 }
 put(p,new T.Mesh(mergeGeometries(ribs),new T.MeshBasicMaterial({vertexColors:true})));
 for(let j=6;j<n-5;j+=4){const u=j/n;if(y(u)>deck+7)c.block(white,x0+L*u,y(u),0,.3,.3,lean(u)*2)}
 const bow=x=>.9*(1-((x-(x0+x1)/2)/(L/2+9))**2);for(let j=0;j<40;j++){const x=x0-9+(L+18)*(j+.5)/40,h=deck+bow(x),w=(L+18)/40;c.block('#e6eafa',x,h,0,w+.05,.4,7.2);c.block('#8791b5',x,h+.23,0,w+.05,.06,5.6);c.block(white,x,h+.75,3.55,w+.05,.07,.07);c.block(white,x,h+.5,3.55,.07,.6,.07);l.dot(x,h-.2,3.7,.08,j%2?'#8a7bff':'#6fb4ff',.3);if(j%4===0){c.block('#dfe6fb',x,h+1.4,-3.3,.08,2.6,.08);l.dot(x,h+2.8,-3.1,.13,'#fff0cf')}}
 for(const x of [x0,x1])c.block('#cfc4b1',x,level+.3,0,5,2.4,12);
 c.seal();l.seal(passTimeForX(west-24)+1.4);spill(p,(x0+x1)/2,level+rise*.5,-1.5,L*1.15,rise*1.7,.16,'#a8b4ff');zone(p,mid,130)
}
