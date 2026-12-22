# accroches du nouveau rendu dans le C2 construit ; rien ne change dans la logique, les temps ni les positions
# --- Phare (42-p3-da.js, 43-p3-da-game.js) ---
rep("const LISTE=[\n","for(const k in PC)PC[k].nom=k;\nconst LISTE=[\n",s.count("const LISTE=[\n"))
rep("function mettre(c,p,q){if(!p||q.a===0)return;","function mettre(c,p,q){if(!p||q.a===0)return;if(NV.on&&p.nom&&NV.mettre(c,p,q))return;",s.count("function mettre(c,p,q){if(!p||q.a===0)return;"))
rep("  mv('t1','x',d1);mv('t2','x',d2);","  if(!NV.on){mv('t1','x',d1);mv('t2','x',d2)}")
rep("  JC.ombre(c);\n  poseRogne(c,STAT);","""  JC.ombre(c);
  if(NV.on){const nuit=s.nuit?s.nuit(t):0,bas=s.baisse?.65*s.baisse():0;
    NV.tour(c,t,s,{pose,LQ,nuit,bas,bouche,assise:(c,q)=>JC.assise(c,q),voile:n=>pleinCadre(c,`rgba(0,4,9,${.72*n})`),imp:IMP,corps:c=>sansFond(c,0,6,30,t,1,.62+(s.gueule?s.gueule(t):0))});return}
  poseRogne(c,STAT);""")
