/* ================= ENTRÉES DU COLOSSE, trois phases (planche docs/planches/c1-colosse-entrees.html, validée le 23 décembre) =================
   E1, E2, E3 portent tous les instants, En_SON ce qu'on entend. Image : vidéo (LB.film, 49-films.js) ; dessin d'origine : cinematiques/c1/entrees.js. */
/* ===== entrée de la phase I : il vient à pas lourds en traînant sa boule derrière lui, le bras tiré derrière le torse, s'arrête devant la lumière, fait tourner la boule et l'abat sur les dalles, puis ouvre les ailes et rugit. ===== */
const E1={noir:.6,pas:[.85,1.5,2.14,2.78,3.4,3.94],arret:4.1,voit:4.42,arme:4.8,tourne:5.3,abat:5.62,tire:5.95,souffle:6.0,cri:6.42,finCri:7.55,garde:8.25,fin:8.5};
/* ce qu'on entend sur le pont */
const E1_SON=[[.01,()=>{boom(1.6,.1);whoosh(1.2,.05,true)}],...[.42,.84,1.26,1.68,2.1].map(t=>[t,()=>footfall(false)]),
  ...E1.pas.map((t,i)=>[t,()=>{footfall(true);if(i%2===0)snd('chaine',.7,{rate:.8})}]),[E1.voit,()=>snd('tintement-c1',.5,{rate:1.15})],
  [E1.arme,()=>snd('chaine-arme')],[E1.tourne,()=>whoosh(.5,.08,true)],[E1.abat,()=>{snd('impact-lourd-c1',1,{rate:.8});boom(1.2,.14)}],[E1.cri,()=>{roar();boom(.8,.14)}],[E1.finCri+.44,()=>footfall(true)]];
/* ===== entrée de la phase II : il tombe du pont sur le dos, ouvre ses ailes au ras de la lave, remonte en deux battements ; le Veilleur se reçoit sur son bloc, il le trouve des yeux et rugit. ===== */
const E2={noir:.45,pierres:.2,tombe:.5,vire:1.3,ouvre:1.56,creux:1.8,bat:[2.12,2.64],pose:2.86,voit:3.1,arme:3.44,cri:3.76,finCri:4.89,garde:5.6,fin:5.85};
/* ce qu'on entend à la Fonderie */
const E2_SON=[[.02,()=>whoosh(1.2,.06,false)],[.62,()=>snd('chute-bloc',.6,{rate:.8})],[E2.vire,()=>whoosh(.4,.08,true)],[E2.ouvre,()=>{snd('ailes',1,{rate:.7});snd('grondement-c1',.8)}],
  ...E2.bat.map(t=>[t-.06,()=>snd('ailes',.8,{rate:.8})]),[E2.pose,()=>footfall(false)],[E2.cri,()=>{roar();snd('ailes',.8,{rate:.75})}]];
/* ===== entrée de la phase III : sa silhouette passe devant la lune, son ombre grandit sur la neige, il s'écrase genou et poing au sol ; le choc fait sonner la cloche ; il relève la tête, se redresse et rugit. ===== */
const E3={noir:.45,vol:[.12,1.5],ombre:1.12,voitH:1.12,choc:1.98,queue:2.3,tete:2.72,voit:2.94,pousse:3.12,pied:3.46,dresse:3.66,cri:4.1,finCri:5.2,garde:5.86,fin:6.1};
/* ce qu'on entend au Clocher */
const E3_SON=[[.02,()=>whoosh(.9,.06,true)],[.3,()=>footfall(false)],[.62,()=>{footfall(false);snd('ailes',.5,{rate:.8})}],[.94,()=>footfall(false)],[1.16,()=>snd('ailes',.4,{rate:.8})],
  [E3.choc-.42,()=>whoosh(.5,.08,true)],[E3.choc,()=>{boom(.8,.18);snd('impact-lourd-c1',1,{rate:.7});footfall(true)}],[E3.choc+.12,introBell],[E3.queue,()=>snd('coup-sourd',.5)],[E3.pied,()=>footfall(true)],
  [E3.cri,()=>{roar();boom(.8,.14)}],[E3.finCri+.44,()=>footfall(false)]];
