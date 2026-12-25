/* ===== C2, le Phare garde UNE matière (Kevin, 25 déc., 14 h 04 : « quand le phare est reconstruit, la texture n'est pas la même ») =====
   Le jeu a deux dessins du même Phare : en combat (NV.tour) les étages portent côtes, clous et fenêtres, la cloche ses runes et son battant, la lanterne ses rouages et ses griffes ;
   dans les cinématiques (NV.mettre) les mêmes pièces sont posées nues. Ici, toute pièce posée une à une porte ce que le combat dessine dessus, éteint : l'allumage n'ajoute que la lumière. */
/* même ordre qu'en combat : chaque anneau passe devant l'étage du dessous et derrière celui du dessus */
D2.ordreP=(()=>{const O=['ancre','piedL','harpon','piedR','t0','rL0','rL1','t1','rL2','rR0','t2','rR1','rR2','brasLH','brasLB','brasRH','poing','cage','tete','veilleuse','yL','yR','epL','epR'],i=n=>{const k=O.indexOf(n);return k<0?-1:k};return L=>[...L].sort((a,b)=>i(a[0])-i(b[0]))})();
/* un anneau se reconnaît à sa largeur : ses clous tournent avec l'étage qu'il serre */
const AN_=[[2.15,'t1'],[2,'t0'],[1.8,'t2'],[1.68,'t1'],[1.5,'t0'],[1.38,'t2']];
D2.matP=(K,NV,c,p,q)=>{const n=p.nom;if(!D2.on||p!==NV.PC[n])return;const t=NV.tT||0,th=NV.thT||0,local=f=>{c.save();c.translate(q.x,q.y);c.rotate(q.r||0);f();c.restore()};
 if(n==='t0'||n==='t1'||n==='t2'){K.vifEtage(c,q,n,t,D2.lumP?D2.lumP(n):0);
  /* la galerie et la potence de la petite lanterne sont rivées sur l'étage du haut : elles voyagent avec lui */
  if(n==='t2')local(()=>{c.scale(q.sx/.68,q.sy/.68);c.translate(-K.TX,186-K.G);K.plateau(c,0,th);K.crochet(c,0,{},t,0);K.clouP(c,'mi')});
  if(n==='t0')local(()=>{c.scale(q.sx/.96,q.sy/.96);c.translate(-K.TX,8-K.G);K.clouP(c,'bas')})}
 else if(n==='anneau'){const s=Math.abs(q.sx),k=AN_.reduce((a,b)=>Math.abs(b[0]-s)<Math.abs(a[0]-s)?b:a)[1];local(()=>{c.scale(q.sx*.5,q.sy*1.25);K.rivets(c,0,60,-.12,14,K.ROT[k](t)*1.5+1,2.7)})}
 else if(n==='tete')K.vifTete(c,q,th,t,0);
 else if(n==='cageFond')local(()=>{c.scale(q.sx,q.sy);NV.colonnes(c,th,false)});
 else if(n==='cageFace'&&!D2.grifP)local(()=>{c.translate(-q.x,-q.y);K.griffes(c,q,null,th)})};
/* le col du fût part avec l'étage qu'il coiffe : aucun jour entre deux étages */
D2.fut=(K,c,n,q)=>{const F={t0:[8,.96,-104,-54],t1:[99,.82,-182,-140],t2:[186,.68,-266,-216]}[n];if(!F)return;c.save();c.translate(q.x,q.y);c.rotate(q.r||0);c.scale(q.sx/F[1],q.sy/F[1]);c.translate(-K.TX,F[0]-K.G);c.beginPath();c.rect(K.TX-70,K.G+F[2],140,F[3]-F[2]);c.clip();K.fut(c);c.restore()};
/* la bouche d'un étage est derrière l'anneau qu'elle coiffe, sa jupe devant : trois temps, comme en combat */
D2.pose=(NV,c,P,n,q,mettre)=>{NV.futP(c,n,q);const f=n==='rL0'?'t1':n==='rL2'?'t2':0;if(f&&P[f])mettre(c,{nom:f+'d'},P[f]);if(n==='t1'||n==='t2'){mettre(c,{nom:n+'f'},q);NV.vifP(c,NV.PC[n],q);return true}return false};
/* griffe sans cloche : cassée court, bout de fonte à vif */
D2.casse=(A,B,C,i,s)=>{const k=[.5,.85,.62,1,.55,.75][i],x=A[0]+(B[0]-A[0])*k+(4+3*(i%2))*s,y=A[1]+(B[1]-A[1])*k;return[[x,y],[x+(5+3*(i%3))*s,y+(i%2?1.5:-3)]]};
/* les rouages de la lanterne passent devant la bête et derrière les barreaux */
D2.rouesP=(K,NV,c,p,q)=>{if(!D2.on||p!==NV.PC.cageFace)return;const z=NV.piece('roue'),t=NV.tT||0;c.save();c.translate(q.x,q.y);c.rotate(q.r||0);c.scale(q.sx,q.sy);c.beginPath();c.rect(-41,-38,82,76);c.clip();for(const[x,y,k,d]of[[-27,22,.86,1],[26,25,.78,-1.1]]){c.save();c.translate(x,y);c.rotate(K.ROT.t1(t)*d*1.4+x);c.scale(k,k);c.drawImage(z.img,z.ox,z.oy,z.w,z.h);c.restore()}c.restore()};
/* le bras de lampe : même console qu'en combat, de la galerie au col de la lampe (repère de la pièce posée en ±64, -286, penchée de .12) */
D2.consP=(NV,c,d)=>{const co=Math.cos(.12),si=Math.sin(.12),P=(x,y)=>{x-=64;y+=286;return[d*(x*co+y*si)/1.1,(-x*si+y*co)/1.1]};NV.console_(c,...P(42,-274),...P(97.4,-295.9),0)};
/* l'allumage : de la lanterne vers le pied, étage par étage (D2.tAl : secondes depuis l'allumage ; vide en combat) */
D2.allum=n=>{const t=D2.tAl;if(t==null)return 1;const z=LB.grands,d={cage:0,t2:.12,lampe:.3,t1:.36,t0:.6}[n];return z.sm(z.w(t,d,d+.3))};
