/* ---------- tables du chapitre : toutes les durées (secondes) et toutes les places (unités, écran 960 × 540) ---------- */
/* DEC : les planches ont le Veilleur à x 185 ; tout le tableau est posé DEC plus à droite, pour qu'il soit à HX, comme dans toute la série */
const DEC=45,HX=230,HY=452,BX=640+DEC;
const TPS={debut:1,mort:LB.CHUTE_T.ecran,fondu:.6,nom:2.9};   /* nom : le nom du boss, ce temps avant la fin de sa scène */
const CHOC={touche:9,cran:4.5,parfait:14,rage:8,baisse:40};   /* secousses de l'écran (unités), puis leur baisse par seconde ; celles des sorts et des contres sont dans leurs plans */
/* COMBAT : les mêmes règles pour toute phase jouée par 20-combat.js.
   signe : où commence un sort sur l'horloge de son plan (avant, le boss est au repos) ; souffle : d'un sort au suivant dans un combo, après le dernier coup ; lie : fondu d'une pose à l'autre ; reste : les effets du sort d'avant s'éteignent ;
   vue : au-delà, un appui est une garde ordinaire */
const COMBAT={signe:.45,souffle:.3,lie:.42,reste:.5,resteG:1.4,/* ms par image, pour cuire la scène de fin pendant l'ultime */prep:5,vue:1.4,saut:[.27,.63,66],rate:.35,nuit:2.2,
  /* ouvre : temps pour frapper, selon la difficulté (docs/decisions/2026-12-23-c6-sorts.md) */
  ouvre:{easy:1.2,normal:.9,hard:.9},
  /* marteler : n, appuis d'un sort de base et d'un finish ; dr, terrain regagné par seconde ; cad, cadence de référence ; souple : temps sans appui avant qu'elle revienne ; brise : le bouclier cède ; dit : pendant la leçon, la phrase qui explique l'échec, ce temps après l'appui ; attend : pendant la leçon, le jet tient sa place ce temps, puis l'horloge du plan recule de moitié */
  mart:{base:{easy:4,normal:6,hard:8},fin:{easy:6,normal:10,hard:12},dr:.34,cad:4.6,souple:.4,brise:LB.marteler.BRAS.brise,retour:1.1,dit:.62,attend:24},
  /* un appui pendant le silence : il frappe tout de suite */
  silence:{coup:.22},
  /* une partie finie sans scène à montrer (Épreuve, chantier) : temps laissé au contre */
  passe:1.6};
