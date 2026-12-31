import {glideSchedule,smootherstep as ease} from '../lib/paper-motion.js';
export {ease};
export const visits=[
 {name:'Queen Mary Park',x:31,photos:['street','gables','balcony']},
 {name:'University of Alberta',x:106,photos:[null]},
 {name:'Gold Bar Wastewater Treatment Plant',x:161,photos:['river']},
 {name:'2027',x:188,photos:[]}
];
export const durations=[12,24,18,11];
let a=0,x=0;
export const legs=visits.map(({x:b},i)=>{
 const duration=durations[i], curve=glideSchedule({duration,fps:240,holdStart:.65,easeIn:2.8,easeOut:3.1,holdEnd:0});
 const l={start:a,end:a+duration,from:x,to:b,curve};x=b;a+=duration;return l;
});
export const end=a;
export function position(t){
 let l=legs.find(k=>t<k.end)||legs.at(-1);
 return t>=end?188:l.from+(l.to-l.from)*l.curve(Math.max(0,t-l.start));
}
export function speed(t){return legs.some(k=>t===k.end)?0:Math.max(0,(position(t+.018)-position(t-.018))/.036)}
// Inverse passage time, adapted from 02-pencil-ski for the locomotive.
export function passTimeForX(v){
 if(v<=0)return -6;
 let lo=0,hi=end;for(let i=0;i<19;i++){const mid=(lo+hi)*.5;if(position(mid)<v)lo=mid;else hi=mid}return (hi+lo)*.5
}
export function view(t){
 const x=position(t),open=ease(.45,5.8,t),bridge=ease(46,64,x)-ease(82,100,x),delta=ease(149,161,x)-ease(165,180,x),finish=ease(173,188,x);
 const town=ease(13,23,x)-ease(36,45,x), capital=ease(32,43,x)-ease(47,58,x), quad=ease(92,101,x)-ease(110,118,x);
 const close=ease(155,161,x)-ease(161,168,x);
 const stop=ease(20,31,x)-ease(32,43,x)+ease(94,106,x)-ease(106,119,x);
 const yaw=(32*open-22*delta-18*bridge-18*finish-14*stop)*Math.PI/180,pitchDeg=2+20*open+2*bridge-1*delta-8*finish+5*stop;
 const dist=20.6+11.2*open+15*bridge+11.8*delta-7.66*close+6.43*town+8.8*capital+7.49*quad;
 const y=3.18-.68*open-2.53*bridge-2.88*delta+.69*finish+1.42*town+1.19*capital+1.69*quad, z=-1.9*open+8.06*delta-.72*close-3.76*stop;
 const target=[x+.32*open-.987*stop,y,z], p=pitchDeg*Math.PI/180;
 return {pos:[target[0]+dist*Math.cos(p)*Math.sin(yaw),y+dist*Math.sin(p),z+dist*Math.cos(p)*Math.cos(yaw)],target,dist,pitchDeg,yaw,bridge,open,x,stop,town,quad};
}
