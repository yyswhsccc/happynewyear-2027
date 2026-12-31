import {T,PI,group,put,print,rect,Cut,Garland,spill,snow,blue,dark,gold,red,fir,rand,tex,scene,createPrng} from './paper.js';
import {legs,speed,onLine} from './route.js';
const enamel='#aa142e',ruby='#da3640',pine='#11655b',brass='#bc6c2b',vanilla='#ffe29b',wine='#59142c',ink='#13192e';
const sin=Math.sin,cos=Math.cos;
export function bank(c,x,y,z,w,h,seed=5){
 const rng=createPrng(seed),pts=[[-w/2,0],[-w/2,.36*h]];
 for(let i=0;i<35;i++){let u=i/34;pts.push([w*(u-.5),h*(.69+.12*sin(13*u)+.08*cos(27*u)+rng()*.14)*(.58+.42*sin(PI*u)**.38)])}
 pts.push([w/2,0]);
 for(let i=34;i>0;i--){const u=i/34;pts.push([w*(u-.5),-h*(.13+.14*cos(u*22)+.23*rng())])}
 c.die(blue,x,y-.031,z-.013,pts,.038);c.die(snow,x,y,z,pts,.045)
}
function ribbon(c,x,y,z,s){
 for(const i of [-1,1]){
  c.die(red,x,y,z,[[0,0],[s*i*.42,s*.44],[s*i*.72,s*.28],[s*i*.64,-s*.18],[0,-s*.08]],.045);
  c.die(ruby,x,y,z+.02,[[0,0],[s*i*.19,0],[s*i*.45,-s*.74],[s*i*.26,-s*.62],[s*i*.08,-s*.81]],.03)
 }
 c.disk(gold,x,y,z+.06,s*.16)
}
export function wreath(c,x,y,z,r){
 c.rim(fir,x,y,z,r,r*.35);
 for(let i=0;i<23;i++){
  const t=i*2*PI/23,a=x+r*.83*sin(t),b=y+r*.83*cos(t);
  c.die([pine,'#0c413d','#469265'][i%3],a,b,z+.011+i*.0002,[[0,-r*.26],[-r*.19,0],[0,r*.34],[r*.2,0]],.033,0,0,.8-t);
  if(i%3===0)c.disk(i%2?ruby:gold,a,b,z+.055,.09*r,.025,9)
 }
 ribbon(c,x,y+r*.84,z+.066,r*.7)
}
function bunting(c,l,a,b,y,z,n){
 for(let j=0;j<n;j++)for(let i=0;i<=22;i++){
  const u=i/22,x=a+(b-a)*(u+j)/n,v=y-.188*sin(u*PI);
  c.die([fir,'#1f7757','#1a4c40'][i%3],x,v,z+.002*i,[[0,-.098],[-.104,.01],[.11,.083],[.073,-.025]],.034,0,0,.34*sin(PI*2*u));
  if(i%3===1)l.dot(x,v-.046,z+.1,.033,['#ffa738','#94f4da','#ff4435','#ffda66'][i%4],u)
  if(i===0)ribbon(c,x,v,z+.1,.125)
 }
 ribbon(c,b,y,z+.1,.125)
}
function arch(g,x,y,w,h){
 const r=w*.5;g.beginPath();g.moveTo(x-r,y);g.lineTo(x-r,y+h-r);g.arc(x,y+h-r,r,PI,0,true);g.lineTo(x+r,y);g.closePath();g.fill()
}
function carriageFace(p,x,y,z,w,h,n,cab){
 const wall=cab?enamel:pine;
 print(p,rect(w,h),P=>{
  P.gradient(cab?wine:'#092f3b',wall);
  const g=P.g;
  for(let i=-w/2;i<w/2;i+=.076){g.fillStyle='#160f242b';g.fillRect(i,0,.012,h);g.fillStyle='#ffefbe20';g.fillRect(i+.014,0,.006,h)}
  const pitch=(w-.28)/n,W=pitch*.78,base=cab?.71:.73,H=h-base-.12;
  P.layer(t=>{for(let i=0;i<n;i++)arch(t,(i-(n-1)/2)*pitch,base-.077,W+.12,H+.115)},brass,{depth:.57});
  for(let i=0;i<n;i++){
   let cx=(i-(n-1)/2)*pitch;
   g.fillStyle=vanilla;arch(g,cx,base-.029,W+.05,H+.046);g.fillStyle=ink;arch(g,cx,base,W,H);
   const pane=t=>{
    const grd=t.createLinearGradient(0,base,0,base+H);grd.addColorStop(0,'#ffa22f');grd.addColorStop(.65,'#fff4a7');grd.addColorStop(1,'#ffae48');
    t.fillStyle=grd;arch(t,cx,base+.039,W-.08,H-.085);
    t.fillStyle=t===g?'#73332a':'black';
    t.fillRect(cx-.014,base,.028,H-.023);t.fillRect(cx-W*.5,base+H-W*.52,W,.031);
    for(let s of [-1,1]){
     const X=cx+s*(W*.5-.037);t.beginPath();t.moveTo(X,base+.027);t.lineTo(X-s*.064,base+.03);t.lineTo(X-s*.047,base+H*.27);t.lineTo(X-s*.115,base+H-W*.52);t.lineTo(X,base+H-W*.5);t.fill()
    }
   };pane(g);P.glow(pane);
   if(!cab){g.fillStyle=gold;for(let a=0;a<6;a++)g.fillRect(cx-W/2+a*W/5,.09,.014,.38)}
  }
  P.innerShade('#200929',{blurPx:10,alpha:.29});
 },x,y,z,{pxPerUnit:167,glow:1.29,glowColor:'#ffc26c',thickness:.055});
}
function roof(c,l,x,w,y,d){
 // Scored carriage roof. Each bent strip has a separate snow cap.
 for(let k=-5;k<=5;k++){
  const theta=k*.104,Y=y+.28-1.86*(1-cos(theta)),Z=1.86*sin(theta);
  c.block('#132744',x,Y,Z,w,.105,.223,theta);
  c.block(snow,x,Y+.083,Z,w-.05,.105,.226,theta);
  if(k===5){c.block(gold,x,Y-.044,Z+.09,w,.042,.05);bank(c,x,Y+.055,Z+.1,w+.05,.113,34)}
 }
 c.block(wine,x,y-.085,0,w-.08,.138,d);c.block(brass,x,y-.147,0,w,.052,d+.024);
 l.row(x-w/2,x+w/2,y-.077,1.06,Math.round(w*5.7),0,1,.031);
}
function wheel(p,x,r,style){
 const rotor=group(p,x,r,0),c=new Cut(rotor);c.disk(ink,0,0,-.754,r,.103);
 for(let sign of [1]){
  let z=.754*sign;
  c.disk(ink,0,0,z,r,.102);c.rim('#ad823d',0,0,z+.054,r*.991,r*.068);
  c.rim(style?ruby:'#49807d',0,0,z+.058,r*.904,r*.135);
  c.rim(vanilla,0,0,z+.059,r*.814,r*.022);
  for(let i=0;i<12;i++){let a=i*PI/6;
   c.line(i%2?brass:gold,0,0,r*.813*sin(a),r*.813*cos(a),z+.07,r*.076,.042);
   c.disk(vanilla,r*.85*sin(a),r*.85*cos(a),z+.077,r*.023,.026,7)
  }
  c.disk(brass,0,0,z+.087,r*.284,.092);c.disk(red,0,0,z+.15,r*.203,.045);c.disk(vanilla,0,0,z+.18,r*.101,.022);
  if(style)c.disk(gold,.315,0,z+.117,.087,.097,12)
 }
 c.seal();return {rotor,r,x}
}
function steamTexture(){
 return tex(128,128,g=>{
  const rnd=createPrng(237);for(let i=0;i<80;i++){
   let a=rnd()*2*PI,d=rnd()*35,x=64+cos(a)*d,y=64+sin(a)*d;
   const v=g.createRadialGradient(x,y,0,x,y,10+rnd()*23);v.addColorStop(0,'#fbf4ee33');v.addColorStop(1,'#cedaff00');g.fillStyle=v;g.fillRect(0,0,128,128)
  }
 })
}
const vapor=steamTexture();
export function plume(p,x,y,z,k=1,fog=false){
 const random=createPrng(642),cloud=[];
 for(let i=0;i<(fog?42:36);i++){
  const sprite=put(p,new T.Sprite(new T.SpriteMaterial({map:vapor,transparent:true,depthWrite:false,color:fog?'#d1eafa':'#fff5f1'})),x,y,z);
  sprite.renderOrder=3;cloud.push({sprite,u:i/(fog?42:36),dx:random()-.5,dy:random(),dz:random()-.5})
 }
 return (clock,v,burst,drift=0)=>{
  for(const {sprite,u,dx,dy,dz} of cloud){
   const a=(u+clock*(fog?.127:.31)+burst*.024)%1;
   const s=k*(.34+1.94*a+.73*dy*a+.47*burst);
   sprite.scale.set(s*(fog?2.1:1),s,1);sprite.material.rotation=dx*6+clock*.19;
   sprite.material.opacity=(fog?.135:.27+burst*.18)*sin(PI*a**.6)**1.4;
   sprite.position.set(x+k*(dx*(fog?6:.25+a)-a*(1.38+v*1.94)*(.63+dy*.67)+drift*a+.2*sin(9*a+clock)*a),y+k*a*(3.0+1.2*dy+.7*burst),z+dz*k*(fog?3:a))
  }
 }
}
export function train(){
 const coach=group(scene),loco=group(scene),front=new Cut(loco),bulbs=new Garland(loco);
 let p=coach,c=new Cut(p),l=new Garland(p);
 const wheels=[];
 for(let x of [-4.88,-4.02,-2.04,-1.18])wheels.push(wheel(p,x,.395,false));
 for(let x of [.49,1.81,3.13])wheels.push(wheel(loco,x,.62,true));
 wheels.push(wheel(loco,4.55,.405,false));
 // The two chassis, coupling, suspension and ladder steps.
 c.block(dark,-.3,.64,0,.77,.18,.29);
 for(let [x,w,h] of [[-3,5.07,.82],[2.52,5.22,1.17]]){
  const body=x<0?c:front,strip=x<0?l:bulbs;
  body.block(ink,x,h-.13,0,w,.25,1.43);body.block(enamel,x,h,0,w+.08,.17,1.78);
  for(let a of [-.083,.093])body.block(gold,x,h+a,.905,w+.085,.03,.038);
  for(let i=0;i<30;i++)body.disk(i%2?vanilla:brass,x-w*.478+w*i*.033,h,.917,.020,.027,8);
  strip.row(x-w*.48,x+w*.48,h,.95,17,0,1,.024,['#ffc35a','#ff894a','#ffdb9d'])
 }
 for(let x of [-4.46,-1.61]){
  c.block('#303749',x,.407,.86,1.34,.112,.06);
  for(let i=-2;i<=2;i++)c.block(brass,x+i*.076,.485,.904,.029,.197,.053)
 }
 for(let x of [-.63,.035]){
  for(let i=0;i<3;i++)c.block(gold,x,.36+i*.22,.93,.26,.036,.18);
  c.block(wine,x,.67,.882,.051,.83,.036)
 }
 // Spruce passenger carriage and clerestory.
 c.block(pine,-3,1.93,0,4.71,2.04,1.57);
 carriageFace(p,-3,.927,.807,4.72,2.09,7,false);
 for(let x of [-5.34,-.66]){
  c.block(wine,x,1.936,.867,.138,2.073,.116);c.block(gold,x,1.936,.933,.046,2.06,.042);
  c.star(vanilla,x,1.4,.983,.084)
 }
 for(let i=0;i<=7;i++){
  let x=-5.21+i*4.44/7;c.block(brass,x,2.2,.862,.04,1.115,.025);c.disk(gold,x,2.659,.918,.043)
 }
 for(let y of [.99,1.55,1.613])c.block(gold,-3,y,.91,4.6,.022,.049);
 for(let j=0;j<7;j++){
  const x=-4.9+j*.632;
  bank(c,x,1.64,.923,.52,.048,j+5);
  c.block(brass,x,1.271,.875,.592,.451,.047);c.block('#093039',x,1.271,.905,.548,.4,.035);
  c.die(pine,x,1.27,.935,[[-.257,0],[0,.199],[.257,0],[0,-.199]],.021);
  c.star(j%2?gold:vanilla,x,1.28,.965,j%2?.106:.124)
 }
 // A panoramic festival marquee on gold stanchions above the roofline.
 const sx=-1.99,sy=4.37;
 for(const x of [-4.8,-1.2,1.297]){
  c.block(wine,x,3.67,.04,.14,.66,.167);
  c.block(gold,x,3.67,.135,.075,.64,.042);
  c.block(brass,x,3.58,.04,.29,.11,.25)
 }
 for(let [w,h,z,color] of [[7.63,1.44,.21,wine],[7.555,1.37,.315,gold],[7.47,1.303,.401,'#7d2432'],[7.326,1.191,.487,vanilla],[7.269,1.14,.561,'#161127']]){
  const a=w/2,b=h/2,d=.179;
  c.die(color,sx,sy,z,[[-a+d,b],[a-d,b],[a,b-d],[a,d-b],[a-d,-b],[d-a,-b],[-a,d-b],[-a,b-d]],.114)
 }
 for(let i=0;i<=40;i++)for(const y of [sy-.628,sy+.628])l.dot(sx-3.48+i*.174,y,.589,.026,i%3?'#ffbf52':'#fff7aa',i/50);
 for(let x of [-5.674,1.693])for(let j=-2;j<3;j++)l.dot(x,sy+.18*j,.576,.031,'#ffd47a');
 // A curved pediment printed in dark holly, with a pair of small die-cut scrolls.
 const arc=x=>.694+.304*(1-(x/3.6)**2);
 const archPoints=Array.from({length:49},(_,i)=>{let x=(i-24)*.15;return [x,arc(x)]});
 c.die(wine,sx,sy,.23,[[-3.6,.602],...archPoints,[3.6,.602]],.17);
 c.die('#0a4144',sx,sy-.029,.341,[[-3.6,.666],...archPoints,[3.6,.666]],.056);
 for(let i=0;i<48;i++){
  let [x,y]=archPoints[i],[a,b]=archPoints[i+1];c.line(gold,sx+x,sy+y,sx+a,sy+b,.377,.036);
  c.line(snow,sx+x,sy+y+.034,sx+a,sy+b+.034,.363,.055,.059)
 }
 for(let s of [-1,1]){
  for(let i=0;i<19;i++){
   const q=i/18,bx=sx+s*(.24+q*2.79),by=sy+.802-.064*q+.041*sin(q*PI*4);
   c.die(i%2?'#de9048':'#ffe092',bx,by,.395,[[0,-.024],[-.083,.013],[0,.035],[.066,-.012]],.021,0,0,s*.56*cos(q*4*PI));
   if(i%3===0)l.dot(bx,by,.459,.019,'#ffbc52')
  }
  const X=sx+s*3.554;
  for(let k=0;k<22;k++){
   const a=(k-10)*.144,f=X+s*.288*sin(a),y=sy+.616+.244*cos(a);
   c.die([fir,pine,'#388354'][k%3],f,y,.597+k*.001,[[0,-.165],[-.059,0],[.019,.204],[.075,.01]],.051,0,0,-s*(a+.46));
   if(k%4===1)c.disk(k%3?ruby:gold,f,y,.676,.045,.031,12)
  }
  ribbon(c,X,sy+.753,.722,.361);
  c.line(gold,X+s*.151,sy-.334,X+s*.151,sy-.777,.429,.032);
  c.drum(brass,X+s*.151,sy-.796,.429,.138,.177,.071);
  c.drum(gold,X+s*.151,sy-.874,.429,.158,.042);
  c.disk(vanilla,X+s*.151,sy-.914,.433,.048);
  l.dot(X+s*.151,sy-.804,.577,.043,'#ffbe4a')
 }
 c.disk(brass,sx,sy+.906,.451,.222);c.disk(enamel,sx,sy+.906,.499,.188);
 for(let k=0;k<6;k++){
  const a=k*PI/3;c.line(vanilla,sx,sy+.906,sx+.145*sin(a),sy+.906+.145*cos(a),.553,.024,.023)
 }
 l.dot(sx,sy+.906,.59,.046,'#ffeb8c');
 roof(c,l,-3,5.13,3.02,1.93);
 c.block(fir,-3,3.35,0,3.87,.17,.91);c.block(snow,-3,3.485,0,4.05,.126,1.11);
 for(let j=0;j<14;j++)c.block(gold,-4.77+j*.27,3.359,.462,.17,.088,.026);
 bunting(c,l,-5.26,-.74,2.942,.981,4);
 for(let x of [-5.26,-3,-.74])wreath(c,x,2.59,1.09,.183);
 const scroll=tex(1536,240,(g,w,h)=>{
  const message='Happy New Year 2027!';
  g.fillStyle='#170f24';g.fillRect(0,0,w,h);
  g.textAlign='center';g.textBaseline='alphabetic';g.font='193px Berkshire';
  g.shadowColor='#ff7911';g.shadowBlur=13;g.fillStyle='#fff0ae';
  g.fillText(message,w/2,179,w-72);g.shadowBlur=4;g.fillText(message,w/2,179,w-72)
 });
 scroll.wrapS=T.RepeatWrapping;
 const label=put(p,new T.Mesh(new T.PlaneGeometry(7.094,1.106),new T.MeshBasicMaterial({map:scroll,color:new T.Color(2.22,1.45,.88)})),sx,sy,.625);
 label.renderOrder=2;
 const behind=label.clone();behind.position.z=-label.position.z-.02;behind.rotation.y=PI;p.add(behind);
 c.seal();l.seal();p=loco;c=front;l=bulbs;
 // Firebox, cab with arched windows and gilded panels.
 c.block(enamel,.883,2.168,0,1.864,2.14,1.595);
 carriageFace(p,.864,1.265,.813,1.833,2.005,2,true);
 for(let x of [-.052,.865,1.781]){
  c.block(wine,x,2.29,.859,.125,2.023,.094);c.block(gold,x,2.29,.91,.032,1.988,.021)
 }
 c.block(gold,.866,1.624,.87,1.68,.593,.052);c.block(wine,.866,1.624,.907,1.619,.53,.04);
 c.block(enamel,.866,1.624,.946,1.507,.432,.035);
 for(let i of [-1,1]){
  c.star(vanilla,.866+i*.568,1.624,1,.118);
  for(let j=-1;j<=1;j++)c.block(gold,.866+i*.31,1.624+j*.062,.98,.214-Math.abs(j)*.06,.02,.024);
 }
 wreath(c,.866,1.618,1,.262);
 for(let x of [.455,1.277])bank(c,x,1.997,.947,.579,.061);
 roof(c,l,.854,2.307,3.318,1.932);
 bunting(c,l,-.063,1.784,3.211,1.005,2);
 // Rolled barrel with paper hoops, snow ridge, brass steam dome and trumpet.
 const barrel=(color,x,r,len)=>c.drum(color,x,1.978,0,r,len,r,0,-PI/2,40);
 barrel(wine,3.24,.721,2.949);barrel(enamel,3.14,.736,2.56);barrel('#23304a',4.624,.763,.528);
 for(let x of [1.94,2.42,3.36,4.25,4.45,4.881]){
  barrel(brass,x,.784,.121);barrel(gold,x,.793,.076);
  for(let a=0;a<12;a++)c.disk(vanilla,x,1.978+.793*sin(.24*a-1.37),.793*cos(.24*a-1.37),.013,.027,6)
 }
 for(let y of [1.436,1.514,2.359])c.block(gold,3.331,y,.726,2.98,.04,.041);
 for(let i=0;i<29;i++)c.disk(brass,1.932+i*.104,1.348,.776,.023,.035,8);
 c.disk(wine,2.893,1.955,.797,.373,.076);c.rim(gold,2.893,1.955,.841,.359,.038);
 c.disk(dark,2.893,1.955,.851,.288,.027);c.star(gold,2.893,1.955,.892,.245);c.star(vanilla,2.893,1.955,.93,.122);
 for(let side of [-1,1])for(let i=-2;i<=2;i++)c.line(gold,2.893+side*.326,1.96+i*.056,2.893+side*(.54-.053*Math.abs(i)),1.98+i*.074,.841,.023,.02);
 c.block(snow,3.28,2.717,0,2.84,.102,.73);bank(c,3.31,2.603,.426,2.83,.144);
 bunting(c,l,1.892,4.78,2.579,.799,3);
 for(let [x,s] of [[2.325,1],[3.316,.72]]){
  c.drum(brass,x,2.808,0,.311*s,.213,.276*s);c.drum(gold,x,2.987,0,.3*s,.208,.244*s);
  c.drum(snow,x,3.123,0,.269*s,.129,.191*s);c.drum(brass,x,3.19,0,.064,.126)
 }
 const stack=4.293;
 for(let [y,r,r2,hue,h] of [[2.957,.208,.195,dark,.662],[2.803,.302,.283,brass,.111],[3.167,.253,.263,gold,.094],[3.434,.204,.452,'#20304d',.481],[3.656,.447,.469,brass,.096],[3.719,.475,.478,gold,.064],[3.786,.482,.427,snow,.131],[3.857,.388,.388,ink,.02]])c.drum(hue,stack,y,0,r,h,r2);
 for(let j=-2;j<=2;j++)c.star(gold,stack+j*.128,3.476,.359-.021*j*j,.054);
 bank(c,stack,3.752,.328,.848,.106);l.row(3.859,4.73,3.663,.435,6,.083,1,.029);
 // Boiler door and headlight.
 barrel(ink,4.983,.684,.156);barrel(gold,5.069,.574,.041);barrel(wine,5.102,.521,.061);
 c.block(dark,4.997,2.49,0,.164,.761,.151);
 c.drum(brass,5.116,2.72,0,.217,.336,.259,0,-PI/2);
 c.drum(vanilla,5.303,2.72,0,.226,.061,.209,0,-PI/2);
 c.block(snow,5.092,2.965,0,.41,.087,.291);
 l.dot(5.346,2.743,.079,.164,'#ffd377');
 const shine=spill(p,5.36,2.76,.16,2.05,1.86,.75);
 for(let side of [-1,1]){
  const z=side*.846;
  c.die(wine,0,0,z,[[4.91,1.06],[5.136,1.06],[5.674,.189],[5.141,.189]],.084);
  for(let i=0;i<5;i++)c.line(i%2?gold:ruby,4.887+.05*i,1.088,5.122+.133*i,.16,z+.054,.047);
  c.block(dark,5.352,.169,z,.678,.096,.127)
 }
 for(let i=-5;i<=5;i++)c.line(enamel,5.129,1.043,5.64,.229,i*.149,.093,.09);
 c.block(gold,5.633,.191,0,.096,.086,1.858);
 bank(c,5.392,.236,.948,.638,.091);
 c.seal();
 const rod=group(p),d=new Cut(rod);
 d.line(brass,.49,.62,3.13,.62,1.003,.113,.056);
 d.line(vanilla,.49,.64,3.13,.64,1.036,.036,.021);
 for(let x of [.49,1.81,3.13]){d.disk(gold,x,.62,1.044,.121,.08);d.disk(dark,x,.62,1.095,.066,.047);d.disk(vanilla,x,.62,1.126,.027,.025)}
 d.seal();
 const shaft=group(p),axle=new Cut(shaft);
 axle.block('#d79951',.766,0,0,1.532,.081,.084);axle.block('#ffe29e',.766,.008,.049,1.53,.023,.02);axle.seal();
 const gear=new Cut(p);gear.block(dark,4.328,.762,1.042,.678,.328,.281);
 for(let x of [4.042,4.592])gear.block(gold,x,.762,1.047,.052,.35,.3);gear.seal();l.seal();
 for(let i=0;i<7;i++)spill(coach,-4.9+.632*i,2.172,1,.91,1.67,.146);
 const lamp=new T.PointLight('#ffaf44',3.7,4.7);put(p,lamp,5.59,2.17,.667);
 const pool=[];for(const x of [-3,.8,4.4])pool.push(spill(x<0?coach:p,x,-.137,1,5,3.19,.41,'#ff8c2c',true));
 // The other side of the cars, seen when the line doubles back: the near side, mirrored.
 for(const car of [coach,loco])for(const m of car.children.filter(o=>o.isMesh&&o.geometry.attributes.color||o.isPoints)){
  const src=m.geometry.index?m.geometry.toNonIndexed():m.geometry,P=src.attributes.position,k=m.isPoints?1:3,keep=[];
  for(let i=0;i<P.count;i+=k){let z=0;for(let j=0;j<k;j++)z+=P.getZ(i+j)/k;if(z>.55)for(let j=0;j<k;j++)keep.push(i+(k===3?[0,2,1][j]:0))}
  if(!keep.length)continue;const g=new T.BufferGeometry();
  for(const [name,at] of Object.entries(src.attributes)){const n=at.itemSize,v=new Float32Array(keep.length*n);keep.forEach((i,j)=>{for(let q=0;q<n;q++)v[j*n+q]=at.array[i*n+q]*((name==='position'||name==='normal')&&q===2?-1:1)});g.setAttribute(name,new T.BufferAttribute(v,n))}
  const twin=m.isPoints?new T.Points(g,m.material):new T.Mesh(g,m.material);twin.castShadow=m.castShadow;twin.receiveShadow=m.receiveShadow;twin.renderOrder=m.renderOrder;twin.position.copy(m.position);car.add(twin)
 }
 for(let i=0;i<7;i++)spill(coach,-4.9+.632*i,2.172,-1,.91,1.67,.146);
 const smoke=plume(p,stack,3.775,0,1.025);
 const X=new T.Vector3(),Y=new T.Vector3(),Z=new T.Vector3(),UP=[0,1,0],basis=new T.Matrix4(),basisQ=new T.Quaternion();
 const run=(v,clock,t,running)=>{
  for(const dot of pool)dot.visible=v.lift<.12;
  // Each chassis follows the chord between its two outer axles.
  for(const [body,lo,hi] of [[coach,-4.88,-1.18],[loco,.49,4.55]]){
   const a=onLine(v.travel+lo),b=onLine(v.travel+hi),yaw=Math.atan2(a.z-b.z,b.x-a.x),mid=(hi+lo)*.5;
   const flat=Math.hypot(b.x-a.x,b.z-a.z),pitch=Math.atan2(b.y-a.y,flat),roll=(a.roll+b.roll)*.5,reach=mid*Math.cos(pitch);
   body.rotation.set(roll,yaw,pitch,'YZX');body.position.set((a.x+b.x)*.5-reach*cos(yaw),(a.y+b.y)*.5-mid*Math.sin(pitch),(a.z+b.z)*.5+reach*sin(yaw));
   if(a.up||b.up){ // on the big ride the car keeps its own idea of up
    const k=mid;X.set(b.x-a.x,b.y-a.y,b.z-a.z).normalize();Y.set(...(a.up||UP)).add(Z.set(...(b.up||UP)));Y.addScaledVector(X,-Y.dot(X)).normalize();Z.crossVectors(X,Y);
    body.quaternion.setFromRotationMatrix(basis.makeBasis(X,Y,Z));body.position.set((a.x+b.x)*.5,(a.y+b.y)*.5,(a.z+b.z)*.5).addScaledVector(X,-k);continue
   }
   body.position.x+=(v.x-body.position.x)*v.air;body.position.y+=v.fly;
   body.position.z+=(v.z-body.position.z)*v.air;body.rotation.y+=(v.flightYaw-yaw)*v.air
  }
  for(const {rotor,r,x} of wheels){
   const q=onLine(v.travel+x),body=rotor.parent,angle=body.rotation.y;
   if(q.up){Y.set(q.x,q.y,q.z).sub(body.position).applyQuaternion(basisQ.copy(body.quaternion).invert());rotor.position.set(Y.x,r+Math.max(-.5,Math.min(.5,Y.y)),Y.z);X.set(...q.f).applyQuaternion(basisQ);rotor.rotation.set(0,Math.atan2(-X.z,X.x),-v.wheel/r,'YXZ');continue}
   const dx=q.x-body.position.x,dz=q.z-body.position.z;
   rotor.position.set(dx*cos(angle)-dz*sin(angle),r,dx*sin(angle)+dz*cos(angle));
   rotor.position.x+=(x-rotor.position.x)*v.air;rotor.position.z*=1-v.air;
   rotor.rotation.set(0,(q.yaw-angle)*(1-v.air),-v.wheel/r,'YXZ')
  }
  const a=-v.wheel/.62,dx=.315*cos(a),dy=.315*sin(a);rod.position.set(dx,dy,0);
  shaft.position.set(3.13+dx,.62+dy,1.113);shaft.rotation.z=Math.asin((.142-dy)/1.532);
  const leg=legs.find(k=>k.end>t);
  const phase=t>0&&!leg?0:t>0&&leg?((t-leg.start)/(leg.end-leg.start)*Math.round((leg.end-leg.start)/10))%1:(clock%9.5)/9.5;
  const f=Math.min(1,Math.max(0,(phase-.46)/.46));
  scroll.offset.x=f-Math.sin(f*2*PI)*.08;

  const burst=t>=0&&running?Math.max(...legs.map(o=>Math.exp(-(((t-o.start-.56)/.48)**2)))):0;
  shine.material.opacity=.69+.055*sin(clock*3);smoke(clock,speed(t)*(1-v.air),burst+1.6*Math.exp(-(((t-78.57)/.29)**2)),4.811*v.quad)
 }
 return Object.assign(run,{coach,loco})
}
