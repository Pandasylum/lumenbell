#!/usr/bin/env python3
"""Planches des scènes du C6. Usage : python3 build.py decors|cines [sortie] [--sans-son]. Lit shared/js, kit4.js et les boss (src-c6-persos), ne les modifie pas."""
import re,sys,pathlib,base64
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2];q=sys.argv[1]
rd=lambda p:(R/p).read_text(encoding='utf-8');own=lambda f:(H/f).read_text(encoding='utf-8')
SH=['00-lb.js','08-lang.js','09-mem.js','16-hero.js','19-tisse.js','20-watcher.js','22-da-kit.js','23-fx-kit.js','24-cine.js','26-foudre.js','27-impact.js','27-contre.js','29-matiere.js','33-volume.js','33-bois.js','33-objets.js','33-laiton.js','33-bati.js','33-oeil.js','33-facade.js','33-tour5.js','33-lointains.js','35-charte.js']
so=pathlib.Path(next((a[8:] for a in sys.argv if a.startswith('--sorts=')),H.parent/'src-c6-sorts')).resolve();PE=so.parent/'src-c6-persos'
F=['docs/planches/src-c4-refonte/kit4.js']+[PE/f for f in ('kit6.js','blessures.js')]+[so/f for f in ('fente6.js','memoire6.js')]+['chapters/ch6-the-breach/src/js/12-oeil.js']+[PE/f for f in ('etoffes.js','vharos.js','nocthrys.js','monstre.js')]
js="const PL=(()=>{'use strict';\n"+''.join(('LB.mem={onLost(){},set(){},watch(){},keep(){},use(){},zero(){}};\n' if f.startswith('35') else '')+rd('shared/js/'+f)+'\n' for f in SH)+"LB.prep={actif:()=>false};LB.lang.cur='fr';LB.CH_COL[6]='#bb8bff';LB.CH_COL[7]='#ffffff';LB.motion={reduced:()=>false};LB.DA_T.max=60;LB.contre.tient=()=>null;LB.access=Object.assign({T:{},get:()=>false,voile:()=>1,foudre:()=>1},LB.access||{});\n"+rd(F[0])+'\n'+rd(F[1])+'\n'+own('chaine6.js')+'\n'+'\n'.join(rd(f) for f in F[2:])+'\n'+own('bati6.js')+'\n'+own('decors6.js')+'\n'+own('matiere6.js')+'\n'+own('profondeur6.js')+'\n'+own('doyen6.js')+'\n/*SORTS6*/\n'+''.join(own(f)+'\n' for f in {'decors':['scene.js'],'cines':['films.js','traction6.js','rue6.js','passages6.js','films6.js']}[q])+"\n})();\n"
# les outils des sorts du C6 (nouveaux corps, décors en volume, cassures, débris) : pris dans src-c6-sorts, jamais recopiés. --sorts=dossier s'ils sont ailleurs
sys.dont_write_bytecode=True;sys.path[:0]=[str(so),str(H)];import chaine6,retouches6,memoire6,selle6
bs=(so/'build.py').read_text(encoding='utf-8');L=[f for f in re.findall(r"H/'([A-Za-z0-9]+\.js)'",bs[bs.index('F=['):bs.index('OUTILS=')]) if f not in ('fente6.js','memoire6.js')];rs=lambda f:(so/f).read_text(encoding='utf-8')
ph=lambda k,o:f"const P{k}=(()=>{{{rs(f'p{k}.js').rsplit('return planche(',1)[0]}return{{{o}}}}})();"
# la rue de l'intro : les mêmes maisons à volume que la phase I (toits6.js), dans une autre fuite et avec une autre liste
t6=rs('toits6.js');a_='const T6=(()=>{const {mur,chem,maison}=B6,PX=D6.PX,HO=D6.HO,AI=D6.AI,LAT=(452-330)/.21,FO=900,H0=122,';assert a_ in t6;t6=t6.replace(a_,'const T6R=(PX,HO,LAT,H0,RUE)=>{const {mur,chem,maison}=B6,AI=D6.AI,FO=900,')
i=t6.index(' RUE=[[1152');j=t6.index('\n',i);t6=t6[:i]+t6[j+1:];i=t6.index(' /* sous la couronne des tours');j=t6.index('\n',i);t6=t6[:i]+'}'+t6[j:];i=t6.index('\nfunction rue(c,arr)');t6=t6[:i]+'\nreturn{RUE,rempart,q3,longue,pignon}};';t6=t6[t6.index('const T6R'):]
js=js.replace('/*SORTS6*/',rd('shared/js/39-vortex.js')+"\nconst S6=(()=>{"+'\n'.join(map(rs,L))+'\n'+t6+'\n'+ph(3,'geoN,geoM,decB,bossN,bossM,recM,brisO,cristal,VI,JO')+'\n'+ph(2,'R1,initECL,bloc,blocs')+"\nreturn{piste,init(){blocs();brasInit();P2.initECL();RS.init();DN.init();FACE6.init();VD.init()},RS,VD,DN,NR,MR,FACE6,VOL6,VD6,RU6,T6,T6R,FAC6,fenteCiel,creuxCiel,coudeB,vieDe,spasme,lent,dalleO,morceau,...P2,...P3,entaille,brise6,decorCasse_,restes6,usure6,LAMPE_B,USURE_ROI,USURE_M,PORTE_L,LUMIERES_F,BRAS_F,CHAINES_F,BRECHE_J,carcasse:VD.carcasse,gerbe3,versNous,surLuiF,feuSol}})(),{fenteCiel,creuxCiel,coudeB,T6,RU6,DN}=S6;",1)
# le vantail arraché n'est plus peint dans les ruines : decors6.js le fait flotter (F.va)
a_='pose(c,solide(180,240,50,190,van,11,5,\'#120a1c\',.72),262,404,-.42)}';assert js.count(a_)==1;js=js.replace(a_,'F.va=solide(180,240,50,190,van,11,5,\'#120a1c\',.72)}')
# les fentes du ciel partent du dedans de la déchirure : sinon, quand elle se resserre, leur pied reste en l'air
a_='O=[L[0][0]*.86,L[0][1]*.86]';assert js.count(a_)==1;js=js.replace(a_,'O=[L[0][0]*.5,L[0][1]*.5]')
# et celle de droite descend : couchée, elle coiffait le Roi au plan 13
a_='[[84,20],[116,10],[132,30],[168,22]]';assert js.count(a_)==1;js=js.replace(a_,'[[84,20],[110,46],[124,80],[150,98]]')
assert js.count('meche,manche,LANG}')==1;js=js.replace('meche,manche,LANG}','meche,manche,marques,suit,LANG}')
# deux prises dans leur Roi, pour traction6.js : les pieds posés où la scène les veut, et la chaîne entre la cuirasse et les bras
for a_,b_ in [('const appuis=(P,py)=>{','const appuis=(P,py)=>{if(P.pieds)return{av:[-P.pieds[0][0]-P.x,-py-CH-P.pieds[0][1]],ar:[P.pieds[1][0]-P.x,-py-CH-P.pieds[1][1]]};'),('if(o.dev)brasL();pose(c,V.gorg,0,b);','if(o.av){c.save();c.setTransform(M0);o.av(c,G);c.restore()}if(o.dev)brasL();pose(c,V.gorg,0,b);')]:assert js.count(a_)==1,a_;js=js.replace(a_,b_)
a_='if(k>.15)for(let i=0;i<3;i++)tent(c,H2[0]-4';assert js.count(a_)>=1;js=js.replace(a_,a_.replace('k>.15','k>.15&&!P.pieds'))# à la traction, rien ne pend de son poignet
# et ses deux mains : celles de traction6.js, qui s'ouvrent et se ferment vraiment
for a_,b_ in [('if(P.p2>.5)poing(c,H2[0],H2[1],a,1,','if(P.mL)P.mL(c,H2[0],H2[1],a);else if(P.p2>.5)poing(c,H2[0],H2[1],a,1,'),('if(o.main===1)main(c,H[0],H[1],a+poignet(P.a1||0),1,','if(P.mN)P.mN(c,H[0],H[1],a);else if(o.main===1)main(c,H[0],H[1],a+poignet(P.a1||0),1,')]:assert js.count(a_)==1,a_;js=js.replace(a_,b_)
# la chute du dragon, validée : mêmes gestes, mais le corps des sorts (poitrail profond, omoplate, vraies pattes arrière pliées)
i_=js.index("  /* cuisse : deux pas en arrière */{const xh=");j_=js.index("\n",i_);js=js[:i_]+"  ARR(0);"+js[j_:]
for a_,b_ in [("membre(c,Q.patte2,[-34,-184+b*.4],F,pend);pose(c,Q.corps,0,b);plaieF(c,b,t);","""/* pattes arrière : deux pas en arrière, puis elles plient sous le poids */const ARR=far=>{const d=far?.16:0,f0=far?691:739,lv=16*Math.sin(Math.PI*cl((u-.4-d)/.4))+16*Math.sin(Math.PI*cl((u-1.25-d)/.35)),x=kf(u,[[.4+d,f0],[.8+d,f0+50],[1.25+d,f0+50],[C.pose+.1+d,f0+140],[C.plie+.1,f0+140],[C.poitrail+.3,far?892:938.500]]),h=loc(x,G-kf(u,[[C.plie,5],[C.poitrail,7.400]])-lv),H=far?DN.HL:DN.HA,z=kf(u,[[C.plie,0],[C.poitrail,1,'g']]);DN.arriere(c,[H[0]+(far?4:0)*z,H[1]+b*.4*(1-z)+(far?18:14)*z],h,far,.15*z)};ARR(1);membre(c,Q.patte2,[-34,-184+b*.4],F,pend);pose(c,DN.Q.corps,0,b);plaieF(c,b,t);"""),("  membre(c,Q.patte,[38,-180+b*.4],N,pend*.9);","  membre(c,Q.patte,[38,-180+b*.4],N,pend*.9);pose(c,DN.Q.epaule,kf(u,[[C.plie,40],[C.poitrail,36]]),-184+b*.6,kf(u,[[C.plie,0],[C.poitrail,.1]]));")]:assert js.count(a_)==1,(js.count(a_),a_);js=js.replace(a_,b_)
# les mêmes retouches que les planches de sorts, un seul dessin de chaîne, les blessures gardées, l'aile devant la cape
js=selle6.poser(memoire6.poser(chaine6.poser(retouches6.poser(js))))
# le dernier contre de chaque phase : les planches de sorts elles-mêmes, chacune dans sa bulle
if q=='cines':
    import subprocess,tempfile
    ul=[]
    for n in '123':
        with tempfile.TemporaryDirectory() as d:
            t_=pathlib.Path(d)/'s.html';subprocess.check_call([sys.executable,str(so/'build.py'),n,str(t_)],stdout=subprocess.DEVNULL);x=t_.read_text(encoding='utf-8')
        i=x.index("const PL=(()=>{'use strict'");j=x.index('\n(()=>{const $=',i);ul.append('(()=>{'+x[i:j]+'\nreturn PL})()')
    js='const UL=[null,'+',\n'.join(ul)+'];\n'+js
