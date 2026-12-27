#!/usr/bin/env python3
"""C1 : les pièces de feu et les gestes du Colosse dont ses ultimes sont faits (Fonderie, Clocher), lus dans les planches validées, jamais recopiés à la main.
Usage : ACORN=<dossier de node_modules/acorn> python3 tools/c1_ultimes.py
Mêmes sources que la planche des ultimes (docs/planches/src-c1-ultimes/build.py) ; ne garde que ce que les ultimes appellent (tools/c7_arbre.js) et écrit chapters/ch1-ember-bridge/src/js/27-ultimes-kit.js.
Ne pas retoucher ce fichier à la main : changer la planche ou un crochet d'ici, puis relancer."""
import subprocess,pathlib,tempfile
R=pathlib.Path(__file__).resolve().parents[1];P=R/'docs/planches';CB=P/'src-c7-montee-combos'
def un(s,x,y):
    assert s.count(x)==1,(s.count(x),x[:90]);return s.replace(x,y)
def bout(t,a,b):i=t.index(a);return t[i:t.index(b,i)]
rd=lambda f:f.read_text(encoding='utf-8')
def garde(txt,racines):
    d=pathlib.Path(tempfile.mkdtemp());(d/'e').write_text(txt,encoding='utf-8')
    subprocess.run(['node',R/'tools/c7_arbre.js','--bloc',d/'e',d/'s',racines],check=True,stdout=subprocess.DEVNULL);return rd(d/'s')
om=rd(P/'src-c7-communs/ombre.js');jeu=rd(CB/'jeu1.js');co=rd(CB/'combo1.js');ma=rd(CB/'combo2.js');gs=rd(CB/'gestes1.js')
# ---- le socle : outils, matière, gestes ; la poitrine ne s'ouvre pas ici, la gorge non plus ----
gs=un(gs,"trou:P.ouv>.02?(g,A)=>trou(g,A,P,t):null","trou:null");gs=un(gs,"gorge:(O,F)=>gorge(O,F,S.T,P,t),","")
gs=un(gs,"function dessine(c,t){","function dessine(c,t,regle){");gs=un(gs,"const Z=K.vif(c,p),e=P.emb","const hm=p.ham;if(regle)regle(p);/* la phase règle la pose : jambes, ailes, marteau au dos */const Z=K.vif(c,p);p.ham=hm;const e=P.emb")
i=gs.index('const TC=[-2,-156],TL=');j=gs.index('const poseK=');gs=gs[:i]+'const TC=[-2,-156];'+gs[j:];gs=gs[:gs.rindex('/* ---- la poitrine',0,i)]+gs[i:]
gs=un(gs,"corps,bord,R0,PO7,gorge,pose:poseK","corps,bord,R0,PO7,pose:poseK").replace('BOSS.ch1.COLOSSE','COLOSSE')
f6=rd(CB/'matiere7.js');f6=f6.replace("K6.R[n]||n","n")
i=f6.index('const TONS={');j=f6.index('let TN=');f6=f6[:i]+'const TONS={},HA={};'+f6[j:]  # le feu seul
haut='const {cl,sm,lp,w,HZ}=OM;\n'+gs+'\n'+f6
socle=garde(om+haut,'OM,.piste,.w,.HZ,w,HZ,GS,.pose,.dessine,.corps,.bord,.boulet,.PO7,.R0,F6,.halo,.masse,.grainsM,.bandeC,.flammeJ,.foyer6,.boom,.H2')
# ---- les pièces réglées pour une phase : place du Veilleur, taille du Colosse, chemin de la boule ----
jeu=jeu.replace('BOSS.ch1.COLOSSE','COLOSSE')
i=jeu.index('/* la boule du vortex');jeu=jeu[:i]+jeu[jeu.index('/* la boule au bout de sa chaîne',i):]
bp=bout(co,'const boulePath=','\n/* les braises');bp=un(bp,"{x:610,y:190}","{x:BEL[0]-90,y:BEL[1]-150}");bp=un(bp,"{x:742,y:26}","{x:HAUTB[0]+44,y:HAUTB[1]+46}")
mb=bout(co,'const morceauxB=','\n/* ce qui file').replace('K6.poly(c,','poly(c,')
inner=jeu+'\n'+"const poly=(c,P,f)=>{c.fillStyle=f;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()};\n"+mb+'\n'+bp+'\n'
inner+="/* un éclat de feu : boule qui crève, coup qui porte */const creve=(c,p,u,z,sd)=>C1.explose(c,p,u,z,u*1.4+sd,sd,ZV+2);\n"
inner+="const CH={"+bout(co,' boule(c,s,m,main){',"\n braises(c,s,m,av)").strip()+"};\n"
inner+="const MA={l:null,"+bout(ma,' braise(c,s,m,h,k,an){','\n  /* elle s\'éteint').strip()+"},"+bout(ma,' vit(s,m,h){','\n dev(c,s,a,q)').strip()+"};\n"
# les noms gardés : C1, puis ce que CH et MA y prennent
pieces=garde(inner,'C1,.queue,.langues,.file,creve,morceauxB,boulePath,CH,MA')
out=f"""/* ================= les ultimes du Colosse : ses gestes et ses pièces de feu =================
   Fabriqué par tools/c1_ultimes.py d'après les planches validées (docs/planches/src-c1-ultimes, src-c7-montee-combos), ne pas retoucher ici.
   ULK.OM.piste : une pose par clés · GS : le Colosse, marteau ou main libre · F6 : la matière commune (LB.matiere) · mkU(A) : traînée, langues, boule enchaînée, braise du marteau, coup qui porte.
   A : HX, ZV pieds du Veilleur ; KV sa taille ; EGT taille du Colosse ; haut, bel par où passe la boule. */
const ULK=(()=>{{
{socle}
const mkU=A=>{{const {{HX,ZV,KV,EGT}}=A,HAUTB=A.haut,BEL=A.bel,RD=LB.DOME_FX.r*KV,PG=[HX+80*KV,ZV-76*KV];
{pieces}
return{{HX,ZV,KV,EGT,RD,PG,C1,CH,MA,creve,morceauxB,boulePath,W:(q,p)=>[q.gx+p[0]*EGT,q.gy+p[1]*EGT]}}}};
return{{OM,F6,GS,mkU}}}})();
"""
(R/'chapters/ch1-ember-bridge/src/js/27-ultimes-kit.js').write_text(out,encoding='utf-8');print('27-ultimes-kit.js',len(out))
