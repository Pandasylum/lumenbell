# Remplacements de texte qui glissent l'habit proposé (skin.js) dans shared/js/20-watcher.js (tel que collé dans une page construite).
import pathlib
H=pathlib.Path(__file__).parent
def apply(s):
    def rep(a,b):
        nonlocal s
        assert s.count(a)==1,(s.count(a),a[:60]);s=s.replace(a,b)
    rep("  LB.drawWatcherBody=(c,o)=>{",(H/'skin.js').read_text(encoding='utf-8')+"  LB.drawWatcherBody=(c,o)=>{skinSync();")
    rep("tr(c,B9.fold,P.fold,.9);tr(c,B9.emb,P.emb,1.6);","tr(c,B9.fold,P.fold,.9);tr(c,B9.emb,P.emb,skinOn>0?1.1:1.6);if(skinOn>0)skinTab(c,P);")
    rep("tr(c,B9.hem,P.hem,1)}","tr(c,B9.hem,P.hem,1);if(skinOn>0)skinMant(c,P)}")
    rep("tr(c,B9.trim,P.trim,3);","tr(c,B9.trim,P.trim,3);if(skinOn>0)skinHood(c,P);")
    rep("Wh?'cw':'cn'","Wh?'cw':'cn'+skinOn");rep("Wh?'tw':'tn'","Wh?'tw':'tn'+skinOn");rep("P===PAL.w?'vw':'vn'","P===PAL.w?'vw':'vn'+skinOn")
    return s
