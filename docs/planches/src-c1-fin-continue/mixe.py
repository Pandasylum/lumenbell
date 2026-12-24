import json,subprocess,numpy as np,soundfile as sf
SR=48000;SND='/home/user/lumenbell/shared/sounds/';C=json.load(open('/home/user/lumenbell/chapters/ch1-ember-bridge/chapter.json'))['sounds'];D0=1.72
def lire(n):
    r=subprocess.run(['ffmpeg','-v','error','-i',n if n.startswith('/') else SND+n+'.mp3','-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout;return np.frombuffer(r,np.float32).astype(float)
cache={}
def son(n):
    if n not in cache:
        e=C.get(n);f=e['fichier'] if isinstance(e,dict) else n;cache[n]=lire(f)
    return cache[n]
def pose(o,x,t,v):
    i=int(t*SR)
    if i<0:x=x[-i:];i=0
    x=x[:len(o)-i];o[i:i+len(x)]+=x*v
def bruit(o,jusque):
    for e in json.load(open('sons.json')):
        if e['t']<0 or e['t']>=jusque or e['bus'] or e['n'].startswith('musique'):continue
        x=son(e['n']);r=e['rate']
        if r!=1:x=np.interp(np.arange(int(len(x)/r))*r,np.arange(len(x)),x)
        if 'stop' in e:
            k=int(e['stop']*SR);g=np.ones(len(x));q=np.arange(max(0,len(x)-k))/SR
            if len(q):g[k:]=np.exp(-q/e['f'])
            x=x*g
        pose(o,x,e['t']-D0+e['dl'],e['vol'])
def env(x,a,b,fa=.02,fb=.02):
    x=x[:int((b-a)*SR)].copy();i=int(fa*SR);x[:i]*=np.linspace(0,1,i);i=int(fb*SR);x[-i:]*=np.linspace(1,0,i);return x
def boucle(d):
    L=lire('musique-c1-large');o=np.zeros(int(d*SR)+SR*40);t=0
    while t<d:pose(o,L,t,1);t+=32
    return o[:int(d*SR)]
F=[lire('musique-c1-finale-%d'%i) for i in(1,2,3)]
def finale(o,coupe=None):
    for x,t in zip(F,(1.72,6.16,7.72)):
        x=x.copy()
        pose(o,x,t-D0,.65)
def sortie(o,n):
    k,m=.75,1;a=np.abs(o);o=np.where(a<=k,o,np.sign(o)*(k+(1-k)*np.tanh((a-k)/(1-k))));sf.write(n+'.wav',o,SR)
    subprocess.run(['ffmpeg','-v','error','-y','-i',n+'.wav','-ac','1','-c:a','libmp3lame','-b:a','80k',n+'.mp3'],check=True)
A=np.zeros(int(78.58*SR));bruit(A,99);finale(A)
pose(A,env(boucle(10.9),0,10.84,.35,.12),16-D0,.7);pose(A,lire('musique-c1-outro'),25.08,.7);pose(A,env(boucle(7),0,7,.35,.3),71.58,.7);sortie(A,'avant')
B=np.zeros(int(67.38*SR));bruit(B,16.3);finale(B)
N=sf.read('orch/pont.wav',always_2d=True)[0].mean(1);rm=lambda x:np.sqrt((x**2).mean())
N=N*rm(lire('musique-c1-finale-3')[int(6.5*SR):int(8*SR)])/rm(N[int(1*SR):int(2.5*SR)])
pose(B,env(N,0,4.8,.9,2.2),15.2-D0,.65);pose(B,lire('musique-c1-outro'),14.68,.7);pose(B,env(boucle(7.6),0,7.4,1.2,.3),59.98,.7);sortie(B,'apres')
for n,o in(('avant',A),('apres',B)):
    m=int(.5*SR);e=[20*np.log10(np.sqrt((o[i:i+m]**2).mean())+1e-9) for i in range(0,len(o)-m,m)]
    print(n,'pic',round(np.abs(o).max(),2),'niveau dès 12 s:',' '.join('%d'%x for x in e[24:]))
