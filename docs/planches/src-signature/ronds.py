import sys,numpy as np
from multiprocessing import Pool
from encre import *
OTE={140:[(330,662,40),(670,662,40)]}
def nez(S,N):
    from scipy.ndimage import binary_fill_holes as F;N=np.where(F(N>0)&(N<=0),3.,N)
    n=len(S);yy,xx=np.mgrid[0:n,0:n]*1000/n;w=np.clip((1.25-np.maximum(abs(xx-500)/140,abs(yy-690)/135))*4,0,1);return S*(1-w)+N*w
def net(S,cx=500,cy=478,R=506):
    # une goutte coupée par le rond fait accident : on l'enlève
    n=len(S);k=n/1000;L,nl=label(S>0);ai=np.bincount(L.ravel());yy,xx=np.mgrid[0:n,0:n]/k
    t=np.unique(L[(np.hypot(xx-cx,yy-cy)>R)&(L>0)]);from scipy.ndimage import binary_dilation as BD;return np.where(BD(np.isin(L,[i for i in t if ai[i]<9000*k*k]),iterations=12),-9.,S)
def rond(S,P,t=1600):  # S deja fendu
    d=image(S,1540,'#1d1b26');im=Image.new('RGBA',(1600,1600),'#eee3cd');im.alpha_composite(d,(30,68))
    m=Image.new('L',(3200,3200));ImageDraw.Draw(m).ellipse((4,4,3196,3196),fill=255);im.putalpha(m.resize((1600,1600),3));return im
def f(c):
    a,b=map(int,c.split('/'));S,t=encre(2000,a)
    S=nez(S,S if a==b else encre(2000,b)[0])
    
    from scipy.ndimage import binary_dilation as BD
    n=len(S);k=n/1000;L,nl=label(S>0);ai=np.bincount(L.ravel());yy,xx=np.mgrid[0:n,0:n]/k
    for x,y,r in OTE.get(a,[]):
        z=[i for i in np.unique(L[np.hypot(xx-x,yy-y)<r]) if i and ai[i]<4000*k*k];S=np.where(BD(np.isin(L,z),iterations=12),np.minimum(S,-9),S)
    nn=S.copy();S=net(S);P=doigts(S,a);m_=np.hypot((xx-500)/125,(yy-670)/90)<1;P=S=np.where(m_,S,P);np.savez_compressed(f'S{a}-{b}.npz',S=S.astype('f4'))
    im=rond(S,P);im.save(f'rond{a}-{b}.png');return im
if __name__=='__main__':
    gs=sys.argv[1:];W=Image.new('RGB',(850*len(gs),980),'#777')
    for i,im in enumerate(Pool(3).imap(f,gs)):
        a=im.resize((820,820),3);W.paste(a,(i*850+15,10),a);x=i*850+15
        for d in (96,48,32): b=im.resize((d,d),3);W.paste(b,(x,860),b);x+=d+30
    W.save('ronds.png')
