/* ---------- particles ---------- */
/* ceiling on live particles: far above any fight (about 400 at the most: two big bursts plus dust), it only guards against a pile-up.
   The random draws are made before the check, so the sequence is unchanged. */
const PARTS_MAX=1500;
function addPart(o){if(S.parts.length<PARTS_MAX)S.parts.push(o)}
function burst(x,y,n,col,spd,life,g){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=(.3+Math.random())*spd;addPart({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(g?spd*.4:0),g:g||0,t0:gt,life:life*(.6+Math.random()*.6),c:col,r:1.5+Math.random()*2.2})}}
/* one particle: a sliver stretched along its speed (t: its age, k: share of life left) */
function drawPart(c,p,t,k){const vx=p.vx*30,vy=p.vy*30+p.g*t*600,m=Math.hypot(vx,vy)||1,x=p.x+p.vx*t*30,y=p.y+p.vy*t*30+p.g*t*t*300,z=p.r*(.45+.55*k),l=z*(1+Math.min(2.4,m*.012)),ux=vx/m,uy=vy/m,w=z*.62;c.beginPath();c.moveTo(x+ux*l,y+uy*l);c.lineTo(x-uy*w,y+ux*w);c.lineTo(x-ux*l*1.5,y-uy*l*1.5);c.lineTo(x+uy*w,y-ux*w);c.closePath();c.fill()}
/* no floating text on screen (no onomatopoeia, no announcement word), as in the Chapter I: feedback is sound, particles and shake only */

/* ---------- patterns ---------- */
function sched(list){const pat={ths:list,ok:true,perf:0,nReal:list.filter(t=>t.real!==false&&!t.hold).length};list.forEach(th=>{if(th.real===undefined)th.real=true;th.pat=pat;S.threats.push(th)});S.pat=pat;return pat}

/* C2 plus dynamique sans être plus dur (décision docs/decisions/2026-12-19-c2-dynamique.md, planche docs/planches/c2-dynamique.html ; suit le C1). Dessin seul : aucune fenêtre, aucun instant de coup, aucun dégât ne change.
   Pauses habitées (DYN_T) : entre deux séries (ni série ni riposte en cours) chaque boss fait quelque chose de lui, et tout s'éteint en glissant (lisse, s) dès qu'une série part.
   voix (salle des miroirs) : elle glisse vers le Veilleur et descend (dx, dy px en « monte » s), griffes qui se ferment, tête penchée, lambeaux au vent ; ses éclats de miroir tournent plus vite (tour, rad/s).
   ancien (cale) : mécanisme, pas de souffle : il se remonte cran par cran (crans : instants en s depuis le début de la pause) : la tête tourne vers le Veilleur (tete, rad), le buste descend (bb, px),
     le cœur claque à chaque cran (coeur), les crans du repos s'amplifient (meca). Les pieds ne bougent pas.
   phare (récifs, forme I) : la tour ne bouge pas ; seuls les tentacules qui l'enserrent ondulent un peu plus (ondule px, pulsation f, atteint en « monte » s).
   sansfond (forme II) : une simple respiration : la méduse respire plus ample (r, part du rayon ; o, lueur ; T, période en s, celle de son repos). Elle ne se déplace pas.
   Temps forts : commun (LB.fx.temps, shared/js/23-fx-kit.js). cam : point visé (part du trajet Veilleur vers boss, hauteur au-dessus du sol). Le petit zoom de riposte propre au C2 (RIPOSTE_FX.punch) cède la place au commun.
   k : force d'ensemble (0 = comme avant).
   Creux des sorts (creux ; décision docs/decisions/2026-12-19-temps-morts-sorts.md, planche docs/planches/temps-morts-c2.html) : quand le boss n'a aucun geste à faire pendant que son sort court,
   son repos habité se prolonge à la force donnée et s'éteint dès qu'un geste reprend. ancien : pendant la vague et la poutre, et harpon planté (hale s après l'impact) ; phare : pics du récif et vague en route.
   sorts : sorts simples concernés (jamais une rage ni le dernier assaut). Voix et Sans-Fond : aucun creux. */
