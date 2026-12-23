# points de branchement : ceux des planches des gestes et des sorts (phases I et III, le Scribe), refaits sur le jeu du jour
# points de branchement dans le jeu bâti
# phase I : le buste bascule, avance et fléchit ; l'ourlet reste au sol
rep("chu=43*G+pl[0]*(1-.5*G),inc=(.3*G+pl[1]*(1-.45*G))*sin(th)+(o.pen||0);","acc=o.acc||0,av=o.av||0,pen=o.pen||0,chu=43*G+pl[0]*(1-.5*G)+acc,inc=(.3*G+pl[1]*(1-.45*G))*sin(th)+pen;")
rep("const haut=f=>{if(!G&&!n_)return f();c.save();c.translate(0,chu-70);","const haut=f=>{if(!G&&!n_&&!inc&&!av&&!acc)return f();c.save();c.translate(av,chu-70);")
rep("+(G?G*sin(th)*(u<.5?13*(1-2*u):u<.9?15:9):0);","+(G?G*sin(th)*(u<.5?13*(1-2*u):u<.9?15:9):0)+(u<.5?av+44*sin(pen)*(1-2*u):av*(1-Math.pow(2*u-1,1.5))-(u<.99?pen*9:0));")
rep("c.save();c.translate(0,chu);","c.save();c.translate(av,chu);")
rep("const M=p=>[x+(p[0]*sf+G*18*sin(th))*s,y+b.dy+(p[1]+chu)*s];","const M=p=>{if(!pen&&!av)return[x+(p[0]*sf+G*18*sin(th))*s,y+b.dy+(p[1]+chu)*s];const a=p[0]*sf,z=p[1]+70;return[x+(a*cos(pen)-z*sin(pen)+av+G*18*sin(th))*s,y+b.dy+(a*sin(pen)+z*cos(pen)-70+chu)*s]};")
rep("mouth:cos(th)>-.2?[x+(-31*sf+G*18*sin(th))*s,y+b.dy+(chu-122)*s]:null","mouth:cos(th)>-.2?(pen||av?M([-31,-122]):[x+(-31*sf+G*18*sin(th))*s,y+b.dy+(chu-122)*s]):null")
rep("Wp=p=>[st.wx+(st.o.dx||0)+p[0]*s*fx,st.y+b.dy+p[1]*s];","pe=st.o.pen||0,Wp=p=>{const a=p[0]*fx,z=p[1]+70;return[st.wx+(st.o.dx||0)+(a*Math.cos(pe)-z*Math.sin(pe)+(st.o.av||0))*s,st.y+b.dy+(a*Math.sin(pe)+z*Math.cos(pe)-70+(st.o.acc||0))*s]};")
rep("  o.pose=pz;FIN1.frere(b,T,o);","  o.pose=GE1.frere(b,T,o,pz);FIN1.frere(b,T,o);")
rep("drawCast(c,b,q,ST[i],PT[i],T,cam,ph)","drawCast(c,b,q,ST[i],GE1.main(b,q,ST[i],PT[i],T),T,cam,ph)")
rep("  FIN1.effets(c,T,ST,out);","  FIN1.effets(c,T,ST,out);GE1.effets(c,T,ST,out,cam);")
rep("return F1})();","return F1})();\n"+lire('../src-c4-sorts/outils.js')+lire('p1-gestes.js'))
rep("Object.assign(q,{b,th:t+q.r,","Object.assign(q,{b,ne:gt,th:t+q.r,")
rep("F.ult={b,t0:gt,","F.ult={b,t0:gt,tA:gt,")
# phase III : le Scribe entier, et les réactions du Grand Blanc
rep("function spine(u,t){return Math.sin(TAU*(u*.85-t*.32))*u*u*16+Math.sin(t*.8)*2}","function spine(u,t){return Math.sin(TAU*(u*.85-t*.32))*u*u*16+Math.sin(t*.8)*2+(W_.td?GE3.tord(u):0)}")
rep("SC4.griffe(c,[x+13,y-3],[x+4,y-4],[x-1,y+6],.5+.06*i)}","SC4.griffe(c,[x+13,y-3],[x+4,y-4],[x-1,y+6],.5+.06*i)}}")
rep("function render(c,sg,t,T){",lire('p3-gestes.js')+lire('../src-c4-sorts/p3-sorts.js')+"P3GE=GE3;\nfunction render(c,sg,t,T){")
rep("H=arch?sampleR(sg.keys,t):null","H=arch?(GE3.on?GE3.pose(sg,t,T):sampleR(sg.keys,t)):null")
rep("W_.vx=v.opt.dx||0;W_.vy=v.opt.dy||0;","W_.vx=v.opt.dx||0;W_.vy=v.opt.dy||0;GE3.requin(Rq,sg,t);")
rep("if(arch){pupitre(c,1);scribe(c,T,{hand:[H.x,H.y],qa:H.qa,slump:H.sl,warm:1,vein:1,eye:sg.eye?sg.eye(t):1,quill:!sg.beats.some(b=>b.k==='plume'&&t>b.t-.18&&t<b.t+.52)});breath(c,T,true)}",
 "if(arch){pupitre(c,1);const o3={hand:[H.x,H.y],qa:H.qa,slump:H.sl,warm:1,vein:1,eye:sg.eye?sg.eye(t):1,quill:!sg.beats.some(b=>b.k==='plume'&&t>b.t-.18&&t<b.t+.52)};if(H.q3){GE3.dessine(c,T,H,o3);GE3.souffle(c,T,H,()=>breath(c,T,true));GE3.effets(c,sg,t)}else{scribe(c,T,o3);breath(c,T,true)}}")
