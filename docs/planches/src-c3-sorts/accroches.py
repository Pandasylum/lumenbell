# points où les gestes se branchent sur le code du jeu
i=s.index("function sceneStump(c,lt,T,o){");s=s[:i]+lire('gestes3.js').replace('return A_})();',lire('contres3.js')+'return A_})();')+"\n"+s[i:]
rep("function sceneStump(c,lt,T,o){o=o||{};const wd=GS().wd||{},A=o.A||armsRest(T);if(wd.armR)delete A.R;","function sceneStump(c,lt,T,o){o=o||{};const wd=GS().wd||{},G=GES.on&&o.nm?GES.souche(o.nm,lt,T,o):null,A=G?G.A:o.A||armsRest(T);if(wd.armR)delete A.R;")
rep("wd.armR?{sh:{R:'torn'}}:{},o.S||{})),A,T,lt,o.hits);","wd.armR?{sh:{R:'torn'}}:{},o.S||{},G?G.S:{})),A,T,lt,G?null:o.hits);if(G)G.fin(S);")
rep("boss:c=>{drawStump(c,S);drawArms(c,S,A,o.vein)}},o.F||{}))}","boss:c=>{drawStump(c,S);drawArms(c,S,A,o.vein);if(G)G.sol(c)}},o.F||{}))}")
for nm,av in [('semis','sceneStump(c,lt,T,{S:{shake:sh*2.5},A,'),('ronde','sceneStump(c,lt,T,{A,hits:H_.map(h=>h[1]).concat(Q.sw'),('ves','sceneStump(c,lt,T,{S:{vein:dig*.4},A,'),('ports','sceneStump(c,lt,T,{A,hits:taps.concat(H_.map(h=>h[1])),F:{hero:heroCombo(lt,taps,H_),mid:c=>Q.forEach(([ti,o])=>porteur')]:
    rep(av,av.replace("T,{","T,{nm:'%s',"%nm))
rep("P.vein=low*.5;P.x+=84*low;","P.vein=low*.5;P.x+=84*low;if(GES.on)CTN.on?GES.bois(P,lt,[],E.map((e,i)=>{const t=e[0]==='b'?e[1]:e[2];return[t-(i>1?.35:.7),t]}),low):GES.bois(P,lt,taps,H_,low);")
rep("return{draw,over,cam,SC,","return{GES,draw,over,cam,SC,")

# les contres : le corps qui encaisse, et la nuit derrière lui à la place de l'éclair blanc
i=s.index("function addO(ov,i,o){");s=s[:i]+lire('contres1.js')+"\n"+s[i:]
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

# ---- le Marcheur de la phase II sort de derrière le flanc de la masse, il ne marche plus dessus ----
rep("  const Z=PHs(),st=th.ti-Z.walk,u=clp((t-st)/Z.walk,0,1);return{x:","  if(CTN.on&&S.ph===2)return CTN.flanc(th,t);\n  const Z=PHs(),st=th.ti-Z.walk,u=clp((t-st)/Z.walk,0,1);return{x:")
rep("return[w.x+46,w.y,w.s]}","return[w.x+46,w.y+(CTN.on&&S.ph===2?CTN.PAS.bas:0),w.s]}")
rep("x=w.x,y=w.y,s=w.s,ph=w.still?0:x*.065,id=","x=w.x,y=w.y+(CTN.on?CTN.pied(th,d):0),s=w.s,ph=w.still?0:w.ph!=null?w.ph:x*.065,id=")
rep("out.push({y:th.k==='hid'&&!th.res","out.push({der:CTN.on&&S.ph===2&&th.res!=='ok'&&th.res!=='bad',y:th.k==='hid'&&!th.res")
rep("  let ch;\n  if(ko){FIN2.masse(","  const AC=play?actors(t):[];for(const a of AC)if(a.der)a.fn();   /* encore derrière le flanc : peints avant la masse */\n  let ch;\n  if(ko){FIN2.masse(")
rep("for(const a of actors(t))a.fn()}\n  /* le Veilleur","for(const a of AC)if(!a.der)a.fn()}\n  /* le Veilleur") if "for(const a of actors(t))a.fn()}\n  /* le Veilleur" in s else rep("for(const a of actors(t))a.fn()}","for(const a of AC)if(!a.der)a.fn()}")

