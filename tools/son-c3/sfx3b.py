"""Bruitages du Chapitre III, lot 2 (8 déc.) : entrées de phase (égarés qui fusionnent, invocation du chef), cloche qui résonne, sorts et chutes P2 / P3.
Earshot 7a7f7c5, seed 3 ; eslib.py vient de tools/son-c2 (chemins /opt/es/...). Sortie : /opt/es/out/sfx3b/<groupe>/<nom>.mp3 (mono 48 kHz, crête -1 dB, 64 kbit/s),
à copier dans shared/sounds/ (+ ligne dans la liste sounds de chapters/ch3-hollow-roots/chapter.json) (phase1 / phase2 / phase3 : ne se décodent qu'avec leur phase). Usage : python3 sfx3b.py [nom ...]"""
import sys, numpy as np
sys.path.insert(0, '/opt/es/work')
from eslib import *
OUT = '/opt/es/out/sfx3b/'
R = {}
def r(group, name, trim=True):
    def deco(f): R[name] = (group, f, trim); return f
    return deco

# ---- phase 1 : la cloche du contre résonne longtemps, en fond ----
@r('phase1', 'cloche-resonance', False)
def _():
    b = lp(snd('note/church_bell', 50), 3000)
    return fade(reverb(mix((0, b, .8), (.02, rate(lp(snd('note/tubular_bell', 43), 2200), 1.0), .35), (0, lp(snd('note/singing_bowl', 38), 900), .3)), 3.5, .5), 0, 1.8, cut=4.6)

# ---- phase 2 : le chef sort de la forêt, les égarés fusionnent ----
@r('phase2', 'baton-plante')
def _(): return fade(mix((0, lp(rate(snd('hit/wood'), .6), 1500), .8), (0, lp(snd('boom/deep'), 400), .8), (.04, lp(snd('land/dirt'), 900), .4)), 0, .3, cut=.9)
@r('phase2', 'egares-gemissent')
def _():
    g, m, s = snd('bear/growl'), snd('cow/moo'), snd('sigh/person')
    return fade(mix((0, lp(rate(m, .62), 800), .8), (.5, lp(rate(g, .72), 1000), .8), (.9, lp(rate(s, .62), 1000), .6), (1.5, lp(rate(m, .5), 700), .6), (1.9, lp(rate(g, .62), 900), .6)), .1, 1.0, cut=4.2)
@r('phase2', 'fusion-egares')
def _():
    tear, tw, cr, g, m = snd('cloth/tear'), snd('twigs/snap'), snd('door/creak'), snd('bear/growl'), snd('cow/moo')
    return fade(mix((0, lp(snd('rumble/quake'), 260), .6),
                    (.1, lp(rate(tear, .55), 1500), .6), (.5, rate(tw, .75), .5), (.9, lp(rate(cr, .6), 1400), .45), (1.3, lp(rate(tear, .45), 1300), .55),
                    (1.7, rate(tw, .65), .55), (2.1, lp(rate(snd('break/crate'), .8), 1800), .4),
                    (.3, lp(rate(m, .55), 800), .7), (1.2, lp(rate(g, .7), 1000), .8), (2.2, lp(rate(m, .48), 700), .6), (2.8, lp(rate(g, .6), 900), .8),
                    (3.4, lp(snd('boom/deep'), 300), .8)), .1, 1.3, cut=5.4)
