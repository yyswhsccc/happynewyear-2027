import {P2,stage} from './paper.js';
import {ease} from './route.js';
import {event} from './sound.js';
export const $=s=>document.querySelector(s);
const mail=$('#mail'),stock=$('#stock'),photo=$('#stock img'),viewer=$('#zoom'),large=$('#zoom img');
const images=new Map();
const paper=P2.paperSheet({size:512,seed:4751,color:'#fffdf5',fibres:.68,mottle:.024,grain:.044,tooth:.04});
stock.style.backgroundImage='url('+paper.toDataURL('image/jpeg',.92)+')';
export function prepare(key){
 if(!key||images.has(key))return;
 const im=new Image();im.decoding='async';im.src='./photos/'+key+'.jpg';images.set(key,im)
}
export async function ready(key){
 if(!key)return;
 prepare(key);
 const im=images.get(key);try{await im.decode()}catch{if(!im.naturalWidth){images.delete(key);throw Error('Photograph unavailable')}}
}
export function present(key){
 const im=images.get(key),ratio=im?im.naturalWidth/im.naturalHeight:4/3;
 const h=Math.min(68.4,91.2/ratio);
 stock.style.width=(h*ratio)+'cqw';stock.style.height=h+'cqw';
 stock.classList.toggle('empty',!im);photo.hidden=!im;
 if(im){photo.src=im.src;photo.alt=({street:'Snowy street at blue hour',gables:'A tower and lit gables',balcony:'Christmas lights on a balcony',river:'A winter river and golden reeds'})[key]}
 else photo.removeAttribute('src');
 mail.hidden=false;stage.classList.add('reading');pose(0)
}
export function pose(q,closing=false){
 const f=ease(0,1,q),k=closing?f:1-f;
 const flutter=closing?0:Math.sin(q*3*Math.PI)*Math.sin(q*Math.PI)*3;
 stock.style.transform='translate3d('+(k*(closing?-7:5))+'cqw,'+(k*30)+'cqw,'+(-k*100)+'cqw) rotateZ('+(k*(closing?-12:8)+flutter)+'deg) rotateY('+(k*(closing?-67:74))+'deg) rotateX('+(k*64-flutter)+'deg) scale('+(1-.95*k)+')';
 mail.style.opacity=Math.min(1,(1-k)*8);$('#skip').hidden=q<1||closing
}
export function hide(){
 mail.hidden=true;stage.classList.remove('reading');closeZoom()
}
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
 pointers.clear();viewer.hidden=true;large.removeAttribute('src');event('zoom-close')
}
export function openZoom(){
 if(photo.hidden||mail.hidden||$('#skip').hidden)return;
 large.src=photo.src;large.alt=photo.alt;viewer.hidden=false;reset();event('zoom-open')
}
photo.onclick=openZoom;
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
