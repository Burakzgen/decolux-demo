const params = new URLSearchParams(location.search);
let preferred;
try { preferred=localStorage.getItem('decolux-language'); } catch {}
const de = (params.get('lang') || preferred || navigator.language).startsWith('de');
const tr = (turkish,german) => de ? german : turkish;
const names = {
  'Elastik Panel':'Flexpaneel','Akustik Panel':'Akustikpaneel','Akustik Karo':'Akustikfliese',
  'Bakır Rölyef':'Kupferrelief','Gümüş Rölyef':'Silberrelief'
};
const localName = name => de && names[name] || name;
const languageLink=document.querySelector('#language');
const nextLanguage=tr('de','tr');
languageLink.href='?lang='+nextLanguage+'#anasayfa';
languageLink.lang=nextLanguage;
languageLink.textContent=nextLanguage.toUpperCase();
languageLink.title=tr('Deutsch','Türkçe');
languageLink.setAttribute('aria-label',languageLink.title);
try {localStorage.setItem('decolux-language',tr('tr','de'))} catch {}
if(de){
 document.documentElement.lang='de';
 document.title='Decolux — Wand- und Akustikpaneele 2026';
 document.querySelector('meta[name=description]').content='Entdecken Sie Wandverkleidungen, Akustikpaneele und 3D-Oberflächen von Decolux. Fragen Sie Ihr Wunschmodell direkt per WhatsApp an.';
 const labels={
  '#nav>a:first-child':'Startseite','#categories':'Kollektionen','#nav>a[href="#ilham"]':'Inspiration',
  '#nav>a:last-child':'Über uns','.intro .eyebrow':'Kollektion 2026','#discover':'Kollektion entdecken',
  '#koleksiyon .eyebrow':'Produktauswahl','#koleksiyon h2':'Kollektionen','#searchBar':'Produktsuche',
  '.more':'Mehr anzeigen','#ilham .eyebrow':'Raumideen','#hakkimizda .eyebrow':'Über Decolux',
  '#hakkimizda h2':'Mehr als Wände',
  '#hakkimizda p':'Bei Decolux entwerfen wir dekorative Wandverkleidungen und Akustikpaneele. Unsere Kollektion 2026 verbindet warme Holztöne und Steinmuster mit Reliefs, die sich im wechselnden Licht verwandeln.',
  '#hakkimizda p+p':'Schreiben Sie uns. Gemeinsam finden wir die passende Oberfläche für Ihren Raum.',
  '#hakkimizda a':'Kontakt per WhatsApp','footer a:last-child':'Nach oben ↑'
 };
 for (const [selector,label] of Object.entries(labels)){
  const node=document.querySelector(selector);
  [...node.childNodes].find(n=>n.nodeType===3 && n.textContent.trim()).textContent=label;
 }
 document.querySelector('h1').innerHTML='Räume mit<br><em>Charakter.</em>';
 document.querySelector('#ilham h2').innerHTML='Unsere <em>Galerie</em>';
 document.querySelector('#hakkimizda img').alt='Holzwand und terrakottafarbener Sessel';
 for(const [selector,label] of Object.entries({'#anasayfa':'Raumideen','#find':'Produktsuche','#hamburger':'Menü','.back':'Vorheriger Raum','.next':'Nächster Raum','.scroll':'Nach unten scrollen'})){
  document.querySelector(selector).setAttribute('aria-label',label);
 }
}
