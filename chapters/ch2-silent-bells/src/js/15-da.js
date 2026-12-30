/* ---------- DA2 : socle graphique du Chapitre II ----------
   Reprend les aides de LB.da (shared/js/22-da-kit.js) par référence, ajoute la palette de la cale et un cache de plans hors écran par scène.
   Plans : créés à la demande, recréés si l'échelle change, libérés quand on quitte la scène (LB.da.free() avec eux). */
const DA2=(()=>{
/* scènes : menu, intro, une par phase (p1 p2 p3), outro */
const SCENES=['menu','intro','p1','p2','p3','outro'];
let cur=null,store={},av=null;   /* av : plans de la scène qui vient, préparés pendant la carte de victoire (LB.prep), adoptés par enter() */
function leave(garde){store={};if(!garde)LB.da.free()}
/* entrer dans une scène : quitter la précédente libère ses plans */
function enter(scene){if(scene===cur)return;if(cur!==null)leave(LB.mem.attendu()===scene);/* les lueurs cuites d'avance pour cette scène restent */cur=scene;if(av&&av.scene===scene)store=av.store;av=null;LB.mem.enter(scene)}
/* plan hors écran de la scène : make(sc) -> canvas ; refait si l'échelle sc change */
function plane(scene,id,sc,make){let m=store;if(LB.prep.actif()&&scene!==cur){if(!av||av.scene!==scene)av={scene,store:{}};m=av.store}else{enter(scene);m=store}
  let e=m[id];if(!e||e.s!==sc){LB.prep.point();e=m[id]={s:sc,c:make()}}return e.c}
LB.mem.onLost(()=>{store={};av=null});   /* calques vidés par le navigateur : chaque plan est refait à l'accès suivant */
return Object.assign({},LB.da,{SCENES,enter,leave,plane,scene:()=>cur});
})();
