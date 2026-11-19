const toggle=document.getElementById('theme-toggle');
const saved=localStorage.getItem('will-theme');
if(saved==='dark')document.body.classList.add('dark');
if(toggle) toggle.addEventListener('click',()=>{document.body.classList.toggle('dark');localStorage.setItem('will-theme',document.body.classList.contains('dark')?'dark':'light');});
const yearNode=document.getElementById('year'); if(yearNode)yearNode.textContent=new Date().getFullYear();
const wave=document.getElementById('wave');
for(let i=0;wave && i<130;i++){const bar=document.createElement('i');const envelope=Math.pow(Math.sin(Math.PI*i/130),1.4);const variation=Math.abs(Math.sin(i*.38)*Math.cos(i*.17));bar.style.height=`${Math.max(3,8+envelope*(12+variation*65))}px`;wave.appendChild(bar);}

// Retrieve official Spotify cover images using Spotify's public oEmbed metadata.
// If unavailable, retain the existing fallback graphic.
(async function loadSpotifyArtwork() {
  const cards = [...document.querySelectorAll('[data-spotify-art]')];
  await Promise.all(cards.map(async (card) => {
    const image = card.querySelector('.spotify-cover-image');
    try {
      const endpoint = 'https://open.spotify.com/oembed?url=' + encodeURIComponent(card.dataset.spotifyArt);
      const response = await fetch(endpoint);
      if (!response.ok) throw new Error('Artwork unavailable');
      const data = await response.json();
      if (!data.thumbnail_url) throw new Error('No thumbnail');
      image.onload = () => card.classList.add('has-official-cover');
      image.onerror = () => card.classList.remove('has-official-cover');
      image.src = data.thumbnail_url;
    } catch (error) {
      console.info('Spotify artwork could not load for', card.dataset.spotifyArt);
    }
  }));
})();

