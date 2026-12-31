// The last station: a hall of glass and card with its clock at midnight, towers of every height
// round it and a canopy along the platform. The front looks to the line.
import {PI,snow} from '../paper.js';
import {pal,cream,warm,tiles,fine,curve,turn,hole,door,band,lamps,finial,hat,wave,blob,flight,star,eaves,cypress} from './kit.js';
const {sin,cos,abs,min,max,pow,round}=Math;
export const terminal=k=>{
 k.mark(-25,-8.4,25,8.4);const wall=[...pal.white,'#ffeccb','#ffdfe8'],gold='#f2bf4c';
 // Platform and steps.
 k.box('#cdb7e6',0,0,1.4,49,.7,13);k.box('#fff3df',0,.7,1.4,49.6,.22,13.4);k.box(snow,0,.92,-1,49,.12,8);
 const skin=(x,y,z,w,h,d,p,o={})=>turn(k,tiles(p,13,'#ffffff'),[x,y,z],fine([[1,0],[1,h]],1.05),{n:max(18,round((w+d)*1.2)),sx:w/2,sz:d/2,sq:6,...o});
 // The great hall: a rose of glass under a barrel of light.
 skin(0,.9,-1.6,19,13,9,wall);wave(k,[0,13.9,-1.6],19,9,u=>9.4*pow(max(0,1-u*u),.5),pal.violet,{over:.8,nu:34,curl:.3});
 {const Z=3.05,cx=0,cy=11.6,R=7.4,N=30;for(const [r0,r1,z,c] of [[R,R+.9,.42,'#ffffff'],[R+.9,R+1.35,.24,gold]])for(let i=0;i<N;i++){const a=i/N*PI*1.0,b=(i+1)/N*PI,P=(t,r)=>[cx+r*cos(t),cy+r*sin(t),Z+z];k.quad(c,P(a,r0),P(a,r1),P(b,r1),P(b,r0));if(r0===R)k.dot(...P(a,R+.45).map((v,j)=>j===2?v+.15:v),.11,['#ffe8ad','#ff8fc6','#8ef4e3'][i%3])}
  // Dark panes behind the station clock, in a frame of pale bars. The clock itself hangs in front (clock.js).
  for(let i=0;i<N;i++){const a=i/N*PI,b=(i+1)/N*PI;k.tri(i%2?'#2b3168':'#262b5d',[cx,cy,Z+.1],[cx+R*cos(a),cy+R*sin(a),Z+.1],[cx+R*cos(b),cy+R*sin(b),Z+.1])}
  for(let i=-4;i<=4;i++){const x=i*1.62,h=Math.sqrt(max(0,R*R-x*x));k.box('#d9cfe6',x,cy,Z+.18,.17,h,.12)}for(let j=1;j<5;j++){const y=j*1.55,w=Math.sqrt(max(0,R*R-y*y));k.box('#d9cfe6',cx,cy+y,Z+.18,w*2,.17,.12)}
  // A lamp to each side washes the bars with warm light.
  for(const e of [-1,1]){k.box('#2b2333',e*5.75,cy+2.1,Z+.5,.34,.8,.4);k.dot(e*5.75,cy+3.1,Z+.75,.34,'#ffc36a');k.dot(e*5.75,cy+1.9,Z+.75,.26,'#ffb04a')}
  k.box('#ffffff',0,cy-.5,Z+.2,17,.6,.7);
  for(let i=0;i<7;i++){const x=(i-3)*2.45;k.die('#ffffff',x,.9,Z+.1,[[-1.12,0],[1.12,0],[1.12,6.4],...Array.from({length:7},(_,j)=>[1.12*cos((j+1)/8*PI),6.4+1.12*sin((j+1)/8*PI)]),[-1.12,6.4]],.3);k.die(i===3?'#7446c8':warm[i%3],x,.9,Z+.22,[[-.86,0],[.86,0],[.86,6.4],...Array.from({length:7},(_,j)=>[.86*cos((j+1)/8*PI),6.4+.86*sin((j+1)/8*PI)]),[-.86,6.4]],.24);k.box('#ffffff',x,.9,Z+.42,.1,7,.08);for(const y of [3.2,5.4])k.box('#ffffff',x,y,Z+.42,1.7,.1,.08)}}
 // The clock tower.
 const T=turn(k,tiles(wall,9,'#ffb9c9'),[0,14,-4],fine([[3.9,0],[3.7,19]],1.05),{n:24,sq:5});for(const y of [8.8,18.2])band(k,'#ffffff',T,y,3.8,.7,.6,{n:24,sq:5});for(const a of [0,PI/2,-PI/2,PI])hole(k,T,a,3.4,1.9,4);
 // Its face is the same clock, smaller.
 hat(k,'cone',[0,33,-4],4.6,13,pal.violet,{n:24});star(k,0,49.4,-4,1.5);for(const [x,z] of [[-3.4,-.8],[3.4,-.8],[-3.4,-7.2],[3.4,-7.2]]){turn(k,'#ffffff',[x,30,z],[[.7,0],[.7,3.2]],{n:10});hat(k,'cone',[x,33.2,z],.8,3.6,pal.rose,{frost:.6,n:10})}
 // Wings with waving roofs, and pavilions at both ends.
 for(const e of [-1,1]){const s=skin(e*15.6,.9,-2.4,12.4,8.4,7.6,e<0?pal.pink:pal.mint);const S={...s,at:(a,t,o=0)=>{const q=s.at(a,t);return [q[0]+o*sin(a),q[1],q[2]+o*cos(a)]},rad:()=>5};for(let i=0;i<4;i++)hole(k,S,Math.atan2((i-1.5)*2.6,3.8),1.1,1.7,4.6);wave(k,[e*15.6,9.3,-2.4],12.4,7.6,u=>3.8*pow(abs(cos(u*PI*1.5)),1)+.9,e<0?pal.red:pal.violet,{over:.9,nu:30});
  for(const [x,z,r,h,p,ro,rp,rh] of [[e*22.6,-1.4,2.7,17,wall,'bell',e<0?pal.mint:pal.rose,9.6],[e*10,-4.6,2,24,e<0?pal.mint:pal.pink,'cone',pal.red,10],[e*19.4,-5.6,1.8,21,wall,'cone',pal.violet,8.6]]){const t=turn(k,tiles(p,11,'#ffffff'),[x,.9,z],fine(curve([[r*1.1,0],[r,2],[r*.97,h*.6],[r*1.08,h]],4),1),{n:18});for(let j=0;j<round(h/5.4);j++)for(let i=0;i<5;i++)hole(k,t,i/5*2*PI+j*.6,h*(j+.34)/round(h/5.4),min(1.5,r*.5),2.4);band(k,cream,t,h*.55,r,.45,.7);lamps(k,x,1.5+h*.55,z,r+.7,round(r*5));hat(k,ro,[x,.9+h,z],r*1.1,rh,rp)}
  // Canopy of the platform: fans of card on gilded columns.
  for(let i=0;i<4;i++){const x=e*(3.4+i*5.6);k.drum(gold,x,.92,6.2,.2,6,.16,8);k.drum('#fff3df',x,.92,6.2,.42,.8,.3,8);for(let j=0;j<8;j++){const a=j/8*2*PI,b=(j+1)/8*2*PI,P=(t,r,y)=>[x+r*sin(t),y,6.2+r*.62*cos(t)];k.quad(j%2?'#ff9db6':'#fff3df',P(a,.2,6.7),P(b,.2,6.7),P(b,2.9,8),P(a,2.9,8));k.quad(j%2?'#ff9db6':'#fff3df',P(b,.2,6.9),P(a,.2,6.9),P(a,2.9,8.15),P(b,2.9,8.15));k.dot(...P(a,2.95,8),.09,['#ffe8ad','#ff8fc6','#8ef4e3'][j%3])}}
  cypress(k,e*24.2,.9,5.4,6,.9);flight(k,[e*8.6,.1,8.8],[e*8.6,.95,7],3)}
 lamps(k,0,1.2,1.4,.1,1);for(let i=0;i<46;i++)k.dot(-24+i*1.066,1.15,8.05,.075,['#ffe8ad','#ff8fc6','#8ef4e3','#b7a2ff'][i%4])
};
