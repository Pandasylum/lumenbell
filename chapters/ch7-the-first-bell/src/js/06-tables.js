/* ---------- tables du chapitre : toutes les durées (secondes) et toutes les places (unités, écran 960 × 540) ---------- */
const HX=230,HY=432,BX=712;   /* phase III, le temps du chantier : pieds du Veilleur, sol, boss. La montée et le Premier ont les leurs (C7M.HX, C7M.ZV ; C7P.HX, C7P.GY) */
/* LE TEMPS DU CHANTIER (30-chantier.js), phase III ; la montée et le Premier ont leurs tables (21-p1-tables.js, 31-p2-tables.js). Par phase. serie : coups d'une série selon la difficulté ; pas : écart entre deux coups, le même dans les trois difficultés (Difficile n'accélère jamais) ;
   annonce : le premier coup se voit venir ; tenus : au rang dit, un sort à tenir au lieu de taper, {d : temps à tenir (plus court en Facile seulement), autour : il tourne autour du Veilleur, sinon il passe par-dessus le dôme, vortex : tenir puis relâcher} (docs/GRAMMAIRE-SORTS.md) ; rages : une série par rage ; fin : le dernier assaut. */
const COUPS={
  3:{serie:{easy:3,normal:4,hard:4},pas:.9,annonce:1.5,tenus:{0:{d:{easy:.8,normal:1.2,hard:1.2},autour:true},2:{d:{easy:1.1,normal:1.4,hard:1.4},autour:true,vortex:true}},rages:[{n:5,pas:.8},{n:6,pas:.8}],fin:{n:6,pas:.8}}};
/* vol : durée du vol d'un coup jusqu'au Veilleur ; tenir : [écart au moins entre le coup d'avant et un sort tenu, avance à partir de laquelle le bouton lève un dôme] ; la pause après une série est commune à tous les chapitres (LB.RECUP) ; contre : [impact, fin] d'un contre simple, d'un contre de rage (foudre) */
const TPS={entree:2.6,debut:1.2,vol:.8,tenir:[1.5,1.4],contre:{simple:[.55,1.1],rage:[1.5,2.7]},charge:1.05,ko:2.4,mort:LB.CHUTE_T.ecran};
const CHOC={touche:9,contre:12,rage:10,fin:18,baisse:40,parfait:14};   /* secousses de l'écran (unités), puis leur baisse par seconde */
