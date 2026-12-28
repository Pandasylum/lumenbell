/* ---------- LB.combo : combien de sorts le boss enchaîne, et lesquels (Kevin, 28 déc. 2026, docs/decisions/2026-12-28-combos-communs.md) ----------
   Un sort garde toujours son déroulé : la surprise vient du tirage. */
LB.combo={
  /* tailles tirées au sort : avant la rage, après la rage 1, après la rage 2 (une liste répète une taille pour la rendre plus fréquente). Jamais plus de deux, sauf SECONDE :
     la partie 2 d'un boss en deux parties, en Difficile, après sa rage 2 */
  TAILLES:{easy:[[1],[1],[1]],normal:[[1,2],[2],[2]],hard:[[1,2],[2],[2]]},
  SECONDE:{hard:[[1,2],[2],[2,2,2,3]]},
  taille:(dk,rages,seconde)=>{const L=(seconde&&LB.combo.SECONDE[dk])||LB.combo.TAILLES[dk],C=L[Math.min(rages,L.length-1)];return C[Math.random()*C.length|0]},
  /* n sorts différents parmi ids. o : der, le dernier joué (jamais en tête, et repris seulement s'il le faut pour faire n) ; fin(id), un sort qui ne peut que conclure ;
     suit(id), un sort qui ne peut pas ouvrir ; va(L, id), id peut-il suivre la série L ; sac, une liste gardée d'un tour à l'autre : les sorts pas encore vus passent d'abord */
  tire:(ids,n,o)=>{o=o||{};const sac=o.sac;if(sac&&!ids.some(id=>sac.includes(id)))sac.push(...ids);
    let Q=[];
    for(let k=n;k>0&&!Q.length;k--)for(const jamais of[true,false]){const suite=L=>{if(L.length===k){Q.push(L);return}
        for(const id of ids){if(L.includes(id)||id===o.der&&(jamais||!L.length)||!L.length&&o.suit&&o.suit(id))continue;if(L.length&&(o.fin&&o.fin(L[L.length-1])||o.va&&!o.va(L,id)))continue;suite(L.concat(id))}};
      suite([]);if(Q.length)break}
    if(sac){const neufs=L=>L.filter(id=>sac.includes(id)).length,max=Math.max(...Q.map(neufs));Q=Q.filter(L=>neufs(L)===max)}
    const L=Q[Math.random()*Q.length|0]||[];if(sac)for(const id of L){const i=sac.indexOf(id);if(i>=0)sac.splice(i,1)}
    return L},
  /* le tour d'un boss : un sort seul au premier tour, puis la taille tirée. mem (S.tir, remis à zéro avec les rages) garde le dernier joué et les sorts pas encore vus */
  suite:(mem,ids,dk,rages,seconde,o)=>{const L=LB.combo.tire(ids,mem.der?LB.combo.taille(dk,rages,seconde):1,Object.assign({der:mem.der,sac:mem.sac||(mem.sac=[])},o));mem.der=L[L.length-1];return L}
};
