#!/usr/bin/env python3
"""C7 : les pièces de Vharos et de l'Umbryn que le Chapitre VI et le Chapitre VII partagent (shared/js/33-chair.js) : dans le dessin assemblé d'une planche, chaque bloc recopié devient un appel à la pièce commune.
Appelé par c7_kit.py, c7_montee.py et c7_films.py, avant l'arbre. Un bloc qui a changé d'un seul côté arrête l'outil : la planche (docs/planches/src-c6-persos) et shared/ doivent dire la même chose."""
import re,pathlib
S=(pathlib.Path(__file__).resolve().parents[1]/'shared/js/33-chair.js').read_text(encoding='utf-8')
PIECES={n:(dep,bloc,noms) for n,dep,bloc,noms in re.findall(r"\n(\w+)\(\{([^}]*)\}\)\{\n//@\1\n(.*?)\n//@\nreturn\{([^}]*)\}\}",S,re.S)}
assert len(PIECES)==4,list(PIECES)
def commun(js,*noms):  # noms : les pièces attendues dans ce dessin
    for n in noms:
        dep,bloc,rend=PIECES[n];assert bloc in js,n
        js=js.replace(bloc,"const {%s}=LB.chair.%s({%s});"%(rend,n,dep))
    return js
