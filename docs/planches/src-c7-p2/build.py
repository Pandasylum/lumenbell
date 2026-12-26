#!/usr/bin/env python3
"""Planche du combat contre le Premier (C7, phase II). Usage : python3 build.py [sortie].
Lit shared/js, les pièces du C6, le Premier et le sommet (src-c7-premier), l'esprit blanc et le nôtre (src-c7-communs), sans les recopier ni les modifier."""
import sys,pathlib,re,base64
sys.dont_write_bytecode=True
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2];Q='docs/planches/';COM=H.parent/'src-c7-communs'
rd=lambda p:(R/p).read_text(encoding='utf-8');own=lambda f:(H/f).read_text(encoding='utf-8')
def un(s,x,y):
    assert s.count(x)==1,(s.count(x),x);return s.replace(x,y)
# les retouches communes (esprit, Premier, Umbryn, portraits) viennent de src-c7-communs/build.py
C={'__file__':str(COM/'build.py'),'__name__':'communs'}
src=(COM/'build.py').read_text(encoding='utf-8');exec(compile(src[:src.index('js="const PL=')],'communs','exec'),C)
PATCH={};exec(own('retouches.py'),PATCH)
def temple():  # les matières du temple (fil de la montée), et les mêmes outils réglés sur la perspective du sommet
    t=un(own('temple.js'),'for(const [h,q,e] of [[H-cap','if(!o.nue)for(const [h,q,e] of [[H-cap');return t+'\n'+un(un(t,'const TP=','const TZ='),'VX=600,VY=300,F=900,OE=220','VX=785,VY=330,F=1100,OE=132')+'\n'
SH=C['geants'].SHARED
js="const PL=(()=>{'use strict';\n"+''.join((C['esprit']() if f=='28-esprit.js' else rd('shared/js/'+f))+'\n' for f in SH)
js+="LB.lang.cur='fr';LB.motion={reduced:()=>false};LB.DA_T.max=80;LB.dpr=2;LB.contre.tient=()=>null;LB.access=Object.assign({T:{},get:()=>false},LB.access||{});\n"
js+='\n'.join(rd(Q+f) for f in C['C6'])+'\n'+'\n'.join(PATCH['grand'](PATCH['premier'](C['premier']())) if f=='premier.js' else rd(Q+'src-c7-premier/'+f) for f in ['kit7.js','mains.js','premier.js','sommet.js'])
js+='\n'+temple()+C['umb']()+own('salle-temple.js')+'\n'+C['portraits']()+'\n'+(COM/'ombre.js').read_text(encoding='utf-8')+'\n'+PATCH['blanc']((COM/'blanc.js').read_text(encoding='utf-8'))+'\n'
js+="const US={};const C7=(()=>{\n"+'\n'.join(own(f) for f in ['kit2.js','manteau.js','sorts.js','rages.js','entree.js','scenes.js'])+"\n})();return C7})();\n"
b64=lambda p:base64.b64encode(pathlib.Path(p).read_bytes()).decode()
if __name__=='__main__':
    out=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else H.parent/'c7-p2-premier.html'
    voix='data:audio/mpeg;base64,'+b64(H.parent/'src-c7-voix/premier-1-approche.mp3');mus=H/'musique-p2.mp3'
    page=own('page.html').replace('/*FONTS*/',rd('build/fonts.css')).replace('/*VOIX*/',voix).replace('/*MUS*/','data:audio/mpeg;base64,'+b64(mus) if mus.exists() else '').replace('/*JS*/',js,1)
    out.write_text(page,encoding='utf-8');print(out,out.stat().st_size)
