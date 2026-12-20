import sys,shutil,os
src,dst=sys.argv[1],sys.argv[2]
if os.path.exists(dst): shutil.rmtree(dst)
shutil.copytree(src,dst)
p=dst+'/ch3/index.html';s=open(p).read()
def R(a,b):
    global s
    assert s.count(a)==1,(a[:60],s.count(a));s=s.replace(a,b)
R("decor(X,W,H,t,BRANCH.broken()?{branch:BRANCH.back}:{});","if(!window.__no.decor)decor(X,W,H,t,BRANCH.broken()?{branch:BRANCH.back}:{});")
R("egareG({t,k:E.k,","if(!window.__no.eg)egareG({t,k:E.k,")
R("const R=CH.draw(X,o);","const R=window.__no.chef?{}:CH.draw(X,o);")
R("const L=drawHero(t);\n  if(play){drawGesture(t)}","const L=window.__no.hero?null:drawHero(t);\n  if(play){drawGesture(t)}")
s=s.replace("<script>","<script>window.__no={};",1)
open(p,'w').write(s)
