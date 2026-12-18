"""Bruitages du Chapitre III, lot 3 (9 déc.) : la voix du chef aux ramures et des égarés (efforts, douleur, cris de rage, chute, entrées et sorties).
Voix organiques : bois et sève (grognements, meuglements et soupirs très ralentis, passe-bas, craquements d'écorce), jamais de métal ni de cloche.
Earshot 7a7f7c5, seed 3 ; eslib.py vient de tools/son-c2 (chemins /opt/es/...). Sortie : /opt/es/out/sfx3c/<groupe>/<nom>.mp3 (mono 48 kHz, 64 kbit/s),
à copier dans shared/sounds/ (+ ligne dans la liste sounds de chapters/ch3-hollow-roots/chapter.json). Usage : python3 sfx3c.py [nom ...]"""
import sys, numpy as np
sys.path.insert(0, '/opt/es/work')
from eslib import *
OUT = '/opt/es/out/sfx3c/'
R = {}
def r(group, name, trim=True):
    def deco(f): R[name] = (group, f, trim); return f
    return deco
def cl(x, a, b): return x[int(a * sr):int(b * sr)]   # extrait de a à b secondes
def wood(t=0, g=.35, k=.55): return (t, lp(rate(snd('door/creak'), k), 1200), g)   # grincement d'écorce, sous la voix
def snap(t=0, g=.3, k=.7): return (t, rate(snd('twigs/snap'), k), g)

# ---- phase 1 : les égarés (voix de bois et de sève) ----
@r('phase1', 'egare-effort-1')
def _(): return fade(mix((0, lp(rate(cl(snd('bear/growl'), .3, 1.6), .8), 900), .8), wood(.05, .3)), .01, .25, cut=.7)
@r('phase1', 'egare-effort-2')
def _(): return fade(mix((0, lp(rate(cl(snd('cow/moo'), .2, 1.4), .7), 800), .7), (.05, lp(rate(snd('sigh/person'), .8), 900), .35), snap(.1, .2)), .01, .3, cut=.8)
@r('phase1', 'egare-souffre')
def _(): return fade(mix((0, lp(rate(snd('sigh/person'), .6), 1000), .6), (.05, lp(rate(cl(snd('bear/growl'), .2, 1.8), .75), 900), .7), wood(.1, .3, .5), snap(.3, .2, .6)), .01, .5, cut=1.2)
@r('phase1', 'egares-soupirent')
def _():
    s, m = snd('sigh/person'), snd('cow/moo')
    return fade(reverb(mix((0, lp(rate(s, .55), 900), .6), (.5, lp(rate(m, .5), 700), .5), (1.2, lp(rate(s, .5), 800), .5), (2.0, lp(rate(snd('bear/growl'), .6), 700), .4), wood(.8, .25, .45)), 1.2, .2), .08, 1.2, cut=3.8)

# ---- phase 2 : le chef aux ramures et la masse ----
@r('phase2', 'chef-effort-1')
def _(): return fade(mix((0, lp(rate(cl(snd('bear/growl'), .3, 1.8), .55), 1000), .85), wood(.05, .35, .45), (.1, lp(snd('rumble/quake'), 240), .3)), .01, .3, cut=.8)
@r('phase2', 'chef-effort-2')
def _(): return fade(mix((0, lp(rate(cl(snd('cow/moo'), .2, 1.5), .5), 800), .8), (.03, lp(rate(snd('cough/person'), .6), 1000), .35), snap(.12, .25, .6)), .01, .35, cut=.9)
@r('phase2', 'chef-appel')
def _(): return fade(reverb(mix((0, lp(rate(snd('wolf/howl'), .55), 800), .6), (.05, lp(rate(snd('cow/moo'), .45), 700), .7), wood(.2, .3, .45)), 1.4, .2), .05, .9, cut=2.4)
@r('phase2', 'chef-rugit')
def _():
    l, g = snd('lion/roar'), snd('bear/growl')
    return fade(mix((0, lp(rate(l, .6), 1100), .85), (.05, lp(rate(g, .5), 900), .7), wood(.1, .4, .4), snap(.5, .3, .6), (0, lp(snd('rumble/quake'), 250), .4)), .02, 1.0, cut=2.6)
@r('phase2', 'chef-souffre')
def _(): return fade(mix((0, lp(rate(cl(snd('bear/growl'), .2, 1.6), .6), 1000), .8), (.04, lp(rate(snd('cough/person'), .55), 1000), .4), wood(.1, .3, .5), snap(.25, .3, .65)), .01, .45, cut=1.3)
@r('phase2', 'chef-hurle')
def _():
    l, w, m = snd('lion/roar'), snd('wolf/howl'), snd('cow/moo')
    return fade(reverb(mix((0, lp(rate(l, .5), 1200), .9), (.1, lp(rate(w, .45), 900), .5), (.3, lp(rate(m, .42), 700), .5), wood(.4, .4, .4), snap(.9, .3, .55), (0, lp(snd('boom/wide'), 350), .4)), 1.6, .25), .02, 1.6, cut=3.8)
@r('phase2', 'chef-gemit')
def _(): return fade(reverb(mix((0, lp(rate(snd('sigh/person'), .5), 800), .6), (.4, lp(rate(snd('cow/moo'), .42), 650), .55), (1.3, lp(rate(snd('sigh/person'), .45), 700), .45), wood(.9, .25, .4)), 1.2, .2), .1, 1.4, cut=3.2)
@r('phase2', 'masse-effort')
def _(): return fade(mix((0, lp(rate(cl(snd('bear/growl'), .3, 2.0), .6), 850), .7), (.05, lp(rate(snd('cloth/tear'), .5), 1300), .4), (.1, lp(rate(snd('cow/moo'), .5), 700), .4), snap(.35, .25, .6)), .02, .5, cut=1.2)
@r('phase2', 'masse-souffre')
def _(): return fade(mix((0, lp(rate(snd('cow/moo'), .45), 750), .7), (.05, lp(rate(snd('bear/growl'), .55), 850), .6), wood(.15, .35, .45), (.3, lp(rate(snd('cloth/tear'), .45), 1200), .35)), .02, .7, cut=1.8)

# ---- phase 3 : le chef, au réveil de la souche ----
@r('phase3', 'chef-saisit')
def _(): return fade(mix((0, lp(rate(cl(snd('bear/growl'), .3, 1.6), .6), 950), .7), (.02, lp(rate(snd('sigh/person'), .6), 900), .4), wood(.05, .3, .5)), .01, .3, cut=.8)
@r('phase3', 'chef-arrache')
def _(): return fade(mix((0, lp(rate(snd('door/creak'), .4), 1000), .5), (.1, lp(rate(snd('cow/moo'), .45), 700), .6), (.4, lp(rate(snd('bear/growl'), .55), 900), .7), (.9, lp(rate(snd('cloth/tear'), .45), 1300), .45), snap(1.3, .4, .55)), .03, .7, cut=2.0)
@r('phase3', 'chef-part')
def _(): return fade(reverb(mix((0, lp(rate(snd('wolf/howl'), .5), 750), .6), (.1, lp(rate(snd('cow/moo'), .42), 650), .5)), 2.4, .4), .1, 1.6, cut=3.2)

if __name__ == '__main__':
    only = sys.argv[1:]
    for n, (grp, f, trim) in R.items():
        if only and n not in only: continue
        x = f(); x = trim_head(x, .01) if trim else x
        write_mp3(norm(x, .9), OUT + grp + '/' + n + '.mp3', 64)
        print(grp, n, round(len(x) / sr, 2))