@r('phase2', 'egares-rales')
def _(): return fade(mix((0, lp(rate(snd('sigh/person'), .6), 900), .7), (.4, lp(rate(snd('cow/moo'), .55), 700), .5), (.9, lp(rate(snd('bear/growl'), .8), 1000), .5)), .05, .6, cut=2.2)
@r('phase2', 'masse-dechire')
def _(): return fade(mix((0, lp(rate(snd('cloth/tear'), .4), 1500), .8), (0, snd('break/crate'), .6), (.1, lp(snd('door/creak'), 1300), .35), (.3, lp(snd('boom/wide'), 500), .6), (.5, lp(rate(snd('bear/growl'), .6), 900), .5)), 0, .9, cut=2.8)
@r('phase2', 'chef-genoux')
def _(): return fade(mix((0, lp(snd('land/heavy'), 600), .9), (.05, lp(rate(snd('sigh/person'), .7), 1000), .5)), 0, .9, cut=2.0)
@r('phase2', 'sourd-profond')
def _(): return fade(reverb(mix((0, lp(snd('boom/wide'), 220), .9), (.1, lp(snd('note/church_bell', 38), 700), .4)), 2.5, .45), 0, 1.6, cut=3.6)

# ---- phase 3 : l'invocation, la souche jaillit, le cerf ----
@r('phase3', 'chef-invoque', False)
def _():
    return fade(mix((0, lp(snd('drone/dark'), 500), .55), (.1, lp(rate(snd('wolf/howl'), .5), 600), .5), (.9, lp(rate(snd('cow/moo'), .6), 700), .35), (1.2, lp(snd('pad/strings', 38), 1200), .3)), .3, 1.2, cut=4.0)
@r('phase3', 'cloche-fendue', False)
def _():
    b = lp(snd('note/church_bell', 53), 3500); d = rate(b, 1.035)
    return fade(reverb(mix((0, b, .8), (0, d, .55), (.0, hp(lp(snd('chain/rattle'), 3500), 700), .22), (.01, lp(snd('hit/metal'), 3000), .3)), 2.4, .4), 0, 1.0, cut=2.6)
@r('phase3', 'cercle-racines')
def _():
    return fade(mix((0, lp(snd('rumble/quake'), 300), .7), (0, lp(rate(snd('cloth/tear'), .5), 1500), .55), (.3, rate(snd('twigs/snap'), .7), .5), (.7, lp(snd('door/creak'), 1300), .4),
                    (1.0, rate(snd('twigs/snap'), .6), .5), (1.5, lp(rate(snd('cloth/tear'), .45), 1400), .5), (.0, lp(snd('boom/deep'), 300), .7)), .05, 1.0, cut=3.0)
@r('phase3', 'souche-jaillit')
def _():
    return fade(mix((0, snd('break/crate'), .7), (0, lp(snd('boom/wide'), 450), .8), (.05, lp(rate(snd('tree/fall'), 1.4), 1500), .35), (.2, lp(snd('rumble/quake'), 260), .7),
                    (.4, lp(rate(snd('door/creak'), .5), 1200), .4), (.9, lp(snd('hit/crit'), 700), .5)), 0, 1.4, cut=4.4)
@r('phase3', 'souche-rugit')
def _():
    l = snd('lion/roar'); g = snd('bear/growl')
    return fade(mix((0, lp(rate(l, .55), 1800), .9), (.05, lp(rate(g, .6), 900), .8), (0, lp(snd('rumble/quake'), 250), .5), (.8, lp(snd('boom/wide'), 400), .35)), .02, 1.6, cut=4.6)
@r('phase3', 'souche-fend')
def _():
    return fade(mix((0, snd('break/rock'), .7), (0, snd('break/crate'), .6), (.1, lp(snd('boom/wide'), 400), .8), (.2, lp(rate(snd('tree/fall'), 1.3), 1300), .5), (.6, lp(rate(snd('door/creak'), .5), 1200), .4)), 0, 1.4, cut=3.6)
@r('phase3', 'cerf-brame')
def _():
    m = snd('cow/moo'); h = snd('horse/neigh')
    return fade(reverb(mix((0, lp(rate(m, .5), 1200), .9), (.1, lp(rate(h, .5), 1500), .45), (.3, lp(rate(snd('lion/roar'), .7), 1500), .4)), 1.6, .25), .05, 1.2, cut=3.4)
