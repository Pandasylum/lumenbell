/* ---------- LB.impact : le coup porté des contres simples (commun à la série ; planche c3-contres v2 validée, 13 déc. 2026) ----------
   Un contre qui touche s'arrête un instant (arrêt sur image), l'écran tremble, un éclair bref, une étoile d'ambre à douze branches, deux ondes et des éclats
   (bois sombre et ambre) qui retombent. Aplats seulement : ni dégradé, ni halo. Les rages et les ultimes gardent leur foudre (26-foudre.js).
   T : réglages. stop(d) : arrêt sur image de d s (temps réel ; la boucle du chapitre ne fait pas avancer son horloge tant que hold(dt) répond vrai).
   draw(c, d, p, k, seed) (27-contre.js) : la lumière qui traverse, l'éclat, l'onde et la matière qui vole, d = secondes depuis le coup, p = point, k = taille (1 coup plein, .4 écho).
   T.mat : [clair, sombre, chaud] matière du boss, ou une fonction qui la rend, donnée par le chapitre (défaut : la pierre du Colosse).
   shake(d, k) : secousse à ajouter à celle du chapitre ; flash(d, k) : opacité de l'éclair (voile clair plein écran, au plus T.flashMax). ---------- */
LB.impact=(()=>{
  const T={stop:.09,shake:11,flash:.3,flashMax:.5,life:1.1,mat:null};
  let left=0;
  const bmp=(d,a,b)=>d<0||d>b?0:d<a?d/a:1-(d-a)/(b-a);
  const star=(c,x,y,r,n,rot,col,k)=>{if(r>1)LB.fx.etoile(c,x,y,r,n,rot,col,k)};
  return{T,star,
    shake:(d,k)=>bmp(d,.02,.45)*T.shake*(k||1),
    flash:(d,k)=>bmp(d,.015,.12)*T.flash*(k||1)*LB.access.voile(),
    stop:d=>{left=Math.max(left,d==null?T.stop:d)},
    hold:dt=>{if(left<=0)return false;left-=dt;return true}}})();
