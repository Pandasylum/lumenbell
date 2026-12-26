#!/usr/bin/env python3
"""Planche C4 · P2 (la Sentinelle) : assemble ../c4-p2.html.
Lit le dépôt (shared/js : noyau, langue, héros, Veilleur, kit DA, foudre ; build/fonts.css)
puis sentinelle.js et main.js. Usage : python3 build.py [chemin du dépôt]"""
import os,sys
HERE=os.path.dirname(os.path.abspath(__file__))
REPO=sys.argv[1] if len(sys.argv)>1 else '/home/user/lumenbell'
SHARED=['00-lb.js','08-lang.js','16-hero.js','19-tisse.js','20-watcher.js','22-da-kit.js','26-foudre.js']
rd=lambda p:open(p,encoding='utf-8').read()
js='\n'.join(rd(os.path.join(REPO,'shared','js',f)) for f in SHARED)
js+='\n'+rd(os.path.join(HERE,'sentinelle.js'))+'\n'+rd(os.path.join(HERE,'decor-c1.js'))+'\n'+rd(os.path.join(HERE,'main.js'))
page=rd(os.path.join(HERE,'page.html'))
page=page.replace('/*FONTS*/',rd(os.path.join(REPO,'build','fonts.css'))).replace('/*JS*/',js)
out=sys.argv[2] if len(sys.argv)>2 else os.path.join(HERE,'..','c4-p2.html')
open(out,'w',encoding='utf-8').write(page)
print(os.path.realpath(out),len(page.encode()))
