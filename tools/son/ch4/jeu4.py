"""Fichiers de jeu du C4 (mp3 mono 64 kbit/s, une seule boucle) vers tools/son/ch4/jeu/. Chemins /opt/es/work comme ch2/ch3."""
import sys, os
sys.path.insert(0, '/opt/es/work'); import eslib
from eslib import *
import mus4b, mus4c
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'jeu') + '/'
def all_(): r = mus4b.render_all(); r.update(mus4c.render_all()); return r   # P2 et P3 : mus4c remplace les niveaux de mus4b
eslib.RECORD = set(); all_(); need = sorted(eslib.RECORD, key=str); eslib.RECORD = None; prefetch(need)
for k, (x, n) in all_().items():
    write_mp3(x[:n] if n else x, OUT + 'musique-c4-' + k + '.mp3', 64); print(k, round((n or len(x)) / sr, 1))
