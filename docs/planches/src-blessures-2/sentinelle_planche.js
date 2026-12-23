const STEP="gt+=D;S.g.act=[];if(scene()&&heureP2(scene())>3.2)S.g.sc=[];peint(cx,gt)";
const M="entre(2);reessaie();for(let i=0;i<400&&!S.g.pret;i++)mondeP2(.01);LB.menu.hide();S.g.sc=[]",PRES='[455,55,390]';
/* le choc est la vraie foudre du contre de rage, qui touche à 1,5 s */
const F=n=>`S.g.sc=[];ouvre('rage1',[],{fc:'foudre'});scene().c={k:'foudre',t:0};scene().th=1.5;S.g.bl=${n};S.g.${n>1?'tB':'tS'}=gt+1.5`;
const L=[["Intact",M,"S.g.sc=[];S.g.bl=0;S.g.tS=1e9;S.g.tB=1e9","","La Sentinelle entière, soudée au sol par le gel."],
["Rage 1",M,"S.g.sc=[];S.g.bl=0;S.g.tS=1e9;S.g.tB=1e9",F(1),"Le haut du heaume s'arrache : il n'y a personne dedans, seulement du gel. Le col et la tassette sautent, la maille pend. Elle s'affaisse sur son épée."],
["Rage 2 ou ultime",M,"S.g.sc=[];S.g.bl=1;S.g.tS=gt-9;S.g.tB=1e9",F(2),"Le heaume n'a plus de visage. L'épaule est nue, la poitrine, le bras et la jambe s'ouvrent sur du noir où la glace a poussé. Elle ne tient plus debout que par son épée."]];
