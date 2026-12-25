#!/usr/bin/env python3
"""Planches des scènes du C6. Usage : python3 build.py decors|cines [sortie] [--sans-son]. Lit shared/js, kit4.js et les boss (src-c6-persos), ne les modifie pas."""
import re,sys,pathlib,base64
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2];q=sys.argv[1]
rd=lambda p:(R/p).read_text(encoding='utf-8');own=lambda f:(H/f).read_text(encoding='utf-8')
SH=['00-lb.js','08-lang.js','16-hero.js','20-watcher.js','22-da-kit.js','23-fx-kit.js','24-cine.js','26-foudre.js','27-impact.js','27-contre.js','33-volume.js','35-charte.js']
PE=next((pathlib.Path(a[8:]).resolve().parent/'src-c6-persos' for a in sys.argv if a.startswith('--sorts=')),H.parent/'src-c6-persos')
F=['docs/planches/src-c4-refonte/kit4.js']+[PE/f for f in ('kit6.js','blessures.js','etoffes.js','vharos.js','nocthrys.js','monstre.js')]
js="const PL=(()=>{'use strict';\n"+''.join(('LB.mem={onLost(){},set(){},watch(){},keep(){},use(){}};\n' if f.startswith('35') else '')+rd('shared/js/'+f)+'\n' for f in SH)+"LB.prep={actif:()=>false};LB.lang.cur='fr';LB.CH_COL[6]='#bb8bff';LB.CH_COL[7]='#ffffff';LB.motion={reduced:()=>false};LB.DA_T.max=60;LB.contre.tient=()=>null;LB.access=Object.assign({T:{},get:()=>false,voile:()=>1,foudre:()=>1},LB.access||{});\n"+rd(F[0])+'\n'+rd(F[1])+'\n'+own('chaine6.js')+'\n'+'\n'.join(rd(f) for f in F[2:])+'\n'+own('bati6.js')+'\n'+own('decors6.js')+'\n'+own('matiere6.js')+'\n'+own('profondeur6.js')+'\n'+own('doyen6.js')+'\n'+'/*SORTS6*/\n'+''.join(own(f)+'\n' for f in {'decors':['scene.js'],'cines':['films.js','films6.js']}[q])+"\n})();\n"
# le dernier contre de chaque phase : planches de sorts du C6 (src-c6-sorts, branche claude/project-thread-7zkf9c tant qu'elle n'est pas fusionnée), chacune dans sa bulle. --sorts=dossier si elles sont ailleurs
if q=='cines':
    import subprocess,tempfile
    so=pathlib.Path(next((a[8:] for a in sys.argv if a.startswith('--sorts=')),H.parent/'src-c6-sorts'));ul=[]
    for n in '123':
        with tempfile.TemporaryDirectory() as d:
            t_=pathlib.Path(d)/'s.html';subprocess.check_call([sys.executable,str(so/'build.py'),n,str(t_)],stdout=subprocess.DEVNULL);x=t_.read_text(encoding='utf-8')
        i=x.index("const PL=(()=>{'use strict'");j=x.index('\n(()=>{const $=',i);kt=rd(F[1]);assert x.count(kt)==1;x=x.replace(kt,kt+'\n'+own('chaine6.js'));i=x.index("const PL=(()=>{'use strict'");j=x.index('\n(()=>{const $=',i);ul.append('(()=>{'+x[i:j]+'\nreturn PL})()')
    # leurs outils (cassures, usure des boss, décor abîmé, débris, lanterne éclatée), sur nos boss et nos décors à nous : pris dans les planches de sorts, jamais recopiés
    bs=(so/'build.py').read_text(encoding='utf-8');L=[so/f for f in re.findall(r"H/'([a-z0-9]+\.js)'",bs[bs.index('F=['):bs.index('OUTILS=')])];rs=lambda f:f.read_text(encoding='utf-8')
    ph=lambda k,o:f"const P{k}=(()=>{{{rs(so/f'p{k}.js').rsplit('return planche(',1)[0]}return{{{o}}}}})();"
    js=js.replace('/*SORTS6*/',rd('shared/js/39-vortex.js')+"\nconst S6=(()=>{"+'\n'.join(map(rs,L))+'\n'+ph(3,'geoN,geoM,decB,bossN,bossM,recM,brisO,cristal,VI,JO')+'\n'+ph(2,'R1,initECL,bloc,blocs')+"\nreturn{init(){P2.blocs();P2.initECL()},...P2,...P3,entaille,brise6,decorCasse_,restes6,usure6,LAMPE_B,USURE_ROI,USURE_M,PORTE_L,LUMIERES_F,BRAS_F,CHAINES_F,BRECHE_J,carcasse:VD.carcasse,gerbe3,surLuiF,feuSol}})();",1)
    assert js.count('meche,manche,LANG}')==1;js=js.replace('meche,manche,LANG}','meche,manche,marques,suit,LANG}')
    js='const UL=[null,'+',\n'.join(ul)+'];\n'+js
# un seul dessin de chaîne partout
import chaine6;js=chaine6.poser(js)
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
    son='{'+','.join('"%s":"%s"'%z for z in [('m-'+f.stem[len('musique-c6-cine-'):],b(f)) for f in sorted((R/'tools/son/ch6/jeu').glob('musique-c6-cine-*.mp3'))]+[(n,b(R/'shared/sounds'/(n+'.mp3'))) for n in sorted(set(re.findall(r"\['([a-z0-9-]+)',",x))-{'m-'})])+'}'
out.write_text(own(f'{q}.html').replace('/*FONTS*/',rd('build/fonts.css')).replace('/*JS*/',js,1).replace('/*SON*/{}',son,1),encoding='utf-8');print(out,out.stat().st_size)