# aucun réglage de combat dans une cinématique : le spasme de vie6.js y passait pour un tic (Kevin, 25 déc. : « Il a des spasmes ? »)
a_='const spasme=(t,per,g)=>{';assert js.count(a_)>=1;js=js.replace(a_,a_+'return 0;') if q=='cines' else js
# les pans qui flottent dans la brèche ont l'épaisseur d'un mur
for a_,b_ in [('120,90,-9,9,S_','120,90,-22,15,S_'),('90,220,9,6,S_','90,220,15,9,S_'),("120,90,7,8,'","120,90,24,17,'"),("70,70,-6,7,'","70,70,-17,13,'"),('70,70,-6,7,S_','70,70,-14,11,S_')]:assert js.count(a_)>=1,a_;js=js.replace(a_,b_)
# --net=2.2 : calques cuits plus fins, pour filmer (filmer.js) ; trop lourd pour un téléphone
net=next((a[6:] for a in sys.argv if a.startswith('--net=')),None)
if net:a_='const k=o.k||LB.dpr,rd';assert js.count(a_) in (1,4);js=js.replace(a_,f'const k=(o.k||LB.dpr)*{float(net)},rd')
# décors : au téléphone le jeu cuit à 1,5 ; une planche se regarde en grand sur un écran dense, donc plus fin
if q=='decors':
    for a_,b_ in [("LB.lang.cur='fr';","LB.lang.cur='fr';LB.dpr=Math.min(2.25,Math.max(1,window.devicePixelRatio||1));"),('Math.min(LB.dpr,k||1.500)','Math.min(LB.dpr,k||2.25)')]:assert js.count(a_)==1,a_;js=js.replace(a_,b_)
