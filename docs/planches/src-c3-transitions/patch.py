# Points d'accroche dans le chapitre construit (exécuté par build.py : rep). TRZ.on = Après.
# --- P1 : le villageois devient égaré (entrée et renforts) ---
rep("function drawArrival(i,a,t){if(a.u<0)return 0;","function drawArrival(i,a,t){if(TRZ.on)return TRZ.arrival(i,a,t,{X,SL,villageois,puff,rib,eclats});if(a.u<0)return 0;")
rep("const sk=lerp(.5,1,ez(gk));X.save();X.globalAlpha=ez(gk);","const tz=TRZ.on&&a,sk=tz?TRZ.sk(gk):lerp(.5,1,ez(gk));X.save();if(tz)TRZ.clip(X,Q,gk);else X.globalAlpha=ez(gk);")
rep("spk:lie?clp(1-lie*1.4,.12,1):1,lie,bow:o.bow||0,nod:(o.nod||0)+lie*.5,eyes:o.eyes==null?1:o.eyes});","spk:lie?clp(1-lie*1.4,.12,1):tz?TRZ.spk(gk):1,lie,bow:(o.bow||0)+(tz?TRZ.bow(gk):0),nod:(o.nod||0)+lie*.5,eyes:(o.eyes==null?1:o.eyes)*(tz?TRZ.eyes(gk):1)});")
# --- P1 : la chute (l'onde les couche l'un après l'autre, la caméra glisse) ---
rep("lie:ezo((p-.1)/E.lie),eyes:.25,mouth:0,","lie:TRZ.on?TRZ.lie(p,E.lie):ezo((p-.1)/E.lie),eyes:TRZ.on?TRZ.eyeOut(p):.25,mouth:0,")
rep("X.fillStyle='rgba(255,246,214,'+.55*(1-(u-E.boom)/.4)+')'","X.fillStyle='rgba(255,246,214,'+(TRZ.on?.3:.55)*(1-(u-E.boom)/.4)+')'")
rep("const E=P1.end,u=t-S.koT;if(u<E.plan)return null;","const E=P1.end,u=t-S.koT;if(TRZ.on){const k=TRZ.camK(u);return k<=0?null:[lerp(1,1.45,k),lerp(480,HXF+40,k),lerp(270,HYF-90,k)]}if(u<E.plan)return null;")
# --- P2 : la fusion (les égarés sont hissés l'un après l'autre) ---
rep("const reach=arr?0:f?win(fu,1.2,2.4):1,gather=arr?0:f?EIO(win(fu,2.2,5.0)):1,bind=arr?0:f?E3(win(fu,4.2,5.6)):1,eyes=arr?0:f?win(fu,4.6,5.4):1;",
    "const TZ=TRZ.on?.6:0,reach=arr?0:f?win(fu,1.2,2.4):1,gather=arr?0:f?EIO(win(fu,2.2+TZ*.5,5.0+TZ)):1,bind=arr?0:f?E3(win(fu,4.2+TZ,5.6+TZ)):1,eyes=arr?0:f?win(fu,4.6+TZ,5.4+TZ):1;")
rep("const r=bmp(fu-5.8,.4,1.0);P=lp(P,ROAR,r*.8);P.rg=Math.max(rgm,bind*.25);shake=bmp(fu-1.0,.02,.3)*4+bmp(fu-5.6,.3,.8)*2.5+(fu>2.2&&fu<5?.8:0)}",
    "const r=bmp(fu-5.8-TZ,.4,1.0);P=lp(P,ROAR,r*.8);P.rg=Math.max(rgm,bind*.25);shake=bmp(fu-1.0,.02,.3)*4+bmp(fu-5.6-TZ,.3,.8)*2.5+(fu>2.2&&fu<5+TZ?.8:0)}")
