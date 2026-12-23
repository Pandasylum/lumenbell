# points où les nouvelles fins se branchent sur le code du jeu
k1="S.mode==='ko'&&S.ph===1&&FIN1.on"
rep("return{egare,morceau,bouts,","return{racine,egare,morceau,bouts,")
# les mains ne passent pas sous terre (corps à genoux)
rep("const hv=1-.55*vol,hj=","if(o.sol){hn[1]=Math.min(hn[1],-13);hf[1]=Math.min(hf[1],-13)}const hv=1-.55*vol,hj=")
# racine rompue : la souche reste
rep("c.scale(g,g);pose('R'+k+'.'+i+x,bx,dr);","c.scale(g,g);if(o.cas&&o.cas[i])FIN1.souche(c,k,i,dr,bx);else pose('R'+k+'.'+i+x,bx,dr);")
rep("(l+5)*spk,","(l+5)*(o.cas&&o.cas[i]?.01:spk),");rep("l*spk,-s.a*.8,","l*(o.cas&&o.cas[i]?.01:spk),-s.a*.8,")
# la bande
i=s.index("function drawBoss(t,ov,acts){");s=s[:i]+lire('fin1.js')+"\n"+s[i:]
rep("elan(t,ov);prepare(t);","elan(t,ov);prepare(t);const F1="+k1+";if(F1)acts=acts.concat(FIN1.pieces(t));")
rep("const f=ko?chute(i,t-S.fall[i]):null,","const f=F1?FIN1.chute2(i,t):ko?chute(i,t-S.fall[i]):null,")
rep("reach:f?0:o.reach||0","reach:f?f.o.reach||0:o.reach||0")
rep("ord.forEach((it,n)=>un(it,n,true));","if(F1)FIN1.feuilles(t-S.koT,false);ord.forEach((it,n)=>un(it,n,true));")
rep("cassees(t)}\n","cassees(t);if(F1)FIN1.apres(t-S.koT)}\n")
# le réseau se retire
rep("rac=(P,w0,w1,hz)=>{let g=","WK_="+k1+"?FIN1.reseau(t):1,rac=(P,w0,w1,hz)=>{if(WK_<1){P=P.slice(0,Math.ceil(P.length*WK_));if(P.length<3)return;const w=.35+.65*WK_;w0*=w;w1*=w}let g=")
rep("key=[m.a,m.d,m.e,m.f,ids.join()].join('|')","key=[m.a,m.d,m.e,m.f,ids.join(),WK_.toFixed(3)].join('|')")
rep("bandIds(now);ov=bossOv(now);","bandIds(now);ov="+k1+"?FIN1.ov(now):bossOv(now);")
# Veilleur, caméra, bandes
rep("if(S.mode==='ko'){const E=P1.end,u=t-S.koT,uc=S.cnt","if("+k1+"){const h=FIN1.hero(t-S.koT);if(h)return h}if(S.mode==='ko'){const E=P1.end,u=t-S.koT,uc=S.cnt")
rep("if(S.mode==='ko'&&S.ph!==2){const u=t-S.koT,k=TRZ.camK(u);","if("+k1+")return FIN1.cam(t-S.koT);if(S.mode==='ko'&&S.ph!==2){const u=t-S.koT,k=TRZ.camK(u);")
rep("if(u<E.glas)return;const k=ez(clp((u-E.glas)/.8,0,1));","const gb=FIN1.on?FIN1.AN.bandes:E.glas;if(u<gb)return;const k=ez(clp((u-gb)/.8,0,1));")
rep("rageMid(now);const L=drawHero(now);","rageMid(now);const L=drawHero(now);if("+k1+")FIN1.lueur(now-S.koT,L);")
rep("for(const i of IDS){const f=t-S.fall[i],v=f-","if(!FIN1.on)for(const i of IDS){const f=t-S.fall[i],v=f-")

rep("X.fillStyle='#000';X.fillRect(0,0,W,62*k);X.fillRect(0,H-62*k,W,62*k)}}","const hb=FIN1.on?24:62;X.fillStyle='#000';X.fillRect(0,0,W,hb*k);X.fillRect(0,H-hb*k,W,hb*k)}}")

