"""C4 : P2 et P3 réécrites, écriture plus riche à chaque niveau (rythmes, basse, contre-chants, doublures) et tempo qui monte.
Niveaux : 1 P2a · 2 P2b · 3 P3 Scribe · 4 P3 Grand Blanc · 5, 6, 7 = après rage 1, 2, 3 (boost qui reste). P1 et menu/intro/outro : mus4b.py."""
import sys, numpy as np
sys.path.insert(0, '/opt/es/work')
import eslib
from eslib import *
from mus import saw, pad, choir, brass, bed, master, Track, mt
import mus4, mus4b
from mus4 import CH, LEAD, BAR, NB, NP, bars, melody, bass, drone
PL = {0: .40, 1: .36, 2: .345, 3: .33, 4: .31, 5: .295, 6: .28, 7: .25}   # croche (s) : 75 -> 113 noires/min
HORN = mus4b.HORN; mbell = mus4b.mbell
def below(m, ch):   # note de l'accord juste sous m
    c = [n + 12 * k for n in ch for k in range(-3, 4) if n + 12 * k < m]; return max(c)

def ladder2(L):
    P = PL[L]; mus4.P = mus4b.P = P
    kk = 1 if L <= 2 else 2; T = mus4.mk(kk); put = T.put; bl = BAR * P
    px = lambda t, x, g: put(t, x, g * .6)
    big = lambda t: put(t, snd('bass_drum/orchestral'), .42); small = lambda t: put(t, snd('tom/floor'), .24)
    for q, bar, pos, ci in bars():
        r, ch = CH[ci]; odd = bar % 2; t = q * P
        for j in range(kk):
            fr = j / kk; tt = (q + fr) * P; first = fr == 0; half = fr == .5
            # ---- rythme : s'enrichit à chaque niveau
            if first:
                if pos == 0: put(tt, snd('timpani/hit', r + 12), .3); put(tt, snd('kick/deep'), .24)
                if pos == 3: put(tt, snd('tom/floor'), .2)
                if L >= 1 and pos in (2, 4): put(tt, snd('tom/mid'), .11)
                if L >= 1 and pos == 5 and odd: put(tt, snd('kick/deep'), .2)            # syncope de fin de mesure impaire
            if L >= 2:
                if first or half: put(tt, snd('hat/closed'), .055 if first and pos % 3 == 0 else .03)
                if first and pos == 3: put(tt, snd('snare/fat'), .2)
                if first and pos == 5 and not odd: put(tt, snd('snare/fat'), .09)       # note fantôme
            if L >= 3:
                if half and pos in (1, 4): px(tt, snd('kick/deep'), .3)                 # contretemps de grosse caisse
                if half and pos == 2 and odd: small(tt)
                if first and pos == 4: px(tt, snd('snare/fat'), .16)
            if L >= 4:
                if first and pos in (0, 3): big(tt)
                if half: px(tt, snd('hat/closed'), .04)
                if half and pos in (2, 5): px(tt, snd('snare/fat'), .12)
            if L >= 5:
                if half and pos in (0, 3): px(tt, snd('timpani/hit', r + 12), .3)
                if bar % 2 == 1 and pos >= 4: px(tt, snd('snare/fat'), .12 + .02 * (pos - 4) + .03 * j)   # roulement de fin de phrase
            if L >= 6:
                if first and pos in (1, 4): px(tt, snd('tom/mid'), .14)
                if half and pos in (1, 4): px(tt, snd('kick/deep'), .22)
            if L >= 7:
                px(tt, snd('snare/fat'), .05)                                           # ostinato fantôme en continu
                px(tt, snd('note/glockenspiel', ch[(q * kk + j) % 3] + 36), .1)         # course de glockenspiel à chaque demi-croche
                px(tt, snd('hat/closed'), .06); px(tt, snd('note/pizzicato', ch[(q * kk + j + 1) % 3] + 12), .12)
                if first: px(tt, snd('kick/deep'), .2); px(tt, snd('timpani/hit', r + 12), .22)
                if first and pos in (0, 2, 4): px(tt, snd('kick/deep'), .22)
            # ---- basse : tenue (P2a) -> marche -> croches sautées -> galop
            if first:
                if L == 1: bass(T, tt, r, .3 if pos == 0 else .17 if pos == 3 else 0)
                elif L == 2: bass(T, tt, r, .26 if pos % 3 == 0 else .13)
                elif L >= 3: bass(T, tt, r, .3 if pos == 0 else .18)
            if L >= 2 and first and pos in (2, 5): bass(T, tt, r + [7, 5][pos == 5] , .1)   # quinte de passage
            if L >= 3 and (first or half): px(tt, saw(mt(r + 12 + (12 if (q + j) % 4 == 3 else 0)), P * .46, 520, .004, .5), .14 if first else .1)
            if L >= 6 and half: px(tt, snd('note/upright_bass', r + 24), .14)           # galop
        # ---- harmonie et arpèges
        arp = [0, 1, 2, 1, 2, 1]
        if L == 1: put(t, snd('note/pizzicato', ch[arp[pos]] + 12), .12)
        elif L == 2: put(t, snd('note/pizzicato', ch[[0, 1, 2, 1, 2, 1] [pos]] + 12 * (1 + (pos % 3 == 2))), .13)
        else:
            put(t, snd('note/pizzicato', ch[arp[pos]] + 12), .1)
            if L >= 3: put(t + P / 2, snd('note/glockenspiel', ch[(pos + 1) % 3] + 24), .09 if L < 5 else .11)
        if pos in (0, 3): put(t, mbell(64 if pos == 0 else 71), .1)
        if pos == 0:
            put(t, saw(mt(r), bl * .98, 230, .05, .8), .09)
            put(t, brass(mt(HORN[ci][bar % 2]), bl * .96, 850 if L < 3 else 1100, .12), .05 + .01 * L)
            if bar % 2 == 0: drone(T, t, ci, bl, 1.1, 800)
            if bar % 4 == 0: put(t, fade(snd('note/tubular_bell', r + 24), 0, 1.5, cut=bl * 2), .1)
            if L >= 2: px(t, snd('cymbal/orchestral'), .12)
            if L >= 3:
                for n in ch: px(t, saw(mt(n), bl * .98, 1100, .3, .8), .022)
                for i, n in enumerate(ch): px(t, choir(mt(n + (12 if i else 0)), bl * .98, 'o'), .04)
            if L >= 4:   # accords frappés sur les temps
                for dq in (0, 2, 4):
                    for n in ch: px(t + dq * P, brass(mt(n + 12), P * 1.6, 1900, .02), .035)
            if L >= 5:
                for n in ch: px(t, choir(mt(n + 12), bl * .98, 'a'), .035)
                px(t, choir(mt(ch[2] + 12), bl * .98, 'a'), .06)
            if L >= 6: px(t, fade(snd('roll/timpani'), .3, .8, cut=bl * .9), .14)
            if L >= 7:
                px(t, snd('braam/hit'), .22) if bar % 4 == 0 else None
                px(t, fade(snd('note/tubular_bell', r + 36), 0, 1, cut=bl), .08); px(t, snd('cymbal/orchestral'), .14)
    # ---- mélodie : doublures et contre-chants de plus en plus fournis
    for bar in range(NB):
        ch = CH[bar // 2][1]
        def f(T, t, m, d):
            put(t, fade(snd('note/hand_bell', m), 0, .3, cut=d), .2)
            put(t, choir(mt(m), d * .96, 'o' if L < 5 else 'a'), .07)
            put(t, brass(mt(m - 12), d * .95, 1000, .05), .035)
            if L >= 2: put(t, brass(mt(below(m, ch)), d * .95, 1300, .05), .045)               # tierce / quinte en dessous
            if L >= 3:
                put(t + d * .5, snd('note/celesta', m + 12), .09)                              # écho une demi-valeur plus tard
                for u in range(max(1, round(d / (mus4.P / 2)))): px(t + u * mus4.P / 2, snd('note/kalimba', m + 12), .14 - .015 * min(u, 4))
            if L >= 4: px(t, brass(mt(m), d * .95, 1800, .04), .07); px(t, snd('note/glockenspiel', m + 24), .12)
            if L >= 6: put(t, brass(mt(m + 12), d * .9, 2200, .04), .05)   # fanfare à l'octave
            if L >= 7: put(t, snd('note/glockenspiel', m + 36), .1); put(t, choir(mt(m + 12), d * .96, 'a'), .06); put(t, brass(mt(m + 7), d * .9, 2200, .04), .05)
        melody(T, bar, f)
    return T.loop() + bed('wind/trees', T.n, .05, 1800), T.n

NAMES = {1: 'p2a', 2: 'p2b', 3: 'p3-scribe', 4: 'p3-gb', 5: 'p3-gb-rage1', 6: 'p3-gb-rage2', 7: 'p3-gb-rage3'}
def render_all():
    parts = {L: ladder2(L) for L in range(1, 8)}
    mus4.P = mus4b.P = .4; ref = np.sqrt((parts[2][0] ** 2).mean()); res = {}
    for L, (x, n) in parts.items():
        x = x / ref * 10 ** (-16.0 / 20); x = np.tanh(x * 1.1) / np.tanh(1.1) * .9
        res[NAMES[L]] = (x * min(1, .93 / np.abs(x).max()), n)
    return res
if __name__ == '__main__':
    eslib.RECORD = set(); render_all(); need = sorted(eslib.RECORD, key=str); eslib.RECORD = None; prefetch(need)
    od = '/mnt/project-files/musique/c4/'
    for k, (x, n) in render_all().items():
        write_mp3(np.concatenate([x[:n]] * 2), od + f'c4-{k}.mp3', 96); print(k, round(n / sr, 1))
