import * as T from 'three';
import {mergeGeometries} from '../three/BufferGeometryUtils.js';
import {createHarness} from '../lib/harness.js';
import {makeCard,paperLights,paperMaterial,enableSoftShadows,fitShadow,PAPER_LIGHT,PaperPost} from '../lib/paperkit-3d.js';
import {FlapSpring} from '../lib/paper-motion.js';
import {addSnow} from '../lib/snow.mjs';
import {createPrng,createGlowTexture,smoothstep,bump} from '../lib/lights.js';
import {view,passTimeForX,ease} from './route.js';
export {T,createPrng,bump};
export const stage=document.querySelector('#stage'), query=new URLSearchParams(location.search), test=query.has('test'),small=matchMedia('(pointer:coarse)').matches;
export const H=createHarness({aspect:'4:3',stock:'#fffffe',ground:'#0e1f47',roam:true,autoOpen:false,mood:'night',bounds:{x0:-60,x1:230,z0:-65,z1:39}});
export const {scene,camera,renderer,paper,P2}=H,PI=Math.PI,rand=createPrng(2027);
const canvas=renderer.domElement;canvas.id='world';stage.prepend(canvas);
camera.near=1;camera.far=180;camera.aspect=4/3;camera.fov=27;camera.updateProjectionMatrix();
const lights=paperLights(scene,{key:'#fff1da',keyDir:[-.8,1,.55],keyIntensity:2.02,fill:'#a3bcff',fillIntensity:.71,sky:'#9fbbff',ground:'#927cba',skyIntensity:.65,shadowExtent:18,mapSize:small?1024:2048});
enableSoftShadows(lights.key,{blockerSamples:5,filterSamples:9,softness:.19,maxPenumbra:.75});
PAPER_LIGHT.leak.value.set('#38488e');PAPER_LIGHT.trans.value=.08;PAPER_LIGHT.transTint.value.set('#baceff');
export const lens=new PaperPost(renderer,scene,camera,{exposure:.87,focusBand:.33,ramp:.52,maxBlur:11,depthWeight:.83,nearGain:1.35,farGain:.9,taps:small?10:18,sharpen:.23,edgeLine:.14,contrast:1.075,saturation:1.07,greenDesat:.04,shadowTint:'#151f50',shadowLift:.04,ao:.96,aoRadius:.54,aoBias:.027,aoTint:'#2b3571',haze:'#203572',hazeAmount:.39,hazeStart:12,hazeEnd:42,vignette:.19,vignetteColor:'#070e2a',grain:.008});
lens.rtScene.samples=small?0:4;
if(!renderer.extensions.has('EXT_color_buffer_float')&&!renderer.extensions.has('EXT_color_buffer_half_float')){for(const r of [lens.rtScene,lens.rtDof])r.texture.type=T.UnsignedByteType}
// Thresholded glow from HDR highlights, before the paper grade.
lens.grade.fragmentShader=lens.grade.fragmentShader.replace('col = aces(',`
 vec3 bloom=vec3(0.);
 for(int i=0;i<10;i++){
  float a=float(i)*2.39996;
  vec2 uv=vUv+vec2(cos(a),sin(a))*texel*(1.5+float(i)*.8)*uRes.y/900.;
  vec3 b=texture2D(tColor,uv).rgb;
  bloom+=b*smoothstep(.87,1.6,max(b.r,max(b.g,b.b)));
 }
 col+=.022*bloom;
 col = aces(`);
