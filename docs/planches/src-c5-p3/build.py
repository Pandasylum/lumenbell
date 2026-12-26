#!/usr/bin/env python3
"""Planche C5, phase III (côte à côte, puis Cendre-Argent) : sorts, ouvertures, rages, ultime, blessures. Usage : python3 build.py [sortie].
Lit shared/js, kit4.js (C4), les personnages, le décor et les outils des phases I et II, sans les recopier."""
import sys,pathlib
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2];P=H.parent/'src-c5-persos';E=H.parent/'src-c5-decors';U=H.parent/'src-c5-p1';D=H.parent/'src-c5-p2'
rd=lambda p:pathlib.Path(p).read_text(encoding='utf-8')
SH=['00-lb.js','08-lang.js','16-hero.js','19-tisse.js','20-watcher.js','22-da-kit.js','23-fx-kit.js','26-foudre.js','27-impact.js','27-contre.js','33-volume.js','39-vortex.js']
# les plans des phases I et II sont coupés avant leur liste : on garde leurs outils et leurs poses
js="const PL=(()=>{'use strict';\n"+'\n'.join(rd(R/'shared/js'/f) for f in SH)+"\nLB.lang.cur='fr';LB.motion={reduced:()=>false};LB.DA_T.max=80;LB.finDecor=1.8;LB.dpr=Math.max(LB.dpr,1.8);LB.access=Object.assign({T:{},get:()=>false,voile:()=>1,foudre:()=>1},LB.access||{});\n"+rd(R/'docs/planches/src-c4-refonte/kit4.js')+'\n'+'\n'.join(rd(p) for p in [P/'kit5.js',P/'desenchaine.js',P/'argente.js',P/'cendre-argent.js',E/'d5.js',E/'d3.js',U/'ag-vif.js',U/'dz-vif.js',U/'cendre.js',U/'rythme.js',U/'jeu.js',U/'contres.js',U/'esprit.js'])+'\n'+rd(U/'plans.js').split('const PLANS=')[0]+'\n'+rd(D/'geant.js')+'\n'+rd(D/'jeu2.js')+'\n'+rd(D/'plans2.js').split('const PLANS2=')[0]+'\n'+'\n'.join(rd(H/f) for f in ['lanterne3.js','jeu3.js','contres3.js','partie1.js','partie2.js','partie3.js','verriere3.js','plans3.js'])+"\n})();\n"
out=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else H.parent/'c5-p3-sorts.html'
page=rd(U/'page.html').replace("Phase I · L'Argenté","Phase III · Côte à côte, puis Cendre-Argent")
out.write_text(page.replace('/*FONTS*/',rd(R/'build/fonts.css')).replace('/*JS*/',js,1),encoding='utf-8');print(out,out.stat().st_size)
