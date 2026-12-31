// Fold-up winter bungalows. Model units are local to each front stoop.
// The track and river use different scales, so reserve the dry bank first.
import {T,Cut,Garland,group,put,print,rect,scene,snow,blue,fold,lastPiece,zone,spill,createPrng} from './paper.js';
import {housePaint,finery,hillside} from './lanterns.js';
import {rail,cut} from './route.js';
import {wreath,bank} from './express.js';
import {sections} from './streets.js';
import {taken} from './landmarks/landmarks.js';
import {goldbarHas} from './goldbar.js';
const {sin,cos,PI}=Math;
const ivory='#ffe2af',pine='#185539',ink='#262239',brass='#f8bc42';
const palettes=[
 ['#ff1b23','#39ff8a','#3098ff','#ffcd45','#ff3c72','#61d9ff'],
 ['#ffe391','#ffbe59','#ffedc8','#ffbf45'],
 ['#ff3127','#ffab3c','#fa3425','#4cf886','#1bc87d'],
 ['#79d0ff','#caa2ff','#ff69cd','#65eaff','#ffeeb5']
];
const homes=[],rand=createPrng(31598);
const setbacks=[12,13,11,11,10,11,14,13,15,19,20,17,14,12,9,10,11,14,12,11,10,12,20,24];
export function shores(x){
 const j=Math.max(1,sections.findIndex(p=>p[0]>=x));
 const a=sections[j-1],b=sections[j],u=(x-a[0])/(b[0]-a[0]);
 const near=rail(x).z-setbacks[j-1]*(1-u)-setbacks[j]*u;
 return [near,near-(a[3]*(1-u)+b[3]*u)*.055]
}
function lot(x,setback,type,far=false,yaw=rail(x).yaw*.8,ground=-.19){
 const z=rail(x).z-setback;
 if((far||![16.5,183.5,330,356,392].includes(x))&&(taken(x,z,far?3:4)||goldbarHas(x,z)||x>200&&x<404))return;
 homes.push({x,z,type,far,yaw,ground})
}
// Leave the Muttart pyramids, bridge approaches, and the working plant clear.
for(const [x,k] of [[330,6],[356,7],[392,0]]){
 const az=rail(x).yaw,space=rail(x).z-shores(x)[0];
 // Extra clearance for the projecting porch on the tight eastbound bend.
 const margin=2.3*sin(az)**2;
 lot(x,Math.min(space-3.65,rand.range(6.6,9.4))+margin,k,false,az)
}
// The far terraces overlook the river, with breaks for the bridges and dome.
for(const x of [320,330,341,352,363,374,385]){
 const far=shores(x)[1];
 lot(x,rail(x).z-far+rand.range(6.6,10.7),rand.int(0,11),true,rail(x).yaw*.54,rand.range(1.6,3.7))
}
// Beside the line below the floating islands, as they always stood.
for(const [X,k,depth] of [[616,0,9.6],[627,5,8.2],[638,2,9.1],[649,7,7.8],[660,9,8.4],[671,4,8],[682,8,9.2]])lot(X-cut,depth,k);
for(const X of [550,561,572,586,597,609,620,631,642,653,664,675,689,700,711]){
 const x=X-cut,z=(X<686?-56-Math.max(0,X-526)*.15:Math.min(-54,rail(x).z-18))+2.65*sin(X*1.12);
 lot(x,rail(x).z-z,rand.int(0,11),true,rand.range(-.36,.36),(X<592?1.36:.7)+.66*cos(X*.32))
}
for(const [x,z,k,yaw] of [[-9,-10,8,.16],[8.6,-11,4,-.15],[16.5,-9.5,6,.22],[24,-6,11,-.3],[33,-6,7,.28],[183.5,-17.6,1,.2],[706-cut,-9,9,.1],[750-cut,-7,3,-.1],...[[758,-10,8,.2],[767.5,-9,0,.28],[822.5,-9,11,-.17],[833.5,-10,9,.2],[844.5,-12,10,-.23]].map(([x,...k])=>[x-cut,...k])])lot(x,rail(x).z-z,k,false,yaw);
export const rooftops=homes.filter(h=>!h.far);
export let townCount=0;
export const houseCount=homes.length;
export function inGarden(x,z){
 return homes.some(p=>!p.far&&Math.abs(x-p.x)<6.4&&
  Math.abs((x-p.x)*cos(p.yaw)-(z-p.z)*sin(p.yaw))<4.38&&
  Math.abs((x-p.x)*sin(p.yaw)+(z-p.z)*cos(p.yaw))<4.6)
}
// Printed shiplap, recessed glazing and soft curtains. The window mask lights
// only the glass. Dark glazing bars, trees and sills stay dark at full glow.
function elevation(w,h,colour,windows,k){
 return P=>{
  const {g,r}=P;
  P.gradient('#483043',colour);
  for(let j=0;j<h/.184;j++){
   const y=.184*j;
   g.fillStyle=colour;g.fillRect(-w/2,y,w,.158);
   g.fillStyle='#fff6c435';g.fillRect(-w/2,y+.117,w,.028);
   if(k%3===2)for(let i=0;i<w/.51;i++){
    g.fillStyle=r()<.5?'#fee5b42f':'#4621354f';
    g.fillRect(-w/2+(.5*(j%2)+i)*.51,y,.478,.157)
   }
  }
  const panes=(g,emit)=>{
   for(const [x,y,a,b,wide,lit] of windows){
    const L=x-a/2,R=x+a/2;
    g.fillStyle=emit?'black':'#543441';g.fillRect(L-.155,y-.15,a+.31,b+.26);
    g.fillStyle=emit?'black':ivory;g.fillRect(L-.106,y-.08,a+.212,b+.18);
    const grad=g.createLinearGradient(0,y,0,y+b);
    grad.addColorStop(0,lit?'#f8923b':'#1c2a43');grad.addColorStop(.55,lit?'#ffdb85':'#48557a');
    grad.addColorStop(1,lit?'#d25723':'#26203e');
    g.fillStyle=emit&&!lit?'black':grad;g.fillRect(L,y,a,b);
    if(wide){
     for(const side of [-1,1]){
      const X=x+side*a/2;
      g.fillStyle=emit?'#58211d':(k%2?'#a03638':'#e28c5d');
      g.beginPath();g.moveTo(X,y);g.lineTo(X-side*a*.14,y);
      g.quadraticCurveTo(X-side*a*.06,y+.34*b,X-side*a*.36,y+b);
      g.lineTo(X,y+b);g.fill()
     }
     for(let i=0;i<3;i++){
      const Y=y+i*.19*b,s=(.21-i*.045)*a;
      g.beginPath();g.moveTo(x-s,Y);g.lineTo(x,Y+b*.45);g.lineTo(x+s,Y);
      g.fillStyle=emit?'black':pine;g.fill()
     }
    }
    g.fillStyle=emit?'black':'#4a2b33';
    for(const xx of wide?[.23,.77]:[.5])g.fillRect(L+a*xx-.027,y,.054,b);
    g.fillRect(L,y+b*.76,a,.047)
   }
  };
  panes(g,false);P.glow(ctx=>panes(ctx,true));P.innerShade(ink,{alpha:.21})
 }
}
function eaves(c,l,x,y,X,Y,z,choice,r=.068){
 const n=Math.ceil(Math.hypot(X-x,Y-y)/.255);
 c.line(ink,x,y,X,Y,z,.053);
 for(let j=0;j<=n;j++){
  const u=j/n;
  l.dot(x+(X-x)*u,y+(Y-y)*u,z+.07,r,choice[j%choice.length],.35*u)
 }
}
function cottage(k){
 const type=k%4,tall=type===3||k===5,w=[7.4,6.72,7.65,6.95][type],a=w/2;
 const h=tall?5.25:3.49,d=3.33,rise=[1.9,2.6,1.36,1.82][type],front=group(),c=new Cut(front);
 const pal=palettes[[0,1,2,0,3,1,0,2,1,3,0,1][k]],l=new Garland(front),colour=housePaint(k);
 const right=k%3!==1,door=type===1?0:(right?1:-1)*1.82,ax=type===1?0:-door*.77;
 const windows=type===1?[[-2.04,1,1.27,1.63,false,true],[2.04,1,1.27,1.63,false,true]]:
  [[ax,.99,2.98,1.76,true,true]];
 if(tall)for(const xx of [-2.24,0,2.24])windows.push([xx,3.48,1.12,1.22,false,xx!==0||k%2]);
 // Each front and its relief share a crease. Rear roof planes meet at the ridge.
 print(front,rect(w,h),elevation(w,h,colour,windows,k),0,0,0,{pxPerUnit:56,glowColor:'#ffaf4b'});
 c.block(colour,0,h/2,-d/2-.074,w,h,d);
 const beam=type===1?'#51302e':ivory;
 c.block('#604a53',0,.22,.05,w,.44,.1);
 c.block(ivory,0,.46,.076,w,.071,.15);
 for(const s of [-1,1]){
  c.block(beam,s*(a-.068),h/2,.074,.112,h,.136);
  c.die(colour,s*a,h,-d/2,[[-d/2,0],[0,rise],[d/2,0]],.09,0,PI/2);
  for(let j=0;j<(tall?2:1);j++){
   const y=1.8+j*2.18;
   c.block(ivory,s*(a+.017),y,-1.82,.074,1.3,1.26);
   c.block(ink,s*(a+.069),y,-1.82,.045,1.13,1.12);
   c.block(k%3?'#edaa51':'#4e699c',s*(a+.106),y,-1.82,.051,1.05,1);
   c.block(beam,s*(a+.14),y,-1.82,.056,1.13,.063);
   c.block(beam,s*(a+.14),y,-1.82,.056,.058,1.12)
  }
  const phi=Math.atan2(rise,d/2),len=Math.hypot(rise,d/2);
  c.block(ink,0,h+rise/2,-d/2+s*d/4,w+.45,.19,len+.48,phi*s);
  c.block(snow,0,h+rise/2+.13,-d/2+s*d/4,w+.52,.17,len+.48,phi*s)
 }
 const chimney=(right?-1:1)*a*.72;
 c.block('#924331',chimney,h+rise-.06,-1.95,.76,1.98,.7);
 c.block(ink,chimney,h+rise+.87,-1.95,.91,.19,.82);
 c.block(snow,chimney,h+rise+1,-1.95,.92,.135,.88);
 c.block(beam,0,h-.174,.209,w+.34,.146,.131);
 eaves(c,l,-a-.18,h-.29,a+.18,h-.29,.312,pal,.072);
 for(const [x,y,m,b,wide,lit] of windows){
  c.block(beam,x,y-.127,.142,m+.43,.115,.243);
  c.block(snow,x,y-.052,.173,m+.49,.087,.252);
  if(wide){
   for(let j=0;j<12;j++)l.dot(x+.45*sin(j*2.4)*(1-j/13),y+.14+j*.095,.093,.049,pal[j%pal.length],.28);
   c.star(brass,x,y+1.34,.119,.154);l.dot(x,y+1.34,.16,.08);
   if(k%3!==0){
    for(const s of [-1,1])eaves(c,l,x+s*m/2,y,x+s*m/2,y+b,.143,pal,.055);
    eaves(c,l,x-m/2,y+b,x+m/2,y+b,.143,pal,.058)
   }
   spill(front,x,y+.55,.275,3.9,2.65,.24)
  }else if(lit)l.dot(x-.22,y+b*.6,.073,.113)
 }
 // Timber gable projecting over the porch. The steep entrances and the
 // smaller dormers use separate proportions, like the two streets.
 const gable=(x,y,half,r,depth,attic)=>{
  const peak=y+r,slope=Math.atan2(r,half),len=Math.hypot(half,r);
  c.die(type===1?'#e5bb83':colour,x,y,depth/2,[[-half,0],[0,r],[half,0]],depth);
  for(const s of [-1,1]){
   const X=x+s*half;
   c.block(ink,x+s*half/2,y+r/2,depth*.5,len+.38,.16,depth+.56,0,0,-s*slope);
   c.block(snow,x+s*half/2,y+r/2+.14,depth*.5,len+.44,.161,depth+.58,0,0,-s*slope);
   c.line(beam,X,y,x,peak,depth+.22,.14,.16);
   eaves(c,l,X,y-.05,x,peak-.05,depth+.327,pal,.07)
  }
  c.block(beam,x,y,depth+.1,2*half,.135,.19);
  if(attic){
   const Y=y+r*.34;
   c.block(ink,x,Y,depth+.048,.92,.98,.112);c.block('#ffc361',x,Y,depth+.125,.71,.79,.07);
   c.block(ink,x,Y,depth+.18,.063,.85,.05);c.block(ink,x,Y,depth+.18,.77,.063,.05);
   l.dot(x-.19,Y+.16,depth+.22,.106);
   for(const s of [-1,1])c.line(beam,x,y+.04,x+s*.64,y+.51,depth+.16,.108)
  }else{
   c.star(brass,x,y+.49,depth+.21,.343);l.dot(x,y+.5,depth+.29,.155)
  }
 };
 if(type===2){
  c.block(ink,door,2.875,.65,2.44,.185,1.69);
  c.block(snow,door,2.99,.65,2.53,.114,1.73);
  eaves(c,l,door-1.21,2.8,door+1.21,2.8,1.55,pal);
  gable(ax,3.8,1.04,1.43,.06,false)
 }else gable(door,2.916,type===1?1.48:1.29,type===1?3.53:tall?1.6:2.76,1.22,!tall);
 if(tall&&k%2===1)gable(-1.72,5.19,1.47,1.63,.3,false);
 c.block(beam,door,1.65,.133,1.43,2.27,.17);
 c.block(k%2?'#16464a':'#873240',door,1.66,.235,1.21,2.155,.052);
 c.block('#ffad52',door,2.118,.291,.741,.738,.055);
 c.block(ink,door,2.118,.326,.049,.74,.044);c.disk(brass,door+.442,1.414,.358,.074);
 wreath(c,door,1.43,.35,.334);
 for(const s of [-1,1]){
  const x=door+s*.923;
  c.block(beam,x,1.77,1.08,.128,2.35,.13);
  c.block(ink,x,1.022,1.09,.212,.83,.22);
  c.block(ivory,x,1.35,1.09,.25,.1,.24);
  c.block(brass,x,2.26,.25,.24,.45,.191);
  l.dot(x,2.26,.39,.156,'#ffe698');spill(front,x,2.26,.405,1.67,2,.59);
  for(let j=0;j<10;j++)l.dot(x,.68+j*.208,1.184,.061,pal[j%pal.length],.44);
  for(let j=0;j<5;j++)c.block(ink,x,1.04-.14*j,1.17+.26*j,.061,.82,.069);
  c.block(beam,x,1.16,1.691,.09,.075,1.26,.491);
  for(let j=0;j<9;j++)l.dot(x,1.48-.069*j,1.17+j*.13,.064,pal[j%pal.length],.45+j*.023)
 }
 c.block('#874c36',door,.26,.69,2.05,.55,1.24);
 for(let j=0;j<4;j++){
  const y=.59-.141*j,z=1.24+j*.277;
  c.block('#593942',door,y-.078,z,1.95,.158,.298);
  c.block(snow,door,y,z,2,.039,.294)
 }
 const pot=finery(c,l,k,a,h,rise,chimney);
 c.seal();return {front,l,h:h+rise,pot}
}

