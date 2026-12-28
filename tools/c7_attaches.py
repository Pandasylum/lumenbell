#!/usr/bin/env python3
"""C7 : les attaches communes à la place de celles des planches : l'anse des lanternes (LB.anse), le battant centré sous la cloche, la lanterne du Premier prise dans un passant de sa ceinture.
Appelé par c7_kit.py et c7_films.py. Seul : python3 tools/c7_attaches.py les pose dans tous les fichiers fabriqués du chapitre ; relancé, il ne change plus rien."""
import re,pathlib
J=pathlib.Path(__file__).resolve().parents[1]/'chapters/ch7-the-first-bell/src/js'
FICHIERS=('10-kit7','10-montee','11-premier','13-umbryn','14-umbryn2','14-umbryn-final','62-films-dessin')
REPOS='(.3+.7*(u=>u*u*(3-2*u))(Math.max(0,Math.min(1,(Math.abs(b)-.35)/.55))))'
R=[
 # lanterne de l'ordre
 (r"c\.strokeStyle=T\('laiton',\.6\);c\.lineWidth=1\.9;c\.beginPath\(\);c\.arc\(0,-30,3\.6,0,TAU\);c\.stroke\(\);",
  "LB.anse(c,LB.chaine.de(T('laiton',.42),T('laiton',.92)),8.6,-11.6,-33.4,2,.55);"),
 # l'anneau de fer de la ceinture du Premier : retiré (Kevin, 28 déc. 2026 : « l'anneau en métal sur sa ceinture non »)
 (r"\n  /\* anneau du serment[^\n]*?c\.arc\(18,8,5\.500,0,TAU\);c\.stroke\(\)\}",""),
 # le battant garde son dessin ; au repos il pend au centre de la bouche (« recaler le battant pour le "centrer" »), sa tige va toujours vers l'axe de la cloche, et il ne gagne la lèvre qu'à l'approche du coup
 # la grande cloche du sommet
 (r"function sonne\(c,b,son\)\{b=Math\.max\(-1,Math\.min\(1,b\)\);(?!b\*=)","function sonne(c,b,son){b=Math.max(-1,Math.min(1,b));b*="+REPOS+";"),
 (r"c\.translate\(0,Y\+1-LT\);",  "c.translate(0,Y-1-LT);"),
 (r"poly\(c,\[\[-3\.4,60\],\[3\.4,60\],\[5,130\],\[-5,130\]\],M\);","{const d=b*(X-19)*.8;poly(c,[[-3.4-d,60],[3.4-d,60],[5,130],[-5,130]],M)}"),
 # la même, la nuit, pendue ou flottante
 (r"const X=b\*\(RI-21\),Y=BY\+7-Math\.abs\(b\)\*2,a=-b\*\.36;","b*="+REPOS+";const X=b*(RI-21),Y=BY-1,a=-Math.atan2(X,100);"),
 # celle de la salle de l'Umbryn
 (r"c\.translate\(-52\*el\*ph-\(1-el\)\*a\*60,48\);piece\(c,'M-2\.6 44L2\.6 44L3\.6 62L-3\.6 62Z',\.3,\{r:'fer',w:1\}\);",
  "{const bx=-52*el*ph-(1-el)*a*60;c.translate(bx,47);c.save();c.translate(0,69);c.rotate(-Math.atan2(bx,90));c.translate(0,-69);piece(c,'M-2.6 40L2.6 40L3.6 62L-3.6 62Z',.3,{r:'fer',w:1});c.restore()}"),
 # la lanterne à la ceinture : un passant de cuir cousu sur la ceinture, bouclé de laiton ; l'anse est prise dans son pli
 (r"(const z=V\(26,13-34\*[^;]*\);)lanterne\(c,z\[0\],z\[1\],\.86,(\.25\+\.75\*lt,'VII',\{[^}]*\})\)(?!;\{c\.save)",
  r"\1lanterne(c,z[0]-5,z[1],.86,\2);{c.save();c.translate(z[0]-5,z[1]-2);piece(c,'M-3.4 -15L3.6 -15.4L3.8 .6Q0 3.2 -3.6 .6Z',.42,{r:'corne',w:1.6});piece(c,'M-4.8 -10L4.8 -10L4.8 -4.4L-4.8 -4.4Z',.56,{r:'or7',w:1.2});c.fillStyle=T('corne',.12);c.fillRect(-2.4,-8.4,4.8,2.4);c.restore()}"),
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
