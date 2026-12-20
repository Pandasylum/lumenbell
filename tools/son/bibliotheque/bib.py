"""Bibliothèque d'instruments libres (VCSL, CC0) : choisit l'échantillon le plus proche d'une note, le recale par rééchantillonnage."""
import os, re, glob, numpy as np, soundfile as sf, soxr
SR = 44100
ROOT = os.environ.get('VCSL', '/tmp/w/vcsl/VCSL')
NN = {'C': 0, 'C#': 1, 'D': 2, 'D#': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'G#': 8, 'A': 9, 'A#': 10, 'B': 11}
# nom : (dossier, motif de fichier). La hauteur est lue dans le nom du fichier.
# 3e valeur : décalage (demi-tons) entre la note écrite dans le nom du fichier et la hauteur réelle (vérifié au spectre)
INST = {
    'harpe':       ('Chordophones/Composite Chordophones/Concert Harp', r'_mf\d', 0),
    'piano':       ('Chordophones/Zithers/Grand Piano, Steinway B/Sus', r'_Close_.*_vl4_', 0),
    'vibraphone':  ('Idiophones/Struck Idiophones/Vibraphone/Soft Mallets', r'_v1_', 12),
    'verre':       ('Idiophones/Friction Idiophones/Wine Glasses/Sustains/Fast', r'', 12),
    'orgue':       ('Aerophones/Edge-blown Aerophones/Pipe Organ/Quiet', r'', 12),
    'orgue-pedale':('Aerophones/Edge-blown Aerophones/Pipe Organ/Quiet Pedal', r'', 12),
    'tambour':     ('Membranophones/Struck Membranophones/Frame Drum', r'HDrumL_Hit_v3', 0),
    'timbale':     ('Membranophones/Struck Membranophones/Timpani 1/Hit', r'Timpani1_Hit_v3', 0),
    'marimba':     ('Idiophones/Struck Idiophones/Marimba', r'Marimba_hit_.*_loud_', 12),
    'saxophone':   ('Aerophones/Reed Aerophones/Tenor Saxophone/Vibrato', r'Vib_Main', 12),
    'harpe-folk':  ('Chordophones/Composite Chordophones/Folk Harp', r'EWHarp_Normal_.*_v3_', 12),
    'caisse-claire': ('Membranophones/Struck Membranophones/Snare Drum, Modern 1', r'HitNS_v4_rr1', 0),
    'tom':         ('Membranophones/Struck Membranophones/Tom 1/Mallet', r'HitM_v3_rr1', 0),
    'cymbale':     ('Idiophones/Struck Idiophones/Suspended Cymbal 1', r'hit_mp1', 0),
    'cloche':      ('Idiophones/Struck Idiophones/Tubular Bells 1', r'_ff_', 0),
}
_idx, _mem = {}, {}
def _index(name):
    if name not in _idx:
        d, pat, off = INST[name]; out = []
        for f in sorted(glob.glob(f'{ROOT}/{d}/*.wav')):
            b = os.path.basename(f)
            if pat and not re.search(pat, b): continue
            m = re.search(r'_([A-G]#?)(-?\d)(?:_|\.)', b)
            if m: out.append((12 * (int(m[2]) + 1) + NN[m[1]] + off, f))
        _idx[name] = out
    return _idx[name]
def raw(name, path):
    k = (name, path)
    if k not in _mem:
        x, r = sf.read(path, always_2d=True); x = x.mean(1)
        _mem[k] = soxr.resample(x, r, SR) if r != SR else x
    return _mem[k]
def note(name, m):
    """échantillon de l'instrument, recalé sur la note MIDI m (mono, SR)"""
    c = min(_index(name), key=lambda p: abs(p[0] - m)); x = raw(name, c[1]); q = 2 ** ((m - c[0]) / 12)
    return soxr.resample(x, SR * q, SR) if abs(q - 1) > 1e-6 else x
def hit(name, pick=0):
    """percussion non accordée : le n-ième fichier"""
    f = _index_files(name)[pick]; return raw(name, f)
def _index_files(name):
    d, pat, off = INST[name]; return [f for f in sorted(glob.glob(f'{ROOT}/{d}/*.wav')) if re.search(pat, os.path.basename(f))]