rep("if(f&&fu>1.0&&fu<5){const a=1-win(fu,4.2,5);","if(f&&fu>1.0&&fu<5+TZ){const a=1-win(fu,4.2+TZ,5+TZ);")
rep("const drawEg=(E,i)=>{const q=gather,fr=E.from,","const drawEg=(E,i)=>{const q=TRZ.on&&f?TRZ.gq(fu,i,EG):gather,fr=E.from,")
# --- P2 : la chute (le chef glisse à genoux pendant que la masse s'ouvre) ---
rep("kn=EIO(win(uu,.9,1.9));","kn=EIO(win(uu,TRZ.on?1.2:.9,TRZ.on?2.9:1.9));")
rep("drop=ko?EIO(win(uu,1.25,1.95)):0;","drop=ko?EIO(win(uu,TRZ.on?2.1:1.25,TRZ.on?3.1:1.95)):0;")
# --- P3 : le réveil (la souche sort de terre d'un seul mouvement) ---
rep("const rise=430*(1-ez(pg(lt,RV.rise0,RV.rise1))),","const rise=TRZ.on?TRZ.rise(lt,RV):430*(1-ez(pg(lt,RV.rise0,RV.rise1))),")
# ===== retours de Kevin (19 déc.) =====
# --- P1 chute : ils tombent avec l'onde de choc du dôme (plus de délai) ---
rep("S.fall[i]=gt+E.boom+(SL[i].x-hx)/E.speed","S.fall[i]=gt+E.boom+(TRZ.on?TRZ.fallD(SL[i].x-hx,E):(SL[i].x-hx)/E.speed)")
# --- P2 : du volume dans la masse (butte à trois tons, liseré de lune, ombre portée de chaque égaré, lointains voilés) ---
rep("X.lineTo(940,GY+12);X.closePath();X.fillStyle='#120c07';X.fill();","X.lineTo(940,GY+12);X.closePath();X.fillStyle='#120c07';X.fill();if(TRZ.on)TRZ.moundVol(X,P,GY);")
rep("X.scale(s*(E.m===1?1:lerp(1,E.m,clp(q*6,0,1))),s);HZ=0;","X.scale(s*(E.m===1?1:lerp(1,E.m,clp(q*6,0,1))),s);HZ=0;if(TRZ.on){TRZ.egShadow(X,q,split,E);HZ=TRZ.egHz(E,q)}")
rep("X.rotate(sd*.14*split);X.scale(1,1-.55*split);","X.rotate(sd*(TRZ.on?.42:.14)*split);X.scale(1,1-(TRZ.on?.2:.55)*split);")
# --- P3 : souche vers cerf, nouvelle version (la ramure rentre dans la souche, le cerf force la fente et se hisse dehors) ---
rep("function emergence(c,lt,T,ts,base){","function emergence(c,lt,T,ts,base){if(TRZ.on)return TRZ.emerge(c,lt,T,ts,{drawStump,stumpPose,chunks,DEBRIS,SPLIT_T,stag,W,CY});")
rep("const S=stumpPose({t:T,lift:lf,tear,crown:1,crownFall:1,sh:{R:tk>=.5?'torn':1},","const S=stumpPose({t:T,antRise:TRZ.on?TRZ.antSink(lt,ts):0,lift:lf,tear,crown:1,crownFall:1,sh:{R:tk>=.5?'torn':1},")
# les égarés hissés ne sont plus des silhouettes rigides : ils se cambrent, lèvent les bras, passent devant (un peu plus grands à mi-course)
rep("rage:rgm,raise:rz,reach:((E.reach||0)","rage:rgm,raise:Math.max(rz,TRZ.on&&f?TRZ.hoist(q)*.85:0),reach:((E.reach||0)")
rep("spk:lerp(.12,.35,q),lie,bow:0,nod:lie*.5,","spk:lerp(.12,.35,q),lie,bow:TRZ.on&&f?-.32*TRZ.hoist(q):0,nod:lie*.5,")
rep("HZ=0;if(TRZ.on){TRZ.egShadow(X,q,split,E);HZ=TRZ.egHz(E,q)}","HZ=0;if(TRZ.on){if(f){const z=1+.14*TRZ.hoist(q);X.scale(z,z)}TRZ.egShadow(X,q,split,E);HZ=TRZ.egHz(E,q)}")
# ===== 2e tour de retours (19 déc. 6 h 17) =====
# --- P1 : le cocon de racines passe devant l'égaré, puis se défait ---
rep("X.restore();HZ=0;if(lie>.3)el(Q.x-40*Q.s*lie,","X.restore();HZ=0;if(tz)TRZ.cocoon(i,gk,t,{X,SL,rib,eclats},1);if(lie>.3)el(Q.x-40*Q.s*lie,")
# --- P1 chute : une onde de choc seule, plus de foudre ---
rep("GF1.apotheose(X,u,hit,tgt,HYF+4);GF1.foudre(X,u,hit,tgt,ult,HYF+4);eclats(X,tgt[0],tgt[1],u-hit,26,","if(!(ult&&TRZ.on)){GF1.apotheose(X,u,hit,tgt,HYF+4);GF1.foudre(X,u,hit,tgt,ult,HYF+4)}if(!(ult&&TRZ.on))eclats(X,tgt[0],tgt[1],u-hit,26,")
# ===== 3e tour (19 déc. 6 h 24) : métamorphose à vue. egareM = copie du dessin de l'égaré (FIN.egare) pilotée par o.mo (0 = villageois, 1 = égaré) =====
_a=s.index("  function egare(o){");_b=s.index("  const ANT=['#2c2619'")
_e=s[_a:_b]
def er(x,y,n=1):
  global _e
  assert _e.count(x)==n,(x[:70],_e.count(x));_e=_e.replace(x,y)
