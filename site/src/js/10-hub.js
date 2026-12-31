/* ---------- Hub de la série (site/index.html ; décisions docs/decisions/2026-11-02-hub-site.md, docs/decisions/2026-11-28-hub-en-jeu.md) ----------
   Mise en jeu de la maquette validée (docs/decisions/da/hub-maquette.html) : un paysage de nuit dessiné sur canvas (ciel, lune, mer de
   nuages, tours, rempart : HB, 09-hub-scene.js, décision docs/decisions/2026-12-21-hub-menus.md), six clochers sur une ellipse vue en perspective (chapitres I à VI ;
   I devant à gauche, puis sens horaire), VII au centre (point blanc très faible qui bat, jamais cliquable), le Veilleur de shared/
   (LB.drawWatcher) debout sur le rempart du premier plan, tourné vers la tour choisie. Aucun nom de la figure à l'écran ni dans les libellés.
   Une tour : à jouer (baie qui pulse dans sa couleur), terminée (baie allumée fixe, halo au pied, fil allumé vers la suivante),
   annoncée (baie cerclée de sa couleur, « À venir »), fermée (silhouette éteinte, rien au toucher). Ouverte : chapitre I, ou vraie fin
   du précédent mémorisée (lb-chN-end), la chaîne entière comptant (II terminé sans I terminé : II reste fermé).
   Chaque tour a un bouton transparent posé sur son dessin (.tw, zone ≥ 48 px) : toucher une tour ouverte fait sonner sa cloche (fichier
   cloche, plus grave et plus sourde au loin : HUB_CH[].bell) et ouvre une petite carte (nom en couleur, « Entrer ») à côté de la tour
   (placeCard, HUB_T.card), sans couvrir une autre tour ni le point central. Entrer : cloche et souffle, l'ambiance s'éteint, puis
   <chapitre>/index.html?from=hub (LB.HUB, shared/js/28-ui.js). Fond ou Échap : ferme la carte.
   Son (HUB_T.snd, fichiers de site/src/sounds/ intégrés par build/build_site.py dans window.LB_SND) : musique et vent en boucle (bus
   musique), cloches, souffle et boutons (bus effets). Pause, onglet masqué, page quittée : LB.audio suspend le contexte ; Musique ou
   Bruitages coupés : bus de LB.audio.
   Mouvement réduit : le hub suit seul la préférence du système (LB.motion, classe .lb-rm) : rien ne bouge, les états restent distincts.
   Retour d'un chapitre (?back=N, lien « Chapitres » ou fin du chapitre) : sans écran de démarrage, l'ambiance repart.
   Tours fêtées (lb-hub-lit, liste des chapitres) : à l'arrivée, une tour terminée pas encore fêtée s'allume devant le joueur
   avec sa cloche, puis est marquée fêtée ; une tour déjà fêtée apparaît allumée, sans animation.
   Onglet Tuto (pastille livre + libellé, à gauche de la version, décision docs/decisions/2026-11-08-onglet-tuto-hub.md) : TUTO (09-tuto.js), entrées et textes dans LB.tuto (shared/js/30-tuto.js).
   Hauts faits (bouton en haut à gauche, miroir de la roue ; décision docs/decisions/2026-12-14-hauts-faits.md) : page entière, carillon
   (09-carillon.js, table LB.FEATS de shared/js/31-feats.js) ; Veille débloquée après HUB_T.feats.vigil s sans rien toucher.
   Réglages (roue en haut à droite) : table SETTINGS_T ; réinitialisation : RESET_T. Tout réglage est dans HUB_CH, HUB_T, SETTINGS_T et
   RESET_T ; un chapitre de plus = une entrée de plus dans HUB_CH.
   VFX (décision docs/decisions/2026-12-18-hub-revu-vfx.md) : tours, rempart et fond au rendu du C1, feu sur la tour à jouer, étincelle de la lanterne
   (trois fois puis silence), glissements de la carte, fil allumé, entrée en avancée, décor vivant ; tout réglage dans VFX_T et dans T_ (09-hub-scene.js). */
LB.setup({id:'hub',old:{'lb-ch1-end':['eb-end']}});
/* Chapitres du hub, un par tour (n de 1 à HUB_T.towers). path : page du chapitre, relative au hub ; soon : annoncé, pas encore
   jouable (carte « À venir », sans « Entrer ») ; bell : sa cloche, le fichier cloche joué à la vitesse rate (plus grave au loin),
   au niveau vol (× HUB_T.snd.bell) et adouci par un passe-bas lp (Hz, plus sourd au loin). Couleur : LB.CH_COL[n]. Une tour sans
   entrée reste fermée. */
const HUB_CARTE=true;   /* la carte des Flèches et son bouton ; le build de la démo le passe à false */
const HUB_CH=[   // la VII est au centre, après sa révélation (09-hub-septieme.js)
  {n:1,title:'Ember Bridge',path:'ch1/index.html',bell:{rate:1,vol:1,lp:12000}},
  {n:2,title:'Silent Bells',path:'ch2/index.html',bell:{rate:.841,vol:.85,lp:3200}},
  {n:3,title:'Hollow Roots',path:'ch3/index.html',bell:{rate:.749,vol:.7,lp:1600}},
  {n:4,title:'Frostbound',path:'ch4/index.html',bell:{rate:.667,vol:.6,lp:1100}},
  {n:5,title:'Ashen Vigil',path:'ch5/index.html',bell:{rate:.595,vol:.52,lp:800}},
  {n:6,title:'The Breach',path:'ch6/index.html',bell:{rate:.53,vol:.46,lp:560}},
  {n:7,title:'The First Bell',path:'ch7/index.html',bell:{rate:.42,vol:1.1,lp:9000}}
];
const HUB_T={
  voile:3,                                   // Tutoriel ouvert : le hub, derrière le voile, n'est redessiné qu'une image sur 3
  towers:6,                                  // tours de l'ellipse (chapitres I à VI)
  pad:16,                                    // marge des bords (px)
  hit:56,touch:48,hitPad:6,                  // zone tactile mini d'une tour, des boutons (px, ≥ 48) ; marge de la zone d'une tour au-dessus de sa flèche et sous son pied (px)
  /* figure (maquette) : u = échelle d'ensemble, min(largeur / ref[0], hauteur / ref[1]), portrait (p) ou paysage (l) ;
     ellipse : demi-axes rx (part de la largeur, plafond max·u, × rxP en portrait) et ry (part de la hauteur, × ryK) ; centre cy (part de
     la hauteur) ; ang : angle de chaque tour (degrés, 90 = devant) ; taille d'une tour : sk·u·(lo + k·profondeur) (× sP en portrait),
     dessin de h × w unités ; horizon hz (part de la hauteur) ; Veilleur : pieds à vy (part de la hauteur), échelle vs·u */
  fig:{ref:{p:[430,800],l:[960,540]},rx:{p:.38,l:.34,max:360,rxP:1.04},ry:.15,ryK:1.15,cy:{p:.52,l:.54},ang:[120,180,240,300,0,60],
       sk:{p:.78,l:.8,sP:1.1,lo:.55,k:.6},h:150,w:38,hz:{p:.38,l:.36},vy:{p:.9,l:.965},vs:{p:1.15,l:1.05}},
  /* composition d'affiche (décision docs/decisions/2026-12-22-hub-affiche.md) : écran d'au moins minR (largeur / hauteur) et plus haut que lowH. L = largeur utile
     (× hauteur au plus, centrée) ; lune, centre (cen) et Veilleur (hero) : x en part de L, y et r en part de la hauteur ; rx part de L, ry part de la hauteur ; ang : angle de chaque
     tour ; taille d'une tour : u·(lo + k·profondeur^p) ; ord : ordre de dessin, du fond vers l'avant ([étape des fils et de la brume, ou -1, indice de la tour]) ; nue : hauteur de la
     nappe de nuages sous un pied (× taille) ; titre : place (x part de L, y part de la hauteur) et taille (part de la hauteur, part de L au plus) ; pan : largeur du panneau des hauts faits, écart (px) */
  affiche:{minR:1.3,L:2.12,lune:{x:.655,y:.325,r:.315,max:.19},hz:.405,cen:{x:.655,y:.6},rx:.275,ry:.195,ang:[106,164,226,286,350,53],s:{lo:.42,k:1.3,p:1.6},
    ord:[[0,3],[0,2],[1,4],[-1,6],[-1,1],[2,5],[-1,0]],hero:{x:.2,y:.872,s:1.32},nue:40,titre:{x:.045,y:.032,h:.112,w:.066},pan:{w:820,gap:48,top:72}},
  sept:{aff:.555,tel:.42,droit:.5,h:372,w:86,baie:268},   // VII, au centre : hauteur (part de la hauteur de l'écran, affiche ou non ; droit : part de la largeur, au plus), dessin de h × w unités, hauteur de sa cloche
  pulse:3.4,                                 // « à jouer » : période de la pulsation de la baie (s)
  beat:1.6,coreZ:26,                         // VII : période du battement (s) ; côté de sa zone (× u, px ; 12 px au moins), que la carte évite
  light:{dur:1.6,delay:.7,gap:.6},           // tour fêtée à l'arrivée : durée du fondu, délai après l'arrivée, écart entre deux tours (s)
  swing:{dur:2.5,amp:.25,speed:5},           // cloche qui sonne : durée du balancement (s), amplitude (rad), vitesse (rad/s)
  motes:{n:22,speed:[8,14],sway:8,a:[.12,.3]},   // particules qui montent : nombre, vitesse (px/s, mini + aléa), balancement (px), opacité
  title:{fs:'clamp(34px,8vmin,66px)',low:'clamp(26px,7vh,40px)'},   // titre (paysage bas : low)
  ver:{right:0},                             // version : retrait du bord droit de la rangée du bas (px)
  /* carte d'entrée, à côté de la tour choisie (placeCard) : fs nom du chapitre ; tip côté de la pointe (px, carré tourné) ; gap écart
     entre la zone de la tour et la pointe ; clear écart minimal aux tours, au centre, aux boutons et au titre ; edge marge des bords de
     l'écran ; step pas de glissement ; tipMin la pointe reste à au moins tipMin du bord de la carte. Ordre : en dessous, au-dessus,
     côté du centre, côté du bord ; la carte en colonne, puis en ligne (.row, compacte) ; d'abord sans toucher boutons ni titre, puis
     seulement sans toucher les tours et le centre. */
  card:{fs:'clamp(18px,5vw,22px)',tip:8,gap:2,clear:2,edge:10,step:2,tipMin:14},
  set:{w:'min(92vw,380px)',gear:24,warn:'#ff8a7a'},   // réglages : largeur du panneau, dessin de la roue (px), couleur de la réinitialisation
  /* son (fichiers de site/src/sounds/) : mus musique en boucle (bus musique) de loopStart à loopEnd (s) ; wind vent en boucle (bus musique),
     loopEnd négatif = compté depuis la fin du fichier ; fade montée de l'ambiance (s) ; out constante de temps de son extinction (s) ;
     bell niveau d'une cloche (× HUB_CH[].bell.vol), enter le même à « Entrer » ; breath souffle d'« Entrer » (niveau, retard s) ;
     leave délai avant d'ouvrir le chapitre (s), le temps d'entendre cloche et souffle ; btn niveau du son des boutons ;
     wait attente maxi d'un son pas encore décodé (s) */
  snd:{mus:{vol:.42},wind:{vol:.3,loopStart:.05,loopEnd:-.05},fade:.8,out:.4,
       bell:1.2,enter:1.4,breath:{vol:1,delay:.25},leave:1,btn:.8,wait:1.5},
  lowH:520,                                  // paysage bas (px de haut) : titre réduit
  feats:{gap:8,vigil:180,poll:1},            // hauts faits : écart mini entre le bouton et le titre (px) ; Veille : secondes sans rien toucher, hub affiché ; période de la vérification (s)
  reset:{hold:2,steam:false},                // « Réinitialiser le jeu » : appui maintenu (s) sur les deux choix qui effacent ; steam : phrase des hauts faits Steam, allumée seulement dans la version Steam (qui n'existe pas encore)
  safe:1.2                                   // filet : délai (s) après « Commencer » (ou au chargement) avant d'afficher le hub de force s'il ne l'est pas
};
/* Réglages du hub (roue en haut à droite), un par ligne du panneau ; un réglage de plus = une entrée de plus, sans autre code.
   type toggle : oui / non (get, set) ; choice : une valeur parmi opts [valeur, en, fr] ; hold : appui maintenu `hold` s, jauge
   visible, jamais un simple clic (run). Musique et Bruitages : lignes de LB.SETTINGS_T (shared, coupure du bus de LB.audio, clés lb-mus et lb-snd), non recopiées ici. Pas de réglage de mouvement : le hub suit la préférence du système (LB.motion). */
const SET_COMMON=['essai','journal','langue','gen','mus','snd','bg','ecran','touches','acc','shake','flash','deux','dalton'];   // lignes de LB.SETTINGS_T reprises par le hub (pas l'aide visuelle : propre aux chapitres)
const SETTINGS_T=[
  ...LB.SETTINGS_T.filter(S=>SET_COMMON.includes(S.id)&&!(S.utile&&!S.utile())),   // lignes communes lues dans shared/js/28-ui.js (une seule copie)
  /* un seul bouton, qui ouvre le choix (resetMount) : garder les hauts faits ou tout effacer ; langue et réglages restent. Supprimer le fichier de sauvegarde (PC) efface toujours tout. */
  {id:'reset',type:'ouvre',label:['Reset the game','Réinitialiser le jeu'],run:()=>resetOuvre(true)},
  {id:'credits',type:'ouvrir',label:['Credits','Crédits'],run:()=>credits.ouvre()}   // tout en bas (Kevin, 29 déc.)
];
/* Clés effacées par « Réinitialiser la progression » (relevées par grep des clés lb-… et de leurs anciennes clés) : fins de chapitre,
   difficultés terminées et déblocages, records, drapeaux « intro vue », tours fêtées. Gardées : langue (lb-lang), réglages (lb-snd,
   lb-mus, lb-genv, lb-help, lb-touches, lb-ecran) et leurs anciennes clés. keys : clés exactes ; prefix : début de clé. */
