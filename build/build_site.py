"""Assemble le site complet du jeu (web, itch.io, APK) : le hub et les chapitres, chacun autonome.
Usage : python3 build/build_site.py   (lance build_chapter.py de chaque chapitre, puis recopie leurs sorties intermediaires tel quel)
Doublons : voir dedoublonne() (site/fonts.css, site/sons.js).
Entree : site/src/ (morceaux du hub, ordre : site/src/parts.txt, '@shared' = shared/parts.txt, comme un chapitre ;
         sons du hub : site/src/sounds/*.mp3, integres en base64 dans window.LB_SND ; sons d'un chapitre : hors de la page, un .js par groupe
         dans site/<chN>/sounds/, recopies tels quels depuis build/out/chapters/<chapitre>/sounds/ ; les fichiers perimes de ces dossiers sont supprimes),
         build/fonts.css (polices de la serie inlinees, Alegreya SC + Alegreya Sans, comme les chapitres), build/out/chapters/<chapitre>/index.html (intermediaire, ignore par git)
Sortie : site/index.html (hub), site/img/*.webp (copie de site/src/img/), site/ch1/index.html, site/ch2/index.html (+ site/chN/sounds/<groupe>.js), build/out/lumenbell-site.zip (sans site/src ; sons des chapitres compris)
LB_DEMO=1 : version demo (voir build/demo.py), dans build/out/demo/.
Reproductible : meme entree, memes octets (zip a date fixe) ; l'empreinte du site est affichee a la fin.
Un chapitre de plus : une ligne dans CHAPTERS (et son entree dans HUB_CH, site/src/js/10-hub.js).
"""
import hashlib
import base64, hashlib, json, os, re, shutil, sys, zipfile
from pathlib import Path
sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
from strip import strip_js, strip_page
from build_chapter import build as build_chapter, pack_js, sounds, with_sounds
from assemble import ROOT, _listed, _read, _svg, _no_stray, shared_parts, gate_expand
import demo
DEMO = os.environ.get("LB_DEMO") == "1"  # version demo (build/demo.py) : sortie build/out/demo/, site/ intact
SITE = ROOT / "site"
SRC = SITE / "src"
IMAGES = SRC / "img"      # images du Tutoriel (.webp), recopiees telles quelles dans site/img/ (chargees une scene a la fois)
SOUNDS = SRC / "sounds"  # sons du hub (.mp3 mono), integres comme ceux d'un chapitre (window.LB_SND)
CARTE = SRC / "carte"    # carte du monde (images sans secret, brume, noms) : un seul fichier, site/carte.js, charge a l'ouverture de la carte (shared/js/43-carte.js)
DEPART = SRC / "depart"  # la signature du studio au lancement (PC, APK)
COUR = SOUNDS / "cour"   # cour d'entrainement : ses sons et sa musique, hors de la page (site/sounds/cour.js), charges a son ouverture
SONS_NUIT = ("grondement", "grosse-cloche", "lampe-eteinte", "sourd-profond")  # revelation de la septieme tour (09-hub-septieme.js) : sons du jeu, charges avec la scene (site/sounds/nuit.js)
SONS_COUR = ("bouclier-brise", "bourdon-c2", "clochette", "relache", "veilleur-blocage", "veilleur-esquive", "veilleur-touche")  # sons du jeu qu'elle reprend (shared/sounds/)
OUT = ROOT / "build/out"
# dossier du site -> id du chapitre (build_chapter.build le construit en intermediaire)
CHAPTERS = [("ch1", "ch1-ember-bridge"), ("ch2", "ch2-silent-bells"), ("ch3", "ch3-hollow-roots"), ("ch4", "ch4-frostbound"),
            ("ch5", "ch5-ashen-vigil"), ("ch6", "ch6-the-breach"), ("ch7", "ch7-the-first-bell")]

FONTS_CSS = "fonts.css"  # polices de la serie, une seule copie pour tout le site
SONS_JS = "sons.js"      # sons que plusieurs chapitres prennent, une seule copie (window.LB_DUP)

FERMEES = ()  # fichiers des tours pas encore ouvertes (prefixes) : dans site/ pour les tests, absents du zip, de l'APK et du .exe publies ; la version d'essai les garde. Vide : les sept tours sont sorties

