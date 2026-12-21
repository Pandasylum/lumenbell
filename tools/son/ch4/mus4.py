"""Musiques du Chapitre IV « Frostbound » : mêmes instruments Earshot (7a7f7c5, seed 3), nappes, chœurs et cuivres faits à la main que C1-C3.
Thème principal « Givre » : Mi mineur, 3/4 (valse figée), pulsation fixe P = 0,4 s (croche), 6 croches par mesure, 8 mesures = 19,2 s.
Mi m · Do · La m · Si (dominante) : le thème ne se résout que dans la boucle (ré dièse → mi)."""
import sys, numpy as np, soundfile as sf
sys.path.insert(0, '/opt/es/work')
import eslib
from eslib import *
from mus import saw, pad, choir, brass, bed, master, Track, mt
P = .4; BAR = 6; NB = 8; NP = BAR * NB
OUT = '/opt/es/out/mus4/'
CH = [(40, [55, 59, 64]), (36, [55, 60, 64]), (45, [57, 60, 64]), (35, [54, 59, 63])]   # Em, Do, La m, Si
LEAD = [[(71, 0, 2), (76, 2, 2), (74, 4, 2)], [(71, 0, 4), (67, 4, 2)],
        [(72, 0, 2), (79, 2, 2), (76, 4, 2)], [(72, 0, 4), (71, 4, 2)],
        [(69, 0, 2), (76, 2, 2), (72, 4, 2)], [(74, 0, 2), (72, 2, 2), (69, 4, 2)],
        [(71, 0, 2), (78, 2, 2), (75, 4, 2)], [(78, 0, 2), (76, 2, 2), (75, 4, 2)]]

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
    T.put(t, pad(mt(r), bl * 2.3, 220, 0), .07 * g)

def theme():
    """thème seul : boîte à musique + célesta + verre chanté, harpe en arpège, basse rare, nappe de givre"""
    T = mk(1)
    for q, bar, pos, ci in bars():
        t = q * P; r, ch = CH[ci]
        if q % 12 == 0: drone(T, t, ci, BAR * P, 1.1, 650)
        if pos == 0: bass(T, t, r, .2); T.put(t, snd('frame_drum/deep'), .12)
        if pos in (2, 4): T.put(t, snd('note/harp', ch[(pos // 2 + bar) % 3] + 12), .07)
        if pos == 0: T.put(t, snd('note/tubular_bell', r + 24), .05)
        if pos == 0 and bar % 2 == 0:
            for i, n in enumerate(ch): T.put(t, choir(mt(n + (12 if i else 0)), BAR * P * 1.9, 'o'), .03)
    for bar in range(NB):
        melody(T, bar, lambda T, t, m, d: (T.put(t, snd('note/music_box', m + 12), .13), T.put(t, snd('note/celesta', m), .08),
                                           T.put(t, snd('note/wine_glass', m), .08), T.put(t, choir(mt(m), d * .96, 'o'), .05)))
    L = T.loop() + bed('wind/trees', T.n, .045, 1800)
    return master(L, .85, 1.1), T.n

if __name__ == '__main__':
    eslib.RECORD = set(); theme(); need = sorted(eslib.RECORD, key=str); eslib.RECORD = None
    print('prefetch', len(need)); prefetch(need)
    x, n = theme(); loop2 = np.concatenate([x[:n], x[:n]])
    sf.write(OUT + 'theme.wav', loop2, sr, subtype='PCM_16')
    write_mp3(loop2, '/mnt/project-files/musique/c4/theme-c4-ecoute.mp3', 96)
    print(len(x) / sr, n / sr)
