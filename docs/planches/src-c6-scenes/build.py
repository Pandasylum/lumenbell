#!/usr/bin/env python3
"""Planches des scènes du C6. Usage : python3 build.py decors|cines [sortie]. Lit shared/js, kit4.js et les boss (src-c6-persos), ne les modifie pas."""
import sys,pathlib
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2];q=sys.argv[1]
rd=lambda p:(R/p).read_text(encoding='utf-8');own=lambda f:(H/f).read_text(encoding='utf-8')
SH=['00-lb.js','08-lang.js','16-hero.js','20-watcher.js','22-da-kit.js','23-fx-kit.js','24-cine.js','26-foudre.js','33-volume.js','35-charte.js']
F=['docs/planches/src-c4-refonte/kit4.js']+['docs/planches/src-c6-persos/'+f for f in ('kit6.js','blessures.js','etoffes.js','vharos.js','nocthrys.js','monstre.js')]
js="const PL=(()=>{'use strict';\n"+''.join(('LB.mem={onLost(){}};\n' if f.startswith('35') else '')+rd('shared/js/'+f)+'\n' for f in SH)+"delete LB.mem;LB.lang.cur='fr';LB.CH_COL[6]='#bb8bff';LB.CH_COL[7]='#ffffff';LB.motion={reduced:()=>false};LB.DA_T.max=60;LB.access=LB.access||{T:{},get:()=>false};\n"+'\n'.join(rd(f) for f in F)+'\n'+own('bati6.js')+'\n'+own('decors6.js')+'\n'+own({'decors':'scene.js','cines':'films.js'}[q])+"\n})();\n"
out=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else H.parent/f'c6-{q}.html'
out.write_text(own(f'{q}.html').replace('/*FONTS*/',rd('build/fonts.css')).replace('/*JS*/',js,1),encoding='utf-8');print(out,out.stat().st_size)
