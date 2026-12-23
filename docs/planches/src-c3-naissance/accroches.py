# points où la nouvelle naissance se branche sur le code du jeu
i=s.index("/* ce qui vole : écailles d'écorce à chaque poussée") if "/* ce qui vole : écailles d'écorce à chaque poussée" in s else s.index("function eclatsN(c,u,K){")
s=s[:i]+lire('nais.js')+"\n"+s[i:]
rep("return{masque,ORB,naissance,","return{NB,naitre,masque,ORB,naissance,")
i=s.index("reg('ults',18,");s=s[:i]+lire('scene3.js')+"\n"+s[i:]
rep("frame(c,T,{cu:lt-ca,big:1,piece:1,rage:lt<ca?rg:0,shake:(lt<1.6?2:0)+cShake(lt-ca,1),","const nu=NAI.on?lt-ca-CT.hit:-1;frame(c,T,{cu:lt-ca,big:1,piece:1,cam:nu>0?NAI.cam(nu):null,bars:nu>0?NAI.bars(nu):0,rage:lt<ca?rg:0,shake:(lt<1.6?2:0)+cShake(lt-ca,1)+(nu>0?NAI.secousse(nu):0),")
rep("BN.naissance(c,lt-ca-CT.hit,T,{stumpPose,armsRest,STX,STY,CX,CY});return}if(lt<ts)","(NAI.on?NAI.boss:BN.naissance)(c,lt-ca-CT.hit,T,{stumpPose,armsRest,STX,STY,CX,CY});return}if(lt<ts)")
rep("contre(c,lt,ca,L,TRUNK,'tir',105,{big:1,r:70});BN.eclatsN(","contre(c,lt,ca,L,TRUNK,'tir',105,{big:1,r:70});if(!NAI.on)BN.eclatsN(")
rep("return{draw,over,cam,SC,","return{NAI,draw,over,cam,SC,")
rep("const u=t-(S.mode==='trans'?S.transT:S.koT);","const u=t-(S.mode==='trans'?S.transT:S.koT);if(S.mode==='trans'&&D3.NAI.on&&u>=.9)return D3.NAI.hero(u-.9);")
