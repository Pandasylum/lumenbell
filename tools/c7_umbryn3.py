#!/usr/bin/env python3
"""C7, phase III, troisième partie : porte dans le jeu les huit attaques et le choix (docs/planches/src-c7-p3, partie3.js), sans les recopier à la main.
Usage : ACORN=<dossier de node_modules/acorn> python3 tools/c7_umbryn3.py
La planche est assemblée (build.py), tools/c7_arbre.js n'en garde que ce que le final appelle, et chapters/ch7-the-first-bell/src/js/14-umbryn-final.js est écrit.
C7F_() fabrique un exemplaire neuf du dessin : tous ses calques sont suivis (toile) et rendus d'un coup en quittant la partie (rendsF), rien ne survit d'une partie à l'autre.
Ne pas retoucher ce fichier à la main : changer la planche ou un crochet d'ici, puis relancer."""
import sys,subprocess,importlib.util
sys.dont_write_bytecode=True
from c7_premier import R,C7,T,un
P3=R/'docs/planches/src-c7-p3'
RACINES='FINAL,initF,GARDE,RD,HX,GY,SAUT,w,sm'.split(',')
def main():
    sys.path.insert(0,str(P3));sp=importlib.util.spec_from_file_location('c7p3',P3/'build.py');B=importlib.util.module_from_spec(sp);sp.loader.exec_module(B)
    js=B.script(3)
    a="LB.lang.cur='fr';LB.motion={reduced:()=>false};LB.DA_T.max=80;LB.dpr=2;LB.contre.tient=()=>null;LB.access=Object.assign({T:{},get:()=>false},LB.access||{});\n"
    js=js[js.index(a)+len(a):];m="\nconst US={};const C7=(()=>{\n";j=js.index(m)
    haut=js[:j]+'\nconst US={};\n';bas=js[j+len(m):];bas=bas[:bas.index("const plan1=m=>")]
    # au rayon ultime, les six gardiens sont des esprits (E7) : les géants des autres chapitres, un million de lettres, ne viennent plus
    bas=un(bas,"const L=k<6?GO.L[k]:{B:[-190,-330,250,30],s:1}","const L={B:[-190,-330,250,30],s:1}");bas=un(bas,"if(k<6){let P=L.p(z?.05:-9);if(k===5)P={...P,a1:z?.95:1.3,a2:z?.9:1.25,hx:z?-150:-96,hy:z?-330:-366,ha:z?-.1:.06,g:z?.7:.12};L.f(g,P,2,z?.05:null)}else premier0(g)","premier0(g)")
    bas=un(bas,"(k<6?GO.L[k].h*GO.L[k].s:300)","300")
    # les phrases du choix viennent des textes du jeu (70-texts.js)
    i=bas.index("const CHOIX=");j=bas.index("\n",i);import re as re_
    bas=bas[:i]+re_.sub(r"""\[('[^']*'|"[^"]*"),('[^']*'|"[^"]*"),""",'["","",',bas[i:j])+bas[j:]
    # cuit pièce par pièce, une par image, dans le noir
    bas+="\nconst initF_=[()=>PO.init(),()=>PR.init(),()=>{ARM.init();K6.R.nuit=NB},()=>US_.init()];"
    bas+="\nconst FINAL={A:[A1,A2,A3,A4,A5,A6,A7,A8],A9,DIRECT,CHOIX,choc,scene:(A,m)=>P3.scene(A,m),sons:F=>IMP_.sons(F)},initF=initF_;"
    # l'éclat de la cloche couvre aussi les bords d'un écran large, quand la vue recule
    e_="g.addColorStop(1,'rgba(226,232,255,0)');c.fillStyle=g;c.fillRect(-170,-140,1300,680)"
    haut=haut.replace(e_,e_.replace('-170,-140,1300,680','-420,-300,1900,1100'));bas=bas.replace(e_,e_.replace('-170,-140,1300,680','-420,-300,1900,1100'))
    for t_ in ("*Math.sin(t*7))})`;c.fillRect(",):
        haut=haut.replace(t_+'-170,-140,1300,680',t_+'-420,-300,1900,1100');bas=bas.replace(t_+'-170,-140,1300,680',t_+'-420,-300,1900,1100')
    haut=haut.replace('fillRect(-190,-160,1340,740)','fillRect(-420,-300,1900,1100)');bas=bas.replace('fillRect(-190,-160,1340,740)','fillRect(-420,-300,1900,1100)')
    haut=haut.replace('fillRect(-300,-300,1600,1100)','fillRect(-420,-300,1900,1100)');bas=bas.replace('fillRect(-300,-300,1600,1100)','fillRect(-420,-300,1900,1100)')
    # les cailloux qui dérivent (un quart des traits de l'image) : chacun est gardé en image et ne se repeint que quand il a tourné, une dizaine de fois par seconde ; il se déplace à chaque image
    r='function roc(c,x,y,z,a,i,som){';ou='haut' if r in haut else 'bas';src=un(haut if ou=='haut' else bas,r,'''const ROC={};function roc(c,x,y,z,a,i,som){const m=c.getTransform(),q=Math.min(3,Math.hypot(m.a,m.b)),n=i+(som?'s':'')+(z>6?'g':'p'),R=1.9*z+2,W=Math.ceil(2*R*q),o=ROC[n]||(ROC[n]={e:document.createElement('canvas')});
  if(o.a==null||Math.abs(a-o.a)>(z>9?.1:.2)||Math.abs(z-o.z)>.05*z||o.q!==q||Math.abs(x-o.x)>40){if(o.e.width<W)o.e.width=o.e.height=W;const g=o.e.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,o.e.width,o.e.width);g.setTransform(q,0,0,q,R*q-x*q,R*q-y*q);roc_(g,x,y,z,a,i,som);Object.assign(o,{a,z,q,x,R,W})}
  const k=z/o.z,r=o.R*k;c.drawImage(o.e,0,0,o.W,o.W,x-r,y-r,2*r*o.W/(2*o.R*q),2*r*o.W/(2*o.R*q))}
function roc_(c,x,y,z,a,i,som){''')
    if ou=='haut':haut=src
    else:bas=src
    (T/'b.js').write_text(bas,encoding='utf-8')
    subprocess.run(['node',R/'tools/c7_arbre.js','--bloc',T/'b.js',T/'b2.js',','.join(RACINES)],check=True)
    js="const P_={};\n"+haut+"{\n"+(T/'b2.js').read_text(encoding='utf-8')+"\nObject.assign(P_,{"+','.join(RACINES)+"});}\n"
    out=T/'brut.js';out.write_text(js,encoding='utf-8');print('réuni :',len(js))
    S=C7/'src/js/14-umbryn-final.js'
    subprocess.run(['node',R/'tools/c7_arbre.js','--objet','C7F','--titre',"l'Umbryn, troisième partie : les huit attaques, puis le choix",'--source','tools/c7_umbryn3.py','--planche','docs/planches/src-c7-p3',out,S,'P_'],check=True)
    # un exemplaire par partie jouée : une fabrique, et chaque calque passe par la liste TOILES
    s=S.read_text(encoding='utf-8');s=un(s,"const C7F=(()=>{'use strict';","const C7F_=TOILES=>{'use strict';const toile_=()=>{const e=document.createElement('canvas');TOILES.push(e);return e},calque_=(w,h,f,o)=>{const e=LB.cacheLayer(w,h,f,Object.assign({},o,{jet:true}));TOILES.push(e);return e};")
    assert s.endswith("\nreturn P_})();\n"),s[-40:]
    s=s[:-len("})();\n")]+"};\n";i=s.index("calque_=(w,h,f,o)");i=s.index("return e};",i)+10
    s=s[:i]+s[i:].replace("document.createElement('canvas')","toile_()").replace("LB.cacheLayer(","calque_(").replace("'#ffe066'","LB.WATCHER_T.lantern.idle");s=un(s,"ESP.guide(","(f=>{P_.guide=f})(");S.write_text(s,encoding='utf-8')
    print(S.stat().st_size)
if __name__=='__main__':main()