# ---- le geste que l'image donne envie de faire : bois, charge, brame ----
rep("  bois(dk){return{","  bois(dk){if(CTN.on)return{th:SP.p3b.bois[dk].map(e=>tp3(e[0]==='b'?e[1]:e[2])),kind:'att',cn:'arche'};return{")
rep("  chg(dk){const Q=SP.p3b.chg[dk];return{","  chg(dk){const Q=SP.p3b.chg[dk];if(CTN.on)return{th:Q.C.map(([a,b])=>({k:'p3',g:'pass',dt:b,w:b-a+.25,lead:b})).concat(Q.f.map(tp3)),kind:'att',cn:'fleur'};return{")
i=s.index("function chargeVortex(");s=s[:i]+lire('lecture.js')+s[i:]
rep("taps.forEach(ti=>{const d=lt-ti;if(d>-.45&&d<.5){if(d<0)SN.fente(","if(CTN.on&&lt<CA())LEC.liane(c,lt,T,E.map(e=>e[0]==='b'?e[1]:e[2]),5);if(!CTN.on)taps.forEach(ti=>{const d=lt-ti;if(d>-.45&&d<.5){if(d<0)SN.fente(")
rep("H_.forEach(([a,b])=>{const cv=CRX(),k=","if(!CTN.on)H_.forEach(([a,b])=>{const cv=CRX(),k=")
rep("over:c=>{H_.forEach(([a,b],w)=>{const br=lt-vEnd(","over:c=>{if(!CTN.on)H_.forEach(([a,b],w)=>{const br=lt-vEnd(")
rep("hitFx(c,lt,taps,93)}","hitFx(c,lt,CTN.on?taps.concat(H_.map(h=>h[1])):taps,93)}")
rep("const Q=SN.brP(1,1-sink);","const Q=CTN.on?LEC.repos(T,1-sink):SN.brP(1,1-sink);")
rep("spark3(c,L,BRC[BRC.length-1],u-CA3)","spark3(c,L,CTN.on?LEC.pointe:BRC[BRC.length-1],u-CA3)")
rep("const chgBloom=(lt,H_)=>1-","const chgBloom=(lt,H_)=>CTN.on?LEC.fleurs(lt,H_[0][1]):1-")
rep("chargeVortex(c,lt,Q,H_,[x","if(CTN.on)LEC.choc(c,lt,H_[0][1]);else chargeVortex(c,lt,Q,H_,[x")
rep("over:c=>{/* les rafales roulent","over:c=>{if(CTN.on){LEC.souffle(c,lt,Q,H_[0][0]);return}/* les rafales roulent") if "over:c=>{/* les rafales roulent" in s else rep("    over:c=>{\n      const from=H_[0][0],GU","    over:c=>{if(CTN.on){LEC.souffle(c,lt,Q,H_[0][0]);return}\n      const from=H_[0][0],GU")

# la charge : il recule pour prendre son élan, et ses bois s'arrêtent sur le dôme au lieu de le traverser
rep("x0=j?CX-120:CX;","x0=j?CX-120:CTN.on?CX+58:CX,XB=CTN.on?CX-72:CX-158,XR=CTN.on?CX-26:CX-118;if(CTN.on&&!j&&lt<a){const e=sm(pg(lt,0,a-.08));x=lerp(CX,x0,e);if(e>0&&e<1){amp=16;gP=.1+(x-CX)/.84/72;gR=true}}")
rep("{x=lt<b?lerp(x0,CX-(158),ei(run)):lerp(lerp(CX-(158),CX-(118),rec),","{if(lt>=a||!CTN.on||j)x=lt<b?lerp(x0,XB,ei(run)):lerp(lerp(XB,XR,rec),")
rep("gR=lt>=b;gP=lt<b?.42+Math.abs(x-x0)/.84/190:","if(CTN.on&&lt<a){amp=16;gR=true;gP=.1+(x-CX)/.84/72}else gR=lt>=b,gP=lt<b?.42+Math.abs(x-x0)/.84/190:")
rep("shake:bump(lt,Q.big-.02,Q.big,Q.big+.3)*5+bend*1.5","shake:bump(lt,Q.big-(CTN.on?.32:.02),Q.big-(CTN.on?.3:0),Q.big+(CTN.on?0:.3))*5+bend*1.5")
rep("function drawStag(c,S){nd();","function drawStag(c,S){nd();if(CTN.on)CTN.b0=c.getTransform();")
rep("  put(c,SP.tete);\n","  put(c,SP.tete);if(CTN.on&&CTN.b0){const z=CTN.b0.inverse().multiply(c.getTransform()).transformPoint({x:-84,y:58});CTN.gueule=[z.x,z.y]}\n")

# brame : le vortex reste (Kevin, 23 déc. 14 h 09), et on relâche quand la boule est pleine (14 h 10) : gestes du jeu inchangés

