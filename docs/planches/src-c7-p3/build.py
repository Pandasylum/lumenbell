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
    s=un(s,"W=[lp(R[0],WM[0],s.mar),lp(R[1],WM[1],s.mar)]","W=[lp(R[0],WM[0]+(s.mx||0),s.mar),lp(R[1],WM[1]+(s.my||0),s.mar)]")
    s=un(s,"P=[lp(R[0]-20,PM[0],s.mar),lp(R[1]+30,PM[1],s.mar)]","P=[lp(R[0]-20,PM[0]+(s.mx||0),s.mar),lp(R[1]+30,PM[1]+(s.my||0),s.mar)]")
    return un(s,"const doigts=(s)=>{","const doigts=s=>doigts_(s).map((d,i)=>[d[0]+(s.mx||0),d[1]+(s.my||0)-(s.dj?s.dj[i]||0:0)]),doigts_=(s)=>{")
def script(p):
    js=B['js'];G=B['C']['geants']
    js=un(js,"LB.lang.cur='fr';","LB.lang.cur='fr';",) if 0 else js
    u0=B['C']['umb']();js=un(js,u0,fils(u0))
    mart=rd('shared/js/39-marteler.js')
    i=js.index("LB.lang.cur='fr';");js=js[:i]+('' if 'LB.marteler=' in js else mart+'\n')+js[i:]
    # les géants : seulement là où ils servent
    if p>1:js=un(js,"\nconst US={};const C7=","\n"+G.js(rd)+(COM/'geants.js').read_text(encoding='utf-8')+'\n'+(COM/'fantomes.js').read_text(encoding='utf-8')+"\nconst US={};const C7=")
    js=un(js,"\nconst US={};const C7=","\n"+finale()+(COM/'notre.js').read_text(encoding='utf-8')+"\nconst US={};const C7=")
    # une suite de sorts dans une autre salle, avec un corps tenu par des fils
    js=un(js,"scene(c,F,t,a,{n1:o.us>0?1:0","(o.scene||scene)(c,F,t,a,{suite:S,n1:o.us>0?1:0")
    js=un(js,"F.P=piste(cles,B0);if(hal)","F.P=(o.pantin||(p=>p))(piste(cles,B0),S);if(hal)")
    k=js.index("const PLANS=[{g:'Entrée'")
    js=js[:k]+own('corps.js')+'\n'+own('partie%d.js'%p)+'\n'+own('sortie.js')+"\n})();return C7})();\n"
    return js
if __name__=='__main__':
    p=int(sys.argv[1]);out=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else H.parent/('c7-umbryn-partie%d.html'%p)
    js=script(p);bl=rd(Q+'src-c7-p2/impacts.js');bl=bl[bl.index('const SONS={'):bl.index('const sons=')]+own('corps.js')+own('partie%d.js'%p)
    bruits=json.dumps({n:b64(R/'shared/sounds'/(n+'.mp3')) for n in sorted(set(re.findall(r"\['([a-z0-9-]+)'",bl))) if (R/'shared/sounds'/(n+'.mp3')).exists()})
    mus=H/('musique-%d.mp3'%p)
    page=(P2/'page.html').read_text(encoding='utf-8')
    page=page.replace('Chapitre VII · Le Premier','Chapitre VII · Phase III, '+NOM[p])
    page=un(page,"if(r===1)b.textContent=un?'Raté':'Ne fait rien';","b.textContent=(p.noms||{})[r]||['Réussi',un?'Raté':'Ne fait rien','Dôme lâché trop tôt','Dôme trop tard','Jamais relâché'][r];if(p.cas&&r>p.cas)b.disabled=true;")
    page=page.replace('/*BRUITS*/',bruits).replace('/*FONTS*/',rd('build/fonts.css')).replace('/*VOIX*/','').replace('/*MUS*/','data:audio/mpeg;base64,'+b64(mus) if mus.exists() else '').replace('/*JS*/',js,1)
    out.write_text(page,encoding='utf-8');print(out,out.stat().st_size)
