import {glideSchedule,smootherstep as ease} from '../lib/paper-motion.js';
import {skyRide,poseAt,paceOf} from './ride.js';
import {ruler,stiffness,between} from './steady.js';
export {ease};
// City open data, EPSG:3776 with 31000 E and 5932000 N removed.
// Each district is a rigid rotation and a single horizontal scale. Inter-district
// mileage is compressed. This holiday train does not follow an actual railway.
const rad=Math.PI/180;
export function district(E,N,x,z,scale,angle){
 const a=Math.cos(angle)*scale,b=Math.sin(angle)*scale;
 function point(e,n){return [x+a*(e-E)+b*(n-N),z+b*(e-E)-a*(n-N)]}
 return Object.assign(point,{scale,yaw:-angle,local:(X,Z)=>[E+((X-x)*a+(Z-z)*b)/scale**2,N+((X-x)*b-(Z-z)*a)/scale**2]})
}
export const ua=district(135,325,28,6,.19,.61);
export const gb=district(8075,4674,449,-10,.156,Math.PI-.456);
// Two stretches were taken out: "cut", between the hockey crowd and the old school, and the
// road between the Gold Bar tanks and the square ("closer" is both). Whatever stood beyond
// moved up, so the line simply runs on.
export const cut=105,closer=18+cut;
export const sq=district(101,3505,737.52-closer,-9.55,.235,0);
export const lastX=813-closer,fallX=554-cut,fallZ=-10,market=716-closer;
// Survey control points. Third value is the slope dz/dx, in the paper frame.
const A=(e,n,dir=0)=>[...ua(e,n),Math.tan(.61-dir*rad)];
const G=(e,n,dir=26.127)=>[...gb(e,n),Math.tan(dir*rad-.456)];
const align=[
 [-32,0,0],[10,0,0],[18,1.2,.29],
 A(135,325),A(340,325),A(400,325),A(423,326,13),A(448,347,63),A(455,386,90),A(455,489,90),A(460,524,65),A(483,545,13),
 A(540,548),A(613,548),A(650,552,18),A(668,575,79),A(670,605,90),A(671,647,87),A(676,677,75),A(685,703,61),
 A(699,725,63),A(709,752,87),A(718,781,51),A(742,799,43),A(755,821,79),A(761,851,70),A(796,898,28),A(856,914,5),
 // Over the river on the High Level Bridge, dead straight.
 [213,-7,0],[319,-7,0],
 // South bank, Kinsmen, Rossdale bend, Muttart, the eastern ravines.
 [334,-4,.06],[356,-6,-.12],[380,-9.5,-.1],[402,-10.9,-.02],
 // Along the warm outfall with the full wheelbase on the tangent, then the original digester curve.
 ...[[530,-10.98,0],[561,-10.98,0],[568,-14.2,-1.12],[574.4,-23.4,-1.24],[582.5,-31.6,-.62]].map(([x,...k])=>[x-cut,...k]),G(7808,4634,0),G(7736,4639,0),G(7700,4641,9),
 G(7664,4659,42),G(7646,4688,69),
 // Through the magic valley and out again at the first corner of Queen Mary Park.
 ...[[623.5,-32.3,.3],[629,-31.4,.06],[678,-30.6,.12]].map(([x,...k])=>[x-cut,...k]),
 ...[[704,-26,.79],[721,1,1.08],[730,4,-.38],[738,-.86,-.52],[744,-3.2,-.1],[748,-3.24,.04],
 [752,-2.49,.44],[760,4,.46],[772,7,0],[795,0,0],[845,0,0]].map(([x,z,m])=>[x-closer,z,m])
];
// The campus beyond the first stop is out. What lies west of SEAM on this map (the campus from the beginning to the two
// bears) moves up as one sheet, by HOP; what lies from GATE on stays where it is; and the train drives from the one to the
// other on a stretch of its own, past City Centre (downtown.js). Everything is still laid out on the old map, with rail()
// and railZ() for the line on it. Where a thing really stands says moved(); paper.js carries it there (joinUp).
export const SEAM=97,GATE=183,HOP=[42,-14.3];
/** From the map to the page: [x, z], or nothing for what is out. Far behind, the town goes on without a gap. */
export const moved=(x,z=0)=>x<SEAM?[x+HOP[0],z+HOP[1]]:x>=GATE||z<-42&&x>SEAM+HOP[0]?[x,z]:null;
/** The picture fills the window. Up to this shape it only shows more to the left and right; a longer one is cropped above and below. */
export const WIDEST=2.4,CARD=4/3;
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
/** One line through such points: depth and heading at every x. */
function lay(align){
 const bends=align.slice(1).map(([bx,bz,n],i)=>{const [ax,az,m]=align[i],w=bx-ax,a=m*w;return {ax,az,bx,w,a,b:3*(bz-az)-2*a-n*w,c:2*(az-bz)+a+n*w}});
 const west=align[0][0],first=Array.from({length:Math.ceil(align[align.length-1][0]-west)+1},(_,k)=>{let j=0;while(j<bends.length-1&&bends[j].bx<west+k)j++;return j});
 const at=x=>{let j=x<=west?0:first[Math.min(first.length-1,Math.floor(x-west))]??0;while(j<bends.length-1&&bends[j].bx<x)j++;return bends[j]};
 return {
  rail(x){const {ax,az,w,a,b,c}=at(x),u=clamp((x-ax)/w,0,1);return {x,z:az+u*(a+u*(b+c*u)),yaw:-Math.atan((a+u*(2*b+3*u*c))/w)}},
  /** Only the depth of the line at x, for the many places that ask nothing else. */
  railZ(x){const {ax,az,w,a,b,c}=at(x),u=clamp((x-ax)/w,0,1);return az+u*(a+u*(b+c*u))}
 }
}
/** The line on the map, for everything that is laid out beside it. */
export const {rail,railZ}=lay(align);
// And the line the train drives. At both joints it has the very place and heading of the map.
const START=HOP[0],LEFT=95,RIGHT=186,joint=(x,[a,b]=[0,0])=>[x+a,railZ(x)+b,-Math.tan(rail(x).yaw)];
export const {rail:way,railZ:wayZ}=lay([...align.filter(p=>p[0]<LEFT).map(([x,z,m])=>[x+HOP[0],z+HOP[1],m]),joint(LEFT,HOP),
 [148,-5.3,-.2],[160,-6.2,0],[177,-6.3,-.12],joint(RIGHT),...align.filter(p=>p[0]>RIGHT)]);
