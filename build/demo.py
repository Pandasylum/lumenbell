"""Version demo (itch.io, Steam) : la meme recette de build, avec une option. `LB_DEMO=1 python3 build/build_site.py`
ecrit build/out/demo/ (site/ et le zip) ; le jeu complet (site/) n'est ni lu ni touche.
La demo ne contient que le hub, le Tutoriel et les chapitres de KEEP : rien des autres chapitres n'est dans les fichiers.
Le Chapitre II s'arrete apres sa phase I (la Voix) : cut_c2() retire ses phases II et III et son outro (build/demo-c2/coupe.mjs, Node et
rollup, installe au premier build), et finit sur l'ecran « Acheter le jeu ». Lien de la boutique : BOUTIQUE, ou LB_DEMO_BOUTIQUE=<adresse>.
cut() retire des morceaux communs et du hub ce qui appartient aux autres chapitres ; control() echoue si quelque chose s'y glisse.
Chaque retrait exige de trouver sa cible : une source qui bouge arrete le build au lieu de laisser passer.
"""
import base64, hashlib, json, os, re, subprocess
from pathlib import Path
from strip import strip_js

ROOT = Path(__file__).resolve().parent.parent
KEEP = (1, 2)        # chapitres de la demo ; du II, seulement la phase I
BOUTIQUE = os.environ.get("LB_DEMO_BOUTIQUE", "")   # page ou l'on achete le jeu (bouton dore de l'ecran de fin)
C2 = "ch2-silent-bells"
C2_DIR = ROOT / "build/demo-c2"
# morceaux du II qui ne servent qu'aux phases II et III ou a l'outro : retires en entier. Le reste est trie par coupe.mjs.
C2_OUT = re.compile(r"(19-|20-|35-|36-|37-|41-|42-|43-|44-|45-|46-|47-|48-p3-(?!dessin)|49-(?!sur-dome)|33-contres-(ancien|fond|phare)|40-(phare|fond|ancien)-|83-cine-faille|51-(phare|fond|rouille)-|81-|83-cine-(plans-)?outro|86-cine-(ancien|phare|fond)|88-)")
FEATS_IMPOSSIBLES = {"V-tale", "V-ici", "V-chimes"}   # toutes les intros et outros, la carte, les sept tours : rien de cela n'existe dans la demo
FEATS_UN_PALIER = ("L-glass", "L-trials")             # un palier par chapitre ou par epreuve : la demo n'en offre qu'un (L-spires, ci-dessous)
C2_FEATS = {"2-eye", "k-mirror", "2-miroir"}   # hauts faits du II que sa phase I permet de gagner
C2_NOMS = r"Rust Elder|Ancien de Rouille|Bottomless|Sans-Fond|The Reefs|Les récifs|sur les récifs|on the reefs|The Hold|in the Hold|[Ll]a cale\b|Bell storm|Tempête de cloches|Rising tide|Marée montante|Funeral toll|Glas funèbre"
OUT = ROOT / "build/out/demo"
HUB_STUBS = {"09-hub-septieme.js": "septieme.js", "09-hub-fins.js": "fins.js", "08-carte.js": "carte.js"}   # build/demo-hub/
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


def c2_sources():
    """[(nom, texte)] des morceaux du II retires en entier, dans l'ordre de parts.txt (ceux pris au III compris)."""
    src = ROOT / "chapters" / C2 / "src"
    out = []
    for l in (src / "parts.txt").read_text(encoding="utf-8").splitlines():
        if l.endswith(".js") and not l.startswith("#") and (l.startswith("../") or C2_OUT.match(l.split("/")[-1])):
            out.append((l, (src / l).read_text(encoding="utf-8")))
    assert len(out) > 30, "demo : morceaux du Chapitre II introuvables"
    return out


def empreinte():
    """Empreinte des dessins cuits par tools/demo-cuire.js (l'ombre du Phare et celle du Sans-nom)."""
    js = ROOT / "chapters" / C2 / "src/js"
    fs = [f for f in sorted(js.glob("*.js")) if re.match(r"41-|42-|48-p3-", f.name)]
    return hashlib.sha256(b"".join(f.read_bytes() for f in fs)).hexdigest()[:16]


