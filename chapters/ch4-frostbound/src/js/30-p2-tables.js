/* ---------- phase II, la Sentinelle : toutes les places (unités) et toutes les durées (s) ----------
   Décisions docs/decisions/2026-12-21-c4-p2-sorts.md et -c4-p2-planche-sorts.md ; planche docs/planches/c4-p2-da.html (bouton Après). Le Veilleur est en VX, VY, l'armure soudée au sol en SX. */
const P2G={SX:660,WB:366,                                  /* pieds de l'armure, pied du mur */
  DOOR:{x0:800,x1:928,top:170,gap:862},RO:{x:398,y:200,R:150},   /* porte des archives, rosace */
  bouclier:[VX+82,VY-76],cuirasse:[648,VY-232],motte:[648,VY-6],heaume:[628,VY-318],onde:[640,VY+4],lame:[362,VY-8],
  vitres:[-165,165,-135],voisine:75};                      /* vitres visées par un leurre (degrés), vitre voisine de l'éclat renvoyé */
/* Temps d'un sort. g : geste du joueur (tap, saut, tenir, lacher, rien), le même bouton pour tous ; a : le signe avant l'impact ; arme : l'armure se met en garde ; tete : premier impact d'une figure ;
   suit : écart avec le coup d'avant quand une figure s'enchaîne. Le rythme est le même en partie 2 et dans les trois difficultés. */
const P2S={
  estoc:{g:'tap',a:.9,arme:.95,tete:1.25,suit:1.1},ras:{g:'saut',a:.8,arme:.8,tete:1.25,suit:1.1},leurre:{g:'rien',a:1,arme:.95,tete:1.4,suit:1.2},
  taille:{g:'tenir',a:1,arme:1.15,tete:2.05,suit:2.1,long:.6},onde:{g:'saut',a:.7,arme:1.25,tete:1.5,suit:1.1},ombre:{g:'lacher',a:1.5,arme:1.5,tete:1.9,suit:2.1},
  renvoi:{g:'tap',a:.65,arme:.55,tete:1.2,suit:LB.ECART},retour:{g:'tap',a:.4,arme:.4},
  ronde:{g:'tenir',a:.9,arme:0},rtap:{g:'tap',a:.7,arme:.4},rsaut:{g:'saut',a:.6,arme:.4}};
/* Une figure : deux temps, deux gestes ; [coup, écart depuis le premier] ; c : le contre qui la suit. Le renvoi (Difficile) ferme la figure, au troisième coup ou après, jamais avec un leurre. */
const P2F={
  e:{b:[['estoc',0],['ras',LB.ECART]],c:'lance'},l:{b:[['leurre',0],['estoc',1.2]],c:'couronne'},v:{b:[['estoc',0],['leurre',1.2]],c:'couronne'},
  o:{b:[['ombre',0],['estoc',1.1]],c:'orbe'},t:{b:[['taille',0],['onde',1.1]],c:'talon'},
  O:{b:[['ombre',0],['estoc',1.1],['renvoi',1.1+LB.ECART]],c:'orbe'},r:{b:[['estoc',0],['renvoi',LB.ECART]],c:'lance'}};
/* Les figures de chaque partie (paliers de tirage, 20-p1-logic.js) et le nombre de figures enchaînées, avant et après la rage 1 : comme l'Ancien au C2. Quatre temps au plus, un seul leurre par série ;
   r, l'estoc et son renvoi (Difficile), jamais en tête ni avec un leurre (P2SUIT). En Facile une figure, dans l'ordre écrit. */
const P2R={
  easy:{1:[['e','l','t','o']],2:[['t','v','o','e']]},
  normal:{1:[['e'],['t','l','o','v']],2:[['e','t','l','o','v']]},
  hard:{1:[['e'],['l','O','v','t','r']],2:[['e','l','O','v','t','r']]}};
