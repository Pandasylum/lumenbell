#!/usr/bin/env python3
"""C1, défauts visibles, avant / après : la vraie page du chapitre (site/ch1) avec les corrections glissées dedans, qui ne jouent que si AV.on.
Lit le dépôt, n'écrit que la sortie. Usage : python3 build.py <sortie.html> [dossier de la page en ligne [essai]]"""
import sys,re,base64,gzip
from pathlib import Path
H=Path(__file__).resolve().parent;R=H.parents[2];rd=lambda f:(H/f).read_text(encoding='utf-8')
PRE="<script>/* horloge de la planche */window.__p0=performance.now.bind(performance);window.__t=1e6;performance.now=()=>window.__t;window.__raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=()=>0;try{localStorage.setItem('lb-lang','fr')}catch(e){}for(const t of ['resize','orientationchange'])window.addEventListener(t,e=>e.stopImmediatePropagation(),true);for(const t of ['keydown','keyup','pointerdown','touchstart','mousedown'])window.addEventListener(t,e=>e.stopImmediatePropagation(),true)</script>"
F='LB.loop.add(frame);\n})();'
SCENES=['outils.js','casse.js','saut.js','fissures.js','lave.js','premier.js','tour.js','intro.js','page1.js','barre.js']
s=(R/'site/ch1/index.html').read_text(encoding='utf-8')
A='const MARQUES_T={';assert s.count(A)==1
s=s.replace(A,"const AV={on:false,net(){}};\n"+A)
for a,b in eval(rd('accroches.py')):
    assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
assert s.count(F)==1;s=s.replace(F,'\n'.join(rd(f) for f in SCENES if (H/f).exists())+'\n'+F)
s=re.sub(r'<link[^>]*href="\.\./fonts\.css"[^>]*>',lambda m:'<style>'+(R/'site/fonts.css').read_text(encoding='utf-8')+'</style>',s);s=re.sub(r'<script[^>]*src="\.\./sons\.js"[^>]*></script>','',s)
i=s.index('<head>')+6;s=s[:i]+PRE+s[i:];nu=s.replace('window.__ev=x=>eval(x);','')
if len(sys.argv)>2:
    d=Path(sys.argv[2]);d.mkdir(exist_ok=True,parents=True);(d/'ch1.html').write_text(s if len(sys.argv)>3 else nu,encoding='utf-8')
    (d/'index.html').write_text(rd('planche.html').replace('"@@1@@"','""'),encoding='utf-8') if (H/'planche.html').exists() else 0
if (H/'planche.html').exists():
    o=rd('planche.html').replace('@@1@@',base64.b64encode(gzip.compress(nu.encode(),9,mtime=0)).decode());Path(sys.argv[1]).write_text(o,encoding='utf-8');print(sys.argv[1],len(o))
