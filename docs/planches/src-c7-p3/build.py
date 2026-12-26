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
def fils(s):  # sa main du haut suit le jeu (mx, my), un doigt peut tirer seul (dj) : même dessin, mêmes doigts
    s=un(s,"W=[lp(R[0],WM[0],s.mar),lp(R[1],WM[1],s.mar)]","W=[lp(R[0],WM[0]+(s.mx||0)+(s.wx||0),s.mar),lp(R[1],WM[1]+(s.my||0)+(s.wy||0),s.mar)]")
    s=un(s,"P=[lp(R[0]-20,PM[0],s.mar),lp(R[1]+30,PM[1],s.mar)]","P=[lp(R[0]-20,PM[0]+(s.mx||0),s.mar),lp(R[1]+30,PM[1]+(s.my||0),s.mar)]")
    # quand notre contre le touche : le poignet recule (wx, wy), les doigts s'ouvrent (ouv)
    # ses doigts lâchent la margelle, un par un (la : main de gauche, lb : main de droite)
    s=un(s,"P[1]+y+h-6*tic(","P[1]+y+h-((pl>0?s.la:s.lb)?.[i]||0)*(34+5*Math.sin(t*2.3+i))-6*tic(")
    # son autre main du haut descend tenir un deuxième pantin (nx, ny, fl : les doigts se tournent vers le bas)
    s=un(s,"lp(640,128+b*3+10*son,s.corps)]","lp(640,128+b*3+10*son,s.corps)+(s.ny||0)]");s=un(s,"W=[lp(X0+190,968-14*faim+vib,s.corps),","W=[lp(X0+190,968-14*faim+vib,s.corps)+(s.nx||0),")
    s=un(s,"let hx=W[0]+16,hy=W[1]-26;","let hx=W[0]+16-26*(s.fl||0),hy=W[1]-26+56*(s.fl||0);") if "let hx=W[0]+16,hy=W[1]-26;" in s else un(s,"hx=W[0]+16,hy=W[1]-26;","hx=W[0]+16-26*(s.fl||0),hy=W[1]-26+56*(s.fl||0);")
    s=un(s,"[x,lp(y,-y*.95,ez(cl(s.ch*1.4)))]:[x,y])","[x,lp(y,-y*.95,ez(cl(s.ch*1.4)))]:[x,lp(y,-y*.95,s.fl||0)])");s=un(s,"mainU(c,W,[hx,hy],ti,","s._d=ti;mainU(c,W,[hx,hy],ti,")
    return un(s,"const doigts=(s)=>{","const doigts=s=>doigts_(s).map((d,i)=>[d[0]+(s.mx||0)+(s.ouv||0)*(i-2)*17,d[1]+(s.my||0)-(s.dj?s.dj[i]||0:0)-(s.ouv||0)*(14+7*Math.abs(i-2))]),doigts_=(s)=>{")
