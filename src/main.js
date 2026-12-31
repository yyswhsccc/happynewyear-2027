import {roosts} from './roost.js';
import {carrier} from './carrier.js';
import {hearth} from './hearth.js';
import {load,breath,upload} from './plush.js';
import {neighbourhood} from './neighbourhood.js';
import {fetchPaper,warmGift,showGift,clearGift,drawGift,launchAt,openTime,liftAt,untieAt} from './gift.js';
import {city} from './city.js';
import {stage,render,look,rehearse,compile,query,resize,renderer,shine} from './paper.js';
import {position,speed,legs,visits,end,ease,waterMix,gaze} from './route.js';
import {lettering} from './pen.js';
import {train} from './express.js';
import {landscape,meadows,field} from './winter.js';
import {parade,lampLife} from './lamps.js';
import {hamlet} from './cottages.js';
import {coyote,howls,paws,regard} from './coyote.js';
import {gate} from './gate.js';
import {landmarks as stations,works} from './town.js';
import {landmarks} from './landmarks/landmarks.js';
import {crossing} from './crossing.js';
import {goldbarSteam} from './goldbar.js';
import {arena} from './arena.js';
import {quarters} from './magic/quarter.js';
import {overRiver} from './shows.js';
import {newYear} from './newyear.js';
import {grove} from './xmas.js';
import lots from './landmarks/lots.js';
import {river} from './river.js';
import {finale} from './finale.js';
import * as audio from './sound.js';
import {$,present,prepare,pose,hide,magnified,closeZoom} from './postcards.js';
const ink=$('#ink'),nav=$('nav'),time=$('#time'),again=$('#again'),banner=$('#banner'),stationName=$('#banner strong');
const inspect=query.has('export'),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
let t=0,clock=0,state='opening',paused=false,leg=0,age=0,last=0,played=-1,done=false,drag=false,started=false;
let portal,magic,wild,friends,flight,match,onRoof,pen,engine,cross,span,sky,fire,hideTimer=0,braking=false,armed=false;
const shapes={pause:'M8 5v14M16 5v14',play:'M7 4L20 12L7 20Z',mute:'M3 9v6h4l5 4V5L7 9H3 M16 9q3 3 0 6 M19 5q6 7 0 14',silent:'M3 9v6h4l5 4V5L7 9H3 M16 9l6 6m-6 0l6-6',replay:'M4 11A8 8 0 1 1 6 18M4 4v7h7',close:'M5 5l14 14M19 5L5 19',reset:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5M9 12h6'};
function icon(id,which,label){
 const el=$(id);el.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+shapes[which]+'"/></svg>';
 if(label)el.setAttribute('aria-label',label)
}
icon('#replay','replay');icon('#again','replay');icon('#exit','close');
function controls(){
 icon('#pause',paused?'play':'pause',paused?'Continue':'Pause');
 icon('#mute',audio.silent()?'silent':'mute',audio.silent()?'Enable sound':'Mute');
 again.hidden=state!=='end'||age<whole
}
addEventListener('journey',e=>{if(e.detail.kind==='audio')controls()});
const markers=visits.slice(0,3).map(({name},i)=>{
 let b=document.createElement('button');b.className='stop';b.disabled=true;b.style.left=legs[i].end/end*100+'%';
 b.title=name;b.setAttribute('aria-label',name);b.onclick=()=>{seek(legs[i].end,true);wake()};
 $('#scrub').append(b);return b
});
time.max=end;
function progress(){
 time.value=t;time.style.setProperty('--x',100*t/end+'%');
 markers.forEach((m,i)=>m.disabled=played<i)
}
function wake(){
 if(!started||inspect)return;
 if(state==='end'){nav.hidden=true;clearTimeout(hideTimer);return}      // at the end there is only the one button in the snow
 nav.hidden=false;nav.classList.remove('sleep');clearTimeout(hideTimer);
 hideTimer=setTimeout(()=>{if(!paused&&!drag&&!nav.matches(':focus-visible')&&!nav.querySelector(':focus-visible'))nav.classList.add('sleep')},2200)
}
function mode(next){state=next;age=0;audio.event(next,{leg,t,speed:speed(t)})}
function depart(first=false){
 mode('running');braking=false;if(!first)audio.steam();if(leg<3)visits[leg].photos.forEach(prepare)
}
// The replay button comes when the last picture is whole again, after the coyote has had its say.
const whole=howls.station+6;
let eager=false;
function begin(){
 if(started)return;
 if(!window.__ready){eager=true;return}                // tapped on the first picture: off it goes as soon as it can
 started=true;stage.classList.add('running');stage.removeAttribute('tabindex');
 audio.unlock();audio.clearAudio();audio.greeting();ink.style.transition='opacity .42s .56s';ink.style.opacity=0;ink.setAttribute('aria-hidden','true');
 last=performance.now();depart(true);controls();progress();wake()
}
function arriving(){
 played=Math.max(played,leg);
 const name=visits[leg].name;
 stationName.textContent=name;banner.classList.toggle('long',leg===1);banner.hidden=false;
 banner.style.opacity=0;audio.stop();mode('arrived');armed=false;done=false;progress();
 audio.stream(leg===1?.36:0);visits[leg].photos.forEach(prepare);warmGift()
}
function bannerMotion(){
 const enter=ease(.39,1.34,age),exit=ease(3.04,3.59,age),a=1-enter+exit;
 banner.style.setProperty('--tuck',(108*(1-ease(.97,1.68,age)+ease(3.04,3.46,age)))+'deg');
 banner.style.opacity=Math.min(1,enter*5)*(1-exit);
 banner.style.transform='perspective(80cqw) translateY('+(a*2)+'cqw) rotateX('+(a*63)+'deg)';
 banner.style.clipPath='inset(0 '+(a*49)+'% 0 '+(a*49)+'%)';
 stationName.style.transform='translateY('+((1-ease(.7,1.62,age))*-125+exit*115)+'%)';
}
function letter(){
 banner.hidden=true;present(visits[leg].photos);
 if(showGift(leg))mode('gift');
 else{mode('unfold');audio.sheet(leg*5,true)}
}
function closeCard(){
 if(!['reading','unfold','gift'].includes(state)||magnified())return;
 if(state!=='reading'){clearGift();pose(1)}
 if(paused)setPause(false);
 mode('collect');audio.sheet(leg*5,false)
}
function finish(){
 mode('end');audio.stop();audio.stream(0);controls();progress();nav.hidden=true;clearTimeout(hideTimer)
}
function setPause(v){
 if(!started||drag)return;paused=v;audio.suspend(paused||document.hidden);last=performance.now();
 controls();wake();audio.event(paused?'pause':'resume',{state,age,t})
}
function seek(q,resume=false){
 audio.clearAudio();hide();banner.hidden=true;ink.hidden=true;
 t=Math.max(0,Math.min(end,q));leg=legs.findIndex(s=>s.end>=t);if(leg<0)leg=3;
 if(resume&&paused)setPause(false);
 if(t===end){played=2;finish()}
 else if(leg<3&&Math.abs(legs[leg].end-t)<.001)arriving();
 else{played=Math.max(played,leg-1);mode('running');braking=legs[leg].end-t<1.7;if(leg<3)visits[leg].photos.forEach(prepare)}
 progress();controls();last=performance.now()
}
function replay(){audio.keepAlive(true);clock=0;played=-1;seek(0,true);audio.greeting();wake()}
function update(dt){
 age+=dt;clock+=dt;
 if(state==='running'){
  const run=legs[leg];t=Math.min(run.end,t+dt);
  if(t===run.end){if(leg===3)finish();else arriving()}
  else{
   for(const s of sky.shells)if(t>=s.at&&t-dt<s.at)audio.spark(s);
   if(t>=howls.bridge&&t-dt<howls.bridge)audio.howl();if(paws(t)>paws(t-dt))audio.paw();
   audio.service(t,run);if(!braking&&run.end-t<=1.67){braking=true;audio.brake()}
   if(leg===1||leg===2)audio.stream(waterMix(position(t)))
  }
  progress()
 }else if(state==='arrived'){
  bannerMotion();
  if(!armed&&age>=.37){armed=true;done=!audio.bell()}
  if(!done&&armed&&audio.bellFinished())done=true;
  // Normal path is the longest bell partial's onended event. An unavailable or stalled device cannot trap the trip.
  if(age>=3.5&&(done||audio.deviceStalled(age))){
   audio.stream(0);letter()
  }
 }else if(state==='gift'){
  if(age>=.48&&age-dt<.48)audio.land();
  for(const [at,cue] of [[leg===1?.74:9,audio.tug],[leg===1?1.0:9,audio.tug],[untieAt(leg),()=>audio.untie(leg)],[liftAt(leg),()=>audio.unbox(leg)]])if(age>=at&&age-dt<at)cue();
  if(age>=launchAt(leg)){if(reduced)clearGift();mode('unfold');audio.sheet(leg*5,true)}
 }else if(state==='unfold'){
  const f=reduced?1:Math.min(1,age/(openTime(leg)-launchAt(leg)));pose(f);
  if(f>=1){clearGift();mode('reading');nav.classList.add('sleep')}
 }else if(state==='collect'){
  const f=Math.min(1,age/.49);pose(f,true);
  if(f>=1){hide();leg++;depart()}
 }else if(state==='end'){
  for(const s of fire.shells)if(age+.06>=s.at&&age+.06-dt<s.at)audio.spark(s);
  if(age>=howls.station&&age-dt<howls.station)audio.howl();if(paws(end+age)>paws(end+age-dt))audio.paw();
  if(age>=whole)again.hidden=false
 }
}
function scenery(dt,sound){
 breath.value=clock;look.at=regard(t,state==='end'?age:0);
 render(t,clock,dt,v=>{engine(v,clock,t,state==='running');onRoof(t,clock,engine,v);flight(t,v);friends(v,t,clock);cross(t,clock,dt,sound);span(t,clock);goldbarSteam(clock,v);match(clock,v,t);lampLife(clock,v);wild(t,clock,state==='end'?age:0,v);portal(t,clock);const px=renderer.domElement.height;magic(t,clock,v,px);shine(Math.max(sky(t,px),fire(state==='end'?age+.06:-9,px)))},sound)
}
function draw(dt,foley=true){
 let sound=foley&&state==='running'?audio.rustle:null;
 scenery(dt,sound);
 if(state==='gift')drawGift(reduced?(age<liftAt(leg)?.6:launchAt(leg)-.09):age);
 if(state==='unfold'&&!reduced)drawGift(launchAt(leg)+age);
 if(sound)audio.flush(t);
 if(!started)pen(reduced?12:clock*2);
}
// Every part of the way is met once before it comes, unseen and one at a time between two frames
// while the train is waiting, so nothing stutters on the journey and nobody waits for it.
const ahead=[9,16,24,32,40,54,57,62,66,70,74,78,84,89,92,96,98,100,103,105,107,109,111,115,121,126,131,...[1.4,3.2,4.4,5.6,8].map(q=>end+q)];
let met=0,calm=0,unseen=false;
function meet(now){
 if(!ahead.length){calm++;return}
 if(state!=='opening'&&state!=='running'||now-met<(started?420:85))return;
 const q=ahead.shift(),was=[t,state,age];if(started&&q<t)return;
 t=Math.min(q,end);state=q>end?'end':'opening';age=Math.max(0,q-end);
 unseen=true;try{rehearse(()=>scenery(0,null))}finally{unseen=false;[t,state,age]=was;met=performance.now();calm=0}
}
let lastRender=0,pre=0,quality=1;
function tick(){
 requestAnimationFrame(tick);
 const now=performance.now(),dt=Math.max(0,(now-last)/1000);last=now;
 if(document.hidden||paused||drag||magnified())return;
 if(calm>3&&dt>0&&dt<.15&&state!=='reading')pre=pre*.96+dt*.04;
 if(pre>.026&&quality>.61&&!inspect){quality*=.84;pre=.015;resize(quality)}
 if(!started){
  audio.waiting();if(reduced&&lastRender>0)return;clock+=Math.min(dt,.05)
 }else update(state==='reading'?dt:Math.min(dt,.08));
 if((state==='reading'||state==='end'&&age>fire.last+90)&&now-lastRender<50)return;
 meet(now);draw(Math.min(dt,.05));lastRender=now
}
function scrub(){
 if(!drag){drag=true;audio.suspend(true);audio.clearAudio();hide();banner.hidden=true;again.hidden=true}
 t=Number(time.value);progress();draw(0,false);wake()
}
function drop(){
 if(!drag)return;
 drag=false;let q=t;
 for(let stop of legs.slice(0,3))if(Math.abs(q-stop.end)<.56)q=stop.end;
 if(!paused)audio.suspend(false);seek(q);wake()
}
time.oninput=scrub;time.onchange=drop;time.onpointercancel=drop;time.onpointerup=()=>requestAnimationFrame(drop);
$('#pause').onclick=()=>setPause(!paused);$('#mute').onclick=()=>{audio.toggleMute();controls();wake()};
$('#skip').onclick=closeCard;$('#again').onclick=$('#replay').onclick=replay;
stage.addEventListener('click',e=>{
 if(!started){begin();return}
 if(e.composedPath().some(n=>n===nav||n===$('#mail')||n instanceof HTMLButtonElement))return;
 if(paused){setPause(false);return}
 wake()
});
stage.onpointermove=wake;stage.onpointerdown=()=>{if(!started)audio.unlock();wake()};stage.onfocusin=wake;
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(magnified())closeZoom();else closeCard();return}
 if(['reading','gift','unfold'].includes(state)&&e.key==='ArrowRight'&&!magnified()&&e.target!==time){e.preventDefault();closeCard();return}
 if(e.target.closest('button,input'))return;
 if(e.code==='Space'||e.key==='Enter'){e.preventDefault();if(!started)begin();else if(!magnified())setPause(!paused)}
 if(!started||magnified())return;
 if(e.key.toLowerCase()==='m')$('#mute').click();
 if(e.key.toLowerCase()==='r')replay();
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){seek(t+(e.key==='ArrowLeft'?-4:4));wake()}
});
// Any touch or key is a chance to win the sound back after the system took it away.
for(const kind of ['pointerdown','keydown'])addEventListener(kind,()=>{if(started&&!paused&&!drag)audio.keepAlive(true)},true);
document.addEventListener('visibilitychange',()=>{last=performance.now();if(!paused&&!drag)audio.suspend(document.hidden)});
addEventListener('pagehide',()=>audio.suspend(true));
addEventListener('pageshow',()=>{last=performance.now();if(!paused)audio.suspend(false)});
function frame(q){
 if(!inspect)return;
 t=Math.max(0,Math.min(end,q));clock=q>0?q:Math.max(0,9+q);
 started=q>0;ink.hidden=started;state=t===end?'end':started?'running':'opening';age=Math.max(0,q-end);
 draw(1/60,false)
}
/** Let the browser draw, listen and fetch for a moment between two steps of the building. */
const rest=()=>new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>r();c.port2.postMessage(0)});
async function init(){
 await Promise.all([document.fonts.load('126px Berkshire'),load(['./love.webp','./face.webp','./nap.webp'])]);
 pen=lettering(ink);engine=train();city();await rest();landscape();await rest();stations();works();await rest();{const found=landmarks(),game=arena(found.rogers);// The crowd is loudest beside the arena, sinks to a murmur before the bridge, runs along with the train and stays till the dragon comes.
match=(clock,v,t)=>{game(clock,v,t);const d=v.far-found.rogers.x;if(!unseen)audio.crowd(state==='running'?ease(-25,-6,d)*(1-.62*ease(1,13,d))*(1-ease(gaze.to-1.6,gaze.to+1.4,t)):0);for(const f of found.live||[])f(clock,v)}}await rest();span=crossing();cross=river();await rest();magic=quarters();finale();await rest();sky=overRiver();fire=newYear();neighbourhood();await rest();onRoof=hearth();flight=carrier(engine.coach);friends=roosts();wild=coyote();await rest();parade(field);hamlet(field);await rest();meadows(-46,30,52);grove(36,203,lots);await rest();
 for(const [a,b,sets,seed] of [
  [318,404,[[3,8,11,34,50],[8,4.6,7,9,34],[10,3,4.4,7,24],[8,2.6,3.6,-9,-20]],91],
  [446,503,[[3,9,13,16,40],[8,5,8,9,32],[12,3.2,4.8,7,26],[8,2.6,3.6,-9,-19]],92],
  [503,600,[[4,7,9.5,30,48],[10,4.4,6.4,10,34],[14,3,4.4,7.5,22],[10,2.6,3.6,-9,-20]],93],
  [600,664,[[4,9,13,18,44],[9,5,8,9,36],[14,3.2,4.8,7,26],[9,2.6,3.6,-9,-19]],94]])grove(a,b,lots,sets,seed);
 meadows(322,404,34,77);
 portal=gate();
 stage.tabIndex=0;stage.setAttribute('aria-label','Happy New Year 2027!');controls();
 if(inspect){window.frame=frame;frame(0);window.captureFrame=(q,quality)=>{
  frame(q);const c=document.createElement('canvas'),src=renderer.domElement;
  c.width=src.width;c.height=src.height;const g=c.getContext('2d');g.drawImage(src,0,0);
  const W=Math.min(c.width,c.height*4/3);if(!started)g.drawImage(ink,c.width/2-W*.44,c.height/2-W*.375+W*.0825,W*.88,W*.88*ink.height/ink.width);
  return c.toDataURL('image/jpeg',quality||.95)
 }}else{
  await compile();t=0;draw(0,false);
  // The picture is there: now the sound, then the things that are only needed further on.
  await new Promise(r=>requestAnimationFrame(()=>setTimeout(r)));
  upload(renderer);audio.cover();fetchPaper();audio.fetchTapes();last=performance.now();requestAnimationFrame(tick)}
 window.__ready=true;stage.classList.add('ready');if(eager)begin();
 setTimeout(()=>{document.body.style.backgroundImage='none'},900)
}
init().catch(e=>{window.__err=String(e);console.error(e)})
