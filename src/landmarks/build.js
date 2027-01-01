// Edmonton's own buildings, folded from card. The massing (every roof plane and its
// height) is the City of Edmonton's official 3D Buildings model, see models.js. skins.js
// says what each one is clad in and adds what makes it itself: a pyramid, a ribbon of
// steel, a clock tower. Units in here are metres; the scale turns them into card.
import {T,PI,group,put,tex,Cut,Garland,snow,createPrng} from '../paper.js';
import models from './models.js';
const {sin,cos,max,min,floor,hypot,atan2,abs}=Math;
const warm=['#ffc261','#ffd685','#ffb14d'],night='#20304f';
const strings={warm:['#ffe8ad','#ffd668'],jewel:['#ff5648','#ffd668','#60eada','#ffe8ad','#7fb4ff'],ice:['#cfeaff','#9fd4ff','#ffffff'],gold:['#ffcf6a','#ffb13f'],red:['#ff5648','#ffe8ad'],green:['#6fe39a','#ffe8ad'],copper:['#ffb27a','#ffe0b0']};
// Lit panes glow, walls are printed a little brighter than the houses around them.
const lamp=c=>{const q=new T.Color(c),h={};q.getHSL(h);return h.h>.075&&h.h<.15&&h.s>.8&&h.l>.55};
class Stock{
 constructor(){this.bins=new Map()}
 tri(col,a,b,c){let v=this.bins.get(col);if(!v)this.bins.set(col,v=[]);v.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2])}
 quad(col,a,b,c,d){this.tri(col,a,b,c);this.tri(col,a,c,d)}
 cut(node,wall=1,pane=1){
  const c=new Cut(node);
  for(const [col,v] of this.bins){
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();c.add(g,col,0,0,0);const k=lamp(col)?pane:wall,a=c.parts[c.parts.length-1].attributes.color;for(let i=0;i<a.array.length;i++)a.array[i]*=k
  }
  return c
 }
}
/** Build one landmark at the origin, its front to +z. Returns node, outline and height in card units. */
export function build(key,skin,s,v=s){
 const stock=new Stock(),bulbs=[],r=createPrng([...key].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7));
 const B=(skin.face??180)*PI/180,cb=-cos(B),sb=sin(B);
 const regions=(models[key]||[]).map(([xs,ys,zs,low])=>({p:xs.map((e,i)=>[(e*cb+ys[i]*sb)/10,(e*sb-ys[i]*cb)/10]),z:zs.map(z=>z/10*(skin.up||1)),low:low.map(z=>z/10*(skin.up||1))})).filter(q=>!skin.keep||skin.keep(q));
 const hull=[],P=(x,y,z)=>[x*s,y*v,z*s];
 const pal=strings[skin.lights]||strings.warm;let count=0;
 function pane(e,a,b,y0,y1,out,col){
  const {x,z,ux,uz,nx,nz}=e,o=out/s,A=[x+ux*a+nx*o,z+uz*a+nz*o],C=[x+ux*b+nx*o,z+uz*b+nz*o];
  stock.quad(col,P(A[0],y0,A[1]),P(C[0],y0,C[1]),P(C[0],y1,C[1]),P(A[0],y1,A[1]))
 }
 // A strip of card proud of the wall: front, top, underside and both ends.
 function strip(e,a,b,y0,y1,d,col,base=0){
  const {x,z,ux,uz,nx,nz}=e,q=(u,o)=>[x+ux*u+nx*o/s,z+uz*u+nz*o/s];
  const [p0,p1,p2,p3]=[q(a,base),q(b,base),q(b,d),q(a,d)],pt=(p,y)=>P(p[0],y,p[1]);
  stock.quad(col,pt(p3,y0),pt(p2,y0),pt(p2,y1),pt(p3,y1));stock.quad(col,pt(p3,y1),pt(p2,y1),pt(p1,y1),pt(p0,y1));
  stock.quad(col,pt(p0,y0),pt(p1,y0),pt(p2,y0),pt(p3,y0));
  stock.quad(col,pt(p0,y0),pt(p3,y0),pt(p3,y1),pt(p0,y1));stock.quad(col,pt(p2,y0),pt(p1,y0),pt(p1,y1),pt(p2,y1))
 }
 const clad=(top,low,e)=>typeof skin.wall==='function'?skin.wall(top,low,e):skin.wall;
 function face(e,low,top,w){
  const L=e.L,H=top-low,trim=w.t||'#d9c7a4',glass=w.g||night,lamps=w.l||warm;
  if(L*s<.34||H*v<.3)return;
  const f=max(w.f||3.8,.36/v),b=max(w.b||3.6,.34/s),rows=max(1,floor(H/f+.25)),fh=H/rows,cols=max(1,Math.round(L/b)),bw=L/cols,lit=w.lit??.56;
  const kind=w.st||'punch';
  if(kind==='blank')return;
  if(kind==='curtain'){
   pane(e,L*.012,L*.988,low+H*.015,top-H*.03,.012,glass);
   for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const on=r()<lit,col=on?r.pick(lamps):r()<.45?(w.g2||glass):null;
    if(col)pane(e,bw*(i+.07),bw*(i+.93),low+fh*(j+.1),low+fh*(j+.92),.022,col)
   }
   for(let j=1;j<rows;j+=w.every||1)strip(e,0,L,low+fh*j-.05*fh,low+fh*j+.05*fh,.034,trim,.01);
   if(w.mull)for(let i=0;i<=cols;i+=w.mull)strip(e,max(0,bw*i-.02/s),min(L,bw*i+.02/s),low,top,.05,trim);
   return
  }
  if(kind==='ribbon'){
   for(let j=0;j<rows;j++){
    const y0=low+fh*(j+.5-(w.h||.46)/2),y1=low+fh*(j+.5+(w.h||.46)/2);
    pane(e,L*.02,L*.98,y0,y1,.012,glass);
    for(let i=0;i<cols;i++)if(r()<lit)pane(e,max(L*.02,bw*(i+.04)),min(L*.98,bw*(i+.96)),y0+fh*.03,y1-fh*.03,.022,r.pick(lamps));
    if(w.sill!==false)strip(e,0,L,y0-fh*.09,y0-fh*.02,.045,trim)
   }
   return
  }
  if(kind==='fins'){
   for(let i=0;i<cols;i++){
    const a=bw*(i+.5-(w.w||.5)/2),c=bw*(i+.5+(w.w||.5)/2);
    pane(e,a,c,low+H*.05,top-H*.06,.012,glass);
    for(let j=0;j<rows;j++)if(r()<lit)pane(e,a+bw*.03,c-bw*.03,low+fh*(j+.14),low+fh*(j+.84),.022,r.pick(lamps))
   }
   for(let i=0;i<=cols;i++)strip(e,max(0,bw*(i-.13)),min(L,bw*(i+.13)),low,top-H*.015,w.d||.07,trim);
   return
  }
  // Punched windows with a pale frame and a sill; arched heads on request.
  const ww=w.w||.5,hh=w.h||.56;
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
   const m=bw*(i+.5),a=m-bw*ww/2,c=m+bw*ww/2,y0=low+fh*(j+.5-hh/2),y1=low+fh*(j+.5+hh/2),q=.03/s,qy=.03/v;
   if(w.frame!==false)pane(e,a-q,c+q,y0-qy,y1+qy,.01,trim);
   const on=r()<lit;pane(e,a,c,y0,y1,.02,on?r.pick(lamps):glass);
   if(w.arch){pane(e,a+bw*ww*.14,c-bw*ww*.14,y1,y1+fh*.07,.02,on?lamps[0]:glass)}
   if(on&&r()<.1)bulbs.push([...P(e.x+e.ux*m,(y0+y1)/2,e.z+e.uz*m),.055,'#ffad43',.1])
  }
  if(w.band!==false)for(let j=1;j<rows;j+=w.band||1)strip(e,0,L,low+fh*j-.035/v,low+fh*j+.035/v,.04,trim)
 }
 for(const {p,z,low} of regions){
  const n=p.length,flat=max(...z)-min(...z)<.35,top=max(...z);
  for(let i=0;i<n;i++)hull.push(p[i]);
  const shape=p.map(([x,zz])=>new T.Vector2(x,-zz)),tris=T.ShapeUtils.triangulateShape(shape,[]);
  const roof=typeof skin.roof==='function'?skin.roof(top,flat,p):skin.roof||'#40516e',lift=.02/v;
  const mx=p.reduce((a,q)=>a+q[0],0)/n,mz=p.reduce((a,q)=>a+q[1],0)/n,my=z.reduce((a,q)=>a+q,0)/n;
  for(const t of tris){
   stock.tri(flat?(skin.flat||'#a7b9e2'):roof,...t.map(i=>P(p[i][0],z[i]+(flat?lift*3:0),p[i][1])));
   if(!flat&&skin.snow!==0){
    // Snow holds on the upper part of a slope; the tiles show along the eaves.
    const k=skin.snow||.8,lo=min(...z),up=top-lo||1,at=i=>{const e=(z[i]-lo)/up,q=k+(1-k)*e*.8;return P(mx+(p[i][0]-mx)*q,z[i]*q+my*(1-q)+.05/v,mz+(p[i][1]-mz)*q)};
    stock.tri('#c9d9fa',...t.map(at))
   }
  }
  for(let i=0;i<n;i++){
   const j=(i+1)%n,[x,zz]=p[i],[X,Z]=p[j],L=hypot(X-x,Z-zz);if(L<.05)continue;
   const a=low[i],t0=z[i],t1=z[j];if(max(t0,t1)-a<.4)continue;
   const e={x,z:zz,L,ux:(X-x)/L,uz:(Z-zz)/L,nx:-(Z-zz)/L,nz:(X-x)/L};
   const w=clad(top,a,e)||{},col=w.c||'#a4533f',b0=min(a,t0),b1=min(a,t1);
   stock.quad(col,P(x,b0,zz),P(X,b1,Z),P(X,t1,Z),P(x,t0,zz));
   const t=min(t0,t1);
   if(w.base&&a<.5){pane(e,0,L,0,w.base[1],.008,w.base[0]);face(e,w.base[1],t,w)}else face(e,a,t,w);
   if(flat&&L*s>.12){
    strip(e,-.03/s,L+.03/s,t-.1/v,t+.03/v,.05,w.cap||w.t||'#d9c7a4');strip(e,-.05/s,L+.05/s,t+.03/v,t+.1/v,.08,snow,-.07);
    if(skin.lights!==0&&L*s>.8){
     const m=Math.ceil(L*s/.46);for(let q=0;q<=m&&count<(skin.bulbs||110);q++,count++)bulbs.push([...P(x+e.ux*L*q/m+e.nx*.1/s,t+.12/v,zz+e.uz*L*q/m+e.nz*.1/s),.055,pal[(q+i)%pal.length],.2*q/m])
    }
   }
  }
 }
 // What the survey cannot tell. x to the right, y up, z towards the reader, metres.
 const xs=hull.map(q=>q[0]),zs=hull.map(q=>q[1]);
 let high=0;
 const k={s,v,r,pal,snow,L:hull.length?min(...xs):0,R:hull.length?max(...xs):0,B:hull.length?min(...zs):0,F:hull.length?max(...zs):0,H:max(0,...regions.flatMap(q=>q.z)),
  // Two extra marks on the page so a hand-made part counts towards the outline.
  mark(x0,z0,x1,z1){hull.push([x0,z0],[x1,z0],[x1,z1],[x0,z1]);k.L=min(k.L,x0);k.R=max(k.R,x1);k.B=min(k.B,z0);k.F=max(k.F,z1)},
  /** The front of the building at x. */
  at(x){let f=-1e9;for(const {p} of regions)for(let i=0;i<p.length;i++){const [a,b]=p[i],[c,d]=p[(i+1)%p.length];if((a-x)*(c-x)<=0&&a!==c)f=max(f,b+(d-b)*(x-a)/(c-a))}return f<-1e8?k.F:f},
  tri:(c,a,b,d)=>stock.tri(c,P(...a),P(...b),P(...d)),quad:(c,a,b,d,e)=>stock.quad(c,P(...a),P(...b),P(...d),P(...e)),
  /** A box standing on y. */
  box(c,x,y,z,w,h,d,ry=0){
   const C=cos(ry),S=sin(ry),q=(a,b,u)=>[x+a*w/2*C+u*d/2*S,y+b*h,z-a*w/2*S+u*d/2*C];
   k.quad(c,q(-1,0,1),q(1,0,1),q(1,1,1),q(-1,1,1));k.quad(c,q(1,0,-1),q(-1,0,-1),q(-1,1,-1),q(1,1,-1));
   k.quad(c,q(1,0,1),q(1,0,-1),q(1,1,-1),q(1,1,1));k.quad(c,q(-1,0,-1),q(-1,0,1),q(-1,1,1),q(-1,1,-1));
   k.quad(w*s>1&&d*s>1&&(y+h)*v>.7?'#a7b9e2':c,q(-1,1,1),q(1,1,1),q(1,1,-1),q(-1,1,-1));if(y>.2)k.quad(c,q(-1,0,-1),q(1,0,-1),q(1,0,1),q(-1,0,1))
  },
  /** Four walls with the building's own kind of windows, a parapet and snow. */
  hall(w,x,y,z,W,h,D,ry=0){
   const C=cos(ry),S=sin(ry),q=(a,u)=>[x+a*W/2*C+u*D/2*S,z-a*W/2*S+u*D/2*C],c4=[q(-1,1),q(1,1),q(1,-1),q(-1,-1)];
   c4.forEach((p,i)=>{const n=c4[(i+1)%4],L=hypot(n[0]-p[0],n[1]-p[1]),e={x:p[0],z:p[1],L,ux:(n[0]-p[0])/L,uz:(n[1]-p[1])/L};e.nx=-e.uz;e.nz=e.ux;
    k.quad(w.c,[p[0],y,p[1]],[n[0],y,n[1]],[n[0],y+h,n[1]],[p[0],y+h,p[1]]);face(e,y,y+h,w);
    strip(e,-.03/s,L+.03/s,y+h-.1/v,y+h+.03/v,.05,w.cap||w.t||'#d9c7a4');strip(e,-.05/s,L+.05/s,y+h+.03/v,y+h+.1/v,.08,snow,-.07);
    if(skin.lights!==0&&L*s>.7){const m=Math.ceil(L*s/.46);for(let q=0;q<m&&count<(skin.bulbs||110);q++,count++)bulbs.push([...P(p[0]+e.ux*L*q/m+e.nx*.1/s,y+h+.12/v,p[1]+e.uz*L*q/m+e.nz*.1/s),.055,pal[(q+i)%pal.length],.2*q/m])}});
   k.quad(w.top||'#a7b9e2',[c4[0][0],y+h+.04/v,c4[0][1]],[c4[1][0],y+h+.04/v,c4[1][1]],[c4[2][0],y+h+.04/v,c4[2][1]],[c4[3][0],y+h+.04/v,c4[3][1]]);
   hull.push(...c4)
  },
  drum(c,x,y,z,r0,h,r1=r0,n=20,cap=true){
   for(let i=0;i<n;i++){const a=i/n*2*PI,b=(i+1)/n*2*PI,p=(t,q,Y)=>[x+q*sin(t),Y,z+q*cos(t)];
    k.quad(c,p(a,r0,y),p(b,r0,y),p(b,r1,y+h),p(a,r1,y+h));if(cap&&r1>.01)k.tri(r1*s>.18&&h*v>.5?'#b3c4ea':c,[x,y+h,z],p(a,r1,y+h),p(b,r1,y+h))}
  },
  /** Windows round a drum, floor by floor. */
  ring(x,z,R,y0,y1,rows,n,lit=.6,glass=night,lamps=warm,w=.7){
   for(let j=0;j<rows;j++)for(let i=0;i<n;i++){const a=(i+.5-w/2)/n*2*PI,b=(i+.5+w/2)/n*2*PI,h=(y1-y0)/rows,Y=y0+h*(j+.2),R1=R+.02/s,p=(t,q)=>[x+R1*sin(t),q,z+R1*cos(t)];
    k.quad(r()<lit?r.pick(lamps):glass,p(a,Y),p(b,Y),p(b,Y+h*.62),p(a,Y+h*.62))}
  },
  dome(c,x,y,z,R,h,n=20,m=6){for(let j=0;j<m;j++){const a=j/m*PI/2,b=(j+1)/m*PI/2;k.drum(typeof c==='string'?c:c[j%c.length],x,y+h*sin(a),z,R*cos(a),h*(sin(b)-sin(a)),max(.001,R*cos(b)),n,false)}},
  /** A pyramid of glass with its bars. */
  pyramid(c,x,y,z,w,d,h,{bars=6,trim='#cfe6ee',lit=.35,ry=0}={}){
   const C=cos(ry),S=sin(ry),q=(a,b,u)=>[x+(a*w/2*C+u*d/2*S)*(1-b),y+h*b,z+(-a*w/2*S+u*d/2*C)*(1-b)];
   const cn=[[-1,1],[1,1],[1,-1],[-1,-1]];
   for(let i=0;i<4;i++){
    const [a,u]=cn[i],[b,t]=cn[(i+1)%4];k.tri(c[i%c.length],q(a,0,u),q(b,0,t),q(0,1,0));
    const at=(m,Y,o)=>{const A=a+(b-a)*m,U=u+(t-u)*m,g=q(A,Y,U),nx=(a+b)/2,nz=(u+t)/2;return [g[0]+(nx*C+nz*S)*o/s,g[1]+o/v*.5,g[2]+(-nx*S+nz*C)*o/s]};
    for(let j=0;j<bars;j++){
     const y0=j/bars;k.quad(trim,at(0,y0,.02),at(1,y0,.02),at(1,y0+.035,.02),at(0,y0+.035,.02));
     const m=bars-j;for(let n=0;n<m;n++)if(r()<lit)k.quad(r.pick(warm),at((n+.14)/m,y0+.05,.012),at((n+.86)/m,y0+.05,.012),at((n+.8)/m,y0+.95/bars,.012),at((n+.2)/m,y0+.95/bars,.012))
    }
    for(let n=1;n<bars;n++){const m=n/bars;k.quad(trim,at(m-.008,0,.024),at(m+.008,0,.024),at(.504,.97,.024),at(.496,.97,.024))}
    for(let n=0;n<8;n++)bulbs.push([...P(...at(0,n/8,.06)),.05,pal[n%pal.length],n*.03])
   }
   bulbs.push([...P(x,y+h,z),.13,'#fff3c4',.3]);hull.push([x-w/2,z-d/2],[x+w/2,z+d/2])
  },
  /** A gable roof: ridge along x, or along z when turned. */
  gable(c,x,y,z,w,d,h,turned=false,wall=null){
   const q=(a,b,u)=>turned?[x+u*w/2,y+b*h,z+a*d/2]:[x+a*w/2,y+b*h,z+u*d/2],o=1.06;
   for(const u of [-1,1]){
    const A=q(-o,0,u*o),B=q(o,0,u*o),C2=q(o,1,0),D=q(-o,1,0);u>0!==turned?k.quad(c,A,B,C2,D):k.quad(c,B,A,D,C2);
    const m=(p,e)=>[p[0],p[1]+e/v,p[2]],lo=t=>q(t,.3,u*.72*o);u>0!==turned?k.quad('#c9d9fa',m(lo(-o),.05),m(lo(o),.05),m(C2,.05),m(D,.05)):k.quad('#c9d9fa',m(lo(o),.05),m(lo(-o),.05),m(D,.05),m(C2,.05));
    if(wall)k.tri(wall,q(u,0,-1),q(u,0,1),q(u,1,0));if(wall)k.tri(wall,q(u,0,1),q(u,0,-1),q(u,1,0))
   }
  },
  /** Hipped or pyramidal roof. */
  hip(c,x,y,z,w,d,h,ridge=0){
   const a=[[-1,1],[1,1],[1,-1],[-1,-1]].map(([i,j])=>[x+i*w/2,y,z+j*d/2]),l=[x-ridge/2,y+h,z],m=[x+ridge/2,y+h,z];
   for(const [e,f] of [[c,0],['#c9d9fa',.05]]){const g=(p,u)=>f?[p[0]+(u[0]-p[0])*.3,p[1]+(u[1]-p[1])*.3+f/v,p[2]+(u[2]-p[2])*.3]:p;
    k.quad(e,g(a[0],l),g(a[1],m),m,l);k.quad(e,g(a[2],m),g(a[3],l),l,m);k.tri(e,g(a[1],m),g(a[2],m),m);k.tri(e,g(a[3],l),g(a[0],l),l)}
  },
  /** A barrel vault along x, or along z when turned. */
  vault(c,x,y,z,w,d,h,{turned=false,n=10,ribs=0,rib='#e8f1fb',ends='#33506f'}={}){
   const q=(a,t)=>{const Y=y+h*sin(t),u=-cos(t);return turned?[x+u*w/2,Y,z+a*d/2]:[x+a*w/2,Y,z-u*d/2]};
   for(let i=0;i<n;i++){
    const a=i/n*PI,b=(i+1)/n*PI,col=typeof c==='string'?c:c[i%c.length];
    turned?k.quad(col,q(1,a),q(1,b),q(-1,b),q(-1,a)):k.quad(col,q(-1,a),q(1,a),q(1,b),q(-1,b));
    for(const e of [-1,1]){const m=turned?[x,y,z+e*d/2]:[x+e*w/2,y,z];k.tri(ends,m,q(e,a),q(e,b));k.tri(ends,m,q(e,b),q(e,a))}
    for(let j=0;j<=ribs&&ribs;j++){const u=-1+2*j/ribs,o=p=>[p[0]+(p[0]-x)*(turned?.02:0),p[1]+.035/v,p[2]+(p[2]-z)*(turned?0:.02)],g=.014*(turned?1:1);k.quad(rib,o(q(u-g,a)),o(q(u+g,a)),o(q(u+g,b)),o(q(u-g,b)));k.quad(rib,o(q(u+g,a)),o(q(u-g,a)),o(q(u-g,b)),o(q(u+g,b)))}
   }
  },
  /** A flat cut-out facing the reader. */
  die(c,x,y,z,pts,d=.5){
   const f=T.ShapeUtils.triangulateShape(pts.map(p=>new T.Vector2(...p)),[]),n=pts.length;
   for(const t of f){const q=t.map(i=>pts[i]),ccw=(q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[2][0]-q[0][0])*(q[1][1]-q[0][1])>0;const w=ccw?q:[q[0],q[2],q[1]];
    k.tri(c,...w.map(p=>[x+p[0],y+p[1],z+d/2]));k.tri(c,...[w[0],w[2],w[1]].map(p=>[x+p[0],y+p[1],z-d/2]))}
   for(let i=0;i<n;i++){const [a,b]=pts[i],[e,g]=pts[(i+1)%n];k.quad(c,[x+a,y+b,z+d/2],[x+a,y+b,z-d/2],[x+e,y+g,z-d/2],[x+e,y+g,z+d/2]);k.quad(c,[x+a,y+b,z+d/2],[x+e,y+g,z+d/2],[x+e,y+g,z-d/2],[x+a,y+b,z-d/2])}
  },
  /** A round-headed opening, lit from inside. */
  door(x,y,z,w,h,c='#ffc870',trim='#e8d5ae',round=true){
   const cut=(q)=>{const o=[[-w/2-q,0],[w/2+q,0]];if(round)for(let i=0;i<=10;i++){const a=i/10*PI;o.push([(w/2+q)*cos(a),h-w/2+(w/2+q)*sin(a)])}else o.push([w/2+q,h+q],[-w/2-q,h+q]);return o};
   k.die(trim,x,y,z+.02/s,cut(.06/s),.05/s);k.die(c,x,y,z+.05/s,cut(0),.05/s);k.box('#4b3040',x,y,z+.085/s,.03/s,h*.92,.02/s)
  },
  column(c,x,y,z,r0,h){k.drum(c,x,y,z,r0,h,r0*.84,10);k.box(c,x,y+h-r0*.5,z,r0*2.9,r0*.9,r0*2.9);k.box(c,x,y,z,r0*2.7,r0*.8,r0*2.7)},
  /** A square tower with a pointed roof. */
  spire(c,roof,x,y,z,w,h,tip,{win=true,round=false}={}){
   round?k.drum(c,x,y,z,w/2,h,w/2,14):k.box(c,x,y,z,w,h,w);
   if(win&&!round)for(const u of [0,1,2,3]){const a=u*PI/2,o=w/2+.03/s;const X=x+sin(a)*o,Z=z+cos(a)*o;k.box('#ffc870',X,y+h*.62,Z,u%2?.03/s:w*.36,h*.22,u%2?w*.36:.03/s)}
   k.box('#e8d5ae',x,y+h-.04/v,z,w*1.14,.09/v,w*1.14);
   const n=round?14:4,R=w*(round?.6:.8);for(let i=0;i<n;i++){const o=round?0:PI/4,a=i/n*2*PI+o,b=(i+1)/n*2*PI+o;k.tri(i%2?roof:roof,[x+R*sin(a),y+h+.05/v,z+R*cos(a)],[x+R*sin(b),y+h+.05/v,z+R*cos(b)],[x,y+h+tip,z])}
   k.dot(x,y+h+tip,z,.1,'#ffe8ad')
  },
  cross(x,y,z,h,c='#f5c45e'){k.box(c,x,y,z,h*.13,h,h*.13);k.box(c,x,y+h*.58,z,h*.58,h*.13,h*.13)},
  flag(x,y,z,h,c='#c8313f'){k.box('#cbb27a',x,y,z,.05/s,h,.05/s);k.die(c,x,y+h*.62,z,[[0,0],[h*.5,h*.03],[h*.5,h*.35],[0,h*.36]],.03/s)},
  /** Clock faces have hands and no figures. */
  clock(x,y,z,R){k.die('#f6e9c8',x,y,z,Array.from({length:18},(_,i)=>[R*cos(i*PI/9),R*sin(i*PI/9)]),.04/s);k.die('#2a2438',x,y,z+.04/s,[[-.09*R,0],[.09*R,0],[.05*R,.78*R],[-.05*R,.78*R]],.02/s);k.die('#2a2438',x,y,z+.04/s,[[0,-.09*R],[.56*R,-.05*R],[.56*R,.05*R],[0,.09*R]],.02/s);k.dot(x,y,z+.08/s,.09,'#ffe8ad')},
  /** A bent sheet: points along, width across z. */
  sheet(c,pts,w,under=c){for(let i=1;i<pts.length;i++){const [a,b,d]=pts[i-1],[e,f,g]=pts[i];k.quad(c,[a,b,d+w/2],[e,f,g+w/2],[e,f,g-w/2],[a,b,d-w/2]);k.quad(under,[a,b,d-w/2],[e,f,g-w/2],[e,f,g+w/2],[a,b,d+w/2])}},
  stairs(x,z,w,n=5,c='#e8d5ae',rise=.45,run=.9){for(let i=0;i<n;i++)k.box(i%2?c:'#cbb58d',x,0,z+(n-i)*run-run/2,w,rise*(i+1),run)},
  dot(x,y,z,q=.06,c='#ffd98a',d=.1){bulbs.push([...P(x,y,z),q,c,d])},
  string(x0,y0,z0,x1,y1,z1,n,q=.05,sag=0){for(let i=0;i<=n;i++){const u=i/n;k.dot(x0+(x1-x0)*u,y0+(y1-y0)*u-sag*sin(PI*u),z0+(z1-z0)*u,q,pal[i%pal.length],.2*u)}},
  warm:()=>r.pick(warm),
  /** Something of its own stands higher than the card does. */
  tall(y){high=max(high,y)}
 };
 // A name that really is on the building, as lit letters.
 const signs=[];
 k.sign=(text,x,y,z,w,h,{c='#ffffff',bg=null,font='900 100px Arial,Helvetica,sans-serif',down=false,yaw=0,glow=1.35}={})=>signs.push({text,x,y,z,w,h,c,bg,font,down,yaw,glow});
 /** A small painted panel: draw(context, width, height). */
 k.art=(draw,x,y,z,w,h,{yaw=0,glow=1}={})=>signs.push({draw,x,y,z,w,h,yaw,glow});
 /** One line of letters laid along a curved wall: path is a list of [x, z] from left to right. */
 k.bent=(text,path,y,h,o={})=>signs.push({text,path,x:0,y,z:0,w:path.slice(1).reduce((a,p,i)=>a+hypot(p[0]-path[i][0],p[1]-path[i][1]),0),h,c:'#ffffff',font:'900 100px Arial,Helvetica,sans-serif',yaw:0,glow:1.35,...o});
 k.hallWall=(w,x0,x1,z,y0,y1)=>{const e={x:x0,z,L:x1-x0,ux:1,uz:0,nx:0,nz:1};k.quad(w.c,[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]);face(e,y0,y1,w)};
 high=max(high,k.H);skin.extra?.(k);
 // How high it really reaches, crown included.
 for(const a of stock.bins.values())for(let i=1;i<a.length;i+=3)high=max(high,a[i]/v);
 const node=group(),lights=new Garland(node);
 stock.cut(node,skin.bright||1,skin.glow||1).seal();for(const b of bulbs)lights.dot(...b);
 for(const q of signs)node.add(letters(q,s,v));
 const outline=convex(hull.map(([x,z])=>[x*s,z*s])),span=i=>max(...outline.map(p=>p[i]))-min(...outline.map(p=>p[i]));
 return {node,lights,height:high*v,outline,size:[span(0),span(1)]}
}
export function convex(pts){
 const q=[...pts].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),turn=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),half=l=>{const h=[];for(const p of l){while(h.length>1&&turn(h[h.length-2],h[h.length-1],p)<=0)h.pop();h.push(p)}h.pop();return h};
 return [...half(q),...half(q.reverse())]
}
/** Card scale of a landmark: [ground, upright]. Big ones are compressed, small ones grow. */
export function measure(key,skin){
 const B=(skin.face??180)*PI/180,cb=-cos(B),sb=sin(B);let a=1e9,b=-1e9,c=1e9,d=-1e9,H=1;
 const R=skin.keep&&!skin.keep({p:[[0,0]],z:[9]})&&!models[key]?[]:models[key]||[];
 for(const [xs,ys,zs] of R)xs.forEach((e,i)=>{const x=(e*cb+ys[i]*sb)/10,z=(e*sb-ys[i]*cb)/10;a=min(a,x);b=max(b,x);c=min(c,z);d=max(d,z);H=max(H,zs[i]/10*(skin.up||1))});
 if(skin.dims)[b,d,H]=skin.dims,a=c=0;
 const w=max(b-a,(d-c)*.72),z=skin.z||1,up=min(12.5,1.35+.29*Math.pow(H,.69))*min(1.16,z)/H;
 // A tower keeps its slender proportions; a long low one is lifted so that it still reads.
 const s=min(min(11.5,1.35*Math.pow(w,.44))*z/w,up/.8);
 return [s,min(up,s*2.9)]
}

