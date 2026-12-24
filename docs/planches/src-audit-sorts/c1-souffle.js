/* C1, le souffle de feu : le vrai combat (phase I), rejoué pas à pas. Le joueur appuie un peu tôt, bouclier encore levé quand la flamme arrive.
   __AP : la règle proposée, la même fenêtre que tous les autres coups (LB.HERO_T), à la place de la fenêtre courte (T.flwin). */
window.PLA=(()=>{const N=1/60,DE=.35,TOT={easy:.55,normal:.3},al=Math.random;let g=1,tc=0,D='normal';
  RUN.on=false;LB.scene.joue=()=>true;hideMenu();paused=false;el.ov.hidden=true;LEARN_BLOCK=()=>false;LB.feats.unlock=()=>{};
  const neuf=(i,m,ap)=>{g=77;Math.random=()=>(g=g*16807%2147483647)/2147483647;D=m;window.__AP=ap;applyDiff(m);R=null;Q=null;newGame();G.mode='play';G.boss.wait=99;G.embers=makeEmbers();tc=0;for(let k=0;k<20;k++){step(N);rpStep()}},
    contact=()=>DE+T.fli+T.flo;
  const pas=()=>{if(tc<DE&&tc+N>=DE){G.boss.s='fl_in';G.boss.t=0}const a=contact()-TOT[D];if(tc<a&&tc+N>=a)press();if(tc<a+.1&&tc+N>=a+.1)LB.hero.release(G.pl);if(G.boss.s==='idle')G.boss.wait=99;tc+=N;__tic();step(N);rpStep()};
  const mesure=(i,m,ap)=>{neuf(i,m,ap);const K=contact(),L=PLA.scenes[i].len;let a=null,z=null,php=G.php,q=[];const act=LB.hero.dur('block').act;a=K-TOT[m];while(tc<L){pas();if(z==null&&tc>a+.05&&G.pl.s!=='act')z=tc}
    const ok=G.php===php,sert=ap?act:T.flwin+.03;
    /* le bouclier sert si l'appui est tombé moins de `sert` s avant le contact : passé ce temps, il est encore à l'image mais n'arrête plus rien */
    return{contact:K,bon:ok,issue:ok?'arrêté':'touché, bouclier levé',pistes:[{n:'Colosse',s:[[DE,DE+T.fli,'Il inspire'],[DE+T.fli,K,'Flamme','feu'],[K,K+.45,'Contact','feu']]},{n:'Bouclier',s:ap?[[a,a+act,'Il protège','or']]:[[a,a+sert,'Il protège','or'],[a+sert,a+act,'Levé pour rien','vide']]}]}};
  return{titre:'Chapitre I · Le souffle de feu',cv,neuf,pas,peint:()=>render(),mesure,scenes:[{n:'Souffle',modes:['easy','normal'],len:2.9,
    avant:"Aujourd'hui. Le joueur appuie un peu tôt. Le bouclier est encore levé quand la flamme arrive, elle s'écrase dessus, et le Veilleur est touché.",
    apres:"Proposé. Tant que le bouclier est levé, il arrête la flamme, comme pour tous les autres coups. Rien ne change à l'image ni dans le rythme du souffle. Vaut pour les phases I et III."}]}})();
