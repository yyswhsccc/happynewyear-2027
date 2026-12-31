// The sightseeing line over the floating islands, from the end of the Gold Bar platform to the first
// corner of Queen Mary Park. It is laid the way a park lays a coaster on a hillside: along the ground
// that is there, two lifts, a breath at the top, one long run downhill. Every bend, climb and dive is there
// for something to look at; the table is in HANDOFF.md, "The line over the islands".
const {sin,cos,PI,hypot,max,min,abs,sqrt,atan,atan2,asin,floor,round}=Math;
export const soft=u=>u<=0?0:u>=1?1:u*u*u*(u*(6*u-15)+10);
// [x, y, z]: the paper strip is pulled along these (a cubic B-spline: it bends evenly and never overshoots).
const START=456,END=592.5;
const points=[
 // Up from the outfall: the lights of the plant sink away below, the lake begins to shine ahead.
 [463.5,0,-11],[469,2,-14.4],[475.5,6.3,-20.8],[482,11,-28.4],[488.5,15.7,-36.2],[494.5,20.2,-44.2],[500.5,24.5,-52],[507,27.9,-58.8],
 // The long street, laid between its houses.
 [514,29.3,-62.6],[520.5,29.3,-63.4],[527,29.3,-63.6],
 // Second lift, beside the great fall, with the castle over it.
 [533.6,29.8,-65.8],[537.6,32.3,-71.6],[539.6,37.4,-79],[541,43,-87],[542,48.4,-95],
 // Over the edge of the castle island, behind the lip of the fall, past the foot of the castle.
 [543.6,52.4,-103],[548.6,53.45,-110],[556,53.45,-112.4],[564,53.45,-112.4],[572,53.4,-112],
 // Under the town on the clouds and its roundabout.
 [580,52.8,-110.3],[587,50.8,-105.3],[591.2,47.4,-98],
 // Down along the fall in the east.
 [594.2,42.4,-91.6],[596.4,37.6,-85.8],
 // Round the crescent bay, houses on every side.
 [596,34.9,-80.2],[592,34.35,-76.4],[586,34.3,-75.4],[580.8,34.3,-72.9],[578.2,34.25,-67.6],[578,33.4,-61],
 // The dive to the shining lake, and out over the roofs to the street.
 [579.4,29.6,-53.8],[580.9,23.8,-46.6],[582.4,17,-39.6],[584,10.2,-32.8],[585.6,4.7,-26.2],[587.2,1.2,-19.8]];
