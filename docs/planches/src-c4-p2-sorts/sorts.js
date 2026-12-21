/* ===== Planche C4 · P2 · la Sentinelle : sorts, contres, rages, ultime, éclat renvoyé (planche seule, rien n'est codé en jeu) =====
   Décision : docs/decisions/2026-12-21-c4-p2-sorts.md. Salle, Sentinelle, rosace : ../src-c4-p2 (planche validée), réutilisées sans copie.
   Rendu du C1 : aplats à facettes (clair, base, ombre), liseré clair, une seule lumière chaude (la lanterne, l'ambre des contres).
   Un signe par coup, qui grandit et culmine au coup :
     partie 1 = l'ombre de la lame (elle s'allonge : bloquer ; elle balaie au ras : sauter ; elle s'étale en flaque : tenir ; elle se détache et rampe : tenir puis relâcher) ;
     la vitre qui se fend = reflet, ne rien faire ;  partie 2 = le givre gagne l'ombre du Veilleur, le geste se lit sur l'armure.
   Toutes les durées sont dans K et dans les figures (secondes de planche, à caler au code sur C2/C3, planchers du C1). */
const GRAV=1500,ICE=PAL.ice;
const AMB={l:'#fffbea',b:'#ffd27a',d:'#e8973a',rgb:'255,210,122'};
const K={
  sign:{estoc:.9,ras:.8,taille:1.0,leurre:1.0,renvoi:.65,rtap:.7,rsaut:.6},
  block:[.12,.5],jump:[.22,.4,78],hold:.9,charge:1.0,absorb:.4,crawl:1.5,wave:.7,lag:.55,stop:.09,
  hit:{lance:.42,couronne:.9,eclats:.9,orbe:.75,talon:.72,foudre:1.5,fin:1.5},
  cam:{z:.05,att:.05,dec:.5,rage:.04}
};
const GEST={estoc:'tap',renvoi:'tap',rtap:'tap',ras:'saut',onde:'saut',rsaut:'saut',taille:'tenir',rhold:'tenir',ombre:'relache',leurre:'rien'};
const GLAB={tap:'Bloquer',saut:'Sauter',tenir:'Tenir',relache:'Relâcher',rien:'Ne rien faire'};
const SHIELD=[PX+82,GY-76],CHEST=[SX-12,GY-232],MOUND=[SX-12,GY-6],WAVE_O=[640,414],FAN_P=[362,402];

/* ---------- poses de l'armure (repère : ses pieds) ---------- */
const PO={rest:{H:[-20,-190],A:1.57},thW:{H:[14,-232],A:2.62,helm:-.04},thE:{H:[-96,-222],A:2.57,helm:-.08},
  lowB:{H:[-78,-142],A:2.72,helm:-.1},low:{H:[-92,-130],A:2.6,helm:-.12},
  over:{H:[-28,-258],A:-.62,helm:.07},slam:{H:[-90,-186],A:2.73,helm:-.08},
  lift:{H:[-26,-238],A:1.57,helm:.04},stab:{H:[-20,-172],A:1.57,helm:-.07},
  aim:{H:[-58,-206],A:2.22,helm:-.05},salute:{H:[-36,-238],A:-1.57,helm:.05},cmd:{H:[-52,-232],A:-1.95,helm:-.04},
  recoil:{H:[-50,-206],A:1.9,helm:.14},bowed:{H:[-20,-190],A:1.57,helm:.24},wake:{H:[-20,-190],A:1.57,helm:-.05},wrench:{H:[-30,-262],A:1.62,helm:.02}};
const paneAt=deg=>PANES.findIndex(p=>p.ring===2&&Math.abs(Math.cos(p.a)-Math.cos(deg*Math.PI/180))<.02&&Math.abs(Math.sin(p.a)-Math.sin(deg*Math.PI/180))<.02);
/* estoc vers une vitre : la pointe finit au cœur de la vitre */
function aimAt(P){const B=[566,196],d=Math.hypot(B[0]-P[0],B[1]-P[1]),hs=[P[0]+(B[0]-P[0])/d*236,P[1]+(B[1]-P[1])/d*236],A=Math.atan2(P[1]-hs[1],P[0]-hs[0]);
  return{e:{H:[hs[0]-SX,hs[1]-GY],A,helm:-.08},w:{H:[hs[0]-SX+78,hs[1]-GY-12],A:A+.06,helm:-.03}}}
const lerpA=(a,b,u,dir)=>{let d=b-a;while(d>Math.PI)d-=TAU;while(d<=-Math.PI)d+=TAU;if(dir<0&&d>0)d-=TAU;if(dir>0&&d<0)d+=TAU;return a+d*u};
const PZ=p=>typeof p==='string'?PO[p]:p;
function pose(keys,t,TT){let i=1;while(i<keys.length-1&&keys[i][0]<t)i++;const k0=keys[i-1],k1=keys[i],a=PZ(k0[1]),b=PZ(k1[1]);
  let u=cl((t-k0[0])/Math.max(1e-6,k1[0]-k0[0]));u=k1[2]===2?u*u:ez(u);const g=(o,n,d)=>o[n]==null?d:o[n];
  /* micro-mouvements : l'armure respire, le heaume cherche */
  return{H:[lerp(a.H[0],b.H[0],u)+Math.sin(TT*.9)*1.4,lerp(a.H[1],b.H[1],u)+Math.sin(TT*1.3)*2],A:lerpA(a.A,b.A,u,k1[3])+Math.sin(TT*.8)*.008,helm:lerp(g(a,'helm',0),g(b,'helm',0),u)+Math.sin(TT*.6)*.018}}
function buildKeys(sg){const L=[[0,'rest']],add=(t,p,cv,dir)=>{if(t>L[L.length-1][0])L.push([t,p,cv,dir])},hold=t=>{const p=L[L.length-1];if(t>p[0])L.push([t,p[1]])};
  if(sg.script==='rage1'){add(.5,'rest');add(1.2,'salute',1)}
  if(sg.script==='entree'){const E=ENT;L[0]=[0,'bowed'];add(E.stop+.3,'bowed');add(E.stop+1.3,'wake',1);add(E.pull-.5,'wake');add(E.pull-.12,'stab',1);add(E.pull+.12,'wrench',2);add(E.pull+.8,'wrench');add(E.pull+1.6,'aim',1);add(E.pull+2.9,'aim');add(E.pull+4.0,'rest',1);add(sg.len+1,'rest');return L}
  for(const b of sg.beats){const T=b.t;
    if(b.k==='estoc'){hold(T-.95);add(T-.22,'thW',1);add(T,'thE',2);add(T+.25,'thE')}
    else if(b.k==='ras'){hold(T-.8);add(T-.2,'lowB',1);add(T,'low',2);add(T+.3,'low')}
    else if(b.k==='leurre'){const po=sg.part===1?aimAt(PANES[b.pane].c):{w:PO.lowB,e:PO.low};hold(T-.95);add(T-.22,po.w,1);add(T,po.e,2);add(T+.3,po.e)}
    else if(b.k==='taille'){hold(T-1.15);add(T-.32,'over',1);add(T-.16,'over');add(T,'slam',2,-1);add(T+.35,'slam')}
    else if(b.k==='onde'){const Ts=T-K.wave;hold(Ts-.55);add(Ts-.18,'lift',1);add(Ts,'stab',2);add(T+.25,'stab')}
    else if(b.k==='ombre'){hold(T-K.crawl);add(T-.55,'aim',1);add(T+.15,'aim')}
    else if(b.k==='renvoi'){hold(T-.55);add(T-.1,'aim',1);add(T+.2,'aim')}
    else if(b.k==='rtap'||b.k==='rsaut'){hold(T-.4);add(T,'cmd',2);add(T+.3,'salute',1)}}
  if(sg.th!=null){hold(sg.th);add(sg.th+.07,'recoil',2);add(sg.th+.9,'recoil');add(sg.th+1.7,'rest',1)}
  else{hold(L[L.length-1][0]+.2);add(L[L.length-1][0]+.8,'rest',1)}
  add(sg.len+1,'rest');return L}