@r('phase3', 'cerf-pietine')
def _(): return fade(mix((0, lp(snd('hit/drop'), 500), .9), (0, lp(snd('land/heavy'), 600), .7), (.02, lp(rate(snd('horse/trot'), .8), 1500), .3)), 0, .3, cut=.8)
@r('phase3', 'poing-sol')
def _(): return fade(mix((0, lp(snd('land/heavy'), 550), .9), (0, lp(snd('boom/deep'), 350), .8), (.03, snd('break/crate'), .3)), 0, .3, cut=.9)
@r('phase3', 'vesse-eclat')
def _(): return fade(mix((0, snd('pop/soft'), .7), (.02, lp(snd('blow/puff'), 3000), .5), (.05, lp(snd('cloth/rustle'), 2500), .3)), 0, .25, cut=.8)
@r('phase3', 'vesse-geante')
def _(): return fade(mix((0, lp(snd('boom/deep'), 400), .6), (0, snd('pop/soft'), .6), (.03, lp(snd('whoosh/airy'), 2500), .6), (.1, lp(snd('cat/hiss'), 3500), .2)), 0, .7, cut=1.6)
@r('phase3', 'essaim')
def _(): return fade(mix((0, lp(rate(snd('bee/buzz'), .85), 2500), .7), (.2, lp(rate(snd('fly/buzz'), .8), 2500), .5)), .1, .5, cut=1.8)
@r('phase3', 'ronde-tourne')
def _(): return fade(mix((0, lp(snd('whoosh/rope'), 2000), .7), (.1, lp(rate(snd('whoosh/heavy'), .8), 1500), .4)), .05, .3, cut=1.0)
@r('phase3', 'porteur-marche')
def _(): return fade(mix((0, lp(snd('land/heavy'), 500), .8), (.05, lp(snd('step/mud'), 1400), .5), (.15, lp(rate(snd('twigs/snap'), .7), 1800), .3)), 0, .4, cut=1.0)

# ---- vie du combat : bruits aléatoires de fond (grognements, craquements), très discrets ----
@r('phase1', 'egares-grogne')
def _(): return fade(mix((0, lp(rate(snd('bear/growl'), .85), 900), .8), (.2, lp(rate(snd('cow/moo'), .6), 700), .4)), .08, .5, cut=1.9)
@r('phase1', 'egares-grogne-2')
def _(): return fade(mix((0, lp(rate(snd('sigh/person'), .65), 900), .7), (.5, lp(rate(snd('bear/growl'), .7), 800), .5)), .08, .6, cut=2.0)
@r('phase1', 'bois-craque')
def _(): return fade(mix((0, lp(snd('door/creak'), 1300), .5), (.3, rate(snd('twigs/snap'), .8), .3)), .05, .5, cut=1.8)
@r('phase2', 'masse-grogne')
def _(): return fade(mix((0, lp(rate(snd('bear/growl'), .7), 800), .7), (.1, lp(rate(snd('cloth/tear'), .5), 1200), .35), (.5, lp(rate(snd('cow/moo'), .5), 700), .4)), .08, .6, cut=2.2)
@r('phase3', 'souche-craque')
def _(): return fade(mix((0, lp(rate(snd('door/creak'), .55), 1100), .6), (.2, lp(snd('rumble/quake'), 220), .5), (.5, rate(snd('twigs/snap'), .65), .3)), .05, .7, cut=2.2)
@r('phase3', 'cerf-souffle')
def _(): return fade(mix((0, lp(rate(snd('horse/neigh'), .55), 1000), .45), (.1, lp(rate(snd('sigh/person'), .6), 900), .4)), .08, .7, cut=1.8)

if __name__ == '__main__':
    only = sys.argv[1:]
    for n, (grp, f, trim) in R.items():
        if only and n not in only: continue
        x = f(); x = trim_head(x, .01) if trim else x
        write_mp3(norm(x, .9), OUT + grp + '/' + n + '.mp3', 64)
        print(grp, n, round(len(x) / sr, 2))
