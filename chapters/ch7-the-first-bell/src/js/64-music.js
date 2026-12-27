/* ---------- musiques : des fichiers listés dans chapter.json, un groupe par scène ----------
   La montée (phase I) : une musique par salle, le même thème, une voix de plus à chaque lanterne ; un groupe de sons par salle (« salle2 »…), jamais plus de deux décodés. Musiques validées : docs/decisions, « musiques du C7 ». Le Premier (phase II) : la sienne, validée avec sa planche. L'Umbryn (phase III) : celle de sa première partie, validée avec la planche. « sommet » : les bruits que les phases II et III partagent. Intro et outro : celles du Chapitre I, prêtées le temps du chantier.
   P : durée exacte d'un tour (s), lue dans la partition ; avec P les tours s'enchaînent sans trou (LB.audio.tours), sans P le fichier boucle tel quel. */
const MUSIQUE=(()=>{
  const F={menu:{n:'musique-menu',P:66.2069},phase1:[1,2,3,4,5,6].map(n=>({n:'musique-p1-'+n,P:20.8696})),phase2:{n:'musique-p2',P:73.8462},phase3:{n:'musique-p3-1',P:42.1053},intro:{n:'musique-intro',une:1},outro:{n:'musique-outro',une:1}};
  const AMB={phase1:'ambiance-p1',phase2:'ambiance-p2',phase3:'ambiance-p3'},VOL={theme:.6,menu:.45,film:.7,amb:.3},T={fondu:.4,avance:.6,delai:.08};
  const SUITE={menu:['intro','phase1','heurts'],intro:['phase1','heurts'],phase1:'phase2',phase2:'phase3',phase3:'outro',outro:'menu'};
  let piste=null,amb=null;
  const scene=()=>FILM.intro.playing()?'intro':FILM.outro.playing()?'outro':!$('menu').hidden||S.mode==='menu'?'menu':'phase'+S.ph;
  /* silence pendant l'entrée, la défaite et la chute : il ne reste que l'ambiance */
  const voulue=s=>s.startsWith('phase')&&S.mode!=='play'?null:s==='phase1'?F.phase1[Math.max(0,S.m.k)]:F[s];
  /* la montée : la salle où l'on est et la suivante */
  const salle7=()=>{const k=Math.max(0,S.m.k);return[k?['phase1','heurts','salle'+(k+1)]:['phase1','heurts'],k<5?'salle'+(k+2):'phase2']};
  function arrete(){if(!piste)return;const c=LB.audio.ctx,p=piste;piste=null;p.g.gain.setTargetAtTime(0,c.currentTime,T.fondu/3);p.hs.forEach(h=>{try{h.stop(c.currentTime+T.fondu*1.5)}catch(e){}})}
  function pas(){const c=LB.audio.ctx;if(!c)return;const s=scene(),f=voulue(s);s==='phase1'?LB.audio.sceneIf(...salle7()):s==='phase2'?LB.audio.sceneIf(['phase2','sommet','heurts'],'phase3'):s==='phase3'?LB.audio.sceneIf(['phase3','sommet','heurts'],'outro'):LB.audio.sceneIf(s,SUITE[s]);
    if(!f||(piste&&piste.f!==f))arrete();
    if(f&&!piste){const g=c.createGain();g.gain.value=f.une?VOL.film:s==='menu'?VOL.menu:VOL.theme;g.connect(LB.audio.mus);piste={f,g,hs:[],n:0,t:c.currentTime+T.delai}}
    if(piste&&f.P){if(piste.t<c.currentTime-.05)piste.t=c.currentTime+T.delai;LB.audio.tours(piste,f.n,f.P,T.avance)}
    else if(piste&&!piste.n){const h=LB.audio.play(f.n,{bus:piste.g,loop:!f.une});if(h){piste.hs.push(h);piste.n=1}}
    const a=AMB[s]||null;if(amb&&amb.a!==a){try{amb.h.stop()}catch(e){}amb=null}
    if(a&&!amb){const h=LB.audio.play(a,{loop:true,vol:VOL.amb});if(h)amb={a,h}}}
  setInterval(pas,100);
  return{get cur(){return piste?piste.f.n:null}}})();
