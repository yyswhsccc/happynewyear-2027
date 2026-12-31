// Keep the relief and fibre of the original felt samples intact.
import {T,tex,group,put,createPrng,stage} from './paper.js';
import {ease} from './route.js';
const PI=Math.PI,{cos,sin,max,min}=Math,ink='#451721',ivory='#fff4c9',gold='#ffcb39';
function swatch(name){
 const img=new Image();
 img.decoding='async';
 return Object.assign(img,{fetch(){if(!img.src)img.src=new URL(name,import.meta.url).href}})
}
const winter=swatch('./gift-winter.webp'),rainbows=swatch('./gift-rainbows.webp');
/** The wrapping papers are only needed at the first station: they come once the journey can begin. */
export function fetchPaper(){winter.fetch();rainbows.fetch()}
const styles=[
 {base:'#df1531',lid:'#be102f',sash:'#ffbb1d',accent:'#008c69',tag:'#005044',
  scale:[1.97,1.65,1.52],yaw:-.18,pitch:.185},
 {base:'#13c8be',lid:'#ff3873',sash:'#ff3579',accent:'#ffcb24',tag:'#da205f',
  scale:[2.14,1.68,1.57],yaw:.08,pitch:.205},
 {base:'#ffe452',lid:'#ffd927',sash:'#ff4196',accent:'#79d8ff',tag:'#e53077',
  scale:[2.06,1.65,1.54],yaw:.17,pitch:.175}
];
const party=['#ff426b','#ffc423','#7cfff2','#ff83ca','#bb94ff','#fff5a8','#ff8646'];
const mat=(color,roughness=.59)=>new T.MeshStandardMaterial({color,roughness});
const foil=mat('#ffc132',.36),shine=mat('#fff1a4',.35),pearl=mat('#fff9f3',.41);
const mesh=(p,geo,m,...xyz)=>put(p,new T.Mesh(geo,m),...xyz);
const beadGeo=new T.SphereGeometry(1,20,14);
function bead(p,m,x,y,z,r,ry=r,rz=r){
 const o=mesh(p,beadGeo,m,x,y,z);o.scale.set(r,ry,rz);return o
}
function wrapping(i){
 const coat=mat(styles[i].base,.95),paper=i===2?rainbows:winter;
 function dress(){
  if(!paper.naturalWidth)return;
  const image=tex(1024,512,(g,w,h)=>{
   if(i===2)g.drawImage(paper,0,0,w,h);
   else g.drawImage(paper,2,512*i+4,1020,504,0,0,w,h)
  });
  image.wrapS=T.RepeatWrapping;
  image.anisotropy=4;
  coat.color.set(0xffffff);coat.map=image;coat.bumpMap=image;coat.bumpScale=.055;
  coat.emissiveMap=image;coat.emissive.set('#686868');coat.needsUpdate=true
 }
 if(paper.naturalWidth)dress();else paper.addEventListener('load',dress,{once:true});
 return coat
}
// One profile drives the sides, piping, lid, ribbon, and the postcard mask.
// Travelling along it from the left across the near face preserves the print.
function outline(i,d=0){
 const x=19+d,z=11.5+d;
 if(i===1)return Array.from({length:97},(_,j)=>{
  const a=PI*(j/48-.5);return [x*sin(a),z*cos(a),j/48]
 });
 if(!i)return [[-x,z,0],[x,z,1],[x,-z,1.6],[-x,-z,2.6],[-x,z,3.2]];
 const k=4.2;
 return [[-x,z-k,0],[-x+k,z,.13],[x-k,z,.87],[x,z-k,1],[x,-z+k,1.38],
         [x-k,-z,1.51],[-x+k,-z,2.25],[-x,-z+k,2.38],[-x,z-k,2.76]]
}
function wall(parent,i,m,d,y0,y1,inside=false){
 const pos=[],uv=[],faces=[];
 for(const [x,z,u] of outline(i,d)){
  const j=pos.length/3;
  pos.push(x,y0,z,x,y1,z);uv.push(u,0,u,1);
  if(j)faces.push(j-2,j,j-1,j,j+1,j-1)
 }
 let geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 geo.setIndex(faces);if(i!==1)geo=geo.toNonIndexed();geo.computeVertexNormals();
 if(inside)m.side=T.BackSide;
 return mesh(parent,geo,m)
}
function panel(p,i,m,d,y,h){
 const shape=new T.Shape(outline(i,d).slice(0,-1).map(([x,z])=>new T.Vector2(x,-z)));
 const o=mesh(p,new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false}),m,0,y,0);
 o.rotation.x=-PI/2;return o
}
function stripe(p,m,x,y,z,w,h,d){
 return mesh(p,new T.BoxGeometry(w,h,d),m,x,y,z)
}
function cord(p,knots,r,m){
 return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(knots.map(q=>new T.Vector3(...q))),32,r,7,false),m)
}
function badge(p,i,x,y,z){
 const tag=group(p,x,y,z);tag.scale.x=styles[i].scale[1]/styles[i].scale[0];
 const disk=(m,r,h)=>mesh(tag,new T.CylinderGeometry(r,r,.24,64),m,0,0,h).rotation.x=PI/2;
 if(i===1){
  for(let j=0;j<12;j++){
   const a=j*PI/6;
   bead(tag,pearl,3.8*sin(a),3.8*cos(a),.12,1.14,1.9,.41).rotation.z=-a
  }
 }else if(i===2){
  const heart=new T.Shape();
  heart.moveTo(0,-6.6);heart.bezierCurveTo(-13,2,-5.5,8.5,0,4.58);
  heart.bezierCurveTo(5.5,8.5,13,2,0,-6.6);
  const shape=new T.ExtrudeGeometry(heart,{depth:.22,bevelThickness:.05,bevelSize:.1,bevelSegments:2});
  mesh(tag,shape,foil);mesh(tag,shape,mat('#ff3998'),0,0,.25).scale.set(.92,.92,1)
 }
 const r=[4.66,3.98,4.13][i];
 disk(foil,r,.5);disk(shine,r-.22,.65);
 const f=mesh(tag,new T.CircleGeometry(r-.34,80),new T.MeshBasicMaterial({map:seal(styles[i].tag,i)}),0,0,.8);
 f.renderOrder=1;
 return tag
}
function star(g,x,y,r,n=4){
 g.beginPath();
 for(let j=0;j<=2*n;j++){
  const a=j*PI/n,d=j%2?r*(n===4?.28:.48):r;
  g.lineTo(x+d*sin(a),y-d*cos(a))
 }
 g.fill()
}
function finish(g,w,h){
 const a=g.getImageData(0,0,w,h),pixels=a.data,random=createPrng(2717);
 for(let k=0;k<pixels.length;k+=4){
  const delta=14*(random()+random()-1);
  for(let j=0;j<3;j++)pixels[k+j]+=delta
 }
 g.putImageData(a,0,0)
}
function seal(col,index){
 return tex(512,512,(g,w,h)=>{
  g.translate(256,256);
  for(const [r,c] of [[256,'#9f502c'],[251,'#ffe6a0'],[238,'#db9942'],[228,col],[207,'#ffcf65'],[202,col]]){
   g.fillStyle=c;g.beginPath();g.arc(0,0,r,0,2*PI);g.fill()
  }
  g.fillStyle=ivory;
  for(let i=0;i<48;i++){
   g.rotate(PI/24);g.fillRect(-2,-221,4,7)
  }
  for(const side of [-1,1]){
   g.fillStyle=index===2?"#91dcff":ivory;star(g,side*78,-93,14);star(g,side*119,-78,9);
   for(let i=0;i<6;i++){
    g.save();g.translate(side*(27+i*19),148-i*i*2.52);g.rotate(-side*i*.19);g.fillStyle=i%2?gold:ivory;
    g.beginPath();g.ellipse(0,0,6,14,-.66*side,0,PI*2);g.fill();g.restore()
   }
  }
  g.fillStyle=gold;star(g,0,-116,55,5);if(index===2)g.fillStyle="#91dcff";star(g,0,149,14,4);
  g.font='142px Berkshire';g.textAlign='center';g.fillStyle=ink;g.fillText('2027',0,68,356);
  g.fillStyle='#ffe298';g.fillText('2027',0,62,356);finish(g,w,h)
 })
}
// A printed strip turned back onto itself. Separate edge strips catch the light.
function ribbon(parent,knots,width,twist,tone){
 const curve=new T.CatmullRomCurve3(knots.map(p=>new T.Vector3(...p)));
 const pos=[],index=[],hues=[],colour=new T.Color(),N=54;
 const bands=[[-.5,'#a74a17'],[-.465,'#fff1a3'],[-.435,'#c97a26'],[-.403,tone],[-.22,tone],[0,tone],[.19,tone],[.39,tone],[.44,'#ffdd6a'],[.48,'#fff6ae'],[.5,'#bc661f']];
 for(let i=0;i<=N;i++){
  const u=i/N,p=curve.getPointAt(u),v=curve.getTangentAt(u);
  const side=new T.Vector3(...twist(u));
  side.addScaledVector(v,-v.dot(side)).normalize();
  const out=new T.Vector3().crossVectors(side,v);
  for(let j=0;j<bands.length;j++){
   const [f,hue]=bands[j],a=p.clone().addScaledVector(side,width*f).addScaledVector(out,.16*cos(PI*f));
   const id=pos.length/3;
   pos.push(a.x,a.y,a.z);colour.set(hue).multiplyScalar((.91+.19*cos(PI*4*u+.3))*(1+.24*cos(9*f+.4)));
   hues.push(colour.r,colour.g,colour.b);
   if(i&&j){const b=id-bands.length;index.push(b-1,b,id,id,id-1,b-1)}
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 g.setAttribute('color',new T.Float32BufferAttribute(hues,3));g.setIndex(index);g.computeVertexNormals();
 parent.add(new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.49,metalness:.06,side:T.DoubleSide})))
}
// Folded satin. Each loop is a continuous two-sided strip, pinched at its
// roots. The two ends hang over the edge and move with the lid.
function tie(bow,i){
 const pink='#ff3989',blue='#7bddff',mint='#2deac8',lemon='#ffe237';
 const tail=(s,hue,x,fall,wide,depth)=>{
  const a=x*s,b=(x-1)*s;
  ribbon(bow,[[0,1,1],[a*.5,1,4],[a*.86,.55,depth-1.9],[a,.1,depth],
   [a,-1.23,depth+1.2],[b,-fall*.68,depth+1.65],[a+s*1.3,-fall,depth+2.65]],
   wide,u=>[s,-.22,u<.54?-.24:.24],hue)
 };
 if(i===1){
  // A round, multicoloured florist's rosette. The inner loops stand up;
  // the long outer loops rest on the elliptical lid.
  const hues=[pink,lemon,'#ff8935',mint,'#bd76ff','#ff639c',lemon,'#ff5736',blue,'#ff519a'];
  for(let j=0;j<10;j++){
   const a=2*PI*j/10,c=cos(a),s=sin(a);
   const path=[[.4,.95],[7,4.6],[13,6.5],[16.9,4.6],[16.2,2.25],[11,1.08],[1,.72]];
   ribbon(bow,path.map(([r,y])=>[r*c,y,.62*r*s]),4.6,u=>[-s,.3*cos(4*u),c],hues[j])
  }
  for(let j=0;j<6;j++){
   const a=PI*(j+.26)/3,c=cos(a),s=sin(a);
   ribbon(bow,[[.3,1.7],[3.5,8.45],[7.1,10],[9.7,8.57],[8.9,6.42],[4,4.23],[.2,2.4]].map(([r,y])=>[c*r,y,s*r*.73]),4,u=>[-s,.18*sin(5*u),c],hues[(3*j+2)%10])
  }
  for(const s of [-1,1])tail(s,s<0?pink:lemon,10.5,s<0?8.3:6.4,3.6,10.9);
  bead(bow,foil,0,6.3,4,2.6);
  return
 }
 for(const s of [-1,1]){
  const span=i===0?1.19:s===-1?.91:1.39;
  const pts=p=>p.map(([x,y,z])=>[x*s*span,y,z]);
  ribbon(bow,pts([[.25,1,-1],[5,5.6,-2],[10.3,8.97,-2.3],[13.6,8,-1.8],
   [14.35,5.35,-1],[11.7,2.1,0],[6,1.2,.6],[.2,1.7,.6]]),6.5,u=>[s*.17,.38+.53*cos(u*5),1],i?pink:gold);
  ribbon(bow,pts([[.7,2,.8],[4,5.7,1.7],[7.9,6.5,2.4],[9.57,4.42,2.8],
   [7.23,2.25,3.44],[.55,.8,2.36]]),4.5,u=>[s*.16,.56*cos(u*5),1],i?blue:'#ffe063');
  if(!i){
   tail(s,'#03a37a',13,6.9,3.2,10.96);tail(s,gold,9.1,8.84,4.96,11.53)
  }else{
   tail(s,s===1?pink:blue,s===1?13:6,s===1?10:7.35,4.7,11.85)
  }
 }
 bead(bow,mat(i?'#ff4189':'#f59212'),0,2.57,2.88,2.84,2.54,3.18);
 if(i===2){
  for(let j=0;j<6;j++)bead(bow,pearl,1.66*sin(j*PI/3),2.58+1.66*cos(j*PI/3),5.9,1.04);
  bead(bow,mat('#79ddff'),0,2.58,6.65,1.18)
 }else{
  for(const s of [-1,1])for(let j=0;j<2;j++){
   bead(bow,mat(j?'#059568':'#016249'),s*(2.87+.37*j),2.77+1.35*j,5.36,2.43,.87,.5).rotation.z=s*(.48*j-.12)
  }
  const red=mat('#f41746',.22);
  for(let j=0;j<3;j++)bead(bow,red,1.24*sin(2*j*PI/3),2.39+1.24*cos(2*j*PI/3),6.3,1.18)
 }
}
function present(i){
 const style=styles[i],root=group(),lid=group(root),x=[0,0,-5.4][i];
 const bow=group(lid,x,5.55,i===1?0:1.56);
 const lining=mat('#ffbf73'),rim=mat(style.lid),sash=mat(style.sash),accent=mat(style.accent);
 const coat=wrapping(i);
 wall(root,i,coat,0,-20,4);
 wall(root,i,lining,-.2,-19.99,3.99,true);
 panel(root,i,foil,.1,-20.06,.38);
 wall(root,i,shine,.07,3.75,4.08);
 wall(root,i,foil,.05,-19.8,-19.4);
 const seam=wall(root,i,new T.MeshBasicMaterial({color:'#fff0a8',transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}),.95,3.2,4.9);seam.renderOrder=3;
 wall(lid,i,rim,.69,.01,5.15);panel(lid,i,rim,.69,5.1,.25);
 panel(lid,i,foil,.55,.02,.21);
 for(const y of [.05,4.94])wall(lid,i,foil,.77,y,y+.29);
 for(const y of [.48,4.58])wall(lid,i,shine,.79,y,y+.083);
 wall(lid,i,accent,.74,1.03,4.12);
 const beads=[pearl,foil,mat('#ff72ab'),mat('#8feeff'),mat('#ffde39')];
 for(let j=-9;j<=9;j++){
  const a=j*.147;
  const X=i===1?19.94*sin(a):j*(i===0?2:1.61),Z=i===1?12.46*cos(a):12.39;
  if(i===1){
   bead(lid,beads[(j+10)%5],X,2.53,Z,.91);
   bead(lid,pearl,X,.24,Z,.56)
  }else{
   bead(lid,j%2?pearl:foil,X,2.53,Z,j%2?.36:.62)
  }
 }
 if(i!==1){
  const w=i?4.85:5.96;
  for(const [p,y,z,h] of [[root,-8,11.6,23.9],[lid,2.63,12.99,5.26]]){
   stripe(p,sash,x,y,z,w,h,.23);
   for(const s of [-1,1]){
    stripe(p,foil,x+s*(w/2-.18),y,z+.15,.27,h,.12);
    stripe(p,shine,x+s*(w/2-.52),y,z+.15,.09,h,.08)
   }
  }
  stripe(lid,sash,x,5.42,0,w,.15,24.58);
  stripe(lid,sash,0,5.56,0,39.27,.14,w)
 }else{
  stripe(lid,sash,0,5.49,0,5.7,.21,24.63)
 }
 tie(bow,i);
 const mount=group(root,x,1.46,12.19);
 for(const s of [-1,1])cord(mount,[[s*.49,0,0],[s*.68,-1.7,.1],[s*1.74,-5,.25],[s*1.81,-6.5,.29]],.1,foil);
 badge(mount,i,0,-10.2,.44);
 root.scale.set(...style.scale);
 return {root,lid,bow,seam,home:bow.position.clone(),plate:mount,style,lip:outline(i).filter(v=>v[2]<=1)}
}
function makeBox(){
 const root=group(),sets=styles.map((_,i)=>present(i));
 return {root,change(i){
  for(const [j,p] of sets.entries()){
   if(j===i)root.add(p.root);else p.root.removeFromParent()
  }
  this.current=sets[i]
 }}
}
// Each station opens its present in its own way, and none of them dawdles.
// 0: it glows, the bow lets go by itself. 1: it gathers out of lights over the river, the
// bow is stuck, two lights pull it tight until it gives. 2: the ribbon leaps off in one arc.
const extra=[.4,.86,.32],untied=extra.map(q=>1.06+q-.42);
export const launchAt=i=>1.52+extra[i],openTime=i=>2.69+extra[i],liftAt=i=>1.17+extra[i],untieAt=i=>untied[i];
let scene,camera,renderer,model,light,stars,halo,contact,station,extras;
const curve=(p,q)=>{const k=max(0,min(p.length-1.0001,q*(p.length-1))),i=Math.floor(k),u=k-i,a=p[max(0,i-1)],b=p[i],c=p[i+1],d=p[min(p.length-1,i+2)];
 return b.map((_,j)=>.5*(2*b[j]+(c[j]-a[j])*u+(2*a[j]-5*b[j]+4*c[j]-d[j])*u*u+(3*b[j]-a[j]-3*c[j]+d[j])*u*u*u))};
