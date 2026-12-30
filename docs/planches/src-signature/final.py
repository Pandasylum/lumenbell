# Le logo retenu : une seule carte (encre atteinte quand T<t), tous les fichiers en sortent.
from ronds import *
from scipy.ndimage import binary_dilation as BD
def disc(xx,yy,x,y,r): return np.hypot(xx-x,yy-y)<r
if __name__=='__main__':
    n=2000;k=2.;S,t=encre(n,140);S=nez(S,encre(n,72)[0]);yy,xx=np.mgrid[0:n,0:n]/k
    L,nl=label(S>0);ai=np.bincount(L.ravel());z=set(np.where(ai<150*k*k)[0])
    for x,y,r in [(330,662,40),(670,662,40)]: z|={i for i in np.unique(L[disc(xx,yy,x,y,r)]) if ai[i]<4000*k*k}
    z|={i for i in np.unique(L[(np.hypot(xx-500,yy-478)>503)&(L>0)]) if ai[i]<9000*k*k};z-={0}
    S=np.where(BD(np.isin(L,list(z)),iterations=14),np.minimum(S,-9),S)
    V=doigts(S,140);g=np.maximum(np.clip(6-np.hypot(xx-285,yy-565)/15,0,1),np.clip(5-np.hypot(xx-330,yy-215)/15,0,1));S=np.minimum(S,V+(1-g)*60)
    S=np.where((xx>865)&(xx<960)&(yy<700)&(yy>530),S-np.clip((690-yy)/6,0,9),S)          # pointe trop fine à droite
    L,nl=label(S<=0);ai=np.bincount(L.ravel());S=np.where((ai[L]<900*k*k)&(L>0)&(yy>650),4.,S)   # grains perdus dans la fourrure
    np.savez_compressed('final.npz',S=S.astype('f4'));im=rond(S,None);im.save('final/rond.png')
    W=Image.new('RGB',(1000,1000),'#777');a=im.resize((820,820),3);W.paste(a,(10,10),a);x=10
    for d in(96,48,32): b=im.resize((d,d),3);W.paste(b,(x,860),b);x+=d+30
    W.save('ronds.png')
