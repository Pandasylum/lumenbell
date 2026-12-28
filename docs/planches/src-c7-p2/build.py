#!/usr/bin/env python3
"""Planche du combat contre le Premier (C7, phase II). Usage : python3 build.py [sortie].
Lit shared/js, les pièces du C6, le Premier et le sommet (src-c7-premier), l'esprit blanc et le nôtre (src-c7-communs), sans les recopier ni les modifier."""
import sys,pathlib,re,base64
sys.dont_write_bytecode=True
H=pathlib.Path(__file__).resolve().parent;R=H.parents[2];Q='docs/planches/';COM=H.parent/'src-c7-communs'
rd=lambda p:(R/p).read_text(encoding='utf-8');own=lambda f:(H/f).read_text(encoding='utf-8')
def un(s,x,y):
    assert s.count(x)==1,(s.count(x),x);return s.replace(x,y)
# les retouches communes (esprit, Premier, Umbryn, portraits) viennent de src-c7-communs/build.py
C={'__file__':str(COM/'build.py'),'__name__':'communs'}
src=(COM/'build.py').read_text(encoding='utf-8');exec(compile(src[:src.index('js="const PL=')],'communs','exec'),C)
# la coulée du C6 : la pièce commune (LB.passe.voiles), comme dans son source
BANDE="const bandeC=(c,P,t,v,f,nf,tn,large)=>LB.passe.voiles(c,P,t,GAMME6(tn),v,f,nf,large);"
PATCH={};exec(own('retouches.py'),PATCH)
# les effets et le marteler communs, que les géants n'utilisent pas encore
SH=list(C['geants'].SHARED);SH[SH.index('29-parfait.js'):SH.index('29-parfait.js')]=[f for f in ['29-matiere.js','29-matiere-foudre.js','29-matiere-vortex.js'] if f not in SH];SH+=[f for f in ['33-oeil.js','33-chaine.js','39-marteler.js'] if f not in SH]
js="const PL=(()=>{'use strict';\n"+''.join((C['esprit']() if f=='28-esprit.js' else rd('shared/js/'+f))+'\n' for f in SH)
js+="LB.lang.cur='fr';LB.motion={reduced:()=>false};LB.DA_T.max=80;LB.dpr=2;LB.contre.tient=()=>null;LB.access=Object.assign({T:{},get:()=>false},LB.access||{});\n"
js+='\n'.join(PATCH['courbe'](rd(Q+f)) if f.endswith('kit6.js') else rd(Q+f) for f in C['C6'])+'\n'+un(rd('chapters/ch6-the-breach/src/js/11-chaine.js'),'return{maille,','const {fer:ferL,ferP,face}=LB.chaine(T);return{ferL,ferP,face,champ,maille,')+'\n'+'\n'.join(un(PATCH['grand'](PATCH['premier'](C['premier']())),'return{Q,init,premier','return{filP,chev,genou,Q,init,premier') if f=='premier.js' else PATCH['sommet'](rd(Q+'src-c7-premier/'+f)) if f=='sommet.js' else rd(Q+'src-c7-premier/'+f) for f in ['kit7.js','mains.js','premier.js','sommet.js'])
js+='\n'+C['umb']()+PATCH['salle'](rd(Q+'src-c7-premier/salle.js'))+'\n'+C['portraits']()+'\n'+(COM/'ombre.js').read_text(encoding='utf-8')+'\n'+PATCH['blanc']((COM/'blanc.js').read_text(encoding='utf-8'))+'\n'
js+=own('vivant.js')+"\nconst US={};const C7=(()=>{\n"+'\n'.join(own(f).replace('/*BANDE6*/',BANDE) for f in ['kit2.js','effets.js','manteau.js','armes.js','impacts.js','contres.js','sorts.js','finir.js','rages.js','entree.js','scenes.js'])+"\n})();return C7})();\n"
import importlib.util as _u;_m=_u.spec_from_file_location('bras_c7',H/'bras.py');_b=_u.module_from_spec(_m);_m.loader.exec_module(_b);js=_b.bras(js)
b64=lambda p:base64.b64encode(pathlib.Path(p).read_bytes()).decode()
if __name__=='__main__':
    out=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else H.parent/'c7-p2-premier.html'
    voix='data:audio/mpeg;base64,'+b64(H.parent/'src-c7-voix/premier-1-approche.mp3');mus=H/'musique-p2.mp3'
    # les bruits : ceux du jeu, seulement ceux que la planche joue (impacts.js, SONS)
    import json,re
    bloc=own('impacts.js');bloc=bloc[bloc.index('const SONS={'):bloc.index('const sons=')]
    bruits=json.dumps({n:b64(R/'shared/sounds'/(n+'.mp3')) for n in sorted(set(re.findall(r"\['([a-z0-9-]+)'",bloc)))})
    page=own('page.html').replace('/*BRUITS*/',bruits).replace('/*FONTS*/',rd('build/fonts.css')).replace('/*VOIX*/',voix).replace('/*MUS*/','data:audio/mpeg;base64,'+b64(mus) if mus.exists() else '').replace('/*JS*/',js,1)
    out.write_text(page,encoding='utf-8');print(out,out.stat().st_size)
