# points où les gestes se branchent sur le code du jeu
i=s.index("function sceneStump(c,lt,T,o){");s=s[:i]+lire('gestes3.js').replace('return A_})();',lire('contres3.js')+lire('rages3.js')+'return A_})();')+"\n"+s[i:]
rep("function sceneStump(c,lt,T,o){o=o||{};const wd=GS().wd||{},A=o.A||armsRest(T);if(wd.armR)delete A.R;","function sceneStump(c,lt,T,o){o=o||{};const wd=GS().wd||{},A0=o.A||armsRest(T),G=!GES.on?null:o.nm?GES.souche(o.nm,lt,T,o):GES.souR(lt,T,o,A0),A=G?G.A:A0;if(wd.armR)delete A.R;")
rep("wd.armR?{sh:{R:'torn'}}:{},o.S||{})),A,T,lt,o.hits);","wd.armR?{sh:{R:'torn'}}:{},o.S||{},G?G.S:{})),A,T,lt,G?null:o.hits);if(G)G.fin(S);")
rep("boss:c=>{drawStump(c,S);drawArms(c,S,A,o.vein)}},o.F||{}))}","boss:c=>{drawStump(c,S);drawArms(c,S,A,o.vein);if(G)G.sol(c)}},o.F||{}))}")
for nm,av in [('semis','sceneStump(c,lt,T,{S:{shake:sh*2.5},A,'),('ronde','sceneStump(c,lt,T,{A,hits:H_.map(h=>h[1]).concat(Q.sw'),('ves','sceneStump(c,lt,T,{S:{vein:dig*.4},A,'),('ports','sceneStump(c,lt,T,{A,hits:taps.concat(H_.map(h=>h[1])),F:{hero:heroCombo(lt,taps,H_),mid:c=>Q.forEach(([ti,o])=>porteur')]:
    rep(av,av.replace("T,{","T,{nm:'%s',"%nm))
rep("P.vein=low*.5;P.x+=84*low;","P.vein=low*.5;P.x+=84*low;if(GES.on)GES.bois(P,lt,taps,H_,low);")
rep("return{draw,over,cam,SC,","return{GES,draw,over,cam,SC,")

# les contres : le corps qui encaisse, et la nuit derrière lui à la place de l'éclair blanc
i=s.index("function addO(ov,i,o){");s=s[:i]+lire('contres1.js').replace('return A})();',lire('rages1.js')+'return A})();')+"\n"+s[i:]
rep("    if(c.kind==='bell')addO(ov,srcOf('ecorce'),hurtO(u-KI));","""    if(CTN.on&&['bell','shards','ray','wave','petals'].includes(c.kind)){const k=c.kind,Z=k==='bell'?[srcOf('ecorce')]:k==='ray'?[(ser.th.filter(x=>(x.k==='liane'||x.k==='lianeB')&&x.res==='ok').pop()||{src:LD}).src]:k==='shards'?[...new Set(ser.th.filter(x=>(x.k==='thorn'||x.k==='back')&&x.res==='ok').map(x=>x.src))]:[LD];c.srcs=Z.length?Z:[LD];CTN.p1(ov,c,u,c.srcs)}
    else if(c.kind==='bell')addO(ov,srcOf('ecorce'),hurtO(u-KI));""")
