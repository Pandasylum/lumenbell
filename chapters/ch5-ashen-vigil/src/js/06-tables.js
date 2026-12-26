/* ---------- tables du chapitre : durées (secondes) et places (unités, écran 960 × 540) ----------
   Les pieds du Veilleur (HX), le sol (HY) et le vieil homme en garde (GX) sont ceux des planches validées : 18-jeu.js. Le rythme des sorts : 17-rythme.js. */
const TPS={debut:1.2,mort:LB.CHUTE_T.ecran,demiTour:2.4,
  raccord:.38,     /* d'un plan à l'autre, la pose se fond */
  retour:.95,      /* il revient en garde après une ouverture manquée */
  echec:.2,        /* un sort raté : il se reprend ce temps après le dernier coup */
  bras:1.35,       /* le bras du géant rentre dans la dune */
  leve:1.4,        /* bouton gardé en avance : le dôme se lève au plus tôt ce temps avant le sort */
  avance:80,       /* pas de marche calculés d'avance par image (120 par seconde de plan) */
  appui:.12,       /* l'appui qui frappe : le dessin rejoint son élan */
  chute:.45,       /* saut du Veilleur : rapidité de la montée */
  sang:.35};       /* il accuse un coup */
const CHOC={touche:9,contre:12,baisse:40,parfait:14};   /* secousses de l'écran (unités), puis leur baisse par seconde */
