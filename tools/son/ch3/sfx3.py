"""Bruitages propres au Chapitre III (P1, intro, outro) : Earshot 7a7f7c5, seed 3, comme tools/son/ch2/sfx.py (eslib.py : tools/son/).
Sortie : /opt/es/out/sfx3/<nom>.mp3 (mono 48 kHz, crête -1 dB, 64 kbit/s). Les autres bruitages du C3 sont repris du stock C1 / C2 (copiés tels quels)."""
import sys, numpy as np
sys.path.insert(0, '/opt/es/work')
from eslib import *
OUT = '/opt/es/out/sfx3/'
R = {}
def r(name):
    def deco(f): R[name] = f; return f
    return deco

# ---- P1 : sorts des égarés ----
@r('ecorce-lance')
def _(): return fade(mix((0, rate(snd('whoosh/plank'), .8), .9), (.12, lp(snd('knock/wood'), 1800), .3)), 0, .15, cut=.5)
@r('epine-lance')
def _(): return fade(mix((0, rate(snd('whoosh/stick'), 1.25), .8), (0, lp(snd('bow/shot'), 3000), .4)), 0, .1, cut=.4)
@r('rose-lance')
def _(): return fade(mix((0, rate(snd('whoosh/cloth'), .9), .7), (.05, snd('shine/air'), .35)), 0, .15, cut=.6)
@r('liane-fouet')
def _(): return fade(trim_head(snd('whip/swish')), 0, .15, cut=.5)
@r('liane-claque')
def _(): return fade(mix((0, lp(trim_head(snd('whip/crack')), 5000), .9), (0, lp(snd('cloth/rustle'), 1500), .3)), 0, .2, cut=.55)
@r('liane-sol')
def _(): return fade(mix((0, lp(snd('cloth/rustle'), 2200), .6), (.05, lp(snd('land/grass'), 1500), .6)), 0, .2, cut=.6)
@r('ecorce-eclat')
def _(): return fade(mix((0, lp(snd('break/crate'), 3500), .9), (0, snd('hit/wood'), .5)), 0, .3, cut=.7)
@r('epine-plante')
def _(): return fade(mix((0, snd('arrow/hit'), .9), (.02, snd('tick/wood'), .4)), 0, .1, cut=.35)
@r('rose-eclat')
def _(): return fade(mix((0, snd('sparkle/burst'), .6), (0, lp(snd('whoosh/cloth'), 3000), .5), (.04, snd('shine/glint'), .3)), 0, .25, cut=.8)
@r('pas-feuilles')
def _(): return fade(snd('step/leaves'), 0, .1, cut=.4)
@r('relache')
def _(): return fade(mix((0, snd('pro_whoosh_big/windy'), .55), (.05, snd('shine/sweep'), .5), (.2, snd('heal/glow'), .45)), .01, .35, cut=1.1)
@r('endormi')
def _(): return fade(mix((0, lp(snd('sigh/person'), 1400), .6), (.1, lp(snd('cloth/rustle'), 1200), .35)), .05, .4, cut=1.3)
@r('villageois-tombe')
def _(): return fade(mix((0, lp(snd('land/soft'), 900), .9), (0, lp(snd('cloth/rustle'), 1800), .5)), 0, .2, cut=.6)
@r('racines')
def _(): return fade(mix((0, rate(snd('twigs/snap'), .8), .6), (0, lp(rate(snd('cloth/tear'), .6), 1800), .6), (.15, lp(snd('door/creak'), 1500), .25)), 0, .3, cut=1.0)
@r('racines-brisees')
def _(): return fade(mix((0, snd('twigs/snap'), .8), (0, lp(snd('break/crate'), 2500), .5), (.05, lp(snd('hit/drop'), 600), .4)), 0, .25, cut=.8)
@r('egares-rage')
def _():
    g = snd('bear/growl')
    return fade(mix((0, lp(rate(g, .7), 1200), .9), (.03, lp(rate(g, .62), 900), .7), (0, lp(snd('rumble/quake'), 300), .45)), .05, .7, cut=2.0)
