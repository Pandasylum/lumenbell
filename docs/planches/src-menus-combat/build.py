# Planche « Menus et combat » : les vrais chapitres reconstruits avec la proposition (patch.py), page avant et page après dans le même fichier.
import pathlib,base64,gzip,sys,json
H=pathlib.Path(__file__).resolve().parent;site=pathlib.Path(sys.argv[1]);out=pathlib.Path(sys.argv[2])
P={str(n):base64.b64encode(gzip.compress((site/f'ch{n}/index.html').read_bytes(),9)).decode() for n in(1,2,3)}
p=(H/'planche.html').read_text(encoding='utf-8')
p=p.replace('/*MESURES*/',(H/'mesures.html').read_text(encoding='utf-8')).replace('/*PAGES*/','const PAGES='+json.dumps(P)+';\nconst PRE='+json.dumps((H/'pre.js').read_text(encoding='utf-8')).replace('</','<\\/')+';')
out.write_text(p,encoding='utf-8');print(len(p)//1024,'Ko')
