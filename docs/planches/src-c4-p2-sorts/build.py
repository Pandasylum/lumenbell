#!/usr/bin/env python3
"""Planche C4 · P2 · sorts et contres de la Sentinelle : assemble ../c4-p2-sorts.html.
Lit le dépôt (shared/js, build/fonts.css) et réutilise sans copie ../src-c4-p2/sentinelle.js et decor-c1.js
(salle, Sentinelle, rosace validées) ; seul sorts.js est neuf. Usage : python3 build.py [dépôt] [sortie]"""
import os,sys
HERE=os.path.dirname(os.path.abspath(__file__))
REPO=sys.argv[1] if len(sys.argv)>1 else '/home/user/lumenbell'
SHARED=['00-lb.js','08-lang.js','16-hero.js','20-watcher.js','22-da-kit.js','26-foudre.js','27-impact.js']
rd=lambda p:open(p,encoding='utf-8').read()
P2=os.path.join(HERE,'..','src-c4-p2')
js='\n'.join(rd(os.path.join(REPO,'shared','js',f)) for f in SHARED)
js+='\n'+rd(os.path.join(P2,'sentinelle.js'))+'\n'+rd(os.path.join(P2,'decor-c1.js'))+'\n'+rd(os.path.join(HERE,'sorts.js'))
page=rd(os.path.join(HERE,'page.html'))
page=page.replace('/*FONTS*/',rd(os.path.join(REPO,'build','fonts.css'))).replace('/*JS*/',js)
out=sys.argv[2] if len(sys.argv)>2 else os.path.join(HERE,'..','c4-p2-sorts.html')
open(out,'w',encoding='utf-8').write(page)
print(os.path.realpath(out),len(page.encode()))
