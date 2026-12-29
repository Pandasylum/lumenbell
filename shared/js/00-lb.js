/* ---------- shared/ : commun à la série (voir shared/NOTES.md). Un seul objet, LB, dans l'IIFE du chapitre ---------- */
const LB={};
/* Polices du canvas : mêmes familles que --font-display / --font-body du CSS (build/fonts.css, inlinées par le build) */
LB.FONT={display:'"Alegreya SC",Georgia,serif',body:'"Alegreya Sans",system-ui,sans-serif'};
/* Écran tactile (pointer:coarse) : une seule détection pour toute la série, lue au chargement. */
LB.coarse=!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches);
/* Plafond du rapport de pixels sur tactile : constante unique (voir docs/decisions/2026-11-08-plafond-dpr-tactile.md) */
LB.DPR_COARSE_MAX=1.5;
/* Rapport de pixels du canvas principal du Chapitre I et défaut de LB.cacheLayer : plafond LB.DPR_COARSE_MAX sur tactile, 2 sinon */
/* Mode économe (LB.mem.lost : le navigateur a vidé des calques au moins deux fois sur cet appareil) : mêmes calques et canvas qu'un tactile, dès le chargement suivant. */
LB.lowMem=false;try{LB.lowMem=localStorage.getItem('lb-lowmem')==='1'}catch(e){}
LB.DPR_MAX=LB.coarse||LB.lowMem?LB.DPR_COARSE_MAX:2;
/* Type d'écran d'un chapitre (36-ecran.js) : pc = fenêtre large, tel = téléphone en paysage. pc : marges de l'arène (px), net = finesse visée du dessin (points par unité). LB.pc : lu au chargement, jamais vrai au hub. */
LB.ECRAN_T={pcMq:'(min-width:901px) and (min-height:521px) and (min-aspect-ratio:5/4)',telMq:'(max-height:520px) and (orientation:landscape)',
  pc:{side:14,padV:12,net:1.5}};
LB.pc=!!(window.matchMedia&&matchMedia(LB.ECRAN_T.pcMq).matches&&document.getElementById('c'));
/* Au PC, l'arène remplit l'écran : le dessin monte par quarts jusqu'à net (écran ordinaire) ; un écran à haute densité garde son rapport */
LB.dpr=(()=>{const r=window.devicePixelRatio||1,P=LB.ECRAN_T.pc;if(!LB.pc||LB.coarse)return Math.min(LB.DPR_MAX,r);
  const aw=Math.min(innerWidth-2*P.side,(innerHeight-2*P.padV)*16/9);return Math.min(LB.DPR_MAX,Math.max(1,r,Math.min(P.net,Math.ceil(aw*r/960*4-.2)/4)))})();
LB.$=id=>document.getElementById(id);
/* horloge réelle des effets (contres, parfait), en secondes ; une scène en temps simulé la remplace le temps d'un appel (cour d'entraînement du hub) */
LB.heure=()=>performance.now()/1000;
/* Calque hors écran : canvas de w x h unités logiques dessiné une fois par draw(cx), puis posé par drawImage(canvas,0,0,w,h).
   o.k : rapport de pixels (défaut LB.dpr) ; o.y0 : première rangée logique conservée (calque en bande, h = bord bas) ;
   o.round : arrondi de la taille en pixels (défaut Math.ceil) ; o.jet : calque de travail ou refait par son module (LB.mem.onLost), sa recette n'est pas gardée.
   La recette gardée retient tout ce qu'elle nomme : un dessin fait à partir de grands calques de travail prend o.jet, sinon ces calques restent en mémoire. Le contexte reçu a déjà la transformation k (et le décalage de y0). */
LB.cacheLayer=(w,h,draw,o)=>{
  o=o||{};const k=o.k||LB.dpr,rd=o.round||Math.ceil,ty=Math.floor((o.y0||0)*k);
  const c=document.createElement('canvas');c.width=rd(w*k);c.height=Math.max(1,rd(h*k)-ty);
  const paint=e=>{const x=e.getContext('2d');x.setTransform(k,0,0,k,0,-ty);draw(x)};paint(c);if(LB.prep)LB.prep.peint(c);
  if(LB.mem){LB.mem.watch(c);if(!o.jet)LB.mem.keep(c,paint)}return c;   /* gardé avec sa recette : redessiné si le navigateur le vide */
};
