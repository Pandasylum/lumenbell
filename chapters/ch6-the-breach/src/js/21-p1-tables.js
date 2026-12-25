/* ---------- phase I, le Doyen : ses sorts, ses combos (docs/decisions/2026-12-23-c6-sorts.md ; planche docs/planches/c6-p1-sorts.html) ----------
   Un sort a toujours le même déroulé et les mêmes temps, dans toutes les difficultés. poids : la pause d'après (LB.RECUP). seul : son contre est dans le geste (boule, marteler), il ne peut finir qu'un combo. tient : un seul par combo.
   combo : tailles tirées au sort avant puis après la première rage (celles de l'Ancien du C2). apres : seulement après la rage. */
const P1T={
  sorts:{encensoir:{poids:'vif'},cle:{poids:'moyen'},etole:{poids:'moyen',tient:1},flammes:{poids:'lourd',tient:1,seul:1},flamme:{poids:'lourd',seul:1},silence:{poids:'moyen'},mesure:{poids:'moyen',dur:1,apres:1}},
  premier:'encensoir',
  combo:{easy:[[1],[1]],normal:[[1,2],[2,2,2,3]],hard:[[1,2],[2,2,2,3]]},
  rages:['rage1','rage2'],fin:'ultime',
  /* la fin : l'instant du dernier contre où la scène de fin prend la suite */
  scene:{fin:3.6}};
TABLES[1]=P1T;S=Object.assign(neuf('normal',1),{mode:'menu'});
