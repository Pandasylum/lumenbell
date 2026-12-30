/* ---------- LB.veilleuse : la lanterne qui attend ----------
   L'attente se lit à la lanterne du Veilleur, en bas à droite (Kevin, 29 déc. 2026) : le verre s'allume avec l'avancement réel, son halo bat sans cesse (tenu par le navigateur, même quand la page travaille).
   Deux poses de la même pièce (LB.watcherBaton), éteinte dessous, allumée dessus. Une seule pour tout le jeu : la carte des Flèches à l'entrée d'une tour (site/src/js/08-carte.js) et les écrans de texte (LB.fondTexte, plus bas).
   LB.veilleuse(boîte) rend {avance(0 à 1), montre(), pleine(), rend()}. */
LB.VEILLE={pied:[25,112],haut:[25,40],h:126,apres:300};   /* apres : ms d'attente avant de la montrer ; h : hauteur du dessin, la crosse et ses feuilles entières */
LB.veilleuse=box=>{const V=LB.VEILLE,e=document.createElement('div'),h=document.createElement('i'),pose=lamp=>{const q=2,c=document.createElement('canvas'),g=c.getContext('2d');c.width=72*q;c.height=V.h*q;g.translate(0,(V.h-112)*q);g.scale(q*1.35,q*1.35);LB.watcherBaton(g,V.pied,V.haut,.4,{lamp,glow:0});g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-out';const d=g.createLinearGradient(0,(V.h-24)*q,0,V.h*q);d.addColorStop(0,'rgba(0,0,0,0)');d.addColorStop(1,'#000');g.fillStyle=d;g.fillRect(0,0,c.width,c.height);return c};
 if(!LB.veilleuse.css){const s=LB.veilleuse.css=document.createElement('style');s.textContent='.veille{position:absolute;right:calc(18px + env(safe-area-inset-right,0px));bottom:calc(10px + env(safe-area-inset-bottom,0px));width:72px;height:126px;pointer-events:none;transform-origin:100% 100%;opacity:0;transition:opacity .35s ease}.veille.vu{opacity:1}.veille canvas.veille-p{position:absolute;inset:0;width:100%;height:100%;clip-path:none;transition:opacity .45s ease;opacity:1}.veille i{position:absolute;left:34px;top:68px;width:150px;height:150px;margin:-75px;opacity:var(--f,0);transition:opacity .45s ease;will-change:opacity}.veille i:before{content:"";position:absolute;inset:0;background:radial-gradient(circle,rgba(255,214,130,.62),rgba(255,176,84,.22) 34%,rgba(255,150,60,0) 68%);animation:lbveille 1.7s ease-in-out infinite;will-change:transform,opacity}@media (max-height:520px){.veille{transform:scale(.67)}}@keyframes lbveille{0%,100%{transform:scale(.8);opacity:.62}38%{transform:scale(1.02);opacity:1}62%{transform:scale(.9);opacity:.78}}';document.head.appendChild(s)}
 e.className='veille';e.setAttribute('aria-hidden','true');const bas=pose(0),lit=pose(1);bas.className=lit.className='veille-p';lit.style.opacity=0;e.append(h,bas,lit);box.appendChild(e);
 return{avance(k){this.finie=k>.9;lit.style.opacity=k;h.style.setProperty('--f',(.1+.55*k).toFixed(2));e.dataset.k=k.toFixed(2)},montre(){e.classList.add('vu')},pleine(){this.avance(1);h.style.setProperty('--f','1')},rend(){bas.width=lit.width=0}}};

/* ---------- LB.fondTexte : le fond des écrans de texte (Kevin, 29 déc. 2026 ; docs/decisions/2026-12-29-raccords-scenes.md) ----------
   Le texte d'une phase se lit avant sa scène d'entrée, sur un fond plein : la nuit et les nuages de la carte des Flèches, son ourlet brodé, la lanterne au même endroit. La scène et le combat se préparent dessous (LB.prep),
   et le bouton ne paraît que quand ils sont prêts, avec la lanterne pleine (Kevin, 30 déc. 2026) : avant, aucun appui ne compte ni n'est retenu. Images faites d'avance (tools/fond-texte.js), posées par le navigateur : rien ne se dessine ici pendant que la page travaille.
   Employé par LB.card.show({plein:true, prepare}) (28-ui.js), jamais seul. ouvre(prepare) ; part(fn, pret) : fn (la suite) commence dessous, puis le fond s'efface quand pret() le dit et que l'image est calme ; ferme() : sans suite ;
   pret() : vrai quand le bouton est là (T.secours s au plus tard : une préparation qui échoue ne bloque jamais le joueur) ;
   couvre() : vrai tant que le texte est là (LB.still.skip : l'arène n'est pas dessinée pour rien ; elle garde sa dernière image pendant le fondu). monte(boîte) : au menu, pour que tout soit chargé. */
LB.FONDT_T={fondu:.4,calme:[3,34,.6],patience:6,pas:90,pose:.35,secours:15};   /* fondu (s) ; calme : images de suite, ms, attente la plus longue (s) ; patience : attente la plus longue une fois le bouton pressé (s) ; pas : ms entre deux regards sur l'avancement ;
   pose : le texte s'installe, puis la préparation va plus vite (s) ; secours : le bouton paraît quoi qu'il arrive (s) */
LB.fondTexte=(()=>{
  const T=LB.FONDT_T,mk=(c,p)=>{const e=document.createElement('div');e.className=c;p.appendChild(e);return e};
  let box=null,lan=null,id=0,etat='',tour=0,n0=0,prep=null,an=null,pris=false,vue=0;
  function monte(stage){if(box)return;const s=document.createElement('style');
    s.textContent='.fondt{position:fixed;inset:0;z-index:51;overflow:hidden;background:#0c1330 url(../img/texte-fond.webp) 50% 100%/cover no-repeat}.fondt[hidden]{display:none}.fondt .ourlet{position:absolute;left:0;right:0;bottom:0;height:clamp(16px,2.3vh,30px);background:url(../img/texte-ourlet.webp) 50% 100%/auto 100% repeat-x}#ov.plein{position:fixed;inset:0;z-index:52;background:none}';
    document.head.appendChild(s);box=mk("fondt",stage);box.hidden=true;mk('ourlet',box);lan=LB.veilleuse(box);lan.montre();
    for(const n of ['fond','ourlet']){const i=new Image();i.src='../img/texte-'+n+'.webp';if(i.decode)i.decode().catch(()=>{});box['im'+n]=i}}   /* chargées dès le menu : le fond ne paraît jamais à moitié */
  const fond=(a,b,fin)=>{if(an)an.cancel();an=null;if(!box.animate||LB.motion.reduced())return fin();const x=an=box.animate([{opacity:a},{opacity:b}],{duration:T.fondu*1000,easing:'ease',fill:'forwards'});x.onfinish=()=>{if(an===x)fin()}};
  function regarde(){if(etat==='la'&&LB.card.el.ov.hidden)return ferme();const r=LB.prep.reste();n0=Math.max(n0,r);if(!prep)pris?lan.pleine():lan.avance(Math.min(.9,1-r/(n0||1)))}
  function prepare(){if(!prep)return;const f=prep;prep=null;try{f()}catch(e){LB.journal.note(e);console.warn('fondTexte',e)}}
  /* tout est prêt : la lanterne brille et le bouton paraît */
  function pretes(v){if(pris||v!==vue||etat!=='la')return;pris=true;lan.pleine();LB.card.pret(true)}
  function cache(){clearInterval(id);id=0;etat='';fond(1,0,()=>{if(an)an.cancel();an=null;box.hidden=true})}
  function ferme(){if(etat)cache()}
  const O={/* tests qui avancent image par image, sans attendre : le texte part au premier appui (comme LB.cine.manual) */manual:false,ouvre(stage,f){monte(stage);const neuf=box.hidden||!etat;etat='la';prep=f||null;n0=0;pris=false;const v=++vue;lan.avance(0);box.hidden=false;if(neuf){fond(0,1,()=>{});LB.fx.tient(an)}clearInterval(id);id=setInterval(regarde,T.pas);
      requestAnimationFrame(()=>requestAnimationFrame(()=>{if(etat!=='la'||v!==vue)return;prepare();setTimeout(()=>{if(etat==='la'&&v===vue)LB.prep.finit(()=>pretes(v),T.secours*4)},T.pose*1000)}));
      setTimeout(()=>pretes(v),T.secours*1000);if(O.manual)pretes(v)},
    part(fn,pret){if(etat==='attend'||etat==='part')return;if(!etat)return fn();if(O.manual){clearInterval(id);id=0;etat='';if(an)an.cancel();an=null;box.hidden=true;return fn()}   /* un second appui pendant l'attente ne relance rien */
      etat='attend';const n=++tour,suite=()=>{if(etat!=='attend'||n!==tour)return;etat='part';lan.pleine();fn();let k=0,p=0,t0=0,va=0;const f=t=>{if(etat!=='part')return;if(!t0)t0=t;if(pret&&!pret()&&t-t0<T.patience*1000)return requestAnimationFrame(f);if(!va)va=t;k=p&&t-p<T.calme[1]?k+1:0;p=t;k>=T.calme[0]||t-va>T.calme[2]*1000?cache():requestAnimationFrame(f)};requestAnimationFrame(f)};/* tour : le délai d'un texte déjà parti ne fait pas partir le suivant */const va=()=>{if(etat!=='attend'||n!==tour)return;prepare();LB.prep.finit(suite,T.patience)};/* appui avant que la préparation ait commencé : elle attend que l'écran ait changé (deux images), sinon ce changement l'arrête */if(prep)requestAnimationFrame(()=>requestAnimationFrame(va));else va();setTimeout(suite,T.patience*1000+300)},
    /* le texte d'une phase, avant sa scène d'entrée : montre = la carte du chapitre, X = ses textes (eye, boss, entree), o = {prepare, pret, onGo} */
    annonce(montre,X,o){LB.pause.hide();LB.menu.hide();montre({plein:true,eye:X.eye(),title:X.boss(),desc:X.entree(),go:LB._('Start','Commencer'),...o})},
    /* un film qui part du combat, préparé derrière le même fond à la lanterne : pour un chapitre où le film reprend les calques du combat (il faut les rendre d'abord, donc rien sous la carte) */
    film(stage,F,fn){O.ouvre(stage,()=>F.prepare(LB.PREP_T.presse));O.part(fn)},
    ferme,monte,pret:()=>pris||O.manual,couvre:()=>etat==='la'||etat==='attend',etat:()=>etat};
  return O;
})();
