import * as T from 'three';
import {slab} from './swift.js';
import {mergeGeometries} from '../three/BufferGeometryUtils.js';
import {createHarness} from '../lib/harness.js';
import {makeCard,setPrintScale,printScale,paperLights,paperMaterial,enableSoftShadows,fitShadow,PAPER_LIGHT,PaperPost} from '../lib/paperkit-3d.js';
import {addSnow} from '../lib/snow.mjs';
import {createPrng,createGlowTexture,smoothstep,bump} from '../lib/lights.js';
import {view,ease,lastX,WIDEST,CARD,moved} from './route.js';
import {on,passing,liesToward,awayFromRail,standing,crease,stack} from './pageturn.js';
export {T,createPrng,bump};
export const stage=document.querySelector('#stage'), query=new URLSearchParams(location.search), test=query.has('test'),small=matchMedia('(pointer:coarse)').matches;
export const H=createHarness({aspect:'4:3',stock:'#fffffe',ground:'#0e1f47',roam:true,autoOpen:false,mood:'night',bounds:{x0:-60,x1:230,z0:-65,z1:39}});
// A phone shows the cards at half the size of a desk screen: printed at seven tenths they look the same there, and are
// ready sooner and take half the memory.
if(small&&!query.has('export'))setPrintScale(.7*printScale());
export const {scene,camera,renderer,paper,P2}=H,PI=Math.PI,rand=createPrng(2027);
renderer.debug.checkShaderErrors=query.has('export');          // asking for the log makes the page wait for every shader in turn
const canvas=renderer.domElement;canvas.id='world';stage.prepend(canvas);
camera.near=1;camera.far=270;
const LENS=Math.tan(13.5*PI/180);
/** The shape of the picture: all of the window. The journey is composed for 4:3; a wider window sees more on
 *  either side, a taller one more above and below, and nothing is ever stretched. */
