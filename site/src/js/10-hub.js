/* ---------- Hub de la série (site/index.html ; décisions docs/decisions/2026-11-02-hub-site.md, docs/decisions/2026-11-28-hub-en-jeu.md) ----------
   Mise en jeu de la maquette validée (docs/decisions/da/hub-maquette.html) : un paysage de nuit dessiné sur canvas (ciel, lune, crêtes,
   brumes : plans fixes dessinés une seule fois par mise en page), six clochers sur une ellipse vue en perspective (chapitres I à VI ;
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
   Onglet Tuto (pastille livre + libellé, à gauche des langues, décision docs/decisions/2026-11-08-onglet-tuto-hub.md) : bloc partagé LB.tuto (shared/js/30-tuto.js).
   Hauts faits (bouton en haut à gauche, miroir de la roue ; décision docs/decisions/2026-12-14-hauts-faits.md) : carte sous le titre, carillon
   de LB.feats.hall (shared/js/31-feats.js) ; Veille débloquée après HUB_T.feats.vigil s sans rien toucher.
   Réglages (roue en haut à droite) : table SETTINGS_T ; réinitialisation : RESET_T. Tout réglage est dans HUB_CH, HUB_T, SETTINGS_T et
   RESET_T ; un chapitre de plus = une entrée de plus dans HUB_CH.
   VFX (décision docs/decisions/2026-12-18-hub-revu-vfx.md) : tours, rempart et fond au rendu du C1, feu sur la tour à jouer, étincelle de la lanterne
   (trois fois puis silence), glissements de la carte, fil allumé, entrée en avancée, décor vivant ; tout réglage dans VFX_T et LIFE_T. */
LB.setup({id:'hub',old:{'lb-ch1-end':['eb-end']}});
/* Bouton « Commencer » : son clic est lié dès le début du script, avant tout le reste. Il masque l'écran de démarrage et lève le voile quoi qu'il arrive ;
   la suite (son, tours : start, liée plus bas dans LB.hubStart) n'est lancée que si le script est allé jusque-là. Un script interrompu laisse donc un bouton utilisable. */
{const g=document.getElementById('gate'),b=document.getElementById('gateBtn');
  if(b)b.addEventListener('click',()=>{try{g.hidden=true}catch(e){}try{LB.lift()}catch(e){document.documentElement.classList.add('lb-go')}try{if(LB.hubStart)LB.hubStart()}catch(e){}})}
/* Chapitres du hub, un par tour (n de 1 à HUB_T.towers). path : page du chapitre, relative au hub ; soon : annoncé, pas encore
   jouable (carte « À venir », sans « Entrer ») ; bell : sa cloche, le fichier cloche joué à la vitesse rate (plus grave au loin),
   au niveau vol (× HUB_T.snd.bell) et adouci par un passe-bas lp (Hz, plus sourd au loin). Couleur : LB.CH_COL[n]. Une tour sans
   entrée reste fermée. */
const HUB_CH=[
  {n:1,title:'Ember Bridge',path:'ch1/index.html',bell:{rate:1,vol:1,lp:12000}},
  {n:2,title:'Silent Bells',path:'ch2/index.html',bell:{rate:.841,vol:.85,lp:3200}},
  {n:3,title:'Hollow Roots',path:'ch3/index.html',bell:{rate:.749,vol:.7,lp:1600}}
];
const HUB_T={
  towers:6,                                  // tours de l'ellipse (chapitres I à VI)
  pad:16,                                    // marge des bords (px)
  hit:56,touch:48,hitPad:6,                  // zone tactile mini d'une tour, des boutons (px, ≥ 48) ; marge de la zone d'une tour au-dessus de sa flèche et sous son pied (px)
  /* figure (maquette) : u = échelle d'ensemble, min(largeur / ref[0], hauteur / ref[1]), portrait (p) ou paysage (l) ;
     ellipse : demi-axes rx (part de la largeur, plafond max·u, × rxP en portrait) et ry (part de la hauteur, × ryK) ; centre cy (part de
     la hauteur) ; ang : angle de chaque tour (degrés, 90 = devant) ; taille d'une tour : sk·u·(lo + k·profondeur) (× sP en portrait),
     dessin de h × w unités ; horizon hz (part de la hauteur) ; Veilleur : pieds à vy (part de la hauteur), échelle vs·u */
  fig:{ref:{p:[430,800],l:[960,540]},rx:{p:.38,l:.34,max:360,rxP:1.04},ry:.15,ryK:1.15,cy:{p:.52,l:.54},ang:[120,180,240,300,0,60],
       sk:{p:.78,l:.8,sP:1.1,lo:.55,k:.6},h:150,w:38,hz:{p:.38,l:.36},vy:{p:.9,l:.965},vs:{p:1.15,l:1.05}},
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
  snd:{mus:{vol:.42},wind:{vol:.13,loopStart:.05,loopEnd:-.05},fade:5,out:.4,
       bell:.5,enter:.6,breath:{vol:.55,delay:.25},leave:1,btn:.28,wait:1.5},
  lowH:520,                                  // paysage bas (px de haut) : titre réduit
  feats:{gap:8,vigil:180,poll:1},            // hauts faits : écart sous le titre de la carte (px) ; Veille : secondes sans rien toucher, hub affiché ; période de la vérification (s)
  safe:1.2                                   // filet : délai (s) après « Commencer » (ou au chargement) avant d'afficher le hub de force s'il ne l'est pas
};
/* Réglages du hub (roue en haut à droite), un par ligne du panneau ; un réglage de plus = une entrée de plus, sans autre code.
   type toggle : oui / non (get, set) ; choice : une valeur parmi opts [valeur, en, fr] ; hold : appui maintenu `hold` s, jauge
   visible, jamais un simple clic (run). Musique et Bruitages : lignes de LB.SETTINGS_T (shared, coupure du bus de LB.audio, clés lb-mus et lb-snd), non recopiées ici. Pas de réglage de mouvement : le hub suit la préférence du système (LB.motion). */
const SET_COMMON=['mus','snd'];   // lignes de LB.SETTINGS_T reprises par le hub (pas l'aide visuelle : propre aux chapitres)
const SETTINGS_T=[
  ...LB.SETTINGS_T.filter(S=>SET_COMMON.includes(S.id)),   // lignes communes lues dans shared/js/28-ui.js (une seule copie)
  {id:'reset',type:'hold',label:['Reset progress','Réinitialiser la progression'],hint:['Hold to erase','Maintenir pour effacer'],hold:2,run:()=>reset()},
  /* pour les tests : efface les hauts faits seuls (cloches et compteurs de lb-feats) ; la progression, la langue et les réglages restent */
  {id:'resetFeats',type:'hold',label:['Reset achievements','Réinitialiser les hauts faits'],hint:['Hold to erase','Maintenir pour effacer'],hold:2,run:()=>resetFeats()}
];
/* Clés effacées par « Réinitialiser la progression » (relevées par grep des clés lb-… et de leurs anciennes clés) : fins de chapitre,
   difficultés terminées et déblocages, records, drapeaux « intro vue », tours fêtées. Gardées : langue (lb-lang), réglages (lb-snd,
   lb-mus, lb-help) et leurs anciennes clés. keys : clés exactes ; prefix : début de clé. */
const RESET_T={
  keys:['lb-hub-lit',     // tours fêtées du hub
    'lb-tuto',            // entrées de l'onglet Tuto (gestes réussis)
    'eb-end','eb-intro',  // anciennes clés du Chapitre I (lb-ch1-end, lb-ch1-intro), sinon recopiées à la lecture
    'db-unl'],            // ancienne clé du Chapitre II (lb-ch2-unl)
  prefix:['lb-ch',        // tout ce qui est propre à un chapitre : lb-chN-end, lb-chN-intro, lb-chN-unl, lb-chN-best-…
    'eb-best-','db-best-']   // anciens records des Chapitres I et II
};
const $=id=>document.getElementById(id);
const CH=n=>HUB_CH.find(c=>c.n===n)||null;
const tx=a=>LB._(a[0],a[1]);
const rgbOf=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)).join(',');
const LIT='lb-hub-lit';   // tours déjà fêtées (localStorage, liste des numéros de chapitre)
const params=(()=>{try{return new URLSearchParams(location.search)}catch(e){return new Map()}})();
const backN=+params.get(LB.HUB.back)||0;
/* ---------- état des tours ---------- */
function endSeen(n){return LB.store.get('lb-ch'+n+'-end','0')==='1'}
/* rattrapage de l'onglet Tuto (décision du 9 novembre 2026, docs/decisions/2026-11-09-tuto-rattrapage.md) : un chapitre terminé a forcément
   réussi ces gestes ; ceux qui manquent sont notés (LB.tuto.note, jamais d'entrée retirée). Avant tout rendu de l'onglet. */
const TUTO_CATCH={1:['block','dodge'],2:['block','dodge','hold','still'],3:['block','release']};
function tutoCatchUp(){for(const n of Object.keys(TUTO_CATCH))if(endSeen(+n))for(const id of TUTO_CATCH[n])LB.tuto.note(id)}
/* ok(n) : la fin du chapitre n compte (sans : toutes les fins mémorisées) */
function states(ok){const st={};let prev=true;   // prev : la tour précédente est ouverte et terminée
  for(let n=1;n<=HUB_T.towers;n++){const c=CH(n),open=!!c&&prev;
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
    for(const [k,o] of [['musique',S.mus],['vent',S.wind]]){const s=LB.audio.play(k,{bus:g.amb,vol:o.vol,loop:true,loopStart:o.loopStart,loopEnd:o.loopEnd});if(s)this.src.push(s)}
    return true},
  stop(){this.on=false;const g=nodes,src=this.src;this.src=[];if(!g||g.ctx!==LB.audio.ctx)return;
    try{const t=g.ctx.currentTime;g.amb.gain.cancelScheduledValues(t);g.amb.gain.setTargetAtTime(0,t,S.out);src.forEach(s=>s.stop(t+S.out*5))}catch(e){}}
};
function bell(n,delay,vol){const c=CH(n);if(!c)return;const t0=performance.now();
  soon(()=>{if(!LB.audio.has('cloche'))return false;const ctx=LB.audio.ctx,b=bellBus(n);if(!ctx||!b)return true;
    const late=(performance.now()-t0)/1000;LB.audio.play('cloche',{bus:b,vol:(vol||S.bell)*c.bell.vol,rate:c.bell.rate,when:ctx.currentTime+Math.max(0,(delay||0)-late)});return true})}
const tick=()=>{if(LB.audio.has('bouton'))LB.audio.play('bouton',{vol:S.btn})};
/* ---------- dessin (canvas #hcv) : plans fixes en calques dessinés une seule fois par mise en page (ciel et crêtes ; tours éteintes et
   fils ; rempart), puis à chaque image seulement ce qui bouge (baies, cloches, halos, VII, particules, Veilleur) ---------- */
