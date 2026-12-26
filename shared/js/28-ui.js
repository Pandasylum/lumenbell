/* ---------- Cadre commun des chapitres (session menu/common, 1er novembre 2026) ----------
   LB.menu (menu de la série), LB.card (cartes #ov), LB.pause, LB.input (entrées), LB.hud
   (barres, nom du boss, sourcil, frise), LB.cue (repère d'aide), LB.help (case « Aide »), LB.motion (mouvement réduit), LB.hubEnd, LB.MENU_T.
   Référence par élément (docs/PRINCIPES.md) : le Chapitre I pour ce que le joueur voit (structure, ordre du titre, polices,
   tailles, écran de démarrage, boutons de rejeu, Entrée / Espace au menu, repère d'aide), le Chapitre II pour l'outillage
   (carte déclarative, relâchement, zones sûres). Le chapitre ne déclare qu'une table CHAPTER (docs/PRINCIPES.md) :
   n, id, title, color (code couleur), color2 (clair : ligne du chapitre, note de l'Épreuve), rgb (halos), menu {bg, glowA,
   titleA, particles, t}, trial {name}, player, next {n, title, open?} (plus affiché depuis le hub : remplacé par « Chapitres », voir LB.HUB), help {offer?},
   et les fonctions trialOpen(), endSeen(), best(n), fmt(t). Un texte est une fonction qui rend la chaîne déjà traduite
   (le chapitre y appelle sa fonction de texte) ou un objet {en, fr}. Le style (LB.UI_CSS) est créé ici avec les couleurs du chapitre.
   Les textes communs (difficultés, sous-titres, boutons) sont ici, en LB._(en, fr). Aucun mot d'annonce. */
/* Version du jeu, une seule pour la série, affichée au menu ; la même dans pc/package.json et .github/workflows/android.yml. */
LB.VERSION='0.2.0';
/* Règles de l'Épreuve, identiques dans tous les chapitres (texte d'origine du Chapitre I) : note du menu. Le nom de l'Épreuve est propre au chapitre. */
LB.TRIAL_RULES=[()=>LB._('All three phases in a row, with no breaks and no visual cues.',"Les trois phases d'affilée, sans pause et sans aide visuelle."),
 ()=>LB._('You get all your health back between phases.','Tu récupères toute ta vie entre les phases.'),
 ()=>LB._('A single death sends you back to Phase I.','Une seule mort te renvoie à la phase I.'),
 ()=>LB._('One stats screen at the end of the run.',"Un seul tableau de stats à la fin de la partie.")];
LB.ROMAN=['','I','II','III','IV','V','VI','VII'];
/* « Chapitre N · Titre » : libellé commun (le chapitre ne donne que n et title) */
LB.chapterName=(n,title)=>LB._('Chapter '+LB.ROMAN[n]+' · '+title,'Chapitre '+LB.ROMAN[n]+' · '+title);
/* ---------- Hub (site/index.html, décision docs/decisions/2026-11-02-hub-site.md) ----------
   Le hub ouvre un chapitre par <chapitre>/index.html?from=hub : LB.fromHub est vrai, le chapitre n'affiche pas son écran de
   démarrage (le geste a été fait au hub) et son menu montre « Chapitres », qui rend le hub par ../index.html?back=<n> (sans nouvel
   écran, la musique du hub repart). Ouvert seul (lien direct, tests) : écran de démarrage, pas de lien. LB.HUB : chemins et
   paramètres ; LB.HUB_ICON : petite figure des sept points (icône du lien, même dessin dans tous les chapitres). */
LB.HUB={path:'../index.html',from:'hub',back:'back'};
LB.HUB_ICON={size:20,r:7.2,dot:1.9,core:1.3,off:'#5a5266',core0:'#ffffff'};
LB.fromHub=(()=>{try{return new URLSearchParams(location.search).get('from')===LB.HUB.from}catch(e){return false}})();
LB.hubIcon=()=>{const I=LB.HUB_ICON,c=I.size/2;let s='<svg class="hubico" aria-hidden="true" focusable="false" width="'+I.size+'" height="'+I.size+'" viewBox="0 0 '+I.size+' '+I.size+'">';
  for(let n=1;n<=6;n++){const a=-Math.PI/2+(n-1)*Math.PI/3;s+='<circle cx="'+(c+I.r*Math.cos(a)).toFixed(2)+'" cy="'+(c+I.r*Math.sin(a)).toFixed(2)+'" r="'+I.dot+'" fill="'+(LB.CH_COL[n]||I.off)+'"/>'}
  return s+'<circle cx="'+c+'" cy="'+c+'" r="'+I.core+'" fill="'+I.core0+'" opacity=".55"/></svg>'};
LB.toHub=(()=>{let gone=false;return n=>{if(gone)return false;gone=true;const go=()=>{try{location.replace(LB.HUB.path+'?'+LB.HUB.back+'='+n)}catch(e){gone=false}};try{LB.fx.leave(go)}catch(e){go()}return true}})();   /* noir qui glisse (LB.fx.leave) puis la page du hub */
/* Vraie fin d'un chapitre ouvert depuis le hub (outro terminé, hors Épreuve) : le bouton de la dernière carte ramène au hub
   (« Chapitres »), qui allume la tour avec sa cloche. Épreuve ou chapitre ouvert seul : carte inchangée. o : options de LB.card.show.
   again : l'outro était déjà vue (drapeau lb-chN-outro lu avant la fin) : la carte garde aussi « Menu » (menu = sa fonction) ; sinon « Chapitres » seul.
   Décision docs/decisions/2026-11-03-outro-une-fois.md. */
/* LB.hubAgain(trial, cine) : hors Épreuve et outro déjà vue (à lire avant de jouer l'outro ; en Épreuve le drapeau n'est jamais lu).
   Règle : l'outro ne se joue qu'à la première vraie fin hors Épreuve ; ensuite seul « ▶ Outro » la rejoue. */
LB.hubAgain=(trial,cine)=>!trial&&!!cine.seen();
LB.hubEnd=(o,n,trial,again,menu)=>{if(LB.fromHub&&!trial){o.go=LB._('Chapters','Chapitres');o.onGo=()=>LB.toHub(n);o.onMenu=again?(menu||o.onMenu||null):null}return o};
/* ---------- LB.motion : mouvement réduit = préférence du système (prefers-reduced-motion), sans réglage ni clé de sauvegarde ----------
   apply() pose la classe LB.MOTION.cls sur <html> quand le mouvement est réduit : les règles « mouvement réduit » du CSS s'écrivent
   .lb-rm …, jamais @media (prefers-reduced-motion). reduced() : JS. */
LB.MOTION={cls:'lb-rm'};
LB.motion={
  reduced(){try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}},
  apply(){try{document.documentElement.classList.toggle(LB.MOTION.cls,LB.motion.reduced())}catch(e){}}};
LB.motion.apply();
try{const mq=matchMedia('(prefers-reduced-motion: reduce)'),f=()=>LB.motion.apply();if(mq.addEventListener)mq.addEventListener('change',f);else if(mq.addListener)mq.addListener(f)}catch(e){}
/* Roue de réglages (décision docs/decisions/2026-11-02-chapter-settings.md) : mesures du panneau, les mêmes que le hub (HUB_T.set et
   HUB_T.touch) ; les lignes sont dans LB.SETTINGS_T (plus bas), le panneau dans LB.settings. */
LB.SET_T={w:'min(92vw,380px)',gear:24,touch:48};
LB.MENU_T={
  /* placement commun à tous les chapitres (aucune position propre à un chapitre) : largeur de la carte et des difficultés.
     PC et téléphone en paysage : places de 36-ecran.js */
  cardW:'min(94vw,580px)',btnFs:'min(18px,2.8vw)',   // police du nom d'une difficulté : ne passe jamais à la ligne (4 colonnes jusqu'à 480 px)
  nextW:'min(100%,240px)',nextFs:'clamp(12px,3.7vw,15px)',nextH:44,
  back:{fg:'#f0e8df',line:'#2d2438',bg:'rgba(10,7,16,.6)',hover:'rgba(255,255,255,.08)'},   // couleurs du lien « Chapitres » vers le hub : les mêmes dans tous les chapitres (celles du Chapitre I)
  /* roue de réglages en jeu (même rendu que le bouton MENU / Pause) : hauteur, hauteur tactile, hauteur paysage bas, icône ; seuils des deux placements
     (portrait : en-tête, à droite de MENU ; paysage bas : ligne Pause / Réessayer) */
  gameGear:{touch:44,rowH:44,padMenu:8,icon:20,lowH:520,eyeFs:12,eyeLh:1.5,lowPadPh:3,lowMinPh:28,lowPadMenu:5,compactW:820},   /* roue seule, sans carré : zone de toucher invisible (touch) centrée sur l'icône (icon), icône collée au bord droit ; portrait : ligne du sourcil (corps et interligne du sourcil) ; paysage bas : ligne de la frise, frise resserrée seulement si la colonne est étroite (compactW) */   /* roue : sur la ligne du titre (bord droit des barres) ; paysage bas : à droite de MENU (frise resserrée pour tenir dans la colonne) */
  btnH:44,btnHLow:44,     // hauteur mini des boutons du haut du menu (Intro, Outro) : écran tactile, puis paysage bas
  top:{intro:12,outro:56},   // haut des boutons « ▶ Intro » et « ▶ Outro » (px, sous la zone sûre)
  raise:'-6vh',raiseLow:'-4vh',raiseMinH:700,tinyH:340,          // remontée du titre (paysage bas : raiseLow)
  glow:3.2,glowMin:.55,blink:5,          // scintillement des braises / de la mer (.lava), clignement des yeux (.eye)
  /* particules du menu : nombre, durée [min, + aléa] s, avance max s, taille [min, + aléa] px, dérive x px, montée, opacité au pic */
  embers:{id:'mEmbers',cls:'mem',key:'mrise',n:26,dur:[5,7],delay:10,size:[2,3],dx:160,rise:'-80vh',peak:.9,w:4,col:'#ffb060',glow:'0 0 8px 2px rgba(255,122,43,.8)'},
  spray:{id:'mSnow',cls:'msn',key:'mfall',n:34,dur:[7,8],delay:12,size:[1.5,2.5],dx:120,rise:'-45vh',peak:.7,w:3,col:'#e8f8ff',glow:'0 0 6px 1px rgba(159,242,255,.6)'}
};
LB.tx=o=>o==null?'':typeof o==='function'?o():typeof o==='string'?o:LB._(o.en,o.fr);
/* ---------- Cadres « A · Estampe » (décision docs/decisions/2026-11-28-cadres-polices.md ; référence docs/decisions/da/cadres-a.css) ----------
   Un seul jeu de règles pour les deux chapitres : seules les couleurs changent, par les variables posées au :root de la page du chapitre
   (--acc, --sky, --night, --matter, --lis, --ink ; --ward pour le bouton d'action). Chaque cadre = deux pseudo-éléments découpés (contour --lis
   puis fond, décalé de 2 px) ; la découpe d'un élément n'est jamais posée sur l'élément lui-même (elle rognerait ses enfants) : pour l'arène,
   elle porte sur le canvas seul, jamais sur .stage (menus et cartes plein écran). Mesures dans LB.FRAME_T. */
LB.FRAME_T={
  cut:'polygon(0 7px,9% 2px,33% 6px,57% 0,84% 5px,100% 0,calc(100% - 5px) 46%,100% calc(100% - 6px),81% 100%,54% calc(100% - 6px),26% calc(100% - 1px),3px calc(100% - 5px),6px 52%)',   /* contour irrégulier des boutons et des cartes */
  cv:'polygon(0 3px,14% 0,40% 3px,66% 1px,88% 4px,100% 0,calc(100% - 2px) 52%,100% 100%,72% calc(100% - 3px),45% 100%,19% calc(100% - 2px),0 100%,3px 47%)',   /* contour du canvas de l'arène */
  top:2,right:1,wardTop:4,   /* décalage du fond par rapport au contour (px) */
  touch:44,phMinH:40};   /* cible tactile ; frise des phases : hauteur mini, largeur mini = touch */
/* ---------- Cases de vie (VFX lot 9, planche docs/planches/hud-vfx-c1.html validée ; décision docs/decisions/2026-12-19-hud-vfx.md) ----------
   Une case = une monture sombre (le span) et une masse taillée en deux moitiés jointives (::before, ::after) : trois tons (assise sombre, masse, touche
   claire) et un liseré clair, aux couleurs du chapitre (--ward Veilleur, --acc boss). Perdue : éclair bref, les deux moitiés basculent et tombent, un éclat
   reste au fond de la monture. Rendue (soin, début de combat) : elle glisse d'en haut, l'une après l'autre. La barre sursaute, le nombre saute.
   Dernière vie du Veilleur : la case respire. Repère de rage : une dent au-dessus de la case (<i>), allumée au seuil, éteinte une fois dépassée.
   Durées en secondes dans LB.HUD_T, jamais en dur. Aucun mot, aucune valeur de jeu. Mouvement réduit (.lb-rm) : les états seuls. */
LB.HUD_T={h:14,skew:-12,gap:5,
  lose:.46,flash:.18,lag:.04,     /* case perdue : éclair pâle (part de la durée), puis les deux moitiés tombent, la seconde lag s après */
  gain:.28,step:.035,             /* case rendue : glisse d'en haut ; step = écart entre deux cases */
  jolt:.28,joltPx:3,tick:.3,      /* la barre sursaute, le nombre saute */
  low:1.7,lowK:1.4,               /* dernière vie du Veilleur : respiration lente */
  lit:.5};                        /* repère de rage atteint : la dent s'allume */
