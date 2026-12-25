#!/usr/bin/env python3
"""Contres de rage et d'ultime du Colosse sur le pont (chapitre I, phase I) : la vraie page du jeu avec les nouveaux contres glissés dedans.
Usage : python3 build.py <dossier> ; écrit ch6.html. La planche la réunit aux autres : src-contres-suite/build.py."""
import sys,re
from pathlib import Path
H=Path(__file__).resolve().parent;R=H.parents[2];rd=lambda f:(H/f).read_text(encoding='utf-8') if (H/f).exists() else ''
sys.path.insert(0,str(H.parent/'src-contres-rages'));from tete import tete
PRE="<script>window.__raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=()=>0;window.__t=1e4;performance.now=()=>window.__t;try{localStorage.setItem('lb-lang','fr')}catch(e){}for(const t of ['resize','orientationchange'])window.addEventListener(t,e=>e.stopImmediatePropagation(),true);for(const t of ['keydown','keyup','pointerdown','touchstart','mousedown'])window.addEventListener(t,e=>{if(!(e.target.closest&&e.target.closest('#pl')))e.stopImmediatePropagation()},true)</script>"
C={1:dict(n=1,tete="const PONT=(()=>{",avant=['../src-contres-rages/esprit.js','../src-contres-rages/elements.js','plaies.js','contres1.js'],outils=['fonderie1.js','outils1.js'],fin='LB.loop.add(frame);\n})();')}
def page(n):
    k=C[n];s=(R/f'site/ch{k["n"]}/index.html').read_text(encoding='utf-8');s=tete(s)
    for a,b in (eval(rd(f'accroches{n}.py')) if rd(f'accroches{n}.py') else []):
        assert s.count(a)==1,(n,s.count(a),a[:90]);s=s.replace(a,b)
    for a,b in ((k['tete'],''.join(rd(f)+'\n' for f in k['avant'])+k['tete']),(k['fin'],''.join(rd(f)+'\n' for f in k['outils'])+rd(f'page{n}.js')+'\n'+rd('barre.js')+'\n'+k['fin'])):
        assert s.count(a)==1,(n,s.count(a),a);s=s.replace(a,b)
    s=re.sub(r'<link[^>]*href="\.\./fonts\.css"[^>]*>',lambda m:'<style>'+(R/'site/fonts.css').read_text(encoding='utf-8')+'</style>',s);s=re.sub(r'<script[^>]*src="\.\./sons\.js"[^>]*></script>','',s)
    i=s.index('<head>')+6;return s[:i]+PRE+s[i:]
if __name__=='__main__':
    for n in ([int(sys.argv[2])] if len(sys.argv)>2 else C):
        (Path(sys.argv[1])/f'ch{5+n}.html').write_text(page(n),encoding='utf-8');print('ch',5+n)