const TAU=Math.PI*2,cv=$('hcv'),cx=cv.getContext('2d');
let W=0,H=0,D=1,geo=null,bgL=null,twL=null,fgL=null,T=0,face=1;
const lightAt={},ringAt={};   // n -> instant (s, horloge de la page) : début du fondu d'une tour fêtée, de la cloche qui sonne
const rm=()=>LB.motion.reduced();
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const mix=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-k)+parseInt(b.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
let stale=false;   // un calque (ou le canvas) a perdu ses pixels (mémoire graphique reprise par le navigateur) : tout est redessiné à l'image suivante
const layer=()=>{const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;c.addEventListener('contextlost',()=>{stale=true});c.addEventListener('contextrestored',()=>{stale=true});const g=c.getContext('2d');g.scale(D,D);return[c,g]};
/* halo : un dégradé blanc dessiné une fois par couleur, posé en « screen » à l'échelle voulue */
const sprites={};LB.mem.onLost(()=>{stale=true;for(const k in sprites)delete sprites[k]});
function sprite(rgb){if(sprites[rgb])return sprites[rgb];const c=document.createElement('canvas'),z=128;c.width=c.height=z;const g=c.getContext('2d'),r=g.createRadialGradient(z/2,z/2,0,z/2,z/2,z/2);
  r.addColorStop(0,'rgba('+rgb+',1)');r.addColorStop(.35,'rgba('+rgb+',.4)');r.addColorStop(1,'rgba('+rgb+',0)');g.fillStyle=r;g.fillRect(0,0,z,z);return sprites[rgb]=c}
function glow(c,x,y,r,rgb,a){if(a<=0)return;c.save();c.globalCompositeOperation='screen';c.globalAlpha=Math.min(1,a);c.drawImage(sprite(rgb),x-r,y-r,2*r,2*r);c.restore()}
/* géométrie de la figure (HUB_T.fig) : tours {n, x, y (pied), s, depth, h, w}, centre, Veilleur */
function measure(){const F=HUB_T.fig,tall=H>W,o=tall?'p':'l',u=Math.min(W/F.ref[o][0],H/F.ref[o][1]);
  const rx=Math.min(W*F.rx[o],F.rx.max*u)*(tall?F.rx.rxP:1),ry=H*F.ry,cen={x:W/2,y:H*F.cy[o],u};
  const towers=F.ang.slice(0,HUB_T.towers).map((a,i)=>{const r=a*Math.PI/180,depth=(Math.sin(r)+1)/2,s=F.sk[o]*u*(F.sk.lo+F.sk.k*depth)*(tall?F.sk.sP:1);
    return{n:i+1,x:cen.x+Math.cos(r)*rx,y:cen.y+Math.sin(r)*ry*F.ryK,s,depth,h:F.h*s,w:F.w*s}});
  return{towers,cen,hz:H*F.hz[o],vp:{x:W/2,y:H*F.vy[o],s:F.vs[o]*u}}}
function ridge(c,base,amp,seed,col){const r=rnd(seed);c.beginPath();c.moveTo(-40,H);let x=-40,y=base;c.lineTo(x,y);
  while(x<W){const st=24+r()*60,ny=base+(r()-.6)*amp*2;c.quadraticCurveTo(x+st*.5,(y+ny)/2+(r()-.5)*amp*.6,x+st,ny);x+=st;y=ny}c.lineTo(W+60,H);c.closePath();c.fillStyle=col;c.fill()}
function mist(c,y,h,a,seed){const r=rnd(seed);for(let i=0;i<11;i++){const x=r()*W,w=W*(.12+r()*.22);c.save();c.translate(x,y+(r()-.5)*h);c.scale(w,h*(.4+r()*.5));
  const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(176,190,222,'+a+')');g.addColorStop(1,'rgba(176,190,222,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,1,0,TAU);c.fill();c.restore()}}
/* clocher : silhouette (repère : pied en 0, unités du dessin), liseré tourné vers la lune */
const P={body:null,win:null,slit:null,bell:null,base:null};
function paths(){if(P.win)return;P.win=new Path2D('M-8 -93V-110Q-8 -119 0 -119Q8 -119 8 -110V-93Z');P.slit=new Path2D('M-2.5 -42V-56Q0 -61 2.5 -56V-42Z');
  P.bell=new Path2D('M-1 0H1V3Q5 4 5 12L7 16H-7L-5 12Q-5 4 -1 3Z');P.base=new Path2D('M-27 6L-8 3L12 7L28 4L36 24L50 62H-46L-36 28Z')}
/* lumière d'une tour (0 à 1) : terminée = allumée (fondu si elle vient d'être fêtée), à jouer = pulsation (fixe en mouvement réduit) */
function lightOf(n,st){const R=rm();if(st==='done')return R||lightAt[n]==null?1:Math.min(1,Math.max(0,(T-lightAt[n])/HUB_T.light.dur));
  if(st==='play')return R?.75:.55+.4*Math.sin(T*TAU/HUB_T.pulse);return 0}
/* ===== VFX du hub (décision docs/decisions/2026-12-18-hub-revu-vfx.md). Tout réglage dans VFX_T. Mouvement réduit : tout est fixe (pas d'étincelle, de fil, de vie, feu figé). =====
   Vocabulaire repris du hub en jeu : point + petit halo (comme le point VII), fil, cloche en ombre, carte Estampe. Seul le feu vient du C1. */
const VFX_T={
  el:{1:'fire',2:'eau',3:'ronce'},                                      // élément par tour (IV givre : avec le C4 ; V, VI : rien ici = pulsation actuelle)
  fire:{base:.6,grow:.4,growIn:8,flick:[9,5.3],
    /* flammes (x, y du pied, largeur, hauteur, inclinaison, seuil d'intensité), repère du pied de la tour.
       back : derrière la tour (cachées par sa silhouette), elles montent de la chambre de la cloche de part et d'autre du toit ;
       bay : dans la baie, derrière la cloche ; front : petites langues posées sur la galerie et sur l'égout du toit */
    back:[[-16,-123,8,46,-9,0],[17,-123,8.5,50,10,0],[-9,-140,6,34,-5,.6],[9,-142,6,36,6,.75]],
    bay:[[0,-95,8,27,1,0]],
    front:[[19,-92,4.5,17,4,.1],[-19,-92,4,13,-3,.3],[19,-128,4,15,5,.45],[-19,-128,3.5,12,-4,.6]],
    smoke:{n:7,life:4.5,rise:78,drift:34,r:[5,13]},embers:{n:12,life:2.6,rise:70,spread:26},
    glow:75,glowSel:105,foot:60,out:1.6},
  spark:{dur:1.1,first:3,every:5,count:3,lift:60,r:2.6,halo:22,tail:14,bell:.16},   // étincelle de la lanterne : point + halo ; count fois puis elle se tait (Veille : 3 min au calme) ; cloche douce à chaque arrivée
  react:{dur:.5,duck:.45,swell:.35},
  card:{in:.22,out:.18},
  enter:{zoom:.9,fade:.4,spark:.7},
  wire:{dur:1.2,delay:1.8,r:2.2,halo:16}
};
const vfx={react:{},wire:{},wireDone:{},fAt:{},spark:null,idle:0,next:0,enter:null};
const vcl=v=>v<0?0:v>1?1:v,vsm=u=>{u=vcl(u);return u*u*(3-2*u)};
const vfxFlamme=LB.fx.flamme;   /* kit commun shared/js/23-fx-kit.js (même tracé que COLFX.flamme du C1) */
function vfxFire(c,t,f){if(f<=.01)return;const F=VFX_T.fire,R=VFX_T.react,{x,y,s,n}=t,p=spire(n),h=(n%3)*5,re=vfx.react[n]==null?null:T-vfx.react[n];
  const flick=.82+.18*Math.sin(T*F.flick[0])*Math.sin(T*F.flick[1]+1),bump=re==null||re<0?0:Math.max(0,1-re/R.dur),duck=1-R.duck*bump*bump,sel=card===n;
  const fl=(a,i0)=>a.forEach(([fx,fy,w,hh,l,th],i)=>{const k=vcl((f-th)/.25);if(k>0)vfxFlamme(c,fx,fy,w,hh*k*duck*(.85+.15*Math.sin(T*15+i+i0)),l-bump*6,T*13+(i+i0)*1.7)});
  c.save();c.translate(x,y);c.scale(s,s);
  /* derrière la tour : fumée et grandes flammes, coupées par la silhouette */
  c.save();const out=new Path2D();out.rect(-90,-330,180,360);out.addPath(p);c.clip(out,'evenodd');
  LB.fx.fumee(c,F.smoke,T,3,-170-h,f);
  c.globalAlpha=1;fl(F.back,0);c.restore();
  /* la pierre prend le feu : deux bandes mates dans la silhouette, liseré chaud */
  c.save();c.clip(p);c.fillStyle='rgba(255,122,43,'+(.17*f*flick)+')';c.fillRect(-30,-185,60,125);c.fillStyle='rgba(255,150,70,'+(.15*f*flick)+')';c.fillRect(-30,-185,60,95);c.restore();
  c.save();c.beginPath();c.rect(-40,-190,80,125);c.clip();c.strokeStyle='rgba(255,196,150,'+(.5*f)+')';c.lineWidth=1.1;c.stroke(p);c.restore();
  /* baie : le feu est dedans, la cloche en ombre devant */
  c.save();c.clip(P2.win);c.globalAlpha=vcl(f*1.4);c.fillStyle='#5a1a14';c.fill(P2.win);c.globalAlpha=1;fl(F.bay,5);c.restore();
  c.globalAlpha=vcl(f*1.4)*flick*.6;c.fillStyle='#ff9a35';c.fill(P2.slit);c.globalAlpha=1;
  const SW=HUB_T.swing,sw=ringAt[n]!=null&&T>=ringAt[n]?Math.sin((T-ringAt[n])*SW.speed)*SW.amp*Math.max(0,1-(T-ringAt[n])/SW.dur):0;
  c.save();c.translate(0,-118);c.rotate(sw);c.fillStyle='#0d101c';c.fill(P.bell);c.restore();
  fl(F.front,9);
  LB.fx.braises(c,F.embers,T,0,-128,f,2.4/Math.max(.6,s),31);
  c.restore();c.globalAlpha=1;
  const k=vcl(f/F.base);glow(c,x,y-108*s,(sel?F.glowSel:F.glow)*s*(1+R.swell*bump),'255,122,43',(sel?.85:.6)*k*flick);glow(c,x,y,F.foot*s,'255,122,43',.2*k*flick)}
/* intensité du feu d'une tour : commence, gagne le toit si rien n'est touché, tombe à la victoire */
function vfxF(n,st){const F=VFX_T.fire;if(st==='play'){const g=vfx.next?vsm((T-vfx.idle-VFX_T.spark.first)/F.growIn):0;return vfx.fAt[n]=F.base+F.grow*g}
  if(st==='done'&&lightAt[n]!=null)return(vfx.fAt[n]||F.base)*(T<lightAt[n]?1:1-vsm((T-lightAt[n])/F.out));return 0}
const vfxWireK=n=>vfx.wire[n]==null?null:(T-vfx.wire[n])/VFX_T.wire.dur;
function vfxHold(n){const k=vfxWireK(n);return k!=null&&k<1}
function vfxLit(c,t){const n=t.n,st=shown[n];
  if(n>1&&vfxHold(n-1)){shown[n]='closed';lit(c,t);shown[n]=st;return}   // la tour suivante attend le fil
  if(VFX_T.el[n]!=='fire'){if(!elDraw(c,t))lit(c,t);return}
  const T0=T;if(rm())T=0;   // mouvement réduit : feu figé
  try{if(st==='play')vfxFire(c,t,vfxF(n,st));else{lit(c,t);if(st==='done')vfxFire(c,t,vfxF(n,st))}}finally{T=T0}}
function vfxLantern(){const vp=geo.vp;return{x:vp.x+face*60*vp.s,y:vp.y-140*vp.s}}
/* point + halo, le signe du hub (point VII) */
const vfxDot=(c,x,y,r,halo,rgb,a)=>LB.fx.point(c,glow,x,y,r,halo,rgb,a);
function vfxSpark(c){const sp=vfx.spark;if(!sp)return;const K=VFX_T.spark,u=(T-sp.at)/sp.dur,t=geo.towers[sp.n-1];
  if(u>=1){vfx.spark=null;vfx.react[sp.n]=T;ringAt[sp.n]=T;if(!sp.quiet)bell(sp.n,0,K.bell);return}
  const A=vfxLantern(),B={x:t.x,y:t.y-108*t.s},Cx=(A.x+B.x)/2,Cy=Math.min(A.y,B.y)-K.lift*geo.cen.u,e=vsm(u),rgb=rgbOf(LB.BRAND.lantern),U=geo.cen.u,fade=Math.min(1,u*8);
  LB.fx.etincelle(cx,glow,A,B,Cx,Cy,e,K,U,rgb,fade)}
function vfxWire(c){for(const k0 in vfx.wire){const n=+k0,k=vfxWireK(n);if(k==null||k<=0)continue;
    if(k>=1){if(!vfx.wireDone[n]){vfx.wireDone[n]=1;paintTowers();if(shown[n+1]==='play')chime(n+1,0)}continue}
    const a=geo.towers[n-1],b=geo.towers[n%geo.towers.length],u=geo.cen.u,mx=(a.x+b.x)/2,my=(a.y+b.y)/2+10*u,col=LB.CH_COL[n],e=vsm(k);
    c.strokeStyle='rgba('+rgbOf(col)+',.55)';c.lineWidth=1.8;c.beginPath();let px=a.x,py=a.y;
    for(let i=0;i<=24;i++){const v=i/24*e,q=1-v;px=q*q*a.x+2*q*v*mx+v*v*b.x;py=q*q*a.y+2*q*v*my+v*v*b.y;i?c.lineTo(px,py):c.moveTo(px,py)}c.stroke();
    vfxDot(c,px,py,VFX_T.wire.r*u,VFX_T.wire.halo*u,rgbOf(col),1)}}
/* ===== Éléments des tours II (eau) et III (ronce) (décision docs/decisions/2026-12-18-hub-revu-vfx.md ; planche docs/planches/hub-elements.html, tour IV givre : planche seule, en jeu avec le C4).
   Même grammaire que le feu : un plan derrière la silhouette, un dans la baie, un devant ; l'élément enfle si rien n'est touché, répond au doigt, retombe à la victoire. Réglages : EL_T. ===== */
const EL_T={
  eau:{c:['#0f4852','#1f8f8f','#4fe0cc','#d6fff6'],rgb:'79,224,204',fall:[[-21,-90,-5,2.6,62],[21,-90,7,3,84]],front:{w:[6,10],dash:7,v:46},drops:9,foam:6},
  ronce:{c:['#121a0e','#33471f','#6f8a35','#cfe07a'],rgb:'185,207,90',turns:.082,w:[6,2.2],thorn:4.2,every:4,leaves:7,reach:[-150,-176]}
};
const elHw=(y,h)=>y>-7?26:y>-80?21+(y+7)/73*6:y>-93?22:y>-122?15:y>-128?20:20*Math.pow(Math.max(0,1-(-128-y)/(50+h)),1.5);
function elBell(c,n,col,frozen,bump){const SW=HUB_T.swing,sw=frozen?Math.sin(T*42)*.035*bump:(ringAt[n]!=null&&T>=ringAt[n]?Math.sin((T-ringAt[n])*SW.speed)*SW.amp*Math.max(0,1-(T-ringAt[n])/SW.dur):0);
  c.save();c.translate(0,-118);c.rotate(sw);c.fillStyle=col;c.fill(P.bell);c.restore()}
const elBump=n=>{const re=vfx.react[n]==null?null:T-vfx.react[n];return re==null||re<0?0:Math.max(0,1-re/VFX_T.react.dur)};
function elGlow(t,rgb,f,a0){const F=VFX_T.fire,sel=card===t.n,k=vcl(f/F.base),b=elBump(t.n);glow(cx,t.x,t.y-108*t.s,(sel?F.glowSel:F.glow)*t.s*(1+VFX_T.react.swell*b),rgb,(sel?.85:.6)*k*a0);glow(cx,t.x,t.y,F.foot*t.s,rgb,.2*k*a0)}
const elOut=p=>{const o=new Path2D();o.rect(-90,-330,180,400);o.addPath(p);return o};
/* ---------- II · l'eau : la tour déborde. Chutes aux deux bouts de la galerie (derrière), eau qui monte dans la baie, nappe qui dévale le fût, écume au pied ---------- */
function elEau(c,t,f){const E=EL_T.eau,C=E.c,{x,y,s,n}=t,p=spire(n),b=elBump(n),k=vcl(f/VFX_T.fire.base),big=vcl((f-.6)/.4);
  c.save();c.translate(x,y);c.scale(s,s);
  c.save();c.clip(elOut(p),'evenodd');
  E.fall.forEach(([x0,y0,dx,w,L],i)=>{const ww=w*k*(1+.5*big)*(1-.4*b),N=10;for(let j=0;j<3;j++){const q=[1,.5,.14][j];c.fillStyle=C[j+1>3?3:j+(j?1:0)];c.beginPath();
      for(let m=0;m<=N;m++){const u=m/N,yy=y0+u*u*L,xx=x0+dx*Math.sqrt(u)+Math.sin(T*5+u*7+i)*.8;c.lineTo(xx-ww*q*Math.pow(1-u,.6),yy)}
      for(let m=N;m>=0;m--){const u=m/N,yy=y0+u*u*L,xx=x0+dx*Math.sqrt(u)+Math.sin(T*5+u*7+i)*.8;c.lineTo(xx+ww*q*Math.pow(1-u,.6),yy)}c.closePath();c.fill()}});
  c.restore();
  /* la pierre mouillée : bandes mates dans la silhouette, liseré clair */
  c.save();c.clip(p);c.fillStyle='rgba(31,143,143,'+(.2*k)+')';c.fillRect(-30,-126,60,140);c.fillStyle='rgba(79,224,204,'+(.12*k)+')';c.fillRect(-30,-96,60,110);c.restore();
  c.save();c.beginPath();c.rect(-40,-130,80,140);c.clip();c.strokeStyle='rgba(200,255,244,'+(.42*k)+')';c.lineWidth=1.1;c.stroke(p);c.restore();
  /* baie : l'eau monte dedans, sa surface clapote ; la cloche en ombre devant */
  c.save();c.clip(P2.win);c.fillStyle=C[0];c.fill(P2.win);const lv=-97-(13+8*big)*k;c.fillStyle=C[1];c.beginPath();c.moveTo(-10,-94);for(let i=0;i<=10;i++){const xx=-10+i*2;c.lineTo(xx,lv+Math.sin(T*3+i*.9)*1.1)}c.lineTo(10,-94);c.closePath();c.fill();
  c.fillStyle=C[2];c.beginPath();for(let i=0;i<=10;i++){const xx=-10+i*2;c.lineTo(xx,lv+Math.sin(T*3+i*.9)*1.1)}for(let i=10;i>=0;i--){const xx=-10+i*2;c.lineTo(xx,lv+1.6+Math.sin(T*3+i*.9)*1.1)}c.closePath();c.fill();c.restore();
  elBell(c,n,'#0a1c26');
  /* nappe qui sort de la baie, passe la galerie et dévale le fût */
  const F=E.front,rib=(q,col)=>{c.fillStyle=col;c.beginPath();const N=16,pt=(u,sd)=>{const yy=-95+u*99,w=(F.w[0]+(F.w[1]-F.w[0])*u)*k*(1+.35*big)*(1-.3*b)*q*(yy>-93&&yy<-84?1.25:1),xx=Math.sin(T*2.4+u*9)*1.1*u;return[xx+sd*w,yy]};
    for(let m=0;m<=N;m++){const a=pt(m/N,-1);c.lineTo(a[0],a[1])}for(let m=N;m>=0;m--){const a=pt(m/N,1);c.lineTo(a[0],a[1])}c.closePath();c.fill()};
  rib(1,C[1]);rib(.62,C[2]);
  c.fillStyle=C[3];for(let i=0;i<F.dash;i++){const u=((T*F.v/99+i/F.dash)%1),yy=-95+u*99,xx=(i%3-1)*2.2*k+Math.sin(T*2.4+u*9)*1.1*u;c.globalAlpha=k*(.9-.5*u);c.fillRect(xx-.6,yy,1.3,5+u*4)}c.globalAlpha=1;
  /* écume au pied, gouttes qui sautent */
  for(let i=0;i<E.foam;i++){const a=i/E.foam*TAU,xx=Math.cos(a)*(9+3*Math.sin(T*2+i))+(i-2.5)*2,yy=4+Math.sin(T*3+i*2)*1.2;c.fillStyle=i%2?C[3]:C[2];c.globalAlpha=k;c.beginPath();c.ellipse(xx,yy,3.4*k,1.5,0,0,TAU);c.fill()}
  {const r=rnd(23);for(let i=0;i<E.drops;i++){const v=((T/1.1+r())%1),sd=r()<.5?-1:1,x0=r()<.5?sd*26:sd*4,vx=sd*(6+r()*10),xx=x0+vx*v,yy=(r()<.5?2:6)-(18+r()*12)*v+44*v*v;c.globalAlpha=(1-v)*k;c.fillStyle=i%2?C[3]:C[2];c.fillRect(xx,yy,2/Math.max(.6,s),2/Math.max(.6,s))}}
  c.restore();c.globalAlpha=1;elGlow(t,E.rgb,f,.85+.15*Math.sin(T*2.2))}
/* ---------- III · la ronce : deux tiges épineuses montent en hélice autour du fût (derrière puis devant), entrent dans la baie, gagnent le toit ---------- */
function elRonce(c,t,f){const E=EL_T.ronce,C=E.c,{x,y,s,n}=t,p=spire(n),h=(n%3)*5,b=elBump(n),k=vcl(f/VFX_T.fire.base),big=vcl((f-.6)/.4);
  const top=8+(E.reach[0]-8)*vcl(k)+(E.reach[1]-E.reach[0])*big,sq=1-.035*Math.sin(T*1.4)+.14*b;
  c.save();c.translate(x,y);c.scale(s,s);
  const vine=i=>{const fr=new Path2D(),bk=new Path2D(),th=[];let pf=0,pb=0,j=0;for(let yy=8;yy>=top;yy-=2.5,j++){const u=(8-yy)/(8-top),a=i*Math.PI+(8-yy)*E.turns+Math.sin(T*.8+yy*.05)*.07*(.3+u),X=(elHw(yy,h)+3.2)*sq,xx=Math.sin(a)*X,front=Math.cos(a)>-.12;
      if(front){pf?fr.lineTo(xx,yy):fr.moveTo(xx,yy);pf=1;pb=0;if(j%E.every===2)th.push([xx,yy,Math.sin(a)>=0?1:-1,1-u])}else{pb?bk.lineTo(xx,yy):bk.moveTo(xx,yy);pb=1;pf=0}}return{fr,bk,th}};
  const V=[vine(0),vine(1)],st=(pa,col,w,ox,oy)=>{c.save();c.translate(ox||0,oy||0);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(pa);c.restore()};
  /* derrière : les tiges qui passent dans le dos de la tour débordent de la silhouette */
  c.save();c.clip(elOut(p),'evenodd');V.forEach(v=>{st(v.bk,C[0],E.w[0]*1.05);st(v.bk,C[1],E.w[0]*.5,-.5,-.5)});c.restore();
  /* la pierre verdit, la baie garde la lueur du chapitre */
  c.save();c.clip(p);c.fillStyle='rgba(111,138,53,'+(.16*k)+')';c.fillRect(-30,top-6,60,20-top);c.restore();
  c.save();c.clip(P2.win);c.fillStyle='#1a2410';c.fill(P2.win);c.globalAlpha=.5*k*(.75+.25*Math.sin(T*1.8));c.fillStyle='#b9cf5a';c.fill(P2.win);c.globalAlpha=1;
  if(top<-100){const g=vcl((-100-top)/20);st(new Path2D('M-10 -97Q-2 -104 2 -112Q5 -118 '+(1+3*Math.sin(T*.9))+' '+(-112-8*g)),C[0],3.4);st(new Path2D('M10 -99Q4 -103 0 -100'),C[0],2.8)}c.restore();
  c.globalAlpha=.5*k;c.fillStyle='#b9cf5a';c.fill(P2.slit);c.globalAlpha=1;
  elBell(c,n,'#0d120a');
  /* devant : tige sombre, corps, liseré clair côté lune, épines */
  const side=x<W/2?1:-1;V.forEach(v=>{st(v.fr,C[0],E.w[0]);st(v.fr,C[1],E.w[0]*.62,side*.5,-.4);st(v.fr,C[2],E.w[0]*.2,side*1.5,-1.1);
    v.th.forEach(([tx,ty,sd,u])=>{const z=E.thorn*(.6+.4*u);c.fillStyle=C[1];c.beginPath();c.moveTo(tx,ty-z*.45);c.lineTo(tx+sd*z*1.5,ty-z*1.1);c.lineTo(tx,ty+z*.45);c.closePath();c.fill();c.fillStyle=C[3];c.beginPath();c.moveTo(tx+sd*z*.7,ty-z*.72);c.lineTo(tx+sd*z*1.5,ty-z*1.1);c.lineTo(tx+sd*z*.8,ty-z*.35);c.closePath();c.fill()})});
  /* racines au pied, feuilles qui tombent */
  [[-24,6,-34,-6,-40,4],[22,5,34,-8,42,2],[-8,7,-16,14,-28,12]].forEach(q=>{const d=new Path2D('M'+q[0]+' '+q[1]+'Q'+q[2]+' '+q[3]+' '+q[4]+' '+q[5]);c.globalAlpha=k;st(d,C[0],4.2);st(d,C[1],2,0,-.6)});c.globalAlpha=1;
  {const r=rnd(61);for(let i=0;i<E.leaves;i++){const v=((T/4.2+r())%1),xx=(r()-.5)*56+Math.sin(T*1.2+i*2)*5,yy=top+10+v*(-top)*.9,z=2.6/Math.max(.6,s)*.8;c.globalAlpha=Math.sin(v*Math.PI)*k;c.fillStyle=i%2?C[3]:C[2];c.save();c.translate(xx,yy);c.rotate(T*1.5+i);c.beginPath();c.moveTo(-z,0);c.lineTo(0,-z*.5);c.lineTo(z,0);c.lineTo(0,z*.5);c.closePath();c.fill();c.restore()}}
  c.restore();c.globalAlpha=1;elGlow(t,E.rgb,f,.6)}
const EL_FN={eau:elEau,ronce:elRonce};
function elDraw(c,t){const n=t.n,st=shown[n],fn=EL_FN[VFX_T.el[n]];if(!fn)return false;const T0=T;if(rm())T=0;
  try{if(st==='play'){fn(c,t,vfxF(n,st));return true}if(st==='done'){lit(c,t);const f=vfxF(n,st);if(f>.01)fn(c,t,f);return true}}finally{T=T0}return false}
/* vue : avancée vers la tour pendant la seconde d'« Entrer » */
function vfxBase(){const E=vfx.enter;if(!E){cx.setTransform(1,0,0,1,0,0);return}
  const t=geo.towers[E.n-1],z=1+VFX_T.enter.zoom*vsm((T-E.at)/S.leave),bx=t.x*D,by=(t.y-108*t.s)*D;cx.setTransform(z,0,0,z,bx-bx*z,by-by*z)}
/* sans geste : l'étincelle part de la lanterne vers la tour qui souffre */
function vfxIdle(){if(rm()||vfx.spark||leaving||card||setOpen||tutoOpen||featOpen||!$('gate').hidden)return;
  const n=Object.keys(VFX_T.el).map(Number).find(n=>shown[n]==='play');if(!n)return;const K=VFX_T.spark;if(!vfx.idle)vfx.idle=T;{const t=geo.towers[n-1];face=t.x<geo.vp.x?-1:1}
  if(vfx.next>=K.count)return;const due=vfx.idle+K.first+vfx.next*K.every;if(T>=due){vfx.next++;vfx.spark={n,at:T,dur:K.dur,quiet:false}}}
function vfxTop(){if(!geo)return;vfxIdle();vfxSpark(cx);
  const E=vfx.enter;let a=0;if(E)a=Math.max(a,vcl(((T-E.at)/S.leave-(1-VFX_T.enter.fade))/VFX_T.enter.fade));
  if(a>0){cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=a;cx.fillStyle='#05060b';cx.fillRect(0,0,cv.width,cv.height);cx.globalAlpha=1}}
/* panneaux et carte qui glissent (LB.fx.glide, lot 3 VFX) : l'entrée de la carte reste celle du lot 1 */
['hset','htuto','hfeat'].forEach(id=>LB.fx.glide($(id)));LB.fx.glide($('hcard'),{noIn:true});
const vfxPoke=()=>{vfx.idle=performance.now()/1000;vfx.next=0};
addEventListener('pointerdown',vfxPoke,true);addEventListener('keydown',vfxPoke,true);
function vfxCardIn(hc,n){hc.classList.remove('vfx-in','vfx-out');if(rm())return;vfx.react[n]=performance.now()/1000;void hc.offsetWidth;hc.classList.add('vfx-in')}
function vfxFresh(n,at){if(rm())return;vfx.wire[n]=at+VFX_T.wire.delay;delete vfx.wireDone[n]}
function vfxEnter(n){if(rm())return;const now=performance.now()/1000;vfx.enter={n,at:now};vfx.spark={n,at:now,dur:S.leave*VFX_T.enter.spark,quiet:true};
  $('hcard').classList.remove('vfx-in');$('hcard').classList.add('vfx-out');$('hub').classList.add('vfx-leave')}

/* ===== Hub revu : tours et rempart au rendu du C1 (masse mate, assises, touches au pinceau clippées, liseré clair côté lune).
   Même idée qu'avant : six clochers en ellipse, fût effilé, galerie, baie de la cloche, toit en pointe courbe, sur leur rocher. ===== */
const P2={win:new Path2D('M-9 -95V-112Q-9 -122 0 -122Q9 -122 9 -112V-95Z'),slit:new Path2D('M-2.5 -38V-54Q0 -59 2.5 -54V-38Z'),
  base:new Path2D('M-31 5L-14 1L8 6L29 2L41 20L37 27L52 44L62 66H-58L-47 40L-51 33L-40 22Z')};
function spire(n){const h=(n%3)*5,p=new Path2D();p.moveTo(-27,8);p.lineTo(-26,-4);p.lineTo(-21,-7);p.lineTo(-15,-80);p.lineTo(-22,-86);p.lineTo(-22,-92);p.lineTo(-15,-93);p.lineTo(-15,-122);p.lineTo(-20,-125);p.lineTo(-20,-128);
  p.quadraticCurveTo(-6,-141,-1.5,-170-h);p.lineTo(0,-178-h);p.lineTo(1.5,-170-h);p.quadraticCurveTo(6,-141,20,-128);
  p.lineTo(20,-125);p.lineTo(15,-122);p.lineTo(15,-93);p.lineTo(22,-92);p.lineTo(22,-86);p.lineTo(15,-80);p.lineTo(21,-7);p.lineTo(26,-4);p.lineTo(27,8);p.closePath();return p}
/* assises : rangs de pierres arrondies, claires ou sombres, à faible opacité (comme le tablier du pont du C1) */
function vfxCourses(c,r,x0,x1,y0,y1,hh,wmin,wvar,light,dark,k){k=k==null?1:k;for(let y=y0;y>y1;y-=hh){let x=x0-r()*wmin;while(x<x1){const w=wmin+r()*wvar;c.fillStyle='rgba('+(r()<.5?light:dark)+','+((.03+r()*.1)*k).toFixed(3)+')';
    c.beginPath();c.roundRect(x+.5,y-hh+.5,w-1,hh-1,1.4);c.fill();x+=w}}}
function paintTowers(){const [L,c]=layer(),tw=geo.towers,u=geo.cen.u,B=LB.da.brush;paths();
  for(let i=0;i<tw.length;i++){const a=tw[i],b=tw[(i+1)%tw.length],on=shown[a.n]==='done'&&LB.CH_COL[a.n]&&!vfxHold(a.n);c.strokeStyle=on?'rgba('+rgbOf(LB.CH_COL[a.n])+',.55)':'rgba(220,228,250,.1)';c.lineWidth=on?1.8:1.2;
    c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo((a.x+b.x)/2,(a.y+b.y)/2+10*u,b.x,b.y);c.stroke()}
  for(const t of [...tw].sort((a,b)=>a.y-b.y)){const {x,y,s,depth,n}=t,body=mix('#46506f','#0f1322',.45+.5*depth),hi=mix(body,'#7f8bb0',.22),side=x<W/2?1:-1,p=spire(n),r=rnd(40+n*7),h=(n%3)*5;
    c.save();c.translate(x,y);c.scale(s,s);
    /* rocher : masse qui se perd dans la brume, touches claires côté lune, sombres de l'autre */
    const gr=c.createLinearGradient(0,0,0,66);gr.addColorStop(0,body);gr.addColorStop(.55,mix(body,'#181e32',.5));gr.addColorStop(1,'rgba(24,30,50,0)');c.fillStyle=gr;c.fill(P2.base);
    c.save();c.clip(P2.base);
    B(c,null,[side>0?0:-60,0,60,20],6,'rgba(200,212,245,'+(.05+.07*depth)+')',n*11,1.1,22,4);B(c,null,[side>0?-60:0,0,60,22],6,'rgba(4,6,16,.28)',n*13,2,24,5);
    c.strokeStyle='rgba(222,230,250,'+(.18+.25*depth)+')';c.lineWidth=1;c.beginPath();c.moveTo(-31,5);c.lineTo(-14,1);c.lineTo(8,6);c.lineTo(29,2);c.stroke();c.restore();
    /* liseré clair tourné vers la lune, puis la masse */
    c.save();c.translate(side*2.2,-.6);c.fillStyle='rgba(222,230,250,'+(.35+.4*depth)+')';c.fill(p);c.restore();
    const bg=c.createLinearGradient(0,-178,0,8);bg.addColorStop(0,hi);bg.addColorStop(.5,body);bg.addColorStop(1,mix(body,'#090c16',.35));c.fillStyle=bg;c.fill(p);
    c.save();c.clip(p);
    c.fillStyle='rgba(2,4,14,.34)';c.fillRect(side>0?-30:2,-190,28,200);                       // versant à l'ombre
    vfxCourses(c,r,-28,28,8,-128,10.5,9,10,'170,184,222','4,6,18',.6+.6*depth);                               // assises
    B(c,null,[side>0?-2:-26,-128,28,136],12,'rgba(205,216,246,'+(.06+.08*depth)+')',n*17,1.5,16,2.6);   // touches claires
    B(c,null,[side>0?-26:-2,-128,28,136],10,'rgba(4,6,16,.3)',n*19,1.7,18,3.2);                        // touches sombres
    c.fillStyle='rgba(4,6,16,.42)';c.beginPath();c.rect(-30,-190,60,62);c.fill();                // toit plus sombre que la pierre
    c.strokeStyle='rgba(200,212,245,'+(.1+.12*depth)+')';c.lineWidth=.8;for(let i=0;i<4;i++){const yy=-133-i*9,w=17-i*4.6;c.beginPath();c.moveTo(-w,yy);c.quadraticCurveTo(0,yy+3,w,yy);c.stroke()}
    c.fillStyle='rgba(2,4,14,.4)';c.fillRect(-24,-86,48,3);c.fillRect(-22,-125,44,2.4);         // ombre sous la galerie et sous l'égout
    c.fillStyle='rgba(226,234,252,'+(.3+.3*depth)+')';c.fillRect(-24,-92.6,48,1.1);c.fillRect(-22,-128.4,44,1);c.fillRect(-28,-4.6,56,1);   // arêtes éclairées
    c.restore();
    /* baie de la cloche et meurtrière : creux sombres, jambage éclairé */
    c.fillStyle='#060811';c.fill(P2.win);c.fill(P2.slit);
    c.save();c.clip(P2.win);c.strokeStyle='rgba(200,212,245,'+(.2+.25*depth)+')';c.lineWidth=1.6;c.translate(-side*1.2,0);c.stroke(P2.win);c.restore();
    if(shown[n]==='soon'&&LB.CH_COL[n]){c.strokeStyle=LB.CH_COL[n];c.lineWidth=1.6;c.stroke(P2.win)}
    c.restore()}
  twL=L}
function lit(c,t){const {x,y,s,n}=t,st=shown[n],col=LB.CH_COL[n]||'#8a8a9a',a=lightOf(n,st),sel=card===n,SW=HUB_T.swing;
  c.save();c.translate(x,y);c.scale(s,s);
  if(a>0){c.save();c.globalAlpha=a;c.fillStyle=col;c.fill(P2.win);c.fill(P2.slit);c.restore()}
  const sw=!rm()&&ringAt[n]!=null?Math.sin((T-ringAt[n])*SW.speed)*SW.amp*Math.max(0,1-(T-ringAt[n])/SW.dur):0;
  c.translate(0,-118);c.rotate(sw);c.fillStyle=a>0?'#141a2c':'#2c3450';c.fill(P.bell);c.restore();
  if(a>0)glow(c,x,y-108*s,(sel?105:75)*s,rgbOf(col),(sel?.85:.6)*a);
  if(st==='done')glow(c,x,y,60*s,rgbOf(col),.25*a)}
/* rempart : le Veilleur est sur le chemin de ronde (dalles à arête éclairée), le parapet crénelé passe derrière lui, pierres ébréchées */
function paintFg(){const [L,c]=layer(),vp=geo.vp,top=vp.y,m=Math.max(46*vp.s,40),r=rnd(57),B=LB.da.brush,wh=m*.46,mh=m*.36,bk=top-m*.2,fr=Math.min(H-6,top+m*.24),wt=bk-wh,lis='rgba(206,218,248,';
  /* parapet : mur bas et merlons d'un seul tenant */
  const pa=new Path2D();pa.moveTo(-20,bk+2);pa.lineTo(-20,wt);let x=-m*(.3+r()*.5);const tops=[];
  while(x<W+m){const w=m*(.85+r()*.35),g=m*(.55+r()*.25),hh=mh*(r()<.18?.35+r()*.3:.92+r()*.16),c1=r()<.45?m*(.08+r()*.14):0,c2=r()<.35?m*(.08+r()*.12):0;
    pa.lineTo(x,wt);pa.lineTo(x,wt-hh+c1);pa.lineTo(x+c1,wt-hh);pa.lineTo(x+w-c2,wt-hh);pa.lineTo(x+w,wt-hh+c2*1.3);pa.lineTo(x+w,wt);tops.push([x+c1,x+w-c2,wt-hh],[x+w,x+w+g,wt]);x+=w+g}
  pa.lineTo(W+20,wt);pa.lineTo(W+20,bk+2);pa.closePath();
  const g1=c.createLinearGradient(0,wt-mh,0,top);g1.addColorStop(0,'#1d2338');g1.addColorStop(1,'#0b0e19');c.fillStyle=g1;c.fill(pa);
  c.save();c.clip(pa);vfxCourses(c,r,-10,W+10,bk+2,wt-mh-2,m*.28,m*.5,m*.5,'150,165,210','2,4,14',.7);
  B(c,null,[0,wt-mh,W,wh+mh],Math.round(W/24),lis+'.07)',71,.3,m*.4,3.5);B(c,null,[0,wt-mh,W,wh+mh],Math.round(W/22),'rgba(2,4,12,.35)',73,1.2,m*.4,5);c.restore();
  c.fillStyle=lis+'.42)';for(const [a,b,y] of tops)c.fillRect(a,y,b-a,1.5);
  /* chemin de ronde : le dessus des dalles (du pied du parapet bk au bord fr, le Veilleur est posé dessus), puis la face avant */
  const g2=c.createLinearGradient(0,bk,0,fr);g2.addColorStop(0,'#1a2036');g2.addColorStop(1,'#272e49');c.fillStyle=g2;c.fillRect(0,bk,W,fr-bk);
  c.fillStyle='rgba(2,4,12,.5)';c.fillRect(0,bk,W,2.2);                                            // ombre au pied du parapet
  {let x=-r()*m;const sl=(fr-bk)*.9;while(x<W+m){const w=m*(1.1+r()*.9),dx=(x-W/2)/W*sl*2.2;c.strokeStyle='rgba(2,4,12,.5)';c.lineWidth=1.2;c.beginPath();c.moveTo(x,bk+2);c.lineTo(x+dx,fr);c.stroke();
      c.strokeStyle=lis+'.1)';c.lineWidth=1;c.beginPath();c.moveTo(x+1.4,bk+2);c.lineTo(x+dx+1.4,fr);c.stroke();x+=w}}
  c.fillStyle='rgba(2,4,12,.42)';c.beginPath();c.ellipse(vp.x-6*vp.s,top+1,46*vp.s,Math.max(2.5,(fr-bk)*.2),0,0,TAU);c.fill();   // ombre du Veilleur sur les dalles
  const g3=c.createLinearGradient(0,fr,0,H);g3.addColorStop(0,'#10141f');g3.addColorStop(1,'#06080f');c.fillStyle=g3;c.fillRect(0,fr,W,H-fr);
  if(H-fr>m*.3){c.save();c.beginPath();c.rect(0,fr,W,H-fr);c.clip();vfxCourses(c,r,-10,W+10,H+4,fr+2,m*.3,m*.6,m*.7,'120,135,180','2,4,14',.5);c.restore()}
  c.fillStyle=lis+'.5)';c.fillRect(0,fr,W,1.6);c.fillStyle='rgba(2,4,12,.55)';c.fillRect(0,fr+1.6,W,2);
  fgL=L}

/* ===== Décor vivant (essai, bouton « Décor vivant ») : fond repeint au pinceau et vie à bas coût (sprites recopiés, aucun dégradé ni canvas par image). ===== */
const LIFE_T={
  stars:{n:16,f:[.6,1.6]},                               // étoiles qui scintillent
  clouds:[[.30,.42,5,.6],[.58,.5,8,.7],[.8,.36,3.5,.5]], // nuages mats devant la lune : hauteur (part de l'horizon), largeur (part de l'écran), vitesse (px/s), opacité
  mist:[[.07,.07,5,.11,0],[.27,.09,9,.1,0],[.385,.1,14,.12,1]],   // brume qui dérive : y (part de la hauteur sous l'horizon), épaisseur, vitesse, opacité, devant les tours (1)
  birds:{n:5,every:17,dur:10,size:5,flap:8},             // un vol d'oiseaux au loin, de temps en temps
  flag:{len:15,h:5.5,f:5,amp:2.2}                        // fanion au sommet de chaque tour
};
const lifeOn=()=>!rm();
let lifeCloud=null;LB.mem.onLost(()=>{lifeCloud=null});
function lifeSprites(){if(lifeCloud)return;const e=LB.da.mk(320,96),q=e.getContext('2d'),r=rnd(5),sh=new Path2D();
  for(let i=0;i<9;i++){const x=30+i*32+r()*14,rx=30+r()*26,ry=12+r()*16*Math.sin((i+.5)/9*Math.PI);sh.ellipse(x,62,rx,ry,0,0,TAU)}
  q.save();q.beginPath();q.rect(0,0,320,66);q.clip();q.fillStyle='#262d4a';q.fill(sh);q.clip(sh);
  LB.da.brush(q,null,[0,30,320,20],26,'rgba(214,224,250,.3)',3,.05,40,3);LB.da.brush(q,null,[0,50,320,18],20,'rgba(6,8,22,.4)',4,.05,46,5);q.restore();
  q.globalCompositeOperation='destination-out';const g=q.createLinearGradient(0,0,320,0);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.18,'rgba(0,0,0,0)');g.addColorStop(.82,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,1)');q.fillStyle=g;q.fillRect(0,0,320,96);
  lifeCloud=e}
