#!/usr/bin/env python3
"""Planches du C7. Usage : python3 build.py premier|sommet|portraits|possession [sortie]. Lit shared/js, kit4.js et les pièces du C6, ne les modifie pas."""
import sys,pathlib
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2];q=sys.argv[1]
rd=lambda p:(R/p).read_text(encoding='utf-8');own=lambda f:(H/f).read_text(encoding='utf-8')
sys.path.insert(0,str(H.parent/'src-c7-communs'));sys.dont_write_bytecode=True;from geants import SHARED as SH  # même liste que les dessins communs du C7
C6=['src-c6-persos/kit6.js','src-c6-persos/blessures.js','src-c6-sorts/fente6.js','src-c6-sorts/memoire6.js','src-c6-persos/etoffes.js','src-c6-persos/vharos.js','src-c6-scenes/bati6.js','src-c6-scenes/decors6.js']
SU=['src-umbryn/umbryn.js','src-umbryn/lieu.js']
SRC={'premier':['salle.js','silhouettes.js','scene-premier.js'],'sommet':['salle.js','scene-sommet.js'],'possession':['salle.js','scene-possession.js'],'portraits':['salle.js','portraits.js','escalier.js','scene-portraits.js']}[q]
def umb():  # l'Umbryn validé, sans y toucher : sa main monte de 48 pour laisser la place au vrai Premier, plus grand
    u=rd('docs/planches/'+SU[0])
    for x,y in (('140-60*(1-s.mar)','(140+UM_DH)-60*(1-s.mar)'),('lp(132+y-r*.4','lp(132+UM_DH+y-r*.4'),('fils,PUITS,','fils,doigts,paume,PUITS,')):
        assert u.count(x)==1,x;u=u.replace(x,y)
    # le puits est sous la grande cloche (disposition validée) : le son part d'elle ; la planche umbryn.html ne change pas
    li=rd('docs/planches/'+SU[1]);x='BC=[214,110]'
    assert li.count(x)==1;li=li.replace(x,'BC=[UM.X0,70]')
    return 'const UM_DH=-48,NB=K6.R.nuit;\n'+u+'\n'+li+'\n'
js="const PL=(()=>{'use strict';\n"+''.join(rd('shared/js/'+f)+'\n' for f in SH)+"LB.lang.cur='fr';LB.motion={reduced:()=>false};LB.DA_T.max=60;LB.dpr=Math.max(2,LB.dpr||1);LB.access=LB.access||{T:{},get:()=>false};\n"+'\n'.join(rd('docs/planches/'+f) for f in ['src-c4-refonte/kit4.js']+C6)+'\n'+'\n'.join(own(f) for f in ['kit7.js','mains.js','premier.js'])+'\n'+own('sommet.js')+'\n'+umb()+'\n'.join(own(f) for f in SRC)+"\n})();\n"
if q=='portraits':  # montée d'un escalier : la marche du jeu, la phase liée à la distance et un niveau de sol par botte (LB._mo, posé par escalier.js)
    for x,y in (("const ph=s?s.wp:t/T,pas=Math.max(","const MO=LB._mo,ph=MO?MO.ph:s?s.wp:t/T,pas=MO?MO.pas:Math.max("),("o.vent=M.vent*.75;o.flamme=1.08;return o}","o.vent=M.vent*.75;o.flamme=1.08;if(MO){o.yr=MO.yr;o.yv=MO.yv;o.talon=[cs,o.talon[1]+MO.yv-MO.h];o.q+=.035}return o}"),("fN=[RG.pied[0]+G.pr,1.6],fF=[RG.pied[1]+G.pv,0],hN","fN=[RG.pied[0]+G.pr,1.6+(G.yr||0)],fF=[RG.pied[1]+G.pv,G.yv||0],hN")):
        assert js.count(x)==1,x;js=js.replace(x,y)
out=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else H.parent/f'c7-{q}.html'
page=own('page.html').replace('/*PAGE*/',own(f'page-{q}.js'))
out.write_text(page.replace('/*FONTS*/',rd('build/fonts.css')).replace('/*JS*/',js,1),encoding='utf-8');print(out,out.stat().st_size)
