(function(){

/* Rose des icônes : filtre SVG qui remplit la silhouette en #E8007A (les détails intérieurs sont
   transparents, ils restent). Remplace la chaîne invert/sepia/hue-rotate, rendue rouge par Safari iOS. */
document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><filter id="tz-pink" color-interpolation-filters="sRGB"><feFlood flood-color="#E8007A"/><feComposite in2="SourceAlpha" operator="in"/></filter></svg>');

var cur=document.getElementById('cur');
var REDUCED_MOTION=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/* « réduire les animations » activé : on rend aussi le curseur natif (taille système respectée) */
if(REDUCED_MOTION)document.documentElement.classList.add('native-cursor');

/* ══ Langue FR / EN ═══════════════════════════════════════════════════════
   Choix mémorisé ; par défaut, anglais pour les navigateurs non francophones.
   Changer de langue recharge la page (boot express). */
var TZ=window.TZ||{};
var LANG=(navigator.language||'fr').toLowerCase().indexOf('fr')===0?'fr':'en';
try{var _sl=localStorage.getItem('tz-lang');if(_sl==='fr'||_sl==='en')LANG=_sl;}catch(e){}
/* ?lang=en ou ?lang=fr dans l'adresse : prioritaire (liens partagés, moteurs de recherche) */
var _ql=(location.search.match(/[?&]lang=(fr|en)\b/)||[])[1];
if(_ql){LANG=_ql;try{localStorage.setItem('tz-lang',_ql);}catch(e){}}
document.documentElement.lang=LANG;
function T(fr,en){return LANG==='en'?en:fr;}
function C(obj){return obj?(obj[LANG]||obj.fr):null;}
function setLang(l){
  try{localStorage.setItem('tz-lang',l);sessionStorage.setItem('tz-boot','1');}catch(e){}
  if(/[?&]lang=/.test(location.search)){location.search=location.search.replace(/([?&]lang=)(fr|en)/,'$1'+l);return;}
  location.reload();
}
/* Textes des projets en anglais (les champs absents restent en français) */
var PROJECTS_EN={
 'pw-carrousel-macabre':{tagline:'Surrealist film, 1’46',disciplines:'Film · Motion',desc:'Surrealist film, 2026. Lost work.'}
};
var SEP_EN={'Affiches':'Posters','Affiche':'Poster','Bibliothèques':'Libraries','Billetterie':'Ticketing','Réseaux sociaux':'Social media'};
function sepLabel(l){return LANG==='en'&&SEP_EN[l]?SEP_EN[l]:l;}
function L(p,field){
  if(LANG==='en'&&PROJECTS_EN[p.id]&&PROJECTS_EN[p.id][field])return PROJECTS_EN[p.id][field];
  return p[field];
}
/* Textes fixes du HTML : français → anglais */
var STATIC_EN={
 'Print & Affiches':'Print & Posters','Fichier':'File','Affichage':'View','Aide':'Help','0 objet(s)':'0 item(s)',
 'Direction Artistique':'Art Direction','DA · Son':'Art direction · Sound','Direction Art.':'Art Direction',
 'Graphiste & directeur artistique':'Graphic designer & art director',
 'Montpellier':'Montpellier, France','Profil':'Profile',
 '"J\'utilise le graphisme pour construire des mondes."':'"I use graphic design to build worlds."',
 'Le monde brûle, et je dois faire un portfolio pour l\'école. Je suis en freelance — mais je choisis mes projets. Je m\'investis uniquement dans ce qui a du fond.':'The world is burning, and I have to make a portfolio for school. I work freelance — but I pick my projects. I only commit to work that means something.',
 'Prestations':'Services','DA · Graphisme · Print · Mode & Upcycling · Scéno · Web':'Art direction · Graphic design · Print · Fashion & upcycling · Set design · Web',
 'Formation':'Education','ESDAC · LISAA · ERB — Beaux-Arts royaux de Bruxelles':'ESDAC · LISAA · ERB — Royal Academy of Fine Arts, Brussels',
 'Outils':'Tools','Raccourcis clavier':'Keyboard shortcuts','Éléments cachés':'Hidden things','Disponible':'Available',
 'Corbeille':'Recycle Bin','Version simple':'Simple version','English version':'Version française','Fermer tout':'Close all',
 'Appuie sur une touche pour continuer':'Press any key to continue','☰ Liste':'☰ List','🖥 Bureau':'🖥 Desktop',
 '♛︎ Direction artistique':'♛︎ Art direction','↺︎ Rafraîchir':'↺︎ Refresh',
 'Le Monde Tchoupiz — Avertissement':'Le Monde Tchoupiz — Warning','Êtes-vous encore là ?':'Are you still there?',
 'Ce bureau est en veille.':'This desktop is on standby.','Toute inactivité prolongée':'Any prolonged inactivity','sera sanctionnée.':'will be punished.',
 'Le Monde Tchoupiz — Système v2.0':'Le Monde Tchoupiz — System v2.0',
 'Identité · Édition · Affiche':'Identity · Publishing · Posters','Mode · Upcycling · Costume':'Fashion · Upcycling · Costume',
 'Direction artistique · Branding':'Art direction · Branding','Vidéo · Animation · Motion':'Video · Animation · Motion',
 'Hugo Galtier d\'Auriac — DA & Graphiste':'Hugo Galtier d\'Auriac — Art director & designer',
 'Commence par là':'Start here','Travaillons ensemble':'Let\'s work together','Parcours & expériences':'Background & experience',
 'Croquis & pistes abandonnées':'Sketches & rejected drafts','Hugo Galtier d\'Auriac — Graphiste & DA':'Hugo Galtier d\'Auriac — Graphic designer & AD','Couper le son':'Mute','LISEZ-MOI.txt':'README.txt'
};
/* About, onglet Profil : texte de Tchoupiz (content.js, TZ.about) */
(function(){
  var el=document.getElementById('wa-about-txt'),t=C(TZ.about);
  if(!el||!t)return;
  el.innerHTML=t.split(/\n\s*\n/).map(function(p){return '<p style="margin:0 0 .7em">'+p.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\n/g,'<br>')+'</p>';}).join('');
})();
function translateStatic(root){
  if(LANG!=='en')return;
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null);
  var n;while((n=w.nextNode())){
    var t=n.nodeValue.trim();
    if(t&&STATIC_EN[t])n.nodeValue=n.nodeValue.replace(t,STATIC_EN[t]);
  }
  root.querySelectorAll('[data-tip],[title],[aria-label]').forEach(function(el){
    ['data-tip','title','aria-label'].forEach(function(a){var v=el.getAttribute(a);if(v&&STATIC_EN[v])el.setAttribute(a,STATIC_EN[v]);});
  });
}
translateStatic(document.body);
if(LANG==='en'){
  document.title="Hugo Galtier d'Auriac — Graphic designer & art director, Montpellier · Le Monde Tchoupiz";
  var _m=function(sel,v){var e=document.querySelector(sel);if(e)e.setAttribute('content',v);};
  var _d="Hugo Galtier d'Auriac, graphic designer and art director based in Montpellier, France: visual identity, posters, textile and upcycling, motion, web. A portfolio shaped like a desktop, haunted by Tchoupiz.";
  _m('meta[name="description"]',_d);_m('meta[property="og:description"]',_d);
  _m('meta[property="og:title"]',"Le Monde Tchoupiz — Hugo Galtier d'Auriac, graphic designer & art director");
  _m('meta[property="og:locale"]','en_GB');
  /* la version anglaise est sa propre page canonique (sinon Google l'ignore) */
  if(/[?&]lang=en\b/.test(location.search)){var _c=document.querySelector('link[rel="canonical"]');if(_c)_c.href='https://tchoupizebre.github.io/bureau-baroque/?lang=en';_m('meta[property="og:url"]','https://tchoupizebre.github.io/bureau-baroque/?lang=en');}
}
(function(){
  var other=LANG==='en'?'fr':'en';
  ['tbar-lang','mb-lang'].forEach(function(id){
    var b=document.getElementById(id);if(!b)return;
    b.textContent=other.toUpperCase();
    var lbl=LANG==='en'?'Version française':'English version';
    b.setAttribute('aria-label',lbl);b.title=lbl;
    b.addEventListener('click',function(e){e.stopPropagation();setLang(other);});
  });
  var sl=document.getElementById('sm-lang');
  if(sl)sl.addEventListener('click',function(){setLang(other);});
})();

/* ══ Version simple (liste) sur ordinateur ════════════════════════════════ */
function setSimple(on){
  document.documentElement.classList.toggle('simple-mode',on);
  try{sessionStorage.setItem('tz-simple',on?'1':'0');}catch(e){}
  window.scrollTo(0,0);
}
try{if(sessionStorage.getItem('tz-simple')==='1')document.documentElement.classList.add('simple-mode');}catch(e){}
['tbar-simple','sm-simple'].forEach(function(id){
  var b=document.getElementById(id);if(b)b.addEventListener('click',function(e){e.stopPropagation();setSimple(true);});
});
(function(){var b=document.getElementById('mb-desk');if(b)b.addEventListener('click',function(){setSimple(false);});})();

/* ══ Fenêtres « système » : LISEZ-MOI, Contact, CV, Corbeille ═════════════ */
function mailHref(subject){
  var e=(TZ.contact&&TZ.contact.email)||{user:'tchoupi.zebre',domain:'gmail.com'};
  return 'mailto:'+e.user+'@'+e.domain+(subject?'?subject='+encodeURIComponent(subject):'');
}
function sysWin(id,icon,title,w,h,bodyHTML,status){
  var win=document.createElement('div');
  win.className='win sys-win';win.id=id;
  win.style.cssText='width:'+w+'px;height:'+h+'px;top:90px;left:200px';
  win.innerHTML='<div class="wtb"><div class="wtb-icon"><img alt="" src="'+icon+'"></div><span class="wtitle">'+title+'</span>'+
    '<button class="wbtn wmax" data-w="'+id+'">□</button><button class="wbtn wclose" data-w="'+id+'">✕</button></div>'+
    '<div class="wmenu"><span class="wmenu-item">'+T('Fichier','File')+'</span><span class="wmenu-item">'+T('Édition','Edit')+'</span><span class="wmenu-item">'+T('Aide','Help')+'</span></div>'+
    '<div class="sys-body" id="'+id+'-body">'+bodyHTML+'</div>'+
    (status?'<div class="wexplorer-status"><div class="wexplorer-status-panel" style="flex:1">'+status+'</div></div>':'')+
    '<div class="wrz"></div>';
  document.getElementById('desk').appendChild(win);
  return win;
}
/* Visites : compte une fois par session (pour « Tu es revenu ») */
var TZ_VISITS=(function(){try{var n=+localStorage.getItem('tz-visits')||0;if(!sessionStorage.getItem('tz-visit-counted')){n++;localStorage.setItem('tz-visits',n);sessionStorage.setItem('tz-visit-counted','1');}return n;}catch(e){return 1;}})();
function readmeHTML(){
  var r=C(TZ.readme)||{};var hz=C(TZ.haunt)||{};
  var feat=(TZ.featured||[]).map(function(id){
    var p=PROJECTS.find(function(x){return x.id===id;});
    return p?'<a href="#" class="rm-link" data-proj="'+p.id+'">→ '+L(p,'title')+'</a> <span class="rm-dim">— '+L(p,'tagline')+'</span>':'';
  }).filter(Boolean).join('\n');
  function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;');}
  return '<pre class="notepad">'+esc(r.hello)+'\n\n'+(r.story?esc(r.story)+'\n\n':'')+(feat?esc(r.start)+'\n'+feat+'\n\n':'')+
    (r.about?'<a href="#" class="rm-link" data-win="wa">'+esc(r.about)+'</a>\n':'')+
    (r.cv?'<a href="#" class="rm-link" data-win="wcv">'+esc(r.cv)+'</a>\n':'')+
    '<a href="#" class="rm-link" data-win="wc">'+esc(r.contact)+'</a>\n\n'+
    (TZ_VISITS>1&&hz.back?'<span class="tz-back">'+esc(hz.back)+'</span>\n\n':'')+
    '<span class="rm-dim">'+esc(r.tip)+'</span></pre>';
}
/* LISEZ-MOI version téléphone : présentation et liens d'abord, histoire repliée */
function readmeMobileHTML(){
  var r=C(TZ.readme)||{};var hz=C(TZ.haunt)||{};
  function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;');}
  return '<pre class="notepad">'+esc(r.hello)+'\n\n'+
    (r.about?'<a href="#" class="rm-link" data-win="wa">'+esc(r.about)+'</a>\n':'')+
    (r.cv?'<a href="#" class="rm-link" data-win="wcv">'+esc(r.cv)+'</a>\n':'')+
    '<a href="#" class="rm-link" data-win="wc">'+esc(r.contact)+'</a>'+
    (TZ_VISITS>1&&hz.back?'\n\n<span class="tz-back">'+esc(hz.back)+'</span>':'')+'</pre>'+
    (r.story?'<details class="rm-story"><summary>'+esc(r.more||'')+'</summary><pre class="notepad">'+esc(r.story)+'</pre></details>':'')+
    '<pre class="notepad rm-dim">'+esc(r.tipMobile||r.tip)+'</pre>';
}
function contactHTML(){
  var c=C(TZ.contact)||{};var k=TZ.contact||{};
  return '<div class="ct-wrap">'+
    '<div class="ct-status"><span class="ct-dot"></span>'+(c.status||'')+'</div>'+
    '<div class="ct-h">'+(c.servicesTitle||'')+'</div><div class="ct-tags">'+(c.services||[]).map(function(s){return '<span class="ct-tag">'+s+'</span>';}).join('')+'</div>'+
    '<div class="ct-h">'+(c.forWhoTitle||'')+'</div><p>'+(c.forWho||'')+'</p>'+
    '<div class="ct-h">'+(c.howTitle||'')+'</div>'+String(c.how||'').split(/\n\s*\n/).map(function(t){return '<p>'+t.replace(/\n/g,'<br>')+'</p>';}).join('')+
    '<div class="ct-btns">'+
      '<a class="ct-btn ct-main" href="'+mailHref(T('Projet — via le portfolio','Project — via your portfolio'))+'">✉ '+(c.mail||'Mail')+'</a>'+
      (k.instagram?'<a class="ct-btn" href="'+k.instagram+'" target="_blank" rel="noopener">↗ Instagram</a>':'')+
      (k.linkedin?'<a class="ct-btn" href="'+k.linkedin+'" target="_blank" rel="noopener">↗ LinkedIn</a>':'')+
      '<a class="ct-btn" href="#" data-win="wcv">📄 '+(c.cv||'CV')+'</a>'+
    '</div></div>';
}
function cvUrl(){return typeof TZ.cv==='string'?TZ.cv:C(TZ.cv);}
function cvHTML(){
  var cv=cvUrl();
  if(cv){
    return '<div class="cv-wrap"><object class="cv-frame" data="'+cv+'#navpanes=0&view=FitH" type="application/pdf"><p class="cv-empty">'+T('Aperçu indisponible dans ce navigateur.','Preview not available in this browser.')+'</p></object>'+
      '<div class="ct-btns"><a class="ct-btn ct-main" href="'+cv+'" download>⬇ '+T('Télécharger le CV','Download CV')+'</a><a class="ct-btn" href="'+cv+'" target="_blank" rel="noopener">↗ '+T('Ouvrir dans un onglet','Open in a new tab')+'</a></div></div>';
  }
  return '<div class="cv-wrap"><p class="cv-empty">'+T('Le CV est en cours de mise à jour.<br>Écris-moi, je te l\'envoie directement.','My CV is being updated.<br>Drop me a line and I\'ll send it over.')+'</p>'+
    '<div class="ct-btns"><a class="ct-btn ct-main" href="'+mailHref(T('Demande de CV','CV request'))+'">✉ '+T('Demander le CV','Ask for my CV')+'</a></div></div>';
}
/* Projets archivés : ils quittent leur dossier et vivent dans la Corbeille (content.js, TZ.archive) */
function isArchived(p){return !!(p&&(TZ.archive||[]).indexOf(p.id)!==-1);}
function projHome(p){return isArchived(p)?'wbin':p.cat;}
function archivedProjects(){return PROJECTS.filter(isArchived);}
function binCount(){return (TZ.bin||[]).length+archivedProjects().length;}
function binHTML(){
  var items=TZ.bin||[],arch=archivedProjects();
  if(!items.length&&!arch.length)return '<div class="bin-empty">'+T('La corbeille est vide.<br><span class="rm-dim">(Pour l\'instant.)</span>','The recycle bin is empty.<br><span class="rm-dim">(For now.)</span>')+'</div>';
  return '<div class="wcat-explorer bin-grid">'+arch.map(function(p){
    var fi=p.media&&p.media.find(function(m){return m.t==='img'||m.poster;});
    return '<div class="wcat-icon bin-proj" tabindex="0" role="button" data-proj="'+p.id+'" aria-label="'+escAttr(T('Ouvrir le projet ','Open project ')+L(p,'title'))+'">'+
      (fi?'<img alt="" loading="lazy" src="'+thumbUrl(fi.poster||fi.src)+'" style="width:72px;height:auto;object-fit:contain;display:block;margin:0 auto 4px">':'')+
      '<span>'+L(p,'title')+'</span></div>';
  }).join('')+items.map(function(it){
    var lbl=C(it)||'';
    return '<div class="wcat-icon bin-item" tabindex="0" role="button" data-src="'+it.src+'"><img alt="'+escAttr(lbl)+'" loading="lazy" src="'+it.src+'" style="width:72px;height:72px;object-fit:cover;display:block;margin:0 auto 4px"><span>'+lbl+'</span></div>';
  }).join('')+'</div>';
}
/* Icônes système groupées comme sur un bureau Windows pas rangé : une colonne posée
   sur la zone blanche sous le cœur (x 210-335, y 240-650 dans bb-background 1366×768),
   dans un ordre tiré au hasard, chaque icône légèrement décalée (jamais deux fois pareil).
   Le fond est en background-size:cover centré. */
var SYS_ICON_COLUMN={x:275,y0:292,step:100,jx:12,jy:6};
var sysIconSpots=null;
function pickSysIconSpots(){
  var icons=Array.prototype.slice.call(document.querySelectorAll('#icons-right .icon'));
  for(var i=icons.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=icons[i];icons[i]=icons[j];icons[j]=t;}
  var c=SYS_ICON_COLUMN;sysIconSpots={};
  icons.forEach(function(ic,k){
    sysIconSpots[ic.dataset.win]=[c.x+(Math.random()*2-1)*c.jx,c.y0+k*c.step+(Math.random()*2-1)*c.jy];
  });
}
function placeSysIcons(){
  if(!sysIconSpots)pickSysIconSpots();
  var W=window.innerWidth,H=window.innerHeight,BW=1366,BH=768;
  var s=Math.max(W/BW,H/BH),ox=(W-BW*s)/2,oy=(H-BH*s)/2;
  document.querySelectorAll('#icons-right .icon').forEach(function(ic){
    var spot=sysIconSpots[ic.dataset.win];if(!spot)return;
    var x=ox+spot[0]*s,y=oy+spot[1]*s;
    /* garde l'icône dans l'écran, à droite de la colonne d'icônes de gauche (118px)
       et au-dessus de la barre des tâches et du bandeau. Sur un écran 4:3, le fond est
       rogné sur les côtés : la colonne vient alors se ranger juste à côté. */
    var lc=document.getElementById('icons'),minX=lc&&lc.offsetWidth?lc.getBoundingClientRect().right+64:182;
    x=Math.min(Math.max(x,minX),W-60);
    ic._x=x;ic._y=y;
  });
  /* écran bas (iPhone en paysage, petite fenêtre) : si la colonne déborde, on la resserre ;
     si elle ne tient toujours pas, elle passe sur deux colonnes */
  var ics=[].slice.call(document.querySelectorAll('#icons-right .icon')).filter(function(ic){return ic._y!==undefined&&ic.offsetHeight;});
  ics.sort(function(a,b){return a._y-b._y;});
  var n=ics.length,h=n?Math.max.apply(null,ics.map(function(ic){return ic.offsetHeight;})):0,T=8+h/2,B=H-52-6-h/2;
  if(n&&(ics[0]._y<T||ics[n-1]._y>B)){
    var step=n>1?(ics[n-1]._y-ics[0]._y)/(n-1):0,fit=n>1?(B-T)/(n-1):0;
    if(n===1||fit>=h+2){
      step=Math.min(Math.max(step,h+2),fit);
      var y0=Math.min(Math.max(ics[0]._y,T),B-(n-1)*step);
      ics.forEach(function(ic,k){ic._y=y0+k*step;});
    }else{
      var rows=Math.ceil(n/2),st=rows>1?Math.min(h+12,(B-T)/(rows-1)):0;
      ics.forEach(function(ic,k){var r=Math.floor(k/2);ic._y=T+r*st;if(k%2)ic._x+=ic.offsetWidth+6;});
    }
  }
  ics.forEach(function(ic){
    ic.style.left=Math.round(Math.min(ic._x,W-ic.offsetWidth/2-4)-ic.offsetWidth/2)+'px';ic.style.top=Math.round(ic._y-ic.offsetHeight/2)+'px';
  });
}
function buildSysWins(){
  if(document.getElementById('wr'))return;
  sysWin('wr','assets/ui/bb-icone-lisezmoi.png',T('LISEZ-MOI.txt — Bloc-notes','README.txt — Notepad'),500,Math.min(500,innerHeight-120),readmeHTML(),T('Ligne 1, col 1','Ln 1, Col 1'));
  sysWin('wc','assets/ui/bb-icone-contact.png','Contact.exe',480,470,contactHTML());
  var hz=C(TZ.haunt)||{};
  sysWin('wghost','assets/ui/bb-logo-clown.png',(hz.ghostName||'ne_pas_ouvrir.txt')+T(' — Bloc-notes',' — Notepad'),400,260,'<pre class="notepad" id="wghost-txt"></pre>');
  sysWin('wcv','assets/ui/bb-icone-cv.png','CV.pdf',cvUrl()?620:420,cvUrl()?Math.min(760,innerHeight-110):240,cvHTML());
  var nb=binCount();
  sysWin('wbin','assets/ui/bb-icone-corbeille.png',T('Corbeille','Recycle Bin'),520,380,binHTML(),
    nb+T(' objet',' item')+(nb!==1?'s':'')+(nb?'':' — <a href="#" id="bin-empty-btn" class="bin-empty-btn">'+T('Vider la corbeille','Empty Recycle Bin')+'</a>'));
  /* liens internes (projets / fenêtres) dans ces fenêtres */
  document.getElementById('desk').addEventListener('click',function(e){
    var a=e.target.closest('.sys-win [data-proj], .sys-win [data-win]');
    if(!a)return;
    e.preventDefault();
    if(a.dataset.proj)openProject(a.dataset.proj);else openW(a.dataset.win);
  });
  document.querySelectorAll('.bin-item').forEach(function(it){
    it.addEventListener('click',function(){openLightbox(it.dataset.src);});
    it.addEventListener('keydown',function(e){if(e.key==='Enter')openLightbox(it.dataset.src);});
  });
  var eb=document.getElementById('bin-empty-btn');
  if(eb)eb.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();
    errWin({ttl:T('Corbeille','Recycle Bin'),msg:T('Impossible de vider la corbeille : ces fichiers ont une valeur sentimentale.','Cannot empty the Recycle Bin: these files have sentimental value.'),ico:'warn',x:innerWidth/2-140,y:innerHeight/2-80});
  });
}