/* ---------- figures et plans ---------- */
const fig=(o)=>{o.beats=o.beats||[];if(o.contre)o.th=o.contre.t+K.hit[o.contre.k];o.keys=buildKeys(o);return o};
const F={
  estoc:p=>fig({part:p,beats:[{k:'estoc',t:2.0},{k:'ras',t:3.35}],contre:{k:'lance',t:3.9},len:6.3}),
  leurre:p=>fig({part:p,beats:[{k:'leurre',t:2.0,pane:paneAt(-165)},{k:'estoc',t:3.5}],contre:{k:p===1?'couronne':'eclats',t:4.05},len:7.0}),
  ombre:p=>fig({part:p,beats:[{k:'ombre',t:2.6},{k:'estoc',t:4.0}],contre:{k:'orbe',t:4.55},len:7.2}),
  taille:p=>fig({part:p,beats:[{k:'taille',t:2.3},{k:'onde',t:3.9}],contre:{k:'talon',t:4.45},len:7.0}),
  renvoi:p=>fig({part:p,beats:[{k:'estoc',t:2.0},{k:'renvoi',t:3.2,pane:paneAt(75)}],contre:{k:'lance',t:3.75},len:6.1})
};
const NOTE={
  estoc:"<b>Estoc croisé.</b> L'ombre de la lame s'allonge jusqu'aux pieds du Veilleur : l'estoc arrive, on bloque. Puis l'ombre balaie au ras des dalles : la lame de givre revient en fauchant, on saute. <b>Contre</b> : l'estoc rendu, une lance de lumière en pleine cuirasse.",
  leurre:"<b>Leurre et vrai.</b> Une vitre se fend et blanchit : l'armure vise un reflet, on ne fait rien. Puis le vrai estoc, annoncé par l'ombre de la lame. L'ordre peut s'inverser. <b>Contre</b> : le Veilleur lève la lanterne, la couronne de reflets la lève avec lui et renvoie douze rayons sur le heaume.",
  erreur:"<b>Si on appuie sur un reflet.</b> Le bouclier se lève pour rien : l'éclat de la vitre fendue se détache à l'appui et revient sur le Veilleur après sa récupération.",
  ombre:"<b>Ombre aspirée.</b> L'ombre de l'armure se détache et rampe sur les dalles : on tient, le vortex du jeu (celui du Chapitre III) la happe en lambeaux et forme la boule devant le Veilleur ; l'ombre rampe jusque sous la boule et y monte tout entière par une colonne ; comme pour tous les vortex, on relâche quand la boule, pleine, se fend et tremble : elle éclate. Puis un estoc. <b>Contre</b> : une boule de lumière lancée de la lanterne sur le heaume.",
  taille:"<b>Taille et onde.</b> L'ombre de la lame s'étale en flaque autour du Veilleur : la taille de givre tombe d'en haut, on tient. Puis l'armure plante sa lame : une onde de givre court au ras des dalles, on saute. <b>Contre</b> : coup de talon du sceptre, l'onde d'ambre repart et fait sauter la glace qui soude l'armure.",
  p2:"<b>Partie 2 · heaume fendu.</b> Les quatre mêmes figures, sans vitres. Le signe devient du givre, avec les mêmes formes qu'en partie 1 : il file le long de l'ombre du Veilleur (bloquer), balaie en arc (sauter), s'étale en flaque hérissée autour de lui (tenir). Le leurre est une ombre laissée au sol : le givre la gagne, on ne fait rien. Contre du leurre : les éclats tombés de la rosace renvoient la lumière.",
  rage1:"<b>Rage 1 · La couronne se resserre</b> (seul arrêt). Les reflets quittent la rosace, descendent sur les dalles et cernent le Veilleur en ronde ; les murs s'emplissent de reflets. On tient pendant que la ronde se referme, puis quatre coups : bloquer, bloquer, sauter, bloquer (le reflet qui blanchit frappe ; l'anneau de givre qui se referme se saute). <b>Réussie</b> : la foudre fend le heaume, la rosace éclate, les reflets tombent en éclats.",
  rage2:"<b>Rage 2 du Difficile · Nuit de lune</b> (sans arrêt). La lune emplit le remplage vide, l'ombre du Veilleur s'étire, l'armure s'y fond. Six temps, trois figures : estoc croisé, leurre et vrai, taille et onde. Une fissure de plus à chaque figure, les éclats au sol s'allument en cascade.",
  ultime:"<b>Ultime · La salle se fend</b> (dernier PV). Six temps : tenir (le givre s'étale en grande flaque autour du Veilleur, la taille géante tombe), sauter, relâcher (ombre happée par le vortex), bloquer, leurre (un éclat s'allume, on ne fait rien), bloquer. Les murs se fendent à chaque temps. <b>Contre final</b> : la foudre de la lanterne brise l'armure, ses pièces restent au sol. En Facile : tenir, relâcher, bloquer.",
  renvoi:"<b>Éclat renvoyé · Difficile seulement.</b> Après un vrai coup bloqué, un morceau de givre saute dans la vitre voisine (partie 1) ou sur un éclat au sol (partie 2) : il blanchit, puis le coup repart de côté, on bloque. Dernier temps de la figure, jamais avec un leurre."
};
/* entrée : le Veilleur arrive, l'armure semble une statue de plus ; elle relève le heaume, arrache sa lame à la glace, son ombre file jusqu'à lui */
const ENT={walk:[0,3.2,-70],stop:3.2,pull:5.6,guard:[7.0,8.6]};
const PLANS=[
  {id:'entree',g:'Entrée',label:'Entrée de la Sentinelle',note:"<b>Entrée, sans arrêt du jeu.</b> Le Veilleur entre ; ses reflets s'allument un à un dans la rosace. L'armure a l'air d'une statue gelée de plus, heaume baissé, un lambeau de cape bleue aux épaules (carton n° 19 : « Devant la porte des archives, une armure de Veilleur est soudée au sol par le gel. Un lambeau de cape bleue pend encore à ses épaules. »). Quand il s'arrête, le heaume se relève, l'armure arrache sa lame à la glace et la pointe vers lui : l'ombre de la lame file jusqu'à ses pieds, le premier signe du combat. Le Veilleur lève sa lanterne, même cadre et mêmes places que le combat.",segs:()=>[fig({part:1,script:'entree',len:11})]},
  {id:'p1-estoc',g:'Partie 1',label:'Estoc croisé',note:NOTE.estoc,segs:()=>[F.estoc(1)]},
  {id:'p1-leurre',g:'Partie 1',label:'Leurre et vrai',note:NOTE.leurre,segs:()=>[F.leurre(1)]},
  {id:'p1-erreur',g:'Partie 1',label:'Appui sur un reflet',note:NOTE.erreur,segs:()=>[fig({part:1,press:1.55,beats:[{k:'leurre',t:2.0,pane:paneAt(-165)}],len:4.8})]},
  {id:'p1-ombre',g:'Partie 1',label:'Ombre aspirée',note:NOTE.ombre,segs:()=>[F.ombre(1)]},
  {id:'p1-taille',g:'Partie 1',label:'Taille et onde',note:NOTE.taille,segs:()=>[F.taille(1)]},
  {id:'rage1',g:'Partie 1',label:'Rage 1 · La couronne',note:NOTE.rage1,segs:()=>[fig({part:1,script:'rage1',
    beats:[{k:'rhold',t:4.4,from:2.3},{k:'rtap',t:5.5},{k:'rtap',t:6.6},{k:'rsaut',t:7.8},{k:'rtap',t:9.0}],contre:{k:'foudre',t:9.6},len:14.4})]},
  {id:'p2',g:'Partie 2',label:'Les quatre figures',note:NOTE.p2,segs:()=>[F.estoc(2),F.leurre(2),F.ombre(2),F.taille(2)]},
  {id:'ultime',g:'Partie 2',label:'Ultime · La salle se fend',note:NOTE.ultime,segs:()=>[fig({part:2,script:'ultime',
    beats:[{k:'taille',t:2.6,big:1},{k:'onde',t:4.2},{k:'ombre',t:6.3},{k:'estoc',t:7.7},{k:'leurre',t:9.2,eclat:1},{k:'estoc',t:10.6}],contre:{k:'fin',t:11.15},len:16.6})]},
  {id:'renvoi',g:'Difficile',label:'Éclat renvoyé',note:NOTE.renvoi,segs:()=>[F.renvoi(1),F.renvoi(2)]},
  {id:'rage2',g:'Difficile',label:'Rage 2 · Nuit de lune',note:NOTE.rage2,segs:()=>[fig({part:2,script:'rage2',
    beats:[{k:'estoc',t:3.0},{k:'ras',t:4.35},{k:'leurre',t:5.95},{k:'estoc',t:7.4},{k:'taille',t:9.4},{k:'onde',t:11.0}],contre:{k:'foudre',t:11.55},len:15.6})]}
];

/* ---------- pinceaux : glace à facettes, éclats, étoile de choc ---------- */
function ice(c,x,y,a,l,w,al,amb){c.save();c.translate(x,y);c.rotate(a);if(al!=null)c.globalAlpha*=cl(al);
  fillP(c,PP([[-l*.3,0],[0,-w],[l,0],[0,w]]),amb?AMB.b:ICE.b);fillP(c,PP([[-l*.3,0],[0,-w],[l,0]]),amb?AMB.l:'#cfe3f0');fillP(c,PP([[0,w],[l,0],[l*.25,0]]),amb?AMB.d:ICE.d);
  line(c,[[0,-w],[l,0]],amb?'rgba(255,251,234,.9)':'rgba(240,248,252,.9)',1);c.restore()}
function chips(c,x,y,u,o){o=o||{};const n=o.n||14,life=o.life||.8;if(u<0||u>life)return;const r=rn(o.seed||3);
  for(let i=0;i<n;i++){const a=(o.a0==null?-Math.PI:o.a0)+r()*(o.da==null?Math.PI:o.da),v=(o.v||260)*(.35+r()),s=(o.s||7)*(.5+r()),w=(r()-.5)*16,ph=r()*TAU;
    let px=x+Math.cos(a)*v*u,py=y+Math.sin(a)*v*u+.5*(o.g==null?900:o.g)*u*u,rot=ph+w*u;
    if(o.floor!=null&&py>o.floor){py=o.floor+(i%3)*2;rot=(i%2?.1:-.1)}
    ice(c,px,py,rot,s,s*.45,1-Math.pow(u/life,3),o.amb&&i%2===0)}}
function spike(c,x,y,h,w,lean,al){c.save();if(al!=null)c.globalAlpha*=cl(al);const tx=x+lean*h;
  fillP(c,PP([[x-w,y+2],[x+w,y+2],[tx,y-h]]),'#bcd6e8');fillP(c,PP([[tx,y-h],[x+w,y+2],[x+w*.25,y+2]]),ICE.d);line(c,[[x-w,y+2],[tx,y-h]],'rgba(240,248,252,.85)',1);c.restore()}
function ring(c,x,y,rx,ry,col,w,a0,a1){if(rx<=0||ry<=0)return;c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.ellipse(x,y,rx,ry,0,a0==null?0:a0,a1==null?TAU:a1);c.stroke()}
/* coup porté d'un contre : étoile d'ambre du jeu (LB.impact.star), deux ondes, gerbe de givre et d'ambre */
function hitFx(c,d,p,k,seed){if(d<0||d>.9)return;k=k||1;const IT=LB.impact.T;
  if(d<IT.starLife){const v=d/IT.starLife;LB.impact.star(c,p[0],p[1],IT.star*k*(1-v*.6),12,.2,'rgba(255,190,80,'+(.85*(1-v))+')',.32);LB.impact.star(c,p[0],p[1],IT.star*k*.55*(1-v),12,.45,'rgba(255,236,170,'+(1-v)+')',.34);LB.impact.star(c,p[0],p[1],IT.star*k*.22*(1-v),4,.2,'#fffbea',.3)}
  for(let i=0;i<2;i++){const q=cl((d-i*.08)/.5);if(q>0&&q<1)ring(c,p[0],p[1],(30+150*q)*k,(20+90*q)*k,'rgba(255,226,150,'+(1-q)+')',(7-i*3)*(1-q)+1)}
  chips(c,p[0],p[1],d,{n:Math.round(20*k),v:420*k,s:9,a0:0,da:TAU,seed:41+(seed||0),life:.9,amb:1,floor:GY+6})}
/* petit éclat de choc sur le bouclier */
function clash(c,d,p){if(d<0||d>.22)return;const v=d/.22;LB.impact.star(c,p[0],p[1],34*(1-v*.5),8,.3,'rgba(214,236,250,'+(.9*(1-v))+')',.3);LB.impact.star(c,p[0],p[1],14*(1-v),4,.1,'#f4fbff',.3)}

/* ---------- givre sur la lame ---------- */
/* pointe de givre de l'estoc : elle pousse pendant l'armé, se brise sur le bouclier */
function frostTip(c,st,k){if(k<=0)return;c.save();c.translate(SX+st.H[0],GY+st.H[1]);c.rotate(st.A);const w=10*k,e=24*k;
  fillP(c,PP([[146,5],[198,w],[240+e,0],[198,-w],[146,-5]]),ICE.b);fillP(c,PP([[146,5],[198,w],[240+e,0],[168,0]]),'#cfe3f0');fillP(c,PP([[198,-w],[240+e,0],[214,-1]]),ICE.d);
  line(c,[[146,5],[198,w],[240+e,0]],'rgba(240,248,252,.9)',1.2);
  for(const [x,l] of [[160,9],[178,13],[196,8]])fillP(c,PP([[x-4,4],[x+4,5],[x-3,5+l*k]]),'#cfe3f0');
  for(const [x,l] of [[170,8],[190,10]])fillP(c,PP([[x-4,-4],[x+4,-5],[x-3,-5-l*k]]),ICE.d);c.restore()}