rep("DY3.bande(ov,t);return ov}","DY3.bande(ov,t);if(CTN.on&&S.mode==='play')CTN.pousse(ov,t);return ov}")
rep("if(K)K(u,L,ser)}","if(K)K(u,L,ser);if(CTN.on)CTN.terre(c,u)}")
rep("if(S.flashHit>0){X.fillStyle='rgba(255,251,227,'","if(!CTN.on&&S.flashHit>0){X.fillStyle='rgba(255,251,227,'")
rep("if(S.ph===1)decor(X,W,H,now,{});","if(S.ph===1){decor(X,W,H,now,{});CTN.voile()}")
rep("decor(X,W,H,t,BRANCH.broken()?{branch:BRANCH.back}:{});","decor(X,W,H,t,BRANCH.broken()?{branch:BRANCH.back}:{});CTN.voile();")
rep("BRANCH.ground(c);","BRANCH.ground(c);CTN.voile();")
rep("const fl=imp(LB.impact.flash);","const fl=CTN.on?0:imp(LB.impact.flash);")
rep("else if(CTR2[c.cn])P=lp(P,PO.stagger,.95*bmp(t-c.t0-c.hitAt,.04,1.3));","else if(CTN.on&&(CTR2[c.cn]||c.cn==='boule'))P=CTN.chef(P,c.cn,t-c.t0-c.hitAt,{lp,PO,IDLE});else if(CTR2[c.cn])P=lp(P,PO.stagger,.95*bmp(t-c.t0-c.hitAt,.04,1.3));")
rep("if(u>.6&&u<1.2)o.fx.thud=u-.6;","if(CTN.on&&g.sp==='marcheur')P=CTN.marcheur(P,u,H,{lp,PO});if(u>.6&&u<1.2)o.fx.thud=u-.6;")
rep("ms=CN&&CN.K.ms?CN.K.ms(CN.u,CN.cf):0;","ms=(CN&&CN.K.ms?CN.K.ms(CN.u,CN.cf):0)+(CTN.on?CTN.ms(t):0);")
rep("function sceneS(u,T,h,F){sceneStump(null,u,T,{S:stumpS(u,h),A:armsRest(T),F})}","function sceneS(u,T,h,F,nm){sceneStump(null,u,T,{nm,S:stumpS(u,h),A:armsRest(T),F})}")
rep("boss:c=>stag(c,stagIdle(T,Object.assign({pal:2},pose)))},F))}","boss:c=>stag(c,stagIdle(T,Object.assign({pal:2},GES.on&&nm?GES.cerf(nm,u):pose)))},F))}")
rep("function sceneC(T,pose,F){","function sceneC(T,pose,F,nm,u){")
import re as _r
def fin(k,av,ap):
    global s
    i=s.index('CTR.%s={'%k);j=s.index(av,i);s=s[:j]+ap+s[j+len(av):]
for k in ['ronce','ronde','vesse','bougies']:
    i=s.index('CTR.%s={'%k);j=s.index('\n',s.index('})}};',i)-1);j=s.index('})}};',i);s=s[:j]+"},'c_%s')}};"%k+s[j+5:]
for k in ['essaim','arche','fleur','rafale']:
    i=s.index('CTR.%s={'%k);j=s.index('}})}};',i);s=s[:j]+"}},'%s',u)}};"%k+s[j+6:]
i=s.index("reg('brame'");j=s.index("P.vein=.5*up;",i)+len("P.vein=.5*up;");s=s[:j]+"if(GES.on)GES.brame(P,lt,Q);"+s[j:]

# le corps du contre passe devant celui du sort fini (aujourd'hui la scène du sort garde le corps jusqu'à son terme et le Cerf ne bronche pas) ; il en part sans saut
rep("LY.F.vxs=VXS;out.push(LY)}}","LY.F.vxs=VXS;LY.F.st=sp.st;out.push(LY)}}")
rep("const bf=F.filter(f=>f.boss).pop(),behind","const bf=GES.on?GES.corps(F,g):F.filter(f=>f.boss).pop(),behind")
rep("function stag(c,o){o=DY3.cerf(o);","function stag(c,o){if(GES.cap){GES.cap(o);return}o=DY3.cerf(o);")

rep("const fl=H_.reduce(","const fl=CTN.on?0:H_.reduce(")

rep("hitStar(X,Hh,v,200)","hitStar(X,Hh,v,CTN.on?115:200)")

# le creux d'un sort (il se penche, il écoute) laisse la place au geste
rep("function chef(P,t){const k=kk;","function chef(P,t){const k=kk*(CTN.on?1-CTN.g:1);")
rep("function playPose(t){","function playPose(t){CTN.g=0;")

# la souche plie depuis ses racines, qui restent en terre (avant : tout le tronc pivotait d'un bloc et ses racines sortaient sous le talus)
assert s.count("c.rotate(S.lean);if(S.bs)")==2;s=s.replace("c.rotate(S.lean);if(S.bs)","if(CTN.on)c.transform(1,0,-S.lean,1,0,0);else c.rotate(S.lean);if(S.bs)")