def cut_c2(s):
    """La page du Chapitre II, reduite a sa phase I."""
    s = _drop(s, r'<li><button type="button" data-ph="2" aria-label="Phase II">II</button></li><li><button type="button" data-ph="3" aria-label="Phase III">III</button></li>')
    s = _drop(s, re.escape("onChoix:n=>{if(n<2)LB.prep.arrete();else phaseQuiVient(ORDER[n-1],LB.PREP_T.choix)},"))  # preparation des phases II et III au menu
    if not (C2_DIR / "node_modules/rollup").is_dir():
        subprocess.run(["npm", "ci", "--no-audit", "--no-fund", "--silent"], cwd=C2_DIR, check=True)
    planche = json.loads((C2_DIR / "planche.json").read_text(encoding="utf-8"))
    if planche.pop("source") != empreinte():
        print("ATTENTION demo : le Phare ou la Sans-Fond ont change depuis la cuisson des ombres, relancer node tools/demo-cuire.js")
    if not BOUTIQUE:
        print("ATTENTION demo : lien de la boutique vide (LB_DEMO_BOUTIQUE), le bouton Acheter ne fait rien")
    img = lambda n: "data:image/webp;base64," + base64.b64encode((C2_DIR / n).read_bytes()).decode()
    m = re.search(r"(<script>\n)(.*?)(</script>)", s, re.S)
    r = subprocess.run(["node", str(C2_DIR / "coupe.mjs")], capture_output=True, text=True, encoding="utf-8", input=json.dumps(
        {"js": m[2], "sources": c2_sources(), "ombre": img("ombre.webp"), "phare": img("phare.webp"), "planche": planche, "boutique": BOUTIQUE}))
    assert r.returncode == 0, r.stderr[:4000]
    return s[:m.start(2)] + r.stdout + s[m.end(2):]


def sounds(cid, page, groups):
    """Les groupes de sons d'un chapitre ; pour le II, ni ceux des phases II et III, ni ceux que sa page reduite ne nomme plus."""
    if cid != C2:
        return groups
    ok = lambda n: n.startswith("musique-s-2") or f"'{n}'" in page or f'"{n}"' in page
    out = {g: {n: b for n, b in l.items() if ok(n)} for g, l in groups.items() if not re.fullmatch(r"phase[23]|palier\d|outro", g)}
    return {g: l for g, l in out.items() if l}


