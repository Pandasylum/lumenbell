#!/usr/bin/env python3
"""Planche des décors du C6. Usage : python3 build.py [sortie]. Lit shared/js et kit4.js, ne les modifie pas."""
import sys,pathlib
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2]
rd=lambda p:(R/p).read_text(encoding='utf-8');own=lambda f:(H/f).read_text(encoding='utf-8')
SH=['00-lb.js','08-lang.js','16-hero.js','20-watcher.js','22-da-kit.js','23-fx-kit.js','26-foudre.js','33-volume.js']
PERSO=H.parent/'src-c6-persos'
SRC=['decors6.js','scene.js']
js="const PL=(()=>{'use strict';\n"+''.join(rd('shared/js/'+f)+'\n' for f in SH)+"LB.lang.cur='fr';LB.motion={reduced:()=>false};LB.DA_T.max=60;LB.access=LB.access||{T:{},get:()=>false};\n"+rd('docs/planches/src-c4-refonte/kit4.js')+'\n'+'\n'.join((PERSO/f).read_text(encoding='utf-8') for f in ('kit6.js','vharos.js','nocthrys.js','monstre.js'))+'\n'+'\n'.join(own(f) for f in SRC)+"\n})();\n"
out=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else H.parent/'c6-decors.html'
page=own('page.html') if (H/'page.html').exists() else '<canvas id=cv></canvas><script>/*JS*/\nwindow.PL=PL</script>'
out.write_text(page.replace('/*FONTS*/',rd('build/fonts.css')).replace('/*JS*/',js,1),encoding='utf-8');print(out,out.stat().st_size)
