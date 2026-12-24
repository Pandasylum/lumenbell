/* Chapitre III : quatre contres, chacun à horloge libre. t = 0 au départ du contre ; chaque instant se redessine seul */
{const T0=60;try{LB.feats.unlock=LB.feats.award=LB.feats.won=LB.feats.lost=LB.feats.phase=()=>{}}catch(e){}LB.scene.touche=()=>false;applyLang();
const net=()=>{S.shake=0;S.hurtT=-99;S.fb=null;S.parts=[];LB.menu.hide();LB.card.hide()};
/* la série du jeu, jouée sans faute ; t = 0 après son dernier coup */
const joue=(nm,o)=>{gt=T0;let g=9;const R=Math.random;Math.random=()=>(g=g*16807%2147483647)/2147483647;S.th=[];S.g0=T0;const ser=plan([nm],T0,o);Math.random=R;for(const th of ser.th){th.res='ok';th.okT=th.ti;if(th.g==='rel'||th.g==='pass'){th.rt=th.ti;th.ch=th.hs!=null?th.hs+.2:th.ti-.4}}ser.ns=ser.np=0;return ser};
const fin=ser=>Math.max(...ser.th.map(x=>x.ti));
const SC3={
 egares:{len:3.2,pose(){enterPhase(1,{first:true});endIntro();beginPlay();S.arr=S.arr.map(()=>-60);S.rageN=1;const ser=joue('sentier',{rage:1});gt=fin(ser)+.1;S.ser=null;S.last=ser;const R=P1.riposte;S.ble=[gt+R.hitRage];S.cnt={t0:gt,cn:'r1',ser,dmg:1,hit:false,hitAt:R.hitRage,dur:R.durRage};S.cfx={t0:gt,kind:'r1',ser,len:P1.fx.len.r1};S.rgE=1;S.bossHp=4;LB.mem.enter('p1');return gt}},
 chef:{len:11.4,pose(){enterPhase(2,{first:true});endIntro();beginPlay();S.brk={r1:-50};S.bossHp=0;gt=T0;const nb=T0-13,ser={rage:9,fin:true,b0:nb,th:[],ns:0,np:0,cn:'ult'};ser.th=[{ser,k:'fouet',ti:T0-2,res:'ok',okT:T0-2}];S.last=ser;S.mode='ko';S.koT=gt;S.ser=null;S.cfx={t0:gt,kind:'ult',ser,len:3.4};S.cnt={t0:gt,cn:'ult',ser,hit:true,hitAt:1.25,dur:3.2,dmg:0,stop:0};LB.mem.enter('p2');return gt}},
 souche:{len:9.4,pose(){enterPhase(3,{first:true});endIntro();beginPlay();S.part=1;S.wd={crown:1,armR:1};const ser=joue('ults',{fin:true,rage:9});gt=fin(ser)+.2;S.ser=null;S.roar=null;S.cfx={t0:gt,kind:'rage',ser,len:3.2};S.cnt={t0:gt,cn:'ult',ser,dmg:0,hit:true,hitAt:.9,dur:3.2,stop:0};S.last=ser;S.bossHp=0;S.mode='trans';S.transT=gt;LB.mem.enter('p3');return gt}},
 cerf:{len:13.2,pose(){enterPhase(3,{first:true});endIntro();beginPlay();startPart2();S.wd={crown:1,armR:1,open:1,ant:1};const ser=joue('ultc',{fin:true,rage:9});gt=fin(ser)+.2;S.ser=null;S.roar=null;S.p2T=T0-60;S.cfx={t0:gt,kind:'rage',ser,len:3.2};S.cnt={t0:gt,cn:'ult',ser,dmg:0,hit:true,hitAt:.9,dur:3.2,stop:0};S.last=ser;S.bossHp=0;S.mode='ko';S.koT=gt;LB.mem.enter('p3');return gt}}};
const cnv=document.createElement('canvas');cnv.width=1280;cnv.height=720;const x3=cnv.getContext('2d');let cur=null,d0=0;
/* état du décor après le coup, instant du coup */
const DEG3={chef:[1,1.25],souche:[2,.95],cerf:[3,.9]};
window.__CFP={n:3,scenes:Object.fromEntries(Object.entries(SC3).map(([k,s])=>[k,s.len])),toile:()=>cnv,pose(k,v,on){if(cur!==k){cur=k;d0=SC3[k].pose();net();SC3[k].bl=S.ble&&S.ble.slice()}CFK.on=on;CFK.k=k;{const D=DEG3[k];CFK.deg=!on||!D?0:v>=D[1]?D[0]:D[0]-1;CFK.da=D?v-D[1]:0}S.shake=on?CFK.sec(k,v):0;CFK.cc=on&&k==='cerf'?CFK.cerf.cam(v):null;CFK.zz=on?CFK.cc?CFK.cc[0]:CFK.z(k,v):1;CFK.vu=[1,480,270];gt=d0+v+1e-6;if(S.cnt)S.cnt.hit=v>=S.cnt.hitAt;S.rgE=k==='egares'?Math.max(0,1-Math.max(0,v-1.25)*2):S.rgE;drawScene(x3,gt);if(on&&k==='cerf')CFK.cerf.apres(x3,v,CFK.vu)}}}
window.__ev=x=>eval(x);
