// Dimensions share the postcard's 100 × 75 coordinate system. A rigid lid carries
// the folded bow. The projected front lip clips the prints as they leave the box.
import {T,tex,group,put,createPrng,stage} from './paper.js';
import {ease} from './route.js';
const PI=Math.PI,{cos,sin}=Math,ink='#451721',ivory='#fff2cc',gold='#ffca61';
const colours=[
 ['#e94145','#b81330','#71152c','#103c41'],
 ['#188577','#08635e','#063644','#9f2432'],
 ['#38528d','#213568','#121d43','#a5233e']
];
function star(g,x,y,r,n=4){
 g.beginPath();
 for(let j=0;j<=2*n;j++){
  const a=j*PI/n,d=j%2?r*(n===4?.28:.48):r;
  g.lineTo(x+d*sin(a),y-d*cos(a))
 }
 g.fill()
}
function snowflake(g,x,y,r){
 g.save();g.translate(x,y);g.scale(r,r);g.lineCap='round';g.lineWidth=.067;g.strokeStyle='#ffe5a5';
 g.beginPath();
 for(let j=0;j<6;j++){
  g.rotate(PI/3);g.moveTo(0,0);g.lineTo(0,-1);
  for(const d of [.32,.63]){g.moveTo(-.204,-d-.19);g.lineTo(0,-d);g.lineTo(.204,-d-.19)}
 }
 g.stroke();g.restore()
}
function finish(g,w,h){
 const a=g.getImageData(0,0,w,h),pixels=a.data,random=createPrng(2717);
 for(let k=0;k<pixels.length;k+=4){
  const delta=14*(random()+random()-1);
  for(let j=0;j<3;j++)pixels[k+j]+=delta
 }
 g.putImageData(a,0,0)
}
function printStock(colours,part){
 const [lit,base,shade]=colours;
 return tex(1024,part==='rim'?160:640,(g,w,h)=>{
  const random=createPrng(102),r=g.createLinearGradient(0,0,w,h);
  for(const [x,c] of [[0,lit],[.45,base],[1,shade]])r.addColorStop(x,c);
  g.fillStyle=r;g.fillRect(0,0,w,h);
  g.fillStyle='#ffe09c';
  for(let i=0;i<155;i++){
   const x=random()*w,y=random()*h;
   g.globalAlpha=.36+random()*.58;
   if(i%4===0)star(g,x,y,random()*10+6);
   else{g.beginPath();g.arc(x,y,1.2+2.4*random(),0,PI*2);g.fill()}
  }
  g.globalAlpha=1;
  if(part==='rim'){
   for(let j=0;j<19;j++){
    const x=j*57;g.fillStyle=j%2?'#ffcd74':'#fff0bd';
    if(j%2)star(g,x,80,23,4);else snowflake(g,x,80,36);
   }
   for(let y of [9,22,h-25,h-12])g.fillRect(0,y,w,y===9||y===h-12?6:2)
  }else{
   for(let j=0;j<5;j++)for(let i=-1;i<6;i++){
    const x=75+188*i+(j%2)*90,y=54+j*132;
    if((i+j)%3){g.globalAlpha=.38+(j+i+1)%3*.18;snowflake(g,x,y,24+random()*26)}
    else{g.fillStyle=gold;star(g,x,y,20,5)}
   }
   g.globalAlpha=1;
   // Three nested silhouette strips, with cream die-cut windows in the skyline.
   for(let layer=0;layer<3;layer++){
    const y=h-124+layer*41;
    g.fillStyle=[shade,'#182d45','#fff0c9'][layer];g.beginPath();g.moveTo(0,h);
    for(let x=0;x<=w;x+=4)g.lineTo(x,y+19*sin(x*.014+layer*2));
    g.lineTo(w,h);g.fill();
    for(let x=12;x<w;x+=40+random()*24){
     const a=y+19*sin(x*.014+layer*2)+8;
     if(layer<2&&random()>.53){
      const r=18+random()*10,H=44+random()*36;
      g.fillStyle=layer?'#182d45':shade;
      g.fillRect(x-r,a-H,2*r,H+8);g.beginPath();g.moveTo(x-r-6,a-H);g.lineTo(x,a-H-27);g.lineTo(x+r+6,a-H);g.fill();
      g.lineWidth=5;g.strokeStyle=ivory;g.stroke();
      g.fillStyle=gold;for(let j=0;j<2;j++)for(let k=0;k<2;k++)g.fillRect(x-12+15*j,a-H+9+k*17,8,11)
     }else{
      const H=layer===2?23+random()*54:51+random()*86;
      g.fillStyle=[shade,'#182d45','#fff0c9'][layer];
      for(let i=0;i<3;i++){
       const y=a-H*(1-i*.24),r=H*(.145+.046*i);
       g.beginPath();g.moveTo(x,y);g.lineTo(x-r,y+H*.5);g.lineTo(x+r,y+H*.5);g.fill()
      }
     }
    }
   }
   g.fillStyle='#d39745';g.fillRect(0,h-18,w,6);
   const shadow=g.createLinearGradient(0,0,0,h*.26);
   shadow.addColorStop(0,'#310a27b5');shadow.addColorStop(1,'#310a2700');g.fillStyle=shadow;g.fillRect(0,0,w,h*.26)
  }
  finish(g,w,h)
 })
}
function seal(col){
 return tex(512,512,(g,w,h)=>{
  g.translate(256,256);
  for(const [r,c] of [[256,'#9f502c'],[251,'#ffe6a0'],[238,'#db9942'],[228,col],[207,'#ffcf65'],[202,col]]){
   g.fillStyle=c;g.beginPath();g.arc(0,0,r,0,2*PI);g.fill()
  }
  g.fillStyle=ivory;
  for(let i=0;i<48;i++){
   g.rotate(PI/24);g.fillRect(-2,-221,4,7)
  }
  for(const side of [-1,1]){
   star(g,side*78,-93,14);star(g,side*119,-78,9);
   for(let i=0;i<6;i++){
    g.save();g.translate(side*(27+i*19),148-i*i*2.52);g.rotate(-side*i*.19);g.fillStyle=i%2?gold:ivory;
    g.beginPath();g.ellipse(0,0,6,14,-.66*side,0,PI*2);g.fill();g.restore()
   }
  }
  g.fillStyle=gold;star(g,0,-116,55,5);star(g,0,149,14,4);
  g.font='142px Berkshire';g.textAlign='center';g.fillStyle=ink;g.fillText('2027',0,68,356);
  g.fillStyle='#ffe298';g.fillText('2027',0,62,356);finish(g,w,h)
 })
}
// A printed strip turned back onto itself. Separate edge strips catch the light.
function ribbon(parent,knots,width,twist,tone){
 const curve=new T.CatmullRomCurve3(knots.map(p=>new T.Vector3(...p)));
 const pos=[],index=[],hues=[],colour=new T.Color(),N=54;
 const bands=[[-.5,'#a74a17'],[-.465,'#fff1a3'],[-.435,'#c97a26'],[-.403,'#ffe282'],[0,tone],[.39,'#f4a52a'],[.44,'#ffdd6a'],[.48,'#fff6ae'],[.5,'#bc661f']];
 for(let i=0;i<=N;i++){
  const u=i/N,p=curve.getPointAt(u),v=curve.getTangentAt(u);
  const side=new T.Vector3(...twist(u));
  side.addScaledVector(v,-v.dot(side)).normalize();
  const out=new T.Vector3().crossVectors(side,v);
  for(let j=0;j<bands.length;j++){
   const [f,hue]=bands[j],a=p.clone().addScaledVector(side,width*f).addScaledVector(out,.16*cos(PI*f));
   const id=pos.length/3;
   pos.push(a.x,a.y,a.z);colour.set(hue).multiplyScalar(.94+.13*cos(PI*4*u+.3));
   hues.push(colour.r,colour.g,colour.b);
   if(i&&j){const b=id-bands.length;index.push(b-1,b,id,id,id-1,b-1)}
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 g.setAttribute('color',new T.Float32BufferAttribute(hues,3));g.setIndex(index);g.computeVertexNormals();
 parent.add(new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.95,metalness:0,side:T.DoubleSide})))
}
function makeBox(){
 const root=group(),lid=group(root),bow=group(lid,0,5.55,1.8),plate=group(root,0,-6.1,12.05);
 const mat=(color,map=null)=>new T.MeshStandardMaterial({color,map,roughness:1});
 const inside=mat('#f7ad57'),foil=mat('#ffca57'),shine=mat('#fff1ac'),rust=mat('#b65c1e');
 const coat=mat('#fff6ed'),edge=mat('#fff9ed'),stamp=new T.MeshBasicMaterial({color:'#fff9ef'});
 const block=(parent,m,x,y,z,w,h,d)=>put(parent,new T.Mesh(new T.BoxGeometry(w,h,d),m),x,y,z);
 const disk=(parent,m,x,y,z,r)=>put(parent,new T.Mesh(new T.CircleGeometry(r,80),m),x,y,z);
 const prints=colours.map(p=>[printStock(p,'body'),printStock(p,'rim'),seal(p[3])]);
 function belt(p,x,y,z,h){
  block(p,rust,x,y,z,5.86,h,.17);block(p,foil,x,y,z+.11,5.58,h,.15);
  for(const s of [-1,1]){
   block(p,shine,x+s*2.59,y,z+.21,.14,h,.06);block(p,rust,x+s*2.3,y,z+.19,.07,h,.06)
  }
 }
 // Four rigid walls with an interior, a loose lid and a raised rim.
 for(let i=0;i<4;i++){
  const front=!(i%2),w=front?38:23,d=front?11.5:19;
  const wall=group(root),rim=group(lid);wall.rotation.y=rim.rotation.y=i*PI/2;
  block(wall,coat,0,-8,d,w,24,.32);
  block(wall,inside,0,-8,d-.23,w,23.97,.17);
  block(wall,shine,0,4,d,w+.28,.24,.63);
  block(wall,rust,0,-19.95,d,w+.32,.29,.52);
  belt(wall,0,-8,d+.21,23.96);
  block(rim,edge,0,2.5,d+.57,w+1.43,5.2,.44);
  for(const y of [.05,5.11])block(rim,foil,0,y,d+.56,w+1.57,.21,.62);
  belt(rim,0,2.56,d+.89,5.19)
 }
 block(root,inside,0,-19.8,0,37.9,.3,22.95);
 block(lid,edge,0,5.12,0,39.3,.41,24.28);block(lid,inside,0,4.88,0,39,.17,24);
 block(lid,foil,0,5.42,0,39.55,.18,5.78);block(lid,foil,0,5.52,0,5.79,.15,24.9);
 for(const s of [-1,1]){
  block(lid,shine,2.49*s,5.614,0,.17,.06,24.9);block(lid,shine,0,5.528,2.49*s,39.45,.05,.14);
  // Double loops and tails with independent creases.
  const path=pts=>pts.map(([x,y,z])=>[x*s,y,z]);
  ribbon(bow,path([[.8,1,-1],[5,6,-2],[10.3,9,-2.3],[13,8,-1.8],[13.8,5,-1],[10.7,2.1,0],[6,1.2,.6],[1,1.7,.6]]),4.9,u=>[s*.17,.4+.58*cos(u*5),1],gold);
  ribbon(bow,path([[1,2,.8],[4,5.7,1.7],[7.3,6.2,2.4],[8.6,4.2,2.7],[6.63,2.2,2.93],[1,.8,2.36]]),3.7,u=>[s*.16,.56*cos(u*5),1],'#ffda5d');
  ribbon(bow,path([[0,1,1],[4,.78,4],[7,.76,8],[9.4,.56,10.8],[10.7,-1.15,11.8],[10.35,-4.46,12.4],[12,-7.7,13.7]]),4.2,u=>[s,-.3,u<.5?-.26:.22],'#ffd04c')
 }
 const knot=block(bow,foil,0,2.1,2.17,4.26,4,4.71);knot.rotation.z=.05;
 for(let j=-2;j<=2;j++)block(bow,j%2?foil:shine,j*.86,2.09,4.553,.12,3.86,.07);
 // Sprigs slotted behind the star-shaped clasp at the centre of the bow.
 const leaf=new T.Shape();
 leaf.moveTo(0,.01);leaf.quadraticCurveTo(.56,1.23,1.63,1.12);leaf.lineTo(1.47,1.52);
 leaf.quadraticCurveTo(2.12,1.76,2.84,1.44);leaf.lineTo(2.81,1.87);leaf.lineTo(4.34,1.58);
 leaf.lineTo(3.61,.62);leaf.lineTo(3.42,.9);leaf.quadraticCurveTo(2.88,.14,1.95,.34);
 leaf.lineTo(1.94,.05);leaf.quadraticCurveTo(.76,-.27,0,.01);
 const foliage=new T.ExtrudeGeometry(leaf,{depth:.12,bevelEnabled:false});
 for(const side of [-1,1])for(let j=0;j<2;j++){
  const twig=put(bow,new T.Mesh(foliage,mat(j?'#126650':'#083f36')),0,2.3,4.7+.21*j);
  twig.scale.x=side;twig.rotation.z=side*(j*.72-.51);
  const line=block(twig,mat('#c6ba67'),2.12,.87,.127,3.5,.08,.03);line.rotation.z=.29
 }
 const clasp=new T.Shape();
 for(let i=0;i<10;i++){
  const a=PI*i/5,r=i%2?.97:2.16;clasp[i?'lineTo':'moveTo'](sin(a)*r,cos(a)*r)
 }
 put(bow,new T.Mesh(new T.ExtrudeGeometry(clasp,{depth:.34,bevelSize:.084,bevelThickness:.12,bevelSegments:1}),shine),0,2.1,5.12);
 for(const s of [-1,1])for(let j=0;j<3;j++){
  const x=s*(2.16+.68*cos(j*2.1)),y=1.48+.72*sin(j*2.1);
  disk(bow,mat(j?'#bf1636':'#e63345'),x,y,5.08+.05*j,.493);disk(bow,shine,x-.12,y+.19,5.28,.095)
 }
 disk(plate,mat(ink),0,-.28,.22,5.4);disk(plate,foil,0,0,.31,5.39);disk(plate,stamp,0,0,.38,5.26);
 return {root,lid,bow,plate,change(i){
  [coat.map,edge.map,stamp.map]=prints[i];
  coat.needsUpdate=edge.needsUpdate=stamp.needsUpdate=true
 }}
}
export const launchAt=1.52,openTime=2.69;
let scene,camera,renderer,model,light,stars,halo,contact,station;
const canvas=document.querySelector('#parcel'),stock=document.querySelector('#stock');
function sources(){
 scene=new T.Scene();camera=new T.OrthographicCamera(-50,50,37.5,-37.5,1,260);
 camera.position.z=140;
 renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
 renderer.setClearColor(0,0);
 scene.add(new T.HemisphereLight('#fff3df','#ffd2d9',1.64));
 put(scene,new T.DirectionalLight('#fff3d6',2.14),-44,54,52);
 put(scene,new T.DirectionalLight('#f6deff',1.16),42,23,12);
 light=put(scene,new T.PointLight('#ffb227',0,58),0,12,2);
 model=makeBox();model.root.scale.setScalar(1.14);scene.add(model.root);
 const flare=tex(256,256,g=>{
  const grad=g.createRadialGradient(128,128,0,128,128,126);
  grad.addColorStop(0,'white');grad.addColorStop(.25,'#ffffff9a');grad.addColorStop(.68,'#ffffff21');grad.addColorStop(1,'#ffffff00');
  g.fillStyle=grad;g.fillRect(0,0,256,256)
 });
 function glow(parent,x,y,z,w,h,color,opacity,normal=false){
  const m=put(parent,new T.Sprite(new T.SpriteMaterial({map:flare,color,opacity,transparent:true,depthWrite:false,blending:normal?T.NormalBlending:T.AdditiveBlending})),x,y,z);
  m.scale.set(w,h,1);return m
 }
 contact=glow(scene,0,-24,-30,79,14,'#090718',.9,true);
 halo=glow(model.root,0,8,4,68,42,'#ffad31',0);
 const rnd=createPrng(927),spark=new T.Shape();
 for(let j=0;j<8;j++){const r=j%2?.245:1,a=j*PI/4;spark[j?'lineTo':'moveTo'](sin(a)*r,cos(a)*r)}
 const starMesh=new T.ExtrudeGeometry(spark,{depth:.091,bevelEnabled:false});
 stars=Array.from({length:61},(_,i)=>{
  const a=rnd()*PI,h=14+rnd()*24,s=.26+.97*rnd();
  const m=put(scene,new T.Mesh(starMesh,new T.MeshBasicMaterial({color:[0xffe680,0xffae35,0xfff9db,0xffedab][i%4]})));
  if(i%3===0)glow(m,0,0,-.1,8,8,'#ffa133',.68);
  return {m,x:(rnd()-.5)*24,vx:cos(a)*(17+20*rnd()),vy:h+18*sin(a),delay:rnd()*.24,s,a}
 })
}
let unavailable=false;
export function warmGift(){
 if(unavailable)return false;
 try{
  if(!scene){sources();model.change(0);station=0;renderer.compile(scene,camera)}
  return !renderer.getContext().isContextLost()
 }catch(error){
  // In a constrained browser, the photograph controls must still work.
  unavailable=true;clearGift();console.warn('Gift renderer unavailable',error);return false
 }
}
export function showGift(i){
 if(!warmGift())return false;
 if(station!==i){station=i;model.change(i)}
 const w=Math.min(1504,Math.max(600,Math.round(stage.clientWidth*Math.min(2,devicePixelRatio)/4)*4));
 if(canvas.width!==w)renderer.setSize(w,w*.75,false);
 canvas.hidden=false;stock.style.visibility='hidden';drawGift(0);return true
}
export function clearGift(){
 canvas.hidden=true;stock.style.visibility='';stock.style.clipPath=''
}
export function drawGift(t){
 if(canvas.hidden)return;
 const {root,lid,bow,plate}=model;
 const land=ease(0,.51,t),lift=ease(1.06,1.47,t),flight=ease(1.27,2.02,t),drop=ease(1.84,2.58,t);
 const settle=Math.max(0,t-.435),bounce=2.84*Math.exp(-6.8*settle)*sin(16*settle);
 const pulse=ease(.83,1.18,t)*(1-lift);
 root.position.set(0,-78*(1-land)+bounce-58*drop,0);
 root.rotation.set(.255+.07*(1-land)+.055*drop,-.23+.49*(1-land)+.13*drop,.074*(1-land)+.032*pulse*sin(23*t));
 lid.position.set(-24*flight,2.42+7.4*lift+52*flight+58*drop+.61*pulse*sin(36*t),-5*flight);
 lid.rotation.set(-.14*lift-.41*flight,.4*flight,.115*lift+.52*flight+.034*pulse*sin(29*t));
 bow.rotation.z=.075*bounce-.09*lift;
 plate.rotation.z=-.08+.093*bounce;
 contact.material.opacity=.88*land*(1-drop);
 const power=ease(1.11,1.54,t)*(1-ease(1.62,2.22,t));
 light.intensity=260*power;halo.material.opacity=1.17*power;
 for(const {m,x,vx,vy,delay,s,a} of stars){
  const u=t-1.16-delay;
  m.visible=u>0&&u<1.28;
  if(!m.visible)continue;
  m.position.set(x+vx*u,3.4+vy*u-31*u*u,4+u*12);
  m.scale.setScalar(s*ease(0,.12,u)*(1-ease(.55,1.26,u))*(.83+.17*cos(23*u+a)));
  m.rotation.set(0,u*4+a,a+u*4.8)
 }
 renderer.render(scene,camera);
 if(t>=launchAt){
  // Project the near wall into the full-frame DOM, masking the bottom of the prints.
  const edge=x=>new T.Vector3(x,4.09,11.5).applyMatrix4(root.matrixWorld).project(camera);
  const a=edge(-19),b=edge(19),y=x=>(1-a.y-(x-a.x)*(b.y-a.y)/(b.x-a.x))*37.5;
  stock.style.clipPath='polygon(0 0,100% 0,100% '+y(1)+'cqw,0 '+y(-1)+'cqw)';
  stock.style.visibility='visible'
 }else stock.style.visibility='hidden'
}
