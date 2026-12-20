# Points d'accroche dans le Chapitre II construit (exécuté par build.py : rep). BV.on = Après.
# --- commun : plus de voile blanc plein écran ; la nuit se referme derrière les personnages (langue du C1, lot 5) ---
rep("  if(S.cine)cineBoss();\n","  BV.nuit();if(S.cine)cineBoss();\n")
rep("if(S.mode==='ko'){const k=gt-S.koT;if(k<.5){","if(S.mode==='ko'&&!BV.on){const k=gt-S.koT;if(k<.5){")
rep("const fk=gt-(S.flashT||-9);if(fk<.45&&!(ph===3&&k==='in'&&t>1.5&&t<11.5))fadeAll(","const fk=gt-(S.flashT||-9);if(!BV.on&&fk<.45&&!(ph===3&&k==='in'&&t>1.5&&t<11.5))fadeAll(")
rep("function eclair(c,a,col='220,250,255'){if(a<=0)return;","function eclair(c,a,col='220,250,255'){if(a<=0)return;if(BV.on){BV.ecl(a);return}")
# --- la Voix, entrée : elle approche dans la glace puis la traverse (plus de fondu ni d'éclair pâle) ---
rep("    CV.lagSnap(t,vp);","    if(BV.on){BV.voixIn(t,vp,ox,oy);return}\n    CV.lagSnap(t,vp);")
rep("if(ph===2&&k==='in'){const f2=t-CINE_V.birth.t;if(f2>=0&&f2<.45)fadeAll(","if(ph===2&&k==='in'&&!BV.on){const f2=t-CINE_V.birth.t;if(f2>=0&&f2<.45)fadeAll(")
rep("if(ph===2&&k==='in')title(t,3.1,","if(ph===2&&k==='in')title(BV.tm(t),3.1,")
rep("CV.ripple(gt-S.cine.t0,voicePos(0))","CV.ripple(BV.tm(gt-S.cine.t0),voicePos(0))")
# --- la Voix, chute : la robe vide retombe sur l'eau et s'y enfonce (plus de fondu) ---
rep("if(t<U.fadeT+U.fadeD){S.vPose=PU;ctx.save();ctx.globalAlpha=1-CV.sm(CV.sg(t,U.fadeT,U.fadeD));drawVoice(0,1,0,0);ctx.restore();S.vPose=null}",
    "if(BV.on)BV.voixOut(t,vp,PU);else if(t<U.fadeT+U.fadeD){S.vPose=PU;ctx.save();ctx.globalAlpha=1-CV.sm(CV.sg(t,U.fadeT,U.fadeD));drawVoice(0,1,0,0);ctx.restore();S.vPose=null}")
