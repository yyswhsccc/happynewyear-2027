// What hangs in the air over the valley: rocks that step down to their roots in walls and
// ledges, with a glass castle, a walled garden, a round white house on a golden meadow, and a
// town on clouds with a roundabout. Top of the turf is y = 0.
import {PI,snow} from '../paper.js';
import {pal,cream,warm,tiles,fine,curve,turn,hole,door,band,lamps,finial,hat,flight,jag,tree,cypress,crystal,cloud,star,planet,flower,eaves} from './kit.js';
const {sin,cos,abs,min,max,pow,round,floor}=Math;
/** An inverted cone of rock: wall, ledge, wall, ledge, then hanging roots and a crystal at the tip. */
export function rock(k,r,h,{turf=pal.grass,stone=['#b9a4cf','#a58fc0','#cdbbe0','#8f7bb0','#d9cbe8'],seed=1,fringe=pal.leaf,squash=1}={}){
 k.mark(-r,-r*squash,r,r*squash);const p=[[r,0],[r*1.03,-h*.05],[r*.93,-h*.1],[r*.9,-h*.2],[r*.74,-h*.25],[r*.7,-h*.38],[r*.52,-h*.44],[r*.47,-h*.6],[r*.3,-h*.66],[r*.24,-h*.82],[r*.1,-h*.9],[.05,-h]];
 turn(k,(i,j,m,y)=>y>-h*.07-.5*abs(sin(i*2.3))?tiles(fringe)(i,j):tiles(stone)(i,j),[0,0,0],fine(p,1.15),{n:max(20,round(r*4)),wob:jag(seed,.17),sz:squash});turn(k,tiles(turf),[0,0,0],fine([[r,0],[r*.72,.55],[r*.3,.8],[.05,.85]],1.2),{n:max(20,round(r*4)),wob:jag(seed,.17),sz:squash});
 for(let i=0;i<13;i++){const a=i*2.4+seed,q=r*(.28+.58*k.r()),y=-h*(.12+.5*(1-q/r)),l=1.2+k.r()*h*.2;k.drum(stone[i%5],q*sin(a),y-l,q*cos(a)*squash,.04,l+.5,.32+.3*k.r(),6,false)}
 for(let i=0;i<9;i++){const a=i*1.9+seed*2,q=r*(.5+.4*k.r());for(let j=0;j<6;j++){const t=j/6;k.box(i%2?'#5a9b62':'#7a6a4c',q*sin(a)+.4*sin(t*5+i),-h*.1-j*.95-.9,q*cos(a)*squash+.4*cos(t*4+i),.17,.95,.17,t)}}
 crystal(k,0,-h-2.4,0,.9,3.4,['#8ef4ff','#c9fbff','#6fd8f5','#e8ffff']);for(let i=0;i<5;i++){const a=i*1.26+seed;crystal(k,r*.5*sin(a),-h*.62,r*.5*cos(a)*squash,.42,2.2,['#ff9cd0','#ffd0ea','#c79bff'],[.6*sin(a),.6*cos(a)*squash])}k.dot(0,-h-1.2,0,.5,'#8ef4ff');k.dot(0,-h-1.2,0,1.1,'#5fd0ff')
}
/** A round basin with a pale kerb; the water itself is added where the light is (see falls.js). */
export const basin=(k,x,z,r)=>{turn(k,'#ffffff',[x,.55,z],[[r+.55,-.3],[r+.6,.35],[r+.1,.42],[r-.05,-.1]],{n:26});lamps(k,x,1.05,z,r+.35,round(r*5),['#8ef4ff','#ffe8ad'],.08)};
/** The castle of glass: ribbed halls and domes that hold the light, over a village no bigger than a garden. */
export const glasshouse=k=>{
 rock(k,10.4,15,{seed:3});const pane=(i,j)=>i%3===0?'#ffffff':(i*5+j*3)%7===0?warm[(i+j)%3]:tiles(pal.ice)(i,j);
 const g=(x,z,r,h,dh,n=18)=>{turn(k,pane,[x,.5,z],fine([[r,0],[r,h]],1.05),{n});for(const y of [0,.34,.68,1])turn(k,'#ffffff',[x,.5+h*y,z],[[r+.05,-.1],[r+.22,-.02],[r+.22,.18],[r+.02,.24]],{n});turn(k,pane,[x,.5+h,z],fine(curve([[r*1.02,0],[r*.98,dh*.32],[r*.66,dh*.66],[r*.24,dh*.88],[.04,dh]],5),.9),{n});finial(k,x,.4+h+dh,z,max(1.8,dh*.34),'#ffe39a');lamps(k,x,.6+h,z,r+.3,round(r*5),['#d8fbff','#ffffff'],.11)};
 g(0,-1.4,3.3,17,7.6,24);g(-3.9,.4,2.5,8.4,4.4);g(3.8,.2,2.4,10.4,4.8);g(-1.9,2.7,1.9,5.6,3.2,15);g(2.1,2.9,1.8,6.8,3.4,15);g(-2.6,-3.6,1.7,14.6,5,12);g(2.9,-3.4,1.7,20,5.6,12);g(0,-1.4,1.6,25,8,12);
 k.box('#fffaf4',6.4,.4,3.6,3.4,2.2,2.6,-.4);k.gable('#3fa9b8',6.4,2.6,3.6,3.9,3.2,1.6);for(let i=0;i<8;i++){const a=i/8*2*PI;k.drum('#ffd98a',-6.7+1.2*sin(a),.5,3+1.2*cos(a),.12,2.6,.12,6)}hat(k,'dome',[-6.7,3.1,3],1.5,2.6,pal.yellow,{frost:0});
 for(const [x,z,h,r,c] of [[-7.6,-2.6,4.6,1.5,'#ffb14d'],[7.4,-2.4,5.4,1.4,'#ff8f5a'],[-5.2,6.2,3.4,1.1,'#ffd65c'],[4.4,6.8,3,1.1,'#ff9cc0'],[8.4,1,3.6,1,'#ff8fc0']])flower(k,x,.4,z,h,r,c);for(const [x,z] of [[-8.2,.6],[7.8,-4.8],[-5,-6.6],[.6,7.8]])tree(k,x,.4,z,3.8,1.6,pal.leaf);basin(k,-.4,6,1.9)
};
/** A white villa with yellow shutters inside a round wall, pink hedges running to and fro below it. */
export const garden=k=>{
 rock(k,10,12,{seed:5,turf:['#9fce7a','#c9b0dc','#e6c95a','#8fc48a','#d9a0c4']});turn(k,(i,j)=>i%2?'#ffffff':'#fbeeea',[0,0,0],[[9.8,-1.4],[9.9,1.3],[9.4,1.35],[9.3,.2]],{n:44,wob:jag(5,.05)});lamps(k,0,1.55,0,9.7,40);
 k.box('#fffaf4',2,.6,-2.6,5.4,8.6,4.8,-.15);k.gable('#f3d9d2',2,9.2,-2.6,6.2,5.8,3,false,'#fffaf4');k.box('#fffaf4',-2.9,.6,-1.9,4.8,5,4.2,-.15);k.gable('#f3d9d2',-2.9,5.6,-1.9,5.4,5,2.4,true,'#fffaf4');k.box('#fffaf4',4.2,11,-3.4,.9,3.4,.9);for(const [x,y,z] of [[.8,1.8,.02],[3.4,1.8,-.36],[.8,5.6,.02],[3.4,5.6,-.36],[-1.9,2.2,.42]]){k.die(warm[1],x,y,z,[[-.5,0],[.5,0],[.5,1.9],[-.5,1.9]],.12);for(const e of [-1,1])k.die('#eab82c',x+e*.86,y-.1,z+.04,[[-.3,0],[.3,0],[.3,2.1],[-.3,2.1]],.16)}k.die('#eab82c',-3.5,.6,.72,[[-.8,0],[.8,0],[.8,2.6],[0,3.1],[-.8,2.6]],.16);
 const zig=[[-7.6,1.4],[-4.6,1],[-4.8,3.4],[-2.2,3],[-2.6,5.6],[-5.6,6],[-3.4,7.8]],zag=[[3.6,1.8],[6.8,1.2],[6.2,3.8],[3.8,3.8],[4.4,6.2],[7,5]];for(const l of [zig,zag])for(let i=1;i<l.length;i++){const [a,b]=l[i-1],[c,d]=l[i],L=Math.hypot(c-a,d-b);k.box(i%2?'#ff9db6':'#ffb9c9',(a+c)/2,.5,(b+d)/2,L+.4,.95,.5,Math.atan2(b-d,c-a))}flight(k,[.6,.3,9.6],[.8,1,1.4],1.5,'#ffffff','#ffffff');
 for(const [x,z,h] of [[5.8,-5,9],[-5.8,-4.6,7.4],[-.6,-6.4,8]])cypress(k,x,.4,z,h,1.2);for(const [x,z,h,r] of [[-7.2,-1.2,5.4,2],[7.4,-1.8,5.6,2.1],[-6.6,4,4.4,1.6],[2.2,5.2,3.8,1.5],[7.6,3.2,4,1.4]])tree(k,x,.5,z,h,r,pal.ochre);basin(k,-.9,6.4,1.5)
};
/** A round white house on a golden meadow, one white path winding down from its porch. */
export const meadow=k=>{
 rock(k,9,11,{seed:8,turf:['#eab82c','#e2b43e','#c9d06a','#e6c95a','#d9a437'],fringe:pal.ochre});const s=turn(k,tiles(pal.white),[0,.7,-1.6],fine([[4.2,0],[4.1,4.4]],1.05),{n:28});door(k,s,-.35,.05,1.5,3,'#d9684a');for(const a of [.5,1.1,1.8,-1.1,-1.8,2.6])hole(k,s,a,1.2,1.3,2);turn(k,tiles(pal.white),[0,5.1,-1.6],fine(curve([[4.9,-.3],[4.2,1],[2.4,2.6],[.7,3.4],[.05,3.6]],4),.9),{n:30});lamps(k,0,4.8,-1.6,4.9,22);k.drum('#c9553f',0,8.3,-1.6,.5,1.6,.5,8);k.box('#f3e2cf',-3.6,3.6,1.6,4,.3,3,.4);for(const [x,z] of [[-5.2,2],[-4,3.4],[-2.4,2.9]])k.drum('#d99a7a',x,.6,z,.14,3.1,.14,6);
 for(let i=0;i<20;i++){const t=i/20,x=-2+4.4*sin(t*7)*t*.8+t*2,z=2.6+t*5.6;k.box(i%2?'#ffffff':'#fff3ea',x,.62-.4*t*t,z,1.5,.14,.62,cos(t*7)*.7)}for(const [x,z,h,r] of [[4.8,-3.4,4.4,1.9],[6.4,-1,3.6,1.6],[-5.2,-4.6,4,1.7],[2.4,-6,4.2,1.8]])tree(k,x,.5,z,h,r,['#3f6f5c','#4f8268','#5f9676']);for(let i=0;i<16;i++){const a=i*2.4,q=3+4.6*k.r();if(cos(a)*q>.6)k.tri('#f7d86a',[q*sin(a)-.3,.6,q*cos(a)],[q*sin(a)+.3,.6,q*cos(a)],[q*sin(a),1.9,q*cos(a)+.2])}basin(k,4.6,3,1.7)
};
/** The town on the clouds. The roundabout itself turns, so it is built on its own. */
export const cloudtown=k=>{
 k.mark(-11,-7,11,7);for(const [x,y,z,r,p] of [[0,-2.6,0,6.4,['#ffe3ee','#ffd3e4']],[-7,-1.6,1.4,4.6,['#fff3d8','#ffe9c4']],[7,-1.8,1,4.8,['#e6dcff','#d8ccff']],[-3.6,-4.4,2.4,4.4,['#d9ebff','#c4deff']],[4.2,-4.6,2,4.6,['#ffe3ee','#fff3d8']],[0,-6.4,.4,3.4,['#e6dcff','#ffe3ee']],[-9.6,1.4,-1.6,3,['#d9ebff','#ffffff']],[9.8,1.2,-1.4,3,['#ffe3ee','#ffffff']]])cloud(k,x,y,z,r,p,9);
 const h=(x,y,z,w,q,d,c,f,g=1.8)=>{k.box(c,x,y,z,w,q,d);k.gable(f,x,y+q,z,w+.6,d+.6,g,false,c);for(const u of [-.26,.26])for(let j=0;j<max(1,round(q/2.4));j++)k.die(warm[(j+(u>0?1:0))%3],x+w*u,y+q*(j+.3)/max(1,round(q/2.4)),z+d/2+.08,[[-.36,0],[.36,0],[.36,.8],[0,1.2],[-.36,.8]],.12)};
 h(-7.4,1.4,-2.2,3.4,5.4,3,'#8fbdf5','#5f8fe0');h(-4.6,1.6,-3.4,2.8,7.6,2.8,'#a8ccfa','#6f9be8');h(6.6,1.2,-1.4,3.6,4.6,3,'#ffb0c6','#f0799c');h(9,1,.6,2.8,3.4,2.6,'#ffc4d4','#f58fae');turn(k,tiles(pal.sky),[2.4,1.2,-3.6],fine([[2.9,0],[2.9,3]],1),{n:22});turn(k,(i,j)=>(i*3+j*5)%7===0?'#ffffff':['#ffc94a','#ffb52e','#ffdc7a'][(i+j)%3],[2.4,4.2,-3.6],fine(Array.from({length:9},(_,i)=>[3*cos(i/8*PI/2)+.02,3*sin(i/8*PI/2)]),.8),{n:22});for(let i=0;i<9;i++)star(k,2.4+2.7*sin(i*.7-2.6),5.2+(i%3)*.8,-3.6+2.7*cos(i*.7-2.6)*.9+.4,.4);
 const M=[];for(let i=0;i<=16;i++){const a=-1.9+i/16*3.8;M.push([3.4*cos(a),3.4*sin(a)])}for(let i=16;i>=0;i--){const a=-1.9+i/16*3.8;M.push([1.1+2.55*cos(a)*(1),2.55*sin(a)*1.12])}k.die('#ffd65c',-9.4,11.6,-3,M.map(([x,y])=>[-x*1.0,y]),1);for(let i=0;i<8;i++)k.dot(-9.4-3.5*cos(-1.7+i*.48),11.6+3.5*sin(-1.7+i*.48),-2.3,.15,'#fff0b0');
 for(const [x,y,z,r] of [[-2.6,7.8,2.6,.8],[5.4,9.4,1,.9],[8.6,7,2,.6],[-6,10.4,1,.6],[1,12.6,-1,.8],[-10.6,5.6,2,.6],[10.6,11,-2,.7]])star(k,x,y,z,r);for(let i=0;i<13;i++){k.box('#ffe8ad',7+i*.12,-1.4+i*.8,3.4,1.2,.12,.12);if(i<12)for(const e of [-1,1])k.box('#f7d071',7+i*.12+e*.6,-1.4+i*.8,3.4,.12,.8,.12)}for(const [x,z] of [[-2,-2],[4.9,-.4],[-9.6,.8]])cypress(k,x,1,z,3.4,.7)
};
export const roundabout=k=>{k.mark(-4,-4,4,4);turn(k,(i)=>i%2?'#8fbdf5':'#ffb0c6',[0,0,0],[[3.9,0],[3.9,.9],[3.6,1.1]],{n:24,cap:'#fff3df'});k.drum('#ffe3ee',0,1,0,.7,5.4,.7,12);for(let i=0;i<8;i++){const a=i/8*2*PI,x=2.8*sin(a),z=2.8*cos(a),y=1.7+.5*(i%2);k.drum('#ffd65c',x,1,z,.07,5.2,.07,6);const c=['#ffffff','#ff9cc0','#9fd4ff','#ffe39a'][i%4],q=(u,v,w)=>[x+u*cos(a)+w*sin(a),y+v,z-u*sin(a)+w*cos(a)];for(const [u,v,w,h,d] of [[0,.55,1.3,.6,.5],[.7,1,.42,.75,.38],[1,1.5,.62,.36,.32],[-.5,0,.16,.6,.16],[.45,0,.16,.6,.16]]){const o=q(u,v,0);k.box(c,o[0],o[1],o[2],w,h,d,a)}const s=q(0,1.12,0);k.box('#f0629a',s[0],s[1],s[2],.55,.16,.56,a)}
 turn(k,i=>i%2?'#ff9cc0':'#fff3df',[0,6.2,0],[[4.3,0],[2.1,1.9],[.3,3.4],[.04,3.8]],{n:24});turn(k,(i)=>i%2?'#ffd65c':'#ff7fae',[0,5.5,0],[[4.3,0],[4.4,.8]],{n:24});lamps(k,0,5.5,0,4.45,26,['#ffe8ad','#ff8fc6','#8ef4e3'],.13);for(let i=0;i<8;i++){const a=(i+.5)/8*2*PI;star(k,4.5*sin(a),6.6,4.5*cos(a),.42)}finial(k,0,9.8,0,2)};
