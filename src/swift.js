// Three.js measures and shades every sheet of card through one small object per point. The same sums straight on the
// numbers give the same results to the last bit, and the card opens sooner. Anything unusual goes the old way.
import {BufferGeometry,Box3,Sphere,Float32BufferAttribute,BufferAttribute,ExtrudeGeometry,ShapeUtils,Vector2} from 'three';
const plain=a=>a&&a.array instanceof Float32Array&&a.itemSize===3&&!a.isInterleavedBufferAttribute&&!a.isGLBufferAttribute&&!a.normalized;
const {prototype:G}=BufferGeometry,{min,max,sqrt,abs}=Math,was={box:Box3.prototype.setFromBufferAttribute,sphere:G.computeBoundingSphere,normals:G.computeVertexNormals};
Box3.prototype.setFromBufferAttribute=function(a){
 if(!plain(a))return was.box.call(this,a);
 const v=a.array,n=a.count*3;let x=Infinity,y=Infinity,z=Infinity,X=-Infinity,Y=-Infinity,Z=-Infinity;
 for(let i=0;i<n;i+=3){const p=v[i],q=v[i+1],r=v[i+2];x=min(x,p);y=min(y,q);z=min(z,r);X=max(X,p);Y=max(Y,q);Z=max(Z,r)}
 this.min.set(x,y,z);this.max.set(X,Y,Z);return this
};
const room=new Box3();
G.computeBoundingSphere=function(){
 const a=this.attributes.position;if(!plain(a)||this.morphAttributes.position)return was.sphere.call(this);
 const s=this.boundingSphere??=new Sphere();room.setFromBufferAttribute(a).getCenter(s.center);
 const {x,y,z}=s.center,v=a.array,n=a.count*3;let far=0;
 for(let i=0;i<n;i+=3){const p=x-v[i],q=y-v[i+1],r=z-v[i+2];far=max(far,p*p+q*q+r*r)}
 s.radius=sqrt(far)
};
G.computeVertexNormals=function(){
 const a=this.attributes.position;if(this.index||!plain(a)||this.attributes.normal||a.count%3)return was.normals.call(this);
 const v=a.array,n=a.count*3,o=new Float32Array(n);
 for(let i=0;i<n;i+=9){
  const bx=v[i+3],by=v[i+4],bz=v[i+5],cx=v[i+6]-bx,cy=v[i+7]-by,cz=v[i+8]-bz,ax=v[i]-bx,ay=v[i+1]-by,az=v[i+2]-bz;
  o[i]=cy*az-cz*ay;o[i+1]=cz*ax-cx*az;o[i+2]=cx*ay-cy*ax;
  const x=o[i],y=o[i+1],z=o[i+2],k=1/(sqrt(x*x+y*y+z*z)||1);
  o[i]=o[i+3]=o[i+6]=x*k;o[i+1]=o[i+4]=o[i+7]=y*k;o[i+2]=o[i+5]=o[i+8]=z*k
 }
 this.setAttribute('normal',new BufferAttribute(o,3))
};
/** What new ExtrudeGeometry(new Shape(points), {depth, bevelEnabled: false}) makes of a plain outline, without its UVs. */
export function slab(points,depth){
 const line=[];for(const [x,y] of points){const l=line[line.length-1];if(!l||l.x!==x||l.y!==y)line.push(new Vector2(x,y))}
 if(!ShapeUtils.isClockWise(line))line.reverse();
 let p=line[0];for(let i=1;i<=line.length;i++){const k=i%line.length,q=line[k],dx=q.x-p.x,dy=q.y-p.y,s=max(abs(q.x),abs(q.y),abs(p.x),abs(p.y));if(dx*dx+dy*dy<=1e-20*s*s){line.splice(k,1);i--;continue}p=q}
 const faces=ShapeUtils.triangulateShape(line,[]),n=line.length,m=faces.length,o=new Float32Array((m*2+n*2)*9);let k=0;
 const at=(i,z)=>{const q=line[i];o[k++]=q.x;o[k++]=q.y;o[k++]=z};
 for(const f of faces){at(f[2],0);at(f[1],0);at(f[0],0)}for(const f of faces){at(f[0],depth);at(f[1],depth);at(f[2],depth)}
 for(let j=n-1;j>=0;j--){const i=j?j-1:n-1;at(j,0);at(i,0);at(j,depth);at(i,0);at(i,depth);at(j,depth)}
 const g=new BufferGeometry();g.type='ExtrudeGeometry';g.setAttribute('position',new BufferAttribute(o,3));g.computeVertexNormals();return g
}
export const original=was;