export const glow=createGlowTexture('#ffffff','rgba(255,215,135,.38)','rgba(255,151,48,.05)');
const storm=addSnow(T,scene,27);
const snowMat=storm.snow.material;
snowMat.uniforms.warm={value:new T.Vector2()};
snowMat.fragmentShader='uniform vec2 warm; uniform vec2 resolution;\n'+snowMat.fragmentShader.replace('ice*=','ice=mix(ice,vec3(4.,2.6,1.1),exp(-38.*dot(gl_FragCoord.xy/resolution-warm,gl_FragCoord.xy/resolution-warm)));ice*=');
const res=new T.Vector2();let quality=1;
export function resize(q=quality){
 quality=q;
 const w=query.has('export')?Number(query.get('w'))||1024:Math.round(Math.min(1920,stage.clientWidth*Math.min(2.5,devicePixelRatio)*q)/4)*4;
 renderer.setSize(w,w*.75,false);lens.setSize(w,w*.75);renderer.getDrawingBufferSize(res);
}
resize();window.addEventListener('resize',()=>resize());
export const snow='#d1e2ff',blue='#809bce',dark='#171e38',gold='#f5b854',red='#b82939',fir='#105052';
export function put(parent,o,x=0,y=0,z=0){parent?.add(o);o.position.set(x,y,z);return o}
export function group(p,...pos){return put(p,new T.Group(),...pos)}
export function print(p,pts,paint,x,y,z,opt={}){
 const m=makeCard(pts,{paint,paper,back:'mirror',edgeWidth:.033,thickness:.048,pxPerUnit:100,glow:1.6,glowColor:'#ff9a33',...opt});
 return put(p,m,x,y,z)
}
export const rect=(w,h)=>[[-w/2,0],[w/2,0],[w/2,h],[-w/2,h]];
export function tex(w,h,fn){
 const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);
 const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;return m
}
const fiber=paper.map.clone();fiber.repeat.set(.36,.36);
const stock=paperMaterial({map:fiber,vertexColors:true,side:T.DoubleSide});
const co=new T.Color(),temp=new T.Vector3();
// One indexed batch per rigid sheet assembly. UVs are measured on the stock, independent of screen scale.
export class Cut{
 constructor(p){this.p=p;this.parts=[]}
 add(g,c,x,y,z,rx=0,ry=0,rz=0){
  const geo=g.index?g.toNonIndexed():g;
  geo.deleteAttribute('uv1');const {position:v,normal:n}=geo.attributes,N=v.count,cols=new Float32Array(N*3),uv=new Float32Array(N*2);
  co.set(c);for(let i=0;i<N;i++){
   const a=Math.abs(n.getY(i)),b=Math.abs(n.getX(i));
   uv[2*i]=(b>.7?v.getZ(i):v.getX(i))+x;uv[2*i+1]=(a>.7?v.getZ(i):v.getY(i))+y;
   const edge=(b>.95||a>.95)&&g.type==='ExtrudeGeometry'?.62:1;
   cols[3*i]=co.r*edge;cols[3*i+1]=co.g*edge;cols[3*i+2]=co.b*edge;
  }
  geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setAttribute('color',new T.BufferAttribute(cols,3));
  if(rx||ry||rz)geo.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz)));
  geo.translate(x,y,z);this.parts.push(geo);return this
 }
 block(c,x,y,z,w,h,d,rx,ry,rz){return this.add(new T.BoxGeometry(w,h,d),c,x,y,z,rx,ry,rz)}
 die(c,x,y,z,pts,d=.04,rx=0,ry=0,rz=0){
  const path=new T.Shape(pts.map(([a,b])=>new T.Vector2(a,b)));
  return this.add(new T.ExtrudeGeometry(path,{depth:d,bevelEnabled:false}).translate(0,0,-d/2),c,x,y,z,rx,ry,rz)
 }
 drum(c,x,y,z,r,h,r2=r,rx=0,rz=0,n=24){return this.add(new T.CylinderGeometry(r2,r,h,n),c,x,y,z,rx,0,rz)}
 disk(c,x,y,z,r,d=.04,n=32){return this.drum(c,x,y,z,r,d,r,PI/2,0,n)}
 rim(c,x,y,z,r,b=.04){return this.add(new T.RingGeometry(r-b,r,48),c,x,y,z)}
 line(c,x,y,a,b,z,w,d=.04){return this.block(c,(x+a)/2,(y+b)/2,z,Math.hypot(a-x,b-y)+w*.2,w,d,0,0,Math.atan2(b-y,a-x))}
 star(c,x,y,z,r){return this.die(c,x,y,z,Array.from({length:10},(_,i)=>[Math.sin(i*PI/5)*r*(i%2?.47:1),Math.cos(i*PI/5)*r*(i%2?.47:1)]))}
 seal(shadow=true){
  if(!this.parts.length)return;
  const m=new T.Mesh(mergeGeometries(this.parts),stock);m.castShadow=shadow;m.receiveShadow=true;
  this.p.add(m);this.parts=[];return m
 }
}
// Bulb state from examples/02-pencil-ski/main.js; drawing combined in point batches with a radial bloom.
const lightTime={value:0},lightTravel={value:0},px={value:1};
export const jewels=['#ffbf51','#ff6153','#8ef4e3','#ffe88a','#ffa630','#a7cfff'];
export class Garland{
 constructor(p){this.p=p;this.b=[]}
 dot(x,y,z,r=.04,c='#ffbc4a',delay=0){this.b.push({x,y,z,r,c,delay})}
 row(a,b,y,z,n,sag=0,loops=1,r=.04,pal=jewels){
  for(let i=0;i<=n;i++){const u=i/n;this.dot(a+(b-a)*u,y-sag*Math.abs(Math.sin(loops*PI*u)),z,r,pal[i%pal.length],u*.58)}
 }
 seal(passT=-5){
  if(!this.b.length)return;
  let pos=[],params=[],tint=[];
  this.b.forEach(({x,y,z,r,c,delay},i)=>{pos.push(x,y,z);params.push(r,delay,rand()*PI*2,i);co.set(c).toArray(tint,tint.length)});
  const geo=new T.BufferGeometry();for(let [key,v,n] of [['position',pos,3],['meta',params,4],['tint',tint,3]])geo.setAttribute(key,new T.Float32BufferAttribute(v,n));
  const mat=new T.ShaderMaterial({uniforms:{t:lightTime,trip:lightTravel,pt:{value:passT},px},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
   vertexShader:`attribute vec4 meta;attribute vec3 tint;uniform float t,trip,pt,px;varying vec3 hue;varying float state;
   void main(){vec4 v=modelViewMatrix*vec4(position,1.);float passT=pt+meta.y;
    float triggered=smoothstep(passT-.08,passT+.14,trip);
    float sparkBurst=exp(-pow(abs((trip-passT-.08)/.18),2.));
    float twinkle=.8+.2*sin(t*(3.45+.16*meta.z)+meta.z);
    float chase=pow(max(0.,cos(meta.w*.62-t*2.1)),8.);
    float pulse=.80+.11*sin(t*1.3+meta.z)+.16*sin(t*2.6+mod(meta.w,2.)*3.1416);
    state=(.02+triggered*.98)*twinkle*(pulse+.5*chase)+sparkBurst*.95;
    hue=tint;gl_Position=projectionMatrix*v;gl_PointSize=max(11.,16.*meta.x*px*projectionMatrix[1][1]/(-2.*v.z));}`,
   fragmentShader:`varying vec3 hue;varying float state;
    void main(){float d=length(gl_PointCoord-.5)*16.;float hot=1.-smoothstep(.57,1.16,d);
    float glow=exp(-d*.79)*.86+exp(-d*.35)*.11;
    gl_FragColor=vec4((hue*(2.9*hot+glow)+hot*.24)*state,1.);}`});
  const m=new T.Points(geo,mat);m.renderOrder=5;this.p.add(m);return m
 }
}
export function spill(p,x,y,z,w,h,opacity=.5,c='#ff963c',flat=false){
 const m=flat?new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:glow,color:c,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending})):new T.Sprite(new T.SpriteMaterial({map:glow,color:c,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending}));
 if(flat)m.rotation.x=-PI/2;else m.scale.set(w,h,1);m.renderOrder=4;return put(p,m,x,y,z)
}
const folds=[],cache=new Map(),zones=[];
let offset=0;
export function inDistrict(dx,dz,build){
 const start=scene.children.length;
 offset=dx;
 try{
  const value=build(),children=scene.children.slice(start),p=group(scene,dx,0,dz);
  p.add(...children);return value
 }finally{offset=0}
}
export function zone(node,x,r=30){zones.push({node,x:x+offset,r});return node}
export function fold(node,x,z,h,{at=x-9,delay=0,yaw=0,y=.035,pace=1.5,kind='paper'}={}){
 const time=passTimeForX(at+offset)+delay;
 const f=H.popup(null,null,{x,z,node,height:h,level:true,yaw});f.group.position.y=y;
 const k=Math.round(f.size*10);
 if(!cache.has(k)){const spring=new FlapSpring({size:k/10});spring.set(1);cache.set(k,[0,...Array.from({length:240},()=>spring.step(1/120))])}
 const values=cache.get(k),emit=[];node.traverse(m=>{if(m.userData.setGlow)emit.push(m.userData.setGlow)});
 folds.push({f,node,time,x:x+offset,z,kind,pace,values,emit});zone(f.group,x,kind==="city"?62:Math.max(38,h+26));return time+.39*pace
}
export function render(t,clock,dt,update,foley){
 const v=view(t),x=v.x;
 camera.position.set(...v.pos);camera.lookAt(...v.target);
 lens.focus.set(...v.target);lens.focus.y=1.77+v.stop*1.45+4.64*v.roof;lens.o.focusBand=.31+.09*v.open+.084*v.stop+.383*v.roof;lens.o.depthWeight=.59-.45*v.roof+.24*v.open-.62*ease(790,812,x);lens.o.farGain=.97-.38*v.open-.46*ease(790,812,x);
 fitShadow(lights,new T.Vector3(x,1,v.z-2));
 for(const z of zones)z.node.visible=Math.abs(x-z.x)<z.r;
 for(const o of folds){
  const {time,pace,f,node,values,emit}=o;if(!f.group.visible)continue;
  const age=(t-time)/pace,b=Math.max(0,age*120),i=Math.floor(b);
  const p=i>=239?1:values[i]+(values[i+1]-values[i])*(b-i);
  if(o.last!==p){f.reset(p);o.last=p}
  for(const light of emit)light(1.55*smoothstep(.31,.67,age));
  if(foley&&o.kind!=="city"&&t>=time&&t-dt<time)foley(o)
 }
 lightTime.value=clock;lightTravel.value=t;px.value=res.y;
 update?.(v);
 storm.step(dt,res.x,res.y,{wind:.29+.18*Math.sin(clock*.41),focus:camera.position.distanceTo(lens.focus),amount:1,night:.78,zoom:-.65});
 storm.uniforms.clock.value=clock*.68;storm.uniforms.travel.value=.29*clock-.43*Math.cos(clock*.41)+x*.21;
 temp.set(x+5.26*Math.cos(v.heading),1.96,v.z-5.26*Math.sin(v.heading));camera.updateMatrixWorld();temp.project(camera);storm.uniforms.warm.value.set(temp.x*.5+.5,temp.y*.5+.5);
 lens.render(clock);
}
