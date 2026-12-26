#!/usr/bin/env python3
"""Planche des personnages du C5. Usage : python3 build.py [sortie]. Lit shared/js et kit4.js (matières du C4), ne les modifie pas."""
import sys,pathlib,base64
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2]
rd=lambda p:(R/p).read_text(encoding='utf-8');own=lambda f:(H/f).read_text(encoding='utf-8')
SH=['00-lb.js','08-lang.js','16-hero.js','19-tisse.js','20-watcher.js','22-da-kit.js','23-fx-kit.js','26-foudre.js','27-impact.js','27-contre.js','33-volume.js']
js="const PL=(()=>{'use strict';\n"+''.join(rd('shared/js/'+f)+'\n' for f in SH)+"LB.lang.cur='fr';LB.motion={reduced:()=>false};LB.DA_T.max=60;LB.access=LB.access||{T:{},get:()=>false};\n"+rd('docs/planches/src-c4-refonte/kit4.js')+'\n'+'\n'.join(own(f) for f in ('kit5.js','desenchaine.js','argente.js','../src-c5-p1/ag-vif.js','cendre-argent.js','scene.js'))+"\n})();\n"
out=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else H.parent/'c5-personnages.html'
out.write_text(own('page.html').replace('/*FONTS*/',rd('build/fonts.css')).replace('/*C4*/','data:image/jpeg;base64,'+base64.b64encode((H/'c4-sentinelle.jpg').read_bytes()).decode()).replace('/*JS*/',js,1),encoding='utf-8');print(out,out.stat().st_size)
