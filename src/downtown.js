// Between the University and Rogers Place: Edmonton City Centre, as one sees it up 101 Street from the corner of 102 Avenue.
// On the left the western half with its sand-coloured corner tower, across the street the glass footbridge with the lattice
// and the name, on the right the white corner of the eastern half under TD Tower, and the sand-coloured block at its far end.
// After photographs of 2014 and 2026. Given where it stands on the page, not on the map (onPage).
import {Cut,group,scene,block,zone,onPage,dice,createPrng,picture,small} from './paper.js';
import {build,measure} from './landmarks/build.js';
import skins from './landmarks/skins.js';
import {garden} from './garden.js';
import {tree} from './xmas.js';
import {cottage} from './cottages.js';
import {raise} from './lamps.js';
import {drift,grass} from './winter.js';
import {way} from './route.js';
const {sin,cos,hypot,max,atan2,PI}=Math;
const none=()=>false,sand='#c3a06a',pale='#dcc08a',iron='#262c40',stone='#f1f3f7',teal='#2c5f74';
// The name as it is written on the house: one brush, letter joined to letter. Points of [x, y], y down.
const PEN=[
 [[172,84],[170,52],[132,48],[78,106],[46,176],[66,208],[118,186],[168,136],[190,122]],[[190,122],[168,172],[170,198],[192,188],[216,150]],[[206,90],[209,86]],
 [[252,42],[228,118],[208,180],[220,204],[246,180],[266,142]],[[206,112],[246,104],[292,98]],
 [[276,118],[258,166],[268,188],[298,160],[322,118]],[[322,118],[296,192],[268,262],[246,306]],
 [[424,92],[424,58],[384,54],[330,118],[302,190],[322,222],[376,196],[412,158]],
 [[404,166],[440,146],[446,124],[422,122],[400,162],[406,194],[440,184],[462,150]],[[472,122],[458,162],[444,198]],[[452,172],[482,132],[502,126],[498,154],[488,186],[500,196],[526,164]],
 [[574,42],[550,112],[528,180],[540,204],[566,178],[586,146]],[[522,110],[566,102],[624,92]],
 [[604,118],[592,158],[578,198]],[[588,166],[612,132],[638,120],[650,128]],
 [[640,168],[676,148],[684,126],[662,122],[638,160],[642,196],[676,202],[722,186],[762,182]]];