const RESET_T={
  keys:['lb-hub-lit',     // tours fêtées du hub
    'lb-hub-sept',        // révélation de la septième tour déjà vue
    'lb-tuto',            // entrées de l'onglet Tuto (gestes réussis)
    'lb-cour-lecon',      // leçon du premier bloquer dans la cour d'entraînement
    'eb-end','eb-intro',  // anciennes clés du Chapitre I (lb-ch1-end, lb-ch1-intro), sinon recopiées à la lecture
    'db-unl'],            // ancienne clé du Chapitre II (lb-ch2-unl)
  prefix:['lb-ch',        // tout ce qui est propre à un chapitre : lb-chN-end, lb-chN-intro, lb-chN-unl, lb-chN-best-…
    'eb-best-','db-best-']   // anciens records des Chapitres I et II
};
const TOURS=HUB_CH.some(c=>c.n===7)?7:HUB_T.towers;   // la VII n'existe que si son chapitre est dans HUB_CH
const BAIE=n=>n===7?HUB_T.sept.baie:108;                // hauteur de la cloche d'une tour (unités du dessin)
const $=id=>document.getElementById(id);
const CH=n=>HUB_CH.find(c=>c.n===n)||null;
const tx=a=>LB._(a[0],a[1]);
const rgbOf=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)).join(',');
const SEPT_VU='lb-hub-sept';   // révélation de la septième tour vue ou passée ('1')
const LIT='lb-hub-lit';   // tours déjà fêtées (localStorage, liste des numéros de chapitre)
const params=(()=>{try{return new URLSearchParams(location.search)}catch(e){return new Map()}})();
const backN=+params.get(LB.HUB.back)||0;
/* ---------- état des tours ---------- */
function endSeen(n){return LB.store.get('lb-ch'+n+'-end','0')==='1'}
/* rattrapage de l'onglet Tuto (décision du 9 novembre 2026, docs/decisions/2026-11-09-tuto-rattrapage.md) : un chapitre terminé a forcément
   réussi ces gestes ; ceux qui manquent sont notés (LB.tuto.note, jamais d'entrée retirée). Chapitre N terminé : ses entrées et celles d'avant (LB.TUTO_T.ch). Avant tout rendu de l'onglet. */
function tutoCatchUp(){const fin=Math.max(0,...Object.values(LB.TUTO_T.ch).filter(endSeen));for(const id of LB.TUTO_T.ids)if(LB.TUTO_T.ch[id]<=fin)LB.tuto.note(id)}
/* révélation à jouer : le Chapitre VI est fini et elle n'a jamais été vue (sauvegarde neuve ou ancienne) ; jusque-là, la septième tour reste fermée et invisible */
const septDue=()=>TOURS>6&&endSeen(6)&&LB.store.get(SEPT_VU,'0')!=='1';
/* ok(n) : la fin du chapitre n compte (sans : toutes les fins mémorisées) */
function states(ok){const st={};let prev=true;   // prev : la tour précédente est ouverte et terminée
  for(let n=1;n<=TOURS;n++){const c=CH(n),open=!!c&&(prev||LB.libre())&&!(n===7&&septDue());
    st[n]=!open?'closed':c.soon?'soon':endSeen(n)&&(!ok||ok(n))?'done':'play';prev=st[n]==='done'}
  return st}
const doneOf=st=>Object.keys(st).map(Number).filter(n=>st[n]==='done');
function readLit(){const v=LB.store.get(LIT,null);if(v==null)return[];try{const a=JSON.parse(v);return Array.isArray(a)?a.filter(x=>Number.isInteger(x)):[]}catch(e){return[]}}
/* ---------- son (HUB_T.snd) : ambiance (musique et vent, bus musique), cloches, souffle et boutons (bus effets) ----------
   Les fichiers sont décodés par LB.audio ; un son demandé avant la fin du décodage attend au plus HUB_T.snd.wait s. */
const S=HUB_T.snd;
function soon(fn,t0){if(fn())return;const t=t0||performance.now();if(performance.now()-t<S.wait*1000)setTimeout(()=>soon(fn,t),80)}
/* nœuds propres au hub, recréés si LB.audio a recréé son contexte : sortie de l'ambiance (vers le bus musique) et un passe-bas par cloche */
let nodes=null;
function graph(){const ctx=LB.audio.ctx;if(!ctx||!LB.audio.mus)return null;if(nodes&&nodes.ctx===ctx)return nodes;
  try{const amb=ctx.createGain();amb.gain.value=0;amb.connect(LB.audio.mus);nodes={ctx,amb,lp:{}}}catch(e){nodes=null}return nodes}
function bellBus(n){const g=graph(),c=CH(n);if(!g||!c)return null;if(!g.lp[n])try{const f=g.ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=c.bell.lp;f.connect(LB.audio.sfx);g.lp[n]=f}catch(e){return null}return g.lp[n]}
const amb={on:false,src:[],
  start(){this.on=true;LB.audio.ensure();soon(()=>this.play())},
  play(){if(!this.on)return true;if(this.src.length)return true;const g=graph();if(!g||!LB.audio.has('musique')||!LB.audio.has('vent'))return false;
    const t=g.ctx.currentTime;g.amb.gain.cancelScheduledValues(t);g.amb.gain.setValueAtTime(0,t);g.amb.gain.linearRampToValueAtTime(1,t+S.fade);
    for(const [k,o] of [['musique',S.mus],['vent',S.wind]]){const s=LB.audio.play(k,{bus:RV.bus(k,g),vol:o.vol,loop:true,loopStart:o.loopStart,loopEnd:o.loopEnd});if(s)this.src.push(s)}
    return true},
  stop(){this.on=false;const g=nodes,src=this.src;this.src=[];if(!g||g.ctx!==LB.audio.ctx)return;
    try{const t=g.ctx.currentTime;g.amb.gain.cancelScheduledValues(t);g.amb.gain.setTargetAtTime(0,t,S.out);src.forEach(s=>s.stop(t+S.out*5))}catch(e){}}
};
function bell(n,delay,vol){const c=CH(n);if(!c)return;const t0=performance.now();
  soon(()=>{if(!LB.audio.has('cloche'))return false;const ctx=LB.audio.ctx,b=bellBus(n);if(!ctx||!b)return true;
    const late=(performance.now()-t0)/1000;LB.audio.play('cloche',{bus:b,vol:(vol||S.bell)*c.bell.vol,rate:c.bell.rate,when:ctx.currentTime+Math.max(0,(delay||0)-late)});return true})}
const tick=()=>{if(LB.audio.has('bouton'))LB.audio.play('bouton',{vol:S.btn})};
/* ---------- dessin (canvas #hcv) : le dessin lui-même est dans 09-hub-scene.js (HB.draw) ; ici la figure, les états, l'étincelle, le fil et la ronce ---------- */
const TAU=Math.PI*2,cv=$('hcv'),cx=cv.getContext('2d');
let W=0,H=0,D=1,geo=null,T=0,face=1;
const lightAt={},ringAt={};   // n -> instant (s, horloge de la page) : début du fondu d'une tour fêtée, de la cloche qui sonne
const rm=()=>LB.motion.reduced();
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
let stale=false;   // un calque (ou le canvas) a perdu ses pixels (mémoire graphique reprise par le navigateur) : tout est redessiné à l'image suivante
/* halo : un dégradé blanc dessiné une fois par couleur, posé en « screen » à l'échelle voulue */
const sprites={};LB.mem.onLost(()=>{stale=true;for(const k in sprites)delete sprites[k]});
function sprite(rgb){if(sprites[rgb])return sprites[rgb];const c=document.createElement('canvas'),z=128;c.width=c.height=z;const g=c.getContext('2d'),r=g.createRadialGradient(z/2,z/2,0,z/2,z/2,z/2);
  r.addColorStop(0,'rgba('+rgb+',1)');r.addColorStop(.35,'rgba('+rgb+',.4)');r.addColorStop(1,'rgba('+rgb+',0)');g.fillStyle=r;g.fillRect(0,0,z,z);return sprites[rgb]=c}
function glow(c,x,y,r,rgb,a){if(a<=0)return;c.save();c.globalCompositeOperation='screen';c.globalAlpha=Math.min(1,a);c.drawImage(sprite(rgb),x-r,y-r,2*r,2*r);c.restore()}
/* géométrie de la figure (HUB_T.fig) : tours {n, x, y (pied), s, depth, h, w}, centre, Veilleur */
function affiche(){const A=HUB_T.affiche,F=HUB_T.fig,u=Math.min(W/F.ref.l[0],H/F.ref.l[1]),L=Math.min(W,A.L*H),ox=(W-L)/2,cen={x:ox+L*A.cen.x,y:H*A.cen.y,u};
  const towers=A.ang.slice(0,HUB_T.towers).map((a,i)=>{const r=a*Math.PI/180,depth=(Math.sin(r)+1)/2,s=u*(A.s.lo+A.s.k*Math.pow(depth,A.s.p));return{n:i+1,x:cen.x+Math.cos(r)*L*A.rx,y:cen.y+Math.sin(r)*H*A.ry,s,depth,h:F.h*s,w:F.w*s}});
  const Z=HUB_T.sept,s7=H*Z.aff/Z.h;if(TOURS>6)towers.push({n:7,x:cen.x,y:cen.y,s:s7,depth:.5,h:H*Z.aff,w:Z.w*s7});
  return{aff:true,L,ox,towers,cen,ord:A.ord,hz:H*A.hz,mx:ox+L*A.lune.x,my:H*A.lune.y,mr:Math.min(H*A.lune.r,L*A.lune.max),vp:{x:ox+L*A.hero.x,y:H*A.hero.y,s:A.hero.s*u}}}
const estAffiche=()=>W/H>=HUB_T.affiche.minR&&H>HUB_T.lowH;
/* titre et bouton des hauts faits selon la composition : en affiche, le titre est seul en haut à gauche et le bouton rejoint la rangée du bas */
function placeTitre(low){const R=document.documentElement,b=$('featBtn'),f=$('tutoBtn'),a=HUB_T.affiche.titre,on=!!geo.aff;R.classList.toggle('affiche',on);
  R.style.setProperty('--titleFs',on?Math.round(Math.min(H*a.h,geo.L*a.w))+'px':low?HUB_T.title.low:HUB_T.title.fs);
  if(on){R.style.setProperty('--affX',Math.round(geo.ox+geo.L*a.x)+'px');R.style.setProperty('--affY',Math.round(H*a.y)+'px')}
  if(on)face=1;   // en affiche, toutes les tours sont à sa droite : il ne se retourne pas
  if(on!==(b.parentNode===f.parentNode))on?f.before(b):$('setBtn').after(b)}
function measure(){if(estAffiche())return affiche();const F=HUB_T.fig,tall=H>W,o=tall?'p':'l',u=Math.min(W/F.ref[o][0],H/F.ref[o][1]);
  const rx=Math.min(W*F.rx[o],F.rx.max*u)*(tall?F.rx.rxP:1),ry=H*F.ry,cen={x:W/2,y:H*F.cy[o],u};
  const towers=F.ang.slice(0,HUB_T.towers).map((a,i)=>{const r=a*Math.PI/180,depth=(Math.sin(r)+1)/2,s=F.sk[o]*u*(F.sk.lo+F.sk.k*depth)*(tall?F.sk.sP:1);
    return{n:i+1,x:cen.x+Math.cos(r)*rx,y:cen.y+Math.sin(r)*ry*F.ryK,s,depth,h:F.h*s,w:F.w*s}});
  const Z=HUB_T.sept,s7=Math.min(H*Z.tel,W*Z.droit)/Z.h;if(TOURS>6)towers.push({n:7,x:cen.x,y:cen.y,s:s7,depth:.5,h:Z.h*s7,w:Z.w*s7});
  return{ord:[[0,2,3],[1,1,4],[-1,6],[2,0,5]],towers,cen,hz:H*F.hz[o],vp:{x:W/2,y:H*F.vy[o],s:F.vs[o]*u}}}
/* lumière d'une tour (0 à 1) : terminée = allumée (fondu si elle vient d'être fêtée), à jouer = pulsation (fixe en mouvement réduit) */
function lightOf(n,st){const R=rm();if(st==='done')return R||lightAt[n]==null?1:Math.min(1,Math.max(0,(T-lightAt[n])/HUB_T.light.dur));
  if(st==='play')return R?.75:.55+.4*Math.sin(T*TAU/HUB_T.pulse);return 0}
/* ===== VFX du hub (décision docs/decisions/2026-12-18-hub-revu-vfx.md). Tout réglage dans VFX_T. Mouvement réduit : tout est fixe (pas d'étincelle, de fil, de vie, feu figé). =====
   Vocabulaire repris du hub en jeu : point + petit halo (comme le point VII), fil, cloche en ombre, carte Estampe. Seul le feu vient du C1. */
const VFX_T={
  el:{1:'fire',2:'eau',3:'ronce'},                                      // élément par tour ; IV givre, V cendre, VI ombre sont ajoutés plus bas (elements)
  fire:{base:.6,grow:.4,growIn:8,out:1.6,                              // intensité d'un élément : au repos, gain si rien n'est touché, durée (s) ; retombée à la victoire (s). Flammes, fumée, eau : 09-hub-scene.js
    embers:{n:12,life:2.6,rise:70,spread:26},glow:75,glowSel:105,foot:60},
  spark:{dur:1.1,first:3,every:5,count:4,lift:60,r:2.6,halo:22,tail:14,bell:.7},   // étincelle de la lanterne : point + halo ; count fois puis elle se tait (Veille : 3 min au calme) ; la dernière allume les braises de la tour jamais ouverte (09-hub-braises.js) ; cloche douce à chaque arrivée
  react:{dur:.5,duck:.45,swell:.35},
  card:{in:.22,out:.18},
  enter:{zoom:.9,fade:.4,spark:.7},
  wire:{dur:1.2,delay:1.8,r:2.2,halo:16}
};
const vfx={react:{},wire:{},wireDone:{},fAt:{},spark:null,idle:0,next:0,enter:null};
const vcl=v=>v<0?0:v>1?1:v,vsm=u=>{u=vcl(u);return u*u*(3-2*u)};
/* intensité du feu d'une tour : commence, gagne le toit si rien n'est touché, tombe à la victoire */
function vfxF(n,st){const F=VFX_T.fire;if(st==='play'){const g=vfx.next?vsm((T-vfx.idle-VFX_T.spark.first)/F.growIn):0;return vfx.fAt[n]=F.base+F.grow*g}
  if(st==='done'&&lightAt[n]!=null)return(vfx.fAt[n]||F.base)*(T<lightAt[n]?1:1-vsm((T-lightAt[n])/F.out));return 0}
