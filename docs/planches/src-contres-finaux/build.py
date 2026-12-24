#!/usr/bin/env python3
"""Contres finaux, avant / après : une vraie page du jeu par chapitre (site/chN) avec le nouveau contre glissé dedans, réunies dans une seule planche.
Lit le dépôt, n'écrit que la sortie. Usage : python3 build.py <sortie.html> [dossier des pages seules]"""
import sys,re,base64,gzip
from pathlib import Path
H=Path(__file__).resolve().parent;R=H.parents[2];rd=lambda f:(H/f).read_text(encoding='utf-8') if (H/f).exists() else ''
PRE="<script>window.__raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=()=>0;try{localStorage.setItem('lb-lang','fr')}catch(e){}for(const t of ['resize','orientationchange'])window.addEventListener(t,e=>e.stopImmediatePropagation(),true);for(const t of ['keydown','keyup','pointerdown','touchstart','mousedown'])window.addEventListener(t,e=>{if(window.CFI&&e.type==='keydown')CFI.touche(e);if(!(e.target.closest&&e.target.closest('#pl')))e.stopImmediatePropagation()},true)</script>"
def page(n,subs,fin,ancre):
    s=(R/f'site/ch{n}/index.html').read_text(encoding='utf-8')
    for a,b in subs:
        assert s.count(a)==1,(n,s.count(a),a[:90]);s=s.replace(a,b)
    assert s.count(ancre)==1,(n,s.count(ancre));s=s.replace(ancre,fin+'\n'+rd('barre.js')+'\n'+ancre)
    s=re.sub(r'<link[^>]*href="\.\./fonts\.css"[^>]*>',lambda m:'<style>'+(R/'site/fonts.css').read_text(encoding='utf-8')+'</style>',s);s=re.sub(r'<script[^>]*src="\.\./sons\.js"[^>]*></script>','',s)
    i=s.index('<head>')+6;return s[:i]+PRE+s[i:]
P={}
AVANT="const GF1=LB.foudre.make("
P[3]=page(3,[(AVANT,rd('outils.js')+rd('contres3.js')+"\n"+AVANT)]+(eval(rd('accroches3.py')) if rd('accroches3.py') else []),rd('page3.js'),'applyLang();LB.loop.add(loop);')
P[4]=page(4,[("const FD2=LB.foudre.make('255,232,170');",rd('outils.js')+rd('contres4.js')+"const FD2=LB.foudre.make('255,232,170');")]+eval(rd('accroches4.py')),rd('page4.js'),'LB.menu.show(false);applyLang();')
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
