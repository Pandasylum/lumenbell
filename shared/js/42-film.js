/* ---------- LB.film : les cinématiques en vidéo (Kevin, 24 déc. 2026 ; docs/decisions/2026-12-24-cinematiques-video.md) ----------
   But : soulager les vieux téléphones. L'image d'une scène est une vidéo filmée d'avance (musique comprise) au lieu d'être dessinée ; bruitages, sous-titres, titres, nom du boss, « Passer » et pause restent
   au jeu. Les dessins d'origine et l'outil qui les filme sont dans cinematiques/ (jamais dans site/, donc ni dans l'APK ni dans le .exe).
   window.LB_FILMS = {dossier, scenes:{k: nom du fichier}}, écrit par le build depuis « videos » de chapter.json ; k : celui de LB.scene.joue (p1in, p1out…) ou intro / outro. Absent (sources, copies de test,
   temps simulé) : l'horloge avance seule sur une image noire.
   La vidéo est SOUS le canvas (élément posé juste avant lui) : le canvas devient transparent et ne garde que ce qui n'est pas filmé. Ni z-index ni isolation : le menu et la pause, voisins du canvas,
   passeraient sous la barre du haut.
   LA VIDÉO EST L'HORLOGE : le temps de la scène est lu sur elle (heure), rien n'est recalé ; bruitages et textes tombent donc toujours sur l'image.
   - suite(liste) : les scènes à venir ; elles se chargent en mémoire (jamais pendant qu'une vidéo joue), les autres sont libérées.
   - chauffe(k) : juste avant une fin de phase (dernier assaut), la première image est décodée et posée sous le combat, vidéo en pause : la scène part alors sans attendre le décodeur du téléphone.
   - lance(k, muet) : départ (LB.scene.joue et LB.cine l'appellent) ; finit() : fin, la dernière image s'efface en T.fondu s sur le combat déjà dessiné dessous ; coupe() : arrêt net.
   - heure(k, t, dt) : l'instant suivant de la scène. Figé tant que la première image n'est pas là. Plus appelée (pause du jeu) : la vidéo se met en pause, et repart au prochain appel.
   - image(k, c, ...) : prépare le canvas pour l'image de la scène ; vrai si le chapitre doit poser ses textes par-dessus. dessins[k] (page de tournage seulement) : le dessin d'origine, à la place de la vidéo.
   - Vidéo absente, illisible ou bloquée : la scène est passée, le jeu continue. */