const vfxWireK=n=>vfx.wire[n]==null?null:(T-vfx.wire[n])/VFX_T.wire.dur;
function vfxHold(n){const k=vfxWireK(n);return k!=null&&k<1}
function vfxLantern(){const vp=geo.vp;/* « Porter » : la lumière part de la tour, où pend sa lanterne */if(FIN7.v==='porter'&&geo.towers[6]){const t=geo.towers[6];return{x:t.x,y:t.y-268*t.s}}return{x:vp.x+HB.cote()*60*vp.s,y:vp.y-140*vp.s}}
/* point + halo, le signe du hub (point VII) */
const vfxDot=(c,x,y,r,halo,rgb,a)=>LB.fx.point(c,glow,x,y,r,halo,rgb,a);
function vfxSpark(c){const sp=vfx.spark;if(!sp)return;const K=VFX_T.spark,u=(T-sp.at)/sp.dur,t=geo.towers[sp.n-1];
  if(u>=1){vfx.spark=null;vfx.react[sp.n]=T;ringAt[sp.n]=T;if(!sp.quiet){bell(sp.n,0,K.bell);BRAISES.start(sp)}return}
  const A=vfxLantern(),B={x:t.x,y:t.y-BAIE(sp.n)*t.s},Cx=(A.x+B.x)/2,Cy=Math.min(A.y,B.y)-K.lift*geo.cen.u,e=vsm(u),rgb=FIN7.v?'226,236,255':rgbOf(LB.BRAND.lantern),U=geo.cen.u,fade=Math.min(1,u*8);
  LB.fx.etincelle(cx,glow,A,B,Cx,Cy,e,K,U,rgb,fade)}
function vfxWire(c){for(const k0 in vfx.wire){const n=+k0,k=vfxWireK(n);if(k==null||k<=0)continue;
    if(k>=1){if(!vfx.wireDone[n]){vfx.wireDone[n]=1;if(shown[n+1]==='play')chime(n+1,0)}continue}
    const ta=geo.towers[n-1],tb=geo.towers[n%HUB_T.towers],[ax,ay,bx,by]=HB.bouts(ta,tb,ta.x,tb.x),a={x:ax,y:ay},b={x:bx,y:by},u=geo.cen.u,mx=(a.x+b.x)/2,my=(a.y+b.y)/2+16*u,col=LB.CH_COL[n],e=vsm(k);
    c.strokeStyle='rgba('+rgbOf(col)+',.55)';c.lineWidth=1.8;c.beginPath();let px=a.x,py=a.y;
    for(let i=0;i<=24;i++){const v=i/24*e,q=1-v;px=q*q*a.x+2*q*v*mx+v*v*b.x;py=q*q*a.y+2*q*v*my+v*v*b.y;i?c.lineTo(px,py):c.moveTo(px,py)}c.stroke();
    vfxDot(c,px,py,VFX_T.wire.r*u,VFX_T.wire.halo*u,rgbOf(col),1)}}
/* ===== Élément de la tour III, la ronce (décision docs/decisions/2026-12-18-hub-revu-vfx.md ; planche docs/planches/hub-elements.html, tour IV givre : planche seule, en jeu avec le C4).
   Même grammaire que le feu et l'eau (09-hub-scene.js) : un plan derrière la silhouette, un dans la baie, un devant ; elle enfle si rien n'est touché, répond au doigt, retombe à la victoire. ===== */
const EL_T={
  ronce:{c:['#121a0e','#33471f','#6f8a35','#cfe07a'],rgb:'185,207,90',turns:.082,w:[6,2.2],thorn:4.2,every:4,leaves:7,reach:[-150,-176]}
};
function spire(n){const h=(n%3)*5,p=new Path2D();p.moveTo(-27,8);p.lineTo(-26,-4);p.lineTo(-21,-7);p.lineTo(-15,-80);p.lineTo(-22,-86);p.lineTo(-22,-92);p.lineTo(-15,-93);p.lineTo(-15,-122);p.lineTo(-20,-125);p.lineTo(-20,-128);
  p.quadraticCurveTo(-6,-141,-1.5,-170-h);p.lineTo(0,-178-h);p.lineTo(1.5,-170-h);p.quadraticCurveTo(6,-141,20,-128);
  p.lineTo(20,-125);p.lineTo(15,-122);p.lineTo(15,-93);p.lineTo(22,-92);p.lineTo(22,-86);p.lineTo(15,-80);p.lineTo(21,-7);p.lineTo(26,-4);p.lineTo(27,8);p.closePath();return p}
const elHw=(y,h)=>y>-7?26:y>-80?21+(y+7)/73*6:y>-93?22:y>-122?15:y>-128?20:20*Math.pow(Math.max(0,1-(-128-y)/(50+h)),1.5);
const elBump=n=>{const re=vfx.react[n]==null?null:T-vfx.react[n];return re==null||re<0?0:Math.max(0,1-re/VFX_T.react.dur)};
function elGlow(t,rgb,f,a0){const F=VFX_T.fire,sel=card===t.n,k=vcl(f/F.base),b=elBump(t.n);glow(cx,t.x,t.y-108*t.s,(sel?F.glowSel:F.glow)*t.s*(1+VFX_T.react.swell*b),rgb,(sel?.85:.6)*k*a0);glow(cx,t.x,t.y,F.foot*t.s,rgb,.2*k*a0)}
const elOut=p=>{const o=new Path2D();o.rect(-90,-330,180,400);o.addPath(p);return o};
/* ---------- III · la ronce : deux tiges épineuses montent en hélice autour du fût (derrière puis devant), entrent dans la baie, gagnent le toit ---------- */
function elRonce(c,t,f,B_){const E=EL_T.ronce,C=E.c,{x,y,s,n}=t,p=spire(n),h=(n%3)*5,b=elBump(n),k=vcl(f/VFX_T.fire.base),big=vcl((f-.6)/.4);
  const top=8+(E.reach[0]-8)*vcl(k)+(E.reach[1]-E.reach[0])*big,sq=1-.035*Math.sin(T*1.4)+.14*b;
  c.save();c.translate(x,y);c.scale(s,s);
  const vine=i=>{const fr=new Path2D(),bk=new Path2D(),th=[];let pf=0,pb=0,j=0;for(let yy=8;yy>=top;yy-=2.5,j++){const u=(8-yy)/(8-top),a=i*Math.PI+(8-yy)*E.turns+Math.sin(T*.8+yy*.05)*.07*(.3+u),X=(elHw(yy,h)+3.2)*sq,xx=Math.sin(a)*X,front=Math.cos(a)>-.12;
      if(front){pf?fr.lineTo(xx,yy):fr.moveTo(xx,yy);pf=1;pb=0;if(j%E.every===2)th.push([xx,yy,Math.sin(a)>=0?1:-1,1-u])}else{pb?bk.lineTo(xx,yy):bk.moveTo(xx,yy);pb=1;pf=0}}return{fr,bk,th}};
  const V=[vine(0),vine(1)],st=(pa,col,w,ox,oy)=>{c.save();c.translate(ox||0,oy||0);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(pa);c.restore()};
  /* derrière : les tiges qui passent dans le dos de la tour débordent de la silhouette */
  c.save();c.clip(elOut(p),'evenodd');V.forEach(v=>{st(v.bk,C[0],E.w[0]*1.05);st(v.bk,C[1],E.w[0]*.5,-.5,-.5)});c.restore();
  /* la pierre verdit, la baie garde la lueur du chapitre */
  c.save();c.clip(p);c.fillStyle='rgba(111,138,53,'+(.16*k)+')';c.fillRect(-30,top-6,60,20-top);c.restore();
  c.save();c.clip(B_.porte);c.fillStyle='#1a2410';c.fill(B_.porte);c.globalAlpha=.5*k*(.75+.25*Math.sin(T*1.8));c.fillStyle='#b9cf5a';c.fill(B_.porte);c.globalAlpha=1;
  if(top<-100){const g=vcl((-100-top)/20);st(new Path2D('M-10 -97Q-2 -104 2 -112Q5 -118 '+(1+3*Math.sin(T*.9))+' '+(-112-8*g)),C[0],3.4);st(new Path2D('M10 -99Q4 -103 0 -100'),C[0],2.8)}c.restore();
  
  B_.cloche();
  /* devant : tige sombre, corps, liseré clair côté lune, épines */
  const side=x<W/2?1:-1;V.forEach(v=>{st(v.fr,C[0],E.w[0]);st(v.fr,C[1],E.w[0]*.62,side*.5,-.4);st(v.fr,C[2],E.w[0]*.2,side*1.5,-1.1);
    v.th.forEach(([tx,ty,sd,u])=>{const z=E.thorn*(.6+.4*u);c.fillStyle=C[1];c.beginPath();c.moveTo(tx,ty-z*.45);c.lineTo(tx+sd*z*1.5,ty-z*1.1);c.lineTo(tx,ty+z*.45);c.closePath();c.fill();c.fillStyle=C[3];c.beginPath();c.moveTo(tx+sd*z*.7,ty-z*.72);c.lineTo(tx+sd*z*1.5,ty-z*1.1);c.lineTo(tx+sd*z*.8,ty-z*.35);c.closePath();c.fill()})});
  /* racines au pied, feuilles qui tombent */
  [[-24,6,-34,-6,-40,4],[22,5,34,-8,42,2],[-8,7,-16,14,-28,12]].forEach(q=>{const d=new Path2D('M'+q[0]+' '+q[1]+'Q'+q[2]+' '+q[3]+' '+q[4]+' '+q[5]);c.globalAlpha=k;st(d,C[0],4.2);st(d,C[1],2,0,-.6)});c.globalAlpha=1;
  {const r=rnd(61);for(let i=0;i<E.leaves;i++){const v=((T/4.2+r())%1),xx=(r()-.5)*56+Math.sin(T*1.2+i*2)*5,yy=top+10+v*(-top)*.9,z=2.6/Math.max(.6,s)*.8;c.globalAlpha=Math.sin(v*Math.PI)*k;c.fillStyle=i%2?C[3]:C[2];c.save();c.translate(xx,yy);c.rotate(T*1.5+i);c.beginPath();c.moveTo(-z,0);c.lineTo(0,-z*.5);c.lineTo(z,0);c.lineTo(0,z*.5);c.closePath();c.fill();c.restore()}}
  c.restore();c.globalAlpha=1;elGlow(t,E.rgb,f,.6)}
/* vue : avancée vers la tour pendant la seconde d'« Entrer » */
/* ===== Éléments des tours IV à VII, dans le Hub (planche validée). Même grammaire que le feu, l'eau et la ronce (site/src/js/09-hub-scene.js, 10-hub.js) :
   un plan derrière la silhouette, un dans la baie, un devant ; il enfle si rien n'est touché, répond au doigt, retombe à la victoire. Repère : pied en 0, galerie vers -90, baie de -122 à -95.
   IV givre : le dessin validé le 18 déc. (docs/planches/src-hub-elements/el.js), posé dans la baie et sur la cloche du Hub d'aujourd'hui (B_). V cendre, VI ombre : éléments choisis par Kevin le 18 déc. La tour VII n'a pas d'élément (révélation à part). ===== */
VFX_T.el[4]='givre';VFX_T.el[5]='cendre';VFX_T.el[6]='ombre';
Object.assign(EL_T,{givre:{c:['#2f5f8c','#7fbde6','#c9ecff','#ffffff'],rgb:'159,210,240',
    back:[[-14,-122,-2.0,42,8,0],[15,-122,-1.15,46,8.5,0],[-19,-108,-2.65,26,6,.3],[20,-106,-.5,28,6,.2],[-5,-142,-1.78,30,5.5,.65],[8,-144,-1.38,32,5.5,.8]],
    front:[[-19,-92,-1.95,11,3.4,.15],[19,-92,-1.2,13,3.6,.05],[19,-128,-1.1,10,3,.5],[-19,-128,-2.05,9,3,.6]],
    ice:[[-20,-86,17,3.4,0],[-12,-86,9,2.4,.25],[-4,-86,12,2.6,.4],[5,-86,8,2.2,.3],[13,-86,14,3,.1],[20,-86,20,3.6,0],[-18,-125,12,2.8,.2],[-9,-125,7,2,.55],[10,-125,9,2.2,.45],[18,-125,14,3,.1]],
    snow:12,glint:5,breath:{n:4,life:6,fall:96,r:[3,7]}},
  cendre:{c:['#2b2e35','#6b7079','#9aa0a8','#cfd4d8'],rgb:'201,206,211',filets:9,grains:90,flocons:26,panache:4},
  ombre:{c:['#05030d','#150b2b','#2f1a5c','#b88cff'],rgb:'150,96,240',monte:8,coule:8,bribes:14}});