def cut(s):
    """Une page assemblee (hub ou chapitre), avant le retrait des commentaires."""
    hub = "const HUB_CH=[" in s
    # PV propres a un chapitre (noms des boss du IV)
    if any(n not in KEEP for n in (4,)):
        s = _drop(s, r"^LB\.BOSS_OVERRIDE=.*?(?=^/\* table)", "LB.BOSS_OVERRIDE={};\n")
    # hauts faits : entrees, gravures et pages des autres chapitres
    gone, kept = set(), set()
    def feat(m):
        line, cid, grp, g = m.group(0), m["id"], m["grp"], m["g"]
        out = (cid[0].isdigit() and _out(cid[0])) or (grp.isdigit() and _out(grp)) or (grp == "2" and cid not in C2_FEATS) or cid in FEATS_IMPOSSIBLES
        (gone if out else kept).add(g)
        if out:
            removed.add(line)
        return "" if out else line
    s, n = re.subn(r'^ \{id:"(?P<id>[^"]+)",grp:"?(?P<grp>\w+)"?,g:"(?P<g>[^"]+)".*?\n', feat, s, flags=re.M)
    assert n > 40 and gone, "demo : table LB.FEATS introuvable"
    for g in sorted(gone - kept):
        pat = r"^ +case'" + g + r"':.*?(?=^ +case'|^ {0,2}\}\n)"
        last = re.search(pat, s, re.S | re.M).group(0).rstrip().endswith("break;}")   # la derniere ligne ferme aussi le switch
        s = _drop(s, pat, "  }\n" if last else "")
    for n_ in range(1, 8):
        if _out(n_):
            s = _drop(s, r"^ %d:\{num:'[IVX]+',n:.*?\n" % n_)
    # « Longue haleine » : un palier par chapitre fini, par fin Difficile, par epreuve ; la demo n'en permet qu'un, les autres paliers n'y sont pas
    for fid in ("L-spires",) + FEATS_UN_PALIER:
        s, k = re.subn(r'(\{id:"%s".*?tiers:\[\{[^}]*\}),\{.*?(?=\],h:)(.*?q:\[1)[0-9,]*(\])' % fid, r"\1\2\3", s, count=1, flags=re.S)
        assert k == 1, "demo : succes %s introuvable" % fid
    s = _drop(s, r"^/\* Le choix de la fin du Chapitre VI[^\n]*\nLB\.choixVharos=[^\n]*\n")
    for name in ("CHF", "PHF", "RIRE"):
        m = re.search(r"^const %s=\{(.*?)\};[^\n]*\n" % name, s, re.S | re.M)
        assert m, name
        entries = re.findall(r"(?:'(\d):[^']*'|\b(\d)):(\{[^}]*\}|\[\[.*?\]\]|'[^']*')", m.group(1))
        keys = re.findall(r"('\d:[^']*'|\b\d):(?:\{[^}]*\}|\[\[.*?\]\]|'[^']*')", m.group(1))
        assert entries and len(entries) == len(keys), name
        body = ",".join(f"{k}:{v}" for k, (a, b, v) in zip(keys, entries) if not _out(a or b) and not (name == "CHF" and b == "2") and k not in ("'2:2'", "'2:3'"))
        removed.add(m.group(0))
        s = s[:m.start()] + "const %s={%s};\n" % (name, body) + s[m.end():]
    s = re.sub(r"^const FIN_N=\{[^\n]*\};$", "const FIN_N={};", s, flags=re.M)   # noms des fins : aucun
    s = re.sub(r"FIN7\.v===?'(?:partager|briser|porter)'", "false", s)   # les fins du dernier chapitre : le Hub de la demo n'en a aucune
    s = re.sub(r"FIN7\.v!==?'(?:partager|briser|porter)'", "true", s)
    s = re.sub(r"[ \t]*//[^\n]*(?:septième|seventh)[^\n]*", "", s)   # commentaires qui nomment la tour du centre
    s = _drop(s, r"const DEF_TOURS=3,", "const DEF_TOURS=%d," % max(KEEP))
    # Tutoriel : les gestes qu'un chapitre absent ouvrirait ne sont plus proposes
    ch = dict(re.findall(r"(\w+):(\d)", re.search(r"ch:\{([^}]*)\},\s*/\* chapitre qui ouvre", s).group(1)))
    ids = re.search(r"LB\.TUTO_T=\{ids:\[([^\]]*)\]", s).group(1).replace("'", "").split(",")
    s = _drop(s, r"LB\.TUTO_T=\{ids:\[[^\]]*\]", "LB.TUTO_T={ids:[%s]" % ",".join(f"'{i}'" for i in ids if not _out(ch[i])))
    if not hub:
        return cut_c2(s) if "id:'ch2',old:" in s else s
    # hub : tours, leurs elements, et les scenes du Tutoriel qui montrent un autre chapitre
    for n_ in (2, 3, 4, 5, 6, 7):
        if _out(n_):
            if n_ >= 4:
                s = _drop(s, r"^if\(HUB_ESSAI\)HUB_CH\.push\(\{n:%d,.*?\n" % n_)
            else:
                s = _drop(s, r",?\n  \{n:%d,title:'[^\n]*?\}\}(?=,?\n)" % n_)
    for i in ids:
        if _out(ch[i]):
            pat = r"^ +%s:\{im:.*?(?=^ +\w+:\{im:|^const VX=)" % i
            last = re.search(pat, s, re.S | re.M)
            s = _drop(s, pat, "};\n" if last and s.startswith("const VX=", last.end()) else "")   # la derniere scene ferme la table
    # le pays dessine derriere chaque page des hauts faits (09-carillon.js)
    for n_ in (2, 3, 4):
        if _out(n_):
            pat = r"^ %d:\{num:1,ciel:.*?\n" % n_
            s = _drop(s, pat, "};\n" if re.search(pat, s, re.S | re.M).group(0).endswith("}};\n") else "")   # la derniere ligne ferme la table
    if not _out(2) and _out(3) and _out(4):
        s = _drop(s, r"^  else if\(P\.sol==='bois'\).*?(?=^  c\.fillStyle=lg\(c,0,0,0,yB\*\.5)")
    elif all(_out(n_) for n_ in (2, 3, 4)):
        s = _drop(s, r"^  else if\(P\.sol==='recifs'\).*?(?=^  c\.fillStyle=lg\(c,0,0,0,yB\*\.5)")
    else:
        raise AssertionError("demo : garder aussi les pays des chapitres retenus (09-carillon.js)")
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
    """Images du Tutoriel que les scenes gardees demandent (noms sans extension)."""
    js = (ROOT / "site/src/js/09-tuto.js").read_text(encoding="utf-8")
    tuto = (ROOT / "shared/js/30-tuto.js").read_text(encoding="utf-8")
    ch = dict(re.findall(r"(\w+):(\d)", re.search(r"ch:\{([^}]*)\},\s*/\* chapitre qui ouvre", tuto).group(1)))
    out = set()
    for m in re.finditer(r"^ +(\w+):\{im:'(\w+)'(?:,autres:\[([^\]]*)\])?", js, re.M):
        if not _out(ch[m[1]]):
            out |= {m[2], *re.findall(r"\w+", m[3] or "")}
    assert out, "demo : scenes du Tutoriel introuvables"
    return out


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
    srcs = lambda d: [f.read_text(encoding="utf-8") for f in sorted(d.rglob("*.js")) if not (C2 in f.parts and C2_OUT.match(f.name))]
    kept = [t for d in kept_dirs for t in srcs(d)]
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
    # Chapitre II : ni ligne ni texte des morceaux retires, ni nom des boss et des lieux des phases II et III, ni sons de leurs groupes
    c2 = "\n".join(t for r, t in text.items() if r.startswith("ch2/") and "/sounds/" not in r)
    nu = lambda l: re.sub(r"[;\s]", "", l)   # rollup ajoute des points-virgules
    ok_nu, page_nu, c2_raw = set(map(nu, ok_lines)), set(map(nu, c2.splitlines())), c2_sources()
    c2_lines = {nu(l): n for n, t in c2_raw for l in lines(t)}
    bad += [f"code de {c2_lines[l]} : {l[:80]}" for l in sorted(page_nu & (set(c2_lines) - ok_nu))]
    bad += [f"texte de {n} : {w[:80]}" for n, t in c2_raw for w in sorted(words(t)) if w in blob and w not in kept_raw]
    bad += [f"nom des phases II ou III dans {r} : {m}" for r, t in text.items() if "/sounds/" not in r and r != "sons.js"
            for m in sorted(set(re.findall(C2_NOMS, re.sub(r"base64,[A-Za-z0-9+/=]+", "", t))))]
    have2 = {n for r, t in text.items() if r.startswith("ch2/sounds/") for n in re.findall(r'"([a-z0-9_-]+)":', t)}
    bad += [f"groupe de sons du II : {r}" for r in files if re.fullmatch(r"ch2/sounds/(phase[23]|palier\d|outro)\.js", r)]
    # sons : ceux des listes des chapitres exclus, sauf s'ils servent aussi a ce qui est garde
    def snd(d):
        cfg = json.loads((d / "chapter.json").read_text(encoding="utf-8")).get("sounds", {})
        return {v["fichier"] if isinstance(v, dict) and "fichier" in v else n for n, v in cfg.items() if d.name != C2 or not garde or n in have2}
    garde = True
    needed = set().union(*(snd(d) for d in chapters if not _out(d.name[2])))
    garde = False
    needed |= {f.stem for f in (ROOT / "site/src/sounds").rglob("*.mp3")}
    needed |= set(re.findall(r'"([\w-]+)"', re.search(r"SONS_COUR = \(([^)]*)\)", (ROOT / "build/build_site.py").read_text(encoding="utf-8"))[1]))
    have = {(ROOT / "shared/sounds" / (n + ".mp3")).read_bytes() for n in needed if (ROOT / "shared/sounds" / (n + ".mp3")).is_file()}
    for d in chapters:
        if _out(d.name[2]) or d.name == C2:
            for n in sorted(snd(d) - needed):
                data = (ROOT / "shared/sounds" / (n + ".mp3")).read_bytes()
                if data not in have and base64.b64encode(data).decode() in blob:
                    bad.append(f"son de {d.name}{' (phases II et III)' if d.name == C2 else ''} : {n}")
    img = images()
    bad += [f"image d'un chapitre exclu : {r}" for r in files if r.startswith("img/") and Path(r).stem not in img]
    assert not bad, "demo : contenu exclu present\n  " + "\n  ".join(bad[:40])
    print("controle demo : OK (%d fichiers, %d lignes et %d textes exclus cherches)" % (len(files), len(out_lines), len(out_words)))
