/* ---------- musiques : des fichiers listés dans chapter.json, un groupe par scène ----------
   Un duo (validé le 24 déc. 2026) : l'alto est le vieil homme, le hautbois grave le Désenchaîné. Le tempo monte de phase en phase ; en phase III, un palier par étape : côte à côte, Cendre-Argent, puis chacune de ses rages.
   L'entrée et la fin d'une phase ont leur musique à elles (musique-s-p1in, musique-s-p1out), jouée par LB.scene ; elle se tait dès qu'une musique de combat ou de menu entre.
   P : durée exacte d'un tour (s), lue dans la partition ; avec P les tours s'enchaînent sans trou (LB.audio.tours), sans P le fichier boucle tel quel. */
const MUSIQUE=(()=>{
  const F={menu:{n:'musique-menu',P:64},phase1:{n:'musique-p1',P:53.3333},phase2:{n:'musique-p2',P:45.7143},phase3:[{n:'musique-p3-1',P:40},{n:'musique-p3-2',P:33.6842},{n:'musique-p3-3',P:30.9677},{n:'musique-p3-4',P:28.6567}],intro:{n:'musique-intro',une:1},outro:{n:'musique-outro',une:1}};
  const AMB={phase1:'ambiance-p1',phase2:'ambiance-p2',phase3:'ambiance-p3'},VOL={theme:.6,menu:.45,film:.7,amb:.3},T={fondu:.4,avance:.6,delai:.08};
  const SUITE={menu:['intro','phase1'],intro:'phase1',phase1:'phase2',phase2:'phase3',phase3:'outro',outro:'menu'};
  let piste=null,amb=null;
  const scene=()=>FILM.intro.playing()?'intro':FILM.outro.playing()?'outro':!$('menu').hidden||S.mode==='menu'?'menu':'phase'+S.ph;
  /* silence pendant l'entrée, la défaite et la chute : il ne reste que l'ambiance */
  /* le passage de la phase III finit sur le thème de Cendre-Argent, dès l'instant film.mus */const passe=()=>S.film&&S.film.mus&&gt-S.t0+(S.film.dec||0)>=S.film.mus;
  const voulue=s=>s.startsWith('phase')&&S.mode!=='play'?passe()?F.phase3[1]:null:Array.isArray(F[s])?F[s][S.part===2?S.finalDone?3:Math.min(1+S.rageN,3):0]:F[s];
  function arrete(){if(!piste)return;const c=LB.audio.ctx,p=piste;piste=null;p.g.gain.setTargetAtTime(0,c.currentTime,T.fondu/3);p.hs.forEach(h=>{try{h.stop(c.currentTime+T.fondu*1.5)}catch(e){}})}
  function pas(){const c=LB.audio.ctx;if(!c)return;const s=scene(),f=voulue(s);LB.audio.sceneIf(s,SUITE[s]);
    if(f)LB.scene.tais();if(!f||(piste&&piste.f!==f))arrete();
    if(f&&!piste){const g=c.createGain();g.gain.value=f.une?VOL.film:s==='menu'?VOL.menu:VOL.theme;g.connect(LB.audio.mus);piste={f,g,hs:[],n:0,t:c.currentTime+T.delai}}
    if(piste&&f.P){if(piste.t<c.currentTime-.05)piste.t=c.currentTime+T.delai;LB.audio.tours(piste,f.n,f.P,T.avance)}
    else if(piste&&!piste.n){const h=LB.audio.play(f.n,{bus:piste.g,loop:!f.une});if(h){piste.hs.push(h);piste.n=1}}
    const a=AMB[s]||null;if(amb&&amb.a!==a){try{amb.h.stop()}catch(e){}amb=null}
    if(a&&!amb){const h=LB.audio.play(a,{loop:true,vol:VOL.amb});if(h)amb={a,h}}}
  setInterval(pas,100);
  return{get cur(){return piste?piste.f.n:null}}})();