function letters({draw,text,x,y,z,w,h,c,bg,font,down,yaw,glow,path},s,v){
 const W=w*s,H=h*v,px=96,cw=Math.min(1024,Math.max(64,Math.round(W*px))),ch=Math.min(1024,Math.max(48,Math.round(H*px)));
 const map=tex(cw,ch,(g,a,b)=>{
  if(draw)return draw(g,a,b);
  if(bg){g.fillStyle=bg;g.fillRect(0,0,a,b)}
  g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';const lines=down?[...text]:text.split('\n'),lh=b/lines.length;
  g.font=font;const wide=Math.max(...lines.map(l=>g.measureText(l).width)),k=Math.min(a*.94/wide,lh*(down?1.02:.92)/74);
  lines.forEach((l,i)=>{g.save();g.translate(a/2,lh*(i+.53));g.scale(k,k);g.fillText(l,0,0);g.restore()})
 });
 map.anisotropy=8;
 let geo=new T.PlaneGeometry(W,H);
 if(path){const n=path.length-1;geo=new T.PlaneGeometry(W,H,n,1);const q=geo.attributes.position,uv=geo.attributes.uv;let run=0;const at=path.map((p,i)=>i?run+=hypot(p[0]-path[i-1][0],p[1]-path[i-1][1]):0);for(let i=0;i<q.count;i++){const j=i%(n+1);q.setX(i,path[j][0]*s);q.setZ(i,path[j][1]*s);uv.setX(i,at[j]/run)}}
 const m=new T.Mesh(geo,new T.MeshBasicMaterial({map,transparent:!bg,color:new T.Color(glow*1.35,glow*1.35,glow*1.35),depthWrite:!!bg}));
 m.position.set(x*s,y*v,z*s+.03);m.rotation.y=yaw;m.renderOrder=2;return m
}
