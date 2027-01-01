// Positions in the same world as magic/plan, centred about the first high street.
// A C1 Hermite spline parameterised by travel seconds. The end velocities are zero.
// Points are fixed between the islands, not on the moving lens.
import {T} from '../paper.js';
import {ride,timeAt,lastX} from '../route.js';
export const epoch=timeAt(ride.from+ride.marks.street)-65.27;
const V=T.Vector3;
function path(keys){
 const ts=keys.map(k=>k[0]),ps=keys.map(k=>new V(...k.slice(1))),n=ts.length-1;
 const vel=ps.map((_,i)=>i===0||i===n?new V():ps[i+1].clone().sub(ps[i-1]).divideScalar(ts[i+1]-ts[i-1]));
 function at(t,v){
  if(t<=ts[0])return v.copy(ps[0]);
  if(t>=ts[n])return v.copy(ps[n]);
  let i=0;while(ts[i+1]<t)i++;
  const dt=ts[i+1]-ts[i],u=(t-ts[i])/dt,s=1-u;
  return v.copy(ps[i]).multiplyScalar(s*s*(1+2*u)).addScaledVector(ps[i+1],u*u*(1+2*s))
    .addScaledVector(vel[i],dt*u*s*s).addScaledVector(vel[i+1],-dt*s*u*u);
 }
 return {at,start:ts[0],stop:ts[n]};
}
export const purple=path([
 // Clear the low western rim first, then curl in front of the two-storey village.
 [62.6,493.4,34.5,-94.8],[63.54,488.75,44.4,-89.74],[64.09,488.36,46.15,-80],
 [64.54,490.4,45.6,-69.7],[64.88,498.3,44.65,-63.5],[65.5,506.78,43.94,-62.4],
 [65.91,513.47,42.82,-61.81],[66.35,519.14,42.07,-60.73],[67.1,532.21,43.73,-55.58],
 [67.84,537.91,49.65,-58.13],[68.6,536.31,54.93,-66.93],[69.28,534.23,55.8,-72.97],
 [69.92,536.71,57.13,-76.77],[70.9,537.49,62.2,-85],[71.7,543.67,65.92,-89.19],
 // Coast with the train below the clouds before climbing over the spire.
 [72.55,548.06,70.75,-94.98],[73.35,556.86,71.75,-93.47],[74.15,565.44,72.63,-92],
 [74.75,572.04,72.16,-91.83],[75.32,579.17,69.74,-87],[75.96,587.46,66.12,-87.3],
 [76.45,592.88,63.8,-87.5],[76.96,596.74,65.1,-87.67],[77.5,609.88,74.2,-88.05],
 [78.8,727.75,134.96,-180.42],
]);
export const rose=path([
 // Round the west edge of the island and climb on the open side of the rail loop.
 [65.1,524.07,45.75,-98.75],[65.6,522.85,38.69,-96.92],[65.96,523.45,36.22,-91.31],
 [66.3,526.9,39.36,-78.22],[66.67,532.98,43.11,-68.29],
 // One continuous approach alongside the train, easing away as the larger crew arrives.
 [66.98,538.14,45.06,-59.64],[67.3,541.63,46.81,-56.86],[67.63,544.06,48.64,-56.03],
 [67.97,545.68,50.7,-56.18],[68.32,546.54,53.18,-56.92],[68.66,547.09,55.48,-58.47],
 [69.06,547.44,58.11,-61.34],[69.51,547.29,61.57,-65.09],
 [69.98,545.9,65.17,-69.57],[70.44,544.06,66.64,-76.56],
 [71.3,541.27,72.46,-95.4],[72.1,549.93,75.32,-100.14],[73,556.74,76.47,-99.98],
 [73.85,572.12,75.76,-97.18],[74.6,587.48,72.51,-92.09],[75.24,595.9,67.51,-89.7],
 [75.77,599.14,64.51,-83.97],[76.31,602.32,62.74,-78.9],[76.96,613.48,64.58,-78.32],
 [77.58,648.16,65.35,-93.31],[78.6,768.46,96.19,-164.89],
]);
export const festival=path([
 [67.2,593,49,-99],[67.55,580,50.9,-97],[67.95,565,46,-89],[68.48,557.8,46.72,-83.8],
 [68.98,556.5,52.29,-82.62],[69.58,556.62,58.91,-84.7],[70.18,554.73,64.41,-80.34],
 [70.65,554.41,66.4,-71.16],[71.32,559.84,67.93,-64.44],[71.83,563.49,69.7,-65.49],
 [72.32,566.14,70.02,-67.69],[72.9,569.06,70.54,-72.54],[73.53,573.03,68.91,-79.66],
 // The larger craft swings around the near side of the same island.
 [74.35,578.43,66.54,-83.13],[75.24,586.11,61.6,-87.59],[75.94,593.31,57.73,-85.5],
 [76.48,597.67,55.87,-80.37],[76.94,600.14,55.06,-76.3],[77.42,602.1,53.65,-70.77],
 [77.88,608.24,53.17,-68.05],[78.4,629.26,56.31,-78.35],[79.4,763.75,109.98,-158.46],
]);
// Right wing of terminal.js: snow at 18.55 + .28, the station sits at -.2;
// just behind the little railing on the ridge of the mansard.
export const roof=[lastX+12.5,18.63,-12.52];
export const touch=3.46;
export const home=path([
 [0,-43.8,36,-155],[.54,-12,39,-108],[1.3,13.5,33,-60],[2.02,19,29.65,-26],
 [2.61,13.4,25.4,-13.7],[2.98,11.65,23.4,-12.3],[touch,12.5,roof[1],roof[2]]
].map(([t,x,y,z])=>[t,x+lastX,y,z]));
