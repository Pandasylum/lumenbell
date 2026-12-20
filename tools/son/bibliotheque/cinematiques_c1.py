"""Intro et outro du C1 refaites avec la bibliothèque libre. Pas de partition retrouvée : notes RELEVÉES À L'ANALYSE du mp3 (approchées).
Relevé : pics spectraux suivis dans le temps (mélodie), pitch le plus grave stable (basse), notes dominantes par fenêtre de 2 s (accords), flux des graves (coups).
Usage : VCSL=/chemin/VCSL python3 cinematiques_c1.py [dossier_sortie] [intro,outro]"""
import numpy as np, soundfile as sf, subprocess, sys, os, bib
from bib import note, hit, SR
from scipy.signal import find_peaks, butter, sosfilt
from musique_c1 import Song, lowpass, LEADV
HERE = os.path.dirname(os.path.abspath(__file__)); SND = os.path.join(HERE, '../../../shared/sounds')
def charge(name):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{SND}/{name}.mp3', '-ar', str(SR), '-ac', '1', '/tmp/_cin.wav'], check=True)
    return sf.read('/tmp/_cin.wav')[0]
def releve(x):
    win, hop = .3, .025; n = 1 << 16; f = np.fft.rfftfreq(n, 1 / SR); frames = []
    for t in np.arange(0, len(x) / SR - win, hop):
        seg = x[int(t * SR):int((t + win) * SR)]; S = np.abs(np.fft.rfft(seg * np.hanning(len(seg)), n))
        sel = (f > 40) & (f < 2200); p, _ = find_peaks(S[sel], height=S[sel].max() * .08, distance=40)
        frames.append((t, [(int(round(69 + 12 * np.log2(q / 440))), a) for q, a in zip(f[sel][p], S[sel][p])]))
    M = np.zeros((128, len(frames)))
    for j, (t, l) in enumerate(frames):
        for m, a in l: M[m, j] = max(M[m, j], a)
    M /= np.percentile(M[M > 0], 97)
    H = M.copy()
    for m in range(127, 40, -1):
        for d in (12, 19, 24):
            if m - d >= 28: H[m] = np.where(M[m - d] * .9 > M[m], 0, H[m])
    mel = []
    for m in range(55, 89):
        on = H[m] > .35; j = 0
        while j < len(on):
            if on[j]:
                k = j
                while k < len(on) and (on[k] or (k + 1 < len(on) and on[k + 1])): k += 1
                if (k - j) * hop >= .25: mel.append((j * hop, m, min((k - j) * hop, 3.6)))
                j = k
            else: j += 1
    mel.sort()
    # basse : note la plus grave dominante par fenêtre de .5 s, fusionnée
    bass = []; cur = None
    for w in range(int(len(frames) * hop / .5)):
        a, b = int(w * .5 / hop), int((w + 1) * .5 / hop); sc = M[30:52, a:b].sum(1)
        m = 30 + int(np.argmax(sc)) if sc.max() > .5 else None
        if m is not None and cur and cur[1] == m: cur[2] += .5
        else:
            if cur: bass.append(tuple(cur))
            cur = [w * .5, m, .5] if m is not None else None
    if cur: bass.append(tuple(cur))
    bass = [b for b in bass if b[2] >= .9]
    # accords : trois classes de hauteur dominantes par fenêtre de 2 s
    chords = []
    for w in range(int(len(frames) * hop / 2)):
        a, b = int(w * 2 / hop), int((w + 1) * 2 / hop); pc = np.zeros(12)
        for m in range(48, 76): pc[m % 12] += M[m, a:b].sum()
        top = [int(i) for i in np.argsort(-pc)[:3] if pc[i] > .15 * pc.max()]
        if top: chords.append((w * 2., sorted(48 + ((i - 48) % 12) for i in top)))
    # coups graves : flux de l'énergie 40-200 Hz
    sos = butter(2, [40, 200], 'band', fs=SR, output='sos'); lo = np.abs(sosfilt(sos, x)); k = int(.02 * SR)
    env = np.convolve(lo, np.ones(k) / k, 'same')[::k]; fl = np.maximum(0, np.diff(env, prepend=0))
    pk, _ = find_peaks(fl, height=np.percentile(fl, 99) * .35, distance=int(.4 / .02))
    drums = [(float(p * .02), float(min(1, fl[p] / (fl.max() + 1e-9) * 1.6))) for p in pk]
    return mel, bass, chords, drums
def rend(name):
    x = charge(name); D = len(x) / SR; mel, bass, chords, drums = releve(x)
    S = Song(60, tail=2); S.O = np.zeros(int((D + 3) * SR))
    for t, m, d in mel:
        for ln in LEADV:
            y = note(ln[0], m)
            if ln[0] == 'saxophone': y = lowpass(y, 2200)
            S.put(t, y, .30 * ln[1], dur=max(d, .4), rel=.5, fi=ln[2] if len(ln) > 2 else .004)
    for t, m, d in bass: S.put(t, note('orgue-pedale', m), .28, dur=d, rel=.6, fi=.15)
    for t, ch in chords:
        for nn in ch: S.put(t, note('orgue', nn), .07, dur=2.3, rel=1.2, fi=.7)
    for t, g in drums: S.put(t, hit('timbale', 0), .30 * g)
    y = S.O[:int(D * SR)]; y = np.tanh(1.1 * y / np.abs(y).max())
    y *= np.sqrt((x ** 2).mean()) * .9 / np.sqrt((y ** 2).mean()); y *= min(1, .89 / np.abs(y).max())
    f = int(1.5 * SR); y[-f:] *= np.linspace(1, 0, f)
    return y, len(mel), len(bass), len(chords), len(drums), x
if __name__ == '__main__':
    OUT = sys.argv[1] if len(sys.argv) > 1 else 'out'; os.makedirs(OUT, exist_ok=True)
    for k in (sys.argv[2].split(',') if len(sys.argv) > 2 else ['intro', 'outro']):
        y, a, b, c, d, x = rend(f'musique-c1-{k}'); f = f'{OUT}/musique-c1-{k}-bib'
        sf.write(f + '.wav', y, SR, subtype='PCM_16'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f + '.wav', '-ac', '1', '-b:a', '128k', f + '.mp3'], check=True)
        print(k, round(len(y) / SR, 2), 's', 'mélodie', a, 'basse', b, 'accords', c, 'coups', d)
