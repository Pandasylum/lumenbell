# Planche « Tutoriel refait » : le vrai hub du jeu, avec le panneau d'avant et celui proposé. Usage : python3 build.py <dépôt> <sortie.html>, sur le hub d'avant (dépôt au commit eb877ec) ; images : site/src/img du dépôt d'aujourd'hui, à recopier
import subprocess,sys,pathlib,base64,gzip,json
H=pathlib.Path(__file__).resolve().parent;R=pathlib.Path(sys.argv[1]);rd=lambda f:(H/f).read_text(encoding='utf-8')
s=(R/'site/index.html').read_text(encoding='utf-8')
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);s=s.replace(a,b)
img={p.stem:'data:image/webp;base64,'+base64.b64encode(p.read_bytes()).decode() for p in sorted((R/'site/src/img').glob('*.webp'))}
v=(R/'shared/js/39-vortex.js').read_text(encoding='utf-8')
rep("/* onglet Tuto : bloc partagé LB.tuto" if s.count("/* onglet Tuto : bloc partagé LB.tuto")==1 else "function tuto(on){",(v if 'LB.vortex=' not in s else '')+"\nconst TUTO_IMG="+json.dumps(img)+";\n"+rd('tuto.js')+("/* onglet Tuto : bloc partagé LB.tuto" if s.count("/* onglet Tuto : bloc partagé LB.tuto")==1 else "function tuto(on){"))
f=(R/'site/fonts.css').read_text(encoding='utf-8')
import re
m=re.search(r'<link[^>]*fonts\.css[^>]*>',s);print('police',m and m.group(0));s=s.replace(m.group(0),'<style>'+f+'</style>') if m else s
s=s.replace('<script>','<script>'+rd('pre.js')+'</script><script>',1)
(H/'hub.html').write_text(s,encoding='utf-8')
z=base64.b64encode(gzip.compress(s.encode(),9)).decode();p=rd('planche.html').replace('/*TEXTES*/',subprocess.run(['node',str(H/'textes.js')],capture_output=True,text=True,check=True).stdout).replace('/*MESURES*/',rd('mesures.txt').strip());assert p.count('/*PAGE*/')==1
pathlib.Path(sys.argv[2]).write_text(p.replace('/*PAGE*/','const PAGE="'+z+'";'),encoding='utf-8');print(len(z)//1024,'Ko')