er("  function egare(o){","  function egareM(o){const MO=o.mo,ms=(a,b)=>{const v=Math.max(0,Math.min(1,(MO-a)/(b-a)));return v*v*(3-2*v)},gHem=ms(.08,.5),gCol=ms(.04,.6),gArm=ms(.22,.66),gClaw=ms(.42,.82),gP1=Math.max(.001,ms(.3,.52)),gP2=Math.max(.001,ms(.4,.62)),gP3=Math.max(.001,ms(.5,.72)),gTear=Math.max(.001,ms(.46,.7)),gHood=ms(.16,.56),gRoot=Math.max(.001,ms(.5,.9)),HEMX=74*(1-gHem),\n      grow=(cx,cy,g)=>{X.save();X.translate(cx,cy);X.scale(g,g);X.translate(-cx,-cy)},V3=VCL[(o.k||0)%3],hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mixc=(a,b,u)=>{const p=hx(a),q=hx(b);return'rgb('+p.map((v,i)=>Math.round(v+(q[i]-v)*u)).join(',')+')'};")
er("CL=CLO[k%5],SK=SKN[k%3];","CL0=CLO[k%5],CL=[mixc(V3[1],CL0[0],gCol),mixc(V3[0],CL0[1],gCol),mixc(V3[2],CL0[2],gCol)],SK=SKN[k%3];")
# pieds en racines : ils sortent de sous la robe
er("for(let f=0;f<2;f++){const fx=f?20:-15;for(let j=0;j<3;j++)vl([fx,-4],[fx-12-j*6,2+j],[fx-28-j*8-(f?0:6),3+j*2],9-j,1.2,f?BKF:BK,{n:6,rim:f?0:.3,sh:.3})}",
   "for(let f=0;f<2;f++){const fx=f?20:-15;grow(fx,-2,Math.max(.001,gHem));for(let j=0;j<3;j++)vl([fx,-4],[fx-12-j*6,2+j],[fx-28-j*8-(f?0:6),3+j*2],9-j,1.2,f?BKF:BK,{n:6,rim:f?0:.3,sh:.3});X.restore()}")
