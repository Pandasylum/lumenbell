/* Phase III · forme I (combat du Phare) : dessin des maquettes « c2-combats » (P3 · le Phare, retouches du 28/11) et « A18 » (décor).
   Temps, poses et trajets des maquettes ; le jeu garde ses règles, ses temps et ses poses.
   Le rendu (pièces, tour, Sans-Fond, matière des sorts) vient de NV, 48-p3-*.js et 49-p3-*.js. Ce qui ne bouge pas ici (bâton, pièces) est calculé une fois, au premier appel (DA3()).
   Repère de maquette : sol G = 424, tour en TX = 686 ; le jeu décale le tout (43-p3-da-game.js). */
const DA3=(()=>{let L=null;const TR=LB.mem.tracker();const bati=()=>{
const nouvCalque=()=>TR.add(document.createElement('canvas'));   // un seul point de création des calques de cette phase (suivis : LB.mem les libère)
const {W,H,G,TX,TAU,rnd,lg,K,P,lisere,pc,tr,cl,lp,eio,eo,ei,piece,mettre,PC,LISTE,mix,SOUCHE,sansFond,abs,P_,S01,IMP,LAMP,gl,ln,ring,dot,sparks,bez,faisceau,key,geste,aimR,OC,bouche,oeil,POSE0}=P3_OUTILS(nouvCalque);
function calque(fn){const e=nouvCalque();e.width=1600;e.height=900;const x=e.getContext('2d');x.setTransform(K,0,0,K,0,0);fn(x);return e}
function chaine(c,p,n,s,col,hi){const f=u=>{const v=1-u;return [0,1].map(k=>v*v*v*p[0][k]+3*v*v*u*p[1][k]+3*v*u*u*p[2][k]+u*u*u*p[3][k])};let q=f(0);for(let i=1;i<=n;i++){const r=f(i/n),plat=i%2;c.save();c.translate((q[0]+r[0])/2,(q[1]+r[1])/2);c.rotate(Math.atan2(r[1]-q[1],r[0]-q[0]));
 c.strokeStyle='#14091a';c.lineWidth=s*.72;c.beginPath();c.ellipse(0,0,s,plat?s*.66:s*.15,0,0,TAU);c.stroke();c.strokeStyle=col;c.lineWidth=s*.4;c.stroke();c.strokeStyle=hi;c.lineWidth=s*.13;c.beginPath();c.ellipse(0,-.6,s,plat?s*.66:s*.15,0,Math.PI*1.05,Math.PI*1.75);c.stroke();c.restore();q=r}}

/* ---------- le décor : les récifs, la mer retirée, une lune immense derrière le Phare ---------- */


function chaines(c,k,a=1){if(a<=0)return;c.save();c.globalAlpha*=a;  /* bandoulière -> amarres vers les récifs */
  const m=(p,q)=>[lp(p[0],q[0],k),lp(p[1],q[1],k)];
  chaine(c,[m([TX+76,G-266],[TX-20,G-150]),m([TX+48,G-196],[TX-90,G-96]),m([TX-20,G-142],[TX-140,G-92]),m([TX-84,G-126],[TX-212,G+2])],17,7,'#7c4c38','#eaa47c');
  if(k>.5){c.globalAlpha*=(k-.5)*2;chaine(c,[[TX+22,G-150],[TX+96,G-96],[TX+150,G-80],[TX+224,G+2]],15,7,'#7c4c38','#eaa47c')}c.restore()}

function vague(c,x,h,al,dir=1){if(al<=0||h<=1)return;if(SUR.vague(c,x,h,o=>lameOn(o,G,x,h,al,gt,'sea')))return;c.save();c.translate(x,0);c.scale(dir,1);lameOn(c,G,0,h,al,typeof gt==='number'?gt:0,'sea');c.restore()}   // the living wave of the game (34-p2-boss.js)
/* mécanique : le mouvement attend, part d'un coup, dépasse un peu, claque et s'arrête (boucle de 4,8 s) */
const meca=(t,pas)=>{const u=((t%4.8)+4.8)%4.8;let v=pas[pas.length-1][1];for(const[h,w]of pas){if(u<h)break;const k=(u-h)/.14;if(k<1){v=lp(v,w,ei(k));break}const r=u-h-.14,d=w-v;v=w+(r<.3?Math.sin(r*42)*d*.14*(1-r/.3):0)}return v};
const rouille=(c,x,y,k)=>{if(k<=0||k>=1)return;for(let i=0;i<16;i++){dot(c,x+((i*47)%180-90),y+k*k*(120+(i*31)%140),1.5+(i%3),`rgba(196,112,70,${1-k})`)}};
/* >>> retouches du 28/11 : outils, plaques symétriques, lampes qui pivotent, tentacules */

/* pose des deux lampes à l'instant t : s.cast = balayages, s.vise = tirs d'éclair */
const D2R=Math.PI/180;
function lampes(t,s,base){let th=0,vise=[null,null];const phi=[-90,90];
  const add=(i,k,al,bx,by,aim)=>{if(k<=0)return;th=lp(th,al-phi[i],k);vise[i]={k:aim,bx,by}};
  for(const B of s.cast||[]){const pre=B.pre??.7,k=eio(S01(t,B.ts-pre-.2,pre*.8))*(1-eio(S01(t,B.ts+B.D,.55))),u=S01(t,B.ts,B.D);
    add(B.side,k,lp(B.dir<0?66:-72,B.dir<0?-72:66,u),lp(B.dir<0?940:-20,B.dir<0?-20:940,u),G,k)}
  for(const V of s.vise||[]){const k=eio(S01(t,(V.a??V.h-.95),.45))*(1-eio(S01(t,V.h+.2,.4)));add(V.side,k,-52,IMP.x,IMP.y,k)}
  const out=['epL','epR'].map((n,i)=>{const o={...base[n]},al=(th+phi[i])*D2R,z=Math.cos(al),R_=Math.abs(base.epL.x-TX),f=1+.2*z;
    o.x=TX+R_*Math.sin(al);o.y=base[n].y+16*z;o.sx*=f;o.sy*=f;o.r=-Math.abs(base[n].r)*Math.sin(al);o.z=z;o.al=al;
    if(vise[i])o.r=lp(o.r,aimR(o.x,o.y,vise[i].bx,vise[i].by),eio(vise[i].k));return o});
  out.th=th*D2R;return out}

/* >>> A18 : le bâton planté, dans un calque à sa taille (BAT : cadre en pixels du calque plein cadre 1600 x 900). Ciel, mer et sol : DEC.RECIFS (19-decor-recifs.js) */
const AV=32;
/* halo de taille animée (écume) : un seul sprite unité par couleur, mis à l'échelle au dessin */
const HALOU=new Map();
function haloU(c,x,y,rx,ry,rgb,a){if(a<=0)return;let e=HALOU.get(rgb);if(!e){e=nouvCalque();e.width=e.height=128;const g=e.getContext('2d');g.setTransform(64,0,0,64,64,64);const d=g.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,`rgba(${rgb},1)`);d.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=d;g.beginPath();g.arc(0,0,1,0,TAU);g.fill();HALOU.set(rgb,e)}
 c.save();c.globalAlpha*=a;c.drawImage(e,x-rx,y-ry,rx*2,ry*2);c.restore()}
const BAT=[1400,520,140,220],BATON=nouvCalque();BATON.width=BAT[2];BATON.height=BAT[3];{const x=BATON.getContext('2d');x.setTransform(K,0,0,K,-BAT[0],-BAT[1]);x.lineCap='round';
 const tr=(d,col,w)=>{x.strokeStyle=col;x.lineWidth=w;x.stroke(new Path2D(d))};
 tr(`M902 ${G+4}L878 ${G-86}`,'#17101e',4);tr(`M904 ${G+2}L880 ${G-86}`,'rgba(176,244,220,.6)',1.1);x.strokeStyle='#6a4a32';x.lineWidth=2.4;x.beginPath();x.arc(877,G-92,6,0,TAU);x.stroke();
 tr(`M878.5 ${G-84}Q866 ${G-92} 863 ${G-81}`,'#8a6236',2.4);tr(`M863 ${G-81}V${G-77}`,'#c79a55',1.4);
 x.translate(863,G-77);x.rotate(.1);const g=x.createLinearGradient(-7,0,7,0);g.addColorStop(0,'#e6cf98');g.addColorStop(.45,'#b89050');g.addColorStop(1,'#5e4428');
 x.fillStyle=g;x.fill(new Path2D('M-5 9C-4.5 -2 4.5 -2 5 9L7.5 12H-7.5Z'));tr('M-7.5 12H7.5','#4a3020',1.2)}
/* le Phare de pierre : UNE seule fonction de dessin (maquette A19, const PHARE), partagée par les fonds de combat et le décor de fin */
function phare(x,o={}){const r=rnd(12);
  const fut='M-70 0L-46 -250L46 -250L70 0Z';
  pc(x,fut,lg(x,-70,0,70,0,[[0,'#33464a'],[.45,'#223238'],[1,'#0e181e']]),[['M-70 0L-46 -250L-26 -250L-40 0Z','rgba(150,210,196,.16)'],['M20 -250L46 -250L70 0L34 0Z','rgba(0,4,10,.45)']],10);
  x.save();x.clip(P(fut));for(let yy=-240,row=0;yy<0;yy+=17,row++){for(let xx=-80+(row%2)*14;xx<80;xx+=28){x.fillStyle=`rgba(${r()<.5?'130,170,160':'0,6,12'},${.07+r()*.16})`;x.fillRect(xx+1,yy+1,25,15)}}x.restore();
  [[-8,-196],[4,-128]].forEach(([a,b])=>{pc(x,`M${a} ${b+24}V${b+8}Q${a+7} ${b-4} ${a+14} ${b+8}V${b+24}Z`,'#05090d',[],5)});
  /* galerie */
  pc(x,'M-62 -250H62L54 -236H-54Z','#2a3b40',[['M-62 -250H62V-245H-62Z','rgba(180,230,214,.3)']],8);
  for(let a=-58;a<=58;a+=14.5)tr(x,`M${a} -250V-266`,'#182428',2.6);tr(x,'M-60 -266H-20M6 -266H60','#2a3b40',3);
  /* le beffroi du sommet : quatre piles, un joug, et rien dessous */
  pc(x,'M-38 -250V-330H-26V-250ZM26 -250V-330H38V-250Z','#26373c',[['M-38 -250V-330H-33V-250Z','rgba(160,220,204,.28)']],8);
  pc(x,'M-30 -318H30V-306H-30Z','#3a2c26',[['M-30 -318H30V-315H-30Z','rgba(255,200,150,.2)']],5);
  tr(x,'M-14 -306v8M14 -306v5','#120a0c',6);chaine(x,[[-14,-298],[-16,-290],[-13,-284],[-15,-276]],3,4,'#6e4636','#e2a07a');
  tr(x,'M9 -301l5 6 5 -6','#4a2c24',3.4);
  pc(x,'M-48 -330Q-24 -340 -8 -382L0 -396L8 -382Q24 -340 48 -330Z','#16242a',[['M-48 -330Q-24 -340 -8 -382L0 -396L-6 -360Q-14 -336 -30 -330Z','rgba(160,220,204,.2)']],10);
  tr(x,'M0 -396V-412','#2a3b40',2.4);
  /* porte au pied */
  pc(x,'M-20 0V-40Q0 -66 20 -40V0Z','#04080b',[],6);tr(x,'M-24 0V-42Q0 -74 24 -42V0','#41575a',5);
  /* l'épave coincée dans les fondations */
  if(!o.sansEpave){pc(x,'M30 6C60 -10 108 -34 172 -62L166 -38L188 -44C170 -8 130 12 84 18Z','#2a1c1b',[['M30 6C60 -10 108 -34 172 -62L168 -52C110 -26 70 -4 42 8Z','rgba(206,140,100,.25)']],12);
    ['M64 -6Q74 6 70 16','M96 -20Q108 -4 100 14','M130 -38Q142 -18 132 6'].forEach(d=>tr(x,d,'#0c0709',3));tr(x,'M112 -28L136 -150M120 -108L152 -118','#1c1214',6)}}
/* calque du Phare posé en (px,py) à l'échelle s : pied en py, liseré et teinte de la maquette. Plein cadre, non gardé : l'appelant (menu) le recopie puis le rend (LB.mem.zero) */
function pharePose(px,py,s){
  const brut=calque(x=>{x.translate(px,py);x.scale(s,s);phare(x,{sansEpave:1})});
  const e=nouvCalque();e.width=1600;e.height=900;const x=e.getContext('2d');
  const r=lisere(brut,-1.8,1.2,'#a6e3cc');x.drawImage(brut,0,0);x.globalAlpha=.9;x.drawImage(r,0,0);LB.mem.zero(brut);LB.mem.zero(r);x.globalAlpha=1;
  x.globalCompositeOperation='source-atop';x.setTransform(K,0,0,K,0,0);const g=x.createLinearGradient(0,py-152,0,py);g.addColorStop(0,'rgba(60,130,126,.12)');g.addColorStop(1,'rgba(110,184,170,.36)');x.fillStyle=g;x.fillRect(0,0,W,H);
  return e}
/* le décor entier ; dy = décalage vertical (l'horizon remonte de AV : les personnages sont sur le plancher, comme en A18) */
/* plein cadre : un fond sombre sous tout le décor, en repère écran (tremblement, zoom et décalage compris : aucun bord nu) */
function pleinCadre(c,col){c.save();c.setTransform(1,0,0,1,0,0);c.fillStyle=col;c.fillRect(0,0,c.canvas.width,c.canvas.height);c.restore()}
function decor(c,t,dy,sansBaton){pleinCadre(c,'#04141c');c.save();c.translate(0,dy);c.fillStyle='#04141c';c.fillRect(-20-LB.ailes.X,-60,W+40+2*LB.ailes.X,70);DEC.RECIFS.decor(c,t);if(!sansBaton){c.save();c.translate(0,AV);c.drawImage(BATON,BAT[0]/K,BAT[1]/K,BAT[2]/K,BAT[3]/K);c.restore()}c.fillStyle='#05090d';c.fillRect(-20,H-1,W+40,90);c.restore()}

/* >>> la tour : pièces, tentacules, optique (retouches du 28/11), calques fixes pré-calculés */
let LQ=null;const boucheL=i=>bouche(LQ[i]);
/* pose de base calculée une fois (lecture seule) ; la scène de la tour réutilise les mêmes objets d'une image à l'autre */
let POSEB_=null;const POSEB=()=>POSEB_||(POSEB_=POSE0());
const POSE_=Object.create(null);
function poseImage(){const B=POSEB();for(const k in POSE_)delete POSE_[k];for(const n in B){const o=POOLP[n]||(POOLP[n]={});Object.assign(o,B[n]);POSE_[n]=o}return POSE_}
const POOLP={};
const mv_=(n,k,v)=>{if(POSE_[n])POSE_[n][k]+=v};
const K_D3=[[1.1,3],[3.3,-3],[4.4,0]],K_EL=[[.9,.07],[1.7,.14],[2.5,-.05],[3.9,0]],K_ER=[[1.3,-.07],[2.1,-.14],[2.9,.05],[3.9,0]],K_PI=[[1.9,-5],[2.3,-10],[3.5,2],[4.0,0]],N_D3=['cage','tete','veilleuse'];

/* un calque fixe rogné : (ox,oy,w,h) en repère de maquette */

const JC=JONC({pc,tr,lg,piece,mettre,TX,G,rnd});   /* jonctions du Phare (44-p3-jonctions.js) */
/* la tour : poses et temps ici, dessin dans 48-p3-tour.js */
function sceneTour(c,t,s){const pose=poseImage(),mv=mv_;
  const d3=meca(t,K_D3);
  N_D3.forEach(n=>mv(n,'x',d3));
  mv('epL','r',meca(t,K_EL));mv('epR','r',meca(t,K_ER));
  const pi_=meca(t,K_PI);mv('brasLH','y',pi_);mv('brasRH','y',-pi_*.6);
  if(s.pose3)s.pose3(t,pose);
  /* blessures (WOUND_FX.chute) : à chaque gros contre une pièce se détache, tombe sur le récif et y reste ; un vide visible dans la tour */
  (s.woundTs||[]).forEach((w0,i)=>{const C=WOUND_FX.chute[i];if(!C||!pose[C.n])return;const q=pose[C.n],g=abs({x:C.x,y:C.y,r:C.r,sx:C.s||q.sx,sy:C.s||q.sy}),e=cl((t-w0)/C.d),b=e>=1?Math.max(0,Math.sin(Math.PI*cl((t-w0-C.d)/.3)))*8:0;
    pose[C.n]={...q,x:lp(q.x,g.x,e),y:lp(q.y,g.y,e*e)-Math.sin(Math.PI*e)*30-b,r:lp(q.r||0,g.r,e)+(e<1?e*3:0),sx:lp(q.sx,g.sx,e),sy:lp(q.sy,g.sy,e)};if(e>=1&&t-w0-C.d<.6)CFX.poussiere(c,g.x,G+3,(t-w0-C.d)/.6,50,90+i)});
  LQ=lampes(t,s,{epL:pose.epL,epR:pose.epR});
  JC.ombre(c);
  const nuit=s.nuit?s.nuit(t):0,bas=s.baisse?.65*s.baisse():0;
    NV.tour(c,t,s,{pose,LQ,nuit,bas,bouche,assise:(c,q)=>JC.assise(c,q),voile:n=>pleinCadre(c,`rgba(0,4,9,${.72*n})`),imp:IMP,corps:c=>sansFond(c,0,6,30,t,1,.62+(s.gueule?s.gueule(t):0))});
}

/* >>> sorts : éclair, faisceau, pics, fouet, pierres, vague (code de la maquette, temps du jeu en paramètres) */
const SOMMET=()=>[TX,G-280];
/* éclair : crépitement autour de la lampe (t0..h-.15), trait brisé (h-.15..h+.12) ; le même la nuit (la lampe s'allume juste avant de tirer) */
const eclair=(c,t,t0,h,src)=>NV.eclair(c,t,t0,h,src,IMP);
/* faisceau parti de la bouche de la lampe qui pivote : cône fin (pre) puis plein ; B = {side,ts,D,pre,x0,bx} */
function balai(c,t,B){const src=boucheL(B.side);if(t>=B.ts-B.pre&&t<B.ts)faisceau(c,src,B.x0,false,S01(t,B.ts-B.pre,.2));if(t>=B.ts&&t<B.ts+B.D)faisceau(c,src,B.bx,true,1);if(t>=B.ts-B.pre&&t<B.ts+B.D){mettre(c,B.side?PC.epR:PC.epL,LQ[B.side]);oeil(c,LQ[B.side],.9)}}
/* les récifs partent du pied de la tour et avancent : une dent après l'autre pendant l'annonce (t0..h) */
function recifs(c,t,t0,h){const x0=TX-135,x1=IMP.x-24,dur=Math.max(.3,h-t0),dep=h-dur,n=9;
  for(let i=0;i<=n;i++){const u=i/n,quand=dep+(dur-.06)*u,a=S01(t,quand-.06,.1),b=1-S01(t,quand+(i===n?.4:.2),.3);if(a*b<=0)continue;const x=lp(x0,x1,u);dent(c,x,(38+u*62+(i%2)*12)*(NV.rebond(a))*b);sparks(c,x,G,(t-quand)/.35,5,26,'#cff7ef',i);if(i<n)gl(c,x,G,34,'111,240,255',.5*a*b)}
  /* planche : une petite onde d'eau court devant le front des coraux, et le dernier corail s'allume fort juste avant la pointe */
  {const f=S01(t,dep,dur-.06),a=S01(t,dep,.15)*(1-S01(t,h,.25)),x=lp(x0,x1,f)-16;if(a>0){haloU(c,x,G+5,46,8,EAU,.7*a);c.strokeStyle=`rgba(${EAU},${.85*a})`;c.lineWidth=3.2;c.lineCap='round';c.beginPath();c.moveTo(x+16,G+5);c.quadraticCurveTo(x+2,G-11,x-18,G-2);c.stroke();
    for(let k=0;k<7;k++){const v=(t*4.5+k/7)%1;dot(c,x-6-v*16,G-7-Math.sin(Math.PI*v)*12,1.9*(1-v)+.4,`rgba(${EAU},${a*(1-v)})`)}for(let k=1;k<4;k++)ride(c,lp(x0,x1,cl(f-k*.09)),.35+k*.18,26,a)}
   const p=S01(t,h-.38,.3)*(1-S01(t,h+.04,.18));if(p>0){gl(c,x1,G-34,40+70*p,'200,252,255',.95*p);ring(c,x1,G+3,30-10*p,6-2*p,`rgba(220,254,255,${p})`,2.5)}}}
/* le fouet : l'un des tentacules qui ceinturent la tour se desserre (t0..ti-.28), se cambre, claque en .28 s, se réenroule */
function fouet(c,t,t0,ti){cratere(c,IMP.x+30,(t-ti)/.9,70,3);   // planche : la pointe claque dans l'eau, sillage d'écume
  NV.fouetFx(c,t,t0,ti,IMP)}
/* une pierre de la tour : l'anneau tremble sur son étage (t0..tl), vole en cloche (tl..ti), puis retourne à sa place (okT..+.8) */
function pierre(c,t,t0,tl,ti,okT,nom){cratere(c,IMP.x+34,t-ti,74,5);const o=POSEB()[nom];   // planche : un cratère d'écume là où la pierre touche, effacé en 1 s
  if(!o||t<=t0||(okT!=null&&t>=okT+.8))return;let x=o.x,y=o.y,r=0;
  if(t<tl){gl(c,x,y,70,'200,250,255',S01(t,t0,tl-t0));rouille(c,x,y,S01(t,t0,tl-t0));x+=Math.sin(t*60)*2.5}
  else if(okT==null){const k=ei(S01(t,tl,ti-tl));x=lp(o.x,IMP.x,k);y=lp(o.y,IMP.y,k)-Math.sin(Math.PI*k)*60;r=k*TAU*1.5}
  else{const k=eio(S01(t,okT,.8));x=lp(IMP.x+60,o.x,k);y=lp(IMP.y-50,o.y,k);r=(1-k)*5}
  if(t>=tl&&okT==null)NV.sillage(c,j=>{const k=ei(S01(t-j,tl,ti-tl));return[lp(o.x,IMP.x,k),lp(o.y,IMP.y,k)-Math.sin(Math.PI*k)*60]},30,false);
  cerceau(c,x,y,o.r+r,1,o)}
/* la vague du Phare : gerbe au pied de la tour puis la lame traverse ; bx = abscisse de la lame (le jeu la porte) */
function vagueP(c,t,ts,bx,hMax){sparks(c,TX-120,G,(t-ts)/.5,18,80,'#cff7ef',1);if(t>ts)vague(c,bx,lp(30,hMax,eo(S01(t,ts,.5))),1)}

/* les contres du Phare : 51-phare-contres.js */
const dent=(c,x,h,or)=>{if(h>=3)NV.dent(c,x,h,or)},cerceau=(c,x,y,r,s,o)=>NV.cerceau(c,x,y,r,o);

/* l'entrée de la phase III : 86-cine-phare-entree.js, avec les outils de cette liaison */
const ENT=PHE({G,TX,TAU,lp,gl,mix,abs,P_,PC,LISTE,mettre,ring,chaines,sceneTour});   // 86-cine-phare-entree.js
/* >>> réactions de l'eau (planche C2 P3, 6 décembre 2026) : tout se passe dans l'eau, l'eau de cale au pied des personnages ou la ligne de mer ; dessin seulement, aucun temps du jeu */
const EAU='214,255,244',RM=()=>typeof LB==='undefined'?1:(LB.motion&&LB.motion.reduced()?.35:1)*LB.access.voile();   // RM : flash plein écran atténué si mouvement réduit
/* une ride à plat qui s'élargit (u 0..1, w = demi-largeur finale) */
function ride(c,x,u,w,a=1,y=G+4,col=EAU){if(u<=0||u>=1)return;const e=eo(u);ring(c,x,y,6+w*e,2+w*.15*e,`rgba(${col},${.75*a*(1-u)})`,2.8*(1-u)+.6)}
/* gerbe de gouttes (u 0..1) : n gouttes, portée w, hauteur h ; elles retombent dans l'eau */
function gouttes(c,x,u,n,w,h,seed,col=EAU,y=G+2){if(u<=0||u>=1)return;for(let i=0;i<n;i++){const r1=(i*.618+seed*.37)%1,r2=(i*.382+seed*.71)%1,d=i%2?1:-1,px=x+d*w*(.2+.8*r1)*u,py=y-h*(.35+.65*r2)*4*u*(1-u);dot(c,px,py,(1.3+2.2*r2)*(1-u*.5),`rgba(${col},${.9*(1-u*u)})`)}}
/* cratère d'écume : creux clair, deux rides, une couronne de gouttes (u 0..1 sur 1 s, w = largeur) */
function cratere(c,x,u,w,seed=1){if(u<=0||u>=1)return;haloU(c,x,G+5,w*(.45+.55*eo(u)),w*.16,EAU,.85*(1-u));ring(c,x,G+5,w*.32*(1-u*.4),w*.05,`rgba(4,30,36,${.55*(1-u)})`,3);
 ride(c,x,u,w);ride(c,x,u*1.5-.3,w*.7,.8);gouttes(c,x,cl(u*1.4),18,w*.9,w*1.1,seed);gouttes(c,x,cl(u*1.6),10,w*.5,w*1.5,seed+3)}
/* l'éclair a fini sa course : une trace qui grésille sur le récif mouillé, puis un voile d'eau soulevé (u 0..1 sur 0,9 s) */
function traceEclair(c,x,u,seed){if(u<=0||u>=1)return;const a=1-u,q=[];for(let i=0;i<8;i++){const v=(i-3.5)/3.5;q.push([x+v*52+Math.sin(seed*9+i*5.3)*7,G+5+Math.sin(seed*7+i*3.1)*3])}
 c.save();c.globalCompositeOperation='screen';ln(c,q,`rgba(90,220,255,${.5*a})`,8);ln(c,q,`rgba(236,254,255,${a*(.6+.4*Math.sin(u*60))})`,2.2);c.restore();haloU(c,x,G+4,80,10,'190,250,255',.7*a);
 for(let i=0;i<9;i++){const v=(i-4)/4,h=(26+22*Math.abs(Math.sin(seed+i*1.7)))*Math.sin(Math.PI*cl(u*1.3)),px=x+v*44;if(h>1)ln(c,[[px,G+4],[px+v*10,G+4-h]],`rgba(${EAU},${.32*a})`,6*(1-Math.abs(v)*.5))}
 gouttes(c,x,u,14,70,80,seed);ride(c,x,u,80)}
/* reflet d'une lumière dans l'eau de cale, sous le point où elle touche (a = force, t = temps) */
function reflet(c,x,a,t,w=34,rgb='200,250,255'){if(a<=0||SUR.sur(x))return;c.save();c.globalCompositeOperation='screen';for(let i=0;i<10;i++){const y=G+6+i*3.2+i*i*.5,ww=w*(1-i*.07)*(1+.3*Math.sin(t*9+i*1.7)),dx=Math.sin(t*5+i*2.1)*(3+i*.6);c.fillStyle=`rgba(${rgb},${cl(a*(.62-i*.05))})`;c.fillRect(x+dx-ww,y,ww*2,i<3?2.2:1.4)}c.restore()}
/* lisière d'écume laissée par une lame entre x0 et x1, qui se défait (u 0..1) */
function braises(c,x,y,u,n,seed){if(u<=0||u>=1)return;const al=1-S01(u,.65,.35);for(let i=0;i<n;i++){const r1=(i*.618+seed)%1,r2=(i*.382+seed*1.7)%1,f=cl(u*1.7-r2*.4),px=x+(r1-.5)*110+Math.sin(u*6+i)*12,py=lp(y,G+3+r2*7,eio(f)),bob=f>=1?Math.sin(u*14+i)*1.6:0;
 dot(c,px,py+bob,1.5+1.3*r1,OC(al));if(f>=1&&r1>.4)ring(c,px,G+4+r2*7,3+9*S01(u,.45,.55),1.2+2*S01(u,.45,.55),OC(.45*al),1)}}
/* >>> blessures de la phase III (1er décembre 2026). Partie 1 : `chute` = la pièce qui tombe à la n-ième blessure [nom, x, y au sol (repère local), angle, durée de chute s].
   Partie 2 (la Sans-Fond) : de petites fentes de lumière sur son manteau (`fente`), une de plus par blessure ; écartées sur la tour (le dessin ne s'y prêtait pas). */
const WOUND_FX={chute:[{n:'tete',x:-222,y:-44,r:-1.5,d:.8},{n:'ancre',x:206,y:-86,r:-.62,d:.8,s:.6}]   /* mêmes places que le Phare effondré de la transition (DA4 SOL / A12 CHUTE) */,
  fente:[[[0,-30],[3,-21],[-1,-12],[4,-3],[0,6],[3,15],[-1,26]],[[0,-24],[-3,-15],[1,-6],[-3,3],[1,12],[-2,22]]],branche:[[[3,-21],[10,-27],[14,-26]],[[1,-6],[8,-9],[11,-6]]],eclat:.45,pulse:3.2,gouttes:5};
function fente(c,x,y,s,i,t,t0,col='111,240,255',ang=0){const P=WOUND_FX.fente[i%2],Bq=WOUND_FX.branche[i%2],a=.75+.25*Math.sin(t*WOUND_FX.pulse+i*2),e=cl((t-t0)/WOUND_FX.eclat),fl=t0>-9&&e<1?1-e:0;
  c.save();c.translate(x,y);c.rotate(ang);c.scale(s,s);c.lineCap='round';c.lineJoin='round';
  const trait=(L,w,st)=>{for(let j=1;j<L.length;j++){const u=(j-.5)/(L.length-1),ww=w*(1-Math.abs(u-.5)*1.4);c.strokeStyle=st;c.lineWidth=Math.max(.3,ww);c.beginPath();c.moveTo(...L[j-1]);c.lineTo(...L[j]);c.stroke()}};
  trait(P,4,'rgba(2,8,12,.8)');trait(Bq,2.6,'rgba(2,8,12,.8)');
  c.globalCompositeOperation='screen';gl(c,0,0,36*(1+fl*1.5),col,.28*a+.55*fl);
  trait(P,6,`rgba(${col},${.3*a})`);trait(P,2.2,`rgba(${col},${a})`);trait(P,.9,`rgba(240,255,255,${a})`);trait(Bq,1.4,`rgba(${col},${.8*a})`);
  for(let k=0;k<WOUND_FX.gouttes;k++){const u=((t*.35+k/WOUND_FX.gouttes+i*.13)%1),px=P[P.length-1][0]+Math.sin(k*2.1)*3,py=P[P.length-1][1]+u*26;c.fillStyle=`rgba(${col},${.8*(1-u)*a})`;c.beginPath();c.arc(px,py,1.6*(1-u)+.4,0,TAU);c.fill()}
  c.restore()}
const pts=(imp,lamp)=>{IMP.x=imp.x;IMP.y=imp.y;LAMP.x=lamp.x;LAMP.y=lamp.y};
/* helpers de dessin prêtés aux plans d'intro et d'outro (82-cine-da.js) : mêmes fonctions que la maquette, aucune copie */
const X={sansFond,K,G,TX,lisere,pc,mettre,PC,LISTE,SOUCHE,abs,P_};
return{ride,gouttes,traceEclair,reflet,braises,haloU,fente,WOUNDS:WOUND_FX.chute,...ENT,X,TX,G,IMP,SOMMET,pleinCadre,faisceau,vague,ln,ring,dot,sparks,cl,lp,eo,pts,decor,phare:pharePose,tour:sceneTour,eclair,balai,recifs,fouet,pierre,vagueP,boucheL,POSE0,geste,key,eio,S01,gl:gl,dent,bez};

};
/* mémoire (LB.mem) : tout ce que bati() construit (bâton, pièces, halos) est libéré hors du menu, des cinématiques et de la phase III ; le prochain DA3() le reconstruit.
   Les cinématiques (CDA) gardent une référence : elles sont libérées avec lui. nouvCalque exporté (X) reste un canvas libre, que le menu et les cinématiques possèdent. */
const get=()=>{LB.mem.use('phare');return L||(L=bati())};
LIS2.fr.push(()=>{L=null;TR.free();CDA.free()});LB.mem.set('phare',{uses:['menu','intro','outro','p3'],free:()=>{L=null;TR.free();CDA.free()}});
return get})();
