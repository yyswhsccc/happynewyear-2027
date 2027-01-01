// Folded roofs and coloured terraces. Reuse one cut per design across the
// skyline, with separate strings on the near gables and the pots.
import {T,Cut,Garland,group,piece,zone,scene,createPrng,snow,dice} from './paper.js';
import {rail,cut,moved} from './route.js';
import {taken} from './landmarks/landmarks.js';
import {goldbarHas} from './goldbar.js';
import {passing,liesToward} from './pageturn.js';

const {sin,cos,PI}=Math;
const amber='#ffb733',gold='#ffd985',ivory='#fff1bd',ink='#261d49';
const jewel=['#ff315c','#ff8420','#ffe851','#4bf38d','#48caff','#eb82ff'];
const paints=['#ec3b65','#3589bf','#ec9447','#18a795','#c34fbb','#ed604b','#6975dc','#69b455','#f081b4','#087da2','#d84543','#c56d3c'];
const glaze=['#1e8297','#b62769','#4d48a5','#bb304a','#2759ae','#408374','#c04788','#6e318a','#018a83','#ce5c31','#297577','#ab2955'];
const islands=[
 ['#562358','#b54483','#fa80ac','#ffc4ce'],['#10435a','#066d81','#0db5af','#97f2d3'],
 ['#472b75','#7851a9','#b687eb','#f2cbff'],['#793350','#c95056','#ff926a','#ffddb3'],
 ['#143477','#336bb1','#6eb4eb','#c3edff'],['#124453','#29835b','#89c675','#e3fac2']
];
export const palette=k=>islands[Math.abs(Math.floor(k))%islands.length];
export const housePaint=k=>paints[k%paints.length];
export function hill(c,x,y,z,w,h,phase,muted=false){
 const bias=.145*sin(phase*37),pal=palette(phase),pow=1.1+.39*cos(phase*3.45);
 // Rounded, scalloped and peaked ridges, each with its own offset snow line.
 function band(i){
  const pts=[],m=35;
  for(let j=0;j<=m;j++){
   const u=j/m,v=u+bias*sin(PI*u),a=sin(PI*v);
   const f=Math.pow(Math.max(0,a),pow)*(.885+.062*sin(v*(8+phase%4*3)+phase)+.048*cos(23*v-i*.65));
   pts.push([(u-.5)*w,h*f*(1.02-[0,.076,.31,.58][i])-.06])
  }
  c.die(i===0?pal[3]:pal[[0,2,1,0][i]],x,y,z+.072*i,pts,.061);
 }
 for(let j=0;j<4;j++)band(j);
 if(muted)return;
 for(let i=0;i<5;i++){
  const u=.31+i*.088,X=x+w*(u-.5),Y=h*(.24+.04*sin(i+phase));
  c.disk(i%2?gold:pal[3],X,Y,z+.287,.064+.019*(i%2),.03,7);
 }
}
function turret(c,l,x,y,z,size,k){
 const tone=glaze[k],r=size;
 const ring=(col,Y,b,a,h)=>c.drum(col,x,y+Y*r,z,b*r,h*r,a*r,0,0,10);
 ring(paints[(k+2)%12],-.23,.74,.76,2.49);
 for(let i=0;i<10;i++){
  const u=i*.2*PI;
  c.block(ink,x+.722*r*sin(u),y+.3*r,z+.722*r*cos(u),.34*r,.77*r,.09*r,0,u);
  c.block('#ffc65b',x+.751*r*sin(u),y+.3*r,z+.751*r*cos(u),.23*r,.61*r,.05*r,0,u);
  l.dot(x+.8*r*sin(u),y+.33*r,z+.8*r*cos(u),r*.106,'#ffb23a',i*.04)
 }
 for(const [Y,b,a,h,col] of [[.88,.91,.91,.16,gold],[1,1.25,1.19,.16,snow],[1.33,1.2,.78,.55,tone],[1.67,.95,.87,.15,gold],[1.96,.9,.61,.59,tone],[2.33,.76,.69,.16,snow],[3.04,.74,.058,1.36,tone],[3.75,.13,.13,.4,amber]])ring(col,Y,b,a,h);
 c.star(gold,x,y+4.14*r,z,.34*r);l.dot(x,y+4.14*r,z+.1,.164,ivory);
 for(let i=0;i<15;i++){const u=i*.42;l.dot(x+r*1.23*sin(u),y+.96*r,z+r*1.23*cos(u),.072,jewel[i%6])}
}
export function finery(c,l,k,a,h,rise,chimney){
 const accent=glaze[k],r=h+rise;
 // Scalloped enamel bargeboards, an illuminated seam and hanging crystal drops.
 for(let j=0;j<=16;j++){
  const x=(j/16-.5)*(a*2+.03);
  c.disk(accent,x,h-.154,.244,.215,.069,12);
  c.disk(j%2?gold:ivory,x,h-.239,.287,.074,.043,8);
  if(j%4===0){
   const d=j===8?.465:.31;
   c.die('#a6e7ff',x,h-.327,.323,[[-.08,0],[0,-d],[.08,0]],.061);
   l.dot(x,h-.328-d,.344,.064,'#a8e3ff')
  }
 }
 // A strip of coloured shingles left exposed below the snow.
 const ang=Math.atan2(rise,1.665),len=Math.hypot(rise,1.665);
 c.block(accent,0,h+rise*.17+.13,-.28,2*a+.55,.187,len*.37,ang);
 c.block(gold,0,h+.048,.235,2*a+.55,.083,.14);
 for(let j=0;j<21;j++){
  const x=(j/20-.5)*a*1.93;
  c.block(j%3?gold:ivory,x,h+.36,-.012,.121,.041,.121,ang,0,PI/4)
 }
 if(k%3===0)turret(c,l,-Math.sign(chimney)*a*.57,r-.41,-1.64,.76,k);
 else if(k%3===1){
  // A copper moon window in a round dormer, with a star suspended inside.
  const x=1.22;
  for(const [col,R,Z] of [[ink,.71,-1.11],[accent,.63,-1.03],[gold,.52,-.93],[ink,.448,-.89]]){
   c.disk(col,x,r-.48,Z,R,.55,18)
  }
  c.star(amber,x,r-.48,-.57,.357);l.dot(x,r-.48,-.5,.151);
 }
 const X=chimney,Z=-1.94,n=3+(k*7)%5;
 for(let i=0;i<n;i++){
  const u=i/n,b=.49-.133*sin(u*PI),x=X+Math.sign(X)*u*u*.517,y=r+.38+i*.37;
  c.drum(i%2?accent:paints[(k+3)%12],x,y,Z,b,.414,b,0,0,8);
  c.drum(i%2?gold:ivory,x,y+.158,Z,b+.044,.087,b+.044,0,0,8);
  for(let j=0;j<6;j++){const v=j*.58;l.dot(x+.482*cos(v),y,Z+.486*sin(v),.049,jewel[(i+j)%6],.12*u)}
 }
 const end=X+Math.sign(X)*((n-1)/n)**2*.517,y=r+.38+n*.37;
 for(let j=0;j<3;j++)c.drum([ink,accent,snow][j],end,y-.092+.156*j,Z,.595+.069*j,.164,.643+.058*j,0,0,10);
 c.drum('#523154',end,y+.24,Z,.372,.075,.37,0,0,10);
 return [end,y+.24,Z]
}
function tenement(k){
 const room=group(),c=new Cut(room),l=new Garland(room);
 const a=1.76+k%4*.152,floors=2+(k*7)%3,h=floors*1.44,r=1.16+k%3*.46,w=2*a;
 const tile=glaze[k],wall=paints[k];
 c.block(wall,0,h/2,0,w,h,3.31);
 for(const side of [-1,1]){
  const slope=Math.atan2(r,1.65);
  c.die(wall,side*a,h,0,[[-1.65,0],[0,r],[1.65,0]],.062,0,PI/2);
  c.block(tile,0,h+r*.5,side*.825,w+.43,.21,Math.hypot(1.65,r)+.55,slope*side);
  c.block('#cbd8f9',0,h+r*.61+.14,side*.61,w+.31,.118,Math.hypot(1.65,r)*.77,slope*side);
  c.block(gold,0,h-.092,side*1.86,w+.37,.141,.12);
  for(let j=0;j<8;j++)l.dot((j/7-.5)*w,h,side*1.958,.097,jewel[(k+j)%6],.25*j/7)
 }
 for(let j=0;j<floors;j++){
  c.block(ink,0,1.44*j+.06,0,w+.108,.131,3.42);
  for(let side=0;side<4;side++){
   const u=side*PI/2;
   for(let col=-1;col<2;col++){
    const s=col*(side%2?.94:w*.318),d=side%2?a:1.655;
    const X=s*cos(u)+sin(u)*d,Z=-s*sin(u)+cos(u)*d,Y=j*1.44+.832;
    const lit=(k+col+j*2+side)%5!==0;
    c.block(ink,X,Y,Z,.774,.981,.1,0,u);
    c.block(lit?(j%2?'#ffbe47':'#ffdf86'):'#335178',X+sin(u)*.058,Y,Z+cos(u)*.058,.588,.753,.061,0,u);
    if(lit)l.dot(X+sin(u)*.139,Y,Z+cos(u)*.139,.162,j%2?'#ff8030':'#ffb44d',.08*col);
   }
  }
 }
 if(k%3===0)turret(c,l,a*.51,h+.31,0,.79,k);
 else{
  c.block(wall,a*.58,h+r-.05,.28,.72,2.16,.85);
  c.block(snow,a*.58,h+r+1.01,.28,.87,.163,.96);
  for(let j=0;j<3;j++)c.block(j===1?ink:gold,a*.58,h+r+.22+j*.226,.28,.77,.086,.9);
  c.star(gold,a*.58,h+r+.41,.766,.21);
  l.dot(a*.58,h+r+.41,.816,.133);
  c.die(tile,-.63,h+.19,1.43,[[-.76,0],[0,r],[.76,0]],.91);
  c.disk(amber,-.63,h+.54,1.914,.25,.061,12);l.dot(-.63,h+.54,1.97,.127)
 }
 return {mesh:c.seal(false),bulbs:l.b}
}
const corners=(x,z,yaw,a,b,k)=>[[a.x,a.z],[b.x,a.z],[b.x,b.z],[a.x,b.z]].map(([u,v])=>
 [x+k*(u*cos(yaw)+v*sin(yaw)),z+k*(v*cos(yaw)-u*sin(yaw))]);
