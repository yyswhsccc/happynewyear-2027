// New Year at the last station. The display is the fx-firework recipe itself (Open Design,
// html-ppt fx pack, Apache-2.0, see credits.html): the same rockets, bursts, drag, gravity and
// fading trails, drawn on a sheet of sky behind the roofs, many at a time. It is short: the big one was
// over the river. The last five shells carry the greeting: their own sparks fly apart, hang for a moment
// and gather into the words (hero-particle-text-formation, ultraui), which stay. Written once, and only here.
import {T,PI,put,overlay,veilUniforms,BEHIND,camera,stage,renderer,createPrng,small,picture} from './paper.js';
import {glare} from './firework.js';
import {lastX,ease,view,end} from './route.js';
const {sin,cos,min,max,abs,exp,round,floor}=Math,words='Welcome to 2027!';
const W0=1360,H=672,WIDE=124,FAR=-100,SKY=39,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pal=['#7c5cff','#22d3ee','#22c55e','#f59e0b','#ef4444','#ffd76a','#ff5fa2'];
// Middle of the picture, a little in front of the train; how wide the words run there.
const MID=[16.4,5],WORDS=39.6;
const LETTERS=[.1,.3,.5,.7,.9],ENDS=7;                 // the five shells that hold the words, by where they stand in the line
/** Every pixel that is ink, on a grid of the given step: [x, y] in pixels from the middle. */
function inked(size,step){
 const c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true}),font=size+'px Berkshire';g.font=font;const w=c.width=Math.ceil(g.measureText(words).width)+40,h=c.height=round(size*1.5);
 g.font=font;g.fillStyle='#fff';g.textBaseline='middle';g.fillText(words,20,h/2);const d=g.getImageData(0,0,w,h).data,q=[];
 for(let y=0,row=0;y<h;y+=step*.87,row++)for(let x=(row%2)*step/2;x<w;x+=step)if(d[(floor(y)*w+floor(x))*4+3]>110)q.push([x-w/2,y-h/2]);return {q,w,h}
}
// When each rocket goes up: [seconds, where across the sky, size, how high]. A few volleys, then the five with
// the greeting in them, one after the other from the middle outwards, and some at the edges to frame it.
const plan=(()=>{const r=createPrng(88),q=[],go=(at,x,size,up=r(),hue)=>q.push([at,x,size,up,hue]);
 [[.05,[.5]],[.4,[.28,.72]],[.75,[.12,.88]],[1.05,[.4,.62]],[1.35,[.2,.8]],[1.6,[.06,.94]]].forEach(([at,l])=>l.forEach((x,i)=>go(at+i*.07,x,1.05+.3*r())));
 LETTERS.forEach((u,i)=>go(1.95+.17*abs(i-2)+(i>2?.06:0),.5+(u-.5)*.86,1.5,.02+.34*(i%2),[6,3,2,1,0][i]));
 for(let k=0;k<6;k++)go(2.9+k*.27,k%2?.99-.05*r():.01+.05*r(),.75+.15*r(),.2+.4*r());return q})();
