# points où l'entrée des Égarés se branche sur le code du jeu
o="ENT1.on()"
i=s.index("function drawBoss(t,ov,acts){");s=s[:i]+lire('ent1.js')+"\n"+s[i:]
rep("function arrivalOf(i,t){let a;","function arrivalOf(i,t){if("+o+")return ENT1.arr(i,t);let a;")
rep("function arriveE(i,a,t){","function arriveE(i,a,t){if(a.E)return ENT1.vill(i,a,t);")
rep("function bossOv(t){const ov={};","function bossOv(t){if("+o+")return ENT1.ov(t);const ov={};")
rep("web(t,tellK,rgE,IDS.filter(i=>!arrivalOf(i,t)));","const E1="+o+",EU=t-S.cineT0;web(t,tellK,rgE,E1?ENT1.relie(t):IDS.filter(i=>!arrivalOf(i,t)));if(E1)ENT1.bougies(EU,t);")
rep("wk=enFin(1)?FIN1.reseau(t):1","wk=enFin(1)?FIN1.reseau(t):"+o+"?ENT1.reseau(t):1")
rep("e=f?Object.assign({},o,f.o):o,sz","V1=E1?ENT1.pose(i,EU):null,e=f?Object.assign({},o,f.o):V1?Object.assign({},o,V1):o,sz")
rep("if(a)tombe(i,Q,sz,gk,t);","if(E1){if(!pre)ENT1.chapeau(i,Q,sz,t)}else if(a)tombe(i,Q,sz,gk,t);")
rep("raise=S.mode==='intro'?","raise=E1?V1.raise:S.mode==='intro'?")
rep("mouth:e.mouth!=null?e.mouth:a","mouth:V1?mixE(V1.mouth,.25+.6*Bt*(i===LD?1:.6),V1.mr):e.mouth!=null?e.mouth:a")
rep("reach:f?f.o.reach:o.reach||0","reach:f?f.o.reach:V1?V1.reach:o.reach||0")
rep("+(a?TRZ.bow(gk):0),eyes:(e.eyes==null?1:e.eyes)*","+(a&&!E1?TRZ.bow(gk):0),eyes:(e.eyes==null?1:e.eyes)*")
rep("VI.villageois(X,Q.x-4,Q.y,Q.s*1.25*.98,t,{id:'a'+i,","if(E1)ENT1.villageois(i,EU,t,hV);else VI.villageois(X,Q.x-4,Q.y,Q.s*1.25*.98,t,{id:'a'+i,")
rep("grimpe(Q,wu,i);","{X.save();X.translate(o.dx||0,0);if(E1){const k=ENT1.PENTE[i];X.transform(1,0,k[0],k[1],-k[0]*Q.y,Q.y*(1-k[1]))}grimpe(Q,wu,i);X.restore()}")
rep("ord.forEach((it,n)=>un(it,n,false));cassees(t);","ord.forEach((it,n)=>un(it,n,false));if(E1)ENT1.devant(EU);cassees(t);")
rep("  if(S.mode==='intro'){const D=2.8,L=280,","  if("+o+")return ENT1.hero(t-S.cineT0);if(S.mode==='intro'){const D=2.8,L=280,")
rep("  if(S.mode==='intro'&&S.ph!==2){const K=P1.intro.cam","  if("+o+")return ENT1.cam(t-S.cineT0);if(S.mode==='intro'&&S.ph!==2){const K=P1.intro.cam")
rep("k=1-ez(clp((ct-I.bars[0])/I.bars[1],0,1));X.fillStyle='#000'","B_="+o+"?ENT1.A.bandes:I.bars,k=1-ez(clp((ct-B_[0])/B_[1],0,1));X.fillStyle='#000'")
# le villageois sait se plier, se cambrer, porter ses mains où il faut
rep("+.2*sa)*(1-l)+fa*.25;","+.2*sa)*(1-l)+fa*.25+(o.lp||0);")
rep("cr2=l*(1-gb),hb=Lc([mix(mix(-23,-42,gb),-8,cr2),mix(mix(-9,-30,gb),-17,cr2)+br*.5])","cr2=l*(1-gb),mP=(z,x,y)=>z?[mix(x,z[0],z[2]),mix(y,z[1],z[2])]:[x,y],hb=Lc(mP(o.mN,mix(mix(-23,-42,gb),-8,cr2),mix(mix(-9,-30,gb),-17,cr2)+br*.5))")
rep("const h=Lc([mix(mix(-19,-39,gb),-6,cr2),mix(mix(-6,-38,gb),-14,cr2)+br*.5])","const h=Lc(mP(o.mF,mix(mix(-19,-39,gb),-6,cr2),mix(mix(-6,-38,gb),-14,cr2)+br*.5))")
rep("c.translate(-1+gb*-3,-45+br*.4);c.rotate(-.16-gb*.1","c.translate(-1+gb*-3,-45+br*.4);c.rotate(-.16+(o.tt||0)-gb*.1")

