#!/usr/bin/env python3
"""Relevé des sons : où chacun joue (effets des tables SFX / SND_FX des chapitres), niveau effectif mesuré face à la musique du chapitre, brillance.

python3 tools/son/fonte/releve.py [sortie.md]   (défaut : tools/son/fonte/RELEVE.md)
Niveau effectif = intensité « téléphone » du fichier (mesure.lufs_tel) + gain du code (volume de la table × SFX_MASTER × bus sfx du chapitre) ; musique = fichier × volume de jeu.
Écart = niveau effectif − musique de combat du chapitre (négatif = sous la musique).
"""
import json, math, os, re, sys
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mesure import mesure  # noqa: E402


def famille(n):
    from fonte import famille as f
    return f(n)

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
SND = os.path.join(ROOT, 'shared', 'sounds')
CH = {'ch1': ('ch1-ember-bridge', '04-sfx.js', 1.0, 'musique-c1-p1', .6),
      'ch2': ('ch2-silent-bells', '04-sfx.js', .675, 'musique-c2-p1', .7),
      'ch3': ('ch3-hollow-roots', '84-sfx.js', .675, 'musique-c3-p1', .7),
      'ch4': ('ch4-frostbound', '04-sfx.js', .675, 'musique-c4-p1', .6)}
SFX_MASTER = .7
# 21 déc. (Kevin : bruitages un peu plus forts face à la musique, « pas beaucoup ») : en jeu, le bus sfx de LB.setup est RELIEF fois le bus de CH,
# qui reste la référence de calage des fichiers (fonte.py) : relancer la fonte ne défait pas le relief.
RELIEF = 10 ** (1.5 / 20)
# 22 déc. : les musiques à vrais instruments sont plus fortes que celles sur lesquelles les fichiers sont calés. REF_MUS = niveau de la musique de combat au calage
# (fonte.py vise toujours ce niveau : aucun fichier à refaire) ; le bus sfx de chaque chapitre rattrape l'écart en plus du RELIEF (relief(ch)).
REF_MUS = {'ch1': -25.6, 'ch2': -24.6, 'ch3': -26.6, 'ch4': -26.6}
HAUSSE = {'ch1': 2.7, 'ch2': 3.3, 'ch3': 2.7, 'ch4': 2.5}  # dB


def relief(ch):
    return RELIEF * 10 ** (HAUSSE[ch] / 20)


def usages(ch):
    d, f, bus, _, _ = CH[ch]
    src = open(os.path.join(ROOT, 'chapters', d, 'src', 'js', f), encoding='utf-8').read()
    j = json.load(open(os.path.join(ROOT, 'chapters', d, 'chapter.json')))['sounds']
    alias = {k: (v['fichier'] if isinstance(v, dict) else k) for k, v in j.items()}
    out = {}
    if ch == 'ch1':
        for m in re.finditer(r"'([a-z0-9-]+)':\{v:([.\d]+)", src):
            out.setdefault(m.group(1), []).append(('SFX', float(m.group(2))))
    elif ch == 'ch4':
        for m in re.finditer(r"([A-Za-z0-9]+):\['([a-z0-9-]+)',([.\d]+)", src):
            out.setdefault(m.group(2), []).append((m.group(1), float(m.group(3))))
    else:
        for m in re.finditer(r"([A-Za-z0-9]+|'fx:[a-z]+'):\[((?:\[[^\]]*\],?)+)\]", src):
            for c in re.finditer(r"\['([a-z0-9-]+)',([.\d]+)", m.group(2)):
                out.setdefault(c.group(1), []).append((m.group(1).strip("'"), float(c.group(2))))
    return out, alias, bus


def main():
    dst = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), 'RELEVE.md')
    names = sorted(f[:-4] for f in os.listdir(SND) if f.endswith('.mp3'))
    with ThreadPoolExecutor(4) as ex:
        M = dict(zip(names, ex.map(lambda n: mesure(os.path.join(SND, n + '.mp3')), names)))
    L = ['# Relevé des sons (généré par tools/son/fonte/releve.py)', '',
         'Niveau effectif (LUFS « téléphone », trames actives) = fichier + gain du code ; écart = effectif − musique de combat P1 du chapitre (au volume de jeu) ; famille et cible : tools/son/fonte/fonte.py.',
         'cent = centroïde spectral (Hz), hf = part au-dessus de 5 kHz, ton = pureté tonale (> 0,6 : cristallin), queue = crête → −30 dB (s).', '']
    for ch, (d, f, bus, mus, mv) in CH.items():
        u, alias, bus = usages(ch)
        mref = M[mus]['lufs_tel'] + 20 * math.log10(mv)
        L += ['## %s · musique de combat %.1f LUFS (centroïde %d Hz)' % (ch, mref, M[mus]['cent']), '',
              '| son (fichier) | famille | effets | vol. max | fichier LUFS | effectif | écart | cent | hf | ton | queue |', '|---|---|---|---|---|---|---|---|---|---|---|']
        for n in sorted(u):
            fn = alias.get(n, n)
            m = M.get(fn)
            if not m:
                continue
            v = max(x[1] for x in u[n])
            eff = m['lufs_tel'] + 20 * math.log10(v * SFX_MASTER * bus * relief(ch))
            fx = ', '.join(sorted({x[0] for x in u[n]}))[:60]
            L.append('| %s%s | %s | %s | %.2f | %.1f | %.1f | %+.1f | %d | %.2f | %.2f | %.2f |' % (
                n, '' if fn == n else ' (%s)' % fn, famille(fn), fx, v, m['lufs_tel'], eff, eff - mref, m['cent'], m['hf'], m['ton'], m['queue']))
        L.append('')
    open(dst, 'w', encoding='utf-8').write('\n'.join(L) + '\n')
    json.dump(M, open('/tmp/fonte-mesures.json', 'w'), indent=0)
    print(dst)


if __name__ == '__main__':
    main()
