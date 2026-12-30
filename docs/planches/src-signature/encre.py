# Tache d'encre pliée : l'encre part de quelques gouttes et avance dans un papier inégal.
# Le résultat est un temps d'arrivée par pixel : le logo = tout ce qui est atteint, l'animation = la même carte.
import numpy as np, skfmm
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter as G, distance_transform_edt as D, zoom, map_coordinates as MC, label
def bruit(n,e,s,an=(1,1)):
    r=np.random.default_rng(s);a=r.standard_normal((int(n/(e*an[0]))+5,int(n/(e*an[1]))+5))
    z=zoom(a,(n/(a.shape[0]-4),n/(a.shape[1]-4)),order=3)[:n,:n];return z/z.std()
def masque(n,L):
    im=Image.new('L',(n,n));d=ImageDraw.Draw(im);k=n/1000
    for x,y,a,b,r in L:
        t=np.linspace(0,2*np.pi,60);c,s=np.cos(r),np.sin(r)
        d.polygon([((x+a*c*np.cos(u)-b*s*np.sin(u))*k,(y+a*s*np.cos(u)+b*c*np.sin(u))*k) for u in t],fill=255)
    return np.asarray(im)>127
# moitié gauche : de grosses gouttes, rien de dessiné. (x,y,rayons,angle)
A=[ # oreille : une grosse goutte ronde, une plus petite qui l'a rejointe
 (250,234,112,104,-.3),(204,204,64,60,.3),(286,284,60,40,.6),
 # œil : goutte écrasée vers le bas et l'extérieur
 (380,466,66,66,.3),(322,540,82,78,.5),(272,602,46,42,0),(250,656,13,36,.35),
 # truffe, prise dans le pli
 (470,652,60,38,.10),(492,706,15,46,0),
 # masse du bas : épaules tombantes, elles se rejoignent dans le pli
 (170,950,170,120,-.45),(330,985,200,88,-.12),(120,836,40,92,.32),(470,985,60,40,0),(352,884,34,22,-.5),
 # flanc de la tête : une seule traînée, qui s'amincit
 (136,604,9,46,.30),(112,690,18,56,.10),(100,770,30,56,0)]
