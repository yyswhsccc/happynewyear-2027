import {square,campus} from './architecture.js';
import {T,PI,group,put,print,rect,Cut,Garland,spill,snow,blue,dark,gold,red,fir,rand,tex,scene,paper,P2,fold,zone,inDistrict,createPrng} from './paper.js';
import {boxFold} from '../lib/paperkit-3d.js';
import {bank,wreath,plume} from './express.js';
import {pine,grass,drift} from './winter.js';
import {ease,gb,fallX,fallZ,rail,lastX,passTimeForX} from './route.js';
const stone='#e1be8d',copper='#397678',brick='#9b4231',trim='#f7d2a3',wine='#702437';
const {sin,cos}=Math;
function facade(w,h,ink,cols,rows,style='town'){
 return P=>{
  const g=P.g,r=P.r,base=style==='town'?.24:.36;
  P.gradient(P2.shade(ink,.72),ink);
  // Herringbone headers, alternate courses, lintels and voussoirs.
  const tile=style==='civic'?.28:.121;
  for(let i=0;i<h/tile;i++){
   g.fillStyle='#42213928';g.fillRect(-w*.5,i*tile,w,.013);
   for(let j=0;j<w/tile/2;j++){
    g.fillStyle=r()>.6?'#ffffff13':'#29112b14';
    g.fillRect(-w*.5+(j*2+i%2)*tile,i*tile,tile*1.894,tile-.014)
   }
  }
  let windows=[];
  const bay=(w-.243)/cols,level=(h-.4)/rows;
  for(let j=0;j<rows;j++){
   const y=base+j*level,shop=j===0&&style==='town';
   const W=bay*(shop?.83:.638),H=level*(shop?.82:.716);
   g.fillStyle=trim;g.fillRect(-w*.5,y-.102,w,.072);g.fillStyle='#4a1f2b66';g.fillRect(-w*.5,y-.14,w,.038);
   for(let i=0;i<cols;i++){
    const x=bay*(i-(cols-1)*.5);
    windows.push([x,y,W,H,shop?1:r()>.23?.52+r()*.48:.024,j])
   }
  }
  const frame=(g,x,y,W,H,m=0)=>{
   const a=W+2*m,b=H+2*m;
   g.beginPath();g.roundRect(x-a/2,y-m,a,b,[0,0,a*.47,a*.47]);g.fill()
  };
  P.layer(t=>{for(let [x,y,a,b] of windows)frame(t,x,y,a,b,.068)},trim,{depth:.53});
  for(let [x,y,a,b] of windows){g.fillStyle='#322338';frame(g,x,y,a,b,.021)}
  function panes(t,emit){
   for(let [x,y,a,b,lum,j] of windows){
    const grd=t.createLinearGradient(0,y,0,y+b);
    grd.addColorStop(0,lum<.1?'#1f3962':'#ce6d35');grd.addColorStop(.45,lum<.1?'#324b76':'#ffda86');grd.addColorStop(1,'#ae6242');
    if(emit)t.globalAlpha=lum;
    t.fillStyle=grd;frame(t,x,y,a,b,-.026);
    t.globalAlpha=1;t.fillStyle=emit?'black':'#472537';
    t.fillRect(x-.017,y,.034,b);t.fillRect(x-a/2,y+b*.648,a,.036);
    if(j===0){for(let k=0;k<6;k++)t.fillRect(x-a*.46+k*a*.15,y,a*.091,b*(.072+(k%3)*.056))}
   }
  }
  panes(g,false);P.glow(t=>panes(t,true));
  for(let [x,y,a,b] of windows){
   g.fillStyle=snow;g.fillRect(x-a*.62,y-.042,a*1.24,.049);
   if(style==='town')for(let dir of [-1,1]){
    g.fillStyle='#f6c380';g.fillRect(x+dir*a*.621,y+b*.72,.038,b*.29)
   }
  }
  P.innerShade('#402436',{alpha:.36});
 }
}
function net(x,z,w,h,ink,cols=3,rows=3,style='town',peak=0,d=2.4,opts={}){
 const front=group(), c=new Cut(front),lights=new Garland(front),lid=group(front,0,h,-.062),right=group(front,w/2,0,-.066),left=group(front,-w/2,0,-.118);
 print(front,rect(w,h),facade(w,h,ink,cols,rows,style),0,0,0,{pxPerUnit:61,glowColor:'#ffb75d'});
 const band=style==='works'?'#617388':trim;
 for(const dir of [-1,1]){
  const side=new Cut(dir>0?right:left);
  side.block(P2.shade(ink,.76),dir*d/2,h/2,0,d,h,.063);
  for(let i=0;i<rows;i++){
   const y=h*(i+.12)/rows;
   side.block(band,dir*d/2,y,0,d,.074,.092);
   for(let k=0;k<3;k++)side.block('#182a41',dir*d*(k+.5)/3,y+h*.39/rows,dir*.042,d*.19,h*.52/rows,.029)
  }side.seal();
  c.block(band,dir*(w/2-.07),h/2,.058,.108,h,.083);
  for(let y=.4;y<h-.27;y+=.392)c.block(P2.shade(band,.89),dir*(w/2-.098),y,.123,.166,.185,.063)
 }
 const top=new Cut(lid);top.block(dark,0,d*.5,0,w+.092,d+.075,.1);
 top.block(snow,0,d*.5,.097,w+.153,d+.153,.112);top.seal();
 c.block(band,0,h-.122,.056,w+.133,.156,.174);
 c.block(brass,0,h-.222,.103,w+.11,.04,.133);
 bank(c,0,h,.174,w+.153,.108,Math.round(x));
 lights.row(-w/2,w/2,h-.14,.219,Math.ceil(w*4),0,1,.041,['#ffcc69','#fb7444','#ffdc96']);
 if(peak>0){
  let outline=[[-w/2,0],[w/2,0]];
  const cap=peak===1?1.214:peak===2?1.471:1.249;
  let path=peak===1?[[.5,0],[.465,.31],[.342,.31],[.342,.618],[.214,.618],[.214,.829],[.115,.829],[.115,1],[0,1]]:
   peak===2?[[.5,0],[.409,.162],[.316,.316],[.249,.572],[.214,.806],[.108,.925],[0,1]]:[[.5,0],[0,1]];
  path=[...path,...path.slice(0,-1).reverse().map(([u,v])=>[-u,v])].map(([u,v])=>[u*w,v*cap]);
  c.die(ink,0,h-.03,0,[[-w/2,-.071],[w/2,-.071],...path],.123);
  for(let i=1;i<path.length;i++){
   let [a,b]=path[i-1],[u,v]=path[i];
   c.line(wine,a,h+b,u,h+v,.053,.137,.133);c.line('#ea4537',a,h+b,u,h+v,.138,.069);
   c.line(snow,a,h+b+.094,u,h+v+.094,.078,.075,.186);
   lights.dot(a,h+b,.177,.043,'#ff8741')
  }
  c.block(trim,0,h+.342,.092,.483,.66,.104);c.block(dark,0,h+.329,.165,.355,.503,.093);
  lights.dot(0,h+.32,.231,.125,'#ffb64d')
 }
 if(style==='town'){
  const y=h/rows-.04;
  const awning=rand.pick([wine,'#19414d','#892337']);
  c.block(awning,0,y,.311,w-.162,.09,.55,-.27);
  for(let j=0;j<11;j++){
   const a=(j-5)*(w-.157)/11;
   c.block(j%2?awning:'#efd4ae',a,y-.142,.583,(w-.16)/11,.164,.039);
  }
  lights.row(-w*.43,w*.43,y-.16,.625,10,.132,2,.043);
  wreath(c,0,y+.018,.675,.233);
  for(let i=1;i<rows;i++){
   c.block(band,0,h*i/rows+.109,.1,w+.016,.098,.238);
   if(i===1&&peak===2){
    c.block(dark,0,h*i/rows+.418,.245,w-.19,.064,.047);
    for(let j=0;j<12;j++)c.block(dark,(j-5.5)*(w-.2)/12,h*i/rows+.25,.244,.035,.345,.032)
   }
  }
 }
 c.seal();
 front.userData.follow=p=>{let swing=ease(.16,.81,p);right.rotation.y=PI*(1-.5*swing);left.rotation.y=-right.rotation.y;lid.rotation.x=-PI*.5*ease(.48,1,p)};
 const start=fold(front,x,z,h+peak*.58,{y:-.176,pace:1.72,kind:style,...opts});
 lights.seal(start);
 return {front,lid,start}
}
const brass='#c58b48';
function classic(x,campus){
 const z=campus?-6.19:-6.06,ink=campus?brick:'#cfaa7a',h=campus?5.26:4.572;
 for(let side of [-1,1]){
  net(x+side*4.201,z-1.15,4.135,h,ink,5,3,'civic',0,3.51);
  const wing=net(x+side*6.792,z-.667,1.355,h+.27,ink,2,3,'civic',0,3.178);
  if(campus){
   let b=new Cut(wing.front);b.block(brick,0,h+.615,-.723,.532,.974,.812);
   b.block(trim,0,h+1.14,-.723,.641,.133,.92);b.seal()
  }
 }
 const {front,lid,start}=net(x,z,4.271,h+.21,ink,4,3,'civic',0,3.14);
 const c=new Cut(front),l=new Garland(front);
 for(let i=0;i<6;i++){
  c.block(i%2?stone:trim,0,.098+i*.137,.99-i*.115,4.483-i*.041,.133,1.451-i*.122);
 }
 for(let j=0;j<(campus?3:1);j++){
  let a=campus?(j-1)*1.273:0,r=campus?.562:.706;
  c.block(wine,a,1.451,.243,r*1.77,1.37,.177);
  c.disk(trim,a,2.061,.268,r+.085,.087);c.disk('#7f3924',a,2.061,.332,r,.068);
  for(let i=0;i<9;i++){let ang=i*PI/8;c.line(trim,a,2.061,a+.95*r*cos(ang),2.061+.95*r*sin(ang),.39,.023);l.dot(a+.712*r*cos(ang),2.061+.712*r*sin(ang),.4,.048)}
  c.block(gold,a,1.376,.366,.036,1.287,.047)
 }
 const n=campus?4:6;
 for(let j=0;j<n;j++){
  const a=(j/(n-1)-.5)*3.933;
  c.drum(trim,a,(h+1)*.5,.608,.166,h-.56,.132);
  for(let side of [-1,1])c.block('#c39c72',a+side*.095,(h+1)*.5,.723,.024,h-.9,.021);
  for(let Y of [.83,h-.153]){
   c.block(stone,a,Y,.628,.383,.164,.469);
   c.block(trim,a,Y+.096,.628,.445,.064,.501)
  }
 }
 for(let i=0;i<3;i++)c.block(i===1?stone:snow,0,h+.118*i,.47,4.73-.171*i,.124,1.146);
 c.die(trim,0,h+.21,.808,[[-2.424,0],[0,1.243],[2.424,0]],.463);
 c.die(campus?brick:stone,0,h+.33,1.068,[[-1.872,0],[0,.92],[1.872,0]],.052);
 for(let s of [-1,1]){
  c.line(snow,0,h+1.482,2.565*s,h+.218,1.089,.114,.396);
  for(let j=0;j<14;j++)l.dot(j*.183*s,h+1.381-j*.089,1.193,.04)
 }
 wreath(c,0,h+.686,1.146,.346);c.seal();l.row(-2.381,2.381,h-.119,1.126,28,.253,4);l.seal(start);
 const cap=group(lid,0,1.478,.11);let follow=front.userData.follow;
 front.userData.follow=v=>{follow(v);cap.rotation.x=-lid.rotation.x};
 const d=new Cut(cap),k=new Garland(cap);
 if(campus){
  d.block('#334f60',0,.396,0,3.703,.902,2.379);d.block(snow,0,.876,0,3.885,.13,2.483);
  d.drum(gold,0,1.844,0,.028,1.865);d.die('#bb2432',.376,2.35,0,[[-.373,-.225],[.329,-.333],[.499,.121],[-.373,.239]],.021);
  for(let a of [-1,1])d.block(brick,a*1.589,.962,.22,.307,1.296,.506)
 }else{
  d.drum(stone,0,.813,0,1.633,1.59,1.519);
  d.drum('#30273a',0,2.175,0,1.193,1.41);
  for(let i=0;i<20;i++){
   const a=PI*i/10,u=1.35*sin(a),v=1.35*cos(a);
   d.drum(trim,u,2.12,v,.096,1.363);k.dot(u,2.716,v,.062)
  }
  for(const y of [1.486,2.83,3.015])d.drum(trim,0,y,0,1.61,.147);
  for(let i=0;i<10;i++){
   const a=i*PI/20,b=a+PI/20;
   d.drum(i%2?copper:'#427f76',0,3.11+.823*(sin(a)+sin(b)),0,1.486*cos(a),1.646*(sin(b)-sin(a))+.006,1.486*cos(b))
  }
  d.drum(stone,0,4.981,0,.231,.801);d.drum(copper,0,5.562,0,.362,.436,.025);
  d.drum(gold,0,5.801,0,.037,.735);k.dot(0,6.17,0,.059)
 }d.seal();k.seal(start+.14)
}
function greenhouse(){
 for(let [x,z,r] of [[122.83,-8.5,2.61],[126.94,-10.23,3.71],[131.73,-9.23,2.829],[129.143,-5.237,2.015]]){
  const p=group(),l=new Garland(p);
  for(let i=0;i<4;i++){
   const f=group(p);f.rotation.y=i*PI/2;
   const c=new Cut(f),h=r*1.86;
   c.die(i%2?'#18677a':'#469493',0,0,r,[[-r,0],[r,0],[0,h]],.077,-.568);
   for(let j=0;j<=8;j++){
    const y=h*j/8,a=r*(1-j/8);
    c.block(j%2?blue:snow,0,.843*y,r-.5384*y+.054,a*2+.091,.047,.064);
    const u=r*(j/4-1);
    c.die(snow,0,0,r+.071,[[u-.026,0],[u+.026,0],[.021,h],[-.021,h]],.024,-.568)
   }
   c.seal()
  }
  for(let i=0;i<18;i++)l.dot((i/9-1)*r,.129,r+.13,.06,'#ffc877');
  l.seal(fold(p,x,z,r*1.56,{y:-.173,kind:'glasshouse'}))
 }
}
function cottages(){
 for(let [x,z,w,ink] of [[779,-7.1,4.62,'#763644'],[786,-7.083,3.666,'#965132']]){
  const h=2.81+rand()*.44;
  const home=boxFold({w,d:2.85,wallH:h,roofH:1.64,paper,edgeWidth:.037,paints:{front:facade(w,h,ink,4,2,'home'),gable:P=>{P.fill(ink);P.layer(g=>g.fillRect(.661,.553,1.04,1.52),trim);P.glow(g=>g.fillRect(.8,.672,.781,1.268))},roof:P=>{P.gradient(blue,snow);for(let i=0;i<8;i++){P.g.fillStyle='#e2edff84';P.g.fillRect(-w*.6,i*.29,w*1.2,.038)}}}});
  let l=new Garland(home);l.row(-w/2,w/2,h-.176,.289,18,.194,3);
  l.seal(fold(home,x,z+rail(x).z,h+1.64,{y:-.168,pace:1.91}))
 }
}
export function landmarks(){
 cottages();square();campus();
 inDistrict(295-127,rail(295).z,greenhouse);
 inDistrict(238-48,rail(238).z-27.3,()=>classic(47.975,false));
 pine(lastX-7.6,-4.9,7.97,2);pine(lastX-10.1,-5.3,3.5,true);
}

