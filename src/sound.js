import {PaperSound,hashSeed,createFlapCollector,noiseGen} from '../lib/paper-sound.js';
import {airborne,flight,position,speed,passTimeForX,ease,rail,total,abscissa,distance,riding,ride,timeAt,legs,passed} from './route.js';
import {unroll} from './poster.js';
import {createPrng} from '../lib/lights.js';
export const event=(kind,data={})=>dispatchEvent(new CustomEvent('journey',{detail:{kind,at:performance.now(),...data}}));
const random=createPrng(2027),{sin}=Math;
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
 bed=[air(ctx.currentTime,1,0,73,87,.92,.01,0,true),air(ctx.currentTime,1,0,296,320,.72,.01,0,true),air(ctx.currentTime,1,0,1330,880,.61,.01,0,true),air(ctx.currentTime,1,0,700,900,.5,.01,0,true)]
}
function build(){
 ctx=paper.unlock();noise=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate);
 const mine=ctx,n=noise.getChannelData(0),rnd=createPrng(72955);
 for(let i=0;i<n.length;i++)n[i]=rnd()*2-1;
 mixer();thread();ctx.addEventListener('statechange',()=>{if(ctx!==mine)return;blocked=!held&&ctx.state!=='running';event('audio',{state:ctx.state})})
}
// A closed context, or one whose clock stands still although it says it runs (headphones
// unplugged, the computer woken up), cannot be resumed. Begin again with a new one.
function rebuild(){
 const old=ctx;sources=new Set();bed=[];paper.voices=[];paper.ctx=null;paper.next=0;paper.lastSt=null;ctx=null;beat=null;
 try{if(old&&old.state!=='closed')old.close().catch(()=>{})}catch{}
 build()
}
// The music: the owner's own file, going round and round until the card is closed. A player set to repeat stops for a moment
// at the join, so the rounds are laid end to end here, on the clock of the sound itself: nine pieces of sixteen seconds
// (sounds/music/), each unpacked only while the one before it plays, for all of it unpacked would take a phone fifty
// megabytes. The last piece rings out under the beginning of the next round, which comes in on the beat after the last
// stroke (ROUND). It lies under everything else and steps back for whatever speaks: dip().
const LOUD=.27,ROUND=142.93,PIECE=16,PIECES=9,RING=17.24,LEAD=.1,JOIN=.01;let song=null,playing=false,place=0;
const packed=[],parcel=i=>packed[i]??=fetch(new URL('../sounds/music/'+i+'.m4a',import.meta.url)).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}).catch(e=>{packed[i]=null;throw e});
/** Lets the browser fetch the beginning while the invitation is being written. */
export const tuneUp=()=>{parcel(0).then(()=>parcel(1)).catch(()=>{})};
/** Where in the round it is. */
function spot(s){const t=s.ctx.currentTime,m=s.laid.filter(m=>m.at<=t).pop();return m?Math.min(ROUND-.1,m.i*PIECE+t-m.at):place}
function drop(s){for(const n of s.live){n.onended=null;try{n.stop()}catch{}n.disconnect()}s.live.clear()}
function tune(){
 if(!playing||!ctx||held||document.hidden)return;
 if(song&&song.ctx!==ctx){place=spot(song);drop(song);song=null}                       // a new context after the old one was lost: on from the same place
 if(!song){
  const swell=ctx.createGain(),room=ctx.createGain(),i=Math.min(PIECES-1,Math.floor(place/PIECE));swell.gain.value=0;swell.connect(room);room.connect(paper.chain.master);
  song={ctx,swell,room,low:1,i,skip:place-i*PIECE,at:0,busy:false,live:new Set(),laid:[]}
 }
 supply(song)
}
/** Keeps the piece after the one that plays ready and in its place. */
async function supply(s){
 if(s.busy||s!==song||s.ctx!==ctx||s.at-ctx.currentTime>PIECE+4)return;
 s.busy=true;let sound=null;try{sound=await ctx.decodeAudioData((await parcel(s.i)).slice(0))}catch{}
 s.busy=false;if(s!==song||s.ctx!==ctx)return;
 if(sound)lay(s,sound);setTimeout(()=>supply(s),sound?0:1500)
}
function lay(s,sound){
 // Neighbours hold the same music for a moment on either side of a join: one goes down exactly as the other comes up.
 const {i,skip}=s,now=ctx.currentTime,last=i===PIECES-1,t=s.at>now+.03?s.at:Math.ceil((now+.06)*100)/100,long=(last?RING:PIECE)-skip,src=ctx.createBufferSource(),g=ctx.createGain();
 if(!s.laid.length)level(s.swell.gain,LOUD,.35);
 g.gain.setValueAtTime(0,t-JOIN);g.gain.linearRampToValueAtTime(1,t);if(!last){g.gain.setValueAtTime(1,t+long-JOIN);g.gain.linearRampToValueAtTime(0,t+long)}
 src.buffer=sound;src.connect(g);g.connect(s.swell);src.start(t-JOIN,LEAD+skip-JOIN,long+JOIN);
 s.live.add(src);src.onended=()=>{src.disconnect();g.disconnect();s.live.delete(src);supply(s)};
 s.laid=[...s.laid.slice(-3),{i,at:t-skip}];s.at=t+(last?ROUND-PIECE*i-skip:long);s.i=(i+1)%PIECES;s.skip=0
}
/** From the tap that starts the journey until the card is closed. To be called in that very tap: phones ask for it. An
 *  iPhone whose ring switch is off plays music all the same, as long as the page says that it is music. from: for tests. */
