#!/usr/bin/env python3
"""Planches des sorts du C6. Usage : python3 build.py 1|2|3|m [sortie] [dossier des boss]. Lit shared/js, kit4.js, les boss (src-c6-persos) et les décors (src-c6-scenes), sans les recopier."""
import sys,pathlib
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2];n=sys.argv[1]
out=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else H.parent/('c6-marteler.html' if n=='m' else f'c6-p{n}-sorts.html');P=pathlib.Path(sys.argv[3]) if len(sys.argv)>3 else H.parent/'src-c6-persos';E=H.parent/'src-c6-scenes'
rd=lambda p:pathlib.Path(p).read_text(encoding='utf-8')
SH=['00-lb.js','08-lang.js','16-hero.js','20-watcher.js','22-da-kit.js','23-fx-kit.js','26-foudre.js','27-impact.js','27-contre.js','33-volume.js','39-vortex.js']
F=[H.parent/'src-c4-refonte/kit4.js',P/'kit6.js',E/'chaine6.js',*[f for f in (P/'blessures.js',H/'fente6.js',H/'memoire6.js',P/'etoffes.js') if f.exists()],P/'vharos.js',P/'nocthrys.js',P/'monstre.js',E/'bati6.js',E/'decors6.js',H/'matiere.js',H/'moteur.js',H/'muraille6.js',H/'vie6.js',H/'doyen.js',H/'roi.js',H/'nocthrys6.js',H/'nomo.js',H/'vol6.js',H/'envol6.js',H/'victoire.js',H/'pousse.js',H/'masse.js',H/'pierre6.js',H/'volumeD6.js',H/'toits6.js',H/'ruines6.js',H/'encaisse.js',H/'contres6.js',H/'volume6.js',H/'esprits6.js',H/'cassures6.js',H/'elements6.js',H/'puissance6.js',H/'roi2.js']
# la garde tenue après un coup (27-contre.js) suit l'horloge du jeu : coupée ici, où tout est fonction du temps
# la planche « marteler » réunit les trois phases : leurs outils sont pris dans p1, p2, p3, jamais recopiés
OUTILS={'1':'geoD,subir,decorP,bossP,feuV','2':'geoR,bossR,decR,subirR,bloc,blocs','3':'geoN,geoM,decB,bossN,bossM,recM,brisO,cristal'}
def phase(k):
  a,b=rd(H/f'p{k}.js').rsplit('return planche(',1);return f"const P{k}=(()=>{{{a}return{{{OUTILS[k]}}}}})();"
PHASES=[phase(k) for k in '132']+[rd(H/'marteler.js')] if n=='m' else ([phase('3')] if n=='2' else [])+[rd(H/f'p{n}.js')]
# les deux lueurs du museau du dragon : creusées comme le reste (fente6.js), au lieu de deux traits clairs
MUSEAU="{brise(c,L,T('lum',.2,.6),3.400);brise(c,L,T('lum',.62),1.200)}"
# sur téléphone, le jeu limite ses calques à 1,5 point par unité : la planche les peint à 2, pour rester nette en plein écran
js="const PL=(()=>{'use strict';\n"+'\n'.join(rd(R/'shared/js'/f) for f in SH)+"\nLB.lang.cur='fr';LB.dpr=2;LB.motion={reduced:()=>false};LB.contre.tient=()=>null;LB.DA_T.max=80;LB.access=Object.assign({T:{},get:()=>false,voile:()=>1,foudre:()=>1},LB.access||{});\n"+'\n'.join([*map(rd,F),*PHASES]).replace(MUSEAU,'BL.fente(c,L,3)').replace('Math.min(LB.dpr,k||1.500)','2').replace('{jet:true,k:Math.min(LB.dpr,1.5)}','{jet:true,k:2}').replace('meche,manche,LANG}','meche,manche,marques,suit,LANG}')+"\n})();\n"
T={'1':'Chapitre VI · Phase I · Le Doyen','2':'Chapitre VI · Phase II · Le Roi Spectral','3':'Chapitre VI · Phase III · Nocthrys et le Monstre','m':'Chapitre VI · Marteler pour repousser'}[n]
# la déchirure du ciel (decors6.js) : ses six zigzags tracés deviennent des lambeaux ouverts, noirs dedans, éclairés sur un bord (Kevin, 25 déc., 13 h 13 : fissures « mal intégrées »)
CIEL="for(const L of FI){brise(c,L,T('lum',.3,.6),7);brise(c,L,T('lum',.75),2.200)}";assert CIEL in js;js=js.replace(CIEL,"for(const L of FI)fenteCiel(c,L,t);")
# ailes refermées devant le Monstre : la toile s'assombrit en se fermant, elle se détache du ciel violet
VT="v=far?.2:.32,a=o.a,pt=";assert js.count(VT)==1;js=js.replace(VT,"v=o.vt!=null?o.vt:far?.2:.32,a=o.a,pt=")
# le trou de la déchirure : une vraie épaisseur de nuée tout autour et un fond qui a de la profondeur, au lieu d'un aplat noir cerné de blanc
i=js.index("for(const [k,v,a] of [[1.220,.2,.45]");j=js.index("c.fill();c.clip();",i)+len("c.fill();c.clip();");js=js[:i]+"creuxCiel(c,DE,t,p);"+js[j:]
# la rue du Doyen : de vrais toits (toits6.js)
RU="\n  village(c,arr);";assert js.count(RU)==1;js=js.replace(RU,"\n  T6.rue(c,arr);")
for A,G in (("B6.rempart(c,[[418,70],","1"),("B6.rempart(c,[[880,70],","-1")):
  i=js.index(A);k=js.index(",{r:10})",i);js=js[:i]+"T6.rempart"+js[i+len("B6.rempart"):k]+","+G+js[k+len(",{r:10}"):]
