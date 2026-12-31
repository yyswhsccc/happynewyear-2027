// What stands behind the service buildings at Gold Bar, from aerial photographs of the plant:
// long halls of ribbed covers over the clarifiers, the big round digesters joined by gangways,
// the pale gas holders, brick control houses and the white flat-roofed hall. No open grids.
import {T,PI,group,put,scene,block,createPrng} from './paper.js';
import {build} from './landmarks/build.js';
import {fallX} from './route.js';
const {sin,cos,abs}=Math,cream='#ead3a8',tan='#d3bd97',rust='#8f4a35',pale='#b9c6e4';
const brick={c:'#9a4a35',t:'#d9b48c',st:'punch',f:1.25,b:1.05,w:.5,h:.56,lit:.7,band:false,cap:'#c9a27c'},white={c:'#d9dde6',t:'#f3f5fa',st:'ribbon',f:1.5,b:1.2,h:.36,g:'#33486b',lit:.7};
/** Ribbed covers, one long pleat per tank, with a gangway across and hatches along the ridges. */
const covers=(W,D,n)=>k=>{k.mark(-W/2,-D/2,W/2,D/2);k.box('#a99c8a',0,0,0,W+.5,.95,D+.5);const w=W/n;for(let i=0;i<n;i++){const x=-W/2+w*(i+.5),y=.95,h=.62;for(const s of [-1,1]){const a=[x+s*w*.47,y,D/2],b=[x,y+h,D/2],c=[x,y+h,-D/2],d=[x+s*w*.47,y,-D/2];s>0?k.quad(i%2?'#9fb0d6':pale,a,d,c,b):k.quad(i%2?'#c3cfe9':'#d3dcf0',a,b,c,d)}k.tri('#8d8377',[x-w*.47,y,D/2],[x+w*.47,y,D/2],[x,y+h,D/2]);k.tri('#8d8377',[x+w*.47,y,-D/2],[x-w*.47,y,-D/2],[x,y+h,-D/2]);k.box(rust,x+w/2,y,0,.09,.2,D);for(let j=0;j<4;j++)k.box('#efe6d2',x,y+h-.08,-D/2+D*(j+.5)/4,.3,.2,.5)}
 for(const z of [-D*.18,D*.27]){k.box('#cbb99a',0,1.62,z,W+.6,.14,.62);for(const e of [-.29,.29]){k.box('#f0b93f',0,2.12,z+e,W+.6,.05,.05);for(let i=0;i<=n;i++)k.box('#f0b93f',-W/2+W*i/n,1.76,z+e,.05,.4,.05)}k.string(-W/2,2.2,z+.32,W/2,2.2,z+.32,Math.round(W/1.1),.055)}
 k.string(-W/2,1.1,D/2+.34,W/2,1.1,D/2+.34,Math.round(W/.8),.055)};
