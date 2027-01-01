// The reader's side of the line at Queen Mary Park: a row of small cottages in every colour, with little lamps,
// fir saplings and presents between them. All of it is low, and lower the nearer it stands, so that the
// train on the far side is always seen over the roofs.
import {T,PI,group,Cut,Garland,spill,fold,snow,gold,jewels,createPrng,lampLit} from './paper.js';
import {railZ,ease} from './route.js';
import {wreath} from './express.js';
import {raise} from './lamps.js';
const {sin,cos,atan2,hypot}=Math,W='#fffaf0',lit=['#ffd685','#ffc261','#ffe2a0'];
// Wall, trim, roof, door.
const COLOURS=[['#e8506f',W,'#1f8a70','#fff0c0'],['#2fa896',W,'#e0483c','#ffd257'],['#f5ad2c',W,'#4058c8','#e0483c'],['#7466d8',W,'#f0782f','#ffe29b'],['#4a9be6',W,'#d2345f','#fff0c0'],['#f07f35',W,'#2a6cae','#2f8f78'],['#86c044',W,'#9038a4','#fff0c0'],['#e9c48f','#d9473f','#c02a26','#2f8f78']];
const lift=(m,k,q)=>{const a=m.geometry.attributes.color;for(let i=0;i<a.array.length;i++)a.array[i]*=k;m.material=lampLit(q);return m};
/** A window: white frame, warm panes with one cross, a snowy sill. */
function pane(c,l,x,y,z,w,h,n=0){c.block(W,x,y,z,w+.12,h+.12,.05);c.block(lit[n%3],x,y,z+.03,w,h,.03);c.block(W,x,y,z+.05,.035,h,.02);c.block(W,x,y,z+.05,w,.035,.02);c.block(snow,x,y-h/2-.09,z+.06,w+.2,.06,.14);l.dot(x,y,z+.09,.085,'#ffbc4a')}
function door(c,l,x,z,col,h=.68){c.block(W,x,h/2+.05,z,.48,h+.1,.05);c.block(col,x,h/2+.03,z+.03,.36,h,.05);c.disk(col,x,h+.03,z+.03,.18,.05,14);c.disk(gold,x+.11,h*.46,z+.075,.026,.03,8);wreath(c,x,h*.72,z+.07,.12);c.block('#e9eefc',x,.05,z+.2,.6,.1,.3);l.dot(x-.33,h+.02,z+.08,.06,'#ffcf6a');l.dot(x+.33,h+.02,z+.08,.06,'#ffcf6a')}
/** The candy edge of a gable, and its lights. */
function edge(c,l,w,y,r,z,k){const L=hypot(w/2,r),n=Math.round(L/.17);for(const e of [-1,1])for(let i=0;i<n;i++){const u=(i+.5)/n,x=e*w/2*u,Y=y+r*(1-u);c.block(i%2?'#ffffff':['#e8404f','#2f9e63','#f0a02e'][k%3],x,Y,z,L/n+.02,.1,.07,0,0,-e*atan2(r,w/2));l.dot(x,Y-.07,z+.07,.045,jewels[(i+k)%6],u*.3)}}
const chimney=(c,x,y,z)=>{c.block('#a4513f',x,y,z,.28,.62,.28);c.block('#7f3a2e',x,y+.28,z,.34,.08,.34);c.block(snow,x,y+.35,z,.32,.08,.32)};
const TYPES=[
 // Gable to the front.
 (c,l,[a,,t,d],n)=>{const w=2.1,h=1,D=1.9,r=.86,q=atan2(r,w/2),L=hypot(w/2,r);c.block(a,0,h/2,0,w,h,D);c.die(a,0,h,0,[[-w/2,0],[w/2,0],[0,r]],D);for(const e of [-1,1]){c.block(t,e*(w/4+.05),h+r/2+.02,0,L+.24,.09,D+.34,0,0,-e*q);c.block(snow,e*(w/4+.02),h+r/2+.1,0,L*.86,.07,D+.22,0,0,-e*q)}c.block(snow,0,h+r+.1,0,.24,.1,D+.24);edge(c,l,w+.22,h-.06,r+.08,D/2+.19,n);door(c,l,0,D/2+.02,d);for(const e of [-1,1])pane(c,l,e*.67,.56,D/2+.02,.34,.4,n+e);c.disk(W,0,h+.34,D/2+.03,.19,.05,18);c.disk(lit[n%3],0,h+.34,D/2+.06,.14,.04,18);l.dot(0,h+.34,D/2+.12,.08,'#ffbc4a');chimney(c,.55,h+r*.78,-.35);return h+r},
 // Eaves to the front, a small gable over the door.
 (c,l,[a,,t,d],n)=>{const w=2.8,h=.95,D=1.6,r=.7,q=atan2(r,D/2),L=hypot(D/2,r);c.block(a,0,h/2,0,w,h,D);c.die(a,0,h,0,[[-D/2,0],[D/2,0],[0,r]],w,0,PI/2);for(const e of [-1,1]){c.block(t,0,h+r/2+.02,e*(D/4+.05),w+.32,.09,L+.24,e*q);c.block(snow,0,h+r/2+.1,e*(D/4+.02),w+.2,.07,L*.8,e*q)}c.block(snow,0,h+r+.1,0,w+.22,.1,.24);
  const z=D/2+.16;c.block(a,0,h*.62,z-.08,.86,h*1.24,.34);c.die(a,0,h*1.22,z-.08,[[-.43,0],[.43,0],[0,.42]],.34);for(const e of [-1,1]){c.block(t,e*.24,h*1.22+.24,z-.06,.68,.07,.5,0,0,-e*.77);c.block(snow,e*.22,h*1.22+.31,z-.06,.54,.06,.42,0,0,-e*.77)}door(c,l,0,z+.1,d,.66);c.star(gold,0,h*1.22+.14,z+.13,.13);l.dot(0,h*1.22+.14,z+.18,.07,'#ffd257');for(const x of [-1,1])pane(c,l,x*.92,.54,D/2+.02,.5,.4,n+x);for(let i=0;i<13;i++){const x=(i/12-.5)*(w+.2);if(Math.abs(x)>.5)l.dot(x,h-.06,D/2+.24,.05,jewels[(i+n)%6],i*.02)}chimney(c,-.95,h+r*.9,-.2);return h+r},
 // A tent of a house, roof down to the snow, the front all glass.
 (c,l,[a,,t,d],n)=>{const w=2.3,r=1.95,D=1.7,q=atan2(r,w/2),L=hypot(w/2,r);c.die(a,0,.05,0,[[-w/2,0],[w/2,0],[0,r]],D);for(const e of [-1,1]){c.block(t,e*(w/4+.05),r/2+.08,0,L+.2,.09,D+.34,0,0,-e*q);c.block(snow,e*(w/4+.01),r/2+.24,0,L*.72,.07,D+.22,0,0,-e*q)}c.die(W,0,.62,D/2+.02,[[-.72,0],[.72,0],[0,1.16]],.05);c.die(lit[n%3],0,.66,D/2+.05,[[-.62,0],[.62,0],[0,1.02]],.04);c.block(W,0,1.1,D/2+.08,.04,.96,.03);c.block(W,0,.98,D/2+.08,.84,.04,.03);door(c,l,0,D/2+.02,d,.5);edge(c,l,w+.16,.02,r+.1,D/2+.19,n);l.dot(-.22,.84,D/2+.12,.09,'#ffbc4a');l.dot(.22,.84,D/2+.12,.09,'#ffbc4a');l.dot(0,1.25,D/2+.12,.09,'#ffbc4a');c.star(gold,0,r+.12,D/2+.24,.17);return r},
 // A shop under a round roof, with a striped awning over its window.
 (c,l,[a,,t,d],n)=>{const w=2.4,h=.95,D=1.7,R=w/2,r=.72,q=Array.from({length:13},(_,i)=>[R*cos(i/12*PI),r*sin(i/12*PI)]);c.block(a,0,h/2,0,w,h,D);c.die(a,0,h,0,q,D);for(let i=0;i<12;i++){const [x,y]=q[i],[X,Y]=q[i+1],A=atan2(Y-y,X-x),L=hypot(X-x,Y-y)+.05;c.block(t,(x+X)/2*1.04,h+(y+Y)/2*1.05+.02,0,L,.09,D+.3,0,0,A);if(i>1&&i<10)c.block(snow,(x+X)/2*1.08,h+(y+Y)/2*1.12+.04,0,L,.08,D+.2,0,0,A);l.dot((x+X)/2*1.05,h+(y+Y)/2*1.06,D/2+.19,.05,jewels[(i+n)%6],i*.02)}
  c.block(W,-.36,.5,D/2+.02,1.3,.66,.05);c.block(lit[n%3],-.36,.5,D/2+.05,1.18,.54,.04);for(const x of [-.75,-.36,.03])c.block(W,x,.5,D/2+.08,.035,.54,.02);for(const x of [-.6,-.1])l.dot(x,.46,D/2+.12,.09,'#ffbc4a');for(let i=0;i<7;i++)c.block(i%2?'#ffffff':t,-.96+i*.2,.95,D/2+.2,.2,.04,.44,.5);door(c,l,.78,D/2+.02,d,.64);c.disk(W,0,h+.32,D/2+.03,.24,.05,20);c.disk('#fff3c4',0,h+.32,D/2+.06,.19,.04,20);c.star('#e8404f',0,h+.32,D/2+.1,.13);return h+r}
];
/** What stands in the snow before a cottage. */
function yard(c,l,n,w){
 c.drum(snow,0,.02,.2,w*.78,.1,w*.7,0,0,20);const e=n%2?1:-1;
 for(let i=0;i<3;i++){const y=.22+i*.24,r=.32-i*.085;c.add(new T.ConeGeometry(r,.36,9),i%2?'#2a8a58':'#17693f',e*(w/2+.36),y,.9)}c.star(gold,e*(w/2+.36),.93,.9,.09);l.dot(e*(w/2+.36),.93,.96,.06,'#ffd257');for(let i=0;i<7;i++){const a=i*2.3;l.dot(e*(w/2+.36)+(.3-.035*i)*sin(a),.16+.1*i,.9+(.3-.035*i)*cos(a),.035,jewels[i%6],i*.03)}
 const [A,B]=[['#e8303f','#ffd257'],['#3a7fe0','#ffffff'],['#1f9a6a','#ff7fb4'],['#8a55d6','#ffd257']][n%4],x=-e*(w/2+.2);c.block(A,x,.17,1,.34,.3,.34,0,.3);c.block(B,x,.17,1,.08,.31,.35,0,.3);c.block(B,x,.17,1,.35,.31,.08,0,.3);for(const s of [-1,1])c.disk(B,x+s*.07,.36,1,.07,.04,10);
 for(let i=0;i<4;i++)for(const s of [-1,1]){c.block(W,s*(.5+i*.19),.14,1.32,.05,.26,.04);if(i<3)c.block(W,s*(.6+i*.19),.17,1.31,.2,.04,.03)}
}
const models=new Map();
/** One cottage anywhere on the snow: n chooses its shape, its colours and what stands in its yard. Each is cut once. */
export function cottage(n,x,z,k,yaw){
 const t=(n*3+(n>>2))%4,key=t+'/'+(n*5)%8+'/'+n%4;
 if(!models.has(key)){const g=group(),c=new Cut(g),l=new Garland(g),h=TYPES[t](c,l,COLOURS[(n*5)%8],n);yard(c,l,n,[2.1,2.8,2.3,2.4][t]);models.set(key,{mesh:lift(c.seal(),.92,.05),bulbs:l.b,h:h+.35})}
 const {mesh,bulbs,h}=models.get(key),node=group(),body=group(node),l=new Garland(body);body.add(mesh.clone());body.scale.setScalar(k);l.b=bulbs;
 const glow=spill(body,0,.2,1.3,2.8,1.5,.2,'#ff9a3c'),pool=spill(body,0,.06,1.1,5.2,3.6,.2,'#ff9a48',true);
 const at=fold(node,x,z,h*k,{y:-.17,yaw,kind:'town',pace:1.6,stage:true});l.seal(at+.3);node.userData.follow=u=>{glow.material.opacity=.2*ease(.7,1,u);pool.material.opacity=.26*ease(.7,1,u)}
}
/** Builds the row. field: what is still free, see winter.js. Returns how many of each stand. */
export function hamlet(field){
 const {round:free,off}=field(584,668),r=createPrng(2718),done=[],near=(x,z,R)=>done.some(q=>hypot(q[0]-x,q[1]-z)<R+q[2]),count=[0,0];let n=0;
 // The further from the rails, the taller it may be: never over the line from the lens to the wheels.
 for(const [from,to,step,d0,d1,k0] of [[591,662,4.9,9.4,11.4,.86],[589,664,5.6,14.4,17.4,1.06]])for(let x=from;x<=to;x+=step*(.92+.2*r())){
  let spot=null;for(let i=0;i<14&&!spot;i++){const X=x+(r()-.5)*2.6,Z=railZ(X)+d0+(d1-d0)*r(),R=1.95*k0;if(off(X,Z)>d0-.9&&free(X,Z,R)&&!near(X,Z,R))spot=[X,Z,R]}if(!spot)continue;done.push(spot);
  const [X,Z]=spot,k=k0*(.95+.12*r()),type=TYPES[(n*3+(n>>2))%4],node=group(),body=group(node),c=new Cut(body),l=new Garland(body),h=(type(c,l,COLOURS[(n*5)%8],n)+.35)*k,w=[2.1,2.8,2.3,2.4][(n*3+(n>>2))%4];yard(c,l,n,w);body.scale.setScalar(k);
  lift(c.seal(),.92,.05);const glow=spill(body,0,.2,1.3,2.8,1.5,.2,'#ff9a3c'),e=1.5*k,yaw=-.16+.32*r();
  const at=fold(node,X,Z,h,{y:-.17,yaw,kind:'town',pace:1.6,stage:true,pts:[[X-e,Z-e],[X+e,Z-e],[X+e,Z+e],[X-e,Z+e]]});l.seal(at+.3);node.userData.follow=u=>{glow.material.opacity=.2*ease(.7,1,u)};n++;count[0]++
 }
 // Little lamps in the gaps, half the size of those behind the train.
 const kinds=['candy','classic','star','globes','stockings','crook','baubles','pair'];let j=0;
 for(let x=589;x<664;x+=3.1){let s=null;for(let i=0;i<12&&!s;i++){const X=x+(r()-.5)*2,Z=railZ(X)+7.6+6.2*r();if(off(X,Z)>7&&free(X,Z,.45)&&!near(X,Z,.4))s=[X,Z]}if(!s)continue;done.push([...s,.5]);raise(kinds[j%8],...s,{n:j++,yaw:-.1+.2*r(),k:.6+.08*r()});count[1]++}
 return count
}