export function music(from){
 playing=true;try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
 if(from!==undefined){place=from;if(song){drop(song);song=null}}tune()
}
/** Every frame, also at the last station: a bad line can hold up a piece, or the system take the sound away. It goes on by
 *  itself, round and round, for as long as the card is open. */
let looked=0;export function keepMusic(){const now=performance.now();if(!playing||now-looked<1200)return;looked=now;tune()}
/** Steps back to a share of its loudness, for so many seconds. */
function dip(to,seconds,t=ctx?.currentTime){if(!song||song.ctx!==ctx)return;const g=song.room.gain;g.cancelScheduledValues(t);g.setTargetAtTime(to,t,.07);g.setTargetAtTime(song.low,t+seconds,.45)}
/** And for as long as a crowd shouts. */
function beside(strength){if(!song||song.ctx!==ctx)return;const low=1-.5*strength;if(Math.abs(low-song.low)>.02){song.low=low;song.room.gain.cancelScheduledValues(ctx.currentTime);level(song.room.gain,low,.3)}}
let clockAt=0,clockSeen=0,tried=0;
/** Is sound really coming out? The system can take the device away at any time: ask for it back. */
export function keepAlive(gesture=false){
 if(!ctx||held||document.hidden)return;
 const now=performance.now();if(ctx.currentTime!==clockAt){clockAt=ctx.currentTime;clockSeen=now}
 const stuck=ctx.state==='running'&&now-clockSeen>1500;
 if(ctx.state==='running'&&!stuck)return;
 if(!gesture&&now-tried<700)return;tried=now;
 if(ctx.state==='closed'||stuck){rebuild();clockSeen=now}
 unlock()
}
export function unlock(){
 try{
  if(!ctx)build();else if(ctx.state==='closed')rebuild();
  const mine=ctx,actual=ctx.resume();
  // A resume that crosses a pending suspend can be lost: look again a moment later.
  actual.then(()=>{if(ctx!==mine)return;blocked=!held&&ctx.state!=='running';event('audio',{state:ctx.state})}).catch(()=>{blocked=true;event('audio',{state:'blocked'})});
  setTimeout(()=>{if(ctx===mine&&!held&&ctx.state==='suspended')ctx.resume().catch(()=>{})},120);
  paper.chain.master.gain.cancelScheduledValues(ctx.currentTime);paper.setMuted(muted);tune()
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
 generation++;bellDone=null;beat=null;collector.reset();seq=0;paper.keys.clear();paper.next=0;paper.lastSt=null;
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
/** The owner's own whistle, "toot-tooot" (sounds/whistle.mp3, the very file they gave). Kept as data, decoded anew for every context. */
const tape=fetch(new URL('../sounds/whistle.mp3',import.meta.url)).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null);
let toot=null,tootFor=null,called=-99;
function thread(){const mine=ctx;tootFor=mine;toot=null;tape.then(b=>b&&mine.decodeAudioData(b.slice(0))).then(b=>{if(b&&tootFor===mine)toot=b}).catch(()=>{})}
function whistle(t,k=1){
 if(!ctx)return;if(tootFor!==ctx)thread();called=t;
 const mine=ctx,play=()=>{if(ctx!==mine||!toot)return;const s=ctx.createBufferSource(),g=ctx.createGain();dip(.3,1.35,Math.max(ctx.currentTime,t));s.buffer=toot;g.gain.value=.56*k;s.connect(g);g.connect(bus);clean(s,()=>g.disconnect());s.start(Math.max(ctx.currentTime,t),.08)}   // the file begins with a tenth of a second of silence;
 if(toot)play();else{const id=generation;tape.then(()=>setTimeout(()=>{if(id===generation)play()},60))}
}
// Waiting at the platform while the invitation is being written: the boiler breathes, the
// pistons let go of a little steam, the whistle calls. Scheduled a little
// ahead on the audio clock, so a slow frame cannot make it stumble.
let beat=null,step=0;const BEAT=.56,BAR=24;
function platform(t,i){
 const bar=Math.floor(i/BAR),n=i%BAR;
 if(n===0){air(t,1.7,.15,2500,520,.6,.16,.28);air(t+.05,1.6,.2,540,170,.64,.2,-.1)}
 if(n===3&&bar%2===0&&t-called>9)whistle(t);
 if([8,10,12,14,16,18,20,22].includes(n)){const k=n<16?.62:.8;air(t,.4,.17*k,640,190,.86,.016,.16);air(t+.015,.17,.05*k,1700,680,.54,.027,.16);partial(t+.002,112,.13,.03*k,.14,null,.52)}
 if(n===9||n===17)air(t,.95,.075,3400,1500,.7,.12,.34);
 if(n===13||n===21){partial(t,430+30*(bar%2),.09,.012,-.2);air(t,.05,.05,2600,1200,1,.002,-.2)}
 if(n===23&&bar%2)partial(t,1480,.8,.012,.2,null,1)
}
let hailed=false;
/** Call every frame while the train is waiting. The very first thing to be heard is the whistle, as the invitation begins to
 *  be written, or as soon after that as the browser lets any sound out at all. */
export function waiting(){
 if(!ctx||ctx.state!=='running'||held||document.hidden){beat=null;return}
 const now=ctx.currentTime;if(beat===null||beat<now-.3){beat=now+.06;if(step%BAR>5)step+=BAR-step%BAR;if(!hailed){hailed=true;whistle(beat,1.2)}}
 while(beat<now+.14){platform(beat,step++);beat+=BEAT}
}
// Opening the sound device can hold the whole page for seconds. Asked for the list of devices first (no
// permission needed, nothing is read from it), the browser wakes it up on the side and the page runs on.
const device=Promise.race([Promise.resolve().then(()=>navigator.mediaDevices?.enumerateDevices()).catch(()=>{}),new Promise(r=>setTimeout(r,6000))]);
export function cover(){device.then(()=>{if(ctx)return;step=0;beat=null;unlock();if(document.hidden)suspend(true)})}
/** Leaving: steam and one long whistle, every time the journey begins. */
export function greeting(){
 if(!ctx)return;
 hailed=true;steam();whistle(ctx.currentTime+.06,1.2);event('whistle')
}
let shot=0;
export function spark({size=6,kind='peony'}={}){
 if(!ctx||ctx.state!=='running')return;
 const t=ctx.currentTime+.006,p=shot++%2?.47:-.47,k=Math.min(1.25,.72+size*.05);
 // The far-off thump first, then the crack, then the crackle that falls with the sparks.
 partial(t,54,.62,.13*k,p*.5,null,.6);air(t,.96,.2*k,430,80,.7,.009,p);air(t,.4,.12*k,2700,800,.73,.01,p);
 if(kind==='willow'||kind==='waterfall')for(let j=0;j<16;j++)air(t+.4+random()*1.7,.09,.03,5200,1500,1,.003,p+random()*.3);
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
/** Air rushing past, only when the train falls faster than steam could ever pull it. */
function wind(t,v){
 const u=Math.max(0,Math.min(1,(v-11.6)/11)),on=riding(distance(t))?u:0;level(bed[3].v.gain,.2*on,.12);bed[3].f.frequency.setTargetAtTime(420+1500*on,ctx.currentTime,.1)
}
function chuff(t,v,j){
 v=Math.min(v,10);const k=(.27+Math.min(.76,v/5))*random.range(.81,1.11),p=.134+random()*.12;
 air(t,.448-.034*v,.37*k,625+v*76,181,.86,.009,p);
 air(t+.015,.174,.099*k,1600+random()*174,663,.54,.027,p);
 partial(t+.002,117+random()*11,.139,.049*k,p,null,.51);
 air(t+.08,.101,.111*k,1234,940,1.56,.003,-p);
 partial(t+.084,416+random()*18,.076,.012*k,-p)
}
function clack(t,v){
 for(let k=0;k<2;k++){
  let when=t+k*.089,vol=(.51+v*.13)*(k?.6:1)*random.range(.86,1.13);
  air(when,.088,.31*vol,446,243,.86,.002,-.2);
  air(when+.004,.063,.083*vol,2804,938,.8,.002,.2);
  partial(when,142+random()*16,.104,.077*vol,.07,null,.68);
 }
}
// Events are indexed by rail distance. Only schedule future contacts in the current 100 ms horizon.
const cues=[];
// On the ride the engine works on the street, on the islands and after it. On the two lifts a chain takes over,
// softly; downhill there is only the air, and the rail joints come half as often.
{
 const m=ride.marks,at=d=>timeAt(ride.from+d),on=(s,a,b)=>s>ride.from+a&&s<ride.from+b;
 for(let s=.11;s<total;s+=.62*Math.PI/2)if(passed(s)&&!on(s,m.lift,m.street-6)&&!on(s,m.second,m.turn+3)&&!on(s,m.cloud,m.exit+8))cues.push([timeAt(s),'chuff']);
 for(let s=.44;s<total;s+=on(s,m.drop,ride.length)?4.832:2.416)if(passed(s))cues.push([timeAt(s),'joint']);
 for(const [a,b] of [[m.lift,m.street-6],[m.second,m.turn+1]])for(let d=a;d<b;d+=1.4)cues.push([at(d),'chain']);
 cues.push([at(m.drop)-.3,'swoop'],[at(m.dive)-.1,'plunge'],[at(ride.gate-3.5),'portal'])
}
// The poster comes down, and the spell: gathering, off the rails, a glitter now and then on the way, and down again.
cues.push([unroll.from,'unroll'],[flight.charge,'gather'],[flight.off-.12,'liftoff'],[flight.down-1.5,'settle'],[flight.down,'touch']);
for(let t=flight.off+2.1,i=0;t<flight.down-2.2;t+=1.55+.5*(i%3),i++)cues.push([t,i%3?'perch':'portal']);
// Twice on the way: before the bridge, and on the road to the valley.
cues.push([legs[1].start+4.1,'toot'],[legs[2].start+4.7,'toot']);
const chime=(t,notes,step,amp,p=0)=>notes.forEach((n,i)=>partial(t+i*step,n,1.3,amp,p+.12*(i%3-1),null,1));
function magical(t,kind){
 if(kind==='toot'){whistle(t,.8);event('whistle');return}
 if(kind==='chain'){partial(t,196+random()*14,.05,.017,-.1,null,.6);air(t,.045,.055,1500,620,1.2,.002,-.1);return}
 if(kind==='plunge'||kind==='swoop'){const k=kind==='plunge'?.62:.42;air(t,1.5*k,.3*k,300,1900,.6,.5*k,-.2);air(t+.7*k,1.3,.2*k,1700,260,.6,.12,.3);event('effect',{effect:kind,atAudio:t});return}
 // Through the New Year gate: a few small bells, going up.
 if(kind==='portal'){chime(t,[784,988,1175,1568,1976],.085,.011);event('effect',{effect:kind,atAudio:t});return}
 if(kind==='unroll')dip(.5,1,t);else if(kind==='gather')dip(.55,4.2,t);else if(kind==='touch')dip(.7,.7,t);
 if(kind==='unroll'){ // fffft: the roll runs down the wall, the paper cracks, the bar hits the ground
  air(t,.56,1.15,900,4200,.7,.12,-.1);air(t+.05,.5,.6,300,900,.7,.1,.1);for(let j=0;j<11;j++)air(t+.03+j*.042,.05,.24+.026*j,2600+j*190,1200,1.1,.002,.25*sin(j));
  partial(t+unroll.time,92,.34,.3,0,null,.5);air(t+unroll.time,.2,.9,520,130,.7,.004);air(t+unroll.time+.05,.5,.36,2400,700,.6,.02,.2);air(t+unroll.time+.34,.36,.08,1900,600,.6,.03,-.2)
 }else if(kind==='gather'){ // the spell gathers: glass notes that climb round and round
  [523,659,784,988,1175,1319,1568,1976,2349,2637].forEach((n,i)=>partial(t+i*.2,n,1.5-.06*i,.014+.0026*i,.5*sin(i*1.9),null,1.004));air(t,2.3,.13,420,3600,.9,1.7,0);
  for(let j=0;j<26;j++)partial(t+.3+j*.075,1700+random()*2400,.4,.0035+.0002*j,random()*1.6-.8,null,1.1)
 }else if(kind==='liftoff'){
  partial(t+.1,58,1.5,.28,0,null,1.5);air(t,1.9,.95,180,1500,.6,.16,0);air(t+.35,1.9,.42,2600,520,.6,.2,.2);[784,1175,1568,1976,2349].forEach((n,i)=>partial(t+.1+i*.06,n,2.2,.032,.3*(i%3-1),null,1));
  for(let j=0;j<34;j++)partial(t+.12+.045*j,1500+random()*2600,.5,.0075,random()*1.7-.85,null,.92)
 }else if(kind==='settle'){
  [2349,1976,1568,1319,1175,988,784].forEach((n,i)=>partial(t+i*.17,n,1.2,.011,.4*sin(i*2),null,.996));air(t+.2,1.3,.14,2400,360,.7,.4,0)
 }else if(kind==='touch'){
  partial(t,122,.31,.072,.05,null,.46);air(t,.24,.17,890,170);air(t+.08,.73,.13,1550,525,.73,.034,.22);for(let j=0;j<14;j++)partial(t+.047*j,1177+random()*1850,.42,.009,random()-.51,null,1.17)
 }else if(kind==='perch')for(let j=0;j<5;j++)partial(t+.07*j,1400+random()*2100,.6,.0065,random()-.51,null,1.1);
 event('effect',{effect:kind,atAudio:t})
}
cues.sort((a,b)=>a[0]-b[0]);
export function service(t,leg){
 if(!ctx)return;
 keepAlive();if(ctx.state!=='running')return;
 const v=speed(t);roll(v*(1-airborne(t)));wind(t,v);
 const ts=ctx.getOutputTimestamp?.(),now=ctx.currentTime;
 const mapped=ts?.performanceTime?ts.contextTime+(performance.now()-ts.performanceTime)/1000:now;
 while(seq<cues.length&&cues[seq][0]<=Math.min(t+.105,leg.end)){
  const [s,type]=cues[seq++];if(s<t-.022||s<leg.start)continue;
  const at=Math.max(now+.002,Math.min(now+.115,mapped+s-t)),x=position(s);
  if((type==='chuff'||type==='joint')&&airborne(s)>.06)continue;
  if(type!=='chuff'&&type!=='joint')magical(at,type);else if(type==='chuff')chuff(at,speed(s),seq);else clack(at,speed(s))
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
 if(!ctx||ctx.state!=='running')return false;dip(.45,1.9);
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
// The owner's own recordings, run in a ring: silence at the ends is gone and the tail runs over into
// the next pass, so there is no seam; a third of a second more at either end for the decoder.
const reels=[];
/** Fetch the recordings that are only heard on the way. */
export const fetchTapes=()=>{reels.forEach(r=>r());tuneUp()};
function ring(file,length,gain,curve,glide){
 let tape=null,live=null,owner=null;const reel=()=>tape??=fetch(new URL(file,import.meta.url)).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null);reels.push(reel);
 function begin(){
  const mine=ctx,to=bus;owner=to;live=null;
  reel().then(b=>b&&mine.decodeAudioData(b.slice(0))).then(b=>{if(!b||ctx!==mine||owner!==to)return;const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=b;s.loop=true;s.loopStart=.2;s.loopEnd=.2+length;g.gain.value=0;s.connect(g);g.connect(to);clean(s,()=>g.disconnect());s.start(ctx.currentTime,.2);live=g}).catch(()=>{})
 }
 return strength=>{if(!ctx)return;if(owner!==bus&&strength>.001)begin();if(live&&owner===bus)level(live.gain,gain*Math.pow(strength,curve),glide)}
}
const mallards=ring('../sounds/mallards.mp3',6.490884,.34,1.25,.22);
/** The crowd outside Rogers Place, recorded by the owner on the spot. Kept low on purpose: it is a loud place. */
const shouting=ring('../sounds/oilers.mp3',11.080023,.15,1.4,.3);export const crowd=strength=>{beside(strength);shouting(strength)};
let flow;
/** The outfall, and with it the ducks: both grow as the train comes near and fade as it leaves. */
export function stream(strength){
 if(!ctx)return;
 mallards(strength);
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
// The lid bumps against the bow; the bow lets go and satin runs through the air.
export function tug(){
 if(!ctx||ctx.state!=='running')return;const t=ctx.currentTime+.004;
 partial(t,176,.12,.06,0,null,.7);air(t,.1,.13,520,210,1.2,.005);partial(t+.13,142,.1,.05,0,null,.6)
}
export function untie(leg){
 if(!ctx||ctx.state!=='running')return;const t=ctx.currentTime+.004;
 if(leg===1){partial(t,392,.16,.05,0,null,1.6);air(t,.09,.2,900,2300,1,.004)}
 air(t+.02,.62,.13,2600,900,.8,.09,leg===1?-.2:.25);chime(t+.05,leg===2?[659,784,988,1319]:[784,988,1175],.07,.02);event('untie')
}
export function unbox(leg){
 if(!ctx||ctx.state!=='running')return;
 const t=ctx.currentTime+.006;
 paper.flap({key:'lid'+leg,size:1.14,up:true,distance:0,seed:hashSeed('lid',leg)});
 air(t,.52,.139,610,1970,.57,.089);
 for(let j=0;j<8;j++)air(t+.14+j*.047,.17,.031,3250-j*160,770,.85,.006,Math.sin(j)*.41);
 event('parcel-open')
}
