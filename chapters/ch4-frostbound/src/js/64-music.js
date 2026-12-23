/* ---------- musiques : des fichiers listés dans chapter.json, un groupe par scène ----------
   Menu et phase I : le thème du chapitre, violon seul au second tour. Phase II : la garde, puis le heaume fendu (partie 2). Films : un accord par plan (84-cine.js).
   Phase III (docs/decisions/2026-12-21-c4-musiques.md) : le Scribe ; le Grand Blanc, une seule musique, puis son ultime ; la lune dévorée, jouée une fois ; le Grand Blanc avancé, qui monte à chaque rage, puis son ultime et la fin. Six paliers, jamais plus de deux décodés.
   P : durée exacte d'un tour (s), lue dans la partition ; avec P les tours s'enchaînent sans trou (LB.audio.tours), sans P le fichier boucle tel quel. */
const MUSIQUE=(()=>{
  const F={menu:{n:'musique-menu',P:38.4},phase1:{n:'musique-p1',P:38.4},phase2:[{n:'musique-p2a',P:34.56},{n:'musique-p2b',P:33.12}],scribe:{n:'musique-p3-scribe',P:38.4},gb1:{n:'musique-p3-gb1',P:29.76},ult1:{n:'musique-p3-ultime1',P:14.4},lune:{n:'musique-p3-lune',une:1,reste:1},gb2:{n:'musique-p3-gb2',P:26.4},gb2r1:{n:'musique-p3-gb2-rage1',P:24.48},gb2r2:{n:'musique-p3-gb2-rage2',P:22.56},ult2:{n:'musique-p3-ultime2',P:22.56},fin3:{n:'musique-p3-fin',une:1,reste:1},intro:{n:'musique-intro',une:1},outro:{n:'musique-outro',une:1}};
  const AMB={phase1:'ambiance-p1',phase2:'ambiance-p2',phase3:'ambiance-p3'},VOL={theme:.6,menu:.45,film:.7,amb:.3},T={fondu:.4,avance:.6,delai:.08,reprise:13.2};   /* reprise : le Grand Blanc avancé entre, la fin de la lune passe dessous */
  const SUITE={menu:['intro','phase1'],intro:'phase1',phase1:'phase2',phase2:['phase3','palier1'],outro:'menu'};
  const RUGIT=BRUIT3._naissance.find(x=>x[0]==='hurle')[1];
  let piste=null,amb=null;
  const scene=()=>FILM.intro.playing()?'intro':FILM.outro.playing()?'outro':!$('menu').hidden||S.mode==='menu'?'menu':'phase'+S.ph;
  /* silence pendant l'entrée, la défaite et la chute : il ne reste que l'ambiance */
  const voulue=s=>s==='phase3'?phase3():s.startsWith('phase')&&S.mode!=='play'?null:s==='phase2'?F[s][S.g.part-1]:F[s];
  function phase3(){const G=S.g3;if(S.mode==='ko'||S.mode==='card'&&G.fin)return G.fin?F.fin3:F.ult2;if(S.mode!=='play')return null;
    if(G.passage==='naissance'&&temps3()<RUGIT)return null;   // la naissance se tait, la musique du Grand Blanc entre sur son rugissement
    if(G.part===1)return F.scribe;if(G.passage==='lune'&&temps3()<T.reprise)return F.lune;if(S.finalDone)return G.part===2?F.ult1:F.ult2;return G.part===2?F.gb1:[F.gb2,F.gb2r1,F.gb2r2][S.rageN]}
  /* palier en cours et suivant : 1 Scribe, 2 Grand Blanc et ultime, 3 lune et Grand Blanc avancé, 4 et 5 ses rages, 6 ultime et fin */
  function paliers3(){const G=S.g3;if(G.fin||S.mode==='ko')return[['phase3','palier6'],['outro']];const p=G.part<3?G.part:S.finalDone?6:3+S.rageN,d=p<3?p+1:p===6?0:p-3<G.bd.rages3.length?p+1:6;return[['phase3','palier'+p],[d?'palier'+d:'outro']]}
  function arrete(){if(!piste)return;const c=LB.audio.ctx,p=piste;piste=null;if(p.f.reste&&S.g3)return;p.g.gain.setTargetAtTime(0,c.currentTime,T.fondu/3);p.hs.forEach(h=>{try{h.stop(c.currentTime+T.fondu*1.5)}catch(e){}})}
  function pas(){const c=LB.audio.ctx;if(!c)return;const s=scene(),f=voulue(s);if(s==='phase3')LB.audio.sceneIf(...paliers3());else LB.audio.sceneIf(s,SUITE[s]);
    if(f)LB.scene.tais();if(!f||(piste&&piste.f!==f))arrete();
    if(f&&!piste){const g=c.createGain();g.gain.value=f.une?VOL.film:s==='menu'?VOL.menu:VOL.theme;g.connect(LB.audio.mus);piste={f,g,hs:[],n:0,t:c.currentTime+T.delai}}
    if(piste&&f.P){if(piste.t<c.currentTime-.05)piste.t=c.currentTime+T.delai;LB.audio.tours(piste,f.n,f.P,T.avance)}
    else if(piste&&!piste.n){const h=LB.audio.play(f.n,{bus:piste.g,loop:false});if(h){piste.hs.push(h);piste.n=1}}
    const a=AMB[s]||null;if(amb&&amb.a!==a){try{amb.h.stop()}catch(e){}amb=null}
    if(a&&!amb){const h=LB.audio.play(a,{loop:true,vol:VOL.amb});if(h)amb={a,h}}}
  setInterval(pas,100);
  return{get cur(){return piste?piste.f.n:null}}})();
