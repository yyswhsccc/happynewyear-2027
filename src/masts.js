// The two masts of the wanted poster, dressed for the New Year: striped like a candy cane, a rope of fir wound round
// them with lamps in it, glass balls at the gold rings, a bow and a gold star on top,
// presents at the foot. The lamps run up from the foot as the train comes; when they reach the stars the roll is let go.
// Everything stays outside the sheet: nothing may lie over the picture or its words.
import {T,PI,Cut,Garland,spill,snow,gold,lampLit,dice,createPrng,small} from './paper.js';
import {star,bauble} from './gate.js';
import {ease} from './route.js';
const {sin,cos,exp,max,min,hypot}=Math;
const cream='#fff3d6',ruby='#d3233f',wine='#8f1530',green=['#1f8a4c','#2fa864','#15663a','#45c07c'],glass=['#ff5648','#ffd668','#60eada','#ff8fc6','#7fb4ff'],Z=.1;
/** A band wound round the mast: w high, one turn every `pitch`. */
function band(c,col,x,y0,y1,rad,pitch,phase,w){
 const N=14,n=Math.ceil((y1-y0+w)/pitch*N),v=[],P=(i,up)=>{const y=max(y0,min(y1,y0-w+i/N*pitch+up*w)),a=phase+i/N*2*PI,r=rad(y);return [r*sin(a),y,r*cos(a)]};
 for(let i=0;i<n;i++){const a=P(i,0),b=P(i+1,0),d=P(i+1,1),e=P(i,1);v.push(...a,...b,...d,...a,...d,...e)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();c.add(g,col,x,0,Z)
}
// A sprig of fir: three blades of card, each folded along its middle.
const sprig=(()=>{const v=[];for(const [t,h] of [[0,1],[.62,.78],[-.62,.78]]){const p=(x,y,z)=>{v.push(x*cos(t)+y*sin(t),y*cos(t)-x*sin(t),z)};p(0,0,0);p(.17*h,.42*h,-.07);p(0,h,.03);p(0,0,0);p(0,h,.03);p(-.17*h,.42*h,-.07)}return v})();
const M=new T.Matrix4(),q=new T.Matrix4();
/** Fastened at angle a round the mast, leaning out by `lean`, turned by `turn` in its own plane. */
function twig(c,col,x,y,z,a,lean,turn,k){
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(sprig,3));
 M.makeRotationY(a).multiply(q.makeRotationX(lean)).multiply(q.makeRotationZ(turn)).scale(new T.Vector3(k,k,k));g.applyMatrix4(M);g.computeVertexNormals();c.add(g,col,x,y,z)
}
function bow(c,x,y,z,k){
 const P=p=>p.map(([a,b])=>[a*k,b*k]);
 for(const e of [-1,1]){c.die('#e23a55',x,y-.06*k,z-.06*k,P([[e*.1,0],[e*.3,-.02],[e*.78,-.86],[e*.5,-.78],[e*.34,-1]]),.07*k);c.die(ruby,x,y,z,P([[0,0],[e*.42,.36],[e*.9,.42],[e*1,.02],[e*.86,-.32],[e*.4,-.24]]),.16*k);c.die(wine,x,y,z+.11*k,P([[e*.14,0],[e*.44,.17],[e*.74,.2],[e*.7,-.1],[e*.42,-.12]]),.05*k)}
 c.block('#ff6b80',x,y,z+.14*k,.36*k,.36*k,.2*k);c.die(gold,x,y,z+.27*k,star(5,.16*k),.05*k)
}
function gift(c,x,y,z,w,h,A,B,turn){
 c.block(A,x,y+h/2,z,w,h,w,0,turn);c.block(B,x,y+h/2,z,w*.2,h*1.02,w*1.02,0,turn);c.block(B,x,y+h/2,z,w*1.02,h*1.02,w*.2,0,turn);for(const s of [-1,1])c.disk(B,x+s*w*.16,y+h+w*.1,z,w*.17,w*.1,10)
}
/** x: how far the masts stand from the middle; top: the bar; on: when the stars light up. */
export function masts(g,x,top,on){
 // Two throws, as the plain masts took them, so that everything built after this stays as it was; then dice of its own.
 const was=dice.roll,r=createPrng(2028);was();was();dice.roll=createPrng(77);
 const H=top+.9,RUN=2.1,rad=y=>.34-.1*y/H,c=new Cut(g),l=new Garland(g),late=(y,e)=>RUN*.94*min(1,y/(top+2))+(e>0?.06*RUN:0);
 for(const e of [-1,1]){
  const X=e*x,PITCH=2.5,turn=e>0?0:PI,dir=e;
  c.drum(cream,X,H/2,Z,rad(0),H,rad(H),0,0,20);band(c,ruby,X,0,H,y=>rad(y)+.012,1.5,0,.62);
  c.drum(gold,X,.3,Z,.52,.5,.44);for(const y of [5.6,11.2,16.8])c.drum(gold,X,y,Z,rad(y)+.1,.2,rad(y)+.1);
  // The rope of fir, from the foot to under the bow, and the lamps in it.
  const from=.9,to=top-.7,turns=(to-from)/PITCH,long=turns*hypot(2*PI*.42,PITCH),n=Math.round(long/(small?.15:.1));
  {const P=[];for(let i=0;i<=turns*14;i++){const u=i/(turns*14),a=turn+dir*u*turns*2*PI,y=from+(to-from)*u,q=rad(y)+.08;P.push(new T.Vector3(q*sin(a),y,q*cos(a)))}c.add(new T.TubeGeometry(new T.CatmullRomCurve3(P),Math.round(turns*18),.13,5),'#125a30',X,0,Z)}
  for(let i=0;i<n;i++){const u=i/n,y=from+(to-from)*u,a=turn+dir*u*turns*2*PI,k=.44+.18*r(),q=rad(y)+.15;
   twig(c,green[Math.floor(r()*4)],X+q*sin(a),y,Z+q*cos(a),a+(r()-.5)*1.1,.12+.6*r(),(i%2?dir*-1.05:dir*1.9)+(r()-.5)*1.7,k);
   if(i%9===4)twig(c,snow,X+(q+.08)*sin(a),y+.1,Z+(q+.08)*cos(a),a,.35,dir*-1.1,.24)}
  const m=Math.round(long/.5);for(let i=0;i<=m;i++){const u=i/m,y=from+(to-from)*u,a=turn+dir*u*turns*2*PI,q=rad(y)+.44;l.dot(X+q*sin(a),y+.05,Z+q*cos(a),.14,glass[i%5],late(y,e))}
  // At two of the rings a spray of fir with three glass balls and a small bow.
  for(const [y,o] of [[5.6,0],[11.2,2]]){for(let i=0;i<13;i++)twig(c,green[i%4],X,y,Z+.36,0,-.18-.12*(i%2),i*2*PI/13,.62);for(const [i,[a,b,s]] of [[-.3,-.24,.23],[.3,-.2,.2],[.02,-.52,.26]].entries())bauble(c,l,X+a,y+b,Z+.62,s,['#e8303f','#ffc23a','#3a8fe8','#ff7fbf','#35b56a'][(i+o)%5],late(y,e));bow(c,X,y+.16,Z+.68,.42)}
  // On top the star, in four layers, over a bow.
  const Y=top+2.05;c.die('#e8791c',X,Y,Z+.05,star(8,1.28,.44),.1);c.die('#ffb52a',X,Y,Z+.15,star(8,1.08,.44),.1);c.die('#ffd766',X,Y,Z+.25,star(8,.78,.46),.09);c.die('#fff0b8',X,Y,Z+.33,star(8,.42,.48),.09);
  for(let i=0;i<8;i++){const a=i*PI/4;l.dot(X+1.2*sin(a),Y+1.2*cos(a),Z+.34,.1,'#ffd257',RUN+.05)}l.dot(X,Y,Z+.48,.2,'#ffc85a',RUN);
  for(let i=0;i<9;i++)twig(c,green[i%4],X+e*.14,top+.62,Z+.3,0,-.15,i*2*PI/9,.6);bow(c,X+e*.14,top+.66,Z+.5,.8);
  // At the foot a drift and presents, behind the mast and beside it, away from the rails.
  c.add(new T.SphereGeometry(1,14,8).scale(1.7,.26,1.2),snow,X+(e<0?-.5:0),0,Z-.5);
  for(const [dx,dz,w,h,a,b,t] of e<0?[[1,-.5,1.05,.86,'#2f8fe0','#ffffff',.25],[.1,-1.3,.9,1.2,'#e8303f','#ffd257',-.2],[1.9,-.2,.62,.56,'#8a55d6','#ffe9a8',.5]]:[[.74,-.5,.66,.78,'#21a06a','#ffe08a',-.3],[.02,-1.2,.86,1.02,'#ff6fae','#ffffff',.2],[-.84,-.75,.62,.5,'#2f8fe0','#ffffff',.45]])gift(c,X+e*dx,.12,Z+dz,w,h,a,b,t)
 }
 c.seal().material=lampLit(.2);l.seal(on-RUN);dice.roll=was;
 const stars=[-1,1].map(e=>spill(g,e*x,top+2.05,-.2,5.4,5.4,0,'#ffb648'));
 /** a: seconds since the roll was let go. */
 return a=>{
  const s=ease(-.12,.1,a),f=s*(.34+.5*exp(-max(0,a)*2.4));for(const o of stars)o.material.opacity=f;
 }
}
