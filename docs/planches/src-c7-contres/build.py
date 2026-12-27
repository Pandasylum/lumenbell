#!/usr/bin/env python3
"""Planche des contres finaux de la montée (C7, phase I). Usage : python3 build.py [sortie] [--muet]. Le Dragon avant et après, puis les images clés des cinq autres (cles/, faites par build_cles.py).
Reprend la page des combos (src-c7-montee-combos) telle quelle ; les crochets posés ici ne servent qu'à cette page."""
import sys,pathlib,importlib.util
sys.dont_write_bytecode=True
H=pathlib.Path(__file__).resolve().parent;CB=H.parent/'src-c7-montee-combos';RD=H.parents[2]
sys.path.insert(0,str(H));import crochets,page as PG
sys.argv+=['--salle','6']
sp=importlib.util.spec_from_file_location('combos',CB/'build.py');C=importlib.util.module_from_spec(sp);sp.loader.exec_module(C)
un=C.un;js=C.js
# la mort commune aux deux versions : ses instants et sa bascule se règlent, ses morceaux peuvent partir plus fort
js=un(js,"{const TF={souffle:1.06,","{let TF={souffle:1.06,")
js=un(js,"const FR=-.46;","let FR=-.46,EX=0;GS.tf6=(t,r,e)=>{TF=t;FR=r;EX=e};")
js=un(js,"vx=te?-60:pl?0:dx*.62+(z-.5)*70,vy=haut<130?-150*z:-20*z,","vx=te?-60:pl?0:dx*(.62+1.1*EX)+(z-.5)*70*(1+2*EX),vy=(haut<130?-150*z:-20*z)-EX*(pl?120:te?90:260+330*z),")
js=un(js,"pa=.03+haut/2600+.05*HZ(p.k,66)","pa=EX?.015+p.d/5200:.03+haut/2600+.05*HZ(p.k,66)")
# son aile traînée dépasse la boîte de son calque
js=un(js,"nom:'Dragon',B:[-400,-720,470,30]","nom:'Dragon',B:[-600,-720,470,30]")
# l'or de notre lumière dans ses fêlures, au lieu du violet
js=un(js,"if(f>.05){g.strokeStyle=LB.matiere.T(F6.R('obsidienne'),.9,.8*f)","if(EX&&k>.05){/* chaque fêlure a sa largeur, large près du harpon, un cheveu au bout des ailes ; la lumière y court vers le dehors */const o=Math.exp(-p.d/210),po=Math.pow(.5+.5*Math.sin(u*8-p.d*.022),3);Q.forEach((q,n)=>{const r=Q[(n+1)%Q.length],z_=HZ(p.k*7+n,68);if(z_<.34)return;const l=(.5+3.4*o)*(.35+z_)*k,dx=r[0]-q[0],dy=r[1]-q[1],L_=Math.hypot(dx,dy)||1,mx=(q[0]+r[0])/2,my=(q[1]+r[1])/2;for(const [w_,co,a_] of [[3.2,'255,168,72',.2+.3*po],[1,'255,238,196',.25+.55*o+.5*po]]){g.fillStyle=`rgba(${co},${Math.min(1,a_*k)})`;g.beginPath();g.moveTo(...q);g.quadraticCurveTo(mx-dy/L_*l*w_,my+dx/L_*l*w_,...r);g.quadraticCurveTo(mx+dy/L_*l*w_*.6,my-dx/L_*l*w_*.6,...q);g.fill()}})}if(f>.05){g.strokeStyle=LB.matiere.T(EX?'or':F6.R('obsidienne'),.9,(EX?.35:.8)*f)")
# ses lueurs vers la lanterne, partagées
a=" /* 4. ses lueurs quittent les lames, violettes, et deviennent or en approchant de notre lanterne */";i=js.index(a);j=js.index("};\n/* les dalles cèdent sous lui",i)
corps=js[i:j];js=js[:i]+"lueurs6(c,u,X)"+js[j:]
js=un(js,"let DER=null;const apres=(c,u,R,q,a)=>{const I=R&&R.I;","const lueurs6=(c,u,X)=>{const G=ZG,M=LB.matiere,V=F6.R('obsidienne');\n"+corps+"};GS.lueurs6=lueurs6;\nlet DER=null;const apres=(c,u,R,q,a)=>{const I=R&&R.I;")
js=crochets.pose(js,un)
i=js.index((CB/'suite6.js').read_text(encoding='utf-8').split('\n',1)[0]);js=js[:i]+(RD/'shared/js/33-chaine.js').read_text(encoding='utf-8')+'\n'+(H/'contre6.js').read_text(encoding='utf-8')+js[i:]
js=un(js,"return{plans:PLANS,","return{version:n=>GS.version(n),instants:C6B.I,plans:PLANS,")
C.js=js
if __name__=='__main__':
    A=[a for a in sys.argv[1:] if a[0]!='-' and a!='6'];out=pathlib.Path(A[0]) if A else H.parent/'c7-contres-finaux.html'
    p=PG.page(C.page(),un,'Même instant d’impact, mêmes gestes à jouer. La fin entière dure 1,2 seconde de moins qu’avant.')
    out.write_text(p.replace('/*FONTS*/',C.M.rd('build/fonts.css')).replace('/*SONS*/null',C.sons(),1).replace('/*CUITES*/',C.cuites(),1).replace('/*JS*/',js,1),encoding='utf-8');print(out,out.stat().st_size)
