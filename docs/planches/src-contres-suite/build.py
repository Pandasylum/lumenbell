#!/usr/bin/env python3
"""Contres finaux, avant / après : une vraie page du jeu par chapitre (site/chN) avec le nouveau contre glissé dedans, réunies dans une seule planche.
Lit le dépôt, n'écrit que la sortie. Usage : python3 build.py <sortie.html> [dossier des pages seules]"""
import sys,re,base64,gzip
from pathlib import Path
H=Path(__file__).resolve().parent;R=H.parents[2];rd=lambda f:(H/f).read_text(encoding='utf-8') if (H/f).exists() else ''
PRE="<script>window.__raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=()=>0;try{localStorage.setItem('lb-lang','fr')}catch(e){}for(const t of ['resize','orientationchange'])window.addEventListener(t,e=>e.stopImmediatePropagation(),true);for(const t of ['keydown','keyup','pointerdown','touchstart','mousedown'])window.addEventListener(t,e=>{if(window.CFI&&e.type==='keydown')CFI.touche(e);if(!(e.target.closest&&e.target.closest('#pl')))e.stopImmediatePropagation()},true)</script>"
def page(n,subs,fin,ancre,s=None):
    s=s or (R/f'site/ch{n}/index.html').read_text(encoding='utf-8')
    for a,b in subs:
        assert s.count(a)==1,(n,s.count(a),a[:90]);s=s.replace(a,b)
    assert s.count(ancre)==1,(n,s.count(ancre));s=s.replace(ancre,fin+'\n'+rd('barre.js')+'\n'+ancre)
    s=re.sub(r'<link[^>]*href="\.\./fonts\.css"[^>]*>',lambda m:'<style>'+(R/'site/fonts.css').read_text(encoding='utf-8')+'</style>',s);s=re.sub(r'<script[^>]*src="\.\./sons\.js"[^>]*></script>','',s)
    i=s.index('<head>')+6;return s[:i]+PRE+s[i:]
P={}
sys.path.insert(0,str(H.parent/'src-contres-rages'));from tete import tete
A1="const CN3={";F1='LB.loop.add(frame);\n})();'
def bout(n,A,F):
    s=(R/f'site/ch{n}/index.html').read_text(encoding='utf-8');s=tete(s);a=rd(f'accroches{n}.py')
    return page(n,[(A,rd('../src-contres-rages/esprit.js')+rd('../src-contres-rages/elements.js')+rd('../src-contres-debuts/plaies.js')+rd(f'contres{n}.js')+rd(f'degats{n}.js')+rd('rages1.js')+A)]+(eval(a) if a else []),rd(f'page{n}.js'),F,s)
P[1]=bout(1,A1,F1)
# le Colosse sur le pont : sources à part (src-contres-debuts), son horloge est simulée
import importlib.util as U;q=U.spec_from_file_location('debuts',H.parent/'src-contres-debuts/build.py');D=U.module_from_spec(q);q.loader.exec_module(D);P[6]=D.page(1)
# l'esprit de lumière aux autres chapitres : sources à part (src-contres-rages)
q=U.spec_from_file_location('rages',H.parent/'src-contres-rages/build.py');E=U.module_from_spec(q);q.loader.exec_module(E);P[2]=E.page(2);P[7]=E.page(7);P[8]=E.page(8);P[9]=E.page(9)
if len(sys.argv)>2:
    d=Path(sys.argv[2]);d.mkdir(exist_ok=True,parents=True)
    for n in P:(d/f'ch{n}.html').write_text(P[n],encoding='utf-8')
o=rd('planche.html')
if o:
    for n in P:o=o.replace(f'@@{n}@@',base64.b64encode(gzip.compress(P[n].encode(),9,mtime=0)).decode())
    Path(sys.argv[1]).write_text(o,encoding='utf-8');print(sys.argv[1],len(o))
    if len(sys.argv)>2:  # la page en ligne : index.html et une page par chapitre, chargée à la demande
        s=rd('planche.html')
        for n in P:s=s.replace(f'"@@{n}@@"','""')
        (d/'index.html').write_text(s,encoding='utf-8')