rep("if(c)s.riposte=RT(c.t0+c.hitAt);","if(c)s.riposte=RT(c.t0+c.hitAt);s.ripSp=c?c.sp:null;",2)
rep("if(hasFilter&&gt-S.bossFlash<.15)ctx.filter='brightness(1.9)';ctx.translate(dx(),dy());","if(hasFilter&&!NV.on&&gt-S.bossFlash<.15)ctx.filter='brightness(1.9)';ctx.translate(dx(),dy());",s.count("if(hasFilter&&gt-S.bossFlash<.15)ctx.filter='brightness(1.9)';ctx.translate(dx(),dy());"))
# --- planche seulement : un seul sort en boucle, parade automatique ---
rep("  if(final)dazzle();\n","  if(NV.sort&&S.form!==2){const m={bolt:()=>bolt(),sweep:()=>sweep(-1),spike,whip,chunk,kwave,tide,night,morse,dazzle};if(m[NV.sort]){m[NV.sort]();T.spell=sp;T.side=side;T.ri=cri;T.rage=NV.sort==='night'?1:NV.sort==='morse'?2:0;return T}}\n  if(final)dazzle();\n",1)
rep("  if(rage){(rage>1?bellWaves:gulf)();T.spell=sp;T.rage=rage;return T}","  if(NV.sort){const m={ring:()=>ring(Q.ring[1]),moon,trap,cross:()=>cross(),shard:burstOut,reform,storm,gulf,rain:bellRain,glas};if(m[NV.sort]){m[NV.sort]();T.spell=sp;if(NV.sort==='gulf')T.rage=1;if(NV.sort==='rain')T.rage=2;return T}}\n  if(rage){(rage>1?bellWaves:gulf)();T.spell=sp;T.rage=rage;return T}")
rep("    plStep(dt);\n    learnBeam(dt);","    if(NV.pare)NV.pareAuto();plStep(dt);\n    learnBeam(dt);")
# --- Sans-Fond (41-sans-fond.js) ---
rep("function tent(c,p,w,al=1,crocs=0,fin=.12,tour=false,curl=0){if(al<=0||w<=.5)return;","function tent(c,p,w,al=1,crocs=0,fin=.12,tour=false,curl=0){if(al<=0||w<=.5)return;if(NV.on)return NV.tent(c,p,w,al,crocs,fin,tour,curl);")
rep("SF.gouffre=(c,t,r,a,M)=>{","SF.gouffre=(c,t,r,a,M)=>{if(NV.on)return NV.gouffre(c,t,r,a,M);")
rep("SF.corps=(c,x,y,r,t,a=1,o=1,Q={})=>{if(a<=0||r<2)return;","SF.corps=(c,x,y,r,t,a=1,o=1,Q={})=>{if(NV.on)return NV.corps(c,x,y,r,t,a,o,Q);if(a<=0||r<2)return;")
rep("SF.lien=(c,n,q,med,tentA,ph,t)=>{","SF.lien=(c,n,q,med,tentA,ph,t)=>{if(NV.on)return NV.lien(c,n,q,med,tentA,ph,t);")
# --- sorts et contres : formes communes aux deux scènes (42 et 45 ont chacune la leur) ---
def tous(x,y):rep(x,y,s.count(x))
tous("function gl(c,x,y,r,rgb,a){if(r<=0||a<=0)return;","function gl(c,x,y,r,rgb,a){if(r<=0||a<=0)return;if(NV.on)return NV.lueur(c,x,y,r,rgb==='255,246,204'?'255,226,140':rgb,a);")
tous("function ring(c,x,y,rx,ry,col,w){if(rx<=0||ry<=0)return;","function ring(c,x,y,rx,ry,col,w){if(rx<=0||ry<=0)return;if(NV.on)return NV.onde(c,x,y,rx,ry,col,w);")
tous("function sparks(c,x,y,k,n,d,col,seed=1){if(k<=0||k>=1)return;","function sparks(c,x,y,k,n,d,col,seed=1){if(k<=0||k>=1)return;if(NV.on)return NV.gerbe(c,x,y,k,n,d,col==='#fff3c4'?'#ffe49a':col,seed);")
tous("function bolt(c,a,b,w,al,seed){","function bolt(c,a,b,w,al,seed){if(NV.on)return NV.foudre(c,a,b,{w:w*1.2,al,seed:seed%97});")
tous("function faisceau(c,src,tx,full,al){if(al<=0)return;","function faisceau(c,src,tx,full,al){if(al<=0)return;if(NV.on)return NV.faisceau(c,src,tx,full,al);")
tous("function impactBoss(c,t,t0,p,col='#fff3c4'){const u=(t-t0)/.55;","function impactBoss(c,t,t0,p,col='#fff3c4'){const u=(t-t0)/.55;if(NV.on)return NV.impact(c,u,p);")
tous("function oeil(c,q,al){const[x,y]=bouche(q);","function oeil(c,q,al){const[x,y]=bouche(q);if(NV.on){NV.allume(q.nom||(q.r>0?'epL':'epR'),al);return NV.oeil(c,x,y,al)}")
tous("arcP=(c,a,m,b,k,w=7)=>{if(k<=0||k>=1.25)return;","arcP=(c,a,m,b,k,w=7)=>{if(k<=0||k>=1.25)return;if(NV.on)return NV.arcP(c,a,m,b,k,w);")
tous("suivre=(c,pts,k,w=6)=>{if(k<=0||k>=1.3)return;","suivre=(c,pts,k,w=6)=>{if(k<=0||k>=1.3)return;if(NV.on)return NV.suivre(c,pts,k,w);")
tous("zig=(c,a,b,k,seed,w=1)=>{if(k<=0)return;","zig=(c,a,b,k,seed,w=1)=>{if(k<=0)return;if(NV.on)return NV.foudre(c,a,b,{or:1,k,seed:Math.abs(Math.floor(seed))%97,w:5*w,br:2});")
tous("function charge(c,t,d,run){const k=S01(t,d,run-d),x=LAMP.x,y=LAMP.y,","function charge(c,t,d,run){if(NV.on)return NV.charge(c,t,d,run,LAMP.x,LAMP.y);const k=S01(t,d,run-d),x=LAMP.x,y=LAMP.y,")
rep("function apotheose(c,t,hit,p){const u=t-hit;if(u<0||u>1.5)return;","function apotheose(c,t,hit,p){const u=t-hit;if(u<0||u>1.5)return;if(NV.on)return NV.apotheose(c,u,p[0],p[1],typeof RM==='function'?RM():(LB.motion&&LB.motion.reduced()?.35:1));",2)
tous("function lambeau(c,t){","function lambeau(c,t){if(NV.on)return NV.lambeau(c,t);")
tous("function cerceau(c,x,y,r,s=1,o){","function cerceau(c,x,y,r,s=1,o){if(NV.on)return NV.cerceau(c,x,y,r,o);")
# --- forme I ---
rep("function eclair(c,t,t0,h,src){","function eclair(c,t,t0,h,src){if(NV.on)return NV.eclair(c,t,t0,h,src,IMP);",s.count("function eclair(c,t,t0,h,src){"))
tous("function eclairNuit(c,t,t0,h,src){","function eclairNuit(c,t,t0,h,src){if(NV.on)return NV.eclair(c,t,t0,h,src,IMP);")
tous("function dent(c,x,h,or){if(h<3)return;","function dent(c,x,h,or){if(h<3)return;if(NV.on)return NV.dent(c,x,h,or);")
rep("dent(c,x,(38+u*62+(i%2)*12)*eo(a)*b)","dent(c,x,(38+u*62+(i%2)*12)*(NV.on?NV.rebond(a):eo(a))*b)")
rep("c.fillStyle=i%2?'#2f8a92':'#175560';c.fill();c.strokeStyle='#021016';","if(NV.on)NV.roche(c,s,i);else{c.fillStyle=i%2?'#2f8a92':'#175560';c.fill()}if(NV.on){c.restore();continue}c.strokeStyle='#021016';")
rep("  if(t<=t0||t>=ti+.7)return;const A_=wrapPts(w,t,i);","  if(NV.on)return NV.fouetFx(c,t,t0,ti,IMP);\n  if(t<=t0||t>=ti+.7)return;const A_=wrapPts(w,t,i);")
rep("  cerceau(c,x,y,o.r+r,1,o)}\n","  if(NV.on&&t>=tl&&okT==null)NV.sillage(c,j=>{const k=ei(S01(t-j,tl,ti-tl));return[lp(o.x,IMP.x,k),lp(o.y,IMP.y,k)-Math.sin(Math.PI*k)*60]},30,false);\n  cerceau(c,x,y,o.r+r,1,o)}\n")
rep("const RIPP={bolt:o=>","NV.rip1(RIPF,{L0,H0,boucheL,SOMMET,IMP,POSEB,MIDX});\nconst RIPP={bolt:o=>")
rep("D.dot(ctx,px,py,9,'#eafeff');D.ring(ctx,px,py,15,6,'rgba(120,230,255,.8)',2.5)","if(NV.on)NV.leurre(ctx,px,py);else{D.dot(ctx,px,py,9,'#eafeff');D.ring(ctx,px,py,15,6,'rgba(120,230,255,.8)',2.5)}")
rep("    if(h>2){const g=ctx.createLinearGradient(0,MG-h,0,MG);","    if(NV.on)NV.eau(ctx,x,h,gt,i);\n    else if(h>2){const g=ctx.createLinearGradient(0,MG-h,0,MG);")
rep("const a=1-clamp((gt-th.tb)/.6,0,1),w=120;ctx.save();","const a=1-clamp((gt-th.tb)/.6,0,1),w=120;if(NV.on)NV.cone(ctx,top,tx,24,w*(1+.03*Math.sin(gt*38)),a,rt,MG+6);else{ctx.save();")
rep("ctx.lineTo(tx+40,MG+6);ctx.lineTo(top[0],top[1]+7);ctx.fill();ctx.restore();","ctx.lineTo(tx+40,MG+6);ctx.lineTo(top[0],top[1]+7);ctx.fill();ctx.restore()}")
# --- forme II ---
rep("function scene(c,t,s){const pose=POSE1(s.T);","function scene(c,t,s){const cu=gt-S.bossFlash;NV.flash2=NV.on&&cu>=0&&cu<.16?1-cu/.16:0;const pose=POSE1(s.T);")
rep("  eclatee(c,pose,med,t,s.tent!=null?s.tent:.75,true)}","  eclatee(c,pose,med,t,s.tent!=null?s.tent:.75,true);NV.flash2=0}")
rep("if(jonc)JC.ceinture2(c);","if(jonc)NV.on?NV.ceinture2(c):JC.ceinture2(c);")
rep("function chaineS(c,a,b,sag){","function chaineS(c,a,b,sag){if(NV.on)return NV.chaineOr(c,a,b,sag);")
rep("function bronze(c,x,y,s,rot,a){if(a<=0)return;c.save();","function bronze(c,x,y,s,rot,a){if(a<=0)return;if(NV.on)return NV.bronze(c,x,y,s,rot,a);c.save();")
rep("function planche(c,x,y,a,L){","function planche(c,x,y,a,L){if(NV.on)return NV.planche(c,x,y,a,L);")
rep("function lampe(c,m,v,fort){","function lampe(c,m,v,fort){if(NV.on)return NV.lampion(c,m,v,fort,IMP);")
rep("function roue(c,t,k,x,y,a){if(a<=0)return;const r=lp(175,95,k);","function roue(c,t,k,x,y,a){if(a<=0)return;const r=lp(175,95,k);if(NV.on)return NV.roue(c,x,y,r,lp(.36,1,k),-t*9*k,false,a,k);")
rep("ln(c,p,`rgba(${i%5?'120,226,214':'236,255,250'},${asp*Math.min(1,u*2.5)*.7})`,(1-u)*(i%7?2.4:6)+.6)}","if(NV.on)NV.souffle(c,p,`rgba(${i%5?'120,226,214':'236,255,250'},${asp*Math.min(1,u*2.5)*.75})`,(1-u)*(i%7?3:7.5)+.8);else ln(c,p,`rgba(${i%5?'120,226,214':'236,255,250'},${asp*Math.min(1,u*2.5)*.7})`,(1-u)*(i%7?2.4:6)+.6)}")
rep("const RIPKEY={","NV.rip2(RIP,{L0,H0,GUEULE,MED,LAMP,IMP,gueuleOr});\nconst RIPKEY={")
rep("if(!o)return;const[px,py]=POSTE[i];\n    let bx=","if(!o)return;NV.allume(nm,k);const[px,py]=POSTE[i];\n    let bx=")
rep("if(!o)return;const[px,py]=POSTE[i];o.x=lp(o.x,px,k)","if(!o)return;NV.allume(nm,k);const[px,py]=POSTE[i];o.x=lp(o.x,px,k)")
rep("PIEGE().forEach(([n,px,py,sz],i)=>{const o=p[n];if(!o)return;","PIEGE().forEach(([n,px,py,sz],i)=>{const o=p[n];if(!o)return;NV.allume(n,v);")
# --- demi-tour et déploiement : plus de dessin écrasé ni étiré ---
rep("if(sp){const k=Math.cos(sp);","NV.spin=NV.on?sp:0;NV.leve=NV.on?gk:0;if(sp&&!NV.on){const k=Math.cos(sp);")
rep("if(gk>0){ctx.translate(D.TX,MG);ctx.scale(1+.08*gk,1+.24*gk);","if(gk>0&&!NV.on){ctx.translate(D.TX,MG);ctx.scale(1+.08*gk,1+.24*gk);")
rep("if(v>.15)chair(c,q.P,17,.55);","if(v>.15&&!NV.on)chair(c,q.P,17,.55);")

