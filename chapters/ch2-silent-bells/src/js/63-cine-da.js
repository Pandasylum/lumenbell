/* ---------- Intro et outro du Chapitre II : plans de la maquette A17 (docs/decisions/da/maquette-a17-intro-outro.html) ----------
   Le code de dessin est celui de la maquette (fonctions copiées, noms inchangés), dans une fermeture pour ne pas heurter les noms du jeu.
   Écarts voulus : le Phare de pierre est celui du jeu (DA3().phare, 41-beacon-da.js, lisere et épave en option) ; les éléments qui ne bougent
   pas (maisons, récifs, tissu) sont mémorisés ; le titre de l'intro est LB.title et le carton « à suivre » LB.nextCard (séries) ; la police est
   celle du jeu (LB.FONT.display) ; fondus, légendes et coupes sont ceux de LB.cine. Les durées (CINE_D) et les textes sont ceux de 64-prologue.js / 76-epilogue.js.
   Entrée : CDA.intro(i,t) (plans A à E) et CDA.outro(i,t) (cartons 1 à 5), t en secondes depuis le début du plan, dans le contexte courant (ctx). */
const CDA=(()=>{let M=null;const bati=()=>{
const D=DA3(),{sansFond,K,P,W,H,G,TAU,TX,glow,lisere,pc,tr,touches,ridge,lg,rnd,chaine,nouvCalque,mettre,PC,SOUCHE,LISTE,abs,P_,riv,berniques,coul,RLIT,ARM_,VG}=D.X;
const cl=v=>Math.max(0,Math.min(1,v)),seg=(t,a,d)=>cl((t-a)/d),eio=k=>k<.5?2*k*k:1-(-2*k+2)**2/2,lp=(a,b,k)=>a+(b-a)*k;
const S=d=>new Path2D(d);
const mk=()=>{const e=nouvCalque();e.width=1600;e.height=900;const x=e.getContext('2d');x.setTransform(K,0,0,K,0,0);return[e,x]};
const A1=mk(),A2=mk();
const net=a=>{const x=a[1];x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,1600,900);x.setTransform(K,0,0,K,0,0);return x};
function ourle(c,fn,col='#a6e3cc',dx=-1.7,dy=1.3,a=A1){const x=net(a);x.save();fn(x);x.restore();c.drawImage(a[0],0,0,W,H);c.save();c.globalAlpha*=.9;c.drawImage(lisere(a[0],dx,dy,col),0,0,W,H);c.restore()}
function camera(c,x,y,z,fn){c.save();c.translate(W/2,H/2);c.scale(z,z);c.translate(-x,-y);fn();c.restore()}
function ciel(c,st,etoiles=0){c.fillStyle=lg(c,0,-80,0,G,st);c.fillRect(-300,-200,W+600,H+400);const r=rnd(5);for(let i=0;i<etoiles;i++){c.fillStyle=`rgba(220,255,240,${.12+r()*.5})`;c.fillRect(r()*W,r()*r()*250,r()<.9?1:2,1)}}
const NUIT=[[0,'#030b12'],[.5,'#0b2e38'],[.85,'#1f5c60'],[1,'#3d8a84']];
const AUBE=[[0,'#18233f'],[.42,'#4a4568'],[.68,'#a86a6c'],[.86,'#e9a072'],[1,'#ffd9a0']];
function brume(c,t,y,h,a,k,rgb='140,214,198',v=6){const q=rnd(k);for(let i=0;i<10;i++){const x=((q()*1300+t*v)%1300)-170,w=100+q()*190;c.save();c.translate(x,y+(q()-.5)*h);c.scale(w,h*.6);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.beginPath();c.arc(0,0,1,0,TAU);c.fill();c.restore()}}
function mer(c,t,y,haut,bas,reflet='160,235,212'){c.fillStyle=lg(c,0,y,0,H,[[0,haut],[1,bas]]);c.fillRect(-300,y,W+600,H-y+200);const r=rnd(9);for(let i=0;i<170;i++){const k=r()*r(),yy=y+3+k*(H-y),x=((r()*1100+Math.sin(t*.8+i)*9)%1100)-70;c.strokeStyle=`rgba(${reflet},${.07+r()*.24*(1-k)})`;c.lineWidth=1+k*1.6;c.beginPath();c.moveTo(x,yy);c.lineTo(x+10+r()*46*(.4+k),yy);c.stroke()}}
const recif=(x,y,w,h)=>`M${x-w} ${y}L${x-w*.78} ${y-h*.5}L${x-w*.62} ${y-h*.34}L${x-w*.44} ${y-h}L${x-w*.2} ${y-h*.78}L${x+w*.18} ${y-h*.9}L${x+w*.4} ${y-h*.62}L${x+w*.58} ${y-h*.86}L${x+w*.8} ${y-h*.3}L${x+w} ${y}Z`;
function veilleurCorps(c,t){const w=Math.sin(t*TAU*2),v=Math.sin(t*TAU*2+1.7);c.translate(262,G);c.scale(1.06,1.06);
 const N='#222a5a',N_F='#171c42',NL='rgba(116,132,208,.36)',NO='rgba(5,4,24,.55)';
 const cape=`M6 -102C-16 -100 -29 -84 -40 -65C-56 -46 ${-80+v*6} ${-45+w*5} ${-110+w*8} ${-52+v*8}C${-96+w*4} ${-33+v*3} ${-81+v*4} -25 ${-94+v*6} ${-12+w*3}C-66 -14 -46 -7 -30 -3L8 -6C13 -34 18 -68 15 -95Z`;
 pc(c,cape,lg(c,8,-96,-100,-20,[[0,'#2b346c'],[1,'#161a40']]),[[`M-4 -94C-28 -68 -54 -50 ${-104+w*8} ${-52+v*8}C-72 -40 -36 -52 -8 -76Z`,NL,.8],[`M-4 -72C-20 -44 -42 -25 ${-88+v*6} ${-15+w*4}C-62 -11 -38 -15 -30 -19C-17 -31 -6 -48 1 -61Z`,NO,.8],['M-2 -58C-8 -34 -18 -14 -32 -3L-17 -3C-8 -21 -1 -38 3 -52Z',NL,.6]]);
 /* jambe et botte lointaines (plus hautes), puis proches */
 pc(c,'M7 -22L9 -9Q8 -4 14 -4L28 -4Q28 -10 18 -11L17 -22Z',N_F,[],3);
 /* robe : flanc proche dans l'ombre, face tournée vers la droite */
 pc(c,'M-14 -90Q2 -96 16 -90C19 -64 23 -38 30 -13Q20 -8 12 -9Q0 -4 -17 -7C-13 -34 -15 -62 -14 -90Z',N,[['M-14 -90L-3 -90C-2 -58 -4 -30 -8 -6L-17 -7C-13 -34 -15 -62 -14 -90Z',NO],['M15 -90C19 -64 23 -38 30 -13L23 -11C18 -36 13 -62 9 -90Z',NL]],8);
 pc(c,'M-14 -19L-14 -6Q-23 -4 -21 2L-2 2L-1 -18Z','#171a38',[['M-14 -6Q-23 -4 -21 2L-12 2Q-12 -4 -4 -6Z',NL]],5);
 /* tabard crème, courbé autour du corps */
 pc(c,'M0 -89Q8 -86 15 -89C17 -64 20 -40 27 -13L19 -18L12 -10C11 -36 7 -62 0 -89Z',lg(c,2,-89,24,-10,[[0,'#fbeecb'],[1,'#bb9e8a']]),[['M10 -88C13 -60 16 -36 21 -14L27 -13C20 -40 17 -64 15 -89Z','rgba(120,80,90,.28)']],5);
 tr(c,'M7 -85C11 -60 13 -38 18 -19','rgba(140,102,72,.5)',.9);
 tr(c,'M9.6 -70.5a3.8 3.8 0 1 0 .1 0M10 -70.5V-76','#6a4428',1.6);
 /* ceinture : vue d'en haut, elle plonge */
 pc(c,'M-14 -57Q3 -47 19 -55L20 -49Q3 -40 -13 -50Z','#40261f',[['M-14 -57Q3 -47 19 -55L19 -53Q3 -45 -14 -55Z','rgba(255,196,130,.55)']],4);
 c.fillStyle='#dcae5c';c.fill(P('M7 -50.5L14 -52L15 -45.5L8 -44Z'));
 pc(c,'M-9 -50Q-12 -40 -16 -34Q-11 -31 -6 -35Q-4 -43 -3 -49Z','#33201f',[],4);
 /* mantelet sur les épaules */
 pc(c,'M-17 -91C-4 -99 15 -98 23 -87C22 -81 18 -78 13 -80Q0 -70 -15 -74C-23 -77 -23 -86 -17 -91Z','#2d356a',[['M-17 -91C-4 -99 15 -98 23 -87Q4 -94 -18 -84Z',NL],['M8 -94L24 -86L14 -79L6 -80Z',NO]],7);
 tr(c,'M-15 -75Q0 -71 13 -80','rgba(190,150,200,.5)',1);
 /* casque à capuche */
 pc(c,'M-11 -92C-15 -119 -3 -130 8 -130C23 -128 29 -113 25 -93Q15 -84 4 -85Q-7 -86 -11 -92Z','#1d2146',[['M-9 -96C-12 -116 -3 -126 8 -127Q-2 -113 -1 -96Q-3 -90 -7 -91Z',NL,.5],['M7 -125C20 -123 26 -112 23 -94Q14 -87 5 -88C1 -103 1 -115 7 -125Z','rgba(4,3,18,.6)']],8);
 tr(c,'M-10 -94Q-16 -126 7 -130.5Q23 -130 27.5 -113','#3b4280',3);
 c.save();c.shadowColor='#ffe58a';c.shadowBlur=5*K;c.fillStyle='#ffedae';c.fill(P('M9 -112L23 -110.5L22 -106.5L10 -107.5Z'));c.fillRect(14.6,-108,2.5,13);c.restore();
 /* hampe, bras, main, clochette */
 tr(c,'M34 0L59.8 -141','#17101e',4.4);tr(c,'M36.4 -3L61.4 -139','rgba(255,220,140,.75)',1.1);
 tr(c,'M10 -76Q21 -58 42 -66','#242b58',10);tr(c,'M12 -79Q24 -64 40 -69.5','rgba(130,142,215,.6)',1.6);tr(c,'M33 -63L36.5 -71','#40261f',5);
 pc(c,'M41 -71Q49 -73 50.5 -66Q50 -59.5 43 -60.5Q39 -65 41 -71Z','#d4ac86',[],3);tr(c,'M44 -68L50 -67M43 -64.5L49 -63.5','rgba(60,30,30,.7)',.8);
 }
function lanterne(c,L,t,f){const w=Math.sin(t*TAU*2),laiton=lg(c,-14,-22,14,16,[[0,'#d9a55a'],[.5,'#7a5230'],[1,'#3a2420']]);
 const rem=(d,col)=>{c.fillStyle=col;c.fill(P(d))};
 c.save();c.translate(...L);c.scale(1.06,1.06);
 /* verre */
 const v=c.createRadialGradient(0,2,1,0,1,17);v.addColorStop(0,'#fffbe3');v.addColorStop(.45,LB.BRAND.lantern);v.addColorStop(1,'#d98a2c');
 c.save();c.shadowColor=LB.BRAND.lantern;c.shadowBlur=14*K*f;rem('M-11.5 -12Q0 -8 11.5 -12L8.5 12Q0 15.5 -8.5 12Z',v);c.restore();
 rem('M5 -10L11.5 -12L8.5 12L4 13.5Z','rgba(150,70,30,.32)');
 /* flamme */
 const h=1+.12*Math.sin(t*TAU*5)+.06*Math.sin(t*TAU*9),q=Math.sin(t*TAU*3)*1.2;
 c.save();c.translate(-.5,7);c.scale(1,h);c.shadowColor='#fff3b0';c.shadowBlur=8*K;rem(`M${q} -17C${3+q*.5} -11 5.5 -6 4.5 -2.5C3 2 -3 2 -4.5 -2.5C-5.5 -6 -2 -10 ${q} -17Z`,'#fffbe3');c.restore();
 /* montants */
 tr(c,'M-11.5 -12L-8.5 12M11.5 -12L8.5 12','#4a2f22',2.2);tr(c,'M-5 -10.4L-3.8 13.8M5 -10.4L4 13.6','#5a3a24',1.3);tr(c,'M-12 -11L-9.2 11','rgba(255,224,150,.8)',.8);
 /* chapeau */
 c.fillStyle=laiton;c.fill(P('M-15 -12Q-8 -15 -4.5 -22L4.5 -22Q8 -15 15 -12Q0 -6.5 -15 -12Z'));
 tr(c,'M-15 -12Q0 -6.5 15 -12','#ffe9ae',1.2);tr(c,'M-14 -12.8Q-7.5 -15.5 -4.3 -21.5','rgba(255,232,170,.85)',1);tr(c,'M1 -22Q3 -15 5 -9.6','rgba(40,20,24,.45)',1.4);
 c.fill(P('M-4.5 -22Q0 -27 4.5 -22Z'));c.strokeStyle='#c79a55';c.lineWidth=1.8;c.beginPath();c.arc(0,-28.5,3.8,0,TAU);c.stroke();
 /* socle */
 c.fillStyle=laiton;c.fill(P('M-11 11Q0 16 11 11L8 16.5Q0 20 -8 16.5Z'));tr(c,'M-11 11Q0 16 11 11','#ffe9ae',1);c.fill(P('M-3.5 17.5H3.5L2 22H-2Z'));
 /* bras et clochette */
 tr(c,'M7 16Q15 20 19 14','#8a6236',1.8);c.translate(19,14.5);c.rotate(w*.16);tr(c,'M0 0V4','#c79a55',1.2);
 c.fillStyle=lg(c,-6,0,6,0,[[0,'#ffe9ae'],[.45,'#dcae5c'],[1,'#7a5230']]);c.fill(P('M-4.5 12C-4 2 4 2 4.5 12L6.5 14.5H-6.5Z'));tr(c,'M-6.5 14.5H6.5','#6a4426',1);c.fillStyle='#4a2f22';c.beginPath();c.arc(0,16,1.4,0,TAU);c.fill();
 c.restore()}
const VEIL=(()=>{const [e,x]=mk();veilleurCorps(x,0);x.setTransform(K,0,0,K,0,0);touches(x,[140,270,200,170],420,'rgba(160,178,255,.11)',171,2.5,12,2.6);touches(x,[140,270,200,170],260,'rgba(3,2,22,.2)',177,2.4,14,3);
  const [o,oc]=mk();oc.setTransform(1,0,0,1,0,0);oc.drawImage(e,0,0);oc.drawImage(lisere(e,1.5,1.2,'#9ff0d8'),0,0);return o})();
const LANT=[262+61*1.06,G-157*1.06];
function veilleur(c,t,dx=0,lean=0,pale=0,marche=0){const f=(1+.05*Math.sin(t*9))*(1-pale*.55);
  c.save();c.translate(dx,marche?-Math.abs(Math.sin(t*9))*3*marche:0);
  glow(c,LANT[0],G+8,150,'255,214,110',.34*f);c.fillStyle='rgba(2,6,10,.6)';c.beginPath();c.ellipse(262,G+3,40,5,0,0,TAU);c.fill();
  c.translate(262,G);c.rotate(lean);c.translate(-262,-G);
  c.drawImage(VEIL,0,0,W,H);glow(c,...LANT,150*f,'255,221,112',.4*(1-pale*.6));glow(c,...LANT,66*f,'255,226,120',.75*(1-pale*.6));lanterne(c,LANT,(t/4.8)%1,f);c.restore()}
function clocheMuette(c,mot,rev){
  tr(c,'M-13 -76a13 13 0 0 1 26 0','#120a0c',13);tr(c,'M-13 -76a13 13 0 0 1 26 0','#4a2c24',7);
  pc(c,'M-54 2Q0 -24 54 2Q0 26 -54 2Z','#08040a',[],12);
  const lev='M-60 5C-46 -6 -46 -28 -38 -52Q-28 -80 0 -80Q28 -80 38 -52C46 -28 46 -6 60 5L48 4L42 19L32 3L20 6L12 -4L0 4L-10 -5L-18 8L-26 1L-34 22L-44 4Z';
  pc(c,lev,lg(c,-52,-70,42,10,[[0,'#7a442e'],[.5,'#38211f'],[1,'#180e14']]),[['M-60 5C-46 -6 -46 -28 -38 -52Q-28 -80 0 -80Q-20 -68 -26 -44C-30 -24 -30 -10 -34 -2Z',RLIT],['M16 -78Q32 -72 38 -52C46 -28 46 -6 60 5L24 -4C30 -32 26 -58 16 -78Z',ARM_]],16);
  tr(c,'M-47 -13Q0 -34 47 -13','rgba(8,3,6,.9)',3.6);tr(c,'M-47 -16Q0 -37 47 -16','rgba(255,174,122,.45)',1.3);tr(c,'M-37 -52Q0 -68 37 -52','rgba(8,3,6,.8)',2.8);
  c.save();c.font='800 13px '+LB.FONT.display;c.textAlign='center';c.fillStyle='rgba(10,4,6,.95)';c.fillText(mot,0,-27);if(rev>0){c.globalAlpha=rev;c.shadowColor='#d6fff0';c.shadowBlur=7;c.fillStyle='#cfeee2';c.fillText(mot,-.5,-27.6)}c.restore();
  tr(c,'M-6 2L-4 20','#12090c',6);pc(c,'M-4 10L1 16L11 18L4 23L6 31L-2 26L-9 33L-9 24L-17 21L-9 17Z','#1c1014',[],5);
  berniques(c,32,-14,26,22,6,23);coul(c,[[-22,-66,40,5],[2,-56,34,3,VG],[26,-48,34,4]])}
const CHUTE=(()=>{const o={},v={  /* [x, y au repos, angle, instant] ; tout reste au sol */
 tete:[-222,-44,-1.5,5.2],cage:[-70,-28,1.45,4.9],epL:[150,-22,1.62,4.55],epR:[262,-22,-1.6,4.65],
 yL:[-104,-14,.3,4.45],yR:[118,-14,-.4,4.75],rR1:[190,-8,.1,4.7],rR2:[-120,-8,-.15,4.8],
 brasLH:[-126,-10,1.9,4.85],brasLB:[96,-6,-1.2,4.95],brasRH:[226,-12,1.2,5.05],ancre:[206,-86,-.62,5.3],cape:[128,-8,1.5,5.6],veilleuse:[40,-10,1.5,5.1]};
 for(const k in v){const [x,y,r,ft]=v[k],q=P_[k][3];o[k]={x,y,r,sx:q.sx*(k==='tete'?.95:1),sy:q.sy*(k==='tete'?.95:1),ft}}
 o.ancre.sx=o.ancre.sy=.6;return o})();
const ZAPS=[.5,.72,.94,1.16,1.38,1.6,1.8];
function fele(c,q,k){if(k<=0)return;c.save();c.translate(q.x,q.y);c.rotate(q.r);c.scale(q.sx,q.sy);c.translate(0,30);
  const pts=[[2,-80],[10,-68],[22,-58],[16,-44],[30,-34],[24,-18],[36,-4]];let L=0;for(let i=1;i<pts.length;i++)L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
  let rest=L*k;const chemin=()=>{let r=rest;c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length&&r>0;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]),f=Math.min(1,r/d);c.lineTo(lp(pts[i-1][0],pts[i][0],f),lp(pts[i-1][1],pts[i][1],f));r-=d}};
  c.lineJoin='miter';chemin();c.strokeStyle='#050208';c.lineWidth=5.4;c.stroke();c.translate(2.8,0);chemin();c.strokeStyle='rgba(230,255,244,.95)';c.lineWidth=1.5;c.stroke();c.restore()}
