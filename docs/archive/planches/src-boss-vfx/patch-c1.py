# Points d'accroche dans le Chapitre I construit (exécuté par build.py : rep). BV.on = Après.
# --- phase I, entrée : le Colosse entre à vrais pas (il glissait d'un bloc, jambes figées) ---
rep("G.ix=T<1.8?530*(1-eo(T/1.8)):0;","G.ix=BV.on?BV.ix(T):T<1.8?530*(1-eo(T/1.8)):0;")
rep("if(T<1.9){const b=Math.floor(T/.42);","if(!BV.on&&T<1.9){const b=Math.floor(T/.42);")
rep("if(T<1.8&&Math.random()<.5)G.sparks.push({x:BX+G.ix+","if(!BV.on&&T<1.8&&Math.random()<.5)G.sparks.push({x:BX+G.ix+")
rep("if(T>=3.0&&!G.ir){","if(T>=(BV.on?BV.T.p1.cri:3.0)&&!G.ir){")
rep("if(T>=4.0){G.mode='play';","if(T>=(BV.on?BV.T.p1.fin:4.0)){G.mode='play';")
rep("(G.mode==='intro'&&G.it>3.0&&G.it<3.9)?14","(G.mode==='intro'&&G.it>(BV.on?BV.T.p1.cri:3.0)&&G.it<(BV.on?BV.T.p1.cri+.9:3.9))?14")
rep("  const dt=CW.lt==null?0:Math.max(0,Math.min(.05,tm-CW.lt));CW.lt=tm;\n","  if(BV.on&&G.mode==='intro')return BV.pas(CW,V,tm,ix);\n  const dt=CW.lt==null?0:Math.max(0,Math.min(.05,tm-CW.lt));CW.lt=tm;\n")
# --- phase II, entrée : son cri se voit (plus d'étoile sur sa tête) ---
rep("if(t>=1.35&&t<1.85){const u=(t-1.35)/.5;COLFX.etoile(","if(!BV.on&&t>=1.35&&t<1.85){const u=(t-1.35)/.5;COLFX.etoile(")
# --- phase II, coup final : les trois éclats restent sur le torse, on le voit se briser ---
rep("Q.exps.push({x:chest[0],y:chest[1],t:0,s:1+i*.45});","Q.exps.push({x:chest[0],y:chest[1],t:0,s:BV.on?BV.T.p2.eclat[0]+i*BV.T.p2.eclat[1]:1+i*.45});")
