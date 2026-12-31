import {glideSchedule,smootherstep as ease} from '../lib/paper-motion.js';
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
export const gb=district(8075,4674,442,-10,.156,Math.PI-.456);
export const sq=district(101,3505,737.52,-9.55,.235,0);
export const lastX=813,fallX=442,fallZ=-10,bridge=540,brook=-44,market=716;
// Survey control points. Third value is the slope dz/dx, in the paper frame.
const A=(e,n,dir=0)=>[...ua(e,n),Math.tan(.61-dir*rad)];
const G=(e,n,dir=26.127)=>[...gb(e,n),Math.tan(dir*rad-.456)];
const align=[
 [-32,0,0],[10,0,0],[18,1.2,.29],
 A(135,325),A(340,325),A(400,325),A(423,326,13),A(448,347,63),A(455,386,90),A(455,489,90),A(460,524,65),A(483,545,13),
 A(540,548),A(613,548),A(650,552,18),A(668,575,79),A(670,605,90),A(671,647,87),A(676,677,75),A(685,703,61),
 A(699,725,63),A(709,752,87),A(718,781,51),A(742,799,43),A(755,821,79),A(761,851,70),A(796,898,28),A(856,914,5),
 // South bank, Kinsmen, Rossdale bend, Muttart, the eastern ravines.
 [222,-3,.03],[247,-10,-.39],[267,-13,.27],[291,2,.26],[315,-4,-.64],
 [334,-10,.19],[358,-1,.08],[376,-9,-.75],[392,-24.8,-.36],
 // Follow the narrow strip of land along the warm outfall. Leave the full
 // wheelbase on the tangent, then rejoin the original digester curve.
 [398,-24.4,.55],[408,-14.1,.77],[418,-10.98,0],
 [449,-10.98,0],[456,-14.45,-1.24],[462,-25.05,-1.3],
 G(7887,4636,12),G(7851,4634,1),G(7808,4634,0),G(7736,4639,0),G(7693,4639,2),
 G(7661,4650,53),G(7653,4681,88),G(7651,4710,88),G(7640,4741,43),G(7620,4749,0),G(7584,4750,0),
 G(7542,4744,-22),G(7494,4716,-11),
 [535,brook,0],[575,brook,0],[597,-31,.27],[622,-38,-.51],[641,-44,.11],[670,-29,.28],[687,-30,-.2],
 [704,-26,.79],[721,1,1.08],[730,4,-.38],[738,-.86,-.52],[744,-3.2,-.1],[748,-3.24,.04],
 [752,-2.49,.44],[760,4,.46],[772,7,0],[795,0,0],[845,0,0]
];
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
export function rail(x){
 let j=1;while(j<align.length-1&&align[j][0]<x)j++;
 const [ax,az,m]=align[j-1],[bx,bz,n]=align[j],w=bx-ax,u=clamp((x-ax)/w,0,1);
 const a=m*w,b=3*(bz-az)-2*a-n*w,c=2*(az-bz)+a+n*w;
 const z=az+u*(a+u*(b+c*u)),yaw=-Math.atan((a+u*(2*b+3*u*c))/w);
 return {x,z,yaw}
}
// Distance, not world X, turns both axles and drives the sound scheduler.
const steps=64,arc=[0];
for(let i=1,z=0;i<=(lastX+32)*steps;i++){
 let p=rail(i/steps);arc.push(arc[i-1]+Math.hypot(1/steps,p.z-z));z=p.z
}
export function mileage(x){
 if(x<=0)return x;
 const v=x*steps,k=Math.floor(v);return arc[k]+(arc[k+1]-arc[k])*(v-k)
}
export function abscissa(s){
 if(s<=0)return s;
 let a=0,b=arc.length-1;
 while(b-a>1){const m=(a+b)>>1;if(arc[m]<s)a=m;else b=m}
 return (a+(s-arc[a])/(arc[b]-arc[a]))/steps
}
export const onLine=s=>rail(abscissa(s));
export const visits=[
 {name:'University of Alberta',x:ua(709,752)[0],photos:['campus','wanted']},
 {name:'Gold Bar Wastewater Treatment Plant',x:fallX-1.05,photos:['river','ice']},
 {name:'Queen Mary Park',x:748,photos:['street','gables','balcony']},
 {name:'',x:lastX,photos:[]}
];
export const durations=[36,45,66,17];
let a=0,s=0;
export const legs=visits.map(({x},i)=>{
 const duration=durations[i];
 // The outfall now has a full stop. Slow into the tanks and the square.
 const dips=[[{at:.338,width:.077,amount:.706}],[],[{at:.165,width:.052,amount:.23},{at:.9,width:.053,amount:.42}],[]][i];
 const curve=glideSchedule({duration,fps:240,holdStart:.65,easeIn:3.4,easeOut:4.8,holdEnd:0,dips});
 const l={start:a,end:a+duration,from:s,to:mileage(x),curve};a+=duration;s=l.to;return l
});
export const end=a,total=s;
export function distance(t){
 let l=legs.find(k=>t<k.end);
 return l?l.from+(l.to-l.from)*l.curve(Math.max(0,t-l.start)):total
}
export const position=t=>abscissa(distance(t));
export function speed(t){return legs.some(k=>t===k.end)?0:Math.max(0,(distance(t+.018)-distance(t-.018))/.036)}
export function passTimeForX(v){
 if(v<=0)return -6;
 let lo=0,hi=end;for(let i=0;i<20;i++){const mid=(lo+hi)*.5;if(position(mid)<v)lo=mid;else hi=mid}return (hi+lo)*.5
}
export const waterMix=x=>ease(418,437,x)-ease(448,465,x);
// Dolly keys: world x, yaw, down angle, boom, look height, depth and lateral lead.
const at=(e,n)=>ua(e,n)[0];
// Keep the window line and the wheels in the same shot as the façades.
// The boom follows the carriage chord through changes of heading.
const shots=[
 [0,0,2,20.6,3.18,0,0],[16,1,14,38,3.3,-2,0],[33,-18,17,44,3.8,-3,.4],[54,-25,14,43,4,-4,.8],
 [at(416,326),-7,17,47,3.6,-2,0],[at(455,442),40,19,46,3.6,-2,0],
 [at(461,527),32,20,48,3.5,-3,0],[at(540,548),-18,19,49,3.8,-4,0],
 [at(645,550),-4,19,46,3.8,-2,0],[at(670,615),47,18,44,3.8,-2,0],
 [at(676,699),38,17,44,3.6,-2,0],[at(709,752),51,8,42,4.05,-4.7,0],
 [at(756,814),45,19,47,3.7,-2,0],[at(790,894),19,18,47,3.5,-2,0],
 [224,6,16,49,2.9,-5,1],[245,14,18,53,3,-6,0],[275,9,16,47,3,-3,0],
 [300,-17,15,44,3.3,-3,1],[331,28,18,49,2.7,-3,1],[360,0,15,43,3,-3,1],
 [390,30,18,48,3,-3,0],[403,-22,19,47,3,-2,0],[418,-6,17,43,2.5,-1,0],
 [fallX-1.05,27,21,35.94,-.38,5.41,-.63],[450,24,17,41,1.4,2,0],[460,36,20,49,3,-2,0],[472,21,20,48,3,0,0],
 [489,14,22,51,2.9,2,0],[498,4,22,51,3,1,0],[505,1,19,47,3.1,-2,0],[gb(7584,4750)[0],28,14,46,3.5,-4,-2.8],
 [528,31,17,44,3,-2,0],[537,24,16,44,1.9,-2,0],[556,12,13,43,1.35,-2,0],
 [579,-4,17,45,3,-2,0],[603,20,18,45,3.6,-3,0],[628,27,17,49,4.1,-4,1],
 [653,-4,16,48,4.7,-4,0],[682,14,18,47,4,-3,0],[704,-16,18,46,3.6,-2,0],
 [723,-29,20,48,3.4,-2,1],[734,7,18,51,4,-4,3],[748,-23,7,44,4,-4,-.3],
 [764,-24,18,46,3.7,-2,1],[783,15,15,43,3,-2,0],[lastX,9,6,41,5.6,-3,0]
];
// The ground path and the itinerary remain the source of truth, even aloft.
// Freeze the drive rods after one free turn, independent of render history.
const off=61.6,down=78.54;
export const airborne=t=>ease(off,off+.8,t)-ease(down-.65,down,t);
function freewheel(t){
 const u=Math.max(0,t-off),r=Math.max(0,t-down);
 return speed(off)*.58*(1-Math.exp(-u/.58))+speed(down)*.2*(1-Math.exp(-r/.2))
}
export function view(t){
 const travel=distance(t),{x,z,yaw:heading}=onLine(travel);
 let j=1;while(j<shots.length-1&&shots[j][0]<x)j++;
 const a=shots[j-1],b=shots[j],u=ease(a[0],b[0],x);
 let [,angle,pitchDeg,dist,y,depth,lead]=a.map((v,k)=>v+(b[k]-v)*u);
 const roof=ease(28,45,x)-ease(61,74,x);
 y+=2.66*roof;depth-=.7*roof;lead+=(54-x)*.24*roof;dist-=.65*roof;
 const behind=onLine(travel-6.6),ahead=onLine(travel+6.6);
 const chord=Math.atan2(behind.z-ahead.z,ahead.x-behind.x);
 const sky=ease(56.6,60,t)-ease(78.59,80.99,t),air=airborne(t);
 const up=ease(off,65.6,t)-ease(74.15,down,t);
 const lift=up*(14.3+.68*Math.sin((t-64)*1.57)+1.03*Math.cos((t-64)*.68));
 const wheel=travel-distance(Math.min(down,Math.max(off,t)))+distance(off)+freewheel(t);
 const fore=onLine(travel+20),aft=onLine(travel-20);
 const flightYaw=Math.atan2(aft.z-fore.z,fore.x-aft.x);
 const boom=dist+(42.3+10*up-dist)*sky;
 const base=angle*rad+(chord-angle*rad)*.63*ease(9,16,pitchDeg);
 const yaw=base+(flightYaw*.74+.2+.157*Math.sin(.49*t)-base)*sky,p=rad*(pitchDeg+sky*(13+26*up-pitchDeg)),si=Math.sin(yaw),co=Math.cos(yaw);
 y+=lift+(5.16-.56*up-y)*sky;
 depth*=1-sky;lead+=( -.98-lead)*sky;
 const target=[x+si*depth+co*lead,y,z+co*depth-si*lead];
 const pos=[target[0]+boom*Math.cos(p)*si,y+boom*Math.sin(p),target[2]+boom*Math.cos(p)*co];
 const stop=Math.max(...visits.slice(0,3).map(v=>1-ease(0,14,Math.abs(x-v.x))));
 return {x,z,heading,roof,travel,sky,air,lift,flightYaw,wheel,target,pos,dist:boom,pitchDeg,yaw,open:ease(.5,5.8,t),stop,quad:ease(135,152,x)-ease(168,182,x),delta:waterMix(x)}
}
