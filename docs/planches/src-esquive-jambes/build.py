# build.py racine sortie : planche « les jambes de l'esquive », avant (veilleur-avant.js) et après (shared/js/20-watcher.js), sur deux décors pris dans le jeu
import sys,pathlib,base64
R=pathlib.Path(sys.argv[1]);H=pathlib.Path(__file__).resolve().parent;lire=lambda p:p.read_text(encoding='utf-8')
parts=[l for l in lire(R/'shared/parts.txt').split('\n') if l and not l.startswith('#')]
lot=lambda nom,v:'<script>(function(){'+''.join(lire(v if '20-watcher' in p else R/'shared'/p) for p in parts).replace('</script','<\\/script')+'\nwindow.'+nom+'=LB})();</script>'
img=lambda n:'data:image/jpeg;base64,'+base64.b64encode((H/n).read_bytes()).decode()
s=lire(H/'page.html').replace('@LOTS@',lot('L0',H/'veilleur-avant.js')+lot('L1',R/'shared/js/20-watcher.js')).replace('@FOND1@',img('fond-c1.jpg')).replace('@FOND2@',img('fond-c2.jpg'))
o=pathlib.Path(sys.argv[2]);o.write_text(s,encoding='utf-8');print(o,len(s))
