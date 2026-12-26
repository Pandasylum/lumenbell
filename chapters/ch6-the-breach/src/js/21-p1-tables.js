/* ---------- phase I, le Doyen : ses sorts, ses combos (docs/decisions/2026-12-23-c6-sorts.md ; planche docs/planches/c6-p1-sorts.html) ----------
   Un sort a toujours le même déroulé et les mêmes temps, dans toutes les difficultés. poids : la pause d'après (LB.RECUP). seul : son contre est dans le geste (boule, marteler), il ne peut finir qu'un combo. tient : un seul par combo.
   combo : tailles tirées au sort avant puis après la première rage (celles de l'Ancien du C2). apres : seulement après la rage. */
const P1S={   /* les bruits de chaque sort : [clé de SFX, seconde du plan, volume, 1 si seulement quand le contre part]. Le choc de la garde, le raté, la riposte et l'impact viennent du combat. */
  encensoir:[['lanceC',1.92,.9],['lanceC',2.84,1],['chaine',3.7,.6],['elanG',5.4,.6,1]],
  cle:[['cle',1.75,.7],['dalles',2.05,.8],['dalles',2.62,1],['dalles',3.5,.8],['elanG',6.1,.5,1],['bloc',6.72,.6,1]],
  etole:[['etoffe',1.3,.9],['etoffe',2.3,.7],['claque',2.72,.8],['etoffe',4.82,1],['feu',7.4,.8,1]],
  flammes:[['chaine',1.0,.5],['brulot',2.02,1],['souffle',3.4,.8],['feu',3.75,.6],['surcharge',4.5,.8],['montee',5.25,.7,1]],
  flamme:[['souffle',1.1,.8],['brulot',2.05,1],['decharge',2.3,.7],['feu',62.32,1,1],['explose',62.78,.8,1]],
  silence:[['murmure',1.15,1],['yeux',1.6,1],['lanceC',5.38,1],['elanG',7.88,.5,1]],
  mesure:[['lanceC',1.82,1],['murmure',2.75,.9],['yeux',2.9,.9],['lanceC',4.48,1],['elanG',6.95,.5,1]],
  rage1:[['porte',1.2,1],['porte',1.95,1],['murmure',2.2,.8],['lanceC',3.1,1],['porte',4.35,1.05],['dalles',4.6,.8],['lanceC',6.08,1],['etoffe',7.2,1],['claque',7.95,1],['lanceC',10.1,1],
    ['montee',11.3,1,1],['elanG',12.2,1,1],['lourd',12.7,1,1],['bloc',13.05,1,1],['fracas',13.32,.9,1]],
  rage2:[['tinte',1.75,1],['cle',2.0,.8],['cle',3.0,1],['cle',3.85,1],['murmure',4.75,.9],['yeux',4.95,.9],['dalles',6.3,1],['dalles',6.8,1],['cle',8.24,1.2],
    ['surcharge',9.9,1,1],['foudre',10.9,1,1],['lourd',10.92,1,1],['foudre',11.48,1.1,1],['fracas',11.55,1,1],['bloc',12.0,1,1]],
  ultime:[['boit',1.3,1],['montee',1.6,.9],['brulot',2.6,1],['lanceC',4.12,1],['explose',4.5,.8],['explose',5.35,.9],['dalles',5.5,1],['lanceC',7.32,1],['explose',7.7,.8],['surcharge',8.0,1.1],['brulot',9.31,1.1],['decharge',9.51,1],
    ['feu',69.55,1.1,1],['explose',70.13,.9,1],['surcharge',70.43,1.1,1],['lourd',71.55,0.95,1],['feu',71.58,1,1],['verre',71.58,1.3,1],['pluie',71.86,1,1],['montee',71.63,1,1],['decharge',72.08,0.8,1],['decharge',72.53,1,1],['elanG',72.88,1,1],['lourd',73.17,1,1],['planches',73.31,1.1,1],['bois',73.33,1,1],['porte',73.74,1.05,1],['explose',73.76,1.15,1],['braises',74.08,0.9,1]]};
const P1T={
  sons:P1S,
  /* sa phrase de combat, dite une fois, dans la pause après son premier contre : personne ne parle pendant un coup. apres : silence avant, dure : temps de la dire */
  dit:{son:'doyen4',apres:.35,dure:3.3},
  sorts:{encensoir:{poids:'vif'},cle:{poids:'moyen'},etole:{poids:'moyen',tient:1},flammes:{poids:'lourd',tient:1,seul:1},flamme:{poids:'lourd',seul:1},silence:{poids:'moyen'},mesure:{poids:'moyen',dur:1,apres:1}},
  premier:'encensoir',
  combo:{easy:[[1],[1]],normal:[[1,2],[2,2,2,3]],hard:[[1,2],[2,2,2,3]]},
  rages:['rage1','rage2'],fin:'ultime',facile:['rage1'],
  restes:(et,id,i,bl)=>[...(bl>0?PLANS.un('porte',C6.restes.porte):[]),...(bl>1?PLANS.un('gardiens',C6.restes.gardiens):[])]};
TABLES[1]=P1T;S=Object.assign(neuf('normal',1),{mode:'menu'});
