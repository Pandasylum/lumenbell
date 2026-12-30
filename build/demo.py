"""Version demo (itch.io, Steam) : la meme recette de build, avec une option. `LB_DEMO=1 python3 build/build_site.py`
ecrit build/out/demo/ (site/ et le zip) ; le jeu complet (site/) n'est ni lu ni touche.
La demo ne contient que le hub, le Tutoriel et les chapitres de KEEP : rien des autres chapitres n'est dans les fichiers.
Le Chapitre II est entier jusqu'a la defaite de l'Ancien ; l'entree de la phase III, coupee court et assombrie, finit sur l'ecran
« Acheter le jeu » (cut_c2() ci-dessous : quelques remplacements exacts, la source du chapitre ne bouge pas). Lien de la boutique : BOUTIQUE,
ou LB_DEMO_BOUTIQUE=<adresse>.
LB_CRAZY=1 en plus : la demo pour CrazyGames (build/out/demo-crazygames/), avec leur SDK et les pubs (build/crazy/pubs.js). Sans lui, rien du SDK n'entre.
cut() retire des morceaux communs et du hub ce qui appartient aux autres chapitres ; control() echoue si quelque chose s'y glisse.
Chaque retrait exige de trouver sa cible : une source qui bouge arrete le build au lieu de laisser passer.
"""
import base64, json, os, re
from pathlib import Path
from strip import strip_js

ROOT = Path(__file__).resolve().parent.parent
KEEP = (1, 2)        # chapitres de la demo ; du II, la Voix et l'Ancien (la phase III s'arrete a son entree)
BOUTIQUE = os.environ.get("LB_DEMO_BOUTIQUE", "")   # page ou l'on achete le jeu (bouton dore de l'ecran de fin)
C2 = "ch2-silent-bells"
CRAZY = os.environ.get("LB_CRAZY") == "1"   # demo pour CrazyGames
OUT = ROOT / ("build/out/demo-crazygames" if CRAZY else "build/out/demo")
ZIP = "lumenbell-demo-crazygames.zip" if CRAZY else "lumenbell-demo.zip"
SDK = "https://sdk.crazygames.com/crazygames-sdk-v3.js"
HUB_STUBS = {"09-hub-septieme.js": "septieme.js", "09-hub-fins.js": "fins.js"}   # build/demo-hub/
SECRETS = r"umbryn|grand blanc|great white|shark|requin|megalodon|tour centrale|central tower"
removed = set()      # tout ce que cut() a retire : control() verifie qu'aucune de ces lignes ne reste


def _drop(s, pat, new="", n=1):
    """Remplace pat (regex) par new, exactement n fois ; retient les lignes retirees."""
    found = [m.group(0) for m in re.finditer(pat, s, re.S | re.M)]
    assert len(found) == n, f"demo : {len(found)} occurrence(s) au lieu de {n} pour {pat[:60]}"
    removed.update(found)
    return re.sub(pat, lambda m: new, s, flags=re.S | re.M)


def _out(n):
    return int(n) not in KEEP


