#!/usr/bin/env python3
"""Planches des sorts de l'Umbryn (C7, phase III). Usage : python3 build.py 1|2|3 [sortie] [n]. n : une page courte, cette attaque seule (partie 3).
Tout le combat de la phase II (src-c7-p2) est lu par son propre build.py, sans copie : une retouche faite là-bas arrive ici. S'y ajoutent la forme finale (src-umbryn) et les géants (src-c7-communs)."""
import sys,pathlib,json,re
sys.dont_write_bytecode=True
H=pathlib.Path(__file__).resolve().parent;sys.path.insert(0,str(H));import betes;R=H.parents[2];Q='docs/planches/';P2=H.parent/'src-c7-p2'
rd=lambda p:(R/p).read_text(encoding='utf-8');own=lambda f:(H/f).read_text(encoding='utf-8')
def un(s,x,y):
    assert s.count(x)==1,(s.count(x),x[:90]);return s.replace(x,y)
B={'__file__':str(P2/'build.py'),'__name__':'p2'};exec(compile((P2/'build.py').read_text(encoding='utf-8'),'p2','exec'),B)
b64=B['b64'];COM=H.parent/'src-c7-communs'
NOM={1:'première partie',2:'deuxième partie',3:'troisième partie'}
MUS={1:'c7-p3-1.mp3',2:'c7-p3-2.mp3',3:'c7-p3-3-1.mp3'}
def finale():  # la forme finale validée, enfermée : ses noms (salle, Umbryn sans décalage) ne touchent pas ceux du combat
    s=''.join(('\n'+rd(Q+'src-umbryn/'+f)) for f in ('sommet7.js','umbryn.js','lieu.js','salle7.js','colosse.js','debris.js'))
    s=un(s,'return{petit,jour,fus,','return{ride,pores,perle,petit,jour,fus,')  # sa peau, reprise par la grande main (main7.js)
    s=un(s,"},main,pouce,barbe,puits,","},main,pouce,doigt,Q,barbe,puits,")
    e=rd(Q+'src-umbryn/scene2.js');e=e.replace('LB.dpr=Math.max(2,LB.dpr||1);','')
    # la lanterne et le Veilleur viennent du combat ; ce qui casse se choisit coup par coup (o.casse)
    e=un(e,'lampe(c,s.blanc,t);veil(c,VX,t);c.restore();if(s.i===2)','if(!s.jeu){lampe(c,s.blanc,t);veil(c,VX,t)}c.restore();if(s.i===2)')
    e=un(e,"CO.barbe(c,t,s);CO.main(c,s,1,t);CO.main(c,s,-1,t);","CO.barbe(c,t,s);if(s.mainG!==0)CO.main(c,s,1,t);if(s.mainD!==0)CO.main(c,s,-1,t);if(s.arriere)s.arriere(c);")
    e=un(e,"CO.pouce(c,s,1,t);CO.pouce(c,s,-1,t);DB.pres(c,t,s);","if(s.mainG!==0)CO.pouce(c,s,1,t);if(s.mainD!==0)CO.pouce(c,s,-1,t);if(!s.jeu)DB.pres(c,t,s);")
    e=un(e,'},draw};','},draw,finale,avant,lampe,vign,CO,DB,UM,SL,S7,LI,NU,VX,avec(f){const g=K6.R.nuit;K6.R.nuit=NU;try{return f()}finally{K6.R.nuit=g}}};')
    s,e=cloche7(s,e)
    return 'const FIN=(()=>{'+s+'\n'+e+'\n})();\n'
def cloche():  # la grande cloche (cloche7.js) : ses signes sont lus dans sommet7.js
    S=rd(Q+'src-umbryn/sommet7.js').split('\n');sg='\n'.join(next(l for l in S if l.startswith(k)) for k in ('const PROF=','const GLY=','const RU='))
    return '\n'+un(own('cloche7.js'),'/*SIGNES*/',sg)+'\nSL.cloche=CL7.cloche;\n'
def cloche7(s,e):  # partie 3 : elle remplace l'ancienne, ses chaînes et son balancement
    a=e.index('const fl=ba+');z=e.index('c.translate(-dx,-dy)',a)+len('c.translate(-dx,-dy)')
    e=e[:a]+'CL7.scene(c,t,s)'+e[z:];e=un(e,'NU,VX,avec(f)','NU,VX,CL7,avec(f)')
    return s+cloche(),e
