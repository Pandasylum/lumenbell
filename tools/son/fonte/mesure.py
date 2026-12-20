#!/usr/bin/env python3
"""Mesures d'un son (fonte des bruitages dans l'ambiance) : niveau perçu, brillance, queue.

- lufs_a : intensité perçue (pondération K de l'EBU R128) sur les trames actives (−40 dB sous la plus forte) : compare un coup court et une boucle ;
- lufs_tel : la même, entendue par un haut-parleur de téléphone (passe-haut 250 Hz en plus) : les sons tout en graves y disparaissent, les aigus y percent ;
- cent : centroïde spectral (Hz) ; hf : part d'énergie au-dessus de 5 kHz ; ton : pureté tonale (sons « cristallins » : cloches fines, carillons, verre) ;
- queue : temps (s) entre la crête et −30 dB.
"""
import subprocess
import numpy as np
from scipy.signal import lfilter

SR = 44100


def decode(path, sr=SR):
    r = subprocess.run(['ffmpeg', '-v', '0', '-i', path, '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True)
    return np.frombuffer(r.stdout, np.float32).astype(np.float64)


def kweight(x, sr=SR):
    # pondération K (ITU-R BS.1770) : étagère haute +4 dB vers 1,5 kHz puis passe-haut 38 Hz
    import math
    f0, G, Q = 1681.974450955533, 3.999843853973347, 0.7071752369554196
    K = math.tan(math.pi * f0 / sr); Vh = 10 ** (G / 20); Vb = Vh ** 0.4996667741545416
    a0 = 1 + K / Q + K * K
    b = [(Vh + Vb * K / Q + K * K) / a0, 2 * (K * K - Vh) / a0, (Vh - Vb * K / Q + K * K) / a0]
    a = [1, 2 * (K * K - 1) / a0, (1 - K / Q + K * K) / a0]
    y = lfilter(b, a, x)
    f0, Q = 38.13547087602444, 0.5003270373238773
    K = math.tan(math.pi * f0 / sr)
    a = [1, 2 * (K * K - 1) / (1 + K / Q + K * K), (1 - K / Q + K * K) / (1 + K / Q + K * K)]
    return lfilter([1, -2, 1], a, y)


def hp_tel(x, sr=SR):
    from scipy.signal import butter
    b, a = butter(2, 250 / (sr / 2), 'high')
    return lfilter(b, a, x)


def lufs_tel(x, sr=SR):
    return lufs_a(hp_tel(x, sr), sr)


def lufs_a(x, sr=SR):
    y = kweight(x, sr)
    n = int(0.1 * sr)
    if len(y) < n:
        return -0.691 + 10 * np.log10(np.mean(y ** 2) + 1e-12)
    f = y[:len(y) // n * n].reshape(-1, n)
    p = (f ** 2).mean(1)
    a = p[p > p.max() * 1e-4]
    return float(-0.691 + 10 * np.log10(a.mean() + 1e-12))


def spectre(x, sr=SR):
    n = 2048
    if len(x) < n:
        x = np.pad(x, (0, n - len(x)))
    fr = x[:len(x) // n * n].reshape(-1, n) * np.hanning(n)
    S = np.abs(np.fft.rfft(fr, axis=1)) ** 2
    e = S.sum(1)
    S = S[e > e.max() * 1e-3]
    P = S.mean(0)
    f = np.fft.rfftfreq(n, 1 / sr)
    cent = float((P * f).sum() / (P.sum() + 1e-12))
    hf = float(P[f > 5000].sum() / (P.sum() + 1e-12))
    # pureté tonale : énergie dans les 12 raies les plus fortes (pics étroits) / totale, au-dessus de 1 kHz
    m = f > 1000
    Pm = P[m]
    top = np.sort(Pm)[-12:].sum() / (Pm.sum() + 1e-12)
    return cent, hf, float(top)


def queue(x, sr=SR):
    env = np.convolve(np.abs(x), np.ones(441) / 441, 'same')
    i = int(np.argmax(env))
    pk = env[i] + 1e-12
    below = np.nonzero(env[i:] < pk * 10 ** (-30 / 20))[0]
    return float((below[0] if len(below) else len(env) - i) / sr)


def mesure(path):
    x = decode(path)
    if not len(x):
        return None
    c, hf, ton = spectre(x)
    return {'dur': len(x) / SR, 'lufs_a': lufs_a(x), 'lufs_tel': lufs_tel(x), 'pic': float(20 * np.log10(np.abs(x).max() + 1e-12)), 'cent': c, 'hf': hf, 'ton': ton, 'queue': queue(x)}
