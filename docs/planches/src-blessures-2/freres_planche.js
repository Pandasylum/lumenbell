/* la foudre du contre de rage part de la lanterne du Veilleur, touche à 0,5 s et court d'un Frère au suivant */
const STEP="gt+=D;S.f.q=[];S.f.cur=null;S.hp=4;if(S.f.choc&&gt>=S.f.choc){S.f.choc=0;S.f.sec.push([gt,7]);TF.coup(VX+230,VY-60,LB.motion.reduced())}mondeP1(D);peint(cx,gt)";
const M="entre(1);reessaie();S.pl.s='ready';LB.menu.hide();S.f.lecon=null;S.f.murs=[];for(let i=0;i<300;i++)P1D.prepare(true)",PRES='[395,190,390]';
const E0=(n,x)=>`S.f.ent=null;S.f.gaps=[];S.f.murs=[];S.f.file=[];S.f.sec=[];S.f.choc=0;S.f.br=${x||'[420,570,720]'}.map((x,i)=>{const b=frere(S.f.cam+x);b.i=b.v=i;b.bl=${n};b.tB=gt-9;b.uB=b.u+(${n}&&${n}<3?150:0);b.jet=0;return b});S.f.m=[{t0:gt-9,d:1,b:0}];S.f.etat='planche'`;
/* ils entrent en marchant et prennent leur place */
const MA=';S.f.br.forEach(b=>{b.uT=b.u;b.u+=230})';
const F=n=>`S.f.choc=gt+.5;S.f.br.forEach((b,i)=>{b.bl=${n};b.tc=b.tB=gt+.5+i*.12;b.uB=b.u;b.jet=1})`;
const L=[["Intacts",M,E0(0),"","Trois Frères entiers, pris dans leur robe de gel."],
["Rage 1",M,E0(0),F(1),"La foudre passe de l'un à l'autre. Un cristal sur deux casse dans leur dos, le bord de la pèlerine se déchire, la neige tombe. Le corps reste entier. Ils tombent à genoux comme dans le jeu."],
["Ceux qui suivent",M,E0(1)+MA,"","Proposé : la foudre a couru sur toute la terrasse. Les Frères qui arrivent après la rage portent déjà ces marques légères."],
["Rage 2",M,E0(1),F(2),"Les derniers cristaux cassent et la déchirure monte un peu. La capuche, les bras et la robe restent entiers."],
["Le dernier Frère",M,E0(2,'[520]')+MA,"","Le dernier arrive avec l'état de la rage 2. En Facile et en Normal, sans rage 2, il arrive avec celui de la rage 1 et prend celui-ci au contre de l'ultime."]];
