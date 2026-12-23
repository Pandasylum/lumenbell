# Blessures v2, planche avant / après, C2 à C4 : la vraie page du chapitre, avec les nouvelles blessures glissées dedans.
# Usage : python3 build.py <dépôt> <nom> <page.html> [planche.html]. nom : voix, ancien, chef… Lit <nom>_patch.py et <nom>_planche.js ; ne modifie pas le dépôt.
import sys,pathlib,re
H=pathlib.Path(__file__).resolve().parent;R=pathlib.Path(sys.argv[1]);nom=sys.argv[2];rd=lambda f:(H/f).read_text(encoding='utf-8')
CH={'voix':'ch2','ancien':'ch2','fond':'ch2','chef':'ch3','egares':'ch3','sentinelle':'ch4','freres':'ch4'}[nom]
s=(R/f'site/{CH}/index.html').read_text(encoding='utf-8')
def sub(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
if CH=='ch4':sub('LB.loop.add(now=>','const ctxMain=cx;window.__ev=x=>eval(x);LB.loop.add(now=>')
else:sub('LB.loop.add(loop);','window.__ev=x=>eval(x);LB.loop.add(loop);')
TITRE='';exec(rd(nom+'_patch.py'))
pathlib.Path(sys.argv[3]).write_text(s,encoding='utf-8');print(len(s))
if len(sys.argv)>4:
    pre="<script>window.__raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=()=>0;for(const t of ['resize','orientationchange'])window.addEventListener(t,e=>e.stopImmediatePropagation(),true);</script>"
    i=s.index('<head>')+6;s=s[:i]+pre+s[i:];i=s.rindex('</body>');s=s[:i]+rd('planche.html').replace('/*SCENES*/',rd(nom+'_planche.js')).replace('TITRE',TITRE)+s[i:]
    s=re.sub(r'<title>.*?</title>','<title>LumenBell · '+TITRE+'</title>',s,count=1)
    pathlib.Path(sys.argv[4]).write_text(s,encoding='utf-8')
