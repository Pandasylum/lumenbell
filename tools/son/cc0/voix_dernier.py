"""La dernière plainte de la Voix (C2, mort) : un cri qui monte puis retombe, renvoyé par les miroirs, puis des pleurs.
Composée à partir de deux prises CC0 (Freesound 238499 chant, 238501 pleurs). python voix_dernier.py <dossier des mp3 sources> <sortie.mp3>"""
import sys, subprocess, numpy as np
from scipy.signal import butter, lfilter
SR = 48000


def dec(f, debut, duree):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-af', 'highpass=f=150', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32)[int(debut * SR):int((debut + duree) * SR)].astype(float)


def niveau(x, n):
    b = x[np.abs(x) > np.abs(x).max() * .05]
    return x * n / np.sqrt((b ** 2).mean())


def fondu(x, a, b):
    a, b = int(a * SR), int(b * SR)
    x = x.copy()
    x[:a] *= np.linspace(0, 1, a)
    x[-b:] *= np.linspace(1, 0, b) ** 1.5
    return x


def courbe(x, points):
    """lecture à vitesse variable : la hauteur suit les points (instant de sortie en s, vitesse)."""
    t, v = zip(*points)
    vit = np.interp(np.arange(int(t[-1] * SR)) / SR, t, v)
    pos = np.cumsum(vit)
    pos = pos[pos < len(x) - 1]
    return np.interp(pos, np.arange(len(x)), x)


src, sortie = sys.argv[1], sys.argv[2]
chant = dec(src + '/238499.mp3', 1.4, 4.4)
cri = courbe(chant, [(0, 1.25), (.3, 1.75), (.9, 1.7), (1.7, 1.3), (2.7, .95)])   # monte d'un coup, tient, s'effondre
cri = np.tanh(niveau(cri, .28) * 1.6) / 1.6                                       # voix poussée, un peu éraillée
cri = niveau(fondu(cri, .05, .8), .22)
pleurs = niveau(fondu(dec(src + '/238501.mp3', 5.0, 2.8), .15, 1.0), .11)
out = np.zeros(int(5.8 * SR))


def pose(x, t, g=1.0):
    i = int(t * SR)
    n = min(len(x), len(out) - i)
    out[i:i + n] += x[:n] * g


pose(cri, 0)
for k, (t, g) in enumerate(((.55, .32), (1.15, .2), (1.85, .12))):   # les miroirs la renvoient, de plus en plus sourde
    b, a = butter(2, (3200, 2200, 1500)[k], fs=SR)
    pose(lfilter(b, a, cri), t, g)
pose(pleurs, 2.6)
b, a = butter(2, 2000, fs=SR)
pose(lfilter(b, a, pleurs), 3.05, .3)
out = fondu(np.tanh(out * 1.1) / 1.1, .01, .6)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', '64k', sortie], input=out.astype(np.float32).tobytes(), check=True)
