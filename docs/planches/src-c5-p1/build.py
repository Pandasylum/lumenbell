#!/usr/bin/env python3
"""Planche C5, phase I (L'Argenté) : sorts, ouvertures, rages, ultime, blessures. Usage : python3 build.py [sortie].
Lit shared/js, kit4.js (C4), les personnages (src-c5-persos) et le décor (src-c5-decors), sans les recopier."""
import sys,pathlib
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2];P=H.parent/'src-c5-persos';E=H.parent/'src-c5-decors'
rd=lambda p:pathlib.Path(p).read_text(encoding='utf-8')
SH=['00-lb.js','08-lang.js','16-hero.js','20-watcher.js','22-da-kit.js','23-fx-kit.js','26-foudre.js','27-impact.js','27-contre.js','33-volume.js','39-vortex.js']
L=[R/'shared/js'/f for f in SH]
js="const PL=(()=>{'use strict';\n"+'\n'.join(map(rd,L))+"\nLB.lang.cur='fr';LB.motion={reduced:()=>false};LB.DA_T.max=80;LB.finDecor=1.8;LB.dpr=Math.max(LB.dpr,1.8);LB.access=Object.assign({T:{},get:()=>false,voile:()=>1,foudre:()=>1},LB.access||{});\n"+rd(R/'docs/planches/src-c4-refonte/kit4.js')+'\n'+'\n'.join(rd(p) for p in [P/'kit5.js',P/'desenchaine.js',P/'argente.js',E/'d5.js',E/'d1.js',H/'ag-vif.js',H/'dz-vif.js',H/'cendre.js',H/'rythme.js',H/'jeu.js',H/'contres.js',H/'esprit.js',H/'contres-avant.js',H/'plans.js'] if p.exists())+"\n})();\n"
out=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else H.parent/'c5-p1-sorts.html'
out.write_text(rd(H/'page.html').replace('/*FONTS*/',rd(R/'build/fonts.css')).replace('/*JS*/',js,1),encoding='utf-8');print(out,out.stat().st_size)
