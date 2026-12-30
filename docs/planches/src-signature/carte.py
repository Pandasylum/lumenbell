# Carte de la signature : R = instant où l'encre arrive (0 = la goutte), V = couverture finale du logo.
from encre import *
f=np.load('final.npz')['S'].astype(float);N=1024
A=np.asarray(Image.open('final/encre-seule-transparent.png').getchannel('A').resize((N,N),3)).astype(float)/255
sq=np.asarray(Image.open('final/carre-2048.png').convert('L').resize((N//2,N//2),3)).astype(float);n=N//2;k=n/1000
ink=sq<140;d=D(ink)-D(~ink)
v=np.where(ink,.42+np.clip(d/30,0,.35),1.0)*np.exp(.30*bruit(n,26*k,3)+.16*bruit(n,9*k,4));v=np.clip(v,.12,2.2)
yy,xx=np.mgrid[0:n,0:n]/k;ph=np.ones((n,n));ph[np.hypot(xx-500,yy-637)<14]=-1
t=skfmm.travel_time(ph,v,dx=1/k);r=np.hypot(xx-500,yy-500)<500;t=t/np.percentile(t[ink&r],99.7);t=np.clip(t,0,1)
T=zoom(G(t,.6),2,order=1)
im=np.zeros((N,N,3),np.uint8);im[...,0]=np.round(T*255);im[...,1]=np.round(A*255);Image.fromarray(im).save('carte.png',optimize=True)
W=Image.new('L',(N*2,N//2),238)
for i,q in enumerate((.12,.35,.6,.85)): W.paste(Image.fromarray(np.where((T<q)&(A>.5),28,238).astype(np.uint8)).resize((N//2,N//2)),(i*N//2,0))
W.save('v.png')