# --- entrée, passage, mort (84-cine-phases.js : effets communs, phase III seulement) ---
rep("function etoile(c,x,y,r,col,n=8,rot=0){","function etoile(c,x,y,r,col,n=8,rot=0){if(NV.on&&S.phase===3)return NV.astre(c,x,y,r,col,n,rot);")
rep("function eclats(c,x,y,k,n,dist,col,seed){if(k<=0||k>=1)return;","function eclats(c,x,y,k,n,dist,col,seed){if(k<=0||k>=1)return;if(NV.on&&S.phase===3)return NV.gerbe(c,x,y,k,n,dist,col,seed%23);")
rep("function foudre(c,x0,y0,x1,y1,w,a,seed){if(a<=0)return;","function foudre(c,x0,y0,x1,y1,w,a,seed){if(a<=0)return;if(NV.on&&S.phase===3)return NV.foudre(c,[x0,y0],[x1,y1],{or:1,w:w*1.15,al:a,seed:Math.abs(seed)%97+1});")
rep("    [[pw,'rgba(255,214,110,.5)'],[pw*.6,GOR],[pw*.28,CRM]].forEach(([w,col])=>{c.save();c.globalAlpha=a;","    if(NV.on)NV.pilier(c,med.x,med.y,a,q);else [[pw,'rgba(255,214,110,.5)'],[pw*.6,GOR],[pw*.28,CRM]].forEach(([w,col])=>{c.save();c.globalAlpha=a;")
rep("  pieces(c,pose,ancien?{ancien:true}:","  if(NV.on&&dansCage)NV.montee(c,t,(c,t,s,l)=>{s.cast=l;sceneTour(c,t,s)});else pieces(c,pose,ancien?{ancien:true}:")
rep("  fenetres(c,seg01(t,10.1,.5));","  if(!NV.on)fenetres(c,seg01(t,10.1,.5));")
rep("  if(s>0&&s<1){const ox=TX-142,oy=G-273,bxf=lp(940,-60,s);","  if(NV.on&&s>0&&s<1){NV.cone(c,NV.bouche0||[TX-142,G-273],lp(940,-60,s),9,52,1,t,G+4)}else if(s>0&&s<1){const ox=TX-142,oy=G-273,bxf=lp(940,-60,s);")
# glas : l'assaut final forcé ; onde et annonce redessinées
rep("storm,gulf,rain:bellRain,glas};","storm,gulf,rain:bellRain,glas:()=>{S.finalDone=true;glas()}};")
rep("const rr=GLAS_FX.ring*(1-a)+40;c.strokeStyle='rgba(10,4,2,.6)';","if(NV.on){NV.glasTon(c,BX,BY-40,a,GLAS_FX.ring);if(gt<th.tl)continue}else{const rr=GLAS_FX.ring*(1-a)+40;c.strokeStyle='rgba(10,4,2,.6)';")
rep("c.strokeStyle=`rgba(255,240,200,${.5+.5*a})`;c.lineWidth=3.5;c.stroke()}\n","c.strokeStyle=`rgba(255,240,200,${.5+.5*a})`;c.lineWidth=3.5;c.stroke()}}\n")
rep("fa=1-D.S01(gt,th.ti,.45),sc=1+.5*k;","fa=1-D.S01(gt,th.ti,.45),sc=1+.5*k;if(NV.on)NV.glasOnde(c,x,D.IMP.y,sc,fa,GLAS_FX.w);else")

