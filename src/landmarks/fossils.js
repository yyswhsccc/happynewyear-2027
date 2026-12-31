// The skeleton beside the Royal Alberta Museum, far larger than life: a great meat-eating dinosaur in
// mid stride, after the owner's photograph of a mounted skeleton. Tail low, back arched, chest deep,
// the long shoulder blade across the ribs, the head big and the jaws wide open. Cut and rolled card.
import {T} from '../paper.js';
const {sin,cos,PI,hypot,max,min,round}=Math;
const bone=['#a5703f','#83562f','#c18f58'],dark='#6b4527',deep='#2a1c17';
const sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{const l=hypot(...a)||1;return a.map(v=>v/l)};
/** A smooth line through the points, n steps to a stretch. */
function through(p,n=5){const o=[];for(let i=0;i<p.length-1;i++){const a=p[max(0,i-1)],b=p[i],c=p[i+1],d=p[min(p.length-1,i+2)];for(let j=0;j<n;j++){const u=j/n;o.push(b.map((v,k)=>.5*(2*v+(c[k]-a[k])*u+(2*a[k]-5*v+4*c[k]-d[k])*u*u+(3*v-a[k]-3*c[k]+d[k])*u**3)))}}o.push(p.at(-1));return o}
/** Card rolled round a line; r(u) is its thickness from 0 to 1. */
function roll(k,c,p,r,n=8){
 const rings=p.map((q,i)=>{const t=unit(sub(p[min(p.length-1,i+1)],p[max(0,i-1)])),u=unit(cross(Math.abs(t[1])>.9?[1,0,0]:[0,1,0],t)),v=cross(t,u),R=r(i/(p.length-1));return j=>{const a=j/n*2*PI;return q.map((w,m)=>w+R*(cos(a)*u[m]+sin(a)*v[m]))}});
 for(let i=1;i<p.length;i++)for(let j=0;j<n;j++)k.quad(Array.isArray(c)?c[(i*2+j)%c.length]:c,rings[i-1](j),rings[i-1](j+1),rings[i](j+1),rings[i](j));
 for(const [q,at,e] of [[p[0],rings[0],-1],[p.at(-1),rings.at(-1),1]])for(let j=0;j<n;j++){const t=Array.isArray(c)?c[1]:c;e>0?k.tri(t,q,at(j),at(j+1)):k.tri(t,q,at(j+1),at(j))}
}
/** A long bone: knuckles at both ends, waisted between. */
const long=(k,a,b,r,bow=0)=>{const p=Array.from({length:9},(_,i)=>{const u=i/8;return a.map((v,m)=>v+(b[m]-v)*u+(m===0?bow*sin(u*PI):0))});roll(k,bone,p,u=>r*(.72+.95*Math.pow(Math.abs(2*u-1),3.2)))};
/** Backbone: a bead, a spine above, a small wing to each side. */
function backbone(k,path,thick,crest,below=()=>0){
 const p=through(path,6);for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],u=i/p.length,r=thick(u),t=unit(sub(b,a)),up=[-t[1],t[0],0],e=b.map((v,m)=>a[m]+(v-a[m])*.8);
  roll(k,bone[i%3],[a,a.map((v,m)=>v+(e[m]-v)*.5),e],w=>r*(1.1-.35*sin(w*PI)),8);const h=crest(u),q=below(u),L=hypot(...sub(b,a))*.55;
  const fin=(H,s)=>{const z=.1+r*.12,P=(x,y,w)=>[a[0]+t[0]*x+s*up[0]*y,a[1]+t[1]*x+s*up[1]*y,w],pts=[[0,r*.8],[L,r*.8],[L*.62,r+H],[-L*.1,r+H*.94]];const F=pts.map(([x,y])=>P(x,y,z)),B=pts.map(([x,y])=>P(x,y,-z));const c=bone[(i+1)%3];if(s>0){k.quad(c,...F);k.quad(c,B[1],B[0],B[3],B[2])}else{k.quad(c,F[1],F[0],F[3],F[2]);k.quad(c,...B)}for(let j=0;j<4;j++){const m=(j+1)%4;s>0?k.quad('#c9a76a',F[m],F[j],B[j],B[m]):k.quad('#c9a76a',F[j],F[m],B[m],B[j])}};
  if(h>.05)fin(h,1);if(q>.05)fin(q,-1)}
}
const ribs=(k,list)=>{for(const [x,y,w,d,back,r=.17] of list)for(const s of [-1,1])roll(k,bone,through([[x,y,s*.15],[x+.12,y-d*.06,s*w*.66],[x+.05,y-d*.4,s*w],[x-back*.5,y-d*.78,s*w*.78],[x-back,y-d,s*w*.26]],3),u=>r*(1.15-.45*u),6)};
const plinth=(k,a,b,d)=>{k.mark(-a,-d,b,d);const n=34,P=(i,q,y)=>{const t=i/n*2*PI,w=1+.05*sin(t*5+1);return [(b-a)/2+(a+b)/2*q*w*cos(t),y,-d*q*w*sin(t)]};for(let i=0;i<n;i++){k.quad(i%2?'#7d74c4':'#6a63b4',P(i,1,0),P(i+1,1,0),P(i+1,.96,.85),P(i,.96,.85));k.tri('#c7d4f7',[(b-a)/2,.9,0],P(i,.96,.85),P(i+1,.96,.85));k.dot(...P(i,1,.62),.13,['#ffe3a0','#ffd27a'][i%2])}};
const face=(k,c,pts,z,d)=>k.die(c,0,0,z,pts,d);
const oval=(x,y,a,b,t=0,n=12)=>Array.from({length:n},(_,i)=>{const s=i/n*2*PI,u=a*cos(s),v=b*sin(s);return [x+u*cos(t)-v*sin(t),y+u*sin(t)+v*cos(t)]});
/** A plate cut from card with openings right through it. */
function plate(k,c,pts,holes,z,d,edge=dark){
 const v=q=>q.map(([x,y])=>new T.Vector2(x,y)),out=v(pts),h=holes.map(v);if(T.ShapeUtils.area(out)<0)out.reverse();h.forEach(q=>{if(T.ShapeUtils.area(q)>0)q.reverse()});
 const all=[...out,...h.flat()],a=z+d/2,b=z-d/2;for(const [i,j,l] of T.ShapeUtils.triangulateShape(out,h)){const P=(n,w)=>[all[n].x,all[n].y,w];k.tri(c,P(i,a),P(j,a),P(l,a));k.tri(c,P(i,b),P(l,b),P(j,b))}
 for(const q of [out,...h])for(let i=0;i<q.length;i++){const m=q[i],n=q[(i+1)%q.length];k.quad(edge,[m.x,m.y,b],[n.x,n.y,b],[n.x,n.y,a],[m.x,m.y,a])}
}
const claw=(k,a,b,r)=>{const m=a.map((v,i)=>(v+b[i])/2+(i===1?.28:0));roll(k,'#4a342a',through([a,m,b],4),u=>r*(1-u)+.025,6)};
export const dinosaur=k=>{
 plinth(k,13.2,13.2,4.2);
 // A patch of cracked earth under the feet.
 for(let i=0;i<26;i++){const a=i*2.4,q=Math.sqrt(i/26);k.drum(['#8d6a48','#a37f59','#77573a'][i%3],-3.4+9.4*q*cos(a),.86,2.9*q*sin(a),1.35-.4*q,.16+.12*(i%3),1-.3*q,7)}
 // One unbroken line from the tip of the tail to the skull; the vertebrae sit on it bead against bead.
 const line=[[-14.2,16.4,0],[-12.6,14.5,0],[-10.8,12.8,0],[-9.2,11.8,0],[-7.7,11.35,0],[-6,11.4,0],[-3.5,11.62,0],[-1.15,11.68,0],[1.15,11.62,0],[2.35,12,0],[3,12.95,0],[3.75,14,0],[4.75,14.7,0],[6.2,14.75,0]],girth=u=>.16+.4*min(1,u*1.9)-.1*max(0,u-.68)*3;
 roll(k,bone,through(line,6),u=>girth(u)*.8,9);
 backbone(k,line,u=>girth(u)*1.12,u=>u<.3?.22+1.1*u:u<.68?.78:.86,u=>u<.3?.3+1.5*u:0);
 // Small wings to either side of each vertebra along the back and neck.
 {const p=through(line,3);for(let i=9;i<p.length-1;i++)for(const e of [-1,1]){const [x,y]=p[i];roll(k,bone[i%3],[[x,y+.1,e*.2],[x-.12,y+.34,e*.78]],u=>.17*(1-.5*u),6)}}
 // Ribs spring from the backbone, sweep back over the side and hang to the belly.
 for(let i=0;i<12;i++){const u=i/11,x=-4.9+u*6.9,y=11.55,d=3.3+1.5*sin(.4+u*2.3),w=1.25+.85*sin(.35+u*2.2);for(const e of [-1,1])roll(k,bone,through([[x,y,e*.12],[x-.35,y+.12,e*w*.55],[x-.75,y-.9,e*w],[x-.78,y-d*.55,e*w*1.02],[x-.55,y-d*.86,e*w*.8],[x-.2,y-d,e*w*.55]],3),t=>.19*(1.1-.45*t),6)}
 for(let i=0;i<8;i++){const x=-4.6+i*.78,y=7.5-.35*sin(i*.45);roll(k,bone[i%3],through([[x-.2,y+.5,-.95],[x+.1,y,0],[x-.2,y+.5,.95]],3),()=>.09,5)}
 for(const e of [-1,1]){
  // Hip: one great plate each side, riveted to the backbone, with the pubis and its foot below.
  plate(k,bone[2],[[-8.75,10.3],[-8.4,11.3],[-7.5,12.05],[-6.15,12.6],[-5.45,12.4],[-5.5,11.1],[-5.6,10.3],[-6.4,9.85],[-7.1,10.2],[-7.9,10]],[],e*.98,.34);roll(k,bone[1],[[-6.9,11.3,0],[-6.9,11.3,e*1]],()=>.42,8);roll(k,bone[0],[[-6.6,10.5,0],[-6.6,10.5,e*1.35]],()=>.46,9);
  // Shoulder blade across the ribs, and the round coracoid it ends in.
  const f=e>0?0:1.5;plate(k,bone[2],[[-3.6,10.55],[-3.1,11.45],[-1.9,10.35],[-.15,9.05],[.05,8.35],[-.8,8.4],[-1.95,9.6],[-3.3,10.25]].map(([x,y])=>[x+f,y]),[],e*2.12,.3);plate(k,bone[1],oval(.55+f,8.1,.98,.98,0,18),[],e*2.02,.34);roll(k,bone[1],[[.5+f,8.5,e*1.9],[.9+f,9.6,e*1.3],[1.25+f*.4,11.4,e*.25]],()=>.16,6);
 }
 // Hind legs in stride: hip, knee, ankle and foot each locked into the next.
 for(const [e,q] of [[1,{h:[-6.7,10.4],n:[-8.7,6.15],a:[-10,3.35],m:[-10.4,2.05],toes:[[-11.7,1.25,-.75],[-10.35,1.12,.15],[-8.8,1.25,.8]]}],[-1,{h:[-6.3,10.3],n:[-4.1,6.5],a:[-5.9,3.45],m:[-5.35,1.9],toes:[[-3.1,1.3,-.75],[-2.55,1.3,.05],[-3.2,1.3,.8]]}]]){const z=e*1.62,P=([x,y])=>[x,y,z];
  long(k,[q.h[0],q.h[1],e*1.2],P(q.n),.52,.18*e);long(k,P(q.n),P(q.a),.44,-.12);long(k,[q.n[0]-.35,q.n[1]-.25,z+e*.42],[q.a[0]-.2,q.a[1]+.15,z+e*.34],.19);roll(k,bone[2],[[q.n[0]+.2,q.n[1],z-.45],[q.n[0]+.2,q.n[1],z+.45]],()=>.42,9);roll(k,bone[2],[[q.a[0],q.a[1],z-.42],[q.a[0],q.a[1],z+.42]],()=>.4,9);
  for(const w of [-.32,0,.32])long(k,[q.a[0],q.a[1],z+w*.7],[q.m[0],q.m[1],z+w*1.3],.25);
  q.toes.forEach(([x,y,w],i)=>{const o=[q.m[0],q.m[1],z+(i-1)*.42],t=[x,y,z+w],m=o.map((v,j)=>(v+t[j])/2+(j===1?.32:0));long(k,o,m,.25);long(k,m,t,.21);claw(k,t,[x+(x-m[0])*.75,y-.12,z+w*1.25],.2)});
 }
 roll(k,bone,through([[-6,10,0],[-6.05,8.2,0],[-5.85,6.6,0]],5),u=>.36+.1*u,8);roll(k,bone[1],through([[-5.55,6.7,0],[-6.6,6.45,0],[-7.8,6.05,0]],4),u=>.42-.12*u,8);long(k,[-7.4,10,0],[-9,7.3,0],.26);
 // Arms, longer than one expects, bent at elbow and wrist, two hooked fingers and a thumb.
 for(const [e,p] of [[1,{s:[-.1,7.75],l:[-2.15,6],w:[-.95,3.95],c:[[.2,3.65,.5],[.4,2.7,.1],[-.85,2.6,-.35]]}],[-1,{s:[2.05,7.75],l:[1.35,5.75],w:[3.2,4.45],c:[[4.1,3.3,.4],[3.6,2.95,0],[2.75,3.45,-.4]]}]]){const z=e*2.1,P=([x,y],o=0)=>[x,y,z+o];
  long(k,P(p.s),P(p.l),.3,-.1);roll(k,bone[2],[[...p.l,z-.3],[...p.l,z+.3]],()=>.27,8);long(k,P(p.l,.12),P(p.w,.1),.2);long(k,P(p.l,-.15),P(p.w,-.1),.16);roll(k,bone[2],[[...p.w,z-.26],[...p.w,z+.26]],()=>.23,8);
  for(const [x,y,w] of p.c){const o=P(p.w,w*.4),t=[x,y,z+w],m=o.map((v,j)=>(v+t[j])/2+(j===0?.14:0));long(k,o,m,.15);long(k,m,t,.13);claw(k,t,[x+.18,y-.62,z+w*1.1],.13)}}
 // The head. Two cheeks of card a hand apart, openings cut clean through, roofed between; the jaw hangs wide.
 const top=[[5.77,15.1],[6.54,15.7],[7.6,15.95],[8.65,15.35],[10.4,14.4],[12.3,13.6],[13.37,12.55],[13.3,11.3],[12.3,11],[10.4,11.38],[9.23,12.1],[8.27,12.4],[6.54,12.85],[5.1,13.35],[5.5,13.98],[5.8,14.5]],
  gaps=[oval(6.35,14.2,.3,.6,.15),oval(7.1,15.05,.42,.36,.2),oval(8.05,14.35,.36,.82,.12),oval(9.05,13.35,.24,.52,-.1),oval(10.35,13.05,.95,.66,-.42,16),oval(12.5,12.6,.3,.5,.5)],
  jaw=[[4.5,13.1],[5,13.25],[5.96,12.7],[7.2,11.77],[8.27,10.6],[8.85,9.75],[10.2,8.95],[11.25,8.95],[11.2,8.2],[10.4,7.86],[9.2,8.2],[7.3,9.3],[5.77,10.2],[5.05,11.5]];
 for(const e of [-1,1]){
  plate(k,bone[2],top,gaps,e*.86,.26);plate(k,bone[0],top.map(([x,y])=>[x*.985+.1,y*.985+.18]),gaps.map(q=>{const c=q.reduce((a,[x,y])=>[a[0]+x/q.length,a[1]+y/q.length],[0,0]);return q.map(([x,y])=>[c[0]+(x-c[0])*.86,c[1]+(y-c[1])*.86])}),e*.66,.16);
  plate(k,bone[0],jaw,[oval(6.6,11,.5,.24,-.7)],e*.74,.26);roll(k,bone[2],through([[6.2,15.45,e*.92],[7.6,15.8,e*1],[9.2,14.95,e*.92]],3),()=>.17,6);roll(k,bone[1],through([[10.6,14.2,e*.9],[12.1,13.45,e*.92],[13.2,12.5,e*.85]],3),()=>.13,6);
  const tooth=(x,y,h,w,z)=>{const c='#f4e4c4',a=[x-w,y,z],b=[x+w,y,z],t=[x+.08,y-h,z],d=[x,y,z+e*.16];k.tri(c,a,t,b);k.tri(c,a,b,t);k.tri(c,b,t,d);k.tri(c,b,d,t);k.tri(c,d,t,a);k.tri(c,d,a,t)};
  for(let i=0;i<12;i++){const u=i/11;tooth(9.35+u*3.75,12.06-1*sin(min(1,u*1.5)*PI/2)+.18*max(0,u-.75)*4,.55+.32*sin(i*1.9+1),.15,e*.9);if(i<10)tooth(8.45+i*.28,10.32-1.3*Math.pow(i/9,.75),-.5-.26*sin(i*2.1),.125,e*.76)}
 }
 // Snout, brow and chin join the two halves; the hinge ties jaw to skull and skull to neck.
 const strip=(c,pts,w)=>{for(let i=1;i<pts.length;i++){const [a,b]=pts[i-1],[u,v]=pts[i];k.quad(c,[a,b,w],[u,v,w],[u,v,-w],[a,b,-w]);k.quad(c,[a,b,-w],[u,v,-w],[u,v,w],[a,b,w])}};
 strip(bone[0],[[5.8,14.5],[5.77,15.1],[6.54,15.7],[7.6,15.95],[8.65,15.35],[10.4,14.4],[12.3,13.6],[13.37,12.55],[13.3,11.3]],.86);strip(bone[1],[[10.2,8.95],[11.25,8.95],[11.2,8.2],[10.4,7.86],[9.2,8.2]],.74);strip(deep,[[9.3,12.2],[10.5,11.5],[12.3,11.12]],.82);strip(deep,[[6,12.6],[8.3,10.5],[10.2,8.9]],.7);
 roll(k,bone[1],[[5.15,13.3,-1.02],[5.15,13.3,1.02]],()=>.36,9);roll(k,bone[1],[[5.6,14.6,0],[6.6,14.4,0]],()=>.5,9)
};
