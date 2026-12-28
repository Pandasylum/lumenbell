/* Le ciel, les nuages et les tours du Hub tels que les films du C7 ont été validés (avant la PR 758, qui les a repris dans le Hub) : gardés ici pour que les films ne changent pas avec le Hub. Les parties dont les films ne se servent pas (rempart, feux, eau, fils, dessin de chaque image) sont retirées. */
/* ---------- Dessin du hub (planche docs/planches/hub-menus.html, décision docs/decisions/2026-12-21-hub-menus.md) ----------
   Figure (measure), états, étincelle, fil et ronce : 10-hub.js. Ici : ciel, mer de nuages, six tours en volume, rempart en perspective, lumière de la lanterne.
   Une lumière froide (la lune, derrière) et une chaude (la lanterne). Fenêtre du clocher : grise si la tour est éteinte, colorée si elle est allumée ; jamais de lueur à la pointe.
   Fixe cuit en calques par build (nouvelle mise en page) et tours (état changé) ; draw : une image. Collé avant 10-hub.js : ses noms ne servent qu'à l'exécution. */
const HB=(()=>{
const {TAU,cl,ez,lp,rn,mk,lg,poly,B,mx,css,ramp,teinte,revol,arete,piton,crete,lune}=LB.vol;
const T_={sway:{f:.13,a:5,back:.35,mid:.62,front:1,ciel:.12,fg:1.7},        /* respiration de la caméra : fréquence (rad/s), px (× u), part de chaque plan */
  houle:{f:[.05,.11],a:[.35,.9]},                                          /* mer de nuages : balancement (rad/s) et ampleur (× taille des bouffées) */
  nuages:[[.2,.4,4.2,0],[.62,.52,3,1],[.43,.27,6.5,0]],                       /* nuages du ciel : hauteur (part de l'horizon), largeur (part de W), vitesse, dessin */
  oiseaux:{n:5,every:17,dur:10,size:5,flap:8},                              /* un vol d'oiseaux au loin, de temps en temps */
  voile:[[.1,.5,7,.32],[.3,.6,10,.28],[.52,.75,15,.24]]};                    /* brume qui file sur la mer de nuages : y (part sous l'horizon), largeur, vitesse, opacité */
const PIERRE=['#0a0e1d','#161d33','#2a3452','#4c5a82','#8d9bc4','#dbe3f8'],ARDOISE=['#080b18','#11172b','#212a48','#3d4a73','#7885b2','#c9d3f0'],ROC=['#0b1020','#161d34','#28324f','#46547a','#7685ae','#c3cdeb'];
const MER=['#161e38','#212b4b','#35426a','#5a6a94','#93a2ca','#e3eafb'],LOIN=['#232c4b','#2f3a5d','#445174','#6b789d','#a0abcb','#e4e9f7'];
const MER2=['#10172f','#1f2a50','#3b4a78','#6b7bab','#aebce2','#f1f5ff'];
const ETEINT=['#2c3244','#4e566b','#7b8396'];                               /* fenêtre du clocher éteinte : grise */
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
  for(let y=z*2.2;y<h+z*.6;y+=z*(1.02+r()*.3)){const g=[];for(let x=-z*2+r()*z*3;x<w+z*3;){const b=1-o.creux*K(x)*.5,s=.55+Math.pow(r(),1.6)*1.1,W1=z*(4.2+r()*4)*(.7+.5*s);g.push([x,W1,Math.min(z*2.05,z*(.75+.85*s)*b*(A.length?.85:1)),(r()*9e4|0)+1,r()]);x+=W1*(.4+r()*.34)}g.sort((a,b)=>b[2]-a[2]);A.push([y,g])}
  const G=c.createLinearGradient(o.lx-o.larg,0,o.lx+o.larg,0);for(let j=0;j<=8;j++)G.addColorStop(j/8,css(ton(o.lx+(j/4-1)*o.larg)));
  const lot=A.reduce((n,a)=>n+a[1].length,0)>NM.direct,peint=(W1,h1,s,v,k,L)=>{const e=mk(Math.ceil(W1*1.5*kk),Math.ceil(h1*1.9*kk)),q=e.getContext('2d');q.scale(kk,kk);amas(q,W1*.75,h1*1.6,W1,h1,s,R,v,k,L,null,lot?0:1);return e},pose=(e,x,y,W1,h1)=>c.drawImage(e,x-W1*.75,y-h1*1.6,W1*1.5,h1*1.9);
  const S=[];if(lot)NM.jours.forEach((d,i)=>{S[i]=[];for(let f=0;f<NM.formes;f++)S[i].push(peint(z*NM.l,z*NM.h,o.seed*31+f*97+7,o.v*(.92+.05*f),force(d),[z*NM.l*(1.6-.85*d),-z*9]))});
  for(const [y,g] of A){c.fillStyle=G;c.fillRect(0,y,w,h);g.forEach(([x,W1,h1,s,q],j)=>{const yy=y+z*.3*(j/g.length);if(yy-h1*1.6>h)return;
    if(!lot){const e=peint(W1,h1,s,o.v*(.9+.16*q),force(K(x)),[o.lx-x+W1*.75,o.ly-yy+h1*1.6]);pose(e,x,yy,W1,h1);e.width=0;return}
    const e=S[Math.min(NM.jours.length-1,Math.round(K(x)*(NM.jours.length-1)))][s%NM.formes];if(x>o.lx){c.save();c.translate(x,0);c.scale(-1,1);pose(e,0,yy,W1,h1);c.restore()}else pose(e,x,yy,W1,h1)})}
  S.forEach(a=>a.forEach(e=>{e.width=0}))}
/* banc étiré dans le ciel : sommet peint, base fondue ; il passe devant la lune sans bord coupé */
function bancN(c,x,y,w,h,seed,R,v,k,L){const e=mk(Math.ceil(w*1.3*D),Math.ceil(h*2.4*D)),q=e.getContext('2d');q.scale(D,D);amas(q,w*.65,h*1.7,w,h,seed,R,v,k,[L[0]-x+w*.65,L[1]-y+h*1.7],ramp(R,v));q.globalCompositeOperation='destination-out';
  q.fillStyle=lg(q,0,h*1.05,0,h*1.72,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);q.fillRect(0,h*1.05,w*1.3,h*2);q.fillStyle=lg(q,w*.1,0,w*1.2,0,[[0,'rgba(0,0,0,1)'],[.2,'rgba(0,0,0,0)'],[.8,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);q.fillRect(0,0,w*1.3,h*3);c.drawImage(e,x-w*.65,y-h*1.7,w*1.3,h*2.4);e.width=0}
/* ---- ciel, lune, montagnes ---- */
function ciel(){const hz=geo.hz,m=M(),mg=24;sky=can(W+mg*2,hz+H*.12,c=>{c.translate(mg,0);const h2=hz+H*.12;
  c.fillStyle=lg(c,0,0,0,hz,[[0,'#080c20'],[.34,'#18224a'],[.7,'#3a4a7c'],[.9,'#6a7bab'],[1,'#8d9bc4']]);c.fillRect(-mg,0,W+mg*2,h2);
  /* ciel brossé : longues touches qui suivent la lune et s'éteignent en s'éloignant */
  {const q=rn(41);c.lineCap='round';for(let i=0;i<110;i++){const d=m.r*(1.08+q()*2.2),a=q()*TAU,l=.16+q()*.3,f=1-cl((d/m.r-1)/3.8);c.strokeStyle=i%3?'rgba(140,162,222,'+(.03*f*f)+')':'rgba(6,10,30,'+(.045*f)+')';c.lineWidth=(4+q()*11)*geo.cen.u;c.beginPath();c.ellipse(m.x,m.y,d*1.25,d,0,a,a+l);c.stroke()}}
  const r=rn(7);for(let i=0;i<190;i++){const x=-mg+r()*(W+mg*2),y=r()*r()*hz*.95,z=r()<.88?1.1:1.9;if(Math.hypot(x-m.x,y-m.y)<m.r*1.1)continue;c.fillStyle=i%7?'#eef0fb':'#ffe9c4';c.globalAlpha=.18+r()*.6;c.beginPath();c.arc(x,y,z*.6,0,TAU);c.fill()}c.globalAlpha=1;
  lune(c,m.x,m.y,m.r,['#fdfbf3','#dfe3ef','#aab4d2','#6f7ca6'],9);
  /* cumulus dressés à l'horizon, de part et d'autre : ils tiennent les bords et laissent la lune seule au milieu ; un banc étiré devant elle */
  const L=[m.x,m.y],CR=['#141b3a','#26315a','#435180','#7b8ab8','#bcc8ea','#f6f7ff'],fd='#7887b4';
  for(const [d,w,h,s,v,k] of [[-4.7,3,1.05,41,.2,.4],[4.9,3,1,43,.2,.4],[-3.2,2.9,1.12,11,.24,.5],[3.1,2.3,.86,37,.24,.5],[-2,1.9,.62,23,.3,.55],[2.05,1.7,.56,31,.3,.55],[-1.3,1.3,.26,47,.38,.5],[1.35,1.2,.26,53,.38,.5]]){const x=m.x+d*m.r;if(x+w*m.r<-mg||x-w*m.r>W+mg)continue;amas(c,x,hz+H*.03,m.r*w,m.r*h,s,CR,v,k,L,fd)}
  bancN(c,m.x-m.r*.62,m.y+m.r*.3,m.r*1.9,m.r*.24,5,CR,.36,.5,L);bancN(c,m.x+m.r*.95,m.y-m.r*.2,m.r*1.5,m.r*.18,11,CR,.36,.5,L);
  crete(c,-mg,W+mg,hz+H*.012,H*.075,11,teinte(LOIN,'#7f8db4',.5),m.x,h2);
  c.fillStyle=lg(c,0,hz-H*.06,0,hz+H*.03,[[0,'rgba(150,164,204,0)'],[1,'rgba(158,172,212,.7)']]);c.fillRect(-mg,hz-H*.06,W+mg*2,H*.18);
  crete(c,-mg,W+mg,hz+H*.05,H*.05,29,teinte(LOIN,'#5c6a92',.36),m.x,h2);
  c.fillStyle=lg(c,0,hz,0,hz+H*.08,[[0,'rgba(128,143,186,0)'],[1,'rgba(128,143,186,.6)']]);c.fillRect(-mg,hz,W+mg*2,H*.12)});sky.mg=mg}
/* ---- mer de nuages : une bande par rang, de l'horizon au rempart ; chaque tour sort entre deux bandes ---- */
function mer(){const hz=geo.hz,t=geo.towers,ml=M();let Y=[hz+H*.045];const yb=t[2].y+32*t[2].s,ym=t[1].y+50*t[1].s,yf=t[0].y+62*t[0].s;if(geo.aff){for(const q of [...t].sort((a,b)=>a.y-b.y))Y.push(q.y+HUB_T.affiche.nue*q.s);Y=Y.sort((a,b)=>a-b).filter((y,i,a)=>!i||y-a[i-1]>H*.018);const z=Y[Y.length-1];Y.push(z+(H-z)*.5)}else Y.push(yb,lp(yb,ym,.52),ym,lp(ym,yf,.5),yf,yf+(H-yf)*.34,yf+(H-yf)*.7);
  rows=Y.map((y,j)=>{const z=Math.max(H*.012,(y-hz)*(geo.aff?.24:.2)),mg=z*1.6+12,next=Y[j+1]||H,h=next-y+z*4.6,w=W+mg*2,f=cl((y-hz)/(H-hz));
    const v=lp(.44,.17,Math.pow(f,.6)),e=can(w,h,c=>bandeN(c,{w,h,z,seed:13+j*17,R:teinte(MER2,'#0c1126',.04+.16*f),lx:ml.x+mg,ly:ml.y-y,larg:geo.aff?geo.L*lp(.3,.42,f):W*(.5-.1*f),v,k:lp(.62,.7,f),creux:geo.aff?.9:.5}),D*(j>4?.75:1));
    return{e,x:-mg,y:y-z*1.05,w,h,z,at:y,j}});}
/* ---- tours ---- */
const prof=n=>{const h=(n%3)*5;return{h,roof:y=>{const u=cl((-128-y)/(50+h));return 20.5*Math.pow(1-u,1.55)+.7*(1-u)},tip:-178-h}};
const PORTE='M-7.4 -95V-111.5Q-7.4 -120.5 0 -120.5Q7.4 -120.5 7.4 -111.5V-95Z';
const THEME={1:['#b4482a',.34],2:['#2f9a8e',.36],3:['#5f7f33',.4]};      /* matière du toit d'une tour découverte ; les autres gardent la forme et la pierre communes */
function fenetre(c,n,st,eye){const on=st==='play'||st==='done',col=LB.vol.rgb(LB.CH_COL[n]||'#8a8a9a'),C=on?[mx(col,'#1a0d18',.62),mx(col,'#2a1420',.2),mx(col,'#fff6dc',.45)]:ETEINT;
  const p=new Path2D(PORTE);c.fillStyle='#05070f';c.save();c.translate(0,0);c.lineWidth=2.6;c.strokeStyle='#070a15';c.stroke(p);c.restore();
  c.save();c.clip(p);c.fillStyle=css(C[0]);c.fillRect(-9,-123,18,30);c.fillStyle=css(C[1]);c.beginPath();c.ellipse(0,-99,9,13,0,0,TAU);c.fill();c.fillStyle=css(C[2]);c.beginPath();c.ellipse(0,-95,6,6.5,0,0,TAU);c.fill();
  c.restore();
  /* deux baies de côté, vues de biais */
  for(const s of[-1,1]){const x=s*11.9;c.fillStyle=css(C[1]);c.beginPath();c.moveTo(x-1.5,-96);c.lineTo(x-1.5,-110);c.quadraticCurveTo(x,-119,x+1.5,-110);c.lineTo(x+1.5,-96);c.closePath();c.fill();c.strokeStyle='#070a15';c.lineWidth=.9;c.stroke()}
  return on?col:null}
function tour(t){const {n,s,depth}=t,st=shown[n],side=t.x<M().x?1:-1,eye=(geo.hz-t.y)/s,D_=430,P=prof(n),brume=(1-depth)*.42,f=a=>teinte(a,'#5d6b93',brume),RP=f(PIERRE),RR=f(ROC),on=st==='play'||st==='done'||st==='soon',th=THEME[n]&&on?THEME[n]:null,RT=f(th?ARDOISE.map((a,i)=>mx(a,mx(th[0],a,.25+.1*i),th[1]*1.6)):ARDOISE);
  const w=130,h=300,e=can(w*s,h*s,c=>{c.scale(s,s);c.translate(w/2,205);
    const ru=ramp(teinte(MER,'#101628',.08+.25*depth),.42);
    piton(c,{seed:50+n*7,w:33,h:88,y:4,n:9,side,R:RR,fond:ru});
    /* socle, fût, ombre portée du chapiteau */
        const o={eye,D:D_,side,R:RP};
    revol(c,{...o,prof:y=>27.5-(8-y)*.08,y0:8,y1:-5,hh:6.5,sw:11,seed:n*3+1});let v=revol(c,{...o,prof:y=>26,y0:-5,y1:-7.5,hh:3,sw:14,seed:n*3+2,lum:th2=>.45+.5*Math.max(0,Math.sin(th2)*side)});arete(c,v,-7.4,RP,side,1.05,.9);
    v=revol(c,{...o,prof:y=>21+(y+7)/73*6,y0:-7,y1:-81,hh:8.2,sw:11,seed:n*5+3,lum:(a,y)=>{const m=Math.sin(a)*side;return(.15+.12*Math.cos(a)+.82*Math.pow(Math.max(0,(m-.16)/.84),1.45))*(y<-70?.5:1)}});
    /* bandeau de pierre à mi-hauteur */
    v=revol(c,{...o,prof:y=>18.9,y0:-42,y1:-45,hh:3,sw:9,seed:n+61,lum:a=>.32+.62*Math.max(0,Math.sin(a)*side)});
    /* meurtrière */
    c.fillStyle='#05070f';c.fill(new Path2D('M-2.6 -20V-32Q0 -37 2.6 -32V-20Z'));c.strokeStyle=css(ramp(RP,.6),.7);c.lineWidth=.8;c.beginPath();c.moveTo(-side*3.1,-20);c.lineTo(-side*3.1,-32);c.stroke();
    /* corbeaux sous la galerie */
    for(let i=0;i<9;i++){const a=-1.35+i*.3375,x=Math.sin(a),k=Math.sin(a)*side;poly(c,[[x*15.6-1.5*Math.cos(a)-.5,-79],[x*22-1.7*Math.cos(a)-.5,-86],[x*22+1.7*Math.cos(a)+.5,-86],[x*15.6+1.5*Math.cos(a)+.5,-79]],css(ramp(RP,.2+.55*Math.max(0,k))))}
    v=revol(c,{...o,prof:y=>23.4,y0:-85,y1:-93,hh:4.2,sw:8,seed:n*7+5});
    /* plancher de la galerie, vu d'en haut quand l'œil est au-dessus */
    const fl=Math.abs(23.4*(-93-eye)/D_);if(-93>eye){c.fillStyle=css(ramp(RP,.5));c.beginPath();c.ellipse(0,-93,23.4,fl,0,0,TAU);c.fill();c.fillStyle='rgba(5,7,17,.45)';c.beginPath();c.ellipse(-side*3,-93,18,fl*.8,0,0,TAU);c.fill()}
    /* beffroi */
    revol(c,{...o,prof:y=>15,y0:-92,y1:-123,hh:5.4,sw:7,seed:n*11+7});const lum=fenetre(c,n,st,eye);
    if(lum){const l=mx(lum,'#fff0cc',.25);c.strokeStyle=css(l,.85);c.lineWidth=.9;c.stroke(new Path2D('M-8.2 -95V-111.5Q-8.2 -121.4 0 -121.4Q8.2 -121.4 8.2 -111.5V-95'));
      /* la lumière sort de la baie et se pose sur la galerie et le fût, en aplats */
      c.fillStyle=css(l,.42);c.beginPath();c.ellipse(0,-92.4,11,Math.max(1.4,fl*.7),0,0,TAU);c.fill();c.fillStyle=css(lum,.2);poly(c,[[-9,-85],[9,-85],[12,-62],[-12,-62]],css(lum,.12));poly(c,[[-6,-85],[6,-85],[7,-72],[-7,-72]],css(lum,.16))}
    v={pt:(a,y)=>[Math.sin(a)*23.4,y+Math.cos(a)*23.4*(y-eye)/D_]};arete(c,v,-93,RP,side,1.15,1);
    /* toit d'ardoises */
    revol(c,{...o,R:RT,prof:y=>20.5,y0:-124,y1:-128,hh:4,sw:6,seed:n+71,lum:a=>.08+.5*Math.max(0,Math.sin(a)*side)});
    v=revol(c,{...o,R:RT,prof:P.roof,y0:-127,y1:P.tip,hh:4.1,sw:4.6,j:.35,bruit:.2,ecaille:1,seed:n*13+9});
    v={pt:(a,y)=>[Math.sin(a)*20.6,y+Math.cos(a)*20.6*(y-eye)/D_]};arete(c,v,-127,RT,side,1.1,1);
    /* liseré de lune : le profil tourné vers elle */
    c.strokeStyle=css(mx('#eef3ff','#7e8cb4',brume),.62+.3*depth);c.lineWidth=1.25;c.lineCap='round';c.lineJoin='round';c.beginPath();for(let i=0;i<=16;i++){const y=lp(P.tip,-127.5,i/16);c[i?'lineTo':'moveTo'](side*P.roof(y),y)}c.stroke();
    c.beginPath();c.moveTo(side*15,-122);c.lineTo(side*15,-93.5);c.moveTo(side*23.4,-92.5);c.lineTo(side*23.4,-85.5);c.moveTo(side*15.2,-80);c.lineTo(side*20.8,-9);c.moveTo(side*27.2,-3);c.lineTo(side*27.6,7);c.stroke();
    c.strokeStyle='#0d1120';c.lineWidth=1.1;c.beginPath();c.moveTo(0,P.tip+3);c.lineTo(0,P.tip-15);c.stroke();c.fillStyle='#c9a45e';c.beginPath();c.arc(0,P.tip-15.5,1.3,0,TAU);c.fill();
    if(st==='soon'){c.strokeStyle=LB.CH_COL[n];c.lineWidth=1.2;c.stroke(new Path2D(PORTE))}
  });return{e,ox:-w/2*s,oy:-205*s,w:w*s,h:h*s,n,side}}
function tours(){twr=geo.towers.map(tour)}
/* ---- rempart : boîte en perspective, point de fuite sous la lune ---- */
function voile(c,m,seed,t){const r=rn(seed),y=geo.hz+(H-geo.hz)*m[0],w=W*m[1],span=W+w*2;for(let i=0;i<3;i++){const x=((r()*span+i*span/3+t*m[2])%span)-w*1.5;c.globalAlpha=m[3]*(.7+.3*Math.sin(t*.2+i*2));const yy=y+(r()-.5)*H*.05;if(vu(x,yy,x+w,yy+w*.16))c.drawImage(vo,x,yy,w,w*.16)}c.globalAlpha=1}
function fanion(c,t,x,y,s,n,st){const h=prof(n).h,on=st!=='closed'&&LB.CH_COL[n],col=on?mx(LB.CH_COL[n],'#1c2240',.28):mx('#566287','#1c2240',.2),N=6,L=21;c.save();c.translate(x,y);c.scale(s,s);c.translate(0,-192-h);
  const w=i=>Math.sin(T*3.4+n*1.9-i*.95)*(.35+i*.42),pt=[];for(let i=0;i<=N;i++)pt.push([i/N*L,w(i)+i*.35]);
  c.beginPath();c.moveTo(0,0);for(let i=1;i<=N;i++)c.lineTo(pt[i][0],pt[i][1]+i*.12);c.lineTo(L*.82,pt[N][1]+4.2);for(let i=N;i>=0;i--)c.lineTo(pt[i][0]*(i===N?.98:1),pt[i][1]+8-i*.32);c.closePath();c.fillStyle=css(col);c.fill();
  c.save();c.clip();for(let i=0;i<N;i++){const d=w(i+1)-w(i);c.fillStyle=d>0?'rgba(6,8,22,'+Math.min(.42,d*.32)+')':'rgba(236,240,255,'+Math.min(.34,-d*.3)+')';c.fillRect(i/N*L,-8,L/N+.3,24)}c.restore();c.restore()}
/* cloche dans la baie, en volume */
const CL=new Path2D('M-1.2 -1H1.2V2.2Q5 3 5.2 10L7.2 15H-7.2L-5.2 10Q-5 3 -1.2 2.2Z');
function clocheD(c,x,y,s,n,on){const SW=HUB_T.swing,b=ringAt[n],a=rm()?0:Math.sin(T*.9+n)*.025+(b!=null&&T>=b?Math.sin((T-b)*SW.speed)*SW.amp*Math.max(0,1-(T-b)/SW.dur):0);c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.rect(-7.4,-120.5,14.8,25.5);c.clip();c.translate(0,-117);c.rotate(a);
  c.fillStyle=on?'#1a1524':'#1c2233';c.fill(CL);c.save();c.clip(CL);c.fillStyle=on?'rgba(255,236,190,.5)':'rgba(190,200,226,.32)';c.fillRect(-7.4,13.2,15,1.2);c.fillRect(2.6,0,1.1,14);c.restore();c.fillStyle='#0c0f1b';c.beginPath();c.arc(Math.sin(a*3)*2,16.6,1.7,0,TAU);c.fill();c.restore()}
/* ---- feu de la tour I : langues qui sortent de la baie, longent le toit et se détachent (LB.fx.langue) ---- */
return{draw,cote,amas,bancN}})();   /* amas, bancN : nuages, repris par la cour d'entraînement (09-cour-decor.js) */
