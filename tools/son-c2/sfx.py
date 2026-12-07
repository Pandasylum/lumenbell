"""Bruitages du Chapitre II : Earshot 7a7f7c5, seed 3. Sortie : /opt/es/out/sfx/<nom>.mp3 (mono 48 kHz, crête -1 dB)."""
import sys, numpy as np
sys.path.insert(0, '/opt/es/work')
from eslib import *
OUT = '/opt/es/out/sfx/'
M = lambda n: n  # notes MIDI

def bell_glide(base, r0, r1, d):
    return fade(glide(snd('note/wine_glass', base), r0, r1), .08, d * .5, cut=d)

def wail(k=1.0):
    """pleur de la Voix : deux verres chantés qui glissent vers le bas (sanglot), une plainte grave, un souffle"""
    a = bell_glide(74, 1.0, .67, 1.3); b = bell_glide(74, 1.008, .675, 1.3)
    c = fade(glide(snd('note/singing_bowl', 57), 1, .73, ), .2, .6, cut=1.4)
    d = bell_glide(77, 1.0, .67, .9)
    br = fade(bp(snd('wind/open'), 700, 1600), .3, .5, cut=1.2)
    x = mix((0, a, .5), (.02, b, .35), (0, c, .35), (.4, d, .4), (0, br, .25))
    return rate(x, k)

R = {}
def r(name):
    def deco(f): R[name] = f; return f
    return deco

# ---- héros et combat ----
@r('coup-vide')
def _(): return fade(trim_head(snd('whoosh_fast/tight')), 0, .05)
@r('leurre')
def _(): return mix((0, snd('shine/glint'), .8), (.05, rate(snd('tick/glass'), 1.3), .4))
@r('eclabousse')
def _(): return mix((0, snd('splash/small'), .8), (0, lp(rate(snd('punch/body'), .7), 500), .6))
@r('glas-court')
def _(): return fade(rate(snd('note/church_bell', M(55)), 1 / 1.3), 0, 1.0, cut=2.6)
@r('charge')
def _(): return fade(snd('riser/tension'), .02, .2, cut=1.0)
@r('foudre')
def _(): return mix((0, fade(snd('thunder/crack'), 0, .4, cut=1.2), 1), (0, fade(snd('zap/laser'), 0, .1), .4))
@r('garde-claque')
def _(): return fade(trim_head(snd('click/snap')), 0, .03)
@r('bouclier-brise')
def _(): return fade(mix((0, snd('break/glass'), 1), (0, lp(snd('impact/deep'), 400), .5)), 0, .3, cut=1.1)
@r('victoire')
def _(): return snd('win/fanfare')
# ---- effets de combat et d'ambiance (MUSIC.fx) ----
@r('descente')
def _(): return snd('downlifter/air_fall')
@r('armement')
def _(): return mix((0, snd('shine/blade'), .8), (.1, rate(snd('chain/rattle'), 1.4), .25))
@r('coeur')
def _(): return fade(snd('heartbeat/pulse'), 0, .2, cut=1.0)
@r('scintille')
def _(): return fade(snd('sparkle/magic'), 0, .4, cut=1.6)
@r('montee')
def _(): return fade(snd('riser/swell'), 0, .15, cut=1.5)
@r('glace')
def _(): return fade(snd('ice/crack'), 0, .2)
@r('verre-brise')
def _(): return snd('glass/break')
@r('accroche')
def _(): return fade(snd('braam/hit'), 0, .8, cut=3.0)
@r('lancer')
def _(): return fade(mix((0, snd('whoosh/fast'), 1), (0, snd('note/wine_glass', 81), .12)), 0, .15, cut=.6)
@r('contre-leger')
def _(): return mix((0, snd('hit/crit'), .9), (0, fade(snd('note/hand_bell', 86), 0, .3, cut=.8), .35))
@r('surcharge')
def _(): return fade(snd('riser/build'), .02, .1, cut=1.4)
@r('explosion')
def _(): return mix((0, fade(snd('explosion/big'), 0, .6, cut=2.2), 1), (.05, fade(snd('break/glass'), 0, .3), .35))
@r('pluie-verre')
def _(): return fade(snd('sparkle/burst'), 0, .5)
@r('voix-cri')
def _(): return wail(1.12)
@r('voix-pleur')
def _(): return wail(1.0)
@r('voix-pleurs-loin')
def _():
    w = wail(1.0); parts = [(d, rate(w, 1 - i * .06), .9 - i * .1) for i, d in enumerate((0, .85, 1.7, 2.5, 3.2))]
    x = mix(*parts, (0, fade(bp(snd('wind/open'), 600, 1300), .8, 1.5, cut=4.2), .25))
    return reverb(lp(x, 1300), 3, .45)
