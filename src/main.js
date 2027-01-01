import {roosts} from './roost.js';
import {visitors,files as onionFiles} from './onions/flight.js';
import {spell} from './spell.js';
import {wanted} from './poster.js';
import {load,breath,upload} from './plush.js';
import {neighbourhood} from './neighbourhood.js';
import {fetchPaper,warmGift,showGift,clearGift,drawGift,launchAt,openTime,liftAt,untieAt} from './gift.js';
import {city} from './city.js';
import {stage,render,look,warm,compile,early,query,resize,renderer,shine} from './paper.js';
import {position,speed,legs,visits,end,ease,waterMix,gaze} from './route.js';
import {lettering} from './pen.js';
import {train} from './express.js';
import {landscape,meadows,field} from './winter.js';
import {parade,lampLife} from './lamps.js';
import {hamlet} from './cottages.js';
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
import {dress} from './dress.js';
import lots from './landmarks/lots.js';
import {river} from './river.js';
import {finale} from './finale.js';
import * as audio from './sound.js';
import {$,present,prepare,collect,pose,hide,magnified,closeZoom} from './postcards.js';
import {reading} from './about.js';
const ink=$('#ink'),nav=$('nav'),time=$('#time'),again=$('#again'),banner=$('#banner'),stationName=$('#banner strong');
const inspect=query.has('export'),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const BEGUN=.1,STEPS=[.103,.154,.272,.355,.419,.45,.551,.617,.659,.71,.746,.773,.788,.829,.853,.874,.893,.918,.926,.943,.952,.954,.956,.959,.962,.965,.97,.975,.989,1];
let t=0,clock=0,state='opening',paused=false,leg=0,age=0,last=0,played=-1,done=false,drag=false,started=false;
let portal,magic,friends,flight,match,banner1,pen,engine,cross,span,sky,fire,hideTimer=0,braking=false,armed=false;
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
 // At the last station it stays in sight until everything has been shown, and goes for good a second before the replay button comes.
 if(state==='end'){clearTimeout(hideTimer);nav.hidden=age>=whole-.5;nav.classList.toggle('sleep',age>=whole-1);return}
 nav.hidden=false;nav.classList.remove('sleep');clearTimeout(hideTimer);
 hideTimer=setTimeout(()=>{if(!paused&&!drag&&!nav.matches(':focus-visible')&&!nav.querySelector(':focus-visible'))nav.classList.add('sleep')},2200)
}
function mode(next){state=next;age=0;audio.event(next,{leg,t,speed:speed(t)})}
function depart(first=false){
 mode('running');braking=false;if(!first)audio.steam();if(leg<3)visits[leg].photos.forEach(prepare)
}
// The replay button comes when the display is over, the words stand and all their lamps burn.
let whole=10, flyBy;
let pressed=-9999;
function begin(){
 if(started)return;
 if(!window.__ready){audio.unlock();return}            // touched while it is still loading: from now on the browser allows sound, so the whistle calls with the invitation
 started=true;stage.classList.add('running');stage.removeAttribute('tabindex');
 audio.unlock();audio.clearAudio();audio.music();audio.greeting();ink.style.transition='opacity .42s .56s';ink.style.opacity=0;ink.setAttribute('aria-hidden','true');
 last=performance.now();depart(true);controls();progress();wake();setTimeout(()=>{errands();collect(visits.flatMap(v=>v.photos))},1500)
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
// Behind the photographs of the first stop the train goes on to the gate of the campus (route.js). The picture behind the
// cards sinks into the dark for a moment and comes back there.
let gone=false;
const leap=()=>leg<2&&legs[leg+1].from!==legs[leg].to&&t===legs[leg].end;
function slip(after){
 if(!leap()||state!=='reading'&&state!=='collect')return;
 if(!gone){gone=true;stage.classList.add('away')}
 if(age>=after){t=legs[leg].end+.001;gone=false;draw(0,false);stage.classList.remove('away')}
}
function closeCard(){
 if(!['reading','unfold','gift'].includes(state)||magnified())return;
 if(state!=='reading'){clearGift();pose(1)}
 if(paused)setPause(false);
 mode('collect');audio.sheet(leg*5,false)
}
function finish(){
 mode('end');audio.stop();audio.stream(0);controls();progress();wake()
}
function setPause(v){
 if(!started||drag)return;paused=v;audio.suspend(paused||document.hidden);last=performance.now();
 controls();wake();audio.event(paused?'pause':'resume',{state,age,t})
}
function seek(q,resume=false){
 gone=false;stage.classList.remove('away'); audio.clearAudio();hide();banner.hidden=true;ink.hidden=true;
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
 }else if(state==='reading')slip(.42);
 else if(state==='collect'){
  const f=Math.min(1,age/.49);pose(f,true);slip(.2);
  if(f>=1){hide();leg++;depart()}
 }else if(state==='end'){
  if(age>=whole-1&&!nav.hidden)wake();
  if(age>=whole)again.hidden=false
 }
 bangs()
}
// The fireworks at the last station. The train stands still HALT seconds before its travelling time is over: in that very
// moment the first shell bursts (the owner: nobody is to wait), so the rockets go up while it is still rolling in.
const HALT=.6;let ahead=0,heard=-9;
const party=()=>state==='end'?age+ahead:t>end-ahead?t-end+ahead:-9;
function bangs(){const now=party();if(now>heard&&now-heard<.5)for(const s of fire.shells)if(s.at>heard&&s.at<=now)audio.spark(s);heard=now}
function scenery(dt,sound){
 breath.value=clock;
 render(t,clock,dt,v=>{engine(v,clock,t,state==='running');banner1(t,clock);flight(t,v,renderer.domElement.height);friends(v,t,clock);cross(t,clock,dt,sound);span(t,clock);goldbarSteam(clock,v);match(clock,v,t);lampLife(clock,v);portal(t,clock);const px=renderer.domElement.height;magic(t,clock,v,px);
  const finaleTime=party();
  shine(Math.max(sky(t,px),fire(finaleTime,px)));
  return flyBy(t,finaleTime-fire.words,px);
 },sound)
}
function draw(dt,foley=true){
 let sound=foley&&state==='running'?audio.rustle:null;
 scenery(dt,sound);
 if(state==='gift')drawGift(reduced?(age<liftAt(leg)?.6:launchAt(leg)-.09):age);
 if(state==='unfold'&&!reduced)drawGift(launchAt(leg)+age);
 if(sound)audio.flush(t);
 if(!started)pen(reduced?12:clock*2);
}
// What is only needed further on is fetched when the invitation is written, or a moment after the train has left:
// while the pen is moving the page does nothing else.
let calm=0,errands=()=>{errands=()=>{};fetchPaper();audio.fetchTapes()};
let lastRender=0,pre=0,quality=1;
function tick(){
 requestAnimationFrame(tick);
 const now=performance.now(),dt=Math.max(0,(now-last)/1000);last=now;
 if(!document.hidden&&!paused&&!drag)audio.keepMusic();
 if(document.hidden||paused||drag||magnified()||reading())return;
 if(++calm>20&&dt>0&&dt<.15&&state!=='reading')pre=pre*.96+dt*.04;
 if(pre>.026&&quality>.75&&!inspect){quality*=.84;pre=.015;resize(quality)}
 if(!started){
  if(now-pressed>700)audio.waiting();if(clock*2>pen.end+.4)errands();if(reduced&&lastRender>0)return;clock+=Math.min(dt,.05)
 }else update(state==='reading'?dt:Math.min(dt,.08));
 if((state==='reading'||state==='end'&&age>fire.last+90)&&now-lastRender<50)return;
 draw(Math.min(dt,.05));lastRender=now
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
stage.onpointermove=wake;stage.onpointerdown=()=>{if(!started){pressed=performance.now();if(window.__ready)audio.unlock()}wake()};stage.onfocusin=wake;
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
// The candy stick on the first picture. The page is busy between two steps and could not move anything by itself, so a few
// times a second at most it hands the browser a stretch of the way: as far as the work will have come in a while (STEPS: the
// share of the time that has passed at every rest(), measured) and how long that takes on this very device. Stripes and
// filling then run on without the page. Where the filling stands is reckoned here: a busy page cannot ask for it.
const fill=document.querySelector('#load i'),born=performance.now();let steps=0,way=null;
function loading(done=false){
 const n=Math.min(steps++,STEPS.length-1),now=performance.now();if(!fill||inspect||!done&&way&&now-way.at<240)return false;
 if(!way)way={at:now,from:Math.max(0,1+new DOMMatrixReadOnly(getComputedStyle(fill).transform).e/(fill.offsetWidth||1)),by:0,ms:1};
 const here=way.from+way.by*Math.min(1,(now-way.at)/way.ms),at=STEPS[n],pace=(now-born)/Math.max(.02,at-BEGUN);
 const goal=done?1:Math.max(here+.004,Math.min(.985,Math.max(STEPS[Math.min(n+1,STEPS.length-1)],at+.1))),ms=done?240:Math.max(200,Math.min(9000,(goal-Math.min(at,here))*pace));
 if(done)fill.parentNode.classList.add('full');
 way={at:now,from:here,by:goal-here,ms};
 fill.animate([{transform:`translateX(${(here-1)*100}%)`},{transform:`translateX(${(goal-1)*100}%)`}],{duration:ms,easing:done?'ease-out':'linear',fill:'forwards'});return true
}
/** Let the browser draw, listen and fetch for a moment between two steps of the building. When the candy stick has been given
 *  a new stretch, one picture has to go out, or the browser would not hear of it. */
const rest=()=>new Promise(r=>{const c=new MessageChannel(),go=()=>c.port2.postMessage(0);c.port1.onmessage=()=>r();if(!loading())return go();let once=()=>{once=()=>{};go()};requestAnimationFrame(()=>once());setTimeout(()=>once(),60)});
async function init(){
 const readyOnions=load(onionFiles);
 await Promise.all([document.fonts.load('126px Berkshire'),load(['./face.webp','./nap.webp'])]);
 await rest();pen=lettering(ink,inspect?2800:Math.min(2800,Math.ceil(ink.clientWidth*Math.min(3,devicePixelRatio||1))));engine=train();city();await rest();landscape();if(!inspect)early();await rest();stations();works();await rest();{const found=landmarks(),game=arena(found.rogers);// The crowd is loudest beside the arena and is left behind as the train goes out onto the bridge.
match=(clock,v,t)=>{game(clock,v,t);const d=v.far-found.rogers.x;audio.crowd(state==='running'?ease(-25,-6,d)*(1-ease(2,46,d)):0);for(const f of found.live||[])f(clock,v)}}await rest();span=crossing();cross=river();await rest();magic=quarters();finale();await rest();sky=overRiver();fire=newYear();neighbourhood();await rest();banner1=wanted();flight=spell(engine);friends=roosts();await rest();parade(field);hamlet(field);await rest();meadows(-46,30,52);grove(36,203,lots);await rest();
 for(const [a,b,sets,seed] of [
  [318,404,[[3,8,11,34,50],[8,4.6,7,9,34],[10,3,4.4,7,24],[8,2.6,3.6,-9,-20]],91],
  [446,503,[[3,9,13,16,40],[8,5,8,9,32],[12,3.2,4.8,7,26],[8,2.6,3.6,-9,-19]],92],
  [503,600,[[4,7,9.5,30,48],[10,4.4,6.4,10,34],[14,3,4.4,7.5,22],[10,2.6,3.6,-9,-20]],93],
  [600,664,[[4,9,13,18,44],[9,5,8,9,36],[14,3.2,4.8,7,26],[9,2.6,3.6,-9,-19]],94]])grove(a,b,lots,sets,seed);
 meadows(322,404,34,77);
 await rest();if(!query.has('nodress'))dress();
 portal=gate();banner1.clear();
 await readyOnions;flyBy=visitors();ahead=HALT+fire.shells[0].at;whole=Math.max(whole,fire.words+4.08)-ahead;
 stage.tabIndex=0;stage.setAttribute('aria-label','Happy New Year 2027!');controls();
 if(inspect){window.frame=frame;frame(0);window.captureFrame=(q,quality)=>{
  frame(q);const c=document.createElement('canvas'),src=renderer.domElement;
  c.width=src.width;c.height=src.height;const g=c.getContext('2d');g.drawImage(src,0,0);
  const W=Math.min(c.width,c.height*4/3);if(!started)g.drawImage(ink,c.width/2-W*.44,c.height/2-W*.375+W*.0825,W*.88,W*.88*ink.height/ink.width);
  return c.toDataURL('image/jpeg',quality||.95)
 }}else{
  await rest();await compile();upload(renderer);await rest();
  await warm(rest);t=0;draw(0,false);await rest();
  audio.cover();last=performance.now();requestAnimationFrame(tick)}
 loading(true);window.__ready=true;stage.classList.add('ready');
 setTimeout(()=>{document.body.style.backgroundImage='none';$('#load')?.remove()},900)
}
init().catch(e=>{window.__err=String(e);$('#load')?.remove();console.error(e)})
