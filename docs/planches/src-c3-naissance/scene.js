/* le vrai jeu, rejoué à partir du dernier contre de la souche : v = secondes depuis le départ du contre (la foudre touche à 0,9) */
const T0=60,AV=8.4;try{LB.feats.unlock=LB.feats.award=LB.feats.won=LB.feats.lost=LB.feats.phase=()=>{}}catch(e){}LB.scene.touche=()=>false;
let NEUF=true;{gt=T0;enterPhase(3,{first:true});LB.menu.hide();LB.card.hide();LB.mem.enter('p3')}
const at=(c,v)=>{const m=ctxMain.canvas;if(m.width!==c.canvas.width){m.width=c.canvas.width;m.height=c.canvas.height}
  const t0=T0+AV,ser={rage:9,fin:true,cn:'rage'};S.th=[{ser,sp:'ults',st:T0,ti:T0+4.5,k:'p3',g:'rel',res:'ok',okT:T0+4.55}];S.ser=null;S.roar=null;S.part=1;S.wd={crown:1,armR:1};S.sps=[{nm:'ults',st:T0,ser}];S.cfx={t0,kind:'tir',ser,len:3.2};S.cnt={t0,cn:'ult',ser,dmg:0,hit:true,hitAt:.9,dur:3.2,stop:0};S.last=ser;S.bossHp=0;S.mode='trans';S.transT=t0;S.shake=0;S.hurtT=-99;S.fb=null;
  if(D3.NAI)D3.NAI.on=NEUF;gt=t0+v;drawScene(c,gt)};