// The way each ribbon end travels, in the picture's own hundredths.
const ways=[
 [[[0,13],[-10,21],[-23,20],[-31,4],[-27,-18],[-34,-48]],[[0,13],[9,23],[21,24],[31,10],[28,-14],[37,-48]]],
 [[[0,13],[-14,24],[-30,23],[-36,8],[-30,-12],[-39,-48]],[[0,13],[14,25],[29,25],[37,10],[31,-10],[40,-48]]],
 [[[-9,13],[-24,20],[-30,32],[-12,37],[14,33],[34,14],[30,-12],[42,-50]],[[-9,13],[-4,24],[10,30],[26,24],[33,6],[26,-14],[33,-48]]]
];
function garnish(flare){
 const rnd=createPrng(611),o=new T.Object3D(),c=new T.Color(),root=group(scene);
 // Satin that follows a path: its tail is always where its head has been.
 const strands=['#ffc93c','#ffd75e'].map((hue,k)=>{
  const n=46,pos=new T.BufferAttribute(new Float32Array((n+1)*6),3),ix=[],uv=[];
  for(let i=0;i<=n;i++){uv.push(i/n,0,i/n,1);if(i){const a=i*2;ix.push(a-2,a-1,a,a,a-1,a+1)}}
  const g=new T.BufferGeometry();g.setAttribute('position',pos);g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);
  const print=tex(8,64,(x,w,h)=>{const f=x.createLinearGradient(0,0,0,h);f.addColorStop(0,'#a45d14');f.addColorStop(.07,'#fff3b4');f.addColorStop(.16,hue);f.addColorStop(.5,'#ffe48a');f.addColorStop(.84,hue);f.addColorStop(.93,'#fff3b4');f.addColorStop(1,'#a45d14');x.fillStyle=f;x.fillRect(0,0,w,h)});
  const m=put(root,new T.Mesh(g,new T.MeshStandardMaterial({map:print,emissive:'#6b3f08',emissiveIntensity:.5,roughness:.5,side:T.DoubleSide})));m.frustumCulled=false;
  return (at,w,visible)=>{m.visible=visible;if(!visible)return;let p=at(0);
   for(let i=0;i<=n;i++){const q=at(min(1,(i+1)/n)),dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1,tw=.35+.65*Math.abs(cos(i*.17+(p[3]||0))),y=w*tw*(i>n-3?1-(i-n+3)*.12:1);
    pos.setXYZ(i*2,p[0]-dy/l*y,p[1]+dx/l*y,p[2]+y*.7);pos.setXYZ(i*2+1,p[0]+dy/l*y,p[1]-dx/l*y,p[2]-y*.7);p=q}
   pos.needsUpdate=true;g.computeVertexNormals()}
 });
 // Folded paper butterflies: two wings, one crease.
 const wing=new T.Shape();wing.moveTo(0,0);wing.bezierCurveTo(1.2,2.6,3.9,3.5,4.1,1.7);wing.bezierCurveTo(4.2,.5,2.8,.1,2.2,-.1);wing.bezierCurveTo(3.4,-.6,3,-2.6,1.7,-2.4);wing.bezierCurveTo(.8,-2.2,.3,-1,0,0);
 const wingGeo=new T.ShapeGeometry(wing,8),flies=Array.from({length:16},(_,i)=>{
  const g=group(root),hue=party[(i*3)%party.length],print=tex(64,64,(x,w,h)=>{const f=x.createRadialGradient(4,32,3,10,32,58);f.addColorStop(0,'#fff7d8');f.addColorStop(.42,hue);f.addColorStop(1,party[(i*3+2)%party.length]);x.fillStyle=f;x.fillRect(0,0,w,h);x.fillStyle='#fffbe6';for(const [a,b,k] of [[42,18,5],[50,28,3.4],[32,46,4]]){x.beginPath();x.arc(a,b,k,0,7);x.fill()}});
  const m=new T.MeshStandardMaterial({map:print,emissiveMap:print,emissive:0xffffff,emissiveIntensity:.42,side:T.DoubleSide,roughness:.9});
  const uv=wingGeo.attributes.uv,at=wingGeo.attributes.position;if(!i)for(let j=0;j<uv.count;j++)uv.setXY(j,at.getX(j)/4.4,(at.getY(j)+2.7)/6.4);
  const right=put(g,new T.Mesh(wingGeo,m)),left=put(g,new T.Mesh(wingGeo,m));mesh(g,new T.CapsuleGeometry(.24,2.3,4,8),mat('#5c2a3f'));
  return {g,right,left,a:PI*(.06+.88*((i*.618)%1)),v:24+26*rnd(),d:rnd()*.3,s:.72+.75*rnd(),k:rnd()*6}});
 const bits=new T.InstancedMesh(new T.PlaneGeometry(1.5,.95),new T.MeshBasicMaterial({side:T.DoubleSide}),70);bits.frustumCulled=false;root.add(bits);
 const seeds=Array.from({length:110},()=>[rnd(),rnd(),rnd(),rnd()]);for(let i=0;i<70;i++)bits.setColorAt(i,c.set(party[i%party.length]));
 // Six-armed ice for the river station.
 const ice=[];for(let k=0;k<6;k++){const arm=new T.Shape([[-.09,0],[.09,0],[.09,.75],[.42,1.05],[.35,1.17],[.09,.98],[.07,1.7],[-.07,1.7],[-.09,.98],[-.35,1.17],[-.42,1.05],[-.09,.75]].map(([x,y])=>new T.Vector2(x*cos(k*PI/3)-y*sin(k*PI/3),x*sin(k*PI/3)+y*cos(k*PI/3))));ice.push(arm)}
 const flakes=new T.InstancedMesh(new T.ShapeGeometry(ice),new T.MeshBasicMaterial({color:'#e9fbff',side:T.DoubleSide}),34);flakes.frustumCulled=false;root.add(flakes);
 const motes=Array.from({length:30},(_,i)=>{const m=put(root,new T.Sprite(new T.SpriteMaterial({map:flare,color:['#ffe9a8','#a6f3ff','#ffc6ef'][i%3],transparent:true,depthWrite:false,blending:T.AdditiveBlending})));return m});
 return {strands,flies,bits,flakes,motes,seeds,o}
}
const canvas=document.querySelector('#parcel'),stock=document.querySelector('#stock');
function sources(){
 scene=new T.Scene();camera=new T.OrthographicCamera(-50,50,37.5,-37.5,1,260);
 camera.position.z=140;
 renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
 renderer.setClearColor(0,0);
 scene.add(new T.HemisphereLight('#fff3df','#ffd2d9',1.64));
 put(scene,new T.DirectionalLight('#fff3d6',2.14),-44,54,52);
 put(scene,new T.DirectionalLight('#f6deff',1.16),42,23,12);
 light=put(scene,new T.PointLight('#ffb227',0,58),0,12,2);
 model=makeBox();scene.add(model.root);
 const flare=tex(256,256,g=>{
  const grad=g.createRadialGradient(128,128,0,128,128,126);
  grad.addColorStop(0,'white');grad.addColorStop(.25,'#ffffff9a');grad.addColorStop(.68,'#ffffff21');grad.addColorStop(1,'#ffffff00');
  g.fillStyle=grad;g.fillRect(0,0,256,256)
 });
 function glow(parent,x,y,z,w,h,color,opacity,normal=false){
  const m=put(parent,new T.Sprite(new T.SpriteMaterial({map:flare,color,opacity,transparent:true,depthWrite:false,blending:normal?T.NormalBlending:T.AdditiveBlending})),x,y,z);
  m.scale.set(w,h,1);return m
 }
 contact=glow(scene,0,-34,-30,103,13,'#090718',.9,true);
 halo=glow(model.root,0,14,6,96,58,'#ffad31',0);extras=garnish(flare);
 const rnd=createPrng(927),spark=new T.Shape();
 for(let j=0;j<8;j++){const r=j%2?.245:1,a=j*PI/4;spark[j?'lineTo':'moveTo'](sin(a)*r,cos(a)*r)}
 const starMesh=new T.ExtrudeGeometry(spark,{depth:.091,bevelEnabled:false});
 stars=Array.from({length:85},(_,i)=>{
  const a=rnd()*PI,h=14+rnd()*24,s=.26+.97*rnd();
  const m=put(scene,new T.Mesh(starMesh,new T.MeshBasicMaterial({color:party[i%party.length]})));
  if(i%3===0)glow(m,0,0,-.1,8,8,'#ffa133',.68);
  return {m,x:(rnd()-.5)*49,vx:cos(a)*(20+25*rnd()),vy:h+18*sin(a),delay:rnd()*.24,s,a}
 })
}
let unavailable=false;
export function warmGift(){
 if(unavailable)return false;
 fetchPaper();
 try{
  if(!scene){sources();model.change(0);station=0;renderer.compile(scene,camera)}
  return !renderer.getContext().isContextLost()
 }catch(error){
  // In a constrained browser, the photograph controls must still work.
  unavailable=true;clearGift();console.warn('Gift renderer unavailable',error);return false
 }
}
export function showGift(i){
 if(!warmGift())return false;
 if(station!==i){station=i;model.change(i)}
 const w=Math.min(1504,Math.max(600,Math.round(stage.clientWidth*Math.min(2,devicePixelRatio)/4)*4));
 if(canvas.width!==w)renderer.setSize(w,w*.75,false);
 canvas.hidden=false;stock.style.visibility='hidden';drawGift(0);return true
}
export function clearGift(){
 canvas.hidden=true;stock.style.visibility='';stock.style.clipPath=''
}
export function drawGift(t){
 if(canvas.hidden)return;
 const {root,lid,bow,plate,style,lip,seam,home}=model.current,i=station,e=extra[i],T0=t-e;
 // T0 is the shared clock from the moment the lid gives way.
 const born=i===1?ease(.12,.56,t):1,land=i===1?1:ease(0,.51,t),lift=ease(1.06,1.47,T0),flight=ease(1.27,2.02,T0),drop=ease(1.84,2.58,T0);
 const settle=max(0,t-.435),bounce=2.84*Math.exp(-6.8*settle)*sin(16*settle)*(i===1?.5:1);
 const inside=ease(.5,1.06+e,t),pulse=ease(.7,1.0,t)*(1-lift);
 // At the river the lid tries twice and the bow holds it down.
 const hop=(a,b)=>{const u=(t-a)/(b-a);return u>0&&u<1?sin(PI*u)*(1-.35*u):0};
 const stuck=i===1?hop(.72,.94)+1.2*hop(.98,1.2):0,strain=i===1?ease(1.12,untied[1],t)*(1-ease(untied[1],untied[1]+.05,t)):0;
 const side=i===1?-1:1,free=ease(untied[i],untied[i]+.26,t),gone=max(0,(t-untied[i]-.1)/.62);
 root.position.set(0,1.02-79*(1-land)+bounce-61*drop,0);
 root.scale.set(...style.scale).multiplyScalar(max(.001,born*(1+.22*sin(PI*born)*(i===1?1:0))));
 root.rotation.set(style.pitch+.06*(1-land)+.055*drop,style.yaw+side*(.42*(1-land)+.08*drop)+(1-born)*2.4,.058*(1-land)+(.02*pulse+.022*strain)*sin(23*t));
 // The cap leaves independently, even while the box drops below the prints.
 lid.position.set(-side*21*flight,2.42+1.5*stuck+6.7*lift+38*flight+61*drop/style.scale[1]+.5*pulse*sin(36*t),-5*flight);
 lid.rotation.set(-.14*lift-.41*flight,.4*flight,side*(.1*lift+.49*flight+.03*pulse*sin(29*t))+.045*stuck*(t<.96?1:-1));
 // The bow: squeezed while it holds, stretched while it is pulled, then it lets go.
 bow.scale.set(1+.26*strain+.05*stuck-.45*free,1-.2*strain-.12*stuck-.3*free,1);
 bow.position.set(home.x+side*(5*free+9*gone),home.y+4*sin(PI*min(1,gone*1.4))-34*gone*gone-(61*drop+38*flight)*free*.3,home.z+7*free);
 bow.rotation.set(1.1*gone,0,.034*bounce+.03*strain*sin(61*t)-side*(1.25*free+1.6*gone));bow.visible=gone<1.5;
 const tick=max(0,Math.floor(12*(t-.43))/12);
 plate.rotation.z=side*(-.055+.18*sin(14*tick)*Math.exp(-4.6*tick));
 contact.material.opacity=.88*land*born*(1-drop);
 seam.material.opacity=min(1,(.75*inside*(.7+.3*sin(t*17))+.7*stuck)*(1-ease(1.3,1.7,T0)));
 garnishing(t,T0,i,strain,born);
 const power=ease(1.11,1.54,T0)*(1-ease(1.62,2.22,T0))+.26*inside*(1-lift);
 light.intensity=440*power;halo.material.opacity=1.17*power;
 for(const {m,x,vx,vy,delay,s,a} of stars){
  const u=T0-1.16-delay;
  m.visible=u>0&&u<1.28;
  if(!m.visible)continue;
  m.position.set(x+vx*u,6.9+vy*u-31*u*u,7+u*20);
  m.scale.setScalar(s*ease(0,.12,u)*(1-ease(.55,1.26,u))*(.83+.17*cos(23*u+a)));
  m.rotation.set(0,u*4+a,a+u*4.8)
 }
 renderer.render(scene,camera);
 if(t>=launchAt(i)){
  // Project the near wall into the full-frame DOM, masking the bottom of the prints.
  const rim=lip.map(([x,z])=>{
   const p=new T.Vector3(x,4.06,z).applyMatrix4(root.matrixWorld).project(camera);
   return [(p.x+1)*50,(1-p.y)*37.5]
  });
  const line=rim.reverse().map(([x,y])=>x.toFixed(2)+'% '+y.toFixed(2)+'cqw');
  stock.style.clipPath='polygon(0 0,100% 0,100% '+rim[0][1]+'cqw,'+line.join(',')+',0 '+rim[rim.length-1][1]+'cqw)';
  stock.style.visibility='visible'
 }else stock.style.visibility='hidden'
}
function garnishing(t,T0,i,strain,born){
 const {strands,flies,bits,flakes,motes,seeds,o}=extras,t0=untied[i],way=ways[i];
 // Ribbon: slack, then taut between two lights at the river; afterwards it glides away.
 const off=(t-t0)/(i===1?1.5:i===2?1.35:1.3),len=i===2?.46:.38;
 strands.forEach((draw,k)=>{
  const s=k?1:-1;
  if(i===1&&off<=0){const a=ease(1.0,1.2,t),far=[s*(27+7*strain),17+3*strain+1.1*strain*sin(47*t+k)];
   draw(u=>[s*2+(far[0]-s*2)*u*a,13+(far[1]-13)*u-9*(1-strain)*sin(PI*u)*a+.3*strain*sin(u*20+t*60),32,u*3],1.15,a>.02)}
  else draw(u=>{const q=max(0,min(1,off*1.32-(1-u)*len)),p=curve(way[k],q);return [p[0]+1.2*sin(q*15+t*5+k),p[1]+.8*cos(q*12+k*2),32-k*2,q*11+t*3]},1.25,off>0&&off<1.12)
 });
 const go=T0-1.14;
 for(const {g,right,left,a,v,d,s,k} of flies){
  const u=go-d;g.visible=u>0&&u<1.75;if(!g.visible)continue;
  const f=(1-Math.exp(-2.1*u))/1.05,flap=1.05*sin(u*21+k)-.15;
  g.position.set(cos(a)*v*f*1.45+3*sin(u*4.4+k),8+sin(a)*v*f*1.12+2.4*sin(u*6+k)+3*u,38);
  g.scale.setScalar(s*ease(0,.18,u)*(1-ease(1.35,1.75,u)));g.rotation.set(-.35+.25*sin(u*5+k),0,(cos(a)>0?-1:1)*.5+.3*sin(u*3.4+k));
  right.rotation.y=-flap;left.rotation.y=PI+flap
 }
 for(let n=0;n<70;n++){const [r1,r2,r3,r4]=seeds[n],u=go-r4*.2,f=(1-Math.exp(-2.6*max(0,u)))/1.3;
  o.position.set((r1-.5)*112*f,8+(18+44*r2)*f-22*u*u,20+r3*14);o.rotation.set(u*(7+9*r3)+r1*6,u*8*r2+r4*6,u*5+r2*6);o.scale.setScalar(u>0&&u<1.8?(.6+.7*r3)*(1-ease(1.3,1.8,u)):.0001);o.updateMatrix();bits.setMatrixAt(n,o.matrix)}
 bits.instanceMatrix.needsUpdate=true;bits.visible=go>0&&go<2.1;
 flakes.visible=i===1&&go>0&&go<2.1;
 if(flakes.visible){for(let n=0;n<34;n++){const [r1,r2,r3,r4]=seeds[n+70],u=go-r4*.25,f=(1-Math.exp(-2*max(0,u)))/1.05;
  o.position.set((r1-.5)*98*f+3*sin(u*3+n),8+(14+34*r2)*f-7*u*u,24+r3*12);o.rotation.set(.5*sin(u*3+n),.7*cos(u*2.6+n),u*(1.5+2*r3)+n);o.scale.setScalar(u>0&&u<1.85?(.9+1.5*r3)*ease(0,.15,u)*(1-ease(1.4,1.85,u)):.0001);o.updateMatrix();flakes.setMatrixAt(n,o.matrix)}
  flakes.instanceMatrix.needsUpdate=true}
 // Lights come together over the water and become the box; two of them stay to help.
 motes.forEach((m,n)=>{
  m.visible=i===1&&t<untied[1]+.35&&(n<2||t<.8);if(!m.visible)return;
  const [r1,r2,r3]=seeds[n+20],q=ease(r3*.16,.42+r3*.14,t),w=1-q,a=r1*6.283+t*4;
  if(n<2&&t>.8){const s=n?1:-1,b=ease(.8,1.08,t);m.position.set(s*(27+7*strain)*b,17+3*strain+1.1*strain*sin(47*t+n),46);m.scale.setScalar(10+5*strain+2*sin(t*30));m.material.opacity=1-ease(untied[1],untied[1]+.32,t);return}
  m.position.set(cos(a)*(16+44*r2)*w,-24+sin(a)*15*w+30*q*q,44);m.scale.setScalar(3+6*r3+5*sin(PI*q));m.material.opacity=ease(0,.1,t)*(1-ease(.56,.8,t))
 })
}