/* ══ Étude de cas d'un projet (si renseignée dans content.js) ═════════════ */
function caseHTML(p,cls){
  var c=TZ.cases&&TZ.cases[p.id]?C(TZ.cases[p.id]):null;
  if(!c)return '';
  var rows=[['brief',T('Le brief','The brief')],['role',T('Mon rôle','My role')],['process',T('Démarche','Process')],['result',T('Résultat','Outcome')]]
    .filter(function(r){return c[r[0]]&&String(c[r[0]]).trim();})
    .map(function(r){return '<div class="'+cls+'-row"><div class="'+cls+'-k">'+r[1]+'</div><div class="'+cls+'-v">'+c[r[0]]+'</div></div>';});
  return rows.length?'<div class="'+cls+'">'+rows.join('')+'</div>':'';
}

/* Trail magenta — 8 cercles décroissants */
var TRAIL_LEN=8;
var trailEls=[];
for(var i=0;i<TRAIL_LEN;i++){
var t=document.createElement('div');
t.className='cur-dot'; /* masqué sur mobile par la règle CSS existante */
var sz=Math.round(14-i*1.4);
t.style.cssText='position:fixed;pointer-events:none;z-index:9996;border-radius:50%;width:'+sz+'px;height:'+sz+'px;background:#E8007A;opacity:'+(0.38-i*0.04)+';transform:translate(-50%,-50%);transition:none';
document.body.appendChild(t);
trailEls.push({el:t,x:0,y:0});
}

var mx=0,my=0;
/* traînée : la boucle ne tourne que pendant que les points rattrapent la souris */
var trailOn=false;
document.addEventListener('mousemove',function(e){
mx=e.clientX;my=e.clientY;
cur.style.left=mx+'px';cur.style.top=my+'px';
if(!trailOn&&!REDUCED_MOTION&&window.innerWidth>768){trailOn=true;requestAnimationFrame(trail);}
});
if(REDUCED_MOTION)trailEls.forEach(function(t){t.el.style.display='none'});
function trail(){
/* each trail dot follows the previous with lag */
trailEls[0].x+=(mx-trailEls[0].x)*.35;
trailEls[0].y+=(my-trailEls[0].y)*.35;
for(var i=1;i<TRAIL_LEN;i++){
trailEls[i].x+=(trailEls[i-1].x-trailEls[i].x)*.4;
trailEls[i].y+=(trailEls[i-1].y-trailEls[i].y)*.4;
}
trailEls.forEach(function(t){t.el.style.left=t.x+'px';t.el.style.top=t.y+'px'});
var last=trailEls[TRAIL_LEN-1];
if(Math.abs(last.x-mx)<.5&&Math.abs(last.y-my)<.5){trailOn=false;return;}
requestAnimationFrame(trail);
}

document.querySelectorAll('.icon,.tbtn,.wclose,.ci,.wrz,.ilbl a').forEach(function(el){
el.addEventListener('mouseenter',function(){cur.style.transform='translate(-51.3%,-23.7%) scale(1.4)'});
el.addEventListener('mouseleave',function(){cur.style.transform='translate(-51.3%,-23.7%) scale(1)'})
});

var _ac=null;
/* Son coupé : mémorisé d'une visite à l'autre. Couper suspend tout le son WebAudio
   (ambiance CRT, bips, carillon) et le screamer. */
var MUTED=false;
try{MUTED=localStorage.getItem('tz-mute')==='1';}catch(e){}
function getAC(){
  if(!_ac)_ac=new(window.AudioContext||window.webkitAudioContext)();
  if(MUTED&&_ac.state==='running')_ac.suspend();
  /* Chrome crée le contexte audio « en pause » tant qu'il n'y a pas eu de clic :
     on le relance dès qu'on en a le droit, sinon le site resterait muet */
  else if(!MUTED&&_ac.state==='suspended')_ac.resume();
  return _ac;
}
/* premier clic, touche ou toucher : on (re)lance le son si l'utilisateur ne l'a pas coupé */
['pointerdown','keydown','touchstart'].forEach(function(ev){
  document.addEventListener(ev,function unlock(){
    document.removeEventListener(ev,unlock,true);
    if(_ac&&!MUTED&&_ac.state==='suspended')_ac.resume();
  },true);
});
function setMuted(m){
  MUTED=m;
  try{localStorage.setItem('tz-mute',m?'1':'0');}catch(e){}
  if(_ac){if(m)_ac.suspend();else _ac.resume();}
  var b=document.getElementById('tbar-mute');
  if(b){b.textContent=m?'🔇':'🔊';b.classList.toggle('off',m);
    b.setAttribute('aria-label',m?T('Rétablir le son','Unmute'):T('Couper le son','Mute'));b.title=b.getAttribute('aria-label');}
}
(function(){
  var b=document.getElementById('tbar-mute');
  if(b)b.addEventListener('click',function(e){e.stopPropagation();setMuted(!MUTED);});
  setMuted(MUTED);
  /* adresse e-mail reconstituée au chargement : absente du HTML brut, donc invisible pour les robots à spam */
  var c=document.getElementById('tbar-contact');
  if(c&&c.dataset.u)c.href='mailto:'+c.dataset.u+'@'+c.dataset.d;
  document.querySelectorAll('a[data-mail-u]').forEach(function(a){
    a.href='mailto:'+a.dataset.mailU+'@'+a.dataset.mailD+(a.dataset.mailQ||'');
  });
})();

/* CRT ambiance glitchée — démarre au premier clic utilisateur (pas sur mobile) */
var _crtStarted=false;
function startCRT(){
  if(_crtStarted||window.innerWidth<=768)return;
  _crtStarted=true;
  try{
    var ac=getAC();

    /* master gain — contrôle global pour les glitches */
    var master=ac.createGain();master.gain.value=1;
    master.connect(ac.destination);

    /* bruit blanc filtré — texture phosphore */
    var buf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);
    var d=buf.getChannelData(0);
    for(var i=0;i<d.length;i++)d[i]=(Math.random()*2-1);
    var src=ac.createBufferSource();
    src.buffer=buf;src.loop=true;
    var hp=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=7000;hp.Q.value=0.8;
    var lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=13000;lp.Q.value=0.4;
    var gNoise=ac.createGain();gNoise.gain.value=0.001;
    src.connect(hp);hp.connect(lp);lp.connect(gNoise);gNoise.connect(master);
    src.start();

    /* hum 60Hz instable — transformateur qui fatigue */
    var osc=ac.createOscillator();osc.type='sawtooth';osc.frequency.value=60;
    var osc2=ac.createOscillator();osc2.type='sawtooth';osc2.frequency.value=183;
    var gHum=ac.createGain();gHum.gain.value=0.006;
    var gHum2=ac.createGain();gHum2.gain.value=0.003;
    osc.connect(gHum);gHum.connect(master);
    osc2.connect(gHum2);gHum2.connect(master);
    osc.start();osc2.start();

    /* LFO qui fait wobble le hum — instabilité de freq */
    var lfo=ac.createOscillator();lfo.type='sine';lfo.frequency.value=0.3;
    var lfoG=ac.createGain();lfoG.gain.value=4;
    lfo.connect(lfoG);lfoG.connect(osc.frequency);
    lfo.start();

    /* glitch engine — coupures / surtensions aléatoires */
    function glitch(){
      var t=ac.currentTime;
      var type=Math.random();
      if(type<0.35){
        /* dropout court — coupure brutale */
        var dur=0.04+Math.random()*0.12;
        master.gain.setValueAtTime(1,t);
        master.gain.linearRampToValueAtTime(0,t+0.008);
        master.gain.setValueAtTime(0,t+dur);
        master.gain.linearRampToValueAtTime(1,t+dur+0.012);
      } else if(type<0.6){
        /* surtension — pic de volume */
        master.gain.setValueAtTime(1,t);
        master.gain.linearRampToValueAtTime(1.8+Math.random()*0.6,t+0.015);
        master.gain.exponentialRampToValueAtTime(1,t+0.08);
      } else if(type<0.78){
        /* stutter — micro-répétition */
        var s=0.02+Math.random()*0.04;
        for(var k=0;k<4;k++){
          master.gain.setValueAtTime(k%2===0?1:0,t+k*s);
        }
        master.gain.setValueAtTime(1,t+4*s);
      }
      /* prochain glitch dans 1.5 à 8 secondes */
      setTimeout(glitch, 1500+Math.random()*6500);
    }
    setTimeout(glitch, 800+Math.random()*2000);

  }catch(e){}
}
document.addEventListener('click',startCRT,{once:true});

function sndOpen(){
try{var ac=getAC(),t=ac.currentTime;
[[440,0,.04],[660,.06,.03],[880,.13,.05]].forEach(function(f){
var o=ac.createOscillator(),g=ac.createGain();
o.connect(g);g.connect(ac.destination);
o.type='square';o.frequency.value=f[0];
g.gain.setValueAtTime(0,t+f[1]);
g.gain.linearRampToValueAtTime(.04,t+f[1]+.02);
g.gain.exponentialRampToValueAtTime(.001,t+f[1]+f[2]+.06);
o.start(t+f[1]);o.stop(t+f[1]+f[2]+.1)
})}catch(e){}}

function sndClose(){
try{var ac=getAC(),t=ac.currentTime;
var o=ac.createOscillator(),g=ac.createGain();
o.connect(g);g.connect(ac.destination);
o.type='square';o.frequency.value=330;
o.frequency.linearRampToValueAtTime(180,t+.12);
g.gain.setValueAtTime(.04,t);
g.gain.exponentialRampToValueAtTime(.001,t+.15);
o.start(t);o.stop(t+.18)
}catch(e){}}


function playBip(f){try{var ac=getAC();var o=ac.createOscillator();var g=ac.createGain();o.connect(g);g.connect(ac.destination);o.frequency.value=(typeof f==='number')?f:880;o.type='square';g.gain.setValueAtTime(0.06,ac.currentTime);g.gain.exponentialRampToValueAtTime(0.001,ac.currentTime+0.08);o.start();o.stop(ac.currentTime+0.08);}catch(e){}}

function bootChime(){
try{
var ac=getAC();
var t=ac.currentTime;
[[180,0],[270,.1],[360,.22],[540,.36]].forEach(function(fr){
var o=ac.createOscillator();var g=ac.createGain();
o.connect(g);g.connect(ac.destination);
o.frequency.value=fr[0];o.type='sine';
g.gain.setValueAtTime(0,t+fr[1]);
g.gain.linearRampToValueAtTime(.07,t+fr[1]+.06);
g.gain.exponentialRampToValueAtTime(.001,t+fr[1]+.5);
o.start(t+fr[1]);o.stop(t+fr[1]+.6)
})
}catch(e){}
}

var log=document.getElementById('boot-log');
var bar=document.getElementById('boot-bar');
var pct=document.getElementById('boot-pct');
var msgs=LANG==='en'?[
['Initialising baroque kernel..........',260,'ok'],
['Loading sacred fonts.................',200,'ok'],
['Checking creative modules............',240,'ok'],
['Print ................... LOADED',160,'ok'],
['Upcycling ............... LOADED',160,'ok'],
['Art direction ........... LOADED',180,'ok'],
['Motion .................. LOADED',160,'ok'],
['Web ..................... LOADED',140,'ok'],
['About ................... LOADED',140,'ok'],
['Le Monde Tchoupiz v2.0 — READY',300,'ok']
]:[
['Initialisation du noyau baroque.......',260,'ok'],
['Chargement des polices sacrées........',200,'ok'],
['Vérification des modules créatifs.....',240,'ok'],
['Print ................... CHARGÉ',160,'ok'],
['Upcycling ................. CHARGÉ',160,'ok'],
['Direction artistique .... CHARGÉ',180,'ok'],
['Motion .................. CHARGÉ',160,'ok'],
['Web ................. CHARGÉ',140,'ok'],
['About ................... CHARGÉ',140,'ok'],
['Le Monde Tchoupiz v2.0 — PRÊT',300,'ok']
];
var mi=0;

function typeLine(text,cls,cb){
var ln=document.createElement('div');
log.appendChild(ln);
var i=0;
var iv=setInterval(function(){
var suffix=cls==='ok'&&i>=text.length?' <span class="ok">[ OK ]</span>':'';
ln.innerHTML=text.slice(0,i)+(i<text.length?'<span style="opacity:.4">_</span>':'')+suffix;
i++;
if(i>text.length){clearInterval(iv);setTimeout(cb,40)}
},5)
}

function nextMsg(){
if(bootSkipped)return;
if(mi>=msgs.length){setTimeout(launch,300);return}
var m=msgs[mi++];
var p=Math.round(mi/msgs.length*100);
bar.style.width=p+'%';
pct.textContent=p+'%';
setTimeout(function(){typeLine(m[0],m[2],nextMsg)},Math.round(m[1]*.35))
}

/* Boot : complet à la 1re visite de la session, express ensuite.
   Un clic ou une touche le passe à tout moment. */
var bootSkipped=false,launched=false,seenBoot=false;
try{seenBoot=sessionStorage.getItem('tz-boot')==='1';sessionStorage.setItem('tz-boot','1');}catch(e){}
function skipBoot(){
if(bootSkipped||launched)return;
bootSkipped=true;
bar.style.width='100%';pct.textContent='100%';
launch();
}
(function(){
var hint=document.createElement('div');
hint.id='boot-skip';
hint.textContent=T('Clic ou touche pour passer','Click or press a key to skip');
hint.style.cssText='margin-top:14px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.35);text-align:right';
document.getElementById('boot-inner').appendChild(hint);
var bootEl=document.getElementById('boot');
bootEl.addEventListener('click',skipBoot);
document.addEventListener('keydown',function k(){document.removeEventListener('keydown',k);skipBoot();});
})();

setTimeout(function(){
document.getElementById('boot-flicker').style.display='none';
if(seenBoot||REDUCED_MOTION){skipBoot();return;}
/* téléphone : démarrage écourté (1 s), on vient souvent d'Instagram */
if(window.innerWidth<=768)setTimeout(skipBoot,1000);
bootChime();
nextMsg()
},380);

function launch(){
if(launched)return;
launched=true;
var boot=document.getElementById('boot');
var desk=document.getElementById('desk');
boot.style.transition='opacity .7s ease';
boot.style.opacity='0';
document.getElementById('boot-scan').style.transition='opacity .7s ease';
document.getElementById('boot-scan').style.opacity='0';
setTimeout(function(){
boot.style.display='none';
desk.style.display='block';
/* Effets permanents (grain, variation de police, projecteur) : coupés si le visiteur
   a demandé « réduire les animations », et sur mobile où ils vident la batterie */
var calm=REDUCED_MOTION||window.innerWidth<=768;
/* grain : le canvas #grain est masqué en CSS, on ne le calcule plus */
initDesk();
/* 1re visite sur ordinateur : LISEZ-MOI.txt s'ouvre tout seul pour guider */
if(!seenBoot&&window.innerWidth>768&&!location.hash&&!document.documentElement.classList.contains('simple-mode'))
  setTimeout(function(){openW('wr');},900);
if(!calm)initBdVary();
initRageClick();
initScramble();
if(!calm)initSpotlight();
/* Onboarding hint — disparaît après 5s ou au premier clic */
setTimeout(function(){
  if(window.innerWidth<=768||document.documentElement.classList.contains('simple-mode'))return;
  var hint=document.createElement('div');
  hint.id='hint-boot';
  hint.innerHTML=T('CLIC <span style="opacity:.5">→</span> ouvrir &nbsp;·&nbsp; <span style="opacity:.5">←→</span> naviguer &nbsp;·&nbsp; <span style="opacity:.5">↑↓</span> changer de catégorie','CLICK <span style="opacity:.5">→</span> open &nbsp;·&nbsp; <span style="opacity:.5">←→</span> browse &nbsp;·&nbsp; <span style="opacity:.5">↑↓</span> switch category');
  hint.style.cssText='position:fixed;bottom:56px;left:50%;transform:translateX(-50%);background:rgba(10,10,10,.88);border:1px solid rgba(232,0,122,.4);padding:6px 16px;font-family:ltr-ncnd-variable,sans-serif;font-size:10px;font-variation-settings:\'wght\' 500;letter-spacing:.12em;color:rgba(255,255,255,.6);text-transform:uppercase;white-space:nowrap;z-index:800;pointer-events:none;transition:opacity .6s';
  document.body.appendChild(hint);
  var fadeHint=function(){hint.style.opacity='0';setTimeout(function(){hint.remove();},700);};
  setTimeout(fadeHint,5000);
  document.addEventListener('mousedown',fadeHint,{once:true});
},2800);
document.dispatchEvent(new Event('tz-launched'));
},720)
}

function initBdVary(){
  /* Variation aléatoire indépendante par élément BD Terminal VF */
  var els=Array.from(document.querySelectorAll(
    '.wstat-line,.wstatusbar,.tbtn,.wcat-hint,.wcar-count,.wcar-loader-txt,#boot-log,#boot-sub,.wcat-dl-txt,.wcat-dl-pct'
  ));
  function varyEl(el){
    var wdth=62+Math.random()*26;   /* 62–88 */
    var wght=340+Math.random()*100; /* 340–440 */
    el.style.fontVariationSettings='"wdth" '+wdth.toFixed(1)+',"wght" '+wght.toFixed(1);
    setTimeout(function(){varyEl(el)},80+Math.random()*340);
  }
  els.forEach(function(el){
    setTimeout(function(){varyEl(el)},Math.random()*600);
  });
}

function initScramble(){
  var CHARS='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&!?';
  function scramble(el){
    var orig=el.dataset.orig||(el.dataset.orig=el.textContent);
    var steps=8,step=0;
    clearInterval(el._scr);
    el._scr=setInterval(function(){
      if(step>=steps){clearInterval(el._scr);el.textContent=orig;return;}
      el.textContent=orig.split('').map(function(c,i){
        return i<Math.floor(orig.length*step/steps)?orig[i]:CHARS[Math.floor(Math.random()*CHARS.length)];
      }).join('');
      step++;
    },38);
  }
  function restore(el){
    clearInterval(el._scr);
    el.textContent=el.dataset.orig||el.textContent;
  }
  document.addEventListener('mouseover',function(e){
    var t=e.target.closest('.wlist-item,.ilbl,.win-fbtn');
    if(t)scramble(t);
  });
  document.addEventListener('mouseout',function(e){
    var t=e.target.closest('.wlist-item,.ilbl,.win-fbtn');
    if(t)restore(t);
  });
}

function openLightbox(src){
  var lb=document.getElementById('lightbox');
  if(!lb){
    lb=document.createElement('div');lb.id='lightbox';
    var li=document.createElement('img');lb.appendChild(li);
    lb.addEventListener('click',function(){lb.classList.remove('on');});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on');});
    document.body.appendChild(lb);
  }
  lb.querySelector('img').src=src;
  lb.classList.add('on');
}
function initSpotlight(){
  var spot=document.createElement('div');
  spot.id='desk-spotlight';
  spot.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:1;transition:opacity .4s';
  document.getElementById('desk').appendChild(spot);
  var mx=window.innerWidth/2,my=window.innerHeight/2;
  function update(){
    spot.style.background='radial-gradient(circle 280px at '+mx+'px '+my+'px,rgba(232,0,122,.07) 0%,transparent 70%)';
  }
  document.addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;update();});
  update();
}

