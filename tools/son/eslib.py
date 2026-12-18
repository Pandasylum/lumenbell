"""Outils communs : rendu Earshot (7a7f7c5, seed 3) en cache, rééchantillonnage, mixage, export mp3 mono 48 kHz."""
import os, subprocess, numpy as np, soundfile as sf, soxr
from concurrent.futures import ThreadPoolExecutor
from scipy.signal import butter, sosfilt
E = '/opt/es/venv/bin/earshot'; sr = 48000; CACHE = '/opt/es/cache'
NN = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
_mem = {}

def _path(s, m, extra=()):
    tag = '_'.join(str(x) for x in extra).replace('/', '-')
    return f'{CACHE}/{s.replace("/", "_")}_{m}{"_" + tag if tag else ""}.wav'

def _render(s, m=None, extra=()):
    f = _path(s, m, extra)
    if not os.path.exists(f):
        a = [E, 'make', '--sound', s, '--seed', '3', '-o', f]
        if m is not None: a += ['--pitch', f'{NN[m % 12]}{m // 12 - 1}']
        a += list(extra)
        subprocess.run(a, check=True, capture_output=True)
    return f

def prefetch(keys):
    keys = [k if isinstance(k, tuple) else (k, None) for k in keys]
    with ThreadPoolExecutor(4) as ex: list(ex.map(lambda k: _render(*k), keys))

RECORD = None  # ensemble : passe à blanc qui note les sons voulus (prefetch ensuite en parallèle)
def snd(s, m=None, extra=()):
    k = (s, m, tuple(extra))
    if RECORD is not None and not os.path.exists(_path(s, m, tuple(extra))):
        RECORD.add((s, m)); return np.zeros(int(.5 * sr))
    if k not in _mem:
        x, r = sf.read(_render(s, m, tuple(extra)), always_2d=True)
        x = x.mean(1)
        if r != sr: x = soxr.resample(x, r, sr)
        _mem[k] = x / (np.abs(x).max() or 1)
    return _mem[k]

def rate(x, r):
    """r > 1 : plus aigu et plus court ; r < 1 : plus grave et plus long"""
    return soxr.resample(x, sr * r, sr) if r != 1 else x

def lp(x, f, o=2): return sosfilt(butter(o, f, fs=sr, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, btype='high', fs=sr, output='sos'), x)
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, b], btype='band', fs=sr, output='sos'), x)

def fade(x, a=0.0, r=0.0, cut=None):
    x = x.copy()
    if cut: x = x[:int(cut * sr)]
    na, nr = min(int(a * sr), len(x)), min(int(r * sr), len(x))
    if na: x[:na] *= np.linspace(0, 1, na)
    if nr: x[-nr:] *= np.linspace(1, 0, nr) ** 1.5
    return x

def trim_head(x, th=0.02):
    i = np.argmax(np.abs(x) > th * np.abs(x).max()); return x[max(0, i - int(.003 * sr)):]

def mix(*parts):
    """parts : (t, x, g)"""
    n = max(int(t * sr) + len(x) for t, x, g in parts); o = np.zeros(n)
    for t, x, g in parts: i = int(t * sr); o[i:i + len(x)] += g * x
    return o

def glide(x, r0, r1):
    """lecture à vitesse variable (de r0 à r1) : glissando sur un son Earshot"""
    n = len(x); pos = [0.0]; out = []
    p = 0.0; i = 0
    rs = np.linspace(r0, r1, n)
    idx = np.cumsum(rs); idx = idx[idx < n - 1]
    return np.interp(idx, np.arange(n), x)

def reverb(x, sec=2.5, wet=.3, seed=3):
    rng = np.random.default_rng(seed); n = int(sec * sr)
    ir = rng.standard_normal(n) * (1 - np.arange(n) / n) ** 3
    ir = lp(ir, 5000); ir /= np.sqrt((ir ** 2).sum())
    from scipy.signal import fftconvolve
    w = fftconvolve(x, ir)[:len(x) + n]
    o = np.zeros(len(w)); o[:len(x)] = x
    return o * (1 - wet) + w * wet * 1.0

def norm(x, peak=.89): return x / (np.abs(x).max() or 1) * peak

def write_mp3(x, path, kbps=72):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    w = path[:-4] + '.tmp.wav'; sf.write(w, x, sr, subtype='PCM_16')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w, '-ac', '1', '-ar', str(sr), '-codec:a', 'libmp3lame', '-b:a', f'{kbps}k', path], check=True)
    os.remove(w)
