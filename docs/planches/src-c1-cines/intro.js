/* ===== intro du Chapitre I, animations refaites : mêmes cinq plans, mêmes textes, mêmes durées, mêmes instants (la bande-son est un seul fichier).
   Glissé dans DA (80-cine-intro.js), dont il reprend décors, calques et cadrages. Corps : COLOSSE.vif et piste (27-fins-kit.js). Repère du Colosse : pieds au repos, dalles à 0. ===== */
const NEUF=(()=>{const PI=Math.PI,sin=Math.sin,cos=Math.cos,X=LB.fx,choc=(t,a,d)=>t>=a&&t<a+d?1-(t-a)/d:0,EC=['#ffe58a','#ff9a35','#d4501f','#6a3050'];
 const secoue=(c,t,s)=>{if(!reduce&&s>0)c.translate(sin(t*83)*s*.6,cos(t*71)*s)};
 /* grains de poussière et gravats qui sautent quand le sol tremble ; L : [instant, force] */
 function sautille(c,L,t,x0,x1,y,n,sd){const r=rnd(sd);for(let i=0;i<n;i++){const x=x0+r()*(x1-x0),dy=r()*26,q=1.3+r()*2.4,o=.5+r(),a0=r()*3,k=r()>.5;let h=0,a=a0;for(const [t0,f] of L){const u=t-t0-.05*r();if(u<0||u>.6)continue;const v=(66*u*o-300*u*u)*f;if(v>h)h=v;a+=u*9*o}
   c.save();c.translate(x,y+dy-h);c.rotate(a);poly(c,[[-q,q*.6],[-q*.6,-q*.7],[q*.5,-q*.8],[q,q*.5]],k?'#3a2440':'#6a4660');c.restore()}}
 /* ---- 1 : la montagne tressaille, son flanc s'ouvre, elle crache ---- */
 const M1={fend:1.5,gerbe:2.5,vol:1.7};
 const FL1=[[536,246],[548,278],[540,304],[566,334],[574,366],[600,396],[612,440]],BR1=[[566,334],[590,344],[604,364],[634,384]];
 function mont(c,p,t,lt){const z=1.02+.14*ez(p),fy=300-28*p,s=choc(lt,M1.fend,.7)*7+choc(lt,M1.gerbe,.6)*4;c.save();secoue(c,t,s);iMont(c,p,t);
  CK.plan(c,z,480,fy,1,c=>{const o=ez((lt-M1.fend)/1.6),r=rnd(12);
   /* la fente court vers le bas, la lave y suit ; les blocs qu'elle détache roulent */
   if(o>0){c.save();c.lineCap='round';c.lineJoin='round';for(const [Q,l] of [[FL1,205],[BR1,62]]){const q=Q===FL1?o:ez((lt-M1.fend-.8)/1);if(q<=0)continue;const P=lisse(Q);c.setLineDash([l*q,900]);for(const [w,col] of [[13,'#1c0f28'],[8,'#b8371c'],[5,'#f0692a'],[2,'#ffd27a']]){c.lineWidth=w*(Q===FL1?1:.6)*(.55+.45*q);c.strokeStyle=col;c.stroke(P)}}c.restore();
    if(!reduce){for(let i=0;i<26;i++){const t0=M1.fend+r()*1.5,k=r(),q=r(),u=(lt-t0)/(1.3+k);if(u<=0||u>=1)continue;const j=Math.min(5,q*6|0),x=FL1[j][0]+(q-.3)*30+u*(46+70*k)*(i%4?1:-.8),y=FL1[j][1]+u*u*150+u*30-Math.abs(sin(u*11+i))*12*(1-u),g=2+k*5;if(y>452)continue;c.save();c.translate(x,y);c.rotate(u*12*(i%2?1:-1));poly(c,[[-g,g*.5],[-g*.5,-g*.8],[g*.7,-g*.6],[g,g*.5]],'#2a1838');poly(c,[[-g*.5,-g*.8],[g*.7,-g*.6],[g*.2,0]],i%3?'#a87484':'#ff9a45');c.restore()}
     for(let i=0;i<12;i++){const u=(lt-M1.fend-.1-i*.12)/1.5;if(u<=0||u>=1)continue;const j=1+i%6,g=7+30*Math.sqrt(u);c.fillStyle=i%2?'rgba(150,104,124,'+.5*(1-u)+')':'rgba(96,64,96,'+.55*(1-u)+')';c.beginPath();c.ellipse(FL1[j][0]+26*u*(i%2?1:-.7),FL1[j][1]+10-24*u,g*1.3,g*.8,0,0,TAU);c.fill()}}}
   /* la gerbe : la lave part du cratère en arcs, retombe sur les flancs et y coule encore */
   const g=lt-M1.gerbe;if(g>0&&!reduce){const f=ez(g/.35)*(1-.45*ez((g-1.6)/1.5));colGlow(c,446,150,150*f,'255,132,60',.34*f);
    for(let i=0;i<7;i++){const d=(i-3)/3,h=(118-88*Math.abs(d))*f*(.8+.2*sin(t*(8+i)+i*2)),x=446+d*22,tx=x+d*h*.7+sin(t*6+i)*3;for(const [w,col,k] of [[8.5,'#c23f1e',1],[5.6,'#ff8a34',.84],[2.6,'#ffe3a0',.62]]){const y1=168-h*k,xk=lp(x,tx,k);c.fillStyle=col;c.beginPath();c.moveTo(x-w,170);c.quadraticCurveTo(x-w*.5+(xk-x)*.3,lp(170,y1,.55),xk,y1);c.quadraticCurveTo(x+w*.7+(xk-x)*.5,lp(170,y1,.5),x+w,170);c.fill()}}
    const q=rnd(41);for(let i=0;i<96;i++){const t0=q()*3.1,a=-PI/2+(q()-.5)*1.15,v=(150+150*q())*(t0<.5?1.12:.9),e=q(),u=g-t0;if(u<=0||u>1.9)continue;const x=446+(q()-.5)*30+cos(a)*v*u,y=160+sin(a)*v*u+120*u*u,vx=cos(a)*v,vy=sin(a)*v+240*u,n=Math.hypot(vx,vy),l=(5+9*e)*(1-u*.35),w=(1.5+2.6*e)*(1-u*.35),sol=170+Math.abs(x-446)*1.05;if(y>sol&&u>.5){const k=u-.5;if(k<1.2)rect(c,x,sol,2.4,2+k*12,'rgba(255,130,60,'+Math.max(0,.8-k*.7)+')');continue}
     const dx=vx/n,dy=vy/n;poly(c,[[x+dx*w,y+dy*w],[x-dy*w,y+dx*w],[x-dx*l,y-dy*l],[x+dy*w,y-dx*w]],u<.35?'#ffe9b0':e>.5?'#ff9a45':'#e2572a')}}});
  /* les corbeaux de la forêt fuient et passent devant la lune */
  if(!reduce)CK.plan(c,z,480,fy,1.35,c=>{const r=rnd(8);for(let i=0;i<17;i++){const u=(lt-M1.vol-r()*.9)/(3.6+r()),a=r(),b=r();if(u<=0||u>=1)continue;const x=lp(300+a*120,980+b*140,u*(.55+.45*u)),y=lp(486,40+b*150,ez(u*.9+.05))+sin(u*9+i)*9,k=(4+3.4*u)*(.8+.5*a),w=sin(t*(11+a*4)+i*2);c.fillStyle='#140b24';c.beginPath();c.moveTo(x-k*2.2,y-w*k*1.1);c.quadraticCurveTo(x-k*.9,y-k*.55-w*k*.4,x,y);c.quadraticCurveTo(x+k*.9,y-k*.55-w*k*.4,x+k*2.2,y-w*k*1.1);c.quadraticCurveTo(x+k*.8,y+k*.1-w*k*.2,x+k*.2,y+k*.55);c.quadraticCurveTo(x-k*.8,y+k*.1-w*k*.2,x-k*2.2,y-w*k*1.1);c.fill()}});
  c.restore()}
 /* ---- 2 : les fenêtres s'éteignent une à une, sa lanterne traverse le pont ; sous l'arche, la forge s'emballe ---- */
 function vallee(c,p,t,lt){const u=ez((p-.46)/.5),z=lp(1,3.1,u),fx=lp(480,566,u),fy=lp(270,376,u),s=choc(lt,6.15,.7)*4;c.save();secoue(c,t,s);iVal(c,p,t);
  c.save();cam(c,z,fx,fy);if(VI){const O=[7,2,9,0,5,8,3,10,1,6,4];VI.forEach((m,i)=>{const a=ez((lt-.5-O.indexOf(i)*.27)/.3);if(a>0&&i!==4)for(const q of m.w){c.globalAlpha=a;rect(c,q[0]-.4,q[1]-.4,q[2]+.8,q[3]+.8,'#2b1a3a')}});c.globalAlpha=1}
  /* il traverse, tout petit, à contre-jour : une ombre derrière le parapet, et la flamme de sa lanterne */
  ombreMarche(c,lp(742,566,cl(lt/6.2)),DV2,t);
  /* les créneaux repassent devant lui */
  c.save();c.beginPath();c.rect(388,334,368,24);c.clip();CK.put(c,'pont',[384,300,760,496],()=>{},lp(1,2.4,LB.dpr>1.6?.6:1));c.restore();
  /* la voûte tremble, la poussière en tombe ; au fond, la forge s'emballe */
  c.save();c.clip(new Path2D(AR+'Z'));{const q=lt-6.1;colGlow(c,566,486,150,'255,120,56',.5*ez((lt-5.9)/.5)*(.85+.15*sin(t*13)));if(q>0&&!reduce){const r=rnd(5);for(let i=0;i<34;i++){const a=PI*(1.05+.9*r()),d=q-r()*.3,k=r();if(d<=0)continue;const x=568+cos(a)*112,y=482+sin(a)*110+190*d*d;c.fillStyle=i%3?'rgba(196,150,150,'+.8*(1-d)+')':'#3a2440';c.beginPath();c.ellipse(x,y,.6+1.3*k,1+1.8*k,0,0,TAU);c.fill()}}}c.restore();
  c.restore();c.restore()}
 const DV2=350.5;let OM=null;
 /* le Veilleur en ombre : dessiné à part, teinté, un filet de lumière du couchant sur le bord ; seule sa flamme garde sa couleur */
 function ombreMarche(c,x,y,t){const T=c.getTransform(),k=.215,q=Math.min(4,T.a*k*1.5),w=Math.ceil(190*q),h=Math.ceil(190*q);if(!OM)OM=[mk(1,1),mk(1,1)];for(const e of OM)if(e.width!==w||e.height!==h){e.width=w;e.height=h}
  const [A,B]=OM.map(e=>e.getContext('2d'));A.setTransform(1,0,0,1,0,0);A.clearRect(0,0,w,h);A.setTransform(-q,0,0,q,95*q,172*q);const r=LB.drawWatcher(A,0,0,'walk',t,{id:75,vit:150,glow:0,lit:0});
  const teint=(g,src,col)=>{g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';if(src){g.clearRect(0,0,w,h);g.drawImage(src,0,0)}g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over'};
  teint(B,OM[0],'#f0a88c');teint(A,null,'#1b1030');const X=x-95*k,Y=y-172*k,W_=190*k;c.globalAlpha=.6;c.drawImage(OM[1],X-.2,Y-.16,W_,W_);c.globalAlpha=1;c.drawImage(OM[0],X,Y,W_,W_);
  const lx=x-r.lx*k,ly=y+r.ly*k;colGlow(c,lx,ly,24,'255,190,100',.6);colGlow(c,lx,ly,7,'255,226,150',.8);c.fillStyle='#fff0c0';c.beginPath();c.ellipse(lx,ly,1.25,1.9,0,0,TAU);c.fill()}
 /* ---- 3 : le Veilleur. Sa flamme baisse, il la ramène contre lui, elle reprend ; le vent se lève, il fait sa ronde ; puis le pont tremble ---- */
 const M3={ramene:.5,reprend:1.35,leve:2.2,vent:2.75,marche:3.2,arrive:5.35,sol:5.75,sol2:6.35},X3=PX-66,
  G3=piste([[0,{hx:28,hy:-92,sa:-1.46,le:.02,te:0,gl:.5,ca:.2,cu:0,ve:1}],[M3.ramene,{hx:28,hy:-92,sa:-1.46,le:.02,te:0,gl:.28}],[M3.ramene+.55,{hx:35,hy:-80,sa:-1.44,le:.1,te:.2,gl:.18}],[M3.reprend,{hx:35,hy:-78,sa:-1.45,le:.12,te:.24,gl:.22}],[M3.reprend+.35,{gl:.9},'o'],[M3.reprend+.5,{hx:34,hy:-83,sa:-1.44,le:.08,te:.12}],[M3.leve,{hx:33,hy:-108,sa:-1.3,le:-.03,te:-.12,gl:1}],[M3.vent,{hx:33,hy:-107,sa:-1.32,le:-.03,te:-.1,ca:.2,ve:1}],[M3.vent+.3,{hx:28,hy:-94,sa:-1.52,le:.1,te:.08,ca:1.1,cu:.15,ve:4},'o'],[M3.marche,{hx:28,hy:-92,sa:-1.48,le:.04,te:0,ca:.7,cu:0,ve:2.6}],
   [M3.sol,{hx:28,hy:-92,sa:-1.48,le:0,te:0,gl:.85,ca:.2,ve:1.2}],[M3.sol+.14,{hx:27,hy:-86,sa:-1.58,le:.06,te:.06,gl:.5},'o'],[M3.sol2-.05,{hx:28,hy:-92,sa:-1.46,le:.02,te:-.04,gl:.8}],[M3.sol2+.25,{hx:36,hy:-108,sa:-1.14,le:.1,te:.02,gl:1}],[7,{hx:36,hy:-108,sa:-1.14,le:.11,te:.02,gl:1}]]);
 const pasVeil=lt=>lp(X3,PX,cl((lt-M3.marche)/(M3.arrive-M3.marche)));
 const veille=(c,x,lt,t,g,id)=>LB.drawWatcher(c,x,DECK,'idle',t,{id,glow:g.gl,lit:g.gl>.6,breath:true,hand:[g.hx,g.hy],sa:g.sa,L:76,anim:{lean:g.le,tete:g.te||0,cape:g.ca,capeUp:g.cu||0,vent:g.ve}});
 function ombreV(c,x){c.fillStyle='rgba(6,3,14,.42)';c.beginPath();c.ellipse(x,DECK+2,32,5,0,0,TAU);c.fill()}
 function veilleur(c,p,t,lt){CK.scene('i3');const u=ez((p-.2)/.68),z=lp(3.9,1.12,u),x=pasVeil(lt),g=G3(lt),m=lt>M3.marche&&lt<M3.arrive,q=[lp(x+44,430,u),lp(DECK-124,DECK-150,u)],L=[[M3.sol,1],[M3.sol2,1.5]],s=choc(lt,M3.sol,.5)*4+choc(lt,M3.sol2,.6)*7;
  c.save();cam(c,z,q[0],q[1]);secoue(c,t,s);pont(c,t,{lan:.25+.75*g.gl,x});sautille(c,L,lt,30,900,DECK+6,34,9);ombreV(c,x);
  const r=m?LB.drawWatcher(c,x,DECK,'walk',t,{id:76,vit:66/(M3.arrive-M3.marche),glow:.85,lit:1}):veille(c,x,lt,t,g,76);
  /* la flamme reprend : des grains de lumière reviennent vers elle, puis tournent autour */
  if(!reduce){const e=ez((lt-M3.reprend+.35)/.4)*(1-ez((lt-M3.vent)/.6));if(e>0)for(let i=0;i<16;i++){const v=(t*.42+i*.137)%1,a=i*2.4+v*3.6,R=lt<M3.reprend+.2?46*(1-v):12+20*sin(i*5)+16*v,X_=r.lx+cos(a)*R,Y_=r.ly+sin(a)*R*.75-v*14,k=(.7+.9*((i*7)%5)/4)*sin(v*PI);c.fillStyle='rgba(255,'+(214+i)+',130,'+.85*e*sin(v*PI)+')';c.beginPath();c.arc(X_,Y_,k,0,TAU);c.fill()}
   /* le vent : filets de cendre au ras du pont */
   const w=(lt-M3.vent)/1.7;if(w>0&&w<1){const q=rnd(31);for(let i=0;i<40;i++){const v=w*1.5-q()*.5,h=q(),k=q();if(v<=0||v>=1)continue;const X_=-80+v*1150,Y_=DECK-8-h*210+sin(v*6+i)*10,l=(18+34*k);c.fillStyle='rgba('+(i%4?'226,176,170':'255,190,120')+','+.5*sin(v*PI)+')';c.beginPath();c.moveTo(X_-l,Y_);c.quadraticCurveTo(X_,Y_-1.5,X_+l*.3,Y_);c.quadraticCurveTo(X_,Y_+1.5,X_-l,Y_);c.fill()}}}
  embers(c,t,26,40,880,H,380,23);c.restore();vign(c,.5)}
 /* ---- l'ombre du Colosse, corps libre : la même encre que l'ombre du jeu (ombreCol) ---- */
 function ombreVif(c,x,y,sc,p,t,{rev=0,yeux=1,veines=0,vague=null,teinteBord='#ff7a36',encre='#07030c'}={}){
  if(!OL){OL=mk(1,1);OS=mk(1,1);OR=mk(1,1)}const T=c.getTransform(),W_=c.canvas.width,H_=c.canvas.height;for(const e of [OL,OS,OR])if(e.width!==W_||e.height!==H_){e.width=W_;e.height=H_}
  const a=OL.getContext('2d');a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='source-over';a.clearRect(0,0,W_,H_);a.setTransform(T);a.translate(x,y);a.scale(sc,sc);const g=COLOSSE.vif(a,p);
  const teinte=(cv,col)=>{const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,W_,H_);g.drawImage(OL,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,W_,H_);g.globalCompositeOperation='source-over'};
  const d=T.a;c.save();c.setTransform(1,0,0,1,0,0);if(rev<1){teinte(OS,encre);teinte(OR,teinteBord);const k=1-rev;c.globalAlpha=.75*k;c.drawImage(OR,-2.6*d,-2*d);c.drawImage(OR,2.6*d,-1.2*d);c.globalAlpha=1;c.drawImage(OS,0,0);if(veines>0){c.globalAlpha=veines*.28;c.drawImage(OL,0,0)}}
  if(rev>0){c.globalAlpha=rev;c.drawImage(OL,0,0)}c.restore();
  if(yeux>0&&rev<1){const O=COLOSSE.os(p);for(const q of [O.T(-66,-236),O.T(-39,-239)]){const X_=x+q[0]*sc,Y_=y+q[1]*sc;glow(c,X_,Y_,20,'255,170,60',.9*yeux*(1-rev));c.fillStyle='rgba(255,226,150,'+Math.min(1,yeux)*(1-rev)+')';c.beginPath();c.ellipse(X_,Y_,5,2.6*Math.min(1,yeux),.15+p.b+p.v+p.a+p.te,0,TAU);c.fill()}}
  if(vague){c.save();c.beginPath();vague(c);c.clip();c.setTransform(1,0,0,1,0,0);c.drawImage(OL,0,0);c.restore()}return g}
 const BASE={hx:0,hy:2,b:-.015,v:-.027,a:-.028,te:-.2,ja:0,el:1,F:[-56,-35.5,0],P:[66,-25,0],kf:[0,0,0],kn:[92,-33,0],H:[-138,-118],hg:1,ho:.4,hs:-1,N:[112,-104],ng:0,no:.4,ns:-1,bo:1,bt:[-112,-20],bs:30,q:[150,-56,104,18,196,-26],pl:0,pr:0,wL:.14,wR:.14,pL:0,pR:0,feu:1,foy:.8,ca:0,ra:0,rl:0,yeux:.15,clos:0,sou:1};
 const dresse=(p,t)=>{p.t=t;p.brise=0;p.dosM=1;return p};
 /* ---- 4 a : la chaîne, seule et énorme, tient quelque chose qui tire. Deux secousses, puis tout se tend, le maillon se fend en trois fois, un souffle, il casse.
    Le Colosse n'est qu'une ombre au fond, sans yeux : ses poings sont sous le cadre tant que la chaîne tient ---- */
 const S4=2.25,O4=[700,796],AX4=[352,-104],DIR4=PI/2-.07,KM=1.06;
 const T4={un:.22,lache:.52,deux:.72,fend:[1.0,1.2,1.34],souffle:1.4};
 const C4A=piste([[0,{...BASE,hy:4,b:-.03,v:-.05,a:-.08,te:.26,H:[-140,-92],hg:1,hs:-1,N:[150,-92],ng:1,ns:1,bo:0,wL:.42,wR:.42,pL:.8,pR:.8,feu:.35,foy:.3,yeux:0,q:[150,-40,130,6,210,-30]}],
  [T4.un-.06,{hy:0,b:-.02,te:.2}],[T4.un+.1,{hy:26,b:.05,v:.05,a:.07,te:-.12,ja:5,H:[-138,-84],feu:.6},'o'],[T4.lache,{hy:10,b:-.03,v:-.04,a:-.07,te:.2,ja:1,H:[-140,-92]}],
  [T4.deux,{hy:2,b:-.05,v:-.07,a:-.12,te:.26,feu:.6}],[1.05,{hy:32,b:.05,v:.06,a:.1,te:-.12,ja:8,H:[-136,-82],N:[146,-82],feu:.9,wL:.3,wR:.3}],[T4.souffle,{hy:46,b:.09,v:.1,a:.16,te:-.26,ja:18,H:[-134,-78],N:[142,-78],feu:1.3,foy:1,wL:.05,wR:.05,pL:.4,pR:.4}],[A4.casse,{hy:47}],
  /* la chaîne lâche : il part en arrière, se redresse de toute sa taille, se ramasse, puis un coup d'ailes l'emporte vers la brèche, tout en haut */
  [A4.casse+.13,{hx:18,hy:20,b:.1,v:.1,a:.16,te:-.3,ja:20,H:[-176,-150],hs:-1,N:[176,-150],wL:.1,wR:.1,F:[-66,-35.5,0],P:[84,-25,0]},'o'],[1.8,{hx:0,hy:-4,b:-.03,v:-.04,a:-.05,te:-.1,ja:16,H:[-190,-120],N:[190,-118],wL:-.62,wR:-.58,pL:.05,pR:.05,feu:1.5,foy:1.1}],[1.97,{hy:44,b:-.12,v:-.1,a:-.12,te:.24,ja:4,H:[-170,-120],N:[172,-118],wL:-.95,wR:-.9,ry:0}],[2.0,{ry:0}],[2.13,{hy:-6,b:-.02,v:-.02,a:0,te:.34,wL:.62,wR:.6,pL:.5,pR:.5,H:[-150,-70],N:[150,-64],F:[-50,-10,-.6],P:[62,-4,-.6],feu:1.6}],[2.55,{ry:-520,wL:.3,wR:.3},'i']]);
 /* maillons le long d'une courbe ; mou : flèche ; v : vibration */
 function chaineM(c,A,B,mou,v,t,k,n0,n1){const s=K4(),dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy),pas=88*k,N=Math.max(1,Math.round(l/pas)),nx=-dy/l,ny=dx/l,P=u=>{const w=mou*4*u*(1-u)+v*sin(u*PI)*sin(t*70+u*9);return[A[0]+dx*u+nx*w*.2,A[1]+dy*u+Math.abs(w)*.98*Math.sign(w||1)+ny*0]};
  for(const f of [0,1])for(let i=n0||0;i<(n1==null?N:Math.min(N,n1));i++){if(i%2!==f)continue;const a=P(i/N),b=P((i+1)/N);tireM(c,f?s.m1:s.m0,(a[0]+b[0])/2,(a[1]+b[1])/2,Math.atan2(b[1]-a[1],b[0]-a[0]),k*(f?1.02:1.04))}return N}
 function forge(c){CK.put(c,'gouf',[XA,-40,XB,580],c=>{gouffre(c);c.fillStyle='rgba(28,10,42,.5)';c.fillRect(XA,-40,XB-XA,620);c.fillStyle=lg(c,0,140,0,580,[[0,'rgba(210,84,60,0)'],[1,'rgba(244,116,62,.6)']]);c.fillRect(XA,140,XB-XA,440);
   const ro=(p_,sd,g)=>{c.save();const q=tr(p_);c.clip(q);CK.falaise(c,q,[g?XA:700,-40,460,630],sd,g?1:-1,['#24163a','#3a1a30','#2a1a40','#1f1234','rgba(196,88,66,.5)','rgba(150,130,190,.4)','rgba(255,170,130,.06)']);c.restore();ligne(c,p_.slice(1,-2),'rgba(255,146,96,.75)',2.4)};
   ro([[XA,-40],[118,-40],[92,60],[122,150],[64,250],[96,340],[40,450],[76,580],[XA,580]],31,1);ro([[XB,-40],[852,-40],[884,70],[846,160],[902,260],[868,350],[926,460],[890,580],[XB,580]],37,0)})}
 /* fêlure à cheval sur une barre du maillon (repère du maillon) : k 0..1, trois branches */
 function felure(c,y,m,k){const L=[[[-2,-14],[5,-6],[-3,1],[6,8],[1,15]],[[-3,1],[-13,4],[-19,-2]],[[6,8],[15,6],[22,12]]];c.save();c.translate(20,y);c.scale(1,m);c.lineCap=c.lineJoin='round';
  for(const [w,col] of [[9,'#7a2418'],[5.6,'#ff7a2c'],[2.2,'#ffeeb4']]){c.strokeStyle=col;L.forEach((P,i)=>{const q=cl(k*3-i);if(q<=0)return;c.lineWidth=w*(i?.55:1)*(.5+.5*q);c.beginPath();const n=(P.length-1)*q;c.moveTo(...P[0]);for(let j=1;j<P.length;j++){const u=cl(n-j+1);if(u<=0)break;c.lineTo(lp(P[j-1][0],P[j][0],u),lp(P[j-1][1],P[j][1],u))}c.stroke()})}c.restore()}
 function gerbeF(c,x,y,u,n,R,sd,g){const r=rnd(sd),q=1-(1-u)*(1-u);for(let i=0;i<n;i++){const a=r()*TAU,d=(.15+.85*r())*R,dx=cos(a),dy=sin(a)*.8+u*g/R,X=x+cos(a)*d*q,Y=y+sin(a)*d*q*.8+u*u*g,k=(1.6+r()*3.2)*(1-u),l=(9+20*r())*(1-u),m=Math.hypot(dx,dy);poly(c,[[X+dx/m*k,Y+dy/m*k],[X-dy/m*k*.6,Y+dx/m*k*.6],[X-dx/m*l,Y-dy/m*l],[X+dy/m*k*.6,Y-dx/m*k*.6]],i%3?'#ff9a3c':'#ffe6a0')}}
 function chaines(c,t,lt){const s=K4(),br=lt>A4.casse,b=lt-A4.casse,f1=ez((lt-T4.un)/.09)*(1-ez((lt-T4.lache+.1)/.16)),f2=ez((lt-T4.deux)/.3)*(br?0:1),mont=cl((lt-T4.deux)/(T4.souffle-T4.deux)),f=Math.max(f1*.85,f2),souf=lt>T4.souffle&&!br,
   coups=choc(lt,T4.un+.05,.24)*6+T4.fend.reduce((a,q,i)=>a+choc(lt,q,.14)*(3+2*i),0),trem=br||souf?0:f2*mont,sec=reduce?0:coups+trem*2.6+choc(lt,A4.casse,.6)*19;
  const zo=br?lp(1.3,1.0,ez(b/.55)):1.02+.05*f1+.28*Math.pow(mont,1.7),vx=lp(480,430,br?1-ez(b/.55):mont),p=dresse(C4A(lt),t);p.bas=1e9;p.ry=p.ry||0;p.dos=DEF.ailes(C4A,lt,{x:34,y:-238,k:.8});
  c.save();secoue(c,t,sec);cam(c,zo,vx,270);forge(c);
  /* derrière lui, la lave respire ; elle monte avec l'effort */
  colGlow(c,O4[0]-60,500,430,'255,120,56',.25+.12*sin(t*1.9)+.25*mont);embers(c,t,34,140,680,560,520,27,.5+.5*mont);
  /* la rupture le jette au fond : il recule dans la brume et n'en sort plus */
  const rec=br?ez(b/.26):0,S=lp(S4,1.62,rec),kx=lp(O4[0],650,rec),ky=lp(O4[1],640,rec),yq=ky+p.ry*S;
  /* le bout de chaîne resté à son poing pend dans l'ombre, de la même encre que lui */
  if(lt>1.8){const x0=kx+(p.H[0]-6)*S,y0=yq+(p.H[1]-10)*S,a0=.5*sin(b*9)*Math.exp(-b*2)+.5*ez((lt-2)/.2);c.lineCap='round';let x=x0,y=y0;for(let i=0;i<4;i++){const a=a0*(.6+.35*i),l=30;c.save();c.translate(x,y);c.rotate(a);for(const [w,col,o] of [[10,'rgba(255,122,54,.55)',-1.4],[8.5,'#0c0616',0]]){c.lineWidth=w*(i%2?1:.8);c.strokeStyle=col;c.beginPath();if(i%2){c.moveTo(o,4);c.lineTo(o,l+4)}else c.ellipse(o,l*.5+4,8.5,l*.56,0,0,TAU);c.stroke()}c.restore();x-=sin(a)*l;y+=cos(a)*l}}
  ombreVif(c,kx,yq,S,p,t,{yeux:0,veines:br?.55*ez(b/.12)*(1-ez((b-.3)/.4)):.3*f2*mont,encre:'#0c0616'});
  {const a=br?1-.45*rec:1;c.fillStyle=lg(c,0,60,0,560,[[0,'rgba(66,34,72,'+.42*a+')'],[.55,'rgba(120,56,62,'+.4*a+')'],[1,'rgba(214,96,58,'+.62*a+')']]);c.fillRect(XA-60,-60,XB-XA+120,680)}
  /* le coup d'ailes : la brume et les braises du sol sont soufflées, puis aspirées derrière lui */
  {const u=lt-2.02;if(u>0&&!reduce){const r=rnd(77);for(let i=0;i<70;i++){const q=(u-r()*.1)/.6,a=r(),e=r(),sd=i%2?1:-1;if(q<=0||q>=1)continue;const x=kx+sd*(30+430*a*(1-(1-q)*(1-q))),y=540-20*e-(40+330*e)*q*q,k=(1.5+2.6*e)*(1-q);c.fillStyle=i%3?'#ff9a3c':'#ffe6a0';c.beginPath();c.ellipse(x,y,k*2.4,k*.8,-sd*q*1.2,0,TAU);c.fill()}
    for(let i=0;i<14;i++){const q=cl((u-r()*.06)/.55),a=r(),sd=i%2?1:-1;if(q<=0||q>=1)continue;c.fillStyle=i%2?'rgba(168,84,74,'+.4*(1-q)+')':'rgba(92,44,72,'+.45*(1-q)+')';c.beginPath();c.ellipse(kx+sd*(60+400*a*q),556-60*q*a,60+90*q,22+26*q,0,0,TAU);c.fill()}}}
  /* la poussière tombe de la voûte à chaque secousse */
  if(!reduce)[T4.un+.05,...T4.fend,A4.casse].forEach((t0,j)=>{const r=rnd(61+j);for(let i=0;i<16;i++){const u=lt-t0-r()*.16,x=120+r()*720,v=120+r()*220,g=1.2+r()*3.4;if(u<=0||u>1)continue;c.fillStyle=i%3?'rgba(206,150,140,'+.7*(1-u)+')':'#2c1a34';c.beginPath();c.ellipse(x,-20+v*u+560*u*u,g*.8,g*(1.2+u*2),0,0,TAU);c.fill()}});
  /* la chaîne : molle, elle zigzague ; tendue, elle est droite, vibre et s'allonge */
  const ux=cos(DIR4),uy=sin(DIR4),W=3,pas=88*KM,al=.05*mont,mou=1-f,lache=[];
  const pose=(i)=>{const e=i>W?1:0,tr_=i===W?.5:0,d=pas*i*(1-.045*mou)+(e+tr_)*pas*al*1.6,vb=reduce||br?0:(f*1.6+trem*3.4*(souf?.2:1))*sin(t*92+i*2.1)*(i%2?1:-1)+choc(lt,T4.un+.05,.3)*7*sin(lt*60+i),z=mou*(i%2?1:-1)*5;return[AX4[0]+ux*d-uy*(vb+z),AX4[1]+uy*d+ux*(vb+z),DIR4+mou*(i%2?.11:-.11)]};
  const N=9,etat=[];for(let i=0;i<N;i++){let [x,y,a]=pose(i);
   if(br){const u=b;if(i<=W){const fo=(i+1)/(W+1),w=(.5*sin(cl(u/.26)*PI)*1.2+.2*sin(u*10)*Math.exp(-u*2.4))*fo,h=-64*fo*sin(cl(u/.34)*PI)*(1-.3*fo);const ec=.34*Math.max(0,sin(cl((lt-2.05)/.6)*PI));x-=170*w*fo+170*ec*fo;y+=h-40*ec*fo;a+=w*.9+ec}else{const v=u*(1.1+.12*(i-W));x+=70*v+(i%2?14:-10)*v;y+=70*v+1250*v*v;a+=v*(i%2?2.2:-1.7)}}etat[i]=[x,y,a]}
  /* maillons de face, puis ceux de chant qui les tiennent */
  for(const face of [1,0])for(let i=0;i<N;i++){if((i%2===1)!==!!face)continue;const [x,y,a]=etat[i];if(y>760)continue;
   if(i===W){const e=1+al*2.2*(br?0:1);c.save();c.translate(x,y);c.rotate(a);c.scale(KM*e,KM*(1-.05*mont*(br?0:1)));c.drawImage(br?s.m2:s.m0,-100,-70,200,140);
     if(!br){const k=T4.fend.reduce((q,t0,j)=>q+ez((lt-t0)/.06)/3,0);if(k>0){felure(c,36,1,k);felure(c,-36,-1,cl(k*1.2-.35))}}c.restore()}
   else tireM(c,face?s.m0:s.m1,x,y,a,KM)}
  /* chaque fêlure crache ; puis, à la rupture, un seul éclair et les morceaux */
  const m=etat[W],pt=[m[0]-36*KM,m[1]+20],pt2=[m[0]+36*KM,m[1]+20];
  if(!br){colGlow(c,m[0],m[1]+16,90,'255,140,60',.4*ez((lt-T4.fend[0])/.3));if(!reduce)T4.fend.forEach((t0,j)=>{const u=(lt-t0)/.5;if(u>0&&u<1)gerbeF(c,...(j===1?pt2:pt),u,16+8*j,90+45*j,80+j,90)})}
  else{const [x0,y0]=pose(W),q=[x0,y0+24];if(b<.11){const k=1-b/.11;colGlow(c,q[0],q[1],260,'255,190,110',.9*k);LB.fx.etoile&&LB.fx.etoile(c,q[0],q[1],150*(1.1-.4*k),13,.3,'#ff9a3c',.3);LB.fx.etoile&&LB.fx.etoile(c,q[0],q[1],82*(1.1-.4*k),13,.3,'#ffe9b0',.32)}
   const u=b/1.1;if(u<1&&!reduce){gerbeF(c,q[0],q[1],u,64,400,19,300);const r=rnd(23),e=1-(1-u)*(1-u);for(let i=0;i<9;i++){const a=r()*TAU,d=60+r()*230,g=6+r()*10,x=q[0]+cos(a)*d*e,y=q[1]+sin(a)*d*e*.7+u*u*460;c.save();c.translate(x,y);c.rotate(b*(8+i)*(i%2?1:-1));poly(c,[[-g,g*.4],[-g*.3,-g*.8],[g,-g*.3],[g*.5,g*.7]],'#36233f');poly(c,[[-g*.3,-g*.8],[g,-g*.3],[0,0]],i%2?'#ffb066':'#8d78a4');c.restore()}}}
  c.restore()}
 /* ---- 4 b : ses griffes passent le parapet, il se hisse, regarde la lumière, puis bondit par-dessus le pont ---- */
 const ZH=[-104,-58],ZN=[104,-58],I=A4.impact;
 const C4B=piste([[0,{...BASE,F:[-46,-16,-.7],P:[58,-10,-.8],b:-.05,v:-.06,a:-.08,te:.2,ry:300,rx:0,HW:[-98,90],NW:[100,90],wH:1,wN:1,ho:1,hg:0,no:1,hs:-1,ns:1,bt:[-60,30],bs:10,pL:.9,pR:.9,wL:.5,wR:.5,yeux:.9,feu:1.1,foy:1}],
  /* une main, puis l'autre : elle monte, plane un instant, s'abat */
  [A4.pont+.5,{ry:290,HW:[-90,70]}],[A4.g1-.24,{HW:[-92,-118],ry:236}],[A4.g1-.12,{HW:[-96,-124]}],[A4.g1,{HW:ZH},'i'],[A4.g1+.06,{ry:226,b:-.05,te:.42},'o'],[A4.g1+.2,{ry:238}],[A4.g2-.42,{NW:[92,70],ry:236}],[A4.g2-.14,{NW:[96,-126],ry:220}],[A4.g2,{NW:ZN},'i'],[A4.g2+.08,{ry:212},'o'],
  /* le poids tire sur les bras, puis il se hisse : les cornes, les yeux */
  [A4.hisse,{ry:236,b:-.06,te:.42}],[A4.hisse+.5,{ry:112,b:-.03,v:-.03,a:-.04,te:.08}],[5.28,{ry:92,te:0,yeux:.9}],[5.42,{ry:95,te:-.14,ja:5,yeux:1}],[5.64,{ry:140,b:-.02,te:.1,ja:0}],[A4.bond,{ry:44,b:-.08,v:-.07,a:-.1,te:.2,ja:8,HW:ZH,NW:ZN,wH:1,wN:1,wL:.3,wR:.3,pL:.7,pR:.7}],
  /* le bond : les ailes claquent, il passe devant la lune, ramassé, le poing levé */
  [A4.bond+.05,{wH:1,wN:1}],[A4.bond+.2,{wH:0,wN:0,HW:ZH,NW:ZN,H:[-150,-190],N:[150,-200],wL:-.55,wR:-.5,pL:0,pR:0},'o'],[A4.bond+.36,{ry:-92,rx:16,b:-.06,v:-.05,a:-.02,te:.06,ja:14,H:[-118,-292],hg:1,ho:.15,N:[172,-226],F:[-74,-62,-.45],P:[74,-70,-.8],bt:[-150,-140],wL:.36,wR:.36}],
  [I-.1,{ry:-52,rx:4,b:-.14,v:-.11,a:-.15,te:.16,H:[-126,-276],bt:[-120,-360],bs:0,wL:-.7,wR:-.66,F:[-86,-46,-.2],P:[90,-52,-.9],kn:[50,-33,0]},'i'],
  [I,{ry:0,rx:0,hx:0,hy:58,b:-.16,v:-.14,a:-.14,te:.12,ja:12,H:[-158,-18],N:[172,-230],F:[-88,-35.5,0],P:[92,-44,-1.02],kn:[50,-33,1],bt:[-226,-250],wL:-.78,wR:-.74,q:[130,-130,190,-190,250,-250]},'i'],
  [I+.1,{hx:-6,hy:76,b:-.27,v:-.2,a:-.24,te:-.2,ja:4,N:[178,-126],wL:.12,wR:.16,feu:.5},'o'],[I+.13,{bt:[-252,-20]},'i'],[I+.22,{bt:[-256,-30]},'o'],[I+.32,{bt:[-256,-20],q:[128,-42,150,12,250,-10]},'i'],[I+.3,{hx:-2,hy:67,b:-.2,v:-.16,a:-.18,te:-.26,ja:3,wL:-.06,wR:-.02,pL:.16,pR:.16,H:[-158,-18],N:[150,-140]}],
  [I+.52,{hx:-6,hy:69,b:-.21,v:-.16,a:-.16,te:.12,feu:1.1,F:[-88,-35.5,0],P:[92,-44,-1.02],kn:[50,-33,1],H:[-158,-18],hg:1,ho:.15}],[I+.68,{hx:2,hy:36,b:-.14,v:-.13,a:-.13,te:.02,P:[66,-25,0],kn:[70,-80,0],H:[-150,-70]},'i'],[I+.84,{hx:12,hy:10,b:.05,v:.08,a:.14,te:-.2,ja:2,H:[-112,-140],N:[106,-138],wL:.42,wR:.42,pL:.58,pR:.58,foy:1.3,bs:10}],
  [A4.cri-.04,{hx:14,hy:12,b:.08,v:.12,a:.22,te:-.24}],[A4.cri+.1,{hx:-14,hy:28,b:-.11,v:-.1,a:-.14,te:.34,ja:20,H:[-196,-176],hg:1,N:[196,-200],no:1,wL:-.52,wR:-.46,pL:0,pR:0,pl:.36,pr:-.34,feu:1.75,ca:.75,ra:.3},'o'],[A4.cri+.24,{q:[156,-110,214,-120,262,-216]},'o'],[A4.cri+.5,{te:.45,wL:-.34,wR:-.3,b:-.12}],[A4.cri+.8,{te:.33,wL:-.46,wR:-.4,bt:[-250,-20]}],[8.75,{hx:-10,hy:24,b:-.09,v:-.09,a:-.12,te:.3,ja:16,H:[-184,-152],N:[180,-168],F:[-88,-35.5,0],feu:1.4,ca:.4,ra:.1,wL:-.34,wR:-.3}],
  [8.9,{F:[-72,-52,-.1],bt:[-226,-20]}],[9.06,{F:[-56,-35.5,0]},'i'],[9.4,{...BASE,yeux:1,rx:0,ry:0,wH:0,wN:0,HW:ZH,NW:ZN,hs:-1,ns:-1}]]);
 function pose4(lt,t){const p=dresse(C4B(lt),t),m=(n,w,W_)=>{p[n]=[lp(p[n][0],W_[0]-p.rx,w),lp(p[n][1],W_[1]-p.ry,w)]};m('H',p.wH,p.HW);m('N',p.wN,p.NW);if(p.wH>.5){p.ha=PI*.5;p.hak=p.wH;p.na=PI*.5;p.nak=p.wN}if(p.ry>4||p.ry<-2)p.bas=1e9;
  if(lt>A4.cri&&lt<8.75&&!reduce){const w=sin(t*47)*1.6*ez((lt-A4.cri)/.1)*(1-ez((lt-8.5)/.2));p.te+=w*.012;p.H[0]+=w;p.N[1]+=w*1.4}return p}
 const G4=piste([[0,{hx:36,hy:-108,sa:-1.14,le:.1,te:.02,gl:1,ca:.2,cu:0,ve:1,dx:0}],[A4.g1,{hx:36,hy:-108,sa:-1.14,le:.1}],[A4.g1+.16,{hx:27,hy:-92,sa:-1.5,le:-.05,te:-.06,ca:.4,ve:1.6,dx:0},'o'],[A4.g2,{hx:28,hy:-95,sa:-1.46,le:0,dx:-3}],[A4.g2+.18,{hx:25,hy:-90,sa:-1.58,le:-.08,dx:-8},'o'],[A4.hisse+.3,{hx:30,hy:-102,sa:-1.36,le:.05,te:-.02,ve:1.2}],[A4.bond,{hx:33,hy:-110,sa:-1.28,le:.02,te:-.1,dx:-8}],[A4.bond+.35,{hx:29,hy:-112,sa:-1.42,le:-.12,te:-.26}],[I,{hx:26,hy:-94,sa:-1.56,le:-.04,te:-.04,ca:.4,cu:0,ve:1.4,dx:-8}],[I+.2,{hx:18,hy:-82,sa:-1.75,le:.22,te:.1,ca:1.5,cu:.35,ve:5,dx:-30},'o'],[I+.7,{hx:21,hy:-86,sa:-1.66,le:.14,te:.04,ca:.9,cu:.05,ve:2.6,dx:-34}],[A4.cri+.05,{hx:26,hy:-92,sa:-1.54,le:.05,ca:.4,cu:0,ve:1.5,dx:-34}],[A4.cri+.24,{hx:20,hy:-84,sa:-1.7,le:.2,te:.12,ca:1.5,cu:.1,ve:5,gl:.8,dx:-42},'o'],[8.7,{hx:22,hy:-86,sa:-1.66,le:.17,te:.1,ca:1.4,ve:4.4,dx:-46}],[9.4,{hx:28,hy:-94,sa:-1.5,le:.04,te:0,ca:.3,cu:0,ve:1.2,gl:.65,dx:-46}]]);
 const FIS=[[[0,0],[-40,4],[-74,-3],[-126,5]],[[0,0],[34,6],[66,1],[112,8]],[[0,0],[-18,11],[-48,17],[-72,27]],[[0,0],[22,10],[42,22],[84,27]],[[0,0],[-4,14],[8,26]]];
 const Wd=q=>[CX+q[0]*CS_,DECK+q[1]*CS_];
 /* sa main par-dessus le parapet : quatre doigts qui plient sur l'arête et y plantent leurs griffes, le pouce en retrait ; k : fermeture */
 function griffe(c,x,y,s,m,k,tr_){const D_=[[-27,30,9],[-10,37,10.5],[8,36,10.5],[25,28,9]],P=new Path2D();P.moveTo(-34,10);P.quadraticCurveTo(-40,-20,-22,-30);P.quadraticCurveTo(0,-38,24,-29);P.quadraticCurveTo(39,-18,33,9);P.closePath();
  const F=D_.map(([u,l,w],i)=>{const h=l*(.35+.65*k),q=(i-1.5)*3.4,p=new Path2D();p.moveTo(u-w,-20);p.quadraticCurveTo(u-w*1.25+q*.4,-2,u-w*.92+q,h*.55);p.lineTo(u-w*.5+q*1.1,h*.78);p.lineTo(u+q*1.3-1,h*1.32);p.lineTo(u+w*.62+q*1.1,h*.74);p.quadraticCurveTo(u+w*1.2+q*.5,-2,u+w,-20);p.closePath();return p}),T_=new Path2D('M'+(30*m)+' -18Q'+(50*m)+' -8 '+(46*m)+' 8L'+(39*m)+' 26L'+(35*m)+' 7Q'+(33*m)+' -2 '+(24*m)+' -4Z');
  c.save();c.translate(x+tr_,y+16);c.scale(s,s);c.lineJoin='round';for(const [dx,dy] of [[-2.4,-1.8],[2.4,-1.1]]){c.save();c.translate(dx,dy);c.fillStyle='#d4682f';F.forEach(p=>c.fill(p));c.fill(T_);c.restore()}
  c.fillStyle='rgba(6,3,14,.5)';for(const [u,l] of D_){c.beginPath();c.ellipse(u+(u>0?4:-2),l*k*.95+2,8,4,0,0,TAU);c.fill()}c.fillStyle='#07030c';c.fill(P);c.fill(T_);F.forEach(p=>{c.fill(p);c.lineWidth=1.3;c.strokeStyle='rgba(186,84,44,.5)';c.stroke(p)});
  /* phalanges : un trait de braise aux jointures */
  c.strokeStyle='rgba(230,110,50,.55)';c.lineWidth=1.6;for(const [u,l,w] of D_){c.beginPath();c.moveTo(u-w*.7,-14);c.quadraticCurveTo(u,-18,u+w*.7,-14);c.stroke()}c.restore()}
 function monteCol(c,t,lt){DUST();const sec=reduce?0:choc(lt,A4.g1,.35)*7+choc(lt,A4.g2,.35)*9+choc(lt,I,.8)*20+choc(lt,I+.13,.3)*8+(lt<A4.g1?2.5*cl((lt-A4.pont)/1):0)+(lt>A4.cri&&lt<8.7?3.4:0),k=CAM4(lt);
  c.save();secoue(c,t,sec);cam(c,k.z,k.x,k.y);const devant=lt>A4.bond+.2,chaud=ez((lt-A4.pont)/3),wx=PX+G4(lt).dx,p=pose4(lt,t);p.dos=DEF.ailes(C4B,lt,{x:34,y:-238,k:.86});
  const d=()=>ombreVif(c,CX+p.rx*CS_,DECK+p.ry*CS_,CS_,p,t,{veines:lt>A4.cri&&lt<8.9?ez((lt-A4.cri)/.12)*(1-ez((lt-8.4)/.5)):0,yeux:p.yeux*ez((lt-A4.pont-.8)/.4)*(.35+.65*ez((lt-4.95)/.2))});
  pont(c,t,{lan:.9,x:wx,ix:lt>I?CX-BX:null,feu:lt>I?.75*chaud:0,sous:()=>{c.fillStyle=lg(c,0,60,0,400,[[0,'rgba(190,60,40,0)'],[1,'rgba(236,96,50,'+(.2+.4*chaud)+')']]);c.fillRect(XA,60,XB-XA,340);
    {const q=CK.S().br||(CK.S().br=DK.puff('255,150,104'));for(let i=0;i<6;i++){const u=(t*.13+i/6)%1,w=220+u*260;c.globalAlpha=.42*sin(u*PI)*chaud;c.drawImage(q,CX-150+i*56+sin(t*.7+i)*22-w/2,DECK+10-u*230,w,120)}c.globalAlpha=1}if(!reduce)LB.fx.braises(c,{n:16,life:2.6,rise:260,spread:330},t,CX,DECK-20,chaud,3.2,53);c.globalAlpha=1;if(!devant)d()}});
  sautille(c,[[A4.pont+.35,.7],[A4.pont+.8,.8],[A4.g1,1.1],[A4.g2,1.3],[I,2],[I+.13,1.2]],lt,30,930,DECK+6,40,9);
  const E={sol:DECK+6,om:'#38223e',cl:'#c08a88'};
  /* derrière le parapet, seules les mains le dépassent : elles mordent la pierre */
  if(!devant)for(const [at,Z,m] of [[A4.g1,ZH,-1],[A4.g2,ZN,1]])if(lt>at-.03&&lt<A4.bond+.1)griffe(c,CX+Z[0]*CS_,DECK+Z[1]*CS_-7-60*ez((lt-A4.bond)/.1),1.02,m,ez((lt-at+.03)/.07)-.5*ez((lt-A4.bond)/.1),reduce?0:choc(lt,A4.hisse+.15,.5)*1.5*sin(t*60)+sin(t*2.1+m)*.4);
  if(!devant)for(const [at,dx] of [[A4.g1,ZH[0]*CS_],[A4.g2,ZN[0]*CS_]]){CK.eclats(c,CX+dx,DECK-60,lt-at,12,at*53|0,{...E,sol:DECK-14,v:.6});DEF.heurt(c,DECK-12,CX+dx,lt-at,.9,at*31|0)}
  if(lt>I){const u=lt-I,o=ez(u/.12),f=1-.5*ez((u-1)/1.5);c.save();c.translate(CX-60,DECK+5);c.scale(1.25,1.15);FIS.forEach(P=>{c.globalAlpha=1;X.brisure(c,P,o,4.4,'#1c1026',1);c.globalAlpha=f;X.brisure(c,P,o*.9,2,'#e0582a',1);X.brisure(c,P,o*.8,.9,'#ffdc8c',1)});c.restore();c.globalAlpha=1}
  if(devant){const O=(x,rx,a,ry)=>{if(a<=.01)return;c.fillStyle='rgba(6,3,14,'+a+')';c.beginPath();c.ellipse(x,DECK+4,rx,ry,0,0,TAU);c.fill()},h=cl(1+p.ry/170);O(CX+p.rx*CS_,150,.42*h,13);if(p.ry>-2)for(const [f,y0] of [[p.F,-35.5],[p.P,-25]])O(Wd(f)[0]-8,54,.5*cl(1-(y0-f[1])/50),6)}
  ombreV(c,wx);const g4=G4(lt);veille(c,wx,lt,t,g4,77);
  if(devant)d();
  /* il a quitté le parapet : la pierre qu'il tenait part avec lui */
  CK.eclats(c,CX-110,DECK-20,lt-A4.bond-.08,14,71,{...E,vide:1});CK.eclats(c,CX+110,DECK-20,lt-A4.bond-.08,14,72,{...E,vide:1});
  if(lt>I){DEF.heurt(c,DECK,CX-150,lt-I,1.1,320);DEF.heurt(c,DECK,CX+50,lt-I-.02,2,330);CK.eclats(c,CX,DECK,lt-I,26,91,E);const bx=Wd([-252,0])[0],u=lt-I-.13;DEF.heurt(c,DECK,bx,u,1.2,120);FXN.eclats(c,bx,DECK-4,u,18,['#ffc15a','#ff7a2b','#8a6074'],330,83,DECK+8);DEF.heurt(c,DECK,CX+230,lt-I-.32,.7,340);DEF.heurt(c,DECK,CX+72,lt-I-.68,.8,341);DEF.heurt(c,DECK,CX-64,lt-9.06,.6,342)}
  /* le cri : la cendre et les étincelles partent de sa gueule jusqu'au Veilleur */
  const a=lt-A4.cri;if(a>0&&lt<9.4){const O=COLOSSE.os(p).T(-55,-203),gx=CX+O[0]*CS_,gy=DECK+O[1]*CS_,m=ez(a/.1)*(1-ez((lt-8.7)/.2));colGlow(c,gx,gy,150*m,'255,150,60',.4*m);DEF.rouleau(c,DECK,CX-70,a-.04,1.1,160,-1,1.3);if(!reduce){const q=rnd(41);for(let i=0;i<52;i++){const t0=q()*.9,w=q(),e=q(),k=q(),u=(a-t0)/(.5+.35*w);if(u<=0||u>=1)continue;const an=PI+(e-.42)*1.15,D_=u*(330+280*w),x=gx+cos(an)*D_,y=gy-sin(an)*D_*.55+u*u*(60+70*e),l=(18+34*w)*(1-u);c.globalAlpha=(1-u)*.9*Math.min(1,u*6);c.fillStyle=i%3?'rgba(206,150,146,.6)':k>.4?'#ff9a35':'#ffd98a';c.save();c.translate(x,y);c.rotate(Math.atan2(-sin(an)*.55+.2,cos(an)));c.beginPath();c.moveTo(-l,0);c.quadraticCurveTo(0,-1.8,l*.4,0);c.quadraticCurveTo(0,1.8,-l,0);c.fill();c.restore()}c.globalAlpha=1}}
  embers(c,t,50,380,580,H,470,37,cl((lt-A4.pont)/2));c.restore()}
 const CAM4=piste([[0,{z:1.32,x:470,y:300}],[A4.pont+.2,{z:1.3,x:460,y:300}],[A4.g1-.1,{z:1.36,x:560,y:302}],[A4.g2+.2,{z:1.36,x:590,y:300}],[5.35,{z:1.42,x:590,y:296}],[A4.bond,{z:1.3,x:570,y:290}],[A4.bond+.36,{z:1.03,x:486,y:264}],[I,{z:1.08,x:498,y:272}],[I+.3,{z:1.16,x:530,y:292}],[I+.8,{z:1.12,x:520,y:280}],[A4.cri+.14,{z:1.03,x:490,y:266}],[9.5,{z:1.1,x:510,y:272}]]);
 function passage(c,p,t,lt){CK.scene('i4');if(lt<A4.pont+.25)chaines(c,t,lt);const q=cl((lt-A4.pont)/.5);if(q>.5)monteCol(c,t,lt);if(q>0&&q<1)rect(c,XA,0,XB-XA,540,'rgba(12,5,22,'+(1-Math.abs(q-.5)*2)+')');vign(c,.5)}
 /* ---- 5 : face à face. Il avance d'un pas dans l'ombre ; le Veilleur lève sa lanterne et l'ombre recule ; le Colosse se protège, puis ouvre les ailes ---- */
 const M5={pas:1.75,arme:2.7,leve:3.2,garde:3.62,ouvre:4.25};
 const C5=piste([[0,{...BASE,hx:46,b:-.05,F:[-10,-35.5,0],P:[112,-25,0],H:[-94,-118],N:[154,-104],bt:[-70,-20],q:[196,-56,150,18,242,-26],te:-.1,yeux:1,wL:.36,wR:.36,pL:.42,pR:.42}],[.9,{hy:7,a:-.05,te:-.16}],
  [M5.pas-.5,{F:[-10,-35.5,0],hx:50,hy:2,te:-.06}],[M5.pas-.24,{F:[-36,-64,.1],hx:34,hy:-3,a:-.12}],[M5.pas,{F:[-56,-35.5,0]},'i'],[M5.pas+.08,{hx:20,hy:16,b:-.08,v:-.09,a:-.12,te:.06,H:[-122,-108],bt:[-70,-20]},'o'],[M5.pas+.18,{bt:[-104,-20]},'i'],[M5.pas+.3,{P:[112,-25,0],te:-.16}],[M5.pas+.52,{P:[88,-50,.1],hx:6}],[M5.pas+.74,{P:[66,-25,0],hx:0,hy:10,N:[120,-98]},'i'],[M5.arme,{hx:0,hy:5,b:-.05,v:-.06,a:-.08,te:-.08,H:[-138,-118],N:[114,-104],bt:[-112,-20],q:[150,-56,104,18,196,-26],yeux:1}],
  /* la lumière l'atteint : la tête se détourne, le bras monte devant les yeux */
  [M5.leve+.12,{hx:0,te:-.08,H:[-138,-118],wL:.36,wR:.36}],[M5.garde,{hx:16,hy:12,b:.04,v:.06,a:.12,te:-.34,ja:8,H:[-118,-262],hs:-1,hg:.6,N:[140,-136],no:.9,wL:.5,wR:.5,pL:.6,pR:.6,yeux:.2,bs:8,bt:[-116,-150],feu:1.3},'o'],[M5.garde+.3,{hx:14,hy:14,a:.1,te:-.3,H:[-120,-256],bt:[-122,-146]}],
  /* il baisse le bras et s'ouvre */
  [M5.ouvre+.1,{hx:-8,hy:22,b:-.08,v:-.08,a:-.11,te:.14,ja:12,H:[-178,-138],hg:1,N:[172,-150],no:1,wL:-.34,wR:-.3,pL:0,pR:0,bt:[-176,-20],bs:20,feu:1.6,foy:1.2,yeux:1,ca:.3,q:[156,-90,206,-80,264,-160]}],[5.1,{hx:-9,hy:23,te:.2,ja:9,wL:-.26,wR:-.22}],[5.9,{hx:-4,hy:14,b:-.06,v:-.06,a:-.08,te:.02,ja:3,H:[-158,-126],N:[142,-126],wL:-.02,wR:0,bt:[-140,-20],feu:1.2,ca:.1,q:[152,-66,150,-6,222,-60]}],[6.7,{hx:-6,hy:17,b:-.07,te:-.02,ja:5,H:[-152,-124],N:[134,-122],wL:.04,wR:.06}],[7.5,{hx:-3,hy:9,b:-.04,v:-.05,a:-.06,te:-.08,ja:1,H:[-146,-120],N:[124,-112],bt:[-126,-20],wL:.12,wR:.12,q:[150,-58,116,12,202,-32]}]]);
 const G5=piste([[0,{hx:28,hy:-94,sa:-1.5,le:.04,te:0,gl:.6,ca:.3,cu:0,ve:1.2}],[M5.pas,{hx:28,hy:-94,sa:-1.5,le:.04}],[M5.pas+.16,{hx:27,hy:-90,sa:-1.56,le:-.02,te:-.04},'o'],[M5.arme-.2,{hx:28,hy:-93,sa:-1.5,le:.02,gl:.55}],[M5.arme+.2,{hx:17,hy:-80,sa:-1.86,le:-.12,te:.06,gl:.4}],[M5.leve,{hx:38,hy:-116,sa:-1.08,le:.13,te:-.08,gl:1,ca:.9,cu:.1,ve:2.4},'i'],[M5.leve+.4,{hx:37,hy:-114,sa:-1.12,le:.1,ca:.6,ve:2.8}],[M5.ouvre+.1,{hx:35,hy:-110,sa:-1.2,le:.06,ca:.7,cu:0,ve:3}],[5.2,{hx:36,hy:-110,sa:-1.18,le:.07,ca:.4,ve:1.6}],[7.5,{hx:36,hy:-110,sa:-1.18,le:.07,gl:1,ca:.3,ve:1.2}]]);
 function face(c,p,t,lt){CK.scene('i5');const u=ez(lt/4.6),k=ez((lt-4.6)/3),z=lp(1.32,1.004,u)+.02*k,w=cl((lt-M5.leve+.02)/1.15),rev=ez(w),ve=ez((lt-A5.sort+.9)/.9)*.6,q=dresse(C5(lt),t),wx=PX-18,g=G5(lt),L=[wx+g.hx+cos(g.sa)*76,DECK+g.hy+sin(g.sa)*76],s=choc(lt,M5.pas,.4)*7+choc(lt,M5.pas+.74,.4)*8;q.dos=DEF.ailes(C5,lt,{x:34,y:-238,k:.86});
  c.save();secoue(c,t,s);cam(c,z,lp(570,480,u),lp(262,266,u));
  pont(c,t,{ix:CX-BX,lan:.45+.55*rev,x:wx,feu:.25+.2*rev,sous:()=>{c.fillStyle='rgba(28,8,30,'+.42*(1-rev)+')';c.fillRect(XA,0,XB-XA,540);c.fillStyle=lg(c,0,120,0,400,[[0,'rgba(200,70,46,0)'],[1,'rgba(236,96,50,.34)']]);c.fillRect(XA,120,XB-XA,280)}});
  if(rev<1){c.fillStyle='rgba(20,6,30,'+.34*(1-rev)+')';c.fillRect(XA,360,XB-XA,220)}sautille(c,[[M5.pas,1.2],[M5.pas+.74,1.3]],lt,30,930,DECK+6,40,9);
  {const O=(x,rx,a,ry)=>{c.fillStyle='rgba(6,3,14,'+a+')';c.beginPath();c.ellipse(x,DECK+4,rx,ry,0,0,TAU);c.fill()};O(CX+q.hx*CS_,150,.36,13);for(const [f,y0] of [[q.F,-35.5],[q.P,-25]])O(Wd(f)[0]-8,54,.5*cl(1-(y0-f[1])/50),6)}
  /* la lumière gagne de proche en proche ; son bord est une vague */
  const R=60+w*900,vague=w>0&&w<1?c=>{for(let i=0;i<=40;i++){const a=i/40*TAU,d=R*(1+.03*sin(a*7+t*3)+.02*sin(a*13-t*4));c.lineTo(L[0]+cos(a)*d,L[1]+sin(a)*d)}}:null;
  ombreVif(c,CX,DECK,CS_,q,t,{rev:w>=1?1:0,veines:w>=1?0:ve,vague,yeux:q.yeux});
  DEF.heurt(c,DECK,CX-64,lt-M5.pas,1.1,42);DEF.heurt(c,DECK,CX+66,lt-M5.pas-.74,1.2,43);
  ombreV(c,wx);{const e=ez((lt-M5.leve+.1)/.12)*(1-ez((lt-M5.leve-.5)/.7));if(e>0){colGlow(c,L[0],L[1],230*e,'255,214,130',.5*e)}}
  const r=veille(c,wx,lt,t,g,78);
  if(!reduce){const e=ez((lt-M5.leve+.55)/.4)*(1-ez((lt-M5.leve-.1)/.2));if(e>0)for(let i=0;i<7;i++){const a=i*TAU/7+t*2.2,v=(t*1.9+i/7)%1;X.ruban(c,q=>r.lx+cos(a+q*1.3)*(1-q)*62,q=>r.ly+sin(a+q*1.3)*(1-q)*62,Math.max(0,v-.3),v,.5*e*sin(PI*v),t*6)}
   /* des grains de lumière partent avec la vague */
   const b=lt-M5.leve;if(b>0&&b<1.6){const q=rnd(73);for(let i=0;i<40;i++){const a=-.95+q()*1.5,d=q(),k=q(),u=(b-d*.35)/(.8+k*.5);if(u<=0||u>=1)continue;const D_=(1-Math.pow(1-u,2))*(260+380*k);c.fillStyle='rgba(255,'+(214+k*30|0)+',150,'+.9*(1-u)+')';c.beginPath();c.arc(L[0]+cos(a)*D_,L[1]+sin(a)*D_+u*u*40,(1+2.2*k)*(1-u*.5),0,TAU);c.fill()}}}
  embers(c,t,40,40,880,H,420,43);c.restore();vign(c,.5);
  const a=ez((lt-A5.titre)/1);if(a>0)rect(c,XA,0,XB-XA,230,lg(c,0,0,0,230,[[0,`rgba(6,5,16,${.85*a})`],[1,'rgba(6,5,16,0)']]));
  LB.title(c,lt,A5.titre,{col:LB.CH_COL[1],sub:_('CHAPTER I · EMBER BRIDGE','CHAPITRE I · EMBER BRIDGE')})}
 return[mont,vallee,veilleur,passage,face]})();
