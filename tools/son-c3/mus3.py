"""Musiques du Chapitre III « Hollow Roots » : percussions et notes Earshot (7a7f7c5, seed 3), nappes, cuivres et chœurs faits à la main.
Identité : la berceuse du Sonneur = métronome. Pulsation P = 0,45 s (133,3 BPM), IDENTIQUE en Facile/Normal/Difficile et à tous les paliers.
Mesure à 6 pulsations (6/8), 8 mesures = 21,6 s par boucle. Les paliers de la P3 n'accélèrent pas P : ils la subdivisent (x1, x2, x3, x4).
Mode ré dorien. Chant = voix synthétisée (formants). « Cloche muette » = cloche de laiton étouffée dès la frappe."""
import sys, json, numpy as np, soundfile as sf
sys.path.insert(0, '/opt/es/work')
import eslib
from eslib import *
import mus
from mus import saw, pad, choir, brass, bed, master, Track, mt
P = .45; BAR = 6; NB = 8; NP = BAR * NB
OUT = '/opt/es/out/mus3/'
CH = [(38, [57, 62, 65]), (34, [58, 62, 65]), (31, [58, 62, 67]), (33, [57, 60, 64])]   # Dm, Si♭, Sol m, La m
LEAD = [[(69, 0, 2), (72, 2, 1), (74, 3, 3)], [(72, 0, 2), (69, 2, 1), (65, 3, 3)],
        [(70, 0, 2), (74, 2, 1), (77, 3, 3)], [(74, 0, 2), (70, 2, 1), (65, 3, 3)],
        [(70, 0, 2), (67, 2, 1), (74, 3, 3)], [(72, 0, 2), (70, 2, 1), (67, 3, 3)],
        [(69, 0, 2), (72, 2, 1), (76, 3, 3)], [(74, 0, 2), (72, 2, 1), (69, 3, 3)]]
HORN = [[62, 57], [58, 62], [55, 62], [57, 52]]

def mbell(m, g=1):   # cloche de laiton muette : étouffée tout de suite
    return g * fade(lp(snd('note/church_bell', m), 1500), 0, .2, cut=.45)
def mk(k=1):
    T = Track(30 / (P / k), steps=NP * k, tail=5); T.n = round(NP * P * sr); T.O = np.zeros(T.n + 5 * sr); return T
def bars(): 
    for q in range(NP): yield q, q // BAR, q % BAR, (q // BAR) // 2
def melody(T, bar, f):
    for m, s, d in LEAD[bar]: f(T, (bar * BAR + s) * P, m, d * P)

def bass(T, t, r, g): T.put(t, snd('note/upright_bass', r + 12), g)

def drone(T, t, ci, bl, g=1, lpf=700):
    r, ch = CH[ci]
    for n in ch:
        for dt in (-8, 8): T.put(t, pad(mt(n), bl * 2.3, lpf, dt), .013 * g)
    T.put(t, pad(mt(r), bl * 2.3, 220, 0), .07 * g)    # racines : bourdon grave

def finish(T, amb, g=1, peak=.89, drive=1.15):
    L = T.loop()
    for name, gg, f in amb: L = L + bed(name, T.n, gg, f)
    return master(L * g, peak, drive), T.n

