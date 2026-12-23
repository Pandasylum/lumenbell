#!/usr/bin/env python3
"""Planches du C7. Usage : python3 build.py premier|sommet|portraits|possession|essai [sortie]. Lit shared/js, kit4.js et les pièces du C6, ne les modifie pas."""
import sys,pathlib
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2];q=sys.argv[1]
rd=lambda p:(R/p).read_text(encoding='utf-8');own=lambda f:(H/f).read_text(encoding='utf-8')
SH=['00-lb.js','08-lang.js','16-hero.js','20-watcher.js','22-da-kit.js','23-fx-kit.js','26-foudre.js','33-volume.js']
C6=['src-c6-persos/kit6.js','src-c6-persos/vharos.js','src-c6-scenes/bati6.js','src-c6-scenes/decors6.js']
SU=['src-umbryn/umbryn.js','src-umbryn/lieu.js']
SRC={'essai':['sommet.js','essai.js'],'premier':['sommet.js','silhouettes.js','scene-premier.js'],'sommet':['sommet.js','scene-sommet.js'],'possession':['scene-possession.js'],'portraits':['sommet.js','portraits.js','escalier.js','scene-portraits.js']}[q]
def umb():  # l'Umbryn validé, sans y toucher : sa main monte de 48 pour laisser la place au vrai Premier, plus grand
    u=rd('docs/planches/'+SU[0])
    for x,y in (('140-60*(1-s.mar)','(140+UM_DH)-60*(1-s.mar)'),('lp(132+y-r*.4','lp(132+UM_DH+y-r*.4'),('fils,PUITS,','fils,doigts,paume,PUITS,')):
        assert u.count(x)==1,x;u=u.replace(x,y)
    # le puits est sous la grande cloche, comme au sommet (proposé, la salle n'est pas validée) ; la planche umbryn.html ne change pas
    li=rd('docs/planches/'+SU[1])
    for x,y,n in (('x=214,y=2;c.save();c.translate(x,y);','x=UM.X0,y=-150;c.save();c.translate(x,y);c.scale(2.1,2.1);',1),('c.ellipse(214,110,','c.ellipse(UM.X0,110,',3)):
        assert li.count(x)==n,x;li=li.replace(x,y)
    return 'const UM_DH=-48,NB=K6.R.nuit;\n'+u+'\n'+li+'\n'
js="const PL=(()=>{'use strict';\n"+''.join(rd('shared/js/'+f)+'\n' for f in SH)+"LB.lang.cur='fr';LB.motion={reduced:()=>false};LB.DA_T.max=60;LB.dpr=Math.max(2,LB.dpr||1);LB.access=LB.access||{T:{},get:()=>false};\n"+'\n'.join(rd('docs/planches/'+f) for f in ['src-c4-refonte/kit4.js']+C6)+'\n'+'\n'.join(own(f) for f in ['kit7.js','premier.js'])+'\n'+(umb() if q=='possession' else '')+'\n'.join(own(f) for f in SRC)+"\n})();\n"
if q=='portraits':  # montée d'un escalier : la marche du jeu, la phase liée à la distance et un niveau de sol par botte (LB._mo, posé par escalier.js)
    for x,y in (("const ph=s?s.wp:t/T,pas=Math.max(","const MO=LB._mo,ph=MO?MO.ph:s?s.wp:t/T,pas=MO?MO.pas:Math.max("),("o.vent=M.vent*.75;o.flamme=1.08;return o}","o.vent=M.vent*.75;o.flamme=1.08;if(MO){o.yr=MO.yr;o.yv=MO.yv;o.talon=[cs,o.talon[1]+MO.yv-MO.h];o.q+=.035}return o}"),("fN=[RG.pied[0]+G.pr,1.6],fF=[RG.pied[1]+G.pv,0],hN","fN=[RG.pied[0]+G.pr,1.6+(G.yr||0)],fF=[RG.pied[1]+G.pv,G.yv||0],hN")):
        assert js.count(x)==1,x;js=js.replace(x,y)
out=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else H.parent/f'c7-{q}.html'
page='<canvas id=cv></canvas><script>/*JS*/\nwindow.PL=PL</script>' if q=='essai' else own('page.html').replace('/*PAGE*/',own(f'page-{q}.js'))
out.write_text(page.replace('/*FONTS*/',rd('build/fonts.css')).replace('/*JS*/',js,1),encoding='utf-8');print(out,out.stat().st_size)