GAINE=r'''/* l'articulation : la peau du premier os s'emboîte dans le second. Un fourreau de muscles passe le pli, une pointe d'os sort au dos du coude, la peau se plisse au creux. a, b : directions des deux os ; wa, we, wb : demi-largeurs avant, au pli, après */
const GA={};function gaine(c,E,a,b,wa,we,wb,l,v,po){let d=b-a;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;const q=Math.round(d/.09),dq=q*.09,k=[q,wa,we,wb,l,v,po].join();if(!GA[k]){const R=l+we+34;GA[k]=cale(R*2,R*2,R,R,x=>{const u=[Math.cos(dq),Math.sin(dq)],sg=dq>=0?-1:1,m=dq/2,no=[-Math.sin(m)*sg,Math.cos(m)*sg],f=Math.min(1,Math.abs(dq)/1.4),pt=(t,h)=>{const e=t<0?[1,0]:u,z=Math.max(0,1-Math.abs(t))*f*5,n=t<0?[-Math.sin(m*(1+t)),Math.cos(m*(1+t))]:[-Math.sin(m+m*t),Math.cos(m+m*t)];const W=t<0?lp(we,wa,-t):lp(we,wb,t);return[e[0]*l*t+n[0]*W*h+no[0]*z,e[1]*l*t+n[1]*W*h+no[1]*z]};
 if(po&&f>.3)corne(x,no[0]*we*.55,no[1]*we*.55,Math.atan2(no[1],no[0])-.35*sg,we*(.75+.55*f),we*.42,.18*sg,v+.05);
 piece(x,tr(cont([pt(-1,0),pt(-.45,0),pt(0,0),pt(.45,0),pt(1,0)],[wa*.92,lp(wa,we,.6),we,lp(wb,we,.6),wb*.92])),v,{r:'nuit',t:.22,w:we*.24,n:6,e:1.6,sur(){/* les muscles passent d'un os à l'autre */for(const [h,w_,t0,t1,z] of [[-.62*-sg,.3,-1,.75,.12],[.05,.26,-.8,1,.04],[.55*-sg,.2,-.6,.9,-.03]]){const L=[t0,(t0+t1)/2,t1].map(t=>pt(t,h));fus(x,L[0],L[1],we*w_,v+z);fus(x,L[1],L[2],we*w_*.95,v+z)}
  for(let i=-2;i<=2;i++){const A=pt(i*.2,-sg*-.98),Z=pt(i*.13,-sg*-.25);ligne(x,[A,[(A[0]+Z[0])/2+i*.8,(A[1]+Z[1])/2],Z],T('nuit',.02,.8),1.7);ligne(x,[[A[0]+1.4,A[1]+.6],[Z[0]+1.2,Z[1]+.6]],T('nuit',v+.3,.4),.8)}
  for(let i=0;i<3;i++){const A=pt(-.7+i*.55,-.8),Z=pt(-.5+i*.55,.75);ligne(x,[A,[(A[0]+Z[0])/2+4,(A[1]+Z[1])/2],Z],T('nuit',.05,.4),1.1)}pores(x,rn(17+q*q),16,-l*.7,-we*.8,l*1.4,we*1.6)}});jour(x,.5,1.8);/* les deux bouts se fondent dans l'os : pas de bord */x.globalCompositeOperation='destination-out';for(const [e,W] of [[[-1,0],wa],[u,wb]]){const r=l*.62+W,X=e[0]*(l+W*.9),Y=e[1]*(l+W*.9),g=x.createRadialGradient(X,Y,r*.52,X,Y,r*1.02);g.addColorStop(0,'#000');g.addColorStop(.5,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(-R,-R,R*2,R*2)}x.globalCompositeOperation='source-over'},2.2)}pose(c,GA[k],E[0],E[1],a)}
const rotule=(c,S,E,W)=>gaine(c,E,Math.atan2(E[1]-S[1],E[0]-S[0]),Math.atan2(W[1]-E[1],W[0]-E[0]),15,21,17,34,S[0]>X0?.24:.33,1);
'''
def fils(s):  # sa main du haut suit le jeu (mx, my), un doigt peut tirer seul (dj) : même dessin, mêmes doigts
    # les articulations : plus de disque au bout des os, un fourreau de peau qui passe le pli
    i=s.index('function rotule(');k=s.index('\n',i);s=s[:i]+GAINE+s[k+1:]
    s=un(s,"W=[lp(R[0],WM[0],s.mar),lp(R[1],WM[1],s.mar)]","W=[lp(R[0],WM[0]+(s.mx||0)+(s.wx||0),s.mar),lp(R[1],WM[1]+(s.my||0)+(s.wy||0),s.mar)]")
    s=un(s,"P=[lp(R[0]-20,PM[0],s.mar),lp(R[1]+30,PM[1],s.mar)]","P=[lp(R[0]-20,PM[0]+(s.mx||0),s.mar),lp(R[1]+30,PM[1]+(s.my||0),s.mar)]")
    # quand notre contre le touche : le poignet recule (wx, wy), les doigts s'ouvrent (ouv)
    # ses doigts lâchent la margelle, un par un (la : main de gauche, lb : main de droite)
    s=un(s,"P[1]+y+h-6*tic(","P[1]+y+h-((pl>0?s.la:s.lb)?.[i]||0)*(34+5*Math.sin(t*2.3+i))-6*tic(")
    # son autre main du haut descend tenir un deuxième pantin (nx, ny, fl : les doigts se tournent vers le bas)
    s=un(s,"lp(640,128+b*3+10*son,s.corps)]","lp(640,128+b*3+10*son,s.corps)+(s.ny||0)]");s=un(s,"W=[lp(X0+190,968-14*faim+vib,s.corps),","W=[lp(X0+190,968-14*faim+vib,s.corps)+(s.nx||0),")
    # ce bras-là passe toujours DEVANT son corps et sa tête (s.brasD, appelé par lieu) : jamais de changement de plan ; assez long pour que l'épaule reste à sa place
    s=un(s,"{const S=[O[0]+112,O[1]-262],W=","s.tronc=Q.dt;s.clip=clipP;s.brasD=()=>{const S=[O[0]+92,O[1]-226],W=")
    s=un(s,"bras2(c,S,W,120,112,1,Q.hautD,Q.avD,150,150);mainU(c,W,[hx,hy],ti,{v:.24,k:.98,","{const a=s.brasDevant?[150,150]:[120,112];if(s.brasDevant){const Z=portee(S,W,a[0]+a[1]),E=coude(Z,W,a[0],a[1],1);/* son ombre sur le dos et la tête */c.save();c.translate(O[0],O[1]);if(Q.dt)c.clip(Q.dt);c.translate(-O[0],-O[1]);c.lineJoin=c.lineCap='round';for(const [w,al] of [[64,.22],[46,.3],[30,.34]]){c.strokeStyle=`rgba(2,1,8,${al})`;c.lineWidth=w;c.beginPath();c.moveTo(Z[0]+14,Z[1]+26);c.lineTo(E[0]+16,E[1]+30);c.lineTo(W[0]+14,W[1]+34);c.stroke()}c.restore();}const E_=bras2(c,S,W,a[0],a[1],1,s.brasDevant?Q.hautG:Q.hautD,s.brasDevant?Q.avG:Q.avD,150,150);if(s.brasDevant){{const Z=portee(S,W,a[0]+a[1]),an=Math.atan2(E_[1]-Z[1],E_[0]-Z[0]);/* l'épaule : le muscle monte du flanc, passe la jointure et serre le haut du bras */gaine(c,Z,-.95,an,50,35,22,66,.3,1)}/* la lune accroche la tranche */const L=(A,B,e)=>{const l=Math.hypot(B[0]-A[0],B[1]-A[1])||1;let nx=(B[1]-A[1])/l,ny=-(B[0]-A[0])/l;if(ny>0||(Math.abs(ny)<.2&&nx<0)){nx=-nx;ny=-ny}ligne(c,[.14,.34,.58,.84].map((v,i)=>[lp(A[0],B[0],v)+nx*(e-1.5*i),lp(A[1],B[1],v)+ny*(e-1.5*i)]),T('nuit',.8,.75),2.2)};L(portee(S,W,a[0]+a[1]),E_,19);L(E_,W,16)}}mainU(c,W,[hx,hy],ti,{v:s.brasDevant?.34:.24,k:s.brasDevant?1.15:.98,")
    s=un(s,"c.restore()}\n  /* bras marionnettiste */","c.restore()};if(!s.brasDevant)s.brasD();\n  /* bras marionnettiste */")
    s=un(s,"let hx=W[0]+16,hy=W[1]-26;","let hx=W[0]+16-26*(s.fl||0),hy=W[1]-26+56*(s.fl||0);") if "let hx=W[0]+16,hy=W[1]-26;" in s else un(s,"hx=W[0]+16,hy=W[1]-26;","hx=W[0]+16-26*(s.fl||0),hy=W[1]-26+56*(s.fl||0);")
    s=un(s,"[x,lp(y,-y*.95,ez(cl(s.ch*1.4)))]:[x,y])","[x,lp(y,-y*.95,ez(cl(s.ch*1.4)))]:[x,lp(y,-y*.95,s.fl||0)])");s=un(s,"mainU(c,W,[hx,hy],ti,","s._d=ti;if(s.mainH)s.mainH(c,s,W,[hx,hy],ti);else mainU(c,W,[hx,hy],ti,")
    # sa main qui tient les fils : la grande main (US_.marionnette), vue de côté, chaque doigt courbé jusqu'à son fil
    s=un(s,"s._m=[W,P];bras2(c,S,W,166,176,1,Q.hautG,Q.avG,150,150);mainU(","s._m=[W,P];s.gaine=(...a)=>gaine(c,...a);if(s.mainM)s.mainM(c,s,S,(W,a,b)=>bras2(c,S,W,a,b,1,Q.hautG,Q.avG,150,150));else{bras2(c,S,W,166,176,1,Q.hautG,Q.avG,150,150);mainU(")
    s=un(s,"min:1.5*Math.min(1,(1-s.mar)*4),plis:[1,1,1,-1,-1]})}","min:1.5*Math.min(1,(1-s.mar)*4),plis:[1,1,1,-1,-1]})}}")
    # il vit : son souffle gonfle le torse, tout le buste suit sa main (ox, oy, oa), la tête après (tx, ty, ta), l'œil vise (vx, vy), les tentacules traînent (lag)
    s=un(s,"dy=(1-corps)*550+b*3+","dy=(1-corps)*550+b*5.5+(s.oy||0)+");s=un(s,"const O=[X0+px*.5+vb-roi*14,","const O=[X0+px*.5+vb-roi*14+(s.ox||0),")
    s=un(s,"+Math.sin(t*.55)*5,ty=","+Math.sin(t*.55)*9+(s.tx||0),ty=");s=un(s,"+faim*14*(1-2*roi)+b2*4;","+faim*14*(1-2*roi)+b2*7+(s.ty||0);");s=un(s,"ta:.05*Math.sin(t*.55-.5)","ta:(s.ta||0)+.07*Math.sin(t*.55-.5)")
    s=un(s,"c.rotate(.012*b-.02*faim+.05*son);pose(c,Q.torse,0,0,0,1+.008*b2,1);","c.rotate(.012*b-.02*faim+.05*son+(s.oa||0));c.save();c.scale(1+.028*b2,1+.012*b2);pose(c,Q.torse,0,0,0,1,1);c.restore();")
    assert s.count("-L.ta*.7,l,")==2;s=s.replace("-L.ta*.7,l,","-L.ta*.7-(s.lag||0)*(.6+.09*i),l,")
    s=un(s,"eclipse(c,-10,-16,ou,-.7+.5*Math.sin(t*.5),.55+.3*Math.sin(t*.37),","eclipse(c,-10,-16,ou*(s.oeil||1),s.vx==null?-.7+.5*Math.sin(t*.5):s.vx,s.vy==null?.55+.3*Math.sin(t*.37):s.vy,")
    return un(s,"const doigts=(s)=>{","const doigts=s=>s._tips||doigts_(s).map((d,i)=>[d[0]+(s.mx||0)+(s.ouv||0)*(i-2)*17,d[1]+(s.my||0)-(s.dj?s.dj[i]||0:0)-(s.ouv||0)*(14+7*Math.abs(i-2))]),doigts_=(s)=>{")