def dedoublonne(files):
    """Site assemble seulement (web, itch.io, APK) : les polices, inlinees dans chaque page, deviennent un fichier commun ; un son present dans
    les groupes de plusieurs chapitres passe dans SONS_JS et les groupes le designent. Les zips d'un chapitre seul (build/out) restent autonomes."""
    fonts = (ROOT / "build/fonts.css").read_text(encoding="utf-8")
    entry = re.compile(r'"([a-z0-9_-]+)":"([A-Za-z0-9+/=]+)"')
    packs = [r for r in files if "/sounds/" in r]
    count = {}
    # une tour fermee n'alourdit pas SONS_JS, que toutes les pages chargent : elle s'y sert, elle n'y ajoute rien
    for r in [r for r in packs if not r.startswith(FERMEES)]:
        for _, b in entry.findall(files[r]):
            count[b] = count.get(b, 0) + 1
    dup = {hashlib.sha256(b.encode()).hexdigest()[:10]: b for b, n in count.items() if n > 1}
    key = {b: k for k, b in dup.items()}
    for r in packs:
        files[r] = entry.sub(lambda m: f'"{m[1]}":window.LB_DUP["{key[m[2]]}"]' if m[2] in key else m[0], files[r])
    for r in [r for r in files if r.endswith(".html")]:
        up, s = "../" * r.count("/"), files[r]
        assert s.count(fonts + "\n") == 1, r
        s = s.replace(fonts + "\n", "")
        assert s.count("<style>\n") == 1, r
        s = s.replace("<style>\n", f'<link rel="stylesheet" href="{up}{FONTS_CSS}">\n<style>\n')
        if any(p.startswith(r.rsplit("/", 1)[0] + "/sounds/") and "LB_DUP" in files[p] for p in packs):
            assert s.count("<script>") == 1, r
            s = s.replace("<script>", f'<script src="{up}{SONS_JS}"></script>\n<script>')
        files[r] = s
    files[FONTS_CSS] = fonts
    if dup:
        files[SONS_JS] = "window.LB_DUP={" + ",".join(f'"{k}":"{dup[k]}"' for k in sorted(dup)) + "};\n"

def carte_js():
    """window.LB_CARTE : le fond, les deux couches de brume de chaque zone et les donnees (chemin, noms). En script, pas en fetch : la page s'ouvre aussi en file://."""
    uri = lambda n: "data:image/webp;base64," + base64.b64encode((CARTE / n).read_bytes()).decode("ascii")
    o = {"fond": uri("carte.webp"), "brume": {str(z): [uri(f"brume-{z}{c}.webp") for c in "gd"] for z in range(1, 7)},
         "data": json.loads((CARTE / "carte.json").read_text(encoding="utf-8"))}
    return "window.LB_CARTE=" + json.dumps(o, ensure_ascii=False, separators=(",", ":")) + ";\n"

POSE_TETE = """<script id="poseTete">(()=>{try{const K='lb-carte-pose',r=sessionStorage.getItem(K);if(!r||!/[?&]from=/.test(location.search))return;sessionStorage.removeItem(K);const p=JSON.parse(r),e=document.createElement('div'),st=document.createElement('style'),v=document.createElement('div'),f=document.createElement('div'),a=new Image();
e.id='seuil';e.setAttribute('aria-hidden','true');e.style.cssText='position:fixed;inset:0;z-index:129;visibility:visible;background:#05060e';f.style.cssText='position:absolute;inset:0;background:url('+p.img+') center/100% 100% no-repeat;animation:lbPoseIn .25s ease both';
st.textContent=p.lan.css+'.veille img.veille-p{position:absolute;inset:0;width:100%;height:100%}@keyframes lbPoseIn{from{opacity:0}to{opacity:1}}';v.className='veille vu';v.innerHTML='<i style="--f:.1"></i>';a.className='veille-p';a.src=p.lan.bas;v.appendChild(a);e.append(f,v);document.head.appendChild(st);document.body.appendChild(e);requestAnimationFrame(()=>{window.__poseT=performance.now()})}catch(x){}})()</script>
"""   # la soie posee au Hub a l'appui sur Entrer (10-hub.js, poseDepose) : montree des le premier dessin de la page de la tour, lanterne comprise (animation du navigateur), avant toute lecture du code du jeu

