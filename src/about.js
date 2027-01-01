// The credits lie over the card instead of taking its place: the card stays open underneath, its music plays on (the
// owner), and the arrow only lifts the sheet off again. It is credits.html itself, in a frame, so there is one text and one look. The way
// back of the browser (the button, the swipe on a phone) lifts it off too, instead of leaving the card.
import {$} from './postcards.js';
import {stage} from './paper.js';
const link=$('#credits'),mine=()=>!!history.state?.about;
let sheet=null;
/** Is it being read? The picture rests meanwhile, the music does not. */
export const reading=()=>!!sheet;
function show(){
 if(sheet)return;
 const f=sheet=document.createElement('iframe');f.id='about';f.title='Map credits';f.src=link.href;
 f.onload=()=>{
  const d=f.contentDocument,back=d?.querySelector('a.back');if(!back){leave();return}
  back.addEventListener('click',e=>{e.preventDefault();leave()});d.addEventListener('keydown',e=>{if(e.key==='Escape')leave()});
  for(const a of d.querySelectorAll('a[href]:not(.back):not([download])')){a.target='_blank';a.rel='noopener'}      // the card stays where it is
  f.focus({preventScroll:true})                              // the sheet, not the arrow: no frame round it
 };
 document.body.classList.add('about');stage.inert=true;document.body.append(f)
}
function hide(){
 if(!sheet)return;
 sheet.remove();sheet=null;document.body.classList.remove('about');stage.inert=false;link.focus({preventScroll:true})
}
function leave(){hide();if(mine())history.back()}
if(mine())history.replaceState(null,'');                     // the page was loaded anew while it lay open
link.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();if(sheet)return;history.pushState({about:true},'');show()});
addEventListener('popstate',()=>mine()?show():hide());
addEventListener('keydown',e=>{if(!sheet)return;e.stopImmediatePropagation();if(e.key==='Escape')leave()},true);
