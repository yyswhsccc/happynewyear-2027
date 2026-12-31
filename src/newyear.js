// New Year at the last station. The display is the fx-firework recipe itself (Open Design,
// html-ppt fx pack, Apache-2.0, see credits.html): the same rockets, bursts, drag, gravity and
// fading trails, drawn on a sheet of sky behind the roofs, many at a time. In the middle the
// sparks write the greeting in the hand of the opening line. When the last one is out, the
// embers gather once more into the same words (hero-particle-text-formation, ultraui) and stay.
import {T,PI,put,overlay,veilUniforms,BEHIND,camera,stage,createPrng,small} from './paper.js';
import {glare} from './firework.js';
import {lastX,ease} from './route.js';
const {sin,cos,min,max,abs,exp,round,floor}=Math,words='Welcome to 2027!';
const W=1360,H=672,WIDE=124,TALL=WIDE*H/W,FAR=-100,SKY=39,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pal=['#7c5cff','#22d3ee','#22c55e','#f59e0b','#ef4444','#ffd76a','#ff5fa2'];
// Middle of the picture, a little in front of the train; how wide the words run there.
const MID=[16.4,5],WORDS=39.6,W2=1360,H2=300;
const WRITE=5.2,FALL=10.5,ENDS=15,GATHER=14.5;
/** Every pixel that is ink, on a grid of the given step: [x, y] in pixels from the middle. */
function inked(size,step){
 const c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true}),font=size+'px Berkshire';g.font=font;const w=c.width=Math.ceil(g.measureText(words).width)+40,h=c.height=round(size*1.5);
 g.font=font;g.fillStyle='#fff';g.textBaseline='middle';g.fillText(words,20,h/2);const d=g.getImageData(0,0,w,h).data,q=[];
 for(let y=0,row=0;y<h;y+=step*.87,row++)for(let x=(row%2)*step/2;x<w;x+=step)if(d[(floor(y)*w+floor(x))*4+3]>110)q.push([x-w/2,y-h/2]);return {q,w,h}
}
// When each rocket goes up: [seconds, where across the sky, size, how high]. Volleys of three and four
// at first, a few at the edges while the words stand, then everything at once.
const plan=(()=>{const r=createPrng(88),q=[],go=(at,x,size,up=r())=>q.push([at,x,size,up]);
 [[.05,[.5]],[.5,[.3,.7]],[.95,[.14,.86]],[1.3,[.42,.6]],[1.65,[.22,.5,.78]],[2,[.08,.36,.92]],[2.35,[.64,.28,.5]],[2.7,[.16,.84,.44]],[3.05,[.56,.34,.7]],[3.4,[.1,.5,.9]],[3.7,[.24,.76]]].forEach(([at,l],k)=>l.forEach((x,i)=>go(at+i*.07,x,1.05+.06*k*r()+.3*r())));
 for(let k=0;k<9;k++)go(5.7+k*.5,k%2?.95-.05*r():.05+.05*r(),.7+.12*r(),.15+.3*r());
 for(let k=0;k<30;k++)go(10.3+2.5*(k/30)**.85,[.5,.2,.8,.35,.65,.08,.92][k%7]+.05*(r()-.5),1.15+.5*r()+(k===29?.5:0));return q})();
const dot=(col,R)=>{const d=document.createElement('canvas');d.width=d.height=8;const q=d.getContext('2d');q.fillStyle=col;q.beginPath();q.arc(4,4,R,0,PI*2);q.fill();return d};
/** The sheet a display is drawn on, laid over the finished picture: bright as drawn, hidden by what stands in front. */
const sheetOf=(map,w,h,x,y,z,order,deep)=>{const m=put(overlay,new T.Mesh(new T.PlaneGeometry(w,h),new T.ShaderMaterial({uniforms:{map:{value:map},...veilUniforms},transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending,vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:BEHIND+'uniform sampler2D map;varying vec2 q;void main(){vec3 c=max(texture2D(map,q).rgb-.02,0.)/.98;vec2 e=smoothstep(vec2(0.),vec2(.04),q)*smoothstep(vec2(0.),vec2(.04),1.-q);gl_FragColor=vec4(min(vec3(1.),c*'+(deep?'1.32+c*c*.35':'1.04')+')*e.x*e.y'+(deep?'*behind()':'')+',1.);}'})),x,y,z);m.renderOrder=order;m.visible=false;return m};
const canvasMap=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const map=new T.CanvasTexture(c);map.colorSpace=T.NoColorSpace;map.generateMipmaps=false;map.minFilter=T.LinearFilter;return [c.getContext('2d'),map]};
/**
 * A whole display of the recipe's fireworks. plan: [[seconds, where across, size, how high]], place: middle
 * of the sheet and its width. Returns run(t) on the display's own clock.
 */
