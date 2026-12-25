/* ---------- film3 : quelle scène spectaculaire se joue à l'instant t (planche docs/planches/src-c3-spectacle, validée le 25 déc. 2026) ----------
   Rend { pose, fond, corps, hero, apres, fin… } (voir drawScene, 28-p1-render.js) ou null : le combat garde alors son dessin.
   En Épreuve, la chute du boss est coupée court (LB.scene.chute) : la naissance du Cerf y garde son début, sans la nuit. ---------- */
function film3(t){
  if(enFin(1))return EGAR3.film(t-S.koT);
  if(S.mode==='intro'&&S.ph===2)return t-S.cineT0>=P2.intro.arrive?CHEF3.fusion(t-S.cineT0):null;
  if(enFin(2))return CHEF3.chute(t-S.koT);
  if(S.mode==='trans'&&!S.d.trial)return NAIS3.film(t-S.transT-SP.p3a.naiss.film.retard);
  if(S.mode==='play'&&S.ph===3&&S.part===2)return CERF3.film(t);
  return null}
