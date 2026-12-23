#!/usr/bin/env python3
"""Intro et outro du C1, avant / après : la vraie page du C1 (site/ch1/index.html) avec les nouveaux plans glissés dans DA et OUTRO. Lit le dépôt, n'écrit que la sortie.
Demande les outils de la PR 532 (27-fins-kit.js, COLOSSE.vif). Usage : python3 build.py <dépôt> <page.html> [planche intro|outro]"""
import sys,pathlib,re,json
H=pathlib.Path(__file__).resolve().parent;R=pathlib.Path(sys.argv[1]);rd=lambda f:(H/f).read_text(encoding='utf-8') if (H/f).exists() else ''
s=(R/'site/ch1/index.html').read_text(encoding='utf-8')
def sub(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
sub('return{iMont,iVal,iVeil,iChaine,iFace,',rd('intro.js')+'window.__neuf0=NEUF;\nreturn{iMont,iVal,iVeil,iChaine,iFace,')
if (H/'outro.js').exists():
    sub("poly(c,[[-5.4,-99],[-4,-106],[-1.4,-112],[1.4,-112],[4,-106],[5.4,-99]],'#7a3a2c');","c.translate(0,-113);c.rotate(oFleches.a?oFleches.a(i):0);c.translate(0,113);poly(c,[[-5.4,-99],[-4,-106],[-1.4,-112],[1.4,-112],[4,-106],[5.4,-99]],'#7a3a2c');")
    # points d'accroche dans le dessin de l'outro : le pas du Veilleur (plan 5), la pose de la cloche et ce qui l'entoure (plan 6)
    sub("const s=ez(p*1.02),z=1.1-.1*ez(p),SO=","const s=oAube.s?oAube.s():ez(p*1.02),z=1.1-.1*ez(p),SO=")
    sub("const yb=lp(250,372,ez(lt/5)),a=Math.sin(t*.8)*.11;","const yb=oSuite.pose?oSuite.pose[0]:lp(250,372,ez(lt/5)),a=oSuite.pose?oSuite.pose[1]:Math.sin(t*.8)*.11;")
    sub("vign(c,.5);LB.nextCard(c,lt,{n:2,name:'Silent Bells'","if(oSuite.apres)oSuite.apres();vign(c,.5);LB.nextCard(c,lt,{n:2,name:'Silent Bells'")
    s,n=re.subn(r"(  return LB\.cine\.create\(\{key:'outro')",lambda m:rd('outro.js')+'window.__neuf1=NEUF2;window.__pretOutro=()=>statue();\n'+m[1],s);assert n==1
s=s.replace('return LB.cine.create(','return (o=>{(window.__films=window.__films||[]).push(o);return LB.cine.create(o)})(')
sub('LB.loop.add(frame);\n})();\n</script>','window.__ev=x=>eval(x);\nLB.loop.add(frame);\n})();\n</script>')
pre="<script>window.__raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=()=>0;for(const t of ['resize','orientationchange'])window.addEventListener(t,e=>e.stopImmediatePropagation(),true);for(const t of ['keydown','keyup'])window.addEventListener(t,e=>{e.stopImmediatePropagation();if(window.__key)window.__key(e)},true);</script>"
i=s.index('<head>')+6;s=s[:i]+pre+s[i:]
if len(sys.argv)>3:
    f=sys.argv[3];J=json.loads(rd(f+'.json'));i=s.rindex('</body>');s=s[:i]+rd('planche.html').replace('%FILM%',f).replace('%NOMS%',json.dumps(J['noms'],ensure_ascii=False)).replace('%GESTES%',json.dumps(J['gestes'],ensure_ascii=False))+s[i:]
    s=re.sub(r'<link[^>]*href="\.\./fonts\.css"[^>]*>',lambda m:'<style>'+(R/'site/fonts.css').read_text(encoding='utf-8')+'</style>',s);s=re.sub(r'<script[^>]*src="\.\./sons\.js"[^>]*></script>','',s)
    s=re.sub(r'<title>.*?</title>',"<title>LumenBell · L'%s du Chapitre I, avant / après</title>"%f,s,count=1)
pathlib.Path(sys.argv[2]).write_text(s,encoding='utf-8');print(len(s))
