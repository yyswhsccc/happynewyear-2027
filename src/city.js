import {T,scene,Cut,Garland,group,zone,snow,createPrng} from './paper.js';
import {ua,gb,sq,rail,ease,passTimeForX} from './route.js';
import {roads} from './streets.js';
import blocks from './blocks.js';
const rng=createPrng(19087),faces=[];
const colours={
 ua:['#8d4034','#994638','#c38967','#bcad96','#735d68','#527589','#bf876c'],
 gb:['#9f513c','#c7754a','#714442','#6d8391','#87705f'],
 sq:['#953f42','#578488','#997657','#824253','#b47c4a'],
 dt:['#245274','#2e5066','#424460','#5e7d92','#a27764','#716081']
};
function northBank(e,n){
 const downtown=e<3800;
 const x=downtown?628+(3500-e)*.032:577+(7060-e)*.0165;
 const base=downtown?3200+Math.max(0,2000-e)*.18:4270+Math.max(0,e-5600)*.413;
 return [x,rail(x).z+(n-base)*(downtown?.032:.022)]
}
const plans={ua,gb,sq,dt:northBank,high:northBank};
function cutBlock(k,metres,ring){
 const map=plans[k],poly=ring.map(p=>map(...p)),a=poly.map(p=>p[0]),b=poly.map(p=>p[1]);
 const x=(Math.min(...a)+Math.max(...a))/2,z=(Math.min(...b)+Math.max(...b))/2;
 const downtown=k==='dt',local=!!map.scale;
 const height=Math.max(.57,metres*(local?map.scale:downtown?.074:.062));
 const w=Math.max(...a)-Math.min(...a),d=Math.max(...b)-Math.min(...b);
 if(Math.min(w,d)<(local?.21:.47))return;
 if(!local&&(Math.max(w,d)<.87||Math.min(w,d)<height*.13))return;
 const p=zone(group(scene,x,-.196,z),x,Math.max(46,w+29)),c=new Cut(p),lights=new Garland(p);
 const pts=poly.map(([u,v])=>[u-x,z-v]),ink=rng.pick(colours[k]||colours.sq);
 c.die(ink,0,height/2,0,pts,height,-Math.PI/2);
 c.die('#40516e',0,height,0,pts,.106,-Math.PI/2);
 c.die(snow,0,height+.093,0,pts,.102,-Math.PI/2);
 const rows=Math.max(1,Math.min(13,Math.floor(height/(downtown?.63:.89))));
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
  const cols=Math.max(1,Math.floor(len/(downtown?.39:.71))),dw=len/cols;
  for(let r=0;r<rows;r++){
   const y=(r+.52)*step;
   if(local&&height>2.5&&r%2===1)c.block(trim,(a+u)/2,r*step,-(b+v)/2,len,.055,.056,0,yaw);
   for(let i=0;i<cols;i++){
    const s=(i+.5)*dw,xx=a+dx*s,zz=-b+dz*s,ww=dw*(downtown?.35:.29),hh=Math.min(.34,step*.255);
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
 c.seal();lights.seal(passTimeForX(x-28));
 faces.push({p,x,z,height,w,d,poly,appear:passTimeForX(x-32)})
}
function walkways(){
 const c=new Cut(scene);
 function walk(plan,a,b,w,street=false){
  const [x,z]=plan(...a),[u,v]=plan(...b),yaw=Math.atan2(z-v,u-x),len=Math.hypot(u-x,z-v);
  c.block(street?'#617eaf':'#afcaf0',(x+u)/2,street?-.186:-.17,(v+z)/2,len,.021,w,0,yaw);
  if(street)for(let j=.6;j<len;j+=1.36)c.block('#dddbbf',x+j*Math.cos(yaw),-.164,z-j*Math.sin(yaw),.64,.02,.052,0,yaw)
 }
 for(const [a,b] of [[[415,608],[505,809]],[[505,608],[415,809]],[[424,608],[424,836]],[[402,708],[672,708]],[[475,580],[475,837]],[[640,746],[754,746]],[[641,785],[751,711]],[[642,710],[749,786]]])walk(ua,a,b,.66);
 // Print the mapped street network on the same sheet as the buildings.
 for(const [key,paths] of Object.entries(roads)){
  const plan=plans[key],urban=!plan.scale;
  for(const [rank,pts] of paths){
   const w=(plan.scale||.038)*[1.95,4.8,7.6,13][rank];
   for(let j=1;j<pts.length;j++){
    const [a,b]=pts[j-1],[u,v]=pts[j];
    const n=urban?Math.ceil(Math.abs(a-u)/102):1;
    let [x,z]=plan(a,b);
    for(let k=1;k<=n;k++){
     const [X,Z]=plan(a+(u-a)*k/n,b+(v-b)*k/n),yaw=Math.atan2(z-Z,X-x),len=Math.hypot(X-x,Z-z);
     if(len>.04){
      c.block(['#b1c7eb','#819ac7','#758fbd','#617da9'][rank],(x+X)/2,-.19+rank*.005,(z+Z)/2,len+w*.19,.012,w,0,yaw);
      if(!urban&&rank>1)for(let i=.62;i<len;i+=1.4)c.block('#dbd8bb',x+i*Math.cos(yaw),-.163,z-i*Math.sin(yaw),.59,.015,.055,0,yaw)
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
 walkways();
 return (v,t)=>{
  // Cut the camera side of the paper model down only when it obstructs the train.
  const si=Math.sin(v.yaw),co=Math.cos(v.yaw),slope=Math.tan(v.pitchDeg*Math.PI/180);
  for(const {p,x,z,w,d,height,poly,appear} of faces){
   if(!p.visible)continue;
   let scale=ease(0,1.48,t-appear);
   if(Math.abs(x-v.x)<w+36&&Math.abs(z-v.z)<d+36){
    let fade=1;
    for(let i=0;i<poly.length;i++){
     const [a,b]=poly[i],[u,q]=poly[(i+1)%poly.length],n=Math.max(1,Math.ceil(Math.hypot(a-u,b-q)/2));
     for(let j=0;j<n;j++){
      const dx=a+(u-a)*j/n-v.x,dz=b+(q-b)*j/n-v.z;
      const depth=si*dx+co*dz,side=Math.abs(co*dx-si*dz);
      if(depth<=0||side>=11)continue;
      const f=ease(0,2.3,depth)*(1-ease(6.7,11,side));
      const roof=Math.min(1,(.36+Math.max(0,depth-1.85)*slope)/height);
      fade=Math.min(fade,1-(1-roof)*f)
     }
    }
    scale*=fade
   }
   p.scale.y=Math.max(.001,scale)
  }
 }
}
