// The people and animals of the campus, all card: the bronze Alberta Bear with a brown bear and
// a panda in green and gold, the two founders, the Sweetgrass Bear.
import {T,PI,group,Cut,Garland,spill,lampLit} from '../paper.js';
import {ease} from '../route.js';
const {sin,cos,abs,max}=Math;
const ball=(r,a=1,b=1,c=1)=>new T.SphereGeometry(r,18,13).scale(a,b,c),pill=(r,l)=>new T.CapsuleGeometry(r,l,5,12);
const lift=(m,k)=>{const a=m.geometry.attributes.color;for(let i=0;i<a.array.length;i++)a.array[i]*=k;m.material=lampLit(.16);return m};
export const maple=q=>[[0,-1.5],[.12,-.35],[1.05,-.5],[.85,-.1],[1.75,.65],[1.35,.8],[1.5,1.4],[.95,1.25],[.8,1.55],[.35,1.05],[.55,2.1],[.25,1.95],[0,2.5]].map(([x,y])=>[x*q,(y+.5)*q]).concat([[0,2.5],[.25,1.95],[.55,2.1],[.35,1.05],[.8,1.55],[.95,1.25],[1.5,1.4],[1.35,.8],[1.75,.65],[.85,-.1],[1.05,-.5],[.12,-.35]].slice(1).map(([x,y])=>[-x*q,(y+.5)*q]));
/** The shield: an open book, mountains, river and wheat. */
export function crest(c,a,b){
 const p=()=>{c.beginPath();c.moveTo(a*.08,b*.05);c.lineTo(a*.92,b*.05);c.lineTo(a*.92,b*.56);c.quadraticCurveTo(a*.88,b*.84,a*.5,b*.98);c.quadraticCurveTo(a*.12,b*.84,a*.08,b*.56);c.closePath()};
 p();c.fillStyle='#0f4a33';c.fill();c.save();p();c.clip();c.fillStyle='#ffffff';c.beginPath();c.moveTo(a*.5,b*.14);c.quadraticCurveTo(a*.38,b*.08,a*.26,b*.13);c.lineTo(a*.26,b*.27);c.quadraticCurveTo(a*.38,b*.22,a*.5,b*.28);c.quadraticCurveTo(a*.62,b*.22,a*.74,b*.27);c.lineTo(a*.74,b*.13);c.quadraticCurveTo(a*.62,b*.08,a*.5,b*.14);c.fill();
 c.beginPath();c.moveTo(0,b*.52);for(const [x,y] of [[.16,.38],[.27,.45],[.42,.32],[.56,.45],[.7,.34],[.86,.46],[1,.4],[1,.54],[0,.54]])c.lineTo(a*x,b*y);c.fill();c.strokeStyle='#ffd326';c.lineWidth=b*.035;for(const y of [.6,.67]){c.beginPath();for(let x=0;x<=20;x++)c.lineTo(a*x/20,b*(y+.014*sin(x*1.3)));c.stroke()}
 c.fillStyle='#ffd326';for(const x of [.32,.5,.68])for(let j=0;j<4;j++)for(const e of [-1,1]){c.beginPath();c.ellipse(a*(x+e*.03),b*(.74+j*.045),a*.03,b*.026,e*.6,0,7);c.fill()}c.restore();p();c.strokeStyle='#ffd326';c.lineWidth=b*.035;c.stroke()
}
const GREEN='#0f8a4c',GOLD='#ffc91f',CREAM='#fff3d8';
/** A plump bear on two legs. Arms hang from the shoulder and are posed every frame. */
function mascot(p,{fur,pale,limb=fur,shirt,trim,short,panda}){
 const root=group(p),body=group(root),legs=[];
 for(const e of [-1,1]){const g=group(root,e*.24,.72,0),c=new Cut(g);c.drum(short,0,-.1,0,.26,.36,.25,0,0,16);c.block(trim,e*.235,-.1,0,.04,.34,.2);c.add(pill(.17,.2),limb,0,-.36,0);c.add(ball(.21,1.05,.62,1.45),panda?'#fbfbf6':limb,0,-.61,.1);if(panda){c.block('#d9dee8',0,-.7,.1,.34,.07,.56);for(let i=0;i<3;i++)c.block('#20303a',0,-.5+.0*i,.2+i*.07,.2,.03,.025)}else for(const x of [-.1,0,.1])c.add(ball(.05,1,.8,1),'#4a2d1c',x,-.6,.38);lift(c.seal(),1.25);legs.push(g)}
 {const c=new Cut(body);c.add(ball(.5,1,1.02,.86),shirt,0,1.12,0);c.add(new T.CylinderGeometry(.47,.45,.1,24).scale(1,1,.87),trim,0,.76,0);c.add(ball(.25,1.3,.4,1.1),trim,0,1.56,.02);c.add(ball(.13),fur,0,.86,-.45);
  // A plain round badge, no crest: these two are drawn for this card.
  c.disk(panda?GREEN:GOLD,0,1.16,.425,.17,.05,20);c.star(panda?CREAM:GREEN,0,1.16,.468,.115);lift(c.seal(),1.25)}
 const head=group(body,0,1.62,.03);{const c=new Cut(head);c.add(ball(.5,1.1,.95,.95),fur,0,.36,0);
  for(const e of [-1,1]){c.add(ball(.17,1,1,.7),panda?'#1c1d24':fur,e*.42,.76,-.04);if(!panda)c.add(ball(.1,1,1,.6),'#e2b27c',e*.42,.76,.05);
   if(panda)c.add(ball(.15,.9,1.25,.5),'#1c1d24',e*.2,.4,.41,0,0,-e*.4);c.add(ball(.078,1,1.15,.7),panda?'#ffffff':'#ffffff',e*.18,.42,.475);c.add(ball(.05,1,1.15,.7),'#15131a',e*.17,.42,.52);c.add(ball(.017),'#ffffff',e*.155,.445,.555);
   if(!panda)c.block('#5a3621',e*.19,.56,.48,.24,.07,.09,0,0,e*.42);else for(let k=0;k<3;k++)c.block('#1c1d24',e*(.25+k*.03),.53-k*.015,.5,.02,.07,.02,0,0,-e*(.5+.25*k))}
  c.add(ball(.23,1.15,.78,.8),pale,0,.17,.4);c.add(ball(.095,1.35,.85,.8),'#1b181c',0,.27,.585);c.add(ball(.1,1,.42,.5),'#a3373c',0,.06,.545);
  if(panda){c.block('#15151d',0,.9,-.02,.86,.055,.86,0,.5);c.drum('#15151d',0,.8,-.02,.3,.16,.28,0,0,16);c.line(GOLD,.05,.94,.42,.9,.12,.03,.03);c.line(GOLD,.42,.92,.44,.62,.12,.04,.04);c.add(ball(.055,1,1.5,1),GOLD,.44,.58,.12)}
  else{c.drum(GREEN,0,.86,0,.37,.17,.41,0,0,22);c.drum(GOLD,0,.795,0,.385,.055,.385,0,0,22);c.add(ball(.36,1,.42,1),GREEN,0,.94,0);c.add(ball(.07),GOLD,0,1.1,0)}
  // Tufts round the cheeks.
  for(const e of [-1,1])for(let k=0;k<5;k++)c.add(new T.ConeGeometry(.07,.2,6).rotateZ(PI-e*(PI/2-.5+k*.22)),fur,e*(.5-.03*k),.34-.085*k,.04);lift(c.seal(),1.25)}
 const arms=[-1,1].map(e=>{const g=group(body,e*.45,1.42,.02),c=new Cut(g);c.add(pill(.17,.12),panda?limb:shirt,0,-.12,0);if(!panda){c.drum(trim,0,-.23,0,.185,.07,.185,0,0,14)}const f=group(g,0,-.33,0),d=new Cut(f);d.add(pill(.145,.2),limb,0,-.13,0);d.add(ball(.18,1,1,1.05),limb,0,-.35,.02);for(const x of [-.08,0,.08])d.add(ball(.045),panda?'#3a3b46':'#4a2d1c',x,-.44,.14);lift(c.seal(),1.25);lift(d.seal(),1.25);g.userData.fore=f;return g});
 return {root,body,head,arms,legs}
}
/** A bear on all fours, for bronze or stone. */
function walker(c,b,d,h,[x,y,z],q,band){
 const at=(g,col,u,v,w,...r)=>c.add(g.scale(q,q,q),col,x+u*q,y+v*q,z+w*q,...r);
 at(ball(.62,.92,.88,1.25),b,0,1.18,-.18);at(ball(.5,1,.98,1),b,0,1.28,.42);at(ball(.42,1.02,.92,1),b,0,1.32,.98);at(ball(.2,1,.8,1.3),h,0,1.2,1.36);at(ball(.08,1.2,.9,.8),'#1c1512',0,1.27,1.6);
 for(const e of [-1,1]){at(ball(.12,1,1,.6),b,e*.29,1.68,.86);at(ball(.05),'#1c1512',e*.17,1.4,1.32);at(ball(.05,2,.5,1),d,e*.17,1.5,1.32);at(pill(.2,.44),b,e*.3,.48,.55,e>0?-.35:.12);at(ball(.23,1,.55,1.35),d,e*.3,.14,e>0?.8:.6);at(pill(.24,.36),b,e*.36,.5,-.72,.1);at(ball(.25,1,.5,1.3),d,e*.36,.13,-.62)}
 if(band)for(const [w,r] of [[-.42,.6],[.2,.58]])at(new T.TorusGeometry(r,.05,8,24),band,0,1.2,w,0,.12)
}
export function bears(node,s,v,found,X){
 const q=v*2.3,g=group(node,0,.67*v,0),c=new Cut(g);
 // Rock and bronze, a mortarboard on its head on graduation days.
 c.add(new T.DodecahedronGeometry(.95*q).scale(1.1,.42,1.25),'#4a4650',0,.2*q,.05*q);walker(c,'#5d4634','#38291f','#94745a',[0,.5*q,-.15*q],.8*q);c.block('#1b1b26',0,(.5+1.42)*q,.62*q,.62*q,.05*q,.62*q,.1,.5);c.drum('#1b1b26',0,(.5+1.37)*q,.62*q,.2*q,.1*q,.2*q);c.line(GOLD,.05*q,1.95*q,.3*q,1.72*q,.95*q,.03*q,.03*q);lift(c.seal(),1.45);
 const a=mascot(g,{fur:'#b87538',pale:'#d99c5c',shirt:GREEN,trim:GOLD,short:'#0c6e3d'}),b=mascot(g,{fur:'#fdfbf4',pale:'#ffffff',limb:'#24252f',shirt:GOLD,trim:GREEN,short:GREEN,panda:true});
 a.root.scale.setScalar(q*1.16);b.root.scale.setScalar(q*1.16);a.root.position.set(-1.36*q,.03*q,.3*q);b.root.position.set(1.36*q,.03*q,.3*q);
 const l=new Garland(g);for(let i=0;i<16;i++)l.dot(4*s*(i/7.5-1),.08,2.2*s,.06,i%2?'#ffd326':'#6fe39a');l.seal(-50);spill(g,0,1.4*q,-1.1*q,6*q,4.2*q,.4,'#ffd26a');
 (found.live||=[]).push((clock,view)=>{
  if(abs(view.far-X)>50)return;const near=1-ease(6,26,abs(view.far-X)),t=clock%4.4,flex=ease(.3,.75,t)-ease(2.6,3.1,t),pump=flex*.22*max(0,sin((t-.8)*6.4)),hop=near*abs(sin(clock*PI/.62)),wave=sin(clock*7.2);
  a.root.position.y=(.03+.09*hop)*q;b.root.position.y=(.03+.09*near*abs(sin(clock*PI/.62+.9)))*q;a.root.rotation.y=.12;b.root.rotation.y=-.12;
  a.arms[0].rotation.set(0,0,-.5-1.15*flex);a.arms[0].userData.fore.rotation.z=-.5-1.75*flex-pump;a.arms[1].rotation.set(-.35,0,1.1);a.arms[1].userData.fore.rotation.z=.35;
  b.arms[0].rotation.set(-.3,0,-1.05);b.arms[0].userData.fore.rotation.z=-.3;b.arms[1].rotation.set(0,0,2.25+.18*wave);b.arms[1].userData.fore.rotation.z=.35+.42*wave;
  a.head.rotation.z=.07*sin(clock*2.1);a.head.rotation.y=.16*sin(clock*.9);b.head.rotation.z=-.08*sin(clock*2.1+.8);b.head.rotation.y=-.18+.12*sin(clock*1.1);a.body.rotation.z=.03*sin(clock*2.1);b.body.rotation.z=.035*sin(clock*2.1+.8)
 })
}
export function founders(node,s,v){
 const q=v*1.75,g=group(node,0,.8*v,0),c=new Cut(g),b='#8f6238',d='#5f3f24',h='#c08a52';
 // One sits with the map across his knees, the other stands in his gown and points ahead.
 {const x=-.75*q;c.block('#6b6470',x,.32*q,-.1*q,.7*q,.64*q,.6*q);c.add(ball(.36*q,1,1.15,.8),b,x,1.06*q,-.06*q);for(const e of [-1,1]){c.add(pill(.13*q,.34*q).rotateX(PI/2),d,x+e*.17*q,.7*q,.24*q);c.add(pill(.11*q,.38*q),d,x+e*.17*q,.34*q,.48*q);c.block('#3f2a1a',x+e*.17*q,.05*q,.56*q,.16*q,.1*q,.34*q);c.add(pill(.09*q,.34*q),b,x+e*.36*q,1.02*q,.1*q,-.7)}c.block('#e2b984',x,.86*q,.34*q,.72*q,.035*q,.42*q,.25);c.add(ball(.22*q,.92,1.1,1),h,x,1.62*q,0);c.add(ball(.225*q,1,.7,1),d,x,1.73*q,-.04*q)}
 {const x=.55*q;c.add(new T.CylinderGeometry(.3*q,.52*q,1.75*q,16).scale(1,1,.75),d,x,.9*q,0);c.add(ball(.38*q,1,.9,.75),b,x,1.72*q,0);for(const e of [-1,1])c.block('#4a301b',x+e*.16*q,.05*q,.3*q,.16*q,.1*q,.34*q);for(const e of [-.2,0,.2])c.block(b,x+e*q,.9*q,.33*q,.05*q,1.5*q,.05*q);c.line(b,x+.3*q,1.86*q,x+1.02*q,2.3*q,.1*q,.17*q,.17*q);c.add(ball(.1*q),h,x+1.08*q,2.35*q,.1*q);c.add(new T.ConeGeometry(.2*q,.55*q,10),d,x+.72*q,1.92*q,.08*q,0,0,.6);c.line(b,x-.3*q,1.84*q,x-.86*q,1.5*q,.08*q,.16*q,.16*q);c.add(ball(.23*q,.92,1.12,1),h,x,2.34*q,.02*q);c.add(ball(.235*q,1,.66,1),d,x,2.47*q,-.03*q)}
 for(const [x,y,r] of [[-.75,1.86,.17],[.55,2.6,.17],[-1.02,1.36,.13],[.28,2.04,.14]])c.add(ball(r*q,1.2,.35,.9),'#f3f7ff',x*q,y*q,-.02*q);
 lift(c.seal(),1.5);spill(g,0,1.3*q,-.8*q,4.4*q,4*q,.34,'#ffb35c')
}
export function stoneBear(node,s,v){const q=v*1.5,g=group(node,0,1.75*v,0),c=new Cut(g);g.rotation.y=1.12;walker(c,'#4c4350','#362f3b','#5b5160',[0,0,-.2*q],q,'#efe6d4');for(const [y,z,r] of [[1.78,-.2,.34],[1.72,.42,.26],[1.7,.92,.2]])c.add(ball(r*q,1,.24,1.2),'#f3f7ff',0,y*q,(z-.2)*q);lift(c.seal(),1.35)}