# ---- rages et ultimes ----
rep("else if(c.kind==='r1'){const HR","else if(CTN.on&&(c.kind==='r1'||c.kind==='r2'))CTN.foudre1(ov,u);else if(c.kind==='r1'){const HR")
rep("{const k=bmp(u-(x.ti-g.st-.45),.16,.4);if(k>0)P=lp(P,PO.plant,k*.7)})}","{const k=CTN.on?0:bmp(u-(x.ti-g.st-.45),.16,.4);if(k>0)P=lp(P,PO.plant,k*.7)});if(CTN.on){CTN.g=1;P=CTN.arme(P,u,g.list.filter(x=>x.g==='tap').map(x=>x.ti-g.st),{lp,PO})}}")
rep("P=lp(P,PO.stagger,jk*.5);P.hd=(P.hd||0)-.3*jk}}","if(CTN.on){CTN.g=1;P=CTN.jette(P,u,g.list.map(x=>x.ti-g.st),J)}else{P=lp(P,PO.stagger,jk*.5);P.hd=(P.hd||0)-.3*jk}}}")
rep("if(c.cn==='rage'&&c.ser.rage){const ws=","if(CTN.on&&c.cn==='rage'&&c.ser.rage){CTN.g=1;o.hurt=0;P=CTN.foudre2(P,t-c.t0,BIG,P2.branch.whack[c.ser.rage>1?1:0],{lp,PO})}else if(c.cn==='rage'&&c.ser.rage){const ws=")
rep("RAGESC=Z.rage;LY=null;Z.fn(null,lt,t);","RAGESC=Z.rage;LY=null;GES.nm=sp.nm;GES.ca=CAV;Z.fn(null,lt,t);GES.nm=null;GES.ca=999;")
rep("head:Math.sin(t*.6+1)*.03},{pal:2}))});","head:Math.sin(t*.6+1)*.03},{pal:2},GES.on?GES.rugit({neck:Math.sin(t*.8)*.02,head:Math.sin(t*.6+1)*.03},t):null))});")
rep("  if(w>0&&w<1){P.pitch+=.12*Math.sin(w*Math.PI);P.jaw=1}","  if(GES.on)GES.cerR('rage1c',P,lt,ca);else if(w>0&&w<1){P.pitch+=.12*Math.sin(w*Math.PI);P.jaw=1}")
rep("if(lt<2.3){const r=bump(lt,.2,.6,2.2);P.head+=.15*r;P.jaw=r*.6}","if(lt<2.3){const r=bump(lt,.2,.6,2.2);P.head+=.15*r;P.jaw=r*.6}if(GES.on)GES.cerR('rage2c',P,lt,ca);")
rep("if(u<2.3){const r=bump(u,.2,.6,2.2);base.head+=.15*r;base.jaw=r*.6}","if(u<2.3){const r=bump(u,.2,.6,2.2);base.head+=.15*r;base.jaw=r*.6}if(GES.on)GES.cerR('ultc',base,Math.min(u,imp),ca);")
i=s.index("reg('ults',18");j=s.index("  frame(c,T,{cu:lt-ca,big:1,piece:1,",i);s=s[:j]+"  const G=GES.on?GES.souR(lt,T,{S:{vein:rg,trail:rg}},A):null;\n"+s[j:]
j=s.index("drawStump(c,S);drawArms(c,S,A,rg)}else emergence",i)
s=s[:j]+"if(G){S.lean=(S.lean||0)+G.S.lean;S.shake+=G.S.shake;S.jaw=G.S.jaw;S.bs=S.bs||[1,1];G.fin(S)}"+s[j:].replace('drawArms(c,S,A,rg)}else emergence','drawArms(c,S,A,rg);if(G)G.sol(c)}else emergence',1)

