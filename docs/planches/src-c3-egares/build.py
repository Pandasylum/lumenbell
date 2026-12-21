import sys,pathlib
H=pathlib.Path(__file__).resolve().parent
R=pathlib.Path(sys.argv[1]);out=sys.argv[2];cap='--cap' in sys.argv
s=(R/'site/ch3/index.html').read_text(encoding='utf-8')
A='applyLang();LB.loop.add(loop);';assert s.count(A)==1
R0='const egareG=FIN.egare;';assert s.count(R0)==1;s=s.replace(R0,'let egareG=FIN.egare;')
def rep(x,y,n=1):
  global s
  assert s.count(x)==n,(x[:80],s.count(x));s=s.replace(x,y)
# fond proposé (fil « Refaire les fonds et cinés du C3 ») : DV2 remplace DV quand NV.on
rep('draw:(c,t,o)=>DV.draw(c,t,o),front,','draw:(c,t,o)=>(NV.on?DV2:DV).draw(c,t,o),front:c=>NV.on?DV2.front(c):front(c),')
rep("BRG.ts=performance.now();DV.ring(a)}","BRG.ts=performance.now();DV.ring(a);DV2.ring(a)}")
rep("const BRANCH=(()=>{const COL='#0a110d',","const BRANCH=(()=>{const COL={toString:()=>NV.on?DV2.pal().fg[0]:'#0a110d'},")
rep("const DEC=(()=>{\n","const NV={on:true};\nconst DEC=(()=>{\n")
files=['decor2.js','eg.js']+[f for f in ['vil.js','sorts.js','jeu.js'] if (H/f).exists()]+([] if '--nobar' in sys.argv or not (H/'bar.js').exists() else ['bar.js'])
add='\n'.join((H/f).read_text(encoding='utf-8') for f in files)
if cap:add+='\n'+(H/'sheet.js').read_text(encoding='utf-8')+'\nwindow.__ev=s=>eval(s);'
s=s.replace(A,add+'\n'+('applyLang();' if '--noloop' in sys.argv else A))
import re
s=re.sub(r'<title>[^<]*</title>','<title>Planche · Les égarés redessinés</title>',s,count=1)
pathlib.Path(out).write_text(s,encoding='utf-8');print(out,len(s))
