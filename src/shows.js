// The display over the river, while the train pauses on the bridge. For the last station see newyear.js.
import {fireworks} from './firework.js';
import {gaze,bridge} from './route.js';
/** Two giants go up on either side of the train, then the year is written between them. */
export function overRiver(){
 const t=gaze.from,X=bridge.mid;
 return fireworks([
  {at:t+.3,x:X-21.5,y:17,z:-46,kind:'pistil',hue:'rose',mix:'gold',size:17.5,climb:24,many:2.3,bright:.92,life:2.6,giant:true},
  {at:t+.45,x:X+30,y:17,z:-46,kind:'pistil',hue:'blue',mix:'silver',size:17.5,climb:24,many:2.3,bright:.92,life:2.6,giant:true},
  {at:t+1.8,x:X+4.5,y:18.2,z:-38,kind:'text',text:'2027',hue:'gold',mix:'white',size:19,climb:24,bright:.72,life:6.4,glow:.4,giant:true}
 ],61)
}