// lemo-animi prop cells. All four share a 584 x 786 frame and a foot
// anchor at y=711. A low fox keeps its real height relative to the deer.
const atlas=new T.TextureLoader().load(new URL('./yard-lights.webp',import.meta.url).href);
atlas.colorSpace=T.SRGBColorSpace;
const lantern=new T.MeshStandardMaterial({map:atlas,alphaTest:.43,emissiveMap:atlas,emissive:'#fff6d7',emissiveIntensity:1.36,roughness:1,side:T.DoubleSide});
const shapes=[0,1,2,3].map(i=>{
 const geo=new T.PlaneGeometry(584/643,786/643).translate(0,(711-393)/643,0);
 const uv=geo.attributes.uv;
 for(let j=0;j<4;j++)uv.setX(j,(uv.getX(j)+i)/4);
 return geo
});
function figure(parent,i,x,z,size){
 const card=put(parent,new T.Mesh(shapes[i],lantern),x,.04,z);
 card.scale.setScalar(size);card.castShadow=true;
 const colour=i===3?'#73b9ff':i===0?'#ff5132':'#ffbe4a';
 spill(parent,x,.036,z,size*1.89,size,.61,colour,true);
 spill(parent,x,size*.43,z-.156,size*1.9,size*1.9,.37,colour)
}
function garden(k){
 const root=group(),c=new Cut(root),l=new Garland(root),pal=palettes[k%4];
 const side=k%3===1?-1:1,door=k%4===1?0:1.82*side;
 const x=-side*(door===0?2.3:1.78);
 c.block('#748cb6',door,.023,2.75,1.52,.045,2.04);
 for(let j=0;j<3;j++)c.block('#b6cdf1',door,.048,2.38+j*.54,1.41,.027,.49);
 spill(root,door,.089,2.05,3.2,4.45,.49,'#ff993c',true);
 if(k%5===0){
  // The large glowing baubles on the lawn, with meridians and gold caps.
  for(let j=0;j<3;j++){
   const X=x+(j-1)*1.12,y=.57+.077*sin(j*4),Z=2+j*.17;
   const col=['#5ba6cb','#d32937','#f69923'][j];
   c.disk(col,X,y,Z,y,.14,20);
   c.rim(brass,X,y,Z+.092,y,.043);c.block(brass,X,y*2,Z,.32,.22,.185);
   for(let m=0;m<26;m++){
    const a=m/13*PI;
    l.dot(X+y*cos(a),y+y*sin(a),Z+.135,.048,pal[j],.01*m);
    if(m%2===0)l.dot(X+y*.46*cos(a),y+y*sin(a),Z+.137,.043,pal[j])
   }
   spill(root,X,y,Z+.19,1.51,1.51,.54,col);
   spill(root,X,.073,Z,2.1,2.2,.47,col,true)
  }
 }else{
  const i=[1,0,2,1,3,1,0,2,3,1,0,3][k];
  figure(root,i,x,2.24,2.07+(k%3)*.213);
  if(k===1||k===3||k===6||k===11)figure(root,(i+1)%4,x-side*1.35,2.52,1.39)
 }
 for(const s of [-1,1]){
  const X=s*3.42;
  for(let m=0;m<3;m++){
   const Y=.4+.059*m,Z=.88+m*.22;
   c.disk(m%2?'#123c42':'#17624e',X-.3*s*m,Y,Z,.62-.04*m,.22,12)
  }
  bank(c,X-s*.2,.79,1.54,1.8,.23,k+8);
  for(let j=0;j<14;j++)l.dot(X+s*(j*.112-.98),.44+.165*sin(j*1.69),1.524,.06,pal[j%pal.length],j*.033);
  if(k%3===2||s===1&&k%3===0){
   // Candy-cane stake lights.
   for(let j=0;j<12;j++){
    const a=Math.max(0,j-7)*PI*.25;
    l.dot(X+.247*(1-cos(a)),.1+Math.min(7,j)*.157+.252*sin(a),2.38,.104,j%2?'#fff4b6':'#ff1d25',.12)
   }
  }
 }
 c.seal(false);
 return {root,l}
}
function terrace(x,z,h,yaw){
 const base=zone(group(scene,x,-.205,z),x,65),c=new Cut(base);
 base.rotation.y=yaw;
 // Snow-covered solid foundations with a soft cut edge toward the river.
 c.die(blue,0,0,-.88,[[-6,-.22],[-3.91,h-.06],[3.91,h-.06],[6,-.22]],5.93);
 c.block(snow,0,h-.066,-.88,7.96,.128,6);
 for(const side of [-1,1]){
  const size=3.2+1.19*cos(x*side+.7);
  const X=side*4.34;
  c.block(ink,X,h*.37,1.34+side,.14,h*.78,.12);
  for(let j=0;j<3;j++){
   const r=size*(.315-j*.049);
   const b=h*.48+size*(.24*j);
   c.die('#144455',X,b,1.34+side,[[0,size*.52],[-r,0],[0,.06],[r,0]],.26);
   c.die(snow,X,b,1.48+side,[[0,size*.54],[-r*.94,.045],[-r*.28,size*.292],[0,size*.34],[r*.42,size*.242],[r*.92,.054]],.061)
  }
 }
 for(let i=0;i<3;i++){
  const y=h+.18-i*.42;
  const pts=[[-6,-.15],[-6,.14]];
  for(let j=1;j<16;j++)pts.push([(j-8)*.75,Math.max(.08,y*(1-.0022*Math.abs(j-8)**3)+.093*sin(x+j))]);
  pts.push([6,.14],[6,-.15]);
  c.die([blue,'#9cb8de',snow][i],0,0,2.21+i*.35,pts,.09)
 }
 c.seal(false)
}
// A second layer, below the train. Short lengths follow the local tangent
// and break at crossings. No fence reaches across a bridge or a plant basin.
function winterWalk(x,i){
 const {yaw,z}=rail(x),d=5.68+.4*sin(x);if(taken(x+sin(yaw)*d,z+cos(yaw)*d,3.2))return;
 const root=group(),c=new Cut(root),l=new Garland(root);
 const pal=palettes[[1,0,1,2,3][i%5]];
 const lamppost=pos=>{
  c.block('#722f35',pos,.54,0,.16,1.18,.18);
  c.block(brass,pos,1.085,0,.276,.11,.26);
  c.block(ink,pos,1.322,0,.254,.37,.242);
  c.block('#ffb847',pos,1.32,0,.235,.31,.265);
  c.block(snow,pos,1.527,0,.32,.105,.31);
  l.dot(pos,1.36,.188,.124,'#ffd166')
 };
 for(const X of [-3.3,0,3.3])lamppost(X);
 for(const s of [-1,1]){
  // Juniper swags, scalloped with lights and snow.
  const y=u=>1.02-.36*sin(PI*u);
  for(let j=0;j<14;j++){
   const u=j/14,X=3.3*u*s;
   c.line(pine,X,y(u),X+s*3.3/14,y(u+1/14),.034,.205,.142);
   c.line(snow,X,y(u)+.091,X+s*3.3/14,y(u+1/14)+.091,.059,.057,.161);
   l.dot(X,y(u),.14,.063,pal[(j+2)%pal.length],s*(u-.5)*.35+.17)
  }
 }
 wreath(c,0,.872,.18,.386);
 if(i%3===1)figure(root,1,-1.78,.48,1.57);
 else if(i%3===2)figure(root,3,1.51,.65,1.58);
 else for(let j=0;j<3;j++){
  const X=-2.42+.6*j,h=.48+.25*sin(1.27*j);
  c.block(['#bc2036','#197677','#cf395c'][j],X,h/2,.61,.57,h,.61);
  c.block(brass,X,h/2,.61,.095,h+.038,.645);
  c.block(brass,X,h/2,.61,.59,h+.019,.091);
  c.disk(brass,X,h+.061,.61,.086);
 }
 spill(root,0,.06,0,8.51,2.65,.44,'#ffb756',true);
 c.seal(false);
 l.seal(fold(root,x+sin(yaw)*d,z+cos(yaw)*d,1.67,{y:-.178,yaw,kind:'city'})+.1)
}
export function neighbourhood(){
 // Reuse each cut and print. Give each house its own hinge and bulb timing.
 const templates=new Map(),yards=new Map();
 townCount=hillside();
 for(const home of homes){
  const {x,z,ground,type:k,far,yaw}=home;
  if(!templates.has(k))templates.set(k,cottage(k));
  const source=templates.get(k),p=source.front.clone();
  // The hinge scales its root. Store perspective variation one level down.
  const root=group();root.add(p);
  if(far)p.scale.setScalar(.735+.106*cos(x*.97));
  // Only the emissive uniform varies between houses of the same design.
  const card=p.children[0],mats=card.material.slice();
  mats[0]=mats[0].clone();card.material=mats;
  card.userData.setGlow=v=>{mats[0].emissiveIntensity=v*(far?.75:1)};
  const pace=far?1.8:1.4;
  const lights=new Garland(p);lights.b=source.l.b;
  const rise=fold(root,x,z,source.h,{y:ground,yaw,kind:far?'city':'home',pace});
  home.piece=lastPiece();
  lights.seal(rise+.08);
  if(far){terrace(x,z,ground+.208,yaw);continue}
  if(!yards.has(k))yards.set(k,garden(k));
  const yard=yards.get(k),plot=group(),g=yard.root.clone();plot.add(g);
  const lamps=new Garland(g);lamps.b=yard.l.b;
  // Hinge at the street edge so the yard decorations lie against the
  // path when flat, then lift on a second beat after the door.
  const edge=3.74;
  g.position.z=-edge;
  lamps.seal(fold(plot,x+sin(yaw)*edge,z+cos(yaw)*edge,2.5,
   {delay:.16,y:-.173,yaw,kind:'yard',pace:1.4})+.14)
 }
 [325,340,362,384].forEach(winterWalk)
}
