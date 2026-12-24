#!/usr/bin/env python3
"""Terrain d'entraînement (planche) : le vrai hub du jeu (site/index.html) avec la cour glissée dedans. Rien n'entre dans le jeu avant validation.
Usage : python3 build.py <dépôt> <sortie.html>   (hub.html, à côté des sources, sert aux vérifications)"""
import sys,pathlib,base64,gzip,json,re
H=pathlib.Path(__file__).resolve().parent;R=pathlib.Path(sys.argv[1]);rd=lambda f:(H/f).read_text(encoding='utf-8') if (H/f).exists() else ''
s=(R/'site/index.html').read_text(encoding='utf-8')
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);s=s.replace(a,b)
img={p.stem:'data:image/webp;base64,'+base64.b64encode(p.read_bytes()).decode() for p in sorted((R/'site/src/img').glob('*.webp'))}
rep("i.src='img/'+n+'.webp'","i.src=TUTO_IMG[n]")
rep("return{draw,cote}})();","return{draw,cote,amas,bancN}})();\nconst TUTO_IMG="+json.dumps(img)+";\n"+rd('chaton.js')+rd('decor.js')+rd('mannequin.js')+rd('flot.js')+rd('jeu.js')+rd('son.js')+rd('ecran.js'))
exec(rd('jeune.py'))
exec(rd('novice.py'))
if (H/'patch.py').exists():exec(rd('patch.py'))
s=re.sub(r'<link[^>]*fonts\.css[^>]*>',lambda m:'<style>'+(R/'site/fonts.css').read_text(encoding='utf-8')+'</style>',s);s=re.sub(r'<script[^>]*src="[^"]*sons\.js"[^>]*></script>','',s)
SONS=pathlib.Path('/mnt/project-files/son/entrainement');b64=lambda p:base64.b64encode(p.read_bytes()).decode()
son={p.stem:b64(p) for p in sorted(SONS.glob('cour-*.mp3'))}|{n:b64(R/'shared/sounds'/(n+'.mp3')) for n in('veilleur-blocage','veilleur-esquive','veilleur-touche','clochette','bouclier-brise','relache','bourdon-c2')}
i=s.index('LB_SND={"')+8;s=s[:i]+json.dumps(son)[1:-1]+','+s[i:]
i=s.index('<head>')+6;s=s[:i]+'<script>'+rd('pre.js')+'</script>'+s[i:]
(H/'hub.html').write_text(s,encoding='utf-8')
if (H/'planche.html').exists() and len(sys.argv)>2:
    z=base64.b64encode(gzip.compress(s.encode(),9)).decode();p=rd('planche.html');assert p.count('/*PAGE*/')==1
    pathlib.Path(sys.argv[2]).write_text(p.replace('/*PAGE*/','const PAGE="'+z+'",MUS="'+base64.b64encode(pathlib.Path('/mnt/project-files/son/theme-entrainement/musique-entrainement.mp3').read_bytes()).decode()+'";'),encoding='utf-8');print(len(z)//1024,'Ko')