# paupières closes ; pièces dessinées entières (sans pavés : au penché, leurs bords faisaient des dents)
rep("  if(CO[1]&&!tun){c.save();const cg=gTet","  if(o.dort>.01)FIN1.paup(c,k,o.dort,mx);if(CO[1]&&!tun){c.save();const cg=gTet")
rep("const oc=OC&&OC.length?G.getTransform():null;if(oc&&cache(oc,s.x","const oc=!FIN1.entier&&OC&&OC.length?G.getTransform():null;if(oc&&cache(oc,s.x")
rep("if(!s.p){G.drawImage(s.e,s.x,s.y,s.w,s.h);return}","if(!s.p||FIN1.entier){G.drawImage(s.e,s.x,s.y,s.w,s.h);return}")
rep("const F1="+k1+";","const F1="+k1+";FIN1.entier=F1;")
rep("if(F1)FIN1.apres(t-S.koT)}","if(F1)FIN1.apres(t-S.koT);FIN1.entier=false}")
rep("zc=S.mode==='intro'?1.25:1;","zc=S.mode==='intro'?1.25:F1?1.25:1;")
# ---- phase II ----
k2="S.mode==='ko'&&S.ph===2&&D2.FIN2.on"
rep("function draw(t){\n  const intro=S.mode==='intro',ko=",lire('fin2.js')+"\nfunction draw(t){\n  const F2=S.mode==='ko'&&FIN2.on,intro=S.mode==='intro',ko=")
rep("ku=ko?Math.min(t-S.koT,P2.ko.end):-1","ku=ko?F2?t-S.koT:Math.min(t-S.koT,P2.ko.end):-1")
rep("const split=ko?E3(","const split=F2?0:ko?E3(");rep("fall=ko?EIO(","fall=F2?FIN2.fall(ku):ko?EIO(");rep("drop=ko?EIO(","drop=F2?FIN2.drop(ku):ko?EIO(")
rep("  else if(ko){P=Object.assign({},IDLE);","  else if(F2){P=FIN2.chef(ku,Bt);shake=ku<H0?Math.max(...BIG.bind.map(b=>bmp(ku-b,.02,.2)*2.5)):FIN2.secousse(ku)}\n  else if(ko){P=Object.assign({},IDLE);")
rep("dn:play?lerp(150,","dn:F2?P.dn:play?lerp(150,")
rep("  if(split<=0){X.save();if(ms)","  if(F2){FIN2.masse(ku,t,rgm,0);ch=drawChef(true);FIN2.masse(ku,t,rgm,1);FIN2.eclat(ku,t)}\n  else if(split<=0){X.save();if(ms)")
rep("  rageMid2(t);","  if(F2)FIN2.dessous(ku);rageMid2(t);")
rep("return{draw,IDLE,PO,lp,loc,ctrTime,","return{FIN2,draw,IDLE,PO,lp,loc,ctrTime,")
rep("if((S.mode==='ko'||S.mode==='card')&&S.ph===2&&","if("+k2+"){const h=D2.FIN2.hero(t-S.koT);if(h)return h}if((S.mode==='ko'||S.mode==='card')&&S.ph===2&&")
rep("if("+k1+")return FIN1.cam(t-S.koT);","if("+k1+")return FIN1.cam(t-S.koT);if("+k2+")return D2.FIN2.cam(t-S.koT);")
rep("  if(S.ph===3){D3.over(X,t);return}","  if(S.ph===3){D3.over(X,t);return}if("+k2+")D2.FIN2.bandes(t-S.koT);")
rep("Math.max(96,Math.min(208,St.dn","Math.max(FIN1.on?30:96,Math.min(208,St.dn")
rep("const lift=gather*(1-fall),feetY=lerp(GY,372,lift),sc=ko?","const Pl=F2?FIN2.place(ku):null,lift=gather*(1-fall),feetY=Pl?Pl.y:lerp(GY,372,lift),sc=Pl?Pl.s:ko?")
rep("cxh=ko?lerp(CXc,700,fall)","cxh=Pl?Pl.x:ko?lerp(CXc,700,fall)")
rep("if(drop<=0){const h=CH.toG(o,o.hN)","if(drop<=0&&!(F2&&ku>=8.95)){const h=CH.toG(o,o.hN)")
rep("if(drop>0)RAM.staffFall(","if(F2)FIN2.baton(ku,t);if(drop>0)RAM.staffFall(")
rep("if(dodo){c.fillStyle='rgba(0,0,0,.5)'","if(dodo&&!(o.staff&&o.staff.air)){c.fillStyle='rgba(0,0,0,.5)'")
rep("dn:F2?P.dn:","air:F2&&ku<4.52,dn:F2?P.dn:")