// The Gold Bar plant as it stands behind its outfall: the solids tanks, red-brick
// service buildings, the three blue odour-control towers, the pipe rack and the open
// basins with their yellow rails. Drawn from the reference photographs, front on.
function plant(){
 for(let j=0;j<4;j++){
  let x=149.41+3.62*j;
  const p=group(),c=new Cut(p),l=new Garland(p),h=3.62+[0,.43,.45,.04][j],r=1.69;
  c.drum('#c8b59b',0,h/2,0,r,h);
  for(let i=0;i<32;i++){
   let a=i*PI/16;
   c.block('#746b6d',r*sin(a),h*.5,r*cos(a),.051,h,.043);
   c.block(dark,r*sin(a),h+.227,r*cos(a),.032,.479,.031);
   if(i%2===0)l.dot(r*sin(a),h+.44,r*cos(a),.056)
  }
  for(let y of [.193,h-.17,h])c.drum('#777076',0,y,0,r+.051,.131);
  c.drum(snow,0,h+.07,0,r+.07,.173);
  c.drum('#99adca',0,h+.404,0,r-.066,.567,.591);
  c.drum(snow,0,h+.618,0,1.044,.203,.61);
  c.drum('#40516a',0,h+.907,0,.367,.451);
  c.drum(snow,0,h+1.149,0,.421,.083);
  for(let y of [h+.46,h+.27]){
   for(let i=0;i<16;i++){
    let a=i*PI/8;c.block(gold,(r+.01)*sin(a),y,(r+.01)*cos(a),.685,.043,.039,0,a)
   }
  }
  for(let k of [-1,1])c.block(dark,k*.153,h*.5,r+.063,.044,h+.87,.045);
  for(let i=0;i<h*4+1;i++)c.block('#e0b65f',0,.18+i*.25,r+.095,.354,.035,.042);
  c.block('#784235',0,.49,r+.162,.59,.907,.166);
  c.seal();l.seal(fold(p,x,-7.62,h+1.24,{y:-.201,kind:'tank',stage:true}))
 }
 const long=net(155.19,-10.637,13.63,3.667,'#ad573b',13,2,'works',0,2.014,{stage:true});
 const {front}=net(162.86,-9.65,3.94,4.087,'#9f4d3a',5,2,'works',0,2.585,{stage:true});
 const b=new Cut(front);
 for(let j=0;j<3;j++){
  let x=-1.21+j*1.21;
  b.drum('#38758a',x,2.094,.729,.472,4.214);
  b.drum('#5895ab',x,4.498,.729,.47,.659,.26);
  b.drum('#a4bed3',x,5.508,.729,.249,1.631);
  for(let y of [.352,2.855,4.135,6.325])b.drum(y>5?snow:gold,x,y,.729,y>5?.304:.506,.127);
  b.drum('#a6b8c9',x,2.845,1.367,.151,.956,.151,PI/2);
 }
 b.drum('#798eab',0,2.815,1.802,.177,3.737,.177,0,PI/2);b.seal();
 net(170.91,-10.21,11.518,3.13,'#b77051',14,2,'works',0,2.745,{stage:true});
  // Three basins: beyond them the line swings north through the works.
 for(let i=0;i<3;i++){
  const p=group(),c=new Cut(p),l=new Garland(p);
  c.block('#6e7381',0,.703,0,2.226,1.433,6.423);
  c.block('#15354b',0,1.429,0,2.191,.059,6.31);
  for(let j of [-1,1]){
   c.block(snow,j*1.054,1.49,0,.146,.197,6.414);
   c.block(snow,0,1.49,j*3.13,2.243,.196,.15);
   c.block(gold,0,1.951,j*3.13,2.142,.057,.05);
   c.block(gold,j*1.054,1.951,0,.053,.053,6.32);
   for(let a=-2;a<=2;a++)c.block(brass,a*.531,1.747,j*3.132,.046,.464,.042);
   for(let a=-5;a<=5;a++)c.block(brass,j*1.052,1.739,a*.604,.042,.422,.04)
  }
  for(let z of [-1.838,0,1.876]){
   c.block('#8295af',0,1.59,z,2.24,.119,.351);c.block(brass,.103,1.787,z,.391,.327,.32);
   c.block(snow,.103,1.985,z,.446,.11,.357)
  }
  c.block('#b3bccb',0,1.047,3.265,2.283,.201,.252);
  c.seal();l.row(-1.064,1.064,1.99,3.263,7);
  l.seal(fold(p,165.98+i*2.244,-6.535,2.23,{y:-.19,kind:'pool',stage:true}))
 }
 const pipeline=group(),c=new Cut(pipeline),l=new Garland(pipeline);
 for(let j=0;j<3;j++)c.drum(['#9caccb','#a47342','#5b829d'][j],0,.726+j*.264,0,.104,16.28,.104,0,PI/2,12);
 for(let i=-7;i<8;i++){
  c.block('#6b4344',i,.791,0,.096,1.582,.411);c.block(snow,i,1.616,0,.161,.07,.473);
  l.dot(i,1.612,.268,.061)
 }
 c.seal();l.seal(fold(pipeline,155.858,-4.546,1.78,{y:-.18,kind:'pipes',stage:true}));
 for(let i=0;i<7;i++)pine(149.52+i*4.043,-3.82,1.27+rand()*1.356,false)
}
export function works(){
 // The outfall keeps the coordinates it was drawn in. The plant moves with it.
 inDistrict(fallX-162,rail(fallX).z,plant);
 const centres=[[7681,4716],[7718,4713],[7681,4671],[7719,4670],[7771,4663],[7807,4660],[7773,4699],[7810,4697],[7742,4731],[7764,4731],[7786,4731],[7807,4731]];
 for(const [j,point] of centres.entries()){
  const [x,z]=gb(...point),body=group(),p=group(body);
  p.scale.set(j<8?1.39:.83,j<8?.52:.39,j<8?1.39:.83);
  const c=new Cut(p),l=new Garland(p),h=3.62+[0,.43,.45,.04][j%4],r=1.69;
  c.drum('#c8b59b',0,h/2,0,r,h);
  for(let i=0;i<32;i++){
   let a=i*PI/16;
   c.block('#746b6d',r*sin(a),h*.5,r*cos(a),.051,h,.043);
   c.block(dark,r*sin(a),h+.227,r*cos(a),.032,.479,.031);
   if(i%2===0)l.dot(r*sin(a),h+.44,r*cos(a),.056)
  }
  for(let y of [.193,h-.17,h])c.drum('#777076',0,y,0,r+.051,.131);
  c.drum(snow,0,h+.07,0,r+.07,.173);
  c.drum('#99adca',0,h+.404,0,r-.066,.567,.591);
  c.drum(snow,0,h+.618,0,1.044,.203,.61);
  c.drum('#40516a',0,h+.907,0,.367,.451);
  c.drum(snow,0,h+1.149,0,.421,.083);
  for(let y of [h+.46,h+.27]){
   for(let i=0;i<16;i++){
    let a=i*PI/8;c.block(gold,(r+.01)*sin(a),y,(r+.01)*cos(a),.685,.043,.039,0,a)
   }
  }
  for(let k of [-1,1])c.block(dark,k*.153,h*.5,r+.063,.044,h+.87,.045);
  for(let i=0;i<h*4+1;i++)c.block('#e0b65f',0,.18+i*.25,r+.095,.354,.035,.042);
  c.block('#784235',0,.49,r+.162,.59,.907,.166);
  c.seal();l.seal(fold(body,x,z,h+1.24,{y:-.201,kind:'tank'}))
 }
 // Aeration galleries behind the service buildings.
 // Reserve the turning clearance at the service ends of the miniature pools.
 for(const [m,n,count,west,east] of [[-188,-102,5,-158,108]])for(const [a,b] of [[west,-14],[16,east]]){
  const x=fallX+(a+b)*.078,z=fallZ+(m+n)*.078,w=(b-a)*.156,d=(n-m)*.156;
  const p=zone(group(scene,x,0,z),x,42),c=new Cut(p),l=new Garland(p);
  c.block('#828499',0,-.066,0,w,.36,d);
  for(let j=0;j<count;j++){
   const Z=d*((j+.5)/count-.5);
   c.block('#243e56',0,.142,Z,w-.3,.076,d/count-.19);
   c.block(j%2?'#1a696c':'#265673',0,.19,Z,w-.44,.027,d/count-.35);
   for(let k=0;k<10;k++){
    const X=w*((k+.5)/10-.5);
    c.block(snow,X,.28,Z,.083,.14,d/count-.11);
    c.block('#e09d45',X,.37,Z,.035,.069,d/count);
    l.dot(X,.445,Z,.065)
   }
   c.block(snow,0,.215,Z+d/count*.5,w,.15,.15)
  }
  for(const s of [-1,1])c.block('#77574b',s*(w/2-.25),.41,0,.44,.9,d+.41);
  c.seal();l.seal(passTimeForX(x-22))
 }
}
