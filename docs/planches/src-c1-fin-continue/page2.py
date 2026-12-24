import sys
sys.argv=['page.py','/tmp/w/apres.html','/tmp/w/extra.js']
s0=open('/tmp/w/page.py').read();exec(s0)
p='/tmp/w/apres.html';s=open(p).read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);s=s.replace(a,b)
r("function draw(c,t){build();pose(c,L.ciel);sky(c,t);pose(c,L.loin);mer(c,t);const Q=K.recul;","function draw(c,t){build();if(!BEL3.sansFond){pose(c,L.ciel);sky(c,t);pose(c,L.loin);mer(c,t)}const Q=K.recul;")
r("function plans(c,t,entre){build();pose(c,L.ciel);pose(c,L.loin);mer(c,t);","function plans(c,t,entre){build();pose(c,L.ciel);if(BEL3.avecCiel)sky(c,t);pose(c,L.loin);mer(c,t);")
r("pose(c,L.bas1);entre();pose(c,L.bas2)}","c.save();if(BEL3.basA!=null)c.translate(0,18*(1-BEL3.basA));pose(c,L.bas1);entre();pose(c,L.bas2);c.restore()}")
i=s.index("9. le glas, les tours");a="c.restore();BEL3.neige(c,tm);BEL3.vig(c);";j=s.index(a,i);s=s[:j]+"c.restore();if(BEL3.sansFond)return;"+s[j+12:]
r("  FINCINE.FENETRES.forEach(({x,y,k},i)=>{const a=T.glas","  if(!BEL3.sansFond)FINCINE.FENETRES.forEach(({x,y,k},i)=>{if(BEL3.sansCache&&x>520&&x<860)return;const a=T.glas")
r("return{/* court","return{scene,/* court")
r("  return LB.cine.create({key:'outro'","  window.__O={PLANS,SC,statue};return LB.cine.create({key:'outro'")
r("const z=1.06-.06*ez(u/3.8);c.translate(480,300+DY3)","const z=BEL3.avecCiel?1:1.06-.06*ez(u/3.8);c.translate(480,300+DY3)")
r("c.save();c.translate(0,DY3);phareNoye(c);c.restore()});","c.save();if(BEL3.phA!=null)c.translate(0,150*(1-BEL3.phA));c.translate(0,DY3);phareNoye(c);c.restore()});")
r("c.restore();air(c,t)}\n\n/* ---- plan 3","c.restore();if(!BEL3.avecCiel)air(c,t)}\n\n/* ---- plan 3")
r("return {render,bake,anneau,FENETRES}","return {render,bake,anneau,FENETRES,large}")
s=s.replace("if(BEL3.sansFond)return;","if(BEL3.sansFond||BEL3.sansAir)return;")
r("fige&&fige.dpr===dpr","fige&&fige.dpr===dpr&&fige.kz===BEL3.kz")
r("else fige={g,dpr};","else fige={g,dpr,kz:BEL3.kz};")
r("  L1=toile(L1,k);const x=","  if(u<1)fige=null;L1=toile(L1,k);const x=")
r("const k=dpr*1.06,chaud","const k=dpr*(BEL3.kz||1.06),chaud")
r("FINCINE.anneau(c,Wd(g.loin))","FINCINE.anneau(c,BEL3.main=Wd(g.loin))")
open(p,'w').write(s)