export const picture={w:4,h:3,aspect:CARD};
function shape(){
 const x=query.has('export'),w=x?Number(query.get('w'))||1024:document.documentElement.clientWidth||4,h=x?Number(query.get('h'))||w*.75:document.documentElement.clientHeight||3,a=w/h;
 picture.w=w;picture.h=h;picture.aspect=a;camera.aspect=a;
 camera.fov=2*Math.atan(LENS*(a>WIDEST?WIDEST/a:a<CARD?CARD/a:1))*180/PI;camera.updateProjectionMatrix()
}
shape();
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
 shape();
 // As many points as the screen has, up to as many as the picture always had (1920 by 1440), whatever its shape.
 const {w:W,h:H}=picture,k=query.has('export')?1:Math.min(Math.min(small?2:2.5,devicePixelRatio)*q,Math.sqrt(2764800/(W*H))*(q<1?q:1)),w=Math.max(2,Math.round(W*k/4)*4),h=Math.max(2,Math.round(H*k/2)*2);
 renderer.setSize(w,h,false);lens.setSize(w,h);lens.bandScale=LENS/Math.tan(camera.fov*PI/360);renderer.getDrawingBufferSize(res);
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
// The rails are cut from the same stock, but a spell can take them away: they go up in gold from the train outwards, and come
// back the same way from the place where it will land. gone, back: [x, z, how far].
export const spellRails={gone:{value:new T.Vector3(0,0,-1)},back:{value:new T.Vector3(0,0,-1)}};
const ironRoad=paperMaterial({map:fiber,vertexColors:true,side:T.DoubleSide});
{const base=ironRoad.onBeforeCompile;ironRoad.onBeforeCompile=q=>{base(q);Object.assign(q.uniforms,{gone:spellRails.gone,back:spellRails.back});
 q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 onRoad;').replace('#include <begin_vertex>','#include <begin_vertex>\nonRoad=(modelMatrix*vec4(position,1.)).xyz;');
 q.fragmentShader=q.fragmentShader.replace('#include <common>',`#include <common>
 varying vec3 onRoad;uniform vec3 gone,back;float grit(vec2 p){return fract(sin(dot(floor(p*5.),vec2(41.3,289.1)))*43758.5);}
 float edgeOf(){float n=(grit(onRoad.xz)-.5)*3.2,a=gone.z-distance(onRoad.xz,gone.xy)+n,b=distance(onRoad.xz,back.xy)-back.z+n;return gone.z<0.?-99.:min(a,b);}`)
 .replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nfloat road=edgeOf();if(road>0.)discard;')
 .replace('#include <opaque_fragment>','outgoingLight+=vec3(3.4,1.9,.5)*exp(road*1.15)*step(-20.,road);\n#include <opaque_fragment>')};
ironRoad.customProgramCacheKey=()=>'papercraft-rails'}
// The same stock under a small lamp of its own, for figures that must read from far off.
const lamps=new Map();
export function lampLit(k){
 if(lamps.has(k))return lamps.get(k);
 const m=paperMaterial({map:fiber,vertexColors:true,side:T.DoubleSide}),base=m.onBeforeCompile;
 m.onBeforeCompile=q=>{base(q);q.fragmentShader=q.fragmentShader.replace('#include <opaque_fragment>',`outgoingLight+=diffuseColor.rgb*${k.toFixed(3)};\n#include <opaque_fragment>`)};
 m.customProgramCacheKey=()=>'papercraft-lamp-'+k;lamps.set(k,m);return m
}
const co=new T.Color(),temp=new T.Vector3(),BOX=(()=>{const b=new T.BoxGeometry(1,1,1).toNonIndexed();return {p:b.attributes.position.array,n:b.attributes.normal.array}})();
// One indexed batch per rigid sheet assembly. UVs are measured on the stock, independent of screen scale.
export class Cut{
 constructor(p){this.p=p;this.parts=[]}
 add(g,c,x,y,z,rx=0,ry=0,rz=0){
  const geo=g.index?g.toNonIndexed():g;
  geo.deleteAttribute('uv1');const v=geo.attributes.position.array,n=geo.attributes.normal.array,N=v.length/3,cols=new Float32Array(N*3),uv=new Float32Array(N*2),die=g.type==='ExtrudeGeometry';
  co.set(c);for(let i=0;i<N;i++){
   const a=Math.abs(n[3*i+1]),b=Math.abs(n[3*i]);
   uv[2*i]=(b>.7?v[3*i+2]:v[3*i])+x;uv[2*i+1]=(a>.7?v[3*i+2]:v[3*i+1])+y;
   const edge=die&&(b>.95||a>.95)?.62:1;
   cols[3*i]=co.r*edge;cols[3*i+1]=co.g*edge;cols[3*i+2]=co.b*edge;
  }
  geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setAttribute('color',new T.BufferAttribute(cols,3));
  if(rx||ry||rz)geo.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz)));
  if(x||y||z){const q=geo.attributes.position.array;for(let i=0;i<q.length;i+=3){q[i]+=x;q[i+1]+=y;q[i+2]+=z}}
  this.parts.push(geo);return this
 }
 // Most of the page is made of boxes: cut from one pattern instead of being modelled anew each time.
 block(c,x,y,z,w,h,d,rx,ry,rz){
  const g=new T.BufferGeometry(),p=new Float32Array(108);for(let i=0;i<108;i+=3){p[i]=BOX.p[i]*w;p[i+1]=BOX.p[i+1]*h;p[i+2]=BOX.p[i+2]*d}
  g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(BOX.n.slice(),3));return this.add(g,c,x,y,z,rx,ry,rz)
 }
 die(c,x,y,z,pts,d=.04,rx=0,ry=0,rz=0){
  const g=slab(pts,d),q=g.attributes.position.array;for(let i=2;i<q.length;i+=3)q[i]-=d/2;
  return this.add(g,c,x,y,z,rx,ry,rz)
 }
 drum(c,x,y,z,r,h,r2=r,rx=0,rz=0,n=24){return this.add(new T.CylinderGeometry(r2,r,h,n),c,x,y,z,rx,0,rz)}
 disk(c,x,y,z,r,d=.04,n=32){return this.drum(c,x,y,z,r,d,r,PI/2,0,n)}
 rim(c,x,y,z,r,b=.04){return this.add(new T.RingGeometry(r-b,r,48),c,x,y,z)}
 line(c,x,y,a,b,z,w,d=.04){return this.block(c,(x+a)/2,(y+b)/2,z,Math.hypot(a-x,b-y)+w*.2,w,d,0,0,Math.atan2(b-y,a-x))}
 star(c,x,y,z,r){return this.die(c,x,y,z,Array.from({length:10},(_,i)=>[Math.sin(i*PI/5)*r*(i%2?.47:1),Math.cos(i*PI/5)*r*(i%2?.47:1)]))}
 /** The rails: see spellRails. */
 rails(){const m=this.seal(false);if(m)m.material=ironRoad;return m}
 seal(shadow=true){
  if(!this.parts.length)return;
  const m=new T.Mesh(mergeGeometries(this.parts),stock);m.castShadow=shadow;m.receiveShadow=true;
  this.p.add(m);this.parts=[];return m
 }
}
// Bulb state from examples/02-pencil-ski/main.js; drawing combined in point batches with a radial bloom.
const garlands=[];
const lightTime={value:0},lightTravel={value:0},px={value:1};
export const jewels=['#ffbf51','#ff6153','#8ef4e3','#ffe88a','#ffa630','#a7cfff'];
/** What the lamps throw for their twinkling. The islands bring dice of their own, see quarter.js. */
export const dice={roll:rand};
export class Garland{
 constructor(p){this.p=p;this.b=[]}
 dot(x,y,z,r=.04,c='#ffbc4a',delay=0){this.b.push({x,y,z,r,c,delay})}
 row(a,b,y,z,n,sag=0,loops=1,r=.04,pal=jewels){
  for(let i=0;i<=n;i++){const u=i/n;this.dot(a+(b-a)*u,y-sag*Math.abs(Math.sin(loops*PI*u)),z,r,pal[i%pal.length],u*.58)}
 }
 seal(passT=-5){
  if(!this.b.length)return;
  let pos=[],params=[],tint=[];
  const bye=[];
  this.b.forEach(({x,y,z,r,c,delay,until=0},i)=>{pos.push(x,y,z);bye.push(until);params.push(r,delay,dice.roll()*PI*2,i);co.set(c).toArray(tint,tint.length)});
  const geo=new T.BufferGeometry();for(let [key,v,n] of [['position',pos,3],['meta',params,4],['tint',tint,3],['bye',bye,1]])geo.setAttribute(key,new T.Float32BufferAttribute(v,n));
  const mat=new T.ShaderMaterial({uniforms:{t:lightTime,trip:lightTravel,pt:{value:Math.min(9000,passT)},off:{value:9999},px},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
   vertexShader:`attribute vec4 meta;attribute vec3 tint;attribute float bye;uniform float t,trip,pt,off,px;varying vec3 hue;varying float state;
   void main(){vec4 v=modelViewMatrix*vec4(position,1.);float passT=pt+meta.y;
    float triggered=smoothstep(passT-.08,passT+.14,trip);
    float sparkBurst=exp(-pow(abs((trip-passT-.08)/.18),2.));
    float twinkle=.8+.2*sin(t*(3.45+.16*meta.z)+meta.z);
    float chase=pow(max(0.,cos(meta.w*.62-t*2.1)),8.);
    float pulse=.80+.11*sin(t*1.3+meta.z)+.16*sin(t*2.6+mod(meta.w,2.)*3.1416);
    state=(.02+triggered*.98)*twinkle*(pulse+.5*chase)+sparkBurst*.95;
    state*=1.-smoothstep(off+bye-.12,off+bye+.2,trip);
    hue=tint;gl_Position=projectionMatrix*v;gl_PointSize=max(11.,16.*meta.x*px*projectionMatrix[1][1]/(-2.*v.z));}`,
   fragmentShader:`varying vec3 hue;varying float state;
    void main(){float d=length(gl_PointCoord-.5)*16.;float hot=1.-smoothstep(.57,1.16,d);
    float glow=exp(-d*.79)*.86+exp(-d*.35)*.11;
    gl_FragColor=vec4((hue*(2.9*hot+glow)+hot*.24)*state,1.);}`});
  const m=new T.Points(geo,mat);m.renderOrder=5;this.p.add(m);garlands.push(m);return m
 }
}
export function spill(p,x,y,z,w,h,opacity=.5,c='#ff963c',flat=false){
 const m=flat?new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:glow,color:c,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending})):new T.Sprite(new T.SpriteMaterial({map:glow,color:c,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending}));
 if(flat)m.rotation.x=-PI/2;else m.scale.set(w,h,1);m.renderOrder=4;return put(p,m,x,y,z)
}
let glow2=0;
/** How bright the sky is with fireworks, 0 to about 1.5. */
export const shine=v=>{glow2=v};
/** For light drawn on the overlay: what the picture has in front of it. behind() is 0 where something is nearer. */
export const veilUniforms={tDepth:{value:null},seen:{value:new T.Vector2(1,1)}};
export const BEHIND='uniform sampler2D tDepth;uniform vec2 seen;float behind(){return step(gl_FragCoord.z-2e-5,texture2D(tDepth,gl_FragCoord.xy/seen).x);}';
export const overlay=new T.Scene();overlay.matrixWorldAutoUpdate=true;
export const pieces=[];const zones=[];
let offset=0,offsetZ=0;
export function inDistrict(dx,dz,build){
 const start=scene.children.length;
 offset=dx;offsetZ=dz;
 try{
  const value=build(),children=scene.children.slice(start),p=group(scene,dx,0,dz);
  p.add(...children);return value
 }finally{offset=0;offsetZ=0}
}
// Things that never fold. They are drawn whenever they are in the picture, so
// nothing appears or vanishes in view. fixed: keep the plain distance rule.
export function zone(node,x,r=30,fixed=false){zones.push({node,x:x+offset,r,fixed,page:on.page});return node}
/** What is built inside is given where it will stand on the page, not on the map: see moved() in route.js. */
export function onPage(build){const was=on.page;on.page=true;try{return build()}finally{on.page=was}}
// Light on the snow under a lamp: neither a piece nor a zone, but it has to come along.
const pools=[];
export function pool(...a){const m=spill(scene,...a);pools.push({node:m,page:on.page});return m}
/** Once everything is built: what was laid out west of the gap is carried to its place, what lay in the gap is taken out. */
export function joinUp(){
 const shift=(v,[a,b])=>{v.x+=a;v.z+=b},by=(x,z)=>{const m=moved(x,z);return m&&[m[0]-x,m[1]-z]};
 for(let i=pieces.length-1;i>=0;i--){
  const o=pieces[i];if(o.page)continue;
  const d=!o.out&&by(o.x,o.z);if(!d){o.root?.removeFromParent();pieces.splice(i,1);continue}
  if(!d[0]&&!d[1])continue;
  shift(o,d);shift(o.sphere.center,d);o.box=o.box.map((q,k)=>q+d[k>>1]);
  if(o.base){shift(o.base,d);if(o.up===Infinity){o.root.matrix.elements[12]+=d[0];o.root.matrix.elements[14]+=d[1]}}else if(o.root)shift(o.root.position,d)
 }
 for(let i=zones.length-1;i>=0;i--){
  // userData.by: a piece of the background that knows better.
  const o=zones[i],{node}=o;if(o.page||node.parent!==scene)continue;
  const d='by' in node.userData?node.userData.by:by(o.x,node.position.z);if(!d){node.removeFromParent();zones.splice(i,1);continue}
  shift(node.position,d);o.x+=d[0]
 }
 for(const {node,page} of pools){if(page)continue;const d=by(node.position.x,node.position.z);if(d)shift(node.position,d);else node.removeFromParent()}
}
const box=new T.Box3(),inverse=new T.Matrix4(),turn=new T.Matrix4(),part=new T.Box3();
// Solid extent of a piece in its own frame. Lights and glows do not count.
function extent(node){
 node.updateWorldMatrix(true,true);inverse.copy(node.matrixWorld).invert();box.makeEmpty();
 node.traverse(m=>{
  if(!m.isMesh||m.material.blending===T.AdditiveBlending)return;
  m.geometry.boundingBox||m.geometry.computeBoundingBox();
  box.union(part.copy(m.geometry.boundingBox).applyMatrix4(turn.multiplyMatrices(inverse,m.matrixWorld)))
 });
 return box.isEmpty()?new T.Box3(new T.Vector3(-1,0,-.1),new T.Vector3(1,2,.1)):box.clone()
}
// Everything that folds is one of these. x, z are world coordinates.
export function piece(o){
 o.size=Math.min(1,o.h/12);o.pace??=1.5;o.level=0;o.last=-1;
 const c=Math.max(o.h,o.reach||0);
 o.sphere=new T.Sphere(new T.Vector3(o.x,(o.y||0)+o.h*.4,o.z),Math.hypot(c,o.e)+1);
 o.page=on.page;pieces.push(o);return o
}
const spots=[[0,-1],[0,1]];
// A hinged card or a small house. The crease runs through the origin of the node.
export function fold(node,x,z,h,{delay=0,yaw=0,y=.035,pace=1.5,kind='paper',name,pts,stage}={}){
 const f=H.popup(null,null,{x,z,node,height:h,level:true,yaw});f.group.position.y=y;
 const b=extent(node),X=x+offset,Z=z+offsetZ,e=Math.max(.3,(b.max.x-b.min.x)/2),mid=(b.max.x+b.min.x)/2;
 const si=Math.sin(yaw),co=Math.cos(yaw),cx=X+mid*co,cz=Z-mid*si;
 const when=passing(cx,cz,Math.max(e*Math.abs(co),.3),{pts,h:h*.97,stage});
 const away=liesToward(cx,cz,h,e,spots.map(([,s])=>[s*si,s*co])),s=Math.abs(away[0]-si)+Math.abs(away[1]-co)<1e-6?1:-1;
 const o=piece({f,node,name,kind,pace,h,e,x:X,z:Z,y,hinge:0,n:[0,s],up:when.up+delay,down:when.down,near:when.near,
  box:[Math.min(cx,cx+away[0]*h)-e,Math.max(cx,cx+away[0]*h)+e,Math.min(cz,cz+away[1]*h)-1,Math.max(cz,cz+away[1]*h)+1]});
 f.pivot.matrixAutoUpdate=false;f.group.userData.piece=o;
 o.root=f.group;o.follow=node.userData;
 o.apply=m=>{f.pivot.matrix.copy(m);f.pivot.matrixWorldNeedsUpdate=true};
 return o.start=o.up+.39*pace
}
export const pieceNamed=name=>pieces.find(o=>o.name===name);
export const lastPiece=()=>pieces[pieces.length-1];
// A mapped building: footprint in world coordinates, standing on its own group.
export function block(node,x,z,h,poly,{pace=1.9}={}){
 let a=0;for(const [u,v] of poly)a=Math.max(a,Math.hypot(u-x,v-z));
 const e=(Math.max(...poly.map(p=>p[0]))-Math.min(...poly.map(p=>p[0])))/2;
 const when=passing(x,z,e,{pts:poly,h,stage:true}),n=liesToward(x,z,h+a*.5,a*.7,awayFromRail(x,z));
 const run=poly.map(([u,v])=>(u-x)*n[0]+(v-z)*n[1]),near=Math.min(...run),far=Math.max(...run),base=node.position.clone();
 const ends=[near,near+h].flatMap(q=>[[x+n[0]*q-n[1]*a,z+n[1]*q+n[0]*a],[x+n[0]*q+n[1]*a,z+n[1]*q-n[0]*a]]);
 const o=piece({node,root:node,kind:when.near<17?'town':'city',pace,h,e:a,reach:h+a,x,z,y:base.y,n,near,far,hinge:near,up:when.up,down:when.down,close:when.near,
  box:[Math.min(...ends.map(p=>p[0])),Math.max(...ends.map(p=>p[0])),Math.min(...ends.map(p=>p[1])),Math.max(...ends.map(p=>p[1]))]});
 node.matrixAutoUpdate=false;node.userData.piece=o;o.base=base;
 // One that would hide the train for as long as it is in view stays a snowy plan.
 if(o.up===Infinity){node.matrix.makeScale(1,.055/h,1).setPosition(base.x,base.y+.02,base.z);o.apply=()=>{};return o}
 o.apply=m=>{node.matrix.copy(m).setPosition(base.x+m.elements[12],base.y+m.elements[13],base.z+m.elements[14]);node.matrixWorldNeedsUpdate=true};
 return o
}
// Runs once, after every module has finished adding to its pieces and joinUp() has carried them to their places.
function settle(){
 // Districts are moved as a whole after they are built. Without this, everything in
 // them would be measured at the wrong end of the map and never drawn.
 scene.updateMatrixWorld(true);
 for(const o of pieces){
  if(!o.f)continue;
  o.follow.follow?.(0);const b=extent(o.node);o.follow.follow?.(1);
  const s=o.n[1];o.near=s>0?b.min.z:-b.max.z;o.far=s>0?b.max.z:-b.min.z;
  o.emit=[];o.glow=[];
  o.node.traverse(m=>{
   if(m.userData.setGlow)o.emit.push(m.userData.setGlow);
   if((m.isSprite||m.isMesh)&&m.material.blending===T.AdditiveBlending)o.glow.push([m,m.scale.clone()])
  })
 }
 stack(pieces);
 for(const m of garlands){
  let p=m;while(p&&!p.userData.piece)p=p.parent;
  const o=p?.userData.piece;if(!o)continue;
  m.material.uniforms.off.value=Math.min(9999,o.down);
  if(o.up===Infinity)m.visible=false;
  // The buffer holds upright positions. The hinge moves them, so cull by piece.
  m.frustumCulled=false
 }
 for(const z of zones){
  if(z.fixed||z.node.isInstancedMesh){z.fixed=true;continue}   // flocks have no fixed extent
  const b=new T.Box3().setFromObject(z.node);
  if(b.isEmpty()||!isFinite(b.min.x)){z.fixed=true;continue}
  z.sphere=b.getBoundingSphere(new T.Sphere())
 }
}
const frustum=new T.Frustum(),clip=new T.Matrix4(),margin=new T.Sphere(),leaf=new T.Matrix4();
const REACH=232;
function inPicture(s,slack=6){
 margin.copy(s).radius+=slack;
 return frustum.intersectsSphere(margin)&&s.center.distanceTo(camera.position)-s.radius<REACH
}
/** at: {w, x, y, z, dist, pitch, yaw} brings the lens closer to one thing for a while, w from 0 to 1. */
export const look={at:null};
function closer(v){
 const {w,x,y,z,dist,pitch,yaw}=look.at,mix=(a,b)=>a+(b-a)*w,D0=Math.hypot(...v.pos.map((q,k)=>q-v.target[k])),p=mix(Math.asin((v.pos[1]-v.target[1])/D0),pitch),q=mix(v.yaw,yaw),d=Math.exp(mix(Math.log(D0),Math.log(dist)));
 v.target=[mix(v.target[0],x),mix(v.target[1],y),mix(v.target[2],z)];v.pos=[v.target[0]+d*Math.cos(p)*Math.sin(q),v.target[1]+d*Math.sin(p),v.target[2]+d*Math.cos(p)*Math.cos(q)]
}
let settled=false;
/** Hands the materials that exist so far to the graphics card, which prepares them while the page goes on building. */
export function early(){
 // As many lamps as there will be in the end (the throat of the Heart Dragon is still to come): the shaders are written for a number of lamps.
 const old=renderer.getRenderTarget(),spare=new T.PointLight('#ff7823',0,9);scene.add(spare);renderer.setRenderTarget(lens.rtScene);
 try{renderer.compile(scene,camera)}catch{}finally{scene.remove(spare);renderer.setRenderTarget(old)}
}
/** Start preparing every material in the background, all at once, while the page goes on building. */
export async function compile(){
 const old=renderer.getRenderTarget();renderer.setRenderTarget(lens.rtScene);
 try{const all=renderer.compileAsync(scene,camera);renderer.setRenderTarget(null);renderer.compile(overlay,camera);await Promise.race([all,new Promise(r=>setTimeout(r,9000))])}catch{}finally{renderer.setRenderTarget(old)}
}
/** Hands every sheet of the whole journey to the graphics card before the train leaves, a handful at a time, each drawn
 *  once into a corner a few points wide. Between the handfuls step(0..1) is awaited. Nothing is left to stutter over later. */
