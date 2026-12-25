/* Chapitre I, phase I : le vrai combat rejoué jusqu'à l'instant demandé, puis le contre */
{const {S}=SP;
const calme=()=>{for(let i=0;i<60;i++){SP.avance(1/60);if(Q||R)(R||Q).boss.wait=99;else G.boss.wait=99;if(i%8===0)SP.image()}};
/* rage du pont : il vient de finir sa fureur, sans faute */
const pr=()=>{SP.p1();G.bhp=5;calme();startFury(5);for(let i=0;i<70;i++){SP.avance(1/60);if(i%6===0)SP.image()}G.boss.t=0;G.fy.i=G.fy.seq.length;G.fy.miss=0;endFury()};
S.pr={len:4,ret:1,ph:1,init:pr};
/* rage 2 du pont (Difficile) : la brèche, la mâchoire, l'épaulière et la genouillère sont déjà parties */
const pr2=()=>{const D=DIFF;try{DIFF=DIFFS.hard;SP.p1();G.bhp=5;G.bl||(G.bl={});G.bl.g=-9;MARQUES.rage(G,5,MARQUES_T.pont);calme();startFury(6);for(let i=0;i<70;i++){SP.avance(1/60);if(i%6===0)SP.image()}G.boss.t=0;G.fy.i=G.fy.seq.length;G.fy.miss=0;endFury()}finally{DIFF=D}};
S.po2={len:4.8,ret:1,ph:1,init:pr2};
S.pu={len:CD.geant.len,ph:1,scene:t=>{if(!Q&&!R&&G&&G._pu)0;else{SP.p1();calme();G._pu=1}if(!CD.on)G.time=t;const b=G.bl||(G.bl={});b.g=-9;if(CD.on)b.s=-9;else if(t<FP.coup){delete b.s;delete b._s}else b.s=FP.coup;PONT.render(ctx,CD.on?CD.geant.temps(t):t)}};
/* rage de la Fonderie : le combat jusqu'au départ du contre qui la termine */
S.fo={len:5.6,ph:2,init:()=>{SP.p2();calme();Q.bhp=5;Q.enraged=true;Q.rn=1;Q.rend=0;MARQUES.rage(Q,5,MARQUES_T.fond);for(let i=0;i<40;i++){Q.boss.wait=99;SP.avance(1/60);if(i%8===0)SP.image()}qCounter('stab','claws')}};
/* rage 2 (Difficile) : la cuve est vide, elle pend à un seul câble ; sa corne et le four sont déjà cassés */
S.fo2={len:5.6,ph:2,init:()=>{SP.p2();const D=DIFF;try{DIFF=DIFFS.hard;calme();QR.cr=1;Q.bhp=3;Q.enraged=true;Q.rn=2;Q.rage2=true;Q.rend=1;Q.bl.b=-9;MARQUES.rage(Q,3,MARQUES_T.fond);for(let i=0;i<40;i++){Q.boss.wait=99;SP.avance(1/60);if(i%8===0)SP.image()}qCounter('stab','claws')}finally{DIFF=D}}};
/* fin de la Fonderie : la scène du jeu, telle quelle, avec les plaies gardées du pont. En Difficile, les cuirs sont déjà arrachés ; en Normal, c'est le rayon qui les arrache */
S.fu={len:10.4,ph:2,scene:t=>{if(!Q||!Q._fu){SP.p2();calme();Q._fu=1;Q.bhp=0;Q.boss.s='idle';Q.mode='lake';MARQUES.rage(Q,5,MARQUES_T.fond)}Q.bl={b:-9};if(window.__DV||t>=FF.coup)Q.bl.t=-9;Q.lt=t;QR.q=Q;QR.kind='';QR.rg=0;QR.cnO=null;QR.cr=CD.on?window.__DV?2:1:0;/* le creuset et le four gardent l'état laissé par les rages */const bk=FDN.back;FDN.back=(...a)=>{bk(...a);if(CD.on)CD.fonte.decor(ctx,99)};try{FONDE.render(ctx,t,0)}finally{FDN.back=bk}}};
const cnv=document.createElement('canvas');cnv.width=W*dpr;cnv.height=H*dpr;const x1=cnv.getContext('2d');let cur='',vu=0;
window.__CFP={n:6,scenes:Object.fromEntries(Object.entries(S).map(([k,s])=>[k,s.len])),toile:()=>cnv,pose(k,v,on){const o=ctx,s=S[k],n=k+on;ctx=x1;const h=window.__t;try{if(window.__NEUF||cur!==n){cur=n;SP.oublie();R=Q=null}x1.setTransform(dpr,0,0,dpr,0,0);x1.globalAlpha=1;CD.on=!!on;CD.k=k;CD.u=v+1e-6;if(s.scene)s.scene(v);else SP.rejoue(n,(s.ret&&CD.on?CD.R().combat(v):v)+1e-6,s.init,{garde:()=>{(R||Q||G).php=4;if(!Q&&!R)G.boss.wait=99;else(R||Q).boss.wait=99},suit:t=>{CD.u=s.ret&&CD.on?CD.R().scene(t):t;if(CD.on){G.sparks=[];G.floats=[];G.rings=[];G.flash=0;G.shake=0;if(Q){Q.sparks=[];Q.floats=[];Q.rings=[];Q.exps=[];Q.fbs=[];Q.flash=0;Q.shake=0;Q.hitstop=0}}}})}finally{ctx=o;if(window.__t===h)window.__t+=Math.max(0,v-vu)*1000;vu=v}}}}
