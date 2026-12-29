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
def mort6(js,un):
    # la mort commune aux deux versions : ses instants et sa bascule se règlent, ses morceaux peuvent partir plus fort
    js=un(js,"{const TF={souffle:1.06,","{let TF={souffle:1.06,")
    js=un(js,"const FR=-.46;","let FR=-.46,EX=0;GS.tf6=(t,r,e)=>{TF=t;FR=r;EX=e};")
    js=un(js,"vx=te?-60:pl?0:dx*.62+(z-.5)*70,vy=haut<130?-150*z:-20*z,","vx=te?-60:pl?0:dx*(.62+1.1*EX)+(z-.5)*70*(1+2*EX),vy=(haut<130?-150*z:-20*z)-EX*(pl?120:te?90:260+330*z),")
    js=un(js,"pa=.03+haut/2600+.05*HZ(p.k,66)","pa=EX?.015+p.d/5200:.03+haut/2600+.05*HZ(p.k,66)")
    # son aile traînée dépasse la boîte de son calque
    js=un(js,"nom:'Dragon',B:[-400,-720,470,30]","nom:'Dragon',B:[-600,-720,470,30]")
    # ce qui reste est à lui : pas de lames de verre toutes faites, des pattes entières, moins de pans d'aile
    js=un(js,"for(const p of LAMES)if(p.k%2===0)lame","if(!EX)for(const p of LAMES)if(p.k%2===0)lame");js=un(js,"for(const p of LAMES)if(p.k%2)lame","if(!EX)for(const p of LAMES)if(p.k%2)lame")
    js=un(js,"pose=v>=tl&&!pl&&!te?1:0","pose=v>=tl&&!pl&&!te&&!(EX&&HZ(p.k,70)<.6)?1:0")
    js=un(js,"pl=!te&&haut>250&&W*H>5200","pl=!te&&haut>(EX?150:250)&&W*H>5200&&(!EX||HZ(p.k,74)<.5)")
    js=un(js,"TAS.forEach((p,j)=>{if(j>=50)pierre(p)});return u>=D};","TAS.forEach((p,j)=>{if(j>=50)pierre(p)});if(EX)ecailles(c,O,u,o,X);return u>=D};")
    js=un(js,"const chute=(c,O,u,h,o)=>{const F=o.I.foyer,X=F[0]+34,Z=G6.verre","""/* ses écailles, prises dans son dessin : elles sautent, retombent, glissent un peu et restent */const ecailles=(c,O,u,o,X)=>{CHU.points(O,30,o.cle).forEach((q,i)=>{const r=17+13*HZ(i,501),vx=(q[0]-X)*1.5+300*(HZ(i,502)-.5),vy=-420-420*HZ(i,503),g=1500,so=2+8*HZ(i,504),T=(-vy+Math.sqrt(vy*vy+2*g*Math.max(0,so-q[1])))/g,t=Math.min(u,T),fin=TF.part-TF.cede+.6*HZ(i,505),b=w(u,fin,fin+.4),pose=u>=T;if(b>=1)return;const P=[[0,-r],[r*.62,-r*.42],[r*.56,r*.3],[0,r*1.05],[-r*.56,r*.3],[-r*.62,-r*.42]].map(p=>[q[0]+p[0],q[1]+p[1]]),m=[vx*t+(pose?26*Math.sign(vx)*sm(w(u,T,T+.2)):0),vy*t+g*t*t/2,(HZ(i,506)-.5)*16*t,q[0],q[1],1-.5*b,(pose?.42:.55+.45*Math.abs(Math.cos(t*9+i)))*(1-.5*b)];for(let z=3;z>0;z--)CHU.bout(c,O,P,[m[0]+z*.7,m[1]+z*1.3,...m.slice(2)],.5*(1-b));CHU.bout(c,O,P,m,1-b);c.save();c.globalAlpha*=.75*(1-b);c.translate(q[0]+m[0],q[1]+m[1]);c.rotate(m[2]);c.scale(m[5],m[6]);c.strokeStyle='#8f8be0';c.lineWidth=1.5;c.beginPath();c.moveTo(-r*.62,-r*.42);c.lineTo(0,-r);c.lineTo(r*.62,-r*.42);c.stroke();c.restore()})};
const chute=(c,O,u,h,o)=>{const F=o.I.foyer,X=F[0]+34,Z=G6.verre""")
    # l'or de notre lumière dans ses fêlures, au lieu du violet
    js=un(js,"if(f>.05){g.strokeStyle=LB.matiere.T(F6.R('obsidienne'),.9,.8*f)","if(!EX&&f>.05){g.strokeStyle=LB.matiere.T(F6.R('obsidienne'),.9,.8*f)")
    # ni contour de lame ni grillage pendant le contre : des fissures creusées (contrôle du 28 déc.)
    a="Q.forEach((q,n)=>{const r=Q[(n+1)%Q.length],cl_=r[0]-q[0]>0;";js=un(js,a,"if(!EX)"+a)
    a=" g.restore()};\n/* il se rompt";js=un(js,a," "+"if(EX){/* la matière casse : des fissures creusées qui partent du harpon (la pièce commune, LB.fx.fente), notre or au fond ; jamais le contour de chaque lame */for(let i=0;i<8;i++){const k=sm(w(u,TF.verre+.03*i,TF.verre+.34+.03*i));if(k<=0)continue;let x=F[0],y=F[1],a=i/8*6.283+.55*(HZ(i,81)-.5);const long=(i%3?150:320)*(.8+.4*HZ(i,82)),P=[[x,y]];for(let s=1;s<=4;s++){a+=(HZ(i*7+s,83)-.5)*1.1;x+=Math.cos(a)*long*k/4;y+=Math.sin(a)*long*k*.2;P.push([x,y])}const br=[P[2],[P[2][0]+Math.cos(a+1.1)*long*k*.24,P[2][1]+Math.sin(a+1.1)*long*k*.2]];for(const [Q,e,n] of [[P,i%3?5.5:9.5,0],[br,i%3?2.8:4.5,9]]){const L=LB.fx.casse(Q,15,10,90+i+n),l=(j,v)=>e*Math.pow(1-v,.65)*k+.3;LB.fx.fente(g,L,l,['#05020f','#3a2a6e','rgba(232,222,255,.85)'],101+i+n,1);LB.fx.fente(g,L,(j,v)=>l(j,v)*.4,['#a9561a','#ffa832','#fff2c8'],101+i+n,1)}}}"+"\n g.restore()};\n/* il se rompt")
    # ses lueurs vers la lanterne, partagées
    a=" /* 4. ses lueurs quittent les lames, violettes, et deviennent or en approchant de notre lanterne */";i=js.index(a);j=js.index("};\n/* les dalles cèdent sous lui",i)
    corps=js[i:j];js=js[:i]+"lueurs6(c,u,X)"+js[j:]
    js=un(js,"let DER=null;const apres=(c,u,R,q,a)=>{const I=R&&R.I;","const lueurs6=(c,u,X)=>{const G=ZG,M=LB.matiere,V=F6.R('obsidienne');\n"+corps+"};GS.lueurs6=lueurs6;\nlet DER=null;const apres=(c,u,R,q,a)=>{const I=R&&R.I;")
    return js
rien=lambda js,un:js
MORT={1:mort1,2:rien,3:rien,4:rien,5:mort5,6:mort6}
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
