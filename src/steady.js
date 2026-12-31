// A calm camera. The line turns ninety degrees again and again; a camera that turns with it makes people
// seasick. So the whole way is laid out beforehand and drawn once more with a stiff ruler: the curve that
// bends least while staying near the old one, and through it exactly where the train stands (a smoothing
// spline). The train may turn in the picture; the picture itself hardly does.
/** want: samples, hold: how firmly each is kept, stiff: larger is straighter. Solves (W + stiff D'D) y = W want. */
export function ruler(want,hold,stiff){
 const n=want.length,a=new Float64Array(n),b=new Float64Array(n),c=new Float64Array(n),y=new Float64Array(n);
 for(let i=0;i<n;i++){a[i]=hold[i];y[i]=hold[i]*want[i]}
 for(let i=0;i+2<n;i++){a[i]+=stiff;a[i+1]+=4*stiff;a[i+2]+=stiff;b[i]-=2*stiff;b[i+1]-=2*stiff;c[i]+=stiff}
 // LDL' of a symmetric band matrix, two places wide.
 for(let i=0;i<n;i++){const d=a[i],p=b[i]/d,q=c[i]/d;if(i+1<n){a[i+1]-=p*b[i];y[i+1]-=p*y[i];if(i+2<n){b[i+1]-=p*c[i];a[i+2]-=q*c[i];y[i+2]-=q*y[i]}}b[i]=p;c[i]=q;y[i]/=d}
 for(let i=n-2;i>=0;i--)y[i]-=b[i]*y[i+1]+(i+2<n?c[i]*y[i+2]:0);
 return y
}
/** How stiff the ruler has to be to take out everything quicker than so many seconds. */
export const stiffness=(seconds,hz)=>(seconds*hz/(2*Math.PI))**4;
/** Read a table between its entries without a corner at any of them. */
export function between(v,x){
 const n=v.length,i=Math.max(0,Math.min(n-2,Math.floor(x))),u=Math.max(0,Math.min(1,x-i)),p=v[Math.max(0,i-1)],a=v[i],b=v[i+1],q=v[Math.min(n-1,i+2)];
 return a+.5*u*(b-p+u*(2*p-5*a+4*b-q+u*(3*(a-b)+q-p)))
}
