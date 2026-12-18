# Assemble la planche hub-elements.html : le hub fusionné (site/index.html de main), avec les éléments des tours II, III et IV (el.js) glissés dedans.
# Bandeau en haut à gauche : tour qui souffre (I feu, II eau, III ronce, IV givre), Victoire, Loupe. Progression en mémoire, sauvegarde intacte.
# Usage : python3 build.py <site/index.html> [sortie]
import sys,pathlib
H=pathlib.Path(__file__).parent
s=pathlib.Path(sys.argv[1]).read_text(encoding='utf-8')
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]);s=s.replace(a,b)
rep("let drawnAt=0,wdAt=0;",(H/'el.js').read_text(encoding='utf-8')+"\nlet drawnAt=0,wdAt=0;")
rep("if(VFX_T.el[n]!=='fire'){lit(c,t);return}","if(VFX_T.el[n]!=='fire'){if(!elDraw(c,t))lit(c,t);return}")
rep("function endSeen(n){return LB.store.get('lb-ch'+n+'-end','0')==='1'}","function endSeen(n){return !!vfxMem.end[n]}")
rep("function readLit(){","function readLit(){return vfxMem.lit.slice();")
rep("LB.store.set(LIT,JSON.stringify(doneOf(now)));","vfxMem.lit=doneOf(now);")
rep("location.href=c.path+'?from='+LB.HUB.from","elAfter(c)")
rep("function vfxBase(){const E=vfx.enter;","function vfxBase(){if(elZoom())return;const E=vfx.enter;")
rep("</style>","""
#elBar{position:fixed;left:6px;top:76px;z-index:99;display:flex;flex-direction:column;align-items:flex-start;gap:3px;opacity:.9;font:12px/1 system-ui,sans-serif}
#elBar button{font:inherit;padding:6px 8px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}
#elBar button.on{background:#e8ecf8;color:#111;border-color:#fff}
</style>""")
s=s.replace("<title>","<title>Planche · éléments des tours II, III, IV · ",1)
out=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else H.parent/'hub-elements.html'
out.write_text(s,encoding='utf-8');print(out,len(s))
