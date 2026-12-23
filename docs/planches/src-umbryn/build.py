#!/usr/bin/env python3
"""Planches de l'Umbryn. Usage : python3 build.py [dépôt] [dossier de sortie], par défaut ce dépôt et docs/planches/. sommet7.js et salle7.js : la salle du C7 (src-c7-premier/), sans la lune (elle s'est changée en éclipse) et avec ses pièces séparées ; kit7.js, mains.js et premier.js en viennent tels quels. Lit shared/js, kit4.js et kit6.js du dépôt, ne les modifie pas."""
import sys,pathlib
H=pathlib.Path(__file__).resolve().parent;R=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else H.parents[2];S=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else H.parent
rd=lambda p:(R/p).read_text(encoding='utf-8');own=lambda f:(H/f).read_text(encoding='utf-8')
SH=['00-lb.js','08-lang.js','16-hero.js','20-watcher.js','22-da-kit.js','23-fx-kit.js','26-foudre.js','33-volume.js']
for nom,page,src in (('umbryn.html','page.html',('umbryn.js','lieu.js','idees.js','scene.js')),('umbryn-plus.html','page2.html',('kit7.js','mains.js','premier.js','sommet7.js','umbryn.js','lieu.js','salle7.js','colosse.js','debris.js','scene2.js'))):
    js="const PL=(()=>{'use strict';\n"+''.join(rd('shared/js/'+f)+'\n' for f in SH)+"LB.lang.cur='fr';LB.motion={reduced:()=>false};LB.DA_T.max=60;LB.access=LB.access||{T:{},get:()=>false};\n"+rd('docs/planches/src-c4-refonte/kit4.js')+'\n'+rd('docs/planches/src-c6-persos/kit6.js')+'\n'+(''.join(rd('docs/planches/'+f)+'\n' for f in ('src-c6-persos/vharos.js','src-c6-scenes/bati6.js','src-c6-scenes/decors6.js')) if 'kit7.js' in src else '')+'\n'.join(('const NB=K6.R.nuit;\n' if f=='umbryn.js' and 'kit7.js' in src else '')+own(f) for f in src)+"\n})();\n"
    o=S/nom;o.write_text(own(page).replace('/*FONTS*/',rd('build/fonts.css')).replace('/*JS*/',js,1),encoding='utf-8');print(o,o.stat().st_size)
