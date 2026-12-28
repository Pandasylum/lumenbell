/* ---------- phase III, Nocthrys puis le Monstre : trois parties (docs/decisions/2026-12-23-c6-p3-paliers.md, 2026-12-23-c6-sorts.md ; planche docs/planches/c6-p3-sorts.html) ----------
   selle : le Roi sur le dragon ; terre : le Roi à pied, la bête couchée ; monstre : il a tout pris. PV et seuils : LB.BOSS_OVERRIDE.ch6 (shared/js/18-boss-diff.js). Champs : 21-p1-tables.js et l'en-tête de 20-combat.js.
   Marteler : le combat fait durer le geste 60 s au plus sur l'horloge du plan ; ce qui suit la victoire s'écrit donc après 60 (M, l'instant du dernier appui). */
const P3M={souffle:63.05,lanterne:62.75,prise:66.3,rage1:72.75,rage2:70.95,rage3:70.95,ultime:72.45},
  apresM=(k,L)=>L.map(([n,t,v])=>[n,+(P3M[k]+t).toFixed(2),v,1]);
const P3S={
  morsure:[['gronde',1.5,.7],['elanG',1.85,.6,0,1],['elanG',2.8,.6],['gronde',3.8,.8],['lourd',4.6,1],['obsi',4.66,.8],['montee',6.05,.6,1],['obsi',6.56,.8,1]],
  souffle:[['dalles',.8,.5],['dalles',1.04,.5],['gronde',1.0,.8],['boit',1.3,1],['souffle',2.4,.8],['brulot',2.85,1.2],['feu',3.0,.8],...apresM('souffle',[['feu',0,1.2],['surcharge',.36,.9],['explose',.56,1.1],['obsi',.6,1]])],
  plaques:[['gronde',.8,.9],['obsi',1.35,.6],['pluie',1.6,.7],['boit',1.9,.8],['elanG',3.7,.8,1],['obsi',4.1,1.1,1],['explose',4.12,.7,1]],
  reconnait:[['gronde',1.4,.7],['elanG',1.65,.6],['murmure',2.95,.6],['chaine',3.9,.8],['chaine',4.8,.8],['chaine',5.6,1],['montee',6.5,.8,1],['decharge',7.25,1,1]],
  rage1:[['ailes',.85,1.1],['dalles',.98,1],['ailes',1.42,1],['vent',1.95,.8],['gronde',2.7,.6],['ailes',3.35,.6],['ailes',3.95,.9],['elanG',4.3,1],['ailes',4.75,1.1],['siffle',5.32,.9],['lourd',5.93,1.1],['fracas',5.96,.9],['obsi',6.0,.7],['ailes',7.95,.7],['lourd',8.2,1.1],['obsi',8.26,.9],['elanG',9.62,.7],['gronde',10.7,.9],['boit',11.0,1],['souffle',12.1,.8],['brulot',12.55,1.3],['feu',12.7,.9],
    ...apresM('rage1',[['feu',0,1.2],['surcharge',.36,1],['explose',.56,1.2],['verre',.58,1.3],['pluie',.7,1],['verre',1.0,1],['lourd',1.42,1.1],['bloc',1.5,1]])],
  griffes:[['chaine',1.4,.5],['elanG',1.55,.6],['elanG',2.5,.6],['montee',3.45,.6,1],['decharge',3.95,.7,1]],
  tete:[['chaine',1.4,.5],['elanG',1.55,.6],['chaine',2.8,1],['gronde',3.2,.9],['lourd',4.05,1.1],['obsi',4.1,.8],['bloc',4.12,.7],['montee',5.4,.7,1],['chaine',5.95,1,1],['decharge',6.05,1,1]],
  boit:[['chaine',1.0,.6],['boit',1.15,1],['murmure',1.4,.7],['brulot',3.0,1],['souffle',3.1,.9],['elanG',5.3,.8,1],['feu',5.7,1,1],['explose',5.72,.7,1]],
  griffesM:[['elanG',1.55,.7,0,1],['elanG',2.45,.7],['gronde',3.4,.8],['lourd',4.15,1.1],['obsi',4.2,.9],['montee',5.55,.6,1],['decharge',6.05,.8,1]],
  ailes:[['ailes',1.2,.9],['ailes',2.12,1.2],['vent',2.2,1],['obsi',2.3,.6],['pluie',2.7,.7],['elanG',4.3,.7],['montee',5.3,.6,1],['decharge',5.8,.8,1]],
  retenue:[['elanG',1.55,.7],['gronde',2.8,.7],['murmure',3.7,1],['yeux',3.9,.8],['montee',6.6,.7,1],['decharge',7.15,.9,1]],
  coeur:[['yeux',1.05,1],['boit',1.2,1],['vent',1.4,.6],['brulot',3.0,1.1],['souffle',3.05,1],['elanG',5.3,.9,1],['feu',5.7,1.1,1],['explose',5.72,.9,1]],
  lanterne:[['yeux',1.0,.9],['murmure',1.1,.8],['etoffe',1.95,1],['claque',2.12,1],['boit',2.55,1.1],...apresM('lanterne',[['claque',.1,1.2],['feu',.12,1.1],['surcharge',.47,.9],['explose',.6,1.2]])],
  prise:[['elanG',1.55,.7],['elanG',2.45,.7],['gronde',3.4,.8],['lourd',4.15,1.1],['obsi',4.2,.9],['yeux',4.7,.9],['etoffe',5.5,1],['claque',5.67,1],['boit',6.1,1.1],...apresM('prise',[['claque',.1,1.2],['feu',.12,1.1],['surcharge',.47,.9],['explose',.6,1.2]])],
  rage2:[['lampe',.95,1],['murmure',1.2,1],['yeux',2.1,.8],['elanG',2.6,.8],['yeux',3.45,.8],['elanG',3.95,.8],['yeux',4.8,.8],['lourd',5.75,1.1],['obsi',5.8,.8],['murmure',7.1,1],['boit',9.15,1.1],['vent',9.4,.8],['souffle',10.75,1.2],['gronde',10.85,1],
    ...apresM('rage2',[['montee',.1,1],['surcharge',.35,.9],['tour',.68,1.1],['explose',.72,1.1],['decharge',1.12,1],['lourd',1.95,1.1],['fracas',2.0,.9]])],
  rage3:[['gronde',1.0,1],['dalles',1.5,.8],['dalles',2.2,.9],['lourd',2.55,1],['ailes',3.8,1],['lourd',4.55,1.2],['fracas',4.6,1],['obsi',4.62,.8],['ailes',5.9,.9],['ailes',6.62,1.2],['vent',6.7,1],['pluie',7.1,.6],['elanG',8.8,.7],['dalles',10.2,.9],['lourd',10.77,1.1],
    ...apresM('rage3',[['feu',0,1.2],['roche',.55,1],['elanG',1.45,1],['fracas',1.8,1.2],['lourd',1.82,1.2],['bloc',2.0,1.1],['bloc',2.5,.9]])],
  ultime:[['boit',1.1,1.1],['vent',1.3,1],['gronde',2.0,1],['elanG',3.8,.8],['lourd',5.55,1.2],['obsi',5.6,1],['murmure',6.9,1],['yeux',7.2,.9],['elanG',9.4,.8],['etoffe',11.65,1],['claque',11.82,1],['boit',12.25,1.2],
    ...apresM('ultime',[['claque',.1,1.2],['feu',.12,1.1],['surcharge',.4,1],['explose',.6,1],/* son dernier contre : les bruits de la planche de la fin */['montee',.6,1],['rayon',1.6,1],['lourd',1.78,.95],['vent',1.8,1.3],['porte2',2.7,1.1],['onde6',2.8,1.2],['tour',3.25,1.1],['fracas',3.3,1.4],['bloc',3.6,1]])]};
