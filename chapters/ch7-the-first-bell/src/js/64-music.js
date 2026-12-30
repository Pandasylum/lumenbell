/* ---------- musiques : des fichiers listés dans chapter.json, un groupe par scène ----------
   La montée (phase I) : une musique par salle, le même thème, une voix de plus à chaque lanterne ; un groupe de sons par salle (« salle2 »…), jamais plus de deux décodés. Musiques validées : docs/decisions, « musiques du C7 ». Le Premier (phase II) : la sienne, validée avec sa planche. L'Umbryn (phase III) : une par partie et une pour ses rages (dès la première, jusqu'à la fin de la partie), un groupe par musique ; la troisième partie a la sienne (final, plus bas). « sommet » : les bruits que les phases II et III partagent. Intro et entrée de la phase I : les leurs, calées sur les plans (partition : /mnt/project-files/son/theme-c7/src/intro_entree.py). Les trois fins : la leur, calée sur le film (/mnt/project-files/son/theme-c7/src/final_*.py ; changer la durée d'un plan = la recaler), lancée avec lui ; après un arrêt de la page, le film revient sur elle.
   P : durée exacte d'un tour (s), lue dans la partition ; avec P les tours s'enchaînent sans trou (LB.audio.tours), sans P le fichier boucle tel quel. */