/* ══ Fenêtres d'erreur Windows 98 (icônes Tchoupiz magenta, assets/ui/err/) ══ */
var ERR_ICO={x:1,warn:1,info:1,ask:1};
function errIconHTML(ico){
  ico=ERR_ICO[ico]?ico:'x';
  return '<img class="rage-ico" alt="" width="40" height="40" draggable="false" src="assets/ui/err/'+ico+'.png">';
}
/* rythme « humain » : délais irréguliers, rafales de fenêtres qui tombent ensemble.
   start = premier délai (ms), end = délai minimal, n = nombre de fenêtres */
function chaosDelay(i,n,start,end){
  if(i>1&&Math.random()<.3)return 0;
  var base=start*Math.pow(end/start,i/Math.max(1,n-1));
  return Math.round(base*(.35+Math.random()*1.3));
}
function errEsc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
/* o : {ttl, msg, ico:'x'|'warn'|'info'|'ask', x, y, z, btn, onOk, cls, move} → l'élément .rage-win ajouté */
function errWin(o){
  var d=document.createElement('div');
  d.className='rage-win'+(o.cls?' '+o.cls:'');
  d.style.cssText='left:'+Math.round(o.x||0)+'px;top:'+Math.round(o.y||0)+'px;z-index:'+(o.z||99990);
  if(o.move){
    d.classList.add('rage-move');
    d.style.setProperty('--dur',(.9+Math.random()*1.8).toFixed(2)+'s');d.style.setProperty('--del',(.38+Math.random()*.6).toFixed(2)+'s');
  }
  d.innerHTML='<div class="rage-tb"><span class="rage-tb-ttl">'+errEsc(o.ttl)+'</span><button class="rage-tb-x" aria-label="Fermer">✕</button></div>'+
    '<div class="rage-body">'+errIconHTML(o.ico)+'<div class="rage-msg">'+errEsc(o.msg)+'</div></div>'+
    '<div class="rage-foot"><button class="rage-btn">'+errEsc(o.btn||'OK')+'</button></div>';
  d.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(ev){ev.stopPropagation();if(o.onOk)o.onOk();else d.remove();});});
  var tb=d.querySelector('.rage-tb'),ox=0,oy=0,dr=false,ac=new AbortController();
  tb.addEventListener('mousedown',function(e){if(e.target.closest('button'))return;dr=true;ox=e.clientX-d.offsetLeft;oy=e.clientY-d.offsetTop;e.preventDefault();});
  document.addEventListener('mousemove',function(e){if(!d.isConnected){ac.abort();return;}if(dr){d.style.left=(e.clientX-ox)+'px';d.style.top=(e.clientY-oy)+'px';}},{signal:ac.signal});
  document.addEventListener('mouseup',function(){dr=false;},{signal:ac.signal});
  document.body.appendChild(d);
  return d;
}
function clearErrWins(){[].forEach.call(document.querySelectorAll('.rage-win'),function(d){d.remove();});}

/* Punition du clic frénétique : la cascade remplit tout l'écran, une fois par session */
function initRageClick(){
  var clicks=[];
  function punish(){
    var E=C(TZ.errors)||{},M=E.punish||[],W=innerWidth,H=innerHeight-52,ww=280,wh=140;
    /* cascade en désordre : une grille lâche garantit que tout l'écran est couvert,
       mais chaque fenêtre est décalée au hasard, l'ordre est mélangé et le rythme s'accélère */
    var cols=7,rows=6,cw=Math.max(0,(W-ww)/(cols-1)),ch=Math.max(0,(H-wh)/(rows-1)),cells=[],t=0,i;
    for(var r=0;r<rows;r++)for(var c=0;c<cols;c++)cells.push({x:c*cw+(Math.random()-.5)*cw*1.2,y:r*ch+(Math.random()-.5)*ch*1.2});
    for(i=cells.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),tmp=cells[i];cells[i]=cells[j];cells[j]=tmp;}
    for(i=0;i<14;i++)cells.push({x:Math.random()*(W-ww),y:Math.random()*(H-wh)});
    cells.forEach(function(k,i){
      setTimeout(function(){
        if(!window._rageActive)return;
        var m=M[Math.floor(Math.random()*M.length)]||{};
        errWin({ttl:m.ttl,msg:m.msg,ico:m.ico,x:Math.max(0,Math.min(W-ww,k.x)),y:Math.max(0,Math.min(H-wh,k.y)),z:99990+i,move:true});
        if(i<3||Math.random()<.35)playBip(500+Math.random()*900);
      },t);
      t+=chaosDelay(i,cells.length,55,12);
    });
    setTimeout(function(){
      if(!window._rageActive)return;
      var p=E.pardon||{};
      errWin({ttl:p.ttl,msg:p.msg,ico:p.ico,btn:p.btn,x:W/2-150,y:H/2-70,z:99990+cells.length+5,cls:'rage-pardon',onOk:function(){clearErrWins();window._rageActive=false;}});
    },t+500);
  }
  window._rageActive=false;
  document.addEventListener('click',function(e){
    if(window._rageActive||document.documentElement.classList.contains('touring'))return;
    /* seuls les clics « dans le vide » du bureau comptent : naviguer dans une galerie,
       la barre des tâches ou les menus ne doit jamais déclencher les fausses erreurs */
    if(e.target.closest('#mdesk,#tbar-m,.win,.icon,#tbar,#start-menu,#ctx,#lb,#lightbox,#vmodal,#vhs-modal,#win98-alert,.rage-win,button,a,#tz-logo,#tz-bsod'))return;
    try{if(sessionStorage.getItem('tz-punish')==='1')return;}catch(_){}
    var now=Date.now();
    clicks.push(now);
    clicks=clicks.filter(function(t){return now-t<1500;});
    if(clicks.length>=5){clicks=[];window._rageActive=true;try{sessionStorage.setItem('tz-punish','1');}catch(_){}punish();}
  });
}

var zTop=100;
var open=new Set();
var BASE='assets/motion/';
/* Images allégées : vignettes (assets/thumbs, 360px) et versions web (assets/web, 1800px max)
   pour les originaux trop lourds. Les originaux restent dans assets/motion. */