// Distance, not world X, turns both axles and drives the sound scheduler.
const steps=64,plain=[0];
for(let i=1,z=wayZ(START);i<=(lastX-START+32)*steps;i++){
 let p=way(START+i/steps);plain.push(plain[i-1]+Math.hypot(1/steps,p.z-z));z=p.z
}
const plainMile=x=>{if(x<=START)return x-START;const v=(x-START)*steps,k=Math.floor(v);return plain[k]+(plain[k+1]-plain[k])*(v-k)};
const plainX=s=>{
 if(s<=0)return s+START;
 let a=0,b=plain.length-1;
 while(b-a>1){const m=(a+b)>>1;if(plain[m]<s)a=m;else b=m}
 return START+(a+(s-plain[a])/(plain[b]-plain[a]))/steps
};
// The line over the floating islands, see ride.js.
export const ride=skyRide(way,plainMile);
const rideEnd=ride.from+ride.length,ridePace=paceOf(ride);
const onRide=s=>poseAt(ride,s-ride.from);
export const riding=s=>s>ride.from&&s<rideEnd;
export function mileage(x){
 const s=plainMile(x);
 return s<=ride.from?s:s>=ride.from+ride.skipped?s+ride.length-ride.skipped:ride.from+(s-ride.from)*ride.length/ride.skipped
}
/** World x along the plain track. On the ride it only says how far along we are. */
export const abscissa=s=>s<=ride.from?plainX(s):s>=rideEnd?plainX(s-ride.length+ride.skipped):ride.x0+(ride.x1-ride.x0)*(s-ride.from)/ride.length;
/** The street line as if there were no ride: the town below is laid out along it. */
export const street=s=>way(plainX(s)),streetLength=()=>total-ride.length+ride.skipped;
export const onLine=s=>riding(s)?onRide(s):{y:0,pitch:0,roll:0,...way(abscissa(s))};
export const visits=[
 // At the corner with the two bears, three seconds after the great poster on the Butterdome.
 {name:'University of Alberta',x:82.6+START,photos:['campus','wanted']},
 {name:'Gold Bar Wastewater Treatment Plant',x:fallX-1.05,photos:['river','ice']},
 {name:'Queen Mary Park',x:748-closer,photos:['street','gables','balcony']},
 {name:'',x:lastX,photos:[]}
];
// Leg 2 has a rest in the middle of the river, for the fireworks.
// The owner first said three seconds to Rogers Place, then found City Centre worth a longer look, and took the clock off.
export const bridge={from:214,to:318,mid:266,arrive:18,wait:6.6};
/** The wanted poster, to the left of the Butterdome: the middle of it along the line, and the pace past it. The train
 *  neither stops nor crawls (the owner): it only goes a little slower, and only there. */
