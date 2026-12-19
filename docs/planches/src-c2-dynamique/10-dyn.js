/* C2 plus dynamique sans être plus dur (planche ; suit docs/decisions/2026-12-19-c1-dynamique.md). Dessin seul : aucune fenêtre, aucun instant de coup, aucun dégât ne change.
   Pauses habitées (DYN_T) : entre deux séries (ni série ni riposte en cours) chaque boss fait quelque chose de lui, et tout s'éteint en glissant (lisse, s) dès qu'une série part.
   voix (salle des miroirs) : elle glisse vers le Veilleur et descend (dx, dy px en « monte » s), griffes qui se ferment, tête penchée, lambeaux au vent ; ses éclats de miroir tournent plus vite (tour, rad/s).
   ancien (cale) : mécanisme, pas de souffle : il se remonte cran par cran (crans : instants en s depuis le début de la pause) : la tête tourne vers le Veilleur (tete, rad), le buste descend (bb, px),
     le cœur claque à chaque cran (coeur), les crans du repos s'amplifient (meca). Les pieds ne bougent pas.
   phare (récifs, forme I) : la tour se penche d'un seul bloc vers le Veilleur, cran par cran (penche, rad autour de son pied) ; aucune pièce ne bouge par rapport aux autres.
   sansfond (forme II) : une simple respiration : la méduse respire plus ample (r, part du rayon ; o, lueur ; T, période en s, celle de son repos). Elle ne se déplace pas.
   Temps forts : commun (LB.fx.temps, shared/js/23-fx-kit.js). cam : point visé (part du trajet Veilleur vers boss, hauteur au-dessus du sol). Le petit zoom de riposte propre au C2 (RIPOSTE_FX.punch) cède la place au commun.
   k : force d'ensemble (0 = comme avant). */
const DYN_T={k:1,lisse:.16,
  voix:{monte:.9,dx:-46,dy:14,serre:.9,tete:.32,vent:.6,bg:.4,bd:-.5,buste:.07,tour:2.2},
  ancien:{crans:[.22,.5,.8],tete:-.1,bb:4,meca:.8,coeur:.55},
  phare:{crans:[.25,.55,.85],penche:-.04},
  sansfond:{monte:.9,r:.05,o:.08,T:2.4},
  cam:{vers:.7,haut:130}};
const DYN=(()=>{
  const T=DYN_T,sm=x=>{x=clamp(x,0,1);return x*x*(3-2*x)},TF=LB.fx.temps();
  const fixe=()=>LB.motion.reduced();
  /* un cran = .14 s puis un court frisson quand il se verrouille (comme le repos de l'Ancien, meca) ; rend 0 à 1 */
  const cran=(t,L)=>{let v=0;for(const h of L){const u=t-h;if(u<=0)break;const r=u-.14;v+=r<0?(u/.14)*(u/.14):1+(r<.3?Math.sin(r*42)*.14*(1-r/.3):0)}return v/L.length};
  const claq=(t,L)=>{for(const h of L){const d=t-h-.14;if(d>=0&&d<.35)return 1-d/.35}return 0};
  let Sx=null,lt=0,k=0,t0=0,was=false,tour=0,hp=0,roar=null;
  /* une fois par image, au début du dessin */
  function pas(){
    const dt=clamp(rt-lt,0,.05);lt=rt;
    if(Sx!==S){Sx=S;k=0;was=false;hp=S.bossHp;roar=S.roarT;TF.reset()}
    const idle=S.mode==='play'&&!S.paused&&!S.pat&&!S.cnt&&!fixe()&&T.k>0;
    if(idle&&!was)t0=gt;was=idle;
    k+=((idle?T.k:0)-k)*(1-Math.exp(-dt/T.lisse));if(k<.002)k=0;
    tour+=dt*T.voix.tour*k;
    /* temps forts : le boss perd de la vie = coup ; début d'un cri de rage = rage */
    if(S.mode==='play'||S.mode==='ko'){if(S.bossHp<hp){const c=bossCore();TF.coup(c.x-20,c.y,fixe())}if(S.roarT!==roar&&S.roarT!=null&&gt-S.roarT<.5)TF.rage()}
    hp=S.bossHp;roar=S.roarT}
  const e=()=>Math.max(0,gt-t0);
  const voix=()=>k*sm(e()/T.voix.monte);
  const ancien=()=>{const A=T.ancien,c=k*cran(e(),A.crans);return{hr:A.tete*c,bb:A.bb*c,coeur:k>0?A.coeur*claq(e(),A.crans)*k:0}};
  const phare=()=>k*cran(e(),T.phare.crans);
  const sansfond=()=>k*sm(e()/T.sansfond.monte);
  const tfOn=()=>LB.fx.TEMPS.k>0&&!fixe();
  function cam(){if(S.cine||S.mode==='card')return;const c=bossCore(),d=ACT_DY[S.phase]||0;TF.cam(ctx,HX+(c.x-HX)*T.cam.vers,GY-T.cam.haut+d,fixe())}
  return{pas,k:()=>k,voix,ancien,phare,sansfond,tour:()=>tour,tfOn,cam,braises:()=>TF.braises(ctx)};
})();
