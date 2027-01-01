/* ---------- tables du chapitre (secondes réelles ; règle 6 : aucun timing en dur ailleurs) ---------- */
/* Pulsation de la berceuse : 0,45 s, identique en Facile, Normal et Difficile. Tous les impacts tombent sur un multiple. */
const PULSE=.45;
const REL=LB.HERO_T.release;
const ft0=()=>Math.max(S.pressT,S.fat0||0),FAT=()=>REL.fatigue[S.dk];   /* ft0 : la fatigue part de l'appui, ou du dernier tenir réussi */
   /* fatigue de la tenue : table commune (LB.HERO_T.release.fatigue), selon la difficulté */   /* tenir puis relâcher : valeurs communes */
/* DG : réglages de geste par difficulté (fiche § 1). act, win (action + grâce) et perfect ne sont plus ici : ils viennent de LB.hero.dur (dgv, 20-p1-logic.js), identiques au C1 et au C2.
   floor = plancher entre impacts réels de sorts différents, la pause après une série est commune à tous les chapitres (LB.RECUP, shared/js/18-boss-diff.js), holdReq = tenue exigée la plus longue. Valeurs provisoires. Aucune de ces valeurs ne change le rythme interne des attaques. */
/* GUARD_FX : repères de réussite du Veilleur (arc de la parade, anneau du tenir, étincelles), même mesure que le C2 (GUARD_FX.arc) ; dur = durée (s), perfect = opacité de la parade parfaite */
const TIR={p12:[.24,.42],p3:[.5,.9],boule:.4};   /* le corps du Veilleur quand il lance un contre simple (LB.contre.corpsTir) : [la lumière part, elle touche], en s ; boule : élan avant de jeter la boule du vortex. Les grandes foudres ont déjà le leur */
const GUARD_FX={dur:.28,r:78,dome:60,perfect:1,sap:{n:14,v:180,g:420,clods:9,dur:.9}};   /* sap : signature du parfait (planche c-parfait validée le 14 déc.) : gouttes de sève au point d'impact, mottes et sillon sur le sol dessous */
/* Difficile (décision du 19 déc. 2026, docs/decisions/2026-12-19-c3-difficile.md) : rythme, pauses, combos et nombre d'éléments du Normal. Une seule signature par boss :
   égarés = Semis (20-p1-logic.js), chef = Relâche piégée de la boule (boule.trap), souche = vesse géante (ves.hard.G), cerf = essaim à tenir (luc.hard.E). Rage 2 : commune. */
/* POIDS : vif, moyen (par défaut) ou lourd (LB.RECUP), d'après le dernier sort de la série ; une rage reste moyenne. L'écart, 0,45 s, est la pulsation */
const POIDS={ecorce:'vif',roses:'vif',cortege:'lourd',fouet:'vif',boule:'lourd',ves:'vif',semis:'lourd',semisC:'lourd',vesC:'vif',luc:'vif',chg:'lourd'};
/* FINI : ce qu'un sort garde à l'image après son dernier coup (s) ; dans un combo, le suivant attend (LB.combo.apres). Une boule renvoyée a alors quitté le Veilleur : elle finit de voler pendant que le suivant s'annonce.
   vu : un villageois qui marche au loin n'est pas encore un sort, il compte vu s avant le contact */
const FINI={coup:.45,vu:1.5};
const DG={
  easy:  {floor:.6, holdReq:.6},
  normal:{floor:.75,holdReq:.6},
  hard:  {floor:.75,holdReq:.6}
};
/* SP : sorts, rages et dernier assaut par phase (p1, p2, p3a, p3b), valeurs de la fiche docs/decisions/2026-11-25-ch3-sorts-rages-difficile.md (secondes réelles
   depuis le départ du sort, toutes sur la pulsation PULSE). Les trois valeurs d'une ligne {easy, normal, hard} ne changent jamais le rythme : seulement le nombre d'éléments. */
/* RGT : rages du C3, grammaire commune (27-rages.js, planche c3-rages) : annonce du sol = une seule poche de sève qui grandit pendant tell.lead s et crève à l'impact
   (principe du geyser du C1, retour Kevin 14 déc. 2026) ; pale : part de l'annonce après laquelle son cœur pâlit ; grow : la racine ou la ronce jaillit en grow s et culmine pile au coup ;
   voile de nuit [début, plein, levée après le coup du contre] en s depuis le départ de la rage (fail : levée après une rage ratée) ; tangle : décalage de pousse des ronces de la voûte */
const RGT={feu:{r:.66,fin:.8,ecart:.3,descend:.42},   /* ronces de la phase I : le feu prend par le haut (secondes après le départ du contre), l'écart entre ronces, le temps pour descendre */
  tell:{lead:.45,pale:.66},grow:.12,furrow:[.95,.6],   /* furrow : sillon de sève de l'ultime P2, du bâton à la racine, de furrow[0] à furrow[1] s avant l'impact (remis le 14 déc. 2026 : « on voyait venir ») */
  
  v3:{r1:[.3,1.2,1],r2:[.1,1,1],fin:[.4,1.8,1.2],finK:1.15},   /* v3 : voile de la souche [début, plein, levée après le coup du contre] ; finK : plus noir à l'ultime */
  bell:{r1:.2,r2:.1,fin:.1},   /* la cloche fêlée de la tour (celle de la Procession) sonne une fois à l'entrée des rages de la souche, en s depuis le départ */
  vc:{r1:[.5,1.7,1.1],r2:[.2,1.4,1.1],fin:[.2,1.4,1.3],finK:1.1,bond:.6,eveil:.45},   /* vc : voile du cerf (même lecture que v3) ; bond : un cerf de la harde part bond s avant le coup de sabot qu'il porte */
  veil:{r1:[.3,1.4,1],r2:[.2,1.3,1],fin:[.1,1.6,1.2],fail:[.3,1]},tangle:{r1:-.15,r2:.3,fin:.1},
  /* phase II : voile [début, plein, levée après le coup du contre] depuis le départ de la série ; r1 : s'assombrit avec les bras plantés (w = poids du voile d'entrée, des bras) ; fin : plus noir (k) ; ram : décalage de pousse de la ramure */
  v2:{r1:[.2,1.2,1],r2:[.2,1.1,1],fin:[.2,1.4,1.2],w:[.45,.6],k:1.2,ram:{r2:0,fin:-.2}}};
