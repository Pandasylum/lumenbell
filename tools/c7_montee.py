#!/usr/bin/env python3
"""C7, phase I : porte dans le jeu les combos validés de la montée (docs/planches/src-c7-montee-combos), sans les recopier à la main.
Usage : ACORN=<dossier de node_modules/acorn> python3 tools/c7_montee.py
Assemble les six planches (build.py --salle N), les réunit en un seul moteur, n'en garde que ce que le combat appelle (tools/c7_arbre.js) et écrit chapters/ch7-the-first-bell/src/js/10-montee.js.
Ne pas retoucher ce fichier à la main : changer la planche ou un crochet d'ici, puis relancer. Les six salles peintes (cuites/N.webp) partent dans chapters/ch7-the-first-bell/images/.
Les phases II et III demanderont d'autres dessins (le Premier, le sommet, l'Umbryn) : ajouter leurs noms à RACINES."""
import sys,re,subprocess,pathlib,importlib.util,tempfile,shutil
# GELÉ depuis le 29 décembre 2026 : 10-montee.js a été retouché à la main (PR 727 et suivantes) et le Chapitre VI que les planches lisent a bougé ; relancer cet outil échoue, ou perdrait ces retouches.
# Pour changer la montée : node tools/c7_doublons.js --deplie, retoucher 10-montee.js, puis node tools/c7_doublons.js. RELANCE=1 : passer outre.
import os
if os.environ.get('RELANCE')!='1':sys.exit("c7_montee.py est gelé : 10-montee.js se retouche à la main (voir l'en-tête)")
sys.dont_write_bytecode=True
R=pathlib.Path(__file__).resolve().parents[1];P=R/'docs/planches';CB=P/'src-c7-montee-combos';MT=P/'src-c7-montee';C7=R/'chapters/ch7-the-first-bell'
RACINES='MOT'
def un(s,x,y,n=1):
    assert s.count(x)==n,(s.count(x),x[:90]);return s.replace(x,y)
def planche(n):  # le texte de la page de la salle n, comme build.py le fabrique
    av=sys.argv;sys.argv=['x','--salle',str(n),'--muet']
    try:sp=importlib.util.spec_from_file_location('c7salle%d'%n,CB/'build.py');B=importlib.util.module_from_spec(sp);sp.loader.exec_module(B)
    finally:sys.argv=av
    return B
B={n:planche(n) for n in range(1,7)};base=B[1].M.js
own=lambda f:(CB/f).read_text(encoding='utf-8')
# ---------- 1. la partie commune : chaque salle y pose ses crochets, on les réunit (fusion à trois voies, par petits jetons) ----------
F6=own('matiere7.js');scenes=(MT/'scenes.js').read_text(encoding='utf-8').split('\n',1)[0]
tok=lambda s:re.sub(r'([;{},()])',lambda m:m[1]+'\n\x01',s)
com={n:re.sub(r'const SALLE=\d;','',B[n].js[:B[n].js.index(F6[:200])],count=1) for n in B}
T=pathlib.Path(tempfile.mkdtemp());(T/'b').write_text(tok(base[:base.index(scenes)]),encoding='utf-8');cur=tok(com[1])
CONF=re.compile(r'<<<<<<< ours\n(.*?)\|\|\|\|\|\|\| base\n(.*?)=======\n(.*?)>>>>>>> autre\n',re.S)
for n in range(2,7):
    (T/'o').write_text(cur,encoding='utf-8');(T/'n').write_text(tok(com[n]),encoding='utf-8')
    r=subprocess.run(['git','merge-file','-p','--diff3','-L','ours','-L','base','-L','autre',T/'o',T/'b',T/'n'],capture_output=True,text=True);cur=r.stdout
    attendu={4:1,6:3}.get(n,0);assert r.returncode==attendu,f'salle {n} : {r.returncode} conflits, {attendu} attendus'
    net=lambda x:x.rstrip().rstrip(',\x01').rstrip(',')
    if n==4:  # la fente du coup : une par salle (II et IV), les autres gardent celle de la montée
        cur=CONF.sub(lambda m:'([0,'+net(m[1])+',0,'+net(m[3])+'][k]||'+net(m[2])+'),\n\x01',cur)
    if n==6:  # sous les dalles levées : la lumière de la salle du Dragon ; et son ombre qui s'en va en vol
        i=[0]
        def f(m):i[0]+=1;return 'if(SALLE===5){\n\x01'+m[3]+'}else{\n\x01'+m[1]+'}\n\x01' if i[0]<3 else m[3]
        cur=CONF.sub(f,cur)
    assert '<<<<<<<' not in cur
