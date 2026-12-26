/* ---------- ce que les trois phases partagent : temps forts, défaite, fin d'une phase, une image de jeu ----------
   La mécanique de chacune : 22-p1-logic.js, 32-p2-logic.js, 49-p3-logic.js. */
const TF=LB.fx.temps([[150,215],[190,225],255]);   /* temps forts : caméra qui se resserre et gerbe d'éclats, teinte du chapitre */
LB.impact.T.mat=['#a9c7da','#4d6a80','#e8f4fb'];   /* givre */
Object.assign(LB.matiere.sol,{n:'glacee',v:.66,a:.8});   /* neige claire */
LB.parfait.init({son:(k,v,r)=>son(k,v,r),stop:d=>LB.impact.stop(d),choc:k=>secoue(CHOC.parfait*k),cible:()=>S.f?[VX+230,VY-60]:S.g?P2G.cuirasse:P3.cible(S.g3.sg),fixe:()=>LB.motion.reduced()});
/* les combos, comme au C2 (PHARE_COMBO, comboOf ; Kevin, 24 déc. 2026, docs/decisions/2026-12-24-c4-combos.md) : à chaque tour, un nombre de sorts tiré dans tailles, puis autant de sorts différents, enchaînés ; un contre pour toute la série.
   T : les sorts, par paliers, les plus simples d'abord ; l'ordre est tiré dans chaque palier, puis tous se mêlent. Jamais deux fois de suite le même. En Facile, l'ordre écrit. va(L, x) : x peut-il suivre la série L ?
   Q garde ce qui est tiré : le tour n relit toujours la même série (la file des Frères est placée d'avance ; une série manquée est rejouée). */
function neufTir(){return{L:[],sac:[],tours:0}}
const melange=P=>S.dk==='easy'?P:P.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]);
function tirage(Q,T,tailles,n,va){const tous=T.flat(),seul=new Set(tous).size<2;
  while(Q.L.length<=n){const av=(Q.L[Q.L.length-1]||[]).slice(-1)[0],k=tailles[Math.floor(Math.random()*tailles.length)],L=[],ok=x=>!L.includes(x)&&(seul||L.length||x!==av)&&(!va||va(L,x));
    while(L.length<k&&tous.some(ok)){const i=Q.sac.findIndex(ok);if(i<0)Q.sac.push(...(Q.tours++?[tous]:T).flatMap(melange));else L.push(Q.sac.splice(i,1)[0])}
    Q.L.push(L)}
  return Q.L[n]}
const secoue=n=>{S.shake=Math.max(S.shake,n)};
function meurt(){S.mode='dead';S.t0=gt;LB.feats.lost(CHAPTER.n,S.ph)}
function tombe(){S.mode='ko';S.t0=gt;LB.scene.joue('p'+S.ph+'out',cartePhase,S.d.trial);LB.feats.won(CHAPTER.n,S.ph,{hp:S.hp,final:S.ph===3})}
function avance(dt){S.shake=Math.max(0,S.shake-dt*CHOC.baisse);if(S.g3)return avance3(dt);const e=gt-S.t0,F=S.f;if(F)mondeP1(dt);else if(!mondeP2(dt))return;
  if(S.mode==='intro'){if(S.d.trial||e>=(F?P1T:P2T).entree.duree)carteEntree();return}
  if(S.mode==='dead'){if(e>=TPS.mort)carteDefaite();return}
  if(S.mode==='ko'){if(e>=(S.d.trial?LB.scene.chute():F?P1T.fin.carte:P2T.fin.carte))cartePhase();return}
  if(S.mode!=='play')return;
  if(F)avanceP1(dt);else avanceP2(dt)}
