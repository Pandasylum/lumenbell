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
    return js
MORT={1:mort1,5:lambda js,un:js}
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