/* fond repeint : même ciel, même lune, mêmes crêtes ; en plus, touches au pinceau dans chaque masse, liseré de lune sur les crêtes, lune peinte */
function paintBg(){const [L,c]=layer(),hz=geo.hz,cen=geo.cen,g=c.createLinearGradient(0,0,0,H),B=LB.da.brush;
  g.addColorStop(0,'#070a16');g.addColorStop(hz/H*.55,'#232b4a');g.addColorStop(hz/H,'#4a5576');g.addColorStop(Math.min(.9,hz/H+.2),'#2a3150');g.addColorStop(1,'#0e1120');c.fillStyle=g;c.fillRect(0,0,W,H);
  B(c,null,[0,hz*.4,W,hz*.55],Math.round(W/60),'rgba(150,165,210,.045)',41,.03,W*.22,7);          // ciel : longues touches horizontales
  const r=rnd(7);c.fillStyle='#f0e8df';for(let i=0;i<110;i++){c.globalAlpha=.1+r()*.42;const z=r()<.9?1.2:2;c.fillRect(r()*W,r()*r()*hz*.95,z,z)}c.globalAlpha=1;
  const mr=Math.min(W,H)*.21,my=hz-mr*.15;glow(c,W/2,my,mr*3.4,'200,212,240',.5);
  const mg=c.createLinearGradient(0,my-mr,0,my+mr);mg.addColorStop(0,'#fbfaf4');mg.addColorStop(1,'#c3cbe0');c.fillStyle=mg;const mp=new Path2D();mp.arc(W/2,my,mr,0,TAU);c.fill(mp);
  c.save();c.clip(mp);c.fillStyle='rgba(120,134,172,.22)';[[-.35,-.2,.28],[.3,.1,.2],[-.05,.35,.16],[.15,-.45,.1]].forEach(([x,y,s])=>{c.beginPath();c.ellipse(W/2+x*mr,my+y*mr,s*mr,s*mr*.7,.4,0,TAU);c.fill()});
  B(c,null,[W/2-mr,my-mr*.2,mr*2,mr*1.2],Math.round(mr*.12),'rgba(110,124,170,.09)',9,.2,mr*.5,mr*.09);c.restore();
  const R=(base,amp,seed,col,k)=>{ridge(c,base,amp,seed,col);c.save();c.clip();
    B(c,null,[0,base-amp*1.2,W,amp*2.2],Math.round(W/46),'rgba(206,218,248,'+(.055*k)+')',seed*3,.16,amp*2.6,4);B(c,null,[0,base,W,amp*4],Math.round(W/40),'rgba(6,8,22,'+(.13*k)+')',seed*5,.12,amp*3.2,8);c.restore();
    c.strokeStyle='rgba(214,224,250,'+(.26*k)+')';c.lineWidth=1.2;c.stroke()};
  R(hz+H*.02,H*.045,11,'#444e6e',.7);mist(c,hz+H*.05,H*.07,.14,3);
  R(hz+H*.09,H*.04,23,'#323a58',.85);mist(c,hz+H*.12,H*.08,.1,5);
  R(hz+H*.17,H*.025,31,'#222942',1);mist(c,cen.y-H*.05,H*.1,.09,9);
  R(cen.y+H*.17,H*.03,47,'#161b2e',1);mist(c,cen.y+H*.16,H*.1,.07,13);bgL=L}
