/* ===== fin de la phase I (planche docs/planches/c1-colosse-defaites.html) : il brise le pont, le pont cède sous lui, il s'accroche au bord, regarde le Veilleur, et lâche. Repère : pieds au repos, dalles à 0. ===== */
const FP={tir:.6,coup:.8,pas:1.12,fini:1.4,genou:1.74,regard:2.2,prend:2.52,arme:2.96,frappe:3.2,cede:3.4,glisse:3.6,prise:3.84,oeil:4.12,lache:4.62,fond:5.12,court:4.62,saut:4.98,noir:[5.45,6],fin:6.1};
const PONT=(()=>{const T=FP,{X,ez,cl,lerp,choc,TAU,sin,cos,mix,cadre,ailes,charge,rayon,gicle,jaillit,fumee,rouleau,heurt,noir,PIER,EB}=DEF,D=DECK,X0=BX+COL_V.ox,S=COL_S,Wd=q=>[X0+q[0]*S,D+q[1]*S];
 const CORPS=piste([
  /* bassin, tronc, tête : il arme sa boule, le rayon le cueille, il recule, plie, se redresse sur sa masse, frappe, tombe avec le pont */
  [0,{hx:0,hy:2,b:-.015,v:-.027,a:-.028,te:-.2,ja:0,el:1}],[.52,{hx:14,hy:10,b:.03,v:.04,a:.1,te:-.14,ja:8}],[T.coup-.01,{hx:0,hy:12,b:-.05,v:-.05,a:-.08,te:-.12,ja:14}],
  [T.coup+.1,{hx:28,hy:6,b:-.15,v:-.12,a:-.12,te:-.3,ja:18},'o'],[1.12,{hx:44,hy:14,b:.06,v:.1,a:.16,te:.4,ja:18}],[T.fini,{hx:54,hy:12,b:.1,v:.12,a:.18,te:.5,ja:17}],
  [1.56,{hx:48,hy:26,b:-.02,v:-.06,a:-.08,te:.12,ja:10}],[T.genou,{hx:42,hy:60,b:-.12,v:-.08,a:-.08,te:.14},'i'],[T.genou+.13,{hy:67,b:-.17,v:-.17,a:-.24,te:-.32,ja:13},'o'],
  [2.04,{hx:42,hy:63,b:-.15,v:-.14,a:-.2,te:-.4,ja:5}],[T.regard,{hx:40,hy:61,b:-.12,v:-.08,a:-.1,te:.06,ja:3}],[T.prend-.02,{hx:42,hy:60,b:-.08,v:-.04,a:0,te:-.02,ja:6}],
  [2.76,{hx:44,hy:36,b:-.02,v:.02,a:.08,te:.02,ja:12}],[T.arme,{hx:46,hy:10,b:.08,v:.1,a:.18,te:-.06,ja:20}],[3.03,{hx:44,hy:10,b:.08,v:.11,a:.2,te:-.08,ja:20}],
  [T.frappe,{hx:22,hy:36,b:-.22,v:-.2,a:-.26,te:.12,ja:16},'i'],[T.frappe+.08,{hx:20,hy:42,b:-.25,v:-.22,a:-.28,te:-.02},'o'],[T.cede,{hx:16,hy:42,b:-.24,v:-.2,a:-.24,te:-.12,ja:9}],
  [T.glisse,{hx:-14,hy:82,b:-.34,v:-.24,a:-.2,te:.24,ja:18}],[T.prise,{hx:-84,hy:232,b:-.16,v:-.12,a:-.1,te:.2,ja:16},'i'],[T.prise+.12,{hx:-104,hy:262,b:.06,v:.04,a:.06,te:-.1,ja:10},'o'],
  [T.oeil,{hx:-96,hy:250,b:-.04,v:-.04,a:-.06,te:.1,ja:6}],[T.lache-.14,{hx:-98,hy:248,b:-.02,v:-.04,a:-.06,te:.04,ja:4}],[T.lache,{hx:-98,hy:251,b:-.02,v:-.03,a:-.04,te:.12,ja:2}],[T.fond,{hx:-112,hy:640,b:.08,v:.06,a:.08,te:.3},'i'],
  /* pieds et genoux */
  [0,{F:[-56,-35.5,0],P:[66,-25,0],kf:[0,0,0],kn:[92,-33,0]}],[T.coup+.04,{F:[-56,-35.5,0]}],[T.fini,{F:[-34,-35.5,0]},'o'],[.94,{P:[66,-25,0]}],[T.pas-.08,{P:[96,-50,-.35]}],[T.pas+.06,{P:[120,-25,0]},'i'],
  [1.52,{P:[120,-25,0]}],[T.genou,{P:[134,-44,-1.02],kn:[92,-33,1]},'i'],[2.6,{P:[134,-44,-1.02],kn:[92,-33,1]}],[2.78,{P:[126,-34,-.4],kn:[88,-60,.3]}],[2.88,{P:[120,-25,0],kn:[88,-80,0]}],
  [2.96,{F:[-34,-35.5,0]}],[3.06,{F:[-52,-62,-.25]}],[T.frappe-.03,{F:[-70,-35.5,0]},'i'],[T.cede-.04,{F:[-70,-35.5,0]}],[T.glisse,{F:[-52,46,.5]},'i'],[T.prise,{F:[-120,190,.3]}],[T.prise+.2,{F:[-150,206,.2]}],[T.oeil,{F:[-128,214,.2]}],[T.fond,{F:[-140,590,-.2]},'i'],
  [T.frappe,{P:[120,-25,0],kn:[52,-33,0]}],[T.cede+.02,{P:[116,-30,-.2],kn:[52,-33,.1]}],[T.glisse,{P:[92,-44,-1.02],kn:[44,-30,1]},'i'],[T.glisse+.1,{P:[60,-30,-1.2],kn:[14,-14,1]}],[T.prise,{P:[-10,170,-.5],kn:[-30,90,0]},'i'],[T.prise+.2,{P:[-30,210,-.3]}],[T.oeil,{P:[-10,216,-.3]}],[T.fond,{P:[-20,590,-.6]},'i'],
  /* main lointaine : la chaîne, le poing au sol, le manche, le bord du pont */
  [0,{H:[-138,-118],hg:1,ho:.4,hs:-1}],[.5,{H:[-66,-268]}],[T.coup-.02,{H:[-120,-272]}],[T.coup+.12,{H:[-178,-206],hg:.2,ho:.9},'o'],[1.12,{H:[-160,-196],hg:0,ho:1}],[T.fini,{H:[-150,-216],ho:1}],[1.6,{H:[-120,-110],ho:.6}],[T.genou+.02,{H:[-92,-32],hg:.7,ho:.3},'i'],[T.genou+.14,{H:[-88,-25],hg:1},'o'],
  [T.prend,{H:[-88,-25],hg:1}],[2.74,{H:[-86,-100],hg:.4,ho:.6}],[T.cede,{hg:1,ho:.2}],[T.cede+.08,{hg:0,ho:1,H:[-128,-110]}],[T.glisse,{H:[-198,-130],ho:1}],[T.prise-.05,{H:[-226,-10],ho:.9},'i'],[T.prise,{ho:.35,hg:.25}],
  [T.lache-.1,{H:[-226,-9],ho:.45,hg:.1}],[T.lache+.04,{H:[-224,-16],ho:1,hg:0},'o'],[0,{hak:0}],[T.prise-.12,{hak:0}],[T.prise,{hak:1}],[T.lache-.02,{hak:1}],[T.lache+.16,{hak:0}],[T.lache+.16,{H:[-222,-2]}],[T.fond,{H:[-196,300]},'i'],
  /* main proche */
  [0,{N:[112,-104],ng:0,no:.4,ns:-1}],[.5,{N:[132,-122],no:.6}],[T.coup-.02,{N:[122,-112]}],[T.coup+.12,{N:[90,-190],no:1},'o'],[1.12,{N:[184,-196],no:1}],[T.fini,{N:[196,-190],no:1}],[1.6,{N:[170,-104],no:.5}],[T.genou+.04,{N:[132,-84],no:.3}],[T.genou+.16,{N:[122,-66]},'o'],[2.06,{N:[122,-68],no:.3}],
  [2.3,{N:[176,-150],no:.7}],[T.prend-.06,{N:[146,-256],no:1,ng:0}],[T.prend,{N:[140,-262],ng:1,no:.2}],[2.7,{N:[152,-296]}],[T.arme,{N:[92,-322]}],[3.03,{N:[94,-324]}],[T.frappe,{N:[28,-150]},'i'],[T.cede,{N:[26,-146]}],[T.glisse,{N:[40,-118]}],[T.prise,{N:[24,70]},'i'],[T.prise+.16,{N:[34,96]},'o'],[T.oeil,{N:[22,92]}],[T.lache,{N:[22,92]}],[T.fond,{N:[30,420]},'i'],
  /* la masse : angle, prise (distance de la main proche à la tête) */
  [T.prend,{ma:-62*Math.PI/180-.1,mg:50}],[2.7,{ma:-1.35,mg:96}],[T.arme,{ma:.12,mg:140}],[3.04,{ma:.16,mg:144}],[T.frappe,{ma:-3.83,mg:190},'i'],[T.cede,{ma:-3.83,mg:190}],[T.glisse,{ma:-3.95,mg:180}],[T.prise,{ma:-4.5,mg:150}],[T.fond,{ma:-4.8,mg:150}],
  [T.arme-.14,{deux:0}],[3.04,{deux:1}],[T.cede,{deux:1}],[T.cede+.1,{deux:0}],
  /* la boule : au poing, elle part avec le coup, puis pend à la hanche */
  [0,{bo:1,bt:[-112,-20],bs:30}],[.3,{bt:[-104,-62],bs:20}],[.52,{bt:[4,-330],bs:-10}],[T.coup,{bt:[-120,-376],bs:-20}],[T.coup+.18,{bt:[-206,-336],bs:0}],[T.coup+.2,{bo:1}],[1.24,{bt:[-190,-90],bs:20,bo:.75},'i'],[1.42,{bt:[-120,-30],bo:.2}],[1.56,{bt:[-60,-24],bo:0}],[0,{bas:-20}],[T.cede,{bas:-20}],[T.prise,{bas:420}],[T.fond,{bas:900}],
  /* épaulières, queue, ailes */
  [0,{pl:0,pr:0}],[.5,{pl:.3}],[T.coup+.1,{pl:.3,pr:.2},'o'],[T.fini,{pl:.22,pr:-.24}],[T.genou+.13,{pl:-.12,pr:.12},'o'],[T.regard,{pl:0,pr:0}],[T.prend,{pr:-.3}],[T.arme,{pl:.44,pr:-.4}],[T.frappe,{pl:.06,pr:.1},'i'],[T.glisse,{pl:.24,pr:0}],[T.prise+.1,{pl:.52,pr:-.06},'o'],[T.lache,{pl:.4,pr:0}],[T.fond,{pl:.6,pr:-.5}],
  [0,{q:[150,-56,104,18,196,-26]}],[.5,{q:[150,-60,110,14,214,-60]}],[T.coup+.16,{q:[160,-110,220,-120,250,-200]},'o'],[T.fini,{q:[180,-70,200,0,280,-60]}],[T.genou+.12,{q:[172,-44,190,12,282,-14]}],[T.prend,{q:[172,-46,182,14,276,-20]}],[T.arme,{q:[176,-70,196,10,290,-90]}],[T.frappe+.1,{q:[170,-130,230,-140,282,-226]},'o'],[T.glisse,{q:[140,-110,216,-90,270,-170]}],[T.prise+.06,{q:[30,60,120,-60,130,-190]}],[T.oeil,{q:[20,190,70,230,130,120]}],[T.lache,{q:[20,190,64,232,124,130]}],[T.fond,{q:[0,500,60,420,80,280]},'i'],
  [0,{wL:.14,wR:.14,pL:0,pR:0}],[.5,{wL:-.12,wR:-.12}],[T.coup+.16,{wL:-.5,wR:-.46},'o'],[1.2,{wL:.3,wR:.3}],[T.fini,{wL:.1,wR:.1}],[T.genou+.16,{wL:.36,wR:.5,pL:.34,pR:.3},'o'],[T.regard,{wL:.34,wR:.42,pL:.3,pR:.3}],[T.arme,{wL:-.42,wR:-.36,pL:0,pR:0}],[T.frappe+.06,{wL:-.12,wR:.2},'o'],[T.cede,{wL:-.16,wR:.1}],[T.glisse,{wL:-.5,wR:-.5}],[T.prise,{wL:-.75,wR:-.8,pL:.1,pR:.1}],[T.prise+.24,{wL:.02,wR:-.1,pL:.2,pR:.2}],[T.oeil,{wL:-.12,wR:-.2,pL:.22,pR:.22}],[T.lache,{wL:-.1,wR:-.2}],[T.lache+.24,{wL:-.95,wR:-.95,pL:.3,pR:.3}],[T.fond,{wL:-1.25,wR:-1.25,pL:.42,pR:.42}],
  /* feu : il baisse avec lui, revient dans ses yeux, brûle quand il frappe */
  [0,{feu:1,foy:.8,ca:0,ra:0,rl:0,yeux:.15,clos:0,sou:1}],[T.coup,{feu:1.05,foy:.9,ca:.1,yeux:.3}],[T.coup+.12,{feu:.6,foy:1,ca:.9,ra:.2,yeux:.7},'o'],[T.fini,{feu:.7,foy:1,ca:1,ra:.3,yeux:.6}],[T.genou+.14,{feu:.4,foy:.6,ca:.6,ra:.1,yeux:.05,clos:.5}],[2.06,{feu:.4,foy:.6,clos:.8,yeux:0}],[T.regard,{yeux:.9,clos:0,feu:.7,foy:.9}],[T.arme,{feu:1.35,foy:1,ca:.9,ra:.6,yeux:1}],[T.frappe,{feu:1.2,ca:1,ra:.8}],[T.prise,{feu:.9,ca:.7,ra:.3}],[T.oeil,{feu:1,yeux:1}],[T.lache,{feu:.9,yeux:.9}],[T.fond,{feu:1.2,ca:.6}]]);
 const CAM=piste([[0,{z:1,x:480,y:270}],[.6,{z:1.03,x:500,y:262}],[T.coup+.1,{z:1.1,x:560,y:262}],[T.fini,{z:1.1,x:566,y:262}],[T.regard,{z:1.2,x:590,y:290}],[2.7,{z:1.1,x:560,y:262}],[T.arme,{z:1.03,x:520,y:264}],[T.frappe,{z:1.05,x:520,y:270}],[T.prise,{z:1.14,x:500,y:300}],[T.oeil,{z:1.34,x:452,y:338}],[T.lache,{z:1.38,x:450,y:345}],[T.saut,{z:1.14,x:470,y:300}],[T.fin,{z:1.1,x:480,y:300}]]);
 const SEC=[[T.coup,16,.4],[T.pas+.06,6,.2],[T.genou,11,.3],[T.frappe,24,.5],[T.cede,9,.5],[T.glisse,8,.25],[T.prise,10,.3]];
 function pose(t){const p=CORPS(t);p.t=t;p.ha=-Math.PI+.1;p.brise=0;p.bl=G.bl;p.sol=20;p.nDev=t>T.prend&&t<T.prise;if(t<T.prend)p.dosM=1;else{const n=p.N,a=p.ma;p.ham={x:n[0]+cos(a)*p.mg,y:n[1]+sin(a)*p.mg,a};p.hamDer=t<2.86;if(p.deux>0){const h=[n[0]+cos(a)*(p.mg-128),n[1]+sin(a)*(p.mg-128)];p.H=mix(p.H,h,ez(p.deux));if(p.deux>.6)p.hg=1}}return p}
 const os=t=>COLOSSE.os(CORPS(t));
 /* ---- le Veilleur : il tire, s'abrite du choc, s'avance vers la main qui tient, puis saute après lui ---- */
 const GEST=piste([[0,{hx:28,hy:-94,sa:-1.5,ro:0,le:0,gl:.6,ca:.2,cu:0,ve:1}],[.3,{hx:22,hy:-104,sa:-1.75,le:-.05,gl:1}],[T.tir-.05,{hx:20,hy:-106,sa:-1.8,le:-.07}],[T.tir+.08,{hx:42,hy:-96,sa:-.5,le:.1,ca:.9,ve:2.4},'i'],[T.fini,{hx:40,hy:-94,sa:-.52,le:.06,ca:1,ve:2.6}],[1.7,{hx:30,hy:-92,sa:-1.3,le:.02,ca:.4,ve:1.2}],[T.arme,{hx:28,hy:-94,sa:-1.5,le:0,ca:.2,ve:1}],[T.frappe-.04,{hx:26,hy:-90,sa:-1.55,le:-.04}],
  [T.frappe+.14,{hx:24,hy:-80,sa:-1.7,le:.17,ca:1.3,ve:4},'o'],[T.glisse,{hx:26,hy:-86,sa:-1.55,le:.08,ca:.8,ve:2}],[T.prise+.1,{hx:28,hy:-94,sa:-1.5,le:0,ca:.3,ve:1.2}],[T.oeil+.14,{hx:36,hy:-100,sa:-1.0,le:.06}],[T.lache,{hx:36,hy:-100,sa:-1.0,le:.06,ca:.3}],[T.lache+.12,{hx:26,hy:-88,sa:-1.7,le:.14,ca:.8}],[T.saut-.05,{hx:26,hy:-78,sa:-1.8,le:.2,cu:0}],[T.saut+.14,{hx:26,hy:-112,sa:-1.6,le:.04,ro:.06,cu:.3}],[T.saut+.4,{hx:24,hy:-108,sa:-1.7,ro:.16,cu:.9,ve:2}],[T.fin,{hx:24,hy:-108,sa:-1.7,ro:.2,cu:1,ve:2}]]);
 const V1=312,V2=404;
 function place(t){if(t<T.frappe+.06)return[PX,D,1];const r=-14*ez((t-T.frappe-.06)/.24);if(t<T.oeil-.3)return[PX+r,D,1];if(t<T.oeil+.2)return[lerp(PX-14,V1,cl((t-T.oeil+.3)/.5)),D,2];if(t<T.court+.12)return[V1,D,1];if(t<T.saut)return[lerp(V1,V2,Math.pow(cl((t-T.court-.12)/(T.saut-T.court-.12)),1.4)),D,3];const u=t-T.saut;return[V2+u*220,D-330*u+640*u*u,0]}
 function heros(c,t){const [x,y,m]=place(t),g=GEST(t),N=LB.watcherTour(1);if(m){c.fillStyle='rgba(6,3,14,.42)';c.beginPath();c.ellipse(x,D+2,32,5,0,0,TAU);c.fill()}
  const o={sy:1,rot:g.ro,glow:g.gl,id:42,lit:true,breath:m===1,hand:[g.hx,g.hy],sa:g.sa,L:76,anim:{lean:g.le,cape:g.ca,capeUp:g.cu,vent:g.ve}};const r=LB.drawWatcherTour(c,x,y,1,N,m>1?'walk':'idle',t,m===2?{glow:1,lit:1,id:42}:o);return[r.lx,r.ly]}
 /* ce qui le cache : le tablier. Il n'est visible sous les dalles que dans l'ouverture */
 function ouverture(c,q){const k=ez(q/.22),P=new Path2D();P.rect(-140,-200,1240,D+212);if(k>0){const y0=6,L=(A,s)=>{const R=A.filter(p=>p[1]>y0).map(p=>[HOLE_X+BREACH.ptG(p,s)*k,D+p[1]]);return[[R[0][0],D+y0-3],...R]},a=L(BREACH.BD,1),b=L(BREACH.BG,-1);[...a,...b.reverse()].forEach((p,i)=>i?P.lineTo(p[0],p[1]):P.moveTo(p[0],p[1]));P.closePath()}c.clip(P)}
 let COEUR=[0,0],LAN=null;
 function scene(c,t){const p=pose(t),q=t-T.frappe;c.save();cadre(c,t,CAM,SEC);
  c.drawImage(pFar(),0,0,W,H);BRD.sky(reduce?0:G.time);BRD.mist(reduce?0:(G.time*.012)%1);drawEmbers(0,70,1);c.drawImage(pBridge(),0,0,W,H);BRD.lum(reduce?0:G.time,c,0,feuSol(),lanSol(),G.pl.x);BRD.front(reduce?0:G.time);
  if(q>=0)BREACH.draw(q);
  /* ombres : sous les pieds et sous le tronc tant qu'il est sur les dalles */
  if(t<T.glisse){const k=1-ez((t-T.cede)/.2),o=COLOSSE.os(p),A=Wd(o.coeur),e=(x,rx,a)=>{c.fillStyle='rgba(8,4,22,'+a*k+')';c.beginPath();c.ellipse(x,D+3,rx,Math.max(4,rx*.1),0,0,TAU);c.fill()};e(X0+p.hx*S,142,.26);e(A[0],86,.2+.3*cl(1-(D-A[1])/300));[p.F,p.P].forEach(f=>{const w=Wd(f);e(w[0]-8,52,.5*cl(1-(-f[1]-35)/60))});const h=Wd(p.H);if(-p.H[1]<90)e(h[0],30,.5*(1+p.H[1]/90));if(p.bo<.5||p.bt[1]>-40){const b=Wd(p.bo>.5?p.bt:[p.hx-70,0]);e(b[0],24,.45)}}
  c.save();ouverture(c,q);p.dos=ailes(CORPS,t,{x:34,y:-238,k:.67});
  c.translate(X0,D);c.scale(S,S);const g=COLOSSE.vif(c,p);c.restore();
  const co=Wd(g.coeur),A=(x,y)=>Wd(g.A(x,y)),B=(x,y)=>Wd(g.B(x,y));COEUR=co;
  BLES.chute(c,G,{pt:g.A,hpt:g.T,fa:{W:g.loin},na:{W:g.proche}},Wd,S,D+20*S,false);
  /* chaleur de la Fonderie : elle le prend par-dessous dès que le trou s'ouvre */
  if(q>.1){const k=ez((q-.1)/.4);colGlow(c,HOLE_X,540,215,'255,140,60',.42*k)}
  LAN=heros(c,t);
  /* 1. le rayon */
  if(t<T.tir+.06)charge(c,LAN,ez(t/.5),t);
  if(t>T.tir&&t<T.fini+.16){const a=1-Math.pow(1-cl((t-T.tir)/(T.coup-T.tir)),1.6),f=cl((t-T.tir)/.06)*(1-ez((t-T.fini+.04)/.18)),P=A(-14,-146);rayon(c,LAN,P,a,f,20+3*sin(t*50),t);X.foyer(c,LAN[0],LAN[1],9*f+3,t*3,['#ffb84a','#ffe58a','#fffbea']);if(t>T.coup)gicle(c,P,f,t,86)}
  {const u=t-T.coup;if(u>=0&&u<1){FXN.eclats(c,co[0],co[1],u,30,['#ffe58a','#6a3a50','#ff9a35','#2c1534'],400,41,D+4);}}
  if(t>T.coup+.05&&t<T.fini)rouleau(c,D,Wd(p.F)[0]+30,(t-T.coup)%.3+.05,.35,12+Math.floor((t-T.coup)/.3),1,.4);
  heurt(c,D,X0+112*S,t-T.pas-.06,.7,31);
  fumee(c,co[0]-6,co[1]-20,t-T.fini,5,210);fumee(c,co[0]+20,co[1]-50,t-T.fini-.3,4,211);
  /* 2. le genou, le poing */
  heurt(c,D,X0+92*S,t-T.genou,1.15,95);heurt(c,D,X0-90*S,t-T.genou-.06,.7,96);
  /* 3. la masse frappe : la pierre saute, le tablier s'ouvre */
  heurt(c,D,HOLE_X,q,1.3,120);if(q>0&&q<.8){FXN.eclats(c,HOLE_X,D-4,q,26,['#ffc15a','#ff7a2b','#8a6074','#5a3950'],430,83,D+300);jaillit(c,[HOLE_X-30,D],-.5,q,96,16,60,t,D+300);jaillit(c,[HOLE_X+50,D],.55,q-.04,80,14,70,t,D+300)}
  /* 4. il glisse, la main accroche : la rive s'effrite sous les doigts */
  heurt(c,D,X0+30*S,t-T.glisse,.8,130,1);{const h=Wd([-232,-4]);heurt(c,D,h[0]-30,t-T.prise+.05,.35,140,-1);for(let i=0;i<7;i++){const q0=k3rnd(300+i),t0=T.prise+i*.13+q0()*.1,u=t-t0;if(u<0||u>.9)continue;c.save();c.globalAlpha=1;BREACH.morceau(h[0]+6+q0()*22,D+4+q0()*10+u*30+620*u*u,7+q0()*9,u*(q0()*8-4),i%6);c.restore()}
   /* 5. il ouvre les doigts */
   rouleau(c,D,h[0]-20,t-T.lache,.3,150,-1)}
  {const u=(t-T.fond+.1)/.9;if(u>0&&u<1){colGlow(c,HOLE_X,560,330,'255,150,60',.6*sin(Math.PI*Math.pow(u,.6)));const r=k3rnd(9);for(let i=0;i<18;i++){const v=u*1.3-r()*.35,x=HOLE_X+(r()-.5)*190,w=r();if(v<=0||v>=1)continue;FXN.lambeau(c,x+sin(v*6+i)*8,556-v*(120+260*w),5*(1-v)+1,(20+26*w)*(1-v),sin(i)*5,t*9+i)}}}
  drawEmbers(0,18,.9);c.restore();c.drawImage(pVig(),0,0,W,H);noir(c,ez((t-T.noir[0])/(T.noir[1]-T.noir[0])))}
 return{place,/* court : en Épreuve, la scène s'arrête là, au noir */
 render(c,t,court){c.setTransform(dpr,0,0,dpr,0,0);if(t>=(court||T.noir[1])){noir(c,1);return}   /* sous la carte : rien à dessiner */
  c.save();scene(c,t);c.restore();RACCORD.pose(c,t);if(court)noir(c,ez((t-court+.5)/.45))}}})();