def tir():  # l'arc de lumière des contres du Cerf (C3), repris par appel : l'arc, la corde, la flèche ; ses éclats de bois restent là-bas
    s=rd(Q+'src-contres-rages/contres7.js');a=s.index("const AR=new Path2D('M0 -4C16");b=s.index('return R_};',a)+len('return R_};');z=s.index('const tir=(x,L0)=>',b);k=s[a:b]
    k=un(k,"LA.forEach((h,i)=>{const d=u-h,q=d/(TI[i]-h)","if(!E.vol)LA.forEach((h,i)=>{const d=u-h,q=d/(TI[i]-h)");k=un(k,'return R_};','R_.IM=IM;R_.dep=h=>ESP.main(E,h);return R_};')
    return "\nconst TIR=(()=>{const {TAU,cl,sm,eo,w,lp,HZ,sec,charge}=LB.grands,PI=Math.PI,ESP=LB.esprit,CFK={},plie=()=>null;"+k+s[z:s.index('\n',z)]+"return{arc,tir,fleche}})();\n"
def jetfeu():  # le jet du Dragon du Chapitre VI, lu dans ses planches
    s=rd(Q+'src-c6-sorts/pousse.js');k=lambda a,z:s[s.index(a):s.index(z,s.index(a))]
    r=k('const repere=','const POUSSE=');j=k('const jetFeu=','/* la lumière du Veilleur');import re
    i=r.index('const flammeJ=');n=r.index('\n',i);r=r[:i]+'const flammeJ=langue;'+r[n:]
    return r+j
