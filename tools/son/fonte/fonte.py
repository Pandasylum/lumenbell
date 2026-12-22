#!/usr/bin/env python3
"""Fond les bruitages dans l'ambiance : les salit, les assombrit et les cale sous la musique de chaque chapitre (Kevin, 20 déc. : « trop propres, trop cristallins »).

python3 tools/son/fonte/fonte.py [nom ...]   (sans nom : tous les bruitages de shared/sounds/ et du hub ; musiques jamais touchées)

Part toujours du son brut (jamais du fichier déjà fondu : relancer ne cumule rien) :
- brut = /tmp/cc0dl/brut-<nom>.mp3 si tools/son/cc0/cc0.py vient de le fabriquer (cc0.py make <nom> appelle ce script lui-même),
  sinon le fichier de BRUT_REV (main avant la fonte) ; un son dont l'id a changé dans choix.py depuis BRUT_REV est refabriqué par cc0.py.
Recette, par famille (FAM, table ci-dessous) :
1. passe-haut (grondements parasites) ; 2. saturation douce un peu asymétrique (tanh) : moins « propre », graves audibles sur un téléphone ;
3. assise chaude (+2 dB vers 300 Hz) ; 4. étagère haute (−3 à −5 dB dès 3 kHz) et passe-bas : plus de cristal ; plus bas encore pour un son très brillant ;
5. volume : intensité « téléphone » (mesure.lufs_tel) calée sous la musique de combat de chaque chapitre où le son joue, au volume de sa table (SFX / SND_FX) :
   cris OFF.cri dB sous la musique, grands événements OFF.evt, coups OFF.coup, cloches OFF.cloche, bruits de vie OFF.vie (moyenne des chapitres, jamais plus de 2 dB
   au-dessus du plus exigeant) ; un son grave ne dépasse pas sa cible de K_MAX dB en pleine bande (casque) ; boucles, hub, sons sans table : intensité gardée ;
6. crête sous −1 dBFS (écrêtage doux), mono 44,1 kHz, 64 kb/s.
L'égalisation propre à chaque chapitre se fait en jeu, sur le bus des bruitages (LB.audio, teinte de LB.setup).
"""
import json, math, os, re, subprocess, sys
import numpy as np
from scipy.signal import butter, lfilter, resample_poly

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(HERE)))
sys.path.insert(0, HERE)
from mesure import decode, lufs_a, lufs_tel, SR  # noqa: E402
import releve  # noqa: E402

BRUT_REV = '739ee3a'  # main juste avant la fonte (PR 407 et 415 fusionnées)
DL = '/tmp/cc0dl'
SND = os.path.join(ROOT, 'shared', 'sounds')
HUB = os.path.join(ROOT, 'site', 'src', 'sounds')

# familles : passe-bas (Hz), saturation (tanh, 1 = aucune), étagère haute (dB dès 3 kHz), assise (dB vers 300 Hz)
FAM = {
    'cri':    {'lp': 7000, 'sat': 2.0, 'hs': -3, 'chaud': 2},
    'evt':    {'lp': 6500, 'sat': 2.2, 'hs': -3, 'chaud': 2},
    'coup':   {'lp': 6000, 'sat': 2.5, 'hs': -3, 'chaud': 2},
    'cloche': {'lp': 4500, 'sat': 1.4, 'hs': -5, 'chaud': 1},
    'vie':    {'lp': 5000, 'sat': 1.6, 'hs': -4, 'chaud': 1},
    'boucle': {'lp': 8000, 'sat': 1.0, 'hs': -2, 'chaud': 0},
}
# dB sous la musique de combat du chapitre (mesure téléphone), pour le volume le plus fort de la table
OFF = {'cri': -5, 'evt': -6, 'coup': -9, 'cloche': -9, 'vie': -13}
# moments forts (21 déc., Kevin : « un tout riquiqui bruit de grognement ») : cris de rage et d'entrée, chutes des boss, embrasement, explosions, foudre :
# presque au niveau de la musique, quelle que soit leur famille (22 déc. : le pont qui casse aussi)
FORT = {'cri-rage', 'cri-entree', 'cri-chute', 'embrasement', 'voix-rage', 'ancien-rage', 'phare-rage', 'sansfond-rage', 'egares-rage',
        'chef-rugit', 'chef-hurle', 'souche-rugit', 'cerf-brame', 'explosion', 'foudre', 'foudre-c1', 'tonnerre', 'pont-brise'}
