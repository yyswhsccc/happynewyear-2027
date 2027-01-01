// Lights along the line, all cut from card. The small street lamp of the first stretch, and what can be made
// of it: a candy stick, a pair of arms, a cluster of globes, a shepherd's crook, a star, a bar hung with stockings.
// Between them stand the big ones: snowmen who wave as the train goes by, presents piled up and lit from
// within, a snow globe, a candle, bells. They move like models under a stop-motion camera: twelve poses a
// second, a small movement the other way first, a little too far, and then they settle.
import {T,PI,group,put,scene,Cut,Garland,spill,pool as light,fold,createPrng,lampLit,snow,gold,jewels} from './paper.js';
import {railZ,ease,moved} from './route.js';
import {wreath} from './express.js';
import {ornaments} from './xmas.js';
const {sin,cos,max,abs,floor,round}=Math,cream='#fff3d6',holly='#17693f',warm='#ffbc4a';
const POSTS=[['#171e38','#253453'],['#174a3a','#246350'],['#6c1730','#8f2440'],['#1f3f7c','#2f5aa6'],['#4a2360','#6b3a86']];
const ball=(r,a=1,b=1,c=1,n=16)=>new T.SphereGeometry(r,n,round(n*.7)).scale(a,b,c);
const lively=[];                                          // [x, fn(beat, near)]
/** A little more light on card that has to be seen from the train. */
const lift=(m,k=1.2,q=.22)=>{const a=m.geometry.attributes.color;for(let i=0;i<a.array.length;i++)a.array[i]*=k;m.material=lampLit(q);return m};
const tube=(c,col,pts,r,n=8)=>{for(let i=1;i<pts.length;i++){const [x,y,z=0]=pts[i-1],[X,Y,Z=0]=pts[i],l=Math.hypot(X-x,Y-y,Z-z);c.add(new T.CylinderGeometry(r,r,l+r*.5,n),typeof col==='function'?col(i):col,(x+X)/2,(y+Y)/2,(z+Z)/2,0,0,-Math.atan2(X-x,Y-y))}};
const bow=(c,x,y,z,s,col='#e8303f',dim='#b81f30')=>{for(const e of [-1,1]){c.die(col,x,y,z,[[0,0],[e*.5*s,.27*s],[e*.58*s,0],[e*.48*s,-.25*s]],.09*s);c.die(dim,x,y,z-.03,[[0,0],[e*.14*s,0],[e*.36*s,-.7*s],[e*.22*s,-.6*s],[e*.12*s,-.72*s]],.06*s)}c.block('#ff6b76',x,y,z+.04,.2*s,.2*s,.12*s)};
const sprig=(c,x,y,z,s)=>{for(const [e,a] of [[-1,.5],[1,-.5],[-1,-.2],[1,.2]])c.die(e*a>0?'#1f8050':holly,x+e*.16*s,y,z,[[-.2*s,0],[-.08*s,.09*s],[.06*s,.1*s],[.2*s,0],[.06*s,-.1*s],[-.08*s,-.09*s]],.04,0,0,a);for(const [u,v] of [[-.05,.03],[.06,.02],[0,-.06]])c.disk('#ff3b46',x+u*s,y+v*s,z+.05,.055*s,.05,10)};
const bauble=(c,l,x,y,z,r,col)=>{c.add(ball(r,1,1,1,12),col,x,y,z);c.drum('#ffe08a',x,y+r*1.05,z,r*.28,r*.3,r*.24,0,0,8);c.add(new T.TorusGeometry(r*.98,r*.1,5,18).rotateX(PI/2),cream,x,y,z);l?.dot(x-r*.3,y+r*.35,z+r*.9,r*.24,'#fff3d0')};
/** Foot, shaft and rings of a street lamp. stripe: two colours wound round it like a stick of candy. */
function shaft(c,h,[a,b],stripe){
 c.drum(b,0,.1,0,.27,.2,.23);c.drum(snow,0,.22,0,.235,.05,.2);c.drum(b,0,.42,0,.161,.44,.11);
 if(stripe){const n=round(h/.17);for(let i=0;i<n;i++)c.drum(stripe[i%2],0,.62+(h-.62)*(i+.5)/n,0,.088,(h-.62)/n+.035,.088,.001,.24,12)}
 else c.drum(a,0,.62+(h-.62)/2,0,.084,h-.62,.055);
 for(const [y,r] of [[.073,.29],[.657,.15],[h-.1,.104]])c.drum(gold,0,y,0,r,.08)
}
/** The lantern itself: warm glass between bars, a hat of snow. k: size. */
function lantern(c,l,x,y,z,k=1,[a]=POSTS[0],glass='#ffb65f'){
 c.drum(gold,x,y-.31*k,z,.26*k,.083*k);c.drum(glass,x,y,z,.173*k,.566*k,.247*k);
 for(let i=0;i<4;i++){const u=i/4*2*PI+.785;c.add(new T.CylinderGeometry(.02*k,.02*k,.62*k,6),a,x+.225*k*sin(u),y,z+.225*k*cos(u))}
 c.drum(gold,x,y+.31*k,z,.33*k,.083*k);c.drum(a,x,y+.4*k,z,.379*k,.2*k,.152*k);c.drum(snow,x,y+.455*k,z,.361*k,.2*k,.13*k);c.drum(gold,x,y+.63*k,z,.064*k,.185*k,.039*k);
 l.dot(x,y+.01,z+.25*k,.17*k,'#ffbc4a');l.dot(x,y+.09*k,z+.25*k,.128*k,'#ffc84e')
}
/** Green rope wound round the shaft, with small lights in it. */
const twine=(c,l,h,turns=4,y0=.75)=>{const n=turns*9;for(let i=0;i<n;i++){const u=i/n,a=u*turns*2*PI,y=y0+(h-y0)*u;c.add(new T.IcosahedronGeometry(.062,0),i%2?holly:'#2a8a58',.125*sin(a),y,.125*cos(a));if(i%3===0)l.dot(.17*sin(a),y,.17*cos(a),.034,jewels[i%6],u*.5)}};
// ---- the small lamps -------------------------------------------------------------------------------------------
const small={
 classic(k){const {c,l,p}=k;shaft(c,2.5,p);lantern(c,l,0,2.839,0,1,p);wreath(c,0,2.116,.105,.264);k.glow(0,2.83,.25,2.5)},
 candy(k){const {c,l,p}=k,W=['#f0303f','#ffffff'],q=[];shaft(c,2.6,p,W);for(let i=0;i<=11;i++){const a=PI-i/11*PI*1.12;q.push([.5+.5*cos(a),2.6+.62*sin(a)])}tube(c,i=>W[i%2],q,.088,10);const [X,Y]=q[q.length-1];c.block(gold,X,Y-.1,0,.05,.2,.05);lantern(c,l,X,Y-.82,0,.92,p);bow(c,0,2.42,.13,.62,'#1f9a5a','#147343');k.glow(X,Y-.82,.25,2.4)},
 pair(k){const {c,l,p}=k;shaft(c,3,p);twine(c,l,2.3);for(const e of [-1,1]){tube(c,p[1],[[0,2.45],[e*.3,2.34],[e*.62,2.44],[e*.78,2.68]],.045);c.drum(gold,e*.78,2.72,0,.1,.06);lantern(c,l,e*.78,3.08,0,.78,p);k.glow(e*.78,3.08,.22,1.9);bauble(c,l,e*.42,2.12,.05,.13,['#e8303f','#3a8fe8'][(e+1)/2]);c.block(gold,e*.42,2.3,.05,.015,.12,.015)}c.star(gold,0,3.16,.04,.27);c.star('#fff3a3',0,3.16,.1,.17);l.dot(0,3.16,.16,.13,'#ffdf7a');bow(c,0,2.42,.14,.5)},
 globes(k){const {c,l,p}=k;shaft(c,2.35,p);tube(c,p[1],[[-.62,2.36],[-.4,2.2],[0,2.3],[.4,2.2],[.62,2.36]],.045);for(const [x,y,r,q] of [[-.62,2.68,.25,'#ffe2a4'],[.62,2.68,.25,'#ffe2a4'],[0,3.02,.32,'#fff0c4']]){c.drum(gold,x,y-r-.03,0,.11,.1,.08);c.add(ball(r),q,x,y,0);c.add(ball(r*.8,1,.34,1),snow,x,y+r*.78,0);l.dot(x,y,r,.2,'#ffd27a');k.glow(x,y,r,1.6)}c.drum(p[1],0,2.52,0,.06,.4,.05);wreath(c,0,1.7,.1,.3);for(const e of [-1,1])for(let i=0;i<=8;i++){const u=i/8;c.add(new T.IcosahedronGeometry(.055,0),i%2?holly:'#2a8a58',e*(.1+.5*u),2.2-.2*sin(PI*u),.05);if(i%2)l.dot(e*(.1+.5*u),2.16-.2*sin(PI*u),.12,.035,jewels[i%6])}},
 crook(k){const {c,l,p}=k,q=[];shaft(c,2.7,p);for(let i=0;i<=10;i++){const a=PI-i/10*PI*1.2;q.push([.42+.42*cos(a),2.7+.5*sin(a)])}tube(c,p[0],q,.052);const g=group(k.node,.8,2.62,0),d=new Cut(g),m=new Garland(g);d.block(gold,0,-.1,0,.03,.24,.03);lantern(d,m,0,-.75,0,.95,p);bow(d,0,-.2,.12,.46);lift(d.seal());k.extra(m);k.glow(0,-.75,.25,2.4,.75,'#ff963c',g);sprig(c,.02,2.62,.12,1.2);twine(c,l,2.2,3);
  k.live((b,n)=>{g.rotation.z=.05*sin(b*1.7+k.x)+.1*n*sin(b*2.6)})},
 star(k){const {c,l,p}=k;shaft(c,2.45,p);c.star('#ff9d2b',0,3.12,-.05,.74);c.star('#ffd257',0,3.12,.02,.62);c.star('#fff6c2',0,3.12,.09,.4);for(let i=0;i<10;i++){const a=i/10*2*PI;l.dot((i%2?.3:.66)*sin(a),3.12+(i%2?.3:.66)*cos(a),.14,.055,i%2?'#ffe9a8':'#ffd257',i*.03)}l.dot(0,3.12,.2,.2,'#ffcf5a');k.glow(0,3.12,.2,2.8,.8,'#ffb03c');for(const [x,y,s,q] of [[-.36,2.1,.17,'#fff3b8'],[.36,1.95,.15,'#ffd0e4'],[.12,2.2,.12,'#bfe6ff']]){c.block(gold,x,(y+2.42)/2+.05,0,.014,2.4-y,.014);c.star(q,x,y,.03,s);l.dot(x,y,.08,.05,'#fff0bd')}c.block(p[1],0,2.44,0,.84,.05,.05);bow(c,0,2.3,.12,.5,'#e8303f')},
 stockings(k){const {c,l,p}=k;shaft(c,2.5,p);lantern(c,l,0,2.839,0,1,p);k.glow(0,2.83,.25,2.4);c.block(p[1],0,2.24,0,1.5,.06,.06);for(const e of [-1,1])c.add(ball(.07,1,1,1,8),gold,e*.77,2.24,0);ornaments.sock(c,[-.52,1.8,.02],0,.55,0);ornaments.sock(c,[.5,1.8,.02],0,.55,1);ornaments.cane(c,[-.18,1.84,.06],0,.42);ornaments.ginger(c,[.17,1.84,.06],0,.42);for(let i=0;i<9;i++)l.dot(-.72+i*.18,2.3,.06,.035,jewels[i%6],i*.04);sprig(c,0,2.38,.13,1)},
 baubles(k){const {c,l,p}=k;shaft(c,2.5,p,['#ffffff','#2f9e63']);lantern(c,l,0,2.839,0,1,p);k.glow(0,2.83,.25,2.4);c.add(new T.TorusGeometry(.5,.035,6,28).rotateX(PI/2),gold,0,2.24,0);for(let i=0;i<7;i++){const a=i/7*2*PI,y=1.92-.12*(i%2);c.block(gold,.5*sin(a),(y+2.36)/2,.5*cos(a),.014,.3,.014);bauble(c,l,.5*sin(a),y,.5*cos(a),.125,['#e8303f','#ffc23a','#3a8fe8','#ff7fbf','#35b56a','#a06be0','#ff8a3c'][i])}bow(c,0,2.4,.14,.5)}
};
// ---- the big ones ----------------------------------------------------------------------------------------------
const patterns=[['#e8303f','#ffd257','#ffffff'],['#1f9a6a','#ff5a68','#ffe9a8'],['#3a7fe0','#ffffff','#bfe0ff'],['#ff7fb4','#fff3d6','#ffd0e4'],['#8a55d6','#ffd257','#e2c8ff'],['#ffb52e','#e8303f','#fff0c0']];
/** One present, its printed paper cut out and lit from within like a lantern. */
function present(c,l,y,w,h,[a,b,lit],style,yaw){
 const R=(x,z)=>[x*cos(yaw)+z*sin(yaw),z*cos(yaw)-x*sin(yaw)],at=(col,x,Y,z,sx,sy,sz)=>{const [u,v]=R(x,z);c.block(col,u,y+Y,v,sx,sy,sz,0,yaw)};
 at(a,0,h*.44,0,w,h*.88,w);at(a,0,h*.93,0,w*1.1,h*.17,w*1.1);at(snow,0,h*1.025,0,w*1.06,h*.035,w*1.06);at(b,0,h*.5,0,w*.17,h*1.01,w*1.115);at(b,0,h*.5,0,w*1.115,h*1.01,w*.17);
 for(let f=0;f<4;f++){const u=f*PI/2+yaw,put1=(X,Y,s,round1)=>{const x=X*cos(u)+w*.505*sin(u),z=-X*sin(u)+w*.505*cos(u);if(round1)c.add(new T.CylinderGeometry(s,s,.04,style===2?6:14).rotateX(PI/2),lit,x,y+Y,z,0,u,0);else c.die(lit,x,y+Y,z,Array.from({length:10},(_,i)=>[(i%2?s*.46:s)*sin(i*PI/5),(i%2?s*.46:s)*cos(i*PI/5)]),.04,0,u);l.dot(x+.05*sin(u),y+Y,z+.05*cos(u),s*.42,'#ffd98a',.1)};
  for(const e of [-1,1])for(const [v,q] of [[.24,.3],[.62,.24]])put1(e*w*(.2+q*.35),h*v,w*.085,style!==1)}
 for(let i=0;i<20;i++){const q=i/5,s=floor(q),t=(q-s-.5)*w*1.12,[x,z]=[[t,.57*w],[.57*w,-t],[-t,-.57*w],[-.57*w,t]][s],[u,v]=R(x,z);l.dot(u,y+h*.86,v,.045,jewels[i%6],i*.012)}
}
const big={
 snowman(k){ // three balls of card, a lantern in one hand, the other waves
  const {c,l,r}=k,W='#f3f8ff',S='#d3e2fa',hat=k.n%3,scarf=[['#e8303f','#ffffff'],['#1f9a6a','#ffd257'],['#3a7fe0','#ffffff'],['#8a55d6','#ffc6e6']][k.n%4];
  c.add(ball(1.18,1,.88,1,22),W,0,.94,0);c.add(ball(1.2,1.04,.3,1.04,20),S,0,.24,0);
  for(const e of [-1,1])c.add(ball(.42,1.1,.62,1.35,12),W,e*.62,.2,.72);
  lift(c.seal(),1.12,.3);const body=group(k.node,0,1.62,0),d=new Cut(body),m=new Garland(body);
  d.add(ball(.84,1,.9,.96,20),W,0,.5,0);for(const [y,q] of [[.82,'#e8303f'],[.5,'#1f9a6a'],[.18,'#3a7fe0']])d.disk(q,0,y,.79-.35*(y-.5)**2,.095,.08,12),m.dot(0,y,.9,.05,'#ffd98a');
  // scarf, wound once and blown aside
  d.add(new T.TorusGeometry(.5,.16,8,22).rotateX(PI/2),scarf[0],0,1.2,.02);for(let i=0;i<5;i++)d.block(scarf[i%2],.34+.05*i,1.02-.19*i,.6-.03*i,.3,.21,.09,0,.15,.18);d.block(scarf[1],.58,.02,.44,.34,.06,.1,0,.15,.18);
  lift(d.seal(),1.12,.3);
  const head=group(body,0,1.32,0),h=new Cut(head),mm=new Garland(head);h.add(ball(.62,1,.96,.98,20),W,0,.5,0);
  for(const e of [-1,1]){h.add(ball(.075,1,1.25,.6,10),'#161a2c',e*.21,.63,.55);h.add(ball(.026,1,1,1,6),'#ffffff',e*.21+.025,.67,.6);h.add(ball(.11,1.2,.7,.4,10),'#ff9fae',e*.36,.44,.48)}
  h.add(new T.ConeGeometry(.095,.62,10).rotateX(PI/2),'#ff8a2c',.02,.5,.86);for(let i=0;i<7;i++){const a=(i-3)/3;h.add(ball(.034,1,1,.7,8),'#161a2c',a*.24,.3+.075*a*a,.57-.05*a*a)}
  if(hat===0){h.drum('#1a2140',0,1.02,0,.68,.08,.68);h.drum('#1a2140',0,1.36,0,.42,.64,.46);h.drum('#e8303f',0,1.13,0,.435,.15,.435);h.drum(snow,0,1.7,0,.44,.07,.42);sprig(h,.24,1.16,.42,1.5)}
  else if(hat===1){h.drum('#ffffff',0,.96,0,.56,.2,.54);h.add(new T.ConeGeometry(.5,.95,16),'#e8303f',.05,1.46,0,0,0,-.12);h.add(ball(.15,1,1,1,10),'#ffffff',.17,1.98,0)}
  else{h.add(new T.TorusGeometry(.6,.05,6,18,PI),'#8a55d6',0,.62,0);for(const e of [-1,1])h.add(ball(.2,.6,1,1,12),'#ff7fb4',e*.63,.6,0);h.add(ball(.13,1,1,1,10),'#ffd257',0,1.24,0)}
  lift(h.seal(),1.12,.3);
  const arm=(e,q)=>{const g=group(body,e*.72,.82,.06),a=new Cut(g);tube(a,'#7a4a2c',[[0,0],[e*.42,.1],[e*.86,.02]],.055);for(const [x,y] of [[1.02,.18],[1.08,-.02]])tube(a,'#7a4a2c',[[e*.84,.02],[e*x,y]],.03);a.add(ball(.17,1.1,1,.8,12),q,e*.9,.03,0);lift(a.seal());return g},wave=arm(1,'#e8303f'),hold=arm(-1,'#1f9a6a');
  hold.rotation.z=.12;const swing=group(hold,-.92,-.02,.02),f=new Cut(swing),lm=new Garland(swing);f.block(gold,0,-.1,0,.03,.26,.03);lantern(f,lm,0,-.86,0,1.12,POSTS[k.n%5]);lift(f.seal());k.glow(0,-.86,.3,3,.85,'#ff963c',swing);
  k.extra(m,mm,lm);k.glow(0,1.2,1,5.2,.2,'#9fc4ff');
  k.live((b,near)=>{ // sees the train, dips, throws the arm up, waves three times, lets it sink
   const T0=4.6,t=(b+k.x*.37)%T0,on=(a,z)=>ease(a,z,t),dip=on(0,.3)*(1-on(.32,.55)),up=on(.34,.66)-on(2.75,3.3),over=on(.5,.68)-on(.68,.95),down=on(3.1,3.32)-on(3.34,3.7);
   const flap=up*sin((t-.66)*7.8)*(t>.66&&t<2.9?1:0),w=.35+.65*near;
   wave.rotation.z=w*(-.42*dip+1.18*up+.2*over+.3*flap-.12*down)-.35*(1-w);body.rotation.z=w*(-.05*dip+.05*up-.035*flap)+.012*sin(b*1.4);body.rotation.x=.05*dip*w;body.position.y=1.62-.05*dip*w+.012*sin(b*2.1);
   head.rotation.z=w*(.09*dip-.1*up+.05*flap);head.rotation.y=.35*k.look*near+.1*sin(b*.8);swing.rotation.z=-body.rotation.z*2.2+.07*sin(b*2.4)+.12*w*flap*.4})},
 gifts(k){ // three presents, the smallest on top hops when the light in them wants out
  const {c,l}=k,q=i=>patterns[(k.n*2+i)%6],a=k.n%2?.3:-.25;present(c,l,.02,1.9,1.5,q(0),0,a);present(c,l,1.56,1.42,1.15,q(1),1,-a*1.3);lift(c.seal(),1.12,.26);
  const top=group(k.node,0,2.74,0),d=new Cut(top),m=new Garland(top);present(d,m,0,.98,.82,q(2),2,a*.8);const B=q(2)[1];for(const e of [-1,1]){d.add(new T.TorusGeometry(.24,.085,7,16).scale(1.15,.8,1),B,e*.27,1.05,0,0,0,e*.45);d.add(new T.TorusGeometry(.2,.07,7,14).scale(1.1,.8,1),B,0,1.03,e*.22,0,PI/2,0)}d.add(ball(.13,1,1,1,10),B,0,1.02,0);d.star(gold,0,1.36,0,.24);d.star('#fff3a3',0,1.36,.05,.15);m.dot(0,1.36,.12,.17,'#ffd257');lift(d.seal(),1.12,.26);k.extra(m);
  for(const e of [[-1.25,.55,.62,3],[1.3,.4,.5,4]]){const g=group(k.node,e[0],0,.62),h=new Cut(g),n=new Garland(g);present(h,n,.02,e[2],e[2]*.8,q(e[3]),0,.4*e[0]);bow(h,0,e[2]*.95,.05,.5,q(e[3])[1],q(e[3])[1]);lift(h.seal(),1.12,.26);k.extra(n)}
  k.glow(0,1.5,1,4.6,.5,'#ffb04a');k.glow(0,3.2,.5,2.2,.5,'#ffd27a');
  k.live((b,near)=>{const t=(b+k.x*.23)%3.8,on=(a,z)=>ease(a,z,t),dip=on(0,.24)*(1-on(.26,.36)),air=t>.3&&t<.78?sin((t-.3)/.48*PI):0,land=on(.76,.82)-on(.84,1.16),w=.3+.7*near;top.position.y=2.74+.42*w*air;top.scale.set(1+.045*w*(dip+land),1-.08*w*(dip+land),1+.045*w*(dip+land));top.rotation.z=.12*w*air*(floor((b+k.x*.23)/3.8)%2?1:-1);top.rotation.y=.2*w*air})},
 globe(k){ // a snow globe on its stand, a fir and a house inside, always snowing
  const {c,l}=k;c.drum('#8f2440',0,.22,0,1.14,.44,1);c.drum(gold,0,.47,0,1.05,.1,1);c.drum('#c2323f',0,.78,0,.9,.52,.86);c.drum(gold,0,1.07,0,.96,.1,.92);for(let i=0;i<14;i++){const a=i/14*2*PI;l.dot(1.08*sin(a),.26,1.08*cos(a),.055,jewels[i%6],i*.02);}bow(c,0,.8,.92,1,'#ffd257','#f0a92e');
  c.add(ball(1.02,1,.2,1,18),'#eef5ff',0,1.26,0);for(const [y,r,h] of [[1.62,.42,.62],[1.98,.33,.56],[2.32,.23,.5]])c.add(new T.ConeGeometry(r,h,12),y>2?'#2a9a5e':holly,-.32,y,-.05);c.star(gold,-.32,2.66,0,.15);l.dot(-.32,2.66,.08,.11,'#ffd257');for(let i=0;i<14;i++){const u=i/14,a=u*13;l.dot(-.32+(.4-.3*u)*sin(a),1.46+1.05*u,-.05+(.4-.3*u)*cos(a)+.03,.045,jewels[i%6],u*.4)}
  c.block('#b9733b',.38,1.55,.08,.52,.46,.42);c.die('#e8303f',.38,1.76,.08,[[-.36,0],[0,.34],[.36,0]],.52);c.die(snow,.38,1.8,.08,[[-.36,0],[0,.34],[.36,0],[0,.2]],.56);c.block('#ffd98a',.38,1.52,.3,.15,.22,.03);l.dot(.38,1.54,.34,.09,'#ffbc4a');
  k.top(new T.Mesh(new T.SphereGeometry(1.06,28,18),new T.MeshBasicMaterial({color:'#bfe0ff',transparent:true,opacity:.17,depthWrite:false})),0,2.02,0);k.top(new T.Mesh(new T.SphereGeometry(1.03,22,14,0,2*PI,0,.62),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.62,depthWrite:false})),0,2.08,0);
  const n=54,q=new Float32Array(n*3),R=createPrng(77+k.n),f=Array.from({length:n},()=>[R(),R()*2*PI,Math.sqrt(R())*.86,.12+.12*R()]),g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(q,3));const pts=k.top(new T.Points(g,new T.PointsMaterial({color:'#ffffff',size:.062,transparent:true,opacity:.95,depthWrite:false})),0,2.02,0);pts.frustumCulled=false;
  k.glow(0,1.9,.7,4.4,.62,'#ffcf7a');k.live(b=>{f.forEach(([u,a,r,v],i)=>{const y=1-((u+b*v)%1)*2,w=Math.sqrt(max(0,1-y*y))*r;q[3*i]=w*sin(a+b*.5);q[3*i+1]=y*.94;q[3*i+2]=w*cos(a+b*.5)});g.attributes.position.needsUpdate=true})},
 candle(k){ // a fat candle in a holly ring, its flame leaning in the draught of the train
  const {c,l}=k,col=[['#e8303f','#ff7a6e'],['#fff3d6','#ffffff'],['#1f9a6a','#7fe0b0']][k.n%3];c.drum(gold,0,.1,0,1.25,.16,1.3);c.drum(gold,0,.24,0,.62,.14,.58);c.drum(col[0],0,1.55,0,.5,2.6,.48);for(let i=0;i<9;i++){const a=i/9*2*PI,h=.35+.5*((i*37)%10)/10;c.add(new T.CapsuleGeometry(.085,h,4,8),col[1],.47*sin(a),2.76-h/2,.47*cos(a))}c.drum(col[1],0,2.86,0,.5,.09,.46);c.block('#3a2a20',0,2.98,0,.04,.2,.04);
  for(let i=0;i<16;i++){const a=i/16*2*PI;c.die(i%2?holly:'#2a8a58',.86*sin(a),.3,.86*cos(a),[[-.3,0],[-.1,.15],[.1,.15],[.3,0],[.1,-.13],[-.1,-.13]],.05,-.5,a,.5*(i%3-1));if(i%2)c.add(ball(.085,1,1,1,8),'#ff3b46',.78*sin(a),.42,.78*cos(a));else l.dot(.95*sin(a),.36,.95*cos(a),.06,jewels[i%6],i*.02)}bow(c,0,1.1,.52,1.15,'#ffd257','#f0a92e');for(let i=0;i<26;i++){const u=i/26,a=u*15;l.dot(.53*sin(a),1.35+1.25*u,.53*cos(a),.04,'#ffe0a0',u*.5)}
  const g=k.top(group(),0,3.04,0),d=new Cut(g);d.die('#ff8a2c',0,0,0,[[-.17,.16],[0,0],[.17,.16],[.12,.42],[0,.82],[-.12,.42]],.08);d.die('#ffe08a',0,.05,.06,[[-.1,.14],[0,0],[.1,.14],[.06,.34],[0,.56],[-.06,.34]],.06);d.seal(false).material=lampLit(1.1);const s=k.glow(0,.38,.12,3.4,.95,'#ffab45',g);k.glow(0,2.4,.6,4.6,.32,'#ff963c');
  k.live((b,near)=>{g.rotation.z=.07*sin(b*5.1)+.05*sin(b*8.7)+.16*near*sin(b*1.3);g.scale.set(1+.05*sin(b*9),1+.1*sin(b*6.3+1),1);s.material.rotation=0})},
 bells(k){ // two big bells and a ribbon under a striped arch
  const {c,l}=k,W=['#f0303f','#ffffff'],q=[];for(let i=0;i<=26;i++){const u=i/26;q.push(u<.3?[-1.2,.1+2.1*u/.3]:u>.7?[1.2,.1+2.1*(1-u)/.3]:[-1.2*cos((u-.3)/.4*PI),2.2+1.15*sin((u-.3)/.4*PI)])}tube(c,i=>W[i%2],q,.13,10);for(const e of [-1,1]){c.add(ball(.42,1,.4,1,12),snow,e*1.2,.1,0);sprig(c,e*1.2,.42,.18,1.7)}for(let i=2;i<25;i++)l.dot(q[i][0]*1.12,q[i][1]*1.03,.12,.05,jewels[i%6],i*.02);bow(c,0,3.42,.16,1.5);
  const bell=[-1,1].map(e=>{const g=group(k.node,e*.42,3.02-.12*(e>0?1:0),0),d=new Cut(g),m=new Garland(g);d.block('#ffe08a',0,-.12,0,.05,.26,.05);const prof=[[0,-.24],[.16,-.26],[.27,-.42],[.32,-.74],[.42,-.98],[.52,-1.08],[.5,-1.14]].map(([a,b])=>new T.Vector2(a,b)).reverse();d.add(new T.LatheGeometry(prof,20),'#ffc23a',0,0,0);d.add(new T.TorusGeometry(.5,.05,6,22).rotateX(PI/2),'#fff0b0',0,-1.1,0);d.add(new T.TorusGeometry(.35,.03,6,20).rotateX(PI/2),'#e8303f',0,-.78,0);d.add(ball(.13,1,1,1,10),'#ffe9a0',0,-1.2,0);lift(d.seal(),1.12,.3);m.dot(0,-1.2,.12,.16,'#ffd257');m.dot(-.18,-.6,.32,.05,'#fff6d0');k.extra(m);k.glow(0,-1.1,.2,2.4,.7,'#ffb03c',g);return g});
  k.live((b,near)=>{const w=.12+.3*near;bell.forEach((g,i)=>{const p=b*3.1-i*.5;g.rotation.z=w*(sin(p)+.18*sin(2*p+.6))})})},
 ornament(k){ // one huge glass ball on a golden stand
  const {c,l}=k,[A,B,L]=patterns[(k.n*2+1)%6],R=1.02;c.drum(gold,0,.1,0,.9,.16,.8);c.drum(snow,0,.2,0,.76,.06,.7);c.drum(gold,0,.42,0,.13,.5,.1);c.drum(gold,0,.7,0,.42,.1,.5);c.add(ball(R,1,1,1,26),A,0,1.74,0);
  for(const [y,q] of [[-.3,B],[.3,B],[0,cream]]){const r=Math.sqrt(R*R-y*y)*1.015;c.add(new T.TorusGeometry(r,q===cream?.05:.075,6,34).rotateX(PI/2),q,0,1.74+y,0)}for(let i=0;i<12;i++){const a=i/12*2*PI,z=i%2?.15:-.15,r=Math.sqrt(R*R-z*z)*1.02;c.add(new T.OctahedronGeometry(.1).scale(1,1.2,.5),L,r*sin(a),1.74+z,r*cos(a),0,a,0);l.dot(r*1.04*sin(a),1.74+z,r*1.04*cos(a),.06,'#ffe6a8',i*.02)}for(let i=0;i<9;i++){const a=i/9*2*PI,r=R*.74;l.dot(r*sin(a),1.74+.72,r*cos(a),.055,jewels[i%6],i*.03);l.dot(r*sin(a),1.74-.7,r*cos(a),.05,jewels[(i+3)%6],i*.03)}
  c.drum('#ffe08a',0,2.82,0,.24,.24,.2);c.add(new T.TorusGeometry(.17,.045,6,16),'#ffe08a',0,3.08,0);bow(c,0,2.9,.26,1.2);k.glow(0,1.74,1,4.8,.55,'#ffc66a');k.live((b,near)=>{k.node.rotation.y=.12*near*sin(b*1.1)})}
};
const TALL={classic:3.56,candy:3.3,pair:3.6,globes:3.4,crook:3.3,star:3.9,stockings:3.56,baubles:3.56,snowman:5.2,gifts:4.3,globe:3.2,candle:4,bells:3.7,ornament:3.3};
/** Builds one and folds it into the page; its lights come on once it stands. */
export function raise(kind,x,z,{n=0,yaw=0,k=1,stage=false}={}){
 const p=group(),node=group(p),c=new Cut(node),l=new Garland(node),sprites=[],more=[];node.scale.setScalar(k);
 const tool={c,l,node,x,n,p:POSTS[(n*3+round(abs(x)))%5],look:0,extra:(...g)=>more.push(...g),live:fn=>lively.push([(moved(x,z)||[-999])[0],fn,p]),top:(m,...at)=>put(node,m,...at),
  glow(a,b,d,w,o=.79,col='#ff963c',at=node){const s=spill(at,a,b,d,w*.95,w*1.06,o,col);sprites.push([s,o]);return s}};
 (small[kind]||big[kind])(tool);const m=c.seal();if(m)lift(m,small[kind]?1.08:1.1,small[kind]?.1:.24);
 const h=TALL[kind]*k,at=fold(p,x,z,h,{y:-.166,yaw,kind:'lamp',stage,pace:small[kind]?1.5:1.7});for(const g of [l,...more])g.seal(at);
 const w=small[kind]?4.1:6.4*k,pool=light(x,-.162,z+(small[kind]?0:.4),w,w*.95,.32,'#ff9049',true);
 p.userData.follow=u=>{pool.material.opacity=.5*ease(.86,1,u);for(const [s,o] of sprites)s.material.opacity=o*.92*ease(.72,1,u)};
 return p
}
const ROW=['classic','candy','pair','stockings','globes','crook','star','baubles'];let turn=0;
/** The next small lamp of the row. */
export const standard=(x,z)=>raise(ROW[turn%8],x,z,{n:turn++,yaw:-.12+.24*((turn*7)%5)/4});
/** More of them between the first ones, and the big ones wherever the ground is free, a step back from the line. */
export function parade(field){
 const {round:free,off}=field(-30,760),done=[],r=createPrng(909),slot=(x,R,list)=>{for(const d of list)for(const e of R<1?[0,1.4,-1.4,2.8,-2.8]:[0,1.2,-1.2,2.4,-2.4,3.6,-3.6,4.8,-4.8]){const X=x+e,Z=railZ(X)+d;if(off(X,Z)>R+(R<1?1.9:2.2)&&free(X,Z,R)&&!done.some(q=>Math.hypot(q[0]-X,q[1]-Z)<R+q[2]+.5))return [X,Z]}return null};
 const BIG=[[12.6,'snowman'],[29,'gifts'],[46,'ornament'],[59,'snowman'],[74,'globe'],[88,'gifts'],[104,'candle'],[118,'snowman'],[131,'bells'],[146,'gifts'],[180.5,'snowman'],[190.5,'gifts'],[404,'gifts'],[427,'candle'],[433,'snowman'],[462,'ornament'],[474,'gifts'],[487,'snowman'],[498,'globe'],[511,'bells'],[522,'gifts'],[533,'snowman'],[545,'candle'],[556,'ornament'],[567,'gifts'],[577,'snowman'],[589,'globe'],[600,'bells'],[611,'gifts'],[643,'snowman'],[651,'globe'],[659,'gifts'],[719,'snowman'],[724,'gifts']];
 const put1=[];BIG.forEach(([x,kind],i)=>{const R=kind==='snowman'?1.4:1.25,s=slot(x,R,[-4.1,-4.8,-5.6,-6.6,-7.8,-9.2,-10.8]);if(!s)return;done.push([...s,R]);raise(kind,...s,{n:i,yaw:-.18+.36*r(),k:kind==='snowman'?.92+.16*r():.95+.12*r()});put1.push(kind+' '+s.map(v=>v.toFixed(0)))});
 for(const x of [-12,2.4,14.6,25,33,52,58,71,77,88,99,105,117,124,130,143,158,179,186,331,347,366,389,409,421,432,455,464,477,486,495,504,515,526,535,544,553,562,571,583,592,606,617,637,646,655,661,719,727]){const s=slot(x,.42,[-2.75,-3.3]);if(!s)continue;done.push([...s,.42]);standard(...s)}
 return put1
}
/** Every frame. Only those near the train move; twelve poses a second. */
export function lampLife(clock,v){const b=floor(clock*12)/12;for(const [x,fn,p] of lively){const d=abs(v.far-x);if(d<46&&p.parent)fn(b,1-ease(12,26,d))}}
