/* ---------- tables du chapitre : toutes les durées (secondes) et toutes les places (unités, écran 960 × 540) ---------- */
/* TPS : tenir = avance à partir de laquelle le bouton gardé lève le dôme ; fondu : d'une attaque à l'autre, ce qui traîne au sol s'efface ; repli : le Veilleur tombé, le boss laisse passer ce qui n'est pas à moins de marge s, puis se remet en garde */
const TPS={debut:1.2,tenir:1.4,fondu:.35,repli:{marge:.45,dure:.9},recale:.2,bulle:16,mort:1.3};
const CHOC={touche:9,baisse:40,parfait:14};   /* secousses de l'écran (unités), puis leur baisse par seconde */
/* La phase I garde les places de sa planche (Veilleur en 185, 452) ; SCENE la pose à la place commune à toute la série (230, 432) */
const SCENE={dx:45,dy:-20};
/* un coup que rien n'arrête : le boss va jusqu'au Veilleur. x : de combien ; va, fin : aller, retour */
const ELAN={x:46,va:.12,fin:.5};
/* Phase I, en Difficile après la première rage : part des tours où vient le relais */
const RELAIS=.25;