OFF_FORT = -1.5
SOURD = 250  # centroïde (Hz) en deçà duquel les sous-graves baissent de 4 dB
K_MAX = 3  # dB : l'intensité pleine bande (casque) ne dépasse jamais la cible téléphone de plus de 3 dB (sons graves)
BRILLANT = 4000  # centroïde (Hz) au-delà duquel le passe-bas descend encore (× 0,7)

R = [(r'^(cri|voix-|chef-(hurle|rugit|arrache|appel)|souche-rugit|cerf-brame|egares-rage|ancien-rage|phare-rage|sansfond-rage|corne|creature)', 'cri'),
     (r'^(explosion|embrasement|bombe|foudre|tonnerre|pont-brise|plongeon|glas|grosse-cloche|gerbe$|souche-(jaillit|fend)|fusion|transformation|bouclier-brise|verre-brise|grondement|sourd-profond|impact-lourd|fracas|dalle|porte-pierre|contre-onde|haut-fait|cascade-cloches)', 'evt'),
     (r'^(cloche|clochette|carillon|victoire|tintement|anneau|renvoi-dore)', 'cloche'),
     (r'^(pas(?!-colosse)|egares-(grogne|gemissent|rales|soupirent)|masse-grogne|murmure|braises|bougie|etincelle|scintille|etoiles|graine|essaim|endormi|racines$|lanterne|cerf-souffle|bois-craque|souche-craque|yeux|lampe|flamme-baisse|bateaux|cale$|maree|trappe|tour-lumiere|livre|gerbe-pose|pas-neige|pages)', 'vie'),
     (r'^(ambiance|foret-vent|vent-froid|matin|bourdon|hub:)', 'boucle')]


def famille(n):
    for p, f in R:
        if re.search(p, n):
            return f
    return 'coup'


def biquad_shelf(f0, db, sr=SR, high=True):
    A = 10 ** (db / 40); w = 2 * math.pi * f0 / sr; c = math.cos(w); s = math.sin(w); al = s / 2 * math.sqrt(2)
    k = 1 if high else -1
    b0 = A * ((A + 1) + k * (A - 1) * c + 2 * math.sqrt(A) * al)
    b1 = -2 * k * A * ((A - 1) + k * (A + 1) * c)
    b2 = A * ((A + 1) + k * (A - 1) * c - 2 * math.sqrt(A) * al)
    a0 = (A + 1) - k * (A - 1) * c + 2 * math.sqrt(A) * al
    a1 = 2 * k * ((A - 1) - k * (A + 1) * c)
    a2 = (A + 1) - k * (A - 1) * c - 2 * math.sqrt(A) * al
    return [b0 / a0, b1 / a0, b2 / a0], [1, a1 / a0, a2 / a0]


def biquad_peak(f0, db, q, sr=SR):
    A = 10 ** (db / 40); w = 2 * math.pi * f0 / sr; al = math.sin(w) / (2 * q); c = math.cos(w)
    a0 = 1 + al / A
    return [(1 + al * A) / a0, -2 * c / a0, (1 - al * A) / a0], [1, -2 * c / a0, (1 - al / A) / a0]


