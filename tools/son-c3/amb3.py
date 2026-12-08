"""Ambiances du Chapitre III (P1, P2, P3) : boucles de 24 s faites avec les sons déjà dans sounds/ (aucun son neuf), ffmpeg + numpy.
Boucle sans couture (tout est posé en circulaire). Sortie : sounds/<phase>/ambiance-pN.mp3 (mono 48 kHz, 40 kbit/s).
Usage : python3 tools/son-c3/amb3.py   (depuis la racine du dépôt)"""
import subprocess, numpy as np, soundfile as sf, os, io
from scipy.signal import butter, sosfilt
SR = 48000; L = 24.0; N = int(L * SR); S = 'chapters/ch3-hollow-roots/sounds/'
def load(f):
    p = subprocess.run(['ffmpeg', '-v', 'error', '-i', S + f, '-f', 'wav', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return sf.read(io.BytesIO(p))[0]
def lp(x, f): return sosfilt(butter(2, f, fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)
def rate(x, r): return np.interp(np.arange(0, len(x) - 1, r), np.arange(len(x)), x)
def put(buf, x, t, g=1.0, fi=0.0, fo=0.0):
    x = x.copy() * g
    if fi: n = int(fi * SR); x[:n] *= np.linspace(0, 1, n)
    if fo: n = int(fo * SR); x[-n:] *= np.linspace(1, 0, n)
    i = int(t * SR) % N; idx = (i + np.arange(len(x))) % N; np.add.at(buf, idx, x)
def wind(buf, g, cut, rr=(.9, 1.1), step=5.5, seed=1):
    r = np.random.RandomState(seed); w = load('intro/foret-vent.mp3'); t = 0.0
    while t < L - .1:
        x = lp(rate(w, r.uniform(*rr)), cut); put(buf, x, t, g, 1.8, 1.8); t += step
def ev(buf, f, times, g, cut=None, hpf=None, rr=(1, 1), seed=2):
    r = np.random.RandomState(seed); x0 = load(f)
    for t in times:
        x = rate(x0, r.uniform(*rr))
        if cut: x = lp(x, cut)
        if hpf: x = hp(x, hpf)
        put(buf, x, t, g * r.uniform(.8, 1.1), .02, .15)
def out(buf, name, d, peak):
    buf = buf - buf.mean(); buf *= peak / np.abs(buf).max()
    tmp = '/tmp/' + name + '.wav'; sf.write(tmp, buf, SR)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-ac', '1', '-b:a', '40k', S + d + '/' + name + '.mp3'], check=True)
    print(name, os.path.getsize(S + d + '/' + name + '.mp3'))
# P1 : forêt dense, vent doux, murmure du Sonneur au loin, cloche muette, lucioles
b = np.zeros(N); wind(b, 1.0, 2500); ev(b, 'phase1/murmure.mp3', [3, 15], .22, cut=1600, rr=(1.1, 1.2))
ev(b, 'intro/cloche-sourde.mp3', [9, 21], .25, cut=1200); ev(b, 'scintille.mp3', [1.5, 6.5, 12.5, 18, 22.5], .1, hpf=2500, rr=(1.3, 1.6)); out(b, 'ambiance-p1', 'phase1', .5)
# P2 : plus sombre, vent filtré, craquements de racines, cloche plus grave
b = np.zeros(N); wind(b, 1.0, 1600, (.8, .95), seed=5); ev(b, 'phase1/racines.mp3', [4, 10.5, 17.5], .2, cut=900, rr=(.7, .85))
ev(b, 'intro/cloche-sourde.mp3', [7, 19], .3, cut=800, rr=(.8, .85)); ev(b, 'phase1/murmure.mp3', [13], .15, cut=1000, rr=(.9, .95)); out(b, 'ambiance-p2', 'phase2', .5)
# P3 : bois mort, vent plus ample, grondement sourd, cloche lointaine
b = np.zeros(N); wind(b, 1.1, 2000, (.75, .9), 4.5, seed=9); ev(b, 'phase1/grondement.mp3', [5, 17], .22, cut=500, rr=(.6, .75))
ev(b, 'intro/cloche-sourde.mp3', [11], .3, cut=700, rr=(.75, .8)); ev(b, 'phase1/racines.mp3', [2, 14.5], .15, cut=800, rr=(.65, .8)); out(b, 'ambiance-p3', 'phase3', .5)
