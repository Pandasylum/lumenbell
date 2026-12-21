/* Chapitre II : l'entrée de la phase I (nom du boss), reprise à l'instant du titre ; carte de défaite */
function PIL_def(){deathCard()}
window.__phaseCine=()=>{S=fresh('normal');S.cineDone={};S.phase=1;S.bossMax=S.d.bd.hp;S.bossHp=S.bossMax;resetPhaseState();hud();const lance=()=>{playCine(1,'in',()=>{if(PIL.ecran==='phase')lance()});S.cine.t0=gt-CINE_P2.title+.4};lance()};
