# Planche « décors élargis » : site/chN/index.html (PR 406, paysage v4 = Avant) + wide.js (ailes) + props-chN.js + bar.js.
# Usage : python3 build.py ch1|ch2|ch3 [dépôt] [sortie]
import sys,pathlib
ch=sys.argv[1];R=pathlib.Path(sys.argv[2] if len(sys.argv)>2 else '/home/user/lumenbell');H=pathlib.Path(__file__).parent
s=(R/'site'/ch/'index.html').read_text(encoding='utf-8')
k='LB.COMMON=[';assert s.count(k)>=1
css=(H/'wide.css').read_text(encoding='utf-8')
js=(H/'wide.js').read_text(encoding='utf-8')
for f in ['props-'+ch+'.js','bar.js']:
  p=H/f
  if p.exists():js+='\n'+p.read_text(encoding='utf-8')
js+="\n(function(){const st=document.createElement('style');st.textContent='@media (max-height:520px) and (orientation:landscape){'+"+repr(css)+"+'}';document.head.appendChild(st)})();\n"
s=s.replace(k,js+k,1)
if ch=='ch3':
  for x,y in [("if(!B||B.width!==c.width||B.height!==c.height){B=T._B=document.createElement('canvas');B.width=c.width;B.height=c.height}","if(!B||B.width!==AIL.rw(c)||B.height!==c.height){B=T._B=document.createElement('canvas');B.width=AIL.rw(c);B.height=c.height}"),
              ("g.drawImage(c,0,0);X.save();X.setTransform(1,0,0,1,0,0);X.clearRect(0,0,c.width,c.height);X.restore()","g.drawImage(c,0,0);X.save();AIL.raw(X);X.clearRect(0,0,AIL.rw(c),c.height);X.restore()"),
              ("volEnd(X){X.save();X.setTransform(1,0,0,1,0,0);","volEnd(X){X.save();AIL.raw(X);")]:
    assert s.count(x)==1,x;s=s.replace(x,y)
if ch=='ch2':   # tampon des tentacules de l'Ancien (personnage) : jamais prolongé
  x="TENT=LB.cacheLayer(W,H,()=>{},{k:sc});";assert s.count(x)==1;s=s.replace(x,"{TENT=LB.cacheLayer(W,H,()=>{},{k:sc});AIL.DEC.delete(TENT);TENT.__actor=1}")
s=s.replace('<title>','<title>Planche · Décors élargis · ',1)
o=pathlib.Path(sys.argv[3] if len(sys.argv)>3 else H.parent/('decors-larges-'+ch+'.html'));o.write_text(s,encoding='utf-8');print(o,len(s))
