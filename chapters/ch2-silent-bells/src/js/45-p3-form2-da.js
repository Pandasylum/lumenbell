/* Phase III · forme II (combat de la Sans-Fond) : dessin des maquettes « c2-combats » (P3 · la Sans-Fond, retouches du 28/11, ripostes revues,
   contres de rage). Même méthode que la forme I (42-p3-da.js) : le code de dessin des maquettes est repris tel quel (plages de lignes copiées,
   noms inchangés) ; le jeu garde ses règles, ses temps et ses poses. Tout ce qui ne bouge pas est pré-calculé une fois (calques de pièce, au premier
   appel de DA4()). Décor : celui de la forme I (DA3, 42-p3-da.js), non redessiné ici. Repère de maquette : sol G = 424, centre en TX = 686 ;
   le jeu décale le tout (46-p3-form2-da-game.js). */
const DA4=(()=>{let L=null;const TR=LB.mem.tracker();const bati=()=>{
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

const abs=q=>({...q,x:TX+q.x,y:G+q.y});
const P_={};LISTE.forEach(l=>P_[l[0]]=l);
const HEARTW={x:TX+HC.x,y:G+HC.y};
const S01=(t,a,d)=>cl((t-a)/d);
const IMP={x:316,y:G-88},LAMP={x:327,y:G-166};
const OR='255,246,204';
function gl(c,x,y,r,rgb,a){if(r<=0||a<=0)return;NV.lueur(c,x,y,r,rgb==='255,246,204'?'255,226,140':rgb,a)}
function ln(c,p,col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()}
function ring(c,x,y,rx,ry,col,w){if(rx<=0||ry<=0)return;NV.onde(c,x,y,rx,ry,col,w)}
function dot(c,x,y,r,col){if(r<=0)return;c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
function sparks(c,x,y,k,n,d,col,seed=1){if(k<=0||k>=1)return;NV.gerbe(c,x,y,k,n,d,col==='#fff3c4'?'#ffe49a':col,seed)}
function bolt(c,a,b,w,al,seed){NV.foudre(c,a,b,{w:w*1.2,al,seed:seed%97})}
const bez=(a,m,b,k)=>[(1-k)*(1-k)*a[0]+2*(1-k)*k*m[0]+k*k*b[0],(1-k)*(1-k)*a[1]+2*(1-k)*k*m[1]+k*k*b[1]];
function vague(c,x,h,al,dir=1){if(al<=0||h<=1)return;c.save();c.globalAlpha=cl(al);c.translate(x,0);c.scale(dir,1);const g=c.createLinearGradient(0,G-h,0,G+6);g.addColorStop(0,'rgba(175,245,230,.95)');g.addColorStop(.4,'rgba(40,170,165,.85)');g.addColorStop(1,'rgba(8,60,66,.9)');c.fillStyle=g;c.beginPath();c.moveTo(h*2.4,G+6);c.quadraticCurveTo(h*1.1,G+2,h*.45,G-h*.85);c.quadraticCurveTo(h*.05,G-h*1.08,-h*.38,G-h*.72);c.quadraticCurveTo(-h*.1,G-h*.55,-h*.2,G-h*.2);c.quadraticCurveTo(-h*.3,G+2,-h*.62,G+6);c.fill();ln(c,[[h*.5,G-h*.86],[h*.05,G-h*1.03],[-h*.36,G-h*.73]],'#ebfcf8',2.4);c.restore()}
/* faisceau qui balaie : cône fin d'abord (télégraphe), puis plein */
function faisceau(c,src,tx,full,al){if(al<=0)return;NV.faisceau(c,src,tx,full,al)}
function impactBoss(c,t,t0,p,col='#fff3c4'){const u=(t-t0)/.55;return NV.impact(c,u,p)}
const key=(t,K_)=>{if(t<=K_[0][0])return K_[0][1];for(let i=1;i<K_.length;i++)if(t<K_[i][0]){const[a,v]=K_[i-1],[b,w]=K_[i];return lp(v,w,eio((t-a)/(b-a)))}return K_[K_.length-1][1]};
/* pose d'un geste : anticipation (recul), frappe, dépassement, retour */
const geste=(t,h,amp,antic=.55)=>key(t,[[h-antic-.35,0],[h-.18,-amp*.45],[h,amp],[h+.12,amp*1.12],[h+.55,0]]);
/* mécanique : le mouvement attend, part d'un coup, dépasse un peu, claque et s'arrête (boucle de 4,8 s) */
const meca=(t,pas)=>{const u=((t%4.8)+4.8)%4.8;let v=pas[pas.length-1][1];for(const[h,w]of pas){if(u<h)break;const k=(u-h)/.14;if(k<1){v=lp(v,w,ei(k));break}const r=u-h-.14,d=w-v;v=w+(r<.3?Math.sin(r*42)*d*.14*(1-r/.3):0)}return v};
const rouille=(c,x,y,k)=>{if(k<=0||k>=1)return;for(let i=0;i<16;i++){dot(c,x+((i*47)%180-90),y+k*k*(120+(i*31)%140),1.5+(i%3),`rgba(196,112,70,${1-k})`)}};
const rot=(r,x,y)=>[x*Math.cos(r)-y*Math.sin(r),x*Math.sin(r)+y*Math.cos(r)];
const aimR=(x,y,bx,by=G)=>Math.atan2(-(bx-x),by-y);
const OC=a=>`rgba(${OR},${cl(a)})`;
const bouche=q=>{const[dx,dy]=rot(q.r,0,27*q.sy);return[q.x+dx,q.y+dy]};
function oeil(c,q,al){const[x,y]=bouche(q);NV.allume(q.nom||(q.r>0?'epL':'epR'),al);return NV.oeil(c,x,y,al)}
/* tentacule en chair : mêmes teintes que le manteau de la méduse, volume, ventouses, lisière */
function chair(c,p,w,fin=.1,al=1,tour=false){SF.tent(c,p,w,al,0,fin,tour)}
function brin(c,p,e,al=1){c.save();c.globalAlpha=.55*al;c.strokeStyle='rgba(0,4,8,.9)';c.lineWidth=e*.9;c.lineCap='round';c.beginPath();c.moveTo(p[0][0],p[0][1]+9);c.bezierCurveTo(p[1][0],p[1][1]+9,p[2][0],p[2][1]+9,p[3][0],p[3][1]+9);c.stroke();c.restore();chair(c,p,e*1.15,.8,al,true)}
/* ---------- le lambeau de cape coincé sous un pied ---------- */
function lambeau(c,t){NV.lambeau(c,t)}
function cerceau(c,x,y,r,s=1,o){NV.cerceau(c,x,y,r,o)}
const arcP=(c,a,m,b,k,w=7)=>{if(k<=0||k>=1.25)return;NV.arcP(c,a,m,b,k,w)};
const suivre=(c,pts,k,w=6)=>{if(k<=0||k>=1.3)return;NV.suivre(c,pts,k,w)};
const courbe=(a,m,b,n=14)=>Array.from({length:n+1},(_,i)=>bez(a,m,b,i/n));
function vagueOr(c,k,x1,h=90){if(k<=0||k>=1.15)return;vague(c,0,0,0);const x=lp(IMP.x,x1,cl(k));c.save();c.translate(x,0);for(let i=0;i<3;i++){c.strokeStyle=OC((1-i*.28)*(1-S01(k,.9,.25)));c.lineWidth=7-i*2;c.beginPath();c.moveTo(-i*26-8,G+4);c.quadraticCurveTo(-i*26+34,G-h*(1-i*.16),-i*26-18,G-h*(.78-i*.14));c.stroke()}c.restore();gl(c,x,G-20,80,OR,.7)}
const zig=(c,a,b,k,seed,w=1)=>{if(k<=0)return;NV.foudre(c,a,b,{or:1,k,seed:Math.abs(Math.floor(seed))%97,w:5*w,br:2})};
function charge(c,t,d,run){NV.charge(c,t,d,run,LAMP.x,LAMP.y)}
function apotheose(c,t,hit,p){const u=t-hit;if(u<0||u>1.5)return;NV.apotheose(c,u,p[0],p[1],(LB.motion&&LB.motion.reduced()?.35:1))}
/* la grande foudre des contres de rage et de l'ultime : le ciel se charge, puis trois frappes d'or et de blanc tombent sur le point d'impact,
   éclair plein écran, fourches, onde sur le sol, gerbe (ult = l'assaut final, plus grand) */
function foudreRage(c,tm,hitM,p,ult){const u=tm-hitM,k=ult?1.4:1;
  if(u<0){const a=S01(tm,hitM-.55,.55);if(a<=0)return;gl(c,p[0],p[1]-140,300*k,'255,246,204',.4*a);
    for(let i=0;i<6;i++){const sx=p[0]+(i-2.5)*84+Math.sin(tm*37+i*2)*22;zig(c,[sx,-30],[p[0]+(i-2.5)*16,p[1]-30],a*.7,Math.floor(tm*28)+i*7,.45*k)}return}
  if(u>1.2)return;
  const fl=(1-S01(u,0,.2))*(typeof LB!=='undefined'&&LB.motion&&LB.motion.reduced()?.35:1);if(fl>0){c.fillStyle=`rgba(255,250,232,${.9*fl*(ult?1:.8)})`;c.fillRect(-30,-30,W+60,H+60)}
  for(let j=0;j<4;j++){const t0=j*.1;if(u<t0||u>=t0+.3)continue;const a=1-S01(u,t0,.3),sd=j*13+1,top=[p[0]+(j-1.5)*52,-30];
    zig(c,top,p,1,sd,(2.6*a+.4)*k);
    for(let b=0;b<5;b++){const f=.15+b*.15,q=[lp(top[0],p[0],f)+Math.sin(sd+b)*12,lp(top[1],p[1],f)];zig(c,q,[q[0]+(b%2?1:-1)*(120+b*34),q[1]+100+b*26],a,sd*3+b,.7*k)}}
  const a2=1-S01(u,.1,1.0);if(a2>0){[-1,1].forEach(d=>{zig(c,[p[0]+d*60,p[1]+8],[p[0]+d*(240+260*u)*k,G+4],a2,Math.floor(u*20)+d,.9);zig(c,[p[0],p[1]],[TX-80+d*120,G-60],a2,5+d,.6)})}
  for(let i=0;i<4;i++){const v=S01(u,i*.07,.6);if(v>0&&v<1)ring(c,p[0],G+4,60+700*k*eo(v),8+60*k*eo(v),OC(1-v),(14-i*3)*(1-v)+1)}
  gl(c,p[0],p[1],340*k*(1-.5*S01(u,0,1.2)),OR,.9*(1-S01(u,.2,1)));sparks(c,p[0],p[1],u/.9,70,380*k,'#fff3c4',29)}
/* >>> repris de la maquette c2-combats : orbite des pièces, méduse à découvert, outils d'ancre et de cloche */
const ORB=T=>{const cx=0,cy=-282,o={};let i=0,j=0;
  const rings=['rR1','rR2'],bras=['brasLH','brasLB','brasRH'];
  rings.forEach((n,k)=>{const a=T*.55+k*TAU/2+.9,q=P_[n][3];o[n]={x:cx+Math.cos(a)*152,y:cy+4+Math.sin(a)*44,r:a*.5,sx:q.sx*.55,sy:q.sy*.8,z:Math.sin(a)}});
  bras.forEach((n,k)=>{const a=-T*.7+k*TAU/3,q=P_[n][3];o[n]={x:cx+Math.cos(a)*214,y:cy+46+Math.sin(a)*50,r:a,sx:.74,sy:.74,z:Math.sin(a)}});
  o.epL={x:-196+Math.sin(T)*8,y:cy-66+Math.cos(T*1.2)*8,r:1.2,sx:.9,sy:.9,z:.5};o.epR={x:196-Math.sin(T)*8,y:cy-66+Math.cos(T*1.2+1)*8,r:-1.2,sx:.9,sy:.9,z:.5};
  o.yL={x:-150,y:cy-84+Math.sin(T*1.4)*6,r:-.7+T*.2,sx:.8,sy:.8,z:-.5};o.yR={x:156,y:cy-80+Math.cos(T*1.4)*6,r:.7-T*.2,sx:.8,sy:.8,z:-.5};
  o.tete={x:122,y:cy-84+Math.sin(T*1.3)*5,r:.55,sx:.66,sy:.66,z:-.4};
  o.cage={x:-116,y:cy-84+Math.sin(T*1.1)*5,r:-.5,sx:.72,sy:.72,z:-.4};
  o.ancre={x:Math.cos(T*.4+.6)*230,y:cy+100+Math.sin(T*.4+.6)*40,r:T*.4-1,sx:.46,sy:.46,z:Math.sin(T*.4+.6)};
  o.cape={x:-216,y:cy+20+Math.sin(T)*7,r:.5,sx:.8,sy:.8,z:.2};o.veilleuse={x:210,y:cy+30+Math.cos(T)*7,r:-.4,sx:.9,sy:.9,z:.2};
  return o};
const MED={x:TX,y:G-270,r:80};
const JC=JONC({pc,tr,lg,piece,mettre,TX,G,rnd});   /* jonctions du Phare (44-p3-jonctions.js) */
function eclatee(c,pose,med,t,tent,jonc){const noms=LISTE.map(l=>l[0]);const derriere=noms.filter(n=>pose[n]&&(pose[n].z??-1)<0),devant=noms.filter(n=>pose[n]&&(pose[n].z??-1)>=0);
  const lien=n=>{const q=pose[n];if(tent<=0||SOUCHE.has(n))return;SF.lien(c,n,q,med,tent,0,t)};   // le bras et le tour arrière (41-sans-fond.js)
  const une=n=>{une0(n);if(tent>0&&!SOUCHE.has(n)&&pose[n])SF.lien(c,n,pose[n],med,tent,1,t)};   // puis le tour avant, sur la pièce
  const une0=n=>{if(n==='cage'){mettre(c,PC.cageFond,pose[n]);mettre(c,PC.cageFace,pose[n])}else mettre(c,PC[P_[n][1]],pose[n])};
  const socle=c0=>{const c1=c;c=c0;derriere.filter(n=>SOUCHE.has(n)).forEach(une);if(jonc)NV.ceinture2(c);c=c1};if(!(NV.flash2>0))NV.lot('souche',c,[...NV.clePose(pose,derriere.filter(n=>SOUCHE.has(n))),jonc?1:0],TX-260,110,540,G-78,socle);else socle(c);NV.sansJupe=true;derriere.filter(n=>!SOUCHE.has(n)&&!(n==='tete'&&pose.tete.z===-2)).forEach(n=>{lien(n);une(n)});NV.sansJupe=false;
  if(med.dessin)med.dessin();else if(med.a!==0)sansFond(c,med.x,med.y,med.r,t,med.a??1,med.o??1);
  NV.sansJupe=false;if(tent>0&&devant.length){NV.sansJupe=true;devant.forEach(lien);NV.sansJupe=false;NV.jupe(c)}devant.forEach(une);if(pose.tete&&pose.tete.z===-2)une('tete')}
function chaineS(c,a,b,sag){NV.chaineOr(c,a,b,sag)}
function cloche(c,x,y,s,col,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);gl(c,0,6,26,col,.5);c.beginPath();c.moveTo(-17,14);c.bezierCurveTo(-11,6,-12,-16,0,-16);c.bezierCurveTo(12,-16,11,6,17,14);c.closePath();c.fillStyle='#38302c';c.fill();c.strokeStyle=`rgb(${col})`;c.lineWidth=1.8;c.stroke();dot(c,0,18,3.5,`rgb(${col})`);c.restore()}
const gestes=(t,list,amp,a)=>list.reduce((v,h)=>{const g=geste(t,h,amp,a);return Math.abs(g)>Math.abs(v)?g:v},0);
function ancreDos(c,q){mettreP(c,PCs.ancre,{x:q[0],y:q[1],r:q[2],sx:q[3],sy:q[3]})}
const frappe=(tx,ty,r,s=.82)=>{const[dx,dy]=rot(r,0,150*s);return[tx-dx,ty-dy,r,s]};
const gripPt=q=>{const[dx,dy]=rot(q[2],80*q[3],-92*q[3]);return[q[0]+dx,q[1]+dy]};
function grandeCloche(c,x,levre,s,al,r=0){c.save();c.globalAlpha=al;mettreP(c,PCs.tete,{x,y:levre-30*s,r,sx:s*1.05,sy:s});c.restore()}
const POSTE=[[TX-188,G-292],[TX+190,G-292]];
/* >>> la Sans-Fond (c2-combats « P3 · la Sans-Fond » + retouches du 28/11) : repère, état de scène, sorts.
   Les fonctions de sort prennent le temps de SCÈNE (celui de la maquette) ; la liaison au jeu (46-p3-form2-da-game.js) le déduit du temps
   de jeu avec warp() : les instants du jeu l'emportent, le dessin de la maquette est rejoué à leur rythme. */
const PCs=PC,mettreP=mettre;
const IM_=()=>[MED.x,MED.y-27],GUEULE=IM_,L0=()=>[LAMP.x,LAMP.y],H0=()=>[IMP.x,IMP.y],SOMMET=[TX,G-280];
const HXM=()=>IMP.x-30;                    // le Veilleur : la maquette le pose en 272 ; le jeu, sous son point d'impact (repère décalé)
const CINTRE=()=>[430,-10];
const ST={};                               // ce que la riposte reprend du sort (pose, tentacules, pièces), comme S_(3,nom).last / .pts / .T de la maquette
/* temps de jeu -> temps de scène : K = [[instant du jeu, instant de la maquette], …] croissants, pente 1 hors de la liste */
const warp=(t,K)=>{let P=K[0];if(t<=P[0])return P[1]+(t-P[0]);for(let i=1;i<K.length;i++){const Q=K[i];if(t<Q[0])return lp(P[1],Q[1],(t-P[0])/Math.max(1e-3,Q[0]-P[0]));P=Q}return P[1]+(t-P[0])};
const POSE1=T=>{const o=ORB(T),p={};LISTE.forEach(([n,,,Tp])=>{if(SOUCHE.has(n))p[n]=abs({...Tp});else if(o[n])p[n]=abs({...o[n]})});return p};
const POSE0=()=>{const p={};LISTE.forEach(([n,,,T])=>p[n]=abs({...T}));return p};
const orbAbs=(n,T)=>abs({...ORB(T)[n]});

/* la scène au repos et ses réactions : s = {T (phase d'orbite), med(m), pose4(p), tent, riposte (temps de rendu de l'impact)} ; t = temps de rendu */
function scene(c,t,s){const cu=gt-S.bossFlash;NV.flash2=cu>=0&&cu<.16?1-cu/.16:0;const pose=POSE1(s.T);let med={x:MED.x+Math.sin(t*TAU/4.8)*5,y:MED.y+Math.sin(t*TAU/2.4)*6,r:MED.r*(1+.03*Math.sin(t*TAU/2.4)),o:.72+.2*Math.sin(t*TAU/4.8+1)};
  if(s.med)s.med(med);if(s.pose4)s.pose4(pose);
  const ko=s.riposte!=null?key(t,[[s.riposte,0],[s.riposte+.1,1],[s.riposte+.6,.6],[s.riposte+1.4,0]]):0;
  NV.coup2(med,pose,ko,n=>SOUCHE.has(n));
  if(med.clos||med.rot)med.dessin=()=>sansFond(c,med.x,med.y,med.r,t,1,med.o,{clos:med.clos,rot:med.rot});
  ST.last=pose;JC.ombre(c);
  delete pose.cape;lambeau(c,t);
  eclatee(c,pose,med,t,s.tent!=null?s.tent:.75,true);NV.flash2=0}

/* ---------- Anneaux : les anneaux de la tour deviennent des projectiles (un seul exemplaire de chacun : il part, rebondit, est rattrapé) ----------
   o = {t0 (la tentacule saisit), tl (départ), ti (impact), okT (blocage ou null), i, orb(g) (pose de l'anneau dans son orbite à l'instant g)} */
function anneau(c,t,o){const I=[IMP.x,IMP.y],B=[MED.x-10,MED.y+14],vol=(a,b,k,h)=>[lp(a[0],b[0],k),lp(a[1],b[1],k)-Math.sin(Math.PI*k)*h];
  const un=(q,spin,tient,or)=>{if(tient>0){const b=[lp(B[0],q[0],tient),lp(B[1],q[1],tient)];chair(c,[B,[B[0]-70,B[1]+80],[b[0]+60,b[1]+50],b],22,.3)}cerceau(c,q[0],q[1],or.r+spin,1,or)};
  const fin=o.okT!=null?o.okT:o.ti+.05;
  if(t>o.t0&&t<o.tl){const P=o.orb(t);gl(c,P.x,P.y,70,'200,250,255',S01(t,o.t0,o.tl-o.t0));un([P.x,P.y],0,eio(S01(t,o.t0,o.tl-o.t0)),P)}
  else if(t>=o.tl&&t<fin){const e=Math.max(.05,o.ti-o.tl),P=o.orb(o.tl),k=ei(S01(t,o.tl,e));un(vol([P.x,P.y],I,k,40),k*TAU*1.5,1-eio(S01(t,o.tl+.2*e,.25)),P)}
  else if(o.okT!=null&&t>=o.okT&&t<o.okT+.5){const P=o.orb(o.okT+.5),k=eo(S01(t,o.okT,.5));un(vol(I,[P.x,P.y],k,130),-k*TAU,eio(S01(t,o.okT+.15,.25)),P)}
  sparks(c,IMP.x+8,IMP.y,(t-o.ti)/.3,12,50,'#9ff2ff',o.i)}

/* ---------- Ancre de lune : balancier tenu par une tentacule (retouche du 28/11) ---------- */
const LUNE=133,orbiteL=[[TX+200,300-LUNE],1.89];
const arcL=(a,m,b,sa,sb,k)=>[bez(a,m,b,k),lp(sa,sb,k)];
function etatLune(t){const T1=[IMP.x+6,IMP.y],P1=[T1[0]-Math.cos(2.95)*LUNE,T1[1]-Math.sin(2.95)*LUNE],P2=[T1[0]-Math.cos(2.2)*LUNE,T1[1]-Math.sin(2.2)*LUNE],ARM=[800,150],REB=[540,235],HAUT=[505,165],PASSE=[IMP.x-215,250];
  if(t<.8){const k=eio(S01(t,.3,.5));return arcL(orbiteL[0],[860,170],ARM,orbiteL[1],-.6,k)}
  if(t<1.5)return[[ARM[0]+Math.sin(t*50)*(t>1.2?3:0),ARM[1]],-.6-.12*S01(t,.8,.7)];
  /* premier coup (refonte du 1er décembre 2026) : l'ancre tournoie, rase le Veilleur et le dépasse (balayage à tenir), puis remonte par l'arrière */
  if(t<1.95){const k=ei(S01(t,1.5,.45));return arcL(ARM,[690,345],P1,-.72,2.95+TAU,k)}
  if(t<2.35){const k=eo(S01(t,1.95,.4));return arcL(P1,[IMP.x-40,IMP.y+40],PASSE,2.95+TAU,3.7+TAU,k)}
  if(t<3){const k=eio(S01(t,2.35,.65));return arcL(PASSE,[330,40],HAUT,3.7+TAU,4.2,k)}
  if(t<3.25)return[[HAUT[0]+Math.sin(t*55)*3,HAUT[1]],4.2];
  if(t<3.55){const k=ei(S01(t,3.25,.3));return arcL(HAUT,[470,90],P2,4.2,2.2,k)}
  if(t<4.65)return[[P2[0]+(t>4.1?Math.sin(t*70)*2:0),P2[1]],2.2];
  const k=eio(S01(t,4.65,.8));return arcL(P2,[520,130],orbiteL[0],2.2,orbiteL[1],k)}
const dessinLune=t=>{const[g,sh]=etatLune(t),tete=[g[0]+Math.cos(sh)*LUNE,g[1]+Math.sin(sh)*LUNE];return{g,sh,q:frappe(tete[0],tete[1],sh-1.89,.52),tete}};
function luneFx(c,t){if(t<.3||t>5.45)return;const D=dessinLune(t),g=gripPt(D.q),u=[Math.cos(D.sh),Math.sin(D.sh)],B=[MED.x-14,MED.y+22],P=[B,[B[0]-50,B[1]+70],[g[0]-u[0]*120,g[1]-u[1]*120],g];ST.lunePts=P;
   for(const h of[1.95,3.55])if(t>h-.2&&t<h+.02)for(const[r,al]of[[.07,.14],[.035,.28]]){c.save();c.globalAlpha=al;ancreDos(c,dessinLune(t-r).q);c.restore()}
   chair(c,P,34,.55);gl(c,...D.tete,60,'170,245,255',.4);ancreDos(c,D.q);chair(c,[[g[0]+4,g[1]-4],[g[0]-24,g[1]-18],[g[0]-18,g[1]+28],[g[0]+16,g[1]+8]],16,.35);
   sparks(c,IMP.x+8,IMP.y,(t-1.95)/.4,18,80,'#bff6ff',61);sparks(c,IMP.x+8,IMP.y,(t-3.55)/.4,26,110,'#bff6ff',62)}

/* ---------- Cloche piège et Tempête de cloches : ses pièces l'encerclent ---------- */
const PIEGE=()=>[['epL',HXM()-124,298,.9],['tete',HXM()-8,172,.82],['epR',HXM()+132,298,.9]];   // la maquette les place autour du Veilleur (272) : ici autour du sien
function piege(t,p,t0,hs,tOut,s_){const T=[];if(t<t0||t>tOut+.8){return null}const v=eio(S01(t,t0,.75))*(1-eio(S01(t,tOut,.75)));
  PIEGE().forEach(([n,px,py,sz],i)=>{const o=p[n];if(!o)return;NV.allume(n,v);const h=hs[i%hs.length],u=t-(h-.4),sw=u>0&&u<.6?Math.sin(u*22)*.4*(1-u/.6):0;
    o.x=lp(o.x,px,v);o.y=lp(o.y,py,v);o.r=lp(o.r,aimR(px,py,IMP.x-30,IMP.y-6),v)+sw;o.sx=lp(o.sx,sz,v);o.sy=lp(o.sy,sz,v);o.z=1;
    const dx=o.x-(IMP.x-30),dy=o.y-(IMP.y-6),l=Math.hypot(dx,dy)||1,dos=[o.x+dx/l*26*v,o.y+dy/l*26*v],B=[MED.x-30+i*14,MED.y+8];
    T.push({x:o.x,y:o.y,h,v,m:bouche(o),P:[B,[lp(B[0],dos[0],.3),Math.min(B[1],dos[1])-70-i*16],[dos[0]+dx/l*90,dos[1]+dy/l*90],dos]})});
  return T}
/* les deux phares restent allumés, tournés vers lui */
function lampe(c,m,v,fort){NV.lampion(c,m,v,fort,IMP)}
function piegeFx(c,t,T,t0,tOut){if(!T)return;const v=T[0].v;c.save();c.globalAlpha=v;c.strokeStyle='rgba(190,252,240,.9)';c.lineWidth=2.5;c.beginPath();c.ellipse(HXM(),G+4,126,12,0,0,TAU);c.stroke();c.restore();
  T.forEach((q,i)=>{if(i!==1)lampe(c,q.m,v,t>q.h-.5&&t<q.h+.15);if(t>q.h-.5&&t<q.h)gl(c,...q.m,56,'200,250,255',S01(t,q.h-.5,.3));
    const u=(t-q.h)/.3;if(u>0&&u<1)for(let j=0;j<3;j++){const k=cl(u*1.3-j*.15);ring(c,lp(q.m[0],IMP.x,k),lp(q.m[1],IMP.y,k),12+26*k,12+26*k,`rgba(212,254,255,${(1-u)*(1-j*.25)})`,4-j)}})}

/* ---------- Faisceaux croisés : les cloches d'épaule se placent comme des projecteurs et pivotent avec leur faisceau ---------- */
/* k = présence des projecteurs (0..1) ; list = les balayages {side, ts, D, pre, x0, x1} en temps de scène ; x0 -> x1 = course du faisceau */
function spotsPose(t,p,list,k){['epL','epR'].forEach((nm,i)=>{const o=p[nm],B=list.filter(b=>b.side===i).pop();if(!o)return;NV.allume(nm,k);const[px,py]=POSTE[i];
    let bx=B?B.x0:TX;if(B)bx=lp(B.x0,B.x1,S01(t,B.ts,B.D));o.x=lp(o.x,px,k);o.y=lp(o.y,py,k);o.r=lp(o.r,aimR(px,py,B&&t>B.ts-.8?bx:TX-120),k);o.sx=lp(o.sx,1.12,k);o.sy=lp(o.sy,1.12,k);o.z=1})}
const balaiS=(c,t,last,B)=>{const nm=B.side?'epR':'epL',q=last[nm];if(!q)return;const pre=B.pre??.6,bx=lp(B.x0,B.x1,S01(t,B.ts,B.D)),src=bouche(q);oeil(c,q,.9);if(t>=B.ts-pre&&t<B.ts)faisceau(c,src,B.x0,false,S01(t,B.ts-pre,.2));if(t>=B.ts&&t<B.ts+B.D)faisceau(c,src,bx,true,1)};
/* signature : l'éclair part du gouffre (crépitement, puis trait) */
function signature(c,t,t0,ti){if(t>t0&&t<ti-.15)gl(c,MED.x,MED.y-27,30+30*S01(t,t0,Math.max(.1,ti-.15-t0)),'190,250,255',.9);if(t>ti-.15&&t<ti+.12)bolt(c,[MED.x,MED.y-27],[IMP.x,IMP.y],4,1,5)}

/* ---------- Éclatement : tout se rassemble, la gueule se ferme, puis souffle (maquette, temps de scène : charge 0,4 s, souffle 1,6 s) ---------- */
function eclatMed(t,m){m.r*=key(t,[[.4,1],[1.55,.72],[1.75,1.28],[2.4,1]]);m.clos=key(t,[[.4,0],[1.2,.9],[1.6,.9],[1.75,0]])}
function eclatPose(t,p){const k=key(t,[[.4,0],[1.55,.55],[1.75,-.25],[2.7,0]]);for(const n in p)if(!SOUCHE.has(n)){p[n].x=lp(p[n].x,MED.x,k);p[n].y=lp(p[n].y,MED.y,k)}}
function eclatFx(c,t){const g=S01(t,.4,1.2)*(t<1.6?1:0);if(g>0){const pu=.55+.45*Math.cos(TAU*(2.2*g+5*g*g));gl(c,MED.x,MED.y,70+60*g,'220,255,255',g*.8*pu);gl(c,MED.x,MED.y,30+30*g,'255,255,255',.7*g*(1-pu));/* planche : la lueur bat de plus en plus vite avant le souffle */for(let i=0;i<6;i++){const a=i*TAU/6;ln(c,[[MED.x,MED.y],[MED.x+Math.cos(a)*90*g,MED.y+Math.sin(a)*70*g]],`rgba(220,255,255,${g})`,2)}}const u=(t-1.6)/.6;if(u>0&&u<1){for(let i=0;i<3;i++)ring(c,MED.x,MED.y,520*u-i*40,360*u-i*28,`rgba(200,250,255,${(1-u)*(1-i*.3)})`,12*(1-u))}}

/* ---------- Recomposition : pour un instant le Phare se refait ; k = part du chemin vers la tour (0..1) ---------- */
function recompPose(p,k){const P=POSE0();for(const n in p)if(!SOUCHE.has(n)&&P[n]){p[n]={x:lp(p[n].x,P[n].x,k),y:lp(p[n].y,P[n].y,k),r:lp(p[n].r,P[n].r,k),sx:lp(p[n].sx,P[n].sx,k),sy:lp(p[n].sy,P[n].sy,k),z:p[n].z}}}
function recompFragment(c,k){gl(c,lp(TX,IMP.x,k),lp(G-280,IMP.y,k),40,'200,250,255',1);dot(c,lp(TX,IMP.x,k),lp(G-280,IMP.y,k),9,'#fff')}

/* ---------- Tempête de cloches : les deux cloches d'épaule, à leur poste, mitraillent (retouche du 28/11) ---------- */
/* k = présence ; L = [{tau (temps de scène de l'anneau, impact à 2), side}] */
function tempetePose(p,k,L){['epL','epR'].forEach((nm,i)=>{const o=p[nm];if(!o)return;NV.allume(nm,k);const[px,py]=POSTE[i];o.x=lp(o.x,px,k);o.y=lp(o.y,py,k);o.sx=lp(o.sx,1.15,k);o.sy=lp(o.sy,1.15,k);o.z=1;
    let sw=0;L.forEach(q=>{if(q.side===i){const u=q.tau-1.5;if(u>-.25&&u<.35)sw=u<0?(u+.25)*1.2:Math.cos(u*30)*.3*(1-u/.35)}});o.r=lp(o.r,aimR(px,py,IMP.x,IMP.y),k)+sw})}
function tempeteFx(c,t,last,side){const h=2,q=last[side?'epR':'epL'];if(!q)return;const src=bouche(q),dx=IMP.x-src[0],dy=IMP.y-src[1];
  /* lisibilité (6/12) : la cloche qui va tirer se charge (lueur + anneau qui se resserre sur sa bouche), et un repère se resserre sur lui jusqu'à l'impact */
  if(t>h-.75&&t<h-.45){const k=S01(t,h-.75,.3);gl(c,...src,40+30*k,'200,250,255',.4+.6*k);ring(c,...src,34-22*k,34-22*k,`rgba(212,254,255,${.35+.6*k})`,2.5)}
  if(t>h-.75&&t<h+.05){const a=S01(t,h-.75,.2)*(1-S01(t,h-.05,.1));
    const k=S01(t,h-.75,.75),r=44-26*k*k;ring(c,IMP.x,IMP.y,r,r*1.15,`rgba(234,252,255,${(.3+.6*k)*a})`,2+k);if(t>h-.12)gl(c,IMP.x,IMP.y,46,'212,254,255',.6*S01(t,h-.12,.12))}
  if(t>h-.45&&t<h){const k=S01(t,h-.45,.45),a=Math.atan2(dy,dx);for(let j=2;j>=0;j--){const kk=cl(k-j*.08),x=src[0]+dx*kk,y=src[1]+dy*kk;c.save();c.translate(x,y);c.rotate(a);ring(c,0,0,8+8*kk,20+18*kk,`rgba(212,254,255,${1-j*.3})`,4-j);c.restore()}}
  const u=(t-h+.45)/.3;if(u>0&&u<1)ring(c,...src,14+40*u,14+40*u,`rgba(212,254,255,${1-u})`,3)}
/* la file de la tempête : sous chaque cloche d'épaule, une perle par anneau qu'elle doit encore tirer (on voit combien il en reste et de quel côté) ; L = [{tau, side}] */
function tempeteFile(c,last,L,k){if(k<=0)return;['epL','epR'].forEach((nm,i)=>{const q=last[nm];if(!q)return;const n=L.filter(o=>o.side===i&&o.tau<1.55).length;if(!n)return;const[bx,by]=bouche(q);
  for(let j=0;j<n;j++){const x=bx+(j-(n-1)/2)*13,y=by+22;gl(c,x,y,10,'200,250,255',.5*k);dot(c,x,y,3.2,`rgba(234,252,255,${.9*k})`)}})}

/* ---------- Cloches rendues et Glas : les trois pièces plongent à tour de rôle (retouche du 28/11) ----------
   t = temps de scène, h = instant de l'impact en temps de scène, i = rang de la cloche (la pièce qui plonge : épaule gauche, cloche, épaule droite) */
const NOMS3=['epL','tete','epR'];
function plongeon(t,p,h,i,vol){const o=p[NOMS3[i%3]];if(!o||t<h-.8||t>h+.8)return;const home=[o.x,o.y],r0=o.r,s0=o.sx,gu=IM_(),cible=[IMP.x+44,IMP.y-18-(i%3==1?16:0)];
  let q,r=r0,sz=s0,or=false,q0=null;
  if(t<h-.55){const k=eio(S01(t,h-.8,.25));q=[home[0]+22*k,home[1]-14*k];r=lp(r0,aimR(...home,...cible),k)}
  else if(t<h){const k=Math.pow(S01(t,h-.55,.55),1.35),de=[home[0]+22,home[1]-14],at=j=>bez(de,CINTRE(),cible,j);q=at(k);q0=at(cl(k-.12));r=aimR(...q,IMP.x,IMP.y);sz=lp(s0,.66,k)}
  else if(t<h+.55){const k=S01(t,h,.55),at=j=>bez(cible,[480,10],gu,j);q=at(eo(k));q0=at(eo(cl(k-.14)));r=aimR(...cible,IMP.x,IMP.y)-k*TAU;sz=lp(.66,.55,k);or=true}
  else{const k=eio(S01(t,h+.55,.25));q=[lp(gu[0],home[0],k),lp(gu[1],home[1],k)];r=lp(aimR(...cible,IMP.x,IMP.y)-TAU,r0-TAU,k);sz=lp(.55,s0,k)}
  o.x=q[0];o.y=q[1];o.r=r;o.sx=o.sy=sz;o.z=1;vol.push({q,q0,or,h,i,n:NOMS3[i%3],m:bouche(o),t})}
function plongeonFx(c,t,vol){vol.forEach(v=>{if(v.n!=='tete'&&t<v.h-.55)lampe(c,v.m,S01(t,v.h-.8,.2),t>v.h-.3);if(v.q0){ln(c,[v.q0,v.q],v.or?OC(.6):'rgba(180,248,255,.4)',9);gl(c,...v.q,v.or?52:40,v.or?OR:'170,245,255',v.or?.45:.3)}})}
function plongeonImpact(c,t,h){if(t>h-.8&&t<h-.55)gl(c,MED.x,MED.y-27,50,'200,250,255',.7);const u=(t-h)/.3;if(u>0&&u<1){ring(c,IMP.x,IMP.y,16+70*u,12+48*u,`rgba(200,250,255,${1-u})`,3);sparks(c,IMP.x+10,IMP.y-6,u,14,60,'#fff2b8',h*10)}
  const g=(t-h-.5)/.25;if(g>0&&g<1)ring(c,...IM_(),30+60*g,30+60*g,OC(1-g),3)}

/* ---------- Glas et implosion : la méduse se ferme et aspire, puis souffle (temps de scène : charge 4,2 s, souffle 5,9 s) ---------- */
function glasMed(t,m){m.r*=key(t,[[4.2,1],[5.5,.62],[5.9,1.35],[6.5,1]]);m.clos=key(t,[[4.2,0],[5,1],[5.9,1],[6,0]])}
function glasPose(t,p){const k=key(t,[[4.2,0],[5.5,.62],[5.95,-.2],[6.8,0]]);for(const n in p)if(!SOUCHE.has(n)){p[n].x=lp(p[n].x,MED.x,k);p[n].y=lp(p[n].y,MED.y,k)}}
function glasFx(c,t){if(t>4.4&&t<5.9){const k=S01(t,4.4,1.5);ring(c,MED.x,MED.y,230*(1-k)+30,170*(1-k)+22,`rgba(220,255,255,${k})`,2+5*k);gl(c,MED.x,MED.y,40+70*k,'230,255,255',k)}const u=(t-5.9)/.65;if(u>0&&u<1)for(let i=0;i<3;i++)ring(c,MED.x,MED.y,640*u-i*50,430*u-i*34,`rgba(220,255,255,${(1-u)*(1-i*.3)})`,14*(1-u))}

/* ---------- ripostes (une par sort) et contres de rage : formules des maquettes, lancées par le jeu (k = 0..~1,5) ---------- */
const RIP={
 '3|Anneaux':{p:GUEULE,f(c,k){if(k>0&&k<1){const q=bez(H0(),[470,30],GUEULE(),k);gl(c,...q,60,OR,.9);ring(c,...q,26*(1-k*.4),11+9*Math.abs(Math.sin(k*20)),OC(1),7)}}},
 '3|Ancre de lune':{p:GUEULE,f(c,k){if(k>0&&k<1.1)chaineS(c,H0(),[MED.x,MED.y+20],70);
   if(k>=1.05&&k<2.4){const u=(k-1.05)/1.35,sw=Math.sin(u*TAU*2.2)*(1-u)*70,a=[MED.x,MED.y+20];c.save();c.globalAlpha*=1-S01(u,.65,.35);chaineS(c,a,[a[0]-30+sw,a[1]+150-Math.abs(sw)*.3],12);c.restore()}   // planche : la chaîne cassée pend et balance 1 s
   suivre(c,courbe(H0(),[(IMP.x+MED.x)/2,(IMP.y+MED.y+20)/2+70],[MED.x,MED.y+20]).concat([GUEULE()]),k*1.1,6);sparks(c,500,250,(k-.45)/.5,14,60,'#fff3c4',7)}},
 '3|Cloche piège':{p:GUEULE,f(c,k){if(k<=0)return;if(k<.9){grandeCloche(c,278,lp(G+10,170,eo(S01(k,.25,.6))),2.7,(1-S01(k,.6,.3))*.7,k*.12);for(let i=0;i<2;i++){const u=k*2-i*.3;if(u>0&&u<1)ring(c,278,G-80,200*u,130*u,OC(1-u),7)}ln(c,[[266,G-200],[290,G-150],[270,G-120],[296,G-80]],OC(S01(k,.15,.2)*(1-S01(k,.6,.3))),3)}arcP(c,[278,G-190],[470,40],GUEULE(),(k-.4)*1.7)}},
 '3|Faisceaux croisés':{p:GUEULE,f(c,k){[[TX-188,G-265],[TX+190,G-265]].forEach((p,i)=>{arcP(c,L0(),[450,i?30:150],p,k*1.5-i*.2);sparks(c,...p,(k-.65-i*.13)/.5,16,80,'#fff3c4',i+3)});if(k>.8)gl(c,...GUEULE(),120,OR,1-S01(k,.8,.4))}},
 '3|Croisés, signature':{p:GUEULE,f(c,k){arcP(c,L0(),[450,150],[TX-188,G-265],k*2);arcP(c,L0(),[450,30],[TX+190,G-265],k*2-.3);suivre(c,[L0(),[480,G-10],GUEULE()],(k-.5)*2,7)}},
 '3|Éclatement':{p:GUEULE,f(c,k){if(k<=0||k>1.15)return;const e=cl(k*1.7);for(let i=-3;i<=3;i++){const t_=[MED.x+i*26,MED.y+Math.abs(i)*9-12];bolt(c,L0(),[lp(LAMP.x,t_[0],e),lp(LAMP.y,t_[1],e)],3,0,i);ln(c,[L0(),[lp(LAMP.x,t_[0],e),lp(LAMP.y,t_[1],e)]],OC(.9*(1-S01(k,.75,.4))),3.4-Math.abs(i)*.4)}gl(c,...GUEULE(),40+110*e,OR,e*(1-S01(k,.7,.4)))}},
 '3|Recomposition':{p:GUEULE,f(c,k){arcP(c,L0(),[470,60],SOMMET,k*1.7,8);sparks(c,...SOMMET,(k-.55)/.7,34,170,'#fff3c4',11)}},
 '3|Tempête de cloches':{p:GUEULE,f(c,k){[0,1].forEach(i=>{const b=[POSTE[i][0],POSTE[i][1]+30];for(let j=0;j<3;j++){const u=k*1.6-j*.14-i*.1;if(u>0&&u<1){const q=bez(H0(),[430,i?40:140],b,u);ring(c,...q,10+10*u,22+14*u,OC(1-j*.25),5-j)}}sparks(c,...b,(k-.65)/.5,14,70,'#fff3c4',i+5)});arcP(c,L0(),[500,60],GUEULE(),(k-.55)*2.2)}},
 '3|Cloches rendues':{p:GUEULE,f(c,k){const p=ST.last;if(!p||k<=0||k>1.3)return;const q=[L0(),...['epL','tete','epR'].map(n=>p[n]?[p[n].x,p[n].y]:GUEULE()),GUEULE()];suivre(c,q,k*1.1,8);['epL','tete','epR'].forEach((n,i)=>{if(p[n])sparks(c,p[n].x,p[n].y,(k-.22*(i+1))/.4,14,64,'#fff3c4',i+9)});const u=(k-.9)/.35;if(u>0&&u<1)ring(c,...GUEULE(),20+110*u,20+110*u,OC(1-u),7)}},
 '3|Glas et implosion':{p:GUEULE,f(c,k){if(k<=0||k>1.3)return;const x=lp(IMP.x,MED.x+40,cl(k*1.2));for(let i=0;i<4;i++){c.strokeStyle=OC((1-i*.22)*(1-S01(k,.85,.45)));c.lineWidth=12-i*2.4;c.beginPath();c.ellipse(x-i*34,G-180,40+i*8,190-i*14,0,-1.35,1.35);c.stroke()}ln(c,[[MED.x-30,MED.y-96],[MED.x+4,MED.y-52],[MED.x-18,MED.y-14],[MED.x+22,MED.y+34],[MED.x+2,MED.y+74]],'#fff2b8',5*S01(k,.7,.15)*(1-S01(k,1.05,.25)));sparks(c,...GUEULE(),(k-.75)/.5,40,220,'#fff3c4',13)}},
};
Object.assign(RIP['3|Anneaux'],{f(c,k){if(k>0&&k<1){const q=bez(H0(),[470,30],GUEULE(),k);gl(c,...q,74,OR,.95);cerceau(c,q[0],q[1],-k*13,1)}}});
Object.assign(RIP['3|Cloche piège'],{f(c,k){const T=ST.piegeT;
    {const q=ST.last&&ST.last.tete;if(q&&k>.9&&k<2.6){const a=.85*S01(k,.9,.3)*(1-S01(k,2.1,.5));ln(c,[[q.x-6,q.y-30],[q.x+6,q.y-14],[q.x-4,q.y-2],[q.x+8,q.y+14]],`rgba(255,242,196,${a})`,2.6);gl(c,q.x,q.y-8,34,'255,242,196',.4*a)}}   // planche : la fêlure perdure en lueur pâle sur la grande cloche
    if(!T||k<=0||k>1.2)return;if(k<.45){const u=k/.45;ring(c,IMP.x-20,IMP.y-20,150*u,130*u,OC(1-u*.5),9)}
    T.forEach((q,i)=>{if(k>.28){gl(c,q.x,q.y,50,OR,1-S01(k,.7,.4));ln(c,[[q.x-8,q.y-22],[q.x+7,q.y-4],[q.x-5,q.y+8],[q.x+9,q.y+22]],'#fff2b8',3.5);sparks(c,q.x,q.y,(k-.28)/.4,12,56,'#fff3c4',i+2)}
      if(k>.35){const p=q.P,pts=[];for(let j=0;j<=14;j++){const u=1-j/14,v=1-u;pts.push([0,1].map(m=>v*v*v*p[0][m]+3*v*v*u*p[1][m]+3*v*u*u*p[2][m]+u*u*u*p[3][m]))}suivre(c,pts,(k-.35)*2,6)}})}});
Object.assign(RIP['3|Tempête de cloches'],{f(c,k){const T=ST.piegeT;if(k<=0||k>1.3)return;if(k<.7)ring(c,IMP.x-20,IMP.y-20,700*k,520*k,OC(1-k),12);(T||[]).forEach((q,i)=>{if(k>.15){gl(c,q.x,q.y,70,OR,1-S01(k,.5,.4));sparks(c,q.x,q.y,(k-.15)/.5,20,100,'#fff3c4',i+2)}});[0,1].forEach(i=>{const b=[POSTE[i][0],POSTE[i][1]+30];arcP(c,L0(),[430,i?40:140],b,k*1.5-i*.1,8);sparks(c,...b,(k-.65)/.5,18,90,'#fff3c4',i+5)})}});
/* planche C2 P3, section 5b : le Gouffre et la roue ont leur contre, un renvoi doré dans la gueule (rages 1 et 2 de la partie 2).
   gueuleOr : la gueule s'ouvre pour recevoir, claque, puis l'or éclate de l'intérieur (k = temps du contre, impact à .8) */
function gueuleOr(c,k,tm){const M=GUEULE(),ouv=S01(k,.3,.3)*(1-S01(k,.8,.07));if(ouv>0){gueule(c,tm*2,30+80*ouv,ouv);gl(c,...M,70+70*ouv,OR,.45*ouv)}
  const u=(k-.8)/.6;if(u>0&&u<1){for(let i=0;i<16;i++){const an=i/16*TAU+.2,r0=26+30*u,r1=r0+(i%2?70:150)*eo(u)*(1-u*.3);ln(c,[[M[0]+Math.cos(an)*r0,M[1]+Math.sin(an)*r0*.8],[M[0]+Math.cos(an)*r1,M[1]+Math.sin(an)*r1*.8]],OC(1-u),(i%2?3:6)*(1-u)+1)}
    ring(c,...M,30+170*eo(u),24+130*eo(u),OC(1-u),9*(1-u)+1);gl(c,...M,160*(1-u)+40,'255,248,220',1-u)}}
RIP['3|Gouffre']={p:GUEULE,f(c,k,tm){if(k<=0||k>1.5)return;const M=GUEULE(),H=[IMP.x+30,IMP.y-10],C=[(H[0]+M[0])/2,Math.min(H[1],M[1])-170];gueuleOr(c,k,tm);
  if(k<.82){const e=eio(cl(k/.8)),sz=lp(2.2,3.4,Math.min(1,e*1.6))*(1-.6*S01(k,.7,.12)),q=bez(H,C,M,e);   // la plus grosse cloche, recrachée, renvoyée en or
    for(let j=6;j>0;j--){const v=Math.max(0,e-j*.035);gl(c,...bez(H,C,M,v),30*sz*(1-j*.1),OR,.5-j*.06)}
    gl(c,...q,44*sz,OR,.95);bronze(c,q[0],q[1],sz,e*8,1);c.save();c.globalCompositeOperation='screen';gl(c,...q,24*sz,'255,226,150',.9);c.restore()}}};
RIP['3|Roue']={p:GUEULE,f(c,k,tm){if(k<=0||k>1.5)return;const M=GUEULE(),H=[IMP.x+40,G-100];gueuleOr(c,k,tm);
  if(k<.82){const e=eio(cl(k/.8)),x=lp(H[0],M[0],e),y=lp(H[1],M[1],e)-Math.sin(Math.PI*e)*70,r=lp(95,30,e)*(1-.7*S01(k,.7,.12)),sq=lp(1,.8,e);   // la roue de lumière, rendue en or, roule jusqu'à la gueule
    gl(c,x,y,r*1.9,OR,.6);for(let i=0;i<12;i++){const an=i/12*TAU+tm*10;ln(c,[[x,y],[x+Math.cos(an)*r,y+Math.sin(an)*r*sq]],OC(.85),3)}
    ring(c,x,y,r,r*sq,'rgba(255,250,228,.95)',6);ring(c,x,y,r*.4,r*.4*sq,OC(.95),3);if(e<.35)sparks(c,x,G,(e/.35),12,70,'#fff3c4',4)}}};
NV.rip2(RIP,{L0,H0,GUEULE,MED,LAMP,IMP,gueuleOr});
const RIPKEY={gulf:'3|Gouffre',wheel:'3|Roue',ring:'3|Anneaux',anchor:'3|Ancre de lune',bell:'3|Cloche piège',storm:'3|Tempête de cloches',cross:'3|Faisceaux croisés',sig:'3|Croisés, signature',recomp:'3|Recomposition',shard:'3|Éclatement',rain:'3|Cloches rendues',glas:'3|Glas et implosion'};
/* o = {sp (clé de RIPKEY), rage (contre de rage : charge, silence, déferlement), tt (s depuis le début du contre), hitAt (s, impact sur le boss)}.
   La maquette met 0,55 s entre la charge et l'impact (1,25 s pour une rage) : le jeu garde son propre impact (hitAt), le temps de la maquette
   est ramené sur le sien (même règle que la forme I). */
function riposte(c,o){const R=RIP[RIPKEY[o.sp]];if(!R)return;const rage=!!o.rage,hitM=rage?1.25:.55,run=rage?.7:0,tm=o.tt<o.hitAt?o.tt*hitM/o.hitAt:hitM+(o.tt-o.hitAt)*(rage?1.39:1),k=(tm-run)/(hitM-run)*.8;
  if(rage)charge(c,tm,0,run);gl(c,...L0(),90,OR,S01(tm,-.3,.3)*(1-S01(tm,run+.3,.3)));R.f(c,k,tm);
  const p=typeof R.p==='function'?R.p():R.p;if(p){impactBoss(c,tm,hitM,p);if(rage){apotheose(c,tm,hitM,p);foudreRage(c,tm,hitM,p,o.sp==='glas')}}}
/* ---------- rages de la Sans-Fond (refonte du 1er décembre 2026, maquette c2-grands-sorts-fx SC.p4 pour le Gouffre) ---------- */
/* cloche de bronze (maquette) */
function bronze(c,x,y,s,rot,a){if(a<=0)return;NV.bronze(c,x,y,s,rot,a)}
function planche(c,x,y,a,L){NV.planche(c,x,y,a,L)}
/* la gueule ouverte du Gouffre : la gueule verticale de la Sans-Fond, distendue (41-sans-fond.js) */
function gueule(c,t,r,a){if(a<=0||r<3)return;SF.gouffre(c,t,r,a,IM_())}
/* le Gouffre, phase d'aspiration (temps de scène de la maquette : ouverture .4, aspiration de 1,4 à 4,92, cloches avalées à 2,5 / 3,5 / 4,75, la gueule claque à 5) */
const GOUFFRE_B=[[1.5,2.5,110,90,1.9],[2.5,3.5,430,385,1.9],[3.4,4.75,925,345,4.2]];
function gouffre(c,t,rt_){const M_=IM_(),ouv=eio(S01(t,.4,1.1))*(1-S01(t,4.92,.09)),asp=S01(t,1.4,.6)*(1-S01(t,4.92,.09)),R_=34+104*ouv;
 if(ouv>0)for(let i=0;i<10;i++){const sg=i<5?-1:1,j=i%5,an=-1.15+j*.55,L_=150+90*ouv+(j%2)*40,bx=M_[0]+sg*R_*.7,by=M_[1]+30+j*14,onde=Math.sin(rt_*4+i)*26;
  tentacule(c,[bx,by],[bx+sg*L_*.45,by+Math.sin(an)*L_*.3+onde],[bx+sg*L_*.8,by+Math.sin(an)*L_*.9-onde],[bx+sg*L_,by+Math.sin(an)*L_+onde],20-j*1.5,ouv)}
 gueule(c,rt_,R_,ouv);
 const sp=(u,r0,a0)=>{const r=r0*Math.pow(1-u,1.35),a=a0+u*u*3.4;return[M_[0]+Math.cos(a)*r,M_[1]+Math.sin(a)*r*.78]};
 if(asp>0){for(let i=0;i<46;i++){const u=(rt_*(.55+R01(i,1)*.5)+R01(i,2))%1,r0=300+R01(i,3)*520,a0=R01(i,4)*TAU,p=[0,1,2,3].map(j=>sp(Math.max(0,u-j*.022),r0,a0));NV.souffle(c,p,`rgba(${i%5?'120,226,214':'236,255,250'},${asp*Math.min(1,u*2.5)*.75})`,(1-u)*(i%7?3:7.5)+.8);}
  for(let i=0;i<8;i++){const u=(rt_*.42+i/8)%1,[x,y]=sp(u,560,1.4+R01(i,6)*2.6);c.save();c.globalAlpha=asp*Math.min(1,u*4);planche(c,x,y,rt_*4+i,95*(1-u*.8));c.restore()}
  for(let i=0;i<22;i++){const u=(rt_*.8+R01(i,9))%1,sd=i%2?1:-1,y=i<11?386+R01(i,10)*34:G+3+R01(i,11)*22,x0=M_[0]+sd*(520+R01(i,12)*200),x=lp(x0,M_[0]+sd*40,u*u),l=(30+50*(1-u))*(i<11?.7:1);   // planche : de fines lignes d'eau filent vers la gueule
   c.strokeStyle=`rgba(214,255,244,${asp*Math.min(1,u*3)*(1-u)*.85})`;c.lineWidth=i<11?1.8:2.4;c.beginPath();c.moveTo(x+sd*l,y);c.lineTo(x,y);c.stroke()}
  for(let i=0;i<24;i++){const u=(rt_*1.1+R01(i,8))%1,x=lp(LAMP.x,M_[0],u*u),y=lp(LAMP.y,M_[1],u)+Math.sin(u*9+i)*22*(1-u);gl(c,x,y,14*(1-u)+4,'255,214,120',asp*(1-u*.6))}}   // la lumière du Veilleur est tirée vers elle
 GOUFFRE_B.forEach(([a,b,x0,y0,tl],i)=>{const k=cl((t-a)/(b-a));if(t<b){const q=k*k,tr=S01(t,a-.45,.45)*(1-k),an=Math.sin(rt_*30)*.18*tr+q*(i%2?-5:5),x=lp(x0,M_[0],q),y=lp(y0,M_[1],q)-Math.sin(Math.PI*q)*(i===1?110:i?90:-40),sz=tl*lp(1,.3,q*q);
   gl(c,x,y,34*sz,'255,214,140',.4*S01(t,.2,.5));bronze(c,x,y,sz,an,S01(t,.2,.5))}
  const e=t-b;if(e>0&&e<.35){gl(c,...M_,120+40*tl,'255,226,170',1-e/.35);ring(c,...M_,R_*(1-e*1.8),R_*(1-e*1.8),`rgba(255,240,200,${1-e/.35})`,9)}});
 const cl_=t-5.0;if(cl_>0&&cl_<.5)ring(c,...M_,34+cl_*260,34+cl_*220,`rgba(214,255,244,${1-cl_*2})`,8)}
/* le Gouffre, une cloche recrachée : déjà avalée pendant l'aspiration, elle remonte du fond de la gueule (tl - av .. tl, sans être réaspirée), la gueule s'ouvre, elle est crachée (tl .. ti) ;
   i = rang, big = la dernière (la plus grosse) */
function crache(c,t,tl,ti,av,i,big,rt_){const M_=IM_(),taille=big?5.2:1.9,monte=(t-(tl-av))/av,vol=(t-tl)/Math.max(.1,ti-tl);
 if(monte>0&&vol<0){const k=eio(cl(monte)),sz=taille*(big?.55:.9)*lp(.25,1,k),tr=Math.sin(rt_*40)*2*k;gl(c,M_[0],M_[1],30+taille*10*k,'190,255,244',.5+.4*k);bronze(c,M_[0]+tr,M_[1]+lp(10,4,k),sz,Math.sin(rt_*8)*.2,lp(.35,.95,k))}
 const ouvre=S01(t,tl-.35,.25)*(1-S01(t,tl+.15,.2));if(ouvre>0)gueule(c,rt_,30+(big?80:40)*ouvre,ouvre);
 if(vol>=0&&vol<1){const k=cl(vol),x=lp(M_[0],IMP.x,k),y=lp(M_[1],IMP.y,k*k)-Math.sin(Math.PI*k)*60,sz=lp(taille*.7,taille,k)*(big?.6:1);
  for(let j=1;j<6;j++){const u=Math.max(0,k-j*.05);gl(c,lp(M_[0],IMP.x,u),lp(M_[1],IMP.y,u*u)-Math.sin(Math.PI*u)*60,24*sz,'120,230,220',.45-j*.07)}bronze(c,x,y,sz,k*(big?2.2:7),1)}
 const e=(t-ti)/.6;if(e>0&&e<1){sparks(c,IMP.x,IMP.y,e,big?40:18,big?330:120,'#eafff8',3);ring(c,HXM(),G+4,e*(big?760:200),e*(big?150:44),`rgba(190,250,236,${1-e})`,(big?14:7)*(1-e)+1)}}
/* Pluie de cloches : la ronde autour d'elle (n cloches) ; pos(i,n,t) = place de la cloche i dans la ronde */
const rondePos=(i,n,t,v=1)=>{const a=i/n*TAU+t*1.1*v;return[MED.x+Math.cos(a)*175,MED.y+10+Math.sin(a)*62,Math.sin(a)]};
function ronde(c,t,n,a,skip,v){if(a<=0)return;for(let i=0;i<n;i++){if(skip&&skip[i])continue;const[x,y,z]=rondePos(i,n,t,v);gl(c,x,y,40,'200,250,255',.35*a);bronze(c,x,y,1.05+.15*z,Math.sin(t*6+i)*.25,a)}}
/* la roue de lumière : la ronde se resserre en une roue qui roule sur le Veilleur ; k = formation 0..1, x = abscisse du moyeu, a = opacité */
function roue(c,t,k,x,y,a){if(a<=0)return;const r=lp(175,95,k);return NV.roue(c,x,y,r,lp(.36,1,k),-t*9*k,false,a,k)}
const R01=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
/* ---------- cinématiques du Phare (refonte du 1er décembre 2026) ---------- */
/* la souche brisée là où elle s'est arrachée (A12 brisure) */
function brisure(c,a){if(a<=0)return;c.save();c.globalAlpha*=a;c.translate(TX,G-222);pc(c,'M-40 10L-34 -16L-25 -2L-17 -30L-8 -6L2 -14L8 2L19 -24L25 -4L35 -12L40 10Q0 -4 -40 10Z','#2a1a1c',[['M-40 10L-34 -16L-30 6Z','rgba(255,174,122,.4)'],['M-17 -30L-8 -6L-14 4Z','rgba(176,244,220,.35)']],6);c.restore()}
/* A12 : où chaque pièce reste au sol après la mort [x, y au repos, angle, instant de chute] ; tout reste au sol. Écart : brasRH et yL posés devant elle, côté Veilleur
   (ce sont les pièces que ses blessures font tomber en combat : elles doivent se voir) */
const CHUTE=(()=>{const o={},v={
 tete:[-222,-44,-1.5,5.2],cage:[-70,-28,1.45,4.9],epL:[150,-22,1.62,4.55],epR:[262,-22,-1.6,4.65],
 yL:[-150,-14,.3,4.45],yR:[118,-14,-.4,4.75],rR1:[190,-8,.1,4.7],rR2:[-120,-8,-.15,4.8],
 brasLH:[-126,-10,1.9,4.85],brasLB:[96,-6,-1.2,4.95],brasRH:[-320,-10,1.25,5.05],ancre:[206,-86,-.62,5.3],cape:[128,-8,1.5,5.6],veilleuse:[40,-10,1.5,5.1]};
 for(const k in v){const [x,y,r,ft]=v[k],q=P_[k][3];o[k]={x,y,r,sx:q.sx*(k==='tete'?.95:1),sy:q.sy*(k==='tete'?.95:1),ft}}
 o.ancre.sx=o.ancre.sy=.6;return o})();
const CLOCHE=[TX+CHUTE.tete.x,G+CHUTE.tete.y];
/* le Phare effondré (passage forme I -> II) : CHUTE pour les pièces de la maquette, la souche et les autres couchées entre elles ; la caisse (cage) au milieu, debout */
const SOL=(()=>{const o={};for(const k in CHUTE)o[k]={...CHUTE[k]};
 const v={t0:[-30,-16,1.5],t1:[62,-12,-1.45],t2:[-172,-10,1.52],piedL:[-58,-10,.4],piedR:[104,-10,-.3],rL0:[-150,-8,.2],rL1:[24,-6,-.2],rL2:[172,-6,.15],rR0:[-252,-8,-.1],harpon:[-196,-8,1.4],poing:[140,-14,-1.35]};
 for(const k in v){const [x,y,r]=v[k],q=P_[k][3];o[k]={x,y,r,sx:q.sx,sy:q.sy}}
 o.cage={x:8,y:-36,r:.08,sx:P_.cage[3].sx,sy:P_.cage[3].sy};delete o.cape;return o})();
/* passage forme I -> forme II, une seule scène (Z = CINE_PH.p2) : le Phare s'effondre, les pièces restent au sol ; la caisse, la Sans-Fond dedans ;
   elle s'en extirpe (mouvement de l'ancienne transition A12 : hissées par à-coups, deux bras agrippés, filaments qui cassent, ouverture avec dépassement) ;
   elle ramasse les pièces une à une, là où elles sont, et se bâtit. Rend la secousse. */
function naissance(c,t,rt_,Z,tombees){
  const P0=POSE0(),P1=POSE1(0),noms=LISTE.map(l=>l[0]).filter(n=>n!=='cape'),F=Z.fall,K_=Z.pick;let sh=0;
  const ordreChute=noms.slice().sort((a,b)=>P0[a].y-P0[b].y),ordrePrise=noms.slice().sort((a,b)=>Math.abs(SOL[a].x-SOL.cage.x)-Math.abs(SOL[b].x-SOL.cage.x));
  const pose={},prises=[];
  noms.forEach((n,i)=>{const g=abs(SOL[n]),q0=tombees&&tombees.includes(n)?g:P0[n],   // the pieces the counters already knocked off lie on the reef from the start
    st=F[0]+ordreChute.indexOf(n)*F[1],e=seg01(t,st,F[2]);let q;
    if(e<=0)q={...q0};else{const b=e>=1?Math.max(0,Math.sin(Math.min(1,(t-st-F[2])/.25)*Math.PI))*(1-cl((t-st-F[2])/.25))*6:0;q={x:lp(q0.x,g.x,e),y:lp(q0.y,g.y,ei(e))-b,r:lp(q0.r||0,g.r,e),sx:lp(q0.sx,g.sx,e),sy:lp(q0.sy,g.sy,e)}}
    const land=t-st-F[2];if(land>=0&&land<.3)sh=Math.max(sh,(n==='tete'?9:5)*(1-land/.3));
    {const j=ordrePrise.indexOf(n),tp=K_[0]+j*K_[1],e2=seg01(t,tp+K_[2],K_[3]);   // la prise : le bras part à tp, la pièce vole après `pick[2]`
      if(t>=tp)prises.push({n,tp,e2});
      if(e2>0){const T1=P1[n]||P0[n],k=eio(e2);q={x:lp(g.x,T1.x,k),y:lp(g.y,T1.y,k)-Math.sin(Math.PI*k)*70,r:lp(g.r,T1.r||0,k),sx:lp(g.sx,T1.sx,k),sy:lp(g.sy,T1.sy,k),z:k>.5?(T1.z??-1):-1}}
      else q.z=SOUCHE.has(n)?-3:-1}
    pose[n]=q});
  /* la Sans-Fond : dans la caisse, elle pousse, s'extirpe par à-coups, s'ouvre, monte à sa place, puis respire comme au combat */
  const cq=pose.cage,H_=Z.haul,dans=t<H_[0];
  const hisse=()=>{const Y=[0,-30,-62,-96,-130];let y=Y[0];for(let i=1;i<H_.length;i++){const k=seg01(t,H_[i],.17);y=lp(y,Y[i],eo(k))}return y};
  const push=seg01(t,Z.push[0],Z.push[1]),u=seg01(t,Z.open,.5),ouv=u<=0?0:1+2.6*Math.pow(u-1,3)+1.6*Math.pow(u-1,2),pli=1-ouv,mo=eio(seg01(t,Z.rise[0],Z.rise[1]));
  const rest={x:MED.x+Math.sin(rt_*TAU/4.8)*5,y:MED.y+Math.sin(rt_*TAU/2.4)*6,r:MED.r*(1+.03*Math.sin(rt_*TAU/2.4)),o:.72+.2*Math.sin(rt_*TAU/4.8+1)};
  const base={x:cq.x+(t<Z.snap?Math.sin(t*23)*3.5*push:0),y:cq.y-6+(t>=H_[0]?hisse():0),r:lp(16,40,seg01(t,H_[0],H_[H_.length-1]-H_[0]+.2))};
  const med={x:lp(base.x,rest.x,mo),y:lp(base.y,rest.y,mo),r:lp(base.r,rest.r,eo(seg01(t,Z.open,Z.rise[1]+.6))),o:lp(1,rest.o,mo)};
  H_.slice(1).forEach(h=>{if(t>=h&&t<h+.25)sh=Math.max(sh,9*(1-(t-h)/.25))});if(t>=Z.open&&t<Z.open+.5)sh=Math.max(sh,13*(1-(t-Z.open)/.5));if(t>=Z.push[0]&&t<Z.snap)sh=Math.max(sh,2*push);
  const corps=()=>sansFond(c,med.x,med.y,med.r,t,1,med.o,{pli:t<Z.open?1:pli,clos:1-eo(seg01(t,Z.open+.4,.3)),lum:eo(seg01(t,Z.open+.55,.3))});
  /* le décor de la scène : ombre, le tissu bleu au sol en arrière-plan */
  c.fillStyle='rgba(1,8,12,.55)';c.beginPath();c.ellipse(TX,G+6,230,11,0,0,TAU);c.fill();lambeau(c,rt_);
  const avecCaisse=t<Z.rise[0]+.2;const pz={...pose};if(avecCaisse)delete pz.cage;
  const tent=.75*seg01(t,Z.back-.9,.8);
  eclatee(c,pz,{x:med.x,y:med.y,r:med.r,a:avecCaisse?0:1,dessin:avecCaisse?null:corps},rt_,tent);
  if(avecCaisse){mettre(c,PC.cageFond,cq);
    if(dans){c.save();c.translate(cq.x,cq.y);c.rotate(cq.r);c.beginPath();c.rect(-40*cq.sx,-40*cq.sy,80*cq.sx,76*cq.sy);c.clip();c.translate(-cq.x,-cq.y);glow(c,med.x,med.y,52+30*push,'111,240,255',.6+.35*push);sansFond(c,med.x,med.y,med.r*(1+.12*push*Math.max(0,Math.sin(t*14))),t,1,.6,{pli:1});c.restore()}
    else corps();
    mettre(c,PC.cageFace,cq)}
  /* les deux bras agrippés au sol pendant qu'elle se hisse, puis lâchés */
  if(t>=H_[0]-.3&&t<Z.snap+.4){const l=seg01(t,Z.snap,.35),g=eo(seg01(t,H_[0]-.3,.3)),ra=[med.x,med.y+med.r*.6],PG=[cq.x-104,G-4],PD=[cq.x+108,G-4];c.save();c.globalAlpha*=1-l;
    tentacule(c,[ra[0]-12,ra[1]],[cq.x-60,ra[1]-40],[lp(ra[0],PG[0],g),PG[1]-60],[lp(ra[0],PG[0],g),lp(ra[1],PG[1],g)],17,1,true);
    tentacule(c,[ra[0]+12,ra[1]],[cq.x+62,ra[1]-40],[lp(ra[0],PD[0],g),PD[1]-60],[lp(ra[0],PD[0],g),lp(ra[1],PD[1],g)],17,1,true);c.restore()}
  /* les filaments visqueux qui la retiennent à la caisse, et qui cassent */
  if(t>H_[0]+.2&&t<Z.snap+.5){const casse=seg01(t,Z.snap,.45),bas=med.y+med.r*.75,top=cq.y-38;[-26,-11,3,17,29].forEach((dx,i)=>{c.strokeStyle=`rgba(160,248,255,${.85*(1-casse)})`;c.lineWidth=1.2+(i%2)*1.3;c.beginPath();
    if(casse<=0){c.moveTo(cq.x+dx*1.2,top);c.quadraticCurveTo(cq.x+dx*.2+Math.sin(t*9+i)*5,(top+bas)/2,med.x+dx*.5,bas)}
    else{c.moveTo(cq.x+dx*1.2,top);c.quadraticCurveTo(cq.x+dx*2,top-30,cq.x+dx*(1.2+casse*2),top-(60-70*casse)*(1-casse));c.moveTo(med.x+dx*.5,bas);c.quadraticCurveTo(med.x+dx,bas+20,med.x+dx*(1+casse),bas+34*(1-casse))}
    c.stroke()})}
  /* elle ramasse les pièces une à une : un bras va chercher la pièce là où elle est et la porte à sa place */
  for(const p of prises){const q=pose[p.n],reach=eo(seg01(t,p.tp,K_[2])),lache=seg01(t,p.tp+K_[2]+K_[3],.3);if(lache>=1||reach<=0)continue;
    const a=[med.x,med.y+med.r*.25],b=[lp(a[0],q.x,reach),lp(a[1],q.y-4,reach)];c.save();c.globalAlpha*=1-lache;
    tentacule(c,a,[a[0]+(q.x<a[0]?-60:60),a[1]+40],[b[0]+(q.x<a[0]?40:-40),b[1]-60],b,8,.95,false);c.restore();
    if(reach>=1&&p.e2<=0)glow(c,q.x,q.y,30,'170,245,255',.5);
    const arr=t-(p.tp+K_[2]+K_[3]);if(arr>0&&arr<.4)sh=Math.max(sh,3*(1-arr/.4))}
  /* poussière et éclats à chaque pièce qui touche le récif ; éclats quand elle s'ouvre */
  noms.forEach((n,i)=>{const st=F[0]+ordreChute.indexOf(n)*F[1]+F[2],k=(t-st)/.6;if(k>0&&k<1){CFX.poussiere(c,abs(SOL[n]).x,G+3,k,44,40+i);CFX.eclats(c,abs(SOL[n]).x,G-6,k,8,52,'#9ff2ff',70+i)}});
  CFX.eclats(c,base.x,base.y,(t-Z.open)/.9,34,300,'#bdf6ff',70);
  const al=(t-Z.open-.55)/.5;if(al>0&&al<1)CFX.etoile(c,med.x,med.y-med.r*.34,120*(1-al)+12,`rgba(225,254,255,${1-al})`,8,.4);
  if(t>=Z.open)CFX.eclair(c,.3*(1-cl((t-Z.open)/.4)),'150,244,255');
  CFX.air(c,t);
  return sh}
/* A12 mort (mortCombat), portée telle quelle ; le Veilleur est celui du jeu : rend {sh, dx} (dx = son déplacement vers la cloche) */
function mort(c,t,rt_,ride){
  const OFF=2.2,tj=t-OFF,F=CFX;
  const To=tj<.6?2.2+tj*.3:2.38+Math.min(tj-.6,1.2)*.2,O=ORB(To);
  const conv=tj>.5&&tj<2.2;let sh=0;
  ZAPS.forEach((z,i)=>{if(t>=z&&t<z+.2)sh=7+i*1.4});if(t>=2.7&&t<3.7)sh=24*(1-(t-2.7));
  Object.values(CHUTE).forEach(Q=>{const h=OFF+(Q.ft-2.2)+.5;if(t>h&&t<h+.3)sh=Math.max(sh,5*(1-(t-h)/.3))});
  const marche=eio(seg01(tj,6.4,1.6)),dxV=lp(0,CLOCHE[0]-420,marche);
  c.fillStyle='rgba(1,8,12,.6)';c.beginPath();c.ellipse(TX,G+6,230,11,0,0,TAU);c.fill();
  const pose={};LISTE.forEach(([n,,,T],i)=>{
    if(SOUCHE.has(n)){pose[n]=abs({...T,z:-3});return}
    const o=O[n],Q=CHUTE[n];if(!o||!Q){pose[n]=abs({...T,z:-3});return}
    const st=OFF+(Q.ft-2.2),e=seg01(t,st,.5);
    if(ride){if(n!=='tete'){pose[n]=abs({...Q,z:-2});return}   // after the Glas: the pieces are already on the ground; the big bell stands where she rides it, then falls to its place
      const R0={x:Q.x,y:-62,r:0,sx:Q.sx,sy:Q.sy},q=mix(R0,Q,e);q.z=-2;pose[n]=abs(q);return}
    if(e<=0){const v=conv?Math.sin(t*50+i)*2.6:0;pose[n]=abs({...o,x:o.x+v});return}
    const q=mix(o,Q,e);q.y=lp(o.y,Q.y,ei(e));q.z=e>=1?-2:o.z;pose[n]=abs(q)});
  /* le tissu bleu reste au sol en arrière-plan (le jeu : son lambeau) */
  delete pose.cape;lambeau(c,rt_);
  const fe=ei(seg01(tj,3.6,1.6));
  const M0=ride?{x:TX+CHUTE.tete.x,y:G-184,r:58}:{x:TX,y:MED.y,r:MED.r};   // ride: she starts on the big bell, where the Glas leaves her
  const med=tj<5.3?{x:lp(M0.x,TX-40,fe)+(conv?Math.sin(t*50)*5:0),y:lp(M0.y,G-30,fe),r:lp(M0.r,30,fe)+(conv?Math.sin(t*40)*4:0),o:lp(lp(1,.55,seg01(t,2.75,.8)),.15,fe),a:1}:{x:TX-40,y:G-30,r:30,a:1-seg01(tj,5.3,.5),o:.1};
  med.brise=true;eclatee(c,pose,med,t,1-seg01(tj,2,.4));
  if(t>=2.75&&med.a>0){const k=cl((t-2.75)/.25)*(1-seg01(t,6.6,.9))*med.a,r=med.r;c.save();c.globalAlpha=k;c.translate(med.x,med.y);c.lineJoin='miter';
    [[[-4,-96],[8,-62],[-10,-34],[6,-6],[-6,24]],[[-92,-34],[-60,-28],[-44,-4],[-14,-12],[6,-6]],[[86,-52],[58,-30],[62,-4],[28,6],[6,-6]],[[-6,24],[22,46],[12,64]]].forEach(p=>{[[7,'rgba(255,214,110,.4)'],[3.2,GOR],[1.2,CRM]].forEach(([w,col])=>{c.strokeStyle=col;c.lineWidth=w*Math.max(.35,r/80);c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x*r/80,y*r/80):c.moveTo(x*r/80,y*r/80));c.stroke()})});
    c.restore()}
  if(pose.tete)F.fele(c,pose.tete,eio(seg01(t,5.3,2.5)));
  Object.entries(CHUTE).forEach(([n,Q],i)=>{if(ride&&n!=='tete')return;const h=OFF+(Q.ft-2.2)+.5,k=(t-h)/.6;if(k>0&&k<1){F.poussiere(c,TX+Q.x,G+3,k,44,40+i);F.eclats(c,TX+Q.x,G-6,k,8,52,'#9ff2ff',70+i)}});
  if(ride){const u=seg01(tj,5.3,1.4);if(u>0&&u<1){for(let i=0;i<12;i++){const k=seg01(u,i*.04,.6);if(k<=0||k>=1)continue;const x=lp(TX-40,LAMP.x,eio(k)),y=lp(G-30,LAMP.y,k)-Math.sin(Math.PI*k)*(80+i*6);gl(c,x,y,22,'255,214,120',1-k*.3)}gl(c,LAMP.x,LAMP.y,60+90*u,'255,226,150',.8*u)}}   // the stolen light comes back to the Watcher's lantern
  const ox=LAMP.x,oy=LAMP.y;   // la lanterne du Veilleur du jeu
  if(t<2.8){const a=cl(t*3);F.etoile(c,ox,oy,18+8*Math.sin(t*30),`rgba(255,233,160,${.85*a})`,8,t*3);for(let k=0;k<3;k++){const an=(k*2.1+Math.floor(t*14)*1.7);F.foudre(c,ox,oy,ox+Math.cos(an)*46,oy+Math.sin(an)*46,2,a,Math.floor(t*14)+k)}}
  ZAPS.forEach((z,i)=>{const d=t-z;if(d<0||d>.2)return;const a=1-d/.2,w=3+i*.7;
    if(i%2===0)F.foudre(c,med.x+((i*97)%220-110),-10,med.x,med.y-20,w,a,i*13);else F.foudre(c,ox,oy,med.x-70+i*14,med.y+30-i*8,w,a,i*17);
    F.etoile(c,med.x,med.y-10,30+i*6,`rgba(255,251,234,${a})`,9,i);F.eclats(c,med.x,med.y,d/.2*.8+.05,12,90,GOR,90+i)});
  if(t>1.95&&t<2.7){const g=(t-1.95)/.75;for(let k=0;k<6;k++){const a=k/6*TAU+t*3,r=220*(1-g)+36;F.foudre(c,med.x+Math.cos(a)*r,med.y+Math.sin(a)*r*.6,med.x,med.y,1.5+g*2.6,.5+g*.5,Math.floor(t*18)+k)}}
  const q=t-2.7;if(q>=0&&q<.7){const a=1-q/.7;
    NV.pilier(c,med.x,med.y,a,q);
    F.foudre(c,ox,oy,med.x,med.y,10*a+3,a,77);F.etoile(c,med.x,med.y,110+q*180,`rgba(255,251,234,${a})`,14,.2);F.eclats(c,med.x,med.y,q/.7,40,330,CRM,120)}
  F.remanence(c,TX-40,G-34,tj-5.3);
  const st=seg01(t,7.2,1);if(st>0){const r=F.rnd(14);for(let i=0;i<16;i++){const a=cl((t-7.2-i*.05)/.4);if(a<=0)continue;const x=300+r()*640,y=18+r()*150;F.glow(c,x,y,9,'250,255,255',a*.9);F.etoile(c,x,y,3.4,`rgba(255,255,255,${a})`,4,0)}}
  if(t>9){const p=cl((t-9)/.5);F.glow(c,CLOCHE[0],CLOCHE[1],46,'190,255,240',.22*p)}
  if(t>=2.7)F.eclair(c,.55*(1-cl((t-2.7)/.5)),'255,248,220');ZAPS.forEach(z=>{if(t>=z&&t<z+.12)F.eclair(c,.16*(1-(t-z)/.12),'255,236,170')});
  F.air(c,t);
  return{sh,dx:dxV}}
const ZAPS=[.5,.72,.94,1.16,1.38,1.6,1.8];
/* A12 plan final : la souche du Phare et les pièces au sol à contre-jour sur la lune, la cloche fêlée ; caméra (serré sur la fêlure, lent recul) : celle du jeu (outCam).
   Silhouette et liseré calculés une seule fois (mobile), l'assombrissement varie seul. */
let PF=null;
function planFinal(c,t,rt_){const k=eio(seg01(t,.6,5.6));
  if(!PF){const mk=()=>{const e=nouvCalque();e.width=1600;e.height=900;return e},S0=mk(),x=S0.getContext('2d');x.setTransform(K,0,0,K,0,0);
    const pose={};LISTE.forEach(([n,,,T])=>{if(SOUCHE.has(n))pose[n]=abs(T);else if(CHUTE[n]&&n!=='cape')pose[n]=abs(CHUTE[n])});
    [...LISTE.filter(l=>l[0]!=='tete'),P_.tete].forEach(([n])=>{if(!pose[n])return;if(n==='cage'){mettre(x,PC.cageFond,pose[n]);mettre(x,PC.cageFace,pose[n])}else mettre(x,PC[P_[n][1]],pose[n])});
    brisure(x,1);CFX.fele(x,pose.tete,1);
    const D0=mk(),y=D0.getContext('2d');y.drawImage(S0,0,0);y.globalCompositeOperation='source-atop';y.fillStyle='rgb(1,12,18)';y.fillRect(0,0,1600,900);
    PF={S0,D0,RIM:lisere(S0,-1.6,1.4,'#d6fff0')}}
  c.fillStyle='rgba(1,8,12,.7)';c.beginPath();c.ellipse(TX,G+6,250,12,0,0,TAU);c.fill();lambeau(c,rt_);
  c.drawImage(PF.S0,0,0,W,H);c.save();c.globalAlpha=lp(.38,.8,k);c.drawImage(PF.D0,0,0,W,H);c.restore();c.drawImage(PF.RIM,0,0,W,H);
  CFX.air(c,t)}
const pts=(imp,lamp)=>{IMP.x=imp.x;IMP.y=imp.y;LAMP.x=lamp.x;LAMP.y=lamp.y};
return{piece1:(c,n,q)=>{if(n==='cage'){mettre(c,PC.cageFond,q);mettre(c,PC.cageFace,q)}else mettre(c,PC[P_[n][1]],q)},naissance,mort,planFinal,CHUTE,CLOCHE,bronze,planche,gueule,gouffre,crache,rondePos,ronde,roue,ln,dot,glow,TX,G,MED,IMP,HXM,pts,ST,warp,scene,orbAbs,anneau,luneFx,piege,piegeFx,lampe,spotsPose,balaiS,signature,eclatMed,eclatPose,eclatFx,recompPose,recompFragment,tempetePose,tempeteFx,tempeteFile,plongeon,plongeonFx,plongeonImpact,glasMed,glasPose,glasFx,riposte,faisceau,gl,sparks,ring,bouche,key,geste,gestes,S01,eio,eo,ei,lp,cl,bolt};

};
/* mémoire (LB.mem) : les pièces de la Sans-Fond ne servent qu'à la phase III (et au menu ouvert pendant elle) ; libérées ailleurs, reconstruites au prochain DA4(). */
const get=()=>{LB.mem.use('sansfond');return L||(L=bati())};
LIS2.fr.push(()=>{L=null;TR.free()});LB.mem.set('sansfond',{uses:['p3','menu'],free:()=>{L=null;TR.free()}});
return get})();
