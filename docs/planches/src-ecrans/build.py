# Planche lot 3 (changements d'écran) : le vrai hub (site/index.html construit) + glide.js. Usage : python3 build.py [dépôt] [sortie]
import sys,pathlib
R=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '/home/user/lumenbell');H=pathlib.Path(__file__).parent
s=(R/'site/index.html').read_text(encoding='utf-8')
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
rep("let drawnAt=0,wdAt=0;",(H/'glide.js').read_text(encoding='utf-8')+"\nlet drawnAt=0,wdAt=0;")
rep("setTimeout(()=>{location.href=c.path+'?from='+LB.HUB.from},S.leave*1000)}","setTimeout(()=>{scrEnter(c)},S.leave*1000)}")
rep("</style>","#vfxBar{position:fixed;left:6px;top:76px;z-index:99;display:flex;flex-direction:column;gap:3px;opacity:.85;font:12px/1 system-ui,sans-serif}#vfxBar button{font:inherit;padding:6px 8px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}#vfxBar button.on{background:#e8ecf8;color:#111;border-color:#fff}</style>")
s=s.replace("<title>","<title>Planche · changements d'écran · ",1)
o=pathlib.Path(sys.argv[2] if len(sys.argv)>2 else H/'ecrans-vfx.html');o.write_text(s,encoding='utf-8');print(o,len(s))
