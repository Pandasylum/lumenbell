/* ---------- ce que les trois phases partagent : temps forts, défaite, fin d'une phase, une image de jeu ----------
   La mécanique de chacune : 22-p1-logic.js, 32-p2-logic.js, 49-p3-logic.js. */
const TF=LB.fx.temps([[150,215],[190,225],255]);   /* temps forts : caméra qui se resserre et gerbe d'éclats, teinte du chapitre */
LB.impact.T.mat=['#a9c7da','#4d6a80','#e8f4fb'];   /* givre */
Object.assign(LB.matiere.sol,{n:'glacee',v:.66,a:.8});   /* neige claire */
LB.parfait.init({son:(k,v,r)=>son(k,v,r),stop:d=>LB.impact.stop(d),choc:k=>secoue(CHOC.parfait*k),cible:()=>S.f?[VX+230,VY-60]:S.g?P2G.cuirasse:P3.cible(S.g3.sg),fixe:()=>LB.motion.reduced()});
/* les combos : la taille et les sorts viennent du tirage commun (LB.combo, shared/js/18-tirage.js) ; un contre pour toute la série.
   T : les sorts, par paliers ; le premier tour se tire dans le premier palier. En Facile, un seul sort, dans l'ordre écrit, jamais deux fois de suite.
   Q garde ce qui est tiré : le tour n relit toujours la même série (la file des Frères est placée d'avance ; une série manquée est rejouée). der : le dernier joué, quand Q repart.
   o : seconde, et les exclusions suit et va de LB.combo.tire */
function neufTir(der){return{L:[],sac:[],tours:0,der}}
function tirage(Q,T,n,o){const tous=T.flat(),seul=new Set(tous).size<2;
  while(Q.L.length<=n){const av=Q.L.length?Q.L[Q.L.length-1].slice(-1)[0]:Q.der,ok=x=>seul||x!==av;
    if(S.dk==='easy'){while(!Q.sac.some(ok))Q.sac.push(...(Q.tours++?[tous]:T).flat());Q.L.push(Q.sac.splice(Q.sac.findIndex(ok),1))}
    else Q.L.push(LB.combo.suite({der:av,sac:Q.sac},[...new Set(av?tous:T[0])],S.dk,S.rageN,o&&o.seconde,o))}
  return Q.L[n]}
const secoue=n=>{S.shake=Math.max(S.shake,n)};
function meurt(){S.mode='dead';S.t0=gt;LB.feats.lost(CHAPTER.n,S.ph,{bossHp:S.bossHp})}
function tombe(){S.mode='ko';S.t0=gt;LB.scene.joue('p'+S.ph+'out',cartePhase,S.d.trial);LB.feats.won(CHAPTER.n,S.ph,{hp:S.hp,final:S.ph===3})}
function avance(dt){S.shake=Math.max(0,S.shake-dt*CHOC.baisse);if(S.g3)return avance3(dt);const e=gt-S.t0,F=S.f;if(F)mondeP1(dt);else if(!mondeP2(dt))return;
  if(S.mode==='intro'){if(S.d.trial||e>=(F?P1T:P2T).entree.duree)carteEntree();return}
  if(S.mode==='dead'){if(e>=TPS.mort)carteDefaite();return}
  if(S.mode==='ko'){if(e>=(S.d.trial?LB.scene.chute():F?P1T.fin.carte:P2T.fin.carte))cartePhase();return}
  if(S.mode!=='play')return;
  if(F)avanceP1(dt);else avanceP2(dt)}
