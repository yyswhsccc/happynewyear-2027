// The last station, in the manner of the great railway palaces: red brick and pale stone, a hall with
// a fan of glass, slate mansards, one clock tower roofed like the one on the brick square, and along
// the line a barrel vault of iron and glass that the train draws up under. On the platform a ticket
// kiosk, a paper stand, a café, a telephone box, benches, trunks and lamps.
import {T,PI,put,snow} from '../paper.js';
import {pal,tiles,fine,curve,turn,hat,lamps} from './kit.js';
const {sin,cos,abs,min,max,round,floor,sqrt}=Math;
const BRICK=['#a8462f','#b8553a','#963c2b','#b04d35','#a24029'],CREAM='#f7e9cc',STONE='#e4cda5',IRON='#1d5a49',LEAF='#2c7a64',WINE='#7a2233',SLATE=['#3d4878','#485690','#343f6a','#424e84'],GOLD='#f0bd4a',WOOD='#8a5230',GLOW=['#ffd58a','#ffc76a','#ffe2a6'],DARK='#29305e';
const F=2,HALF=24,FRONT=F+12.6,SPRING=7.2,R=6;               // the face of the building; half its length; the outer columns; where the vault begins
const pick=(a,i,j)=>a[abs(floor(sin(i*12.9898+j*78.233)*43758.5453))%a.length];
const arched=(w,h,n=9)=>[[-w/2,0],[w/2,0],[w/2,h],...Array.from({length:n},(_,i)=>{const a=(i+1)/(n+1)*PI;return [w/2*cos(a),h+w/2*sin(a)]}),[-w/2,h]];
/** Brickwork in running bond on a plane facing the reader (side 0), or a flank (side ±1, at x). */
function brick(k,a,b,y0,y1,z,side=0,tone=BRICK){const tw=1.25,th=.5,rows=max(1,round((y1-y0)/th)),H=(y1-y0)/rows;for(let j=0;j<rows;j++){let u=a-(j%2)*tw/2;while(u<b){const p=max(a,u),q=min(b,u+tw),y=y0+j*H,Y=y+H,c=pick(tone,round(u*3),j);u+=tw;if(q-p<.02)continue;
 if(!side)k.quad(c,[p,y,z],[q,y,z],[q,Y,z],[p,Y,z]);else side>0?k.quad(c,[z,y,q],[z,y,p],[z,Y,p],[z,Y,q]):k.quad(c,[z,y,p],[z,y,q],[z,Y,q],[z,Y,p])}}}
