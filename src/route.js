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
 [334,-10,.19],[358,-1,.08],[376,-9,-.75],[395,-26,-.46],[413,-23.1,0],
 [435,-23.1,0],[456,-23.1,0],[460,-24.5,-.63],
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
 {name:'University of Alberta',x:ua(709,752)[0],photos:[null]},
 {name:'Gold Bar Wastewater Treatment Plant',x:gb(7584,4750)[0],photos:['river']},
 {name:'Queen Mary Park',x:748,photos:['street','gables','balcony']},
 {name:'',x:lastX,photos:[]}
];
export const durations=[36,58,53,17];
let a=0,s=0;
export const legs=visits.map(({x},i)=>{
 const duration=durations[i];
 // Ease through the outfall panorama and the turn into the market square.
 const dips=[[],[{at:.75,width:.047,amount:.62}],[{at:.879,width:.066,amount:.42}],[]][i];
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
const shots=[
 [0,0,2,20.6,3.18,0,0],[16,6,29,39,2,-2,0],[33,-14,43,51,2.8,-2,.4],[54,-26,34,51,2.6,-3,.8],
 [at(416,326),-5,41,51,2.5,-2,0],[at(455,442),41,43,49,2.5,0,0],
 [at(461,527),32,54,62,2,-4,0],[at(540,548),-19,50,66,2.6,-9,-3],
 [at(645,550),-2,45,51,2.2,0,0],[at(670,615),48,46,50,2.7,0,0],
 [at(676,699),39,49,54,2.1,0,0],[at(709,752),51,8,42,4.05,-4.7,0],
 [at(756,814),47,50,50,2.2,0,0],[at(790,894),19,48,53,2.3,0,0],
 [224,6,37,56,1,-6,1],[245,13,43,59,2,-7,0],[275,9,35,53,1,-3,0],
 [300,-17,39,50,2,-3,1],[331,28,51,55,1,-2,1],[360,0,39,47,1,-2,1],
 [393,37,48,55,1,-3,0],[414,15,45,49,1,0,1],[428,4,46,55,1,4,0],
 [442,2,37,46,-.4,13.85,0],[458,13,49,54,1.5,2,0],[472,21,51,48,1,0,0],
 [489,14,56,62,1.5,4,0],[498,-9,58,63,1.3,1,0],[505,2,45,54,1.6,-2.2,0],[visits[1].x,28,9,46,3.5,-4,-2.8],
 [528,31,41,50,1,-2,0],[537,24,32,46,0,-2,0],[556,12,23,47,.8,-2,0],
 [579,-4,43,50,2,-1,0],[603,20,47,53,2.1,-3,0],[628,27,48,56,2.8,-4,1],
 [653,-4,46,55,2,-4,0],[682,14,49,54,2,-3,0],[704,-16,45,51,2,-1,0],
 [723,-29,48,53,2,0,1],[734,7,49,61,2,-5,6],[748,-23,7,44,4,-4,-.3],
 [764,-24,43,47,2,-2,1],[783,15,33,44,1.4,-2,0],[lastX,9,6,41,5.6,-3,0]
];
export function view(t){
 const travel=distance(t),{x,z,yaw:heading}=onLine(travel);
 let j=1;while(j<shots.length-1&&shots[j][0]<x)j++;
 const a=shots[j-1],b=shots[j],u=ease(a[0],b[0],x);
 const [,angle,pitchDeg,dist,y,depth,lead]=a.map((v,k)=>v+(b[k]-v)*u);
 const boom=dist*(1+.235*ease(17,48,pitchDeg));
 const yaw=rad*angle,p=rad*pitchDeg,si=Math.sin(yaw),co=Math.cos(yaw);
 const target=[x+si*depth+co*lead,y,z+co*depth-si*lead];
 const pos=[target[0]+boom*Math.cos(p)*si,y+boom*Math.sin(p),target[2]+boom*Math.cos(p)*co];
 const stop=Math.max(...visits.slice(0,3).map(v=>1-ease(0,14,Math.abs(x-v.x))));
 return {x,z,heading,travel,target,pos,dist:boom,pitchDeg,yaw,open:ease(.5,5.8,t),stop,quad:ease(135,152,x)-ease(168,182,x),delta:waterMix(x)}
}