LB.HUD_CSS=()=>{const T=LB.HUD_T,s='.bars .pips span',sock='color-mix(in srgb,var(--matter) 80%,var(--night))';
 return '.bars .pips{gap:'+T.gap+'px;padding:0 3px}\n'+
 s+'{position:relative;height:'+T.h+'px;transform:skewX('+T.skew+'deg);--c:var(--ward);--tx:22%;'+
   'background:linear-gradient(180deg,rgba(0,0,0,.42) 0 2px,transparent 2px calc(100% - 1px),rgba(255,255,255,.12) calc(100% - 1px)),linear-gradient(100deg,color-mix(in srgb,var(--c) 30%,var(--night)) 0 13%,transparent 13%) 0 100%/100% 45% no-repeat,'+sock+'}\n'+
 '.bars .bar.boss .pips span{--c:var(--acc)}\n'+
 s+'.on{background:'+sock+'}\n'+
 s+':nth-child(3n+2){--tx:48%}\n'+s+':nth-child(3n){--tx:9%}\n'+s+':nth-child(4n+1){--tx:64%}\n'+
 s+'::before,'+s+'::after{content:"";position:absolute;inset:0;opacity:0;pointer-events:none;'+
   'background:linear-gradient(180deg,color-mix(in srgb,var(--c) 22%,#fff) 0 2px,transparent 2px),linear-gradient(105deg,transparent 0 var(--tx),color-mix(in srgb,var(--c) 58%,#fff) var(--tx) calc(var(--tx) + 13%),transparent calc(var(--tx) + 13%)) 0 0/100% 58% no-repeat,linear-gradient(180deg,var(--c) 0 64%,color-mix(in srgb,var(--c) 60%,var(--night)) 64%)}\n'+
 s+'::before{clip-path:polygon(0 0,61% 0,48% 46%,59% 100%,0 100%);transform-origin:20% 100%}\n'+
 s+'::after{clip-path:polygon(58% 0,100% 0,100% 100%,56% 100%,45% 46%);transform-origin:80% 100%}\n'+
 s+'.on::before,'+s+'.on::after{opacity:1}\n'+
 s+'.lose::before{animation:hudL '+T.lose+'s cubic-bezier(.45,0,.9,.55) both}\n'+
 s+'.lose::after{animation:hudR '+T.lose+'s cubic-bezier(.45,0,.9,.55) '+T.lag+'s both}\n'+
 '@keyframes hudL{0%{opacity:1;filter:brightness(2.4) saturate(.25)}'+(T.flash*100)+'%{opacity:1;filter:none;transform:none}100%{opacity:0;transform:translate(-4px,17px) rotate(-20deg)}}\n'+
 '@keyframes hudR{0%{opacity:1;filter:brightness(2.4) saturate(.25)}'+(T.flash*100)+'%{opacity:1;filter:none;transform:none}100%{opacity:0;transform:translate(5px,21px) rotate(24deg)}}\n'+
 s+'.gain::before,'+s+'.gain::after{animation:hudIn '+T.gain+'s cubic-bezier(.2,.8,.3,1) calc(var(--k,0)*'+T.step+'s) both}\n'+
 '@keyframes hudIn{0%{opacity:0;transform:translateY(-10px)}70%{opacity:1;transform:none;filter:brightness(1.7)}100%{opacity:1;filter:none}}\n'+
 '.bars .bar.jolt .pips{animation:hudJ '+T.jolt+'s ease-out}\n'+
 '@keyframes hudJ{0%{transform:none}20%{transform:translateX(-'+T.joltPx+'px)}50%{transform:translateX('+(T.joltPx*.6)+'px)}75%{transform:translateX(-1px)}100%{transform:none}}\n'+
 '.bars .bar span b{display:inline-block}\n.bars .bar span b.tick{animation:hudT '+T.tick+'s cubic-bezier(.2,.8,.3,1)}\n'+
 '@keyframes hudT{0%{transform:translateY(6px);opacity:.15;color:#fff}60%{color:#fff}100%{transform:none;opacity:1}}\n'+
 '.bars .pips.low span.on::before,.bars .pips.low span.on::after{animation:hudLow '+T.low+'s ease-in-out infinite}\n'+
 '@keyframes hudLow{0%,100%{filter:none}50%{filter:brightness('+T.lowK+')}}\n'+
 s+'>i{position:absolute;left:50%;top:-8px;width:9px;height:7px;margin-left:-4.5px;transform:skewX('+(-T.skew)+'deg);clip-path:polygon(0 0,100% 0,62% 100%,38% 100%);background:var(--lis);opacity:.8}\n'+
 s+'>i.lit{opacity:1;background:color-mix(in srgb,var(--c) 30%,#fff);animation:hudM '+T.lit+'s cubic-bezier(.2,.8,.3,1)}\n'+
 s+'>i.spent{opacity:.3}\n'+
 '@keyframes hudM{0%{transform:skewX('+(-T.skew)+'deg) translateY(-5px) scale(1.9)}100%{transform:skewX('+(-T.skew)+'deg)}}\n'+
 '.lb-rm .bars .pips span::before,.lb-rm .bars .pips span::after,.lb-rm .bars .bar .pips,.lb-rm .bars .bar span b,.lb-rm .bars .pips span>i{animation:none!important}\n'};
LB.FRAME_CSS=()=>{LB.charte.pose();const T=LB.FRAME_T,
  OUT='.mbtn:not(.gear),.phases li,.langs button:not(.gear),.btn.ghost,.mlink,.mph button,.hsopts button,.skip',   /* contour --lis, fond --matter */
  CARD='.card,.mcard .tnote,.hsbox',   /* contour --lis, fond dégradé */
  SOLID='.btn:not(.ghost)',   /* plein --lis */
  ALL=OUT+','+CARD+','+SOLID+',.ward',
  on=(l,s)=>l.split(',').map(x=>x+s).join(','),
  pe=l=>on(l,'::before')+','+on(l,'::after');
 return ':where('+ALL+'){position:relative;isolation:isolate}\n'+
 ALL+'{border:0;box-shadow:none}\n'+
 on(OUT,'')+',.btn,.ward{background:none}\n'+
 '.card,.mcard .tnote,.hsbox{background:none}\n'+
 pe(ALL)+'{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;clip-path:'+T.cut+'}\n'+
 on(OUT,'::before')+'{background:linear-gradient(100deg,color-mix(in srgb,var(--lis) 35%,transparent),var(--lis))}\n'+
 on(CARD,'::before')+'{background:linear-gradient(100deg,color-mix(in srgb,var(--lis) 35%,transparent),var(--lis))}\n'+
 on(OUT,'::after')+'{top:'+T.top+'px;right:'+T.right+'px;background:var(--matter)}\n'+
 on(CARD,'::after')+'{top:'+T.top+'px;right:'+T.right+'px;background:linear-gradient(var(--matter),var(--night))}\n'+
 pe(SOLID)+'{background:var(--lis)}\n'+
 SOLID+'::after{top:'+T.top+'px;right:'+T.right+'px}\n'+
 '.ward::before{background:var(--ward)}\n'+
 '.ward::after{top:'+T.wardTop+'px;right:'+T.right+'px;background:linear-gradient(color-mix(in srgb,var(--ward) 20%,transparent),color-mix(in srgb,var(--ward) 5%,transparent)),var(--night)}\n'+
 /* survol et état actif */
 '.mbtn:not(.gear):hover::after,.phases li:not(.on):hover::after,.langs button:not(.gear):not([aria-pressed=true]):hover::after,.btn.ghost:hover::after,.mlink:hover::after,.mph button:not([aria-pressed=true]):not(:disabled):hover::after,.hsopts button:not([aria-pressed=true]):not(:disabled):hover::after,.skip:hover::after{background:color-mix(in srgb,var(--lis) 18%,var(--matter))}\n'+
 '.btn:not(.ghost):hover::after{background:color-mix(in srgb,var(--lis) 80%,#fff)}\n'+
 '.ward:active::after,.ward.down::after{background:color-mix(in srgb,var(--ward) 30%,var(--night))}\n'+
 /* bouton d'action : bleu au repos (aux trois chapitres), doré à l'appui ; le doré monte du centre (LB.wardFx, LB.WARD_FX) ; clic sec au changement de phase */
 '@property --wc{syntax:"<number>";inherits:true;initial-value:0}\n'+
 '.ward{--ward:var(--wardRest,#6fd3ff);--wc:0;transition:--wc var(--offT,.3s) ease-out}\n'+
 'html .controls>.ward.fx-on.fx-on::before,html .ward.fx-on.fx-on::before{background:color-mix(in srgb,var(--wardOn,#ffc15a) calc(var(--wc)*100%),var(--ward))}\n'+
 'html .controls>.ward.fx-on.fx-on::after,html .ward.fx-on.fx-on::after{background:radial-gradient(circle at 50% 50%,color-mix(in srgb,var(--wardOn,#ffc15a) 42%,var(--night)) calc(var(--wc)*80%),color-mix(in srgb,var(--ward) 12%,var(--night)) calc(var(--wc)*80% + 22%))}\n'+
 '.ward.fx-on{--wc:.15;transition-duration:var(--onT,.12s);color:var(--wardOn,#ffc15a)}\n'+
 '.ward.fx-on.fx-hold{--wc:1;transition-duration:var(--chT,.25s);transition-timing-function:linear}\n'+
 '.ward.fx-spark{animation:wardSpark var(--sparkT,.55s) steps(1,end)}\n@keyframes wardSpark{0%{filter:brightness(2)}18%{filter:none}34%{filter:brightness(1.7)}52%{filter:none}68%{filter:brightness(1.4)}84%,100%{filter:none}}\n'+
 '.ward.fx-tap{animation:wardTap var(--tapT,.6s) cubic-bezier(.2,.7,.2,1)}\n@keyframes wardTap{0%{transform:scale(.94);filter:none}22%{transform:scale(1.08);filter:brightness(1.5)}100%{transform:none;filter:none}}\n'+
 '@media (prefers-reduced-motion:reduce){.ward.fx-tap,.ward.fx-spark{animation:none}}\n'+
 /* sélection au clavier (html.kbd) : même fond que le survol, qui suit la forme du cadre ; aucun contour rectangulaire */
 'html.kbd :is('+OUT+'):not([aria-pressed=true]):not(:disabled):focus-visible::after,html.kbd .phases li:not(.on):focus-within::after{background:color-mix(in srgb,var(--lis) 18%,var(--matter))}\n'+
 'html.kbd .btn:not(.ghost):focus-visible::after{background:color-mix(in srgb,var(--lis) 80%,#fff)}\n'+
 'html.kbd .ward:focus-visible::after{background:color-mix(in srgb,var(--ward) 30%,var(--night))}\n'+
 '.phases li.on::after,.mph button[aria-pressed=true]::after,.langs button[aria-pressed=true]::after,.hsopts button[aria-pressed=true]::after{background:var(--lis)}\n'+
 '.ov.clear .card::after{opacity:.84}\n'+
 '.ov.bas{place-items:end center!important;padding-bottom:14px!important;background:none!important}\n'+   /* carte posée au bas de la dernière image d'un film (LB.card.show({bas:true})) */
 /* panneau des réglages (hub, menu, pause) : c'est le voile qui défile, pas le panneau, pour que le fond et le cadre couvrent tout ; sans barre */
 '#lbSet:not([hidden]),#hset:not([hidden]){display:flex;overflow:hidden auto;overscroll-behavior:contain;touch-action:pan-y;scrollbar-width:none}\n'+
 '#lbSet::-webkit-scrollbar,#hset::-webkit-scrollbar{display:none}\n'+
 '#lbSet .hsbox,#hset .hsbox{flex:none;margin:auto;max-height:none;overflow:visible}\n'+
 /* couleurs du texte */
 '.phases li.on,.mph button[aria-pressed=true] b,.mph button[aria-pressed=true] span,.langs button[aria-pressed=true],.hsopts button[aria-pressed=true],.btn:not(.ghost){color:var(--ink)}\n'+
 '.btn.ghost,.mlink,.mph button b{color:var(--lis)}\n'+
 /* polices : libellés en petites capitales (Alegreya SC), texte en Alegreya Sans ; aucune capitale forcée */
 '.eyebrow,.bar span,.rtab small{font-family:var(--font-display);font-weight:700;text-transform:none;letter-spacing:.04em;font-size:15px}\n'+
 '.mph button b,.mlink,.mbtn,.btn,.ward,.phases,.skip{font-family:var(--font-display);text-transform:none;letter-spacing:.03em}\n'+
 '.ward{letter-spacing:.1em}\n.ward .wsym{display:block;width:58%;height:58%;pointer-events:none}\n'+
 /* écran de jeu : fond, cases de vie, arène */
 'html,body{background:radial-gradient(120% 70% at 70% 0%,var(--sky),var(--night) 70%) var(--night)}\n'+
 LB.HUD_CSS()+
 '.stage canvas{clip-path:'+T.cv+'}\n'+
 '.phases button{min-height:'+T.phMinH+'px;min-width:'+T.touch+'px}\n'+
 '@media (max-height:520px) and (orientation:landscape){.phases button,.mbtn{min-height:'+T.touch+'px}.phases button{min-width:34px;padding:0 2px}.hright,.phases{gap:2px}.mbtn{padding:0 5px}}\n'+
 LB.LAND_CSS()+LB.CHARTE_CSS()};   /* charte des boutons et des textes : 35-charte.js ; mise à l'échelle de l'écran de combat : LB.fit (plus bas) */
/* ---------- paysage sur téléphone (planche docs/planches/mobile-paysage-v4.html, validée par Kevin le 20 déc.) ----------
   Même seuil que le reste du paysage bas (max-height:520px, paysage). Le décor reste entier dans son cadre taillé : l'arène 16:9 prend toute
   la hauteur, centrée (aw = sa largeur). Posés sur le haut de l'arène : vie du Veilleur et vie du boss, chacune au-dessus de son personnage
   (centres à fx de la largeur de l'arène), frise des phases au centre ; Menu et réglages en haut à droite de l'écran. Menu met en pause
   (LB.menu : Reprendre, puis Réessayer) : plus de ligne Pause / Réessayer. Bouton d'action rond, plein, taillé (ward), en bas à droite. */
LB.LAND_T={lowH:520,padV:7,side:12,top:4,phTop:8,barP:{w:170,fx:.175},barB:{w:210,fx:.785},menuR:10,gearW:46,pip:9,
  ward:{d:112,m:16,fs:15,ls:.06,down:.93,cut:'polygon(50.0% 1.5%,64.1% 2.0%,75.7% 10.0%,87.8% 17.3%,95.5% 29.2%,96.0% 43.4%,99.5% 57.1%,94.1% 70.1%,85.1% 80.5%,77.0% 92.1%,63.1% 94.6%,50.0% 100.0%,35.9% 98.0%,23.0% 92.1%,14.1% 81.1%,6.8% 69.7%,0.5% 57.1%,0.5% 42.9%,4.5% 29.2%,14.9% 19.5%,24.3% 10.0%,35.9% 2.0%)'}};
