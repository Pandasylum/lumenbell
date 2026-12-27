#!/usr/bin/env python3
"""C7, phase III : porte dans le jeu l'Umbryn et le Premier pris dans ses fils (docs/planches/src-c7-p3, partie 1), sans les recopier à la main.
Usage : ACORN=<dossier de node_modules/acorn> python3 tools/c7_umbryn.py [--cuire]
Même recette que tools/c7_premier.py, dont il reprend les étapes : la planche est assemblée (build.py), tools/c7_arbre.js n'en garde que ce que le combat appelle, et chapters/ch7-the-first-bell/src/js/13-umbryn.js est écrit. --cuire peint aussi la salle au puits ouvert (images/10.webp) ; le ciel et les pièces qui bougent sont ceux de la phase II.
Ne pas retoucher ce fichier à la main : changer la planche ou un crochet d'ici, puis relancer. Les rages et l'ultime de la partie 1 sont dans la planche, pas encore ici (HORS)."""
import sys,json,subprocess,importlib.util,re
sys.dont_write_bytecode=True
import c7_premier as P2_
from c7_premier import R,C7,T,un
P3=R/'docs/planches/src-c7-p3'
RACINES='SORTS,SL,MA,EA,IMP_,PR,ARM,corps,premier,choc,poudre,lache,piste,w,sm,B0,AV0,AR0,GY,HX,PX,GARDE,RD,BLC,CLB,SAUT,EC,CL_,sol,RET,HACHE,acheve,regle,US_,UM,CL7,SUS,suspS,pantin,marion,etatF,depuis,HIT,OM,RY,MU,tireU,rendsU,APPELS'.split(',')
SORTS=['chaineU','pendusU','lanterneU','espritU','mainS','nueeS','criS']
def finale(js):
    """De la forme finale (parties 2 et 3), la partie 1 ne prend que les phalanges de la grande main et les nuits de l'Umbryn."""
    co=(R/'docs/planches/src-umbryn/colosse.js').read_text(encoding='utf-8');um=(R/'docs/planches/src-umbryn/umbryn.js').read_text(encoding='utf-8')
    l=lambda k:next(x for x in co.split('\n') if x.startswith(k));cuit=co[co.index('const L=[[108,34]'):];cuit=cuit[:cuit.index('},\n')]
    nu=um[um.index("K6.R.nuit=[")+10:];nu=nu[:nu.index(';')]
    i=js.index("const FIN=(()=>{");z=js.index("\n})();\n",js.index("},draw,finale,avant,lampe",i))+7
    return js[:i]+"const FIN=(()=>{const {T,piece,cale,ligne,rn,TAU}=K6,{cont,tr,ferme,fus,jour}=UM,Q={};\n"+l('const phal=')+'\n'+l('const ongle=')+"\nreturn{NU:"+nu+",CO:{Q},init(){"+cuit+"}}})();\n"+js[z:]
def adapte(bas):
    """Ce que la planche de la phase III a changé au combat de la phase II : ses morceaux reprennent la forme que direct() attend, ou le font déjà."""
    bas=un(bas,"const LM=[],larg=(i,j)=>LM[i*NN+j]??(LM[i*NN+j]=larg_(i,j)),larg_=(i,j)=>{const a=col(","const larg=(i,j)=>{const a=col(")
    bas=un(bas,"const F0_=()=>MA.paresse({","const F0_=()=>MA.monter({")
    a=" const LL=["+"pas(F.av,but[0]-34,but[1]-6,F.av[0]),pas(F.ar,but[0]+27,but[1]+4,F.ar[0])];if(F.sus)LL.forEach((L,i)=>L.sus=t=>F.sus(t,i));return MA.monter({L:LL,"
    return un(bas,a," return MA.monter({L:[pas(F.av,but[0]-34,but[1]-6,F.av[0]),pas(F.ar,but[0]+27,but[1]+4,F.ar[0])],")