/* ---------- IV · le givre : la tour gèle. Cristaux derrière le toit, stalactites sous la galerie et l'égout, cloche prise dans la glace, souffle froid qui descend ---------- */
function elGivre(c,t,f,B_){const E=EL_T.givre,C=E.c,{x,y,s,n}=t,p=spire(n),h=(n%3)*5,b=elBump(n),k=vcl(f/VFX_T.fire.base),big=vcl((f-.6)/.4),side=x<W/2?1:-1;
  const shard=([sx,sy,a,len,w,th],i)=>{const g=vcl((f-th)/.25)*(1-.25*b);if(g<=0)return;const L=len*g*(1+.02*Math.sin(T*1.3+i)),ux=Math.cos(a),uy=Math.sin(a),nx=-uy,ny=ux,tx=sx+ux*L,ty=sy+uy*L,mx=sx+ux*L*.3,my=sy+uy*L*.3;
    c.fillStyle=C[0];c.beginPath();c.moveTo(sx-nx*w*.5,sy-ny*w*.5);c.lineTo(mx-nx*w*.62,my-ny*w*.62);c.lineTo(tx,ty);c.lineTo(mx+nx*w*.62,my+ny*w*.62);c.lineTo(sx+nx*w*.5,sy+ny*w*.5);c.closePath();c.fill();
    c.fillStyle=C[1];c.beginPath();c.moveTo(sx,sy);c.lineTo(mx+side*nx*w*.62*Math.sign(nx*side||1),my+side*ny*w*.62*Math.sign(nx*side||1));c.lineTo(tx,ty);c.closePath();c.fill();
    c.fillStyle=C[2];c.beginPath();c.moveTo(sx+ux*L*.12,sy+uy*L*.12);c.lineTo(mx+nx*w*.16,my+ny*w*.16);c.lineTo(tx,ty);c.lineTo(mx-nx*w*.1,my-ny*w*.1);c.closePath();c.fill()};
  c.save();c.translate(x,y);c.scale(s,s);
  c.save();c.clip(elOut(p),'evenodd');E.back.forEach(shard);c.restore();
  /* la pierre givre du haut vers le bas, bord en dents ; liseré de glace */
  const yF=-96+(84*vcl(k*.75+big*.4));c.save();c.clip(p);c.fillStyle='rgba(201,236,255,'+(.2*k)+')';c.beginPath();c.moveTo(-30,-190);c.lineTo(30,-190);c.lineTo(30,yF);for(let i=0;i<=12;i++){const xx=30-i*5;c.lineTo(xx,yF+(i%2?7:0)+Math.sin(i*2.3)*3)}c.closePath();c.fill();
  c.fillStyle='rgba(127,189,230,'+(.16*k)+')';c.fillRect(-30,-190,60,62);c.restore();
  c.save();c.beginPath();c.rect(-40,-190,80,yF+196);c.clip();c.strokeStyle='rgba(225,244,255,'+(.6*k)+')';c.lineWidth=1.1;c.stroke(p);c.restore();
  /* baie : cloche prise dans la glace, elle ne sonne plus (elle tremble au doigt) */
  c.save();c.clip(B_.porte);c.fillStyle='#16324c';c.fill(B_.porte);c.globalAlpha=.5*k;c.fillStyle=C[1];c.fill(B_.porte);c.globalAlpha=1;c.restore();
  B_.cloche();
  /* stalactites */
  E.ice.forEach(([ix,iy,len,w,th],i)=>{const g=vcl((f-th)/.25);if(g<=0)return;const L=len*g*(1+.5*big)-b*2;c.fillStyle=C[0];c.beginPath();c.moveTo(ix-w,iy);c.lineTo(ix+w,iy);c.lineTo(ix+.3,iy+L);c.closePath();c.fill();
    c.fillStyle=C[2];c.beginPath();c.moveTo(ix-side*w,iy);c.lineTo(ix-side*w*.1,iy);c.lineTo(ix+.3,iy+L);c.closePath();c.fill();
    const d=((T*.35+i*.37)%1);if(d<.25&&g>=1){c.fillStyle=C[3];c.globalAlpha=1-d*4;c.fillRect(ix-.2,iy+L+d*60,1.4,2.4);c.globalAlpha=1}});
  E.front.forEach(shard);
  /* souffle froid qui descend de la baie et s'étale au pied */
  {const B=E.breath;for(let i=0;i<B.n;i++){const v=((T/B.life+i/B.n)%1),r=B.r[0]+v*(B.r[1]-B.r[0]),sx=-side*(4+Math.pow(v,1.6)*30)+Math.sin(T*.6+i*2)*3*v,sy=-98+v*B.fall,a=Math.min(1,v*5)*(1-v)*k;c.globalAlpha=.2*a;c.fillStyle="#cfe8f8";c.beginPath();c.ellipse(sx,sy,r*1.3,r*.8,0,0,TAU);c.fill()}c.globalAlpha=1}
  /* neige fine, éclats de lumière sur les pointes */
  {const r=rnd(83);for(let i=0;i<E.snow;i++){const v=((T/6+r())%1),xx=(r()-.5)*90+Math.sin(T*.9+i)*5,yy=-190+v*200;c.globalAlpha=Math.sin(v*Math.PI)*.8*k;c.fillStyle=C[3];c.fillRect(xx,yy,1.8/Math.max(.6,s),1.8/Math.max(.6,s))}c.globalAlpha=1}
  for(let i=0;i<E.glint;i++){const q=E.back[i],g=vcl((f-q[5])/.25);if(g<1)continue;const tw=Math.max(0,Math.sin(T*1.7+i*2.4)),z=5*tw*tw,gx=q[0]+Math.cos(q[2])*q[3],gy=q[1]+Math.sin(q[2])*q[3];if(z<.6)continue;
    c.fillStyle=C[3];c.beginPath();c.moveTo(gx,gy-z);c.lineTo(gx+z*.22,gy-z*.22);c.lineTo(gx+z,gy);c.lineTo(gx+z*.22,gy+z*.22);c.lineTo(gx,gy+z);c.lineTo(gx-z*.22,gy+z*.22);c.lineTo(gx-z,gy);c.lineTo(gx-z*.22,gy-z*.22);c.closePath();c.fill()}
  c.restore();c.globalAlpha=1;elGlow(t,E.rgb,f,.75)}

/* ---------- V · la cendre : la baie dégorge. Un panache gris derrière le toit, la cendre passe la galerie et coule le long du fût, elle s'amasse sur chaque rebord ---------- */
function elCendre(c,t,f,B_){const E=EL_T.cendre,C=E.c,{x,y,s,n}=t,p=spire(n),b=elBump(n),k=vcl(f/VFX_T.fire.base),big=vcl((f-.6)/.4),m=x<W/2?1:-1;
  c.save();c.translate(x,y);c.scale(s,s);
  /* derrière : le panache monte de la baie et part au vent */
  c.save();c.clip(elOut(p),'evenodd');{const R=[];for(let i=0;i<E.panache;i++){const o=i-(E.panache-1)/2;R.push([i,u=>[-m*(3+58*Math.pow(u,1.5))+o*(5+9*u)+Math.sin(u*6.5-T*.9+i*2)*7*u,-104-(96+24*big)*(1-.1*Math.abs(o))*u],u=>(5+13*Math.pow(u,.8))*(1+.25*big+.2*b)*k,1])}elVoiles(c,R,['#4a4f58','#6d737d','#949aa3','#d3d8dc'],.8,m,-128,-204-22*big,.42)}
  c.globalAlpha=1;c.restore();
  /* la pierre pâlit */
  c.save();c.clip(p);c.fillStyle='rgba(196,202,208,'+(.2*k)+')';c.fillRect(-30,-190,60,200);c.restore();
  /* baie : pleine à mi-hauteur, la cloche au-dessus */
  c.save();c.clip(B_.porte);c.fillStyle='#1b1e24';c.fill(B_.porte);c.globalAlpha=.4*k*(.8+.2*Math.sin(T*1.3));c.fillStyle='#c9ced3';c.fill(B_.porte);c.globalAlpha=1;const lv=-97-9*k-4*big;c.fillStyle=C[1];c.beginPath();c.moveTo(-10,-94);c.lineTo(-10,lv+2);c.quadraticCurveTo(-2,lv-3,10,lv+3);c.lineTo(10,-94);c.fill();c.strokeStyle=C[3];c.lineWidth=1.3;c.beginPath();c.moveTo(-10,lv+2);c.quadraticCurveTo(-2,lv-3,10,lv+3);c.stroke();c.restore();
  B_.cloche();
  /* devant : filets de cendre, serrés en haut, ils s'effilochent en bas */
  const xf=(i,v)=>{const a=(i/(E.filets-1)-.5)*2.5;return Math.sin(a)*(v<.1?lp_(14,24,v*10):24+3*v*v)+Math.sin(T*.9+i*2+v*5)*1.3*v},yf=v=>v<.1?lp_(-95,-90,v*10):-90+94*Math.pow((v-.1)/.9,1.25);
  for(let i=0;i<E.filets;i++){const w0=[4,6.4,4.6,7.4,8.4,6,7,4.8,3.8][i]*(.75+.35*big)*k,len=(.5+.5*((i*5)%7)/6)*(.9+.1*Math.sin(T*.7+i)),N=12,yb=yf(len);for(const [q,z,al,ox] of [[C[1],1,.85,0],[C[2],.62,.9,.8*m],[C[3],.24,.95,1.5*m]]){const g=c.createLinearGradient(0,-94,0,yb);g.addColorStop(0,q);g.addColorStop(.35,q);g.addColorStop(1,'rgba(150,156,164,0)');c.globalAlpha=al*k;c.fillStyle=g;c.beginPath();const bord=(v,sg)=>c.lineTo(xf(i,v)+ox+sg*w0*z*.5*(.8+.5*v/len)*(1+.22*Math.sin(v*17-T*4+i*2+sg)),yf(v));for(let j=0;j<=N;j++)bord(j/N*len,-1);for(let j=N;j>=0;j--)bord(j/N*len,1);c.fill()}}
  /* les grains quittent les filets */
  {const r=rnd(37);for(let i=0;i<E.grains;i++){const q=Math.floor(r()*E.filets),v=(T*(.16+.1*r())+r())%1,z=(.6+r()*.8)/Math.max(.6,s);c.globalAlpha=(1-v*.6)*k;c.fillStyle=i%3?C[3]:C[2];c.fillRect(xf(q,v)+(r()-.5)*7*v,yf(v),z,z*1.3)}}
  /* amas : galerie, égout, ressaut de l'embase (jamais au-delà : rien ne pend dans le vide) ; dessus clair, flanc à l'ombre */
  for(const [X,Y,w,h] of [[-14,-92,9,3.4],[13,-92,10,4],[-11,-127.6,9.5,2.6],[10,-127.6,10.5,3.2],[-15.5,-5.4,10,4.2],[14,-5.4,12,5.4]]){const H=h*k*(1+.45*big+.15*b),tas=(u,v,dx)=>{const P_=X+dx*w;c.beginPath();c.moveTo(P_-w*u,Y+.6);c.bezierCurveTo(P_-w*u*.6,Y-H*v*.2,P_-w*u*.45,Y-H*v,P_,Y-H*v);c.bezierCurveTo(P_+w*u*.45,Y-H*v,P_+w*u*.6,Y-H*v*.2,P_+w*u,Y+.6);c.fill()};c.globalAlpha=1;c.fillStyle=C[1];tas(1,1,0);c.save();c.beginPath();c.rect(X-w*1.1,Y-20,w*2.2,20.6);c.clip();c.fillStyle=C[2];tas(.8,.98,.12*m);c.fillStyle=C[3];tas(.42,.95,.2*m);c.restore()}
  /* flocons au vent */
  {const r=rnd(71);for(let i=0;i<E.flocons;i++){const v=(T/6.5+r())%1,xx=-m*((r()-.35)*92+v*26)+Math.sin(T*.8+i*1.7)*6,yy=-188+v*196,z=(1.3+r()*1.2)/Math.max(.6,s);c.globalAlpha=Math.sin(v*Math.PI)*.9*k;c.fillStyle=i%3?C[3]:C[2];c.save();c.translate(xx,yy);c.rotate(T+i);c.fillRect(-z*.7,-z*.4,z*1.4,z*.8);c.restore()}}
  c.restore();c.globalAlpha=1;elGlow(t,E.rgb,f,.7)}
const lp_=(a,b,u)=>a+(b-a)*u;
/* fumée peinte : des voiles qui s'étirent dans le sens du courant, s'élargissent, se croisent et s'effacent ; leurs bords roulent en volutes que le courant emporte. Jamais de boule, jamais de bout pointu.
   R : [n, chemin(u) -> [x, y], largeur(u), force] ; C : du cœur sombre au liseré ; m côté de la lune ; [y0, y1] : la fumée s'efface de y0 à y1 ; vit : vitesse du courant */
function elVoiles(c,R,C,a,m,y0,y1,vit,pli=1){const N=30,trace=G=>{const n=G.length;c.beginPath();c.moveTo((G[n-1][0]+G[0][0])/2,(G[n-1][1]+G[0][1])/2);for(let j=0;j<n;j++){const g=G[j],h=G[(j+1)%n];c.quadraticCurveTo(g[0],g[1],(g[0]+h[0])/2,(g[1]+h[1])/2)}c.fill()},voile=q=>{const g=c.createLinearGradient(0,y0,0,y1),n=parseInt(q.slice(1),16),z=(n>>16)+','+(n>>8&255)+','+(n&255);g.addColorStop(0,'rgba('+z+',1)');g.addColorStop(.45,'rgba('+z+',.62)');g.addColorStop(1,'rgba('+z+',0)');return g},V=C.map(voile);
  for(const [i,ch,la,fo] of R){const P=[];for(let j=0;j<=N;j++){const u=j/N,[X,Y]=ch(u),[X2,Y2]=ch(u+.01),d=Math.hypot(X2-X,Y2-Y)||1;P.push([X,Y,-(Y2-Y)/d,(X2-X)/d,la(u),u])}
    /* un bord : des rouleaux qui montent avec le courant, bossus d'un côté, creusés de l'autre */
    const roul=(u,sg)=>{const q=u*(3.1+.5*(i%3))-T*vit+i*.37+(sg>0?.45:0),v=q-Math.floor(q);return Math.pow(Math.sin(Math.PI*Math.pow(v,1.7)),1)*.5+.18*Math.sin(u*23-T*vit*5+i)},
      bande=(q,al,o,e,k)=>{c.globalAlpha=al*a*fo;c.fillStyle=q;const pt=(p,sg)=>{const w=p[4]*(o+sg*e*(.72+k*roul(p[5],sg)));return[p[0]+p[2]*w,p[1]+p[3]*w]};trace([...P.map(p=>pt(p,-1)),...P.map(p=>pt(p,1)).reverse()])};
    bande(V[2],.34,.05*m,1.18,1.1);bande(V[1],.72,0,.95,1);bande(V[0],.7,-.14*m,.62,.8);
    /* plis : filets clairs couchés dans le courant */
    for(const [o,e,al,q] of [[.62*m,.055,.5,3],[.2*m,.06,.6,2],[-.5*m,.07,.6,2]]){c.globalAlpha=al*a*fo*pli;c.fillStyle=V[q];const pt=(p,sg)=>{const w=p[4]*(o*(1+.55*roul(p[5],1))+.22*Math.sin(p[5]*9-T*vit*4+i*2+o*3)+sg*e*Math.sin(Math.PI*Math.min(1,p[5]*1.05)));return[p[0]+p[2]*w,p[1]+p[3]*w]};trace([...P.map(p=>pt(p,-1)),...P.map(p=>pt(p,1)).reverse()])}}
  c.globalAlpha=1}