var WEB_IMG={};
function mediaUrl(src){return WEB_IMG[src]?'assets/web/'+WEB_IMG[src]:BASE+src;}
function thumbUrl(src){return 'assets/thumbs/'+src.replace(/\.[^.]+$/,'')+'.jpg';}
/* boutons de fenêtre : nom lisible par les lecteurs d'écran */
function labelWinBtns(root){
  (root||document).querySelectorAll('.wclose').forEach(function(b){if(!b.getAttribute('aria-label'))b.setAttribute('aria-label',T('Fermer','Close'));});
  (root||document).querySelectorAll('.wmax').forEach(function(b){if(!b.getAttribute('aria-label'))b.setAttribute('aria-label',T('Agrandir','Maximize'));});
}
function escAttr(s){return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');}

/* Projets du portfolio. Vidé le 2026-12-09 : Hugo prépare une nouvelle sélection.
   L'ancienne liste (18 projets, textes et médias) est dans l'historique git, commit 38f7b4e ;
   leurs fichiers ont été retirés le 2026-12-15 (dernière version complète : commit ffa131d).
   Format d'un projet : {id:'pw-xxx',cat:'wp|wt|ws|wm|wd',title,tagline,client,annee,disciplines,desc,
   media:[{t:'img',src:'fichier.png'},{t:'vid',src:'fichier.mp4'},{t:'sep',label:'Intercalaire'}]} */
var PROJECTS=[
{id:'pw-carrousel-macabre',cat:'wm',title:'Carrousel macabre',tagline:'Film surréaliste, 1’46',client:'Tchoupizébré',annee:'2026',disciplines:'Film · Motion',desc:'Film surréaliste, 2026. Œuvre perdue.',
 media:[{t:'vid',src:'carrousel-macabre.mp4',poster:'carrousel-macabre-poster.jpg'}]}
];
/* Dossier vide : page d'erreur dessinée par Hugo (assets/ui/bb-dossier-vide.png, 1920×1080 :
   cadre baroque, clown, 404). Autour du 404, une vingtaine de petites infos vivantes en HTML,
   placées en % de l'image (esprit fiche technique, cf. inspi Toormix). Après quelques secondes
   sans bouger, elles se mettent à dériver dans le cadre, comme les fenêtres du bureau, et
   reviennent à leur place au moindre geste. Sans l'image, un message de secours s'affiche. */
var DV_CATS=['wp','wt','ws','wm','wd'];
var DV_FOLDER={wp:'PRINT',wt:'UPCYCLING',ws:T('DA','AD'),wm:'MOTION',wd:'WEB',wa:T('GALERIE','GALLERY')};
var DV_MSGS=[
  'Siamo Tchoupiz Antifascisti.',
  T('J\'avais rangé. Promis.','I did tidy up. Promise.'),
  T('404 raisons de disparaître.','404 reasons to disappear.'),
  T('Page démontée pour pièces','Page stripped for parts')
];
var DV_T0=Date.now();
function dvIt(pos,cls,html){return '<div class="dv-it '+(cls||'')+'" style="'+pos+'">'+html+'</div>';}
function emptyFolderHTML(cat){
  var folder=DV_FOLDER[cat]||'';
  var L='left:16.8%;',R='right:16.8%;',C='left:0;right:0;';
  var list=DV_CATS.map(function(c,i){
    return '<button type="button" class="dv-li'+(c===cat?' on':'')+'" data-dv-open="'+c+'">.0'+(i+1)+' &gt; '+DV_FOLDER[c]+'</button>';
  }).join('');
  var dots='<span>........</span><span>........</span><span>........</span>';
  return '<div class="dossier-vide">'+
    '<div class="dv-frame">'+
      '<img src="assets/ui/bb-dossier-vide.png" alt="'+escAttr(T('Erreur 404 : dossier vide, nouvelle sélection en cours','Error 404: empty folder, new selection in progress'))+'" '+
      'onerror="this.parentNode.style.display=\'none\';this.parentNode.nextElementSibling.style.display=\'block\'">'+
      '<div class="dv-live">'+
        /* colonne gauche */
        dvIt(L+'top:23%','dv-L','C:\\TCHOUPIZ\\<b>'+folder+'</b>\\<span class="dv-cur">_</span>')+
        dvIt(L+'top:26.8%','dv-sub','0 '+T('objet','item')+' · '+T('sélection','selection')+' '+new Date().getFullYear())+
        dvIt(L+'top:30.6%','dv-list',list)+
        dvIt(L+'top:43%','dv-xl dv-dots',dots)+
        dvIt(L+'top:50.4%','dv-xl','= X <b class="dv-mx">0000</b> · Y <b class="dv-my">0000</b>')+
        dvIt(L+'top:54.2%','dv-xl dv-secs','<span></span><span></span><span></span><span></span>')+
        /* colonne droite */
        dvIt(R+'top:23%','dv-L dv-r','<span class="dv-clock">--:--:--</span>')+
        dvIt(R+'top:26.8%','dv-sub dv-r dv-date','')+
        dvIt(R+'top:30.6%','dv-r dv-dim','© TCHOUPIZÉBRÉ · '+new Date().getFullYear())+
        dvIt(R+'top:33.6%','dv-r','(…) '+T('CHARGEMENT','LOADING')+' <span class="dv-load"></span>')+
        dvIt(R+'top:36.6%','dv-r dv-par','')+
        dvIt(R+'top:39.6%','dv-xl dv-r','= <b class="dv-cnt">00000</b>')+
        dvIt(R+'top:43.4%','dv-r dv-links','<button type="button" class="dv-btn" data-dv-open="wc">( CONTACT.EXE )</button>'+
          (binCount()?'<button type="button" class="dv-btn" data-dv-open="wbin">( '+T('CORBEILLE','RECYCLE BIN')+' )</button>':''))+
        dvIt(R+'top:47.4%','dv-xl dv-r','&lt;&gt; '+T('FIN','END')+' 404')+
        dvIt(R+'top:50.4%','dv-xl dv-r dv-dots',dots)+
        /* bas */
        dvIt(C+'top:62.4%','dv-c dv-msg','&nbsp;')+
        dvIt(C+'top:66.4%','dv-c dv-stats',
          '<span>'+T('session','session')+' <b class="dv-sess">00:00</b></span>'+
          '<span class="dv-xl">'+T('fenêtres','windows')+' <b class="dv-wins">0</b></span>'+
          '<span class="dv-xl">'+T('écran','screen')+' <b class="dv-scr"></b></span>'+
          '<span class="dv-xl">'+T('son','sound')+' <b class="dv-snd"></b></span>')+
        dvIt(L+'top:70.2%','dv-xl','// '+T('FIN DU DOSSIER','END OF FOLDER'))+
        dvIt(R+'top:64.2%','dv-xl dv-bar','')+
        dvIt(R+'top:70.2%','dv-xl dv-r dv-err','ERR <b class="dv-code">00000</b>')+
      '</div>'+
    '</div>'+
    '<div class="dossier-vide-txt" style="display:none">'+T('Ce dossier est vide.<br><span class="rm-dim">Nouvelle sélection en cours.</span>','This folder is empty.<br><span class="rm-dim">New selection in progress.</span>')+'</div>'+
  '</div>';
}
/* Une seule horloge et une seule dérive pour toutes les pages d'erreur affichées. */
(function(){
  var SCR='!<>-_\\/[]{}=+*^?#01';
  var msgIdx=0,lastMsg=0,mx=0,my=0;
  var DRIFT_DELAY=8000,lastAct=Date.now(),drifting=false,raf=0,items=[];
  function pad(n,l){n=String(n);while(n.length<(l||2))n='0'+n;return n;}
  function scramble(el,txt){
    if(REDUCED_MOTION){el.textContent=txt;return;}
    var f=0,n=18;
    (function step(){
      if(!el.isConnected)return;
      var out='';
      for(var i=0;i<txt.length;i++){
        if(i<txt.length*f/n||txt[i]===' ')out+=txt[i];
        else out+=SCR[Math.floor(Math.random()*SCR.length)];
      }
      el.textContent=out;
      if(++f<=n)setTimeout(step,35);
    })();
  }
  function visibleFrames(){
    return Array.prototype.filter.call(document.querySelectorAll('.dossier-vide .dv-frame'),function(f){return f.offsetParent&&f.offsetWidth>0;});
  }
  function set(b,sel,v){var e=b.querySelector(sel);if(e&&e.textContent!==v)e.textContent=v;}
  function tick(){
    if(document.hidden)return;
    var frames=visibleFrames();
    if(!frames.length){if(drifting)driftStop();return;}
    var now=Date.now(),d=new Date(),s=Math.floor((now-DV_T0)/1000);
    var clock=pad(d.getHours())+':'+pad(d.getMinutes())+':'+pad(d.getSeconds());
    var date=d.toLocaleDateString(LANG==='en'?'en-GB':'fr-FR',{weekday:'short',day:'numeric',month:'short'}).toUpperCase()+' · MONTPELLIER';
    var newMsg=(now-lastMsg>5200);
    if(newMsg){lastMsg=now;msgIdx=(msgIdx+1)%DV_MSGS.length;}
    frames.forEach(function(b){
      set(b,'.dv-clock',clock);
      set(b,'.dv-date',date);
      set(b,'.dv-sess',pad(Math.floor(s/60))+':'+pad(s%60));
      set(b,'.dv-wins',String((typeof open!=='undefined'&&open.size)||0));
      set(b,'.dv-scr',innerWidth+'×'+innerHeight);
      set(b,'.dv-snd',MUTED?T('coupé','off'):'on');
      set(b,'.dv-load',['','.','..','...','....','.....','......'][s%7]);
      set(b,'.dv-par',new Array(1+s%13).join(')'));
      set(b,'.dv-cnt',pad(s,5));
      set(b,'.dv-code',pad((now/1000|0)%100000,5));
      set(b,'.dv-mx',pad(mx,4));set(b,'.dv-my',pad(my,4));
      var secs=b.querySelectorAll('.dv-secs span');
      for(var i=0;i<secs.length;i++){secs[i].textContent=pad((d.getSeconds()-3+i+60)%60);secs[i].className=i===3?'on':'';}
      var m=b.querySelector('.dv-msg');
      if(m&&(newMsg||m.textContent.trim()===''))scramble(m,DV_MSGS[msgIdx]);
    });
    if(!drifting&&now-lastAct>DRIFT_DELAY&&!REDUCED_MOTION&&innerWidth>768)driftStart(frames);
  }
  /* dérive : chaque info part dans une direction et rebondit sur les bords intérieurs du cadre */
  function inner(f){
    var r=f.getBoundingClientRect();
    return {l:r.left+r.width*.163,r:r.left+r.width*.837,t:r.top+r.height*.215,b:r.top+r.height*.75};
  }
  function driftStart(frames){
    drifting=true;items=[];
    frames.forEach(function(f){
      var sc=f.offsetWidth/1000;
      f.querySelectorAll('.dv-it').forEach(function(el){
        if(!el.offsetWidth)return;
        var a=Math.random()*Math.PI*2,sp=(0.15+Math.random()*0.3)*sc;
        el.style.transition='';
        items.push({el:el,f:f,x:0,y:0,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp});
      });
    });
    raf=requestAnimationFrame(driftTick);
  }
  function driftTick(){
    if(!drifting)return;
    var cache=new Map();
    items.forEach(function(it){
      if(!it.el.isConnected)return;
      var box=cache.get(it.f);if(!box){box=inner(it.f);cache.set(it.f,box);}
      var r=it.el.getBoundingClientRect();
      var hl=r.left-it.x,ht=r.top-it.y;
      it.x+=it.vx;it.y+=it.vy;
      var minX=box.l-hl,maxX=box.r-(hl+r.width),minY=box.t-ht,maxY=box.b-(ht+r.height);
      if(it.x<minX){it.x=minX;it.vx=Math.abs(it.vx);}if(it.x>maxX){it.x=maxX;it.vx=-Math.abs(it.vx);}
      if(it.y<minY){it.y=minY;it.vy=Math.abs(it.vy);}if(it.y>maxY){it.y=maxY;it.vy=-Math.abs(it.vy);}
      it.el.style.transform='translate('+it.x.toFixed(1)+'px,'+it.y.toFixed(1)+'px)';
    });
    raf=requestAnimationFrame(driftTick);
  }
  function driftStop(){
    drifting=false;cancelAnimationFrame(raf);
    items.forEach(function(it){
      it.el.style.transition='transform .6s cubic-bezier(.2,.8,.2,1)';
      it.el.style.transform='';
      setTimeout(function(){it.el.style.transition='';},650);
    });
    items=[];
  }
  function act(e){
    lastAct=Date.now();
    if(e&&e.type==='pointermove'){
      var f=e.target.closest&&e.target.closest('.dv-frame');
      if(f){var r=f.getBoundingClientRect();mx=Math.round((e.clientX-r.left)/r.width*1920);my=Math.round((e.clientY-r.top)/r.height*1080);}
    }
    if(drifting)driftStop();
  }
  ['pointermove','pointerdown','keydown','wheel','touchstart','scroll'].forEach(function(ev){
    document.addEventListener(ev,act,{capture:true,passive:true});
  });
  setInterval(tick,1000);
  document.addEventListener('click',function(e){
    var bt=e.target.closest&&e.target.closest('[data-dv-open]');
    if(!bt)return;
    e.preventDefault();
    var id=bt.getAttribute('data-dv-open');
    if(innerWidth>768&&typeof openW==='function'){openW(id);return;}
    var card=document.getElementById('m-'+id);
    if(!card)return;
    if(!card.classList.contains('on'))card.querySelector('.mhead').click();
    card.scrollIntoView({behavior:REDUCED_MOTION?'auto':'smooth'});
  });
})();
var TZH={};
/* ═══ Présence de Tchoupiz (effets « hantés », brief Copilot V1) ═══
   Discrets et rares. Les apparitions (fichier fantôme, Tchoupiz.exe, libellés)
   sont coupées sur mobile, en mode simple et en mouvement réduit. Textes : TZ.haunt. */
(function(){
  var hz=C(TZ.haunt)||{};
  /* ?hante dans l'adresse : aperçu, tout apparaît en quelques secondes */
  var FAST=/[?&]hante\b/.test(location.search);
  var calmUI=function(){return REDUCED_MOTION||innerWidth<=768||document.documentElement.classList.contains('simple-mode');};
  function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;');}

  /* 1. Fichier fantôme : apparaît sur le bureau après 2 min */
  function spawnGhost(force){
    if(!force&&calmUI())return;
    var col=document.getElementById('icons-right');if(!col)return;if(document.getElementById('ic-ghost'))return document.getElementById('ic-ghost');
    var notes=hz.ghost||[];var txt=document.getElementById('wghost-txt');
    if(txt&&notes.length)txt.textContent=notes[(TZ_VISITS-1)%notes.length];
    var ref=col.querySelectorAll('.icon');ref=ref[ref.length-1];
    var ic=document.createElement('div');
    ic.className='icon';ic.id='ic-ghost';ic.dataset.win='wghost';ic.tabIndex=0;ic.setAttribute('role','button');
    ic.setAttribute('aria-label',T('Ouvrir ','Open ')+(hz.ghostName||''));
    ic.innerHTML='<div class="isym"><img alt="" src="assets/ui/bb-logo-clown.png"></div><div class="ilbl">'+esc(hz.ghostName)+'</div>';
    /* place libre près des autres icônes (elles changent de place à chaque visite) */
    var cr=col.getBoundingClientRect(),boxes=[].map.call(document.querySelectorAll('#icons .icon,#icons-right .icon'),function(x){return x.getBoundingClientRect();});
    var bx=ref?parseInt(ref.style.left)||0:200,pos=null;
    [0,118,-118,236].some(function(dx){
      for(var y=Math.round(innerHeight*.32);y<innerHeight-180;y+=24){
        var X=cr.left+bx+dx,Y=cr.top+y;
        if(X<0||X+110>innerWidth)return false;
        var hit=boxes.some(function(r){return X<r.right+8&&X+110>r.left-8&&Y<r.bottom+8&&Y+112>r.top-8;});
        if(!hit){pos=[bx+dx,y];return true;}
      }
      return false;
    });
    if(!pos)pos=[bx,innerHeight-300];
    ic.style.left=pos[0]+'px';ic.style.top=pos[1]+'px';
    ic.style.opacity='0';ic.style.transition='opacity 2.5s';
    col.appendChild(ic);
    requestAnimationFrame(function(){ic.style.opacity='1';});
    function go(e){if(e&&e.type==='keydown'&&e.key!=='Enter'&&e.key!==' ')return;if(e)e.preventDefault();openW('wghost');}
    ic.addEventListener('click',go);ic.addEventListener('keydown',go);
    return ic;
  }
  setTimeout(spawnGhost,FAST?4000:120000);

  /* 2. Tchoupiz.exe dans la barre des tâches, une fois par visite, entre 1 et 2 min 30 */
  function spawnExe(force){
    if(!force&&calmUI())return;
    if(document.getElementById('tbar-ghost'))return document.getElementById('tbar-ghost');
    var bar=document.getElementById('tbar'),after=document.getElementById('tbar-wins');if(!bar||!after)return;
    var b=document.createElement('button');
    b.type='button';b.className='tbtn tz-ghost-tbtn';b.id='tbar-ghost';
    b.innerHTML='<img alt="" src="assets/ui/bb-logo-clown.png" style="width:18px;height:18px;flex-shrink:0"><span>'+esc(hz.exeTitle)+'</span>';
    after.insertAdjacentElement('afterend',b);
    var gone=setTimeout(function(){b.remove();},40000);
    b.addEventListener('click',function(){
      clearTimeout(gone);
      var d=document.createElement('div');d.className='tz-dlg';d.setAttribute('role','alertdialog');
      d.innerHTML='<div class="tz-dlg-box"><div class="tz-dlg-tb"><span>'+esc(hz.exeTitle)+'</span><button type="button" class="tz-dlg-x" aria-label="'+T('Fermer','Close')+'">✕</button></div>'+
        '<div class="tz-dlg-body"><img alt="" src="assets/ui/bb-logo-clown.png"><p>'+esc(hz.exeMsg).replace(/\n/g,'<br>')+'</p></div>'+
        '<div class="tz-dlg-btns"><button type="button">'+esc(hz.exeBtn)+'</button><button type="button">'+esc(hz.exeBtn)+'</button></div></div>';
      document.body.appendChild(d);
      d.querySelectorAll('button').forEach(function(x){x.addEventListener('click',function(){d.remove();b.remove();});});
      var f=d.querySelector('.tz-dlg-btns button');if(f)f.focus();
    });
    return b;
  }
  setTimeout(spawnExe,FAST?2500:60000+Math.random()*90000);
  TZH.spawnGhost=spawnGhost;TZH.spawnExe=spawnExe;

  /* 3. Libellés contaminés : rarement, au survol, le nom d'une icône se brouille une seconde */
  var lastHit=0;
  function contaminate(name){
    var m=name.match(/^(.*)(\.[a-z0-9]+)$/i);
    var base=m?m[1]:name,ext=m?m[2]:'';
    var tz=base===base.toUpperCase()&&/[A-Z]/.test(base)?'TCHOUPIZ':'Tchoupiz';
    return ext?tz+ext:tz+base.slice(Math.ceil(base.length/2));
  }
  document.addEventListener('mouseover',function(e){
    var ic=e.target.closest&&e.target.closest('#icons .icon,#icons-right .icon');
    if(!ic||calmUI())return;
    var now=Date.now();if(now-lastHit<(FAST?3000:25000)||(!FAST&&Math.random()>0.18))return;
    lastHit=now;TZH.contaminate(ic);
  });
  TZH.contaminate=function(ic){
    var lbl=ic.querySelector('.ilbl');if(!lbl||lbl._tz)return;
    lbl._tz=true;
    var orig=lbl.innerHTML;lbl.textContent=contaminate(lbl.textContent.trim());lbl.classList.add('tz-contam');
    setTimeout(function(){lbl.innerHTML=orig;lbl.classList.remove('tz-contam');lbl._tz=false;},1000);
  };

  /* 4. Il te suit : titre et icône d'onglet quand le visiteur part voir ailleurs */
  var baseTitle=document.title,icons=[].slice.call(document.querySelectorAll('link[rel="icon"]')),baseHref=icons.map(function(l){return l.href;});
  document.addEventListener('visibilitychange',function(){
    if(document.hidden){
      baseTitle=document.title;document.title=hz.tabTitle||baseTitle;
      icons.forEach(function(l){l.href='assets/ui/bb-logo-clown.png';});
    }else{
      document.title=baseTitle;icons.forEach(function(l,i){l.href=baseHref[i];});
    }
  });

  /* 6. Dernière apparition signalée (onglet Profil d'About) */
  var SIGHT_NAMES={wp:'Print',wt:'Upcycling',ws:T('Direction artistique','Art direction'),wm:'Motion',wd:'Web',wa:'About',wr:'LISEZ-MOI.txt',wc:'Contact.exe',wcv:'CV.pdf',wbin:T('Corbeille','Recycle Bin'),wghost:hz.ghostName||''};
  var seen=new Set(),sight=null;
  function sightTick(){
    if(typeof open==='undefined')return;
    open.forEach(function(id){if(!seen.has(id)&&!/^(wa|wr|wc|wcv)$/.test(id)){sight={id:id,t:Date.now(),vague:Math.random()<.2};}});
    seen=new Set(open);
    var el=document.getElementById('wa-sighting');if(!el||!el.offsetParent)return;
    /* une fois sur cinq, le lieu reste flou : « quelque part sur ce bureau » */
    var where=sight&&!sight.vague?(SIGHT_NAMES[sight.id]||((PROJECTS.find(function(p){return p.id===sight.id;})||{}).title)||sight.id):(hz.sightSomewhere||'');
    var mins=sight?Math.floor((Date.now()-sight.t)/60000):99;
    var when=mins<1?hz.sightNow:mins<10?hz.sightFew:hz.sightRecent;
    el.innerHTML='<span class="tz-sight-dot"></span>'+esc(hz.sightLabel)+T(' : ',': ')+'<b>'+esc(when)+'</b> · '+esc(where);
  }
  setInterval(sightTick,2000);setTimeout(sightTick,300);

  /* 7. Message console, pour les curieux */
  try{
    console.log('%c\n ┌────────────────────────┐\n │  ★  T C H O U P I Z  ★  │\n └────────────────────────┘\n','color:#E8007A;font:bold 13px monospace');
    console.log('%c'+(hz.console||''),'color:#E8007A;font:13px monospace');
  }catch(e){}
})();

/* ═══ Visite guidée : Tchoupiz prend la souris ═══
   Un curseur fantôme se déplace et clique en direct sur le bureau.
   Bouton « ▶ Visite » de la barre des tâches, ?visite dans l'adresse,
   ou automatique quand un téléphone passe en paysage.
   Le moindre geste du visiteur (clic, touche, molette, toucher) arrête la visite. */
(function(){
  var tt=C(TZ.tour)||{};
  var html=document.documentElement,LAND=html.classList.contains('tz-landscape');
  var COARSE=matchMedia&&matchMedia('(pointer:coarse)').matches;
  var running=false,token=0,gc=null,cap=null,pos={x:innerWidth/2,y:innerHeight/2};
  function sleep(ms){return new Promise(function(r){setTimeout(r,ms);});}
  function el(sel){return typeof sel==='string'?document.querySelector(sel):sel;}
  function center(e){var r=e.getBoundingClientRect();return {x:r.left+Math.min(r.width/2,60),y:r.top+Math.min(r.height/2,40)};}
  var corruptT=null,slowCur=false;
  function say(t){clearInterval(corruptT);if(cap)cap.querySelector('.tz-tour-txt').textContent=t||'';}
  /* légende abîmée : 0 = nette … 3 = très abîmée, réécrite toutes les 120 ms */
  function sayCorrupt(t,level){
    say(t);if(!level||!cap)return;
    var P=[0,.05,.11,.2][level],G='▓░█#%¤',el=cap.querySelector('.tz-tour-txt');
    function f(){
      var w=t.split(' ');
      if(level>2&&Math.random()<.5){var k=Math.floor(Math.random()*w.length);w.splice(k,0,w[k]);}
      el.textContent=w.join(' ').split('').map(function(c){var r=Math.random();if(c===' '||r>P)return c;return r<P/2?G[Math.floor(Math.random()*G.length)]:c+c;}).join('');
    }
    f();corruptT=setInterval(f,120);
  }

  function moveTo(x,y,dur){
    var my=token,x0=pos.x,y0=pos.y,t0=performance.now();dur=dur||Math.min(1100,350+Math.hypot(x-x0,y-y0)*.9);
    /* pendant le calme, chaque geste a sa vitesse : il bondit, puis il rampe */
    if(slowCur)dur*=[.35,.6,1,1.6,2.4][Math.floor(Math.random()*5)];
    return new Promise(function(res){
      (function f(now){
        if(my!==token)return res();
        var k=Math.min(1,(now-t0)/dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
        pos.x=x0+(x-x0)*e+Math.sin(k*Math.PI)*18;pos.y=y0+(y-y0)*e;
        gc.style.left=pos.x+'px';gc.style.top=pos.y+'px';
        if(k<1)requestAnimationFrame(f);else{pos.x=x;pos.y=y;res();}
      })(t0);
    });
  }
  function fire(target,type,x,y){target.dispatchEvent(new MouseEvent(type,{bubbles:true,cancelable:true,clientX:x,clientY:y,view:window}));}
  async function clickOn(sel,dur){
    var e=el(sel);if(!e||!running)return false;
    var c=center(e);await moveTo(c.x,c.y,dur);if(!running)return false;
    if(slowCur&&Math.random()<.45){await sleep(500+Math.random()*700);if(!running)return false;}
    fire(e,'mouseover',c.x,c.y);await sleep(dur?60:220);
    gc.classList.add('press');setTimeout(function(){gc&&gc.classList.remove('press');},180);
    fire(e,'mousedown',c.x,c.y);fire(e,'mouseup',c.x,c.y);e.click();
    return true;
  }
  function closeAll(){Array.from(open).forEach(function(id){closeW(id,{noReopen:true});});}

  /* ══ Visite folle : scénario fixe en 5 paliers qui montent (validé par Hugo, 15-17/12) ══
     1. calme · 2. premiers signes · 3. dérapage · 4. emballement · 5. crash, puis écran magenta et logo */
  var RM=matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function bip(f){if(MUTED)return;try{var ac=getAC(),o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=f||880;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(.05,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.08);o.start();o.stop(ac.currentTime+.08);}catch(e){}}
  var drone=null;
  function droneStart(){
    if(MUTED||drone)return;
    try{var ac=getAC(),o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type='sawtooth';
      o.frequency.setValueAtTime(45,t);o.frequency.exponentialRampToValueAtTime(190,t+85);
      g.gain.setValueAtTime(.003,t);g.gain.exponentialRampToValueAtTime(.035,t+80);
      o.connect(g);g.connect(ac.destination);o.start();drone={o:o,g:g};}catch(e){}
  }
  function droneStop(){if(!drone)return;try{drone.o.stop();drone.o.disconnect();}catch(e){}drone=null;}
  var jitT=null;
  function jitter(amp){
    clearInterval(jitT);if(!gc)return;
    if(!amp||RM){gc.style.marginLeft=gc.style.marginTop='';return;}
    jitT=setInterval(function(){if(!gc)return clearInterval(jitT);gc.style.marginLeft=(Math.random()*2-1)*amp+'px';gc.style.marginTop=(Math.random()*2-1)*amp+'px';},45);
  }
  /* icône contaminée jusqu'à la fin de la visite, et décalée de sa place */
  function infect(ic){
    var l=ic.querySelector('.ilbl');if(!l||l._tzo!=null)return;
    var n=l.textContent.trim(),m=n.match(/^(.*)(\.[a-z0-9]+)$/i),b=m?m[1]:n,x=m?m[2]:'',tz=b===b.toUpperCase()&&/[A-Z]/.test(b)?'TCHOUPIZ':'Tchoupiz';
    l._tzo=l.innerHTML;l.textContent=x?tz+x:tz+b.slice(Math.ceil(b.length/2));l.classList.add('tz-contam');
    if(!RM){var a=Math.random()*Math.PI*2,d=10+Math.random()*30;ic.style.translate=Math.round(Math.cos(a)*d)+'px '+Math.round(Math.sin(a)*d)+'px';}
    ic.classList.add('tz-infected');
  }
  /* tout ce que la visite a créé disparaît : le bureau revient comme avant */
  var madeGhost=false,madeExe=false;
  function restoreDesk(){
    if(madeGhost){var gi=document.getElementById('ic-ghost');if(gi)gi.remove();madeGhost=false;}
    if(madeExe){var ge=document.getElementById('tbar-ghost');if(ge)ge.remove();madeExe=false;}
    if(window._jeffAudio){try{window._jeffAudio.pause();window._jeffAudio.currentTime=0;}catch(e){}}
    clearInterval(corruptT);clearInterval(jitT);droneStop();
    [].forEach.call(document.querySelectorAll('.icon.tz-infected'),function(ic){var l=ic.querySelector('.ilbl');if(l&&l._tzo!=null){l.innerHTML=l._tzo;l._tzo=null;l.classList.remove('tz-contam');}ic.style.translate='';ic.classList.remove('tz-infected');});
    clearErrWins();
    [].forEach.call(document.querySelectorAll('.tz-dlg,#tz-bsod,#tz-black'),function(x){x.remove();});
    if(TZH.driftStop)TZH.driftStop();
    html.classList.remove('tz-freeze');
    var j=document.getElementById('jeff-overlay');if(j)j.style.display='none';
    [].forEach.call(document.querySelectorAll('#desk video,.win video'),function(v){try{v.pause();}catch(e){}});
    closeAll();
  }

  /* Palier 1 : vraie visite du site, une partie après l'autre, avec le temps de regarder */
  async function closeWin(id){
    var x=document.querySelector('#'+id+' .wclose');
    if(x&&x.offsetParent)await clickOn(x);else if(open.has&&open.has(id))closeW(id,{noReopen:true});
    await sleep(350);closeAll();
  }
  async function visit(id,txt,ms){
    say(txt);await clickOn('.icon[data-win="'+id+'"]');await sleep(ms);
  }
  /* gestes étranges du curseur : il erre, tourne autour, renonce */
  function rnd(a,b){return a+Math.random()*(b-a);}
  async function wander(){
    await moveTo(rnd(innerWidth*.25,innerWidth*.75),rnd(innerHeight*.2,innerHeight*.7),rnd(1800,2800));
    await sleep(rnd(900,1600));
  }
  async function orbit(sel){
    var e=el(sel);if(!e)return;var r=e.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,R=Math.min(r.width,r.height)*.25,a0=Math.random()*6.28;
    for(var i=1;i<=5&&running;i++){var a=a0+i*1.26;await moveTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R,650);}
    await sleep(700);
  }
  async function hesitate(sel){
    var e=el(sel);if(!e)return;var c=center(e);
    await moveTo(c.x+18,c.y+12);await sleep(rnd(900,1300));
    await moveTo(c.x+rnd(90,150),c.y+rnd(50,90),1400);await sleep(800);
  }
  /* la fenêtre se ferme toute seule, le curseur ne bouge plus */
  async function selfClose(id){await sleep(600);closeW(id,{noReopen:true});await sleep(350);closeAll();await sleep(900);}
  async function actCalm(ok){
    droneStart();slowCur=true;
    say(tt.l1);await sleep(800);await wander();if(!ok())return;
    say(tt.l2);await clickOn('.icon[data-win="wr"]');await sleep(900);if(!ok())return;
    await orbit('#wr');if(!ok())return;await selfClose('wr');if(!ok())return;
    await hesitate('.icon[data-win="wc"]');if(!ok())return;
    await visit('wa',tt.c1,3000);if(!ok())return;await closeWin('wa');if(!ok())return;
    await visit('wp',tt.c2,1500);if(!ok())return;
    var pc=document.querySelector('#wp [data-proj]');
    if(pc){await clickOn(pc);await sleep(3000);}else await sleep(2500);if(!ok())return;
    await closeWin('wp');if(!ok())return;
    await visit('wt',tt.c3,3000);if(!ok())return;await closeWin('wt');if(!ok())return;
    await visit('wc',tt.c4,2500);if(!ok())return;await closeWin('wc');if(!ok())return;
    say(tt.l3);await clickOn('#icons .icon[data-win="wm"]');await sleep(900);if(!ok())return;
    var cell=document.querySelector('#wm [data-proj="pw-carrousel-macabre"]');
    if(cell){await clickOn(cell);}else openProject('pw-carrousel-macabre');
    await sleep(700);if(!ok())return;
    var v=document.querySelector('.win.open.active video')||document.querySelector('.win.open video');
    if(v){try{v.muted=MUTED;var pr=v.play();if(pr&&pr.catch)pr.catch(function(){});}catch(e){}}
    /* il reste immobile devant la vidéo, comme s'il regardait, puis la coupe */
    await sleep(4000);if(!ok())return;
    if(v){try{v.pause();}catch(e){}}
    await sleep(900);
  }
  /* Palier 2 : premiers signes, un raté, une seule erreur isolée */
  async function actSigns(ok){
    sayCorrupt(tt.l4,1);jitter(1);
    var t=document.querySelector('.icon[data-win="wa"]');
    if(t){var c=center(t);await moveTo(c.x+70,c.y+40);if(!ok())return;gc.classList.add('press');setTimeout(function(){gc&&gc.classList.remove('press');},180);bip(110);}
    await sleep(1400);if(!ok())return;
    var L=tt.crash||[],m=L[3]||L[0];
    var e=m&&errWin({ttl:m.ttl,msg:m.msg,ico:m.ico,x:(innerWidth-285)/2,y:(innerHeight-52-140)/2,z:99990});
    bip(140);await sleep(1900);if(!ok())return;
    if(e){var bt=e.querySelector('.rage-btn');if(bt)await clickOn(bt);}
    await sleep(1200);if(!ok())return;
    var t2=document.querySelector('.icon[data-win="wc"]');
    if(t2){var c3=center(t2);await moveTo(c3.x-60,c3.y+50);if(!ok())return;gc.classList.add('press');setTimeout(function(){gc&&gc.classList.remove('press');},180);bip(98);}
    await sleep(900);slowCur=false;
  }
  /* Palier 3 : dérapage, les fenêtres s'ouvrent et dérivent doucement */
  async function actSlip(ok){
    sayCorrupt(tt.l5,1);jitter(2);
    var ids=['wa','wc','wcv','wbin','wp','wt','ws','wd'];
    for(var i=0;i<ids.length;i++){
      await clickOn('.icon[data-win="'+ids[i]+'"]',i<3?380:260);if(!ok())return;
      if(i%2===0)bip(500+Math.random()*500);
      if(i===0&&!RM&&TZH.drift)TZH.drift(4);
      await sleep(Math.max(260,Math.round(1000*Math.pow(.82,i))));if(!ok())return;
    }
    await sleep(500);if(!ok())return;
    sayCorrupt(tt.l6,2);jitter(3);if(!RM&&TZH.drift)TZH.drift(7);
    var ics=[].slice.call(document.querySelectorAll('#icons .icon,#icons-right .icon')).sort(function(){return Math.random()-.5;}).slice(0,6);
    for(var k=0;k<ics.length;k++){var cc=center(ics[k]);await moveTo(cc.x,cc.y,300);if(!ok())return;infect(ics[k]);bip(300+Math.random()*600);await sleep(420);}
    await sleep(400);
  }
  /* Palier 4 : emballement, le fantôme, Tchoupiz.exe, les erreurs par petits groupes */
  async function actFrenzy(ok){
    sayCorrupt(tt.l7,2);jitter(5);if(!RM&&TZH.drift)TZH.drift(14);
    if(!document.getElementById('ic-ghost'))madeGhost=true;
    var g=TZH.spawnGhost&&TZH.spawnGhost(true);await sleep(800);if(!ok())return;
    if(g)await clickOn(g,200);await sleep(450);if(!ok())return;
    if(!document.getElementById('tbar-ghost'))madeExe=true;
    var b=TZH.spawnExe&&TZH.spawnExe(true);await sleep(500);
    if(b)await clickOn(b,300);if(!ok())return;
    var L=(tt.crash||[]).slice(0,6),W=innerWidth,H=innerHeight-52;
    for(var i=0;i<L.length;i++){
      errWin({ttl:L[i].ttl,msg:L[i].msg,ico:L[i].ico,x:Math.random()*(W-285),y:Math.random()*(H-140),z:99980+i,move:true});
      bip(400+Math.random()*900);
      await sleep(i%2===0?180:Math.round(1300-i*120));if(!ok())return;
    }
    for(var q=0;q<10&&ok();q++){bip(500+Math.random()*900);await sleep(90+Math.random()*160);}
  }
  /* Palier 5 : crash, Jeff, l'avalanche, l'écran se fige */
  async function actCrash(ok){
    sayCorrupt(tt.l8,3);jitter(7);
    if(!RM&&TZH.drift)TZH.drift(28);
    /* la vidéo du projet se coupe net quand Jeff débarque */
    [].forEach.call(document.querySelectorAll('#desk video,.win video'),function(v){try{v.pause();}catch(e){}});
    if(TZH.jeff)TZH.jeff();await sleep(3000);if(!ok())return;
    var j=document.getElementById('jeff-overlay');if(j)j.style.display='none';
    var L=(tt.crash||[]).slice(6),W=innerWidth,H=innerHeight-52;
    for(var i=0;i<L.length;i++){
      var x=i===0?(W-285)/2:Math.random()*(W-285),y=i===0?(H-140)/2:Math.random()*(H-140);
      errWin({ttl:L[i].ttl,msg:L[i].msg,ico:L[i].ico,x:Math.max(0,x),y:Math.max(0,y),z:99990+i,move:true});
      if(i<4||Math.random()<.5)bip(300+Math.random()*1100);
      var d=chaosDelay(i,L.length,320,30);
      if(d){await sleep(d);if(!ok())return;}
    }
    await sleep(700);if(!ok())return;
    sayCorrupt(tt.l9,3);if(!RM)html.classList.add('tz-freeze');droneStop();
    await sleep(2200);
  }
  async function bsod(ok){
    var d=document.createElement('div');d.id='tz-bsod';
    var M=tt.bsodMsg||[];
    d.innerHTML='<div class="bsod-in"><span class="bsod-ttl">'+errEsc(tt.bsodTtl)+'</span><p>'+M.map(errEsc).join('<br>')+'</p><p class="bsod-key">'+errEsc(tt.bsodKey)+' <span class="bsod-cur">_</span></p></div>';
    document.body.appendChild(d);html.classList.remove('tz-freeze');jitter(0);
    if(cap)cap.style.opacity='0';if(gc)gc.style.opacity='0';
    await sleep(2000);if(!ok())return;
    var k=document.createElement('div');k.id='tz-black';document.body.appendChild(k);
    await sleep(400);
  }
  /* le logo reste jusqu'à un clic, un toucher ou une touche (bouger la souris ne le ferme pas) */
  function showLogo(){
    restoreDesk();
    var d=document.createElement('div');d.id='tz-logo';if(RM)d.className='rm';
    d.innerHTML='<img alt="Tchoupizébré" src="assets/ui/bb-logo-final.webp" onerror="this.onerror=null;this.style.filter=\'invert(1)\';this.src=\'assets/ui/bb-logo-clown.png\'"><p class="tz-logo-hint">'+(tt.endHint||[]).map(errEsc).join('<br>')+'</p>';
    document.body.appendChild(d);
    var ht=setTimeout(function(){d.classList.add('hint');},10000),armed=false;
    setTimeout(function(){armed=true;},700);
    function close(e){
      if(!armed||(e&&e.isTrusted===false))return;
      clearTimeout(ht);['pointerdown','keydown','touchstart'].forEach(function(ev){document.removeEventListener(ev,close,true);});
      d.classList.add('out');setTimeout(function(){d.remove();},450);
    }
    ['pointerdown','keydown','touchstart'].forEach(function(ev){document.addEventListener(ev,close,true);});
    return d;
  }

  async function run(){
    if(running||innerWidth<=768||document.getElementById('tz-logo')||window._rageActive)return;
    running=true;var my=++token;function ok(){return running&&my===token;}
    html.classList.add('touring');
    gc=document.createElement('div');gc.id='tz-tour-cur';gc.innerHTML='<img alt="" src="assets/ui/bb-cursor.webp">';
    gc.style.left=pos.x+'px';gc.style.top=pos.y+'px';document.body.appendChild(gc);
    cap=document.createElement('div');cap.id='tz-tour-cap';cap.setAttribute('role','status');
    cap.innerHTML='<span class="tz-tour-dot"></span><b>'+(tt.label||'')+'</b><span class="tz-tour-txt"></span><span class="tz-tour-hint">'+(tt.hint||'')+'</span>';
    document.body.appendChild(cap);
    restoreDesk();
    var acts=[actCalm,actSigns,actSlip,actFrenzy,actCrash,bsod];
    for(var i=0;i<acts.length;i++){
      try{await acts[i](ok);}catch(e){try{console.warn('visite',i,e);}catch(_){}}
      if(!ok())return;
    }
    stop(true);showLogo();
  }
  function stop(toLogo){
    if(!running)return;running=false;token++;
    if(toLogo!==true)restoreDesk();
    clearInterval(corruptT);clearInterval(jitT);slowCur=false;
    html.classList.remove('touring');
    try{sessionStorage.setItem('tz-tour-done','1');}catch(e){}
    var g=gc,k=cap;gc=cap=null;
    if(g){g.style.opacity='0';setTimeout(function(){g.remove();},400);}
    if(k){k.style.opacity='0';setTimeout(function(){k.remove();},400);}
  }
  /* reprise en main : n'importe quel geste réel du visiteur */
  ['pointerdown','keydown','wheel','touchstart'].forEach(function(ev){
    document.addEventListener(ev,function(e){if(running&&e.isTrusted){stop();}},{capture:true,passive:true});
  });
  var mm0=null;
  document.addEventListener('mousemove',function(e){
    if(!running||!e.isTrusted||COARSE)return;
    if(!mm0){mm0={x:e.clientX,y:e.clientY};return;}
    if(Math.hypot(e.clientX-mm0.x,e.clientY-mm0.y)>60)stop();
  },{capture:true,passive:true});

  var btn=document.getElementById('tbar-tour');
  if(btn){btn.textContent=tt.button||btn.textContent;btn.addEventListener('click',function(e){e.stopPropagation();mm0=null;setTimeout(run,150);});}
  TZH.tour=run;

  /* lancement automatique : ?visite, ou téléphone en paysage (une fois par session) */
  var auto=/[?&]visite\b/.test(location.search);
  if(LAND){try{auto=auto||sessionStorage.getItem('tz-tour-done')!=='1';}catch(e){auto=true;}}
  document.addEventListener('tz-launched',function(){
    if(auto)setTimeout(run,1800);
    /* téléphone en portrait : on invite à le tourner */
    if(COARSE&&!LAND&&innerWidth<=768){
      setTimeout(function(){
        var md=document.getElementById('mdesk');if(!md||document.getElementById('m-rotate'))return;
        var d=document.createElement('div');d.id='m-rotate';d.innerHTML='<span class="m-rot-ico" aria-hidden="true">↻</span><span>'+(tt.rotate||'')+'</span>';
        md.insertBefore(d,md.firstChild);
      },300);
    }
  });
  /* téléphone qui change d'orientation : on recharge dans la bonne version */
  if(COARSE&&Math.min(screen.width,screen.height)<=600&&matchMedia){
    var mq=matchMedia('(orientation:landscape)');
    var onRot=function(){if(mq.matches!==LAND){try{sessionStorage.removeItem('tz-boot');}catch(e){}location.reload();}};
    if(mq.addEventListener)mq.addEventListener('change',onRot);else if(mq.addListener)mq.addListener(onRot);
  }
})();
function buildCatWins(){
var cats=['wp','wt','ws','wm','wd'];
cats.forEach(function(cat){
  var grid=document.getElementById('wexp-'+cat);
  var statusEl=document.getElementById('wexp-status-'+cat);
  if(!grid)return;
  var catProjs=PROJECTS.filter(function(p){return p.cat===cat&&!isArchived(p)});
  if(statusEl)statusEl.textContent=catProjs.length+T(' objet',' item')+(catProjs.length!==1?'s':'');
  if(!catProjs.length){grid.innerHTML=emptyFolderHTML(cat);return;}
  catProjs.forEach(function(proj,idx){
    var ic=document.createElement('div');
    ic.className='wcat-icon';
    ic.title=L(proj,'title');
    ic.style.animationDelay=(idx*35)+'ms';
    ic.style.animation='icon-in .25s ease both';
    var CAT_CLR={wp:'#E8007A',wt:'#CC1111',ws:'#1F28CC',wm:'#7B00E8',wd:'#00A89D'};
    var firstImg=proj.media&&proj.media.find(function(m){return m.t==='img'||m.poster;});
    var thumbHTML;
    if(firstImg){
      thumbHTML='<img src="'+thumbUrl(firstImg.poster||firstImg.src)+'" alt="'+escAttr(L(proj,'title'))+'" loading="lazy" style="width:72px;height:auto;object-fit:contain;display:block;margin:0 auto 4px">';
    }else{
      var clr=CAT_CLR[cat]||'#444';
      thumbHTML='<div style="width:72px;height:72px;background:'+clr+';display:flex;align-items:center;justify-content:center;margin:0 auto 4px;border:1px solid rgba(255,255,255,.08);opacity:0.55"><span style="font-size:10px;color:rgba(255,255,255,.6);font-family:IBM Plex Mono,monospace;letter-spacing:.06em;text-transform:uppercase">—</span></div>';
    }
    ic.innerHTML=thumbHTML+'<span>'+L(proj,'title')+'</span>';
    ic.addEventListener('click',function(){
      grid.querySelectorAll('.wcat-icon').forEach(function(el){el.classList.remove('sel')});
      ic.classList.add('sel');
      if(statusEl)statusEl.textContent=L(proj,'title');
    });
    ic.dataset.proj=proj.id;
    ic.addEventListener('dblclick',function(){openProject(proj.id);});
    ic.addEventListener('click',function(){openProject(proj.id);});
    /* clavier : Tab pour atteindre, Entrée / Espace pour ouvrir */
    ic.tabIndex=0;ic.setAttribute('role','button');
    ic.setAttribute('aria-label',T('Ouvrir le projet ','Open project ')+L(proj,'title'));
    ic.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openProject(proj.id);}});
    grid.appendChild(ic);
  });
});
}

