/* Planche : un vrai bout de combat rejoué à l'identique (graine fixe, Veilleur qui pare juste). Avant et Après reçoivent exactement les mêmes menaces.
   CB.C = {len, phase, form, series:[{at, sp, rage, seed}]} */
const CB=(()=>{let tc=-1,q=null,tenu=0,lache=0,hs=1;const N=1/60,al=Math.random;const graine=n=>()=>{hs=(hs*16807+n*0)%2147483647;return hs/2147483647};
  const neuf=()=>{Math.random=graine(1);hs=4242;S=fresh('normal');const C=X.C;S.phase=C.phase;S.form=C.form||1;resetPhaseState();S.mode='play';S.cine=null;S.cineDone={};S.nextAt=1e9;gt=rt=1000;S.t0=gt-20;S.hp=S.hpMax=999;tc=0;q=0;tenu=lache=0;S.flashT=-9;S.parts=[];MG.neuf&&MG.neuf()};
  const lance=o=>{hs=o.seed||77;if(o.fin)S.finalDone=true;const F=C=>S.phase===1?P1:S.phase===2?P2:S.form===2?P3b:P3;let T;for(let i=0;i<400;i++){S.rust=null;S.lames=[];T=F()(o.rage?1:o.stage||0,1,gt+.3,o.sp==='final',o.rage||0);if(o.suite){if([...new Set(T.map(h=>h.k))].join()===o.suite)break}else if(o.sp==='final'||T.spell===o.sp)break}const p=sched(T);p.spell=T.spell;p.rage=o.rage||0;S.nextAt=1e9;if(o.apres)o.apres(T)};
  const pas=d=>{const C=X.C;while(q<C.series.length&&tc>=C.series[q].at)lance(C.series[q++]);
    let tap=0,hold=0;const aim=(.333*S.d.m-.05)/2;for(const th of S.threats){if(th.done)continue;if(th.hold){if(gt>=th.ta-.14&&gt<=th.tb+.04)hold=1;continue}if(th.ti==null||th.real===false)continue;if(!th._pr&&gt>=th.ti-aim){th._pr=1;tap=1}}
    if(lache){up();tenu=lache=0}if(tap){if(tenu)up();down();tenu=1;lache=!hold}else if(hold&&!tenu){down();tenu=1}else if(!hold&&tenu){up();tenu=0}
    rt+=N;gt+=N;tc+=N;S.hp=S.hpMax=999;S.nextAt=1e9;if(S.mode!=='play')S.mode='play';update(N);gameUpdate(N);if(d){ctx=ctxMain;SC=SCm;draw()}};
  const va=t=>{if(tc<0||t<tc-.001)neuf();const n=Math.round((t-tc)/N);if(n<=0&&tc>0){ctx=ctxMain;SC=SCm;draw();return}
    /* la matière (robe, ressorts, tentacules) se calcule au dessin : les 40 derniers pas sont dessinés */
    for(let i=0;i<n;i++)pas(i===n-1||n-i<40&&(n-i)%2===1)};
  /* les menaces, telles que le jeu les pose : pour la barre des temps et pour prouver qu'elles sont les mêmes */
  const menaces=()=>{neuf();const L=[],V=new Set();while(tc<X.C.len){pas(false);for(const h of S.threats)if(!V.has(h)){V.add(h);L.push({k:h.k,t0:h.t0-1000,tl:(h.tl??h.t0)-1000,ti:(h.ti??h.ta)-1000,tb:h.tb&&h.tb-1000,real:h.real,src:h.src,ref:h})}}tc=-1;return L};
  const X={C:null,neuf,va,menaces,pas};return X})();
