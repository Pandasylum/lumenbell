#!/usr/bin/env python3
"""Planches des sorts de l'Umbryn (C7, phase III). Usage : python3 build.py 1|2|3 [sortie].
Tout le combat de la phase II (src-c7-p2) est lu par son propre build.py, sans copie : une retouche faite là-bas arrive ici. S'y ajoutent la forme finale (src-umbryn) et les géants (src-c7-communs)."""
import sys,pathlib,json,re
sys.dont_write_bytecode=True
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2];Q='docs/planches/';P2=H.parent/'src-c7-p2'
rd=lambda p:(R/p).read_text(encoding='utf-8');own=lambda f:(H/f).read_text(encoding='utf-8')
def un(s,x,y):
    assert s.count(x)==1,(s.count(x),x[:90]);return s.replace(x,y)
B={'__file__':str(P2/'build.py'),'__name__':'p2'};exec(compile((P2/'build.py').read_text(encoding='utf-8'),'p2','exec'),B)
b64=B['b64'];COM=H.parent/'src-c7-communs'
NOM={1:'première partie',2:'deuxième partie',3:'troisième partie'}
MUS={1:'c7-p3-1.mp3',2:'c7-p3-2.mp3',3:'c7-p3-3-1.mp3'}
def finale():  # la forme finale validée, enfermée : ses noms (salle, Umbryn sans décalage) ne touchent pas ceux du combat
    s=''.join(('\n'+rd(Q+'src-umbryn/'+f)) for f in ('sommet7.js','umbryn.js','lieu.js','salle7.js','colosse.js','debris.js'))
    s=un(s,'return{petit,jour,fus,','return{doigtsU:mainU,petit,jour,fus,') if 0 else s
    s=un(s,"},main,pouce,barbe,puits,","},main,pouce,doigt,Q,barbe,puits,")
    e=rd(Q+'src-umbryn/scene2.js');e=e.replace('LB.dpr=Math.max(2,LB.dpr||1);','')
    # la lanterne et le Veilleur viennent du combat ; ce qui casse se choisit coup par coup (o.casse)
    e=un(e,'lampe(c,s.blanc,t);veil(c,VX,t);c.restore();if(s.i===2)','if(!s.jeu){lampe(c,s.blanc,t);veil(c,VX,t)}c.restore();if(s.i===2)')
    e=un(e,"CO.barbe(c,t,s);CO.main(c,s,1,t);CO.main(c,s,-1,t);","CO.barbe(c,t,s);if(s.mainG!==0)CO.main(c,s,1,t);if(s.mainD!==0)CO.main(c,s,-1,t);if(s.arriere)s.arriere(c);")
    e=un(e,"CO.pouce(c,s,1,t);CO.pouce(c,s,-1,t);DB.pres(c,t,s);","if(s.mainG!==0)CO.pouce(c,s,1,t);if(s.mainD!==0)CO.pouce(c,s,-1,t);if(!s.jeu)DB.pres(c,t,s);")
    e=un(e,'},draw};','},draw,finale,avant,lampe,vign,CO,DB,UM,SL,S7,LI,NU,VX,avec(f){const g=K6.R.nuit;K6.R.nuit=NU;try{return f()}finally{K6.R.nuit=g}}};')
    return 'const FIN=(()=>{'+s+'\n'+e+'\n})();\n'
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
    s=un(s,"[x,lp(y,-y*.95,ez(cl(s.ch*1.4)))]:[x,y])","[x,lp(y,-y*.95,ez(cl(s.ch*1.4)))]:[x,lp(y,-y*.95,s.fl||0)])");s=un(s,"mainU(c,W,[hx,hy],ti,","s._d=ti;mainU(c,W,[hx,hy],ti,")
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
def script(p):
    js=B['js'];G=B['C']['geants']
    js=un(js,"LB.lang.cur='fr';","LB.lang.cur='fr';",) if 0 else js
    u0=B['C']['umb']();js=un(js,u0,fils(u0))
    js=un(js,"if(P.deux)an.deux=suit(P.deux,u);return{an","if(P.deux)an.deux=suit(P.deux,u);if(P.libre)Object.assign(an,P.libre(u));return{an");js=un(js,"mL=[res('lx',","mL=A.net?[b[0]+A.mx,b[1]+A.my]:[res('lx',")  # l'autre main va où la fiche le dit : la corde de l'arc
    mart=rd('shared/js/39-marteler.js')
    i=js.index("LB.lang.cur='fr';");js=js[:i]+('' if 'LB.CHUTE_T=' in js else rd('shared/js/20-chute.js')+'\n')+('' if 'LB.marteler=' in js else mart+'\n')+js[i:]  # la chute commune du Veilleur, puis le marteler
    # les géants : seulement là où ils servent
    if p>1:js=un(js,"\nconst US={};const C7=","\n"+('' if '33-lointains.js' in G.SHARED else rd('shared/js/33-lointains.js')+'\n')+G.js(rd)+(COM/'geants.js').read_text(encoding='utf-8')+'\n'+(COM/'fantomes.js').read_text(encoding='utf-8')+"\nconst US={};const C7=")
    if p>1:  # le vortex commun du lot 2 n'a plus de table de formes : les géants du C6 gardent seulement leurs tons
        i=js.index("Object.assign(VO.NOY.sh,");js=js[:i]+js[js.index("});",i)+3:]
    js=un(js,"\nconst US={};const C7=","\n"+finale()+(COM/'notre.js').read_text(encoding='utf-8')+"\nconst US={};const C7=")
    # sa levée du trône et sa marche : cuites seulement si on les demande, la page s'ouvre plus vite
    js=un(js,"function monter(F){","const paresse=F=>{const N=['b','t','bal'];for(const k of N)Object.defineProperty(F,k,{configurable:true,get(){for(const n of N)delete F[n];monter(F);return F[k]}});return F};\nfunction monter(F){")
    js=un(js,"const F0=MA.monter({","const F0=MA.paresse({");js=un(js,",pose,monter,peint,",",pose,monter,paresse,peint,")
    js=un(js,"cadre1=piste([[0,{z:1,X:480,Y:270}],[1.2,{}]","cadre1=((L,z)=>{let p;return t=>(p=p||piste(L(),z))(t)})(()=>[[0,{z:1,X:480,Y:270}],[1.2,{}]")
    # l'étoffe : la largeur de chaque maille ne change jamais, elle se calcule une fois
    js=un(js,"const larg=(i,j)=>{const a=col(","const LM=[],larg=(i,j)=>LM[i*NN+j]??(LM[i*NN+j]=larg_(i,j)),larg_=(i,j)=>{const a=col(")
    # la matière de ses sorts : les effets communs (LB.matiere), ce fichier ne choisit que les tons
    js=un(js,"\nconst EF=(()=>{","\n"+''.join(rd('shared/js/'+f)+'\n' for f in ['29-matiere-eau.js','29-matiere-glace.js'] if f not in B['SH'])+own('matiere6.js').replace('/*JETFEU*/',jetfeu())+"\nconst EF=(()=>{")
    # une suite de sorts dans une autre salle, avec un corps tenu par des fils
    js=un(js,"scene(c,F,t,a,{n1:o.us>0?1:0","(o.scene||scene)(c,F,t,a,{suite:S,n1:o.us>0?1:0")
    js=un(js,"F.P=piste(cles,B0);if(hal)","F.P=(o.pantin||(p=>p))(piste(cles,B0),S,F);if(hal)")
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
    js=un(js,"h:[p.bx+q.hx-(p.S>.5?0:3),q.hy]","h:p.S>.5?[p.bx+q.hx,q.hy]:mainP(p,q)");js=un(js,"main:L(p.bx+q.hx-3,q.hy)","main:L(...mainP(p,q))")
    # sa cape garde la déchirure du combat, au même endroit, mais dans une étoffe d'un seul tenant : les deux bords effilochés tombent ensemble, jamais un panneau à part
    js=un(js,"const ouvert=fendu(F,Math.max(0,t)),","const ouvert=false,")
    i0=js.index("if(fd&&i===DI+1&&b>DJ){const q=DJ+2-a;");i1=js.index("plein(D,G);",js.index("reste(c,i,a,D,G,sc,plein);continue}",i0));js=js[:i0]+"if(fd&&i>=DI&&i<DI+3&&b>AC+1){accroc(c,i,a,D,G,sc);continue}"+js[i1:]
    js=un(js,"function peint(c,F,t){const fd=","/* l'accroc : une fente qui s'ouvre vers l'ourlet à travers trois lés ; u, la place dans la largeur ; ses bords sont mâchés, des fils en pendent */const AC=12.4;const LEV=[0,1].map(s=>Array.from({length:NN*3},(_,n)=>{const j=n/3,v=cl((j-AC)/(NN-1-AC)),g=v<=0?0:.1+1.9*Math.pow(v,1.25)*(1+.28*Math.sin(j*1.9+1)),m=1.5+.34*v*Math.sin(j*.75+2);return v<=0?1.5:Math.max(.06,Math.min(2.94,m+(s?.58:-.42)*g+(HZ(n,s?53:59)-.5)*(.1+.34*v)))}));\nfunction accroc(c,i,a,D,G,sc){const k=i-DI,n=D.length-1,A=[],L=[],R=[],Z=[];for(let m=0;m<=n*3;m++){const f=Math.min(n-1,Math.floor(m/3)),q=m/3-f,p=[0,1].map(d=>lp(D[f][d],D[f+1][d],q)),z=[0,1].map(d=>lp(G[f][d],G[f+1][d],q)),J=Math.min(NN*3-1,a*3+m),x=cl(LEV[0][J]-k),y=cl(LEV[1][J]-k),w_=v=>[lp(p[0],z[0],v),lp(p[1],z[1],v)];A.push(p);Z.push(z);L.push([...w_(x),x]);R.push([...w_(y),y])}for(const [P,Q,s] of [[A,L,0],[R,Z,1]]){const B=s?P:Q,vu=B.filter(p=>s?p[2]<.995:p[2]>.005);if(vu.length<2)continue;c.beginPath();P.forEach((p,j)=>j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));for(let j=Q.length-1;j>=0;j--)c.lineTo(Q[j][0],Q[j][1]);c.closePath();c.fill();B.forEach((p,m)=>{const J=a*3+m;if(J<AC*3+1||p[2]<.02||p[2]>.98)return;const v=B[m+1];if(v&&v[2]>.02&&v[2]<.98){ligne(c,[[p[0]+(s?1:-1)*1.1*sc,p[1]],[v[0]+(s?1:-1)*1.1*sc,v[1]]],T('ivoire',.3,.55),1.1*sc);ligne(c,[p,v],T('ivoire',.9),.7*sc)}if(HZ(J,s+61)>.5){const e=s?-1:1,l=(4+11*HZ(J,67)*cl((J/3-AC)/5))*sc;ligne(c,[p,[p[0]+e*2.2*sc,p[1]+l*.5],[p[0]+e*(1+2*HZ(J,71))*sc,p[1]+l]],T('ivoire',.62),.8*sc)}})}}\n/* là où la fente bâille vraiment, on voit le décor : trou = son contour à l'écran, sans ce qu'un pli plus proche recouvre */function trou(E,M){const A=[],B=[],dans=(p,i,j)=>{const Q=[E[i*NN+j],E[(i+1)*NN+j],E[(i+1)*NN+j+1],E[i*NN+j+1]];let o=false;for(let a=0,b=3;a<4;b=a++)if((Q[a][1]>p[1])!==(Q[b][1]>p[1])&&p[0]<(Q[b][0]-Q[a][0])*(p[1]-Q[a][1])/(Q[b][1]-Q[a][1])+Q[a][0])o=!o;return o};for(let m=Math.ceil((AC+2.5)*3);m<=(NN-1)*3;m++){const f=Math.min(NN-2,Math.floor(m/3)),q=m/3-f,at=u=>{const k=Math.min(2,Math.floor(u)),r=u-k,P=[0,1].map(z=>{const a=E[(DI+k+z)*NN+f],b=E[(DI+k+z)*NN+f+1];return[lp(a[0],b[0],q),lp(a[1],b[1],q)]});return[lp(P[0][0],P[1][0],r),lp(P[0][1],P[1][1],r)]},J=Math.min(NN*3-1,m),L=LEV[0][J],R=LEV[1][J],o=cl((m/3-AC-2.5)/2.5)*.42,g=at(lp((L+R)/2,L,o*2)),d=at(lp((L+R)/2,R,o*2)),c0=[(g[0]+d[0])/2,(g[1]+d[1])/2];let cache=haut(M,DI+1,f)<3;for(let i=DI+3;i<NB-1&&!cache;i++)for(let j=6;j<NN-1&&!cache;j++)if(dans(c0,i,j))cache=true;if(cache){A.push(c0);B.push(c0)}else{A.push(g);B.push(d)}}return A.concat(B.reverse())}\nfunction peint(c,F,t){const fd=")
    # il se fend loin en avant : le pan passe par-dessus le mollet et rejoint la traîne derrière le talon, au lieu de tomber devant la botte (talon_)
    # soulevé, puis relâché, le tissu suit son corps de plus près
    js=un(js,"vm=F.lourd?1.9:4,","vm=F.lourd?1.9+1.9*Math.max(...[0,.15,.3,.45].map(d=>F.L[0].sus?cl(F.L[0].sus(Math.max(0,t-d))[1]/14):0)):4,")
    # soulevé, puis pendant qu'il retombe, elle pend : ses lés gardent des plis larges et un ourlet continu, sans marche d'un lé à l'autre
    js=un(js,"E=pose_(image(F.t,t,0),M),e=(i,j)=>","E=talon_(pend_(pose_(image(F.t,t,0),M),F,t),F,t),e=(i,j)=>")
    js=un(js,"function pose_(E,M){","function leve_(F,t){const S_=F.L[0].sus;let l=0;if(S_)for(let d=0;d<=1.2;d+=.1)l=Math.max(l,cl(S_(Math.max(0,t-d))[1]/14)*(1-sm(w(d,.75,1.2))));return l}\n/* des plis inégaux, nés à l'épaule : creux et bosses ne tombent jamais à distance égale */const PLI=Array.from({length:NB},(_,i)=>.62*Math.sin(i*.83+.5*Math.sin(i*.37)+.6)+.38*Math.sin(i*1.61+2.1));\nfunction pend_(E,F,t){const l=leve_(F,t),S_=F.L[0].sus;if(l<=0)return E;for(let n=0;n<2;n++){const R=E.map(p=>p.slice());for(let i=0;i<NB;i++)for(let j=5;j<NN;j++){const k=l*.8*sm((j-4)/9);for(let d=0;d<2;d++){const a=R[Math.max(0,i-1)*NN+j][d],b=R[Math.min(NB-1,i+1)*NN+j][d],o=R[i*NN+j][d];/* les deux bords glissent aussi, sans se replier */E[i*NN+j][d]=lp(o,i&&i<NB-1?(a+b)/2:(o*2+a+b)/4,k)}}}/* le tissu retombe en vagues larges, jamais en dents */for(let n=0;n<5;n++){const R=E.map(p=>p.slice());for(let i=0;i<NB;i++)for(let j=2;j<NN-1;j++)for(let d=0;d<2;d++)E[i*NN+j][d]=lp(R[i*NN+j][d],(R[i*NN+j-1][d]+R[i*NN+j+1][d])/2,.8*l)}/* l'air s'échappe : une vague descend de l'épaule à l'ourlet et s'éteint */{const v=l*(1-cl(S_(t)[1]/20));if(v>.02)for(let i=0;i<NB;i++)for(let j=3;j<NN;j++){const h=j/NN,o=Math.sin(j*.62-t*8.5+i*.16)*h*(1-h*.35)*v;E[i*NN+j][0]+=7*o;E[i*NN+j][1]-=3.2*o}}/* le bord de devant tombe aussi bas que le reste : l'ourlet fait une seule courbe */{const B=[];for(let i=NB-13;i<NB-8;i++)B.push(E[i*NN+NN-1][1]);const H=Math.min(Math.max(...E.filter((p,k)=>k%NN===NN-1).map(p=>p[1])),B.reduce((a,b)=>a+b)/B.length+5);for(let i=NB-9;i<NB;i++){const a=E[i*NN+4][1],b=E[i*NN+NN-1][1],f=(H-3-a)/Math.max(30,b-a),q=l*sm((i-NB+10)/4);if(f>1)for(let j=5;j<NN;j++)E[i*NN+j][1]=a+(E[i*NN+j][1]-a)*lp(1,Math.min(1.6,f),q)}for(let i=NB-10;i<NB;i++){const a=E[i*NN+4][1],b=E[i*NN+NN-1][1],m=E[(i-1)*NN+NN-1][1]+1.6;if(b>m&&m>a+20)for(let j=5;j<NN;j++)E[i*NN+j][1]=a+(E[i*NN+j][1]-a)*lp(1,(m-a)/(b-a),l)}/* l'étoffe repliée sous elle ne dépasse pas l'ourlet */for(let i=NB-9;i<NB;i++)for(let j=8;j<NN;j++){const p=E[i*NN+j],d=p[1]-H+4;if(d>0)p[1]-=l*(d-4*(1-Math.exp(-d/4)))}}return E}\nfunction talon_(E,F,t){const f=[pied(F.L[0],t),pied(F.L[1],t)].sort((a,b)=>b.x-a.x)[0],h=ecran([f.x+TAL,sol(f.x,f.z),f.z]),X=h[0]+9*h[2],Y=h[1]-46*h[2];for(let i=0;i<NB;i++){const o=E[i*NN+2],b=E[i*NN+NN-1],k=sm((b[0]-X)/(34*h[2]));if(k<=0||o[1]>Y-20)continue;const g=.9+.25*Math.sin(i*1.7);for(let j=3;j<NN;j++){const p=E[i*NN+j],v=(p[1]-o[1])/(Y-o[1]),x=v<1?lp(o[0],X+3*g,Math.pow(cl(v),1.15)):X+3*g+(b[0]-X)*.5*Math.pow(cl((p[1]-Y)/(46*h[2])),2),d=x+(i/NB-.5)*10*v-p[0];if(d>0)p[0]+=d*k}}return E}\nfunction pose_(E,M){")
    # soulevée, la doublure ne se voit que d'un seul bloc, par le bas, et la lumière glisse de pli en pli au lieu de changer à chaque lé
    js=un(js,"ench=[],envers=[];","ench=[],envers=[],LV=leve_(F,t),perce=fd&&(()=>{const Q=trou(E,M);c.save();c.beginPath();c.rect(-600,-600,2600,1900);Q.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip('evenodd');return 1})(),air_=(i,j)=>{const A=e(i,j),B_=e(i+1,j),C=e(i,j+1),D=e(i+1,j+1);return(B_[0]-A[0])*(C[1]-A[1])-(B_[1]-A[1])*(C[0]-A[0])+(B_[0]-D[0])*(D[1]-C[1])-(B_[1]-D[1])*(D[0]-C[0])},bloc=(i,j)=>{let s=0;for(let a=Math.max(0,i-4);a<=Math.min(NB-2,i+4);a++)for(let b=Math.max(0,j-3);b<=Math.min(NN-2,j+3);b++)s+=air_(a,b)*(5-Math.abs(a-i));return s/40},eclat=(i,J,s)=>{const I=Math.min(i,NB-2),p=(I*NN+J)*3,q=((I+1)*NN+J)*3,d=(I*NN+J+1)*3,ux=M[q]-M[p],uy=M[q+1]-M[p+1],uz=M[q+2]-M[p+2],vx=M[d]-M[p],vy=M[d+1]-M[p+1],vz=M[d+2]-M[p+2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,l=Math.hypot(nx,ny,nz)||1;return Math.max(0,s*(-.42*nx+.84*nz)/l+.5*Math.abs(ny/l))};")
    js=un(js,"-(B_[1]-D[1])*(D[0]-C[0]));/* couché, on n'en voit que le dessus */","-(B_[1]-D[1])*(D[0]-C[0]));if(LV>.04)S[j]=bloc(i,j);/* couché, on n'en voit que le dessus */")
    js=un(js,"const pl=(i%2?.09:-.07)*Math.min(1,J/NN*2.5),li=Math.max(0,s*(-.42*nx+.84*nz)+.5*Math.abs(ny)),","const pl=lp(i%2?.09:-.07,dos?.12*PLI[i]:.07+.26*PLI[i],LV)*Math.min(1,J/NN*2.5),li0=Math.max(0,s*(-.42*nx+.84*nz)+.5*Math.abs(ny)),li=LV>0?lp(li0,[-3,-2,-1,0,1,2,3].reduce((a,k)=>a+eclat(Math.max(0,Math.min(NB-2,i+k)),J,s)*(4-Math.abs(k)),0)/16,LV):li0,")
    js=un(js,"if(LI.length>1)ligne(c,LI,T('ivoire',i%2?.96:.2,i%2?.5:.42),","if(LI.length>1)ligne(c,LI,T('ivoire',i%2?.96:.2,(i%2?.5:.42)*(1-LV)),")
    js=un(js,"bord=traine(c,E,M,sc);","{c.save();c.globalAlpha*=1-LV;bord=traine(c,E,M,sc);c.restore()}")
    js=un(js,"ligne(c,P,T('or7',.3),2.6*sc);ligne(c,P.map(p=>[p[0]-.5*sc,p[1]]),T('or7',.78),1.3*sc)}","ligne(c,P,T('or7',.3),2.6*sc);ligne(c,P.map(p=>[p[0]-.5*sc,p[1]]),T('or7',.78),1.3*sc);if(perce)c.restore()}")
    js=un(js,"y=bord&&bord(z[0]);","y=LV<.3&&bord&&bord(z[0]);")
    js=un(js,"function pied(L,t){let","function pied(L,t){const R=pied_(L,t);if(L.sus){const s=L.sus(t);R.x+=s[0];R.h+=s[1];R.th-=.55*cl(s[1]/22)}return R}\nfunction pied_(L,t){let")
    js=un(js," return MA.monter({L:[pas(F.av,but[0]-34,but[1]-6,F.av[0]),pas(F.ar,but[0]+27,but[1]+4,F.ar[0])],"," const LL=[pas(F.av,but[0]-34,but[1]-6,F.av[0]),pas(F.ar,but[0]+27,but[1]+4,F.ar[0])];if(F.sus)LL.forEach((L,i)=>L.sus=t=>F.sus(t,i));return MA.monter({L:LL,")
    js=un(js,"if(hal){F.hal=1;F.grand=EA.combat(F,fin)","if(hal){F.hal=1;if(o.sus)F.sus=o.sus(F);F.grand=EA.combat(F,fin)")
    js=un(js,"fer:L(...e.fer),","poi:L(...e.h),fer:L(...e.fer),epl:V(-22,-70),epp:V(35,-50),")
    # les mèches d'ombre passent à la langue commune (corps.js)
    js=un(js,"{cl,sm,lp,w,HZ,meche,piste,TAU}=OM,","{cl,sm,lp,w,HZ,piste,TAU}=OM,");js=un(js,"\nfunction bande(c,f,a,b,e,col,al,n){","\nlet meche=OM.meche;function bande(c,f,a,b,e,col,al,n){")
    js=un(js,"const lueur=(c,x,y,r,rgb,a)=>{if(a<=.01)return;c.save();c.globalCompositeOperation='screen';LB.da.glow(c,x,y,r,rgb,a);c.restore()},mil=","let lueur=(c,x,y,r,rgb,a)=>{if(a<=.01)return;c.save();c.globalCompositeOperation='screen';LB.da.glow(c,x,y,r,rgb,a);c.restore()};const mil=")
    # un coup d'ombre éclaire moins : il ne délave pas l'Umbryn
    js=un(js,"c.fillStyle=`rgba(${RG_[q.ton]},${.2*q.k*Math.exp(-d*13)})`","c.fillStyle=`rgba(${RG_[q.ton]},${.2*(q.ec==null?1:q.ec)*q.k*Math.exp(-d*13)})`")
    js=un(js,"(q.der||u<q.s.dur+2.2)","(q.der||u<q.s.dur+(q.s.suit||2.2))")
    k=js.index("const PLANS=[{g:'Entrée'")
    js=js[:k]+own('corps.js')+'\n'+own('temps.js')+'\n'+tir()+own('esprit.js')+'\n'+(own('loyal.js')+'\n' if p==1 else '')+own('partie%d.js'%p)+'\n'+own('sortie.js')+"\n})();return C7})();\n"
    return js
