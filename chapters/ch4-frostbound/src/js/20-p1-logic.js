/* ---------- ce que les trois phases partagent : temps forts, défaite, fin d'une phase, une image de jeu ----------
   La mécanique de chacune : 22-p1-logic.js, 32-p2-logic.js, 49-p3-logic.js. */
const TF=LB.fx.temps([[150,215],[190,225],255]);   /* temps forts : caméra qui se resserre et gerbe d'éclats, teinte du chapitre */
LB.impact.T.mat=['#a9c7da','#4d6a80','#e8f4fb'];   /* givre */
LB.parfait.init({son:(k,v,r)=>son(k,v,r),stop:d=>LB.impact.stop(d),choc:k=>secoue(CHOC.parfait*k),cible:()=>S.f?[VX+230,VY-60]:S.g?P2G.cuirasse:P3.cible(S.g3.sg),fixe:()=>LB.motion.reduced()});
const secoue=n=>{S.shake=Math.max(S.shake,n)};
function meurt(){S.mode='dead';S.t0=gt;LB.feats.lost(CHAPTER.n,S.ph)}
function tombe(){S.mode='ko';S.t0=gt;LB.scene.joue('p'+S.ph+'out',cartePhase,S.d.trial);LB.feats.won(CHAPTER.n,S.ph,{hp:S.hp,final:S.ph===3})}
function avance(dt){S.shake=Math.max(0,S.shake-dt*CHOC.baisse);if(S.g3)return avance3(dt);const e=gt-S.t0,F=S.f;if(F)mondeP1(dt);else if(!mondeP2(dt))return;
  if(S.mode==='intro'){if(S.d.trial||e>=(F?P1T:P2T).entree.duree)carteEntree();return}
  if(S.mode==='dead'){if(e>=TPS.mort)carteDefaite();return}
  if(S.mode==='ko'){if(e>=(S.d.trial?LB.scene.chute():F?P1T.fin.carte:P2T.fin.carte))cartePhase();return}
  if(S.mode!=='play')return;
  if(F)avanceP1(dt);else avanceP2(dt)}
