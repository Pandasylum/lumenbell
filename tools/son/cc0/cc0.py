#!/usr/bin/env python3
"""Remplace les sons Earshot par de vrais enregistrements CC0 (Freesound), recette des PR 386 et 392.

python3 tools/son/cc0/cc0.py cand [nom ...]  : candidats à relire ; puis choix.py (nom -> id Freesound, ou (id, début en s[, durée en s]))
python3 tools/son/cc0/cc0.py [make] [nom ...] : fabrique (sans nom : toute la liste de liste.py, plus le hub)
- recherche Freesound filtrée CC0, aperçu hq (cdn.freesound.org) ; écarte réverb, musique, boucles pour les coups courts ;
- coupe dès l'attaque, à la durée de l'ancien fichier, fondu de sortie ; boucles : fondu enchaîné fin -> début ;
- volume : RMS de l'ancien − 5 dB (coups), égal à l'ancien (boucles), crêtes rabotées par un limiteur (−3 dBFS, 9 dB au plus ; au-delà le son reste plus bas) ; mono 44,1 kHz, 64 kb/s ;
- écrit le son brut dans /tmp/cc0dl/brut-<nom>.mp3, puis tools/son/fonte/fonte.py le fond dans l'ambiance (saturation, filtres, volume sous la musique)
  et l'écrit à la même place (mêmes noms : aucun code ni chapter.json à changer) ; licence dans credits.json.
"""
import html, json, math, os, re, subprocess, sys, time, urllib.parse, urllib.request
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from liste import L, HUB, REF  # noqa: E402
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'fonte'))
import fonte  # noqa: E402

DL = '/tmp/cc0dl'
OLD_REV = '6658bad^'  # les sons Earshot d'avant la PR 407 : durée et volume de référence
CRED = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'credits.json')
SR = 44100
BAD = re.compile(r'reverb|music|melod|song|remix|beat|vocal ?chop|synth|8.?bit|chiptune|game ?over|jingle|loop|ambien|pack|compilation|sequence|cartoon|comic|funny|toy|video ?game|arcade|retro|ui ', re.I)
BAD_LOOP = re.compile(r'reverb|music|melod|song|remix|beat|synth|voice|talk|speech|traffic|car|city', re.I)
UA = {'User-Agent': 'Mozilla/5.0 (sound-tools)'}


def get(url):
    for i in range(4):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40).read()
        except Exception:
            time.sleep(15 * (i + 1))
    raise RuntimeError('échec ' + url)


def search(q):
    cache = os.path.join(DL, 'q-' + re.sub(r'\W+', '_', q) + '.json')
    if os.path.exists(cache):
        return json.load(open(cache))
    time.sleep(3)
    u = 'https://freesound.org/search/?' + urllib.parse.urlencode({'q': q, 'f': 'license:"Creative Commons 0"'})
    h = get(u).decode('utf-8', 'replace')
    out = []
    for m in re.finditer(r'<div\s+class="bw-player"(.*?)>', h, re.S):
        a = dict(re.findall(r'data-([a-z0-9-]+)="([^"]*)"', m.group(1)))
        if 'mp3' not in a:
            continue
        out.append({'id': int(a['sound-id']), 'user': a.get('username', ''), 'title': html.unescape(a.get('title', '')),
                    'mp3': a['mp3'].replace('-lq.mp3', '-hq.mp3'), 'dur': float(a.get('duration', 0)),
                    'dl': int(a.get('num-downloads', 0) or 0)})
    json.dump(out, open(cache, 'w'))
    return out