/* couperet de givre de la taille : la lame s'élargit en bloc de glace */
function cleaver(c,st,k,big){if(k<=0)return;c.save();c.translate(SX+st.H[0],GY+st.H[1]);c.rotate(st.A);const w=(big?46:30)*k,e=(big?64:26)*k;
  const P_=[[34,8],[88,w*.6],[186,w*.85],[246+e,w*.3],[262+e,0],[238+e,-w*.5],[150,-w],[70,-w*.7],[34,-8]];
  fillP(c,PP(P_),ICE.b);fillP(c,PP([[34,8],[88,w*.6],[186,w*.85],[246+e,w*.3],[262+e,0],[60,0]]),'#cfe3f0');fillP(c,PP([[262+e,0],[238+e,-w*.5],[150,-w],[70,-w*.7],[120,-w*.25]]),ICE.d);
  fillP(c,PP([[60,0],[262+e,0],[150,-w*.3]]),'#8fb0c8');
  line(c,[[34,8],[88,w*.6],[186,w*.85],[246+e,w*.3],[262+e,0]],'rgba(240,248,252,.95)',1.6);line(c,[[60,0],[262+e,0]],'rgba(240,248,252,.5)',1);
  for(const [x,l] of [[80,16],[112,24],[150,18],[188,26],[220,14]])fillP(c,PP([[x-7,w*(x<100?.55:.82)],[x+7,w*(x<100?.6:.84)],[x-6,w*.8+l*k]]),'#cfe3f0');c.restore()}

/* ---------- signes au sol (partie 1 : l'ombre de la lame) ---------- */
const INK=a=>'rgba(3,6,11,'+a+')';
/* la lame de givre fauche : sa pointe suit un arc posé sur les dalles, autour des pieds du Veilleur (s : 0 côté mur, .5 sous lui, 1 côté caméra) */
const fanE=s=>{const th=Math.PI+.56-1.12*s;return[SX+410*Math.cos(th),GY+2+66*Math.sin(th)]};
const fanArc=(s0,s1,n)=>{const L=[];for(let i=0;i<=n;i++)L.push(fanE(lerp(s0,s1,i/n)));return L};
/* fr : version partie 2, le même signe en givre (il part des pieds du Veilleur, sur son ombre, et prend la forme du geste) */
const SGN=(fr,a)=>fr?'rgba(206,232,246,'+(.78*a)+')':INK(.72*a);
function shadowFan(c,p,a,fr){if(p<=0||a<=0)return;const e=ez(p),arc=fanArc(0,.5*e,8);
  if(!fr)fillP(c,PP([[560,404],[560,411],[FAN_P[0],FAN_P[1]+3],[FAN_P[0],FAN_P[1]-3]]),INK(.7*a));
  fillP(c,PP([[FAN_P[0],FAN_P[1]+3]].concat(arc.slice().reverse(),[[FAN_P[0],FAN_P[1]-3]])),SGN(fr,a));
  const B=arc[arc.length-1];line(c,[FAN_P,B],fr?'rgba(240,248,252,'+a+')':INK(.5*a),fr?2:3);
  if(fr)for(let i=1;i<arc.length;i+=2)spike(c,arc[i][0],arc[i][1],7+5*e,3.5,.4,a)}
/* flaque : elle s'étale autour du Veilleur, on tient. burst : les pointes se dressent au coup */
function shadowPool(c,p,a,fr,big,burst){if(p<=0||a<=0)return;const e=ez(p),K_=big?1.25:1,rx=(28+124*e)*K_,ry=(6+24*e)*K_;c.fillStyle=fr?'rgba(206,232,246,'+(.6*a)+')':INK(.66*a);c.beginPath();c.ellipse(PX+6,GY+7,rx,ry,0,0,TAU);c.fill();
  if(!fr)fillP(c,PP([[560,403],[560,412],[PX+60,GY+7+10*e],[PX+60,GY+7-10*e]]),INK(.66*a));
  c.fillStyle=fr?'rgba(236,246,252,'+(.45*a)+')':INK(.3*a);c.beginPath();c.ellipse(PX+6,GY+7,rx*.6,ry*.6,0,0,TAU);c.fill();
  if(fr){ring(c,PX+6,GY+7,rx,ry,'rgba(240,248,252,'+a+')',1.6);for(let i=0;i<16;i++){const an=i/16*TAU+.2,x=PX+6+Math.cos(an)*rx,y=GY+7+Math.sin(an)*ry;spike(c,x,y,(6+4*(i%3))*e*(1+2*(burst||0)),3.5,.25*Math.cos(an),a)}}}
/* front = partie passée devant le Veilleur ; la crête de cristaux reste un instant sur l'arc balayé */
function frostFan(c,s,al,front){if(al<=0)return;const E=fanE(s);
  if(!front){c.save();c.globalAlpha=al*.45;fillP(c,PP([FAN_P].concat(fanArc(0,s,10))),'rgba(200,228,244,.5)');c.restore()}
  /* crête de cristaux le long de l'arc */
  const n=18;for(let i=0;i<n;i++){const u=(i+.5)/n;if(u>s)break;if((u>.5)!==!!front)continue;const q=fanE(u),h=(10+7*Math.sin(i*2.7))*(.75+.5*u)*Math.min(1,(s-u)*14+.3);spike(c,q[0],q[1],h,4+2*u,.5,al)}
  if((s>.5)!==!!front)return;c.save();c.globalAlpha=al;
  const P=FAN_P,dx=E[0]-P[0],dy=E[1]-P[1];
  fillP(c,PP([[P[0],P[1]+6],[E[0],E[1]+4],[E[0]-8,E[1]+7],[P[0]+6,P[1]+10]]),INK(.5));
  /* raccord à l'acier : un nœud de glace à facettes */
  fillP(c,PP([[P[0]+16,P[1]-14],[P[0]+4,P[1]-26],[P[0]-14,P[1]-20],[P[0]-18,P[1]+2],[P[0]+6,P[1]+5]]),ICE.b);fillP(c,PP([[P[0]+16,P[1]-14],[P[0]+4,P[1]-26],[P[0]-14,P[1]-20],[P[0],P[1]-10]]),'#cfe3f0');
  /* la lame, posée de chant : dos clair, plat, tranchant sombre */
  fillP(c,PP([[P[0]-4,P[1]+3],[E[0],E[1]+3],[E[0]+8,E[1]-5],[P[0]-10,P[1]-22]]),ICE.b);
  fillP(c,PP([[P[0]-10,P[1]-22],[E[0]+8,E[1]-5],[E[0]+2,E[1]-1],[P[0]-6,P[1]-11]]),'#cfe3f0');
  fillP(c,PP([[P[0]-4,P[1]+3],[E[0],E[1]+3],[P[0]+dx*.3,P[1]+dy*.3-3]]),ICE.d);
  line(c,[[P[0]-10,P[1]-22],[E[0]+8,E[1]-5]],'rgba(240,248,252,.95)',1.5);
  for(const u of [.18,.38,.58,.78]){const x=P[0]-10+(dx+18)*u,y=P[1]-22+(dy+17)*u;fillP(c,PP([[x+6,y+1],[x-6,y],[x+9,y-10-6*u]]),'#cfe3f0')}c.restore()}
/* onde de givre au ras des dalles, partie de l'armure (u : 0 au pied de l'armure, 1 sous le Veilleur) */
function wave(c,u,front,o){o=o||{};const O=o.O||WAVE_O,R=o.R||(O[0]-PX),a=(o.al==null?1:o.al)*(u<1?1:1-S01(u,1,.3));if(u<=0||a<=0)return;
  const rx=o.inv?R*(1-Math.min(u,1))+4:36+(R-36)*u,ry=rx*.16,a0=o.full?0:.6,a1=o.full?2:1.4;
  if(!front){ring(c,O[0],O[1],Math.max(1,rx+(o.inv?12:-12)),Math.max(1,ry+(o.inv?2:-2)),'rgba(206,232,246,'+(.5*a)+')',9,Math.PI*a0,Math.PI*a1);ring(c,O[0],O[1],Math.max(1,rx+(o.inv?28:-28)),Math.max(1,ry+(o.inv?4.5:-4.5)),'rgba(206,232,246,'+(.26*a)+')',5,Math.PI*a0,Math.PI*a1)}
  const n=o.full?30:22;for(let i=0;i<n;i++){const an=Math.PI*(a0+(a1-a0)*(i+.5)/n),sn=Math.sin(an);if((sn>0)!==!!front)continue;
    const x=O[0]+Math.cos(an)*rx,y=O[1]+sn*ry,h=(24+13*Math.sin(i*2.3+u*11))*Math.min(1,u*5)*(.8+.35*sn)*(o.h||1);spike(c,x,y,h,7+2*sn,.35*Math.cos(an)*(o.inv?-1:1),a)}}

/* ---------- silhouettes de l'armure (ombre qui rampe, armure fondue dans la nuit, armure brisée) ---------- */
const SIL={w:700,h:520,ox:350,oy:500};
const mkc=(w,h)=>{const e=document.createElement('canvas');e.width=w;e.height=h;return e};
function paintSil(e,st,col){const x=e.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,SIL.w,SIL.h);x.translate(SIL.ox-SX,SIL.oy-GY);drawSentinel(x,st);
  if(col){x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,SIL.w,SIL.h);x.globalCompositeOperation='source-over'}return e}
let SILD,SILF,LIVE;
/* l'ombre détachée : couchée sur les dalles (tête vers le Veilleur), liseré de givre ; suck : aspirée vers la lanterne L */
function crawl(c,fx,al,suck,L,xc){if(al<=0)return;const kx=.6,ky=.2,fy=GY+4;c.save();if(xc!=null){c.beginPath();c.rect(xc,GY-60,1200,160);c.clip()}
  if(suck>0){const s=1-ez(suck);c.translate(L[0],L[1]);c.rotate(-1.5*ez(suck));c.scale(s,s);c.translate(-L[0],-L[1])}
  c.save();c.globalAlpha=al*.55;c.translate(-5,-2);c.transform(0,ky,kx,0,fx-SIL.oy*kx,fy-SIL.ox*ky);c.drawImage(SILF,0,0);c.restore();
  c.globalAlpha=al*.86;c.transform(0,ky,kx,0,fx-SIL.oy*kx,fy-SIL.ox*ky);c.drawImage(SILD,0,0);c.restore()}
/* ---------- vortex officiel du tenir / relâcher (C3, PR 438 : noyau, noyauDessus, VT repris du jeu par build.py) ----------
   Les éléments du sort (ici les lambeaux de l'ombre) montent en spirale et se rangent dans la boule devant le Veilleur ; pleine à l'ouverture de la fenêtre,
   elle se tasse, se fend, tremble ; au bon relâcher elle éclate en morceaux et les lambeaux partent loin du Veilleur. Même trajet (vpos) et mêmes réglages (VT) qu'au C3. */
