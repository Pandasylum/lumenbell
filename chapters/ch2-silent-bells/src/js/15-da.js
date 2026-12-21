/* ---------- DA2 : socle graphique du Chapitre II ----------
   Reprend les aides de LB.da (shared/js/22-da-kit.js) par référence, ajoute la palette de la cale et un cache de plans hors écran par scène.
   Plans : créés à la demande, recréés si l'échelle change, libérés quand on quitte la scène (LB.da.free() avec eux). */
const DA2=(()=>{
const PAL={top:'#04141c',mid:'#0d4750',src:'#a6e3cc',mat:'#22262a',acc:'#6a3a24',lamp:LB.BRAND.lantern,lampHi:'#fffbe3'};
/* scènes : menu, intro, une par phase (p1 p2 p3), outro */
const SCENES=['menu','intro','p1','p2','p3','outro'];
/* ordre de pose des cinq plans (du fond vers l'avant) : grande source, lointain, structure, sol, air. Rien n'y est encore dessiné (lots suivants). */
const PLANES=['source','far','structure','floor','air'];
let cur=null,store={};
function leave(){store={};LB.da.free()}
/* entrer dans une scène : quitter la précédente libère ses plans */
function enter(scene){if(scene===cur)return;if(cur!==null)leave();cur=scene;LB.mem.enter(scene)}
/* plan hors écran de la scène : make(sc) -> canvas ; refait si l'échelle sc change */
function plane(scene,id,sc,make){enter(scene);let e=store[id];if(!e||e.s!==sc)e=store[id]={s:sc,c:make()};return e.c}
LB.mem.onLost(()=>{store={}});   /* calques vidés par le navigateur : chaque plan est refait à l'accès suivant */
return Object.assign({},LB.da,{PAL,SCENES,PLANES,enter,leave,plane,scene:()=>cur});
})();
