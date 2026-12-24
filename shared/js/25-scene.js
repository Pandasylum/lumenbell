/* ---------- LB.scene : les scènes de phase (entrée, fin, changement en cours de phase), une seule règle pour toute la série (Kevin, 22 déc. 2026) ----------
   La première fois, la scène se regarde en entier ; ensuite elle se passe (bouton « Passer », Entrée, Espace, Échap). En Épreuve rien ne se joue : les combats seuls.
   Jamais rejouée par « Réessayer ». Décision docs/decisions/2026-12-22-scenes-de-phase.md.
   LB.scene.joue(k, passe, trial) : au départ d'une scène, k = 'p<n>in' | 'p<n>out' | autre (drapeau lb-chN-cine-k), passe() la mène à sa fin. Rend false en Épreuve :
   au chapitre d'aller tout de suite à la suite. LB.scene.fin() à la fin naturelle ou passée : drapeau « vue », bouton caché. coupe() : abandon (menu, nouvelle partie), rien d'écrit.
   Pendant une scène l'interface est masquée (classe lb-scene sur <html> : barres, phases, menu, garde ; le bouton « Passer » reste).
   LB.scene.plan(c, cam, k) : en fin de rendu, recadre l'image (cam = [zoom, centre x, centre y, décalage y] en 960x540 ; aucun zoom si les animations sont réduites) et pose les bandes (k = 0..1).
   LB.scene.cle2(table, t) : interpolation d'une table de cadrage [[t, zoom, x, y, dy], ...]. LB.scene.nom(c, u, eye, nom, col, reste) : le nom du boss et son ombre douce, qui s'efface avec la scène.
   saute() : la scène ne peut pas se jouer (vidéo absente) : la suite, sans l'écrire comme vue. Une scène filmée (LB.film, 42-film.js) part avec joue(), s'efface avec fin().
   passe() / touche(e) : passent la scène en cours si elle est déjà vue. LB.scene.chute : en Épreuve, temps laissé à la chute du boss avant la suite. */
LB.SCENE_T={chute:2.6,bande:42,pose:.35,efface:.4,voile:[90,190,.45]};
LB.scene=(()=>{
  let cur=null,bt=null;
  const cle=k=>LB.key('cine-'+k),vue=k=>LB.store.get(cle(k),'0')==='1';
  const bouton=()=>{if(!bt){bt=document.getElementById('skip');if(bt)bt.addEventListener('click',e=>{passe();e.currentTarget.blur()})}if(bt)bt.hidden=!(cur&&vue(cur.k))};
  const masque=()=>document.documentElement.classList.toggle('lb-scene',!!cur);
  function coupe(){cur=null;bouton();masque();if(img){img.width=img.height=0;img=null}}   /* le calque du recadrage ne reste pas en mémoire pendant le combat */
  function fin(){LB.film.finit();if(!cur)return;LB.store.set(cle(cur.k),'1');coupe()}
  function joue(k,passe,trial){LB.film.coupe();if(!trial)LB.film.lance(k);cur=trial?null:{k,passe};bouton();masque();return!trial}
  function passe(){if(!cur||!vue(cur.k))return false;if(LB.pause&&LB.pause.visible())LB.pause.resume();const f=cur.passe;fin();f();return true}
  function saute(){if(!cur)return;const f=cur.passe;LB.film.coupe();coupe();f()}
  const doux=u=>{u=u<0?0:u>1?1:u;return u*u*(3-2*u)};
  function cle2(T,t){let a=T[0],b=T[0];for(let i=0;i<T.length;i++)if(T[i][0]<=t){a=T[i];b=T[Math.min(i+1,T.length-1)]}
    const q=a===b?1:doux((t-a[0])/(b[0]-a[0]));return[1,2,3,4].map(i=>(a[i]||0)+((b[i]||0)-(a[i]||0))*q)}
  let img=null;
  function plan(c,cam,k){
    const cv=c.canvas,W=cv.width,H=cv.height,e=W/960,[z,cx,cy,dy]=cam||[1,480,270,0];
    c.save();c.setTransform(1,0,0,1,0,0);
    if((z>1.001||dy>.5)&&!LB.motion.reduced()){
      if(!img)img=document.createElement('canvas');if(img.width!==W||img.height!==H){img.width=W;img.height=H}
      const g=img.getContext('2d');g.globalCompositeOperation='copy';g.drawImage(cv,0,0);
      const w=W/z,h=H/z,x=Math.max(0,Math.min(W-w,cx*e-w/2)),y=Math.max(0,Math.min(H-h,cy*e-h/2));
      c.drawImage(img,x,y,w,h,0,(dy||0)*e,W,H)}
    const b=LB.SCENE_T.bande*doux(k==null?1:k)*e;
    if(b>0){c.fillStyle='#000';c.fillRect(0,0,W,b);c.fillRect(0,H-b,W,b)}
    c.restore()}
  function nom(c,u,eye,txt,col,reste){
    if(!(u>0))return;const [y,h,a]=LB.SCENE_T.voile,f=reste==null?1:doux(reste/LB.SCENE_T.efface),e=c.canvas.width/960;if(f<=0)return;
    c.save();c.setTransform(e,0,0,e,0,0);c.globalAlpha=f*doux(u/LB.SCENE_T.pose);
    const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(0,0,0,'+a+')');g.addColorStop(1,'rgba(0,0,0,0)');
    c.fillStyle=g;c.fillRect(0,y,960,h);c.globalAlpha=f;LB.nomPhase(c,u,eye,txt,col);c.restore()}
  if(typeof document!=='undefined'){const s=document.createElement('style');s.textContent='html.lb-scene body:has(#menu[hidden]) :is(.top,.bars,.controls),html.lb-scene body:has(#menu[hidden]) :is(.top,.bars,.controls) *{visibility:hidden!important}';document.head.appendChild(s)}
  return{joue,fin,saute,coupe(){LB.film.coupe();coupe()},passe,vue,cle,plan,nom,cle2,get enCours(){return cur&&cur.k},
    touche(e){if(!cur||!LB.CINE_T.keys.includes(e.key))return false;e.preventDefault();passe();return true},chute:()=>LB.SCENE_T.chute};
})();
