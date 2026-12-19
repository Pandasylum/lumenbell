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
