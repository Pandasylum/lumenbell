# Planche « boutons et textes » : le vrai jeu (site/) sur les nouveaux décors de menu (src-hub-menus), avec la charte glissée par-dessus (avant / après).
# Usage : python3 build.py <dépôt> <dossier des pages> [planche.html]. Lit le dépôt, ne l'écrit pas.
import sys,pathlib,subprocess,base64,gzip,json,re
H=pathlib.Path(__file__).resolve().parent;R=pathlib.Path(sys.argv[1]);O=pathlib.Path(sys.argv[2]);rd=lambda f:(H/f).read_text(encoding='utf-8')
subprocess.run([sys.executable,str(H.parent/'src-hub-menus'/'build.py'),str(R),str(O)],check=True,stdout=subprocess.DEVNULL)
def rep(s,a,b,k=1):
    assert s.count(a)==k,(s.count(a),a[:90]);return s.replace(a,b)
TAB=rd('tableau.js')+'\n'
UI=rd('charte.js')+'\n'+rd('style.js')+'\n'+rd('effets.js')+'\n'
FIN='UK.monte(%d);UK.set(!window.__avantUK);'
END={1:'LB.loop.add(frame);\n})();',2:'S.d=DIFFS.normal;S.phase=2;applyLang();LB.loop.add(loop);',3:'applyLang();LB.loop.add(loop);'}
P={}
s=(O/'index.html').read_text(encoding='utf-8')
P['hub']=rep(s,'PLN.hub={etat(k)','window.UKHUB={open:n=>open(n),close:()=>close(false),settings:v=>settings(v),tuto:v=>tuto(v),feats:v=>feats(v)};'+UI+TAB+FIN%0+'PLN.hub={etat(k)')
for n in (1,2,3):
    s=(O/f'ch{n}/index.html').read_text(encoding='utf-8')
    # les boutons du menu mènent aux écrans de la planche : on retire le blocage de la planche des décors
    s=re.sub(r"addEventListener\('click',e=>\{const b=e\.target\.closest&&e\.target\.closest\('#menu button,#menu a'\).*?\},true\);",'',s,count=1,flags=re.S)
    F={f.stem[-1]:'data:image/jpeg;base64,'+base64.b64encode(f.read_bytes()).decode() for f in (H/'fonds').glob(f'fond-{n}-*.jpg')}
    x='window.__FONDS='+json.dumps(F)+';window.__ev=s=>eval(s);window.__T='+rd('temps.json').strip()+';\n'+UI+FIN%n+'\n'
    if n==2:x+='{const t0=title;title=(t,a,eye,name,col,ncol)=>UK.on?UK.phase(ctx,t-a,eye,name,2):t0(t,a,eye,name,col,ncol)}\n'+rd('c2.js')
    a,b=END[n],''
    P[f'ch{n}']=rep(s,a,x+rd('pilote.js')+'\n'+a)
for k,v in P.items():
    d=O/('index.html' if k=='hub' else k+'/index.html');d.write_text(v,encoding='utf-8');print(k,len(v))
if len(sys.argv)>3:
    z={k:base64.b64encode(gzip.compress(v.encode(),9)).decode() for k,v in P.items()}
    out=rep(rd('planche.html'),'/*PAGES*/','const PAGES='+json.dumps(z)+';');pathlib.Path(sys.argv[3]).write_text(out,encoding='utf-8');print(sys.argv[3],len(out))
