# accord des couleurs avec le fond de la phase III : même lune froide, ombres teintées de nuit bleue. Les bruns et les verts des dessins passent par ici ; la sève, l'ambre de la lanterne et les yeux restent.
import re,colorsys
NUIT=(16,36,48)
def ton(h):
    r,g,b=[int(h[i:i+2],16) for i in(1,3,5)];H,L,Sat=colorsys.rgb_to_hls(r/255,g/255,b/255);hd=H*360
    if L>.93 or (Sat>.62 and L>.45): return h                          # blancs, ambre, sève vive
    if Sat<.05 and L<.02: return h
    if hd<66 or hd>330:                                                # bois, os, terre : moins roux, la lune les refroidit
        k=.92 if L<.5 else .86;m=(.985,1.0,1.02)
    elif hd<170: k=.92;m=(.93,1.0,1.05)                                # mousses, feuilles
    else: return h
    R=colorsys.hls_to_rgb(H,L*(1.24 if .08<L<.42 else 1.06 if L<.6 else 1),Sat*k);R=[min(255,x*255*y) for x,y in zip(R,m)]
    w=max(0,.24*(1-L/.2));R=[x*(1-w)+n*w*(.62+.38*min(1,L/.12)) for x,n in zip(R,NUIT)]
    return '#%02x%02x%02x'%tuple(int(round(min(255,x))) for x in R)
def accorder(t):
    t=re.sub(r"#[0-9a-fA-F]{6}\b",lambda m:ton(m.group(0)),t)
    for a,b in [("rgba(3,6,5,","rgba(8,24,34,"),("rgba(4,8,7,","rgba(10,28,38,"),("rgba(4,6,5,","rgba(8,22,30,"),("rgba(10,8,6,","rgba(10,16,20,"),("rgba(28,50,44,.74)","rgba(62,100,108,.72)"),("rgba(8,10,8,","rgba(10,24,32,")]: t=t.replace(a,b)
    return t