def centroide(x):
    n = 2048
    if len(x) < n:
        x = np.pad(x, (0, n - len(x)))
    P = (np.abs(np.fft.rfft(x[:len(x) // n * n].reshape(-1, n) * np.hanning(n), axis=1)) ** 2).mean(0)
    f = np.fft.rfftfreq(n, 1 / SR)
    return float((P * f).sum() / (P.sum() + 1e-12))


def traite(x, fam):
    F = FAM[fam]
    b, a = butter(2, (40 if fam == 'boucle' else 60) / (SR / 2), 'high'); x = lfilter(b, a, x)
    if F['sat'] > 1:
        pk = np.abs(x).max() + 1e-12
        u = resample_poly(x / pk, 2, 1)  # suréchantillonné : la saturation ne replie pas d'aigus
        k, bias = F['sat'], 0.08
        u = (np.tanh(k * (u + bias)) - math.tanh(k * bias)) / math.tanh(k)
        x = resample_poly(u, 1, 2) * pk
        x -= np.mean(x)
    if F['chaud']:
        b, a = biquad_peak(300, F['chaud'], 0.7); x = lfilter(b, a, x)
    if fam != 'boucle' and centroide(x) < SOURD:  # son tout en graves : moins de sous-graves, sa part audible au téléphone compte plus
        b, a = biquad_shelf(150, -4, high=False); x = lfilter(b, a, x)
    b, a = biquad_shelf(3000, F['hs']); x = lfilter(b, a, x)
    lp = F['lp'] * (0.7 if centroide(x) > BRILLANT else 1)
    b, a = butter(2, lp / (SR / 2), 'low'); x = lfilter(b, a, x)
    return x


def ecrit(x, path):
    pk = np.abs(x).max()
    lim = 10 ** (-1 / 20)
    if pk > lim:  # écrêtage doux au-delà de −1 dBFS
        x = np.where(np.abs(x) > lim * 0.8, np.sign(x) * (lim * 0.8 + lim * 0.2 * np.tanh((np.abs(x) - lim * 0.8) / (lim * 0.2))), x)
    r = subprocess.run(['ffmpeg', '-v', '0', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '64k', path],
                       input=x.astype(np.float32).tobytes())
    assert r.returncode == 0, path


def usages_tous():
    """nom de fichier -> [(chapitre, volume max)] ; musique de combat (mesure téléphone, au volume de jeu) par chapitre."""
    U, MUS = {}, {}
    for ch, (d, f, bus, mus, mv) in releve.CH.items():
        u, alias, bus = releve.usages(ch)
        MUS[ch] = releve.REF_MUS[ch]  # niveau figé du calage (la musique a changé depuis : relief(ch) dans releve.py)
        for n, L in u.items():
            fn = alias.get(n, n)
            U.setdefault(fn, []).append((ch, max(v for _, v in L) * releve.SFX_MASTER * bus))
    return U, MUS


def garde(n, fam, U):
    return fam == 'boucle' or n.startswith('hub:') or n not in U  # boucles, hub, sons sans table : niveau gardé (déjà sous la musique)


def cible(n, fam, U, MUS, brut_tel):
    off = OFF_FORT if n in FORT else OFF[fam]
    req = [MUS[ch] + off - 20 * math.log10(g) for ch, g in U[n]]
    return min(sum(req) / len(req), min(req) + 2)


def brut(n, path):
    p = os.path.join(DL, 'brut-' + n.replace(':', '-') + '.mp3')
    if os.path.exists(p):
        return p
    os.makedirs(DL, exist_ok=True)
    rel = os.path.relpath(path, ROOT)
    r = subprocess.run(['git', '-C', ROOT, 'show', BRUT_REV + ':' + rel], capture_output=True)
    if r.returncode:
        raise SystemExit('pas de brut pour %s : python3 tools/son/cc0/cc0.py make %s' % (n, n))
    sys.path.insert(0, os.path.join(ROOT, 'tools', 'son', 'cc0'))
    from choix import C
    old = json.loads(subprocess.run(['git', '-C', ROOT, 'show', BRUT_REV + ':tools/son/cc0/credits.json'], capture_output=True, check=True).stdout)
    if n in C and n in old and (C[n] if isinstance(C[n], int) else C[n][0][0] if isinstance(C[n], list) else C[n][0]) != old[n]['id']:
        raise SystemExit('%s a changé dans choix.py : python3 tools/son/cc0/cc0.py make %s' % (n, n))
    open(p + '.rev', 'wb').write(r.stdout)
    return p + '.rev'


def tous():
    out = []
    for f in sorted(os.listdir(SND)):
        if f.endswith('.mp3') and not f.startswith('musique'):
            out.append((f[:-4], os.path.join(SND, f)))
    for f in sorted(os.listdir(HUB)):
        if f.endswith('.mp3') and not f.startswith('musique'):
            out.append(('hub:' + f[:-4], os.path.join(HUB, f)))
    return out


def fond(n, path, src=None, U=None, MUS=None):
    if U is None:
        U, MUS = usages_tous()
    x = decode(src or brut(n, path))
    fam = famille(n)
    t0 = lufs_tel(x)
    y = traite(x, fam)
    if garde(n, fam, U):  # même intensité pleine bande qu'avant : seul le timbre change
        y = y * 10 ** ((lufs_a(x) - lufs_a(y)) / 20)
        ecrit(y, path)
        return fam, t0, lufs_tel(y)
    t = cible(n, fam, U, MUS, t0)
    y = y * 10 ** ((t - lufs_tel(y)) / 20)
    k = lufs_a(y) - (t + K_MAX)
    if k > 0:
        y = y * 10 ** (-k / 20)
    ecrit(y, path)
    return fam, t0, t


def main(args):
    U, MUS = usages_tous()
    jobs = [j for j in tous() if not args or j[0] in args]
    from concurrent.futures import ThreadPoolExecutor
    def one(j):
        try:
            return j[0], fond(j[0], j[1], None, U, MUS)
        except SystemExit as e:
            return j[0], str(e)
    with ThreadPoolExecutor(4) as ex:
        for n, r in ex.map(one, jobs):
            print('%-22s %s' % (n, r if isinstance(r, str) else '%-6s %6.1f -> %6.1f' % r))


if __name__ == '__main__':
    main(sys.argv[1:])