/* ---------- VI · l'ombre : une fumée noire ourlée de violet sort de la baie ; elle monte derrière le toit, roule par-dessus la galerie et se défait le long du fût ---------- */
function elOmbre(c,t,f,B_){const E=EL_T.ombre,C=E.c,{x,y,s,n}=t,p=spire(n),h=(n%3)*5,b=elBump(n),k=vcl(f/VFX_T.fire.base),big=vcl((f-.6)/.4),m=x<W/2?1:-1;
  c.save();c.translate(x,y);c.scale(s,s);
  /* la fumée passe derrière la hampe aussi : sans elle, le fanion flotte */const y0=-178-h,mat=new Path2D(`M-2.9 ${y0+8}L-1.45 ${y0+.6}L-.7 ${y0-3}V${y0-17}H.7V${y0-3}L1.45 ${y0+.6}L2.9 ${y0+8}Z`);
  c.save();c.clip(elOut(p),'evenodd');c.clip(elOut(mat),'evenodd');glow(c,0,-128,64,E.rgb,.45*k);
  {const R=[];for(let i=0;i<E.monte;i++){const sd=i%2?1:-1,r=(i>>1)/((E.monte>>1)-1);R.push([i,u=>[sd*(8+(18+7*r)*Math.sin(Math.PI*Math.min(1,.05+u*.95))-13*u*u*(1-r))*(1+.15*b)-m*24*u*u+Math.sin(u*6-T*.85+i*1.7)*6*u,-92-(112+28*big)*(1-.16*r)*u],u=>(2+13*Math.pow(u,.6))*(1+.25*big+.12*b)*k,1])}elVoiles(c,R,C,.92,m,-146,-212-24*big,.4)}
  c.globalAlpha=1;c.restore();
  /* la pierre s'éteint du haut vers le bas */
  c.save();c.clip(p);const g=c.createLinearGradient(0,-180,0,6);g.addColorStop(0,'rgba(8,4,20,'+(.55*k)+')');g.addColorStop(.6,'rgba(10,5,26,'+(.36*k)+')');g.addColorStop(1,'rgba(10,5,26,0)');c.fillStyle=g;c.fillRect(-30,-190,60,200);c.restore();
  c.save();c.clip(B_.porte);c.fillStyle='#0a0418';c.fill(B_.porte);c.globalAlpha=(.5+.25*Math.sin(T*1.5)*Math.sin(T*.7))*k;c.fillStyle='#8a4dff';c.fill(B_.porte);c.globalAlpha=1;c.restore();B_.cloche();
  /* devant : elle roule hors de la baie, passe la galerie, descend et s'efface */
  {const R=[];for(let i=0;i<E.coule;i++){const q=i/(E.coule-1)*2-1,z=(i*.618+.3)%1;R.push([i,u=>[q*(u<.16?lp_(5,21,u/.16):21+13*Math.pow(u,1.3))+Math.sin(u*6-T*.8+i*1.9)*6*u,u<.16?lp_(-99,-91,Math.pow(u/.16,1.6)):-91+(u-.16)/.84*(70+8*z+26*big)],u=>(3+9*Math.pow(u,.7))*(1+.2*big+.15*b)*k,1])}elVoiles(c,R,C,.8,m,-88,-24+20*big,.36,.42)}
  {const r=rnd(53);for(let i=0;i<E.bribes;i++){const v=(T/3.6+r())%1,xx=(r()-.5)*74+Math.sin(T*1.1+i*2)*6,yy=-60-v*(110+20*big),z=(1.4+r()*1.6)*(1-v*.5)/Math.max(.6,s);c.globalAlpha=Math.sin(v*Math.PI)*k;c.fillStyle=i%3?C[3]:C[2];c.save();c.translate(xx,yy);c.rotate(T*1.2+i);c.beginPath();c.moveTo(-z,0);c.lineTo(0,-z*.6);c.lineTo(z,0);c.lineTo(0,z*.6);c.fill();c.restore()}}
  c.restore();c.globalAlpha=1;elGlow(t,E.rgb,f,.8)}
const EL_FN={givre:elGivre,cendre:elCendre,ombre:elOmbre};
function vfxBase(){const E=vfx.enter;if(!E){cx.setTransform(1,0,0,1,0,0);return}
  const t=geo.towers[E.n-1],z=1+VFX_T.enter.zoom*vsm((T-E.at)/S.leave),bx=t.x*D,by=(t.y-BAIE(E.n)*t.s)*D;cx.setTransform(z,0,0,z,bx-bx*z,by-by*z)}
/* sans geste : l'étincelle part de la lanterne vers la tour qui souffre */
function vfxIdle(){if(RV.on||FIN7.v==='porter'||rm()||vfx.spark||leaving||card||setOpen||tutoOpen||featOpen||finOpen||!$('gate').hidden)return;
  const n=Object.keys(VFX_T.el).map(Number).find(n=>shown[n]==='play');if(!n)return;const K=VFX_T.spark;if(!vfx.idle)vfx.idle=T;{const t=geo.towers[n-1];face=t.x<geo.vp.x?-1:1}
  if(vfx.next>=K.count)return;const due=vfx.idle+K.first+vfx.next*K.every;if(T>=due){vfx.next++;vfx.spark={n,at:T,dur:K.dur,quiet:false}}}
function vfxTop(){if(!geo)return;vfxIdle();vfxSpark(cx);BRAISES.draw(cx);
  const E=vfx.enter;let a=RV.ombre();if(E)a=Math.max(a,vcl(((T-E.at)/S.leave-(1-VFX_T.enter.fade))/VFX_T.enter.fade));
  if(a>0){cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=a;cx.fillStyle='#05060b';cx.fillRect(0,0,cv.width,cv.height);cx.globalAlpha=1}}
/* panneaux et carte qui glissent (LB.fx.glide, lot 3 VFX) : l'entrée de la carte reste celle du lot 1 */
['hset','htuto','hfeat'].forEach(id=>LB.fx.glide($(id)));LB.fx.glide($('hcard'),{noIn:true});
const vfxPoke=()=>{vfx.idle=performance.now()/1000;vfx.next=0};
addEventListener('pointerdown',vfxPoke,true);addEventListener('keydown',vfxPoke,true);
function vfxCardIn(hc,n){hc.classList.remove('vfx-in','vfx-out');if(rm())return;vfx.react[n]=performance.now()/1000;void hc.offsetWidth;hc.classList.add('vfx-in')}
function vfxFresh(n,at){if(rm()||n>HUB_T.towers)return;vfx.wire[n]=at+VFX_T.wire.delay;delete vfx.wireDone[n]}
function vfxEnter(n){if(rm())return;const now=performance.now()/1000;vfx.enter={n,at:now};vfx.spark={n,at:now,dur:S.leave*VFX_T.enter.spark,quiet:true};
  $('hcard').classList.remove('vfx-in');$('hcard').classList.add('vfx-out');$('hub').classList.add('vfx-leave')}

/* boucle : la prochaine image est toujours demandée d'abord, et un dessin qui échoue (calque vide, exception) ne l'arrête jamais */
let drawnAt=0,wdAt=0,sousVoile=0;   // dernier instant (performance.now) d'une image dessinée en entier
function frame(now){const dt=Math.min(.1,Math.max(0,now/1000-T));T=now/1000;try{RV.pas(dt)}catch(e){LB.journal.note(e)}if(now-wdAt>1000){wdAt=now;try{watchdog()}catch(e){LB.journal.note(e)}}if(stale){stale=false;geo=null;try{layout()}catch(e){LB.journal.note(e)}}if(!geo||ENTRAINE.ouvert()||carteVue&&!carteVue.part()||tutoOpen&&++sousVoile%HUB_T.voile)return;try{if(!$('gate').hidden&&!backN&&HB.prechauffe())return;if($('gate').hidden&&!amorce)amorcePose();HB.draw()}catch(e){LB.journal.note(e)}}
/* ---------- figure : un bouton transparent par tour, posé sur son dessin (layout) ---------- */
const tw={};let shown={},card=0,leaving=false,feast=0;
function build(){const fig=$('fig'),core=$('core');
  for(let n=1;n<=TOURS;n++){const b=document.createElement('button');b.type='button';b.className='tw';b.dataset.n=n;
    const col=LB.CH_COL[n];if(col){b.style.setProperty('--c',col);b.style.setProperty('--cr',rgbOf(col))}
    b.addEventListener('click',e=>{e.stopPropagation();open(n)});fig.insertBefore(b,core);tw[n]=b}}
/* applique un état aux tours (st : n -> état) ; le plan des tours est redessiné s'il a changé */
function apply(st){shown=st;FIN7.lit();finTextes();
  for(let n=1;n<=TOURS;n++){const b=tw[n],s=st[n],on=s!=='closed',c=CH(n);
    for(const k of ['closed','play','done','soon'])b.classList.toggle(k,k===s);
    if(n===7)b.hidden=!on;b.disabled=!on;b.tabIndex=on?0:-1;
    if(on){b.removeAttribute('aria-hidden');b.setAttribute('aria-label',LB.chapterName(n,c.title))}else{b.setAttribute('aria-hidden','true');b.removeAttribute('aria-label')}}}
/* une tour sonne : sa cloche, son balancement, son éclat (.ring) ; fresh : elle vient d'être fêtée (fondu de sa lumière) */
function chime(n,delay,fresh){bell(n,delay);const b=tw[n],at=performance.now()/1000+(delay||0);if(fresh){lightAt[n]=at;vfxFresh(n,at)}if(!b||LB.motion.reduced())return;ringAt[n]=at;
  setTimeout(()=>{b.classList.remove('ring');void b.offsetWidth;b.classList.add("ring")},(delay||0)*1000)}
/* arrivée (après « Commencer » ou au retour d'un chapitre) : les tours terminées pas encore fêtées s'allument devant le joueur avec
   leur cloche, puis sont marquées fêtées (lb-hub-lit) ; celles déjà fêtées sont déjà allumées, sans animation */
function feastStates(){const lit=readLit();return states(n=>lit.includes(n))}
function celebrate(){const now=states(),before=feastStates(),fresh=doneOf(now).filter(n=>before[n]!=='done'),id=++feast;
  if(now[6]==='done'&&septDue()){LB.store.set(LIT,JSON.stringify(doneOf(now)));apply(now);RV.jouer(fresh.includes(6));return}
  if(!fresh.length){LB.store.set(LIT,JSON.stringify(doneOf(now)));apply(now);return}
  /* le délai part après la première image : préparer les calques peut prendre plus longtemps que lui sur un petit appareil */
  const fete=()=>{if(id!==feast||leaving)return;LB.store.set(LIT,JSON.stringify(doneOf(now)));fresh.forEach((n,i)=>chime(n,i*HUB_T.light.gap,true));apply(now);if(card)open(card,true)};
  apply(before);requestAnimationFrame(()=>requestAnimationFrame(()=>{if(id!==feast||leaving)return;
    setTimeout(fete,HUB_T.light.delay*1000)}))}
/* ---------- carte ---------- */
const sonnees=new Set();   // tours que le joueur a fait sonner pendant cette visite du hub : les sept, « Carillon de nuit »
/* hauts faits d'un chapitre : seulement sa tour ouverte. Ceux de la VII attendent la révélation (rien ne la trahit avant) ; une fois montrés, ils restent, même la progression effacée. 2e argument : une tour reste à venir, la dernière cloche attend */
function toursFeats(){const n=Math.max(...HUB_CH.filter(c=>!c.soon&&c.n<7).map(c=>c.n)),vue=TOURS>6&&(RV.out||LB.feats.tours()>6);LB.feats.tours(vue?7:n,TOURS>6&&!vue)}
function open(n,quiet){if(RV.on)return;const s=shown[n],c=CH(n);if(!c||s==='closed'||leaving)return;
  const hc=$('hcard'),col=LB.CH_COL[n]||'#8a8a9a';if(card&&tw[card])tw[card].classList.remove('sel');card=n;tw[n].classList.add('sel');if(!quiet){chime(n,0);sonnees.add(n);if(sonnees.size>=7)LB.feats.unlock('V-chimes')}
  if(geo){const t=geo.towers[n-1];face=t.x<geo.vp.x?-1:1}
  hc.style.setProperty('--c',col);hc.style.setProperty('--cr',rgbOf(col));hc.style.setProperty('--lis',LB.CH_LIS[n]||col);   // carte : --lis du chapitre, nom à sa couleur
  $('hcName').textContent=c.title;
  hc.classList.toggle('soon',!!c.soon);$('hcSoon').hidden=!c.soon;$('hcSoon').textContent=LB._('Coming soon','À venir');
  $('hcGo').hidden=!!c.soon;$('hcGo').disabled=false;hc.setAttribute('aria-label',LB.chapterName(n,c.title));hc.hidden=false;placeCard();if(!quiet)vfxCardIn(hc,n);if(!c.soon)poseApprete(n);
  if(!quiet)try{(c.soon?hc:$('hcGo')).focus({preventScroll:true})}catch(e){}}
function close(focus){poseAnnule();if(!card)return;const n=card;card=0;tw[n].classList.remove('sel');$('hcard').hidden=true;if(focus)try{tw[n].focus({preventScroll:true})}catch(e){}}
/* Entrer : cloche et souffle, l'ambiance s'éteint, le chapitre s'ouvre après HUB_T.snd.leave s (une seule fois) */
function enter(){const c=CH(card);if(!c||c.soon||leaving)return;
  leaving=true;$('hcGo').disabled=true;
  /* à chaque entrée (Kevin, 29 déc. : « On pourrait la garder à chaque fois »), la carte se dépliera dans la tour, qui se prépare derrière elle ; revu : tour déjà connue, chemin tracé, plus courte (LB.seuil, 27-seuil.js) ; la septième tour y est peinte sur les mesures prêtées par le Hub */
  try{const K=LB.SEUIL_T.cle,v=!sansCarte()&&card<=LB.carte.MAX,s=v&&card===7?HB.carte7():null;if(s)s.img={width:s.img.width,height:s.img.height};if(v&&(card<7||s))sessionStorage.setItem(K,JSON.stringify({n:card,sept:s,revu:!carteAVoir(card),pose:!!(poseData&&poseData.n===card)}));else sessionStorage.removeItem(K)}catch(e){}
  bell(card,0,S.enter);soon(()=>{if(!LB.audio.has('souffle'))return false;const ctx=LB.audio.ctx;if(ctx)LB.audio.play('souffle',{vol:S.breath.vol,when:ctx.currentTime+S.breath.delay});return true});
  amb.stop();poseDepose(card);vfxEnter(card);setTimeout(()=>{location.href=c.path+'?from='+LB.HUB.from},S.leave*1000)}