# ---- la boule du vortex renvoyée dans la tête ----
i=s.rindex("function ctrTime(kind){");s=s[:i]+lire('renvoi.js')+s[i:]
rep("u=t-cf.t0+Z.off;if(u<0||u>K.Q.d)return null;","u=t-cf.t0+Z.off,rv=CTN.on&&RVT.der(cf.ser);if(u<0||u>K.Q.d)return null;")
rep("K.fn(u,t);if(!LY)return null;","if(rv)RVT.contre(cf,u,t);else K.fn(u,t);if(!LY)return null;")
rep("LY.F.imp={u,hits:K.hits()}","LY.F.imp={u,hits:rv?RVT.hits(cf.kind):K.hits()}")
rep("  if(d>1)return st;","  if(CTN.on&&res==='ok'&&!o.small&&RVT.kind(o)){const z=GS().cfx;if(!z||gt<z.t0-.25)RVT.sort(c,RVT.kind(o),d,gt);return st}\n  if(d>1)return st;")
i=s.index("  if(S.ph===3){",s.index("function heroPose("));s=s[:i]+"  if(S.ph===3&&CTN.on&&D3.GES.heros){const h=D3.GES.heros(t);if(h&&!(t-S.hurtT>=0&&t-S.hurtT<.45))return h}\n"+s[i:]

# ---- 15 h 45 : chaque geste se voit venir ----
rep("end=Q.big-dgv().act-.05;","end=Q.big-dgv().act-.05;if(CTN.on)return{th:[Object.assign(rl3(Q.big,from),{sig:SP.p3b.brameSig})],kind:'att',cn:'rafale'};")
rep("rl3(Q.G[2],Q.G[1])","rl3(Q.G[2],Q.G[3]||Q.G[1])")
rep("reg('luc',5.6,","reg('luc',6.1,")
rep("reg('ves',5.4,","reg('ves',5.9,")
rep("boss:c=>stag(c,{t:T,x,pal:3,bloom:1,","boss:c=>stag(c,(CTN.on?LEC.coup:(a,b,o)=>o)(lt,Q,{t:T,x,pal:3,bloom:1,")
rep("gal:amp>0&&!gR?Math.min(1,amp/30):0,gp:gP,run:amp>0}),","gal:amp>0&&!gR?Math.min(1,amp/30):0,gp:gP,run:amp>0})),")
rep("near=Math.abs(fx-(CX-292))<14&&i===6;","near=!CTN.on&&Math.abs(fx-(CX-292))<14&&i===6;")
rep("Q.f.forEach(f=>{const d=lt-f;if(d>=0&&d<.7){","if(!CTN.on)Q.f.forEach(f=>{const d=lt-f;if(d>=0&&d<.7){")
rep("shake:Q.C.reduce((s,[a,b])=>s+bump(lt,b-.02,b,b+.3)*5,0)","shake:Q.C.reduce((s,[a,b])=>s+bump(lt,b-.02,b,b+.3)*5,0)+(CTN.on?Q.f.reduce((s,f)=>s+bump(lt,f-.02,f,f+.3)*6,0):0)")
rep("P.head+=.25*up;P.vein=.4;","P.head+=.25*up;P.vein=.4;if(CTN.on&&Q.E){const r=bump(lt,Q.E[0]-1.25,Q.E[0]-.8,Q.E[0]-.1),z=bump(lt,Q.E[0]-.25,Q.E[0]+.15,Q.E[1]+.3);P.neck+=.2*r-.12*z;P.head+=.1*r-.06*z;P.pitch=(P.pitch||0)+.07*r-.03*z;P.jaw=.9*r;P.ear=Math.max(r,z)}")
rep("else if(sh==='fly')firefly(c,x,y,1);","else if(sh==='fly')firefly(c,x,y,1,false,CTN.on?Math.max(1,s/4.3):0);")
# la mousse des bois s'étirait en longs fils droits quand la tête fouette : elle garde sa longueur
rep("function pend(m,k,x,t,ph,L){const b=res(m,k,x,9,.45);","function pend(m,k,x,t,ph,L){let b=res(m,k,x,9,.45);if(CTN.on)b=x+Math.max(-L*.9,Math.min(L*.9,b-x));")

# ---- les sorts qui entourent : deux passes, derrière puis devant le Veilleur ----
rep("lerp(n[4],1,w)]}","lerp(n[4],1,w),n[5]!=null&&w<.5?n[5]:1]}")
rep("function vortex(c,lt,key,o){const st=vstOf(o.b);if(!st&&!o.nat)return null;","function vortex(c,lt,key,o){const st=vstOf(o.b);if(!st&&!o.nat)return null;if(LEC.dos){if(st&&st.res)return st;const V=vset(key,o),M=SN.VM[o.mat]?Object.assign({},VMAT[o.mat],SN.VM[o.mat]):VMAT[o.mat];VK=1;for(let i=0;i<o.N;i++){const p=vposA(o,V,st,i,lt);if(p&&p[5]<0){c.save();c.globalAlpha*=.78;vchip(c,M,i,p[0],p[1],p[3],p[2],p[4]);c.restore()}}return st}")
rep("const p=vposA(o,V,st,i,lt);if(p)vchip(","const p=vposA(o,V,st,i,lt);if(p&&!(CTN.on&&p[5]<0))vchip(")
def extrait(sc,deb,fin,avant,nom='VO'):
    """sort l'appel du vortex de la scène pour pouvoir le peindre aussi derrière le Veilleur"""
    global s
    i=s.index("reg('%s'"%sc);a=s.index(deb,i);b=s.index(fin,a)+len(fin);bloc=s[a:b];s=s[:a]+nom+"(c);"+s[b:]
    k=s.index(avant,i);assert k<a;s=s[:k]+"const "+nom+"=c=>{"+bloc+"};\n  "+s[k:]
