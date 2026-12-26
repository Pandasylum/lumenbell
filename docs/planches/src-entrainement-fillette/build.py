#!/usr/bin/env python3
"""La petite fille sur le rempart de la cour (planche) : le vrai hub (site/index.html) avec elle glissée dans la cour. Rien n'entre dans le jeu avant validation.
Usage : python3 build.py [sortie.html]   (sans sortie : hub.html seul, pour les vérifications)"""
import sys,pathlib,base64,gzip,re
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2]
rd=lambda p:p.read_text(encoding='utf-8')
s=rd(R/'site/index.html')
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
rep('const COUR=(()=>',rd(H/'fillette.js')+'\nconst COUR=window.COUR_=(()=>')
rep('const COMBO=(()=>','const COMBO=window.COMBO=(()=>')
rep('const VEILLE=(()=>','const VEILLE=window.VEILLE_=(()=>')
rep('const RIEUSE=(()=>','const RIEUSE=window.RIEUSE_=(()=>')
rep('const ENTRAINE=(()=>','const ENTRAINE=window.ENTRAINE_=(()=>')
# au fond, sur le mur, derrière les feuilles ; le chaton passe dans son dos quand il est sur le mur, devant elle quand il est dans la cour
rep('CHATON.dessine(c,t,ch);c.save()','{const D=RIEUSE.devant(t);if(!D)RIEUSE.peint(c,t);CHATON.dessine(c,t,ch);if(D)RIEUSE.peint(c,t)}c.save()')
rep('return{dessine,TC,corbeau:','return{dessine,TC,etat:t=>etat(((t%TC.tour)+TC.tour)%TC.tour),corbeau:')
rep('VEILLE.peint(c,J,t,fixe);','VEILLE.peint(c,J,t,fixe);RIEUSE.suit(J,t,fixe);')
# de près : la planche seule grossit son coin
rep("c.setTransform(k,0,0,k,Math.round(ox*k),Math.round(oy*k));COUR.peint(c);","const Z=window.PRES||1,zc=RIEUSE.centre;el.classList.toggle('nu',Z>1);c.setTransform(k*Z,0,0,k*Z,Z>1?cv.width/2-zc[0]*k*Z:Math.round(ox*k),Z>1?cv.height/2-zc[1]*k*Z:Math.round(oy*k));COUR.peint(c);{const V=window.LOUPE;if(V){const g=V.getContext('2d'),q=V.width/104;g.setTransform(q,0,0,q,V.width/2-zc[0]*q,V.height/2-zc[1]*q);COUR.peint(g)}}")
rep('reste+=d;let f=0;','reste+=d*(window.ALLURE==null?1:window.ALLURE);let f=0;')
rep('</head>','<style>#hcour.nu>:not(canvas){display:none!important}</style></head>')
(H/'hub.html').write_text(s,encoding='utf-8')
if len(sys.argv)>1:
    s=re.sub(r'<script[^>]*src="[^"]*sons\.js"[^>]*></script>','',s)
    s=re.sub(r'<link[^>]*fonts\.css[^>]*>',lambda m:'<style>'+rd(R/'site/fonts.css')+'</style>',s)
    i=s.index('<head>')+6;s=s[:i]+'<script>'+rd(H/'pre.js')+'</script>'+s[i:]
    z=base64.b64encode(gzip.compress(s.encode(),9)).decode();p=rd(H/'planche.html');assert p.count('/*PAGE*/')==1
    pathlib.Path(sys.argv[1]).write_text(p.replace('/*PAGE*/','const PAGE="'+z+'";'),encoding='utf-8');print(len(z)//1024,'Ko')
