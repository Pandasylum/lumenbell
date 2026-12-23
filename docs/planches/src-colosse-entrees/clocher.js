/* ===== entrée de la phase III : sa silhouette passe devant la lune, son ombre grandit sur la neige, il s'écrase genou et poing au sol ; le choc fait sonner la cloche ; il relève la tête, se redresse et rugit.
   Repère : pieds au repos, dalles à 0 ; ry : hauteur du corps entier. ===== */
const E3={noir:.45,vol:[.12,1.5],ombre:1.12,voitH:1.12,choc:1.98,queue:2.3,tete:2.72,voit:2.94,pousse:3.12,pied:3.46,dresse:3.66,cri:4.1,finCri:5.2,garde:5.86,fin:6.1};
const ENT3=(()=>{const T=E3,{X,ez,cl,lerp,choc,TAU,sin,cos,cadre,ailes}=DEF,D=DECK,X0=BX+C3X,S=C3,PI=Math.PI,NEI=['#5a5688','#8f8abb'],PIER=['#8d90bc','#5d6092','#3c3a68','#d5dcf6'],Wd=q=>[X0+q[0]*S,D+q[1]*S];
 const rouleau=(c,x,u,k,sd,sens,du)=>DEF.rouleau(c,D,x,u,k,sd,sens,du,NEI);
 function heurt(c,x,u,k,sd,sens){if(u<0||u>2)return;k3pas(c,x,u,Math.min(1.35,1.1*k),sd);rouleau(c,x,u,k,sd,sens);if(k>1.5)rouleau(c,x,u-.09,k*1.25,sd+5,sens,1.5)}
 const CORPS=piste([
  /* la chute : ramassé, un poing armé, puis le genou et le poing frappent ensemble ; le corps s'écrase dessus et remonte un peu */
  [0,{hx:0,hy:30,b:-.12,v:-.1,a:-.14,te:.1,ja:10,el:1}],[T.choc-.1,{hx:4,hy:26,b:-.16,v:-.12,a:-.16,te:.16,ja:14}],[T.choc,{hx:0,hy:58,b:-.16,v:-.14,a:-.14,te:.12,ja:12},'i'],[T.choc+.1,{hx:-6,hy:76,b:-.27,v:-.2,a:-.24,te:-.2,ja:4},'o'],[T.choc+.34,{hx:-2,hy:66,b:-.2,v:-.16,a:-.18,te:-.24,ja:3}],[T.tete-.14,{hx:-3,hy:69,b:-.22,v:-.18,a:-.2,te:-.3,ja:2}],
  /* la tête d'abord, les yeux s'allument ; il pousse sur le poing, pose le pied, déplie le dos */
  [T.voit,{hx:-4,hy:66,b:-.19,v:-.15,a:-.14,te:.14,ja:6}],[T.pousse,{hx:-10,hy:70,b:-.23,v:-.18,a:-.18,te:.12,ja:8}],[T.pied-.12,{hx:-8,hy:40,b:-.18,v:-.15,a:-.13,te:.04,ja:5}],[T.pied+.05,{hx:4,hy:34,b:-.14,v:-.14,a:-.14,te:.02,ja:6}],[T.dresse+.1,{hx:8,hy:8,b:.03,v:.05,a:.08,te:-.14,ja:2}],
  [T.cri-.05,{hx:14,hy:12,b:.08,v:.12,a:.22,te:-.24,ja:3}],[T.cri+.11,{hx:-14,hy:28,b:-.11,v:-.1,a:-.14,te:.34,ja:20},'o'],[T.cri+.5,{hx:-15,hy:29,b:-.12,v:-.11,a:-.15,te:.46,ja:20}],[T.cri+.8,{te:.34,b:-.1}],[T.finCri,{hx:-10,hy:24,b:-.09,v:-.09,a:-.12,te:.3,ja:17}],[T.garde,{hx:0,hy:2,b:0,v:-.01,a:-.01,te:0,ja:0}],
  /* pieds, genou : posés, ils ne glissent pas */
  [0,{F:[-70,-56,-.4],P:[70,-60,-.7],kf:[0,0,0],kn:[50,-33,0]}],[T.choc-.08,{F:[-84,-48,-.2],P:[88,-54,-.9],kn:[50,-33,0]}],[T.choc,{F:[-88,-35.5,0],P:[92,-44,-1.02],kn:[50,-33,1]},'i'],[T.pied-.3,{P:[92,-44,-1.02],kn:[50,-33,1]}],[T.pied-.12,{P:[84,-56,-.4],kn:[60,-60,.3]}],[T.pied,{P:[66,-25,0],kn:[70,-80,0]},'i'],
  [T.finCri+.12,{F:[-88,-35.5,0]}],[T.finCri+.28,{F:[-72,-52,-.1]}],[T.finCri+.44,{F:[-56,-35.5,0]},'i'],
  /* main lointaine : c'est le poing qui frappe les dalles */
  [0,{H:[-96,-250],hg:1,ho:.15,hs:-1}],[T.choc-.16,{H:[-120,-262]}],[T.choc,{H:[-158,-18]},'i'],[T.pousse,{H:[-158,-18],hg:1,ho:.15}],[T.pied-.1,{H:[-158,-22],hg:.4}],[T.pied+.08,{H:[-152,-70],hg:0,ho:.5}],[T.dresse+.16,{H:[-116,-136],ho:.2}],[T.cri+.11,{H:[-196,-176],ho:1},'o'],[T.cri+.5,{H:[-190,-166],ho:1}],[T.finCri,{H:[-182,-152],ho:.9}],[T.garde,{H:[-132,-118],ho:.6}],
  /* main proche : jetée en arrière pour l'équilibre, puis sur la cuisse */
  [0,{N:[150,-210],ng:0,no:1,ns:-1}],[T.choc-.06,{N:[172,-236],no:1}],[T.choc+.1,{N:[178,-126],no:.9},'o'],[T.choc+.4,{N:[156,-150],no:.8}],[T.tete,{N:[150,-134],no:.6}],[T.pousse,{N:[132,-96],no:.5}],[T.pied,{N:[122,-104],no:.5}],[T.dresse+.16,{N:[108,-138],no:.2}],[T.cri+.11,{N:[196,-200],no:1},'o'],[T.cri+.5,{N:[190,-186],no:1}],[T.finCri,{N:[180,-168],no:.9}],[T.garde,{N:[116,-100],no:.6}],
  [0,{pl:.2,pr:-.2}],[T.choc+.1,{pl:.42,pr:-.36},'o'],[T.choc+.5,{pl:.06,pr:-.04}],[T.pousse,{pl:.1,pr:-.06}],[T.dresse,{pl:-.05,pr:.06}],[T.cri+.11,{pl:.36,pr:-.34},'o'],[T.garde,{pl:0,pr:0}],
  /* ailes : dressées par la chute, elles claquent au sol, retombent, puis se rouvrent avec le cri */
  [0,{wL:-.7,wR:-.7,pL:.2,pR:.2}],[T.choc-.04,{wL:-.82,wR:-.8,pL:.12,pR:.12}],[T.choc+.16,{wL:.12,wR:.16,pL:.04,pR:.04},'o'],[T.choc+.5,{wL:-.16,wR:-.12,pL:.16,pR:.16}],[T.tete,{wL:.02,wR:.06,pL:.3,pR:.3}],[T.pied,{wL:.1,wR:.1,pL:.34,pR:.34}],[T.dresse+.2,{wL:.44,wR:.44,pL:.6,pR:.6}],[T.cri+.11,{wL:-.52,wR:-.46,pL:0,pR:0},'o'],[T.cri+.4,{wL:-.34,wR:-.3}],[T.cri+.72,{wL:-.46,wR:-.4}],[T.finCri,{wL:-.34,wR:-.3}],[T.garde,{wL:.14,wR:.14}],
  /* queue : en l'air derrière lui, elle retombe la dernière */
  [0,{q:[110,-130,150,-210,210,-280]}],[T.choc,{q:[130,-130,190,-190,250,-250]}],[T.queue,{q:[128,-42,150,12,250,-10]},'i'],[T.queue+.1,{q:[130,-54,154,-4,248,-34]},'o'],[T.queue+.22,{q:[128,-42,150,12,250,-10]},'i'],[T.pied,{q:[140,-52,140,12,226,-20]}],[T.dresse+.1,{q:[150,-60,120,6,196,-48]}],[T.cri+.24,{q:[156,-110,214,-120,262,-216]},'o'],[T.finCri,{q:[156,-88,204,-70,262,-150]}],[T.garde,{q:[150,-56,104,18,196,-26]}],
  /* feu : couché par la chute, étouffé par le choc, il reprend avec le regard */
  [0,{feu:1.2,foy:.9,ca:.3,ra:.1,rl:0,yeux:.6,clos:0,sou:1}],[T.choc,{feu:1.3}],[T.choc+.16,{feu:.5,ca:.7,yeux:0},'o'],[T.tete-.1,{feu:.5,ca:.2,ra:0,foy:.7,yeux:0}],[T.voit,{feu:1.1,yeux:1,foy:1},'o'],[T.dresse+.16,{feu:.8,foy:1.25,yeux:.8,ca:.2}],[T.cri+.1,{feu:1.75,foy:1.3,yeux:1,ca:.75,ra:.3},'o'],[T.finCri,{feu:1.5,ca:.5,ra:.15}],[T.garde,{feu:1,foy:.8,yeux:.2,ca:0,ra:0}]]);
 const CAM=piste([[0,{z:1.1,x:600,y:232}],[1.2,{z:1.1,x:580,y:236}],[T.choc-.1,{z:1.06,x:540,y:266}],[T.choc+.2,{z:1.12,x:556,y:290}],[T.tete,{z:1.2,x:570,y:296}],[T.voit+.2,{z:1.22,x:572,y:292}],[T.dresse,{z:1.1,x:520,y:274}],[T.cri+.12,{z:1.01,x:484,y:268}],[T.finCri,{z:1.04,x:498,y:268}],[T.fin,{z:1,x:480,y:270}]]),SEC=[[T.choc,22,.6],[T.queue,6,.22],[T.pied,8,.25],[T.cri+.04,10,.9]];
 function pose(t){const p=CORPS(t),d=Math.max(0,T.choc-t);p.rx=110*d;p.ry=-1500*d-500*d*d;p.t=t;p.brise=0;p.dosM=1;if(R.bl)p.bl=R.bl;if(p.ry<-2)p.bas=1e9;if(t>T.cri&&t<T.finCri){const k=ez((t-T.cri)/.1)*(1-ez((t-T.finCri+.2)/.2)),w=reduce?0:sin(t*47)*1.6*k;p.te+=w*.012;p.H[0]+=w;p.N[1]+=w*1.4;p.ja+=w}return p}
 /* ---- la silhouette : le vrai corps, en petit, d'une seule teinte ; deux coups d'ailes devant la lune ---- */
 const VOL=piste([[0,{hx:0,hy:0,b:-.34,v:-.1,a:-.08,te:.5,ja:6,el:1,F:[-40,-22,-1],P:[60,-14,-1],kf:[0,0,0],kn:[0,0,0],H:[-150,-120],hg:0,ho:.7,hs:-1,N:[130,-110],ng:0,no:.7,ns:-1,pl:0,pr:0,q:[90,-20,130,60,190,100],feu:1.2,foy:1,ca:.5,ra:0,rl:0,yeux:1,clos:0,sou:1,pL:0,pR:0,wL:-.5,wR:-.5}],[.42,{wL:-.66,wR:-.62}],[.62,{wL:.5,wR:.46},'i'],[.96,{wL:-.6,wR:-.56}],[1.16,{wL:.5,wR:.46},'i'],[1.5,{wL:-.4,wR:-.4}]]);
 let sil=null;LB.mem.onLost(()=>sil=null);
 function silhouette(c,t){const u=(t-T.vol[0])/(T.vol[1]-T.vol[0]);if(u<=0||u>=1)return;const e=u*u*.45+u*.55,x=lerp(856,560,u)+40*sin(u*PI),y=lerp(430,-150,e)+10*choc(t,.62,.4,.08),k=lerp(.2,.42,e),w=620,h=560,r=.62*Math.min(1.6,dpr);
  sil=sil||document.createElement('canvas');const W_=Math.ceil(w*r),H_=Math.ceil(h*r);if(sil.width!==W_||sil.height!==H_){sil.width=W_;sil.height=H_}const s=sil.getContext('2d');s.setTransform(1,0,0,1,0,0);s.globalCompositeOperation='source-over';s.clearRect(0,0,W_,H_);s.setTransform(r,0,0,r,w/2*r,(h-110)*r);
  const p=VOL(t);p.t=t;p.brise=0;p.dosM=1;p.bas=1e9;p.dos=ailes(VOL,t,{x:40,y:-240,k:.95});COLOSSE.vif(s,p);s.setTransform(1,0,0,1,0,0);s.globalCompositeOperation='source-atop';s.fillStyle='rgba(24,17,56,'+lerp(.93,.7,e)+')';s.fillRect(0,0,W_,H_);
  c.save();c.beginPath();c.rect(-140,-40,1240,374);c.clip();c.translate(x,y);c.drawImage(sil,-w/2*k,-(h-110)*k,w*k,h*k);
  c.restore()}
 /* ---- le Veilleur : il suit l'ombre des yeux, se campe, encaisse le choc, puis le cri ---- */
 const RP=[...LB.WATCHER_REST.hand,LB.WATCHER_REST.sa],GEST=piste([[0,{hx:28,hy:-94,sa:-1.5,le:0,gl:.7,ca:.2,cu:0,ve:1,dx:0}],[T.voitH,{hx:28,hy:-94,sa:-1.5,le:0,gl:.7}],[T.voitH+.24,{hx:32,hy:-112,sa:-1.35,le:-.1,gl:1}],[T.choc-.12,{hx:26,hy:-96,sa:-1.55,le:-.02,dx:0}],[T.choc+.05,{le:0,ca:.4,ve:1.4,dx:0}],[T.choc+.22,{hx:18,hy:-82,sa:-1.75,le:.22,ca:1.5,cu:.35,ve:5,dx:-22},'o'],[T.choc+.62,{hx:20,hy:-84,sa:-1.7,le:.18,ca:1.2,cu:.1,ve:3.6,dx:-26}],[T.tete,{hx:28,hy:-94,sa:-1.5,le:.02,ca:.3,cu:0,ve:1.2,dx:-26}],[T.pousse,{hx:32,hy:-104,sa:-1.3,le:.04,gl:1}],[T.cri+.06,{hx:28,hy:-94,sa:-1.5,le:.04,ca:.4,ve:1.4,dx:-26}],[T.cri+.24,{hx:20,hy:-84,sa:-1.7,le:.2,ca:1.5,ve:5,dx:-34},'o'],[T.finCri-.1,{hx:22,hy:-86,sa:-1.66,le:.18,ca:1.4,ve:4.4,dx:-38}],[T.garde-.04,{hx:RP[0],hy:RP[1],sa:RP[2],le:0,gl:.7,ca:.2,ve:1,dx:0}],[T.fin,{dx:0}]]);
 const ARR=1.3;
 function heros(c,t){const N=LB.watcherTour(1),pas=t<ARR||t>T.finCri+.05&&t<T.garde-.04,g=GEST(t),x=t<ARR?lerp(-60,PX,cl(t/ARR)):PX+g.dx;c.fillStyle='rgba(3,2,10,.5)';c.beginPath();c.ellipse(x,D+4,34,5,0,0,TAU);c.fill();LB.drawWatcherTour(c,x,D,1,N,pas?'walk':'idle',t,pas?{glow:.8,lit:1,id:45}:{sy:1,rot:0,glow:g.gl,id:45,lit:true,breath:true,hand:[g.hx,g.hy],sa:g.sa,L:76,anim:{lean:g.le,cape:g.ca,capeUp:g.cu,vent:g.ve}})}
 /* neige et poudre soufflées au ras du sol, jusqu'au Veilleur */
 function rafale(c,t0,t,x0,n,sd){const u=(t-t0)/1.05;if(u<=0||u>=1||reduce)return;const q=k3rnd(sd);for(let i=0;i<n;i++){const d=q()*.35,v=cl((u-d)/(1-d)),y0=q(),w=q(),s=i%5?-1:1;if(v<=0||v>=1)continue;const e=1-Math.pow(1-v,1.8),x=x0+s*e*(340+280*w),y=D-6-y0*120*Math.sqrt(v)-w*12,a=(1-v)*.62,l=(12+22*w)*(1-v)+3;c.fillStyle=i%3?'rgba(226,224,250,'+a+')':'rgba(150,146,196,'+a+')';c.beginPath();c.ellipse(x,y,l,1.6+1.8*w,-s*.06,0,TAU);c.fill()}}
 /* la neige du sol jaillit en couronne à l'impact, puis retombe */
 function gerbeN(c,x,u){if(u<=0||u>1.5)return;const q=k3rnd(612);for(let i=0;i<90;i++){const a=-PI/2+(q()-.5)*2.5,v=220+420*q(),r=1.6+q()*4.2,f=q(),px=x+(q()-.5)*150+cos(a)*v*u*.8,py=D+4+sin(a)*v*u+430*u*u;if(py>D+20)continue;c.fillStyle=f>.82?'#5d6092':f>.3?'rgba(232,232,254,'+(1-u*.5)+')':'rgba(178,176,220,'+(1-u*.5)+')';c.beginPath();c.ellipse(px,py,r*(1-u*.3),r*(1-u*.3)*.8,a,0,TAU);c.fill()}}
 function souffle(c,g,t){const a=t-T.cri;if(a<0||t>T.finCri+.5||reduce)return;const q=k3rnd(47);for(let i=0;i<48;i++){const t0=q()*1.1,w=q(),e=q(),z=q(),u=(a-t0)/(.5+.35*w);if(u<=0||u>=1)continue;const an=PI+(e-.42)*1.15,d=u*(340+270*w),x=g[0]+cos(an)*d,y=g[1]-sin(an)*d*.55+u*u*(60+70*e),l=(18+34*w)*(1-u),dx=cos(an),dy=-sin(an)*.55+.2;c.globalAlpha=(1-u)*.9*Math.min(1,u*6);c.fillStyle=i%3?'rgba(214,210,246,.6)':z>.4?'#ff9a35':'#ffd98a';c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));c.beginPath();c.moveTo(-l,0);c.quadraticCurveTo(0,-1.8-(i%3?1.4:0),l*.4,0);c.quadraticCurveTo(0,1.8+(i%3?1.4:0),-l,0);c.fill();c.restore()}c.globalAlpha=1}
 /* ce que le choc décroche du beffroi */
 function chuteNeige(c,t0,t,n,sd,k){const u0=t-t0;if(u0<0||u0>1.9)return;const q=k3rnd(sd);for(let i=0;i<n;i++){const x=300+q()*262,y0=108+q()*14,d=q()*.5,z=(1.1+q()*2.6)*k,w=q(),u=u0-d;if(u<0)continue;const y=y0+290*u*u*(.6+w*.5);if(y>D+w*22)continue;c.fillStyle=i%4?'rgba(232,230,252,.9)':'#4d4a7c';c.beginPath();c.ellipse(x+sin(u*5+i)*4,y,z,z*(i%4?1.5:.9),0,0,TAU);c.fill()}}
 const FIS=[[[0,0],[-40,4],[-74,-3],[-126,5]],[[0,0],[34,6],[66,1],[112,8]],[[0,0],[-18,11],[-48,17],[-72,27]],[[0,0],[22,10],[42,22],[84,27]],[[0,0],[-4,14],[8,26]]];
 function scene(c,t){const sv=[R.bx,R.time,R.bellAt,R.bellA];R.time=t;R.bellAt=t>T.choc?T.choc:null;R.bellA=.42;const p=pose(t),tm=reduce?0:t;c.save();cadre(c,t,CAM,SEC);R.bx=4000;BEL3.draw(c,tm);R.bx=BX;
  silhouette(c,t);
  /* l'ombre : elle vient sur la neige, se resserre et noircit jusqu'au choc */
  const O=(x,rx,a,ry)=>{if(a<=.01)return;c.fillStyle='rgba(3,2,10,'+a+')';c.beginPath();c.ellipse(x,D+4,rx,ry,0,0,TAU);c.fill()};
  if(t<T.choc){const k=ez((t-T.ombre)/(T.choc-T.ombre));O(X0+300*(1-ez((t-T.ombre)/.62)),lerp(210,132,k),.16*ez((t-T.ombre)/.2)+.5*k,lerp(20,14,k))}else{O(X0+p.hx*S,146,.42,14);[[p.F,-35.5],[p.P,-25]].forEach(([f,y0])=>O(Wd(f)[0]-8,54,.5*cl(1-(y0-f[1])/50),6));O(Wd(p.H)[0],30,.5*cl(1+(p.H[1]+18)/110),6)}
  if(t>T.choc){const u=t-T.choc,o=ez(u/.12),f=1-ez((u-2.6)/1.2);c.save();c.translate(X0-60*S,D+4);FIS.forEach(P=>{c.globalAlpha=f;X.brisure(c,P,o,3.8,'#15102e',1);c.globalAlpha=f*(1-ez(u/1.3));X.brisure(c,P,o*.8,1.3,'#ffa85a',1)});c.restore()}
  let g=null;if(t>T.choc-.36){p.dos=ailes(CORPS,t,{x:34,y:-238,k:.67});c.save();c.translate(X0+p.rx*S,D+p.ry*S);c.scale(S,S);
   /* l'air s'enflamme sous lui pendant la chute */
   g=COLOSSE.vif(c,p);c.restore();if(t<T.choc){const q=k3rnd(90),y=D+p.ry*S;for(let i=0;i<16;i++){const x=X0+p.rx*S-120+q()*240,l=80+150*q(),y1=y-210-q()*120;FXN.fuseau(c,x,y1,x+5,y1-l,2.4+2*q(),i%3?'#c9c6ee':'#ffb066')}}}
  chuteNeige(c,T.choc+.02,t,60,530,1.15);if(t>T.cri)chuteNeige(c,T.cri+.05,t,26,531,.9);
  heros(c,t);BEL3.fanal(c);
  /* le choc, la cloche qui répond */
  heurt(c,X0-150*S,t-T.choc,.8,320);heurt(c,X0+50*S,t-T.choc-.02,1.7,330);gerbeN(c,X0-40,t-T.choc);rafale(c,T.choc+.04,t,X0-120,54,61);FXN.eclats(c,X0-60,D-4,t-T.choc,28,PIER,430,331,D+8);
  {const u=t-T.choc-.12;if(u>0&&u<2){c.globalAlpha=.6;for(let i=0;i<2;i++){const v=(u-i*.32)/1.05,r=46+v*170;if(v>0&&v<1)X.onde(c,BELL[0],BELL[1]+60,r,r,v,9,K3SON,i*1.6)}c.globalAlpha=1}}
  heurt(c,X0+230*S,t-T.queue,.8,340);heurt(c,X0+66*S,t-T.pied,.9,341);heurt(c,X0-56*S,t-T.finCri-.44,.32,342);
  if(g){const gu=[X0+(p.rx+g.gueule[0])*S,D+(p.ry+g.gueule[1])*S];
   if(t>T.cri&&t<T.finCri+.2){const m=ez((t-T.cri)/.1)*(1-ez((t-T.finCri)/.2));colGlow(c,gu[0],gu[1],150*m,'255,150,60',.45*m)}if(t>T.cri)rouleau(c,X0-60*S,t-T.cri-.04,1.1,360,-1,1.3);souffle(c,gu,t)}
  c.restore();BEL3.neige(c,tm);BEL3.vig(c);
  if(t<T.noir){c.fillStyle='rgba(0,0,0,'+(1-ez(t/T.noir))+')';c.fillRect(-130,0,1220,540)}
  const reste=T.fin-t;LB.scene.plan(c,[1,480,270,0],reste/LB.SCENE_T.efface);LB.scene.nom(c,t-T.cri,LORE[3].eye,CHAPTER.boss(),CHAPTER.color,reste);[R.bx,R.time,R.bellAt,R.bellA]=sv}
 return{render(c,t){c.setTransform(dpr,0,0,dpr,0,0);c.save();scene(c,Math.min(t,T.fin));c.restore()},duree:T.fin,CORPS}})();