if __name__=='__main__':
    p=int(sys.argv[1]);out=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else H.parent/('c7-umbryn-partie%d.html'%p)
    js=script(p);bl=rd(Q+'src-c7-p2/impacts.js');bl=bl[bl.index('const SONS={'):bl.index('const sons=')]+own('corps.js')+own('temps.js')+own('esprit.js')+own('partie%d.js'%p)
    bruits=json.dumps({n:b64(R/'shared/sounds'/(n+'.mp3')) for n in sorted(set(re.findall(r"\['([a-z0-9-]+)'",bl))) if (R/'shared/sounds'/(n+'.mp3')).exists()})
    mus=H/('musique-%d.mp3'%p)
    page=(P2/'page.html').read_text(encoding='utf-8')
    page=page.replace('Chapitre VII · Le Premier','Chapitre VII · Phase III, '+NOM[p])
    page=un(page,"if(r===1)b.textContent=un?'Raté':'Ne fait rien';","b.textContent=(p.noms||{})[r]||['Réussi',un?'Raté':'Ne fait rien','Dôme lâché trop tôt','Dôme trop tard','Jamais relâché'][r];if(p.cas&&r>p.cas)b.disabled=true;")
    page=page.replace('/*BRUITS*/',bruits).replace('/*FONTS*/',rd('build/fonts.css')).replace('/*VOIX*/','').replace('/*MUS*/','data:audio/mpeg;base64,'+b64(mus) if mus.exists() else '').replace('/*JS*/',js,1)
    out.write_text(page,encoding='utf-8');print(out,out.stat().st_size)
