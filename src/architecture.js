// The street seen across the plaza, and Old Arts across the Quad.
// Recessed glass, sandstone voussoirs, projecting stone orders and linked roof returns.
import {T,PI,group,put,print,rect,Cut,Garland,spill,snow,blue,dark,gold,red,rand,tex,scene,fold as hinge,createPrng} from './paper.js';
import {wreath} from './express.js';
import {ease,ua,market} from './route.js';
const {sin,cos}=Math;
const bone='#efd5a4',carve='#be956f',warm='#ffbb46',ivy='#114f43',maroon='#562433',iron='#203042',brick='#96372b';
// Front edges are anchored in survey space. The Arts portico faces east.
function fold(node,x,z,h,opts){
 let yaw=0,sx=1,sy=1,sz=1,anchor;
 if(opts.kind==='civic'&&x<95){
  anchor=ua(301,342);yaw=ua.yaw;sx=1.83;sy=.88;sz=2.45;
 }else if(opts.kind==='civic'||opts.kind==='banner'){
  yaw=ua.yaw+PI/2;sx=1.15;sy=.76;sz=.91;
  anchor=ua(672+(z+9.214)*sz/ua.scale,750-(x-107.68)*sx/ua.scale)
 }else if(opts.kind==='return'||opts.kind==='end'){
  anchor=[market+40.64,z];yaw=-PI/2;sz=1.66;
 }else{
  anchor=[market+x,z];yaw=opts.yaw||0;sz=opts.kind==='town'&&x>21.41?2:1
 }
 const body=group();body.add(node);node.scale.set(sx,sy,sz);body.userData.follow=node.userData.follow;
 return hinge(body,...anchor,h*sy,{stage:true,...opts,yaw})
}
function surface(w,h,ink,windows,cap){
 return P=>{
  const {g,r}=P;P.gradient('#522439',ink);
  for(let j=0;j<h/.105;j++)for(let i=0;i<w/.243+1;i++){
   g.fillStyle=[ink,ink,ink,ink,ink,'#f9bd704b','#6a142c47'][Math.floor(r()*7)];
   g.fillRect(-w/2+(i-j%2*.5)*.243,j*.105,.233,.096);
  }
  const paint=(g,emit)=>{
   for(let [x,y,a,b,arch,cols,lit] of windows){
    const pane=(q)=>{
     g.beginPath();g.roundRect(x-a/2-q,y-q,a+2*q,b+2*q,arch?[0,0,a/2+q,a/2+q]:0);g.fill()
    };
    g.fillStyle=emit?'#000':bone;pane(.064);
    g.fillStyle=emit?'#000':'#402235';pane(.018);
    const gradient=g.createLinearGradient(0,y,0,y+b);
    gradient.addColorStop(0,lit?'#e5732e':'#233053');gradient.addColorStop(.63,lit?'#ffe5a6':'#39557e');gradient.addColorStop(1,lit?'#a85320':'#172543');
    if(emit)g.globalAlpha=lit;
    g.fillStyle=gradient;pane(-.016);g.globalAlpha=1;
    g.fillStyle=emit?'#000':'#65404a';
    for(let i=1;i<cols;i++)g.fillRect(x-a*.5+i*a/cols-.014,y,.028,b-.017);
    for(let i of (b>1.73?[.27,.73]:[.68]))g.fillRect(x-a*.5,y+i*b,a,.045);
   }
  };paint(g,false);P.glow(g=>paint(g,true));
  P.innerShade('#451831',{alpha:.24})
 }
}
function arch(c,x,y,z,r,b,col,depth=.16,n=18){
 for(let j=0;j<n;j++){
  const a=j*PI/n,t=(j+.967)*PI/n;
  c.die(col,x,y,z,[[r*cos(a),r*sin(a)],[(r+b)*cos(a),(r+b)*sin(a)],[(r+b)*cos(t),(r+b)*sin(t)],[r*cos(t),r*sin(t)]],depth)
 }
}
function sill(c,x,y,z,w,slab=bone){
 c.block(carve,x,y-.069,z,w,.103,.15);
 c.block(slab,x,y,z,w+.064,.102,.205);
 c.block(snow,x,y+.066,z,w+.096,.053,.216)
}
function crest(c,l,x,y,z,r){
 c.disk(iron,x,y,z,r,.112);c.disk(warm,x,y,z+.07,r*.887,.058);
 for(let i=0;i<13;i++){
  const a=i*PI/12;c.line(iron,x,y,x+cos(a)*r,y+sin(a)*r,z+.113,.035,.041)
 }
 for(let v of [.414,.677,.947])arch(c,x,y,z+.14,r*v,.046,iron,.041);
 arch(c,x,y,z+.072,r,.157,bone,.252,21);
 c.die(bone,x,y+r+.072,z+.225,[[-.103,-.14],[.1,-.14],[.174,.219],[-.172,.219]],.124);
 l.dot(x,y+.194,z+.163,.192)
}
function rails(c,w,x,y,z,col=iron){
 for(let j of [0,.346])c.block(col,x,y+j,z,w,.046,.049);
 const m=Math.ceil(w/.137);
 for(let i=0;i<=m;i++){
  let u=x+w*(i/m-.5);c.block(col,u,y+.17,z,.031,.329,.033);
  if(i%2===0)c.block(col,u,y+.196,z,.088,.086,.033,0,0,PI/4)
 }
}
function sash(a,u,y,b,w,lit){
 a.block(bone,u,y+b*.5,.05,w+.16,b+.12,.09);a.block(lit?'#ffc264':'#2b3f66',u,y+b*.5,.1,w,b,.06);
 a.block('#f1e7d6',u,y+b*.52,.14,w+.02,.05,.04);a.block(bone,u,y+b+.12,.09,w+.3,.13,.14);a.block(carve,u,y-.07,.1,w+.26,.08,.18);a.block(snow,u,y-.02,.11,w+.28,.04,.19)
}
/** The open end of the row: the terrace simply turns the corner, two narrow fronts with stepped and curved gables. */
function ends(a,side,dir,d,h,ink){
 const w=d/2;for(let n=0;n<2;n++){const u=dir*(n+.5)*w,c=['#8c3a2c','#c08a55'][n],g=group(side,u,0,.02),k=new Cut(g);
  a.block(c,u,h/2,0,w,h,.1);
  for(let j=0;j<2;j++){const y=1.95+j*1.5;k.block(bone,0,y-.2,.06,w,.1,.16);for(const e of [-1,1])sash(k,e*w*.23,y+.06,1.02,w*.27,(j+n+(e>0?1:0))%2===0)}
  k.block('#f3e6cf',0,.86,.05,w*.92,1.66,.1);k.block('#ffc264',-w*.18,.8,.12,w*.44,1.2,.06);k.block(n?'#1d5a49':'#7a2233',w*.27,.74,.12,w*.26,1.42,.08);k.block('#ffd58a',w*.27,1.05,.17,w*.15,.6,.03);
  k.block(n?'#7a2233':'#1d5a49',0,1.76,.34,w*.94,.09,.62,.32);k.block(snow,0,1.84,.3,w*.9,.05,.5,.32);
  gable(k,{dot(){}},w*.98,h,c,n?'dutch':'step');k.seal()}
}
// These pieces fold with the main wall. The back folds out of the left return.
function shell(x,z,w,h,d,ink,windows,kind,paint){
 const wall=group(),c=new Cut(wall),l=new Garland(wall);
 const sides=[group(wall,-w/2,0,-.056),group(wall,w/2,0,-.056)];
 const roof=group(wall,0,h,-.061),back=group(sides[0],-d,0,0);
 print(wall,rect(w,h),surface(w,h,ink,windows),0,0,0,{pxPerUnit:89,glowColor:'#ffae4e',glow:1.25,thickness:.092});
 for(const [x,y,a,b,curve,cols] of windows){
  sill(c,x,y,.095,a+.108);
  c.block(bone,x,y+b+.08,.067,a+.181,.12,.136);
  for(let u of [-1,1])c.block(carve,x+u*(a+.085)*.5,y+b*.5,.066,.054,b,.106);
  if(curve)arch(c,x,y+b-a*.5,.11,a*.5,.069,bone,.153,13)
 }
 for(const dir of [-1,1]){
  const a=new Cut(sides[(dir+1)/2]);
  if(kind==='end')ends(a,sides[(dir+1)/2],dir,d,h,ink);else{
  a.block(ink,dir*d*.5,h/2,0,d,h,.094);
  // Party walls carry a few tall sashes under stone heads, one bar across each, as on the square itself.
  for(let j=0;j<3;j++){const y=j*h/3+.4,b=h/3-.95;a.block(carve,dir*d*.5,j*h/3+.1,0,d,.1,.15);
   for(let n=0;n<2;n++)sash(a,dir*(n+.5)*d/2,y,b,d*.17,(n+j)%2===0)}}
  a.block(snow,d*dir*.5,h,.025,d,.123,.194);a.seal();
  for(let j=0;j<h/.377;j++)c.block(carve,(w/2-.081)*dir,j*.377+.12,.076,j%2?.164:.236,.324,.148)
 }
 let u=new Cut(back);u.block(ink,-w/2,h/2,0,w,h,.099);u.seal();
 const top=new Cut(roof);top.block('#394564',0,d/2,0,w+.097,d+.089,.131);top.block(snow,0,d/2,.127,w+.162,d+.137,.165);top.seal();
 sill(c,0,h-.083,.111,w+.141);
 l.row(-w/2,w/2,h-.16,.225,Math.ceil(w*3.9),0,1,.042,['#ffb150','#ffe8b3','#ff7f51']);
 const cap=group(roof,0,d*.5,.21);
 paint(c,l,wall,cap);
 wall.userData.follow=q=>{
  const k=ease(.12,.89,q);
  sides[0].rotation.y=-PI*(1-.5*k);sides[1].rotation.y=-sides[0].rotation.y;
  back.rotation.y=-PI/2*ease(.56,1,q);roof.rotation.x=-PI/2*ease(.39,.989,q);cap.rotation.x=-roof.rotation.x;
 };
 c.seal();const start=fold(wall,x,z,h+.66,{y:-.17,kind,pace:1.81});
 l.seal(start);return {wall,start}
}
function bellRoof(c,l,cap){
 const roof=new Cut(cap),k=new Garland(cap);
 for(let j=0;j<4;j++){
  const p=group(cap);p.rotation.y=j*PI/2;
  const b=new Cut(p);
  b.die(j%2?'#882028':'#b92d24',0,0,1.578,[[-1.567,0],[1.567,0],[.526,2.655],[-.526,2.655]],.088,-.404);
  for(let i=-5;i<=5;i++){
   const a=i*.296;b.die('#5e1a28',0,0,1.633,[[a-.021,0],[a+.021,0],[a*.339+.021,2.675],[a*.339-.021,2.675]],.04,-.404)
  }
  b.block(bone,0,2.55,.6,1.24,.201,.162);
  for(let i=-3;i<=3;i++)b.block(carve,i*.161,2.547,.701,.071,.19,.079);b.seal()
 }
 roof.block(snow,0,2.693,0,1.347,.134,1.351);
 roof.drum('#d3b996',0,2.924,0,.242,.357,.126);
 roof.drum(bone,0,3.507,0,.085,.984,.018);
 roof.seal();l.dot(0,10.55,.16,.07)
}
function gable(c,l,w,h,ink,kind){
 if(!kind)return;
 const pts={step:[[.5,0],[.434,0],[.434,.44],[.293,.44],[.293,.918],[.173,.918],[.173,1.441],[0,1.441]],
  dutch:[[.5,0],[.461,.28],[.37,.54],[.281,.74],[.225,1.162],[.184,1.421],[.184,1.617],[0,1.737]],
  attic:[[.5,0],[.327,1.016],[0,1.064]],
  point:[[.5,0],[.249,.034],[.249,1.259],[0,1.798]],
  scroll:[[.5,0],[.334,.05],[.334,.725],[.181,.725],[.181,1.142],[.141,1.366],[.068,1.485],[0,1.51]]}[kind];
 const path=[...pts,...pts.slice(0,-1).reverse().map(([u,v])=>[-u,v])].map(([u,v])=>[u*w,v]);
 const head=kind==='attic'?'#424a56':ink;
 c.die(head,0,h,0,[[-w*.5,-.09],[w*.5,-.09],...path],.205);
 for(let i=1;i<path.length;i++){
  const [x,y]=path[i-1],[u,v]=path[i];
  c.line(maroon,x,h+y,u,h+v,.095,.152,.198);
  c.line('#ed3224',x,h+y,u,h+v,.207,.09,.048);
  c.line(snow,x,h+y+.085,u,h+v+.085,.146,.053,.189);
  l.dot(x,h+y,.25,.055,'#ff4326')
 }
 const a=kind==='attic'?.792:.426;
 c.block(bone,0,h+.46,.219,a+.104,.839,.18);
 c.block('#152637',0,h+.46,.322,a,.697,.08);
 c.block(warm,0,h+.439,.376,a-.117,.585,.036);
 c.block(iron,0,h+.46,.411,a,.047,.029);
 c.block(iron,0,h+.46,.411,.031,.749,.029);
 if(kind==='attic'||kind==='dutch'){
  c.die(bone,0,h+.861,.277,[[-a*.839,0],[0,.274],[a*.839,0]],.448);
  if(kind==='dutch')sill(c,0,h+1.491,.177,w*.379)
 }else if(kind==='scroll')arch(c,0,h+1.167,.214,.234,.15,bone)
}
export function square(){
 const startX=23.015,z=-8.932;
 shell(startX,z,3.052,7.16,3.063,'#9b3923',[[-.667,.39,.887,1.974,1,2,.71],[.667,.39,.887,1.974,1,2,.68],
 ...[2.814,5.035].flatMap(y=>[-1,0,1].map(i=>[i*.568,y,.499,1.818,1,1,(i===0?.54:.079)]))],'town',(c,l,wall,cap)=>{
  bellRoof(c,l,cap);
  for(const y of [2.594,4.824,7.071])sill(c,0,y,.139,3.15);
  for(let y of [2.997,5.179])for(let s of [-1,1]){
   const x=1.131*s;c.block(maroon,x,y+.667,.122,.147,.146,.16);
   spill(wall,x,y+.695,.288,1.008,2.048,.69);
   l.dot(x,y+.69,.273,.074,'#ffad42')
  }
  for(let a of [-1,1])c.block(bone,a*.867,4.834,.125,.091,4.269,.148);
 });
 const fronts=[
  [2.37,5.02,'#9f3e2d',null,3],[2.015,5.06,'#954e36','step',2],
  [1.964,5.075,'#386776','attic',2],[1.984,5.05,'#784531','dutch',3],
  [1.676,5.09,'#bb805b','point',2],[1.876,5.03,'#92432f','step',2],
  [1.923,5.117,'#792530','scroll',3],[2.2,5.07,'#446172','attic',2]
 ];
 let left=24.578;
 for(let j=0;j<fronts.length;j++){
  const [w,h,ink,shape,cols]=fronts[j],x=left+w/2,az=z-[.66,.83,.45,.76,.61,.98,.63,.92][j];left+=w+.026;
  const wds=[];
  for(let n=0;n<cols;n++){
   const u=w*.841*((n+.5)/cols-.5),wd=w*.624/cols;
   wds.push([u,2.18,wd,1.077,j===6,2,.56],[u,3.59,wd,1.064,j===6,2,n%3?.67:.14])
  }
  for(let a of [-1,1])wds.push([a*w*.218,.195,w*.353,1.57,false,2,.94]);
  shell(x,az,w,h,3.11,ink,wds,'town',(c,l,wall,cap)=>{
   gable(c,l,w,h,ink,shape);
   if(shape){
    const top=new Cut(cap);
    top.die('#363047',0,0,0,[[-w*.46,0],[w*.46,0],[w*.167,.921],[-w*.167,.921]],2.819);
    top.block(snow,0,.943,0,w*.4,.066,2.941);top.seal()
   }
   for(let d of [-1,1]){
    c.block(bone,d*(w/2-.132),.97,.166,.204,1.912,.236);
    c.block(carve,d*(w/2-.137),.29,.169,.27,.58,.302);
   }
   sill(c,0,1.92,.181,w);
   const canvas=['#005062',maroon,'#176c70','#b21f2b','#dad3bc','#641933','#184544','#247686'][j];
   if(j%3===0||j===2){
    for(let k=0;k<11;k++){
     const tx=(k-5)*w/11,col=j!==3&&k%2?bone:canvas;
     c.block(col,tx,1.837,.485,w/11,.097,.651,.305);
     c.block(col,tx,1.675,.78,w/11,.173,.068)
    }
   }
   if([0,2,5,7].includes(j)){c.block(bone,0,2.124,.291,w-.05,.116,.612);rails(c,w-.12,0,2.211,.62)}
   spill(wall,0,3.55,.28,.877,2.761,.41);l.dot(0,3.449,.24,.064);
   if(j%2===1)wreath(c,0,1.99,.865,.236)
  })
 }
 // The second row turns ninety degrees along the east side of the court.
 for(let j=0;j<4;j++){
  const ink=['#925341','#236267','#97342d','#c38853'][j],w=2.23;
  const wins=[-1,1].flatMap(k=>[[k*.46,.32,.74,1.42,true,2,.87],[k*.46,2.35,.63,1.21,false,2,.49],[k*.46,3.89,.63,.89,true,2,.78]]);
  shell(0,-8.35+j*2.245,w,5.05,3.15,ink,wins,j===3?'end':'return',(c,l)=>{
   gable(c,l,w,5.05,ink,j%2?'step':'dutch');sill(c,0,2,.14,w);
   c.block('#1a514f',0,1.92,.33,w,.12,.75,.32);l.row(-1,1,1.79,.71,12,.1,2)
  })
 }
 // Raised floral paper cutouts on the mural return, facing the approaching train.
 const mural=group(),m=new Cut(mural),r=createPrng(277);
 m.block('#e7ccb5',0,2.05,0,4.812,4.109,.336);
 for(let j=0;j<13;j++){
  const tx=r.range(-2,2),y=r.range(.55,3.59),a=r.range(.254,.7),color=r.pick(['#c24167','#b46297','#cd812c','#a03656','#bc5e43']);
  m.line(ivy,tx*.63,.06,tx,y,.19,.056);
  for(let k=0;k<9;k++){
   const p=k*PI*2/9;
   m.die(color,tx,y,.224+j*.012,[[0,0],[-.253*a,a*.56],[0,a],[.25*a,a*.66]],.058,0,0,p)
  }m.disk(gold,tx,y,.394,.195*a,.062,11)
 }sill(m,0,4.089,.068,4.859);m.seal();fold(mural,21.407,-11.24,4.16,{yaw:-1.446,y:-.179,kind:'town'});
 const plaza=group(),c=new Cut(plaza),l=new Garland(plaza);
 for(let j=0;j<5;j++){
  for(let k=0;k<14;k++){const a=j*3.446+k*.246,b=a+.246;
   const y=u=>4.427-.961*sin(PI*(u-j*3.446)/3.446);
   c.line(iron,a-8.62,y(a),b-8.62,y(b),0,.028,.031);l.dot(a-8.62,y(a)-.061,.043,.053,'#ffcf73')
  }c.drum(iron,j*3.446-8.62,2.28,0,.046,4.56)
 }
 c.seal();l.seal(fold(plaza,31.659,-7.418,4.5,{pace:2.26,kind:'festoon'}))
}
function butterdome(){
 const p=group(),body=group(p),c=new Cut(body),l=new Garland(body);
 // Roll the edges of the yellow panel skin round the eaves. Keep the footprint rectangular.
 const w=11.27,h=5.674,d=6.02,r=.748;
 const geometry=new T.BoxGeometry(w,h,d,88,48,50),v=geometry.attributes.position;
 const a=new T.Vector3(),b=new T.Vector3();
 for(let i=0;i<v.count;i++){
  a.fromBufferAttribute(v,i);
  b.copy(a).clamp(new T.Vector3(-w*.5+r,-h*.5+r,-d*.5+r),new T.Vector3(w*.5-r,h*.5-r,d*.5-r));
  a.sub(b).normalize().multiplyScalar(r).add(b);v.setXYZ(i,a.x,a.y,a.z)
 }
 geometry.computeVertexNormals();
 const face=tex(1024,512,(g,W,H)=>{
  g.fillStyle='#ffd525';g.fillRect(0,0,W,H);
  const r=createPrng(1802);
  for(let i=0;i<22;i++)for(let j=0;j<11;j++){
   const x=i*W/22,y=j*H/11;
   g.fillStyle=r()>.5?'#ffed7e20':'#dea41018';g.fillRect(x,y,W/22,H/11);
   g.fillStyle='#8a580c87';g.fillRect(x,y,1.56,H/11);g.fillRect(x,y,W/22,1.18);
   g.fillStyle='#fff9c788';g.fillRect(x+1.6,y,1,H/11)
  }
 });
 const yellow=new T.MeshStandardMaterial({map:face,roughness:1,emissive:'#543601',emissiveIntensity:.63});
 const main=put(body,new T.Mesh(geometry,yellow),0,h/2+.102,-d/2);main.castShadow=main.receiveShadow=true;
 c.block(snow,0,h+.144,-d*.5,w-1.238,.139,d-1.31);
 for(let u of [-3.451,0,3.451]){
  c.block('#ac710f',u,4.76,-.052,1.874,.671,.175);
  c.block('#442f24',u,4.76,.063,1.654,.568,.081);
  for(let i=0;i<8;i++)c.block('#d09716',u,4.512+.068*i,.132,1.701,.034,.066);
  sill(c,u,5.079,.123,1.724,'#e8b216');
 }
 c.block('#e8ba1d',0,.278,-2.899,11.341,.44,5.527);
 c.block(iron,1.55,.941,.07,6.347,1.891,.268);
 for(let i=-4;i<=4;i++){
  c.block(i%3===0?'#ffb24a':'#395973',1.5+i*.677,.971,.224,.608,1.63,.114);
  c.block(iron,1.5+i*.677,1.467,.301,.642,.049,.067)
 }
 for(let j=0;j<9;j++){
  const angle=(j+.5)*PI/18;
  c.block(j<2?snow:'#75a1b9',1.64,1.19+1.021*cos(angle),.172+1.021*sin(angle),6.961,.087,.199,angle);
  for(let i=-4;i<=4;i++)c.block(iron,1.64+i*.857,1.19+1.061*cos(angle),.172+1.061*sin(angle),.049,.082,.202,angle)
 }
 for(let i=0;i<9;i++)c.block(carve,1.593,.04+i*.043,.33+(8-i)*.192,6.83,.117,.289);
 rails(c,6.87,1.624,.216,2.043);
 c.block(iron,5.651,3.559,-2.647,.07,1.951,2.447);
 for(let j=0;j<12;j++)c.block('#d09716',5.717,2.717+j*.154,-2.647,.068,.072,2.469);
 for(let j=0;j<3;j++){const x=-3.561+j*.59;c.block('#e3b11e',x,h+.188,-3.271,.46,.36,1.291);c.block(snow,x,h+.415,-3.271,.5,.111,1.31)}
 for(let x of [-4.487,-1.861,1.17,4.32])spill(body,x,1.75,.431,2.713,4.14,.29);
 c.seal();l.row(-4.977,4.977,.625,.292,28,0,1,.049,['#efbb2f','#fff0b7']);l.row(-1.849,5.115,1.313,1.284,22,.131,3);
 // The return follows a separate hinge under the front edge of the upper skin.
 p.userData.follow=u=>{body.position.z=d*(1-ease(.18,.92,u))*.26};
 l.seal(fold(p,94.1,-10.088,h,{y:-.188,pace:2.33,kind:'civic',yaw:.099,name:'butterdome'}))
}
function bannerPost(x,z){
 const p=group(),c=new Cut(p),l=new Garland(p);
 c.drum(iron,0,2.285,0,.069,4.57,.04);c.drum(gold,0,4.585,0,.081,.172);
 for(let y of [2.187,4.372])c.block(iron,.479,y,0,1.155,.055,.062);
 c.die(ivy,.536,2.239,.083,[[-.429,-.076],[0,.204],[.429,-.076],[.429,2.103],[-.429,2.103]],.052);
 for(let u of [-1,1])c.block(gold,.536+u*.397,3.263,.124,.056,2.076,.042);
 c.die(gold,.536,3.75,.165,[[-.271,.291],[.271,.291],[.246,-.072],[0,-.361],[-.246,-.072]],.04);
 c.block(ivy,.536,3.859,.20,.423,.072,.031);c.block(ivy,.536,3.824,.20,.066,.342,.033);
 c.line(bone,.337,2.776,.544,3.285,.16,.097);c.line(bone,.742,2.776,.552,3.285,.16,.109);c.block(bone,.536,2.948,.167,.286,.069,.041);
 c.seal();l.dot(.521,4.33,.15,.072);l.seal(fold(p,x,z,4.7,{y:-.184,kind:'banner'}))
}
export function campus(){
 butterdome();
 const x=107.68,z=-9.214,h=6.71;
 for(let s of [-1,1]){
  const wins=[];for(let i=0;i<4;i++){
   const tx=(i-1.5)*.884;
   wins.push([tx,.592,.526,1.362,0,2,.18],[tx,2.513,.594,1.907,0,2,.674],[tx,4.947,.594,1.126,0,2,i%2?.56:0])
  }
  shell(x+s*5.161,z-1.299,4.423,6.382,4.187,brick,wins,'civic',(c,l,wall,cap)=>{
   for(let y of [2.15,4.716,6.156])sill(c,0,y,.144,4.397);
   for(let i=-6;i<=6;i++)c.block(carve,i*.328,5.921,.183,.128,.298,.192);
   const b=new Cut(cap);b.block(brick,s*1.254,.7,0,.642,1.456,1.21);
   b.block(carve,s*1.254,1.268,0,.712,.211,1.346);b.block(snow,s*1.254,1.53,0,.778,.18,1.332);
   b.block('#304450',0,.125,0,3.874,.246,2.491);b.block(snow,0,.265,0,4.119,.168,2.74);b.seal()
  })
 }
 let wins=[];
 for(const t of [-1,1])for(let i=0;i<2;i++){
  let u=t*(.818+i*1.512);
  wins.push([u,3.24,.856,1.964,0,3,.484],[u,5.548,.872,.702,0,3,.241]);
  if(i)wins.push([u,.666,.816,1.522,0,2,.75])
 }
 shell(x,z,5.966,h,4.489,brick,wins,'civic',(c,l,wall,cap)=>{
  // Old Arts has one centre portal, monumental paired columns and a high glazed lunette.
  for(let i=0;i<10;i++){
   c.block(i%2?bone:carve,0,.078+i*.096,2.643-i*.182,4.273,.156,.931);
   c.block(snow,0,.164+i*.096,2.981-i*.182,4.335,.039,.193)
  }
  c.block(carve,0,1.479,.266,3.417,1.65,.792);
  c.block('#6c2319',0,1.537,.753,1.945,1.611,.221);
  crest(c,l,0,2.256,.753,.963);
  c.block('#713421',0,1.605,.995,1.839,1.323,.078);
  for(let s of [-1,1]){
   c.block(bone,s*1.148,1.623,.864,.27,1.44,.364);
   c.block(carve,s*1.217,2.231,.996,.48,.144,.318);
   c.block('#f0ae4d',s*.462,1.826,1.045,.698,.688,.064);
   c.block('#642620',s*.462,1.826,1.107,.06,.734,.076);
   c.block(gold,s*.073,1.529,1.08,.042,.371,.047);
   for(let a of [1.666,2.746]){
    c.drum(bone,s*a,3.492,.624,.253,5.902,.186);
    for(let u of [-1,0,1])c.block(carve,s*a+u*.125,3.682,.82,.029,4.806,.055);
    for(let y of [.949,6.023]){
     c.block(carve,s*a,y,.617,.588,.195,.6);c.block(bone,s*a,y+.146,.621,.704,.142,.687);
     c.drum(bone,s*a,y-.156,.62,.274,.132);
     for(let d of [-1,1])c.disk(bone,s*a+.19*d,y+.031,.924,.114,.084,12)
    }spill(wall,s*a,4.528,1.084,.89,4.88,.35)
   }
   for(let j=0;j<4;j++){
    c.block(iron,s*1.491,.44+j*.263,2.982-j*.548,.053,.867,.056)
   }
   c.block(iron,1.491*s,1.283,2.169,.068,.068,1.931,.453);
   // Carved urns on the base of the broad stone stair.
   c.block(carve,s*2.277,.413,2.572,.709,.782,.79);c.block(bone,s*2.277,.843,2.572,.81,.171,.913);
   c.drum(bone,s*2.277,1.126,2.572,.167,.475,.396);
   c.drum(snow,s*2.277,1.407,2.572,.434,.145,.344);
   c.drum(iron,s*2.164,1.72,1.913,.049,1.291);l.dot(s*2.164,2.458,1.913,.152)
  }
  for(let y of [3.37,5.374,6.494,6.781])sill(c,0,y,y<6?.259:.788,y<6?2.893:6.218);
  c.block(bone,0,3.488,1.006,3.17,.125,.32);
  rails(c,2.81,0,3.551,1.049,carve);
  // The arched centre window sits above the cornice with a radiating grille.
  c.block(brick,0,7.062,.018,5.076,.694,.862);
  c.die(brick,0,7.177,.105,[[-2.516,0],[-1.089,1.647],[1.086,1.647],[2.516,0]],.922);
  crest(c,l,0,7.069,.636,1.414);
  c.block('#3b2b26',0,6.371,.711,2.905,1.31,.304);sill(c,0,7.038,.922,3.16);
  for(let s of [-1,1]){
   c.line(bone,s*.04,9.448,s*2.855,7.885,.688,.211,.844);
   c.line(snow,0,9.546,s*2.941,7.968,.741,.116,.91);
   c.die(brick,0,0,.086,[[0,9.38],[s*2.793,7.869],[s*2.219,6.98],[0,7.048]],.811);
   for(let j=0;j<15;j++)l.dot(s*j*.183,9.257-j*.103,1.174,.038)
  }
  for(let i=-9;i<=9;i++)c.block(bone,i*.327,6.316,.784,.143,.203,.407);
  const roof=new Cut(cap);
  roof.block(brick,0,.683,-.15,4.864,1.453,3.482);
  for(let s of [-1,1]){
   roof.block('#344965',s*1.359,1.843,0,3.226,.291,3.912,0,0,-s*.502);
   roof.block(snow,s*1.359,2.035,0,3.282,.121,4.158,0,0,-s*.502);
  }roof.seal();
  wreath(c,0,3.609,1.202,.318);
  l.row(-2.956,2.956,6.548,1.17,33,.194,4)
 });
 bannerPost(99.101,-5.614)
}