/* ---------- la soie posée, pour la lecture de la page ----------
   Le zoom et la cloche de l'appui sur « Entrer » ne changent pas. Pendant que la carte de la tour est à l'écran, la première image de la soie (le paquet plié, noué) est rendue à part (LB.carte, option pose) ;
   à l'appui elle part en sessionStorage, et la page de la tour la montre dès son premier dessin, avant de lire son code (27-seuil.js ; bloc posé en tête de page par build/build_site.py), avec la lanterne qui bat
   (animation du navigateur, vivante même quand la page travaille). Le bruit de soie reste au dépliage, dans la tour. Pas prête à l'appui (appui très rapide, peu de mémoire) : comme avant, la page s'ouvre sur le fond noir. */
var POSE_T={fond:'#05060e'},POSE_CLE='lb-carte-pose',poseVue=null,poseN=0,poseData=null;
function poseAnnule(){const v=poseVue;poseVue=null;poseData=null;poseN=0;if(v)try{v.sansGarde=true;v.ferme()}catch(e){}poseSauve()}
function poseApprete(n){if(poseN===n&&(poseVue||poseData))return;poseAnnule();if(sansCarte()||n>LB.carte.MAX||LB.lowMem||carteVue)return;const sept=n===7?HB.carte7():null;if(n===7&&!sept)return;poseN=n;const lance=()=>{if(poseN!==n||poseVue)return;
  try{poseVue=LB.carte.ouvre({n,sept,revu:!carteAVoir(n),arrivee:true,racine:'',tranche:5,garde:true,pose(cv){if(poseN!==n)return;const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const g=c.getContext('2d');g.fillStyle=POSE_T.fond;g.fillRect(0,0,c.width,c.height);g.drawImage(cv,0,0);
    const d=document.createElement('div'),L=LB.veilleuse(d),q=d.querySelectorAll('canvas');const lan={bas:q[0].toDataURL(),lit:q[1].toDataURL(),css:LB.veilleuse.css.textContent};L.rend();
    poseData={n,img:c.toDataURL('image/webp',.9),lan}},onFerme(){poseVue=null}})}catch(e){LB.journal.note(e)}};
  try{LB.carte.couches(n,LB.lang.cur).then(lance,lance)}catch(e){lance()}}
/* à l'appui : la soie posée part pour la page de la tour ; sinon la préparation, qui pèserait sur le zoom, s'arrête */
/* dès que « Commencer » est passé, la broderie de la tour qu'on va sans doute ouvrir (la dernière atteinte) se prépare par petits bouts, une tranche de 5 ms par image ; chaque couche finie est gardée sur l'appareil (08-carte.js, couches/sauve) et la page de la tour la reprend. Un appui avant la fin : ce qui est fait part, le reste se refait là-bas. */
var amorce=false,poseTic=0;
function amorcePose(){amorce=true;setTimeout(()=>{if(!card&&!leaving&&!carteVue){poseApprete(atteinte());poseSauve()}},900)}
function poseSauve(){clearTimeout(poseTic);poseTic=setTimeout(()=>{if(leaving)return;try{LB.carte.sauve(1).then(n=>{if(n||poseVue)poseSauve()})}catch(e){}},600)}
function poseDepose(n){if(poseData&&poseData.n===n){try{sessionStorage.setItem(POSE_CLE,JSON.stringify(poseData))}catch(e){}}poseAnnule()}
/* carte d'entrée : à côté de la tour choisie (pointe vers elle) : en dessous, sinon au-dessus, sinon sur un côté ; dans l'écran ; jamais
   sur une tour ni sur le point central. Pour chaque place, la position la plus proche de la tour (la carte glisse, la pointe restant
   sur la carte) qui ne recouvre ni les zones des tours et du centre, ni (en priorité) les boutons et le titre. */
function placeCard(){const hc=$('hcard'),T=HUB_T.card;if(!card||hc.hidden)return;
  const box=e=>{const q=e.getBoundingClientRect();return{l:q.left,t:q.top,r:q.right,b:q.bottom}},wr=$('figwrap').getBoundingClientRect(),W=innerWidth,H=innerHeight,m=T.edge,
    tip=T.tip*Math.SQRT1_2,sat=parseFloat(getComputedStyle($('hhead')).paddingTop)||0,me=box(tw[card]),tx=(me.l+me.r)/2,my=(me.t+me.b)/2,
    rg=document.createRange();rg.selectNodeContents($('brand'));let cw=0,ch=0;
  let zones=[...document.querySelectorAll(RV.out?'.tw':'.tw:not([hidden]),#core')].map(box);
  const boxes=[...document.querySelectorAll('#ver,#setBtn,#veilBtn,#tutoBtn,#mapBtn:not([hidden]),#fins:not([hidden]) #finBtn,#featBtn,#quitBtn')].map(box).concat([(q=>({l:q.left,t:q.top,r:q.right,b:q.bottom}))(rg.getBoundingClientRect())]),
    hit=(a,o)=>a.l<o.r+T.clear&&a.r>o.l-T.clear&&a.t<o.b+T.clear&&a.b>o.t-T.clear,
    slide=(lo,hi,ideal,z)=>{const v=[ideal];for(let p=lo;p<hi;p+=T.step)v.push(p);v.push(hi);return v.filter(p=>p>=lo&&p<=hi).sort((a,b)=>Math.abs(a-ideal)-Math.abs(b-ideal))};
  const inner=tx<W/2?'right':'left',outer=inner==='right'?'left':'right';
  const find=(side,avoid)=>{let cand=[];
    if(side==='below'||side==='above'){const t=side==='below'?me.b+T.gap+tip:me.t-T.gap-tip-ch;if(t<sat+m||t+ch>H-m)return null;
      const lo=Math.max(m,tx-cw+T.tipMin),hi=Math.min(W-m-cw,tx-T.tipMin);if(lo>hi)return null;cand=slide(lo,hi,tx-cw/2).map(l=>({l,t}))}
    else{const l=side==='right'?me.r+T.gap+tip:me.l-T.gap-tip-cw;if(l<m||l+cw>W-m)return null;
      const lo=Math.max(sat+m,my-ch+T.tipMin),hi=Math.min(H-m-ch,my-T.tipMin);if(lo>hi)return null;cand=slide(lo,hi,my-ch/2).map(t=>({l,t}))}
    for(const p of cand){const r={l:p.l,t:p.t,r:p.l+cw,b:p.t+ch};if(zones.some(z=>hit(r,z))||(avoid&&boxes.some(o=>hit(r,o))))continue;return{l:p.l,t:p.t,side}}return null};
  /* carte en colonne, sinon en ligne (compacte : nom et bouton côte à côte, petits écrans) */
  const order=['below','above',inner,outer],form=row=>{hc.classList.toggle('row',row);cw=hc.offsetWidth;ch=hc.offsetHeight},
    try_=(row,avoid)=>{form(row);return order.reduce((a,s)=>a||find(s,avoid),null)};
  const place=()=>try_(false,true)||try_(true,true)||try_(false,false)||try_(true,false);
  let at=place();if(!at&&RV.out&&card!==7){zones=zones.slice(0,6);at=place()}   /* écran étroit : plutôt sur le pied de la VII que sur une voisine */
  at=at||(form(false),{l:Math.min(W-m-cw,Math.max(m,tx-cw/2)),t:me.b+T.gap+tip,side:'below'});
  hc.style.left=Math.round(at.l-wr.left)+'px';hc.style.top=Math.round(at.t-wr.top)+'px';
  for(const s of ['up','left','right'])hc.classList.toggle(s,(s==='up'?'above':s==='left'?'right':'left')===at.side);   // .left : pointe à gauche (carte à droite de la tour)
  hc.style.setProperty('--tipX',Math.round(Math.min(cw-T.tipMin,Math.max(T.tipMin,tx-at.l)))+'px');
  hc.style.setProperty('--tipY',Math.round(Math.min(ch-T.tipMin,Math.max(T.tipMin,my-at.t)))+'px')}
/* ---------- réglages (SETTINGS_T) ---------- */
let credits=null;
let setOpen=false,tutoOpen=false,tutoRender=null,featOpen=false,featHall=null;
function setRows(){const box=$('hsRows');box.innerHTML='';
  for(const S of SETTINGS_T){const row=document.createElement('div');row.className='hsrow';row.dataset.id=S.id;if(S.page)row.dataset.page=S.page;
    if(S.type==='ouvre'){row.innerHTML='<button type="button" class="hshold mlink" id="hs-'+S.id+'"><b></b></button>';row.firstChild.addEventListener('click',()=>{tick();S.run()})}
    else if(S.type==='hold'){row.innerHTML='<button type="button" class="hshold mlink" id="hs-'+S.id+'"><i class="gauge"></i><b></b><small></small></button>';hold(row.firstChild,S)}
    else if(S.type==='page')LB.settingsPage.monte(row,box.closest('.hsbox'));
    else if(S.type==='ouvrir'){row.innerHTML='<span></span><div class="hsopts"><button type="button"></button></div>';row.querySelector('button').addEventListener('click',()=>S.run())}
    else if(S.type==='touches')LB.touches.monte(row);
    else if(S.type==='liste')LB.liste.monte(row,S);
    else if(S.type==='slider'){row.innerHTML='<span id="hsl-'+S.id+'"></span><div></div>';LB.slider.mount(row,S)}
    else{row.innerHTML='<span id="hsl-'+S.id+'"></span><div class="hsopts" role="group" aria-labelledby="hsl-'+S.id+'"></div>';
      const g=row.lastChild,opts=S.type==='toggle'?[[true,'On','Oui'],[false,'Off','Non']]:S.opts;
      for(const o of opts){const b=document.createElement('button');b.type='button';b.dataset.v=String(o[0]);b.addEventListener('click',()=>{S.set(o[0]);setSync()});g.appendChild(b)}
      LB.apercu.lie(row,S)}
    box.appendChild(row)}}
LB.phases.change.push(()=>{close(false);apply(states());toursFeats()});   // version d'essai : son réglage ouvre ou referme les tours
function setSync(){for(const S of SETTINGS_T){const row=document.querySelector('.hsrow[data-id="'+S.id+'"]');if(!row)continue;
  if(S.type==='ouvre'){row.querySelector('b').textContent=tx(S.label);continue}
  if(S.type==='hold'){row.querySelector('b').textContent=tx(S.label);row.querySelector('small').textContent=tx(S.hint);continue}
  if(S.type==='page'){LB.settingsPage.sync(row,S);continue}
  if(S.type==='ouvrir'){LB.settingsPage.sync(row,S);continue}
  if(S.type==='touches'){LB.touches.sync(row);continue}
  if(S.type==='liste'){LB.liste.sync(row,S);continue}
  row.firstChild.textContent=tx(S.label);if(S.type==='slider'){LB.slider.sync(row,S.get());continue}const v=String(S.get()),opts=S.type==='toggle'?[[true,'On','Oui'],[false,'Off','Non']]:S.opts;
  row.querySelectorAll('.hsopts button').forEach((b,i)=>{b.textContent=LB._(opts[i][1],opts[i][2]);b.setAttribute('aria-pressed',String(b.dataset.v===v))})}}
/* appui maintenu : la jauge se remplit en S.hold s ; relâcher (ou perdre le doigt, le focus) avant la fin annule ; un clic ne fait rien */
function hold(b,S){let t0=0,raf=0,on=false;const p=v=>b.style.setProperty('--p',v.toFixed(3));
  const stop=()=>{if(!on)return;on=false;cancelAnimationFrame(raf);b.classList.remove('on');p(0)};
  const tick=()=>{if(!on)return;const k=Math.min(1,(performance.now()-t0)/(S.hold*1000));p(k);if(k>=1){stop();S.run();return}raf=requestAnimationFrame(tick)};
  const go=()=>{if(on)return;on=true;const g=b.querySelector('.gauge');if(g)g.style.clipPath=getComputedStyle(b,'::before').clipPath;   /* le remplissage suit la découpe de la plaque */
    t0=performance.now();b.classList.add('on');raf=requestAnimationFrame(tick)};
  b.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(x){}go()});
  for(const ev of ['pointerup','pointercancel','lostpointercapture','blur'])b.addEventListener(ev,stop);
  b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();if(!e.repeat)go()}});
  b.addEventListener('keyup',e=>{if(e.key==='Enter'||e.key===' ')stop()});
  b.addEventListener('contextmenu',e=>e.preventDefault())}
/* écran Tutoriel : TUTO (09-tuto.js), entrées et textes dans LB.tuto (shared/js/30-tuto.js) ; ouvert, il referme les réglages et la carte */
function tuto(on){if(on===tutoOpen)return;tutoOpen=on;$('htuto').hidden=!on;$('tutoBtn').setAttribute('aria-expanded',String(on));
  if(on){tutoCatchUp();close(false);settings(false);feats(false);if(!tutoRender)tutoRender=TUTO.monte($('htList'));else tutoRender();try{$('htClose').focus({preventScroll:true})}catch(e){}}else{TUTO.ferme();try{$('tutoBtn').focus({preventScroll:true})}catch(e){}}}
function settings(on){if(on===setOpen)return;setOpen=on;$('hset').hidden=!on;$('setBtn').setAttribute('aria-expanded',String(on));
  const hb=$('hset').querySelector('.hsbox');hb.classList.remove('acc');$('hsTitle').textContent=LB._('Settings','Réglages');
  if(on){close(false);tuto(false);feats(false);setSync();try{$('hsClose').focus({preventScroll:true})}catch(e){}}else try{$('setBtn').focus({preventScroll:true})}catch(e){}}