/** Clamped uniform cubic B-spline through no more than its ends, sampled finely. */
function strip(P,n){
 const m=P.length,K=Array.from({length:m+4},(_,i)=>max(0,min(m-3,i-3))),o=[];
 for(let j=0;j<=n;j++){
  const t=min(m-3-1e-9,j/n*(m-3)),k=floor(t)+3,d=[0,1,2,3].map(i=>[...P[k-3+i]]);
  for(let r=1;r<4;r++)for(let i=3;i>=r;i--){const a=K[k-3+i],b=K[k+1+i-r],w=(t-a)/(b-a||1);for(let c=0;c<3;c++)d[i][c]=d[i-1][c]*(1-w)+d[i][c]*w}
  o.push(d[3])
 }
 return o
}
const STEP=.25;
/** rail, plainMile: the street line, which the ride leaves and joins again without a corner. */
export function skyRide(rail,plainMile){
 const x0=START,x1=END,a=rail(x0),b=rail(x1),ends=(r,s)=>[1,2].map(k=>[r.x+s*k*3.4*cos(r.yaw),0,r.z-s*k*3.4*sin(r.yaw)]);
 const [a1]=ends(a,1),[b1,b2]=ends(b,-1),fine=strip([[x0,0,a.z],a1,...points,b2,b1,[x1,0,b.z]],6000);
 // Even steps of length.
 const len=[0];for(let i=1;i<fine.length;i++)len.push(len[i-1]+hypot(...fine[i].map((v,k)=>v-fine[i-1][k])));
 const length=len.at(-1),n=round(length/STEP),S=Array.from({length:n+1},(_,i)=>length*i/n),h=length/n;
 let j=0;const q=S.map(s=>{while(j<len.length-2&&len[j+1]<s)j++;const u=(s-len[j])/(len[j+1]-len[j]||1);return {p:fine[j].map((v,k)=>v+(fine[j+1][k]-v)*u)}});
 const at=i=>q[max(0,min(n,i))],heading=i=>{const A=at(i-1).p,B=at(i+1).p;return atan2(A[2]-B[2],B[0]-A[0])};
 // Leaning into the bend after RollerCoaster.js (half the arc tangent of the change of heading), but gentler, and with
 // the straight street beyond both ends instead of a closed ring. Evened out, so that the cars never flick over.
 const W=round(3.4/STEP),turn=q.map((_,i)=>{let d=heading(min(n-1,i+W))-heading(max(1,i-W));d-=2*PI*round(d/(2*PI));return d});
 let lean=turn.map((d,i)=>.5*atan(2.1*d)*soft(i*h/9)*soft((length-i*h)/9));
 for(let k=0;k<3;k++){const sum=[0];for(const v of lean)sum.push(sum.at(-1)+v);const w=round(3/STEP);lean=lean.map((_,i)=>{const lo=max(0,i-w),hi=min(n,i+w);return (sum[hi+1]-sum[lo])/(hi+1-lo)*(lo===0||hi===n?soft(min(i,n-i)*h/6):1)})}
 q.forEach((o,i)=>{
  const A=at(i-1).p,B=at(i+1).p,l=hypot(...B.map((v,k)=>v-A[k])),f=B.map((v,k)=>(v-A[k])/l),flat=hypot(f[0],f[2]),s=[-f[2]/flat,0,f[0]/flat],up=[-f[0]*f[1]/flat,flat,-f[2]*f[1]/flat],m=lean[i];
  // s points to the right hand; a bend to the left (heading grows) leans left.
  o.f=f;o.u=up.map((v,k)=>v*cos(m)-s[k]*sin(m));o.lean=m
 });
 const from=plainMile(x0),nearest=(x,z,y)=>{let best=0,d=1e9;q.forEach((o,i)=>{const e=hypot(o.p[0]-x,o.p[2]-z,(o.p[1]-y)*.5);if(e<d){d=e;best=i}});return S[best]};
 // Where the sounds and the views belong, measured along the line.
 const marks={lift:nearest(466,-12.5,1),street:nearest(514,-62.6,29),second:nearest(535,-68,30.5),turn:nearest(545,-105.5,52.6),castle:nearest(553,-112,53),cloud:nearest(585,-107,51),drop:nearest(588.5,-103,50),bay:nearest(594.5,-80,35),dive:nearest(578.3,-63.5,33.3),exit:nearest(586,-26,3.5)};
 // The New Year gate stands where the two kinds of track are half and half, clear of the houses of the street.
 const gate=length-6.2;
 return {gate,x0,x1,from,length,skipped:plainMile(x1)-from,q,S,marks,top:max(...q.map(o=>o.p[1]))}
}
/** The pose at distance d along the ride. */
export function poseAt(ride,d){
 const {q,length}=ride,n=q.length-1,find=e=>{const v=max(0,min(1,e/length))*n,i=min(n-1,floor(v));return [q[i],q[i+1],v-i]},mix=(e,k)=>{const [a,b,u]=find(e);return a[k].map((v,c)=>v+(b[k][c]-v)*u)};
 const p=mix(d,'p'),v=mix(d,'f'),l=hypot(...v),f=v.map(c=>c/l);let up=mix(d,'u');const c=up.reduce((s,w,k)=>s+w*f[k],0);up=up.map((w,k)=>w-c*f[k]);const z=hypot(...up);
 return {x:p[0],y:p[1],z:p[2],f,up:up.map(w=>w/z),yaw:atan2(-f[2],f[0]),pitch:asin(max(-1,min(1,f[1]))),roll:0}
}
/** Speed along the ride, in units a second. The chain holds the train on the two lifts and lets it slow down before the
 *  top; downhill it is the slope that changes the speed (after the example of RollerCoaster.js: a little of the climb is
 *  taken off, a little of the fall is added), between a slowest and a quickest that is still good for looking. */
export function paceOf(ride){
 const {q,marks:m,length}=ride,n=q.length-1,h=length/n,v=[9.4],near=(d,c,w)=>Math.exp(-(((d-c)/w)**2));
 for(let i=1;i<=n;i++){
  const d=i*h,slope=q[i].f[1],chain=11.2-3*near(d,m.turn+2,8)-1.6*near(d,m.street+9,9)-2*near(d,m.castle+16,17);
  const free=sqrt(max(1,v[i-1]**2-2*4.1*slope*h-.0085*v[i-1]**2*h)),hold=max(chain,free);
  v.push(min(18.5,hold>v[i-1]?hold:max(hold,v[i-1]-.5*h)))
 }
 // Never a step in the speed: evened out twice, and the brakes begin before the street.
 let s=v.map((c,i)=>{const e=soft((length-i*h)/30);return min(c,12.5)+(c-min(c,12.5))*e});
 for(let k=0;k<3;k++){const w=round(4/h);s=s.map((_,i)=>{let a=0,c=0;for(let j=max(0,i-w);j<=min(n,i+w);j+=2){a+=s[j];c++}return a/c})}
 return d=>{const e=max(0,min(1,d/length))*n,i=min(n-1,floor(e));return s[i]+(s[i+1]-s[i])*(e-i)}
}
/** Is there room beside and under the ride for something round, r wide and h high, standing on the ground? */
export function clearOf(ride,x,z,r,h){
 if(x<ride.x0-20||x>602||z<-118||z>2)return true;
 const q=ride.q;for(let i=0;i<q.length;i+=4){const [a,b,c]=q[i].p;if(b-2<h&&hypot(a-x,c-z)<r+2.4)return false}return true
}