rep("K4.poly(c,[[622,300],[668,292],[672,330],[630,326]],T('gel',.16));","if(!GE3.loin(c)){K4.poly(c,[[622,300],[668,292],[672,330],[630,326]],T('gel',.16));")
# main levée devant le visage : l'avant-bras passe devant la barbe et sort de sous la pèlerine, il ne flotte plus
rep("c.save();c.translate(2,4);fil(haut,bas);","const manche=()=>{c.save();c.translate(2,4);fil(haut,bas);")
rep("{const p=S5.PX;c.drawImage(Q.pele","};manche();{const p=S5.PX;c.drawImage(Q.pele")
rep("const an=Math.atan2(-uy,-ux)*.55;","if(o.tete!=null){const k=ez(cl((306-H[1])/34));if(k>0){c.save();c.beginPath();c.moveTo(540,120);c.lineTo(694,120);c.lineTo(692,246);c.quadraticCurveTo(680,280,680,312);c.lineTo(684,460);c.lineTo(540,460);c.clip();c.globalAlpha=g0*k;manche();c.globalAlpha=g0;c.restore()}}const an=Math.atan2(-uy,-ux)*.55;")

# ---------- les sorts et les contres : NS4.on allume les nouveaux
rep("return F1})();\n"+lire('../src-c4-sorts/outils.js')+lire('p1-gestes.js'),"return F1})();\n"+lire('../src-c4-sorts/outils.js')+lire('p1-gestes.js')+lire('../src-c4-sorts/matieres.js')+lire('../src-c4-sorts/p1-sorts.js'))
rep("g=b.bar?1.4:1;if(!b.bar)elan(c,L0,l,d);","g=b.bar?1.4:1;if(NS4.on){NS1.contre(c,b,T,L0,l,d,ST[i],out[i]);continue}if(!b.bar)elan(c,L0,l,d);")
rep("const breathStream=(c,T,srcs)=>{","const breathStream=(c,T,srcs)=>{if(NS4.on)return NS1.haleine(c,T,srcs);")
rep("*(1-es((T-(tb-.3))/.25)),T);\n    if(s>=0&&s<1){","*(1-es((T-(tb-.3))/.25)),T);\n    if(NS4.on)return NS1.eclat(c,a,z,s,T-tb,k,T);if(s>=0&&s<1){")
rep("const snowBall=(c,x,y,r,rot,flat)=>{","const snowBall=(c,x,y,r,rot,flat)=>{if(NS4.on)return NS1.boule(c,x,y,r,rot,flat);")
rep("const go=s>0&&T<q.th+1.4;if(go)for(","const go=s>0&&T<q.th+1.4;if(go&&NS4.on)NS1.sillage(c,x,y,G.r,cl(3*(q.th+1.4-T)),T);else if(go)for(")
rep("if(ph==='dev'&&d>0)for(let k=0;k<3;k++)G4.poudre(","if(NS4.on&&ph==='dev'&&d>0&&d<2)for(let k=0;k<3;k++)NS1.nait(c,PG(m.u,VY-24+k*24,cam),VY-24+k*24,d-k*.14,.8+.2*k,i*5+k);else if(ph==='dev'&&d>0)for(let k=0;k<3;k++)G4.poudre(")
rep("const m=W*1.06*Math.min(1,g*2);","const m=W*1.06*Math.min(1,g*2)*(NS4.on?.3+.7*Math.min(1,g*1.5):1);")
# phase III : l'encre
rep("const inkBand=(c,L,w,a,n0)=>{","const inkBand=(c,L,w,a,n0)=>{if(NS4.on)return NS3.bande(c,L,w,a);")
rep("const signPool=(c,p,a,big)=>{","const signPool=(c,p,a,big)=>{if(NS4.on)return NS3.nappe(c,p,a,big);")
rep("const quillG=(c,x,y,a,al,o)=>{","const quillG=(c,x,y,a,al,o)=>{if(NS4.on)return NS3.plume(c,x,y,a,al,o);")
rep("const splash=(c,x,y,d,n,v,seed)=>{","const splash=(c,x,y,d,n,v,seed)=>{if(NS4.on)return NS3.eclabousse(c,x,y,d,n,v,seed);")
# phase III : les contres
rep("const hitFx=(c,d,p,k,seed)=>{","const hitFx=(c,d,p,k,seed)=>{if(NS4.on)return NS3.choc(c,d,p,k,seed);")
for sig,nom,arg in [("function cMeche(c,u,e,T){","meche","c,u,e,T"),("function cOiseau(c,u,e,T){","oiseau","c,u,e,T"),("function cRature(c,u,e,T,wo){","rature","c,u,e,T,wo"),("function cDelie(c,u,e,T,wo,P,t){","delie","c,u,e,T,wo,P,t"),("function cCouture(c,u,e,T,S,wo){","couture","c,u,e,T,S,wo"),("function cComete(c,u,e,T,wo,P){","comete","c,u,e,T,wo,P"),("function cPages(c,u,e,T,P,wo){","pages","c,u,e,T,P,wo"),("function cHamecon(c,u,e,T,P,wo){","hamecon","c,u,e,T,P,wo"),("function cConst(c,u,e,T,P,wo){","constell","c,u,e,T,P,wo"),("const cColonne=(c,u,e,T,bx,by,P)=>{","colonne","c,u,e,T,bx,by,P")]:rep(sig,sig+"if(NS4.on)return NS3."+nom+"("+arg+");")
rep("if(u>.62||e>=0){const k=e<0?ez(S01(u,.66,.34)):1,a2","if(NS4.on){if(u>.62||e>=0)NS3.jet(c,L0,P,u,e,T)}else if(u>.62||e>=0){const k=e<0?ez(S01(u,.66,.34)):1,a2")

