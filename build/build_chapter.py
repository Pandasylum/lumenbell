"""Construit le jeu d'un chapitre : morceaux de src/ (ordre : src/parts.txt, via assemble.py) -> build/out/chapters/<id>/index.html (intermediaire, hors git ; consomme par build_site.py) + zip itch.io.
Usage : python3 build/build_chapter.py <id>      ex. ch1-ember-bridge, ch2-silent-bells (dossier de chapters/)
Parametres : chapters/<id>/chapter.json = {id, title, dist, zip} (chemins relatifs a la racine).
Ecarts avec la source : meta propre a l'hebergeur d'artefacts retiree, polices Google remplacees par build/fonts.css inlinees,
commentaires JS/CSS/HTML retires de la sortie (build/strip.py ; les sources gardent les leurs).
Sons : un seul dossier pour tout le jeu, shared/sounds/ (un .mp3 mono par son, sans doublon). Chaque chapitre liste ceux qu'il prend dans
chapters/<id>/chapter.json ("sounds": {nom joue: groupe} ou {nom joue: {"fichier": nom du .mp3, "groupe": groupe}}) ; seuls les sons listes sortent de la page :
un petit .js par groupe, a cote de index.html (<sortie>/sounds/<groupe>.js, base64 dedans), charge a la demande par LB.audio (balise script
ajoutee par shared/js/12-audio.js). Groupe "commun" = toujours charge ; sinon un groupe par scene (menu, intro, phase1...).
La page ne porte que la liste des groupes (window.LB_PACKS). Aucun dossier ou aucun .mp3 : sortie identique, aucun fichier ajoute.
Videos (cinematiques filmees, shared/js/42-film.js) : un seul dossier pour tout le jeu, shared/videos/ ; chapter.json en donne la liste ("videos": {scene: nom du .mp4}).
La page porte window.LB_FILMS (dossier et noms) ; les fichiers sont copies dans <sortie>/videos/ (site assemble : site/videos/, une seule copie, build_site.py).
Le zip itch.io du chapitre embarque index.html et ces fichiers. Voir docs/decisions/2026-11-28-charger-par-scene.md.
"""
import base64, json, re, shutil, sys, zipfile
from pathlib import Path
sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
import assemble
from assemble import source, chapters
from strip import strip_page
ROOT = Path(__file__).resolve().parent.parent


def cut(s, old, new):
    """Remplace old par new, en exigeant une occurrence unique (la source ne doit pas avoir bouge)."""
    assert s.count(old) == 1, (s.count(old), old[:80])
    return s.replace(old, new)


def mono(data, name):
    """Vrai si la premiere trame MPEG du fichier est mono (mode de canal 3) ; saute une etiquette ID3v2."""
    i = 0
    if data[:3] == b"ID3":
        i = 10 + ((data[6] & 127) << 21 | (data[7] & 127) << 14 | (data[8] & 127) << 7 | (data[9] & 127))
    while i + 4 <= len(data):
        if data[i] == 0xFF and data[i + 1] & 0xE0 == 0xE0 and data[i + 1] & 0x06:  # synchro + couche valide
            return data[i + 3] >> 6 == 3
        i += 1
    sys.exit(f"son illisible (aucune trame MPEG) : {name}")


def sounds(cid=None, dirs=None):
    """{nom: base64} des .mp3 de shared/sounds/ puis chapters/<id>/sounds/ (ou des dossiers dirs, dans l'ordre : meme nom, le dernier
    l'emporte), tries par nom (sortie reproductible). Sert aussi au hub (build/build_site.py, site/src/sounds/)."""
    found = {}
    for d in dirs or (ROOT / "shared/sounds", ROOT / "chapters" / cid / "sounds"):
        if d.is_dir():
            for f in sorted(d.glob("*.mp3")):
                found[f.stem] = f
    out = {}
    for n in sorted(found):
        data = found[n].read_bytes()
        if not re.fullmatch(r"[a-z0-9_-]+", n):
            sys.exit(f"nom de son invalide (a-z 0-9 _ -) : {found[n]}")
        if not mono(data, found[n]):
            sys.exit(f"son non mono (attendu : mp3 mono) : {found[n]}")
        out[n] = base64.b64encode(data).decode("ascii")
    return out


COMMON = "commun"  # groupe de la racine de sounds/ (toujours charge et garde par LB.audio)