LB.LAND_CSS=()=>{const T=LB.LAND_T,W=T.ward,sr='env(safe-area-inset-right,0px)',sb='env(safe-area-inset-bottom,0px)',
  bar=(b,sel)=>'html '+sel+'{position:absolute;top:0;margin:0;width:'+b.w+'px;left:calc(50vw - var(--aw) / 2 + var(--aw) * '+b.fx+' - '+(b.w/2)+'px)}\n';
 return '@media (max-height:'+T.lowH+'px) and (orientation:landscape){\n'+
 'html{--aw:min(calc(100vw - '+2*T.side+'px),calc((100dvh - '+2*T.padV+'px) * 16 / 9))}\n'+
 'html body:has(.wrap>.stage){padding:0;overflow:hidden}\n'+
 'html .wrap{position:fixed;inset:0;width:auto;max-width:none;min-height:0;margin:0;padding:0;display:grid;grid-template:1fr/1fr;grid-template-areas:none;gap:0}\n'+
 'html .wrap>.stage{grid-area:1/1;justify-self:center;align-self:center;width:calc(100vw - '+2*T.side+'px);height:calc(100dvh - '+2*T.padV+'px);aspect-ratio:auto;margin:0}\n'+
 'html .wrap>.stage>#c{width:100%;height:100%}\n'+   /* décor élargi jusqu\'aux bords (LB.ailes, 32-ailes.js) : l\'arène reste var(--aw), centrée */

 'html .wrap>.bars{position:fixed;left:0;right:0;top:'+T.top+'px;z-index:2;display:block;width:auto;margin:0;pointer-events:none}\n'+
 bar(T.barP,'.bars .bar:not(.boss)')+bar(T.barB,'.bars .bar.boss')+
 'html .bars .bar.boss{text-align:left}html .bars .pips span{height:'+T.pip+'px}\n'+
 'html .controls>.mrow{display:none}\n'+
 'html .wrap>.top{position:fixed;inset:0 0 auto 0;z-index:2;width:auto;margin:0;padding:0;pointer-events:none}\n'+
 'html .top .hright{display:block}html .top .hright>*{pointer-events:auto}\n'+
 'html .top #phases{position:fixed;left:50%;top:'+T.phTop+'px;transform:translateX(-50%)}\n'+
 'html .top #menuBtn{position:fixed;top:'+T.phTop+'px;right:calc(max('+T.menuR+'px,'+sr+') + '+T.gearW+'px)}\n'+
 'html .top #gearMenu{position:fixed;top:'+T.phTop+'px;right:max(6px,'+sr+')}\n'+
 'html .controls>.ward{position:fixed;z-index:2;right:max('+W.m+'px,'+sr+');bottom:max('+W.m+'px,'+sb+');width:'+W.d+'px;height:'+W.d+'px;min-width:0;min-height:0;margin:0;padding:0;display:grid;place-items:center;font-size:'+W.fs+'px;letter-spacing:'+W.ls+'em;transition:transform .08s,--wc var(--offT,.3s) ease-out}\n'+
 'html .controls>.ward::before{clip-path:'+W.cut+';inset:0}\n'+
 'html .controls>.ward::after{clip-path:'+W.cut+';inset:3px;background:radial-gradient(circle at 50% 35%,color-mix(in srgb,var(--ward) 38%,var(--night)),color-mix(in srgb,var(--ward) 12%,var(--night)) 70%)}\n'+
 'html .controls>.ward.hint{animation:wardHint .9s steps(1,end) infinite}\n@keyframes wardHint{0%,100%{filter:none}20%{filter:brightness(1.7)}35%{filter:none}55%{filter:brightness(1.45)}70%{filter:none}}   /* scintille : le bouton Bloquer à la leçon du premier bloquer */\n'+
 'html .controls>.ward.hint.bat{animation:wardBat var(--bat) cubic-bezier(.3,0,.3,1) infinite}\n@keyframes wardBat{0%,100%{scale:1}45%{scale:.86}}   /* s\'enfonce au rythme du sort : la leçon du marteler */\n'+
 'html .controls>.ward:active,html .controls>.ward.down{transform:scale('+W.down+')}\n'+
 'html .controls>.ward:active::after,html .controls>.ward.down::after{background:color-mix(in srgb,var(--ward) 45%,var(--night))}\n'+
 '}\n'};
LB.UI_CSS=C=>{const M=Object.assign({},LB.MENU_T,(C.menu&&C.menu.t)||{}),P=M[C.menu.particles],S=LB.SET_T,G=M.gameGear,c=C.color,c2=C.color2,rgb=C.rgb;
 return LB.FRAME_CSS()+'.bar span i{font-style:normal}\n'+
 ':root{--chc:'+c+';--chc2:'+c2+';--chr:'+rgb+'}   /* couleur du chapitre pour la carte (#ov) */\n'+
 '#ov [hidden]{display:none!important}\n'+
 '#ov .cbtns{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;justify-self:center;width:100%}\n'+
 '#ov #go2{display:block;justify-self:center;margin:10px auto 0}   /* offre d\'aide : centrée sous les boutons */\n'+
 '.card .stats{color:var(--fg);font-variant-numeric:tabular-nums}\n'+
 '.card .how2{color:var(--fg);font-size:14px;border-left:3px solid '+c+';padding-left:10px}\n'+
 '.ov.menu{position:fixed;inset:0;z-index:50;padding:24px;place-items:start center;background:radial-gradient(ellipse 80% 70% at 50% 110%,rgba('+rgb+','+C.menu.glowA+'),transparent 62%),'+C.menu.bg+'}\n'+
 '.mem-wrap{position:absolute;inset:0;overflow:hidden;pointer-events:none}\n'+
 '.mscene{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n'+
 '.mscene .eye{animation:mblink '+M.blink+'s infinite}\n'+
 '.mscene .lava{animation:mglow '+M.glow+'s ease-in-out infinite alternate}\n'+
 '.'+P.cls+'{position:absolute;bottom:-10px;width:'+P.w+'px;height:'+P.w+'px;border-radius:50%;background:'+P.col+';box-shadow:'+P.glow+';opacity:0;pointer-events:none;animation:'+P.key+' linear infinite}\n'+
 '@keyframes '+P.key+'{0%{transform:translate(0,0);opacity:0}10%{opacity:'+P.peak+'}100%{transform:translate(var(--dx),'+P.rise+');opacity:0}}\n'+
 '@keyframes mglow{from{opacity:'+M.glowMin+'}to{opacity:1}}\n'+
 '@keyframes mblink{0%,92%,100%{opacity:1}95%{opacity:.15}}\n'+
 '.lb-rm .'+P.cls+',.lb-rm .mscene .eye,.lb-rm .mscene .lava{animation:none}.lb-rm .'+P.cls+'{display:none}   /* mouvement réduit (LB.motion) */\n'+
 '.mcard{margin-block:auto;position:relative;z-index:1;display:grid;padding:8px 0;gap:12px;justify-items:center;text-align:center;width:'+M.cardW+'}\n'+
 '.mcard h2{margin:0;font-family:var(--font-display);font-weight:800;font-size:clamp(40px,9vw,88px);line-height:1;letter-spacing:.04em;text-wrap:balance;color:'+LB.BRAND.bell+'}\n'+
 '.mcard h2 span{color:'+c+'}\n'+
 '.tt .orn{display:block;position:relative;width:min(5.4em,85%);margin:.06em auto 0}.tt .orn svg{display:block;width:100%;height:auto}.tt .orn .clo{position:absolute;left:'+LB.CLOCHE.left+';top:0;width:'+LB.CLOCHE.width+';overflow:visible}\n'+
 '.tt svg path,.tt svg circle{fill:var(--lis)}\n'+
 '.ov.menu .mcard .eyebrow,.ov.menu .mcard h2{transform:translateY('+M.raise+')}\n'+
 '@media (max-height:'+M.raiseMinH+'px){.ov.menu .mcard .eyebrow,.ov.menu .mcard h2{transform:none}}   /* écran bas : pas de remontée, le titre ne sort jamais de l\'écran */\n'+
 '.mcard .eyebrow.chap{font-size:16px;letter-spacing:.06em;color:'+c2+';margin-top:-4px}\n'+
 '.mcard .tnote{width:100%;max-width:420px;box-sizing:border-box;text-align:left;padding:12px 16px;border-left:3px solid '+c+';font-size:14px;line-height:1.45;color:var(--muted)}\n'+
 '.mcard .tnote[hidden]{display:none}\n'+
 '.mcard .tnote b{display:block;margin-bottom:6px;font-family:var(--font-display);font-weight:700;font-size:18px;letter-spacing:.04em;color:'+c2+'}\n'+
 '.mcard .tnote ul{margin:0;padding-left:18px;display:grid;gap:3px}\n'+
 '.mph{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;width:100%}\n'+
 '.mph button{min-width:0;display:grid;gap:0;justify-items:center;padding:8px 6px;color:var(--fg);cursor:pointer;font:inherit}\n'+
 '.mph button b{font-family:var(--font-display);font-weight:800;font-size:'+M.btnFs+';line-height:1;white-space:nowrap;max-width:100%;color:'+c+';letter-spacing:.03em}\n'+
 '.mph button span{font-size:14px;color:var(--muted)}\n'+
 '.mph button:disabled{opacity:.45;cursor:not-allowed}\n'+
 '.mph[hidden]{display:none}\n'+
 '@media (max-width:560px){.mcard{gap:8px}.mcard h2{font-size:34px}}\n'+
 '@media (max-width:480px){.mph{gap:6px;grid-template-columns:repeat(2,minmax(0,1fr));max-width:340px}.mph button b{font-size:17px;letter-spacing:.03em}.ov.menu{padding:16px 12px}.mcard h2{font-size:clamp(34px,11vw,48px)}}\n'+
 '@media (max-height:520px) and (orientation:landscape){.ov.menu{padding-block:8px}.mcard{gap:6px;padding:0}.mcard .tnote{padding:6px 12px;font-size:14px;line-height:1.3}.mcard .tnote b{margin-bottom:2px;font-size:15px}.mcard .tnote{max-width:min(94vw,560px)}.mcard .tnote ul{gap:1px 16px;grid-template-columns:1fr 1fr}.tt .orn{width:min(4.4em,80%)}.mph button{padding-block:2px}.mfoot{margin-top:0}.ver{margin:0;line-height:1}.ov.menu .mcard .eyebrow,.ov.menu .mcard h2{transform:none}.mcard h2{font-size:clamp(30px,9vh,52px)}}\n'+
 '@media (max-height:'+M.tinyH+'px) and (orientation:landscape){.ov.menu{padding-block:4px}.mcard{gap:4px;padding:0}.mcard .tnote{line-height:1.2}.mcard h2{font-size:26px;line-height:.85}.mcard .eyebrow.chap{font-size:14px;margin-top:0}.mcard .tnote{padding:4px 10px}.mcard .tnote b{font-size:14px}.mcard .tnote ul{padding-left:14px}}\n'+
 '#mphT{grid-template-columns:repeat(3,minmax(0,1fr));max-width:440px}\n'+
 '#mphP{grid-template-columns:repeat(3,minmax(0,1fr));max-width:600px}#mBackP{grid-column:1/-1;justify-self:center;width:min(230px,100%)}\n'+
 '.mph .cad{width:.72em;height:.84em;vertical-align:-.04em;margin-right:.42em}\n'+
 '@media (max-width:480px){#mphP{grid-template-columns:repeat(3,minmax(0,1fr));max-width:400px}#mphT{grid-template-columns:repeat(2,minmax(0,1fr));max-width:340px}#mphT #mBackT{grid-column:1/-1}}\n'+
 '.mfoot{display:flex;width:100%;min-width:0;justify-content:center;margin-top:2px}\n'+
 /* lien « Chapitres » vers le hub : même rendu dans tous les chapitres (couleurs neutres, icône des sept points) */
 '.mlink{display:flex;align-items:center;justify-content:center;gap:10px;width:'+M.nextW+';min-height:'+M.nextH+'px;box-sizing:border-box;min-width:0;max-width:100%;white-space:nowrap;font-family:var(--font-display);font-weight:700;font-size:'+M.nextFs+';letter-spacing:.03em;padding:6px 16px;cursor:pointer}\n'+
 '.mlink .hubico{flex:none}\n'+
 '.ver{margin:6px 0 0;font-size:14px;letter-spacing:.1em;color:var(--muted);opacity:.6;text-align:center}\n'+
 '.mph button[aria-disabled=true]{opacity:.45;cursor:not-allowed}\n'+
  /* roue de réglages et panneau : mêmes classes et mêmes mesures que le hub (site/src/page/style.css), aux couleurs du chapitre */
 '.langs{align-items:center}\n'+
 '.langs button.gear{display:grid;place-items:center;width:'+S.touch+'px;height:'+S.touch+'px;min-width:0;padding:0;border:0;border-radius:50%;background:none;color:var(--muted)}\n'+
 '.langs button.gear svg{width:'+S.gear+'px;height:'+S.gear+'px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linejoin:round}\n'+
 '.langs button.gear:hover,.langs button.gear[aria-expanded="true"]{color:var(--fg)}\n'+
 '.hset{position:fixed;inset:0;z-index:60;display:grid;place-items:center;padding:16px;background:rgba(8,6,13,.6);outline:none}\n'+
 '.hset[hidden]{display:none}\n'+
 '.hsbox{overscroll-behavior:contain;touch-action:pan-y;position:relative;width:'+S.w+';max-height:100%;overflow:auto;display:grid;gap:10px;padding:18px 22px}\n'+
 '.hsbox h2{margin:0;padding-right:44px;font-family:var(--font-display);font-weight:800;font-size:26px;line-height:1.2;letter-spacing:.04em;color:'+c+'}\n'+
 '.hsx{position:absolute;top:6px;right:6px;width:'+S.touch+'px;height:'+S.touch+'px;border:0;background:none;color:var(--muted);font-size:26px;line-height:1;cursor:pointer}\n'+
 '.hsx:hover{color:var(--fg)}\n'+
 '.hsrows{display:grid;gap:10px}\n'+
 '.hsrow[data-page]{display:none}\n.hsbox.acc .hsrow{display:none}\n.hsbox.acc .hsrow[data-page]{display:flex}\n'+
 '.hsrow{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 12px}\n'+
 '.hsrow>span{font-size:15px}\n'+
 '.hsopts{display:flex;gap:4px}\n'+
 '.hsopts button{font-family:var(--font-display);font-weight:700;font-size:15px;line-height:1;letter-spacing:.04em;min-width:'+S.touch+'px;min-height:'+S.touch+'px;padding:6px 12px;color:var(--fg);cursor:pointer}\n'+
  '.hsopts button:disabled{opacity:.45;cursor:not-allowed}\n'+
 '.hsslide{align-items:center;gap:10px}\n'+
 '.hsrange{-webkit-appearance:none;appearance:none;width:170px;height:'+S.touch+'px;margin:0;background:transparent;cursor:pointer;touch-action:pan-y;--p:100%}\n'+
 '.hsrange::-webkit-slider-runnable-track{height:8px;background:linear-gradient(90deg,var(--lis) var(--p),var(--line) var(--p));border:1px solid var(--lis);clip-path:polygon(0 12%,3% 0,97% 8%,100% 0,100% 88%,97% 100%,3% 92%,0 100%)}\n'+
 '.hsrange::-moz-range-track{height:8px;background:linear-gradient(90deg,var(--lis) var(--p),var(--line) var(--p));border:1px solid var(--lis)}\n'+
 '.hsrange::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:26px;margin-top:-10px;background:var(--lis);border:2px solid var(--ink);clip-path:polygon(50% 0,100% 30%,88% 100%,12% 100%,0 30%)}\n'+
 '.hsrange::-moz-range-thumb{width:16px;height:24px;background:var(--lis);border:2px solid var(--ink);border-radius:0}\n'+
 'html.kbd .hsrange:focus-visible{outline:2px solid var(--fg);outline-offset:2px}\n'+
 '.hsval{min-width:4.2ch;text-align:right;font-family:var(--font-display);font-weight:700;font-size:15px;font-variant-numeric:tabular-nums;color:var(--fg)}\n'+
 'html.kbd .hsx:focus-visible,html.kbd .langs button.gear:focus-visible{color:var(--fg)}\n'+
 '#pause [hidden]{display:none!important}\n'+
 '#pause #pBody{margin:0;color:var(--fg)}\n'+
 '#introBtn{position:absolute;top:calc('+M.top.intro+'px + env(safe-area-inset-top,0px));left:max(12px,env(safe-area-inset-left,0px));z-index:3}\n'+
 '#outroBtn{position:absolute;top:calc('+M.top.outro+'px + env(safe-area-inset-top,0px));left:max(12px,env(safe-area-inset-left,0px));z-index:3}\n'+
 '.langs{position:absolute;top:calc(12px + env(safe-area-inset-top,0px));right:max(12px,env(safe-area-inset-right,0px));display:flex;gap:6px;z-index:3}\n'+
 '.langs button{font-family:var(--font-display);font-weight:700;font-size:15px;line-height:1;letter-spacing:.06em;padding:7px 11px;min-width:'+S.touch+'px;min-height:'+S.touch+'px;color:var(--fg);cursor:pointer}\n'+
 /* roue de réglages en jeu (LB.settings.attach) : carré comme MENU, mêmes bords haut et bas ; sur la ligne du titre par défaut ; en paysage bas, à droite de MENU (même hauteur) */
 '.top{position:relative}\n'+
 '.hright{align-items:stretch}   /* I, II, III et MENU : même hauteur (la roue est hors du flux) */\n'+
 'button.mbtn.gear{display:grid;place-items:center;flex:none;width:'+G.touch+'px;height:'+G.touch+'px;min-height:0;padding:0;border:0;background:none;color:var(--muted);box-sizing:border-box}\n'+
 'button.mbtn.gear svg{width:'+G.icon+'px;height:'+G.icon+'px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linejoin:round}\n'+
 'button.mbtn.gear:hover,button.mbtn.gear:focus-visible,button.mbtn.gear[aria-expanded="true"]{color:var(--fg);background:none}\n'+
 '#gearHead,#gearMenu{position:absolute;right:calc(('+G.icon+'px - '+G.touch+'px) / 2)}\n'+
 '#gearHead{margin-top:calc(('+G.eyeFs+'px * '+G.eyeLh+' - '+G.touch+'px) / 2)}\n'+
 '.top>div:first-child{max-width:calc(100% - '+G.touch+'px)}\n'+
 '#gearMenu{display:none}\n'+
 '@media (max-height:'+G.lowH+'px) and (orientation:landscape){#gearHead{display:none}.hright>#gearMenu{display:grid}.top>div:first-child{max-width:none}.hright{align-items:center}.phases li{height:'+G.rowH+'px;box-sizing:border-box}.phases button{height:100%;min-height:0}.hright>#menuBtn{height:'+G.rowH+'px;min-height:0;padding-inline:'+G.padMenu+'px}}\n'+
 '@media (max-height:'+G.lowH+'px) and (orientation:landscape) and (max-width:'+G.compactW+'px){.phases button{min-width:'+G.lowMinPh+'px;padding-inline:'+G.lowPadPh+'px}.hright .mbtn:not(.gear){padding-inline:'+G.lowPadMenu+'px}}   /* colonne étroite : la frise se resserre pour ne pas toucher la zone de la roue */\n'+
 '@media (pointer:coarse){.ov.menu .mbtn{min-height:'+M.btnH+'px}}\n'+
 '@media (max-height:520px) and (orientation:landscape){.ov.menu .mbtn{min-height:'+M.btnHLow+'px;padding-block:2px}.mlink{min-height:'+M.btnHLow+'px;padding-block:2px}}\n'+LB.ECRAN_CSS()+LB.TOUCHES_CSS()+LB.LISTE_CSS()};
