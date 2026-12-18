# Points d'accroche dans le chapitre construit (exécuté par build.py : rep)
# P1 : l'égaré, le réseau de racines
rep("function egareG(o){\n","function egareG(o){if(FIN.on)return FIN.egare(o);\n")
rep("rib(P,10*(A.s+B.s)/2,3,'#2a2014','rgba(185,207,90,'+(.16+.26*tellK+.55*rg*(.6+.4*beat(t)))+')');","rib(P,10*(A.s+B.s)/2,3,'#2a2014',FIN.on?FIN.webRim(tellK,rg,t):'rgba(185,207,90,'+(.16+.26*tellK+.55*rg*(.6+.4*beat(t)))+')');")
# boucle : le comparateur dessine l'image (moitié Avant, moitié Après)
rep("===0)drawScene(ctxMain,gt)}","===0)PL.frame(ctxMain,gt)}")
# P2 : le chef (le bâton et le fouet restent ceux du jeu et de la planche des sorts)
rep("function draw(c,o){X=c;HZ=0;const t=o.t,rg=o.rg||0,lean=o.lean,","function draw(c,o){if(FIN.on)return FIN.chef(c,o,{staff,lash,smooth,BN,BF});X=c;HZ=0;const t=o.t,rg=o.rg||0,lean=o.lean,")
# P3 : sprites reconstruits et retouchés (souche, cerf), jambes du cerf
rep("return{shoulders,stumpPiece,lantern,","return{__i:{ik,mk,setSP:v=>{SP=v},getSP:()=>SP,rebuild:()=>{SP=null;build()}},shoulders,stumpPiece,lantern,")
rep("function leg(c,A,F,D,far,S,t){const P=far?BARKF:BARK,","function leg(c,A,F,D,far,S,t){if(FIN.on)return FIN.leg(c,A,F,D,far,S,t);const P=far?BARKF:BARK,")
rep("s.stumpFog={e,x0:f.x0,y0:f.y0,w:f.w,h:f.h}}\n  SP=s}","s.stumpFog={e,x0:f.x0,y0:f.y0,w:f.w,h:f.h}}\n  SP=s;FIN.p3built()}")
rep("free:()=>{SP=null;TR.free()}","free:()=>{SP=null;TR.free();FIN.p3free()}")
