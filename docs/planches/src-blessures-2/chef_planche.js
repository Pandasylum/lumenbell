const STEP="gt+=D;S.th=[];S.ser=null;drawScene(ctxMain,gt)";
const M="hideMenu();S=fresh('normal',1);S.cineDone={};enterPhase(2,{first:true});S.mode='play';S.brk={}",PRES='[500,18,440]';
/* le choc est la vraie foudre du contre de rage : elle court, puis touche à P2.big.hit */
const F=n=>`S.brk.r${n}=gt;S.cfx={t0:gt,kind:'rage',ser:{rage:${n},th:[]},len:P2.fx.len.rage};S.cnt={t0:gt,cn:'rage',ser:{rage:${n}},dmg:0,hit:true,hitAt:9,dur:3}`,Z=";S.cfx=null;S.cnt=null";
const L=[["Intact",M,"S.brk={}"+Z,"","Le Chef aux Ramures entier, hissé sur sa masse."],
["Rage 1",M,"S.brk={}"+Z,F(1),"La branche lui brise la ramure et lui arrache le dos du manteau : dessous, l'épaule n'est que racines. Le masque se fend, un bout de joue tombe, le bras perd son écorce. Il se voûte sur son bâton."],
["Rage 2 ou ultime",M,"S.brk={r1:gt-99}"+Z,F(2),"Les deux ramures ont cédé et la moitié du masque est tombée : un visage de racines regarde dessous. Le dos est ouvert jusqu'aux côtes de bois, la nuit passe au travers et la sève luit au fond. Les bras sont à nu."]];
