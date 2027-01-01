// Flat pictures, stuffed. A cut-out's own outline is inflated into a closed cushion
// (a soap film over the silhouette), so towers come out round and bodies plump from
// every side. A short pile of wool grows out of it. Nothing here is a flat card.
import {T,put,small,createPrng} from './paper.js';
const {sqrt,max,min,floor,round,PI}=Math;
const pictures=new Map(),textures=new Map();
export async function load(files){
 await Promise.all(files.map(async f=>{
  if(pictures.has(f))return;
  // A picture that will not come leaves one house out. It never holds up the card.
  for(let k=0;k<3;k++)try{
   const im=new Image();im.src=new URL(f,import.meta.url).href+(k?'?again='+k:'');await im.decode();pictures.set(f,im);return
  }catch{await new Promise(r=>setTimeout(r,250*(k+1)))}
  const none=document.createElement('canvas');none.width=none.height=8;pictures.set(f,none)
 }))
}
export function texture(f){
 if(!textures.has(f)){
  const t=new T.Texture(pictures.get(f));t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;textures.set(f,t)
 }
 return textures.get(f)
}
const probe=document.createElement('canvas'),pen=probe.getContext('2d',{willReadFrequently:true});
// Unpacked once for measuring: a compressed picture would be unpacked again for every pose cut from it.
const opened=new Map();
function open(f){
 if(!opened.has(f)){const im=pictures.get(f),c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d',{willReadFrequently:true}).drawImage(im,0,0);opened.set(f,c)}
 return opened.get(f)
}
const FINE=4;
/** Thickness over a picture, in units of its height. region: [x, y, w, h] in 0..1. */
function film(f,region,n){
 const im=open(f),[rx,ry,rw,rh]=region,W=im.width*rw,H=im.height*rh;
 const ny=n,nx=max(12,round(n*W/H)),w=nx+3,h=ny+3,P=nx*FINE+1,Q=ny*FINE+1;
 probe.width=P;probe.height=Q;pen.clearRect(0,0,P,Q);
 pen.drawImage(im,im.width*rx,im.height*ry,W,H,0,0,P,Q);
 const px=pen.getImageData(0,0,P,Q).data,on=new Uint8Array(w*h),u=new Float32Array(w*h);
 // Is the picture solid at this point of the grid? Fractions welcome.
 const solid=(i,j)=>{const a=round(i*FINE),b=round(j*FINE);return a>=0&&b>=0&&a<P&&b<Q&&px[4*(b*P+a)+3]>150};
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)on[(j+1)*w+i+1]=solid(i,j)?1:0;
 // Over-relaxed solve of the film, then its square root: a disc gives a sphere.
 const cells=[];for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++)if(on[j*w+i])cells.push(j*w+i);
 const L=Int32Array.from(cells);for(let k=0;k<210;k++)for(let q=0;q<L.length;q++){const a=L[q];u[a]+=1.86*((u[a-1]+u[a+1]+u[a-w]+u[a+w]+4)*.25-u[a])}
 return {nx,ny,aspect:W/H,solid,at:(i,j)=>sqrt(max(0,u[(j+1)*w+i+1]))/ny,on:(i,j)=>i>=0&&j>=0&&i<=nx&&j<=ny&&on[(j+1)*w+i+1]===1}
}
/** cap: greatest half thickness, height units. swell: 1 is as round as it is wide.
 * tuck: how many cells the flanks reach inward for their colour, past a painted rim light. */
export function cushion(f,region,{n=48,swell=.8,cap=.24,tuck=0}={}){
 const s=film(f,region,n),{nx,ny}=s,[rx,ry,rw,rh]=region,pos=[],uv=[],ix=[],id=new Map();
 const thick=(i,j)=>{const t=s.at(i,j)*swell;return cap*Math.tanh(t/cap)};
 // A grid point just outside is drawn in to the cut edge. There the two halves share
 // one seam vertex, so the body is closed and nothing frays when seen from the side.
 function seam(i,j){
  let a=0,b=0,k=0;for(let y=-1;y<2;y++)for(let x=-1;x<2;x++)if(s.on(i+x,j+y)){a+=i+x;b+=j+y;k++}
  a/=k;b/=k;let t=0;while(t<.92&&!s.solid(i+(a-i)*t,j+(b-j)*t))t+=.06;
  t=min(.95,t+.1);return [i+(a-i)*t,j+(b-j)*t]
 }
 function vertex(i,j,side){
  const inside=s.on(i,j),key=(inside?side:0)+3*(j*(nx+1)+i);
  if(!id.has(key)){
   const [x,y]=inside?[i,j]:seam(i,j);id.set(key,pos.length/3);
   let X=x,Y=y;
   if(tuck){
    let a=0,b=0;for(let v=-2;v<3;v++)for(let u=-2;u<3;u++)if(s.on(i+u,j+v)){a+=u*s.at(i+u,j+v);b+=v*s.at(i+u,j+v)}
    const l=Math.hypot(a,b)||1,k=tuck*max(0,1-s.at(i,j)/.13);if(s.solid(x+a/l*k,y+b/l*k)){X+=a/l*k;Y+=b/l*k}
   }
   pos.push((x/nx-.5)*s.aspect,1-y/ny,inside?side*thick(i,j):0);uv.push(rx+rw*X/nx,1-ry-rh*Y/ny)
  }
  return id.get(key)
 }
 for(const side of [1,-1])for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
  if(!(s.on(i,j)||s.on(i+1,j)||s.on(i,j+1)||s.on(i+1,j+1)))continue;
  const a=vertex(i,j,side),b=vertex(i+1,j,side),c=vertex(i,j+1,side),d=vertex(i+1,j+1,side);
  side>0?ix.push(a,c,b,b,c,d):ix.push(a,b,c,b,d,c)
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.setIndex(ix);g.computeVertexNormals();
 g.userData.front=(x,y)=>{const i=min(nx,max(0,round((x/s.aspect+.5)*nx))),j=min(ny,max(0,round((1-y)*ny)));return thick(i,j)};
 return g
}
const rand=createPrng(4471),wool=(()=>{
 const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),d=g.createImageData(128,128);
 for(let i=0;i<d.data.length;i+=4){const v=rand()**.8*255;d.data.set([v,rand()*255,rand()*255,255],i)}
 g.putImageData(d,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t
})();
// One plain shadow for everything stuffed: its shape is the cushion, not the picture.
export const umbra=new T.MeshDepthMaterial({side:T.FrontSide});
export const breath={value:0};
export const upload=r=>{opened.clear();textures.forEach(t=>r.initTexture(t))};
// The bend is shared by skin and pile: a tail that sweeps, a head that nods.
const bend=`uniform float clock;uniform vec4 life;
 vec3 alive(vec3 p){float t=max(0.,-p.x-life.z);p.z+=life.x*t*t*sin(clock*2.3);p.y+=life.x*.42*t*t*(1.+sin(clock*2.3+1.2));
 float h=max(0.,p.x-life.w);p.y+=life.y*h*h*sin(clock*1.7);p.z+=life.y*.8*h*h*cos(clock*.9);return p;}`;
