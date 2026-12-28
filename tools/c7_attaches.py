#!/usr/bin/env python3
"""C7 : les attaches communes à la place de celles des planches : l'anse des lanternes (LB.anse), le battant centré sous la cloche, la lanterne du Premier prise dans un passant de sa ceinture, la même grande cloche dans les deux phases.
Appelé par c7_kit.py et c7_films.py. Seul : python3 tools/c7_attaches.py les pose dans tous les fichiers fabriqués du chapitre ; relancé, il ne change plus rien."""
import re,pathlib
J=pathlib.Path(__file__).resolve().parents[1]/'chapters/ch7-the-first-bell/src/js'
FICHIERS=('10-kit7','10-montee','11-premier','13-umbryn','14-umbryn2','14-umbryn-final','62-films-dessin')
R=[
 # lanterne de l'ordre
 (r"c\.strokeStyle=T\('laiton',\.6\);c\.lineWidth=1\.9;c\.beginPath\(\);c\.arc\(0,-30,3\.6,0,TAU\);c\.stroke\(\);",
  "LB.anse(c,LB.chaine.de(T('laiton',.42),T('laiton',.92)),8.6,-11.6,-33.4,2,.55);"),
 # l'anneau de fer de la ceinture du Premier : retiré (Kevin, 28 déc. 2026 : « l'anneau en métal sur sa ceinture non »)
 (r"\n  /\* anneau du serment[^\n]*?c\.arc\(18,8,5\.500,0,TAU\);c\.stroke\(\)\}",""),
 # le battant : un seul dessin (LB.battant), pendu dans la cloche, derrière le bord proche
 # la grande cloche du sommet
 (r"/\* battant : tige forgée, boule, bout \*/c\.save\(\);/\* tout ce qui remonte.*?c\.ellipse\(-6,132,3\.4,2\.3,-\.6,0,TAU\);c\.fill\(\);c\.restore\(\);",
  "/* battant */LB.battant(c,T,b,Y,X-2,h-1,.82,.25);"),
 # la même, la nuit, pendue ou flottante
 (r"const battant=\(c,b,o\)=>\{const X=b\*\(RI-21\).*?c\.stroke\(\)\}\}c\.restore\(\)\};","const battant=(c,b,o)=>LB.battant(c,T,b,BY,RI,RI*EL,1,o);"),
 # celle de la salle de l'Umbryn
 (r"c\.save\(\);c\.beginPath\(\);c\.ellipse\(0,117,66,11,0,Math\.PI,TAU\);c\.lineTo\(66,170\);.{0,520}?84Z',\.36,\{r:'fer',w:1\}\);c\.restore\(\);",
  "LB.battant(c,T,(-52*el*ph-(1-el)*a*60)/57,117,65,9.5,.5,.6);"),
 # la lanterne à la ceinture : un passant de cuir cousu sur la ceinture, bouclé de laiton ; l'anse est prise dans son pli
 (r"(const z=V\(26,13-34\*[^;]*\);)lanterne\(c,z\[0\],z\[1\],\.86,(\.25\+\.75\*lt,'VII',\{[^}]*\})\)(?!;\{c\.save)",
  r"\1lanterne(c,z[0]-5,z[1],.86,\2);{c.save();c.translate(z[0]-5,z[1]-2);piece(c,'M-3.4 -15L3.6 -15.4L3.8 .6Q0 3.2 -3.6 .6Z',.42,{r:'corne',w:1.6});piece(c,'M-4.8 -10L4.8 -10L4.8 -4.4L-4.8 -4.4Z',.56,{r:'or7',w:1.2});c.fillStyle=T('corne',.12);c.fillRect(-2.4,-8.4,4.8,2.4);c.restore()}"),
 # une seule grande cloche partout (Kevin, 28 déc. 2026 : « c'est pas la même cloche en combat ? ») : la phase II prend celle de la phase III (CL7), pendue à la même place, même branle, mêmes frappes
 (r"(C7K_\(O_,\['S7','UM','LI','SL','VIF','FIN',)'CL7',",r"\1"),
 (r"const \{(K6,D6,K7,(?:(?!CL7)[^}])*)\}=K_;",r"const {\1,CL7}=K_;"),
 (r"(?<!CL7\.cloche;\n)(const APPELS=\(\)=>\[EA\.combat,EA\.peint,)",r"SL.cloche=CL7.cloche;\n\1"),
 (r"(versFond,versMil),rendsP,",r"\1,CL7,rendsP,"),
 # la grande cloche nette de près (28 déc. 2026) : cuite 1,2 fois plus fin, bords passés une seule fois, filet de lune fondu aux deux bouts
 (r"const cadre=f=>cale\(290,300,145,34,f,2\.4\);",
  "const cadre=f=>{const z=1.2,L=cale(290*z,300*z,145*z,34*z,c=>{c.scale(z,z);f(c)},2.4);L._b=[-145,-34,290,300];return L};"),
 (r"(const robe=\(c,L,f\)=>\{const N=104.*?ramp\(L,f\(m,y,\[Sn\(m\)/l,-pe/l,Cs\(m\)/l\]\)\)\)\})\}\};",
  r"\1}\n /* le contour, repris d'un seul trait : les pavés se recouvrent et le crénelaient */const r=R1(214),X=Y=>{let m=0;for(let y=Y;y<=214;y++){const q=R1(y),d=(y-Y)/(RO(y)*q);if(d<1)m=Math.max(m,q*Math.sqrt(1-d*d))}return m};c.save();c.globalCompositeOperation='destination-in';c.beginPath();c.moveTo(-145,6);c.lineTo(-145,-34);c.lineTo(145,-34);c.lineTo(145,6);for(let y=6;y<214;y+=2)c.lineTo(X(y),y);c.ellipse(0,214,r,r*RO(214),0,0,PI,true);for(let y=212;y>=6;y-=2)c.lineTo(-X(y),y);c.fill();c.restore()};"),
 (r"const bouche=\(c,tr,fd,bl\)=>\{(for\(let i=0;i<120;i\+\+\)\{const a=i\*TAU/120,b=a\+TAU/120\+)\.02(,q=[^\n]*?)q\(RL_,a\),q\(RL_,b\),q\(RI-2,b\),q\(RI-2,a\)\],tr\(\(a\+b\)/2\)\)\}\n  c\.save\(\);c\.beginPath\(\);ovale\(c,RI,RI\*EL,BY\);c\.clip\(\);([^\n]*?)if\(bl\)bl\(c\);c\.restore\(\)\};",
  r"const bouche=(c,tr,fd,bl)=>{c.save();c.beginPath();ovale(c,RI+1,(RI+1)*EL,BY);c.clip();\3if(bl)bl(c);c.restore();\n  /* la lèvre par-dessus, découpée une fois */c.save();c.beginPath();ovale(c,RL_,RL_*EL,BY);c.closePath();c.moveTo(RI,BY);ovale(c,RI,RI*EL,BY);c.clip('evenodd');\1.02\2q(RL_+3,a),q(RL_+3,b),q(RI-3,b),q(RI-3,a)],tr((a+b)/2))}c.restore()};"),
 (r"c\.strokeStyle=`rgba\(\$\{fil\},\.6\)`;c\.lineWidth=1\.6;c\.beginPath\(\);ovale\(c,RI-1,\(RI-1\)\*EL,BY,\.1,1\.5\);c\.stroke\(\)",
  "c.strokeStyle=lg(c,0,0,RI,0,[0,.5,.8,1].map((x,i)=>[x,`rgba(${fil},${i%3?.6:0})`]));c.lineWidth=1.6;c.beginPath();ovale(c,RI-1,(RI-1)*EL,BY,.02,1.57);c.stroke()"),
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