(()=>{const root=document.querySelector('#others');if(!root)return;const buttons=[...root.querySelectorAll('.gallery-filter')],cards=[...root.querySelectorAll('.other-card')];let selected=0;const stage=root.querySelector('.gallery-stage'),thumbs=root.querySelector('.gallery-thumbs');cards.forEach((card,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Show '+card.querySelector('h4').textContent);const img=card.querySelector('img');if(img){const clone=img.cloneNode();clone.removeAttribute('onerror');b.append(clone)}b.addEventListener('click',()=>show(i));thumbs.append(b)});function show(i){selected=i;const card=cards[i];if(!card||card.hidden)return;stage.replaceChildren(card);[...thumbs.children].forEach((b,j)=>{b.classList.toggle('selected',i===j);b.setAttribute('aria-pressed',String(i===j))})}function apply(filter){cards.forEach(c=>c.hidden=filter!=='All'&&c.dataset.category!==filter);[...thumbs.children].forEach((b,i)=>b.hidden=cards[i].hidden);show(cards.findIndex(c=>!c.hidden))}show(0);buttons.forEach(b=>b.addEventListener('click',()=>{buttons.forEach(x=>{const active=x===b;x.classList.toggle('active',active);x.setAttribute('aria-pressed',String(active))});apply(b.dataset.filter)}));})();

// Gallery concept: Interactive Cover Flow — enhanced navigation and full collection view
(function(){
const DATA=[{"title":"Haunted Mansion (Original)","role":"Solo Game Development","img":"assets/HauntedMansion.jpg","category":"Game","url":"https://play.unity.com/api/v1/games/game/3cff91ed-ab08-484b-91a6-aa636ed802dc/build/latest/frame"},{"title":"Fireboy & Watergirl (Recreation)","role":"Solo Game Development","img":"assets/FireBoy&WaterGirl.jpg","category":"Game","url":"https://play.unity.com/api/v1/games/game/f3b83572-35be-4e84-8192-6131df72a6bf/build/latest/frame"},{"title":"ColdSpace (USC × Berklee Collaboration)","role":"Sound Designer","img":"assets/ColdSpace.jpg","category":"Game","url":"https://matteovera.itch.io/coldspace"},{"title":"Immersive Third Spaces (MIT × Harvard × Berklee Collaboration)","role":"Interactive Audio Developer","img":"assets/ImmersiveThirdSpaces.jpg","category":"Game","url":""},{"title":"Fate & Coincidence (Official Selection — LA Shorts International Film Festival 2026)","role":"Score Recording Engineer","img":"assets/Fate&Coincidence.jpg","category":"Film","url":""},{"title":"Undeath of a Salesman (Columbia × Berklee Collaboration)","role":"Re-Recording Mixer (Stereo / 5.1 Surround / Dolby Atmos)","img":"assets/UndeathOfASalesman.jpg","category":"Film","url":""},{"title":"Close (Columbia × Berklee Collaboration)","role":"Sound Designer","img":"assets/Close.jpg","category":"Film","url":""},{"title":"Berklee Chinese New Year Concert 2026","role":"Playback Engineer · Track Producer","img":"assets/2026BerkleeChineseNewYearConcert.jpg","category":"Live Sound","url":""},{"title":"Berklee Singers Showcase: A Sky Full of Stars","role":"Broadcast Mixing Engineer","img":"assets/BerkleeSingersShowcase.jpg","category":"Live Sound","url":""},{"title":"Headphone Concerts","role":"Executive Producer","img":"assets/HeadphoneConcerts.jpg","category":"Live Sound","url":""}];
const root=document.querySelector('#showcase-lab');if(!root)return;
const stage=root.querySelector('#showcase-stage'),meta=root.querySelector('#showcase-meta'),filters=[...root.querySelectorAll('[data-filter]')],aux=root.querySelector('#showcase-aux'),grid=root.querySelector('#showcase-grid'),toggle=root.querySelector('#showcase-view-toggle');
let filter='All Works',index=0,gridMode=false;
const available=()=>DATA.filter(x=>filter==='All Works'||x.category===filter);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=x=>`<img class="showcase-image" src="${esc(x.img)}" alt="${esc(x.title)}" loading="lazy" draggable="false">`;
function details(){const items=available(),x=items[index];meta.querySelector('.showcase-info').innerHTML=`<div class="showcase-kicker">${esc(x.category)} · ${String(index+1).padStart(2,'0')} / ${String(items.length).padStart(2,'0')}</div><h3>${esc(x.title)}</h3><p>${esc(x.role)}</p>${x.url?`<a class="showcase-cta" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">Play Game ↗</a>`:''}`}
function move(n){const a=available();index=(index+n+a.length)%a.length;render()}
function select(i){index=i;render()}
function renderGrid(){grid.replaceChildren();available().forEach((x,i)=>{const card=document.createElement('article');card.className='showcase-grid-card';card.innerHTML=`<div class="showcase-grid-preview">${img(x)}</div><div class="showcase-grid-category">${esc(x.category)}</div><h4>${esc(x.title)}</h4><p>${esc(x.role)}</p>${x.url?`<a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">Play Game ↗</a>`:''}`;grid.append(card)})}
function setGridMode(on){gridMode=on;grid.hidden=!on;stage.hidden=on;meta.hidden=on;aux.hidden=on;toggle.textContent=on?'View in Cover Flow ↗':'View in Grid Gallery ↗';toggle.setAttribute('aria-expanded',String(on));if(on)renderGrid()}
// Keep the same cards mounted so CSS can animate between positions instead of
// rebuilding the entire carousel on every wheel movement.
const flowCards=new Map();
function render(){
 const a=available();
 for(const [key,node] of flowCards){if(!a.includes(key)){node.remove();flowCards.delete(key)}}
 a.forEach(x=>{
   if(flowCards.has(x))return;
   const b=document.createElement('button');b.type='button';b.className='flow-item';
   b.innerHTML=img(x);b.dataset.hidden='true';b.setAttribute('aria-label','Show '+x.title);
   b.addEventListener('click',()=>{
     const current=available(),target=current.indexOf(x);
     if(target<0)return;
     const diff=(target-index+current.length)%current.length;
     if(diff===0){if(x.url)window.open(x.url,'_blank','noopener,noreferrer')}
     else move(diff<=current.length/2?diff:diff-current.length);
   });
   stage.append(b);flowCards.set(x,b);
 });
 a.forEach((x,i)=>{
   let offset=i-index;
   if(offset>a.length/2)offset-=a.length;
   if(offset< -a.length/2)offset+=a.length;
   const node=flowCards.get(x);
   node.dataset.offset=String(offset);
   node.dataset.hidden=String(Math.abs(offset)>2);
   node.setAttribute('aria-label',offset===0?'Selected: '+x.title:'Show '+x.title);
   node.tabIndex=Math.abs(offset)<=2?0:-1;
 });
 aux.replaceChildren();details();if(gridMode)renderGrid();
}
toggle.addEventListener('click',()=>setGridMode(!gridMode));filters.forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;index=0;filters.forEach(f=>f.setAttribute('aria-pressed',String(f===b)));render()}));
root.addEventListener('keydown',e=>{if(gridMode||e.target.closest('.showcase-controls, .showcase-thumb-strip, .showcase-view-actions, .showcase-all-grid')||e.target.tagName==='A')return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}});
// Touch and trackpad gestures are handled by the native scroll container.
// Cover Flow 5.1: native browser scrolling with a three-cycle infinite rail.
// The scroll position is the single source of truth; JS only paints 3D cards.
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const wrapOffset=(value,count)=>((value+count/2)%count+count)%count-count/2;
const cardState=new WeakMap();
const visual=document.createElement('div');visual.className='flow-visual';
const rail=document.createElement('div');rail.className='flow-native-rail';
// Reparent existing cards into the sticky visual plane.
const originalAppend=stage.append.bind(stage);
stage.append=node=>visual.append(node);
originalAppend(visual);originalAppend(rail);
let step=490+22,flowPosition=0,lastSelected=-1,frame=null;
function measureStep(){
 // Same physical snap-point spacing as the MV section at this viewport width.
 const track=document.querySelector('.video-track');
 const card=track&&track.querySelector('.video-card');
 if(card){const r=card.getBoundingClientRect();const css=getComputedStyle(track);step=r.width+(parseFloat(css.columnGap)||22)}
 else step=Math.min(window.innerWidth*.48,490)+22;
 return Math.max(100,step);
}
function buildRail(){
 const count=available().length;measureStep();rail.replaceChildren();
 for(let i=0;i<count*3;i++){
  const point=document.createElement('div');point.className='flow-snap-point';
  point.style.width=step+'px';point.setAttribute('aria-hidden','true');rail.append(point);
 }
 // Extra right padding makes the last snap point reachable.
 rail.style.paddingRight=Math.max(0,stage.clientWidth-step)+'px';
}
function paintFlow(position){
 const items=available(),count=items.length;if(!count)return;
 for(let i=0;i<count;i++){
  const node=flowCards.get(items[i]);if(!node)continue;
  const d=wrapOffset(i-position,count),abs=Math.abs(d),sign=Math.sign(d);
  const visible=abs<=2.8;
  const x=abs<=1?d*52:sign*(52+(abs-1)*36);
  const scale=abs<=1?1-abs*.26:.74-Math.min(abs-1,2)*.17;
  const rotate=-sign*Math.min(abs,1.5)*30;
  const opacity=visible?(abs<=1?1-abs*.2:Math.max(0,.8-(abs-1)*.35)):0;
  const transform=`translate3d(${x.toFixed(3)}%,0,0) rotateY(${rotate.toFixed(3)}deg) scale(${Math.max(.2,scale).toFixed(4)})`;
  const prev=cardState.get(node),z=Math.round(100-abs*10),pointer=abs<1.5?'auto':'none';
  if(!prev||prev.transform!==transform)node.style.transform=transform;
  if(!prev||prev.opacity!==opacity)node.style.opacity=String(opacity);
  if(!prev||prev.z!==z)node.style.zIndex=String(z);
  if(!prev||prev.pointer!==pointer)node.style.pointerEvents=pointer;
  cardState.set(node,{transform,opacity,z,pointer});
 }
}
function updateSelection(){
 const items=available();if(!items.length)return;
 const nearest=((Math.round(flowPosition)%items.length)+items.length)%items.length;
 if(nearest!==lastSelected){lastSelected=nearest;index=nearest;details()}
}
let relocating=false;
function syncFromScroll(){
 frame=null;
 const count=available().length;
 if(!count)return;
 // Keep the native scroll position inside the middle copy. Rebase by an
 // entire cycle, preserving the exact fractional position and visual state.
 // Outer copies give the browser room to complete momentum and scroll snap.
 const cycle=count*step;
 const x=stage.scrollLeft;
 if(!relocating && cycle>0 && (x<cycle*.5 || x>cycle*2.5)){
  relocating=true;
  const rebased=x+(x<cycle*.5?cycle:-cycle);
  stage.style.scrollSnapType='none';
  stage.scrollLeft=rebased;
  requestAnimationFrame(()=>{stage.style.scrollSnapType='';relocating=false;requestPaint()});
 }
 flowPosition=step?(stage.scrollLeft/step-count):0;
 paintFlow(flowPosition);updateSelection();
}
function requestPaint(){if(frame===null)frame=requestAnimationFrame(syncFromScroll)}
stage.addEventListener('scroll',requestPaint,{passive:true});
// Vertical mouse-wheel movement is redirected to the native horizontal scroller;
// horizontal trackpad movement uses the browser's native scroll handling directly.
// Native browser wheel and trackpad scrolling (no forced wheel conversion).

// Native scrolling provides momentum and snapping; no spring, timeout, or wheel threshold.
const oldRender=render;
render=function(){
 if(frame!==null)cancelAnimationFrame(frame);frame=null;
 oldRender();buildRail();
 stage.scrollTo({left:(available().length+index)*step,behavior:'instant'});
 flowPosition=index;lastSelected=-1;paintFlow(flowPosition);updateSelection();
};
window.addEventListener('resize',()=>{
 const selected=index;buildRail();stage.scrollTo({left:(available().length+selected)*step,behavior:'instant'});requestPaint();
},{passive:true});

// The gallery is initially inside a hidden Side B section. Initializing its
// native scroll rail while hidden leaves its snap geometry at zero width,
// which causes a large jump on the first gesture. Re-measure only once it
// becomes visible, exactly as the category tabs already do.
window.addEventListener('showcase:visible',()=>{
 if(!stage.getClientRects().length || gridMode)return;
 render();
});
render();
})();