export async function warm(step,parts=14){
 const all=[],hidden=[];let sum=0,had=0;
 for(const root of [scene,overlay])root.traverse(o=>{
  if(!o.visible){hidden.push(o);o.visible=true}
  if(!(o.isMesh||o.isPoints||o.isSprite||o.isLine))return;
  const n=400+(o.geometry?.attributes.position?.count||0);sum+=n;all.push({o,n,mask:o.layers.mask,cull:o.frustumCulled});o.layers.mask=0;o.frustumCulled=false
 });
 try{
  for(let i=0;i<all.length;){
   const now=[];let q=0;while(i<all.length&&q<sum/parts){q+=all[i].n;now.push(all[i++])}
   for(const a of now)a.o.layers.mask=a.mask;
   lens.rtScene.viewport.set(0,0,32,24);renderer.setRenderTarget(lens.rtScene);renderer.render(scene,camera);
   const auto=renderer.autoClear;renderer.autoClear=false;renderer.setRenderTarget(null);renderer.setViewport(0,0,32,24);renderer.render(overlay,camera);renderer.setViewport(0,0,renderer.domElement.width,renderer.domElement.height);renderer.autoClear=auto;
   for(const a of now)a.o.layers.mask=0;
   had+=q;await step(Math.min(1,had/sum))
  }
 }finally{
  for(const a of all){a.o.layers.mask=a.mask;a.o.frustumCulled=a.cull}for(const o of hidden)o.visible=false;
  lens.rtScene.viewport.set(0,0,lens.rtScene.width,lens.rtScene.height)
 }
}
export function render(t,clock,dt,update,foley){
 const v=view(t),x=v.x;if(look.at)closer(v);
 camera.position.set(...v.pos);camera.lookAt(...v.target);
 lens.focus.set(...v.target);lens.focus.y=1.77+v.stop*1.45+4.64*v.roof;lens.o.focusBand=.31+.09*v.open+.084*v.stop+.383*v.roof;lens.o.depthWeight=.59-.45*v.roof+.24*v.open-.62*ease(lastX-23,lastX-1,x);lens.o.farGain=.97-.38*v.open-.46*ease(lastX-23,lastX-1,x);
 lens.focus.y+=v.lift+3.34*v.sky;lens.o.focusBand+=.33*v.sky;lens.o.depthWeight*=1-.86*v.sky;
 lens.o.hazeAmount=(.39-.345*v.air)*(1-.92*v.watch)*(1-.86*v.thrill)*(1-.72*ease(lastX-58,lastX-36,v.far)-.28*ease(lastX-12,lastX-1,v.far));lens.o.farGain*=(1-.7*v.sky)*(1-.86*v.watch)*(1-.5*v.thrill);lens.o.depthWeight*=1-.8*Math.max(v.watch,.7*v.thrill);lens.o.focusBand+=.75*v.watch+.3*v.thrill+.6*ease(lastX-14,lastX,v.far)*(t>=0?1:0);
 lens.o.exposure=.87+.13*Math.min(1.4,glow2);
 fitShadow(lights,new T.Vector3(x,1+v.lift,v.z-2));
 if(!settled){settled=true;settle()}
 camera.updateMatrixWorld();frustum.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
 for(const z of zones)z.node.visible=z.sphere?inPicture(z.sphere):Math.abs(x-z.x)<z.r+v.air*28;
 for(const o of pieces){
  if(foley&&o.kind!=='city'&&t>=o.up&&t-dt<o.up)foley(o);
  const seen=o.up<1e9&&inPicture(o.sphere);if(o.root)o.root.visible=seen;          // a card that never stands is not shown at all
  
  if(!seen&&o.root)continue;
  const p=standing(o,t);
  if(o.last!==p){
   o.last=p;o.apply(crease(leaf,p,o));o.follow?.follow?.(p);
   if(o.glow){const q=smoothstep(.45,.96,p);for(const [m,k] of o.glow){m.visible=q>.02;m.scale.copy(k).multiplyScalar(Math.max(.01,q))}}
  }
  if(o.emit?.length){
   const lit=1.55*smoothstep(.31,.67,(t-o.up)/o.pace)*(1-smoothstep(-.1,.3,t-o.down));
   if(o.lit!==lit){o.lit=lit;for(const light of o.emit)light(lit)}
  }
 }
 lightTime.value=clock;lightTravel.value=t;px.value=res.y;
 const approach=update?.(v)||0;
 storm.uniforms.approach.value=approach;
 storm.step(dt,res.x,res.y,{wind:.29+v.air*.54+.18*Math.sin(clock*.41),focus:camera.position.distanceTo(lens.focus),amount:1,night:.78,zoom:-.65});
 storm.uniforms.clock.value=clock*.68;storm.uniforms.travel.value=.29*clock-.43*Math.cos(clock*.41)+x*.21;
 temp.set(x+5.26*Math.cos(v.heading),1.96+v.lift,v.z-5.26*Math.sin(v.heading));camera.updateMatrixWorld();temp.project(camera);storm.uniforms.warm.value.set(temp.x*.5+.5,temp.y*.5+.5);
 lens.render(clock);
 // Writing in light goes on top of the finished picture, in the colours it is given.
 veilUniforms.tDepth.value=lens.rtScene.depthTexture;veilUniforms.seen.value.copy(res);
 if(overlay.children.some(m=>m.visible)){const auto=renderer.autoClear;renderer.autoClear=false;renderer.setRenderTarget(null);renderer.render(overlay,camera);renderer.autoClear=auto}
}
