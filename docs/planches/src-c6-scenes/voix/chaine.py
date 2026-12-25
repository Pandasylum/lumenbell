"""Voix de Vharos : le Doyen, puis l'Umbryn qui le recouvre.
Deux prises de la même phrase (Doyen, Umbryn) + un dosage u de 0 (vieil homme seul) à 1 (l'Umbryn couvre tout).
Marche aussi avec une vraie voix enregistrée à la place de la prise du Doyen.
  python3 chaine.py doyen.mp3 umbryn.mp3 sortie.wav 0.3 0.8   (dosage au début et à la fin de la phrase)
Besoin : numpy scipy soundfile librosa pyworld pyloudnorm, ffmpeg."""
import subprocess, sys
import numpy as np, librosa, pyworld, pyloudnorm
import soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve
S = 44100
DB = lambda d: 10 ** (d / 20)

def lire(f):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(S), '-f', 'f32le', '-'],
                       capture_output=True, check=True).stdout
    return np.frombuffer(r, 'f4').astype(float)

def rogner(y, seuil=38, marge=.03):
    """Ôte les silences des bords."""
    iv = librosa.effects.split(y, top_db=seuil)
    if not len(iv): return y
    m = int(marge * S)
    return y[max(0, iv[0][0] - m):iv[-1][1] + m]

def filtre(y, f, t):
    return sosfilt(butter(2, f, t, fs=S, output='sos'), y)

def niveau(y, lufs=-20):
    y = np.pad(y, (0, max(0, int(.5 * S) - len(y))))
    return y * DB(lufs - pyloudnorm.Meter(S).integrated_loudness(y))

