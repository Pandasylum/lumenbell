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
# le jeu d'avant le codage du C3 (PR 611), sinon il n'y a plus d'« avant »
import subprocess
AV3=subprocess.run(['git','-C',str(R),'show','8193c8b:site/ch3/index.html'],capture_output=True,check=True).stdout.decode('utf-8')
AVANT="const GF1=LB.foudre.make("
P[3]=page(3,[(AVANT,rd('outils.js')+rd('contres3.js')+rd('degats3.js')+"\n"+AVANT)]+(eval(rd('accroches3.py')) if rd('accroches3.py') else []),rd('page3.js'),'applyLang();LB.loop.add(loop);',AV3)
P[4]=page(4,[("const FD2=LB.foudre.make('255,232,170');",rd('outils.js')+rd('contres4.js')+rd('fissures4.js')+"const FD2=LB.foudre.make('255,232,170');")]+eval(rd('accroches4.py')),rd('page4.js'),'LB.menu.show(false);applyLang();')
# le requin : les fichiers du fil « Rendre le C4 plus spectaculaire », repris tels quels, puis nos contres par-dessus
def requin():
    # Dossier du fil « spectacle du C4 » (branche claude/project-thread-j7kuae) : le poser à côté avant de bâtir la page du requin.
    N=H.parent/'src-c4-spectacle';s=(R/'site/ch4/index.html').read_text(encoding='utf-8')
    E={'H':N,'lire':lambda n:(N/n).read_text(encoding='utf-8')}
    def rep(x,y,n=1):
        nonlocal s
        assert s.count(x)==n,(s.count(x),x[:90]);s=s.replace(x,y)
    E['rep']=rep;exec(E['lire']('accroches.py'),E)
    i=s.index("const P3=(()=>{\n");s=s[:i]+E['lire']('outils.js')+'\n'+s[i:];return s
A5="const FD2=LB.foudre.make('255,232,170');"
P[5]=page(5,[(A5,rd('outils.js')+rd('contres4.js')+A5)]+eval(rd('accroches5.py')),rd('page5.js'),'LB.menu.show(false);applyLang();',requin())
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