function openProject(projId){
var proj=PROJECTS.find(function(p){return p.id===projId});
if(!proj)return;
if(document.getElementById(projId)){openW(projId);return}

var w=document.createElement('div');
w.className='win proj-win';
w.id=projId;
/* fiche à ~92 % de l'écran (retour testeur 2026-12-15 : plus grande, sans passer en plein écran) */
var PW=Math.round(Math.min(Math.max(innerWidth*0.92,560),1600,innerWidth-40));
var PH=Math.round(Math.min(Math.max(innerHeight*0.9,460),1000,innerHeight-42-24));
var topOff=Math.max(20,Math.round((innerHeight-42-PH)/2));
var leftOff=Math.max(20,Math.round((innerWidth-PW)/2));
w.style.cssText='width:'+PW+'px;height:'+PH+'px;top:'+topOff+'px;left:'+leftOff+'px';

var mediaIdx=0;

function mediaHTML(m){
  if(m.t==='sep')return '<div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#0a0a0a;gap:14px"><div style="font-family:\'jetsam-collection-basilea\',sans-serif;font-size:62px;color:#fff;letter-spacing:.04em;text-align:center;line-height:1">'+sepLabel(m.label)+'</div><div style="width:80px;height:2px;background:#E8007A"></div></div>';
  if(m.t==='vid')return '<video style="max-width:100%;max-height:100%;display:block;width:100%;height:100%;object-fit:contain;background:#000" src="'+mediaUrl(m.src)+'"'+(m.poster?' poster="'+mediaUrl(m.poster)+'"':'')+' controls playsinline preload="metadata"></video>';
  return '<img style="max-width:100%;max-height:100%;display:block;width:100%;height:100%;object-fit:contain" src="'+mediaUrl(m.src)+'" alt="'+escAttr(L(proj,'title'))+'">';
}

var CAT_LABEL={wp:'Print',wt:'Upcycling',ws:T('DA','AD'),wm:'Motion',wd:'Web'};
var nMedia=proj.media.length;
var hasMedia=nMedia>0;

var leftHTML;
if(!hasMedia){
  var CAT_CLR2={wp:'#E8007A',wt:'#CC1111',ws:'#1F28CC',wm:'#7B00E8',wd:'#00A89D'};
  var plClr=CAT_CLR2[proj.cat]||'#444';
  leftHTML=
    '<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:#060606">'+
      '<div style="width:80px;height:80px;border:1px dashed rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center">'+
        '<div style="width:52px;height:52px;background:'+plClr+';opacity:.25"></div>'+
      '</div>'+
      '<div style="font-family:\'bd-terminal-vf\',monospace;font-size:10px;letter-spacing:.14em;color:rgba(255,255,255,.18);text-transform:uppercase">'+T('IMAGE PROJET','PROJECT IMAGE')+'</div>'+
    '</div>';
}else{
  leftHTML='<div class="wcar-wrap" id="wcar-'+projId+'">'+mediaHTML(proj.media[0])+'</div>';
}

var linkHTML=proj.link?'<a href="'+proj.link.url+'" target="_blank" rel="noopener" style="display:inline-block;margin-top:6px;color:var(--pink);text-decoration:none;border:1px solid rgba(232,0,122,.45);padding:5px 10px;font-size:10px;letter-spacing:.12em;font-family:\'bd-terminal-vf\',sans-serif;text-transform:uppercase">'+proj.link.label+'</a>':'';

var iconTag=CAT_ICON[proj.cat]?'<img src="'+CAT_ICON[proj.cat]+'" style="width:14px;height:14px;filter:brightness(10);flex-shrink:0">':'';
var breadcrumb=(CAT_LABEL[proj.cat]?CAT_LABEL[proj.cat]+' › ':'')+L(proj,'title');
var dotsHTML='<div class="wiz-dots" id="wdots-'+projId+'">';
for(var di=0;di<nMedia;di++)dotsHTML+='<div class="wiz-step-dot'+(di===0?' cur':'')+'" data-i="'+di+'"></div>';
dotsHTML+='</div>';

w.innerHTML=
'<div class="wtb">'+
  '<div class="wtb-icon">'+iconTag+'</div>'+
  '<span class="wtitle">'+breadcrumb+'</span>'+
  '<button class="wbtn wmax" data-w="'+projId+'">□</button>'+
  '<button class="wbtn wclose" data-w="'+projId+'">✕</button>'+
'</div>'+
'<div class="wmenu">'+
  '<span class="wmenu-item">'+T('Fichier','File')+'</span>'+
  '<span class="wmenu-item">'+T('Affichage','View')+'</span>'+
  '<span class="wmenu-item">'+T('Projet','Project')+'</span>'+
  '<span class="wmenu-item">'+T('Aide','Help')+'</span>'+
'</div>'+
'<div class="wbody-split" style="padding:0;gap:0;flex:1;overflow:hidden">'+
  '<div class="pw-mcol" style="flex:1 1 auto;min-width:0;display:flex;flex-direction:column;background:#000;overflow:hidden">'+
    leftHTML+
    (nMedia>1?dotsHTML:'')+
  '</div>'+
  '<div class="wiz-panel" tabindex="0" style="flex:0 0 '+(innerWidth<1100?300:340)+'px">'+
    '<div class="wiz-bubble">'+
      '<div class="wiz-title">'+L(proj,'title')+'</div>'+
      '<div class="wiz-sub">'+L(proj,'disciplines')+'</div>'+
    '</div>'+
    '<div class="wiz-meta">'+
      '<div class="wiz-meta-row"><span class="wiz-meta-key">Client</span><span class="wiz-meta-val">'+L(proj,'client')+'</span></div>'+
      '<div class="wiz-meta-row"><span class="wiz-meta-key">'+T('Année','Year')+'</span><span class="wiz-meta-val">'+proj.annee+'</span></div>'+
    '</div>'+
    '<div class="wiz-desc">'+L(proj,'desc')+'</div>'+
    caseHTML(proj,'wiz-case')+
    (linkHTML?'<div style="margin-top:auto">'+linkHTML+'</div>':'')+
  '</div>'+
'</div>'+
'<div class="win-ctrl-frame">'+
  (hasMedia?
    '<div class="vplayer-ctrl" id="vpc-'+projId+'">'+
      '<div class="vplayer-row">'+
        '<div class="vplayer-lcd" id="vpl-'+projId+'">◼ STOP</div>'+
        '<span class="vplayer-time" id="vpt-'+projId+'">0:00 / 0:00</span>'+
      '</div>'+
      '<div class="vplayer-row">'+
        '<button class="vplayer-btn" id="vpp-'+projId+'" title="'+T('Lecture / Pause','Play / Pause')+'">▶</button>'+
        '<button class="vplayer-btn" id="vps-'+projId+'" title="Stop">■</button>'+
        '<div class="vplayer-prog" id="vpb-'+projId+'"><div class="vplayer-prog-fill" id="vpf-'+projId+'"></div></div>'+
      '</div>'+
    '</div>'
  :'')+
  '<div class="win-footer-wiz" id="wfoot-'+projId+'">'+
    (nMedia>1?'<button class="win-fbtn" id="wcp-'+projId+'">'+T('◀ Préc','◀ Prev')+'</button>':'')+
    (nMedia>1?'<span class="wiz-nav-count" id="wcc-'+projId+'">1 / '+nMedia+'</span>':'')+
    (nMedia>1?'<button class="win-fbtn" id="wcn-'+projId+'">'+T('Suiv ▶','Next ▶')+'</button>':'')+
    '<span style="flex:1"></span>'+
    '<button class="win-fbtn def" id="wcl-'+projId+'">'+T('Fermer','Close')+'</button>'+
  '</div>'+
  '<div class="wstatusbar"><span>'+proj.annee+'</span><span>'+L(proj,'client')+'</span>'+(hasMedia?'<span>'+nMedia+T(' média',' media')+(nMedia>1&&LANG!=='en'?'s':'')+'</span>':'<span>'+T('À venir','Coming soon')+'</span>')+'</div>'+
'</div>'+
'<div class="wrz"></div>';

document.getElementById('desk').appendChild(w);


if(proj.media.length>0){
  var carWrap=document.getElementById('wcar-'+projId);
  var cntEl=document.getElementById('wcc-'+projId);

  function loaderHTML(){
    return '<div class="wcar-loader"><div class="wcar-loader-bar"><div class="wcar-loader-scan"></div></div><div class="wcar-loader-txt">'+T('CHARGEMENT','LOADING')+'</div></div>';
  }

  var slideToken=0;
  function setSlide(idx){
    mediaIdx=((idx%proj.media.length)+proj.media.length)%proj.media.length;
    var myToken=++slideToken;
    var vid=carWrap.querySelector('video');if(vid)vid.pause();
    var btns=Array.prototype.slice.call(carWrap.querySelectorAll('.wcar-btn'));
    var m=proj.media[mediaIdx];
    if(cntEl)cntEl.textContent=(mediaIdx+1)+' / '+proj.media.length;
    var dotsEl=document.getElementById('wdots-'+projId);
    if(dotsEl){dotsEl.querySelectorAll('.wiz-step-dot').forEach(function(d,i){d.classList.toggle('cur',i===mediaIdx);});}
    var vctrl=document.getElementById('vpc-'+projId);
    /* séparateur de section — affichage direct sans loader */
    if(m.t==='sep'){
      carWrap.innerHTML=mediaHTML(m);
      btns.forEach(function(b){carWrap.appendChild(b)});
      if(vctrl)vctrl.classList.remove('on');
      return;
    }
    /* show loader */
    carWrap.innerHTML=loaderHTML();
    btns.forEach(function(b){carWrap.appendChild(b)});
    if(m.t==='img'){
      if(vctrl)vctrl.classList.remove('on');
      var img=new Image();
      img.onload=function(){
        /* l'utilisateur a changé de diapo entre-temps : on ignore cette image */
        if(myToken!==slideToken)return;
        var loader=carWrap.querySelector('.wcar-loader');
        if(loader)loader.remove();
        var el=document.createElement('img');
        el.className='wcar-media';
        el.alt=L(proj,'title')+' — '+(mediaIdx+1)+'/'+proj.media.length;
        el.src=mediaUrl(m.src);
        el.addEventListener('click',function(){openLightbox(el.src);});
        carWrap.insertBefore(el,carWrap.firstChild);
      };
      img.onerror=img.onload;
      img.src=mediaUrl(m.src);
    }else{
      /* video: custom player */
      var loader=carWrap.querySelector('.wcar-loader');
      var vel=document.createElement('video');
      vel.style.cssText='max-width:100%;max-height:100%;display:block;width:100%;height:100%;object-fit:contain;background:#000';
      vel.src=mediaUrl(m.src);vel.setAttribute('playsinline','');if(m.poster)vel.poster=mediaUrl(m.poster);vel.preload='metadata';
      vel.addEventListener('canplay',function(){if(loader&&loader.parentNode)loader.remove()},{once:true});
      carWrap.insertBefore(vel,carWrap.firstChild);
      /* show custom controls */
      var ctrl=document.getElementById('vpc-'+projId);
      var ppBtn=document.getElementById('vpp-'+projId);
      var psBtn=document.getElementById('vps-'+projId);
      var prog=document.getElementById('vpb-'+projId);
      var fill=document.getElementById('vpf-'+projId);
      var timeEl=document.getElementById('vpt-'+projId);
      var lcdEl=document.getElementById('vpl-'+projId);
      if(ctrl){
        ctrl.classList.add('on');
        function fmtT(s){var m2=Math.floor(s/60),s2=Math.floor(s%60);return m2+':'+(s2<10?'0':'')+s2;}
        vel.addEventListener('timeupdate',function(){
          if(!vel.duration)return;
          fill.style.width=(vel.currentTime/vel.duration*100)+'%';
          timeEl.textContent=fmtT(vel.currentTime)+' / '+fmtT(vel.duration);
        });
        ppBtn.onclick=function(){
          if(vel.paused){vel.play();}else{vel.pause();}
          ppBtn.textContent=vel.paused?'▶':'⏸';
        };
        vel.addEventListener('play',function(){ppBtn.textContent='⏸';if(lcdEl)lcdEl.textContent=T('▶ LECTURE — ','▶ PLAYING — ')+L(proj,'title').toUpperCase();});
        vel.addEventListener('pause',function(){ppBtn.textContent='▶';if(lcdEl)lcdEl.textContent='❙❙ PAUSE';});
        vel.addEventListener('ended',function(){ppBtn.textContent='▶';if(lcdEl)lcdEl.textContent='◼ STOP';});
        psBtn.onclick=function(){vel.pause();vel.currentTime=0;ppBtn.textContent='▶';if(lcdEl)lcdEl.textContent='◼ STOP';};
        prog.onclick=function(e){
          if(!isFinite(vel.duration))return;
          var r=prog.getBoundingClientRect();
          vel.currentTime=(e.clientX-r.left)/r.width*vel.duration;
        };
        prog.tabIndex=0;prog.setAttribute('role','slider');prog.setAttribute('aria-label',T('Position dans la vidéo','Video position'));
        prog.onkeydown=function(e){
          if(!isFinite(vel.duration))return;
          if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();e.stopPropagation();vel.currentTime=Math.max(0,Math.min(vel.duration,vel.currentTime+(e.key==='ArrowRight'?5:-5)));}
        };
      }
    }
  }

  if(proj.media.length>1){
    var _wcp=document.getElementById('wcp-'+projId),_wcn=document.getElementById('wcn-'+projId);
    if(_wcp)_wcp.addEventListener('click',function(){setSlide(mediaIdx-1)});
    if(_wcn)_wcn.addEventListener('click',function(){setSlide(mediaIdx+1)});
  }
  /* on ouvre sur la première image (pas sur un intercalaire noir) */
  var firstReal=proj.media.findIndex(function(m){return m.t!=='sep';});
  setSlide(firstReal>0?firstReal:0);
}

