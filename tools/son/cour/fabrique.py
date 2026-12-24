#!/usr/bin/env python3
"""Sons de la cour d'entraînement : vrais enregistrements CC0 (Freesound), doux, sous la musique.
Usage : python3 fabrique.py <dépôt> <dossier des aperçus /tmp/cc0dl>   écrit site/src/sounds/cour/cour-*.mp3 (mono 44,1 kHz, 64 kb/s)."""
import sys,os,subprocess,json
import numpy as np
from scipy.signal import butter,sosfilt
sys.dont_write_bytecode=True
R,DL=sys.argv[1:3];SEULS=sys.argv[3:]   # noms à refaire (tout si rien)
sys.path.insert(0,R+'/tools/son/cc0')
import cc0
SR=44100;ICI=os.path.dirname(os.path.abspath(__file__))
# nom : (id, début s, durée s, passe-bas Hz, saturation, niveau RMS dB, genre)
S={'cour-balle':(766864,.44,.36,3800,1.6,-19,'coup'),       # la balle de cuir s'écrase
   'cour-paille':(542690,12.52,.62,5200,1.2,-23,'coup'),     # paille touchée
   'cour-corde':(719638,1.30,.62,4200,1.2,-22,'coup'),       # la corde fend l'air
   'cour-ronde':(719638,.05,1.25,3600,1.1,-24,'boucle'),     # la corde tourne autour du dôme
   'cour-bois':(504137,0,.42,3600,1.3,-25,'coup'),           # le mannequin arme son bras
   'cour-pivot':(438355,.28,1.15,3400,1.3,-24,'coup'),       # il tourne sur son poteau
   'cour-sac':(623691,1.95,.62,3800,1.8,-18,'coup'),         # le sac de sable tombe
   'cour-treuil':(861827,.30,1.25,3200,1.1,-28,'coup'),      # le sac remonte
   'cour-vent':(711441,0,2.45,5200,1.0,-23,'fond'),          # bourrasque et feuilles
   'cour-brins':(542690,8.6,2.4,5000,1.0,-26,'boucle'),      # la paille tourne et s'enroule
   'cour-corbeau':(856323,0,1.2,4200,1.0,-30,'coup'),        # corbeau, au loin
  'cour-pot':(399080,2.93,.8,4200,1.1,-26,'coup'),         # le chaton casse un pot, au loin
   'cour-miaou':(448084,0,.58,3600,1.0,-30,'coup'),         # et s'en amuse
   'cour-air':(637563,4,18.,4200,1.0,-37,'boucle')}         # air du soir, feuillage
def f(x,k,hz):return sosfilt(butter(2,hz,k,fs=SR,output='sos'),x)
C_=os.path.join(ICI,'credits.json');cred=json.load(open(C_)) if SEULS and os.path.exists(C_) else {}
for n,(i,o,d,lp,sat,db,g) in S.items():
    if SEULS and n not in SEULS:continue
    p=os.path.join(DL,'%d.mp3'%i);inf=cc0.sound_info(i)
    if not os.path.exists(p):open(p,'wb').write(cc0.get(inf['mp3'].replace('-lq.mp3','-hq.mp3')))
    x=cc0.decode(p)[int(o*SR):]
    if g=='coup':x=cc0.shape_one(x[:int((d+.1)*SR)],d)
    elif g=='boucle':x=cc0.shape_loop(x[:int((d*1.16+.1)*SR)] if d<5 else x[:int((d+1.2)*SR)],d,True)
    else:
        x=x[:int(d*SR)].copy();a,b=int(.25*SR),int(.9*SR);x[:a]*=np.linspace(0,1,a);x[-b:]*=np.linspace(1,0,b)**1.5
    x=f(f(x.astype(float),'highpass',70 if g=='coup' else 110),'lowpass',lp);x/=np.abs(x).max()+1e-9
    if sat>1:x=np.tanh(x*sat)/np.tanh(sat)
    x*=10**(db/20)/cc0.act_rms(x.astype(np.float32));pk=np.abs(x).max()
    if pk>.7:x*=.7/pk
    q=os.path.join(R,'site/src/sounds/cour',n+'.mp3');subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','64k',q],input=x.astype(np.float32).tobytes(),check=True)
    cred[n]={k:inf[k] for k in('id','user','title')}|{'url':'https://freesound.org/s/%d/'%i,'licence':'CC0'}
    y=cc0.decode(q);print('%-13s %.2fs crete %.2f rms %.1f dB  %d Ko'%(n,len(y)/SR,np.abs(y).max(),20*np.log10(cc0.act_rms(y)),os.path.getsize(q)//1024))
json.dump(cred,open(os.path.join(ICI,'credits.json'),'w'),ensure_ascii=False,indent=1)