// The smaller streets have fully lit back walls too, visible from above. Submit
// them by district, with a single draw per building style and one for all bulbs.
export function hillside(){
 const stock=Array.from({length:12},(_,i)=>tenement(i));
 const r=createPrng(7751),matrix=new T.Object3D(),world=new T.Matrix4(),v=new T.Vector3();
 const lots=[],banks=new Map();let lost=0;
 function add(x,z,scale,yaw,k){
  if(Math.abs(z-rail(x).z)<6.1||taken(x,z,2.2*scale)||goldbarHas(x,z)||x>187&&x<217&&z>-27||x>214&&x<317||x>612-cut&&x<694-cut&&z>-67)return;
  // A row belongs to one side of the gap in the map or the other, and moves as a whole.
  const m=moved(x,z);if(!m){lost+=stock[k].bulbs.length;return}
  const id=Math.floor(x/42)+(m[0]===x?0:-.5);
  if(!banks.has(id))banks.set(id,Object.assign([],{by:[m[0]-x,m[1]-z]}));
  banks.get(id).push({x,z,scale,yaw,k});lots.push([x,z])
 }
 function avenue(start,end,z0,scale,offset=0){
  for(let x=start;x<=end;x+=scale*r.range(5.76,7.6)){
   const z=typeof z0==='function'?z0(x):z0+1.63*sin(x*.104+offset);
   add(x,z,scale*r.range(.77,1.05),.17*cos(.174*x+offset)+r.range(-.34,.34),r.int(0,11))
  }
 }
 // Layer the skyline behind, never in place of, the mapped districts.
 for(const [a,b,z] of [[-36,34,-33],[36,129,-66],[130,206,-78],[322,398,-92],[517-cut,716-cut,-79],[701-cut,745-cut,-57],[747-cut,866-cut,-31],[750-cut,866-cut,-52]]){
  avenue(a,b,z,.78);avenue(a+3,b,z-8.1,.98,.9)
 }
 avenue(-24,17,-19,.68);avenue(22,53,-9,1.03);
 avenue(101,127,-11,.95);avenue(187,196,-23,.94);
 avenue(545-cut,612-cut,-66,.89);
 avenue(704-cut,718-cut,-21,.78);avenue(744-cut,785-cut,-17,1.02);
 // Parallel streets below the flight. Keep both river shorelines open.
 // The bridge has no solid ground between abutments.
 for(const [id,list] of banks){
  const p=zone(group(scene),Math.ceil(id)*42+21,89),l=new Garland(p),hinged=[];p.userData.by=list.by;
  for(let k=0;k<12;k++){
   const subset=list.filter(t=>t.k===k);
   if(!subset.length)continue;
   const {mesh,bulbs}=stock[k],row=new T.InstancedMesh(mesh.geometry,mesh.material,subset.length);
   mesh.geometry.computeBoundingBox();
   const {min,max}=mesh.geometry.boundingBox;row.frustumCulled=false;
   subset.forEach(({x,z,scale,yaw},i)=>{
    matrix.position.set(x,-.2,z);matrix.rotation.y=yaw;matrix.scale.setScalar(scale);matrix.updateMatrix();
    const h=max.y*scale,e=(max.x-min.x)*scale/2,when=passing(x,z,e,{h,pts:corners(x,z,yaw,min,max,scale)});
    const u=sin(yaw),v=cos(yaw),away=liesToward(x,z,h,e,[[-u,-v],[u,v]]),s=away[0]*u+away[1]*v>0?1:-1;
    const first=l.b.length;
    for(const b of bulbs)l.dot(b.x,b.y,b.z,b.r*scale,b.c,b.delay+Math.min(9000,when.up)+.7);
    for(let j=first;j<l.b.length;j++)l.b[j].until=Math.min(9999,when.down);
    const o=piece({kind:'city',pace:1.7,x,z,y:-.2,h,e,up:when.up,down:when.down,n:[0,s],hinge:0,
     near:s>0?min.z:-max.z,far:s>0?max.z:-min.z,
     box:[Math.min(x,x+away[0]*h)-e,Math.max(x,x+away[0]*h)+e,Math.min(z,z+away[1]*h)-1,Math.max(z,z+away[1]*h)+1]});
    hinged.push([o,row,i,matrix.matrix.clone(),first,l.b.length])
   });
   p.add(row)
  }
  const strings=l.seal(0),at=strings.geometry.attributes.position,upright=at.array.slice();
  strings.frustumCulled=false;strings.material.uniforms.off.value=0;
  for(const [o,row,i,base,from,to] of hinged)o.apply=m=>{
   world.multiplyMatrices(base,m);row.setMatrixAt(i,world);row.instanceMatrix.needsUpdate=true;
   for(let j=from;j<to;j++)at.setXYZ(j,...v.fromArray(upright,3*j).applyMatrix4(world));
   at.needsUpdate=true
  };
  // Stand them once, so the district is measured where its houses really are.
  world.identity();for(const [o] of hinged)o.apply(world.clone());
 }
 for(let i=0;i<lost;i++)dice.roll();                  // the houses left out take their throws of the dice with them: nothing else changes
 return lots.length
}