/* vrai tenir (Kevin, 23 déc. 2026) : la garde se prend quand l'effet commence (th.hs), avec grace s de marge, et se garde jusqu'au choc ; prise plus tard, le vortex ne naît pas et le sort touche.
   En Facile la tenue est plus courte (0,9 s au lieu de 1,05 à 1,2).
   sig : l'appel sonne sig s avant (sig + grace pour réagir) ; ecart : temps laissé entre le coup précédent et le début d'une tenue ;
   même durée en Normal et en Difficile, calée sur la fatigue du Difficile, plus courte en Facile seulement (Kevin, 23 déc.) ; charge : en Facile la charge du cerf se tient charge s plus tard ;
   marge : garde prise dès l'appel et tenue jusqu'au bout, il reste au moins marge s avant la fatigue (Kevin, 23 déc. 2026 ; vérifié par tests/ch3-vortex.js) */
const TENIR={grace:.3,sig:.45,ecart:.45,marge:.3,charge:{easy:.3,normal:0,hard:0},
  /* raté (docs/GRAMMAIRE-SORTS.md) : passe : un souffle qui passe sur lui ne laisse que ce temps ; chute : du dôme brisé au coup ; boule : du vortex qui cède au coup ; tap : un appui à donner dans ce temps prime ; ambre : part de la fatigue où le dôme prévient */
  passe:.1,chute:.14,boule:.24,tap:.35,ambre:.75,reste:.36};   /* reste : tenu jusqu'au bout, le dôme s'efface en ce temps sous ce qui passe encore */
