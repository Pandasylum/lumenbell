#!/usr/bin/env python3
"""C7 : fabrique les dessins du Premier et des trois parties de l'Umbryn d'après leurs planches validées, et le kit qu'ils partagent, écrit une seule fois.
Usage : ACORN=<dossier de node_modules/acorn> python3 tools/c7_kit.py [--cuire]
Chaque outil (c7_premier.py, c7_umbryn.py, c7_umbryn2.py, c7_umbryn3.py) assemble sa planche et y pose ses crochets : bruts(). c7_kit.js en tire le kit et ne garde du reste que ce qui sert. Écrit 10-kit7.js, 11-premier.js, 13-umbryn.js, 14-umbryn2.js et 14-umbryn-final.js.
C7K_ fabrique un exemplaire neuf du kit : chaque dessin a le sien, rien ne passe d'une partie à l'autre. Il reçoit ce qui change de l'un à l'autre : toile_, calque_, vu_ (le suivi des images du final), guide_ (où l'esprit est suivi), FERME_ (le puits est scellé), LARGE_ (ce qu'un éclair couvre), VOILE_ (la force de l'éclair d'un choc).
Ne pas retoucher ces fichiers à la main : changer la planche ou un crochet, puis relancer."""
import re,sys,subprocess
sys.dont_write_bytecode=True
import c7_premier as P,c7_umbryn as U,c7_umbryn2 as D,c7_umbryn3 as F
from c7_premier import R,C7,T,un
from c7_attaches import attaches
from c7_commun import commun
P2,P3='docs/planches/src-c7-p2','docs/planches/src-c7-p3';J=C7/'src/js'
OUTILS="{toile_:()=>document.createElement('canvas'),calque_:(...a)=>LB.cacheLayer(...a),vu_:e=>e,guide_:f=>LB.esprit.guide(f),FERME_:%d,LARGE_:[-190,-160,1340,740],VOILE_:%s}"
DESSINS={'P':(P,'11-premier','C7P','le Premier et le sommet : ses gestes, son manteau, ses quatre sorts, ses rages','c7_premier.py',P2,OUTILS%(1,'.2')),
 'U':(U,'13-umbryn','C7U',"l'Umbryn, première partie : le Premier pris dans ses fils, leurs six sorts",'c7_umbryn.py',P3,OUTILS%(0,'.2')),
 'D':(D,'14-umbryn2','C7D',"l'Umbryn, deuxième partie : le Premier à nos côtés, ses sept sorts, les bêtes des tours perdues",'c7_umbryn2.py',P3,OUTILS%(0,'.05')),
 'F':(F,'14-umbryn-final','C7F',"l'Umbryn, troisième partie : les huit attaques, puis le choix",'c7_umbryn3.py',P3,"{toile_,calque_,vu_,guide_:f=>{P_.guide=f},FERME_:0,LARGE_:[-420,-300,1900,1100],VOILE_:.2}")}
def titre(t,o,p):return f"/* ---------- {t} ----------\n   Fabriqué par tools/{o} d'après les planches validées ({p}), ne pas retoucher ici. */\n"
# la chaîne des planches est remplacée par la pièce commune (LB.chaine), et la grande chaîne des rages se peint de près
def commune(js):
    js=re.sub(r"function chaine\(c,L,s,n,v\)\{v=v\|\|\.45;.*",lambda m:"function chaine(c,L,s,n,v){const K=LB.chaine(T);return K.fil(c,K.pts(L,40),s*1.15,v||.45)}",js)
    return attaches(js).replace("fil(c,P,13,.4,GY);","fil(c,P,13,.52,{pres:1,sol:GY+9});")
