/* ---------- TRZ : entrées, sorties et transitions des boss du C3, version « Après » (planche) ----------
   Modèle : la transition souche → cerf du jeu (emergence, 48-p3-fx.js), inchangée. Ses quatre règles, appliquées aux autres moments :
   1. la forme nouvelle naît de la matière qui est déjà à l'écran (jamais un fondu entre deux dessins) ;
   2. un seul mouvement long et glissé (départ et arrivée en douceur) ;
   3. un souffle à l'arrivée (il dépasse un peu, puis se pose) ;
   4. rien ne se joue caché sous un éclair ni dans une coupe de caméra.
   Aucun dessin nouveau : seuls les temps (tables), les courbes et l'enchaînement changent. */
const TRZ=(()=>{
  const c01=v=>v<0?0:v>1?1:v,sm=v=>{v=c01(v);return v*v*(3-2*v)},eio=v=>{v=c01(v);return v*v*v*(v*(v*6-15)+10)},
    back=v=>{v=c01(v);const x=v-1;return 1+2.2*x*x*x+1.2*x*x},mix=(a,b,k)=>a+(b-a)*k;
  /* tables : [objet, clé, valeur Après] ; set(false) remet celles du jeu */
  const P1t=SP.p1,P2t=SP.p2,RVt=SP.p3a.reveil;
  const TB=[
    /* P1 entrée : racines .45 → .6, croissance .55 → 1.5 ; le reste glisse de 1,1 s ; la caméra glisse du Veilleur au cortège au lieu de sauter */
    [P1t.intro,'roots',.6],[P1t.intro,'grow',1.5],[P1t.intro,'hum',[8.2,8.5,9.4]],[P1t.intro,'bars',[9.5,.7]],[P1t.intro,'dur',11.1],
    [P1t.intro,'cam',[[0,1.6,50,382],[1.9,1.55,170,382],[3.9,1.3,700,340],[8.1,1.3,700,340],[9.7,1,480,270]]],
    /* P1 renforts : même durée totale (1,3 s), la croissance prend la place de la marche */
    [P1t.arrive,'walk',.3],[P1t.arrive,'roots',.3],[P1t.arrive,'grow',.7],
    /* P1 chute : l'onde avance moins vite (ils tombent l'un après l'autre), la chute dure plus longtemps */
    [P1t.end,'speed',700],[P1t.end,'lie',1.6],
    /* P2 entrée : la fusion dure 0,6 s de plus */
    [P2t.intro,'dur',13.9],
    /* P2 chute : la masse s'ouvre en 2 s au lieu de 0,9 s (visible après l'éclair) */
    [P2t.split,'to',2.1],[P2t.split,'fall',[.5,2.2]],
    /* P3 réveil : la souche monte en 3,4 s au lieu de 2,4 s, la suite glisse de 1 s */
    [RVt,'rise1',12],[RVt,'eyesS',12.1],[RVt,'arms',12.6],[RVt,'roar',13.8],[RVt,'d',15.4],[SP.p3a.intro,'dur',15.4],
    /* P3 chute : le cerf reste couché derrière la carte de fin (la scène ne s'arrête plus à 21 s) */
    [D3.SC.ultc,'d',1e9]];
  const OLD=TB.map(([o,k])=>o[k]);
  const T={on:false,
    set(v){T.on=!!v;TB.forEach(([o,k,n],i)=>{o[k]=v?n:OLD[i]})},
    /* ---- P1 : le villageois devient égaré. L'écorce monte de ses pieds à sa tête (trait de coupe : dessous l'égaré, dessus le villageois,
       tous deux à la même taille), puis l'égaré se déplie et grandit d'un seul mouvement, ses racines du dos poussent en dernier, ses yeux s'allument. ---- */
    SK0:.62,HV:170,
    arrival(i,a,t,K){if(a.u<0)return 0;const X=K.X,Q=K.SL[i],vs=Q.s*1.25,x0=Q.x-10,v1=a.u-a.wd-a.wt,v2=v1-a.r,g=c01(v2/a.g);
      if(a.u<a.wd){const q=c01(a.u/a.wd);K.villageois(X,x0+a.dx*(1-sm(q)),Q.y,vs,t,{k:i,ph:a.u*7,a:c01(a.u/.3)});return 0}
      if(v2<0){const r=sm(v1/a.r);K.villageois(X,x0,Q.y,vs,t,{k:i,ph:0,still:1,roots:v1<0?0:r,grab:v1<0?0:.25*r});return 0}
      const cl_=T.climb(g);
      if(cl_<1){X.save();X.beginPath();X.rect(-60,-60,1080,Q.y-cl_*T.HV*Q.s+60);X.clip();K.villageois(X,x0,Q.y,vs,t,{k:i,ph:0,still:1,roots:1,grab:.25});X.restore()}
      K.puff(Q.x-30,Q.y,c01(g*1.3),Q.s*1.2);K.puff(Q.x+10,Q.y,c01(g*1.5-.1),Q.s*.9);
      return Math.max(g,.001)},
    climb:g=>sm(g/.42),
    clip(X,Q,g){const k=T.climb(g);if(k<1){X.beginPath();X.rect(-60,Q.y-k*T.HV*Q.s,1080,700);X.clip()}},
    sk:g=>mix(T.SK0,1,back((g-.38)/.55)),
    spk:g=>mix(.1,1,back((g-.55)/.45)),
    bow:g=>.16*sm((g-.38)/.12)*(1-sm((g-.55)/.35)),
    eyes:g=>sm((g-.7)/.3),
    /* ---- P1 : la chute. Les genoux plient, puis il bascule comme un arbre (lent, puis de plus en plus vite) ; ses yeux s'éteignent en tombant. ---- */
    lie(p,d){const w=c01((p-.05)/d);if(w<.3)return .35*(1-Math.pow(1-w/.3,2));const A=Math.pow((w-.3)/.7,2.2);return .35+.65*(1-Math.cbrt(1-A))},
    eyeOut:p=>p<=0?1:mix(1,.25,sm(p/1.1)),
    /* la caméra glisse vers le Veilleur puis revient (plus de coupe) */
    camK:u=>sm((u-4.7)/1.4)*(1-sm((u-6.3)/2.1)),
    /* ---- P2 : la fusion. Chaque égaré est hissé à son tour, du plus proche du bâton au plus loin. ---- */
    gq(fu,i,EG){if(!EG._rk){const cx=EG.reduce((s,E)=>s+E.to[0],0)/EG.length,o=EG.map((E,j)=>[Math.abs(E.from[0]-cx),j]).sort((a,b)=>a[0]-b[0]);EG._rk=[];o.forEach(([,j],r)=>{EG._rk[j]=r/Math.max(1,EG.length-1)})}
      return eio((fu-2.0-EG._rk[i]*1.3)/2.3)},
    /* ---- P3 : le réveil. La souche sort de terre d'un seul mouvement (lent, plein, lent), comme le cerf sort de la souche. ---- */
    rise:(lt,RV)=>430*(1-eio((lt-RV.rise0)/(RV.rise1-RV.rise0)))};
  return T})();