const SP={p1:{
  walk:3.6,                    /* un villageois met 3,6 s du bord au contact (contact toutes les 1,8 s, planche P1) */
  gap:1.8,                     /* écart entre deux contacts d'un cortège, d'une procession, d'un promeneur */
  leap:{pre:1.5,air:.85,h:150,at:.45,atRage:.88,crouch:.22},   /* égaré caché (à taper), phase I : il marche jusqu'à at du trajet, se transforme (racines) pre s avant le contact, s'accroupit, puis BONDIT de haut sur le Veilleur pendant air s (arc de hauteur h, vol à vitesse horizontale constante) ; le tap se joue à l'atterrissage (Kevin, 15 déc.) */
  guard:{normal:1.4,hard:1.4}, /* garde-fou : un villageois et un égaré ou une épine séparés d'au moins ce délai (arrondi sur la pulsation) */
  /* min et fatigue de la tenue : LB.HERO_T.release (commun, shared/js/16-hero.js) ; on relâche au timing de parade (fenêtre DG.act avant le contact) pour repousser le villageois ; charge éteinte = relâcher sans effet (Kevin, 7 déc.) */
  tell:.8,press:.2,            /* signal : racines tendues (tell), enfoncées (press) juste avant le coup */
  /* lead (ecorce, fouet, racine, etreinte, glands), annonceFin (dernier assaut : écorce, épine, rose, liane) : premier signe, en s avant le coup (réunis ici le 24 déc. 2026, valeurs inchangées) */
  ecorce:{at:1.8,lead:1.6,vol:.75,arme:1.6,again:.9,n:{easy:1,normal:1,hard:1}},
  roses:{at:1.35,step:.9,seq:{easy:['t','t'],normal:['t','r','t'],hard:['t','r','t']},rose:{back:.9,sort:.4,dard:.3,arme:[158,-212],recul:18,petale:[.36,.07]}},
  liane:{at:1.8,again:.9,pull:.9,n:{easy:1,normal:1,hard:1},retour:{easy:false,normal:true,hard:true}},   /* pull : piège (Kevin, 7 déc.) : bloquée, la liane tombe au sol ; pull s après, l'égaré la retire d'un coup sec et elle balaie la garde : second blocage */
  cortege:{n:{easy:2,normal:3,hard:3},hid:{easy:[],normal:[1],hard:[1]}},
  flammes:{at:3.15,from:{easy:2.25,normal:2.05,hard:2.05},lead:3,vol:.5},   /* l'égaré souffle sa bougie : ses flammes tournent autour du Veilleur (tenir dès from), la boule pleine se renvoie à at ; vol : de la mèche à l'anneau */
  promeneur:{n:{easy:1,normal:1,hard:1},hid:{easy:[],normal:[],hard:[]}},
  semis:{delay:1.8,max:2},
  /* séries : la taille et les sorts viennent du tirage commun (LB.combo, shared/js/18-tirage.js) ; un contre par série.
     rest : pause de plus avant la série qui suit un combo, à 0 depuis la décision du 19 déc. 2026. Aucun multiplicateur de vitesse. */
  pool:['ecorce','roses','liane','flammes'],
  rest:{hard:0},
  cortegeFrom:4,                /* villageois moins nombreux au début (retours Kevin 7 déc.) : aucun Cortège avant la 4e série tirée */
  /* apprentissage du relâcher (même recette que la leçon « tenir » du C2, sur la Voix) : la première série du combat est un Promeneur qui s'arrête à stop (x). Il n'avance
     que tant qu'on maintient chargé (walk s de marche en tout), s'arrête si on relâche trop tôt, attend devant le Veilleur qu'on relâche ;
     aucun dégât tant qu'il n'est pas repoussé (retours Kevin 7 déc.). Jusqu'à sa première réussite (LB.lecon) ; on = difficultés concernées. */
  learn:{on:{easy:true,normal:true,hard:false},arrive:.42,lent:.5,plein:.55,spin:4.6,recul:3},
  /* rages et dernier assaut, planche validée c3-rages (13 déc. 2026, docs/decisions/2026-12-13-c3-rages-spectaculaires.md) : chaque attaque part d'un geste d'égaré.
     Rage 1 « La forêt se referme » (Sentier de ronces, la 3e est une rose) — proposition de Kevin (14 déc. 2026, planche c3-rage1-colimacon) :
     au début de la rage, l'égaré frappe le sol (coil.t0) et UNE ronce sort de terre devant eux, plantée au sol à x0 du Veilleur ; elle monte en colimaçon
     (deux tiges tressées, coil.turns tours, rayon coil.r, penchée de coil.lean vers le Veilleur) jusqu'à coil.f0 de sa hauteur coil.h à coil.t1, avant le premier coup, puis continue de grimper jusqu'au dernier tir.
     Chaque épine (ou la rose) se pose sur sa tête load s avant de partir, puis sa tête lance une épine (ou la rose : ne rien faire) qui vole fly s et arrive pile au coup ; step = fly + une demi-pulsation
     (Kevin : « espacer très légèrement les tirs pour laisser la ronce grimper ») : un seul projectile en vol à la fois. Plus d'annonce du sol pour la rage 1. lead = apparition. */
  rage1:{at:1.35,step:.6,n:{easy:3,normal:5,hard:5},rose:2,apres:.3,lead:1.5,fly:.3,coil:{t0:.35,t1:.9,f0:.45,h:250,r:30,turns:2.5,w:24,load:.3,lean:46},x0:235},
  rage2:{ecorce:[1.8,2.7],em:[3.6,.45],from:6.9,at:8.1,lead:5.3},   /* Rage 2 (Difficile) « Les bougies » (1er janv. 2027) : deux écorces, une pause, puis toute la bande souffle ses bougies une à une (em : premier souffle, écart), un seul gros vortex */
  /* ultime « La forêt entière » : temps refaits (planche c3-rages), sur la pulsation ; [sorte, impact (s)] : e écorce, v villageois, h égaré caché, t épine, r rose (ne rien faire),
     l liane (un seul coup, sans retour). Normal = planche ; Facile et Difficile : même grammaire, nombre d'éléments de la fiche (à valider). */
  annonceFin:{e:1.3,t:1.5,r:1.5,l:1.8},
  ultime:{e:[1.8,2.7],l:[4.95,5.85],em:[6.75,.12],from:8.1,at:9.45,lead:2.6,
    easy:{l:[4.95],em:[5.85,.12],from:7.5,at:8.55}},   /* deux écorces, une pause, deux lianes, une pause, toutes les bougies soufflées : le grand vortex. Facile : une liane de moins (4 coups au plus) */
  riposte:{dur:1.05,durRage:2.4,hit:.42,hitRage:1.25,hitFin:0,dmg:1},   /* 1 PV par contre, comme au C1 et au C2 (Kevin, 7 déc.) ; contres de rage (29-contres-finaux.js) : le coup touche à hitRage, durRage = durée de l'animation (pause, jamais un rythme) ; dernier assaut : hitFin = 0, la cinématique de fin (end) est le contre */
  ko:{end:14.2},                /* fin de phase : cinématique de fin (SP.p1.end), puis la carte */
  band:9,
  /* la bande : neuf égarés, ceux du milieu d'abord, puis ceux du fond (rage 1), puis ceux de devant (rage 2 ou dernier assaut) ; le meneur est le plus proche du Veilleur.
     arrive : renforts, ils entrent en villageois (walk), leurs racines jaillissent (roots), ils grandissent en égarés (grow) ; delay, step = départs */
  groups:[[3,4,5],[6,7],[1,2]], arrive:{delay:.35,step:.4,walk:.22,roots:.12,grow:.96,dur:1.3},
  /* rendu (planche c3-p1-sorts) : villageois qui entrent à walkFrom (x) ; keep = un effet résolu reste à l'écran ; len = durée visuelle de chaque contre */
  fx:{walkFrom:690,keep:2.2,len:{bell:2,shards:2,ray:2,wave:2,petals:2,r1:3.4,r2:3.4,fin:1.3}},
  /* cinématique d'entrée (s) : arr(j) = from + j*step, ils marchent walk s en villageois, puis roots et grow ; meneur qui fredonne (hum), recul (cam) */
  intro:{dur:12.2,step:8.98,cri:[9.25,9.6,10.9],bandes:[10.6,.8]},   /* entrée : pas du meneur, grondement (inspire, crie, retombe) ; les gestes de chacun : ENT1, 29-egares-bande.js */
  /* cinématique de fin (s depuis le coup final) : il canalise un bouclier immense (channel → boom, rayon r0 → r1), qui explose ; l'onde
     (speed px/s) fait tomber chacun à sa façon (gestes : 29-fin-egares.js) ; marche = le Veilleur avance de pas px vers eux ; glas de la cloche de la tour, sigh s après le dernier soupir ;
     cam = [instant, zoom, x, y]. Planche docs/planches/c3-defaites.html */
  end:{channel:.7,boom:2.1,r0:136,r1:430,speed:1400,bandes:2.5,marche:[6.1,7.9],pas:22,glas:10.35,ecart:1.15,regard:5.3,main:[5.9,7.0],eteint:[8.1,9.0],lache:9.0,large:10.0,fin:14.2,
    cam:[[0,1,480,270],[2.3,1,480,270],[4.3,1.12,560,330],[6.9,1.26,440,352],[7.7,1.26,436,350],[10.8,1.08,480,262]]},
},p2:{
  /* Phase II · La Ramure : l'agglomérat (le chef hissé sur la masse des égarés). Sorts et temps de la planche validée c3-boss-p2 v2 et de la fiche § 4
     (secondes réelles depuis le départ du sort, tous sur PULSE) ; skin de la planche c3-boss-p2-agglomerat. Aucune de ces valeurs ne change un rythme selon la difficulté. */
  walkFrom:580,                /* x d'où part le Marcheur (au flanc de la masse) */
  walk:1.5,                    /* le Marcheur de la ramure apparaît walk s avant le contact et avance jusqu'au Veilleur */
  gap:1.8,                     /* écart entre deux contacts d'un cortège de Marcheurs */
  tell:.8,press:.2,            /* racines tendues (tell), enfoncées (press) juste avant le premier coup */
  marcheur:{n:{easy:1,normal:2,hard:2},hid:{easy:[],normal:[],hard:[]}},   /* Difficile : le dernier porte une racine tendue (tap) */
  fouet:{lead:1,hit:[.9,1.35,2.25,2.7],n:{easy:2,normal:3,hard:3}},                /* tap à contretemps */
  racine:{lead:1,hit:[1.35,2.25,3.15],n:{easy:2,normal:2,hard:2}},                 /* tap ; sillon de mousse, impacts 1,35 et 2,25 (Difficile : un 3e à 3,15) */
  boule:{pass:[[1.8,2.4]],contact:[4.95],fly:1.65,tenue:{easy:.9,normal:1.05,hard:1.05},trap:3.6},      /* la chaîne passe sur le dôme (tenir, passage), le chef la rappelle vers le haut puis la relance : elle tourne autour du Veilleur, on tient (tenue, avant le contact), elle remplit le vortex, on relâche au contact (sur la berceuse), fly = du lancer au contact ; trap : Relâche piégée (Difficile), un tap entre les deux ; slack : appui au plus tard pa + slack (Boule et Brame) */
  /* Rage 1 « La masse se dresse » (planche c3-rages) : un bras-racine par coup, au pas de PULSE, puis un villageois vill s après le dernier. Temps inchangés.
     arch : [départ sur la masse, courbe (monte devant la lune), pied au sol = x depuis le Veilleur] ; le bras pousse de ti-grow[0] à ti-grow[1], s'abat jusqu'à ti ; les bras plantés font une cage */
  brume:{at:2.7,from:{easy:1.8,normal:1.6,hard:1.6},g1:1.35,bou:.7},   /* il se tasse, la masse ouvre ses bouches (bou) et souffle la brume, qui fait le tour du Veilleur (g1) : tenir dès from, renvoyer à at */
  etreinte:{coups:[1.35,2.25,4.05,4.95],brume:{from:{easy:7.2,normal:6.9,hard:6.9},at:8.1,g1:6.65,bou:6,lead:2.1,gros:1.15},at:1.35,lead:1,step:.45,n:{easy:2,normal:4,hard:4},vill:1.8,sort:1.25,grow:[.95,.25],   /* sort : le bras crève la terre, secondes avant son coup */
   
    arch:[{S:[630,360],C:[420,-90],E:142},{S:[720,320],C:[540,-60],E:168},{S:[790,350],C:[360,-30],E:144},{S:[860,370],C:[600,-20],E:160},{S:[690,340],C:[480,-70],E:95}]},
  /* Rage 2 (Difficile) « La pluie de glands » : cinq glands « 2 + 1 + 2 » à bloquer, au pas de la berceuse. Chaque gland se détache de la ramure (from, +dx par gland), monte (up s) puis tombe (down s) sur le bouclier */
  glands:{lead:1,hit:[1.35,1.8,2.7,3.6,4.05],from:[640,190],dx:30,top:62,dtop:8,up:[.9,.55],jerk:[1,.92,.7]},
  pool:['brume','fouet','racine','boule'],
  rest:{hard:0},
  /* Double Ramure : temps refaits sur la pulsation (planche c3-rages) ; finalAt = départ de chaque sort depuis le début de la série (racines à 4,95 et 5,85 en Normal ; la boule
     passe à 6,3, relâcher à 9,45 ; le second fouet suit le contact). Facile et Difficile : même grammaire, mêmes écarts (à valider) */
  finalAt:{easy:[.9,2.7],normal:[.9,3.6,4.5,9.45],hard:[.9,3.6,4.5,9.45]},
  /* Double Ramure, fouet (planche c3-rages) : il lance le bras (pose lash de ti-lash[0] à ti+lash[2], pic à ti-lash[1]), la ronce-fouet part de la masse (from) et claque sur le bouclier ;
     win = [départ avant ti, durée du claquement après ti, fin du retour] ; arc = creux de la courbe [au départ, au coup] */
  ultWhip:{from:[600,330],win:[.3,.15,.55],arc:[70,20],lash:[.4,.2,.1]},
  final:{easy:['fouet','boule'],normal:['fouet','racine','boule','fouet'],hard:['fouet','racine','boule','fouet']},   /* Double Ramure : F 2 sorts (20 déc. 2026), N 4, D 4 (Fouet à 4 coups) et un villageois final */
  riposte:{dur:1.05,durBig:3.2,hit:.42,hitBig:1.25,dmg:1},   /* contre normal : touche à 0,42 s ; contres de rage et ultime : le grand contre (charge 0,7 s, impact 1,25 s) */
  lag:{marcheur:.25,fouet:.25,racine:.25,boule:0,bouleRate:.65,rage:.25},   /* départ du contre (lanterne levée) après la dernière menace résolue ; sorts simples : comme la P3 (dessin du contre dès .25 s, ctr.off) */
  fx:{keep:2.2,len:{boule:1.6,onde:1.6,rage:3.2,ult:3.4}},
  /* contres des sorts simples (planche c3-contres v3 validée, 13 déc. 2026) : temps u de la planche, u = gt - départ du contre + off (la lanterne se lève à u .25) ;
     hit = le coup porté (1 PV, arrêt sur image LB.impact) ; d = durée du dessin ; tail = temps après le coup avant la suite. Aucune foudre, aucune accélération par difficulté.
     liens (Marcheur) : la flamme grandit (fl), court au sol (run), l'ambre remonte les trois ronces (amb), elles cassent (cut), repoussent (grow).
     fouet : l'ambre remonte le fouet (amb), il se relève (up), claque (hit), retombe (fall). pluie (Racine) : les racines s'allument (lit), la gerbe monte (up), reste suspendue (hang), retombe (rain) ; n échardes. */
  ctr:{off:.25,tail:1.3,
    liens:{fl:.55,run:[.6,1.15],amb:[1.15,1.45],cut:[1.5,1.65,1.8],grow:[2.5,3.6],hit:1.8,d:4.2},
    fouet:{amb:[.45,.8],up:[.8,1.08],hit:1.08,fall:[1.25,1.9],d:3.8},
    pluie:{lit:[.4,.55],up:[.55,1],hang:[1,1.15],rain:[1.15,1.9],hit:1.3,n:70,d:3.9}},
  /* branche maîtresse (contre de décor) : temps depuis l'impact du grand contre (big.hit). swing = bascule (rage 1) ; whack = elle frappe sa tête [rage 1, chute] ;
     fall = durée de la chute (rage 2 en Difficile ; Facile et Normal : pendant l'ultime, ult s après l'impact, quand la masse se déchire) */
  /* ramure arrachée (38-p2-render.js) : durée de la chute, rebond, le bout s'efface de reste à efface (s) ; ech = taille sur la tête ; sol = où chaque morceau se pose [x, y, angle] (le second est repris en phase III) */
  ramure:{chute:.75,rebond:.24,reste:2.4,efface:3,ech:.75,sol:[[610,480,-.5],[520,474,-.62]]},
  branch:{swing:.5,whack:[.24,.32],fall:.85,ult:.1},
  /* grand contre (planche) : run = charge, hit = impact, bind = les quatre racines d'ambre de l'Étreinte retournée */
  big:{run:.7,hit:1.25,bind:[.72,.84,.96,1.08]},
  /* cinématique d'entrée : le chef sort de la forêt (arrive), plante son bâton, puis la fusion (fusion) : racines, égarés hissés, rugissement */
  intro:{dur:13.6,arrive:4.95,cri:4.62,plante:5.95,coups:[7.3,8,8.7],pese:10.3,rug:11.4,bandes:[11.6,.8]},
  ko:{end:14},               /* chute : cinématique de fin (fin, plus bas), puis la carte */
  /* fin de la phase (s depuis le contre, le coup porte à big.hit ; planche docs/planches/c3-defaites.html) : les trois ronces cèdent, il rugit, plante son bâton pour retenir la souche, elle éclate (lache),
     il touche le sol (sol), fait deux pas (pas1, pas2), lève le bâton (arme), la sève le quitte (perd), il tombe à genoux, le bâton bascule, la tête tombe, les racines passent sous le Veilleur (sous). cam = [instant, zoom, x, y] */
  fin:{ronces:[3.72,2.4,1.95],rug:2.3,plante:3.02,lache:3.8,sol:4.52,pas1:[5.62,6.06],pas2:[6.2,6.68],arme:7.2,perd:7.6,genou:8.12,baton:[8.95,9.8],tete:[10.2,10.62],sous:10.7,bandes:2.2,
    cam:[[0,1,480,270],[2.6,1,480,270],[3.7,1.03,590,264],[4.3,1,480,262],[4.62,1.05,560,300],[5.6,1.06,580,290],[7.1,1.02,520,268],[7.6,1.03,520,268],[8.5,1.24,560,360],[10.6,1.3,556,362],[11.8,1.1,430,325],[12.8,1.08,430,322]]}},p3a:{
  /* Phase III · partie 1 : la souche du Bois-Sourd (planche validée c3-boss-p3 v7, 8 déc. 2026 ; décision docs/decisions/2026-12-08-c3-p3-boss.md). Quatre sorts et leurs temps par difficulté
     (secondes réelles depuis le départ du sort, tous sur PULSE ; la difficulté ne change que le nombre d'éléments, les pièges et les tenues, jamais le rythme). Gestes : tap, ou tenir puis relâcher
     au contact (h/R/H : [début de la tenue, relâcher]). semis : h = pousses [temps, bas|haut], R = ronce à tenir. ronde : H = rondes [cercle fermé, relâcher, début de la tenue : dès que les feuilles l'entourent], sw = essaim (tap). ves : o = [champignon, temps de l'éclatement],
     G = vesse géante [champignon, éclatement, fin, début de la tenue] : le temps que la fumée fasse le tour du Veilleur. ports : [contact du Porteur, options] ; egare = égaré caché (tap). */
  semis:{easy:{h:[[1.35,'bas']],R:[1.8,2.7]},normal:{h:[[1.35,'bas'],[2.25,'haut'],[2.7,'bas']],R:[3.3,4.5]},hard:{h:[[1.35,'bas'],[2.25,'haut'],[2.7,'bas']],R:[3.3,4.5]}},
  ronde:{easy:{H:[[1.35,2.25,1.35]],sw:null},normal:{H:[[1.35,2.25,1.15]],sw:3.15},hard:{H:[[1.35,2.25,1.15]],sw:3.15}},
  ves:{easy:{X:[430,385],o:[[1,1.35],[0,1.8]],G:null},normal:{X:[440,400,360,322],o:[[2,1.35],[0,1.8],[3,2.25],[1,3.15]],G:null},hard:{X:[450,414,378,342,306],o:[[2,1.35],[4,1.8],[0,2.25],[3,3.15]],G:[1,3.6,4.95,3.85]}},
  ports:{easy:[[2.25,{}]],normal:[[1.8,{}],[3.6,{k:1}]],hard:[[1.8,{}],[3.6,{k:1}]]},
  pool:['semis','ronde','ves','seve'],
  rest:{hard:0},
  /* rage 1 (fists : poings à bloquer, port : contacts des Porteurs, roots : racines surgies), rage 2 (Difficile : slamL/slamR poings alternés, port, trap = racine pendant la relâche piégée),
     dernier assaut « Il s'arrache » (hold : étau puis balayage, port, roots ; split : la souche se fend, s'ouvre sur le cerf) */
  seve:2.7,seveT:{easy:.9,normal:1.1,hard:1.1},   /* la sève de la souche : contact, et tenue avant lui */
  rage1s:{fists:[.9,1.8],port:[4.95],roots:[6.75,7.65],easy:{roots:[]}},   /* « La souche se réveille » (planche c3-rages, 13 déc. 2026) : un geste net par coup, 5,4 s d'attaque au lieu de 9 ; fists = poing sur le bouclier puis poing au sol (racine sous le Veilleur) */
  rage2s:{slamL:[1.35,2.25],slamR:[1.8,2.7],port:5.85,trap:7.65},
  ults:{hold:[[2,2.9],[9.35,10.35]],port:5.85,roots:[7.65,8.55],easy:{roots:[7.65]},x:[430,370,310]},
  riposte:{hit:.9,dur:1.9,durBig:3.2,dmg:1},          /* le contre : touche à hit s (CT.hit de la planche) ; durBig : rages et ultime (29-contres-finaux.js) */
  lag:{n:.25,rage:.3},                                   /* départ du contre après la dernière menace résolue */
  fx:{keep:2.2},
  /* la souche vit (retours Kevin 13 déc. 2026, esprit de la rage 1 « La souche se réveille ») : br = respiration [pulsation rad/s, étirement vertical, élargissement] ;
     sway = poids qui passe d'un poing sur l'autre [rad/s, angle] ; hit = elle se penche dans chaque coup [début avant, plein avant, retour après, angle] ; rec = elle se rassied [plein, fin, angle].
     Les poings posés au sol restent plantés : le tronc bouge au-dessus d'eux. Aucun rythme d'attaque n'en dépend. */
  life:{br:[1.85,.018,.009],sway:[.55,.014],hit:[.75,.4,.15,.05],rec:[.3,.85,.018]},
  /* contres des sorts simples (planche c3-contres v3 validée, 13 déc. 2026) : temps u de la planche, u = gt - départ du contre + off (la lanterne se lève à u .25) ;
     hit = le coup porté (1 PV, arrêt sur image LB.impact) ; d = durée du dessin ; tail = temps après le coup avant la suite. Aucune foudre, aucune accélération par difficulté. */
  ctr:{off:.25,tail:1.3,
    ronce:{run:[.62,1.1],climb:[1.1,1.55],hit:1.62,ash:[1.9,2.8],d:3.6},
    ronde:{rise:[.4,.8],fly:[.8,1.3],ring:[1.3,1.62],hit:1.62,d:3.8},
    vesse:{grow:[.35,.85],fly:[.85,1.4],hit:1.4,echo:[1.85,2.3],d:3.6},
    seve:{hit:1.62,d:3.6},
    bougies:{grow:[.3,.6],fly:.62,dur:.55,gap:.14,n:{easy:1,normal:2,hard:2},d:3.6}},   /* comètes à la file : trois par bougie, le coup porté = la dernière */
  /* réveil par le chef (cinématique d'entrée, planche v7) : il ramasse son bâton (grab, up), recule (back), invoque (inv, cloche fêlée r), plante (slam), la souche jaillit (rise0 → rise1), il part à droite (exit0 → exit1), la souche rugit (roar) ; d = durée */
  reveil:{yeux:.8,main:1.85,tire:2.15,bute:2.95,genou:3.4,debout:4.4,r:[6.7,7.15,7.6],plante:8.15,perce:8.62,mains:[[9.3,9.84],[9.72,10.24]],efforts:[[10.5,10.82],[11.02,11.38],[11.62,12.02]],eveil:12.25,cri:12.75,abat:13.9,d:15.3},
  /* de la souche au cerf, une seule créature, à vue (45-p3-corps.js, naissance) : u = secondes depuis le coup du dernier contre (riposte.hit). Elle s'affaisse, son bras claque au sol (bras), trois battements (bat), elle éclate en deux coups (fente),
     l'œil se rallume, le crâne tourne (tour), la ramure repousse (ram), un sabot puis l'autre (fn, ff), il bondit (saut ; dehors : il a quitté le creux), s'ébroue (ebr), se cabre (cabre : plie, monte, haut, tient, retombe) */
  naiss:{bras:.98,bat:[1.5,1.95,2.3],fente:[2.52,3.02],oeil:2.72,tour:[3.06,3.8],ram:[3.4,4.85],fn:[4.12,4.5],ff:[4.6,4.92],saut:[5.18,5.78],dehors:5.46,ebr:[5.98,6.6],cabre:[6.62,6.84,7.14,7.54,7.68],
    film:{retard:.9,nuit:[1.98,2.4],yeux:3.95,clin:4.5,gronde:[4.75,5.55],eclat:5.6,cabre:[5.75,6.75],brame:[7.0,8.2],choc:8.62,fin:11.4}},
  intro:{dur:15.3},ko:{end:12.3},                          /* la transition vers le cerf, comptée depuis le départ du contre : naiss.film.retard + fin ; retard : la hache finit, la souche ouverte brûle, puis la nuit (contres finaux, 25 déc. 2026) */
},p3b:{
  /* Phase III · partie 2 : le cerf de bois. luc : s = droites, a = par-dessus, E = essaim [cercle fermé, relâcher, début de la tenue : dès que les premières lucioles l'entourent]. bois : instants des claquements de la liane (tap). chg : C = charge [départ, choc] (tenue jusqu'au choc, sans relâcher), f = coup de bois abattu (tap).
     brame : w = rafales, big = la grande (tenir de bigFrom à big, relâcher sur elle ; relâcher avant, dans un silence, coûte un PV : Relâche piégée). */
  luc:{easy:{s:[1.35,1.8],a:[],E:null},normal:{s:[1.35,1.8,2.25],a:[3.15,3.6],E:null},hard:{s:[1.35,1.8,2.25],a:[3.15,3.6],E:[4.5,5.4,4.2]}},
  bois:{easy:[1.8,2.7],normal:[1.8,2.7,3.15],hard:[1.8,2.7,3.15]},
  chg:{easy:{C:[[.6,1.8]],f:[]},normal:{C:[[.6,1.8]],f:[2.7]},hard:{C:[[.6,1.8]],f:[2.7]}},
  brame:{easy:{w:[1.35],big:2.25},normal:{w:[1.35],big:2.25},hard:{w:[1.35],big:2.25}},
  brameFrom:{easy:1.35,normal:1.2,hard:1.2},   /* début de la tenue, toujours sur la première rafale visible (aucune rafale à ignorer) ; tenue de 0,9 s en Facile, 1,05 s ailleurs */
  pool:['luc','bois','chg','brame','semisC','vesC'],   /* semisC, vesC : le Semis et les Vesses de la souche, repris par le cerf ; mêmes temps (p3a.semis, p3a.ves), mêmes gestes */
  rest:{hard:0},
  rage1c:{hold:[[.9,1.8],[4.65,5.85]],stomps:[2.7,3.6],easy:{stomps:[]}},
  rage2c:{hold:[[1.05,2.25]],raf:[3.15,3.6,4.05,4.5,4.95,5.4],stomp:6.3},
  /* dernier assaut « Le chant s'arrête » ; f = instants de la mort du cerf, en secondes après le départ du contre (planche c3-cerf-fin) : trois coups (hit, b2, b3), il retombe (pose), brame muet jusqu'à muet, les trois racines de la lanterne cèdent (l1 à l3), elle touche le sol (lant), genoux, flanc, tête, yeux éteints (nuit), la forêt le reprend (pousse), marche du Veilleur [départ, arrivée], glas (glasN coups, tous les glasP s), fin du plan */
  ultc:{hold:[[1.05,2.25],[5.55,6.75]],raf:[3.15,3.6,4.05,4.5,4.95],easy:{raf:[3.15,3.6],hold:[[1.35,2.25],[5.55,6.75]]},f:{hit:.9,b2:1.24,b3:1.58,pose:2.55,brame:3.9,muet:4.7,l1:4.55,l2:4.85,l3:5.15,lant:5.63,genou:5.97,flanc:6.73,tete:7.13,nuit:7.85,pousse:8.05,marche:[9,11.2],glas:9.2,glasP:1.5,glasN:3,fin:13.2}},
  riposte:{hit:.9,dur:1.9,durBig:3.2,dmg:1},
  lag:{n:.25,rage:.3},
  fx:{keep:2.2},
  sink:[.4,2.8],   /* la souche fendue et ses éclats s'enfoncent dans la brume derrière le cerf, en s depuis le début de la partie 2 */
  ctr:{off:.25,tail:1.3,
    ronceC:{hit:1.62,d:3.6},vesseC:{grow:[.35,.85],fly:[.85,1.4],hit:1.4,echo:[1.85,2.3],d:3.6},   /* sorts de la souche repris par le cerf */
    essaim:{gath:[.35,.7],fly:[.7,1.3],pop:[1.4,1.9],hit:1.6,d:3.6},
    arche:{run:[.35,.8],sink:[.8,1.15],hit:1.32,d:3.6},
    fleur:{lift:[.38,.75],fly:[.75,1.25],ring:[1.25,1.45],hit:1.45,d:3.6},
    rafale:{suck:[.35,.7],go:[.7,1.12],hit:1.12,d:3.6}},
  intro:{dur:.6},ko:{end:13.2}}};

