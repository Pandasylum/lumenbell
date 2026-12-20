"""Thème P1 du C1 (notes exactes : recette P3 de l'export, MCH3 + MLEAD3, 100 BPM) rendu avec la bibliothèque libre.
Usage : VCSL=/chemin/VCSL python3 p1.py [dossier_sortie]. Trois variantes de mélodie : verre, vibraphone, piano."""
import numpy as np, soundfile as sf, subprocess, sys, os, bib
from bib import note, hit, SR
e=.3; n=int(19.2*SR)
MCH3=[(38,[50,53,57]),(34,[58,62,65]),(31,[55,58,62]),(33,[57,61,64])]
LEAD=[[69,0,74,77,76,74,72,74],[70,74,77,74,79,77,74,70],[70,0,74,79,77,74,70,67],[69,73,76,0,79,76,73,69]]
rng=np.random.default_rng(3)
def mk(): return np.zeros(n+SR*14)
def put(O,t,x,g,dur=None,rel=.4,fi=.004):
    x=x.copy()
    if dur is not None:
        L=min(len(x),int((dur+rel)*SR)); x=x[:L]; k=min(int(rel*SR),L); x[-k:]*=np.linspace(1,0,k)
    k=min(int(fi*SR),len(x)); x[:k]*=np.linspace(0,1,k)
    i=int(t*SR); O[i:i+len(x)]+=g*x[:len(O)-i]
def fold(O):
    y=O[:n].copy(); t=O[n:]
    while len(t): k=min(len(t),n); y[:k]+=t[:k]; t=t[k:]
    return y
def lowpass(x,f):
    from scipy.signal import butter,sosfilt; return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def render(lead):
    L=mk(); H=mk(); B=mk(); D=mk()
    for s in range(64):
        t=s*e; bar=s//8; pos=s%8; ci=bar//2; r,ch=MCH3[ci]; bl=e*8
        m=LEAD[ci][(bar%2)*4+pos//2] if pos%2==0 else 0
        # mélodie
        if m:
            for ln in lead:
                name,g=ln[0],ln[1]; fi=ln[2] if len(ln)>2 else .004
                x=note(name,m)
                if name=='saxophone': x=lowpass(x,2200)
                r0=np.sqrt((x[:SR]**2).mean())+1e-9; put(L,t,x/r0*.1,g,dur=3.6*e,rel=.5,fi=fi)
        # harpe : accord roulé sur le 1er temps, écho aigu au temps 3 (une mesure sur deux plus ouvert)
        if pos==0:   # accord roulé grave et rond (pas d'écho aigu : il sonnait comme un « gling » hors mélodie)
            for i,nn in enumerate(ch): put(H,t+.06*i,lowpass(note('harpe',nn+12),1800),.32)
        # basse (pédale d'orgue, tenue) et nappe (orgue doux), une paire de mesures
        if pos==0 and bar%2==0:
            put(B,t,note('orgue-pedale',r),.30,dur=bl*2-.1,rel=1.2)
            for nn in ch: put(B,t,note('orgue',nn),.07,dur=bl*2-.2,rel=1.5,fi=.7)
        # tambour (temps 1 et 3, comme les coups espacés de 1,2 s du fichier) et timbale grave
        if pos in(0,4): put(D,t,hit('tambour',0),.42 if pos==0 else .26)
        if pos==0 and bar%2==0: put(D,t,hit('timbale',0),.25)
    return fold(L),fold(H),fold(B),fold(D)
def rms(x): return np.sqrt((x**2).mean())
ref,_=sf.read(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../shared/sounds/musique-c1-p1.mp3')); ref=ref if ref.ndim==1 else ref.mean(1)
OUT=sys.argv[1] if len(sys.argv)>1 else 'out'

target=rms(ref)*.9
def final(parts,name):
    x=sum(parts); x=np.tanh(1.0*x/np.abs(x).max()*1.2); x*=target/rms(x); x=x/np.abs(x).max()*.89 if np.abs(x).max()>.89 else x
    sf.write(f'{OUT}/{name}.wav',x,SR,subtype='PCM_16')
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'{OUT}/{name}.wav','-ac','1','-t','19.2','-b:a','128k',f'{OUT}/{name}.mp3'],check=True)
os.makedirs(OUT,exist_ok=True)
V={'verre':[('verre',1.0)],'vibraphone':[('vibraphone',1.0)],'piano':[('piano',1.0)],'marimba':[('marimba',1.0)],'saxophone':[('saxophone',1.0)],'harpe-folk':[('harpe-folk',1.0)],
   # mélanges : attaque pincée + corps tenu (le saxophone entre en fondu pour ne pas masquer l'attaque)
   'harpe-sax':[('harpe-folk',1.0),('saxophone',.22,.12)],'marimba-sax':[('marimba',1.0),('saxophone',.5,.10)]}
ONLY=sys.argv[2].split(',') if len(sys.argv)>2 else list(V)
res={}
for k,lead in [(k,V[k]) for k in ONLY]:
    L,H,B,D=render(lead)
    # niveaux relatifs mélodie / harpe / basse
    lg=rms(L)+1e-9
    final([L/lg*(.26 if k=='piano' else .20),H/(rms(H)+1e-9)*.07,B/(rms(B)+1e-9)*.11,D/(rms(D)+1e-9)*.08],f'musique-c1-p1-bib-{k}')
    print(k,'ok')
