/* ---------- tables du chapitre : toutes les durées (secondes) et toutes les places (unités, écran 960 × 540) ---------- */
const HY=432;   /* le sol du décor prêté à la fin (12-decor.js, 80-cine.js). Chaque phase a ses places : C7M.HX, C7M.ZV ; C7P.HX, C7P.GY ; C7U.HX, C7U.GY */
/* debut : le calme avant le premier sort ; ko : du dernier coup à la carte ; mort : de la chute du Veilleur à la carte */
const TPS={debut:1.2,ko:2.4,mort:LB.CHUTE_T.ecran};
const CHOC={touche:9,contre:12,rage:10,fin:18,baisse:40,parfait:14};   /* secousses de l'écran (unités), puis leur baisse par seconde */