function lifePuffs(c,[yk,hk,sp,a],seed){const r=rnd(seed),y=geo.hz+H*yk,h=H*hk,sprt=sprite('176,190,222'),span=W*1.6;c.globalAlpha=a;
  for(let i=0;i<7;i++){const w=W*(.2+r()*.24),x=((r()*span+T*sp*(.7+r()*.6))%span)-W*.3,hh=h*(.7+r()*.8);c.drawImage(sprt,x-w/2,y+(r()-.5)*h-hh/2,w,hh)}c.globalAlpha=1}
/* derrière les tours : étoiles, nuages devant la lune, oiseaux, brumes lointaines (appelé en pixels d'écran, d'où le scale) */
function vfxLife0(){if(!lifeOn()||!geo)return;const c=cx,L=LIFE_T,hz=geo.hz,u=geo.cen.u;lifeSprites();c.save();c.scale(D,D);
  {const r=rnd(77);c.fillStyle='#f4eee2';for(let i=0;i<L.stars.n;i++){const x=r()*W,y=r()*r()*hz*.9,f=L.stars.f[0]+r()*L.stars.f[1];c.globalAlpha=.25+.55*(.5+.5*Math.sin(T*f+i*2.1));c.fillRect(x,y,2,2)}c.globalAlpha=1}
  L.clouds.forEach(([yk,wk,sp,a],i)=>{const w=W*wk,h=w*.3,span=W+w*1.4,x=((i*span*.37+T*sp)%span)-w*1.2;c.globalAlpha=a;c.drawImage(lifeCloud,x,hz*yk-h*.6,w,h)});c.globalAlpha=1;
  {const K=L.birds,tt=T%K.every;if(tt<K.dur){const k=tt/K.dur,dir=Math.floor(T/K.every)%2?-1:1,bx=dir>0?-40+k*(W+80):W+40-k*(W+80),by=hz*(.5-.16*Math.sin(k*Math.PI));
      c.strokeStyle='rgba(12,15,30,.85)';c.lineWidth=Math.max(1.2,1.4*u);c.lineCap='round';
      for(let i=0;i<K.n;i++){const x=bx-dir*(i*13+(i%2)*5)*u,y=by+((i*7)%11-5)*u*1.6+Math.sin(T*1.3+i)*2,z=K.size*u*(.8+(i%3)*.15),a=.25+.5*Math.sin(T*K.flap+i*1.7);
        c.beginPath();c.moveTo(x-z,y-z*a);c.quadraticCurveTo(x-z*.4,y-z*.1,x,y);c.quadraticCurveTo(x+z*.4,y-z*.1,x+z,y-z*a);c.stroke()}}}
  L.mist.forEach((m,i)=>{if(!m[4])lifePuffs(c,m,20+i*9)});c.restore()}
