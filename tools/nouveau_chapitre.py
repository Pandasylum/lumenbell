"""Cree un chapitre neuf a partir du modele (tools/modele-chapitre/) : il se joue tout de suite, en blocs gris, avec tout le commun de shared/ branche.
Usage : python3 tools/nouveau_chapitre.py ch4-frostbound "Frostbound"
        python3 tools/nouveau_chapitre.py ch9-modele Modele --essai   (dans build/out/modele/, page construite, rien dans le jeu : tests/squelette.js modele)
Reperes remplaces dans chaque fichier du modele : {{ID}} ch4, {{N}} 4, {{ROMAIN}} IV, {{TITRE}}, {{DOSSIER}} ch4-frostbound, {{COL}} et {{RGB}} couleur du
chapitre (LB.CH_COL, shared/js/24-cine.js ; gris tant qu'elle n'y est pas), {{SORTIE}} et {{ZIP}} sorties du build.
Un chapitre qui existe deja n'est jamais ecrase."""
import re, shutil, sys
from pathlib import Path
sys.dont_write_bytecode = True
ROOT = Path(__file__).resolve().parent.parent
MODELE = ROOT / "tools/modele-chapitre"
ESSAI = ROOT / "build/out/modele"
ROMAIN = ["", "I", "II", "III", "IV", "V", "VI", "VII"]
GRIS = "#aab4c8"


def couleur(n):
    """Couleur du chapitre n dans LB.CH_COL, sinon GRIS."""
    table = re.search(r"LB\.CH_COL=\{([^}]*)\}", (ROOT / "shared/js/24-cine.js").read_text(encoding="utf-8")).group(1)
    return dict(re.findall(r"(\d):'(#[0-9a-f]{6})'", table)).get(str(n), GRIS)


def cree(dossier, titre, essai=False):
    m = re.fullmatch(r"(ch(\d))-[a-z0-9-]+", dossier)
    if not m:
        sys.exit("nom attendu : chN-nom, en minuscules (ex. ch4-frostbound)")
    if re.search(r"['\"<>&\\{}]", titre):
        sys.exit("titre sans guillemet, apostrophe, accolade ni chevron")
    n = 4 if essai else int(m[2])  # essai : le numero affiche reste dans la serie
    if not 1 <= n < len(ROMAIN):
        sys.exit("chapitre I a VII")
    base = ESSAI if essai else ROOT / "chapters"
    cible = base / dossier
    if essai:
        shutil.rmtree(ESSAI, ignore_errors=True)
    elif any(base.glob(m[1] + "-*")):
        sys.exit(f"{m[1]} existe deja dans chapters/ : rien n'est ecrase")
    col = couleur(n)
    sortie = "build/out/modele/page" if essai else f"build/out/chapters/{dossier}"
    vals = {"ID": m[1], "N": str(n), "ROMAIN": ROMAIN[n], "TITRE": titre, "DOSSIER": dossier, "COL": col,
            "RGB": ",".join(str(int(col[i:i + 2], 16)) for i in (1, 3, 5)), "SORTIE": sortie,
            "ZIP": "build/out/modele/modele.zip" if essai else f"build/out/{dossier.split('-', 1)[1]}-itch.zip"}
    for f in sorted(p for p in MODELE.rglob("*") if p.is_file()):
        texte = re.sub(r"\{\{(\w+)\}\}", lambda r: vals[r[1]], f.read_text(encoding="utf-8"))
        d = cible / f.relative_to(MODELE)
        d.parent.mkdir(parents=True, exist_ok=True)
        d.write_text(texte, encoding="utf-8")
    return cible


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if a != "--essai"]
    if len(args) != 2:
        sys.exit(__doc__)
    essai = "--essai" in sys.argv
    print("cree :", cree(*args, essai).relative_to(ROOT))
    if essai:
        sys.path.insert(0, str(ROOT / "build"))
        import assemble, build_chapter
        assemble.CH_DIR = ESSAI
        build_chapter.build(args[0])
    else:
        print("reste a faire : docs/RECETTES.md, « Chapitre »")