const dome=mileage(ua(301,325)[0]+START);export const poster={at:dome-19.4,dome,pace:5.8};
// The first leg by pace: off, along the campus, a little slower past the poster, and the moment the engine has left its
// second mast behind (within half a second) on at the same even pace as before, past the Butterdome and to the stop.
const first=(()=>{
 const to=mileage(visits[0].x),hz=240,{at,pace:slow}=poster,v=[];let q=0,w=0,t=0;
 while(q<to-.004&&t<60){
  const want=t<.65?0:Math.min(7.3-(7.3-slow)*ease(at-20,at-9,q)+(7.3-slow)*ease(at+7.6,at+8.4,q),Math.sqrt(2*5*Math.max(0,to-q))+.03);
  w+=clamp(want-w,-4.6/hz,(q>at?12:2.3)/hz);q+=w/hz;t+=1/hz;v.push(w)
 }
 // No corner in the pace anywhere: an average over half a second, then the sum.
 const n=v.length+48,sum=[0];for(let i=0;i<n;i++){let a=0;for(let k=-48;k<=48;k+=4)a+=v[i+k-24]??0;sum.push(sum[i]+a)}
 const seconds=Math.round(n/hz*20)/20;return {seconds,curve:u=>{const x=clamp(u/seconds,0,1)*n,i=Math.min(n-1,Math.floor(x));return (sum[i]+(sum[i+1]-sum[i])*(x-i))/sum[n]}}
})();
export const durations=[first.seconds,19.6+bridge.arrive+bridge.wait,37,17];
let a=0,s=0;
export const legs=visits.map(({x},i)=>{
 const duration=durations[i],to=mileage(x),run=to-s;
 const glide=(duration,o={})=>glideSchedule({duration,fps:240,holdStart:.65,easeIn:3.4,easeOut:4.8,holdEnd:0,dips:[],...o});
 let curve=i?glide(duration):first.curve;
 if(i===1){
  const half=(mileage(bridge.mid)-s)/run,on=glide(bridge.arrive,{holdStart:.3,easeIn:2.6,easeOut:4}),back=bridge.arrive+bridge.wait,off=glide(duration-back,{holdStart:.05});
  curve=u=>u<bridge.arrive?half*on(u):u<back?half:half+(1-half)*off(u-back)
 }
 if(i===2){
  // The pace of the ride from end to end, nine and a half on the street behind it, and no step between the two.
  const n=2400,q=[0],pace=e=>{const v=ridePace(e-ride.from);return (v+(9.4-v)*ease(rideEnd,rideEnd+20,e))/9.4};
  for(let j=1;j<=n;j++)q.push(q[j-1]+1/pace(s+run*(j-.5)/n));
  const from=s,glideBy=glide(duration);
  curve=u=>{const w=glideBy(u)*q[n];let a=0,b=n;while(b-a>1){const m=(a+b)>>1;if(q[m]<w)a=m;else b=m}return (a+(w-q[a])/(q[b]-q[a]))/n}
 }
 const l={start:a,end:a+duration,from:s,to,curve,run};a+=duration;s=to;return l
});
export const end=a,total=s;
export function distance(t){
 const l=legs.find(k=>t<=k.end);
 return l?l.from+l.run*l.curve(Math.max(0,t-l.start)):total
}
export const position=t=>abscissa(distance(t));
export function speed(t){
 const l=legs.find(k=>t<=k.end);if(!l||t===l.end)return 0;
 const at=u=>l.run*l.curve(clamp(u-l.start,0,l.end-l.start));return Math.max(0,(at(t+.018)-at(t-.018))/.036)
}
export function passTimeForX(v){
 if(v<=START)return -6;
 let lo=0,hi=end;for(let i=0;i<20;i++){const mid=(lo+hi)*.5;if(position(mid)<v)lo=mid;else hi=mid}return (hi+lo)*.5
}
/** When the middle of the train is s along the line. */
export function timeAt(s){let lo=0,hi=end;for(let i=0;i<26;i++){const m=(lo+hi)/2;if(distance(m)<s)lo=m;else hi=m}return (lo+hi)/2}
export const waterMix=x=>ease(fallX-38,fallX-4,x)-ease(fallX+5,fallX+30,x);
// Dolly keys: world x, yaw, down angle, boom, look height, depth and lateral lead.
const at=(e,n)=>ua(e,n)[0];
// Keep the window line and the wheels in the same shot as the façades.
// The boom follows the carriage chord through changes of heading.
const shots=[
 ...[[0,0,2,20.6,3.18,0,0],[16,1,14,38,3.3,-2,0],[33,-18,17,44,3.8,-3,.4],[54,-25,14,43,4,-4,.8],
 [at(416,326),-7,17,47,3.6,-2,0],[at(455,442),40,19,46,3.6,-2,0]].map(([x,...k])=>[x+START,...k]),
 // Past City Centre: a step back and a little lower, until the tower and the glass bridge are in the picture.
 [144,24,17,50,4.6,-4,1.5],[158,12,14,53,5.6,-6,1],[175,13,15,52,5,-5,1],[at(790,894),19,18,47,3.5,-2,0],
 [213,6,15,50,3.6,-3,.6],[266,-2,11,56,4.4,-2,.6],[336,6,16,49,2.9,-5,1],[357,14,18,53,3,-6,0],[384,4,16,47,3,-3,0],[408,0,18,47,3,-3,0],[425,-6,17,43,2.5,-1,0],
 [fallX-1.05,15,10.2,42.5,2.5,4.2,-.2],...[[562,24,17,41,1.4,2,0],[572,36,20,49,3,-2,0],[584,21,20,48,3,0,0],
 [601,14,22,51,2.9,2,0],[610,4,22,51,3,1,0],[618,-3,20,48,3.1,-1,0]].map(([x,...k])=>[x-cut,...k]),
 ...[[706,-16,19,47,3.4,-2,0],[723,-29,20,48,3.4,-2,1],[734,7,18,51,4,-4,3],[748,-23,7,44,4,-4,-.3],
 [769,20,12,56,5,-1,0],[788,9,8,58,10,0,0],[813,0,.6,70,16.4,0,0]].map(([x,...k])=>[x-closer,...k])
];
// The ground path and the itinerary remain the source of truth, even aloft.
// Freeze the drive rods after one free turn, independent of render history.
// The train lifts off by itself when the year has been written in the sky: a spell, see spell.js.
const rest=legs[1].start+bridge.arrive,off=rest+bridge.wait,down=legs[1].end-2.46;
/** The rest in the middle of the river, in travel seconds. */
export const gaze={from:rest,to:off};
export const flight={charge:off-2.3,off,down};
export const airborne=t=>ease(off,off+.8,t)-ease(down-.65,down,t);
function freewheel(t){
 const u=Math.max(0,t-off),r=Math.max(0,t-down);
 return speed(off)*.58*(1-Math.exp(-u/.58))+speed(down)*.2*(1-Math.exp(-r/.2))
}
// Seen from: [distance along the ride, round, down, away, above the train, to the right of it]. The camera leans with
// nothing: the horizon stays level. From the first climb to the square it turns one way only, slowly; the rest of the ride
// is coming closer, stepping back, rising, and looking ahead to what comes next.
const rideViews=(m=>[[-10,15,10,43,3,0],[12,17.6,8,50,5,4],[38,20.4,4,62,8,7],[66,19.6,5,68,8,6],[m.street+8,17,9,62,5,5],[m.second+10,13.5,8,62,8,3],[m.turn-8,10,6,74,10,4],[m.castle+12,5.5,5,78,10,5],[m.cloud,2,5,75,7,4],[m.drop+16,-2,8,68,1,-2],[m.bay+12,-5,13,60,2,-3],[m.dive+6,-8,11,60,1,0],[m.dive+34,-11,8,58,1,2],[m.exit+6,-14,12,54,3,3],[ride.length+16,-17,17,48,3,1]])(ride.marks);
function rideShot(d){let i=1;while(i<rideViews.length-1&&rideViews[i][0]<d)i++;const at=k=>rideViews[Math.max(0,Math.min(rideViews.length-1,k))],[p,a,b,q]=[at(i-2),at(i-1),at(i),at(i+1)],w=b[0]-a[0],u=clamp((d-a[0])/w,0,1);
 // Hermite between the views, so the camera never stops at one.
 return [1,2,3,4,5].map(k=>{const m0=(b[k]-p[k])/(b[0]-p[0]||1)*w,m1=(q[k]-a[k])/(q[0]-a[0]||1)*w;return (2*u**3-3*u*u+1)*a[k]+(u**3-2*u*u+u)*m0+(3*u*u-2*u**3)*b[k]+(u**3-u*u)*m1})}
