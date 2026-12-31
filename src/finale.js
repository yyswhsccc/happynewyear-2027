// A cut-paper terminus and a finite display with air drag, gravity and ember trails.
import {T,PI,scene,put,createPrng,Cut,group,Garland,fold,snow,gold,red,dark,spill} from './paper.js';
import {lastX} from './route.js';
const {sin,cos}=Math,cream='#ffe1aa',slate='#123857',holly='#0b5449',brick='#a33737';
function station(){
 // The station itself stands in magic/terminal.js.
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
 d.seal();lights.seal(fold(end,lastX+6.28,0,2,{y:-.155,kind:'town'}))
}
export function finale(){
 station()
}
