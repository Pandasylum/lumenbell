#!/usr/bin/env python3
"""La petite fille sur le rempart de la cour (planche) : le vrai hub (site/index.html) avec elle glissée dans la cour. Rien n'entre dans le jeu avant validation.
Usage : python3 build.py [sortie.html]   (sans sortie : hub.html seul, pour les vérifications ; « avant » : la cour du jeu telle quelle)
avant.jpg et apres.jpg : la cour entière au même instant, prises sur ces deux pages"""
import sys,pathlib,base64,gzip,re,subprocess
from couleurs import accorde
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2]
rd=lambda p:p.read_text(encoding='utf-8');im=lambda n:'data:image/jpeg;base64,'+base64.b64encode((H/(n+'.jpg')).read_bytes()).decode()
# le hub d'avant l'intégration : la fille et les teintes sont maintenant dans le jeu (site/src/js/09-cour-fillette.js)
s=subprocess.run(['git','show','3f816fd:site/index.html'],cwd=R,capture_output=True,text=True,check=True).stdout
AVANT='avant' in sys.argv   # la cour du jeu telle quelle, pour l'image de comparaison
if not AVANT:s=accorde(s)
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
if AVANT:
    for n,e in(('COUR','COUR_'),('COMBO','COMBO'),('ENTRAINE','ENTRAINE_')):rep('const '+n+'=(()=>','const '+n+'=window.'+e+'=(()=>')
    (H/'hub.html').write_text(s,encoding='utf-8');sys.exit()
rep('const COUR=(()=>',rd(H/'fillette.js')+'\nconst COUR=window.COUR_=(()=>')
rep('const COMBO=(()=>','const COMBO=window.COMBO=(()=>')
rep('const VEILLE=(()=>','const VEILLE=window.VEILLE_=(()=>')
rep('const RIEUSE=(()=>','const RIEUSE=window.RIEUSE_=(()=>')
rep('const ENTRAINE=(()=>','const ENTRAINE=window.ENTRAINE_=(()=>')
# au fond, sur le mur, derrière les feuilles ; le chaton passe dans son dos quand il est sur le mur, devant elle quand il est dans la cour
rep('CHATON.dessine(c,t,ch);c.save()','{const D=RIEUSE.devant(t);if(!D)RIEUSE.peint(c,t);CHATON.dessine(c,t,ch);if(D)RIEUSE.peint(c,t)}c.save()')
# le chaton : sa ronde s'arrête DU secondes sur le pan tombé, près d'elle, puis reprend. Sur le mur il suit la pierre (le pan tombé a une hauteur), il redescend devant le mur et passe sous ses pieds
rep("[12.900,568,311,'t'],[13.900,488,311,'g'],[15.200,488,311,'s']","[12.900,568,311,'t'],[13.080,553,311,'s'],[13.400,533,298,'t'],[13.400,510,298,'s'],[13.900,489,309.500,'g'],[15.200,489,309.500,'s']")
rep("[18,460,277,'s'],[18.350,492,311,'s'],[18.750,520,361,'t'],[19.300,506,362,'g']","[18,460,277,'s'],[18.450,438,361,'t'],[19.150,514,362,'t'],[19.300,506,362,'g']")
# sa taille suit la profondeur, comme le sol et le mur
rep("s=(sol?lp(.95,1.240,cl((E.y-352)/43)):1.020)*1.050","s=Math.max(1.690*Math.max(.529,(E.y-258)/178*(sol?1:0)),1.070*cl((E.x-795)/60))")
rep("const patte=(c,x,y,a,l,w,col)","""const DU=7.4,QC=13.4,cal=t=>{const z=TC.tour+DU,u=((t%z)+z)%z;return u<QC?{q:u,r:-1}:u<QC+DU?{q:QC-.001,r:u-QC}:{q:u-DU,r:-1}};
const ou=t=>{const {q,r}=cal(t);if(r<0)return etat(q);const v=cl(r/.75);return v<1?{x:lp(533,510,v),y:298,m:'t',v,rot:0,dir:-1,mv:1,age:r}:{x:510,y:298,m:'a',v:0,rot:0,dir:-1,mv:0,age:r-.75}};
const patte=(c,x,y,a,l,w,col)""")
rep("function dessine(c,t,ch){const q=((t%TC.tour)+TC.tour)%TC.tour,E=etat(q);","function dessine(c,t,ch){const {q,r}=cal(t),E=ou(t);")
rep("else if(E.m==='a'){","""else if(E.m==='a'){if(r>=0){/* il s'assoit près d'elle, pousse son front contre sa capuche, tend le menton, puis voit le corbeau */
      const F=RIEUSE.FT,b=ez((r-F.front[0])/.28)*(1-ez((r-F.front[0]-F.front[1]+.4)/.4)),g=RIEUSE.calin,v=ez((r-6.300)/.16);o.dx=5.500*b+1.200*g-1*v;o.dy=1.500*b-1.200*g-1.500*v+.5*g*Math.sin(t*11);o.r=.3*b-.42*g-.1*v+.04*g*Math.sin(t*5.500);o.rx=1;if(g>.5||b>.6)o.dort=1}
    else """)
rep("E.m!=='dodo'?Math.sin","E.m!=='dodo'&&r<0?Math.sin")
# assis sur le pan tombé, son ombre s'arrête au bord de la pierre
rep("c.fillStyle='rgba(20,9,22,.42)';c.beginPath();c.ellipse(E.x,E.y+.8,11*s,2.300,0,0,TAU);c.fill()","c.save();if(r>=0){c.beginPath();c.rect(503.300,295,32.700,4);c.clip()}c.fillStyle='rgba(20,9,22,.42)';c.beginPath();c.ellipse(E.x,E.y+.8,11*s,2.300,0,0,TAU);c.fill();c.restore()")
rep("o={clin:(t%4.300)<.11,rx:1}","o={clin:(t%4.300)<.11,rx:1,inv:E.dir<0}")
rep("c.arc(0,0,5.900,-1.150,.35);c.stroke();c.restore()}\nconst queue","o.inv?c.arc(0,0,5.900,Math.PI-.35,Math.PI+1.150):c.arc(0,0,5.900,-1.150,.35);c.stroke();c.restore()}\nconst queue")
rep("const age=(t,k)=>{const q=((t%TC.tour)+TC.tour)%TC.tour;","const age=(t,k)=>{const q=cal(t).q;")
rep("const q=((t%CHATON.TC.tour)+CHATON.TC.tour)%CHATON.TC.tour,att","const q=CHATON.cal(t).q,att")
rep('return{dessine,TC,corbeau:','return{dessine,TC,cal,etat:ou,corbeau:')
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
    pathlib.Path(sys.argv[1]).write_text(p.replace('/*AVANT*/',im('avant')).replace('/*APRES*/',im('apres')).replace('/*PAGE*/','const PAGE="'+z+'";'),encoding='utf-8');print(len(z)//1024,'Ko')