NOY.t.ombre=['#03060b','#101a27','#2a3d52','#cfe6f6'];
const VX_={N:26,act:LB.HERO_T.release?LB.HERO_T.block.act:.333,seed:7},BALL=[PX+LB.DOME_FX.r+14,GY-82],HB=[PX+18,GY-80];
const VR=(()=>{const r=rn(77),a=[];for(let i=0;i<VX_.N;i++)a.push([r(),r(),r(),r(),r()]);return a})();
const pg=(x,a,b)=>cl((x-a)/(b-a));
function lambeau(c,x,y,s,rot,al){if(al<=0)return;c.save();c.globalAlpha*=Math.min(1,al);c.translate(x,y);c.rotate(rot);fillP(c,PP([[-s,s*.5],[s*1.2,0],[-s,-s*.5]]),'#05090f');line(c,[[-s,-s*.5],[s*1.2,0]],'rgba(200,228,244,.75)',1);c.restore()}
/* t : heure de la figure ; T : contact (fin de fenêtre) ; ch : début de la tenue ; fx : pieds de l'ombre qui rampe. Renvoie le remplissage (0 à 1). */
function vortexOmbre(c,t,T,ch,fx){if(t<ch)return 0;const N=VX_.N,a=T-K.crawl,f=T-VX_.act,inn=Math.max(.12,Math.min(VT.inn,f-ch)),tt=Math.min(t,T),
    k=pg(tt,a,f)*ez(pg(tt,ch,ch+inn)),full=tt>=f,C=full?[BALL[0]+Math.sin(tt*70)*1.6,BALL[1]+Math.cos(tt*83)*1.1]:BALL,sc=1-.14*ez(pg(tt,f,f+VT.full)),cr=full?.45+.55*pg(tt,f,T+.06):0,
    rk=VT.rb*sc*(.3+.7*k),w=ez(pg(tt,ch,ch+inn)),d=t-T;
  const P=i=>{const R=VR[i],q=ez(cl((k-(i/N)*.5)/.5)),rr=VT.rb*.88*sc*Math.sqrt((i+.5)/N),R0=VT.R0+(i%3)*VT.Rs+R[4]*VT.Rr,R_=lerp(R0,rr,q),an=i*2.39996+(1-q)*(tt*VT.spin+(R_-rr)/42),
      n=[BALL[0]-10+R[0]*30,GY+2+(R[1]-.5)*10],v=[C[0]+Math.cos(an)*R_,C[1]+Math.sin(an)*R_*.8];return[lerp(n[0],v[0],w),lerp(n[1],v[1],w),an*2+i,6*(.8+.5*R[2])*(1-.25*q)]};
  if(d<0){if(k>0)noyau(c,'ombre',C[0],C[1],rk,{seed:VX_.seed,time:tt,gy:GY});
    for(let i=0;i<N;i++){const p=P(i);lambeau(c,p[0],p[1],p[3],p[2],w)}
    if(k>0)noyauDessus(c,'ombre',C[0],C[1],rk,cr,VX_.seed);return k}
  if(d>1)return 1;
  /* bon relâcher : dissipé, les lambeaux partent loin du Veilleur ; la boule éclate en morceaux de sa matière */
  for(let i=0;i<N;i++){const p=P(i),R=VR[i],an=Math.atan2(p[1]-HB[1],p[0]-HB[0])+(R[3]-.5)*1.4,v=260+R[2]*300;lambeau(c,p[0]+Math.cos(an)*v*d,p[1]+Math.sin(an)*v*d*.8+380*d*d,p[3],p[2]+d*9*(R[2]-.5),1-pg(d,.45,.9))}
  if(d<.6){const r=rn(VX_.seed);for(let i=0;i<16;i++){const an=-.45+(r()-.5)*2.2,sp=320*(.4+r()),x=BALL[0]+Math.cos(an)*sp*d,y=BALL[1]+Math.sin(an)*sp*d+420*d*d,z=(3+r()*6)*(1-d/.6),q=r()*6+d*9;
      c.fillStyle=NOY.t.ombre[i%3===2?3:i%3];c.beginPath();c.moveTo(x+Math.cos(q)*z,y+Math.sin(q)*z);c.lineTo(x+Math.cos(q+2.2)*z,y+Math.sin(q+2.2)*z);c.lineTo(x+Math.cos(q+4)*z*.7,y+Math.sin(q+4)*z*.7);c.closePath();c.fill()}}
  return 1}

/* ---------- reflets du Veilleur descendus de la rosace (rage 1) ---------- */
const RF={w:200,h:220,ox:84,oy:204};
let RFI,RFS,RFG;
function paintRF(e,ps,k,t,white,id){const x=e.getContext('2d');x.setTransform(2,0,0,2,0,0);x.globalCompositeOperation='source-over';x.clearRect(0,0,RF.w,RF.h);
  LB.drawWatcher(x,RF.ox,RF.oy,ps,t,{id,k,fx:false});
  x.globalCompositeOperation='source-atop';x.fillStyle='rgba(128,184,224,.66)';x.fillRect(0,0,RF.w,RF.h);
  if(white>0){x.fillStyle='rgba(238,247,252,'+(.8*white)+')';x.fillRect(0,0,RF.w,RF.h)}x.globalCompositeOperation='source-over'}
function drawRF(c,e,x,y,s,flip,al,rot){c.save();c.translate(x,y);if(rot)c.rotate(rot);
  c.save();c.scale(flip?-s:s,-s*.42);c.globalAlpha=al*.16;c.drawImage(e,-RF.ox,-RF.oy,RF.w,RF.h);c.restore();
  c.scale(flip?-s:s,s);c.globalAlpha=al;c.drawImage(e,-RF.ox,-RF.oy,RF.w,RF.h);c.restore()}
const RING2=PANES.map((p,i)=>p.ring===2?i:-1).filter(i=>i>=0);
const R1={detach:[.8,.9,.06],land:270,close:[1.7,2.6],press:172,open:[4.4,4.8],wide:214,rot:.45};
function ringR(t){return t<R1.close[0]?R1.land:t<R1.close[1]?lerp(R1.land,R1.press,ez(S01(t,R1.close[0],R1.close[1]-R1.close[0]))):t<R1.open[0]?R1.press-4+4*Math.sin(t*9):lerp(R1.press,R1.wide,ez(S01(t,R1.open[0],R1.open[1]-R1.open[0])))}
function slot(j,t){const ph=j/12*TAU+.26+Math.max(0,t-1.4)*R1.rot,rx=ringR(t),sn=Math.sin(ph);return{x:PX+Math.cos(ph)*rx,y:GY+6+sn*rx*.3,s:.56+.14*sn,ph,flip:Math.cos(ph)>0}}
/* le reflet qui frappe : celui qui passe devant le bouclier au début du signe */
function striker(T){let best=0,bd=9;for(let j=0;j<12;j++){const s=slot(j,T-K.sign.rtap),d=Math.abs(Math.atan2(Math.sin(s.ph-.5),Math.cos(s.ph-.5)));if(d<bd){bd=d;best=j}}return best}

/* ---------- rosace : reflets par vitre, vitres visées, vitres allumées ---------- */
function roseX(c,ps,k,t,o){o=o||{};c.drawImage(ROSE.base,RZ.x,RZ.y,RZ.s,RZ.s);
  const x=ROSE.rc.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,120,120);x.translate(60+(o.dx||0),112);x.scale(-.95,.95);LB.drawWatcher(x,0,0,ps,t,{id:'rose',k,fx:false});
  PANES.forEach((p,i)=>{if(p.ring===1)return;const a=.42*(o.hide?1-o.hide[i]:1);if(a<=0)return;c.save();c.globalAlpha=a;c.clip(p.path);
    if(p.ring===0)c.drawImage(ROSE.rc,RO.x-30,RO.y-48,60,60);else{c.translate(RO.x,RO.y);c.rotate(p.a+Math.PI/2);c.drawImage(ROSE.rc,-24,-RO.R+4,48,48)}c.restore()});
  c.drawImage(ROSE.over,RZ.x,RZ.y,RZ.s,RZ.s);
  /* reflet de lumière qui glisse sur les vitres (la salle vit) */
  {const g=(t*.11)%1;c.save();c.clip(ROSEP);c.globalAlpha=.07*Math.sin(g*Math.PI);const X=RO.x-RO.R-60+g*(RO.R*2+120);fillP(c,PP([[X,RO.y+RO.R],[X+22,RO.y+RO.R],[X+92,RO.y-RO.R],[X+70,RO.y-RO.R]]),'#e6f2fa');c.restore()}
  if(o.lit)for(const [i,a] of o.lit){if(a<=0)continue;c.save();c.clip(PANES[i].path);c.fillStyle='rgba(255,196,110,'+(.3*a)+')';c.fill(PANES[i].path);c.strokeStyle='rgba(255,214,130,'+(.9*a)+')';c.lineWidth=5;c.stroke(PANES[i].path);const q=PANES[i].c;LB.impact.star(c,q[0],q[1],15*a,4,.4,'rgba(255,226,150,'+a+')',.3);LB.impact.star(c,q[0],q[1],8*a,4,.4,'#fffbea',.3);c.restore()}
  if(o.crackAll>0)for(let i=0;i<PANES.length;i++)paneCracks(c,i,o.crackAll,1);
  if(o.targets)for(const g of o.targets){if(g.w>0){c.fillStyle='rgba(232,244,252,'+(.62*g.w)+')';c.fill(PANES[g.i].path)}if(g.hole>0){c.fillStyle='rgba(6,11,18,'+(.6*g.hole)+')';c.fill(PANES[g.i].path)}paneCracks(c,g.i,g.k,g.a)}}

/* ---------- fissures (murs, dalles) et éclats tombés ---------- */
function mkCr(seed,starts,n){const r=rn(seed);return starts.map(s=>{let p=[[s[0],s[1]]],a=s[2];for(let i=0;i<(n||6);i++){a+=(r()-.5)*1.1;const q=p[p.length-1],l=(13+r()*18)*(s[3]||1);p.push([q[0]+Math.cos(a)*l,q[1]+Math.sin(a)*l*(s[4]||1)])}return p})}
function crk(c,L,k,w){if(k<=0)return;for(const p of L){const q=p.slice(0,Math.max(2,Math.ceil(p.length*k)));line(c,q,'rgba(2,4,8,.88)',w||2.8);c.save();c.translate(1.6,1.1);line(c,q,'rgba(176,206,228,.3)',1);c.restore()}}
const CR=[mkCr(201,[[590,70,1.5],[166,150,1.9]]),mkCr(202,[[568,318,-1.3],[900,150,2.1]]),mkCr(203,[[60,110,1.2],[792,64,1.3]]),
  mkCr(204,[[620,424,2.95,1.6,.3],[560,300,-1.8]]),mkCr(205,[[700,432,.5,1.5,.35],[196,90,1.5]]),mkCr(206,[[640,446,2.2,1.8,.4],[930,300,-1.9]])];
let LAND=[];
/* un éclat tombé s'allume (pâle sous la lune, ambre au contre) */
function glint(c,L,a,amb){if(a<=0)return;const f=L.f,p=L.p;c.save();c.translate(p.x,p.y);c.rotate(p.a);c.scale(1,p.sy);c.beginPath();f.q.forEach((v,i)=>i?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1]));c.closePath();
  c.fillStyle=amb?'rgba(255,214,130,'+(.85*a)+')':'rgba(236,246,252,'+(.8*a)+')';c.fill();c.strokeStyle=amb?'rgba(255,251,234,'+a+')':'rgba(255,255,255,'+a+')';c.lineWidth=1.4;c.stroke();c.restore();if(!amb&&L===LAND[ECL])LB.impact.star(c,p.x,p.y-6,26*a,4,.2,'rgba(240,248,252,'+a+')',.28)}

