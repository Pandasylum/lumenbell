#!/usr/bin/env python3
"""Planche C5, phase II (Le Désenchaîné) : sorts, ouvertures, rages, ultime, blessures. Usage : python3 build.py [sortie].
Lit shared/js, kit4.js (C4), les personnages, le décor et les outils de la phase I (src-c5-p1), sans les recopier."""
import sys,pathlib
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2];P=H.parent/'src-c5-persos';E=H.parent/'src-c5-decors';U=H.parent/'src-c5-p1'
rd=lambda p:pathlib.Path(p).read_text(encoding='utf-8')
SH=['00-lb.js','08-lang.js','16-hero.js','19-tisse.js','20-watcher.js','22-da-kit.js','23-fx-kit.js','26-foudre.js','27-impact.js','27-contre.js','33-volume.js','39-vortex.js']
# les plans de la phase I sont coupés avant leur liste : on garde leurs outils (sillon, vague, pavé, verre...)
outils=rd(U/'plans.js').split('const PLANS=')[0]
js="const PL=(()=>{'use strict';\n"+'\n'.join(rd(R/'shared/js'/f) for f in SH)+"\nLB.lang.cur='fr';LB.motion={reduced:()=>false};LB.DA_T.max=80;LB.finDecor=1.8;LB.dpr=Math.max(LB.dpr,1.8);LB.access=Object.assign({T:{},get:()=>false,voile:()=>1,foudre:()=>1},LB.access||{});\n"+rd(R/'docs/planches/src-c4-refonte/kit4.js')+'\n'+'\n'.join(rd(p) for p in [P/'kit5.js',P/'desenchaine.js',P/'argente.js',E/'d5.js',E/'d2.js',U/'ag-vif.js',U/'dz-vif.js',U/'cendre.js',U/'rythme.js',U/'jeu.js',U/'contres.js',U/'esprit.js'])+'\n'+outils+'\n'+'\n'.join(rd(H/f) for f in ['geant.js','jeu2.js','contres2.js','plans2.js'])+"\n})();\n"
out=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else H.parent/'c5-p2-sorts.html'
page=rd(U/'page.html').replace("Phase I · L'Argenté","Phase II · Le Désenchaîné")
out.write_text(page.replace('/*FONTS*/',rd(R/'build/fonts.css')).replace('/*JS*/',js,1),encoding='utf-8');print(out,out.stat().st_size)
