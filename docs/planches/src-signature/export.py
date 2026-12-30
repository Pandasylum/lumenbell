import numpy as np;from encre import *
S=np.load('final.npz')['S'].astype(float);E,P='#1d1b26','#eee3cd';o='final/'
N=2048;q=N/1600
enc=Image.new('L',(N,N),0);enc.paste(image(S,round(1540*q),E).getchannel('A'),(round(30*q),round(68*q)))
# les épaules vont jusqu'aux bords et en bas
ea=np.asarray(enc).copy();b=round((68+1540)*q);ea[b-3:]=ea[b-4]if b<N else ea[-1];enc=Image.fromarray(ea)
r=Image.new('L',(2*N,2*N),0);ImageDraw.Draw(r).ellipse((4,4,2*N-4,2*N-4),fill=255);r=r.resize((N,N),3)
mul=lambda a,b:Image.fromarray((np.asarray(a).astype(int)*np.asarray(b)//255).astype(np.uint8))
def plein(c,m): i=Image.new('RGBA',(N,N),c);i.putalpha(m);return i
sq=Image.new('RGBA',(N,N),P);sq.alpha_composite(plein(E,enc));rd=sq.copy();rd.putalpha(r)
inv=Image.fromarray(255-np.asarray(enc))
F={'carre-2048':sq.convert('RGB'),'carre-800':sq.resize((800,800),3).convert('RGB'),'rond-2048':rd,'rond-800':rd.resize((800,800),3),
 'encre-seule-transparent':plein(E,mul(enc,r)),'noir-seul-transparent':plein('#000000',mul(enc,r)),'clair-pour-fond-sombre':plein(P,mul(inv,r))}
for k,v in F.items(): v.save(o+k+'.png',optimize=True)
