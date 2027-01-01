import {P2,stage} from './paper.js';
import {ease} from './route.js';
import {clearGift} from './gift.js';
import {event} from './sound.js';
export const $=s=>document.querySelector(s);
const mail=$('#mail'),stock=$('#stock'),viewer=$('#zoom'),large=$('#zoom img');
const images=new Map();
const paper=P2.paperSheet({size:512,seed:4751,color:'#fffdf5',fibres:.68,mottle:.024,grain:.044,tooth:.04});
stock.style.setProperty('--paper','url('+paper.toDataURL('image/jpeg',.92)+')');
// The photographs out of the presents are the owner's own, in full: the files in photos/, every point of them. They must
// never be shown made smaller or compressed. The light copy in photos/prints only keeps the place while the real one is
// still on its way over a slow line, and lies under it.
const whole=key=>'./photos/'+key+(key==='wanted'?'.png':'.jpg'),full=new Map();
function fetchWhole(key){
 if(!full.has(key)){const im=new Image();im.decoding='async';full.set(key,im);im.arrived=new Promise(r=>{im.onload=()=>r(true);im.onerror=()=>{full.delete(key);r(false)}});im.src=whole(key)}
 return full.get(key)
}
/** The photographs of the whole journey, one after the other, from the moment the train has left. */
export async function collect(keys){for(const key of keys)await fetchWhole(key).arrived}
export function prepare(key){
 if(!key)return;fetchWhole(key);if(images.has(key))return;
 const im=new Image();im.decoding='async';im.src='./photos/prints/'+key+'.webp';images.set(key,im)
}
const captions={campus:'A visitor on the snowy campus',wanted:'A squirrel on a wanted poster',ice:'Blue ice along the wooded riverbank',street:'Snowy street at blue hour',gables:'A tower and lit gables',balcony:'Christmas lights on a balcony',river:'A winter river and golden reeds'};
// Where each print comes to rest, in hundredths of the stage width, measured from its
// centre: x, y, turn, width. The set fills the picture down to the button.
const spreads={
 1:[[0,0,-1.5,48]],
 2:[[-23.1,.2,-4.2,43.6],[23.1,.2,4.2,43.6]],
 3:[[-22.9,11.6,1.3,50.5],[-22.4,-12.2,-1.6,50.5],[26,-.2,1.6,43.4]]
};
let prints=[],photo,origin;
export function present(keys){
 stock.replaceChildren();
 prints=keys.map((key,i)=>{
  const portrait=!['street','gables'].includes(key),rest=spreads[keys.length][i],w=rest[3];
  const h=(w-2)*(portrait?4/3:3/4)+2;              // one narrow white border, the same on all four sides
  const sheet=document.createElement('button'),img=document.createElement('img');
  sheet.className='print';sheet.style.width=w+'cqw';sheet.style.height=h+'cqw';sheet.disabled=true;
  prepare(key);img.src=images.get(key).src;img.alt=captions[key];img.draggable=false;
  img.onload=()=>sheet.removeAttribute('aria-label');
  img.onerror=()=>{images.delete(key);sheet.setAttribute('aria-label','Retry photograph')};
  sheet.onclick=()=>{
   if(!img.naturalWidth){prepare(key);img.src=images.get(key).src;return}
   if(magnified())return;
   photo=img;event('select',{key});openZoom()
  }
  sheet.append(img);stock.append(sheet);
  const real=document.createElement('img');real.alt='';real.decoding='async';real.draggable=false;real.dataset.key=key;
  fetchWhole(key).arrived.then(ok=>{if(!ok||!sheet.isConnected)return;real.onload=()=>{sheet.append(real);photo===img&&magnified()&&(large.src=real.src)};real.src=whole(key)});
  return {sheet,key,index:i,rest}
 });
 mail.hidden=false;stage.classList.add('reading');pose(0)
}
export function pose(q,closing=false){
 const f=ease(0,1,q);
 for(const {sheet,rest:[X,Y,turn,w],index} of prints){
  const u=closing?1:ease(index*.065,.62+index*.065,q);
  const fan=closing?1-f:ease(.23+index*.069,.86+index*.065,q);
  // Small enough to come out of the box, then up to full size as they fan apart.
  const start=15.6/w,grow=closing?1:start+(1-start)*ease(.1+index*.05,.94+index*.03,q);
  const dx=X*(closing?1:fan)+(closing?f*104:0);
  const dy=Y*(closing?1:fan)+21*(1-u)-4.8*Math.sin(u*Math.PI)+(closing?4*f:0);
  const angle=turn*(closing?1:fan)+(closing?11*f:-4*(1-u));
  sheet.style.transform='translate(-50%,-50%) translate3d('+dx+'cqw,'+dy+'cqw,'+(-21*(1-u))+'cqw) rotateZ('+angle+'deg) rotateX('+(1-u)*24+'deg) scale('+grow+')';
  sheet.disabled=q<1||closing
 }
 mail.style.opacity=closing?Math.min(1,(1-f)*5):1;$('#skip').hidden=q<.86||closing
}
export function hide(){
 origin=null;clearGift();mail.hidden=true;stage.classList.remove('reading');closeZoom()
}
mail.addEventListener('pointerdown',e=>{
 if(e.isPrimary&&e.button===0)origin=[e.clientX,e.clientY,e.pointerId]
});
addEventListener('pointercancel',()=>origin=null);
addEventListener('pointerup',e=>{
 if(!origin||origin[2]!==e.pointerId)return;
 const dx=e.clientX-origin[0],dy=e.clientY-origin[1];origin=null;
 if(!mail.hidden&&!magnified()&&dx>Math.max(32,stage.clientWidth*.09)&&dx>Math.abs(dy)*1.5)$('#skip').click()
});
let x=0,y=0,k=1,selection=0;
const pointers=new Map();
export const magnified=()=>!viewer.hidden;
function transform(){
 const W=viewer.clientWidth,H=viewer.clientHeight,ar=photo.naturalWidth/photo.naturalHeight;
 const w=Math.min(W,H*ar),h=w/ar;
 let X=Math.max(0,(w*k-W)/2),Y=Math.max(0,(h*k-H)/2);
 x=Math.min(X,Math.max(-X,x));y=Math.min(Y,Math.max(-Y,y));
 large.style.transform='translate('+x+'px,'+y+'px) scale('+k+')'
}
function reset(){x=y=0;k=1;transform()}
function zoomAt(f,a,b){
 const next=Math.min(14,Math.max(1,k*f)),X=a-viewer.clientWidth/2,Y=b-viewer.clientHeight/2;
 x=X+(x-X)*next/k;y=Y+(y-Y)*next/k;k=next;transform()
}
export function closeZoom(){
 if(!magnified())return;
 selection++;pointers.clear();viewer.hidden=true;large.removeAttribute('src');if(!mail.hidden)photo?.parentNode?.focus({preventScroll:true});event('zoom-close')
}
export function openZoom(){
 if(!photo||photo.parentNode.disabled||mail.hidden||$('#skip').hidden)return;
 const id=++selection,original=new Image();
 large.src=photo.src;large.alt=photo.alt;viewer.hidden=false;
 // The light print only stays for as long as the real photograph is on its way.
 original.onload=()=>{if(id===selection&&!viewer.hidden)large.src=original.src};
 original.src=whole(photo.src.match(/([a-z]+)\.webp/)[1]);
 $('#exit').focus({preventScroll:true});reset();event('zoom-open')
}

$('#exit').onclick=closeZoom;
addEventListener('resize',()=>{if(magnified())transform()});
viewer.addEventListener('wheel',e=>{e.preventDefault();zoomAt(Math.exp(-e.deltaY*.0023),e.clientX,e.clientY)},{passive:false});
viewer.ondblclick=e=>{if(!e.target.closest('button'))k===1?zoomAt(2.4,e.clientX,e.clientY):reset()};
viewer.onpointerdown=e=>{
 if(e.target.closest('button'))return;
 viewer.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY])
};
const pair=()=>{
 const [a,b=a]=pointers.values();return [(a[0]+b[0])*.5,(a[1]+b[1])*.5,Math.hypot(a[0]-b[0],a[1]-b[1])]
};
viewer.onpointermove=e=>{
 if(!pointers.has(e.pointerId))return;
 const [a,b,d]=pair();pointers.set(e.pointerId,[e.clientX,e.clientY]);const [A,B,D]=pair();
 if(d>2&&D>2)zoomAt(D/d,a,b);x+=A-a;y+=B-b;transform()
};
viewer.onpointercancel=viewer.onlostpointercapture=viewer.onpointerup=e=>pointers.delete(e.pointerId);
