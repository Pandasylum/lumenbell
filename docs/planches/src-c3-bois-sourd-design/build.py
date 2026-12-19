# Planche « Bois-Sourd, nouveau design » : page autonome. Décor et boss actuels = captures du jeu (bg.jpg, av_souche.jpg, av_cerf.jpg), dessin = design.js.
# Usage : python3 build.py [sortie]
import sys,base64,pathlib
H=pathlib.Path(__file__).resolve().parent
b=lambda n:'data:image/jpeg;base64,'+base64.b64encode((H/n).read_bytes()).decode()
html='''<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Planche · C3 · Bois-Sourd, nouveau design</title>
<style>html,body{margin:0;background:#070b09;color:#cdd;font:14px/1.4 system-ui,sans-serif}main{max-width:1280px;margin:0 auto;padding:8px}canvas{width:100%%;display:block;border-radius:6px;background:#000}
#bar{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}#bar button{font:inherit;padding:10px 14px;border:1px solid #556;border-radius:6px;background:#0b0d16;color:#cdd;cursor:pointer}#bar button.on{background:#e8ecf8;color:#111;border-color:#fff}
p{margin:6px 2px;opacity:.85}img.h{display:none}</style>
<main><canvas id="c"></canvas>
<div id="bar"><button data-v="souche" class="on">La souche</button><button data-v="trans">Transition</button><button data-v="cerf">Le cerf</button><button data-v="ab">Voir l'actuel</button></div>
<p>Proposition de design, hors du jeu. Même tête et même ramure pour les deux formes ; le cerf garde un morceau de la couronne sur le garrot ; la souche reste au sol comme une mue. La lanterne éteinte du Lié est dans le poitrail du cerf.</p>
<img class="h" id="i_bg" src="%s"><img class="h" id="i_av1" src="%s"><img class="h" id="i_av2" src="%s"></main>
<script>%s</script></html>'''%(b('bg.jpg'),b('av_souche.jpg'),b('av_cerf.jpg'),(H/'design.js').read_text(encoding='utf-8'))
o=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else H.parent/'c3-bois-sourd-design.html');o.write_text(html,encoding='utf-8');print(o,len(html))
