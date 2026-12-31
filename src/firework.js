// Fireworks. The physics is that of the fx-firework recipe (Open Design html-ppt fx pack,
// Apache-2.0, see credits.html): a rocket climbs against gravity, bursts at its height, and
// the sparks fly out, lose two hundredths of their speed every frame and sink. Worked out
// here in closed form on the graphics card, so a shell looks the same however one gets to
// its moment, and given depth, shapes and trails.
import {T,PI,put,overlay,veilUniforms,BEHIND,createPrng,small} from './paper.js';
const {sin,cos,sqrt,abs,floor,max,min,pow,exp}=Math;
const DRAG=1.212,FALL=.375;                          // .98 a frame at 60 fps; 90 to a top speed of 240
const hues={red:'#ff3b3b',rose:'#ff5fa2',gold:'#ffb020',amber:'#ff8a2a',green:'#3cf08a',mint:'#7dffd6',blue:'#4aa8ff',violet:'#a86bff',white:'#fff4dc',silver:'#d6e8ff'};
export const glare={spots:{value:Array.from({length:10},()=>new T.Vector4(0,0,0,0))},tint:{value:Array.from({length:10},()=>new T.Vector3())}};
// Every shape is a set of directions of unit size; the sparks keep the figure as they slow down.
const ball=(r,n)=>Array.from({length:n},(_,i)=>{const z=1-2*(i+.5)/n,a=i*2.39996,s=sqrt(1-z*z);return [s*cos(a),z,s*sin(a)]});
const flat=(f,n)=>Array.from({length:n},(_,i)=>{const [x,y]=f(i/n);return [x,y,0]});
/** Letters as sparks: a bold line of type sampled on a grid, half its width to a unit. */
function written(text){
 const c=document.createElement('canvas'),w=c.width=640,h=c.height=260,g=c.getContext('2d',{willReadFrequently:true});g.font='900 230px "Arial Rounded MT Bold","Arial Black",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';
 const k=Math.min(1,w*.98/g.measureText(text).width);g.translate(w/2,h*.54);g.scale(k,1);g.fillStyle='#fff';g.fillText(text,0,0);
 const d=g.getImageData(0,0,w,h).data,q=[],step=small?14:11.5;for(let y=step/2,row=0;y<h;y+=step*.87,row++)for(let x=(row%2?.5:0)*step;x<w;x+=step)if(d[(floor(y)*w+floor(x))*4+3]>140)q.push([(x-w/2)/(w/2),(h/2-y)/(w/2),0]);return q
}
const shapes={
 peony:(r,n)=>ball(r,n).map(v=>v.map(q=>q*(.86+r()*.14))),
 chrysanthemum:(r,n)=>ball(r,n),
 pistil:(r,n)=>ball(r,n).map((v,i)=>v.map(q=>q*(i%3?1:.42))),
 willow:(r,n)=>ball(r,n).map(v=>[v[0]*.82,v[1]*.6+.42,v[2]*.82]),
 palm:(r,n)=>Array.from({length:n},(_,i)=>{const a=floor(i/n*11)/11*2*PI,u=.35+.65*((i*11/n)%1);return [cos(a)*u*.95+(r()-.5)*.05,.5*u+.24+(r()-.5)*.05,sin(a)*u*.95]}),
 ring:(r,n)=>Array.from({length:n},(_,i)=>{if(i%4===0){const v=ball(r,n)[i];return v.map(q=>q*.42)}const a=i/n*2*PI*1.333;return [cos(a),.32*sin(a),.95*sin(a)]}),
 heart:(r,n)=>flat(u=>{const t=u*2*PI;return [16*pow(sin(t),3)/17,(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t)+2)/17]},n),
 star:(r,n)=>flat(u=>{const k=u*10,i=floor(k),q=k-i,p=j=>{const a=j*PI/5,s=j%2?.42:1;return [sin(a)*s,cos(a)*s]},[a,b]=p(i),[c,d]=p(i+1);return [a+(c-a)*q,b+(d-b)*q]},n),
 flower:(r,n)=>flat(u=>{const t=u*2*PI,s=u*3%1<.86?.44+.56*abs(cos(2.5*t)):.2;return [s*cos(t),s*sin(t)]},n),
 snowflake:(r,n)=>flat(u=>{const k=u*6,arm=floor(k),q=k-arm,a=arm*PI/3+PI/6;let x=q<.55?q/.55:q<.775?.62+(q-.55)*1.1:.62+(q-.775)*1.1,y=q<.55?0:(q<.775?(q-.55):-(q-.775))*1.3;return [x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)]},n),
 spiral:(r,n)=>flat(u=>{const a=u*2*PI*3.2;return [u*cos(a),u*sin(a)]},n),
 butterfly:(r,n)=>flat(u=>{const t=u*2*PI,s=(exp(sin(t))-2*cos(4*t)+pow(sin((2*t-PI)/24),5))/3.4;return [s*cos(t),s*sin(t)*1.05-.1]},n),
 crossette:(r,n)=>ball(r,14).flatMap(v=>Array.from({length:floor(n/14)},(_,j)=>{const w=ball(r,floor(n/14))[j];return v.map((q,i)=>q*.72+w[i]*.3)})),
 text:(r,n,s)=>written(s.text),
 waterfall:(r,n)=>Array.from({length:n},()=>[(r()-.5)*2,-.05-r()*.1,(r()-.5)*.04])
};
/**
 * shells: {at, x, y, z, kind, size, hue, mix, life}. at is the moment of the burst.
 * Returns run(t): t on the same clock.
 */