# --- planche seulement : ralenti, Veilleur à côté du boss ---
rep("function loop(now){","function loop(now){now=NV.horloge(now);")
rep("function sceneTour(c,t,s){JON=true;try{sceneTour0(c,t,s)}finally{JON=false}}","function sceneTour(c,t,s){NV.temoin(c,t);JON=true;try{sceneTour0(c,t,s)}finally{JON=false}}")
rep("function scene(c,t,s){const cu=gt-S.bossFlash;","function scene(c,t,s){NV.temoin(c,t);const cu=gt-S.bossFlash;")

# --- les bras des pièces de devant d'abord, la jupe une seule fois, puis les pièces : aucun bras coupé ---
rep("  devant.forEach(n=>{lien(n);une(n)});if(pose.tete&&pose.tete.z===-2)une('tete')}","  if(NV.on){NV.sansJupe=false;if(tent>0&&devant.length){NV.sansJupe=true;devant.forEach(lien);NV.sansJupe=false;NV.jupe(c)}devant.forEach(une)}else devant.forEach(n=>{lien(n);une(n)});if(pose.tete&&pose.tete.z===-2)une('tete')}")
rep("derriere.filter(n=>SOUCHE.has(n)).forEach(une);if(jonc)NV.on?NV.ceinture2(c):JC.ceinture2(c);","const socle=c0=>{const c1=c;c=c0;derriere.filter(n=>SOUCHE.has(n)).forEach(une);if(jonc)NV.on?NV.ceinture2(c):JC.ceinture2(c);c=c1};if(NV.on&&!(NV.flash2>0))NV.lot('souche',c,[...NV.clePose(pose,derriere.filter(n=>SOUCHE.has(n))),jonc?1:0],TX-260,110,540,G-78,socle);else socle(c);")
rep("derriere.filter(n=>!SOUCHE.has(n)&&!(n==='tete'&&pose.tete.z===-2)).forEach(n=>{lien(n);une(n)});","NV.sansJupe=NV.on;derriere.filter(n=>!SOUCHE.has(n)&&!(n==='tete'&&pose.tete.z===-2)).forEach(n=>{lien(n);une(n)});NV.sansJupe=false;")
# Morse sur les nouveaux récifs : la mer se noircit derrière le pont (jamais une bande par-dessus) ; le sillon du faisceau devient une ligne d'écume effilée
rep("const m=ok()?morseK():0;if(m>0){","const m=ok()?morseK():0;NV.morse=m;if(m>0&&!PL.on()){")
rep("function sillon(D,th,X){","function sillon(D,th,X){if(NV.on)return NV.sillon(ctx,th,X);")