# ---- le Marcheur de la phase II sort de derrière le flanc de la masse, il ne marche plus dessus ----
rep("  const Z=PHs(),st=th.ti-Z.walk,u=clp((t-st)/Z.walk,0,1);return{x:","  if(CTN.on&&S.ph===2)return CTN.flanc(th,t);\n  const Z=PHs(),st=th.ti-Z.walk,u=clp((t-st)/Z.walk,0,1);return{x:")
rep("return[w.x+46,w.y,w.s]}","return[w.x+46,w.y+(CTN.on&&S.ph===2?CTN.PAS.bas:0),w.s]}")
rep("x=w.x,y=w.y,s=w.s,ph=w.still?0:x*.065,id=","x=w.x,y=w.y+(CTN.on?CTN.pied(th,d):0),s=w.s,ph=w.still?0:w.ph!=null?w.ph:x*.065,id=")
rep("out.push({y:th.k==='hid'&&!th.res","out.push({der:CTN.on&&S.ph===2&&th.res!=='ok'&&th.res!=='bad',y:th.k==='hid'&&!th.res")
rep("  let ch;\n  if(ko){FIN2.masse(","  const AC=play?actors(t):[];for(const a of AC)if(a.der)a.fn();   /* encore derrière le flanc : peints avant la masse */\n  let ch;\n  if(ko){FIN2.masse(")
rep("for(const a of actors(t))a.fn()}\n  /* le Veilleur","for(const a of AC)if(!a.der)a.fn()}\n  /* le Veilleur") if "for(const a of actors(t))a.fn()}\n  /* le Veilleur" in s else rep("for(const a of actors(t))a.fn()}","for(const a of AC)if(!a.der)a.fn()}")

# ---- rage 1 de la phase I : la ronce descend de la voûte avec les autres, au premier plan ; elle ne monte plus par-dessus l'égaré ----
rep("function coilPts(x,y,g,t,j){const C=P1.rage1.coil,","function coilPts(x,y,g,t,j){if(CTN.on)return CTN.pend(g,t,j);const C=P1.rage1.coil,")
rep("X.save();X.globalAlpha*=1-gone;\n  X.fillStyle='#0a0704';X.beginPath();X.ellipse(x,y+3,34*k,7*k,0,0,TAU);X.fill();\n","X.save();X.globalAlpha*=1-gone;\n  if(CTN.on)CTN.voute(t,k,burn);else{X.fillStyle='#0a0704';X.beginPath();X.ellipse(x,y+3,34*k,7*k,0,0,TAU);X.fill()}\n")
rep("  for(const [dx,dy,w] of[[-46,8,11],[40,7,10],[-14,10,8]])vineS(","  if(!CTN.on)for(const [dx,dy,w] of[[-46,8,11],[40,7,10],[-14,10,8]])vineS(")
rep("tip=[Hd[0]-20*k,Hd[1]-6*k];vineS([[Hd[0]+3,Hd[1]+8],","tip=[Hd[0]-20*k,Hd[1]+(CTN.on?9:-6)*k];vineS([[Hd[0]+3,Hd[1]+(CTN.on?-8:8)],")
rep("drawCoil(bx,by,g,t,bu,gone);if(t>=st+R.coil.t0)solImpact(","drawCoil(bx,by,g,t,bu,gone);if(CTN.on)CTN.pluieF(t-st-R.coil.t0);else if(t>=st+R.coil.t0)solImpact(")
rep("mid=[lerp(H[0],PIMP[0],.5),Math.min(H[1],PIMP[1])-60];","mid=CTN.on?[lerp(H[0],PIMP[0],.5)-6,lerp(H[1],PIMP[1],.5)-26]:[lerp(H[0],PIMP[0],.5),Math.min(H[1],PIMP[1])-60];")
rep("const A0=th.st+P1.rage1.coil.t0;if(t<A0-.5||t>A0+.45)continue;","const A0=th.st+P1.rage1.coil.t0;if(CTN.on||t<A0-.5||t>A0+.45)continue;")
rep("const A0=th.st+P1.rage1.coil.t0,a=PIC(t,A0-.5,A0-.16,A0),j=PIC(t,A0-.06,A0+.04,A0+.7);add(","const A0=th.st+P1.rage1.coil.t0,a=PIC(t,A0-.5,A0-.16,A0),j=PIC(t,A0-.06,A0+.04,A0+.7);if(CTN.on)CTN.appelle(add,i,t-A0);else add(")

