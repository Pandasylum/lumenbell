#!/usr/bin/env python3
"""C7, phase III, partie 2 : porte dans le jeu l'Umbryn blessée et le Premier à nos côtés (docs/planches/src-c7-p3, partie 2), sans les recopier à la main.
Usage : ACORN=<dossier de node_modules/acorn> python3 tools/c7_umbryn2.py
Même recette que tools/c7_umbryn.py : la planche est assemblée (build.py 2), tools/c7_arbre.js n'en garde que ce que le combat appelle, et chapters/ch7-the-first-bell/src/js/14-umbryn2.js est écrit (objet C7D). Les images sont celles de la partie 1.
Ne pas retoucher ce fichier à la main : changer la planche ou un crochet d'ici, puis relancer."""
import sys,subprocess,importlib.util
sys.dont_write_bytecode=True
import c7_premier as P2_,c7_umbryn as P1_
from c7_premier import R,C7,T,un
P3=R/'docs/planches/src-c7-p3'
RACINES='SORTS,SL,MA,EA,IMP_,PR,ARM,corps,premier,choc,poudre,lache,piste,w,sm,B0,AV0,AR0,GY,HX,PX,GARDE,RD,BLC,CLB,SAUT,EC,CL_,sol,RET,HACHE,acheve,regle,US_,UM,CL7,HIT,droit,lieu2,corps2,A2,X2,px2,rendsD,pantin,RAGES,UF,CE,APPELS'.split(',')
def main():
    sys.path.insert(0,str(P3));sp=importlib.util.spec_from_file_location('c7p3',P3/'build.py');B=importlib.util.module_from_spec(sp);sp.loader.exec_module(B);B.G2=B.B['C']['geants'].js
    js=B.script(2)
    a="LB.lang.cur='fr';LB.motion={reduced:()=>false};LB.DA_T.max=80;LB.dpr=2;LB.contre.tient=()=>null;LB.access=Object.assign({T:{},get:()=>false},LB.access||{});\n"
    js=js[js.index(a)+len(a):];m="\nconst US={};const C7=(()=>{\n";j=js.index(m)
    haut=js[:j]+'\nconst US={};\n';bas=js[j+len(m):]
    # ---------- ce que la planche garde pour elle : ses plans, l'ancienne version des quatre armes, les rages de la partie 1 ----------
    i=bas.index("const PLANS=[...S2.map(");i=bas.rindex("\nconst S2=[",0,i);bas=bas[:i]+"\n"
    bas=un(bas,"Object.assign(SORTS,{mainB2,nuee2,tetes2,ancre2,plume2,masse2,dragon2});","Object.assign(SORTS,{mainB2,nuee2,tetes2});")
    bas=un(bas,"Object.assign(SORTS,{nuitS,vagS});","");bas=un(bas,"Object.assign(SORTS,{criS,voleeS,cerneS});","Object.assign(SORTS,{cerneS});")
    # ---------- les étapes des phases II et III, partie 1 ----------
    # les ombres de géants ne servent qu'à l'ancienne version des quatre armes, gardée dans la planche
    i=haut.index(B.G2(B.rd)[:400]);k=haut.index("const FIN=(()=>{",i);haut=haut[:i]+haut[k:]
    i=bas.index("function ombreG(c,k,u,X,g,ca,ho)");bas=bas[:i]+"function sansG(){return null}\n"+bas[bas.index("/* plusieurs coups de suite",i):].replace("ombreG(","sansG(")
    # de la forme finale, elle prend ce que la partie 1 en prend, trois détails de peau, et la voûte qui s'ouvre : son ciel (celui du décor cuit) et ses pans de pierre, taillés dans la salle cuite la première fois qu'ils tombent
    haut=P1_.finale(haut);U_=R/'docs/planches/src-umbryn';um=(U_/'umbryn.js').read_text(encoding='utf-8').split('\n');l=lambda k:next(x for x in um if x.startswith('const '+k+'='))
    db=(U_/'debris.js').read_text(encoding='utf-8');db=db[db.index("const DB=(()=>{"):]
    for a,b in (("/* ---------- éclats","/* ---------- pans de mur"),("/* ---------- la ronde","return{roc,")):db=db[:db.index(a)]+db[db.index(b):]
    db=un(un(db,"SL.met(c,SL.Q.bati)","c.drawImage(SL.C,-AI,-140,1300,680)"),"return{roc,loin,gros,pres,dessine,Q,init(){","return{dessine,Q,rends(){for(const k in Q){for(const f of ['av','ar'])if(Q[k][f])LB.mem.zero(Q[k][f].L);delete Q[k]}},init(){if(Q.a)return;")
    haut=un(haut,",CO:{Q},init(){",",CO:{Q,ciel(c,t,o,k){c.fillStyle='#070a22';c.fillRect(-AI,-300,1300,162);c.drawImage(SL.C0,-AI,-140,1300,680);c.fillStyle=`rgba(7,8,26,${k})`;c.fillRect(-AI,-300,1300,840)}},DB,avec(f){DB.init();const g=K6.R.nuit;K6.R.nuit=this.NU;try{f()}finally{K6.R.nuit=g}},UM:{fus,ride,pores,perle},init(){")
    i=haut.index("const FIN=(()=>{");k=haut.index("\nreturn{NU:",i);haut=haut[:k]+'\n'+'\n'.join(map(l,('ride','pores','perle')))+'\nconst AI=170;\n'+db.rstrip()+haut[k:]
    haut=P2_.sommet(haut,0);bas=P2_.direct(P1_.adapte(bas));haut,bas=P2_.calques(haut,bas)
    bas=un(bas,"FIN.plans&&initF();","initF();")
    # la pose du Premier : penché, il garde les yeux sur elle (planche, B2.pantin)
    bas+="\nconst pantin=P=>droit(P);"
    # ses toiles de travail (greffe.js) se rendent avec le reste
    bas+="\nconst rendsD=()=>{rendsP();US_.rendT();FIN.DB.rends();for(const L of [FG,RB,Object.values(GM.LAY)])for(const e of L)LB.mem.zero(e)};"
    bas+="\nconst APPELS=()=>[EA.combat,MA.monter,SL.init,SL.rends,SL.cam,SL.decor,SL.avant,PR.init,ARM.init,CL7.init,IMP_.dos,IMP_.dev,IMP_.cam,IMP_.vent,IMP_.secousse,IMP_.sons,US_.init,US_.etat,US_.lieu,US_.mart,US_.rendT,US_.garde,US_.silhouette,US_.BOU,UM.doigts,UM.LIB];"
    (T/'b.js').write_text(bas,encoding='utf-8')
    subprocess.run(['node',R/'tools/c7_arbre.js','--bloc',T/'b.js',T/'b2.js',','.join(RACINES)],check=True)
    js="const P_={};\n"+haut+"{\n"+(T/'b2.js').read_text(encoding='utf-8')+"\nObject.assign(P_,{"+','.join(RACINES)+"});}\n"
    out=T/'brut.js';out.write_text(js,encoding='utf-8');print('réuni :',len(js))
    subprocess.run(['node',R/'tools/c7_arbre.js','--objet','C7D','--titre',"l'Umbryn, deuxième partie : le Premier à nos côtés, ses sept sorts, les bêtes des tours perdues",'--source','tools/c7_umbryn2.py','--planche','docs/planches/src-c7-p3',out,C7/'src/js/14-umbryn2.js','P_'],check=True)
if __name__=='__main__':main()