/** A round-headed or square window in a stone surround, barred in green iron, snow on the sill. */
function win(k,x,y,w,h,z,{round:rd=true,lit=GLOW[0],frame=CREAM,cols=2,bars=2,sill=true}={}){
 const o=rd?arched(w+.5,h):[[-w/2-.25,0],[w/2+.25,0],[w/2+.25,h+.32],[-w/2-.25,h+.32]],q=rd?arched(w,h):[[-w/2,0],[w/2,0],[w/2,h],[-w/2,h]];
 k.die(frame,x,y,z,o,.3);k.die(lit,x,y+.02,z+.12,q,.2);for(let i=1;i<cols;i++)k.box(IRON,x-w/2+w*i/cols,y,z+.24,.08,h+(rd?w*.4*(i*2===cols?1.2:.7):0),.07);for(let i=1;i<=bars;i++)k.box(IRON,x,y+h*i/(bars+(rd?0:1)),z+.24,w,.08,.07);
 if(rd)k.box(STONE,x,y+h+w/2+.02,z+.2,.36,.5,.22);else k.box(STONE,x,y+h+.3,z+.12,w+.8,.2,.34);if(sill){k.box(STONE,x,y-.2,z+.16,w+.75,.2,.4);k.box(snow,x,y,z+.2,w+.7,.08,.34)}
}
const cornice=(k,a,b,y,z,d=.6,teeth=true)=>{const m=(a+b)/2,w=b-a;k.box(STONE,m,y,z-.1,w+.3,.28,d);k.box(CREAM,m,y+.28,z-.05,w+.7,.24,d+.3);k.box(snow,m,y+.52,z-.05,w+.7,.12,d+.24);if(teeth)for(let x=a+.3;x<b;x+=.62)k.box(CREAM,x,y-.2,z+.12,.26,.22,.3)};
const quoins=(k,x,y0,y1,z)=>{for(let y=y0,i=0;y<y1-.1;y+=.62,i++)k.box(i%2?CREAM:STONE,x,y,z,i%2?.95:.62,.54,.22)};
const spark=['#ffe8ad','#ff7d6a','#8ef4c8','#ffd36a'];
/** Evergreen rope hung in swags, with lights, and a red bow where it is tied up. */
const swag=(k,x0,x1,y,z,n,drop=.55,bow=true)=>{const w=(x1-x0)/n;for(let i=0;i<n;i++){const N=9;for(let j=0;j<N;j++){const u=j/(N-1),x=x0+w*(i+u),Y=y-drop*4*u*(1-u);k.box(j%2?'#23603c':'#2f7a4d',x,Y-.13,z,w/N*1.25,.27,.28,0);if(j%2)k.dot(x,Y-.05,z+.2,.075,spark[(i+j)%4])}if(bow){const x=x0+w*i;tie(k,x,y,z+.16)}}if(bow)tie(k,x1,y,z+.16)};
const tie=(k,x,y,z,s=1)=>{for(const e of [-1,1]){k.die('#d6263a',x,y,z,[[0,0],[e*.42*s,.24*s],[e*.46*s,-.12*s]].sort((a,b)=>e*(a[0]-b[0])),.1);k.die('#b31c30',x,y,z-.02,e>0?[[0,0],[.3*s,-.62*s],[.12*s,-.66*s]].reverse():[[0,0],[-.3*s,-.62*s],[-.12*s,-.66*s]],.08)}k.box('#f0495c',x,y-.09*s,z+.05,.17*s,.18*s,.12)};
const wreath=(k,x,y,z,r)=>{const N=14;for(let i=0;i<N;i++){const a=i/N*2*PI;k.box(i%2?'#23603c':'#2f7a4d',x+r*sin(a),y+r*cos(a)-r*.17,z,r*.42,r*.34,.18);if(i%2)k.dot(x+r*sin(a),y+r*cos(a),z+.14,.06,spark[i%4])}tie(k,x,y-r*.8,z+.14,r*.95)};
const globe=(k,x,y,z,r=.3)=>{k.dome('#ffe9b8',x,y,z,r,r,10,4);k.dome('#ffe9b8',x,y-.001,z,r,-r,10,4);k.dot(x,y,z,r*1.15,'#ffd98a')};
const post=(k,x,z,h=4.6,y=.86)=>{k.drum(IRON,x,y,z,.3,.5,.2,8);k.drum(IRON,x,y+.5,z,.11,h-.9,.08,8);k.drum(GOLD,x,y+h*.45,z,.16,.12,.16,8);k.box(IRON,x,y+h-.55,z,1.5,.1,.1);for(const e of [-1,1]){k.box(IRON,x+e*.72,y+h-.5,z,.08,.28,.08);globe(k,x+e*.72,y+h,z,.27)}k.drum(GOLD,x,y+h-.4,z,.09,.5,.02,6);wreath(k,x,y+h*.62,z+.16,.34)};
const bench=(k,x,z,yaw=0,y=.86)=>{for(let i=0;i<4;i++)k.box(i%2?WOOD:'#9c6238',x,y+.52,z-.24+i*.2,2.3,.07,.16,yaw);for(let i=0;i<3;i++)k.box(i%2?WOOD:'#9c6238',x,y+.72+i*.24,z-.42-i*.04,2.3,.17,.07,yaw);for(const e of [-1,1]){k.box(IRON,x+e*1.02,y,z,.1,.55,.6,yaw);k.box(IRON,x+e*1.02,y+.5,z-.42,.1,.95,.09,yaw)}k.box('#a32b3b',x+.55,y+.6,z+.06,.6,.06,.62,yaw);k.box('#e9d6ae',x+.55,y+.605,z+.06,.12,.07,.63,yaw)};
const trunks=(k,x,z,n=3,seed=1,y=.86)=>{let Y=y;for(let i=0;i<n;i++){const w=1.35-.2*i+.12*sin(seed+i),h=.52-.05*i,c=['#7b4a2b','#9a6a3c','#5e3524','#a5402f','#2f5b4c'][(i+seed)%5];k.box(c,x+.08*sin(i*3+seed),Y,z,w,h,.74,.1*sin(seed+i*2));for(const e of [-.3,.3])k.box(GOLD,x+e*w+.08*sin(i*3+seed),Y-.005,z,.1,h+.02,.78,.1*sin(seed+i*2));k.box('#2b1d18',x,Y+h*.45,z+.4,.26,.12,.06);Y+=h}};
const gifts=(k,x,z,y=.86)=>{[[0,0,.72,.6,'#c42a3e','#ffe2a0'],[.72,.12,.56,.82,'#2f7a4d','#f7e9cc'],[-.62,.16,.5,.46,'#f0bd4a','#b31c30']].forEach(([a,b,w,h,c,r])=>{k.box(c,x+a,y,z+b,w,h,w,.2);k.box(r,x+a,y-.005,z+b,w*.2,h+.03,w*1.04,.2);k.box(r,x+a,y-.005,z+b,w*1.04,h+.03,w*.2,.2);k.box(r,x+a,y+h,z+b,w*.44,.14,.12,.9)})};
const fir=(k,x,z,h,y=.86)=>{k.drum('#a9683c',x,y,z,.42*h/3,.38,.5*h/3,9);const n=5;for(let i=0;i<n;i++){const r=(1-i/(n+.4))*h*.34,Y=y+.36+i*h*.17;k.drum(i%2?'#1f7048':'#17603c',x,Y,z,r,h*.29,r*.16,11);k.drum(snow,x,Y-.01,z,r*1.02,.07,r*.97,11);for(let j=0;j<7;j++){const a=j/7*2*PI+i;k.dot(x+r*sin(a),Y+.08,z+r*cos(a),.085,[...spark,'#7cc4ff'][(i+j)%5])}}k.dot(x,y+.4+n*h*.17+h*.13,z,.26,'#ffd76a')};
const awning=(k,x,y,z,w,a,b)=>{const n=round(w/.5);for(let i=0;i<n;i++){const u=x-w/2+w*(i+.5)/n,c=i%2?a:b;k.quad(c,[u-w/n/2,y-.55,z+1],[u+w/n/2,y-.55,z+1],[u+w/n/2,y,z],[u-w/n/2,y,z]);k.box(c,u,y-.82,z+1,w/n,.28,.05)}k.box(snow,x,y-.02,z+.1,w,.09,.4)};
/** A little house on the platform: panelled counter, lit glass, a signless fascia, garland and snow. */
function stall(k,x,z,w,c,trim,{h=3.3,aw=null,goods=false,y=.86}={}){const d=1.7;
 k.box(c,x,y,z,w,1.15,d);for(let i=0,n=round(w/.9);i<n;i++){const u=x-w/2+w*(i+.5)/n;k.box(trim,u,y+.2,z+d/2+.01,w/n*.72,.74,.05);k.box(c,u,y+.29,z+d/2+.04,w/n*.54,.56,.05)}k.box('#6b3d24',x,y+1.15,z+.08,w+.24,.12,d+.24);
 k.box(GLOW[1],x,y+1.27,z,w-.24,h-2.05,d-.3);for(let i=0,n=round(w/.8);i<=n;i++)k.box(trim,x-w/2+.08+(w-.16)*i/n,y+1.27,z+d/2-.13,.1,h-2.05,.12);k.box(trim,x,y+1.27+(h-2.05)*.68,z+d/2-.12,w-.1,.08,.1);
 if(goods)for(let i=0;i<round(w*2.4);i++)k.box(['#d6263a','#2f7a4d','#f0bd4a','#7cb7d8','#f7e9cc','#a06be0'][i%6],x-w/2+.35+(i%round(w*1.2))*(w-.7)/max(1,round(w*1.2)-1),y+1.3+floor(i/round(w*1.2))*.5,z+d/2-.05,.3,.36,.1);
 else for(const e of [-.26,.26]){k.drum(GOLD,x+e*w,y+1.27,z+d/2-.06,.05,.3,.05,6);k.drum('#ffe9b8',x+e*w,y+1.55,z+d/2-.06,.22,.2,.1,8);k.dot(x+e*w,y+1.6,z+d/2+.06,.16,'#ffd98a')}
 const Y=y+h-.78;k.box(trim,x,Y,z,w+.3,.5,d+.3);k.box(GOLD,x,Y+.05,z+d/2+.16,w+.05,.05,.03);k.box(GOLD,x,Y+.4,z+d/2+.16,w+.05,.05,.03);k.box(CREAM,x,Y+.12,z+d/2+.15,w*.62,.26,.05);k.box(c,x,Y+.5,z,w+.7,.16,d+.7);k.hip(trim,x,Y+.66,z,w+.5,d+.5,.7);k.box(snow,x,Y+.64,z,w+.6,.1,d+.6);swag(k,x-w/2,x+w/2,Y+.02,z+d/2+.26,max(2,round(w/1.6)),.26,false);tie(k,x,Y+.05,z+d/2+.42);if(aw)awning(k,x,Y,z+d/2+.05,w+.1,...aw)
}
function phone(k,x,z,y=.86){const c='#c61f30';k.box(c,x,y,z,1.25,.35,1.25);k.box('#ffdf9c',x,y+.35,z,.98,2.05,.98);for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])k.box(c,x+a*.52,y+.35,z+b*.52,.2,2.1,.2);for(let i=1;i<6;i++)k.box(c,x,y+.35+i*.34,z,1.03,.06,1.03);for(const e of [-.17,.17])k.box(c,x+e,y+.35,z,.05,2.05,1.04);k.box(c,x,y+2.42,z,1.3,.36,1.3);k.box('#fff3d6',x,y+2.5,z+.66,.84,.2,.03);k.hip(c,x,y+2.78,z,1.2,1.2,.34);k.box(snow,x,y+2.78,z,1.24,.08,1.24)}
const pillar=(k,x,z,y=.86)=>{k.drum('#c61f30',x,y,z,.42,1.75,.42,14);k.drum('#a01726',x,y,z,.47,.2,.47,14);k.drum('#a01726',x,y+1.62,z,.5,.16,.5,14);k.dome('#c61f30',x,y+1.78,z,.46,.28,14,3);k.dome(snow,x,y+1.86,z,.4,.26,14,3);k.box('#1c1517',x,y+1.32,z+.42,.42,.07,.05)};
const trolley=(k,x,z,y=.86)=>{k.box('#a8342c',x,y+.3,z,2,.12,1.05);for(const e of [-1,1]){for(const f of [-1,1])k.disc?0:k.drum('#2b2333',x+e*.7,y+.02,z+f*.5,.2,.3,.2,8);k.box(GOLD,x+e*.98,y+.36,z,.07,1.7,.07);k.box(GOLD,x+e*.98,y+2.02,z,.07,.07,1)}k.box(GOLD,x,y+2.02,z,2,.07,.07);trunks(k,x-.35,z,2,2,y+.42);trunks(k,x+.6,z+.05,1,4,y+.42);gifts(k,x-.3,z,y+1.42)};
/** The clock tower. The clock itself hangs on its face, see clock.js; there is no other. */
export const CLOCK=[-16.4,24.2,F+1.05,2.3];
function tower(k){const [X,Yc]=CLOCK,a=3.25,Z=F+.8,B=Z-2*a,wall=(y0,y1,tone)=>{brick(k,X-a,X+a,y0,y1,Z,0,tone);brick(k,B,Z,y0,y1,X+a,1,tone);brick(k,B,Z,y0,y1,X-a,-1,tone)},ring=(y,o=.35)=>{k.box(STONE,X,y,Z-a,2*(a+o*.5),.26,2*(a+o*.5));k.box(CREAM,X,y+.26,Z-a,2*(a+o),.22,2*(a+o));k.box(snow,X,y+.48,Z-a,2*(a+o)-.06,.1,2*(a+o)-.06)};
 wall(.6,20.4);for(const e of [-1,1]){quoins(k,X+e*(a-.3),.8,20.2,Z+.02)}
 for(const [y,h] of [[1.1,3.6],[7.2,2.7],[15.1,2.6]])for(const e of [-1,0,1])win(k,X+e*1.75,y,1.1,h,Z+.02,{lit:pick(GLOW,e+3,y),cols:2,bars:2});ring(5.9);ring(13.6);ring(20.4,.6);
 // The stage of the clock, in stone, with a pilaster at each corner and lamps that wash it.
 k.box(CREAM,X,20.95,Z-a,2*a-.1,6.5,2*a-.1);for(const e of [-1,1]){k.box(STONE,X+e*(a-.38),20.95,Z+.02,.7,6.4,.3);k.box(CREAM,X+e*(a-.38),26.9,Z+.05,.95,.42,.42);k.box(IRON,X+e*(a-.38),Yc-.2,Z+.32,.2,.5,.3);k.dot(X+e*(a-.38),Yc+.55,Z+.5,.3,'#ffc36a');k.dot(X+e*(a-.38),Yc-.45,Z+.5,.24,'#ffb04a')}
 const disc=q=>Array.from({length:40},(_,i)=>[q*cos(i/40*2*PI),q*sin(i/40*2*PI)]);k.die(STONE,X,Yc,Z+.02,disc(CLOCK[3]+.42),.2);k.die(GOLD,X,Yc,Z+.1,disc(CLOCK[3]+.27),.1);
 // Side faces of the stage: blind arches, so that there is one clock and no more.
 for(const s of [-1,1])for(const e of [-1,1]){const x=X+s*(a+.02),z=Z-a+e*1.5;s>0?k.quad(GLOW[1],[x,21.9,z+.6],[x,21.9,z-.6],[x,25.6,z-.6],[x,25.6,z+.6]):k.quad(GLOW[1],[x,21.9,z-.6],[x,21.9,z+.6],[x,25.6,z+.6],[x,25.6,z-.6])}
 ring(27.45,.7);
 // Open belfry, warm inside.
 k.box(GLOW[2],X,28.05,Z-a,2*a-1.7,1.9,2*a-1.7);for(let i=0;i<5;i++){const u=-a+.45+i*(2*a-.9)/4;for(const z of [Z-.45,B+.45])k.box(CREAM,X+u,28.05,z,.42,2,.42);for(const s of [-1,1])k.box(CREAM,X+s*(a-.45),28.05,Z-.45-i*(2*a-.9)/4,.42,2,.42)}k.dot(X,29,Z+.1,.5,'#ffcf7a');ring(30,.55);
 // Roof in standing seams, red as on the square, with a stone crown.
 const y0=30.55,y1=34.6,b=a+.5,c=.95,q=(s,u,t)=>{const w=b+(c-b)*(1-(1-t)**1.35),y=y0+(y1-y0)*t,m=Z-a;return s===0?[X+u*w,y,m+w]:s===1?[X+w,y,m-u*w]:[X-w,y,m+u*w]};
 for(let s=0;s<3;s++)for(let i=0;i<10;i++)for(let j=0;j<4;j++){const u=-1+i*.2,v=u+.2;k.quad(i%2?'#b2382b':'#9c2d25',q(s,u,j/4),q(s,v,j/4),q(s,v,(j+1)/4),q(s,u,(j+1)/4))}k.dot(X,y0+1.1,Z+.6,.55,'#ff9c4a');
 k.box(CREAM,X,y1,Z-a,2.3,.42,2.3);for(let i=-3;i<=3;i++)k.box(STONE,X+i*.3,y1-.2,Z-a+1.1,.17,.2,.14);k.box(snow,X,y1+.42,Z-a,2.2,.12,2.2);k.drum('#cfd9ea',X,y1+.5,Z-a,.5,.4,.3,8);k.drum(GOLD,X,y1+.9,Z-a,.16,1,.02,8);k.dot(X,y1+1.8,Z-a,.24,'#ffe39a')
}
export const terminal=k=>{
 k.mark(-HALF-.6,-11,HALF+.6,FRONT+.5);
 // Platform: stone edge, chequered floor, a red carpet to the great door.
 k.box(STONE,0,0,(F+8.3)/2+.2,2*HALF+1.4,.78,8.6-F+2.1);k.box(CREAM,0,.78,8.35,2*HALF+1.5,.09,.5);for(let i=0;i<40;i++)for(let j=0;j<5;j++){const x=-HALF+i*1.2,z=F+j*1.24;k.quad((i+j)%2?'#f3e6cf':'#5a3a4c',[x,.87,z+1.24],[x+1.2,.87,z+1.24],[x+1.2,.87,z],[x,.87,z])}k.box('#a3203a',0,.875,F+3.1,3.4,.03,6.2);for(const e of [-1,1])k.box(GOLD,e*1.55,.88,F+3.1,.12,.035,6.2);
 // Walls: long wings of brick on a stone base.
 k.box(BRICK[2],0,.6,F-5.6,2*HALF-.2,13.8,11);brick(k,-HALF,HALF,.6,14.4,F);for(const s of [-1,1])brick(k,F-11,F,.6,14.4,s*HALF,s);k.box(STONE,0,.6,F+.02,2*HALF+.2,.9,.3);
 const bays=[-22.2,-10.6,10.6,14.4,18.2,22];
 for(const x of bays){win(k,x,1.5,2.1,2.5,F+.02,{frame:STONE,cols:4,bars:3,lit:pick(GLOW,round(x),1),sill:false});for(const e of [-.72,.72])win(k,x+e,8.7,.95,2.2,F+.02,{lit:pick(GLOW,round(x*3+e*5),2),cols:2,bars:2})}
 cornice(k,-HALF,HALF,6.7,F);cornice(k,-HALF,HALF,13.7,F,.8);for(const x of [-23.6,-12.7,-8.5,8.5,12.5,16.3,20.1,23.6])quoins(k,x,.9,13.6,F+.04);
 // Balustrade, mansard in slate, round dormers, iron cresting.
 const slope=(a,b)=>{for(let x=a,i=0;x<b-.01;x+=1,i++)for(let j=0;j<6;j++){const y=14.5+j*.68,z=F-.7-j*.34,Y=y+.68,Zz=z-.34;k.quad(pick(SLATE,i,j),[x,y,z],[min(b,x+1),y,z],[min(b,x+1),Y,Zz],[x,Y,Zz])}k.box(snow,(a+b)/2,18.55,F-3.6,b-a,.28,2.2);for(let x=a+.3;x<b;x+=.55){k.box(IRON,x,18.8,F-2.75,.07,.5,.07);k.drum(GOLD,x,19.3,F-2.75,.07,.14,.01,5)}k.box(IRON,(a+b)/2,18.98,F-2.75,b-a,.07,.07)};slope(-12.9,-8.4);slope(-HALF,-19.9);slope(8.4,HALF);
 for(const x of [-10.65,-22,10.9,14.6,18.3,22]){k.box(CREAM,x,14.6,F-1.1,1.9,2.2,1.6);k.die(CREAM,x,16.8,F-.32,arched(1.9,0,9),.3);win(k,x,14.95,1.05,1.1,F-.3,{lit:pick(GLOW,round(x),5),cols:2,bars:1});k.box(snow,x,17.7,F-.9,1.3,.12,1.4)}
 // The hall: two stone piers, the great fan of glass, a curved gable with ball finials.
 const Z=F+1.15,w=8.1,cy=11.6,Rr=6.2;k.box(BRICK[0],0,.6,F-3,2*w-.1,17.6,8.2);brick(k,-w,w,.6,18,Z);for(const s of [-1,1])brick(k,F-6,Z,.6,18,s*w,s);
 const top=[[-w-.3,18],[w+.3,18],[w+.3,18.7],[w-.5,18.9],...Array.from({length:9},(_,i)=>{const t=i/8;return [(w-.9)*(1-t)+4.6*t,19+2.4*t*t]}),[4.6,21.8],...Array.from({length:9},(_,i)=>{const a=(i+1)/10*PI;return [4.1*cos(a),21.9+2.3*sin(a)]}),[-4.6,21.8]];const L=top.slice(3,13).map(([x,y])=>[-x,y]).reverse();k.die(CREAM,0,0,Z-.1,[...top,...L.slice(1),[-w-.3,18.7]],.9);k.die(BRICK[1],0,0,Z+.4,[[-w+.9,18.6],[w-.9,18.6],[4.1,21.2],...Array.from({length:9},(_,i)=>{const a=(i+1)/10*PI;return [3.5*cos(a),21.6+1.9*sin(a)]}),[-4.1,21.2]],.16);
 for(let i=0;i<11;i++){const a=i/10*PI;k.box(snow,4.15*cos(a),21.95+2.3*sin(a),Z+.1,.85,.14,1)}for(const [x,y] of [[-w-.1,18.7],[w+.1,18.7],[-4.5,21.8],[4.5,21.8],[0,24.2]]){k.drum(STONE,x,y,Z,.36,.4,.24,8);k.dome(GOLD,x,y+.4,Z,.3,.5,10,4);k.dot(x,y+.75,Z+.3,.13,'#ffe39a')}wreath(k,0,20.9,Z+.6,1.15);
 cornice(k,-w,w,17.4,Z,.7);for(const e of [-1,1]){quoins(k,e*(w-.45),.9,17.3,Z+.04);k.box(STONE,e*(Rr+.75),.8,Z+.12,.75,cy-.9,.5);k.box(CREAM,e*(Rr+.75),cy-.5,Z+.16,1.1,.5,.7)}
 {const N=26,P=(t,r,z)=>[r*cos(t),cy+r*sin(t),z];for(const [r0,r1,z,c] of [[Rr,Rr+.55,.34,CREAM],[Rr+.55,Rr+.85,.22,GOLD]])for(let i=0;i<N;i++){const a=i/N*PI,b=(i+1)/N*PI;k.quad(c,P(a,r0,Z+z),P(a,r1,Z+z),P(b,r1,Z+z),P(b,r0,Z+z));k.quad(STONE,P(b,r0,Z+z),P(b,r0,Z),P(a,r0,Z),P(a,r0,Z+z));if(r0===Rr)k.dot(...P(a,Rr+.28,Z+.44),.1,spark[i%4])}
  for(let j=0;j<4;j++)for(let i=0;i<13;i++){const a=i/13*PI,b=(i+1)/13*PI,r0=Rr*j/4,r1=Rr*(j+1)/4,c=j===3&&i%2?'#8fd0d8':j===1&&i%3===0?'#e88a6a':GLOW[(i+j)%3];j?k.quad(c,P(a,r0,Z+.06),P(a,r1,Z+.06),P(b,r1,Z+.06),P(b,r0,Z+.06)):k.tri(c,P(0,0,Z+.06),P(a,r1,Z+.06),P(b,r1,Z+.06))}
  for(let i=0;i<=13;i++){const t=i/13*PI;k.die(IRON,0,cy,Z+.16,[[-.07*sin(t),.07*cos(t)],[.07*sin(t),-.07*cos(t)],[Rr*cos(t)+.05*sin(t),Rr*sin(t)-.05*cos(t)],[Rr*cos(t)-.05*sin(t),Rr*sin(t)+.05*cos(t)]],.12)}for(const r of [Rr*.25,Rr*.5,Rr*.75])for(let i=0;i<N;i++){const a=i/N*PI,b=(i+1)/N*PI;k.quad(IRON,P(a,r-.07,Z+.2),P(a,r+.07,Z+.2),P(b,r+.07,Z+.2),P(b,r-.07,Z+.2))}
  k.box(CREAM,0,cy-.45,Z+.2,2*Rr+1,.45,.5);for(let i=0;i<5;i++)win(k,(i-2)*2.45,7.3,1.9,3.6,Z+.02,{round:false,cols:2,bars:2,lit:GLOW[i%3],sill:false})}
 // Doors under the vault: three pairs in green, each under its own fan.
 for(let i=-1;i<=1;i++){const x=i*4.2,ww=2.7;k.die(CREAM,x,.86,Z,arched(ww+.7,3.4),.36);k.die(GLOW[1],x,.86,Z+.12,arched(ww,3.4),.3);k.box(i?IRON:WINE,x,.86,Z+.26,ww,2.9,.2);for(const e of [-1,1]){k.box(GLOW[2],x+e*ww*.25,2.05,Z+.38,ww*.34,1.45,.05);k.box(GOLD,x+e*.2,1.95,Z+.4,.1,.36,.08)}k.box(CREAM,x,3.76,Z+.34,ww+.1,.18,.14);for(let j=1;j<6;j++){const a=j/6*PI;k.die(IRON,x,4.26,Z+.3,[[-.05*sin(a),.05*cos(a)],[.05*sin(a),-.05*cos(a)],[ww/2*cos(a),ww/2*sin(a)-.04],[ww/2*cos(a),ww/2*sin(a)+.04]],.08)}wreath(k,x,2.75,Z+.5,.52)}
 tower(k);
 // A round corner pavilion under a copper dome answers the tower at the far end.
 {const x=HALF-.2,z=F-1.6,t=turn(k,(i,j)=>pick(BRICK,i,j),[x,.6,z],fine([[2.7,0],[2.7,15.4]],.55),{n:22});for(const y of [6.7,13.7]){turn(k,CREAM,[x,y,z],[[2.75,0],[3.1,.12],[3.1,.42],[2.75,.5]],{n:22});turn(k,snow,[x,y+.5,z],[[3.05,0],[2.7,.1]],{n:22})}for(let i=-1;i<=2;i++){const a=i*.62;for(const [y,h] of [[1.6,2.6],[8.7,2.3]])k.box(CREAM,x+2.72*sin(a),y-.15,z+2.72*cos(a),1.35,h+.9,.16,a),k.box(pick(GLOW,i+4,y),x+2.8*sin(a),y,z+2.8*cos(a),1.02,h+.6,.12,a),k.box(IRON,x+2.87*sin(a),y,z+2.87*cos(a),.07,h+.6,.06,a),k.box(IRON,x+2.87*sin(a),y+h*.6,z+2.87*cos(a),1,.07,.06,a)}
  turn(k,CREAM,[x,16,z],[[2.6,0],[3.2,.2],[3.2,.6],[2.8,.7]],{n:22});hat(k,'dome',[x,16.6,z],2.9,4.4,['#3f8f7c','#4fa48f','#357a6a'],{n:22,frost:.5})}
 // Iron and glass: twin rows of columns, latticed girders, thirteen ribs, the glass itself is laid on afterwards.
 const cz=(F+.7+FRONT)/2,rib=t=>[SPRING+.75+R*sin(t),cz+(FRONT-F-.7)/2*cos(t)];
 for(const x of [-23.6,-10.4,10.4,23.6]){for(const z of [FRONT,F+1.9]){const f=z===FRONT;k.drum(STONE,x,f?0:.86,z,.55,f?.9:.3,.42,10);k.drum(IRON,x,f?.9:1.16,z,.24,SPRING-(f?.9:1.16),.18,10);for(const y of [1.5,4.6])k.drum(GOLD,x,y,z,.3,.14,.3,10);k.drum(CREAM,x,SPRING-.45,z,.24,.45,.5,10);
   if(f)for(const e of [-1,1]){if(abs(x+e*2)>HALF)continue;for(let i=0;i<8;i++){const a=i/8*PI/2,b=(i+1)/8*PI/2,q=1.9;k.quad(LEAF,[x+e*(q-q*cos(a)),SPRING-q+q*sin(a)-.09,z+.06],[x+e*(q-q*cos(b)),SPRING-q+q*sin(b)-.09,z+.06],[x+e*(q-q*cos(b)),SPRING-q+q*sin(b)+.09,z+.06],[x+e*(q-q*cos(a)),SPRING-q+q*sin(a)+.09,z+.06]);k.quad(LEAF,[x+e*(q-q*cos(b)),SPRING-q+q*sin(b)-.09,z+.05],[x+e*(q-q*cos(a)),SPRING-q+q*sin(a)-.09,z+.05],[x+e*(q-q*cos(a)),SPRING-q+q*sin(a)+.09,z+.05],[x+e*(q-q*cos(b)),SPRING-q+q*sin(b)+.09,z+.05])}for(let i=0;i<10;i++){const a=i/10*2*PI;k.box(GOLD,x+e*(.62+.3*sin(a)),SPRING-.62+.3*cos(a),z+.06,.12,.07,.07)}}}}
 for(const z of [FRONT,F+1.9]){k.box(IRON,0,SPRING,z,2*HALF+.6,.14,.3);k.box(IRON,0,SPRING+.72,z,2*HALF+.6,.16,.34);if(z===FRONT){for(let x=-HALF,i=0;x<HALF;x+=.8,i++){k.quad(LEAF,[x,SPRING+(i%2?.7:.1),z+.05],[x+.1,SPRING+(i%2?.7:.1),z+.05],[x+.9,SPRING+(i%2?.1:.7),z+.05],[x+.8,SPRING+(i%2?.1:.7),z+.05]);k.box(GOLD,x+.8,SPRING+.36,z+.14,.12,.12,.06)}swag(k,-23.6,-10.4,SPRING+.05,z+.26,4,.6);swag(k,-10.4,10.4,SPRING+.05,z+.26,6,.5);swag(k,10.4,23.6,SPRING+.05,z+.26,4,.6)}}
 for(let i=0;i<=12;i++){const x=-HALF+i*4,N=16;for(let j=0;j<N;j++){const [y,z]=rib(j/N*PI),[Y,Zz]=rib((j+1)/N*PI),t=.13;for(const e of [-1,1]){const u=x+e*t;e>0?k.quad(IRON,[u,y-.16,z],[u,Y-.16,Zz],[u,Y+.12,Zz],[u,y+.12,z]):k.quad(IRON,[u,Y-.16,Zz],[u,y-.16,z],[u,y+.12,z],[u,Y+.12,Zz])}k.quad(i%3?LEAF:CREAM,[x-t,y+.12,z],[x+t,y+.12,z],[x+t,Y+.12,Zz],[x-t,Y+.12,Zz])}if(i%2===0){const [y,z]=rib(PI*.36);k.dot(x,y+.2,z+.05,.13,'#ffe8ad')}}
 for(let j=1;j<8;j++){const [y,z]=rib(j/8*PI);k.box(j===4?CREAM:IRON,0,y-.04,z,2*HALF,.12,.12)}
 // Raised lantern along the crown, capped with snow; stars of light hang below it.
 {const [y]=rib(PI/2);k.box(IRON,0,y+.1,cz,2*HALF,.12,2.1);k.box(GLOW[2],0,y+.2,cz,2*HALF-.3,.5,1.5);for(let x=-HALF;x<=HALF;x+=1.33)k.box(IRON,x,y+.2,cz+.78,.1,.52,.08);k.gable(IRON,0,y+.72,cz,2*HALF+.3,2.1,.55,true,IRON);k.box(snow,0,y+1.02,cz,2*HALF,.2,1.1);for(let i=0;i<11;i++){const x=-20+i*4;k.box(GOLD,x,y-1.9,cz,.04,1.9,.04);k.drum(GOLD,x,y-2.5,cz,.12,.16,.34,6);k.drum('#ffe2a0',x,y-2.95,cz,.3,.46,.34,6);k.dot(x,y-2.7,cz+.3,.24,'#ffd07a')}}
 // The end of the shed: a fan of iron over the way in and out.
 for(const x of [-HALF,HALF])for(let j=1;j<8;j++){const t=j/8*PI,[y,z]=rib(t);const n=8;for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,p=u=>[SPRING+.75+(y-SPRING-.75)*u,cz+(z-cz)*u],[Y0,Z0]=p(a),[Y1,Z1]=p(b);if(a<.3)continue;for(const e of [-1,1])e>0?k.quad(LEAF,[x+.04,Y0-.05,Z0+.05],[x+.04,Y0+.05,Z0-.05],[x+.04,Y1+.05,Z1-.05],[x+.04,Y1-.05,Z1+.05]):k.quad(LEAF,[x-.04,Y1-.05,Z1+.05],[x-.04,Y1+.05,Z1-.05],[x-.04,Y0+.05,Z0-.05],[x-.04,Y0-.05,Z0+.05])}}
 // Life on the platform, to either side of where the train stands.
 stall(k,-13.6,F+2.6,3.7,WINE,IRON);stall(k,13.4,F+2.6,4.1,'#a3202f',CREAM,{goods:true,aw:['#a3202f','#fff3df']});stall(k,20.4,F+2.7,3.6,IRON,WOOD,{aw:['#c42a3e','#fff3df']});phone(k,-9.9,F+2.4);pillar(k,-8.2,F+2.6);phone(k,9.8,F+2.4);
 post(k,-18.2,F+5.2,4.9);post(k,17,F+5.2,4.9);post(k,-6.6,F+3.4,4.6);post(k,6.6,F+3.4,4.6);bench(k,-17.4,F+3);bench(k,-21.2,F+3.2);bench(k,17,F+3.2);trunks(k,-11,F+4.4,3,1);trunks(k,-19.6,F+4.5,2,3);trunks(k,11,F+4.6,3,2);trolley(k,-15.4,F+5);trolley(k,22,F+5.2);gifts(k,8.2,F+4.6);gifts(k,-22.8,F+4.8);
 for(const [x,z,h] of [[-23,F+2.2,4.4],[23,F+2.1,4.2],[-5.4,F+2,3.5],[5.4,F+2,3.5],[15.6,F+2,3.2]])fir(k,x,z,h);for(const e of [-1,1]){k.drum(WOOD,18.4+e*.8,.86,F+4.7,.3,.5,.3,8);k.drum(CREAM,18.4,.86,F+4.7,.08,.85,.5,10)}
};
/** The rainbow in even steps, u from 0 to 1: red, orange, yellow, green, turquoise, blue, violet, pink. */
const bow=u=>{const s=[.975,1.05,1.122,1.36,1.5,1.6,1.735,1.885],q=max(0,min(.9999,u))*7,i=floor(q);return (s[i]+(s[i+1]-s[i])*(q-i))%1};
/** The panes of the vault, laid on the finished ironwork: a rainbow from one end of the station to the other,
 *  pane by pane, with snow drifted along the top. Only the glass is coloured; the building keeps its brick. */
export function glaze(node,s=1){
 const cz=(F+.7+FRONT)/2,depth=(FRONT-F-.7)/2,pos=[],col=[],idx=[],N=16,M=48;for(let i=0;i<M;i++)for(let j=0;j<N;j++){const x0=(-HALF+i+.05)*s,x1=(-HALF+i+.95)*s,a=j/N*PI,b=(j+1)/N*PI,P=(x,t)=>[x,(SPRING+.75+R*sin(t))*s,(cz+depth*cos(t))*s],n=pos.length/3,u=sin((a+b)/2),r=abs(sin(i*91.7+j*37.3)*43758.5)%1,white=u>.965,q=new T.Color().setHSL(bow((i+.5)/M),.95,.5+.09*r),alpha=white?.58:.38+.13*r+.08*u,c=white?[.88,.93,1]:[q.r,q.g,q.b];
  pos.push(...P(x0,a),...P(x1,a),...P(x1,b),...P(x0,b));for(let q=0;q<4;q++)col.push(...c,alpha);idx.push(n,n+1,n+2,n,n+2,n+3)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,4));g.setIndex(idx);const m=put(node,new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide})));m.renderOrder=3;return m
}