/** How much wider than the 4:3 picture this window is: the sky is filled to its edges. */
export const span=max(1,min(1.8,picture.aspect/(4/3))),spread=(u,k)=>.5+(u-.5)*(1+(span-1)*k);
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
 const tall=wide*H/W0,W=round(W0*span),side=(W-W0)/2,[g,map]=canvasMap(W,H);wide*=span;const sheet=sheetOf(map,wide,tall,x,y,z,order,true),tones=pal.map(q=>new T.Color(q));
 // Rockets of the recipe: up from below the edge, burst at a chosen height or where they stop.
 const shots=plan.map(([at,u,size,up,hue],i)=>{const r=createPrng(seed+i*131),tgt=H*(.27+.25*(1-up)),vy=-Math.sqrt(520*(H+10-tgt))*(1.01+.05*r()),vx=(r()-.5)*60,y0=H+10;let Y=y0,v=vy,X=side+u*W0,n=0;while(Y>tgt&&v<0&&n<200){X+=vx/60;Y+=v/60;v+=260/60;n++}const any=floor(r()*pal.length),k=hue??any;return {go:at,at:at+n/60,x0:side+u*W0,vx,vy,x:X,y:Y,steps:n,size,k,c:pal[k],i}});
 const beads=new Map(pal.map(q=>[q,dot(q,2.7)])),last=max(...shots.map(s=>s.at))+2.2;let sparks=[],step=-1;
 const disc=(X,Y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(X,Y,r,0,PI*2);g.fill()};
 function advance(n,drawn=true){ // one sixtieth of a second, as the recipe draws it
  if(drawn){g.globalAlpha=1;g.fillStyle='rgba(0,0,0,0.18)';g.fillRect(0,0,W,H)}
  for(const s of shots){const a=n-round(s.go*60);if(a>=0&&a<s.steps){const u=a/60;if(drawn)disc(s.x0+s.vx*u,H+10+s.vy*u+130*u*u,2.8,s.c)}
   else if(a===s.steps){const r=createPrng(9000+seed+s.i*77),many=round(70*(small?1:1.7)*s.size);for(let i=0;i<many;i++){const b=r()*PI*2,v=(60+180*r())*s.size;sparks.push({x:s.x,y:s.y,vx:cos(b)*v,vy:sin(b)*v,life:1,c:s.c})}}}
  sparks=sparks.filter(p=>p.life>0);
  for(const p of sparks){p.vy+=90/60;p.vx*=.98;p.vy*=.98;p.x+=p.vx/60;p.y+=p.vy/60;p.life-=.012;if(!drawn)continue;g.globalAlpha=min(1,max(0,p.life*1.35));g.drawImage(beads.get(p.c),p.x-4,p.y-4)}
  g.globalAlpha=1
 }
 return Object.assign(t=>{
  const live=!calm&&t>0&&t<last;sheet.visible=live;if(!live){step=-1;return 0}
  const want=floor(t*60);if(want!==step){if(want<step||want-step>40||step<0){g.globalAlpha=1;g.fillStyle='#000';g.fillRect(0,0,W,H);sparks=[];step=max(-1,want-260)}while(step<want)advance(++step,want-step<34);map.needsUpdate=true}
  // Each burst also throws its light on the water and into the air.
  let lit=0,j=0;const spots=glare.spots.value;while(j<10&&spots[j].w>=.004)j++;for(const s of shots){const a=t-s.at;if(a>0&&a<2.5){const q=exp(-a*2.2)*s.size;lit+=q*.4;if(q>.08&&j<10){spots[j].set(x+(s.x/W-.5)*wide,y+(.5-s.y/H)*tall,z,q*over);const c=tones[s.k];glare.tint.value[j].set(c.r,c.g,c.b);j++}}}
  return min(1.5,lit)
 },{shots,last,at:s=>x+(s.x/W-.5)*wide,spot:s=>[x+(s.x/W-.5)*wide,y+(.5-s.y/H)*tall,z]})
}
export function newYear(){
 // Wider windows: the same rockets, further apart, and a few more in the room that is left on either side.
 const near=plan.map(([at,u,...o])=>[at,spread(u,.6),...o]),q=createPrng(515),far=plan.filter(()=>q()<(span-1)*.5).map(([at,u,size],i)=>[at+.12+.2*q(),i%2?1+(span-1)*.42*q():-(span-1)*.42*q(),size*.95,q()]);
 const sky=display([...near,...far],{x:lastX,y:SKY,z:FAR,wide:WIDE});
 // The words that stay: the pale gold of the opening line, in the very middle, in front of the station. A dusk behind the
 // letters holds the bright façade back, a glow round them breathes, the grains themselves are gold.
 const shells5=sky.shots.slice(plan.length-6-LETTERS.length,plan.length-6),lens=view(end).pos,born=shells5.map(q=>{
  // Where the burst in the far sky is seen, on the sheet of air the words hang in.
  const p=sky.spot(q),k=(MID[1]-lens[2])/(p[2]-lens[2]);return [lens[0]+(p[0]-lens[0])*k-lastX,lens[1]+(p[1]-lens[1])*k-MID[0],0]});
 const BURST=min(...shells5.map(q=>q.at)),FORMED=max(...shells5.map(q=>q.at))+3;
 const RAYS=[small?54:76,small?26:34],big=inked(200,small?3.2:2.3),n=big.q.length,bright=new Float32Array(n),s=WORDS/big.w,pos=new Float32Array(n*3),from=new Float32Array(n*3),fly=new Float32Array(n*3),rnd=new Float32Array(n),when=new Float32Array(n),tint=new Float32Array(n*3),r=createPrng(4242),col=new T.Color();
 big.q.forEach(([x,y],i)=>{const g=LETTERS.reduce((a,u,k)=>abs((u-.5)*big.w-x)<abs((LETTERS[a]-.5)*big.w-x)?k:a,0),
  // Not a cloud: a shell throws its sparks out in rays, two rings of them, thick at the tip and thin behind.
  many=RAYS[i%7<5?0:1],ray=floor(r()*many),h=1-2*(ray+.5)/many,e=Math.sqrt(1-h*h),a=ray*2.39996+g,back=r()**1.7,R=(i%7<5?9.2:4.6)*(1-.34*back)*(.94+.12*((ray*7919%13)/13));bright[i]=1-back;
  pos.set([x*s,-y*s,0],i*3);from.set(born[g],i*3);fly.set([R*e*cos(a),R*h,R*e*sin(a)*.5],i*3);rnd[i]=r();when[i]=shells5[g].at;col.set(shells5[g].c).toArray(tint,i*3)});
 // Every spark is drawn a few times, each time a moment earlier: that is its tail.
 const TAIL=small?2:4,geo=new T.InstancedBufferGeometry();for(const [name,v,m] of [['position',pos,3],['aFrom',from,3],['aFly',fly,3],['aRandom',rnd,1],['aWhen',when,1],['aBright',bright,1],['tint',tint,3]])geo.setAttribute(name,new T.BufferAttribute(v,m));
 geo.setAttribute('lag',new T.InstancedBufferAttribute(Float32Array.from({length:TAIL},(_,i)=>TAIL-1-i),1));geo.instanceCount=TAIL;
 const front={transparent:true,depthWrite:false,depthTest:false},mat=new T.ShaderMaterial({...front,uniforms:{uTime:{value:0},uSize:{value:small?.125:.092},px:{value:900},still:{value:calm?1:0},uMouse:{value:new T.Vector3(1e4,0,0)}},vertexShader:`attribute vec3 aFrom,aFly,tint;attribute float aRandom,aWhen,aBright,lag;uniform float uTime,uSize,px,still;uniform vec3 uMouse;varying float vA,solid;varying vec3 c;
  vec3 drift(float t,float seed){float s=seed*6.2832;return vec3(sin(t*.5+s)*.02,cos(t*.3+s*1.3)*.015,sin(t*.4+s*.7)*.01)*1.35;}
  void main(){float t=uTime-aWhen-lag*.02,u=max(t,0.);
   // Out of the shell against the air, a little down, then home: slow to turn, quick on the way, soft at the end.
   float g=clamp((u-.62-.5*aRandom)/1.7,0.,1.);g=mix(g,1.,still);float p=g<.5?4.*g*g*g:1.-pow(-2.*g+2.,3.)*.5;
   vec3 a=aFrom+aFly*(1.-exp(-3.4*u))+vec3(0.,-1.5*u*u/(1.+.6*u),0.),b=position+drift(uTime,aRandom)*p,q=mix(a,b,p);
   float w=sin(p*3.1416),h=aRandom*6.2832+q.y*.25;q+=vec3(cos(h),sin(h*1.3),sin(h))*w*1.1;
   vec2 d=q.xy-uMouse.xy;float l=length(d);q.xy+=d/max(l,.01)*1.9*exp(-l*l*.16)*p;
   float flash=exp(-u*3.2)*(1.-still),glint=pow(max(0.,sin(uTime*(.7+1.6*aRandom)+aRandom*60.-b.x*.22)),60.)*p,spark=.75+.25*sin(uTime*(17.+9.*aRandom)+aRandom*90.);
   vec3 gold=vec3(1.,.7011,.2462);c=mix(mix(tint*tint*1.1+tint*.3,vec3(1.,.96,.84),max(flash*.8,.3*aBright*aBright)),gold,smoothstep(.12,.8,p))*mix(spark*(.5+.5*aBright),1.,p)+vec3(0.,.12,.3)*glint;solid=smoothstep(.35,.95,p);
   vA=(t<=0.&&still<.5)?0.:mix(.9-.24*lag,lag<.5?1.:0.,smoothstep(.55,.95,p));
   vec4 v=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*v;gl_PointSize=max(2.,uSize*(1.+.25*glint+1.3*flash+.5*(1.-p)*(1.-.1*lag))*px*projectionMatrix[1][1]/(-v.z));}`,
  // In the air the sparks add their light to the night; as letters they are gold leaf that covers what is behind.
  fragmentShader:'varying float vA,solid;varying vec3 c;void main(){float d=length(gl_PointCoord-.5);if(d>.5||vA<.01)discard;float a=smoothstep(.5,.34,d)*vA;gl_FragColor=vec4(pow(max(c,0.),vec3(.4545))*a*mix(.21,1.,solid),a*solid);}',blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor});
 // The same line of writing, out of focus: wide and dark for the dusk, narrow and warm for the light.
 const soft=(blur,times,wide)=>{const c=document.createElement('canvas'),g=c.getContext('2d'),K=.5,m=130;c.width=round((big.w+m*2)*K);c.height=round((300+m*2)*K);g.font=200*K+'px Berkshire';g.textBaseline='middle';g.textAlign='center';g.shadowColor='#fff';g.shadowBlur=blur;g.shadowOffsetX=5000;g.lineJoin='round';g.lineWidth=wide;for(let i=0;i<times;i++){g.strokeText(words,c.width/2-5000,c.height/2);g.fillText(words,c.width/2-5000,c.height/2)}const t=new T.CanvasTexture(c);t.colorSpace=T.NoColorSpace;return [t,(big.w+m*2)*s,(300+m*2)*s]};
 const veil=([map,w,h],colour,add,order,gain)=>{const m=put(overlay,new T.Mesh(new T.PlaneGeometry(w,h),new T.ShaderMaterial({...front,blending:add?T.AdditiveBlending:T.NormalBlending,uniforms:{map:{value:map},c:{value:new T.Color(colour)},a:{value:0},gain:{value:gain}},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D map;uniform vec3 c;uniform float a,gain;varying vec2 q;void main(){float k=texture2D(map,q).a;gl_FragColor=vec4(pow(c,vec3(.4545))*gain,k*a);}'})),lastX,MID[0],MID[1]);m.renderOrder=order;m.visible=false;return m};
 const dusk=veil(soft(46,4,30),'#070b2c',false,20,1),aura=veil(soft(30,2,10),'#ffae38',true,21,1),rim=veil(soft(9,2,3),'#ffda88',true,22,1);
 // Once the grains have settled the line closes to clean edges; under the pointer it opens into grains again.
 const crisp=(()=>{const c=document.createElement('canvas'),g=c.getContext('2d'),K=1.25,m=130;c.width=round((big.w+m*2)*K);c.height=round((300+m*2)*K);g.font=200*K+'px Berkshire';g.textBaseline='middle';g.textAlign='center';g.fillStyle='#fff';g.fillText(words,c.width/2,c.height/2);const t=new T.CanvasTexture(c);t.colorSpace=T.NoColorSpace;t.anisotropy=8;return [t,(big.w+m*2)*s,(300+m*2)*s]})(),solid=veil(crisp,'#ffda88',false,25,1);let open=0;
 const text=put(overlay,new T.Points(geo,mat),lastX,MID[0],MID[1]);text.frustumCulled=false;text.renderOrder=24;text.visible=false;
 const ray=new T.Vector3();stage.addEventListener('pointermove',e=>{if(!text.visible)return;const b=renderer.domElement.getBoundingClientRect();ray.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2,.5).unproject(camera).sub(camera.position);const m=(text.position.z-camera.position.z)/ray.z;mat.uniforms.uMouse.value.copy(camera.position).addScaledVector(ray,m).sub(text.position)});stage.addEventListener('pointerleave',()=>mat.uniforms.uMouse.value.set(1e4,0,0));
 const shells=[...sky.shots.filter((v,i)=>i<8||i<plan.length&&i%3===0||i===plan.length-1).map(v=>({at:v.at,x:sky.at(v),size:9*v.size,kind:'peony'}))].sort((a,b)=>a.at-b.at);
 return Object.assign((t,height=900)=>{
  const live=!calm&&t>0&&t<ENDS,shine=sky(t);
  text.visible=calm?t>0:t>BURST;if(text.visible){mat.uniforms.uTime.value=calm?0:t;mat.uniforms.px.value=height}
  const last=calm?(t>0?1:0):ease(FORMED-1.3,FORMED-.1,t);dusk.material.uniforms.a.value=last*.9;aura.material.uniforms.a.value=last*(.46+.1*sin(t*1.7));rim.material.uniforms.a.value=last*(.2+.06*sin(t*1.7+.6));const at=mat.uniforms.uMouse.value,over=abs(at.x)<WORDS*.55&&abs(at.y)<4.2?1:0;open+=(over-open)*.12;solid.material.uniforms.a.value=(calm?(t>0?1:0):ease(FORMED-.1,FORMED+.7,t))*(1-open);mat.uniforms.uSize.value=(small?.125:.092)*(1-.42*solid.material.uniforms.a.value);
  for(const m of [dusk,aura,rim,solid])m.visible=m.material.uniforms.a.value>.004;
  return live?shine:0
 },{shells,last:FORMED+.8})
}