rep("k=1-ez(clp((ct-B_[0])/B_[1],0,1));X.fillStyle='#000';X.fillRect(0,0,W,62*k);X.fillRect(0,H-62*k,W,62*k);","hb=ENT1.on()?26:62,k=1-ez(clp((ct-B_[0])/B_[1],0,1));X.fillStyle='#000';X.fillRect(0,0,W,hb*k);X.fillRect(0,H-hb*k,W,hb*k);")
# racines jaillies : elles suivent le dos, puis l'égaré les garde le temps que les siennes sortent
rep("const an=-lean,Lc=p=>{const C=Math.cos(an),Q=Math.sin(an);return[hx+p[0]*C-p[1]*Q,hy+p[0]*Q+p[1]*C]};","")
i0=s.index("if(rt>0){c.save();c.translate(hx+7,hy-22);");a=s.index("for(let i=0;i<4;i++){const g=cl(rt*1.5-i*.16)",i0);b=s.index("c.restore()}c.restore()}",a)+len("c.restore()}")
corps=s[a:b]
s=s[:i0]+"const an=-lean,Lc=p=>{const C=Math.cos(an),Q=Math.sin(an);return[hx+p[0]*C-p[1]*Q,hy+p[0]*Q+p[1]*C]};if(rt>0){c.save();if(o.lp!=null){const q=Lc([8,-22]);c.translate(q[0],q[1]);c.rotate(an)}else c.translate(hx+7,hy-22);racV(c,rt,t);"+s[b:]
rep("function villageois2(","function racV(c,rt,t){"+corps+"}VI_RAC=racV;\nfunction villageois2(")
rep("const VI=(()=>{","let VI_RAC=null;const VI=(()=>{")
rep("  const R=D.rac,BL=blesse()","  if(o.vrac&&mo<.74){const v=1-sm((mo-.5)/.22);c.save();c.translate(15,-70*q.ech);c.rotate(D.lean*ma);c.scale(o.hk*v,o.hk*v);VI_RAC(c,1,t);c.restore()}const R=D.rac,BL=blesse()")
rep("intro:{dur:11.6,","intro:{dur:12.2,")

# ---- l'entrée du chef ----
o2="ENT2.on()"
i=s.index("function draw(t){\n  const intro=S.mode==='intro',ko=");s=s[:i]+lire('ent2.js')+"\n"+s[i:]
rep("function draw(t){\n  const intro=S.mode==='intro',ko=","function draw(t){\n  const E2=ENT2.on(),intro=S.mode==='intro',ko=")
rep("arr=intro&&ci<I.arrive,fu=intro&&!arr?ci-I.arrive:-1","arr=intro&&ci<(E2?ENT2.A.arrive:I.arrive),fu=intro&&!arr?E2?ENT2.tire(ci-ENT2.A.arrive):ci-I.arrive:-1")
rep("  if(arr){const u=ci,wl=3.6;","  if(E2){P=ENT2.chef(ci,Bt);shake=ENT2.secousse(ci)}\n  else if(arr){const u=ci,wl=3.6;")
rep("cxh=Pl?Pl.x:arr?","cxh=Pl?Pl.x:E2?ENT2.place(ci):arr?")
rep("dn:ko?P.dn:play","dn:ko||E2?P.dn:play")
rep("if(ko)FIN2.dessous(ku);rageMid2(t);","if(ko)FIN2.dessous(ku);if(E2)ENT2.sol(ci);rageMid2(t);")
rep("p=place(i,v),s=pendule(i,p,t)","p=place(i,v);if(q.arr||f&&v<.05){const h=D2.ENT2.on()?D2.ENT2.saut(i,t-S.cineT0):0;p.y-=h}const s=pendule(i,p,t)")
rep("return{draw,mk,bmp,GY,CXc","return{ENT2,draw,mk,bmp,GY,CXc")
rep("if("+o+")return ENT1.hero(t-S.cineT0);","if("+o+")return ENT1.hero(t-S.cineT0);if(D2.ENT2.on())return D2.ENT2.hero(t-S.cineT0);")
rep("if("+o+")return ENT1.cam(t-S.cineT0);","if("+o+")return ENT1.cam(t-S.cineT0);if(D2.ENT2.on())return D2.ENT2.cam(t-S.cineT0);")
rep("  if(S.ph===3){D3.over(X,t);return}","  if(S.ph===3){D3.over(X,t);return}if(D2.ENT2.on())D2.ENT2.bandes(t-S.cineT0);")

