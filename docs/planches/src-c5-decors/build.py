#!/usr/bin/env python3
"""Planche des décors du C5. Usage : python3 build.py [sortie]. Lit shared/js, kit4.js (C4) et les personnages (src-c5-persos), ne les modifie pas."""
import sys,pathlib
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2];P=H.parent/'src-c5-persos'
rd=lambda p:(R/p).read_text(encoding='utf-8')
SH=['00-lb.js','08-lang.js','16-hero.js','19-tisse.js','20-watcher.js','22-da-kit.js','23-fx-kit.js','26-foudre.js','27-impact.js','27-contre.js','33-volume.js']
js="const PL=(()=>{'use strict';\n"+''.join(rd('shared/js/'+f)+'\n' for f in SH)+"LB.lang.cur='fr';LB.motion={reduced:()=>false};LB.DA_T.max=60;LB.access=LB.access||{T:{},get:()=>false};\n"+rd('docs/planches/src-c4-refonte/kit4.js')+'\n'+'\n'.join((P/f).read_text(encoding='utf-8') for f in ('kit5.js','desenchaine.js','argente.js','../src-c5-p1/ag-vif.js','cendre-argent.js'))+'\n'+'\n'.join((H/f).read_text(encoding='utf-8') for f in ('d5.js','d1.js','d2.js','d3.js','scene.js'))+"\n})();\n"
out=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else H.parent/'c5-decors.html'
out.write_text((H/'page.html').read_text(encoding='utf-8').replace('/*FONTS*/',rd('build/fonts.css')).replace('/*JS*/',js,1),encoding='utf-8');print(out,out.stat().st_size)
