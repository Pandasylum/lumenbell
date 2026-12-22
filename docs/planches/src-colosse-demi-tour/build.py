# Demi-tour du Colosse (C1, phase III) : la vraie page du C1 (site/ch1/index.html) avec le nouveau demi-tour glissé dedans.
# Usage : python3 build.py <dépôt> <page.html> [planche.html]. Lit le dépôt, ne l'écrit pas. window.__AV = 1 : après, 0 : avant.
import sys,pathlib
H=pathlib.Path(__file__).resolve().parent;R=pathlib.Path(sys.argv[1]);rd=lambda f:(H/f).read_text(encoding='utf-8')
s=(R/'site/ch1/index.html').read_text(encoding='utf-8')
def sub(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
sub('LB.loop.add(frame);\n})();\n</script>','window.__ev=x=>eval(x);\nLB.loop.add(frame);\n})();\n</script>')
# --- 26-boss-body.js
sub("const TAU=6.283185307179586,PC=new Map(),P=d=>{let p=PC.get(d);","let WX=null,SANSC=false;   /* largeur en cours (demi-tour) : les tracés d'une pièce sont élargis vers la face avant d'être peints */\n  const wr=d=>d.replace(/([A-Za-z])([^A-Za-z]*)/g,(z,k,r)=>{if(!'MLCQH'.includes(k))return z;let i=0;return k+(r.match(/-?\\d*\\.?\\d+/g)||[]).map(v=>k==='H'||i++%2===0?+WX(+v).toFixed(2):v).join(' ')});\n  const TAU=6.283185307179586,PC=new Map(),P=d=>{if(WX)return new Path2D(wr(d));let p=PC.get(d);")
sub("function pc(c,d,fill,plans,o){o=o||{};const p=P(d);","function pc(c,d,fill,plans,o){o=o||{};const p=P(d);if(WX)d=wr(d);")
sub("    corne(c,COR_P,17.5,8,brise?.3:0);","    if(!SANSC)corne(c,COR_P,17.5,8,brise?.3:0);")
sub("  function core(c,o,g,sil){if(o.dos)",rd('tour.js')+"  function core(c,o,g,sil){if(o.tour){while(cuireTour());return tourCore(c,o,g,sil)}if(o.dos)")
sub("return{draw,ailes,aileV,","return{cuireTour,draw,ailes,aileV,")
sub("c.scale(sd,1);c.rotate(.14+bat*.8+","c.scale(sd,1);c.rotate((w.dis||0)*sd+.14+bat*.8+")
# --- 46-p3-boss.js
sub("function col3Queue(a,base,ob){",rd('p3.js')+"function col3Queue(a,base,ob){")
sub("  o.Z=Z;return o;","  if(window.__AV!==0){const T=col3Tour(Z,t);o.nl=o.fl=0;o.qP=o.qD=null;o.dos=0;o.face=1;o.etr=1;o.tour=null;\n    if(t>Z.P0+Q3D.tete[0]&&t<Z.R0+.4){T.q=col3TourQ(Z,t,R.bx+C3X+o.dx,o.lean);o.tour=T;o.ld=-T.b*o.lean}else if(t<Z.P0+.1)o.qP=col3TourQ(Z,t,R.bx+C3X+o.dx,o.lean)}\n  o.Z=Z;return o;")
# --- 48-p3-render.js
sub("const rig=COLOSSE.draw(ctx,{griffe:o.griffe||0,","const rig=COLOSSE.draw(ctx,{tour:o.tour||null,griffe:o.griffe||0,")
sub("COLOSSE.ailes(ctx,o,{bat:","COLOSSE.ailes(ctx,o.tour?{...o,lean:o.ld}:o,{dis:o.tour?res3D(o.tour.v):0,bat:")
sub("function drawBoss3(){","/* les ailes traînent derrière le buste qui tourne */\nconst res3D=v=>Math.max(-.3,Math.min(.3,-v*.035*Q3D.ailes));\nfunction drawBoss3(){")
pathlib.Path(sys.argv[2]).write_text(s,encoding='utf-8');print(len(s))
if len(sys.argv)>3:   # planche avant / après
    import re
    pre="<script>window.__raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=()=>0;for(const t of ['resize','orientationchange'])window.addEventListener(t,e=>e.stopImmediatePropagation(),true);</script>"
    i=s.index('<head>')+6;s=s[:i]+pre+s[i:];i=s.rindex('</body>');s=s[:i]+rd('planche.html')+s[i:]
    s=re.sub(r'<title>.*?</title>','<title>LumenBell · Demi-tour du Colosse, avant / après</title>',s,count=1)
    pathlib.Path(sys.argv[3]).write_text(s,encoding='utf-8')