# ---- le réveil de la phase III ----
i=s.index("function vHolds(g,sp){");i=s.rindex("\n",0,i)+1;s=s[:i]+lire('ent3.js')+"\n"+s[i:]
rep("return{draw,over,cam,SC,","return{ENT3,draw,over,cam,SC,")
rep("if(D2.ENT2.on())return D2.ENT2.hero(t-S.cineT0);","if(D2.ENT2.on())return D2.ENT2.hero(t-S.cineT0);if(D3.ENT3.on())return D3.ENT3.hero(t-S.cineT0);")
# la main posée au sol quand la souche est encore sous terre : le sol a sa propre hauteur
rep("dig=a.dig||0,pl_=cl((fi[1]+34)/28,0,1),gy=9;","dig=a.dig||0,gl=a.gl||0,pl_=cl((fi[1]-gl+34)/28,0,1),gy=9+gl;")
rep("if(dig>0||fi[1]>-6){c.beginPath()","if(dig>0||fi[1]-gl>-6){c.beginPath()")
rep("if(dig>0&&fi[1]>8){const x=fi[0],w=Math.min(1,(fi[1]-4)/24)","if(dig>0&&fi[1]-gl>8){const x=fi[0],w=Math.min(1,(fi[1]-gl-4)/24)")
# la main du fond peut serrer le bâton elle aussi
rep("    griffe(c,hF,Math.atan2((o.dF","    if(!(o.gF&&o.staff))griffe(c,hF,Math.atan2((o.dF")
rep("bake(c,'fist',[-32,-28,64,56],fist);c.restore()}","bake(c,'fist',[-32,-28,64,56],fist);c.restore();if(o.gF){c.save();c.translate(hF[0],hF[1]);c.rotate(St.a);c.scale(.94,.94);bake(c,'fist',[-32,-28,64,56],fist);c.restore()}}")
# la cape d'écorce reste lourde : elle pend toujours, jamais une lame qui flotte à côté de l'épaule
rep("for(let k=0;k<p.length;k++){const y=fl(p[k][0]);","if(MEM.lo)for(let j=0;j<3;j++)for(let i=1;i<NC;i++){const q=p[j*NC+i],m=A[j][1]+i*LC[j]*.5;if(q[1]<m){q[1]=m;q[3]=m-(m-q[3])*.3}const n=A[j][0]-6+i*2;if(q[0]<n){q[0]=n;q[2]=n}}for(let k=0;k<p.length;k++){const y=fl(p[k][0]);")
rep("M=MEM,heap=o.heap==null?0:o.heap;","M=MEM,heap=o.heap==null?0:o.heap;M.lo=o.lourde;")
# le sol s'ouvre : les dalles se soulèvent de travers en grandissant, jamais d'un coup ni en ligne
rep("pied(c,cl((hw-30)/170,0,1),hw)}","if(S.ouv!=null){c.translate(0,14);c.scale(.5+.5*S.ouv,S.ouv);c.translate(0,-14)}pied(c,Math.max(cl((hw-30)/170,0,1),S.ouv!=null?.4*S.ouv:0),hw)}")