@r('voix-dernier')
def _():
    w = wail(1.0); m = bell_glide(69, 1, .6, 2.2)
    mu = fade(bp(snd('wind/open'), 420, 900), .5, 1.5, cut=3.0)
    return reverb(lp(mix((0, w, 1), (1.7, m, .5), (2.3, mu, .3)), 1200), 3, .45)
@r('lanterne-eau')
def _(): return lp(snd('splash/small'), 900)
@r('lanterne-coule')
def _():
    parts = [(0, lp(snd('water/plop'), 1200), .8)]; d, g = .28, .28
    for i in range(7): parts.append((d, lp(snd('heartbeat/pulse')[:int(.25 * sr)], 300), .6 * (1 - i * .1))); d += g; g *= 1.2
    parts.append((.2, snd('bubble/rise'), .3))
    return fade(mix(*parts), 0, .5)
@r('flamme-baisse')
def _(): return fade(lp(snd('fire/small'), 1400), .05, .7, cut=1.3)
@r('trappe')
def _(): return mix((0, fade(snd('door/creak'), 0, .4), .8), (.1, snd('chain/rattle'), .5), (.6, lp(snd('heavy_drop/floor'), 900), .5))
@r('cale')
def _():
    p = [(i * .5 + (i * .37) % .3, rate(snd('drip/drop'), 1 + (i % 3) * .1), .6) for i in range(5)]
    return reverb(mix(*p, (0, fade(snd('underwater/deep'), .5, 1, cut=3.0), .5)), 2.5, .4)
@r('ancre')
def _(): return fade(mix((0, rate(snd('chain/rattle'), .7), .6), (0, lp(snd('floor/creak'), 900), .6)), 0, .4, cut=1.9)
@r('lanterne-vibre')
def _(): return fade(snd('note/singing_bowl', 81), .4, 1.0, cut=2.4)
@r('cloche-felee')
def _():
    a = snd('note/church_bell', 58); return fade(mix((0, a, .7), (.01, rate(a, 1.043), .5)), 0, 1.2, cut=3.4)
@r('maree')
def _(): return fade(snd('waves/sand'), 1.2, 1.5, cut=6.0)
@r('echo')
def _():
    g = snd('note/wine_glass', 67)
    return mix(*[(d, lp(fade(g, 0, .4, cut=.9), 3600 - i * 1200), .75 - i * .25) for i, d in enumerate((0, .2, .42))])
@r('grondement')
def _(): return fade(snd('rumble/quake'), .05, .8, cut=2.0)
@r('planches')
def _(): return mix((0, snd('floor/creak'), .7), (.1, snd('twigs/snap'), .5))
@r('chute-bloc')
def _(): return snd('heavy_drop/floor')
@r('atterrit')
def _(): return snd('land/heavy')
@r('eclat')
def _(): return snd('explosion/small')
@r('murmure')
def _(): return fade(snd('drone/dark'), .8, 1.5, cut=4.0)
@r('creature')
def _(): return fade(snd('reverse_swell/ring'), 0, .3)
@r('masse-molle')
def _(): return mix((0, lp(rate(snd('punch/body'), .7), 900), 1), (0, lp(snd('splash/small'), 700), .4))
@r('allumage')
def _(): return mix((0, fade(snd('fire/whoosh'), 0, .5, cut=1.2), .8), (0, fade(snd('note/tubular_bell', 69), 0, 1, cut=2.4), .25))
@r('rayon')
def _(): return fade(snd('laser/beam'), .02, .4, cut=1.5)
@r('tonnerre')
def _(): return fade(snd('thunder/crack'), 0, 1.0, cut=2.8)
@r('cri')
def _(): return fade(lp(rate(snd('scream/person'), .7), 2500), 0, .4)
@r('chute-siffle')
def _(): return fade(snd('downlifter/synth_fall'), 0, .3, cut=1.5)
@r('dissolution')
def _(): return snd('teleport/out')
@r('cloche')
def _(): return fade(snd('note/church_bell', 62), 0, 1.0, cut=2.2)
@r('grosse-cloche')
def _():
    a = rate(snd('note/church_bell', 45), 1 / 1.3); return fade(mix((0, a, 1), (.18, rate(a, 1.018), .35)), 0, 1.4, cut=3.6)