/* devant les tours : fanions au vent, brume basse qui passe sur les rochers */
function vfxLife1(c){if(!lifeOn())return;const F=LIFE_T.flag;
  for(const t of geo.towers){const {x,y,s,n}=t,h=(n%3)*5,col=shown[n]!=='closed'&&LB.CH_COL[n]?LB.CH_COL[n]:'#4a5478',w1=Math.sin(T*F.f+n*1.9)*F.amp,w2=Math.sin(T*F.f*1.3+n*1.9+1.4)*F.amp;
    c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#0d101c';c.lineWidth=1.1;c.beginPath();c.moveTo(0,-176-h);c.lineTo(0,-192-h);c.stroke();
    c.globalAlpha=shown[n]==='closed'?.7:.9;c.fillStyle=col;c.beginPath();c.moveTo(.5,-192-h);c.quadraticCurveTo(F.len*.5,-192-h+w1,F.len,-189-h+w2);c.quadraticCurveTo(F.len*.5,-189-h+w1*.8+F.h*.5,.5,-192-h+F.h);c.closePath();c.fill();
    c.fillStyle='rgba(4,6,18,.35)';c.beginPath();c.moveTo(.5,-190-h+F.h*.6);c.quadraticCurveTo(F.len*.5,-189-h+w1*.8+F.h*.5,F.len,-189-h+w2);c.quadraticCurveTo(F.len*.5,-188-h+w1+F.h*.5,.5,-192-h+F.h);c.closePath();c.fill();c.restore();c.globalAlpha=1}
  LIFE_T.mist.forEach((m,i)=>{if(m[4])lifePuffs(c,m,20+i*9)})}