export function display(plan,{x,y,z,wide,seed=2027,order=5,over=4}){
 const [g,map]=canvasMap(W,H),tall=wide*H/W,sheet=sheetOf(map,wide,tall,x,y,z,order,true),tones=pal.map(q=>new T.Color(q));
 // Rockets of the recipe: up from below the edge, burst at a chosen height or where they stop.
 const shots=plan.map(([at,u,size,up],i)=>{const r=createPrng(seed+i*131),tgt=H*(.27+.25*(1-up)),vy=-Math.sqrt(520*(H+10-tgt))*(1.01+.05*r()),vx=(r()-.5)*60,y0=H+10;let Y=y0,v=vy,X=u*W,n=0;while(Y>tgt&&v<0&&n<200){X+=vx/60;Y+=v/60;v+=260/60;n++}const k=floor(r()*pal.length);return {go:at,at:at+n/60,x0:u*W,vx,vy,x:X,y:Y,steps:n,size,k,c:pal[k],i}});
 const beads=new Map(pal.map(q=>[q,dot(q,2.7)])),last=max(...shots.map(s=>s.at))+2.2;let sparks=[],step=-1;
 const disc=(X,Y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(X,Y,r,0,PI*2);g.fill()};
 function advance(n){ // one sixtieth of a second, as the recipe draws it
  g.globalAlpha=1;g.fillStyle='rgba(0,0,0,0.18)';g.fillRect(0,0,W,H);
  for(const s of shots){const a=n-round(s.go*60);if(a>=0&&a<s.steps){const u=a/60;disc(s.x0+s.vx*u,H+10+s.vy*u+130*u*u,2.8,s.c)}
   else if(a===s.steps){const r=createPrng(9000+seed+s.i*77),many=round(70*(small?1:1.7)*s.size);for(let i=0;i<many;i++){const b=r()*PI*2,v=(60+180*r())*s.size;sparks.push({x:s.x,y:s.y,vx:cos(b)*v,vy:sin(b)*v,life:1,c:s.c})}}}
  sparks=sparks.filter(p=>p.life>0);
  for(const p of sparks){p.vy+=90/60;p.vx*=.98;p.vy*=.98;p.x+=p.vx/60;p.y+=p.vy/60;p.life-=.012;g.globalAlpha=min(1,max(0,p.life*1.35));g.drawImage(beads.get(p.c),p.x-4,p.y-4)}
  g.globalAlpha=1
 }
 return Object.assign(t=>{
  const live=!calm&&t>0&&t<last;sheet.visible=live;if(!live){step=-1;return 0}
  const want=floor(t*60);if(want!==step){if(want<step||want-step>40||step<0){g.globalAlpha=1;g.fillStyle='#000';g.fillRect(0,0,W,H);sparks=[];step=max(-1,want-260)}while(step<want)advance(++step);map.needsUpdate=true}
  // Each burst also throws its light on the water and into the air.
  let lit=0,j=0;const spots=glare.spots.value;while(j<10&&spots[j].w>=.004)j++;for(const s of shots){const a=t-s.at;if(a>0&&a<2.5){const q=exp(-a*2.2)*s.size;lit+=q*.4;if(q>.08&&j<10){spots[j].set(x+(s.x/W-.5)*wide,y+(.5-s.y/H)*tall,z,q*over);const c=tones[s.k];glare.tint.value[j].set(c.r,c.g,c.b);j++}}}
  return min(1.5,lit)
 },{shots,last,at:s=>x+(s.x/W-.5)*wide})
}
export function newYear(){
 const sky=display(plan,{x:lastX,y:SKY,z:FAR,wide:WIDE});
 const type=inked(150,small?7.4:6.2),k=1240/type.w,centres=[.12,.31,.5,.69,.88].map(u=>[(u-.5)*1240+W2/2,H2/2]),wr=createPrng(77);
 const ink=type.q.map(([x,y])=>{const X=W2/2+x*k,Y=H2/2+y*k,o=centres.reduce((a,b)=>abs(b[0]-X)<abs(a[0]-X)?b:a);return {X,Y,o,late:(X/W)*.9+wr()*.12,s:wr(),c:wr()<.62?0:wr()<.6?1:2,vx:(wr()-.5)*70,vy:-20-60*wr()}});
 const dots=['#ffda88','#ffda88','#ffe6ac'].map(q=>dot(q,3));let step=-1;
 const [g2,map2]=canvasMap(W2,H2),page=sheetOf(map2,WORDS*W2/1240,WORDS*H2/1240,lastX,MID[0],MID[1],23,false);
 function write(n,last=true){
  const now=n/60;g2.globalAlpha=1;g2.fillStyle='rgba(0,0,0,0.18)';g2.fillRect(0,0,W2,H2);
  for(const [x,y] of centres){const u=now-(WRITE-.6);if(u>0&&u<.6){g2.fillStyle='#ffe9b0';g2.beginPath();g2.arc(x,H2+10-(H2+10-y)*(1-(1-u/.6)**1.8),3,0,PI*2);g2.fill()}}
  const a=now-WRITE;if(last&&a>0&&now<FALL+3)for(const p of ink){const go=1-exp(-3.3*max(0,a-p.late*.55)),f=now-FALL-p.late;let x=p.o[0]+(p.X-p.o[0])*go,y=p.o[1]+(p.Y-p.o[1])*go,q=a<p.late*.55?0:.7+.3*sin(now*(5+4*p.s)+p.s*40);if(f>0){const e=(1-exp(-1.212*f))/1.212;x+=p.vx*e;y+=p.vy*e+74*(f-e);q*=max(0,1-f*.72)}if(q>.01){g2.globalAlpha=min(1,q);g2.drawImage(dots[p.c],x-4,y-4)}}
  g2.globalAlpha=1
 }
 // The words that stay: the pale gold of the opening line, in the very middle, in front of the station. A dusk behind the
 // letters holds the bright façade back, a glow round them breathes, the grains themselves are gold.
 const big=inked(200,small?3.2:2.3),n=big.q.length,s=WORDS/big.w,pos=new Float32Array(n*3),out=new Float32Array(n*3),rnd=new Float32Array(n),tint=new Float32Array(n*3),r=createPrng(4242),col=new T.Color('#ffda88');
 big.q.forEach(([x,y],i)=>{pos.set([x*s,-y*s,0],i*3);const th=r()*PI*2,ph=Math.acos(2*r()-1),R=30*Math.cbrt(r());out.set([R*sin(ph)*cos(th),R*.74*sin(ph)*sin(th),R*.35*cos(ph)],i*3);rnd[i]=r();col.toArray(tint,i*3)});
 const geo=new T.BufferGeometry();for(const [name,v,m] of [['position',pos,3],['aTarget',pos,3],['aScatter',out,3],['aRandom',rnd,1],['tint',tint,3]])geo.setAttribute(name,new T.BufferAttribute(v,m));
 const front={transparent:true,depthWrite:false,depthTest:false},mat=new T.ShaderMaterial({...front,uniforms:{uProgress:{value:0},uTime:{value:0},uSize:{value:small?.125:.092},px:{value:900},on:{value:0},uMouse:{value:new T.Vector3(1e4,0,0)}},vertexShader:`attribute vec3 aTarget,aScatter,tint;attribute float aRandom;uniform float uProgress,uTime,uSize,px;uniform vec3 uMouse;varying float vA;varying vec3 c;
  vec3 drift(float t,float seed){float s=seed*6.2832;return vec3(sin(t*.5+s)*.02,cos(t*.3+s*1.3)*.015,sin(t*.4+s*.7)*.01)*9.;}
  void main(){float p=clamp(uProgress*1.3-aRandom*.3,0.,1.);p=p*p*(3.-2.*p);vec3 a=aScatter+drift(uTime,aRandom)*4.*(1.-p),b=aTarget+drift(uTime,aRandom)*.15*p,q=mix(a,b,p);float w=sin(p*3.1416),h=aRandom*6.2832+q.y*.25+uTime*.3;q+=vec3(cos(h),sin(h*1.3),sin(h))*w*2.;
   vec2 d=q.xy-uMouse.xy;float l=length(d);q.xy+=d/max(l,.01)*1.9*exp(-l*l*.16)*p;float glint=pow(max(0.,sin(uTime*(.7+1.6*aRandom)+aRandom*60.-b.x*.22)),60.);c=tint+vec3(0.,.12,.3)*glint*p;vA=mix(.8,1.,p);vec4 v=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*v;gl_PointSize=max(2.,uSize*(1.+.25*glint)*px*projectionMatrix[1][1]/(-v.z));}`,
  fragmentShader:'uniform float on;varying float vA;varying vec3 c;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(pow(c,vec3(.4545)),smoothstep(.5,.4,d)*vA*on);}'});
 // The same line of writing, out of focus: wide and dark for the dusk, narrow and warm for the light.
 const soft=(blur,times,wide)=>{const c=document.createElement('canvas'),g=c.getContext('2d'),K=.5,m=130;c.width=round((big.w+m*2)*K);c.height=round((300+m*2)*K);g.font=200*K+'px Berkshire';g.textBaseline='middle';g.textAlign='center';g.shadowColor='#fff';g.shadowBlur=blur;g.shadowOffsetX=5000;g.lineJoin='round';g.lineWidth=wide;for(let i=0;i<times;i++){g.strokeText(words,c.width/2-5000,c.height/2);g.fillText(words,c.width/2-5000,c.height/2)}const t=new T.CanvasTexture(c);t.colorSpace=T.NoColorSpace;return [t,(big.w+m*2)*s,(300+m*2)*s]};
 const veil=([map,w,h],colour,add,order,gain)=>{const m=put(overlay,new T.Mesh(new T.PlaneGeometry(w,h),new T.ShaderMaterial({...front,blending:add?T.AdditiveBlending:T.NormalBlending,uniforms:{map:{value:map},c:{value:new T.Color(colour)},a:{value:0},gain:{value:gain}},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D map;uniform vec3 c;uniform float a,gain;varying vec2 q;void main(){float k=texture2D(map,q).a;gl_FragColor=vec4(pow(c,vec3(.4545))*gain,k*a);}'})),lastX,MID[0],MID[1]);m.renderOrder=order;m.visible=false;return m};
 const dusk=veil(soft(46,4,30),'#070b2c',false,20,1),aura=veil(soft(30,2,10),'#ffae38',true,21,1),rim=veil(soft(9,2,3),'#ffda88',true,22,1);
 // Once the grains have settled the line closes to clean edges; under the pointer it opens into grains again.
 const crisp=(()=>{const c=document.createElement('canvas'),g=c.getContext('2d'),K=1.25,m=130;c.width=round((big.w+m*2)*K);c.height=round((300+m*2)*K);g.font=200*K+'px Berkshire';g.textBaseline='middle';g.textAlign='center';g.fillStyle='#fff';g.fillText(words,c.width/2,c.height/2);const t=new T.CanvasTexture(c);t.colorSpace=T.NoColorSpace;t.anisotropy=8;return [t,(big.w+m*2)*s,(300+m*2)*s]})(),solid=veil(crisp,'#ffda88',false,25,1);let open=0;
 const text=put(overlay,new T.Points(geo,mat),lastX,MID[0],MID[1]);text.frustumCulled=false;text.renderOrder=24;text.visible=false;
 const ray=new T.Vector3();stage.addEventListener('pointermove',e=>{if(!text.visible)return;const b=stage.getBoundingClientRect();ray.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2,.5).unproject(camera).sub(camera.position);const m=(text.position.z-camera.position.z)/ray.z;mat.uniforms.uMouse.value.copy(camera.position).addScaledVector(ray,m).sub(text.position)});stage.addEventListener('pointerleave',()=>mat.uniforms.uMouse.value.set(1e4,0,0));
 const power3=u=>u<.5?4*u**3:1-(-2*u+2)**3/2,shells=[...sky.shots.filter((v,i)=>i<8||i%3===0||i===sky.shots.length-1).map(v=>({at:v.at,x:sky.at(v),size:9*v.size,kind:'peony'})),{at:WRITE,x:lastX,size:14,kind:'text'}].sort((a,b)=>a.at-b.at);
 return Object.assign((t,height=900)=>{
  const live=!calm&&t>0&&t<ENDS+.6,shine=sky(t);page.visible=live&&t>WRITE-.7&&t<FALL+3;
  if(page.visible){const want=floor(t*60);if(want!==step){if(want<step||want-step>40||step<0){g2.globalAlpha=1;g2.fillStyle='#000';g2.fillRect(0,0,W2,H2);step=max(-1,want-40)}while(step<want){step++;write(step,step===want)}map2.needsUpdate=true}}else step=-1;
  const go=calm?(t>0?1:0):t-GATHER;text.visible=calm?t>0:go>-1;if(text.visible){mat.uniforms.uTime.value=calm?0:t;mat.uniforms.px.value=height;mat.uniforms.on.value=calm?1:ease(-1,.4,go);mat.uniforms.uProgress.value=calm?1:power3(min(1,max(0,(go-.3)/2.6)))}
  const first=ease(WRITE-.1,WRITE+.9,t)*(1-ease(FALL+.2,FALL+1.6,t)),last=calm?(t>0?1:0):ease(.9,3,go);dusk.material.uniforms.a.value=max(live?first*.72:0,last*.9);aura.material.uniforms.a.value=max(live?first*.3:0,last*(.46+.1*sin(t*1.7)));rim.material.uniforms.a.value=last*(.2+.06*sin(t*1.7+.6));const at=mat.uniforms.uMouse.value,over=abs(at.x)<WORDS*.55&&abs(at.y)<4.2?1:0;open+=(over-open)*.12;solid.material.uniforms.a.value=(calm?(t>0?1:0):ease(3,3.9,go))*(1-open);mat.uniforms.uSize.value=(small?.125:.092)*(1-.42*solid.material.uniforms.a.value);
  for(const m of [dusk,aura,rim,solid])m.visible=m.material.uniforms.a.value>.004;
  return live?shine:0
 },{shells,last:GATHER+3.4})
}
