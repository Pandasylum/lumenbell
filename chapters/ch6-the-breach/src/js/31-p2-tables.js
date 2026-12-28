/* ---------- phase II, le Roi Spectral : deux parties, armure close puis ouverte (docs/decisions/2026-12-23-c6-sorts.md ; planche docs/planches/c6-p2-sorts.html) ----------
   Mêmes règles que la phase I (21-p1-tables.js). Un seul corps : ce que casse la rage de la partie 1 reste cassé en partie 2 (restes, 19-plans-p2.js). PV et rages : LB.BOSS_OVERRIDE.ch6, clos et ouvert. */
const P2S={   /* [clé de SFX, seconde du plan, volume, 1 si seulement quand le contre part, 1 si absent en Facile] ; le marteler finit en z = départ + 60 */
  anneau:[['boit',.95,.9],['lanceC',2.02,1],['dalles',2.82,.6],['lanceC',2.9,1],['feu',4.0,.7,1],['elanG',4.3,.5,1]],
  rappel:[['boit',.95,.9],['lanceC',2.02,1],['dalles',2.82,.6],['lanceC',2.9,1],['chaine',3.9,.8],['boit',4.5,1],['chaine',5.0,.7],['feu',6.4,.7,1],['elanG',6.7,.5,1]],
  traverse:[['etoffe',1.3,1],['froid',1.4,.7],['claque',2.12,.9],['etoffe',2.7,.8],['etoffe',3.45,.7],['claque',4.36,1],['elanG',5.12,.5,1]],
  couture:[['chaine',1.2,.5],['etoffe',1.9,.9],['souffle',2.05,.8],['surcharge',3.0,.8],['montee',4.0,.7,1]],
  pierres:[['dalles',.9,1],['dalles',1.2,.8],['siffle',2.2,.6,0,1],['bloc',2.48,.8,0,1],['siffle',3.05,.6],['bloc',3.33,.8],['siffle',3.95,.7],['bloc',4.23,1.1],['fracas',5.03,.7,1]],
  bras:[['dalles',1.73,1],['racines',1.9,1],['dalles',2.72,.8],['etoffe',3.5,1.1],['elanG',4.6,.5,1]],
  oeil:[['claque',1.86,1],['murmure',2.6,1],['yeux',2.8,1],['elanG',6.25,.5,1]],
  rayon:[['dalles',1.3,.8],['montee',1.9,.9],['rayon',3.2,1],['decharge',3.34,.8],['feu',63.36,1,1],['explose',64.1,.9,1],['fracas',64.14,.6,1]],
  rage1:[['claque',2.36,1],['lanceC',3.35,1],['chaine',3.9,.9],['fracas',4.7,1],['bloc',4.8,.9],['dalles',4.9,.8],['murmure',6.0,.9,0,1],['yeux',6.15,.9,0,1],['bloc',8.48,1],['elanG',9.55,.9],['lourd',9.98,1],['bloc',10.1,1],
    ['cloche',11.18,1,1],['cloche',11.5,1,1],['cloche',11.8,1,1],['elanG',12.05,.7,1],['lourd',12.28,1,1],['lourd',12.8,1,1],['feu',13.3,1,1],['fracas',13.32,1,1],['bloc',13.55,1,1]],
  rage1B:[['claque',1.71,1],['claque',2.56,1],['boit',3.3,.9],['lanceC',4.47,1],['dalles',5.9,.6],['lanceC',5.98,1],['chaine',6.95,.8],['boit',7.6,1],['chaine',8.3,.7],
    ['dalles',10.7,1,1],['feu',10.55,.7,1],['elanG',11.25,.8,1],['lourd',11.48,1,1],['verre',11.5,1.1,1],['pluie',11.75,1,1],['lourd',12.08,1,1],['fracas',12.2,1,1],['bloc',12.4,.9,1]],
  rage2:[['dalles',1.0,1],['grondement',1.1,1],['siffle',2.8,.6],['bloc',3.08,1],['siffle',3.55,.6],['bloc',3.83,1],['lourd',4.28,.8],['dalles',4.4,.8],['dalles',6.1,1],['fracas',6.68,.8],['bloc',7.1,.7],['siffle',8.75,.8],['lourd',9.08,1],['bloc',9.12,1],
    ['dalles',10.0,1,1],['montee',10.4,1,1],['lourd',11.28,1,1],['feu',11.32,.9,1],['lourd',11.98,1,1],['elanG',12.25,.8,1],['fracas',12.7,1,1],['bloc',12.8,1,1]],
  rage2B:[['claque',1.51,1],['dalles',2.83,1],['racines',3.0,1],['dalles',3.82,.8],['etoffe',5.05,1.1],['claque',6.31,1],['etoffe',7.35,1],['claque',7.85,1],['racines',8.0,.8],
    ['feu',10.3,.9,1],['claque',10.95,1.2,1],['lourd',10.97,1,1],['lourd',11.67,1,1],['fracas',11.81,1,1],['bloc',12.0,1,1]],
  ultime:[['grondement',1.0,1],['boit',1.3,1],['montee',1.8,.9],['rayon',4.12,1],['decharge',4.3,.9],['dalles',5.28,1],['racines',5.45,.9],['dalles',6.07,.8],['murmure',6.9,.9],['yeux',7.1,.9],['claque',9.56,1.1],['dalles',10.6,.8],['montee',11.2,1],['rayon',12.5,1.1],['decharge',12.64,.9],
    ['feu',72.66,1.1,1],['explose',73.4,.9,1],['montee',73.34,1,1],['lanceC',74.14,1.3,1],['lourd',74.62,.95,1],['tonnerre',74.64,1,1],['decharge',75.12,1.2,1],['arme',75.14,1,1],['decharge',75.46,1.2,1],['foudreC',75.74,1.1,1],['fracas',75.78,1.2,1],['dalles',75.86,1,1],['bloc',76.09,1,1],['chaine',76.94,1.1,1]]};
const P2T={sons:P2S,facile:['rage1','rage2','pierres'],
  restes:(et,id,i)=>C6.restes.roi(et,i>0,id,PLANS.un),
  parties:[
    {id:'clos',sorts:{anneau:{poids:'vif'},traverse:{poids:'moyen',tient:1},couture:{poids:'lourd',tient:1,seul:1},rappel:{poids:'lourd',tient:1,dur:1,apres:1}},
      premier:'anneau',combo:{easy:[[1],[1]],normal:[[1,2],[2,2,2,3]],hard:[[1,2],[2,2,2,3]]},
      /* sa boule lui revient dans la tête, et l'armure s'ouvre : le dernier PV se prend toujours sur elle */rages:[{id:'rage1',bl:1},{id:'rage1B',bl:1}],dernier:'couture'},
    {id:'ouvert',bl:1,repos:'repos2',sorts:{pierres:{poids:'moyen'},bras:{poids:'vif'},oeil:{poids:'moyen'},rayon:{poids:'lourd',seul:1}},
      premier:'pierres',combo:{easy:[[1],[1]],normal:[[1,2],[2,2,2,3]],hard:[[1,2],[2,2,2,3]]},
      rages:[{id:'rage2',bl:2},{id:'rage2B',bl:2}],fin:'ultime'}]};
TABLES[2]=P2T;
