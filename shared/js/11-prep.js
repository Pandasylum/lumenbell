/* ---------- LB.prep : la phase suivante se prépare pendant la carte de victoire ----------
   Entrer dans une phase demande de cuire son décor et son boss : tout dans la première image, le jeu s'arrêtait. LB.prep fait ce travail un peu par image,
   pendant que la carte est affichée ; ce qui n'est pas fini quand le joueur appuie est cuit à l'entrée, comme avant. L'image ne change pas : mêmes pièces, cuites plus tôt.
   - LB.prep.lance(écran, tâches, ms par image facultatives) : écran = nom LB.mem de la phase qui vient ; tâches = fonctions, dans l'ordre. Une tâche peut
       rendre un itérateur (function*) : une étape par yield ;
       ou être un dessin à blanc, rejoué jusqu'au bout : chaque pièce à cuire appelle LB.prep.point(), qui arrête la tâche quand le temps de l'image est pris.
       Une tâche remet elle-même en place (try / finally) l'état de module qu'elle change.
   - LB.prep.toile() : contexte de 1 x 1 pixel pour ces dessins à blanc.
   - LB.prep.sans(ctx, fn) : fn dessine dans ce vrai contexte, mais rien ne s'y pose (découpe vide) : mêmes repères, donc mêmes pièces cuites que dans le jeu.
   - LB.prep.point() : sans effet hors d'une préparation. La première pièce passe toujours : chaque image avance.
   - LB.prep.actif() : vrai pendant une tâche.
   S'arrête seul au changement d'écran (LB.mem.enter) ; rien ne se prépare en mémoire réduite (LB.lowMem). */
LB.PREP_T={ms:10,menu:5,attente:.35};   /* temps pris par image (ms), sous la carte et au menu, dont la scène continue de vivre ; départ après l'arrivée de la carte (s) */
LB.prep=(()=>{
  const T=LB.PREP_T,STOP={};
  let raf=0,ms=0,file=[],it=null,de=null,t0=0,fin=0,n=0,cx=null;
  const arrete=()=>{if(raf)LB.loop.remove(raf);raf=0;file=[];it=null};
  function avance(){
    while(file.length){
      if(!it){const r=file[0]();if(r&&r.next)it=r}
      if(it){while(!it.next().done)if(performance.now()>fin)return;it=null}
      file.shift();if(performance.now()>fin)return}
    arrete()}
  function pas(now){
    if(LB.mem.screen()!==de){arrete();return}
    if(!t0)t0=now;if(now-t0<T.attente*1000)return;
    fin=performance.now()+ms;n=0;
    try{avance()}catch(e){if(e!==STOP){arrete();console.warn('prep',e)}}finally{fin=0}}
  return{
    lance(ecran,taches,parImage){arrete();if(LB.lowMem)return;ms=parImage||T.ms;de=LB.mem.screen();LB.mem.attend(ecran);file=taches.slice();t0=0;raf=LB.loop.add(pas)},
    arrete,
    point(){if(fin&&n++&&performance.now()>fin)throw STOP},
    sans(c,fn){const o=c.lineDashOffset,M=12345;c.lineDashOffset=M;c.save();c.lineDashOffset=o;c.beginPath();c.rect(0,0,0,0);c.clip();   /* M : borne pour refermer les save laissés ouverts par l'arrêt d'un dessin */
      try{fn()}finally{for(let i=0;i<99&&c.lineDashOffset!==M;i++)c.restore();c.lineDashOffset=o}},
    actif:()=>fin>0,
    reste:()=>file.length,
    toile(){if(!cx){const c=document.createElement('canvas');c.width=c.height=1;cx=c.getContext('2d')}cx.setTransform(1,0,0,1,0,0);return cx}};
})();