def geants():  # les géants de la montée, dans l'encre de l'Umbryn (encre.js) : teinte, bords, fin ; le reste est lu tel quel
    s=(COM/'geants.js').read_text(encoding='utf-8')
    a=s.index("plein(O,'color','#4f6ba6')");z=s.index("/* le seul détail coloré */",a);s=s[:a]+"ENCRE.teinte(O,F,G,tq);\n  "+s[z:]
    s=un(s,"if(mort!=null)fini=casse(c,O,mort,o.hit||I.coeur,{cle,sol:4,sens:o.sens==null?-.3:o.sens,chaud:o.chaud,dur:1.75});","if(mort!=null)fini=ENCRE.coule(c,O,mort,o.hit||I.coeur,t,o.sans&&o.sans.map(v=>v/s));")
    s=un(s,"}else pose(c,O);\n  c.restore();","}else{const k=o.fr==null?1:o.fr;ENCRE.bord(c,O,t,0,cle,k);pose(c,O);ENCRE.bord(c,O,t,1,cle,k)}\n  c.restore();")
    s=un(s,"'#24356e'","'#2a1a5e'")
    i=s.index("function geant(c,k,x,y,t,o)");return s[:i]+own('encre.js')+s[i:]
def fantomes(js):  # le dessin nu du fantôme : la cape à part, sans sa flamme de portrait, et l'endroit exact de la tête et de l'arme
    js=un(js,"etoffe(c,[tomb(-40*L,-6,-52*L,0)","if(o.que!=='nu')etoffe(c,[tomb(-40*L,-6,-52*L,0)")
    js=un(js,"seed:31+i,v:u=>.36-.1*u,pt:0,f:.9});","seed:31+i,v:u=>.36-.1*u,pt:0,f:.9});if(o.que==='cape')return{};")
    js=un(js,"if(p.vifT)p.vifT(c,t,0);c.restore();","if(p.vifT&&(!o.surT||i))p.vifT(c,t,0);if(o.surT)o.surT(c);c.restore();")
    js=un(js,"  /* la cape, de l'épaule au sol, derrière lui */","  if(o.que==='bras'){const h=p.hp,bA=brasArme(i,P);rep(()=>{PO.manche(c,bA);if(i===4)PO.epauleF(c,bA.A,bA.E);p.hp=()=>[...glisse(P),P.a];if(i===3)PO.plume(c,P.x-3*C(P.a),P.y+5,-1.12+P.a,66,7.5,.86);else p.arme(c,t,0);p.hp=h;if(o.plusA)o.plusA(c);PO.avant(c,bA)});return{}}\n  /* la cape, de l'épaule au sol, derrière lui */")
    js=un(js,"const arme=()=>{const h=p.hp,","const arme=()=>{if(o.surA)o.surA(c);const h=p.hp,")
    # le Scribe peut lever son livre (P.lb)
    js=un(js,"[-48,62],'sous',{x:-26,y:78+g*.6","[-48,62-(P.lb||0)*.5],'sous',{x:-26,y:78-(P.lb||0)+g*.6");js=un(js,"const ly=54+g*.6;MN","const ly=54-(P.lb||0)+g*.6;MN")
    # la Désenchaînée (desenchainee.js) : son visage, et la carrure du dessin qui va avec ; ses poses se calculent sur ses épaules à elle
    js=un(js,"return{D3,D5,D6,gardienne}})();","return{D3,D5,D6,gardienne,visage,oreille,cou,nappe,natte,fil,peau(p){VI.peau(PX[p]);teinte()}}})();")
    # ses cheveux tirés en arrière : les lignes de son portrait, lues là où elles sont
    nap=re.search(r"nappe\(c,(\[\[\[-29,-42\].*?\]\]\]),(\{v:\.24.*?\})\);",js).groups()
    js=un(js,"return{init,portrait,LI,LW,LH,HA,F,VC,",un(un(own('desenchainee.js'),'GA.D5.nappe',nap[0]),'GA.D5.reglage',nap[1])+"return{ELLE,crinF,creteF,epauleF,init,portrait,LI,LW,LH,HA,F,VC,")
    js=un(js,"const p=PO.LI[i],q=PO.VC[i],g=S(t*1.25+i)","const p=i===4?PO.ELLE:PO.LI[i],q=i===4?PO.ELLE.vc():PO.VC[i],g=S(t*1.25+i)")
    for x,y in (("EP=[[50,8],[47,8],[40,8],[38,8],[56,14],","EP=[[50,8],[47,8],[40,8],[38,8],[46,11],"),("EL=[[-48,8],[-45,8],[-36,8],[-34,8],[-52,16],","EL=[[-48,8],[-45,8],[-36,8],[-34,8],[-42,12],"),("{k:1.14,v:.36,hw:6.8,p:'acier7',pv:.5},{k:1.02","{k:.94,v:.4,hw:5,p:'acier7',pv:.5},{k:1.02"),("MK=[1.14,1.08,1,1,1.2,","MK=[1.14,1.08,1,1,1.02,"),("{k:1.1,v:.4,p:'acier7',pv:.5}","{k:.9,v:.42,p:'acier7',pv:.5}"),("['nuit','nuit','vert','nuit','nuit','ombre'][i],L=[1.2,1.14,.98,.95,1.46,","['nuit','nuit','vert','nuit','nuit','ombre'][i],L=[1.2,1.14,.98,.95,1.14,")):js=un(js,x,y)
    return un(js,"return{fantome,sort,toile,K,SOL,N,init(){}}})();","return{fantome,sort,toile,corps,mesure,penche,glisse,SB,TB,G,Gk,K,SOL,N,init(){}}})();\nconst FA7=FA;")
