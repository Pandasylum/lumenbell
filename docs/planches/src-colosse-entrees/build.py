#!/usr/bin/env python3
"""Entrées du Colosse (C1, phases I à III), avant / après : la vraie page du C1 (site/ch1/index.html) avec les nouvelles scènes glissées dedans. Lit le dépôt, n'écrit que la sortie.
Demande les outils de la PR 532 (27-fins-kit.js, COLOSSE.vif). Usage : python3 build.py <dépôt> <page.html> [planche]"""
import sys,pathlib,re
sys.path.insert(0,str(pathlib.Path(__file__).resolve().parent));sys.dont_write_bytecode=True;import corps
H=pathlib.Path(__file__).resolve().parent;R=pathlib.Path(sys.argv[1]);rd=lambda f:(H/f).read_text(encoding='utf-8') if (H/f).exists() else ''
s=(R/'site/ch1/index.html').read_text(encoding='utf-8')
def sub(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
sub('LB.loop.add(frame);\n})();\n</script>',''.join(map(rd,('pont.js','fonderie.js','clocher.js')))+'window.__ev=x=>eval(x);\nLB.loop.add(frame);\n})();\n</script>')
sub("A.X=land&&sw>aw+4?Math.min(T.max,Math.ceil((sw-aw)/2*W/aw)+2):0}","A.X=120}")
sub("ar=on?new DOMRect(s.left+(s.width-aw)/2,s.top,aw,s.height):null;E=A.E=on?Math.min(X,(s.width-aw)/2*W/aw):0}","ar=null;E=A.E=120}")
sub("return{\n render(c,t,court){c.setTransform(dpr,0,0,dpr,0,0);if(t>=(court","return{gerbeL,gouttes,rides,\n render(c,t,court){c.setTransform(dpr,0,0,dpr,0,0);if(t>=(court")
s=corps.corps(sub)(s);s=corps.ordre(s)
pre="<script>window.__raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=()=>0;for(const t of ['resize','orientationchange'])window.addEventListener(t,e=>e.stopImmediatePropagation(),true);for(const t of ['keydown','keyup'])window.addEventListener(t,e=>{e.stopImmediatePropagation();if(window.__key)window.__key(e)},true);</script>"
i=s.index('<head>')+6;s=s[:i]+pre+s[i:]
if len(sys.argv)>3:
    i=s.rindex('</body>');s=s[:i]+rd('planche.html')+s[i:]
    s=re.sub(r'<link[^>]*href="\.\./fonts\.css"[^>]*>',lambda m:'<style>'+(R/'site/fonts.css').read_text(encoding='utf-8')+'</style>',s);s=re.sub(r'<script[^>]*src="\.\./sons\.js"[^>]*></script>','',s)
    s=re.sub(r'<title>.*?</title>','<title>LumenBell · Les entrées du Colosse, avant / après</title>',s,count=1)
pathlib.Path(sys.argv[2]).write_text(s,encoding='utf-8');print(len(s))
