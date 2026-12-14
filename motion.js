const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const story = $('#story'), stage = $('.stage');
const chapters = [
 [1724,'Chevron',tr('Meşe','Eiche')],
 [1750,'Bakır Rölyef',tr('Bakır','Kupfer')],
 [1760,'Gümüş Rölyef',tr('Gümüş','Silber')]
];
let activeChapter=-1;
const clamp=n=>Math.max(0,Math.min(n,1));
const rooms=[], steps=[];
chapters.forEach(([id,key,title],i)=>{
 const room=document.createElement('div');
 room.innerHTML='<img src="'+asset(id)+'" alt="" loading="lazy">';
 $('.rooms').append(room);
 rooms.push(room);
 const step=document.createElement('button');
 step.innerHTML='<span>0'+(i+1)+'</span> '+title;
 step.onclick=()=>{
  if(reduced.matches) selectChapter(i);
  else scrollTo({top:story.offsetTop+(story.offsetHeight-stage.offsetHeight)*[.05,.5,.95][i],behavior:'smooth'});
 };
 $('.steps').append(step);
 steps.push(step);
});
function selectChapter(index){
 const [,key,title]=chapters[index];
 activeChapter=index;
 steps.forEach((el,i)=>{
  el.setAttribute('aria-pressed',i===index);
  rooms[i].classList.toggle('shown',i===index);
 });
 $('.caption .eyebrow').textContent=tr('Akustik serisi','Akustikserie')+'   /   0'+(index+1);
 $('.caption h2').textContent=title;
 $('.caption button').innerHTML=localName(key)+icon('arrow');
 $('.caption button').onclick=()=>detail(items[key]);
 if(!reduced.matches) $('.caption h2').animate([{transform:'translateY(35px)',opacity:0},{transform:'none',opacity:1}],{duration:600,easing:'cubic-bezier(.16,1,.3,1)'});
}
selectChapter(0);

// One continuous clipping path opens a row of vertical slats, driven by scroll distance.
function slats(progress){
 if(progress===0)return 'inset(0 0 0 100%)';
 if(progress===1)return 'none';
 const edges=['0 0'], count=innerWidth<700?7:13;
 for(let i=0;i<count;i++){
  const left=100*i/count;
  const width=clamp(progress*1.8-.8*i/(count-1));
  const right=left+(100/count)*width;
  edges.push(left+'% 0',left+'% 100%',right+'% 100%',right+'% 0');
 }
 return 'polygon('+edges.join(',')+')';
}
const hero=$('#anasayfa'), intro=$('.intro'), scenesLayer=$('#scenes');
const gallery=$('#gallery');
let pending=false;
function paint(){
 pending=false;
 if(reduced.matches)return;
 const vh=innerHeight, heroHeight=hero.offsetHeight;
 const bounds=story.getBoundingClientRect();
 const travel=bounds.height-stage.offsetHeight;
 const g=gallery.getBoundingClientRect();
 const progress=clamp(scrollY/heroHeight);
 if(scrollY<heroHeight+100){
  scenesLayer.style.transform='translateY('+progress*23+'%) scale('+(1+progress*.14)+')';
  intro.style.translate='0 '+(-progress*120)+'px';
  intro.style.opacity=clamp(1-progress*2);
 }
 if(bounds.top<vh && bounds.bottom>0){
  const t=clamp(-bounds.top/travel);
  const chapter=t<.25?0:t<.75?1:2;
  if(activeChapter!==chapter)selectChapter(chapter);
  rooms.forEach((room,i)=>{
   const reveal=clamp((t-(i*.5-.42))/.34);
   if(i)room.style.clipPath=slats(reveal);
   room.firstChild.style.transform='scale('+(1.02+.16*Math.abs(t-i*.5))+')';
  });
  stage.style.setProperty('--length',t*100+'%');
 }
 if(g.top<vh && g.bottom>0){
  const ratio=(vh-g.top)/(vh+g.height)-.5;
  gallery.style.setProperty('--drift',ratio*16+'%');
 }
}
function schedule(){
 if(!pending){pending=true;requestAnimationFrame(paint)}
}
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',schedule);
new ResizeObserver(schedule).observe(document.body);
reduced.addEventListener('change',()=>{
 [intro,scenesLayer,...rooms].forEach(el=>el.removeAttribute('style'));
 rooms.forEach(el=>el.firstChild.removeAttribute('style'));
 schedule();
});
const reveal = new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(entry.isIntersecting){
   entry.target.classList.add('visible');
  }else if(entry.boundingClientRect.top>=innerHeight){
   entry.target.classList.remove('visible');
  }
 }
},{threshold:0,rootMargin:'0px 0px -4% 0px'});
function observe(el,index=0){
 el.classList.add('reveal');
 el.style.setProperty('--delay',index*85+'ms');
 reveal.observe(el);
}
document.querySelectorAll('.section>h2,.section>.eyebrow,.bar,#hakkimizda>*,#gallery button').forEach(el=>observe(el));
function observeProducts(){
 const cols=getComputedStyle($('#grid')).gridTemplateColumns.split(' ').length;
 [...$('#grid').children].forEach((el,i)=>{if(!el.classList.contains('reveal'))observe(el,i%cols)});
}
observeProducts();
new MutationObserver(records=>{
 for(const record of records)record.removedNodes.forEach(el=>reveal.unobserve(el));
 observeProducts();
}).observe($('#grid'),{childList:true});
paint();