# la pointe de la bannière garde son pan à l'ombre
BA="[X(1,.1),Y(1)+3],[X(1,-.4),Y(1)+22]],T('etole',v-.06));";assert js.count(BA)==1;js=js.replace(BA,BA+"poly(c,[[X(1,.35),Y(1)],[X(1,1),Y(1)],[X(1,.6),Y(1)+16],[X(1,.35),Y(1)+9.5]],T('etole',v-.2));")
# les pierres qui tournent devant la brèche : une seule lumière, la sienne (ruines6.js)
i=js.index("c.save();c.translate(BX+Math.cos(a)*R*1.300,");k=js.index("c.restore()}}",i);js=js[:i]+"const X=BX+Math.cos(a)*R*1.3,Y=BY-20+z*R*.32+(r()-.5)*150,w=t*.3*(r()-.5)+i;c.save();c.translate(X,Y);RU6.volante(c,s,w,i,X,Y,av?.42:.58,i%3?'pierre':'obs');"+js[k:]
# phase II : le nuage passe derrière la grande tour ; phase I : les oiseaux volent devant la lune, jamais devant la pierre
RA="met(c,F.rA,Math.sin(t*.05)*34);";assert js.count(";"+RA)==1;js=js.replace(";"+RA,";"+RA+"if(F.rT)met(c,F.rT);")
# le réverbère est plus près de nous que l'abri de la cloche : sa lanterne reste devant le toit
PO="c.arc(-a*46,50,4,0,TAU);c.fill();c.restore()}\n  brume(c,440";assert js.count(PO)==1;js=js.replace(PO,PO.replace("\n","\n  if(F.rv)pose(c,F.rv,150,424);"))
OI="vols(c,t,300,150,5,1);";assert js.count(OI)==1;js=js.replace(OI,"vols(c,t,226,84,5,.6);")
# chaque merlon a sa propre joue, selon sa place (volumeD6.js)
MER="pose(c,F.cr,x+dx,371+dy,a)";assert MER in js;js=js.replace(MER,"pose(c,F.crV?F.crV[i]:F.cr,x+dx,371+dy,a)")
# la main qui tire la chaîne se referme dessus (p3.js, « Il lève la bête »)
TIR="if(o.h)main(c,H[0],H[1],a,1,{v:.54,m:'acier',k:1.400,L:1.450,G:13,f:.4,";assert TIR in js;js=js.replace(TIR,TIR.replace('f:.4,','f:o.f1==null?.4:o.f1,'))
# le Roi en selle ou debout sur la bête : la même borne des coudes que partout (volume6.js)
for A,B in (("E=coude(S,H,56,58,o.pli||-1)","E=coudeB(S,H,56,58,1)"),("E=coude(S,H,52,54,-1)","E=coudeB(S,H,52,54)")):
  assert js.count(A)==1,A;js=js.replace(A,B)
# un seul dessin de chaîne pour les scènes et les sorts (Kevin, 25 déc., 11 h 10 : « elles ressortent trop »)
sys.dont_write_bytecode=True;sys.path.insert(0,str(E));import chaine6;js=chaine6.poser(js)
# le Roi garde les blessures du Doyen, même dessin pour les scènes et les sorts
sys.path.insert(0,str(H));import memoire6,selle6;js=selle6.poser(memoire6.poser(js))
out.write_text(rd(H/'page.html').replace('/*TITRE*/',T).replace('/*PV*/',rd(H/f'pv{n}.html')).replace('/*FONTS*/',rd(R/'build/fonts.css')).replace('/*JS*/',js,1),encoding='utf-8');print(out,out.stat().st_size)
