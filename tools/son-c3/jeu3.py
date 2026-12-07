import sys, numpy as np, soundfile as sf
sys.path.insert(0,'/opt/es/work'); from eslib import *
I='/opt/es/out/mus3/'; O='/home/user/lumenbell/chapters/ch3-hollow-roots/sounds/'
G={'musique-p1':10**(-1.8/20),'musique-p2':10**(-2.4/20),'musique-outro':10**(-2.4/20),'musique-p3-1':.85,'musique-p3-2':.85,'musique-p3-3':.85,'musique-p3-4':.85}
D={'musique-menu':'menu','musique-p1':'phase1','musique-p2':'phase2','musique-intro':'intro','musique-outro':'outro'}
for k in ['musique-menu','musique-p1','musique-p2','musique-intro','musique-outro','musique-p3-1','musique-p3-2','musique-p3-3','musique-p3-4']:
    x=sf.read(I+k+'.wav')[0]*G.get(k,1)
    write_mp3(x,O+D.get(k,'phase3')+'/'+k+'.mp3',64); print(k,len(x)/sr)
