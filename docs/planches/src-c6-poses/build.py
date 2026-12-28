#!/usr/bin/env python3
"""Planche de poses du C6 (silhouettes). Usage : python3 build.py [sortie]"""
import sys,pathlib
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2];rd=lambda p:(R/p).read_text(encoding='utf-8')
SH=['00-lb.js','08-lang.js','09-mem.js','16-hero.js','19-tisse.js','20-watcher.js','22-da-kit.js','23-fx-kit.js','26-foudre.js','27-impact.js','27-contre.js','33-volume.js','33-oeil.js','33-laiton.js']
F=['docs/planches/src-c4-refonte/kit4.js']+['docs/planches/src-c6-persos/'+f for f in ('kit6.js','blessures.js','etoffes.js','vharos.js','nocthrys.js','monstre.js')]
js="const PL=(()=>{'use strict';\n"+''.join(rd('shared/js/'+f)+'\n' for f in SH)+"LB.lang.cur='fr';LB.motion={reduced:()=>false};LB.DA_T.max=60;LB.access=LB.access||{T:{},get:()=>false};\n"+'\n'.join(rd(f) for f in F)+'\n'+(H/'poses.js').read_text(encoding='utf-8')+"\n})();\n"
out=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else H.parent/'c6-poses.html'
out.write_text('<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Chapitre VI · les poses</title><style>'+rd('build/fonts.css')+'body{margin:0;background:#120d1e}canvas{display:block;width:100%;max-width:1600px;margin:auto}</style></head><body><canvas id="cv" width="3200" height="2260"></canvas><script>'+js+'document.fonts.load(\'600 26px "Alegreya SC"\').then(()=>{PL.init();const c=document.getElementById("cv").getContext("2d");c.scale(2,2);PL.draw(c);window.pret=1})</script></body></html>',encoding='utf-8')
