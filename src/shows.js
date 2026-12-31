// The display over the river, while the train pauses on the bridge. For the last station see newyear.js.
import {createPrng} from './paper.js';
import {fireworks} from './firework.js';
import {display,spread} from './newyear.js';
import {gaze,bridge} from './route.js';
/** Two giants go up on either side of the train, the year is written between them in gold, and then the
 *  whole sky keeps bursting round it until the dragon has the train off the rails. */
export function overRiver(){
 const t=gaze.from,X=bridge.mid,r=createPrng(311),plan=[];
 const year=fireworks([
  {at:t+.3,x:X-21.5,y:17,z:-46,kind:'pistil',hue:'rose',mix:'gold',size:17.5,climb:24,many:2.3,bright:1,life:2.6,giant:true},
  {at:t+.45,x:X+30,y:17,z:-46,kind:'pistil',hue:'blue',mix:'silver',size:17.5,climb:24,many:2.3,bright:1,life:2.6,giant:true},
  {at:t+1.8,x:X+4.5,y:18.2,z:-38,kind:'text',text:'2027',hue:'#ffac14',mix:'#ffd76a',size:19,climb:24,bright:.9,life:7,glow:.4,giant:true}
 ],61);
 // First beside the figures and above them, then everywhere.
 for(let k=0;k<46;k++){const u=k/45,edge=k%3!==2;plan.push([.05+6.3*u,spread(edge?(k%2?.03+.2*r():.77+.2*r()):.28+.44*r(),.75),edge?1.05+.4*r():.6+.25*r(),edge?.25+.75*r():1.25])}
 const from=t+1.05,sky=display(plan,{x:X+3,y:16.5,z:-58,wide:90,seed:640,order:4,over:3});
 return Object.assign((q,height)=>Math.max(year(q,height),sky(q-from)),{shells:[...year.shells,...sky.shots.map(s=>({at:s.at+from,x:sky.at(s),size:8*s.size,kind:'peony'}))]})
}
