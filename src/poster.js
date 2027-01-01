// The wanted poster, higher than any house, on the open snow to the left of the Butterdome. It waits rolled up on a bar
// between two masts. As the engine comes level the roll is let go: it runs down, unrolling, strikes the ground, and the
// paper cracks like a sail and comes to rest. It hides nothing (the owner): see clear(). The picture is the owner's own file, photos/wanted.png, all of it.
import {T,PI,group,put,scene,pieces,Cut,Garland,spill,gold,createPrng,small,lampLit} from './paper.js';
import {ua,poster,timeAt,ease,legs} from './route.js';
const {max,min,sqrt}=Math;
export const WIDE=14,HIGH=WIDE*4/3,FOOT=.55,TOP=FOOT+HIGH;
/** When the roll is let go, and how long it falls. */
export const unroll={from:timeAt(poster.at-7.2),time:.46};
const CORE=.13,THICK=.1;                                  // the bar inside the roll; the stock a little thicker than it is, so that the roll is seen
const rollAt=l=>sqrt(CORE*CORE+max(0,HIGH-l)*THICK/PI);
/** How much of it hangs, t seconds after it was let go: heavy, faster and faster. */
const hung=a=>a<=0?0:HIGH*min(1,(a/unroll.time)**1.75);
export function wanted(){
 // Measured from the middle of the Butterdome's front: along it, and out from it.
 const [X0,Z0]=ua(301,342),c0=Math.cos(ua.yaw),s0=Math.sin(ua.yaw),spot=(a,q)=>[X0+a*c0+q*s0,Z0-a*s0+q*c0],[x,z]=spot(-19.4,-1.4),g=group(scene,x,-.19,z);g.rotation.y=ua.yaw;
 const uniforms={map:{value:null},hang:{value:0},since:{value:-1},clock:{value:0},lit:{value:1}};
 const geo=new T.PlaneGeometry(WIDE,HIGH,small?10:18,small?110:200);
 const sheet=put(g,new T.Mesh(geo,new T.ShaderMaterial({uniforms,side:T.DoubleSide,
  vertexShader:`uniform float hang,since,clock;varying vec2 q;varying float slope,rolled;
  const float H=${HIGH.toFixed(4)},C=${CORE.toFixed(3)},K=${(THICK/PI).toFixed(6)};
  void main(){q=uv;float d=(1.-uv.y)*H,R=sqrt(C*C+max(0.,H-hang)*K);vec3 p=vec3(position.x,0.,0.);rolled=0.;slope=0.;
   if(d<=hang){
    // What hangs free: still trembling from the fall, then one crack that runs up from the bar and dies away.
    float u=d/H,a=max(0.,since),whip=exp(-a*2.3)*step(0.,since),run=.55*whip*sin(d*.62+a*13.)+.24*whip*sin(d*1.31-a*19.+position.x*.35)+(1.-step(0.,since))*.16*sin(d*1.7+clock*31.),
     rest=.05*sin(d*.42-clock*1.1+position.x*.2)+.03*sin(position.x*.7+clock*.8);
    p.y=-d;p.z=(run+rest)*smoothstep(0.,.16,u);
    slope=(.55*whip*.62*cos(d*.62+a*13.)+.24*whip*1.31*cos(d*1.31-a*19.+position.x*.35)+.05*.42*cos(d*.42-clock*1.1+position.x*.2))*smoothstep(0.,.16,u);
   }else{
    // And what is still wound round the bar, layer on layer.
    float s=d-hang,r=sqrt(max(C*C,R*R-s*K)),f=(R-r)*2./K;p.y=-hang-r*sin(f);p.z=R-r*cos(f);rolled=1.;slope=cos(f);
   }
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
  fragmentShader:`uniform sampler2D map;uniform float lit;varying vec2 q;varying float slope,rolled;
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*4375.5);}
  void main(){vec3 back=vec3(.50,.33,.17)*(.86+.2*h(floor(q*vec2(150.,24.))));
   vec3 c=rolled>.5?back*(.62+.42*max(0.,-slope)+.2*abs(slope)):gl_FrontFacing?texture2D(map,q).rgb:back;
   if(rolled<.5)c*=clamp(1.+slope*.85,.55,1.5);gl_FragColor=vec4(c*lit,1.);}`})),0,TOP,.34);
 sheet.frustumCulled=false;
 // First the light copy, which is quickly there, then the file itself in its place.
 const map=new T.Texture();map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;uniforms.map.value=map;
 const take=(src,next)=>{const im=new Image();im.onload=()=>{map.image=im;map.dispose();map.needsUpdate=true;next?.()};im.onerror=()=>next?.();im.src=src};
 {const c=document.createElement('canvas');c.width=6;c.height=8;const q=c.getContext('2d');q.fillStyle='#d9bb86';q.fillRect(0,0,6,8);map.image=c;map.needsUpdate=true}
 // Two masts with a bar between them, and the heavy bar inside the roll.
 const frame=new Cut(g),l=new Garland(g),X=WIDE/2+.75;
 for(const e of [-1,1]){frame.drum('#1d2746',e*X,(TOP+.9)/2,.1,.26,TOP+.9,.17);frame.drum(gold,e*X,.3,.1,.42,.5,.34);for(const y of [5.6,11.2,16.8])frame.drum(gold,e*X,y,.1,.27,.16,.27);frame.add(new T.SphereGeometry(.42,16,12),'#ffd257',e*X,TOP+1.25,.1);l.dot(e*X,TOP+1.25,.55,.3,'#ffd98a')}
 frame.drum('#8a5a2c',0,TOP+.16,.16,.2,X*2+.5,.2,0,PI/2);const m=frame.seal();m.material=lampLit(.18);l.seal(-50);
 const weight=group(g),bar=new Cut(weight);bar.drum('#8a5a2c',0,0,0,.2,WIDE+.9,.2,0,PI/2);for(const e of [-1,1])bar.add(new T.SphereGeometry(.34,14,10),'#ffd257',e*(WIDE/2+.5),0,0);bar.seal().material=lampLit(.2);
 const glow=spill(g,0,FOOT+HIGH*.5,-1.2,WIDE*2.1,HIGH*1.5,0,'#ffb45a');
 // Snow thrown up where it strikes.
 const r=createPrng(77),n=small?90:190,P=[],V=[];for(let i=0;i<n;i++){P.push((r()-.5)*(WIDE+1),.1,.6);V.push((r()-.5)*5,1.6+4.4*r(),1+4.6*r())}
 const dust=new T.BufferGeometry();dust.setAttribute('position',new T.Float32BufferAttribute(P,3));dust.setAttribute('push',new T.Float32BufferAttribute(V,3));const age={value:-1},px={value:900};
 const snowfall=put(g,new T.Points(dust,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{a:age,px},vertexShader:`attribute vec3 push;uniform float a,px;varying float p;void main(){float e=(1.-exp(-2.2*a))/2.2;vec3 q=position+push*e;q.y=max(.05,q.y-1.7*a*a);p=smoothstep(0.,.05,a)*(1.-smoothstep(.5,1.5,a));vec4 v=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*v;gl_PointSize=(.5+1.2*e)*px*projectionMatrix[1][1]/(-v.z)*.5;}`,
  fragmentShader:'varying float p;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(.74,.83,1.,(1.-smoothstep(.1,1.,d))*p*.42);}'})));snowfall.frustumCulled=false;snowfall.visible=false;
 take(new URL('../photos/prints/wanted.webp',import.meta.url).href,()=>take(new URL('../photos/wanted.png',import.meta.url).href));
 const away=[];
 const run=(t,clock)=>{
  while(away.length)away.pop().follow?.follow?.(0);                       // and the light of their lamps goes off the snow
  g.visible=t<=legs[0].end;if(!g.visible)return;
  const a=t-unroll.from,L=hung(a),R=rollAt(L),down=a-unroll.time;
  uniforms.hang.value=L;uniforms.since.value=down>=0?down:-1;uniforms.clock.value=clock;uniforms.lit.value=1.06;
  const bounce=down>0?.3*Math.exp(-down*4.5)*Math.abs(Math.sin(down*11)):0;
  weight.position.set(0,TOP-L+bounce*.4,.34+(down>0?CORE+.34*Math.exp(-down*2.3)*Math.sin(HIGH*.62+down*13):R));weight.rotation.z=down>0?.012*Math.exp(-down*3)*Math.sin(down*14):0;
  glow.material.opacity=.2*ease(0,.5,a);glow.visible=a>0;
  age.value=down;snowfall.visible=down>0&&down<1.6
 }
 /** Once everything is built: the trees, lamps and plain houses that would stand before the poster or behind it make room. */
 run.clear=()=>{for(const o of pieces){if(o.name||o.kind==='civic'||o.kind==='town'&&o.stage)continue;const a=(o.x-X0)*c0-(o.z-Z0)*s0,q=(o.x-X0)*s0+(o.z-Z0)*c0,e=min(3,o.e);if(q>-25&&q<2.4&&a+e>-28.4+.39*q&&a-e<-11+.1*q){o.up=Infinity;away.push(o)}}};
 return run
}
