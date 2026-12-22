/* ---------- musiques : des fichiers listés dans chapter.json, un groupe par scène ----------
   Menu et phase I : le thème du chapitre, violon seul au second tour. Phase II : la garde, puis le heaume fendu (partie 2). Films et phase III : encore ceux du Chapitre I ; les leurs attendent dans tools/son/ch4/jeu/. Le chapitre a son thème et son instrument soliste ; la phase III monte par paliers (une musique par rage).
   P : durée exacte d'un tour (s), lue dans la partition ; avec P les tours s'enchaînent sans trou (LB.audio.tours), sans P le fichier boucle tel quel. */
const MUSIQUE=(()=>{
  const F={menu:{n:'musique-menu',P:38.4},phase1:{n:'musique-p1',P:38.4},phase2:[{n:'musique-p2a',P:34.56},{n:'musique-p2b',P:33.12}],phase3:[{n:'musique-p3-1'},{n:'musique-p3-2'},{n:'musique-p3-3'}],intro:{n:'musique-intro',une:1},outro:{n:'musique-outro',une:1}};
  const AMB={phase1:'ambiance-p1',phase2:'ambiance-p2',phase3:'ambiance-p3'},VOL={theme:.6,menu:.45,film:.7,amb:.3},T={fondu:.4,avance:.6,delai:.08};
  const SUITE={menu:['intro','phase1'],intro:'phase1',phase1:'phase2',phase2:'phase3',phase3:'outro',outro:'menu'};
  let piste=null,amb=null;
  const scene=()=>FILM.intro.playing()?'intro':FILM.outro.playing()?'outro':!$('menu').hidden||S.mode==='menu'?'menu':'phase'+S.ph;
  /* silence pendant l'entrée, la défaite et la chute : il ne reste que l'ambiance */
  const voulue=s=>s.startsWith('phase')&&S.mode!=='play'?null:s==='phase2'?F[s][S.g.part-1]:Array.isArray(F[s])?F[s][Math.min(S.finalDone?2:S.rageN,2)]:F[s];
  function arrete(){if(!piste)return;const c=LB.audio.ctx,p=piste;piste=null;p.g.gain.setTargetAtTime(0,c.currentTime,T.fondu/3);p.hs.forEach(h=>{try{h.stop(c.currentTime+T.fondu*1.5)}catch(e){}})}
  function pas(){const c=LB.audio.ctx;if(!c)return;const s=scene(),f=voulue(s);LB.audio.sceneIf(s,SUITE[s]);
    if(!f||(piste&&piste.f!==f))arrete();
    if(f&&!piste){const g=c.createGain();g.gain.value=f.une?VOL.film:s==='menu'?VOL.menu:VOL.theme;g.connect(LB.audio.mus);piste={f,g,hs:[],n:0,t:c.currentTime+T.delai}}
    if(piste&&f.P){if(piste.t<c.currentTime-.05)piste.t=c.currentTime+T.delai;LB.audio.tours(piste,f.n,f.P,T.avance)}
    else if(piste&&!piste.n){const h=LB.audio.play(f.n,{bus:piste.g,loop:!f.une});if(h){piste.hs.push(h);piste.n=1}}
    const a=AMB[s]||null;if(amb&&amb.a!==a){try{amb.h.stop()}catch(e){}amb=null}
    if(a&&!amb){const h=LB.audio.play(a,{loop:true,vol:VOL.amb});if(h)amb={a,h}}}
  setInterval(pas,100);
  return{get cur(){return piste?piste.f.n:null}}})();
