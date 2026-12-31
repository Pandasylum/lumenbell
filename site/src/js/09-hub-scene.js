/* ---------- Dessin du hub (planche docs/planches/hub-menus.html, décision docs/decisions/2026-12-21-hub-menus.md) ----------
   Figure (measure), états, étincelle, fil et ronce : 10-hub.js. Ici : ciel, mer de nuages, six tours en volume, rempart en perspective, lumière de la lanterne.
   Une lumière froide (la lune, derrière) et une chaude (la lanterne). Fenêtre du clocher : grise si la tour est éteinte, colorée si elle est allumée ; jamais de lueur à la pointe.
   Fixe cuit en calques par build (nouvelle mise en page) et tours (état changé) ; draw : une image. Collé avant 10-hub.js : ses noms ne servent qu'à l'exécution. */
const HB=(()=>{
const {TAU,cl,ez,lp,rn,mk,lg,poly,B,mx,css,ramp,teinte,lune}=LB.vol,{bloc,trait,fil,rond,moulure}=HUB_P;
const T_={sway:{f:.13,a:5,back:.35,mid:.62,front:1,ciel:.12,fg:1.7},        /* respiration de la caméra : fréquence (rad/s), px (× u), part de chaque plan */
  houle:{f:[.05,.11],a:[.35,.9]},                                          /* mer de nuages : balancement (rad/s) et ampleur (× taille des bouffées) */
  nuages:[[.2,.4,4.2,0],[.62,.52,3,1],[.43,.27,6.5,0]],                       /* nuages du ciel : hauteur (part de l'horizon), largeur (part de W), vitesse, dessin */
  oiseaux:{n:5,every:17,dur:10,size:5,flap:8},                              /* un vol d'oiseaux au loin, de temps en temps */
  voile:[[.1,.5,7,.32],[.3,.6,10,.28],[.52,.75,15,.24]]};                    /* brume qui file sur la mer de nuages : y (part sous l'horizon), largeur, vitesse, opacité */
const PIERRE=['#0a0e1d','#161d33','#2a3452','#4c5a82','#8d9bc4','#dbe3f8'],ARDOISE=['#080b18','#11172b','#212a48','#3d4a73','#7885b2','#c9d3f0'],ROC=['#0b1020','#161d34','#28324f','#46547a','#7685ae','#c3cdeb'];
const MER=['#161e38','#212b4b','#35426a','#5a6a94','#93a2ca','#e3eafb'],LOIN=['#232c4b','#2f3a5d','#445174','#6b789d','#a0abcb','#e4e9f7'];
const MER2=['#10172f','#1f2a50','#3b4a78','#6b7bab','#aebce2','#f1f5ff'];
const ETEINT=['#2c3244','#4e566b','#7b8396'];                               /* fenêtre du clocher éteinte : grise */
const F7=FINS({twr:i=>twr[i]});                                            /* le hub après la fin du Chapitre VII (09-hub-fins.js) */
const S7=SEPT({fins:F7,PIERRE,ROC,MER,MER2,can:(...a)=>can(...a),M:()=>M(),amas:(...a)=>amas(...a),twr:i=>twr[i],fg:()=>fg});   /* la septième tour (09-hub-septieme.js) */
let twrN=null;                                                            /* les six tours, fenêtres éteintes : sa révélation seulement */
let VT=null;                                                              /* demi-tour du Veilleur (LB.watcherTour, shared/js/20-watcher.js) */
let G=null,key='',sky=null,rows=null,twr=null,fg=null,nu=null,vo=null,lan={};
const can=(w,h,draw,k)=>{k=k||D;const e=mk(Math.max(1,Math.round(w*k)),Math.max(1,Math.round(h*k))),c=e.getContext('2d');c.scale(k,k);draw(c);e.w=w;e.h=h;return veille(e)};
/* calque dont le navigateur reprend les pixels : tout est refait à l'image suivante */
const veille=e=>{for(const v of ['contextlost','contextrestored'])e.addEventListener(v,()=>{if(e.width)stale=true});return e};
const M=()=>{if(geo.aff)return{x:geo.mx,y:geo.my,r:geo.mr};const mr=Math.min(W,H)*.21;return{x:W/2,y:geo.hz-mr*.15,r:mr}};
/* ---- nuages peints : des bouffées qui se recouvrent, de la plus haute à la plus basse. Le jour se fond sur leur dos, du côté de la lune ; le ventre se perd dans les suivantes, puis dans la brume. Aucun trait ---- */
/* un cumulus, pied en (x, y) : v = ton du corps, k = force de la lumière, F = couleur de la brume où il se perd ; sans F, son pied s'efface ; fin = 0 pour un modèle recopié en petit */
function amas(c,x,y,w,h,seed,R,v,k,L,F,fin){const r=rn(seed),d=Math.hypot(L[0]-x,L[1]-y)||1,/* banc étiré : bouffées larges et couchées, jour pris par le haut */ long=fin===0?0:cl((w/h-4)/3),ux=(L[0]-x)/d*.85*(1-.65*long),uy=Math.min(-.5-.4*long,(L[1]-y)/d),m=Math.hypot(ux,uy),dx=ux/m,dy=uy/m,N=[],bas=F||css(ramp(R,v*.8)),cime=.28+r()*.44,creux=.15+r()*.7;
  const gros=fin===0?0:cl((h-50)/170),pt_=1-.34*gros,env=u=>{const e=Math.pow(Math.max(0,1-Math.pow(Math.abs(u*2-1),2.4)),.62),a=(u-cime)/.24,b=(u-creux)/.09;return e*(.5+.5*Math.exp(-a*a)-.16*Math.exp(-b*b))},n=fin===0?13:Math.round(Math.max(20,Math.min(lp(20,44,cl((h-24)/50)),12+w/h*9))*(1+gros*.7)*(1-.3*long));
  /* le dos : de petites bouffées serrées sur le contour ; le corps : de plus grosses, dessous */
  for(let i=0;i<n;i++){const u=cl((i-.4+1.8*r())/n),e=env(u),q=h*(.07+.13*e+.09*r()*r())*pt_*(1+.45*long);N.push([x+(u-.5)*w,y-Math.max(q*.3,h*e-q)+(1-gros)*h*.1*r(),q*(1.1+.4*(1-gros)*r()+.2*r())*(1+.75*long),q,1])}
  for(let i=0;i<n*1.3;i++){const u=.06+.88*r(),e=env(u),g=.1+.72*r(),q=h*(.09+.14*e)*(.75+.6*r())*pt_*(1+.3*gros);N.push([x+(u-.5)*w,y-h*e*g,q*(1.12+.36*r())*(1+.75*long),q,(.42+.6*g*g)*(1-.42*gros)])}
  N.sort((a,b)=>a[1]-a[3]*.4-b[1]+b[3]*.4);
  {const g=c.createLinearGradient(0,y-h*.8,0,y+h*.05);g.addColorStop(0,css(ramp(R,v+k*.22)));g.addColorStop(.7,css(ramp(R,v)));g.addColorStop(1,css(F||ramp(R,v*.85)));c.fillStyle=g;c.beginPath();c.moveTo(x-w*.47,y+h*.06);for(let i=0;i<=20;i++)c.lineTo(x+(i/20-.5)*w*.96,y-h*env(i/20)*.8);c.lineTo(x+w*.47,y+h*.06);c.fill()}
  for(const [X,Y,a,b,f] of N){const w0=r()*6,cote=cl(.55+.45*(X-x)/(w*.5)*Math.sign(dx)*Math.min(1,Math.abs(dx)*1.6)),l=k*f*(.45+.55*cote),g=c.createLinearGradient(X+dx*a*.95,Y+dy*b,X-dx*a*.42,Y-dy*b*.7),t1=ramp(R,v+l*.34),t2=F?mx(ramp(R,v*.92),F,.35*cl(1-(y-Y)/h)):ramp(R,v*.86);
    g.addColorStop(0,css(ramp(R,v+l*1.12)));g.addColorStop(.16,css(ramp(R,v+l*.86)));g.addColorStop(.42,css(t1,.94));g.addColorStop(.72,css(t2,.5));g.addColorStop(1,css(t2,0));c.fillStyle=g;const Pt=[],K=fin===0?14:40;
    for(let i=0;i<K;i++){const t=i/K*TAU,q=.94+.13*Math.abs(Math.sin(t*2.5+w0))+(fin===0?0:.06*Math.abs(Math.sin(t*5.5+w0*2)))+.03*Math.sin(t*3+w0);Pt.push([X+Math.cos(t)*a*q,Y+Math.sin(t)*b*q])}LB.vol.trace.lisse(c,Pt,1);c.fill()}
  /* le pied */c.save();if(!F)c.globalCompositeOperation='destination-out';else{c.globalCompositeOperation='source-atop'}
  if(F){c.fillStyle=lg(c,0,y-h*.5,0,y+h*.02,[[0,css(F,0)],[.6,css(F,.45)],[1,css(F,.95)]]);c.beginPath();c.moveTo(x-w*.62,y+h*.3);for(let i=0;i<=20;i++)c.lineTo(x+(i/20-.5)*w*1.2,y-h*Math.min(.5,env(i/20)*.6+.04));c.lineTo(x+w*.62,y+h*.3);c.fill()}
  else{c.fillStyle=lg(c,0,y-h*.42,0,y+h*.06,[[0,'rgba(0,0,0,0)'],[.55,'rgba(0,0,0,.45)'],[1,'#000']]);c.fillRect(x-w,y-h*.42,w*2,h*2)}c.restore()}
/* bande de mer de nuages : rangs de l'arrière vers l'avant ; o = {w,h,z,seed,R,lx,ly,larg,v,k,creux}. creux : la mer se creuse sous la lune, les masses montent sur les bords.
   Au loin, des centaines de petits nuages : quelques modèles peints une fois par bande (NM.formes × NM.jours), recopiés à leur taille, retournés selon le côté de la lune. Devant, chacun est peint. */
const NM={formes:4,jours:[0,.5,1],direct:16,l:6,h:1.5};
function bandeN(c,o){const {w,h,z,R}=o,r=rn(o.seed),kk=c.getTransform().d,K=x=>{const u=1-Math.min(1,Math.abs(o.lx-x)/o.larg);return u*u*(3-2*u)},ton=x=>ramp(R,o.v+.08+.42*o.k*K(x)),force=k=>o.k*(.32+.68*k),A=[];
  for(let y=z*2.2;y<h+z*.6;y+=z*(1.02+r()*.3)){const g=[];for(let x=-z*2+r()*z*3;x<w+z*3;){const b=1-o.creux*K(x)*.24,s=.55+Math.pow(r(),1.6)*1.1,W1=z*(4.2+r()*4)*(.7+.5*s);g.push([x,W1,Math.min(z*2.05,z*(.75+.85*s)*b*(A.length?.85:1)),(r()*9e4|0)+1,r()]);x+=W1*(.4+r()*.34)}g.sort((a,b)=>b[2]-a[2]);A.push([y,g])}
  const G=c.createLinearGradient(o.lx-o.larg,0,o.lx+o.larg,0);for(let j=0;j<=8;j++)G.addColorStop(j/8,css(ton(o.lx+(j/4-1)*o.larg)));
  const lot=A.reduce((n,a)=>n+a[1].length,0)>NM.direct,peint=(W1,h1,s,v,k,L)=>{const e=mk(Math.ceil(W1*1.5*kk),Math.ceil(h1*1.9*kk)),q=e.getContext('2d');q.scale(kk,kk);amas(q,W1*.75,h1*1.6,W1,h1,s,R,v,k,L,null,lot?0:1);return e},pose=(e,x,y,W1,h1)=>c.drawImage(e,x-W1*.75,y-h1*1.6,W1*1.5,h1*1.9);
  const S=[];if(lot)NM.jours.forEach((d,i)=>{S[i]=[];for(let f=0;f<NM.formes;f++)S[i].push(peint(z*NM.l,z*NM.h,o.seed*31+f*97+7,o.v*(.92+.05*f),force(d),[z*NM.l*(1.6-.85*d),-z*9]))});
  /* o.bas(x) : creux de la mer à cet endroit ; le fond uni le suit, chaque nuage descend d'un seul bloc, d'autant que sa partie la plus creusée */
  const bas=o.bas,chute=(x,W1)=>{let m=0;if(bas)for(let i=-4;i<=4;i++)m=Math.max(m,bas(x+i*W1*.105));return m};
  /* le fond uni au-dessus d'un creux : il se pose en huit voiles, son bord se fond dans les nuages du rang d'avant au lieu de les couper */
  const nappe=(y,haut)=>{const B=[];for(let x=0;x<=w+6;x+=6)B.push([x,y+bas(x)]);c.save();c.fillStyle=G;for(let e=0;e<8;e++){c.globalAlpha=1/(8-e);c.beginPath();c.moveTo(0,y+h);for(const [x,d] of B)c.lineTo(x,d+(haut?z*1.1*(e+.5)/8:-z*.9*cl((d-y)/(z*.6))*(7-e)/7));c.lineTo(w+6,y+h);c.closePath();c.fill()}c.restore()};
  for(const [y,g] of A){if(bas)nappe(y,g===A[0][1]);else{c.fillStyle=G;c.fillRect(0,y,w,h);if(g===A[0][1]){c.save();c.globalCompositeOperation='destination-out';c.fillStyle=lg(c,0,y,0,y+z*1.1,[[0,'#000'],[1,'rgba(0,0,0,0)']]);c.fillRect(0,y,w,z*1.1);c.restore()}}g.forEach(([x,W1,h1,s,q],j)=>{const yy=y+z*.3*(j/g.length)+chute(x,W1);if(yy-h1*1.6>h)return;
    if(!lot){const e=peint(W1,h1,s,o.v*(.9+.16*q),force(K(x)),[o.lx-x+W1*.75,o.ly-yy+h1*1.6]);pose(e,x,yy,W1,h1);e.width=0;return}
    const e=S[Math.min(NM.jours.length-1,Math.round(K(x)*(NM.jours.length-1)))][s%NM.formes];if(x>o.lx){c.save();c.translate(x,0);c.scale(-1,1);pose(e,0,yy,W1,h1);c.restore()}else pose(e,x,yy,W1,h1)})}
  S.forEach(a=>a.forEach(e=>{e.width=0}))}
/* banc étiré dans le ciel : sommet peint, base fondue ; il passe devant la lune sans bord coupé */
function bancN(c,x,y,w,h,seed,R,v,k,L){const e=mk(Math.ceil(w*1.3*D),Math.ceil(h*2.4*D)),q=e.getContext('2d');q.scale(D,D);amas(q,w*.65,h*1.7,w,h,seed,R,v,k,[L[0]-x+w*.65,L[1]-y+h*1.7],ramp(R,v));q.globalCompositeOperation='destination-out';
  q.fillStyle=lg(q,0,h*1.05,0,h*1.72,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);q.fillRect(0,h*1.05,w*1.3,h*2);q.fillStyle=lg(q,w*.1,0,w*1.2,0,[[0,'rgba(0,0,0,1)'],[.2,'rgba(0,0,0,0)'],[.8,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);q.fillRect(0,0,w*1.3,h*3);c.drawImage(e,x-w*.65,y-h*1.7,w*1.3,h*2.4);e.width=0}
/* ---- ciel, lune, montagnes ---- */
/* une chaîne de montagnes : des monts à facettes (LB.vol.mont) de tailles inégales, serrés par paquets ; a : l'air qui les sépare de nous, air sa couleur */
function monts(c,[x0,x1],y,h,seed,a,L,R,air){const r=rn(seed),A=[];for(let x=x0-h;x<x1+h;){const g=.45+.75*Math.pow(r(),1.4),w=h*(3.6+2.6*r())*(.55+.6*g);A.push([x+w*.4,w,h*g]);x+=w*(.24+.42*r())}A.sort((p,q)=>q[2]-p[2]);
  const T=k=>'#'+mx(ramp(R||LOIN,k),air||'#7f8db4',a).map(v=>v.toString(16).padStart(2,'0')).join('');for(const [x,w,q] of A)LB.vol.mont(c,x,y-q,w,q*1.15,seed+(x|0),L,{sh:T(.1),mo:T(.42),lit:T(.86),ns:T(.4),nm6:T(.6),nl:T(.9),rim:T(.9)},0,1)}
function ciel(){const hz=geo.hz,m=M(),mg=24;sky=can(W+mg*2,hz+H*.12,c=>{c.translate(mg,0);const h2=hz+H*.12;
  c.fillStyle=lg(c,0,0,0,hz,[[0,'#080c20'],[.34,'#18224a'],[.7,'#3a4a7c'],[.9,'#6a7bab'],[1,'#8d9bc4']]);c.fillRect(-mg,0,W+mg*2,h2);
  /* l'air s'éclaircit autour de la lune, à peine */
  {const g=c.createRadialGradient(m.x,m.y,m.r*.9,m.x,m.y,m.r*2.6);g.addColorStop(0,'rgba(132,152,214,.2)');g.addColorStop(.4,'rgba(120,140,204,.08)');g.addColorStop(1,'rgba(120,140,204,0)');c.fillStyle=g;c.fillRect(-mg,0,W+mg*2,h2)}
  const r=rn(7);for(let i=0;i<190;i++){const x=-mg+r()*(W+mg*2),y=r()*r()*hz*.95,z=r()<.88?1.1:1.9;if(Math.hypot(x-m.x,y-m.y)<m.r*1.1)continue;c.fillStyle=i%7?'#eef0fb':'#ffe9c4';c.globalAlpha=.18+r()*.6;c.beginPath();c.arc(x,y,z*.6,0,TAU);c.fill()}c.globalAlpha=1;
  lune(c,m.x,m.y,m.r,['#fdfbf3','#dfe3ef','#aab4d2','#6f7ca6'],9);
  /* cumulus dressés à l'horizon, de part et d'autre : ils tiennent les bords et laissent la lune seule au milieu ; un banc étiré devant elle */
  const L=[m.x,m.y],CR=['#141b3a','#26315a','#435180','#7b8ab8','#bcc8ea','#f6f7ff'],fd='#7887b4';
  for(const [d,w,h,s,v,k] of [[-4.7,3,1.05,41,.2,.4],[4.9,3,1,43,.2,.4],[-3.2,2.9,1.12,11,.24,.5],[3.1,2.3,.86,37,.24,.5],[-2,1.9,.62,23,.3,.55],[2.05,1.7,.56,31,.3,.55],[-1.3,1.3,.26,47,.38,.5],[1.35,1.2,.26,53,.38,.5]]){const x=m.x+d*m.r;if(x+w*m.r<-mg||x-w*m.r>W+mg)continue;amas(c,x,hz+H*.03,m.r*w,m.r*h,s,CR,v,k,L,fd)}
  bancN(c,m.x-m.r*.62,m.y+m.r*.3,m.r*1.9,m.r*.24,5,CR,.36,.5,L);bancN(c,m.x+m.r*.95,m.y-m.r*.2,m.r*1.5,m.r*.18,11,CR,.36,.5,L);
  monts(c,[-mg,W+mg],hz+H*.034,H*.082,11,.62,L);
  c.fillStyle=lg(c,0,hz-H*.06,0,hz+H*.03,[[0,'rgba(150,164,204,0)'],[1,'rgba(150,164,206,.74)']]);c.fillRect(-mg,hz-H*.06,W+mg*2,H*.18);
  monts(c,[-mg,W+mg],hz+H*.07,H*.06,29,.34,L);
  c.fillStyle=lg(c,0,hz,0,hz+H*.08,[[0,'rgba(128,143,186,0)'],[1,'rgba(128,143,186,.66)']]);c.fillRect(-mg,hz,W+mg*2,H*.12)});sky.mg=mg}
/* « Réveiller le monde » : là où des gens montent, la mer de nuages se creuse au pied de chaque tour, en pente douce, jamais d'un trou découpé. NUE : ce qui se dégage du rocher sous le pied
   (× taille), hauteur des bosses et marge du balancement (× z), largeur dégagée (× taille), pente (× profondeur du creux) */
const NUE={pied:74,bosse:1.3,jeu:1.4,large:40,pente:1.5};let nueP=null;
const creux=(y,z)=>{const L=geo.towers.slice(0,6).filter(q=>y>q.y-2*q.s).map(q=>({x:q.x,d:q.y+NUE.pied*q.s-(y-NUE.bosse*z),l:NUE.large*q.s+NUE.jeu*z,s:q.s})).filter(q=>q.d>.5);
  return L.length?{f:x=>{let m=0;for(const q of L){const u=cl(1-(Math.abs(x-q.x)-q.l)/(NUE.pente*q.d+30*q.s));m=Math.max(m,q.d*u*u*(3-2*u))}return m},max:Math.max(...L.map(q=>q.d))}:null};
/* ---- mer de nuages : une bande par rang, de l'horizon au rempart ; chaque tour sort entre deux bandes ---- */
function mer(){nueP=FIN7.v==='partager';const hz=geo.hz,t=geo.towers,ml=M();let Y=[hz+H*.045];const yb=t[2].y+32*t[2].s,ym=t[1].y+50*t[1].s,yf=t[0].y+62*t[0].s;if(geo.aff){for(const q of t.slice(0,6).sort((a,b)=>a.y-b.y))Y.push(q.y+HUB_T.affiche.nue*q.s);Y=Y.sort((a,b)=>a-b).filter((y,i,a)=>!i||y-a[i-1]>H*.018);const z=Y[Y.length-1];Y.push(z+(H-z)*.5)}else Y.push(yb,lp(yb,ym,.52),ym,lp(ym,yf,.5),yf,yf+(H-yf)*.34,yf+(H-yf)*.7);
  if(nueP)Y.unshift(Math.min(...t.slice(0,6).map(q=>q.y-3*q.s)));   /* la mer continue derrière les tours du fond */
  const zd=y=>Math.max(H*.012,(y-hz)*(geo.aff?.24:.2)),C=Y.map(y=>nueP?creux(y,zd(y)):null);
  rows=Y.map((y,j)=>{const z=zd(y),mg=z*1.6+12,next=Y[j+1]||H,zn=Math.max(H*.012,(next-hz)*(geo.aff?.24:.2)),h=next-y+Math.max(z*4.6,z*1.05+zn*2.5)+(C[j+1]?C[j+1].max:0),   /* descend jusque sous la partie pleine de la bande suivante : pas de trait à son bord bas */
     w=W+mg*2,f=cl((y-hz)/(H-hz));
    const v=lp(.44,.17,Math.pow(f,.6)),e=can(w,h,c=>bandeN(c,{w,h,z,seed:13+j*17,R:teinte(MER2,'#0c1126',.04+.16*f),lx:ml.x+mg,ly:ml.y-y,larg:geo.aff?geo.L*lp(.3,.42,f):W*(.5-.1*f),v,k:lp(.72,.84,f),creux:geo.aff?.9:.5,bas:C[j]&&(x=>C[j].f(x-mg))}),D*(j>4?.7:j>1?.8:1));
    return{e,x:-mg,y:y-z*1.05,w,h,z,at:y,j}});}
/* ---- tours ---- */
const prof=n=>{const h=(n%3)*5;return{h,roof:y=>{const u=cl((-128-y)/(50+h));return 20.5*Math.pow(1-u,1.55)+.7*(1-u)},tip:-178-h}};
const PORTE='M-7.4 -95V-111.5Q-7.4 -120.5 0 -120.5Q7.4 -120.5 7.4 -111.5V-95Z';
const THEME={1:['#b4482a',.34],2:['#2f9a8e',.36],3:['#5f7f33',.4]};      /* matière du toit d'une tour découverte ; les autres gardent la forme et la pierre communes */
function fenetre(c,n,st,eye,R,side){const on=st==='play'||st==='done',col=LB.vol.rgb(LB.CH_COL[n]||'#8a8a9a'),C=on?[mx(col,'#1a0d18',.62),mx(col,'#2a1420',.2),mx(col,'#fff6dc',.45)]:ETEINT;
  for(const s of[-1,1])HUB_P.fente(c,s*12,-96.5,-110,1.35,R,side,on?C:[ETEINT[0],ETEINT[0],ETEINT[1]],n*3+s,s===side?.5:.3,s);HUB_P.baie(c,new Path2D(PORTE),R,side,C,on,eye);return on?col:null}
function tour(t,off){const {n,s,depth}=t,st=off?'done':shown[n],side=t.x<M().x?1:-1,eye=(geo.hz-t.y)/s,D_=430,P=prof(n),brume=(1-depth)*.42,f=a=>teinte(a,'#5d6b93',brume),RP=f(PIERRE),RR=f(ROC),on=st==='play'||st==='done'||st==='soon',th=THEME[n]&&on?THEME[n]:null,RT=f(th?ARDOISE.map((a,i)=>mx(a,mx(th[0],a,.25+.1*i),th[1]*1.6)):ARDOISE);
  const w=130,h=300,e=can(w*s,h*s,c=>{c.scale(s,s);c.translate(w/2,205);
    const roc={seed:50+n*7,w:33,h:88,y:4,n:9,side,R:RR,fond:ramp(teinte(MER,'#101628',.08+.25*depth),.42)};LB.vol.rocher(c,roc);if(FIN7.v==='partager'&&!off)F7.taille(c,n,roc);
    const o={eye,D:D_,side,R:RP},S=Math.sin,at=(a,y,q)=>[S(a)*q,y+Math.cos(a)*q*(y-eye)/D_],K=(v,a)=>css(ramp(RP,v),a);
    /* l'ombre que la tour pose sur son rocher, l'embase à deux ressauts, le fût, son bandeau */
    c.fillStyle='rgba(6,8,22,.4)';c.beginPath();c.ellipse(-side*4,9.5,31,Math.max(2.5,31*(9-eye)/D_),0,0,TAU);c.fill();
    rond(c,{...o,prof:y=>27.5-(8-y)*.08,y0:8,y1:-4.4,hh:6.2,sw:11,seed:n*3+1});moulure(c,o,-4.2,-6.4,27.2);
    rond(c,{...o,prof:y=>21+(y+7)/73*6,y0:-6.4,y1:-85,hh:7.4,sw:11,seed:n*5+3,lum:(a,y)=>{const m=S(a)*side;return(.2+.1*Math.cos(a)+.6*Math.pow(Math.max(0,(m-.1)/.9),1.45))*(1-.5*cl((-y-60)/16))+.05*cl((y+22)/16)}});
    moulure(c,o,-41.6,-44.6,19.1);
    /* meurtrière */HUB_P.fente(c,0,-20,-31,2,RP,side,null,n+31,.36);
    {const A=[],Z=[];for(let i=0;i<=14;i++){const a=-TAU/4+Math.PI*i/14;A.push(at(a,-84.8,23.4));Z.push(at(a,-80.5,15.2))}poly(c,[...A,...Z.reverse()],K(.05))}
    /* les corbeaux : leur nez en pente, leur flanc, l'ombre sous chacun */
    for(let i=0;i<11;i++){const a=(-1.38+i*.276)*(side>0?1:-1),m=S(a)*side,d=.066,g=a>0?-1:1,b=a+g*d,q0=15.4,q1=22.6;poly(c,[at(a-d,-77.5,q0),at(a-d,-84.8,q0),at(a+d,-84.8,q0),at(a+d,-77.5,q0)],K(.05,.6));
      poly(c,[at(b,-78.6,q0),at(b,-84.8,q0),at(b,-84.8,q1),at(b,-82.8,q1)],K(.14+.5*Math.max(0,-g*side)*Math.max(.2,m)));poly(c,[at(a-d,-78.6,q0),at(a-d,-82.8,q1),at(a+d,-82.8,q1),at(a+d,-78.6,q0)],K(.14+.3*Math.max(0,m)));poly(c,[at(a-d,-82.8,q1),at(a-d,-84.8,q1),at(a+d,-84.8,q1),at(a+d,-82.8,q1)],K(.28+.44*Math.max(0,m)))}
    /* la galerie : moulure, parapet, sa main courante, son sol creux vu d'en haut */
    moulure(c,o,-84.6,-86.2,24);rond(c,{...o,prof:y=>23.4,y0:-86.2,y1:-91.6,hh:5.4,sw:7.6,seed:n*7+5});
    const q=24.1,fl=Math.abs(q*(-93-eye)/D_);if(-93>eye){c.fillStyle=K(.62);c.beginPath();c.ellipse(0,-93.2,q,fl,0,0,TAU);c.fill();c.fillStyle=K(.1);c.beginPath();c.ellipse(0,-93.1,q-2.1,fl*.86,0,0,TAU);c.fill();c.fillStyle=K(.34);c.beginPath();c.ellipse(side*2,-92.6,q-4,fl*.7,0,0,TAU);c.fill()}
    /* beffroi */
    rond(c,{...o,prof:y=>15,y0:-92,y1:-122.6,hh:5,sw:7,seed:n*11+7,lum:(a,y)=>{const m=S(a)*side;return(.2+.1*Math.cos(a)+.56*Math.pow(Math.max(0,(m-.1)/.9),1.5))*(1-.45*cl((-y-113)/9))}});const lum=fenetre(c,n,off?'closed':st,eye,RP,side);
    moulure(c,o,-91.4,-93.4,q);
    if(lum){const l=mx(lum,'#fff0cc',.25);/* la lumière sort de la baie : elle s'étale sur l'appui et la main courante, puis meurt sur le parapet et le fût */
      const tache=(x,y,a,b,v)=>{c.save();c.translate(x,y);c.scale(1,b/a);const g=c.createRadialGradient(0,0,0,0,0,a);g.addColorStop(0,css(l,v));g.addColorStop(.45,css(lum,v*.42));g.addColorStop(1,css(lum,0));c.fillStyle=g;c.fillRect(-a,-a,2*a,2*a);c.restore()};
      c.save();c.beginPath();c.rect(-23.6,-94,47.2,60);c.clip();c.globalCompositeOperation='source-atop';tache(0,-92.6,19,5.2,.62);tache(0,-85,17,20,.2);c.restore()}
    /* le toit : sablière, dessous dans l'ombre, bouts de chevrons, ardoises jusqu'à la pointe */
    poly(c,[...Array.from({length:13},(_,i)=>at(-TAU/4+Math.PI*i/12,-122,15.2)),...Array.from({length:13},(_,i)=>at(TAU/4-Math.PI*i/12,-124.6,19.8))],css(ramp(RT,.03)));if(lum)poly(c,[[-7,-121.4],[7,-121.4],[11,-124.2],[-11,-124.2]],css(lum,.24));
    for(let i=0;i<15;i++){const a=-1.5+i*.2143,m=Math.max(0,S(a)*side),y0=-123.8,y1=-125.8;poly(c,[at(a-.034,y0,19.9),at(a-.034,y1,19.9),at(a+.034,y1,19.9),at(a+.034,y0,19.9)],css(ramp(RT,.2+.45*m)))}
    c.save();{const Z=new Path2D(),N=20;for(let i=0;i<=N;i++){const y=lp(P.tip-.6,-127.4,i/N);Z[i?'lineTo':'moveTo'](-P.roof(y)-.35,y)}for(let i=0;i<=16;i++){const a=-TAU/4+Math.PI*i/16,z=at(a,-125,20.9);Z.lineTo(z[0],z[1]+(i%2)*.4)}for(let i=N;i>=0;i--){const y=lp(P.tip-.6,-127.4,i/N);Z.lineTo(P.roof(y)+.35,y)}c.clip(Z)}
    const lT=(a,y)=>{const m=S(a)*side,u=cl((-126-y)/50);return .2+.09*Math.cos(a)+.5*Math.pow(Math.max(0,(m-.08)/.92),1.4)+.06*u-.12*cl((y+130)/5)};
    rond(c,{...o,R:RT,prof:P.roof,y0:-125,y1:P.tip,hh:4,sw:4.8,j:.32,bruit:.16,ecaille:1,seed:n*13+9,lum:lT,fond:.06});c.restore();
    /* le jour de la lune sur les profils qui la regardent, par morceaux */
    const J=mx('#eef3ff','#7e8cb4',brume),V=.5+.3*depth,L=(g,y0,y1,k)=>Array.from({length:k+1},(_,i)=>{const y=lp(y0,y1,i/k);return[side*g(y),y]});
    fil(c,L(P.roof,P.tip+1,-127,14),J,V,.8,n);fil(c,L(()=>14.8,-121,-95,6),J,V*.8,.7,n+2);fil(c,L(()=>23.2,-91,-86.4,2),J,V,.7,n+3);fil(c,L(y=>20.9+(y+7)/73*6,-76,-7,13),J,V*.9,.8,n+4);fil(c,L(()=>27.2,-3,7,3),J,V*.8,.8,n+5);
    /* l'épi : la hampe, l'embout de métal où elle entre, sa bague ; il coiffe la pointe du toit */
    {const M=t=>css(ramp(['#0e1222','#262d42','#4a546c','#7d889e','#b9c2d2','#f2f5fb'],cl(t*(.72+.28*depth)))),y=P.tip,bande=(y0,y1,a,b,v)=>{const X=[-1,-.45,.1,.55,1];X.slice(0,-1).forEach((u,i)=>poly(c,[[side*u*a,y0],[side*X[i+1]*a,y0],[side*X[i+1]*b,y1],[side*u*b,y1]],M(v+[-.12,0,.16,.42][i])))};
      bande(y-3,y-15,.62,.5,.3);bande(y+7,y+.6,2.5,1.45,.3);bande(y+.6,y-4.6,1.45,1.05,.34);bande(y+7.8,y+6.6,2.95,2.85,.4);bande(y+1.2,y-.2,1.95,1.95,.42);bande(y-4.2,y-5.1,1.3,1.25,.44);
      for(const [q,w] of[[y+7.9,2.9],[y+1.35,1.9],[y-4.05,1.25]])trait(c,[[-w,q],[w,q]],'rgba(6,8,20,.6)',.4)}
    {const g=c.createRadialGradient(side*.5,P.tip-16,.1,0,P.tip-15.5,1.5);g.addColorStop(0,'#ffe9b4');g.addColorStop(.5,'#c9a45e');g.addColorStop(1,'#6a4c2a');c.fillStyle=g;c.beginPath();c.arc(0,P.tip-15.5,1.4,0,TAU);c.fill()}
    if(st==='soon'){c.strokeStyle=LB.CH_COL[n];c.lineWidth=1.2;c.stroke(new Path2D(PORTE))}
  });return{e,ox:-w/2*s,oy:-205*s,w:w*s,h:h*s,n,side}}
/* une tour dont l'état n'a pas changé garde son calque */
function tours(){const av=twr||[];twr=geo.towers.map((t,i)=>{const k=t.n===7?RV.on||RV.out:shown[t.n]+(FIN7.v==='partager'?'+':''),a=av[i];if(a&&a.cle===k)return a;const e=t.n===7?k?S7.tour7(t):{}:tour(t);e.cle=k;return e})}
/* ---- rempart : boîte en perspective, point de fuite sous la lune ---- */
let RP=null,AP=null,fgP=false;   /* AP : où le bâton s'appuie ; fgP : rempart peint sans l'ombre du Veilleur */
const poser=(a,ym,yp,k)=>({appui:a,mur:[a[0]-.16*(ym-a[1]),ym],pied:[a[0]-.22*(yp-a[1]),yp],k});
function rempart(){fgP=FIN7.v==='porter';if(geo.aff)return bastion();const vp=geo.vp,hz=geo.hz,top=vp.y,m=Math.max(46*vp.s,40),f=y=>(y-hz)/(top-hz),P3=(X,y,h)=>[W/2+(X-W/2)*f(y),y-h*f(y)],bk=top-m*.62,bb=bk-m*.34,hw=m*.52,hm=m*1.02,r=rn(57),mg=26;
  const DAL=['#141a30','#222b48','#38446a','#5d6c95','#8d9bc3','#cdd7f2'],MUR=['#0a0d1b','#121830','#1e2744','#313d61','#5f6e98','#dfe7fb'];
  /* créneaux : [X0, X1] en repère du bord des pieds */
  const E=[];{const p=m*1.95,l=m*1.18;let X=W/2-Math.ceil((W/2/f(bb)+p)/p)*p-l/2+p*.5;for(;X<W/2+W/2/f(bb)+p;X+=p){const q=(r()-.5)*m*.1;E.push([X+q,X+l+q,hm*(r()<.16?.72:.96+r()*.08),r()<.35])}}
  /* où poser un bâton : contre le merlon le plus proche de l'axe */{const s=vp.s,e=E.reduce((a,b)=>Math.abs((b[0]+b[1])/2-W/2)<Math.abs((a[0]+a[1])/2-W/2)?b:a),x=lp(e[0],e[1],.58);AP=poser(P3(x,bk,e[2]),P3(x,bk,0)[1],P3(x,bk+(top-bk)*.62,0)[1],s*.97)}
  RP={f,P3,bk,m,top,E,hw,rang:[bk,bk+(top-bk)*.42,top-m*.02,top+(H-top)*.62,H+m*.5]};
  const dalles=cb=>{const Y=RP.rang;for(let j=0;j<Y.length-1;j++){const pas=m*1.42,x0=W/2-Math.ceil(W/2/f(bk)/pas+1)*pas+(j%2)*pas*.5;for(let X=x0;X<W/2+W/2/f(bk)+pas;X+=pas){const a=P3(X+1,Y[j],0),b=P3(X+pas-1,Y[j],0),c=P3(X+pas-1,Y[j+1]-1,0),d=P3(X+1,Y[j+1]-1,0);if(b[0]<-60||a[0]>W+60)continue;cb([a,b,c,d],(a[0]+b[0]+c[0]+d[0])/4,(a[1]+c[1])/2,j,X+pas/2)}}};RP.dalles=dalles;
  const y0=Math.floor(bb-hm*1.1);RP.y0=y0;
  fg=can(W+mg*2,H-y0+4,c=>{c.translate(mg,-y0);const q=rn(91);
    /* chemin de ronde */
    const Zg=Math.max(.4,m/62),pier=(p,v,R)=>bloc(c,p,v,q,p[0][0]<W/2?1:-1,R||MUR,Zg);c.fillStyle=css(DAL[0]);c.fillRect(-mg,bk-1,W+mg*2,H-bk+8);
    const s1=bk+(H-bk)*.2,s2=bk+(H-bk)*.42;                                    /* fin de l'ombre du mur, fin de l'ombre des merlons */
    dalles((p,x,y,j)=>{const k=1-Math.min(1,Math.abs(x-W/2)/(W*.62)),v=.28+.4*k+(q()-.5)*.14;pier(p,v,DAL)});
    B(c,null,[-mg,bk,W+mg*2,H-bk],Math.round(W/9),'rgba(196,210,246,.07)',61,.02,m*.5,3);B(c,null,[-mg,bk,W+mg*2,H-bk],Math.round(W/11),'rgba(6,9,22,.15)',67,.02,m*.55,4);
    /* ombre crénelée du parapet, vers nous, le long des fuyantes */
    c.fillStyle='rgba(9,13,32,.62)';c.fillRect(-mg,bk-1,W+mg*2,s1-bk+1);for(const [a,b,h] of E){const e2=lp(s1,s2,h/hm);poly(c,[P3(a,s1-.5,0),P3(b,s1-.5,0),P3(b+m*.03,e2,0),P3(a+m*.03,e2,0)],'rgba(9,13,32,.62)')}
    /* mur : dessus, puis face intérieure en assises */
    const A=W/2/f(bb)+m*2;poly(c,[P3(W/2-A,bb,hw),P3(W/2+A,bb,hw),P3(W/2+A,bk,hw),P3(W/2-A,bk,hw)],css(ramp(MUR,.3)));
    for(let X=W/2-A;X<W/2+A;){const w=m*(.6+q()*.5);pier([P3(X+.6,bb,hw),P3(X+w-.6,bb,hw),P3(X+w-.6,bk,hw),P3(X+.6,bk,hw)],.6+(q()-.5)*.12);X+=w}
    const face=(X0,X1,h0,h1,ch)=>{const F=f(bk),x0=P3(X0,bk,0)[0],x1=P3(X1,bk,0)[0],ya=bk-h0*F,yb=bk-h1*F;c.save();c.beginPath();if(ch){c.moveTo(x0,ya);c.lineTo(x0,yb+4);c.lineTo(x0+5,yb);c.lineTo(x1-9,yb);c.lineTo(x1,yb+8);c.lineTo(x1,ya)}else c.rect(x0,yb,x1-x0,ya-yb);c.clip();c.fillStyle=css(MUR[0]);c.fillRect(x0,yb,x1-x0,ya-yb);
      const hh=m*.255*F;let i=0;for(let y=ya;y>yb-1;y-=hh,i++){let x=x0-(i%2)*m*.3-q()*m*.2;while(x<x1){const w=m*(.42+q()*.36),k=1-Math.min(1,Math.abs(x-W/2)/(W*.7)),v=.2+.16*k+(q()-.5)*.13;pier([[Math.max(x,x0)+.5,y-hh+.5],[Math.min(x+w,x1)-.5,y-hh+.5],[Math.min(x+w,x1)-.5,y-.5],[Math.max(x,x0)+.5,y-.5]],v+.03);x+=w}}c.restore()};
    face(W/2-A,W/2+A,0,hw);c.fillStyle='rgba(5,7,18,.5)';c.fillRect(-mg,bk-3,W+mg*2,3.4);
    /* arête du mur, éclairée */
    {const y=P3(0,bk,hw)[1],n=Math.round(W/26);fil(c,Array.from({length:n+1},(_,i)=>[-mg+(W+mg*2)*i/n,y+(q()-.5)]),[223,231,251],.75,1.2,5)}
    /* merlons : flanc vers l'axe (pris par la lune), face, dessus */
    const ord=[...E].sort((a,b)=>Math.abs((b[0]+b[1])/2-W/2)-Math.abs((a[0]+a[1])/2-W/2));
    for(const [a,b,h,ch] of ord){const g=(a+b)/2<W/2,X=g?b:a,k=1-Math.min(1,Math.abs(X-W/2)/(W*.8));
      const vis=g?b<W/2:a>W/2;if(vis){const S=[P3(X,bk,hw),P3(X,bk,h-(ch&&g?m*.12:0)),P3(X,bb,h),P3(X,bb,hw)];poly(c,S,css(ramp(MUR,.3)));const bi=(u,v)=>[lp(lp(S[0][0],S[3][0],u),lp(S[1][0],S[2][0],u),v),lp(lp(S[0][1],S[3][1],u),lp(S[1][1],S[2][1],u),v)];for(let i=0;i<3;i++)pier([bi(0,(i+1)/3-.02),bi(1,(i+1)/3-.02),bi(1,i/3+.02),bi(0,i/3+.02)],.5+.18*k+(q()-.5)*.12)}
      face(a,b,hw,h,ch);
      const T0=[P3(a,bb,h),P3(b,bb,h),P3(b-(ch?m*.15:0),bk,h),P3(a+(ch?m*.08:0),bk,h)];pier(T0,.64+.1*k);fil(c,Array.from({length:6},(_,i)=>[lp(T0[3][0],T0[2][0],i/5),lp(T0[3][1],T0[2][1],i/5)+(q()-.5)*.8]),[238,243,255],.55+.35*k,1.2,Math.abs(a|0)%89+3)}
    /* bord proche du chemin de ronde */
    c.fillStyle=lg(c,0,H-m*.16,0,H,[[0,'rgba(6,8,20,0)'],[1,'rgba(6,8,20,.7)']]);c.fillRect(-mg,H-m*.2,W+mg*2,m*.3);
    /* ombre du Veilleur : la lune est derrière lui, elle vient vers nous */
    if(FIN7.v==='porter')return;const S=vp.s;c.fillStyle='rgba(7,10,26,.6)';c.beginPath();c.moveTo(vp.x-26*S,top-1);c.quadraticCurveTo(vp.x-6*S,top-6*S,vp.x+20*S,top-1);c.lineTo(vp.x+34*S,H+4);c.lineTo(vp.x-48*S,H+4);c.closePath();c.fill();c.beginPath();c.ellipse(vp.x-3*S,top+1,34*S,5*S,0,0,TAU);c.fill()});fg.mg=mg;lan={}}
/* lumière de la lanterne : dalles du sol et pierres du mur, selon le côté où il se tourne */
function chaude(fc){if(lan[fc])return lan[fc];const vp=geo.vp,S=vp.s,x=vp.x+fc*60*S,R=RP.m*3.1,y0=RP.y0;
  return lan[fc]=Object.assign(can(R*2,H-y0,c=>{c.translate(R-x,-y0);const A=[];RP.dalles(p=>A.push(p));sur(c,A,()=>flaque(c,x,RP.top,R*.98,R*.42,.5));
    /* mur et merlons */
    const w0=RP.P3(0,RP.bk,RP.hw)[1],Q=[[[x-R,w0],[x+R,w0],[x+R,RP.bk],[x-R,RP.bk]]];for(const [a,b,h] of RP.E){const p=RP.P3(a,RP.bk,h),z=RP.P3(b,RP.bk,RP.hw);Q.push([[p[0],p[1]+2],[z[0],p[1]+2],z,[p[0],z[1]]])}sur(c,Q,()=>flaque(c,x,RP.bk-RP.m*.6,R*.86,R*.7,.36))}),{x:x-R,y:y0})}
/* ---- composition d'affiche (grand écran en largeur, HUB_T.affiche ; décision docs/decisions/2026-12-22-hub-affiche.md) : le rempart devient un bastion rompu, à gauche ---- */
/* bastion rompu : boîte de pierre vue en perspective, dessus dallé, flanc tourné vers la lune, face à l'ombre. X en repère du bord des pieds, f profondeur (1 = pieds) */
const DAL2=['#0d1226','#1a2241','#2f3b61','#53628e','#8f9cc6','#dde5fa'],MUR2=['#070914','#0e1328','#1a2241','#303c62','#6d7ba8','#e3eafc'];
let RP2=null;
function bastion(){const vp=geo.vp,hz=geo.hz,S=vp.s,vx=geo.mx,Yp=vp.y,m=46*S,mg=26,P=(X,f,h)=>[vx+(X-vx)*f,hz+(Yp-hz-(h||0))*f];
  const F=[.86,.905,.95,1,1.055,1.12],X1=vp.x+150*S,bord=F.map((f,i)=>X1+[-18,10,-4,22,2,14][i]*S*.8);
  const Xg=vx-(vx+60)/F[0]-m,pas=m*1.35;
  /* dalles : cb(quadrilatère, x, y, rangée) */
  const dalles=cb=>{for(let j=0;j<F.length-1;j++){const xe=Math.min(bord[j],bord[j+1])+(j%2?6:-4)*S;for(let X=X1-Math.ceil((X1-Xg)/pas)*pas-(j%2)*pas*.5;X<xe;X+=pas){const z=Math.min(X+pas,xe);if(z-X<pas*.16)continue;const p=[P(X+1.2,F[j]),P(z-1.2,F[j]),P(z-1.2,F[j+1]),P(X+1.2,F[j+1])];p[2][1]-=1.4;p[3][1]-=1.4;if(p[1][0]<-60)continue;cb(p,(p[0][0]+p[1][0]+p[2][0]+p[3][0])/4,(p[0][1]+p[2][1])/2,j)}}};
  const y0=Math.floor(P(0,F[0],78*S)[1]-8);RP={y0};RP2={P,F,dalles,m,S,bord,y0};
  fg=can(W+mg*2,H-y0+4,c=>{c.translate(mg,-y0);const q=rn(91),h0=30*S,fB=F[0],fA=F[0]-.055;
    const Zg=Math.max(.4,S*.62),pier=(p,v)=>bloc(c,p,v+.03,q,1,MUR2,Zg),pan=(L,v)=>poly(c,L,css(ramp(MUR2,v)));
    /* pan de pierre entre deux abscisses, de profil (flanc) : assises en perspective */
    const flanc=(X,f0,f1,hb,ht,v0)=>{pan([P(X,f0,hb),P(X,f0,ht),P(X,f1,ht),P(X,f1,hb)],.2);const rg=Math.max(1,Math.round(Math.abs(ht-hb)/(13*S)));for(let i=0;i<rg;i++){const a=lp(hb,ht,i/rg),b=lp(hb,ht,(i+1)/rg),nn=Math.max(1,Math.round((f1-f0)/.05)),L=[0];for(let j=1;j<nn+(i%2);j++)L.push((j-(i%2)*.5)/nn);L.push(1);for(let j=0;j<L.length-1;j++){const u=lp(f0,f1,L[j]),w=lp(f0,f1,L[j+1]);pier([P(X,u,b),P(X,w,b),P(X,w,a),P(X,u,a)],v0-.12+(q()-.5)*.12)}}};
    const face=(Xa,Xb,f,hb,ht,v)=>{pan([P(Xa,f,hb),P(Xa,f,ht),P(Xb,f,ht),P(Xb,f,hb)],.07);const hh=11*S,rg=Math.max(1,Math.round(Math.abs(ht-hb)/hh));for(let i=0;i<rg;i++){const a=lp(hb,ht,i/rg),b=lp(hb,ht,(i+1)/rg);for(let X=Xa-(i%2)*m*.26;X<Xb;){const w=m*(.42+q()*.34),u=Math.max(X,Xa),z=Math.min(X+w,Xb);X+=w;if(z-u<2)continue;const p=[P(u+.8,f,b),P(z-.8,f,b),P(z-.8,f,a),P(u+.8,f,a)];p[2][1]-=.6;p[3][1]-=.6;pier(p,v+(q()-.5)*.1)}}};
    const deb=pt=>{c.beginPath();pt.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath()};
    /* parapet du fond : muret puis merlons, le dernier est cassé */
    const Xm=bord[0]-58*S,M=[];for(let X=Xm-64*S,i=0;X>Xg-m;X-=112*S,i++)M.push([X,X+64*S,i===0?46*S:70*S+(q()-.5)*5*S,i===0]);
    {const [a,,h]=M[1],x=a+40*S;AP=poser(P(x,fB,h),P(x,fB,0)[1],P(x,F[1]+.012,0)[1],S*.95)}
    deb([P(Xg,fA,h0),P(Xm,fA,h0),P(Xm,fB,h0),P(Xg,fB,h0)]);c.fillStyle=css(ramp(MUR2,.3));c.fill();
    /* dalles de couvrement du muret */const couvre=(a,b,h,v)=>{for(let X=a;X<b-2;){const w=m*(.6+q()*.35),z=b-X-w<m*.3?b:Math.min(b,X+w);pier([P(X+.8,fA,h),P(z-.8,fA,h),P(z-.8,fB,h),P(X+.8,fB,h)],v+(q()-.5)*.1);X=z}};couvre(Xg,Xm,h0,.6);
    face(Xg,Xm,fB,0,h0,.2);flanc(Xm,fA,fB,0,h0,.72);
    
    for(const [a,b,h,brk] of M.reverse()){const t=[P(a,fA,h),P(b-(brk?20*S:0),fA,h),P(b-(brk?24*S:0),fB,h),P(a,fB,h)];
      if(brk){flanc(b-22*S,fA,fB,h0,h,.7);face(a,b-22*S,fB,h0,h,.22);pier([P(b-21*S,fA,h0+8*S),P(b-7*S,fA,h0+7*S),P(b-7*S,fB,h0+7*S),P(b-21*S,fB,h0+8*S)],.62);pier([P(b-21*S,fB,h0+8*S),P(b-7*S,fB,h0+7*S),P(b-5*S,fB,h0),P(b-21*S,fB,h0)],.24)}
      else{flanc(b,fA,fB,h0,h,.7);face(a,b,fB,h0,h,.22)}
      pan(t,.4);{const xm=brk?.5:.44+.14*q(),g=(u,k)=>[lp(t[0][0],t[1][0],u)+k,t[0][1]],e=(u,k)=>[lp(t[3][0],t[2][0],u)+k,t[3][1]];pier([t[0],g(xm,-.6),e(xm,-.6),t[3]],.66);pier([g(xm,.6),t[1],t[2],e(xm,.6)],.74)}
      {const L=[t[3]];for(let i=1;i<=5;i++)L.push([lp(t[3][0],t[2][0],i/5),t[3][1]+(q()-.5)*1.2]);const z=P(brk?b-22*S:b,fB,h0);for(let i=1;i<=3;i++)L.push([lp(t[2][0],z[0],i/3),lp(t[2][1],z[1],i/3)]);fil(c,L,[238,243,255],.85,1.5,Math.abs(a|0)%97+3)}}
    /* dessus du bastion, dalle par dalle, plus clair vers le bord (côté lune) */
    deb([P(Xg,F[0]),...F.map((f,i)=>P(bord[i],f)),P(Xg,F[5])]);c.fillStyle=css(DAL2[0]);c.fill();
    dalles((p,x,y,j)=>{const k=cl((x-0)/(P(X1,1)[0]))*.34;bloc(c,p,.24+k+(q()-.5)*.13,q,1,DAL2,Zg)});
    /* ombres : les merlons (la lune est derrière, à droite : elles filent vers nous et vers la gauche), puis le Veilleur */
    c.save();deb([P(Xg,F[0]),...F.map((f,i)=>P(bord[i],f)),P(Xg,F[5])]);c.clip();
    const om='rgba(8,11,28,.55)',dc=(X,f)=>P(X-(f-F[0])*560*S,f);
    poly(c,[P(Xg-200*S,F[0]),P(Xm,F[0]),dc(Xm,F[0]+.03),dc(Xg-200*S,F[0]+.03)],om);for(const [a,b,h] of M)poly(c,[dc(a,F[0]+.029),dc(b,F[0]+.029),dc(b,F[0]+.03+h/S*.0011),dc(a,F[0]+.03+h/S*.0011)],om);
    B(c,null,[0,P(0,F[0])[1],P(X1,1)[0],P(0,F[5])[1]-P(0,F[0])[1]],70,'rgba(8,11,26,.16)',67,.02,m*.7,4);B(c,null,[P(X1,1)[0]*.4,P(0,F[0])[1],P(X1,1)[0]*.6,P(0,F[5])[1]-P(0,F[0])[1]],46,'rgba(206,218,250,.1)',61,.02,m*.6,3);
    if(FIN7.v!=='porter'){c.fillStyle='rgba(7,10,26,.6)';c.beginPath();c.moveTo(vp.x-24*S,vp.y-2);c.lineTo(vp.x+24*S,vp.y-2);c.lineTo(vp.x-34*S,P(0,F[5])[1]+4);c.lineTo(vp.x-120*S,P(0,F[5])[1]+4);c.closePath();c.fill();c.beginPath();c.ellipse(vp.x-2*S,vp.y+1,34*S,5.5*S,0,0,TAU);c.fill()}c.restore();
    /* flanc rompu, tourné vers la lune : pierre par pierre, chaque assise a son retrait */
    const bas=-(H-P(0,F[5])[1])/F[5]-60*S,n=Math.ceil(-bas/(13*S));
    for(let i=n-1;i>=0;i--){const a=-(i+1)*13*S,b=-i*13*S;for(let j=0;j<5;j++){const X=(bord[j]+bord[j+1])/2+(q()-.5)*9*S+(i>2?-6*S*(1+(i*7%4)):0)-(i>5?(i-5)*3*S:0),f0=F[j]+.001,f1=F[j+1]-.001,v=.6-.035*i+(q()-.5)*.14;
        pan([P(X-40*S,f1,b),P(X,f1,b),P(X,f1,a),P(X-40*S,f1,a)],.12);pier([P(X-26*S,f0,b),P(X,f0,b),P(X,f1,b),P(X-26*S,f1,b)],Math.max(.3,.72-.05*i));pier([P(X,f0,b),P(X,f1,b),P(X,f1,a),P(X,f0,a)],v-.08);
        fil(c,[P(X,f0,b),P(X,lp(f0,f1,.5),b),P(X,f1,b)],[227,234,252],Math.max(.12,.72-.09*i),1.2,i*7+j)}}
    /* face vers nous, à l'ombre */
    const fx=F[5];pan([P(Xg,fx,0),P(bord[5]-30*S,fx,0),P(bord[5]-46*S,fx,bas),P(Xg,fx,bas)],.05);const lim=i=>bord[5]-(i>2?6*S*(1+(i*5%3)):[0,7,3][i]*S)-(i>5?(i-5)*3*S:0);for(let i=0;i<n;i++){const b=-i*13*S,a=b-13*S;for(let X=Xg-(i%2)*m*.3-q()*m*.2;X<lim(i);){const w=m*(.5+q()*.45),z=Math.min(X+w,lim(i)),u=X;X+=w;const p=[P(u+1,fx,b),P(z-1,fx,b),P(z-1,fx,a),P(u+1,fx,a)];p[2][1]-=.6;p[3][1]-=.6;if(p[1][0]<-40)continue;pier(p,.2-.012*i+(q()-.5)*.09+.1*cl((p[1][0]/P(X1,1)[0]-.6)/.4))}}
    {const L=[],a=P(Xg,fx),b=P(bord[5],fx),N=26;for(let i=0;i<=N;i++)L.push([lp(a[0],b[0],i/N),a[1]+(q()-.5)*1.4]);fil(c,L,[222,230,250],.7,1.5,29)}
    /* herbe sèche entre les pierres */
    const touffe=(x,y,s,sd)=>{const g=rn(sd);for(let i=0;i<11;i++){const a=(g()-.5)*1.5-.35,l=s*(8+g()*14);c.strokeStyle=i%3?'#131a33':'#7583ad';c.lineWidth=1.5;c.lineCap='round';c.beginPath();c.moveTo(x+(g()-.5)*10*s,y);c.quadraticCurveTo(x+Math.sin(a)*l*.4,y-l*.7,x+Math.sin(a)*l*1.1,y-Math.cos(a)*l);c.stroke()}};
    touffe(...P(bord[5]-30*S,fx),S*.8,5);touffe(...P(Xm+16*S,F[0]+.004),S*.7,9);touffe(...P(vp.x-190*S,fx),S*.8,13);
    /* bloc de droite : reste du rempart, au tout premier plan ; il ferme l'image sous les boutons */
    {const x=geo.ox+geo.L,b=H,X0=x-150*S,Y=H-58*S,pt=[[X0+8*S,b+4],[X0,Y+36*S],[X0+20*S,Y+30*S],[X0+26*S,Y+8*S],[X0+62*S,Y+4*S],[X0+70*S,Y-20*S],[X0+118*S,Y-25*S],[X0+126*S,Y-46*S],[W+mg,Y-54*S],[W+mg,b+4]];
      /* chaque palier a son dessus, vu d'en haut, puis sa face en gros blocs ; les flancs cassés prennent la lune */
      for(const [i,j,d] of [[1,2,7],[3,4,8],[5,6,9],[7,8,10]]){const a=pt[i],e=pt[j],n=Math.max(1,Math.round((e[0]-a[0])/(38*S)));for(let k=0;k<n;k++){const u=k/n,v=(k+1)/n,A=x_=>[lp(a[0],e[0],x_),lp(a[1],e[1],x_)],p0=A(u),p1=A(v);pier([[p0[0]+10*S,p0[1]-d*S],[p1[0]+9*S,p1[1]-d*S],p1,p0],.62+(q()-.5)*.1)}}
      pan(pt,.06);c.save();deb(pt);c.clip();for(let i=0,y=Y-60*S;y<b;y+=17*S,i++)for(let X=X0-(i%2)*20*S-q()*8*S;X<W+mg;){const w=S*(28+q()*26);if(X+w>X0-2)pier([[X+.7,y+.6],[X+w-.7,y+.6],[X+w-.7,y+17*S-.6],[X+.7,y+17*S-.6]],.2+(q()-.5)*.1+.14*cl(1-(X-X0)/(150*S)));X+=w}c.restore();
      for(const [i,j] of [[0,1],[2,3],[4,5],[6,7]]){const a=pt[i],e=pt[j];c.save();deb([a,e,[e[0]+7*S,e[1]],[a[0]+7*S,a[1]]]);c.clip();pan([a,e,[e[0]+7*S,e[1]],[a[0]+7*S,a[1]]],.4);const n=Math.max(1,Math.round((a[1]-e[1])/(15*S)));for(let k=0;k<n;k++){const u=k/n,v=(k+1)/n,p0=[lp(e[0],a[0],u),lp(e[1],a[1],u)],p1=[lp(e[0],a[0],v),lp(e[1],a[1],v)];pier([[p0[0]-1,p0[1]+.5],[p0[0]+7*S,p0[1]+.5],[p1[0]+7*S,p1[1]-.5],[p1[0]-1,p1[1]-.5]],.44+(q()-.5)*.1)}c.restore()}
      for(const [i,j] of [[1,2],[3,4],[5,6],[7,8]]){const a=pt[i],e=pt[j],n=Math.max(3,Math.round((e[0]-a[0])/(14*S)));fil(c,Array.from({length:n+1},(_,k)=>[lp(a[0],e[0],k/n),lp(a[1],e[1],k/n)+(q()-.5)]),[238,243,255],.7,1.3,i*5+3)}}
    /* les coins se ferment */
    const v=c.createLinearGradient(0,0,P(X1,1)[0],0);v.addColorStop(0,'rgba(5,7,18,.55)');v.addColorStop(.55,'rgba(5,7,18,0)');c.globalCompositeOperation='source-atop';c.fillStyle=v;c.fillRect(-mg,y0,W,H);c.fillStyle=lg(c,0,H-70*S,0,H,[[0,'rgba(5,7,18,0)'],[1,'rgba(5,7,18,.6)']]);c.fillRect(-mg,H-70*S,W+mg*2,80*S)});fg.mg=mg;lan={};
  lan2=lueur(P,dalles,h0(S))}
const h0=S=>30*S;let lan2=null;
/* lumière de la lanterne sur les dalles et le muret : une seule flaque qui s'éteint en s'éloignant, coupée par les joints */
const flaque=(c,x,y,a,b,v)=>{c.save();c.translate(x,y);c.scale(1,b/a);const g=c.createRadialGradient(0,0,0,0,0,a);g.addColorStop(0,'rgba(255,208,128,'+v+')');g.addColorStop(.3,'rgba(252,186,108,'+v*.74+')');g.addColorStop(.62,'rgba(226,138,86,'+v*.36+')');g.addColorStop(1,'rgba(196,104,78,0)');c.fillStyle=g;c.fillRect(-a,-a,2*a,2*a);c.restore()};
const sur=(c,Q,f)=>{c.save();c.beginPath();for(const p of Q){p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath()}c.clip();f();c.restore()};
function lueur(P,dalles,hm){const vp=geo.vp,S=vp.s,x=vp.x+58*S,R=205*S,y0=RP.y0;
  return Object.assign(can(R*2,H-y0,c=>{c.translate(R-x,-y0);const A=[];dalles((p)=>A.push(p));sur(c,A,()=>flaque(c,x,vp.y,R*.98,R*.4,.56));
  /* pierres du muret touchées */
  const f=RP2.F[0],Xm=RP2.bord[0]-58*S,a=P(x-R*1.1,f,hm),b=P(Xm,f,0);sur(c,[[a,[b[0],a[1]],b,[a[0],b[1]]]],()=>flaque(c,x,P(0,f,hm*.4)[1],R*.86,R*.62,.4))},.75),{x:x-R,y:y0})}
/* ---- vivants ---- */
function sprites(){const R=['#141c3a','#28345c','#46557f','#7c8ab4','#bcc8e8','#f1f5ff'];nu=[5,14].map(s=>can(420,150,c=>bancN(c,210,100,300,46,s,R,.36,.42,[400,-200]),1.6));
  vo=can(256,64,c=>{const r=rn(3);for(let i=0;i<16;i++){const x=40+r()*176,w=30+r()*50,y=32+(r()-.5)*16,g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(206,217,246,.34)');g.addColorStop(1,'rgba(206,217,246,0)');c.save();c.translate(x,y);c.scale(w,w*.24);c.fillStyle=g;c.beginPath();c.arc(0,0,1,0,TAU);c.fill();c.restore()}},1)}
function voile(c,m,seed,t){const r=rn(seed),y=geo.hz+(H-geo.hz)*m[0],w=W*m[1],span=W+w*2;for(let i=0;i<3;i++){const x=((r()*span+i*span/3+t*m[2])%span)-w*1.5;c.globalAlpha=m[3]*(.7+.3*Math.sin(t*.2+i*2));const yy=y+(r()-.5)*H*.05;if(vu(x,yy,x+w,yy+w*.16))c.drawImage(vo,x,yy,w,w*.16)}c.globalAlpha=1}
/* le fanion : une étoffe d'un seul tenant, tenue par deux anneaux ; les plis courent en biais, chacun son creux et sa crête, la queue fendue ondule */
function fanion(c,t,x,y,s,n,st){const h=prof(n).h,on=st!=='closed'&&LB.CH_COL[n],col=on?mx(LB.CH_COL[n],'#1c2240',.22):mx('#566287','#1c2240',.2),N=12,L=21;c.save();c.translate(x,y);c.scale(s,s);c.translate(0,-192-h);
  const f=u=>T*3.4+n*1.9-u*6.4,w=u=>Math.sin(f(u))*(.25+2.1*u)*Math.min(1,u*4)+u*2.1,X=u=>u*L*(1-.035*Math.cos(f(u)*2)),H_=[],B_=[];for(let i=0;i<=N;i++){const u=i/N;H_.push([.5+X(u),w(u)]);B_.push([.5+X(u)*.985,w(Math.max(0,u-.05))+8-2.1*u])}
  const m=[X(.8)+.5,(w(.8)*2+6.4)/2],suit=P=>{for(let i=1;i<P.length-1;i++)c.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);c.lineTo(...P[P.length-1])};
  c.beginPath();c.moveTo(...H_[0]);suit(H_);c.lineTo(...m);c.lineTo(...B_[N]);suit(B_.slice().reverse());c.closePath();
  const g=c.createLinearGradient(.5,0,.5+L*.96,5.6);for(let i=0;i<=N;i++){const u=i/N,k=Math.cos(f(u)),a=.3+.7*Math.min(1,u*2.2);g.addColorStop(u,css(k>0?mx(col,'#fff0dc',.34*k*a):mx(col,'#0b0f26',-.58*k*a)))}
  c.fillStyle=g;c.fill();
  /* l'ourlet, à l'ombre ; la lisière du haut prend le jour */
  c.lineCap='round';c.strokeStyle='rgba(8,10,28,.4)';c.lineWidth=.55;c.beginPath();c.moveTo(B_[0][0],B_[0][1]-.4);suit(B_.map(q=>[q[0],q[1]-.4]));c.stroke();c.strokeStyle='rgba(255,240,222,.34)';c.lineWidth=.4;c.beginPath();c.moveTo(H_[0][0],H_[0][1]+.25);suit(H_.map(q=>[q[0],q[1]+.25]));c.stroke();
  c.fillStyle='#c9a45e';for(const q of[.7,7])c.fillRect(-.8,q-.35,1.7,.8);c.restore()}
/* cloche dans la baie, en volume */
function clocheD(c,x,y,s,n,on){const SW=HUB_T.swing,b=ringAt[n],sonne=!rm()&&b!=null&&T>=b&&T<b+SW.dur,a=rm()?0:Math.sin(T*.9+n)*.025+(sonne?Math.sin((T-b)*SW.speed)*SW.amp*Math.max(0,1-(T-b)/SW.dur):0);c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.rect(-7.4,-120.5,14.8,25.5);c.clip();HUB_P.cloche(c,on,a,-a*.7,sonne);c.restore()}
/* ---- feu de la tour I : langues qui sortent de la baie, longent le toit et se détachent (LB.fx.langue) ---- */
const LG=[[[-10,-99],[-31,-108],[-25,-134],[-9,-166],9,1.5,0],[[11,-99],[32,-110],[26,-138],[11,-172],10,1.35,.4],[[-9,-103],[-24,-118],[-19,-146],[-3,-186],7,1.7,.75],[[10,-104],[23,-122],[17,-150],[5,-184],7,1.8,.2],[[-13,-96],[-22,-100],[-27,-116],[-20,-140],6,1.15,.55],[[13,-96],[23,-101],[29,-118],[22,-146],6.5,1.25,.9]],
 LF=[[[-5,-96],[-9,-106],[-3,-113],[-5,-121],5,1.1,.1],[[4,-96],[8,-106],[2,-114],[5,-122],5,1,.6],[[-17,-91],[-24,-97],[-21,-105],[-24,-113],3.6,1.2,.3],[[17,-91],[25,-98],[21,-106],[25,-115],3.8,1.3,.8]];
/* grande tour de l'affiche : mêmes langues, plus larges et doublées à contretemps */
const LGA=[...LG.map(q=>[...q.slice(0,4),q[4]*1.22,q[5]*1.1,q[6]]),...LG.map((q,i)=>[...q.slice(0,4).map(([x,y],j)=>[x*(1-.1*j)+(i%2?3:-3),y-6+j*3]),q[4]*.95,q[5]*1.25,q[6]+.47])];
const langue=(c,q,f)=>{const u=((T/q[5]+q[6])%1),k1=ez(Math.min(1,u*1.7)),k0=ez(cl((u-.38)/.62))*.96;LB.fx.langue(c,q,q[4]*(.65+.5*f),k0,k1,1-.45*u,T)};
const fumee=(c,f)=>{for(const m of[0,1])for(let i=0;i<13;i++){const v=(T/9+i/13)%1,R=(5+v*26)*Math.min(1,v*5)*(1-v*v)*f,x=2+Math.pow(v,1.3)*46+Math.sin(T*.7+i*2)*3*v,y=-166-v*74;c.fillStyle=m?'#4a547a':'#303959';c.beginPath();m?c.ellipse(x+R*.35,y-R*.32,R*.72,R*.52,0,0,TAU):c.ellipse(x,y,R*1.3,R,0,0,TAU);c.fill()}};
/* les grandes flammes coûtent le plus cher du hub : peintes dans un calque à la taille affichée, repeintes une image sur FEU.pas, reposées telles quelles entre-temps.
   Une image = une valeur de T (les zones d'une même image la partagent) ; on compte les images et non le temps : sur un appareil lent, le gain reste le même. x0, y0, w, h : la boîte du feu (unités de la tour). */
const FEU={pas:3,x0:-66,y0:-212,w:132,h:136};let calqueFeu=null,feuT=-1,feuN=0,feuCle='';
function reposeLangues(c,f){const m=c.getTransform(),k=Math.hypot(m.a,m.b),w=Math.ceil(FEU.w*k),h=Math.ceil(FEU.h*k),cle=w+'/'+h+'/'+f+'/'+geo.aff;
  if(!calqueFeu)calqueFeu=veille(mk(1,1));const neuf=calqueFeu.width!==w||calqueFeu.height!==h;if(T!==feuT){feuT=T;feuN++}
  if(neuf||cle!==feuCle||feuN>=FEU.pas){if(neuf){calqueFeu.width=w;calqueFeu.height=h}feuCle=cle;feuN=0;const g=calqueFeu.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);g.setTransform(k,0,0,k,-FEU.x0*k,-FEU.y0*k);g.globalAlpha=cl(f*2);for(const q of geo.aff?LGA:LG)langue(g,q,f)}
  const a=c.globalAlpha;c.globalAlpha=1;c.drawImage(calqueFeu,FEU.x0,FEU.y0,w/k,h/k);c.globalAlpha=a}
function feu(c,x,y,s,n,f,img){if(f<=.01)return;c.save();c.translate(x,y);c.scale(s,s);fumee(c,f);reposeLangues(c,f);c.restore();c.drawImage(img.e,x+img.ox,y+img.oy,img.w,img.h);
  c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha=cl(f*2)*(.8+.2*Math.sin(T*8.3)*Math.sin(T*5.1));poly(c,[[-14,-84],[14,-84],[17,-52],[-17,-52]],lg(c,0,-86,0,-54,[[0,'rgba(255,132,54,.24)'],[1,'rgba(255,132,54,0)']]));poly(c,[[-13,-122],[13,-122],[19,-126],[-19,-126]],'rgba(255,170,84,.34)');c.restore()}
function feuAv(c,x,y,s,n,f){if(f<=.01)return;c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha=cl(f*2);c.save();c.clip(new Path2D(PORTE));langue(c,LF[0],f);langue(c,LF[1],f);c.restore();langue(c,LF[2],f);langue(c,LF[3],f);c.globalAlpha=1;LB.fx.braises(c,VFX_T.fire.embers,T,0,-128,f,1.7/Math.max(.6,s),31);c.restore()}
/* ---- eau de la tour II : elle déborde de la baie, passe la galerie et tombe le long du fût en filets ---- */
const EAU=['#0e3f4c','#1d7f86','#63cdc2','#dcfaf3'];
function eau(c,x,y,s,n,f){if(f<=.01)return;c.save();c.translate(x,y);c.scale(s,s);c.lineCap='round';c.globalAlpha=cl(f*1.8);
  c.save();c.clip(new Path2D(PORTE));c.fillStyle=EAU[1];c.beginPath();c.moveTo(-9,-94);for(let i=0;i<=8;i++)c.lineTo(-9+i*2.25,-107+Math.sin(T*2.6+i*.9)*1.1);c.lineTo(9,-94);c.fill();c.strokeStyle=EAU[3];c.lineWidth=.9;c.beginPath();for(let i=0;i<=8;i++)c.lineTo(-9+i*2.25,-107+Math.sin(T*2.6+i*.9)*1.1);c.stroke();c.restore();
  /* nappe qui passe la galerie : brins aux bords mouvants, trois tons, chacun de sa longueur */
  const brin=(a,w,ph,len,col,al)=>{const N=11,ca=Math.max(.3,Math.cos(a)),sn=Math.sin(a),px=v=>sn*(v<.1?lp(15,25,v*10):25-2.6*Math.sin((v-.1)*3)+5*v*v),py=v=>v<.1?lp(-94,-90,v*10):lp(-90,8,((v-.1)/.9)*((v-.1)/.9)*.35+((v-.1)/.9)*.65),q=v=>w*ca*(v<.1?.75:1)*(.72+.5*v+.22*Math.sin(v*13-T*7.5+ph*9)+.12*Math.sin(v*29-T*11+ph*5))*(v>len-.14?Math.max(0,(len-v)/.14):1);
    c.globalAlpha=al*cl(f*1.8);c.fillStyle=col;c.beginPath();for(let i=0;i<=N;i++){const v=i/N*len;c.lineTo(px(v)-q(v),py(v))}for(let i=N;i>=0;i--){const v=i/N*len;c.lineTo(px(v)+q(v),py(v))}c.closePath();c.fill()};
  for(const [a,w,ph] of [[-1.12,2.6,.1],[-.72,3.2,.5],[-.3,4.4,.9],[.1,5,.3],[.5,4,.7],[.9,2.8,.2],[1.2,2.2,.6]]){const l=.95+.05*Math.sin(ph*17+T*.9);brin(a,w*(.8+.4*f),ph,1,EAU[0],.55);brin(a,w*.8,ph+.1,l,EAU[1],.95);brin(a-.05,w*.42,ph+.3,l*.94,EAU[2],.9);brin(a+.03,w*.16,ph+.6,l*.8,EAU[3],1)}c.globalAlpha=cl(f*1.8);
  for(let i=0;i<9;i++){const u=(T*.8+i*.37)%1,a=(i/8-.5)*2.4;c.globalAlpha=(1-u)*f;c.fillStyle=i%3?EAU[2]:EAU[3];c.beginPath();c.ellipse(Math.sin(a)*30+Math.sin(i*5)*8*u,8-Math.sin(u*Math.PI)*9,1.5+u*3.4,1+u*1.6,0,0,TAU);c.fill()}c.restore()}
/* les deux bouts d'un fil, au bord des embases (rayon 27), jamais au milieu des tours ; xa, xb : leur place à l'image */
const bouts=(a,b,xa,xb)=>{const x0=xa+(xb<xa?-1:1)*27*a.s,x1=xb+(x0<xb?-1:1)*27*b.s;return[x0,a.y-6*a.s,x1,b.y-6*b.s]};
/* fils entre les tours : une chaîne de lumière ; éteinte, un simple trait pâle ; plus aucun après une fin du Chapitre VII (Kevin, 28 déc. 2026) */
function fils(c,pos,ds){if(FIN7.v)return;for(let i=0;i<6;i++){const j=(i+1)%6,a=geo.towers[i],b=geo.towers[j],on=shown[a.n]==='done'&&LB.CH_COL[a.n]&&!vfxHold(a.n);if(ds!==(Math.min(a.depth,b.depth)<.2))continue;const A=pos(i),Z=pos(j),[X0,Y0,X1,Y1]=bouts(a,b,A[0],Z[0]),mxx=(X0+X1)/2,my=(Y0+Y1)/2+16*geo.cen.u;
    const l7=Math.min(RV.L(a.n),RV.L(b.n));if(on&&l7<1){c.strokeStyle='rgba(214,224,250,.1)';c.lineWidth=1.1;c.beginPath();c.moveTo(X0,Y0);c.quadraticCurveTo(mxx,my,X1,Y1);c.stroke()}if(on&&l7<=.01)continue;c.strokeStyle=on?css(LB.CH_COL[a.n],.75*l7):'rgba(214,224,250,.16)';c.lineWidth=on?1.7:1.1;c.beginPath();c.moveTo(X0,Y0);c.quadraticCurveTo(mxx,my,X1,Y1);c.stroke();
    if(on&&!rm()){for(let k=0;k<3;k++){const v=(T*.05+k/3)%1,q=1-v;c.fillStyle=css(mx(LB.CH_COL[a.n],'#fff8e0',.6),Math.sin(v*Math.PI)*.9*l7);c.beginPath();c.arc(q*q*X0+2*q*v*mxx+v*v*X1,q*q*Y0+2*q*v*my+v*v*Y1,1.9*geo.cen.u,0,TAU);c.fill()}}}}
/* La scène se cuit pièce par pièce (yield) : sous l'écran de garde, une pièce par image (prechauffe), pour que « Commencer » paraisse sans attendre tout le décor ; sinon d'un trait (build) */
function* construit(){twr=twrN=null;yield;ciel();yield;mer();yield;tours();yield;rempart();yield;sprites();if(TOURS>6){yield;S7.sprites7()}yield;
  /* chaque rang de nuages : seulement ce que le rang de devant, le rempart et le bas de l'écran laissent voir (marge : son balancement) */
  const f={e:fg,x:-fg.mg,y:RP.y0,w:fg.w,h:fg.h};rows.forEach((r,i)=>{const n=rows[i+1],b=q=>q.z*1.4+5.5*geo.cen.u,v=q=>q.z*.07+.5,F=[{...f,m:9*geo.cen.u,n:v(r)}];r.m=b(r);if(n)F.push({e:n.e,x:n.x,y:n.y,w:n.w,h:n.h,m:b(n),n:v(r)+v(n)});
    const lim=(H-r.y+r.z*.1+2)/r.h*r.e.height;r.bx=LB.vol.visible(r,F,[0,W]).map(q=>[q[0],q[1],q[2],Math.min(q[3],Math.ceil(lim)-q[1])]).filter(q=>q[3]>0);veille(LB.vol.serre(r).e)})}
function build(){for(const _ of construit());}
/* image partielle : le décor (nuages, tours, brume) bouge de moins d'un quart de pixel par image, il est repeint par tiers ; à chaque image : le Veilleur, la tour en proie à son élément,
   la tour qui sonne, le trajet de l'étincelle, les oiseaux. Allumage, fil, entrée dans un chapitre, changement d'état ou de taille, mouvement réduit : image entière. */
let bande=0,entieres=0,etincelle=null,der=null,derOk=false,passe=0;   /* passe : 0 tout, 1 le fond seul, 2 le Veilleur et l'étincelle seuls */
function anime(){if(vfx.enter||RV.noir!=null)return true;for(let n=1;n<=TOURS;n++)if(vfxHold(n)||lightAt[n]!=null&&T<lightAt[n]+HUB_T.light.dur+3)return true;return false}
const secoue=n=>[[ringAt[n],HUB_T.swing.dur],[vfx.react[n],3]].some(([q,d])=>q!=null&&T<q+d);
/* zones à repeindre [x0, y0, x1, y1] (px) */
function zones(){const u=geo.cen.u,vp=geo.vp,Q=vp.s,V=[vp.x-112*Q,vp.y-178*Q,vp.x+112*Q,H];V.heros=true;bande=(bande+1)%3;
  const Z=[V,...[[[0,0,W,V[1]*.52]],[[0,V[1]*.52,W,V[1]]],[[0,V[1],V[0],H],[V[2],V[1],W,H]]][bande]],grandes=Z.slice();
  const ajoute=z=>{if(!grandes.some(q=>z[0]>=q[0]&&z[1]>=q[1]&&z[2]<=q[2]&&z[3]<=q[3]))Z.push(z)};
  for(const {n,x,y,s} of geo.towers){if(n===7){if(RV.out&&secoue(n))ajoute([x-95*s,y-395*s,x+95*s,y+45*s])}else if(secoue(n))ajoute([x-62*s,y-240*s,x+62*s,y+12*s]);else if(VFX_T.el[n]&&vfxF(n,shown[n])>.01)ajoute(n>3?[x-84*s,y-246*s,x+84*s,y+22*s]:[x-44*s,y-222*s,x+44*s,y-70*s])}
  const sp=vfx.spark||etincelle;etincelle=vfx.spark;   /* une image de plus après son arrivée, pour l'effacer */
  if(sp){const t=geo.towers[sp.n-1],a=vfxLantern(),K=VFX_T.spark,g=(K.halo+12)*u,by=t.y-BAIE(sp.n)*t.s;ajoute([Math.min(a.x,t.x)-g,Math.min(a.y,by)-K.lift*u-g,Math.max(a.x,t.x)+g,Math.max(a.y,by)+g])}
  const b=vol(.1);if(b)ajoute([b.x-(b.d>0?90:20)*u,b.y-22*u,b.x+(b.d>0?20:90)*u,b.y+22*u]);
  return Z}
function draw(){let k=(RV.on?'r':'')+FIN7.v+',';for(let n=1;n<=TOURS;n++)k+=(shown[n]||'')+(n>1&&vfxHold(n-1)?'h':'')+',';
  if(G!==geo||fgP!==(FIN7.v==='porter')||nueP!==(FIN7.v==='partager')){G=geo;key=k;if(cuitPour===geo)cuitPour=null;else build();F7.libere();entieres=2}else if(k!==key){key=k;tours();F7.libere();entieres=2}
  if(RV.on){entieres=2;if(!RV.doux){if(!twrN)twrN=geo.towers.slice(0,6).map(t=>tour(t,1));S7.scene7()}}else if(FIN7.nuit){if(!twrN)twrN=geo.towers.slice(0,6).map(t=>tour(t,1))}else if(twrN){twrN.forEach(q=>{q.e.width=0});twrN=null;S7.libere()}
  if(entieres<=0&&!rm()&&!anime())for(const z of zones()){const a=Math.max(0,Math.floor(z[0]*D)),b=Math.max(0,Math.floor(z[1]*D)),e=Math.min(cv.width,Math.ceil(z[2]*D)),f=Math.min(cv.height,Math.ceil(z[3]*D));if(e<=a||f<=b)continue;
    cx.save();cx.setTransform(1,0,0,1,0,0);cx.beginPath();cx.rect(a,b,e-a,f-b);cx.clip();Vz=[a/D,b/D,e/D,f/D];
    try{if(z.heros){const w=e-a,h=f-b;if(!der)der=veille(mk(1,1));if(der.width!==w||der.height!==h){der.width=w;der.height=h;derOk=false}
        if(!derOk||bande===0){passe=1;peint();const q=der.getContext('2d');q.globalCompositeOperation='copy';q.drawImage(cv,a,b,w,h,0,0,w,h);derOk=true}
        else{cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=1;cx.drawImage(der,a,b)}
        passe=2;peint()}else peint()}finally{passe=0;cx.restore()}}
  else{derOk=false;if(entieres>0)entieres--;Vz=[-1e9,-1e9,1e9,1e9];peint()}
  drawnAt=performance.now()}
/* vol d'oiseaux en cours (tête du vol, sens), ou null */
function vol(marge){const K=T_.oiseaux,tt=T%K.every;if(tt>=K.dur+(marge||0))return null;const u=tt/K.dur,d=Math.floor(T/K.every)%2?-1:1;return{d,x:d>0?-40+u*(W+80):W+40-u*(W+80),y:geo.hz*(.5-.16*Math.sin(u*Math.PI))}}
/* hors de la zone repeinte : inutile de dessiner */
let Vz=[-1e9,-1e9,1e9,1e9];const vu=(x0,y0,x1,y1)=>x1>Vz[0]&&x0<Vz[2]&&y1>Vz[1]&&y0<Vz[3];
function peint(){
  const R=rm(),t=R?0:T,cen=geo.cen,A=T_.sway,o=R?0:Math.sin(T*A.f)*A.a*cen.u,c=cx,m=M();
  c.globalAlpha=1;vfxBase();c.scale(D,D);{const v=RV.vue();if(v){const z=v.z;c.translate(cen.x*(1-z)+v.x*cen.u*.7,cen.y*(1-z)+v.y*cen.u*.7);c.scale(z,z)}}const of=o*A.fg*.35,vp=geo.vp,S2=vp.s,fl=cote();if(passe<2){if(vu(0,0,W,sky.h))c.drawImage(sky,-sky.mg+o*A.ciel,0,sky.w,sky.h);
  if(!R){const r=rn(77);c.fillStyle='#f6f2ff';for(let i=0;i<14;i++){const x=r()*W,y=r()*r()*geo.hz*.85,f=.6+r()*1.4;if(Math.hypot(x-m.x,y-m.y)<m.r*1.1)continue;c.globalAlpha=.15+.75*(.5+.5*Math.sin(T*f+i*2.1));c.beginPath();c.arc(x,y,1.25,0,TAU);c.fill()}c.globalAlpha=1}
  T_.nuages.forEach(([y,w,v,q],i)=>{const wd=W*w,h=wd*150/420,span=W+wd*1.3,x=((i*span*.37+span*.2+t*v)%span)-wd*1.15;c.globalAlpha=.94;if(vu(x,geo.hz*y-h*.5,x+wd,geo.hz*y+h*.5))c.drawImage(nu[q],x,geo.hz*y-h*.5,wd,h)});c.globalAlpha=1;
  /* un vol d'oiseaux, de temps en temps */
  if(FIN7.v==='briser')F7.ombre(c);if(RV.on)S7.voile7(c);
  {const b=R?null:vol(),K=T_.oiseaux;if(b){const {d,x:bx,y:by}=b;c.fillStyle='rgba(12,16,34,.9)';
    for(let i=0;i<K.n;i++){const x=bx-d*(i*13+(i%2)*5)*cen.u,y=by+((i*7)%11-5)*cen.u*1.6+Math.sin(T*1.3+i)*2,z=K.size*cen.u*(.9+(i%3)*.18),a=.55*Math.sin(T*K.flap+i*1.7);c.beginPath();c.moveTo(x-z,y-z*a);c.quadraticCurveTo(x-z*.4,y-z*.35,x,y+z*.12);c.quadraticCurveTo(x+z*.4,y-z*.35,x+z,y-z*a);c.quadraticCurveTo(x+z*.35,y+z*.02,x,y+z*.32);c.quadraticCurveTo(x-z*.35,y+z*.02,x-z,y-z*a);c.fill()}}}
  const par=t0=>o*(t0.depth<.2?A.back:t0.depth<.7?A.mid:A.front),pos=i=>[geo.towers[i].x+par(geo.towers[i])];S7.suis(par);
  let ri=0;const rang=y=>{for(;ri<rows.length&&rows[ri].at<=y;ri++){const q=rows[ri],Hh=T_.houle,u=R?0:Math.sin(T*(Hh.f[0]+(ri*7%5)/5*(Hh.f[1]-Hh.f[0]))*2+ri*2.4),b=R?0:Math.sin(T*.42+ri*1.7);if(vu(0,q.y-2,W,q.y+q.h+2))LB.vol.pose(c,q.e,q.bx||(q.bx=LB.vol.decoupe(q.e)),q.x+u*q.z*1.4+o*lp(.2,1.1,cl((q.at-geo.hz)/(H-geo.hz))),q.y+b*q.z*.07,q.w,q.h);if(RV.on)S7.onde7(c,q.at,ri+1<rows.length?rows[ri+1].at:1e9)}};
  const ord=geo.ord;
  ord.forEach(([gi,...pr])=>{if(!geo.towers[pr[0]])return;rang(geo.towers[pr[0]].y-2*geo.towers[pr[0]].s);if(gi===1)fils(c,pos,true);if(gi===2)fils(c,pos,false);
    if(!R&&gi>0)voile(c,T_.voile[gi-1],20+gi*9,T);
    if(gi===2&&!RV.on&&!RV.out){const p=R?.5:.5+.5*Math.sin(T*TAU/HUB_T.beat);glow(c,cen.x+o*.6,cen.y,20*cen.u,'255,255,255',.08+.12*p);c.fillStyle='rgba(255,255,255,'+(.35+.35*p)+')';c.beginPath();c.arc(cen.x+o*.6,cen.y,Math.max(2,2.6*cen.u),0,TAU);c.fill()}
    for(const i of pr){if(i===6){const t7=geo.towers[6];if(t7&&vu(t7.x-170*t7.s,t7.y-420*t7.s,t7.x+170*t7.s,t7.y+90*t7.s))S7.septieme(c,par(t7));continue}
      const t0=geo.towers[i],n=t0.n,l7=RV.L(n),x=t0.x+par(t0),y=t0.y,s=t0.s,img=twr[i],hold=n>1&&vfxHold(n-1),st=hold?'closed':shown[n],el=VFX_T.el[n],f=el?vfxF(n,st)*l7:0,on=st==='play'||st==='done',fan=n===1&&FIN7.v==='partager';if(!vu(x-(fan?185:75)*s,y-300*s,x+(fan?185:130)*s,y+(fan?185:100)*s))continue;
      const T1=T;if(R)T=0;   /* mouvement réduit : éléments, cloche et fanion figés */
      try{
      if(el==='fire'&&f>.01)feu(c,x,y,s,n,f,img);else c.drawImage(img.e,x+img.ox,y+img.oy,img.w,img.h);
      if(l7<1&&twrN){const k=twrN[i];c.globalAlpha=1-l7;c.drawImage(k.e,x+k.ox,y+k.oy,k.w,k.h);c.globalAlpha=1}
      if(on){const col=LB.CH_COL[n],a=lightOf(n,st);glow(c,x,y-107*s,(card===n?52:36)*s,rgbOf(col),.34*a*l7);if(st==='done'&&lightAt[n]!=null&&a<1){c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha=1-a;c.fillStyle=css(ETEINT[1]);c.fill(new Path2D(PORTE));c.restore()}}
      clocheD(c,x,y,s,n,on&&l7>.4);
      if(el==='fire')feuAv(c,x,y,s,n,f);else if(el==='eau')eau(c,x,y,s,n,f);else if(EL_FN[el]&&f>.01){const q=t0.x;t0.x=x;try{EL_FN[el](c,t0,f,{porte:new Path2D(PORTE),cloche:()=>clocheD(c,0,0,1,n,on)})}finally{t0.x=q}}else if(el==='ronce'&&f>.01){const q=t0.x;t0.x=x;try{elRonce(c,t0,f,{porte:new Path2D(PORTE),cloche:()=>clocheD(c,0,0,1,n,on)})}finally{t0.x=q}}
      fanion(c,t0,x,y,s,n,st);if(FIN7.v==='partager'){F7.sentier(c,x,y,s,n);if(fan)F7.fanal(c,x,y,s)}}finally{T=T1}}});
  rang(1e9);if(!R)voile(c,T_.voile[2],47,T);vfxWire(c);
  if(!R){const Mo=HUB_T.motes,r=rn(99);c.fillStyle='#dfe7fb';for(let i=0;i<14;i++){const x=r()*W,sp=Mo.speed[0]+r()*Mo.speed[1],y=H-((r()*H+T*sp)%(H*.6)),a=r();c.globalAlpha=(.12+.3*a)*(.6+.4*Math.sin(T*1.1+i));c.beginPath();c.arc(x+Math.sin(T*.6+i)*Mo.sway,y,.8+a,0,TAU);c.fill()}c.globalAlpha=1}
  /* rempart, lumière de la lanterne, Veilleur */
  if(FIN7.nuit)S7.penombre(c,par);if(FIN7.v==='briser')F7.perles(c,par);if(RV.on){if(!RV.doux)S7.penombre(c,par);S7.point7(c,o)}
  if(vu(0,RP.y0-2,W,H))LB.vol.pose(c,fg,fg.bx||(fg.bx=LB.vol.decoupe(fg)),-fg.mg+of,RP.y0,fg.w,fg.h);if(RV.on||FIN7.nuit)S7.rempartN(c,-fg.mg+of,RP.y0,fg.bx);const al=R?1:.92+.08*Math.sin(T*5.1)*Math.sin(T*3.3+1);
  if(FIN7.v!=='porter')for(const z of[1,-1]){const w=(1+fl*z)/2;if(w<.01)continue;const l=geo.aff?lan2:chaude(z);c.globalAlpha=al*w;c.drawImage(FIN7.v?F7.lanterne(l):l,l.x+of,l.y,l.w,l.h)}c.globalAlpha=1}   /* pendant un demi-tour, la lumière passe d'un côté à l'autre */
  if(passe===1)return;VEIL.avant();
  if(FIN7.v==='porter'){c.save();c.translate(of,0);F7.baton(c,AP);c.restore();vfxTop();return}
  glow(c,vp.x+of+fl*60*S2,vp.y-140*S2,66*S2,FIN7.v?'226,236,255':rgbOf(LB.BRAND.lantern),.3);
  if(vu(vp.x-130*S2,vp.y-215*S2,vp.x+130*S2,H))LB.drawWatcherTour(c,vp.x+of,vp.y,S2,VT,'idle',T,FIN7.v?{lanternCol:'#f4f8ff',glow:.3,breath:!R}:{glow:.55,breath:!R});
  if(FIN7.v)F7.blanche(c,vp.x+of+fl*60*S2,vp.y-140*S2,S2);
  VEIL.eclat(c,vp.x+of,vp.y,S2);
  vfxTop()}
/* côté de la lanterne : 1 à droite, -1 à gauche, entre les deux pendant un demi-tour */
function cote(){if(!VT)VT=LB.watcherTour(face);VT.va(face,T);VT.at(T);return VT.p}
/* sous l'écran de garde (tant que « Commencer » n'est pas appuyé) : cuit une pièce par image ; vrai = pièce cuite, pas de dessin cette image */
let cuitPour=null,gen=null;
function prechauffe(){if(!geo)return false;
  if(cuitPour!==geo&&(G!==geo||fgP!==(FIN7.v==='porter')||nueP!==(FIN7.v==='partager'))){if(!gen||gen.geo!==geo){gen=construit();gen.geo=geo}
    if(!gen.next().done)return true;gen=null;cuitPour=geo;return true}
  return false}
return{draw,prechauffe,cote,amas,bancN,monts,bouts,carte7:()=>S7.carte()}})();   /* amas, bancN : nuages, repris par la cour d'entraînement (09-cour-decor.js) */
