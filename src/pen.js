import glyph from './shapes.js';
// Separate counter-clockwise bowls, nib turns, crossbars and descenders in the font's 2048-unit design grid.
const stem='M10 936 Q290 1100 290 825 V65', tall='M-15 1440 Q250 1610 250 1320 V65',
 shoulder='M300 792 Q840 1330 855 480 Q880 -40 520 -140', dot='M255 1260 l45 5';
const ductus={
t:['M390 1310 Q370 1140 290 1030 L290 230 Q310 -80 650 200','M15 990 H620 Q820 1030 667 1125'],
a:['M235 760 C70 1090 725 1090 725 730 L725 165 Q750 -40 1005 144','M685 610 C30 540 60 -240 650 185'],
p:['M10 950 Q280 1100 280 810 L280 -435','M360 808 C565 1210 912 1030 888 510 S500 -45 345 226'],
o:['M545 977 C140 1000 95 60 504 50 C960 50 912 982 532 980'],
b:['M-40 1420 Q240 1630 240 1280 L240 400 Q240 -15 560 30 C940 90 950 952 630 978 Q500 1000 342 760'],
e:['M246 406 Q1010 784 590 980 C190 1120 70 152 483 91 Q690 -30 924 190'],
g:['M876 860 Q1050 1160 797 1170','M558 980 C70 1040 125 297 478 310 S881 997 500 985','M290 315 C-90 -60 958 256 872 -185 S-280 -458 303 -76'],
i:[stem],n:[stem,shoulder],h:[tall,shoulder],
m:[stem,'M300 763 Q808 1290 830 850 L830 87','M855 775 Q1340 1270 1350 790 V180 Q1370 -70 1630 155'],
c:['M756 755 Q841 1060 486 958 C110 833 148 30 600 80 Q780 65 930 204'],
l:[tall],j:['M0 930 Q285 1130 290 838 L290 65 Q245 -628 -325 -302',dot],
u:['M10 925 Q280 1140 280 830 V228 Q310 -110 765 227','M842 982 V167 Q884 -60 1120 145'],
r:[stem,'M306 700 Q745 1110 770 805'],
y:['M-50 930 Q270 1200 526 10','M835 975 C893 219 266 -680 -123 -312'],
'!':['M375 1430 L375 395','M345 143 L383 127']
};
/** width: how many points wide the writing is drawn, no more than the screen shows. */
export function lettering(canvas,width=2800){
 const g=canvas.getContext('2d'),txt=canvas.getAttribute('aria-label');
 let pos=0,duration=0,words=[];
 for(let c of txt){
  const [w,path]=glyph[c],steps=[];
  for(let d of ductus[c]||[]){
   const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);
   const L=p.getTotalLength(), dur=(L/14700+.021)*(1+.064*Math.sin(pos));
   steps.push({line:new Path2D(d),start:duration,L,dur});duration+=dur+.010;
  }
  words.push({x:pos,c,path:new Path2D(path),steps,end:duration});pos+=w;duration+=c===' '?.105:c==='i'?.085:.012;
 }
 const s=width/pos;canvas.width=width;canvas.height=2250*s;
 let last=-1;
 const write=t=>{
  if(last>duration+.1&&t>duration+.1)return;last=t;
  g.resetTransform();g.clearRect(0,0,canvas.width,canvas.height);g.setTransform(s,0,0,-s,0,1640*s);
  g.fillStyle=g.strokeStyle='#ffda88';g.lineCap='round';g.lineJoin='round';
  for(const {x,c,path,steps,end} of words){
   if(!steps.length||steps[0].start>t)continue;
   g.save();g.translate(x,0);
   if(t>=end)g.fill(path);
   else{g.save();g.clip(path);for(const {line,L,start,dur} of steps){
     if(start>t)break;const f=Math.min(1,(t-start)/dur);
     g.lineWidth=402;g.setLineDash([L*(f-.055*Math.sin(2*Math.PI*f)),2*L]);g.stroke(line)
   }g.restore()}
   if(c==='i'&&t>=end+.035){
    g.beginPath();for(let k=0;k<10;k++){const a=(2*k+1)*Math.PI/10,r=k%2?93:214;g.lineTo(273+r*Math.cos(a),1287+r*Math.sin(a))}g.fill();
   }g.restore()
  }
 };
 write.end=duration;return write
}
