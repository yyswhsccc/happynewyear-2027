import {T,scene,Cut,Garland,group,block,snow,createPrng} from './paper.js';
import {ua,gb,sq,rail,railZ,closer,cut,moved,SEAM,GATE} from './route.js';
import {roads} from './streets.js';
import blocks from './blocks.js';
import {goldbarHas} from './goldbar.js';
const rng=createPrng(19087);
const colours={
 ua:['#8d4034','#994638','#c38967','#bcad96','#735d68','#527589','#bf876c'],
 gb:['#9f513c','#c7754a','#714442','#6d8391','#87705f'],
 sq:['#953f42','#578488','#997657','#824253','#b47c4a'],
 dt:['#245274','#2e5066','#424460','#5e7d92','#a27764','#716081']
};
// Downtown is the skyline behind the last corner before the square.
const downtown=(e,n)=>{const x=628-closer+(3500-e)*.032;return [x,rail(x).z+(n-3200-Math.max(0,2000-e)*.18)*.032]};
export const plans={ua,gb,sq,dt:downtown};
const west=701-cut;
const near=(x,z)=>{let d=99;for(let k=-5;k<=5;k+=.5)d=Math.min(d,Math.hypot(k,rail(x+k).z-z));return d};
// The line now runs where a few of the mapped sheds and streets used to be.
const clear=(k,pts)=>k==='ua'||!pts.some(([x,z])=>k==='dt'&&x<west||x>607-cut&&near(x,z)<2.7);
function cutBlock(k,metres,ring){
 const map=plans[k];if(!map)return;
 const poly=ring.map(p=>map(...p));if(k==='ua'||k==='gb'&&poly.some(([x,z])=>goldbarHas(x,z))||!clear(k,poly))return;
 const a=poly.map(p=>p[0]),b=poly.map(p=>p[1]);
 const x=(Math.min(...a)+Math.max(...a))/2,z=(Math.min(...b)+Math.max(...b))/2;
 const tall=k==='dt',local=!!map.scale;
 const height=Math.max(.57,metres*(local?map.scale:.074));
 const w=Math.max(...a)-Math.min(...a),d=Math.max(...b)-Math.min(...b);
 if(Math.min(w,d)<(local?.21:.47))return;
 if(k==='sq'&&x>586&&x<668&&z>railZ(x)+5)return;       // the long sheds on the reader's side: cottages.js stands there
 if(!local&&(Math.max(w,d)<.87||Math.min(w,d)<height*.13))return;
 const p=group(scene,x,-.196,z),c=new Cut(p),lights=new Garland(p);
 const pts=poly.map(([u,v])=>[u-x,z-v]),ink=rng.pick(colours[k]||colours.sq);
 c.die(ink,0,height/2,0,pts,height,-Math.PI/2);
 c.die('#40516e',0,height,0,pts,.106,-Math.PI/2);
 c.die(snow,0,height+.093,0,pts,.102,-Math.PI/2);
 const rows=Math.max(1,Math.min(13,Math.floor(height/(tall?.63:.89))));
 const step=height/rows,trim=rng.pick(['#ffda9e','#cbc5b2','#a09790','#98aebc']);
 // Window panes are two triangles each. Keep the glazing in the wall's own plane,
 // including the oblique perimeter of the plant and the long spine of HUB.
 const panes=[],lit=[];
 for(let j=0;j<pts.length;j++){
  const [a,b]=pts[j],[u,v]=pts[(j+1)%pts.length];
  const len=Math.hypot(u-a,v-b);
  if(len<.53)continue;
  const dx=(u-a)/len,dz=(b-v)/len,yaw=Math.atan2(-dz,dx);
  if(local)c.block(trim,(a+u)/2,height-.14,-(b+v)/2,len,.069,.076,0,yaw);
  // Follow the surveyed wall and light the edge, including the return.
  if(len>1.8&&height>1.6){
   const tone=['#ffd668','#ff5648','#60eada','#ff9960','#ffcd7a'][Math.floor(x+z+2000)%5];
   const count=Math.ceil(len/.39);
   for(let m=0;m<count;m++)lights.dot(a+dx*len*m/count,height+.183,-b+dz*len*m/count,.057,m%3?tone:'#ffe8ad',.17*m/count)
  }
  const cols=Math.max(1,Math.floor(len/(tall?.39:.71))),dw=len/cols;
  for(let r=0;r<rows;r++){
   const y=(r+.52)*step;
   if(local&&height>2.5&&r%2===1)c.block(trim,(a+u)/2,r*step,-(b+v)/2,len,.055,.056,0,yaw);
   for(let i=0;i<cols;i++){
    const s=(i+.5)*dw,xx=a+dx*s,zz=-b+dz*s,ww=dw*(tall?.35:.29),hh=Math.min(.34,step*.255);
    const glow=rng()<.57,buffer=glow?lit:panes;
    for(const side of [-1,1]){
     const X=xx-dz*.017*side,Z=zz+dx*.017*side;
     for(const [m,n] of [[-1,1],[-1,-1],[1,1],[1,1],[-1,-1],[1,-1]])buffer.push(X+dx*m*ww,y+n*hh,Z+dz*m*ww)
    }
    if(glow&&rng()<.25)lights.dot(xx,y,zz,.062,'#ffad43')
   }
  }
 }
 for(const [arr,tint] of [[panes,'#223456'],[lit,'#ffc261']]){
  if(!arr.length)continue;
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(arr,3));g.computeVertexNormals();c.add(g,tint,0,0,0)
 }
 if(w>2.3&&d>2.3&&height>2.8){
  const shape=new T.Shape(pts.map(t=>new T.Vector2(...t)));
  const f=T.ShapeUtils.triangulateShape(shape.getPoints(),[]).sort((a,b)=>area(b)-area(a))[0];
  function area([i,j,k]){const [a,b]=pts[i],[u,v]=pts[j],[m,n]=pts[k];return Math.abs((u-a)*(n-b)-(m-a)*(v-b))}
  if(f&&area(f)>1){
   const [X,Y]=[0,1].map(i=>f.reduce((s,j)=>s+pts[j][i]/3,0));
   c.block('#607793',X,height+.31,-Y,.84,.42,.63);
   c.block(snow,X,height+.54,-Y,.94,.084,.73);
   if(height>8){c.block('#38445d',X,height+1,-Y,.036,1.2,.036);lights.dot(X,height+1.65,-Y,.087,'#ff6644')}
  }
 }
 // Flat until the train is beside it. See pageturn.js.
 const o=block(p,x,z,height,poly);
 c.seal();lights.seal(o.up+.45*o.pace)
}
/** What is left of a street where the map has its gap: the parts on either side of it, at their places on the page. */
function beyond(x,z,X,Z,lane){
 // The lanes of the campus that would only lead to where it has been taken out.
 if(lane&&(Math.max(x,X)>=GATE&&Math.min(x,X)<GATE+22||Math.max(x,X)>84&&Math.min(x,X)<GATE&&z>8))return [];
 const at=u=>x+(X-x)*u,cuts=[0,...[SEAM,GATE].map(q=>(q-x)/(X-x||1e-9)).filter(u=>u>0&&u<1).sort((a,b)=>a-b),1],out=[];
 for(let i=1;i<cuts.length;i++){const a=cuts[i-1],b=cuts[i],m=at((a+b)/2),d=m<SEAM?moved(m):m>=GATE?[m,0]:null;if(d)out.push([at(a)+d[0]-m,z+(Z-z)*a+d[1],at(b)+d[0]-m,z+(Z-z)*b+d[1]])}
 return out
}
function walkways(){
 const c=new Cut(scene);
 // Print the mapped street network on the same sheet as the buildings.
 for(const [key,paths] of Object.entries(roads)){
  const plan=plans[key];if(!plan)continue;const urban=!plan.scale;
  for(const [rank,pts] of paths){
   if(!rank)continue;                                  // footpaths: pale lines all over the snow, the owner wants none
   const w=(plan.scale||.038)*[1.95,4.8,7.6,13][rank];
   for(let j=1;j<pts.length;j++){
    const [a,b]=pts[j-1],[u,v]=pts[j];
    const n=urban?Math.ceil(Math.abs(a-u)/102):1;
    let [x,z]=plan(a,b);
    for(let k=1;k<=n;k++){
     const [X,Z]=plan(a+(u-a)*k/n,b+(v-b)*k/n),yaw=Math.atan2(z-Z,X-x),len=Math.hypot(X-x,Z-z);
     if(len>.04&&clear(key,[[x,z],[X,Z]])&&!(x>215&&x<317))for(const [x0,z0,x1,z1] of beyond(x,z,X,Z,key==='ua'&&rank===1)){
      const len=Math.hypot(x1-x0,z1-z0);if(len<.04)continue;
      c.block(['#b1c7eb','#819ac7','#758fbd','#617da9'][rank],(x0+x1)/2,-.19+rank*.005,(z0+z1)/2,len+w*.19,.012,w,0,yaw);
      if(!urban&&rank>1)for(let i=.62;i<len;i+=1.4)c.block('#dbd8bb',x0+i*Math.cos(yaw),-.163,z0-i*Math.sin(yaw),.59,.015,.055,0,yaw)
     }
     x=X;z=Z
    }
   }
  }
 }
 c.seal(false)
}
export function city(){
 for(const [key,entries] of Object.entries(blocks))for(const [h,ring] of entries)cutBlock(key,h,ring);
 walkways()
}