def cut_c2(s):
    """La page du Chapitre II : tout, sauf que l'entree de la phase III (la montee du Phare) s'arrete court, dans le noir, sur l'ecran d'achat."""
    if not BOUTIQUE:
        print("ATTENTION demo : lien de la boutique vide (LB_DEMO_BOUTIQUE), le bouton Acheter ne fait rien")
    s = _drop(s, r"3:\{in:13\.8,out:22\.3,p2:12\}", "3:{in:6.4,out:22.3,p2:12}")   # l'entree de la phase III : 6,4 s au lieu de 13,8
    s = _drop(s, re.escape("hud();playCine(id,'in',beginPlay);"), "hud();playCine(id,'in',()=>id===3?finDemo():beginPlay());")
    s = _drop(s, re.escape("function annonce(id,suite){if(S.d.trial)return suite();"), "function annonce(id,suite){if(S.d.trial||id===3)return suite();")   # la phase III n'annonce pas son texte : la demo s'arrete sur l'entree
    # la lumiere tombe de 2,2 s a 3,2 s : decor au fond, tout le reste (epave, tour, bete, Veilleur) en silhouette noire devant la lune ;
    # seuls restent allumes les yeux et la gueule du Sans-Fond (les pixels les plus clairs de sa tete) ; puis le noir, de 5,0 s a 6,2 s
    s = _drop(s, re.escape("  [bg1,RAGE.salle,bg3][ph-1]();\n"),
              "  [bg1,RAGE.salle,bg3][ph-1]();\n"
              "  let dsC=null;{const u=demoSilU();if(u>0){ctx.fillStyle='rgba(0,0,0,'+(.5*u)+')';ctx.fillRect(-W,-H,3*W,3*H);const cv=ctx.canvas;\n"
              "    if(!DEMO_F||DEMO_F.width!==cv.width||DEMO_F.height!==cv.height){DEMO_F=document.createElement('canvas');DEMO_F.width=cv.width;DEMO_F.height=cv.height}\n"
              "    const f=DEMO_F.getContext('2d');f.setTransform(1,0,0,1,0,0);f.clearRect(0,0,DEMO_F.width,DEMO_F.height);f.setTransform(ctx.getTransform());dsC=ctx;ctx=f}}\n")
    s = _drop(s, re.escape("  ctx.globalAlpha=1;ctx.restore();ctx.restore();bords();\n"),
              "  if(dsC){ctx=dsC;dsC=null;const M=ctx.getTransform(),u=demoSilU();ctx.save();ctx.setTransform(1,0,0,1,0,0);\n"
              "    if(u<1){ctx.globalAlpha=1;ctx.drawImage(DEMO_F,0,0)}\n"
              "    ctx.globalAlpha=u;ctx.filter='brightness(0)';ctx.drawImage(DEMO_F,0,0);\n"
              "    ctx.save();ctx.setTransform(M);ctx.beginPath();ctx.rect(DEMO_TETE[0],DEMO_TETE[1],DEMO_TETE[2],DEMO_TETE[3]);ctx.setTransform(1,0,0,1,0,0);ctx.clip();\n"
              "    ctx.filter='grayscale(1) brightness(.62) contrast(14) sepia(.8)';ctx.globalCompositeOperation='lighter';ctx.globalAlpha=u*clamp((gt-S.cine.t0-4.05)/.3,0,1);ctx.drawImage(DEMO_F,0,0);ctx.restore();\n"
              "    ctx.filter='none';ctx.globalAlpha=1}   // la sauvegarde du dessus remplace celle que le calque a gardee\n"
              "  ctx.globalAlpha=1;ctx.restore();ctx.restore();bords();\n")
    s = _drop(s, re.escape("  if(S.cine)cineOverlay();\n"),
              "  if(S.cine)cineOverlay();\n"
              "  if(S.cine&&S.cine.k==='in'&&S.phase===3){const t=gt-S.cine.t0;\n"
              "    if(!DEMO_SNAP&&t>=4.9){const cv=ctx.canvas;DEMO_SNAP=document.createElement('canvas');DEMO_SNAP.width=cv.width;DEMO_SNAP.height=cv.height;DEMO_SNAP.getContext('2d').drawImage(cv,0,0)}   // le fond de l'ecran d'achat\n"
              "    const u=clamp((t-5.0)/1.2,0,1);if(u>0){ctx.fillStyle='rgba(0,0,0,'+u+')';ctx.fillRect(0,0,W,H)}}\n")
    s = _drop(s, re.escape("  if(S.mode==='card'&&S.still){ctx.save();drawStill(S.still);"),
              "  if(S.mode==='card'&&S.still===9){ctx.fillStyle='#02080c';ctx.fillRect(0,0,W,H);   // l'ecran d'achat : la lune et la silhouette, tres sombres\n"
              "    if(DEMO_SNAP){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=.7;ctx.drawImage(DEMO_SNAP,0,0);ctx.restore()}\n"
              "    const g=ctx.createRadialGradient(W/2,H*.5,0,W/2,H*.5,300);g.addColorStop(0,'rgba(2,8,12,.62)');g.addColorStop(1,'rgba(2,8,12,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);return}\n"
              "  if(S.mode==='card'&&S.still){ctx.save();drawStill(S.still);")
    s = _drop(s, re.escape("const TRIAL_OPEN=true;"), "const TRIAL_OPEN=false;")   # l'Epreuve enchaine les trois phases : elle reste fermee
    s = _drop(s, re.escape("const endSeen=LB.endSeen;"), "const endSeen=()=>false;")
    fin = """let DEMO_F=null,DEMO_SNAP=null;const DEMO_TETE=[600,130,180,160];   // calque du premier plan, fond de l'ecran d'achat, zone de la tete du Sans-Fond (le monde)
const demoSilU=()=>S.cine&&S.cine.k==='in'&&S.phase===3&&hasFilter?clamp((gt-S.cine.t0-2.2)/1,0,1):0;
function finDemo(){S.mode='card';S.still=9;const url=%s;
  showCard({title:' ',desc:_('The rest of the road is in the full game.','La suite du chemin est dans le jeu complet.'),go:_('Buy the game','Acheter le jeu'),
    onGo:()=>{if(url)window.open(url,'_blank','noopener')},onMenu:()=>LB.toHub(2)});
  const E=LB.card.el;E.title.textContent='';E.ov.classList.add('demofin');
  /* planche docs/planches/demo-fin.html, B : texte centre sans cadre, bouton dore, bouton bleu nuit, barres et en-tete effaces */
  const st=document.createElement('style');st.textContent='#ov.demofin .card{justify-items:center;text-align:center;max-width:min(94vw,680px);gap:14px}#ov.demofin .card::before,#ov.demofin .card::after{display:none}'+
    '#ov.demofin #ovTitle{color:#a6e3cc}#ov.demofin #ovDesc{color:#f0e8df}#ov.demofin .cbtns{margin-top:12px;gap:18px}#ov.demofin #go{--lis:#ffdf98;--ink:#1c1626}#ov.demofin #goMenu{--matter:#26304f;--lis:#8f9fe0;color:#f0e8df}'+
    'body:has(#ov.demofin) :is(.bars,.top,.controls){visibility:hidden}';document.head.append(st);
  const b=document.createElement('span');b.style.display='inline-block';b.textContent=_('The watch goes on.','La veille continue.');E.title.append(b);
  E.menu.textContent=_('Back to the towers','Revenir aux tours');try{E.menu.focus({preventScroll:true})}catch(e){}   /* un appui de trop en fin de combat n'ouvre pas la boutique */
}
function beginPlay(){""" % json.dumps(BOUTIQUE)
    s = _drop(s, re.escape("function beginPlay(){"), fin.replace("\\", "\\\\"))
    return s