def sound_entries(cid):
    """[(nom, fichier, groupe)] de la liste "sounds" de chapters/<id>/chapter.json : {nom: groupe} ou {nom: {"fichier": ..., "groupe": ...}}
    (fichier = nom du .mp3 dans shared/sounds/ quand il differe du nom joue par le jeu). Groupe "commun" = racine, charge d'office."""
    cfg = json.loads((assemble.CH_DIR / cid / "chapter.json").read_text(encoding="utf-8"))
    out = []
    for n, v in sorted(cfg.get("sounds", {}).items()):
        g, fich = (v, n) if isinstance(v, str) else (v["groupe"], v.get("fichier", n))
        out.append((n, fich, g))
    return out


def sound_groups(cid):
    """{groupe: {nom: base64}} : les .mp3 mono de shared/sounds/ (un seul dossier pour tout le jeu) que chapters/<id>/chapter.json liste.
    Un son non liste n'est pas emballe. Groupe COMMON = toujours charge ; sinon groupe charge par scene. Meme nom dans deux groupes : erreur.
    Groupes et noms tries (sortie reproductible)."""
    found, where = {}, {}
    for n, fich, g in sound_entries(cid):
        f = ROOT / "shared/sounds" / (fich + ".mp3")
        if not f.is_file():
            sys.exit(f"liste de sons de {cid} : {fich}.mp3 absent de shared/sounds/")
        if g != COMMON and not re.fullmatch(r"[a-z0-9_-]+", g):
            sys.exit(f"nom de groupe invalide (a-z 0-9 _ -) : {g} ({n})")
        if not re.fullmatch(r"[a-z0-9_-]+", n) or not re.fullmatch(r"[a-z0-9_-]+", fich):
            sys.exit(f"nom de son invalide (a-z 0-9 _ -) : {n} / {fich}")
        if n in where and where[n] != g:
            sys.exit(f"le son {n!r} est dans deux groupes ({where[n]}, {g}) : un seul groupe par son")
        data = f.read_bytes()
        if not mono(data, f):
            sys.exit(f"son non mono (attendu : mp3 mono) : {f}")
        where[n] = g
        found.setdefault(g, {})[n] = base64.b64encode(data).decode("ascii")
    return {g: dict(sorted(found[g].items())) for g in sorted(found)}


def pack_js(g, snd):
    """Contenu du fichier du groupe g : pose les sons sur window.LB_SNDG[g] (lu puis retire par LB.audio au chargement)."""
    return f'(window.LB_SNDG=window.LB_SNDG||{{}})["{g}"]={{' + ",".join(f'"{n}":"{b}"' for n, b in snd.items()) + "};\n"


def write_packs(out_dir, groups):
    """Ecrit <out_dir>/sounds/<groupe>.js et supprime les .js perimes de ce dossier ; renvoie {chemin relatif a out_dir: texte}."""
    d = Path(out_dir) / "sounds"
    files = {f"sounds/{g}.js": pack_js(g, groups[g]) for g in groups}
    if d.is_dir():
        for f in d.glob("*.js"):
            if f"sounds/{f.name}" not in files:
                f.unlink()
        if not any(d.iterdir()):
            d.rmdir()
    for rel, text in files.items():
        f = Path(out_dir) / rel
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_text(text, encoding="utf-8")
    return files


def with_packs(doc, groups):
    """Ajoute window.LB_PACKS (liste des groupes de sons, sans aucun son) en tete du premier <script> ; a appeler apres strip_page. Aucun groupe : inchange."""
    if not groups:
        return doc
    return doc.replace("<script>", "<script>window.LB_PACKS=" + json.dumps(list(groups)) + ";\n", 1)


def videos(cid):
    """{scene: nom du .mp4 dans shared/videos/} : la liste "videos" de chapters/<id>/chapter.json (vide sans elle)."""
    v = json.loads((assemble.CH_DIR / cid / "chapter.json").read_text(encoding="utf-8")).get("videos", {})
    for n in v.values():
        if not re.fullmatch(r"video-[a-z0-9-]+", n):
            sys.exit(f"nom de video invalide (video-cN-scene) : {n}")
        if not (assemble.VIDEO_DIR / (n + ".mp4")).is_file():
            sys.exit(f"liste de videos de {cid} : {n}.mp4 absent de shared/videos/")
    return v


