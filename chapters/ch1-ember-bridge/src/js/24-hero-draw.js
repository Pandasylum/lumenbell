/* ---------- drawing helpers ---------- */
/* Le Veilleur (corps, sceptre-lanterne, poses, bouclier, éclats) est commun à la série : shared/js/20-watcher.js
   (LB.drawWatcher, LB.WATCHER_POSES, LB.drawBlock). Les phases ne gardent que leur chorégraphie (positions, contres, finale). */
/* Éclat de lanterne : rayon court entre deux points */
/* rayon de la lanterne (phases I à III du Chapitre I) : un coin de lumière en aplats nets, comme la lumière de la phase I (plus de dégradé : LB.lanternBeam reste réservé au Chapitre II) */
const lanternBeam=(a,b,w,al)=>{if(al<=0)return;const n=1-(1-al);FXN.rayon(ctx,a,b,al>=1?.5:.5+(1-al)*.48,w*1.35)};
