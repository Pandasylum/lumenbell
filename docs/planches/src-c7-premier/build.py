#!/usr/bin/env python3
"""Planches du C7. Usage : python3 build.py premier|sommet|portraits|possession|pose|essai [sortie]. Lit shared/js, kit4.js et les pièces du C6, ne les modifie pas."""
import sys,pathlib
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2];q=sys.argv[1]
rd=lambda p:(R/p).read_text(encoding='utf-8');own=lambda f:(H/f).read_text(encoding='utf-8')
SH=['00-lb.js','08-lang.js','16-hero.js','20-watcher.js','22-da-kit.js','23-fx-kit.js','26-foudre.js','33-volume.js']
C6=['src-c6-persos/kit6.js','src-c6-persos/vharos.js','src-c6-scenes/bati6.js','src-c6-scenes/decors6.js']
SU=['src-umbryn/umbryn.js','src-umbryn/lieu.js']
SRC={'essai':['sommet.js','essai.js'],'premier':['sommet.js','silhouettes.js','scene-premier.js'],'sommet':['sommet.js','scene-sommet.js'],'possession':['salle.js','scene-possession.js'],'pose':['sommet.js','portraits.js','escalier.js','scene-pose.js'],'portraits':['sommet.js','portraits.js','escalier.js','scene-portraits.js']}[q]
def loin():  # le lointain et la cloche de sommet.js, la lune et la Couronne replacées dans l'axe du puits
    s=own('sommet.js')
    for x,y in (('const LU=[424,176],RL=138,CX=424;','const LU=[785,214],RL=132,CX=785;'),("const CO=[[-112,372,.6,'VI',1],[48,352,.5,'I',1],[196,336,.4,'II',0],[592,334,.42,'III',1],[668,342,.44,'V',0],[1092,366,.58,'IV',0]];","const CO=[[-40,376,.62,'VI',1],[262,358,.5,'I',1],[352,342,.4,'II',0],[556,338,.42,'III',1],[968,350,.48,'V',0],[1060,366,.56,'IV',0]];"),("  oriflamme(c,-6,70,40,170,t,.4,.66)}","}"),('return{init,decor,',"return{initLoin(){F.ciel=plein(ciel);F.haut=LB.cacheLayer(1300,142,c=>{c.fillStyle=lg(c,0,0,0,142,[[0,'#04061a'],[1,'#070a22']]);c.fillRect(0,0,1300,142);const r=rn(6);for(let i=0;i<60;i++){c.fillStyle=`rgba(255,250,236,${.2+.5*r()})`;c.fillRect(r()*1300,r()*142,1.3,1.3)}});F.n0=nue(26,5,.34,250);F.n1=nue(38,8,.28,220);F.n2=nue(54,13,.2,190,560);F.tours=plein(tours);F.cloche=cloche()},init,decor,")):
        assert s.count(x)==1,x;s=s.replace(x,y)
    return s+'\n'
def umb():  # l'Umbryn validé, sans y toucher : sa main monte de 48 pour laisser la place au vrai Premier, plus grand
    u=rd('docs/planches/'+SU[0])
    for x,y in (('140-60*(1-s.mar)','(140+UM_DH)-60*(1-s.mar)'),('lp(132+y-r*.4','lp(132+UM_DH+y-r*.4'),('fils,PUITS,','fils,doigts,paume,PUITS,')):
        assert u.count(x)==1,x;u=u.replace(x,y)
    # le puits est sous la grande cloche (disposition validée) : le son part d'elle ; la planche umbryn.html ne change pas
    li=rd('docs/planches/'+SU[1]);x='c.ellipse(214,110,'
    assert li.count(x)==3;li=li.replace(x,'c.ellipse(UM.X0,70,')
    return 'const UM_DH=-48,NB=K6.R.nuit;\n'+u+'\n'+li+'\n'
js="const PL=(()=>{'use strict';\n"+''.join(rd('shared/js/'+f)+'\n' for f in SH)+"LB.lang.cur='fr';LB.motion={reduced:()=>false};LB.DA_T.max=60;LB.dpr=Math.max(2,LB.dpr||1);LB.access=LB.access||{T:{},get:()=>false};\n"+'\n'.join(rd('docs/planches/'+f) for f in ['src-c4-refonte/kit4.js']+C6)+'\n'+'\n'.join(own(f) for f in ['kit7.js','mains.js','premier.js'])+'\n'+(loin()+umb() if q=='possession' else '')+'\n'.join(own(f) for f in SRC)+"\n})();\n"
if q in('portraits','pose'):  # montée d'un escalier : la marche du jeu, la phase liée à la distance et un niveau de sol par botte (LB._mo, posé par escalier.js)
    for x,y in (("const ph=s?s.wp:t/T,pas=Math.max(","const MO=LB._mo,ph=MO?MO.ph:s?s.wp:t/T,pas=MO?MO.pas:Math.max("),("o.vent=M.vent*.75;o.flamme=1.08;return o}","o.vent=M.vent*.75;o.flamme=1.08;if(MO){o.yr=MO.yr;o.yv=MO.yv;o.talon=[cs,o.talon[1]+MO.yv-MO.h];o.q+=.035}return o}"),("fN=[RG.pied[0]+G.pr,1.6],fF=[RG.pied[1]+G.pv,0],hN","fN=[RG.pied[0]+G.pr,1.6+(G.yr||0)],fF=[RG.pied[1]+G.pv,G.yv||0],hN")):
        assert js.count(x)==1,x;js=js.replace(x,y)
out=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else H.parent/f'c7-{q}.html'
page='<canvas id=cv></canvas><script>/*JS*/\nwindow.PL=PL</script>' if q=='essai' else own('page.html').replace('/*PAGE*/',own(f'page-{q}.js'))
out.write_text(page.replace('/*FONTS*/',rd('build/fonts.css')).replace('/*JS*/',js,1),encoding='utf-8');print(out,out.stat().st_size)