def decode(path):
    r = subprocess.run(['ffmpeg', '-v', '0', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True)
    return np.frombuffer(r.stdout, np.float32).copy()


def act_rms(x):
    """RMS des trames actives (au-dessus de −40 dB sous le pic) : comparable entre un son court et un son plus long."""
    n = 1024
    if len(x) < n:
        return float(np.sqrt(np.mean(x ** 2)) + 1e-9)
    f = x[:len(x) // n * n].reshape(-1, n)
    r = np.sqrt((f ** 2).mean(1))
    a = r[r > r.max() * 0.01]
    return float(np.sqrt((a ** 2).mean()) + 1e-9)


def onset(x):
    pk = np.abs(x).max() + 1e-9
    i = int(np.argmax(np.abs(x) > pk * 0.05))
    return max(0, i - int(0.008 * SR))


def shape_one(x, dur):
    x = x[onset(x):]
    n = min(len(x), int(dur * SR))
    x = x[:n].copy()
    e = np.abs(x) > np.abs(x).max() * 0.003  # silence de fin (−50 dB) : coupée
    n = min(n, int(len(e) - np.argmax(e[::-1])) + int(0.02 * SR))
    x = x[:n]
    fi = min(int(0.004 * SR), n // 4)
    x[:fi] *= np.linspace(0, 1, fi)
    fo = max(int(n * 0.25), min(n // 2, int(0.03 * SR)))
    x[n - fo:] *= np.linspace(1, 0, fo) ** 2
    return x


def shape_fond(x, dur):
    """Plan d'ambiance joué une fois : fondu d'entrée 0,4 s, de sortie 1,5 s."""
    x = x[:int(dur * SR)].copy()
    a, b = int(0.4 * SR), int(1.5 * SR)
    x[:a] *= np.linspace(0, 1, a)
    x[-b:] *= np.linspace(1, 0, b)
    return x


def shape_loop(x, dur, debut=False):
    n = int(dur * SR)
    xf = int(min(1.0, dur * 0.15) * SR)
    need = n + xf
    if len(x) < need:  # trop court : on le répète avant de boucler
        x = np.tile(x, int(math.ceil(need / len(x))) + 1)
    s = 0 if debut else (len(x) - need) // 2  # début choisi dans choix.py : pris tel quel
    seg = x[s:s + need].copy()
    t = np.linspace(0, 1, xf)
    out = seg[:n].copy()
    out[:xf] = seg[:xf] * np.sqrt(t) + seg[n:n + xf] * np.sqrt(1 - t)  # la fin glisse dans le début : boucle sans couture
    return out


def write(x, path):
    x = x.astype(np.float32)
    r = subprocess.run(['ffmpeg', '-v', '0', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-',
                        '-af', 'highpass=f=35,alimiter=level_in=1:level_out=1:limit=0.7:attack=2:release=60:level=0', '-c:a', 'libmp3lame', '-b:a', '64k', path],
                       input=x.tobytes())
    assert r.returncode == 0, path


def cands(q, kind, dur):
    """Candidats CC0 d'une recherche, filtrés (titres à écarter, durées) : à relire, puis choisir l'id dans choix.py."""
    out = []
    for qq in q.split('|'):
        for i, s in enumerate(search(qq)[:15]):
            if kind == 'one' and (BAD.search(s['title']) or s['dur'] < min(0.12, dur * 0.4) or s['dur'] > 40):
                continue
            if kind == 'loop' and (BAD_LOOP.search(s['title']) or s['dur'] < 4 or s['dur'] > 300):
                continue
            out.append(s)
        time.sleep(1)
    return out


def sound_info(sid):
    """Page du son : aperçu, auteur, titre ; refuse tout son qui n'est pas CC0."""
    time.sleep(2)
    h = get('https://freesound.org/s/%d/' % sid).decode('utf-8', 'replace')
    m = re.search(r'<div\s+class="bw-player"(.*?)>', h, re.S)
    a = dict(re.findall(r'data-([a-z0-9-]+)="([^"]*)"', m.group(1)))
    assert 'Creative Commons 0' in h or 'publicdomain/zero' in h, 'pas CC0 : %d' % sid
    u = re.search(r'/people/([^/"]+)/sounds/%d' % sid, h)
    return {'id': sid, 'user': a.get('username') or (u and urllib.parse.unquote(u.group(1))) or '', 'title': html.unescape(a.get('title', '')), 'mp3': a['mp3'], 'dur': float(a.get('duration', 0))}


def jobs_all():
    j = [(n, q, k, os.path.join(ROOT, 'shared', 'sounds', n + '.mp3')) for n, (q, k) in L.items()]
    j += [('hub:' + n, q, k, os.path.join(ROOT, 'site', 'src', 'sounds', n + '.mp3')) for n, (q, k) in HUB.items()]
    return j


def old_of(name, path):
    if name in REF:  # son nouveau : l'ancien d'un son voisin sert de mesure de volume (la durée vient de choix.py)
        name, path = REF[name], os.path.join(ROOT, 'shared', 'sounds', REF[name] + '.mp3')
    old_path = os.path.join(DL, 'old-' + name.replace(':', '-') + '.mp3')
    if not os.path.exists(old_path):  # l'ancien (Earshot, avant la PR 407) sert de mesure : durée et volume
        subprocess.run(['git', '-C', ROOT, 'show', OLD_REV + ':' + os.path.relpath(path, ROOT)], stdout=open(old_path, 'wb'), check=True)
    return decode(old_path)


def couches(name, L, old, avant):
    """Un son fait de plusieurs prises : [(id, début s, durée s, gain dB sur la crête, retard s)]. Écrit le brut, rend (chemin, crédit)."""
    tous, parts, infos = [avant] + avant.get('couches', []), [], []
    for sid, off, dur, gain, retard in L:
        info = next((c for c in tous if c.get('id') == sid and c.get('user')), None) or sound_info(sid)
        infos.append({'id': sid, 'user': info['user'], 'title': info['title'], 'mp3': info['mp3'], 'url': 'https://freesound.org/s/%d/' % sid})
        src = os.path.join(DL, '%d.mp3' % sid)
        if not os.path.exists(src):
            open(src, 'wb').write(get(info['mp3'].replace('-lq.mp3', '-hq.mp3')))
        x = shape_one(decode(src)[int(off * SR):], dur)
        parts.append((int(retard * SR), x * (10 ** (gain / 20) / (np.abs(x).max() + 1e-9))))
    out = np.zeros(max(i + len(x) for i, x in parts), np.float32)
    for i, x in parts:
        out[i:i + len(x)] += x
    out *= min(act_rms(old) * 10 ** (-5 / 20) / act_rms(out), 2.0 / (np.abs(out).max() + 1e-9))
    bp = os.path.join(DL, 'brut-' + name + '.mp3')
    write(out, bp)
    return bp, dict(infos[0], couches=infos[1:])


def main(args):
    os.makedirs(DL, exist_ok=True)
    mode, only = (args[0], set(args[1:])) if args and args[0] in ('cand', 'make') else ('make', set(args))
    jobs = [j for j in jobs_all() if not only or j[0] in only]
    if mode == 'cand':
        out = {}
        for name, q, kind, path in jobs:
            dur = len(old_of(name, path)) / SR
            out[name] = c = cands(q, kind, dur)
            print('## %s (%.2fs, %s)' % (name, dur, q))
            for s in c[:8]:
                print('   %7d %6.2fs %6d  %s' % (s['id'], s['dur'], s['dl'], s['title'][:60]))
        return
    from choix import C
    cred = json.load(open(CRED)) if os.path.exists(CRED) else {}
    for name, q, kind, path in jobs:
        if name not in C:
            print('SANS CHOIX', name)
            continue
        old = old_of(name, path)
        dur = len(old) / SR
        if isinstance(C[name], list):  # plusieurs prises superposées (choix.py)
            bp, cred[name] = couches(name, C[name], old, cred.get(name, {}))
            fonte.fond(name, path, bp)
            print('%-20s %d couches' % (name, len(C[name])))
            json.dump(cred, open(CRED, 'w'), ensure_ascii=False, indent=1, sort_keys=True)
            continue
        sid, off, *dd = (C[name], 0.0) if isinstance(C[name], int) else C[name]
        if dd:  # (id, début, durée) : durée choisie pour l'image, au lieu de celle de l'ancien fichier
            dur = dd[0]
        info = cred.get(name) if cred.get(name, {}).get('id') == sid and cred[name].get('user') else None
        info = info or sound_info(sid)
        src = os.path.join(DL, '%d.mp3' % sid)
        if not os.path.exists(src):
            try:
                open(src, 'wb').write(get(info['mp3'].replace('-lq.mp3', '-hq.mp3')))
            except RuntimeError:
                open(src, 'wb').write(get(info['mp3']))
        x = decode(src)[int(off * SR):]
        x = shape_one(x, dur) if kind == 'one' else shape_fond(x, dur) if kind == 'fond' else shape_loop(x, dur, bool(dd))
        target = act_rms(old) * (1.0 if kind != 'one' else 10 ** (-5 / 20))
        cap = 2.0 / (np.abs(x).max() + 1e-9)  # le limiteur rabote au plus 9 dB de crête ; au-delà le son reste plus bas
        x = x * min(target / act_rms(x), cap)
        bp = os.path.join(DL, 'brut-' + name.replace(':', '-') + '.mp3')
        for _ in range(2):  # 2e passe : le passe-haut et le limiteur changent le volume, on recale sur le fichier écrit
            write(x, bp)
            k = target / act_rms(decode(bp))
            if abs(20 * math.log10(k)) < 1 or np.abs(x).max() * k > 2.0:
                break
            x = x * k
        fonte.fond(name, path, bp)
        cred[name] = {'id': sid, 'user': info['user'], 'title': info['title'], 'mp3': info['mp3'], 'url': 'https://freesound.org/s/%d/' % sid}
        print('%-20s %6d %-16s %s' % (name, sid, info['user'][:16], info['title'][:50]))
        json.dump(cred, open(CRED, 'w'), ensure_ascii=False, indent=1, sort_keys=True)


if __name__ == '__main__':
    main(sys.argv[1:])
