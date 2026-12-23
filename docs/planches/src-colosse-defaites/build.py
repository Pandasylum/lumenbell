#!/usr/bin/env python3
"""Défaites du Colosse (C1, fins des phases I et II), avant / après : la vraie page du C1 (site/ch1/index.html) avec la nouvelle scène glissée dedans. Lit le dépôt, n'écrit que la sortie.
Usage : python3 build.py <dépôt> <page.html> [planche]"""
import sys,pathlib,re
H=pathlib.Path(__file__).resolve().parent;R=pathlib.Path(sys.argv[1]);rd=lambda f:(H/f).read_text(encoding='utf-8')
s=(R/'site/ch1/index.html').read_text(encoding='utf-8')
def sub(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
sub('  return{draw,prepare,morceau,',rd('corps.js')+'  return{vif,os,draw,prepare,morceau,')
sub('const [E,W]=ik(S,H,-1),a1=Math.atan2(E[1]-S[1]','const [E,W]=ik(S,H,m&&m.cote!=null?m.cote:-1),a1=Math.atan2(E[1]-S[1]')
sub('return {render,bake}})();','return {render,bake}})();\n'+''.join(map(rd,('piste.js','outils.js','pont.js','fonderie.js'))))
sub('  return{draw};\n})();\nfunction drawHole','  return{draw,BG,BD,ptG,morceau};\n})();\nfunction drawHole')
sub('return{braise,lambeau,','return{lame,braise,lambeau,')
sub('LB.loop.add(frame);\n})();\n</script>','window.__ev=x=>eval(x);\nLB.loop.add(frame);\n})();\n</script>')
sub("A.X=land&&sw>aw+4?Math.min(T.max,Math.ceil((sw-aw)/2*W/aw)+2):0}","A.X=120}")
sub("ar=on?new DOMRect(s.left+(s.width-aw)/2,s.top,aw,s.height):null;E=A.E=on?Math.min(X,(s.width-aw)/2*W/aw):0}","ar=null;E=A.E=120}")
pre="<script>window.__raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=()=>0;for(const t of ['resize','orientationchange'])window.addEventListener(t,e=>e.stopImmediatePropagation(),true);for(const t of ['keydown','keyup'])window.addEventListener(t,e=>{e.stopImmediatePropagation();if(window.__key)window.__key(e)},true);</script>"
i=s.index('<head>')+6;s=s[:i]+pre+s[i:]
if len(sys.argv)>3:
    i=s.rindex('</body>');s=s[:i]+rd('planche.html')+s[i:]
    s=re.sub(r'<link[^>]*href="\.\./fonts\.css"[^>]*>',lambda m:'<style>'+(R/'site/fonts.css').read_text(encoding='utf-8')+'</style>',s);s=re.sub(r'<script[^>]*src="\.\./sons\.js"[^>]*></script>','',s)
    s=re.sub(r'<title>.*?</title>','<title>LumenBell · Les défaites du Colosse, avant / après</title>',s,count=1)
pathlib.Path(sys.argv[2]).write_text(s,encoding='utf-8');print(len(s))
