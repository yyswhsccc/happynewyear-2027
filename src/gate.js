// The New Year gate, where the rainbow of the island line turns into the wooden ties of the street: the train comes
// down out of the sky, through it and into the town.
// Laid out before it was cut (all in units of the card, rails at 0, x across the line, +z the way the train leaves):
//   train       5.7 high, 1.45 to either side        clear opening  3.0 to either side, 7.7 high at the crown
//   springing   4.7, a round arch                    depth          1.5, the soffit closed right through
//   pylons      stepped, 3.05 to 4.85 from the middle, they carry the rings on a gold impost
// A midnight fan of New Year's Eve stands behind it: rays of card in the colours of the ride, gold ones before them.
// The lights run up from the feet to the star just ahead of the train, and the two lanterns swing after it has passed.
// No letters on it, and no clock: the last station has the only one.
import {T,PI,group,scene,zone,Cut,Garland,spill,snow,gold,lampLit,dice,createPrng,small} from './paper.js';
import {ride,timeAt} from './route.js';
import {place} from './coaster.js';
import {pxl} from './magic/falls.js';
const {sin,cos,exp,max,min,abs,atan2,hypot}=Math;
const R=3,SPRING=4.7,CROWN=R+SPRING,FOOT=-.2;
const cream='#fff3d6',ruby='#cf2440',wine='#8f1530',night='#22317e',ink='#18245f',brass='#d8973a',lit=['#ffd685','#ffc261','#ffe2a0'],green=['#17693f','#228050','#0f4a2d','#2f9a62'];
// The ride's colours once more, in full ink: the fan has to hold its own before a night full of lamps.
const fan=['#f2407f','#fb5a50','#ff8a2e','#ffc22e','#4fce72','#22bcd0','#3f80ff','#7f55f2','#e04fc4'].map(c=>new T.Color(c)),hueAt=u=>{const v=min(.9999,u)*(fan.length-1),i=Math.floor(v);return '#'+fan[i].clone().lerp(fan[i+1],v-i).getHexString()};
export const star=(n,r,k=.46)=>Array.from({length:n*2},(_,i)=>{const a=i*PI/n,q=i%2?r*k:r;return [q*sin(a),q*cos(a)]});
/** A stone of an arch ring: from r0 to r1, from angle a to b (0 is the right foot), z0 to z1. */
function stone(c,col,r0,r1,a,b,z0,z1){
 const P=(r,t,z)=>[r*cos(t),SPRING+r*sin(t),z],q=[P(r0,a,z0),P(r1,a,z0),P(r1,b,z0),P(r0,b,z0),P(r0,a,z1),P(r1,a,z1),P(r1,b,z1),P(r0,b,z1)],v=[];
 for(const [i,j,k,m] of [[4,5,6,7],[0,3,2,1],[1,2,6,5],[0,4,7,3],[0,1,5,4],[3,7,6,2]])v.push(...q[i],...q[j],...q[k],...q[i],...q[k],...q[m]);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();c.add(g,col,0,0,0)
}
// Every ring is cut from one and the same arc, so that none gapes at its neighbour.
const ARC=44,ring=(c,cols,r0,r1,z0,z1,each=2)=>{for(let i=0;i<ARC;i++)stone(c,cols[Math.floor(i/each)%cols.length],r0,r1,PI*i/ARC,PI*(i+1)/ARC,z0,z1)};
/** A paper lantern: ribs round a flame, two gold caps, a tassel. Hangs from the origin. */
function paperLantern(c,l,k,[a,b]){
 c.block(brass,0,-.16*k,0,.03,.34*k,.03);c.drum(gold,0,-.38*k,0,.24*k,.14*k,.17*k,0,0,12);
 for(let i=0;i<9;i++){const u=(i+.5)/9,r=k*.62*sin(PI*(.16+.68*u)),r2=k*.62*sin(PI*(.16+.68*min(1,u+.11)));c.drum(i%2?a:b,0,-(.45+u*.98)*k,0,r2,.112*k,r,0,0,16)}
 c.drum(gold,0,-1.49*k,0,.17*k,.13*k,.24*k,0,0,12);c.block(ruby,0,-1.75*k,0,.09*k,.42*k,.09*k);c.drum(gold,0,-1.6*k,0,.07*k,.08*k,.07*k,0,0,8);
 for(let i=0;i<8;i++)l.dot(.5*k*sin(i*PI/4),-.94*k,.5*k*cos(i*PI/4),.1*k,'#ffb14a',.6)
}
export const bauble=(c,l,x,y,z,r,col,late)=>{c.add(new T.IcosahedronGeometry(r,1),col,x,y,z);c.drum('#ffe08a',x,y+r*1.02,z,r*.3,r*.34,r*.26,0,0,8);l.dot(x-r*.3,y+r*.35,z+r*.9,r*.3,'#fff3d0',late)};
/** One side: plinth, fluted shaft with a lit window, impost, a lantern tower on its shoulder, and what lies at its foot. */
function pylon(c,l,e,r){
 const x=e*3.95,b=(col,y0,y1,w,d,ox=0)=>c.block(col,x+e*ox,(y0+y1)/2,0,w,y1-y0,d);
 b('#cdd9f4',FOOT,.02,2.3,2.7);b(cream,.02,.5,1.98,2.2);b(brass,.5,.6,2.04,2.26);b(ruby,.6,.92,1.86,2.02);b(gold,.92,1,1.92,2.08);
 b(night,1,4.16,1.62,1.62);
 // Flutes on the three sides that are seen, and a tall window of warm paper in the face, chevrons across it.
 for(const s of [-1,1]){c.block(gold,x+s*.77,2.58,.83,.09,3.16,.07);c.block(brass,x+s*.6,2.58,.83,.05,3.16,.05);for(const z of [-.5,0,.5])c.block(brass,x+s*.825,2.58,z,.05,3.1,.09)}
 c.block(cream,x,2.58,.825,.98,2.9,.05);c.block(lit[0],x,2.58,.855,.84,2.76,.04);
 for(let i=0;i<5;i++){const y=1.5+i*.52;c.die(i%2?ruby:night,x,y,.9,[[-.42,.12],[0,.36],[.42,.12],[.42,0],[0,.24],[-.42,0]],.05);l.dot(x,y+.05,.96,.12,'#ffc861',.1+i*.1)}
 c.die('#ffffff',x,3.86,.92,star(8,.2),.05);
 b(gold,4.16,4.26,1.84,1.9);b(ruby,4.26,4.44,1.74,1.8);b(cream,4.44,4.58,1.96,2.02);b(gold,4.58,4.7,2.08,2.14);b(snow,4.7,4.78,1.98,2.04,.02);
 for(let i=0;i<9;i++)l.dot(x-.92+i*.23,4.5,1.04,.05,i%2?'#ffe9b0':'#ffd257',.55);
 // The little tower on the shoulder, beside the rings: lit panes between gold bars, a stepped hat, a star.
 const X=e*4.62;c.block(ruby,X,4.94,0,.92,.34,.92);c.block(gold,X,5.13,0,1,.07,1);c.drum(lit[1],X,5.62,0,.3,.9,.36,0,0,8);
 for(let i=0;i<8;i++){const a=i*PI/4+PI/8;c.block(gold,X+.37*sin(a),5.62,.37*cos(a),.06,.92,.06,0,a)}l.dot(X,5.62,.4,.26,'#ffbc4a',.75);
 c.drum(gold,X,6.12,0,.52,.09,.52,0,0,8);c.drum(ruby,X,6.33,0,.46,.34,.2,0,0,8);c.drum(snow,X,6.4,0,.36,.24,.16,0,0,8);c.drum(gold,X,6.64,0,.06,.3,.03,0,0,8);c.die('#ffd257',X,6.92,0,star(5,.24),.09);l.dot(X,6.92,.1,.12,'#ffe39a',.85);
 // The arm for the hanging lantern.
 c.block(brass,e*5.3,4.36,.1,1.1,.09,.09);c.block(brass,e*5.12,4.12,.1,.74,.07,.07,0,0,e*.72);c.disk(gold,e*5.85,4.36,.1,.1,.12,12);
 // At the foot: a drift, two saplings, presents.
 c.add(new T.SphereGeometry(1,14,8).scale(1.65,.3,1.1),snow,x+e*.5,FOOT,1.1);
 for(const [dx,dz,k] of [[1.2,1.05,.95],[.75,-1.75,.8]]){for(let i=0;i<4;i++){const y=(.32+i*.42)*k,q=(.62-i*.135)*k;c.add(new T.ConeGeometry(q,.62*k,9),green[i%3],x+e*dx,FOOT+y,dz);c.add(new T.ConeGeometry(q*.62,.24*k,9),snow,x+e*dx,FOOT+y+.2*k,dz)}c.die(gold,x+e*dx,FOOT+2.02*k,dz,star(5,.17*k),.05);
  for(let i=0;i<11;i++){const a=i*2.4,u=i/11;l.dot(x+e*dx+(.56-.42*u)*k*sin(a),FOOT+(.28+1.5*u)*k,dz+(.56-.42*u)*k*cos(a),.05,['#ff5648','#ffd668','#60eada','#ff8fc6'][i%4],u*.4)}}
 for(const [dx,dz,w,h,A,B,q] of [[-.1,1.62,.62,.5,'#2f8fe0','#ffffff',.2],[.62,1.85,.48,.66,'#e8303f','#ffd257',-.25],[1.05,1.6,.36,.32,'#8a55d6','#ffe9a8',.5]]){const u=x+e*dx,y=FOOT+.16;c.block(A,u,y+h/2,dz,w,h,w,0,q);c.block(B,u,y+h/2,dz,w*.18,h*1.02,w*1.02,0,q);c.block(B,u,y+h/2,dz,w*1.02,h*1.02,w*.18,0,q);for(const s of [-1,1])c.disk(B,u+s*.1,y+h+.07,dz,.1,.06,10)}
}
export function gate(){
 const [x,,z]=place(ride.gate),a=place(ride.gate-.5),b=place(ride.gate+.5),g=group(scene,x,0,z),c=new Cut(g),l=new Garland(g),r=createPrng(2027),was=dice.roll,PASS=timeAt(ride.from+ride.gate-4.5);
 g.rotation.y=atan2(b[0]-a[0],b[2]-a[2]);dice.roll=createPrng(31);
 for(const e of [-1,1])pylon(c,l,e,r);
 // The rings, one before the other: soffit, ruby with gold stars, midnight with lamps, a rope of beads, a scalloped lip.
 ring(c,[cream,'#ffe7bd'],R,R+.2,-.75,.75);ring(c,[gold],R-.02,R+.1,.75,.84);ring(c,[gold],R-.02,R+.1,-.84,-.75);
 ring(c,[ruby,'#dc3350'],R+.2,R+.78,-.62,.66);ring(c,[gold,brass],R+.78,R+.92,-.68,.76,1);ring(c,[night,ink],R+.92,R+1.36,-.56,.58,4);ring(c,[cream],R+1.36,R+1.5,-.6,.66);
 for(let i=1;i<14;i++){const t=PI*i/14,q=R+.49;c.die(i%2?'#ffe08a':cream,q*cos(t),SPRING+q*sin(t),.7,star(i%2?5:4,i%2?.19:.14,i%2?.46:.32),.06,0,0,t-PI/2)}
 for(let i=0;i<=30;i++){const t=PI*i/30,late=.7+.7*sin(t),q=R+1.14;l.dot(q*cos(t),SPRING+q*sin(t),.66,.075,['#ffe9b0','#ff8fc6','#8ef4e3','#ffd257','#b7a2ff'][i%5],late);if(i%2)l.dot((R+.02)*cos(t),SPRING+(R+.02)*sin(t),.9,.055,'#ffe2a0',late-.1)}
 // The fan behind: long rays in the colours of the ride, from the first climb on the left to the landing on the right, and gold ones between.
 const N=25;for(let i=0;i<N;i++){const t=PI*(1-(i+.5)/N),u=(i+.5)/N,long=i%2===0,h=(long?2.55:1.75)*(.72+.42*sin(t)),r0=R+1.4,w=long?.34:.24,ox=r0*cos(t),oy=SPRING+r0*sin(t),turn=t-PI/2,col=hueAt(u);
  c.die(col,ox,oy,-.34,[[-w*.62,0],[w*.62,0],[w,h*.66],[0,h],[-w,h*.66]],.09,0,0,turn);c.die(cream,ox,oy,-.27,[[-w*.1,h*.08],[w*.1,h*.08],[w*.16,h*.58],[0,h*.8],[-w*.16,h*.58]],.06,0,0,turn);
  if(i<N-1){const s=PI*(1-(i+1)/N),k=1.12*(.8+.3*sin(s));c.die(i%2?gold:'#ffd98a',r0*cos(s),SPRING+r0*sin(s),-.18,[[-.11,0],[.11,0],[.17,k*.6],[0,k],[-.17,k*.6]],.08,0,0,s-PI/2)}
  const q=r0+h+.06;if(long){c.die('#ffe08a',q*cos(t),SPRING+q*sin(t),-.28,star(5,.2),.08);l.dot(q*cos(t),SPRING+q*sin(t),-.14,.12,'#fff0b8',1.25+.35*sin(t))}else l.dot((q-.1)*cos(t),SPRING+(q-.1)*sin(t),-.2,.075,'#'+new T.Color(col).lerp(new T.Color('#ffffff'),.35).getHexString(),1.15+.3*sin(t))}
 // Pine and glass along the edge between the rings and the fan, thickest at the shoulders, open under the star.
 for(let i=0;i<96;i++){const t=PI*(i+.5)/96,d=abs(t-PI/2);if(d<.3)continue;const q=R+1.5+.12*sin(i*2.1),s=.24+.06*sin(i*1.7);c.die(green[i%4],q*cos(t),SPRING+q*sin(t),.5+.14*(i%3),[[0,-s],[-s*.42,-s*.2],[-s*.2,s*.5],[0,s],[s*.2,s*.5],[s*.42,-s*.2]],.06,.25*sin(i),.3*cos(i*1.3),t-PI/2+1.1*sin(i*2.4));if(i%4===1)l.dot(q*cos(t),SPRING+q*sin(t),.92,.06,['#ff5648','#ffd668','#60eada','#7fb4ff'][(i>>2)%4],.7+.6*sin(t))}
 for(let i=0;i<14;i++){const t=PI*(i+.5)/14;if(abs(t-PI/2)<.34)continue;const q=R+1.52;bauble(c,l,q*cos(t),SPRING+q*sin(t)-.12,.86,.17+.03*(i%2),['#e8303f','#ffc23a','#3a8fe8','#ff7fbf','#35b56a','#a06be0'][i%6],.8+.6*sin(t))}
 // The star of the new year, and a bow under it.
 const top=CROWN+1.62;c.die(wine,0,top,.36,star(8,1.86,.44),.1);c.die('#e8791c',0,top,.46,star(8,1.68,.43),.12);c.die('#ffb52a',0,top,.58,star(8,1.4,.44),.12);c.die('#ffd766',0,top,.7,star(8,1.02,.46),.1);c.die('#fff0b8',0,top,.8,star(8,.54,.48),.1);
 for(let i=0;i<16;i++){const t=i*PI/8,q=i%2?.74:1.66;l.dot(q*sin(t),top+q*cos(t),.86,i%2?.035:.075,i%2?'#ffcf6a':'#ffd257',1.75)}l.dot(0,top,.98,.13,'#ffc85a',1.85);
 for(const e of [-1,1]){c.die(ruby,0,CROWN+.42,.82,[[0,0],[e*.42,.36],[e*.98,.42],[e*1.08,.02],[e*.94,-.32],[e*.4,-.24]],.16);c.die(wine,0,CROWN+.42,.93,[[e*.14,0],[e*.44,.17],[e*.76,.2],[e*.72,-.1],[e*.42,-.12]],.05);c.die('#e23a55',0,CROWN+.36,.76,[[0,0],[e*.2,-.02],[e*.86,-.92],[e*.56,-.86],[e*.46,-1.12]].map(([a,b])=>[a+e*.1,b*.62]),.07)}
 c.block('#ff6b80',0,CROWN+.42,.96,.36,.36,.2);c.die(gold,0,CROWN+.42,1.08,star(5,.15),.05);
 // A curtain of glass drops under the crown, none of them lower than a hand over the train's lamps.
 for(let i=-5;i<=5;i++){const X=i*.44,up=SPRING+Math.sqrt(R*R-X*X)-.02,low=max(6.35-.12*(i%2?1:0),up-1.15+.16*abs(i%2)),n=max(2,Math.round((up-low)/.24));for(let j=0;j<=n;j++){const Y=up-(up-low)*j/n;if(j===n){c.die(i%2?'#bfe9ff':'#ffe08a',X,Y,.1,i%2?[[0,-.2],[-.1,0],[0,.13],[.1,0]]:star(5,.15),.06);l.dot(X,Y,.18,.075,i%2?'#cfeaff':'#ffe39a',1.5)}else c.block(j%2?'#ffffff':'#d8ecff',X,Y,.1,.06,.09,.06,0,0,.785)}}
 const body=c.seal(),q=body.geometry.attributes.color;for(let i=0;i<q.array.length;i++)q.array[i]*=1.12;body.material=lampLit(.22);
 l.seal(PASS-2.1);
 // Hanging things: each in a frame of its own, so that they stay plumb and can swing.
 const hung=[-1,1].map((e,i)=>{const p=group(g,e*5.85,4.32,.1),d=new Cut(p),m=new Garland(p);paperLantern(d,m,.92,i?['#ff5a4e','#e8303f']:['#ff5a4e','#e8303f']);const o=d.seal(),v=o.geometry.attributes.color;for(let j=0;j<v.array.length;j++)v.array[j]*=1.25;o.material=lampLit(.3);m.seal(PASS-2.1);const s=spill(p,0,-.86,.3,2.8,2.8,.55,'#ff7a3c');return {p,s,e}});
 const halo=spill(g,0,top,-.5,8,8,.3,'#ff9f3a'),pool=spill(g,0,FOOT+.06,1.4,13,7,.3,'#ffa04a',true);
 dice.roll=was;
 // Gold dust thrown from the star as the engine passes under it: a push, the drag of the air, a slow fall.
 const n=small?90:180,P=[],V=[],C=[],pal=['#ffe7a8','#ffd06a','#ff9fd6','#9fe8ff','#c7a6ff','#ffffff'].map(q=>new T.Color(q));for(let i=0;i<n;i++){const t=r()*2*PI,k=1.6+4.6*r();P.push(1.5*sin(t),top+1.5*cos(t),.9);V.push(k*sin(t),k*cos(t)*.8+1.2,.6+2.6*r());const q=pal[Math.floor(r()*6)];C.push(q.r,q.g,q.b)}
 const dust=new T.BufferGeometry();for(const [k,v] of [['position',P],['push',V],['tint',C]])dust.setAttribute(k,new T.Float32BufferAttribute(v,3));const age={value:-1};
 const spray=new T.Points(dust,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{a:age,px:pxl},vertexShader:`attribute vec3 push,tint;uniform float a,px;varying vec3 c;varying float p;
  void main(){float s=fract(push.x*7.31+push.y*3.17),b=max(0.,a-s*.35),e=(1.-exp(-1.5*b))/1.5;vec3 q=position+push*e;q.y-=.9*b*b*.42;q.x+=.22*sin(b*3.+s*30.)*b;p=smoothstep(0.,.08,b)*(1.-smoothstep(1.7+s,2.6+s,b))*(.45+.55*sin(a*(9.+8.*s)+s*50.));c=tint;vec4 v=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*v;gl_PointSize=max(2.5,(.2+.2*s)*px*projectionMatrix[1][1]/(-v.z));}`,
  fragmentShader:'varying vec3 c;varying float p;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*((1.-smoothstep(.1,.38,d))*1.6+exp(-d*3.6)*(1.-smoothstep(.75,1.,d)))*max(0.,p),1.);}'}));spray.frustumCulled=false;spray.renderOrder=7;g.add(spray);
 zone(g,x,30);
 return (t,clock)=>{
  if(!g.visible)return;const u=t-PASS,on=min(1,max(0,(u+2.1)/1.6));
  age.value=u-.35;spray.visible=u>.35&&u<4.4;halo.material.opacity=on*(.2+.03*sin(clock*2.1))+.16*exp(-(((u-.5)/.5)**2));pool.material.opacity=.06+.26*on;
  // A pendulum that the rush of the train sets going: it lags, comes back and settles.
  for(const {p,s,e} of hung){const v=u-.5;p.rotation.z=.022*sin(clock*1.1+e)+(v>0?e*.2*exp(-.62*v)*sin(3.1*v):0);p.rotation.x=v>0?.13*exp(-.7*v)*sin(2.7*v):0;s.material.opacity=(.12+.42*on)*(.93+.05*sin(clock*9.1+e)+.03*sin(clock*23.7))}
 }
}
