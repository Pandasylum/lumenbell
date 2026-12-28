#!/usr/bin/env python3
"""C7, phase III : porte dans le jeu l'Umbryn et le Premier pris dans ses fils (docs/planches/src-c7-p3, partie 1), sans les recopier à la main.
Usage : ACORN=<dossier de node_modules/acorn> python3 tools/c7_kit.py [--cuire]
Même recette que tools/c7_premier.py, dont il reprend les étapes : bruts() assemble la planche (build.py) et y pose ses crochets, c7_kit.py écrit chapters/ch7-the-first-bell/src/js/13-umbryn.js. --cuire peint aussi la salle au puits ouvert (images/10.webp) ; le ciel et les pièces qui bougent sont ceux de la phase II.
Ne pas retoucher ce fichier à la main : changer la planche ou un crochet d'ici, puis relancer."""
import sys,json,subprocess,importlib.util,re
sys.dont_write_bytecode=True
import c7_premier as P2_
from c7_premier import R,C7,T,un
P3=R/'docs/planches/src-c7-p3'
RACINES='SORTS,SL,MA,EA,IMP_,PR,ARM,corps,premier,choc,poudre,lache,piste,w,sm,B0,AV0,AR0,GY,HX,PX,GARDE,RD,BLC,CLB,SAUT,EC,CL_,sol,RET,HACHE,acheve,regle,US_,UM,CL7,SUS,suspS,pantin,marion,etatF,depuis,HIT,OM,RY,MU,tireU,rendsU,RAGES,POSS,CAS,ND_,CE,neufs,APPELS,NU_'.split(',')
def finale(js):
    """De la forme finale (parties 2 et 3), les parties 1 et 2 ne prennent que les phalanges de la grande main et les nuits de l'Umbryn."""
    co=(R/'docs/planches/src-umbryn/colosse.js').read_text(encoding='utf-8');um=(R/'docs/planches/src-umbryn/umbryn.js').read_text(encoding='utf-8')
    l=lambda k:next(x for x in co.split('\n') if x.startswith(k));cuit=co[co.index('const L=[[108,34]'):];cuit=cuit[:cuit.index('},\n')]
    nu=um[um.index("K6.R.nuit=[")+10:];nu=nu[:nu.index(';')]
    i=js.index("const FIN=(()=>{");z=js.index("\n})();\n",js.index("},draw,finale,avant,lampe",i))+7
    js=js[:i]+"const FIN=(()=>{const {T,piece,cale,ligne,rn,TAU}=K6,{cont,tr,ferme,fus,jour}=UM,Q={};\n"+l('const phal=')+'\n'+l('const ongle=')+"\nreturn{NU:"+nu+",CO:{Q},init(){"+cuit+"}}})();\n"+js[z:]
    # la partie 2 y ajoute trois détails de peau et la voûte qui s'ouvre : son ciel (celui du décor cuit) et ses pans de pierre, taillés dans la salle cuite la première fois qu'ils tombent. Le même objet sert aux deux parties, dans le kit commun
    U_=R/'docs/planches/src-umbryn';um=(U_/'umbryn.js').read_text(encoding='utf-8').split('\n');l=lambda k:next(x for x in um if x.startswith('const '+k+'='))
    db=(U_/'debris.js').read_text(encoding='utf-8');db=db[db.index("const DB=(()=>{"):]
    for a,b in (("/* ---------- éclats","/* ---------- pans de mur"),("/* ---------- la ronde","return{roc,")):db=db[:db.index(a)]+db[db.index(b):]
    db=un(un(db,"SL.met(c,SL.Q.bati)","c.drawImage(SL.C,-AI,-140,1300,680)"),"return{roc,loin,gros,pres,dessine,Q,init(){","return{dessine,Q,rends(){for(const k in Q){for(const f of ['av','ar'])if(Q[k][f])LB.mem.zero(Q[k][f].L);delete Q[k]}},init(){if(Q.a)return;")
    js=un(js,",CO:{Q},init(){",",CO:{Q,ciel(c,t,o,k){c.fillStyle='#070a22';c.fillRect(-AI,-300,1300,162);c.drawImage(SL.C0,-AI,-140,1300,680);c.fillStyle=`rgba(7,8,26,${k})`;c.fillRect(-AI,-300,1300,840)}},DB,avec(f){DB.init();const g=K6.R.nuit;K6.R.nuit=this.NU;try{f()}finally{K6.R.nuit=g}},UM:{fus,ride,pores,perle},init(){")
    i=js.index("const FIN=(()=>{");k=js.index("\nreturn{NU:",i);js=js[:k]+'\n'+'\n'.join(map(l,('ride','pores','perle')))+'\nconst AI=170;\n'+db.rstrip()+js[k:]
    return js
