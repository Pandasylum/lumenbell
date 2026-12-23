# build.py racine sortie [--essai] : la planche « intro et outro du C3 », bâtie sur le vrai jeu ; rien de ce dossier ne va dans le jeu avant validation
import sys,pathlib,re
a=[x for x in sys.argv[1:] if not x.startswith('--')];R=pathlib.Path(a[0]);H=pathlib.Path(__file__).resolve().parent
s=(R/'site/ch3/index.html').read_text(encoding='utf-8')
def rep(x,y,n=1):
    global s
    assert s.count(x)==n,(x[:90],s.count(x));s=s.replace(x,y)
lire=lambda n:(H/n).read_text(encoding='utf-8') if (H/n).exists() else ''
# les plans d'aujourd'hui (AV) restent, les nouveaux (AP) remplacent ceux que cines.js redessine
rep("  return{\n    intro:LB.cine.create({key:'intro'",lire('cines.js')+"\n  return{_av:{intro,outro},_ap:typeof AP==='undefined'?{intro:[],outro:[]}:AP,_cap:CAP,\n    intro:LB.cine.create({key:'intro'")
exec(lire('accroches.py'))
jeu="""const JOUE=(c,film,n,lt,neuf)=>{const fn=(neuf&&CINE3._ap[film][n])||CINE3._av[film][n],d=CINE3_D[film][n],K=c.canvas.width/960;c.setTransform(K,0,0,K,0,0);c.clearRect(0,0,960,540);let acc=0;for(let i=0;i<n;i++)acc+=CINE3_D[film][i];fn(lt/d,acc+lt,lt,JOUE.st[film+n]||(JOUE.st[film+n]={}),c);const al=Math.max(0,Math.min(1,lt/.8,(d-lt)/.8));if(al<1){c.fillStyle='rgba(0,0,0,'+(1-al)+')';c.fillRect(0,0,960,540)}};JOUE.st={};
"""
rep('applyLang();LB.loop.add(loop);','applyLang();\n'+jeu+('window.__ev=s=>eval(s);' if '--essai' in sys.argv else lire('planche.js'))+'\n')
s=re.sub(r'<title>[^<]*</title>',"<title>Chapitre III · Intro et outro</title>",s,count=1)
o=pathlib.Path(a[1]);o.write_text(s,encoding='utf-8');print(o,len(s))
