#!/usr/bin/env python3
"""C7, phase III, partie 2 : porte dans le jeu l'Umbryn blessée et le Premier à nos côtés (docs/planches/src-c7-p3, partie 2), sans les recopier à la main.
Usage : ACORN=<dossier de node_modules/acorn> python3 tools/c7_kit.py
Même recette que tools/c7_umbryn.py : bruts() assemble la planche (build.py 2) et y pose ses crochets, c7_kit.py écrit chapters/ch7-the-first-bell/src/js/14-umbryn2.js (objet C7D). Les images sont celles de la partie 1.
Ne pas retoucher ce fichier à la main : changer la planche ou un crochet d'ici, puis relancer."""
import sys,subprocess,importlib.util
sys.dont_write_bytecode=True
import c7_premier as P2_,c7_umbryn as P1_
from c7_premier import R,C7,T,un
P3=R/'docs/planches/src-c7-p3'
RACINES='SORTS,SL,MA,EA,IMP_,PR,ARM,corps,premier,choc,poudre,lache,piste,w,sm,B0,AV0,AR0,GY,HX,PX,GARDE,RD,BLC,CLB,SAUT,EC,CL_,sol,RET,HACHE,acheve,regle,US_,UM,CL7,HIT,droit,lieu2,corps2,A2,X2,px2,rendsD,pantin,RAGES,UF,CE,APPELS,N2'.split(',')
def bruts():
    sys.path.insert(0,str(P3));sp=importlib.util.spec_from_file_location('c7p3',P3/'build.py');B=importlib.util.module_from_spec(sp);sp.loader.exec_module(B);B.G2=B.B['C']['geants'].js
    js=B.script(2)
    a="LB.lang.cur='fr';LB.motion={reduced:()=>false};LB.DA_T.max=80;LB.dpr=2;LB.contre.tient=()=>null;LB.access=Object.assign({T:{},get:()=>false},LB.access||{});\n"
    js=js[js.index(a)+len(a):];m="\nconst US={};const C7=(()=>{\n";j=js.index(m)
    haut=js[:j]+'\nconst US={};\n';bas=js[j+len(m):]
    # ---------- ce que la planche garde pour elle : ses plans, l'ancienne version des quatre armes, les rages de la partie 1 ----------
    i=bas.index("const PLANS=[...S2.map(");i=bas.rindex("\nconst S2=[",0,i);bas=bas[:i]+"\n"
    bas=un(bas,"Object.assign(SORTS,{mainB2,nuee2,tetes2,ancre2,plume2,masse2,dragon2});","Object.assign(SORTS,{mainB2,nuee2,tetes2});")
    bas=un(bas,"Object.assign(SORTS,{nuitS,vagS});","");bas=un(bas,"Object.assign(SORTS,{criS,voleeS,cerneS});","Object.assign(SORTS,{cerneS});")
    # en Facile la nuée ne garde que deux câbles (42-facile.js) : rien ne doit en supposer trois
    bas=un(bas,"N2.h[2]+.5,N2.h[2]+.95","N2.h[N2.h.length-1]+.5,N2.h[N2.h.length-1]+.95")
    bas=un(bas,"X.F._fn=[0,1,2].map(i=>{const K=cab2({...X,g:Math.min(g,h)},N2.h[2]+","X.F._fn=N2.h.map((_,i)=>{const K=cab2({...X,g:Math.min(g,h)},N2.h[N2.h.length-1]+")
    # la nuit qui tombe passe devant le Premier en fondu, et non d'une image à l'autre (tests/sauts.js)
    bas=un(bas,' if(k<=.5){US_.surLui(c,1,h=>{const c0=c;c=h;colonne_();c=c0});return}\n',' if(k<=.5){const av=X.F._kb==null?1:sm(w(X.t-X.F._kb,0,.2));if(av>0){c.save();c.globalAlpha*=av;US_.surLui(c,1,h=>{const c0=c;c=h;colonne_();c=c0});c.restore()}return}\n')
    bas=un(bas,'if(k<=.5)X.F._tb=X.t;else colonne_();',"if(k<=.5){/* quand le dôme cède, elle passe de derrière lui à devant lui : en fondu, le Premier ne disparaît pas d'une image à l'autre */X.F._tb=X.t;if(X.F._kb==null||X.t<X.F._kb)X.F._kb=X.t;if(X.t<X.F._kb+.2)colonne_()}else{X.F._kb=null;colonne_()}")
    # ---------- les étapes des phases II et III, partie 1 ----------
    # les ombres de géants ne servent qu'à l'ancienne version des quatre armes, gardée dans la planche
    i=haut.index(B.G2(B.rd)[:400]);k=haut.index("const FIN=(()=>{",i);haut=haut[:i]+haut[k:]
    i=bas.index("function ombreG(c,k,u,X,g,ca,ho)");bas=bas[:i]+"function sansG(){return null}\n"+bas[bas.index("/* plusieurs coups de suite",i):].replace("ombreG(","sansG(")
    # la forme finale : c7_umbryn.py, finale
    haut=P1_.finale(haut)
    haut=P2_.sommet(haut);bas=P1_.monte(P2_.direct(P1_.adapte(bas)));haut,bas=P2_.calques(haut,bas)
    # la pose du Premier : penché, il garde les yeux sur elle (planche, B2.pantin)
    bas+="\nconst pantin=P=>droit(P);"
    # ses toiles de travail (greffe.js) se rendent avec le reste
    bas+="\nconst rendsD=()=>{rendsP();US_.rendT();FIN.DB.rends();for(const L of [FG,RB,Object.values(GM.LAY)])for(const e of L)LB.mem.zero(e)};"
    bas+="\nconst APPELS=()=>[EA.combat,MA.monter,SL.init,SL.rends,SL.cam,SL.decor,SL.avant,PR.init,ARM.init,CL7.init,IMP_.dos,IMP_.dev,IMP_.cam,IMP_.vent,IMP_.secousse,IMP_.sons,US_.init,US_.etat,US_.lieu,US_.mart,US_.rendT,US_.garde,US_.silhouette,US_.BOU,UM.doigts,UM.LIB];"
    return haut,bas,RACINES
if __name__=='__main__':import c7_kit;c7_kit.main()
