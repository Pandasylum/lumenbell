/* ===== C2, le Phare garde UNE matière (Kevin, 25 déc., 14 h 04 : « quand le phare est reconstruit, la texture n'est pas la même ») =====
   Le jeu a deux dessins du même Phare : en combat (NV.tour) les étages portent côtes, clous et fenêtres, la cloche ses runes et son battant, la lanterne ses rouages et ses griffes ;
   dans les cinématiques (NV.mettre) les mêmes pièces sont posées nues. Ici, toute pièce posée une à une porte ce que le combat dessine dessus, éteint : l'allumage n'ajoute que la lumière. */
/* même ordre qu'en combat : chaque anneau passe devant l'étage du dessous et derrière celui du dessus */
RPR.ordreP=(()=>{const O=['ancre','piedL','harpon','piedR','t0','rL0','rL1','t1','rL2','rR0','t2','rR1','rR2','brasLH','brasLB','brasRH','poing','cage','tete','veilleuse','yL','yR','epL','epR'],i=n=>{const k=O.indexOf(n);return k<0?-1:k};return L=>[...L].sort((a,b)=>i(a[0])-i(b[0]))})();
/* un anneau se reconnaît à sa largeur : ses clous tournent avec l'étage qu'il serre */
const AN_=[[2.15,'t1'],[2,'t0'],[1.8,'t2'],[1.68,'t1'],[1.5,'t0'],[1.38,'t2']];
RPR.matP=(K,NV,c,p,q)=>{const n=p.nom;if(p!==NV.PC[n])return;const t=NV.tT||0,th=NV.thT||0,local=f=>{c.save();c.translate(q.x,q.y);c.rotate(q.r||0);f();c.restore()};
 if(n==='t0'||n==='t1'||n==='t2'){K.vifEtage(c,q,n,t,RPR.lumP?RPR.lumP(n):0);
  /* la galerie et la potence de la petite lanterne sont rivées sur l'étage du haut : elles voyagent avec lui */
  if(n==='t2')local(()=>{c.scale(q.sx/.68,q.sy/.68);c.translate(-K.TX,186-K.G);K.plateau(c,0,th);K.crochet(c,0,{},t,0)});}
 else if(n==='anneau'){const s=Math.abs(q.sx),k=AN_.reduce((a,b)=>Math.abs(b[0]-s)<Math.abs(a[0]-s)?b:a)[1];local(()=>{c.scale(q.sx*.5,q.sy*1.25);K.rivets(c,0,60,-.12,14,K.ROT[k](t)*1.5+1,2.7)})}
 else if(n==='tete')K.vifTete(c,q,th,t,0);
 else if(n==='cageFond')local(()=>{c.scale(q.sx,q.sy);NV.colonnes(c,th,false)});
 else if(n==='cageFace'&&!RPR.grifP)local(()=>{c.translate(-q.x,-q.y);K.griffes(c,q,null,th)})};
