/* ---------- LB.prep : la phase suivante se prépare pendant la carte de victoire ----------
   Entrer dans une phase demande de cuire son décor et son boss : tout dans la première image, le jeu s'arrêtait. LB.prep fait ce travail un peu par image,
   pendant que la carte est affichée ; ce qui n'est pas fini quand le joueur appuie est cuit à l'entrée, comme avant. L'image ne change pas : mêmes pièces, cuites plus tôt.
   - LB.prep.lance(écran, tâches, ms par image facultatives) : écran = nom LB.mem de la phase qui vient ; tâches = fonctions, dans l'ordre. Une tâche peut
       rendre un itérateur (function*) : une étape par yield ; yield 'attend' = rien à faire avant l'image suivante (une image qui se charge) ;
       ou être un dessin à blanc, rejoué jusqu'au bout : chaque pièce à cuire appelle LB.prep.point(), qui arrête la tâche quand le temps de l'image est pris.
       Une tâche remet elle-même en place (try / finally) l'état de module qu'elle change.
   - lance(…, {reste}) : pour un film, qui n'a droit à aucun arrêt. Chaque calque cuit est aussi peint pour de bon (peint) ; finit(fn) n'attend que le début (il reste au plus « reste » tâches),
     la suite se prépare pendant le film, T.film ms par image ; puis : l'écran qui suit le film, gardé avec lui (LB.mem.attend). finit(fn, s) : patience propre ; pour() : l'écran en préparation.
   - lance(écran déjà affiché, …), si le chapitre pose occupe : la phase se joue pendant ce travail. T.jeu ms par image au plus, rien pendant un sort (occupe), rien après une image trop longue (T.lent) ; au pire une étape toutes les T.force s.
   - LB.prep.occupe : fonction du chapitre, vraie pendant un sort ou un contre.
   - LB.prep.toile() : contexte de 1 x 1 pixel pour ces dessins à blanc.
   - LB.prep.sans(ctx, fn) : fn dessine dans ce vrai contexte, mais rien ne s'y pose (découpe vide) : mêmes repères, donc mêmes pièces cuites que dans le jeu.
   - LB.prep.point() : sans effet hors d'une préparation. La première pièce passe toujours : chaque image avance.
   - LB.prep.actif() : vrai pendant une tâche.
   - LB.prep.parPieces(fn) : à employer dans un itérateur (yield*), quand fn cuit beaucoup de calques d'un trait.
   - LB.prep.finit(fn) : le joueur est prêt avant la préparation : elle accélère, puis fn ; presse() : vrai pendant cette attente.
   S'arrête seul au changement d'écran (LB.mem.enter) ; rien ne se prépare en mémoire réduite (LB.lowMem). */
LB.PREP_T={ms:10,menu:5,choix:10,film:9,jeu:3,lent:21,force:1.5,presse:24,patience:1.2,attente:.35,gros:3e5};   /* temps pris par image (ms), sous la carte, au menu, dont la scène continue de vivre, et au menu des phases, où le joueur va appuyer ; départ après l'arrivée de la carte (s) ; presse et patience : phase choisie avant la fin, temps par image (ms) puis attente la plus longue (s) ; jeu, lent, force : pendant qu'une phase se joue */
LB.prep=(()=>{
  const T=LB.PREP_T,STOP={};
  let raf=0,suite=null,fond=false,but=null,seuil=0,ms=0,file=[],it=null,de=null,t0=0,fin=0,n=0,cx=null,avant=0,fait=0,sur=false,recolte=null;
  const arrete=()=>{if(raf)LB.loop.remove(raf);raf=0;file=[];it=null},part=()=>{const f=suite;suite=null;if(f)f()};
  function avance(){
    while(file.length){
      if(!it){const r=file[0]();if(r&&r.next)it=r}
      if(it){for(let r;!(r=it.next()).done;)if(r.value==='attend'||performance.now()>fin)return;it=null}
      file.shift();if(performance.now()>fin)return}
    arrete()}
  function pas(now){
    if(LB.mem.screen()!==de){if(fond&&LB.mem.screen()===but){de=but;ms=T.film}else{arrete();suite=null;return}}
    if(!t0)t0=now;if(now-t0<T.attente*1000)return;
    if(sur){const d=now-avant;avant=now;if(O.occupe&&O.occupe())return;if(d>T.lent&&now-fait<T.force*1000)return;fait=now}
    fin=performance.now()+ms;n=0;
    try{avance()}catch(e){if(e!==STOP){arrete();LB.journal.note(e);console.warn('prep',e)}}finally{fin=0}
    if(!raf||file.length<=seuil)part()}
  const O={occupe:null,
    lance(ecran,taches,parImage,film){arrete();fond=!!film;but=ecran;seuil=film?film.reste:0;if(LB.lowMem)return;de=LB.mem.screen();sur=de===ecran&&!!O.occupe;ms=parImage||(sur?T.jeu:T.ms);avant=fait=performance.now();LB.mem.attend(ecran,film&&film.puis);file=taches.slice();t0=0;raf=LB.loop.add(pas)},
    /* une tâche de plus pour l'écran affiché, à la suite de ce qui s'y prépare déjà */
    ajoute(tache){if(raf&&sur)file.push(tache);else if(!raf)O.lance(LB.mem.screen(),[tache])},
    arrete,
    /* fn part quand la préparation est finie, au plus tard après T.patience ; tout de suite s'il n'y en a pas. L'écran continue de vivre, au lieu de se figer sur ce qui reste */
    finit(fn,patience){if(!raf||file.length<=seuil){fn();return}suite=fn;ms=T.presse;t0=-1e9;setTimeout(()=>{if(suite===fn){arrete();part()}},(patience||T.patience)*1000)},
    presse:()=>!!suite,
    point(){if(!fin)return;const t=performance.now();if(!n++)fin=Math.max(fin,t+ms);else if(t>fin)throw STOP},
    sans(c,fn){const o=c.lineDashOffset,M=12345;c.lineDashOffset=M;c.save();c.lineDashOffset=o;c.beginPath();c.rect(0,0,0,0);c.clip();   /* M : borne pour refermer les save laissés ouverts par l'arrêt d'un dessin */
      try{fn()}finally{for(let i=0;i<99&&c.lineDashOffset!==M;i++)c.restore();c.lineDashOffset=o}},
    /* le calque c est vraiment peint maintenant (pour un film ; oui : ailleurs aussi) : le navigateur remet la peinture à la première pose, et l'arrêt tomberait là. Un gros calque l'est toujours : sinon plusieurs se peignent dans la même image, et la lanterne se fige */
    peint(c,oui){if(recolte){recolte.push(c);return}if(!fin||!(fond||oui||c.width*c.height>T.gros)||!c.width||!c.height)return;const e=document.createElement('canvas');e.width=e.height=1;const x=e.getContext('2d');x.drawImage(c,0,0,1,1);x.getImageData(0,0,1,1);e.width=e.height=0},
    pour:()=>raf?but:null,
    /* fn cuit beaucoup de calques d'un trait : elle les décrit tous, puis ils se peignent un par étape */
    *parPieces(fn){const L=[];recolte=L;try{fn()}finally{recolte=null}yield;for(const c of L){O.peint(c,true);yield}},
    actif:()=>fin>0,
    reste:()=>file.length,
    toile(){if(!cx){const c=document.createElement('canvas');c.width=c.height=1;cx=c.getContext('2d')}cx.setTransform(1,0,0,1,0,0);return cx}};
  return O;
})();
