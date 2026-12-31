// Match night at Rogers Place: the outdoor rink on the plaza, a crowd in blue and orange, and
// over them all, taller than the arena, the Oilers' lynx leading the chant.
import {T,PI,scene,group,put,tex,Cut,Garland,spill,createPrng,lampLit,small} from './paper.js';
import {ease,bridge,gaze,railZ} from './route.js';
const {sin,cos,max,min,abs}=Math,HEAD=210.4,DECK=railZ(240),RUN=small?170:310;
export const RINK={x:-36,z:66,w:92,d:42},NOSE={x:75,z:78,yaw:.4},HUNTER={x:126,z:44,h:84};
const lift=(m,k)=>{const a=m.geometry.attributes.color;for(let i=0;i<a.array.length;i++)a.array[i]*=k;m.material=lampLit(.5);return m};
const ball=(r,a=1,b=1,c=1)=>new T.SphereGeometry(r,18,13).scale(a,b,c);
/** Rounded boards, as points round the ice. */
function boards(w,d,r,n=7){const q=[];for(const [i,j,o] of [[1,1,0],[-1,1,PI/2],[-1,-1,PI],[1,-1,1.5*PI]])for(let k=0;k<=n;k++){const a=o+k/n*PI/2;q.push([i*(w/2-r)+r*cos(a),j*(d/2-r)+r*sin(a)])}return q}
function rink(node,s){
 const W=RINK.w*s,D=RINK.d*s,X=RINK.x*s,Z=RINK.z*s,R=1.35,g=group(node,X,0,Z);
 const map=tex(1024,470,(c,a,b)=>{const u=a/W,r=R*u;c.beginPath();c.roundRect(2,2,a-4,b-4,r);c.clip();c.fillStyle='#e6f5ff';c.fillRect(0,0,a,b);
  const bar=(x,w,q)=>{c.fillStyle=q;c.fillRect(x-w/2,0,w,b)};bar(a/2,13,'#e0322c');bar(a*.36,15,'#2f63c9');bar(a*.64,15,'#2f63c9');bar(a*.075,6,'#e0322c');bar(a*.925,6,'#e0322c');
  c.lineWidth=7;for(const [x,y,q] of [[.5,.5,'#2f63c9'],[.2,.27,'#e0322c'],[.2,.73,'#e0322c'],[.8,.27,'#e0322c'],[.8,.73,'#e0322c']]){c.strokeStyle=c.fillStyle=q;c.beginPath();c.arc(x*a,y*b,b*.135,0,7);c.stroke();c.beginPath();c.arc(x*a,y*b,9,0,7);c.fill()}
  c.strokeStyle='rgba(120,170,215,.5)';c.lineWidth=2;for(let i=0;i<46;i++){const x=(i*197)%a,y=(i*131)%b;c.beginPath();c.arc(x,y,60+(i*37)%90,i,i+.9);c.stroke()}});
 const m=new T.Mesh(new T.PlaneGeometry(W,D),new T.MeshBasicMaterial({map,transparent:true,color:new T.Color(1.02,1.06,1.12)}));m.rotation.x=-PI/2;m.position.y=.1;g.add(m);
 const c=new Cut(g),l=new Garland(g),q=boards(W,D,R);
 q.forEach(([a,b],i)=>{const [e,f]=q[(i+1)%q.length],L=Math.hypot(e-a,f-b);if(L<.01)return;const y=-Math.atan2(f-b,e-a),x=(a+e)/2,z=(b+f)/2;
  c.block('#f4f7fb',x,.3,z,L+.05,.42,.09,0,y);c.block('#f2b530',x,.13,z,L+.06,.1,.12,0,y);c.block('#2456b8',x,.53,z,L+.06,.07,.13,0,y);
  const n=max(1,Math.round(L/.5));for(let k=0;k<n;k++)l.dot(a+(e-a)*k/n,.63,b+(f-b)*k/n,.06,(i+k)%2?'#ff8a2c':'#9fd4ff')});
 // Two nets, red pipe and white mesh.
 for(const e of [-1,1]){const x=e*W*.405;for(const z of [-.52,.52]){c.block('#e0322c',x,.44,z,.08,.72,.08);c.block('#dfe8f4',x+e*.34,.4,z,.62,.6,.03)}c.block('#e0322c',x,.8,0,.08,.08,1.12);c.block('#dfe8f4',x+e*.36,.76,0,.7,.03,1.06);for(let k=-4;k<=4;k++)c.block('#dfe8f4',x+e*.68,.42,k*.125,.025,.68,.025);for(let k=0;k<5;k++)c.block('#dfe8f4',x+e*.68,.16+k*.15,0,.025,.025,1.04);l.dot(x,.98,0,.13,'#ff3a2a')}
 // Strings of lamps from mast to mast.
 const masts=[[-W/2-.3,-D/2],[W/2+.3,-D/2],[-W/2-.3,D/2+.15],[W/2+.3,D/2+.15]];for(const [x,z] of masts){c.drum('#33456e',x,1.75,z,.07,3.5,.05,0,0,8);l.dot(x,3.6,z,.17,'#fff0c4')}
 for(const [a,b] of [[0,3],[1,2],[0,1],[2,0],[1,3]]){const [x,z]=masts[a],[u,w]=masts[b];for(let k=0;k<=22;k++){const t=k/22;l.dot(x+(u-x)*t,3.5-1.05*sin(PI*t),z+(w-z)*t,.06,['#ffe8ad','#ff8a2c','#ffe8ad','#9fd4ff'][k%4])}}
 lift(c.seal(),1.3);l.seal();return g
}
const BLUE='#1f47b4',ORANGE='#ff5a14',WHITE='#fffaf0',FUR='#bd9c74',PALE='#ddc6a2',SHADE='#8a6b4d',DARK='#1a171c';
/** The club's round crest, drawn after the one on the sweater. */
export function roundel(c,a){
 const m=a/2,disk=(r,q)=>{c.fillStyle=q;c.beginPath();c.arc(m,m,r*a,0,7);c.fill()};disk(.49,'#ffffff');disk(.45,'#12307c');disk(.41,'#ffffff');
 c.save();c.beginPath();c.arc(m,m,.385*a,0,7);c.clip();c.fillStyle='#12307c';c.fillRect(0,.6*a,a,a);c.fillStyle='#ffffff';for(const x of [.235,.335,.425,.515,.6,.69,.775])c.fillRect((x-.008)*a,.6*a,.016*a,a);c.restore();
 c.fillStyle='#ffffff';c.fillRect(.085*a,.37*a,.83*a,.245*a);c.save();c.translate(m,.5*a);c.font='900 100px "Arial Narrow",Impact,"Helvetica Neue",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';const w=c.measureText('OILERS').width;c.scale(.76*a/w,.31*a/100);c.fillStyle='#12307c';c.strokeStyle='#12307c';c.lineWidth=5;c.lineJoin='round';c.strokeText('OILERS',0,4);c.fillText('OILERS',0,4);c.restore();
 const drop=k=>{c.beginPath();c.moveTo(m,(.2-.155*k)*a);c.bezierCurveTo(m+.03*k*a,(.2-.05*k)*a,m+.105*k*a,(.2+.0*k)*a,m+.105*k*a,(.2+.07*k)*a);c.arc(m,(.2+.07*k)*a,.105*k*a,0,PI);c.bezierCurveTo(m-.105*k*a,.2*a,m-.03*k*a,(.2-.05*k)*a,m,(.2-.155*k)*a);c.closePath();c.fill()};
 c.fillStyle='#12307c';drop(1.22);c.fillStyle='#ffffff';drop(1.03);c.fillStyle='#ff5a14';drop(.74)
}
let badge;const crestMap=()=>badge||=tex(512,512,(c,a)=>roundel(c,a));
/** The lynx, 3.7 units to the tips of his ears. */
function lynx(p){
 const root=group(p),hips=group(root,0,1.02,0),body=group(root,0,1.02,0),L=1.2;
 for(const e of [-1,1]){const c=new Cut(group(root,e*.31,0,0));c.drum('#2b62cf',0,.98,0,.33,.62,.36,0,0,18);c.block(ORANGE,e*.325,.96,0,.05,.6,.13);c.block(WHITE,e*.318,.96,.1,.04,.6,.06);c.block(WHITE,e*.318,.96,-.1,.04,.6,.06);c.drum(FUR,0,.6,0,.22,.36,.25,0,0,14);for(let i=0;i<8;i++){const a=i/8*2*PI;c.add(ball(.085,1,1.5,1),i%2?SHADE:FUR,.2*cos(a),.54,.2*sin(a))}
  // Black skates, white laces, a blade.
  c.drum('#1b1d28',0,.36,.02,.22,.32,.24,0,0,14);c.add(ball(.25,.92,.6,1.5),'#1b1d28',0,.2,.14);for(let k=0;k<4;k++)c.block('#f2f4fa',0,.46-k*.075,.235+k*.045,.24,.028,.03,-.5);c.block('#e4ebf6',0,.03,.12,.06,.1,.8);lift(c.seal(),L)}
 {const c=new Cut(body);c.add(ball(.64,1,1.08,.8),BLUE,0,.52,0);c.add(new T.CylinderGeometry(.6,.63,.42,26).scale(1,1,.8),BLUE,0,.14,0);for(const [y,q,r] of [[-.1,BLUE,.7],[-.03,WHITE,.702],[.045,ORANGE,.704],[.12,WHITE,.7],[.19,BLUE,.69]])c.add(new T.CylinderGeometry(r,r,.072,26).scale(1,1,.8),q,0,y,0);
  c.add(ball(.3,1.35,.36,1.1),ORANGE,0,1.09,.03);c.add(ball(.27,1.35,.36,1.1),WHITE,0,1.14,.03);c.line(SHADE,0,-.05,-.1,-.2,-.62,.2,.2);c.add(ball(.13),DARK,-.12,-.24,-.66);lift(c.seal(),L);
  // The crest follows the curve of his chest.
  const g=new T.CircleGeometry(.39,40),q=g.attributes.position;for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i);q.setZ(i,-.42*x*x-.24*(y+.1)*(y+.1))}g.computeVertexNormals();const m=put(body,new T.Mesh(g,new T.MeshBasicMaterial({map:crestMap(),color:new T.Color(1.05,1.05,1.08)})),0,.6,.555);m.rotation.x=-.06}
 const head=group(body,0,1.3,.05);let jaw;
 {const c=new Cut(head);c.add(ball(.56,1.06,.92,.92),FUR,0,.42,0);c.add(ball(.36,1.12,.5,.72),PALE,0,.74,.2);
  for(const e of [-1,1]){
   // Muzzle, brow, and the black almond round each eye.
   c.add(ball(.2,1.1,.74,.86),PALE,e*.14,.28,.48);c.add(ball(.17,1.5,.52,.6),PALE,e*.24,.71,.4,0,0,e*.32);c.add(ball(.165,1.4,.72,.5),DARK,e*.255,.53,.43,0,0,e*.3);c.add(ball(.112,1.25,.78,.6),'#eef0ea',e*.245,.53,.475,0,0,e*.3);c.add(ball(.075,1,1.1,.6),'#5d6b74',e*.232,.53,.52);c.add(ball(.046,1,1.15,.7),'#08080c',e*.228,.53,.548);c.add(ball(.017),'#ffffff',e*.21,.56,.572);c.block(DARK,e*.255,.625,.5,.33,.05,.1,0,0,e*.42);
   for(const [y,q] of [[.41,ORANGE],[.365,BLUE]])c.block(q,e*.33,y,.47,.2,.034,.04,0,e*.45,e*.25);
   for(const [x,y] of [[.1,.3],[.18,.32],[.24,.27],[.15,.24]])c.add(ball(.014),DARK,e*x,y,.645-.3*x*x);
   // Tall ears, pale inside, long black brushes.
   c.add(new T.ConeGeometry(.2,.56,12).scale(1,1,.55),FUR,e*.4,1.03,-.03,0,0,-e*.16);c.add(new T.ConeGeometry(.13,.42,10).scale(1,1,.4),'#f0dcc0',e*.395,1,.07,0,0,-e*.16);c.add(new T.ConeGeometry(.075,.46,8),DARK,e*.47,1.4,-.03,0,0,-e*.22);for(const k of [-1,1])c.add(new T.ConeGeometry(.04,.3,6),DARK,e*.45+k*.045,1.3,-.02,0,0,-e*.2-k*.25);
   // The ruff hangs in locks down both sides, streaked with black.
   for(let r=0;r<3;r++)for(let k=0;k<8;k++){const a=k/7,x=.52+.12*sin(a*PI)-.05*r,y=.66-a*.92,z=.2-.2*r;c.add(ball(.125,.92,1.85,.95).rotateZ(-e*(-.5+.42*a)),(k*2+r*3)%7===2?DARK:(k+r)%3===0?SHADE:(k+r)%3===1?PALE:FUR,e*x,y,z)}
  }
  for(let k=0;k<9;k++){const a=(k-4)/4;c.add(ball(.085,.9,1.7,.9),k%2?SHADE:FUR,a*.32,.88-.08*a*a,.05,-.25,0,-a*.5)}
  for(const [x,y] of [[-.12,.86],[0,.9],[.12,.86]])c.block(SHADE,x,y,.36,.035,.18,.05,-.6);
  c.add(ball(.09,1.3,.8,.8),'#6d5f6b',0,.4,.64);c.block('#3a2a30',0,.31,.655,.022,.12,.02);
  // Open mouth and the two long teeth.
  c.add(ball(.29,1.02,.8,.72),'#2a0d13',0,.03,.36);c.add(ball(.36,1.05,.7,.8),FUR,0,-.02,.02);for(const e of [-1,1])c.add(new T.ConeGeometry(.036,.15,8).rotateX(PI),'#fffdf2',e*.145,.13,.6);for(const x of [-.055,0,.055])c.add(new T.ConeGeometry(.02,.06,6).rotateX(PI),'#fffdf2',x,.17,.63);lift(c.seal(),L);
  jaw=group(head,0,.12,.12);const d=new Cut(jaw);d.add(ball(.27,1.08,.42,.95),PALE,0,-.2,.3);d.add(ball(.2,1.1,.3,.85),'#c2323f',0,-.115,.33);for(const e of [-1,1])d.add(new T.ConeGeometry(.032,.12,8),'#fffdf2',e*.15,-.06,.5);for(let k=0;k<9;k++){const a=(k-4)/4;d.add(new T.ConeGeometry(.085,.36,6).rotateX(PI-.25),k%2?'#8f5a35':'#a96f45',a*.25,-.38+.07*a*a,.32-.1*a*a)}lift(d.seal(),L)}
 const arms=[-1,1].map(e=>{const g=group(body,e*.56,.9,0),c=new Cut(g);c.add(new T.CapsuleGeometry(.2,.32,6,14),BLUE,0,.2,0);lift(c.seal(),L);const f=group(g,0,.44,0),d=new Cut(f);for(const [y,q] of [[.03,WHITE],[.095,ORANGE],[.16,BLUE],[.225,WHITE]])d.drum(q,0,y,0,.202,.068,.2,0,0,18);d.drum(ORANGE,0,.42,0,.2,.34,.2,0,0,18);d.add(ball(.23,1,1.05,.95),FUR,0,.7,0);for(let k=0;k<4;k++)d.add(ball(.085,1,1.35,1),k%2?PALE:FUR,(k-1.5)*.105,.89,.03);d.add(ball(.08,1.3,1,1),FUR,-e*.22,.72,.06);for(let k=0;k<8;k++){const a=k/4*PI;d.add(ball(.07,1,1.5,1),k%2?SHADE:PALE,.19*cos(a),.58,.19*sin(a))}lift(d.seal(),L);g.userData.fore=f;return g});
 return {root,body,head,jaw,arms,hips}
}
/** One supporter as a single small card figure, feet at 0, about 1 high; arms up or down. Kept to a few folds: there are hundreds. */
function fan(jersey,trim,hat,up){
 const g=group(),c=new Cut(g),skin='#f0c49a';for(const e of [-1,1]){c.block('#22315f',e*.09,.15,0,.13,.28,.15);c.block('#1a1c26',e*.09,.03,.03,.12,.07,.2);if(up){c.line(jersey,e*.17,.56,e*.3,.86,0,.1,.1);c.block(skin,e*.31,.91,0,.1,.1,.1)}else{c.line(jersey,e*.18,.58,e*.27,.34,.03,.1,.1);c.block(skin,e*.275,.29,.03,.09,.1,.09)}}
 c.drum(jersey,0,.46,0,.21,.36,.15,0,0,7);for(const [y,q] of [[.33,WHITE],[.385,trim]])c.drum(q,0,y,0,.215-.05*(y-.3),.05,.212-.05*(y-.3),0,0,7);c.disk('#ffffff',0,.54,.165,.075,.03,8);c.disk('#12307c',0,.54,.182,.05,.02,6);c.add(new T.SphereGeometry(.135,7,5),skin,0,.76,0);c.add(new T.SphereGeometry(.15,7,3,0,2*PI,0,1.45),hat,0,.78,-.01);c.add(new T.OctahedronGeometry(.055),WHITE,0,.95,0);const m=lift(c.seal(),1.35);m.parent.remove(m);return m
}
/** The match-night plaza. Everybody keeps moving; every shout is OI-LERS, two beats and a breath. The crowd
 *  between the arena and the line runs after the train as it passes, on to the bridge with their letters held
 *  high, stops where it stops and watches the fireworks with it until the dragon carries it off. */
