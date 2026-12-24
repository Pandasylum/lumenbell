# Planche « Choisir sa phase » : les vrais chapitres (site/), la proposition (apres.js) posée dessus. python3 build.py site sortie.html
import pathlib,base64,gzip,sys,json
H=pathlib.Path(__file__).resolve().parent;site=pathlib.Path(sys.argv[1]);out=pathlib.Path(sys.argv[2])
P={str(n):base64.b64encode(gzip.compress((site/f'ch{n}/index.html').read_bytes(),9,mtime=0)).decode() for n in(1,2,3,4)}
js=lambda f:json.dumps((H/f).read_text(encoding='utf-8')).replace('</','<\\/')
p=(H/'planche.html').read_text(encoding='utf-8').replace('/*PAGES*/','const PAGES='+json.dumps(P)+';\nconst PRE='+js('pre.js')+',APRES='+js('apres.js')+';')
out.write_text(p,encoding='utf-8');print(len(p)//1024,'Ko')