def depart_html(hub):
    """depart.html : le hub lui-meme, precede de la signature courte de Pandasylum (PC et APK seulement, ouverte par pc/main.js et apk/capacitor.config.json).
    Le dessin est celui des fins du Chapitre VII (79-signature.js), repris tel quel dans un worker (depart-signature.js) : la page qui lit son code ne peut pas le ralentir.
    Le code du hub y est mis de cote (#hubjs) et lance par le bloc de signature, une fois le dessin et le son partis. Rend (page, worker)."""
    b64 = lambda p: base64.b64encode(p.read_bytes()).decode("ascii")
    ch7 = ROOT / "chapters/ch7-the-first-bell"
    dessin = (ch7 / "src/js/79-signature.js").read_text(encoding="utf-8")
    worker = strip_js((DEPART / "signature-worker.js").read_text(encoding="utf-8").replace("/*@dessin*/", dessin))
    pre = strip_page((DEPART / "depart-pre.html").read_text(encoding="utf-8"))
    for cle, p in (("@@CARTE@@", ch7 / "images/film-signature.webp"), ("@@SON@@", DEPART / "signature-courte.mp3")):
        assert pre.count(cle) == 1, cle
        pre = pre.replace(cle, b64(p))
    ouvre = "<script>window.LB_PACKS="
    assert hub.count(ouvre) == 1 and hub.count("<body>\n") == 1
    s = hub.replace(ouvre, '<script type="text/plain" id="hubjs">window.LB_PACKS=', 1).replace("<body>\n", "<body>\n" + pre, 1)
    return s, worker

def hub_source():
    out, own = [], set()
    for line, p in _listed(SRC):
        if line == "@shared":
            out += shared_parts()
            continue
        o = _read(p, line)
        if DEMO and Path(line).name in demo.HUB_STUBS:   # la demo n'embarque ni la 7e tour, ni les fins : un fichier vide de dessin a la place
            o = (o[0], (ROOT / "build/demo-hub" / demo.HUB_STUBS[Path(line).name]).read_text(encoding="utf-8"))
        out.append((o[0], _svg(o[1], o[0])))
        own.add(o[0])
    own |= {f.relative_to(ROOT).as_posix() for f in SOUNDS.rglob("*.mp3")}  # sons du hub : integres a part (with_sounds, COUR)
    own |= {f.relative_to(ROOT).as_posix() for f in IMAGES.glob("*.webp")}
    own |= {f.relative_to(ROOT).as_posix() for f in DEPART.glob("*")}  # la page de lancement (depart_html)
    own |= {f.relative_to(ROOT).as_posix() for f in CARTE.glob("*") if f.suffix in (".webp", ".json")}
    _no_stray(SRC, own)
    # ecran de demarrage : regles de shared/css/gate.css ; le halo du bouton lit --lanternRgb (posee ci-dessous depuis LB.WATCHER_T)
    return "".join(t for _, t in gate_expand(out, rgb="var(--lanternRgb)"))

s = hub_source()
if DEMO:
    assert os.environ.get("LB_ESSAI") != "1", "pas d'essai en demo"
    s = demo.cut(s)
    CHAPTERS = [c for c in CHAPTERS if int(c[0][2:]) in demo.KEEP]
    SITE, OUT = demo.OUT / "site", demo.OUT
assert s.startswith("<!doctype html>\n<html lang=\"en\">\n<head>\n")
assert s.count("<style>\n") == 1 and s.count("<script>") == 1 and s.count("</script>") == 2  # le jeu + le petit script de langue <script id="fpLang"> (premier rendu)
assert "fonts.googleapis" not in s and "fonts.gstatic" not in s
# couleur de la lanterne pour le premier rendu : lue dans la table (une seule source), jamais ecrite en dur dans le CSS
_lt = re.search(r"lantern:\{idle:'(#[0-9a-fA-F]{6})'", (ROOT / "shared/js/20-watcher.js").read_text(encoding="utf-8")).group(1)
s = s.replace("__LANTERN_RGB__", ",".join(str(int(_lt[i:i + 2], 16)) for i in (1, 3, 5))).replace("__LANTERN__", _lt)
assert "__LANTERN" not in s
s = s.replace("<style>\n", "<style>\n" + (ROOT / "build/fonts.css").read_text(encoding="utf-8") + "\n", 1)
low = s.lower()
assert "couronne" not in low and "crown" not in low, "nom secret du lore dans le hub"
s = strip_page(s)  # commentaires JS/CSS/HTML retires de la sortie (les sources gardent les leurs)
s = with_sounds(s, sounds(dirs=[SOUNDS]))  # dans le script du jeu (le seul <script> nu), apres strip_page
assert s.count("<script>window.LB_SND=") == 1
s = s.replace("<script>window.LB_SND=", '<script>window.LB_PACKS=%s;\nwindow.LB_SND=' % ('["cour"]' if DEMO else '["cour","nuit"]'), 1)   # la demo n'a pas la revelation de la 7e tour
partages = sounds(dirs=[ROOT / "shared/sounds"])
files = {"index.html": s, "sounds/cour.js": pack_js("cour", dict(sorted({**{n: partages[n] for n in SONS_COUR}, **sounds(dirs=[COUR])}.items()))),
         "sounds/nuit.js": pack_js("nuit", {n: partages[n] for n in SONS_NUIT})}