shutil.rmtree(T);js=cur.replace('\n\x01','').replace('\x01','')
# ---------- 2. ce que le jeu a déjà : shared/ et ses réglages ----------
a="LB.lang.cur='fr';LB.motion={reduced:()=>false};LB.DA_T.max=80;LB.dpr=2;LB.access=Object.assign({T:{},get:()=>false},LB.access||{});\n"
i=js.index(a);assert js.startswith("const PL=(()=>{'use strict';");js=js[i+len(a):]
# ---------- 3. une salle à la fois : SALLE et DC (du départ de l'esprit à son choc) changent d'une salle à l'autre ----------
i=js.index('const DC=2.02,DM=.98,PAS_=');j=js.index('\n',i);pas1=js[i+len('const DC=2.02,DM=.98,PAS_='):j].rstrip(';');b=base.index('const DC=1.17,PAS_=');pas=base[b+len('const DC=1.17,PAS_='):base.index('\n',b)].rstrip(';')
lit=lambda t,dc:re.sub(r'\bDC\b',dc,t)
js=js[:i]+"const DM=.98,PAS1="+lit(pas1,'2.02')+",PAS_="+lit(pas,'1.17')+";"+js[j:]
js=un(js,"E.corps=MA(E,PAS_)","E.corps=MA(E,P||PAS_)");js=un(js,"const fE=(K,o)=>{const E={K:2.3,","const fE=(K,o,P)=>{const E={K:2.3,marge:34,")
i=js.index('const EK=[\n');j=js.index('];\n',i);ek=js[i:j].split('\n');ek[1]=un(lit(ek[1],'2.02'),"part:[2.9,3.45]})","part:[2.9,3.45]},PAS1)");js=js[:i]+'\n'.join([ek[0],ek[1]]+[lit(l,'1.17') for l in ek[2:]])+js[j:]
js=un(js,"T_CH={contre:0,choc:DC}","T_CH={contre:0,choc:2.02}")
js=un(js,"const bond=128*","const bond=k===1&&128*");js=un(js,"(q[5]!=null?1:.34+.66*arme)","(SALLE&&q[5]!=null?1:.34+.66*arme)")
# ---------- 4. les salles sont peintes d'avance : on lit leur image, on ne garde pas leur peintre ----------
i=js.index("cuit=(f,n)=>{if(window.CUITES");j=js.index("return B};",i)+len("return B};");js=js[:i]+"cuit=n=>CUITES[n];"+js[j:]
js,n=re.subn(r"let IM=null;const image=\(\)=>IM\|\|\(IM=TP\.cuit\(lieu,(\d)\)\)",r"const image=()=>TP.cuit(\1)",js);assert n==6,n
# la chaîne au poignet du Désenchaîné part de derrière la menotte, au lieu d'être posée contre le bras
CHP="const w=Math.sin(t*1.2+1)*5,z=[-Math.sin(A),Math.cos(A)],g=z[1]>0?1:-1,p=[lp(E2[0],H2[0],.74)+z[0]*23*g,lp(E2[1],H2[1],.74)+z[1]*23*g+5];pend(c,p,k?48:68,k?4:6,8,.46,w,Math.max(p[1]+4,G.L(0,P.Y)[1]+4),1)"
js=un(js,"\n  "+CHP+"}","}");js=un(js,"const brasL=(c,P,t,G,k)=>{const {S2,E2,H2,a2}=G,A=an(E2,H2),v=lp(k?.34:.42,k?.41:.54,G.ev),sd=-1;","const brasL=(c,P,t,G,k)=>{const {S2,E2,H2,a2}=G,A=an(E2,H2),v=lp(k?.34:.42,k?.41:.54,G.ev),sd=-1;{"+CHP.replace("*23*g","*8*g").replace("k?48:68,k?4:6","k?60:80,k?5:7")+"}")
# le chapiteau de la première colonne passe devant les sorts avec son fût (III à VI) : sa silhouette, h = hauteur, q = largeur en rayons
def devant(js,ou,zones):
    t="{const Q=(h0,h1_,f)=>{for(const e of [-1,1])for(let i=0;i<=8;i++){const u=e<0?i/8:1-i/8;p[e<0&&!i?'moveTo':'lineTo'](x+e*r*f(u),Y(lp(h0,h1_,u)))}p.closePath()};"+''.join('Q(%s,%s,u=>%s);'%z for z in zones)+"}"
    return un(js,ou,ou+t)
