#!/usr/bin/env python3
"""Planche des esprits des anciens Veilleurs (final du C7). Usage : python3 build-esprits.py [sortie]. Même page que la partie 3 : build.py n'est pas touché."""
import sys,pathlib
sys.dont_write_bytecode=True
H=pathlib.Path(__file__).resolve().parent
B={'__file__':str(H/'build.py'),'__name__':'p3'};exec(compile((H/'build.py').read_text(encoding='utf-8'),'p3','exec'),B)
un,own=B['un'],B['own']
AIDES=[
 # derrière nous et au rayon ultime : les esprits, plus les géants ; seul le Premier garde son dessin
 ("PL=[[5,56,-36,1.04],[2,160,-30,.68],[3,-140,-74,.92],[4,-18,-32,.68],[1,-134,-6,.44],[0,24,-8,.45],[6,-62,5,.58]]","PL=[[3,44,-72,.64],[4,-76,-60,.7],[5,-14,-84,.78],[1,164,-60,.56],[2,-134,-38,.74],[0,98,-48,.62],[6,-62,5,.58]]"),
 ("dessin(c,i,al,f,t){if(al<=0)return;const [k,x,y,s]=PL[i],","dessin(c,i,al,f,t){if(al<=0)return;if(PL[i][0]<6){const [k,x,y,s]=PL[i];E7.rang(c,k,HX+x,GY+y,s,al,f,t,[HX+60,GY-120]);return}const [k,x,y,s]=PL[i],")]
def script():
    js=B['script'](3)
    # les aidants des attaques 2 à 6, en attendant que partie3.js les appelle elle-même : (début de la ligne à remplacer, ligne neuve)
    for a,n in AIDES:
        if js.count(a)!=1:print("aide absente :",a[:60],file=sys.stderr);continue
        if 1:i=js.index(a);js=js[:i]+n+js[js.index('\n',i) if a.endswith('{') else i+len(a):]
    k=js.index("const PLANS=[{g:'1. La paume'");e=js.index("return{SONS:IMP_.SONS,plans:PLANS",k)
    return js[:k]+own('esprits-plans.js')+'\n'+js[e:]
if __name__=='__main__':
    out=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else H.parent/'c7-esprits-final.html'
    js=script();page=(B['P2']/'page.html').read_text(encoding='utf-8').replace('Chapitre VII · Le Premier','Chapitre VII · Les esprits du final')
    page=page.replace('/*BRUITS*/','{}').replace('/*FONTS*/',B['rd']('build/fonts.css')).replace('/*VOIX*/','').replace('/*MUS*/','').replace('/*JS*/',js,1)
    out.write_text(page,encoding='utf-8');print(out,out.stat().st_size)
