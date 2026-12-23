TITRE='Blessures de la Sentinelle'
sub("const PO={rest:{H:[-20,-190],",rd('sentinelle_corps.js')+"const PO={rest:{H:[-20,-190],")
sub("const REC={corps,ep:","const REC={...AS.REC,corps,ep:")
sub("Hl=[H[0]-ca*PRISE,H[1]-sa*PRISE];c.drawImage(Q.corps,-SB.ox,-SB.oy,SB.w,SB.h);","Hl=[H[0]-ca*PRISE,H[1]-sa*PRISE],na=AS.N(bl),SHN_=SHN,SHF_=SHF,COU_=COU;AS.pli(bl,!!scene());if(na)AS.corpsN(c,bl);else c.drawImage(Q.corps,-SB.ox,-SB.oy,SB.w,SB.h);{const SHN=na?AS.P(SHN_):SHN_,SHF=na?AS.P(SHF_):SHF_,COU=na?AS.P([COU_[0]+AS.R()[3],COU_[1]+AS.R()[4]]):COU_;")
sub("if(bl>1)for(const P of FENTES)","if(bl>1&&!na)for(const P of FENTES)")
# la lointaine épaulière et la proche suivent l'épaule
sub("()=>c.drawImage(Q.epl,PB.xl,PB.y,PB.w,PB.h));","()=>c.drawImage(Q.epl,PB.xl+SHF[0]-SHF_[0],PB.y+SHF[1]-SHF_[1],PB.w,PB.h));")
sub("()=>c.drawImage(Q.ep,PB.x,PB.y,PB.w,PB.h));","()=>c.drawImage(Q.ep,PB.x+SHN[0]-SHN_[0],PB.y+SHN[1]-SHN_[1],PB.w,PB.h));")
sub("c.rotate(st.c);c.scale(.95,.95);c.drawImage(bl?Q.fendu:Q.entier,","c.rotate(st.c+(na?AS.R()[0]+AS.R()[2]:0));c.scale(.95,.95);c.drawImage(na?Q['c'+na]:bl?Q.fendu:Q.entier,")
# au passage : dans le jeu, la cassure du heaume est déjà peinte sur l'armure intacte
sub("if(vif>0){c.save();c.clip(HELM);","if(vif>0&&!window.__AV){c.save();c.clip(HELM);")
sub("if(bl>1){mailles(c,P2('M-90 -246Q","if(bl>1){c.save();c.translate(SHN[0]-SHN_[0],SHN[1]-SHN_[1]);mailles(c,P2('M-90 -246Q")
sub("[-60,-268],[-50,-256]],T('acier',.9),1.8)}","[-60,-268],[-50,-256]],T('acier',.9),1.8);c.restore()}")
sub("if(sa>.2){const k=(-3-H[1])/sa;","AS.souffle(c,bl);if(sa>.2){const k=(-3-H[1])/sa;")
sub("4,k%2?'#dff6f4':'#86cfe0');c.globalAlpha=g}\n  c.restore()}","4,k%2?'#dff6f4':'#86cfe0');c.globalAlpha=g}}\n  c.restore()}")
sub("return{prepare,pose,cles,armure,","return{AS,prepare,pose,cles,armure,")
sub("if(G.bl)SE4.bout(c,T-G.tS);","if(G.bl&&!window.__AV)SE4.bout(c,T-G.tS);SE4.AS.vole(c,G.bl,T-G.tS,T-G.tB);")
sub("const ep=brasA(c,Q.pres,SHN,H);","const ep=brasA(c,na>1?{upper:Q.u2,fore:Q.pres.fore,cou:Q.pres.cou}:Q.pres,SHN,H);")
sub("for(let i=0;i<n;i++){const u=i/n,v=(i+1)/n,a=lp(-64,50,u)","const nc=AS.N(S.g&&S.g.bl);for(let i=nc>1?5:0;i<n;i++){const u=i/n,v=(i+1)/n,a=lp(-64,50,u)")