@r('clochette')
def _(): return fade(snd('note/hand_bell', 79), 0, .6, cut=1.4)
@r('carillon')
def _(): return mix(*[(d, fade(snd('note/tubular_bell', m), 0, .6, cut=1.3), .7) for d, m in ((0, 76), (.09, 79), (.2, 83))])
@r('cascade-cloches')
def _(): return mix(*[(i * .065, fade(snd('note/hand_bell', m), 0, .7, cut=1.5), .55) for i, m in enumerate((84, 79, 81, 76, 77, 72, 74, 69, 64))])
@r('decharge')
def _(): return snd('zap/laser')
@r('recharge')
def _(): return fade(snd('power_up/rise'), 0, .3)
@r('etoiles')
def _(): return mix(*[(i * .28, fade(snd('note/celesta', m), 0, 1.2, cut=2.6), .6) for i, m in enumerate((84, 88, 91, 96, 100))])
@r('dome')
def _(): return fade(lp(snd('pad/glass'), 900), .15, .15, cut=4.0)

# ---- lot 2 (6 déc. soir) : cris de rage, attaques muettes, intro ----
@r('voix-rage')
def _():
    sc = lp(rate(snd('scream/person'), .82), 3200)
    w = wail(1.25); g = bell_glide(81, 1.0, .6, 1.6)
    body = fade(bp(snd('whoosh_big/gust'), 300, 2500), .05, .6, cut=1.6)
    hit = lp(snd('impact/deep'), 500)
    x = mix((0, sc, .9), (0, w, .5), (.05, g, .35), (0, body, .4), (0, hit, .6))
    return fade(reverb(x, 2.2, .35), 0, .5, cut=2.2)
@r('voix-inspire')
def _(): return fade(lp(snd('reverse_swell/breath'), 4000), .02, .05)
@r('ancien-rage')
def _():
    br = brass_low = lp(rate(snd('brass/low'), .8), 900)
    x = mix((0, br, .8), (0, rate(snd('chain/rattle'), .75), .5), (.1, lp(rate(snd('anvil/strike'), .7), 1500), .4), (0, fade(snd('rumble/quake'), 0, .5, cut=1.8), .6))
    return fade(x, 0, .5, cut=2.2)
@r('phare-rage')
def _(): return fade(reverb(lp(rate(snd('ship_horn/blast'), .85), 1400), 2.5, .3), .03, .7, cut=2.4)
@r('sansfond-rage')
def _():
    d = fade(glide(lp(snd('brass/low'), 700), .9, .6), .1, .6, cut=2.0)
    x = mix((0, d, .8), (0, fade(snd('drone/dark'), .2, .6, cut=2.0), .5), (0, fade(snd('underwater/deep'), .2, .6, cut=2.0), .4), (0, lp(snd('impact/deep'), 400), .5))
    return fade(reverb(x, 2.5, .35), 0, .6, cut=2.4)
@r('corne-brume')
def _(): return fade(reverb(lp(rate(snd('ship_horn/blast'), .7), 700), 3, .5), .3, 1.2, cut=3.0)
@r('bateaux')
def _(): return fade(mix((0, lp(snd('swing/creak'), 2500), .7), (.4, rate(snd('whoosh/rope'), .8), .25), (.9, lp(snd('floor/creak'), 1800), .4)), .05, .5, cut=2.2)
@r('pas-sable')
def _(): return fade(lp(snd('step/gravel'), 3000), 0, .1)


# ---- lot 3 : sorts de la P3 (planche, PR 259) ----
@r('lampe-eteinte')
def _(): return fade(mix((0, snd('power_down/fall'), .8), (0, lp(snd('switch/industrial'), 1500), .5)), 0, .3, cut=1.1)
@r('braises')
def _(): return fade(mix((0, lp(snd('water/sizzle'), 3000), .7), *[(.15 + i * .22, rate(snd('drip/plink'), 1.2 + i * .1), .25) for i in range(4)]), .05, .4, cut=1.4)
@r('anneau-tinte')
def _(): return fade(mix((0, snd('note/hand_bell', 88), .7), (0, snd('tick/metal'), .5)), 0, .4, cut=1.1)
@r('gerbe')
def _(): return fade(snd('splash/big'), 0, .3, cut=1.1)
@r('renvoi-dore')
def _(): return fade(mix((0, snd('reverse_swell/ring'), .7), (.55, fade(snd('note/tubular_bell', 81), 0, .5, cut=1.0), .5), (.55, snd('shine/glint'), .4)), 0, .4, cut=1.6)
@r('cloche-allume')
def _(): return fade(snd('shine/air'), 0, .2, cut=.7)
@r('trainee-eau')
def _(): return fade(hp(snd('water/pour'), 300), .05, .3, cut=.9)

NEED = None
if __name__ == '__main__':
    only = sys.argv[1:]
    for n, f in R.items():
        if only and n not in only: continue
        x = f(); x = trim_head(x, .01) if n not in ('maree', 'murmure', 'cale', 'dome', 'lanterne-vibre', 'voix-pleurs-loin') else x
        write_mp3(norm(x, .9), OUT + n + '.mp3', 64 if len(x) > 2 * sr else 72)
        print(n, round(len(x) / sr, 2))