HUB_ACHAT = os.environ.get("LB_DEMO_HUB_ACHAT", "1") != "0"   # 0 : pas de bouton d'achat au Hub (CrazyGames ne le veut que sur PC) ; la mention « Demo » reste


def _ins(s, pat, new):
    """Insere : remplace pat (texte exact, une seule fois) par new, sans rien retirer (rien a surveiller dans control())."""
    assert s.count(pat) == 1, f"demo : {s.count(pat)} occurrence(s) au lieu de 1 pour {pat[:60]}"
    return s.replace(pat, new)


def hub_demo(s):
    """Au Hub : la mention « Demo » sous le titre, et le bouton « Acheter le jeu » (meme dessin et meme lien que l'ecran de fin du II), en haut a cote de la roue."""
    s = _ins(s, "<i>Bell</i></h1>\n", '<i>Bell</i></h1>\n    <small class="demotag" id="demoTag"></small>\n')
    css = (".demotag{display:block;text-align:center;margin-top:.5em;font:800 max(12px,calc(var(--titleFs)*.3))/1 var(--font-display);letter-spacing:.42em;padding-left:.42em;text-transform:uppercase;color:#ffdf98;-webkit-text-stroke:.28em #0a1020;paint-order:stroke fill;text-shadow:0 2px 6px rgba(0,0,0,.9),0 2px 18px rgba(0,0,0,.8)}\n"
           )
    lang = "$('demoTag').textContent=LB._('Demo','Démo');\n  "
    if HUB_ACHAT:
        css += ("#buyBtn{position:absolute;z-index:5;top:max(var(--pad),env(safe-area-inset-top,0px));right:calc(max(var(--pad),env(safe-area-inset-right,0px)) + var(--touch) + 8px);--lis:#ffdf98;--ink:#1c1626;color:#1c1626;font-size:16px;padding:0 18px;white-space:nowrap}\n"
                "html.r7 #buyBtn{opacity:var(--ui7,1);pointer-events:none}\n")
        s = _ins(s, '  <button class="gear" id="setBtn"', '  <button class="btn" id="buyBtn" type="button"></button>\n  <button class="gear" id="setBtn"')
        lang += "$('buyBtn').textContent=LB._('Buy the game','Acheter le jeu');\n  "
        s = _ins(s, "$('tutoBtn').addEventListener('click',e=>{e.stopPropagation();tick();tuto(!tutoOpen)});",
                  "$('tutoBtn').addEventListener('click',e=>{e.stopPropagation();tick();tuto(!tutoOpen)});\n"
                  "$('buyBtn').addEventListener('click',e=>{e.stopPropagation();tick();const u=%s;if(u)window.open(u,'_blank','noopener')});" % json.dumps(BOUTIQUE))
    s = _ins(s, "const tt=LB._('Tutorial','Tutoriel');", lang + "const tt=LB._('Tutorial','Tutoriel');")
    s = _ins(s, "</style>\n</head>\n<body>", css + "</style>\n</head>\n<body>")
    return s