/* ---------- contres du Veilleur (ambre) ---------- */
function lance(c,A,B,u,al){if(u<=0||al<=0)return;const x=lerp(A[0],B[0],u),y=lerp(A[1],B[1],u),an=Math.atan2(B[1]-A[1],B[0]-A[0]);c.save();c.translate(x,y);c.rotate(an);c.globalAlpha=al;
  for(let i=1;i<=3;i++)fillP(c,PP([[-40*i,-5+i],[-40*i-70,0],[-40*i,5-i]]),'rgba(255,200,110,'+(.34-.08*i)+')');
  fillP(c,PP([[-56,0],[-8,-11],[58,0],[-8,11]]),AMB.d);fillP(c,PP([[-44,0],[-6,-7],[50,0],[-6,7]]),AMB.b);fillP(c,PP([[-26,0],[-4,-3.4],[40,0],[-4,3.4]]),AMB.l);
  line(c,[[-8,-11],[58,0]],'rgba(255,251,234,.9)',1.2);
  const r=rn(5);for(let i=0;i<7;i++){const bx=-30-r()*120,by=(r()-.5)*22;c.fillStyle='rgba(255,214,130,'+(.8*(1+bx/160))+')';c.fillRect(bx,by,3,3)}c.restore()}
function orb(c,x,y,r,gold,al){if(r<=0||al<=0)return;c.save();c.globalAlpha=al;const d=(q,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,q,0,TAU);c.fill()};
  d(r,gold?AMB.d:'#2a1a12');d(r*.76,gold?AMB.b:'#0b0d14');d(r*.42,gold?AMB.l:'#05070b');c.strokeStyle=gold?'rgba(255,251,234,.95)':'rgba(255,200,110,.95)';c.lineWidth=gold?1.6:2.2;c.beginPath();c.arc(x,y,r,Math.PI*.9,Math.PI*1.7);c.stroke();
  if(!gold){c.strokeStyle='rgba(255,200,110,.6)';c.lineWidth=1.2;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke()}c.restore()}
const beam=(c,A,B,k,w,al)=>{if(k<=0||al<=0)return;LB.lanternBeam(c,A,[lerp(A[0],B[0],k),lerp(A[1],B[1],k)],w,al)};
function amberWave(c,O,u,al){if(u<=0||al<=0)return;const R=MOUND[0]-40-O[0],rx=18+R*u,ry=rx*.16;
  ring(c,O[0],O[1],rx,ry,'rgba(232,151,58,'+(.85*al)+')',11,-Math.PI*.42,Math.PI*.42);ring(c,O[0],O[1],rx,ry,'rgba(255,210,122,'+al+')',6,-Math.PI*.4,Math.PI*.4);ring(c,O[0],O[1],rx+2,ry,'rgba(255,251,234,'+al+')',1.5,-Math.PI*.3,Math.PI*.3);
  ring(c,O[0],O[1],Math.max(1,rx-22),Math.max(1,ry-3.5),'rgba(255,210,122,'+(.45*al)+')',3,-Math.PI*.3,Math.PI*.3);ring(c,O[0],O[1],Math.max(1,rx-44),Math.max(1,ry-7),'rgba(255,210,122,'+(.22*al)+')',2,-Math.PI*.26,Math.PI*.26);
  const r=rn(7);for(let i=0;i<10;i++){const an=(r()-.5)*2,q=rx-r()*50;c.fillStyle='rgba(255,226,150,'+(al*(.5+r()*.5))+')';c.fillRect(O[0]+Math.cos(an)*q,O[1]+Math.sin(an)*q*.16-r()*10*u,3,3)}}

/* ---------- armure brisée (contre final) : les pièces tombent et restent au sol ---------- */
/* Chaque pièce est une vraie pièce du harnois (calques de la Sentinelle), jamais une découpe : heaume fendu, épaulières, canons de bras, gantelets, cuirasse, épée.
   La taille est le joint de la ceinture : les jambes restent debout, soudées par la glace, et l'armure s'ouvre sur du vide.
   [dessin (pivot en 0,0), départ x, y (repère : pieds de l'armure), vitesse x, y, sol y, angle de départ, angle posé, retard] */
const limbP=(L,k)=>c=>{if(k==='u')drawLimb(c,L.upper,[-UA/2,0],0);else{drawLimb(c,L.fore,[-FA/2,0],0);fist(c,L,[FA/2+4,0],0)}};
const PIECES=[
  [c=>{c.drawImage(SENT.fpaul,-SB.ox-44,-SB.oy+252,SB.w,SB.h)},44,-252,190,-260,-15,0,1.15,.04],
  [c=>limbP(SENT.far,'u')(c),42,-222,130,-90,-9,1.4,-.2,.06],
  [c=>limbP(SENT.far,'f')(c),20,-198,236,-210,-9,2.4,3.3,.08],
  [c=>{c.save();c.beginPath();c.rect(-110,-70,220,116);c.clip();c.drawImage(SENT.body,-SB.ox+10,-SB.oy+230,SB.w,SB.h);c.restore();   /* cuirasse et gorgerin : ouverte en bas, vide */
       c.fillStyle='#04070b';c.beginPath();c.ellipse(0,45,46,7,0,0,TAU);c.fill();c.strokeStyle='rgba(206,228,244,.6)';c.lineWidth=1.4;c.beginPath();c.ellipse(0,45,46,7,0,Math.PI,TAU);c.stroke()},-10,-230,-96,-130,-40,0,-1.5,.1],
  [c=>{c.drawImage(SENT.sword,-SW.ox,-SW.oy,SW.w,SW.h)},-50,-206,-150,-360,-7,1.9,1.9+TAU+1.3,0],
  [c=>limbP(SENT.near,'u')(c),-82,-222,-150,-70,-9,1.7,.15,.05],
  [c=>limbP(SENT.near,'f')(c),-66,-198,-250,-170,-9,2.2,-.25,.07],
  [c=>{c.drawImage(SENT.paul,-SB.ox+70,-SB.oy+252,SB.w,SB.h)},-70,-252,-200,-230,-15,0,-1.0,.03],
  [c=>{c.scale(.95,.95);c.drawImage(SENT.helm.broken,-HM.ox,-HM.oy+32,HM.w,HM.h)},-8,-312,-230,-400,-20,.14,-2.5,0]];
function brokenArmor(c,u){c.save();c.translate(SX,GY);
  /* les jambes et la braconnière restent debout ; la taille est ouverte */
  c.save();c.beginPath();c.rect(-SB.ox,-186,SB.w,200);c.clip();c.drawImage(SENT.body,-SB.ox,-SB.oy,SB.w,SB.h);c.restore();
  c.fillStyle='#04070b';c.beginPath();c.ellipse(-10,-186,47,7,0,0,TAU);c.fill();c.strokeStyle='rgba(206,228,244,.6)';c.lineWidth=1.4;c.beginPath();c.ellipse(-10,-186,47,7,0,0,Math.PI);c.stroke();
  for(const p of PIECES){const d=Math.max(0,u-p[8]),tl=(-p[4]+Math.sqrt(p[4]*p[4]+2*GRAV*Math.max(1,p[5]-p[2])))/GRAV,dd=Math.min(d,tl),q=dd/tl,
      /* posée : un petit rebond qui s'amortit, puis elle ne bouge plus */
      bo=d>tl?-14*Math.abs(Math.sin((d-tl)*11))*Math.exp(-(d-tl)*7):0;
    c.save();c.translate(p[1]+p[3]*dd+(d>tl?p[3]*.12*(1-Math.exp(-(d-tl)*5)):0),p[2]+p[4]*dd+.5*GRAV*dd*dd+bo);c.rotate(lerp(p[6],p[7],q*q*(3-2*q)));p[0](c);c.restore()}
  c.restore()}

/* lambeau de cape bleue aux épaules de l'armure (indice du carton n° 19) : derrière le harnois, il dépasse des deux côtés et entre les jambes ; l'ourlet bouge à peine */
function capeScrap(c,TT){const s1=Math.sin(TT*.8)*3,s2=Math.sin(TT*1.1+1)*2.4;c.save();c.translate(SX,GY);
  const pa=P2(`M-66 -268L50 -268Q70 -230 ${78+s1*.4} -190L${84+s1} -128L${72+s1} -140L${66+s2} -104L${54+s2} -122L${44+s1} -92L30 -118L${14+s2} -96L${2+s1*.6} -124L${-14+s2} -108L-22 -150L${-58+s2*.5} -168L${-78+s1*.5} -150L${-92+s1*.6} -176L-84 -220Q-80 -250 -66 -268Z`);
  tone(c,pa,[-92,-268,180,180],{l:'#3f4f9c',b:'#2a3676',d:'#181f4c',t1:'rgba(150,170,236,.16)',t2:'rgba(6,8,24,.4)',rim:'rgba(196,214,250,.5)'},{seed:91,ang:-1.5,len:26,w:2,n:26,rw:2});
  for(const [x,y,l] of [[78,-134,9],[58,-112,8],[40,-98,10],[8,-102,8],[-70,-158,9],[-88,-172,7]])fillP(c,PP([[x-2.4,y],[x+2.4,y],[x+s1*.2,y+l]]),'rgba(206,229,244,.85)');c.restore()}

/* ---------- état du Veilleur ---------- */
function vState(sg,t){const v={pose:'idle',k:1,opt:{},blockT:-1,dome:0,hits:[]};
  if(sg.script==='entree'){const E=ENT;if(t<E.stop){v.pose='walk';v.opt={dx:lerp(E.walk[2]-PX,0,t/E.stop)}}else if(t>E.guard[0]&&t<E.guard[1]+.4){v.pose='raise';v.k=ez(S01(t,E.guard[0],.35))*(1-ez(S01(t,E.guard[1],.4)))}return v}
  for(const b of sg.beats){const T=b.t,g=GEST[b.k];
    if(g==='tap'&&t>T-K.block[0]&&t<T+K.block[1]){v.pose='block';v.k=S01(t,T-K.block[0],.08);v.blockT=t-(T-K.block[0])-.05}
    if(g==='saut'&&t>T-K.jump[0]&&t<T+K.jump[1]){const u=(t-(T-K.jump[0]))/(K.jump[0]+K.jump[1]);v.pose='idle';v.opt={dy:-K.jump[2]*Math.sin(Math.PI*u),rot:-.07*Math.sin(TAU*u)}}
    if(g==='tenir'){const a=b.from!=null?b.from:T-K.hold,e=b.from!=null?T:T+.35;if(t>a&&t<e+.25){v.pose='hold';v.dome=LB.domeAlpha(t-a)*(1-S01(t,e,.22));v.domeWarn=b.from!=null&&t>T-.5&&t<T}}
    if(g==='relache'){if(t>T-K.charge&&t<T){v.pose='hold';v.charge=S01(t,T-K.charge,K.charge)}else if(t>=T&&t<T+.55){v.pose='cast';v.absorb=S01(t,T,K.absorb)}}}
  if(sg.press!=null){const T=sg.press;if(t>T&&t<T+.45){v.pose='block';v.k=S01(t,T,.08);v.blockT=t-T-.05}
    const Th=T+1.43;if(t>Th&&t<Th+.7){const k=1-S01(t,Th,.7);v.pose='hurt';v.k=k;v.opt={dx:-10*k}}}
  if(sg.contre){const C=sg.contre,Tc=C.t,Th=sg.th,k=C.k;
    if(k==='lance'&&t>Tc&&t<Th+.5){v.pose='counter';v.k=ez(S01(t,Tc,.14))*(1-ez(S01(t,Th+.2,.3)))}
    if((k==='couronne'||k==='eclats')&&t>Tc&&t<Th+.5){v.pose='raise';v.k=ez(S01(t,Tc,.25))*(1-ez(S01(t,Th+.2,.3)))}
    if(k==='orbe'&&t>Tc&&t<Th+.2){v.pose='cast';v.k=1}
    if(k==='talon'&&t>Tc&&t<Tc+.3){v.pose='raise';v.k=ez(S01(t,Tc,.2))*(1-S01(t,Tc+.22,.08))}
    if((k==='foudre'||k==='fin')&&t>Tc&&t<Th+1.0){v.pose='raise';v.k=ez(S01(t,Tc,.4))*(1-ez(S01(t,Th+.6,.4)))}}
  return v}