/* le col du fût part avec l'étage qu'il coiffe : aucun jour entre deux étages */
RPR.fut=(K,c,n,q)=>{const F={t0:[8,.96,-104,-54],t1:[99,.82,-182,-140],t2:[186,.68,-266,-216]}[n];if(!F)return;c.save();c.translate(q.x,q.y);c.rotate(q.r||0);c.scale(q.sx/F[1],q.sy/F[1]);c.translate(-K.TX,F[0]-K.G);c.beginPath();c.rect(K.TX-70,K.G+F[2],140,F[3]-F[2]);c.clip();K.fut(c);c.restore()};
/* la bouche d'un étage est derrière l'anneau qu'elle coiffe, sa jupe devant : trois temps, comme en combat */
/* emboîtés, jamais posés l'un devant l'autre (Kevin, 29 déc. 2026) : l'anneau du bas pèse sur l'épaule (ombre de contact), celui du haut disparaît dans l'ombre de la cloche qui le coiffe */
RPR.assis=(c,q)=>{if(!q)return;const w=29.5*Math.abs(q.sx);c.save();c.translate(q.x,q.y);c.rotate(q.r||0);c.fillStyle='rgba(16,6,18,.34)';for(const[k,y,h]of[[.95,9.5,8.2],[.88,9,6.8]]){c.beginPath();c.ellipse(0,y*q.sy*1.25-3,w*k,h,0,0,Math.PI*2);c.fill()}c.restore()};
/* l'ombre emplit toute la bouche de la cloche en suivant son ellipse, plus dense contre l'anneau, puis descend sur lui ; le bord du fond reste clair et passe derrière */
RPR.coiffe=(c,q,R,e,w)=>{if(!q||!w)return;c.save();c.translate(q.x,q.y);c.rotate(q.r||0);const X=R*Math.abs(q.sx),Y=R*e*q.sy,h=Y+13;
  c.save();c.beginPath();c.ellipse(0,0,X*.97,Y*.9,0,0,Math.PI*2);c.clip();c.scale(1,Y/X);const o=c.createRadialGradient(0,-X*.25,w*.7,0,-X*.25,X*1.12);o.addColorStop(0,'rgba(10,6,16,.88)');o.addColorStop(.45,'rgba(10,6,16,.62)');o.addColorStop(1,'rgba(10,6,16,.3)');c.fillStyle=o;c.fillRect(-X,-X,X*2,X*2);c.restore();
  const g=c.createLinearGradient(0,-h*.5,0,h);g.addColorStop(0,'rgba(10,6,16,.95)');g.addColorStop(.45,'rgba(12,6,17,.72)');g.addColorStop(1,'rgba(16,6,18,0)');c.beginPath();c.rect(-w,-h*1.4,w*2,h*2.4);c.clip();c.beginPath();c.ellipse(0,0,w*1.5,h,0,0,Math.PI*2);c.fillStyle=g;c.fill();c.restore()};