labelWinBtns(w);
w.querySelector('.wclose').addEventListener('click',function(){playBip();closeW(projId);});
w.querySelector('.wmax').addEventListener('click',function(){
  if(w.classList.contains('maximized')){w.classList.remove('maximized');w.style.width=w._prevW||'';w.style.height=w._prevH||'';}
  else{w._prevW=w.style.width;w._prevH=w.style.height;w.classList.add('maximized');w.style.zIndex=++zTop;}
  syncCol(w);
});
var wclBtn=w.querySelector('#wcl-'+projId);
if(wclBtn)wclBtn.addEventListener('click',function(){playBip();closeW(projId);});

drag(w);resize(w);w.addEventListener('mousedown',function(e){if(!e.target.closest('button')){w.style.zIndex=++zTop;setActive(w.id);}});
/* (après la construction du lecteur et des points : la mesure du cadre doit être complète) */
/* Taille de la fiche selon le format du 1er média (16:9, 9:16, carré, affiche A, 4:5…) :
   la zone média prend exactement ce format, le panneau d'infos garde sa largeur, le tout centré.
   Format lu dans m.ratio ('16:9', 1.5…) s'il est donné, sinon sur la vignette (même proportions). */
(function(){
  var m0=proj.media[0];if(!m0)return;
  function parseR(r){if(typeof r==='number')return r;if(typeof r==='string'){var p=r.split(/[:x×\/]/);if(p.length===2&&+p[1])return (+p[0])/(+p[1]);}return 0;}
  function fit(r,anim){
    var wrap=w.querySelector('.wcar-wrap')||w.querySelector('.pw-mcol');if(!wrap||!r)return;
    /* la fenêtre est encore masquée avant l'animation d'ouverture : on la mesure invisible */
    var hid=!w.offsetWidth;if(hid){w.style.visibility='hidden';w.classList.add('open');}
    var chW=w.offsetWidth-wrap.offsetWidth,chH=w.offsetHeight-wrap.offsetHeight;
    if(hid){w.classList.remove('open');w.style.visibility='';}
    /* cascade : chaque fenêtre déjà ouverte (dossier, fiche, À propos…) décale la nouvelle de 28 px, comme Windows 98 */
    if(w._casc===undefined)w._casc=cascOff(w);
    var off=w._casc;
    /* au plus ~78 % de la largeur et ~84 % de la hauteur utile : on garde du bureau autour */
    var lowH=innerHeight<620,maxW=Math.round(innerWidth*(lowH?.9:.78))-off,maxH=Math.round((innerHeight-42)*(lowH?.95:.84))-off;
    var mh=Math.min(maxH-chH,(maxW-chW)/r),mw=mh*r;
    var W=Math.round(Math.max(560,mw+chW)),H=Math.round(Math.max(360,mh+chH));
    if(anim){w.style.transition='width .35s ease,height .35s ease,left .35s ease,top .35s ease';setTimeout(function(){w.style.transition='';},400);}
    w.style.width=W+'px';w.style.height=H+'px';
    w.style.left=Math.max(20,Math.round((innerWidth-off-W)/2))+off+'px';
    w.style.top=Math.max(12,Math.round((innerHeight-42-off-H)/2))+off+'px';
    w._fitW=w.style.width;
  }
  var r0=parseR(m0.ratio);
  if(r0){fit(r0);return;}
  var th=new Image();th.src=thumbUrl(m0.poster||m0.src);
  if(th.complete&&th.naturalWidth){fit(th.naturalWidth/th.naturalHeight);return;}
  fit(m0.t==='vid'?16/9:4/5);
  th.onload=function(){
    /* on ne bouge plus la fenêtre si l'utilisateur l'a déjà agrandie, redimensionnée ou fermée */
    if(!open.has(projId)||w.classList.contains('maximized')||w.style.width!==w._fitW)return;
    fit(th.naturalWidth/th.naturalHeight,true);
  };
})();
/* FLIP depuis la fenêtre catégorie parente */
var catWin=open.has(projHome(proj))?document.getElementById(projHome(proj)):null;
if(catWin){
  var cr=catWin.getBoundingClientRect();
  w.classList.add('open');
  var wr2=w.getBoundingClientRect();
  var dx2=cr.left+cr.width/2-(wr2.left+wr2.width/2);
  var dy2=cr.top+cr.height/2-(wr2.top+wr2.height/2);
  var sx2=Math.max(cr.width/wr2.width,.05);
  var sy2=Math.max(cr.height/wr2.height,.05);
  w.style.transition='none';
  w.style.transform='translate('+dx2+'px,'+dy2+'px) scale('+sx2+','+sy2+')';
  w.style.opacity='0';w.style.filter='blur(6px)';
  open.add(projId);w.style.zIndex=++zTop;
    setActive(projId);
  focusWin(w,document.activeElement);
  try{history.replaceState(null,'','#'+projId);}catch(e){}
  sndOpen();
  requestAnimationFrame(function(){requestAnimationFrame(function(){
    w.style.transition='';w.style.transform='';w.style.opacity='';w.style.filter='';
    w.classList.add('vis');
    syncCol(w);
    updateTbar();
  })});
}else{
  openW(projId);
}
}

/* Accessibilité : chaque fenêtre est un dialogue nommé par son titre ; elle prend le focus
   à l'ouverture, et le rend à l'élément qui l'a ouverte à la fermeture. */
function focusWin(w,opener){
  if(!w.hasAttribute('role')){
    w.setAttribute('role','dialog');
    var t=w.querySelector('.wtitle');
    if(t){if(!t.id)t.id=w.id+'-titre';w.setAttribute('aria-labelledby',t.id);}
    w.tabIndex=-1;
    var mx=w.querySelector('.wmax'),cl=w.querySelector('.wclose');
    if(mx)mx.setAttribute('aria-label',T('Agrandir','Maximize'));
    if(cl)cl.setAttribute('aria-label',T('Fermer','Close'));
  }
  if(opener&&opener!==document.body&&!w.contains(opener))w._opener=opener;
  setTimeout(function(){try{w.focus({preventScroll:true});}catch(e){}},60);
}
/* décalage en cascade : 28 px par fenêtre déjà ouverte (6 crans, puis on repart du centre) */
function cascOff(w){return ([].filter.call(document.querySelectorAll('#desk .win.open'),function(x){return x!==w&&x.offsetWidth;}).length%6)*28;}
function openW(id){
var w=document.getElementById(id);
if(!w)return;
if(open.has(id)){w.style.zIndex=++zTop;setActive(id);return}
/* fenêtre rouverte pendant son animation de fermeture : on efface l'état de fermeture */
w.style.transition='';w.style.transform='';w.style.opacity='';w.style.filter='';
/* style d'origine, pour la remettre à sa taille et au centre quand on la rouvre */
if(w._origCss===undefined)w._origCss=w.getAttribute('style')||'';
if(w.classList.contains('proj-win')&&!w.style.width){w.style.width='560px';w.style.height='460px';}
/* Taille à l'ouverture (retours testeur 2026-12-15), sauf fiches projets (taillées au format du média) :
   - dossier vide : format paysage de la page 404 ;
   - dossier avec projets : calé sur le nombre d'icônes (3 à 6 colonnes) ;
   - autres fenêtres : taille d'origine × échelle de l'écran (réf. 1440×900, entre ×0,85 et ×1,35). */
if(!w.classList.contains('proj-win')&&!w._positioned&&!w.classList.contains('maximized')){
  /* écran bas (iPhone en paysage) : on garde la largeur, seule la hauteur est plafonnée par capH */
  var sc=Math.min(1.35,Math.max(.85,innerHeight<620?innerWidth/1440:Math.min(innerWidth/1440,innerHeight/900)));
  var capW=innerWidth-40,capH=innerHeight-42-24,nw,nh;
  var exp=w.querySelector('.wcat-explorer');
  if(exp&&exp.querySelector('.dossier-vide')){nw=820*sc;nh=540*sc;}
  else if(exp){
    var n=exp.querySelectorAll('.wcat-icon').length||1,cols=Math.min(6,Math.max(3,n)),rows=Math.ceil(n/cols);
    /* taille d'origine (520×360 à l'échelle de l'écran) au minimum, plus grand s'il y a beaucoup de projets */
    nw=Math.max(520*sc,cols*94+40);nh=Math.max(360*sc,Math.min(rows,4)*100+90);
  }else{
    var o=document.createElement('div');o.style.cssText=w._origCss;
    nw=(parseInt(o.style.width)||parseInt(w.style.width)||520)*sc;
    nh=(parseInt(o.style.height)||parseInt(w.style.height)||360)*sc;
  }
  w.style.width=Math.round(Math.min(capW,nw))+'px';w.style.height=Math.round(Math.min(capH,nh))+'px';
}
if(!w.classList.contains('proj-win')&&!w._positioned){
  var ww=parseInt(w.style.width)||520,wh=parseInt(w.style.height)||360,co=cascOff(w);
  w.style.left=Math.min(innerWidth-ww-4,Math.max(20,Math.round((innerWidth-ww)/2))+co)+'px';
  w.style.top=Math.min(innerHeight-42-wh-4,Math.max(12,Math.round((innerHeight-42-wh)/2))+co)+'px';
  w._positioned=true;
}
sndOpen();
cur.classList.add('loading');
setTimeout(function(){cur.classList.remove('loading');},400);
open.add(id);
w.style.zIndex=++zTop;
w.classList.add('open');
focusWin(w,document.activeElement);
if(id==='wa'){
  var logo=document.getElementById('wa-logo');
  var panel=document.getElementById('wa-panel');
  if(logo&&panel){
    var dvdX=0,dvdY=0,dvdVx=1.1,dvdVy=0.75,dvdRaf=null;
    function dvdStop(){if(dvdRaf){cancelAnimationFrame(dvdRaf);dvdRaf=null;}}
    function dvdTick(){
      var pw=panel.offsetWidth-logo.offsetWidth;
      var ph=panel.offsetHeight-logo.offsetHeight;
      if(pw<=0||ph<=0){dvdRaf=requestAnimationFrame(dvdTick);return;}
      dvdX+=dvdVx; dvdY+=dvdVy;
      if(dvdX<=0){dvdX=0;dvdVx=Math.abs(dvdVx);}
      if(dvdX>=pw){dvdX=pw;dvdVx=-Math.abs(dvdVx);}
      if(dvdY<=0){dvdY=0;dvdVy=Math.abs(dvdVy);}
      if(dvdY>=ph){dvdY=ph;dvdVy=-Math.abs(dvdVy);}
      logo.style.left=dvdX+'px';logo.style.top=dvdY+'px';
      dvdRaf=requestAnimationFrame(dvdTick);
    }
    dvdStop();
    dvdX=Math.random()*50; dvdY=Math.random()*50;
    if(logo.complete&&logo.naturalWidth){dvdRaf=requestAnimationFrame(dvdTick);}
    else logo.addEventListener('load',function(){dvdRaf=requestAnimationFrame(dvdTick);},{once:true});
    logo._dvdStop=dvdStop;
  }
  /* Speech bubble */
  var WA_QUOTES=LANG==='en'?['The world is burning.','I use graphic design\nto build worlds.','Baroque or nothing.','We don\'t ask\nfor permission.','Pick a side.','Identity\nis something you build.']:['Le monde brûle.','J\'utilise le graphisme\npour construire des mondes.','Baroque ou rien.','On ne demande pas\nla permission.','Choisis ton camp.','L\'identité,\nça se construit.'];
  if(!window._waQIdx)window._waQIdx=Math.floor(Math.random()*WA_QUOTES.length);
  var bubtxt=document.getElementById('wa-bubble-txt');
  var bub=document.getElementById('wa-bubble');
  function waBubNext(){window._waQIdx=(window._waQIdx+1)%WA_QUOTES.length;if(bubtxt)bubtxt.textContent=WA_QUOTES[window._waQIdx];}
  if(bubtxt)bubtxt.textContent=WA_QUOTES[window._waQIdx];
  if(bub&&!bub._wired){bub.addEventListener('click',waBubNext);bub._wired=true;}
  if(logo&&!logo._wired){logo.addEventListener('click',waBubNext);logo._wired=true;}
  /* Gallery */
  var gal=document.getElementById('wa-gallery');
  if(gal&&!gal.children.length&&!PROJECTS.length){gal.innerHTML=emptyFolderHTML('wa');}
  if(gal&&!gal.children.length){
    PROJECTS.forEach(function(proj){
      var firstImg=proj.media&&proj.media.find(function(m){return m.t==='img'||m.poster;});
      var cell=document.createElement('div');
      cell.style.cssText='cursor:pointer;border:2px solid;border-color:#fff #808080 #808080 #fff;overflow:hidden;background:#0a0a0a;box-shadow:1px 1px 0 #000';
      cell.title=L(proj,'title');
      if(firstImg){
        var img=document.createElement('img');
        img.src=thumbUrl(firstImg.poster||firstImg.src);img.alt=L(proj,'title');img.loading='lazy';
        img.style.cssText='width:100%;height:auto;object-fit:contain;display:block;background:#0a0a0a';
        img.onerror=function(){this.style.display='none'};
        cell.appendChild(img);
      }else{
        var ph=document.createElement('div');
        ph.style.cssText='width:100%;height:68px;display:flex;align-items:center;justify-content:center';
        ph.innerHTML='<span style="color:#333;font-size:20px">—</span>';
        cell.appendChild(ph);
      }
      var lbl=document.createElement('div');
      lbl.style.cssText='font-family:\'ltr-ncnd-variable\',sans-serif;font-size:10px;padding:2px 4px;background:#c0c0c0;color:#000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border-top:1px solid #808080';
      lbl.textContent=L(proj,'title');
      cell.appendChild(lbl);
      cell.addEventListener('click',function(){closeW('wa');setTimeout(function(){openProject(proj.id);},120);});
      gal.appendChild(cell);
    });
  }
  /* Shortcuts + secrets (une seule fois) */
  var sc=document.getElementById('wa-shortcuts');
  if(sc&&!sc.children.length){
    (LANG==='en'?[['Esc','Close the active window'],['← →','Browse the carousel'],['↑ ↓','Switch category'],['Right click','Context menu'],['Enter','Open selection']]:[['Échap','Fermer la fenêtre active'],['← →','Naviguer dans le carousel'],['↑ ↓','Changer de catégorie'],['Clic droit','Menu contextuel'],['Entrée','Ouvrir la sélection']]).forEach(function(s){
      var r=document.createElement('div');r.style.cssText='display:flex;align-items:center;gap:10px;margin-bottom:6px';
      r.innerHTML='<span style="font-family:\'ltr-ncnd-variable\',sans-serif;font-size:10px;padding:1px 7px;border:2px solid;border-color:#fff #808080 #808080 #fff;background:#c0c0c0;color:#000;white-space:nowrap;box-shadow:1px 1px 0 #000;flex-shrink:0">'+s[0]+'</span><span style="font-family:\'ltr-ncnd-variable\',sans-serif;font-size:11px;color:#000">'+s[1]+'</span>';
      sc.appendChild(r);
    });
  }
  var se=document.getElementById('wa-secrets');
  if(se&&!se.children.length){
    (LANG==='en'?[['Jeff','A local celebrity is watching your desktop'],['Idle 1min30','A Win98 alert shows up'],['Baroque frame','Appears around the active window'],['Double-click the background','A secret VHS tape']]:[['Jeff','Une célébrité locale surveille ton bureau'],['Inactivité 1min30','Une alerte Win98 apparaît'],['Cadre baroque','S\'affiche quand une fenêtre est active'],['Double-clic sur le fond','Une VHS secrète']]).forEach(function(s){
      var r=document.createElement('div');r.style.cssText='display:flex;align-items:center;gap:10px;margin-bottom:6px';
      r.innerHTML='<span style="font-family:\'ltr-ncnd-variable\',sans-serif;font-size:10px;padding:1px 7px;border:2px solid;border-color:#808080 #fff #fff #808080;background:#c0c0c0;color:#000;white-space:nowrap;flex-shrink:0">'+s[0]+'</span><span style="font-family:\'ltr-ncnd-variable\',sans-serif;font-size:11px;color:#000">'+s[1]+'</span>';
      se.appendChild(r);
    });
  }
}
setActive(id);
try{history.replaceState(null,'','#'+id);}catch(e){}
var icon=document.querySelector('.icon[data-win="'+id.replace(/^pw-/,'')+'"], .icon[data-win="'+id+'"]');
if(icon){
  var ir=icon.getBoundingClientRect();
  var wr=w.getBoundingClientRect();
  var dx=ir.left+ir.width/2-(wr.left+wr.width/2);
  var dy=ir.top+ir.height/2-(wr.top+wr.height/2);
  var sx=Math.max(ir.width/wr.width,.04);
  var sy=Math.max(ir.height/wr.height,.04);
  w.style.transition='none';
  w.style.transform='translate('+dx+'px,'+dy+'px) scale('+sx+','+sy+')';
  w.style.opacity='0';
  w.style.filter='blur(6px)';
  requestAnimationFrame(function(){requestAnimationFrame(function(){
    w.style.transition='';
    w.style.transform='';
    w.style.opacity='';
    w.style.filter='';
    w.classList.add('vis');
    syncCol(w);
  })});
}else{
  requestAnimationFrame(function(){requestAnimationFrame(function(){w.classList.add('vis');syncCol(w);})});
}
updateTbar()
}