/** tone: of the letters, back: a light or a shadow round them. */
function name(g,a,b,tone,back){
 const k=Math.min(a/800,b/350);g.translate((a-800*k)/2,(b-350*k)/2+24*k);g.scale(k,k);g.lineCap=g.lineJoin='round';
 for(const [more,ink] of [[back?15:0,back],[0,tone]]){
  if(!ink)continue;g.fillStyle=ink;
  for(const p of PEN){
   const at=i=>p[max(0,Math.min(p.length-1,i))];
   for(let i=0;i<p.length-1;i++){
    const [A,B,C,D]=[at(i-1),at(i),at(i+1),at(i+2)],n=Math.ceil(hypot(C[0]-B[0],C[1]-B[1])/1.5);
    for(let j=0;j<=n;j++){const u=j/n,f=q=>B[q]+.5*u*(C[q]-A[q]+u*(2*A[q]-5*B[q]+4*C[q]-D[q]+u*(3*(B[q]-C[q])+D[q]-A[q]))),down=C[1]>B[1]?1:.72;g.beginPath();g.arc(f(0),f(1),8.6*down+more*.5,0,7);g.fill()}
   }
  }
  g.font='800 40px Arial,Helvetica,sans-serif';g.textAlign='left';g.textBaseline='alphabetic';if(more){g.strokeStyle=ink;g.lineWidth=more}
  [...'EDMONTON'].forEach((l,i)=>{const x=[0,33,68,108,146,183,214,252][i]+176;if(more)g.strokeText(l,x,22);else g.fillText(l,x,22)})
 }
}
/** The board on the corner tower: fireworks, no words. */
function board(g,a,b){
 g.fillStyle='#0d1230';g.fillRect(0,0,a,b);const r=createPrng(99);
 for(const [x,y,R,c] of [[.3,.4,.33,'#ff5a6e'],[.7,.34,.3,'#ffd257'],[.52,.7,.28,'#62e0d2'],[.16,.78,.16,'#ffffff'],[.86,.74,.17,'#c79bff']])for(let i=0;i<20;i++){
  const t=i/20*2*PI,q=R*b*(.8+.2*r());g.strokeStyle=c;g.lineWidth=b*.022;g.beginPath();g.moveTo(a*x+cos(t)*q*.25,b*y+sin(t)*q*.25);g.lineTo(a*x+cos(t)*q,b*y+sin(t)*q);g.stroke()}
}
/** The broadcaster's gem, which hangs on the sand-coloured wall: a disk and its petals. */
function gem(g,a,b){
 const m=a/2,R=a*.155,petal=(x,y,from,to)=>{g.beginPath();g.moveTo(x,y);g.arc(x,y,R,from,to);g.closePath();g.fill()};g.fillStyle='#e8202c';g.beginPath();g.arc(m,m,R,0,7);g.fill();
 for(let i=0;i<4;i++){const t=i*PI/2;petal(m+cos(t)*R*1.12,m+sin(t)*R*1.12,t-PI/2,t+PI/2);petal(m+cos(t)*R*2.05,m+sin(t)*R*2.05,t-PI/2,t+PI/2);const d=t+PI/4;petal(m+cos(d)*R*1.3,m+sin(d)*R*1.3,d-PI*.62,d+PI*.62)}
}
const centre={lights:'gold',keep:none,bulbs:280,extra:k=>{
 k.mark(-60,-24,65,17);
 const line=(c,x,y,X,Y,w,z)=>{const L=hypot(X-x,Y-y),a=-(Y-y)/L*w/2,b=(X-x)/L*w/2;k.quad(c,[x-a,y-b,z],[X-a,Y-b,z],[X+a,Y+b,z],[x+a,y+b,z])};
 // Cast panels: the walls are blank but for their joints.
 const joints=(x0,x1,y0,y1,z,n,c='#9c7d4e')=>{for(let i=1;i<n;i++)line(c,x0+(x1-x0)*i/n,y0,x0+(x1-x0)*i/n,y1,.22,z);line(c,x0,(y0+y1)/2,x1,(y0+y1)/2,.2,z)};
 const shops={c:iron,t:'#171c2c',st:'curtain',g:'#1f4656',g2:'#3f8b96',b:3.6,f:6.6,lit:.72};
 // West of 101 Street.
 k.hall(shops,-43,0,-5,33,7.4,36);k.hall({c:sand,t:pale,st:'blank'},-43,7.4,-5,34.6,9.6,38);joints(-60,-26,7.6,16.7,14.05,8);
 k.hall({c:'#3b4a68',t:'#8fb4cc',st:'curtain',g:'#2b5572',g2:'#8ecbe0',b:3,f:3,lit:.5},-45,17,-9,24,3.4,20);
 k.hall({c:pale,t:'#b1905a',st:'blank'},-20.6,0,1,11.8,24,28);k.box('#8f6c40',-20.6,12.6,15.1,10.2,10.4,.5);
 k.art((g,a,b)=>name(g,a,b,'#2a1d18','#ffd98a'),-20.6,18.2,15.5,10.4,6,{glow:1.05});
 k.box('#12141f',-20.6,5.6,15.2,9.8,6.6,.8);k.art(board,-20.6,8.9,15.75,9.1,5.9,{glow:1.25});for(const x of [-23.8,-20.6,-17.4])k.box(k.warm(),x,.5,15.1,2.3,3.5,.3);
 for(const [x,z,w,d] of [[-20.6,16.6,17,.5],[-20.6,13.4,17,.4],[-20.6,10.2,17,.4],[-28.6,8,.5,18],[-23.2,8,.4,18],[-18,8,.4,18],[-12.6,8,.5,18]])k.box(iron,x,25,z,w,.5,d);
 // The footbridge: a warm hall behind glass, white lattice, black masts, the roof falling a little to the east.
 const W=14.6,Z=9.6,low=8.2,roof=x=>21-.09*(x+W),rail=x=>17.6-.06*(x+W),bay=(2*W-3.2)/5,x0=-W+1.6;
 k.box(iron,0,6.1,4.8,2*W,.9,9.4);k.box(stone,0,7,Z-.3,2*W,1.3,.7);
 for(let i=0;i<5;i++){
  const a=x0+i*bay,b=a+bay,h=(rail((a+b)/2)-low)/3;
  for(let j=0;j<3;j++)for(let n=0;n<2;n++){const x=a+bay*n/2,y=low+h*j;k.quad(['#ffd690','#ffc566','#ffe0a8','#ffc566','#74aeb0','#ffd690','#ffcb78'][(i*6+j*2+n)%7],[x,y,Z-.25],[x+bay/2,y,Z-.25],[x+bay/2,j>1?rail(x+bay/2):y+h,Z-.25],[x,j>1?rail(x):y+h,Z-.25])}
  const p=rail((a+b)/2)-low;for(const [f,g] of [[0,.5],[.5,1]])for(const [u,w] of [[0,.5],[.5,1]]){line('#ffffff',a+bay*u,low+p*f,a+bay*w,low+p*g,.34,Z);line('#ffffff',a+bay*u,low+p*g,a+bay*w,low+p*f,.34,Z)}
 }
 for(const e of [-1,1])for(let j=0;j<6;j++)k.quad(j%2?'#4b97a8':teal,[e*(W-.8)-.8,7.2+j*2,Z-.2],[e*(W-.8)+.8,7.2+j*2,Z-.2],[e*(W-.8)+.8,9+j*2,Z-.2],[e*(W-.8)-.8,9+j*2,Z-.2]);
 for(let i=0;i<14;i++){const a=-W+i*2*W/14,b=a+2*W/14;k.quad(stone,[a,rail(a),Z],[b,rail(b),Z],[b,rail(b)+1.1,Z],[a,rail(a)+1.1,Z]);k.quad(i%3?'#2d6a80':'#58a4b4',[a+.1,rail(a)+1.1,Z-.1],[b-.1,rail(b)+1.1,Z-.1],[b-.1,roof(b),Z-.1],[a+.1,roof(a),Z-.1]);
  k.quad(iron,[a,roof(a),Z],[b,roof(b),Z],[b,roof(b)+.5,Z],[a,roof(a)+.5,Z]);k.quad(k.snow,[a,roof(a)+.55,Z+.2],[b,roof(b)+.55,Z+.2],[b,roof(b)+.55,0],[a,roof(a)+.55,0]);k.dot((a+b)/2,roof((a+b)/2)+.95,Z+.2,.055,k.pal[i%k.pal.length])}
 k.quad('#31405e',[W,6,0],[-W,6,0],[-W,roof(-W),0],[W,roof(W),0]);
 for(let i=0;i<=5;i++)k.box(iron,x0+i*bay,6.6,Z+.35,.4,15-.35*i,.4);
 for(const e of [-1,1])k.box(iron,e*(W-1.2),0,7.8,.9,6.2,.9);for(let i=0;i<10;i++)k.dot(-W+1.6+i*(2*W-3.2)/9,5.9,Z-.6,.07,'#ffd98a');
 k.art((g,a,b)=>name(g,a,b,'#ffffff','#1b2c48'),0,16.6,Z+.8,20,8.8,{glow:1.5});
 // 101 Street goes on under it, with the lights of its shops.
 for(const e of [-1,1])for(let i=0;i<5;i++)k.box(k.warm(),e*(W-.1),.7,-20+i*5,.2,3.2,3.4);
 // East of it: the white corner, and the tower in its frame of grey granite, glass in long bands.
 k.hall({c:stone,t:'#ffffff',st:'blank'},27.8,3.9,-3,26,6,33);k.hall({...shops,f:4,b:3.2},27.8,0,-3.6,25.4,3.9,33);k.box('#26344c',23.3,5.3,13.6,11,2.3,.4);for(let i=0;i<4;i++)k.box(i%3===1?'#3f8b96':k.warm(),19.4+i*2.6,5.6,13.85,2.2,1.7,.2);
 k.art((g,a,b)=>{g.fillStyle='#1f8a3b';g.fillRect(0,0,a,b);g.fillStyle='#ffffff';g.textAlign='center';g.textBaseline='middle';g.font=`900 ${b*.72}px Arial,Helvetica,sans-serif`;g.fillText('TD',a/2,b*.54)},36.2,7,13.95,3.2,3.2,{glow:1.2});
 k.hall({c:'#4a6a96',t:'#8f9bb0',st:'ribbon',g:'#4d86c2',b:1.9,f:1.95,h:.7,lit:.24,l:['#ffd685','#a9d4f2','#8cc0ea','#ffc261']},28.3,9.9,-10,23,30,19);k.hall({c:'#6b7486',t:'#98a2b4',st:'blank'},28.3,39.9,-10,23.6,3,19.6);for(const x of [17,24.2,32.4,39.6])k.box('#8a94a6',x,9.9,-.25,1.1,30,.8);for(const z of [-3,-10,-17])k.box('#8a94a6',39.7,9.9,z,.7,30,1);
 // And at the far end the block with the gem.
 k.hall({c:sand,t:pale,st:'blank'},53,8.6,-5,24,10.6,38);joints(41,65,8.8,18.9,14.05,6);
 for(const [x,y] of [[45,10.4],[50.5,10.4],[45,13.6]])k.box(x>48?k.warm():'#9fd0e6',x,y,14.1,4.2,1.5,.25);
 k.art(gem,58.6,15,14.3,4.6,4.6,{glow:1.3});
 k.hall({c:'#2b3040',t:'#3a4156',st:'curtain',g:'#2a5a70',g2:'#8fd2e2',b:3.4,f:4.3,lit:.66},53,0,-4.6,23.4,8.6,39);k.box('#1d2130',53,3.9,15.3,23.6,1.5,1);
 k.art((g,a,b)=>name(g,a,b,'#ffffff','#1d2130'),52,5.5,16.1,12.6,5.4,{glow:1.4});
 k.string(-59,7.6,14.6,-27,7.6,14.6,24,.055);k.string(16,10.1,14.2,40,10.1,14.2,18,.055);k.string(42,8.9,14.8,64,8.9,14.8,16,.055)
}};
/** x, z: where the middle of 101 Street meets the front of the two halves. */
const SITE={x:157.6,z:-19.6,yaw:.12,s:.25,v:.34};
// Its real neighbours to the north stand behind it: [house, x, z, yaw, size].
const BEHIND=[['edmtower',171,-46,.2,1.1],['stantec',182.5,-57,-.1,1.25],['jw',160.5,-57,.3,1.1],['atb',148.5,-50,.1,1]];
function house(key,skin,x,z,yaw,s,v){
 const {node,lights,height,outline}=build(key,{bright:1.3,glow:2.3,...skin},s,v),p=group(scene,x,-.196,z);p.add(node);node.rotation.y=yaw;
 const o=block(p,x,z,height,outline.map(([a,b])=>[x+a*cos(yaw)+b*sin(yaw),z-a*sin(yaw)+b*cos(yaw)]),{pace:1.8});o.name=key;lights.seal(o.up+.45*o.pace)
}
// The snow on the reader's side of the line, as in dress.js: looked for once by a program, never before the train, on a
// street or on one another. [what, x, z, size]: t tree, c cottage, l small lamp, b big one. The second list is ground that
// only an upright window, a phone, has in the picture.
const near=[['t',155.3,3,2.89],['t',153.3,7.4,2.6],['l',147.4,6.9,0.94],['c',150.5,8.9,1.02],['t',153.3,3.5,2.85],['t',166.9,4.2,2.76],['b',156.8,6.5,0.81],['t',164.1,8,2.28],['l',157.6,3.1,0.97],['t',164.6,2.8,3.15],['t',168.5,5.2,2.14],['c',173.8,7.5,1.1],['t',168.8,2.9,3],['l',171.2,5.5,0.96],['t',175.9,3.5,3.3],['t',185.2,9.9,2.83],['l',183.2,8,0.94],['t',180.1,9.6,4.24],['t',159.4,12.5,3.11],['b',155.1,10,0.91]];
const far=[['t',146.3,13,2.88],['t',147.6,14.6,3.15],['c',148.8,18.4,1.28],['l',141,14.6,1.01],['c',154.3,13.8,1.1],['t',150.4,13.2,4.29],['t',155.2,18.3,4.44],['t',174.1,16.4,2.89],['t',165.5,14.5,4.61],['c',170,18.7,1.36],['l',174.1,13.2,0.92],['t',160.7,15.8,3.52],['c',148.4,30.6,1.33],['t',144.2,20.8,4.53],['t',150.4,24.9,4.71],['l',145.5,23.7,1.03],['c',154,22.6,1.15],['t',153.9,27.8,2.79],['t',168.1,25.9,3.1],['b',169.1,28.9,0.94],['c',160.7,24.6,1.19],['t',159.8,31.1,4.64],['t',165.1,29.7,4.89],['l',161,19.4,0.97],['c',180.2,21.6,1.26],['t',176.4,17.3,3.86],['l',175.2,24.3,0.97],['t',174.5,21.2,3.06],['t',181.4,25.8,2.77],['t',164.9,33.7,4.51],['c',158.3,40,1.24],['t',150.8,35,2.72],['l',152.9,40.5,1.08],['t',158.8,34.4,2.76],['c',169.7,34.4,1.39],['t',167,38.9,3.51],['t',170.1,39.7,3.72],['t',172.7,38.1,4.54],['l',166.4,36.4,0.98],['t',182.7,38.4,3.66],['c',177.7,40.8,1.37],['t',184.6,33.8,2.83],['l',189.8,35.3,0.99],['t',147.3,35.9,2.64],['t',148.7,37.4,2.86],['t',166.3,48.8,4.57],['c',168.1,43.9,1.15],['t',162.8,45,3.44],['t',171.1,46.6,3.85],['c',175.8,48.9,1.18],['t',178.9,55.5,3.74],['t',183.9,47.4,4.41],['t',180.8,45.7,2.79],['c',140.1,24.6,1.21],['t',135.5,29.3,3.91],['t',136.9,22.5,2.78],['l',134.3,24.6,1.03],['t',135.8,25.3,2.78],['t',138.5,29.1,4.58],['t',140.4,34,4.14],['t',139.5,20.4,3.37]];
const LAMPS=['candy','star','classic','globes','baubles','crook','stockings','pair'],BIG=['snowman','globe','gifts','ornament'],FIRS=[0,2,1,3,0,2,4,1,3,0,2,1];
function dressed(){
 const n={t:0,c:0,l:0,b:0};
 for(const [what,x,z,k] of small||picture.aspect<1.3?[...near,...far]:near){
  const i=n[what]++,yaw=.2*sin(x*1.7+z);
  if(what==='t')tree(x,z,k,FIRS[i%12]);else if(what==='c')cottage(i*3+2,x,z,k,yaw);else raise(what==='l'?LAMPS[i%8]:BIG[i%4],x,z,{n:i+5,yaw,k,stage:true})
 }
 // Small lamps and heaps of snow along the new piece of line, as everywhere else beside it.
 [144.2,149.6,155,160.6,166.2,171.6].forEach((x,i)=>{const p=way(x),q=2.75;raise(LAMPS[(i*3+1)%8],x-q*sin(p.yaw),p.z-q*cos(p.yaw),{n:i,yaw:-.1+.05*(i%5),stage:true})});
 const r=createPrng(441);for(let x=139;x<184;x+=1.6+1.7*r()){
  const {z,yaw}=way(x),a=zone(group(scene,x,-.19,z),x,33);a.rotation.y=yaw;
  drift(a,0,0,1.96+r(),1.8+1.8*r(),.16+.3*r());if(x<172||x>176)drift(a,0,0,-2.36-.5*r(),1.9+2.5*r(),.26+.5*r());if(r()>.6)grass(a,0,0,-2.52,false)
 }
}
/** The streets, printed on the snow like all the others: points of [x, z], width, and whether there is a line along the middle. */
function streets(c,list){
 for(const [w,lane,pts] of list)for(let i=1;i<pts.length;i++){
  const [x,z]=pts[i-1],[X,Z]=pts[i],L=hypot(X-x,Z-z),yaw=atan2(z-Z,X-x);c.block('#758fbd',(x+X)/2,-.18,(z+Z)/2,L+w*.19,.012,w,0,yaw);
  for(let u=.62;u<L&&lane;u+=1.4)c.block('#dbd8bb',x+u*cos(yaw),-.163,z-u*sin(yaw),.59,.015,.055,0,yaw)
 }
}
export function downtown(){
 const was=dice.roll;dice.roll=createPrng(10100);
 try{onPage(()=>{
  const {x:X,z:Z,yaw,s,v}=SITE,at=(a,b)=>[X+a*cos(yaw)+b*sin(yaw),Z-a*sin(yaw)+b*cos(yaw)];
  house('citycentre',centre,X,Z,yaw,s,v);
  for(const [key,x,z,turn,k] of BEHIND){const [a,b]=measure(key,skins[key]);house(key,skins[key],x,z,turn,a*k,b*k)}
  const c=new Cut(zone(group(scene),X,60));
  // 102 Avenue begins at the campus, crosses the line and runs along the front; the wide road by the reader goes on.
  streets(c,[[1.5,true,[[137,5.4],[139.6,-7],[141.9,-14.6]]],[3.2,true,[at(-16.6,7.2),at(17.6,7.2),[190.6,-17.7]]],[5.4,true,[at(0,5),at(0,-40)]],[2.47,true,[[138.6,39.2],[176,65]]]]);
  for(let i=0;i<7;i++){const [x,z]=at(-2.5+i*.84,5);c.block('#dfe6f5',x,-.155,z,.42,.015,1.1,0,yaw)}c.seal(false);
  garden();dressed()
 })}finally{dice.roll=was}
}
