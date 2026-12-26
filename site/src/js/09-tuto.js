/* ---------- écran « Tutoriel » du hub (planche docs/planches/tutoriel.html ; décision docs/decisions/2026-12-22-tutoriel.md) ----------
   Une grande scène jouée dans un décor du jeu, le geste, une phrase, la commande (souris et clavier, doigt ou manette : ce que le joueur a en main),
   puis onze médaillons. Entrées, textes et mémoire : LB.tuto (shared/js/30-tuto.js). Images : site/src/img/*.webp, servies dans site/img/ ; seules celles
   de la scène ouverte sont chargées, le décor est cuit à la taille du canvas. Écran fermé : aucune boucle, canvas vidé.
   Percer et Marteler se jouent dans la cour d'entraînement (cour : son geste, 09-cour-jeu.js) : son décor, son mannequin, un robot appuie aux instants de press.
   TUTO.monte(el) construit et rend la fonction de rendu (langue) ; pas(d) : entrée voisine ; ferme() : arrêt. */
const TUTO=(()=>{
const TAU=Math.PI*2,cl=v=>v<0?0:v>1?1:v,es=v=>{v=cl(v);return v*v*(3-2*v)},lerp=(a,b,u)=>a+(b-a)*u;
/* larg = largeur du monde ; sol = hauteur du sol dans la vue ; vue = hauteur montrée (tel : écran bas) ; dpr = finesse au plus ; r = rayon du feu ; voile, bord : fondu entre deux tours ; sortie : le panneau a fini de glisser (s) */
const T={larg:960,sol:.85,vue:{pc:268,tel:250},dpr:2,r:15,haut:{pont:330,def:262},voile:.85,bord:.25,sortie:.6};
const MUR={x:692,w:147.4,h:193.9,b:71.0};   /* mur de glace : place dans la terrasse (b = ce qui dépasse sous le sol) */
let IMG={};
const image=n=>{let i=IMG[n];if(!i){i=IMG[n]=new Image();i.onload=()=>{fond=null;lance()};i.src='img/'+n+'.webp'}return i};
/* pictogrammes, au trait comme les boutons du hub */
const IC={block:'M8 3.5c5 2 5 15 0 17M12.5 6.5c2.6 3 2.6 8 0 11M20 12h-4M19 6.5l-3 2M19 17.5l-3-2',dodge:'M17 3.5v17M12.5 19.5C6 19 4 14 5.5 8.5M2.8 11.2l2.7-3.4 3.4 2.6',
 riposte:'M4 19.5l6.5-6.5M9 9.5l5.5 5.5M13 11l7-7M20 4h-5M20 4v5',parfait:'M12 2.8l2.2 7 7 2.2-7 2.2-2.2 7-2.2-7-7-2.2 7-2.2z',tot:'M8.5 12h7l1.2 7.5H7.300zM9.500 12l1-2.500h3l1 2.500M10 6.500c-1.500-1.500 1.500-2 0-4M14 6.500c-1.500-1.500 1.500-2 0-4',
 still:'M9 20.500V12c0-5 6-5 6 0v8.500zM10.800 11.500h2.400M4 8.500v2M4 13v2M4 17.500v2M20 8.500v2M20 13v2M20 17.500v2',hold:'M3 19.500c0-19 18-19 18 0zM10 19.500V14c0-3.500 4-3.500 4 0v5.500',release:'M12 12m-3.200 0a3.200 3.200 0 1 0 6.400 0a3.200 3.200 0 1 0-6.400 0M12 5.500V2.500M12 21.500v-3M5.500 12h-3M21.500 12h-3M7.400 7.400L5.300 5.300M18.700 18.700l-2.100-2.100M16.600 7.400l2.100-2.100M5.300 18.700l2.100-2.100',
 jump:'M2.500 19.500H8v-4M21.500 19.500H16v-4M4.500 12C6.500 3 16 3 18.800 10.500M20.800 7.200l-2 3.600-3.700-1.500',lock:'M6.500 11h11v9h-11zM8.500 11V8a3.500 3.500 0 0 1 7 0v3M12 14.500v2',pierce:ENTRAINE.IC.pierce,hammer:ENTRAINE.IC.hammer};
const svg=(d,c)=>'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"'+(c?' class="'+c+'"':'')+'><path d="'+d+'"/></svg>';
/* ---------- scènes ---------- */
const lames=(c,x,y,d,t)=>{if(d<0||d>.3)return;LB.fx.lames(c,x,y,4,14+52*es(d/.12),11,.4,7*(1-d/.3),t||['#3f96bf','#c9f0f2','#fbfff6'])};
const AMB=['#d4501f','#ffb45c','#fff3cf'];
function boule(c,px,py,k,t,r){r=r||T.r;const x=px(k),y=py(k);LB.fx.ruban(c,px,py,Math.max(0,k-.36),k,r/11,t,[[13,'#8e2418',1],[9,'#d4501f',.82],[5,'#ff9a35',.6],[2.4,'#ffe08a',.4]]);LB.fx.foyer(c,x,y,r,t*3,['#8e2418','#d4501f','#ff9a35','#ffe9a8'])}
const ombre=(c,x,y,k)=>LB.watcherShadow(c,x,y,.38*(k==null?1:k));
const V=(c,x,y,p,t,o)=>LB.drawWatcher(c,x,y,p,t,Object.assign({id:77},o));
/* un coup de feu qui arrive de x0 sur la garde, à l'instant ti */
const HX=250,BO=[HX+118,-72];
function coup(c,u,ti,sol,t,x0,y0,vol){vol=vol||.75;const k=(u-ti+vol)/vol;if(k<=0||k>=1)return;const q=v=>v*v*.35+v*.65;boule(c,v=>lerp(x0,BO[0],q(v)),v=>lerp(y0,sol+BO[1],q(v)),k,t)}
/* la Voix et sa vague de larmes, cuites depuis le vrai sort (tools/tuto-voix.js, qui rend ce tableau) : t = instant de l'image depuis le début du sort, m = [x et y dans la planche, largeur, hauteur, x, y au sol] ;
   ta, tb = la vague touche le dôme, l'a passé ; va, vb = sa vitesse avant et après (px/s) */
const LARMES={ta:1.407,tb:2.008,va:536,vb:505,
 vague:{"t":[0.04,0.08,0.12,0.16,0.2,0.24,0.28,0.32,0.36,0.4,0.44,0.48,0.52,0.56,0.6,0.68,0.76,0.84,0.92,1,1.08,1.16,1.24,1.28,1.32,1.36,1.4,1.44,1.48,1.52,1.56,1.6,1.64,1.68,1.72,1.76,1.8,1.84,1.88,1.92,1.96,2,2.04,2.08,2.12,2.16,2.2,2.24,2.28,2.36,2.44,2.52],"k":1.1,"m":[[0,0,60,186,686.4,-164.5],[62,0,101,194,669.1,-164.5],[165,0,109,197,665.5,-166.4],[276,0,117,197,661.8,-166.4],[395,0,125,197,658.2,-165.5],[522,0,133,201,654.5,-169.1],[657,0,141,202,650.9,-169.1],[800,0,149,202,647.3,-168.2],[951,0,157,201,643.6,-167.3],[1110,0,165,201,640,-166.4],[1277,0,173,206,636.4,-170.9],[1452,0,179,207,633.6,-170.9],[1633,0,136,203,656.4,-170],[1771,0,166,203,654.5,-169.1],[1939,0,201,206,653.6,-171.8],[2142,0,309,206,620,-171.8],[2453,0,422,205,554.5,-170],[2877,0,504,207,491.8,-171.8],[3383,0,550,209,442.7,-174.5],[0,211,559,209,411.8,-173.6],[561,211,579,207,360,-171.8],[1142,211,582,212,311.8,-175.5],[1726,211,591,250,260.9,-210],[2319,211,611,256,235.5,-215.5],[2932,211,606,280,240,-237.3],[0,493,633,286,215.5,-242.7],[635,493,660,289,190.9,-245.5],[1297,493,686,289,167.3,-245.5],[1985,493,711,283,144.5,-240],[2698,493,736,278,121.8,-235.5],[0,784,762,294,98.2,-236.4],[764,784,581,304,82.7,-236.4],[1347,784,585,298,59.1,-234.5],[1934,784,590,300,34.5,-232.7],[2526,784,567,295,34.5,-232.7],[3095,784,571,275,10.9,-231.8],[0,1090,575,264,-12.7,-230],[577,1090,579,261,-36.4,-226.4],[1158,1090,581,256,-59.1,-221.8],[1741,1090,538,250,-80.9,-216.4],[2281,1090,539,244,-104.5,-209.1],[2822,1090,542,232,-127.3,-199.1],[3366,1090,517,218,-124.5,-187.3],[0,1356,518,201,-147.3,-171.8],[520,1356,520,202,-171.8,-172.7],[1042,1356,523,201,-195.5,-171.8],[1567,1356,504,201,-200,-170],[2073,1356,480,197,-200,-166.4],[2555,1356,456,188,-199.1,-158.2],[3013,1356,475,182,-200,-155.5],[3490,1356,430,183,-200,-156.4],0]},
 voix:{"t":[0,0.44,0.48,0.52,0.56,0.6,0.66,0.74,0.84,1,1.3],"k":1.35,"m":[[0,0,253,299,670.4,-205.6],[255,0,291,312,639.3,-226.3],[548,0,297,315,631.9,-230.7],[847,0,289,305,635.6,-227],[1138,0,287,302,637.8,-227],[1427,0,288,301,637.8,-227.8],[1717,0,291,301,636.3,-227.8],[2010,0,291,306,634.1,-228.5],[2303,0,289,312,632.6,-230],[2594,0,297,308,631.9,-233.7],[2893,0,295,315,632.6,-236.7]]}};
const garde=(u,a,d)=>u>=a&&u<a+(d||.333);
function colosse(c,u,t,hit){const I=image('colosse');let dx=0,r=0;if(hit!=null&&u>hit){const d=u-hit;dx=26*es(d/.09)*(1-es((d-.25)/.7));r=.05*es(d/.09)*(1-es((d-.25)/.7))}
  const b=1+.006*Math.sin(t*1.7);c.save();c.translate(655+dx,416);c.rotate(r);c.scale(.8,.8*b);c.drawImage(I,-285,-420,590,450);c.restore()}
/* une scène de la cour, à l'instant u ; k : finesse du décor, cuit comme à l'ouverture de la cour */
let CO=null,kc=0;
function dansLaCour(c,S,u,k){if(!COUR_D.pret||k!==kc)COUR_D.cuit(kc=k);const n=Math.round(u*60);if(!CO||CO.g!==S.cour||CO.n>n){COUR.neuf(S.cour,'normal');CO={g:S.cour,n:0}}
  while(CO.n<n){const a=CO.n++/60,b=CO.n/60;for(const [x,y]of S.press){if(a<x&&b>=x)COUR.appui();if(a<y&&b>=y)COUR.lache()}COUR.pas()}COUR.peint(c)}
const quitteCour=()=>{if(CO){CO=null;COUR_D.libere();VEILLE.libere()}};
const SC={
 block:{im:'pont',fixe:1.42,sol:410,cx:385,dur:2.6,press:[[1.22,1.4]],f(c,u,t,ev){const s=410,ti=1.36;ombre(c,HX,s);const a=garde(u,1.22);
   V(c,HX,s,a?'block':'idle',t,{k:cl((u-1.22)/.08)});if(a)LB.drawBlock(c,HX,s,u-1.22,.333);coup(c,u,ti,s,t,860,s-150,.95);
   ev('a',ti,()=>LB.contre.note(HX+114,s-72,s,false));LB.parfait.draw(c)}},   /* même garde et même arrêt qu'en jeu (LB.contre) */
 dodge:{im:'fonderie',fixe:1.36,sol:344,cx:330,dur:2.7,press:[[1.2,1.38]],f(c,u,t){const s=300,ti=1.42,k=es((u-1.2)/.14)*(1-es((u-1.78)/.34)),B={dy:44,s:.8};
   const q=(u-ti+.8)/.8;V(c,HX+14-22*k,s,k>.01?'dodgeSide':'idle',t,{k,recul:48,dx:-26*k,dy:0,rot:0,body:B,glow:.35});
   if(q>0&&q<1){const X=v=>lerp(470,306,v),Y=v=>lerp(60,338,v*v);boule(c,X,Y,q,t,17)}
   const d=u-ti;lames(c,304,336,d,AMB);if(d>0)LB.fx.gerbe(c,304,332,d/.7,18,80,'#ff9a35',9);LB.fx.eclabousse(c,304,344,d/.75,60,44,7)}},
 riposte:{im:'pont',autres:['colosse'],fixe:4.45,sol:410,cx:500,z:1.24,dur:5,press:[[.98,1.12],[1.68,1.82],[2.38,2.52]],f(c,u,t,ev){const s=410,B=[1.1,1.8,2.5],p0=2.95,hit=p0+1.42;colosse(c,u,t,hit);ombre(c,HX,s);
   const i=B.findIndex(b=>garde(u,b-.12)),o=u>=p0&&u<p0+2;V(c,HX,s,o?'orb':i>=0?'block':'idle',t,{k:o?u-p0:cl((u-B[i]+.12)/.08),fx:!o||u<p0+.98});if(i>=0)LB.drawBlock(c,HX,s,u-B[i]+.12,.333);
   for(const b of B){coup(c,u,b,s,t,560,s-215,.62);ev('a'+b,b,()=>LB.contre.note(HX+114,s-72,s,false))}
   const k=(u-p0-.98)/.44;if(k>0&&k<1){const X=v=>lerp(HX+62,600,v),Y=v=>s-150-60*Math.sin(Math.PI*v)+10*v;LB.fx.ruban(c,X,Y,Math.max(0,k-.45),k,1.5,t);LB.fx.foyer(c,X(k),Y(k),19,t*4,['#ffbf4d','#ffe58a','#fffbea'])}
   LB.impact.draw(c,u-hit,[600,s-142],.9,3);LB.parfait.draw(c)}},
 parfait:{im:'pont',autres:['colosse'],fixe:2.06,sol:410,cx:500,z:1.24,dur:4.6,press:[[1.02,1.18],[1.92,2.08]],f(c,u,t,ev){const s=410,B=[1.1,2],p0=2.55,hit=p0+.55;colosse(c,u,t,hit);ombre(c,HX,s);
   const i=B.findIndex(b=>garde(u,b-.08)),o=u>=p0&&u<p0+.9;V(c,HX,s,o?'cast':i>=0?'block':'idle',t,{k:o?1:cl((u-B[i]+.08)/.05)});if(i>=0)LB.drawBlock(c,HX,s,u-B[i]+.08,.333);
   for(const b of B){coup(c,u,b,s,t,560,s-215,.62);ev('a'+b,b,()=>LB.parfait.arret(HX+116,s-76,s,true,true))}
   const k=(u-p0-.2)/.34;if(k>0&&k<1){const X=v=>lerp(HX+58,600,v),Y=v=>s-160-40*Math.sin(Math.PI*v)+18*v;LB.fx.ruban(c,X,Y,Math.max(0,k-.45),k,1.4,t);LB.fx.foyer(c,X(k),Y(k),17,t*4,['#ffbf4d','#ffe58a','#fffbea'])}
   LB.impact.draw(c,u-hit,[600,s-142],.8,3);ev('c',hit,()=>LB.parfait.contre(true));LB.parfait.draw(c)}},
 tot:{im:'pont',fixe:1.7,sol:410,cx:385,dur:3.3,press:[[.7,.82],[1.12,1.24],[1.36,1.48]],f(c,u,t){const s=410,ti=1.62;ombre(c,HX,s);const a=garde(u,.7),h=u>ti&&u<ti+.6,dn=u>1.12&&u<1.62||u>ti&&u<ti+.25,rec=u>=1.03&&u<2.1;
   V(c,HX-14*es((u-ti)/.08)*(1-es((u-ti-.4)/.4)),s,h?'hurt':a?'block':'idle',t,{k:h?1-cl((u-ti)/.6):cl((u-.7)/.08),lanternCol:dn?LB.watcherLanternCol({deny:1}):rec?LB.WATCHER_T.lantern.recover:undefined});
   if(a)LB.drawBlock(c,HX,s,u-.7,.333);const vol=1.05,k=(u-ti+vol)/vol;if(k>0&&k<1)boule(c,v=>lerp(860,HX+26,v*v*.3+v*.7),v=>lerp(s-150,s-78,v),k,t);
   lames(c,HX+22,s-78,u-ti,['#8e2418','#ff9a35','#ffe9a8']);LB.fx.gerbe(c,HX+20,s-78,Math.max(0,(u-ti)/.6),16,80,'#ff9a35',5)}},
 still:{im:'miroirs',autres:['leurre'],fixe:1.5,sol:430,cx:385,dur:2.9,press:[],f(c,u,t){const s=430,ti=1.75,k=(u-.35)/(ti-.35);ombre(c,230,s);V(c,230,s,'idle',t);
   const I=image('leurre'),z=1.5,cell=(n,l)=>[(60+n*130-60)*I.width/910,(l===2?370-62:70+l*140-62)*I.height/440,120*I.width/910,124*I.height/440];
   const d=(n,l,x,y,a)=>{if(!I.width)return;c.save();c.globalAlpha=a;const q=cell(n,l);c.drawImage(I,q[0],q[1],q[2],q[3],x-60*z,y-62*z,120*z,124*z);c.restore()};
   if(k>0&&k<1){const n=Math.floor(t*16)%14;d(n%7,n/7|0,lerp(690,340,k*k*.3+k*.7),lerp(s-190,s-84,k),cl(k*5))}
   else if(k>=1){const e=(u-ti)/.62;if(e<1)d(Math.min(6,Math.floor(e*7)),2,340-24*e,s-84,1)}}},
 hold:{im:'miroirs',autres:['voix','vague'],fixe:2.02,sol:430,cx:455,z:1.1,dur:3.5,press:[[1.32,2.55]],f(c,u,t){const s=430,hx=230,d=.35,e=u-d,L=LARMES,a=u>=1.32&&u<2.55,al=a?LB.domeAlpha(u-1.32):1-es((u-2.55)/.2);
   const im=(n,dx,dy)=>{const I=image(n),P=L[n];if(!I.width)return;let i=P.t.length-1;while(i>0&&P.t[i]>e)i--;const q=P.m[i];if(q&&(n==='voix'||e>=P.t[0]&&e<P.t[i]+.1))c.drawImage(I,q[0],q[1],q[2],q[3],q[4]+dx(e-P.t[i]),s+q[5]+dy,q[2]/P.k,q[3]/P.k)};
   im('voix',()=>3*Math.sin(t*.9),4*Math.sin(t*1.7));ombre(c,hx,s);V(c,hx,s,a?'hold':'idle',t);if(u>=1.32&&al>0)LB.drawDome(c,hx,s,{a:al,t});
   im('vague',v=>e>.62&&e<L.ta-.16?-L.va*v:e>L.tb+.27?-L.vb*v:0,0)}},   /* loin du dôme, la vague glisse entre deux images */
 release:{im:'bois',fixe:2.2,sol:462,cx:400,dur:4,press:[[.8,2.45]],f(c,u,t){const s=462,hx=270,t0=.95,tr=2.45,a=u>=.8&&u<tr,rel=u-tr,C=[hx+96,s-84];ombre(c,hx,s);
   const src=(i,h,w)=>[lerp(700,820,h),s-30-150*w];
   if(u<2)for(let i=0;i<22;i++){const h=(i*.618)%1,w=(i*.377)%1,q=(u-.1-h*.5)/1.05;if(q<=0||q>=1)continue;const x=lerp(860,470,q)+20*Math.sin(q*7+i),y=s-34-150*w+16*Math.sin(q*9+i*2);feuille(c,x,y,q*8+i,.5+.35*w,Math.min(1,q*5,(1-q)*5),i)}
   V(c,hx,s,a?'hold':rel>0&&rel<.7?'counter':'idle',t,{k:rel>0?es(rel/.1)*(1-es((rel-.35)/.35)):1});
   const al=a?LB.domeAlpha(u-.8):1-es(rel/.18);if(u>=.8&&al>0)LB.drawDome(c,hx,s,{a:al,t});
   VX.charge(c,u,{t0,tp:2.1,tr,C,src,seed:7,mat:'leaf',R:21,sillage:'rgba(201,160,80,.6)',puce:(c,x,y,r,z)=>feuille(c,x,y,r,z*1.7,1,Math.round(x*7+z*90)&7),eclate(c,d){const v=d/.45;if(v<1)LB.fx.lames(c,C[0],C[1],6,24+80*es(v*2),12,.3,9*(1-v),['#c9701c','#ffc15a','#fffbea'])}});
   if(rel>0&&rel<1.1){LB.fx.onde(c,C[0]+120*rel,C[1],20+210*rel,20+120*rel,Math.max(.01,cl(rel/.7)),13,['#eba63e','#fff0b8'],1);
     for(let i=0;i<26;i++){const an=-.95+1.5*((i*.618)%1),v=330+360*((i*.377)%1),e=1-Math.exp(-rel*2.4);feuille(c,C[0]+Math.cos(an)*v*e,C[1]+Math.sin(an)*v*e*.7+70*rel*rel,i+rel*11,.5+.4*((i*.51)%1),1-es((rel-.55)/.5),i)}}}},
 /* deux sauts : la crevasse d'un appui, puis le mur de glace, appui tenu et relâché */
 jump:{im:'terrasse',autres:['mur'],sol:410,cx:500,z:1.15,dur:5.2,fixe:1.6,press:[[1.24,1.42],[2.5,3.36]],f(c,u,t){const s=410,X=[[0,262],[1.24,408],[1.94,566],[2.75,618],[3.4,628],[4.12,858],[5.2,925]],i=Math.max(1,X.findIndex(p=>p[0]>u)),x=lerp(X[i-1][1],X[i][1],(u-X[i-1][0])/(X[i][0]-X[i-1][0])),
     j=cl((u-1.28)/.62),J=cl((u-3.4)/.72),h=72*4*j*(1-j)+104*4*J*(1-J),b=(a,d)=>Math.sin(Math.PI*cl((u-a)/d)),ch=es((u-2.5)/.25)*(1-es((u-3.36)/.07)),sq=1-.1*b(1.2,.1)-.13*b(1.88,.2)-.15*ch-.13*b(4.06,.2),e=Math.sin(Math.PI*j)+Math.sin(Math.PI*J);
   const M=image('mur'),mur=n=>{const g=es((u-1.7-.1*n)/.8);if(g>0&&M.width)c.drawImage(M,n*M.width/2,0,M.width/2,M.height,MUR.x,s+MUR.b-MUR.h*g,MUR.w,MUR.h*g)};mur(0);
   if(!(x>424&&x<526))ombre(c,x,s,1-h/130);const saut=d=>LB.fx.neigeSaut(c,u<3.36?x:626,s,u,{t0:2.5,tp:3.05,tr:3.36,seed:3},d);saut(false);V(c,x,s-h,u>2.75&&u<3.4?'idle':'walk',t,{vit:118,anim:{sy:sq,sx:2-sq,capeUp:.5*e,cape:.4*e}});mur(1);
   saut(true);
   for(const [a,px] of [[1.92,566],[4.12,858]]){const d=u-a;if(d>0&&d<.5){c.fillStyle='rgba(235,248,255,'+.8*(1-d/.5)+')';for(let i=0;i<9;i++){const an=-Math.PI*(i+.5)/9;c.beginPath();c.arc(px+Math.cos(an)*(14+90*d),s+Math.sin(an)*(5+44*d),4.5*(1-d/.5)+.6,0,TAU);c.fill()}}}}},
 /* im : le décor de l'entrée encore fermée */
 pierce:{im:'pont',cour:'pierce',fixe:1.75,sol:436,cx:482,z:1.08,dur:4.6,press:[[1.8,1.95]]},
 hammer:{im:'pont',cour:'hammer',fixe:2.6,sol:436,cx:482,z:1.08,dur:5.6,press:Array.from({length:6},(x,i)=>[1.77+i*.21,1.87+i*.21])}};
const VX=LB.vortex.make({rim:a=>'rgba(244,236,192,'+a+')'});
const FE=[['#4f3618','#7a5a28','#c9a050'],['#2e4418','#4f6b26','#9cb45a'],['#5a2f14','#9a5522','#dc9a48']];
function feuille(c,x,y,r,z,a,n){if(a<=0)return;const F=FE[(n%3+3)%3],q=.35+.65*Math.abs(Math.cos(r*1.3));c.save();c.globalAlpha*=cl(a);c.translate(x,y);c.rotate(r);c.scale(z*16,z*16*q);
  c.fillStyle=F[1];c.beginPath();c.moveTo(-1,0);c.quadraticCurveTo(-.2,-.75,1,0);c.quadraticCurveTo(-.2,.75,-1,0);c.fill();c.fillStyle=F[0];c.beginPath();c.moveTo(-1,0);c.quadraticCurveTo(-.2,.75,1,0);c.closePath();c.fill();c.fillStyle=F[2];c.beginPath();c.moveTo(-.7,-.08);c.quadraticCurveTo(-.1,-.55,.8,-.05);c.quadraticCurveTo(0,-.24,-.7,-.08);c.fill();c.restore()}
/* ---------- panneau ---------- */
let el=null,cur=null,raf=0,t0=0,cv=null,cx=null,fond=null,fait={},main='';
const vu=id=>LB.tuto.ouvert(id),enMain=()=>LB.manette.enMain()?'pad':LB.coarse?'tel':'pc';
const CSS=()=>{const U=':root ';return `
${U}#htuto{place-items:center;padding:8px}
${U}#htuto .hsbox{width:min(860px,100%);max-height:calc(100dvh - 16px);padding:20px 34px 24px;gap:0;overflow:visible;display:block;text-align:center}
${U}#htuto h2{padding:0 44px;font-size:30px;line-height:1.1;margin:0 0 12px}
${U}#htList{display:block;overflow:visible;margin:0;padding:0;list-style:none}
.tu-sc{position:relative;aspect-ratio:2.62;margin:0 auto;isolation:isolate}
.tu-sc::before{content:"";position:absolute;inset:-2px;z-index:-1;background:linear-gradient(100deg,color-mix(in srgb,var(--lis) 55%,var(--matter)),var(--lis));clip-path:${LB.FRAME_T.cv}}
.tu-sc canvas{display:block;width:100%;height:100%;clip-path:${LB.FRAME_T.cv}}
.tu-tx{display:grid;justify-items:center;align-content:start;min-height:122px;padding:14px 0 0}
.tu-tx h3{margin:0;font:800 27px/1.1 var(--font-display);letter-spacing:.03em;color:var(--acc);text-shadow:0 2px 0 var(--night)}
.tu-tx p{margin:5px 0 0;font-size:18px;line-height:1.3;color:var(--fg);text-wrap:balance}
.tu-cmd{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:9px;min-height:38px;font:700 17px/1.2 var(--font-display);letter-spacing:.02em;color:var(--fg)}
.tu-cmd b{color:var(--lantern)}
.tu-k{display:inline-flex;align-items:center;gap:8px;flex:none}
.tu-k svg{width:30px;height:34px;fill:none;stroke:var(--lis);stroke-width:1.7;stroke-linejoin:round;stroke-linecap:round;transition:transform .07s}
.tu-k .plein{fill:transparent;stroke:none;transition:fill .07s}
.tu-k kbd{font:700 15px/1 var(--font-display);color:var(--ink);background:var(--lis);padding:7px 13px 9px;clip-path:${LB.FRAME_T.cut};box-shadow:inset 0 -4px 0 rgba(20,24,50,.35);transition:transform .07s,background .07s}
.tu-k kbd.rond{width:32px;height:32px;padding:0;display:grid;place-items:center;border-radius:50%;clip-path:none;font-size:17px}
.tu-k.on kbd{transform:translateY(2.5px);background:var(--lantern);box-shadow:none}
.tu-k.on svg{transform:translateY(2px) scale(.93)}.tu-k.on .plein{fill:var(--lantern)}
.tu-k.non{opacity:.45}
.tu-li{display:grid;grid-template-columns:repeat(11,minmax(0,1fr));gap:7px;margin:12px 0 0}
.tu-li button{all:unset;box-sizing:border-box;position:relative;isolation:isolate;min-height:76px;padding:9px 3px 8px;display:grid;justify-items:center;align-content:center;gap:4px;cursor:pointer;text-align:center;font:700 14px/1.05 var(--font-display);letter-spacing:.01em;color:var(--fg);filter:drop-shadow(0 3px 0 color-mix(in srgb,var(--night) 72%,transparent));transition:transform .07s;-webkit-tap-highlight-color:transparent}
.tu-li button::before,.tu-li button::after{content:"";position:absolute;inset:0;z-index:-2;clip-path:${LB.FRAME_T.cut};background:linear-gradient(100deg,color-mix(in srgb,var(--lis) 62%,var(--matter)),var(--lis))}
.tu-li button::after{z-index:-1;inset:2px 1px 0 0;background:var(--ch-tx) 0 0/260px 84px,var(--matter)}
.tu-li button:active{transform:translateY(2.5px)}
.tu-li svg{width:27px;height:27px;fill:none;stroke:var(--lantern);stroke-width:1.7;stroke-linejoin:round;stroke-linecap:round}
.tu-li button[aria-pressed=true]{color:var(--ink)}.tu-li button[aria-pressed=true] svg{stroke:var(--ink)}
.tu-li button[aria-pressed=true]::after{background:var(--ch-tl) 0 0/260px 84px,var(--lis)}
.tu-li .off{color:color-mix(in srgb,var(--fg) 74%,var(--matter))}.tu-li .off svg{stroke:color-mix(in srgb,var(--lis) 75%,var(--matter));width:21px;height:21px}
.tu-li .off::before{opacity:.42}.tu-li .off::after{background:var(--ch-tx) 0 0/260px 84px,color-mix(in srgb,var(--matter) 45%,var(--night))}
.tu-li button.off[aria-pressed=true]{color:var(--ink)}.tu-li button.off[aria-pressed=true]::after{background:color-mix(in srgb,var(--lis) 78%,var(--matter))}.tu-li button.off[aria-pressed=true] span,.tu-li button.off[aria-pressed=true] svg{color:var(--ink)!important;stroke:var(--ink)}
.tu-li .off span{font-size:11px;letter-spacing:0;color:color-mix(in srgb,var(--fg) 66%,var(--matter))}
.tu-li .off b{font-weight:700;font-size:12.5px;letter-spacing:0;white-space:nowrap}
html.kbd .tu-li button:focus-visible{outline:2px solid var(--lis);outline-offset:3px}
@media (min-width:1500px) and (min-height:800px){${U}#htuto .hsbox{width:1010px;padding:26px 44px 30px}${U}#htuto h2{font-size:36px}.tu-tx{min-height:142px}.tu-tx h3{font-size:32px}.tu-tx p{font-size:21px}.tu-cmd{font-size:20px;margin-top:12px}.tu-li button{min-height:90px;font-size:16px}.tu-li .off span{font-size:12.5px}.tu-li .off b{font-size:14px}.tu-li svg{width:32px;height:32px}}
@media (max-height:520px){${U}#htuto{padding:4px}${U}#htuto .hsbox{width:min(760px,100%);max-height:none;padding:9px 24px 13px}${U}#htuto h2{font-size:21px;margin:0 0 5px}${U}#htuto .hsx{top:0;right:4px}
 .tu-sc{aspect-ratio:auto;height:calc(100dvh - 240px);min-height:112px;width:calc((100dvh - 240px)*3.2);max-width:100%}
 .tu-tx{min-height:87px;padding-top:7px}.tu-tx h3{font-size:21px}.tu-tx p{margin-top:2px;font-size:15.5px;line-height:1.2}.tu-cmd{margin-top:3px;min-height:32px;font-size:15.5px;gap:9px}.tu-k svg{width:25px;height:29px}
 .tu-li{gap:5px;margin-top:5px}.tu-li button{min-height:62px;padding:6px 2px 6px;gap:2px;font-size:11.5px}.tu-li svg{width:22px;height:22px}.tu-li .off svg{width:17px;height:17px}.tu-li .off span{font-size:9.8px}.tu-li .off b{font-size:11.3px}}
`};
const KEY={pc:'<svg viewBox="0 0 24 27"><path class="plein" d="M12 2.500C7.500 2.500 5 5.500 5 9.500V11h7z"/><path d="M12 2.500c4.500 0 7 3 7 7v8c0 4-3 7-7 7s-7-3-7-7v-8c0-4 2.500-7 7-7zM5 11h14M12 2.500V11"/></svg><kbd></kbd>',
 tel:'<svg viewBox="0 0 24 27"><circle class="plein" cx="10" cy="7" r="6"/><path d="M8 17V7.200c0-2.600 3.800-2.600 3.800 0V13l5.200 1.200c1.700.4 2.500 1.500 2.200 3.200l-1 6.600H10L5.200 17.800c-1-1.500.6-2.900 1.900-1.800z"/></svg>',pad:'<kbd class="rond">A</kbd>'};
/* la commande : la touche, le doigt ou le bouton, puis la phrase */
function commande(){const p=el.querySelector('.tu-cmd');main=enMain();p.textContent='';const t=LB.touches.nom('act'),k=document.createElement('span');k.className='tu-k'+(cur==='still'?' non':'');k.setAttribute('aria-hidden','true');k.innerHTML=KEY[main];
  const kb=k.querySelector('kbd:not(.rond)');if(kb)kb.textContent=t;
  const q=document.createElement('span');LB.tuto.cmd(cur,main).split('*').forEach((m,i)=>{m=m.replace('{t}',t);if(i%2){const b=document.createElement('b');b.textContent=m;q.append(b)}else q.append(m)});p.append(k,q)}
function choisir(id){if(cur!==id||!t0){const S=SC[id],garde=[S.im,...(S.autres||[])];IMG=Object.fromEntries(Object.entries(IMG).filter(([n])=>garde.includes(n)));cur=id;t0=0;fait={};fond=null;if(!S.cour)quitteCour()}
  const ok=vu(id),t=ok?LB.tuto.text(id):LB.tuto.ferme(id);el.querySelectorAll('.tu-li button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===id)));
  el.querySelector('h3').textContent=t[0];el.querySelector('.tu-tx p').textContent=t[1];const m=el.querySelector('.tu-cmd');m.hidden=!ok;if(ok)commande();el.querySelector('.tu-go').hidden=!ENTRAINE.vers(id);
  LB.parfait.init({scene:true,cible:()=>[600,268],fixe:LB.motion.reduced});LB.parfait.reset();lance()}
/* décor de la scène, cuit une fois à la taille du canvas ; entrée fermée : la nuit, une lueur froide */
function cuit(S,ok,V){const I=image(S.im);if(!I.complete||!I.width)return null;const f=document.createElement('canvas');f.width=cv.width;f.height=cv.height;const c=f.getContext('2d');c.setTransform(V.k,0,0,V.k,-V.x*V.k,-V.y*V.k);
  c.drawImage(I,0,S.sol-(T.haut[S.im]||T.haut.def),T.larg,I.height*T.larg/I.width);
  if(!ok){const x=V.x+V.w/2,g=c.createRadialGradient(x,S.sol-70,10,x,S.sol-70,190);g.addColorStop(0,'rgba(201,212,240,.17)');g.addColorStop(1,'rgba(201,212,240,0)');c.fillStyle='rgba(9,12,22,.9)';c.fillRect(V.x,V.y,V.w,V.h);c.fillStyle=g;c.fillRect(V.x,V.y,V.w,V.h)}
  return f}
function peint(ts){raf=0;if(!cv||!cv.getClientRects().length)return;if(ENTRAINE.ouvert()){t0=0;CO=null;return lance()}
  const S=SC[cur],ok=vu(cur),fixe=LB.motion.reduced();if(!t0)t0=ts;let u=(ts-t0)/1000;if(fixe)u=S.fixe;else if(u>=S.dur){t0=ts;u=0;fait={};LB.parfait.reset()}const t=fixe?S.fixe:ts/1000;
  const d=Math.min(T.dpr,LB.dpr),w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;fond=null}
  const as=w/h,vw=Math.min(T.larg,(as>3?T.vue.tel:T.vue.pc)*(ok&&S.z||1)*as),k=w/vw,vh=h/k,W={k,w:vw,h:vh,x:Math.max(0,Math.min(T.larg-vw,S.cx-vw/2)),y:S.sol-vh*T.sol};
  const cour=ok&&S.cour;if(!fond&&!cour)fond=cuit(S,ok,W);cx.setTransform(1,0,0,1,0,0);if(cour);else if(fond)cx.drawImage(fond,0,0);else cx.clearRect(0,0,w,h);
  cx.setTransform(k,0,0,k,Math.round(-W.x*k),Math.round(-W.y*k));
  if(cour||ok&&fond){if(cour)dansLaCour(cx,S,u,k);else S.f(cx,u,t,(n,at,f)=>{if(u>=at&&!fait[n]){fait[n]=1;f()}});
    const f=Math.max(1-es(u/T.bord),es((u-S.dur+T.bord)/T.bord));if(f>0&&!fixe){cx.fillStyle='rgba(9,12,22,'+T.voile*f+')';cx.fillRect(W.x,W.y,vw,vh)}}
  else if(!ok)LB.drawWatcher(cx,W.x+vw/2,S.sol,'idle',t,{id:78,ink:'#0b0e19',lamp:0});
  if(ok){if(main!==enMain())commande();el.querySelector('.tu-k').classList.toggle('on',S.press.some(p=>u>=p[0]&&u<p[1]))}
  if(!fixe)lance()}
function lance(){if(!raf&&cv)raf=requestAnimationFrame(peint)}
function rendu(){if(!cur)cur=LB.TUTO_T.ids.find(vu)||LB.TUTO_T.ids[0];const a=document.activeElement,foc=a&&el.contains(a)&&a.dataset.id;
  el.innerHTML='<li><div class="tu-sc"><canvas aria-hidden="true"></canvas><button type="button" class="tu-go"></button></div><div class="tu-tx" aria-live="polite"><h3></h3><p></p><div class="tu-cmd"></div></div><div class="tu-li"></div></li>';cv=el.querySelector('canvas');cx=cv.getContext('2d');fond=null;
  const go=el.querySelector('.tu-go');go.textContent=LB._("Train","S'entraîner");go.addEventListener('click',()=>ENTRAINE.ouvre(cur));   /* la cour d'entraînement (09-cour.js) */
  const L=el.querySelector('.tu-li');for(const id of LB.TUTO_T.ids){const b=document.createElement('button'),ok=vu(id),f=LB.tuto.ferme(id);b.type='button';b.dataset.id=id;
    if(ok)b.innerHTML=svg(IC[id])+'<span>'+LB.tuto.text(id)[0]+'</span>';else{b.className='off';b.innerHTML=svg(IC.lock)+'<span>'+f[2]+'</span><b>'+f[3]+'</b>'}   /* téléphone : trop étroit, « Chapitre N » seul ; la phrase entière est au-dessus */
    b.addEventListener('click',()=>choisir(id));L.append(b);if(id===foc)b.focus({preventScroll:true})}
  choisir(cur)}
return{
  monte(e){el=e;const s=document.createElement('style');s.textContent=CSS();document.head.appendChild(s);addEventListener('resize',lance);rendu();return rendu},
  pas(d){const I=LB.TUTO_T.ids,id=I[(I.indexOf(cur)+d+I.length)%I.length];choisir(id);const b=el.querySelector('[data-id="'+id+'"]');try{b.focus({preventScroll:true})}catch(x){}},
  ferme(){setTimeout(()=>{if(cv&&cv.getClientRects().length)return;if(raf)cancelAnimationFrame(raf);raf=0;t0=0;fond=null;IMG={};if(!ENTRAINE.ouvert())quitteCour();if(cv)cv.width=cv.height=1;LB.parfait.reset()},T.sortie*1000)}};
})();