const COIF={t1:['rL1',119,.10],t2:['rR0',118,.15]};RPR.coiffeP=(c,P,n)=>{const z=COIF[n],a=z&&P[z[0]],b=P[n];if(a&&b&&Math.abs(a.x-b.x)<14&&Math.abs(a.y-b.y)<30)RPR.coiffe(c,b,z[1],z[2],29.8*Math.abs(a.sx))};
/* la semelle : la tour porte sur une bride de fonte boulonnée au ponton, elle ne s'arrête pas en l'air */
RPR.semelle=(c,q)=>{if(!q)return;c.save();c.translate(q.x,q.y);c.rotate(q.r||0);c.scale(q.sx/.96,q.sy/.96);const f=(R,y0,h,col)=>{c.beginPath();c.moveTo(-R,y0-9);c.lineTo(-R,y0);c.quadraticCurveTo(-R*.62,y0+h,0,y0+h);c.quadraticCurveTo(R*.62,y0+h,R,y0);c.lineTo(R,y0-9);c.closePath();c.fillStyle=col;c.fill()},g=c.createLinearGradient(-125,0,125,0);[[0,'#5a2b25'],[.28,'#8e4a37'],[.6,'#5a2b28'],[1,'#26111b']].forEach(([u,k])=>g.addColorStop(u,k));f(126,4,9,'#150a12');f(125,2.6,8.4,g);f(122,-1,7,'#1b0c14');const R=ANCIEN.o;for(let i=-4;i<=4;i++){const u=i/4.6;R.rivet(c,u*122,1.9+7.6*(1-u*u)*.93,2.1,R.BR)}c.restore()};
/* un haut de bras séparé de son avant-bras montre ses os rompus ; remonté sur la tour, il est entier */
RPR.brasP=(n,pose,P_)=>{const m=n==='brasLH'?'brasLB':n==='brasRH'?'poing':0;if(!m)return P_[n][1];const a=pose[n],b=pose[m],A=P_[n][3],B=P_[m][3];return a&&b&&Math.hypot(a.x-b.x-A.x+B.x,a.y-b.y-A.y+B.y)<16&&Math.abs((a.r||0)-(A.r||0))<.3?P_[n][1]:n+'c'};
RPR.souche=(NV,c,P,L,mettre,PC,P_)=>{for(const[n]of RPR.ordreP(L.map(n=>[n]))){const q=P[n];if(q&&!RPR.pose(NV,c,P,n,q,mettre))mettre(c,PC[P_[n][1]],q)}};
RPR.pose=(NV,c,P,n,q,mettre)=>{NV.futP(c,n,q);const f=n==='rL0'?'t1':n==='rL2'?'t2':0;if(f&&P[f])mettre(c,{nom:f+'d'},P[f]);if(f)RPR.assis(c,q);if(n==='t1'||n==='t2'||n==='t0'&&q.y>NV.G-30){/* posé, l'étage du bas ne montre pas sa bouche */if(n==='t0')RPR.semelle(c,q);RPR.coiffeP(c,P,n);mettre(c,{nom:n+'f'},q);NV.vifP(c,NV.PC[n],q);return true}return false};
/* les rouages de la lanterne passent devant la bête et derrière les barreaux */
RPR.rouesP=(K,NV,c,p,q)=>{if(p!==NV.PC.cageFace)return;const z=NV.piece('roue'),t=NV.tT||0;c.save();c.translate(q.x,q.y);c.rotate(q.r||0);c.scale(q.sx,q.sy);c.beginPath();c.rect(-41,-38,82,76);c.clip();for(const[x,y,k,d]of[[-27,22,.86,1],[26,25,.78,-1.1]]){c.save();c.translate(x,y);c.rotate(K.ROT.t1(t)*d*1.4+x);c.scale(k,k);c.drawImage(z.img,z.ox,z.oy,z.w,z.h);c.restore()}c.restore()};
/* le bras de lampe : même console qu'en combat, de la galerie au col de la lampe (repère de la pièce posée en ±64, -286, penchée de .12) */
RPR.consP=(NV,c,d)=>{const co=Math.cos(.12),si=Math.sin(.12),P=(x,y)=>{x-=64;y+=286;return[d*(x*co+y*si)/1.1,(-x*si+y*co)/1.1]};NV.console_(c,...P(42,-274),...P(97.4,-295.9),0)};
/* l'allumage : de la lanterne vers le pied, étage par étage (RPR.tAl : secondes depuis l'allumage ; vide en combat) */
RPR.allum=n=>{const t=RPR.tAl;if(t==null)return 1;const z=LB.grands,d={cage:0,t2:.12,lampe:.3,t1:.36,t0:.6}[n];return z.sm(z.w(t,d,d+.3))};
/* une pièce qui passe devant la tour y pose son ombre, prise dans la silhouette des trois étages */
let OMB=null;const PROF=[[116,-4],[54,-72],[58,-97],[98,-99],[45,-152],[48,-184],[80,-186],[36,-252]];
RPR.ombrePiece=(NV,c,n,q)=>{const b=NV.piece(n);if(!b||Math.abs(q.x-NV.TX)>260)return;OMB=OMB||NV.reserve(new Map());let e=OMB.get(n);if(!e){e=NV.toile(b.w*.7,b.h*.7);OMB.set(n,e);const x=e.getContext('2d');x.drawImage(b.img,0,0,e.width,e.height);x.globalCompositeOperation='source-in';x.fillStyle='#0d0612';x.fillRect(0,0,e.width,e.height)}
 c.save();c.beginPath();PROF.forEach(([x,y],i)=>i?c.lineTo(NV.TX+x,NV.G+y):c.moveTo(NV.TX+x,NV.G+y));[...PROF].reverse().forEach(([x,y])=>c.lineTo(NV.TX-x,NV.G+y));c.clip();
 for(const[d,a]of[[9,.24],[6,.3]]){c.save();c.globalAlpha*=a;c.translate(q.x+d*.9,q.y+d);c.rotate(q.r||0);c.scale(q.sx,q.sy);c.drawImage(e,b.ox,b.oy,b.w,b.h);c.restore()}c.restore()};