/* ce qu'on entend, et ce que le coup change : dégât, blessures */
const FP_SON=[
  [.08,()=>snd('chaine-arme',1,{rate:.9})],
  [FP.tir,()=>{snd('impact-lourd-c1',.9,{rate:.85});snd('tintement-c1',.6,{rate:1.3,layer:true})}],
  [FP.coup,()=>{blesse(G,'g');blesse(G,'s');G.bhp=0;boom(1.6,.28);painCry(1.5,.2)}],
  [FP.pas+.06,()=>footfall(true)],
  [FP.genou,()=>snd('impact-lourd-c1',.8,{rate:.75})],
  [FP.prend,()=>{snd('masse-leve');say(_('Staggered, the Colossus raises his hammer.','Ébranlé, le Colosse lève son marteau.'))}],
  [FP.arme+.08,()=>{whoosh(.5,.08,true);painCry(.8,.1)}],
  [FP.frappe,()=>snd('pont-brise')],
  [FP.glisse,()=>snd('chute-bloc',1,{rate:.8})],
  [FP.prise,()=>snd('frappe',.9,{rate:.8})],
  [FP.lache,()=>{snd('chute-bloc',.7);say(_(`The Colossus dives through the breach into the Foundry. The Watcher leaps after him.`,`Le Colosse plonge par la brèche dans la Fonderie. Le Veilleur saute à sa poursuite.`))}],
  [FP.saut,()=>whoosh(.5,.08,true)],
  [FP.fond,()=>snd('feu-jet',.9,{rate:.75})]];