/* le décor déjà cassé sous un plan : l'armure du Roi depuis la phase II, la dalle du vitrail après la rage en selle, celle du jour après la première rage du Monstre */
const restesP3=(et,id,i,bl)=>{const R=C6.PLANS[3].restes,L=[PLANS.un('roi',R.roi)];if(i===2)L.push(PLANS.un('armure',R.armure));if(i>0||bl>0)L.push(PLANS.un('verre',R.verre));if(i===2&&bl>0)L.push(PLANS.un('jour',R.jour));return L};
const TAILLES3={easy:[[1],[1]],normal:[[1,2],[2,2,2,3]],hard:[[1,2],[2,2,2,3]]};
TABLES[3]={sons:P3S,restes:restesP3,parties:[
  {id:'selle',premier:'morsure',combo:TAILLES3,rages:['rage1'],facile:['rage1','morsure'],
    sorts:{morsure:{poids:'moyen'},souffle:{poids:'lourd',seul:1},plaques:{poids:'lourd',tient:1,seul:1},reconnait:{poids:'moyen'}}},
  {id:'terre',bl:1,repos:'reposT',premier:'griffes',combo:{easy:[[1],[1]],normal:[[1,2],[1,2]],hard:[[1,2],[1,2]]},rages:[],
    sorts:{griffes:{poids:'vif'},tete:{poids:'moyen'},boit:{poids:'lourd',tient:1,seul:1}}},
  {id:'monstre',repos:'reposM',premier:'griffesM',combo:TAILLES3,rages:['rage2','rage3'],facile:['rage2','griffesM'],fin:'ultime',
    sorts:{griffesM:{poids:'moyen'},ailes:{poids:'moyen',tient:1},retenue:{poids:'moyen'},coeur:{poids:'lourd',tient:1,seul:1},lanterne:{poids:'lourd',seul:1},prise:{poids:'lourd',seul:1,dur:1,apres:1}}}]};
/* ---------- ses scènes (27-p1-scenes.js) : l'arrivée de Nocthrys, le dragon qui s'écrase, il lui prend tout, tout tombe ----------
   Les musiques des passages et de la fin portent en tête le silence du contre qui se termine (tue). */
SC[3]={
  entree:{n:11,d:10,nomD:[-312,-34],dit:[[5.8,9.4]],sons:[['ailes',1.2,.9],['gronde',4.4,1.15]]},
  passages:[
    {n:12,d:10,tue:-1.2,fondu:1,dit:[],sons:[['roche',1,.9],['lourd',3.52,1.2],['fracas',3.57,1.3],['bloc',4.05,1.15]]},
    {n:13,d:18,tue:-1.2,fondu:1,eclat:1,dit:[[1.2,3.6],[3.8,5.3],[8.6,9.7],[9.9,11.8]],sons:[['prends1',1.19],['prends2',3.81],['mue',7.6,.7],['prends3',8.59],['prends4',9.83],['lourd',12.17,1.2],['fracas',12.22,1],['ailes',13.7,1.1]]}],
  fin:{n:14,d:24.6,tue:2.52,de:5.1,dit:[[8.3,11.9],[17.7,23.3]],sons:[['verre',7.18,1.3],['fracas',7.22,1],['verre',13.38,1.2]]}};