def main():
    sys.path.insert(0,str(P3));sp=importlib.util.spec_from_file_location('c7p3',P3/'build.py');B=importlib.util.module_from_spec(sp);sp.loader.exec_module(B)
    js=B.script(1)
    a="LB.lang.cur='fr';LB.motion={reduced:()=>false};LB.DA_T.max=80;LB.dpr=2;LB.contre.tient=()=>null;LB.access=Object.assign({T:{},get:()=>false},LB.access||{});\n"
    i=js.index(a)
    if '--cuire' in sys.argv:
        (T/'p.js').write_text(un(js,'return{SONS:IMP_.SONS,plans:PLANS,','return{S7,SONS:IMP_.SONS,plans:PLANS,'),encoding='utf-8')
        subprocess.run(['node',R/'tools/c7_premier_cuire.js',T/'p.js',T,json.dumps(P2_.DECOUPE)],check=True)
        (C7/'images/10.webp').write_bytes((T/'7.webp').read_bytes());print('images/10.webp',(T/'7.webp').stat().st_size)
    js=js[i+len(a):];m="\nconst US={};const C7=(()=>{\n";j=js.index(m)
    haut=finale(js[:j])+'\nconst US={};\n';bas=js[j+len(m):];bas=bas[:bas.index("const PLANS=[...S1.map(")]
    # ---------- ce qui attend le lot des rages ----------
    bas=un(bas,"Object.assign(SORTS,{criS,voleeS,cerneS});","Object.assign(SORTS,{criS});")
    bas=un(bas,"Object.assign(SORTS,{chaineU,pendusU,lanterneU,espritU,mainS,nueeS,defS,abatS,cracheS,croixS,noeudS,cerneS});","Object.assign(SORTS,{chaineU,pendusU,lanterneU,espritU,mainS,nueeS});")
    k=bas.index("Object.assign(cerneS,{contre:");bas=bas[:k]+bas[bas.index("\n",k)+1:]
    bas=un(bas,"ARC.P=[416,100];","")
    # ---------- les trois étapes de la phase II ----------
    haut=P2_.sommet(haut,0);bas=P2_.direct(adapte(bas));haut,bas=P2_.calques(haut,bas)
    # soulevé, ses pieds suivent les fils : lu à chaque pas
    bas=un(bas,"const G={L:g(),relit(t){","if(F.sus){const g_=g;g=()=>g_().map((L,i)=>(L.sus=t=>F.sus(t,i),L))}const G={L:g(),relit(t){");bas=un(bas,"const g=()=>[pas(","let g=()=>[pas(")
    # il ne peint que ce que la partie 1 montre ; tout se rend en quittant la phase
    bas=un(bas,"init(){umb(()=>{UM.init();LI.init()});FIN.plans&&initF();umb(()=>{PA=pauM(.34,1);PD=pauM(.32,0);AV=avb();QS={};for(const n of ['g0','g1','g2','d0','d1','d2','og','od'])QS[n]=sombreV(FIN.CO.Q[n])})}","init(){umb(()=>{UM.init();FIN.init();PA=pauM(.34,1);PD=pauM(.32,0);AV=avb();QS={};for(const n of ['g0','g1','g2','d0','d1','d2','og','od'])QS[n]=sombreV(FIN.CO.Q[n])})}")
    bas+="\nconst rendsU=()=>{rendsP();US_.rendT()};"
    bas+="\nconst APPELS=()=>[EA.combat,MA.monter,SL.init,SL.rends,SL.cam,SL.decor,SL.avant,PR.init,ARM.init,CL7.init,IMP_.dos,IMP_.dev,IMP_.cam,IMP_.vent,IMP_.secousse,IMP_.sons,US_.init,US_.etat,US_.lieu,US_.fils,US_.mart,US_.rendT,US_.garde,US_.silhouette,US_.BOU,UM.doigts];"
    (T/'b.js').write_text(bas,encoding='utf-8')
    subprocess.run(['node',R/'tools/c7_arbre.js','--bloc',T/'b.js',T/'b2.js',','.join(RACINES)],check=True)
    js="const P_={};\n"+haut+"{\n"+(T/'b2.js').read_text(encoding='utf-8')+"\nObject.assign(P_,{"+','.join(RACINES)+"});}\n"
    out=T/'brut.js';out.write_text(js,encoding='utf-8');print('réuni :',len(js))
    subprocess.run(['node',R/'tools/c7_arbre.js','--objet','C7U','--titre',"l'Umbryn, première partie : le Premier pris dans ses fils, leurs six sorts",'--source','tools/c7_umbryn.py','--planche','docs/planches/src-c7-p3',out,C7/'src/js/13-umbryn.js','P_'],check=True)
if __name__=='__main__':main()
