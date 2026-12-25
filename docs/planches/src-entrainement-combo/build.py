#!/usr/bin/env python3
"""« Entraîne-toi » dans la cour (planche) : le vrai hub (site/index.html) avec le combo glissé dedans. Rien n'entre dans le jeu avant validation.
Usage : python3 build.py [sortie.html]   (sans sortie : hub.html seul, pour les vérifications). Se construit sur le site d'avant ce lot (commit 4a00214) : le combo est maintenant dans le jeu."""
import sys,pathlib,base64,gzip,re
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2]
rd=lambda p:p.read_text(encoding='utf-8')
s=rd(R/'site/index.html')
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
# la cour : un geste « final », les lueurs, la forme
rep('const COUR=(()=>',rd(H/'combo.js')+'\nconst COUR=window.COUR_=(()=>')
rep('const ENTRAINE=(()=>','const ENTRAINE=window.ENTRAINE_=(()=>')
rep('const TG={block:{','const TG={final:{len:COMBO.TF.len,hit:99,tell:99},block:{')
rep("if(J.g==='jump'&&u>J.T.hit+.4&&u<J.T.gros.hit&&!J.bond)","if(J.g==='jump'&&!J.combo&&u>J.T.hit+.4&&u<J.T.gros.hit&&!J.bond)")
rep("function appui(){if(J.held)return;","function appui(){if(J.held||J.g==='final')return;")
rep("bottes();J.M=corps(u);","if(J.g==='final'&&u0<COMBO.TF.touche&&u>=COMBO.TF.touche){dit('contre');J.gel=.04}bottes();J.M=corps(u);")
rep("function lacet0(u){const T=J.T,E=J.ev,h=T.hit;","function lacet0(u){const T=J.T,E=J.ev,h=T.hit;if(J.g==='final')return COMBO.lacet(u,Y0);")
rep("if(E.contre!=null&&J.g==='hammer')","if(E.contre!=null&&(J.g==='hammer'||J.g==='final'))")
rep("return leve({p:REPOS,z:1},A,P,ez((u-.05)/.45))}","return leve({p:REPOS,z:1},A,P,ez((u-.05-(J.g==='final'?COMBO.TF.touche-.7:0))/.45))}")
rep("(J.dome||E_tir()?.28:0)","(J.dome||E_tir()?.28:0)+COMBO.clair(J)")
rep("if(g==='jump')elan(c,true);poussePas(c);const L=heros(c);","if(g==='jump')elan(c,true);poussePas(c);COMBO.dos(c,J);const L=heros(c);")
rep("if(enMal(u))return ouille(c,md);","if(J.g==='final')return COMBO.heros(V,c,J);if(enMal(u))return ouille(c,md);")
rep("if(J.ev.contre!=null){if(g==='hammer')","if(J.ev.contre!=null&&g!=='final'){if(g==='hammer')")
rep("if(Bd.sq)balle();COUR_D.devant(c,t);","if(Bd.sq)balle();COMBO.face(c,J);COUR_D.devant(c,t);")
# de près : la planche seule grossit le coin où tout se passe
rep("c.setTransform(k,0,0,k,Math.round(ox*k),Math.round(oy*k));COUR.peint(c);","const Z=window.PRES?2.3:1;el.classList.toggle('nu',Z>1);c.setTransform(k*Z,0,0,k*Z,Z>1?cv.width/2-205*k*Z:Math.round(ox*k),Z>1?cv.height/2-338*k*Z:Math.round(oy*k));COUR.peint(c);")
rep('</head>','<style>#hcour.nu>:not(canvas){display:none!important}</style></head>')
# Vharos : les yeux qui s'ouvrent ; il garde sa main à la barbe pour la fin
rep("c.ellipse(-10.500,-34,3.700,2.200*k,-.05,0,TAU)","c.ellipse(-10.500,-34-.7*(o.ouvre||0),3.700+.5*(o.ouvre||0),(2.200+1.500*(o.ouvre||0))*k,-.05,0,TAU)")
rep("const s=-2.600*(o.sour||0)","if(o.bouche>.05){c.fillStyle=T('peau',.02);c.beginPath();c.ellipse(-13.200,-12.300+1.200*o.bouche,3.400,2.700*o.bouche,-.1,0,TAU);c.fill()}const s=-2.600*(o.sour||0)")
rep("[-10.500,-36.600*k-32.600*(1-k)]","[-10.500,(-36.600-2.400*(o.ouvre||0))*k-32.600*(1-k)]")
rep("const q=lit(J);if(!q)return;juge=true;","const q=lit(J);if(!q)return;juge=true;if(J.dern&&q!=='non'){suite=0;return}")
rep("const p=COUR_D.P(VT.x,VT.z,0);VJ.dessine","if(J.g==='final'&&!fixe)COMBO.doyen(o,J.u);const p=COUR_D.P(VT.x,VT.z,0);VJ.dessine")
# l'écran : un dixième choix
rep("'pierce','hammer'],DK=","'pierce','hammer','combo'],DK=")
rep("const W=LB.LAND_T.ward;","IC.combo='M5 16.5m-2.2 0a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0-4.4 0M12 16.5m-2.2 0a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0-4.4 0M19 16.5m-2.2 0a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0-4.4 0M12 2.500l1.400 3.600 3.600 1.400-3.600 1.400-1.400 3.600-1.400-3.600-3.600-1.400 3.600-1.400z';const W=LB.LAND_T.ward;")
rep("const ouverte=id=>","const mot=id=>id==='combo'?[LB._('Practice',\"Entraîne-toi\"),LB._('Three moves at random, one after another.',\"Trois gestes au hasard, l'un après l'autre.\"),LB._('Watch it closely: it tells you which one is coming.','Regarde-le bien : il te dit lequel arrive.')]:LB.tuto.text(id);const POOL=()=>G.filter(g=>g!=='combo'&&ouverte(g));\nconst ouverte=id=>id==='combo'?['block','dodge','parfait'].every(ouverte):")
rep("const neuf=b=>{COUR.neuf(geste(),dk,b);reste=0};","const neuf=b=>{if(cur==='combo')COMBO.neuf(COUR,dk,b,POOL());else COUR.neuf(geste(),dk,b);reste=0};")
rep("{COUR.pas();COUR_SON.pas(COUR.J);","{COUR.pas();COMBO.pas(COUR.J);COUR_SON.pas(COUR.J);")
rep("if(cur==='hold')alt^=1;neuf(suite())}dessine()","if(cur==='combo'){COMBO.suite(COUR,dk,suite(),POOL());reste=0}else{if(cur==='hold')alt^=1;neuf(suite())}}dessine()")
rep("J.u-B.t<B.D-T.voile)}","J.u-B.t<B.D-T.voile||J.g==='final')}")
rep("ok=ouverte(id),f=LB.tuto.ferme(id);b.type","ok=ouverte(id),f=LB.tuto.ferme(id==='combo'?'dodge':id);b.type")
rep("svg(ok?IC[id]:IC.lock)+(ok?'<span>'+LB.tuto.text(id)[0]","svg(ok?IC[id]:IC.lock)+(ok?'<span>'+mot(id)[0]")
rep("'<span>'+LB.tuto.text(cur)[0]+'</span>","'<span>'+mot(cur)[0]+'</span>")
rep("x=LB.tuto.text(texte())","x=mot(texte())")
rep("LB.tuto.cmd(texte(),m).split","(cur==='combo'?x[2]:LB.tuto.cmd(texte(),m)).split")
rep("grid-template-columns:repeat(9,minmax(0,1fr));gap:8px","grid-template-columns:repeat(10,minmax(0,1fr));gap:8px")
rep("@media (max-height:520px) and (max-width:840px){#hcour .co-g .off span","@media (max-height:520px) and (max-width:950px){#hcour .co-g .off span")
(H/'hub.html').write_text(s,encoding='utf-8')
if len(sys.argv)>1:
    s=re.sub(r'<script[^>]*src="[^"]*sons\.js"[^>]*></script>','',s)
    s=re.sub(r'<link[^>]*fonts\.css[^>]*>',lambda m:'<style>'+rd(R/'site/fonts.css')+'</style>',s)
    i=s.index('<head>')+6;s=s[:i]+'<script>'+rd(H/'pre.js')+'</script>'+s[i:]
    z=base64.b64encode(gzip.compress(s.encode(),9)).decode();p=rd(H/'planche.html');assert p.count('/*PAGE*/')==1
    pathlib.Path(sys.argv[1]).write_text(p.replace('/*PAGE*/','const PAGE="'+z+'";'),encoding='utf-8');print(len(z)//1024,'Ko')