LB.ui=(()=>{
  const $=id=>document.getElementById(id),mk=(tag,attrs,html)=>{const e=document.createElement(tag);for(const k in attrs||{})e.setAttribute(k,attrs[k]);if(html!=null)e.innerHTML=html;return e};
  let styled=false;
  /* style commun, une seule fois, avec les couleurs du chapitre (après le style de la page : les règles du menu l'emportent comme avant) */
  function style(C){if(styled)return;styled=true;const st=document.createElement('style');st.textContent=LB.UI_CSS(C);document.head.appendChild(st)}
  return{$,mk,style};
})();

/* ---------- LB.fit : l'écran de combat (titre, phases, barres de vie, arène, boutons, touches) suit la fenêtre ----------
   Commun aux trois chapitres. Écran large (≥701×521) : le bloc garde sa mise en page de 960 px et son zoom (--fit) l'agrandit ou le réduit pour
   qu'il tienne en entier, proportions gardées (plein écran, embed itch.io, fenêtre basse). Mobile (paysage ou portrait) : mise en page propre
   à chaque cas, inchangée (cibles tactiles ≥ 44 px) ; le zoom ne sert que de filet si le bloc dépassait la fenêtre.
   Le menu et les réglages (position:fixed dans le bloc) reçoivent le zoom inverse : ils restent à leur taille. */
LB.FIT_T={w:960,margin:12,max:2.6,minMobile:.6};
(()=>{const T=LB.FIT_T,st=document.createElement('style'),R=document.documentElement,mq=matchMedia('(min-width:701px) and (min-height:521px)');
 st.textContent='@media (min-width:701px) and (min-height:521px){.wrap{width:'+T.w+'px;max-width:none;flex:none}body{align-items:center}}\n'+
  '.wrap{zoom:var(--fit,1)}.wrap .ov.menu,.wrap .hset{zoom:calc(1/var(--fit,1))}\n';
 document.head.appendChild(st);
 let raf=0;
 function fit(){raf=0;const w=document.querySelector('.wrap');if(!w)return;
  R.style.setProperty('--fit','1');if(matchMedia(LB.ECRAN_T.pcMq).matches)return;   /* PC : mise en page de 36-ecran.js, sans zoom */
  const h=w.offsetHeight,m=T.margin*2,aw=innerWidth-m,ah=innerHeight-m;let f=1;
  if(mq.matches)f=Math.min(T.max,aw/T.w,ah/h);
  else if(h>innerHeight+2)f=Math.max(T.minMobile,innerHeight/h);
  R.style.setProperty('--fit',String(Math.round(f*1000)/1000))}
 const ask=()=>{if(!raf)raf=requestAnimationFrame(fit)};
 addEventListener('resize',ask);addEventListener('orientationchange',ask);addEventListener('load',ask);
 document.addEventListener('fullscreenchange',ask);
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ask);
 document.addEventListener('DOMContentLoaded',ask);ask();
 LB.fit=ask;
})();

/* focus : plus aucun contour rectangulaire, nulle part (le navigateur en dessine un autour de tout bouton focalisé).
   La sélection clavier (classe kbd sur <html>, posée par Tab, ou par une flèche quand le focus est dans un menu) est montrée par FRAME_CSS :
   même fond que le survol, qui suit la forme du bouton. Les flèches de jeu en combat n'activent pas kbd. Les appels focus() restent. */
(()=>{const R=document.documentElement,st=document.createElement('style');
 st.textContent='*:focus,*:focus-visible{outline:none!important}\n';
 document.head.appendChild(st);
 document.addEventListener('keydown',e=>{if(e.key==='Tab'||(e.key.startsWith('Arrow')&&document.activeElement&&document.activeElement.closest('.ov,.hset')))R.classList.add('kbd')});
 document.addEventListener('pointerdown',()=>R.classList.remove('kbd'),true);
})();

/* ---------- LB.card : carte de l'arène (#ov), déclarative ----------
   show({eye, title, stats, table, desc, how, go, onGo, onMenu, go2, onGo2, clear}) ; onMenu : ajoute « Menu » à droite du bouton principal
   (cartes de défaite et de fin, rendu commun) ; go2 : offre d'aide, sur une ligne dessous ; stats / desc / how vides : masqués ; table = lignes [libellé, valeur, record?].
   hide(), visible(), go() (le bouton principal), el (éléments). Le bouton reçoit le focus (Entrée / Espace le pressent). */
LB.card=(()=>{
  const el={};let onGo=null,onGo2=null,onMenu=null;
  function mount(stage,before){
    if(el.ov)return el;
    const ov=LB.ui.mk('div',{class:'ov',id:'ov',hidden:''},'<div class="card"><p class="eyebrow" id="ovEye"></p><h2 id="ovTitle"></h2><p class="stats" id="ovStats" hidden></p><div class="rtab" id="ovTable" hidden></div><p id="ovDesc" hidden></p><p class="how2" id="ovHow" hidden></p><div class="cbtns"><button class="btn" id="go" type="button"></button><button class="btn ghost" id="goMenu" type="button" hidden></button></div><button class="btn ghost" id="go2" type="button" hidden></button></div>');
    LB.fx.glide(ov);stage.insertBefore(ov,before||null);
    Object.assign(el,{ov,eye:ov.querySelector('#ovEye'),title:ov.querySelector('#ovTitle'),stats:ov.querySelector('#ovStats'),table:ov.querySelector('#ovTable'),
      desc:ov.querySelector('#ovDesc'),how:ov.querySelector('#ovHow'),go:ov.querySelector('#go'),menu:ov.querySelector('#goMenu'),go2:ov.querySelector('#go2')});
    /* carte qui s'efface (LB.fx.glide) : un second appui ne compte plus (au C1, il renvoyait de la phase III à la phase I) */
    el.go.addEventListener('click',()=>{if(onGo&&!ov.hidden)onGo()});
    el.go2.addEventListener('click',()=>{if(onGo2&&!ov.hidden)onGo2()});
    el.menu.addEventListener('click',()=>{if(onMenu&&!ov.hidden)onMenu()});
    return el;
  }
  function table(rows){el.table.innerHTML='';for(const r of rows){const d=document.createElement('div');if(r[2])d.className='rec';d.innerHTML='<small></small><b></b>';d.firstChild.textContent=r[0];d.lastChild.textContent=r[1];el.table.appendChild(d)}}
  function show(o){
    el.eye.textContent=o.eye||'';el.title.textContent=o.title||'';
    el.stats.hidden=!o.stats;el.stats.textContent=o.stats||'';
    el.table.hidden=!o.table;el.table.innerHTML='';if(o.table)table(o.table);
    el.desc.hidden=!o.desc;el.desc.textContent=o.desc||'';el.how.hidden=!o.how;el.how.textContent=o.how||'';
    el.go.textContent=o.go||'';onGo=o.onGo||null;
    onMenu=o.onMenu||null;el.menu.hidden=!onMenu;el.menu.textContent=LB._('Menu','Menu');
    el.go2.hidden=!o.go2;el.go2.textContent=o.go2||'';onGo2=o.onGo2||null;
    el.ov.classList.toggle('clear',!!o.clear);el.ov.classList.toggle('bas',!!o.bas);el.ov.hidden=false;
    try{el.go.focus({preventScroll:true})}catch(e){}
  }
  return{el,mount,show,hide(){if(el.ov)el.ov.hidden=true},visible(){return!!el.ov&&!el.ov.hidden},go(){if(onGo)onGo()},setGo(f){onGo=f}};
})();

/* ---------- LB.hdr : en-tête (frise, « Menu », roue) inerte derrière une carte, l'outro ou la pause ----------
   L'en-tête (.top) prend l'attribut inert (ni clic, ni focus) tant que #ov, #pause ou #cine est ouvert, et le perd à la fermeture.
   watch(n) observe l'attribut hidden de n (les chapitres le basculent aussi à la main) ; sync() recalcule. Menu ouvert : l'en-tête est déjà couvert. */
LB.hdr=(()=>{const ws=[];
  const sync=()=>{const e=document.querySelector('.top');if(!e)return;if(ws.some(n=>!n.hidden))e.setAttribute('inert','');else e.removeAttribute('inert')};
  const watch=n=>{if(!n||ws.includes(n))return;ws.push(n);try{new MutationObserver(sync).observe(n,{attributes:true,attributeFilter:['hidden']})}catch(e){}sync()};
  return{watch,sync}})();

/* ---------- LB.pause : carte de pause (Reprendre, Réessayer, Options, Menu ; Kevin, 22 déc. 2026) ----------
   Réessayer : la phase en cours (la partie en Épreuve) ; Options : le panneau de réglages, posé par-dessus, la partie reste en pause.
   « Menu » ouvre directement la confirmation (Quitter / Rester) : le combat en pause est perdu. « Quitter » mène au menu du
   chapitre (hh.onMenu), « Rester » rend la carte de pause. Vues : main, confirm (LB.pause.view). Décision docs/decisions/2026-11-04-pause-menu.md.
   stay() : Échap / P sur la confirmation = Rester (rend true s'il a pris la touche) ; enter() : Entrée / Espace sans bouton focalisé
   = Rester sur la confirmation, sinon Reprendre. Un seul bouton est focalisé à la fois (celui de la vue). */