if DEMO:
    del files["sounds/nuit.js"]
for d, cid in CHAPTERS:
    dist = build_chapter(cid, demo.cut, demo.OUT / "chapters") if DEMO else build_chapter(cid)
    files[d + "/index.html"] = dist.read_text(encoding="utf-8")
    if not DEMO:
        assert files[d + "/index.html"].count("<body>\n") == 1
        files[d + "/index.html"] = files[d + "/index.html"].replace("<body>\n", "<body>\n" + POSE_TETE, 1)
    for nom in ("sounds", "images"):  # sons (groupes) et images peintes du chapitre, hors de la page
        for f in sorted((dist.parent / nom).glob("*.js")):
            files[f"{d}/{nom}/{f.name}"] = f.read_text(encoding="utf-8")
dedoublonne(files)
if not DEMO:   # la carte montree dans une tour a la premiere entree (shared/js/27-seuil.js) : le meme code qu'au hub et son bruit de soie, charges seulement alors
    files["carte-vue.js"] = ("window.LB_CARTE_VUE=LB=>{'use strict';\n" + strip_js((SRC / "js/08-carte.js").read_text(encoding="utf-8"))
                             + "\nLB.audio.add('carte','" + sounds(dirs=[SOUNDS])["carte"] + "');\n};\n")
if not DEMO:   # rien dans les demos : le joueur entre tout de suite
    files["depart.html"], files["depart-signature.js"] = depart_html(files["index.html"])
files["carte.js"] = carte_js()   # la carte des Fleches, comme la voit un nouveau joueur : les tours III a VI sous la brume
# version des couches brodees gardees sur l'appareil (08-carte.js) : le code de la carte et ses images ; un changement jette les anciennes
VCARTE = hashlib.sha1(((SRC / "js/08-carte.js").read_text(encoding="utf-8") + files["carte.js"]).encode("utf-8")).hexdigest()[:10]
for rel in files:
    if isinstance(files[rel], str) and "@@VCARTE@@" in files[rel]:
        files[rel] = files[rel].replace("@@VCARTE@@", VCARTE)
if os.environ.get("LB_ESSAI", "1") != "1":  # APK ou .exe a publier (android.yml, windows.yml) : rien d'une tour fermee
    files = {r: t for r, t in files.items() if not r.startswith(FERMEES)}
    for d in FERMEES:
        shutil.rmtree(SITE / d, ignore_errors=True) if d.endswith("/") else (SITE / d).unlink(missing_ok=True)
IMGS = [f for f in sorted(IMAGES.glob("*.webp")) if not DEMO or f.stem in demo.images()]
if os.environ.get("LB_ESSAI", "1") != "1":
    IMGS = [f for f in IMGS if not f"img/{f.name}".startswith(FERMEES)]
for f in IMGS:
    files["img/" + f.name] = f.read_bytes()
if DEMO:
    demo.control(files)
if DEMO and demo.CRAZY:   # le SDK dans la tete de chaque page, avant le jeu
    for r in [r for r in files if r.endswith(".html")]:
        assert files[r].count("</head>") == 1, r
        files[r] = files[r].replace("</head>", '<script src="%s"></script>\n</head>' % demo.SDK)
octets = lambda t: t if isinstance(t, bytes) else t.encode("utf-8")
for rel, text in files.items():
    f = SITE / rel
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_bytes(octets(text))
for f in (SITE / "img").glob("*"):  # image retiree des sources
    if f"img/{f.name}" not in files:
        f.unlink()
for d, _ in CHAPTERS:  # aucun fichier perime dans site/ : un groupe retire ou renomme disparait
    for nom in ("sounds", "images"):
        sd = SITE / d / nom
        if sd.is_dir():
            for f in sd.glob("*.js"):
                if f"{d}/{nom}/{f.name}" not in files:
                    f.unlink()
            if not any(sd.iterdir()):
                sd.rmdir()
OUT.mkdir(parents=True, exist_ok=True)
h = hashlib.sha256()
with zipfile.ZipFile(OUT / (demo.ZIP if DEMO else "lumenbell-site.zip"), "w") as z:
    for rel in sorted(files):
        b = octets(files[rel])
        h.update(rel.encode() + b"\0" + b + b"\0")
        if rel.startswith(FERMEES):
            continue
        info = zipfile.ZipInfo(rel, date_time=(1980, 1, 1, 0, 0, 0))
        info.compress_type = zipfile.ZIP_DEFLATED
        info.external_attr = 0o644 << 16
        z.writestr(info, b)
print("OK", len(files), "fichiers ->", SITE, "| empreinte", h.hexdigest())
