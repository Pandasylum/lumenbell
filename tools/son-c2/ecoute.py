import sys, json, numpy as np, soundfile as sf
sys.path.insert(0,'/opt/es/work'); from eslib import *
I='/opt/es/out/mus/'; O='/mnt/project-files/son-c2/ecoute/'
G={'musique-p1':10**(-1.8/20),'musique-p2':10**(-2.4/20),'musique-outro':10**(-2.4/20)}
rd=lambda k:sf.read(I+k+'.wav')[0]*G.get(k,1)
def two(x,f=4): y=np.tile(x,2); return fade(y,.3,f)
out={'1-menu':two(rd('musique-menu')),'2-p1-voix':two(rd('musique-p1')),'3-p2-ancien':two(rd('musique-p2')),
 '4-p3-phare-4-paliers':fade(np.concatenate([np.tile(rd(f'musique-p3-{i}'),2) for i in (1,2,3,4)]),.3,4),
 '5-intro':rd('musique-intro'),'6-outro':rd('musique-outro')}
for k,x in out.items(): write_mp3(x,O+'c2-'+k+'.mp3',128); print(k,round(len(x)/sr,1))
# fichiers de jeu (gain final appliqué)
for k in json.load(open(I+'periodes.json')): write_mp3(rd(k),I+'jeu/'+k+'.mp3',64)