def caler(y, ref):
    """Donne à y le rythme de ref (les deux disent la même phrase), sans toucher à sa hauteur."""
    h = 512
    c = lambda x: librosa.feature.mfcc(y=x.astype('f4'), sr=S, n_mfcc=20, hop_length=h)[1:]
    n = lambda m: (m - m.mean(1, keepdims=True)) / (m.std(1, keepdims=True) + 1e-6)
    _, w = librosa.sequence.dtw(n(c(y)), n(c(ref)), step_sizes_sigma=np.array([[1, 1], [1, 2], [2, 1]])) \
        if .55 < len(y) / len(ref) < 1.8 else librosa.sequence.dtw(n(c(y)), n(c(ref)))
    w = w[::-1]
    j = np.arange(w[-1][1] + 1)
    i = np.interp(j, w[:, 1], w[:, 0])
    k = np.hanning(9); k /= k.sum()
    i = np.maximum.accumulate(np.convolve(np.pad(i, 4, 'edge'), k, 'valid'))
    # recopie par petits morceaux qui se recouvrent, chacun posé là où l'onde se raccorde
    L, pas, jeu = 2048, 512, 400
    f = np.hanning(L)
    src = np.pad(y, (L, 2 * L)); out = np.zeros(len(ref) + 2 * L); poids = out.copy(); prec = None
    for t in range(0, len(ref), pas):
        p = int(np.interp(t / h, j, i) * h) + L // 2
        p = min(max(p, jeu), len(src) - L - jeu - 1)
        if prec is not None and prec + pas + L < len(src):
            but = src[prec + pas:prec + pas + L]
            p += int(np.argmax(np.correlate(src[p - jeu:p + jeu + L], but, 'valid'))) - jeu
        out[t:t + L] += src[p:p + L] * f; poids[t:t + L] += f; prec = p
    return (out / np.maximum(poids, .1))[L // 2:L // 2 + len(ref)]

def monde(y, ton=1., gorge=1., souffle=None):
    """Change la hauteur (ton) et la taille de la gorge (gorge > 1 : plus grande) ; souffle = 1 : chuchoté."""
    y = np.ascontiguousarray(y)
    f, t = pyworld.harvest(y, S, f0_floor=45, f0_ceil=450)
    sp = pyworld.cheaptrick(y, f, t, S); ap = pyworld.d4c(y, f, t, S)
    if gorge != 1:
        n = sp.shape[1]; x = np.minimum(np.arange(n) * gorge, n - 1)
        a = np.floor(x).astype(int); b = np.minimum(a + 1, n - 1); r = x - a
        sp = np.ascontiguousarray(sp[:, a] * (1 - r) + sp[:, b] * r)
        ap = np.ascontiguousarray(ap[:, a] * (1 - r) + ap[:, b] * r)
    if souffle: f = f * 0; ap = np.ones_like(ap)
    z = pyworld.synthesize(f * ton, sp, ap, S)
    return np.pad(z, (0, max(0, len(y) - len(z))))[:len(y)]

def retard(y, s):
    n = int(s * S); return np.pad(y, (n, 0))[:len(y)]

def melange(doyen, umbryn, u0, u1=None, lufs=-18, mene=False):
    """mene : c'est l'Umbryn qui donne le rythme de la phrase, le Doyen suit."""
    d = niveau(rogner(doyen)); u1 = u0 if u1 is None else u1
    if max(u0, u1) <= 0: return niveau(filtre(d, 70, 'high'), lufs)
    m = niveau(rogner(umbryn))
    if mene: d = niveau(caler(d, m))
    else: m = niveau(caler(m, d))
    d, m = (np.pad(x, (int(.35 * S), int(.45 * S))) for x in (d, m))
    n = len(d); u = np.interp(np.linspace(0, 1, n), [.15, .85], [u0, u1])
    parasite = m + .5 * monde(m, .5, 1.12)                       # sa voix, et une plus grave dessous
    parasite = np.tanh(1.6 * parasite / (np.abs(parasite).max() + 1e-9) * 1.5)
    parasite = niveau(parasite)
    souf = niveau(filtre(monde(m, souffle=1), 900, 'high'), -20)  # le même texte, chuchoté
    # le souffle à l'envers : il arrive juste avant les mots
    env = np.exp(-np.linspace(0, 7, int(.3 * S))) * np.random.default_rng(6).standard_normal(int(.3 * S))
    avant = fftconvolve(souf[::-1], env)[:n][::-1]; avant = niveau(avant, -20)
    # à faible dose on entend surtout le souffle, puis la seconde voix, puis plus qu'elle
    g_d = np.maximum(.38, np.cos(np.clip((u - .35) / .65, 0, 1) * np.pi / 2))   # le Doyen reste toujours dessous
    g_p = np.sin(np.clip((u - .1) / .75, 0, 1) * np.pi / 2)
    y = d * g_d + retard(parasite, .018) * g_p * 1.05 \
        + retard(souf, .03) * DB(-11) * np.minimum(1, u * 4) + avant * DB(-17) * np.minimum(1, u * 3)
    y = filtre(y, 60, 'high'); fo = int(.02 * S)
    y[:fo] *= np.linspace(0, 1, fo); y[-fo:] *= np.linspace(1, 0, fo)
    return niveau(y, lufs)

ECHOS = {  # pas entre deux retours (s), nombre, perte par retour (dB), niveau du 1er (dB), traîne (s), son niveau (dB)
    'leger':  (.19, 3, 7, -13, .9, -19),
    'profond': (.31, 5, 5, -11, 2.2, -17),
}

def echo(y, sorte='leger', force=0):
    """Retours de plus en plus sourds, comme si la voix venait d'un grand creux. Les mots restent devant."""
    pas, nb, perte, dep, long, niv = ECHOS[sorte]
    n = len(y) + int((pas * nb + long) * S); z = np.zeros(n); z[:len(y)] = y
    r = filtre(y, 180, 'high')
    for k in range(1, nb + 1):
        r = filtre(r, max(700, 3600 / k ** .7), 'low'); a = int(pas * k * S)
        z[a:a + len(y)] += r * DB(dep + force - perte * (k - 1))
    m = int(long * S); g = np.random.default_rng(6).standard_normal(m) * np.exp(-6.9 * np.arange(m) / m)
    g[:int(.012 * S)] = 0; g = filtre(filtre(g, 2600, 'low'), 220, 'high'); g /= np.sqrt((g ** 2).sum())
    q = fftconvolve(y, g); z[:len(q)] += q[:n] * DB(niv + force + 6)
    return z

def borner(y, crete=-1.5):
    """Arrondit les crêtes au lieu de les couper."""
    c = DB(crete); a = np.abs(y); g = .7 * c
    return np.where(a > g, np.sign(y) * (g + (c - g) * np.tanh((a - g) / (c - g))), y)

if __name__ == '__main__':
    a = sys.argv
    y = borner(melange(lire(a[1]), lire(a[2]), *map(float, a[4:6])))
    sf.write(a[3], y, S); print(a[3], round(len(y) / S, 2), 's, crête', round(float(np.abs(y).max()), 2))
