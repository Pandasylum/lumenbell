#!/usr/bin/env python3
"""Planche C5, cinématiques (entrées, fins, passages). Usage : python3 build.py [sortie] [--sans-son] [--seul=f1] (une seule scène, pour la juger à part).
Lit shared/js, kit4.js, les personnages, les décors et les outils des trois phases, sans les recopier ; ajoute scenes.js. Musiques : extraits validés, dans src-c5-cines/son/ ; bruits : shared/sounds/, ceux que scenes.js et eveil.js citent."""
import re,sys,pathlib,base64
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2];P=H.parent/'src-c5-persos';E=H.parent/'src-c5-decors';U=H.parent/'src-c5-p1';D=H.parent/'src-c5-p2';G=H.parent/'src-c5-p3'
rd=lambda p:pathlib.Path(p).read_text(encoding='utf-8')
arg=[a for a in sys.argv[1:] if not a.startswith('--')]
SH=['00-lb.js','04-store.js','05-access.js','08-lang.js','09-mem.js','11-prep.js','16-hero.js','19-tisse.js','20-watcher.js','22-da-kit.js','23-fx-kit.js','24-cine.js','26-foudre.js','27-impact.js','27-contre.js','33-volume.js','35-charte.js','39-vortex.js']
# les plans des trois phases sont coupés avant leur liste : on garde leurs outils, leurs poses et leurs scènes
js="const PL=(()=>{'use strict';\n"+'\n'.join(rd(R/'shared/js'/f) for f in SH)+"\nLB.lang.cur='fr';LB.motion={reduced:()=>false};LB.DA_T.max=80;LB.access=Object.assign({T:{},get:()=>false,voile:()=>1,foudre:()=>1},LB.access||{});\n"+rd(R/'docs/planches/src-c4-refonte/kit4.js')+'\n'+'\n'.join(rd(p) for p in [P/'kit5.js',P/'desenchaine.js',P/'argente.js',P/'cendre-argent.js',E/'d5.js',E/'d1.js',E/'d2.js',E/'d3.js',U/'ag-vif.js',U/'dz-vif.js',U/'cendre.js',U/'rythme.js',U/'jeu.js',U/'contres.js',U/'esprit.js'])+'\n'+rd(U/'plans.js').split('const PLANS=')[0]+'\n'+rd(D/'geant.js')+'\n'+rd(D/'jeu2.js')+'\n'+rd(D/'contres2.js')+'\n'+rd(D/'plans2.js').split('const PLANS2=')[0]+'\n'+'\n'.join(rd(G/f) for f in ['lanterne3.js','jeu3.js','contres3.js','partie1.js','partie2.js','partie3.js'])+'\n'+rd(H/'eveil.js')+'\n'+rd(H/'spectacle.js')+'\n'+rd(H/'scenes.js')+"\n})();\n"
seul=next((a[7:] for a in sys.argv if a.startswith('--seul=')),'')
if seul: js=js.replace('/*SEUL*/',"LISTE.splice(0,99,...LISTE.filter(s=>s.id==='%s'));"%seul,1)
son='{}'
if '--sans-son' not in sys.argv:
    son='{'+','.join('"%s":"data:audio/mpeg;base64,%s"'%(f.stem,base64.b64encode(f.read_bytes()).decode()) for f in ([H/'son/fin1.mp3'] if seul=='f1' else sorted((H/'son').glob('*.mp3')))+[R/'shared/sounds'/(n+'.mp3') for n in sorted(set(q for n in (['eveil.js'] if seul=='f1' else ['eveil.js','spectacle.js']) for l in re.findall(r'const SON_.*',rd(H/n)) for q in re.findall(r"\['([a-z0-9-]+)',",l)))])+'}'
out=pathlib.Path(arg[0]) if arg else H.parent/'c5-cines.html'
page=rd(H/'page.html')
if seul: page=page.replace('Chapitre V · Les cinématiques',"Chapitre V · L'éveil du géant")
out.write_text(page.replace('/*FONTS*/',rd(R/'build/fonts.css')).replace('/*JS*/',js,1).replace('/*SON*/{}',son,1),encoding='utf-8');print(out,out.stat().st_size)