D="LEC.dos=1;VO(c);LEC.dos=0"
# lucioles
extrait('luc',"if(Q.E){const E0=Q.E[0]","]}})}","frame(c,T,{shell:1")
rep("let x=lerp(sx,hx,ez(g)),y=lerp(sy,hy,ez(g));const v=ez(pg(t,E0","let x=lerp(sx,hx,ez(g)),y=lerp(sy,hy,ez(g));if(CTN.on)return LEC.essaim(i,t,V,[x,y,g],E0,E1);const v=ez(pg(t,E0")
i=s.index("reg('luc'");j=s.index("if(Q.E){const E0=Q.E[0],E1=Q.E[1];vortex(",i);s=s[:j]+"if(CTN.on&&Q.E)LEC.trainee(c,lt,Q.E[0],Q.E[1],LEC.dos);"+s[j:]
j=s.index("boss:c=>stag(c,P),",i);s=s[:j]+"mid:c=>{if(CTN.on&&Q.E){"+D+"}},"+s[j:]
j=s.index("VO(c);\n      else for(",i) if "VO(c);\n      else for(" in s[i:i+9000] else -1
if j>=0:s=s[:j]+"if(Q.E)VO(c);"+s[j+6:]
# ronde
extrait('ronde',"H_.forEach(([a,b],w)=>vortex(c,lt,'ronde'+w","return[x,y,an*2+i,V.sz[i],1]}}));","sceneStump(c,lt,T,{nm:'ronde'")
i=s.index("reg('ronde'");j=s.index("H_.forEach(([a,b],w)=>vortex(c,lt,'ronde'+w",i);s=s[:j]+"if(CTN.on)LEC.vents(c,lt,H_,LEC.dos);"+s[j:].replace("'ronde'+w,{mat:'leaf',N:40","'ronde'+w+(CTN.on?'+':''),{mat:'leaf',N:CTN.on?66:40",1).replace("birth:i=>(w?a-.6:.5)+(i%8)*.07","birth:i=>CTN.on?(w?a-.8:.3)+(i%8)*.045:(w?a-.6:.5)+(i%8)*.07",1)
j=s.index("nat(i,t,V){const R=V.rr[i],lift",i);s=s[:j]+"nat(i,t,V){if(CTN.on)return LEC.ronde(i,t,V,w,a,b);"+s[j+len("nat(i,t,V){"):]
j=s.index("over:c=>{",i);s=s[:j]+"mid:c=>{if(CTN.on){"+D+"}},"+s[j:]
# vesses
i=s.index("reg('ves'");gg="if(giant){const G1=Q.G[1],G2=Q.G[2];";j=s.index(gg,i)+len(gg);e="0,V.sz[k],.85]}})}";k=s.index(e,j)+len(e)-1;bloc=s[j:k];assert bloc.count("nat(k,t,V){")==1
bloc=bloc.replace("nat(k,t,V){","nat(k,t,V){if(CTN.on)return LEC.spore(k,t,V,x,G1,G2);").replace("vortex(c,lt,'ves',{mat:'spore',N:46,seed:13,a:G1,","vortex(c,lt,'ves'+(CTN.on?'+':''),{mat:'spore',N:46,seed:13,a:CTN.on&&Q.G[3]||G1,")
s=s[:j]+"VO(c,x,G1,G2)"+s[k:]
j=s.index("sceneStump(c,lt,T,{nm:'ves'",i);s=s[:j]+"const VO=(c,x,G1,G2)=>{if(CTN.on)LEC.fumee(c,lt,x,G1,G2,LEC.dos);"+bloc+"};\n  "+s[j:]
rep("mid:c=>Q.X.forEach((x,i)=>{const ti=burst(i),g=","mid:c=>Q.X.forEach((x,i)=>{if(CTN.on&&Q.G&&Q.G[0]===i&&lt>=Q.G[1]){LEC.dos=1;VO(c,x,Q.G[1],Q.G[2]);LEC.dos=0}const ti=burst(i),g=")