/* boucle : la prochaine image est toujours demandée d'abord, et un dessin qui échoue (calque vide, exception) ne l'arrête jamais */
let drawnAt=0,wdAt=0;   // dernier instant (performance.now) d'une image dessinée en entier
function frame(now){T=now/1000;if(now-wdAt>1000){wdAt=now;try{watchdog()}catch(e){}}if(stale){stale=false;geo=null;try{layout()}catch(e){}}if(!geo||!bgL||!twL||!fgL)return;try{draw()}catch(e){}}
function draw(){const R=rm(),cen=geo.cen;
  cx.globalAlpha=1;vfxBase();cx.drawImage(bgL,0,0);vfxLife0();cx.drawImage(twL,0,0);cx.scale(D,D);vfxLife1(cx);vfxWire(cx);
  const k=R?.5:.5+.5*Math.sin(T*TAU/HUB_T.beat);glow(cx,cen.x,cen.y,26*cen.u,'255,255,255',.08+.14*k);   // VII
  cx.fillStyle='rgba(255,255,255,'+(.2+.3*k)+')';cx.beginPath();cx.arc(cen.x,cen.y,Math.max(2,2.6*cen.u),0,TAU);cx.fill();
  for(const t of geo.towers)vfxLit(cx,t);
  if(!R){const M=HUB_T.motes,r=rnd(99);cx.fillStyle='#cfdaf5';for(let i=0;i<M.n;i++){const x=r()*W,sp=M.speed[0]+r()*M.speed[1],y=H-((r()*H+T*sp)%(H*.75));
    cx.globalAlpha=M.a[0]+M.a[1]*r();cx.fillRect(x+Math.sin(T*.6+i)*M.sway,y,2,2)}cx.globalAlpha=1}
  vfxBase();cx.drawImage(fgL,0,0);cx.scale(D,D);
  const vp=geo.vp,S2=vp.s;glow(cx,vp.x+face*60*S2,vp.y-140*S2,120*S2,rgbOf(LB.BRAND.lantern),.5);   // le Veilleur, lanterne levée
  cx.save();cx.translate(vp.x,vp.y);cx.scale(face*S2,S2);LB.drawWatcher(cx,0,0,'idle',T,{glow:1,breath:!R,far:face<0});cx.restore();
  vfxTop();drawnAt=performance.now()}
/* ---------- figure : un bouton transparent par tour, posé sur son dessin (layout) ---------- */
const tw={};let shown={},card=0,leaving=false,feast=0;
function build(){const fig=$('fig'),core=$('core');
  for(let n=1;n<=HUB_T.towers;n++){const b=document.createElement('button');b.type='button';b.className='tw';b.dataset.n=n;
    const col=LB.CH_COL[n];if(col){b.style.setProperty('--c',col);b.style.setProperty('--cr',rgbOf(col))}
    b.addEventListener('click',e=>{e.stopPropagation();open(n)});fig.insertBefore(b,core);tw[n]=b}}
/* applique un état aux tours (st : n -> état) ; le plan des tours est redessiné s'il a changé */
function apply(st){const was=JSON.stringify(shown);shown=st;
  for(let n=1;n<=HUB_T.towers;n++){const b=tw[n],s=st[n],on=s!=='closed',c=CH(n);
    for(const k of ['closed','play','done','soon'])b.classList.toggle(k,k===s);
    b.disabled=!on;b.tabIndex=on?0:-1;
    if(on){b.removeAttribute('aria-hidden');b.setAttribute('aria-label',LB.chapterName(n,c.title))}else{b.setAttribute('aria-hidden','true');b.removeAttribute('aria-label')}}
  if(geo&&was!==JSON.stringify(st))paintTowers()}
/* une tour sonne : sa cloche, son balancement, son éclat (.ring) ; fresh : elle vient d'être fêtée (fondu de sa lumière) */
function chime(n,delay,fresh){bell(n,delay);const b=tw[n],at=performance.now()/1000+(delay||0);if(fresh){lightAt[n]=at;vfxFresh(n,at)}if(!b||LB.motion.reduced())return;ringAt[n]=at;
  setTimeout(()=>{b.classList.remove('ring');void b.offsetWidth;b.classList.add("ring")},(delay||0)*1000)}