const P1=SP.p1,P2=SP.p2;   /* tables des phases I et II (lot 11 : déclarées ici, lues dès le chargement par 04-sfx.js) */
/* C3 plus dynamique sans être plus dur (décision du 19 déc. 2026, planche docs/planches/c3-dynamique.html) : dessin seul, aucune valeur de jeu.
   Pauses habitées : entre deux séries (ni série, ni contre, ni cri), chaque boss fait quelque chose, et tout s'éteint en glissant (lisse, s) dès que la série suivante part.
   bande (I) : les égarés se penchent vers le Veilleur et se balancent en vague, la tête qui roule.
   chef (II) : il se ramasse sur son bâton, bois baissés vers le Veilleur, la tête qui balaie, le manteau qui s'ouvre.
   souche (III) : enracinée, sa base ne bouge jamais (Kevin, 19 déc.) ; elle enfonce ses doigts dans la terre, hausse un coude après l'autre, la sève monte.
   cerf (III) : il baisse l'encolure, bois pointés, et encense (coups de tête), les oreilles couchées.
   Aucune ne déplace des pieds ou des poings posés. monte : temps pour atteindre la pose (s). k : force d'ensemble (0 = comme avant).
   Temps forts : LB.fx.temps (commun, shared/js/23-fx-kit.js) ; cam = point visé (part du trajet Veilleur vers boss, hauteur au-dessus du sol), gerbe = d'où jaillit la gerbe par boss. */
