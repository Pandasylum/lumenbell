"""Musiques du Chapitre II « Les cloches noyées » : percussions et notes Earshot (7a7f7c5, seed 3), nappes, cuivres et chœurs synthétiques.
Méthode de l'ancienne P3 du C1. Thème : motif des cloches noyées la-do-mi-si bémol-la (l'arpège ARP3 du code actuel), la phrygien.
P1 (Voix) 100 BPM, P2 (Ancien) 112 BPM, tempo fixe ; P3 (Phare) 124 / 142 / 150 / 160 ; menu 60 BPM ; intro et outro 33 s.
Chaque boucle = 64 croches (8 mesures), queue repliée sur le début (boucle sans couture)."""
import sys, numpy as np, soundfile as sf
sys.path.insert(0, '/opt/es/work')
import eslib
from eslib import *
OUT = '/opt/es/out/mus/'
rng = np.random.default_rng(3)
mt = lambda m: 440 * 2 ** ((m - 69) / 12)

# harmonie : 2 mesures par accord (basse, notes)
CH = [(45, [57, 60, 64]), (46, [58, 62, 65]), (41, [57, 60, 65]), (40, [56, 59, 64])]
# motif : noires (8 par accord) ; accord 1 = la do mi si bémol la
LEAD = [[69, 72, 76, 70, 69, 0, 0, 0], [70, 74, 77, 76, 74, 0, 70, 0], [72, 69, 65, 69, 72, 0, 77, 76], [76, 74, 71, 68, 64, 0, 68, 0]]
HORN = [[64, 60], [65, 62], [65, 69], [64, 68]]

# ---------- synthèse à la main ----------
def saw(f, d, lpf, a=.01, sus=0, det=0):
    t = np.arange(int(d * sr)) / sr; x = 2 * ((t * f * 2 ** (det / 1200)) % 1) - 1
    x = lp(x, lpf); h = max(a, d * sus)
    return x * np.interp(t, [0, a, h, d], [0, 1, 1, .001])

def pad(f, d, lpf, det):
    t = np.arange(int(d * sr)) / sr; x = 2 * ((t * f * 2 ** (det / 1200)) % 1) - 1
    return lp(x, lpf) * np.interp(t, [0, d * .35, d * .65, d], [0, 1, 1, 0])

def choir(f, d, vow='o'):
    t = np.arange(int(d * sr)) / sr; vib = 1 + .008 * np.sin(2 * np.pi * (5 + rng.random()) * t)
    ph = np.cumsum(f * vib) / sr
    src = sum(2 * ((ph * 2 ** (c / 1200)) % 1) - 1 for c in ((-8, 8) if vow == 'a' else (-10, 0, 10)))
    fm = [(330, 1), (820, .45)] if vow == 'o' else [(720, 1), (1150, .6), (2600, .14)]
    x = sum(q * bp(src, ff * .9, ff * 1.1, 1) for ff, q in fm)
    return x * np.interp(t, [0, min(.7, d * .4), d * .72, d], [0, 1, 1, 0])

def brass(f, d, lpf=900, a=.08):
    """cuivre grave : deux dents de scie, filtre qui s'ouvre"""
    t = np.arange(int(d * sr)) / sr
    x = sum(2 * ((t * f * 2 ** (c / 1200)) % 1) - 1 for c in (-6, 6))
    k = np.interp(t, [0, a * 2, d], [.4, 1, .7])
    x = lp(x, lpf) * .6 + lp(x, lpf * 2.2) * .4 * k
    return x * np.interp(t, [0, a, d * .8, d], [0, 1, .8, 0])

class Track:
    def __init__(s, bpm, steps=64, tail=6):
        s.e = 30 / bpm; s.n = int(steps * s.e * sr); s.O = np.zeros(s.n + int(tail * sr))
    def put(s, t, x, g):
        i = int(t * sr)
        if i >= len(s.O): return
        x = x[:len(s.O) - i]; s.O[i:i + len(x)] += g * x
    def loop(s):
        L = s.O[:s.n].copy(); tl = s.O[s.n:]
        while len(tl): k = min(len(tl), s.n); L[:k] += tl[:k]; tl = tl[k:]
        return L

