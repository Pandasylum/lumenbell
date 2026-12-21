# Planche « Fonds et cinés du C3 » : le vrai Chapitre III construit (site/ch3/index.html) + decor2, perso2, cine2, planche.js.
# python3 build.py [dépôt] [sortie] [--cap]
import sys,pathlib,re
a=[x for x in sys.argv[1:] if not x.startswith('--')];cap='--cap' in sys.argv
R=pathlib.Path(a[0] if a else '/home/user/lumenbell');H=pathlib.Path(__file__).resolve().parent
s=(R/'site/ch3/index.html').read_text(encoding='utf-8')
def rep(x,y,n=1):
  global s
  assert s.count(x)==n,(x[:80],s.count(x));s=s.replace(x,y)
# le décor passe par DV2 quand « Après » est choisi
rep('draw:(c,t,o)=>DV.draw(c,t,o),front,','draw:(c,t,o)=>(NV.on?DV2:DV).draw(c,t,o),front:c=>NV.on?DV2.front(c):front(c),')
rep("BRG.ts=performance.now();DV.ring(a)}","BRG.ts=performance.now();DV.ring(a);DV2.ring(a)}")
# branche maîtresse : tons du nouveau décor
rep("const BRANCH=(()=>{const COL='#0a110d',","const BRANCH=(()=>{const COL={toString:()=>NV.on?DV2.pal().fg[0]:'#0a110d'},")
rep("const DEC=(()=>{\n","const NV={on:true};\nconst DEC=(()=>{\n")
# les scènes actuelles, avec leurs légendes et durées, pour l'« Avant » de la planche
rep("  return{\n    intro:LB.cine.create({key:'intro'","  return{_m:{intro:mkScenes('intro',intro),outro:mkScenes('outro',outro)},\n    intro:LB.cine.create({key:'intro'")
E='applyLang();LB.loop.add(loop);'
fs=['decor2.js','perso2.js','cine2.js','planche.js']
add='\n'.join((H/f).read_text(encoding='utf-8') for f in fs if (H/f).exists())
rep(E,add+'\n'+('window.__ev=s=>eval(s);' if cap else '')+E)
s=re.sub(r'<title>[^<]*</title>','<title>Planche · Fonds et cinématiques du Chapitre III</title>',s,count=1)
o=pathlib.Path(a[1] if len(a)>1 else H.parent/'c3-fonds-cines.html');o.write_text(s,encoding='utf-8');print(o,len(s))
