# Blessures du Colosse (C1), planche avant / après : la vraie page du C1 (site/ch1) avec les nouvelles blessures glissées dedans.
# Usage : python3 build_c1.py <dépôt> <page.html> [planche.html]. Lit le dépôt, ne l'écrit pas. window.__AV = 1 : après, 0 : avant.
import sys,pathlib,re
H=pathlib.Path(__file__).resolve().parent;R=pathlib.Path(sys.argv[1]);rd=lambda f:(H/f).read_text(encoding='utf-8')
s=(R/'site/ch1/index.html').read_text(encoding='utf-8')
def sub(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
sub('LB.loop.add(frame);\n})();\n</script>','window.__ev=x=>eval(x);\nLB.loop.add(frame);\n})();\n</script>')
if (H/'c1_patch.py').exists(): exec(rd('c1_patch.py'))
pathlib.Path(sys.argv[2]).write_text(s,encoding='utf-8');print(len(s))
if len(sys.argv)>3:
    pre="<script>window.__raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=()=>0;for(const t of ['resize','orientationchange'])window.addEventListener(t,e=>e.stopImmediatePropagation(),true);</script>"
    i=s.index('<head>')+6;s=s[:i]+pre+s[i:];i=s.rindex('</body>');s=s[:i]+rd('c1_planche.html')+s[i:]
    s=re.sub(r'<title>.*?</title>','<title>LumenBell · Blessures du Colosse</title>',s,count=1)
    pathlib.Path(sys.argv[3]).write_text(s,encoding='utf-8')