/* ---------- la scène ---------- */
const cv=document.getElementById('cv'),CX=cv.getContext('2d');
let dpr=1;function fit(){dpr=Math.min(2,window.devicePixelRatio||1);cv.width=960*dpr;cv.height=540*dpr}fit();addEventListener('resize',fit);
let BG=null;
const FOU=LB.foudre.make('255,232,170');
const FL=(()=>{const r=rn(23),a=[];for(let i=0;i<80;i++)a.push([r()*W,r()*560,8+r()*16,.8+r()*1.6,r()*TAU]);return a})();
/* premier plan fixe : les arcs de voûte sont du décor, ils ne suivent ni le resserrement de la caméra ni les secousses (Kevin, 21 déc.) */
let FGA=null;
function mkFG(){return LB.cacheLayer(W,H,q=>{const a=P2('M0 0L0 214L14 214Q34 74 290 0Z'),b=P2('M960 0L960 214L946 214Q926 74 670 0Z');q.save();const u=new Path2D();u.addPath(a);u.addPath(b);q.clip(u);q.drawImage(BG,0,0,W,H);q.restore();
  for(const sd of [1,-1]){q.save();if(sd<0){q.translate(W,0);q.scale(-1,1)}for(let k=0;k<9;k++){const u=k/9+.05,v=1-u,x=v*v*14+2*v*u*34+u*u*290,y=v*v*214+2*v*u*74,l=6+((k*7)%13);fillP(q,PP([[x-2.4,y+1],[x+2.4,y-1],[x+1,y+l]]),'rgba(160,190,210,.6)')}q.restore()}},{k:2})}
function init(){BG=LB.cacheLayer(W,H,drawBG,{k:2});FGA=mkFG();initSent();
  SILD=paintSil(mkc(SIL.w,SIL.h),{H:PO.rest.H,A:PO.rest.A,helm:0,split:0,fx:0,chunkU:null},'#03060b');SILF=paintSil(mkc(SIL.w,SIL.h),{H:PO.rest.H,A:PO.rest.A,helm:0,split:0,fx:0,chunkU:null},'#bfe0f4');LIVE=mkc(SIL.w,SIL.h);
  RFI=mkc(RF.w*2,RF.h*2);RFS=mkc(RF.w*2,RF.h*2);RFG=mkc(RF.w*2,RF.h*2);
  LAND=ROSE.sh.map(f=>({f,p:shardAt(f,99,GRAV)})).filter(L=>L.p.land).sort((a,b)=>a.p.x-b.p.x)}