arg=[a for a in sys.argv[2:] if not a.startswith('--')];out=pathlib.Path(arg[0]) if arg else H.parent/f'c6-{q}.html'
# musiques validées (tools/son/ch6/jeu) et bruits du jeu (shared/sounds) que films6.js cite
son='{}'
if q=='cines' and '--sans-son' not in sys.argv:
    b=lambda p:'data:audio/mpeg;base64,'+base64.b64encode(p.read_bytes()).decode();x=own('films6.js');x=x[x.index('const FO='):x.index('const sons=')]
    son='{'+','.join('"%s":"%s"'%z for z in [('m-'+f.stem[len('musique-c6-cine-'):],b(f)) for f in sorted((R/'tools/son/ch6/jeu').glob('musique-c6-cine-*.mp3'))]+[(n,b(R/'shared/sounds'/(n+'.mp3'))) for n in sorted(set(re.findall(r"\['([a-z0-9-]+)',",x))-{'m-'})]+[(f.stem,b(f)) for f in sorted((H/'voix').glob('v-*.mp3'))])+'}'
out.write_text(own(f'{q}.html').replace('/*FONTS*/',rd('build/fonts.css')).replace('/*JS*/',js,1).replace('/*SON*/{}',son,1),encoding='utf-8');print(out,out.stat().st_size)
