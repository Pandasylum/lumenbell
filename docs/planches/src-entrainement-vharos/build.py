#!/usr/bin/env python3
"""Vharos jeune dans la cour (planche) : le vrai hub (site/index.html) avec lui glissé dans la cour. Rien n'entre dans le jeu avant validation.
Usage : python3 build.py [sortie.html]   (sans sortie : hub.html seul, pour les vérifications)"""
import sys,pathlib,base64,gzip,json,re
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2];D=H.parent
rd=lambda p:p.read_text(encoding='utf-8')
s=rd(R/'site/index.html')
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);s=s.replace(a,b)
et=rd(D/'src-c6-persos/etoffes.js');assert et.count('return{bout,')==1;et=et.replace('return{bout,','return{panE,corde,cles,bout,')
C6=D/'src-c6-persos';vh=rd(C6/'vharos.js')
lib='\n'.join([rd(D/'src-c4-refonte/kit4.js'),rd(C6/'kit6.js'),rd(C6/'blessures.js'),et,vh,'window.VHv={doyen(...a){if(!VH.Q.t0)VH.init();VH.doyen(...a)}};',rd(H/'vharos-jeune.js'),rd(H/'veille.js')])
rep('const COUR=(()=>',lib+'\nconst COUR=window.COUR_=(()=>')
for n in('COUR_D','ENTRAINE'):rep('const '+n+'=(()=>','const '+n+'=window.'+n+'_=(()=>')
a='fixe?99:u+J.b-chocJ(J,u));';rep(a,a+'VEILLE.peint(c,J,t,fixe);')
# de près : la planche seule grossit son coin
a='c.setTransform(k,0,0,k,Math.round(ox*k),Math.round(oy*k));COUR.peint(c);';rep(a,"const Z=window.PRES?2.6:1;el.classList.toggle('nu',Z>1);c.setTransform(k*Z,0,0,k*Z,Z>1?cv.width/2-(VEILLE.VT.place==='porte'?200:815)*k*Z:Math.round(ox*k),Z>1?cv.height/2-352*k*Z:Math.round(oy*k));COUR.peint(c);")
rep('</head>','<style>#hcour.nu>:not(canvas){display:none!important}</style></head>')
(H/'hub.html').write_text(s,encoding='utf-8')
if len(sys.argv)>1:
    s=re.sub(r'<script[^>]*src="[^"]*sons\.js"[^>]*></script>','',s)
    s=re.sub(r'<link[^>]*fonts\.css[^>]*>',lambda m:'<style>'+rd(R/'site/fonts.css')+'</style>',s)
    i=s.index('<head>')+6;s=s[:i]+'<script>'+rd(H/'pre.js')+'</script>'+s[i:]
    z=base64.b64encode(gzip.compress(s.encode(),9)).decode();p=rd(H/'planche.html');assert p.count('/*PAGE*/')==1
    pathlib.Path(sys.argv[1]).write_text(p.replace('/*PAGE*/','const PAGE="'+z+'";'),encoding='utf-8');print(len(z)//1024,'Ko')
