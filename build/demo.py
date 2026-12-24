"""Version demo (itch.io, Steam) : la meme recette de build, avec une option. `LB_DEMO=1 python3 build/build_site.py`
ecrit build/out/demo/ (site/ et le zip) ; le jeu complet (site/) n'est ni lu ni touche.
La demo ne contient que le hub, le Tutoriel et les chapitres de KEEP : rien des autres chapitres n'est dans les fichiers.
cut() retire des morceaux communs et du hub ce qui appartient aux autres chapitres ; control() echoue si quelque chose s'y glisse.
Chaque retrait exige de trouver sa cible : une source qui bouge arrete le build au lieu de laisser passer.
"""
import base64, re
from pathlib import Path
from strip import strip_js

ROOT = Path(__file__).resolve().parent.parent
KEEP = (1,)          # chapitres de la demo. La coupe prevue (phase I du II) demandera de separer les phases du II : pas encore fait.
OUT = ROOT / "build/out/demo"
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
        out = (cid[0].isdigit() and _out(cid[0])) or (grp.isdigit() and _out(grp))
        (gone if out else kept).add(g)
        if out:
            removed.add(line)
        return "" if out else line
    s, n = re.subn(r'^ \{id:"(?P<id>[^"]+)",grp:"?(?P<grp>\w+)"?,g:"(?P<g>[^"]+)".*?\n', feat, s, flags=re.M)
    assert n > 40 and gone, "demo : table LB.FEATS introuvable"
    for g in sorted(gone - kept):
        s = _drop(s, r"^ +case'" + g + r"':.*?(?=^ +case'|^  \}\n)")
    for n_ in (1, 2, 3, 4):
        if _out(n_):
            s = _drop(s, r"^ %d:\{num:'[IVX]+',n:.*?\n" % n_)
    for name in ("CHF", "PHF", "RIRE"):
        m = re.search(r"^const %s=\{(.*?)\};[^\n]*\n" % name, s, re.S | re.M)
        assert m, name
        entries = re.findall(r"(?:'(\d):[^']*'|\b(\d)):(\{[^}]*\}|\[\[.*?\]\]|'[^']*')", m.group(1))
        keys = re.findall(r"('\d:[^']*'|\b\d):(?:\{[^}]*\}|\[\[.*?\]\]|'[^']*')", m.group(1))
        assert entries and len(entries) == len(keys), name
        body = ",".join(f"{k}:{v}" for k, (a, b, v) in zip(keys, entries) if not _out(a or b))
        removed.add(m.group(0))
        s = s[:m.start()] + "const %s={%s};\n" % (name, body) + s[m.end():]
    s = _drop(s, r"const DEF_TOURS=3,", "const DEF_TOURS=%d," % max(KEEP))
    # Tutoriel : les gestes qu'un chapitre absent ouvrirait ne sont plus proposes
    ch = dict(re.findall(r"(\w+):(\d)", re.search(r"ch:\{([^}]*)\},\s*/\* chapitre qui ouvre", s).group(1)))
    ids = re.search(r"LB\.TUTO_T=\{ids:\[([^\]]*)\]", s).group(1).replace("'", "").split(",")
    s = _drop(s, r"LB\.TUTO_T=\{ids:\[[^\]]*\]", "LB.TUTO_T={ids:[%s]" % ",".join(f"'{i}'" for i in ids if not _out(ch[i])))
    if not hub:
        return s
    # hub : tours, leurs elements, et les scenes du Tutoriel qui montrent un autre chapitre
    for n_ in (2, 3, 4):
        if _out(n_):
            if n_ == 4:
                s = _drop(s, r"^if\(HUB_ESSAI\)HUB_CH\.push.*?\n")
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
    if all(_out(n_) for n_ in (2, 3, 4)):
        s = _drop(s, r"^  else if\(P\.sol==='recifs'\).*?(?=^  c\.fillStyle=lg\(c,0,0,0,yB\*\.5)")
    else:
        raise AssertionError("demo : garder aussi les pays des chapitres retenus (09-carillon.js)")
    if _out(2):
        s = _drop(s, r"/\* -+ eau de la tour II.*?(?=/\* fils entre les tours)")
        s = _drop(s, r"else if\(el==='eau'\)eau\(c,x,y,s,n,f\);")
        s = _drop(s, r",2:'eau'")
    if _out(3):
        s = _drop(s, r"/\* ===== Élément de la tour III.*?(?=/\* vue : avancée)")
        s = _drop(s, r"else if\(el==='ronce'&&f>\.01\)\{.*?t0\.x=q\}\}")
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
    lines = lambda t: {l.strip() for l in strip_js(t).splitlines() if len(l.strip()) > 60}
    Q = r'''\'(?:[^\'\\\n]|\\.)*\'|"(?:[^"\\\n]|\\.)*"'''
    def words(t):   # les textes a l'ecran, en deux langues : _('en','fr') et {en:'..',fr:'..'}
        t = strip_js(t)
        pairs = re.findall(r"_\(\s*(%s)\s*,\s*(%s)" % (Q, Q), t) + re.findall(r"\ben:\s*(%s)\s*,\s*fr:\s*(%s)" % (Q, Q), t)
        return {w[1:-1] for p in pairs for w in p if len(w) > 14 and " " in w}
    srcs = lambda d: [f.read_text(encoding="utf-8") for f in sorted(d.rglob("*.js"))]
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
    # sons : ceux des listes des chapitres exclus, sauf s'ils servent aussi a ce qui est garde
    def snd(d):
        import json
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
