/* ---------- LB.lie : d'un geste au suivant, le corps part de la pose où il est ----------
   Un boss change de geste (sort, rugissement, retour au calme) : la nouvelle pose est calculée sans connaître l'ancienne, et un bras pouvait sauter de 40 à 180 px en une image
   (Kevin, 29 déc. 2026 : « on dirait une cinématique qui se lance en décalé »). LB.lie garde l'écart entre les deux poses à cet instant et le laisse fondre en `duree` s :
   le geste neuf se joue à son heure, aucun temps ne change. Hors de ce passage, la pose rendue est exactement celle reçue.
   m : mémoire à garder d'une image à l'autre ({} au départ) ; o : la pose, modifiée sur place (tableaux remplacés, jamais écrits) ; cle : le geste en cours ; t : l'heure du jeu ;
   rep : les champs à lier, avec leur valeur quand la pose ne les donne pas (nombres, tableaux, objets). */
LB.LIE_T={duree:.3,trou:.12};   /* trou : au-delà de cet arrêt (s) entre deux dessins, la pose d'avant n'est plus à l'écran : rien à lier */
LB.lie=(()=>{
  const lis=(o,rep,L)=>{for(const k in rep){const r=rep[k],v=o&&o[k]!=null?o[k]:r;if(typeof r==='number')L.push(v);else if(Array.isArray(r))for(let i=0;i<r.length;i++)L.push(v[i]==null?r[i]:v[i]);else lis(v,r,L)}return L};
  const ecris=(o,rep,L,n)=>{for(const k in rep){const r=rep[k];if(typeof r==='number')o[k]=L[n++];else if(Array.isArray(r)){const a=o[k]?o[k].slice():[];for(let i=0;i<r.length;i++)a[i]=L[n++];o[k]=a}else n=ecris(o[k]=Object.assign({},o[k]),r,L,n)}return n};
  return(m,o,cle,t,rep,d)=>{
    const L=lis(o,rep,[]),T=LB.LIE_T;d=d||T.duree;
    if(!m.v||m.v.length!==L.length||t<m.t||t-m.t>T.trou)m.e=null;
    else if(cle!==m.cle){m.e=m.v.map((x,i)=>x-L[i]);m.t0=m.t;if(!m.e.some(x=>Math.abs(x)>1e-4))m.e=null}
    if(m.e){const u=(t-m.t0)/d;if(u>=1)m.e=null;else{const k=1-u*u*(3-2*u);for(let i=0;i<L.length;i++)L[i]+=m.e[i]*k;ecris(o,rep,L,0)}}
    m.v=L;m.cle=cle;m.t=t;return o}})();
