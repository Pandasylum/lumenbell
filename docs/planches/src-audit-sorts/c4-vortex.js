/* C4, les trois vortex : l'encre et l'étoile du Grand Blanc, l'ombre de la Sentinelle. Même combat rejoué que c4-tenirs ; seules les scènes changent. */
(()=>{
const seq=m=>ap=>ap?[VTX4.TV[m].vole,VTX4.TV[m].ferme,LB.hero.dur('dodge').act,'Annonce','Tenir']:[m==='ombre'?1.5:1.72,m==='ombre'?1.1:1.15,m==='ombre'?LB.hero.dur('dodge').act:.75,m==='ombre'?'Elle rampe':'Il tombe','Rien ne le dit'];
const issue=q=>(ok,m,ap)=>ok?m==='avorte'?'trop tôt, et ça marche quand même':ap?q+' repart dans sa tête':q+' éclate devant lui':m==='avorte'?ap?'relâché trop tôt : le dôme se brise, touché':'relâché trop tôt : touché':'pas de dôme : touché';
const M=['bien','avorte','rien'];PLA.titre='Chapitre IV · Les vortex';PLA.NOM.bien='Il tient, puis relâche';
PLA.scenes=[{n:'Encre du requin',ph:3,part:2,sort:'larme',k:'larme',av:3,len:4.7,modes:M,vx:seq('encre'),issue:issue("l'encre"),
    avant:"Aujourd'hui. La goutte tombe devant lui et s'arrête. Rien ne l'entoure, aucun dôme : on ne devine pas qu'il faut tenir.",apres:"Proposé. La goutte s'écrase devant lui et l'encre tourne autour de lui. Il tient : le dôme se lève, l'encre coule dans la boule. Pleine, elle tremble : il relâche, elle repart dans l'œil du requin. On relâche au même instant qu'aujourd'hui."},
  {n:'Étoile volée',ph:3,part:3,sort:'etoile',k:'etoile',av:3,len:4.7,modes:M,vx:seq('etoile'),issue:issue("l'étoile"),
    avant:"Aujourd'hui. Même défaut que l'encre : l'étoile s'arrête devant lui.",apres:"Proposé. Même suite que l'encre : elle éclate au sol, ses morceaux tournent autour de lui, il tient, la boule se remplit, il relâche."},
  {n:'Ombre de la Sentinelle',ph:2,k:'ombre',av:2.6,len:4.4,modes:M,vx:seq('ombre'),issue:issue("l'ombre"),
    avant:"Aujourd'hui, à la phase II. L'ombre rampe devant lui et monte en boule. Rien ne l'entoure, aucun dôme.",apres:"Proposé. On voit que c'est son ombre : la silhouette quitte la Sentinelle, passe sur la rosace et tourne autour de lui, trois fois répétée, dans une buée froide. Puis même suite : il tient, la boule les avale, il relâche, elle repart dans le heaume."}]})();
