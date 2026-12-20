# Assemble la planche hub-vfx.html (v5) : le VRAI hub du jeu (site/index.html, tel que construit : titre, cadres Estampe, carte, sons),
# dans lequel la proposition (vfx.js) est glissée par quelques remplacements de texte. Bandeau en bas à gauche : Avant / Après / Recommencer.
# « Entrer » n'ouvre pas le chapitre : noir tenu, puis retour au hub comme après une victoire (progression en mémoire, sauvegarde intacte).
# Usage : python3 build.py [chemin du dépôt] [sortie]. Lit le dépôt, ne l'écrit pas.
import sys,pathlib
sys.path.insert(0,str(pathlib.Path(__file__).parent))
R=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '/home/user/lumenbell')
H=pathlib.Path(__file__).parent
s=(R/'site/index.html').read_text(encoding='utf-8')
import skinpatch
s=skinpatch.apply(s)
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60])
    s=s.replace(a,b)
for f in ["spire(n){","paintTowers(){","paintFg(){","paintBg(){","lit(c,t){"]:
    rep("function "+f,"function "+f.replace("(","0(",1))
rep("let drawnAt=0,wdAt=0;",(H/'vfx.js').read_text(encoding='utf-8')+"\nlet drawnAt=0,wdAt=0;")
rep("for(const t of geo.towers)lit(cx,t);","for(const t of geo.towers)vfxLit(cx,t);")
rep("cx.globalAlpha=1;cx.setTransform(1,0,0,1,0,0);cx.drawImage(bgL,0,0);cx.drawImage(twL,0,0);cx.scale(D,D);","cx.globalAlpha=1;vfxBase();cx.drawImage(bgL,0,0);vfxLife0();cx.drawImage(twL,0,0);cx.scale(D,D);if(vfxOn){vfxLife1(cx);vfxWire(cx)}")
rep("cx.setTransform(1,0,0,1,0,0);cx.drawImage(fgL,0,0);cx.scale(D,D);","vfxBase();cx.drawImage(fgL,0,0);cx.scale(D,D);")
rep("  drawnAt=performance.now()}","  vfxTop();drawnAt=performance.now()}")
rep("on=shown[a.n]==='done'&&LB.CH_COL[a.n];","on=shown[a.n]==='done'&&LB.CH_COL[a.n]&&!vfxHold(a.n);")
rep("amb.stop();setTimeout(()=>{location.href=c.path+'?from='+LB.HUB.from},S.leave*1000)}","amb.stop();vfxEnter(card);setTimeout(()=>{vfxLeave(c)},S.leave*1000)}")
rep("hc.hidden=false;placeCard();","hc.hidden=false;placeCard();if(!quiet)vfxCardIn(hc,n);")
rep("if(fresh)lightAt[n]=at;","if(fresh){lightAt[n]=at;vfxFresh(n,at)}")
rep("function endSeen(n){return LB.store.get('lb-ch'+n+'-end','0')==='1'}","function endSeen(n){return !!vfxMem.end[n]}")
rep("function readLit(){","function readLit(){return vfxMem.lit.slice();")
rep("LB.store.set(LIT,JSON.stringify(doneOf(now)));","vfxMem.lit=doneOf(now);")
css="""
/* planche : glissements proposés (carte qui sort de la tour et y rentre, interface qui s'efface à l'entrée) et bandeau de planche */
@keyframes vfxIn{from{opacity:0;transform:translateY(-10px) scale(.6)}}
@keyframes vfxInUp{from{opacity:0;transform:translateY(10px) scale(.6)}}
.hcard.vfx-in{transform-origin:var(--tipX,50%) 0;animation:vfxIn .22s cubic-bezier(.2,.8,.3,1)}
.hcard.up.vfx-in{transform-origin:var(--tipX,50%) 100%;animation-name:vfxInUp}
.hcard.vfx-out{transform-origin:var(--tipX,50%) 0;transition:opacity .18s,transform .18s;opacity:0;transform:translateY(-10px) scale(.6)}
.hub>*:not(canvas){transition:opacity .4s}.hub.vfx-leave>*:not(canvas):not(.figwrap){opacity:0}.hub.vfx-cut>*:not(canvas){opacity:0;transition:none}
#vfxBar{position:fixed;left:6px;top:76px;z-index:99;display:flex;flex-direction:column;align-items:flex-start;gap:3px;opacity:.85;font:12px/1 system-ui,sans-serif}
#vfxBar button{font:inherit;padding:6px 8px;border:1px solid #556;border-radius:4px;background:#0b0d16cc;color:#cdd;cursor:pointer}
#vfxBar button.on{background:#e8ecf8;color:#111;border-color:#fff}
</style>"""
rep("</style>",css)
s=s.replace("<title>","<title>Planche · point de départ (v5) · ",1)
out=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else H.parent/'hub-vfx.html'
out.write_text(s,encoding='utf-8');print(out,len(s))