def pubs(s):
    """CrazyGames : le module des pubs dans la page, et les cartes de phase et de defaite marquees (o.pub)."""
    s = _ins(s, "/* ---------- LB.flot : ", (ROOT / "build/crazy/pubs.js").read_text(encoding="utf-8") + "/* ---------- LB.flot : ")
    if "function showEnd(){" in s and "function qEnd(){" in s:   # Chapitre I
        s = _ins(s, "LB.card.show(win?o:deathCard(o));if(win&&G.p2)prepare(2);", "if(!win)o.pub='defaite';else if(G.p2)o.pub='phase';LB.card.show(win?o:deathCard(o));if(win&&G.p2)prepare(2);")
        s = _ins(s, "LB.card.show(win?o:deathCard(o));if(win)prepare(3);", "o.pub=win?'phase':'defaite';LB.card.show(win?o:deathCard(o));if(win)prepare(3);")
        s = _ins(s, "  LB.card.show(win?o:deathCard(o));\n}\nfunction chargeX", "  if(!win)o.pub='defaite';LB.card.show(win?o:deathCard(o));\n}\nfunction chargeX")
    if "id:'ch2',old:" in s:
        s = _ins(s, "go:_('Continue','Continuer'),onGo:id===3?", "pub:id===3?'':'phase',go:_('Continue','Continuer'),onGo:id===3?")
        s = _ins(s, "const o={defaite:true,eye:DF.eye(),", "const o={pub:'defaite',defaite:true,eye:DF.eye(),")
        # ecran de fin sur telephone : pas de lien d'achat, seul « Revenir aux tours » reste
        s = _ins(s, "  E.menu.textContent=_('Back to the towers','Revenir aux tours');",
                 "  if(LB.coarse){E.go.hidden=true;LB.card.setGo(()=>LB.toHub(2))}\n  E.menu.textContent=_('Back to the towers','Revenir aux tours');")
    return s