export function fireworks(shells,seed=2027,dot=1){
 const r=createPrng(seed),P=[],V=[],M=[],C=[],K=[],col=new T.Color(),grain=small?.6:1;
 const spark=(from,v,at,life,size,lag,fall,drag,c,twinkle)=>{P.push(...from);V.push(...v);M.push(at,life,size,lag);K.push(fall,drag,r()*6.28,twinkle);C.push(c.r,c.g,c.b)};
 for(const s of shells){
  const kind=s.kind||'peony',R=s.size||6,line=['heart','star','flower','snowflake','spiral','butterfly','ring','text'].includes(kind),n=floor((kind==='waterfall'?1500:line?170:230)*grain*(s.many||1)),dirs=shapes[kind](r,n,s);
  const tail=kind==='waterfall'?4:kind==='text'?2:s.giant?10:kind==='willow'||kind==='palm'?11:kind==='chrysanthemum'?9:line?5:6,gap=kind==='willow'||kind==='waterfall'?.055:.032,life=s.life||(kind==='willow'?3.5:kind==='waterfall'?4.4:line?2.5:2.2),drag=kind==='text'?3.6:line?1.9:DRAG,fall=kind==='text'?.012:line?.10:kind==='willow'?.24:FALL;
  const a=new T.Color(hues[s.hue]||s.hue||hues.gold),b=new T.Color(hues[s.mix]||s.mix||s.hue||hues.white),yaw=s.yaw||0,co=cos(yaw),si=sin(yaw);
  dirs.forEach((d,i)=>{
   const v=[(d[0]*co+d[2]*si)*R*drag,d[1]*R*drag,(d[2]*co-d[0]*si)*R*drag],o=[s.x,s.y,s.z];if(kind==='waterfall'){o[0]+=d[0]*R;v[0]=(r()-.5)*.7;v[1]=-.5-r()*.8;v[2]=(r()-.5)*.5}
   const late=kind==='waterfall'?r()*3.4:r()*.05,L=life*(.78+r()*.3);col.copy(i%3===0?b:a);
   // Glitter runs down from the written year.
   if(kind==='text')for(let j=0;j<3;j++){const w=.7+r()*4.4;spark([s.x+d[0]*R,s.y+d[1]*R-.012*R*w,s.z],[(r()-.5)*.8,-.4-r()*.8,(r()-.5)*.5],s.at+w,.7+r()*.9,.3,0,1.5,1.3,r()<.5?a:b,1)}
   for(let j=0;j<tail;j++){const f=pow(1-j/tail,1.55);spark(o,v,s.at+late+j*gap,L,(s.bright||1)*f*(j?.86:1.25),j,fall*R,drag,col,kind==='text'?2:kind==='waterfall'||i%5===0?1:.25)}
  });
  if(kind!=='waterfall'){ // the climb: a rocket and its sparks
   const h=s.climb||s.y+5,T0=s.giant?1.3:1.05,m=s.giant?96:24,dx=(r()-.5)*3;for(let j=0;j<m;j++){const u=j/(m-1),q=1-pow(1-u,1.8);spark([s.x-dx*(1-u),s.y-h*(1-q),s.z],[(r()-.5)*.5,-.6-r()*.7,(r()-.5)*.5],s.at-T0+T0*u,(s.giant?.5:.32)+r()*.25,(s.giant?1.1:.5)+.4*u,0,.8,1.2,j>m*.8?a:new T.Color('#ffca7a'),1)}
  }
 }
 const g=new T.BufferGeometry();for(const [k,v,n] of [['position',P,3],['speed',V,3],['when',M,4],['how',K,4],['tint',C,3]])g.setAttribute(k,new T.Float32BufferAttribute(v,n));
 const mat=new T.ShaderMaterial({uniforms:{t:{value:-9},px:{value:1},gain:{value:1.5},dot:{value:dot},...veilUniforms},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`attribute vec3 speed,tint;attribute vec4 when,how;uniform float t,px,dot;varying vec3 hue;varying float power;
  void main(){float a=t-when.x,k=how.y,e=(1.-exp(-k*max(a,0.)))/k;vec3 p=position+speed*e;p.y-=how.x/k*(max(a,0.)-e);
   float u=a/when.y,hold=step(1.5,how.w);power=a<0.||u>1.?0.:when.z*mix(pow(1.-u,1.1)*mix(.3,1.,smoothstep(0.,.3,a)),(1.-smoothstep(.8,1.,u))*smoothstep(0.,.35,a)*(.72+.5*pow(.5+.5*sin(t*(5.+4.*fract(how.z*3.7))+how.z*9.),4.)),hold);
   power*=mix(1.,.45+.55*step(.35,fract(sin(how.z*91.7+floor(t*17.))*437.5)),min(1.,how.w)*(1.-hold)*smoothstep(.35,.8,u));
   hue=mix(vec3(1.,.96,.88),tint*tint*1.15+tint*.12,smoothstep(0.,.07,u));vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=power>0.?projectionMatrix*v:vec4(2.,2.,2.,1.);
   gl_PointSize=clamp(dot*px*(.3+.26*when.z)*projectionMatrix[1][1]/(-v.z)*(.7+.6*power),2.4,px*.03);}`,
  fragmentShader:BEHIND+`varying vec3 hue;varying float power;uniform float gain;void main(){float d=length(gl_PointCoord-.5)*2.;float core=1.-smoothstep(.1,.42,d),halo=exp(-d*3.4)*(1.-smoothstep(.75,1.,d));
   vec3 c=(hue*(halo*1.5+core*4.2)+hue*hue*core)*power*gain;gl_FragColor=vec4(pow(1.-exp(-c),vec3(.62))*behind(),1.);}`});
 const m=put(overlay,new T.Points(g,mat));m.frustumCulled=false;m.renderOrder=7;m.visible=false;
 // One soft bloom of light in the air for each burst.
 const flash=shells.map(s=>{const f=put(overlay,new T.Sprite(new T.SpriteMaterial({map:halo(),color:hues[s.hue]||s.hue||'#ffd98a',transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending})),s.x,s.y,s.z-.5);f.renderOrder=6;f.visible=false;return f});
 const first=min(...shells.map(s=>s.at))-1.6,last=max(...shells.map(s=>s.at+(s.life||3.6)))+1;
 return Object.assign((t,height=1000)=>{
  m.visible=t>first&&t<last;if(!m.visible){if(flash.some(f=>f.visible))flash.forEach(f=>f.visible=false);return 0}
  mat.uniforms.t.value=t;mat.uniforms.px.value=height;let all=0,j=0;
  shells.forEach((s,i)=>{const a=t-s.at,p=a<0?0:exp(-a*1.5)*(1-exp(-a*40)),R=s.size||6,f=flash[i];f.visible=p>.01;if(f.visible){f.material.opacity=.5*p;f.scale.setScalar(R*(s.glow||1)*(1.6+2.2*(1-exp(-a*3))))}
   const w=a<0?0:exp(-a*.62)*(1-exp(-a*20));if(w>.03&&j<10){col.copy(f.material.color);glare.spots.value[j].set(s.x,s.y,s.z,w*R*.27);glare.tint.value[j].set(col.r,col.g,col.b);j++}all+=p*R*.1});
  for(;j<10;j++)glare.spots.value[j].w=0;
  return min(1.6,all)
 },{shells,first,last})
}
let soft;function halo(){if(soft)return soft;const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,255,255,.9)');q.addColorStop(.25,'rgba(255,255,255,.35)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128);soft=new T.CanvasTexture(c);return soft}
