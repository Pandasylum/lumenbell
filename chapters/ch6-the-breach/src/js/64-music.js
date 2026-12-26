/* ---------- musiques : des fichiers listés dans chapter.json, un groupe par scène ----------
   Musiques validées le 23 déc. (docs/decisions/2026-12-23-c6-musiques.md). Phase II : la première boucle, le temps du chantier ; les autres attendent dans tools/son/ch6/jeu. Phase III : une par partie, puis une par rage du Monstre ; un groupe (palier) par musique, jamais plus de deux décodés. Outro : celle du choix, puis celle de la fin choisie (FILM.fin).
   P : durée exacte d'un tour (s), lue dans la partition ; avec P les tours s'enchaînent sans trou (LB.audio.tours), sans P le fichier boucle tel quel. */
const MUSIQUE=(()=>{
  const F={menu:{n:'musique-menu',P:64},phase1:{n:'musique-p1',P:41.739},phase2:[{n:'musique-p2-1',P:38.4},{n:'musique-p2-2',P:35.556}],phase3:[{n:'musique-p3-1',P:32.542},{n:'musique-p3-2',P:30},[{n:'musique-p3-3',P:29.0909},{n:'musique-p3-3-rage1',P:28.2353},{n:'musique-p3-3-rage2',P:27.4286}]],intro:{n:'musique-intro',une:1},choix:{n:'musique-choix',une:1},sceller:{n:'musique-sceller',une:1},sacrifier:{n:'musique-sacrifier',une:1}};
  const AMB={phase1:'ambiance-p1',phase2:'ambiance-p2',phase3:'ambiance-p3'},VOL={theme:.6,menu:.45,film:.7,amb:.3},T={fondu:.4,avance:.6,delai:.08};
  const SUITE={menu:['intro','phase1'],intro:'phase1',phase1:'phase2',phase2:['phase3','palier1'],phase3:'outro',outro:'menu'};
  let piste=null,amb=null;
  const scene=()=>FILM.intro.playing()?'intro':FILM.outro.playing()?'outro':!$('menu').hidden||S.mode==='menu'?'menu':'phase'+S.ph;
  /* silence pendant l'entrée, la défaite et la chute : il ne reste que l'ambiance */
  const voulue=s=>{if(s.startsWith('phase')&&S.mode!=='play')return null;let f=F[s==='outro'?FILM.fin():s];/* un rang par partie, puis un par rage */if(Array.isArray(f))f=f[Math.min(S.f?S.part:S.rageN,f.length-1)];return Array.isArray(f)?f[Math.min(S.rageN,f.length-1)]:f};
  /* phase III : le palier en cours et le suivant. 1 en selle, 2 à terre, 3 le Monstre, 4 et 5 ses rages */
  const palier3=()=>{const n=S.bd.rages3.length,p=S.part<2?S.part+1:3+S.rageN;return[['phase3','palier'+p],p<3+(S.part<2?1:n)?'palier'+(p+1):'outro']};
  function arrete(){if(!piste)return;const c=LB.audio.ctx,p=piste;piste=null;p.g.gain.setTargetAtTime(0,c.currentTime,T.fondu/3);p.hs.forEach(h=>{try{h.stop(c.currentTime+T.fondu*1.5)}catch(e){}})}
  function pas(){const c=LB.audio.ctx;if(!c)return;const s=scene(),f=voulue(s);s==='phase3'?LB.audio.sceneIf(...palier3()):LB.audio.sceneIf(s,SUITE[s]);
    if(f)LB.scene.tais();if(!f||(piste&&piste.f!==f))arrete();
    if(f&&!piste){const g=c.createGain();g.gain.value=f.une?VOL.film:s==='menu'?VOL.menu:VOL.theme;g.connect(LB.audio.mus);piste={f,g,hs:[],n:0,t:c.currentTime+T.delai}}
    if(piste&&f.P){if(piste.t<c.currentTime-.05)piste.t=c.currentTime+T.delai;LB.audio.tours(piste,f.n,f.P,T.avance)}
    else if(piste&&!piste.n){const h=LB.audio.play(f.n,{bus:piste.g,loop:!f.une});if(h){piste.hs.push(h);piste.n=1}}
    const a=AMB[s]||null;if(amb&&amb.a!==a){try{amb.h.stop()}catch(e){}amb=null}
    if(a&&!amb){const h=LB.audio.play(a,{loop:true,vol:VOL.amb});if(h)amb={a,h}}}
  setInterval(pas,100);
  return{/* une voix parle : la musique baisse de moitié pendant d secondes */sourdine(d){if(!piste)return;const c=LB.audio.ctx,g=piste.g.gain,v=g.value;g.setTargetAtTime(v/2,c.currentTime,.12);g.setTargetAtTime(v,c.currentTime+d,.25)},
    get cur(){return piste?piste.f.n:null}}})();