function live(m,uniforms){
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,uniforms);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+bend).replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed=alive(transformed);');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float self;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*self;')
 };m.customProgramCacheKey=()=>'plush';return m
}
function pile(m,uniforms,layers){
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,uniforms,{wool:{value:wool}});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float shell;uniform float reach;varying float tip;varying vec2 root;\n'+bend)
   .replace('#include <begin_vertex>',`float lay=shell;tip=lay;root=position.xy;
    vec3 transformed=alive(position+normalize(normal)*reach*lay+vec3(0.,-.32*reach*lay*lay,0.));`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D wool;uniform float self,density;varying float tip;varying vec2 root;')
   .replace('#include <alphatest_fragment>',`if(diffuseColor.a<.42)discard;
    vec3 w=texture2D(wool,root*density).rgb;float tuft=texture2D(wool,root*density*.13).g;
    float strand=w.r*(.72+.5*tuft);diffuseColor.a=smoothstep(tip*.92,tip*.92+.22,strand)*(1.-.45*tip);
    if(diffuseColor.a<.02)discard;diffuseColor.rgb*=.70+.46*tip+.16*(w.b-.5);`)
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance*=.5*(1.-tip);totalEmissiveRadiance+=diffuseColor.rgb*self;')
 };m.customProgramCacheKey=()=>'pile';return m
}
function shells(g,k){
 const s=new T.InstancedBufferGeometry();s.index=g.index;for(const n of ['position','normal','uv'])s.setAttribute(n,g.attributes[n]);
 s.setAttribute('shell',new T.InstancedBufferAttribute(new Float32Array(Array.from({length:k},(_,i)=>(i+1)/k)),1));s.instanceCount=k;return s
}
// The same picture sits on several roofs: each pose is cut once and shared.
const made=new Map(),coats=new Map();
function cut(f,r,o){const k=f+r+JSON.stringify(o);if(!made.has(k))made.set(k,cushion(f,r,o));return made.get(k)}
function coat1(g,k){if(!coats.has(g))coats.set(g,{});return coats.get(g)[k]??=shells(g,k)}
/** A stuffed picture standing on y = 0. The mesh is scaled by its height. */
export function plush(parent,file,height,{region=[0,0,1,1],cells=null,light=null,self=.16,fur=.012,layers=6,density=15,life=[0,0,9,9],cast=true,...shape}={}){
 const cuts=(cells||[region]).map(r=>cut(file,r,shape)),k=small?max(2,layers>>1):layers;
 const uniforms={clock:breath,life:{value:new T.Vector4(...life)},self:{value:self},reach:{value:fur},density:{value:density}};
 const map=texture(file),lit=light?{emissiveMap:texture(light),emissive:0xffffff,emissiveIntensity:0}:{};
 const skin=live(new T.MeshStandardMaterial({map,roughness:1,...lit}),uniforms);
 const body=put(parent,new T.Mesh(cuts[0],skin));body.scale.setScalar(height);body.castShadow=cast;body.customDepthMaterial=umbra;body.receiveShadow=true;
 let coat;
 if(fur){
  const hairs=cuts.map(g=>coat1(g,k));
  coat=put(body,new T.Mesh(hairs[0],pile(new T.MeshStandardMaterial({map,transparent:true,depthWrite:false,roughness:1,...lit}),uniforms,k)));
  coat.frustumCulled=false;coat.receiveShadow=true;coat.renderOrder=1;
  body.userData.cell=i=>{if(body.geometry!==cuts[i]){body.geometry=cuts[i];coat.geometry=hairs[i]}}
 }else body.userData.cell=i=>{body.geometry=cuts[i]};
 body.userData.coat=coat;body.userData.tint=c=>{skin.color.set(c);coat?.material.color.set(c)};
 if(light)body.userData.setGlow=v=>{skin.emissiveIntensity=v;if(coat)coat.material.emissiveIntensity=v};
 return body
}
/** Cells of a sheet, row by row. */
export const sheet=(cols,rows)=>Array.from({length:cols*rows},(_,i)=>[(i%cols)/cols,floor(i/cols)/rows,1/cols,1/rows]);
