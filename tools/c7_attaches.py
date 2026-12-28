#!/usr/bin/env python3
"""C7 : les attaches communes à la place de celles des planches : l'anse des lanternes (LB.anse), la tige du battant qui part du centre de la cloche (LB.battant), le crochet de la lanterne à la ceinture du Premier.
Appelé par c7_kit.py et c7_films.py. Seul : python3 tools/c7_attaches.py les pose dans tous les fichiers fabriqués du chapitre ; relancé, il ne change plus rien."""
import re,pathlib
J=pathlib.Path(__file__).resolve().parents[1]/'chapters/ch7-the-first-bell/src/js'
FICHIERS=('10-kit7','10-montee','11-premier','13-umbryn','14-umbryn2','14-umbryn-final','62-films-dessin')
R=[
 # lanterne de l'ordre
 (r"c\.strokeStyle=T\('laiton',\.6\);c\.lineWidth=1\.9;c\.beginPath\(\);c\.arc\(0,-30,3\.6,0,TAU\);c\.stroke\(\);",
  "LB.anse(c,LB.chaine.de(T('laiton',.42),T('laiton',.92)),8.6,-11.6,-33.4,2,.55);"),
 # la grande cloche du sommet
 (r"const LT=1600;.{0,260}?\[-5,130\]\],M\);",
  "const bx=b*(X-19),by=Y+16-10*Math.abs(b);LB.battant(c,LB.chaine(T),0,Y-9,bx,by,1);c.translate(bx,by);c.rotate(-Math.atan2(bx,by-Y+9));c.translate(0,-139);"),
 # la même, la nuit, pendue ou flottante
 (r"const battant=\(c,b,o\)=>\{const X=b\*\(RI-21\),Y=BY\+7-Math\.abs\(b\)\*2,a=-b\*\.36;c\.save\(\);c\.translate\(X,Y\);c\.rotate\(a\);poly\(c,\[\[-3\.2,-90\].{0,200}?\]\]\)\);",
  "const battant=(c,b,o)=>{const X=b*(RI-21),Y=BY+20-14*Math.abs(b),a=-Math.atan2(X,Y-BY+8);LB.battant(c,LB.chaine(T),0,BY-8,X,Y,1);c.save();c.translate(X,Y);c.rotate(a);"),
 (r"c\.arc\(0,0,14\.6-l/2,\.62-z,\.62\+z\)","c.arc(0,0,14.6-l/2,.62-z-a,.62+z-a)"),
 # celle de la salle de l'Umbryn
 (r"c\.translate\(-52\*el\*ph-\(1-el\)\*a\*60,48\);piece\(c,'M-2\.6 44L2\.6 44L3\.6 62L-3\.6 62Z',\.3,\{r:'fer',w:1\}\);",
  "{const bx=-52*el*ph-(1-el)*a*60,by=57-.13*Math.abs(bx);LB.battant(c,LB.chaine(T),0,113,bx,by+70,.62);c.translate(bx,by)}"),
 # la lanterne à la ceinture : une platine rivée, un croc, l'anse dedans
 (r"(const z=V\(26,13-34\*[^;]*\);)lanterne\(c,z\[0\],z\[1\],\.86,",
  r"\1{const K=LB.chaine(T);c.save();c.translate(z[0]-6,z[1]-11);piece(c,'M-6 -5L6 -5L6.6 3L0 6.4L-6.6 3Z',.52,{r:'or7',w:1.5});K.crochet(c,0,0,3.7,.62);c.fillStyle=T('or7',.9);for(const x of [-3.8,3.8]){c.beginPath();c.arc(x,-2.4,1,0,7);c.fill()}c.restore()}lanterne(c,z[0]-5,z[1],.86,"),
]
def attaches(js):
    n=[]
    for a,b in R:
        js,k=re.subn(a,b if '\\1' in b else (lambda m,b=b:b),js,flags=re.S);n.append(k)
    attaches.n=n;return js
if __name__=='__main__':
    for f in FICHIERS:
        p=J/(f+'.js');s=p.read_text(encoding='utf-8');t=attaches(s);print(f,attaches.n)
        if t!=s:p.write_text(t,encoding='utf-8')