def adapte(bas):
    """Ce que la planche de la phase III a changé au combat de la phase II : ses morceaux reprennent la forme que direct() attend, ou le font déjà."""
    bas=un(bas,"const LM=[],larg=(i,j)=>LM[i*NN+j]??(LM[i*NN+j]=larg_(i,j)),larg_=(i,j)=>{const a=col(","const larg=(i,j)=>{const a=col(")
    bas=un(bas,"const F0_=()=>MA.paresse({","const F0_=()=>MA.monter({")
    a=" const LL=["+"pas(F.av,but[0]-34,but[1]-6,F.av[0]),pas(F.ar,but[0]+27,but[1]+4,F.ar[0])];if(F.sus)LL.forEach((L,i)=>L.sus=t=>F.sus(t,i));return MA.monter({L:LL,"
    return un(bas,a," return MA.monter({L:[pas(F.av,but[0]-34,but[1]-6,F.av[0]),pas(F.ar,but[0]+27,but[1]+4,F.ar[0])],")
def monte(bas):
    # soulevé, ses pieds suivent les fils : lu à chaque pas
    bas=un(bas,"const G={L:g(),relit(t){","if(F.sus){const g_=g;g=()=>g_().map((L,i)=>(L.sus=t=>F.sus(t,i),L))}const G={L:g(),relit(t){");bas=un(bas,"const g=()=>[pas(","let g=()=>[pas(")
    # il ne peint que ce que ces parties montrent ; tout se rend en quittant la phase
    bas=un(bas,"init(){umb(()=>{UM.init();LI.init()});FIN.plans&&initF();umb(()=>{PA=pauM(.34,1);PD=pauM(.32,0);AV=avb();QS={};for(const n of ['g0','g1','g2','d0','d1','d2','og','od'])QS[n]=sombreV(FIN.CO.Q[n])})}","init(){umb(()=>{UM.init();FIN.init();PA=pauM(.34,1);PD=pauM(.32,0);AV=avb();QS={};for(const n of ['g0','g1','g2','d0','d1','d2','og','od'])QS[n]=sombreV(FIN.CO.Q[n])})}")
    return bas
def bruts():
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
    # ---------- les trois étapes de la phase II ----------
    haut=P2_.sommet(haut);bas=monte(P2_.direct(adapte(bas)));haut,bas=P2_.calques(haut,bas)
    bas+="\nconst rendsU=()=>{rendsP();US_.rendT()};"
    bas+="\nconst APPELS=()=>[EA.combat,MA.monter,SL.init,SL.rends,SL.cam,SL.decor,SL.avant,PR.init,ARM.init,CL7.init,IMP_.dos,IMP_.dev,IMP_.cam,IMP_.vent,IMP_.secousse,IMP_.sons,US_.init,US_.etat,US_.lieu,US_.fils,US_.mart,US_.rendT,US_.garde,US_.silhouette,US_.BOU,UM.doigts];"
    return haut,bas,RACINES
if __name__=='__main__':import c7_kit;c7_kit.main()