/* arrivée (après « Commencer » ou au retour d'un chapitre) : les tours terminées pas encore fêtées s'allument devant le joueur avec
   leur cloche, puis sont marquées fêtées (lb-hub-lit) ; celles déjà fêtées sont déjà allumées, sans animation */
function feastStates(){const lit=readLit();return states(n=>lit.includes(n))}
function celebrate(){const now=states(),before=feastStates(),fresh=doneOf(now).filter(n=>before[n]!=='done'),id=++feast;
  LB.store.set(LIT,JSON.stringify(doneOf(now)));
  if(!fresh.length){apply(now);return}
  apply(before);setTimeout(()=>{if(id!==feast||leaving)return;fresh.forEach((n,i)=>chime(n,i*HUB_T.light.gap,true));apply(now);if(card)open(card,true)},HUB_T.light.delay*1000)}
/* ---------- carte ---------- */
function open(n,quiet){const s=shown[n],c=CH(n);if(!c||s==='closed'||leaving)return;
  const hc=$('hcard'),col=LB.CH_COL[n]||'#8a8a9a';if(card&&tw[card])tw[card].classList.remove('sel');card=n;tw[n].classList.add('sel');if(!quiet)chime(n,0);
  if(geo){const t=geo.towers[n-1];face=t.x<geo.vp.x?-1:1}
  hc.style.setProperty('--c',col);hc.style.setProperty('--cr',rgbOf(col));hc.style.setProperty('--lis',LB.CH_LIS[n]||col);   // carte : --lis du chapitre, nom à sa couleur
  $('hcName').textContent=c.title;
  hc.classList.toggle('soon',!!c.soon);$('hcSoon').hidden=!c.soon;$('hcSoon').textContent=LB._('Coming soon','À venir');
  $('hcGo').hidden=!!c.soon;$('hcGo').disabled=false;hc.setAttribute('aria-label',LB.chapterName(n,c.title));hc.hidden=false;placeCard();if(!quiet)vfxCardIn(hc,n);
  if(!quiet)try{(c.soon?hc:$('hcGo')).focus({preventScroll:true})}catch(e){}}
function close(focus){if(!card)return;const n=card;card=0;tw[n].classList.remove('sel');$('hcard').hidden=true;if(focus)try{tw[n].focus({preventScroll:true})}catch(e){}}
/* Entrer : cloche et souffle, l'ambiance s'éteint, le chapitre s'ouvre après HUB_T.snd.leave s (une seule fois) */
function enter(){const c=CH(card);if(!c||c.soon||leaving)return;leaving=true;$('hcGo').disabled=true;
  bell(card,0,S.enter);soon(()=>{if(!LB.audio.has('souffle'))return false;const ctx=LB.audio.ctx;if(ctx)LB.audio.play('souffle',{vol:S.breath.vol,when:ctx.currentTime+S.breath.delay});return true});
  amb.stop();vfxEnter(card);setTimeout(()=>{location.href=c.path+'?from='+LB.HUB.from},S.leave*1000)}
/* carte d'entrée : à côté de la tour choisie (pointe vers elle) : en dessous, sinon au-dessus, sinon sur un côté ; dans l'écran ; jamais
   sur une tour ni sur le point central. Pour chaque place, la position la plus proche de la tour (la carte glisse, la pointe restant
   sur la carte) qui ne recouvre ni les zones des tours et du centre, ni (en priorité) les boutons et le titre. */
function placeCard(){const hc=$('hcard'),T=HUB_T.card;if(!card||hc.hidden)return;
  const box=e=>{const q=e.getBoundingClientRect();return{l:q.left,t:q.top,r:q.right,b:q.bottom}},wr=$('figwrap').getBoundingClientRect(),W=innerWidth,H=innerHeight,m=T.edge,
    tip=T.tip*Math.SQRT1_2,sat=parseFloat(getComputedStyle($('hhead')).paddingTop)||0,me=box(tw[card]),tx=(me.l+me.r)/2,my=(me.t+me.b)/2,
    rg=document.createRange();rg.selectNodeContents($('brand'));let cw=0,ch=0;
  const zones=[...document.querySelectorAll('.tw,#core')].map(box),
    boxes=[...document.querySelectorAll('#langs button,#ver,#setBtn,#tutoBtn,#featBtn')].map(box).concat([(q=>({l:q.left,t:q.top,r:q.right,b:q.bottom}))(rg.getBoundingClientRect())]),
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
  const at=try_(false,true)||try_(true,true)||try_(false,false)||try_(true,false)||(form(false),{l:Math.min(W-m-cw,Math.max(m,tx-cw/2)),t:me.b+T.gap+tip,side:'below'});
  hc.style.left=Math.round(at.l-wr.left)+'px';hc.style.top=Math.round(at.t-wr.top)+'px';
  for(const s of ['up','left','right'])hc.classList.toggle(s,(s==='up'?'above':s==='left'?'right':'left')===at.side);   // .left : pointe à gauche (carte à droite de la tour)
  hc.style.setProperty('--tipX',Math.round(Math.min(cw-T.tipMin,Math.max(T.tipMin,tx-at.l)))+'px');
  hc.style.setProperty('--tipY',Math.round(Math.min(ch-T.tipMin,Math.max(T.tipMin,my-at.t)))+'px')}
/* ---------- réglages (SETTINGS_T) ---------- */
let setOpen=false,tutoOpen=false,tutoRender=null,featOpen=false,featHall=null;
function setRows(){const box=$('hsRows');box.innerHTML='';
  for(const S of SETTINGS_T){const row=document.createElement('div');row.className='hsrow';row.dataset.id=S.id;
    if(S.type==='hold'){row.innerHTML='<button type="button" class="hshold mlink" id="hs-'+S.id+'"><i class="gauge"></i><b></b><small></small></button>';hold(row.firstChild,S)}
    else if(S.type==='slider'){row.innerHTML='<span id="hsl-'+S.id+'"></span><div></div>';LB.slider.mount(row,S)}
    else{row.innerHTML='<span id="hsl-'+S.id+'"></span><div class="hsopts" role="group" aria-labelledby="hsl-'+S.id+'"></div>';
      const g=row.lastChild,opts=S.type==='toggle'?[[true,'On','Oui'],[false,'Off','Non']]:S.opts;
      for(const o of opts){const b=document.createElement('button');b.type='button';b.dataset.v=String(o[0]);b.addEventListener('click',()=>{S.set(o[0]);setSync()});g.appendChild(b)}}
    box.appendChild(row)}}
function setSync(){for(const S of SETTINGS_T){const row=document.querySelector('.hsrow[data-id="'+S.id+'"]');if(!row)continue;
  if(S.type==='hold'){row.querySelector('b').textContent=tx(S.label);row.querySelector('small').textContent=tx(S.hint);continue}
  row.firstChild.textContent=tx(S.label);if(S.type==='slider'){LB.slider.sync(row,S.get());continue}const v=String(S.get()),opts=S.type==='toggle'?[[true,'On','Oui'],[false,'Off','Non']]:S.opts;
  row.querySelectorAll('.hsopts button').forEach((b,i)=>{b.textContent=LB._(opts[i][1],opts[i][2]);b.setAttribute('aria-pressed',String(b.dataset.v===v))})}}
/* appui maintenu : la jauge se remplit en S.hold s ; relâcher (ou perdre le doigt, le focus) avant la fin annule ; un clic ne fait rien */
function hold(b,S){let t0=0,raf=0,on=false;const p=v=>b.style.setProperty('--p',v.toFixed(3));
  const stop=()=>{if(!on)return;on=false;cancelAnimationFrame(raf);b.classList.remove('on');p(0)};
  const tick=()=>{if(!on)return;const k=Math.min(1,(performance.now()-t0)/(S.hold*1000));p(k);if(k>=1){stop();S.run();return}raf=requestAnimationFrame(tick)};
  const go=()=>{if(on)return;on=true;t0=performance.now();b.classList.add('on');raf=requestAnimationFrame(tick)};
  b.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(x){}go()});
  for(const ev of ['pointerup','pointercancel','lostpointercapture','blur'])b.addEventListener(ev,stop);
  b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();if(!e.repeat)go()}});
  b.addEventListener('keyup',e=>{if(e.key==='Enter'||e.key===' ')stop()});
  b.addEventListener('contextmenu',e=>e.preventDefault())}
/* onglet Tuto : bloc partagé LB.tuto (shared/js/30-tuto.js), monté ici seulement ; ouvert, il referme les réglages et la carte */
function tuto(on){if(on===tutoOpen)return;tutoOpen=on;$('htuto').hidden=!on;$('tutoBtn').setAttribute('aria-expanded',String(on));
  if(on){tutoCatchUp();close(false);settings(false);feats(false);$('htuto').style.setProperty('--tutoB',Math.max(16,Math.round(innerHeight-$('tutoBtn').getBoundingClientRect().top+10))+'px');if(!tutoRender)tutoRender=LB.tuto.mount($('htList'));else tutoRender();try{$('htClose').focus({preventScroll:true})}catch(e){}}else try{$('tutoBtn').focus({preventScroll:true})}catch(e){}}
function settings(on){if(on===setOpen)return;setOpen=on;$('hset').hidden=!on;$('setBtn').setAttribute('aria-expanded',String(on));
  if(on){close(false);tuto(false);feats(false);setSync();try{$('hsClose').focus({preventScroll:true})}catch(e){}}else try{$('setBtn').focus({preventScroll:true})}catch(e){}}
/* hauts faits : carte ouverte sous le titre LumenBell (jamais par-dessus), carillon LB.feats.hall ; ouverte, elle referme les réglages, le tuto et la carte */
/* bouton des hauts faits : sans son libellé (cloche seule) s'il toucherait le titre LumenBell (téléphone en portrait) */
function featFit(){const b=$('featBtn');b.classList.remove('ico');const rg=document.createRange();rg.selectNodeContents($('brand'));
  const q=b.getBoundingClientRect(),t=rg.getBoundingClientRect();if(q.width&&t.width&&q.right+HUB_T.feats.gap>t.left&&q.top<t.bottom&&q.bottom>t.top)b.classList.add('ico')}
function featTop(){$('hfeat').style.setProperty('--ftop',Math.round($('brand').getBoundingClientRect().bottom+HUB_T.feats.gap)+'px')}
function featTexts(){const t=LB._('Achievements','Hauts faits'),n=LB.feats.hall&&featHall?featHall.count():null;$('featLbl').textContent=t;$('featBtn').title=t;$('featBtn').setAttribute('aria-label',t);featFit();$('hfTitle').textContent=t;
  $('hfClose').setAttribute('aria-label',LB._('Close','Fermer'));if(n)$('hfCount').textContent=n.got+' / '+n.all;if(featHall)featHall.texts()}
function feats(on){if(on===featOpen)return;featOpen=on;$('hfeat').hidden=!on;$('featBtn').setAttribute('aria-expanded',String(on));
  if(!featHall)featHall=LB.feats.hall($('hfCv'),$('hfInfo'));
  if(on){close(false);settings(false);tuto(false);featTop();featHall.open();featTexts();try{$('hfClose').focus({preventScroll:true})}catch(e){}}
  else{featHall.close();try{$('featBtn').focus({preventScroll:true})}catch(e){}}}