function render(c,sg,t,TT){
  const part=sg.part,R1S=sg.script==='rage1',R2S=sg.script==='rage2',ULT=sg.script==='ultime',ENS=sg.script==='entree',Th=sg.th,C=sg.contre;
  /* état de la salle */
  let split=part===2?1:0,chunkU=part===2?9:null,hfx=0,shU=part===2?99:-1,moon=part===2?1:0,crackAll=0;
  if(R1S&&t>=Th){split=1;chunkU=t-Th;hfx=1-S01(t,Th,.5);crackAll=S01(t,Th+.02,.3);shU=t-(Th+.35);moon=ez(S01(t,Th+.4,1.4))}
  const night=R2S?ez(S01(t,.3,1.6))*(1-ez(S01(t,Th+.5,1.2))):0;
  const st=pose(sg.keys,t,ENS&&t<ENT.stop+.3?0:TT);st.split=split;st.fx=hfx;st.chunkU=chunkU;
  const v=vState(sg,t);
  const broke=ULT&&t>Th+.12?t-Th-.12:-1;
  /* secousse, caméra */
  let shake=0;for(const b of sg.beats){const g=GEST[b.k];if(t>b.t&&g!=='rien')shake=Math.max(shake,(b.k==='taille'?(b.big?9:6):b.k==='rhold'?0:3)*(1-S01(t,b.t,.3)))}
  if(Th!=null)shake=Math.max(shake,LB.impact.shake(t-Th,C.k==='fin'?1.6:C.k==='foudre'?1.2:1));
  if(sg.press!=null)shake=Math.max(shake,5*(t>sg.press+1.43?1-S01(t,sg.press+1.43,.3):0));
  let z=1;if(Th!=null){const e=t-Th;z+=K.cam.z*(e<0?0:e<K.cam.att?e/K.cam.att:Math.exp(-(e-K.cam.att)/K.cam.dec*3.2))}
  if(ENS){z+=.05*ez(S01(t,ENT.stop,1.6))*(1-ez(S01(t,ENT.pull+.6,1.4)));shake=Math.max(shake,6*(t>ENT.pull?1-S01(t,ENT.pull,.4):0))}
  if(R1S)z+=K.cam.rage*ez(S01(t,R1.close[0],1))*(1-ez(S01(t,R1.open[0],.6)));
  if(R2S)z+=K.cam.rage*ez(S01(t,.3,1.2))*(1-ez(S01(t,2.2,.8)));
  c.save();
  if(z>1.0005){c.translate(455,300);c.scale(z,z);c.translate(-455,-300)}
  if(shake>0)c.translate(Math.sin(TT*91)*shake,Math.cos(TT*73)*shake*.6);
  c.drawImage(BG,0,0,W,H);
  wallCracks(c,split*(R1S?S01(t,Th,.4):1));
  /* fissures de plus : une par figure (rage 2), une par temps (ultime) */
  if(R2S)[0,2,4].forEach((bi,i)=>crk(c,CR[i],S01(t,sg.beats[bi].t-1.1,.4)));
  if(ULT)sg.beats.forEach((b,i)=>crk(c,CR[i],S01(t,b.t,.3),i>2?3.4:2.8));
  banner(c,TT);drips(c,TT);
  /* reflets sur les murs (rage 1) */
  if(R1S){const a=ez(S01(t,1.2,1.2))*(1-S01(t,Th,.25));if(a>0)for(const [x,y,s,f] of [[578,WB,1.5,1],[168,WB-2,.9,0],[800,WB,1.2,1],[916,WB,1,1]]){c.save();c.beginPath();c.rect(0,60,W,WB-60);c.clip();drawRF(c,RFI,x,y,s,f,.34*a);c.restore()}}
  if(moon>0)fillP(c,PP([[250,372],[550,372],[760,470],[60,470]]),'rgba(172,200,222,'+(.12*moon+.1*night)+')');
  /* nuit de lune : la nuit se referme sur la salle, la lune emplit le remplage */
  if(night>0){c.fillStyle='rgba(2,6,16,'+(.5*night)+')';c.fillRect(-40,-40,W+80,H+80);c.save();c.clip(ROSEP);c.fillStyle='rgba(226,238,247,'+(.75*night)+')';c.beginPath();c.arc(RO.x+10,RO.y-6,104+8*night,0,TAU);c.fill();c.restore();
    fillP(c,PP([[300,372],[500,372],[700,H],[40,H]]),'rgba(190,216,236,'+(.1*night)+')')}
  /* ---- ombres et signes au sol ---- */
  sentShadow(c);
  c.save();if(v.opt.dx)c.translate(v.opt.dx,0);watcherShadow(c,moon);c.restore();
  if(ENS)bladeShadow(c,S01(t,ENT.pull+.9,.9),1-S01(t,ENT.pull+3,.8));
  if(night>0){c.save();c.globalAlpha=night;c.translate(250,412);c.scale(1+2.1*night,1+1.5*night);c.translate(-250,-412);fillP(c,SHP,INK(.6));c.restore()}
  const wo={lx:PX+60,ly:GY-140};
  const frontQ=[];   /* dessins à poser devant les personnages */
  for(const b of sg.beats){const T=b.t,k=b.k,real=GEST[k]!=='rien';
    /* signe : ombre de la lame (partie 1) ou givre sur l'ombre du Veilleur (partie 2) */
    if(k==='estoc'||k==='ras'||k==='taille'){const d=K.sign[k],p=S01(t,T-d,d),a=1-S01(t,T,.3);
      if(part===1){if(k==='estoc')bladeShadow(c,p,a);else if(k==='ras')shadowFan(c,p,a);else shadowPool(c,p,a)}
      else if(p>0&&a>0){const bu=S01(t,T,.06)*(1-S01(t,T+.06,.3)),a2=1-S01(t,T+.2,.35);
        if(k==='ras')shadowFan(c,p,a2,1);else if(k==='taille')shadowPool(c,p,a2,1,b.big,bu);
        else{c.save();c.globalAlpha=a2;if(night>0){c.translate(250,412);c.scale(1+2.1*night,1+1.5*night);c.translate(-250,-412)}frostShadow(c,p,bu);c.restore()}}}
    if(k==='ras'){const s=S01(t,T-.13,.26),al=(t>T-.13?1:0)*(1-S01(t,T+.16,.45));if(al>0){frostFan(c,s,al,false);if(s>.5)frontQ.push(()=>frostFan(c,s,al,true))}
      frontQ.push(()=>chips(c,PX-20,GY+2,t-T-.13,{n:10,v:200,s:6,seed:17,floor:GY+8,a0:-2.9,da:1.2}))}
    if(k==='onde'){const u=(t-(T-K.wave))/K.wave;if(u>0&&u<1.3){wave(c,u,false,{h:ULT?1.35:1});frontQ.push(()=>wave(c,u,true,{h:ULT?1.35:1}))}
      frontQ.push(()=>chips(c,MOUND[0]-40,GY-4,t-(T-K.wave),{n:12,v:260,s:8,seed:23,floor:GY+8}))}
    if(k==='ombre'){const ch=T-K.charge,f=T-VX_.act,fx=lerp(648,BALL[0]-6,ez(pg(t,T-K.crawl,f))),inn=Math.max(.12,Math.min(VT.inn,f-ch)),w=t<ch?0:ez(pg(t,ch,ch+inn)),xc=BALL[0]-14;
      /* l'ombre rampe jusque sous la boule et y monte tout entière : ce qui passe le pied de la colonne est happé */
      if(t<f+.04)crawl(c,fx,S01(t,T-K.crawl,.25),0,null,w>0?lerp(fx-200,xc,w):null);
      frontQ.push(()=>{if(w>0&&t<f+.04){const left=1-pg(t,f-.25,f+.04),sw=Math.sin(t*7)*5,bx=xc+2,by=GY+6,C=BALL,wb=34*left+6;
          /* colonne d'ombre torsadée, du sol à la boule */
          const col=new Path2D();col.moveTo(bx-4,by);col.quadraticCurveTo(bx+6+sw,by-34,C[0]-5*left-2,C[1]+10);col.lineTo(C[0]+5*left+2,C[1]+10);col.quadraticCurveTo(bx+wb*.7+sw,by-30,bx+wb,by);col.closePath();
          c.save();c.globalAlpha=w;fillP(c,col,'#05090f');c.strokeStyle='rgba(200,228,244,.7)';c.lineWidth=1.2;c.beginPath();c.moveTo(bx-4,by);c.quadraticCurveTo(bx+6+sw,by-34,C[0]-5*left-2,C[1]+10);c.stroke();
          for(let i=0;i<3;i++){const u=(t*1.8+i/3)%1,y=lerp(by,C[1]+12,u),x=lerp(bx+wb*.45,C[0],u)+sw*(1-u)*Math.sin(u*3);line(c,[[x-6*(1-u)-2,y+3],[x+6*(1-u)+2,y-3]],'rgba(200,228,244,'+(.5*(1-u))+')',1)}c.restore()}
        vortexOmbre(c,t,T,ch,fx)})}
    if(k==='leurre'&&part===2&&!b.eclat){const p=S01(t,T-K.sign.leurre,K.sign.leurre),a=S01(t,T-K.sign.leurre-.35,.35)*(1-S01(t,T+.1,.3)),dx=120*ez(S01(t,T-K.sign.leurre-.35,.4));
      if(a>0){c.save();c.translate(dx,-2);c.globalAlpha=a;fillP(c,SHP,INK(.5));frostShadow(c,p,S01(t,T,.06)*(1-S01(t,T+.06,.3)));c.restore()}
      frontQ.push(()=>chips(c,FAN_P[0],FAN_P[1],t-T,{n:12,v:220,s:7,seed:29,floor:GY+8}))}
    if(k==='leurre'&&b.eclat)frontQ.push(()=>chips(c,FAN_P[0],FAN_P[1],t-T,{n:12,v:220,s:7,seed:29,floor:GY+8}))}
  /* anneau de givre de la ronde (rage 1) : il se referme, on saute */
  if(R1S)for(const b of sg.beats)if(b.k==='rsaut'){const u=(t-(b.t-K.sign.rsaut))/K.sign.rsaut;if(u>0&&u<1.25){const o={O:[PX,GY+6],R:ringR(b.t)-10,inv:1,full:1};wave(c,u,false,o);frontQ.push(()=>wave(c,u,true,o))}}
  /* contre : onde d'ambre au sol */
  if(C&&C.k==='talon'){const Ts=C.t+.3,u=S01(t,Ts,Th-Ts);amberWave(c,[PX+38,GY+4],u,(t>Ts?1:0)*(1-S01(t,Th,.25)))}
  /* ---- rosace : entière (reflets, vitres visées), puis en éclats ---- */
  const front=[];
  if(shU<0){const o={targets:[],lit:[],crackAll};
    for(const b of sg.beats){if(part!==1)break;
      if(b.k==='leurre'){const d=K.sign.leurre,kk=S01(t,b.t-d,d);if(t>b.t-d)o.targets.push({i:b.pane,k:t<b.t?kk:1,a:t<b.t?lerp(.4,1,kk):1-.8*S01(t,b.t,3),w:t<b.t?ez(kk):1-S01(t,b.t,.25),hole:t>=b.t?1-S01(t,b.t+.6,2):0})}
      if(b.k==='renvoi'){const t0=b.t-K.sign.renvoi,kk=S01(t,t0,K.sign.renvoi-.16);if(t>t0)o.targets.push({i:b.pane,k:kk,a:t<b.t?1:1-.8*S01(t,b.t,2),w:t<b.t-.16?ez(kk):1-S01(t,b.t-.16,.2),hole:t>b.t-.16?1-S01(t,b.t+.4,1.5):0})}}
    if(ENS){const x=PX+(v.opt.dx||0);o.hide=PANES.map((q,i)=>1-S01(x,40+((i*5)%13)*12,60))}
    if(R1S){o.hide=PANES.map(()=>0);RING2.forEach((i,j)=>{o.hide[i]=S01(t,R1.detach[0]+j*R1.detach[2],.2)})}
    if(C&&C.k==='couronne')RING2.forEach((i,j)=>{o.lit.push([i,S01(t,C.t+.12+j*.04,.14)*(1-S01(t,Th+.15,.5))])});
    roseX(c,v.pose,v.k,TT,o)}
  else for(const f of ROSE.sh){const p=shardAt(f,shU,GRAV);if(p.still||p.land&&f.yl<GY)drawShard(c,f,p);else front.push([f,p])}
  drawTracery(c);
  chandelier(c,TT);
  /* éclats tombés qui s'allument en cascade (rage 2 : à chaque figure ; ultime : vers l'armure, à chaque temps) */
  const glints=()=>{if(shU<50)return;
    if(R2S)[0,2,4].forEach(bi=>{const t0=sg.beats[bi].t-1.2;LAND.forEach((L,i)=>{const d=t-t0-(1-i/LAND.length)*.6;glint(c,L,d>0?Math.sin(Math.PI*cl(d/.4)):0)})});
    if(ULT)sg.beats.forEach(b=>{LAND.forEach((L,i)=>{const d=t-b.t-(i/LAND.length)*.45;glint(c,L,d>0?Math.sin(Math.PI*cl(d/.35)):0)})});
    for(const b of sg.beats){if(b.k==='leurre'&&b.eclat){const L=LAND[ECL],kk=S01(t,b.t-K.sign.leurre,K.sign.leurre);glint(c,L,t<b.t?ez(kk):1-S01(t,b.t,.2))}
      if(b.k==='renvoi'&&part===2){const L=LAND[ECL],kk=S01(t,b.t-K.sign.renvoi,K.sign.renvoi-.16);glint(c,L,t<b.t-.16?ez(kk):1-S01(t,b.t-.16,.2))}}
    if(C&&C.k==='eclats')SRC.forEach((i,j)=>glint(c,LAND[i],S01(t,C.t+.12+j*.05,.14)*(1-S01(t,Th+.15,.5)),1))};
  /* ---- reflets de la ronde, derrière ---- */
  let rf=null;
  if(R1S&&t>R1.detach[0]-.05){rf=[];const burst=t-Th-.1;
    paintRF(RFI,'idle',1,TT,0,'rfi');
    let sj=-1,sk=0,sT=0;for(const b of sg.beats)if(b.k==='rtap'&&t>b.t-K.sign.rtap&&t<b.t+.45){sj=striker(b.t);sT=b.t;sk=S01(t,b.t-K.sign.rtap,K.sign.rtap)}
    if(sj>=0)paintRF(RFS,t>sT-.14?'counter':'idle',ez(S01(t,sT-.14,.14))*(1-S01(t,sT+.15,.3)),TT,t<sT?ez(sk):1-S01(t,sT,.3),'rfs');
    for(let j=0;j<12;j++){const t0=R1.detach[0]+j*R1.detach[2],u=ez(S01(t,t0,R1.detach[1]));if(u<=0)continue;const s=slot(j,t),P=PANES[RING2[j]].c;
      let x=lerp(P[0],s.x,u),y=lerp(P[1],s.y,u)-60*Math.sin(Math.PI*u)*(1-u),sc=lerp(.26,s.s,u),al=lerp(.5,.86,u),rot=(1-u)*(PANES[RING2[j]].a+Math.PI/2),e=RFI,flip=s.flip;
      if(j===sj){const q=ez(sk),o=1-ez(S01(t,sT+.2,.25));x=lerp(x,PX+136,q*o);y=lerp(y,GY+8,q*o);sc=lerp(sc,.9,q*o);e=RFS;flip=true}
      /* pendant la tenue, la ronde presse le dôme */
      if(t>R1.close[1]&&t<R1.open[0])x+=Math.sin(t*14+j*2)*1.6;
      rf.push({x,y,sc,al,rot,e,flip,j,front:y>GY+4||j===sj,burst})}
    rf.sort((a,b)=>a.y-b.y);
    for(const q of rf)if(!q.front)drawRefl(c,q)}
  /* ---- la Sentinelle ---- */
  let sr={helmW:[SX+NECK[0]-24,GY+NECK[1]-38]};
  if(broke>=0)brokenArmor(c,broke);
  else{capeScrap(c,TT);sr=drawSentinel(c,st);
    if(ENS){chips(c,MOUND[0],MOUND[1]-8,t-ENT.pull,{n:26,v:380,s:12,seed:61,floor:GY+8,life:1.1});chips(c,SX-10,GY-262,t-ENT.stop-.5,{n:12,v:90,s:5,seed:67,a0:0,da:Math.PI,floor:GY+6,life:1.2,g:700})}
    if(night>0){paintSil(LIVE,st,'#040810');c.save();c.globalAlpha=.72*night;c.drawImage(LIVE,SX-SIL.ox,GY-SIL.oy);c.restore()}
    /* givre sur la lame */
    for(const b of sg.beats){const T=b.t;
      if(b.k==='estoc'||(b.k==='leurre'&&part===1))frostTip(c,st,t<T?ez(S01(t,T-.8,.6)):0);
      if(b.k==='taille')cleaver(c,st,t<T?ez(S01(t,T-1.0,.6)):0,b.big)}}
  /* ---- le Veilleur ---- */
  const w2=LB.drawWatcher(c,PX,GY,v.pose,TT,Object.assign({id:1,k:v.k},v.opt));if(w2&&w2.lx!=null){wo.lx=w2.lx;wo.ly=w2.ly}
  if(v.blockT>0)LB.drawBlock(c,PX,GY,v.blockT,.9);
  if(v.dome>0)LB.drawDome(c,PX,GY,{a:v.dome,t:TT,warn:v.domeWarn});
  for(const [f,p] of front)drawShard(c,f,p);
  glints();
  if(rf)for(const q of rf)if(q.front)drawRefl(c,q);
  for(const f of frontQ)f();
  /* ---- chocs des coups ---- */
  for(const b of sg.beats){const T=b.t,u=t-T;
    if(b.k==='estoc'){clash(c,u,[SHIELD[0]+26,SHIELD[1]-8]);chips(c,SHIELD[0]+30,SHIELD[1]-8,u,{n:12,v:240,s:7,seed:11,a0:-1.9,da:2.6,floor:GY+8})}
    if(b.k==='taille'){clash(c,u,[PX+104,GY-88]);chips(c,PX+100,GY-90,u,{n:b.big?34:22,v:b.big?420:320,s:b.big?14:10,seed:13,a0:-2.7,da:2.9,floor:GY+8,life:1})}
    if(b.k==='leurre'&&part===1){const tp=PANES[b.pane].c;chips(c,tp[0],tp[1],u,{n:14,v:150,s:6,seed:31,a0:0,da:TAU,floor:GY+4,life:.9})
      /* appui par erreur : l'éclat se détache à l'appui et revient sur le Veilleur */
      if(sg.press!=null){const d=(t-sg.press)/1.43;if(d>0&&d<1){const q=ez(d),x=lerp(tp[0],PX+14,q),y=lerp(tp[1],GY-64,q)-50*Math.sin(Math.PI*q);ice(c,x,y,t*7,10+16*q,5+7*q,1)}
        chips(c,PX+14,GY-64,t-sg.press-1.43,{n:12,v:220,s:7,seed:37,a0:0,da:TAU,floor:GY+6})}}
    if(b.k==='renvoi'){const P=part===1?PANES[b.pane].c:[LAND[ECL].p.x,LAND[ECL].p.y],t0=T-K.sign.renvoi-.22;
      /* le morceau de givre saute du bouclier vers la vitre (ou l'éclat au sol) */
      {const d=(t-t0)/.22;if(d>0&&d<1)ice(c,lerp(SHIELD[0]+30,P[0],d),lerp(SHIELD[1]-8,P[1],d)-30*Math.sin(Math.PI*d),t*12,9,4,1)}
      /* le coup repart de côté */
      {const d=(t-(T-.16))/.16;if(d>0&&d<1){const x=lerp(P[0],SHIELD[0]+22,d),y=lerp(P[1],SHIELD[1]+(part===1?6:30),d);ice(c,x,y,Math.atan2(SHIELD[1]-P[1],SHIELD[0]-P[0]),14+20*d,5+6*d,1)}}
      clash(c,u,[SHIELD[0]+24,SHIELD[1]+(part===1?6:30)]);chips(c,SHIELD[0]+26,SHIELD[1]+10,u,{n:10,v:220,s:6,seed:19,a0:-1.9,da:2.6,floor:GY+8})}
    if(b.k==='rtap'){clash(c,u,[SHIELD[0]+22,SHIELD[1]]);chips(c,SHIELD[0]+26,SHIELD[1],u,{n:9,v:200,s:6,seed:43,a0:-1.9,da:2.6,floor:GY+8})}
}
  /* lanterne gorgée d'ombre, jusqu'au contre */
  /* ---- contres ---- */
  if(C){const Tc=C.t,k=C.k,e=t-Th,HW=sr.helmW;
    if(k==='lance'){const u=S01(t,Tc+.12,Th-Tc-.12);if(t>Tc+.12&&t<Th)lance(c,[PX+96,GY-70],CHEST,u,1);hitFx(c,e,CHEST,1,1)}
    if(k==='couronne'){const Tr=Th-.24;RING2.forEach((i,j)=>beam(c,PANES[i].c,HW,S01(t,Tr,.2),3,(t>Tr?1:0)*(1-S01(t,Th+.05,.3))));
      if(t>Tc+.1&&t<Tr)beam(c,[wo.lx,wo.ly],[RO.x,RO.y],S01(t,Tc+.1,.12),3,1-S01(t,Tr-.15,.15));hitFx(c,e,HW,1,2)}
    if(k==='eclats'){const Tr=Th-.24;SRC.forEach(i=>beam(c,[LAND[i].p.x,LAND[i].p.y-4],CHEST,S01(t,Tr,.2),3,(t>Tr?1:0)*(1-S01(t,Th+.05,.3))));hitFx(c,e,CHEST,1,3)}
    if(k==='orbe'){const Tl=Tc+.25,A=[wo.lx,wo.ly-26];
      if(t>Tc&&t<Tl){const q=S01(t,Tc,.25);orb(c,wo.lx,wo.ly-26*ez(q),4+12*q,true,1)}
      if(t>=Tl&&t<Th){for(let i=5;i>=0;i--){const u=S01(t-i*.035,Tl,Th-Tl);if(u<=0)continue;const q=1-u,cx=(A[0]+HW[0])/2,cy=Math.min(A[1],HW[1])-150,x=q*q*A[0]+2*q*u*cx+u*u*HW[0],y=q*q*A[1]+2*q*u*cy+u*u*HW[1];orb(c,x,y,16*(1-i*.13),true,i?.5-i*.08:1)}}
      hitFx(c,e,HW,1,4);if(e>0&&e<.6)for(let i=0;i<9;i++){const a=i*.7+.2,d=e*220;c.save();c.translate(HW[0]+Math.cos(a)*d,HW[1]+Math.sin(a)*d*.8+300*e*e);c.rotate(a+e*6);fillP(c,PP([[-7,0],[0,-4],[7,0],[0,4]]),INK(.8*(1-e/.6)));c.restore()}}
    if(k==='talon'){hitFx(c,e,[MOUND[0]-30,MOUND[1]-8],.85,5);chips(c,MOUND[0]-20,MOUND[1]-6,e,{n:30,v:460,s:15,seed:47,a0:-2.9,da:2.6,floor:GY+8,life:1.1});
      const Ts=Tc+.3;clash(c,t-Ts,[PX+38,GY+2])}
    if(k==='foudre'||k==='fin'){const tt=t-Tc;if(tt>0&&tt<K.hit[k]+1.5){FOU.charge(c,tt,[wo.lx,wo.ly],1.2);if(k==='fin')FOU.apotheose(c,tt,K.hit[k],CHEST,GY);FOU.foudre(c,tt,K.hit[k],k==='fin'?CHEST:HW,k==='fin',GY)}
      if(k==='fin')chips(c,CHEST[0],CHEST[1],e,{n:40,v:520,s:13,seed:53,a0:0,da:TAU,floor:GY+8,life:1.2,amb:1})}}
  c.restore();
  /* air : neige, avant-plan, brume, vignette */
  for(let i=0;i<FL.length;i++){const f=FL[i],y=((f[1]+TT*f[2])%560)-10,x=f[0]+Math.sin(TT*.6+f[4])*10;c.fillStyle='rgba(206,224,236,'+(.35+.4*(i%3)/2)+')';c.fillRect(x,y,f[3],f[3])}
  c.drawImage(FGA,0,0,W,H);
  foreP2(c,TT);
  DA.mist(c,438,46,'150,182,206',.14,TT*10);
  DA.vign(c,.55+.2*night)}