LB.pause=(()=>{
  let ov=null,h={},view='main';
  const q=s=>ov.querySelector(s);
  const BTN={main:['#pResume','#pRetry','#pOpt','#pMenu'],confirm:['#pLeave','#pStay']},ALL=['#pResume','#pRetry','#pOpt','#pMenu','#pLeave','#pStay'],FOCUS={main:'#pResume',confirm:'#pStay'};
  function setView(v,focus){view=v;if(!ov)return;
    for(const id of ALL)q(id).hidden=!BTN[v].includes(id);
    q('#pBody').hidden=v!=='confirm';lang();
    if(focus)try{q(FOCUS[v]).focus({preventScroll:true})}catch(e){}}
  function mount(stage,after,hh){
    h=hh||{};if(ov)return ov;
    ov=LB.ui.mk('div',{class:'ov',id:'pause',hidden:''},'<div class="card"><p class="eyebrow">Pause</p><h2 id="pTitle">Fight paused</h2><p id="pBody" hidden></p><button class="btn" id="pResume" type="button">Resume</button><button class="btn ghost" id="pRetry" type="button">Retry</button><button class="btn ghost" id="pOpt" type="button" aria-haspopup="dialog">Options</button><button class="btn ghost" id="pMenu" type="button">Menu</button><button class="btn" id="pLeave" type="button" hidden>Leave</button><button class="btn ghost" id="pStay" type="button" hidden>Stay</button></div>');
    LB.fx.glide(ov);stage.insertBefore(ov,after?after.nextSibling:null);
    q('#pResume').addEventListener('click',()=>{if(h.onResume)h.onResume()});
    /* Réessayer passe par le bouton du chapitre (caché au PC) ; s'il demande une confirmation (Épreuve : « Abandonner ? »), son libellé est repris ici */
    const rb=document.getElementById('retryBtn');q('#pRetry').addEventListener('click',()=>{if(rb)rb.click()});if(rb)new MutationObserver(lang).observe(rb,{childList:true,characterData:true,subtree:true});
    q('#pOpt').addEventListener('click',e=>{e.stopPropagation();LB.settings.ouvre(e.currentTarget)});
    q('#pMenu').addEventListener('click',()=>setView('confirm',true));
    q('#pStay').addEventListener('click',()=>setView('main',true));
    q('#pLeave').addEventListener('click',()=>{setView('main');if(h.onMenu)h.onMenu()});
    setView('main');
    return ov;
  }
  function lang(){if(!ov)return;
    q('#pTitle').textContent=view==='confirm'?LB._('Leave the fight?','Quitter le combat ?'):LB._('Fight paused','Combat en pause');
    q('#pBody').textContent=LB._('You will lose your progress in this fight.','Le combat en cours sera perdu.');
    q('#pResume').textContent=LB._('Resume','Reprendre');{const b=document.getElementById('retryBtn');q('#pRetry').textContent=b&&b.textContent.trim()||LB._('Retry','Réessayer')}q('#pOpt').textContent=LB._('Options','Options');q('#pMenu').textContent=LB._('Menu','Menu');
    q('#pLeave').textContent=LB._('Leave','Quitter');q('#pStay').textContent=LB._('Stay','Rester')}
  return{mount,lang,bind(hh){h=hh},show(){const c=document.getElementById('cine');if(c&&!c.hidden||LB.menu.visible())return;setView('main');ov.hidden=false;LB.feats.pause(true);try{q('#pResume').focus({preventScroll:true})}catch(e){}},hide(){if(ov){ov.hidden=true;LB.feats.pause(false);setView('main')}},
    visible(){return!!ov&&!ov.hidden},resume(){if(h.onResume)h.onResume()},get view(){return view},
    stay(){if(view!=='confirm')return false;setView('main',true);return true},enter(){if(!this.stay())this.resume()},get el(){return ov}};
})();

/* ---------- Premier rendu : le voile CSS (style.css de la page : html:not(.lb-go) body * masqué, sauf #gate du hub) est levé ici, dès que
   l'écran de démarrage #gate du hub est masqué ou absent (chapitres : toujours absent, levée immédiate).
   Décision docs/decisions/2026-11-04-premier-rendu.md ---------- */
(()=>{const R=document.documentElement,g=document.getElementById('gate'),go=LB.lift=()=>{if(R.classList.contains('lb-go'))return;R.classList.add('lb-go');try{LB.fx.arrive()}catch(e){}};   /* LB.lift : levée immédiate, avant un focus() (un élément masqué ne prend pas le focus) */
  
  if(!g||g.hidden){go();return}
  const mo=new MutationObserver(()=>{if(g.hidden){go();mo.disconnect()}});mo.observe(g,{attributes:true,attributeFilter:['hidden']})})();
/* cadenas des phases et de l'Épreuve fermées (menu et combat), à l'encre du texte */
LB.CADENAS='<svg class="cad" viewBox="0 0 12 14" aria-hidden="true"><path d="M3 6V4a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M1 6h10v7.4H1z" fill="currentColor"/></svg>';
LB.ROMAIN=['','I','II','III'];
/* ---------- LB.menu : menu de la série ----------
   mount(C, h) : construit autour de la scène SVG du chapitre (déjà dans #menu, classe .mscene) les particules, « ▶ Intro »,
   « ▶ Outro » (après la vraie fin), langues, puis la carte : « Lumen|bell », la ligne du chapitre dessous, accroche,
   Reprendre, les quatre difficultés, le sous-menu de l'Épreuve (Normal, Difficile, Retour) et sa note, mode d'emploi, version,
   « Chapitres » vers le hub (seulement si LB.fromHub) ; aussi la carte (LB.card) et la pause (LB.pause) s'ils manquent.
   une difficulté ouvre le menu des phases (LB.phases ; #mphP, sur le modèle de l'Épreuve), une phase ouverte lance le combat.
   h : {onDiff(dk, n) (n : phase choisie, absente en Épreuve), onChoix(n) (facultatif, sans combat à reprendre : au menu des phases pour la plus avancée, puis pour celle qu'on touche si c'en est une autre ; le chapitre la prépare avec LB.prep, LB.PREP_T.choix, ou arrête la préparation en cours), onIntro(), onOutro(), onResume(), onLang(), onStart(), onSet(id)} (onSet : un réglage de la roue a changé). show(reprendre), hide(), visible(), lang(),
   update() (verrou de l'Épreuve, records, « ▶ Outro »), trial(on). Plus d'écran de démarrage : le son est
   relancé (LB.audio.ensure ; si le navigateur le bloque, il part au premier appui) et onStart est appelé aussitôt (hub ou lien direct). */
LB.menu=(()=>{
  let C=null,h={},m=null,card=null,nb=3,avance=0;const $=LB.ui.$;   /* nb : phases du chapitre (une seule dans la démo : pas de choix) ; avance : phase qui se prépare (LB.prep) */
  const DK=['easy','normal','hard'];
  const TX={easy:()=>LB._('Easy','Facile'),normal:()=>LB._('Normal','Normal'),hard:()=>LB._('Hard','Difficile'),
    sEasy:()=>LB._('Breathe','Respire'),sNormal:()=>LB._('Fair and square','À la loyale'),sHard:()=>LB._('No mercy','Sans pitié'),sTrial:()=>LB._('Ultimate challenge','Défi ultime')};
  function particles(){const M=Object.assign({},LB.MENU_T,(C.menu&&C.menu.t)||{}),P=M[C.menu.particles],w=LB.ui.mk('div',{class:'mem-wrap',id:P.id,'aria-hidden':'true'});
    for(let i=0;i<P.n;i++){const e=document.createElement('i');e.className=P.cls;e.style.left=(Math.random()*100)+'%';e.style.setProperty('--dx',((Math.random()-.5)*P.dx)+'px');
      e.style.animationDuration=(P.dur[0]+Math.random()*P.dur[1])+'s';e.style.animationDelay=(-Math.random()*P.delay)+'s';const z=P.size[0]+Math.random()*P.size[1];e.style.width=e.style.height=z+'px';w.appendChild(e)}
    return w}
  function mount(CH,hh){
    C=CH;h=hh||{};if(m)return m;
    LB.ui.style(C);
    m=LB.fx.glide($('menu'));const stage=m.parentNode;
    if(!LB.card.el.ov)LB.card.mount(stage,m);
    if(LB.fromHub)LB.audio.prime();else LB.audio.ensure();setTimeout(()=>{if(h.onStart)h.onStart()},0)   /* démarrage direct (hub ou lien direct) : son relancé, au premier appui s'il est bloqué ; depuis le hub (geste déjà fait) : prime() décode tout de suite la musique du menu ; après la fin du démarrage du chapitre */
    if(!LB.pause.el)LB.pause.mount(stage,m);
    ['ov','pause','cine'].forEach(id=>LB.hdr.watch($(id)));
    m.appendChild(particles());
    m.appendChild(LB.ui.mk('button',{type:'button',class:'mbtn',id:'introBtn'},'▶ Intro'));
    m.appendChild(LB.ui.mk('button',{type:'button',class:'mbtn',id:'outroBtn',hidden:''},'▶ Outro'));
    m.appendChild(LB.ui.mk('div',{class:'langs',id:'langs',role:'group','aria-label':'Language'},LB.LANGS.map(l=>'<button type="button" data-lang="'+l+'" aria-pressed="false">'+l.toUpperCase()+'</button>').join('')+LB.gearBtn()));
    LB.settings.mount(stage,$('mGear'),h.onSet);
    LB.gameGear();
    nb=document.querySelectorAll('#phases button').length;LB.phases.lit();LB.phases.change.push(()=>{phases();LB.hud.verrous()});
    const b=(dk,pr)=>'<button type="button" data-diff="'+dk+'"'+(pr?' aria-pressed="true"':'')+'><b></b><span></span></button>';
    card=LB.ui.mk('div',{class:'mcard'},'<h2 class="tt"><span>Lumen</span>Bell<i class="orn">'+LB.TITLE_SVG+LB.CLOCHE.svg+'</i></h2><p class="eyebrow chap" id="mEye"></p>'+
      '<button class="btn ghost" id="mResume" type="button" hidden>Resume</button><button class="btn ghost" id="mRetry" type="button" hidden>Retry</button>'+
      '<div class="mph" id="mphM" role="group" aria-label="Choose difficulty">'+b('easy')+b('normal',1)+b('hard')+b('trial')+'</div>'+
      '<div class="mph" id="mphT" role="group" aria-label="Trial" hidden>'+b('tn')+b('th')+'<button type="button" id="mBackT"><b></b><span></span></button></div>'+
      '<p class="eyebrow chap" id="mNiv" hidden></p><div class="mph" id="mphP" role="group" aria-label="Phases" hidden>'+[1,2,3].slice(0,nb).map(n=>'<button type="button" data-ph="'+n+'"><b></b><span></span></button>').join('')+'<button type="button" id="mBackP"><b></b></button></div>'+
      '<div class="tnote" id="trialNote" hidden><b></b><ul>'+LB.TRIAL_RULES.map(()=>'<li></li>').join('')+'</ul></div>'+
      '<p class="ver" aria-label="Version '+LB.VERSION+'">v'+LB.VERSION+'</p>'+
      (LB.fromHub?'<div class="mfoot"><button type="button" class="mlink" id="mHub">'+LB.hubIcon()+'<span class="nm"></span></button></div>':''));
    m.appendChild(card);LB.charte.titre(card.querySelector('.tt'),['Lumen','Bell']);
    /* scène : cadrée sur le bas en paysage, entière en portrait (comme au Chapitre I) */
    const sv=m.querySelector('.mscene');if(sv){const fit=()=>sv.setAttribute('preserveAspectRatio',innerWidth/innerHeight<1.2?'xMidYMax meet':'xMidYMax slice');fit();addEventListener('resize',fit)}
    m.querySelectorAll('.mph button').forEach(bt=>bt.addEventListener('click',()=>{
      if(bt.disabled||!bt.dataset.diff)return;
      if(bt.dataset.diff==='trial'&&!LB.libre()&&!C.trialOpen()){bt.blur();return}   /* verrouillée : aucun message, le cadenas suffit */
      if(bt.dataset.diff==='trial'){trial(true);return}
      m.querySelectorAll('.mph button').forEach(o=>o.setAttribute('aria-pressed',String(o===bt)));
      LB.phases.dk=bt.dataset.diff in TX?bt.dataset.diff:bt.dataset.diff==='th'?'hard':'normal';
      if(nb>1&&DK.includes(bt.dataset.diff)){choix();return}   /* une difficulté ouvre le menu des phases ; l'Épreuve part tout de suite */
      if(LB.feats)LB.feats.newRun();   /* nouvelle partie : l'Épreuve en cours (Revenant) repart de zéro */
      if(h.onDiff)h.onDiff(bt.dataset.diff);
    }));
    m.querySelectorAll('#mphP [data-ph]').forEach(bt=>bt.addEventListener('click',()=>{const n=+bt.dataset.ph;
      if(!LB.phases.ouverte(LB.phases.dk,n)){bt.blur();return}   /* fermée : le cadenas suffit */
      const part=()=>{if(LB.feats)LB.feats.newRun();if(h.onDiff)h.onDiff(LB.phases.dk,n)};
      if(LB.prep.presse())return;prevoit(n);LB.prep.finit(part)}));
    $('mBackP').addEventListener('click',()=>retour());
    $('mBackT').addEventListener('click',()=>trial(false));
    $('mResume').addEventListener('click',()=>{if(h.onResume)h.onResume()});
    /* Réessayer (combat en pause) : reprend, puis passe par le bouton Réessayer du chapitre (caché en paysage bas). Si le chapitre demande
       une confirmation (Épreuve : « Abandonner ? »), le menu se rouvre avec ce libellé ; un second appui confirme. */
    $('mRetry').addEventListener('click',()=>{const rb=$('retryBtn');if(h.onResume)h.onResume();if(!rb)return;rb.click();
      if(rb.textContent!==LB._('Retry','Réessayer')){const mb=$('menuBtn');if(mb)mb.click();$('mRetry').textContent=rb.textContent}});
    $('introBtn').addEventListener('click',e=>{e.currentTarget.blur();if(h.onIntro)h.onIntro()});
    $('outroBtn').addEventListener('click',e=>{e.currentTarget.blur();if(h.onOutro)h.onOutro()});
    if(LB.fromHub)$('mHub').addEventListener('click',e=>{e.currentTarget.blur();LB.toHub(C.n)});   /* une seule navigation, même au double appui */
    document.querySelectorAll('#langs button[data-lang]').forEach(bt=>bt.addEventListener('click',()=>{LB.lang.set(bt.dataset.lang);lang();if(h.onLang)h.onLang();bt.blur()}));
    lang();
    return m;
  }
  /* records de l'Épreuve, verrou, « ▶ Outro » */
  function update(){if(!m)return;
    for(const n of ['tn','th']){const sp=m.querySelector('#mphT [data-diff='+n+'] span'),v=+C.best(n)||0;sp.textContent=v?'🏆 '+C.fmt(v):LB._('No record yet','Pas encore de record')}
    const ok=C.endSeen(),tok=LB.libre()||C.trialOpen(),tb=m.querySelector('#mphM [data-diff=trial]'),nm=LB.tx(C.trial.name);
    $('outroBtn').hidden=!ok;
    tb.setAttribute('aria-disabled',String(!tok));   /* Épreuve : ouverte pendant les tests (TRIAL_OPEN), sinon débloquée par la vraie fin */
    tb.querySelector('b').innerHTML=(tok?'':LB.CADENAS)+nm;tb.querySelector('span').textContent=tok?TX.sTrial():LB._('Locked','À débloquer');phases();
  }
  /* menu des phases : le nom que la phase a déjà dans le jeu (C.lieux) ; fermée : cadenas et « À débloquer » */
  function phases(){if(!m)return;const dk=LB.phases.dk;
    m.querySelectorAll('#mphP [data-ph]').forEach(bt=>{const n=+bt.dataset.ph,o=LB.phases.ouverte(dk,n);bt.setAttribute('aria-disabled',String(!o));
      bt.querySelector('b').innerHTML=(o?'':LB.CADENAS)+'Phase '+LB.ROMAIN[n];bt.querySelector('span').textContent=o?C.lieux(n):LB._('Locked','À débloquer')});
    $('mNiv').textContent=TX[dk]()+' · '+TX['s'+dk[0].toUpperCase()+dk.slice(1)]();$('mBackP').querySelector('b').textContent=LB._('‹ Back','‹ Retour')}
  function lang(){if(!m)return;
    document.documentElement.lang=LB.lang.cur;
    update();
    $('mEye').textContent=LB.chapterName(C.n,C.title);
    $('mResume').textContent=LB._('Resume','Reprendre');$('mRetry').textContent=LB._('Retry','Réessayer');
    for(const dk of DK){const bt=m.querySelector('#mphM [data-diff='+dk+']');bt.querySelector('b').textContent=TX[dk]();bt.querySelector('span').textContent=TX['s'+dk[0].toUpperCase()+dk.slice(1)]()}
    m.querySelector('#mphT [data-diff=tn] b').textContent=TX.normal();m.querySelector('#mphT [data-diff=th] b').textContent=TX.hard();
    $('mBackT').querySelector('b').textContent=LB._('‹ Back','‹ Retour');$('mBackT').querySelector('span').textContent=LB._('Difficulty','Difficultés');
    $('trialNote').querySelector('b').textContent=LB.tx(C.trial.name);
    $('trialNote').querySelectorAll('li').forEach((li,i)=>li.textContent=LB.TRIAL_RULES[i]());
    $('introBtn').textContent='▶ Intro';$('outroBtn').textContent='▶ Outro';
    if(LB.fromHub){$('mHub').querySelector('.nm').textContent=LB._('Chapters','Chapitres');$('mHub').setAttribute('aria-label',LB._('Back to the chapters','Retour aux chapitres'))}
    $('mphM').setAttribute('aria-label',LB._('Choose difficulty','Choisir la difficulté'));$('mphT').setAttribute('aria-label',LB.tx(C.trial.name));
    document.querySelectorAll('#langs').forEach(e=>e.setAttribute('aria-label',LB._('Language','Langue')));
    document.querySelectorAll('#langs button[data-lang]').forEach(bt=>bt.setAttribute('aria-pressed',String(bt.dataset.lang===LB.lang.cur)));
    LB.pause.lang();LB.settings.lang();fitLabels();
  }
  /* titres des boutons : une seule ligne, police réduite seulement si le titre dépasse (ex. « Épreuve de la terre ») */
  function fitLabels(){if(!m)return;m.querySelectorAll('.mph button b').forEach(b=>{b.style.fontSize='';const bt=b.parentNode,cs=getComputedStyle(bt),av=bt.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);if(av<=0)return;let fs=parseFloat(getComputedStyle(b).fontSize);while(b.scrollWidth>av&&fs>11){fs-=.5;b.style.fontSize=fs+'px'}})}
  addEventListener('resize',()=>fitLabels());
  /* vue : M les difficultés, T l'Épreuve, P les phases de la difficulté choisie */
  function vue(v){update();$('mphM').hidden=v!=='M';$('mphT').hidden=$('trialNote').hidden=v!=='T';$('mphP').hidden=$('mNiv').hidden=v!=='P'}
  function trial(on){vue(on?'T':'M');$('mRetry').hidden=on||$('mResume').hidden;   /* vue Épreuve : Réessayer s'efface (place des règles) */
    fitLabels();
    try{(on?$('mphT').querySelector('button'):$('mphM').querySelector('[data-diff=normal]')).focus({preventScroll:true})}catch(e){}}
  /* vues de second rang : Reprendre et Réessayer s'effacent (feuille de style), Retour et Échap ramènent aux difficultés */
  const prevoit=n=>{if(h.onChoix&&n!==avance&&$('mResume').hidden){avance=n;h.onChoix(n)}};
  function choix(){vue('P');fitLabels();avance=0;prevoit(Math.min(nb,LB.phases.loin(LB.phases.dk)));try{m.querySelector('#mphP [data-ph="'+Math.min(nb,LB.phases.loin(LB.phases.dk))+'"]').focus({preventScroll:true})}catch(e){}}
  function retour(){if(LB.prep.presse())return true;if(!$('mphT').hidden){trial(false);return true}if($('mphP').hidden)return false;vue('M');fitLabels();try{m.querySelector('#mphM [data-diff='+LB.phases.dk+']').focus({preventScroll:true})}catch(e){}return true}
  /* Entrée ou Espace sans bouton choisi : Normal, ou la phase ouverte la plus avancée */
  function valide(){($('mphP').hidden?m.querySelector('#mphM [data-diff=normal]'):m.querySelector('#mphP [data-ph="'+Math.min(nb,LB.phases.loin(LB.phases.dk))+'"]')).click()}
  function show(resume){m.hidden=false;fitLabels();try{document.fonts.ready.then(fitLabels)}catch(e){}LB.card.el.ov&&LB.card.el.ov.classList.remove('clear');
    vue('M');$('mResume').hidden=!resume;$('mRetry').hidden=!resume;
    {const rb=$('retryBtn');$('mRetry').textContent=rb&&rb.textContent.trim()?rb.textContent:LB._('Retry','Réessayer')}
    try{(resume?$('mResume'):m.querySelector('[data-diff=normal]')).focus({preventScroll:true})}catch(e){}}
  return{mount,show,retour,valide,hide(){if(m)m.hidden=true},visible(){return!!m&&!m.hidden},lang,update,trial,get C(){return C}};
})();