/* hauts faits : page entière (carillon, 09-carillon.js) ; ouverte, elle referme les réglages, le tuto et la carte */
/* bouton des hauts faits : sans son libellé (cloche seule) s'il toucherait le titre LumenBell (téléphone en portrait) */
function featFit(){const b=$('featBtn');b.classList.remove('ico');if(geo&&geo.aff)return;const rg=document.createRange();rg.selectNodeContents($('brand'));
  const q=b.getBoundingClientRect(),t=rg.getBoundingClientRect();if(q.width&&t.width&&q.right+HUB_T.feats.gap>t.left&&q.top<t.bottom&&q.bottom>t.top)b.classList.add('ico')}
function featTexts(){const t=LB._('Achievements','Hauts faits'),n=LB.feats.compte();$('featLbl').textContent=t;$('featBtn').title=t;$('featBtn').setAttribute('aria-label',t);featFit();$('hfTitle').textContent=t;
  $('hfClose').setAttribute('aria-label',LB._('Close','Fermer'));$('hfCount').textContent=n.got+' / '+n.all;if(featHall)featHall.texts()}
function feats(on){if(on===featOpen)return;featOpen=on;$('hfeat').hidden=!on;$('featBtn').setAttribute('aria-expanded',String(on));
  if(!featHall)featHall=carillon($('hfeat'));
  if(on){close(false);settings(false);tuto(false);featHall.open();featTexts();try{$('hfClose').focus({preventScroll:true})}catch(e){}}
  else{featHall.close();try{$('featBtn').focus({preventScroll:true})}catch(e){}}}
/* Veille : HUB_T.feats.vigil s sans aucun appui (doigt, souris, clavier, molette), hub affiché et page visible */
let idleAt=performance.now();
let vigilId=0;
function vigilStart(){const F=HUB_T.feats;if(vigilId)return;
  vigilId=setInterval(vigilTick,F.poll*1000)}
function vigilTick(){const F=HUB_T.feats;if(!vigilId||document.hidden||!$('gate').hidden||ENTRAINE.ouvert()||performance.now()-idleAt<F.vigil*1000)return;LB.feats.unlock('V-vigil');clearInterval(vigilId);vigilId=0}
/* veille technique (page visible, hub affiché) : musique relancée si le contexte audio s'est endormi ou si ses sons se sont arrêtés ; Veille aussi vérifiée à chaque image */
function watchdog(){if(document.hidden||!$('gate').hidden)return;vigilTick();
  if(amb.on){const c=LB.audio.ctx;if(c&&c.state!=='running')LB.audio.ensure();else if(c&&amb.src.length&&amb.src.some(s=>s.ended)){amb.src=[];amb.play()}}}
function vigil(){const poke=()=>{idleAt=performance.now()};
  for(const ev of ['pointerdown','keydown','wheel','touchstart'])addEventListener(ev,poke,{capture:true,passive:true});
  document.addEventListener('visibilitychange',poke);
  if(!LB.feats.state().got['V-vigil'])vigilStart()}
/* efface le jeu : la progression (RESET_T, anciennes clés comprises) et tout ce que LB.save range en progression (leçons, fins vues, et les hauts faits sauf si garde) ; garde la langue et les réglages ; le hub se réaffiche à l'état vierge */
function reset(garde){const feat=k=>/^lb-feats(-tours|-suite)?$/.test(k),hit=k=>(RESET_T.keys.includes(k)||RESET_T.prefix.some(p=>k.startsWith(p))||LB.save.classe(k)==='prog')&&!(garde&&feat(k));   // garde : les hauts faits restent
  try{const ks=[];for(let i=0;i<localStorage.length;i++)ks.push(localStorage.key(i));ks.filter(hit).forEach(k=>localStorage.removeItem(k))}catch(e){}
  for(const c of HUB_CH)LB.store.set('lb-ch'+c.n+'-phases','{}');   // phases refermées : sans cette clé, les défaites gardées par les hauts faits les rouvriraient (LB.phases)
  if(!garde){LB.feats.reset();featTexts();vigilStart()}   // hauts faits à zéro dans la page aussi (la Veille peut se regagner)
  try{sessionStorage.removeItem(LIT)}catch(e){}   // ancienne place des tours vues allumées
  feast++;settings(false);close(false);apply(states());try{tw[home()].focus({preventScroll:true})}catch(e){}}
/* ---------- « Quitter le jeu » : version PC seulement (window.LB_PC, pc/preload.js ; planche docs/planches/hub-quitter.html) ---------- */
let quitOpen=false;
function quitMount(){if(!window.LB_PC)return;
  const b=document.createElement('button');b.type='button';b.id='quitBtn';b.className='tpill mbtn';b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-expanded','false');
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M13 4H6v16h7M10 12h10M17 8.5l3.5 3.5-3.5 3.5" stroke-linecap="round"/></svg><span></span>';
  $('mapBtn').after(b);
  const d=document.createElement('div');d.className='hset';d.id='hquit';d.hidden=true;d.tabIndex=-1;d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','hqTitle');
  d.innerHTML='<div class="hsbox"><h2 id="hqTitle"></h2><div class="hqb"><button class="btn" id="hqYes" type="button"></button><button class="btn" id="hqNo" type="button"></button></div></div>';
  $('hfeat').after(d);
  b.addEventListener('click',e=>{e.stopPropagation();tick();quit(true)});
  d.addEventListener('click',e=>{e.stopPropagation();if(e.target===d)quit(false)});
  $('hqNo').addEventListener('click',()=>{tick();quit(false)});
  $('hqYes').addEventListener('click',()=>window.LB_PC.quit())}
function quitTexts(){if(!window.LB_PC)return;const t=LB._('Quit game','Quitter le jeu');$('quitBtn').lastChild.textContent=t;$('quitBtn').setAttribute('aria-label',t);$('quitBtn').title=t;
  $('hqTitle').textContent=LB._('Quit the game?','Quitter le jeu ?');$('hqYes').textContent=LB._('Yes','Oui');$('hqNo').textContent=LB._('No','Non')}
/* « Non » a le focus à l'ouverture : Entrée ne ferme pas le jeu par erreur */
function quit(on){if(!window.LB_PC||on===quitOpen)return;quitOpen=on;$('hquit').hidden=!on;$('quitBtn').setAttribute('aria-expanded',String(on));
  if(on){close(false);settings(false);tuto(false);feats(false)}try{$(on?'hqNo':'quitBtn').focus({preventScroll:true})}catch(e){}}
/* ---------- « Réinitialiser le jeu » : un choix, comme « Quitter le jeu » (hset) ; Annuler a le focus à l'ouverture, les deux choix qui effacent demandent un appui maintenu (hold, HUB_T.reset.hold) ---------- */
let resetOpen=false;
function resetMount(){const d=document.createElement('div');d.className='hset';d.id='hreset';d.hidden=true;d.tabIndex=-1;d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','hrTitle');
  const hb=id=>'<button type="button" class="hshold mlink" id="'+id+'"><i class="gauge"></i><b></b><small></small></button>';
  d.innerHTML='<div class="hsbox"><h2 id="hrTitle"></h2><p id="hrText"></p><p id="hrSteam" hidden></p><div class="hrb">'+hb('hrKeep')+hb('hrAll')+'<button class="btn" id="hrNo" type="button"></button></div></div>';
  $('hfeat').after(d);
  d.addEventListener('click',e=>{e.stopPropagation();if(e.target===d)resetOuvre(false)});
  $('hrNo').addEventListener('click',()=>{tick();resetOuvre(false)});
  hold($('hrKeep'),{hold:HUB_T.reset.hold,run:()=>{resetOuvre(false);reset(true)}});
  hold($('hrAll'),{hold:HUB_T.reset.hold,run:()=>{resetOuvre(false);reset(false)}});resetTexts()}
function resetTexts(){if(!$('hreset'))return;
  $('hrTitle').textContent=LB._('Reset the game?','Réinitialiser le jeu ?');
  $('hrText').textContent=LB._('Chapters, lessons and endings seen will be erased.','Les chapitres, les leçons et les fins vues seront effacés.');
  $('hrSteam').hidden=!HUB_T.reset.steam;$('hrSteam').textContent=LB._('Achievements already unlocked on Steam stay on your Steam account.','Les hauts faits déjà validés par Steam restent sur ton compte Steam.');
  const hold=LB._('Hold to erase','Maintenir pour effacer');
  $('hrKeep').querySelector('b').textContent=LB._('Keep my achievements','Garder mes hauts faits');$('hrKeep').querySelector('small').textContent=LB._('Hold to erase the rest','Maintenir pour effacer le reste');
  $('hrAll').querySelector('b').textContent=LB._('Erase everything','Tout effacer');$('hrAll').querySelector('small').textContent=hold;
  $('hrNo').textContent=LB._('Cancel','Annuler')}
function resetOuvre(on){if(on===resetOpen)return;resetOpen=on;$('hreset').hidden=!on;
  if(on){settings(false);close(false);tuto(false);feats(false);resetTexts();try{$('hrNo').focus({preventScroll:true})}catch(e){}}else try{$('setBtn').focus({preventScroll:true})}catch(e){}}
/* ---------- fins du Chapitre VII : dès deux fins vues, un bouton à côté du Tutoriel ouvre celles-là seulement ; le hub change aussitôt (FIN7, 09-hub-fins.js).
   Leurs noms : ceux du choix, dans le chapitre (70-texts.js). Rien dans la page tant que la VII est fermée. .hsmenu : la manette y reste (LB.manette). ---------- */
const FIN_N={partager:['Wake the world','Réveiller le monde'],briser:['Break the seal','Rompre le sceau'],porter:["Take the First's place",'Prendre la place du Premier']};
let finOpen=false;
function finMount(){if(TOURS<7)return;const d=document.createElement('div');d.id='fins';d.hidden=true;
  d.innerHTML='<button class="tpill mbtn" id="finBtn" type="button" aria-haspopup="listbox" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19.5 14.6A8 8 0 1 1 9.4 4.5a6.4 6.4 0 0 0 10.1 10.1z"/></svg><span></span></button><div class="hsopts"><div class="hsmenu" id="finMenu" role="listbox" hidden></div></div>';
  $('ver').before(d);
  for(const n of FIN7.noms){const b=document.createElement('button');b.type='button';b.dataset.v=n;b.setAttribute('role','option');b.addEventListener('click',()=>{FIN7.prend(n);finTextes();fins(false)});$('finMenu').append(b)}
  $('finBtn').addEventListener('click',e=>{e.stopPropagation();tick();fins(!finOpen)});
  document.addEventListener('pointerdown',e=>{if(finOpen&&!d.contains(e.target))fins(false,true)},true)}
