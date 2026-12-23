const STEP="rt+=D;gt+=D;S.threats=[];ctx=ctxMain;SC=SCm;draw()";
const M="hideMenu();S=fresh('normal');S.cineDone={};enterPhase(3,{first:true});S.cine=null;S.form=2;S.bossHp=S.bossMax;resetPhaseState();S.cine=null;S.mode='play'",PRES='[LX-215,70,440]';
/* le choc est le vrai contre de rage : la foudre court, puis touche à R_CNT.rage.hitAt */
const F=n=>`S.cnt={t:gt,dmg:0,dur:R_CNT.rage.dur,hitAt:R_CNT.rage.hitAt,k:3,spell:'${n>1?'bell':'rain'}',side:0,ri:0,rage:${n},big:1,hit:true};S.wounds=${n};S.woundTs[${n-1}]=gt+R_CNT.rage.hitAt;S.bossFlash=gt+R_CNT.rage.hitAt`,Z=";S.cnt=null;S.bossFlash=-99";
const L=[["Intacte",M,"S.wounds=0;S.woundTs=[]"+Z,"","La Sans-Fond entière, à découvert."],
["Rage 1",M,"S.wounds=0;S.woundTs=[]"+Z,F(1),"Le manteau est arraché depuis l'ourlet : on voit ses lamelles et l'abysse dessous. Deux bras sont tranchés, trois crocs cassés, un œil est gonflé. Elle penche, et la lumière volée s'échappe par la plaie."],
["Rage 2 ou ultime",M,"S.wounds=1;S.woundTs=[gt-99]"+Z,F(2),"Le haut du dôme a cédé et emporte un œil, un autre reste fermé. Quatre bras sont tranchés, l'ourlet pend en lanières. Elle s'affaisse sur la tour, respire par à-coups et peine à porter ses pièces."]];
