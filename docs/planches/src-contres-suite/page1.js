/* Chapitre I, phase III : t = 0 au départ du contre ; chaque instant se redessine seul */
{const T0=60;try{LB.feats.unlock=LB.feats.award=LB.feats.won=LB.feats.lost=LB.feats.phase=()=>{}}catch(e){}LB.scene.touche=()=>false;LB.mem.enter('p3');
const cnv=document.createElement('canvas');cnv.width=W*dpr;cnv.height=H*dpr;const x1=cnv.getContext('2d');let cur=null;
const net=()=>{LB.menu.hide&&LB.menu.hide();menuEl.hidden=true;el.ov.hidden=true};
/* la rage jouée sans faute, puis le contre ; vie : 1 première vie, 2 seconde */
const pose1=(vie,u)=>{Q=null;R=rNew();RACCORD&&0;BEL3.build();setPhaseUI(3);combat3();net();for(const k of ['cs','foudre1','atk','last','k','rf','hp','ep'])COL3[k]=null;COL3.ko=0;R.bhp=u?1:5;if(vie===2){R.healed=true;R.wdAt=T0-40;R.hornAt=T0-20;COL3.foudre1=T0-60}
 rLaunch('roar',{ult:vie===2?'dernier':'rale'});const a=R.atk;R.boss.s='atk';for(const h of a.hits){h.done=true;h.ok=true}a.roared=true;a.t=a.end;R.time=T0-.02;R.boss.t=a.t;ctx=x1;renderR();R.atk=null;R.time=T0;R.cn={sort:null,k:'bolt',t:0,hit:false,lv:0};R.boss.s='cn';R.boss.t=0;R.pl.s='counter';R.pl.t=0;const M={R,cn:R.cn};renderR();return M};
const SC1={masse:{len:5,vie:1},cloche:{len:14.9,vie:2,u:1}};let M=null;
window.__CFP={n:1,scenes:Object.fromEntries(Object.entries(SC1).map(([k,s])=>[k,s.len])),toile:()=>cnv,pose(k,v,on){const o=ctx,s=SC1[k];CFK.on=on;CFK.k=k;ctx=x1;try{if(cur!==k){cur=k;M=pose1(s.vie,s.u);SC1[k].av=v}R=M.R;v+=1e-6;CFK.uu=v;const vis=v;CFK.deg=!on?0:k==='masse'?(v>=1?1:0):v>=CFK.cloche.IMP?2:1;CFK.bat=on&&k==='cloche'?()=>CFK.cloche.ang(vis):null;if(on&&k==='cloche')v=CFK.cloche.combat(v);R.bellAt=on&&k==='masse'||!on?(v>=.55?T0+.55:null):vis>=.56?T0+CFK.cloche.combat(.56):null;R.bellA=on&&k==='cloche'?.9:on?.7:.32;R.time=T0+v;R.sparks=[];R.steam=[];R.floats=[];R.shake=0;R.flash=0;COL3.foudre1=s.vie===2?T0-60:on&&v>=1?T0+1-CN3.enclume:null;
 if(s.u&&v>=1){R.mode='finale';R.healed=true;R.cn=null;R.pl.s='ready';R.fin={t:FIN.debut+v-1}}else{R.mode='play';R.cn=v<1.9?M.cn:null;M.cn.t=v;M.cn.hit=v>=1;R.boss.s=v<1.9?'cn':'hurt';R.boss.t=v<1.9?v:v-1.9;R.pl.s=v<1.9?'counter':'ready';R.recoil=Math.max(0,1-(v-1)*3)*(v>=1)}
 renderR()}finally{ctx=o}}}}
