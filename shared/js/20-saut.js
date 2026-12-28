/* ---------- LB.saut : le saut du Veilleur, un seul pour tout le jeu ----------
   Prise d'élan (il se ramasse), envol (les jambes poussent, pointes en bas), genoux ramassés au sommet, jambes tendues vers le sol, réception qui amortit.
   S = LB.saut(e, d, h, o) : e secondes depuis l'appui, d durée du saut (de l'appui au retour au sol, celle du chapitre), h hauteur (px).
     o.elan (s), l'élan pris dans d ; o.monte, sous 1 il monte plus vite qu'il ne redescend ; o.plie, 1 s'il est déjà ramassé (appui tenu).
   Rend null hors du saut, sinon {y hauteur, air 0 à 1, ...} : le donner tel quel à LB.drawWatcher (opt.saut), qui lève et anime le corps par-dessus sa pose.
   Il vaut encore quelque chose pendant la réception (recep, après d) : dessin seul, les fenêtres du jeu ne bougent pas.
   LB.saut.ramasse(k) : il se ramasse en tenant l'appui, k de 0 à 1. Mouvement réduit : la hauteur seule. */
LB.SAUT_T={elan:.15,monte:.8,recep:.32,
  /* p : 0 à 1 l'élan, 1 à 2 en l'air, 2 à 3 la réception. iy hauteur du bassin (1 debout), q buste penché, lr et lv bottes levées (arrière, avant ; moins : la jambe s'étire), pr et pv leur écart,
     an et av pointe (plus : vers le bas ; les deux pieds pointent toujours du même côté), ct la pente de la cape (0 elle pend, 1.5 à plat derrière lui), cb son galbe, cf ce qui l'y tient (0 : le vent seul), ba le bâton levé, ti sa pente, w part des jambes prise à la pose */
  cles:[[0,{}],
    [.45,{iy:.79,q:.24,ct:.98,cb:.15,cf:.12,ba:3,ti:.12,pr:-2,pv:1,w:.6}],
    [.6,{iy:.78,q:.25,ct:1,cb:.15,cf:.12,ba:3,ti:.12,pr:-2,pv:1,w:.7}],
    [1,{iy:1.1,q:-.02,lr:-1,lv:-1,an:.62,av:.56,pr:-1,pv:-3,ct:.62,cb:-.1,cf:.18,ba:0,ti:-.01,w:1}],
    [1.16,{iy:1.12,q:-.06,lr:-4,lv:-2,an:.72,av:.66,pr:-2,pv:-5,ct:.3,cb:0,cf:.24,ba:-4,ti:-.06,w:1}],
    [1.5,{iy:.94,q:.08,lr:12,lv:15,an:.46,av:.4,pr:-5,pv:-1,ct:.5,cb:.3,cf:.2,ba:-7,ti:-.07,w:1}],
    [1.78,{iy:1,q:.05,lr:4,lv:6,an:.24,av:.16,pr:-3,pv:0,ct:.86,cb:.35,cf:.2,ba:-5,ti:-.04,w:1}],
    [2,{iy:1.03,q:.02,an:.08,av:.04,pr:-1,pv:0,ct:1.02,cb:.2,cf:.2,ba:-1,ti:0,w:1}],
    [2.24,{iy:.8,q:.2,pr:-2,pv:2,ct:1.06,cb:-.25,cf:.16,ba:1.5,ti:.05,w:1}],
    [2.62,{iy:.96,q:.03,pr:-1,pv:1,ct:.88,cb:-.15,cf:.1,ba:.5,ti:.01,w:.5}],
    [3,{}]]};
{const Z={iy:1,q:0,lr:0,lv:0,an:0,av:0,pr:0,pv:0,ct:.75,cb:0,cf:0,ba:0,ti:0,w:0},es=u=>u*u*(3-2*u);
const lit=p=>{const K=LB.SAUT_T.cles;let i=0;while(i<K.length-2&&K[i+1][0]<=p)i++;const [a,A]=K[i],[b,B]=K[i+1],u=es(Math.max(0,Math.min(1,(p-a)/(b-a)))),r={};for(const n in Z){const x=A[n]==null?Z[n]:A[n],y=B[n]==null?Z[n]:B[n];r[n]=x+(y-x)*u}return r};
/* durée du saut du Veilleur, la même dans tous les chapitres : VOL [avant le sommet, après], étirée avec l'esquive en Facile */
LB.saut=(e,d,h,o)=>{o=o||{};const T=LB.SAUT_T,el=o.elan==null?T.elan:o.elan,R=T.recep;if(!(e>=0&&e<d+R))return null;
  const v=e<el?0:Math.min(1,(e-el)/(d-el)),m=Math.pow(v,o.monte||T.monte),air=e>=d?0:4*m*(1-m),p=e<el?(o.plie?.6+.4*e/el:e/el):e<d?1+m:2+(e-d)/R;
  return Object.assign(lit(p),{y:h*air,air,p})};
LB.saut.VOL=[.27,.36];
LB.saut.duree=()=>(LB.saut.VOL[0]+LB.saut.VOL[1])*Math.sqrt(LB.hero.dur('dodge').act/LB.HERO_T.dodge.act);
LB.saut.ramasse=k=>{const r=lit(.6);for(const n in Z)r[n]=Z[n]+(r[n]-Z[n])*k;return Object.assign(r,{y:0,air:0,p:0})};
/* la cape suit le saut : p ses trois chaînes de n points longs de L[j], accrochées en A ; le tissu garde ses plis et son vent, la forme d'ensemble est tenue */
LB.saut.cape=(p,A,S,n,L,sol)=>{const f=S.cf;if(f>0)for(let j=0;j<3;j++){let x=A[j][0],y=A[j][1];for(let i=1;i<n;i++){const a=S.ct+S.cb*(i/(n-1)*2-1)-.16*(j-1);x-=Math.sin(a)*L[j];y+=Math.cos(a)*L[j];
  const q=p[j*n+i],dx=(x-q[0])*f,dy=(Math.min(sol,y)-q[1])*f;q[0]+=dx;q[1]+=dy;q[2]+=dx*.8;q[3]+=dy*.8}}};
/* par-dessus la pose A (20-watcher.js) */
LB.saut.corps=(A,S)=>{const w=1-S.w;for(const n of ['lr','lv','an','av','pr','pv'])A[n]=(A[n]||0)*w+S[n];
  A.iy=(A.iy==null?1:A.iy)*S.iy;A.q=(A.q||0)+S.q;A.til=(A.til||0)+S.ti;const t=A.talon||[0,0];A.talon=[t[0],t[1]+S.ba]}}
