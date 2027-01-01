// The garden of lights between City Centre and Rogers Place: three candy-striped arches over a path, a tall tree at the end
// of it, flakes and a star on poles, two deer bent from rods of light, glass balls in the snow, and strings of coloured
// lamps overhead. All of it folds up from left to right as the train comes past the glass bridge, and lights up from the
// foot to the tip. Like models under a stop-motion camera it moves in twelve poses a second, and only a little.
// Given where it stands on the page (onPage).
import {T,PI,Cut,Garland,group,fold,lastPiece,zone,scene,spill,snow,gold,jewels,lampLit,createPrng} from './paper.js';
import {star,bauble} from './gate.js';
import {tree} from './xmas.js';
import {raise} from './lamps.js';
import {mileage,timeAt,ease} from './route.js';
const {sin,cos,hypot,atan2,max,min,abs,floor}=Math;
const red='#f0303f',white='#fffaf0',ice='#dff2ff',blue='#5fa8ea',teal='#2fa08c',cream='#ffe9b8';
/** A round rod from one point to another, [x, y], at depth z. */
const rod=(c,ink,[x,y],[X,Y],r,z=0,Z=z)=>{const L=hypot(X-x,Y-y,Z-z),g=new T.CylinderGeometry(r,r,L*1.03,8),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3((X-x)/L,(Y-y)/L,(Z-z)/L));g.applyQuaternion(q);c.add(g,ink,(x+X)/2,(y+Y)/2,(z+Z)/2)};
/** Points evenly along a broken line, so many for every unit of it. */
function along(pts,every){const out=[];for(let i=1;i<pts.length;i++){const [a,b]=[pts[i-1],pts[i]],n=max(1,Math.round(hypot(b[0]-a[0],b[1]-a[1])/every));for(let j=i>1?1:0;j<=n;j++)out.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])}return out}
/** The same line bent softly through its points. */
function bent(p,n=5){const at=i=>p[max(0,min(p.length-1,i))],out=[p[0]];for(let i=0;i<p.length-1;i++)for(let j=1;j<=n;j++){const u=j/n,f=q=>at(i)[q]+.5*u*(at(i+1)[q]-at(i-1)[q]+u*(2*at(i-1)[q]-5*at(i)[q]+4*at(i+1)[q]-at(i+2)[q]+u*(3*(at(i)[q]-at(i+1)[q])+at(i+2)[q]-at(i-1)[q])));out.push([f(0),f(1)])}return out}
const alive=[];let T0=0;
/** Folds it up at its own moment: k pieces after the first. Returns when its lamps may begin. */
function stand(node,x,z,h,k,yaw=0,pace=1.6){
 fold(node,x,z,h,{y:-.17,yaw,kind:'lamp',stage:true,pace});return soon(lastPiece(),k)
}
function soon(o,k){o.up=T0+.17*k;const at=o.up+.39*o.pace;o.node.traverse(m=>{const pt=m.material?.uniforms?.pt;if(pt)pt.value=at+.3});return at+.1}
const pole=(c,l,x,h,r,inks,z=0)=>{const n=Math.ceil(h/.42);for(let i=0;i<n;i++)c.drum(inks[i%2],x,h*(i+.5)/n,z,r,h/n*1.02,r,0,0,10);c.drum(snow,x,.1,z,r*3.2,.2,r*2.4,0,0,14);for(let i=0;i<n*2;i++){const a=i*1.05;l.dot(x+r*1.5*sin(a),h*(i+.5)/(n*2),z+r*1.5*max(.2,cos(a)),.045,jewels[i%6],i*.03)}};
function arch(x,z,R,leg,inks,k,yaw){
 const out=group(),node=group(out),c=new Cut(node),l=new Garland(node),path=[];
 for(let y=0;y<leg;y+=.42)path.push([-R,y]);for(let i=0;i<=22;i++){const a=PI-i/22*PI;path.push([R*cos(a),leg+R*sin(a)])}for(let y=leg-.42;y>=-.01;y-=.42)path.push([R,y]);
 for(let i=1;i<path.length;i++)rod(c,inks[(i>>1)%2],path[i-1],path[i],.2);
 const n=path.length-1,mid=n/2;path.forEach(([a,b],i)=>{const d=hypot(a,b-leg)||1,up=b>leg,q=.27;l.dot(a+(up?a/d*q:a<0?-q:q),b+(up?(b-leg)/d*q:0),.1,.058,i%2?'#ffe9a8':jewels[(i>>1)%6],(mid-abs(i-mid))*.035)});
 // Fir and glass where the legs end, snow on the crown, a star over it.
 for(const e of [-1,1]){for(let j=0;j<7;j++)c.add(new T.ConeGeometry(.17,.62,6).rotateX(PI/2),j%2?'#1c7a50':'#2b9a63',e*R,leg,.1,0,j/7*2*PI,0);bauble(c,l,e*R-.24,leg-.2,.34,.19,red,.5);bauble(c,l,e*R+.24,leg-.2,.34,.19,gold,.5);bauble(c,l,e*R,leg-.42,.4,.21,'#3f8fe0',.5);c.add(new T.SphereGeometry(.46,12,7).scale(1,.42,1),snow,e*R,.08,0)}
 for(let i=-2;i<=2;i++){const a=PI/2+i*.3;bauble(c,l,(R-.55)*cos(a),leg+(R-.62-.08*abs(i))*sin(a),.05,.2+.04*(2-abs(i)),[red,gold,teal,gold,'#c44fd0'][i+2],.9)}
 c.die('#e2932c',0,leg+R+.62,-.02,star(5,.82),.12);c.die('#ffd257',0,leg+R+.62,.08,star(5,.68),.1);c.die('#fff3bf',0,leg+R+.62,.16,star(5,.36),.08);for(let i=0;i<5;i++){const a=i*2*PI/5;l.dot(.66*sin(a),leg+R+.62+.66*cos(a),.24,.09,'#fff2b8',1)}
 c.seal().material=lampLit(.34);spill(node,0,leg+R*.3,-.3,R*3.6,R*3.6,.16,inks[0]===white?'#7fb6ff':'#ffb060');
 l.seal(stand(out,x,z,leg+R+1.5,k,yaw))
}
/** A flake of ice with six arms, two layers of card, on a striped pole. */
function flake(x,z,h,R,k,turn){
 const out=group(),node=group(out),c=new Cut(node),l=new Garland(node);pole(c,l,0,h-R*.9,.11,[white,blue]);c.seal().material=lampLit(.2);l.seal(stand(out,x,z,h+R,k,.08));
 const head=group(node,0,h,.05),d=new Cut(head),m=new Garland(head);
 for(const [ink,w,z] of [[blue,.17,-.05],[ice,.1,.06]])for(let i=0;i<6;i++){const a=i*PI/3,p=(u,v)=>[R*(u*sin(a)+v*cos(a)),R*(u*cos(a)-v*sin(a))];rod(d,ink,p(0,0),p(1,0),w*R*.55,z);for(const e of [-1,1]){rod(d,ink,p(.42,0),p(.68,e*.25),w*R*.45,z);rod(d,ink,p(.68,0),p(.88,e*.19),w*R*.4,z)}}
 d.die('#ffffff',0,0,.14,star(6,R*.24,.62),.1);for(let i=0;i<6;i++){const a=i*PI/3,p=(u,v)=>[R*(u*sin(a)+v*cos(a)),R*(u*cos(a)-v*sin(a))];for(const [u,v,q] of [[.24,0,.07],[.46,0,.07],[.7,0,.07],[1,0,.12],[.68,.25,.085],[.68,-.25,.085],[.88,.19,.07],[.88,-.19,.07]])m.dot(...p(u,v),.17,q,u===1?'#ffffff':'#bfe3ff',u*.5)}
 d.seal().material=lampLit(.5);const s=spill(head,0,0,-.2,R*3.4,R*3.4,.4,'#7fbcff');m.seal(soon(lastPiece(),k)+.35);alive.push(b=>{head.rotation.z=turn*b;s.material.rotation=0})
}
/** A star that leans a little this way and that, with a tail of ribbons. */
function bigStar(x,z,h,R,k){
 const out=group(),node=group(out),c=new Cut(node),l=new Garland(node);pole(c,l,0,h-R*.7,.12,[red,white]);c.seal().material=lampLit(.2);stand(out,x,z,h+R,k,-.06);
 const head=group(node,0,h,.06),d=new Cut(head),m=new Garland(head);[['#d9821f',1,-.08],['#ffcf4a',.86,.04],['#fff0a8',.5,.16]].forEach(([q,r,z])=>d.die(q,0,0,z,star(5,R*r),.12));
 const rim=along([...star(5,R*.95),star(5,R*.95)[0]],.2);rim.forEach(([a,b],i)=>m.dot(a,b,.2,.075,i%2?'#fff3c4':'#ffb84a',i*.014));d.seal().material=lampLit(.45);spill(head,0,0,-.3,R*4.4,R*4.4,.5,'#ffc04a');
 const at=soon(lastPiece(),k);l.seal(at);m.seal(at+.35);alive.push(b=>{head.rotation.z=.09*sin(b*1.1)})
}
// A deer as the light makers bend it: every line one rod, in units of its own; the last number is the depth.
const DEER=[...[-.17,.17].map(z=>[[[-1.12,1.72],[-.92,2.05],[-.1,2.06],[.8,2.16],[1.02,1.86],[.78,1.5],[-.1,1.5],[-.92,1.4],[-1.12,1.72]],z]),[[[.8,2.16],[1.22,2.95],[1.44,3.2],[1.95,3.02],[1.98,2.84],[1.52,2.7],[1.02,1.86]],0],[[[1.28,3.05],[1.02,3.24]],.1],
 [[[1.42,3.18],[1.3,3.72],[1.02,4.16]],.12],[[[1.32,3.58],[1.62,4.02]],.12],[[[1.5,3.18],[1.78,3.66],[1.72,4.2]],-.12],[[[1.72,3.56],[2.06,3.9]],-.12],[[[.82,1.55],[.92,.82],[.84,0]],.18],[[[.56,1.5],[.5,.78],[.64,0]],-.18],[[[-.94,1.45],[-1.18,.86],[-1,0]],.18],[[[-.7,1.45],[-.74,.82],[-.6,0]],-.18],[[[-1.06,1.92],[-1.36,2.1]],0]];
