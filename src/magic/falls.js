// Water and light in the air: falls that pour off a floating rim, glassy at the lip, streaked as
// they gather speed, and come apart half way down into glowing dust and mist; the shining water
// they are bound for; paper lanterns going up and fireflies over the banks.
// The sheet follows the waterfall skill (streaks along the square root of the drop), the dust
// follows the fx-firework physics (a push, air drag, a slow sink), the water sums one set of
// waves for its height, its normal and its glints. One draw call for each.
import {T,PI,put,group,scene,createPrng,small} from '../paper.js';
import {ride} from '../route.js';
import {clearOf} from '../ride.js';
const {sin,cos,sqrt,max,min,floor}=Math;
export const flow={value:0},pxl={value:900};
const add={transparent:true,depthWrite:false};
/** falls: [{x, y, z, yaw, w, drop, reach}] in the frame of `parent`; yaw is where the water leaps to. */
export function falls(parent,list,seed=7){
 const r=createPrng(seed),pos=[],uv=[],kin=[],idx=[],NU=8,NV=34;
 for(const f of list)for(const [wide,off,bow,speed,alpha,seedy] of [[1.12,-.18,.1,.72,.55,3.1],[1,0,.24,1,.95,0],[.7,.16,.34,1.4,.6,7.7]]){
  const base=pos.length/3,co=cos(f.yaw),si=sin(f.yaw);
  for(let j=0;j<=NV;j++)for(let i=0;i<=NU;i++){const v=j/NV,u=i/NU,s=(u-.5)*f.w*wide*(1+.5*v),q=off+f.reach*sqrt(v)+bow*(1-(2*u-1)**2)*(.25+.75*v);pos.push(f.x+s*co+q*si,f.y-v*f.drop,f.z-s*si+q*co);uv.push(u,v);kin.push(speed,alpha,seedy+f.x,f.w)}
  for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){const a=base+j*(NU+1)+i,b=a+1,c=a+NU+1,d=c+1;idx.push(a,c,b,b,c,d)}
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('kin',new T.Float32BufferAttribute(kin,4));g.setIndex(idx);
 const sheet=new T.Mesh(g,new T.ShaderMaterial({...add,side:T.DoubleSide,uniforms:{t:flow,on:{value:1}},vertexShader:'attribute vec4 kin;varying vec2 q;varying vec4 k;void main(){q=uv;k=kin;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform float t,on;varying vec2 q;varying vec4 k;
  float h(float n){return fract(sin(n)*43758.5453);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=h(i.x+i.y*57.),b=h(i.x+1.+i.y*57.),c=h(i.x+(i.y+1.)*57.),d=h(i.x+1.+(i.y+1.)*57.);return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
  void main(){float v=q.y,x=q.x,f=sqrt(v)*2.4,s=t*k.x,w=k.w*.55;
   float str=n2(vec2(x*9.*w+k.z,f*3.-s*2.4))*.5+n2(vec2(x*21.*w+k.z,f*7.-s*3.6))*.3+n2(vec2(x*47.*w,f*15.-s*5.2))*.2,aer=smoothstep(0.,.16,v),fray=n2(vec2(x*5.+k.z,v*6.-s*1.6));
   float edge=smoothstep(0.,.1+.22*fray*aer,x)*smoothstep(1.,.9-.22*fray*aer,x),a=edge*mix(.72,.3+.8*smoothstep(.28,.7,str),aer);
   // half way down the sheet tears, first into threads, then into nothing but light
   float gone=smoothstep(.3,.98,v);a*=smoothstep(gone*1.02-.16,gone*1.02+.1,n2(vec2(x*13.*w+k.z,v*17.-s*5.))*.62+n2(vec2(x*31.*w,v*39.-s*8.))*.38);
   vec3 c=mix(vec3(.38,.78,.95),vec3(.93,.98,1.),clamp(aer*smoothstep(.35,.85,str)*1.2+v*.35,0.,1.));c=mix(c,mix(vec3(1.,.82,.5),vec3(1.,.66,.9),n2(vec2(x*6.,v*5.-s))),smoothstep(.34,.86,v)*.85);c+=.5*exp(-pow((v-.012)/.016,2.));
   gl_FragColor=vec4(c*(1.05+.75*smoothstep(.3,.9,v)),a*k.y*on);}`}));sheet.renderOrder=4;sheet.frustumCulled=false;parent.add(sheet);
 // dust and mist, born where the sheet lets go
 const P=[],V=[],S=[],C=[],dust=['#ffe7a8','#ffd06a','#ff9fd6','#9fe8ff','#c7a6ff','#ffffff'].map(c=>new T.Color(c)),fog=new T.Color('#a9c4ff'),each=floor((small?260:560));
 for(const f of list){const n=floor(each*min(1.6,f.w/2.4)),co=cos(f.yaw),si=sin(f.yaw);for(let i=0;i<n;i++){const mist=i%11===0,v=.26+.7*sqrt(r()),s=(r()-.5)*f.w*(1+.5*v),q=f.reach*sqrt(v)+(r()-.5)*.5,c=mist?fog:dust[floor(r()*6)];
   P.push(f.x+s*co+q*si,f.y-v*f.drop,f.z-s*si+q*co);const a=r()*6.28,p=(mist?.7:1)*(.4+1.5*r());V.push(cos(a)*p+si*.8,-1.4-2.6*r(),sin(a)*p+co*.8);S.push(r()*40,(mist?4:2.6)+3*r(),mist?3.6+2.6*r():.2+.34*r()**2,mist?1:0);C.push(c.r,c.g,c.b)}}
 const d=new T.BufferGeometry();for(const [k,v,n] of [['position',P,3],['push',V,3],['life',S,4],['tint',C,3]])d.setAttribute(k,new T.Float32BufferAttribute(v,n));
 const glow=new T.Points(d,new T.ShaderMaterial({...add,blending:T.AdditiveBlending,uniforms:{t:flow,px:pxl,on:sheet.material.uniforms.on},vertexShader:`attribute vec3 push,tint;attribute vec4 life;uniform float t,px,on;varying vec3 c;varying float p,m;
  void main(){float a=mod(t+life.x,life.y),u=a/life.y,e=(1.-exp(-.9*a))/.9;vec3 q=position+push*e;q.y-=.32*(a-e);q.x+=.5*sin(t*.7+life.x*3.)*u;q.z+=.4*cos(t*.6+life.x*5.)*u;m=life.w;
   float tw=.35+.65*pow(.5+.5*sin(t*(3.+mod(life.x,4.))+life.x*9.),3.);p=on*smoothstep(0.,.12,u)*(1.-smoothstep(.55,1.,u))*mix(tw*1.5,.075,m);c=tint;vec4 v=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*v;gl_PointSize=clamp(life.z*(m>.5?1.+u:1.)*px*projectionMatrix[1][1]/(-v.z)*(m>.5?.5:1.),m>.5?8.:3.,px*.2);}`,
  fragmentShader:'varying vec3 c;varying float p,m;void main(){float d=length(gl_PointCoord-.5)*2.;float a=m>.5?exp(-d*d*3.2)*(1.-smoothstep(.8,1.,d)):(1.-smoothstep(.1,.38,d))*1.6+exp(-d*3.6)*(1.-smoothstep(.75,1.,d));gl_FragColor=vec4((c+(m>.5?0.:.25*(1.-smoothstep(0.,.3,d))))*a*p,1.);}'}));glow.frustumCulled=false;glow.renderOrder=6;parent.add(glow);
 return {set:v=>{sheet.material.uniforms.on.value=v;sheet.visible=glow.visible=v>.01}}
}
/** Shining water. rim: [[x, z], …] clockwise; rings: [[x, z, strength], …] where dust comes down. */
export function water(parent,y,rim,rings=[],{deep='#0d2a6e',lit='#3fe0ff',warm='#ff9fd6',scale=1}={}){
 const cx=rim.reduce((a,p)=>a+p[0],0)/rim.length,cz=rim.reduce((a,p)=>a+p[1],0)/rim.length,pos=[],e=[],idx=[],n=rim.length,M=5;for(let j=0;j<=M;j++)for(const [x,z] of rim){const u=j/M;pos.push(cx+(x-cx)*u,y,cz+(z-cz)*u);e.push(u)}
 for(let j=0;j<M;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n,c=a+n,d=b+n;idx.push(a,c,b,b,c,d)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('edge',new T.Float32BufferAttribute(e,1));g.setIndex(idx);const R=Array.from({length:8},(_,i)=>new T.Vector3(...(rings[i]||[0,0,0])));
 const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,side:T.DoubleSide,uniforms:{t:flow,deep:{value:new T.Color(deep)},lit:{value:new T.Color(lit)},warm:{value:new T.Color(warm)},r:{value:R},s:{value:scale},on:{value:1}},vertexShader:'attribute float edge;varying float e;varying vec3 w,l;void main(){e=edge;l=position;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
  fragmentShader:`uniform float t,s,on;uniform vec3 deep,lit,warm;uniform vec3 r[8];varying float e;varying vec3 w,l;
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
  // one set of waves: height and slope from the same sum
  vec3 wave(vec2 p){float H=0.;vec2 D=vec2(0.);for(int i=0;i<5;i++){float a=float(i)*2.1+.4,k=(.55+.42*float(i))*s,c=1./(1.6+float(i));vec2 d=vec2(cos(a),sin(a));float q=dot(p,d)*k-t*(.7+.24*float(i))+float(i)*1.7;H+=c*sin(q);D+=c*k*cos(q)*d;}return vec3(H,D);}
  void main(){vec3 a=wave(l.xz);vec3 N=normalize(vec3(-a.y*.32,1.,-a.z*.32)),V=normalize(cameraPosition-w);float F=.04+.96*pow(1.-max(dot(N,V),0.),5.);
   float shine=pow(max(0.,1.-abs(a.x*.8+n2(l.xz*.9*s-t*.25)-.5)*1.7),6.),vein=pow(max(0.,1.-abs(n2(l.xz*.55*s+N.xz*1.2+t*.12)-.5)*5.),3.);
   vec3 c=mix(deep,lit*.42,.28+.24*a.x)+lit*(.55*vein+.5*shine)+warm*.32*smoothstep(.55,.95,n2(l.xz*.22*s+vec2(t*.05,-t*.04)));
   c+=mix(vec3(.12,.2,.55),vec3(1.,.72,.42),smoothstep(.5,.9,n2(vec2(l.x*1.1*s,l.z*.12+a.x*.5))))*F*1.5;
   for(int i=0;i<8;i++){float d=length(l.xz-r[i].xy);float o=r[i].z;c+=o*(lit+vec3(.5))*(.5*exp(-d*.55)*(.6+.4*sin(d*4.2-t*4.6))+.8*exp(-d*d*.5)*n2(l.xz*2.6-t));}
   float g=h(floor(l.xz*5.*s)+floor(t*1.6));c+=vec3(1.,.95,.8)*step(.988,g)*.9;c+=vec3(.8,.95,1.)*smoothstep(.9,.985,e+.05*a.x)*.75;gl_FragColor=vec4(c,on*(1.-smoothstep(.97,1.,e+.02*a.x)));}`}));m.renderOrder=1;parent.add(m);return m
}
/** Paper lanterns going up, swaying as they climb. No writing on them. */
export function lanterns(n,[x0,x1],[z0,z1],top,seed=11){
 const r=createPrng(seed),p=[[.02,-.62],[.36,-.6],[.55,-.3],[.6,.1],[.5,.5],[.3,.66],[.02,.68]].map(([a,b])=>new T.Vector2(a,b)),g=new T.LatheGeometry(p,12),q=g.attributes.position,col=new Float32Array(q.count*3);for(let i=0;i<q.count;i++){const y=q.getY(i),k=.55+.6*Math.exp(-((y+.35)**2)*3.2),c=new T.Color().setRGB(1.6*k,.92*k,.42*k);if(Math.abs(y)>.58)c.setRGB(.32,.12,.1);col.set([c.r,c.g,c.b],i*3)}g.setAttribute('color',new T.BufferAttribute(col,3));
 const m=new T.InstancedMesh(g,new T.MeshBasicMaterial({vertexColors:true}),n),L=[],o=new T.Object3D(),tints=['#fff0d0','#ffd0d8','#ffe0a0','#e6d6ff','#ffc9a0'].map(c=>new T.Color(c));for(let i=0;i<n;i++){let x,z,g=0;do{x=x0+(x1-x0)*r();z=z0+(z1-z0)*r()}while(!clearOf(ride,x,z,1.6,70)&&g++<20);L.push({x,z,u:r(),v:.011+.012*r(),s:.8+.7*r(),a:r()*6.28});m.setColorAt(i,tints[floor(r()*5)])}m.frustumCulled=false;scene.add(m);
 return (clock,on)=>{m.visible=on>.01;if(!m.visible)return;L.forEach((l,i)=>{const u=(l.u+clock*l.v)%1,k=min(1,u*9)*min(1,(1-u)*7)*on;o.position.set(l.x+1.6*sin(clock*.23+l.a)+2*u,1+top*u,l.z+1.2*cos(clock*.19+l.a));o.rotation.set(.1*sin(clock*.8+l.a),l.a,.13*sin(clock*.66+l.a*2));o.scale.setScalar(max(.001,l.s*k));o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.instanceMatrix.needsUpdate=true}
}
/** Fireflies: one cloud of points, wandering, blinking out of step. */
export function fireflies(n,[x0,x1],[z0,z1],seed=5){
 const r=createPrng(seed),P=[],S=[];for(let i=0;i<n;i++){P.push(x0+(x1-x0)*r(),.5+5*r()**2,z0+(z1-z0)*r());S.push(r())}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('seed',new T.Float32BufferAttribute(S,1));const on={value:1};
 const m=put(scene,new T.Points(g,new T.ShaderMaterial({...add,blending:T.AdditiveBlending,uniforms:{t:flow,px:pxl,on},vertexShader:`attribute float seed;uniform float t,px,on;varying float a;void main(){vec3 p=position+vec3(sin(t*.31+seed*40.)*1.5+sin(t*.87+seed*13.)*.4,sin(t*.47+seed*17.)*.6,cos(t*.27+seed*23.)*1.5);a=(.08+pow(max(0.,sin(t*(.6+seed*.8)+seed*50.)),4.))*on;vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=max(3.,(.42+.3*seed)*px*projectionMatrix[1][1]/(-v.z));}`,fragmentShader:'varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.86,1.,.45)*(exp(-d*d*10.)*1.5+exp(-d*d*2.6)*.35)*a*(1.-smoothstep(.85,1.,d)),1.);}'})));m.frustumCulled=false;m.renderOrder=7;return v=>{on.value=v;m.visible=v>.01}
}