def cut(s):
    """Une page assemblee (hub ou chapitre), avant le retrait des commentaires."""
    hub = "const HUB_CH=[" in s
    # PV propres a un chapitre (noms des boss du IV)
    if any(n not in KEEP for n in (4,)):
        s = _drop(s, r"^LB\.BOSS_OVERRIDE=.*?(?=^/\* table)", "LB.BOSS_OVERRIDE={};\n")
    # hauts faits : tous visibles, aucun gagnable (les chapitres absents n'existent pas) ; ceux qui disent un secret n'ont plus de texte et s'affichent « A debloquer »
    SECRET_IDS = {"V-chimes", "V-ici", "7-fins"}
    def feat(m):
        line = m.group(0)
        if not (m["id"] in SECRET_IDS or re.search(r"\bs:1\b", line) or re.search(SECRETS, line, re.I)):
            return line
        line = re.sub(r"\b([thc]):\{en:\"[^\"]*\",fr:\"[^\"]*\"\}", r'\1:{en:"",fr:""}', line)
        line = re.sub(r"tiers:\[.*?\](?=,[a-z]+:)", 'tiers:[{en:"",fr:""}]', line) if "tiers:" in line else line
        return line if re.search(r"\bs:1\b", line) else line.replace("},\n", ",s:1},\n") if line.endswith("},\n") else line
    s, n = re.subn(r'^ \{id:"(?P<id>[^"]+)",grp:"?(?P<grp>\w+)"?,g:"(?P<g>[^"]+)".*?\n', feat, s, flags=re.M)
    assert n > 40, "demo : table LB.FEATS introuvable"
    s = _drop(s, r"^/\* Le choix de la fin du Chapitre VI[^\n]*\nLB\.choixVharos=[^\n]*\n")
    s = re.sub(r"^const FIN_N=\{[^\n]*\};$", "const FIN_N={};", s, flags=re.M)   # noms des fins : aucun
    s = re.sub(r"FIN7\.v===?'(?:partager|briser|porter)'", "false", s)   # les fins du dernier chapitre : le Hub de la demo n'en a aucune
    s = re.sub(r"FIN7\.v!==?'(?:partager|briser|porter)'", "true", s)
    s = re.sub(r"[ \t]*//[^\n]*(?:septième|seventh)[^\n]*", "", s)   # commentaires qui nomment la tour du centre
    s = _drop(s, r"const DEF_TOURS=3,", "const DEF_TOURS=7,")   # tous les hauts faits visibles, bloques
    # Tutoriel : les gestes qu'un chapitre absent ouvrirait ne sont plus proposes
    ch = dict(re.findall(r"(\w+):(\d)", re.search(r"ch:\{([^}]*)\},\s*/\* chapitre qui ouvre", s).group(1)))
    ids = re.search(r"LB\.TUTO_T=\{ids:\[([^\]]*)\]", s).group(1).replace("'", "").split(",")
    s = _drop(s, r"LB\.TUTO_T=\{ids:\[[^\]]*\]", "LB.TUTO_T={ids:[%s]" % ",".join(f"'{i}'" for i in ids if not _out(ch[i])))
    if not hub:
        s = cut_c2(s) if "id:'ch2',old:" in s else s
        return pubs(s) if CRAZY else s
    s = hub_demo(s)
    if CRAZY:
        s = pubs(s)
    # hub : tours, leurs elements, et les scenes du Tutoriel qui montrent un autre chapitre
    for n_ in (2, 3, 4, 5, 6, 7):
        if _out(n_):
            s = _drop(s, r",?\n  \{n:%d,title:'[^\n]*?\}\}(?=,?\n)" % n_)
    for i in ids:
        if _out(ch[i]):
            pat = r"^ +%s:\{im:.*?(?=^ +\w+:\{im:|^const VX=)" % i
            last = re.search(pat, s, re.S | re.M)
            s = _drop(s, pat, "};\n" if last and s.startswith("const VX=", last.end()) else "")   # la derniere scene ferme la table
    if _out(2):
        s = _drop(s, r"/\* -+ eau de la tour II.*?(?=/\* fils entre les tours)")
        s = _drop(s, r"else if\(el==='eau'\)eau\(c,x,y,s,n,f\);")
        s = _drop(s, r",2:'eau'")
    if _out(3):
        s = _drop(s, r"/\* ===== Élément de la tour III.*?^const EL_FN=\{[^\n]*\};\n")   # la ronce, puis le givre, la cendre et l'ombre (tours IV à VI) et leurs aides communes
        s = _drop(s, r"else if\(el==='ronce'&&f>\.01\)\{.*?t0\.x=q\}\}")
        s = _drop(s, r"else if\(EL_FN\[el\]&&f>\.01\)\{.*?finally\{t0\.x=q\}\}")
        s = _drop(s, r",3:'ronce'")
    return s


def images():
    """Images du Tutoriel que les scenes gardees demandent, et fond des ecrans de texte (noms sans extension)."""
    js = (ROOT / "site/src/js/09-tuto.js").read_text(encoding="utf-8")
    tuto = (ROOT / "shared/js/30-tuto.js").read_text(encoding="utf-8")
    ch = dict(re.findall(r"(\w+):(\d)", re.search(r"ch:\{([^}]*)\},\s*/\* chapitre qui ouvre", tuto).group(1)))
    out = set()
    for m in re.finditer(r"^ +(\w+):\{im:'(\w+)'(?:,autres:\[([^\]]*)\])?", js, re.M):
        if not _out(ch[m[1]]):
            out |= {m[2], *re.findall(r"\w+", m[3] or "")}
    assert out, "demo : scenes du Tutoriel introuvables"
    return out | {"texte-fond", "texte-ourlet"}   # le fond des ecrans de texte (shared/js/28-fond-texte.js), sans rapport avec un chapitre


