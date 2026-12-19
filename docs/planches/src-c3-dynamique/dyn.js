/* C3 plus dynamique sans être plus dur (proposition, planche c3-dynamique) : dessin seul, aucune valeur de jeu.
   Pauses habitées : entre deux séries (ni série, ni contre, ni cri), chaque boss fait quelque chose, et tout s'éteint en glissant (lisse, s) dès que la série suivante part.
   bande (I) : les égarés se penchent vers le Veilleur et se balancent en vague, la tête qui roule.
   chef (II) : il se ramasse sur son bâton, bois baissés vers le Veilleur, la tête qui balaie, le manteau qui s'ouvre.
   souche (III) : enracinée, sa base ne bouge jamais (Kevin, 19 déc.) ; elle enfonce ses doigts dans la terre, hausse un coude après l'autre, la sève monte.
   cerf (III) : il baisse l'encolure, bois pointés, et encense (coups de tête), les oreilles couchées.
   Aucune ne déplace des pieds ou des poings posés. monte : temps pour atteindre la pose (s). k : force d'ensemble (0 = comme avant).
   Temps forts : LB.fx.temps (commun, shared/js/23-fx-kit.js) ; cam = point visé (part du trajet Veilleur vers boss, hauteur au-dessus du sol), gerbe = d'où jaillit la gerbe par boss. */
const DY3_T={k:1,monte:.7,lisse:.18,
  bande:{bow:.1,onde:.07,nod:.2,f:2.4,kx:.012},
  chef:{hip:[-10,14],lean:.13,hd:.16,tete:.1,f:2.2,cape:.7,sa:-.1,jaw:.3},
  souche:{vein:.9,dig:1,coude:[26,14],open:.5,f:3.1},
  cerf:{neck:-.24,head:-.12,toss:-.2,f:3.4,drop:9,bx:-10,ear:.8,jaw:.5,vein:.4},
  cam:{vers:.7,haut:130},gerbe:{1:[690,400],2:[720,300],3:[690,300],4:[640,330]}};
const DY3=(()=>{
  const T=DY3_T,TF=LB.fx.temps(),sm=x=>{x=x<0?0:x>1?1:x;return x*x*(3-2*x)};
  let k=0,idT=0,lt=-1,St=null,hp=0,rg=false;
  let rmAt=-9e9,rmV=false;const fixe=()=>{const n=performance.now();if(n-rmAt>1000){rmAt=n;rmV=!!(LB.motion&&LB.motion.reduced())}return rmV};   /* mouvement réduit : relu une fois par seconde, comme le décor */
  /* horloge : une fois par image ; nouvelle partie (autre état, ou horloge revenue en arrière) = remis à zéro */
  function pas(t){if(St!==S||t<lt){St=S;lt=t;k=0;idT=0;hp=S.bossHp;rg=false;TF.reset()}
    const dt=Math.min(.05,t-lt);lt=t;const idle=S.mode==='play'&&!S.ser&&!S.cnt&&!S.roar&&!fixe();
    idT=idle?idT+dt:0;k+=((idle?T.k*sm(idT/T.monte):0)-k)*(1-Math.exp(-dt/T.lisse));if(k<.002&&!idle)k=0}
  const quel=()=>S.ph===3?(S.part===2?4:3):S.ph||1;
  function cam(c,t){pas(t);const f=fixe(),g=T.gerbe[quel()];
    if(S.bossHp<hp)TF.coup(g[0],g[1],f);hp=S.bossHp;
    const r=!!S.roar;if(r&&!rg)TF.rage();rg=r;
    TF.cam(c,HXF+(g[0]-HXF)*T.cam.vers,HYF-T.cam.haut,f)}
  function bande(ov,t){if(k<=0||S.mode!=='play')return;const B=T.bande;
    for(const i of IDS){const w=Math.sin(t*B.f-SL[i].x*B.kx);addO(ov,i,{bow:k*(B.bow+B.onde*w),nod:k*B.nod*(.5+.5*Math.sin(t*B.f*.5-SL[i].x*B.kx+1))})}}
  function chef(P,t){if(k<=0)return P;const C=T.chef,I=D2.IDLE,w=Math.sin(t*C.f);
    const G=Object.assign({},I,{hip:[I.hip[0]+C.hip[0],I.hip[1]+C.hip[1]],lean:I.lean+C.lean,hd:I.hd+C.hd+C.tete*w,cape:C.cape*(.7+.3*w),sa:I.sa+C.sa,jaw:I.jaw+C.jaw});
    const j=P.jaw,Q=D2.lp(P,G,k);Q.jaw=j+C.jaw*k;return Q}
  function souche(S2,A,t){if(k<=0)return;const Z=T.souche,w=.5+.5*Math.sin(t*Z.f);S2.vein=Math.max(S2.vein||0,k*Z.vein*(.6+.4*w));
    for(const n of['L','R']){const a=A[n];if(!a)continue;const v=.5+.5*Math.sin(t*Z.f+(n==='L'?0:Math.PI));   /* un bras après l'autre */
      a.dig=Math.max(a.dig||0,k*Z.dig);a.open=(a.open||0)-k*Z.open*v;a.el=[a.el[0],a.el[1]-k*(Z.coude[0]+Z.coude[1]*v)]}}
  function cerf(o){if(k<=0)return o;const Z=T.cerf,w=Math.sin(o.t*Z.f),e=Math.max(0,w);
    return Object.assign({},o,{neck:(o.neck||0)+k*Z.neck,head:(o.head||0)+k*(Z.head-Z.toss*e*e),drop:(o.drop||0)+k*Z.drop,bx:(o.bx||0)+k*Z.bx,ear:Math.max(o.ear||0,k*Z.ear),jaw:Math.max(o.jaw||0,k*Z.jaw*e),vein:Math.max(o.vein||0,k*Z.vein)})}
  return{cam,bande,chef,souche,cerf,braises:c=>TF.braises(c),voir:n=>{const g=T.gerbe[quel()];if(n==='coup')TF.coup(g[0],g[1],fixe());else TF.rage()},k:()=>k};
})();