def main():
    for k,(m,*_) in DESSINS.items():
        haut,bas,rac=m.bruts()
        for n,s in (('haut',haut),('bas',bas)):
            s=s.replace('fillRect(-190,-160,1340,740)','fillRect(...LARGE_)').replace('.05*(q.ec==null','VOILE_*(q.ec==null').replace('.2*(q.ec==null','VOILE_*(q.ec==null')
            if n=='haut':s=commun(s,'bras','coeur','coupe')  # les pièces partagées avec le Chapitre VI : lues dans shared/
            if n=='bas':s=s.replace('const GU=(()=>','const GUEULE_=(()=>').replace('gueule:GU}','gueule:GUEULE_}');s=re.sub(r'\bGU\b','GU_.v',s);s=un(s,'let GU_.v=null;','const GU_={v:null};')# le guide de l'esprit : un état que le kit et le dessin écrivent tous deux
            if k!='P':s=s.replace('24*Sn(PI*w(u,h-.42,h+.1)),BL.slice(1),.55,18','40*Sn(PI*w(u,h-.42,h+.1)),BL.slice(1),.9,18')  # la traînée de la hallebarde n'a été affinée que chez le Premier (a00ea30b) : la version de l'Umbryn ne se peint jamais (vérifié en jeu), elle est gardée telle quelle pour que l'outil redonne le fichier en place
            (T/f'{k}.{n}.js').write_text(s,encoding='utf-8')
        (T/f'{k}.rac').write_text(','.join(rac),encoding='utf-8')
    subprocess.run(['node',R/'tools/c7_kit.js',T,T/'',','.join(DESSINS)],check=True)
    for k,(m,f,o,t,s,p,x) in DESSINS.items():
        js=(T/f'{k}.js').read_text(encoding='utf-8');v=[n for n in ('FERME_','LARGE_','VOILE_') if n in js]
        js=un(js,'const K_=C7K_(/*OUTILS*/,','const O_='+x+',{'+','.join(v)+'}=O_,K_=C7K_(O_,' if v else 'const K_=C7K_('+x+',')
        (J/(f+'.js')).write_text(titre(t,s,p)+f"const {o}=(()=>{{'use strict';\n{commune(js)}return P_}})();\n",encoding='utf-8')
    F.finit(J/'14-umbryn-final.js')
    k=(T/'kit.js').read_text(encoding='utf-8').replace("document.createElement('canvas')","toile_()").replace("LB.cacheLayer(","calque_(").replace('{k:kM(k)});L._b=','{k:kM(k),garde:1});L._b=').replace("ESP.guide(","guide_(").replace("'#ffe066'","LB.WATCHER_T.lantern.idle")
    # la chaîne vue de près : chaque maillon peint une fois par inclinaison, puis reposé (LB.chaine, cuit)
    for a_,b_ in [('fer=pr?CH6.ferP:CH6.ferL,w=s*.34;', 'fer=pr?CH6.cuit(s):CH6.ferL,w=s*.34;'), ('const {fer:ferL,ferP,face}=LB.chaine(T);', 'const {fer:ferL,ferP,face,cuit}=LB.chaine(T);'), ('return{ferL,ferP,face,champ,', 'return{ferL,ferP,cuit,face,champ,')]+[('.attache(c,0,1.2,5.2,.5);', '.attache(c,0,1.2,5.2,.5,1);'), ('const caillou=(c,x,y,z,a,v,i)=>{const r=rn(i*13+5),n=5+i%3,L=[];', "/* une pierre qui flotte tourne avec sa lumière : taillée une fois, puis reposée */const CAIL7={},caillou=(c,x,y,z,a,v,i)=>{const e=z*1.4+1,k=i+'/'+z.toFixed(2);c.save();c.translate(x,y);c.rotate(a);c.drawImage(CAIL7[k]||(CAIL7[k]=calque_(2*e,2*e,g=>{g.translate(e,e);caillou0(g,0,0,z,0,v,i)},{k:1.5*LB.dpr})),-e,-e,2*e,2*e);c.restore()},caillou0=(c,x,y,z,a,v,i)=>{const r=rn(i*13+5),n=5+i%3,L=[];")]:k=un(k,a_,b_)
    S=J/'10-kit7.js';S.write_text(titre("le kit du sommet : matières, corps, décor et sorts que le Premier et l'Umbryn partagent",'c7_kit.py',P2+', '+P3)+"const C7K_=(O_,SANS_)=>{\nconst {toile_,calque_,vu_,guide_,FERME_,LARGE_,VOILE_}=O_;\n"+commune(k)+"\n};\n",encoding='utf-8')
    subprocess.run(['node',R/'tools/c7_vues.js',S],check=True)
    for f in [S]+[J/(d[1]+'.js') for d in DESSINS.values()]:print(f.name,f.stat().st_size)
    subprocess.run(['node',R/'tools/c7_doublons.js'],check=True)  # ce que les fichiers du chapitre répètent : une seule copie, dans 09-pieces7.js
if __name__=='__main__':main()
