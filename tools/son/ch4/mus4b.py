"""C4 : déclinaisons du thème « Givre » (mus4.py). Échelle cumulative : chaque niveau garde tout le précédent.
0 P1 · 1 P2a · 2 P2b · 3 P3 Scribe de givre · 4 P3 Grand Blanc · 5, 6, 7 = après rage 1, 2, 3 du Grand Blanc (boost qui reste)."""
import sys, numpy as np, soundfile as sf
sys.path.insert(0, '/opt/es/work')
import eslib
from eslib import *
from mus import saw, pad, choir, brass, bed, master, Track, mt
from mus4 import *
HORN = [[64, 59], [60, 64], [57, 64], [59, 63]]
E3 = .6
def mbell(m, g=1): return g * fade(lp(snd('note/tubular_bell', m), 3000), 0, .25, cut=.7)
def mkO(D, extra=5): return np.zeros(int((D + extra) * sr))
def putter(O): return lambda t, x, g: Track.put(type('o', (), {'O': O})(), t, x, g)

def menu():
    T = mk(1)
    for q, bar, pos, ci in bars():
        t = q * P; r, ch = CH[ci]
        if q % 12 == 0: drone(T, t, ci, BAR * P, 1.1, 600)
        if pos == 0: bass(T, t, r, .15)
        if pos in (0, 3): T.put(t, mbell(64 if pos == 0 else 71), .08)
        if pos in (1, 4): T.put(t, snd('note/harp', ch[(pos // 3 + bar) % 3]), .05)
    for bar in range(NB):
        melody(T, bar, lambda T, t, m, d: (T.put(t, snd('note/music_box', m + 12), .15), T.put(t, snd('note/celesta', m), .07)))
    return master(T.loop() + bed('wind/trees', T.n, .05, 1500), .8, 1.1), T.n

def ladder(L):
    kk = 1 if L <= 3 else 2
    T = mk(kk); put = T.put; bl = BAR * P
    px = lambda t, x, g: put(t, x, g * E3)
    big = lambda t: put(t, snd('bass_drum/orchestral'), .42)
    small = lambda t: put(t, snd('tom/floor'), .24)
    for q, bar, pos, ci in bars():
        r, ch = CH[ci]
        for j in range(kk):
            fr = j / kk; t = (q + fr) * P; first = fr == 0; half = fr == .5; quart = fr in (.25, .75)
            if L == 0 and first and pos == 0: put(t, snd('frame_drum/deep'), .3)
            if L == 0 and first and pos in (2, 4): put(t, snd('frame_drum/deep'), .13)
            if L >= 1 and first:
                if pos == 0: put(t, snd('timpani/hit', r + 12), .3); put(t, snd('kick/deep'), .22)
                if pos in (2, 4): put(t, snd('tom/mid'), .1)
            if L >= 2:
                if first and pos == 3: put(t, snd('tom/floor'), .2)
                if first or half: put(t, snd('hat/closed'), .05 if first else .035)
                if first and pos == 3: put(t, snd('snare/fat'), .18)
            if L >= 3:
                if half and pos in (0, 3): small(t)
                if first or half:
                    px(t, saw(mt(r + 12), P * .46, 520, .004, .5), .15 if first else .1)
                    px(t, snd('note/upright_bass', r + 24), .13)
            if L >= 4:
                if quart: px(t, snd('hat/closed'), .03)
                if first and pos in (0, 3): px(t, snd('timpani/hit', r + 12), .5); px(t, snd('kick/deep'), .34)
                if half and pos in (1, 4): px(t, snd('kick/deep'), .26)
                if first and pos == 5: px(t, snd('snare/fat'), .26)
                arp = ch[(q * kk + j) % 3] + 24
                px(t, snd('note/glockenspiel', arp), .11 if first else .08)
            if L >= 5:
                if j % 2 == 1: small(t)
                px(t, snd('note/pizzicato', ch[(q * kk + j) % 3] + 12), .16)
                if half: px(t, snd('kick/deep'), .28)
                if pos in (4, 5) and j % 2 == 1: px(t, snd('snare/fat'), .13)
                if first and pos in (0, 3): big(t)
            if L >= 6:
                if quart and pos in (2, 5): px(t, snd('snare/fat'), .14)
                if first and pos in (1, 4): px(t, snd('timpani/hit', r + 24), .3)
            if L >= 7:
                if first or half: px(t, snd('kick/deep'), .22); px(t, snd('hat/closed'), .05)
                if quart: px(t, snd('tom/mid'), .12)
        t = q * P
        if pos in (0, 3): put(t, mbell(64 if pos == 0 else 71), .1)
        bass(T, t, r, .3 if pos == 0 else .17)
        put(t, snd('note/harp', ch[[0, 1, 2, 1, 2, 1][pos]] + 12), .09)
        if pos == 0:
            if L >= 1:
                put(t, saw(mt(r), bl * .98, 230, .05, .8), .08)
                put(t, brass(mt(HORN[ci][bar % 2]), bl * .96, 850, .12), .05)
            if bar % 2 == 0: drone(T, t, ci, bl, 1.1, 800 if L else 650)
            if bar % 4 == 0: put(t, fade(snd('note/tubular_bell', r + 24), 0, 1.5, cut=bl * 2), .1)
            if L == 0:
                for i, n in enumerate(ch): put(t, choir(mt(n + (12 if i else 0)), bl * 1.9, 'o'), .03)
            if L >= 2: px(t, snd('cymbal/orchestral'), .12)
            if L >= 3:
                for n in ch: px(t, saw(mt(n), bl * .98, 1100, .3, .8), .022)
                for i, n in enumerate(ch): px(t, choir(mt(n + (12 if i else 0)), bl * .98, 'o'), .04)
                px(t, brass(mt(HORN[ci][bar % 2] + 24), bl * .9, 2000, .08), .08)
            if L >= 5:
                for n in ch: px(t, saw(mt(n + 7), bl * .98, 1300, .25, .8), .018)
                px(t, choir(mt(ch[2] + 12), bl * .98, 'a'), .06)
                for n in ch: px(t, choir(mt(n + 12), bl * .98, 'a'), .035)
            if L >= 6:
                for n in ch: px(t, brass(mt(n + 12), bl * .9, 2200, .06), .045)
            if L >= 7:
                px(t, choir(mt(ch[0] + 24), bl * .98, 'a'), .05); px(t, snd('cymbal/orchestral'), .14)
                px(t, fade(snd('note/tubular_bell', r + 36), 0, 1, cut=bl), .08)
    for bar in range(NB):
        def f(T, t, m, d):
            if L == 0: put(t, snd('note/wine_glass', m), .1)
            put(t, fade(snd('note/hand_bell', m), 0, .3, cut=d), .18 if L else .12)
            put(t, choir(mt(m), d * .96, 'o' if L < 5 else 'a'), .07)
            if L == 0: put(t, snd('note/music_box', m + 12), .07)
            if L >= 1: put(t, brass(mt(m - 12), d * .95, 1000, .05), .03)
            if L >= 3:
                for u in range(max(1, round(d / (P / 2)))): px(t + u * P / 2, snd('note/kalimba', m + 12), .14 - .015 * min(u, 4))
                px(t, brass(mt(m), d * .95, 1800, .04), .07)
        melody(T, bar, f)
    return T.loop() + bed('wind/trees', T.n, .05, 1800), T.n

def intro():
    D = 33; O = mkO(D); put = putter(O)
    put(0, fade(np.tile(snd('wind/trees'), 3)[:int(D * sr)], 2, 4), .1)
    for b in range(24): put(3 + b * 1.2, mbell(64), .03 + .09 * min(1, b / 14))
    for i in range(4):
        for m, s, d in LEAD[i * 2 % 8]:
            t = 4 + i * 6 * P * 2 + s * P
            put(t, choir(mt(m), d * P * .96, 'o'), .05 + .02 * i); put(t, snd('note/music_box', m + 12), .06 + .015 * i)
    for i, (r, ch) in enumerate(CH):
        t = 12 + i * 2.4 * 1.5
        for n in ch:
            for dt in (-8, 8): put(t, pad(mt(n), 6, 700, dt), .015)
        for j, n in enumerate(ch): put(t, choir(mt(n + (12 if j else 0)), 5.6, 'o'), .028 + i * .006)
        put(t, snd('note/upright_bass', r + 12), .2)
        for j in range(8): put(t + j * P, snd('note/harp', ch[[0, 1, 2, 1][j % 4]] + 12), .06)
    put(21, fade(snd('roll/timpani'), .5, 1, cut=5.5), .25)
    put(21.5, brass(mt(28), 6, 500, 1.5), .12); put(21.5, brass(mt(35), 6, 450, 1.5), .08)
    put(22, choir(mt(52), 6, 'a'), .05); put(22, choir(mt(59), 6, 'a'), .04)
    put(27.4, snd('braam/hit'), .35); put(27.4, snd('bass_drum/orchestral'), .45); put(27.4, mbell(52), .5)
    for k, m in enumerate([71, 76, 74, 71]): put(29.7 + k * P, snd('note/celesta', m + 12), .1 - k * .015)
    return master(fade(O[:int((D + 1) * sr)], .5, 2.5), .89, 1.05), None

def outro():
    D = 40; O = mkO(D); put = putter(O)
    put(0, fade(np.tile(snd('wind/trees'), 3)[:int(D * sr)], 3, 5), .08)
    put(14, fade(np.tile(snd('forest/morning'), 3)[:int((D - 14) * sr)], 6, 5), .05)
    CHM = [(40, [55, 59, 64]), (36, [55, 60, 64]), (45, [57, 60, 64]), (35, [54, 59, 63]), (40, [56, 59, 64])]   # Mi majeur au bout (sol dièse), tenu jusqu'à la fin
    MOT = [LEAD[0], LEAD[2], LEAD[4], LEAD[6], [(71, 0, 3), (76, 3, 3)]]
    for i, (r, ch) in enumerate(CHM):
        t = 2 + i * 7
        for n in ch:
            for dt in (-8, 8): put(t, pad(mt(n), 7.6, 800, dt), .015)
        for j, n in enumerate(ch): put(t, choir(mt(n + (12 if j else 0)), 7.4, 'o'), .028 + .006 * i)
        put(t, snd('note/upright_bass', r + 12), .2); put(t + 3.5, snd('note/upright_bass', r + 12), .12)
        for j in range(14): put(t + j * P * 1.1, snd('note/harp', ch[[0, 1, 2, 1][j % 4]] + 12), .055)
        for m, s, d in MOT[i]:
            tt = t + .5 + s * P * 2; put(tt, choir(mt(m), d * P * 1.9, 'o'), .07); put(tt, snd('note/celesta', m + 12), .1); put(tt, snd('note/music_box', m + 12), .06 + .03 * (i == 4))
        put(t, snd('note/tubular_bell', r + 24), .1)
    for i, t in enumerate((19.9, 22.2)): put(t, mbell(64), .2 - i * .07)
    return master(fade(O[:int((D + 2) * sr)], 1.5, 4), .85, 1.05), None

PL = [.40, .38, .36, .345, .33, .315, .30, .29]   # croche (s) par niveau : tempo qui monte de 75 à 103 noires/min (écart du C1 : x1,29)
NAMES = {0: 'p1', 1: 'p2a', 2: 'p2b', 3: 'p3-scribe', 4: 'p3-gb', 5: 'p3-gb-rage1', 6: 'p3-gb-rage2', 7: 'p3-gb-rage3'}
def render_all():
    res = {'menu': menu(), 'intro': intro(), 'outro': outro()}
    import mus4
    parts = {}
    for L in range(8):
        mus4.P = globals()['P'] = PL[L]; parts[L] = ladder(L)
    mus4.P = globals()['P'] = .4
    ref = np.sqrt((parts[2][0] ** 2).mean())
    for L, (x, n) in parts.items():
        x = x / ref * 10 ** (-16.0 / 20); x = np.tanh(x * 1.1) / np.tanh(1.1) * .9
        res[NAMES[L]] = (x * min(1, .93 / np.abs(x).max()), n)
    return res

if __name__ == '__main__':
    eslib.RECORD = set(); render_all(); need = sorted(eslib.RECORD, key=str); eslib.RECORD = None
    print('prefetch', len(need)); prefetch(need)
    res = render_all(); od = '/mnt/project-files/musique/c4/'
    for k, (x, n) in res.items():
        y = x if n is None else np.concatenate([x[:n]] * 2)   # boucles écoutées 2 fois
        write_mp3(y, od + f'c4-{k}.mp3', 96); print(k, round(len(x) / sr, 1), 'loop' if n else 'once')