const looks=[
 {turf:pal.grass,fringe:pal.leaf,stone:['#b9a4cf','#a58fc0','#cdbbe0','#8f7bb0','#d9cbe8'],tree:pal.leaf,bloom:'#ff9cc0'},
 {turf:['#eab82c','#e2b43e','#c9d06a','#e6c95a','#d9a437'],fringe:pal.ochre,stone:['#d3a6b8','#c08aa4','#e4c0cf','#a87292','#edd3dd'],tree:['#3f6f5c','#4f8268','#5f9676'],bloom:'#ffffff'},
 {turf:['#8fd0b4','#7cc3a6','#a9dfc8','#69b193','#bde8d6'],fringe:pal.leaf,stone:['#8fa6d9','#7a90c8','#adc0ea','#657bb4','#c6d4f3'],tree:pal.ochre,bloom:'#ffb14d'},
 {turf:['#d8a6d8','#c990cc','#e6bfe6','#b87abf','#f0d2ee'],fringe:['#a874c4','#b98ad0','#9763b6'],stone:['#a58fc0','#8f7bb0','#c2b0da','#7a669c','#d3c5e6'],tree:['#ff9cc0','#ff86b0','#ffb6d0'],bloom:'#ffd65c'},
 {turf:['#f0a6b8','#e892a8','#f8c0cc','#d97e97','#fad3dc'],fringe:pal.leaf,stone:['#c7b28e','#b39c78','#d9c8a8','#9c8562','#e6d9c0'],tree:pal.leaf,bloom:'#c79bff'}];