/* Creux des sorts (décision docs/decisions/2026-12-19-temps-morts-sorts.md, planche docs/planches/temps-morts-c3.html) : dessin seul. Quand le boss n'a aucun geste à faire pendant que son sort court,
   son repos habité se prolonge à la force donnée (bande, chef, souche) et s'éteint en glissant dès qu'un geste reprend. Rages et dernier assaut : jamais.
   bande : pendant la marche d'un villageois ou d'un égaré caché (de dep s après son départ à fin s avant le contact) ; meneur : il lève le bras et lui fait signe d'avancer (raise, reach, pulsation f).
   chef : Marcheur, chefDe s après le départ du sort (bâton planté). souche : soucheDe = à partir de quand par sort (s) ; elle respire plus fort (souffle, en plus de 1) et son poing libre
   se soulève de h px puis se replante (dx, open, pulsation f) ; jamais un poing levé par le sort ni la main enfoncée. La base ne bouge pas. */
const DY3_T={k:1,monte:.7,lisse:.18,
  creux:{k:1,monte:.5,bande:.9,dep:.3,fin:.45,meneur:{raise:.6,reach:.32,f:3.5},chef:.85,chefDe:1.2,souche:1,soucheDe:{ports:.3,ves:1.7,ronde:2.1,semis:1.7},poing:{h:46,dx:10,open:.5,f:3.5},souffle:1.6},teinte:[[150,225],225,90],   /* gerbe du contre : sève (planche gerbe-teinte, 19 déc.) */

  bande:{bow:.1,onde:.07,nod:.2,f:2.4,kx:.012},
  chef:{hip:[-10,14],lean:.13,hd:.16,tete:.1,f:2.2,cape:.7,sa:-.1,jaw:.3},
  souche:{vein:.9,dig:1,coude:[26,14],open:.5,f:3.1},
  cerf:{neck:-.24,head:-.12,toss:-.2,f:3.4,drop:9,bx:-10,ear:.8,jaw:.5,vein:.4},
  cam:{vers:.7,haut:130},gerbe:{1:[690,400],2:[720,300],3:[690,300],4:[640,330]}};