# --- l'entrée part de l'épave du nouvel Ancien (CN2.epave), chaque pièce de la place qu'elle y occupe ---
rep("const F=CFX,COEUR={x:TX-17,y:G-158},burst=3.5;","const F=CFX,COEUR=NV.on?{x:TX-18,y:G-66}:{x:TX-17,y:G-158},burst=3.5;")
rep("const E=carcasse(n,E0),sol=!!GIT[n];","const E=NV.on?NV.epave(n,E0):carcasse(n,E0),sol=NV.on?NV.auSol(n):!!GIT[n];")
rep("c.restore()}else mettre(c,PC.cape,q)}","c.restore()}else if(!NV.on)mettre(c,PC.cape,q)}")
rep("if(NV.on&&dansCage)NV.montee(","if(NV.on&&ancien)NV.dessineEpave(c,t);else if(NV.on&&dansCage)NV.montee(")
rep("  if(ancien&&t>1.9){const k=seg01(t,1.9,1.6);glow(c,COEUR.x,COEUR.y,70+k*110,'111,240,255',.3+k*.5);","  if(ancien&&t>1.9){const k=seg01(t,1.9,1.6);glow(c,COEUR.x,COEUR.y,70+k*110,'111,240,255',.3+k*.5);if(!NV.on){")
rep("tr(c,d,'#d4feff',1.4+k*2);c.restore()});c.restore()}","tr(c,d,'#d4feff',1.4+k*2);c.restore()});c.restore()}}")

# --- coup reçu : le jeu décale et penche le boss d'un bloc (recul, bascule, « ko »). Ici rien ne bascule : socle, chaînes et tissu ne bougent pas, chaque pièce réagit seule (NV.coup) ---
rep("const body=f=>{if(!rc&&!hu){f();return}","const body=f=>{if(!rc&&!hu||ph===3&&NV.on){f();return}")
rep("  if(ko)for(const n in pose)if(!SOUCHE.has(n)){const h=(G-pose[n].y)/360;","  if(ko&&!NV.on)for(const n in pose)if(!SOUCHE.has(n)){const h=(G-pose[n].y)/360;")
rep("  if(ko){med.clos=","  if(NV.on)NV.coup2(med,pose,ko,n=>SOUCHE.has(n));else if(ko){med.clos=")
rep("mv('brasLB','x',meca(t,K_LB));","if(!NV.on)mv('brasLB','x',meca(t,K_LB));")