export function arena(found){
 if(!found)return ()=>{};const {node,s,v,x:X,z:Z0,yaw,up}=found,ice=rink(node,s),world=(x,z)=>[X+x*cos(yaw)+z*sin(yaw),Z0-x*sin(yaw)+z*cos(yaw)];
 // The curved screen over the doors shows the crest between the club's stripes.
 {const map=tex(768,352,(c,a,b)=>{c.fillStyle='#17399a';c.fillRect(0,0,a,b);for(const e of [0,1])for(const [y,h,q] of [[.3,.09,'#ffffff'],[.41,.18,'#ff5a14'],[.61,.09,'#ffffff']]){c.fillStyle=q;c.fillRect(e?a*.74:0,b*y,a*.26,b*h)}c.save();c.translate(a/2-b*.48,b*.02);roundel(c,b*.96);c.restore()});
  const m=put(node,new T.Mesh(new T.PlaneGeometry(56*s,1.02*25*s,20,1),new T.MeshBasicMaterial({map,color:new T.Color(1.2,1.2,1.2)})),NOSE.x*s,25*v,NOSE.z*s);m.rotation.y=NOSE.yaw;const q=m.geometry.attributes.position;for(let i=0;i<q.count;i++)q.setZ(i,-.13*q.getX(i)**2);const back=m.clone();back.material=new T.MeshStandardMaterial({color:'#22304f',side:T.BackSide,roughness:1});node.add(back)}
 const him=lynx(node),H=HUNTER.h*v/3.7,hx=HUNTER.x*s,hz=HUNTER.z*s;him.root.position.set(hx,0,hz);spill(node,hx,H*1.6,hz-H*.9,H*5,H*5,.4,'#ff9a4a');spill(node,hx,.12,hz+H*.3,H*3.6,H*2.6,.5,'#ffb060',true);
 // Skaters on the ice, all in the sweater.
 const kinds=[[BLUE,ORANGE,ORANGE],[ORANGE,BLUE,BLUE],[WHITE,ORANGE,BLUE],[BLUE,ORANGE,WHITE],['#12307c',WHITE,ORANGE]],W=RINK.w*s,D=RINK.d*s,R=createPrng(72);
 const crews=kinds.flatMap(([a,b,c])=>[fan(a,b,c,true),fan(a,b,c,false)]).map(m=>({m,list:[]}));
 const add=o=>crews[Math.floor(R()*crews.length)].list.push(o);
 for(let i=0;i<9;i++)add({skate:true,a:R()*6.3,w:.34+R()*.3,r:.55+R()*.42,k:.95+R()*.2,x:ice.position.x,z:ice.position.z});
 // Rings of people round his feet, streams across the plaza, more along the boards.
 for(let i=0;i<64;i++)add({ring:true,a:R()*6.3,w:(R()<.5?-1:1)*(.13+R()*.16),r:H*(.95+R()*1.05),k:1.05+R()*.4,x:hx,z:hz,o:R()*6});
 for(let i=0;i<72;i++){const y=R()<.5;add({walk:true,u:R(),w:(R()<.5?-1:1)*(.018+R()*.03),k:1.05+R()*.4,z:(y?93+R()*7:102+R()*9)*s,o:R()*6})}
 for(const c of crews){const m=new T.InstancedMesh(c.m.geometry,c.m.material,c.list.length);m.castShadow=false;m.receiveShadow=true;m.frustumCulled=false;c.mesh=m;node.add(m)}
 // Where each runner waits, his place behind the train and his way there: over the snow to the bridgehead,
 // then along the deck. All of it follows from where the train is, so the slider finds the same picture.
 const path=(x,z,lane,gap)=>({x,z,lane,gap,d:Math.hypot(HEAD-x,DECK+lane-z)}),runners=kinds.flatMap(([a,b,c])=>[fan(a,b,c,true),fan(a,b,c,true),fan(a,b,c,false)]).map(m=>({m,list:[]}));
 for(let i=0;i<RUN;i++){const u=i/RUN,x=HEAD-.6-15*Math.pow(R(),.8)*(.35+.65*u),z=-12.4-8.6*R();runners[Math.floor(R()*runners.length)].list.push({...path(x,z,-1.28+2.3*R(),11.9+35*Math.pow(u,.92)+R()*.5),k:1.08+R()*.36,o:R()*6.3,late:R(),turn:(R()-.5)*1.1,face:(R()-.5)*1.2})}
 for(const c of runners){const m=new T.InstancedMesh(c.m.geometry,c.m.material,Math.max(1,c.list.length));m.count=c.list.length;m.castShadow=false;m.receiveShadow=true;m.frustumCulled=false;c.mesh=m;scene.add(m)}
 // Seven of them carry the chant, one letter each, wherever the crowd goes.
 const cards=[...'OILERS!'].map((l,i)=>{const g=group(scene),c=new Cut(g),w=17*s,h=w*1.24;c.block('#c98f52',0,h*.62,0,.09,h*1.1,.07);c.block(i%2?ORANGE:'#17399a',0,h*1.32,0,w*1.06,h*1.05,.1);lift(c.seal(),1.25);
  const map=tex(220,272,(q,a,b)=>{q.fillStyle=i%2?'#ff5a14':'#17399a';q.fillRect(0,0,a,b);q.strokeStyle='#ffffff';q.lineWidth=12;q.strokeRect(10,10,a-20,b-20);q.fillStyle='#ffffff';q.textAlign='center';q.textBaseline='middle';q.font='900 226px "Arial Narrow",Impact,Arial,sans-serif';q.fillText(l,a/2,b*.54)});put(g,new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,color:new T.Color(1.12,1.12,1.12)})),0,h*1.32,.07);
  const f=fan(...kinds[i%3],true);f.scale.setScalar(1.5);f.position.set(0,0,-.16);g.add(f);g.scale.setScalar(1.15);const [x,z]=world((24+i*20.5)*s,112*s);return Object.assign({g},path(x,z,1.12,12.9+(6-i)*2.2))});
 const M=new T.Object3D(),front=u=>(-104+u*268)*s;
 const at={x:0,z:0,dir:0,go:0,deck:false};
 function place(o,q){const a=q-o.gap,u=(a-HEAD)/o.d+1;at.deck=a>=HEAD;if(at.deck){at.x=a;at.z=DECK+o.lane;at.dir=PI/2;at.go=1}else if(u<=0){at.x=o.x;at.z=o.z;at.dir=o.face||0;at.go=0}else{at.x=o.x+(HEAD-o.x)*u;at.z=o.z+(DECK+o.lane-o.z)*u;at.dir=Math.atan2(HEAD-o.x,DECK+o.lane-o.z);at.go=min(1,u*o.d/1.2)}return a}
 /** t: travel time. The run is over where the train rests in the middle of the bridge. */
 function chase(clock,far,t,shout){
  const on=t>up&&far<430;for(const c of runners)c.mesh.visible=on;for(const {g} of cards)g.visible=on;if(!on)return;
  const q=min(far,bridge.mid),still=ease(bridge.mid-1.6,bridge.mid-.02,q),bye=ease(gaze.to-1.6,gaze.to-.4,t);M.rotation.order='YXZ';
  for(const {mesh,list} of runners){list.forEach((o,i)=>{
   const a=place(o,q),p=ease(up+.25+.6*o.late,up+.85+.6*o.late,t),run=at.go*(1-still),step=a*1.5+o.o,jump=(1-run)*(max(0,sin(clock*(2*PI/.75)+o.o*.35))*(.13+.1*shout+.1*bye));
   M.scale.setScalar(o.k);M.position.set(at.x,(at.deck?-.13:-.19)+.2*run*abs(sin(step))+jump,at.z);
   M.rotation.set(-(1-p)*PI/2+.2*run-.12*still*at.go,at.dir+(at.deck?still*(PI/2+o.turn):0),.11*run*sin(step)+(1-run)*(.07+.08*bye)*sin(clock*3.1+o.o));M.updateMatrix();mesh.setMatrixAt(i,M.matrix)});mesh.instanceMatrix.needsUpdate=true}
  M.rotation.order='XYZ';
  cards.forEach((o,i)=>{const a=place(o,q),p=ease(up+.5+.07*i,up+1.1+.07*i,t),run=at.go*(1-still),w=max(0,sin(clock*2*PI/1.5-i*.42));o.g.position.set(at.x,(at.deck?-.13:-.19)+.17*run*abs(sin(a*1.5+i))+(.5-.25*run)*w*w,at.z);o.g.rotation.set(-(1-p)*PI/2,.05*sin(clock+i),.07*sin(clock*2.1+i)+.05*run*sin(a*1.5+i))})
 }
 return (clock,view,trip=0)=>{
  const beat=clock%1.5;chase(clock,view.far,trip,beat<.42||beat>.44&&beat<1?1:0);
  const seen=abs(view.far-X)<80;for(const c of crews)c.mesh.visible=seen;if(!seen)return;
  const T0=1.5,n=Math.floor(clock/T0),t=clock-n*T0,on=(a,b)=>ease(a,b,t),shout=on(.02,.14)-on(.3,.42)+(on(.44,.56)-on(.86,1.02)),dip=on(1.12,1.4)*(1-on(1.42,1.5)),pump=on(.02,.16)-.55*(on(.28,.42)-on(.44,.56))-on(1.02,1.36)*.95,{root,body,head,jaw,arms}=him;
  // Crouch, spring, shout with both fists in the air, settle, and again.
  const hop=max(0,sin(PI*min(1,t/.42)))*.16+max(0,sin(PI*min(1,max(0,t-.44)/.4)))*.11,squash=.055*dip+.05*(on(.4,.44)-on(.46,.54));
  root.position.y=hop*H;root.scale.set(H*(1+squash*.7),H*(1-squash+.03*pump),H*(1+squash*.7));root.rotation.y=.2*sin(clock*.55)-.12;root.rotation.z=.045*sin(n*PI+t*1.3);
  body.rotation.x=.1*dip-.07*pump;body.rotation.z=.04*sin(clock*2.1);head.rotation.x=.14*dip-.16*shout;head.rotation.z=.09*sin(clock*2.1+.6);head.rotation.y=.18*sin(clock*.8);jaw.rotation.x=.06+.3*shout;jaw.position.y=.13-.02*shout;
  arms.forEach((a,i)=>{const e=i?1:-1;a.rotation.set(.12*sin(clock*3+i),0,-e*(1.3-.72*pump));a.userData.fore.rotation.set(-.1,0,e*(1.15-1.02*pump+.06*sin(clock*9+i*2)))});
  for(const {mesh,list} of crews){list.forEach((o,i)=>{let x,z,ry,rz=0,y=.0;const step=clock*(6.4+2*(o.o%1||0))+(o.o||o.a);
    if(o.skate){const a=o.a+clock*o.w;x=o.x+W*.38*o.r*cos(a);z=o.z+D*.36*o.r*sin(a);y=.13;ry=-a;rz=.14*sin(clock*2.4+o.a)}
    else if(o.ring){const a=o.a+clock*o.w;x=o.x+o.r*1.12*cos(a);z=o.z+o.r*.72*sin(a);ry=o.w>0?-a:PI-a;y=.16*abs(sin(step*.5))*o.k;rz=.13*sin(step*.5)}
    else{let u=(o.u+clock*o.w)%1;if(u<0)u+=1;x=front(u);z=o.z;ry=o.w>0?PI/2:-PI/2;y=.13*abs(sin(step*.5))*o.k;rz=.13*sin(step*.5);const q=min(1,min(u,1-u)*24);M.scale.setScalar(o.k*q+.001)}
    if(!o.walk)M.scale.setScalar(o.k);M.position.set(x,y,z);M.rotation.set(0,ry,rz);M.updateMatrix();mesh.setMatrixAt(i,M.matrix)});mesh.instanceMatrix.needsUpdate=true}
 }
}