const DYN_T={k:1,lisse:.16,
  creux:{k:1,ancien:1.6,hale:.2,phare:1.5,sorts:['harpoon','wave','sweep','spike','kwave','bolt','chunk','whip','beam']},teinte:[110,[190,235],205],   /* gerbe du contre : écume (planche gerbe-teinte, 19 déc.) */

  voix:{monte:.9,dx:-46,dy:14,serre:.9,tete:.32,vent:.6,bg:.4,bd:-.5,buste:.07,tour:2.2},
  ancien:{crans:[.22,.5,.8],tete:-.1,bb:4,meca:.8,coeur:.55},
  phare:{monte:.7,ondule:6,f:3.4},
  sansfond:{monte:.9,r:.05,o:.08,T:2.4},
  cam:{vers:.7,haut:130}};
const DYN=(()=>{
  const T=DYN_T,sm=x=>{x=clamp(x,0,1);return x*x*(3-2*x)},TF=LB.fx.temps(T.teinte);
  const fixe=()=>LB.motion.reduced();
  /* un cran = .14 s puis un court frisson quand il se verrouille (comme le repos de l'Ancien, meca) ; rend 0 à 1 */
  const cran=(t,L)=>{let v=0;for(const h of L){const u=t-h;if(u<=0)break;const r=u-.14;v+=r<0?(u/.14)*(u/.14):1+(r<.3?Math.sin(r*42)*.14*(1-r/.3):0)}return v/L.length};
  const claq=(t,L)=>{for(const h of L){const d=t-h-.14;if(d>=0&&d<.35)return 1-d/.35}return 0};
  let Sx=null,lt=0,k=0,t0=0,was=false,tour=0,hp=0,roar=null;
  /* creux d'un sort : le boss n'a aucun geste à faire pendant que son sort court. Ancien : son dessin le dit (S.dynCreux, 34-p2-boss.js) ; Phare : un pic ou une vague est en route */
  const creux=()=>{const Z=T.creux,p=S.pat;if(!(Z.k>0)||!p||!p.ok||p.ths.rage||Z.sorts.indexOf(p.ths.spell)<0)return 0;
    if(S.phase===1)return gt-(S.dynCreux==null?-9:S.dynCreux)<.1?Z.ancien:0;
    if(S.phase===3&&S.form!==2)return S.threats.some(th=>!th.done&&(th.k==='spike'||th.k==='kwave')&&!th.tide&&gt>=th.t0)?Z.phare:0;
    return 0};
  /* une fois par image, au début du dessin */
  function pas(){
    const dt=clamp(rt-lt,0,.05);lt=rt;
    if(Sx!==S){Sx=S;k=0;was=false;hp=S.bossHp;roar=S.roarT;TF.reset()}
    const cz=S.mode==='play'&&S.pat?creux():0,idle=S.mode==='play'&&!S.paused&&(!S.pat||cz>0)&&!S.cnt&&!fixe()&&T.k>0;
    if(idle&&!was)t0=gt;was=idle;
    k+=((idle?T.k*(S.pat?T.creux.k*cz:1):0)-k)*(1-Math.exp(-dt/T.lisse));if(k<.002)k=0;
    tour+=dt*T.voix.tour*k;
    /* temps forts : le boss perd de la vie = coup ; début d'un cri de rage = rage */
    if(S.mode==='play'||S.mode==='ko'){if(S.bossHp<hp){const c=bossCore();TF.coup(c.x-20,c.y,fixe())}if(S.roarT!==roar&&S.roarT!=null&&gt-S.roarT<.5)TF.rage()}
    hp=S.bossHp;roar=S.roarT}
  const e=()=>Math.max(0,gt-t0);
  const voix=()=>k*sm(e()/T.voix.monte);
  const ancien=()=>{const A=T.ancien,c=k*cran(e(),A.crans);return{hr:A.tete*c,bb:A.bb*c,coeur:k>0?A.coeur*claq(e(),A.crans)*k:0}};
  const phare=()=>k*sm(e()/T.phare.monte);
  const sansfond=()=>k*sm(e()/T.sansfond.monte);
  const tfOn=()=>LB.fx.TEMPS.k>0&&!fixe();
  function cam(){if(S.cine||S.mode==='card')return;const c=bossCore(),d=ACT_DY[S.phase]||0;TF.cam(ctx,HX+(c.x-HX)*T.cam.vers,GY-T.cam.haut+d,fixe())}
  return{pas,k:()=>k,voix,ancien,phare,sansfond,tour:()=>tour,tfOn,cam,braises:()=>TF.braises(ctx)};
})();