/* ce qui reste de GC3 (29-contres-rage.js), en s depuis le départ du contre : Égarés, rage 1 ; la lune du Chef (chocs, branches qui cèdent) ; la harde du Cerf */
const GC3_T={chef:{coups:[1.25],casse:[.72,.84,.96,1.08]},egares:{coups:[1.25,1.42,1.58,1.75,1.92],meche:[.24,.8],voute:[.78,1.2],mur:[1.22,1.6,2.05,2.75]},harde:.78};
/* contres finaux (29-contres-finaux.js), en s depuis le départ du contre. fin : plus rien ne bouge ; pose : la blessure de la rage 2 passe du contre à l'état du boss ; vue : le point fixe de la vue ;
   bras : en Facile et Normal, le bras de la souche cède au premier coup de l'ultime, et en combien de temps ; arbre : l'arbre du chemin cède ; mur : le muret quitte le décor ; cerf2 : son coup, et ce que l'arrachage ajoute au contre ;
   ult : la scène rend le boss à sa fin de phase */
const CF3_T={efface:.6,fin:{egares2:3.4,chef1:3.6,souche1:3.4,cerf1:3.6,chef2:3.8,souche2:3.8,cerf2:4.2},guide:.12,pose:3.1,vue:[633.6,324],bras:[.9,.5],arbre:.74,mur:.16,restes:[230,300,980,540],cerf2:{H:1.3,plus:.4},ult:{chef:3.2,souche:3.1,cerf:4.2}};