js=devant(js,"p.moveTo(x-r*1.02,Y(372));p.lineTo(x+r*1.02,Y(372));p.lineTo(x+r*1.05,Y(60));p.quadraticCurveTo(x+r*1.1,Y(18),x+r*1.75,Y(0)+2);p.quadraticCurveTo(x,Y(0)+14,x-r*1.75,Y(0)+2);p.quadraticCurveTo(x-r*1.1,Y(18),x-r*1.05,Y(60));p.closePath();",[('370','379','1.04'),('378','403','1.15'),('402','HT+40','1.12+.55*u')])
js=devant(js,"b(24,HG,.96);b(0,24,1.36);",[('HG-54','HG-42','1.06'),('HG-46','HG-10','.95+.49*Math.pow(u,1.5)'),('HG-11','HG+1','1.5')])
js=devant(js,"b(46,HS-56,1.08);b(26,46,1.22);b(0,26,1.38);",[('HS-57','HS-47','1.17'),('HS-50','HS-12','1.16+.3*u'),('HS-13','HS+4','1.48')])
js=devant(js,"b(38,HS-HB-70,1.06);b(26,38,1.24);b(0,26,1.5);",[('HS-HB-73','HS-HB-59','1.12'),('HS-HB-66','HS-HB-10','.98+.4*Math.sin(Math.min(1,u*.9)*1.75)'),('HS-HB-11','HS-HB','1.4')])
# ---------- 5. les anciens sorts (deux par salle) et l'ancien déroulé ne servent plus ----------
i=js.index("const SO7=[\n");j=js.index("\nconst VX=LB.vortex",i);js=js[:i]+"const SO7=[[],[],[],[],[],[]];"+js[j:]
# ---------- 6. le Veilleur en direct : ce que le joueur fait, au lieu de ce que la planche prévoit ----------
CROCHETS=[
 # la garde commence à l'appui (g.ap), pas à l'instant du coup
 ("const t0=d+.11;if(t0>=0&&t0<1){pose=t0<.62","const t0=g.ap!=null?s-g.ap:d+.11;if(t0>=0&&t0<1){pose=t0<.62"),
 # LV : l'état du jeu, nul sur la planche
 ("lanternCol:recupL(s,A)","lanternCol:LV&&LV.lampe||recupL(s,A)"),
 # le dôme levé sans que la planche sache d'avance quand il cédera : il prévient à la fatigue
 ("warn:fat>.02&&g.casse!=null,fend:w(s,f-.6,f)","warn:fat>.02&&(g.casse!=null||!!g.vif),fend:g.vif?w(s,g.t+NI().tient-.6,g.t+NI().tient):w(s,f-.6,f)"),
 # la défaite commune à la place de celle de l'ancien escalier
 ("if(o.mort)mourir(c,a,t-Q.mort,Q,s,m);","if(LV&&LV.chute)veilleur(c,a,-9,[],{pose:'chute'});"),
 ("if(vol>.02){c.fillStyle=`rgba(5,7,24","if(LV&&LV.secoue===0)c.translate(0,-sec);if(vol>.02){c.fillStyle=`rgba(5,7,24"),
 ("return G?G.nu?0:1-w(s,G.casse,G.casse+.12):1}","if(LV&&LV.kd!=null)return LV.kd;return G?G.nu?0:1-w(s,G.casse,G.casse+.12):1}"),
]
for x,y in CROCHETS:js=un(js,x,y)
for x in ['function mourir(c,a,u,Q,s,m)']:assert js.count(x)==1
js=un(js,"let GU=null;ESP.guide(()=>GU);","let GU=null,LV=null;ESP.guide(()=>GU);")
# les PV du Veilleur sont dans la barre du jeu : ici, les six lanternes seules
js=un(js," for(let i=0;i<(pmax||NI().pv);i++){"," if(!LV)for(let i=0;i<(pmax||NI().pv);i++){")
# ---------- 7. la fin de scenes.js : rien d'autre que le fondu ----------
sc=(MT/'scenes.js').read_text(encoding='utf-8').split('\n');js+=sc[1]+'\n'
# ---------- 8. les pièces d'une salle, refaites quand on y entre ----------
JEU1=own('jeu1.js')
g=lambda f:own(f).replace('/*JEU1*/',JEU1 if f=='combo1.js' else '').replace('EGT=1.02*TG[0]','EGT=k?GO.L[k].s*TG[k]:1.02*TG[0]')
pieces={n:un(B[n].PIECES,B[n].M.rd('shared/js/39-marteler.js'),'') if n==6 else B[n].PIECES for n in B}
# la vague du Chapitre II : la même pour l'Ancien et le Scribe
i=pieces[2].index('const B2=(()=>{');vague=pieces[2][:i];assert pieces[4]==vague;pieces[2]=pieces[2][i:];pieces[4]=''
# les contres finaux et les morts (docs/planches/src-c7-contres) : le moule une fois, puis celui de chaque salle après ses anciennes fins ; C6B, celui de la salle où l'on est
CN=P/'src-c7-contres';sys.path.insert(0,str(CN));import crochets as CROC,salle as MORTS
TEINTES={n:re.search(r"teinte:'([^']+)'",own(f'fin{n}.js'))[1] for n in (2,3,4,5)}  # tout ce qui reste des anciennes fins (fins.js, fin2.js à fin5.js)
def contre(n):return un((CN/f'contre{n}.js').read_text(encoding='utf-8'),'const C6B=(','C6B=(')+'\n'
def bloc(n):return 'if(k===%d){\n'%(n-1)+pieces[n]+'\n'.join(g(f) for f in [f'geant{n}.js',f'combos{n}.js']+(['fin6.js'] if n==6 else []))+'\n'+("GS.TEINTE='%s';"%TEINTES[n] if n in TEINTES else '')+contre(n)
VUS=['GS','EGT','encaisse','C1','SOLX']
def sortie(nom):return 'MET.%s(%s);'%(nom,nom)
corps=F6+'\n'+'\n'.join(g(f) for f in ['gestes1.js','combo1.js','combo2.js'])+'\n'+''.join(map(sortie,VUS))
corps+='\n'+(CN/'moule.js').read_text(encoding='utf-8')+"\nif(!k){"+'\n'.join(g(f) for f in ['chutes.js','fin1.js'])+'\n'+contre(1)+"\n}else{"+'\n'.join(g(f) for f in ['effets.js','moteur.js','chutes.js'])+'\n'
corps+="if(k===1||k===3){"+vague+own('vague2.js')+'\n'
for n in (2,4):corps+=bloc(n)+sortie('G%d'%n)+'}\n'
corps+='}\n'
for n in (3,5,6):corps+=bloc(n)+sortie('G%d'%n)+(sortie('MT') if n==6 else '')+'}\n'
corps+='}\n'
s6=own('suite6.js');s6=un(s6,"if(!SO7[k][v].corps)return suite_(k,v,o);","")
# en direct : un sort qui entoure le Veilleur sans dôme se referme sur lui (g.re), un dôme levé à temps le repousse (g.kv) ; chaque action garde son rang dans le combo (a.no : les bruits) ; marteler : le terrain gagné vient du combat (g.but)
for x,y,n in [("re=g.rate?Math.pow(","re=!g.rate&&g.re!=null?g.re:g.rate?Math.pow(",2),
  ("L:C.actes.filter(","L:C.actes.map((a,no)=>({...a,no})).filter(",1),
  ("kd=(a,s)=>{const g=a.g;return ","kd=(a,s)=>{const g=a.g;return g.kv!=null?g.kv:",1),
  ("M.bras(V,L,L/(g.nb||g.tc.length),e.r)","M.bras(V,L,g.but!=null?g.but:L/(g.nb||g.tc.length),e.r)",1)]:corps=un(corps,x,y,n)
