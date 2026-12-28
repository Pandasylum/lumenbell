"""Une salle : le code de sa page de combos, les crochets communs, ceux de sa mort, puis son contreN.js. Usage : python3 salle.py N sortie.html [--muet] (la page d'essai d'une seule salle)."""
import sys,pathlib,importlib.util
sys.dont_write_bytecode=True
H=pathlib.Path(__file__).resolve().parent;CB=H.parent/'src-c7-montee-combos';RD=H.parents[2]
sys.path.insert(0,str(H));import crochets
lis=lambda p:p.read_text(encoding='utf-8')
def mort1(js,un):
    # la fin du Colosse : ses instants se règlent, ses morceaux partent plus fort
    js=un(js,"{const TF={deborde:.34,","{let TF={deborde:.34,")
    js=un(js,"let FP_={cle:null};const agonie=","const TF0_=TF;let EX=0;GS.tf1=t=>{TF=t||TF0_;EX=t?1:0};let FP_={cle:null};const agonie=")
    # la pile cède d'en bas : les jambes d'abord, la tête en dernier
    js=un(js,"t:.34+.0011*d+.1*z,","t:.34+.0011*d+.1*z,te:.1+.00055*Math.max(0,-p.c[1])+.06*z,")
    js=un(js,"v=Math.max(0,u-q.t),dx=p.c[0]-X","v=Math.max(0,u-(EX?q.te:q.t)),dx=p.c[0]-X")
    # sa corne lointaine casse net, comme dans son chapitre (mêmes tracés) : le pied reste sur la tête, le bout tombe
    js=un(js,"arrache(c,CL_L,[.4,1])}","arrache(c,CL_L,[.4,1])}let CG_=null;const corneG=()=>CG_||(CG_={pied:bake([-124,-326,84,84],corneL2),bout:bake([-124,-330,84,90],x=>{corne(x,COR_L,13,7);ouvreP(x,[[-60,-240],[-97,-262],[-90,-276],[-97,-283],[-88,-292],[-60,-290],[-30,-300],[-30,-240]]);ouvreP(x,[[-130,-250],[-101,-262],[-94,-272],[-40,-230]])})});")
    js=un(js,"app(M.T);img(c,SP.corL);","app(M.T);img(c,p.cl>.5?corneG().pied:SP.corL);")
    js=un(js,"return{outils:()=>({boulet,","return{boutCorne(c){c.save();c.translate(98,298);img(c,corneG().bout);c.restore()},outils:()=>({boulet,")
    js=un(js,"trouK:sm(P.ouv),","cl:P.cl||0,trouK:sm(P.ouv),")
    js=un(js,"foyer:S.A(TC[0],TC[1]),gueule:","corne:S.T(-98,-298),foyer:S.A(TC[0],TC[1]),gueule:")
    return js
def mort5(js,un):
    # sa masse du Chapitre V à jour (PR 749), telle quelle : masse5.js disparaît quand geants.py lira le chapitre
    i=js.index("const barre=()=>cale(84,370,42,350,");j=js.index("/* ---------- cape de cendre",i);js=js[:i]+"K5.R.rouille=['#150e0d','#2f1f1b','#4c332b','#6b4b3e','#8f6d5c','#b89a88'];\n"+lis(H/'masse5.js')+js[j:]
    # sa masse lui est arrachée : elle ne la dessine plus, le contre s'en charge (sb)
    js=un(js,"return{pose,PEND,agrippe,cubi:","return{barre:c=>DZ.barre(c),pose,PEND,agrippe,cubi:")
    return un(js,"dosO:P.ouv>.5};","dosO:P.ouv>.5};if(GS.B&&P.sb>.5)o.lame=()=>{};")
rien=lambda js,un:js
MORT={1:mort1,2:rien,3:rien,4:rien,5:mort5}
def salle(N,*opts):
    """(C, js) : C la page des combos de la salle N, js son code avec le contre neuf"""
    av=sys.argv;sys.argv=[av[0],'--salle',str(N),*opts]
    sp=importlib.util.spec_from_file_location(f'combos{N}',CB/'build.py');C=importlib.util.module_from_spec(sp);sp.loader.exec_module(C);sys.argv=av
    un=C.un;js=MORT[N](C.js,un);js=crochets.pose(js,un);js=crochets.tot(js,un)
    i=js.index(lis(CB/'suite6.js').split('\n',1)[0]);js=js[:i]+lis(RD/'shared/js/33-chaine.js')+'\n'+lis(H/'moule.js')+lis(H/f'contre{N}.js')+js[i:]
    return C,un(js,"return{plans:PLANS,","return{version:n=>GS.version(n),noms:C6B.noms,plans:PLANS,")
def pleine(C,js,p):return p.replace('/*FONTS*/',C.M.rd('build/fonts.css')).replace('/*SONS*/null',C.sons(),1).replace('/*CUITES*/',C.cuites(),1).replace('/*JS*/',js,1)
if __name__=='__main__':
    C,js=salle(int(sys.argv[1]),*sys.argv[3:]);pathlib.Path(sys.argv[2]).write_text(pleine(C,js,C.page()),encoding='utf-8')
