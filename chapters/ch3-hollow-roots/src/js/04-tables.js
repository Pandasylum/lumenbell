/* ---------- tables du chapitre (secondes réelles ; règle 6 : aucun timing en dur ailleurs) ---------- */
/* Pulsation de la berceuse : 0,45 s, identique en Facile, Normal et Difficile. Tous les impacts tombent sur un multiple. */
const PULSE=.45;
/* DG : réglages de geste par difficulté (fiche § 1). act = appui avant l'impact, win = fenêtre de tap (action + grâce), perfect = parfait,
   floor = plancher entre impacts réels de sorts différents, pause = [après série réussie, ratée], hold = tenue maximale continue (FATIGUE),
   holdReq = tenue exigée la plus longue. Valeurs provisoires. Aucune de ces valeurs ne change le rythme interne des attaques. */
const DG={
  easy:  {act:.67,win:.726,perfect:.16, floor:.6, pause:[1.45,.95],hold:2.10,holdReq:.6},
  normal:{act:.33,win:.393,perfect:.08, floor:.75,pause:[1.20,.80],hold:1.46,holdReq:.6},
  hard:  {act:.20,win:.26, perfect:.048,floor:1.05,pause:[.95,.60], hold:1.24,holdReq:.6}
};
/* SP : sorts, rages et dernier assaut par phase (p1, p2, p3a, p3b), remplis lot par lot depuis la fiche. Vide au lot 1. */
const SP={p1:{},p2:{},p3a:{},p3b:{}};
