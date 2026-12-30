# Son de la signature. Deux enregistrements CC0 (Freesound 174718, 537740) ; tout le reste est calculé ici.
import numpy as np,subprocess,sys
from scipy.signal import butter,sosfilt,fftconvolve,resample
R=44100;r=np.random.default_rng(5);N=0
def lit(i,a,b): 
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','0','-i',f'/tmp/s/{i}.mp3','-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,'f4').astype(float)[int(a*R):int(b*R)].copy();m=min(400,len(x)//4);x[-m:]*=np.linspace(1,0,m);x[:60]*=np.linspace(0,1,60);return x/abs(x).max()
def F(x,t,f,o=2): return sosfilt(butter(o,f,t,fs=R,output='sos'),x)
def pose(m,x,t,g): i=int(t*R);x=x[:len(m)-i];m[i:i+len(x)]+=g*x
grave=lambda x,k:resample(x,int(len(x)/k))
def base(tc,co):
    m=np.zeros(N)
    g=F(grave(lit(174718,0,.47),.5),'low',2600);g=g[np.argmax(abs(g)>.05):]
    pose(m,g,tc,.62);t=np.arange(int(.5*R))/R                       # la goutte, et son poids
    pose(m,np.sin(2*np.pi*(62*t+26*(1-np.exp(-t*26))/26))*np.exp(-t*11)*np.minimum(1,t*300),tc,.5)
    # le papier boit : souffle mat et grains, forts quand l'encre court, puis plus rien
    L=int((co+.1)*R);t=np.arange(L)/R;env=np.minimum(1,t/.12)*np.exp(-((t-.16*co)/(.47*co))**2);b=F(F(r.standard_normal(L),'high',700),'low',3200);b/=b.std()
    lent=np.interp(t,np.arange(0,1.8,.045),r.random(40)**1.4+.25);pose(m,b*env*lent,tc+.06,.030)
    q=np.zeros(L);n=230;k=(r.beta(1.5,3,n)*co*R).astype(int);q[k]=r.standard_normal(n)*r.random(n)**2;q=F(q,'band',[900,4200]);pose(m,q/abs(q).max()*np.maximum(env,.1),tc+.08,.10);return m
def feutre(f,d,v):
    t=np.arange(int(d*R))/R;y=0
    for h in range(1,9): fh=f*h*np.sqrt(1+.0004*h*h);y=y+(np.sin(2*np.pi*fh*t)+.5*np.sin(2*np.pi*fh*1.0011*t+1))*np.exp(-t*(1.5+.95*h)*(f/220)**.4)*v**(h*.35)/h**1.75
    c=F(r.standard_normal(len(t)),'low',520)*np.exp(-t*70);y=y*np.minimum(1,t*260)+c*1.0;y[-3000:]*=np.linspace(1,0,3000);return y/abs(y).max()
def salle(m,g):
    L=int(.9*R);t=np.arange(L)/R;h=F(r.standard_normal(L)*np.exp(-t*7.5)*np.minimum(1,t*90),'low',2600);h/=np.sqrt((h**2).sum());return m+g*fftconvolve(m,h)[:N]
hz=lambda n:440*2**((n-69)/12)
def notes(m,q): # la, sol dièse, puis ré grave : deux pas sur la pointe des pieds, et il s'assied
    for n,t,v,g in((57,-.04,.62,.34),(56,.14,.55,.29),(50,.42,.7,.40),(38,.425,.6,.30)): pose(m,feutre(hz(n),2.1,v),q+t,g)
def loquet(m,q):
    x=F(grave(lit(537740,5.0,5.5),.8),'low',4200);x/=abs(x).max();a=np.argmax(abs(x))/R;pose(m,x,q+.01-a,.62)
    t=np.arange(int(.5*R))/R;pose(m,np.sin(2*np.pi*(74*t+.5*(1-np.exp(-t*30))))*np.exp(-t*13)*np.minimum(1,t*400),q+.008,.5)   # la porte derrière
for fo,tc,co,q,fi in(('long',.80,1.6,2.46,4.8),('court',.24,.85,1.15,2.3)):
  for n,f in(('notes',notes),('loquet',loquet)):
    N=int(fi*R);r=np.random.default_rng(5);m=base(tc,co);f(m,q);m=salle(m,.16);m=F(m,'high',35);m=np.tanh(m*1.1);m*=.72/abs(m).max();k=int((.5 if fo=='long' else .45)*R);m[-k:]*=np.cos(np.linspace(0,np.pi/2,k))
    subprocess.run(['ffmpeg','-y','-v','0','-f','f32le','-ar',str(R),'-ac','1','-i','-','-b:a','96k',f'signature-{fo}-{n}.mp3'],input=m.astype('f4').tobytes())
    print(fo,n,' '.join(f'{int(abs(m[int(a*R):int((a+.1)*R)]).max()*100)}' for a in np.arange(0,fi-.05,.1)))