def script(p):
    js=B['js'];G=B['C']['geants']
    js=un(js,"LB.lang.cur='fr';","LB.lang.cur='fr';",) if 0 else js
    u0=B['C']['umb']();js=un(js,u0,fils(u0))
    js=un(js,"if(P.deux)an.deux=suit(P.deux,u);return{an","if(P.deux)an.deux=suit(P.deux,u);if(P.libre)Object.assign(an,P.libre(u));return{an");js=un(js,"mL=[res('lx',","mL=A.net?[b[0]+A.mx,b[1]+A.my]:[res('lx',")  # l'autre main va où la fiche le dit : la corde de l'arc
    mart=rd('shared/js/39-marteler.js')
    i=js.index("LB.lang.cur='fr';");js=js[:i]+('' if 'LB.CHUTE_T=' in js else rd('shared/js/20-chute.js')+'\n')+('' if 'LB.marteler=' in js else mart+'\n')+js[i:]  # la chute commune du Veilleur, puis le marteler
    # les géants : seulement là où ils servent
    if p>1:js=un(js,"\nconst US={};const C7=","\n"+('' if '33-lointains.js' in G.SHARED else rd('shared/js/33-lointains.js')+'\n')+G.js(rd)+geants()+'\n'+(COM/'fantomes.js').read_text(encoding='utf-8')+"\nconst US={};const C7=")
    if p>1 and "Object.assign(VO.NOY.sh," in js:  # le vortex commun du lot 2 n'a plus de table de formes : les géants du C6 gardent seulement leurs tons
        i=js.index("Object.assign(VO.NOY.sh,");js=js[:i]+js[js.index("});",i)+3:]
    js=un(js,"\nconst US={};const C7=","\n"+finale()+(COM/'notre.js').read_text(encoding='utf-8')+"\nconst US={};const C7=")
    # sa levée du trône et sa marche : cuites seulement si on les demande, la page s'ouvre plus vite
    js=un(js,"function monter(F){","const paresse=F=>{const N=['b','t','bal'];for(const k of N)Object.defineProperty(F,k,{configurable:true,get(){for(const n of N)delete F[n];monter(F);return F[k]}});return F};\nfunction monter(F){")
    js=un(js,"const F0_=()=>MA.monter({","const F0_=()=>MA.paresse({");js=un(js,",pose,monter,peint,",",pose,monter,paresse,peint,")
    js=un(js,"cadre1=piste([[0,{z:1,X:480,Y:270}],[1.2,{}]","cadre1=((L,z)=>{let p;return t=>(p=p||piste(L(),z))(t)})(()=>[[0,{z:1,X:480,Y:270}],[1.2,{}]")
    # l'étoffe : la largeur de chaque maille ne change jamais, elle se calcule une fois
    js=un(js,"const larg=(i,j)=>{const a=col(","const LM=[],larg=(i,j)=>LM[i*NN+j]??(LM[i*NN+j]=larg_(i,j)),larg_=(i,j)=>{const a=col(")
    # la matière de ses sorts : les effets communs (LB.matiere), ce fichier ne choisit que les tons
    js=un(js,"\nconst EF=(()=>{","\n"+''.join(rd('shared/js/'+f)+'\n' for f in ['29-matiere-eau.js','29-matiere-glace.js','29-matiere-plante.js'] if f not in B['SH'])+own('matiere6.js').replace('/*JETFEU*/',jetfeu())+"\nconst EF=(()=>{")
    # une suite de sorts dans une autre salle, avec un corps tenu par des fils
    js=un(js,"scene(c,F,t,a,{n1:o.us>0?1:0","(o.scene||scene)(c,F,t,a,{suite:S,n1:o.us>0?1:0")
    js=un(js,"if(x.g!=null&&CT.dos)CT.dos(c,x.g,x)},dev:","if(x.g!=null&&CT.dos&&!o.scene)CT.dos(c,x.g,x)},dev:")  # ici l'esprit passe derrière le Premier (scene1) : jamais peint deux fois
    js=un(js,"F.P=piste(cles,B0,RET);if(hal)","F.P=(o.pantin||(p=>p))(piste(cles,B0,RET),S,F);if(hal)")
    js=un(js,"F.sec=chocs.map(([h,k])=>[h,4*k])}","F.sec=chocs.map(([h,k])=>[h,4*k])}for(const q of S)if(q.s.H)(F.H=F.H||[]).push({t:q.t0+q.s.H[0],d:q.s.H[1],f:q.s.H[2]});")
    # marteler dans une suite : le duel de LB.marteler, ses appuis selon la difficulté, et le raté « arrêté »
    js=un(js,"for(const b of s.gestes()){const q={...b,t:b.t+t0};","for(const b of s.gestes(m.d)){const q={...b,t:b.t+t0};if(b.k==='mart'){q.tc=b.tc.map(x=>x+t0);q.t1=b.t1+t0;q.duel=t=>US_.duelV(q,t)}")
    js=un(js,"const Q=beats.slice(-s.gestes().length),b=Q.find(q=>q.k==='tenir'),r=s.rate;","const Q=beats.slice(-s.gestes(m.d).length),b=Q.find(q=>q.k==='tenir')||Q.find(q=>q.k==='mart'),r=s.rate;")
    js=un(js,"rater(F,b,m.rate,b.coups[0]+r.touche,m.rate===4?b.t+GARDEE:d.t0+r.tot,r.chute);","if(b.k==='mart')US_.cede(F,b);else rater(F,b,m.rate,b.coups[0]+r.touche,m.rate===4?b.t+GARDEE:d.t0+r.tot,r.chute);")
    js=un(js,"if(m.rate===1)/* il ne fait rien : l'autre geste du sort est raté aussi */","if(m.rate===1&&b.k!=='mart')")
    js=un(js,"}else gestes.push([b.t-(b.k==='saut'?.27:.2),b.t+.16,NOMG[b.k],b.rate?'x':'g'])});if(!m.rate){if(o.tp)","}else if(b.k==='mart')gestes.push([b.t-.1,b.t1,NOMG.mart,b.tot?'x':'g']);else gestes.push([b.t-(b.k==='saut'?.27:.2),b.t+.16,NOMG[b.k],b.rate?'x':'g'])});if(!m.rate){if(o.tp)")
    js=un(js,"F={av,ar,beats,chocs,deja:o.deja?1:0,","F={av,ar,beats,chocs,ct:CT,opt:o,suite:S,m,deja:o.deja?1:0,")
    js=un(js,"F.H=[{t:d.tc,d:CT.taps?1.6:CT.dur,","F.H=[{t:d.tc,d:!CT.H?0:CT.taps?1.6:CT.dur,")
    js=un(js,"if(b.k==='mart'&&t>b.t-MA_.AV&&t<b.t1+.4){","if(b.k==='mart'&&b.duel){if(t>b.t-.3&&t<b.t1+.3){const q={o:{},dx:0};LB.marteler.pose(q,t,b,b.duel(t),w(t,b.t-.3,b.t-.1)*(1-w(t,b.t1,b.t1+.3)));opt('hold',q.o);dx+=q.dx}}else if(b.k==='mart'&&t>b.t-MA_.AV&&t<b.t1+.4){")
    # hissé, ses jambes pendent : ses pieds suivent sus ; son manteau est celui du combat (src-c7-p2/manteau.js), sans retouche
    # sa main tenue par le fil reste devant lui, entre la poitrine et la ceinture : jamais sur le manteau, jamais sur la lanterne ; épaule, coude, avant-bras et poing se lisent d'un trait. Plus haut que l'épaule, elle va où le fil la tire
    js=un(js,"function points(G,t){","const mainP=(p,q)=>{const s=p.V(24+(q.tw||0),-56+(q.rl||0)),X=s[0]-p.g.x,Y=-s[1],mou=(v,m)=>v<=m-8?v:v>=m+8?m:m-Math.pow(m+8-v,2)/32,y=mou(q.hy,Y+40),b=sm(w(y,Y-26,Y+2));return[mou(p.bx+q.hx-3,X+lp(12,-27,b)),y]};\nfunction points(G,t){")
    js=un(js,"h:libre(p)","h:p.S>.5?[p.bx+q.hx,q.hy]:mainP(p,q)");js=un(js,"main:L(...libre(p))","main:L(...mainP(p,q))")
    # sa cape : arrachée au-dessus du genou à la fin de la phase II (Kevin, 26 déc. 2026) ; elle ne touche plus ni botte, ni sol (F.court, src-c7-p2/manteau.js)
    js=un(js,"lourd:1,us:F.us,cut:F.cut,","lourd:1,court:1,us:F.us,")
    # soulevé, puis relâché, le tissu suit son corps de plus près
    js=un(js,"vm=F.lourd?1.9:4,","vm=F.lourd?1.9+1.9*Math.max(...[0,.15,.3,.45].map(d=>F.L[0].sus?cl(F.L[0].sus(Math.max(0,t-d))[1]/14):0)):4,")
    js=un(js,"function pied(L,t){let","function pied(L,t){const R=pied_(L,t);if(L.sus){const s=L.sus(t);R.x+=s[0];R.h+=s[1];R.th-=.55*cl(s[1]/22)}return R}\nfunction pied_(L,t){let")
    js=un(js," return MA.monter({L:[pas(F.av,but[0]-34,but[1]-6,F.av[0]),pas(F.ar,but[0]+27,but[1]+4,F.ar[0])],"," const LL=[pas(F.av,but[0]-34,but[1]-6,F.av[0]),pas(F.ar,but[0]+27,but[1]+4,F.ar[0])];if(F.sus)LL.forEach((L,i)=>L.sus=t=>F.sus(t,i));return MA.monter({L:LL,")
    js=un(js,"if(hal){F.hal=1;F.grand=EA.combat(F,fin)","if(hal){F.hal=1;if(o.sus)F.sus=o.sus(F);F.grand=EA.combat(F,fin)")
    # les poignets : [x, y, sens de l'avant-bras]. Les fils s'y nouent, derrière la main, jamais dessus
    js=un(js,"const cz=V(26,","const lo=(x,y)=>{const v=p.V(x,y);return[v[0]-p.g.x,-v[1]]},poig=(H,E,d)=>{const x=H[0]-E[0],y=H[1]-E[1],l=Math.hypot(x,y)||1;return[...L(H[0]-x/l*d,H[1]-y/l*d),Math.atan2(y,x)]},mH=mainP(p,q),Bl=ARM.bras(lo(-20-(q.tw||0),-56-(q.rl||0)),e,2),Sp=lo(24+(q.tw||0),-56+(q.rl||0)),Bp=e.dm>.01?ARM.bras2(Sp,e,mH):null,pL=poig(Bl.W,Bl.El,3),pP=Bp?poig(Bp.W,Bp.El,3):poig(mH,BR7.libre(Sp,mH,BR7.PR).El,17);const cz=V(26,")
    js=un(js,"fer:L(...e.fer),","pL,pP,poi:L(...e.h),fer:L(...e.fer),epl:V(-22,-70),epp:V(35,-50),")
    # les mèches d'ombre passent à la langue commune (corps.js)
    js=un(js,"{cl,sm,lp,w,HZ,meche,piste,TAU}=OM,","{cl,sm,lp,w,HZ,piste,TAU}=OM,");js=un(js,"\nfunction bande(c,f,a,b,e,col,al,n){","\nlet meche=OM.meche;function bande(c,f,a,b,e,col,al,n){")
    js=un(js,"const lueur=(c,x,y,r,rgb,a)=>{if(a<=.01)return;c.save();c.globalCompositeOperation='screen';LB.da.glow(c,x,y,r,rgb,a);c.restore()},mil=","let lueur=(c,x,y,r,rgb,a)=>{if(a<=.01)return;c.save();c.globalCompositeOperation='screen';LB.da.glow(c,x,y,r,rgb,a);c.restore()};const mil=")
    js=un(js,"lueur(c,q.fx||x,q.fy||y-30,330*q.k,","lueur(c,q.fx||x,q.fy||y-30,330*(q.r||q.k),")
    # un coup d'ombre éclaire moins : il ne délave pas l'Umbryn
    js=un(js,"c.fillStyle=`rgba(${RG_[q.ton]},${.2*q.k*Math.exp(-d*13)})`","c.fillStyle=`rgba(${RG_[q.ton]},${.2*(q.ec==null?1:q.ec)*q.k*Math.exp(-d*13)})`")
    js=un(js,"(q.der||u<q.s.dur+2.2)","(q.der||u<q.s.dur+(q.s.suit||2.2))")
    k=js.index("const PLANS=[{g:'Entrée'")
    js=js[:k]+own('corps.js')+'\n'+own('temps.js')+'\n'+tir()+own('esprit.js')+'\n'+(own('loyal.js')+'\n' if p==1 else '')+(own('esprits7.js')+'\n' if p==3 else '')+(own('main7.js')+'\n'+own('gestes7.js')+'\n' if p>1 else '')+own('partie%d.js'%p).replace('/*GREFFE*/',betes.betes(rd)+own('greffe.js') if p==2 else '')+'\n'+own('sortie.js')+"\n})();return C7})();\n"
    if p==2:js=un(js,'.2*(q.ec==null?1:q.ec)*q.k','.05*(q.ec==null?1:q.ec)*q.k')  # l'éclair du choc reste autour du choc, pas de voile sur la salle
    if p<3:js=un(js,'\nconst US={};const C7=',cloche()+'\nconst US={};const C7=')  # parties 1 et 2 : la même, pendue sous le dôme, à sa place
    if p==3:  # la grande cloche suit l'œil et sent les chocs de l'attaque
        js=un(js,'blanc:0,gx:5*Sn(a*.5)','blanc:0,sec:F.sec,gx:5*Sn(a*.5)');js=un(js,'\nconst AIDE=','\nFIN.CL7.oeil=()=>[...P3.oeilA(),(P3.etat().face||[1])[0]];\nconst AIDE=')
    if p==3:  # les esprits des anciens Veilleurs (esprits7.js) : le fantôme nu, et leurs toiles relues point par point gardées en mémoire centrale
        js=fantomes(js);js=un(js,'PR.init();ARM.init();','PO.init();PR.init();ARM.init();');js=un(js,"q.g=q.e.getContext('2d')}if(q.e.width<W","q.g=q.e.getContext('2d',n.startsWith('e7-')?{willReadFrequently:true}:undefined)}if(q.e.width<W")
    return js
