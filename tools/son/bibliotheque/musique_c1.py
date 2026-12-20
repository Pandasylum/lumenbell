"""Musiques du C1 (menu, P2, P3 en 4 paliers) refaites avec la bibliothèque libre, notes exactes.
Partitions : recettes de l'export du projet (menu v1 et P3 validée) ; la P2 du fichier suit la même mélodie MLEAD3 (grille vérifiée au spectre).
Mélodie = harpe de folk (attaque) + saxophone ténor (corps), choix de Kevin. Niveau global de chaque fichier recalé sur celui de l'original.
Usage : VCSL=/chemin/VCSL python3 musique_c1.py [dossier_sortie] [menu,p2,p3-1,p3-2,p3-3,p3-4]"""
import numpy as np, soundfile as sf, subprocess, sys, os, bib
from bib import note, hit, SR
from scipy.signal import butter, sosfilt
HERE = os.path.dirname(os.path.abspath(__file__)); SND = os.path.join(HERE, '../../../shared/sounds')
MCH3 = [(38, [50, 53, 57]), (34, [58, 62, 65]), (31, [55, 58, 62]), (33, [57, 61, 64])]
LEAD = [[69, 0, 74, 77, 76, 74, 72, 74], [70, 74, 77, 74, 79, 77, 74, 70], [70, 0, 74, 79, 77, 74, 70, 67], [69, 73, 76, 0, 79, 76, 73, 69]]
HORN = [[62, 65], [65, 62], [62, 67], [64, 61]]
BPM3 = {1: 124, 2: 142, 3: 150, 4: 160}
LEADV = [('harpe-folk', 1.0), ('saxophone', .22, .12)]   # saxophone en soutien discret (Kevin : « trop présent »)
rng = np.random.default_rng(3)
def lowpass(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
class Song:
    def __init__(s, bpm, tail=6):
        s.e = 30 / bpm; s.n = int(64 * s.e * SR); s.O = np.zeros(s.n + int(tail * SR))
    def put(s, t, x, g, dur=None, rel=.4, fi=.004):
        x = x / (np.abs(x).max() or 1)
        if dur is not None:
            L = min(len(x), int((dur + rel) * SR)); x = x[:L].copy(); k = min(int(rel * SR), L); x[-k:] *= np.linspace(1, 0, k)
        else: x = x.copy()
        k = min(int(fi * SR), len(x)); x[:k] *= np.linspace(0, 1, k)
        i = int(t * SR)
        if i < len(s.O): x = x[:len(s.O) - i]; s.O[i:i + len(x)] += g * x
    def lead(s, t, m, g, dur=None):
        for ln in LEADV:
            x = note(ln[0], m)
            if ln[0] == 'saxophone': x = lowpass(x, 2200, 2)   # aigus de l'anche adoucis
            s.put(t, x, g * ln[1], dur=dur or 3.6 * s.e, rel=.5, fi=ln[2] if len(ln) > 2 else .004)
    def pad(s, t, ch, d, g, root=None, rg=0):
        for nn in ch: s.put(t, note('orgue', nn), g, dur=d, rel=1.5, fi=.7)
        if root: s.put(t, note('orgue-pedale', root), rg, dur=d, rel=1.2, fi=.3)
    def loop(s):
        y = s.O[:s.n].copy(); t = s.O[s.n:]
        while len(t): k = min(len(t), s.n); y[:k] += t[:k]; t = t[k:]
        return y
def wind(n, g):
    x = lowpass(rng.standard_normal(n), 700) ; x = lowpass(x, 400); return g * x / (np.abs(x).max() or 1)
def menu():
    S = Song(66, tail=8); e = S.e
    for s in range(64):
        t = s * e; bar = s // 8; pos = s % 8; ci = bar // 2; r, ch = MCH3[ci]; bl = e * 8
        if pos == 0 and bar % 2 == 0: S.pad(t, ch, bl * 2.3, .12, root=r, rg=.16)
        if pos in (0, 3, 6): S.put(t, note('harpe', ch[{0: 0, 3: 1, 6: 2}[pos]] + 12), .12)
        m = LEAD[ci][(bar % 2) * 4 + pos // 2] if pos % 2 == 0 else 0
        if m: S.lead(t, m, .30 if bar % 2 == 0 else .17)
        if pos == 0 and bar in (0, 4):
            for d, g in ((0, .16), (1.1, .06), (2.2, .02)): S.put(t + d, note('cloche', 50), g)
    return S.loop() + wind(S.n, .03), 'musique-c1-menu'
def p2():
    S = Song(112, tail=4); e = S.e
    for s in range(64):
        t = s * e; bar = s // 8; pos = s % 8; ci = bar // 2; r, ch = MCH3[ci]; bl = e * 8
        m = LEAD[ci][(bar % 2) * 4 + pos // 2] if pos % 2 == 0 else 0
        if m: S.lead(t, m, .30)
        if pos == 0:
            for i, nn in enumerate(ch): S.put(t + .05 * i, lowpass(note('harpe', nn + 12), 1800), .13)
        if pos == 0 and bar % 2 == 0: S.pad(t, ch, bl * 2 - .1, .07, root=r, rg=.30)
        if pos in (0, 3): S.put(t, hit('timbale', 0), .30 if pos == 0 else .20)
        if pos == 4: S.put(t, hit('tom'), .22)
        if pos in (2, 6): S.put(t, hit('tambour', 0), .10)
    return S.loop(), 'musique-c1-p2'
def p3(L):
    S = Song(BPM3[L], tail=3); e = S.e
    big = lambda t: S.put(t, hit('timbale', 0), .42)
    small = lambda t: S.put(t, hit('tom'), .24)
    for s in range(64):
        t = s * e; bar = s // 8; pos = s % 8; ci = bar // 2; r, ch = MCH3[ci]; bl = e * 8
        m = LEAD[ci][(bar % 2) * 4 + pos // 2] if pos % 2 == 0 else 0
        if pos == 0: big(t)
        if pos == 4: small(t)
        if pos in (2, 6): S.put(t, hit('tom'), .13)
        if pos in (5, 7): S.put(t, hit('tambour', 0), .15)
        if L >= 2:
            if pos in (1, 3): S.put(t, hit('tom'), .13)
            if pos == 4: S.put(t, hit('caisse-claire'), .18)
            if pos in (0, 4): small(t + e * .5)
        if L >= 3:
            if pos == 0:
                big(t)
                if bar % 4 == 0: S.put(t, hit('cymbale'), .13)
                S.pad(t, [nn + 12 * (i > 0) for i, nn in enumerate(ch)], bl * .98, .16, root=r + 12, rg=.2)
            if pos in (2, 6): small(t)
        if L >= 4:
            if pos % 2 == 1: small(t)
            if pos == 0 and bar % 2 == 0: S.put(t, hit('cymbale'), .11)
            if m: S.put(t, note('vibraphone', m + 12), .10)
        # basse
        if pos == 0: S.put(t, note('orgue-pedale', r), .30, dur=e * 4, rel=.5, fi=.02)
        elif L >= 2 or pos % 2 == 0: S.put(t, note('orgue-pedale', r), .18, dur=e * 1.5, rel=.3, fi=.02)
        if pos == 0 and bar % 2 == 0: S.pad(t, ch, bl * 2 - .1, .06)
        # arpège de harpe (croches)
        S.put(t, note('harpe', ch[[0, 1, 2, 1, 2, 1, 0, 1][pos]] + 12), .16)
        if m: S.lead(t, m, .36)
        if pos == 0: S.put(t, lowpass(note('orgue', HORN[ci][bar % 2] - 12), 1200), .06, dur=bl * .96, rel=.6, fi=.12)   # contre-chant à l'orgue doux (plus de saxophone)
    return S.loop(), f'musique-c1-p3-{L}'
def rms(x): return np.sqrt((x ** 2).mean())
def ref_rms(name):
    x, _ = sf.read(os.path.join(SND, name + '.mp3')); x = x if x.ndim == 1 else x.mean(1); return rms(x[:int(len(x) * 19 / 22)])
SONGS = {'menu': menu, 'p2': p2, 'p3-1': lambda: p3(1), 'p3-2': lambda: p3(2), 'p3-3': lambda: p3(3), 'p3-4': lambda: p3(4)}
if __name__ == '__main__':
    OUT = sys.argv[1] if len(sys.argv) > 1 else 'out'; os.makedirs(OUT, exist_ok=True)
    for k in (sys.argv[2].split(',') if len(sys.argv) > 2 else SONGS):
        x, name = SONGS[k](); x = np.tanh(1.1 * x / np.abs(x).max()); x *= ref_rms(name) * .9 / rms(x)
        if np.abs(x).max() > .89: x *= .89 / np.abs(x).max()
        f = f'{OUT}/{name}-bib'; sf.write(f + '.wav', x, SR, subtype='PCM_16')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f + '.wav', '-ac', '1', '-t', f'{len(x) / SR:.3f}', '-b:a', '128k', f + '.mp3'], check=True)
        print(name, round(len(x) / SR, 3), 's', round(float(np.abs(x).max()), 2))
