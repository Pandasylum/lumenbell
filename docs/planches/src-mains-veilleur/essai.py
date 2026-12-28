"""Page d'essai : la page des films avec les mains proposées ; window.MV=1 les montre, 0 garde celles du jeu. usage : essai.py entree.html sortie.html"""
import sys,os
s=open(sys.argv[1],encoding='utf8').read();ici=os.path.dirname(os.path.abspath(__file__))
def un(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
un("function poing(c,h,a,z){","function poing(c,h,a,z,u,loin){if(window.MV)return window.MV7.prise(c,h,a,u,loin,loin?2:0);")
un("function mainL(c,H,u,f){","function mainL(c,H,u,f,pres){if(window.MV){/* presque toute sous la jupe : elle s'y fond, jamais un bout de doigt qui dépasse */const v=pres||window.MVX==null?1:Math.max(0,Math.min(1,(H[0]+u[0]*2-window.MVX-3.5)/2.5));if(v>0){c.save();c.globalAlpha*=v;window.MV7.libre(c,[H[0]+u[0]*2,H[1]+u[1]*2],u,f,!pres);c.restore()}return}")
# l'avant-bras s'arrête au poignet
un("P=[Q[0]-u[0]*4,Q[1]-u[1]*4];\n    membre(c,S,E,P,[6.6,6,4.6]","P=window.MV?[Q[0]-u[0]*7,Q[1]-u[1]*7]:[Q[0]-u[0]*4,Q[1]-u[1]*4];\n    membre(c,S,E,P,[6.6,6,4.6]")
un("L=r-4,a=at(","L=window.MV?r-7:r-4,a=at(")
# au repos, prise franche à deux mains
un('o.deux=gb;','o.deux=window.MV?1:gb;')
# la gauche qui passe tout près de la hampe la saisit, au lieu de flotter à côté
un("k2=far?1:G.deux,hF2=","k2=(window.MVX=T([16,-5])[0],far)?1:(window.MV?(()=>{const d=Math.abs((fr[0]-G.h[0])*uy-(fr[1]-G.h[1])*ux),e=Math.hypot(fr[0]-G.h[0],fr[1]-G.h[1]),k=Math.max(0,Math.min(1,(9-d)/4));/* jamais au repos ni en marche (main à demi fermée, mf vers .45) : là, elle pend ou se balance */return Math.max(G.deux,e<60&&Math.abs(G.mf-.45)>.15?k*k*(3-2*k):0)})():G.deux),hF2=")
# la gauche : la paume derrière la hampe, les doigts devant
un("if(JN&&JN.main)JN.main(c,BF.H,BF.u);","if(window.MV&&k2>=.9)window.MV7.prise(c,BF.H,an,BF.u,true,1);if(JN&&JN.main)JN.main(c,BF.H,BF.u);")
un("if(k2>=.9)poing(c,BF.H,an,1);","if(k2>=.9)poing(c,BF.H,an,1,BF.u,true);")
un("B.u,G.mf);else poing(c,B.H,an,1);if(der)","B.u,G.mf,1);else poing(c,B.H,an,1,B.u);if(der)")
i=s.index("const PR=(()=>");s=s[:i]+open(ici+'/mains.js',encoding='utf8').read()+"window.MV7=MV7;\n"+s[i:]
open(sys.argv[2],'w',encoding='utf8').write(s)