# main de l'arrière
er("hand(hFar,[-1,.35+rs*-.5],17,[SK[0],SK[0],SK[1]],.8,0);","hand(hFar,[-1,.35+rs*-.5],17,[SK[0],SK[0],SK[1]],.8*lerp(.3,1,gClaw),0);")
# racines du dos : elles poussent
er("    for(let i=0;i<4;i++){const u=i/3,a=[14-u*6,-38-u*40],","    grow(12,-56,gRoot);for(let i=0;i<4;i++){const u=i/3,a=[14-u*6,-38-u*40],")
er("      disc(e,1.5+2.6*rg,SAPH(.3+.6*rg))}","      disc(e,1.5+2.6*rg,SAPH(.3+.6*rg))}X.restore();")
# la robe : longue jusqu'aux pieds, elle se déchire en remontant
er("hem.push([-28+i*8.6,4+(i%2?10+RN(k+i)*8:-2)]);","hem.push([-28+i*8.6,4+HEMX+(i%2?10+RN(k+i)*8:-2)*gHem]);")
er("poly([[16,-98],[34,-86],[38,-40],[32,4],[18,2],[21,-42]],CL[0]);","poly([[16,-98],[34,-86],[38,-40],[32,4+HEMX],[18,2+HEMX],[21,-42]],CL[0]);")
er("poly([[-26,-88],[-15,-95],[-13,-52],[-19,-10],[-28,-6],[-24,-50]],CL[2]);","poly([[-26,-88],[-15,-95],[-13,-52],[-19,-10+HEMX],[-28,-6+HEMX],[-24,-50]],CL[2]);")
er("line([[-26,-88],[-24,-50],[-28,-6]],WRM(.22),1.3);","line([[-26,-88],[-24,-50],[-28,-6+HEMX]],WRM(.22),1.3);")
er("line([[34,-86],[38,-40],[32,4]],RIMc(.5),1.8);","line([[34,-86],[38,-40],[32,4+HEMX]],RIMc(.5),1.8);")
er("poly([[x,-10],[x+3,-10],[x+2+RN(k+i+20)*3,2+(i%2?6:0)]],'rgba(0,0,0,.32)')}","poly([[x,-10],[x+3,-10],[x+2+RN(k+i+20)*3,2+HEMX+(i%2?6:0)]],'rgba(0,0,0,.32)')}")
# la déchirure de la poitrine s'ouvre
er("    poly([[-17,-76],[-5,-82],[5,-64],[1,-40],[-11,-31],[-20,-52]],'#0a0705');","    grow(-8,-58,gTear);poly([[-17,-76],[-5,-82],[5,-64],[1,-40],[-11,-31],[-20,-52]],'#0a0705');")
er("    vein([[-12,-44],[-8,-39],[-9,-33]],.2+.7*rg*(.6+.4*b),1.2);","    vein([[-12,-44],[-8,-39],[-9,-33]],.2+.7*rg*(.6+.4*b),1.2);X.restore();")
# l'écorce gagne : les trois plaques poussent l'une après l'autre
er("    poly([[6,-102],[34,-94],[46,-62],[26,-50],[4,-72]],BK[1]);","    grow(25,-76,gP1);poly([[6,-102],[34,-94],[46,-62],[26,-50],[4,-72]],BK[1]);")
er("    for(let q=0;q<3;q++)line([[13+q*8,-99+q*2.4],[16+q*8,-88+q*3]],'rgba(0,0,0,.4)',1.3);","    for(let q=0;q<3;q++)line([[13+q*8,-99+q*2.4],[16+q*8,-88+q*3]],'rgba(0,0,0,.4)',1.3);X.restore();")
er("    poly([[18,-56],[38,-48],[36,-18],[18,-14],[12,-38]],BK[0]);","    grow(27,-34,gP2);poly([[18,-56],[38,-48],[36,-18],[18,-14],[12,-38]],BK[0]);")
er("line([[18,-56],[38,-48],[36,-18]],RIMc(.42),1.5);","line([[18,-56],[38,-48],[36,-18]],RIMc(.42),1.5);X.restore();")
er("    poly([[-26,-90],[-8,-102],[2,-92],[-10,-80]],BKL[1]);","    grow(-12,-92,gP3);poly([[-26,-90],[-8,-102],[2,-92],[-10,-80]],BKL[1]);")
er("line([[-26,-90],[-8,-102],[2,-92]],RIMc(.32),1.4);","line([[-26,-90],[-8,-102],[2,-92]],RIMc(.32),1.4);X.restore();")
# tête : plus petite au départ, cornes qui poussent, capuche de laine qui glisse en arrière et tombe
er("X.save();X.translate(-22,-108);X.scale(1.22,1.22);X.rotate(-.34-nod);","X.save();X.translate(-22,-108);X.scale(.94+.28*gHood,.94+.28*gHood);X.rotate(-.34-nod);")
er("    if(k%3===0){vl([6,-36],[10,-46],[16,-58],6,1,BKL,{n:5,rim:.5,rw:1});vl([0,-37],[0,-50],[-4,-60],5,1,BKL,{n:5,rim:.45,rw:1})}","    if(k%3===0){grow(3,-37,gP3);vl([6,-36],[10,-46],[16,-58],6,1,BKL,{n:5,rim:.5,rw:1});vl([0,-37],[0,-50],[-4,-60],5,1,BKL,{n:5,rim:.45,rw:1});X.restore()}")
er("    eyeLeaf(-13.4,-13.2,2.5,1.7,eg*.9,rg);eyeLeaf(.6,-13.4,3.7,2.4,eg,rg);\n    X.restore();",
   "    eyeLeaf(-13.4,-13.2,2.5,1.7,eg*.9,rg);eyeLeaf(.6,-13.4,3.7,2.4,eg,rg);\n    if(gHood<1){const hk=1-gHood;X.save();X.translate(20,2);X.rotate(1.25*gHood);X.scale(lerp(.55,1,hk),hk);X.translate(-20,-2);\n      poly([[-24,-36],[-10,-46],[8,-47],[24,-34],[29,-10],[24,10],[8,16],[-14,13],[-24,2],[-27,-14]],'#120c07');poly([[-22,-34],[-9,-44],[8,-45],[22,-33],[27,-10],[22,8],[8,14],[-13,11],[-22,1],[-25,-14]],'#463826');\n      poly([[8,-45],[22,-33],[27,-10],[22,8],[8,14],[12,-12]],'#2f2518');poly([[-22,-34],[-9,-44],[-2,-42],[-12,-28],[-22,-12],[-25,-14]],'#5e4c34');\n      poly([[-24,-20],[-20,-30],[-10,-33],[-2,-26],[-1,-8],[-8,4],[-20,2],[-25,-8]],'#1c130c');\n      if(hk>.5)poly([[-18,-15],[-13,-17],[-11,-13],[-16,-11]],EYE);X.restore()}\n    X.restore();")
