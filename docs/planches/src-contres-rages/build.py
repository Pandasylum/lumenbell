#!/usr/bin/env python3
"""Contres de rage du C2, du C3 et du C4 : les pages construites du jeu (site/chN), les nouveaux contres glissés dedans. Avant = le jeu tel quel.
Usage : python3 build.py <dossier des pages> [n ...]. Pages 2 (C2), 7 (C3), 8 et 9 (C4)."""
import sys,re
from pathlib import Path
H=Path(__file__).resolve().parent;R=H.parents[2];sys.path.insert(0,str(H));from tete import tete;rd=lambda f:(H/f).read_text(encoding='utf-8') if (H/f).exists() else ''
sys.path.insert(0,str(H))
PRE=re.search(r'^PRE="(.*)"$',(H.parent/'src-contres-finaux/build.py').read_text(encoding='utf-8'),re.M).group(1)
P={2:(2,"LB.loop.add(loop);"),7:(3,'applyLang();LB.loop.add(loop);'),8:(4,'LB.menu.show(false);applyLang();'),9:(4,'LB.menu.show(false);applyLang();')}
def page(p):
    n,fin=P[p];s=(R/f'site/ch{n}/index.html').read_text(encoding='utf-8')
    s=tete(s);a=rd(f'accroches{p}.py')
    for x,y in (eval(a) if a else []):
        assert s.count(x)==1,(p,s.count(x),x[:110]);s=s.replace(x,y)
    assert s.count(fin)==1,(p,s.count(fin))
    s=s.replace(fin,rd(f'page{p}.js')+'\n'+rd('barre.js')+'\n'+fin)
    i=s.index('LB.grands=(()=>{');j=s.index('return{TAU',i);j=s.index('\n',j)+1
    s=s[:j]+'window.CFK={on:false};\n'+rd('esprit.js')+rd('elements.js')+rd(f'contres{8 if p==9 else p}.js')+(rd(f'contres{8 if p==9 else p}r.js') if p in(2,7,8,9) else '')+(rd('muret7.js')+rd('voute7.js') if p==7 else '')+(rd('contres9r.js') if p==9 else '')+(rd('contres2v.js')+rd('contres2n.js')+rd('contres2m.js')+rd('contres2s.js') if p==2 else '')+rd(f'../src-contres-finaux/degats{n}.js')+s[j:]
    s=re.sub(r'<link[^>]*href="\.\./fonts\.css"[^>]*>',lambda m:'<style>'+(R/'site/fonts.css').read_text(encoding='utf-8')+'</style>',s);s=re.sub(r'<script[^>]*src="\.\./sons\.js"[^>]*></script>','',s)
    i=s.index('<head>')+6;return s[:i]+PRE+s[i:]
if __name__=='__main__':
    d=Path(sys.argv[1]);d.mkdir(exist_ok=True,parents=True)
    for p in map(int,sys.argv[2:] or P):(d/f'ch{p}.html').write_text(page(p),encoding='utf-8')
