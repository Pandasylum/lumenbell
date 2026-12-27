#!/usr/bin/env python3
"""Planche du passage du Colosse à l'Ancien (C7). Usage, depuis la racine : python3 tools/c7_montee.py ; python3 build/build_chapter.py ch7-the-first-bell ; python3 docs/planches/src-c7-passage/build.py
La page est le chapitre lui-même, avec ses deux premières salles dedans et le seul passage (passage.js) joué en boucle : ce qu'on juge ici est ce que le jeu dessinera."""
import pathlib
R=pathlib.Path(__file__).resolve().parents[3];O=R/'build/out/chapters/ch7-the-first-bell';lire=lambda p:p.read_text(encoding='utf-8')
def un(s,a,b):
    assert s.count(a)==1,(a,s.count(a));return s.replace(a,b)
s=un(lire(O/'index.html'),'const LB={};','const LB={};window.__dedans=c=>eval(c);')
# les deux images voyagent dans la page : le chargeur du jeu les y trouve
s=un(s,"s.src='images/'+n+'.js';","s.src=URL.createObjectURL(new Blob([document.getElementById('salle'+n).textContent],{type:'text/javascript'}));")
bas=''.join('<script type="text/plain" id="salle%d">%s</script>'%(n,lire(O/('images/%d.js'%n))) for n in (1,2))+lire(pathlib.Path(__file__).with_name('page.html'))
i=s.rindex('</body>');s=s[:i]+bas+s[i:]
d=R/'docs/planches/c7-passage.html';d.write_text(s,encoding='utf-8');print(d,len(s))