const MUSIQUE=(()=>{
  const F={menu:{n:'musique-menu',P:66.2069},phase1:[1,2,3,4,5,6].map(n=>({n:'musique-p1-'+n,P:20.8696})),phase2:{n:'musique-p2',P:73.8462},phase3:[[{n:'musique-p3-1',P:42.1053},{n:'musique-p3-1-rage',P:31.4754}],[{n:'musique-p3-2',P:48.8136},{n:'musique-p3-2-rage',P:30.4762}]],intro:{n:'musique-intro',une:1},entree:{n:'musique-entree',une:1},partager:{n:'musique-fin-partager',une:1},briser:{n:'musique-fin-briser',une:1},porter:{n:'musique-fin-porter',une:1}};
  const AMB={phase1:'ambiance-p1',phase2:'ambiance-p2',phase3:'ambiance-p3',outro:'fin-vent'},VOL={theme:.6,menu:.45,film:.7,amb:.3},T={fondu:.4,avance:.6,delai:.08,trou:.9};
  const SUITE={menu:['intro','phase1','heurts'],intro:['entree','phase1','heurts'],phase1:'phase2',phase2:'phase3',phase3:'outro'};
  let piste=null,amb=null;
  /* aux entrées II et III, l'image reste noire tant que le décor n'est pas rendu : la musique de la scène attend avec elle */
  LB.scene.attend=k=>/^p[23]in/.test(k)&&!lieuP().pret();
  const scene=()=>FILM.intro.playing()?'intro':FILM.outro.playing()||S.mode==='depart'?'outro':!$('menu').hidden||S.mode==='menu'?'menu':'phase'+S.ph;
  /* silence pendant l'entrée, la défaite et la chute : il ne reste que l'ambiance ; l'entrée dessinée de la phase I a la sienne (S.m.air, 63-films.js), jusqu'à la carte */
  const voulue=s=>s==='phase1'&&S.m.air?F.entree:s.startsWith('phase')&&S.mode!=='play'?null:s==='phase1'?F.phase1[Math.max(0,S.m.k)]:s==='phase3'?S.part<3?F.phase3[S.part-1][S.rageN?1:0]:null:s==='outro'?FILM.heure()==null||FILM.signe()?null:F[FILM.nomFin()]:F[s];
  /* la montée : la salle où l'on est et la suivante */
  const salle7=()=>{const k=Math.max(0,S.m.k);if(S.m.film||S.m.air)return[['entree','phase1','heurts'],'salle2'];return[k?['phase1','heurts','salle'+(k+1)]:['phase1','heurts'],k<5?'salle'+(k+2):'phase2']};
  /* la phase III : la musique en cours, et celle qui vient (la rage, la partie suivante, ou celle de la reprise quand nous sommes tombés) */
  const P3G=[['phase3','p3ar'],['p3b','p3br']];
  const partie3=()=>{if(S.part>2)return[['final','sommet','heurts'],'outro'];const i=S.part-1,r=S.rageN?1:0;return[['sommet','heurts',P3G[i][r]],S.mode==='dead'?'phase3':r?i?'final':'p3b':P3G[i][1]]};
  function arrete(){if(!piste)return;const c=LB.audio.ctx,p=piste;piste=null;p.g.gain.setTargetAtTime(0,c.currentTime,T.fondu/3);p.hs.forEach(h=>{try{h.stop(c.currentTime+T.fondu*1.5)}catch(e){}})}
  /* le final : une seule musique, un instrument de moins à chaque attaque, silence à la nuit, tout revient à la huitième. Elle suit l'image : à chaque repère (l'attaque commence, le marteler ou le tenir gagné, le percer, notre contre) elle s'y recale si elle s'est écartée ;
     le joueur prend son temps : les dernières mesures avant le repère suivant se répètent. M = { h la piste, de, a, t0 : jouée depuis de, jusqu'à a } */
  let M=null;const ouF=()=>{if(!M)return-9;const t=M.de+LB.audio.ctx.currentTime-M.t0;return t<M.a?t:M.a-(M.a-M.b)+(t-M.a)%(M.a-M.b)};
  const reperes=k=>{const f=C7F.FINAL,A=f.A[k]('N',0,0),R=[0];for(const b of A.beats)if(b.k==='mart')R.push(b.t1);else if(b.k==='tenir'||b.k==='percer')R.push(b.t);R.push(A.h);return R.sort((a,b)=>a-b)};
  function coupeF(f){if(M){if(M.h)M.h.stop(LB.audio.ctx.currentTime,f||.12);M=null}}
  function final(o){const c=LB.audio.ctx,p=S.p,x=p&&p.fx;if(!c||!C7F||!x)return;let de,a;
    if(o==='choix'){de=P3M.choix;a=P3M.fin}
    else{const R=x.rep&&x.rep.k===x.k?x.rep.R:(x.rep={k:x.k,R:reperes(x.k)}).R,n=x.rend?R.length-1:p.G.filter(g=>g.res==='ok'&&g.k!=='tap'&&g.k!=='saut').length,z=P3M.debuts[x.k];de=z+R[n];a=n<R.length-1?z+R[n+1]:x.k<7?P3M.debuts[x.k+1]:P3M.choix}
    if(M&&Math.abs(ouF()-de)<.3&&M.h){/* elle y est déjà : elle continue, seule la reprise avance */if(M.a>=a-.01)return;de=ouF()}
    const b=o==='choix'?de:Math.max(de,a-2*P3F.bande);coupeF();const h=LB.audio.play('musique-p3-3',{bus:'mus',vol:VOL.theme,loop:true,loopStart:b,loopEnd:a,from:de});M={h,de,a,b,t0:c.currentTime,o}}
  function pas(){const c=LB.audio.ctx;if(!c)return;const s=scene(),fx=s==='phase3'&&S.p&&S.p.fx,f=fx?null:voulue(s);if(fx){LB.audio.sceneIf(['final','sommet','heurts'],'outro');if(S.mode!=='play'||!fx.sc)coupeF(.3);else if(!M||!M.h){M=null;final(fx.choix?'choix':null)}}else coupeF(.2);fx?0:s==='phase1'?LB.audio.sceneIf(...salle7()):s==='phase2'?LB.audio.sceneIf(['phase2','sommet','heurts'],'phase3'):s==='phase3'?LB.audio.sceneIf(...partie3()):s==='outro'?LB.audio.sceneIf(['outro','fin-'+FILM.nomFin(),'sommet','heurts'],'menu'):LB.audio.sceneIf(s,SUITE[s]);
    if(!f||(piste&&piste.f!==f))arrete();
    if(f&&!piste){const g=c.createGain();g.gain.value=f.une?VOL.film:s==='menu'?VOL.menu:VOL.theme;g.connect(LB.audio.mus);piste={f,g,hs:[],n:0,t:c.currentTime+T.delai}}
    if(piste&&f.P){if(piste.t<c.currentTime-.05)piste.t=c.currentTime+T.delai;LB.audio.tours(piste,f.n,f.P,T.avance)}
    else if(piste&&!piste.n){const de=s==='outro'?/* la fin est déjà partie : la musique la rejoint */FILM.heure():0,h=LB.audio.play(f.n,{bus:piste.g,loop:!f.une,from:de});if(h){piste.hs.push(h);piste.n=1;piste.h0=c.currentTime-de;piste.vu=[0,0,0]}}
    /* la page s'est arrêtée (onglet caché, gros à-coup) : le film et le son n'ont pas repris au même endroit ; une demi-seconde plus tard, le film se remet sur le son, une fois */else if(piste&&s==='outro'&&!piste.hs[0].ended){const x=c.currentTime,y=performance.now()/1000,[a,b,n]=piste.vu;const reste=b&&y-b>T.trou?5:n&&x>a?n-1:n;piste.vu=[x,y,reste];if(n===1&&!reste)FILM.cale(x-piste.h0)}
    const a=s==='outro'&&FILM.signe()?null:AMB[s]||null;if(amb&&amb.a!==a){try{amb.h.stop()}catch(e){}amb=null}
    if(a&&!amb){const h=LB.audio.play(a,{loop:true,vol:VOL.amb});if(h)amb={a,h}}}
  setInterval(pas,100);
  return{final,get cur(){return M?'musique-p3-3':piste?piste.f.n:null}}})();
