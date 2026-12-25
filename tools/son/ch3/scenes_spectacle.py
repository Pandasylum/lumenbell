"""Musiques des trois scènes du C3 allongées le 25 déc. 2026 (docs/decisions/2026-12-25-c3-spectacle.md) : mêmes prises, remontées pour que
leurs accents tombent sur les nouvelles images. Part toujours des fichiers du commit SRC, donc relançable. python3 tools/son/ch3/scenes_spectacle.py
Chaque morceau : (départ dans la scène, début et fin dans la prise, gain, fondu d'entrée, fondu de sortie), en secondes."""
import os, subprocess, numpy as np
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../..')
SRC, SR = '7a3e71cb', 48000
SCENES = {
    # l'explosion à 2,1 ; la nappe des égarés couchés dure 2,85 s de plus ; premier glas à 10,35
    's-p1out': (14.1, [(0, 0, 6.3, 1, 0, .8), (5.5, 2.65, 11.23, 1, .8, .1)]),
    # comme avant jusqu'aux genoux ; la charge sous les dalles gronde, puis le choc à 13,05
    's-p2out': (14.9, [(0, 0, 13.22, 1, 0, .1), (12.02, .2, 1.22, .8, .1, .05), (13.03, 4.5, 6.02, .85, .01, .7)]),
    # les battements durent 2,2 s de plus ; la souche éclate à 5,6, le cerf retombe à 8,62
    's-p3trans': (13.6, [(.4, 0, 2.6, 1, 0, .3), (2.7, .5, 3.32, 1, .3, .1), (5.58, 3.38, 5.6, 1, .02, .9), (6.92, 6.0, 12.62, 1, .6, .1)]),
}
def lit(n):
    m = subprocess.run(['git', '-C', R, 'show', f'{SRC}:shared/sounds/musique-c3-{n}.mp3'], capture_output=True, check=True).stdout
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', '-', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], input=m, capture_output=True, check=True).stdout, '<f4')
def monte(x, duree, L):
    o = np.zeros(int(duree * SR), 'f4')
    for t, a, b, g, fe, fs in L:
        m = x[int(a * SR):int(b * SR)].copy() * g
        ne, ns = int(fe * SR), int(fs * SR)
        if ne: m[:ne] *= np.sin(np.linspace(0, np.pi / 2, ne))
        if ns: m[-ns:] *= np.cos(np.linspace(0, np.pi / 2, ns))
        i = int(t * SR); n = min(len(m), len(o) - i); o[i:i + n] += m[:n]
    n = int(.4 * SR); o[-n:] *= np.linspace(1, 0, n)
    p = np.abs(o).max()
    return o * min(1, .89 / p)
for n, (d, L) in SCENES.items():
    o = monte(lit(n), d, L)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', '64k', os.path.join(R, 'shared/sounds', f'musique-c3-{n}.mp3')], input=o.tobytes(), check=True)
    print(n, d, 's')