const P2N={easy:{1:[1],2:[1]},normal:{1:[1,2],2:[2]},hard:{1:[1,2],2:[2]}};
const P2SUIT=(L,x)=>{const B=L.concat(x).flatMap(f=>P2F[f].b.map(b=>b[0])),n=B.filter(k=>k==='leurre').length;return B.length<=4&&n<2&&!(n&&B.includes('renvoi'))&&(x!=='r'||L.length>0)};
/* figures lourdes (LB.repitLourd de plus avant la suivante, contre ou raté) : grande taille, ombre */
const LOURD2='toO';
const P2T={
  pause:{1:1.1,2:.8},rate:.9,                              /* d'un contre à la figure suivante, par partie (planchers du C1) ; après une série manquée */
  debut:1,apres:1.7,traine:2.4,                           /* première figure ; après une rage, la salle finit de tomber ; une scène finie reste à l'image ce temps */
  vue:{tap:1.4,saut:1.4,tenir:1.8,lacher:2,rien:1.4},      /* un appui prend le geste du prochain coup s'il arrive dans ce délai */
  avant:.5,recule:.75,                                     /* du dernier impact au contre ; du retour d'un éclat à la suite */
  contre:{lance:.42,couronne:.9,eclats:.9,orbe:.75,talon:.72,foudre:1.5,fin:1.5},charge:1.2,   /* le contre part, puis touche ; charge de la foudre */
  tir:{lance:[.2,.12],couronne:[.25,.1],orbe:[.2,.25]},     /* tout son corps lance la lumière : il s'arme avant le contre, elle part après (LB.contre.corpsTir) */
  retour:.4,                                               /* un appui sur un leurre : l'éclat revient ce temps après la récupération du geste */
  onde:.7,saut:[.62,78],                                   /* traversée de l'onde ; durée et hauteur du saut */
  geste:{leve:.08,cast:.55,choc:.5},recul:10,
  /* rage 1 : la ronde. tenir de h1 - tenue à h1, puis les coups */
  r1:{h1:3.8,tenue:{easy:.9,normal:1.1,hard:1.1},coups:{easy:[['rtap',4.9],['rtap',5.8],['rtap',6.7]],normal:[['rtap',4.9],['rtap',5.8],['rsaut',6.7],['rtap',7.6]],hard:[['rtap',4.9],['rtap',5.8],['rsaut',6.7],['rtap',7.6]]},
    part:.8,terre:270,presse:172,large:214,ferme:.9,ouvre:.4,reprise:1.5,
    tour:{lent:.7,vite:3.3,pas:.45,frein:.7,des:1.2},          /* la file tourne (radians/s) : avant le tenir, à la fin du tenir, pendant les coups ; temps pour freiner ; départ */
    file:{apres:.15,des:1.47,pas:.045,chute:.72,pose:.45}},
  r2:{b:[['estoc',3],['ras',3.9],['leurre',5.1],['estoc',6.3],['taille',8.4],['onde',9.5]],nuit:[.3,1.6,.5,1.2]},   /* nuit : départ, montée, fin après la foudre, descente */
  ult:{easy:[['taille',3.2],['ombre',5.3],['estoc',6.4]],normal:[['taille',3.2],['onde',4.3],['ombre',6.4],['estoc',7.5],['leurre',8.7],['estoc',9.9]],hard:[['taille',3.2],['onde',4.3],['ombre',6.4],['estoc',7.5],['leurre',8.7],['estoc',9.9]]},
  casse:{eclats:.35,lune:[.05,1.4],pose:3.2},              /* la rosace tombe après le heaume, la lune entre ; les éclats ne bougent plus */
  /* la fin, depuis brise (s après le contre) : la glace rompt, un pas, l'épée plantée, un genou, le salut ; puis l'armure se vide de la tête aux pieds, la cape se pose sur la garde */
  fin:{brise:.12,glace:1,pas:[1.12,1.62],plante:2.08,genou:2.86,salut:[2.86,3.35],heaume:3.62,epl:4.12,bras:4.22,brasl:4.32,buste:4.42,cuisse:4.62,cape:[4.46,5.5],carte:6.5},
  entree:{duree:11.7,marche:3.2,x:-150,arrache:5.6,titre:8.6}};
/* Bruits d'un coup : [son, écart à l'impact (s), hauteur]. Chacun dure le temps de son image. */
const P2B={estoc:[['ombre',-.9],['acier',-.2],['pointe',0]],ras:[['ombre',-.8,1.15],['fauche',-.16]],leurre:[['fend',-.95],['eclats',0]],taille:[['ombre',-1.6,.8],['couperet',-.9],['plaque',-.6],['fend',-.42],['plante',0]],onde:[['plante',-.7],['vagueG',-.6]],ombre:[['rampe',-1.9],['rampe',-1.45,1.1],['ronde',-.95]],
  renvoi:[['fend',-.62,1.3],['pointe',0,1.15]],retour:[['fauche',-.35,1.3]],ronde:[['ronde',-2]],rtap:[['fend',-.65,1.2],['pointe',0]],rsaut:[['vagueG',-.55,1.1]]};
const P2C={fend:[['fracas',0,1.1],['pluie',.4],['plaque',.62,1.3]],epaule:[['fracas',0,1.25],['plaque',.45,.9]],brise:[['fracas',0],['eclats',1],['plaque',1.34,1.1],['plante',1.62,1.05],['plante',2.08,1.2],['plante',2.86,.85],['plaque',4.14,1.15],['armure',4.4],['plaque',4.62,.8],['armure',4.78,.85]]};   /* heaume fendu et rosace qui tombe, épaulière arrachée ; la fin : glace, chaînes, pas, épée, genou, heaume, pièces */
const P2E=[['fend',3.3,1.1],['fend',3.76],['colere2',3.9,.9],['plaque',4.75],['dresse',5.55],['ombre',6.1],['acier',6.9,.85],['ombre',8.35],['acier',8.7,1.05],['plante',10.48]];   /* entrée : [son, instant, hauteur] */
/* ---------- petits outils de dessin de la phase II ---------- */
const O2=(()=>{const S01=(t,a,d)=>cl((t-a)/d),P2=d=>new Path2D(d);
  const PP=pts=>{const p=new Path2D();pts.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath();return p};
  const bbox=pts=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const q of pts){a=Math.min(a,q[0]);b=Math.min(b,q[1]);c=Math.max(c,q[0]);d=Math.max(d,q[1])}return[a,b,c-a,d-b]};
  const lerpA=(a,b,u,dir)=>{let d=b-a;while(d>Math.PI)d-=TAU;while(d<=-Math.PI)d+=TAU;if(dir<0&&d>0)d-=TAU;if(dir>0&&d<0)d+=TAU;return a+d*u};
  return{S01,P2,PP,bbox,lerpA,fillP:(c,p,col)=>{c.fillStyle=col;c.fill(p)}}})();