LB.film=(()=>{
  const T={fondu:.22,attente:6,bloque:3,pause:120,amorce:.15};   /* s, s, s, ms, s */
  const L=typeof window!=='undefined'&&window.LB_FILMS||null,pret={},dessins={};let cur=null;
  const a=k=>!!(L&&L.scenes[k]),film=k=>k==='intro'||k==='outro';
  function cree(k){
    const v=document.createElement('video'),C=document.getElementById(film(k)?'cineC':'c'),H=C.parentElement,P={k,v,C,url:null,vu:false,echec:false};
    v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.disableRemotePlayback=true;v.tabIndex=-1;v.setAttribute('aria-hidden','true');
    v.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;visibility:hidden';
    if(getComputedStyle(H).position==='static')H.style.position='relative';H.insertBefore(v,C);
    v.onerror=()=>{if(v.getAttribute('src'))P.echec=true};
    const src=L.dossier+L.scenes[k]+'.mp4',pose=u=>{if(pret[k]===P)v.src=u};
    /* toute la vidéo en mémoire : ni attente ni lecture par morceaux ; page ouverte comme un fichier : lecture directe */
    if(location.protocol==='file:')P.src=src;
    else fetch(src).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{if(pret[k]===P)pose(P.url=URL.createObjectURL(b))}).catch(()=>{P.echec=true});
    pret[k]=P;if(P.src)pose(P.src);return P}
  function libere(P){if(pret[P.k]===P)delete pret[P.k];const v=P.v;v.pause();v.removeAttribute('src');v.load();v.remove();if(P.url)URL.revokeObjectURL(P.url)}
  function suite(S){if(cur&&!cur.v.ended||!L)return;for(const k in pret)if(!S.includes(k)&&pret[k]!==cur)libere(pret[k]);for(const k of S)if(a(k)&&!pret[k])cree(k)}
  /* niveau : celui de la musique du jeu, muet en arrière-plan */
  function niveau(P){const A=LB.audio,n=P.muet||A.bg||!A.sound||!A.music?0:Math.min(1,A.musV/100*A.gainMus());if(P.v.volume!==n)P.v.volume=n}
  function joue(P){if(P.demande)return;P.demande=true;const fini=()=>{P.demande=false};
    P.v.play().then(fini,e=>{fini();if(e&&e.name==='NotAllowedError'){if(P.v.muted)P.echec=true;else P.v.muted=true}})}   /* son refusé sans geste : l'image d'abord */
  const dessus=P=>{P.C.style.position='relative'},dessous=P=>{P.C.style.position=''};   /* canvas au-dessus de la vidéo, ou dessous (fondu de fin) */
  const image1=(P,f)=>{const v=P.v;if(v.requestVideoFrameCallback)v.requestVideoFrameCallback(f);else v.addEventListener('timeupdate',f,{once:true})};
  /* le téléphone endort une vidéo en pause au bout de quelques secondes : à refaire à chaque dernier assaut */
  function chauffe(k){if(cur||!a(k)||dessins[k])return;const P=pret[k]||cree(k),v=P.v;if(P.echec)return;
    P.prete=false;dessus(P);v.muted=true;v.style.visibility='visible';if(v.currentTime>T.amorce)v.currentTime=0;
    image1(P,()=>{if(cur===P||pret[k]!==P)return;v.pause();P.prete=true});v.play().catch(()=>{})}
  function lance(k,muet){coupe();if(!a(k)||dessins[k])return;
    let P=pret[k];if(P&&P.echec){libere(P);P=null}P=P||cree(k);cur=P;dessus(P);for(const o in pret)if(pret[o]!==P&&pret[o].prete!=null){pret[o].prete=null;pret[o].v.style.visibility='hidden'}
    Object.assign(P,{muet:!!muet,d:null,vu:!!P.prete,t0:performance.now(),vuA:performance.now(),tv:-1,ta:0});P.v.muted=false;
    const v=P.v,vu=()=>{if(cur===P)P.vu=true};if(!P.prete&&v.currentTime>T.amorce)v.currentTime=0;v.style.visibility='visible';if(!P.vu)image1(P,vu)}
  function heure(k,t,dt){
    const P=cur;if(!P||P.k!==k||P.echec)return t+dt;
    const v=P.v,now=performance.now();P.vuA=now;if(P.d==null)P.d=t;niveau(P);
    if(v.ended)return t+dt;
    if(v.paused)joue(P);
    if(v.currentTime!==P.tv){P.tv=v.currentTime;P.ta=now}
    if(P.vu?now-P.ta>T.bloque*1000:now-P.t0>T.attente*1000)P.echec=true;
    return P.vu?Math.max(t,P.d+v.currentTime):t}
  function image(k,c,...x){
    if(dessins[k]){dessins[k](c,...x);return false}
    const P=cur&&cur.k===k&&cur.vu?cur:null,R=CanvasRenderingContext2D.prototype;
    c.save();c.setTransform(1,0,0,1,0,0);if(P)R.clearRect.call(c,-1e5,-1e5,2e5,2e5);else{c.fillStyle='#000';R.fillRect.call(c,-1e5,-1e5,2e5,2e5)}c.restore();return true}
  function finit(){const P=cur;if(!P)return;cur=null;dessous(P);if(!P.vu||P.echec){libere(P);return}
    const v=P.v;delete pret[P.k];v.pause();v.style.transition='opacity '+T.fondu+'s linear';v.offsetWidth;v.style.opacity=0;setTimeout(()=>libere(P),T.fondu*1000+60)}
  function coupe(){const P=cur;cur=null;if(P){dessous(P);libere(P)}}
  if(L){
    LB.loop.add(now=>{const P=cur;if(!P)return;
      if(P.echec){if(film(P.k))LB.cine.skip();else if(LB.scene.enCours===P.k)LB.scene.saute();else coupe();return}
      if(performance.now()-P.vuA>T.pause){P.t0+=performance.now()-P.vuA;P.ta=P.vuA=performance.now();if(!P.v.paused)P.v.pause()}});
    document.addEventListener('visibilitychange',()=>{if(document.hidden&&cur)cur.v.pause()})}
  return{T,a,suite,chauffe,lance,heure,image,finit,coupe,dessins,get cur(){return cur&&{k:cur.k,vu:cur.vu,v:cur.v}},prets:()=>Object.keys(pret)};
})();