corps+=s6+"\nObject.assign(MOTEUR,{suite,ratesC,rateTenir,rateMarteler,FEN:FEN_,GS});GS.version(1);"
NOMS=VUS+['G2','G3','G4','G5','G6','MT']
js+="let C6B,"+','.join(x for x in NOMS)+";const CUITES={},MOTEUR={},MET={"+','.join('%s:v=>{%s=v}'%(x,x) for x in NOMS)+"};\n"
js+="function metsSalle(k){SALLE=k;DC=k?1.17:2.02;S1.vide();for(const q in MEM)delete MEM[q];\n"+corps+"\n}\n"
js=CROC.tot(CROC.pose(js,un),un)
js=un(js,"return{image,margelle,outils,","return{/* une salle quittée rend ses dalles cassées */vide:()=>BL.clear(),image,margelle,outils,")
for n in (1,5,6):js=MORTS.MORT[n](js,un)
# les anciens contres et leurs armes de lumière ne servent plus : le contre de la salle est toujours le neuf (GS.B)
js=un(js,"if(u>=0&&!GS.B)contre(c,k,u,a);","")
js=un(js,"if(!GS.B)VI.choc(c,frappe(k),cs,1);","");js=un(js,"else if(cs>=0)VI.choc(c,frappe(k),cs,1)});","});")
js=un(js,"if(!GS.B&&u>=0&&u<=E.part[1]+.1)nuit(c,u,E,","if(0)nuit(c,u,E,")
i=js.index('const EK=[\n');j=js.index('];\n',i);js=js[:i]+'const EK=Array.from({length:6},()=>({}));\n'+js[j+3:]
# où chaque géant reçoit le coup, relevé sur les anciens contres : seul reste d'eux, lu par le corps du géant quand il encaisse
i=js.index('const POI=[');j=js.index('const PTk=',i);js=js[:i]+'const COUP=[[705.7,184.6],[786.8,251.3],[823.2,233.5],[838.3,15.1],[800,28],[837,208]],frappe=k=>COUP[k];\n'+js[j:]
# « animations réduites » : ni secousse ni caméra pendant le contre
js=un(js,"if(GS.B&&u>=0){const z=C6B.cam(u);","if(LV&&LV.secoue===0);else if(GS.B&&u>=0){const z=C6B.cam(u);")
js+="""let pret=0;
const prepare=()=>{if(!pret){pret=1;PR.init();SL.init({ferme:1});PO.init();GO.init();FA.init()}};
/* ce que le combat appelle (20-combat.js) */const MOT={ET:EJ,NIV,CUITES,MOTEUR,SO7,palier,noir,entre(k){prepare();SL.cx=480;metsSalle(k)},/* le film de l'entrée (62-films-dessin.js) finit dans la première salle : le tableau du Colosse et ce qui passe devant viennent d'ici */HALL:{prepare,toile(c,t,lum){FA.toile(c,0,S1.CA,t,{la:1,lum})},devant:c=>S1.devant(c)},direct(o){LV=o},HX,ZV,KV,DC:()=>DC};
"""
js="let SALLE=0,DC=2.02;"+js
# toutes les chaînes de la tour : celles du Chapitre VI (CH6 remplace K6.chaine) ; celle du Colosse y passe aussi
js=un(js,"const C1=(()=>{const TAU=",(R/'docs/planches/src-c6-scenes/chaine6.js').read_text(encoding='utf-8')+"\nconst C1=(()=>{const TAU=")
js=un(js,"BOSS.ch1.COLOSSE.outils().chaine(c,[a,","CH6.fil(c,CH6.pts([a,",1)
# le poing tient la chaîne : elle part du creux de la main (et non du bout de l'avant-bras) et sort de sous les doigts, dans toutes les poses
js=un(js,"return[W[0]+(W[0]-E[0])/l*13,W[1]+(W[1]-E[1])/l*13]","return[W[0]+(W[0]-E[0])/l*36,W[1]+(W[1]-E[1])/l*36]")
js=un(js,"k=Math.min(d*.4,13*EGT)","k=0")
js=un(js,"chaine(c,serree(main,p),p,mou);","c.save();poing(c,main);chaine(c,main,p,mou);c.restore();")
js=un(js,"const serree=","const poing=(c,m)=>{c.beginPath();c.rect(-300,-300,1700,1200);c.arc(m[0],m[1],19*EGT,0,TAU);c.clip('evenodd')};const serree=")
js=un(js,"C1.chaine(c,C1.serree(main,[main[0],main[1]+90]),","C1.poing(c,main);C1.chaine(c,main,")
js=un(js,"chaine,serree,file,","chaine,poing,file,")
js=un(js,"if(o.pres)for(","if(o.pres&&!o.vole)for(",2)  # une chaîne lancée : pas d'ombre portée en plein air
js=un(js,"],b],Math.max(4,Math.round(Math.hypot(d,mou*1.3)/(13*k))),k)}","],b],Math.max(12,Math.round(d/9))),8.6*k,.62,{pres:1,vole:1})}",1)
# les géants gardent leur dessin, pas leur chapitre : ce que la planche n'avait pas (sons, menus, HUD, succès, boucle), ils ne le touchent pas dans le jeu non plus
js=un(js,"k in LB0?LB0[k]:NUL})};","k in LB0&&!SERVICES.has(k)&&!/^(to|from)Hub$/.test(k)?LB0[k]:NUL})};")
js="const SERVICES=new Set('audio loop still prep PREP_T LOOP_T VERSION ui card hdr pause menu MENU_T input hud help helpOffer cue settings settingsPage tuto lecon leconBouton feats FEATS menuScene charte consigne touches affichage liste manette cloches apercu wardSym wardFx parfait scene hubEnd hubAgain'.split(' '));"+js
# les calques des géants : chacun suivait les écrans de son chapitre (p2, p3) et pouvait être rendu en plein combat ; ici, tous servent à la phase I, et changer de salle rend ceux de la précédente
js,n=re.subn(r"LB\.mem\.set\(([^,]+),\{uses:.*?,free",r"SETM(\1,{uses:['p1'],free",js);assert n==5,n
js="const RENDS={},SETM=(n,o)=>{RENDS[n]=o.free;return LB.mem.set(n,o)};"+js
js=un(js,"for(const q in MEM)delete MEM[q];\n","for(const q in MEM)delete MEM[q];for(const n in RENDS)RENDS[n]();\n")
# les six portraits : chacun se cuit quand sa salle s'ouvre (la planche les cuisait tous, 55 Mo), et rend ses calques avec elle
js=un(js,"LI.forEach((p,i)=>{VC[i]={fond:fnd","const cuit=(p,i)=>({fond:fnd")
js=un(js,"[p.n])},{k:3})}})}","[p.n])},{k:3})});for(const i of LI.keys())Object.defineProperty(VC,i,{configurable:true,get(){if(!PV7[i])PV7[i]=cuit(LI[i],i);return PV7[i]}})}")
js="const PV7={};"+js
js=un(js,"for(const n in RENDS)RENDS[n]();","for(const n in RENDS)RENDS[n]();for(const i in PV7){for(const q of Object.values(PV7[i]))LB.mem.zero(q);delete PV7[i]}")
# le jaune de sa lanterne n'est écrit qu'une fois, dans la table du Veilleur
js=un(js,"lanternCol:'#ffe066'","lanternCol:LB.WATCHER_T.lantern.idle",6)
# ---------- 8 bis. d'une salle à l'autre : la courte montée (docs/planches/src-c7-passage) ----------
js=un(js,"SA[k]?SA[k].air(c,a):PA.air(c,a,k,o);","if(!o.pas)SA[k]?SA[k].air(c,a):PA.air(c,a,k,o);")
js=un(js,"if(LV&&LV.chute)veilleur(c,a,-9,[],{pose:'chute'});else if(mar)","if(o.pas);else if(LV&&LV.chute)veilleur(c,a,-9,[],{pose:'chute'});else if(mar)")
js=un(js,"if(SA[k])SA[k].devant(c,()=>","if(SA[k]&&!o.pas)SA[k].devant(c,()=>")
# les six lanternes et les PV de la planche : dans le jeu, c'est la barre du boss qui les porte (27-lanternes.js)
js=un(js," const nl=o.nl==null?k:o.nl,L=[0,1,2,3,4,5].map(i=>i<nl?1:i===k?rl:0),pv0=o.pv==null?NI().pv:o.pv;jauge(c,L,pv0-Q.pv.reduce((n,h)=>n+w(t,h,h+.25),0),a,1)}","}")
js=un(js,"const MOT={ET:EJ,",un((R/'docs/planches/src-c7-passage/passage.js').read_text(encoding='utf-8'),"/* les lanternes gagnées restent là ; au sommet, elles s'effacent */jauge(c,[0,1,2,3,4,5].map(i=>i<=k0?1:0),0,a,1-rc)","")+"const MOT={TE:COL.map(n=>K7.TE[n]),PS:{pose:PS.pose,etapes:PS.etapes,juste:PS.juste,image:PS.image,libere:PS.libere,garde:PS.garde,trajet:PS.trajet,cam:PS.cam,ou:PS.ou,sommet:PS.sommet},ET:EJ,")
# ---------- 9. BOSS : un objet par chapitre, pour n'en garder que ce qui sert ----------
i=js.index("const LB0=LB,BOSS={");js=js[:i]+"const LB0=LB;\n"+js[i+len("const LB0=LB,BOSS={"):]
for n in range(1,7):
    x=('ch%d:(()=>{const LB=boite()'%n);k=js.index(x,i);js=js[:k]+('const BOSS_ch%d=(()=>{const LB=boite()'%n)+js[k+len(x):]
    if n>1:  # la virgule qui le séparait du précédent
        q=js.rindex(',',0,k);assert js[q:k].strip()==',',js[q:k];js=js[:q]+';'+js[q+1:]
