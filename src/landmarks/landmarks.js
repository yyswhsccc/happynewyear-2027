// Edmonton along the line. Where each one stands was chosen for the view from the train,
// not from the map: lots.js, [key, x, z, yaw, scale].
import {group,scene,block} from '../paper.js';
import {build,measure} from './build.js';
import skins from './skins.js';
import lots from './lots.js';
import * as fossils from './fossils.js';
import {occupied} from '../magic/plan.js';
import {moved,SEAM,GATE} from '../route.js';
// The rest of the campus is out, also where it would still be seen far behind: City Centre and its neighbours stand there now.
const beyond=(key,x)=>x>=SEAM&&x<GATE||['lks','agfor','collegeplaza','newton','intl','aberhart'].includes(key);
const {sin,cos}=Math;
/** Builds them all and hands back the ones that have a life of their own. */
export function landmarks(){
 const found={};
 for(const [key,x,z,yaw,k] of lots){
  const old=fossils[key],skin=old?{keep:()=>false,bulbs:0,bright:1.9,glow:2.4,extra:old}:skins[key],[s,v]=old?[1,1]:measure(key,skin),{node,lights,height,outline}=build(key,{bright:x>300?1.42:1.2,glow:x>300?2.7:2.1,...skin},s*k,v*k);
  skin.figures?.(node,s*k,v*k,found,(moved(x,z)||[-999])[0]);const p=group(scene,x,-.196,z);p.add(node);node.rotation.y=yaw;
  const poly=outline.map(([a,b])=>[x+a*cos(yaw)+b*sin(yaw),z-a*sin(yaw)+b*cos(yaw)]);
  const o=block(p,x,z,height,poly,{pace:1.8});o.name=key;o.out=beyond(key,x);if(key==='stonebear')o.up=Math.min(o.up,26.4);          // the bear is up as soon as the bend comes into view
  lights.seal(o.up+.45*o.pace);if(key==='rogers')found[key]={node,s:s*k,v:v*k,x,z,yaw,up:o.up}
 }
 return found
}
/** Ground already spoken for: is (x, z) within r of a landmark? */
export function taken(x,z,r=0){
 if(occupied(x,z,r))return true;
 for(const [,X,Z,yaw,,w,d] of lots){
  const a=x-X,b=z-Z;if(a*a+b*b>(w+d+r)**2)continue;
  const u=a*cos(yaw)-b*sin(yaw),v=a*sin(yaw)+b*cos(yaw);
  if(Math.abs(u)<w+r&&Math.abs(v)<d+r)return true
 }
 return false
}
