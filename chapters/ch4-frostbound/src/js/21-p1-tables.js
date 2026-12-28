/* ---------- phase I, les Frères de givre : toutes les places (unités) et toutes les durées (s) ----------
   Décisions docs/decisions/2026-12-21-c4-p1-gameplay.md et -c4-p1-planche-gameplay.md ; planche docs/planches/c4-p1-da.html. Le Veilleur marche sans s'arrêter, la terrasse défile. */
const VX=250,VY=410,BY=392;   /* Veilleur (x du Chapitre I), son rang, le rang des Frères contre la rambarde */
const P1T={
  v:56,                                                    /* vitesse de marche : la même partout, rages et difficultés comprises */
  pause:.9,vide:1,passe:12,                              /* d'un contre au sort suivant ; du dernier impact au contre ; place du Frère quand il est dépassé */
  contre:{avant:96,vol:.16,esprit:1.5,dos:.98,pas:.35},     /* le contre part à cette distance du Frère ; vol de l'élan ; rages et ultime : l'esprit frappe à 1,5 s (à l'ultime, le dos d'abord), le Veilleur s'arrête en pas secondes */
  annonce:{gel:1.2,lance:1.25,pages:1.3,boule:3.95,mur:2.4},garde:.9,echo:LB.ECART,flot:{easy:1.2,normal:1.5,hard:1.5},roule:1.1,   /* du premier signe à l'impact ; geste gardé, seconde crête, long flot, roulement de la boule */
  ecart:{def:LB.ECART,tenir:1.5,rappel:2.2},                    /* entre deux impacts ; avant un geste tenu ; autour d'un rappel */
  presse:{fin:1,pas:2.2},                                  /* sort raté : il presse le pas vers le Frère, fin secondes après le dernier coup (LB.RECUP.rate moins le temps de repartir), jamais plus vite que pas fois sa marche */
  recul:[40,.55],                                          /* un coup reçu : glissade (unités, s) */
  saut:{h:64,grand:1.95,cote:32},charge:.55,   /* charge : la neige du saut chargé est toute levée (dessin seul) */
  mur:{dx:104,bond:[132,.6]},
  breche:{w:94,avant:190,rive:10,bond:.52,retour:200,chute:{noir:[.65,.45],revient:1.2,clair:[1.55,.5]}},
  lecon:{on:{easy:true,normal:true,hard:false},dx:120,leve:1,arret:2.3,frein:.9,part:.45},
  frere:{pas:220,court:95,marge:1250},                     /* écart mini entre deux Frères, vitesse d'un Frère qui se replace, distance où le suivant est posé */
  /* calme : avant le tout premier sort ; demi : demi-tour ; vite : un Frère de dos rejoint son poste (unités/s) ; court : écart ignoré ; marge : il s'écarte plus loin que nécessaire, une fois pour toutes ; avance : le suivant s'approche avant la fin du combo ;
     boule : front, contact devant le Veilleur ; passe, sa vitesse à cet instant [petite, grosse] ; forme, le temps passé à la tasser ; gros et grosse, ses rayons ; saut et grand : fin du bond après l'impact ; tard : le choc du mur sur celui qui n'a pas sauté */
  marche:{calme:1,demi:.42,vite:150,court:14,marge:270,avance:1,front:34,passe:[235,300],forme:2.6,gros:[5,22,29],grosse:[8,34,46],saut:.52,grand:.68,tard:.4},
  genou:{apres:.12,duree:.75,leve:.8},                     /* un Frère battu : il tombe à genoux après le contre ; il se relève pour un rappel ou le chœur */
  r1:{x0:[270,400,530],x1:[240,302,266],y1:[BY-2,VY+14,VY+48],form:2.3,court:130,frein:1.4,leve:.4,souffle:1.2,relance:1.9,tenue:{easy:.9,normal:1.1,hard:1.1},pousse:30,blocs:[1.1,2,2.9],nBlocs:{easy:2,normal:3,hard:3},   /* Facile : 3 coups au plus en rage */ fin:.5,elan:1.5,ouvre:.5,repart:1.5},
  r2:{suit:[150,96,40],form:2.4,joints:[['gel',3.1],['lance',9.1],['pages',14.7]],flot:1.3,devant:[[['gel',5.8],['lance',6.7],9.6],[['lance',11.3],['gel',12.2],15.1],[['gel',17.9],['lance',18.8],21.7]]},
  ult:{leve:4.2,vagues:[0,1.25,2.5],vol:1.15,breches:[1.3,2.5],brechesFacile:[1.3],   /* Facile : 4 coups au plus au dernier assaut */ relance:3.6,tc:3.6,ecart:40},   /* ecart : le dernier Frère s'arrête à une longueur du Veilleur, sans lui cacher le visage ni la main ; premières vagues, écarts, traversée ; la dalle s'ouvre sur la troisième ; reprise après un échec */
  /* la fin, depuis le dernier contre : la lanterne tombe, un genou puis l'autre, la main tendue, le gel fond, la main retombe, le regard s'éteint ; la chaîne tire (porte), le Veilleur repart (marche, à la vitesse pas).
     seuil : durée de marche entre le contre et la porte ; tire, ouvre : la chaîne et la porte, comptées depuis F.fin */
  fin:{lanterne:[.16,.56],genou1:1.02,genou2:1.62,main:[1.85,2.5],fonte:[2.35,3.5],chute:3.62,eteint:[3.75,4.15],porte:3.95,marche:4.2,pas:78,seuil:3.1,tire:-.2,ouvre:[.7,2.8],carte:7.8},
  /* l'entrée : tour, quand chacun se tourne ; leve, les lanternes ; casse, la glace de ses pieds ; pas : [lève, pose, place du pied] ; reprise, le gel le reprend ; retient, le Veilleur recule sa lanterne ; froid, les lanternes bleuissent */
  entree:{duree:18.4,marche:4.9,titre:15.4,x:[440,528,700,790,970],tour:[3.2,3.75,4.25,4.7,5.15],leve:7.3,casse:10.5,pas:[[10.5,10.86,-40],[10.86,11.26,-44],[11.24,11.62,-62],[14.75,15.17,-16],[15.2,15.62,-32],[15.64,16.06,10],[16.08,16.48,-8]],reprise:16.55,retient:13.1,froid:14.5}};