# ---------- menu : berceuse nue, boîte à musique, nappe de racines ----------
def menu():
    T = mk(1)
    for q, bar, pos, ci in bars():
        t = q * P; r, ch = CH[ci]
        if q % 12 == 0: drone(T, t, ci, BAR * P, 1.1, 600)
        if pos == 0: bass(T, t, r, .17)
        if pos in (0, 3): T.put(t, mbell(57 if pos == 0 else 62), .16)
        if pos in (1, 4): T.put(t, snd('note/harp', ch[(pos // 3 + bar) % 3]), .06)
    for bar in range(NB):
        melody(T, bar, lambda T, t, m, d: (T.put(t, snd('note/music_box', m + 12), .15), T.put(t, snd('note/celesta', m), .07)))
    return finish(T, [('wind/trees', .05, 1400), ('night/crickets', .025, 3000)], 1, .8, 1.1)

# ---------- P1 : les égarés, berceuse qui rôde (pas encore de menace ouverte) ----------
def p1():
    T = mk(1)
    for q, bar, pos, ci in bars():
        t = q * P; r, ch = CH[ci]
        if pos == 0: T.put(t, snd('frame_drum/deep'), .32); bass(T, t, r, .26)
        if pos == 3: T.put(t, snd('frame_drum/deep'), .18)
        if pos in (2, 5) and bar % 2: T.put(t, snd('knock/hollow'), .1)
        if pos in (0, 3): T.put(t, mbell(57 if pos == 0 else 62), .13)
        T.put(t, snd('note/harp', ch[[0, 1, 2, 1, 2, 1][pos]] + (12 if bar % 2 else 0)), .09)
        if q % 12 == 0:
            drone(T, t, ci, BAR * P, 1.2, 900)
            for i, n in enumerate(ch): T.put(t, choir(mt(n + (12 if i else 0)), BAR * P * 1.9, 'o'), .03)
            T.put(t, saw(mt(r), BAR * P * 1.98, 180, .2, .8), .08)
        if q == 41: T.put(t, rate(snd('note/church_bell', 50), 1 / 1.6), .06)
    for bar in range(NB):
        melody(T, bar, lambda T, t, m, d: (T.put(t, choir(mt(m), d * .96, 'o'), .1), T.put(t, snd('note/wine_glass', m), .1 if True else 0)))
        if bar >= 4: melody(T, bar, lambda T, t, m, d: T.put(t, snd('note/celesta', m + 12), .05))
    return finish(T, [('wind/trees', .06, 1500), ('night/crickets', .02, 2500)])

# ---------- P2 : le chef aux ramures, pas lourds, cuivres, bois qui craque ----------
def p2():
    T = mk(1)
    for q, bar, pos, ci in bars():
        t = q * P; r, ch = CH[ci]; bl = BAR * P
        if pos == 0: T.put(t, snd('timpani/hit', r + 12), .3); T.put(t, snd('kick/deep'), .22)
        if pos == 3: T.put(t, snd('tom/floor'), .22); T.put(t, snd('knock/hollow'), .08)
        if pos in (2, 5): T.put(t, snd('tom/mid'), .1)
        if pos == 5 and bar % 2: T.put(t + P / 2, snd('tom/mid'), .1)
        if pos in (0, 3): T.put(t, mbell(57 if pos == 0 else 62), .14)
        bass(T, t, r, .2 if pos in (0, 3) else .11)
        if pos == 0:
            T.put(t, brass(mt(r + 12), bl * .98, 380), .07)
            T.put(t, brass(mt(HORN[ci][bar % 2]), bl * .9, 700), .045)
            if bar % 2 == 0: drone(T, t, ci, bl, 1, 600)
        if pos == 3 and bar % 2: [T.put(t, saw(mt(n), .5, 1400, .01), .02) for n in ch]
        if q % 24 == 9: T.put(t, rate(snd('floor/creak'), .8), .06)
    for bar in range(NB):
        melody(T, bar, lambda T, t, m, d: (T.put(t, brass(mt(m - 12), d * .95, 1100, .05), .05), T.put(t, choir(mt(m - 12), d * .95, 'o'), .05)))
    return finish(T, [('wind/trees', .05, 1200), ('underwater/deep', .035, None)])

# ---------- P3 : la souche et le cerf ; 4 paliers CUMULATIFS, pulsation 0,45 s inchangée ----------
# Palier 1 = base ; 2 = tout le 1 + demi-pulsation ; 3 = tout le 2 + double temps, basse agressive, cuivres hauts, motif rapide ; 4 = tout le 3 + chœurs, cuivres, pizz en doubles croches.
KK = {1: 1, 2: 2, 3: 4, 4: 4}; E3 = .6
def p3(L):
    kk = KK[L]; T = mk(kk); put = T.put; bl = BAR * P
    px = lambda t, x, g: put(t, x, g * E3)   # couches ajoutées dès le palier 3
    big = lambda t: put(t, snd('bass_drum/orchestral'), .42)
    small = lambda t: put(t, snd('tom/floor'), .24)
    for q, bar, pos, ci in bars():
        r, ch = CH[ci]
        for j in range(kk):
            fr = j / kk; t = (q + fr) * P; first = fr == 0; half = fr == .5; quart = fr in (.25, .75)
            if first and pos == 0: big(t)
            if first and pos == 3: small(t)
            if first and pos in (2, 5): put(t, snd('tom/mid'), .13)
            if first and pos in (1, 4): put(t, snd('frame_drum/deep'), .15)
            if L >= 2:
                if first or half: put(t, snd('hat/closed'), .05 if first else .035)
                if first and pos == 3: put(t, snd('snare/fat'), .18)
                if half and pos in (0, 3): small(t)
            if L >= 3:   # double temps : rythmique sur la demi-pulsation et le quart de pulsation
                if quart: px(t, snd('hat/closed'), .03)
                if first and pos in (0, 3): px(t, snd('timpani/hit', r + 12), .5); px(t, snd('kick/deep'), .34)
                if half and pos in (1, 4): px(t, snd('kick/deep'), .26)
                if first and pos == 5: px(t, snd('snare/fat'), .26)
                if fr == .75 and pos in (2, 5): px(t, snd('snare/fat'), .15)
                if first or half:   # basse agressive : dent de scie + octave, à chaque demi-pulsation
                    px(t, saw(mt(r + 12), P * .46, 520, .004, .5), .17 if first else .12)
                    px(t, snd('note/upright_bass', r + 24), .16)
                if first and pos in (0, 3):   # cuivres hauts en accords
                    for n in ch: px(t, brass(mt(n + 12), P * 2.5, 2200, .03), .05)
                arp = ch[(q * kk + j) % 3] + 24   # motif rapide en doubles croches
                px(t, snd('note/glockenspiel', arp), .11 if first else .08)
            if L >= 4:
                if j % 2 == 1: small(t)
                if first and pos in (0, 3): px(t, snd('cymbal/orchestral'), .16)
                px(t, snd('note/pizzicato', ch[(q * kk + j) % 3] + 12), .16)
                if half: px(t, snd('kick/deep'), .28)
                if pos in (4, 5) and j % 2 == 1: px(t, snd('snare/fat'), .13)
                if first and pos in (0, 3): big(t)
        t = q * P
        if pos in (0, 3): put(t, mbell(57 if pos == 0 else 62), .15)
        bass(T, t, r, .3 if pos == 0 else .17)
        put(t, snd('note/harp', ch[[0, 1, 2, 1, 2, 1][pos]] + 12), .1)
        if pos == 0:
            put(t, saw(mt(r), bl * .98, 230, .05, .8), .09)
            put(t, brass(mt(HORN[ci][bar % 2]), bl * .96, 850, .12), .05)
            if bar % 2 == 0: drone(T, t, ci, bl, 1.1, 850)
            if bar % 4 == 0: put(t, fade(snd('note/tubular_bell', r + 24), 0, 1.5, cut=bl * 2), .12)
            if L >= 3:
                for n in ch: px(t, saw(mt(n), bl * .98, 1100, .3, .8), .022)
                for i, n in enumerate(ch): px(t, choir(mt(n + (12 if i else 0)), bl * .98, 'o'), .04)
                px(t, snd('cymbal/orchestral'), .16)
                px(t, brass(mt(HORN[ci][bar % 2] + 24), bl * .9, 2000, .08), .08)   # cuivre haut tenu
            if L >= 4:
                for n in ch: px(t, saw(mt(n + 7), bl * .98, 1300, .25, .8), .018)
                px(t, choir(mt(ch[2] + 12), bl * .98, 'a'), .06)
                for n in ch: px(t, choir(mt(n + 12), bl * .98, 'a'), .035)
                px(t, snd('cymbal/orchestral'), .14)
    for bar in range(NB):
        def f(T, t, m, d):
            put(t, fade(snd('note/hand_bell', m), 0, .3, cut=d), .2)
            put(t, choir(mt(m), d * .96, 'o' if L < 4 else 'a'), .07)
            if L >= 2: put(t, brass(mt(m - 12), d * .95, 1000, .05), .03)
            if L >= 3:   # motif mélodique plus rapide : la mélodie répétée en croches, une octave plus haut
                for u in range(max(1, round(d / (P / 2)))): px(t + u * P / 2, snd('note/kalimba', m + 12), .14 - .015 * min(u, 4))
                px(t, brass(mt(m), d * .95, 1800, .04), .07)
        melody(T, bar, f)
    return T.loop() + bed('wind/trees', T.n, .05, 2000), T.n   # non normalisé : l'énergie vient des couches

# ---------- intro (33 s) : la berceuse arrive, les villageois se transforment ----------
def mkO(D, extra=5): return np.zeros(int((D + extra) * sr))
def putter(O): return lambda t, x, g: Track.put(type('o', (), {'O': O})(), t, x, g)
def intro():
    D = 33; O = mkO(D); put = putter(O)
    put(0, fade(np.tile(snd('night/crickets'), 3)[:int(D * sr)], 2, 4), .08)
    put(0, fade(np.tile(snd('wind/trees'), 3)[:int(D * sr)], 3, 4), .1)
    for b in range(0, 24):   # la cloche muette bat la pulsation (0,45 s), de plus en plus nette
        t = 3 + b * 2 * P * 1.5
        put(t, mbell(57), .05 + .1 * min(1, b / 14))
    for i in range(4):       # berceuse chantée au loin, puis tout près
        for m, s, d in LEAD[i * 2 % 8]:
            t = 4 + i * 6 * P * 2 + s * P
            put(t, choir(mt(m), d * P * .96, 'o'), .05 + .02 * i); put(t, snd('note/music_box', m + 12), .06 + .015 * i)
    for i, (r, ch) in enumerate(CH):
        t = 12 + i * 2 * BAR * P / 2
        for n in ch:
            for dt in (-8, 8): put(t, pad(mt(n), 6, 700, dt), .015)
        for j, n in enumerate(ch): put(t, choir(mt(n + (12 if j else 0)), 5.6, 'o'), .028 + i * .006)
        put(t, snd('note/upright_bass', r + 12), .2)
        for j in range(8): put(t + j * P, snd('note/harp', ch[[0, 1, 2, 1][j % 4]] + 12), .06)
    # transformation : racines qui craquent, roulement, choc grave, la cloche reste muette
    put(21, fade(snd('roll/timpani'), .5, 1, cut=5.5), .25)
    put(21.5, brass(mt(26), 6, 500, 1.5), .12); put(21.5, brass(mt(27), 6, 450, 1.5), .08)
    put(22, choir(mt(50), 6, 'a'), .05); put(22, choir(mt(51), 6, 'a'), .04)
    for t in (23.2, 25.4, 26.9): put(t, rate(snd('floor/creak'), .7), .1)
    put(27.4, snd('braam/hit'), .35); put(27.4, snd('bass_drum/orchestral'), .45)
    put(27.4, mbell(50), .5)
    for k, m in enumerate([69, 72, 74, 72]): put(29.7 + k * P, snd('note/celesta', m + 12), .1 - k * .015)
    x = fade(O[:int((D + 1) * sr)], .5, 2.5)
    return master(x, .89, 1.05), None

# ---------- outro (33 s) : la berceuse se résout en majeur, aube ----------
def outro():
    D = 40; O = mkO(D); put = putter(O)
    put(0, fade(np.tile(snd('wind/trees'), 3)[:int(D * sr)], 3, 5), .08)
    put(14, fade(np.tile(snd('forest/morning'), 3)[:int((D - 14) * sr)], 6, 5), .07)
    CHM = [(38, [57, 62, 66]), (34, [58, 62, 65]), (31, [59, 62, 67]), (38, [57, 62, 66]), (38, [57, 62, 66])]   # Ré majeur au bout, tenu jusqu'à la dernière carte (40 s)
    MOT = [[(74, 0, 2), (73, 2, 1), (69, 3, 3)], [(70, 0, 2), (74, 2, 1), (77, 3, 3)], [(71, 0, 2), (74, 2, 1), (67, 3, 3)], [(66, 0, 2), (69, 2, 1), (74, 3, 3)], [(74, 0, 3), (69, 3, 3)]]
    for i, (r, ch) in enumerate(CHM):
        t = 2 + i * 7
        for n in ch:
            for dt in (-8, 8): put(t, pad(mt(n), 7.6, 800, dt), .015)
        for j, n in enumerate(ch): put(t, choir(mt(n + (12 if j else 0)), 7.4, 'o'), .028 + .006 * i)
        put(t, snd('note/upright_bass', r + 12), .2); put(t + 3.5, snd('note/upright_bass', r + 12), .12)
        for j in range(14): put(t + j * P, snd('note/harp', ch[[0, 1, 2, 1][j % 4]] + 12), .055)
        for m, s, d in MOT[i]:
            tt = t + .5 + s * P * 2; put(tt, choir(mt(m), d * P * 1.9, 'o'), .07); put(tt, snd('note/celesta', m + 12), .1); put(tt, snd('note/music_box', m + 12), .06 + .03 * (i == 3))
        put(t, snd('note/tubular_bell', r + 24), .1)
    for i, t in enumerate((19.9, 22.2)): put(t, mbell(57), .22 - i * .08)   # glas du Sonneur (CT.o4.glas : carton 4 = 19 s + .9 et + 3,2)
    x = fade(O[:int((D + 2) * sr)], 1.5, 4)
    return master(x, .85, 1.05), None

def render_all(only=None):
    res = {}
    for nm, f in (('menu', menu), ('p1', p1), ('p2', p2), ('intro', intro), ('outro', outro)):
        if not only or nm in only: res['musique-' + nm] = f()
    if not only or 'p3' in only:
        parts = [p3(L) for L in (1, 2, 3, 4)]
        ref = np.sqrt((parts[1][0] ** 2).mean())   # une seule échelle pour les 4 paliers : l'énergie vient des couches
        for i, (x, n) in enumerate(parts):
            x = x / ref * 10 ** (-16.0 / 20)
            x = np.tanh(x * 1.1) / np.tanh(1.1) * .9
            res[f'musique-p3-{i + 1}'] = (x * min(1, .93 / np.abs(x).max()), n)
    return res

if __name__ == '__main__':
    import os; os.makedirs(OUT, exist_ok=True)
    only = sys.argv[1:]
    eslib.RECORD = set(); render_all(only); need = sorted(eslib.RECORD, key=str); eslib.RECORD = None
    print('prefetch', len(need)); prefetch(need)
    res = render_all(only); per = {}
    for k, (x, n) in res.items():
        sf.write(OUT + k + '.wav', x, sr, subtype='PCM_16'); per[k] = round(len(x) / sr, 6); print(k, per[k])
    json.dump(per, open(OUT + 'periodes.json', 'w'), indent=1)