function finTextes(){if(TOURS<7||!$('fins'))return;const V=FIN7.v?FIN7.vues():[],t=LB._('Ending','Fin');$('fins').hidden=V.length<2;$('finBtn').lastChild.textContent=t;$('finBtn').title=t;$('finBtn').setAttribute('aria-label',t);$('finMenu').setAttribute('aria-label',t);
  for(const b of $('finMenu').children){const on=b.dataset.v===FIN7.v;b.textContent=tx(FIN_N[b.dataset.v]);b.hidden=!V.includes(b.dataset.v);b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-selected',String(on))}}
function fins(on,dehors){if(on===finOpen)return;finOpen=on;if(on)close(false);$('finMenu').hidden=!on;$('finBtn').setAttribute('aria-expanded',String(on));
  if(!dehors)try{(on?$('finMenu').querySelector('[aria-pressed=true]'):$('finBtn')).focus({preventScroll:true})}catch(e){}}
/* carte des Flèches (LB.carte, 08-carte.js) : la brume ouverte jusqu'à la dernière tour ouverte ; le retour Android la referme. Plus d'ouverture à l'arrivée au Hub (29 déc.) :
   elle se déplie (bruit de soie) au bouton « Carte », et seule, à la première entrée dans une tour (CARTE_ENTREE) : la page de la tour la montre (27-seuil.js), le Hub la lui demande (enter). Quittée en route : elle se rejoue.
   Aux entrées suivantes, tour déjà commencée comprise : la même, chemin déjà tracé, dépliage plus court. */
let carteVue=null;
const atteinte=()=>{const st=states();let z=1;for(let n=2;n<=LB.carte.MAX;n++)if(st[n]==='play'||st[n]==='done')z=n;return z};
const lu=k=>LB.store.get(k,'0')==='1';
const sansCarte=()=>!HUB_CARTE||!!window.LB_SANS_CARTE;   /* LB_SANS_CARTE : les tests du Hub, la carte a le sien (tests/carte.js) */
/* CARTE_ENTREE : 'tour' = à la première entrée dans CHAQUE tour (le chemin jusqu'à elle) ; 'jeu' = une seule fois, à la première tour */
const CARTE_ENTREE='tour',CARTE_VUE=LB.SEUIL_T.vue;
const dejaCommence=n=>lu('lb-ch'+n+'-intro')||(n===1&&(lu('eb-intro')||lu('lb-ch1-carte')));
function carteAVoir(n){if(sansCarte()||n>LB.carte.MAX)return false;if(CARTE_ENTREE==='jeu'){for(let z=1;z<=LB.carte.MAX;z++)if(lu(CARTE_VUE(z)))return false;return n===1&&!dejaCommence(1)}
  return !lu(CARTE_VUE(n))&&!dejaCommence(n)}
function carteSeptieme(){chime(7,0)}   /* la VII sort des nuages : sa cloche, la carte se rouvre au bouton ou à la première entrée */
function carte(){if(carteVue||leaving)return;poseAnnule();close(false);settings(false);tuto(false);feats(false);fins(false,true);montreCarte({n:atteinte()})}
function montreCarte(o){if(LB.feats&&LB.feats.carte)LB.feats.carte(o.n);try{history.pushState({carte:1},'')}catch(e){}
  carteVue=LB.carte.ouvre({...o,sept:o.n===7?HB.carte7():null,racine:'',onFerme(){carteVue=null;try{if(history.state&&history.state.carte)history.back()}catch(e){}try{$('mapBtn').focus({preventScroll:true})}catch(e){}}})}
addEventListener('popstate',()=>{if(carteVue)carteVue.ferme()});
/* ---------- textes ---------- */
LB.lang.change.push(()=>lang());
function lang(){document.documentElement.lang=LB.lang.cur;
  $('gateBtn').textContent=LB._('Start','Commencer');$('hcGo').textContent=LB._('Enter','Entrer');
  $('fig').setAttribute('aria-label',LB._('Chapters','Chapitres'));
  const st=LB._('Settings','Réglages');$('setBtn').setAttribute('aria-label',st);$('setBtn').title=st;$('hsTitle').textContent=st;$('hsClose').setAttribute('aria-label',LB._('Close','Fermer'));
  const tt=LB._('Tutorial','Tutoriel');$('tutoLbl').textContent=tt;$('tutoBtn').setAttribute('aria-label',tt);$('tutoBtn').title=tt;$('htTitle').textContent=tt;$('htClose').setAttribute('aria-label',LB._('Close','Fermer'));
  const ct=LB._('Map','Carte');$('mapLbl').textContent=ct;$('mapBtn').setAttribute('aria-label',ct);$('mapBtn').title=ct;if(carteVue)carteVue.langue();
  if(tutoRender)tutoRender();featTexts();quitTexts();resetTexts();finTextes();VEIL.textes();
  setSync();if(credits&&credits.ouvert)credits.textes();apply(shown);if(card)open(card,true);layout()}
/* ---------- mise en page : canvas au rapport de pixels plafonné (LB.dpr), plans fixes redessinés, boutons des tours posés sur leur dessin ---------- */
function layout(){const w=innerWidth,h=innerHeight,low=h<=HUB_T.lowH&&w>h;
  if(!(w>=1&&h>=1))return;   // fenêtre pas encore dimensionnée : un calque de taille nulle ferait échouer le dessin ; le prochain resize ou le filet reprend
  if(w!==W||h!==H||!geo){W=w;H=h;D=LB.dpr;cv.width=Math.round(W*D);cv.height=Math.round(H*D);geo=measure()}
  placeTitre(low);
  for(const t of geo.towers){const b=tw[t.n];if(!b)continue;const hw=Math.max(HUB_T.hit/2,t.w*.8),top=t.y-t.h-HUB_T.hitPad,bot=t.y+HUB_T.hitPad;
    Object.assign(b.style,{left:Math.round(t.x-hw)+'px',top:Math.round(top)+'px',width:Math.round(2*hw)+'px',height:Math.round(Math.max(HUB_T.hit,bot-top))+'px'})}
  const c=$('core').style,z=Math.round(Math.max(12,HUB_T.coreZ*geo.cen.u))+'px';c.left=geo.cen.x+'px';c.top=geo.cen.y+'px';c.width=c.height=z;   // zone du centre : son halo, que la carte évite
  featFit();if(card)placeCard();if(featOpen){featHall.layout();featHall.texts()}}
function vars(){const R=document.documentElement.style,T=HUB_T,set=(k,v)=>R.setProperty('--'+k,v);
  set('lantern',LB.BRAND.lantern);set('acc',LB.BRAND.lantern);   // --acc du hub = jaune lanterne (une seule source)
  set('lanternRgb',rgbOf(LB.BRAND.lantern));set('bell',LB.BRAND.bell);
  set('pad',T.pad+'px');set('touch',T.touch+'px');
  set('nameFs',T.card.fs);set('tipS',T.card.tip+'px');set('cardEdge',T.card.edge+'px');set('verR',T.ver.right+'px');
  set('setW',T.set.w);set('gearS',T.set.gear+'px');set('warn',T.set.warn);set('warnRgb',rgbOf(T.set.warn))}
/* ---------- clavier : flèches (tour suivante / précédente, sens horaire), Entrée (native), Échap (ferme la carte, les réglages) ---------- */
function focusables(){const o=[];for(let n=1;n<=TOURS;n++)if(shown[n]!=='closed')o.push(n);return o}
function home(){const o=focusables();return o.find(n=>shown[n]==='play')||o[0]||1}
function keys(e){const k=e.key,gl=$($('gateLang').hidden?'gateVeil':'gateLang');if(!$('gate').hidden&&!gl.hidden&&k.startsWith('Arrow')){e.preventDefault();gl.querySelector('.ghost').focus()}if(!$('gate').hidden||leaving)return;
  if(RV.on){if(['Escape','Enter',' '].includes(k)){e.preventDefault();if(!e.repeat)RV.passe()}else if(k==='Tab'||k.startsWith('Arrow'))e.preventDefault();return}
  if(carteVue){if(carteVue.joue){if(['Escape','Enter',' '].includes(k)){e.preventDefault();if(!e.repeat)carteVue.passe()}else if(k==='Tab'||k.startsWith('Arrow'))e.preventDefault()}
    else if(k==='Escape'){e.preventDefault();if(!e.repeat)carteVue.ferme()}else if(k==='Tab'||k.startsWith('Arrow'))e.preventDefault();return}
  if(resetOpen){if(k==='Escape'){e.preventDefault();if(!e.repeat)resetOuvre(false)}
    else if(k==='Tab'||k.startsWith('Arrow')){e.preventDefault();const f=[$('hrKeep'),$('hrAll'),$('hrNo')],i=f.indexOf(document.activeElement),d=(k==='Tab'&&e.shiftKey)||k==='ArrowUp'||k==='ArrowLeft'?-1:1;try{f[(i+d+f.length)%f.length].focus()}catch(x){}}
    return}
  if(quitOpen){if(k==='Escape'){e.preventDefault();if(!e.repeat)quit(false)}
    else if(k==='Tab'||k.startsWith('Arrow')){e.preventDefault();try{$(document.activeElement===$('hqNo')?'hqYes':'hqNo').focus()}catch(x){}}
    return}
  if(tutoOpen){if(k==='Escape'){e.preventDefault();tuto(false)}
    else if(k.startsWith('Arrow')){e.preventDefault();TUTO.pas(k==='ArrowRight'||k==='ArrowDown'?1:-1)}
    else if(k==='Tab'){const f=[...$('htuto').querySelectorAll('button')],i=f.indexOf(document.activeElement);e.preventDefault();try{f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}catch(x){}}
    return}
  if(featOpen){if(k==='Escape'){e.preventDefault();feats(false)}
    else if(k==='ArrowLeft'||k==='ArrowRight'){e.preventDefault();featHall.fleche(k==='ArrowRight'?1:-1)}
    else if(k==='Tab'){const f=[...$('hfeat').querySelectorAll('button')],i=f.indexOf(document.activeElement);e.preventDefault();try{f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}catch(x){}}
    return}
  if(credits.ouvert){if(k==='Escape'){e.preventDefault();credits.recule()}
    else if(k==='Tab'){const f=[...credits.el.querySelectorAll('button,summary')],i=f.indexOf(document.activeElement);e.preventDefault();try{f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}catch(x){}}
    return}
  if(setOpen){if(k==='Escape'){e.preventDefault();if(!LB.settingsPage.retour($('hset').querySelector('.hsbox')))settings(false)}
    else if(k==='Tab'){const f=[...$('hset').querySelectorAll('button,input')].filter(e=>e.getClientRects().length),i=f.indexOf(document.activeElement);e.preventDefault();try{f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}catch(x){}}
    return}
  if(finOpen){const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1,Tab:e.shiftKey?-1:1}[k];if(k==='Escape'){e.preventDefault();fins(false)}
    else if(d){e.preventDefault();const f=[...$('finMenu').children].filter(b=>!b.hidden),i=f.indexOf(document.activeElement);f[(i+d+f.length)%f.length].focus()}
    return}
  if(k==='Escape'){if(card){e.preventDefault();close(true)}else if(window.LB_PC&&!e.repeat){e.preventDefault();quit(true)}return}
  const f={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[k];if(!f)return;e.preventDefault();
  const o=focusables();if(!o.length)return;const a=document.activeElement,cur=a&&a.classList&&a.classList.contains('tw')?+a.dataset.n:card||0;
  if(card)close(false);
  const i=o.indexOf(cur),n=i<0?home():o[(i+f+o.length)%o.length];try{tw[n].focus({preventScroll:true})}catch(x){}}
/* ---------- démarrage ---------- */
/* Chaque étape est isolée : le son (ambiance) ne peut jamais empêcher l'affichage des tours, ni l'inverse */
const safely=f=>{try{f()}catch(e){LB.journal.note(e)}};
function arrive(){safely(featFit);safely(()=>amb.start());safely(celebrate);safely(()=>tw[home()].focus({preventScroll:true}))}   // après « Commencer »
function back(){safely(featFit);safely(()=>LB.audio.prime());safely(()=>amb.start());safely(celebrate);safely(()=>tw[backN&&states()[backN]!=='closed'?backN:home()].focus({preventScroll:true}))}   // retour d'un chapitre, sans écran (la page s'ouvre sur un geste fait dans le chapitre)
/* « Commencer » : l'affichage d'abord (écran de démarrage masqué, voile levé), le son ensuite, sans que l'un dépende de l'autre */
function start(){$('gate').hidden=true;if(!$('gateLang').hidden||!$('gateVeil').hidden)safely(lang);LB.lift();watch();safely(()=>LB.audio.ensure());arrive()}
/* Filet : HUB_T.safe s après « Commencer » (ou après un retour de chapitre), si aucune image n'a été dessinée depuis, le hub est mis en place de
   force (mise en page, dessin direct, voile levé, tours à jour) ; même si la boucle ou la mise en page ont échoué, il n'y a pas d'écran noir */
function watch(){const t0=performance.now();setTimeout(()=>{if(drawnAt>t0)return;rescue()},HUB_T.safe*1000)}
function rescue(){const R=document.documentElement;safely(()=>{$('gate').hidden=true});R.classList.add('lb-go','lb-ready');safely(()=>{$('hub').hidden=false});
  safely(layout);safely(()=>apply(states()));
  try{HB.draw()}catch(e){LB.journal.note(e);safely(()=>{cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=1;cx.fillStyle='#090c16';cx.fillRect(0,0,cv.width,cv.height)})}}
tutoCatchUp();
/* cadres « A · Estampe » : la source unique LB.FRAME_CSS (shared/js/28-ui.js), sans copie */
{const st=document.createElement('style');st.id='lbFrame';st.textContent=LB.FRAME_CSS()+LB.TOUCHES_CSS()+LB.LISTE_CSS();document.head.appendChild(st)}
vars();build();apply(feastStates());toursFeats();setRows();credits=CREDITS.monte($('hub'),()=>{const b=document.querySelector('.hsrow[data-id=credits] button');if(b)b.focus({preventScroll:true})});quitMount();resetMount();finMount();finTextes();VEIL.monte();
LB.charte.titre($('brand'),['Lumen','Bell']);if(!$('gateLang').hidden)LB.charte.titre($('gateBrand'),['Lumen','Bell']);
$('ver').textContent='v'+LB.VERSION;$('ver').setAttribute('aria-label','Version '+LB.VERSION);
$('hcGo').addEventListener('click',e=>{e.stopPropagation();enter()});
$('hcard').addEventListener('click',e=>e.stopPropagation());
$('hub').addEventListener('click',e=>{{const n=BRAISES.hit(e.clientX,e.clientY);if(n&&!card&&!e.target.closest('.tw,.hcard,.hfoot,.gear,.hset,button')){open(n);return}}if(e.target.closest('#finMenu button,#mapBtn,#tutoBtn,#setBtn,#featBtn,.hsx,.hsopts button'))tick();if(card&&!e.target.closest('.tw,.hcard,.hfoot,.gear,.hset'))close(false)});
$('setBtn').addEventListener('click',e=>{e.stopPropagation();tick();settings(!setOpen)});
$('hsClose').addEventListener('click',()=>{if(!LB.settingsPage.retour($('hset').querySelector('.hsbox')))settings(false)});
$('hset').querySelector('.hsbox').addEventListener('lbpage',()=>{const b=$('hset').querySelector('.hsbox');$('hsTitle').textContent=LB.settingsPage.titre(b,LB._('Settings','Réglages'));setSync();
  if(b.classList.contains('acc'))b.querySelector('.hsrow[data-page] button').focus({preventScroll:true})});
$('mapBtn').hidden=!HUB_CARTE;$('mapBtn').addEventListener('click',e=>{e.stopPropagation();tick();carte()});
$('tutoBtn').addEventListener('click',e=>{e.stopPropagation();tick();tuto(!tutoOpen)});
$('htClose').addEventListener('click',()=>tuto(false));
$('featBtn').addEventListener('click',e=>{e.stopPropagation();tick();feats(!featOpen)});
$('hfClose').addEventListener('click',()=>feats(false));
addEventListener('lb-feat',()=>{if(featOpen)featTexts()});
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>{try{featFit()}catch(e){}},()=>{});   // largeur du titre connue une fois les polices prêtes
vigil();
$('htuto').addEventListener('click',e=>{if(e.target===$('htuto'))tuto(false)});
$('hset').addEventListener('click',e=>{if(e.target===$('hset'))settings(false)});
LB.hubStart=start;   // lancé par le clic lié en tête de script
document.addEventListener('keydown',keys);
/* contour de focus visible seulement au clavier : classe kbd sur <html> à Tab ou flèche, retirée au premier appui souris/doigt */
document.addEventListener('keydown',e=>{if(e.key==='Tab'||e.key.startsWith('Arrow'))document.documentElement.classList.add('kbd')});
document.addEventListener('pointerdown',()=>document.documentElement.classList.remove('kbd'),true);
addEventListener('resize',layout);cv.addEventListener('contextlost',()=>{stale=true});cv.addEventListener('contextrestored',()=>{stale=true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)stale=true});   // retour sur l'onglet : calques redessinés
addEventListener('pageshow',e=>{if(e.persisted){leaving=false;vfx.enter=null;vfx.spark=null;$('hcard').classList.remove('vfx-out');$('hub').classList.remove('vfx-leave');$('hcGo').disabled=false;if($('gate').hidden){amb.src=[];amb.start()}}});   // retour arrière du navigateur (page gardée en mémoire)
safely(lang);LB.loop.add(frame);   // boucle commune : 60 i/s max sur écran > 100 Hz, comme les combats
document.documentElement.classList.add('lb-ready');   // hub monté (css : #gate .btn)
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>document.documentElement.classList.add('lb-fonts'),()=>document.documentElement.classList.add('lb-fonts'));   // polices prêtes : l'écran de garde apparaît en fondu (css : #gate)
if(backN){$('gate').hidden=true;LB.lift();watch();back()}else{safely(()=>LB.audio.prime());   // sons décodés dès l'écran de démarrage : prêts à l'appui sur « Commencer »
  try{($('gateLang').hidden?$('gateBtn'):$('gateLang').querySelector('.btn:not(.ghost)')).focus({preventScroll:true})}catch(e){}}
