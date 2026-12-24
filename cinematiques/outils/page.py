"""Page de tournage : la source d'un chapitre avec les dessins d'origine de ses cinematiques (cinematiques/<cN>/*.js, ordre : parts.txt), poses juste avant js/96-loop.js.
Usage : python3 cinematiques/outils/page.py ch1   ->  build/out/tournage-ch1.html (hors git) ; filmee par filme.js.
Les dessins vivent dans l'IIFE du chapitre et se declarent dans LB.film.dessins (shared/js/42-film.js) : le jeu les dessine alors a la place de la video."""
import sys
from pathlib import Path
sys.dont_write_bytecode = True
ROOT = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(ROOT / "build"))
from assemble import parts, chapters


def page(ch):
    base = ROOT / "cinematiques" / ch.replace("ch", "c")
    listed = [l.strip() for l in (base / "parts.txt").read_text(encoding="utf-8").splitlines() if l.strip() and not l.startswith("#")]
    stray = {f.name for f in base.glob("*.js")} - set(listed)
    assert not stray, f"dessins absents de {base.name}/parts.txt : {stray}"
    out = []
    for name, text in parts(next(c for c in chapters() if c.startswith(ch + "-"))):
        if name.endswith("/96-loop.js"):
            out += [(base / l).read_text(encoding="utf-8") for l in listed]
        out.append(text)
    s = "".join(out)
    a = "const LB={};"
    assert s.count(a) == 1
    return s.replace(a, a + "window.__dedans=c=>eval(c);")  # filme.js pilote le jeu de l'interieur


if __name__ == "__main__":
    f = ROOT / f"build/out/tournage-{sys.argv[1]}.html"
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(page(sys.argv[1]), encoding="utf-8")
    print("OK", f)
