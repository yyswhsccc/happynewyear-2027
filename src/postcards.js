import {P2,stage} from './paper.js';
import {ease} from './route.js';
import {event} from './sound.js';
export const $=s=>document.querySelector(s);
const mail=$('#mail'),stock=$('#stock'),viewer=$('#zoom'),large=$('#zoom img');
const images=new Map();
const paper=P2.paperSheet({size:512,seed:4751,color:'#fffdf5',fibres:.68,mottle:.024,grain:.044,tooth:.04});
stock.style.setProperty('--paper','url('+paper.toDataURL('image/jpeg',.92)+')');
export function prepare(key){
 if(!key||images.has(key))return;
 const im=new Image();im.decoding='async';im.src='./photos/'+key+'.jpg';images.set(key,im)
}
const captions={street:'Snowy street at blue hour',gables:'A tower and lit gables',balcony:'Christmas lights on a balcony',river:'A winter river and golden reeds'};
let prints=[],photo,origin;
export function present(keys){
 stock.replaceChildren();
 prints=keys.map((key,i)=>{
  const single=keys.length===1,portrait=key==='river'||key==='balcony';
  const w=single?(portrait?30:51):(portrait?25.6:38.6);
  const h=(w-2)*(portrait?4/3:3/4)+3.6;
  const sheet=document.createElement('button'),img=key?document.createElement('img'):document.createElement('span');
  sheet.className='print';sheet.style.width=w+'cqw';sheet.style.height=h+'cqw';sheet.disabled=true;
  if(key){
   prepare(key);img.src=images.get(key).src;img.alt=captions[key];img.draggable=false;
   img.onerror=()=>{images.delete(key);sheet.setAttribute('aria-label','Retry photograph');sheet.onclick=()=>{prepare(key);img.src=images.get(key).src;sheet.onclick=select}};
   function select(){if(!img.naturalWidth||magnified())return;photo=img;event('select',{key});openZoom()}
   sheet.onclick=select
  }else{
   img.className='blank';sheet.setAttribute('aria-label','Blank postcard')
  }
  sheet.append(img);stock.append(sheet);
  return {sheet,key,index:i,offset:i-(keys.length-1)*.5}
 });
 mail.hidden=false;stage.classList.add('reading');pose(0)
}
export function pose(q,closing=false){
 const f=ease(0,1,q),k=closing?f:1-f;
 for(const {sheet,key,offset:i,index} of prints){
  const fan=closing?1-f:ease(index*.095,.81+index*.09,q);
  const lift=closing?f:1-ease(0,.71,q);
  const dx=(prints.length>1?-1.1:0)+i*18.7*fan+lift*(closing?50:-3);
  const dy=(prints.length>1?Math.abs(i)*4.3-1.1:0)*fan+lift*(closing?4:22);
  const angle=(prints.length>1?i*14.5:-3)*fan+lift*(closing?15:-8);
  sheet.style.transform='translate(-50%,-50%) translate3d('+dx+'cqw,'+dy+'cqw,'+(-lift*40)+'cqw) rotateZ('+angle+'deg) rotateX('+lift*55+'deg) scale('+(1-lift*.48)+')';
  sheet.disabled=!key||q<1||closing
 }
 mail.style.opacity=Math.min(1,(1-k)*5);$('#skip').hidden=q<.65||closing
}
export function hide(){
 origin=null;mail.hidden=true;stage.classList.remove('reading');closeZoom()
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
let x=0,y=0,k=1;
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
 pointers.clear();viewer.hidden=true;large.removeAttribute('src');if(!mail.hidden)photo?.parentNode?.focus({preventScroll:true});event('zoom-close')
}
export function openZoom(){
 if(!photo||photo.parentNode.disabled||mail.hidden||$('#skip').hidden)return;
 large.src=photo.src;large.alt=photo.alt;viewer.hidden=false;$('#exit').focus({preventScroll:true});reset();event('zoom-open')
}

$('#reset').onclick=reset;$('#exit').onclick=closeZoom;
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