@r('egare-touche')
def _(): return fade(mix((0, lp(rate(snd('punch/body'), .8), 1500), .8), (0, snd('twigs/snap'), .4), (.02, lp(rate(snd('bear/growl'), 1.4), 1300), .35)), 0, .3, cut=.7)
@r('egare-tombe')
def _(): return fade(mix((0, lp(snd('land/heavy'), 700), .9), (.05, lp(snd('person/fall'), 1200), .35)), 0, .4, cut=1.0)
@r('graine')
def _(): return fade(mix((0, snd('apple/drop'), .8), (.03, snd('tick/wood'), .3)), 0, .1, cut=.3)
@r('contre-onde')
def _(): return fade(mix((0, snd('whoosh_big/thump_airy'), .7), (.1, lp(snd('note/singing_bowl', 50), 1500), .45)), 0, .5, cut=1.6)
@r('contre-petales')
def _(): return fade(mix((0, snd('shine/sweep'), .6), (.1, lp(snd('cloth/rustle'), 3000), .4), (.15, snd('heal/glow'), .4)), .02, .4, cut=1.3)

# ---- intro ----
@r('foret-vent')
def _(): return fade(lp(snd('wind/trees'), 1800), .8, 1.0, cut=7.0)
@r('gerbe-pose')
def _(): return fade(mix((0, lp(snd('drop/sack'), 900), .7), (.0, lp(snd('cloth/rustle'), 2500), .35)), 0, .2, cut=.6)
@r('bougie-eteinte')
def _(): return fade(mix((0, snd('blow/puff'), .8), (.1, lp(snd('breath/pant'), 900), .12)), 0, .25, cut=.8)
@r('transformation')
def _():
    return fade(mix((0, lp(snd('drone/dark'), 600), .5), (.2, rate(snd('twigs/snap'), .8), .5), (.9, lp(rate(snd('cloth/tear'), .6), 1600), .5),
                    (1.4, rate(snd('twigs/snap'), .7), .5), (1.8, lp(snd('door/creak'), 1400), .35), (2.0, lp(rate(snd('bear/growl'), .7), 800), .5)), .3, .9, cut=3.4)
@r('yeux')
def _(): return fade(mix((0, rate(snd('shine/glint'), .7), .35), (0, lp(snd('sub/swell'), 200), .3)), .02, .35, cut=.9)

# ---- outro ----
@r('etincelle')
def _(): return fade(mix((0, snd('shine/sweep'), .5), (0, rate(snd('shine/glint'), 1.4), .3)), .02, .25, cut=.9)
@r('matin')
def _(): return fade(lp(snd('forest/morning'), 4500), .8, 1.0, cut=7.0)
@r('bougie-allume')
def _(): return fade(mix((0, snd('shine/match'), .6), (0, snd('knock/wood'), .25)), 0, .1, cut=.3)
@r('tour-lumiere')
def _(): return fade(mix((0, lp(snd('pad/glass'), 3000), .5), (0, snd('riser/swell'), .35), (1.8, snd('shine/sweep'), .3)), .3, .7, cut=3.4)
@r('vent-froid')
def _(): return fade(lp(snd('wind/mountain'), 2200), .6, 1.2, cut=7.0)
@r('livre-glace')
def _(): return fade(mix((0, snd('book/open'), .6), (.1, snd('ice/crack'), .5), (.5, snd('gem/sparkle'), .45), (.9, snd('note/wind_chime', 84), .3)), 0, .8, cut=2.6)

if __name__ == '__main__':
    only = sys.argv[1:]
    for n, f in R.items():
        if only and n not in only: continue
        x = f(); x = trim_head(x, .01) if n not in ('foret-vent', 'matin', 'vent-froid', 'transformation', 'tour-lumiere') else x
        write_mp3(norm(x, .9), OUT + n + '.mp3', 64)
        print(n, round(len(x) / sr, 2))
