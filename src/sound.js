import {PaperSound,hashSeed,createFlapCollector,noiseGen} from '../lib/paper-sound.js';
import {airborne,position,speed,passTimeForX,ease,bridge,rail,total,abscissa} from './route.js';
import {createPrng} from '../lib/lights.js';
export const event=(kind,data={})=>dispatchEvent(new CustomEvent('journey',{detail:{kind,at:performance.now(),...data}}));
const random=createPrng(2027);
const paper=new PaperSound({spacing:.48,spacingJitter:.087,maxVoices:4,falloff:13,volume:1.12});
const collector=createFlapCollector(ev=>{if(paper.flap(ev))event('fold',{size:ev.size})},{falloff:13});
let ctx,bus,noise,bed=[],sources=new Set(),generation=0,muted=false,blocked=false,stopAt=null;
let bellDone=null,seq=0,lastAudio=0,lastAdvance=0,held=false;
const pan=(i)=>Math.min(1,Math.max(-1,i));
function level(a,value,d=.034){
 a.cancelScheduledValues(ctx.currentTime);a.setTargetAtTime(value,ctx.currentTime,d)
}
function clean(node,tail){
 sources.add(node);node.onended=()=>{node.disconnect();sources.delete(node);tail?.()}
}
function volume(when,dur,gain,attack,where,panning=0){
 let v=ctx.createGain(),p=ctx.createStereoPanner();p.pan.value=pan(panning);
 v.gain.setValueAtTime(0,when);v.gain.linearRampToValueAtTime(gain,when+attack);v.gain.exponentialRampToValueAtTime(.000012,when+dur);
 v.connect(p);p.connect(where);return v
}
function air(t,duration,gain,from,to,Q=.72,attack=.009,p=0,loop=false){
 const src=ctx.createBufferSource(),f=ctx.createBiquadFilter();src.buffer=noise;src.loop=true;
 f.type='bandpass';f.frequency.setValueAtTime(from,t);f.frequency.exponentialRampToValueAtTime(to,t+duration);f.Q.value=Q;
 const v=loop?ctx.createGain():volume(t,duration,gain,attack,bus,p);
 if(loop){v.gain.value=0;v.connect(bus)}
 src.connect(f);f.connect(v);clean(src);src.start(t,random()*2.3);if(!loop)src.stop(t+duration+.01);
 return {src,v,f}
}
function partial(t,hz,dur,amp,p=0,tail,fall=1){
 const o=ctx.createOscillator(),g=volume(t,dur,amp,.003,bus,p);
 o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(hz*fall,t+dur);
 o.connect(g);clean(o,tail);o.start(t);o.stop(t+dur)
}
function mixer(){
 bus=ctx.createGain();bus.connect(paper.chain.bus);
 bed=[air(ctx.currentTime,1,0,73,87,.92,.01,0,true),air(ctx.currentTime,1,0,296,320,.72,.01,0,true),air(ctx.currentTime,1,0,1330,880,.61,.01,0,true)]
}
export function unlock(){
 try{
  if(!ctx){
   ctx=paper.unlock();noise=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate);
   const n=noise.getChannelData(0),rnd=createPrng(72955);
   for(let i=0;i<n.length;i++)n[i]=rnd()*2-1;
   mixer();ctx.addEventListener('statechange',()=>{blocked=!held&&ctx.state!=='running';event('audio',{state:ctx.state})});
  }
  const actual=ctx.resume();actual.then(()=>{blocked=!held&&ctx.state!=='running';event('audio',{state:ctx.state})}).catch(()=>{blocked=true;event('audio',{state:'blocked'})});
  paper.setMuted(muted);
 }catch{blocked=true;event('audio',{state:'unavailable'})}
}
export function silent(){return muted||blocked||!ctx}
export function toggleMute(){
 if(blocked&&!muted&&!held)unlock();else muted=!muted;
 paper.setMuted(muted);return muted
}
export function suspend(yes){
 if(!ctx)return;
 held=yes;clearTimeout(stopAt);if(yes){level(paper.chain.master.gain,0,.006);stopAt=setTimeout(()=>{if(held)ctx.suspend().catch(()=>{})},32)}
 else{unlock()}
}
export function clearAudio(){
 generation++;bellDone=null;collector.reset();seq=0;paper.keys.clear();paper.next=0;paper.lastSt=null;
 if(!ctx)return;
 const old=bus,prior=sources;sources=new Set();level(old.gain,0,.005);
 for(let s of prior){try{s.stop(ctx.currentTime+.035)}catch{}}
 for(const v of paper.voices){try{v.source?.stop(ctx.currentTime+.022)}catch{}}
 paper.voices=[];mixer()
}
export function steam(stop=false){
 if(!ctx)return;
 const t=ctx.currentTime+.006,k=stop?.5:1;
 const puff=air(t,1.42*k,.284,2860,370,.61,.074,.315);
 puff.v.gain.cancelScheduledValues(t+.085);puff.v.gain.setValueAtTime(.27*k,t+.085);
 puff.v.gain.linearRampToValueAtTime(.169*k,t+.48*k);puff.v.gain.exponentialRampToValueAtTime(.0001,t+1.51*k);
 air(t+.036,1.43*k,.43*k,590,155,.64,.126,-.15);
 for(let i=0;i<5;i++)air(t+i*.075,.477*k,.043*k,2354-i*162,630,.52,.034,.18);
 partial(t,123,.241,.042,.22,null,.531)
}
let whistled=false;
export function cover(){
 if(document.hidden)return;
 unlock();
 if(ctx?.state==='running')greeting();
 else ctx?.addEventListener('statechange',()=>{if(ctx.state==='running'&&!held&&!document.hidden)greeting()})
}
export function greeting(){
 if(!ctx||whistled)return;
 whistled=true;steam();
 const t=ctx.currentTime+.084;
 // Steam whistle. Slightly detuned chambers breathe together as pressure drops.
 for(const [hz,level] of [[374,.063],[381,.036],[556,.046],[752,.022],[1118,.008]]){
  const tone=ctx.createOscillator(),amp=ctx.createGain(),bend=tone.frequency;
  bend.setValueAtTime(hz*.83,t);bend.exponentialRampToValueAtTime(hz,t+.108);
  bend.linearRampToValueAtTime(hz*1.008,t+.47);bend.exponentialRampToValueAtTime(hz*.82,t+.93);
  amp.gain.setValueAtTime(0,t);amp.gain.linearRampToValueAtTime(level,t+.13);
  amp.gain.linearRampToValueAtTime(level*.77,t+.53);amp.gain.exponentialRampToValueAtTime(.0001,t+.98);
  tone.connect(amp);amp.connect(bus);clean(tone);tone.start(t);tone.stop(t+1)
 }
 air(t,.96,.154,1790,800,3,.11,.2);event('whistle')
}
export function spark(i){
 if(!ctx)return;
 const t=ctx.currentTime+.006,p=i%2?.47:-.47;
 air(t,.96,.22,430,80,.7,.009,p);air(t,.44,.15,2700,800,.73,.01,p);
 for(let j=0;j<13;j++)air(t+.1+random()*.79,.117,.051,4400,890,1,.003,p+random()*.27)
}
function roll(v){
 if(!ctx)return;
 const u=Math.min(1,v/3.82);
 for(let i=0;i<3;i++){
  level(bed[i].v.gain,[.487,.108,.027][i]*u,.08);
  bed[i].f.frequency.setTargetAtTime([49+51*u,133+u*267,420+u*654][i],ctx.currentTime,.079)
 }
}
function chuff(t,v,j){
 const k=(.27+Math.min(.76,v/5))*random.range(.81,1.11),p=.134+random()*.12;
 air(t,.448-.034*v,.37*k,625+v*76,181,.86,.009,p);
 air(t+.015,.174,.099*k,1600+random()*174,663,.54,.027,p);
 partial(t+.002,117+random()*11,.139,.049*k,p,null,.51);
 air(t+.08,.101,.111*k,1234,940,1.56,.003,-p);
 partial(t+.084,416+random()*18,.076,.012*k,-p)
}
function clack(t,v,bridge){
 for(let k=0;k<2;k++){
  let when=t+k*.089,vol=(.51+v*.13)*(k?.6:1)*random.range(.86,1.13);
  air(when,.088,.31*vol,446,243,.86,.002,-.2);
  air(when+.004,.063,.083*vol,2804,938,.8,.002,.2);
  partial(when,142+random()*16,.104,.077*vol,.07,null,.68);
  if(bridge){partial(when,257,.64,.033*vol,-.32);partial(when,657,.483,.011*vol,.4);air(when+.037,.33,.114*vol,312,240,2.2)}
 }
}
// Events are indexed by rail distance. Only schedule future contacts in the current 100 ms horizon.
const cues=[];
for(let s=.11;s<total;s+=.62*Math.PI/2)cues.push([passTimeForX(abscissa(s)),'chuff']);
for(let s=.44;s<total;s+=2.416)cues.push([passTimeForX(abscissa(s)),'joint']);
for(const pair of [[9.55,'stir'],[10.89,'yawn'],[12.03,'fire'],[12.81,'embers'],[13.46,'flutter'],[15.3,'perch']])cues.push(pair);
for(let j=0;j<18;j++)cues.push([58.17+1.24*j,'wing']);
cues.push([60.98,'grip'],[61.66,'embers'],[78.54,'touch'],[79.36,'perch']);
function magical(t,kind){
 if(kind==='wing'){
  air(t,.52,.17,510,133,.56,.12,-.24);air(t+.11,.49,.09,1320,313,.48,.1,.31)
 }else if(kind==='grip'||kind==='touch'){
  const b=kind==='touch';partial(t,b?122:265,.31,.072,.05,null,.46);
  air(t,.24,.17,890,170);air(t+.08,b?.73:.26,.13,1550,525,.73,.034,.22)
 }else if(kind==='stir'||kind==='yawn'){
  const loud=kind==='yawn';
  air(t,loud?1.23:.56,.16,268,loud?924:495,2,.21,.23);
  if(loud){partial(t+.1,186,.95,.031,.24,null,1.83);partial(t+.34,286,.81,.014,.25,null,.69)}
 }else if(kind==='fire'){
  air(t,1.32,.5,256,1469,.72,.19,.22);air(t+.21,1.12,.22,2700,1000,.94,.17,.4);
  for(let j=0;j<14;j++)air(t+.073*j,.15,.06,1456+j*74,808,1,.005,.36)
 }else if(kind==='embers'||kind==='perch'){
  const n=kind==='embers'?14:3;
  for(let j=0;j<n;j++)partial(t+.047*j,1177+random()*1850,.42,.009,random()-.51,null,1.17)
 }else if(kind==='flutter'){
  for(let j=0;j<15;j++)air(t+.077*j,.106,.04,1544,694,.89,.018,.5-j*.061)
 }
 event('effect',{effect:kind,atAudio:t})
}
cues.sort((a,b)=>a[0]-b[0]);
export function service(t,leg){
 if(!ctx)return;
 const v=speed(t);roll(v*(1-airborne(t)));
 const ts=ctx.getOutputTimestamp?.(),now=ctx.currentTime;
 const mapped=ts?.performanceTime?ts.contextTime+(performance.now()-ts.performanceTime)/1000:now;
 while(seq<cues.length&&cues[seq][0]<=Math.min(t+.105,leg.end)){
  const [s,type]=cues[seq++];if(s<t-.022||s<leg.start)continue;
  const at=Math.max(now+.002,Math.min(now+.115,mapped+s-t)),x=position(s);
  if((type==='chuff'||type==='joint')&&airborne(s)>.06)continue;
  if(type!=='chuff'&&type!=='joint')magical(at,type);else if(type==='chuff')chuff(at,speed(s),seq);else clack(at,speed(s),x>bridge-1&&x<bridge+33)
 }
}
export function brake(){
 if(!ctx)return;
 let t=ctx.currentTime;air(t,1.524,.111,1168,458,1.18,.32);air(t+.25,1.064,.113,425,111,2.27,.2);
 partial(t+.153,867,1.172,.007,-.062,null,.48)
}
export function stop(){roll(0);steam(true)}
export function rustle(o){
 if(!ctx||ctx.state!=='running')return;
 const dist=Math.hypot(o.z-rail(o.x).z,6),thick=['bridge','town','arch','civic','tank'].includes(o.kind);
 collector.add({key:o.kind+o.x,size:thick?.93:Math.min(.74,o.f.size*1.19),up:true,pan:.52,distance:dist*o.pace*.57,seed:hashSeed(o.kind,o.x)})
}
export function flush(t){collector.flush(t)}
export function sheet(i,up,size=.95){
 if(!ctx)return;paper.flap({key:'sheet'+i,size,up,distance:0,seed:hashSeed('card',i)})
}
export const bellLength=2.91;
export function deviceStalled(age){
 if(!ctx||ctx.state!=='running'||age>4.18)return true;
 if(ctx.currentTime>lastAudio){lastAudio=ctx.currentTime;lastAdvance=age}
 return age>3.33&&age-lastAdvance>.67
}
export function bell(){
 bellDone=null;lastAdvance=0;
 if(!ctx||ctx.state!=='running')return false;
 const id=generation;let start=ctx.currentTime+.016;
 const spectra=[[.499,.042,1.26],[1,.109,2.27],[1.004,.031,1.89],[1.492,.026,1.41],[2.014,.058,1.62],[2.628,.036,1.03],[2.634,.019,1.17],[3.846,.025,.893],[5.297,.017,.429],[6.707,.014,.187],[7.02,.006,.158]];
 const ring=(t,k)=>{
  const note=741.6+(k?1.7:0);
  air(t,.042,.086,2731,804,.71,.001);
  for(let [ratio,amp,dur] of spectra){
   const last=k&&ratio===1;
   partial(t,note*ratio,dur,amp*(k?.89:1),k?.087:-.094,last?()=>{
    if(generation===id){bellDone=ctx.currentTime;event('bell-ended',{audio:bellDone})}
   }:null)
  }
 };
 ring(start,0);ring(start+.64,1);event('bell-scheduled',{start,second:start+.64,finish:start+2.91});
 return true
}
export function bellFinished(){return bellDone!==null&&ctx.currentTime-bellDone>=.064}
export function monitoring(){return ctx&&{ctx,master:paper.chain.master}}
let flow;
export function stream(strength){
 if(!ctx)return;
 if(!flow||flow.owner!==bus)flow={...air(ctx.currentTime,1,0,1120,1400,.477,.04,0,true),owner:bus};
 level(flow.v.gain,.091*strength,.16)
}
// Soft cardboard contact and a short release of air under the lid.
export function land(){
 if(!ctx||ctx.state!=='running')return;
 const t=ctx.currentTime+.005;
 air(t,.19,.28,350,87,.73,.006);air(t+.012,.116,.053,2180,498,.95,.005);
 partial(t,143,.186,.048,0,null,.48);event('parcel-land')
}
export function unbox(leg){
 if(!ctx||ctx.state!=='running')return;
 const t=ctx.currentTime+.006;
 paper.flap({key:'lid'+leg,size:1.14,up:true,distance:0,seed:hashSeed('lid',leg)});
 air(t,.52,.139,610,1970,.57,.089);
 for(let j=0;j<8;j++)air(t+.14+j*.047,.17,.031,3250-j*160,770,.85,.006,Math.sin(j)*.41);
 event('parcel-open')
}
