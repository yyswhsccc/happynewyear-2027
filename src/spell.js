// The train takes off by itself. When the year has been written in the sky a spell gathers round it: three ribbons of light
// (gold, rose, ice) wind round the cars from the last buffer to the cowcatcher, closer and closer; the rails go up in gold
// dust from the wheels outwards (spellRails in paper.js), and it rises. On the way the ribbons fly on before it and it runs
// through their coils; stardust and a silver mist trail behind, over the roofs, until the rails grow back out of sparks
// and take the wheels again. Comet, ribbons and dust after the recipes of christmas-tree-video, the slow unequal twinkle
// after threejs-night-lights-lanterns. Everything is a function of travel time: pause, seek and replay need no memory.
import {T,PI,scene,group,put,spill,createPrng,small,spellRails,overlay,veilUniforms,BEHIND} from './paper.js';
import {flight,view,ease,legs} from './route.js';
const {sin,cos,max,min,floor,exp,pow}=Math,{charge,off,down}=flight;
const hues=['#ffc24a','#ff7fc4','#8fdcff'].map(c=>new T.Color(c));
export function spell(engine){
 // Where the middle of the train is, and which way it looks, thirty times a second.
 const HZ=30,T0=charge-1,N=Math.ceil((down+3-T0)*HZ),way=Array.from({length:N},(_,i)=>{const v=view(T0+i/HZ),yaw=v.heading+(v.flightYaw-v.heading)*v.air;return [v.x,v.lift,v.z,yaw]});
 const at=(t,k)=>{const q=max(0,min(N-1.001,(t-T0)*HZ)),i=floor(q);return way[i][k]+(way[i+1][k]-way[i][k])*(q-i)};
 /** A point on the train at time t: along it, above the rails, towards the reader. */
 const point=(t,a,y,r)=>{const w=at(t,3),c=cos(w),s=sin(w);return [at(t,0)+a*c+r*s,at(t,1)+y,at(t,2)-a*s+r*c]};
 // ---- the three ribbons: a thread laid through the air, lit only where it was laid a moment ago
 const turn=t=>t<off?-2*PI*1.05*pow((off-t)/2.3,1.35)*2.9:2*PI*(t-off)/1.5,ahead=t=>-7+14.4*ease(charge,off-.15,t),
  coil=(t,k)=>{const f=turn(t)+k*2*PI/3,wide=ease(charge,charge+.5,t)*(1-.55*ease(down-1,down+.3,t)),R=t<off?1:1+.16*sin(t*1.7+k*2);return point(t,ahead(t),2.75+3.55*R*wide*sin(f),2.85*R*wide*cos(f))};
 const P=[],Q=[],M=[],C=[],I=[],STEP=1/(small?40:64);
 for(let k=0;k<3;k++){const from=P.length/3;let n=0;for(let t=charge;t<down+.25;t+=STEP,n++){const a=coil(t,k),b=coil(t+STEP,k);for(const e of [-1,1]){P.push(...a);Q.push(b[0]-a[0],b[1]-a[1],b[2]-a[2]);M.push(t,e,k+.9*min(1,max(.12,(Math.abs(ahead(t+.05)-ahead(t-.05))*10+Math.hypot(at(t+.05,0)-at(t-.05,0),at(t+.05,1)-at(t-.05,1),at(t+.05,2)-at(t-.05,2))*10)/5.5)));C.push(...hues[k].toArray())}if(n){const j=from+n*2;I.push(j-2,j-1,j,j,j-1,j+1)}}}
 // Ribbons and dust are laid over the finished picture, in the colours they are given, and hidden by whatever is nearer: in
 // the picture itself the haze over the city would grey them.
 const u={t:{value:-9},px:{value:900},...veilUniforms},glowing={uniforms:u,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide};
 const silk=new T.BufferGeometry();for(const [n,v,m] of [['position',P,3],['run',Q,3],['meta',M,3],['tint',C,3]])silk.setAttribute(n,new T.Float32BufferAttribute(v,m));silk.setIndex(I);
 const ribbons=put(overlay,new T.Mesh(silk,new T.ShaderMaterial({...glowing,
  vertexShader:`attribute vec3 run,meta,tint;uniform float t;varying float e,p,age,seed;varying vec3 hue;
  void main(){age=t-meta.x;float L=meta.x<${off.toFixed(3)}?2.6:2.5,u=clamp(age/L,0.,1.);p=step(0.,age)*step(age,L)*pow(1.-u,1.25);p*=fract(meta.z)/.9;e=meta.y;hue=tint;seed=meta.x*9.+floor(meta.z)*3.;
   vec3 q=position+vec3(.16*sin(meta.x*5.+age*2.),-.12*age*age+.14*sin(meta.x*7.+age*3.),.16*cos(meta.x*4.+age*2.3))*age;
   vec3 eye=normalize(cameraPosition-q),side=normalize(cross(normalize(run+1e-5),eye));
   q+=side*meta.y*(.62*(1.-u)+.12);gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,
  fragmentShader:BEHIND+`uniform float t;varying float e,p,age,seed;varying vec3 hue;void main(){float d=abs(e),core=exp(-d*d*60.),veil=pow(max(0.,1.-d),2.2),flow=.72+.28*sin(seed*2.3-t*9.);
   vec3 c=(mix(hue,vec3(1.,.98,.9),.62)*core*2.6+hue*hue*1.9*veil*flow)*p*(1.+1.4*exp(-max(age,0.)*7.));gl_FragColor=vec4(pow(1.-exp(-c),vec3(.72))*behind(),1.);}`})));
 ribbons.frustumCulled=false;ribbons.renderOrder=8;
 const comets=[0,1,2].map(k=>spill(scene,0,0,0,2.1,2.1,0,['#ffe2a0','#ffb8e2','#c8efff'][k]));
 // ---- stardust: each grain is born somewhere on the train, or where a rail was, and is left behind in the air
 const r=createPrng(1997),B=[],V=[],G=[],D=[],col=new T.Color(),pick=['#ffd98a','#ffc04a','#fff2c8','#ff9fd6','#9fe0ff','#c9b0ff'],grain=(t,p,v,life,size,c,star)=>{B.push(...p);V.push(...v);G.push(t,life,size,star);col.set(c).toArray(D,D.length)},ball=k=>{const z=2*r()-1,a=r()*2*PI,s=Math.sqrt(1-z*z)*k;return [s*cos(a),z*k,s*sin(a)]},some=n=>floor(n*(small?.42:1));
 for(let i=0;i<some(620);i++){const t=charge+(off-charge)*pow(r(),.7),k=floor(r()*3);grain(t,coil(t,k),ball(.5+.9*r()),1+1.3*r(),.14+.16*r(),pick[floor(r()*6)],r()<.14?1:0)}
 for(let i=0;i<some(520);i++){const a=-6+12.4*r(),b=ball(1),k=3+6.5*r();grain(off-.05+.18*r(),point(off,a,.15+.5*r(),(r()-.5)*2.6),[b[0]*k,Math.abs(b[1])*k*.5-.8,b[2]*k],1.3+1.7*r(),.15+.22*r(),pick[floor(r()*4)],r()<.2?1:0)}
 for(let i=0;i<some(2900);i++){const t=off+(down-off)*r(),b=ball(.35+.9*r()),tail=r()<.72;grain(t,point(t,tail?-8.6+3.4*r():-5+11*r(),tail?-.4+5.8*r():.1+.5*r(),(r()-.5)*3.6),[b[0]*1.5,b[1]*1.5-.2,b[2]*1.5],2+3.2*r(),.17+.24*r(),pick[floor(r()*6)],r()<.13?1:0)}
 // The rails: gold dust that rises where they vanish, and runs out from under the wheels where they grow again.
 for(const [t0,dir] of [[off-.3,1],[down-1.35,-1]])for(let i=0;i<some(620);i++){const d=(r()-.5)*84,s=r()<.5?.75:-.75,base=point(dir>0?off-.2:down,0,0,0),w=at(dir>0?off-.2:down,3);grain(t0+Math.abs(d)/34+.12*r(),[base[0]+d*cos(w)+s*sin(w),.02,base[2]-d*sin(w)+s*cos(w)],[(r()-.5)*.7,(dir>0?1.2:.5)+1.9*r(),(r()-.5)*.9],1+1.5*r(),.12+.17*r(),pick[floor(r()*3)],r()<.08?1:0)}
 for(let i=0;i<some(420);i++){const b=ball(1),k=2+5*r();grain(down-.04+.14*r(),point(down,-6+12.4*r(),.1,(r()-.5)*2.4),[b[0]*k,Math.abs(b[1])*k*.6,b[2]*k],1+1.4*r(),.13+.2*r(),pick[floor(r()*6)],r()<.16?1:0)}
 const dustG=new T.BufferGeometry();for(const [n,v,m] of [['position',B,3],['push',V,3],['meta',G,4],['tint',D,3]])dustG.setAttribute(n,new T.Float32BufferAttribute(v,m));
 const dust=put(overlay,new T.Points(dustG,new T.ShaderMaterial({...glowing,
  vertexShader:`attribute vec3 push,tint;attribute vec4 meta;uniform float t,px;varying vec3 hue;varying float p,star;
  void main(){float a=t-meta.x,u=a/meta.y,e=(1.-exp(-1.9*max(a,0.)))/1.9,s=fract(meta.x*7.31+push.x*3.7);vec3 q=position+push*e;q.y-=.22*a*a;q+=vec3(sin(a*2.1+s*40.),sin(a*1.7+s*23.)*.6,cos(a*1.9+s*31.))*.17*a;
   float blink=.45+.55*pow(.5+.5*sin(t*(5.+6.*s)+s*50.),2.);p=a<0.||u>1.?0.:smoothstep(0.,.17,u)*pow(1.-u,1.15)*blink;star=meta.w;hue=mix(vec3(1.,.9,.66),tint*tint*1.15,smoothstep(0.,.14,u));
   vec4 v=viewMatrix*vec4(q,1.);gl_Position=p>0.?projectionMatrix*v:vec4(2.,2.,2.,1.);gl_PointSize=clamp(meta.z*(1.+star*2.2)*px*projectionMatrix[1][1]/(-v.z),2.6,px*.06);}`,
  fragmentShader:BEHIND+`varying vec3 hue;varying float p,star;void main(){vec2 q=(gl_PointCoord-.5)*2.;float d=length(q),soft=1.-smoothstep(.7,.98,d),dot1=(1.-smoothstep(.12,.42,d))*2.6+exp(-d*4.2)*1.2,
   ray=exp(-abs(q.x)*15.)*exp(-abs(q.y)*2.6)+exp(-abs(q.y)*15.)*exp(-abs(q.x)*2.6),s=ray*2.7+exp(-d*13.)*3.;vec3 c=(hue*mix(dot1,s,star)+hue*hue*exp(-d*3.)*.5)*soft*p*.86;gl_FragColor=vec4(pow(1.-exp(-c),vec3(.68))*behind(),1.);}`})));
 dust.frustumCulled=false;dust.renderOrder=9;
 // ---- the silver mist it draws behind it
 const mB=[],mV=[],mG=[];for(let i=0;i<some(150);i++){const t=off-.6+(down-off+.4)*(i+r())/some(150),b=ball(.5);mB.push(...point(t,-6.4+2*r(),.6+3.6*r(),(r()-.5)*2));mV.push(...b);mG.push(t,2.2+1.6*r(),1.9+2.2*r())}
 const fogG=new T.BufferGeometry();for(const [n,v,m] of [['position',mB,3],['push',mV,3],['meta',mG,3]])fogG.setAttribute(n,new T.Float32BufferAttribute(v,m));
 const mist=put(scene,new T.Points(fogG,new T.ShaderMaterial({...glowing,
  vertexShader:`attribute vec3 push,meta;uniform float t,px;varying float p,s;void main(){float a=t-meta.x,u=a/meta.y;s=fract(meta.x*3.7);vec3 q=position+push*a+vec3(0.,.25*a,0.);p=a<0.||u>1.?0.:sin(3.1416*pow(u,.6));vec4 v=viewMatrix*vec4(q,1.);gl_Position=p>0.?projectionMatrix*v:vec4(2.,2.,2.,1.);gl_PointSize=min(px*.34,meta.z*(.7+1.1*u)*px*projectionMatrix[1][1]/(-v.z)*.5);}`,
  fragmentShader:`varying float p,s;void main(){vec2 q=(gl_PointCoord-.5)*2.;float d=length(q),w=.75+.25*sin(atan(q.y,q.x)*3.+s*20.+d*5.);gl_FragColor=vec4(mix(vec3(.36,.62,1.),vec3(.72,.66,1.),s)*pow(max(0.,1.-d),1.8)*w*p*.24,1.);}`})));
 mist.frustumCulled=false;mist.renderOrder=5;
 // ---- light on the cars, and a ring that runs out over the bridge at the moment it lifts
 const lamp=put(engine.coach,new T.PointLight('#ffc46a',0,17),1,3.2,3.4),halo=spill(engine.coach,.3,2.9,-1.5,21,13,0,'#ffb648'),under=spill(engine.coach,.3,-.2,0,17,7,0,'#ffcf7a',true);
 const ring=put(scene,new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.ShaderMaterial({...glowing,uniforms:{a:{value:0},power:{value:0}},vertexShader:'varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;uniform float a,power;void main(){float d=length(q),w=atan(q.y,q.x),k=exp(-pow((d-.9)*30.,2.))+.16*exp(-pow((d-.78)*9.,2.))*(.6+.4*sin(w*24.+a*9.));gl_FragColor=vec4(vec3(1.,.66,.22)*k*power*1.15,1.);}'})));ring.renderOrder=5;
 return (t,v,height=900)=>{
  const on=t>charge-.1&&t<down+3.4;for(const m of [ribbons,dust,mist])m.visible=on;
  u.t.value=t;u.px.value=height;
  // The rails.
  const g=spellRails.gone.value,b=spellRails.back.value;
  if(t<off-.32||t>down+1.6)g.z=-1;else{const s=t-off+.32;g.set(at(off-.2,0),at(off-.2,2),s>3.2?1e5:34*s+3*s*s);const q=t-down+1.4;b.set(at(down,0),at(down,2),q<=0?-9:34*q)}
  for(const [k,c] of comets.entries()){const q=t>charge&&t<down+.2;c.visible=q;if(q){c.position.set(...coil(t,k));c.material.opacity=.95*ease(charge,charge+.3,t)*(1-ease(down-.1,down+.2,t));c.scale.setScalar(1.7+.5*sin(t*23+k*2))}}
  const a=t-off,air=ease(off-2,off,t)-ease(down-.2,down+1.1,t),beat=.9+.07*sin(t*9.1)+.05*sin(t*23.7+1.3);
  lamp.intensity=(26*air+60*(a>0?exp(-a*2.2):0)*(a>-.1?1:0))*beat;halo.visible=under.visible=air>.01;halo.material.opacity=(.2*air+.5*(a>-.25?exp(-Math.abs(a)*2.6):0))*beat;under.material.opacity=.42*air*beat;
  const late=t-down,h=a>0&&a<1.5?a/1.5:late>0&&late<1.1?late/1.1:-1;ring.visible=h>=0;
  if(h>=0){const when=late>0?down:off,R=(late>0?17:34)*(1-pow(1-h,2.4))+1.5;ring.position.set(at(when,0),.16,at(when,2));ring.scale.set(R*2,1,R*2);ring.material.uniforms.a.value=h;ring.material.uniforms.power.value=pow(1-h,1.5)}
 }
}