/* un reflet de la ronde ; à la réussite il tombe en éclats */
function drawRefl(c,q){if(q.burst>0){const r=rn(q.j*7+3);for(let i=0;i<7;i++){const u=Math.max(0,q.burst-q.j*.03),x=q.x+(r()-.5)*40*q.sc+(r()-.5)*120*u,y0=q.y-r()*90*q.sc,y=Math.min(q.y+4,y0-60*u*r()+.5*GRAV*u*u),s=6+r()*9;if(u<=0){continue}
      ice(c,x,y,y>=q.y+4?.1*(i%2?1:-1):r()*TAU+u*9,s,s*.45,1-S01(u,.9,.9))}
    if(q.burst<q.j*.03+.02)drawRF(c,q.e,q.x,q.y,q.sc,q.flip,q.al,q.rot);return}
  drawRF(c,q.e,q.x,q.y,q.sc,q.flip,q.al,q.rot)}
let ECL=0,SRC=[];

/* ---------- page : plans, horloge, frise des gestes ---------- */
let plan=null,segs=[],total=0,clock=0,last=0,speed=1,paused=false,FZ=null,curSeg=-1;
const $=id=>document.getElementById(id);
function setPlan(id){plan=PLANS.find(p=>p.id===id)||PLANS[0];segs=plan.segs();total=segs.reduce((s,g)=>s+g.len,0);clock=0;curSeg=-1;
  document.querySelectorAll('#plans button').forEach(b=>b.classList.toggle('on',b.dataset.id===plan.id));$('note').innerHTML=plan.note;
  const tl=$('tl');tl.querySelectorAll('b').forEach(e=>e.remove());let off=0;for(const g of segs){for(const b of g.beats){const m=document.createElement('b');m.style.left=((off+b.t)/total*100)+'%';tl.appendChild(m)}
    if(g.th!=null){const m=document.createElement('b');m.className='c';m.style.left=((off+g.th)/total*100)+'%';tl.appendChild(m)}off+=g.len}}
function gestes(g){const L=[];for(const b of g.beats){const k=GEST[b.k],T=b.t;
    if(k==='tap')L.push([T-.12,T+.25,GLAB.tap]);else if(k==='saut')L.push([T-.22,T+.3,GLAB.saut]);else if(k==='rien')L.push([T-.7,T+.25,GLAB.rien]);
    else if(k==='tenir')L.push([b.from!=null?b.from:T-K.hold,b.from!=null?T:T+.35,GLAB.tenir]);else{L.push([T-K.charge,T,GLAB.tenir]);L.push([T,T+.3,GLAB.relache])}}
  if(g.th!=null)L.push([g.contre.t,g.th+.4,'Contre',1]);return L}
function bar(si){const g=segs[si],el=$('bar');el.innerHTML='';g._g=gestes(g);g._g.forEach(x=>{const s=document.createElement('span');s.textContent=x[2];if(x[3])s.className='c';el.appendChild(s);x.el=s});
  const sp=document.createElement('span');sp.className='sp';el.appendChild(sp);
  const sm=document.createElement('small');sm.textContent=(g.part===1?'Partie 1 · heaume entier':'Partie 2 · heaume fendu')+(segs.length>1?' · '+(si+1)+'/'+segs.length:'')+' · frise de planche seulement';el.appendChild(sm);
  for(const [lab,fn] of [['Pause',b=>{paused=!paused;b.classList.toggle('on',paused)}],['Lent',b=>{speed=speed===1?.35:1;b.classList.toggle('on',speed!==1)}]]){const b=document.createElement('button');b.textContent=lab;if(lab==='Pause'&&paused||lab==='Lent'&&speed!==1)b.className='on';b.onclick=()=>fn(b);el.appendChild(b)}}
function locate(T_){let u=((T_%total)+total)%total,i=0;while(i<segs.length-1&&u>=segs[i].len){u-=segs[i].len;i++}const g=segs[i];
  if(g.th!=null&&u>g.th)u=Math.max(g.th,u-K.stop);return[g,u,i]}
function frame(now){const dt=Math.min(.1,(now-last)/1000);last=now;if(!paused&&FZ==null)clock+=dt*speed;
  const T_=FZ!=null?FZ:clock,[g,t,si]=locate(T_);
  if(si!==curSeg){curSeg=si;bar(si)}
  for(const x of g._g)x.el.classList.toggle('on',t>=x[0]&&t<=x[1]);
  $('tl').firstElementChild.style.width=((((T_%total)+total)%total)/total*100).toFixed(1)+'%';
  CX.setTransform(dpr,0,0,dpr,0,0);render(CX,g,t,FZ!=null?FZ:now/1000);
  requestAnimationFrame(frame)}
(function ui(){const el=$('plans');const groups=[...new Set(PLANS.map(p=>p.g))];for(const gname of groups){const l=document.createElement('div');l.className='g';l.textContent=gname;el.appendChild(l);const r=document.createElement('div');r.className='r';el.appendChild(r);
    for(const p of PLANS.filter(p=>p.g===gname)){const b=document.createElement('button');b.textContent=p.label;b.dataset.id=p.id;b.onclick=()=>{FZ=null;setPlan(p.id)};r.appendChild(b)}}})();
window.__seek=(id,s)=>{if(!plan||plan.id!==id)setPlan(id);FZ=s};
(document.fonts&&document.fonts.ready||Promise.resolve()).then(()=>{init();
  /* éclat visé (leurre de l'ultime, éclat renvoyé de la partie 2) : le plus proche de la pointe ; sources du contre des éclats */
  let bd=1e9;LAND.forEach((L,i)=>{const d=Math.abs(L.p.x-400)+(L.f.yl<GY?40:0);if(d<bd){bd=d;ECL=i}});
  for(let i=0;i<9;i++)SRC.push(Math.round((i+.5)/9*(LAND.length-1)));
  setPlan(new URLSearchParams(location.search).get('m')||PLANS[0].id);last=performance.now();requestAnimationFrame(frame)});