/* ---------- LB.input : entrées communes ----------
   Action : Espace, flèche haut, W, Z, toucher l'arène ou le bouton d'action ; relâchement (touche, doigt, perte du focus) pour
   tous ; P : pause ; R : réessayer (ces trois gestes se choisissent dans les réglages : LB.touches) ; Échap : pause ; Entrée / Espace : carte, pause (reprendre) et menu (Normal) ; écran de démarrage :
   seul son bouton agit ; case à cocher focalisée : rien. bind({press, release, pause, retry, skip}) : skip(e) rend true si le
   chapitre a pris la touche (cinématique propre au chapitre). */
/* ---------- LB.wardFx : le bouton d'action (décision du 21 déc. 2026, planche bouton-roles puis consignes de Kevin) ----------
   Bleu au repos aux trois chapitres ; à l'appui, le doré prend tout de suite (tap) puis se charge pour de vrai pendant la tenue (LB.WARD_FX.charge, 0,7 s, bien visible ; le scintillement part dès que la charge du jeu est atteinte, LB.HERO_T.release.min) ;
   relâcher une charge pleine : le bouton scintille, relâcher avant : le doré se retire. Un clic sec à chaque changement de phase (LB.hud.track).
   Aucun repère sur le boss : ne reflète que l'appui du joueur. */
