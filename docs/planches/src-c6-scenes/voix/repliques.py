"""Les treize phrases de Vharos dans les cinématiques du C6 (texte validé, dit en français seulement).
Prises : ElevenLabs, eleven_v4, voix créées pour le jeu et choisies par Kevin (Doyen 6, Umbryn 3).
  python3 repliques.py            -> v-<plan>-<rang>.mp3 à côté de ce fichier, lus par build.py
Pour une vraie voix : remplacer brut/doyen-1.mp3 et les bornes en secondes."""
import subprocess, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
sys.dont_write_bytecode = True
import soundfile as sf
import chaine as C
ICI = Path(__file__).parent
# plan, rang : prise du Doyen (début, fin), prise de l'Umbryn (fichier, début, fin), dosage début -> fin, écho, force de l'écho (dB), l'Umbryn mène
L = {
    (6, 0): ((.05, 2.95), None, 0, 0, None, 0, 0),
    (6, 1): ((4.4, 6.5), None, 0, 0, None, 0, 0),
    (7, 0): ((7.7, 9.65), (2, .1, 2.1), .12, .3, 'leger', -5, 0),        # un souffle derrière lui
    (8, 0): ((11.05, 11.95), None, 0, 0, None, 0, 0),                    # il résiste, seul
    (8, 1): ((13.2, 14.85), (2, 3.25, 4.95), .25, .6, 'leger', -2, 0),   # il cède en parlant
    (8, 2): ((16.2, 17.5), (2, 6.2, 7.55), .5, .6, 'leger', -1, 0),
    (10, 0): ((18.78, 20.1), (2, 8.75, 10.12), .6, .65, 'leger', 0, 0),  # deux voix à égalité
    (10, 1): ((20.65, 21.98), (2, 10.55, 12.02), .65, .7, 'leger', 1, 0),
    (13, 0): ((23.25, 24.92), (2, 13.2, 15.45), .72, .85, 'profond', -3, 1),  # il cède tout : l'Umbryn le couvre
    (13, 1): ((26.05, 27.32), (1, 16.88, 18.2), .85, .9, 'profond', -2, 1),
    (13, 2): ((28.3, 29.05), (2, 20.0, 20.75), .9, .95, 'profond', -1, 1),
    (13, 3): ((30.0, 31.35), (1, 23.7, 24.96), .95, 1, 'profond', 0, 1),
    (15, 0): ((32.55, 36.38), None, 0, 0, None, 0, 0),                   # le vieil homme seul, plus d'écho
}
def une(k):
    (a, b), um, u0, u1, ec, force, mene = L[k]
    coupe = lambda f, a, b: C.lire(str(ICI / 'brut' / f))[int(a * C.S):int(b * C.S)]
    d = coupe('doyen-1.mp3', a, b)
    y = C.melange(d, coupe(f'umbryn-{um[0]}.mp3', *um[1:]) if um else None, u0, u1, mene=bool(mene))
    parle = len(y) / C.S
    if ec: y = C.echo(y, ec, force)
    y = C.borner(C.niveau(y, -17)); n = f'v-{k[0]}-{k[1]}'
    w = f'/tmp/{n}.wav'; sf.write(w, y, C.S)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', w, '-ac', '1', '-b:a', '96k', str(ICI / f'{n}.mp3')], check=True); Path(w).unlink()
    return f'{n} parole {parle:.2f} s (dont {.8 if um else 0:.1f} de marge), son {len(y) / C.S:.2f} s'
if __name__ == '__main__':
    with ProcessPoolExecutor(4) as p: print(*p.map(une, L), sep='\n')