/** Four digesters round a stair tower. */
const digesters=k=>{const R=3.15,H=3;k.mark(-7,-7,7,7);for(const [x,z] of [[-3.6,3.6],[3.6,3.6],[-3.6,-3.6],[3.6,-3.6]]){k.drum(tan,x,0,z,R,H,R,30,false);for(let i=0;i<30;i++){const a=i/30*2*PI;k.box('#b89f78',x+(R+.03)*sin(a),0,z+(R+.03)*cos(a),.1,H,.1,a)}k.drum('#e6d8bc',x,H,z,R+.14,.26,R+.14,30,false);k.drum('#c3cfe9',x,H+.26,z,R+.1,.42,.7,30);k.drum('#e6d8bc',x,H+.6,z,.55,.5,.5,12);
  for(let i=0;i<5;i++){const a=i*1.26+x;k.drum('#8f9bb8',x+1.9*sin(a),H+.36,z+1.9*cos(a),.2,.42,.2,8)}for(let i=0;i<22;i++){const a=i/22*2*PI;k.box('#f0b93f',x+(R+.05)*sin(a),H+.26,z+(R+.05)*cos(a),.05,.5,.05);k.dot(x+(R+.1)*sin(a),H+.8,z+(R+.1)*cos(a),.055,i%3?'#ffd98a':'#ffb13f')}for(let i=0;i<40;i++){const a=i/40*2*PI,b=(i+1)/40*2*PI,p=(t,y)=>[x+(R+.05)*sin(t),y,z+(R+.05)*cos(t)];k.quad('#f0b93f',p(a,H+.72),p(b,H+.72),p(b,H+.78),p(a,H+.78))}k.box('#7a3d2c',x,0,z+R,.9,1.4,.2)}
 k.hall({...brick,f:1.5},0,0,0,2.2,5.2,2.2);for(const [x,z,w,d] of [[-2,2,3.4,.5],[2,2,3.4,.5],[-2,-2,3.4,.5],[2,-2,3.4,.5]])k.box('#dfe4ee',x,H+1.1,z,w,.14,d,x*z>0?-PI/4:PI/4);k.dot(0,5.8,0,.12,'#ff6644')};
/** Pale domed gas holders with blue bands, and the row of small silver tanks in front. */
const holders=k=>{k.mark(-6.4,-3.6,6.4,4.6);for(const x of [-3.1,3.1]){k.drum('#e9edf5',x,0,-.6,2.75,2.3,2.75,28,false);for(const y of [.5,1.5])k.drum('#4f9ccb',x,y,-.6,2.79,.32,2.79,28,false);k.dome(['#f4f6fb','#dbe4f2'],x,2.3,-.6,2.75,1.55,28,6);for(let i=0;i<9;i++){const a=i/9*2*PI;k.tri('#6fb8de',[x+2.6*sin(a),2.62,-.6+2.6*cos(a)],[x+2.6*sin(a+.32),2.62,-.6+2.6*cos(a+.32)],[x+1*sin(a+.16),3.72,-.6+1*cos(a+.16)])}k.drum('#8f9bb8',x,3.8,-.6,.3,.5,.3,10);k.dot(x,4.5,-.6,.1,'#cfeaff');for(let i=0;i<18;i++)k.dot(x+2.85*sin(i/9*PI),2.36,-.6+2.85*cos(i/9*PI),.055,'#cfeaff')}
 for(let i=0;i<5;i++){const x=-5+i*2.5;k.drum('#aeb8c9',x,0,3.4,1.05,1.5,1.05,18,false);k.drum('#dfe5ef',x,1.5,3.4,1.12,.3,.5,18);k.box('#8f9bb8',x,1.7,3.4,.5,.3,.5);k.dot(x,1.5,4.5,.055)}k.box('#8f9bb8',0,2.2,2.6,11,.12,.3)};