GR=[(252,236,0),(380,466,.04),(322,540,.05),(476,652,.10),(200,940,.03),(400,985,.06),(112,690,.22),(100,770,.2),(136,604,.27)]
def encre(n,seed=4,A=A,GR=GR,seuil=.62,lie=1.):
    k=n/1000;yy,xx=np.mgrid[0:n,0:n].astype(float);r=np.random.default_rng(seed)
    m=masque(n,A);sd=(D(m)-D(~m))/k                      # >0 dedans
    # chaque côté du pli : le même dépôt, puis ce que le papier en a fait
    def cote(mir,s):
        w=lambda e,a,q:.72*bruit(n,e*k,seed+q)*a+.55*bruit(n,e*k,seed+q+s)*a
        dx,dy=w(150,11,1)+w(46,6,2),w(150,11,3)+w(46,6,4)
        X=xx+dx*k;Y=yy+dy*k;S=MC(sd,[Y,X],order=1,mode='nearest')
        rug=np.clip(.22+.55*(.6*bruit(n,120*k,seed+7)+.8*bruit(n,120*k,seed+7+s)),.0,1.45)   # ici lisse, là très bu
        N=.8*bruit(n,44*k,seed+9)+.6*bruit(n,36*k,seed+9+s)+rug**1.5*(.75*bruit(n,11*k,seed+11+s)+.4*bruit(n,5.5*k,seed+12+s))
        return S+N*(1.1+4.6*rug)+3.5*bruit(n,70*k,seed+13+s)
    g=cote(0,100);d=cote(1,200)[:, ::-1]
    # pli : légèrement de travers, l'encre y file
    ax=500+4*np.sin(yy/k/310)+(yy/k-500)*.006
    d=MC(d,[yy-5*k,xx-7*k],order=1,mode='nearest');u=(xx/k-ax);w=np.clip(.5+u/110,0,1);w=w*w*(3-2*w);S=g*(1-w)+d*w;c=np.exp(-(u/115)**2);S=S*(1-c)+c*(S+MC(S,[yy,2*ax*k-xx],order=1,mode='nearest'))/2
    L,nl=label(S>0);ai=np.bincount(L.ravel());S=np.where((ai[L]<900*k*k)&(L>0),-2.,S)
    L,nl=label(S<=0);ai=np.bincount(L.ravel());S=np.where((ai[L]<60*k*k)&(L>0),2.,S)
    # petites gouttes : peu de grosses, beaucoup de fines, par éclaboussures dirigées
    E=np.full((n,n),-99.);gts=[]
    for (cx,cy,ang,nb,port) in [(252,236,-2.2,6,150),(330,560,2.5,5,130),(130,850,-2.0,5,170),(300,300,.3,2,90)]:
        for _ in range(nb):
            t=ang+r.normal()*.42;q=port*(.55+r.random()*.9);R=2.4+17*r.random()**4.6;x,y=cx+np.cos(t)*q,cy+np.sin(t)*q
            for mir in (0,1):
                if r.random()<(.14 if not mir else .42): continue
                a,b=(x,y) if not mir else (1000-x+r.normal()*4,y+r.normal()*4);RR=R*(1 if not mir else .55+r.random()*.6);el=1+r.random()*.9*(R<7)
                c,s=np.cos(t if not mir else np.pi-t),np.sin(t)
                X,Y=xx/k-a,yy/k-b;e=RR-np.hypot((X*c+Y*s)/el,(-X*s+Y*c)*el**.5);E=np.maximum(E,e);gts.append((a,b,.3+q/900))
    E+=.9*bruit(n,7*k,seed+31)*np.clip((E+8)/8,0,1)
    S=np.maximum(S,E)
    # ligne du pli : encre pincée, interrompue
    pli=-.9+1.9*bruit(n,48*k,seed+40,(1,99))+.9*bruit(n,14*k,seed+41)-abs(u)*.9-np.clip((520-yy/k)/70,0,9)-np.clip((yy/k-800)/40,0,9)
    S=G(S,1.1*k)
    # manques : bulles d'air au moment du pli
    B=bruit(n,13*k,seed+50)+.7*bruit(n,60*k,seed+51);S=np.where((B>3.5)&(S>7),-3,S);S=G(S,.7*k)
    enc=S>0
    # temps d'arrivée depuis les gouttes
    ph=np.ones((n,n));L,nl=label(enc);dep=np.zeros((n,n))
    v=np.clip(.35+S/26,.16,1.5)*np.exp(.33*bruit(n,20*k,seed+60))
    for (x,y,t0) in GR:
        for a in (x,1004-x): ph[np.hypot(xx/k-a,yy/k-y)<9]=-1
    T=np.ma.masked_array(ph,mask=~enc)
    ids=set(np.unique(L[(ph<0)&enc]));
    for i in range(1,nl+1):
        if i not in ids:
            pass
    from scipy.ndimage import maximum_position
    reste=[i for i in range(1,nl+1) if i not in ids]
    pos=maximum_position(S,L,reste) if reste else []
    for (a,b) in pos: ph[int(a),int(b)]=-1
    ph=np.ma.masked_array(ph,mask=~enc);tt=skfmm.travel_time(ph,v,dx=1/k)
    tt=np.ma.filled(tt,np.nan);tt/=np.nanpercentile(tt,99.5)
    ret=np.zeros(nl+1)
    for i,(a,b) in zip(reste,pos): ret[i]=.18+.35*r.random()
    tt=np.where(enc,np.clip(tt*(1-ret[L])+ret[L],0,1),np.nan)
    return S,tt
import numba
@numba.njit
def _draine(o,h,n):
    A=np.ones(n*n)
    for p in o:
        i,j=p//n,p%n;b=h[p];q=-1
        for a in(-1,0,1):
            for c in(-1,0,1):
                if (a or c) and 0<=i+a<n and 0<=j+c<n:
                    v=h[p]+(h[(i+a)*n+j+c]-h[p])/(1.4142 if a and c else 1.)
                    if v>b: b=v;q=(i+a)*n+j+c
        if q>=0: A[q]+=A[p]
    return A
