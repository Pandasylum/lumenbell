/* ---------- aides de dessin de l'intro et de l'outro du C3 (SC3) ----------
   Repères de la tour, du Sonneur et de la lanterne, perspective du chemin des offrandes, caméra bornée au décor.
   Villageois : 0,42 au pied de la tour ; sur le chemin, de 0,42 (y 436) à 1,3 (bord bas de l'image). Veilleur : voir veil (80-cine.js). */
const SC3=(()=>{
  const GY=432,VX=230,MOON=DEC.MOON,TX=DEC.TX,TP=DEC.TP;
  const sm=u=>{u=clp(u,0,1);return u*u*(3-2*u)};
  const pv=y=>.42+(y-436)*(1.3-.42)/(540-436);
  const pathX=(y,u)=>{const v=(y-GY)/(540-GY);return lerp(TX-26+(210-TX+26)*v,TX+26+(430-TX-26)*v,u)};
  const clampCam=(z,fx,fy)=>[z,clp(fx,480/z,W-480/z),clp(fy,270/z,H-270/z)];
  function cam(c,z,fx,fy){[z,fx,fy]=clampCam(z,fx,fy);c.save();c.translate(480,270);c.scale(z,z);c.translate(-fx,-fy)}
  const WOOD=[[338,377,.5],[398,391,.42],[560,384,.5],[606,398,.55],[812,388,.5],[148,368,.42]];
  const LP={x:500,y:408,s:.85};   /* lanterne du pied de la tour */
  const SON={x:912,y:GY+52};   /* le Sonneur */
  return{GY,VX,MOON,TX,TP,sm,pv,pathX,cam,WOOD,LP,SON};
})();