def script(p):
    js=B['js'];G=B['C']['geants']
    js=un(js,"LB.lang.cur='fr';","LB.lang.cur='fr';",) if 0 else js
    u0=B['C']['umb']();js=un(js,u0,fils(u0))
    mart=rd('shared/js/39-marteler.js')
    i=js.index("LB.lang.cur='fr';");js=js[:i]+('' if 'LB.CHUTE_T=' in js else rd('shared/js/20-chute.js')+'\n')+('' if 'LB.marteler=' in js else mart+'\n')+js[i:]  # la chute commune du Veilleur, puis le marteler
    # les géants : seulement là où ils servent
    if p>1:js=un(js,"\nconst US={};const C7=","\n"+('' if '33-lointains.js' in G.SHARED else rd('shared/js/33-lointains.js')+'\n')+G.js(rd)+(COM/'geants.js').read_text(encoding='utf-8')+'\n'+(COM/'fantomes.js').read_text(encoding='utf-8')+"\nconst US={};const C7=")
    js=un(js,"\nconst US={};const C7=","\n"+finale()+(COM/'notre.js').read_text(encoding='utf-8')+"\nconst US={};const C7=")
    # sa levée du trône et sa marche : cuites seulement si on les demande, la page s'ouvre plus vite
    js=un(js,"function monter(F){","const paresse=F=>{const N=['b','t','bal'];for(const k of N)Object.defineProperty(F,k,{configurable:true,get(){for(const n of N)delete F[n];monter(F);return F[k]}});return F};\nfunction monter(F){")
    js=un(js,"const F0=MA.monter({","const F0=MA.paresse({");js=un(js,",pose,monter,peint,",",pose,monter,paresse,peint,")
    js=un(js,"cadre1=piste([[0,{z:1,X:480,Y:270}],[1.2,{}]","cadre1=((L,z)=>{let p;return t=>(p=p||piste(L(),z))(t)})(()=>[[0,{z:1,X:480,Y:270}],[1.2,{}]")
    # l'étoffe : la largeur de chaque maille ne change jamais, elle se calcule une fois
    js=un(js,"const larg=(i,j)=>{const a=col(","const LM=[],larg=(i,j)=>LM[i*NN+j]??(LM[i*NN+j]=larg_(i,j)),larg_=(i,j)=>{const a=col(")
    # la matière : les couleurs des géants s'y ajoutent
    js=un(js,"return{masse,grains:grainsM","return{GAM,masse,grains:grainsM")
    # une suite de sorts dans une autre salle, avec un corps tenu par des fils
    js=un(js,"scene(c,F,t,a,{n1:o.us>0?1:0","(o.scene||scene)(c,F,t,a,{suite:S,n1:o.us>0?1:0")
    js=un(js,"F.P=piste(cles,B0);if(hal)","F.P=(o.pantin||(p=>p))(piste(cles,B0),S);if(hal)")
    # marteler dans une suite : le duel de LB.marteler, ses appuis selon la difficulté, et le raté « arrêté »
    js=un(js,"for(const b of s.gestes()){const q={...b,t:b.t+t0};","for(const b of s.gestes(m.d)){const q={...b,t:b.t+t0};if(b.k==='mart'){q.tc=b.tc.map(x=>x+t0);q.t1=b.t1+t0;q.duel=t=>US_.duelV(q,t)}")
    js=un(js,"const Q=beats.slice(-s.gestes().length),b=Q.find(q=>q.k==='tenir'),r=s.rate;","const Q=beats.slice(-s.gestes(m.d).length),b=Q.find(q=>q.k==='tenir')||Q.find(q=>q.k==='mart'),r=s.rate;")
    js=un(js,"rater(F,b,m.rate,b.coups[0]+r.touche,m.rate===4?b.t+GARDEE:d.t0+r.tot,r.chute);","if(b.k==='mart')US_.cede(F,b);else rater(F,b,m.rate,b.coups[0]+r.touche,m.rate===4?b.t+GARDEE:d.t0+r.tot,r.chute);")
    js=un(js,"if(m.rate===1)/* il ne fait rien : l'autre geste du sort est raté aussi */","if(m.rate===1&&b.k!=='mart')")
    js=un(js,"}else gestes.push([b.t-(b.k==='saut'?.27:.2),b.t+.16,NOMG[b.k],b.rate?'x':'g'])});if(!m.rate){if(o.tp)","}else if(b.k==='mart')gestes.push([b.t-.1,b.t1,NOMG.mart,b.tot?'x':'g']);else gestes.push([b.t-(b.k==='saut'?.27:.2),b.t+.16,NOMG[b.k],b.rate?'x':'g'])});if(!m.rate){if(o.tp)")
    js=un(js,"F={av,ar,beats,chocs,deja:o.deja?1:0,","F={av,ar,beats,chocs,ct:CT,opt:o,suite:S,m,deja:o.deja?1:0,")
    js=un(js,"F.H=[{t:d.tc,d:CT.taps?1.6:CT.dur,","F.H=[{t:d.tc,d:!CT.H?0:CT.taps?1.6:CT.dur,")
    js=un(js,"if(b.k==='mart'&&t>b.t-.13&&t<b.t1+.3){","if(b.k==='mart'&&b.duel){if(t>b.t-.3&&t<b.t1+.3){const q={o:{},dx:0};LB.marteler.pose(q,t,b,b.duel(t),w(t,b.t-.3,b.t-.1)*(1-w(t,b.t1,b.t1+.3)));opt('hold',q.o);dx+=q.dx}}else if(b.k==='mart'&&t>b.t-.13&&t<b.t1+.3){")
    js=un(js,"const lueur=(c,x,y,r,rgb,a)=>{if(a<=.01)return;c.save();c.globalCompositeOperation='screen';LB.da.glow(c,x,y,r,rgb,a);c.restore()},mil=","let lueur=(c,x,y,r,rgb,a)=>{if(a<=.01)return;c.save();c.globalCompositeOperation='screen';LB.da.glow(c,x,y,r,rgb,a);c.restore()};const mil=")
    # un coup d'ombre éclaire moins : il ne délave pas l'Umbryn
    js=un(js,"c.fillStyle=`rgba(${RG_[q.ton]},${.2*q.k*Math.exp(-d*13)})`","c.fillStyle=`rgba(${RG_[q.ton]},${.2*(q.ec==null?1:q.ec)*q.k*Math.exp(-d*13)})`")
    js=un(js,"(q.der||u<q.s.dur+2.2)","(q.der||u<q.s.dur+(q.s.suit||2.2))")
    k=js.index("const PLANS=[{g:'Entrée'")
    js=js[:k]+own('corps.js')+'\n'+own('temps.js')+'\n'+own('partie%d.js'%p)+'\n'+own('sortie.js')+"\n})();return C7})();\n"
    return js
if __name__=='__main__':
    p=int(sys.argv[1]);out=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else H.parent/('c7-umbryn-partie%d.html'%p)
    js=script(p);bl=rd(Q+'src-c7-p2/impacts.js');bl=bl[bl.index('const SONS={'):bl.index('const sons=')]+own('corps.js')+own('temps.js')+own('partie%d.js'%p)
    bruits=json.dumps({n:b64(R/'shared/sounds'/(n+'.mp3')) for n in sorted(set(re.findall(r"\['([a-z0-9-]+)'",bl))) if (R/'shared/sounds'/(n+'.mp3')).exists()})
    mus=H/('musique-%d.mp3'%p)
    page=(P2/'page.html').read_text(encoding='utf-8')
    page=page.replace('Chapitre VII · Le Premier','Chapitre VII · Phase III, '+NOM[p])
    page=un(page,"if(r===1)b.textContent=un?'Raté':'Ne fait rien';","b.textContent=(p.noms||{})[r]||['Réussi',un?'Raté':'Ne fait rien','Dôme lâché trop tôt','Dôme trop tard','Jamais relâché'][r];if(p.cas&&r>p.cas)b.disabled=true;")
    page=page.replace('/*BRUITS*/',bruits).replace('/*FONTS*/',rd('build/fonts.css')).replace('/*VOIX*/','').replace('/*MUS*/','data:audio/mpeg;base64,'+b64(mus) if mus.exists() else '').replace('/*JS*/',js,1)
    out.write_text(page,encoding='utf-8');print(out,out.stat().st_size)
