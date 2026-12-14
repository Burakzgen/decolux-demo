const whatsappNumber = ""; // Ülke koduyla, yalnızca rakamlar
const $ = selector => document.querySelector(selector);
const asset = key => "assets/" + key + ".webp";
const icon = name => '<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const closeButton = '<button aria-label="'+tr('Kapat','Schließen')+'" class="close">'+icon('cross')+'</button>';
const wa = text => 'https://wa.me/'+whatsappNumber+'?text='+encodeURIComponent(text);
document.querySelectorAll('.whatsapp').forEach(a=>a.href=wa(tr('Merhaba, Decolux 2026 koleksiyonu hakkında bilgi almak istiyorum.','Guten Tag, ich interessiere mich für die Decolux-Kollektion 2026.')));

const groups = de ? ['Alle','Wandverkleidungen','Akustikpaneele','3D-Paneele'] : ['Tümü','Duvar Lambrileri','Akustik Paneller','3D Paneller'];
const woods = de ? {223:'Eiche Natur',594:'Exotischer Nussbaum',F3:'Eiche Antik',F4:'Eiche Hell'} : {223:'Doğal Meşe',594:'Egzotik Ceviz',F3:'Antik Meşe',F4:'Açık Otantik Meşe'};
const items = {};
function add(name,group,photo,size,options,description){
  items[name]={name:localName(name),group,photo,size:size+' mm',options,description};
}
const covers=[1601,'AP-090-265',753,'AP-034-221','AP-080-293','AP-018-3',1779,1205,'AP-015-326','AP-041-70'];
panels.forEach(([name,size,codes],i)=>{
  add(name,1,covers[i],size,Object.fromEntries(codes.map(code=>[code,code])),
    tr('Duvar lambrisi · Profil eni ve kalınlığı','Wandverkleidung · Profilbreite und Stärke'));
});
[
 ['Elastik Panel',101,1611],['Akustik Panel',102,1684],
 ['Akustik Karo',111,1690],['Chevron',112,1724],
 ['Bakır Rölyef',121,1750],['Gümüş Rölyef',122,1760]
].forEach(([name,id,photo])=>{
  const finishes=id===121?{27:tr('Bakır','Kupfer')}:id===122?{14:tr('Gümüş','Silber')}:woods;
  add(name,2,photo,(id<110?'2800':'600')+' × 600 × 21',
    Object.fromEntries(Object.entries(finishes).map(([k,v])=>['ACP-'+id+'-'+k,v])),
    de ? (id<110?'Akustikpaneel':'Akustikfliese')+' · Länge, Breite und Stärke' : 'Akustik '+(id<110?'duvar paneli':'duvar karosu')+' · Boy, en ve kalınlık');
});
'ORBIT RITMO AXIA ROSETTA ARCUS ANGULO DUNE FLAVA BASALTO TULIPA FRAMEA WAWE VELORA DIAMOND DELTA FLUX'.split(' ').forEach((code,i)=>{
 const size=(code==='FLAVA'?'900 × 200':'1200 × 600')+' × '+[25,25,25,25,30,23,23,50,25,23,30,15,25,25,25,25][i];
 add(code[0]+code.slice(1).toLowerCase(),3,({ROSETTA:2963,DUNE:2965,DELTA:2988,DIAMOND:3046})[code]||code,size,{[code]:code},tr('Üç boyutlu duvar paneli · Boy, en ve kalınlık','3D-Wandpaneel · Länge, Breite und Stärke'));
});
const featured=['Akustik Panel','Piano','Rosetta','Chevron','Retro','Bakır Rölyef','Heritage','Delta'];
const products=[...new Set([...featured,...Object.keys(items)])].map(name=>items[name]);
const scenes=[[1770,'Akustik Panel',68,39],[366,'Ligna',63,51],[1205,'Heritage',63,37],[2963,'Rosetta',65,40]];
let current=0;
scenes.forEach(([photo,name],i)=>{
 $('#scenes').insertAdjacentHTML('beforeend','<img src="'+asset(photo)+'" alt="'+localName(name)+tr(' için mekân ilhamı',' im Raum')+'" fetchpriority="'+(i?'low':'high')+'">');
 $('#thumbs').insertAdjacentHTML('beforeend','<button aria-label="'+localName(name)+tr(' sahnesi',' anzeigen')+'"><img src="'+asset(photo)+'" alt=""></button>');
 $('#thumbs').lastChild.onclick=()=>slide(i);
});
function slide(index){
 current=(index+scenes.length)%scenes.length;
 const [,name,x,y]=scenes[current];
 for (const row of [$('#scenes'),$('#thumbs')]) [...row.children].forEach((el,i)=>{
   el.classList.toggle('active',i===current);
   if(el.tagName==='BUTTON') el.setAttribute('aria-pressed',i===current);
 });
 $('#num').textContent='0'+(current+1);
 $('.count').style.setProperty('--progress',25*(current+1)+'%');
 $('#spot').style.cssText='--x:'+x+'%;--y:'+y+'%';
 $('#spot b').textContent=localName(name)+' ↗';
 $('#spot').setAttribute('aria-label',localName(name)+tr(' ürününü incele',' entdecken'));
 $('#spot').onclick=()=>detail(items[name]);
}
slide(0);
$('.back').onclick=()=>slide(current-1);
$('.next').onclick=()=>slide(current+1);
let start;
$('#anasayfa').ontouchstart=e=>start=e.touches[0];
$('#anasayfa').ontouchend=e=>{
 const end=e.changedTouches[0], dx=start.clientX-end.clientX;
 if(Math.abs(dx)>Math.max(55,Math.abs(start.clientY-end.clientY)))slide(current+Math.sign(dx));
};
let group=0,limit=8;
function render(){
 const list=products.filter(p=>!group||p.group===group);
 const existing=$('#grid').childElementCount;
 if(existing>=limit || $('#grid').dataset.group!==String(group)) $('#grid').replaceChildren();
 $('#grid').dataset.group=group;
 list.slice($("#grid").childElementCount,limit).forEach(p=>{
  const btn=document.createElement('button');
  btn.className='product';
  btn.innerHTML='<div class="photo"><img loading="lazy" alt="" src="'+asset(p.photo)+'"></div><small>'+groups[p.group]+'</small><strong>'+p.name+icon('arrow')+'</strong>';
  btn.onclick=()=>detail(p);
  $('#grid').append(btn);
 });
 $('.more').hidden=limit>=list.length;
 [...$('#filters').children].forEach((el,i)=>{el.classList.toggle('active',i===group);el.setAttribute('aria-pressed',i===group)});
}
function choose(i){group=i;limit=8;render()}
groups.forEach((g,i)=>{
 for(const container of [$('#filters'),$('#menu')]){
  const btn=document.createElement('button');
  btn.textContent=g;
  btn.onclick=()=>{choose(i);if(container.id==='menu')$('#koleksiyon').scrollIntoView()};
  container.append(btn);
 }
});
render();
$('.more').onclick=()=>{limit+=8;render()};
$('#discover').onclick=()=>choose(0);
function toggleMenu(open){
 $('#nav').classList.toggle('open',open);
 $('#hamburger').setAttribute('aria-expanded',open);
}
function dropdown(open){
 $('#menu').hidden=!open;
 $('#categories').setAttribute('aria-expanded',open);
}
$('#hamburger').onclick=()=>toggleMenu(!$('#nav').classList.contains('open'));
$('#categories').onclick=()=>dropdown($('#menu').hidden);
document.addEventListener('click',e=>{
 if(!e.target.closest('#categories'))dropdown(false);
 if(!e.target.closest('#hamburger,#categories'))toggleMenu(false);
});
document.querySelectorAll('dialog').forEach(d=>{
 d.onclick=e=>{if(e.target===d||e.target.closest('.close'))d.close()};
});
function detail(p,initial){
 const d=$('#detail');
 d.innerHTML=closeButton+'<div class="detailBody"><div class="preview"><img alt="'+p.name+'"></div><div class="info"><div class="eyebrow">'+groups[p.group]+'</div><h3>'+p.name+'</h3><p>'+p.description+'<br><strong>'+p.size+'</strong></p><div class="code"></div><div class="options"></div><a class="pill" target="_blank" rel="noopener">'+icon('wa')+' '+tr('WhatsApp’tan bilgi al','Per WhatsApp anfragen')+'</a><small>'+tr('Görseller temsilidir. Renk ve stok bilgisini mesajla teyit edebilirsiniz.','Abbildungen dienen als Beispiele. Farbe und Verfügbarkeit bestätigen wir gerne per Nachricht.')+'</small></div></div>';
 if(p.photo===1684)setupRoom(d);
 const select=code=>{
  const label=p.options[code];
  const model=code+(label===code?'':' · '+label);
  d.querySelector('.code').textContent=model;
  if(p.photo===1684) d.querySelector('#finish').dataset.tone=code.split('-').pop();
  else d.querySelector('img').src=asset(p.group===2?p.photo:code);
  d.querySelector('a').href=wa(de ? 'Guten Tag, was kostet Decolux '+p.name+' ('+model+', '+p.size+') und ist der Artikel vorrätig?' : 'Merhaba, Decolux '+p.name+' ('+model+', '+p.size+') için fiyat ve stok bilgisi alabilir miyim?');
  d.querySelectorAll('.options button').forEach(btn=>{btn.classList.toggle('active',btn.title===code);btn.setAttribute('aria-pressed',btn.title===code)});
 };
 if(Object.keys(p.options).length>1)Object.entries(p.options).forEach(([code,label])=>{
  const btn=document.createElement('button');
  btn.title=code;
  if(p.group===1){btn.className='sample';btn.innerHTML='<img src="'+asset(code)+'" alt="'+code+'">'}
  else btn.textContent=label;
  btn.onclick=()=>select(code);
  d.querySelector('.options').append(btn);
 });
 select(initial||Object.keys(p.options)[0]);
 d.showModal();d.scrollTop=0;
}
const normalize=s=>s.toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/[^a-z0-9]/g,'');
function search(){
 const d=$('#lookup');
 const title=tr('Ürün ara','Produktsuche');
 d.innerHTML=closeButton+'<h3>'+title+'</h3><input autofocus type="search" placeholder="'+tr('Model, yüzey veya ürün kodu','Modell, Oberfläche oder Artikelnummer')+'" aria-label="'+title+'"><div id="results"></div>';
 const field=d.querySelector('input');
 field.oninput=()=>{
  const query=normalize(field.value),results=$('#results');
  results.replaceChildren();
  for(const p of products){
   const match=Object.keys(p.options).find(code=>normalize(code+' '+p.options[code]).includes(query));
   if(!match&&!normalize(p.name+' '+groups[p.group]).includes(query))continue;
   const btn=document.createElement('button');
   btn.className='result';
   btn.innerHTML='<img alt="" src="'+asset(match&&p.group===1?match:p.photo)+'"><span>'+p.name+'<small>'+groups[p.group]+(match?' · '+match:'')+'</small></span>';
   btn.onclick=()=>detail(p,match);
   results.append(btn);
  }
  if(!results.children.length)results.textContent=tr('Eşleşen ürün bulunamadı. Başka bir ad veya kod deneyin.','Keine Treffer. Bitte versuchen Sie einen anderen Namen oder eine andere Artikelnummer.');
 };
 field.oninput();d.showModal();
}
$('#find').onclick=$('#searchBar').onclick=search;
const photos=[[1684,'Akustik Panel'],[1724,'Chevron'],[366,'Ligna'],[2963,'Rosetta']];
let photoIndex=0;
function view(i){
 photoIndex=(i+photos.length)%photos.length;
 const [photo,name]=photos[photoIndex],d=$('#viewer');
 d.innerHTML=closeButton+'<img src="'+asset(photo)+'" alt="'+localName(name)+'"><div><button class="circle back" aria-label="'+tr('Önceki','Zurück')+'">'+icon('arrow')+'</button><button class="go">'+localName(name)+' ↗</button><button class="circle next" aria-label="'+tr('Sonraki','Weiter')+'">'+icon('arrow')+'</button></div>';
 d.querySelector('.back').onclick=()=>view(photoIndex-1);
 d.querySelector('.next').onclick=()=>view(photoIndex+1);
 d.querySelector('.go').onclick=()=>detail(items[name]);
 if(!d.open)d.showModal();
}
photos.forEach(([photo,name],i)=>{
 const btn=document.createElement('button');
 btn.innerHTML='<img loading="lazy" src="'+asset(photo)+'" alt="'+localName(name)+'">'+icon('arrow');
 btn.onclick=()=>view(i);
 $('#gallery').append(btn);
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){toggleMenu(false);dropdown(false)}
 const step=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
 if(!step||$('#detail').open||$('#lookup').open)return;
 if($('#viewer').open)view(photoIndex+step);
 else if(scrollY<innerHeight/2)slide(current+step);
});
function setupRoom(d){
 const room=asset(1684);
 d.querySelector('.preview').innerHTML=`
 <svg class="room" viewBox="0 0 645 687" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${tr('Akustik panel için temsili renk önizlemesi','Farbsimulation des Akustikpaneels')}">
  <defs><clipPath id="wall">
    <path d="M0 30 Q22 30 46 20 T133 23 Q184 39 230 21 T318 23 Q366 40 416 22 T506 23 Q549 40 601 22 Q624 15 645 15 V456 L605 443 604 437 552 439 509 430 509 440 311 434 314 427 275 434 228 429 230 441 Q189 443 188 470 L185 508 Q141 520 141 544 L140 563 Q80 575 36 565 L0 560Z"/>
  </clipPath></defs>
  <image width="645" height="687" href="${room}"/>
  <g clip-path="url(#wall)"><image id="finish" width="645" height="687" href="${room}"/></g>
 </svg>`;
}