function follow(t){
 const travel=distance(t),place=onLine(travel),{x,z,yaw:heading}=place,far=abscissa(travel);
 let j=1;while(j<shots.length-1&&shots[j][0]<far)j++;
 const a=shots[j-1],b=shots[j],u=ease(a[0],b[0],far);
 let [,angle,pitchDeg,dist,y,depth,lead]=a.map((v,k)=>v+(b[k]-v)*u);
 // A step back for the whole height of the poster, and in again for the stop.
 const roof=ease(poster.at-27,poster.at-9,travel)-ease(dome+7,dome+33,travel);
 y+=6.2*roof;dist+=12*roof;pitchDeg-=3*roof;
 const behind=onLine(travel-6.6),ahead=onLine(travel+6.6);
 const chord=Math.atan2(behind.z-ahead.z,ahead.x-behind.x);
 const sky=ease(off-.9,off+3.4,t)-ease(down+.05,down+2.45,t),air=airborne(t);
 // Step back on the bridge until the river, the city and the whole sky are in the picture.
 const watch=ease(rest-7.4,rest-1.1,t)-ease(off-.6,off+3.6,t);
 const thrill=ease(ride.from-6,ride.from+18,travel)-ease(rideEnd-12,rideEnd+16,travel);
 const up=ease(off,off+4.6,t)-ease(down-4.39,down,t);
 const fly=up*(14.3+.68*Math.sin((t-off+3.6)*1.57)+1.03*Math.cos((t-off+3.6)*.68));
 const wheel=travel-distance(Math.min(down,Math.max(off,t)))+distance(off)+freewheel(t);
 const far1=travel+20,fore=riding(far1)?way(plainX(far1)):onLine(far1),aft=onLine(travel-20); // it flies along the street, not up the lift
 const flightYaw=Math.atan2(aft.z-fore.z,fore.x-aft.x);
 const near=ease(rest-2,rest+7,t);pitchDeg+=(6.4-1*near-pitchDeg)*watch;dist+=(94-22*near-dist)*watch;y+=(3+3.8*near-y)*watch;depth*=1-watch;lead+=(1-lead)*watch;
 const [rideYaw,ridePitch,rideDist,rideUp,rideSide]=rideShot(travel-ride.from);
 pitchDeg+=(ridePitch-pitchDeg)*thrill;dist+=(rideDist-dist)*thrill;y+=(rideUp-y)*thrill;depth*=1-thrill;lead+=(rideSide-lead)*thrill;
 // On the way through the air the camera looks a little ahead, over the old school it looks down.
 const ahead1=ease(334,356,far)-ease(376,394,far),below=ease(392,404,far)-ease(420,434,far);const dip=5.6*below;
 const boom=dist+(40+11*up-dist)*sky;
 let base=angle*rad+(chord-angle*rad)*.63*ease(9,16,pitchDeg);
 // From the poster round the corner to the first stop the camera hardly turns with the train: the bend is short and quick.
 const corner=ease(poster.at-32,poster.at-8,travel)*(1-ease(legs[0].to+10,legs[0].to+50,travel));base+=(-.3+.52*ease(dome-7,legs[0].to+5,travel)-base)*corner;
 base+=(-.1-base)*watch;
 // On the ride the train turns and the camera drifts from one view to the next.
 base+=(rideYaw*rad-base)*thrill;
 const yaw=base+(flightYaw*.74+.2+.157*Math.sin(.49*(t-off+67.6))-base)*sky,p=rad*(pitchDeg+sky*(13+11.5*up-pitchDeg)),si=Math.sin(yaw),co=Math.cos(yaw);
 y+=fly+(3.5+.2*up-y)*sky;
 depth*=1-sky;lead+=(-.98+10.2*ahead1-lead)*sky;y-=dip;
 // The lens follows the middle of the last and next few metres, never each twitch of the rail.
 let cx=x,cz=z,cy=place.y;
 if(thrill>0){let a=0,b=0,c=0,w=0;for(let k=-7;k<=7;k++){const p=onLine(travel+k*1.6),g=1-(k/8)**2;a+=p.x*g;b+=p.y*g;c+=p.z*g;w+=g}cx+=(a/w-x)*thrill;cy+=(b/w-cy)*thrill;cz+=(c/w-z)*thrill}
 y+=cy;const lift=fly+place.y;
 const target=[cx+si*depth+co*lead,y,cz+co*depth-si*lead];
 const pos=[target[0]+boom*Math.cos(p)*si,y+boom*Math.sin(p),target[2]+boom*Math.cos(p)*co];
 const stop=Math.max(...visits.slice(0,3).map(v=>1-ease(0,14,Math.abs(far-v.x))));
 // Nose up as it climbs, down a little before the wheels touch, and a slow lean from side to side in between.
 const tilt=.15*(ease(off+.15,off+1.5,t)-ease(off+2.6,off+5,t))-.075*(ease(down-4.6,down-3.2,t)-ease(down-1.5,down-.3,t)),bank=.06*air*Math.sin((t-off)*.95);
 return {x,z,far,heading,roof,tilt,bank,travel,sky,air,lift,fly,watch,thrill,flightYaw,wheel,target,pos,dist:boom,pitchDeg,yaw,open:ease(.5,5.8,t),stop,delta:waterMix(far)}
}
// What the camera does with it: see steady.js. Turning is held back most, coming closer and rising less, and the
// middle of the picture may trail the train by a carriage length in a bend.
const TICKS=20,frames=Array.from({length:Math.ceil(end*TICKS)+1},(_,i)=>follow(Math.min(end,i/TICKS))),calm=(()=>{
 const still=[[0,2.6],...legs.slice(0,3).map(l=>[l.end-1.3,l.end+1.4]),[gaze.from-.6,gaze.to-1.4],[end-2.2,end]];
 const firm=(k,soft)=>frames.map((_,i)=>{const t=i/TICKS;let w=soft;for(const [a,b] of still)w=Math.max(w,k*ease(a-.9,a,t)*(1-ease(b,b+.9,t)));return w});
 const tight=firm(4000,1),free=firm(4000,.35),S=q=>stiffness(q,TICKS),pick=(f,w,q)=>ruler(frames.map(f),w,S(q));
 return {yaw:pick(v=>v.yaw,free,19),pitch:pick(v=>Math.asin((v.pos[1]-v.target[1])/v.dist),free,11),dist:pick(v=>v.dist,tight,8),
  x:pick(v=>v.target[0],tight,3.4),y:pick(v=>v.target[1],tight,4.6),z:pick(v=>v.target[2],tight,4.2)}
})();
export function view(t){
 const v=follow(t),q=Math.max(0,Math.min(end,t))*TICKS,at=k=>between(calm[k],q),yaw=at('yaw'),p=at('pitch'),dist=at('dist'),target=[at('x'),at('y'),at('z')];
 v.pos=[target[0]+dist*Math.cos(p)*Math.sin(yaw),target[1]+dist*Math.sin(p),target[2]+dist*Math.cos(p)*Math.cos(yaw)];
 v.yaw=yaw;v.dist=dist;v.target=target;v.pitchDeg=p/rad;return v
}