/* Sorts. g : geste du joueur (saut, cote, tenir, lacher), le même bouton pour tous. Les capitales sont les variantes ; G et D sont le rappel, lancé de derrière (Difficile). */
/* Bruits d'un sort : [son, repère (t0 premier signe, th impact), écart (s)]. Chacun dure le temps de son image. */
const BRUIT={gel:[['gel','th',-1.2]],lance:[['lance','th',-.5]],pages:[['pages','th',-.45]],pagesTour:[['pages','th',-1.2],['pages','th',-.2],['pages','th',.6]],boule:[['tasse','th',-3.55],['tasse','th',-2.75],['tasse','th',-1.95],['boule','th',-1.1]],mur:[['mur','t0',0]],souffle:[['souffle','th',0]],bloc:[['bloc','th',0]],vague:[['vague','th',-1.15]],
  dalle:[['gel','t',-2.2],['dalle','t',-1.3]],entree:[['murmure','t0',.2],['murmure','t0',1.9],['gel','t0',3.6],['gel','t0',4.65],['gel','t0',5.55],['ting','t0',7.7],['ting','t0',8],['eclat','t0',10.46],['pasNeige','t0',10.86],['pasNeige','t0',11.26],['pasNeige','t0',11.62],['murmure','t0',12.3],['gel','t0',14.45],['pasNeige','t0',15.17],['pasNeige','t0',15.62],['pasNeige','t0',16.06],['pasNeige','t0',16.48],['gel','t0',16.6]],fin:[['lanterne','t0',.56],['pasNeige','t0',1.02],['pasNeige','t0',1.62],['murmure','t0',2],['chaine','t0',3.95]],pas:TAU/7.6/2};   /* pas : demi-cycle de la marche commune (20-watcher.js, W.walk) */
const MOTS={g:{k:'gel',g:'saut'},e:{k:'gel',g:'saut',echo:1},l:{k:'lance',g:'cote'},L:{k:'lance',g:'cote',hold:P1T.garde},b:{k:'boule',g:'saut'},B:{k:'boule',g:'lacher',big:1},p:{k:'pages',g:'cote'},P:{k:'pages',g:'tenir',long:P1T.flot},m:{k:'mur',g:'lacher'},
  G:{k:'gel',g:'saut',dir:-1},D:{k:'lance',g:'cote',dir:-1}};
/* Un Frère, un combo. Même rythme dans les trois difficultés : le Difficile ajoute des sorts et le rappel, il n'accélère jamais. Un combo manqué est rejoué par le Frère suivant.
   RANGS : les sorts, par paliers (tirage, 20-p1-logic.js) ; en Facile un sort, dans l'ordre écrit, où « | » dit que la dalle cède avant le Frère (les autres difficultés : un Frère sur deux, rangDe) */
/* un combo est lourd (LB.repitLourd de plus avant le suivant) s'il porte une grosse boule, un mur ou un long flot */
const LOURD1=/[BmP]/;
const RANGS={
  easy:[['g','|l','b','|p','|l','m','b']],
  normal:[['g'],['g','ge','l','L','b','B','p','P','m']],
  hard:[['g'],['g','ge','l','L','b','B','p','P','m','G','D']]};
/* exclusions : jamais deux formes du même sort à la suite ; le mur ouvre le combo ou n'y est pas (il se dresse 2,2 s à l'avance) ; un coup dans le dos (G, D) ne l'ouvre pas */
const FAMILLE=m=>({g:'g',ge:'g',G:'g',l:'l',L:'l',D:'l',b:'b',B:'b',p:'p',P:'p',m:'m'})[m];
const COMBO1={suit:m=>m==='G'||m==='D',va:(L,m)=>m!=='m'&&!L.some(x=>FAMILLE(x)===FAMILLE(m))};