def bed(name, n, g, lpf=None):
    x = snd(name); x = np.tile(x, n // len(x) + 2)[:n]
    if lpf: x = lp(x, lpf)
    # bouclage doux de la nappe : fondu enchaîné sur 1 s
    return g * x

def master(x, peak=.89, drive=1.15):
    x = np.tanh(drive * x / (np.abs(x).max() or 1)); return x / np.abs(x).max() * peak

# ---------- P1 : La Voix Creuse (100 BPM) : verre chanté, harpe, cœur, chœur qui ne résout jamais ----------
def p1():
    T = Track(100)
    for s in range(64):
        t = s * T.e; bar = s // 8; pos = s % 8; ci = bar // 2; r, ch = CH[ci]; bl = T.e * 8
        m = LEAD[ci][(bar % 2) * 4 + pos // 2] if pos % 2 == 0 else 0
        if pos == 0: T.put(t, snd('frame_drum/deep'), .32); T.put(t, snd('note/upright_bass', r - 12 if r > 43 else r), .26)
        if pos == 3: T.put(t, snd('frame_drum/deep'), .2)
        if pos == 6 and bar % 2 == 1: T.put(t, snd('conga/muted'), .08)
        # harpe en croches : arpège montant puis descendant
        T.put(t, snd('note/harp', ch[[0, 1, 2, 1, 2, 1, 0, 1][pos]] + (12 if bar % 2 else 0)), .1)
        if m:
            T.put(t, snd('note/wine_glass', m), .16)
            if bar >= 4: T.put(t, snd('note/celesta', m + 12), .05)
        if pos == 0 and bar % 2 == 0:
            for n in ch:
                for dt in (-9, 9): T.put(t, pad(mt(n), bl * 2.3, 900, dt), .012)
            for i, n in enumerate(ch): T.put(t, choir(mt(n + (12 if i else 0)), bl * 1.9, 'o'), .03)
            T.put(t, saw(mt(r - 12), bl * 1.98, 180, .2, .8), .08)
            T.put(t, snd('note/singing_bowl', ch[0] + 12), .08)
        if s == 44: T.put(t, rate(snd('note/church_bell', 57), 1 / 1.6), .07)
    L = T.loop() + bed('underwater/deep', T.n, .07) + bed('waves/rocks', T.n, .04, 1500)
    return master(L), T.n

# ---------- P2 : L'Ancien de Rouille (112 BPM) : pas de fer, chaînes, cuivres graves, cloche sourde ----------
def p2():
    T = Track(112)
    for s in range(64):
        t = s * T.e; bar = s // 8; pos = s % 8; ci = bar // 2; r, ch = CH[ci]; bl = T.e * 8
        m = LEAD[ci][(bar % 2) * 4 + pos // 2] if pos % 2 == 0 else 0
        # pas lourds : grosse caisse sur 1 et le « et » de 2, tom sur 3
        if pos in (0, 3): T.put(t, snd('timpani/hit', r - 12 if r > 40 else r), .3 if pos == 0 else .2); T.put(t, snd('kick/deep'), .22)
        if pos == 4: T.put(t, snd('tom/floor'), .22); T.put(t, rate(snd('anvil/strike'), .8), .05)
        if pos in (2, 6): T.put(t, rate(snd('chain/rattle')[:int(.3 * sr)], 1.1), .05)
        if pos == 7 and bar % 2 == 1: T.put(t, snd('tom/mid'), .12); T.put(t + T.e / 2, snd('tom/mid'), .1)
        T.put(t, snd('note/upright_bass', r), .2 if pos % 2 == 0 else .12)
        if pos == 0:
            T.put(t, brass(mt(r), bl * .98, 380), .07)
            T.put(t, brass(mt(HORN[ci][bar % 2]), bl * .9, 700), .045)
            if bar % 2 == 0:
                for n in ch:
                    for dt in (-7, 7): T.put(t, pad(mt(n - 12), bl * 2.2, 600, dt), .013)
        if m: T.put(t, brass(mt(m - 12), T.e * 3.6, 1100, .05), .05); T.put(t, snd('note/pizzicato', m - 12), .12)
        if pos == 4 and bar % 2 == 1:
            for n in ch: T.put(t, saw(mt(n), .5, 1400, .01), .02)
        # la cloche sourde du Roi, hors temps (sans Lumen)
        if s % 32 == 11: T.put(t, lp(rate(snd('note/church_bell', 52), 1 / 1.4), 700), .12)
    L = T.loop() + bed('factory/workshop', T.n, .025, 600) + bed('underwater/deep', T.n, .05)
    return master(L), T.n

# ---------- P3 : Le Phare Noyé, 4 paliers (méthode de la P3 du C1 validée) ----------
BPM3 = {3: 124, 4: 142, 5: 150, 6: 160}; GAIN3 = {3: 1, 4: 1, 5: .85, 6: .8}
def p3(L):
    T = Track(BPM3[L], tail=3); e = T.e; put = T.put
    big = lambda t: put(t, snd('bass_drum/orchestral'), .42)
    small = lambda t: put(t, snd('tom/floor'), .24)
    bell = lambda m: fade(snd('note/hand_bell', m), 0, .3, cut=e * 4)
    for s in range(64):
        t = s * e; bar = s // 8; pos = s % 8; ci = bar // 2; r, ch = CH[ci]; bl = e * 8
        m = LEAD[ci][(bar % 2) * 4 + pos // 2] if pos % 2 == 0 else 0
        if pos == 0: big(t)
        if pos == 4: small(t)
        if pos in (2, 6): put(t, snd('tom/mid'), .13)
        if pos in (5, 7): put(t, snd('frame_drum/deep'), .15)
        if L >= 4:
            if pos in (1, 3): put(t, snd('tom/mid'), .13)
            if pos == 4: put(t, snd('snare/fat'), .18)
            if pos in (0, 4): small(t + e * .5)
        if L >= 5:
            if pos == 0:
                big(t)
                if bar % 4 == 0: put(t, snd('cymbal/orchestral'), .13)
                for n in ch: put(t, saw(mt(n), bl * .98, 1100, .3, .8), .022)
                for i, n in enumerate(ch): put(t, choir(mt(n + (12 if i else 0)), bl * .98, 'o'), .045)
                put(t, choir(mt(r + 12), bl * .98, 'o'), .055)
            if pos in (2, 6): small(t)
            if pos % 2 == 0: put(t, saw(mt(r + 12), e * 1.5, 420), .045)
            if m:
                for n, g in ((m - 12, .027), (m - 5, .019)): put(t, saw(mt(n), e * 3.4, 1800, .03, .3), g)
            if pos == 4:
                for n in ch: put(t, saw(mt(n + 12), .6, 1700, .012), .028)
            if pos % 4 == 0 and m: put(t, choir(mt(m), e * 3.8, 'o'), .04)
        if L >= 6:
            if pos % 2 == 1: small(t)
            if pos == 0:
                if bar % 2 == 0: put(t, snd('cymbal/orchestral'), .11)
                for n in ch: put(t, saw(mt(n + 7), bl * .98, 1300, .25, .8), .019)
                for i, n in enumerate(ch): put(t, choir(mt(n + 12 + (7 if i else 0)), bl * .98, 'o'), .03)
                put(t, choir(mt(ch[2] + 12), bl * .98, 'a'), .028)
            if m: put(t, bell(m + 12), .09); put(t, choir(mt(m), e * 3.8, 'a'), .045)
            put(t, snd('note/pizzicato', ch[[0, 1, 2, 1][pos % 4]]), .12)
        if pos == 0:
            put(t, snd('note/upright_bass', r), .3); put(t, saw(mt(r - 12), bl * .98, 230, .05, .8), .09)
        elif L >= 4 or pos % 2 == 0: put(t, snd('note/upright_bass', r), .18)
        if pos == 0 and bar % 2 == 0:
            for n in ch:
                for dt in (-8, 8): put(t, saw(mt(n), bl * 2, 850, .9, .9, dt), .013)
        put(t, snd('note/pizzicato', ch[[0, 1, 2, 1, 2, 1, 0, 1][pos]] + 12), .13)
        if m: put(t, bell(m), .22)
        if pos == 0:
            put(t, brass(mt(HORN[ci][bar % 2] - 12), bl * .96, 850, .12), .05)
            if bar % 4 == 0 or L >= 4:
                for n in ch: put(t, saw(mt(n + 12), .8, 1800, .012), .031)
            if bar % 4 == 0: put(t, fade(snd('note/tubular_bell', r + 12), 0, 1.5, cut=bl * 2), .14)
    lp_ = T.loop() + bed('waves/rocks', T.n, .05, 2000)
    return lp_, T.n

# ---------- menu (60 BPM) : boîte à musique sur nappe froide, mer, cloche au loin ----------
def menu():
    T = Track(60, tail=8)
    for s in range(64):
        t = s * T.e; bar = s // 8; pos = s % 8; ci = bar // 2; r, ch = CH[ci]; bl = T.e * 8
        m = LEAD[ci][(bar % 2) * 4 + pos // 2] if pos % 2 == 0 else 0
        if pos == 0 and bar % 2 == 0:
            for n in ch:
                for dt in (-8, 8): T.put(t, pad(mt(n), bl * 2.3, 650, dt), .014)
            T.put(t, pad(mt(r - 12), bl * 2.3, 200, 0), .06)
        if pos == 0: T.put(t, snd('note/upright_bass', r - 12 if r > 43 else r), .18)
        if pos in (0, 3, 6): T.put(t, snd('note/harp', ch[{0: 0, 3: 1, 6: 2}[pos]]), .07)
        if m:
            if bar % 2 == 0: T.put(t, snd('note/music_box', m + 12), .15)
            T.put(t, snd('note/celesta', m), .08)
        if pos == 0 and bar in (0, 4): [T.put(t + d, snd('note/tubular_bell', 45 + 12), g) for d, g in ((0, .16), (1.1, .06), (2.2, .02))]
    L = T.loop() + bed('waves/sand', T.n, .07) + bed('wind/open', T.n, .03, 1200)
    return master(L, .8, 1.1), T.n

# ---------- intro et outro (33 s, jouées une fois) ----------
def intro():
    D = 33; O = np.zeros(int((D + 4) * sr)); put = lambda t, x, g: Track.put(type('o', (), {'O': O})(), t, x, g)
    put(0, fade(np.tile(snd('waves/rocks'), 8)[:int(D * sr)], 2, 4), .18)
    put(0, fade(np.tile(snd('wind/open'), 8)[:int(D * sr)], 3, 4), .08)
    for i, t in enumerate((1.5, 7.5, 13.5)): put(t, lp(rate(snd('note/church_bell', 45), 1 / 1.6), 900), .3 - i * .05)   # cloches noyées, au loin
    e = .5  # motif à 60 BPM (noires)
    for k, m in enumerate([69, 72, 76, 70, 69]): put(9 + k * e * 2, snd('note/celesta', m + 12), .14); put(9 + k * e * 2, snd('note/wine_glass', m), .08)
    for i, (r, ch) in enumerate(CH):
        t = 11 + i * 4
        for n in ch:
            for dt in (-8, 8): put(t, pad(mt(n), 4.6, 700, dt), .016)
        for j, n in enumerate(ch): put(t, choir(mt(n + (12 if j else 0)), 4.4, 'o'), .03 + i * .006)
        put(t, snd('note/upright_bass', r - 12 if r > 43 else r), .2)
        for j in range(8): put(t + j * .5, snd('note/harp', ch[[0, 1, 2, 1][j % 4]] + 12), .06)
    # dernier tiers : l'ombre du Sans-nom (cuivre sombre, roulement, choc grave)
    put(22, fade(snd('roll/timpani'), .5, 1, cut=5), .25)
    put(22.5, brass(mt(33), 6, 500, 1.5), .12); put(22.5, brass(mt(34), 6, 450, 1.5), .08)
    put(23, choir(mt(57), 6, 'a'), .05); put(23, choir(mt(58), 6, 'a'), .04)
    put(27.6, snd('braam/hit'), .35); put(27.6, snd('bass_drum/orchestral'), .45)
    put(29.5, rate(snd('note/church_bell', 45), 1 / 1.6), .35)
    for k, m in enumerate([69, 72, 76, 70]): put(30 + k * .5, snd('note/celesta', m + 12), .1 - k * .015)
    x = O[:int((D + 1) * sr)]; x = fade(x, .5, 2.5)
    return master(x, .89, 1.05), None

def outro():
    D = 33; O = np.zeros(int((D + 5) * sr)); put = lambda t, x, g: Track.put(type('o', (), {'O': O})(), t, x, g)
    put(0, fade(np.tile(snd('waves/sand'), 8)[:int(D * sr)], 3, 5), .14)
    # le motif se résout en majeur (la-do dièse-mi), la cloche retrouve sa voix
    CHM = [(45, [57, 61, 64]), (41, [57, 60, 65]), (43, [55, 59, 62]), (45, [57, 61, 64])]
    MOT = [[69, 73, 76, 71, 69], [72, 69, 65, 69, 72], [74, 71, 67, 71, 74], [73, 76, 81, 76, 73]]
    for i, (r, ch) in enumerate(CHM):
        t = 2 + i * 7
        for n in ch:
            for dt in (-8, 8): put(t, pad(mt(n), 7.6, 800, dt), .015)
        for j, n in enumerate(ch): put(t, choir(mt(n + (12 if j else 0)), 7.4, 'o'), .028 + .006 * i)
        put(t, snd('note/upright_bass', r - 12 if r > 43 else r), .2); put(t + 3.5, snd('note/upright_bass', r - 12 if r > 43 else r), .12)
        for j in range(14): put(t + j * .5, snd('note/harp', ch[[0, 1, 2, 1][j % 4]] + 12), .055)
        for k, m in enumerate(MOT[i]): put(t + .5 + k * 1.0, snd('note/celesta', m + 12), .1); put(t + .5 + k * 1.0, snd('note/music_box', m + 12), .06 if i < 3 else .09)
        put(t, snd('note/tubular_bell', r + 12), .12)
    for i, t in enumerate((29.5, 31.0)): put(t, rate(snd('note/church_bell', 57), 1 / 1.6), .28 - i * .1)
    x = O[:int((D + 2) * sr)]; x = fade(x, 1.5, 4)
    return master(x, .85, 1.05), None

def render_all(only=None):
    res = {}
    if not only or 'menu' in only: res['musique-menu'] = menu()
    if not only or 'p1' in only: res['musique-p1'] = p1()
    if not only or 'p2' in only: res['musique-p2'] = p2()
    if not only or 'p3' in only:
        parts = []
        for L in (3, 4, 5, 6):
            x, n = p3(L); parts.append((x, n))
        pk = max(np.abs(x).max() for x, n in parts)
        for i, (x, n) in enumerate(parts):
            res[f'musique-p3-{i + 1}'] = (master(x / pk * GAIN3[i + 3] * 1.0, .89 * GAIN3[i + 3], 1.2), n)
    if not only or 'intro' in only: res['musique-intro'] = intro()
    if not only or 'outro' in only: res['musique-outro'] = outro()
    return res

if __name__ == '__main__':
    only = sys.argv[1:]
    eslib.RECORD = set(); render_all(only); need = sorted(eslib.RECORD, key=str); eslib.RECORD = None
    print('prefetch', len(need)); prefetch(need)
    res = render_all(only)
    import json; per = {}
    for k, (x, n) in res.items():
        sf.write(OUT + k + '.wav', x, sr, subtype='PCM_16'); write_mp3(x, OUT + k + '.mp3', 64)
        per[k] = round(len(x) / sr, 6); print(k, per[k])
    json.dump(per, open(OUT + 'periodes.json', 'w'), indent=1)