LB.WARD_SYM='<svg class="wsym" viewBox="-30 -36 60 60" aria-hidden="true" focusable="false"><g fill="currentColor" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="M-4-26h8v5h-8z" stroke-width="2"/><path d="M0-26v-6" fill="none" stroke-width="2.5"/><path d="M-13-19h26l-4 8h-18z" stroke-width="1.5"/><path d="M-12-11h24v22h-24z" fill="none" stroke-width="3"/><path d="M-5 8c-4-5 0-9 1-14 3 3 8 6 4 14z" stroke="none"/><path d="M-14 11h28v6h-28z" stroke-width="1.5"/></g></svg>';   /* bouton d'action : un symbole, aucun mot (planche bouton-sans-nom, A) */
LB.wardSym=()=>{const e=document.getElementById('ward');if(!e)return;const n=LB._('Action','Action');if(!e.querySelector('.wsym'))e.innerHTML='<i class="wv"></i>'+LB.WARD_SYM;if(e.getAttribute('aria-label')!==n)e.setAttribute('aria-label',n)};
LB.WARD_FX={tap:.6,on:.12,off:.3,hold:.1,charge:.7,spark:.55,rest:'#6fd3ff',live:'#ffc15a'};   /* secondes ; hold : délai avant la charge ; couleurs : repos, appui */
LB.wardFx=(()=>{
  let bound=false,on=false,tm=0,t0=0;const el=()=>document.getElementById('ward'),T=LB.WARD_FX,CH=()=>(LB.HERO_T&&LB.HERO_T.release?LB.HERO_T.release.min:.25);
  const down=()=>{const e=el();if(!e||on)return;on=true;e.classList.remove('fx-spark');e.classList.add('fx-on');clearTimeout(tm);tm=setTimeout(()=>{if(on){t0=performance.now();e.classList.add('fx-hold')}},T.hold*1000)};
  const up=()=>{const e=el();if(!e||!on)return;on=false;clearTimeout(tm);const full=e.classList.contains('fx-hold')&&performance.now()-t0>=CH()*1000;e.classList.remove('fx-on','fx-hold');if(full){void e.offsetWidth;e.classList.add('fx-spark')}};
  return{bind(){LB.wardSym();if(bound)return;bound=true;const e=el();if(!e)return;const S=e.style,act=ev=>LB.touches.est('act',ev);
      S.setProperty('--wardRest',T.rest);S.setProperty('--wardOn',T.live);S.setProperty('--onT',T.on+'s');S.setProperty('--offT',T.off+'s');S.setProperty('--tapT',T.tap+'s');S.setProperty('--sparkT',T.spark+'s');S.setProperty('--chT',T.charge+'s');
      document.addEventListener('pointerdown',ev=>{if(ev.target&&(ev.target.id==='ward'||ev.target.id==='c'))down()},true);
      for(const n of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(n,up,true);
      window.addEventListener('blur',up);window.addEventListener('keydown',ev=>{if(!ev.repeat&&act(ev))down()});window.addEventListener('keyup',ev=>{if(act(ev))up()})},
    tap(){const e=el();if(!e)return;e.classList.remove('fx-tap');void e.offsetWidth;e.classList.add('fx-tap')}}})();

LB.input=(()=>{
  const act=e=>LB.touches.est('act',e),est=(id,e)=>LB.touches.est(id,e);let h={},bound=false;
  function bind(hh){h=hh;if(bound)return;bound=true;
    /* tenir en deux appuis (réglage deux) : quand le geste qui vient est une tenue (h.tenue), un appui la commence, le suivant la relâche ; h.tenu : la garde est tenue */
    let verrou=false;
    const appui=()=>{if(verrou&&h.tenu()){verrou=false;h.release();return}if(h.press)h.press();verrou=LB.access.get('deux')&&!!h.tenue&&h.tenue()&&h.tenu()};
    const cv=document.getElementById('c'),ward=document.getElementById('ward'),rel=()=>{if(!verrou&&h.release)h.release()};
    if(LB.wardFx)LB.wardFx.bind();
    for(const t of [cv,ward]){if(!t)continue;
      t.addEventListener('pointerdown',e=>{e.preventDefault();try{t.setPointerCapture(e.pointerId)}catch(x){}appui()});
      t.addEventListener('pointerup',rel);t.addEventListener('pointercancel',rel);t.addEventListener('lostpointercapture',rel)}
    if(ward){ward.addEventListener('click',e=>{if(e.detail===0)appui()});ward.addEventListener('contextmenu',e=>e.preventDefault())}
    window.addEventListener('blur',()=>{verrou=false;rel()});
    window.addEventListener('keyup',e=>{if(act(e)||e.key==='Enter')rel()});   /* Entrée : bouton d'action focalisé (clic clavier) */
    window.addEventListener('keydown',e=>{
      if(LB.settings.visible()||LB.settings.handled(e))return;   /* écran de démarrage : seul le bouton agit ; panneau de réglages : ses boutons et ses touches (LB.settings) */
      const k=e.key,a=document.activeElement;
      if(a&&a.tagName==='INPUT')return;
      if(h.skip&&h.skip(e))return;
      if(e.repeat){if(act(e)&&!LB.menu.visible())e.preventDefault();return}
      const ok=k===' '||k==='Enter',carte=ok&&(LB.pause.visible()||LB.menu.visible()||LB.card.visible());   /* sur une carte, Espace et Entrée valident toujours */
      if(!carte&&est('retry',e)){if(!LB.menu.visible()&&h.retry){e.preventDefault();h.retry()}return}
      if(k==='Escape'||!carte&&est('pause',e)){if(LB.pause.visible()&&LB.pause.stay()){e.preventDefault();return}   /* confirmation : Rester */
        if(LB.menu.visible()){if(k==='Escape'&&LB.menu.retour())e.preventDefault();return}
        if(h.pause){e.preventDefault();h.pause()}return}
      if(LB.pause.visible()){if(ok&&!(a&&LB.pause.el.contains(a)&&a.tagName==='BUTTON')){e.preventDefault();LB.pause.enter()}return}
      if(LB.menu.visible()){const mn=document.getElementById('menu');if(ok&&!mn.contains(a)){e.preventDefault();LB.menu.valide()}return}
      if(LB.card.visible()){if(ok&&!(a&&LB.card.el.ov.contains(a)&&a.tagName==='BUTTON')){e.preventDefault();LB.card.el.go.click()}return}
      if(act(e)){e.preventDefault();appui()}
    });
  }
  /* pause demandée hors clavier (roue de réglages en jeu) : comme P, sans rien faire déjà en pause, au menu ou sur l'écran de démarrage */
  function pause(){if(LB.menu.visible()||LB.pause.visible()||!h.pause)return false;h.pause();return true}
  return{bind,act,pause,bound:()=>bound};
})();

/* ---------- LB.hud : barres de vie, nom du boss, sourcil de phase, bouton d'action, frise ----------
   pips(boîte, n, max, repères) ; marks(rages, final) : repères de rage calculés (case du PV où part chaque rage, et celle du
   dernier assaut à `final` PV, 1 par défaut ; null : sans dernier assaut) ; player(n, max) ; boss(n, max, repères) ;
   set({boss, head, ward}) ; track(n, {trial}) : phase en cours, frise masquée en Épreuve ; une phase fermée (LB.phases) montre un cadenas et ne se touche pas ; verrous() : remis à jour après une victoire. */
LB.hud={
  pips(box,n,max,marks){
    const fresh=box.children.length!==max,prev=fresh||box.__n==null?0:box.__n,mk=marks&&marks.length?marks.join():'';
    if(!fresh&&n===prev&&mk===box.__m)return;   /* rien n'a changé : aucun coût */
    if(fresh){box.textContent='';for(let i=0;i<max;i++)box.appendChild(document.createElement('span'))}
    const c=n<0?0:n>max?max:n,p0=prev<0?0:prev>max?max:prev;box.__m=mk;box.__n=n;const again=(e,c)=>{e.classList.remove(c);void e.offsetWidth;e.classList.add(c)};
    for(let i=0;i<max;i++){const sp=box.children[i],m=!!marks&&marks.includes(i);let t=sp.firstChild;
      sp.classList.toggle('on',i<n);sp.classList.toggle('mark',m);
      if(m&&!t)t=sp.appendChild(document.createElement('i'));else if(!m&&t){sp.removeChild(t);t=null}
      if(t){t.classList.toggle('lit',i===n-1);t.classList.toggle('spent',i>n-1)}}   /* dent du repère de rage */
    if(n===prev&&!fresh)return;
    if(c<p0){for(let i=c;i<p0;i++){box.children[i].classList.remove('gain');again(box.children[i],'lose')}again(box.parentNode,'jolt')}
    else for(let i=p0;i<c;i++){const sp=box.children[i];sp.classList.remove('lose');sp.style.setProperty('--k',i-p0);again(sp,'gain')}
    box.classList.toggle('low',box.id==='hpP'&&n===1&&max>1);
    const b=box.parentNode.querySelector('span b');if(b&&!fresh)again(b,'tick')
  },
  marks(rages,final){return[...(final===null?[]:[(final||1)-1]),...rages.map(x=>x-1)]},
  player(n,max){LB.hud.pips(document.getElementById('hpP'),n,max,[]);document.getElementById('hpPn').textContent=n+'/'+max},
  boss(n,max,marks){if(LB.parfait)n=LB.parfait.hud(n,max,marks);LB.hud.pips(document.getElementById('hpB'),n,max,marks);document.getElementById('hpBn').textContent=n+'/'+max},
  set(o){const s=(id,v)=>{if(v==null)return;const e=document.getElementById(id);if(e&&e.textContent!==v)e.textContent=v};
    /* nom dans la barre : #nmP / #nmB (Chapitre II), sinon le texte en tête de la barre (Chapitre I : « nom » + espace, puis le compteur) */
    const nm=(id,sel,v)=>{if(v==null)return;if(document.getElementById(id))return s(id,v);const t=(document.querySelector(sel)||{}).firstChild;if(t&&t.nodeType===3&&t.textContent!==v+' ')t.textContent=v+' '};
    nm('nmB','.bars .bar.boss > span',o.boss);/* deux noms côte à côte : la barre garde sa largeur, le nom rétrécit sur téléphone (35-charte.js) */if(o.boss!=null){const b=document.querySelector('.bars .bar.boss');if(b)b.classList.toggle('long',o.boss.length>20)}nm('nmP','.bars .bar:not(.boss) > span',o.player);s('hdEye',o.head);LB.wardSym()},
  track(n,o){o=o||{};if(LB.wardFx&&LB.hud._ph!=null&&LB.hud._ph!==n)LB.wardFx.tap();LB.hud._ph=n;const ol=document.getElementById('phases');if(!ol)return;ol.style.display=o.trial?'none':'';
    LB.hud._tr=!!o.trial;ol.querySelectorAll('li').forEach((li,i)=>{const on=i===n-1;li.classList.toggle('on',on);if(on)li.setAttribute('aria-current','step');else li.removeAttribute('aria-current')});LB.hud.verrous()},
  verrous(){document.querySelectorAll('#phases button').forEach(b=>{const n=+b.dataset.ph,tr=!!LB.hud._tr,f=!tr&&!LB.phases.ouverte(LB.phases.dk,n);b.disabled=tr||f;b.parentNode.classList.toggle('ferme',f);
    if(f&&!b.querySelector('.cad'))b.insertAdjacentHTML('beforeend',LB.CADENAS);b.title=tr?LB._('Not available in the Trial',"Indisponible dans l'épreuve"):f?LB._('Locked','À débloquer'):''})}
};

/* ---------- LB.help : aide visuelle (décision n° 3 du 28 octobre ; réglage de la roue, LB.SETTINGS_T) ----------
   Désactivée par défaut, mémorisée (lb-help), activable en Facile et Normal ; verrouillée (et décochée à l'écran, sans
   toucher à lb-help) en Difficile et en Épreuve (décision docs/decisions/2026-11-04-aide-difficile.md). mount() lit lb-help ; use(d) au choix de la difficulté ; set(v) : réglage de la roue ; defeat() :
   true à chaque défaite sans aide en Facile, à partir de la 3e en Normal (LB.HELP_AFTER ; décisions du 20 déc. 2026) (le chapitre propose alors « Activer l'aide visuelle » sur la carte de défaite) ;
   enable() active et mémorise ; on() : l'aide est active (aucun repère LB.cue quand elle est verrouillée) ; locked() : Difficile ou Épreuve.
   Point de règle unique : LB.help.LOCKED(d). */
LB.help=(()=>{
  let deaths=0,lock=false,val=false,soft=false;const stored=()=>LB.store.get(LB.key('help'),'0')==='1';
  const LOCKED=d=>!!(d&&(d.trial||d.hard));   /* la règle : Épreuve (trial) et Difficile (hard) */
  return{
    mount(){val=stored()},
    on(){return val&&!lock},
    locked(){return lock},
    set(v){if(lock)return;val=!!v;LB.store.set(LB.key('help'),val?'1':'0')},
    use(d,dk){deaths=0;soft=dk==='easy'||!!(d&&d.easy);if(LOCKED(d))lock=true;else{lock=false;val=stored()}},
    defeat(){if(lock||LB.help.on())return false;deaths++;return soft||deaths>=LB.HELP_AFTER},
    enable(){lock=false;val=true;LB.store.set(LB.key('help'),'1')},
    get deaths(){return deaths}
  };
})();
LB.HELP_AFTER=3;   /* Normal : l'aide est proposée à la 3e défaite ; Facile : à chaque défaite (Kevin, 20 déc. 2026 soir) */
LB.helpOffer=()=>LB._('Turn on visual cues',"Activer l'aide visuelle");

/* ---------- LB.cue : repère d'aide, la frise (décision docs/decisions/2026-12-19-aide-visuelle-frise.md ; planche docs/planches/aide-visuelle-c1|c2|c3.html) ----------
   Une seule pièce pour tous les chapitres, dessinée seulement quand LB.help.on(). Une frise au-dessus du Veilleur : les marques glissent
   de la droite vers l'aiguille, toute la série est visible d'avance. Chaque marque dit le geste : éclat plein = appuyer (bloquer, esquiver) ;
   éclat puis lame = tenir tant que la lame passe l'aiguille ; lame puis étoile = relâcher à l'étoile ; éclat creux = ne rien faire.
   La dalle claire à droite de l'aiguille = la fenêtre du geste (plus large en Facile).
   LB.cue.track(ctx, cx, y, marks, act, held) : cx = centre, y = haut de la frise ; marks = [{a, b, g, w}] : a = secondes avant le début du geste,
   b = avant sa fin (a = b pour un appui), g = 'tap' | 'hold' | 'rel' | 'still', w = fenêtre propre (s, sinon act) ; act = fenêtre du geste ;
   held = le Veilleur tient. Rendu : monture taillée, éclats à facettes (assise, masse, touche), liseré, aucun halo. Table LB.CUE_T (y = hauteur au-dessus des pieds). */
LB.CUE_T={lead:1.35,L:190,h:12,pad:36,tail:.22,cap:9,capIn:11,fade:.18,y:208,skew:5,
  lowH:520,z:1.15,zLow:1.45,   /* agrandie, surtout sur téléphone en paysage (lowH : hauteur de fenêtre) */
  pale:'#fff3d6',paleLo:'#d9c08e',still:'#8f88a8',lis:'rgba(255,226,190,.55)'};
LB.cue=(()=>{
  const T=LB.CUE_T;let P=null;
  const cl=(v,a,b)=>v<a?a:v>b?b:v;
  const rgb=h=>{h=h.replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');const n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255]};
  const mix=(a,b,k)=>'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*k)).join(',')+')';
  const pal=()=>{if(P)return P;const cs=getComputedStyle(document.documentElement),g=(n,d)=>{const v=(cs.getPropertyValue(n)||'').trim();return /^#[0-9a-f]{3,6}$/i.test(v)?rgb(v):rgb(d)};
    const w=g('--ward','#ffc15a'),n=g('--night','#0b0d16'),m=g('--matter','#2a2740');
    return P={w:mix(w,n,0),wLo:mix(w,n,.45),wHi:mix(w,[255,255,255],.5),
      bed:mix(m,n,.72),bedHi:mix(m,n,.35),bedLo:mix(n,[0,0,0],.35),zone:mix(m,[255,255,255],.16),zoneIn:mix(w,m,.55)}};
  /* formes taillées */
  const para=(c,x,y,w,h,k)=>{c.beginPath();c.moveTo(x+k,y);c.lineTo(x+w+k,y);c.lineTo(x+w-k,y+h);c.lineTo(x-k,y+h);c.closePath()};
  const gem=(c,x,y,r,lo,mid,hi)=>{const q=r*.7;
    c.fillStyle=lo;c.beginPath();c.moveTo(x,y-r);c.lineTo(x+q,y);c.lineTo(x,y+r);c.lineTo(x-q,y);c.closePath();c.fill();             /* assise */
    c.fillStyle=mid;c.beginPath();c.moveTo(x,y-r);c.lineTo(x+q,y);c.lineTo(x,y+r*.3);c.lineTo(x-q,y);c.closePath();c.fill();          /* masse */
    c.fillStyle=hi;c.beginPath();c.moveTo(x,y-r);c.lineTo(x-q,y);c.lineTo(x-q*.2,y-r*.1);c.closePath();c.fill()};                      /* touche, côté lanterne */
  const burst=(c,x,y,r,lo,mid,hi)=>{const st=(R,f)=>{c.fillStyle=f;c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2,q=i%2?R*.34:R*(i%4?0.8:1);c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.fill()};
    st(r+2,lo);st(r,mid);c.fillStyle=hi;c.beginPath();c.moveTo(x,y-r);c.lineTo(x-r*.24,y-r*.24);c.lineTo(x-r*.8,y);c.lineTo(x,y);c.closePath();c.fill()};
  /* marks : [{a, b, g, w}] a = secondes avant le début du geste, b = avant sa fin (a = b pour un appui), g = tap | hold | rel | still, w = fenêtre (s) */
  function track(c,cx,y,marks,act,held){
    const C=pal(),v=(T.L-T.pad)/T.lead,x0=cx-T.L/2,xl=x0+T.pad,xr=x0+T.L,h=T.h,my=y+h/2,k=T.skew;
    const M=marks.filter(m=>m.b>-T.tail&&m.a<T.lead).sort((p,q)=>p.a-q.a);if(!M.length)return;
    const pt=m=>m.g==='rel'?m.b:m.a;
    const nx=M.find(m=>pt(m)>=0&&m.g!=='still')||M[0],w=nx.w||act,zw=Math.min(w*v,T.L-T.pad);
    const inZ=M.some(m=>m.g!=='still'&&pt(m)>=0&&pt(m)<=(m.w||act));
    const first=Math.min(...M.map(m=>m.a)),last=Math.max(...M.map(m=>m.b));
    const al=cl((T.lead-first)/T.fade,0,1)*cl((last+T.tail)/T.fade,0,1);
    const z=innerHeight<=T.lowH?T.zLow:T.z;c.save();c.globalAlpha=al;c.translate(cx,y+h);c.scale(z,z);c.translate(-cx,-y-h);
    /* la monture : pierre sombre en biseau, bouts en pointe, assise dessous, liseré dessus */
    c.fillStyle=C.bedLo;c.beginPath();c.moveTo(x0-10,my+1);c.lineTo(x0+k,y-2);c.lineTo(xr+k,y-2);c.lineTo(xr+10,my+1);c.lineTo(xr-k,y+h+3);c.lineTo(x0-k,y+h+3);c.closePath();c.fill();
    para(c,x0,y,T.L,h,k);c.fillStyle=C.bed;c.fill();
    c.save();para(c,x0,y,T.L,h,k);c.clip();
    c.fillStyle=C.bedHi;c.fillRect(x0-k,y,T.L+2*k,3);                                           /* touche haute */
    for(let i=0;i<7;i++){const tx=x0+12+i*27+(i%2)*6;c.fillStyle=i%3?'rgba(255,255,255,.05)':'rgba(0,0,0,.22)';c.fillRect(tx,y+3+(i%3)*2,9+(i%2)*5,1.5)}   /* touches de pinceau */
    /* la fenêtre du geste : dalle plus claire, s'allume quand une marque y entre */
    para(c,xl,y+1,zw,h-2,k*.8);c.fillStyle=inZ?C.zoneIn:C.zone;c.fill();
    c.restore();
    c.fillStyle=T.lis;para(c,x0,y,T.L,1.2,0);c.fill();                                           /* liseré clair, bord tourné vers la lanterne */
    /* les bandes de tenue : une lame mate, assise dessous, liseré dessus */
    for(const m of M){if(m.g!=='hold'&&m.g!=='rel')continue;
      const xa=Math.max(xl+m.a*v,x0+3),xb=Math.min(xl+m.b*v,xr-2);if(xb<=xa)continue;const live=m.a<=0&&m.b>=0&&held;
      c.fillStyle=live?T.paleLo:C.wLo;para(c,xa,my-3.5,xb-xa,7,2);c.fill();
      c.fillStyle=live?T.pale:C.w;para(c,xa+.8,my-3.5,xb-xa,4.5,1.3);c.fill();
      c.fillStyle=live?'#fff':C.wHi;para(c,xa+1.6,my-3.5,xb-xa,1.2,.4);c.fill()}
    /* le trait : une aiguille taillée, pointe en bas */
    c.fillStyle=C.bedLo;c.beginPath();c.moveTo(xl-4.5,y-8);c.lineTo(xl+4.5,y-8);c.lineTo(xl+4.5,y-3);c.lineTo(xl,y+h+6);c.lineTo(xl-4.5,y-3);c.closePath();c.fill();
    c.fillStyle=T.paleLo;c.beginPath();c.moveTo(xl-2.5,y-6.5);c.lineTo(xl+2.5,y-6.5);c.lineTo(xl+2.5,y-3);c.lineTo(xl,y+h+3);c.lineTo(xl-2.5,y-3);c.closePath();c.fill();
    c.fillStyle=T.pale;c.beginPath();c.moveTo(xl-2.5,y-6.5);c.lineTo(xl,y-6.5);c.lineTo(xl,y+h+3);c.lineTo(xl-2.5,y-3);c.closePath();c.fill();
    /* les marques */
    const edge=x=>cl((xr-x)/18,0,1);
    for(const m of M){const t=pt(m),x=xl+t*v;if(x>xr+4)continue;
      const f=t<0?cl(1+t/T.tail,0,1):edge(x),zin=t>=0&&t<=(m.w||act);if(f<=0||x<x0-2)continue;
      c.globalAlpha=al*f;const r=zin?T.capIn:T.cap;
      if(m.g==='still'){gem(c,x,my,T.cap+1.5,C.bedLo,C.bedLo,C.bedLo);gem(c,x,my,T.cap-1,C.bed,C.bed,C.bedHi);          /* creux : la pierre évidée, un filet froid */
        c.strokeStyle=T.still;c.lineWidth=1.3;c.beginPath();c.moveTo(x,my-T.cap);c.lineTo(x+T.cap*.7,my);c.lineTo(x,my+T.cap);c.lineTo(x-T.cap*.7,my);c.closePath();c.stroke();continue}
      if(m.g==='rel'){if(zin)burst(c,x,my,r+1,C.bedLo,T.pale,'#fff');else burst(c,x,my,r+1,C.bedLo,C.w,C.wHi)}
      else{gem(c,x,my,r+2.2,C.bedLo,C.bedLo,C.bedLo);if(zin)gem(c,x,my,r,T.paleLo,T.pale,'#fff');else gem(c,x,my,r,C.wLo,C.w,C.wHi)}}
    c.restore()}
  return{track}})();

/* ---------- LB.settings : roue de réglages du menu des chapitres (décision docs/decisions/2026-11-02-chapter-settings.md) ----------
   Même panneau et même style que le hub (classes hset, hsbox, hsrow…). Lignes : LB.SETTINGS_T (Musique lb-mus, Bruitages lb-snd, (type slider : curseur 0-100 %, lb-musv / lb-sndv),
   Aide visuelle lb-help), au même format que SETTINGS_T du hub (type toggle : get, set) ; off() : ligne verrouillée (aide en Difficile et en Épreuve,
   affichée Off sans toucher à lb-help). La roue est dans #langs du menu (LB.gearBtn). mount(stage, bouton, onSet) ; onSet(id) après
   un changement. Échap ferme, Tab reste dans le panneau, le focus revient à la roue. */
LB.SETTINGS_T=[
  {id:'mus',type:'slider',label:['Music','Musique'],get:()=>LB.audio.musV,set:v=>LB.audio.setMusicLevel(v)},
  {id:'snd',type:'slider',label:['Sound effects','Bruitages'],get:()=>LB.audio.sndV,set:v=>LB.audio.setSoundLevel(v)},
  {id:'bg',type:'toggle',label:['Play sound in background','Son hors de la fenêtre'],get:()=>LB.access.get('bg'),set:v=>LB.access.set('bg',v)},
  {id:'ecran',type:'liste',label:['Display','Affichage'],get opts(){return LB.affichage.MODES},get:()=>LB.affichage.get(),set:v=>LB.affichage.set(v),change:f=>LB.affichage.change(f),utile:()=>LB.affichage.utile()},   /* 38-affichage.js */
  {id:'touches',type:'touches',utile:()=>LB.touches.utile()},   /* 37-touches.js ; absente au doigt */
  {id:'acc',type:'page',label:['Accessibility','Accessibilité']},
  /* sous-panneau Accessibilité (page:'acc') */
  {id:'help',page:'acc',type:'toggle',label:['Visual cues','Aide visuelle'],get:()=>LB.help.on(),set:v=>LB.help.set(v),off:()=>LB.help.locked()},
  ...[['shake','Screen shake',"Secousses de l'écran"],['flash','Reduce flashes','Éclairs réduits'],['deux','Hold with two taps','Tenir en deux appuis'],['dalton','Color-blind mode','Mode daltonien']]
    .map(([k,en,fr])=>({id:k,page:'acc',type:'toggle',label:[en,fr],get:()=>LB.access.get(k),set:v=>LB.access.set(k,v)}))
];
/* sous-panneau : la classe acc de .hsbox ne montre que les lignes data-page ; bouton ligne = row (type 'page') */
LB.settingsPage={
  monte(row,box){row.innerHTML='<span></span><div class="hsopts"><button type="button">›</button></div>';row.querySelector('button').addEventListener('click',()=>{box.classList.add('acc');box.dispatchEvent(new CustomEvent('lbpage'))})},
  sync(row,S){row.firstChild.textContent=LB._(S.label[0],S.label[1]);row.querySelector('button').setAttribute('aria-label',LB._(S.label[0],S.label[1]))},
  titre(box,principal){return box.classList.contains('acc')?LB._('Accessibility','Accessibilité'):principal},
  retour(box){if(!box.classList.contains('acc'))return false;box.classList.remove('acc');box.dispatchEvent(new CustomEvent('lbpage'));const b=box.querySelector('.hsrow[data-id=acc] button');if(b)b.focus({preventScroll:true});return true}
};
LB.GEAR_SVG='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19.4 13a7.6 7.6 0 0 0 0-2l2.1-1.6-2-3.4-2.5 1a7.4 7.4 0 0 0-1.7-1L15 3.3h-4l-.4 2.7a7.4 7.4 0 0 0-1.7 1l-2.5-1-2 3.4L6.5 11a7.6 7.6 0 0 0 0 2l-2.1 1.6 2 3.4 2.5-1a7.4 7.4 0 0 0 1.7 1l.4 2.7h4l.4-2.7a7.4 7.4 0 0 0 1.7-1l2.5 1 2-3.4z"/><circle cx="12" cy="12" r="3"/></svg>';
LB.gearBtn=()=>'<button class="gear" id="mGear" type="button" aria-haspopup="dialog" aria-expanded="false">'+LB.GEAR_SVG+'</button>';
/* roues de l'en-tête (après MENU) et de la ligne Pause / Réessayer : mêmes réglages que le menu, une seule implémentation (LB.settings.attach) */
LB.gameGear=()=>{const mk=id=>{const b=LB.ui.mk('button',{type:'button',class:'mbtn gear','aria-haspopup':'dialog','aria-expanded':'false'},LB.GEAR_SVG);b.id=id;return b},
    H=document.querySelector('.top h1').parentNode.firstElementChild,A=document.getElementById('menuBtn');
  if(H&&!document.getElementById('gearHead'))LB.settings.attach(mk('gearHead'),b=>H.parentNode.insertBefore(b,H));
  if(A&&!document.getElementById('gearMenu'))LB.settings.attach(mk('gearMenu'),b=>A.after(b))};
/* curseur de réglage 0-100 % au pour cent près (une seule pièce, panneaux du hub et des chapitres) : row = ligne .hsrow, S = {get, set} ; la valeur s'affiche à droite */
LB.slider={
  mount(row,S,after){const g=row.lastChild;g.className='hsopts hsslide';
    g.innerHTML='<input class="hsrange" type="range" min="0" max="100" step="1" aria-labelledby="'+row.firstChild.id+'"><output class="hsval"></output>';
    const i=g.firstChild;i.addEventListener('input',()=>{S.set(+i.value);LB.slider.sync(row,+i.value);if(after)after()});
    i.addEventListener('keydown',e=>{if(e.key.startsWith('Arrow'))e.stopPropagation()});return i},
  sync(row,v){const i=row.querySelector('.hsrange');if(!i)return;v=Math.round(+v);i.value=v;i.style.setProperty('--p',v+'%');i.setAttribute('aria-valuetext',v+' %');row.querySelector('.hsval').textContent=v+' %'}
};
LB.settings=(()=>{
  let box=null,gear=null,hook=null,open=false,from=null,last=null;const extra=[];   /* extra : roues de l'en-tête et de la ligne Pause (attach) */
  const OPTS=[[true,'On','Oui'],[false,'Off','Non']];
  function sync(){if(!box)return;
    for(const S of LB.SETTINGS_T){const row=box.querySelector('.hsrow[data-id="'+S.id+'"]');if(!row)continue;
      if(S.type==='touches'){LB.touches.sync(row);continue}if(S.type==='liste'){LB.liste.sync(row,S);continue}if(S.type==='page'){LB.settingsPage.sync(row,S);continue}
      const off=!!(S.off&&S.off()),v=String(off?false:S.get()),op=S.opts||OPTS;row.firstChild.textContent=LB._(S.label[0],S.label[1]);
      if(S.type==='slider'){LB.slider.sync(row,S.get());continue}
      row.querySelectorAll('.hsopts button').forEach((b,i)=>{b.textContent=LB._(op[i][1],op[i][2]);b.disabled=off;b.setAttribute('aria-pressed',String(b.dataset.v===v))})}}
  function lang(){if(!box)return;const st=LB._('Settings','Réglages');
    box.querySelector('#lbSetT').textContent=LB.settingsPage.titre(box.querySelector('.hsbox'),st);box.querySelector('#lbSetX').setAttribute('aria-label',LB._('Close','Fermer'));
    for(const g of [gear].concat(extra))if(g){g.setAttribute('aria-label',st);g.title=st}sync()}
  function toggle(on){if(!box||on===open)return;open=on;box.hidden=!on;for(const g of [gear].concat(extra))g.setAttribute('aria-expanded',String(on));
    if(!on)box.querySelector('.hsbox').classList.remove('acc');
    if(on){lang();try{box.querySelector('#lbSetX').focus({preventScroll:true})}catch(e){}}else try{(from&&from.offsetParent?from:gear).focus({preventScroll:true})}catch(e){}}
  function mount(stage,btn,onSet){
    hook=onSet||null;if(box)return box;gear=btn;
    box=LB.ui.mk('div',{class:'hset',id:'lbSet',role:'dialog','aria-modal':'true','aria-labelledby':'lbSetT',tabindex:'-1',hidden:''},'<div class="hsbox"><h2 id="lbSetT"></h2><button class="hsx" id="lbSetX" type="button">×</button><div class="hsrows"></div></div>');
    const rows=box.querySelector('.hsrows');
    const inner=box.querySelector('.hsbox');inner.addEventListener('lbpage',()=>{lang();if(inner.classList.contains('acc'))box.querySelector('.hsrow[data-page] button:not(:disabled)').focus({preventScroll:true})});
    for(const S of LB.SETTINGS_T){if(S.utile&&!S.utile())continue;const row=document.createElement('div');row.className='hsrow';row.dataset.id=S.id;if(S.page)row.dataset.page=S.page;
      if(S.type==='page'){LB.settingsPage.monte(row,inner);rows.appendChild(row);continue}
      if(S.type==='touches'||S.type==='liste'){if(S.type==='liste')LB.liste.monte(row,S);else LB.touches.monte(row);rows.appendChild(row);continue}
      row.innerHTML='<span id="hsl-'+S.id+'"></span><div class="hsopts" role="group" aria-labelledby="hsl-'+S.id+'"></div>';
      if(S.type==='slider'){LB.slider.mount(row,S,()=>{if(hook)hook(S.id)});rows.appendChild(row);continue}
      for(const o of (S.opts||OPTS)){const b=document.createElement('button');b.type='button';b.dataset.v=String(o[0]);
        b.addEventListener('click',()=>{S.set(o[0]);sync();if(hook)hook(S.id)});row.lastChild.appendChild(b)}
      LB.apercu.lie(row,S);
      rows.appendChild(row)}
    stage.appendChild(box);
    gear.addEventListener('click',e=>{e.stopPropagation();toggle(!open)});
    box.querySelector('#lbSetX').addEventListener('click',()=>{if(!LB.settingsPage.retour(inner))toggle(false)});
    box.addEventListener('click',e=>{if(e.target===box)toggle(false)});
    window.addEventListener('keydown',e=>{if(!open)return;last=e;   /* last : touche prise par le panneau (LB.input l'ignore, même si le panneau vient de se fermer) */
      if(e.key==='Escape'){e.preventDefault();if(!LB.settingsPage.retour(inner))toggle(false)}
      else if(e.key==='Tab'){const f=[...box.querySelectorAll('button:not(:disabled),input:not(:disabled)')].filter(e=>e.getClientRects().length),i=f.indexOf(document.activeElement);e.preventDefault();try{f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}catch(x){}}});
    lang();
    return box;
  }
  /* roue en jeu : ouvre le panneau et met la partie en pause (LB.input.pause : même mécanisme que la touche P) ; fermer ne reprend pas */
  function attach(btn,where){if(!btn||extra.includes(btn))return btn;extra.push(btn);
    btn.addEventListener('click',e=>{e.stopPropagation();from=btn;if(!open)LB.input.pause();toggle(!open)});
    if(where)where(btn);lang();return btn}
  return{mount,attach,ouvre(b){from=b;toggle(true)},lang,sync,toggle,visible(){return open},handled(e){return e===last},get el(){return box}};
})();
