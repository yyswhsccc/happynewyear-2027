// The big ride through the magic valley, laid out like a steel looping coaster: a chain
// lift, a breath at the top, a near-vertical drop, a vertical loop, a climbing banked
// turn, a full roll over a hill, a dive and a helix round the crystal castle.
// Worked out by walking the line: heading, climb and bank are eased along its length, so
// the train keeps a true "up" even when it is upside down.
const {sin,cos,PI,hypot,max,min,abs,sqrt}=Math,D=PI/180;
const ramp=(u,r=.24)=>{const a=1/(1-r);return u<r?a*u*u/(2*r):u>1-r?1-a*(1-u)**2/(2*r):a*(u-r/2)}; // eased in and out, steady between
const soft=u=>u<=0?0:u>=1?1:u*u*u*(u*(6*u-15)+10);
export function makeRide(rail,plainMile){
 const x0=626,x1=694,step=.25,q=[],marks={};
 const start=rail(x0);let p=[x0,0,start.z],psi=start.yaw,th=0,dist=0;
 const fwd=()=>[cos(psi)*cos(th),sin(th),-sin(psi)*cos(th)],over=()=>[-cos(psi)*sin(th),cos(th),sin(psi)*sin(th)],side=()=>[sin(psi),0,cos(psi)];
 const push=b=>{const u=over(),s=side();q.push({p:[...p],u:u.map((v,i)=>v*cos(b)+s[i]*sin(b))})};
 function seg(name,len,{yaw=0,pitch=0,bank=0,roll=0,slide=0,loop=0,r=.24}={}){
  if(name)marks[name]=dist;const n=Math.round(len/step),h=len/n,a0=psi,t0=th,f=u=>loop?u-loop*sin(2*PI*u)/(2*PI):ramp(u,r);
  for(let i=0;i<n;i++){
   const u=(i+.5)/n;psi=a0+yaw*D*f(u);th=t0+pitch*D*f(u);const v=fwd(),s=side(),w=slide*30*u*u*(1-u)**2/n;
   p=p.map((c,k)=>c+v[k]*h+s[k]*w);dist+=h;psi=a0+yaw*D*f((i+1)/n);th=t0+pitch*D*f((i+1)/n);
   const e=(i+1)/n;push(bank*D*soft(min(1,e/.3))*soft(min(1,(1-e)/.3))+roll*D*soft(e))
  }
 }
 push(0);
 seg('start',7);
 seg('lift',11,{pitch:45});seg('',33);seg('crest',11,{pitch:-45});
 seg('turn',27,{yaw:-180,pitch:0,bank:34});
 seg('drop',9,{pitch:-76});seg('',15);seg('',16,{pitch:78});
 seg('run',9,{pitch:-2});
 seg('loop',68,{pitch:360,loop:.44,slide:5});
 seg('climb',5);
 seg('sweep',54,{yaw:-180,bank:58,pitch:0,r:.2});
 seg('roll',11,{pitch:26});seg('',26,{pitch:-54,roll:360});seg('dive',14,{pitch:28});
 seg('helix',84,{yaw:372,bank:-56,r:.12});
 // Down to the street and flush with the plain track again.
 {const A=[...p],a=fwd(),b1=rail(x1),B=[x1,0,b1.z],b=[cos(b1.yaw),0,-sin(b1.yaw)],L=hypot(...A.map((v,i)=>v-B[i]))*1.25,n=Math.round(L*1.15/step),u0=q[q.length-1].u;marks.exit=dist;
  for(let i=1;i<=n;i++){const t=i/n,h1=2*t**3-3*t*t+1,h2=t**3-2*t*t+t,h3=-2*t**3+3*t*t,h4=t**3-t*t,o=A.map((v,k)=>h1*v+h2*a[k]*L+h3*B[k]+h4*b[k]*L),l=hypot(...o.map((v,k)=>v-p[k]));p=o;dist+=l;
   const m=.32*sin(PI*t)**2;q.push({p:[...p],lean:m,u:null})}
 }
 // Heights of the turning parts: lifted and lowered along the way.
 const lift=(from,to,dy)=>{let S=0;const L=marks[to]-marks[from];for(let i=1;i<q.length;i++){S+=hypot(...q[i].p0.map((v,k)=>v-q[i-1].p0[k]));q[i].p[1]+=dy*soft((S-marks[from])/L)}};
 for(const o of q)o.p0=[...o.p];
 lift('turn','drop',-1.6);lift('sweep','roll',15.5);lift('helix','exit',-11);
 // Whatever height is left over goes on the way out.
 const end=q[q.length-1].p[1];{const i0=q.findIndex(o=>o.u===null),y0=q[i0-1].p[1]-0;for(let i=i0;i<q.length;i++){const t=(i-i0+1)/(q.length-i0),raw=q[i].p0[1],from=q[i0-1].p0[1];const w=1-soft(t);q[i].p[1]=y0*w+0*raw*from}}
 const S=[0];for(let i=1;i<q.length;i++)S.push(S[i-1]+hypot(...q[i].p.map((v,k)=>v-q[i-1].p[k])));
 for(let i=0;i<q.length;i++){ // square the frame to the line
  const a=q[max(0,i-1)].p,b=q[min(q.length-1,i+1)].p,l=hypot(...b.map((v,k)=>v-a[k])),f=b.map((v,k)=>(v-a[k])/l);let u=q[i].u;
  if(!u){const s=[-f[2],0,f[0]],m=q[i].lean,up=[0,1,0].map((v,k)=>v-f[k]*f[1]),z=hypot(...up);u=up.map((v,k)=>v/z*cos(m)+s[k]*sin(m))}
  const d=u.reduce((c,v,k)=>c+v*f[k],0);u=u.map((v,k)=>v-d*f[k]);const z=hypot(...u);q[i].u=u.map(v=>v/z)
 }
 // Marks were counted before the heights were added: find them again by index.
 const M={};for(const [k,d] of Object.entries(marks)){let c=0,i=1;for(;i<q.length&&c<d-1e-6;i++)c+=hypot(...q[i].p0.map((v,j)=>v-q[i-1].p0[j]));M[k]=S[min(S.length-1,i-1)]}
 const from=plainMile(x0),length=S[S.length-1],top=max(...q.map(o=>o.p[1]));
 return {x0,x1,from,length,skipped:plainMile(x1)-from,q,S,marks:M,top}
}
/** The pose at distance d along the ride. */
export function poseAt(ride,d){
 const {S,q}=ride,find=e=>{e=max(0,min(S[S.length-1],e));let i=0,j=S.length-1;while(j-i>1){const m=(i+j)>>1;if(S[m]<e)i=m;else j=m}return [i,j,(e-S[i])/(S[j]-S[i]||1)]};
 const at=e=>{const [i,j,u]=find(e);return q[i].p.map((v,k)=>v+(q[j].p[k]-v)*u)},[i,j,u]=find(d),p=at(d),a=at(d-.4),b=at(d+.4),l=hypot(...b.map((v,k)=>v-a[k]))||1,f=b.map((v,k)=>(v-a[k])/l);
 let up=q[i].u.map((v,k)=>v+(q[j].u[k]-v)*u);const c=up.reduce((s,v,k)=>s+v*f[k],0);up=up.map((v,k)=>v-c*f[k]);const z=hypot(...up);up=up.map(v=>v/z);
 return {x:p[0],y:p[1],z:p[2],f,up,yaw:Math.atan2(-f[2],f[0]),pitch:Math.asin(max(-1,min(1,f[1]))),roll:0}
}
/** Speed on the ride: the chain, a breath at the top, then nothing but gravity, brakes at the end. */
export function paceOf(ride){
 const {marks:m,top,length}=ride,chain=8.6;
 return d=>{
  const y=poseAt(ride,d).y,fall=sqrt(max(20,38+25*(top-y)))*(1-.00052*max(0,d-m.drop)),k=soft((d-m.drop+5)/9),brake=soft((d-m.exit-4)/(length-m.exit-8));
  const crest=chain-2.9*soft((d-m.crest)/8)*(1-soft((d-m.drop+7)/7));return (crest*(1-k)+fall*k)*(1-brake)+9.4*brake
 }
}

/** Is there room beside and under the ride for something round, r wide and h high? */
export function clearOf(ride,x,z,r,h){
 if(x<ride.x0-30||x>ride.x1+20||z<-90||z>20)return true;
 const q=ride.q;for(let i=0;i<q.length;i+=4){const [a,b,c]=q[i].p;if(b-2.2<h&&hypot(a-x,c-z)<r+3)return false}return true
}
/** While the valley is being built the train stays on the street: the plain track, dressed as a ride. */
export function streetRide(rail,plainMile){
 const x0=501,x1=595,q=[],S=[0];for(let x=x0;x<=x1+1e-6;x+=.25){const r=rail(x);q.push({p:[x,0,r.z],u:[0,1,0]})}
 for(let i=1;i<q.length;i++)S.push(S[i-1]+hypot(...q[i].p.map((v,k)=>v-q[i-1].p[k])));
 const from=plainMile(x0),length=S[S.length-1];return {x0,x1,from,length,skipped:plainMile(x1)-from,q,S,marks:{},top:0,flat:true}
}
