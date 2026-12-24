/* ---------- tables du chapitre : toutes les durées (secondes) et toutes les places (unités, écran 960 × 540) ---------- */
const TPS={debut:1.2,mort:1.3};   /* avant le premier coup ; de la défaite à sa carte */
const CHOC={touche:9,contre:12,rage:10,fin:18,baisse:40,parfait:14};   /* secousses de l'écran (unités), puis leur baisse par seconde */
/* contres de rage et d'ultime (37-contres-rage.js) : secondes depuis le départ du contre ; le premier coup tombe à l'instant du jeu (P2T.contre, P3T : 1,5 s, 1,7 s à sa mort).
   ponton : le bout s'arrache, depuis le départ du contre de l'ultime ; il se brise en deux, depuis le coup qui le tue */
const GC4_T={lustre:{bougie:[.2,.045],lache:.72,coups:[1.5,1.85,2.28]},
   forge:{sol:[.3,.72],monte:[.55,1.46],coups:[1.5,1.62,1.75,1.88,2.05],froid:[2.3,5.6],siffle:[[3.24,560,398],[3.7,500,398],[4.48,574,398]]},
   lune:{rai:[.28,.62],prend:[.55,1.1],ventre:[.95,1.45],coups:[1.5,1.72,1.94],eteint:[2.5,3.4]},
   fin:{jet:[.3,1.12],gueule:[.46,1.2],avale:[1.0,1.34],ventre:[1.2,1.62],coups:[1.7],craque:[2.05,2.4,2.75],sort:3.42},
  trace:6.4,   /* au-delà, plus rien ne vole (fumées des bougies, vapeur) */
  ponton:{bout:2.44,brise:2.84}};
/* leurs bruits : [son, secondes depuis le départ du contre, hauteur] ; le premier coup et ce qu'il brise sonnent déjà avec lui (frappeP2, frappe3, P2C) */
const GC4S={rage1:[['prend',.2],['prend',.42,1.15],['plaque',.72],['ombre',1.05],['plaque',1.85,.8],['plante',2.28],['plaque',2.36,1.1]],
  ultime:[['flamme',.3,.9],['flamme',.75],['flamme',1.15,1.1],['acier',1.62],['eclats',1.88],['plaque',2.05],['gel',2.35,1.2],['gel',3.24,1.35],['gel',3.7,1.3],['gel',4.48,1.35]],
  eclat:[['etoile',.28],['prend',.6],['ventre',.98],['brisure',1.72,1.1],['croc',1.94],['casse',2.44],['gel',2.55]],
  fin:[['flamme',.3,.9],['flamme',.66],['croque',1.12],['ventre',1.3]]};
/* mise en scène des entrées et des fins (50-mise-en-scene.js) : temps pour rendre l'image au combat après une entrée */
const SCN4_T={sortie:.9};