const control=(w,d,h)=>k=>{k.hall(brick,0,0,0,w,h,d);k.hall(brick,w*.28,h,-d*.1,w*.3,1.2,d*.5);for(let i=0;i<3;i++)k.box('#8f9bb8',-w*.34+i*w*.17,h,-d*.14,.6,.45,.6);k.door(-w*.2,.05,d/2,.8,1.1,'#ffc870',cream,false)};
const works=k=>{k.hall(white,0,0,0,8.6,2.8,6.4);k.drum(white.c,-4.3,0,0,3.2,2.8,3.2,24);k.ring(-4.3,0,3.2,.7,2.2,1,16,.8);k.box('#6fb1cf',1,2.9,.2,3.4,.5,1.4);for(let i=0;i<4;i++)k.box('#cfe6f5',-.4+i*.95,3.4,.2,.7,.05,1.2);k.string(-4.2,2.95,3.3,4.3,2.95,3.3,14,.055)};
// [what, x from the outfall, z, turn]
const plots=[[digesters,-8.6,-33,0],[holders,4.6,-30.4,0],[covers(13.4,11,9),9.4,-43.4,0],[control(6.4,3.6,3.3),-9.4,-44.6,0],[works,-17.6,-47.6,0],[control(4.6,3.2,2.4),14.6,-33.4,0]];
/** The Strathcona Refinery next door: the tall red and white stack, columns, cooling towers, tanks. */
const STACK=[-5,13.8,-2];
const refinery=k=>{k.mark(-19,-7,19,8);const [sx,sh,sz]=STACK;for(let i=0;i<9;i++){const a=i/9,b=(i+1)/9,R=t=>1.15-.42*t;k.drum(i%2?'#f6f3ee':'#e0322c',sx,sh*a,sz,R(a),sh/9,R(b),22,false)}k.drum('#2a2d3c',sx,sh,sz,.84,.4,.8,22);for(const y of [.34,.67,.97])for(let i=0;i<5;i++){const a=i/5*2*PI;k.dot(sx+1.05*sin(a),sh*y,sz+1.05*cos(a),.12,'#ff4a3a')}for(let i=0;i<16;i++)k.box('#8f9bb8',sx-1.1+.02*i,sh*i/16,sz+.5,.12,sh/16*.7,.4);
 const steel=['#c9d2e2','#aeb9cf','#dfe5f0'],r=k.r;for(const [x,z,h,R] of [[-1,0,9.4,.62],[.9,-2.6,11.6,.5],[8,-.6,8.2,.75],[10.2,-2.4,10.6,.46],[11.8,.4,6.6,.62],[-3.4,-1.6,7.2,.5],[13.6,-2.2,8.8,.4]]){for(let i=0;i<5;i++)k.drum(steel[i%3],x,h*i/5,z,R,h/5,R,14,false);k.dome(['#dfe5f0'],x,h,z,R,R*.8,14,4);for(let i=1;i<5;i++){k.drum('#6b7698',x,h*i/5,z,R+.42,.09,R+.42,14);for(let j=0;j<6;j++)k.dot(x+(R+.45)*sin(j*1.05+i),h*i/5+.22,z+(R+.45)*cos(j*1.05+i),.065,j%3?'#ffd98a':'#cfeaff')}k.dot(x,h+R,z,.09,'#ff5648')}
 for(let i=0;i<26;i++){const x=-4+r()*18,z=-3+r()*5,h=1.4+r()*3.6;k.box(r()<.3?'#8f4a35':'#7d8aa8',x,0,z,.16+r()*.9,h,.16+r()*.7);if(r()<.7)k.dot(x,h+.1,z+.3,.06,r()<.7?'#ffd98a':'#ff9f5a')}for(const y of [1.3,2.3,3.3]){k.box('#aeb9cf',5,y,1.6,19,.14,.16);k.box('#c98f52',5,y+.3,1.4,19,.12,.14)}for(let i=0;i<12;i++)k.box('#5b6684',-4+i*1.65,0,1.5,.14,3.5,.5);
 // cooling towers in a row
 k.box('#a8764e',-12,0,-1,11,2.4,3.6);for(let i=0;i<7;i++){k.box('#7d5238',-16.6+i*1.55,.2,.86,.9,1.7,.1);k.drum('#c9ced8',-16.4+i*1.48,2.4,-1,.72,1,.6,14,false)}
 // round tanks, red, white and blue
 for(const [x,z,R,c] of [[-13.6,5,2.5,'#c8402f'],[-7.8,5.4,2.6,'#f1f3f7'],[-2,5.2,2.4,'#3f74c4'],[4,5.4,2.5,'#f1f3f7'],[16.4,4,2.5,'#c8402f']]){k.drum(c==='#f1f3f7'?'#d7dde8':'#e6e9f0',x,0,z,R,1.5,R,26,false);k.drum(c,x,1.5,z,R+.06,.24,R,26,false);k.drum(c,x,1.72,z,R,.3,.3,26,false);for(let i=0;i<14;i++)k.dot(x+R*1.03*sin(i/7*PI),1.75,z+R*1.03*cos(i/7*PI),.055,'#ffe8ad')}
 // the flare
 k.drum('#8f9bb8',17.5,0,-3,.2,12.5,.16,8);k.die('#ffb13f',17.5,12.4,-3,[[-.4,0],[.4,0],[.55,.7],[.1,1.9],[-.1,1.2],[-.5,.8]],.3);k.dot(17.5,13.2,-3,.34,'#ff8a3a')};