# ---------- corrections (RET) : la marche des Frères, la boule, le mur
rep("function neufP1(){",lire('marche.js')+"function neufP1(){")
rep("else{const d=b.uT-b.u,p=Math.min(P1T.frere.court,Math.abs(d)*1.6+4)*dt;","else{const d=b.uT-b.u,p=RET.on?RET.pas(b,d,dt):Math.min(P1T.frere.court,Math.abs(d)*1.6+4)*dt;")
rep("if(Math.abs(d)<=p){b.u=b.uT}else{b.u+=Math.sign(d)*p;v=Math.min(1,Math.abs(d)/20)}","if(RET.on&&b.vd){b.u+=p;v=p>0?1:0}else if(Math.abs(d)<=p){b.u=b.uT}else{b.u+=Math.sign(d)*p;v=p>0&&(!RET.on||d<0)?Math.min(1,Math.abs(d)/20):0}")
rep("if(z>=1){b.bar=null;b.y=BY;b.sc=1}}","if(RET.on)RET.barre(b,B,dt);if(z>=1){b.bar=null;b.y=BY;b.sc=1}}")
rep("function etat(b,T){const F=S.f,o={yaw:b.yaw,","function etat(b,T){const F=S.f,o={yaw:RET.on?RET.yaw(b):b.yaw,")
rep("if(gt>=S.suite&&libre()&&!F.frappe)tourP1()","if(gt>=S.suite&&libre()&&!F.frappe&&RET.pret())tourP1()")
rep("if(LB.hero.stops(p))reussi(q,LB.hero.perfect(p,gt),q.g==='lacher'?'release':false);else rate(q)}","if(!q.nul&&LB.hero.stops(p))reussi(q,LB.hero.perfect(p,gt),q.g==='lacher'?'release':false);else if(RET.on&&q.k==='mur'&&gt<q.th+RET.RT.tard)q.nul=1;else rate(q)}")
rep("F.act.push({k:g==='cote'?'cote':g==='tenir'?'tenir':'saut',t0:gt,","F.act.push({lg:RET.on&&q&&q.k==='boule'?Math.max(.52,q.th+RET.RT.saut-gt-.06):.52,k:g==='cote'?'cote':g==='tenir'?'tenir':'saut',t0:gt,")
rep("if(a.k==='saut'){const u=cl((d-.06)/.52);","if(a.k==='saut'){const u=cl((d-.06)/(a.lg||.52));")
rep(".11*bell((d-.64)/.13)}",".11*bell((d-.12-(a.lg||.52))/.13)}")
rep("function bouleGeo(b,q,st,T){","function bouleGeo(b,q,st,T){if(RET.on)return{r:RET.rayon(q,T),flat:1-.4*es((T-q.th-1.5)/.6)};")
rep("const tr=q.th-P1T.roule;if(T<tr-.8)return;","const tr=q.th-P1T.roule;if(T<tr-(RET.on?RET.RT.forme:.8))return;")
rep("Ui=Uh(q.ch,yi,6),s=(T-tr)/(q.th-tr),dur=q.th-tr;","Ui=Uh(q.ch,yi,RET.on?RET.RT.front+(q.big?RET.RT.grosse:RET.RT.gros)[2]:6),s=(T-tr)/(q.th-tr),dur=q.th-tr;")
rep("const U=lerp(Ua,Ui,f),y=lerp(ya,yi,Math.min(f,1)),x=PG(U,y,cam);","if(RET.on)f=RET.bouge(T,q,(Ua-Ui)*q.dir);const U=lerp(Ua,Ui,f),y=lerp(ya,yi,Math.min(f,1)),x=PG(U,y,cam);")
rep("const gd=(T-(tr-.7))/.7;","const gd=RET.on?(T<tr-.15?((T-(tr-RET.RT.forme))/.9)%1:2):(T-(tr-.7))/.7;")
rep("snowBall(c,x,y,G.r,-Math.abs(U-Ua)/16,G.flat)","snowBall(c,x,y,G.r,-Math.abs(U-Ua)/16+(RET.on&&s<0?.5*Math.sin((T-tr)*8)*Math.min(1,-s*4):0),G.flat)")
rep("F.act.push({k:'grand',t0:gt,","F.act.push({lg:RET.on&&q.k==='boule'?Math.max(.72,q.th+RET.RT.grand-gt-.04):.72,k:'grand',t0:gt,")
rep("const u=cl((d-.04)/.72);","const u=cl((d-.04)/(a.lg||.72));")
rep(".13*bell((d-.84)/.14)}}",".13*bell((d-.12-(a.lg||.72))/.14)}}")
rep("allure(1,.8);range(neuve);","RET.depart(le,neuve);range(neuve);if(F.file[0].pose)F.file[0].uT=F.file[0].u;")
# pendant qu'un Frère combat, la file se comptait à partir de lui : celui d'après prenait sa place puis repartait. Elle se compte maintenant à partir du suivant
rep("r=S.f.rang;\n","r=S.f.rang;if(RET.on&&S.f.etat==='solo'&&S.f.cur&&!S.f.frappe&&pv>1){pv--;r++}\n")
# une seconde de calme avant le premier geste : le joueur a le temps de poser ses mains
rep("else{F.etat='pause';S.suite=gt+.4}}","else{F.etat='pause';S.suite=gt+(RET.on?RET.RT.calme:.4)}}")
