/* Chapitre II : le jeu rejoué à graine fixe jusqu'à l'instant voulu ; t = 0 au départ du contre. Revenir en arrière repart du début */
{const N=1/60,cnv=document.createElement('canvas');cnv.width=1280;cnv.height=720;const x2=cnv.getContext('2d');let hs=1,cur=null,mode=null,tc=0;const vrai=Math.random,graine=()=>{hs=(hs*16807)%2147483647;return hs/2147483647};
try{LB.feats.unlock=LB.feats.award=LB.feats.won=LB.feats.lost=LB.feats.phase=()=>{}}catch(e){}MUSIC.fx=()=>{};
const combat=(ph,form,o)=>{S=fresh('normal');S.phase=ph;S.form=form;S.bossMax=10;S.bossHp=o.hp||6;resetPhaseState();S.mode='play';S.cine=null;S.cineDone=new Proxy({},{get:()=>1,set:()=>true});S.hp=S.hpMax=99;S.nextAt=1e9;S.learn={th:null,suite:null,first:true};S.parts=[];S.flashT=-9;S.koFrom=null;S.t0=gt-20;S.rageN=o.rage||0;S.angerShown=true;S.ble=o.ble||[]};
const cnt=(k,rage,spell)=>()=>{const c=R_CNT.rage;S.cnt={t:gt,dmg:1,dur:c.dur,hitAt:c.hitAt,k,spell,rage,big:1};};
const SC2={ar1:{len:3.4,ph:1,f:1,o:{rage:1},go:cnt(1,1,'lame')},ar2:{len:3.4,ph:1,f:1,o:{rage:2,hp:3},go:cnt(1,2,'dwave')},vr1:{len:3.4,ph:2,f:1,o:{rage:1},go:cnt(2,1,'cri')},vr2:{len:3.4,ph:2,f:1,o:{rage:2,hp:3},go:cnt(2,2,'echo')},
 pr1:{len:3.4,ph:3,f:1,o:{rage:1},go:cnt(3,1,'night')},pr2:{len:3.4,ph:3,f:1,o:{rage:2,hp:3},go:cnt(3,2,'morse')},pf:{len:3.4,ph:3,f:1,o:{hp:3},go:()=>{const c=R_CNT.rage;S.cnt={t:gt,dmg:1,dur:c.dur,hitAt:c.hitAt,k:3,spell:'dazzle',rage:0,big:1}}},
 fr1:{len:3.4,ph:3,f:2,o:{rage:1},go:cnt(3,1,'gulf')},fr2:{len:3.4,ph:3,f:2,o:{rage:2,hp:3},go:cnt(3,2,'wheel')},
 fm:{len:13.8,ph:3,f:2,o:{hp:0},cine:1}};
const neuf=k=>{const s=SC2[k];cur=k;hs=4242;Math.random=graine;gt=rt=1000;tc=0;hideMenu();combat(s.ph,s.f,s.o);if(s.cine){resetCine(S);S.woundTs=[];S.bossHp=0;S.cine={k:'out',t0:gt};S.mode='cine'}else{for(let i=0;i<30;i++)pas(0,1);S.nextAt=1e9;s.go()}Math.random=vrai};
const pas=(d,h)=>{Math.random=graine;const c0=ctx,s0=SC;try{rt+=N;gt+=N;if(!h)tc+=N;update(N);if(!SC2[cur].cine)gameUpdate(N);if(d){ctx=x2;SC=1280/W;draw()}}finally{Math.random=vrai;ctx=c0;SC=s0}};
window.__CFP={n:2,scenes:Object.fromEntries(Object.entries(SC2).map(([k,s])=>[k,s.len])),toile:()=>cnv,pose(k,v,on){CFK.on=on;CFK.k=k;CFK.u=v;$('menu').hidden=true;const n0=Math.round(v/N);if(cur!==k||mode!==on||n0<Math.round(tc/N)){mode=on;neuf(k)}const n=n0-Math.round(tc/N);for(let i=0;i<n-1;i++)pas(n-i<4);S.hp=99;CFK.u=v;pas(1)}}}
window.__ev=x=>eval(x);
