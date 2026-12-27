/* ---------- phase II, le Premier : ses temps, et ce qu'on entend ----------
   Les temps, les gestes et les contres de ses sorts viennent de la planche validée (11-premier.js, SORTS) ; ici, seulement ce qui les relie en direct. Règles : docs/decisions/2026-12-26-c7-combat-premier.md, 2026-12-27-c7-premier-code.md. */
const P2T={
  images:[7,8,9],   /* le sommet : la salle, le ciel, les pièces qui bougent à part */
  suite:.12,        /* entre deux sorts d'un enchaînement */
  lie:.2,           /* sa pose glisse quand le joueur change la suite */
  vue:1.4,          /* au-delà, un appui est une garde ordinaire */
  kv:.12,           /* un dôme levé repousse ce qui était déjà là */
  fondu:.5,         /* du noir au sommet */
  denoue:.45,       /* une boule relâchée sans contre se dénoue */
  touche:.95,       /* le Veilleur recule, puis revient à sa place */
  /* la défaite, comptée de notre dernier PV perdu : son sort s'éteint, il lève la hache (elan) et l'abat (coup) : c'est là que le Veilleur tombe ; ses pas (de coup, départ et pose) ; il revient en garde, repose sa hallebarde ; du noir, puis il est rassis sur son trône, derrière la carte */
  mort:{eteint:.5,coup:.95,elan:.88,pas:[-.43,-.21,30],retour:[1.05,1.35],garde:1.15,plie:.35,sec:9,noir:[3.05,3.6,3.75,4.45],assis:[1.12,1.2,5.4,.3,1.8]}};
/* ses rages (34-p2-rages.js) : reprise, où la rage recommence quand elle repart (l'esprit est déjà levé) ; pleine, du vortex plein au relâcher de la planche ; leurre, de l'image au coup ; passe, le temps qu'elle met à nous traverser ;
   ouvre, le temps que le point faible reste ouvert (comme aux C6 et à la montée) ; garde, de la fin d'une rage ratée à la suivante ; retour, de l'ombre arrachée au retour en garde ; vise, la lanterne pointée tant que le point faible est ouvert ; tir, d'où part le geste à l'appui ; fin, le genou à terre avant la carte ; arret, l'image arrêtée quand la crosse de l'esprit touche */
const P2R={reprise:2.95,ouvre:{easy:1.2,normal:.9,hard:.9},pleine:.3,leurre:.16,passe:.1,garde:1.25,retour:2.4,vise:.33,tir:.36,corps:[.42,.62,1.17],fin:4.4,arret:.1};
/* où viser les pièces de l'image 9 (tools/c7_premier.py) : x, y, largeur, hauteur, échelle */
const P2D={g:[0,0,145,645,1.4],d:[210,0,40,670,1.4],t:[0,945,1300,160,1.6],b:[280,0,270,280,2.2]};
/* ses enchaînements (Kevin, 26 déc. 2026 : deux sorts au plus en Normal). Un sort seul, ou l'un de ceux de debut puis un autre : la cloche et le rayon ne font que conclure, comme sur la planche */
/* en Facile, un seul sort par tour ; trois : en Difficile, après sa première rage, la suite de trois sorts et sa chance */
const P2S={tous:['chaine','eclats','rayon','cloche'],debut:['chaine','eclats'],deux:.6,trois:['eclats','chaine','cloche'],chance3:.25};
/* l'ultime du Difficile : ce qu'il faut d'appuis pour repousser sa boule ; le reste vient de M7M (la montée) */
const P2M={nb:8};
/* ses scènes (36-premier-scenes.js), dans le temps de la planche. vu : le passage du Dragon l'a déjà montré assis, l'entrée reprend là ; recul : la vue s'approche moins sur un écran large ; noir : la fin de la marche ; marche : le Veilleur entre à pied ;
   appui : sa garde se lève avant l'éclat ; salut : de l'éclat à la carte ; nom : son nom à l'écran ; voix : sa phrase, et ses fondus ; sortie : de l'ombre arrachée à la scène de fin, prise : quand elle le prend, noirS : le noir de la fin */
const P2E={vu:1.2,recul:.2,noir:.5,marche:3.6,appui:.12,salut:3.6,nom:3.4,voix:[4.3,.3,.4],sortie:.2,prise:1.1,noirS:.6};
/* les tenirs : contact et instant où la boule est pleine viennent des sorts ; ici leur lecture (docs/GRAMMAIRE-SORTS.md) */
const P2H={chaine:{autour:true},eclats:{autour:true,plein:()=>C7P.EC.pleine},rayon:{},cloche:{autour:true,plein:()=>C7P.CL_.pleine}};
/* le bruit de ses coups : la table de la planche (IMP_.SONS), à ce volume */
const P2V=.62;