def pale(S,seed):
    # en décollant le papier, l'encre se retire en rameaux : on suit son écoulement du bord vers le coeur
    n=S.shape[0];m=500;sy=zoom(S,m/n,order=1);enc=sy>0;h=D(enc)+1.5*bruit(m,12,seed+80)+.55*bruit(m,3.2,seed+81)+3*bruit(m,40,seed+82)
    h=np.where(enc,h,-99.);hf=h.ravel();o=np.argsort(hf);A=_draine(o[hf[o]>-90],hf,m).reshape(m,m)
    V=np.zeros((m,m))
    for a,l in((17,.42),(45,.8),(110,1.6),(260,2.9),(600,4.4),(1500,6.)): V=np.maximum(V,l-D(A<a) if 0 else l-D(~(A>=a)))
    ou=np.minimum(D(enc)*2-6,9)-9.5+(lambda b:7*(b+b[:, ::-1])/1.41+4*b)(bruit(m,60,seed+84))+4*bruit(m,20,seed+85)     # zones décollées, jamais au ras du bord
    yy,xx=np.mgrid[0:m,0:m].astype(float);V=MC(G(V,.6),[yy+1.1*bruit(m,9,seed+86),xx+1.1*bruit(m,9,seed+87)],order=1,mode='nearest')
    P=np.minimum(ou*.4,np.minimum(ou*.2-.2,.7)-V);return zoom(G(P,.45),n/m,order=3)
def doigts(S,seed,q=1.):
    # l'air rentre par le bord quand on ouvre la feuille : fentes de papier, larges au bord, ramifiées vers le coeur
    n=S.shape[0];m=1000;sy=zoom(S,m/n,order=1);enc=sy>0;d=D(enc)
    h=-d*.55+4.2*bruit(m,26,seed+90)+1.3*bruit(m,8,seed+91)+.45*bruit(m,3.2,seed+92);h=np.where(enc,h,-99.)
    # on calcule l'écoulement du coeur vers le bord
    hf=np.where(enc,-h,-1e6).ravel();h2=np.where(enc,h,-99.)
    o=np.argsort(-h2.ravel());o=o[h2.ravel()[o]>-90];A=_draine(o,np.where(enc,-h2,1e3 if 0 else -1e6).ravel(),m).reshape(m,m)
    b=bruit(m,70,seed+93);z=(.62*(b+b[:, ::-1])/1.41+.62*bruit(m,60,seed+94))           # zones décollées, à peu près en miroir
    port=np.clip((z-.55)*95*q,0,110)                                               # jusqu'où l'air est entré
    V=np.full((m,m),-3.)
    for a,l in((24,.3),(60,.8),(150,1.6),(380,2.7),(900,4.2)): V=np.maximum(V,l-D(~(A>=a)))
    V=V-np.clip((d-port)*.25,0,4)-np.where(port<4,4,0)
    yy,xx=np.mgrid[0:m,0:m].astype(float);V=MC(G(V,.7),[yy+1.6*bruit(m,10,seed+95),xx+1.6*bruit(m,10,seed+96)],order=1,mode='nearest')
    return np.minimum(S,-zoom(V,n/m,order=1)*n/1000)
def image2(S,P,n2,fg,mi,bg=None):
    o=image(S,n2,fg);c=image(np.minimum(S,P),n2,mi);o.alpha_composite(c)
    if bg: b=Image.new('RGBA',(n2,n2),bg);b.alpha_composite(o);o=b
    return o
def image(S,n2,fg,bg=None):
    S=S.astype(float);gy,gx=np.gradient(S);a=np.clip(S/np.maximum(np.hypot(gx,gy),1e-3)+.5,0,1);a[S<-2.5]=0;im=Image.fromarray((a*255).astype(np.uint8)).resize((n2,n2),Image.LANCZOS)
    o=Image.new('RGBA',(n2,n2),fg);o.putalpha(im)
    if bg: b=Image.new('RGBA',(n2,n2),bg);b.alpha_composite(o);o=b
    return o
def _v(s):
    S,t=encre(1000,s);return image(doigts(S,s),1000,'#1d1b26','#eee3cd').resize((500,500),3).convert('RGB')
if __name__=='__main__':
    import sys
    from multiprocessing import Pool
    gs=list(map(int,sys.argv[1:]));W=Image.new('RGB',(2000,500*((len(gs)+3)//4)))
    for i,im in enumerate(Pool(4).imap(_v,gs)):
        W.paste(im,(i%4*500,i//4*500));W.paste(im.resize((48,48),3),(i%4*500+2,i//4*500+2))
    W.save('enc.png')
