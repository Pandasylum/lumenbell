/* Phase III : outils de dessin communs aux deux formes (42-p3-da.js et 45-p3-form2-da.js), repris des maquettes « c2-combats ».
   nouvCalque : le créateur de calques de la phase qui appelle (chacune libère les siens). Un appel = un jeu à soi : IMP et LAMP changent en combat. */
const P3_OUTILS=nouvCalque=>{
/* >>> en-tête de la maquette (M3) */
const W=960,H=540,G=424,TX=686,TAU=Math.PI*2;
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const S=d=>new Path2D(d);
function lg(c,x0,y0,x1,y1,st){const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(s=>g.addColorStop(...s));return g}
function glow(c,x,y,r,rgb,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(.35,`rgba(${rgb},${a*.4})`);g.addColorStop(1,`rgba(${rgb},0)`);c.save();c.globalCompositeOperation='screen';c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
/* >>> outils de pièce (M3) */
const K=5/3;
const P=d=>new Path2D(d);
/* un seul liseré de lumière : le bord de la silhouette tourné vers la source */
function lisere(src,dx,dy,col){const e=nouvCalque();e.width=src.width;e.height=src.height;const x=e.getContext('2d');x.drawImage(src,0,0);x.globalCompositeOperation='destination-out';x.drawImage(src,dx*K,dy*K);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,e.width,e.height);return e}
/* pièce : aplat, ombre portée sur ce qui est dessous seulement, quelques plans nets */
function pc(c,d,fill,plans=[],ao=8){const p=P(d);c.save();c.globalCompositeOperation='source-atop';c.shadowColor='rgba(5,0,14,.9)';c.shadowBlur=ao*K;c.shadowOffsetY=2.5*K;c.fillStyle='rgba(8,0,18,.75)';c.fill(p);c.restore();
 c.fillStyle=fill;c.fill(p);c.save();c.clip(p);plans.forEach(([d2,col,f])=>{c.save();if(f)c.filter=`blur(${f*K}px)`;c.fillStyle=col;c.fill(P(d2));c.restore()});c.restore();return p}
function tr(c,d,col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(P(d))}
function touches(c,box,n,col,seed,ang,len,w){const r=rnd(seed);c.save();c.globalCompositeOperation='source-atop';c.lineCap='round';c.strokeStyle=col;for(let i=0;i<n;i++){const x=box[0]+r()*box[2],y=box[1]+r()*box[3],l=len*(.4+r()),a=ang+(r()-.5)*.5;c.globalAlpha=.2+r()*.8;c.lineWidth=w*(.35+r());c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*l*.5+(r()-.5)*4,y+Math.sin(a)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}c.restore()}
/* >>> la tour (M3) : temps, calques de pièce, liste, tentacule */
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), lp=(a,b,k)=>a+(b-a)*k;
const eio=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2, eo=k=>1-(1-k)*(1-k), ei=k=>k*k;
const seg01=(t,a,d)=>cl((t-a)/d);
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
const SOUCHE=new Set(['t0','t1','t2','poing','harpon','piedL','piedR','rL0','rL1','rL2','rR0']);  // restent au récif quand la tour éclate
/* ---------- la Sans-Fond : une cloche vivante, un gouffre au milieu, la lumière volée au fond (fixe : elle ne pulse pas) ---------- */
/* la Sans-Fond et ses tentacules : dessin commun aux deux formes (41-sans-fond.js) */
function tentacule(c,p0,p1,p2,p3,w,a,crocs){SF.tent(c,[p0,p1,p2,p3],w,a,crocs?1:0,.12,false)}
function sansFond(c,x,y,r,t,a=1,ouvert=1,Q={}){SF.corps(c,x,y,r,t,a,ouvert,Q)}
const abs=q=>({...q,x:TX+q.x,y:G+q.y});
const P_={};LISTE.forEach(l=>P_[l[0]]=l);
const S01=(t,a,d)=>cl((t-a)/d);
const IMP={x:316,y:G-88},LAMP={x:327,y:G-166};
const OR='255,246,204';
function gl(c,x,y,r,rgb,a){if(r<=0||a<=0)return;NV.lueur(c,x,y,r,rgb==='255,246,204'?'255,226,140':rgb,a)}
function ln(c,p,col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()}
function ring(c,x,y,rx,ry,col,w){if(rx<=0||ry<=0)return;NV.onde(c,x,y,rx,ry,col,w)}
function dot(c,x,y,r,col){if(r<=0)return;c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
function sparks(c,x,y,k,n,d,col,seed=1){if(k<=0||k>=1)return;NV.gerbe(c,x,y,k,n,d,col==='#fff3c4'?'#ffe49a':col,seed)}
const bez=(a,m,b,k)=>[(1-k)*(1-k)*a[0]+2*(1-k)*k*m[0]+k*k*b[0],(1-k)*(1-k)*a[1]+2*(1-k)*k*m[1]+k*k*b[1]];
/* faisceau qui balaie : cône fin d'abord (télégraphe), puis plein */
function faisceau(c,src,tx,full,al){if(al<=0)return;NV.faisceau(c,src,tx,full,al)}
function impactBoss(c,t,t0,p,col='#fff3c4'){const u=(t-t0)/.55;return NV.impact(c,u,p)}
const key=(t,K_)=>{if(t<=K_[0][0])return K_[0][1];for(let i=1;i<K_.length;i++)if(t<K_[i][0]){const[a,v]=K_[i-1],[b,w]=K_[i];return lp(v,w,eio((t-a)/(b-a)))}return K_[K_.length-1][1]};
/* pose d'un geste : anticipation (recul), frappe, dépassement, retour */
const geste=(t,h,amp,antic=.55)=>key(t,[[h-antic-.35,0],[h-.18,-amp*.45],[h,amp],[h+.12,amp*1.12],[h+.55,0]]);
const rot=(r,x,y)=>[x*Math.cos(r)-y*Math.sin(r),x*Math.sin(r)+y*Math.cos(r)];
const aimR=(x,y,bx,by=G)=>Math.atan2(-(bx-x),by-y);
const OC=a=>`rgba(${OR},${cl(a)})`;
const bouche=q=>{const[dx,dy]=rot(q.r,0,27*q.sy);return[q.x+dx,q.y+dy]};
function oeil(c,q,al){const[x,y]=bouche(q);NV.allume(q.nom||(q.r>0?'epL':'epR'),al);return NV.oeil(c,x,y,al)}
const POSE0=()=>{const p={};LISTE.forEach(([n,,,T])=>p[n]=abs({...T}));return p};
const courbe=(a,m,b,n=14)=>Array.from({length:n+1},(_,i)=>bez(a,m,b,i/n));
const zig=(c,a,b,k,seed,w=1)=>{if(k>0)NV.foudre(c,a,b,{or:1,k,seed:Math.abs(Math.floor(seed))%97,w:5*w,br:2})};
/* la grande foudre des contres de rage et de l'ultime : le ciel se charge, puis trois frappes d'or et de blanc tombent sur le point d'impact,
   éclair plein écran, fourches, onde sur le sol, gerbe (ult = l'assaut final, plus grand) */
function foudreRage(c,tm,hitM,p,ult){const u=tm-hitM,k=ult?1.4:1;
  if(u<0){const a=S01(tm,hitM-.55,.55);if(a<=0)return;gl(c,p[0],p[1]-140,300*k,'255,246,204',.4*a);
    for(let i=0;i<6;i++){const sx=p[0]+(i-2.5)*84+Math.sin(tm*37+i*2)*22;zig(c,[sx,-30],[p[0]+(i-2.5)*16,p[1]-30],a*.7,Math.floor(tm*28)+i*7,.45*k)}return}
  if(u>1.2)return;
  const fl=(1-S01(u,0,.2))*(LB.motion.reduced()?.35:1);if(fl>0){c.fillStyle=`rgba(255,250,232,${.9*fl*(ult?1:.8)})`;c.fillRect(-30,-30,W+60,H+60)}
  for(let j=0;j<4;j++){const t0=j*.1;if(u<t0||u>=t0+.3)continue;const a=1-S01(u,t0,.3),sd=j*13+1,top=[p[0]+(j-1.5)*52,-30];
    zig(c,top,p,1,sd,(2.6*a+.4)*k);
    for(let b=0;b<5;b++){const f=.15+b*.15,q=[lp(top[0],p[0],f)+Math.sin(sd+b)*12,lp(top[1],p[1],f)];zig(c,q,[q[0]+(b%2?1:-1)*(120+b*34),q[1]+100+b*26],a,sd*3+b,.7*k)}}
  const a2=1-S01(u,.1,1.0);if(a2>0){[-1,1].forEach(d=>{zig(c,[p[0]+d*60,p[1]+8],[p[0]+d*(240+260*u)*k,G+4],a2,Math.floor(u*20)+d,.9);zig(c,[p[0],p[1]],[TX-80+d*120,G-60],a2,5+d,.6)})}
  for(let i=0;i<4;i++){const v=S01(u,i*.07,.6);if(v>0&&v<1)ring(c,p[0],G+4,60+700*k*eo(v),8+60*k*eo(v),OC(1-v),(14-i*3)*(1-v)+1)}
  gl(c,p[0],p[1],340*k*(1-.5*S01(u,0,1.2)),OR,.9*(1-S01(u,.2,1)));sparks(c,p[0],p[1],u/.9,70,380*k,'#fff3c4',29)}
return{W,H,G,TX,TAU,rnd,S,lg,glow,K,P,lisere,pc,tr,cl,lp,eio,eo,ei,seg01,piece,mettre,PC,A,LISTE,mix,SOUCHE,tentacule,sansFond,abs,P_,S01,IMP,LAMP,OR,gl,ln,ring,dot,sparks,bez,faisceau,impactBoss,key,geste,rot,aimR,OC,bouche,oeil,POSE0,courbe,foudreRage}};