const PLACE=[8,-62];
let puff;function cloud(){if(puff)return puff;const c=document.createElement('canvas');c.width=c.height=160;const g=c.getContext('2d'),r=createPrng(5);for(let i=0;i<34;i++){const a=r()*2*PI,d=Math.sqrt(r())*42,x=80+d*cos(a),y=80+d*sin(a)*.9,R=16+r()*20,q=g.createRadialGradient(x-R*.2,y-R*.3,0,x,y,R);q.addColorStop(0,'rgba(255,255,255,.34)');q.addColorStop(.6,'rgba(244,246,255,.16)');q.addColorStop(1,'rgba(230,236,255,0)');g.fillStyle=q;g.fillRect(0,0,160,160)}puff=new T.CanvasTexture(c);puff.colorSpace=T.SRGBColorSpace;return puff}
const plumes=[];
/** Steam that never stops: thick at the mouth, leaning over with the wind, opening into cloud. */
function steam(x,y,z,n,size,run,climb,speed,alpha,tone){const r=createPrng(Math.round(x*7+n)),list=[];for(let i=0;i<n;i++){const m=put(scene,new T.Sprite(new T.SpriteMaterial({map:cloud(),color:tone,transparent:true,opacity:0,depthWrite:false})),x,y,z);m.renderOrder=3;m.material.rotation=r()*6.28;list.push([m,i/n,r()-.5,r()-.5,r()])}
 plumes.push((t,on)=>{for(const [m,o,a,b,c] of list){const u=(o+t*speed)%1,w=Math.pow(u,.8);m.visible=on>.01;if(!m.visible)continue;m.position.set(x+run*w*w*.75+run*.25*w+a*size*(.3+2.6*u),y+climb*w+b*size*(.2+1.7*u)+.5*sin(t*.5+c*6)*u,z+a*2-b*3*u);m.scale.setScalar(size*(.7+4.1*w)*(.85+.3*c));m.material.opacity=alpha*on*Math.min(1,u*9)*Math.pow(1-u,.75)}})}
/** Called every frame with the clock and with how far the refinery has risen. */
export function goldbarSteam(clock,v){const on=v.far>fallX-75&&v.far<fallX+80?1:0;for(const p of plumes)p(clock,on)}
export function goldbar(){
 plots.push([refinery,PLACE[0],PLACE[1],0]);const X=fallX+PLACE[0],Zr=PLACE[1];
 steam(X+STACK[0],STACK[1]+.4,Zr+STACK[2],40,1.9,32,11,.03,.7,'#f3f1fb');steam(X-12,3.4,Zr-1,30,2.6,24,17,.04,.5,'#e6ebfb');
 for(const [i,[make,dx,z,yaw]] of plots.entries()){
  const x=fallX+dx,{node,lights,height,outline}=build('gold'+i,{keep:()=>false,bright:1.25,glow:2.4,lights:'gold',extra:make},1,1),p=group(scene,x,-.2,z);p.add(node);node.rotation.y=yaw;
  const poly=outline.map(([a,b])=>[x+a*cos(yaw)+b*sin(yaw),z-a*sin(yaw)+b*cos(yaw)]),o=block(p,x,z,height,poly,{pace:1.7});lights.seal(o.up+.8)
 }
}
export const goldbarHas=(x,z)=>x>fallX-26&&x<fallX+20&&z<-24&&z>-53||x>fallX-13&&x<fallX+30&&z<-50&&z>-74;
