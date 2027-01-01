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
 [63.55,493.4,34.5,-94.8],[64.06,488.75,44.4,-89.74],[64.30,488.36,46.15,-80],
 [64.54,490.4,45.6,-69.7],[64.88,498.3,44.65,-63.5],[65.5,506.78,43.94,-62.4],
 [65.91,513.47,42.82,-61.81],[66.35,519.14,42.07,-60.73],[67.1,532.21,43.73,-55.58],
 [67.84,537.91,49.65,-58.13],[68.6,536.31,54.93,-66.93],[69.28,534.23,55.8,-72.97],
 [69.92,536.71,57.13,-76.77],[70.9,537.49,62.2,-85],[71.7,543.67,65.92,-89.19],
 [72.55,548.06,70.75,-94.98],[73.33,557.11,72.55,-90.55],[74.15,567.23,73.74,-87.29],
 // Keep the high route behind the mint spire, well clear of its back roof.
 [74.95,581.69,72.7,-91.14],[75.5,594.2,70.25,-94.31],[76.22,611.33,75.35,-99.5],
 [76.93,635.03,78.91,-113.7],[78.4,768.35,117.91,-185.75],
]);
export const rose=path([
 [66,524.07,45.75,-98.75],[66.55,526.49,40.18,-96.31],[67.15,539.79,39.68,-83.2],
 [67.9,552.93,47.09,-60.72],[68.53,551.97,54.25,-60.89],[69.18,550.31,57.66,-58.72],
 [69.64,547.83,63.34,-65.11],[69.98,545.9,65.17,-69.57],[70.44,544.06,66.64,-76.56],
 [71.3,541.27,72.46,-95.4],[72.1,549.93,75.32,-100.14],[73,556.13,77.31,-98.98],
 [73.6,570.22,77.7,-105.52],[74.26,587.86,72.18,-93.65],[75,598.92,68.62,-96.61],
 [75.66,613.11,69.56,-105.5],[76.5,652.72,70.92,-132.8],[77.5,762.63,117.41,-193.66],
]);
export const festival=path([
 [68,596,41,-103],[69.15,559.81,53.97,-88.08],[69.48,557.84,57.73,-88.49],[70.1,555.14,65.19,-80.16],
 [70.65,554.41,66.4,-71.16],[71.32,559.84,67.93,-64.44],[71.83,563.49,69.7,-65.49],
 [72.32,566.14,70.02,-67.69],[72.9,569.06,70.54,-72.54],[73.53,572.3,68.35,-81.55],
 // The larger craft swings around the near side of the same island.
 [74.38,576.82,66.84,-86.02],[75.23,586.68,64.07,-89.93],[75.98,595.21,58.44,-87.55],
 [76.46,600.32,59.61,-80.74],[76.89,609.7,61.28,-76.18],[77.3,625.7,62.82,-77.81],
 [77.7,646.5,69.3,-91.2],[78.8,727.28,119.15,-159.57],
]);
// Right wing of terminal.js: snow at 18.55 + .28, the station sits at -.2;
// just behind the little railing on the ridge of the mansard.
export const roof=[lastX+12.5,18.63,-12.52];
export const touch=3.46;
export const home=path([
 [0,-43.8,36,-155],[.54,-12,39,-108],[1.3,13.5,33,-60],[2.02,19,29.65,-26],
 [2.61,13.4,25.4,-13.7],[2.98,11.65,23.4,-12.3],[touch,12.5,roof[1],roof[2]]
].map(([t,x,y,z])=>[t,x+lastX,y,z]));