def with_films(doc, films):
    """Ajoute window.LB_FILMS (lu par LB.film) en tete du premier <script>. Aucune video : inchange."""
    if not films:
        return doc
    return doc.replace("<script>", "<script>window.LB_FILMS=" + json.dumps({"dossier": "videos/", "scenes": films}, separators=(",", ":")) + ";\n", 1)


def with_sounds(doc, snd):
    """Ajoute window.LB_SND (sons en base64) en tete du premier <script> du document, sans balise de plus ; a appeler apres
    strip_page (le base64 contient des « // »). Aucun son : document inchange."""
    if not snd:
        return doc
    data = "window.LB_SND={" + ",".join(f'"{n}":"{b}"' for n, b in snd.items()) + "};\n"
    doc = doc.replace("<script>", "<script>" + data, 1)  # premier script : la donnee existe avant l'IIFE du jeu
    print("sons :", len(snd), "fichiers,", len(data), "octets ajoutes")
    return doc


def build(cid):
    assert cid in chapters(), f"chapitre inconnu '{cid}' (connus : {chapters()})"
    cfg = json.loads((assemble.CH_DIR / cid / "chapter.json").read_text(encoding="utf-8"))
    assert cfg["id"] == cid, cfg
    dist, zpath, title = ROOT / cfg["dist"], ROOT / cfg["zip"], cfg["title"]
    fonts = (ROOT / "build/fonts.css").read_text(encoding="utf-8")
    s = source(cid)
    # meta retiree (propre a l'hebergeur d'artefacts, sans effet ailleurs)
    s = cut(s, '<meta name="claude:viewport-fit-sides" content="cover">\n', "")
    # polices integrees (hors connexion) a la place de Google Fonts
    s, n = re.subn(r'<link rel="preconnect"[^>]*>\s*|<link href="https://fonts\.googleapis\.com[^>]*>\s*', "", s)
    assert n == 3, n
    if s.startswith("<!doctype html>"):      # page complete (Chapitre II) : le <style> suit le <title>
        s = cut(s, f"<title>{title}</title>\n<style>\n", f"<title>{title}</title>\n<style>\n" + fonts + "\n")
        assert s.count("<script>") == 1 and s.count("</script>") == 1  # le jeu seul
        doc = s
    else:                                    # fragment (Chapitre I) : l'en-tete est ecrit ici
        s = s.replace("<style>", "<style>\n" + fonts + "\n", 1)
        i = s.index("</style>") + len("</style>")
        head = '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
        extra = '\n<style>html{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}</style>'
        doc = head + s[:i] + extra + "\n</head>\n<body>\n" + s[i:].lstrip("\n") + "\n</body>\n</html>\n"
    assert "fonts.googleapis" not in doc and "fonts.gstatic" not in doc
    full = len(doc.encode("utf-8"))
    doc = strip_page(doc)
    groups = sound_groups(cid)
    doc = with_packs(doc, groups)
    films = videos(cid)
    doc = with_films(doc, films)
    dist.parent.mkdir(parents=True, exist_ok=True)
    dist.write_text(doc, encoding="utf-8")
    packs = write_packs(dist.parent, groups)  # sons : hors de la page, un .js par groupe a cote de index.html
    vdir = dist.parent / "videos"
    shutil.rmtree(vdir, ignore_errors=True)
    if films:
        vdir.mkdir()
    for n in films.values():
        shutil.copyfile(assemble.VIDEO_DIR / (n + ".mp4"), vdir / (n + ".mp4"))
    zpath.parent.mkdir(parents=True, exist_ok=True)
    # date fixe : le zip est identique d'un build a l'autre
    with zipfile.ZipFile(zpath, "w") as z:
        for rel, text in {"index.html": doc, **packs}.items():
            info = zipfile.ZipInfo(rel, date_time=(1980, 1, 1, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            z.writestr(info, text)
        for n in sorted(films.values()):  # deja compressees
            z.writestr(zipfile.ZipInfo(f"videos/{n}.mp4", date_time=(1980, 1, 1, 0, 0, 0)), (vdir / (n + ".mp4")).read_bytes())
    if packs:
        print("sons :", len(packs), "groupes hors de la page,", sum(len(t) for t in packs.values()), "octets (", ", ".join(f"{g} {len(groups[g])}" for g in groups), ")")
    print("OK", len(doc.encode("utf-8")), "octets (", full, "avant retrait des commentaires ) ->", dist)
    return dist


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("usage : python3 build/build_chapter.py <id>   (" + ", ".join(chapters()) + ")")
    build(sys.argv[1])
