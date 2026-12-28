#!/usr/bin/env python3
"""Planche des boss du C6. Usage : python3 build.py [sortie]. Lit shared/js et kit4.js, ne les modifie pas."""
import sys,pathlib
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2]
rd=lambda p:(R/p).read_text(encoding='utf-8');own=lambda f:(H/f).read_text(encoding='utf-8')
SH=['00-lb.js','08-lang.js','09-mem.js','16-hero.js','19-tisse.js','20-watcher.js','22-da-kit.js','23-fx-kit.js','26-foudre.js','27-impact.js','27-contre.js','33-volume.js','33-oeil.js','33-laiton.js']
SRC=[f for f in ('kit6.js','blessures.js','etoffes.js','vharos.js','nocthrys.js','monstre.js','scene.js') if (H/f).exists()]
js="const PL=(()=>{'use strict';\n"+''.join(rd('shared/js/'+f)+'\n' for f in SH)+"LB.lang.cur='fr';LB.motion={reduced:()=>false};LB.DA_T.max=60;LB.access=LB.access||{T:{},get:()=>false};\n"+rd('docs/planches/src-c4-refonte/kit4.js')+'\n'+'\n'.join(own(f) for f in SRC)+"\n})();\n"
out=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else H.parent/'c6-personnages.html'
page=own('page.html') if (H/'page.html').exists() else '<canvas id=cv></canvas><script>/*JS*/\nwindow.PL=PL</script>'
out.write_text(page.replace('/*FONTS*/',rd('build/fonts.css')).replace('/*JS*/',js,1),encoding='utf-8');print(out,out.stat().st_size)