function brisure(c,a){if(a<=0)return;c.save();c.globalAlpha*=a;c.translate(TX,G-222);pc(c,'M-40 10L-34 -16L-25 -2L-17 -30L-8 -6L2 -14L8 2L19 -24L25 -4L35 -12L40 10Q0 -4 -40 10Z','#2a1a1c',[['M-40 10L-34 -16L-30 6Z','rgba(255,174,122,.4)'],['M-17 -30L-8 -6L-14 4Z','rgba(176,244,220,.35)']],6);c.restore()}
const [BOSS,bx]=mk();
function decombres(c,k,sansTete){const [e,x]=[BOSS,bx];x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,1600,900);x.setTransform(K,0,0,K,0,0);
    const pose={};LISTE.forEach(([n,,,T])=>{if(SOUCHE.has(n))pose[n]=abs(T);else if(CHUTE[n])pose[n]=abs(CHUTE[n])});
    [...LISTE.filter(l=>l[0]!=='tete'),...(sansTete?[]:[P_.tete])].forEach(([n])=>{if(!pose[n])return;if(n==='cage'){mettre(x,PC.cageFond,pose[n]);mettre(x,PC.cageFace,pose[n])}else mettre(x,PC[P_[n][1]],pose[n])});
    brisure(x,1);if(!sansTete)fele(x,pose.tete,1);
    x.save();x.globalCompositeOperation='source-atop';x.fillStyle=`rgba(1,12,18,${lp(.38,.8,k)})`;x.fillRect(0,0,W,H);x.restore();
    c.fillStyle='rgba(1,8,12,.7)';c.beginPath();c.ellipse(TX,G+6,250,12,0,0,TAU);c.fill();
    c.drawImage(e,0,0,W,H);c.drawImage(lisere(e,-1.6,1.4,'#d6fff0'),0,0,W,H);
    }