# bras de devant : court, puis il s'allonge ; la main devient une longue main de racines
er("    const hN=[lerp(-62,-44,rs)-rc*128,","    let hN=[lerp(-62,-44,rs)-rc*128,")
er("    vl([-20,-86],[eN[0]-8,eN[1]-14],eN,23,14,CL,{rim:.22,warm:.16,sh:.46,li:.22});","    {const AK=lerp(.55,1,gArm);hN=[-20+(hN[0]+20)*AK,-86+(hN[1]+86)*AK];eN=[-20+(eN[0]+20)*AK,-86+(eN[1]+86)*AK]}\n    vl([-20,-86],[eN[0]-8,eN[1]-14],eN,23,14,CL,{rim:.22,warm:.16,sh:.46,li:.22});")
er("    {const q=bz(eN,mid,hN,.5),qc=bz(eN,mid,hN,.25);vl(eN,qc,q,17,11,BKL,","    if(gP2>.05){const q=bz(eN,mid,hN,.5),qc=bz(eN,mid,hN,.25);vl(eN,qc,q,17*gP2,11*gP2,BKL,")
er("    hand(hN,[-1,.2+rs*-.6+rc*-.1],21,SK,1.1,.4);","    hand(hN,[-1,.2+rs*-.6+rc*-.1],21,SK,1.1*lerp(.28,1,gClaw),.4);")
rep("  const ANT=['#2c2619'",_e+"  const ANT=['#2c2619'")
rep("return{egare,chef,webRim,","return{egareM,egare,chef,webRim,")
rep("const egareG=FIN.egare;","const egareG=o=>o.mo!=null?FIN.egareM(o):FIN.egare(o);")
rep("egareG({t,k:i,beat:Bt,mouth:o.mouth==null?Bt:o.mouth,rage:lie?0:rgE,","egareG({mo:tz?TRZ.mo(gk):null,t,k:i,beat:Bt,mouth:tz?TRZ.mouth(gk,Bt):o.mouth==null?Bt:o.mouth,rage:lie?0:rgE,")

# ===== 3e tour : la masse du chef en volume (tout le tas ombré d'un bloc) =====
rep("mound(gather,t,rgm);EG.forEach((E,i)=>{if(!E.top)drawEg(E,i)});ch=drawChef(true);collar();EG.forEach((E,i)=>{if(E.top)drawEg(E,i)});binds(bind,t,rgm,Bs);X.restore()}",
    "TRZ.volIn(X);mound(gather,t,rgm);EG.forEach((E,i)=>{if(!E.top)drawEg(E,i)});TRZ.volOut(X,GY,TRZ.volK(gather));ch=drawChef(true);TRZ.volIn(X);collar();EG.forEach((E,i)=>{if(E.top)drawEg(E,i)});TRZ.bindSh(X,bindPts,bind,TRZ.volK(gather));binds(bind,t,rgm,Bs);TRZ.volOut(X,GY,TRZ.volK(gather));X.restore()}")
rep("mound(gather,t,rgm*(1-split));EG.forEach((E,i)=>drawEg(E,i));binds(bind,t,rgm*(1-split));collar();",
    "mound(gather,t,rgm*(1-split));EG.forEach((E,i)=>drawEg(E,i));TRZ.bindSh(X,bindPts,bind,1-.45*split);binds(bind,t,rgm*(1-split));collar();TRZ.volShade(X,GY,1-.45*split);")
rep("    [-1,1].forEach(sd=>{X.save();X.beginPath();const tear=y=>CXc","    TRZ.volIn(X);[-1,1].forEach(sd=>{X.save();X.beginPath();const tear=y=>CXc")
rep("      X.restore()});\n    if(split<.6)eclats(X,CXc,GY-120","      X.restore()});TRZ.volEnd(X);\n    if(split<.6)eclats(X,CXc,GY-120")
