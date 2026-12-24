/* ===== fin de la phase I (planche docs/planches/c1-colosse-defaites.html) : il brise le pont, le pont cède sous lui, il s'accroche au bord, regarde le Veilleur, et lâche. Image : vidéo (LB.film, 49-films.js) ; dessin d'origine : cinematiques/c1/p1out.js. ===== */
const FP={tir:.6,coup:.8,pas:1.12,fini:1.4,genou:1.74,regard:2.2,prend:2.52,arme:2.96,frappe:3.2,cede:3.4,glisse:3.6,prise:3.84,oeil:4.12,lache:4.62,fond:5.12,court:4.62,saut:4.98,noir:[5.45,6],fin:6.1};
/* ce qu'on entend, et ce que le coup change : dégât, blessures */
const FP_SON=[
  [.08,()=>snd('chaine-arme',1,{rate:.9})],
  [FP.tir,()=>{snd('impact-lourd-c1',.9,{rate:.85});snd('tintement-c1',.6,{rate:1.3,layer:true})}],
  [FP.coup,()=>{blesse(G,'g');blesse(G,'s');G.bhp=0;boom(1.6,.28);painCry(1.5,.2)}],
  [FP.pas+.06,()=>footfall(true)],
  [FP.genou,()=>snd('impact-lourd-c1',.8,{rate:.75})],
  [FP.prend,()=>{snd('masse-leve');say(_('Staggered, the Colossus raises his hammer.','Ébranlé, le Colosse lève son marteau.'))}],
  [FP.arme+.08,()=>{whoosh(.5,.08,true);painCry(.8,.1)}],
  [FP.frappe,()=>snd('pont-brise')],
  [FP.glisse,()=>snd('chute-bloc',1,{rate:.8})],
  [FP.prise,()=>snd('frappe',.9,{rate:.8})],
  [FP.lache,()=>{snd('chute-bloc',.7);say(_(`The Colossus dives through the breach into the Foundry. The Watcher leaps after him.`,`Le Colosse plonge par la brèche dans la Fonderie. Le Veilleur saute à sa poursuite.`))}],
  [FP.saut,()=>whoosh(.5,.08,true)],
  [FP.fond,()=>snd('feu-jet',.9,{rate:.75})]];
