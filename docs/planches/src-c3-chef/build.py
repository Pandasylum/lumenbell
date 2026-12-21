# Planche « le chef aux ramures » (C3, phase II) : le vrai Chapitre III construit (site/ch3/index.html) + le nouveau dessin.
# fin.js entre dans FIN (le chef), d2.js entre dans D2 (masse, sorts, contres), bar.js = le bandeau. Rien du dépôt n'est modifié.
# Usage : python3 build.py [dépôt] [sortie] [--cap]   (--cap : __ev pour filmer, jamais dans la planche livrée)
import sys,pathlib,re
a=[x for x in sys.argv[1:] if not x.startswith('--')];cap='--cap' in sys.argv
R=pathlib.Path(a[0] if a else '/home/user/lumenbell');H=pathlib.Path(__file__).resolve().parent
s=(R/'site/ch3/index.html').read_text(encoding='utf-8')
def rep(x,y,n=1):
  global s
  assert s.count(x)==n,(x[:90],s.count(x));s=s.replace(x,y)
def rd(f):
  p=H/f;return p.read_text(encoding='utf-8') if p.exists() else ''
rep('const FIN=(()=>{','const NV={on:true};\nconst FIN=(()=>{')
rep('return{PCE,egare,chef,webRim,',rd('fin.js')+'\n  return{PCE,egare,chef:(c,o,I)=>NV.on&&NV.chef?NV.chef(c,o,I):chef(c,o,I),webRim,')
exec(rd('patch.py'))
i=s.index('const D2=(()=>{');j=s.index('return{draw,IDLE,PO,lp,loc,ctrTime',i)
s=s[:j]+rd('d2.js')+'\n'+rd('arm.js')+'\n'+rd('entree.js')+'\n'+rd('vortex.js')+'\n'+s[j:]
END='applyLang();LB.loop.add(loop);'
# les égarés redessinés (fil « Redessiner les égarés du C3 »), lus tels quels ; renommés EGR (EG existe déjà dans D2)
e=(H.parent/'src-c3-egares'/'eg.js').read_text(encoding='utf-8');e=re.sub(r'\bEG\b','EGR',e);e=e.replace("uses:['p1']","uses:['p1','p2']")
J='const LJ2=ligne(q.hk,q.g2,q.a2,.3);membre(';e=e.replace(J,'const LJ2=ligne(q.hk,q.g2,q.a2,.3);if(!o.sj)membre(')
# en rage, dans la masse : la sève ne court que dans une racine sur deux de chaque égaré (o.sv)
J='if(rg>.03){const a=c.globalAlpha;c.globalAlpha=a*rg*bat;pose(\'V\'';e=e.replace(J,J.replace('rg>.03','rg>.03&&!(o.sv&&i%2)'))
# le nouveau fond du C3 (fil « Refaire les fonds et cinés du C3 »), lu tel quel : bouton « Fond »
NFD=H.parent/'src-c3-fonds-cines';dec='\n'.join(re.sub(r'\bNV\b','NF',(NFD/f).read_text(encoding='utf-8')) for f in ['decor2.js','perso2.js'])
rep('const NV={on:true};','const NV={on:true},NF={neuf:true,get on(){return NV.on&&NF.neuf}};')
rep('draw:(c,t,o)=>DV.draw(c,t,o),front,','draw:(c,t,o)=>(NF.on?DV2:DV).draw(c,t,o),front:c=>NF.on?DV2.front(c):front(c),')
rep("BRG.ts=performance.now();DV.ring(a)}","BRG.ts=performance.now();DV.ring(a);DV2.ring(a)}")
rep("const BRANCH=(()=>{const COL='#0a110d',","const BRANCH=(()=>{const COL={toString:()=>NF.on?DV2.pal().fg[0]:'#0a110d'},")
rep(END,dec+'\n'+e+'\n'+'\n'+rd('bar.js')+'\n'+('window.__ev=s=>eval(s);' if cap else '')+END)
s=re.sub(r'<title>[^<]*</title>','<title>Planche · Le chef aux ramures</title>',s,count=1)
o=pathlib.Path(a[1] if len(a)>1 else H.parent/'c3-chef-ramures.html');o.write_text(s,encoding='utf-8');print(o,len(s))
