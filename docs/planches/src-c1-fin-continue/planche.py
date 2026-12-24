import base64
s=open('/tmp/w/apres.html').read()
import re as _r
s=_r.sub(r'<link[^>]*(fonts\.g)[^>]*>\n?','',s)
s='<!doctype html>\n<html lang="fr">\n<head><meta charset="utf-8">\n<style>'+open('/home/user/lumenbell/build/fonts.css').read()+'</style>\n'+s+('' if '</body>' in s else '\n</body></html>')
i=s.index('<meta charset')
s=s[:i]+"""<script>window.__raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=()=>0;try{localStorage.setItem('lb-lang','fr')}catch(e){}for(const t of ['resize','orientationchange'])window.addEventListener(t,e=>{},true);for(const t of ['keydown','keyup'])window.addEventListener(t,e=>e.stopImmediatePropagation(),true)</script>"""+s[i:]
import re
a,b=re.search(r'<title>.*?</title>',s).span()
s=s[:a]+"<title>LumenBell · La fin du Chapitre I, avant et après</title><meta name=\"claude:search\" content=\"Planche jouable de LumenBell : la fin du Chapitre I en une seule scène, comparée à la version actuelle, avec le son, une frise des plans et le choix de la carte de fin.\">"+s[b:]
ui=open('/tmp/w/ui.html').read()
au=''.join('<script type="text/plain" id="au-%s">%s</script>'%(k,base64.b64encode(open('/tmp/w/%s.mp3'%n,'rb').read()).decode()) for k,n in(('a','avant'),('b','apres')))
j=s.rindex('</body>');s=s[:j]+au+ui+s[j:]
import os;os.makedirs('/tmp/w/pub',exist_ok=True);open('/tmp/w/pub/index.html','w').write(s);print(len(s))
