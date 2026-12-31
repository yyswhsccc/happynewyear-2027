// The magic quarters hang in the air. Nothing of them stands on the ground but the last station:
// islands of every size at every height over the ordinary houses, only between Gold Bar and Queen
// Mary Park, and shining water below them for the falls to end in.
// Data only, so that trees, lamps and houses can ask first. Written in the old mileage, see "cut".
import {cut} from '../route.js';
const moved=q=>({...q,from:q.from-cut,to:q.to-cut,ground:q.ground.map(([n,x,...k])=>[n,x-cut,...k]),isles:q.isles.map(o=>({...o,x:o.x-cut})),pebbles:q.pebbles.map(([x,...k])=>[x-cut,...k]),lakes:q.lakes.map(l=>({...l,x:l.x-cut})),lanterns:[q.lanterns[0].map(x=>x-cut),...q.lanterns.slice(1)],flies:[q.flies[0].map(x=>x-cut),...q.flies.slice(1)]});
// decks: an island's storeys, each with its line [x, z, half width, depth] and its houses [which, size].
// Water falls from four of them only. pebbles: bare rocks between, with a tree or a lamp.
export const valley=moved({from:594,to:718,ground:[],isles:[
 // A long bent back with a whole street on it.
 {x:641,y:28,z:-64,look:2,seed:3,decks:[{line:[[-21,3,4.2,6],[-13,-1,7,13],[-3,1.5,5.6,8],[8,-2,8,15],[18,1,5,8]],homes:[['kitchen',.4],['treehouse',.4],['saucers',.34],['keep',.27],['cottage1',.5],['cottage3',.42],['cottage0',.52],['cottage5',.36],['cottage2',.44],['cottage7',.38]]}],falls:[[7,3.6]],gate:[-8,5.6,0],arches:[['second',1]]},
 // A crescent open to the line, houses all the way round the bay.
 {x:692,y:33,z:-68,look:3,seed:5,decks:[{line:[[-14,6,2.6,4],[-13,-3,4.6,8],[-6,-10,6,13],[4,-11,6.4,14],[12,-5,5,9],[14.5,4,3,5]],homes:[['snail',.36],['cactus',.4],['ribbon',.33],['egg',.26],['cottage4',.46],['cottage6',.38],['cottage8',.42],['cottage1',.34],['cottage3',.36]]}],falls:[],arches:[['dive',-8.5]]},
 // Two storeys joined by a stair.
 {x:607,y:36,z:-80,look:0,seed:8,decks:[{line:[[-7,1,8.5,11],[6,0,10,16]],stair:3,homes:[['pavilions',.3],['cottage2',.5],['cottage5',.42],['cottage0',.4],['cottage7',.46]]},{line:[[-1,-3.5,6,1],[4,-3,6.2,1]],y:6.5,homes:[['labyrinth',.36],['minaret',.3],['cottage1',.36]]}],falls:[[-6,2.6]]},
 // The great one, highest of all, with the castle and the town at its feet.
 {x:658,y:52,z:-116,look:4,seed:2,tile:2.3,decks:[{line:[[-24,4,6,8],[-11,0,13,20],[6,-2,15,27],[21,3,8,11]],homes:[['castle',.36],['climb',.42],['crests',.36],['campanile',.4],['terraces',.36],['cottage0',.8],['cottage2',.7],['cottage4',.62],['cottage6',.76],['cottage1',.66],['cottage3',.7]]}],falls:[[-3,5]],arches:[['turn',-1]]},
 // An elbow of land far left, a broad egg far right.
 {x:606,y:57,z:-112,look:1,seed:11,tile:2.2,decks:[{line:[[-13,-8,5,7],[-2,-6,8,14],[5,1,6.5,10],[8,9,4,5]],homes:[['slides',.36],['shells',.34],['moon',.26],['cottage5',.6],['cottage8',.52],['cottage3',.56]]}],falls:[]},
 {x:718,y:50,z:-92,look:2,seed:14,tile:2,decks:[{line:[[-6,2,7,12],[5,-1,8.6,17]],homes:[['terraces',.32],['citadel',.3],['egg',.28],['cottage1',.5],['cottage4',.44],['cottage7',.5]]}],falls:[[-3,2.8]]},
 {x:629,y:63,z:-114,own:'glasshouse',s:.95,falls:[]},{x:693,y:69,z:-113,own:'cloudtown',s:1.15,falls:[]},
 // Small ones, no two alike: a needle, a table, a sliver, crumbs of land with two or three houses.
 {x:669,y:43,z:-74,look:0,seed:17,decks:[{line:[[0,0,4.6,19]],homes:[['belfry',.27],['cottage2',.36],['cottage6',.3]]}],falls:[]},
 {x:618,y:19,z:-54,look:4,seed:19,decks:[{line:[[-3,.5,3,4],[3,0,4.2,6.5]],homes:[['cottage1',.5],['cottage4',.36],['cottage0',.34]]}],falls:[]},
 {x:712,y:23,z:-55,look:1,seed:23,decks:[{line:[[-7,-1,2.2,3],[0,.6,3.8,6],[7,0,2.4,3]],homes:[['cottage3',.42],['cottage7',.36],['cottage5',.32]]}],falls:[]},
 {x:634,y:47,z:-88,look:3,seed:29,decks:[{line:[[0,0,6,7]],homes:[['mesa',.36],['cottage8',.4],['cottage2',.36]]}],falls:[]},
 {x:678,y:21,z:-54,look:2,seed:31,decks:[{line:[[0,0,3.2,8]],homes:[['cottage6',.42],['cottage0',.3]]}],falls:[]},
 {x:597,y:27,z:-58,look:2,seed:37,decks:[{line:[[0,0,3.6,10]],homes:[['cottage5',.44],['cottage3',.34]]}],falls:[]},
 // In front, low over the water: the line passes above them, never behind.
 {x:650,y:15,z:-36,own:'garden',s:.6,falls:[]},{x:669,y:19,z:-33,own:'meadow',s:.6,falls:[]}],
 pebbles:[[653,37,-58,1.6],[657,34,-60,1.1],[620,33.5,-70,1.8],[626,38,-70,1.2],[677,40,-60,1.4],[701,45,-72,1.9],[704,41,-66,1.1],[662,20,-52,1.3],[652,47,-83,1.7],[656,50,-90,1.2],[614,49,-88,1.5],[685,51,-88,2],[664,37,-93,1.4],[637,20,-50,1],[699,26,-52,1.5],[604,30,-66,1.2],[639,58,-98,1.6],[678,40,-97,1.8]],
 // Bridges from island to island (their numbers), stairs of single stones from a low one to a high one.
 bridges:[[0,12],[1,10]],stones:[[9,2],[11,3],[8,3],[1,5]],
 lakes:[{y:-.12,x:662,z:-57,rx:43,rz:9.5,seed:4},{y:-.12,x:661,z:-9,rx:21,rz:9,seed:3}],lanterns:[[600,714],[-86,-46],64,56],flies:[[606,706],[-44,8],150]});
export const terminus=moved({from:744,to:852,shade:true,ground:[['terminal',795,-11,1,0,25,15.2]],isles:[],pebbles:[],bridges:[],stones:[],lakes:[],
 lanterns:[[744,846],[-56,-22],46,42],flies:[[746,842],[-24,20],130]});
export const rim=({x,z,rx,rz,seed})=>Array.from({length:52},(_,i)=>{const a=-i/52*2*Math.PI,q=1+.09*Math.sin(a*3+seed)+.05*Math.sin(a*5+seed*2);return [x+rx*q*Math.cos(a),z+rz*q*Math.sin(a)]});
/** Ground taken by the station or by the water? */
export function occupied(x,z,r=0){
 for(const q of [valley,terminus]){
  if(x<q.from-22||x>q.to+22)continue;
  for(const [,X,Z,s,,w,d] of q.ground)if(Math.abs(x-X)<w*s+r&&Math.abs(z-Z)<d*s+r)return true;
  for(const l of q.lakes)if(((x-l.x)/(l.rx*1.14+r))**2+((z-l.z)/(l.rz*1.14+r))**2<1)return true
 }
 return false
}