/** Slabs of stone from the edge to a door. */
const path=(k,a,b,n,c)=>{for(let i=0;i<n;i++){const u=i/(n-1),x=a[0]+(b[0]-a[0])*u+.7*sin(u*5+a[0]),z=a[1]+(b[1]-a[1])*u;k.box(c[i%2],x,.62,z,1.35,.2,.72,.25*sin(i*2.1))}};
/** A round-headed gate at the edge, with a lamp on its crown. */
const portal=(k,x,z,w,h,yaw,c)=>{const co=cos(yaw),si=sin(yaw),P=(u,y,d)=>[x+u*co+d*si,y,z-u*si+d*co],N=12,q=[[w,.4],[w,h],...Array.from({length:N-1},(_,i)=>{const a=(i+1)/N*PI;return [w*cos(a),h+w*sin(a)]}),[-w,h],[-w,.4]];
 for(let i=1;i<q.length;i++){const [a,b]=q[i-1],[u,v]=q[i],O=([m,n])=>{const f=.5;return n<=h?[m+Math.sign(m)*f,n]:[m*(w+f)/w,h+(n-h)*(w+f)/w]},[A,B]=O(q[i-1]),[U,V]=O(q[i]),s=i%2?c:'#ffffff';k.quad(s,P(A,B,.4),P(a,b,.4),P(u,v,.4),P(U,V,.4));k.quad(s,P(a,b,-.4),P(A,B,-.4),P(U,V,-.4),P(u,v,-.4));k.quad('#fff3df',P(A,B,-.4),P(A,B,.4),P(U,V,.4),P(U,V,-.4));k.quad('#e8d6e6',P(a,b,.4),P(a,b,-.4),P(u,v,-.4),P(u,v,.4));if(i%2===0)k.dot(...P(U,V,.5),.09,['#ffe8ad','#ff8fc6','#8ef4e3'][i%3])}k.dot(...P(0,h+w+.8,0),.2,'#ffe39a')};