function closeW(id,opts){
var w=document.getElementById(id);
if(!w)return;
var noReopen=!!(opts&&opts.noReopen);
/* rend le focus à l'élément qui avait ouvert la fenêtre */
var op=w._opener;
if(op&&document.contains(op)&&op.getClientRects().length){try{op.focus({preventScroll:true});}catch(e){}}
/* coupe toute vidéo en cours dans la fenêtre */
w.querySelectorAll('video').forEach(function(v){v.pause();});
if(id==='wa'){var lg=document.getElementById('wa-logo');if(lg&&lg._dvdStop)lg._dvdStop();}
open.delete(id);
try{history.replaceState(null,'','#');}catch(e){}
sndClose();
updateTbar();
var fr=document.getElementById('baroque-frame');
if(fr&&w.classList.contains('active'))fr.classList.remove('on');
/* Reverse FLIP — vers la fenêtre catégorie ou l'icône */
var proj=PROJECTS.find(function(p){return p.id===id});
var target=proj?(open.has(projHome(proj))?document.getElementById(projHome(proj)):document.querySelector('.icon[data-win="'+projHome(proj)+'"]')):document.querySelector('.icon[data-win="'+id+'"]');
if(target){
  var tr=target.getBoundingClientRect();
  var wr=w.getBoundingClientRect();
  var dx=tr.left+tr.width/2-(wr.left+wr.width/2);
  var dy=tr.top+tr.height/2-(wr.top+wr.height/2);
  var sx=Math.max(tr.width/wr.width,.03);
  var sy=Math.max(tr.height/wr.height,.03);
  w.style.transition='transform .28s cubic-bezier(.4,0,.8,.6),opacity .22s ease,filter .25s ease';
  w.style.transform='translate('+dx+'px,'+dy+'px) scale('+sx+','+sy+')';
  w.style.opacity='0';w.style.filter='blur(8px)';
  var isProj=w.classList.contains('proj-win');
  var projCat=proj?projHome(proj):null;
  setTimeout(function(){
    if(open.has(id))return; /* rouverte entre-temps : on ne la cache pas */
    w.classList.remove('vis','open');
    if(isProj){
      if(w._dragCleanup)w._dragCleanup();
      w.remove();
      if(projCat&&!noReopen&&!open.has(projCat))setTimeout(function(){openW(projCat);},120);
    }
    else{w.style.cssText=w._origCss||'';w._positioned=false;w.classList.remove('maximized');}
  },290);
}else{
  w.classList.remove('vis');
  setTimeout(function(){if(!open.has(id))w.classList.remove('open');},240);
}
}

var BQ={l:45,t:160,r:45,b:80};
function updateBaroqueFrame(id){
  var fr=document.getElementById('baroque-frame');
  if(!fr)return;
  var w=id?document.getElementById(id):null;
  if(!w||w.classList.contains('proj-win')||w.id==='wa'||w.classList.contains('maximized')){fr.classList.remove('on');return;}
  fr.style.left=(w.offsetLeft-BQ.l)+'px';
  fr.style.top=(w.offsetTop-BQ.t)+'px';
  fr.style.width=(w.offsetWidth+BQ.l+BQ.r)+'px';
  fr.style.height=(w.offsetHeight+BQ.t+BQ.b)+'px';
  fr.classList.add('on');
}
function setActive(id){
document.querySelectorAll('.win.active').forEach(function(w){w.classList.remove('active');});
var w=document.getElementById(id);if(w)w.classList.add('active');
document.querySelectorAll('.tbtn').forEach(function(b){b.classList.toggle('act',b.id==='tbtn-'+id);});
updateBaroqueFrame(id);
}

function updateTbar(){
var tb=document.getElementById('tbar-wins');
tb.innerHTML='';
var activeId=document.querySelector('.win.active');
activeId=activeId?activeId.id:null;
open.forEach(function(id){
var w=document.getElementById(id);
if(!w)return;
var titleEl=w.querySelector('.wtitle');
var b=document.createElement('button');
b.className='tbtn'+(id===activeId?' act':'');
b.id='tbtn-'+id;
/* preview du premier média pour les fenêtres projet */
var proj=PROJECTS.find(function(p){return p.id===id;});
var imgTag='';
if(proj){
  var firstImg=proj.media&&proj.media.find(function(m){return m.t==='img'||m.poster;});
  if(firstImg)imgTag='<img src="'+thumbUrl(firstImg.poster||firstImg.src)+'" alt="" style="width:18px;height:18px;object-fit:cover;flex-shrink:0;border:1px solid rgba(255,255,255,.15)">';
}
b.innerHTML=imgTag+'<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:120px">'+(titleEl?titleEl.textContent.trim().slice(0,22):id)+'</span>';
b.style.display='flex';b.style.alignItems='center';b.style.gap='4px';
b.addEventListener('click',function(){w.style.zIndex=++zTop;setActive(id);});
tb.appendChild(b)
})
}

var COL_OX=35,COL_OY=60;
function syncCol(w){/* colonnes gérées par CSS ::before sur .win.active */}

/* Une fiche projet en version mobile (cartes des catégories et de la corbeille) */
function mobileProjHTML(p){
    var media=p.media.map(function(m){
      if(m.t==='sep')return '<div class="mproj-sep">'+sepLabel(m.label)+'</div>';
      if(m.t==='vid')return '<video class="mproj-media" src="'+mediaUrl(m.src)+'"'+(m.poster?' poster="'+mediaUrl(m.poster)+'"':'')+' controls playsinline preload="metadata"></video>';
      return '<img class="mproj-media" src="'+mediaUrl(m.src)+'" alt="'+escAttr(L(p,'title'))+'" loading="lazy" decoding="async">';
    }).join('');
    return '<article class="mproj" id="m-'+p.id+'">'+
      '<h3 class="mproj-title">'+L(p,'title')+'</h3>'+
      '<div class="mproj-meta">'+L(p,'disciplines')+' · '+p.annee+(L(p,'client')?' · '+L(p,'client'):'')+'</div>'+
      '<p class="mproj-desc">'+L(p,'desc')+'</p>'+
      caseHTML(p,'mcase')+
      (p.link?'<a class="mproj-link" href="'+p.link.url+'" target="_blank" rel="noopener">↗ '+(p.link.label||T('Voir le projet','View project'))+'</a>':'')+
      (media||'<div class="mproj-desc" style="opacity:.5">'+T('Images à venir','Images coming soon')+'</div>')+
    '</article>';
}
/* Version mobile : une carte par catégorie (tous les projets, images en lazy-load)
   + une carte About propre (profil + liens), sans dupliquer d'ID du bureau. */
function buildMobile(){
var md=document.getElementById('mdesk');
if(md.childElementCount)return;
function makeCard(id,iconSrc,title,bodyHTML){
  var card=document.createElement('div');
  card.className='mcard';card.id='m-'+id;
  var head=document.createElement('button');
  head.className='mhead';head.type='button';
  head.setAttribute('aria-expanded','false');
  head.innerHTML=(iconSrc?'<span class="isym"><img src="'+iconSrc+'" alt="" style="width:22px;height:22px;filter:invert(1)"></span>':'')+
    '<span class="mtitle">'+title+'</span><span class="mchev" aria-hidden="true">▾</span>';
  var body=document.createElement('div');
  body.className='mbody';
  body.innerHTML='<div class="mbody-in">'+bodyHTML+'</div>';
  head.addEventListener('click',function(){
    var on=card.classList.toggle('on');
    head.setAttribute('aria-expanded',on?'true':'false');
  });
  card.appendChild(head);card.appendChild(body);
  md.appendChild(card);
  return card;
}
['wp','wt','ws','wm','wd'].forEach(function(cat){
  var win=document.getElementById(cat);
  var titleEl=win&&win.querySelector('.wtitle');
  var projs=PROJECTS.filter(function(p){return p.cat===cat&&!isArchived(p);});
  var html=projs.length?projs.map(mobileProjHTML).join(''):emptyFolderHTML(cat);
  makeCard(cat,CAT_ICON[cat],titleEl?titleEl.textContent.trim():cat,html);
});
/* About */
var prof=document.getElementById('wa-profil');
var links=document.getElementById('wa-options');
links=links&&links.nextElementSibling;
var aboutHTML='<div class="mabout-name">Hugo Galtier d\'Auriac</div><div class="mproj-meta">'+T('Graphiste · DA · Identité visuelle — Montpellier, freelance','Graphic designer · Art director — Montpellier, France · freelance')+'</div>'+
  (prof?'<div class="mabout-profil">'+prof.innerHTML.replace(/\sid="[^"]*"/g,'')+'</div>':'')+
  (links?'<div class="mabout-links">'+links.innerHTML.replace(/\sid="[^"]*"/g,'')+'</div>':'');
makeCard('wa','assets/ui/bb-icone-2.webp','About — Tchoupizébré',aboutHTML);
/* cartes « système » : LISEZ-MOI en tête, puis contact, CV, corbeille */
var rmCard=makeCard('wr','assets/ui/bb-icone-lisezmoi.png',T('LISEZ-MOI.txt','README.txt'),readmeMobileHTML());
md.insertBefore(rmCard,md.firstChild);rmCard.classList.add('on');rmCard.querySelector('.mhead').setAttribute('aria-expanded','true');
/* À la une : le projet marqué une:true (sinon le premier de la liste) en grande carte, juste sous LISEZ-MOI */
var une=PROJECTS.filter(function(p){return !isArchived(p);});
une=une.filter(function(p){return p.une;})[0]||une[0];
if(une){
  var um=(une.media||[]).filter(function(m){return m.t!=='sep';})[0];
  var umedia=!um?'':um.t==='vid'
    ?'<video class="mproj-media mune-media" src="'+mediaUrl(um.src)+'"'+(um.poster?' poster="'+mediaUrl(um.poster)+'"':'')+' controls playsinline preload="none"></video>'
    :'<img class="mproj-media mune-media" src="'+mediaUrl(um.src)+'" alt="'+escAttr(L(une,'title'))+'" decoding="async">';
  var unCard=makeCard('une',CAT_ICON[une.cat],T('À la une','Featured')+' — '+L(une,'title'),
    '<div class="mune">'+umedia+
    '<h3 class="mproj-title">'+L(une,'title')+'</h3>'+
    '<div class="mproj-meta">'+L(une,'disciplines')+' · '+une.annee+'</div>'+
    '<p class="mproj-desc">'+L(une,'desc')+'</p>'+
    '<a href="#" class="mune-more" data-win="'+une.cat+'">→ '+T('Tous les projets ','All projects: ')+((document.querySelector('#'+une.cat+' .wtitle')||{}).textContent||'').trim()+'</a></div>');
  unCard.classList.add('mcard-une','on');unCard.querySelector('.mhead').setAttribute('aria-expanded','true');
  md.insertBefore(unCard,rmCard.nextSibling);
  /* une seule vidéo joue à la fois entre la carte À la une et la carte de la catégorie */
  md.addEventListener('play',function(e){md.querySelectorAll('video').forEach(function(v){if(v!==e.target&&!v.paused)v.pause();});},true);
}
makeCard('wc','assets/ui/bb-icone-contact.png','Contact.exe',contactHTML());
makeCard('wcv','assets/ui/bb-icone-cv.png','CV.pdf',cvHTML().replace(/<object[\s\S]*?<\/object>/,''));
if(binCount())makeCard('wbin','assets/ui/bb-icone-corbeille.png',T('Corbeille','Recycle Bin'),
  archivedProjects().map(mobileProjHTML).join('')+((TZ.bin||[]).length?binHTML():''));
/* liens internes des cartes mobiles */
md.addEventListener('click',function(e){
  var a=e.target.closest('[data-proj],[data-win]');if(!a||a.classList.contains('mhead'))return;
  e.preventDefault();
  var pid=a.dataset.proj,proj=pid&&PROJECTS.find(function(x){return x.id===pid;});
  var card=document.getElementById('m-'+(proj?projHome(proj):a.dataset.win));
  if(!card)return;
  card.classList.add('on');card.querySelector('.mhead').setAttribute('aria-expanded','true');
  var target=proj?document.getElementById('m-'+proj.id):card;
  setTimeout(function(){target.scrollIntoView({block:'start',behavior:'smooth'});},60);
});
md.querySelectorAll('.bin-item').forEach(function(it){it.addEventListener('click',function(){openLightbox(it.dataset.src);});});
/* lien direct sur mobile : ouvre la carte concernée */
var h=location.hash.replace('#','').toLowerCase();
if(h){
  var pid=h.indexOf('pw-')===0?h:'pw-'+h;
  var proj=PROJECTS.find(function(p){return p.id===pid;});
  var cardId=proj?proj.cat:h;
  var c=document.getElementById('m-'+cardId);
  if(c){c.classList.add('on');c.querySelector('.mhead').setAttribute('aria-expanded','true');
    var target=proj?document.getElementById('m-'+proj.id):c;
    setTimeout(function(){target.scrollIntoView({block:'start'});},100);}
}
/* bouton Contact toujours visible sur téléphone */
if(!document.getElementById('m-fab')){
  var fab=document.createElement('button');fab.type='button';fab.id='m-fab';fab.textContent=(C(TZ.readme)||{}).contactBtn||'✉ Contact';
  fab.addEventListener('click',function(){var c=document.getElementById('m-wc');if(!c)return;c.classList.add('on');c.querySelector('.mhead').setAttribute('aria-expanded','true');setTimeout(function(){c.scrollIntoView({block:'start',behavior:'smooth'});},60);});
  document.body.appendChild(fab);
}
var mclk=document.getElementById('mb-clock');
function mtick(){var n=new Date();mclk.textContent=('0'+n.getHours()).slice(-2)+':'+('0'+n.getMinutes()).slice(-2)}
mtick();setInterval(mtick,1000)
}

function initDesk(){
buildCatWins();
buildSysWins();
placeSysIcons();
window.addEventListener('resize',placeSysIcons);
/* Fermer les fenêtres catégorie via wclose — déjà géré par le listener global wclose */
buildMobile();
var clk=document.getElementById('tbar-clock');
function tick(){
var n=new Date();
clk.textContent=('0'+n.getHours()).slice(-2)+':'+('0'+n.getMinutes()).slice(-2)+':'+('0'+n.getSeconds()).slice(-2)
}
tick();setInterval(tick,1000);

/* Start menu */
var smEl=document.getElementById('start-menu');
var smOpen=false;
function smToggle(){smOpen=!smOpen;smEl.classList.toggle('open',smOpen);}
function smClose(){smOpen=false;smEl.classList.remove('open');}
document.getElementById('tbar-logo').addEventListener('click',function(e){e.stopPropagation();smToggle();});
/* Clavier : Entrée/Espace ouvre le menu, flèches pour choisir, Échap pour fermer */
(function(){
  var logo=document.getElementById('tbar-logo');
  logo.setAttribute('role','button');logo.tabIndex=0;logo.setAttribute('aria-haspopup','menu');
  logo.setAttribute('aria-controls','start-menu');logo.setAttribute('aria-expanded','false');
  logo.setAttribute('aria-label',T('Menu Démarrer','Start menu'));
  smEl.setAttribute('role','menu');smEl.setAttribute('aria-label',T('Menu Démarrer','Start menu'));
  var items=[].slice.call(smEl.querySelectorAll('.sm-item'));
  items.forEach(function(it){it.setAttribute('role','menuitem');it.tabIndex=-1;});
  new MutationObserver(function(){logo.setAttribute('aria-expanded',smEl.classList.contains('open')?'true':'false');}).observe(smEl,{attributes:true,attributeFilter:['class']});
  function vis(){return items.filter(function(it){return it.offsetParent!==null;});}
  function focusAt(i){var v=vis();if(!v.length)return;v[(i+v.length)%v.length].focus();}
  logo.addEventListener('keydown',function(e){
    if(e.key==='Enter'||e.key===' '||e.key==='ArrowUp'){e.preventDefault();if(!smOpen)smToggle();focusAt(e.key==='ArrowUp'?-1:0);}
  });
  smEl.addEventListener('keydown',function(e){
    var v=vis(),i=v.indexOf(document.activeElement);
    if(e.key==='ArrowDown'){e.preventDefault();focusAt(i+1);}
    else if(e.key==='ArrowUp'){e.preventDefault();focusAt(i-1);}
    else if(e.key==='Home'){e.preventDefault();focusAt(0);}
    else if(e.key==='End'){e.preventDefault();focusAt(-1);}
    else if(e.key==='Enter'||e.key===' '){e.preventDefault();if(document.activeElement&&document.activeElement.classList.contains('sm-item'))document.activeElement.click();}
    else if(e.key==='Escape'){e.preventDefault();smClose();logo.focus();}
    else if(e.key==='Tab'){smClose();}
  });
})();
smEl.querySelectorAll('.sm-item[data-w]').forEach(function(it){
  it.addEventListener('click',function(){smClose();openW(it.dataset.w);});
});
document.getElementById('sm-closeall').addEventListener('click',function(){
  smClose();
  var ids=Array.from(open);
  ids.forEach(function(id){closeW(id,{noReopen:true});});
});
document.addEventListener('click',function(e){if(!e.target.closest('#start-menu,#tbar-logo'))smClose();});

document.querySelectorAll('.icon').forEach(function(ic,i){
ic.style.opacity='0';ic.style.transform='translateY(10px)';
setTimeout(function(){
ic.style.transition='opacity .35s,transform .35s';
ic.style.opacity='1';ic.style.transform='none'
},i*70+100);
ic.addEventListener('dblclick',function(){openW(ic.dataset.win)});
/* un simple clic suffit (beaucoup de visiteurs ne pensent pas au double-clic) */
ic.addEventListener('click',function(){openW(ic.dataset.win)});
ic.tabIndex=0;ic.setAttribute('role','button');
var lbl=ic.querySelector('.ilbl');
ic.setAttribute('aria-label',T('Ouvrir ','Open ')+(lbl?lbl.textContent.trim():ic.dataset.win));
ic.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openW(ic.dataset.win);}});
});

document.querySelectorAll('.win').forEach(function(w){drag(w);resize(w);w.addEventListener('mousedown',function(e){if(!e.target.closest('button')){w.style.zIndex=++zTop;setActive(w.id);}});});

/* 6+7 — sons UI (playBip défini plus haut avant openProject) */

labelWinBtns();
document.querySelectorAll('.wclose').forEach(function(b){
b.addEventListener('click',function(){playBip();closeW(b.dataset.w)})
});

document.querySelectorAll('.wmax').forEach(function(b){
b.addEventListener('click',function(){
playBip();
var w=document.getElementById(b.dataset.w);
if(!w)return;
if(w.classList.contains('maximized')){
w.classList.remove('maximized');
w.style.width=w._prevW||'';w.style.height=w._prevH||'';
}else{
w._prevW=w.style.width;w._prevH=w.style.height;
w.classList.add('maximized');
w.style.zIndex=++zTop;
}
syncCol(w);
})
});

/* double-clic sur la barre de titre = agrandir : géré dans drag(w) */

document.getElementById('desk').addEventListener('mousedown',function(e){
var w=e.target.closest('.win');
if(w){w.style.zIndex=++zTop;setActive(w.id);}
});

/* 6 — Échap ferme la fenêtre active / ← → navigation entre projets */
document.addEventListener('keydown',function(e){
if(e.key==='Escape'){
  var lbx=document.getElementById('lightbox');
  if(lbx&&lbx.classList.contains('on')){lbx.classList.remove('on');return;}
  var vhsM=document.getElementById('vhs-modal');
  if(vhsM&&vhsM.style.display==='flex'){vhsClose();return;}
  var vm=document.getElementById('vmodal');
  var vv=document.getElementById('vmodal-video');
  if(vm&&vm.style.display!=='none'){vm.style.display='none';if(vv){vv.pause();vv.src='';}return;}
  document.getElementById('lb').style.display='none';
  var topZ=-1,topId=null;
  open.forEach(function(id){
    var w=document.getElementById(id);
    if(w&&parseInt(w.style.zIndex||0)>topZ){topZ=parseInt(w.style.zIndex);topId=id;}
  });
  if(topId){playBip();closeW(topId);}
}
if(e.key==='ArrowUp'||e.key==='ArrowDown'){
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
  /* dans un texte qui défile (description d'un projet…), les flèches font défiler */
  var scr=e.target.closest&&e.target.closest('.wiz-panel,.sys-body,.wcat-explorer,#mdesk');
  if(scr&&scr.scrollHeight>scr.clientHeight+2)return;
  var CATS=['wp','wt','ws','wm','wd'];
  var act=document.querySelector('.win.active');
  if(!act||!open.has(act.id))return;
  var proj=PROJECTS.find(function(p){return p.id===act.id});
  var curCat=proj?proj.cat:act.id;
  var catIdx=CATS.indexOf(curCat);
  /* fenêtre hors catégorie (About…) : on laisse les flèches faire défiler */
  if(catIdx===-1)return;
  var nextCat=e.key==='ArrowDown'?CATS[catIdx+1]:CATS[catIdx-1];
  if(!nextCat)return;
  e.preventDefault();
  closeW(act.id,{noReopen:true});
  setTimeout(function(){
    var firstProj=PROJECTS.find(function(p){return p.cat===nextCat});
    if(firstProj)openProject(firstProj.id);
    else openW(nextCat);
  },120);
}
if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  /* sur la barre de progression vidéo, les flèches avancent/reculent la vidéo */
  if(e.target.closest&&e.target.closest('.vplayer-prog'))return;
  var vm3=document.getElementById('vmodal');if(vm3&&vm3.style.display!=='none')return;
  var topZ=-1,topId=null;
  open.forEach(function(id){
    var w=document.getElementById(id);
    if(w&&w.classList.contains('proj-win')&&parseInt(w.style.zIndex||0)>topZ){
      topZ=parseInt(w.style.zIndex);topId=id;
    }
  });
  if(!topId)return;
  var btn=document.getElementById(e.key==='ArrowLeft'?'wcp-'+topId:'wcn-'+topId);
  if(btn){btn.click();e.preventDefault();}
}
},true);

