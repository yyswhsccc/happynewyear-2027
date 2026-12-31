// The station clock, after the one on the corner tower by Manchester Square, but round: a face lit from
// behind, thin black frame, Roman numerals standing outwards all the way round, pierced black hands.
// It keeps Edmonton's own time, wherever the card is opened.
import {T,PI,put,group} from '../paper.js';
const {sin,cos}=Math,ink='#1b1720';
// Since 2026 Alberta stays six hours behind UTC the whole year (Official Time Act). Browsers with older
// time zone tables would still put the clocks back in winter, so the rule is written down here.
export const edmonton=(now=Date.now())=>{const d=new Date(now-6*36e5);return {h:d.getUTCHours(),m:d.getUTCMinutes(),s:d.getUTCSeconds()+d.getUTCMilliseconds()/1000}};
let face;
function dial(){
 if(face)return face;const S=1024,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d'),C=S/2;
 const w=g.createRadialGradient(C,C*.98,S*.05,C,C,S*.74);w.addColorStop(0,'#ffeda0');w.addColorStop(.55,'#fbd877');w.addColorStop(1,'#efb958');g.fillStyle=w;g.fillRect(0,0,S,S);
 g.strokeStyle='#fff6cf';g.lineWidth=14;g.beginPath();g.arc(C,C,C-9,0,2*PI);g.stroke();
 // Paper: a little fibre in the glow.
 g.globalAlpha=.05;for(let i=0;i<2600;i++){const x=(i*733.7)%S,y=(i*419.3)%S,a=i*1.7;g.strokeStyle=i%2?'#a8681e':'#ffffff';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+14*cos(a),y+14*sin(a));g.stroke()}g.globalAlpha=1;
 // Minutes round the edge.
 g.fillStyle=ink;for(let i=0;i<60;i++){const a=i/60*2*PI,k=.935,r=i%5?3.4:8;g.beginPath();g.arc(C+C*k*sin(a),C-C*k*cos(a),r,0,PI*2);g.fill()}
 // Numerals drawn with a broad pen: thick and thin strokes with serifs, tops outwards.
 const H=150,wide={I:30,V:84,X:88},bar=(x0,y0,x1,y1,t)=>{g.lineWidth=t;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()},serif=(x,y,l)=>bar(x-l,y,x+l,y,7);g.strokeStyle=ink;g.lineCap='butt';
 const glyph={I(x){bar(x,-H/2,x,H/2,17);serif(x,-H/2,17);serif(x,H/2,17)},V(x){bar(x-30,-H/2,x+1,H/2,18);bar(x+31,-H/2,x+2,H/2,7);serif(x-31,-H/2,17);serif(x+31,-H/2,15)},X(x){bar(x-32,-H/2,x+32,H/2,18);bar(x+32,-H/2,x-32,H/2,7);for(const e of [-1,1]){serif(x-32,e*H/2,15);serif(x+32,e*H/2,15)}}};
 ['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'].forEach((t,i)=>{const a=i/12*2*PI,r=C*.735;g.save();g.translate(C+r*sin(a),C-r*cos(a));g.rotate(a);let W=0;for(const q of t)W+=wide[q];const sq=Math.min(1,205/W);g.scale(sq,1);let x=-W/2;for(const q of t){glyph[q](x+wide[q]/2);x+=wide[q]}g.restore()});
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return face=t
}
/** A hand cut from black card: waisted, with pierced drops along it and a tail. L is its length. */
function hand(L,w,drops,mat){
 const s=new T.Shape(),half=[[-.2*L,.55*w],[-.16*L,1.15*w],[-.1*L,.5*w],[0,.9*w]];let last=.06*L;
 for(const [at,r] of drops){half.push([at*L-r*1.5,.42*w],[at*L-r*.7,r*.92],[at*L,r],[at*L+r*.8,r*.82],[at*L+r*1.7,.4*w])}half.push([.93*L,.34*w],[L,0]);
 s.moveTo(-half[0][1],half[0][0]);for(const [y,x] of half)s.lineTo(-x,y);for(const [y,x] of half.slice().reverse())s.lineTo(x,y);s.closePath();
 for(const [at,r] of drops){const h=new T.Path();for(let i=0;i<=16;i++){const a=-i/16*2*PI,x=r*.55*sin(a),y=at*L+r*.62*cos(a)*(cos(a)>0?1.25:1);i?h.lineTo(x,y):h.moveTo(x,y)}s.holes.push(h)}
 return new T.Mesh(new T.ShapeGeometry(s,4),mat)
}
/** half: the radius of the face. Returns a function that sets the hands. */
export function stationClock(parent,x,y,z,half){
 const p=group(parent,x,y,z),black=new T.MeshBasicMaterial({color:ink,side:T.DoubleSide});
 put(p,new T.Mesh(new T.CircleGeometry(half,64),new T.MeshBasicMaterial({map:dial(),color:new T.Color(1.12,1.1,1.04)})));
 put(p,new T.Mesh(new T.TorusGeometry(half*1.035,half*.055,10,72),black),0,0,half*.02);
 const u=half,hour=hand(.5*u,.03*u,[[.42,.062*u],[.72,.045*u]],black),minute=hand(.8*u,.024*u,[[.36,.04*u],[.62,.034*u]],black);hour.position.z=.035*u;minute.position.z=.055*u;p.add(hour,minute);
 const boss=put(p,new T.Mesh(new T.CircleGeometry(.05*u,20),black),0,0,.065*u);boss.renderOrder=1;
 return ({h,m,s})=>{const q=m+s/60;minute.rotation.z=-q/60*2*PI;hour.rotation.z=-((h%12)+q/60)/12*2*PI}
}
