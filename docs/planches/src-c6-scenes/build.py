#!/usr/bin/env python3
"""Planches des scènes du C6. Usage : python3 build.py decors|cines [sortie] [--sans-son]. Lit shared/js, kit4.js et les boss (src-c6-persos), ne les modifie pas."""
import re,sys,pathlib,base64
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2];q=sys.argv[1]
rd=lambda p:(R/p).read_text(encoding='utf-8');own=lambda f:(H/f).read_text(encoding='utf-8')
SH=['00-lb.js','08-lang.js','16-hero.js','20-watcher.js','22-da-kit.js','23-fx-kit.js','24-cine.js','26-foudre.js','27-impact.js','27-contre.js','33-volume.js','35-charte.js']
F=['docs/planches/src-c4-refonte/kit4.js']+['docs/planches/src-c6-persos/'+f for f in ('kit6.js','blessures.js','etoffes.js','vharos.js','nocthrys.js','monstre.js')]
js="const PL=(()=>{'use strict';\n"+''.join(('LB.mem={onLost(){},set(){},watch(){},keep(){},use(){}};\n' if f.startswith('35') else '')+rd('shared/js/'+f)+'\n' for f in SH)+"LB.prep={actif:()=>false};LB.lang.cur='fr';LB.CH_COL[6]='#bb8bff';LB.CH_COL[7]='#ffffff';LB.motion={reduced:()=>false};LB.DA_T.max=60;LB.contre.tient=()=>null;LB.access=Object.assign({T:{},get:()=>false,voile:()=>1,foudre:()=>1},LB.access||{});\n"+'\n'.join(rd(f) for f in F)+'\n'+own('bati6.js')+'\n'+own('decors6.js')+'\n'+own('matiere6.js')+'\n'+own('profondeur6.js')+'\n'+own('doyen6.js')+'\n'+''.join(own(f)+'\n' for f in {'decors':['scene.js'],'cines':['films.js','films6.js']}[q])+"\n})();\n"
arg=[a for a in sys.argv[2:] if a!='--sans-son'];out=pathlib.Path(arg[0]) if arg else H.parent/f'c6-{q}.html'
# musiques validées (tools/son/ch6/jeu) et bruits du jeu (shared/sounds) que films6.js cite
son='{}'
if q=='cines' and '--sans-son' not in sys.argv:
    b=lambda p:'data:audio/mpeg;base64,'+base64.b64encode(p.read_bytes()).decode();x=own('films6.js');x=x[x.index('const FO='):x.index('const sons=')]
    son='{'+','.join('"%s":"%s"'%z for z in [('m-'+f.stem[len('musique-c6-cine-'):],b(f)) for f in sorted((R/'tools/son/ch6/jeu').glob('musique-c6-cine-*.mp3'))]+[(n,b(R/'shared/sounds'/(n+'.mp3'))) for n in sorted(set(re.findall(r"\['([a-z0-9-]+)',",x))-{'m-'})])+'}'
out.write_text(own(f'{q}.html').replace('/*FONTS*/',rd('build/fonts.css')).replace('/*JS*/',js,1).replace('/*SON*/{}',son,1),encoding='utf-8');print(out,out.stat().st_size)
