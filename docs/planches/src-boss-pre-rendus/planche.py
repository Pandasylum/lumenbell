import base64,io,sys
from PIL import Image
B='/tmp/bench/'
def img(path,box=None,w=None):
    im=Image.open(path).convert('RGB')
    if box: im=im.crop(box)
    if w: im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    b=io.BytesIO();im.save(b,'JPEG',quality=88);return 'data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
pairs=[]
for k in [40,150,260]:
    box=(420,20,938,500)
    pairs.append((f'Combat, image {k}',img(B+f'f-ch2-{k}-v.png',box),img(B+f'f-ch2-{k}-s.png',box)))
for n,lab in [('p2','Ancre en main, harpon levé'),('p3','Harpon lancé, ancre en main')]:
    box=(0,0,938,528) if n=='p3' else (380,0,938,480)
    pairs.append((lab,img(B+f'av-{n}.png',box),img(B+f'pr-{n}s.png',box)))
C3=[]
for f in [59,119,179]:
    box=(300,60,985,554)
    C3.append((f'Combat, image {f}',img(B+f'c3shots/pr-o{f}.png',box),img(B+f'c3shots/pr-n{f}.png',box)))
rows3=''.join(f'<section><h3>{t}</h3><div class="pair"><figure><img src="{a}"><figcaption>Avant</figcaption></figure><figure><img src="{b}"><figcaption>Après</figcaption></figure></div></section>' for t,a,b in C3)
rows=''.join(f'<section><h3>{t}</h3><div class="pair"><figure><img src="{a}"><figcaption>Avant</figcaption></figure><figure><img src="{b}"><figcaption>Après</figcaption></figure></div></section>' for t,a,b in pairs)
html=f'''<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>Boss pré-rendus : Ancien C2 P2, chef C3 P2</title>
<style>body{{background:#101418;color:#e6e0d2;font:15px/1.5 system-ui,sans-serif;margin:0;padding:24px;max-width:1400px}}h1{{font-size:22px;margin:0 0 4px}}h2{{font-size:18px;margin:28px 0 8px;color:#f0c890}}h3{{font-size:14px;margin:18px 0 6px;color:#b9c4c8;font-weight:600}}
.pair{{display:grid;grid-template-columns:1fr 1fr;gap:10px}}figure{{margin:0}}img{{width:100%;display:block;border-radius:4px}}figcaption{{font-size:13px;color:#9aa;margin-top:3px}}
table{{border-collapse:collapse;margin:8px 0}}td,th{{padding:4px 12px;border-bottom:1px solid #2a3238;text-align:left}}th{{color:#9aa;font-weight:500}}.n{{text-align:right;font-variant-numeric:tabular-nums}}.g{{color:#9fe0a0}}p{{max-width:900px}}.q{{background:#1a2228;border-left:3px solid #f0c890;padding:8px 12px;max-width:880px}}</style></head><body>
<h1>Boss pré-rendus : l'Ancien (C2 P2) et le chef (C3 P2)</h1><p style="color:#9aa">v2, 20 déc. : partie 1 validée par Kevin ; partie 2 à valider.</p>
<p>But : que ces deux combats ne rament plus sur téléphone, sans changer leur dessin.</p>
<h2>1. L'Ancien de Rouille : validé</h2>
<p>Chaque pièce (jambes, étages, tête, bras, ancre, harpon) est peinte une seule fois au début de la phase, avec ses ombres sur les pièces du dessous. À chaque image, on ne fait plus que la poser et la tourner. Le liseré de lumière et la rouille restent calculés sur la silhouette entière, mais seulement dans la zone de l'Ancien, plus sur tout l'écran.</p>
<p>Le rendu reste le même : écart moyen de 0,4 sur 255 par point, invisible à l'œil. Avant à gauche, après à droite, même image du jeu.</p>
{rows}
<h3>Mesure (banc rejouant la même partie, PC sans carte graphique)</h3>
<table><tr><th></th><th class="n">Avant</th><th class="n">Après</th></tr>
<tr><td>Scène entière C2 P2, ms par image</td><td class="n">55</td><td class="n g">39</td></tr>
<tr><td>Ancien seul, ms par image</td><td class="n">51</td><td class="n g">34</td></tr>
<tr><td>Ancien seul, ancre en main</td><td class="n">76</td><td class="n g">34</td></tr></table>
<p>Coût en plus : environ 0,2 s au premier dessin de la phase (les pièces se peignent une fois), quelques Mo de mémoire libérés hors de la phase.</p>
<h2>2. Le chef et sa masse (C3 P2) : fait en prototype</h2>
<p>Chaque égaré garde son dessin. Ses parties fixes (jambes, tunique et épaulières, crâne, arcade, mains, chaque racine du dos) sont peintes une fois puis posées ; les racines et les mains suivent leur mouvement en tournant sur leur base. Les bras, les mèches, la mâchoire, les yeux et les veines restent dessinés à chaque image. En rage, les racines repassent en dessin direct.</p>
<p>Décor : le ciel, les bois, la tour avec ses arbres et le sol sont peints une fois à la finesse exacte de l'écran et posés tels quels, au lieu d'être réduits à chaque image. Pendant une secousse, l'ancien calque reprend la main.</p>
<p>Écart moyen : 0,2 à 0,6 sur 255, invisible à l'œil. Avant à gauche, après à droite, même image du jeu.</p>
{rows3}
<table><tr><th></th><th class="n">Avant</th><th class="n">Après</th></tr>
<tr><td>Scène entière C3 P2, ms par image</td><td class="n">51</td><td class="n g">38</td></tr></table>
<p>Ce qui reste : les bras et têtes vivants des neuf égarés, les brumes et feuillages qui bougent, le chef (3 ms). Aller plus loin demanderait de toucher au dessin.</p>
</body></html>'''
open(sys.argv[1],'w').write(html)