function vignette(c){const v=c.createRadialGradient(520,250,230,480,280,620);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(1,5,10,.68)');c.fillStyle=v;c.fillRect(-10,-10,W+20,H+20)}
/* ---------- le décor : les récifs, la mer retirée, une lune immense derrière le Phare ---------- */
const MX=700,MY=206,MR=168;
const [R_SOL,rs]=mk();
(function(c){const r=rnd(27);
 c.fillStyle=lg(c,0,G,0,H,[[0,'#1d3a40'],[.3,'#0d1d24'],[1,'#03080c']]);c.fillRect(0,G-2,W,H-G+2);
 c.save();c.globalCompositeOperation='screen';for(let i=0;i<190;i++){const y=G+3+r()*r()*(H-G),x=MX+(r()-.5)*(230+(y-G)*2.4);c.strokeStyle=`rgba(150,236,212,${.1+r()*.32*(1-(y-G)/150)})`;c.lineWidth=1+r()*1.6;c.beginPath();c.moveTo(x,y);c.lineTo(x+12+r()*52,y);c.stroke()}c.restore();
 let x=-10;while(x<W){const w=34+r()*70,h=7+r()*8;c.fillStyle=['#16282e','#1b3036','#101f26'][r()*3|0];c.beginPath();c.moveTo(x,G+6);c.lineTo(x+w*.18,G-r()*4);c.lineTo(x+w*.7,G-1-r()*3);c.lineTo(x+w+4,G+7);c.lineTo(x+w*.6,G+h);c.lineTo(x+w*.2,G+h-2);c.fill();c.strokeStyle='rgba(180,245,222,.3)';c.lineWidth=1.3;c.beginPath();c.moveTo(x+w*.18,G-1);c.lineTo(x+w*.68,G-2);c.stroke();x+=w}
 /* récifs noirs au premier plan */
 const roc=(d)=>{c.fillStyle='#03090d';c.fill(S(d));c.strokeStyle='rgba(150,226,206,.28)';c.lineWidth=1.4;c.stroke(S(d))};
 roc('M-5 545V452L26 470L44 430L66 486L98 462L118 506L170 498L210 545Z');
 roc('M965 545V436L936 478L918 448L896 500L862 478L838 520L790 512L764 545Z');
 /* un bâton de Veilleur sans lanterne, calé au pied de la tour */
 c.strokeStyle='#17101e';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(902,G+4);c.lineTo(878,G-86);c.stroke();c.strokeStyle='rgba(176,244,220,.6)';c.lineWidth=1.1;c.beginPath();c.moveTo(904,G+2);c.lineTo(880,G-86);c.stroke();c.strokeStyle='#6a4a32';c.lineWidth=2.4;c.beginPath();c.arc(877,G-92,6,0,TAU);c.stroke();
})(rs);

/* ---------- les pièces de l'Ancien, chacune sur son calque ---------- */
(()=>{const x=rs;
 x.save();x.setTransform(K,0,0,K,0,0);x.lineCap='round';
 const tr=(d,col,w)=>{x.strokeStyle=col;x.lineWidth=w;x.stroke(new Path2D(d))};
 tr(`M878.5 ${G-84}Q866 ${G-92} 863 ${G-81}`,'#8a6236',2.4);
 tr(`M863 ${G-81}V${G-77}`,'#c79a55',1.4);
 x.save();x.translate(863,G-77);x.rotate(.1);const g=x.createLinearGradient(-7,0,7,0);g.addColorStop(0,'#e6cf98');g.addColorStop(.45,'#b89050');g.addColorStop(1,'#5e4428');
 x.fillStyle=g;x.fill(new Path2D('M-5 9C-4.5 -2 4.5 -2 5 9L7.5 12H-7.5Z'));tr('M-7.5 12H7.5','#4a3020',1.2);x.fillStyle='#3a2620';x.beginPath();x.arc(0,14,1.6,0,TAU);x.fill();x.restore();x.restore()})();
/* ---------- INTRO ---------- */
function maison(x,mx,base,w,h,chaud){pc(x,`M${mx} ${base}V${base-h}H${mx+w}V${base}Z`,'#16252b',[[`M${mx} ${base}V${base-h}H${mx+w*.3}V${base}Z`,'rgba(150,215,200,.14)']],8);
  pc(x,`M${mx-8} ${base-h+3}L${mx+w*.5} ${base-h-w*.52}L${mx+w+8} ${base-h+3}Z`,'#0d171d',[[`M${mx-8} ${base-h+3}L${mx+w*.5} ${base-h-w*.52}L${mx+w*.5} ${base-h-w*.4}L${mx+4} ${base-h+3}Z`,'rgba(160,220,204,.2)']],8);
  x.fillStyle=chaud?'#ffd27a':'#060c10';x.fillRect(mx+w*.36,base-h*.68,w*.22,h*.3);tr(x,`M${mx+w*.47} ${base-h*.68}v${h*.3}`,'#16252b',2)}
function barque(x,bx,by,s,a){x.save();x.translate(bx,by);x.rotate(a);x.scale(s,s);pc(x,'M-64 -20Q-50 10 -8 10H20Q54 6 68 -26Q10 -12 -64 -20Z','#33241f',[['M-64 -20Q10 -12 68 -26L64 -19Q8 -6 -60 -13Z','rgba(220,170,130,.4)']],8);tr(x,'M-50 -4Q4 6 56 -10','#120a0c',2);x.restore()}
function p1(c,t){const k=eio(seg(t,0,6));ciel(c,NUIT,90);
  camera(c,lp(480,455,k),lp(270,285,k),lp(1,1.13,k),()=>{
    ridge(c,330,16,4,'#12404a');c.save();c.globalAlpha=.55;phareA(c,772,350,.34,{sansEpave:1});c.restore();
    mer(c,t,346,'#16484e','#06141a');
    const sol=P('M-60 560V392Q120 352 300 378Q470 402 600 452Q700 494 760 560Z');c.fillStyle=lg(c,0,360,0,540,[[0,'#243230'],[1,'#070d10']]);c.fill(sol);
    ourleFixe('maisons',c,x=>{maison(x,52,386,74,58);maison(x,148,376,58,46);maison(x,226,392,86,64,true);maison(x,338,398,60,44);maison(x,10,420,66,50);
      barque(x,478,458,1,.14);barque(x,586,500,1.18,.24);barque(x,150,470,.8,-.08)});
    glow(c,260,350,86,'255,196,110',.55+.05*Math.sin(t*3));
    brume(c,t,360,30,.26,3,'160,214,204',4);brume(c,t,414,36,.3,5,'150,204,196',2.5)});
  brume(c,t,486,50,.3,8,'120,180,176',3)}
/* ombre vague du Sans-nom (decisions/2026-12-06-intro-c2-p2-ombre-sans-nom) : silhouette sans visage, fondu 0 -> 35 % sur le dernier tiers de l'intro (22 s -> 33 s, plans 4 et 5), avant le titre ; fixe à 35 % en mouvement réduit */
const OMBRE_A=.35,INTRO_T=[0,6,13,20,27,33],OMBRE_DEB=INTRO_T[5]*2/3,OMBRE_DUR=INTRO_T[5]/3;
/* l'ombre est la silhouette de la Sans-Fond (sansFond, 41-beacon-da.js), d'une seule encre, tirée dans A2 (calque existant) puis posée en une image derrière le phare : sans lueur (lum:0), sans yeux ni détail */
function ombreSN(c,plan,t,px,py,r){const T=INTRO_T[plan]+t;if(T<OMBRE_DEB)return;const a=OMBRE_A*(LB.motion.reduced()?1:eio(seg(T,OMBRE_DEB,OMBRE_DUR)));if(a<=0)return;
  const x=net(A2);x.save();sansFond(x,px,py,r,LB.motion.reduced()?0:T,1,1,{lum:0});x.restore();
  x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#02080b';x.fillRect(0,0,1600,900);x.globalCompositeOperation='source-over';
  c.save();c.globalAlpha=a;c.drawImage(A2[0],0,0,W,H);c.restore()}
function p2(c,t){const k=eio(seg(t,.4,6));ciel(c,NUIT,110);
  camera(c,lp(480,540,k),lp(270,250,k),lp(1,1.14,k),()=>{
    ridge(c,372,12,6,'#123f48');mer(c,t,384,'#1b555a','#040f15');
    pc(c,recif(560,468,230,78),'#101e24',[],0);
    phareA(c,560,408,.84);
    ourleFixe('recifs',c,x=>{pc(x,recif(560,474,170,66),'#0b161b',[],8);pc(x,recif(332,500,100,56),'#081015',[],8);pc(x,recif(806,494,78,40),'#081015',[],8)});
    brume(c,t,392,26,.24,11);brume(c,t,500,40,.2,13,'140,214,198',9)})}
function p3(c,t){const k=eio(seg(t,0,7));ciel(c,NUIT,60);
  camera(c,lp(450,520,k),300,1.08,()=>{
    c.save();c.globalAlpha=.45;phareA(c,820,296,.3,{sansEpave:1});c.restore();
    mer(c,t,292,'#1a5258','#08222a');
    const flux=Math.sin(t*TAU/3.4)*16;
    c.fillStyle=lg(c,0,360,0,540,[[0,'#38433f'],[1,'#0a1012']]);c.fill(P(`M-80 600V${392}Q220 ${368} 480 ${386}T1040 ${372}V600Z`));
    tr(c,`M-80 ${392+flux}Q220 ${368+flux} 480 ${386+flux}T1040 ${372+flux}`,'rgba(214,255,242,.45)',5);tr(c,`M-80 ${404+flux*1.5}Q240 ${382+flux} 500 ${400+flux*1.4}T1040 ${388+flux}`,'rgba(214,255,242,.18)',2.4);
    const d=flux*.35;
    ourle(c,x=>{const planche=(px,py,a,l,e)=>{x.save();x.translate(px,py);x.rotate(a);pc(x,`M${-l/2} ${-e}L${l/2-14} ${-e}L${l/2} ${-e*.2}L${l/2-8} ${e*.3}L${l/2-4} ${e}L${-l/2+6} ${e}L${-l/2} ${e*.1}Z`,'#4a362b',[[`M${-l/2} ${-e}H${l/2-14}V${-e*.55}H${-l/2}Z`,'rgba(230,180,130,.3)']],6);[-l*.34,l*.28].forEach(n=>{x.fillStyle='#0c0709';x.beginPath();x.arc(n,0,3.4,0,TAU);x.fill();x.fillStyle='#b98a6c';x.beginPath();x.arc(n-.8,-.8,1.8,0,TAU);x.fill()});x.restore()};
      planche(214+d,438,-.13,190,11);planche(300+d,470,.2,150,10);planche(786+d,452,.34,120,9);planche(96,508,.06,150,12);
      /* la voile déchirée */
      pc(x,`M${452+d} 440Q520 410 604 424L586 440L640 452L594 458L612 478Q540 462 470 480L486 462L430 466Z`,'#8d8a78',[[`M${452+d} 440Q520 410 604 424L590 432Q520 424 466 448Z`,'rgba(240,244,220,.45)'],['M520 470L612 478L590 460L540 452Z','rgba(10,20,24,.4)']],8);
      tr(x,'M452 440Q540 452 640 452','rgba(30,30,28,.5)',1.4);
      /* la rame brisée */
      tr(x,`M${656+d} 500L${770+d} 478`,'#6a4c36',7);tr(x,`M${656+d} 497.5L${770+d} 475.5`,'rgba(240,190,130,.45)',1.4);pc(x,`M${660+d} 492Q626 490 604 504Q630 520 662 508Z`,'#6a4c36',[],5);tr(x,`M${770+d} 478l9 -7 -3 8 11 -2`,'#6a4c36',3);
      pc(x,recif(40,520,120,90),'#0a1317',[],8);pc(x,recif(930,540,130,76),'#0a1317',[],8)});
    brume(c,t,300,30,.3,17);brume(c,t,520,46,.18,19)})}
function p4(c,t){const k=eio(seg(t,0,6.5));const lueur=Math.sin(Math.PI*seg(t,2.6,2.4));ciel(c,NUIT,140);
  brume(c,t,470,80,.28,23);
  camera(c,480,lp(286,262,k),lp(1,1.14,k),()=>{
    ombreSN(c,3,t,480,330,330);
    phareA(c,480,1030,2.35,{sansEpave:1,rim:lueur>.35?'#9ffff0':'#a6e3cc'});
    const hx=480,hy=1030-282*2.35;
    if(lueur>0){glow(c,hx,hy,230*lueur+40,'80,240,230',.7*lueur);glow(c,hx,hy+10,70,'200,255,250',.85*lueur);
      c.save();c.globalCompositeOperation='screen';const g=c.createRadialGradient(hx,hy,1,hx,hy,22);g.addColorStop(0,`rgba(235,255,255,${lueur})`);g.addColorStop(1,'rgba(80,240,230,0)');c.fillStyle=g;c.beginPath();c.arc(hx,hy,22,0,TAU);c.fill();c.restore()}});
  brume(c,t,500,60,.22,29,'140,214,198',12)}
/* le Veilleur de dos */
function dos(c,t,px,py,s){const v=Math.sin(t*2.4)*3;
  ourle(c,x=>{x.translate(px,py);x.scale(s,s);
    pc(x,'M-13 -10V0Q-13 3 -7 3H-3V-10ZM3 -10V3H8Q14 3 14 0L13 -10Z','#171a38',[],3);
    pc(x,`M-17 -91Q0 -99 17 -91C24 -60 30 -32 ${38+v} -6Q18 ${-12+v} 6 -4Q-8 ${-10-v*.5} ${-20+v*.4} -3L${-36+v} -8C-28 -34 -24 -62 -17 -91Z`,lg(x,-30,-90,30,0,[[0,'#2b346c'],[1,'#161a40']]),[['M-6 -88C-12 -60 -18 -34 -26 -6L-18 -5C-10 -34 -4 -62 -1 -88Z','rgba(116,132,208,.34)'],['M5 -86C10 -60 14 -34 24 -8L34 -7C24 -34 18 -62 15 -90Z','rgba(5,4,24,.5)']],7);
    pc(x,'M-21 -88Q0 -102 21 -88Q18 -76 0 -70Q-18 -76 -21 -88Z','#2d356a',[['M-21 -88Q0 -102 21 -88Q0 -95 -21 -88Z','rgba(130,150,220,.4)']],7);
    pc(x,'M-18 -94C-20 -122 -8 -130 0 -130C10 -130 20 -122 18 -94Q0 -84 -18 -94Z','#1d2146',[['M-16 -98C-18 -118 -8 -127 0 -127Q-10 -112 -9 -92Z','rgba(116,132,208,.34)']],8);
    tr(x,'M32 0L40 -141','#17101e',4.4);tr(x,'M18 -80Q30 -66 35 -68','#242b58',9)},'#ffe3a0',-1.4,.4);
  const L=[px+40*s,py-157*s];glow(c,...L,180*s,'255,221,112',.5);lanterne(c,L,(t/4.8)%1,1+.05*Math.sin(t*9));glow(c,...L,60*s,'255,226,120',.65)}
function p5(c,t){const k=eio(seg(t,0,5));ciel(c,NUIT,110);
  camera(c,480,lp(285,270,k),lp(1.08,1,k),()=>{
    mer(c,t,404,'#16484e','#050f14');
    ombreSN(c,4,t,796,215,150);
    phareA(c,796,452,.64);
    c.fillStyle=lg(c,0,444,0,560,[[0,'#2c3a39'],[1,'#080e10']]);c.fill(P('M-80 600V500Q200 470 420 466L560 452H850Q900 470 1040 458V600Z'));
    for(let i=0;i<4;i++){const y=458+i*13;tr(c,`M${772-i*30} ${y}H${820+i*10}`,'rgba(180,230,214,.28)',2)}
    c.fillStyle='rgba(2,6,10,.6)';c.beginPath();c.ellipse(318,505,52,8,0,0,TAU);c.fill();
    dos(c,t,314,504,1.16);brume(c,t,452,26,.2,31);brume(c,t,520,40,.16,33)});}
/* ---------- OUTRO ---------- */
function o1(c,t){const k=eio(seg(t,0,6.6)),jour=seg(t,0,5);ciel(c,AUBE,30);
  camera(c,lp(520,480,k),lp(300,262,k),lp(1.2,1,k),()=>{
    glow(c,150,368,420,'255,200,130',.45+.3*jour);const s=c.createRadialGradient(150,376,4,150,376,46);s.addColorStop(0,'#fff6d8');s.addColorStop(1,'#ffbe7a');c.fillStyle=s;c.beginPath();c.arc(150,lp(398,360,jour),40,0,TAU);c.fill();
    ridge(c,380,14,8,'#6d5068');mer(c,t,392,'#8a6a74','#1a1826','255,220,180');
    c.save();phareA(c,430,404,.94,{sansEpave:1,rim:'#ffcf9a'});c.restore();
    brume(c,t,392,26,.34,37,'250,190,160',5);
    c.fillStyle=lg(c,0,G-4,0,560,[[0,'#3a3040'],[1,'#0d0a12']]);c.fill(P(`M-80 600V${G+2}Q200 ${G-6} 480 ${G}T1040 ${G-2}V600Z`));
    c.drawImage(R_SOL,0,0,W,H);
    /* le tissu bleu, resté au sol à l'arrière */
    ourleFixe('tissu',c,x=>{x.translate(-82,-3);pc(x,`M430 ${G}Q446 ${G-17} 470 ${G-10}Q486 ${G-22} 502 ${G-8}L522 ${G-12}L514 ${G+1}Z`,'#2c3668',[[`M430 ${G}Q446 ${G-13} 470 ${G-8}L466 ${G-5}Z`,'rgba(150,170,235,.4)']],5)},'#ffcf9a',1.4,1);
    decombres(c,0);
    c.save();c.globalCompositeOperation='screen';c.fillStyle=lg(c,0,0,W,0,[[0,`rgba(255,176,110,${.22*jour})`],[1,'rgba(255,176,110,0)']]);c.fillRect(-100,G-90,W+200,200);c.restore();
    veilleur(c,t,-96,0,.3);
    brume(c,t,458,24,.16,41,'250,190,160',7)})}
function o2(c,t){const k=eio(seg(t,.5,4.6)),rev=eio(seg(t,2,2.2));ciel(c,AUBE);
  brume(c,t,330,70,.32,43,'250,190,160',4);
  const z=lp(5,2.9,k),cx=480,cy=lp(318,312,k);
  c.fillStyle=lg(c,0,380,0,540,[[0,'#4a3846'],[1,'#0f0b14']]);c.fill(P(`M0 540V396Q240 380 480 392T960 384V540Z`));
  c.fillStyle='rgba(8,4,12,.65)';c.beginPath();c.ellipse(cx,cy+34*z,70*z,6*z,0,0,TAU);c.fill();
  ourle(c,x=>{x.translate(cx,cy);x.scale(z,z);x.rotate(-.13);clocheMuette(x,_('CROWN','COURONNE'),rev);
    /* la fêlure */
    tr(x,'M20 -74L26 -58L18 -48L31 -36L24 -20L34 -6L29 4','#0a0406',2.6);tr(x,'M31 -36L40 -30M24 -20L14 -15','#0a0406',1.4)},'#ffcf9a',2,1.4);
  const bx=lp(cx-60*z,cx+60*z,seg(t,1.6,3));if(t>1.6&&t<4.6)glow(c,bx,cy-30*z,34*z,'255,220,170',.35*Math.sin(Math.PI*seg(t,1.6,3)));
  ourle(c,x=>{x.fillStyle='#120d18';x.fill(P(recif(110,556,190,120)));x.fill(P(recif(880,560,170,100)))},'#ffcf9a',2,1.4,A2)}
const fleche=(c,x,base,top,w,col)=>{const h=base-top;c.fillStyle=col;c.fill(P(`M${x-w} ${base}L${x-w*.78} ${top+h*.2}L${x-w*1.15} ${top+h*.18}L${x-w*.55} ${top+h*.13}Q${x-w*.15} ${top+h*.07} ${x} ${top}Q${x+w*.15} ${top+h*.07} ${x+w*.55} ${top+h*.13}L${x+w*1.15} ${top+h*.18}L${x+w*.78} ${top+h*.2}L${x+w} ${base}Z`))};
const feuTour=(c,x,y,w,a,rgb='255,205,130')=>{if(a<=0)return;glow(c,x,y,w*3.4,rgb,.75*a);c.fillStyle=`rgba(${rgb},${a})`;c.fill(P(`M${x-w*.2} ${y+w*.6}V${y-w*.2}Q${x} ${y-w*.8} ${x+w*.2} ${y-w*.2}V${y+w*.6}Z`))};
/* Flèche reprise de l'outro du Chapitre I : fût effilé, collerette, pointe courbe, une fenêtre */
const flecheC1=(c,x,base,top,col)=>{const h=base-top,X=k=>x+k*h,Y=k=>base-k*h;c.fillStyle=col;
  c.fill(P(`M${X(-.121)} ${base}L${X(-.083)} ${Y(.574)}L${X(-.121)} ${Y(.605)}L${X(-.056)} ${Y(.69)}Q${X(-.018)} ${Y(.82)} ${x} ${top}Q${X(.018)} ${Y(.82)} ${X(.056)} ${Y(.69)}L${X(.121)} ${Y(.605)}L${X(.083)} ${Y(.574)}L${X(.121)} ${base}Z`))};
const feuC1=(c,x,base,top,a,rgb='255,214,140')=>{if(a<=0)return;const h=base-top,y=base-.49*h;glow(c,x,y,h*.52,rgb,.6*a);c.fillStyle=`rgba(255,240,195,${a})`;c.fillRect(x-.025*h,y-.065*h,.05*h,.13*h)};
const piton=(c,x,y,h,col)=>{c.fillStyle=col;c.fill(P(`M${x-h*.34} ${y+h*.5}L${x-h*.23} ${y-2}H${x+h*.23}L${x+h*.36} ${y+h*.34}L${x+h*.48} ${y+h*.5}Z`));c.fillStyle='rgba(215,225,225,.4)';c.fillRect(x-h*.21,y-2,h*.43,1.5)};
function o3(c,t){const sh=seg(t,.4,.4)*(1-seg(t,4.4,1.4))*4;ciel(c,AUBE);
  c.save();c.translate((Math.sin(t*61)+Math.sin(t*37))*sh*.5,(Math.sin(t*53)+Math.sin(t*29))*sh*.5);
  camera(c,480,270,1.05+.04*seg(t,0,6),()=>{
    glow(c,790,330,360,'255,190,120',.5);
    const vac=i=>t<1?1:.55+.45*Math.abs(Math.sin(t*(7+i*2.3)+i)*Math.sin(t*3.1+i*2));
    ridge(c,320,26,3,'#8a5470');
    const T=[[150,356,128,24,'#4a3250'],[372,340,214,12,'#7a4a66'],[560,350,180,16,'#6a4260'],[742,372,118,26,'#3e2a48'],[880,344,232,10,'#7a4a66']];
    T.forEach(([x,b,top,w,col],i)=>{const pied=b-22;piton(c,x,pied,pied-top,col);flecheC1(c,x,pied,top,col);const mort=i===2?1-seg(t,2.6,.9):1;feuC1(c,x,pied,top,(i===2&&t>2.6&&t<3.5?mort*Math.abs(Math.sin(t*30)):mort)*vac(i))});
    ridge(c,360,22,8,'#5e3c5a');brume(c,t,372,30,.34,47,'250,180,160',4);ridge(c,404,18,13,'#3b2845');
    c.fillStyle=lg(c,0,420,0,540,[[0,'#2c1d34'],[1,'#0e0914']]);c.fillRect(-80,428,W+160,160);
    [[[452,566],[470,500],[436,466],[462,430],[448,408]],[[470,500],[540,478],[566,452],[618,440]],[[436,466],[360,458],[316,436],[262,430]],[[900,560],[806,498],[820,462],[766,432]]].forEach((pts,i)=>{const k=eio(seg(t,.7+i*.55,1.6)),n=(pts.length-1)*k;if(n<=0)return;
      const path=new Path2D();path.moveTo(...pts[0]);for(let j=1;j<=Math.ceil(n);j++){const f=Math.min(1,n-j+1);path.lineTo(lp(pts[j-1][0],pts[j][0],f),lp(pts[j-1][1],pts[j][1],f))}
      c.lineJoin='miter';c.strokeStyle='rgba(255,190,140,.35)';c.lineWidth=9-i;c.stroke(path);c.strokeStyle='#08030c';c.lineWidth=6-i;c.stroke(path)});
    const q=rnd(53);for(let i=0;i<40;i++){const a=(t*1.4+q())%1,x=q()*960,y=430+q()*90;c.fillStyle=`rgba(210,160,140,${(1-a)*.4*seg(t,.5,.5)*(sh>0?1:0)})`;c.fillRect(x,y-a*34,3,3)}});
  c.restore()}
const FORET=[[0,'#0a1410'],[.55,'#1f3320'],[.85,'#4d6232'],[1,'#8a9a48']];
function sapins(c,base,n,h,col,seed,trou){const r=rnd(seed);c.fillStyle=col;for(let i=0;i<n;i++){const x=-60+i*(1080/n)+r()*20,hh=h*(.6+r()*.7),w=hh*(.2+r()*.1);if(trou&&Math.abs(x-480)<trou&&r()<.85)continue;
    let d=`M${x} ${base-hh}`;for(let j=1;j<=5;j++){const y=base-hh+hh*j/5.4,ww=w*j/5;d+=`L${x+ww} ${y}L${x+ww*.45} ${y-hh*.04}`}d+=`L${x+w} ${base}H${x-w}`;for(let j=5;j>=1;j--){const y=base-hh+hh*j/5.4,ww=w*j/5;d+=`L${x-ww*.45} ${y-hh*.04}L${x-ww} ${y}`}c.fill(P(d+'Z'))}
  c.fillRect(-100,base-2,1160,H-base+120)}
function foret(c,t,u,zoom){const faible=1-.72*seg(u,1.5,9),vac=1-.4*Math.max(0,Math.sin(u*5.3)*Math.sin(u*1.7));ciel(c,FORET,50);
  camera(c,480,lp(300,280,zoom),lp(1.14,1,zoom),()=>{
    sapins(c,372,34,74,'#31462a',61);
    flecheC1(c,480,386,204,'#16241a');feuC1(c,480,386,204,faible*vac,'214,240,130');
    brume(c,t,360,34,.26,63,'160,190,110',4);
    sapins(c,420,22,120,'#17261a',67,90);brume(c,t,420,36,.2,69,'150,180,100',6);
    sapins(c,500,13,190,'#0a130e',71,190);
    c.save();c.globalCompositeOperation='screen';const r=rnd(73);for(let i=0;i<22;i++){const x=r()*960+Math.sin(t*.7+i)*14,y=300+r()*190+Math.cos(t*.9+i)*8;c.fillStyle=`rgba(214,240,130,${(.15+.3*r())*faible})`;c.fillRect(x,y,2,2)}c.restore()})}
function o4(c,t){foret(c,t,t,eio(seg(t,0,7)))}
/* cerf deviné : fragments de bois et de racines, aucune tête dessinée */
function cerf(c,t,a){
  c.save();c.translate(480,362+Math.sin(t*.8)*2);c.globalAlpha=a;
  const k=.5+.5*Math.sin(t*1.3);
  const g=c.createRadialGradient(0,-20,4,0,-20,180);
  g.addColorStop(0,'rgba(185,207,90,'+(.12+.07*k)+')');g.addColorStop(1,'rgba(185,207,90,0)');c.fillStyle=g;c.fillRect(-200,-200,400,360);
  /* touche effilée : large au milieu, pointes perdues */
  const tr=(p,w,rgb,al)=>{const G=[],D=[];for(let i=0;i<=24;i++){const s=i/24,u=1-s,
      x=u*u*u*p[0]+3*u*u*s*p[2]+3*u*s*s*p[4]+s*s*s*p[6],y=u*u*u*p[1]+3*u*u*s*p[3]+3*u*s*s*p[5]+s*s*s*p[7],
      dx=u*u*(p[2]-p[0])+2*u*s*(p[4]-p[2])+s*s*(p[6]-p[4]),dy=u*u*(p[3]-p[1])+2*u*s*(p[5]-p[3])+s*s*(p[7]-p[5]),
      n=Math.hypot(dx,dy)||1,e=w/2*Math.pow(Math.sin(Math.PI*s),.7);
      G.push([x-dy/n*e,y+dx/n*e]);D.push([x+dy/n*e,y-dx/n*e])}
    const f=c.createLinearGradient(p[0],p[1],p[6],p[7]);
    f.addColorStop(0,'rgba('+rgb+',0)');f.addColorStop(.45,'rgba('+rgb+','+al+')');f.addColorStop(1,'rgba('+rgb+',0)');
    c.fillStyle=f;c.beginPath();G.concat(D.reverse()).forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.fill()};
  const os='201,189,148',mousse='145,166,72';
  for(const m of[-1,1]){c.save();c.scale(m,1);
    const d=m<0?0:1.7,v=.8+.2*Math.sin(t*.9+d);
    tr([10,-28,34,-76,88,-52,112,-142],11,os,.75*v);
    tr([32,-70,24,-96,40,-102,32,-128],5,os,.5*v);
    tr([68,-80,66,-108,84,-112,76,-148],4.5,os,.4*v);
    tr([88,-90,114,-94,128,-108,148,-128],3.5,os,.35*v);
    tr([30,-8,24,24,12,44,6,84],4,mousse,.5);
    tr([12,64,22,98,56,92,72,140],3.5,mousse,.35);
    tr([6,90,0,114,20,128,10,166],2.5,mousse,.25);
    c.restore()}
  c.shadowColor='#d8f06a';c.shadowBlur=12;c.fillStyle='rgba(233,255,154,'+(.45+.35*k)+')';
  for(const m of[-1,1]){c.beginPath();c.ellipse(m*17,2,4,1.4,m*.45,0,7);c.fill()}
  c.restore()}
/* fond du carton « à suivre » (le texte est LB.nextCard, comme au Chapitre I) */
function o5fond(c,t){
  c.fillStyle='#030502';c.fillRect(0,0,960,540);
  const g=c.createLinearGradient(0,200,0,540);g.addColorStop(0,'#030502');g.addColorStop(1,'#1c2a0c');c.fillStyle=g;c.fillRect(0,200,960,340);
  for(let i=0;i<36;i++){const x=(i*137.5)%960,y=540-((t*14+i*53)%340);c.fillStyle='rgba(205,230,110,.28)';c.beginPath();c.arc(x+Math.sin(t*.6+i)*7,y,1+(i%3)*.7,0,7);c.fill()}
  cerf(c,t,1)}
function o5(c,t){LB.nextCard(c,t,{n:3,name:'Hollow Roots',col:CH_COL[3],decor:c=>o5fond(c,t)})}

/* éléments fixes : le dessin avec son liseré est fait une seule fois */
const FIXES={};
function ourleFixe(cle,c,fn,col='#a6e3cc',dx=-1.7,dy=1.3,a=A1){let e=FIXES[cle];if(!e){const x=net(a);x.save();fn(x);x.restore();e=nouvCalque();e.width=1600;e.height=900;const g=e.getContext('2d');g.drawImage(a[0],0,0);g.globalAlpha=.9;g.drawImage(lisere(a[0],dx,dy,col),0,0);FIXES[cle]=e}c.drawImage(e,0,0,W,H)}
/* le Phare de pierre du jeu (calque mémorisé) : l'épave est gardée sauf {sansEpave:1}, rim = couleur du liseré */
const phareA=(c,px,py,s,o)=>{o=o||{};c.drawImage(D.phare(px,py,s,{epave:!o.sansEpave,rim:o.rim}),0,0,W,H)};
const PLANS={intro:[p1,p2,p3,p4,p5],outro:[o1,o2,o3,o4,o5]};
return(nom,i,t)=>{i=Math.max(0,Math.min(4,i|0));const c=ctx;c.save();   // t < 0 au rejeu : plan 1
  c.fillStyle='#000';c.fillRect(0,0,W,H);c.save();PLANS[nom][i](c,Math.max(0,Number.isFinite(t)?t:0));c.restore();vignette(c);c.restore()}};
return{intro:(i,t)=>(M||(M=bati()))('intro',i,t),outro:(i,t)=>(M||(M=bati()))('outro',i,t)}})();
