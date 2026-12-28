/* ---------- la montée : six lanternes à la place de la barre du boss ----------
   Même largeur et même alignement que la barre (28-ui.js, LB.hud), à la hauteur du nom, caché ici ; une lanterne par géant, éteinte au départ, allumée dans la couleur de sa tour quand son fantôme salue.
   Les cases de LB.hud continuent d'être tenues dessous, cachées : la phase II retrouve sa barre telle quelle. Aucun état à part : tout se lit dans S. Décision : docs/decisions/2026-12-28-c7-lanternes-vie.md. */
const LANT_T={flamme:.7,verre:.45,balance:1.5,   /* s : la flamme prend, le verre s'éclaire, la lanterne se balance à son crochet */
  pas:1.9,decal:.23};                            /* s : dans l'escalier, un balancement ; l'écart d'une lanterne à la suivante */
/* rang, dans les teintes de la tour (C7M.TE), du fond du verre, de sa masse, de sa facette et du halo ; le givre et la cendre, trop pâles et trop proches, descendent d'un ton */
const LANT_TON=[[1,2,3,2],[1,2,3,2],[1,2,3,2],[0,1,2,1],[0,1,2,3],[1,2,3,2]];
const LANT_SVG='<svg viewBox="-17 -35 34 56" aria-hidden="true" focusable="false">'+
  '<path class="lp" d="M-5-34L5-35 7-25 16-20 14-8 15 19-14 20-15-8-16-19-6-25Z"/>'+   /* le papier sombre qui la détache du décor */
  '<path class="lv" d="M-9.5-11H9.5L11 11H-11Z"/><path class="lo" d="M-10.2 2L10.4-1 11 11H-11Z"/><path class="lc" d="M-9.5-11H-4L-6.5 11H-11Z"/>'+   /* le verre : la masse, son bas plus sombre, sa facette claire */
  '<path class="lm" d="M-.8 11V6H.8V11Z"/><g class="lf"><path d="M-4.8 10C-8 4-3-.5-1.2-8 2.6-4 8 3 4.6 10Z"/><path class="li" d="M-2 10C-3.4 6.5-.6 4 0 0 2 3 3.6 7 2 10Z"/></g>'+   /* la mèche, la flamme et son cœur */
  '<path class="lr" d="M0-33.5a4 4 0 1 1-.1 0ZM0-31.3a1.8 1.8 0 1 0 .1 0Z"/>'+   /* l'anneau sur la tringle */
  '<path class="lr" d="M-3-26H3.2L4-21.5H-4ZM-6.5-22H7L14-12.5H-14ZM-11.8-13H-9L-10.2 12H-13.2ZM9-13H11.8L13.2 12H10.2ZM-13.8 11H13.8L13 17.5H-12.8Z"/>'+
  '<path class="lh" d="M-6.5-22H7L8.6-19.8H-8.1ZM-13.8 11H13.8L13.6 12.8H-13.6Z"/></svg>';   /* l'arête claire du toit et du pied */
let LANT_V='';   /* ce qui est affiché : rien ne se touche tant que rien ne change */
function lanternes7(){const M=S.m,B=$('lantB'),b=B.parentNode,Q=M&&M.Q,r=!!M&&LB.motion.reduced(),
    n=M?S.bossMax-S.bossHp-(M.gagne&&M.fait&&Q&&heureM()<Q.valide[0]?1:0):0,v=M?[n,!!M.pas&&!M.pas.fini,r,LB.lang.cur].join():'';
  if(v===LANT_V)return;const avant=LANT_V===''?-1:parseInt(LANT_V);LANT_V=v;b.classList.toggle('lant',!!M);B.hidden=!M;if(!M)return;
  if(!B.firstChild){for(const k in LANT_T)B.style.setProperty('--'+k,LANT_T[k]+'s');
    C7M.TE.forEach((T,i)=>{const N=LANT_TON[i],e=document.createElement('span');e.style.cssText=`--a:${T[N[0]]};--b:${T[N[1]]};--c:${T[N[2]]};--g:${T[N[3]]};--d:${T[4]};--i:${i}`;e.innerHTML=LANT_SVG;B.appendChild(e)})}
  B.classList.toggle('marche',!!M.pas&&!M.pas.fini);
  [...B.children].forEach((e,i)=>{e.classList.toggle('on',i<n);e.classList.toggle('nait',i<n&&(avant>=0&&i>=avant||e.classList.contains('nait')&&n===avant))});
  B.setAttribute('aria-label',_('Lanterns lit: '+n+' of '+S.bossMax,'Lanternes allumées : '+n+' sur '+S.bossMax))}
