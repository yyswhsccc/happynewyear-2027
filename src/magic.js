// The enchanted quarter: stuffed felt, knitted, quilted, clay and timber houses that
// fill the open snow. Shapes come from the picture folder, colours from this night.
import {T,group,fold,Garland,spill} from './paper.js';
import {load,plush,umbra} from './plush.js';
import forms from './magic/forms.js';
import lots from './magic/lots.js';
const strings=[['#ffbf51','#ff6153','#8ef4e3','#ffe88a'],['#ffd98a','#ffb54d','#fff0c4'],['#ff8fc6','#a7cfff','#ffe88a','#8ef4e3']];
const file=(k,c)=>`./magic/${k}-${c}.webp`;
export const magicReady=()=>load([...new Set(lots.flatMap(([k,c])=>[file(k,c),`./magic/${k}.glow.webp`]))]);
export function magic(){
 const models=new Map(),coats=[];
 for(const [k,c,x,z,s,yaw,flip] of lots){
  const id=k+c,f=forms[k],h=f.h*s;
  // One set of cushions per design. Each house keeps its own lamp switch.
  if(!models.has(id))models.set(id,plush(null,file(k,c),1,{light:`./magic/${k}.glow.webp`,n:46,layers:3,fur:.0085,density:11,swell:.62,cap:.17,self:.13}));
  const model=models.get(id),node=group(),house=new T.Mesh(model.geometry,copy(model.material)),pelt=model.userData.coat,coat=new T.Mesh(pelt.geometry,copy(pelt.material));
  node.add(house);house.add(coat);house.customDepthMaterial=umbra;house.castShadow=house.receiveShadow=coat.receiveShadow=true;coat.renderOrder=1;coat.frustumCulled=false;
  house.scale.set(flip?-h:h,h,h);house.position.y=-.012*h;
  house.userData={setGlow:v=>{house.material.emissiveIntensity=v*.86;coat.material.emissiveIntensity=v*.86}};
  const bulbs=new Garland(node),pal=strings[(x*7+z|0)%3&3]||strings[0],front=model.geometry.userData.front;
  // Small houses wear short strings: too many bulbs would drown the wool.
  const every=Math.max(1,Math.round(f.l.length/(4+h*4.2)));
  for(const [i,[a,b]] of f.l.entries()){
   if(i%every)continue;
   const u=a*f.a;bulbs.dot((flip?-u:u)*h,b*h,(front(u,b)+.012)*h,h<5.5?.034:.05,pal[(i/every)%pal.length],.3*i/f.l.length)
  }
  coats.push([coat,house,x,z]);
  if(h>4.5)spill(node,0,.05,h*.17+.7,f.a*h*1.05,2.2,.24,'#ff9a45',true);
  // Its footprint goes along, so it never springs up between the lens and the train.
  const e=f.a*h/2,d=e*.45,co=Math.cos(yaw),si=Math.sin(yaw);
  const pts=[[-e,-d],[e,-d],[e,d],[-e,d]].map(([u,v])=>[x+u*co+v*si,z-u*si+v*co]);
  bulbs.seal(fold(node,x,z,h,{yaw,y:-.19,pace:1.55,kind:'home',pts}))
 }
 // The pile only shows within the sharp band. Beyond it the lens has already
 // softened every edge, so those houses go without.
 // Shadows, likewise, are only drawn where the shadow map reaches.
 return ({pos:[a,,b],x:u,z:w})=>{for(const [coat,house,x,z] of coats){coat.visible=Math.hypot(x-a,z-b)<54;house.castShadow=Math.hypot(x-u,z-w)<29}}
}
// clone() drops onBeforeCompile's closure on the floor: carry it over by hand.
function copy(m){const c=m.clone();c.onBeforeCompile=m.onBeforeCompile;c.customProgramCacheKey=m.customProgramCacheKey;return c}