def control(files):
    """files : {chemin: texte ou octets} de la demo. Echoue (et liste tout) si un autre chapitre ou un secret y est."""
    bad = []
    text = {r: t for r, t in files.items() if isinstance(t, str)}
    blob = "\n".join(text.values())
    bad += [f"fichier d'un chapitre exclu : {r}" for r in files if (m := re.match(r"ch(\d)/", r)) and _out(m[1])]
    bad += [f"secret : {m}" for m in sorted({m.group(0).lower() for r, t in text.items() if "/sounds/" not in r and r != "sons.js"
                                            for m in re.finditer(r"\b(?:%s)\b" % SECRETS, re.sub(r"base64,[A-Za-z0-9+/=]+|\"[A-Za-z0-9+/=]{200,}\"", "", t), re.I)})]
    chapters = sorted(p for p in (ROOT / "chapters").iterdir() if (p / "src").is_dir())
    kept_dirs = [p for p in chapters if not _out(p.name[2])] + [ROOT / "site/src", ROOT / "shared"]
    lines = lambda t: {l for l in (re.sub(r"\s+//\s.*$", "", l.strip()) for l in strip_js(t).splitlines()) if len(l) > 60}   # sans commentaire de fin de ligne
    Q = r'''\'(?:[^\'\\\n]|\\.)*\'|"(?:[^"\\\n]|\\.)*"'''
    def words(t):   # les textes a l'ecran, en deux langues : _('en','fr') et {en:'..',fr:'..'}
        t = strip_js(t)
        pairs = re.findall(r"_\(\s*(%s)\s*,\s*(%s)" % (Q, Q), t) + re.findall(r"\ben:\s*(%s)\s*,\s*fr:\s*(%s)" % (Q, Q), t)
        return {w[1:-1] for p in pairs for w in p if len(w) > 14 and " " in w}
    srcs = lambda d: [f.read_text(encoding="utf-8") for f in sorted(d.rglob("*.js"))]
    kept = [t for d in kept_dirs for t in srcs(d)]
    # le II bati le Sans-Fond sur deux morceaux du III (parts.txt, lignes « ../ ») : ils sont dans sa page, comme dans le jeu complet
    src2 = ROOT / "chapters" / C2 / "src"
    kept += [(src2 / l).resolve().read_text(encoding="utf-8") for l in (src2 / "parts.txt").read_text(encoding="utf-8").splitlines() if l.startswith("../")]
    ok_lines, kept_raw = set().union(*map(lines, kept)), "\n".join(kept)
    # ce que cut() a retire des sources communes ne doit plus y etre
    for block in removed:
        ok_lines -= lines(block + "\n") if block.count("{") == block.count("}") else set()
    out_lines, out_words = {}, {}
    for d in chapters:
        if _out(d.name[2]):
            for t in srcs(d / "src"):
                out_lines.update({l: d.name for l in lines(t) - ok_lines})
                out_words.update({w: d.name for w in words(t) if w not in kept_raw})
    page = {l.strip() for l in blob.splitlines()}
    bad += [f"code de {out_lines[l]} : {l[:80]}" for l in sorted(page & set(out_lines))]
    bad += [f"texte de {d} : {w[:80]}" for w, d in sorted(out_words.items()) if w in blob]
    for b in sorted(removed):
        bad += [f"morceau retire encore la : {l[:80]}" for l in sorted(lines(b + "\n") & page - ok_lines)] if b.count("{") == b.count("}") else []
        bad += [f"haut fait retire encore la : {m}" for m in re.findall(r'\{id:"([^"]+)"', b) if f'id:"{m}"' in blob]
    # sons : ceux des listes des chapitres exclus, sauf s'ils servent aussi a ce qui est garde
    def snd(d):
        cfg = json.loads((d / "chapter.json").read_text(encoding="utf-8")).get("sounds", {})
        return {v["fichier"] if isinstance(v, dict) and "fichier" in v else n for n, v in cfg.items()}
    needed = set().union(*(snd(d) for d in chapters if not _out(d.name[2])))
    needed |= {f.stem for f in (ROOT / "site/src/sounds").rglob("*.mp3")}
    needed |= set(re.findall(r'"([\w-]+)"', re.search(r"SONS_COUR = \(([^)]*)\)", (ROOT / "build/build_site.py").read_text(encoding="utf-8"))[1]))
    have = {(ROOT / "shared/sounds" / (n + ".mp3")).read_bytes() for n in needed if (ROOT / "shared/sounds" / (n + ".mp3")).is_file()}
    for d in chapters:
        if _out(d.name[2]):
            for n in sorted(snd(d) - needed):
                data = (ROOT / "shared/sounds" / (n + ".mp3")).read_bytes()
                if data not in have and base64.b64encode(data).decode() in blob:
                    bad.append(f"son de {d.name} : {n}")
    img = images()
    bad += [f"image d'un chapitre exclu : {r}" for r in files if r.startswith("img/") and Path(r).stem not in img]
    assert not bad, "demo : contenu exclu present\n  " + "\n  ".join(bad[:40])
    print("controle demo : OK (%d fichiers, %d lignes et %d textes exclus cherches)" % (len(files), len(out_lines), len(out_words)))
