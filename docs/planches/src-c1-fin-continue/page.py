import sys
from pathlib import Path
sys.dont_write_bytecode=True
ROOT=Path('/home/user/lumenbell');sys.path.insert(0,str(ROOT/'build'))
from assemble import parts, chapters
extra=[Path(p).read_text() for p in sys.argv[2:]]
out=[]
for n,t in parts(next(c for c in chapters() if c.startswith('ch1-'))):
    if n.endswith('/96-loop.js'): out+=extra
    out.append(t)
s=''.join(out);a='const LB={};';assert s.count(a)==1
Path(sys.argv[1]).write_text(s.replace(a,a+'window.__dedans=c=>eval(c);'))