# ---- dernier assaut du Cerf : le dernier appui (coup de sabot) est retiré, la charge termine et le contre part d'elle ; la charge des rages se tient jusqu'au choc, comme la Charge fleurie ----
rep("rl3(R.hold[1][1],R.hold[1][0]),tp3(R.stomp)]),kind","CTN.on?CTN.charge(R.hold[1]):rl3(R.hold[1][1],R.hold[1][0])],CTN.on?[]:[tp3(R.stomp)]),kind")
rep("rage1c(){const R=SP.p3b.rage1c;return{th:[rl3(R.hold[0][1],R.hold[0][0])].concat(R.stomps.map(tp3),[pt3(R.port),rl3(R.hold[1][1],R.hold[1][0])])","rage1c(){const R=SP.p3b.rage1c;return{th:[rl3(R.hold[0][1],R.hold[0][0])].concat(R.stomps.map(tp3),[pt3(R.port),CTN.on?CTN.charge(R.hold[1]):rl3(R.hold[1][1],R.hold[1][0])])")
rep("H_=R.hold,raf=R.raf,taps=raf.concat([R.stomp]),ca=F14.ca","H_=R.hold,raf=R.raf,taps=CTN.on?raf:raf.concat([R.stomp]),ca=F14.ca")
rep("jabs:raf,stomps:[R.stomp],low:lt=>ez(pg(lt,2.4,3.0))*(1-sm(pg(lt,5.0,5.3))),charge:[R.hold[1][0]+.1,R.hold[1][1]]","jabs:raf,stomps:CTN.on?[]:[R.stomp],low:lt=>ez(pg(lt,2.4,3.0))*(1-sm(pg(lt,5.0,5.3))),charge:[R.hold[1][0]+.1,R.hold[1][1],.35,1.4,CX-120]")
rep("stompOnde(c,u,R.stomp,CX-140)","if(!CTN.on)stompOnde(c,u,R.stomp,CX-140)")
rep("releaseFx(c,u,H_,'dust');contre(c,u,ca,L,CHEST,'tornade',145","releaseFx(c,u,H_,'dust');if(CTN.on)leafBurst(c,VX+DOME*.8,GYW-70,u-H_[1][1],60,333,false);contre(c,u,ca,L,CHEST,'tornade',145")
av="if(o.charge){const [a,b]=o.charge,run=pg(lt,a,b),rec=lt>b?ez(pg(lt,b,b+.5)):0,ret=sm(pg(lt,b+.9,b+2.4));"
rep(av,"if(o.charge){const [a,b,r0,r1,xb]=o.charge,on=CTN.on,run=pg(lt,a,b),rec=lt>b?ez(pg(lt,b,b+.5)):0,ret=sm(pg(lt,b+(on&&r0||.9),b+(on&&r1||2.4))),X0=on?lerp(CX,CX+58,sm(pg(lt,a-.4,a-.03))):CX,XB=on?xb||CX-72:CX-158,XR=on?XB+46:CX-118;")
rep("P.x=lt<b?lerp(CX,CX-(158),ei(run)):lerp(lerp(CX-(158),CX-(118),rec),CX,ret);","P.x=lt<b?lerp(X0,XB,ei(run)):lerp(lerp(XB,XR,rec),CX,ret);")
rep("gP=gR?.1+Math.abs(P.x-(CX-170))/.84/72:.42+Math.abs(P.x-CX)/.84/190","gP=gR?.1+Math.abs(P.x-(CX-170))/.84/72:.42+Math.abs(P.x-X0)/.84/190")

# le feu du contre monte le long de la ronce pendue
rep("r1(u,L,ser){counterP1(u,L,false)}","r1(u,L,ser){counterP1(u,L,false,CTN.on)}")
rep("const counterP1=(u,L,ult)=>{","const counterP1=(u,L,ult,pend)=>{")
rep("bx=Q.x-34,at=v=>[lerp(a[0],bx,v),HYF+5+Math.sin(v*13)*3];","bx=Q.x-34,at=pend?CTN.meche(L):v=>[lerp(a[0],bx,v),HYF+5+Math.sin(v*13)*3];")
