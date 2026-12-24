/* Chapitre II, phase III : la mort de la Sans-Fond, telle que le jeu l'enchaîne après le Glas */
{const T0=60;try{LB.feats.unlock=LB.feats.award=LB.feats.won=LB.feats.lost=LB.feats.phase=()=>{}}catch(e){}LB.scene.joue=()=>true;LB.scene.touche=()=>false;
const cnv=document.createElement('canvas');cnv.width=1280;cnv.height=720;const x2=cnv.getContext('2d');let cur=null;
window.__CFP={n:2,scenes:{glas:13.8},toile:()=>cnv,pose(k,v,on){CFK.on=on;CFK.k=k;const c0=ctx,s0=SC;if(cur!==k){cur=k;hideMenu();S=fresh('normal');S.phase=3;S.form=2;S.bossHp=0;resetPhaseState();S.woundTs=[];resetCine(S);S.cine={k:'out',t0:T0};S.mode='cine'}$('menu').hidden=true;gt=T0+v+1e-6;rt=20+v;S.shake=0;S.parts=[];S.flashT=-9;ctx=x2;SC=1280/W;try{draw()}finally{ctx=c0;SC=s0}}}}
window.__ev=x=>eval(x);