// An island is drawn along a line of its own: [x, z, half width, depth] from one end to the other.
// One point makes a round one; a bent line a crescent or an elbow; where the depth swells a root hangs down.
const spine=p=>{if(p.length===1)p=[[p[0][0]-.05,...p[0].slice(1)],[p[0][0]+.05,...p[0].slice(1)]];const o=[];for(let i=0;i<p.length-1;i++){const a=p[max(0,i-1)],b=p[i],c=p[i+1],d=p[min(p.length-1,i+2)],n=max(1,round(Math.hypot(c[0]-b[0],c[1]-b[1])/1.4));for(let j=0;j<n;j++){const u=j/n;o.push(b.map((v,k)=>.5*(2*v+(c[k]-a[k])*u+(2*a[k]-5*v+4*c[k]-d[k])*u*u+(3*v-a[k]-3*c[k]+d[k])*u**3)))}}o.push(p.at(-1));
 return o.map((q,i)=>{const a=o[max(0,i-1)],b=o[min(o.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;let nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l;return {x:q[0],z:q[1],r:max(.6,q[2]),d:max(1.5,q[3]),nx,nz}})};
/** Its shore: points running round it, each with the place on the line it belongs to. */
export function shore(line,seed=1,rough=.13){
 const S=spine(line),o=[],put=(s,ax,az)=>o.push({s,ax,az}),A=s=>Math.atan2(s.nz,s.nx);
 for(const s of S)put(s,s.nx,s.nz);{const s=S.at(-1),n=max(5,round(s.r*2.2));for(let j=1;j<n;j++){const t=A(s)-j/n*PI;put(s,cos(t),sin(t))}}
 for(const s of S.slice().reverse())put(s,-s.nx,-s.nz);{const s=S[0],n=max(5,round(s.r*2.2));for(let j=1;j<n;j++){const t=A(s)+PI-j/n*PI;put(s,cos(t),sin(t))}}
 let len=0;o.forEach((p,i)=>{const w=1+rough*(sin(len*.62+seed)*.6+sin(len*1.37+seed*2.3)*.4);p.x=p.s.x+p.ax*p.s.r*w;p.z=p.s.z+p.az*p.s.r*w;p.w=w;const q=o[i+1];if(q)len+=Math.hypot((q.s.x+q.ax*q.s.r)-(p.s.x+p.ax*p.s.r),(q.s.z+q.az*q.s.r)-(p.s.z+p.az*p.s.r))});
 let area=0;o.forEach((p,i)=>{const q=o[(i+1)%o.length];area+=p.x*q.z-q.x*p.z});if(area>0)o.reverse();return {S,rim:o}
}
/** One storey of land: turf above, strata stepping in below, down to its roots. */
function storey(k,{rim,S},y,L,{tile=1.5,seed=1,skirt=0}={}){
 const n=rim.length,P=(p,f,h)=>[p.s.x+(p.x-p.s.x)*f,h,p.s.z+(p.z-p.s.z)*f],prof=skirt?[[1,0],[1.02,.1],[.97,.3],[1.03,.62],[1,1]]:[[1,0],[1.03,.05],[.93,.1],[.9,.2],[.74,.25],[.7,.38],[.52,.44],[.47,.6],[.3,.66],[.24,.82],[.1,.9],[.02,1]],rows=[];
 for(let i=0;i<prof.length-1;i++){const [a,b]=prof[i],[c,d]=prof[i+1],D=S.reduce((m,s)=>max(m,s.d),0),m=max(1,round(Math.hypot((a-c)*6,(d-b)*(skirt||D))/tile));for(let j=0;j<m;j++)rows.push([a+(c-a)*j/m,b+(d-b)*j/m])}rows.push(prof.at(-1));
 const Y=(p,f,i)=>y-(skirt||p.s.d*(1+.028*sin(i*1.7+seed)))*f,fr=tiles(L.fringe),st=tiles(L.stone),tu=tiles(L.turf);
 for(let j=1;j<rows.length;j++)for(let i=0;i<n;i++){const p=rim[i],q=rim[(i+1)%n],[a,b]=rows[j-1],[c,d]=rows[j];k.quad(b*(skirt||p.s.d)<.5+.5*abs(sin(i*2.3))?fr(i,j):st(i,j),P(p,c,Y(p,d,i)),P(q,c,Y(q,d,i+1===n?0:i+1)),P(q,a,Y(q,b,i+1===n?0:i+1)),P(p,a,Y(p,b,i)))}
 const top=[[1,0],[.72,.42],[.36,.62],[.02,.66]];for(let j=1;j<top.length;j++)for(let i=0;i<n;i++){const p=rim[i],q=rim[(i+1)%n],[a,b]=top[j-1],[c,d]=top[j];k.quad(tu(i,j),P(p,a,y+b),P(q,a,y+b),P(q,c,y+d),P(p,c,y+d))}
}
const foot={labyrinth:6.4,kitchen:6.8,saucers:4.4,treehouse:6,cactus:6.6,snail:7.8,ribbon:8,pavilions:7.6,climb:7.8,minaret:7.8,crests:8.8,egg:7,castle:15,campanile:7.4,shells:8.6,terraces:8.6,keep:8.4,slides:8.4,belfry:7.2,moon:9,citadel:9.2,mesa:10,cottage:4.1};
/** Finds room for every house: the big ones first and to the back, the little ones in front and between. */
export function settle({decks,seed=1,lane=[]}){
 let q=seed*7919%2147483647||1;const r=()=>(q=q*48271%2147483647)/2147483647;const taken=[];let front=0;
 return {homes:decks.flatMap((deck,level)=>{const {S}=shore(deck.line,seed+level);return deck.homes.map(([name,k],i)=>{const f=(foot[name.startsWith('cottage')?'cottage':name]||6)*k,big=f>2.3;let best=null;
  for(let t=0;t<220;t++){let before=false;const s=S[floor(r()*S.length)],off=(r()*2-1)*max(0,s.r-f*.86),along=(r()*2-1)*max(0,s.r-f)*(S.length<4?1:0),x=s.x+s.nx*off+s.nz*along,z=s.z+s.nz*off-s.nx*along;let gap=9;for(const o of taken)if(o.level===level||o.level===level+1&&false)gap=min(gap,Math.hypot(o.x-x,(o.z-z)*1.1)-(o.f+f)*.84);
   const over=decks[level+1];if(over){for(const u of shore(over.line,seed+level+1).S)gap=min(gap,Math.hypot(u.x-x,u.z-z)-u.r-f*.8)}
   if(!level)for(const [a,b] of lane)gap=min(gap,Math.hypot(a-x,b-z)-f*1.14-1.9);     // the train wants its street
   if(!level&&lane.length){let e=1e9,q=0;for(const [a,b] of lane){const d=abs(a-x);if(d<e){e=d;q=b}}if(e<6&&z>q){if(!name.startsWith('cottage')||front>0)gap=min(gap,-6);else before=true}}     // the tall ones stand behind the train; before it no more than one cottage
   const score=(gap<0?gap*30:min(gap,2.2)*.7)+(big?-z*.24:z*.2)+r()*.8;if(!best||score>best.score)best={x,z,f,level,score,gap,before}}
  if(best.before&&best.gap>-.5)front++;
  taken.push(best);return {name,k,x:best.x,z:best.z,y:(deck.y||0)+.45,f,level,yaw:.42*sin(i*2.7+seed),wait:.1+i*.09,ok:best.gap>-.5}}).filter(o=>o.ok)}),seed}
}
/** The whole island: its storeys, a promenade, trees in the gaps, lamps along the front, a stair between storeys. */
export const island=({decks,look=0,seed=1,tile=1.5,gate=false,gems=true,lane=[],arches=[]},homes)=>k=>{
 const L=looks[look],free=(x,z,q,level)=>homes.every(h=>h.level!==level||Math.hypot(h.x-x,h.z-z)>h.f*.95+q);
 decks.forEach((deck,level)=>{const G=shore(deck.line,seed+level),y=deck.y||0,{rim,S}=G;storey(k,G,y,L,{tile,seed,skirt:level?y-(decks[level-1].y||0)+.3:0});
  const over=decks[level+1],clear=(x,z,q)=>free(x,z,q,level)&&(level||!lane.some(([a,b])=>Math.hypot(a-x,b-z)<q+1.75))&&!(over&&shore(over.line,seed+level+1).S.some(u=>Math.hypot(u.x-x,u.z-z)<u.r+q));
  rim.forEach((p,i)=>{const f=.9,x=p.s.x+(p.x-p.s.x)*f,z=p.s.z+(p.z-p.s.z)*f;if(i%2===0&&p.az>-.35)k.dot(p.x,y+.2,p.z,.1,['#ffe8ad','#ff8fc6','#8ef4e3','#b7a2ff'][(i/2)%4]);
   if(i%4===1&&clear(x,z,.55)){const h=1.9+1.6*abs(sin(i*2.1+seed));i%12===5?cypress(k,x,y+.1,z,h*1.35,.5):tree(k,x,y+.1,z,h,.62+.3*abs(sin(i*1.3)),L.tree)}else if(i%5===2&&p.az>.1&&clear(x,z,.4))flower(k,x,y+.1,z,1.1+.5*abs(sin(i)),.42,i%2?L.bloom:'#ffd65c')});
  // Paving along the front of the houses.
  S.forEach((s,i)=>{const e=s.nz>=0?1:-1,x=s.x+s.nx*e*s.r*.62,z=s.z+s.nz*e*s.r*.62;if(S.length>4&&clear(x,z,.2))k.box(i%2?'#ffffff':'#f3e6f5',x,y+.42,z,1.15,.16,.7,.3*sin(i*1.9))});
  if(over){const u=shore(over.line,seed+level+1),t=u.rim.reduce((a,b)=>b.z-abs(b.x-(deck.stair||0))*1.2>a.z-abs(a.x-(deck.stair||0))*1.2?b:a),h=(over.y||0)-y;flight(k,[t.x,y+.3,t.z+h*.95],[t.x,y+h+.1,t.z-.2],1.5)}});
 const {S,rim}=shore(decks[0].line,seed),y0=decks[0].y||0;
 S.forEach((s,i)=>{const a=S[max(0,i-3)],b=S[min(S.length-1,i+3)];if(gems&&(S.length<4?i===0:s.d>=a.d&&s.d>=b.d&&s.d>5&&(i===0||S[i-1].d<s.d))){crystal(k,s.x,y0-s.d-1.6,s.z,.32+s.d*.035,1.4+s.d*.13,['#8ef4ff','#c9fbff','#6fd8f5','#e8ffff']);k.dot(s.x,y0-s.d-.6,s.z,.7,'#5fd0ff')}});
 rim.forEach((p,i)=>{if(i%3===0){const f=.35+.45*abs(sin(i*3.1)),x=p.s.x+(p.x-p.s.x)*f,z=p.s.z+(p.z-p.s.z)*f,l=p.s.d*(.1+.14*abs(sin(i*1.9)));k.drum(L.stone[i%5],x,y0-p.s.d*(1-f)*1.05-l-.6,z,.04,l+.6,.28,5,false)}});
 // Gates the whole train passes through: 5.8 wide, 7 high, set to the middle of the leaning train.
 for(const [x,z,a,up] of arches)portal(k,x,z,2.95,4.7+up,a,['#ff9db6','#8ad8c4','#c79bff','#ffd65c','#8fbdf5'][(look+3)%5]);
 if(gate){const [x,z,a]=gate;portal(k,x,z,1.2,1.9,a||0,['#ff9db6','#8ad8c4','#c79bff','#ffd65c','#8fbdf5'][look])}
};
/** An arched bridge of card, len long and climbing by dy, with lamps on its rails. */
export const footbridge=(len,dy)=>k=>{const n=max(8,round(len*1.1)),lift=1.2+len*.11,w=.95,Y=u=>dy*u+lift*4*u*(1-u);k.mark(0,-w,len,w);for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,x=len*a,X=len*b,y=Y(a),v=Y(b),c=i%2?'#ffffff':'#ffd3e0';k.quad(c,[x,y,w],[X,v,w],[X,v,-w],[x,y,-w]);k.quad('#c9a4d6',[x,y-.34,-w],[X,v-.34,-w],[X,v-.34,w],[x,y-.34,w]);for(const e of [-1,1]){const q=[[x,y-.34,e*w],[X,v-.34,e*w],[X,v,e*w],[x,y,e*w]];e>0?k.quad('#f3dff0',...q):k.quad('#f3dff0',...q.reverse());const t=[[x,y+.9,e*w],[X,v+.9,e*w],[X,v+1.04,e*w],[x,y+1.04,e*w]];k.quad('#ffffff',...t);k.quad('#ffffff',...t.slice().reverse());if(i%2===0){k.box('#ffffff',x,y,e*w,.12,1,.12);k.dot(x,y+1.16,e*w,.1,['#ffe8ad','#ff8fc6','#8ef4e3'][(i/2)%3])}}}};
/** Stones that hang in the air one above the other, a stair for anyone light enough. */
export const airstair=(dx,dy,dz)=>k=>{const n=max(6,round(Math.hypot(dx,dy,dz)/2.6));k.mark(-1,-1,1,1);for(let i=0;i<n;i++){const u=(i+.5)/n,x=dx*u+1.6*sin(u*9),y=dy*u,z=dz*u+1.6*cos(u*9),R=.85+.25*sin(i*2);turn(k,tiles(pal.grass),[x,y,z],[[R,0],[.05,.16]],{n:8});turn(k,tiles(looks[i%5].stone),[x,y,z],[[R,0],[R*.7,-.5],[.05,-1.25]],{n:8});k.dot(x,y-1.35,z,.12,'#8ef4ff')}};
/** A crumb of land: bare, or with one tree, one lamp, one flower. */
export const crumb=(r,i)=>k=>{const L=looks[i%5];turn(k,tiles(L.turf),[0,0,0],[[r,0],[r*.5,.22],[.05,.3]],{n:9,wob:jag(i,.2)});turn(k,tiles(L.stone),[0,0,0],[[r,0],[r*.86,-r*.5],[r*.5,-r*.9],[r*.3,-r*1.5],[.04,-r*2.1]],{n:9,wob:jag(i,.2)});if(i%3===0)tree(k,0,.1,0,r*1.6,r*.55,L.tree);else if(i%3===1)flower(k,0,.1,0,r*1.2,r*.5,L.bloom);else crystal(k,0,.9,0,r*.22,r*1.3,['#8ef4ff','#c9fbff','#6fd8f5','#e8ffff']);k.dot(0,-r*2.2,0,.1,'#8ef4ff')};