if __name__=='__main__':
    p=int(sys.argv[1]);out=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else H.parent/('c7-umbryn-partie%d.html'%p)
    js=script(p);seule=int(sys.argv[3]) if len(sys.argv)>3 else 0
    if seule:js=un(js,'return{SONS:IMP_.SONS,plans:PLANS','PLANS.splice(0,PLANS.length,PLANS[%d]);\nreturn{SONS:IMP_.SONS,plans:PLANS'%(seule-1))
    bl=rd(Q+'src-c7-p2/impacts.js');bl=bl[bl.index('const SONS={'):bl.index('const sons=')]+own('corps.js')+own('temps.js')+own('esprit.js')+own('partie%d.js'%p)
    bruits=json.dumps({n:b64(R/'shared/sounds'/(n+'.mp3')) for n in sorted(set(re.findall(r"\['([a-z0-9-]+)'",bl))) if (R/'shared/sounds'/(n+'.mp3')).exists()})
    mus=H/('musique-%d.mp3'%p)
    page=(P2/'page.html').read_text(encoding='utf-8')
    page=page.replace('Chapitre VII · Le Premier','Chapitre VII · Phase III, '+NOM[p]+(', attaque %d'%seule if seule else ''))
    page=un(page,"if(r===1)b.textContent=un?'Raté':'Ne fait rien';","b.textContent=(p.noms||{})[r]||['Réussi',un?'Raté':'Ne fait rien','Dôme lâché trop tôt','Dôme trop tard','Jamais relâché'][r];if(p.cas&&r>p.cas)b.disabled=true;")
    page=page.replace('/*BRUITS*/',bruits).replace('/*FONTS*/',rd('build/fonts.css')).replace('/*VOIX*/','').replace('/*MUS*/','data:audio/mpeg;base64,'+b64(mus) if mus.exists() else '').replace('/*JS*/',js,1)
    out.write_text(page,encoding='utf-8');print(out,out.stat().st_size)
