# Points d'accroche de la planche « C3 plus dynamique » dans le Chapitre III construit (rep vient de build.py). Au code, ces lignes iront dans les sources.
# I · la bande : la pause s'ajoute aux poses des égarés
rep("ov.tellK=Math.max(tellOf(t),S.ser&&S.ser.rage?.25:0)}\n  return ov}","ov.tellK=Math.max(tellOf(t),S.ser&&S.ser.rage?.25:0)}\n  DY3.bande(ov,t);return ov}")
# II · le chef
rep("gr=o.g;P.rg=Math.max(rgm,.25)}","gr=o.g;P=DY3.chef(P,t);P.rg=Math.max(rgm,.25)}")
# III · la souche (les poings restent plantés : la penchée passe par la « vie ») et le cerf
rep("let dl=Math.sin(T*L.sway[0])*L.sway[1];","let dl=Math.sin(T*L.sway[0])*L.sway[1]+DY3.soucheLean();DY3.souche(S,A,T);")
rep("function stag(c,o){if(!RAGESC){","function stag(c,o){o=DY3.cerf(o);if(!RAGESC){")
# temps forts : caméra après la secousse, gerbe avant de refermer la scène
rep("X.save();X.translate(sh,0);if(S.ph===1)decor(","X.save();X.translate(sh,0);DY3.cam(X,now);if(S.ph===1)decor(")
rep("  X.restore();\n  X.setTransform(k,0,0,k,0,0);\n  const vg=","  DY3.braises(X);X.restore();\n  X.setTransform(k,0,0,k,0,0);\n  const vg=")