/* 9 — Favicon animé sur onglet inactif */
(function(){
  var cv=document.createElement('canvas');cv.width=32;cv.height=32;
  var cx=cv.getContext('2d');
  var fav=document.querySelector('link[rel="icon"]');
  var img=new Image();img.src='assets/ui/bb-favicon.webp';
  var pulse=0,dir=1,raf;
  function drawFav(){
    cx.clearRect(0,0,32,32);
    cx.globalAlpha=1;cx.drawImage(img,0,0,32,32);
    cx.globalAlpha=0.35+0.35*Math.sin(pulse);
    cx.fillStyle='#E8007A';cx.fillRect(0,0,32,32);
    cx.globalAlpha=1;
    fav.href=cv.toDataURL();
    pulse+=0.15*dir;
  }
  img.onload=function(){
    document.addEventListener('visibilitychange',function(){
      if(document.hidden){raf=setInterval(drawFav,60);}
      else{clearInterval(raf);fav.href='assets/ui/bb-favicon.webp';}
    });
  };
})();

document.addEventListener('contextmenu',function(e){
e.preventDefault();
var c=document.getElementById('ctx');
c.style.display='block';
c.style.left=Math.min(e.clientX,innerWidth-160)+'px';
c.style.top=Math.min(e.clientY,innerHeight-220)+'px'
});
document.addEventListener('click',function(){document.getElementById('ctx').style.display='none'});

document.querySelectorAll('.ci').forEach(function(ci){
ci.addEventListener('click',function(){
var a=ci.dataset.a;
if(a==='reload')location.reload();
else if(a)openW(a)
})
});

document.querySelectorAll('.gi').forEach(function(gi){
gi.addEventListener('click',function(){
var img=gi.querySelector('img');
if(!img)return;
document.getElementById('lb-img').src=img.src;
document.getElementById('lb').style.display='flex'
})
});

document.getElementById('lb-x').addEventListener('click',function(){document.getElementById('lb').style.display='none'});
document.getElementById('lb').addEventListener('click',function(e){if(e.target===this)this.style.display='none'});

// Video modal
var vmodal=document.getElementById('vmodal');
var vvideo=document.getElementById('vmodal-video');
var vbar=document.getElementById('vmodal-bar');
var vpct=document.getElementById('vmodal-pct');
var vloading=document.getElementById('vmodal-loading');

function openVModal(src,title){
  document.getElementById('vmodal-title').textContent=title;
  vmodal.style.display='flex';
  vvideo.src='';
  vvideo.style.display='none';
  vloading.style.display='block';
  vbar.style.width='0%'; vpct.textContent='0%';
  vvideo.src=src;
  vvideo.load();
}

vvideo.addEventListener('progress',function(){
  if(!vvideo.duration)return;
  var pct=vvideo.buffered.length?Math.round(vvideo.buffered.end(vvideo.buffered.length-1)/vvideo.duration*100):0;
  vbar.style.width=pct+'%'; vpct.textContent=pct+'%';
});
vvideo.addEventListener('canplay',function(){
  vloading.style.display='none';
  vvideo.style.display='block';
  vbar.style.width='100%'; vpct.textContent='100%';
  vvideo.play();
});

document.getElementById('vmodal-close').addEventListener('click',function(){
  vmodal.style.display='none';
  vvideo.pause(); vvideo.src='';
});
vmodal.addEventListener('click',function(e){if(e.target===vmodal){vmodal.style.display='none';vvideo.pause();vvideo.src='';}});

document.querySelectorAll('.vcard').forEach(function(c){
  c.addEventListener('click',function(){openVModal(c.dataset.src,c.dataset.title)});
});

// Scroll infini horizontal
initHScroll();

// Screensaver
var ssTimer,ssRaf,ssActive=false,ssData={};
var driftTimer,driftRaf,driftActive=false,driftData={};
/* une vidéo en lecture = le visiteur regarde, il n'est pas inactif */
function mediaPlaying(){
  return Array.prototype.some.call(document.querySelectorAll('video'),function(v){return !v.paused&&!v.ended;});
}
/* chaque événement vidéo relance le compteur d'inactivité */
['play','playing','timeupdate'].forEach(function(ev){
  document.addEventListener(ev,function(e){if(e.target&&e.target.tagName==='VIDEO'&&!ssActive)resetSsTimer();},true);
});
/* Les effets d'inactivité (dérive, veille, screamer) ne se déclenchent que sur le bureau
   d'ordinateur, sans fenêtre de lecture ouverte : un recruteur qui lit ne bouge pas la souris. */
function idleEffectsAllowed(){
  if(REDUCED_MOTION||window.innerWidth<=768)return false;
  if(document.documentElement.classList.contains('simple-mode'))return false;
  var reading=false;
  open.forEach(function(id){if(['wp','wt','ws','wm','wd'].indexOf(id)===-1)reading=true;});
  return !reading;
}
/* driftForce : la visite folle réutilise cette dérive, plus vite (driftSpeed) et sans les conditions d'inactivité */
var driftForce=false,driftSpeed=1;
function driftAdd(id){
  var w=document.getElementById(id);if(!w)return;
  var angle=Math.random()*Math.PI*2,spd=0.08+Math.random()*0.06;
  driftData[id]={x:w.offsetLeft,y:w.offsetTop,vx:Math.cos(angle)*spd,vy:Math.sin(angle)*spd,ox:w.offsetLeft,oy:w.offsetTop};
}
function driftStart(force,speed){
  if(force===true){driftForce=true;driftSpeed=speed||1;if(driftActive)return;}
  else{
    if(!idleEffectsAllowed()){resetSsTimer();return;}
    if(mediaPlaying()){resetSsTimer();return;}
    if(driftActive||ssActive||open.size===0)return;
  }
  driftActive=true;
  driftData={};
  open.forEach(driftAdd);
  driftRaf=requestAnimationFrame(driftTick);
}
function driftTick(){
  if(!driftActive)return;
  open.forEach(function(id){
    if(driftForce&&!driftData[id])driftAdd(id);
    var w=document.getElementById(id);var d=driftData[id];if(!w||!d)return;
    var k=driftForce?driftSpeed:1;
    d.x+=d.vx*k;d.y+=d.vy*k;
    var mxX=window.innerWidth-w.offsetWidth,mxY=window.innerHeight-60-w.offsetHeight;
    if(d.x<0){d.x=0;d.vx*=-1;}if(d.x>mxX){d.x=mxX;d.vx*=-1;}
    if(d.y<0){d.y=0;d.vy*=-1;}if(d.y>mxY){d.y=mxY;d.vy*=-1;}
    w.style.left=d.x+'px';w.style.top=d.y+'px';
    updateBaroqueFrame(document.querySelector('.win.active')?document.querySelector('.win.active').id:null);
  });
  driftRaf=requestAnimationFrame(driftTick);
}
function driftStop(force){
  if(!driftActive)return;
  if(driftForce&&force!==true)return;
  driftForce=false;driftSpeed=1;
  driftActive=false;cancelAnimationFrame(driftRaf);
  open.forEach(function(id){
    var w=document.getElementById(id);var d=driftData[id];if(!w||!d)return;
    w.style.transition='left .5s ease,top .5s ease';
    w.style.left=d.ox+'px';w.style.top=d.oy+'px';
    updateBaroqueFrame(document.querySelector('.win.active')?document.querySelector('.win.active').id:null);
    setTimeout(function(){w.style.transition=''},550);
  });
  driftData={};
}
function ssStart(force){
  if(!force&&!idleEffectsAllowed()){resetSsTimer();return;}
  if(!force&&mediaPlaying()){resetSsTimer();return;}
  if(ssActive)return;
  driftStop();
  ssActive=true;
  if(open.size===0){
    document.getElementById('ss-screen').classList.add('on');
    ssRaf=requestAnimationFrame(function ssTick2(){if(ssActive)ssRaf=requestAnimationFrame(ssTick2);});
    return;
  }
  var al=document.getElementById('win98-alert');
  if(al)al.style.display='flex';
  var desk=document.getElementById('desk');
  desk.classList.add('ss','ss-txt');
  ssData={};
  open.forEach(function(id){
    var w=document.getElementById(id);if(!w)return;
    var angle=Math.random()*Math.PI*2,spd=0.35+Math.random()*0.3;
    ssData[id]={x:w.offsetLeft,y:w.offsetTop,vx:Math.cos(angle)*spd,vy:Math.sin(angle)*spd,ox:w.offsetLeft,oy:w.offsetTop};
  });
  ssRaf=requestAnimationFrame(ssTick);
}
function ssTick(){
  if(!ssActive)return;
  open.forEach(function(id){
    var w=document.getElementById(id);var d=ssData[id];if(!w||!d)return;
    d.x+=d.vx;d.y+=d.vy;
    var mxX=window.innerWidth-w.offsetWidth,mxY=window.innerHeight-60-w.offsetHeight;
    if(d.x<0){d.x=0;d.vx*=-1;}if(d.x>mxX){d.x=mxX;d.vx*=-1;}
    if(d.y<0){d.y=0;d.vy*=-1;}if(d.y>mxY){d.y=mxY;d.vy*=-1;}
    w.style.left=d.x+'px';w.style.top=d.y+'px';
    syncCol(w);
  });
  ssRaf=requestAnimationFrame(ssTick);
}
function ssStop(){
  if(!ssActive)return;
  driftStop();
  ssActive=false;cancelAnimationFrame(ssRaf);
  document.getElementById('ss-screen').classList.remove('on');
  var desk=document.getElementById('desk');desk.classList.remove('ss','ss-txt');
  open.forEach(function(id){
    var w=document.getElementById(id);var d=ssData[id];if(!w||!d)return;
    w.style.transition='left .6s ease,top .6s ease';
    w.style.left=d.ox+'px';w.style.top=d.oy+'px';
    syncCol(w);
    setTimeout(function(){w.style.transition=''},650);
  });
  ssData={};resetSsTimer();
  var al=document.getElementById('win98-alert');if(al)al.style.display='none';
}
document.getElementById('win98-alert-ok').addEventListener('click',function(){ssStop();});
var jeffTimer;
function resetSsTimer(){
  clearTimeout(driftTimer);clearTimeout(ssTimer);clearTimeout(jeffTimer);
  driftStop();
  driftTimer=setTimeout(driftStart,30000);
  ssTimer=setTimeout(ssStart,90000);
  jeffTimer=setTimeout(jeffScream,150000);
}
function jeffScream(force){
  if(!force){
  if(!idleEffectsAllowed()){resetSsTimer();return;}
  if(mediaPlaying()){resetSsTimer();return;}
  /* une seule fois par visite : la surprise ne doit pas devenir une punition */
  try{if(sessionStorage.getItem('tz-jeff')==='1')return;sessionStorage.setItem('tz-jeff','1');}catch(e){}
  }
  var el=document.getElementById('jeff-overlay');
  if(!el)return;
  el.style.display='flex';
  /* déplacer l'overlay hors du flux de #desk pour qu'il couvre tout */
  if(el.parentNode!==document.body)document.body.appendChild(el);
  if(MUTED){setTimeout(function(){el.style.display='none';},2500);return;}
  try{
    var sa=new Audio('assets/ui/bb-screamer.mp3');sa.volume=0.1;window._jeffAudio=sa;
    sa.addEventListener('ended',function(){el.style.display='none';});
    sa.play().catch(function(){setTimeout(function(){el.style.display='none';},3500);});
  }catch(e){setTimeout(function(){el.style.display='none';},3500);}
}
['mousemove','mousedown','keydown','touchstart','wheel','scroll'].forEach(function(ev){
  document.addEventListener(ev,function(){
    var jeff=document.getElementById('jeff-overlay');
    if(jeff)jeff.style.display='none';
    if(ssActive)ssStop();else resetSsTimer();
  },{passive:true,capture:true});
});
resetSsTimer();
document.getElementById('desk').addEventListener('dblclick',function(e){
  if(!e.target.closest('.win,.icon,#tbar,#icons,#hscroll,#vhs-modal')){e.preventDefault();vhsOpen();}
});
function vhsOpen(){
  var m=document.getElementById('vhs-modal');if(!m)return;
  m.style.display='flex';
  var v=document.getElementById('vhs-video');if(v){v.currentTime=0;v.play();}
  try{
    var ac=getAC();
    var osc=ac.createOscillator();osc.type='sine';osc.frequency.setValueAtTime(880,ac.currentTime);
    osc.frequency.setValueAtTime(1320,ac.currentTime+0.1);
    var g=ac.createGain();g.gain.setValueAtTime(0.4,ac.currentTime);g.gain.exponentialRampToValueAtTime(0.001,ac.currentTime+0.8);
    osc.connect(g);g.connect(ac.destination);osc.start();osc.stop(ac.currentTime+0.8);
  }catch(e){}
}
function vhsClose(){
  var m=document.getElementById('vhs-modal');if(m)m.style.display='none';
  var v=document.getElementById('vhs-video');if(v){v.pause();v.currentTime=0;}
}
document.getElementById('vhs-close').addEventListener('click',vhsClose);
/* accès pour la visite guidée */
TZH.jeff=function(){jeffScream(true);};TZH.drift=function(sp){driftStart(true,sp);};TZH.driftStop=function(){driftStop(true);};TZH.idle=function(){ssStart(true);};TZH.vhs=function(){vhsOpen();};TZH.vhsClose=function(){vhsClose();};
/* clic sur overlay ferme aussi */
document.getElementById('vhs-modal').addEventListener('click',function(e){if(e.target===this)vhsClose();});

// URL hash routing
(function(){
  function hashOpen(){
    var h=location.hash.replace('#','').toLowerCase();
    if(!h)return;
    /* catégorie directe */
    var cats=['wp','wt','ws','wm','wd','wa','wr','wc','wcv','wbin'];
    if(cats.indexOf(h)>=0){openW(h);return;}
    /* projet — accepte #backstabbers ou #pw-backstabbers */
    var projId=h.indexOf('pw-')===0?h:'pw-'+h;
    var proj=PROJECTS.find(function(p){return p.id===projId});
    if(proj)openProject(proj.id);
  }
  /* lien direct (ex. …/bureau-baroque/#paradigmes) : on ouvre la fenêtre après le boot */
  if(location.hash&&window.innerWidth>768)setTimeout(hashOpen,400);
  window.addEventListener('hashchange',hashOpen);

  /* tooltip icônes */
  var tip=document.createElement('div');tip.id='icon-tip';document.body.appendChild(tip);
  document.querySelectorAll('.icon[data-tip]').forEach(function(ic){
    ic.addEventListener('mouseenter',function(e){
      tip.textContent=ic.dataset.tip;
      var r=ic.getBoundingClientRect();
      tip.style.top=(r.top+r.height/2)+'px';
      /* colonne de droite : l'infobulle s'affiche à gauche de l'icône */
      if(r.right+240>window.innerWidth){tip.style.left=(r.left-10)+'px';tip.style.transform='translate(-100%,-50%)';}
      else{tip.style.left=(r.right+10)+'px';tip.style.transform='translateY(-50%)';}
      tip.classList.add('show');
    });
    ic.addEventListener('mouseleave',function(){tip.classList.remove('show')});
  });

  /* boot — cascade des icônes */
  var icons=document.querySelectorAll('#icons .icon,#icons-right .icon');
  icons.forEach(function(ic,i){
    setTimeout(function(){ic.classList.add('booted');},300+i*90);
  });
})();

// Onglets fenêtre About
window.waTab=function(tab){
  var panels={gallery:document.getElementById('wa-gallery'),profil:document.getElementById('wa-profil'),options:document.getElementById('wa-options')};
  var btns={gallery:document.getElementById('wa-tab-gal'),profil:document.getElementById('wa-tab-pro'),options:document.getElementById('wa-tab-opt')};
  Object.keys(panels).forEach(function(k){
    var p=panels[k];if(!p)return;
    p.style.display=(k===tab)?(k==='gallery'?'grid':'flex'):'none';
  });
  Object.keys(btns).forEach(function(k){
    var b=btns[k];if(!b)return;
    if(k===tab){b.style.borderBottomColor='#c0c0c0';b.style.top='2px';b.style.background='#c0c0c0';}
    else{b.style.borderBottomColor='';b.style.top='0';b.style.background='#b0b0b0';}
  });
};
// Keyboard nav
/* keydown fusionné ci-dessus */

// Drag vmodal titlebar
(function(){
  var tb=document.getElementById('vmodal-tb');
  var box=tb.parentElement;
  var on=false,ox,oy;
  tb.addEventListener('mousedown',function(e){if(e.target.id==='vmodal-close')return;on=true;ox=e.clientX-box.offsetLeft;oy=e.clientY-box.offsetTop;box.style.position='fixed';e.preventDefault()});
  document.addEventListener('mousemove',function(e){if(!on)return;box.style.left=Math.max(0,e.clientX-ox)+'px';box.style.top=Math.max(0,e.clientY-oy)+'px'});
  document.addEventListener('mouseup',function(){on=false});
})();
}

var CAT_LABEL={wp:'Print',wt:'Upcycling',ws:T('DA','AD'),wm:'Motion',wd:'Web'};
var CAT_ICON={wp:'assets/ui/bb-icone-1.webp',wt:'assets/ui/bb-icone-chaos.webp',ws:'assets/ui/bb-icone-4.webp',wm:'assets/ui/bb-icone-3.webp',wd:'assets/ui/bb-icone-6.webp'};
function initHScroll(){
var c=document.getElementById('hscroll');
if(!c)return;
if(!PROJECTS.length){c.style.display='none';return;}
var ctx=c.getContext('2d');
var items=PROJECTS.filter(function(p){return !isArchived(p);}).map(function(p){return L(p,'title')+' · '+(CAT_LABEL[p.cat]||p.cat)+' · '+p.annee});
var sep='    ✦    ';
var fullStr=items.join(sep)+sep;
var px=0,fullW=0,raf,speed=0.55;

function resize(){
  c.width=window.innerWidth;
  c.height=22;
  ctx.font='700 10px "IBM Plex Mono",monospace';
  fullW=ctx.measureText(fullStr).width;
  if(px<-fullW)px=0;
}

function draw(){
  /* bandeau invisible sur mobile et en version liste : on attend sans dessiner */
  if(window.innerWidth<=768||document.documentElement.classList.contains('simple-mode')){raf=setTimeout(function(){requestAnimationFrame(draw);},700);return;}
  ctx.clearRect(0,0,c.width,22);
  ctx.font='700 10px "IBM Plex Mono",monospace';
  ctx.fillStyle='#E8007A';
  ctx.textBaseline='middle';
  ctx.fillText(fullStr,px,11);
  ctx.fillText(fullStr,px+fullW,11);
  if(REDUCED_MOTION)return;
  px-=speed;
  if(px<-fullW)px=0;
  raf=requestAnimationFrame(draw);
}

window.addEventListener('resize',resize);
resize();
document.fonts.ready.then(function(){resize();draw()});
/* les polices arrivent maintenant après le premier affichage : on remesure le bandeau quand elles sont là */
if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',resize);
}

function drag(w){
var tb=w.querySelector('.wtb');
var ox,oy,on=false;
var ac=new AbortController();var sig={signal:ac.signal};
w._dragCleanup=function(){ac.abort();};
tb.addEventListener('dblclick',function(e){
if(e.target.classList.contains('wclose')||e.target.classList.contains('wmax'))return;
if(w.classList.contains('maximized')){w.classList.remove('maximized');w.style.width=w._prevW||'';w.style.height=w._prevH||'';}
else{w._prevW=w.style.width;w._prevH=w.style.height;w.classList.add('maximized');w.style.zIndex=++zTop;}
syncCol(w);
},sig);
tb.addEventListener('mousedown',function(e){
if(e.target.classList.contains('wclose')||e.target.classList.contains('wmax'))return;
on=true;ox=e.clientX-w.offsetLeft;oy=e.clientY-w.offsetTop;
w.style.zIndex=++zTop;setActive(w.id);e.preventDefault()
},sig);
document.addEventListener('mousemove',function(e){
if(!on)return;
w.style.left=Math.max(0,Math.min(e.clientX-ox,innerWidth-w.offsetWidth))+'px';
w.style.top=Math.max(0,Math.min(e.clientY-oy,innerHeight-42-w.offsetHeight))+'px';
syncCol(w);updateBaroqueFrame(w.id);
},sig);
document.addEventListener('mouseup',function(){
if(!on)return;
on=false;
var snap=50,ww=w.offsetWidth,wh=w.offsetHeight,l=parseInt(w.style.left),t=parseInt(w.style.top);
if(l<snap)w.style.left='0px';
else if(l+ww>innerWidth-snap)w.style.left=(innerWidth-ww)+'px';
if(t<snap)w.style.top='0px';
else if(t+wh>innerHeight-42-snap)w.style.top=(innerHeight-42-wh)+'px';
},sig);
}

function resize(w){
var rz=w.querySelector('.wrz');
var on=false,sx,sy,sw,sh;
/* écouteurs retirés quand la fenêtre projet est supprimée (même mécanisme que drag) */
var ac=new AbortController();var sig={signal:ac.signal};
var prev=w._dragCleanup;w._dragCleanup=function(){ac.abort();if(prev)prev();};
rz.addEventListener('mousedown',function(e){
on=true;sx=e.clientX;sy=e.clientY;sw=w.offsetWidth;sh=w.offsetHeight;e.preventDefault()
},sig);
document.addEventListener('mousemove',function(e){
if(!on)return;
w.style.width=Math.max(280,sw+e.clientX-sx)+'px';
w.style.height=Math.max(160,sh+e.clientY-sy)+'px';
updateBaroqueFrame(w.id);
},sig);
document.addEventListener('mouseup',function(){on=false},sig)
}

})();
