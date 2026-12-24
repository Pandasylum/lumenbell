/* ---------- LB.phases : quelles phases sont ouvertes (décision docs/decisions/2026-12-24-choix-phase.md) ----------
   La phase I est toujours ouverte ; la suivante s'ouvre quand on bat celle d'avant, dans cette difficulté et dans les plus faciles, jamais dans les plus dures.
   Clé lb-chN-phases : {easy, normal, hard} = plus haute phase battue. Écrite à chaque victoire par LB.feats.won (Épreuve comprise : elle compte dans sa difficulté de base).
   Sauvegarde d'avant ce verrou (clé absente) : toute phase déjà atteinte reste ouverte dans les trois difficultés ; l'ancienne sauvegarde ne disait pas laquelle.
   ouverte(dk, n) ; loin(dk) : la phase ouverte la plus avancée ; dk : difficulté choisie au menu (LB.menu) ; lit() : lecture (et reprise d'une ancienne sauvegarde), faite dès l'ouverture du chapitre, avant qu'une partie n'écrive ; change : rappels après une victoire.
   LB.libre() : tout ouvert. Toujours faux ici ; la version d'essai seule le remplace (shared/essai/essai.js, ajouté par le build avec LB_ESSAI=1). */
LB.libre=()=>false;
LB.phases=(()=>{
  const DK=['easy','normal','hard'],N=3;let W=null;const change=[];
  const cle=()=>LB.key('phases'),ecrit=()=>LB.store.set(cle(),JSON.stringify(W));
  /* plus haute phase atteinte d'après les anciennes clés : phase débloquée, vraie fin, entrée de phase vue (p2in ; 1in au Chapitre II), défaites comptées par les hauts faits */
  function ancienne(){
    if(LB.endSeen())return N+1;
    const vu=k=>LB.store.get(LB.key('cine-'+k),'0')==='1',c=LB.id.slice(2);let d={},r=Math.min(N+1,+LB.store.get(LB.key('unl'),'1')||1);
    try{d=JSON.parse(LB.store.get(LB.key('feats'),'{}')).n||{}}catch(e){}
    if(vu('p2in')||vu('1in')||d['def-'+c+'-2'])r=Math.max(r,2);
    if(vu('p3in')||vu('3in')||d['def-'+c+'-3'])r=Math.max(r,3);
    return r}
  function lit(){if(W)return W;let v=null;try{v=JSON.parse(LB.store.get(cle(),'null'))}catch(e){}
    const neuve=!v||typeof v!=='object',base=neuve?ancienne()-1:0;W={};
    for(const k of DK)W[k]=neuve?base:Math.max(0,Math.min(N,Math.floor(+v[k])||0));
    if(neuve)ecrit();return W}
  const P={dk:'normal',change,lit,
    ouverte(dk,n){return n<=1||LB.libre()||DK.slice(Math.max(0,DK.indexOf(dk))).some(k=>lit()[k]>=n-1)},
    loin(dk){let n=N;while(n>1&&!P.ouverte(dk,n))n--;return n},
    gagne(dk,n){const w=lit();if(!DK.includes(dk)||n<=w[dk])return;w[dk]=n;ecrit();P.maj()},
    maj(){for(const f of change)f()}};
  return P})();