k=js.index("...{NR,NO,DN,BL,K6}}})()};");js=js[:k]+"NR,NO,DN,BL,K6}})();"+js[k+len("...{NR,NO,DN,BL,K6}}})()};"):]
js=un(js,"...{GT}}})()","GT}})()")
js=re.sub(r'\bBOSS\.ch(\d)\b',r'BOSS_ch\1',js)
# ---------- 10. le poids : rien qui ne serve à la montée (sans rien changer à l'image) ----------
# les calques des planches ne se cuisent qu'au premier dessin (TARD, 08-images.js)
assert js.count('LB.cacheLayer(')>20;js=js.replace('LB.cacheLayer(','TARD(')
# les deux cuissons qui ne peuvent pas attendre : l'une lit un calque vidé juste après, l'autre (la barre du Désenchaîné) se dessine sous une autre matière que celle de sa création
js=un(js,"so=souv(A,C),","so=souv(A,C),_=so.width,")
js=un(js,"Q.barre=barre();","Q.barre=barre();Q.barre.width;")
# le faux canvas que chaque module croit être le sien : une taille et un contexte d'un pixel, pas 960 × 540
js=un(js,"const cv=document.createElement('canvas');cv.width=960;cv.height=540;return","const cv=document.createElement('div'),pt=document.createElement('canvas');pt.width=pt.height=1;cv.width=960;cv.height=540;cv.getContext=(...a)=>pt.getContext(...a);return")
# les réductions d'une salle peinte se rendent avec elle (IMAGES, 08-images.js) : elles restaient toutes les six en mémoire
js=un(js,"const MIP=new Map(),","const MIP=new WeakMap(),");js=un(js,"MIP.set(im,L=[im])","MIP.set(im,L=im.mips=[im])")
# un calque cuit au premier dessin garde les teintes de sa création, pas celles du moment où on le dessine : les deux changements de palette se déclarent à TARD
for v,x in (('o','p'),('S','TEINTE')):js=un(js,"R[k]=%s[k]}try{return f()}finally{for(const [R,k,v] of %s)R[k]=v}"%(x,v),"R[k]=%s[k]}TARD.pile.push(%s);try{return f()}finally{TARD.pile.pop();for(const [R,k,v] of %s)R[k]=v}"%(x,v,v))
for k in ('glace','arg'):  # les salles III et IV retentent encore une matière à l'intérieur
    js=un(js,"K6.R.%s=K4.R.%s=TEINTE.%s;try{return f()}finally{K6.R.%s=o;K4.R.%s=p}"%((k,)*5),"K6.R.%s=K4.R.%s=TEINTE.%s;TARD.pile.push([[K6.R,'%s',o],[K4.R,'%s',p]]);try{return f()}finally{TARD.pile.pop();K6.R.%s=o;K4.R.%s=p}"%((k,)*7))
js=un(js,"const m=K6.R.fer;K6.R.fer=r;f();K6.R.fer=m","const m=K6.R.fer;K6.R.fer=r;TARD.pile.push([[K6.R,'fer',m]]);f();TARD.pile.pop();K6.R.fer=m")   # la rouille du Désenchaîné
# les pièces que le Chapitre VI partage avec celui-ci : lues dans shared/, jamais recopiées
from c7_commun import commun
js=commun(js,'bras','coeur','coupe','membres')
out=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else pathlib.Path(tempfile.gettempdir())/'c7-montee-brut.js'
out.parent.mkdir(parents=True,exist_ok=True);out.write_text(js,encoding='utf-8');print('réuni :',len(js))
subprocess.run(['node',R/'tools/c7_arbre.js',out,C7/'src/js/10-montee.js',RACINES],check=True)
from c7_attaches import attaches  # anse, battant et crochet communs
q=C7/'src/js/10-montee.js';q.write_text(attaches(q.read_text(encoding='utf-8')),encoding='utf-8')
(C7/'images').mkdir(exist_ok=True)
for n in B:shutil.copyfile(MT/'cuites'/f'{n}.webp',C7/'images'/f'{n}.webp')