function deer(x,z,k0,side,k,ink){
 const out=group(),node=group(out),c=new Cut(node),l=new Garland(node);node.scale.set(k0,k0,k0);
 for(const [pts,z] of DEER){const q=bent(pts.map(([a,b])=>[a*side,b]));for(let i=1;i<q.length;i++)rod(c,ink,q[i-1],q[i],.07,z);q.filter((_,i)=>i%2===0).forEach(([a,b],i)=>l.dot(a,b,z+.09,.062,i%4===3?'#ffffff':ink===ice?'#a9d8ff':'#ffd479',b*.16))}
 c.add(new T.SphereGeometry(.1,10,8),red,2*side,2.94,0);l.dot(2.03*side,2.94,.1,.13,'#ff4a3c',.8);
 for(let i=0;i<4;i++)c.block(i%2?white:red,side*(1.02+.07*i),2.42+.13*i-.18,0,.62-.05*i,.15,.5,0,0,side*-.95);
 c.seal().material=lampLit(.55);spill(node,.2*side,1.9,-.3,5.2,4.6,.34,ink===ice?'#8fc4ff':'#ffb85a');spill(node,0,.05,.4,4.4,2,.4,ink===ice?'#8fc4ff':'#ffb85a',true);l.seal(stand(out,x,z,4.3*k0,k,0))
}
/** Glass balls as big as a child, lying in the snow. */
function balls(x,z,list,k){
 const out=group(),node=group(out),c=new Cut(node),l=new Garland(node);
 for(const [a,b,r,ink,band] of list){c.add(new T.SphereGeometry(r,24,16),ink,a,r*.9,b);for(const y of [-.24,.24]){const q=Math.sqrt(1-y*y)*r*1.012;c.add(new T.TorusGeometry(q,r*.05,6,30).rotateX(PI/2),band,a,r*(.9+y),b)}for(let i=0;i<9;i++){const t=i/9*2*PI;c.add(new T.OctahedronGeometry(r*.11),white,a+r*.99*sin(t),r*.9,b+r*.99*cos(t));l.dot(a+r*1.05*sin(t),r*.9,b+r*1.05*cos(t),.05,jewels[i%6],i*.04)}
  c.drum('#ffe08a',a+r*.3,r*1.84,b,r*.2,r*.24,r*.18,0,-.3,12);c.add(new T.TorusGeometry(r*.15,r*.035,6,14),'#ffe08a',a+r*.36,r*2.04,b);l.dot(a-r*.36,r*1.3,b+r*.86,r*.2,'#fff3d0',.3);c.add(new T.SphereGeometry(r*.9,14,6).scale(1,.22,1),snow,a,.05,b+r*.1)}
 c.seal().material=lampLit(.3);l.seal(stand(out,x,z,2.3,k,0))
}
/** Masts in one row with coloured lamps hung from top to top, twice. */
function strings(x,z,xs,h,k){
 const out=group(),node=group(out),c=new Cut(node),l=new Garland(node);xs.forEach((a,i)=>{pole(c,l,a,h,.12,[[red,white],[gold,white],['#2b9a63',white]][i%3]);c.die('#ffd257',a,h+.32,.05,star(5,.46),.1);l.dot(a,h+.32,.14,.14,'#fff2b8',.6)});
 for(let i=1;i<xs.length;i++)for(const [y,sag] of [[h-.1,1.25],[h-1.5,1]]){const a=xs[i-1],b=xs[i],n=Math.round((b-a)/.36);let was=null;for(let j=0;j<=n;j++){const u=j/n,p=[a+(b-a)*u,y-4*sag*u*(1-u)];if(was)rod(c,'#24304e',was,p,.022);was=p;if(j&&j<n){c.add(new T.SphereGeometry(.1,7,5).scale(1,1.3,1),[red,'#ffcf4a','#36b98a','#4f9cf0','#e86ac0'][j%5],p[0],p[1]-.13,0);l.dot(p[0],p[1]-.14,.06,.13,['#ff6a58','#ffd668','#62eab0','#7fc0ff','#ff9ade'][j%5],.1+u*.5+(i-1)*.45)}}}
 c.seal().material=lampLit(.3);l.seal(stand(out,x,z,h+.8,k,0))
}
/** A cane of candy beside the path. */
function cane(x,z,h,side,k){
 const out=group(),node=group(out),c=new Cut(node),l=new Garland(node),R=h*.17,p=[];for(let y=0;y<h-R;y+=.3)p.push([0,y]);for(let i=0;i<=9;i++){const a=PI-i/9*PI*1.06;p.push([side*(R+R*cos(a)),h-R+R*sin(a)])}
 for(let i=1;i<p.length;i++)rod(c,i%2?red:white,p[i-1],p[i],.15);p.forEach(([a,b],i)=>{if(i%2)l.dot(a-side*.16,b,.12,.055,'#fff0c8',i*.03)});bauble(c,l,0,h*.42,.28,.2,gold,.4);for(const e of [-1,1])c.die('#1c8a58',e*.3,h*.42+.18,.16,[[-.28,0],[0,.13],[.28,0],[0,-.13]],.06,0,0,e*.5);c.add(new T.SphereGeometry(.4,12,7).scale(1,.4,1),snow,0,.06,0);
 c.seal().material=lampLit(.28);l.seal(stand(out,x,z,h,k,0))
}
export function garden(){
 T0=timeAt(mileage(151));
 // The path, trodden into the snow, with small lights along both sides.
 {const c=new Cut(zone(group(scene,0,0,0),180,26));c.die('#c9d9fb',0,-.165,0,[[177.4,16.6],[180.9,16.6],[180.7,24],[181.6,27.2],[177.4,27.2],[177.7,24]].map(([x,z])=>[x,z]),.012,-PI/2);c.seal(false)}
 [[0,-17.9,2.5,2,[red,white]],[.25,-21.2,2.7,2.9,[white,blue]],[.5,-24.5,2.9,3.8,['#ffcf4a','#2b9a63']]].forEach(([d,z,R,leg,inks],i)=>arch(179.15+d,z,R,leg,inks,i*1.5,0));
 tree(180,-30.4,13,1);soon(lastPiece(),5);
 cane(175.9,-16.9,2.9,1,0);cane(182.5,-16.9,2.9,-1,3);
 flake(175.6,-27.2,7.6,1.75,2,.16);flake(187.6,-25.2,5.4,1.5,8,-.2);flake(184.2,-29.2,8.2,1.35,6,.24);
 bigStar(188.4,-20.4,4.9,1.2,9);
 deer(174.6,-11.3,.86,1,1,'#ffcf6a');deer(178.4,-11.9,.66,-1,2,ice);
 balls(186,-16.9,[[-.9,.1,.95,'#e23a4a','#ffe08a'],[.75,-.25,.8,'#2f7fd6','#e8f4ff'],[-.05,1.05,.52,'#ffc43a','#fff6d8']],8);
 strings(181.9,-26.9,[-6.7,-.1,6.9],8.4,4);
 raise('bells',186.9,-22.9,{n:1,k:.92,stage:true});soon(lastPiece(),9);
}
/** Every frame: twelve poses a second, and only while it is near. */
export function gardenLife(clock,v){if(abs(v.far-181)>46)return;const b=floor(clock*12)/12;for(const f of alive)f(b)}