/* Veille : HUB_T.feats.vigil s sans aucun appui (doigt, souris, clavier, molette), hub affiché et page visible */
let idleAt=performance.now();
let vigilId=0;
function vigilStart(){const F=HUB_T.feats;if(vigilId)return;
  vigilId=setInterval(vigilTick,F.poll*1000)}
function vigilTick(){const F=HUB_T.feats;if(!vigilId||document.hidden||!$('gate').hidden||performance.now()-idleAt<F.vigil*1000)return;LB.feats.unlock('V-vigil');clearInterval(vigilId);vigilId=0}
/* veille technique (page visible, hub affiché) : musique relancée si le contexte audio s'est endormi ou si ses sons se sont arrêtés ; Veille aussi vérifiée à chaque image */
function watchdog(){if(document.hidden||!$('gate').hidden)return;vigilTick();
  if(amb.on){const c=LB.audio.ctx;if(c&&c.state!=='running')LB.audio.ensure();else if(c&&amb.src.length&&amb.src.some(s=>s.ended)){amb.src=[];amb.play()}}}
function vigil(){const poke=()=>{idleAt=performance.now()};
  for(const ev of ['pointerdown','keydown','wheel','touchstart'])addEventListener(ev,poke,{capture:true,passive:true});
  document.addEventListener('visibilitychange',poke);
  if(!LB.feats.state().got['V-vigil'])vigilStart()}
/* efface les hauts faits seuls (réglages) : la Veille peut se regagner, le panneau se referme comme pour la progression */
function resetFeats(){LB.feats.reset();featTexts();vigilStart();settings(false)}
/* efface la progression (RESET_T), garde la langue et les réglages ; le hub se réaffiche à l'état vierge */
function reset(){const hit=k=>RESET_T.keys.includes(k)||RESET_T.prefix.some(p=>k.startsWith(p));
  try{const ks=[];for(let i=0;i<localStorage.length;i++)ks.push(localStorage.key(i));ks.filter(hit).forEach(k=>localStorage.removeItem(k))}catch(e){}
  try{sessionStorage.removeItem(LIT)}catch(e){}   // ancienne place des tours vues allumées
  feast++;settings(false);close(false);apply(states());try{tw[home()].focus({preventScroll:true})}catch(e){}}
/* ---------- textes ---------- */
function lang(){document.documentElement.lang=LB.lang.cur;
  $('gateBtn').textContent=LB._('Start','Commencer');$('hcGo').textContent=LB._('Enter','Entrer');
  $('fig').setAttribute('aria-label',LB._('Chapters','Chapitres'));$('langs').setAttribute('aria-label',LB._('Language','Langue'));
  const st=LB._('Settings','Réglages');$('setBtn').setAttribute('aria-label',st);$('setBtn').title=st;$('hsTitle').textContent=st;$('hsClose').setAttribute('aria-label',LB._('Close','Fermer'));
  document.querySelectorAll('#langs button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===LB.lang.cur)));
  const tt=LB._('Tutorial','Tutoriel');$('tutoLbl').textContent=tt;$('tutoBtn').setAttribute('aria-label',tt);$('tutoBtn').title=tt;$('htTitle').textContent=tt;$('htClose').setAttribute('aria-label',LB._('Close','Fermer'));
  if(tutoRender)tutoRender();featTexts();
  setSync();apply(shown);if(card)open(card,true);layout()}
/* ---------- mise en page : canvas au rapport de pixels plafonné (LB.dpr), plans fixes redessinés, boutons des tours posés sur leur dessin ---------- */
function layout(){const w=innerWidth,h=innerHeight,low=h<=HUB_T.lowH&&w>h;
  if(!(w>=1&&h>=1))return;   // fenêtre pas encore dimensionnée : un calque de taille nulle ferait échouer le dessin ; le prochain resize ou le filet reprend
  document.documentElement.style.setProperty('--titleFs',low?HUB_T.title.low:HUB_T.title.fs);
  if(w!==W||h!==H||!geo){W=w;H=h;D=LB.dpr;cv.width=Math.round(W*D);cv.height=Math.round(H*D);geo=measure();paintBg();paintTowers();paintFg()}
  for(const t of geo.towers){const b=tw[t.n];if(!b)continue;const hw=Math.max(HUB_T.hit/2,t.w*.8),top=t.y-t.h-HUB_T.hitPad,bot=t.y+HUB_T.hitPad;
    Object.assign(b.style,{left:Math.round(t.x-hw)+'px',top:Math.round(top)+'px',width:Math.round(2*hw)+'px',height:Math.round(Math.max(HUB_T.hit,bot-top))+'px'})}
  const c=$('core').style,z=Math.round(Math.max(12,HUB_T.coreZ*geo.cen.u))+'px';c.left=geo.cen.x+'px';c.top=geo.cen.y+'px';c.width=c.height=z;   // zone du centre : son halo, que la carte évite
  featFit();if(card)placeCard();if(featOpen){featTop();featHall.layout()}}
function vars(){const R=document.documentElement.style,T=HUB_T,set=(k,v)=>R.setProperty('--'+k,v);
  set('lantern',LB.BRAND.lantern);set('acc',LB.BRAND.lantern);   // --acc du hub = jaune lanterne (une seule source)
  set('lanternRgb',rgbOf(LB.BRAND.lantern));set('bell',LB.BRAND.bell);
  set('pad',T.pad+'px');set('touch',T.touch+'px');
  set('nameFs',T.card.fs);set('tipS',T.card.tip+'px');set('cardEdge',T.card.edge+'px');set('verR',T.ver.right+'px');
  set('setW',T.set.w);set('gearS',T.set.gear+'px');set('warn',T.set.warn);set('warnRgb',rgbOf(T.set.warn))}
/* ---------- clavier : flèches (tour suivante / précédente, sens horaire), Entrée (native), Échap (ferme la carte, les réglages) ---------- */
function focusables(){const o=[];for(let n=1;n<=HUB_T.towers;n++)if(shown[n]!=='closed')o.push(n);return o}
function home(){const o=focusables();return o.find(n=>shown[n]==='play')||o[0]||1}
function keys(e){if(!$('gate').hidden||leaving)return;const k=e.key;
  if(tutoOpen){if(k==='Escape'){e.preventDefault();tuto(false)}
    else if(k==='Tab'){const f=[...$('htuto').querySelectorAll('button')],i=f.indexOf(document.activeElement);e.preventDefault();try{f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}catch(x){}}
    return}
  if(featOpen){if(k==='Escape'){e.preventDefault();feats(false)}
    else if(k==='Tab'){const f=[...$('hfeat').querySelectorAll('button')],i=f.indexOf(document.activeElement);e.preventDefault();try{f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}catch(x){}}
    return}
  if(setOpen){if(k==='Escape'){e.preventDefault();settings(false)}
    else if(k==='Tab'){const f=[...$('hset').querySelectorAll('button,input')],i=f.indexOf(document.activeElement);e.preventDefault();try{f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}catch(x){}}
    return}
  if(k==='Escape'){if(card){e.preventDefault();close(true)}return}
  const f={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[k];if(!f)return;e.preventDefault();
  const o=focusables();if(!o.length)return;const a=document.activeElement,cur=a&&a.classList&&a.classList.contains('tw')?+a.dataset.n:card||0;
  if(card)close(false);
  const i=o.indexOf(cur),n=i<0?home():o[(i+f+o.length)%o.length];try{tw[n].focus({preventScroll:true})}catch(x){}}
/* ---------- démarrage ---------- */
/* Chaque étape est isolée : le son (ambiance) ne peut jamais empêcher l'affichage des tours, ni l'inverse */
const safely=f=>{try{f()}catch(e){}};
function arrive(){safely(featFit);safely(()=>amb.start());safely(celebrate);safely(()=>tw[home()].focus({preventScroll:true}))}   // après « Commencer »
function back(){safely(featFit);safely(()=>LB.audio.prime());safely(()=>amb.start());safely(celebrate);safely(()=>tw[backN&&states()[backN]!=='closed'?backN:home()].focus({preventScroll:true}))}   // retour d'un chapitre, sans écran (la page s'ouvre sur un geste fait dans le chapitre)
/* « Commencer » : l'affichage d'abord (écran de démarrage masqué, voile levé), le son ensuite, sans que l'un dépende de l'autre */
function start(){$('gate').hidden=true;LB.lift();watch();safely(()=>LB.audio.ensure());arrive()}
/* Filet : HUB_T.safe s après « Commencer » (ou après un retour de chapitre), si aucune image n'a été dessinée depuis, le hub est mis en place de
   force (mise en page, dessin direct, voile levé, tours à jour) ; même si la boucle ou la mise en page ont échoué, il n'y a pas d'écran noir */
function watch(){const t0=performance.now();setTimeout(()=>{if(drawnAt>t0)return;rescue()},HUB_T.safe*1000)}
function rescue(){const R=document.documentElement;safely(()=>{$('gate').hidden=true});R.classList.add('lb-go','lb-ready');safely(()=>{$('hub').hidden=false});
  safely(layout);safely(()=>apply(states()));
  try{draw()}catch(e){safely(()=>{cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=1;cx.fillStyle='#090c16';cx.fillRect(0,0,cv.width,cv.height);if(bgL)cx.drawImage(bgL,0,0)})}}
tutoCatchUp();
/* cadres « A · Estampe » : la source unique LB.FRAME_CSS (shared/js/28-ui.js), sans copie */
{const st=document.createElement('style');st.id='lbFrame';st.textContent=LB.FRAME_CSS();document.head.appendChild(st)}
vars();build();apply(feastStates());setRows();
$('langs').innerHTML=LB.LANGS.map(l=>'<button type="button" data-lang="'+l+'" aria-pressed="false">'+l.toUpperCase()+'</button>').join('');
document.querySelectorAll('#langs button').forEach(b=>b.addEventListener('click',()=>{LB.lang.set(b.dataset.lang);lang();b.blur()}));
$('ver').textContent='v'+LB.VERSION;$('ver').setAttribute('aria-label','Version '+LB.VERSION);
$('hcGo').addEventListener('click',e=>{e.stopPropagation();enter()});
$('hcard').addEventListener('click',e=>e.stopPropagation());
$('hub').addEventListener('click',e=>{if(e.target.closest('#langs button,#tutoBtn,#setBtn,#featBtn,.hsx,.hsopts button'))tick();if(card&&!e.target.closest('.tw,.hcard,.hfoot,.gear,.hset'))close(false)});
$('setBtn').addEventListener('click',e=>{e.stopPropagation();tick();settings(!setOpen)});
$('hsClose').addEventListener('click',()=>settings(false));
$('tutoBtn').addEventListener('click',e=>{e.stopPropagation();tick();tuto(!tutoOpen)});
$('htClose').addEventListener('click',()=>tuto(false));
$('featBtn').addEventListener('click',e=>{e.stopPropagation();tick();feats(!featOpen)});
$('hfClose').addEventListener('click',()=>feats(false));
$('hfeat').addEventListener('click',e=>{if(e.target===$('hfeat'))feats(false)});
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
if(backN){$('gate').hidden=true;LB.lift();watch();back()}else{try{$('gateBtn').focus({preventScroll:true})}catch(e){}}
