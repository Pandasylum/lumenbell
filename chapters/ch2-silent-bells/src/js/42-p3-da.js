/* Phase III · forme I (combat du Phare) : dessin des maquettes « c2-combats » (P3 · le Phare, retouches du 28/11) et « A18 » (décor).
   Temps, poses et trajets des maquettes ; le jeu garde ses règles, ses temps et ses poses.
   Le rendu (pièces, tour, Sans-Fond, matière des sorts) vient de NV, 48-p3-*.js et 49-p3-*.js. Ce qui ne bouge pas ici (ciel, mer, plancher, bâton) est calculé une fois, au premier appel (DA3()).
   Repère de maquette : sol G = 424, tour en TX = 686 ; le jeu décale le tout (43-p3-da-game.js). */
const DA3=(()=>{let L=null;const TR=LB.mem.tracker();const bati=()=>{
const nouvCalque=()=>TR.add(document.createElement('canvas'));   // un seul point de création des calques de cette phase (suivis : LB.mem les libère)
/* >>> en-tête de la maquette (M3) */
const W=960,H=540,G=424,TAU=Math.PI*2;
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const S=d=>new Path2D(d);
function lg(c,x0,y0,x1,y1,st){const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(s=>g.addColorStop(...s));return g}
function glow(c,x,y,r,rgb,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(.35,`rgba(${rgb},${a*.4})`);g.addColorStop(1,`rgba(${rgb},0)`);c.save();c.globalCompositeOperation='screen';c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
function brush(c,path,box,n,col,seed,ang,len,w){const r=rnd(seed);c.save();c.clip(path);c.lineCap='round';for(let i=0;i<n;i++){const x=box[0]+r()*box[2],y=box[1]+r()*box[3],l=len*(.4+r()),a=ang+(r()-.5)*.5;c.strokeStyle=col;c.globalAlpha=.25+r()*.75;c.lineWidth=w*(.4+r());c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*l*.5+(r()-.5)*5,y+Math.sin(a)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}c.restore()}
function ridge(c,base,amp,seed,col){const r=rnd(seed),p=new Path2D();p.moveTo(0,H);let y=base,x=0;p.lineTo(0,y);while(x<W){const step=22+r()*46,ny=base+(r()-.6)*amp*2.6;p.quadraticCurveTo(x+step*.55,(y+ny)/2+(r()-.35)*10,x+step,ny);x+=step;y=ny}p.lineTo(W+40,H);p.closePath();c.fillStyle=col;c.fill(p);return p}
/* >>> outils de pièce (M3) */
const K=5/3;
const P=d=>new Path2D(d);
function calque(fn){const e=nouvCalque();e.width=1600;e.height=900;const x=e.getContext('2d');x.setTransform(K,0,0,K,0,0);fn(x);return e}
function pose(c,e,a=1){c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=a;c.drawImage(e,0,0);c.restore()}
/* un seul liseré de lumière : le bord de la silhouette tourné vers la source */
function lisere(src,dx,dy,col){const e=nouvCalque();e.width=src.width;e.height=src.height;const x=e.getContext('2d');x.drawImage(src,0,0);x.globalCompositeOperation='destination-out';x.drawImage(src,dx*K,dy*K);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,e.width,e.height);return e}
/* pièce : aplat, ombre portée sur ce qui est dessous seulement, quelques plans nets */
function pc(c,d,fill,plans=[],ao=8){const p=P(d);c.save();c.globalCompositeOperation='source-atop';c.shadowColor='rgba(5,0,14,.9)';c.shadowBlur=ao*K;c.shadowOffsetY=2.5*K;c.fillStyle='rgba(8,0,18,.75)';c.fill(p);c.restore();
 c.fillStyle=fill;c.fill(p);c.save();c.clip(p);plans.forEach(([d2,col,f])=>{c.save();if(f)c.filter=`blur(${f*K}px)`;c.fillStyle=col;c.fill(P(d2));c.restore()});c.restore();return p}
function tr(c,d,col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(P(d))}
function touches(c,box,n,col,seed,ang,len,w){const r=rnd(seed);c.save();c.globalCompositeOperation='source-atop';c.lineCap='round';c.strokeStyle=col;for(let i=0;i<n;i++){const x=box[0]+r()*box[2],y=box[1]+r()*box[3],l=len*(.4+r()),a=ang+(r()-.5)*.5;c.globalAlpha=.2+r()*.8;c.lineWidth=w*(.35+r());c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*l*.5+(r()-.5)*4,y+Math.sin(a)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}c.restore()}
function teinte(c,g,box){c.save();c.globalCompositeOperation='source-atop';c.fillStyle=g;c.fillRect(...box);c.restore()}
function feu(c,d,w,hot){const p=P(d);c.save();c.lineCap='round';c.lineJoin='round';c.shadowColor='#ff4a12';c.shadowBlur=9*K*hot;c.strokeStyle='#e9561b';c.lineWidth=w*hot;c.stroke(p);c.shadowBlur=0;c.strokeStyle='#ffc27a';c.lineWidth=w*.36;c.stroke(p);c.restore()}
function chaine(c,p,n,s,col,hi){const f=u=>{const v=1-u;return [0,1].map(k=>v*v*v*p[0][k]+3*v*v*u*p[1][k]+3*v*u*u*p[2][k]+u*u*u*p[3][k])};let q=f(0);for(let i=1;i<=n;i++){const r=f(i/n),plat=i%2;c.save();c.translate((q[0]+r[0])/2,(q[1]+r[1])/2);c.rotate(Math.atan2(r[1]-q[1],r[0]-q[0]));
 c.strokeStyle='#14091a';c.lineWidth=s*.72;c.beginPath();c.ellipse(0,0,s,plat?s*.66:s*.15,0,0,TAU);c.stroke();c.strokeStyle=col;c.lineWidth=s*.4;c.stroke();c.strokeStyle=hi;c.lineWidth=s*.13;c.beginPath();c.ellipse(0,-.6,s,plat?s*.66:s*.15,0,Math.PI*1.05,Math.PI*1.75);c.stroke();c.restore();q=r}}

/* >>> pièces de l'Ancien reprises par la tour (M3) */
const AX=676, HT='#6ff0ff';
const FE='#2b1d20',FE_F='#1b1318',RLIT='rgba(206,112,66,.34)',ARM_='rgba(0,2,10,.5)',VG='rgba(84,160,142,.42)';
function riv(c,l,r=2.4){l.forEach(([x,y])=>{c.fillStyle='#0c0709';c.beginPath();c.arc(x,y+1,r+.6,0,TAU);c.fill();c.fillStyle='#a8765c';c.beginPath();c.arc(x-.4,y-.4,r*.75,0,TAU);c.fill()})}
function coul(c,l){c.save();c.globalCompositeOperation='source-atop';c.lineCap='round';l.forEach(([x,y,h,w,col])=>{c.strokeStyle=col||'rgba(150,70,38,.5)';c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+2,y+h*.5,x-1,y+h);c.stroke()});c.restore()}

/* l'ancre dans le dos : pattes en crochets, pointes barbelées */

/* jambe : trois colliers empilés sur un pied en lèvre de cloche */
function jambe(c,x,y,s,loin){c.save();c.translate(x,y);c.scale(s,s);const f=loin?FE_F:FE;
  /* pied */
  pc(c,'M-34 -34C-38 -24 -48 -16 -58 -4L-56 6L-38 1L-30 8L-8 3L6 9L26 3L42 8L50 -2C40 -14 34 -22 32 -34Q0 -46 -34 -34Z',lg(c,-55,-30,45,0,[[0,loin?'#34201f':'#4e2d24'],[1,'#150e14']]),[['M-34 -34C-38 -24 -48 -16 -58 -4L-40 -9C-32 -18 -24 -28 -18 -38Z',RLIT],['M18 -40C26 -22 36 -10 50 -2L42 8L24 -2Z',ARM_]],10);
  tr(c,'M-52 -7Q-4 -24 45 -7','rgba(8,3,6,.85)',3);riv(c,[[-36,-12],[-8,-18],[22,-15]],2.2);
  [[0,-36,31],[1,-64,28],[2,-91,30]].forEach(([k,yy,w])=>{
    pc(c,`M${-w} ${yy}C${-w-6} ${yy-8} ${-w-4} ${yy-18} ${-w+2} ${yy-24}Q0 ${yy-38} ${w-2} ${yy-24}C${w+5} ${yy-17} ${w+6} ${yy-8} ${w} ${yy}Q0 ${yy-14} ${-w} ${yy}Z`,lg(c,-w,0,w,0,[[0,loin?'#30201f':'#4a2b23'],[.45,f],[1,'#120c12']]),
      [[`M${-w} ${yy}C${-w-6} ${yy-8} ${-w-4} ${yy-18} ${-w+2} ${yy-24}L${-w+15} ${yy-29}Q${-w+7} ${yy-17} ${-w+12} ${yy-5}Z`,RLIT],[`M${w*.35} ${yy-34}L${w-2} ${yy-24}C${w+6} ${yy-15} ${w+5} ${yy-7} ${w} ${yy}L${w*.4} ${yy-8}Z`,ARM_]],9);
    tr(c,`M${-w+1} ${yy-3}Q0 ${yy-16} ${w-1} ${yy-3}`,'rgba(6,2,5,.8)',3);tr(c,`M${-w+3} ${yy-23}Q0 ${yy-36} ${w-3} ${yy-23}`,'rgba(255,174,122,.45)',1.3);riv(c,[[-w*.55,yy-17],[w*.2,yy-21]],2)});
  coul(c,[[-14,-112,34,4],[12,-86,30,3,VG],[-22,-60,24,3]]);c.restore()}

/* une cloche-étage, bouche en bas, vue d'en bas : on voit l'intérieur de la lèvre */

/* cloche d'épaule : large, penchée, incrustée */

/* >>> la tour (M3) : temps, calques de pièce, liste, tentacule */
const TX=686, GOR='#ffe9a0', CRM='#fffbea';
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), lp=(a,b,k)=>a+(b-a)*k;
const eio=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2, eo=k=>1-(1-k)*(1-k), ei=k=>k*k;
const seg01=(t,a,d)=>cl((t-a)/d);
function couche(){const e=nouvCalque();e.width=1600;e.height=900;const x=e.getContext('2d');x.setTransform(K,0,0,K,0,0);return [e,x]}

/* ---------- le décor : les récifs, la mer retirée, une lune immense derrière le Phare ---------- */
function piece(fn,px,py,w=360,h=360,rim=true,tex=true){
  const e=nouvCalque();e.width=Math.round(w*K);e.height=Math.round(h*K);const x=e.getContext('2d');
  x.setTransform(K,0,0,K,(w/2-px)*K,(h/2-py)*K);fn(x);
  const box=[px-w/2,py-h/2,w,h];
  if(tex){touches(x,box,Math.round(w*h/190),'rgba(224,132,80,.10)',201+(w|0),1.5,14,3);touches(x,box,Math.round(w*h/240),'rgba(2,6,10,.20)',207+(h|0),1.6,16,3.4);touches(x,box,Math.round(w*h/760),'rgba(90,180,160,.11)',213,1.57,18,2.4)}
  const out=nouvCalque();out.width=e.width;out.height=e.height;const o=out.getContext('2d');o.drawImage(e,0,0);
  if(rim){const a=lisere(e,-1.7,1.3,'#b8f2dc'),b=lisere(e,1.4,.5,'#ffd890');o.globalAlpha=.9;o.drawImage(a,0,0);o.globalAlpha=.24;o.drawImage(b,0,0)}
  return{img:out,w,h,px,py}}
function mettre(c,p,q){if(!p||q.a===0)return;if(p.nom&&NV.mettre(c,p,q))return;c.save();c.translate(q.x,q.y);c.rotate(q.r||0);c.scale(q.sx??q.s??1,q.sy??q.s??1);if(q.a!=null)c.globalAlpha*=q.a;c.drawImage(p.img,-p.w/2,-p.h/2,p.w,p.h);c.restore()}

/* les pièces : dessinées par NV (48-p3-tour-pieces.js), appelées par leur nom */
const PC=NV.PC;
/* ---------- les trois états : l'Ancien debout, la tour, l'éclatement ---------- */
/* [nom, calque, pose Ancien, pose tour, départ (s de la cinématique 1), durée, hauteur de l'arc] ; positions relatives au pied */
const A=(x,y,r=0,s=1,o)=>({x,y,r,sx:s,sy:s,...o});
const R2=(x,y,sx,sy,r=0)=>({x,y,r,sx,sy});
const anneauE=(px,py,sc,k)=>{const w=[31,28,30][k],yy=[-36,-64,-91][k];return R2(px,py+(yy-12)*sc,w/30*sc,sc)};
const LISTE=[
 ['ancre','ancre',A(20,-190),A(150,-104,-.5,.66),8.4,.8,110],
 ['piedL','pied',A(-48,-26,0,.98),A(-126,-14,-.06,1.05),5.0,.9,40],
 ['rL0','anneau',anneauE(-48,-12,.98,0),R2(0,-72,2.15,.86),5.3,.9,90],
 ['rL1','anneau',anneauE(-48,-12,.98,1),R2(0,-87,2.0,.82),5.52,.9,90],
 ['rL2','anneau',anneauE(-48,-12,.98,2),R2(0,-160,1.8,.8),6.02,.9,90],
 ['brasLH','brasLH',A(-110,-225),A(-86,-132,-.1,1.04),7.5,.9,60],
 ['brasLB','brasLB',A(-165,-150),A(-122,-58,.24,1.06),7.7,.9,60],
 ['harpon','harpon',A(-185,-110),A(-186,-84,-.4,.82),5.2,.9,120],
 ['yL','yL',A(-75,-248),A(-64,-286,-.12,1.1),7.2,.9,70],
 ['epL','epL',R2(-106,-250,.96,.96,-.46),R2(-122,-284,.98,.98,1.12),7.3,.9,70],
 ['piedR','pied',A(50,-14,0,1.12),A(122,-14,.06,1.1),5.15,.9,40],
 ['t0','t0',A(0,-116),A(0,-8,0,.96),4.9,.9,20],
 ['rR0','anneau',anneauE(50,2,1.12,0),R2(0,-174,1.68,.78),6.24,.9,90],
 ['rR1','anneau',anneauE(50,2,1.12,1),R2(0,-232,1.5,.74),6.72,.9,90],
 ['rR2','anneau',anneauE(50,2,1.12,2),R2(0,-245,1.38,.72),6.94,.9,90],
 ['t1','t1',A(-2,-164),A(0,-99,0,.82),5.9,.9,40],
 ['t2','t2',A(-5,-216),A(0,-186,0,.68),6.6,.9,50],
 ['cage','cage',A(-12,-192,0,.94),A(0,-286,0,1.04),7.0,1,80],
 ['veilleuse','veilleuse',A(48,-100),A(80,-262,.05,1),8.6,.9,50],
 ['tete','tete',R2(...(()=>{const a=-.3,s=1.06;return[-34+30*Math.sin(a)*s,-254-30*Math.cos(a)*s,s,s,a]})()),R2(0,-362,.92,.92,-.02),8.1,1.1,110],
 ['cape','cape',A(-122,-176),A(-82,-242,.08,.9),8.8,.9,40],
 ['yR','yR',A(75,-245),A(64,-286,.12,1.1),7.35,.9,70],
 ['brasRH','brasRH',A(110,-212),A(86,-132,.1,1.04),7.9,.9,60],
 ['poing','poing',A(130,-100),A(120,-52,-.2,1),5.1,.9,120],
 ['epR','epR',R2(102,-250,1.22,1.22,.34),R2(124,-284,1.02,1.02,-1.12),7.55,.9,70],
];
const mix=(a,b,k)=>({x:lp(a.x,b.x,k),y:lp(a.y,b.y,k),r:lp(a.r||0,b.r||0,k),sx:lp(a.sx,b.sx,k),sy:lp(a.sy,b.sy,k)});
const HC={x:-12,y:-192};  // le cœur
const eclat=(e,i,k=1)=>{const dx=e.x-HC.x,dy=e.y-HC.y,l=Math.hypot(dx,dy)||1;return{...e,x:e.x+dx/l*62*k+(i%3-1)*8*k,y:Math.min(e.y+dy/l*46*k-30*k,-6),r:e.r+(i%2?.4:-.4)*k}};
const SOUCHE=new Set(['t0','t1','t2','poing','harpon','piedL','piedR','rL0','rL1','rL2','rR0']);  // restent au récif quand la tour éclate

/* ---------- la Sans-Fond : une cloche vivante, un gouffre au milieu, la lumière volée au fond (fixe : elle ne pulse pas) ---------- */
/* la Sans-Fond et ses tentacules : dessin commun aux deux formes (41-sans-fond.js) */
function tentacule(c,p0,p1,p2,p3,w,a,crocs){SF.tent(c,[p0,p1,p2,p3],w,a,crocs?1:0,.12,false)}
function sansFond(c,x,y,r,t,a=1,ouvert=1,Q={}){SF.corps(c,x,y,r,t,a,ouvert,Q)}

/* ---------- effets, en aplats ---------- */
/* >>> fenêtres, pièces, chaînes (M3) */

const abs=q=>({...q,x:TX+q.x,y:G+q.y});
const P_={};LISTE.forEach(l=>P_[l[0]]=l);
const HEARTW={x:TX+HC.x,y:G+HC.y};
/* dessine l'ensemble des pièces ; coeur = {x,y,r,t,a} : la méduse logée dans la cage (ou la lueur de l'Ancien) */
function pieces(c,pose,coeur,ordre){for(const [nom,cal] of LISTE){const q=pose[nom];if(!q)continue;
  if(nom==='cage'){mettre(c,PC.cageFond,q);if(coeur){c.save();c.translate(q.x,q.y);c.rotate(q.r);c.beginPath();c.rect(-40*q.sx,-40*q.sy,80*q.sx,76*q.sy);c.clip();c.translate(-q.x,-q.y);
        if(coeur.ancien){glow(c,q.x,q.y,52,'111,240,255',.95);glow(c,q.x,q.y,18,'242,255,255',1)}else sansFond(c,coeur.x,coeur.y,coeur.r,coeur.t,1,coeur.o??.6);c.restore()}
      mettre(c,PC.cageFace,q);continue}
  mettre(c,PC[cal],q)}}
function chaines(c,k,a=1){if(a<=0)return;c.save();c.globalAlpha*=a;  /* bandoulière -> amarres vers les récifs */
  const m=(p,q)=>[lp(p[0],q[0],k),lp(p[1],q[1],k)];
  chaine(c,[m([TX+76,G-266],[TX-20,G-150]),m([TX+48,G-196],[TX-90,G-96]),m([TX-20,G-142],[TX-140,G-92]),m([TX-84,G-126],[TX-212,G+2])],17,7,'#7c4c38','#eaa47c');
  if(k>.5){c.globalAlpha*=(k-.5)*2;chaine(c,[[TX+22,G-150],[TX+96,G-96],[TX+150,G-80],[TX+224,G+2]],15,7,'#7c4c38','#eaa47c')}c.restore()}
/* >>> moteur de la maquette des combats */
const S01=(t,a,d)=>cl((t-a)/d);
const IMP={x:316,y:G-88},LAMP={x:327,y:G-166};
const OR='255,246,204';
function gl(c,x,y,r,rgb,a){if(r<=0||a<=0)return;NV.lueur(c,x,y,r,rgb==='255,246,204'?'255,226,140':rgb,a)}
function ln(c,p,col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()}
function ring(c,x,y,rx,ry,col,w){if(rx<=0||ry<=0)return;NV.onde(c,x,y,rx,ry,col,w)}
function dot(c,x,y,r,col){if(r<=0)return;c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
function sparks(c,x,y,k,n,d,col,seed=1){if(k<=0||k>=1)return;NV.gerbe(c,x,y,k,n,d,col==='#fff3c4'?'#ffe49a':col,seed)}

const bez=(a,m,b,k)=>[(1-k)*(1-k)*a[0]+2*(1-k)*k*m[0]+k*k*b[0],(1-k)*(1-k)*a[1]+2*(1-k)*k*m[1]+k*k*b[1]];
function vague(c,x,h,al,dir=1){if(al<=0||h<=1)return;c.save();c.translate(x,0);c.scale(dir,1);lameOn(c,G,0,h,al,typeof gt==='number'?gt:0,'sea');c.restore()}   // the living wave of the game (34-p2-boss.js)
/* faisceau qui balaie : cône fin d'abord (télégraphe), puis plein */
function faisceau(c,src,tx,full,al){if(al<=0)return;NV.faisceau(c,src,tx,full,al)}
function impactBoss(c,t,t0,p,col='#fff3c4'){const u=(t-t0)/.55;return NV.impact(c,u,p)}
const key=(t,K_)=>{if(t<=K_[0][0])return K_[0][1];for(let i=1;i<K_.length;i++)if(t<K_[i][0]){const[a,v]=K_[i-1],[b,w]=K_[i];return lp(v,w,eio((t-a)/(b-a)))}return K_[K_.length-1][1]};
/* pose d'un geste : anticipation (recul), frappe, dépassement, retour */
const geste=(t,h,amp,antic=.55)=>key(t,[[h-antic-.35,0],[h-.18,-amp*.45],[h,amp],[h+.12,amp*1.12],[h+.55,0]]);
/* mécanique : le mouvement attend, part d'un coup, dépasse un peu, claque et s'arrête (boucle de 4,8 s) */
const meca=(t,pas)=>{const u=((t%4.8)+4.8)%4.8;let v=pas[pas.length-1][1];for(const[h,w]of pas){if(u<h)break;const k=(u-h)/.14;if(k<1){v=lp(v,w,ei(k));break}const r=u-h-.14,d=w-v;v=w+(r<.3?Math.sin(r*42)*d*.14*(1-r/.3):0)}return v};
const rouille=(c,x,y,k)=>{if(k<=0||k>=1)return;for(let i=0;i<16;i++){dot(c,x+((i*47)%180-90),y+k*k*(120+(i*31)%140),1.5+(i%3),`rgba(196,112,70,${1-k})`)}};
/* >>> retouches du 28/11 : outils, plaques symétriques, lampes qui pivotent, tentacules */
const rot=(r,x,y)=>[x*Math.cos(r)-y*Math.sin(r),x*Math.sin(r)+y*Math.cos(r)];
const aimR=(x,y,bx,by=G)=>Math.atan2(-(bx-x),by-y);
const OC=a=>`rgba(${OR},${cl(a)})`;

const bouche=q=>{const[dx,dy]=rot(q.r,0,27*q.sy);return[q.x+dx,q.y+dy]};
function oeil(c,q,al){const[x,y]=bouche(q);NV.allume(q.nom||(q.r>0?'epL':'epR'),al);return NV.oeil(c,x,y,al)}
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
/* le plateau tournant, les montants de la cage et les rivets de la cloche : tout glisse ensemble */

/* tentacule en chair : mêmes teintes que le manteau de la méduse, volume, ventouses, lisière */

/* >>> A18 : ciel, mer, horizon, sol et bâton (calques fixes pré-calculés une fois) */
const AV=32;
const mk=()=>{const e=nouvCalque();e.width=1600;e.height=900;return e};
const img=(c,e)=>c.drawImage(e,0,0,W,H);
const BG2=mk();
(function(){let c=BG2.getContext('2d');c.scale(5/3,5/3);const r=rnd(22);
 /* la brèche tient le rôle de la lune : grande source froide derrière la place du boss */
 c.fillStyle=lg(c,0,0,0,G,[[0,'#04141c'],[.45,'#0d4750'],[.8,'#3d9a94'],[1,'#a6e3cc']]);c.fillRect(0,0,W,H);
 glow(c,668,214,330,'190,255,228',.75);
 for(let i=0;i<7;i++){const x=500+i*58+r()*26;c.fillStyle=`rgba(200,255,232,${.05+r()*.08})`;c.beginPath();c.moveTo(x,0);c.lineTo(x+16+r()*20,0);c.lineTo(x-70+r()*30,G);c.lineTo(x-130,G);c.fill()}
 /* au loin, sous l'eau : des mâts engloutis (le Phare de pierre est dessiné par phare(), plus bas) */
 c.strokeStyle='rgba(12,62,70,.6)';c.lineWidth=5;c.lineCap='round';[[566,424,548,200],[534,244,584,230],[886,424,912,240],[886,292,936,282]].forEach(a=>{c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(a[2],a[3]);c.stroke()});
 ridge(c,372,20,8,'#1c6264');ridge(c,402,14,13,'#12464b');
 for(let i=0;i<150;i++){c.fillStyle=`rgba(210,255,236,${.1+r()*.4})`;c.beginPath();c.arc(420+r()*520,40+r()*350,.5+r()*1.3,0,TAU);c.fill()}
})();
const BR2=mk();
(function(){let c=BR2.getContext('2d');c.scale(5/3,5/3);const r=rnd(17);
 c.fillStyle=lg(c,0,G,0,H,[[0,'#27363a'],[.35,'#121b20'],[1,'#05090d']]);c.fillRect(0,G,W,H-G);
 /* reflet de la brèche dans l'eau de cale */
 c.save();c.globalCompositeOperation='screen';for(let i=0;i<150;i++){const y=G+4+r()*r()*(H-G),x=668+(r()-.5)*(300+(y-G)*2);c.strokeStyle=`rgba(130,230,206,${.08+r()*.28*(1-(y-G)/140)})`;c.lineWidth=1+r()*1.6;c.beginPath();c.moveTo(x,y);c.lineTo(x+14+r()*50,y);c.stroke()}c.restore();
 /* planches */
 c.strokeStyle='rgba(2,4,8,.7)';c.lineWidth=2;for(let x=-480;x<W+480;x+=74){c.beginPath();c.moveTo(W/2+(x-W/2)*.62,G+10);c.lineTo(x,H);c.stroke()}
 c.fillStyle='#04080c';c.fill(S('M0 540V462L58 484L74 456L96 498L190 512L214 540ZM960 540V448L918 478L902 452L884 506L792 522L772 540Z'));
})();
/* halo : sprite hors écran (dégradé alpha 1→0 à la taille exacte), recréé seulement si la taille ou la couleur change ; dessiné par drawImage avec l'opacité du halo */
const HALOS=new Map();
function haloSprite(rgb,rx,ry){const k=rgb+'|'+rx+'|'+ry;let e=HALOS.get(k);if(e)return e;if(HALOS.size>64)HALOS.clear();
 e=nouvCalque();e.width=Math.max(1,Math.ceil(rx*2*K));e.height=Math.max(1,Math.ceil(ry*2*K));const x=e.getContext('2d');x.setTransform(e.width/2,0,0,e.height/2,e.width/2,e.height/2);
 const g=x.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(${rgb},1)`);g.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=g;x.beginPath();x.arc(0,0,1,0,TAU);x.fill();HALOS.set(k,e);return e}
function halo(c,x,y,rx,ry,rgb,a){if(a<=0)return;c.save();c.globalAlpha*=a;c.drawImage(haloSprite(rgb,rx,ry),x-rx,y-ry,rx*2,ry*2);c.restore()}
/* halo de taille animée (écume) : un seul sprite unité par couleur, mis à l'échelle au dessin */
const HALOU=new Map();
function haloU(c,x,y,rx,ry,rgb,a){if(a<=0)return;let e=HALOU.get(rgb);if(!e){e=nouvCalque();e.width=e.height=128;const g=e.getContext('2d');g.setTransform(64,0,0,64,64,64);const d=g.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,`rgba(${rgb},1)`);d.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=d;g.beginPath();g.arc(0,0,1,0,TAU);g.fill();HALOU.set(rgb,e)}
 c.save();c.globalAlpha*=a;c.drawImage(e,x-rx,y-ry,rx*2,ry*2);c.restore()}
const BATON=mk();{const x=BATON.getContext('2d');x.scale(K,K);x.lineCap='round';
 const tr=(d,col,w)=>{x.strokeStyle=col;x.lineWidth=w;x.stroke(new Path2D(d))};
 tr(`M902 ${G+4}L878 ${G-86}`,'#17101e',4);tr(`M904 ${G+2}L880 ${G-86}`,'rgba(176,244,220,.6)',1.1);x.strokeStyle='#6a4a32';x.lineWidth=2.4;x.beginPath();x.arc(877,G-92,6,0,TAU);x.stroke();
 tr(`M878.5 ${G-84}Q866 ${G-92} 863 ${G-81}`,'#8a6236',2.4);tr(`M863 ${G-81}V${G-77}`,'#c79a55',1.4);
 x.translate(863,G-77);x.rotate(.1);const g=x.createLinearGradient(-7,0,7,0);g.addColorStop(0,'#e6cf98');g.addColorStop(.45,'#b89050');g.addColorStop(1,'#5e4428');
 x.fillStyle=g;x.fill(new Path2D('M-5 9C-4.5 -2 4.5 -2 5 9L7.5 12H-7.5Z'));tr('M-7.5 12H7.5','#4a3020',1.2)}
function merFond(c){const Y=382,g=c.createLinearGradient(0,Y,0,G+4);g.addColorStop(0,'#6fbcae');g.addColorStop(.2,'#256a6e');g.addColorStop(1,'#0a2c36');c.fillStyle=g;c.fillRect(-20,Y,W+40,G+4-Y);
 c.fillStyle='rgba(200,255,232,.5)';c.fillRect(-20,Y,W+40,1)}
const VAGUES=(()=>{const Y=382,r=rnd(63),o=[];for(let i=0;i<190;i++){const d=r(),y=Y+3+d*d*(G-Y-4),l=6+d*34,v=(3+d*14)*(i%2?1:-1),x0=r()*1040,reflet=i<70,rr=reflet?r():0;o.push({i,d,y,l,v,x0,reflet,rr})}return o})();
function merVagues(c,t){c.lineCap='round';
 for(const w of VAGUES){const{i,d,y,l,v,reflet}=w,xx=reflet?668+(w.rr-.5)*(60+d*260)+Math.sin(t*1.7+i)*5:(((w.x0+v*t)%1040)+1040)%1040-40;
  c.strokeStyle=reflet?`rgba(206,255,234,${.3+.35*Math.abs(Math.sin(t*1.9+i))})`:`rgba(150,222,208,${.12+d*.2})`;c.lineWidth=.8+d*1.3;c.beginPath();c.moveTo(xx,y);c.quadraticCurveTo(xx+l/2,y-1.5-d*2*Math.sin(t*2+i),xx+l,y);c.stroke()}}
/* >>> A19 : le décor complet (lune, restes de la coque, récifs, épaves, nuages, brume, écume, Phare de pierre). Dessins repris tels quels de la maquette. */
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
/* calque du Phare posé en (px,py) à l'échelle s : pied en py, liseré et teinte de la maquette ; mémorisé, créé au plus une fois par pose */
const PHARES={};
/* o (facultatif, intro et outro, maquette A17) : {epave:1} garde l'épave coincée dans les fondations, {rim:'#…'} change la couleur du liseré */
function pharePose(px,py,s,o){o=o||{};const k=px+','+py+','+s+(o.epave?',e':'')+(o.rim?','+o.rim:'');if(PHARES[k])return PHARES[k];
  const brut=calque(x=>{x.translate(px,py);x.scale(s,s);phare(x,{sansEpave:o.epave?0:1})});
  const e=nouvCalque();e.width=1600;e.height=900;const x=e.getContext('2d');
  x.drawImage(brut,0,0);x.globalAlpha=.9;x.drawImage(lisere(brut,-1.8,1.2,o.rim||'#a6e3cc'),0,0);x.globalAlpha=1;
  x.globalCompositeOperation='source-atop';x.setTransform(K,0,0,K,0,0);const g=x.createLinearGradient(0,py-152,0,py);g.addColorStop(0,'rgba(60,130,126,.12)');g.addColorStop(1,'rgba(110,184,170,.36)');x.fillStyle=g;x.fillRect(0,0,W,H);
  return PHARES[k]=e}
const luneD=x=>{const X=700,Y=238,R=150;halo(x,X,Y,330,300,'170,240,220',.3);
 const g=x.createLinearGradient(0,Y-R,0,Y+R);g.addColorStop(0,'rgba(220,250,236,.8)');g.addColorStop(1,'rgba(140,206,192,.42)');x.fillStyle=g;x.beginPath();x.arc(X,Y,R,0,TAU);x.fill();
 x.save();x.beginPath();x.arc(X,Y,R,0,TAU);x.clip();const r=rnd(91);for(let i=0;i<70;i++){x.fillStyle=`rgba(70,140,134,${.06+r()*.14})`;x.beginPath();x.ellipse(X-R+r()*R*2,Y-R+r()*R*2,6+r()*34,2+r()*9,0,0,TAU);x.fill()}x.restore()};
const epavesD=x=>{x.lineCap='round';const mat=(px,h,a,voile)=>{x.save();x.translate(px,392);x.rotate(a);x.strokeStyle='#0b2d34';x.lineWidth=3.4;x.beginPath();x.moveTo(0,0);x.lineTo(0,-h);x.stroke();x.lineWidth=2;[.55,.82].forEach(k=>{x.beginPath();x.moveTo(-h*.2*(1.3-k),-h*k);x.lineTo(h*.2*(1.3-k),-h*k-3);x.stroke()});
   x.lineWidth=.7;x.beginPath();x.moveTo(0,-h);x.lineTo(-h*.34,0);x.moveTo(0,-h);x.lineTo(h*.3,0);x.stroke();if(voile){x.fillStyle='rgba(11,45,52,.85)';x.fill(S(`M1 ${-h*.8}L${h*.17} ${-h*.77}L${h*.1} ${-h*.66}L${h*.15} ${-h*.57}L${h*.05} ${-h*.6}L1 ${-h*.54}Z`))}x.restore()};
 const coque=(px,w,a)=>{x.save();x.translate(px,392);x.rotate(a);x.fillStyle='#0a2830';x.fill(S(`M${-w} -6L${-w*.8} -22L${-w*.55} -14L${-w*.2} -19L${w*.45} -16L${w} -30L${w*.78} 6L${-w*.7} 8Z`));x.save();x.clip(S(`M${-w} -6L${-w*.8} -22L${-w*.55} -14L${-w*.2} -19L${w*.45} -16L${w} -30L${w*.78} 6L${-w*.7} 8Z`));const g=x.createLinearGradient(-w,0,w,0);g.addColorStop(0,'rgba(90,150,138,.55)');g.addColorStop(.55,'rgba(40,60,60,.2)');g.addColorStop(1,'rgba(0,10,16,.5)');x.fillStyle=g;x.fillRect(-w,-32,2*w,42);
 x.lineWidth=1;for(let y=-16;y<6;y+=5){x.strokeStyle='rgba(2,14,20,.8)';x.beginPath();x.moveTo(-w,y);x.quadraticCurveTo(0,y+4,w,y-5);x.stroke();x.strokeStyle='rgba(160,230,208,.22)';x.beginPath();x.moveTo(-w,y+1.2);x.quadraticCurveTo(0,y+5.2,w,y-3.8);x.stroke()}x.restore();
 x.strokeStyle='rgba(170,240,218,.6)';x.lineWidth=1.3;x.stroke(S(`M${-w*.8} -22L${-w*.55} -14L${-w*.2} -19L${w*.45} -16L${w} -30`));x.restore()};
 mat(128,128,-.2,1);mat(168,86,-.34);coque(145,62,-.07);mat(420,74,.27,1);coque(432,36,.1)};
const recifsD=x=>{const roc=(px,w,h,seed,col,rim)=>{const r=rnd(seed),Pt=[[px-w,398]];for(let i=1;i<9;i++){const u=i/9;Pt.push([px-w+2*w*u+(r()-.5)*w*.12,398-h*Math.sin(Math.PI*u)*(.55+r()*.75)])}Pt.push([px+w,398]);x.beginPath();Pt.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fillStyle=col;x.fill();x.save();x.clip();for(let i=1;i<Pt.length-2;i+=2){const [a,b]=Pt[i],[e,f]=Pt[i+1];x.fillStyle='rgba(120,196,176,.2)';x.beginPath();x.moveTo(a,b);x.lineTo((a+e)/2+(r()-.5)*8,(b+f)/2+10);x.lineTo(a-w*.12,398);x.lineTo(a-w*.3,398);x.closePath();x.fill();x.fillStyle='rgba(0,12,18,.35)';x.beginPath();x.moveTo(e,f);x.lineTo(e+w*.22,398);x.lineTo(e-w*.02,398);x.closePath();x.fill()}x.restore();x.beginPath();Pt.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.strokeStyle=rim;x.lineWidth=1.1;x.stroke();for(let i=0;i<w/4;i++){x.fillStyle=`rgba(214,255,244,${.25+r()*.5})`;x.fillRect(px-w*1.1+r()*w*2.2,396+r()*5,3+r()*8,1.2)}};
 roc(40,96,74,3,'#0c3038','rgba(150,225,205,.3)');roc(222,58,34,8,'#11404a','rgba(150,225,205,.22)');roc(470,44,22,12,'#144a52','rgba(150,225,205,.2)');roc(850,62,42,21,'#11404a','rgba(150,225,205,.24)');roc(952,60,86,27,'#0b2b33','rgba(150,225,205,.32)')};
const amarresD=x=>{[[462,5],[912,9]].forEach(([px,s])=>{const r=rnd(s);x.fillStyle='#13303a';x.fill(S(`M${px-46} 462L${px-34} 444L${px-18} 448L${px-6} 430L${px+10} 440L${px+24} 434L${px+36} 449L${px+48} 462Z`));x.strokeStyle='rgba(176,244,220,.45)';x.lineWidth=1.2;x.stroke(S(`M${px-34} 444L${px-18} 448L${px-6} 430L${px+10} 440L${px+24} 434L${px+36} 449`));
 for(let i=0;i<26;i++){x.fillStyle=`rgba(210,255,240,${.2+r()*.45})`;x.fillRect(px-50+r()*100,459+r()*6,2+r()*5,1.3)}})};
const coqueD=x=>{const membre=(d,bord)=>{const g=x.createLinearGradient(0,150,0,430);g.addColorStop(0,'#1a1a1f');g.addColorStop(1,'#070c11');x.fillStyle=g;x.fill(S(d));x.strokeStyle=bord;x.lineWidth=1.3;x.stroke(S(d))};
 const B='rgba(176,244,220,.42)';
 membre('M-12 430L-12 146L6 132L12 158L22 150C40 236 46 330 40 430Z',B);
 membre('M52 430C60 350 62 286 52 232L64 214L68 234L76 226C92 292 92 360 82 430Z',B);
 membre('M100 430C106 390 108 362 102 340L114 330L118 346C126 372 126 402 122 430Z',B);
 membre('M954 430C940 344 940 252 956 178L962 194L968 168L976 188L976 430Z',B);
 membre('M-12 392L118 408L116 420L-12 410Z','rgba(176,244,220,.25)');membre('M866 416L974 394L974 410L870 428Z','rgba(176,244,220,.25)');
 const cloche=(px,py,s,a)=>{x.save();x.translate(px,py);x.rotate(a);x.scale(s,s);const b=S('M-28 46C-22 36 -22 6 -9 1Q0 -3 9 1C22 6 22 36 28 46Z');const g=x.createLinearGradient(-26,0,26,0);g.addColorStop(0,'#241410');g.addColorStop(.45,'#5a3222');g.addColorStop(1,'#2a1a15');x.translate(0,-24);x.fillStyle=g;x.fill(b);x.strokeStyle='rgba(150,225,205,.5)';x.lineWidth=1.4;x.stroke(b);x.fillStyle='#1a0e0a';x.fillRect(-30,43,60,6);x.restore()};
 cloche(132,414,.8,-1.2);cloche(34,416,.55,.5);cloche(868,418,.6,1.35)};
/* nuages : un seul Path2D par nuage (construit une fois), posé par translation */
const NUAGES=[];for(let i=0;i<7;i++){const r=rnd(60+i),y=56+i*30+r()*14,w=150+r()*190,x0=r()*1500,col=`rgba(3,18,26,${.34+r()*.22})`;NUAGES.push({y,x0,v:4+i,col,p:S(`M0 0Q${w*.25} -16 ${w*.5} -6Q${w*.74} -18 ${w} 0Q${w*.5} 9 0 0Z`)})}
function nuages(c,t){for(const n of NUAGES){c.save();c.translate(((n.x0+t*n.v)%1500)-300,n.y);c.fillStyle=n.col;c.fill(n.p);c.restore()}}
const BRUMES=[];for(let i=0;i<9;i++){const r=rnd(130+i),a=r()*1300,v=7+r()*6;BRUMES.push({a,v,y:380+r()*22,rx:90+r()*120,ry:8+r()*9})}
function brumeVie(c,t){for(const b of BRUMES)halo(c,((b.a+t*b.v)%1300)-170,b.y,b.rx,b.ry,'160,225,208',.2)}
function ecume(c,t){[40,222,470,850,952].forEach((px,i)=>{const k=(t*.45+i*.27)%1;haloU(c,px,398,40+60*k,3+7*Math.sin(Math.PI*k),'214,255,244',.55*Math.sin(Math.PI*k))})}
/* couches fixes (ciel, Phare lointain, mer, récifs, coque, rivage), pré-rendues une fois en BANDES : seuls nuages, vagues, écume et brume bougent.
   Avant : cinq calques plein cadre (1600 x 900) recopiés à chaque image. Maintenant : le ciel, puis tout ce qui est au-dessus de la ligne BANDE_Y
   (mer, récifs, coque, rivage) fondu en un seul calque ; sous la ligne (là où vivent vagues, écume et brume), trois bandes basses (mer, récifs, coque + rivage)
   gardent l'ordre des couches. Même rendu, moins de pixels recopiés et moins de mémoire. Chaque variante (avec ou sans Phare lointain, avec ou sans rivage) n'est calculée qu'à la demande. */
const BANDE_Y=356,BANDE_SY=Math.round(BANDE_Y*K),BANDE_RECIFS=Math.round((440-BANDE_Y)*K);
const COUCHE={ciel:c=>{img(c,BG2);luneD(c)},mer:phare=>c=>{if(phare)img(c,pharePose(872,402,.7));epavesD(c);merFond(c)},recifs:recifsD,coque:coqueD,rivage:c=>{img(c,BR2);amarresD(c)}};
const bande=(y0,h,fns)=>{const e=nouvCalque();e.width=1600;e.height=h;const x=e.getContext('2d');x.setTransform(K,0,0,K,0,-y0);fns.forEach(f=>{x.save();f(x);x.restore()});return e};
const BANDES={};
/* variantes de bandes par usage : menu (sans Phare lointain, avec rivage), brèche de la coque des phases I et II (avec Phare, sans rivage) ; le combat (avec Phare et rivage) reste dans l'ensemble « phare ».
   Chaque variante est libérée hors de son écran (LB.mem) et refaite au prochain accès. */
const BSET={sr:'phare-menu','s-':'phare-menu','p-':'phare-coque'};
const dropB=ks=>()=>{for(const k of ks){const v=BANDES[k];if(v){LB.mem.zero(v.haut);LB.mem.zero(v.mer);LB.mem.zero(v.fin);delete BANDES[k]}}};
LB.mem.set('phare-menu',{uses:['menu'],free:dropB(['sr','s-'])});
LB.mem.set('phare-coque',{uses:[],free:dropB(['p-'])});
function bandes(phare,rivage){const k=(phare?'p':'s')+(rivage?'r':'-');LB.mem.use(BSET[k]||'phare');if(BANDES[k])return BANDES[k];
  const mer=COUCHE.mer(phare),fin=rivage?[COUCHE.coque,COUCHE.rivage]:[COUCHE.coque],n=900-BANDE_SY;
  if(!BANDES.ciel)BANDES.ciel=bande(0,900,[COUCHE.ciel]);if(!BANDES.recifs)BANDES.recifs=bande(BANDE_SY,BANDE_RECIFS,[COUCHE.recifs]);
  return BANDES[k]={haut:bande(0,BANDE_SY,[mer,COUCHE.recifs,...fin]),mer:bande(BANDE_SY,n,[mer]),fin:bande(BANDE_SY,n,fin)}}
/* pose les rangées [sy, sy+h) d'une bande, à leur place exacte (mêmes pixels que l'ancien calque plein cadre) */
function pose(c,e,sy,h){c.drawImage(e,0,0,1600,h,0,sy/K,W,h/K)}
/* le ciel de la maquette A19 (toutes couches sauf le plancher) ; (dx,dy) = décalage de l'ensemble */
/* o (menu seulement) : {sansPhare:1} omet le Phare lointain ; {ombre:(c,t)=>…} dessine entre les nuages et la mer ; {rivage:1} (decor) ajoute le rivage dans les bandes */
function ciel(c,t,dx,dy,o){c.save();c.translate(dx,dy);const B=bandes(!(o&&o.sansPhare),!!(o&&o.rivage));
 pose(c,BANDES.ciel,0,900);nuages(c,t);if(o&&o.ombre)o.ombre(c,t);
 pose(c,B.haut,0,BANDE_SY);pose(c,B.mer,BANDE_SY,900-BANDE_SY);merVagues(c,t);pose(c,BANDES.recifs,BANDE_SY,BANDE_RECIFS);
 ecume(c,t);halo(c,480,404,620,44,'140,214,198',.26);brumeVie(c,t);pose(c,B.fin,BANDE_SY,900-BANDE_SY);c.restore()}
/* le décor entier ; dy = décalage vertical (l'horizon remonte de AV : les personnages sont sur le plancher, comme en A18) */
/* plein cadre : un fond sombre sous tout le décor, en repère écran (tremblement, zoom et décalage compris : aucun bord nu) */
function pleinCadre(c,col){c.save();c.setTransform(1,0,0,1,0,0);c.fillStyle=col;c.fillRect(0,0,c.canvas.width,c.canvas.height);c.restore()}
function decor(c,t,dy,sansBaton,o){pleinCadre(c,'#04141c');c.save();c.translate(0,dy);c.fillStyle='#04141c';c.fillRect(-20-LB.ailes.X,-60,W+40+2*LB.ailes.X,70);if(o)ciel(c,t,0,0,Object.assign({rivage:1},o));else DEC.RECIFS.decor(c,t);if(!sansBaton){c.save();c.translate(0,AV);img(c,BATON);c.restore()}c.fillStyle='#05090d';c.fillRect(-20,H-1,W+40,90);c.restore()}

/* >>> la tour : pièces, tentacules, optique (retouches du 28/11), calques fixes pré-calculés */
let LQ=null;const boucheL=i=>bouche(LQ[i]);
const POSE0=()=>{const p={};LISTE.forEach(([n,,,T])=>p[n]=abs({...T}));return p};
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
const L0=()=>[LAMP.x,LAMP.y],H0=()=>[IMP.x,IMP.y],SOMMET=()=>[TX,G-280],MIDX=()=>lp(IMP.x,TX,.42);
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

/* >>> ripostes (une par sort) et contres de rage : formules des maquettes, lancées par le jeu (k = 0..~1,5) */
const dent=(c,x,h,or)=>{if(h>=3)NV.dent(c,x,h,or)},cerceau=(c,x,y,r,s,o)=>NV.cerceau(c,x,y,r,o);
const arcP=(c,a,m,b,k,w=7)=>{if(k>0&&k<1.25)NV.arcP(c,a,m,b,k,w)};
const suivre=(c,pts,k,w=6)=>{if(k>0&&k<1.3)NV.suivre(c,pts,k,w)};
const courbe=(a,m,b,n=14)=>Array.from({length:n+1},(_,i)=>bez(a,m,b,i/n));
function vagueOr(c,k,x1,h=90){if(k<=0||k>=1.15)return;vague(c,0,0,0);const x=lp(IMP.x,x1,cl(k));c.save();c.translate(x,0);c.scale(-1,1);lameOn(c,G,h*.2,h*.9,1-S01(k,.9,.25),typeof gt==='number'?gt:0,'amber');c.restore();gl(c,x,G-20,80,OR,.7)}   // the gold wave runs towards the Lighthouse: crest turned to the right (mirrored)
const zig=(c,a,b,k,seed,w=1)=>{if(k>0)NV.foudre(c,a,b,{or:1,k,seed:Math.abs(Math.floor(seed))%97,w:5*w,br:2})};
function eclatsRoc(c,x,y,u,n,vit,seed){if(u<=0||u>=1)return;let g_=seed*97+11;const r=()=>(g_=(g_*16807)%2147483647)/2147483647;for(let i=0;i<n;i++){const a=-.15-r()*1.7,v=vit*(.4+r()),px=x+Math.cos(a)*v*u,py=y+Math.sin(a)*v*u+vit*1.5*u*u;c.save();c.globalAlpha=1-u*u*u*u;c.translate(px,py);c.rotate(r()*6+u*9);const s=9+r()*15;c.beginPath();c.moveTo(-s,s*.5);c.lineTo(-s*.2,-s);c.lineTo(s,-s*.1);c.lineTo(s*.4,s*.8);c.closePath();NV.roche(c,s,i);c.restore()}}
function recifBrise(c,k,vis){const x0=IMP.x+8,x1=TX-138,n=9;for(let i=0;i<=n;i++){const u=i/n,x=lp(x0,x1,u),h=46+(1-u)*34+(i%2)*14,th=.04+u*.68;
    if(k<th){dent(c,x,h*vis);if(k>0){const f=cl(k/th);gl(c,x,G-h*.4,30,OR,f*.8);ln(c,[[x-2,G-h*vis*.8],[x+5,G-h*vis*.45],[x-4,G-h*vis*.2],[x+3,G]],OC(f),2.5)}}
    else{const v=(k-th)/.4;eclatsRoc(c,x,G-h*.4,v,7,90,i+1);gl(c,x,G-20,60*(1-cl(v))+1,OR,1-cl(v))}}
  const v=(k-.76)/.5;eclatsRoc(c,x1+20,G-20,v,26,190,77);if(v>0&&v<1)for(let i=0;i<7;i++)gl(c,x1-40+i*26,G-14-i%3*18-40*v,26+34*v,'150,190,190',.5*(1-v))}
const charge=(c,t,d,run)=>NV.charge(c,t,d,run,LAMP.x,LAMP.y);
function apotheose(c,t,hit,p){const u=t-hit;if(u>=0&&u<=1.5)NV.apotheose(c,u,p[0],p[1],RM())}
const RIPF={
 bolt(c,k,o){suivre(c,[H0(),[MIDX(),G-6],boucheL(o.lamp)],k*1.2,5)},
 beam(c,k,o){const b=boucheL(o.lamp);if(k>0&&k<1.2){const e=cl(k*1.7);ln(c,[L0(),[lp(LAMP.x,b[0],e),lp(LAMP.y,b[1],e)]],OC(1-S01(k,.8,.4)),16*(1-k*.5)+2)}sparks(c,...b,(k-.6)/.6,26,110,'#fff3c4',4)},
 spike(c,k,o){if(k<1.4)recifBrise(c,k,eo(S01(o.tt,0,.25)))},
 whip(c,k){suivre(c,courbe(H0(),[TX-250,G-230],[TX-80,G-168]).concat([[TX,G-262]]),k*1.2,7)},
 chunk(c,k,o){const q0=POSEB()[o.nom];if(q0&&k>0&&k<1){const q=bez(H0(),[MIDX(),40],[q0.x,q0.y],k);gl(c,...q,70,OR,.9);cerceau(c,q[0],q[1],q0.r+(1-k)*12,1,q0)}},
 kwave(c,k){vagueOr(c,k*1.2,TX-90,130)},
 tide(c,k){if(k>-.3&&k<1.4)recifBrise(c,k,eo(S01(k,-.3,.25)));vagueOr(c,k*1.2,TX-90,150)},
 night(c,k){if(k<=0)return;if(k<.5)gl(c,...L0(),900*k,OR,.8*(1-k));arcP(c,L0(),[MIDX()+10,20],SOMMET(),(k-.2)*1.7,9)},
 morse(c,k){if(k>0&&k<.45)ln(c,[L0(),boucheL(1)],OC(1),11);[[.5,0],[.72,1]].forEach(([a,i])=>{if(k>a&&k<a+.14)ln(c,[L0(),boucheL(i)],OC(1),5)});sparks(c,...SOMMET(),(k-.85)/.4,18,90,'#fff3c4',2);
  [[0,.45],[.5,.14],[.72,.14]].forEach(([a,d])=>{const u=(k-a)/(d+.3);if(u>0&&u<1)ring(c,IMP.x+30,G+4,24+120*eo(u),6+26*eo(u),`rgba(159,242,255,${.6*(1-u)})`,3*(1-u)+1)})},   // anneau d'eau : un par signal, il s'élargit et s'efface (ligne seule, pas de lueur)
 dazzle(c,k){if(k<=0||k>1.2)return;const e=cl(k*1.5);ln(c,[L0(),[lp(LAMP.x,SOMMET()[0],e),lp(LAMP.y,SOMMET()[1],e)]],OC(1-S01(k,.85,.35)),8+34*cl(k));gl(c,...SOMMET(),60+200*cl(k),OR,e*(1-S01(k,.85,.35)));gl(c,...L0(),90,OR,1-k)}};
NV.rip1(RIPF,{L0,H0,boucheL,SOMMET,IMP,POSEB,MIDX});
const RIPP={bolt:o=>boucheL(o.lamp),beam:o=>boucheL(o.lamp),spike:()=>[TX-60,G-70],whip:()=>[TX-40,G-190],chunk:()=>[TX-40,G-170],kwave:()=>[TX-60,G-60],tide:()=>[TX-60,G-60],night:SOMMET,morse:SOMMET,dazzle:SOMMET};
/* la grande foudre des contres de rage et de l'ultime : le ciel se charge, puis trois frappes d'or et de blanc tombent sur le point d'impact,
   éclair plein écran, fourches, onde sur le sol, gerbe (ult = l'assaut final, plus grand) */
function foudreRage(c,tm,hitM,p,ult){const u=tm-hitM,k=ult?1.4:1;
  if(u<0){const a=S01(tm,hitM-.55,.55);if(a<=0)return;gl(c,p[0],p[1]-140,300*k,'255,246,204',.4*a);
    for(let i=0;i<6;i++){const sx=p[0]+(i-2.5)*84+Math.sin(tm*37+i*2)*22;zig(c,[sx,-30],[p[0]+(i-2.5)*16,p[1]-30],a*.7,Math.floor(tm*28)+i*7,.45*k)}return}
  if(u>1.2)return;
  const fl=(1-S01(u,0,.2))*RM();if(fl>0){c.fillStyle=`rgba(255,250,232,${.9*fl*(ult?1:.8)})`;c.fillRect(-30,-30,W+60,H+60)}
  for(let j=0;j<4;j++){const t0=j*.1;if(u<t0||u>=t0+.3)continue;const a=1-S01(u,t0,.3),sd=j*13+1,top=[p[0]+(j-1.5)*52,-30];
    zig(c,top,p,1,sd,(2.6*a+.4)*k);
    for(let b=0;b<5;b++){const f=.15+b*.15,q=[lp(top[0],p[0],f)+Math.sin(sd+b)*12,lp(top[1],p[1],f)];zig(c,q,[q[0]+(b%2?1:-1)*(120+b*34),q[1]+100+b*26],a,sd*3+b,.7*k)}}
  const a2=1-S01(u,.1,1.0);if(a2>0){[-1,1].forEach(d=>{zig(c,[p[0]+d*60,p[1]+8],[p[0]+d*(240+260*u)*k,G+4],a2,Math.floor(u*20)+d,.9);zig(c,[p[0],p[1]],[TX-80+d*120,G-60],a2,5+d,.6)})}
  for(let i=0;i<4;i++){const v=S01(u,i*.07,.6);if(v>0&&v<1)ring(c,p[0],G+4,60+700*k*eo(v),8+60*k*eo(v),OC(1-v),(14-i*3)*(1-v)+1)}
  gl(c,p[0],p[1],340*k*(1-.5*S01(u,0,1.2)),OR,.9*(1-S01(u,.2,1)));sparks(c,p[0],p[1],u/.9,70,380*k,'#fff3c4',29)}
const RAGES=new Set(['night','morse','dazzle']);   // Nuit (rage 1), Morse (rage 2) et assaut final seulement : la Marée montante tourne dans la rotation normale du jeu, son contre reste simple
/* o = {sp, tt (s depuis le début du contre), hitAt (s, impact sur le boss), lamp, nom}. La maquette met 0,55 s entre la charge et l'impact
   (1,25 s pour une rage) : le jeu garde son propre impact (hitAt), le temps de la maquette est donc ramené sur le sien. */
function riposte(c,o){const rage=RAGES.has(o.sp),hitM=rage?1.25:.55,run=rage?.7:0,tm=o.tt<o.hitAt?o.tt*hitM/o.hitAt:hitM+(o.tt-o.hitAt)*(rage?1.39:1),k=(tm-run)/(hitM-run)*.8,f=RIPF[o.sp];if(!f)return;
  if(rage)charge(c,tm,0,run);gl(c,...L0(),90,OR,S01(tm,-.3,.3)*(1-S01(tm,run+.3,.3)));f(c,k,o);
  const p=RIPP[o.sp](o);if(p){impactBoss(c,tm,hitM,p);if(rage){apotheose(c,tm,hitM,p);foudreRage(c,tm,hitM,p,o.sp==='dazzle')}}
  if(o.sp==='dazzle'){const q=S01(tm,hitM-.34,.12)*(1-S01(tm,hitM,.03));if(q>0)pleinCadre(c,`rgba(0,2,8,${.62*q})`)}}   // planche : un instant de silence visuel juste avant la rupture, puis le flash
/* >>> A16 : entrée de la phase III (maquette-a16-carcasse.html, transformation), code de la maquette porté tel quel ; seuls changent :
   le décor et le Veilleur (ceux du jeu, dessinés par le jeu), le dôme du geste (celui du jeu, CINE_P3.guard), la caméra (celle du jeu), le fondu d'entrée (cineOverlay).
   Rend la secousse de la maquette (cam.sh). */

function entree(c,t,rt_){const F=CFX,COEUR={x:TX-18,y:G-66},burst=3.5;
  let sh=t<burst?seg01(t,1.5,1.8)*4:Math.max(0,14*(1-(t-burst)/.8));
  [5.8,6.8,7.5,8.0,8.5,9.2].forEach(h=>{if(t>h&&t<h+.3)sh=Math.max(sh,7*(1-(t-h)/.3))});
  const pose={};const flot=eo(seg01(t,burst,.55));
  LISTE.forEach(([n,,E0,T,st,d,lift],i)=>{
    const E=NV.epave(n,E0),sol=NV.auSol(n);
    let q;if(t<burst){const v=t>1.9&&!sol?seg01(t,1.9,1.6):0;q={...E,x:E.x+Math.sin(t*47+i*2)*v*2.2,y:E.y+Math.sin(t*39+i)*v*1.6}}
    else{const S0=sol?E:eclat(E,i,flot);const w=Math.sin(t*3+i)*3*flot*(sol?eio(seg01(t,st-.5,.5)):1);const k=eio(seg01(t,st,d));
      q=mix({...S0,x:S0.x+w,y:S0.y+w*.6},T,k);q.y-=Math.sin(Math.PI*k)*lift*.7;q.y=Math.min(q.y,sol?lp(Math.max(E.y,-4),-4,k):-4)}
    if(n==='cape'){const k=seg01(t,burst,1.3),v=t>1.9&&t<burst?seg01(t,1.9,1.6):0;
      q={...E,x:lp(E.x,-228,k)+Math.sin(k*TAU*1.5)*18*(1-k)+Math.sin(t*47)*v*2,y:lp(E.y,-14,ei(k)*.4+k*.6),r:lp(E.r||0,1.48,eio(k)),sx:lp(E.sx,E.sx*.68,k),sy:lp(E.sy,E.sy*.55,k)}}
    pose[n]=abs(q)});
  c.fillStyle='rgba(1,8,12,.6)';c.beginPath();c.ellipse(TX,G+6,210,11,0,0,TAU);c.fill();
  const ancien=t<burst;
  /* la méduse : jaillit du cœur, monte, puis redescend dans la lanterne */
  const up=eio(seg01(t,burst,1)),down=eio(seg01(t,9.2,.9));
  const mx=lp(COEUR.x,TX,up)+Math.sin(t*1.3)*16*up*(1-down),my=lp(lp(COEUR.y,G-340,up),G-290,down),mr=lp(lp(9,40,up),31,down);
  chaines(c,eio(seg01(t,8.9,1.1)),seg01(t,8.9,.4));
  const dansCage=t>10.1;
  /* le tissu bleu reste au sol, en arrière-plan, assombri */
  {const q=pose.cape;delete pose.cape;if(t>=burst){c.save();c.filter=`brightness(${lp(1,.62,seg01(t,burst,1.3))})`;mettre(c,PC.cape,q);c.restore()}}
  if(ancien)NV.dessineEpave(c,t);else if(dansCage)NV.montee(c,t,(c,t,s,l)=>{s.cast=l;sceneTour(c,t,s)});else pieces(c,pose);
  if(ancien&&t>1.9){const k=seg01(t,1.9,1.6);glow(c,COEUR.x,COEUR.y,70+k*110,'111,240,255',.3+k*.5);}
  if(!ancien){
    /* les tentacules tiennent et portent chaque pièce, là où elle est */
    LISTE.forEach(([n,,,,st,d],i)=>{const a=cl((t-burst-.4)*2)*(1-seg01(t,st+d,.3));if(a<=0||n==='cape')return;const q=pose[n];
      tentacule(c,[mx,my+mr*.2],[mx+(i%2?70:-70),my+30+Math.sin(t*2+i)*24],[q.x+Math.sin(t*3+i)*30,q.y-70],[q.x,q.y-6],8,a*.9,false)});
    if(!dansCage)sansFond(c,mx,my,mr,t,1,lp(1,.55,down))}
  
  /* éclatement du cœur */
  const kb=(t-burst)/.7;if(kb>=0&&kb<1){F.etoile(c,COEUR.x,COEUR.y,150*(1-kb)+30,`rgba(240,255,255,${1-kb})`,10,.2)}
  F.eclats(c,COEUR.x,COEUR.y,(t-burst)/1.1,30,220,'#9ff2ff',5);F.eclats(c,COEUR.x,COEUR.y,(t-burst)/1.3,22,190,'#a86040',6);
  LISTE.forEach(([n,,,T,st,d],i)=>{const k=(t-st-d)/.55;if(n!=='cape'&&k>0&&k<1){const q=pose[n];if(T.y>-40)F.poussiere(c,q.x,G+2,k,50,i);F.eclats(c,q.x,q.y,k,7,46,'#9ff2ff',30+i)}});
  /* la lanterne du sommet s'allume */
  const ig=(t-10.1)/.6;if(ig>0&&ig<1)F.etoile(c,TX,G-280,170*(1-ig)+20,`rgba(232,254,255,${1-ig})`,12,0);
  if(t>10.1)glow(c,TX,G-280,120,'111,240,255',.4);
  /* premier faisceau : le Veilleur montre le geste (le dôme est celui du jeu) */
  const s=seg01(t,11.7,1.4);
  if(s>0&&s<1)NV.cone(c,NV.bouche0||[TX-142,G-273],lp(940,-60,s),9,52,1,t,G+4);
  if(kb>=0)F.eclair(c,.65*(1-cl((t-burst)/.55)));if(t>10.1)F.eclair(c,.4*(1-cl((t-10.1)/.45)));
  F.air(c,t);
  return sh}
/* >>> réactions de l'eau (planche C2 P3, 6 décembre 2026) : tout se passe dans l'eau, l'eau de cale au pied des personnages ou la ligne de mer ; dessin seulement, aucun temps du jeu */
const EAU='214,255,244',RM=()=>typeof LB!=='undefined'&&LB.motion&&LB.motion.reduced()?.35:1;   // RM : flash plein écran atténué si mouvement réduit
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
function reflet(c,x,a,t,w=34,rgb='200,250,255'){if(a<=0)return;c.save();c.globalCompositeOperation='screen';for(let i=0;i<10;i++){const y=G+6+i*3.2+i*i*.5,ww=w*(1-i*.07)*(1+.3*Math.sin(t*9+i*1.7)),dx=Math.sin(t*5+i*2.1)*(3+i*.6);c.fillStyle=`rgba(${rgb},${cl(a*(.62-i*.05))})`;c.fillRect(x+dx-ww,y,ww*2,i<3?2.2:1.4)}c.restore()}
/* lisière d'écume laissée par une lame entre x0 et x1, qui se défait (u 0..1) */
function lisiere(c,x0,x1,u,seed=1){if(u<=0||u>=1)return;const a=1-u,n=Math.max(4,Math.round(Math.abs(x1-x0)/13));c.lineCap='round';haloU(c,(x0+x1)/2,G+5,Math.abs(x1-x0)/2+20,9,EAU,.35*a);
 for(let i=0;i<n;i++){const r=(i*.618+seed*.29)%1;if(r<u*.95)continue;const x=lp(x0,x1,(i+r*.6)/n),y=G+3+r*6+u*3;c.strokeStyle=`rgba(${EAU},${a*(.55+.45*r)})`;c.lineWidth=1.8+2.2*r;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+7,y-2.5*a,x+13+r*12,y);c.stroke()}}
/* étincelles d'or qui retombent lentement de (x,y) et flottent un instant sur l'eau (u 0..1) */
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
return{ride,gouttes,traceEclair,reflet,lisiere,braises,haloU,fente,WOUNDS:WOUND_FX.chute,entree,X,TX,G,IMP,SOMMET,pleinCadre,faisceau,vague,ln,ring,dot,sparks,cl,lp,eo,pts,decor,phare:pharePose,tour:sceneTour,eclair,balai,recifs,fouet,pierre,vagueP,riposte,boucheL,POSE0,geste,key,eio,S01,gl:gl,dent,bez};

};
/* mémoire (LB.mem) : tout ce que bati() construit (ciel, bandes, pièces, Phare, halos) est libéré hors du menu, des cinématiques et de la phase III ; le prochain DA3() le reconstruit.
   Les cinématiques (CDA) gardent une référence : elles sont libérées avec lui. nouvCalque exporté (X) reste un canvas libre, que le menu et les cinématiques possèdent. */
const get=()=>{LB.mem.use('phare');return L||(L=bati())};
LIS2.fr.push(()=>{L=null;TR.free();CDA.free()});LB.mem.set('phare',{uses:['menu','intro','outro','p3'],free:()=>{L=null;TR.free();CDA.free()}});
return get})();
